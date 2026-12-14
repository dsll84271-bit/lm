--[[
	Economy & difficulty simulation (Lune). Run from monster-sitters/:

	    lune run tools/simulate_economy.luau [hours] [seeds] [Section.Key=value ...]

	Overrides let designers try numbers without editing Tuning, e.g.
	    lune run tools/simulate_economy.luau 6 3 Baby.WaitDrainPerSecond=0.8

	Drives simulated sitters through real shifts using the SHIPPING logic
	modules (BabyBrain, Needs, Spawning, Economy, Journal, Tuning) loaded from
	the Rojo-built place, so balance numbers move when the game's numbers move.

	What is modelled
	  * room geometry (stations on the side walls, play area in the middle)
	  * walking at Humanoid speed (+Sneakers), straight lines, no pathfinding
	  * reaction time and "wrong choice" rate per skill level
	  * carry capacity, soothing with hold time and power, stomp knockback
	    (drops items, short stun), coin/XP/bond rewards, greedy upgrade buying
	What is NOT modelled (so real players will differ)
	  * pathfinding around babies/decor, camera, UI time, chat, AFK breaks
	  * player cooperation strategies, learning over time
	  * friend bonus and Party Treats (both off here)

	Output: markdown on stdout, also written to docs/sim/economy_sim.md.
]]

local fs = require("@lune/fs")
local process = require("@lune/process")

local place = require("../tests/lib/place")()
local R = place.requirePath

local Tuning = R("ReplicatedStorage.Shared.Config.Tuning")
local Items = R("ReplicatedStorage.Shared.Config.Items")
local Species = R("ReplicatedStorage.Shared.Config.Species")
local Upgrades = R("ReplicatedStorage.Shared.Config.Upgrades")
local BabyBrain = R("ReplicatedStorage.Shared.Logic.BabyBrain")
local Spawning = R("ReplicatedStorage.Shared.Logic.Spawning")
local Economy = R("ReplicatedStorage.Shared.Logic.Economy")
local Journal = R("ReplicatedStorage.Shared.Logic.Journal")
local Rng = R("ReplicatedStorage.Shared.Util.Rng")

local HOURS = tonumber(process.args[1]) or 6
local SEEDS = tonumber(process.args[2]) or 3
local overrides = {}
for i = 3, #process.args do
	local section, key, value = string.match(process.args[i], "^(%w+)%.(%w+)=([%d%.%-]+)$")
	assert(section and Tuning[section] and Tuning[section][key] ~= nil, "bad override " .. process.args[i])
	Tuning[section][key] = tonumber(value)
	table.insert(overrides, process.args[i])
end
local WRITE = #overrides == 0
local DT = 0.2

-- Geometry (mirrors WorldBuilder; x/z plane) -----------------------------------
local STATION_POS = {}
do
	local foodZ = { -27, -9, 9, 27 }
	for i, id in Items.foods do
		STATION_POS[id] = { x = -64, z = foodZ[i] }
	end
	STATION_POS.Blanket = { x = 64, z = -20 }
	STATION_POS.Ball = { x = 64, z = 0 }
	STATION_POS.Sponge = { x = 64, z = 20 }
end
local PLAY_MIN = { x = -50, z = -42 }
local PLAY_MAX = { x = 50, z = 32 }
local SPAWN = { x = 0, z = 46 }
local STATION_REACH = 6
local ACTION_SECONDS = 0.35 -- pressing a prompt
local STUN_SECONDS = 1.0

local SKILLS = {
	Novice = { reaction = 1.6, mistake = 0.3, sootheFirst = 0.4 },
	Average = { reaction = 0.8, mistake = 0.12, sootheFirst = 0.75 },
	Expert = { reaction = 0.35, mistake = 0.0, sootheFirst = 1.0 },
}

local function dist(a, b)
	local dx, dz = a.x - b.x, a.z - b.z
	return math.sqrt(dx * dx + dz * dz)
end

local function randomPlayPoint(rng)
	return {
		x = rng:NextNumber(PLAY_MIN.x, PLAY_MAX.x),
		z = rng:NextNumber(PLAY_MIN.z, PLAY_MAX.z),
	}
