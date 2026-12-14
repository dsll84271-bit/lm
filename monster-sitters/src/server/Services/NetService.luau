--!strict
--[[
	Creates all remotes and wraps every client→server handler with:
	  1. per-player, per-remote token-bucket rate limiting
	  2. strict argument validation (Logic/Validate)
	  3. pcall isolation so one bad request cannot break the service
	Rejections are counted per player for the security log.
]]

local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Shared = ReplicatedStorage.Shared
local Remotes = require(Shared.Net.Remotes)
local RateLimiter = require(Shared.Logic.RateLimiter)
local Validate = require(Shared.Logic.Validate)
local Tuning = require(Shared.Config.Tuning)

type Validator = Validate.Validator

local NetService = {}

local folder: Folder
local events: { [string]: RemoteEvent } = {}
local functions: { [string]: RemoteFunction } = {}
local limiters: { [string]: any } = {}
local rejections: { [Player]: number } = {}

local function limiterFor(name: string)
	local limiter = limiters[name]
	if not limiter then
		local spec = (Tuning.RateLimits :: any)[name] or Tuning.RateLimits.Default
		limiter = RateLimiter.new(spec[1], spec[2], os.clock)
		limiters[name] = limiter
	end
	return limiter
end

local function reject(player: Player, name: string, reason: string)
	rejections[player] = (rejections[player] or 0) + 1
	local count = rejections[player]
	-- Log the first few and then every 50th to avoid log spam from abusers.
	if count <= 5 or count % 50 == 0 then
		warn(string.format("[Net] rejected %s from %s (%d): %s", name, player.Name, count, reason))
	end
end

function NetService.init()
	folder = Instance.new("Folder")
	folder.Name = Remotes.FolderName
	for _, name in Remotes.Events do
		local remote = Instance.new("RemoteEvent")
		remote.Name = name
		remote.Parent = folder
		events[name] = remote
	end
	for _, name in Remotes.Functions do
		local remote = Instance.new("RemoteFunction")
		remote.Name = name
		remote.Parent = folder
		functions[name] = remote
	end
	folder.Parent = ReplicatedStorage

	Players.PlayerRemoving:Connect(function(player)
		rejections[player] = nil
		for _, limiter in limiters do
			limiter:remove(player)
		end
	end)
end

-- Client → server event with validation.
function NetService.on(name: string, validators: { Validator }, handler: (Player, ...any) -> ())
	local remote = assert(events[name], "unknown remote event " .. name)
	remote.OnServerEvent:Connect(function(player: Player, ...: any)
		if not limiterFor(name):allow(player) then
			reject(player, name, "rate limited")
			return
		end
		local ok, err = Validate.args(validators, ...)
		if not ok then
			reject(player, name, err or "invalid")
			return
		end
		local success, problem = pcall(handler, player, ...)
		if not success then
			warn(string.format("[Net] handler %s errored: %s", name, tostring(problem)))
		end
	end)
end

-- Client → server request/response. Handlers return a plain table.
function NetService.onInvoke(
	name: string,
	validators: { Validator },
	handler: (Player, ...any) -> { [string]: any }
)
	local remote = assert(functions[name], "unknown remote function " .. name)
	remote.OnServerInvoke = function(player: Player, ...: any)
		if not limiterFor(name):allow(player) then
			reject(player, name, "rate limited")
			return { ok = false, err = "Slow down!" }
		end
		local ok, err = Validate.args(validators, ...)
		if not ok then
			reject(player, name, err or "invalid")
			return { ok = false, err = "Invalid request" }
		end
		local success, result = pcall(handler, player, ...)
		if not success then
			warn(string.format("[Net] invoke %s errored: %s", name, tostring(result)))
			return { ok = false, err = "Something went wrong" }
		end
		return result
	end
end

function NetService.fire(name: string, player: Player, ...: any)
	local remote = assert(events[name], "unknown remote event " .. name)
	remote:FireClient(player, ...)
end

function NetService.fireAll(name: string, ...: any)
	local remote = assert(events[name], "unknown remote event " .. name)
	remote:FireAllClients(...)
end

function NetService.notify(player: Player, text: string, kind: string?)
	NetService.fire(Remotes.Events.Notify, player, text, kind or "info")
end

function NetService.notifyAll(text: string, kind: string?)
	NetService.fireAll(Remotes.Events.Notify, text, kind or "info")
end

function NetService.rejectionCount(player: Player): number
	return rejections[player] or 0
end

return NetService
