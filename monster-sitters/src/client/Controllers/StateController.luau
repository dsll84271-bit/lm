--!strict
--[[
	Client mirror of server state. Read-only: nothing here is trusted by the
	server, it only drives UI.

	  * view   — the player's own save view (DataSync remote)
	  * held   — the item ids the server says we carry (player attribute)
	  * shift  — DaycareState folder attributes (phase, timer, happiness...)
]]

local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Workspace = game:GetService("Workspace")

local Shared = ReplicatedStorage:WaitForChild("Shared")
local Signal = require(Shared.Util.Signal)
local Remotes = require(Shared.Net.Remotes)

local StateController = {}

StateController.view = nil :: { [string]: any }?
StateController.held = {} :: { string }
StateController.Changed = Signal.new() -- (view)
StateController.HeldChanged = Signal.new() -- (held)
StateController.ShiftChanged = Signal.new() -- (attributeName)

local stateFolder: Folder

function StateController.shift(name: string): any
	return stateFolder and stateFolder:GetAttribute(name)
end

function StateController.serverNow(): number
	return Workspace:GetServerTimeNow()
end

function StateController.setting(key: string): boolean
	local view = StateController.view
	if view and view.settings then
		return view.settings[key] == true
	end
	return key == "showGuide" -- defaults before the first sync
end

function StateController.upgradeLevel(id: string): number
	local view = StateController.view
	return if view and view.upgrades then view.upgrades[id] or 0 else 0
end

function StateController.start()
	local player = Players.LocalPlayer

	stateFolder = ReplicatedStorage:WaitForChild("DaycareState") :: Folder
	stateFolder.AttributeChanged:Connect(function(name)
		StateController.ShiftChanged:Fire(name)
	end)

	local function readHeld()
		local raw = player:GetAttribute("Held")
		local list = {}
		if type(raw) == "string" and raw ~= "" then
			for id in string.gmatch(raw, "[^,]+") do
				table.insert(list, id)
			end
		end
		StateController.held = list
		StateController.HeldChanged:Fire(list)
	end
	player:GetAttributeChangedSignal("Held"):Connect(readHeld)
	readHeld()

	Remotes.get(Remotes.Events.DataSync).OnClientEvent:Connect(function(view)
		if type(view) ~= "table" then
			return
		end
		StateController.view = view
		StateController.Changed:Fire(view)
	end)
end

return StateController
