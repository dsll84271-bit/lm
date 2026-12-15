--[[
	Fake engine: just enough of the Roblox runtime to boot the REAL server
	scripts headlessly in Lune and drive them with scripted bot players.

	Provides
	  * virtual time: task.wait/spawn/delay/defer/cancel, os.clock and
	    Workspace:GetServerTimeNow all run on a clock advanced by the test
	  * signals on instances: Players.PlayerAdded/PlayerRemoving,
	    Player.CharacterAdded, ProximityPrompt.Triggered,
	    RemoteEvent.OnServerEvent, MarketplaceService events
	  * remotes: FireClient/FireAllClients are recorded per player,
	    RemoteFunction.OnServerInvoke callbacks can be invoked
	  * DataStoreService with an in-memory store that survives "server
	    restarts" (pass the same store into a new engine), failure injection
	  * MarketplaceService.ProcessReceipt, AnalyticsService logging
	  * BasePart.Position, Model:PivotTo, Player.UserId/Character/Kick

	It is NOT a physics or rendering engine: characters move only when the
	test moves them, and nothing replicates. Anything that needs the real
	engine is covered by the Studio checklist in docs/TESTING.md.
]]

local roblox = require("@lune/roblox")

local Engine = {}
Engine.__index = Engine

local function deepCopy(v)
	if type(v) ~= "table" then
		return v
	end
	local out = {}
	for k, x in v do
		out[deepCopy(k)] = deepCopy(x)
	end
	return out
end

-- In-memory DataStore that serialises values (deep copies) like the real one.
function Engine.newDataStore()
	local store = { data = {}, failNext = 0, calls = 0 }
	function store.GetAsync(_self, key)
		store.calls += 1
		if store.failNext > 0 then
			store.failNext -= 1
			error("DataStore request failed (injected)")
		end
		return deepCopy(store.data[key])
	end
	function store.UpdateAsync(_self, key, transform)
		store.calls += 1
		if store.failNext > 0 then
			store.failNext -= 1
			error("DataStore request failed (injected)")
		end
		local result = transform(deepCopy(store.data[key]))
		if result ~= nil then
			store.data[key] = deepCopy(result)
		end
		return deepCopy(result)
	end
	return store
end

-- Engine shims are registered once per process (Lune refuses to register a
-- property twice) and act on whichever engine is current.
-- Strong keys on purpose: Lune hands out one userdata per live instance and
-- recreates it after garbage collection, so a weak key would silently drop
-- every connected handler. Holding the key keeps the identity stable.
local signals = {}
local function signalOf(instance, name)
	local per = signals[instance]
	if not per then
		per = {}
		signals[instance] = per
	end
	local s = per[name]
	if not s then
		s = Engine.current.newSignal()
		per[name] = s
	end
	return s
end
Engine.signalOf = signalOf

