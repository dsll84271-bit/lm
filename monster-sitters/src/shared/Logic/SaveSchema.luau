--!strict
--[[
	Versioned player save data.

	VERSION history
	  0  nothing saved yet (new player)
	  1  internal alpha format: { coins, xp, upgrades, bonds = {[species]=n}, tutorialDone }
	  2  current: journal entries become tables, adds stats/daily/settings/
	     cosmetics/purchase ledger/tutorial step

	Rules:
	  * migrate() only ever moves forward, one version at a time.
	  * sanitize() runs after every load: it clamps numbers, drops unknown ids
	    and repairs wrong types, so a corrupted or hand-edited record can never
	    crash the server or grant impossible values.
	  * Unknown future versions are refused (the caller must not overwrite data
	    written by a newer build).
]]

local Config = script.Parent.Parent.Config
local Species = require(Config.Species)
local Upgrades = require(Config.Upgrades)
local Tuning = require(Config.Tuning)
local TableUtil = require(script.Parent.Parent.Util.Table)

local SaveSchema = {}

SaveSchema.VERSION = 2
local MAX_CURRENCY = 1e12
local MAX_TUTORIAL_STEP = 10

export type JournalEntry = { bond: number, shiny: number, met: number }

export type SaveData = {
	version: number,
	coins: number,
	lifetimeCoins: number,
	xp: number,
	upgrades: { [string]: number },
	journal: { [string]: JournalEntry },
	stats: { [string]: number },
	tutorial: { step: number, funnelLogged: number },
	daily: { lastClaimDay: number, streak: number },
	settings: { reduceMotion: boolean, showGuide: boolean },
	cosmetics: { owned: { [string]: boolean }, equipped: string },
	purchases: { { id: string, t: number } },
	firstJoin: number,
	lastJoin: number,
}

local STAT_KEYS = {
	"shifts",
	"deliveries",
	"soothes",
	"tantrums",
	"threeStars",
	"starsEarned",
	"sessions",
	"playSeconds",
	"daysCompleted",
}

function SaveSchema.defaults(now: number): SaveData
	local upgrades = {}
	for _, id in Upgrades.order do
		upgrades[id] = 0
	end
	local stats = {}
	for _, key in STAT_KEYS do
		stats[key] = 0
	end
	return {
		version = SaveSchema.VERSION,
		coins = 0,
		lifetimeCoins = 0,
		xp = 0,
		upgrades = upgrades,
		journal = {},
		stats = stats,
		tutorial = { step = 0, funnelLogged = 0 },
		daily = { lastClaimDay = -1, streak = 0 },
		settings = { reduceMotion = false, showGuide = true },
		cosmetics = { owned = {}, equipped = "" },
		purchases = {},
		firstJoin = now,
		lastJoin = now,
	}
end

-- migrations[n] converts version n data to version n + 1.
local migrations: { [number]: (any, number) -> any } = {
	[0] = function(_raw: any, now: number): any
		local data = SaveSchema.defaults(now) :: any
		data.version = 1
		data.bonds = {}
		data.tutorialDone = false
		return data
	end,
	[1] = function(raw: any, now: number): any
		local data = SaveSchema.defaults(now) :: any
		data.coins = raw.coins
		data.lifetimeCoins = raw.coins
		data.xp = raw.xp
		if type(raw.upgrades) == "table" then
			for id, level in raw.upgrades do
				data.upgrades[id] = level
			end
		end
		if type(raw.bonds) == "table" then
			for speciesId, bond in raw.bonds do
				data.journal[speciesId] =
					{ bond = bond, shiny = 0, met = if type(bond) == "number" and bond > 0 then 1 else 0 }
			end
		end
		data.tutorial.step = if raw.tutorialDone then MAX_TUTORIAL_STEP else 0
		data.version = 2
		return data
	end,
}

export type MigrateResult = { ok: boolean, data: SaveData?, fromVersion: number, err: string? }

function SaveSchema.migrate(raw: any, now: number): MigrateResult
	local data: any
	local version: number
	if raw == nil then
		data = nil
		version = 0
	elseif type(raw) ~= "table" then
		return { ok = false, fromVersion = -1, err = "save is not a table" }
	else
		data = TableUtil.deepCopy(raw)
		version = if type(raw.version) == "number" then raw.version else 1
	end

	local fromVersion = version
	if version > SaveSchema.VERSION then
		return { ok = false, fromVersion = fromVersion, err = "save written by a newer version" }
	end
	while version < SaveSchema.VERSION do
		local step = migrations[version]
		if not step then
			return { ok = false, fromVersion = fromVersion, err = "no migration from version " .. version }
		end
		data = step(data, now)
		version += 1
		data.version = version
	end
	SaveSchema.sanitize(data, now)
	return { ok = true, data = data, fromVersion = fromVersion }
end

local function cleanNumber(value: any, min: number, max: number, default: number): number
	if type(value) ~= "number" or value ~= value or value == math.huge or value == -math.huge then
		return default
	end
	return math.clamp(math.floor(value), min, max)
end

local function cleanBool(value: any, default: boolean): boolean
	if type(value) == "boolean" then
		return value
	end
	return default
end

