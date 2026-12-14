--!strict
local Tuning = require(script.Parent.Parent.Config.Tuning)

local Journal = {}

-- Returns level (0-5), progress toward next level (0-1), next threshold (nil at max).
function Journal.levelForBond(bond: number): (number, number, number?)
	local thresholds = Tuning.Journal.BondThresholds
	local level = 0
	for i, threshold in thresholds do
		if bond >= threshold then
			level = i
		else
			break
		end
	end
	if level >= #thresholds then
		return level, 1, nil
	end
	local prev = if level == 0 then 0 else thresholds[level]
	local nextT = thresholds[level + 1]
	return level, (bond - prev) / (nextT - prev), nextT
end

function Journal.maxLevel(): number
	return #Tuning.Journal.BondThresholds
end

return Journal