local registered = false
local function registerShims()
	if registered then
		return
	end
	registered = true
	local function eventProperty(className, name)
		roblox.implementProperty(className, name, function(instance)
			return signalOf(instance, name)
		end)
	end
	for _, pair in
		{
			{ "Players", "PlayerAdded" },
			{ "Players", "PlayerRemoving" },
			{ "Player", "CharacterAdded" },
			{ "Player", "CharacterRemoving" },
			{ "ProximityPrompt", "Triggered" },
			{ "RemoteEvent", "OnServerEvent" },
			{ "RemoteEvent", "OnClientEvent" },
			{ "MarketplaceService", "PromptGamePassPurchaseFinished" },
			{ "MarketplaceService", "PromptProductPurchaseFinished" },
			{ "RunService", "Heartbeat" },
			{ "RunService", "Stepped" },
			{ "Instance", "AncestryChanged" },
			{ "Instance", "ChildAdded" },
			{ "Instance", "ChildRemoved" },
			{ "Instance", "Destroying" },
		}
	do
		eventProperty(pair[1], pair[2])
	end

	-- Per-instance plain storage for properties Lune cannot hold.
	local store = {} -- strong keys, see `signals`
	local function slot(instance)
		local s = store[instance]
		if not s then
			s = {}
			store[instance] = s
		end
		return s
	end
	local function storedProperty(className, name, default)
		roblox.implementProperty(className, name, function(instance)
			local v = slot(instance)[name]
			if v == nil then
				return default
			end
			return v
		end, function(instance, value)
			slot(instance)[name] = value
		end)
	end
	storedProperty("RemoteFunction", "OnServerInvoke", nil)
	storedProperty("MarketplaceService", "ProcessReceipt", nil)
	storedProperty("BindableFunction", "OnInvoke", nil)

	-- Methods ------------------------------------------------------------------
	local function method(className, name, fn)
		roblox.implementMethod(className, name, fn)
	end
	method("Instance", "WaitForChild", function(instance, name)
		local child = instance:FindFirstChild(name)
		while not child do
			Engine.current.task.wait(0.1)
			child = instance:FindFirstChild(name)
		end
		return child
	end)
	method("Players", "GetPlayers", function(players)
		local list = {}
		for _, child in players:GetChildren() do
			if child.ClassName == "Player" then
				table.insert(list, child)
			end
		end
		return list
	end)
	method("Players", "GetPlayerByUserId", function(players, userId)
		for _, child in players:GetChildren() do
			if child.ClassName == "Player" and child.UserId == userId then
				return child
			end
		end
		return nil
	end)
	method("Player", "Kick", function(player, message)
		table.insert(Engine.current.kicked, { userId = player.UserId, message = message })
		Engine.current:removePlayer(player)
	end)
	method("Player", "IsFriendsWith", function(player, otherId)
		return Engine.current.friends ~= nil
			and Engine.current.friends[player.UserId .. ":" .. otherId] == true
	end)
	method("Player", "LoadCharacter", function(player)
		Engine.current:spawnCharacter(player)
	end)
	method("Model", "PivotTo", function(model, cframe)
		local primary = model.PrimaryPart
		if not primary then
			return
		end
		local delta = cframe * primary.CFrame:Inverse()
		for _, d in model:GetDescendants() do
			if d:IsA("BasePart") then
				d.CFrame = delta * d.CFrame
				d.Position = d.CFrame.Position -- Lune cannot derive Position
			end
		end
	end)
	method("Model", "GetPivot", function(model)
		return if model.PrimaryPart then model.PrimaryPart.CFrame else roblox.CFrame.new()
	end)
	method("RemoteEvent", "FireClient", function(remote, player, ...)
		local entry = { name = remote.Name, args = table.pack(...), at = Engine.current.now }
		local log = Engine.current.clientLog[player.UserId]
		if not log then
			log = {}
			Engine.current.clientLog[player.UserId] = log
		end
		table.insert(log, entry)
	end)
	method("RemoteEvent", "FireAllClients", function(remote, ...)
		local entry = { name = remote.Name, args = table.pack(...), at = Engine.current.now }
		table.insert(Engine.current.allLog, entry)
	end)
	method("RunService", "IsStudio", function()
		return Engine.current.studio == true
	end)
	method("RunService", "IsServer", function()
		return true
	end)
	method("RunService", "IsClient", function()
		return false
	end)
	method("Workspace", "GetServerTimeNow", function()
		return 1000 + Engine.current.now
	end)
	method("DataStoreService", "GetDataStore", function()
		return Engine.current.dataStore
	end)
	method("MarketplaceService", "UserOwnsGamePassAsync", function(_m, userId, passId)
		return Engine.current.ownedPasses ~= nil
			and Engine.current.ownedPasses[userId .. ":" .. passId] == true
	end)
	method("MarketplaceService", "PromptProductPurchase", function(_m, player, productId)
		table.insert(Engine.current.purchasePrompts, { userId = player.UserId, productId = productId })
	end)
	method("MarketplaceService", "PromptGamePassPurchase", function(_m, player, passId)
		table.insert(Engine.current.purchasePrompts, { userId = player.UserId, passId = passId })
	end)
	for _, name in
		{ "LogOnboardingFunnelStepEvent", "LogEconomyEvent", "LogCustomEvent", "LogProgressionEvent" }
	do
		method("AnalyticsService", name, function(_a, ...)
			table.insert(Engine.current.analytics, { kind = name, args = table.pack(...) })
		end)
	end
	method("DataModel", "BindToClose", function(_g, fn)
		Engine.current.closeHandlers = Engine.current.closeHandlers or {}
		table.insert(Engine.current.closeHandlers, fn)
	end)
end