end

-- Persistent player profile (what DataService would save) ----------------------
local function newProfile()
	local upgrades = {}
	for _, id in Upgrades.order do
		upgrades[id] = 0
	end
	return {
		coins = 0,
		lifetimeCoins = 0,
		xp = 0,
		upgrades = upgrades,
		journal = {},
		seconds = 0,
		firstUpgradeAt = nil,
		allMaxedAt = nil,
		allSpeciesAt = nil,
		shinies = 0,
	}
end

local function journalLevel(profile, speciesId)
	local entry = profile.journal[speciesId]
	if not entry then
		return 0
	end
	return (Journal.levelForBond(entry.bond))
end

local function multiplier(profile, speciesId)
	return Economy.coinMultiplier({
		charmLevel = profile.upgrades.Charm,
		friendCount = 0,
		partyActive = false,
		journalLevel = if speciesId then journalLevel(profile, speciesId) else 0,
	})
end

local function buyUpgrades(profile)
	-- "Typical player": buys the cheapest affordable upgrade until broke.
	while true do
		local bestId, bestCost = nil, math.huge
		for _, id in Upgrades.order do
			local cost = Economy.upgradeCost(id, profile.upgrades[id])
			if cost and cost < bestCost then
				bestId, bestCost = id, cost
			end
		end
		if not bestId or profile.coins < bestCost then
			break
		end
		profile.coins -= bestCost
		profile.upgrades[bestId] += 1
		profile.firstUpgradeAt = profile.firstUpgradeAt or profile.seconds
	end
	local allMax = true
	for _, id in Upgrades.order do
		if Economy.upgradeCost(id, profile.upgrades[id]) then
			allMax = false
		end
	end
	if allMax and not profile.allMaxedAt then
		profile.allMaxedAt = profile.seconds
	end
end

