--!strict
--[[
	Purchases. Policy (docs/LAUNCH_STRATEGY.md): cosmetics and social gifts
	only. No paid random items, no paid luck, no paid power.

	ProcessReceipt is idempotent: a receipt's PurchaseId is recorded in the
	player's save (Logic/Receipts) and the save is flushed before returning
	PurchaseGranted. If anything fails we return NotProcessedYet so Roblox
	retries later, and the ledger prevents double-granting on retry.
]]

local MarketplaceService = game:GetService("MarketplaceService")
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Shared = ReplicatedStorage.Shared
local Products = require(Shared.Config.Products)
local Tuning = require(Shared.Config.Tuning)
local Receipts = require(Shared.Logic.Receipts)
local Validate = require(Shared.Logic.Validate)
local Remotes = require(Shared.Net.Remotes)

local MonetizationService = {}

local DataService: any
local NetService: any
local DaycareService: any

-- productId -> grant function. Grants must be safe to run exactly once.
local grants: { [number]: (Player) -> () } = {}

function MonetizationService.init(services: { [string]: any })
	DataService = services.DataService
	NetService = services.NetService
	DaycareService = services.DaycareService
end

local function processReceipt(receipt: { [string]: any }): Enum.ProductPurchaseDecision
	local player = Players:GetPlayerByUserId(receipt.PlayerId)
	if not player then
		return Enum.ProductPurchaseDecision.NotProcessedYet
	end
	local data = DataService.getData(player)
	if not data then
		return Enum.ProductPurchaseDecision.NotProcessedYet
	end
	local purchaseId = tostring(receipt.PurchaseId)
	if Receipts.has(data.purchases, purchaseId) then
		return Enum.ProductPurchaseDecision.PurchaseGranted -- already granted earlier
	end
	local grant = grants[receipt.ProductId]
	if not grant then
		warn("[Monetization] unknown product " .. tostring(receipt.ProductId))
		return Enum.ProductPurchaseDecision.NotProcessedYet
	end

	local ok, err = pcall(grant, player)
	if not ok then
		warn("[Monetization] grant failed: " .. tostring(err))
		return Enum.ProductPurchaseDecision.NotProcessedYet
	end
	DataService.mutate(player, function(d)
		Receipts.record(d.purchases, purchaseId, os.time(), Tuning.Data.MaxReceiptLedger)
	end)
	if not DataService.saveNow(player) then
		return Enum.ProductPurchaseDecision.NotProcessedYet
	end
	return Enum.ProductPurchaseDecision.PurchaseGranted
end

local function applySupporter(player: Player)
	player:SetAttribute("Supporter", true)
end

function MonetizationService.start()
	local party = Products.DeveloperProducts.PartyTreats
	if party.productId ~= 0 then
		grants[party.productId] = function(player: Player)
			DaycareService.startParty(player)
		end
	end
	MarketplaceService.ProcessReceipt = processReceipt

	local supporter = Products.GamePasses.Supporter
	local function checkPass(player: Player)
		if supporter.gamePassId == 0 then
			return
		end
		local ok, owns = pcall(function()
			return MarketplaceService:UserOwnsGamePassAsync(player.UserId, supporter.gamePassId)
		end)
		if ok and owns then
			applySupporter(player)
		end
	end
	Players.PlayerAdded:Connect(checkPass)
	for _, player in Players:GetPlayers() do
		task.spawn(checkPass, player)
	end
	MarketplaceService.PromptGamePassPurchaseFinished:Connect(function(player, passId, purchased)
		if purchased and passId == supporter.gamePassId and supporter.gamePassId ~= 0 then
			applySupporter(player)
		end
	end)

	local keys = {}
	for key in Products.DeveloperProducts do
		table.insert(keys, key)
	end
	NetService.onInvoke(Remotes.Functions.RequestPurchase, { Validate.oneOf(keys) }, function(player, key)
		local product = (Products.DeveloperProducts :: any)[key]
		if product.productId == 0 then
			return { ok = false, err = "Coming soon!" }
		end
		MarketplaceService:PromptProductPurchase(player, product.productId)
		return { ok = true }
	end)
end

return MonetizationService
