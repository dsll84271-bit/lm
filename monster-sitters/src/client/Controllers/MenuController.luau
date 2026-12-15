--!strict
--[[
	One tabbed window for Shop, Journal and Settings.

	Every button only *asks* the server (RemoteFunction / RemoteEvent). Prices
	shown here come from the same shared Economy module the server uses, but
	the server recomputes them and is the only one that changes coins.
]]

local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local GuiService = game:GetService("GuiService")
local MarketplaceService = game:GetService("MarketplaceService")

local Shared = ReplicatedStorage:WaitForChild("Shared")
local Upgrades = require(Shared.Config.Upgrades)
local Species = require(Shared.Config.Species)
local Items = require(Shared.Config.Items)
local Products = require(Shared.Config.Products)
local Tuning = require(Shared.Config.Tuning)
local Economy = require(Shared.Logic.Economy)
local Journal = require(Shared.Logic.Journal)
local Daily = require(Shared.Logic.Daily)
local Remotes = require(Shared.Net.Remotes)
local MonsterBuilder = require(Shared.Visuals.MonsterBuilder)

local Ui = require(script.Parent.Parent.UI.Ui)
local StateController = require(script.Parent.StateController)
local ToastController = require(script.Parent.ToastController)

local MenuController = {}

local TABS = { "Shop", "Journal", "Settings" }

local gui: ScreenGui
local window: Frame
local tabButtons: { [string]: TextButton } = {}
local pages: { [string]: Frame } = {}
local current: string? = nil
local busy = false

-- Rebuilt on every sync while open (cheap: a handful of rows).
local renderers: { [string]: () -> () } = {}

local function clear(frame: Instance)
	for _, child in frame:GetChildren() do
		if not child:IsA("UIListLayout") and not child:IsA("UIGridLayout") and not child:IsA("UIPadding") then
			child:Destroy()
		end
	end
end

local function invoke(remoteName: string, ...: any): { [string]: any }
	local remote = Remotes.get(remoteName)
	local ok, result = pcall(remote.InvokeServer, remote, ...)
	if ok and type(result) == "table" then
		return result
	end
	return { ok = false, err = "Try again in a moment" }
end

local function scrolling(parent: Frame): ScrollingFrame
	local frame = Ui.new("ScrollingFrame", {
		BackgroundTransparency = 1,
		BorderSizePixel = 0,
		Size = UDim2.fromScale(1, 1),
		CanvasSize = UDim2.new(),
		AutomaticCanvasSize = Enum.AutomaticSize.Y,
		ScrollBarThickness = 8,
		ScrollBarImageColor3 = Ui.Colors.InkSoft,
		Parent = parent,
	})
	return frame
end

-- Shop ------------------------------------------------------------------------

local function row(parent: Instance, order: number, height: number?): Frame
	local r = Ui.card({
		Size = UDim2.new(1, -12, 0, height or 68),
		LayoutOrder = order,
		BackgroundColor3 = Ui.Colors.Paper,
		Parent = parent,
	})
	return r
end

local function rowText(r: Frame, title: string, body: string)
	Ui.label({
		Size = UDim2.new(1, -190, 0, 28),
		Position = UDim2.fromOffset(12, 6),
		TextXAlignment = Enum.TextXAlignment.Left,
		TextSize = 21,
		Text = title,
		Parent = r,
	})
	Ui.label({
		Size = UDim2.new(1, -190, 0, 24),
		Position = UDim2.fromOffset(12, 36),
		TextXAlignment = Enum.TextXAlignment.Left,
		TextColor3 = Ui.Colors.InkSoft,
		Font = Ui.BodyFont,
		TextSize = 15,
		Text = body,
		Parent = r,
	})
end

local function rowButton(r: Frame, text: string, enabled: boolean, color: Color3?): TextButton
	local b = Ui.button({
		Size = UDim2.fromOffset(160, 48),
		Position = UDim2.new(1, -10, 0.5, 0),
		AnchorPoint = Vector2.new(1, 0.5),
		BackgroundColor3 = if enabled then color or Ui.Colors.Mint else Ui.Colors.Disabled,
		AutoButtonColor = enabled,
		Text = text,
		TextSize = 20,
		Parent = r,
	})
	return b
end