-- Repairs `data` in place. Returns the number of fields that needed fixing.
function SaveSchema.sanitize(data: any, now: number): number
	local fixes = 0
	local function fix<T>(old: any, new: T): T
		if old ~= new then
			fixes += 1
		end
		return new
	end

	data.version = SaveSchema.VERSION
	data.coins = fix(data.coins, cleanNumber(data.coins, 0, MAX_CURRENCY, 0))
	data.lifetimeCoins = fix(data.lifetimeCoins, cleanNumber(data.lifetimeCoins, 0, MAX_CURRENCY, 0))
	data.xp = fix(data.xp, cleanNumber(data.xp, 0, MAX_CURRENCY, 0))

	-- Upgrades: known ids only, levels within [0, max].
	local upgrades = if type(data.upgrades) == "table" then data.upgrades else {}
	local cleanUpgrades = {}
	for _, id in Upgrades.order do
		local def = Upgrades.byId[id]
		cleanUpgrades[id] = fix(upgrades[id], cleanNumber(upgrades[id], 0, def.maxLevel, 0))
	end
	for key in upgrades do
		if not Upgrades.byId[key] then
			fixes += 1
		end
	end
	data.upgrades = cleanUpgrades

	-- Journal: known species only.
	local journal = if type(data.journal) == "table" then data.journal else {}
	local cleanJournal = {}
	for speciesId, entry in journal do
		if Species.byId[speciesId] and type(entry) == "table" then
			cleanJournal[speciesId] = {
				bond = fix(entry.bond, cleanNumber(entry.bond, 0, MAX_CURRENCY, 0)),
				shiny = fix(entry.shiny, cleanNumber(entry.shiny, 0, MAX_CURRENCY, 0)),
				met = fix(entry.met, cleanNumber(entry.met, 0, MAX_CURRENCY, 0)),
			}
		else
			fixes += 1
		end
	end
	data.journal = cleanJournal

	local stats = if type(data.stats) == "table" then data.stats else {}
	local cleanStats = {}
	for _, key in STAT_KEYS do
		cleanStats[key] = fix(stats[key], cleanNumber(stats[key], 0, MAX_CURRENCY, 0))
	end
	data.stats = cleanStats

	local tutorial = if type(data.tutorial) == "table" then data.tutorial else {}
	data.tutorial = {
		step = fix(tutorial.step, cleanNumber(tutorial.step, 0, MAX_TUTORIAL_STEP, 0)),
		-- Bitmask of analytics funnel steps already logged (Telemetry.Funnel).
		funnelLogged = fix(tutorial.funnelLogged, cleanNumber(tutorial.funnelLogged, 0, 1023, 0)),
	}

	local daily = if type(data.daily) == "table" then data.daily else {}
	data.daily = {
		lastClaimDay = fix(daily.lastClaimDay, cleanNumber(daily.lastClaimDay, -1, 10000000, -1)),
		streak = fix(daily.streak, cleanNumber(daily.streak, 0, 100000, 0)),
	}

	local settings = if type(data.settings) == "table" then data.settings else {}
	data.settings = {
		reduceMotion = fix(settings.reduceMotion, cleanBool(settings.reduceMotion, false)),
		showGuide = fix(settings.showGuide, cleanBool(settings.showGuide, true)),
	}

	local cosmetics = if type(data.cosmetics) == "table" then data.cosmetics else {}
	local owned = {}
	if type(cosmetics.owned) == "table" then
		for key, value in cosmetics.owned do
			if type(key) == "string" and #key <= 40 and value == true then
				owned[key] = true
			else
				fixes += 1
			end
		end
	end
	local equipped = if type(cosmetics.equipped) == "string" and #cosmetics.equipped <= 40
		then cosmetics.equipped
		else ""
	data.cosmetics = { owned = owned, equipped = fix(cosmetics.equipped, equipped) }

	local purchases = {}
	if type(data.purchases) == "table" then
		for _, entry in data.purchases do
			if type(entry) == "table" and type(entry.id) == "string" and #entry.id <= 64 then
				table.insert(purchases, { id = entry.id, t = cleanNumber(entry.t, 0, 1e11, 0) })
			else
				fixes += 1
			end
		end
	end
	while #purchases > Tuning.Data.MaxReceiptLedger do
		table.remove(purchases, 1)
		fixes += 1
	end
	data.purchases = purchases

	data.firstJoin = fix(data.firstJoin, cleanNumber(data.firstJoin, 0, 1e11, now))
	data.lastJoin = fix(data.lastJoin, cleanNumber(data.lastJoin, 0, 1e11, now))

	-- Remove any keys this version does not know about (e.g. leftover v1 fields).
	local known = {
		version = true,
		coins = true,
		lifetimeCoins = true,
		xp = true,
		upgrades = true,
		journal = true,
		stats = true,
		tutorial = true,
		daily = true,
		settings = true,
		cosmetics = true,
		purchases = true,
		firstJoin = true,
		lastJoin = true,
	}
	for key in data do
		if not known[key] then
			data[key] = nil
			fixes += 1
		end
	end

	return fixes
end

-- The subset of data the owning client is allowed to see (no receipt ledger).
function SaveSchema.toClientView(data: SaveData): { [string]: any }
	return {
		coins = data.coins,
		lifetimeCoins = data.lifetimeCoins,
		xp = data.xp,
		upgrades = TableUtil.deepCopy(data.upgrades),
		journal = TableUtil.deepCopy(data.journal),
		stats = TableUtil.deepCopy(data.stats),
		tutorial = { step = data.tutorial.step },
		daily = TableUtil.deepCopy(data.daily),
		settings = TableUtil.deepCopy(data.settings),
		cosmetics = TableUtil.deepCopy(data.cosmetics),
	}
end

SaveSchema.MAX_TUTORIAL_STEP = MAX_TUTORIAL_STEP

return SaveSchema
