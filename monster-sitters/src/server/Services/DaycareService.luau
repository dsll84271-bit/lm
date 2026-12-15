--!strict
--[[
	DaycareService runs the shared daycare: the shift cycle, the babies, and
	every interaction with them.

	Authority model
	  * Each baby is a BabyBrain record owned here. The server mirrors its state
	    onto attributes of an invisible anchored "anchor" part; clients build the
	    cute visuals locally and read those attributes (no per-frame remotes).
	  * Interactions arrive only through ProximityPrompt.Triggered (server-side
	    event). The server re-checks phase, distance, held items and soothe
	    cadence before anything changes. Rewards are computed here; clients
	    never report outcomes.
]]

local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Workspace = game:GetService("Workspace")

local Shared = ReplicatedStorage.Shared
local Species = require(Shared.Config.Species)
local Items = require(Shared.Config.Items)
local Tuning = require(Shared.Config.Tuning)
local BabyBrain = require(Shared.Logic.BabyBrain)
local Spawning = require(Shared.Logic.Spawning)
local Economy = require(Shared.Logic.Economy)
local Journal = require(Shared.Logic.Journal)
local Daily = require(Shared.Logic.Daily)
local SaveSchema = require(Shared.Logic.SaveSchema)
local Remotes = require(Shared.Net.Remotes)

type Baby = BabyBrain.Baby

type BabyRecord = {
	brain: Baby,
	anchor: Part,
	prompt: ProximityPrompt,
	position: Vector3, -- ground position
	yaw: number,
	target: Vector3?,
	pauseUntil: number,
	leaving: boolean,
	removeAt: number,
}

type ShiftStats = { tasks: number, coins: number, xp: number, bonds: { [string]: number } }

local DaycareService = {}

local DataService: any
local PlayerService: any
local NetService: any
local Telemetry: any
local AntiCheatService: any
local layout: any

local stateFolder: Folder
local babies: { [number]: BabyRecord } = {}
local nextBabyId = 0
local rng = Random.new()

local phase = "Intermission"
local phaseEndsAt = 0
local shiftInDay = 0
local dayCount = 1
local dayStars = 0
local featured = "Blub"
local partyEndsAt = 0
local nextArrivalAt = 0

local shiftStats: { [Player]: ShiftStats } = {}
local lastSoothe: { [Player]: number } = {}

local function now(): number
	return Workspace:GetServerTimeNow()
end

local function ctx()
	return { rng = rng, shiftInDay = math.max(1, shiftInDay) }
end

local function setState(name: string, value: any)
	stateFolder:SetAttribute(name, value)
end

local function statsFor(player: Player): ShiftStats
	local s = shiftStats[player]
	if not s then
		s = { tasks = 0, coins = 0, xp = 0, bonds = {} }
		shiftStats[player] = s
	end
	return s
end

local function activeRecords(): { BabyRecord }
	local list = {}
	for _, record in babies do
		if not record.leaving then
			table.insert(list, record)
		end
	end
	return list
end

local function liveAverage(): number
	local brains = {}
	for _, record in activeRecords() do
		table.insert(brains, record.brain)
	end
	return BabyBrain.averageHappiness(brains)
end

local function coinMultiplier(player: Player, speciesId: string?): number
	local data = DataService.getData(player)
	if not data then
		return 1
	end
	local journalLevel = 0
	if speciesId and data.journal[speciesId] then
		journalLevel = Journal.levelForBond(data.journal[speciesId].bond)
	end
	return Economy.coinMultiplier({
		charmLevel = data.upgrades.Charm,
		friendCount = PlayerService.friendCount(player),
		partyActive = now() < partyEndsAt,
		journalLevel = journalLevel,
	})
end

local function advanceTutorial(player: Player, step: number)
	DataService.mutate(player, function(d)
		if d.tutorial.step < step then
			d.tutorial.step = math.min(step, SaveSchema.MAX_TUTORIAL_STEP)
		end
	end)
end

