--!strict
--[[
	Builds the Big Little Daycare from primitive parts.

	Pure construction (Instance.new + datatypes only, no services) so it runs
	in-engine at server start AND headless in Lune for tests and for the
	Blender layout preview (tools/export_world.luau).

	Coordinates: floor top at Y = 0. North (-Z) is the arrivals portal, south
	(+Z) the sitter lounge/spawn. Foods line the west wall, comforts the east
	wall, so every delivery is a cross-room run (routing is the skill).
]]

local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Items = require(ReplicatedStorage.Shared.Config.Items)
local Tuning = require(ReplicatedStorage.Shared.Config.Tuning)

export type Layout = {
	model: Model,
	babiesFolder: Folder,
	stations: { [string]: BasePart },
	playMin: Vector3,
	playMax: Vector3,
	portal: Vector3,
	spawn: Vector3,
	roomMin: Vector3,
	roomMax: Vector3,
}

local WorldBuilder = {}

local ROOM_HALF_X = 70
local ROOM_HALF_Z = 55
local WALL_HEIGHT = 14
local WALL_THICKNESS = 2

local COLORS = {
	floor = Color3.fromRGB(255, 244, 228),
	grass = Color3.fromRGB(128, 200, 120),
	wallMint = Color3.fromRGB(175, 232, 210),
	wallPeach = Color3.fromRGB(255, 208, 186),
	trim = Color3.fromRGB(255, 255, 255),
	portal = Color3.fromRGB(196, 160, 255),
	wood = Color3.fromRGB(196, 140, 96),
	leaf = Color3.fromRGB(94, 180, 100),
	spawn = Color3.fromRGB(120, 200, 255),
	sign = Color3.fromRGB(255, 252, 240),
}

local function rgb(c: { number }): Color3
	return Color3.fromRGB(c[1], c[2], c[3])
end

local function part(props: { [string]: any }): Part
	local p = Instance.new("Part")
	p.Anchored = true
	p.TopSurface = Enum.SurfaceType.Smooth
	p.BottomSurface = Enum.SurfaceType.Smooth
	p.Material = Enum.Material.SmoothPlastic
	for key, value in props do
		if key ~= "Parent" then
			(p :: any)[key] = value
		end
	end
	p.Parent = props.Parent
	return p
end

local function label(
	parent: Instance,
	face: Enum.NormalId,
	text: string,
	textColor: Color3,
	background: Color3?
)
	local gui = Instance.new("SurfaceGui")
	gui.Face = face
	gui.SizingMode = Enum.SurfaceGuiSizingMode.PixelsPerStud
	gui.PixelsPerStud = 40
	gui.LightInfluence = 0
	local text_ = Instance.new("TextLabel")
	text_.Size = UDim2.fromScale(1, 1)
	text_.BackgroundTransparency = if background then 0 else 1
	if background then
		text_.BackgroundColor3 = background
	end
	text_.Text = text
	text_.TextScaled = true
	text_.Font = Enum.Font.FredokaOne
	text_.TextColor3 = textColor
	text_.Parent = gui
	gui.Parent = parent
end

local function billboardIcon(parent: Instance, icon: string, offsetY: number)
	local gui = Instance.new("BillboardGui")
	gui.Size = UDim2.fromOffset(64, 64)
	gui.StudsOffset = Vector3.new(0, offsetY, 0)
	gui.MaxDistance = 220
	gui.LightInfluence = 0
	local text = Instance.new("TextLabel")
	text.Size = UDim2.fromScale(1, 1)
	text.BackgroundTransparency = 1
	text.Text = icon
	text.TextScaled = true
	text.Font = Enum.Font.FredokaOne
	text.Parent = gui
	gui.Parent = parent
end

