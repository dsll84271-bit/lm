"""10-second 3D test shot built entirely in code (Blender 4.0, Eevee).

A cave with a light beam through a hole in the roof onto a golden horn, a
silhouetted figure walking with a lantern, the lantern dying, and a pale
skeletal creature crawling out of the dark.

    blender -b --factory-startup --python tools/blender/cave_test.py -- <out_dir> [first last] [scale%]
"""
import math
import random
import sys

import bmesh
import bpy
from mathutils import Vector

argv = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
OUT = argv[0] if argv else "/tmp/cave"
F0 = int(argv[1]) if len(argv) > 1 else 1
F1 = int(argv[2]) if len(argv) > 2 else 300
PCT = int(argv[3]) if len(argv) > 3 else 100

random.seed(4)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.frame_start, sc.frame_end = 1, 300
sc.render.fps = 30

# ---------- helpers ----------

def mat(name, color, rough=0.8, metal=0.0, emit=None, estr=0.0, alpha=1.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*color, 1)
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal
    if emit:
        b.inputs["Emission Color"].default_value = (*emit, 1)
        b.inputs["Emission Strength"].default_value = estr
    if alpha < 1:
        b.inputs["Alpha"].default_value = alpha
        m.blend_method = "BLEND"
    return m


def rocky(m, scale=3.0, strength=0.7, dark=0.5):
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    base = tuple(b.inputs["Base Color"].default_value)
    nz = nt.nodes.new("ShaderNodeTexNoise")
    nz.inputs["Scale"].default_value = scale
    nz.inputs["Detail"].default_value = 10
    bp = nt.nodes.new("ShaderNodeBump")
    bp.inputs["Strength"].default_value = strength
    nt.links.new(nz.outputs["Fac"], bp.inputs["Height"])
    nt.links.new(bp.outputs["Normal"], b.inputs["Normal"])
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].color = (base[0] * dark, base[1] * dark, base[2] * dark, 1)
    ramp.color_ramp.elements[1].color = (base[0] * 1.6, base[1] * 1.6, base[2] * 1.6, 1)
    nt.links.new(nz.outputs["Fac"], ramp.inputs["Fac"])
    nt.links.new(ramp.outputs["Color"], b.inputs["Base Color"])


def link(o, parent=None):
    if o.name not in sc.collection.objects:
        sc.collection.objects.link(o)
    if parent:
        o.parent = parent
    return o


def empty(name, loc=(0, 0, 0), parent=None):
    e = bpy.data.objects.new(name, None)
    e.location = loc
    return link(e, parent)


def prim(kind, name, m, parent=None, **kw):
    getattr(bpy.ops.mesh, f"primitive_{kind}_add")(**kw)
    o = bpy.context.active_object
    o.name = name
    o.data.materials.append(m)
    if parent:
        mw = o.matrix_world.copy()
        o.parent = parent
        o.matrix_world = mw
    bpy.ops.object.shade_smooth()
    return o


def limb(name, parent, at, length, radius, m):
    """A joint (empty) at `at` (local to parent) with a capsule hanging down -Z."""
    j = empty(name, at, parent)
    c = prim("cylinder", name + "_m", m, vertices=12, radius=radius, depth=length, location=(0, 0, 0))
    c.parent = j
    c.location = (0, 0, -length / 2)
    s = prim("uv_sphere", name + "_j", m, segments=12, ring_count=8, radius=radius * 1.05)
    s.parent = j
    s.location = (0, 0, 0)
    return j


def key(o, path, frame, val, idx=None):
    if idx is None:
        setattr(o, path, val)
        o.keyframe_insert(data_path=path, frame=frame)
    else:
        getattr(o, path)[idx] = val
        o.keyframe_insert(data_path=path, frame=frame, index=idx)


def cyc(o):
    if o.animation_data and o.animation_data.action:
        for fc in o.animation_data.action.fcurves:
            fc.modifiers.new("CYCLES")


