--!strict
--[[
	First-session guide. Until the sitter has finished their first shift
	(tutorial step 4) it shows one short hint at a time and draws a beam +
	outline to exactly where they should go next:

	  no item  -> the bin for the item a baby is asking for
	  holding  -> the baby that wants what they carry
	  tantrum  -> the nearest tantrum ("hold E / X / tap")
	  break    -> the shop, once they can afford an upgrade

	Disabled by Settings → Helper guide. Purely visual.
]]

local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local UserInputService = game:GetService("UserInputService")
local Workspace = game:GetService("Workspace")

local Shared = ReplicatedStorage:WaitForChild("Shared")
local Items = require(Shared.Config.Items)
local Upgrades = require(Shared.Config.Upgrades)
local Economy = require(Shared.Logic.Economy)

local StateController = require(script.Parent.StateController)
local BabyRenderer = require(script.Parent.BabyRenderer)
local HudController = require(script.Parent.HudController)

local GuideController = {}

local FIRST_SHIFT_DONE = 4
local FIRST_UPGRADE = 5

local stations: { [string]: BasePart } = {}
local beam: Beam
local fromAttachment: Attachment
local toAttachment: Attachment
local highlight: Highlight

local function actionWord(): string
	local last = UserInputService:GetLastInputType()
	if last == Enum.UserInputType.Touch then
		return "tap"
	elseif string.find(last.Name, "Gamepad") then
		return "press X"
	end
	return "press E"
end

local function holdWord(): string
	local last = UserInputService:GetLastInputType()
	if last == Enum.UserInputType.Touch then
		return "Press and hold the button"
	elseif string.find(last.Name, "Gamepad") then
		return "Hold X"
	end
	return "Hold E"
end

local function root(): BasePart?
	local character = Players.LocalPlayer.Character
	return character and character:FindFirstChild("HumanoidRootPart") :: BasePart?
end

local function pointAt(target: BasePart?, adornee: Instance?, height: number)
	local r = root()
	if not target or not r then
		beam.Enabled = false
		highlight.Adornee = nil
		return
	end
	if fromAttachment.Parent ~= r then
		fromAttachment.Parent = r
	end
	toAttachment.Parent = target
	toAttachment.Position = Vector3.new(0, height, 0)
	beam.Attachment0 = fromAttachment
	beam.Attachment1 = toAttachment
	beam.Enabled = true
	highlight.Adornee = adornee or target
end

local function nearest(parts: { BasePart }): BasePart?
	local r = root()
	if not r then
		return parts[1]
	end
	local best, bestDistance = nil, math.huge
	for _, p in parts do
		local d = (p.Position - r.Position).Magnitude
		if d < bestDistance then
			best, bestDistance = p, d
		end
	end
	return best
end

local function cheapestUpgrade(view: { [string]: any }): number?
	local best: number? = nil
	for _, id in Upgrades.order do
		local cost = Economy.upgradeCost(id, view.upgrades[id] or 0)
		if cost and (best == nil or cost < best) then
			best = cost
		end
	end
	return best
end

local function update()
	local view = StateController.view
	if not view or not StateController.setting("showGuide") then
		HudController.setHint(nil)
		pointAt(nil, nil, 0)
		return
	end
	local step = view.tutorial and view.tutorial.step or 0
	local phase = StateController.shift("Phase")

	if phase ~= "Shift" then
		pointAt(nil, nil, 0)
		local cost = cheapestUpgrade(view)
		if step >= FIRST_SHIFT_DONE and step < FIRST_UPGRADE and cost and (view.coins or 0) >= cost then
			HudController.setHint("You can afford an upgrade! Open the 🛒 Shop (B / Y).")
		elseif step < FIRST_SHIFT_DONE then
			HudController.setHint("Baby monsters arrive when the shift starts. Keep them happy!")
		else
			HudController.setHint(nil)
		end
		return
	end

	if step >= FIRST_SHIFT_DONE then
		HudController.setHint(nil)
		pointAt(nil, nil, 0)
		return
	end

	-- Tantrums first: they hurt everyone's stars.
	local tantrum = nearest(BabyRenderer.tantrums())
	if tantrum then
		HudController.setHint("💢 Tantrum! " .. holdWord() .. " next to it to soothe it.")
		pointAt(tantrum, tantrum.Parent, 0)
		return
	end

	local held = StateController.held
	local requests = BabyRenderer.requesting()
	if #held > 0 then
		local wanted = {}
		for _, request in requests do
			if table.find(held, request.item) then
				table.insert(wanted, request.root)
			end
		end
		local target = nearest(wanted)
		if target then
			local icon = Items.byId[held[1]] and Items.byId[held[1]].icon or ""
			HudController.setHint(
				"Bring it to the baby with the matching bubble and " .. actionWord() .. "! " .. icon
			)
			pointAt(target, target.Parent, 0)
			return
		end
	end

	if #requests > 0 then
		local roots = {}
		for _, request in requests do
			table.insert(roots, request.root)
		end
		local target = nearest(roots)
		local request
		for _, candidate in requests do
			if candidate.root == target then
				request = candidate
			end
		end
		local station = request and stations[request.item]
		if station then
			local def = Items.byId[request.item]
			HudController.setHint(
				string.format(
					"A baby wants %s! Grab it from the %s (%s).",
					def.icon,
					def.stationName,
					actionWord()
				)
			)
			pointAt(station, station.Parent, 3)
			return
		end
	end

	HudController.setHint("Watch the bubbles: they show what each baby needs.")
	pointAt(nil, nil, 0)
end

function GuideController.start()
	local daycare = Workspace:WaitForChild("Daycare")
	local stationsFolder = daycare:WaitForChild("Stations")
	local function scan()
		for _, d in stationsFolder:GetDescendants() do
			if d:IsA("BasePart") and type(d:GetAttribute("Item")) == "string" then
				stations[d:GetAttribute("Item") :: string] = d
			end
		end
	end
	stationsFolder.DescendantAdded:Connect(scan)
	scan()

	fromAttachment = Instance.new("Attachment")
	fromAttachment.Name = "GuideFrom"
	toAttachment = Instance.new("Attachment")
	toAttachment.Name = "GuideTo"
	beam = Instance.new("Beam")
	beam.Name = "GuideBeam"
	beam.Width0 = 0.8
	beam.Width1 = 1.6
	beam.FaceCamera = true
	beam.Segments = 16
	beam.CurveSize0 = 4
	beam.LightEmission = 0.6
	beam.Color = ColorSequence.new(Color3.fromRGB(255, 120, 170), Color3.fromRGB(255, 210, 80))
	beam.Transparency = NumberSequence.new(0.5, 0.1)
	beam.Enabled = false
	beam.Parent = Workspace

	highlight = Instance.new("Highlight")
	highlight.Name = "GuideHighlight"
	highlight.FillTransparency = 1
	highlight.OutlineColor = Color3.fromRGB(255, 210, 80)
	highlight.DepthMode = Enum.HighlightDepthMode.AlwaysOnTop
	highlight.Parent = Workspace

	task.spawn(function()
		while true do
			local ok, err = pcall(update)
			if not ok then
				warn("[Guide]", err)
			end
			task.wait(0.25)
		end
	end)
end

return GuideController