local function buildStation(
	parent: Instance,
	itemId: string,
	position: Vector3,
	inward: Enum.NormalId
): BasePart
	local def = Items.byId[itemId]
	local model = Instance.new("Model")
	model.Name = def.stationName
	local color = rgb(def.color)

	local base = part({
		Name = "Station",
		Size = Vector3.new(6, 4, 6),
		CFrame = CFrame.new(position + Vector3.new(0, 2, 0)),
		Color = color,
		Parent = model,
	})
	base:SetAttribute("Item", itemId)
	part({
		Name = "Rim",
		Size = Vector3.new(6.6, 0.6, 6.6),
		CFrame = CFrame.new(position + Vector3.new(0, 4.3, 0)),
		Color = COLORS.trim,
		Parent = model,
	})
	-- A pile of the item on top: chunky colourful "goods".
	for i = 1, 3 do
		local angle = i * 2.1
		part({
			Name = "Goods",
			Shape = Enum.PartType.Ball,
			Size = Vector3.new(2, 2, 2),
			CFrame = CFrame.new(position + Vector3.new(math.cos(angle) * 1.3, 5.2, math.sin(angle) * 1.3)),
			Color = color:Lerp(Color3.new(1, 1, 1), 0.25),
			CanCollide = false,
			Parent = model,
		})
	end
	label(base, inward, def.icon .. " " .. def.displayName, Color3.fromRGB(60, 50, 70), COLORS.sign)
	billboardIcon(base, def.icon, 5.5)

	local attachment = Instance.new("Attachment")
	attachment.Name = "PromptAttachment"
	attachment.Position = Vector3.new(0, 3, 0)
	attachment.Parent = base

	local prompt = Instance.new("ProximityPrompt")
	prompt.Name = "TakePrompt"
	prompt.ActionText = "Take " .. def.icon
	prompt.ObjectText = def.displayName
	prompt.HoldDuration = 0
	prompt.MaxActivationDistance = Tuning.Interaction.PromptDistance
	prompt.RequiresLineOfSight = false
	prompt.KeyboardKeyCode = Enum.KeyCode.E
	prompt.GamepadKeyCode = Enum.KeyCode.ButtonX
	prompt.Parent = attachment

	model.PrimaryPart = base
	model.Parent = parent
	return base
end

local function buildTree(parent: Instance, position: Vector3, scale: number)
	part({
		Name = "Trunk",
		Size = Vector3.new(3, 14, 3) * scale,
		CFrame = CFrame.new(position + Vector3.new(0, 7 * scale, 0)),
		Color = COLORS.wood,
		Parent = parent,
	})
	for i, offset in { Vector3.new(0, 17, 0), Vector3.new(3, 14, 1), Vector3.new(-3, 15, -1) } do
		part({
			Name = "Leaves" .. i,
			Shape = Enum.PartType.Ball,
			Size = Vector3.new(10, 10, 10) * scale,
			CFrame = CFrame.new(position + offset * scale),
			Color = COLORS.leaf:Lerp(Color3.fromRGB(150, 220, 120), (i - 1) * 0.2),
			Parent = parent,
		})
	end
end

