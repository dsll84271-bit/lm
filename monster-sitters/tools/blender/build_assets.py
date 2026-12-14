"""
Blender asset pipeline for Monster Sitters (bpy, headless, Cycles CPU).

    lune run tools/export_scene.luau                       # game geometry -> build/scene.json
    python tools/blender/build_assets.py [--quick]         # needs the `bpy` module (pip install bpy)

Outputs (all original, generated from the game's own builders):
    assets/meshes/<Species>.fbx          optional MeshPart versions of each monster
    assets/renders/lineup.png            concept key art (all seven species)
    assets/renders/icon.png              512x512 icon concept
    assets/renders/daycare_thumbnail.png 1920x1080 thumbnail concept of the room

Every render is a Blender CONCEPT render built from the game's geometry. It
is not an in-engine screenshot; store pages must use real Studio captures.
"""

import json
import math
import os
import sys

import bpy
from mathutils import Matrix, Vector

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
SCENE_JSON = os.path.join(ROOT, "build", "scene.json")
MESH_DIR = os.path.join(ROOT, "assets", "meshes")
RENDER_DIR = os.path.join(ROOT, "assets", "renders")
QUICK = "--quick" in sys.argv

# ---------------------------------------------------------------- helpers


def srgb_to_linear(c):
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def rbx(v):
    """Roblox (X right, Y up, Z back) -> Blender (X right, Y forward, Z up)."""
    return Vector((v[0], -v[2], v[1]))


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)


_materials = {}


def material(color, kind, transparency):
    key = (tuple(color), kind, transparency)
    if key in _materials:
        return _materials[key]
    mat = bpy.data.materials.new(name=f"{kind}_{len(_materials)}")
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    lin = [srgb_to_linear(c) for c in color] + [1.0]
    bsdf.inputs["Base Color"].default_value = lin
    bsdf.inputs["Roughness"].default_value = 0.45
    if kind == "Neon":
        bsdf.inputs["Emission Color"].default_value = lin
        bsdf.inputs["Emission Strength"].default_value = 4.0
    elif kind == "Glass":
        bsdf.inputs["Transmission Weight"].default_value = 0.7
        bsdf.inputs["Roughness"].default_value = 0.1
    elif kind in ("Grass", "Slate", "Wood"):
        bsdf.inputs["Roughness"].default_value = 0.85
    if transparency > 0:
        bsdf.inputs["Alpha"].default_value = 1 - transparency
    _materials[key] = mat
    return mat


