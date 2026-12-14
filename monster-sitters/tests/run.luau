--[[
	Headless test runner (Lune).

	1. Builds the place with Rojo (exact same tree the game ships).
	2. Deserialises it and executes ModuleScripts with a Roblox-like
	   environment: `script`, instance-based `require`, `game`, `workspace`
	   and real Roblox datatypes (Vector3, CFrame, Color3, Instance, Enum…)
	   provided by @lune/roblox.
	3. Runs every tests/specs/*.spec.luau and exits non-zero on failure.

	Usage (from monster-sitters/):  lune run tests/run.luau [filter]
]]

local fs = require("@lune/fs")
local process = require("@lune/process")
local roblox = require("@lune/roblox")
local luau = require("@lune/luau")
local task = require("@lune/task")

local PLACE = "build/test.rbxl"
fs.writeDir("build")
local build = process.exec("rojo", { "build", "-o", PLACE })
if not build.ok then
	print(build.stdout, build.stderr)
	error("rojo build failed")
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

-- Tiny test framework -----------------------------------------------------

local results = { passed = 0, failed = 0, failures = {} }
local currentSuite = ""

local function fmt(v)
	if type(v) == "string" then
		return string.format("%q", v)
	end
	return tostring(v)
end

local function deepEqual(a, b)
	if type(a) ~= type(b) then
		return false
	end
	if type(a) ~= "table" then
		return a == b
	end
	for k, v in a do
		if not deepEqual(v, b[k]) then
			return false
		end
	end
	for k in b do
		if a[k] == nil then
			return false
		end
	end
	return true
end

local function expect(actual)
	local e = {}
	local function check(cond, message)
		if not cond then
			error(message, 3)
		end
	end
	function e.toBe(expected)
		check(actual == expected, string.format("expected %s to be %s", fmt(actual), fmt(expected)))
	end
	function e.toEqual(expected)
		check(deepEqual(actual, expected), "expected deep equality")
	end
	function e.toBeCloseTo(expected, eps)
		eps = eps or 1e-6
		check(
			math.abs(actual - expected) <= eps,
			string.format("expected %s ≈ %s (±%s)", fmt(actual), fmt(expected), fmt(eps))
		)
	end
	function e.toBeTruthy()
		check(actual, "expected truthy, got " .. fmt(actual))
	end
	function e.toBeFalsy()
		check(not actual, "expected falsy, got " .. fmt(actual))
	end
	function e.toBeNil()
		check(actual == nil, "expected nil, got " .. fmt(actual))
	end
	function e.toBeGreaterThan(n)
		check(actual > n, string.format("expected %s > %s", fmt(actual), fmt(n)))
	end
	function e.toBeGreaterThanOrEqual(n)
		check(actual >= n, string.format("expected %s >= %s", fmt(actual), fmt(n)))
	end
	function e.toBeLessThan(n)
		check(actual < n, string.format("expected %s < %s", fmt(actual), fmt(n)))
	end
	function e.toBeLessThanOrEqual(n)
		check(actual <= n, string.format("expected %s <= %s", fmt(actual), fmt(n)))
	end
	return e
end

local filter = process.args[1]

local t = {
	require = requirePath,
	requireInstance = requireInstance,
	game = game,
	roblox = roblox,
	expect = expect,
	warnings = warnings,
}

function t.describe(name: string, body: () -> ())
	local previous = currentSuite
	currentSuite = if previous == "" then name else previous .. " › " .. name
	body()
	currentSuite = previous
end

function t.it(name: string, body: () -> ())
	local full = currentSuite .. " › " .. name
	if filter and not string.find(full, filter, 1, true) then
		return
	end
	local ok, err = pcall(body)
	if ok then
		results.passed += 1
	else
		results.failed += 1
		table.insert(results.failures, { name = full, err = tostring(err) })
	end
end

-- Run specs ---------------------------------------------------------------

local specDir = "tests/specs"
local files = fs.readDir(specDir)
table.sort(files)
for _, file in files do
	if string.sub(file, -10) == ".spec.luau" then
		local source = fs.readFile(specDir .. "/" .. file)
		local chunk = luau.load(source, { debugName = file })
		local ok, specOrErr = pcall(chunk)
		if not ok then
			results.failed += 1
			table.insert(results.failures, { name = file .. " (load)", err = tostring(specOrErr) })
		else
			local runOk, runErr = pcall(specOrErr, t)
			if not runOk then
				results.failed += 1
				table.insert(results.failures, { name = file .. " (suite)", err = tostring(runErr) })
			end
		end
	end
end

for _, failure in results.failures do
	print("✗ " .. failure.name .. "\n    " .. failure.err)
end
print(string.format("\n%d passed, %d failed", results.passed, results.failed))
if results.failed > 0 then
	process.exit(1)
end
