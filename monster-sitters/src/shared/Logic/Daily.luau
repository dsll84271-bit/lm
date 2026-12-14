--!strict
--[[
	Daily streak rewards. Missing a day restarts the streak at day 1; nothing
	is ever taken away (no punishing loss aversion).
]]

local Tuning = require(script.Parent.Parent.Config.Tuning)

local Daily = {}

export type DailyState = { lastClaimDay: number, streak: number }

function Daily.dayNumber(unixSeconds: number): number
	return math.floor(unixSeconds / 86400)
end

function Daily.canClaim(state: DailyState, today: number): boolean
	return state.lastClaimDay ~= today and today > state.lastClaimDay
end

-- Returns ok, reward, the new state (the input is not modified).
function Daily.claim(state: DailyState, today: number): (boolean, number, DailyState)
	if not Daily.canClaim(state, today) then
		return false, 0, { lastClaimDay = state.lastClaimDay, streak = state.streak }
	end
	local streak = if state.lastClaimDay == today - 1 then state.streak + 1 else 1
	local rewards = Tuning.Daily.Rewards
	local reward = rewards[((streak - 1) % #rewards) + 1]
	return true, reward, { lastClaimDay = today, streak = streak }
end

return Daily
