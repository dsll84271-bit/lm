--!strict
--[[
	Items sitters carry from stations to babies.
	Icons are emoji from Unicode <= 11 so they render on older devices.
	The need bubble over a baby shows the icon of the item it wants.
]]

export type ItemDef = {
	id: string,
	displayName: string,
	icon: string,
	kind: "Food" | "Comfort",
	stationName: string,
	color: { number }, -- RGB 0-255, used for the station bin and the held-item badge
}

local Items: { [string]: ItemDef } = {
	Fish = {
		id = "Fish",
		displayName = "Fish Snack",
		icon = "🐟",
		kind = "Food",
		stationName = "Fish Bin",
		color = { 86, 170, 255 },
	},
	Berries = {
		id = "Berries",
		displayName = "Berries",
		icon = "🍓",
		kind = "Food",
		stationName = "Berry Bin",
		color = { 235, 80, 110 },
	},
	RockCandy = {
		id = "RockCandy",
		displayName = "Rock Candy",
		icon = "🍬",
		kind = "Food",
		stationName = "Candy Bin",
		color = { 190, 140, 255 },
	},
	Chili = {
		id = "Chili",
		displayName = "Chili",
		icon = "🌶️",
		kind = "Food",
		stationName = "Chili Bin",
		color = { 255, 110, 50 },
	},
	Blanket = {
		id = "Blanket",
		displayName = "Blankie",
		icon = "🛏️",
		kind = "Comfort",
		stationName = "Blankie Shelf",
		color = { 120, 200, 170 },
	},
	Ball = {
		id = "Ball",
		displayName = "Bouncy Ball",
		icon = "⚽",
		kind = "Comfort",
		stationName = "Toy Chest",
		color = { 255, 205, 70 },
	},
	Sponge = {
		id = "Sponge",
		displayName = "Bubble Sponge",
		icon = "🛁",
		kind = "Comfort",
		stationName = "Bath Bucket",
		color = { 140, 220, 255 },
	},
}

-- Stable order for stations and UI lists.
local ORDER = { "Fish", "Berries", "RockCandy", "Chili", "Blanket", "Ball", "Sponge" }

-- Non-food needs map to a fixed item; "Hungry" maps to the species' food.
local NEED_ITEM: { [string]: string } = {
	Sleepy = "Blanket",
	Bored = "Ball",
	Messy = "Sponge",
}

local FOODS = { "Fish", "Berries", "RockCandy", "Chili" }

return {
	byId = Items,
	order = ORDER,
	foods = FOODS,
	needItem = NEED_ITEM,
	needs = { "Hungry", "Sleepy", "Bored", "Messy" },
	isValid = function(id: any): boolean
		return type(id) == "string" and Items[id] ~= nil
	end,
}
