--!strict
--[[
	Always-on HUD:
	  top centre    phase + timer + live happiness meter with star marks
	  top left      coins, rank + XP bar
	  right edge    Shop / Journal / Settings / Daily buttons (touch friendly)
	  bottom centre held items + drop button, onboarding hint line
	  modal         end-of-shift results card

	Everything shown is a mirror of server state; nothing here grants rewards.
]]

local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local RunService = game:GetService("RunService")
local UserInputService = game:GetService("UserInputService")
local GuiService = game:GetService("GuiService")

local Shared = ReplicatedStorage:WaitForChild("Shared")
local Items = require(Shared.Config.Items)
local Species = require(Shared.Config.Species)
local Tuning = require(Shared.Config.Tuning)
local Economy = require(Shared.Logic.Economy)
local Daily = require(Shared.Logic.Daily)
local Remotes = require(Shared.Net.Remotes)

local Ui = require(script.Parent.Parent.UI.Ui)
local StateController = require(script.Parent.StateController)
local MenuController = require(script.Parent.MenuController)

local HudController = {}

local gui: ScreenGui
local phaseLabel: TextLabel
local timerLabel: TextLabel
local subLabel: TextLabel
local happyFill: Frame
local starLabels: { TextLabel } = {}
local coinsLabel: TextLabel
local rankLabel: TextLabel
local xpFill: Frame
local heldFrame: Frame
local heldSlots: { TextLabel } = {}
local dropButton: TextButton
local hintCard: Frame
local hintLabel: TextLabel
local dailyDot: Frame
local resultsCard: Frame
local partyLabel: TextLabel

local STAR_LEVELS = { Tuning.Stars.One, Tuning.Stars.Two, Tuning.Stars.Three }

local function buildTop(parent: ScreenGui)
	local card = Ui.card({
		Name = "Phase",
		Size = UDim2.fromOffset(330, 86),
		Position = UDim2.new(0.5, 0, 0, 8),
		AnchorPoint = Vector2.new(0.5, 0),
		Parent = parent,
	})
	phaseLabel = Ui.label({
		Size = UDim2.new(0.62, 0, 0, 30),
		Position = UDim2.fromOffset(14, 6),
		TextXAlignment = Enum.TextXAlignment.Left,
		TextSize = 24,
		Text = "Welcome!",
		Parent = card,
	})
	timerLabel = Ui.label({
		Size = UDim2.new(0.34, 0, 0, 30),
		Position = UDim2.new(1, -14, 0, 6),
		AnchorPoint = Vector2.new(1, 0),
		TextXAlignment = Enum.TextXAlignment.Right,
		TextSize = 26,
		Text = "",
		Parent = card,
	})
	local track
	track, happyFill = Ui.bar({
		Size = UDim2.new(1, -28, 0, 16),
		Position = UDim2.fromOffset(14, 42),
	}, Ui.Colors.Pink)
	track.Parent = card
	for i, level in STAR_LEVELS do
		starLabels[i] = Ui.label({
			Size = UDim2.fromOffset(22, 22),
			Position = UDim2.new(level / 100, 0, 0.5, 0),
			AnchorPoint = Vector2.new(0.5, 0.5),
			Text = "☆",
			TextSize = 22,
			ZIndex = 3,
			Parent = track,
		})
	end
	subLabel = Ui.label({
		Size = UDim2.new(1, -28, 0, 18),
		Position = UDim2.fromOffset(14, 62),
		TextXAlignment = Enum.TextXAlignment.Left,
		TextColor3 = Ui.Colors.InkSoft,
		TextSize = 15,
		Font = Ui.BodyFont,
		Text = "",
		Parent = card,
	})
	partyLabel = Ui.label({
		Size = UDim2.fromOffset(330, 26),
		Position = UDim2.new(0.5, 0, 0, 98),
		AnchorPoint = Vector2.new(0.5, 0),
		TextColor3 = Ui.Colors.Pink,
		TextStrokeTransparency = 0.4,
		TextStrokeColor3 = Color3.new(1, 1, 1),
		TextSize = 20,
		Visible = false,
		Parent = parent,
	})
end