def smooth_keys(o):
    if o.animation_data and o.animation_data.action:
        for fc in o.animation_data.action.fcurves:
            for k in fc.keyframe_points:
                k.interpolation = "BEZIER"
                k.easing = "AUTO"


def look(cam_target, cam):
    c = cam.constraints.new("TRACK_TO")
    c.target = cam_target
    c.track_axis = "TRACK_NEGATIVE_Z"
    c.up_axis = "UP_Y"


R = math.radians

# ---------- materials ----------
ROCK = mat("rock", (0.075, 0.068, 0.062), rough=0.95)
FLOOR = mat("floor", (0.07, 0.065, 0.06), rough=0.9)
GOLD = mat("gold", (1.0, 0.5, 0.08), rough=0.32, metal=1.0)
DARK = mat("dark", (0.01, 0.008, 0.006), rough=0.9)
INK = mat("ink", (0.018, 0.018, 0.022), rough=0.6)
CAN = mat("can", (0.5, 0.52, 0.55), rough=0.35, metal=0.9)
BRASS = mat("brass", (0.35, 0.22, 0.08), rough=0.4, metal=0.8)
FLAME = mat("flame", (1.0, 0.6, 0.2), emit=(1.0, 0.55, 0.15), estr=40)
GLASS = mat("glass", (1.0, 0.75, 0.4), emit=(1.0, 0.6, 0.25), estr=4, alpha=0.6)
PALE = mat("pale", (0.8, 0.82, 0.78), rough=0.5, emit=(0.75, 0.82, 0.85), estr=0.03)
MOTE = mat("mote", (1, 1, 1), emit=(0.85, 0.9, 1.0), estr=4)
rocky(ROCK, 2.2, 0.9)
rocky(FLOOR, 4.0, 0.6)

# ---------- cave ----------
bpy.ops.mesh.primitive_grid_add(x_subdivisions=120, y_subdivisions=120, size=44)
floor = bpy.context.active_object
floor.data.materials.append(FLOOR)
tex = bpy.data.textures.new("fl", "CLOUDS")
tex.noise_scale = 1.6
d = floor.modifiers.new("d", "DISPLACE")
d.texture = tex
d.strength = 0.35
bpy.ops.object.shade_smooth()

bpy.ops.mesh.primitive_uv_sphere_add(segments=96, ring_count=64, radius=1)
wall = bpy.context.active_object
wall.scale = (13, 13, 9)
wall.location = (0, 0, 0.5)
wall.data.materials.append(ROCK)
bm = bmesh.new()
bm.from_mesh(wall.data)
bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.z > 0.985 and (v.co.x**2 + v.co.y**2) < 0.03], context="VERTS")
bm.to_mesh(wall.data)
bm.free()
t2 = bpy.data.textures.new("wl", "CLOUDS")
t2.noise_scale = 0.35
t2.noise_depth = 3
d2 = wall.modifiers.new("d", "DISPLACE")
d2.texture = t2
d2.strength = 1.4
bpy.ops.object.shade_smooth()

# a darker tunnel mouth behind the creature
bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=1.7, depth=3, location=(10.8, 2.2, 1.2), rotation=(0, R(90), R(18)))
tun = bpy.context.active_object
tun.scale = (1, 1.15, 1)
tun.data.materials.append(DARK)

for i in range(40):
    a = random.uniform(R(20), R(250))
    rr = random.uniform(5.5, 11)
    h = random.uniform(0.3, 1.4)
    bpy.ops.mesh.primitive_cone_add(vertices=8, radius1=h * 0.32, radius2=0.02, depth=h, location=(math.cos(a) * rr, math.sin(a) * rr, h / 2 - 0.1))
    bpy.context.active_object.data.materials.append(ROCK)

