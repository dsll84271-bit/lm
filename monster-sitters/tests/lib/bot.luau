--[[
	Scripted sitter for headless playtests: serves the most urgent request,
	soothes tantrums first, walks at its Humanoid's WalkSpeed (so the real
	anti-cheat sees legal movement) and uses the same prompts as a player.
]]
local roblox = require("@lune/roblox")
local Vector3 = roblox.Vector3
local CFrame = roblox.CFrame

local function itemsOf(player)
	local list = {}
	local raw = player:GetAttribute("Held")
	if type(raw) == "string" then
		for id in string.gmatch(raw, "[^,]+") do
			table.insert(list, id)
		end
	end
	return list
end

local function flat(v: Vector3)
	return Vector3.new(v.X, 0, v.Z)
end

-- A sitter bot: serves the most urgent request, soothes tantrums nearby.
local function newBot(engine, player)
	local bot = { player = player, goal = nil, lastSoothe = -1, deliveries = 0, pickups = 0, soothes = 0 }
	local daycare = engine.Workspace:FindFirstChild("Daycare")
	local stations = {}
	for _, d in daycare.Stations:GetDescendants() do
		if d:IsA("BasePart") and d:GetAttribute("Item") then
			stations[d:GetAttribute("Item")] = d
		end
	end

	local function root()
		local character = player.Character
		return character and character:FindFirstChild("HumanoidRootPart")
	end

	local function moveToward(target: Vector3, stopAt: number, dt: number): boolean
		local r = root()
		local here = r.Position
		local delta = flat(target - here)
		local d = delta.Magnitude
		if d <= stopAt then
			return true
		end
		local speed = player.Character:FindFirstChildOfClass("Humanoid").WalkSpeed
		local step = math.min(d - stopAt + 0.01, speed * dt)
		local nextPos = here + delta.Unit * step
		player.Character:PivotTo(CFrame.new(nextPos))
		return flat(target - nextPos).Magnitude <= stopAt
	end

	function bot.step(dt)
		local state = engine.game.ReplicatedStorage:FindFirstChild("DaycareState")
		if not state or state:GetAttribute("Phase") ~= "Shift" then
			bot.goal = nil
			return
		end
		local babies = daycare.Babies:GetChildren()
		local held = itemsOf(player)

		-- Tantrums first.
		for _, anchor in babies do
			if anchor:GetAttribute("State") == "Tantrum" then
				if moveToward(anchor.CFrame.Position, 6, dt) and engine.now - bot.lastSoothe >= 1.3 then
					bot.lastSoothe = engine.now
					engine:trigger(anchor:FindFirstChildWhichIsA("ProximityPrompt", true), player)
					bot.soothes += 1
				end
				return
			end
		end

		-- Deliver what we carry.
		for _, anchor in babies do
			if
				anchor:GetAttribute("State") == "Requesting" and table.find(held, anchor:GetAttribute("Item"))
			then
				if moveToward(anchor.CFrame.Position, 6, dt) then
					engine:trigger(anchor:FindFirstChildWhichIsA("ProximityPrompt", true), player)
					bot.deliveries += 1
				end
				return
			end
		end

		-- Fetch for the most urgent request.
		local best
		for _, anchor in babies do
			if anchor:GetAttribute("State") == "Requesting" then
				if
					not best
					or anchor:GetAttribute("RequestDeadline") < best:GetAttribute("RequestDeadline")
				then
					best = anchor
				end
			end
		end
		if best then
			local station = stations[best:GetAttribute("Item")]
			if moveToward(station.Position, 7, dt) then
				engine:trigger(station:FindFirstChild("TakePrompt", true), player)
				bot.pickups += 1
			end
		end
	end
	return bot
end

return { new = newBot, itemsOf = itemsOf, flat = flat }