local function buildStats(parent: ScreenGui)
	local coins = Ui.card({
		Name = "Coins",
		Size = UDim2.fromOffset(170, 48),
		Position = UDim2.fromOffset(10, 8),
		BackgroundColor3 = Color3.fromRGB(255, 240, 200),
		Parent = parent,
	})
	coinsLabel = Ui.label({
		Size = UDim2.new(1, -16, 1, 0),
		Position = UDim2.fromOffset(8, 0),
		TextXAlignment = Enum.TextXAlignment.Left,
		TextSize = 24,
		Text = "💰 0",
		Parent = coins,
	})
	local rank = Ui.card({
		Name = "Rank",
		Size = UDim2.fromOffset(170, 56),
		Position = UDim2.fromOffset(10, 62),
		Parent = parent,
	})
	rankLabel = Ui.label({
		Size = UDim2.new(1, -16, 0, 26),
		Position = UDim2.fromOffset(8, 4),
		TextXAlignment = Enum.TextXAlignment.Left,
		TextSize = 20,
		Text = "🏅 Rank 1",
		Parent = rank,
	})
	local track
	track, xpFill = Ui.bar({
		Size = UDim2.new(1, -16, 0, 12),
		Position = UDim2.fromOffset(8, 34),
	}, Ui.Colors.Grape)
	track.Parent = rank
end

local function sideButton(
	parent: Instance,
	text: string,
	hint: string,
	color: Color3,
	order: number
): TextButton
	local b = Ui.button({
		Size = UDim2.fromOffset(64, 64),
		BackgroundColor3 = color,
		Text = text,
		TextSize = 30,
		LayoutOrder = order,
		Parent = parent,
	})
	-- Keyboard hint chip, hidden on touch-only devices.
	Ui.label({
		Name = "KeyHint",
		Size = UDim2.fromOffset(22, 18),
		Position = UDim2.new(1, -2, 1, -2),
		AnchorPoint = Vector2.new(1, 1),
		BackgroundTransparency = 0,
		BackgroundColor3 = Ui.Colors.Ink,
		TextColor3 = Color3.new(1, 1, 1),
		TextSize = 13,
		Text = hint,
		Visible = hint ~= "" and UserInputService.KeyboardEnabled,
		Parent = b,
	})
	return b
end

local function buildSide(parent: ScreenGui)
	local column = Ui.frame({
		Name = "Buttons",
		BackgroundTransparency = 1,
		Size = UDim2.fromOffset(64, 300),
		Position = UDim2.new(1, -10, 0.5, 0),
		AnchorPoint = Vector2.new(1, 0.5),
		Parent = parent,
	})
	Ui.new("UIListLayout", {
		Padding = UDim.new(0, 10),
		SortOrder = Enum.SortOrder.LayoutOrder,
		VerticalAlignment = Enum.VerticalAlignment.Center,
		Parent = column,
	})
	sideButton(column, "🛒", "B", Ui.Colors.Mint, 1).Activated:Connect(function()
		MenuController.toggle("Shop")
	end)
	sideButton(column, "📖", "J", Ui.Colors.Sky, 2).Activated:Connect(function()
		MenuController.toggle("Journal")
	end)
	local daily = sideButton(column, "🎁", "", Ui.Colors.Pink, 3)
	daily.Activated:Connect(function()
		MenuController.toggle("Shop")
	end)
	dailyDot = Ui.frame({
		Size = UDim2.fromOffset(16, 16),
		Position = UDim2.new(1, -4, 0, 4),
		AnchorPoint = Vector2.new(0.5, 0.5),
		BackgroundColor3 = Ui.Colors.Coral,
		Visible = false,
		Parent = daily,
	})
	Ui.corner(dailyDot, 8)
	sideButton(column, "⚙️", "", Ui.Colors.Grape, 4).Activated:Connect(function()
		MenuController.toggle("Settings")
	end)
end