-- Baby replication -----------------------------------------------------------

local function refresh(record: BabyRecord)
	local brain = record.brain
	local anchor = record.anchor
	anchor:SetAttribute("State", if record.leaving then "Leaving" else brain.state)
	anchor:SetAttribute("Item", brain.item or "")
	anchor:SetAttribute("Need", brain.need or "")
	anchor:SetAttribute("RequestStart", brain.requestStart)
	anchor:SetAttribute("RequestDeadline", brain.requestDeadline)
	anchor:SetAttribute("StateEndsAt", brain.stateEndsAt)
	anchor:SetAttribute("Happiness", math.floor(brain.happiness + 0.5))

	local prompt = record.prompt
	if not record.leaving and brain.state == "Requesting" and brain.item then
		prompt.Enabled = true
		prompt.ActionText = "Give " .. Items.byId[brain.item].icon
		prompt.HoldDuration = 0
	elseif not record.leaving and brain.state == "Tantrum" then
		prompt.Enabled = true
		prompt.ActionText = "Soothe 🎵"
		prompt.HoldDuration = Tuning.Interaction.SootheHoldSeconds
	else
		prompt.Enabled = false
	end
end

local function placeAnchor(record: BabyRecord)
	local size = Species.byId[record.brain.species].size
	record.anchor.CFrame = CFrame.new(record.position + Vector3.new(0, size / 2, 0))
		* CFrame.Angles(0, record.yaw, 0)
end

local function randomPlayPoint(): Vector3
	local best = layout.playMin
	for _ = 1, 6 do
		local candidate = Vector3.new(
			rng:NextNumber(layout.playMin.X, layout.playMax.X),
			0,
			rng:NextNumber(layout.playMin.Z, layout.playMax.Z)
		)
		best = candidate
		local clear = true
		for _, other in babies do
			if (other.position - candidate).Magnitude < 12 then
				clear = false
				break
			end
		end
		if clear then
			break
		end
	end
	return best
end

-- Interactions ---------------------------------------------------------------

local onPromptTriggered: (BabyRecord, Player) -> ()

local function spawnBaby()
	local arrival = Spawning.rollArrival(rng, math.max(1, shiftInDay), featured)
	nextBabyId += 1
	local id = nextBabyId
	local def = Species.byId[arrival.species]
	local brain = BabyBrain.new(id, arrival.species, arrival.shiny, now(), rng)

	local anchor = Instance.new("Part")
	anchor.Name = "Baby_" .. id
	anchor.Anchored = true
	anchor.CanCollide = false
	anchor.CanTouch = false
	anchor.CanQuery = false
	anchor.Transparency = 1
	anchor.Size = Vector3.new(def.size * 0.8, def.size, def.size * 0.8)
	anchor:SetAttribute("BabyId", id)
	anchor:SetAttribute("Species", arrival.species)
	anchor:SetAttribute("Shiny", arrival.shiny)

	local attachment = Instance.new("Attachment")
	attachment.Name = "PromptAttachment"
	attachment.Position = Vector3.new(0, def.size * 0.5 + 1, 0)
	attachment.Parent = anchor

	local prompt = Instance.new("ProximityPrompt")
	prompt.ObjectText = (if arrival.shiny then "✨ " else "") .. def.displayName
	prompt.ActionText = ""
	prompt.Enabled = false
	prompt.RequiresLineOfSight = false
	prompt.MaxActivationDistance = Tuning.Interaction.PromptDistance + def.size * 0.5
	prompt.KeyboardKeyCode = Enum.KeyCode.E
	prompt.GamepadKeyCode = Enum.KeyCode.ButtonX
	prompt.Parent = attachment

	local record: BabyRecord = {
		brain = brain,
		anchor = anchor,
		prompt = prompt,
		position = layout.portal,
		yaw = 0,
		target = randomPlayPoint(),
		pauseUntil = 0,
		leaving = false,
		removeAt = 0,
	}
	babies[id] = record
	placeAnchor(record)
	refresh(record)
	anchor.Parent = layout.babiesFolder

	prompt.Triggered:Connect(function(player: Player)
		onPromptTriggered(record, player)
	end)

	NetService.fireAll(Remotes.Events.Celebrate, id, if arrival.shiny then "shiny" else "arrive", 0, 0)
