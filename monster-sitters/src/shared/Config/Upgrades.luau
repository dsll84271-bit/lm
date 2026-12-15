--!strict
--[[
	Persistent sitter upgrades bought with Coins. Effects are computed in
	Logic/Economy.luau so they can be unit tested and balanced in one place.
]]

export type UpgradeDef = {
	id: string,
	displayName: string,
	icon: string,
	description: string,
	maxLevel: number,
	baseCost: number,
	growth: number,
}

local Upgrades: { [string]: UpgradeDef } = {
	Sneakers = {
		id = "Sneakers",
		displayName = "Zoomies Sneakers",
		icon = "👟",
		description = "+1 walk speed per level",
		maxLevel = 8,
		baseCost = 50,
		growth = 1.75,
	},
	GentleHands = {
		id = "GentleHands",
		displayName = "Gentle Hands",
		icon = "🙌",
		description = "Soothe 8% faster per level",
		maxLevel = 5,
		baseCost = 80,
		growth = 1.9,
	},
	Lullaby = {
		id = "Lullaby",
		displayName = "Lullaby",
		icon = "🎵",
		description = "Each soothe calms tantrums 1s longer",
		maxLevel = 5,
		baseCost = 70,
		growth = 1.85,
	},
	Charm = {
		id = "Charm",
		displayName = "Charm",
		icon = "💖",
		description = "+10% coins per level",
		maxLevel = 10,
		baseCost = 120,
		growth = 1.6,
	},
	BigPockets = {
		id = "BigPockets",
		displayName = "Big Pockets",
		icon = "🎒",
		description = "Carry 2 items at once",
		maxLevel = 1,
		baseCost = 1500,
		growth = 1,
	},
}

local ORDER = { "Sneakers", "Lullaby", "GentleHands", "Charm", "BigPockets" }

return {
	byId = Upgrades,
	order = ORDER,
	isValid = function(id: any): boolean
		return type(id) == "string" and Upgrades[id] ~= nil
	end,
}