function Engine.new(options)
	options = options or {}
	local self = setmetatable({}, Engine)
	self.now = 0
	self.queue = {}
	self.seq = 0
	self.errors = {}
	self.warnings = {}
	self.prints = {}
	self.clientLog = {} -- [userId] = { { name, args } }
	self.allLog = {}
	self.kicked = {}
	self.analytics = {}
	self.purchasePrompts = {}
	self.dataStore = options.dataStore or Engine.newDataStore()

	local engine = self
	Engine.current = self
	self.studio = options.studio == true
	self.signalOf = signalOf

	-- Scheduler ---------------------------------------------------------------
	local function resume(co, ...)
		local ok, err = coroutine.resume(co, ...)
		if not ok then
			table.insert(engine.errors, debug.traceback(co, tostring(err)))
		end
	end
	local function schedule(at, co, ...)
		engine.seq += 1
		table.insert(engine.queue, { at = at, seq = engine.seq, co = co, args = table.pack(...) })
	end
	self.resume = resume

	local cancelled = setmetatable({}, { __mode = "k" })
	local vtask = {}
	function vtask.spawn(f, ...)
		local co = if type(f) == "thread" then f else coroutine.create(f)
		resume(co, ...)
		return co
	end
	function vtask.defer(f, ...)
		local co = if type(f) == "thread" then f else coroutine.create(f)
		schedule(engine.now, co, ...)
		return co
	end
	function vtask.delay(d, f, ...)
		local co = if type(f) == "thread" then f else coroutine.create(f)
		schedule(engine.now + math.max(0, d or 0), co, ...)
		return co
	end
	function vtask.wait(d)
		local co = coroutine.running()
		local started = engine.now
		schedule(engine.now + math.max(d or 0, 1 / 60), co)
		coroutine.yield()
		return engine.now - started
	end
	function vtask.cancel(co)
		cancelled[co] = true
	end
	self.task = vtask
	self.cancelled = cancelled

	local vos = setmetatable({
		clock = function()
			return engine.now
		end,
	}, { __index = os })

	-- Random shim (Lune has no Random). Deterministic per engine.
	local seed = options.seed or 12345
	local Random = {
		new = function(s)
			local state = math.floor(math.abs(s or seed)) % 4294967296
			local r = {}
			function r.NextNumber(_self, lo, hi)
				state = (1664525 * state + 1013904223) % 4294967296
				local u = state / 4294967296
				lo = lo or 0
				hi = hi or 1
				return lo + (hi - lo) * u
			end
			function r.NextInteger(selfR, lo, hi)
				return math.min(hi, lo + math.floor(selfR:NextNumber() * (hi - lo + 1)))
			end
			return r
		end,
	}

	-- Signals -----------------------------------------------------------------
	local function newSignal()
		local signal = { handlers = {} }
		function signal.Connect(_s, fn)
			local conn = { Connected = true }
			table.insert(signal.handlers, { fn = fn, conn = conn })
			function conn.Disconnect(c)
				c.Connected = false
			end
			return conn
		end
		function signal.Once(s, fn)
			local conn
			conn = s:Connect(function(...)
				conn:Disconnect()
				fn(...)
			end)
			return conn
		end
		function signal.Wait(s)
			local co = coroutine.running()
			s:Once(function(...)
				resume(co, ...)
			end)
			return coroutine.yield()
		end
		function signal.Fire(_s, ...)
			for _, h in table.clone(signal.handlers) do
				if h.conn.Connected then
					vtask.spawn(h.fn, ...)
				end
			end
		end
		return signal
	end
	self.newSignal = newSignal
	registerShims()

	-- Load a fresh copy of the place with these globals.
	local function capture(list)
		return function(...)
			local parts = {}
			for i = 1, select("#", ...) do
				table.insert(parts, tostring((select(i, ...))))
			end
			table.insert(list, table.concat(parts, " "))
		end
	end
	self.place = require("./place")(options.placePath or "build/test.rbxl", {
		task = vtask,
		os = vos,
		Random = Random,
		warn = capture(self.warnings),
		print = capture(self.prints),
		typeof = typeof,
	}, { skipBuild = options.skipBuild ~= false })
	self.game = self.place.game
	self.game.JobId = "fake-job-" .. tostring(seed)
	self.Players = self.game:GetService("Players")
	self.Workspace = self.game:GetService("Workspace")
	return self
end

-- Runs the server bootstrap (Main.server.luau) inside a virtual-time thread.
function Engine:bootServer()
	local main = self.game:GetService("ServerScriptService").Server.Main
	local chunk = self.place.runScript(main)
	self.task.spawn(chunk)
	self:advance(0.5)
	Engine.syncPositions(self.Workspace)
end

-- Lune keeps BasePart.Position as a separate stored value; mirror CFrame.
function Engine.syncPositions(root)
	for _, d in root:GetDescendants() do
		if d:IsA("BasePart") then
			d.Position = d.CFrame.Position
		end
	end
