--!strict
--[[
	Builds a baby monster out of primitive parts (no uploaded meshes needed).

	Used by the client renderer (one per baby, client-side only) and by the
	journal's ViewportFrames. The server never builds these: babies exist on
	the server as one invisible anchor part each.

	Layout (local space, origin = body centre, front = -Z):
	  Root      invisible, anchored, every other part is welded to it, so
	            moving the root moves the whole monster in one assignment.
	  Body      ellipsoid, species body colour (shiny: gold tint + sparkles)
	  Belly     lighter ellipsoid on the front
	  Eyes      white ellipsoids with dark pupils; moods squash them
	  Mouth     small dark ellipsoid
	  Cheeks    pink blush
	  Feet/Arms accent-coloured nubs
	  Feature   species signature shape (curl, leaf ears, flame, ...)
]]

local Species = require(script.Parent.Parent.Config.Species)

export type Mood = "happy" | "asleep" | "upset" | "tantrum"

export type Monster = {
	model: Model,
	root: BasePart,
	size: number,
	speciesId: string,
	shiny: boolean,
	mood: Mood,
	bodyColor: Color3,
	body: BasePart,
	eyes: { BasePart },
	pupils: { BasePart },
	eyeSize: Vector3,
	mouth: BasePart,
	mouthSize: Vector3,
}

local MonsterBuilder = {}

local GOLD = Color3.fromRGB(255, 214, 90)
local TANTRUM_RED = Color3.fromRGB(235, 70, 70)
local INK = Color3.fromRGB(40, 32, 48)

local function rgb(c: { number }): Color3
	return Color3.fromRGB(c[1], c[2], c[3])
end

local function ellipsoid(
	parent: Model,
	root: BasePart,
	name: string,
	size: Vector3,
	offset: CFrame,
	color: Color3,
	material: Enum.Material?
): BasePart
	local p = Instance.new("Part")
	p.Name = name
	p.Size = size
	p.Color = color
	p.Material = material or Enum.Material.SmoothPlastic
	p.TopSurface = Enum.SurfaceType.Smooth
	p.BottomSurface = Enum.SurfaceType.Smooth
	p.CanCollide = false
	p.CanTouch = false
	p.CanQuery = false
	p.CastShadow = true
	p.Massless = true
	p.Anchored = false
	p.CFrame = root.CFrame * offset
	local mesh = Instance.new("SpecialMesh")
	mesh.MeshType = Enum.MeshType.Sphere
	mesh.Parent = p
	local weld = Instance.new("WeldConstraint")
	weld.Part0 = root
	weld.Part1 = p
	weld.Parent = p
	p.Parent = parent
	return p
end

local function block(
	parent: Model,
	root: BasePart,
	name: string,
	size: Vector3,
	offset: CFrame,
	color: Color3,
	material: Enum.Material?
): BasePart
	local p = Instance.new("Part")
	p.Name = name
	p.Size = size
	p.Color = color
	p.Material = material or Enum.Material.SmoothPlastic
	p.CanCollide = false
	p.CanTouch = false
	p.CanQuery = false
	p.Massless = true
	p.Anchored = false
	p.CFrame = root.CFrame * offset
	local weld = Instance.new("WeldConstraint")
	weld.Part0 = root
	weld.Part1 = p
	weld.Parent = p
	p.Parent = parent
	return p
end