function WorldBuilder.build(parent: Instance): Layout
	local model = Instance.new("Model")
	model.Name = "Daycare"

	local structure = Instance.new("Folder")
	structure.Name = "Structure"
	structure.Parent = model
	local decor = Instance.new("Folder")
	decor.Name = "Decor"
	decor.Parent = model
	local stationsFolder = Instance.new("Folder")
	stationsFolder.Name = "Stations"
	stationsFolder.Parent = model
	local babies = Instance.new("Folder")
	babies.Name = "Babies"
	babies.Parent = model

	-- Ground and floor ----------------------------------------------------
	part({
		Name = "Grass",
		Size = Vector3.new(420, 1, 420),
		CFrame = CFrame.new(0, -0.6, 0),
		Color = COLORS.grass,
		Material = Enum.Material.Grass,
		Parent = structure,
	})
	part({
		Name = "Floor",
		Size = Vector3.new(ROOM_HALF_X * 2, 1, ROOM_HALF_Z * 2),
		CFrame = CFrame.new(0, -0.5, 0),
		Color = COLORS.floor,
		Material = Enum.Material.Wood,
		Parent = structure,
	})

	-- Walls ---------------------------------------------------------------
	local wallY = WALL_HEIGHT / 2
	local walls = {
		{
			"WallNorth",
			Vector3.new(ROOM_HALF_X * 2 + WALL_THICKNESS * 2, WALL_HEIGHT, WALL_THICKNESS),
			Vector3.new(0, wallY, -ROOM_HALF_Z - 1),
			COLORS.wallPeach,
		},
		{
			"WallSouth",
			Vector3.new(ROOM_HALF_X * 2 + WALL_THICKNESS * 2, WALL_HEIGHT, WALL_THICKNESS),
			Vector3.new(0, wallY, ROOM_HALF_Z + 1),
			COLORS.wallPeach,
		},
		{
			"WallWest",
			Vector3.new(WALL_THICKNESS, WALL_HEIGHT, ROOM_HALF_Z * 2),
			Vector3.new(-ROOM_HALF_X - 1, wallY, 0),
			COLORS.wallMint,
		},
		{
			"WallEast",
			Vector3.new(WALL_THICKNESS, WALL_HEIGHT, ROOM_HALF_Z * 2),
			Vector3.new(ROOM_HALF_X + 1, wallY, 0),
			COLORS.wallMint,
		},
	}
	for _, w in walls do
		part({ Name = w[1], Size = w[2], CFrame = CFrame.new(w[3]), Color = w[4], Parent = structure })
		part({
			Name = w[1] .. "Trim",
			Size = w[2] + Vector3.new(0.6, -WALL_HEIGHT + 1, 0.6),
			CFrame = CFrame.new(w[3] + Vector3.new(0, WALL_HEIGHT / 2 + 0.5, 0)),
			Color = COLORS.trim,
			Parent = structure,
		})
	end

	-- Arrivals portal (north) -----------------------------------------------
	local portalZ = -ROOM_HALF_Z + 1
	for _, x in { -11, 11 } do
		part({
			Name = "PortalPillar",
			Size = Vector3.new(4, 18, 4),
			CFrame = CFrame.new(x, 9, portalZ),
			Color = COLORS.portal,
			Parent = structure,
		})
	end
	local portalTop = part({
		Name = "PortalTop",
		Size = Vector3.new(26, 4, 4),
		CFrame = CFrame.new(0, 20, portalZ),
		Color = COLORS.portal,
		Parent = structure,
	})
	label(portalTop, Enum.NormalId.Back, "✨ ARRIVALS ✨", Color3.fromRGB(90, 40, 140), nil)
	part({
		Name = "PortalGlow",
		Size = Vector3.new(18, 18, 0.4),
		CFrame = CFrame.new(0, 9, portalZ - 1.2),
		Color = Color3.fromRGB(230, 200, 255),
		Material = Enum.Material.Neon,
		Transparency = 0.25,
		CanCollide = false,
		Parent = structure,
	})

	-- Stations ------------------------------------------------------------
	local stations: { [string]: BasePart } = {}
	local foodZ = { -27, -9, 9, 27 }
	for i, itemId in Items.foods do
		stations[itemId] = buildStation(
			stationsFolder,
			itemId,
			Vector3.new(-ROOM_HALF_X + 6, 0, foodZ[i]),
			Enum.NormalId.Right
		)
	end
	local comfortZ = { Blanket = -20, Ball = 0, Sponge = 20 }
	for itemId, z in comfortZ do
		stations[itemId] =
			buildStation(stationsFolder, itemId, Vector3.new(ROOM_HALF_X - 6, 0, z), Enum.NormalId.Left)
	end

	-- Spawn + lounge (south) ------------------------------------------------
	local spawnPos = Vector3.new(0, 0, ROOM_HALF_Z - 9)
	local spawn = Instance.new("SpawnLocation")
	spawn.Name = "SitterSpawn"
	spawn.Anchored = true
	spawn.Size = Vector3.new(14, 0.4, 10)
	spawn.CFrame = CFrame.new(spawnPos + Vector3.new(0, 0.2, 0))
	spawn.Color = COLORS.spawn
	spawn.Material = Enum.Material.SmoothPlastic
	spawn.Neutral = true
	spawn.Duration = 0
	spawn.TopSurface = Enum.SurfaceType.Smooth
	spawn.Parent = structure

	local board = part({
		Name = "HowToBoard",
		Size = Vector3.new(26, 10, 1),
		CFrame = CFrame.new(0, 8, ROOM_HALF_Z - 0.5),
		Color = COLORS.sign,
		Parent = structure,
	})
	label(
		board,
		Enum.NormalId.Front,
		"HOW TO SIT\n1 · Spot a bubble  2 · Grab that item  3 · Give it!\nTantrum? HOLD to soothe — together is faster!",
		Color3.fromRGB(70, 60, 90),
		nil
	)
	for _, x in { -20, 20 } do
		part({
			Name = "Bench",
			Size = Vector3.new(10, 1.5, 3),
			CFrame = CFrame.new(x, 0.75, ROOM_HALF_Z - 5),
			Color = COLORS.wood,
			Parent = decor,
		})
	end

	-- Decor: rugs, ABC blocks, crayons, lamps ----------------------------
	local rugColors =
		{ Color3.fromRGB(255, 190, 210), Color3.fromRGB(190, 220, 255), Color3.fromRGB(255, 235, 160) }
	for i, center in { Vector3.new(-22, 0, -14), Vector3.new(20, 0, -20), Vector3.new(0, 0, 14) } do
		part({
			Name = "Rug",
			Shape = Enum.PartType.Cylinder,
			Size = Vector3.new(0.2, 22, 22),
			CFrame = CFrame.new(center + Vector3.new(0, 0.1, 0)) * CFrame.Angles(0, 0, math.rad(90)),
			Color = rugColors[i],
			CanCollide = false,
			Parent = decor,
		})
	end
	local letters = { "A", "B", "C", "M", "O", "N" }
	local blockColors =
		{ Color3.fromRGB(255, 120, 120), Color3.fromRGB(120, 180, 255), Color3.fromRGB(255, 210, 90) }
	local blockSpots = {
		Vector3.new(-60, 0, 44),
		Vector3.new(-56, 0, 48),
		Vector3.new(-60, 4, 46),
		Vector3.new(60, 0, 44),
		Vector3.new(56, 0, 48),
		Vector3.new(60, 0, -46),
	}
	for i, spot in blockSpots do
		local block = part({
			Name = "Block",
			Size = Vector3.new(4, 4, 4),
			CFrame = CFrame.new(spot + Vector3.new(0, 2, 0)) * CFrame.Angles(0, math.rad(i * 17), 0),
			Color = blockColors[(i % #blockColors) + 1],
			Parent = decor,
		})
		label(block, Enum.NormalId.Front, letters[i], Color3.new(1, 1, 1), nil)
		label(block, Enum.NormalId.Right, letters[(i % #letters) + 1], Color3.new(1, 1, 1), nil)
	end
	local crayonColors = {
		Color3.fromRGB(255, 90, 90),
		Color3.fromRGB(90, 160, 255),
		Color3.fromRGB(120, 210, 120),
		Color3.fromRGB(255, 200, 60),
	}
	for i, x in { -66, -63, 63, 66 } do
		part({
			Name = "Crayon",
			Shape = Enum.PartType.Cylinder,
			Size = Vector3.new(16, 2.4, 2.4),
			CFrame = CFrame.new(x, 8, -ROOM_HALF_Z + 4) * CFrame.Angles(0, 0, math.rad(90)),
			Color = crayonColors[i],
			Parent = decor,
		})
	end
	for _, spot in
		{
			Vector3.new(-ROOM_HALF_X + 0.5, 12, -40),
			Vector3.new(-ROOM_HALF_X + 0.5, 12, 40),
			Vector3.new(ROOM_HALF_X - 0.5, 12, -40),
			Vector3.new(ROOM_HALF_X - 0.5, 12, 40),
			Vector3.new(0, 12, ROOM_HALF_Z - 0.5),
		}
	do
		local lamp = part({
			Name = "Lamp",
			Shape = Enum.PartType.Ball,
			Size = Vector3.new(2.5, 2.5, 2.5),
			CFrame = CFrame.new(spot),
			Color = Color3.fromRGB(255, 240, 200),
			Material = Enum.Material.Neon,
			CanCollide = false,
			Parent = decor,
		})
		local light = Instance.new("PointLight")
		light.Range = 40
		light.Brightness = 1.2
		light.Color = Color3.fromRGB(255, 235, 200)
		light.Parent = lamp
	end

	-- Outside trees (visible over the walls) ------------------------------
	local outside = Instance.new("Folder")
	outside.Name = "Outside"
	outside.Parent = decor
	for i, spot in
		{
			Vector3.new(-95, 0, -70),
			Vector3.new(-100, 0, 10),
			Vector3.new(-90, 0, 75),
			Vector3.new(95, 0, -65),
			Vector3.new(100, 0, 20),
			Vector3.new(90, 0, 80),
			Vector3.new(-30, 0, -95),
			Vector3.new(35, 0, -100),
		}
	do
		buildTree(outside, spot, 1 + (i % 3) * 0.2)
	end

	model.Parent = parent

	return {
		model = model,
		babiesFolder = babies,
		stations = stations,
		playMin = Vector3.new(-50, 0, -42),
		playMax = Vector3.new(50, 0, 32),
		portal = Vector3.new(0, 0, portalZ + 8),
		spawn = spawnPos,
		roomMin = Vector3.new(-ROOM_HALF_X, 0, -ROOM_HALF_Z),
		roomMax = Vector3.new(ROOM_HALF_X, WALL_HEIGHT, ROOM_HALF_Z),
	}
end

return WorldBuilder