end

-- Advances virtual time, resuming every thread that is due, in order.
function Engine:advance(seconds)
	local target = self.now + seconds
	while true do
		local bestIndex, best = nil, nil
		for i, entry in self.queue do
			if
				entry.at <= target
				and (not best or entry.at < best.at or (entry.at == best.at and entry.seq < best.seq))
			then
				bestIndex, best = i, entry
			end
		end
		if not best then
			break
		end
		table.remove(self.queue, bestIndex)
		self.now = math.max(self.now, best.at)
		if not self.cancelled[best.co] and coroutine.status(best.co) == "suspended" then
			self.resume(best.co, table.unpack(best.args, 1, best.args.n))
		end
	end
	self.now = target
end

-- Runs `seconds` of virtual time, calling onStep(dt) every `step` seconds.
function Engine:run(seconds, step, onStep)
	local elapsed = 0
	while elapsed < seconds - 1e-9 do
		self:advance(step)
		elapsed += step
		if onStep then
			onStep(step)
		end
	end
end

local nextUserId = 1000
function Engine:spawnCharacter(player)
	local Instance = roblox.Instance
	local model = Instance.new("Model")
	model.Name = player.Name
	local root = Instance.new("Part")
	root.Name = "HumanoidRootPart"
	root.Size = roblox.Vector3.new(2, 2, 1)
	root.CFrame = roblox.CFrame.new(0, 3, 46)
	root.Parent = model
	local head = Instance.new("Part")
	head.Name = "Head"
	head.Size = roblox.Vector3.new(2, 1, 1)
	head.CFrame = roblox.CFrame.new(0, 4.5, 46)
	head.Parent = model
	local humanoid = Instance.new("Humanoid")
	-- Non-serialised properties have no default in Lune: set them explicitly.
	humanoid.Health = 100
	humanoid.MaxHealth = 100
	humanoid.Parent = model
	model.PrimaryPart = root
	model.Parent = self.Workspace
	Engine.syncPositions(model)
	player.Character = model
	self.signalOf(player, "CharacterAdded"):Fire(model)
	return model
end

function Engine:addPlayer(name, userId)
	nextUserId += 1
	local player = roblox.Instance.new("Player")
	player.Name = name or ("Bot" .. nextUserId)
	player.DisplayName = player.Name
	player.UserId = userId or nextUserId
	player.Character = nil
	player.Parent = self.Players
	self.signalOf(self.Players, "PlayerAdded"):Fire(player)
	self:spawnCharacter(player)
	self:advance(0.2)
	return player
end

function Engine:removePlayer(player)
	if player.Parent == nil then
		return
	end
	self.signalOf(self.Players, "PlayerRemoving"):Fire(player)
	if player.Character then
		player.Character:Destroy()
		player.Character = nil
	end
	player.Parent = nil
end

function Engine:shutdown()
	for _, fn in self.closeHandlers or {} do
		self.task.spawn(fn)
	end
	self:advance(30)
end

-- Client → server -------------------------------------------------------------
function Engine:remote(name)
	return self.game:GetService("ReplicatedStorage").Remotes:FindFirstChild(name)
end

function Engine:fireServer(player, name, ...)
	self.signalOf(self:remote(name), "OnServerEvent"):Fire(player, ...)
end

function Engine:invokeServer(player, name, ...)
	local callback = self:remote(name).OnServerInvoke
	assert(callback, "no OnServerInvoke for " .. name)
	local done, result = false, nil
	local args = table.pack(...)
	self.task.spawn(function()
		result = callback(player, table.unpack(args, 1, args.n))
		done = true
	end)
	local guard = 0
	while not done and guard < 100 do
		self:advance(0.1)
		guard += 1
	end
	return result
end

function Engine:trigger(prompt, player)
	self.signalOf(prompt, "Triggered"):Fire(player)
end

-- Messages the server sent to one player (optionally only one remote).
function Engine:sent(player, name)
	local out = {}
	for _, entry in self.clientLog[player.UserId] or {} do
		if name == nil or entry.name == name then
			table.insert(out, entry)
		end
	end
	return out
end

function Engine:lastSent(player, name)
	local list = self:sent(player, name)
	return list[#list]
end

function Engine:broadcasts(name)
	local out = {}
	for _, entry in self.allLog do
		if entry.name == name then
			table.insert(out, entry)
		end
	end
	return out
end

return Engine
