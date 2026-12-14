--!strict
--[[
	Owns every loaded player's SaveData.

	* Loads through SessionStore (session lock) and SaveSchema (migrate +
	  sanitize). A player whose data cannot be loaded is kicked with a friendly
	  message instead of playing on defaults (which would risk overwriting).
	* All mutations go through DataService.mutate so changes are marked dirty
	  and synced to the owning client (debounced).
	* Autosave every Tuning.Data.AutosaveSeconds when dirty, plus a heartbeat
	  save to refresh the lock; final save + lock release on leave and on
	  BindToClose.
	* If DataStores are unavailable (Studio without API access) an in-memory
	  MockStore is used and a warning is printed. Nothing persists in that mode.
]]

local DataStoreService = game:GetService("DataStoreService")
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local RunService = game:GetService("RunService")

local Shared = ReplicatedStorage.Shared
local Tuning = require(Shared.Config.Tuning)
local SaveSchema = require(Shared.Logic.SaveSchema)
local Signal = require(Shared.Util.Signal)
local Remotes = require(Shared.Net.Remotes)
local Daily = require(Shared.Logic.Daily)
local SessionStore = require(script.Parent.Parent.Data.SessionStore)
local MockStore = require(script.Parent.Parent.Data.MockStore)

type SaveData = SaveSchema.SaveData

type Profile = {
	data: SaveData,
	dirty: boolean,
	lastSave: number,
	sessionStart: number,
	syncQueued: boolean,
	released: boolean,
}

local DataService = {}
DataService.Loaded = Signal.new() -- (player, data)
DataService.usingMockStore = false

local profiles: { [Player]: Profile } = {}
local loading: { [Player]: boolean } = {}
local sessionStore: any
local NetService: any
local Telemetry: any

local function key(player: Player): string
	return Tuning.Data.KeyPrefix .. tostring(player.UserId)
end

local function pickStore(): any
	local ok, store = pcall(function()
		return DataStoreService:GetDataStore(Tuning.Data.DataStoreName)
	end)
	if ok and store then
		-- In Studio, GetDataStore can succeed while requests fail later; probe once.
		if RunService:IsStudio() then
			local probeOk = pcall(function()
				store:GetAsync("__probe")
			end)
			if not probeOk then
				warn(
					"[DataService] DataStores unavailable in Studio (enable API access); using in-memory store"
				)
				DataService.usingMockStore = true
				return MockStore.new()
			end
		end
		return store
	end
	warn("[DataService] DataStores unavailable; using in-memory store. Nothing will persist!")
	DataService.usingMockStore = true
	return MockStore.new()
end

function DataService.init(services: { [string]: any })
	NetService = services.NetService
	Telemetry = services.Telemetry
	sessionStore = SessionStore.new({
		store = pickStore(),
		jobId = if game.JobId ~= "" then game.JobId else ("studio-" .. tostring(os.time())),
		now = os.time,
		wait = function(seconds: number)
			task.wait(seconds)
		end,
		lockTimeout = Tuning.Data.LockTimeoutSeconds,
		loadRetries = Tuning.Data.LoadRetries,
		retryWait = Tuning.Data.LoadRetryWaitSeconds,
		log = function(message: string)
			warn("[DataService] " .. message)
		end,
	})
end

local function syncNow(player: Player)
	local profile = profiles[player]
	if not profile then
		return
	end
	profile.syncQueued = false
	local view = SaveSchema.toClientView(profile.data)
	view.serverDay = Daily.dayNumber(os.time())
	NetService.fire(Remotes.Events.DataSync, player, view)
end

local function queueSync(player: Player)
	local profile = profiles[player]
	if not profile or profile.syncQueued then
		return
	end
	profile.syncQueued = true
	task.delay(Tuning.Data.SyncDebounceSeconds, syncNow, player)
end

local function saveProfile(player: Player, release: boolean): boolean
	local profile = profiles[player]
	if not profile or profile.released then
		return false
	end
	if release then
		profile.data.stats.playSeconds += math.max(0, os.time() - profile.sessionStart)
		profile.sessionStart = os.time()
	end
	local result = sessionStore:save(key(player), profile.data, release)
	if result.ok then
		profile.dirty = false
		profile.lastSave = os.clock()
		if release then
			profile.released = true
		end
		return true
	end
	warn(string.format("[DataService] save failed for %s: %s", player.Name, tostring(result.err)))
	if result.err == "lockLost" then
		-- Another server owns this player now; never write again from here.
		profile.released = true
		player:Kick("Your sitter data was opened in another server. Please rejoin.")
	end
	return false