local function buildBottom(parent: ScreenGui)
	heldFrame = Ui.frame({
		Name = "Held",
		BackgroundTransparency = 1,
		Size = UDim2.fromOffset(220, 72),
		Position = UDim2.new(0.5, 0, 1, -12),
		AnchorPoint = Vector2.new(0.5, 1),
		Parent = parent,
	})
	Ui.new("UIListLayout", {
		FillDirection = Enum.FillDirection.Horizontal,
		HorizontalAlignment = Enum.HorizontalAlignment.Center,
		VerticalAlignment = Enum.VerticalAlignment.Center,
		Padding = UDim.new(0, 8),
		SortOrder = Enum.SortOrder.LayoutOrder,
		Parent = heldFrame,
	})
	for i = 1, 2 do
		local slot = Ui.card({
			Size = UDim2.fromOffset(64, 64),
			LayoutOrder = i,
			Parent = heldFrame,
		})
		heldSlots[i] = Ui.label({
			Size = UDim2.fromScale(0.8, 0.8),
			Position = UDim2.fromScale(0.5, 0.5),
			AnchorPoint = Vector2.new(0.5, 0.5),
			TextScaled = true,
			Text = "",
			Parent = slot,
		})
	end
	dropButton = Ui.button({
		Size = UDim2.fromOffset(64, 44),
		BackgroundColor3 = Ui.Colors.Coral,
		Text = "Drop",
		TextSize = 18,
		LayoutOrder = 3,
		Parent = heldFrame,
	})
	dropButton.Activated:Connect(function()
		Remotes.get(Remotes.Events.DropItems):FireServer()
	end)

	hintCard = Ui.card({
		Name = "Hint",
		Size = UDim2.fromOffset(460, 44),
		AutomaticSize = Enum.AutomaticSize.Y,
		Position = UDim2.new(0.5, 0, 1, -92),
		AnchorPoint = Vector2.new(0.5, 1),
		BackgroundColor3 = Color3.fromRGB(255, 250, 215),
		Visible = false,
		Parent = parent,
	})
	Ui.padding(hintCard, 8)
	hintLabel = Ui.label({
		Size = UDim2.new(1, 0, 0, 26),
		AutomaticSize = Enum.AutomaticSize.Y,
		TextSize = 20,
		Parent = hintCard,
	})
end

local function hideResults()
	if resultsCard then
		resultsCard.Visible = false
	end
end

local function showResults(results: { [string]: any })
	if resultsCard then
		resultsCard:Destroy()
	end
	resultsCard = Ui.card({
		Name = "Results",
		Size = UDim2.fromOffset(420, 330),
		Position = UDim2.fromScale(0.5, 0.45),
		AnchorPoint = Vector2.new(0.5, 0.5),
		BackgroundColor3 = Ui.Colors.Panel,
		Parent = gui,
	})
	Ui.padding(resultsCard, 16)
	Ui.new("UIListLayout", {
		Padding = UDim.new(0, 6),
		HorizontalAlignment = Enum.HorizontalAlignment.Center,
		SortOrder = Enum.SortOrder.LayoutOrder,
		Parent = resultsCard,
	})
	local stars = math.clamp(tonumber(results.stars) or 0, 0, 3)
	local lines = {
		{ if results.dayComplete then "Day complete! 🎉" else "Shift complete!", 30 },
		{ string.rep("⭐", stars) .. string.rep("☆", 3 - stars), 40 },
		{ string.format("Happiness %d%%   ·   %d tasks", results.average or 0, results.tasks or 0), 20 },
		{
			string.format(
				"+%s 💰   ·   +%s XP",
				Ui.formatNumber(results.coins or 0),
				Ui.formatNumber(results.xp or 0)
			),
			24,
		},
	}
	if results.dayComplete and (results.dayBonus or 0) > 0 then
		table.insert(lines, { string.format("Day bonus +%s 💰", Ui.formatNumber(results.dayBonus)), 20 })
	end
	if type(results.bonds) == "table" then
		local parts = {}
		for speciesId, amount in results.bonds do
			local def = Species.byId[speciesId]
			if def and type(amount) == "number" then
				table.insert(parts, string.format("%s +%d", def.displayName, amount))
			end
		end
		table.sort(parts)
		if #parts > 0 then
			table.insert(lines, { "💞 " .. table.concat(parts, ", "), 17 })
		end
	end
	if stars == 0 and (results.tasks or 0) == 0 then
		table.insert(lines, { "Tip: grab what a baby's bubble shows from the bins!", 16 })
	end
	for i, line in lines do
		Ui.label({
			Size = UDim2.new(1, 0, 0, line[2] + 8),
			Text = line[1],
			TextSize = line[2],
			LayoutOrder = i,
			Parent = resultsCard,
		})
	end
	local ok = Ui.button({
		Size = UDim2.fromOffset(160, 48),
		Text = "Nice!",
		TextSize = 24,
		LayoutOrder = 100,
		Parent = resultsCard,
	})
	ok.Activated:Connect(hideResults)
	if UserInputService.GamepadEnabled then
		GuiService.SelectedObject = ok
	end
	local card = resultsCard
	task.delay(12, function()
		if resultsCard == card then
			hideResults()
		end
	end)
