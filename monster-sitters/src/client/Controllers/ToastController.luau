--!strict
--[[
	Short messages at the top of the screen. Fed by the server's Notify remote
	and by local UI (purchase results). At most four on screen; the oldest
	goes first. Messages are plain text (RichText off) so server strings can
	never inject markup.
]]

local ReplicatedStorage = game:GetService("ReplicatedStorage")
local TweenService = game:GetService("TweenService")
local Players = game:GetService("Players")

local Shared = ReplicatedStorage:WaitForChild("Shared")
local Remotes = require(Shared.Net.Remotes)
local Ui = require(script.Parent.Parent.UI.Ui)

local ToastController = {}

local KIND_COLORS: { [string]: Color3 } = {
	info = Ui.Colors.Paper,
	hint = Color3.fromRGB(225, 240, 255),
	good = Color3.fromRGB(220, 250, 225),
	warn = Color3.fromRGB(255, 225, 215),
	rare = Color3.fromRGB(255, 240, 190),
	party = Color3.fromRGB(255, 225, 245),
	phase = Color3.fromRGB(232, 226, 255),
}

local MAX_TOASTS = 4
local LIFETIME = 3.5

local container: Frame
local live: { Frame } = {}
local order = 0

function ToastController.show(text: string, kind: string?)
	if not container then
		return
	end
	order += 1
	local toast = Ui.card({
		Size = UDim2.fromOffset(420, 40),
		AutomaticSize = Enum.AutomaticSize.Y,
		BackgroundColor3 = KIND_COLORS[kind or "info"] or Ui.Colors.Paper,
		LayoutOrder = order,
		Parent = container,
	})
	Ui.padding(toast, 8)
	Ui.label({
		Size = UDim2.new(1, 0, 0, 24),
		AutomaticSize = Enum.AutomaticSize.Y,
		Text = text,
		TextSize = if kind == "rare" then 22 else 19,
		Parent = toast,
	})
	table.insert(live, toast)
	while #live > MAX_TOASTS do
		local oldest = table.remove(live, 1)
		if oldest then
			oldest:Destroy()
		end
	end
	task.delay(if kind == "rare" then LIFETIME * 1.6 else LIFETIME, function()
		if toast.Parent then
			local tween = TweenService:Create(toast, TweenInfo.new(0.25), { BackgroundTransparency = 1 })
			tween:Play()
			tween.Completed:Wait()
			local index = table.find(live, toast)
			if index then
				table.remove(live, index)
			end
			toast:Destroy()
		end
	end)
end

function ToastController.start()
	local gui = Ui.new("ScreenGui", {
		Name = "Toasts",
		ResetOnSpawn = false,
		DisplayOrder = 20,
		ScreenInsets = Enum.ScreenInsets.CoreUISafeInsets,
		ZIndexBehavior = Enum.ZIndexBehavior.Sibling,
		Parent = Players.LocalPlayer:WaitForChild("PlayerGui"),
	})
	Ui.attachScale(gui, workspace.CurrentCamera)
	container = Ui.frame({
		Name = "Container",
		BackgroundTransparency = 1,
		Size = UDim2.fromOffset(420, 220),
		Position = UDim2.new(0.5, 0, 0, 104),
		AnchorPoint = Vector2.new(0.5, 0),
		Parent = gui,
	})
	Ui.new("UIListLayout", {
		Padding = UDim.new(0, 6),
		HorizontalAlignment = Enum.HorizontalAlignment.Center,
		SortOrder = Enum.SortOrder.LayoutOrder,
		Parent = container,
	})

	Remotes.get(Remotes.Events.Notify).OnClientEvent:Connect(function(text, kind)
		if type(text) == "string" then
			ToastController.show(text, if type(kind) == "string" then kind else "info")
		end
	end)
end

return ToastController
