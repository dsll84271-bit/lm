--!strict
--[[
	Upgrades, daily streak and settings. Every request is validated by
	NetService (types, ids, rate limits) and re-checked here against the
	server's copy of the player's data. Prices come from Logic/Economy only.
]]

local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Shared = ReplicatedStorage.Shared
local Upgrades = require(Shared.Config.Upgrades)
local Economy = require(Shared.Logic.Economy)
local Daily = require(Shared.Logic.Daily)
local Validate = require(Shared.Logic.Validate)
local Remotes = require(Shared.Net.Remotes)

local ShopService = {}

local DataService: any
local NetService: any
local PlayerService: any
local Telemetry: any

local SETTINGS_KEYS = { "reduceMotion", "showGuide" }

function ShopService.init(services: { [string]: any })
	DataService = services.DataService
	NetService = services.NetService
	PlayerService = services.PlayerService
	Telemetry = services.Telemetry
end

function ShopService.buyUpgrade(player: Player, upgradeId: string): { [string]: any }
	local data = DataService.getData(player)
	if not data then
		return { ok = false, err = "Still loading…" }
	end
	local level = data.upgrades[upgradeId]
	local cost = Economy.upgradeCost(upgradeId, level)
	if not cost then
		return { ok = false, err = "Already maxed!" }
	end
	if not DataService.spendCoins(player, cost, "Upgrade_" .. upgradeId) then
		return { ok = false, err = "Not enough coins" }
	end
	DataService.mutate(player, function(d)
		d.upgrades[upgradeId] = level + 1
		if d.tutorial.step < 5 then
			d.tutorial.step = 5
		end
	end)
	PlayerService.applyStats(player)
	Telemetry.funnel(player, Telemetry.Funnel.FirstUpgrade)
	return { ok = true, level = level + 1 }
end

function ShopService.claimDaily(player: Player): { [string]: any }
	local data = DataService.getData(player)
	if not data then
		return { ok = false, err = "Still loading…" }
	end
	local today = Daily.dayNumber(os.time())
	local ok, reward, newState = Daily.claim(data.daily, today)
	if not ok then
		return { ok = false, err = "Come back tomorrow!" }
	end
	DataService.mutate(player, function(d)
		d.daily.lastClaimDay = newState.lastClaimDay
		d.daily.streak = newState.streak
	end)
	DataService.addCoins(player, reward, Enum.AnalyticsEconomyTransactionType.TimedReward, "DailyStreak")
	return { ok = true, reward = reward, streak = newState.streak }
end

function ShopService.start()
	NetService.onInvoke(
		Remotes.Functions.BuyUpgrade,
		{ Validate.oneOf(Upgrades.byId) },
		ShopService.buyUpgrade
	)
	NetService.onInvoke(Remotes.Functions.ClaimDaily, {}, ShopService.claimDaily)

	NetService.on(
		Remotes.Events.UpdateSettings,
		{ Validate.oneOf(SETTINGS_KEYS), Validate.boolean() },
		function(player, key, value)
			DataService.mutate(player, function(d)
				(d.settings :: any)[key] = value
			end)
		end
	)

	NetService.on(Remotes.Events.DropItems, {}, function(player)
		PlayerService.clearItems(player)
	end)
end

return ShopService