def build_mesh(shape, size, segments):
    """Mesh in Roblox-local axes, sized in studs."""
    sx, sy, sz = size
    if shape in ("Ellipsoid", "Ball"):
        if shape == "Ball":
            d = min(size)
            sx = sy = sz = d
        bpy.ops.mesh.primitive_uv_sphere_add(segments=segments, ring_count=max(6, segments // 2), radius=1)
        obj = bpy.context.object
        obj.scale = (sx / 2, sy / 2, sz / 2)
        bpy.ops.object.shade_smooth()
    elif shape == "Cylinder":
        bpy.ops.mesh.primitive_cylinder_add(vertices=segments, radius=1, depth=2)
        obj = bpy.context.object
        r = min(sy, sz) / 2
        obj.rotation_euler = (0, math.pi / 2, 0)  # Roblox cylinders run along X
        obj.scale = (r, r, sx / 2)
        bpy.ops.object.shade_smooth()
    else:
        bpy.ops.mesh.primitive_cube_add(size=2)
        obj = bpy.context.object
        obj.scale = (sx / 2, sy / 2, sz / 2)
    bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
    return obj


def place_part(p, offset=Vector((0, 0, 0)), yaw=0.0, segments=20, name_prefix=""):
    obj = build_mesh(p["shape"], p["size"], segments)
    obj.name = name_prefix + p["name"]
    # Columns: local Roblox axes expressed in Blender world space.
    right, up, back = rbx(p["right"]), rbx(p["up"]), rbx(p["back"])
    basis = Matrix(((right.x, up.x, back.x), (right.y, up.y, back.y), (right.z, up.z, back.z)))
    world = Matrix.Translation(rbx(p["position"])) @ basis.to_4x4()
    obj.matrix_world = Matrix.Translation(offset) @ Matrix.Rotation(yaw, 4, "Z") @ world
    obj.data.materials.append(material(p["color"], p["material"], p["transparency"]))
    if p["material"] in ("SmoothPlastic", "Plastic") and p["shape"] == "Block" and min(p["size"]) > 0.4:
        bevel = obj.modifiers.new("Soft", "BEVEL")
        bevel.width = min(0.25, min(p["size"]) * 0.1)
        bevel.segments = 2
    return obj


FACE_CAMERA = math.pi  # game faces point along Roblox -Z (Blender +Y); turn them toward -Y cameras


def build_monster(parts, offset=Vector((0, 0, 0)), yaw=0.0, segments=20, prefix=""):
    return [place_part(p, offset, yaw, segments, prefix) for p in parts]


def look_at(obj, target):
    direction = Vector(target) - obj.location
    obj.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()


def setup_render(width, height, samples):
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = 12 if QUICK else samples
    scene.cycles.use_denoising = True
    scene.render.resolution_x = width
    scene.render.resolution_y = height
    scene.render.film_transparent = False
    scene.view_settings.view_transform = "AgX"
    scene.view_settings.look = "AgX - Punchy"
    world = bpy.data.worlds.new("Sky")
    world.use_nodes = True
    bg = world.node_tree.nodes["Background"]
    bg.inputs["Color"].default_value = (0.55, 0.75, 1.0, 1)
    bg.inputs["Strength"].default_value = 0.9
    scene.world = world


def sun(strength=3.5, angle=(0.9, 0.2, 0.6)):
    bpy.ops.object.light_add(type="SUN")
    light = bpy.context.object
    light.data.energy = strength
    light.data.angle = math.radians(8)
    light.rotation_euler = angle
    return light


def area(location, target, energy, size=10, color=(1, 1, 1)):
    bpy.ops.object.light_add(type="AREA", location=location)
    light = bpy.context.object
    light.data.energy = energy
    light.data.size = size
    light.data.color = color
    look_at(light, target)
    return light


def camera(location, target, lens=50):
    bpy.ops.object.camera_add(location=location)
    cam = bpy.context.object
    cam.data.lens = lens
    look_at(cam, target)
    bpy.context.scene.camera = cam
    return cam


def ground(size, color, z=0.0):
    bpy.ops.mesh.primitive_plane_add(size=size, location=(0, 0, z))
    plane = bpy.context.object
    plane.data.materials.append(material(color, "SmoothPlastic", 0))
    return plane


def title(text, location, size, color, extrude=0.12):
    bpy.ops.object.text_add(location=location)
    obj = bpy.context.object
    obj.data.body = text
    obj.data.align_x = "CENTER"
    obj.data.size = size
    obj.data.extrude = extrude
    obj.data.bevel_depth = 0.02
    obj.rotation_euler = (math.radians(90), 0, 0)
    obj.data.materials.append(material(color, "SmoothPlastic", 0))
    return obj


def render(path):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    bpy.context.scene.render.filepath = path
    bpy.ops.render.render(write_still=True)
    print("rendered", os.path.relpath(path, ROOT))


# ---------------------------------------------------------------- outputs


def export_meshes(data):
    os.makedirs(MESH_DIR, exist_ok=True)
    for key, parts in data["monsters"].items():
        reset()
        _materials.clear()
        objs = build_monster(parts, segments=16)
        for o in objs:
            for m in o.modifiers:
                bpy.context.view_layer.objects.active = o
                bpy.ops.object.modifier_apply(modifier=m.name)
        bpy.ops.object.select_all(action="SELECT")
        path = os.path.join(MESH_DIR, f"{key}.fbx")
        bpy.ops.export_scene.fbx(
            filepath=path,
            use_selection=True,
            axis_forward="-Z",
            axis_up="Y",
            apply_unit_scale=True,
            mesh_smooth_type="FACE",
        )
        tris = sum(len(o.data.polygons) for o in objs)
        print(f"exported {key}.fbx ({len(objs)} parts, ~{tris} faces)")


def species_size(data, sid):
    for s in data["species"]:
        if s["id"] == sid:
            return s["size"]
    return 6


def render_lineup(data):
    reset()
    _materials.clear()
    setup_render(1600, 900, 64)
    ground(200, (1.0, 0.93, 0.85))
    order = ["Pebble", "Mossling", "Blub", "Glimmer", "Ember", "Puff", "Zap"]
    x = -24.0  # row spans about x = -24 .. +28
    for sid in order:
        size = species_size(data, sid)
        key = sid + ("_Shiny" if sid == "Glimmer" else "")
        build_monster(data["monsters"][key], Vector((x + size / 2, 0, size / 2)), yaw=FACE_CAMERA)
        x += size + 1.4
    title("MONSTER SITTERS", (2, 8, 13.5), 4.6, (1.0, 0.47, 0.67))
    camera((2, -64, 12), (2, 0, 7.5), lens=38)
    sun(3.0)
    area((-20, -25, 20), (0, 0, 4), 4000, 20, (1, 0.9, 0.95))
    area((25, -20, 10), (0, 0, 4), 2500, 15, (0.85, 0.9, 1))
    render(os.path.join(RENDER_DIR, "lineup.png"))


def render_icon(data):
    reset()
    _materials.clear()
    setup_render(512, 512, 64)
    ground(200, (1.0, 0.86, 0.92))
    build_monster(data["monsters"]["Blub"], Vector((0, 0, 3)), yaw=FACE_CAMERA - 0.15)
    build_monster(data["monsters"]["Ember"], Vector((-6.2, 3, 3)), yaw=FACE_CAMERA - 0.45)
    build_monster(data["monsters"]["Zap_Shiny"], Vector((6.0, 3, 2.75)), yaw=FACE_CAMERA + 0.45)
    camera((0, -19, 6.5), (0, 0, 3.6), lens=50)
    sun(2.5)
    area((-10, -15, 14), (0, 0, 3), 2500, 12, (1, 0.92, 0.95))
    render(os.path.join(RENDER_DIR, "icon.png"))


def sitter(location, shirt):
    """Generic blocky sitter figure (not a Roblox avatar or any real character)."""
    x, y = location
    for name, size, z, color in (
        ("Legs", (1.6, 1.0, 2.0), 1.0, (0.25, 0.3, 0.45)),
        ("Torso", (2.0, 1.0, 2.0), 3.0, shirt),
        ("Head", (1.2, 1.2, 1.2), 4.7, (1.0, 0.85, 0.65)),
    ):
        bpy.ops.mesh.primitive_cube_add(size=1, location=(x, y, z))
        obj = bpy.context.object
        obj.name = "Sitter" + name
        obj.scale = size
        obj.data.materials.append(material(color, "SmoothPlastic", 0))
        bevel = obj.modifiers.new("Soft", "BEVEL")
        bevel.width = 0.15
        bevel.segments = 2


def bubble(location, item_color):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=1.3, location=location)
    b = bpy.context.object
    b.scale = (1.0, 0.35, 1.0)
    bpy.ops.object.shade_smooth()
    b.data.materials.append(material((1, 1, 1), "SmoothPlastic", 0))
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.6, location=(location[0], location[1] - 0.45, location[2]))
    icon = bpy.context.object
    bpy.ops.object.shade_smooth()
    icon.data.materials.append(material(item_color, "SmoothPlastic", 0))