local function renderShop(page: Frame)
	clear(page)
	local view = StateController.view
	if not view then
		return
	end
	local list = scrolling(page)
	Ui.new("UIListLayout", {
		Padding = UDim.new(0, 8),
		SortOrder = Enum.SortOrder.LayoutOrder,
		HorizontalAlignment = Enum.HorizontalAlignment.Center,
		Parent = list,
	})
	Ui.padding(list, 4)

	-- Daily treat.
	local today = if type(view.serverDay) == "number" then view.serverDay else Daily.dayNumber(os.time())
	local canClaim = Daily.canClaim(view.daily, today)
	local streak = view.daily.streak or 0
	local nextStreak = if view.daily.lastClaimDay == today - 1 then streak + 1 else 1
	local rewards = Tuning.Daily.Rewards
	local reward = rewards[math.min(nextStreak, #rewards)]
	local daily = row(list, 0)
	daily.BackgroundColor3 = Color3.fromRGB(255, 236, 244)
	rowText(
		daily,
		"🎁 Daily treat",
		if canClaim
			then string.format("Day %d of your streak: %d coins", nextStreak, reward)
			else string.format(
				"Streak: %d day%s. Come back tomorrow!",
				streak,
				if streak == 1 then "" else "s"
			)
	)
	rowButton(daily, if canClaim then "Claim!" else "Claimed ✓", canClaim, Ui.Colors.Pink).Activated:Connect(
		function()
			if not canClaim or busy then
				return
			end
			busy = true
			local result = invoke(Remotes.Functions.ClaimDaily)
			busy = false
			if result.ok then
				ToastController.show(
					string.format("🎁 +%d coins! Streak: %d", result.reward or 0, result.streak or 0),
					"good"
				)
			else
				ToastController.show(result.err or "Could not claim", "warn")
			end
		end
	)

	-- Upgrades.
	for i, id in Upgrades.order do
		local def = Upgrades.byId[id]
		local level = view.upgrades[id] or 0
		local cost = Economy.upgradeCost(id, level)
		local r = row(list, i)
		rowText(
			r,
			string.format("%s %s  ·  Lv %d/%d", def.icon, def.displayName, level, def.maxLevel),
			def.description
		)
		local affordable = cost ~= nil and (view.coins or 0) >= cost
		local label = if cost then "💰 " .. Ui.formatNumber(cost) else "MAX"
		rowButton(r, label, affordable).Activated:Connect(function()
			if busy then
				return
			end
			if not cost then
				ToastController.show("Already maxed!", "info")
				return
			end
			if not affordable then
				ToastController.show(
					string.format(
						"Need %s more coins. Finish shifts to earn them!",
						Ui.formatNumber(cost - (view.coins or 0))
					),
					"hint"
				)
				return
			end
			busy = true
			local result = invoke(Remotes.Functions.BuyUpgrade, id)
			busy = false
			if result.ok then
				ToastController.show(
					string.format("%s %s is now level %d!", def.icon, def.displayName, result.level or 0),
					"good"
				)
			else
				ToastController.show(result.err or "Could not buy", "warn")
			end
		end)
	end

	-- Optional support. Cosmetic / social only; disabled until IDs exist.
	local header = Ui.label({
		Size = UDim2.new(1, -12, 0, 30),
		LayoutOrder = 50,
		TextSize = 20,
		Text = "Support the daycare (optional)",
		Parent = list,
	})
	header.TextXAlignment = Enum.TextXAlignment.Left

	local party = Products.DeveloperProducts.PartyTreats
	local partyRow = row(list, 51)
	rowText(
		partyRow,
		party.icon .. " " .. party.displayName,
		"Everyone in this server gets +50% coins for 3 minutes"
	)
	local partyLive = party.productId ~= 0
	rowButton(
		partyRow,
		if partyLive then "R$ " .. party.priceHintRobux else "Coming soon",
		partyLive,
		Ui.Colors.Sun
	).Activated:Connect(function()
		local result = invoke(Remotes.Functions.RequestPurchase, "PartyTreats")
		if not result.ok then
			ToastController.show(result.err or "Not available", "info")
		end
	end)

	local pass = Products.GamePasses.Supporter
	local passRow = row(list, 52)
	rowText(
		passRow,
		pass.icon .. " " .. pass.displayName,
		"Cosmetic crown + golden name. No gameplay advantage."
	)
	local passLive = pass.gamePassId ~= 0
	rowButton(
		passRow,
		if passLive then "R$ " .. pass.priceHintRobux else "Coming soon",
		passLive,
		Ui.Colors.Sun
	).Activated:Connect(function()
		if passLive then
			MarketplaceService:PromptGamePassPurchase(Players.LocalPlayer, pass.gamePassId)
		else
			ToastController.show("Coming soon!", "info")
		end
	end)
end

-- Journal ---------------------------------------------------------------------

local function viewport(parent: Instance, speciesId: string, known: boolean, shiny: boolean)
	local vpf = Ui.new("ViewportFrame", {
		Size = UDim2.new(1, -12, 0, 104),
		Position = UDim2.fromOffset(6, 6),
		BackgroundColor3 = Color3.fromRGB(236, 246, 255),
		Ambient = Color3.fromRGB(200, 200, 210),
		LightColor = Color3.new(1, 1, 1),
		LightDirection = Vector3.new(-1, -2, 1),
		ImageColor3 = if known then Color3.new(1, 1, 1) else Color3.new(0, 0, 0),
		ImageTransparency = if known then 0 else 0.55,
		Parent = parent,
	})
	Ui.corner(vpf, 10)
	local def = Species.byId[speciesId]
	local ok, monster = pcall(MonsterBuilder.build, speciesId, shiny, CFrame.new())
	if not ok then
		return
	end
	monster.model.Parent = vpf
	local s = def.size
	local camera = Instance.new("Camera")
	camera.FieldOfView = 40
	camera.CFrame = CFrame.lookAt(Vector3.new(s * 0.7, s * 0.25, -s * 2.3), Vector3.new(0, s * 0.1, 0))
	camera.Parent = vpf
	vpf.CurrentCamera = camera
end

local function renderJournal(page: Frame)
	clear(page)
	local view = StateController.view
	if not view then
		return
	end
	local list = scrolling(page)
	Ui.padding(list, 4)
	Ui.new("UIGridLayout", {
		CellSize = UDim2.fromOffset(148, 212),
		CellPadding = UDim2.fromOffset(10, 10),
		SortOrder = Enum.SortOrder.LayoutOrder,
		HorizontalAlignment = Enum.HorizontalAlignment.Center,
		Parent = list,
	})
	for i, speciesId in Species.order do
		local def = Species.byId[speciesId]
		local entry = view.journal[speciesId]
		local known = entry ~= nil and (entry.met or 0) > 0
		local card = Ui.card({
			LayoutOrder = i,
			BackgroundColor3 = if def.rare then Color3.fromRGB(245, 235, 255) else Ui.Colors.Paper,
			Parent = list,
		})
		viewport(card, speciesId, known, known and (entry.shiny or 0) > 0)
		local level, into, need = Journal.levelForBond(if entry then entry.bond or 0 else 0)
		Ui.label({
			Size = UDim2.new(1, -8, 0, 24),
			Position = UDim2.fromOffset(4, 112),
			TextSize = 20,
			Text = if known then def.displayName else "???",
			Parent = card,
		})
		Ui.label({
			Size = UDim2.new(1, -8, 0, 20),
			Position = UDim2.fromOffset(4, 136),
			TextSize = 16,
			Text = if known
				then string.format("Bond %d/%d %s", level, Journal.maxLevel(), string.rep("💖", level))
				else "Not met yet",
			Parent = card,
		})
		if known then
			local track, fill = Ui.bar({
				Size = UDim2.new(1, -24, 0, 10),
				Position = UDim2.fromOffset(12, 160),
			}, Ui.Colors.Pink)
			track.Parent = card
			fill.Size = UDim2.fromScale(if need then math.clamp(into / need, 0, 1) else 1, 1)
			local food = if def.food then Items.byId[def.food].icon else "🎲"
			Ui.label({
				Size = UDim2.new(1, -8, 0, 32),
				Position = UDim2.fromOffset(4, 174),
				TextSize = 14,
				Font = Ui.BodyFont,
				TextColor3 = Ui.Colors.InkSoft,
				Text = string.format("Loves %s · met %d · ✨%d", food, entry.met or 0, entry.shiny or 0),
				Parent = card,
			})
		else
			Ui.label({
				Size = UDim2.new(1, -8, 0, 40),
				Position = UDim2.fromOffset(4, 160),
				TextSize = 14,
				Font = Ui.BodyFont,
				TextColor3 = Ui.Colors.InkSoft,
				Text = if def.rare
					then "A rare visitor on late shifts…"
					else "Arrives from shift " .. def.unlockShift,
				Parent = card,
			})
		end
	end
end

-- Settings --------------------------------------------------------------------

local SETTINGS = {
	{ key = "showGuide", title = "Helper guide", body = "Hints and the arrow that shows where to go" },
	{ key = "reduceMotion", title = "Reduce motion", body = "Less camera shake and wobble" },
}

local function renderSettings(page: Frame)
	clear(page)
	local list = Ui.frame({ BackgroundTransparency = 1, Size = UDim2.fromScale(1, 1), Parent = page })
	Ui.new("UIListLayout", {
		Padding = UDim.new(0, 8),
		SortOrder = Enum.SortOrder.LayoutOrder,
		HorizontalAlignment = Enum.HorizontalAlignment.Center,
		Parent = list,
	})
	for i, setting in SETTINGS do
		local on = StateController.setting(setting.key)
		local r = row(list, i)
		rowText(r, setting.title, setting.body)
		rowButton(r, if on then "ON" else "OFF", true, if on then Ui.Colors.Mint else Ui.Colors.InkSoft).Activated:Connect(
			function()
				Remotes.get(Remotes.Events.UpdateSettings):FireServer(setting.key, not on)
			end
		)
	end
	Ui.label({
		Size = UDim2.new(1, -12, 0, 60),
		LayoutOrder = 10,
		TextSize = 15,
		Font = Ui.BodyFont,
		TextColor3 = Ui.Colors.InkSoft,
		Text = "Monster Sitters v"
			.. Tuning.Version
			.. " · Controls: E / X / tap to help a baby · B shop · J journal",
		Parent = list,
	})
end

-- Window ----------------------------------------------------------------------

local function selectTab(tab: string)
	current = tab
	for name, page in pages do
		page.Visible = name == tab
	end
	for name, button in tabButtons do
		button.BackgroundColor3 = if name == tab then Ui.Colors.Pink else Ui.Colors.Sky
	end
	renderers[tab]()
	if GuiService.SelectedObject ~= nil or game:GetService("UserInputService").GamepadEnabled then
		GuiService.SelectedObject = tabButtons[tab]
	end
end

function MenuController.open(tab: string)
	if not window then
		return
	end
	window.Visible = true
	selectTab(tab)
end

function MenuController.close()
	if window then
		window.Visible = false
	end
	current = nil
	GuiService.SelectedObject = nil
end

function MenuController.toggle(tab: string)
	if current == tab and window.Visible then
		MenuController.close()
	else
		MenuController.open(tab)
	end
end

function MenuController.isOpen(): boolean
	return window ~= nil and window.Visible
end

function MenuController.start()
	gui = Ui.new("ScreenGui", {
		Name = "Menu",
		ResetOnSpawn = false,
		DisplayOrder = 10,
		ScreenInsets = Enum.ScreenInsets.CoreUISafeInsets,
		ZIndexBehavior = Enum.ZIndexBehavior.Sibling,
		Parent = Players.LocalPlayer:WaitForChild("PlayerGui"),
	})
	Ui.attachScale(gui, workspace.CurrentCamera)

	window = Ui.card({
		Name = "Window",
		Size = UDim2.fromOffset(680, 480),
		Position = UDim2.fromScale(0.5, 0.52),
		AnchorPoint = Vector2.new(0.5, 0.5),
		BackgroundColor3 = Ui.Colors.Panel,
		Visible = false,
		Parent = gui,
	})
	Ui.new("UISizeConstraint", { MaxSize = Vector2.new(680, 480), Parent = window })

	local tabsBar = Ui.frame({
		BackgroundTransparency = 1,
		Size = UDim2.new(1, -80, 0, 52),
		Position = UDim2.fromOffset(12, 10),
		Parent = window,
	})
	Ui.new("UIListLayout", {
		FillDirection = Enum.FillDirection.Horizontal,
		Padding = UDim.new(0, 8),
		SortOrder = Enum.SortOrder.LayoutOrder,
		Parent = tabsBar,
	})
	local icons = { Shop = "🛒 Shop", Journal = "📖 Journal", Settings = "⚙️ Settings" }
	for i, name in TABS do
		local b = Ui.button({
			Size = UDim2.fromOffset(150, 48),
			BackgroundColor3 = Ui.Colors.Sky,
			Text = icons[name],
			LayoutOrder = i,
			Parent = tabsBar,
		})
		b.Activated:Connect(function()
			selectTab(name)
		end)
		tabButtons[name] = b

		local page = Ui.frame({
			Name = name,
			BackgroundTransparency = 1,
			Size = UDim2.new(1, -24, 1, -80),
			Position = UDim2.fromOffset(12, 70),
			Visible = false,
			Parent = window,
		})
		pages[name] = page
	end
	renderers.Shop = function()
		renderShop(pages.Shop)
	end
	renderers.Journal = function()
		renderJournal(pages.Journal)
	end
	renderers.Settings = function()
		renderSettings(pages.Settings)
	end

	local close = Ui.button({
		Size = UDim2.fromOffset(48, 48),
		Position = UDim2.new(1, -12, 0, 12),
		AnchorPoint = Vector2.new(1, 0),
		BackgroundColor3 = Ui.Colors.Coral,
		Text = "✕",
		TextSize = 24,
		Parent = window,
	})
	close.Activated:Connect(MenuController.close)

	StateController.Changed:Connect(function()
		if current and window.Visible and current ~= "Journal" then
			-- Journal viewports are heavier: only rebuild on open.
			renderers[current]()
		end
	end)
end

return MenuController