# ---------- the horn ----------
verts, faces = [], []
N, M = 90, 36
for i in range(N + 1):
    t = i / N
    c = Vector((-3.4 * t, 0.0, 1.05 + 1.5 * t**3))
    c2 = Vector((-3.4 * (t + 0.01), 0.0, 1.05 + 1.5 * (t + 0.01) ** 3))
    tg = (c2 - c).normalized()
    up = Vector((0, 0, 1))
    n1 = tg.cross(up).normalized()
    n2 = n1.cross(tg).normalized()
    r = (1.0 * (1 - t) ** 1.35 + 0.05) * (1 + 0.045 * math.sin(t * 70))
    for j in range(M):
        a = 2 * math.pi * j / M
        verts.append(c + (n1 * math.cos(a) + n2 * math.sin(a)) * r)
for i in range(N):
    for j in range(M):
        a, b = i * M + j, i * M + (j + 1) % M
        faces.append((a, b, b + M, a + M))
me = bpy.data.meshes.new("horn")
me.from_pydata([tuple(v) for v in verts], [], faces)
horn = bpy.data.objects.new("horn", me)
link(horn)
me.materials.append(GOLD)
for p in me.polygons:
    p.use_smooth = True
sol = horn.modifiers.new("s", "SOLIDIFY")
sol.thickness = 0.05
horn.location = (0.6, 0.4, -0.05)
horn.rotation_euler = (0, 0, R(11))
bpy.ops.mesh.primitive_circle_add(vertices=36, radius=0.95, fill_type="NGON", location=(0, 0, 0))
inner = bpy.context.active_object
inner.data.materials.append(DARK)
inner.parent = horn
inner.location = (-0.35, 0, 1.08)
inner.rotation_euler = (0, R(90), 0)
for k in range(6):
    bpy.ops.mesh.primitive_cylinder_add(vertices=16, radius=0.16, depth=0.38)
    cn = bpy.context.active_object
    cn.data.materials.append(CAN)
    cn.parent = horn
    cn.location = (-0.15 + (k % 2) * 0.02, -0.4 + (k % 3) * 0.38, 0.38 + (k // 3) * 0.44)
    bpy.ops.object.shade_smooth()

# ---------- lights + world ----------
world = bpy.data.worlds.new("w")
sc.world = world
world.use_nodes = True
wn = world.node_tree.nodes
wn["Background"].inputs["Color"].default_value = (0.002, 0.002, 0.003, 1)
vol = wn.new("ShaderNodeVolumePrincipled")
vol.inputs["Density"].default_value = 0.018
vol.inputs["Color"].default_value = (0.8, 0.85, 1.0, 1)
world.node_tree.links.new(vol.outputs[0], wn["World Output"].inputs["Volume"])

sp = bpy.data.lights.new("beam", "SPOT")
sp.energy = 11000
sp.spot_size = R(16)
sp.spot_blend = 0.35
sp.color = (0.95, 0.95, 1.0)
sp.shadow_soft_size = 0.6
spo = link(bpy.data.objects.new("beam", sp))
spo.location = (0, 0, 16)

fill = bpy.data.lights.new("fill", "AREA")
fill.energy = 220
fill.color = (0.55, 0.65, 0.9)
fill.size = 6
fo = link(bpy.data.objects.new("fill", fill))
fo.location = (9, 4, 6)
fo.rotation_euler = (R(50), 0, R(120))
bo = bpy.data.lights.new("bounce", "POINT")
bo.energy = 380
bo.color = (0.7, 0.78, 0.95)
bo.shadow_soft_size = 3
bob = link(bpy.data.objects.new("bounce", bo))
bob.location = (0, 0, 1.0)
hw = bpy.data.lights.new("hornwarm", "POINT")
hw.energy = 120
hw.color = (1.0, 0.7, 0.35)
hw.shadow_soft_size = 1.0
hwo = link(bpy.data.objects.new("hornwarm", hw))
hwo.location = (1.8, -1.6, 2.4)
rim = bpy.data.lights.new("rim", "SPOT")
rim.energy = 1500
rim.color = (0.6, 0.75, 1.0)
rim.spot_size = R(40)
rmo = link(bpy.data.objects.new("rim", rim))
rmo.location = (11, 5, 4)
rmo.rotation_euler = (R(75), 0, R(120))

# ---------- the figure ----------
root = empty("fig", (3.0, -1.2, 0))
hips = empty("hips", (0, 0, 0.92), root)
torso = prim("cube", "torso", INK, size=1)
torso.parent = hips
torso.location = (0, 0, 0.33)
torso.scale = (0.2, 0.34, 0.64)
bev = torso.modifiers.new("b", "BEVEL")
bev.width = 0.04
bev.segments = 3
neck = empty("neck", (0, 0, 0.66), hips)
head = prim("uv_sphere", "head", INK, radius=0.14)
head.parent = neck
head.location = (0, 0, 0.16)
head.scale = (0.95, 0.85, 1.05)
legL = limb("legL", hips, (0, 0.1, 0), 0.46, 0.075, INK)
kneeL = limb("kneeL", legL, (0, 0, -0.46), 0.46, 0.065, INK)
legR = limb("legR", hips, (0, -0.1, 0), 0.46, 0.075, INK)
kneeR = limb("kneeR", legR, (0, 0, -0.46), 0.46, 0.065, INK)
armL = limb("armL", hips, (0, 0.21, 0.6), 0.34, 0.055, INK)
elbL = limb("elbL", armL, (0, 0, -0.34), 0.32, 0.05, INK)
armR = limb("armR", hips, (0, -0.21, 0.6), 0.34, 0.055, INK)
elbR = limb("elbR", armR, (0, 0, -0.34), 0.32, 0.05, INK)

# lantern in the right hand (front of the body, arm raised)
hand = empty("hand", (0, 0, -0.34), elbR)
lan = empty("lantern", (0, 0, -0.06), hand)
for z, r, dz, m in [(-0.05, 0.05, 0.04, BRASS), (-0.27, 0.08, 0.05, BRASS), (-0.16, 0.065, 0.18, GLASS)]:
    bpy.ops.mesh.primitive_cylinder_add(vertices=16, radius=r, depth=dz)
    o = bpy.context.active_object
    o.data.materials.append(m)
    o.parent = lan
    o.location = (0, 0, z)
bpy.ops.mesh.primitive_uv_sphere_add(radius=0.028)
flame = bpy.context.active_object
flame.data.materials.append(FLAME)
flame.parent = lan
flame.location = (0, 0, -0.16)
flame.scale = (1, 1, 1.8)
pl = bpy.data.lights.new("lamp", "POINT")
pl.color = (1.0, 0.55, 0.2)
pl.shadow_soft_size = 0.05
plo = link(bpy.data.objects.new("lamp", pl), lan)
plo.location = (0, 0, -0.16)

# walk cycle (one stride = 30 frames), arm with lantern held forward
for f, a in [(1, 1), (16, -1), (31, 1)]:
    key(legL, "rotation_euler", f, R(28 * a), 1)
    key(legR, "rotation_euler", f, R(-28 * a), 1)
    key(kneeL, "rotation_euler", f, R(8 if a > 0 else 45), 1)
    key(kneeR, "rotation_euler", f, R(45 if a > 0 else 8), 1)
    key(armL, "rotation_euler", f, R(-22 * a), 1)
    key(hips, "location", f, 0.92, 2)
for f in (8, 23):
    key(hips, "location", f, 0.96, 2)
for o in (legL, legR, kneeL, kneeR, armL, hips):
    smooth_keys(o)
    cyc(o)
key(armR, "rotation_euler", 1, R(-55), 1)
key(elbR, "rotation_euler", 1, R(25), 1)
key(lan, "rotation_euler", 1, R(30), 1)
# walk path, then stop when the light dies
root.rotation_euler = (0, 0, R(-62))
key(root, "location", 1, Vector((3.0, -1.2, 0)))
key(root, "location", 200, Vector((4.1, -3.3, 0)))
key(root, "location", 230, Vector((4.16, -3.42, 0)))
key(root, "rotation_euler", 200, R(-62), 2)
key(root, "rotation_euler", 250, R(-10), 2)  # turns towards the sound

# lantern flicker, gutter, out
for f in range(1, 301, 3):
    if f < 196:
        e = 55 + random.uniform(-10, 10)
    elif f < 214:
        e = random.choice([8, 45, 2, 30, 0])
    else:
        e = 0
    pl.energy = e
    pl.keyframe_insert("energy", frame=f)
    s = 1.0 if f < 196 else (e / 45 if f < 214 else 0.0)
    flame.scale = (s, s, 1.8 * s)
    flame.keyframe_insert("scale", frame=f)
for f, v in [(1, 4.0), (196, 4.0), (214, 0.0)]:
    GLASS.node_tree.nodes["Principled BSDF"].inputs["Emission Strength"].default_value = v
    GLASS.node_tree.nodes["Principled BSDF"].inputs["Emission Strength"].keyframe_insert("default_value", frame=f)

# ---------- the Pale One ----------
pr = empty("pale", (10.5, 2.0, 0))
body = empty("pbody", (0, 0, 0.55), pr)
for i in range(8):
    x = 0.55 - i * 0.16
    h = 0.24 - abs(i - 3) * 0.02
    bpy.ops.mesh.primitive_torus_add(major_radius=h, minor_radius=0.022, major_segments=24, minor_segments=8)
    t = bpy.context.active_object
    t.data.materials.append(PALE)
    t.parent = body
    bm = bmesh.new()
    bm.from_mesh(t.data)
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.y > h * 0.25], context="VERTS")
    bm.to_mesh(t.data)
    bm.free()
    t.location = (x, 0, 0.12)
    t.rotation_euler = (R(90), 0, R(90))
    t.scale = (1, 1.25, 1)