end

local function inReach(player: Player, record: BabyRecord): boolean
	local root = PlayerService.rootPart(player)
	if not root then
		return false
	end
	local size = Species.byId[record.brain.species].size
	local delta = root.Position - record.position
	local horizontal = Vector3.new(delta.X, 0, delta.Z).Magnitude
	return horizontal <= Tuning.Interaction.MaxInteractDistance + size * 0.5
end

local function rewardDelivery(player: Player, record: BabyRecord, remainingFraction: number)
	local brain = record.brain
	local speciesId = brain.species
	local coins = Economy.deliveryCoins(remainingFraction, coinMultiplier(player, speciesId))
	local bond = Spawning.bondFor(speciesId, brain.shiny, featured)
	local firstShiny = false

	DataService.mutate(player, function(d)
		local entry = d.journal[speciesId]
		if not entry then
			entry = { bond = 0, shiny = 0, met = 0 }
			d.journal[speciesId] = entry
		end
		entry.bond += bond
		entry.met += 1
		if brain.shiny then
			firstShiny = entry.shiny == 0
			entry.shiny += 1
		end
		d.stats.deliveries += 1
		d.xp += Tuning.Rewards.DeliverXP
	end)
	DataService.addCoins(player, coins, Enum.AnalyticsEconomyTransactionType.Gameplay, "Delivery")

	local s = statsFor(player)
	s.tasks += 1
	s.coins += coins
	s.xp += Tuning.Rewards.DeliverXP
	s.bonds[speciesId] = (s.bonds[speciesId] or 0) + bond

	advanceTutorial(player, 2)
	Telemetry.funnel(player, Telemetry.Funnel.FirstDelivery)
	NetService.fireAll(Remotes.Events.Celebrate, brain.id, "happy", player.UserId, coins)
	if firstShiny then
		NetService.notify(
			player,
			"✨ First shiny " .. Species.byId[speciesId].displayName .. " befriended! ✨",
			"rare"
		)
	end
	PlayerService.applyStats(player)
end

local function handleSoothe(player: Player, record: BabyRecord)
	local data = DataService.getData(player)
	if not data then
		return
	end
	local t = now()
	local minGap = Tuning.Interaction.MinSecondsBetweenSoothes
		* Economy.holdMultiplier(data.upgrades.GentleHands)
	if lastSoothe[player] and t - lastSoothe[player] < minGap then
		return -- faster than a human can hold the prompt: ignore
	end
	lastSoothe[player] = t

	local result = BabyBrain.soothe(record.brain, Economy.soothePower(data.upgrades.Lullaby), t, ctx())
	if not result.ok then
		return
	end
	local coins = Economy.sootheCoins(coinMultiplier(player, nil))
	DataService.mutate(player, function(d)
		d.stats.soothes += 1
		d.xp += Tuning.Rewards.SootheXP
	end)
	DataService.addCoins(player, coins, Enum.AnalyticsEconomyTransactionType.Gameplay, "Soothe")
	local s = statsFor(player)
	s.tasks += 1
	s.coins += coins
	s.xp += Tuning.Rewards.SootheXP
	advanceTutorial(player, 3)
	refresh(record)
	NetService.fireAll(
		Remotes.Events.Celebrate,
		record.brain.id,
		if result.ended then "calm" else "soothe",
		player.UserId,
		coins
	)
end

