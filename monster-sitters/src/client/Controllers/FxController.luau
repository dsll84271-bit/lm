--!strict
--[[
	Juice: floating rewards, hearts, music notes, stomp shockwaves, camera
	shake, tantrum knockback, and the Supporter crown over players' heads.

	Reduce Motion (Settings) turns off camera shake and shrinks bursts.
	Knockback stays on because it is part of the gameplay (and the server's
	movement check grants a grace window for it).
]]

local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local SoundService = game:GetService("SoundService")
local TweenService = game:GetService("TweenService")
local Workspace = game:GetService("Workspace")

local Shared = ReplicatedStorage:WaitForChild("Shared")
local Remotes = require(Shared.Net.Remotes)

local Ui = require(script.Parent.Parent.UI.Ui)
local StateController = require(script.Parent.StateController)
local BabyRenderer = require(script.Parent.BabyRenderer)
local ToastController = require(script.Parent.ToastController)

local FxController = {}

-- Engine-bundled sounds (no uploads). Paths must be confirmed in Studio; a
-- missing file only logs a warning. See docs/ASSET_LICENCES.md.
local SOUNDS = {
	happy = "rbxasset://sounds/electronicpingshort.wav",
	stomp = "rbxasset://sounds/action_jump_land.mp3",
	pop = "rbxasset://sounds/swoosh.wav",
}

local folder: Folder
local sounds: { [string]: Sound } = {}
local localPlayer = Players.LocalPlayer

local function play(name: string, volume: number?)
	local sound = sounds[name]
	if sound then
		sound.Volume = volume or 0.4
		SoundService:PlayLocalSound(sound)
	end
end

local function floater(position: Vector3, text: string, size: number, rise: number, lifetime: number)
	local holder = Instance.new("Part")
	holder.Anchored = true
	holder.CanCollide = false
	holder.CanQuery = false
	holder.CanTouch = false
	holder.Transparency = 1
	holder.Size = Vector3.new(0.2, 0.2, 0.2)
	holder.CFrame = CFrame.new(position)
	holder.Parent = folder
	local gui = Ui.new("BillboardGui", {
		Size = UDim2.fromOffset(size * 4, size * 1.4),
		AlwaysOnTop = true,
		LightInfluence = 0,
		MaxDistance = 120,
		Parent = holder,
	})
	local label = Ui.label({
		Size = UDim2.fromScale(1, 1),
		TextScaled = true,
		Text = text,
		TextStrokeTransparency = 0.2,
		TextStrokeColor3 = Color3.new(1, 1, 1),
		Parent = gui,
	})
	local info = TweenInfo.new(lifetime, Enum.EasingStyle.Quad, Enum.EasingDirection.Out)
	TweenService:Create(gui, info, { StudsOffsetWorldSpace = Vector3.new(0, rise, 0) }):Play()
	TweenService:Create(
		label,
		TweenInfo.new(
			lifetime * 0.5,
			Enum.EasingStyle.Linear,
			Enum.EasingDirection.In,
			0,
			false,
			lifetime * 0.5
		),
		{ TextTransparency = 1, TextStrokeTransparency = 1 }
	):Play()
	task.delay(lifetime + 0.1, function()
		holder:Destroy()
	end)
end

