--!strict
--[[
	Turns the server's invisible baby anchors into animated monsters.

	The server replicates one anchored, invisible part per baby with its state
	in attributes. Each client builds the monster model locally, eases it
	towards the anchor every frame (so 10 Hz server movement looks smooth),
	animates it by state, and draws a need bubble with a patience bar.

	Nothing here affects gameplay: deliveries and soothes go through the
	anchor's server-owned ProximityPrompt.
]]

local ReplicatedStorage = game:GetService("ReplicatedStorage")
local RunService = game:GetService("RunService")
local Workspace = game:GetService("Workspace")

local Shared = ReplicatedStorage:WaitForChild("Shared")
local Items = require(Shared.Config.Items)
local Species = require(Shared.Config.Species)
local Tuning = require(Shared.Config.Tuning)
local Economy = require(Shared.Logic.Economy)
local MonsterBuilder = require(Shared.Visuals.MonsterBuilder)

local Ui = require(script.Parent.Parent.UI.Ui)
local StateController = require(script.Parent.StateController)

type Visual = {
	id: number,
	anchor: BasePart,
	monster: MonsterBuilder.Monster,
	current: CFrame,
	seed: number,
	bubble: BillboardGui,
	bubbleCard: Frame,
	bubbleStroke: UIStroke,
	icon: TextLabel,
	barTrack: Frame,
	barFill: Frame,
	prompt: ProximityPrompt?,
}

local BabyRenderer = {}

local visuals: { [BasePart]: Visual } = {}
local byId: { [number]: Visual } = {}
local folder: Folder

local STATE_ICON = {
	Asleep = "💤",
	Playing = "🎶",
	Tantrum = "💢",
	Leaving = "👋",
}

local function desiredHold(): number
	return Tuning.Interaction.SootheHoldSeconds
		* Economy.holdMultiplier(StateController.upgradeLevel("GentleHands"))
end

-- Gentle Hands shortens the soothe hold on this client. The server enforces
-- its own minimum gap between soothes, so editing this locally gains nothing.
local function applyHold(prompt: ProximityPrompt)
	if prompt.HoldDuration > 0 then
		local want = desiredHold()
		if math.abs(prompt.HoldDuration - want) > 0.01 then
			prompt.HoldDuration = want
		end
	end
end

local function makeBubble(
	parent: BasePart,
	size: number
): (BillboardGui, Frame, UIStroke, TextLabel, Frame, Frame)
	local gui = Ui.new("BillboardGui", {
		Name = "NeedBubble",
		Size = UDim2.fromOffset(70, 84),
		StudsOffsetWorldSpace = Vector3.new(0, size * 0.62 + 2.4, 0),
		AlwaysOnTop = true,
		LightInfluence = 0,
		MaxDistance = 160,
		Enabled = false,
		Parent = parent,
	})
	local card = Ui.card({
		Size = UDim2.fromOffset(62, 62),
		Position = UDim2.fromScale(0.5, 0),
		AnchorPoint = Vector2.new(0.5, 0),
		Parent = gui,
	})
	local stroke = card:FindFirstChildOfClass("UIStroke") :: UIStroke
	local icon = Ui.label({
		Size = UDim2.fromScale(0.86, 0.86),
		Position = UDim2.fromScale(0.5, 0.5),
		AnchorPoint = Vector2.new(0.5, 0.5),
		TextScaled = true,
		Text = "",
		Parent = card,
	})
	-- Little tail under the bubble.
	local tail = Ui.frame({
		Size = UDim2.fromOffset(14, 14),
		Position = UDim2.new(0.5, 0, 0, 56),
		AnchorPoint = Vector2.new(0.5, 0),
		Rotation = 45,
		ZIndex = 0,
		Parent = gui,
	})
	Ui.stroke(tail, Ui.Colors.Ink, 3)
	local track, fill = Ui.bar({
		Size = UDim2.fromOffset(58, 10),
		Position = UDim2.new(0.5, 0, 1, -8),
		AnchorPoint = Vector2.new(0.5, 1),
		Parent = gui,
	}, Ui.Colors.Mint)
	return gui, card, stroke, icon, track, fill
end

local function attach(anchor: BasePart)
	if visuals[anchor] then
		return
	end
	local id = anchor:GetAttribute("BabyId")
	local speciesId = anchor:GetAttribute("Species")
	if type(id) ~= "number" or type(speciesId) ~= "string" then
		return
	end
	local ok, monster =
		pcall(MonsterBuilder.build, speciesId, anchor:GetAttribute("Shiny") == true, anchor.CFrame)
	if not ok then
		warn("[BabyRenderer] could not build", speciesId, monster)
		return
	end
	monster.model.Parent = folder

	local bubble, card, stroke, icon, track, fill = makeBubble(monster.root, monster.size)
	local visual: Visual = {
		id = id,
		anchor = anchor,
		monster = monster,
		current = anchor.CFrame,
		seed = (id * 7.31) % 6.28,
		bubble = bubble,
		bubbleCard = card,
		bubbleStroke = stroke,
		icon = icon,
		barTrack = track,
		barFill = fill,
		prompt = nil,
	}
	visuals[anchor] = visual
	byId[id] = visual

	local prompt = anchor:FindFirstChildWhichIsA("ProximityPrompt", true)
	if prompt then
		visual.prompt = prompt
		prompt:GetPropertyChangedSignal("HoldDuration"):Connect(function()
			applyHold(prompt)
		end)
		applyHold(prompt)
	end
end

local function detach(anchor: BasePart)
	local visual = visuals[anchor]
	if not visual then
		return
	end
	visuals[anchor] = nil
	byId[visual.id] = nil
	visual.monster.model:Destroy()
end