end

local function onPlayerAdded(player: Player)
	if profiles[player] or loading[player] then
		return
	end
	loading[player] = true
	local result = sessionStore:load(key(player))
	loading[player] = nil

	if not result.ok then
		warn(string.format("[DataService] load failed for %s: %s", player.Name, tostring(result.err)))
		player:Kick("We couldn't load your daycare data. Please rejoin in a moment. Nothing was lost.")
		return
	end

	local migrated = SaveSchema.migrate(result.data, os.time())
	if not migrated.ok then
		-- Refuse to touch data we cannot read (e.g. written by a newer version).
		warn(string.format("[DataService] migrate failed for %s: %s", player.Name, tostring(migrated.err)))
		sessionStore:save(key(player), result.data, true)
		player:Kick("Monster Sitters was updated. Please rejoin to get the new version.")
		return
	end

	local data = migrated.data :: SaveData
	data.lastJoin = os.time()
	data.stats.sessions += 1

	if player.Parent ~= Players then
		-- Left while loading: release the lock with the (migrated) data.
		sessionStore:save(key(player), data, true)
		return
	end

	profiles[player] = {
		data = data,
		dirty = true,
		lastSave = os.clock(),
		sessionStart = os.time(),
		syncQueued = false,
		released = false,
	}
	syncNow(player)
	DataService.Loaded:Fire(player, data)
	Telemetry.funnel(player, Telemetry.Funnel.Joined)
end

local function onPlayerRemoving(player: Player)
	if profiles[player] then
		saveProfile(player, true)
		profiles[player] = nil
	end
end

function DataService.start()
	Players.PlayerAdded:Connect(function(player)
		task.spawn(onPlayerAdded, player)
	end)
	for _, player in Players:GetPlayers() do
		task.spawn(onPlayerAdded, player)
	end
	Players.PlayerRemoving:Connect(onPlayerRemoving)

	-- Autosave + lock heartbeat.
	task.spawn(function()
		while true do
			task.wait(5)
			local now = os.clock()
			for player, profile in profiles do
				local age = now - profile.lastSave
				if
					(profile.dirty and age >= Tuning.Data.AutosaveSeconds)
					or age >= Tuning.Data.HeartbeatSaveSeconds
				then
					task.spawn(saveProfile, player, false)
				end
			end
		end
	end)

	game:BindToClose(function()
		local pending = 0
		for player in profiles do
			pending += 1
			task.spawn(function()
				saveProfile(player, true)
				pending -= 1
			end)
		end
		local deadline = os.clock() + 25
		while pending > 0 and os.clock() < deadline do
			task.wait(0.1)
		end
	end)
end

function DataService.getData(player: Player): SaveData?
	local profile = profiles[player]
	return if profile then profile.data else nil
end

function DataService.isLoaded(player: Player): boolean
	return profiles[player] ~= nil
end

-- Mutate a player's data. Returns false if the profile is not loaded.
function DataService.mutate(player: Player, fn: (SaveData) -> ()): boolean
	local profile = profiles[player]
	if not profile or profile.released then
		return false
	end
	fn(profile.data)
	profile.dirty = true
	queueSync(player)
	return true
end

function DataService.addCoins(
	player: Player,
	amount: number,
	transactionType: Enum.AnalyticsEconomyTransactionType,
	sku: string
)
	if amount <= 0 then
		return
	end
	local balance = 0
	DataService.mutate(player, function(d)
		d.coins = math.min(1e12, d.coins + math.floor(amount))
		d.lifetimeCoins = math.min(1e12, d.lifetimeCoins + math.floor(amount))
		balance = d.coins
	end)
	Telemetry.economy(player, true, amount, balance, transactionType, sku)
end

-- Returns true if the player could afford it (and the coins were removed).
function DataService.spendCoins(player: Player, amount: number, sku: string): boolean
	local data = DataService.getData(player)
	if not data or amount < 0 or data.coins < amount then
		return false
	end
	local balance = 0
	DataService.mutate(player, function(d)
		d.coins -= amount
		balance = d.coins
	end)
	Telemetry.economy(player, false, amount, balance, Enum.AnalyticsEconomyTransactionType.Shop, sku)
	return true
end

-- Immediate save without releasing (used after purchases).
function DataService.saveNow(player: Player): boolean
	return saveProfile(player, false)
end

function DataService.syncNow(player: Player)
	syncNow(player)
end

return DataService