end

local function refreshView()
	local view = StateController.view
	if not view then
		return
	end
	coinsLabel.Text = "💰 " .. Ui.formatNumber(view.coins or 0)
	local rank, into, need = Economy.rankFromXP(view.xp or 0)
	rankLabel.Text = "🏅 Rank " .. rank
	xpFill.Size = UDim2.fromScale(if need > 0 then math.clamp(into / need, 0, 1) else 1, 1)
	local today = if type(view.serverDay) == "number" then view.serverDay else Daily.dayNumber(os.time())
	dailyDot.Visible = view.daily ~= nil and Daily.canClaim(view.daily, today)
end

local function refreshHeld()
	local held = StateController.held
	local capacity = Economy.carryCapacity(StateController.upgradeLevel("BigPockets"))
	for i, slot in heldSlots do
		local frame = slot.Parent :: Frame
		frame.Visible = i <= capacity
		local id = held[i]
		slot.Text = if id and Items.byId[id] then Items.byId[id].icon else ""
	end
	dropButton.Visible = #held > 0
end

local function tick()
	local now = StateController.serverNow()
	local phase = StateController.shift("Phase") or "Intermission"
	local endsAt = StateController.shift("PhaseEndsAt") or now
	local shiftInDay = StateController.shift("ShiftInDay") or 0
	local perDay = StateController.shift("ShiftsPerDay") or Tuning.Shift.ShiftsPerDay
	local day = StateController.shift("Day") or 1
	local featured = StateController.shift("Featured")
	local live = StateController.shift("LiveHappiness") or Tuning.Baby.StartHappiness

	timerLabel.Text = Ui.formatTime(endsAt - now)
	if phase == "Shift" then
		phaseLabel.Text = string.format("Shift %d/%d", shiftInDay, perDay)
		happyFill.Parent.Visible = true
		local def = featured and Species.byId[featured]
		subLabel.Text = if def then "Monster of the Day: " .. def.displayName .. " (x2 bond)" else ""
	else
		phaseLabel.Text = if shiftInDay == 0 then "Opening soon" else "Break time"
		happyFill.Parent.Visible = shiftInDay > 0
		subLabel.Text = string.format("Day %d · next: shift %d", day, (shiftInDay % perDay) + 1)
	end
	happyFill.Size = UDim2.fromScale(math.clamp(live / 100, 0, 1), 1)
	for i, level in STAR_LEVELS do
		local lit = live >= level
		starLabels[i].Text = if lit then "⭐" else "☆"
	end

	local partyEndsAt = StateController.shift("PartyEndsAt") or 0
	partyLabel.Visible = partyEndsAt > now
	if partyLabel.Visible then
		partyLabel.Text = string.format("🎉 Party! +50%% coins · %s", Ui.formatTime(partyEndsAt - now))
	end
end

function HudController.setHint(text: string?)
	if not hintCard then
		return
	end
	hintCard.Visible = text ~= nil and text ~= ""
	hintLabel.Text = text or ""
end

function HudController.start()
	gui = Ui.new("ScreenGui", {
		Name = "HUD",
		ResetOnSpawn = false,
		DisplayOrder = 5,
		ScreenInsets = Enum.ScreenInsets.CoreUISafeInsets,
		ZIndexBehavior = Enum.ZIndexBehavior.Sibling,
		Parent = Players.LocalPlayer:WaitForChild("PlayerGui"),
	})
	Ui.attachScale(gui, workspace.CurrentCamera)
	buildTop(gui)
	buildStats(gui)
	buildSide(gui)
	buildBottom(gui)

	StateController.Changed:Connect(function()
		refreshView()
		refreshHeld()
	end)
	StateController.HeldChanged:Connect(refreshHeld)
	refreshView()
	refreshHeld()

	Remotes.get(Remotes.Events.ShiftResults).OnClientEvent:Connect(function(results)
		if type(results) == "table" then
			showResults(results)
		end
	end)

	local accumulator = 0
	RunService.Heartbeat:Connect(function(dt)
		accumulator += dt
		if accumulator >= 0.2 then
			accumulator = 0
			tick()
		end
	end)
	tick()
end

HudController.hideResults = hideResults

return HudController