-- Species signature shapes. `s` is the body height in studs.
local features: { [string]: (Model, BasePart, number, Color3, Color3) -> () } = {
	Curl = function(model, root, s, _body, accent)
		-- A water curl on top: three shrinking droplets in an arc.
		for i = 1, 3 do
			local d = s * (0.26 - i * 0.05)
			local angle = math.rad(-30 + i * 35)
			local p = ellipsoid(
				model,
				root,
				"Curl" .. i,
				Vector3.new(d, d, d),
				CFrame.new(math.sin(angle) * s * 0.18, s * 0.5 + i * d * 0.45, math.cos(angle) * s * 0.05),
				accent
			)
			p.Transparency = 0.15
		end
	end,
	LeafEars = function(model, root, s, _body, accent)
		for side = -1, 1, 2 do
			ellipsoid(
				model,
				root,
				"LeafEar",
				Vector3.new(s * 0.18, s * 0.42, s * 0.1),
				CFrame.new(side * s * 0.32, s * 0.5, 0) * CFrame.Angles(0, 0, math.rad(-side * 35)),
				accent,
				Enum.Material.Grass
			)
		end
		ellipsoid(
			model,
			root,
			"Sprout",
			Vector3.new(s * 0.08, s * 0.2, s * 0.08),
			CFrame.new(0, s * 0.56, 0),
			accent:Lerp(Color3.new(1, 1, 1), 0.2)
		)
	end,
	PebbleCrown = function(model, root, s, _body, accent)
		for i = 1, 4 do
			local angle = i * math.pi / 2 + 0.4
			local k = s * (0.13 + (i % 2) * 0.05)
			block(
				model,
				root,
				"Pebble" .. i,
				Vector3.new(k, k, k),
				CFrame.new(math.cos(angle) * s * 0.15, s * 0.47, math.sin(angle) * s * 0.15)
					* CFrame.Angles(angle, angle * 0.7, 0.3),
				accent,
				Enum.Material.Slate
			)
		end
	end,
	Flame = function(model, root, s, _body, accent)
		local core = ellipsoid(
			model,
			root,
			"Flame",
			Vector3.new(s * 0.3, s * 0.42, s * 0.3),
			CFrame.new(0, s * 0.6, 0),
			accent,
			Enum.Material.Neon
		)
		core.Transparency = 0.1
		ellipsoid(
			model,
			root,
			"FlameTip",
			Vector3.new(s * 0.16, s * 0.26, s * 0.16),
			CFrame.new(0, s * 0.78, 0),
			Color3.fromRGB(255, 230, 120),
			Enum.Material.Neon
		)
		local light = Instance.new("PointLight")
		light.Color = accent
		light.Range = s * 2
		light.Brightness = 1.2
		light.Parent = core
	end,
	Cloud = function(model, root, s, body, _accent)
		local puffs = {
			Vector3.new(0.3, 0.42, 0.05),
			Vector3.new(-0.3, 0.4, 0.05),
			Vector3.new(0, 0.52, 0.1),
			Vector3.new(0.44, 0.1, 0.15),
			Vector3.new(-0.44, 0.1, 0.15),
		}
		for i, v in puffs do
			local d = s * 0.32
			ellipsoid(
				model,
				root,
				"Puff" .. i,
				Vector3.new(d, d * 0.85, d),
				CFrame.new(v * s),
				body:Lerp(Color3.new(1, 1, 1), 0.5)
			)
		end
	end,
	BunnyEars = function(model, root, s, body, accent)
		for side = -1, 1, 2 do
			local ear = CFrame.new(side * s * 0.2, s * 0.62, s * 0.05)
				* CFrame.Angles(0, 0, math.rad(-side * 12))
			ellipsoid(model, root, "Ear", Vector3.new(s * 0.16, s * 0.48, s * 0.12), ear, body)
			-- Lightning-yellow tips.
			ellipsoid(
				model,
				root,
				"EarTip",
				Vector3.new(s * 0.12, s * 0.16, s * 0.1),
				ear * CFrame.new(0, s * 0.2, 0),
				accent,
				Enum.Material.Neon
			)
		end
	end,
	Crystals = function(model, root, s, _body, accent)
		for i = 1, 5 do
			local angle = (i - 3) * 0.38
			local h = s * (0.28 + (3 - math.abs(i - 3)) * 0.07)
			local p = block(
				model,
				root,
				"Crystal" .. i,
				Vector3.new(s * 0.1, h, s * 0.1),
				CFrame.new(
					math.sin(angle) * s * 0.3,
					s * 0.42 + h * 0.3,
					s * 0.12 + math.abs(angle) * s * 0.05
				) * CFrame.Angles(0, math.rad(45), angle),
				accent,
				Enum.Material.Glass
			)
			p.Transparency = 0.25
			p.Reflectance = 0.2
		end
	end,
}

function MonsterBuilder.hasFeature(feature: string): boolean
	return features[feature] ~= nil
end

