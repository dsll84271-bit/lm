--[[
	Exports the game's procedural geometry to JSON for Blender:

	    lune run tools/export_scene.luau   ->  build/scene.json

	Every monster comes from the shipping MonsterBuilder and the room from
	the shipping WorldBuilder, so Blender renders and FBX meshes match what
	the game builds (one source of truth; no hand-modelled copies to drift).

	Coordinates stay in Roblox space (Y up, -Z forward, studs); the Blender
	script converts them.
]]

local fs = require("@lune/fs")
local serde = require("@lune/serde")

local place = require("../tests/lib/place")()
local R = place.requirePath
local Instance = place.roblox.Instance
local CFrame = place.roblox.CFrame

local Species = R("ReplicatedStorage.Shared.Config.Species")
local MonsterBuilder = R("ReplicatedStorage.Shared.Visuals.MonsterBuilder")
local WorldBuilder = place.requireInstance(place.game.ServerScriptService.Server.World.WorldBuilder)

local function round(n)
	return math.floor(n * 1000 + 0.5) / 1000
end

local function vec(v)
	return { round(v.X), round(v.Y), round(v.Z) }
end

local function dumpPart(part)
	if part.Transparency >= 1 then
		return nil
	end
	local shape = "Block"
	if part:FindFirstChildOfClass("SpecialMesh") then
		shape = "Ellipsoid"
	elseif part.ClassName == "Part" then
		shape = part.Shape.Name -- Block / Ball / Cylinder / Wedge
	elseif part.ClassName == "WedgePart" then
		shape = "Wedge"
	end
	local cf = part.CFrame
	local c = part.Color
	return {
		name = part.Name,
		shape = shape,
		size = vec(part.Size),
		position = vec(cf.Position),
		right = vec(cf.RightVector),
		up = vec(cf.UpVector),
		back = vec(-cf.LookVector),
		color = { round(c.R), round(c.G), round(c.B) },
		material = part.Material.Name,
		transparency = round(part.Transparency),
	}
end

local scene = { species = {}, monsters = {}, world = {} }

for _, id in Species.order do
	local def = Species.byId[id]
	table.insert(scene.species, { id = id, displayName = def.displayName, size = def.size, rare = def.rare })
	for _, shiny in { false, true } do
		local monster = MonsterBuilder.build(id, shiny, CFrame.new())
		local parts = {}
		for _, d in monster.model:GetDescendants() do
			if d:IsA("BasePart") then
				local p = dumpPart(d)
				if p then
					table.insert(parts, p)
				end
			end
		end
		scene.monsters[id .. (if shiny then "_Shiny" else "")] = parts
	end
end

local holder = Instance.new("Folder")
local layout = WorldBuilder.build(holder)
for _, d in layout.model:GetDescendants() do
	if d:IsA("BasePart") then
		local p = dumpPart(d)
		if p then
			table.insert(scene.world, p)
		end
	end
end
scene.layout = {
	playMin = vec(layout.playMin),
	playMax = vec(layout.playMax),
	spawn = vec(layout.spawn),
	portal = vec(layout.portal),
}

fs.writeDir("build")
fs.writeFile("build/scene.json", serde.encode("json", scene, true))
print(string.format("wrote build/scene.json: %d species, %d world parts", #scene.species, #scene.world))