local function patienceColor(fraction: number): Color3
	if fraction > 0.5 then
		return Ui.Colors.Mint
	elseif fraction > 0.25 then
		return Ui.Colors.Sun
	end
	return Ui.Colors.Coral
end

local function update(dt: number)
	local t = os.clock()
	local serverNow = StateController.serverNow()
	local reduceMotion = StateController.setting("reduceMotion")
	local held = StateController.held
	local alpha = 1 - math.exp(-dt * 10)

	for anchor, v in visuals do
		local state = anchor:GetAttribute("State") or "Idle"
		local s = v.monster.size
		local target = anchor.CFrame
		local moved = (target.Position - v.current.Position).Magnitude
		v.current = v.current:Lerp(target, alpha)

		local phase = t + v.seed
		local bob, roll, shakeX, shakeZ = 0, 0, 0, 0
		if state == "Asleep" then
			bob = -0.04 * s + math.sin(phase * 1.3) * 0.025 * s
			roll = 0.12
		elseif state == "Playing" then
			bob = math.abs(math.sin(phase * 5)) * 0.3 * s
		elseif state == "Tantrum" then
			bob = math.abs(math.sin(phase * 9)) * 0.16 * s
			if not reduceMotion then
				shakeX = math.sin(phase * 41) * 0.12
				shakeZ = math.cos(phase * 37) * 0.12
			end
		elseif moved > 0.02 then
			bob = math.abs(math.sin(phase * 7)) * 0.1 * s
			roll = math.sin(phase * 7) * 0.08
		else
			bob = math.sin(phase * 2) * 0.03 * s
		end
		v.monster.root.CFrame = v.current * CFrame.new(shakeX, bob, shakeZ) * CFrame.Angles(0, 0, roll)

		-- Expression + bubble.
		local fraction = 1
		local showBar = false
		local mood: MonsterBuilder.Mood = "happy"
		local iconText = STATE_ICON[state]
		if state == "Requesting" then
			local item = anchor:GetAttribute("Item")
			local startAt = anchor:GetAttribute("RequestStart") or serverNow
			local deadline = anchor:GetAttribute("RequestDeadline") or serverNow
			local span = math.max(0.1, deadline - startAt)
			fraction = math.clamp((deadline - serverNow) / span, 0, 1)
			showBar = true
			iconText = if type(item) == "string" and Items.byId[item] then Items.byId[item].icon else "❓"
			mood = if fraction < 0.35 then "upset" else "happy"
			local wanted = type(item) == "string" and table.find(held, item) ~= nil
			v.bubbleStroke.Color = if wanted then Ui.Colors.Sun else Ui.Colors.Ink
			v.bubbleStroke.Thickness = if wanted then 5 + math.sin(t * 8) * 1.5 else 3
		elseif state == "Tantrum" then
			local endsAt = anchor:GetAttribute("StateEndsAt") or serverNow
			local tantrumSeconds = Species.byId[v.monster.speciesId].tantrumSeconds
			fraction = math.clamp((endsAt - serverNow) / tantrumSeconds, 0, 1)
			showBar = true
			mood = "tantrum"
			v.bubbleStroke.Color = Ui.Colors.Coral
			v.bubbleStroke.Thickness = 4
		elseif state == "Asleep" then
			mood = "asleep"
		end
		MonsterBuilder.setMood(v.monster, mood)

		v.bubble.Enabled = iconText ~= nil
		if iconText then
			v.icon.Text = iconText
			v.bubbleCard.BackgroundColor3 = if state == "Tantrum"
				then Color3.fromRGB(255, 225, 220)
				else Ui.Colors.Paper
			if state ~= "Requesting" and state ~= "Tantrum" then
				v.bubbleStroke.Color = Ui.Colors.Ink
				v.bubbleStroke.Thickness = 3
			end
		end
		v.barTrack.Visible = showBar
		if showBar then
			v.barFill.Size = UDim2.fromScale(fraction, 1)
			v.barFill.BackgroundColor3 = if state == "Tantrum"
				then Ui.Colors.Coral
				else patienceColor(fraction)
		end
	end
end

function BabyRenderer.positionOf(babyId: number): (Vector3?, number)
	local v = byId[babyId]
	if v then
		return v.monster.root.Position, v.monster.size
	end
	return nil, 0
end

-- Babies that want something, for the onboarding guide.
function BabyRenderer.requesting(): { { id: number, item: string, root: BasePart } }
	local list = {}
	for anchor, v in visuals do
		local item = anchor:GetAttribute("Item")
		if anchor:GetAttribute("State") == "Requesting" and type(item) == "string" and item ~= "" then
			table.insert(list, { id = v.id, item = item, root = v.monster.root })
		end
	end
	return list
end

function BabyRenderer.tantrums(): { BasePart }
	local list = {}
	for anchor, v in visuals do
		if anchor:GetAttribute("State") == "Tantrum" then
			table.insert(list, v.monster.root)
		end
	end
	return list
end

function BabyRenderer.start()
	folder = Instance.new("Folder")
	folder.Name = "BabyVisuals"
	folder.Parent = Workspace

	local daycare = Workspace:WaitForChild("Daycare")
	local babies = daycare:WaitForChild("Babies")
	babies.ChildAdded:Connect(function(child)
		if child:IsA("BasePart") then
			attach(child)
		end
	end)
	babies.ChildRemoved:Connect(function(child)
		if child:IsA("BasePart") then
			detach(child)
		end
	end)
	for _, child in babies:GetChildren() do
		if child:IsA("BasePart") then
			attach(child)
		end
	end

	StateController.Changed:Connect(function()
		for _, v in visuals do
			if v.prompt then
				applyHold(v.prompt)
			end
		end
	end)

	RunService.RenderStepped:Connect(update)
end

return BabyRenderer