onPromptTriggered = function(record: BabyRecord, player: Player)
	if phase ~= "Shift" or record.leaving or not DataService.isLoaded(player) then
		return
	end
	if not inReach(player, record) then
		return
	end
	local brain = record.brain
	local def = Species.byId[brain.species]

	if brain.state == "Tantrum" then
		handleSoothe(player, record)
		return
	end

	if brain.state ~= "Requesting" or not brain.item then
		NetService.notify(player, def.displayName .. " is happy right now 💤", "info")
		return
	end

	local wanted = brain.item :: string
	local held = PlayerService.getHeld(player)
	if not table.find(held, wanted) then
		local itemDef = Items.byId[wanted]
		NetService.notify(
			player,
			string.format("%s wants %s %s!", def.displayName, itemDef.icon, itemDef.displayName),
			"hint"
		)
		return
	end

	local result = BabyBrain.deliver(brain, wanted, now(), ctx())
	if result.ok then
		PlayerService.takeItem(player, wanted)
		rewardDelivery(player, record, result.remainingFraction)
		refresh(record)
	end
end

local function onStationTriggered(itemId: string, station: BasePart, player: Player)
	if not DataService.isLoaded(player) then
		return
	end
	local root = PlayerService.rootPart(player)
	if
		not root
		or (root.Position - station.Position).Magnitude > Tuning.Interaction.MaxInteractDistance + 4
	then
		return
	end
	local dropped = PlayerService.giveItem(player, itemId)
	if dropped and dropped ~= itemId then
		NetService.notify(
			player,
			string.format("Swapped %s for %s", Items.byId[dropped].icon, Items.byId[itemId].icon),
			"info"
		)
	end
	advanceTutorial(player, 1)
	Telemetry.funnel(player, Telemetry.Funnel.FirstPickup)
end

-- Tantrum stomps ---------------------------------------------------------------

local function stomp(record: BabyRecord)
	local def = Species.byId[record.brain.species]
	local origin = record.position
	NetService.fireAll(Remotes.Events.Celebrate, record.brain.id, "stomp", 0, 0)
	for _, player in Players:GetPlayers() do
		local root = PlayerService.rootPart(player)
		if root then
			local delta = root.Position - origin
			local horizontal = Vector3.new(delta.X, 0, delta.Z).Magnitude
			if horizontal <= def.tantrumRadius then
				AntiCheatService.grantGrace(player, Tuning.Movement.KnockbackGraceSeconds)
				NetService.fire(Remotes.Events.Knockback, player, origin, def.tantrumKnock)
				if #PlayerService.getHeld(player) > 0 then
					PlayerService.clearItems(player)
					NetService.notify(player, "Whoa! You dropped your items!", "warn")
				end
			end
		end
	end
end

-- Movement ---------------------------------------------------------------------

-- A baby asking for something turns (smoothly) towards the nearest sitter,
-- so its face and need bubble read clearly from where players stand.
local TURN_RATE = math.rad(240) -- radians per second

local function faceNearestSitter(record: BabyRecord, dt: number)
	local best: Vector3? = nil
	local bestDistance = 40 -- only react to sitters within this range
	for _, player in Players:GetPlayers() do
		local root = PlayerService.rootPart(player)
		if root then
			local d = (root.Position - record.position).Magnitude
			if d < bestDistance then
				best, bestDistance = root.Position, d
			end
		end
	end
	if not best then
		return
	end
	local delta = (best :: Vector3) - record.position
	if delta.X * delta.X + delta.Z * delta.Z < 1 then
		return
	end
	local want = math.atan2(-delta.X, -delta.Z)
	local diff = (want - record.yaw + math.pi) % (2 * math.pi) - math.pi
	local turn = math.clamp(diff, -TURN_RATE * dt, TURN_RATE * dt)
	if math.abs(turn) > 1e-3 then
		record.yaw += turn
		placeAnchor(record)
	end
end

