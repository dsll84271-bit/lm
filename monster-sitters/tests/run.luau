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
local luau = require("@lune/luau")

local place = require("./lib/place")()
local game = place.game
local roblox = place.roblox
local requireInstance = place.requireInstance
local requirePath = place.requirePath
local warnings = place.warnings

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
	-- Fresh fake-engine server (tests/lib/engine.luau) on the same build.
	newEngine = function(options)
		return require("./lib/engine").new(options)
	end,
	bot = require("./lib/bot"),
	-- Read-only access to the source tree for static checks.
	readFile = fs.readFile,
	readDir = fs.readDir,
	isDir = fs.isDir,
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
