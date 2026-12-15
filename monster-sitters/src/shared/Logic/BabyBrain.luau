--!strict
--[[
	BabyBrain: the pure state machine for one baby monster.

	The server owns every Baby record and calls tick/deliver/soothe; the
	results are mirrored onto replicated attributes for clients to render.
	No Roblox APIs are used here, so the whole behaviour is unit tested and
	reused by tools/simulate_economy.luau for balancing.

	States:
	  Idle ──(request timer)──▶ Requesting ──(deliver)──▶ Asleep | Playing | Idle
	                                │
	                         (patience out)
	                                ▼
	                             Tantrum ──(soothed / timer)──▶ Idle
	  Any state ──(shift end)──▶ Leaving
]]

local Config = script.Parent.Parent.Config
local Species = require(Config.Species)
local Tuning = require(Config.Tuning)
local Needs = require(script.Parent.Needs)

export type State = "Idle" | "Requesting" | "Asleep" | "Playing" | "Tantrum" | "Leaving"

export type Baby = {
	id: number,
	species: string,
	shiny: boolean,
	happiness: number,
	state: State,
	need: string?,
	item: string?,
	requestStart: number,
	requestDeadline: number,
	nextRequestAt: number,
	stateEndsAt: number,
	nextStompAt: number,
	lastNeed: string?,
	tantrums: number,
	fulfilled: number,
	lastTickAt: number,
}

export type Event = {
	kind: "RequestStarted" | "TantrumStarted" | "Stomp" | "TantrumEnded" | "WokeUp" | "PlayEnded",
	soothed: boolean?,
}

export type Context = {
	rng: any,
	shiftInDay: number,
}

export type DeliverResult = {
	ok: boolean,
	reason: ("NotRequesting" | "WrongItem")?,
	need: string?,
	remainingFraction: number,
}

export type SootheResult = {
	ok: boolean,
	ended: boolean,
}

local BabyBrain = {}

local function clampHappiness(value: number): number
	return math.clamp(value, 0, 100)
end

local function def(baby: Baby): any
	return Species.byId[baby.species]
end

function BabyBrain.new(id: number, speciesId: string, shiny: boolean, now: number, rng: any): Baby
	assert(Species.byId[speciesId], "unknown species " .. tostring(speciesId))
	local b = Tuning.Baby
	return {
		id = id,
		species = speciesId,
		shiny = shiny,
		happiness = b.StartHappiness,
		state = "Idle",
		need = nil,
		item = nil,
		requestStart = 0,
		requestDeadline = 0,
		nextRequestAt = now + rng:NextNumber(b.FirstRequestDelayMin, b.FirstRequestDelayMax),
		stateEndsAt = 0,
		nextStompAt = 0,
		lastNeed = nil,
		tantrums = 0,
		fulfilled = 0,
		lastTickAt = now,
	}
end

local function goIdle(baby: Baby, now: number, ctx: Context, intervalScale: number)
	baby.state = "Idle"
	baby.need = nil
	baby.item = nil
	baby.nextRequestAt = now + Needs.interval(def(baby), ctx.rng) * intervalScale
end

