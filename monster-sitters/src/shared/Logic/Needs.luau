--!strict
local Config = script.Parent.Parent.Config
local Items = require(Config.Items)
local Tuning = require(Config.Tuning)

local Needs = {}

-- Picks a need (never the same one twice in a row unless it is the only option)
-- and the item that satisfies it.
function Needs.pick(speciesDef: any, rng: any, lastNeed: string?): (string, string)
	local weights = speciesDef.needWeights
	local total = 0
	for _, need in Items.needs do
		if need ~= lastNeed then
			total += weights[need] or 0
		end
	end
	local chosen = "Hungry"
	if total > 0 then
		local roll = rng:NextNumber() * total
		for _, need in Items.needs do
			if need ~= lastNeed then
				roll -= weights[need] or 0
				if roll < 0 then
					chosen = need
					break
				end
			end
		end
	end
	local item: string
	if chosen == "Hungry" then
		item = speciesDef.food or Items.foods[rng:NextInteger(1, #Items.foods)]
	else
		item = Items.needItem[chosen]
	end
	return chosen, item
end

function Needs.patience(speciesDef: any, shiftInDay: number): number
	local b = Tuning.Baby
	local factor = math.max(b.PatienceMinFactor, 1 - b.PatienceShiftDecay * math.max(0, shiftInDay - 1))
	return speciesDef.patience * factor
end

function Needs.interval(speciesDef: any, rng: any): number
	return rng:NextNumber(speciesDef.intervalMin, speciesDef.intervalMax)
end

return Needs
