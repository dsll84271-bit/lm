--!strict
--[[
	Thin, failure-proof wrapper over AnalyticsService (server-only API).
	Events only record in published games, so Studio calls are skipped.

	Onboarding funnel (docs/TESTING.md §Metrics):
	  1 Joined · 2 FirstPickup · 3 FirstDelivery · 4 FirstShiftComplete ·
	  5 FirstUpgrade · 6 FirstDayComplete
	Each step is logged at most once per player (bitmask persisted in save).
]]

local AnalyticsService = game:GetService("AnalyticsService")
local RunService = game:GetService("RunService")

local Telemetry = {}

Telemetry.Funnel = {
	Joined = 1,
	FirstPickup = 2,
	FirstDelivery = 3,
	FirstShiftComplete = 4,
	FirstUpgrade = 5,
	FirstDayComplete = 6,
}

local STEP_NAMES = {}
for name, step in Telemetry.Funnel do
	STEP_NAMES[step] = name
end

local enabled = not RunService:IsStudio()
local DataService: any -- set in init to avoid a require cycle

function Telemetry.init(services: { [string]: any })
	DataService = services.DataService
end

local function safely(fn: () -> ())
	if not enabled then
		return
	end
	local ok, err = pcall(fn)
	if not ok then
		warn("[Telemetry] " .. tostring(err))
	end
end

function Telemetry.funnel(player: Player, step: number)
	local data = DataService and DataService.getData(player)
	if not data then
		return
	end
	local bit = 2 ^ (step - 1)
	if math.floor(data.tutorial.funnelLogged / bit) % 2 == 1 then
		return -- already logged for this player
	end
	DataService.mutate(player, function(d)
		d.tutorial.funnelLogged += bit
	end)
	safely(function()
		AnalyticsService:LogOnboardingFunnelStepEvent(player, step, STEP_NAMES[step] or tostring(step))
	end)
end

function Telemetry.economy(
	player: Player,
	isSource: boolean,
	amount: number,
	endingBalance: number,
	transactionType: Enum.AnalyticsEconomyTransactionType,
	sku: string
)
	if amount <= 0 then
		return
	end
	safely(function()
		AnalyticsService:LogEconomyEvent(
			player,
			if isSource then Enum.AnalyticsEconomyFlowType.Source else Enum.AnalyticsEconomyFlowType.Sink,
			"Coins",
			amount,
			endingBalance,
			transactionType.Name,
			sku
		)
	end)
end

function Telemetry.custom(player: Player, eventName: string, value: number?)
	safely(function()
		AnalyticsService:LogCustomEvent(player, eventName, value or 1)
	end)
end

return Telemetry