-- Advances the baby to `now`. Returns the events that happened, in order.
function BabyBrain.tick(baby: Baby, now: number, ctx: Context): { Event }
	local events: { Event } = {}
	local state = baby.state

	-- Waiting is unpleasant: happiness drains while a request is open, so
	-- quick service matters even when no tantrum happens.
	local elapsed = math.max(0, now - baby.lastTickAt)
	baby.lastTickAt = now
	if state == "Requesting" then
		baby.happiness = clampHappiness(baby.happiness - Tuning.Baby.WaitDrainPerSecond * elapsed)
	end

	if state == "Idle" then
		if now >= baby.nextRequestAt then
			local speciesDef = def(baby)
			local need, item = Needs.pick(speciesDef, ctx.rng, baby.lastNeed)
			baby.state = "Requesting"
			baby.need = need
			baby.item = item
			baby.requestStart = now
			baby.requestDeadline = now + Needs.patience(speciesDef, ctx.shiftInDay)
			table.insert(events, { kind = "RequestStarted" })
		end
	elseif state == "Requesting" then
		if now >= baby.requestDeadline then
			local speciesDef = def(baby)
			baby.state = "Tantrum"
			baby.lastNeed = baby.need
			baby.need = nil
			baby.item = nil
			baby.tantrums += 1
			baby.happiness = clampHappiness(baby.happiness - Tuning.Baby.TantrumHappinessPenalty)
			baby.stateEndsAt = now + speciesDef.tantrumSeconds
			baby.nextStompAt = now + 0.6
			table.insert(events, { kind = "TantrumStarted" })
		end
	elseif state == "Tantrum" then
		-- Stomps that fall due before the tantrum ends.
		while baby.nextStompAt <= now and baby.nextStompAt < baby.stateEndsAt do
			table.insert(events, { kind = "Stomp" })
			baby.nextStompAt += Tuning.Baby.StompInterval
		end
		if now >= baby.stateEndsAt then
			baby.happiness = clampHappiness(baby.happiness - Tuning.Baby.TantrumEndPenalty)
			goIdle(baby, now, ctx, 1)
			table.insert(events, { kind = "TantrumEnded", soothed = false })
		end
	elseif state == "Asleep" then
		if now >= baby.stateEndsAt then
			goIdle(baby, now, ctx, 0.5)
			table.insert(events, { kind = "WokeUp" })
		end
	elseif state == "Playing" then
		if now >= baby.stateEndsAt then
			goIdle(baby, now, ctx, 0.75)
			table.insert(events, { kind = "PlayEnded" })
		end
	end

	return events
end

function BabyBrain.deliver(baby: Baby, itemId: string, now: number, ctx: Context): DeliverResult
	if baby.state ~= "Requesting" then
		return { ok = false, reason = "NotRequesting", remainingFraction = 0 }
	end
	if baby.item ~= itemId then
		return { ok = false, reason = "WrongItem", need = baby.need, remainingFraction = 0 }
	end

	local span = math.max(0.001, baby.requestDeadline - baby.requestStart)
	local remaining = math.clamp((baby.requestDeadline - now) / span, 0, 1)
	local b = Tuning.Baby
	local gain = b.FulfilHappiness + (if remaining >= 0.5 then b.FastBonusHappiness else 0)
	baby.happiness = clampHappiness(baby.happiness + gain)
	baby.fulfilled += 1

	local need = baby.need
	baby.lastNeed = need
	if need == "Sleepy" then
		baby.state = "Asleep"
		baby.need = nil
		baby.item = nil
		baby.stateEndsAt = now + b.SleepSeconds
	elseif need == "Bored" then
		baby.state = "Playing"
		baby.need = nil
		baby.item = nil
		baby.stateEndsAt = now + b.PlaySeconds
	else
		goIdle(baby, now, ctx, 1)
	end

	return { ok = true, need = need, remainingFraction = remaining }
end

-- power: seconds removed from the remaining tantrum (Economy.soothePower).
function BabyBrain.soothe(baby: Baby, power: number, now: number, ctx: Context): SootheResult
	if baby.state ~= "Tantrum" then
		return { ok = false, ended = false }
	end
	baby.stateEndsAt -= math.max(0, power)
	if baby.stateEndsAt <= now then
		goIdle(baby, now, ctx, 1)
		return { ok = true, ended = true }
	end
	return { ok = true, ended = false }
end

function BabyBrain.leave(baby: Baby)
	baby.state = "Leaving"
	baby.need = nil
	baby.item = nil
end

function BabyBrain.averageHappiness(babies: { Baby }): number
	local total, count = 0, 0
	for _, baby in babies do
		total += baby.happiness
		count += 1
	end
	if count == 0 then
		return Tuning.Baby.StartHappiness
	end
	return total / count
end

return BabyBrain