local function move(record: BabyRecord, dt: number, t: number)
	local brain = record.brain
	local def = Species.byId[brain.species]
	local speed = def.wanderSpeed
	if record.leaving then
		record.target = layout.portal
		speed = 12
	elseif brain.state == "Requesting" then
		faceNearestSitter(record, dt)
		return -- babies stand still while asking, napping, playing or stomping
	elseif brain.state ~= "Idle" then
		return
	end

	if not record.target then
		if t >= record.pauseUntil then
			record.target = randomPlayPoint()
		end
		return
	end

	local target = record.target :: Vector3
	local delta = target - record.position
	local distance = delta.Magnitude
	if distance < 0.5 then
		record.target = nil
		record.pauseUntil = t + rng:NextNumber(Tuning.Baby.WanderPauseMin, Tuning.Baby.WanderPauseMax)
		return
	end
	local step = math.min(distance, speed * dt)
	local direction = delta.Unit
	record.position += direction * step
	record.yaw = math.atan2(-direction.X, -direction.Z)
	placeAnchor(record)
end

-- Shift cycle -----------------------------------------------------------------

local function setPhase(name: string, duration: number)
	phase = name
	phaseEndsAt = now() + duration
	setState("Phase", name)
	setState("PhaseEndsAt", phaseEndsAt)
	setState("ShiftInDay", shiftInDay)
	setState("Day", dayCount)
end

local function startShift()
	shiftInDay += 1
	featured = Spawning.featuredSpecies(Daily.dayNumber(os.time()))
	setState("Featured", featured)
	table.clear(shiftStats)
	nextArrivalAt = now()
	setPhase("Shift", Tuning.Shift.ShiftSeconds)
	NetService.notifyAll(
		string.format("Shift %d of %d — the babies are here!", shiftInDay, Tuning.Shift.ShiftsPerDay),
		"phase"
	)
end

local function endShift()
	local average = liveAverage()
	local stars = Economy.starsFor(average)
	local dayComplete = shiftInDay >= Tuning.Shift.ShiftsPerDay
	dayStars += stars

	for _, player in Players:GetPlayers() do
		local data = DataService.getData(player)
		if data then
			local s = statsFor(player)
			local multiplier = coinMultiplier(player, nil)
			local payout = Economy.shiftPayout(stars, s.tasks, multiplier)
			local xp = Economy.shiftXP(stars, s.tasks)
			local dayBonus = if dayComplete and s.tasks > 0 then Economy.dayBonus(dayStars, multiplier) else 0
			local participated = s.tasks > 0
			DataService.mutate(player, function(d)
				d.xp += xp
				if participated then
					d.stats.shifts += 1
					d.stats.starsEarned += stars
					if stars == 3 then
						d.stats.threeStars += 1
					end
					if dayComplete then
						d.stats.daysCompleted += 1
					end
				end
			end)
			DataService.addCoins(player, payout, Enum.AnalyticsEconomyTransactionType.Gameplay, "ShiftPayout")
			DataService.addCoins(player, dayBonus, Enum.AnalyticsEconomyTransactionType.Gameplay, "DayBonus")
			if participated then
				advanceTutorial(player, 4)
				Telemetry.funnel(player, Telemetry.Funnel.FirstShiftComplete)
				if dayComplete then
					Telemetry.funnel(player, Telemetry.Funnel.FirstDayComplete)
				end
				Telemetry.custom(player, "ShiftStars", stars)
			end
			PlayerService.applyStats(player)
			NetService.fire(Remotes.Events.ShiftResults, player, {
				stars = stars,
				average = math.floor(average + 0.5),
				coins = s.coins + payout + dayBonus,
				payout = payout,
				dayBonus = dayBonus,
				xp = s.xp + xp,
				tasks = s.tasks,
				bonds = s.bonds,
				shiftInDay = shiftInDay,
				dayComplete = dayComplete,
				dayStars = dayStars,
			})
		end
	end

	local t = now()
	for _, record in babies do
		if not record.leaving then
			record.leaving = true
			record.removeAt = t + Tuning.Shift.LeavingSeconds + 4
			BabyBrain.leave(record.brain)
			refresh(record)
		end
	end
	PlayerService.clearAllItems()

	if dayComplete then
		NetService.notifyAll(
			string.format("Day %d complete! ⭐ %d stars total", dayCount, dayStars),
			"phase"
		)
		shiftInDay = 0
		dayCount += 1
		dayStars = 0
	end
	setPhase("Intermission", Tuning.Shift.IntermissionSeconds)