local function burst(position: Vector3, icon: string, count: number, spread: number)
	if StateController.setting("reduceMotion") then
		count = math.max(1, count // 2)
	end
	for i = 1, count do
		local angle = (i / count) * math.pi * 2
		local offset =
			Vector3.new(math.cos(angle) * spread, math.random() * spread * 0.5, math.sin(angle) * spread)
		floater(position + offset, icon, 10, 3 + math.random() * 2, 1 + math.random() * 0.4)
	end
end

local function ring(position: Vector3, radius: number, color: Color3)
	local p = Instance.new("Part")
	p.Shape = Enum.PartType.Cylinder
	p.Anchored = true
	p.CanCollide = false
	p.CanQuery = false
	p.CanTouch = false
	p.Material = Enum.Material.Neon
	p.Color = color
	p.Transparency = 0.3
	p.Size = Vector3.new(0.3, 2, 2)
	p.CFrame = CFrame.new(position) * CFrame.Angles(0, 0, math.rad(90))
	p.Parent = folder
	local tween = TweenService:Create(
		p,
		TweenInfo.new(0.45, Enum.EasingStyle.Quad, Enum.EasingDirection.Out),
		{ Size = Vector3.new(0.3, radius * 2, radius * 2), Transparency = 1 }
	)
	tween:Play()
	tween.Completed:Connect(function()
		p:Destroy()
	end)
end

local function shake(amplitude: number, duration: number)
	if StateController.setting("reduceMotion") then
		return
	end
	local character = localPlayer.Character
	local humanoid = character and character:FindFirstChildOfClass("Humanoid")
	if not humanoid then
		return
	end
	local started = os.clock()
	task.spawn(function()
		while os.clock() - started < duration do
			local k = 1 - (os.clock() - started) / duration
			humanoid.CameraOffset =
				Vector3.new((math.random() - 0.5) * amplitude * k, (math.random() - 0.5) * amplitude * k, 0)
			task.wait()
		end
		humanoid.CameraOffset = Vector3.zero
	end)
end

local function rootPosition(): Vector3?
	local character = localPlayer.Character
	local root = character and character:FindFirstChild("HumanoidRootPart") :: BasePart?
	return root and root.Position
end

local function onCelebrate(babyId: any, kind: any, userId: any, coins: any)
	if type(babyId) ~= "number" or type(kind) ~= "string" then
		return
	end
	local position, size = BabyRenderer.positionOf(babyId)
	if not position then
		-- The visual may not exist yet (arrival): wait one frame and retry once.
		task.wait()
		position, size = BabyRenderer.positionOf(babyId)
		if not position then
			return
		end
	end
	local top = position + Vector3.new(0, size * 0.6, 0)
	local mine = type(userId) == "number" and userId == localPlayer.UserId

	if kind == "arrive" then
		burst(position, "☁️", 5, size * 0.5)
		play("pop", 0.25)
	elseif kind == "shiny" then
		burst(top, "✨", 8, size * 0.6)
		ToastController.show("✨ A shiny baby just arrived! ✨", "rare")
	elseif kind == "happy" then
		burst(top, "💖", 4, size * 0.4)
		if mine then
			floater(top + Vector3.new(0, 1, 0), "+" .. tostring(coins) .. " 🪙", 14, 5, 1.4)
			play("happy", 0.5)
		end
	elseif kind == "soothe" then
		burst(top, "🎵", 2, size * 0.4)
		if mine then
			floater(top, "+" .. tostring(coins) .. " 🪙", 12, 4, 1.1)
		end
	elseif kind == "calm" then
		burst(top, "😌", 3, size * 0.4)
	elseif kind == "tantrum" then
		floater(top, "💢", 16, 2, 0.8)
	elseif kind == "stomp" then
		local feet = position - Vector3.new(0, size * 0.45, 0)
		ring(feet, size * 1.8, Color3.fromRGB(255, 120, 100))
		local me = rootPosition()
		if me and (me - feet).Magnitude < 36 then
			shake(0.6, 0.35)
			play("stomp", 0.5)
		end
	end
end

local function onKnockback(origin: any, strength: any)
	if typeof(origin) ~= "Vector3" or type(strength) ~= "number" then
		return
	end
	local character = localPlayer.Character
	local humanoid = character and character:FindFirstChildOfClass("Humanoid")
	local root = character and character:FindFirstChild("HumanoidRootPart") :: BasePart?
	if not humanoid or not root then
		return
	end
	local away = root.Position - origin
	away = Vector3.new(away.X, 0, away.Z)
	local dir = if away.Magnitude > 0.1 then away.Unit else Vector3.new(0, 0, 1)
	strength = math.clamp(strength, 0, 80)
	humanoid:ChangeState(Enum.HumanoidStateType.Jumping)
	root.AssemblyLinearVelocity = dir * strength + Vector3.new(0, strength * 0.55, 0)
	floater(root.Position + Vector3.new(0, 3, 0), "Whoa!", 12, 3, 0.8)
end

-- Supporter crown (cosmetic only).
local function crownFor(player: Player)
	local function apply()
		local character = player.Character
		local head = character and character:FindFirstChild("Head")
		if not head then
			return
		end
		local existing = head:FindFirstChild("SupporterCrown")
		if player:GetAttribute("Supporter") ~= true then
			if existing then
				existing:Destroy()
			end
			return
		end
		if existing then
			return
		end
		local gui = Ui.new("BillboardGui", {
			Name = "SupporterCrown",
			Size = UDim2.fromOffset(40, 40),
			StudsOffsetWorldSpace = Vector3.new(0, 2.6, 0),
			LightInfluence = 0,
			MaxDistance = 80,
			Parent = head,
		})
		Ui.label({ Size = UDim2.fromScale(1, 1), TextScaled = true, Text = "👑", Parent = gui })
	end
	player.CharacterAdded:Connect(function(character)
		character:WaitForChild("Head", 5)
		apply()
	end)
	player:GetAttributeChangedSignal("Supporter"):Connect(apply)
	apply()
end

function FxController.start()
	folder = Instance.new("Folder")
	folder.Name = "LocalFx"
	folder.Parent = Workspace

	for name, id in SOUNDS do
		local s = Instance.new("Sound")
		s.Name = name
		s.SoundId = id
		s.Parent = SoundService
		sounds[name] = s
	end

	Remotes.get(Remotes.Events.Celebrate).OnClientEvent:Connect(function(...)
		local args = table.pack(...)
		task.spawn(onCelebrate, args[1], args[2], args[3], args[4])
	end)
	Remotes.get(Remotes.Events.Knockback).OnClientEvent:Connect(onKnockback)

	Players.PlayerAdded:Connect(crownFor)
	for _, player in Players:GetPlayers() do
		crownFor(player)
	end
end

return FxController
