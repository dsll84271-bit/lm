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
		baseCost = 40,
		growth = 1.55,
	},
	GentleHands = {
		id = "GentleHands",
		displayName = "Gentle Hands",
		icon = "🙌",
		description = "Soothe 8% faster per level",
		maxLevel = 5,
		baseCost = 60,
		growth = 1.7,
	},
	Lullaby = {
		id = "Lullaby",
		displayName = "Lullaby",
		icon = "🎵",
		description = "Each soothe calms tantrums 1s longer",
		maxLevel = 5,
		baseCost = 50,
		growth = 1.65,
	},
	Charm = {
		id = "Charm",
		displayName = "Charm",
		icon = "💖",
		description = "+10% coins per level",
		maxLevel = 10,
		baseCost = 90,
		growth = 1.5,
	},
	BigPockets = {
		id = "BigPockets",
		displayName = "Big Pockets",
		icon = "🎒",
		description = "Carry 2 items at once",
		maxLevel = 1,
		baseCost = 450,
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
