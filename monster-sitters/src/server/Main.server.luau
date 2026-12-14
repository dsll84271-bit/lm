--!strict
--[[
	Server bootstrap. Order matters:
	  1. NetService creates every remote before any client asks for them.
	  2. The world is generated (no hand-built map needed).
	  3. Services are initialised (dependency injection), then started.
	     PlayerService starts before DataService so it never misses the first
	     Loaded signal (the in-memory store loads synchronously in Studio).
]]

local Workspace = game:GetService("Workspace")

local Services = script.Parent.Services
local NetService = require(Services.NetService)
local Telemetry = require(Services.Telemetry)
local DataService = require(Services.DataService)
local PlayerService = require(Services.PlayerService)
local AntiCheatService = require(Services.AntiCheatService)
local DaycareService = require(Services.DaycareService)
local ShopService = require(Services.ShopService)
local MonetizationService = require(Services.MonetizationService)
local WorldBuilder = require(script.Parent.World.WorldBuilder)

local existing = Workspace:FindFirstChild("Daycare")
if existing then
	existing:Destroy()
end
local layout = WorldBuilder.build(Workspace)

local services = {
	NetService = NetService,
	Telemetry = Telemetry,
	DataService = DataService,
	PlayerService = PlayerService,
	AntiCheatService = AntiCheatService,
	DaycareService = DaycareService,
	ShopService = ShopService,
	MonetizationService = MonetizationService,
	World = layout,
}

NetService.init()
Telemetry.init(services)
DataService.init(services)
PlayerService.init(services)
AntiCheatService.init(services)
DaycareService.init(services)
ShopService.init(services)
MonetizationService.init(services)

PlayerService.start()
DataService.start()
AntiCheatService.start()
DaycareService.start()
ShopService.start()
MonetizationService.start()

print(
	string.format("[MonsterSitters] server ready (mock data store: %s)", tostring(DataService.usingMockStore))
)