def render_daycare(data):
    reset()
    _materials.clear()
    setup_render(1920, 1080, 96)
    for p in data["world"]:
        place_part(p, segments=16)
    # A busy moment: babies across the play area, a few with need bubbles.
    cast = [
        ("Blub", (-18, 0, -8), (0.34, 0.67, 1.0)),
        ("Mossling", (-4, 0, -20), None),
        ("Pebble", (12, 0, -10), (0.75, 0.55, 1.0)),
        ("Ember_Shiny", (24, 0, -24), (0.92, 0.31, 0.43)),
        ("Puff", (2, 0, 4), (0.95, 0.75, 0.3)),
        ("Zap", (-28, 0, 10), None),
        ("Glimmer", (30, 0, 6), (0.3, 0.75, 0.55)),
    ]
    for key, pos, need in cast:
        sid = key.split("_")[0]
        size = species_size(data, sid)
        base = rbx((pos[0], size / 2, pos[2]))
        build_monster(data["monsters"][key], base, yaw=FACE_CAMERA + math.radians((pos[0] * 7) % 60 - 30))
        if need:
            bubble((base.x, base.y, base.z + size * 0.62 + 2.4), need)
    for loc, shirt in (((-44, 8), (1.0, 0.45, 0.6)), ((-12, 4), (0.35, 0.8, 0.55)), ((18, -4), (0.4, 0.6, 1.0))):
        sitter(loc, shirt)
    camera((0, -52, 78), (0, 2, 0), lens=20)
    sun(3.2, (0.8, 0.15, 0.9))
    area((0, -40, 60), (0, 0, 0), 30000, 60, (1, 0.95, 0.9))
    render(os.path.join(RENDER_DIR, "daycare_thumbnail.png"))


def main():
    with open(SCENE_JSON, encoding="utf-8") as f:
        data = json.load(f)
    export_meshes(data)
    render_lineup(data)
    render_icon(data)
    render_daycare(data)


if __name__ == "__main__":
    main()