for i in range(16):
    x = -0.75 + i * 0.1
    bpy.ops.mesh.primitive_uv_sphere_add(segments=10, ring_count=6, radius=0.042)
    vb = bpy.context.active_object
    vb.data.materials.append(PALE)
    vb.parent = body
    vb.location = (x, 0, 0.13 + math.sin((i / 15) * math.pi) * 0.08)
    vb.scale = (0.8, 1, 1)
    bpy.ops.object.shade_smooth()
skull = prim("uv_sphere", "skull", PALE, radius=0.16)
skull.parent = body
skull.location = (0.9, 0, 0.12)
skull.scale = (1.35, 0.75, 0.7)
jaw = prim("uv_sphere", "jaw", PALE, radius=0.1)
jaw.parent = body
jaw.location = (1.02, 0, 0.02)
jaw.scale = (1.4, 0.7, 0.45)
skull.rotation_euler = (0, R(25), 0)
for side in (1, -1):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.03)
    eye = bpy.context.active_object
    eye.data.materials.append(DARK)
    eye.parent = body
    eye.location = (1.04, 0.075 * side, 0.15)
    eye.scale = (0.6, 1, 0.8)
P = {}
for nm, x, y in [("fl", 0.45, 0.22), ("fr", 0.45, -0.22), ("bl", -0.55, 0.2), ("br", -0.55, -0.2)]:
    up = limb(nm, body, (x, y, 0.1), 0.55, 0.03, PALE)
    lo = limb(nm + "2", up, (0, 0, -0.55), 0.7, 0.024, PALE)
    P[nm] = (up, lo)
    up.rotation_euler = (R(125 if y > 0 else -125), 0, 0)
    lo.rotation_euler = (R(-100 if y > 0 else 100), 0, 0)
