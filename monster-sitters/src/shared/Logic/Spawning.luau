--!strict
--[[
	Which babies arrive, how many, and the deterministic Monster of the Day.
	Rarity comes only from free gameplay; nothing here can be bought.
]]

local Config = script.Parent.Parent.Config
local Species = require(Config.Species)
local Tuning = require(Config.Tuning)

local Spawning = {}

function Spawning.babyTarget(playerCount: number, shiftInDay: number): number
	local p = Tuning.Population
	-- Work scales with the number of sitters: each one brings PerPlayer babies,
	-- and every later shift in the day adds PerShiftInDay more *per sitter*.
	local raw = p.Base
		+ math.max(1, playerCount) * (p.PerPlayer + p.PerShiftInDay * math.max(0, shiftInDay - 1))
	return math.clamp(math.floor(raw), p.Min, p.Max)
end

-- Non-rare species unlocked at this point of the day, in roster order.
function Spawning.pool(shiftInDay: number): { string }
	local list = {}
	for _, id in Species.order do
		local def = Species.byId[id]
		if not def.rare and def.unlockShift <= shiftInDay then
			table.insert(list, id)
		end
	end
	return list
end

function Spawning.commonSpecies(): { string }
	local list = {}
	for _, id in Species.order do
		if not Species.byId[id].rare then
			table.insert(list, id)
		end
	end
	return list
end

-- Deterministic for a given UTC day number so every server agrees.
function Spawning.featuredSpecies(dayNumber: number): string
	local list = Spawning.commonSpecies()
	-- Keep every product below 2^53 so the hash is exact in double precision.
	local mixed = (math.floor(dayNumber) % 1000003 * 2654435761 + 97) % 4294967296
	mixed = (mixed * 1664525 + 1013904223) % 4294967296
	return list[(mixed % #list) + 1]
end

export type Arrival = { species: string, shiny: boolean }

function Spawning.rollArrival(rng: any, shiftInDay: number, featured: string?): Arrival
	local rarity = Tuning.Rarity
	local species: string
	if shiftInDay >= rarity.GlimmerFromShift and rng:NextNumber() < rarity.GlimmerChance then
		species = "Glimmer"
	else
		local pool = Spawning.pool(shiftInDay)
		local total = 0
		local weights = {}
		for i, id in pool do
			local w = Species.byId[id].spawnWeight
			if id == featured then
				w *= rarity.FeaturedWeightMultiplier
			end
			weights[i] = w
			total += w
		end
		local roll = rng:NextNumber() * total
		species = pool[#pool]
		for i, id in pool do
			roll -= weights[i]
			if roll < 0 then
				species = id
				break
			end
		end
	end
	return { species = species, shiny = rng:NextNumber() < rarity.ShinyChance }
end

function Spawning.bondFor(speciesId: string, shiny: boolean, featured: string?): number
	local rarity = Tuning.Rarity
	local def = Species.byId[speciesId]
	local bond = Tuning.Rewards.BondPerDelivery * (if def then def.bondMultiplier else 1)
	if shiny then
		bond *= rarity.ShinyBondMultiplier
	end
	if speciesId == featured then
		bond *= rarity.FeaturedBondMultiplier
	end
	return bond
end

return Spawning
