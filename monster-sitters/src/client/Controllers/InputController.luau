--!strict
--[[
	Keyboard and gamepad shortcuts. Touch players use the on-screen buttons;
	the core interaction (take/give/soothe) is a ProximityPrompt, which
	Roblox already maps to E, gamepad X and a tappable button.

	  B / gamepad Y        Shop
	  J / gamepad DPad-Up  Journal
	  Q / gamepad DPad-Down drop carried items
	  gamepad B            close the menu (passes through when it is closed)
]]

local ContextActionService = game:GetService("ContextActionService")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Shared = ReplicatedStorage:WaitForChild("Shared")
local Remotes = require(Shared.Net.Remotes)

local MenuController = require(script.Parent.MenuController)

local InputController = {}

local function onBegin(callback: () -> ())
	return function(_name: string, state: Enum.UserInputState, _input: InputObject)
		if state == Enum.UserInputState.Begin then
			callback()
			return Enum.ContextActionResult.Sink
		end
		return Enum.ContextActionResult.Pass
	end
end

function InputController.start()
	ContextActionService:BindAction(
		"MS_Shop",
		onBegin(function()
			MenuController.toggle("Shop")
		end),
		false,
		Enum.KeyCode.B,
		Enum.KeyCode.ButtonY
	)
	ContextActionService:BindAction(
		"MS_Journal",
		onBegin(function()
			MenuController.toggle("Journal")
		end),
		false,
		Enum.KeyCode.J,
		Enum.KeyCode.DPadUp
	)
	ContextActionService:BindAction(
		"MS_Drop",
		onBegin(function()
			Remotes.get(Remotes.Events.DropItems):FireServer()
		end),
		false,
		Enum.KeyCode.Q,
		Enum.KeyCode.DPadDown
	)
	ContextActionService:BindAction("MS_Close", function(_name, state, _input)
		if state == Enum.UserInputState.Begin and MenuController.isOpen() then
			MenuController.close()
			return Enum.ContextActionResult.Sink
		end
		return Enum.ContextActionResult.Pass
	end, false, Enum.KeyCode.ButtonB)
end

return InputController
