--!strict
--[[
	Client bootstrap. Controllers are view-only: every gameplay effect is
	requested from the server through validated remotes or ProximityPrompts.
	Each controller starts under pcall so one UI failure cannot take down
	the rest of the client.
]]

local Controllers = script.Parent:WaitForChild("Controllers")

local ORDER = {
	"StateController",
	"ToastController",
	"BabyRenderer",
	"MenuController",
	"HudController",
	"FxController",
	"GuideController",
	"InputController",
}

for _, name in ORDER do
	local ok, err = pcall(function()
		local controller = require(Controllers:WaitForChild(name) :: ModuleScript) :: any
		controller.start()
	end)
	if not ok then
		warn(string.format("[MonsterSitters] %s failed to start: %s", name, tostring(err)))
	end
end
