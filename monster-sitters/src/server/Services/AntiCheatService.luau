--!strict
--[[
	Movement sanity checks (Logic/MovementCheck) sampled every 0.5 s.
	Corrections are silent teleports back to the last valid position.
	Knockback from tantrums grants a short grace window.

	This is deliberately conservative: legitimate lag spikes cost at most a
	small rubber-band, never a kick. Economy exploits are prevented by server
	authority, not by this service.
]]

local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local MovementCheck = require(ReplicatedStorage.Shared.Logic.MovementCheck)
local Tuning = require(ReplicatedStorage.Shared.Config.Tuning)

local AntiCheatService = {}

local trackers: { [Player]: MovementCheck.Tracker } = {}
local graceUntil: { [Player]: number } = {}
local corrections: { [Player]: number } = {}
local PlayerService: any

function AntiCheatService.init(services: { [string]: any })
	PlayerService = services.PlayerService
end

function AntiCheatService.grantGrace(player: Player, seconds: number)
	graceUntil[player] = math.max(graceUntil[player] or 0, os.clock() + seconds)
end

function AntiCheatService.corrections(player: Player): number
	return corrections[player] or 0
end

function AntiCheatService.start()
	local function onPlayer(player: Player)
		trackers[player] = MovementCheck.new()
		player.CharacterAdded:Connect(function()
			trackers[player] = MovementCheck.new()
			AntiCheatService.grantGrace(player, 3)
		end)
	end
	Players.PlayerAdded:Connect(onPlayer)
	for _, player in Players:GetPlayers() do
		onPlayer(player)
	end
	Players.PlayerRemoving:Connect(function(player)
		trackers[player] = nil
		graceUntil[player] = nil
		corrections[player] = nil
	end)

	task.spawn(function()
		while true do
			task.wait(Tuning.Movement.SampleSeconds)
			local now = os.clock()
			for player, tracker in trackers do
				local root = PlayerService.rootPart(player)
				if root then
					local verdict = MovementCheck.sample(
						tracker,
						root.Position,
						now,
						PlayerService.walkSpeed(player),
						graceUntil[player] or 0
					)
					if verdict == "correct" and tracker.lastValid then
						corrections[player] = (corrections[player] or 0) + 1
						local character = player.Character
						if character then
							character:PivotTo(
								CFrame.new((tracker.lastValid :: Vector3) + Vector3.new(0, 3, 0))
							)
						end
						MovementCheck.reset(tracker, tracker.lastValid :: Vector3, now)
						if corrections[player] <= 3 or corrections[player] % 20 == 0 then
							warn(
								string.format(
									"[AntiCheat] corrected %s (%d)",
									player.Name,
									corrections[player]
								)
							)
						end
					end
				end
			end
		end
	end)
end

return AntiCheatService
