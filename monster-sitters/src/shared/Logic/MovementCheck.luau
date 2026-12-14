--!strict
--[[
	Server-side speed sanity check. Character movement is client-owned in
	Roblox, so the server samples positions and flags horizontal travel that
	exceeds what the player's (server-set) walk speed allows. Falling and
	knockback are exempt. Repeated strikes inside a window => "correct"
	(the caller teleports the character back to its last valid position).
	A single jump far beyond the allowance (a teleport) is corrected at once;
	otherwise an exploiter could teleport once and simply stand still.
]]

local Tuning = require(script.Parent.Parent.Config.Tuning)

export type Tracker = {
	lastPosition: Vector3?,
	lastTime: number,
	lastValid: Vector3?,
	strikes: { number },
}

export type Verdict = "ok" | "strike" | "correct"

local MovementCheck = {}

function MovementCheck.new(): Tracker
	return { lastPosition = nil, lastTime = 0, lastValid = nil, strikes = {} }
end

function MovementCheck.reset(tracker: Tracker, position: Vector3, now: number)
	tracker.lastPosition = position
	tracker.lastValid = position
	tracker.lastTime = now
	table.clear(tracker.strikes)
end

function MovementCheck.sample(
	tracker: Tracker,
	position: Vector3,
	now: number,
	walkSpeed: number,
	graceUntil: number
): Verdict
	local m = Tuning.Movement
	local last = tracker.lastPosition
	if last == nil then
		MovementCheck.reset(tracker, position, now)
		return "ok"
	end
	local dt = math.max(0.001, now - tracker.lastTime)
	tracker.lastPosition = position
	tracker.lastTime = now

	if now < graceUntil then
		tracker.lastValid = position
		return "ok"
	end

	local delta = position - last
	local horizontal = Vector3.new(delta.X, 0, delta.Z).Magnitude
	local allowed = walkSpeed * m.SpeedTolerance * dt + m.DistanceSlack
	if horizontal <= allowed then
		tracker.lastValid = position
		return "ok"
	end

	if horizontal > allowed * m.TeleportFactor then
		table.clear(tracker.strikes)
		return "correct"
	end

	-- Drop strikes outside the window, then record this one.
	local kept = {}
	for _, t in tracker.strikes do
		if now - t <= m.StrikeWindowSeconds then
			table.insert(kept, t)
		end
	end
	table.insert(kept, now)
	tracker.strikes = kept
	if #kept >= m.StrikesToCorrect then
		table.clear(tracker.strikes)
		return "correct"
	end
	return "strike"
end

return MovementCheck