for nm, ph in [("fl", 0), ("br", 0), ("fr", 1), ("bl", 1)]:
    up, lo = P[nm]
    for f, a in [(1, 1), (11, -1), (21, 1)]:
        s = a if ph == 0 else -a
        key(up, "rotation_euler", f, R(26 * s), 1)
        key(lo, "rotation_euler", f, R(-12 * s), 1)
    smooth_keys(up)
    smooth_keys(lo)
    cyc(up)
    cyc(lo)
for f, z in [(1, 0.55), (6, 0.6), (11, 0.55), (16, 0.6), (21, 0.55)]:
    key(body, "location", f, z, 2)
smooth_keys(body)
cyc(body)
pr.rotation_euler = (0, 0, R(205))
key(pr, "location", 1, Vector((12.0, 2.6, 0)))
key(pr, "location", 170, Vector((9.6, 0.9, 0)))
key(pr, "location", 290, Vector((5.6, -2.5, 0)))
key(pr, "rotation_euler", 170, R(205), 2)
key(pr, "rotation_euler", 290, R(222), 2)

# ---------- dust in the beam ----------
for i in range(90):
    a = random.uniform(0, 2 * math.pi)
    z = random.uniform(0.5, 9)
    rr = random.uniform(0, 0.35 + z * 0.16)
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=0.009, location=(math.cos(a) * rr, math.sin(a) * rr, z))
    m = bpy.context.active_object
    m.data.materials.append(MOTE)
    key(m, "location", 1, m.location.z, 2)
    key(m, "location", 300, m.location.z - random.uniform(0.3, 0.9), 2)