-- One shift ----------------------------------------------------------------------
local function runShift(rng, agents, shiftInDay, featured)
	local ctx = { rng = rng, shiftInDay = shiftInDay }
	local babies = {}
	local target = Spawning.babyTarget(#agents, shiftInDay)
	local nextArrival = 0
	local nextId = 0
	local stats = { tantrums = 0, deliveries = 0, soothes = 0, stomps = 0 }

	for _, a in agents do
		a.pos = { x = SPAWN.x, z = SPAWN.z }
		a.held = {}
		a.busyUntil = 0
		a.goal = nil
		a.tasks = 0
		a.shiftCoins = 0
		a.lastSoothe = -math.huge
	end

	local t = 0
	while t < Tuning.Shift.ShiftSeconds do
		t += DT
		-- Arrivals.
		if #babies < target and t >= nextArrival then
			nextId += 1
			local arrival = Spawning.rollArrival(rng, shiftInDay, featured)
			local brain = BabyBrain.new(nextId, arrival.species, arrival.shiny, t, rng)
			table.insert(babies, { brain = brain, pos = randomPlayPoint(rng), claimed = nil })
			nextArrival = t + Tuning.Shift.ArrivalSpacingSeconds
		end

		-- Babies.
		for _, b in babies do
			for _, e in BabyBrain.tick(b.brain, t, ctx) do
				if e.kind == "RequestStarted" then
					b.pos = randomPlayPoint(rng) -- they wander between requests
					b.claimed = nil
				elseif e.kind == "TantrumStarted" then
					stats.tantrums += 1
					b.claimed = nil
				elseif e.kind == "Stomp" then
					stats.stomps += 1
					local def = Species.byId[b.brain.species]
					for _, a in agents do
						if dist(a.pos, b.pos) <= def.tantrumRadius then
							a.held = {}
							a.goal = nil
							a.busyUntil = t + STUN_SECONDS
						end
					end
				end
			end
		end

		-- Sitters.
		for _, a in agents do
			local p = a.profile
			if t >= a.busyUntil then
				if not a.goal then
					-- Decide (after reaction time).
					local skill = a.skill
					local tantrums, wantsHeld, requests = {}, {}, {}
					for _, b in babies do
						if b.brain.state == "Tantrum" then
							table.insert(tantrums, b)
						elseif b.brain.state == "Requesting" and (b.claimed == nil or b.claimed == a) then
							if table.find(a.held, b.brain.item) then
								table.insert(wantsHeld, b)
							end
							table.insert(requests, b)
						end
					end
					local function nearest(list, from)
						local best, bestD = nil, math.huge
						for _, b in list do
							local d = dist(from, b.pos)
							if d < bestD then
								best, bestD = b, d
							end
						end
						return best
					end
					if #tantrums > 0 and rng:NextNumber() < skill.sootheFirst then
						a.goal = { kind = "soothe", baby = nearest(tantrums, a.pos) }
					elseif #wantsHeld > 0 then
						local b = nearest(wantsHeld, a.pos)
						b.claimed = a
						a.goal = { kind = "deliver", baby = b }
					elseif #requests > 0 then
						local b
						if rng:NextNumber() < skill.mistake then
							b = requests[rng:NextInteger(1, #requests)]
						else
							-- Most urgent first.
							table.sort(requests, function(x, y)
								return x.brain.requestDeadline < y.brain.requestDeadline
							end)
							b = requests[1]
						end
						b.claimed = a
						a.goal = { kind = "fetch", baby = b, item = b.brain.item }
					elseif #tantrums > 0 then
						a.goal = { kind = "soothe", baby = nearest(tantrums, a.pos) }
					end
					a.busyUntil = t + skill.reaction
				else
					local goal = a.goal
					local destination, reach
					if goal.kind == "fetch" then
						destination, reach = STATION_POS[goal.item], STATION_REACH
					else
						local size = Species.byId[goal.baby.brain.species].size
						destination, reach = goal.baby.pos, 4 + size * 0.5
					end
					local d = dist(a.pos, destination)
					if d > reach then
						local speed = Economy.walkSpeed(p.upgrades.Sneakers)
						local step = math.min(d - reach + 0.01, speed * DT)
						a.pos.x += (destination.x - a.pos.x) / d * step
						a.pos.z += (destination.z - a.pos.z) / d * step
					elseif goal.kind == "fetch" then
						local capacity = Economy.carryCapacity(p.upgrades.BigPockets)
						if #a.held >= capacity then
							table.remove(a.held, 1)
						end
						table.insert(a.held, goal.item)
						a.busyUntil = t + ACTION_SECONDS
						a.goal = { kind = "deliver", baby = goal.baby }
					elseif goal.kind == "deliver" then
						local b = goal.baby
						local item = b.brain.item
						if b.brain.state == "Requesting" and item and table.find(a.held, item) then
							local result = BabyBrain.deliver(b.brain, item, t, ctx)
							if result.ok then
								table.remove(a.held, table.find(a.held, item))
								local coins = Economy.deliveryCoins(
									result.remainingFraction,
									multiplier(p, b.brain.species)
								)
								p.coins += coins
								p.lifetimeCoins += coins
								a.shiftCoins += coins
								p.xp += Tuning.Rewards.DeliverXP
								a.tasks += 1
								stats.deliveries += 1
								local entry = p.journal[b.brain.species]
								if not entry then
									entry = { bond = 0, met = 0, shiny = 0 }
									p.journal[b.brain.species] = entry
								end
								entry.bond += Spawning.bondFor(b.brain.species, b.brain.shiny, featured)
								entry.met += 1
								if b.brain.shiny and not b.shinyCounted then
									-- Count shiny *babies* met, not deliveries to them.
									b.shinyCounted = true
									entry.shiny += 1
									p.shinies += 1
								end
							end
						end
						b.claimed = nil
						a.goal = nil
						a.busyUntil = t + ACTION_SECONDS
					elseif goal.kind == "soothe" then
						local b = goal.baby
						if b.brain.state ~= "Tantrum" then
							a.goal = nil
						else
							local hold = Tuning.Interaction.SootheHoldSeconds
								* Economy.holdMultiplier(p.upgrades.GentleHands)
							local minGap = Tuning.Interaction.MinSecondsBetweenSoothes
								* Economy.holdMultiplier(p.upgrades.GentleHands)
							if t - a.lastSoothe >= math.max(hold, minGap) then
								a.lastSoothe = t
								local result =
									BabyBrain.soothe(b.brain, Economy.soothePower(p.upgrades.Lullaby), t, ctx)
								if result.ok then
									local coins = Economy.sootheCoins(multiplier(p, nil))
									p.coins += coins
									p.lifetimeCoins += coins
									a.shiftCoins += coins
									p.xp += Tuning.Rewards.SootheXP
									a.tasks += 1
									stats.soothes += 1
								end
								if result.ended then
									a.goal = nil
								end
							end
						end
					end
				end
			end
		end
	end

	local brains = {}
	for _, b in babies do
		table.insert(brains, b.brain)
	end
	local average = BabyBrain.averageHappiness(brains)
	local stars = Economy.starsFor(average)
	for _, a in agents do
		local p = a.profile
		local payout = Economy.shiftPayout(stars, a.tasks, multiplier(p, nil))
		p.coins += payout
		p.lifetimeCoins += payout
		a.shiftCoins += payout
		p.xp += Economy.shiftXP(stars, a.tasks)
	end
	stats.average = average
	stats.stars = stars
	stats.babies = #babies
	return stats
end

-- Long session for one group ------------------------------------------------------
local SHIFT_WALL = Tuning.Shift.ShiftSeconds + Tuning.Shift.IntermissionSeconds

local function runGroup(seed, players, skillName, hours)
	local rng = Rng.new(seed)
	local agents = {}
	for i = 1, players do
		agents[i] = { id = i, skill = SKILLS[skillName], profile = newProfile() }
	end
	local shifts = math.floor(hours * 3600 / SHIFT_WALL)
	local starsByShiftInDay = { 0, 0, 0, 0, 0 }
	local countByShiftInDay = { 0, 0, 0, 0, 0 }
	local tantrumsTotal, stompsTotal = 0, 0
	local happinessTotal, deliveriesTotal = 0, 0
	local day, dayStars = 1, 0
	for n = 1, shifts do
		local shiftInDay = ((n - 1) % Tuning.Shift.ShiftsPerDay) + 1
		local featured = Spawning.featuredSpecies(day)
		local stats = runShift(rng, agents, shiftInDay, featured)
		starsByShiftInDay[shiftInDay] += stats.stars
		countByShiftInDay[shiftInDay] += 1
		tantrumsTotal += stats.tantrums
		happinessTotal += stats.average
		deliveriesTotal += stats.deliveries + stats.soothes
		stompsTotal += stats.stomps
		dayStars += stats.stars
		for _, a in agents do
			local p = a.profile
			p.seconds += SHIFT_WALL
			if shiftInDay == Tuning.Shift.ShiftsPerDay then
				local bonus = Economy.dayBonus(dayStars, multiplier(p, nil))
				p.coins += bonus
				p.lifetimeCoins += bonus
			end
			buyUpgrades(p)
			local seen = 0
			for _ in p.journal do
				seen += 1
			end
			if seen == #Species.order and not p.allSpeciesAt then
				p.allSpeciesAt = p.seconds
			end
		end
		if shiftInDay == Tuning.Shift.ShiftsPerDay then
			day += 1
			dayStars = 0
		end
	end
	return {
		agents = agents,
		shifts = shifts,
		starsByShiftInDay = starsByShiftInDay,
		countByShiftInDay = countByShiftInDay,
		tantrumsPerShift = tantrumsTotal / shifts,
		happinessAvg = happinessTotal / shifts,
		tasksPerPlayerShift = deliveriesTotal / shifts / players,
		stompsPerShift = stompsTotal / shifts,
	}
end

-- AFK check: a sitter who never does a task earns nothing from shifts.
local function afkCoinsPerHour()
	local payout = Economy.shiftPayout(3, 0, 1)
	return payout * (3600 / SHIFT_WALL)
end

-- Report --------------------------------------------------------------------------
local function fmtMinutes(seconds)
	if not seconds then
		return "not reached"
	end
	if seconds >= 3600 then
		return string.format("%.1f h", seconds / 3600)
	end
	return string.format("%.0f min", seconds / 60)
end

local function median(list)
	local copy = table.clone(list)
	table.sort(copy, function(a, b)
		return (a or math.huge) < (b or math.huge)
	end)
	return copy[math.ceil(#copy / 2)]
end

local out = {}
local function line(s)
	table.insert(out, s)
	print(s)
end

line("# Economy simulation results")
line("")
line(
	string.format(
		"Generated by `lune run tools/simulate_economy.luau %d %d` (Tuning v%s). %d simulated hours per group, %d seeds per row, dt %.1fs.",
		HOURS,
		SEEDS,
		Tuning.Version,
		HOURS,
		SEEDS,
		DT
	)
)
line(
	"These are **model outputs**, not player data. See the header of the script for what is and is not modelled."
)
if #overrides > 0 then
	line("Overrides: `" .. table.concat(overrides, " ") .. "`")
end
line("")
line(
	"| Group | Avg stars by shift-in-day (1→5) | End happiness | Tasks/sitter/shift | Tantrums/shift | Coins in 1st hour | First upgrade | All upgrades maxed | All 7 species met | Rank after "
		.. HOURS
		.. " h | Shinies/h |"
)
line("|---|---|---|---|---|---|---|---|---|---|---|")

for _, players in { 1, 2, 4 } do
	for _, skillName in { "Novice", "Average", "Expert" } do
		local starRows = { 0, 0, 0, 0, 0 }
		local tantrums, firstHourCoins, firstUp, maxed, allSpecies, ranks, shinies = 0, {}, {}, {}, {}, {}, 0
		local happiness, tasks = 0, 0
		for seed = 1, SEEDS do
			local result = runGroup(seed * 7919 + players * 31, players, skillName, HOURS)
			for i = 1, 5 do
				starRows[i] += result.starsByShiftInDay[i] / math.max(1, result.countByShiftInDay[i])
			end
			tantrums += result.tantrumsPerShift
			happiness += result.happinessAvg
			tasks += result.tasksPerPlayerShift
			local p = result.agents[1].profile
			table.insert(firstUp, p.firstUpgradeAt)
			table.insert(maxed, p.allMaxedAt)
			table.insert(allSpecies, p.allSpeciesAt)
			table.insert(ranks, (Economy.rankFromXP(p.xp)))
			shinies += p.shinies / HOURS
			-- First-hour coins re-run cheaply: approximate from a 1h group.
			local oneHour = runGroup(seed * 7919 + players * 31, players, skillName, 1)
			table.insert(firstHourCoins, oneHour.agents[1].profile.lifetimeCoins)
		end
		local starsText = {}
		for i = 1, 5 do
			table.insert(starsText, string.format("%.1f", starRows[i] / SEEDS))
		end
		line(
			string.format(
				"| %d × %s | %s | %.0f | %.1f | %.1f | %d | %s | %s | %s | %d | %.2f |",
				players,
				skillName,
				table.concat(starsText, " · "),
				happiness / SEEDS,
				tasks / SEEDS,
				tantrums / SEEDS,
				median(firstHourCoins),
				fmtMinutes(median(firstUp)),
				fmtMinutes(median(maxed)),
				fmtMinutes(median(allSpecies)),
				median(ranks),
				shinies / SEEDS
			)
		)
	end
end

line("")
line(
	string.format(
		"AFK check: a sitter with zero tasks earns %d coins/hour from shift payouts (participation gate).",
		afkCoinsPerHour()
	)
)
local totalUpgradeCost = 0
for _, id in Upgrades.order do
	local level = 0
	while true do
		local cost = Economy.upgradeCost(id, level)
		if not cost then
			break
		end
		totalUpgradeCost += cost
		level += 1
	end
end
line(string.format("Total cost of every upgrade at max level: %d coins.", totalUpgradeCost))

if WRITE then
	fs.writeDir("docs/sim")
	fs.writeFile("docs/sim/economy_sim.md", table.concat(out, "\n") .. "\n")
end