function MonsterBuilder.build(speciesId: string, shiny: boolean, origin: CFrame?): Monster
	local def = Species.byId[speciesId]
	assert(def, "unknown species " .. tostring(speciesId))
	local s = def.size

	local model = Instance.new("Model")
	model.Name = speciesId

	local root = Instance.new("Part")
	root.Name = "Root"
	root.Size = Vector3.new(1, 1, 1)
	root.Transparency = 1
	root.Anchored = true
	root.CanCollide = false
	root.CanTouch = false
	root.CanQuery = false
	root.CFrame = origin or CFrame.new()
	root.Parent = model
	model.PrimaryPart = root

	local bodyColor = rgb(def.body)
	local accent = rgb(def.accent)
	if shiny then
		bodyColor = bodyColor:Lerp(GOLD, 0.45)
		accent = accent:Lerp(GOLD, 0.6)
	end
	local w, h, d = s * 0.95, s, s * 0.85

	local body = ellipsoid(model, root, "Body", Vector3.new(w, h, d), CFrame.new(), bodyColor)
	ellipsoid(
		model,
		root,
		"Belly",
		Vector3.new(w * 0.62, h * 0.55, d * 0.3),
		CFrame.new(0, -h * 0.14, -d * 0.36),
		rgb(def.belly)
	)

	-- Face
	local eyeSize = Vector3.new(s * 0.2, s * 0.24, s * 0.1)
	local eyes, pupils = {}, {}
	for side = -1, 1, 2 do
		local eye = ellipsoid(
			model,
			root,
			"Eye",
			eyeSize,
			CFrame.new(side * w * 0.2, h * 0.14, -d * 0.44),
			Color3.new(1, 1, 1)
		)
		table.insert(eyes, eye)
		local pupil = ellipsoid(
			model,
			root,
			"Pupil",
			Vector3.new(s * 0.1, s * 0.13, s * 0.06),
			CFrame.new(side * w * 0.19, h * 0.12, -d * 0.48),
			INK
		)
		table.insert(pupils, pupil)
		-- Pupil sparkle (sells "cute" at any distance).
		ellipsoid(
			model,
			root,
			"Shine",
			Vector3.new(s * 0.035, s * 0.035, s * 0.02),
			CFrame.new(side * w * 0.17, h * 0.15, -d * 0.505),
			Color3.new(1, 1, 1),
			Enum.Material.Neon
		)
		ellipsoid(
			model,
			root,
			"Cheek",
			Vector3.new(s * 0.12, s * 0.07, s * 0.04),
			CFrame.new(side * w * 0.33, -h * 0.02, -d * 0.4),
			Color3.fromRGB(255, 150, 170)
		)
		ellipsoid(
			model,
			root,
			"Foot",
			Vector3.new(s * 0.26, s * 0.16, s * 0.32),
			CFrame.new(side * w * 0.24, -h * 0.47, -d * 0.12),
			accent
		)
		ellipsoid(
			model,
			root,
			"Arm",
			Vector3.new(s * 0.14, s * 0.26, s * 0.14),
			CFrame.new(side * w * 0.48, -h * 0.08, -d * 0.08) * CFrame.Angles(0, 0, math.rad(side * 25)),
			bodyColor
		)
	end
	local mouthSize = Vector3.new(s * 0.14, s * 0.07, s * 0.04)
	local mouth = ellipsoid(model, root, "Mouth", mouthSize, CFrame.new(0, -h * 0.02, -d * 0.47), INK)

	local feature = features[def.feature]
	if feature then
		feature(model, root, s, bodyColor, accent)
	end

	if shiny then
		local sparkles = Instance.new("Sparkles")
		sparkles.SparkleColor = GOLD
		sparkles.Parent = body
	end

	return {
		model = model,
		root = root,
		size = s,
		speciesId = speciesId,
		shiny = shiny,
		mood = "happy",
		bodyColor = bodyColor,
		body = body,
		eyes = eyes,
		pupils = pupils,
		eyeSize = eyeSize,
		mouth = mouth,
		mouthSize = mouthSize,
	}
end

--[[
	Expressions are cheap property changes on existing parts (no rebuilds).
	Welded parts keep their relative CFrame when resized, so the face stays put.
]]
function MonsterBuilder.setMood(monster: Monster, mood: Mood)
	if monster.mood == mood then
		return
	end
	monster.mood = mood
	local eyeScale = Vector3.new(1, 1, 1)
	local pupilVisible = true
	local mouthScale = Vector3.new(1, 1, 1)
	local color = monster.bodyColor
	if mood == "asleep" then
		eyeScale = Vector3.new(1, 0.18, 1)
		pupilVisible = false
		mouthScale = Vector3.new(0.6, 0.6, 1)
	elseif mood == "upset" then
		eyeScale = Vector3.new(1, 0.8, 1)
		mouthScale = Vector3.new(0.8, 1.8, 1)
	elseif mood == "tantrum" then
		eyeScale = Vector3.new(1.15, 0.55, 1)
		mouthScale = Vector3.new(1.6, 2.4, 1)
		color = monster.bodyColor:Lerp(TANTRUM_RED, 0.45)
	end
	for _, eye in monster.eyes do
		eye.Size = monster.eyeSize * eyeScale
	end
	for _, pupil in monster.pupils do
		pupil.Transparency = if pupilVisible then 0 else 1
	end
	monster.mouth.Size = monster.mouthSize * mouthScale
	monster.body.Color = color
end

return MonsterBuilder