# ---------- camera ----------
cd = bpy.data.cameras.new("cam")
cd.lens = 30
cd.dof.use_dof = True
cd.dof.aperture_fstop = 2.8
cam = link(bpy.data.objects.new("cam", cd))
sc.camera = cam
tgt = empty("tgt")
cd.dof.focus_object = tgt
look(tgt, cam)
for f, cl, tl in [
    (1, (4.0, -9.0, 5.2), (-0.6, 0.2, 1.4)),
    (110, (6.2, -8.6, 3.0), (2.0, -1.6, 1.3)),
    (210, (7.2, -8.4, 2.0), (4.4, -3.4, 1.2)),
    (300, (8.4, -8.2, 1.7), (5.6, -2.8, 0.9)),
]:
    key(cam, "location", f, Vector(cl))
    key(tgt, "location", f, Vector(tl))
smooth_keys(cam)
smooth_keys(tgt)

import os
if os.environ.get("DEBUG_CAM"):
    cam.animation_data_clear()
    tgt.animation_data_clear()
    cam.location = (8.0, -1.5, 1.4)
    tgt.location = (6.4, -2.4, 0.5)
    key(pr, "location", 290, Vector((6.4, -2.4, 0)))

# ---------- render settings ----------
r = sc.render
r.engine = "BLENDER_EEVEE"
r.resolution_x, r.resolution_y, r.resolution_percentage = 1080, 1920, PCT
ee = sc.eevee
ee.taa_render_samples = int(os.environ.get("SAMPLES", 32))
ee.use_bloom = True
ee.bloom_intensity = 0.06
ee.bloom_threshold = 0.9
ee.use_soft_shadows = True
ee.use_volumetric_lights = True
ee.use_volumetric_shadows = True
ee.volumetric_tile_size = os.environ.get("VTILE", "4")
ee.volumetric_samples = int(os.environ.get("VSAMP", 64))
ee.use_gtao = True
ee.shadow_cube_size = "1024"
ee.shadow_cascade_size = "2048"
try:
    sc.view_settings.view_transform = "AgX"
    sc.view_settings.look = "AgX - Medium High Contrast"
except Exception:
    pass
sc.view_settings.exposure = 0.9
r.image_settings.file_format = "JPEG"
r.image_settings.quality = 92
r.filepath = OUT.rstrip("/") + "/f_"
sc.frame_start, sc.frame_end = F0, F1
bpy.ops.render.render(animation=True)
