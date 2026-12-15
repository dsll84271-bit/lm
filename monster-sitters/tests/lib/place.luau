--[[
	Loads the Rojo-built place in Lune and runs its ModuleScripts with a
	Roblox-like environment (`script`, instance-based `require`, `game`,
	`workspace`, Roblox datatypes from @lune/roblox). Shared by the test
	runner and tools/ (economy simulation, Blender export).
]]

local fs = require("@lune/fs")
local process = require("@lune/process")
local roblox = require("@lune/roblox")
local luau = require("@lune/luau")
local task = require("@lune/task")

-- envOverrides replace globals seen by modules (the fake engine swaps in a
-- virtual-time `task`, `os.clock`, `Random`...). options.skipBuild reuses an
-- existing place file (for loading a second, fresh copy of the same build).
return function(placePath: string?, envOverrides: { [string]: any }?, options: { skipBuild: boolean? }?)
	local PLACE = placePath or "build/test.rbxl"
	if not (options and options.skipBuild) then
		fs.writeDir("build")
		local build = process.exec("rojo", { "build", "-o", PLACE })
		if not build.ok then
			print(build.stdout, build.stderr)
			error("rojo build failed")
		end
	end

	local game = roblox.deserializePlace(fs.readFile(PLACE))

	-- Minimal GetService support for services the place may not contain yet.
	local warnings = {}
	local function captureWarn(...)
		local parts = {}
		for i = 1, select("#", ...) do
			table.insert(parts, tostring((select(i, ...))))
		end
		table.insert(warnings, table.concat(parts, " "))
	end

	local moduleCache = {}
	local requireInstance

	local baseEnv = {
		game = game,
		workspace = game:GetService("Workspace"),
		Vector3 = roblox.Vector3,
		Vector2 = roblox.Vector2,
		CFrame = roblox.CFrame,
		Color3 = roblox.Color3,
		BrickColor = roblox.BrickColor,
		UDim = roblox.UDim,
		UDim2 = roblox.UDim2,
		Enum = roblox.Enum,
		Instance = roblox.Instance,
		NumberSequence = roblox.NumberSequence,
		NumberSequenceKeypoint = roblox.NumberSequenceKeypoint,
		ColorSequence = roblox.ColorSequence,
		ColorSequenceKeypoint = roblox.ColorSequenceKeypoint,
		NumberRange = roblox.NumberRange,
		PhysicalProperties = roblox.PhysicalProperties,
		Font = roblox.Font,
		Rect = roblox.Rect,
		task = task,
		warn = captureWarn,
	}
	for key, value in envOverrides or {} do
		baseEnv[key] = value
	end

	function requireInstance(instance)
		if moduleCache[instance] ~= nil then
			return moduleCache[instance]
		end
		assert(
			instance.ClassName == "ModuleScript",
			"require target is not a ModuleScript: " .. instance:GetFullName()
		)
		-- Raw fields (not __index): Lune replaces the environment's metatable when
		-- it injects its standard globals (luau.load injectGlobals = true).
		local env = { script = instance, require = requireInstance }
		for key, value in baseEnv do
			env[key] = value
		end
		local chunk = luau.load(instance.Source, { debugName = instance:GetFullName(), environment = env })
		local result = chunk()
		moduleCache[instance] = result
		return result
	end

	local function requirePath(path: string)
		local node = game
		for segment in string.gmatch(path, "[^%.]+") do
			local child = node:FindFirstChild(segment)
			assert(child, "no instance at " .. path .. " (missing " .. segment .. ")")
			node = child
		end
		return requireInstance(node)
	end

	return {
		game = game,
		roblox = roblox,
		requireInstance = requireInstance,
		requirePath = requirePath,
		warnings = warnings,
		env = baseEnv,
		runScript = function(instance)
			-- Runs a Script/LocalScript's source with the same environment.
			local env = { script = instance, require = requireInstance }
			for key, value in baseEnv do
				env[key] = value
			end
			return luau.load(instance.Source, { debugName = instance:GetFullName(), environment = env })
		end,
	}
end