end

local function tick(dt: number)
	local t = now()
	local c = ctx()

	for id, record in babies do
		if record.leaving then
			move(record, dt, t)
			if t >= record.removeAt or (record.position - layout.portal).Magnitude < 1 then
				record.anchor:Destroy()
				babies[id] = nil
			end
		else
			local events = BabyBrain.tick(record.brain, t, c)
			local changed = #events > 0
			for _, event in events do
				if event.kind == "TantrumStarted" then
					NetService.fireAll(Remotes.Events.Celebrate, id, "tantrum", 0, 0)
				elseif event.kind == "Stomp" then
					stomp(record)
				elseif event.kind == "TantrumEnded" then
					NetService.fireAll(Remotes.Events.Celebrate, id, "calm", 0, 0)
				end
			end
			if changed then
				refresh(record)
			end
			move(record, dt, t)
		end
	end

	local playerCount = #Players:GetPlayers()
	if phase == "Shift" then
		local target = Spawning.babyTarget(playerCount, shiftInDay)
		if #activeRecords() < target and t >= nextArrivalAt then
			spawnBaby()
			nextArrivalAt = t + Tuning.Shift.ArrivalSpacingSeconds
		end
		setState("LiveHappiness", math.floor(liveAverage() + 0.5))
		if t >= phaseEndsAt then
			endShift()
		end
	elseif phase == "Intermission" then
		if playerCount == 0 then
			phaseEndsAt = t + Tuning.Shift.FirstIntermissionSeconds -- wait for players
			setState("PhaseEndsAt", phaseEndsAt)
		elseif t >= phaseEndsAt then
			startShift()
		end
	end
	setState("PartyEndsAt", partyEndsAt)
end

-- Public -----------------------------------------------------------------------

function DaycareService.init(services: { [string]: any })
	DataService = services.DataService
	PlayerService = services.PlayerService
	NetService = services.NetService
	Telemetry = services.Telemetry
	AntiCheatService = services.AntiCheatService
	layout = services.World
end

function DaycareService.start()
	stateFolder = Instance.new("Folder")
	stateFolder.Name = "DaycareState"
	stateFolder.Parent = ReplicatedStorage
	featured = Spawning.featuredSpecies(Daily.dayNumber(os.time()))
	setState("Featured", featured)
	setState("ShiftsPerDay", Tuning.Shift.ShiftsPerDay)
	setState("LiveHappiness", Tuning.Baby.StartHappiness)
	setPhase("Intermission", Tuning.Shift.FirstIntermissionSeconds)

	for itemId, station in layout.stations do
		local prompt = station:FindFirstChild("TakePrompt", true) :: ProximityPrompt
		prompt.Triggered:Connect(function(player: Player)
			onStationTriggered(itemId, station, player)
		end)
	end

	Players.PlayerRemoving:Connect(function(player)
		shiftStats[player] = nil
		lastSoothe[player] = nil
	end)

	task.spawn(function()
		local last = os.clock()
		while true do
			task.wait(0.1)
			local current = os.clock()
			local dt = math.min(0.5, current - last)
			last = current
			local ok, err = pcall(tick, dt)
			if not ok then
				warn("[Daycare] tick error: " .. tostring(err))
			end
		end
	end)
end

-- Social gift from the Party Treats developer product.
function DaycareService.startParty(buyer: Player)
	partyEndsAt = math.max(now(), partyEndsAt) + Tuning.Social.PartyTreatsSeconds
	setState("PartyEndsAt", partyEndsAt)
	NetService.notifyAll(
		string.format("🎉 %s threw a party! Everyone earns +50%% coins!", buyer.DisplayName),
		"party"
	)
end

function DaycareService.getPhase(): string
	return phase
end

return DaycareService
