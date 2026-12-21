"""Builds the HyperFrames project for "What if Loki was your dad?".

  python3 build.py            -> index.html + compositions/*.html (+ copies drawings/audio into assets/)
Timing comes from each segment's voiceover/timings.json; a segment not voiced yet gets estimated
timings so the film can be previewed early. Every shot is one narration line (or a part of one).
"""
import difflib, json, math, random, re, shutil, subprocess, sys, zlib
from pathlib import Path

HERE = Path(__file__).resolve().parent
DOOM = HERE.parent
VO = DOOM / "vo"
ROOT = HERE.parents[2]
FG = "<!--FG-->"
W, H = 1920, 1080
CARD = 1.8      # chapter card before a segment's narration
TAIL = 0.6      # breath after each segment
TAILX = {"04_serpent": .8, "08_ribbon": 1.0, "11_cave": 1.2, "13_ragnarok": 1.4}   # a beat to land the big reveals
FORGE = None
SCRATCH = sys.argv[1] if len(sys.argv) > 1 else None
sys.path.insert(0, str(HERE))
import life  # noqa: E402
# narration polish: tame harsh/fizzy sibilants and the brittle top of the 24 kHz TTS, then resample cleanly
VOFX = "deesser=i=0.42:m=0.5:f=0.5:s=o,highshelf=f=6500:g=-2:w=0.7,aresample=48000:resampler=soxr"
FIGS = {}       # drawing -> rigged figures (from scenes.py)
FGSVG = {}      # drawing -> foreground layer svg (inlined so its joints can move)


def inline_fg(name, prefix):
    """The drawing's foreground layer as inline SVG, every id made unique to this shot."""
    s = FGSVG[name].replace("@@", prefix + "-")
    for i in sorted(set(re.findall(r'id="([^"]+)"', s)) - {x for x in re.findall(r'id="([^"]+)"', s) if x.startswith(prefix + "-")}):
        s = s.replace(f'id="{i}"', f'id="{prefix}-{i}"').replace(f"url(#{i})", f"url(#{prefix}-{i})")
    return s.replace("<svg ", '<svg class="plate" ', 1)

# ---------- the shot list: one entry per narration line ----------
# a shot: (kind, arg, move) ; kind img|map|title|text ; move names below ; a list splits the line evenly
LOST = ["Jormungandr: the sea", "Hel: Niflheim", "Sleipnir: Odin's horse", "Fenrir: the ribbon", "you (or Vali): a wolf", "your dad: three stones"]
LEDGER_TITLE = "TAKEN BY THE GODS"
L = lambda n, at, **k: {"k": "ledger", "n": n, "at": at, **k}
KT = lambda text, **k: {"pop": [{"k": "kinetic", "text": text, **k}]}
ST_ = lambda text, at: {"pop": [{"k": "stamp", "text": text, "at": at}]}
N = lambda a, b, who=0, **k: {"note": (a, b), "who": who, **k}
SEGS = [
    ("00_intro", None, None, [
        [("img", "h_wolf", "in", {"nocut": True}), ("img", "h_world", "in_slow")],
        ("img", "h_hel", "in_slow"),
        ("img", "h_sleipnir", "push_right"),
        ("img", "h_gods", "in"),
        ("img", "h_taken", "left"),
        ("img", "h_you", "punch"),
        ("title", "h_title", "out"),
    ]),
    ("01_father", ("Before you're born", "Your Father"), "BEFORE YOU · ASGARD", [
        ("img", "f_loki", "in", N("loki", "your dad")),
        [("img", "f_giants", "in", N("farbauti", "your grandad", 0)), ("img", "f_giants", "in_slow2", N("laufey", "your grandma", 1))],
        ("img", "f_feast", "in_slow", N("odin", "king of the gods", 0)),
        ("img", "f_lies", "in"),
        [("img", "f_trouble", "left"), ("img", "f_saves", "in")],
    ]),
    ("02_born", ("Baby", "Narfi"), "BABY · ASGARD", [
        ("img", "b_sigyn", "in", N("sigyn", "your mom")),
        [("img", "b_baby", "in", N("narfi", "that's you", 0)), ("img", "b_vali", "in", N("vali", "your little brother", 1))],
        ("img", "b_fly", "in"),
        ("img", "b_home", "right"),
        ("img", "b_family", "in_slow"),
        ("img", "b_dinner", "in"),
        ("img", "b_dinner", "in_slow2", KT("HOW MANY DOES THAT MAKE NOW?")),
    ]),
    ("03_siblings", ("Kid", "The Other Family"), "KID · ASGARD", [
        ("img", "b_shock", "punch"),
        ("img", "s_angrboda", "in", N("angrboda", "a giantess")),
        ("img", "s_three", "in_slow"),
        [("img", "s_hel", "in", N("hel", "your sister")), ("img", "s_fenrir", "in", N("fenrir", "your brother")), ("img", "s_jor", "in", N("jormungandr", "your brother"))],
        ("img", "s_three", "out"),
        ("img", "s_odin", "in", N("odin", "sees the future")),
        ("img", "s_vision", "in_slow"),
        ("img", "s_judge", "in"),
        ("img", "s_innocent", "in_slow"),
        ("img", "s_march", "left"),
    ]),
    ("04_serpent", ("Brother #1", "The Serpent"), "KID · THE OCEAN", [
        ("img", "j_small", "in"),
        ("img", "j_throw", "in", {"pop": [L(1, "throws")]}),
        ("img", "j_grows", "in_slow"),
        ("img", "j_world", "out"),
        ("img", "j_world", "in_slow2", KT("THE WORLD SERPENT.")),
        ("img", "j_fishing", "right", N("thor", "god of thunder", 0)),
        ("img", "j_cut", "in"),
        ("img", "j_eye", "punch"),
    ]),
    ("05_sister", ("Your sister", "Queen of the Dead"), "KID · NIFLHEIM", [
        ("img", "x_hel", "in", N("hel", "your sister")),
        ("img", "x_hel", "in_slow2"),
        ("img", "x_niflheim", "in", {"pop": [L(2, "throws")]}),
        ("img", "x_souls", "in_slow"),
        ("img", "x_hall", "right", KT("HUNGER. FAMINE. SICKBED.")),
        ("img", "x_queen", "in"),
        ("img", "x_gods", "in"),
        ("img", "x_queen", "punch"),
    ]),
    ("06_horse", ("Brother #2", "The Horse"), "YEARS EARLIER · ASGARD", [
        ("img", "o_sheep", "in"),
        [("img", "o_builder", "in"), ("img", "o_price", "in_slow", N("freyja", "the price", 0))],
        ("img", "o_council", "in"),
        ("img", "o_haul", "right"),
        [("img", "o_wall", "left"), ("img", "o_threat", "in")],
        ("img", "o_think", "in_slow"),
        ("img", "o_mare", "right"),
        ("img", "o_chase", "left"),
        ("img", "o_foal", "in"),
        ("img", "o_foal", "in_slow2", KT("EIGHT LEGS.")),
        ("img", "o_sleipnir", "in", N("sleipnir", "your brother", 0)),
        ("img", "o_gift", "in", {"pop": [L(3, "Odin")]}),
        ("img", "o_ride", "right"),
    ]),
    ("07_wolf", ("Brother #3", "The Wolf"), "KID · ASGARD", [
        ("img", "w_pup", "in_slow"),
        ("img", "w_asgard", "right", {"pop": [{"k": "ticket", "at": .4}]}),
        ("img", "w_meet", "in"),
        ("img", "w_play", "in"),
        ("img", "w_tyr", "in", N("tyr", "god of war", 1)),
        ("img", "w_friends", "in_slow"),
        ("img", "w_grow", "in"),
        ("img", "w_huge", "out"),
        ("img", "w_prophecy", "in_slow"),
        ("img", "w_leyding", "in"),
        ("img", "w_break", "punch"),
        ("img", "w_dromi", "in"),
        ("img", "w_break2", "punch"),
        ("img", "w_smiles", "in_slow"),
    ]),
    ("08_ribbon", ("Teenager", "The Ribbon"), "TEENAGER · A BLACK LAKE", [
        ("img", "r_forge", "right"),
        ("img", "r_dwarves", "in"),
        ("img", "r_ribbon", "in_slow", KT("GLEIPNIR.")),
        ("img", "r_six1", "in_slow"),
        ("img", "r_six2", "in_slow"),
        ("img", "r_six2", "out"),
        ("img", "r_island", "left"),
        ("img", "r_suspect", "in"),
        ("img", "r_promise", "in_slow"),
        ("img", "r_nobody", "in"),
        ("img", "r_tyr", "in"),
        ("img", "r_bound", "in", {"pop": [L(4, "tighter")]}),
        ("img", "r_laugh", "in"),
        ("img", "r_tyrsad", "in_slow"),
        ("img", "r_river", "right"),
        ("img", "r_river", "in_slow2", KT("HOPE.")),
    ]),
    ("09_baldr", ("Grown up", "The Mistletoe"), "GROWN UP · ASGARD", [
        ("img", "l_older", "in"),
        ("img", "l_baldr", "in", N("baldr", "odin's son")),
        [("img", "l_dream", "in_slow"), ("img", "l_frigg", "in", N("frigg", "his mother"))],
        ("img", "l_mistletoe", "in_slow"),
        ("img", "l_game", "right"),
        ("img", "l_finds", "in"),
        ("img", "l_hod", "in", N("hod", "baldr's blind brother", 1)),
        ("img", "l_guide", "in"),
        ("img", "l_throw", "punch"),
        ("img", "l_fall", "in_slow"),
        ("img", "l_ride", "right"),
        ("img", "l_chance", "in"),
        ("img", "l_weep", "in_slow"),
        ("img", "l_thokk", "in", N("thokk", "a giantess")),
        ("img", "l_thokk", "in_slow2", KT("LET HEL KEEP WHAT SHE HAS.")),
        ("img", "l_reveal", "in"),
    ]),
    ("10_hunt", ("Grown up", "The Hunt"), "GROWN UP · THE MOUNTAINS", [
        ("img", "u_gods", "left"),
        ("img", "u_house", "in_slow"),
        ("img", "u_falls", "right"),
        ("img", "u_fire", "in"),
        ("img", "u_net", "in"),
        ("img", "u_dive", "right"),
        ("img", "u_ashes", "in"),
        ("img", "u_ashes", "in_slow2"),
        ("img", "u_grab", "punch"),
        ("img", "u_grab", "in_slow2"),
        ("img", "u_remember", "in"),
        ("img", "u_door", "punch"),
    ]),
    ("11_cave", ("Grown up", "The Cave"), "GROWN UP · UNDER THE MOUNTAIN", [
        ("img", "c_cave", "left"),
        ("img", "c_split", "in_slow"),
        ("img", "c_fork", "in"),
        ("img", "c_fork", "in_slow2", KT("YOU'RE THE WOLF. YOU'RE THE CHAIN.")),
        ("img", "c_one", "in_slow", {"pop": [L(5, "walks")]}),
        ("img", "c_bind", "in", {"pop": [L(6, "bind")]}),
        ("img", "c_iron", "punch"),
        ("img", "c_snake", "in", N("skadi", "a giantess", 1)),
        ("img", "c_sigyn", "in_slow"),
        ("img", "c_bowl", "in"),
        ("img", "c_empty", "right"),
        ("img", "c_quake", "shake", {"flash": True}),
        ("img", "c_world", "out"),
        ("img", "c_bowl", "in_slow2"),
    ]),
    ("12_hall", ("After", "Your Sister's Hall"), "AFTER · NIFLHEIM", [
        ("img", "n_dark", "in_slow"),
        ("img", "n_open", "in"),
        ("img", "n_mist", "right"),
        ("img", "n_approach", "in_slow"),
        ("img", "n_eyes", "punch"),
        ("img", "n_meet", "in", KT("YOUR SISTER.")),
        ("img", "x_queen", "in"),
        ("img", "n_table", "in_slow"),
        ("img", "n_table", "in_slow2"),
    ]),
    ("13_ragnarok", ("The end of the world", "Ragnarok"), "RAGNAROK · THE LAST BATTLE", [
        ("img", "g_shake", "shake"),
        [("img", "g_winter", "right"), ("img", "g_sun", "in")],
        ("img", "g_snap", "punch", {"flash": True}),
        ("img", "g_free", "in"),
        ("img", "g_ship", "right"),
        ("img", "g_ship", "in_slow2"),
        ("img", "g_you", "punch"),
        ("img", "g_serpent", "in"),
        ("img", "g_fenrir", "in"),
        ("img", "g_field", "left"),
        ("img", "g_odin", "in"),
        ("img", "g_thor", "in"),
        ("img", "g_nine", "in_slow"),
        ("img", "g_vidar", "in"),
        ("img", "g_heimdall", "in"),
        ("img", "g_fire", "out"),
    ]),
    ("14_ending", ("After everything", "A New World"), "AFTER · A NEW WORLD", [
        ("img", "z_new", "in_slow"),
        ("img", "z_stories", "in"),
        ("img", "z_movies", "in"),
        ("img", "z_recap", "in_slow"),
        ("img", "z_siblings", "in"),
        ("img", "s_march", "in", {"pop": [L(6, None, hl=["gods", "took", "every", "one", "them", "might"], hold=0, side="left")]}),
        ("img", "g_you", "in_slow2"),
        ("img", "z_question", "out"),
        ("end", "z_end", None),
    ]),
]

COLD = None   # the hook (00_intro) opens the film

# life inside the shots
PFX = {}
for k in "g_fire g_shake u_fire g_snap h_title".split(): PFX[k] = "embers"
for k in "x_hel x_niflheim x_souls x_hall x_queen h_hel n_dark n_mist n_approach n_eyes n_meet n_table c_split c_one".split(): PFX[k] = "blue"
for k in "o_think b_fly r_ribbon r_six1 r_six2 l_mistletoe g_free z_new z_end s_vision".split(): PFX[k] = "sparkle"
for k in "c_quake c_world c_iron".split(): PFX[k] = "hex"
FIRE = set()
SFX = {
    "h_wolf": [(.2, "rumble", -9)], "h_title": [(0, "braam", -7)], "h_you": [(0, "heartbeat", -9)],
    "b_shock": [(0, "braam", -9)], "s_vision": [(.2, "shimmer", -12)], "s_judge": [(.3, "heartbeat", -11)],
    "j_throw": [(.4, "whoosh", -8)], "j_grows": [(0, "rumble", -10)], "j_cut": [(.3, "clang", -12)], "j_eye": [(0, "braam", -9)],
    "x_niflheim": [(.3, "whoosh", -9)], "x_queen": [(.2, "shimmer", -13)],
    "o_haul": [(0, "rumble", -11)], "o_threat": [(0, "thud", -6)], "o_think": [(.3, "shimmer", -12)], "o_mare": [(0, "whoosh", -9)],
    "w_break": [(0, "boom", -8), (.05, "clang", -9)], "w_break2": [(0, "boom", -7), (.05, "clang", -8)],
    "r_forge": [(.1, "clang", -12), (.9, "clang", -13)], "r_ribbon": [(.3, "shimmer", -12)], "r_bound": [(.2, "heartbeat", -10)],
    "r_tyrsad": [(.2, "heartbeat", -12)],
    "l_throw": [(.3, "whoosh", -8)], "l_fall": [(.1, "thud", -7)], "l_reveal": [(.4, "braam", -10)],
    "u_dive": [(.2, "whoosh", -8)], "u_grab": [(0, "thud", -6)], "u_door": [(0, "boom", -8)],
    "c_iron": [(0, "clang", -7)], "c_snake": [(.3, "heartbeat", -11)], "c_quake": [(0, "rumble", -5), (.1, "boom", -9)],
    "c_world": [(0, "rumble", -8)], "n_eyes": [(.1, "shimmer", -12)],
    "g_shake": [(0, "rumble", -5)], "g_snap": [(0, "clang", -7), (.1, "boom", -10)], "g_free": [(0, "braam", -7)],
    "g_you": [(0, "braam", -8)], "g_serpent": [(0, "boom", -8)], "g_fenrir": [(0, "rumble", -7)], "g_odin": [(.2, "boom", -9)],
    "g_thor": [(.1, "boom", -7)], "g_nine": [(.2, "heartbeat", -10)], "g_vidar": [(.1, "boom", -9)], "g_heimdall": [(.1, "clang", -9)],
    "g_fire": [(0, "rumble", -6)],
}
# the score follows the story
MOOD = {"00": "mystery", "01": "warm", "02": "warm", "03": "mystery", "04": "dark", "05": "mystery", "06": "warm", "07": "rise",
        "08": "dark", "09": "mystery", "10": "rise", "11": "dark", "12": "elegy", "13": "epic", "14": "elegy"}
MOOD_TURN = ("07_wolf", 6, "dark")
BED = {}
for k in "x_niflheim x_souls x_hall n_dark n_open n_mist n_approach c_cave c_split c_bind c_sigyn c_bowl".split(): BED[k] = ("drone", -10)
for k in "z_new j_world j_grows r_island g_winter".split(): BED[k] = ("wind", -14)

# camera moves: (scale0, fx0, fy0) -> (scale1, fx1, fy1), focus as fractions of the frame
MOVES = {
    "in": ((1.0, .5, .5), (1.1, .5, .45)),
    "in_slow": ((1.02, .5, .5), (1.12, .5, .42)),
    "out": ((1.14, .5, .45), (1.0, .5, .5)),
    "left": ((1.1, .58, .5), (1.1, .42, .5)),
    "right": ((1.1, .42, .5), (1.1, .58, .5)),
    "push_right": ((1.04, .45, .5), (1.18, .62, .45)),
    "punch": ((1.0, .5, .45), (1.35, .5, .3)),
    "shake": ((1.05, .5, .5), (1.2, .5, .5)),
    "in_slow2": ((1.12, .5, .42), (1.2, .5, .38)),
    "desk": ((1.3, .66, .78), (1.6, .72, .86)),
}

# ---------- the map (equirectangular, viewBox of assets/img/world.svg) ----------
MW, MH = 2752.766, 1537.631
X = lambda lon: 7.6466 * (lon + 180) - 106
Y = lambda lat: 416 - 7.65 * (lat - 44)
PLACES = {"NY": (X(-74.0), Y(40.7)), "WUN": (X(19.5), Y(43.3)), "LAT": (X(23.0), Y(46.2))}
MAPS = {  # route, camera from -> to (zoom, cx, cy), the pin that lands, its label
    "wundagore": (("NY", "WUN"), (1.5, PLACES["NY"][0], PLACES["NY"][1]), (2.0, 1500, 470), "WUN", "MOUNT WUNDAGORE", "where she grew up"),
    "latveria": (("WUN", "LAT"), (3.0, PLACES["WUN"][0], PLACES["WUN"][1]), (3.4, PLACES["LAT"][0] - 10, PLACES["LAT"][1] + 10), "LAT", "LATVERIA", "doom's country"),
}


def esc(s):
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def timings(seg):
    f = VO / seg / "voiceover" / "timings.json"
    txt = (VO / seg / "script.md").read_text()
    nl = len(re.findall(r"^NARRATOR:", txt, re.M))
    if f.exists():
        t = json.load(open(f))
        lines = [ln for sh in t["shots"] for ln in sh["lines"]]
        if len(lines) == nl and f.stat().st_mtime >= (VO / seg / "script.md").stat().st_mtime:
            return t["seconds"], [(ln["start"], ln["end"], ln["text"]) for ln in lines], True
    # not voiced (or voiced from an older script): 2.6 words a second, the {pause} after each line
    out, t = [], 0.4
    for m in re.finditer(r"NARRATOR:\s*(.*?)(?:\{([0-9.]+)\})?\s*$", txt, re.M):
        d = len(m.group(1).split()) / 2.6
        out.append((t, t + d, m.group(1).strip())); t += d + float(m.group(2) or 0.6)
    return t + 0.4, out, False


def cam(z, cx, cy):  # a world-space point (cx, cy) at the centre of the frame, at zoom z
    return {"x": round(W / 2 - cx * z, 1), "y": round(H / 2 - cy * z, 1), "scale": z}


def img_cam(scale, fx, fy):  # the drawing is W x H; place focus (fx, fy) at the centre, clamped to cover
    x = W / 2 - fx * W * scale; y = H / 2 - fy * H * scale
    x = min(0, max(W - W * scale, x)); y = min(0, max(H - H * scale, y))
    return {"x": round(x, 1), "y": round(y, 1), "scale": scale}



# ---------- cutting inside a line: wide, then the faces, while the figures keep acting ----------
DW, DH = 2400, 1350   # drawing size
BOX = json.loads((HERE / "boxes.json").read_text()) if (HERE / "boxes.json").exists() else {}
CUTTABLE = {"in", "in_slow", "out", "left", "right", "push_right", "in_slow2"}
NOCUT = {"z_question", "c_split", "c_fork", "h_world", "j_world", "z_siblings"}   # split screens play as one framing


def _over(name, dur):
    o = life.ACT.get(name, {})
    return o(dur) if callable(o) else o


def faces(name, dur):
    """Characters in a drawing that can carry a close-up, the acted one first, then the biggest faces."""
    figs, boxes = FIGS.get(name, []), BOX.get(name, [])
    over, out, ci = _over(name, dur), [], -1
    for m, b in zip(figs, boxes):
        if m.get("kind") == "prop":
            continue
        ci += 1
        o = over.get(ci, {})
        if not b.get("head") or m.get("pose_name") in ("walk", "run") or any(k in o for k in ("fling", "dir", "speed")) or abs((o.get("drift") or (0, 0))[0]) > 80:
            continue
        hx, hy, hw, hh = b["head"]
        if b.get("eyeL") and b.get("eyeR"):
            cx = (b["eyeL"][0] + b["eyeL"][2] / 2 + b["eyeR"][0] + b["eyeR"][2] / 2) / 2
            cy = (b["eyeL"][1] + b["eyeR"][1]) / 2 + b["eyeL"][3] / 2
        else:
            cx, cy = hx + hw / 2, hy + hh * .5
        if hh < 60:   # too small and far to hold a close-up
            continue
        out.append({"i": ci, "cx": cx, "cy": cy, "hh": hh, "acted": "keys" in o or "faces" in o, "pos": b.get("pos"), "kind": m.get("kind")})
    out.sort(key=lambda f: (not f["acted"], -f["hh"]))
    return out


def cu(f, tight=1.0):
    sc = max(1.35, min(3.1, .42 * tight * DH / f["hh"]))
    return (sc, f["cx"] / DW, min(.9, (f["cy"] + .07 * DH / sc) / DH))


def med(f):
    x, y, w, h = f["pos"]
    sc = max(1.2, min(2.4, .95 * DH / (h * .62)))
    return (sc, (x + w / 2) / DW, min(.85, (y + h * .3) / DH))


def plan(name, move, dur, lead=None):
    """Camera segments (t, d, from, to) for one line; long lines cut between the wide and the faces."""
    a, b = MOVES[move]
    fs = faces(name, dur) if move in CUTTABLE and name not in NOCUT else []
    if lead is not None:
        fs.sort(key=lambda f: f["i"] != lead)
    if dur < 2.9 or not fs:
        return [(0, dur, a, b)]
    n = max(2, min(4, round(dur / 2.7)))
    seq = [("wide", None)]
    lead, other = fs[0], (fs[1] if len(fs) > 1 else None)
    seq += [("cu", lead), ("cu", other) if other else ("med", lead), ("wide2", None)][:n - 1]
    if n == 4 and not other:
        seq[-1] = ("cu2", lead)
    w = [1.25] + [1.0] * (n - 1)
    seg, t = [], 0.0
    for (kind, f), k in zip(seq, w):
        d = dur * k / sum(w)
        if kind == "wide":
            A, B = a, (a[0] + (b[0] - a[0]) * .5, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2)
        elif kind == "wide2":
            A, B = (b[0] * 1.06, b[1], b[2]), b
        elif kind in ("cu", "cu2"):
            A = cu(f, 1.0 if kind == "cu" else 1.25); B = (A[0] * 1.06, A[1], A[2] - .006)
        else:
            A = med(f); B = (A[0] * 1.05, A[1], A[2])
        seg.append((round(t, 3), round(d, 3), A, B)); t += d
    return seg


class Scene:
    def __init__(self, sid):
        self.sid, self.html, self.js, self.n = sid, [], [], 0

    def uid(self, k):
        self.n += 1
        return f"{self.sid}-{k}{self.n}"

    def clip(self, inner, t0, dur, z=1, extra="", cls=""):
        cid = self.uid("c")
        self.html.append(f'<div id="{cid}" class="clip full {cls}" data-start="{t0:.3f}" data-duration="{dur:.3f}" data-track-index="{z}" style="z-index:{z}" {extra}>{inner}</div>')
        return cid

    # a drawing in two layers (background + characters) with a camera move and parallax
    def img(self, name, move, t0, dur, opts):
        wid, fid, kid = self.uid("w"), self.uid("fg"), self.uid("k")
        segs = plan(name, move, dur, opts.get("lead")) if not opts.get("nocut") else [(0, dur) + MOVES[move]]
        self.cuts = getattr(self, "cuts", 0) + len(segs) - 1
        note_html, note_js = self.note(name, opts, t0, dur, segs) if opts.get("note") else ("", [])
        inner = (f'<div id="{wid}" class="cam"><div id="{kid}" class="full">'
                 f'<img src="assets/img/{name}_bg.svg" alt="" class="plate"/>'
                 f'<div id="{fid}" class="full fgw">{inline_fg(name, kid)}{note_html}</div></div></div>')
        self.clip(inner, t0, dur, 1)
        self.js += life.animate(FIGS.get(name, []), kid + "-", t0, dur, name, f"{self.sid}{t0:.2f}")
        ease = "none" if move == "shake" else "power1.inOut"
        for k, (ts, d, a, b) in enumerate(segs):
            A, B = img_cam(*a), img_cam(*b)
            ez = ease if len(segs) == 1 else "sine.out" if k == 0 else "none"
            ir = "" if k == 0 else ", immediateRender: false"
            self.js.append(f'tl.fromTo("#{wid}", {json.dumps(A)}, {{...{json.dumps(B)}, duration: {d:.3f}, ease: "{ez}"{ir}}}, {t0 + ts:.3f});')
            # the characters move a little more than the world behind them
            sc = 1 + 0.45 * (B["scale"] / A["scale"] - 1) + (0.015 if k == 0 else .006)
            dx = 0.3 * (B["x"] - A["x"]) / ((A["scale"] + B["scale"]) / 2)
            self.js.append(f'tl.fromTo("#{fid}", {{x: 0, scale: 1}}, {{x: {dx:.1f}, scale: {sc:.4f}, duration: {d:.3f}, ease: "{ez}", transformOrigin: "50% 96%"{ir}}}, {t0 + ts:.3f});')
        self.segs = [(t0 + ts, d, a) for ts, d, a, b in segs]
        self.js += note_js
        if move == "shake":  # the explosion: a short seeded shake
            r = random.Random(7); k = 0.0
            while k < min(dur, 1.6):
                amp = 26 * (1 - k / 1.6)
                self.js.append(f'tl.set("#{kid}", {{x: {r.uniform(-amp, amp):.1f}, y: {r.uniform(-amp, amp):.1f}}}, {t0 + k:.3f});'); k += 1 / 15
            self.js.append(f'tl.set("#{kid}", {{x: 0, y: 0}}, {t0 + k:.3f});')
        if name in PFX:
            self.particles(PFX[name], t0, dur, zlib.crc32(name.encode()) % 1000)
        if name in FIRE:
            self.flicker(t0, dur, zlib.crc32(name.encode()) % 1000)
        if opts.get("fade"):
            fid2 = self.uid("f")
            self.clip(f'<div id="{fid2}" class="full black"></div>', t0, opts["fade"] + .05, 3)
            self.js.append(f'tl.fromTo("#{fid2}", {{opacity: 1}}, {{opacity: 0, duration: {opts["fade"]}, ease: "power2.out"}}, {t0:.3f});')
        if opts.get("flash"):
            fid2 = self.uid("f")
            self.clip(f'<div id="{fid2}" class="full white"></div>', t0, 0.75, 3)
            self.js.append(f'tl.fromTo("#{fid2}", {{opacity: 1}}, {{opacity: 0, duration: 0.7, ease: "power2.in"}}, {t0:.3f});')
        if opts.get("name"):
            nm, _, sub = opts["name"].partition(" · ")
            lid = self.uid("n")
            sub_html = f'<span class="nsub">{esc(sub)}</span>' if sub else ""
            nd = min(dur - .5, 3.6)
            self.clip(f'<div id="{lid}" class="name {opts.get("side", "left")}"><span class="nmain">{esc(nm)}</span>{sub_html}</div>', t0 + .5, nd, 4)
            self.js.append(f'tl.fromTo("#{lid}", {{opacity: 0, filter: "blur(8px)"}}, {{opacity: 1, filter: "blur(0px)", duration: 0.2, ease: "power4.out"}}, {t0 + .5:.3f});')
            self.js.append(f'tl.to("#{lid}", {{opacity: 0, filter: "blur(6px)", duration: 0.18, ease: "power2.in"}}, {t0 + .5 + nd - .25:.3f});')

    def note(self, name, opts, t0, dur, segs):
        """A handwritten label with a drawn-on arrow to a character's head, riding with the characters (wide framing only)."""
        boxes = BOX.get(name) or []
        who = opts.get("who", 0)
        if who >= len(boxes):
            return "", []
        bx = boxes[who]
        k = .8   # drawing -> plate
        if bx.get("head"):
            hx, hy, hw, hh = bx["head"]
        else:   # a prop (Mephisto): aim at the top of the figure, where the face is
            px, py, pw, ph = bx["pos"]; hx, hy, hw, hh = px + pw * .3, max(py, 0) + 120, pw * .4, 200
        tx, ty = (hx + hw / 2) * k, (hy - 14) * k
        main, sub = opts["note"]
        lw, lh = max(len(main) * 33, len(sub) * 19) + 40, 110 if sub else 80
        others = [[v * k for v in o["pos"]] for j, o in enumerate(boxes) if j != who and o.get("pos")]
        def cost(c):   # overlap with the other characters' heads, and with the frame edge
            x0, y0 = c[0] - lw / 2, c[1] - lh / 2
            ov = sum(max(0, min(x0 + lw, ox + ow) - max(x0, ox)) * max(0, min(y0 + lh, oy + oh) - max(y0, oy)) for ox, oy, ow, oh in others)
            edge = max(0, 120 - x0) + max(0, x0 + lw - 1800) + max(0, 100 - y0) * 3
            return ov + edge * 400 + (0 if (c[0] < tx) == (tx > 960) else 300)
        pu = 1 + .35 * opts.get("_push", 0)
        cands = [(tx - 330 * pu, ty - 210), (tx + 330 * pu, ty - 210), (tx - 300 * pu, ty - 120), (tx + 300 * pu, ty - 120),
                 (tx - 380 * pu, ty + 40), (tx + 380 * pu, ty + 40)]
        lx, ly = min(cands, key=cost)
        ly = max(110, ly); lx = max(lw / 2 + 60, min(1860 - lw / 2, lx))
        left = lx < tx
        nid, aid = self.uid("nt"), self.uid("na")
        # the arrow: from the label's edge to just above the head, bowed
        hb = (hx * k - 18, hy * k - 18, hw * k + 36, hh * k * .7 + 18)   # the head, a little margin
        sx, sy = lx + (lw / 2 - 2 if left else -(lw / 2 - 2)), ly + 6
        if abs(sx - (hb[0] + hb[2] / 2)) < lw / 2 - 30:   # label straight above: start from its bottom
            sx, sy = lx, ly + lh / 2
        ex, ey = max(hb[0], min(hb[0] + hb[2], sx)), max(hb[1], min(hb[1] + hb[3], sy))
        dist = math.hypot(ex - sx, ey - sy)
        if dist < 90:   # too close for an arrow to read: push the label out
            return self.note(name, {**opts, "_push": opts.get("_push", 0) + 1}, t0, dur, segs) if opts.get("_push", 0) < 3 else ("", [])
        nx, ny = -(ey - sy) / dist, (ex - sx) / dist
        bow = .28 * dist * (1 if (nx * 0 + ny) < 0 else -1)
        cx, cy = (sx + ex) / 2 + nx * bow, (sy + ey) / 2 + ny * bow
        ang = math.atan2(ey - cy, ex - cx)
        h1 = (ex - 30 * math.cos(ang - .5), ey - 30 * math.sin(ang - .5))
        h2 = (ex - 30 * math.cos(ang + .5), ey - 30 * math.sin(ang + .5))
        sub_html = f'<span class="nts">{esc(sub)}</span>' if sub else ""
        html = (f'<svg class="plate ntsvg" viewBox="0 0 1920 1080"><g id="{aid}" fill="none" stroke-linecap="round" stroke-linejoin="round">'
                f'<path d="M{sx:.0f},{sy:.0f} Q{cx:.0f},{cy:.0f} {ex:.0f},{ey:.0f} M{h1[0]:.0f},{h1[1]:.0f} L{ex:.0f},{ey:.0f} L{h2[0]:.0f},{h2[1]:.0f}" '
                f'pathLength="100" stroke="#111" stroke-width="13" stroke-dasharray="100 120" stroke-dashoffset="110"/>'
                f'<path d="M{sx:.0f},{sy:.0f} Q{cx:.0f},{cy:.0f} {ex:.0f},{ey:.0f} M{h1[0]:.0f},{h1[1]:.0f} L{ex:.0f},{ey:.0f} L{h2[0]:.0f},{h2[1]:.0f}" '
                f'pathLength="100" stroke="#fff" stroke-width="6" stroke-dasharray="100 120" stroke-dashoffset="110"/></g></svg>'
                f'<div id="{nid}" class="note" style="left:{lx:.0f}px;top:{ly:.0f}px"><span class="ntm">{esc(main)}</span>{sub_html}</div>')
        d0 = segs[0][1] if len(segs) > 1 else min(dur, 4.2)
        a, b_ = t0 + .3, t0 + d0 - .06
        if b_ - a < .8:
            return "", []
        js = [f'tl.fromTo("#{nid}", {{opacity: 0, scale: .6, rotation: -6}}, {{opacity: 1, scale: 1, rotation: -2, duration: .32, ease: "back.out(2.4)"}}, {a:.3f});',
              f'tl.fromTo("#{aid} path", {{attr: {{"stroke-dashoffset": 110}}}}, {{attr: {{"stroke-dashoffset": 0}}, duration: .38, ease: "power2.out"}}, {a + .12:.3f});',
              f'tl.set("#{nid}, #{aid}", {{opacity: 0}}, {b_:.3f});']
        self.notes = getattr(self, "notes", []) + [a]
        return html, js

    def pop(self, spec, at, line_end, shot_end, toks):
        """Overlays timed to the narration: at = when (scene time), toks = the line's words [(token, s, e)] in scene time."""
        k = spec["k"]
        ev = []   # sound events relative to the scene
        if k == "ledger":
            n, hl = spec["n"], spec.get("hl") or []
            t0 = toks[0][1] - .15 if toks else at
            end = max(line_end + spec.get("hold", 1.2), at + 2.2)
            lid = self.uid("lg")
            items = []
            for i in range(n):
                iid = self.uid("li")
                items.append(f'<li id="{iid}"><span class="lnum">{i + 1}.</span> <span class="ltx">{esc(LOST[i])}</span></li>')
                if i == n - 1 and not hl:
                    self.js.append(f'tl.fromTo("#{iid} .ltx", {{clipPath: "inset(0% 100% 0% 0%)"}}, {{clipPath: "inset(0% 0% 0% 0%)", duration: .55, ease: "power1.inOut"}}, {at:.3f});')
                    self.js.append(f'tl.fromTo("#{iid} .lnum", {{opacity: 0}}, {{opacity: 1, duration: .1}}, {at - .1:.3f});')
                    ev.append((at, "scribble", -13))
            for w, i in zip(hl, range(n)):
                ta = self.word_t(toks, w, None)
                if ta is None: continue
                self.js.append(f'tl.fromTo("#{lid} li:nth-child({i + 1})", {{color: "#1b1410", scale: 1}}, {{color: "#c8102e", scale: 1.12, duration: .16, ease: "power2.out", transformOrigin: "0% 50%"}}, {ta:.3f});')
                self.js.append(f'tl.to("#{lid} li:nth-child({i + 1})", {{scale: 1, duration: .3, ease: "power2.inOut", transformOrigin: "0% 50%"}}, {ta + .2:.3f});')
                ev.append((ta, "pop", -20))
            self.clip(f'<div id="{lid}" class="ledger{" lft" if spec.get("side") == "left" else ""}"><div class="lh">{LEDGER_TITLE}</div><ol>{"".join(items)}</ol></div>', t0, end - t0, 6)
            sx_ = -860 if spec.get("side") == "left" else 860
            self.js.append(f'tl.fromTo("#{lid}", {{x: {sx_}, rotation: 8}}, {{x: 0, rotation: 2.5, duration: .45, ease: "back.out(1.4)"}}, {t0:.3f});')
            self.js.append(f'tl.to("#{lid}", {{x: {sx_}, rotation: 8, duration: .3, ease: "power2.in"}}, {end - .32:.3f});')
            ev.append((t0, "whoosh", -20))
        elif k == "stamp":
            sid = self.uid("st")
            self.clip(f'<div id="{sid}" class="stamp">{esc(spec["text"])}</div>', at, shot_end - at, 6)
            self.js.append(f'tl.fromTo("#{sid}", {{opacity: 0, scale: 2.6, rotation: -4}}, {{opacity: .93, scale: 1, rotation: -11, duration: .2, ease: "power4.in"}}, {at:.3f});')
            ev.append((at + .18, "thud", -3))
        elif k == "score":
            sid, nid = self.uid("sc"), self.uid("sn")
            end = min(shot_end, at + 4.5)
            self.clip(f'<div id="{sid}" class="score"><div class="srow"><span>FANTASTIC FOUR</span><b id="{nid}">0</b></div>'
                      f'<div class="srow doom"><span>DOOM</span><b>0</b></div></div>', at, end - at, 6)
            self.js.append(f'tl.fromTo("#{sid}", {{opacity: 0, scale: .5, rotation: 8}}, {{opacity: 1, scale: 1, rotation: 3, duration: .35, ease: "back.out(2)"}}, {at:.3f});')
            self.js.append(f'tl.fromTo("#{nid}", {{innerText: 0}}, {{innerText: 37, duration: 1.8, ease: "power1.in", snap: {{innerText: 1}}}}, {at + .4:.3f});')
            self.js.append(f'tl.to("#{sid}", {{opacity: 0, scale: .8, duration: .2, ease: "power2.in"}}, {end - .22:.3f});')
            ev.append((at, "pop", -9))
        elif k == "ticket":
            tid = self.uid("tk")
            end = min(shot_end + 2.5, at + 4.6)
            self.clip(f'<div id="{tid}" class="ticket"><div class="tk1">QUICK QUESTION</div><div class="tk2">who should be your dad next?</div>'
                      f'<div class="tk3">tell me in the comments &#8595;</div></div>', at, end - at, 6)
            self.js.append(f'tl.fromTo("#{tid}", {{opacity: 0, y: 160, rotation: -9}}, {{opacity: 1, y: 0, rotation: -3, duration: .45, ease: "back.out(1.6)"}}, {at:.3f});')
            self.js.append(f'tl.to("#{tid}", {{opacity: 0, y: 160, duration: .3, ease: "power2.in"}}, {end - .32:.3f});')
            ev.append((at, "pop", -10))
        elif k == "rew":
            rid = self.uid("rw")
            d = 1.25
            bands = "".join(f'<i class="band" style="top:{-80 - 260 * j}px"></i>' for j in range(4))
            self.clip(f'<div id="{rid}" class="rew"><div class="rewtx">&#9664;&#9664; REW</div>{bands}</div>', at, d, 7)
            self.js.append(f'tl.fromTo("#{rid} .band", {{y: 0}}, {{y: 1500, duration: {d:.2f}, ease: "none"}}, {at:.3f});')
            self.js.append(f'tl.fromTo("#{rid} .rewtx", {{opacity: 1}}, {{opacity: .25, duration: .16, repeat: 6, yoyo: true, ease: "steps(1)"}}, {at:.3f});')
            self.js.append(f'tl.to("#{rid}", {{opacity: 0, duration: .15}}, {at + d - .15:.3f});')
            ev.append((at - .05, "rew", -8))
        elif k == "kinetic":
            words = spec["text"].split()
            times, j = [], 0
            for w in words:
                tw = None
                while j < len(toks):
                    if normw(toks[j][0]) == normw(w):
                        tw = toks[j][1]; j += 1; break
                    j += 1
                times.append(tw)
            known = [x for x in times if x is not None]
            base = known[0] if known else at
            for i in range(len(times)):
                if times[i] is None:
                    times[i] = (times[i - 1] + .25) if i else base
            kid = self.uid("kt")
            end = min(shot_end, max(line_end + .5, times[-1] + 1.0))
            big = ("kin sm" if len(spec["text"]) > 16 else "kin") + (" top" if spec.get("top") else "")
            spans = []
            for i, w in enumerate(words):
                spans.append(f'<span class="kw{" kl" if i == len(words) - 1 else ""}">{esc(w)}</span>')
            self.clip(f'<div id="{kid}" class="{big}">{" ".join(spans)}</div>', times[0] - .05, end - times[0] + .05, 6)
            for i, tw in enumerate(times):
                self.js.append(f'tl.fromTo("#{kid} .kw:nth-child({i + 1})", {{opacity: 0, scale: 1.6, y: -16}}, {{opacity: 1, scale: 1, y: 0, duration: .18, ease: "power4.out"}}, {tw - .04:.3f});')
            self.js.append(f'tl.to("#{kid}", {{opacity: 0, duration: .2}}, {end - .2:.3f});')
            ev.append((times[-1], "thud", -14))
        return ev

    @staticmethod
    def word_t(toks, w, default):
        for tok, s_, e_ in toks:
            if normw(tok).startswith(normw(w)):
                return s_
        return default

    def particles(self, kind, t0, dur, seed):
        r = random.Random(seed * 31 + int(t0 * 10))
        pid = self.uid("pt")
        dots, tw = [], []
        if kind == "snow":
            n = int(46 * (1 + 170 * dur / 1180))
            for i in range(n):
                sp, sz = r.uniform(110, 230), r.uniform(5, 13)
                y0 = r.uniform(-sp * dur - 20, 1080); x0 = r.uniform(-60, 1980)
                dots.append(f'<i class="pt snow" style="width:{sz:.0f}px;height:{sz:.0f}px;opacity:{r.uniform(.45, .95):.2f}"></i>')
                tw.append((i, {"x": round(x0), "y": round(y0)}, {"x": round(x0 + r.uniform(-90, 60)), "y": round(y0 + sp * dur)}))
        elif kind == "embers":
            n = int(26 * (1 + 120 * dur / 1180))
            for i in range(n):
                sp, sz = r.uniform(70, 150), r.uniform(4, 9)
                y0 = r.uniform(1100, 1100 + sp * dur); x0 = r.uniform(0, 1920)
                dots.append(f'<i class="pt ember" style="width:{sz:.0f}px;height:{sz:.0f}px"></i>')
                tw.append((i, {"x": round(x0), "y": round(y0), "opacity": .95}, {"x": round(x0 + r.uniform(-120, 120)), "y": round(y0 - sp * dur), "opacity": .15}))
        else:  # sparkle: points of light that drift up and twinkle
            for i in range(28):
                x0, y0, sz = r.uniform(80, 1840), r.uniform(80, 1000), r.uniform(4, 9)
                dots.append(f'<i class="pt spark{ {"hex": " hx", "blue": " bl"}.get(kind, "")}" style="width:{sz:.0f}px;height:{sz:.0f}px"></i>')
                tw.append((i, {"x": round(x0), "y": round(y0)}, {"x": round(x0 + r.uniform(-30, 30)), "y": round(y0 - r.uniform(30, 90))}))
                per = r.uniform(.5, 1.1); reps = max(1, int(dur / per) - 1)
                self.js.append(f'tl.fromTo("#{pid} i:nth-child({i + 1})", {{opacity: 0}}, {{opacity: 1, duration: {per / 2:.2f}, repeat: {reps}, yoyo: true, ease: "sine.inOut"}}, {t0 + r.uniform(0, .6):.3f});')
        self.clip(f'<div id="{pid}" class="full ptl">{"".join(dots)}</div>', t0, dur, 2)
        for i, f, to in tw:
            self.js.append(f'tl.fromTo("#{pid} i:nth-child({i + 1})", {json.dumps(f)}, {{...{json.dumps(to)}, duration: {dur:.3f}, ease: "none"}}, {t0:.3f});')

    def flicker(self, t0, dur, seed):
        r = random.Random(seed)
        fid = self.uid("fl")
        self.clip(f'<div id="{fid}" class="full flick"></div>', t0, dur, 2)
        k, v = 0.0, .6
        while k < dur:
            v = min(1, max(.25, v + r.uniform(-.3, .3)))
            self.js.append(f'tl.set("#{fid}", {{opacity: {v:.2f}}}, {t0 + k:.3f});'); k += r.uniform(.07, .14)

    def map(self, key, t0, dur):
        route, c0, c1, pin, label, sub = MAPS[key]
        wid, rid, pid, lid = self.uid("mw"), self.uid("r"), self.uid("p"), self.uid("ml")
        ov = []
        if route:
            (ax, ay), (bx, by) = PLACES[route[0]], PLACES[route[1]]
            mx, my = (ax + bx) / 2, min(ay, by) - abs(bx - ax) * .18
            ov.append(f'<path id="{rid}" d="M{ax:.1f},{ay:.1f} Q{mx:.1f},{my:.1f} {bx:.1f},{by:.1f}" pathLength="100" fill="none" stroke="#c8102e" stroke-width="5" stroke-linecap="round" stroke-dasharray="100 120" stroke-dashoffset="110"/>')
            ov.append(f'<circle cx="{ax:.1f}" cy="{ay:.1f}" r="6" fill="#c8102e"/>')
        px, py = PLACES[pin]
        ov.append(f'<g id="{pid}" transform="translate({px:.1f},{py:.1f})"><g class="pinb"><circle r="15" fill="#c8102e" stroke="#1b1410" stroke-width="3"/><circle r="5" fill="#f4e9d3"/></g></g>')
        world = f'<div id="{wid}" class="world"><img src="assets/img/world.svg" alt="" class="mapimg"/><svg class="mapov" viewBox="0 0 {MW} {MH}">{"".join(ov)}</svg></div>'
        lab = f'<div id="{lid}" class="maplabel"><span class="mmain">{esc(label)}</span><span class="msub">{esc(sub)}</span></div>'
        self.clip(world, t0, dur, 1, cls="sea")
        move = min(2.2, dur * .42)
        self.js.append(f'tl.fromTo("#{wid}", {json.dumps(cam(*c0))}, {{...{json.dumps(cam(*c1))}, duration: {move:.2f}, ease: "power2.inOut"}}, {t0:.3f});')
        rest = dur - move
        if rest > .3:
            self.js.append(f'tl.to("#{wid}", {{...{json.dumps(cam(c1[0] * 1.06, c1[1], c1[2]))}, duration: {rest:.2f}, ease: "none"}}, {t0 + move:.3f});')
        land = t0 + move * (.95 if route else .9)
        if route:
            self.js.append(f'tl.fromTo("#{rid}", {{attr: {{"stroke-dashoffset": 110}}}}, {{attr: {{"stroke-dashoffset": 0}}, duration: {move * .9:.2f}, ease: "power1.inOut"}}, {t0 + move * .08:.3f});')
        self.js.append(f'tl.fromTo("#{pid} .pinb", {{scale: 0}}, {{scale: 1, duration: 0.45, ease: "back.out(2.2)", transformOrigin: "50% 50%"}}, {land:.3f});')
        self.clip(lab, land, t0 + dur - land, 4)
        self.js.append(f'tl.fromTo("#{lid}", {{opacity: 0, filter: "blur(8px)"}}, {{opacity: 1, filter: "blur(0px)", duration: 0.22, ease: "power4.out"}}, {land:.3f});')

    def card(self, top, big, t0, dur):
        cid, a, b = self.uid("cd"), self.uid("ct"), self.uid("cb")
        self.clip(f'<div id="{cid}" class="card"><div id="{a}" class="ctop">{esc(top)}</div><div id="{b}" class="cbig" style="font-size:{min(120, int(1450 / (.68 * len(big))))}px">{esc(big)}</div></div>', t0, dur, 5)
        self.js.append(f'tl.fromTo("#{a}", {{opacity: 0, filter: "blur(8px)"}}, {{opacity: 1, filter: "blur(0px)", duration: 0.2, ease: "power4.out"}}, {t0 + .15:.3f});')
        self.js.append(f'tl.fromTo("#{b}", {{opacity: 0, filter: "blur(10px)", scale: 1.12}}, {{opacity: 1, filter: "blur(0px)", scale: 1, duration: 0.5, ease: "expo.out"}}, {t0 + .3:.3f});')
        self.js.append(f'tl.to("#{cid}", {{opacity: 0, duration: 0.22, ease: "power2.in"}}, {t0 + dur - .25:.3f});')

    def overlay_text(self, text, t0, dur, cls="bigtext"):
        tid = self.uid("tx")
        self.clip(f'<div id="{tid}" class="{cls}">{text}</div>', t0, dur, 4)
        self.js.append(f'tl.fromTo("#{tid}", {{opacity: 0, filter: "blur(10px)", scale: 1.08}}, {{opacity: 1, filter: "blur(0px)", scale: 1, duration: 0.45, ease: "expo.out"}}, {t0:.3f});')

    def tag(self, text, t0, dur):
        gid = self.uid("tg")
        self.clip(f'<div id="{gid}" class="tag">{esc(text)}</div>', t0, dur, 6)
        self.js.append(f'tl.fromTo("#{gid}", {{opacity: 0, x: -24}}, {{opacity: 1, x: 0, duration: 0.4, ease: "expo.out"}}, {t0 + .2:.3f});')

    def write(self, dur):
        return f"""<template>
  <style>
    #root {{ position: absolute; inset: 0; overflow: hidden; background: #0d0b0a; }}
  </style>
  <div id="root" data-composition-id="{self.sid}" data-width="{W}" data-height="{H}" data-duration="{dur:.3f}">
    {chr(10).join('    ' + h for h in self.html)}
  </div>
  <script>
    const tl = gsap.timeline({{ paused: true }});
    {chr(10).join('    ' + j for j in self.js)}
    window.__timelines["{self.sid}"] = tl;
  </script>
</template>
"""


# ---------- captions: script words, whisper times ----------
def normw(w):
    return re.sub(r"[^a-z0-9]", "", w.lower())


def align(lines, words):
    """lines: [(start, end, text)] ; words: [[w, s, e]] -> per line [(token, s, e)]"""
    out = []
    for ls, le, text in lines:
        toks = text.replace("…", "… ").split()
        cand = [w for w in words if ls - .35 <= (w[1] + w[2]) / 2 <= le + .35]
        times = [None] * len(toks)
        sm = difflib.SequenceMatcher(None, [normw(t) for t in toks], [normw(w[0]) for w in cand], autojunk=False)
        for blk in sm.get_matching_blocks():
            for k in range(blk.size):
                times[blk.a + k] = (cand[blk.b + k][1], cand[blk.b + k][2])
        # fill the gaps proportionally to word length between known anchors
        i = 0
        while i < len(toks):
            if times[i] is None:
                j = i
                while j < len(toks) and times[j] is None:
                    j += 1
                a = times[i - 1][1] if i > 0 else ls
                b = times[j][0] if j < len(toks) else le
                if b < a: b = a
                ln = [len(toks[k]) + 1 for k in range(i, j)]; tot = sum(ln); c = a
                for k in range(i, j):
                    d = (b - a) * ln[k - i] / tot
                    times[k] = (c, c + d); c += d
                i = j
            else:
                i += 1
        out.append([(toks[k], max(ls - .1, times[k][0]), times[k][1]) for k in range(len(toks))])
    return out


def chunks(tw, maxw=5):
    """split at punctuation into phrases, then cut long phrases into even pieces; tiny phrases join a neighbour"""
    phrases, cur = [], []
    for t in tw:
        cur.append(t)
        if t[0][-1] in ".,?!…:;":
            phrases.append(cur); cur = []
    if cur: phrases.append(cur)
    out = []
    for ph in phrases:
        k = -(-len(ph) // maxw)
        base, extra = divmod(len(ph), k)
        i = 0
        for j in range(k):
            n = base + (1 if j < extra else 0)
            out.append(ph[i:i + n]); i += n
    merged = []
    for c in out:
        if merged and (len(c) == 1 or len(merged[-1]) == 1) and len(merged[-1]) + len(c) <= maxw:
            merged[-1] = merged[-1] + c
        else:
            merged.append(c)
    return merged


class Captions(Scene):
    def write(self, dur):
        return super().write(dur).replace("background: #0d0b0a;", "background: transparent;", 1)

    def add(self, words_abs, hide):
        """words_abs: per line [(token, abs_s, abs_e)]"""
        for li, line in enumerate(words_abs):
            cs = chunks(line)
            for ci, ch in enumerate(cs):
                t0 = ch[0][1]
                t1 = cs[ci + 1][0][1] if ci + 1 < len(cs) else ch[-1][2] + .3
                if any(a < (t0 + t1) / 2 < b for a, b in hide):
                    continue
                spans, ids = [], []
                for (tok, s, e) in ch:
                    sid = self.uid("w"); ids.append((sid, s))
                    spans.append(f'<span id="{sid}" class="cw">{esc(tok.upper())}</span>')
                gid = self.uid("cg")
                self.clip(f'<div id="{gid}" class="cap">{" ".join(spans)}</div>', t0, t1 - t0, 1)
                self.js.append(f'tl.fromTo("#{gid}", {{opacity: 0, scale: .9, y: 14}}, {{opacity: 1, scale: 1, y: 0, duration: 0.12, ease: "back.out(2)"}}, {t0:.3f});')
                for k, (sid, s) in enumerate(ids):
                    self.js.append(f'tl.set("#{sid}", {{color: "#ffd84a"}}, {max(s, t0):.3f});')
                    if k + 1 < len(ids):
                        self.js.append(f'tl.set("#{sid}", {{color: "#ffffff"}}, {max(ids[k + 1][1], t0) - .001:.3f});')


def split_svg(name, src, dst):
    s = (src / f"{name}.svg").read_text()
    head = s[: s.index(">") + 1]
    if FG in s:
        bg, fg = s.split(FG, 1)
        (dst / f"{name}_bg.svg").write_text(bg + "</svg>")
        (dst / f"{name}_fg.svg").write_text(head + fg)
    else:
        (dst / f"{name}_bg.svg").write_text(s)
        (dst / f"{name}_fg.svg").write_text(head + "</svg>")


def build():
    comp = HERE / "compositions"; comp.mkdir(exist_ok=True)
    img = HERE / "assets" / "img"; img.mkdir(parents=True, exist_ok=True)
    aud = HERE / "assets" / "audio"; aud.mkdir(parents=True, exist_ok=True)
    full = HERE / ".drawings"; full.mkdir(exist_ok=True)
    subprocess.run([sys.executable, str(DOOM / "art" / "scenes.py"), str(full)], check=True, cwd=DOOM / "art")
    used = set()
    for _, _, _, shots in SEGS:
        for sh in shots:
            for p in (sh if isinstance(sh, list) else [sh]):
                if p[0] != "map": used.add(p[1])
    if COLD: used |= {c[1] for c in COLD[2]}
    for n in used:
        split_svg(n, full, img)
        FGSVG[n] = (img / f"{n}_fg.svg").read_text()
        FIGS[n] = json.loads((full / f"{n}.json").read_text())
    hosts, audios, t, all_voiced, srt, chapters = [], [], 0.0, True, [], []
    sfx, cap_words, hide, moods = [], [], [], []

    def shot_sfx(name, move, at, dur):
        for off, kind, gain in SFX.get((name, move), SFX.get(name, [])):
            if off < dur: sfx.append([at + off, kind, 0, gain])
        bed = BED.get(PFX.get(name)) or BED.get(name)
        if bed and dur > 1: sfx.append([at, bed[0], dur, bed[1]])

    # ----- cold open: flash-forward -----
    cseg, cline, cshots = COLD or (None, None, None)
    secs, lines, voiced = timings(cseg) if COLD else (0, [], False)
    wf = VO / str(cseg) / "voiceover" / "words.json"
    if COLD and voiced and wf.exists():
        ls, le, text = lines[cline]
        a0, a1 = max(0, ls - .12), le + .25
        tw = align([lines[cline]], json.loads(wf.read_text()))[0]
        dur = (a1 - a0) + 0.9
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-ss", f"{a0:.3f}", "-t", f"{a1 - a0:.3f}", "-i", str(VO / cseg / "voiceover" / "voiceover.wav"),
                        "-af", VOFX + ",afade=t=out:st=%.3f:d=0.15" % (a1 - a0 - .15), "-ar", "48000", str(aud / "cold.wav")], check=True)
        sc = Scene("cold")
        cuts = [0.0] + [tw[i][1] - a0 - .05 for i, _, _ in cshots[1:]] + [dur]
        for k, (_, name, move) in enumerate(cshots):
            sc.img(name, move, cuts[k], cuts[k + 1] - cuts[k], {})
            sfx.append([cuts[k], "whoosh" if k else "braam", 0, -9 if k else -3])
        sc.clip('<div class="full black"></div>', dur - .25, .25, 5)
        (comp / "cold.html").write_text(sc.write(dur))
        hosts.append(f'<div id="cold" data-composition-id="cold" data-composition-src="compositions/cold.html" data-start="0" data-duration="{dur:.3f}" data-track-index="1" data-track-kind="graphics" data-width="{W}" data-height="{H}"></div>')
        audios.append(f'<audio id="vo-cold" class="clip" src="assets/audio/cold.wav" data-start="0" data-duration="{a1 - a0:.3f}" data-track-index="2" data-volume="1"></audio>')
        cap_words.append([(tok, s - a0, e - a0) for tok, s, e in tw])
        moods.append((0.0, "epic"))
        srt.append((ls - a0, le - a0, text))
        t = dur
    chapters.append((0.0, "Intro"))

    for si, (seg, card, tagtxt, shots) in enumerate(SEGS):
        secs, lines, voiced = timings(seg)
        all_voiced &= voiced
        sid = seg.split("_", 1)[1]
        sc = Scene(sid)
        lead = max(CARD, 1.1 + .3 * len(card[1].split())) if card else 0.0
        dur = lead + secs + TAILX.get(seg, TAIL)
        assert len(lines) == len(shots), (seg, len(lines), len(shots))
        if card:
            sc.card(card[0], card[1], 0, lead)
            chapters.append((t, f"{card[1]} ({card[0]})"))
            sfx.append([t, "whoosh", 0, -11])
        elif si:
            chapters.append((t, "Ending"))
        moods.append((t, MOOD[seg[:2]]))
        if seg == MOOD_TURN[0]:
            moods.append((t + lead + lines[MOOD_TURN[1]][0] - 1.0, MOOD_TURN[2]))
        bounds = [lead]
        for i in range(len(lines) - 1):
            bounds.append(lead + (lines[i][1] + lines[i + 1][0]) / 2)
        bounds.append(dur)
        if seg == FORGE:
            sys.path.insert(0, str(DOOM / "sample"))
            import build_sample as bs
            fx_html, fx_js, fx_ev = bs.film_parts(lead - bs.V, dur)
            sc.html.append(fx_html); sc.js += fx_js
            sfx += [[t + e[0], e[1], e[2], e[3]] for e in fx_ev]
            shots = []
        wav = VO / seg / "voiceover" / "voiceover.wav"
        wf = VO / seg / "voiceover" / "words.json"
        words = json.loads(wf.read_text()) if (voiced and wf.exists() and wf.stat().st_mtime >= wav.stat().st_mtime) else []
        aligned = align(lines, words)
        for i, sh in enumerate(shots if seg != FORGE else []):
            for p in (sh if isinstance(sh, list) else [sh]):
                for spec in (p[3] if len(p) > 3 else {}).get("pop", []):
                    toks = [(tk, lead + s_, lead + e_) for tk, s_, e_ in aligned[i]]
                    at = spec.get("at", 0)
                    if isinstance(at, str):
                        at = sc.word_t(toks, at, lead + lines[i][0])
                    elif at is None:
                        at = lead + lines[i][0]
                    else:
                        at = bounds[i] + at
                    for et, kind, gain in sc.pop(spec, at, lead + lines[i][1], bounds[i + 1], toks):
                        sfx.append([t + et, kind, 0, gain])
        for i, sh in enumerate(shots):
            a, b = bounds[i], bounds[i + 1]
            parts = sh if isinstance(sh, list) else [sh]
            wts = [(p[3].get("w", 1) if len(p) > 3 and isinstance(p[3], dict) else 1) for p in parts]
            for k, p in enumerate(parts):
                pa, pd = a + (b - a) * sum(wts[:k]) / sum(wts), (b - a) * wts[k] / sum(wts)
                kind, arg, move = p[0], p[1], p[2]
                opts = p[3] if len(p) > 3 else {}
                if kind == "img":
                    nn = len(getattr(sc, "notes", []))
                    sc.img(arg, move, pa, pd, opts); shot_sfx(arg, move, t + pa, pd)
                    sfx += [[t + x, "pop", 0, -14] for x in sc.notes[nn:]] if hasattr(sc, "notes") else []
                elif kind == "map":
                    sc.map(arg, pa, pd)
                    if MAPS[arg][0]: sfx.append([t + pa + .1, "whoosh", 0, -14])
                elif kind == "title":
                    sc.img(arg, move, pa, pd, {})
                    sc.overlay_text('<div class="t1">What if</div><div class="t2">LOKI WAS YOUR DAD?</div>', pa + .3, pd - .3, "title")
                    sfx.append([t + pa + .3, "braam", 0, -6]); hide.append((t + pa, t + pa + pd))
                elif kind == "text":
                    sc.img(arg, move, pa, pd, {})
                    sc.overlay_text(esc(opts["text"]), pa + .15, pd - .15)
                    sfx.append([t + pa + .15, "braam", 0, -5]); hide.append((t + pa, t + pa + pd))
                elif kind == "end":
                    sc.img(arg, "out", pa, pd, {"nocut": True})
                    sc.overlay_text('<div class="t1">Who should be your dad next?</div><div class="t3">Tell me in the comments</div>', pa + .4, pd - .4, "title endt")
                    hide.append((t + pa, t + pa + pd))
        if tagtxt:
            sc.tag(tagtxt, lead, secs)
        (comp / f"{sid}.html").write_text(sc.write(dur))
        hosts.append(f'<div id="{sid}" data-composition-id="{sid}" data-composition-src="compositions/{sid}.html" data-start="{t:.3f}" data-duration="{dur:.3f}" data-track-index="1" data-track-kind="graphics" data-width="{W}" data-height="{H}"></div>')
        if voiced and wav.exists():
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(wav), "-af", VOFX, "-ar", "48000", str(aud / f"{seg}.wav")], check=True)
            audios.append(f'<audio id="vo-{sid}" class="clip" src="assets/audio/{seg}.wav" data-start="{t + lead:.3f}" data-duration="{secs:.3f}" data-track-index="2" data-volume="1"></audio>')
        for line in aligned:
            cap_words.append([(tok, t + lead + s, t + lead + e) for tok, s, e in line])
        for (ls, le, tx) in lines:
            srt.append((t + lead + ls, t + lead + le, tx))
        t += dur
    total = t
    # captions: one composition over the whole film
    # v5: no burned-in captions (none of the channels we measured use them); the .srt goes to YouTube CC
    (comp / "captions.html").unlink(missing_ok=True)
    # music: one through-composed score, sections cut to the story
    secs_list = []
    for k, (mt, style) in enumerate(moods):
        nxt = moods[k + 1][0] if k + 1 < len(moods) else total
        if secs_list and secs_list[-1][0] == style:
            secs_list[-1][1] += nxt - mt
        else:
            secs_list.append([style, nxt - mt])
    spec = HERE / ".score_sections.json"
    score = aud / "score.wav"
    if not score.exists() or not spec.exists() or json.loads(spec.read_text()) != json.loads(json.dumps(secs_list)):
        spec.write_text(json.dumps(secs_list))
        subprocess.run([str(ROOT / "whatif" / ".venv" / "bin" / "python"), str(DOOM / "music.py"), str(score), str(spec)], check=True)
    bed = aud / "bed.wav"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(score), "-af", f"apad,afade=t=in:d=1.5,afade=t=out:st={total - 4:.2f}:d=4",
                    "-t", f"{total:.2f}", "-ar", "48000", str(bed)], check=True)
    audios.append(f'<audio id="bed" class="clip" src="assets/audio/bed.wav" data-start="0" data-duration="{total:.3f}" data-track-index="3" data-volume="0.14"></audio>')
    # sound effects, synthesised into one track
    ev = HERE / ".sfx_events.json"
    ev.write_text(json.dumps({"total": total, "events": sfx}))
    subprocess.run([str(ROOT / "whatif" / ".venv-qwen" / "bin" / "python"), str(HERE / "sfx.py"), str(ev), str(aud / "sfx.wav")], check=True)
    audios.append(f'<audio id="sfx" class="clip" src="assets/audio/sfx.wav" data-start="0" data-duration="{total:.3f}" data-track-index="5" data-volume="0.55"></audio>')
    (HERE / "index.html").write_text(INDEX.replace("%DUR%", f"{total:.3f}").replace("%HOSTS%", "\n      ".join(hosts)).replace("%AUDIO%", "\n      ".join(audios)))

    def ts(x):
        h, r = divmod(x, 3600); m, s = divmod(r, 60)
        return f"{int(h):02d}:{int(m):02d}:{int(s):02d},{int((s % 1) * 1000):03d}"
    (DOOM / "deliver").mkdir(exist_ok=True)
    (DOOM / "deliver" / "loki.srt").write_text("".join(f"{i + 1}\n{ts(a)} --> {ts(b)}\n{x}\n\n" for i, (a, b, x) in enumerate(srt)))
    (DOOM / "deliver" / "chapters.txt").write_text("".join(f"{int(a // 60)}:{int(a % 60):02d} {n}\n" for a, n in chapters))
    print(f"total {total:.1f}s  voiced={all_voiced}  scenes={len(hosts)}  sfx={len(sfx)}")


INDEX = """<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1920, height=1080" />
    <script src="assets/gsap.min.js"></script>
    <style>
      :root { --ground: #0d0b0a; --ink: #f4e9d3; --accent: #c8102e; --green: #2f6b3f; }
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body { margin: 0; width: 1920px; height: 1080px; overflow: hidden; background: var(--ground); }
      #root { position: relative; width: 1920px; height: 1080px; overflow: hidden; background: var(--ground); font-family: Montserrat, sans-serif; }
      .full { position: absolute; inset: 0; }
      .black { background: #000; }
      .white { background: #fff8e6; }
      .cam { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; transform-origin: 0 0; }
      .plate { display: block; width: 1920px; height: 1080px; }
      .sea { background: #22344f; }
      .world { position: absolute; left: 0; top: 0; width: 2752.766px; height: 1537.631px; transform-origin: 0 0; }
      .mapimg, .mapov { position: absolute; left: 0; top: 0; width: 2752.766px; height: 1537.631px; }
      .maplabel { position: absolute; left: 50%; top: 600px; transform: translateX(-50%); text-align: center; color: var(--ink);
        background: rgba(13, 11, 10, .78); padding: 18px 40px 20px; border-radius: 14px; border: 3px solid var(--accent); }
      .mmain { display: block; font-weight: 900; font-size: 64px; letter-spacing: .06em; }
      .msub { display: block; font-weight: 600; font-size: 30px; opacity: .8; margin-top: 4px; }
      .card { position: absolute; inset: 0; background: #0d0b0a; display: flex; flex-direction: column; align-items: center; justify-content: center; }
      .ctop { color: var(--accent); font-weight: 800; font-size: 58px; letter-spacing: .3em; text-transform: uppercase; }
      .cbig { color: var(--ink); font-weight: 900; font-size: 120px; letter-spacing: .04em; text-transform: uppercase; margin-top: 18px; }
      .tag { position: absolute; left: 96px; top: 72px; background: var(--accent); color: #fff; font-weight: 900; font-size: 40px; letter-spacing: .08em; padding: 12px 26px; border-radius: 10px; }
      .name { position: absolute; left: 96px; top: 158px; background: rgba(13, 11, 10, .82); border-left: 10px solid var(--accent); color: var(--ink); padding: 16px 30px; border-radius: 6px; }
      .name.right { left: auto; right: 96px; top: 72px; border-left: 0; border-right: 10px solid var(--accent); text-align: right; }
      .nmain { display: block; font-weight: 900; font-size: 56px; letter-spacing: .05em; }
      .nsub { display: block; font-weight: 600; font-size: 30px; opacity: .85; }
      .bigtext { position: absolute; left: 0; right: 0; bottom: 130px; text-align: center; color: #fff; font-weight: 900; font-size: 150px; letter-spacing: .06em;
        text-shadow: 0 6px 0 #000, 0 0 40px rgba(47, 107, 63, .9); }
      .title { position: absolute; left: 0; right: 0; bottom: 0; padding: 220px 0 120px; background: linear-gradient(transparent, rgba(0,0,0,.85)); text-align: center; color: #fff; }
      .title .t1 { font-weight: 700; font-size: 64px; text-shadow: 0 4px 0 #000; }
      .title .t2 { font-weight: 900; font-size: 150px; color: #fff; letter-spacing: .04em; text-shadow: 0 7px 0 #000, 0 0 50px rgba(60, 220, 110, .75); }
      .title .t3 { font-weight: 700; font-size: 48px; color: var(--ink); margin-top: 10px; text-shadow: 0 4px 0 #000; }
      .endt .t1 { font-size: 96px; font-weight: 900; }
      .fgw { transform-origin: 50% 96%; }
      .ptl { pointer-events: none; }
      .pt { position: absolute; left: 0; top: 0; border-radius: 50%; }
      .snow { background: #fff; }
      .ember { background: #ffb347; box-shadow: 0 0 10px 3px rgba(255, 120, 40, .8); }
      .spark { background: #fffbe8; box-shadow: 0 0 12px 4px rgba(255, 230, 150, .85); opacity: 0; }
      .spark.hx { background: #ffd6e0; box-shadow: 0 0 12px 4px rgba(255, 45, 85, .85); }
      .spark.bl { background: #e6f4ff; box-shadow: 0 0 12px 4px rgba(88, 180, 255, .85); }
      .flick { background: radial-gradient(ellipse at 50% 70%, rgba(255, 150, 60, .16), rgba(255, 120, 40, .05) 55%, transparent 75%); }
      .cap { position: absolute; left: 160px; right: 160px; bottom: 92px; text-align: center; font-weight: 900; font-size: 66px; line-height: 1.12; letter-spacing: .01em; color: #fff;
        text-shadow: 0 5px 0 #000, 3px 3px 0 #000, -3px 3px 0 #000, 3px -3px 0 #000, -3px -3px 0 #000, 0 0 22px rgba(0, 0, 0, .6); }
      .cw { display: inline-block; }
      @font-face { font-family: "Marker"; src: url("assets/fonts/marker.woff2") format("woff2"); font-display: block; }
      @font-face { font-family: "Typewriter"; src: url("assets/fonts/typewriter.woff2") format("woff2"); font-display: block; }
      .ntsvg { position: absolute; left: 0; top: 0; overflow: visible; }
      .note { position: absolute; transform: translate(-50%, -50%); text-align: center; white-space: nowrap; font-family: Marker, sans-serif; color: #fff; line-height: 1;
        text-shadow: 0 0 1px #111, 3px 3px 0 #111, -3px 3px 0 #111, 3px -3px 0 #111, -3px -3px 0 #111, 0 4px 0 #111, 0 6px 10px rgba(0,0,0,.5); }
      .ntm { display: block; font-size: 64px; }
      .nts { display: block; font-size: 36px; color: #ffd84a; margin-top: 6px; }
      .ledger { position: absolute; right: 90px; top: 110px; width: 720px; padding: 30px 40px 34px 70px; background: #f6efdc; color: #1b1410; border-radius: 6px;
        box-shadow: 0 18px 40px rgba(0,0,0,.45); transform-origin: 50% 0%;
        background-image: repeating-linear-gradient(transparent 0 61px, #b9cfe0 61px 63px), linear-gradient(90deg, transparent 52px, #e4a5a5 52px 55px, transparent 55px); background-position: 0 72px, 0 0; }
      .ledger.lft { right: auto; left: 90px; }
      .lh { font-family: Typewriter, monospace; font-size: 34px; white-space: nowrap; letter-spacing: .04em; color: #1b1410; border-bottom: 4px solid #c8102e; padding-bottom: 8px; margin-bottom: 8px; }
      .ledger ol { list-style: none; }
      .ledger li { display: flex; gap: 14px; align-items: baseline; font-family: Marker, sans-serif; font-size: 54px; line-height: 63px; transform-origin: 0 50%; }
      .lnum { font-family: Typewriter, monospace; font-size: 34px; color: #6b5a4a; }
      .ltx { display: inline-block; }
      .stamp { position: absolute; left: 760px; top: 770px; padding: 14px 40px; border: 12px solid #c8102e; border-radius: 16px; color: #c8102e; font-weight: 900; font-size: 128px;
        letter-spacing: .1em; background: rgba(246, 239, 220, .12); text-shadow: 0 0 2px rgba(200,16,46,.6); }
      .score { position: absolute; right: 90px; top: 96px; background: #ffd84a; color: #1b1410; padding: 18px 30px; border-radius: 14px; border: 6px solid #1b1410; box-shadow: 8px 8px 0 #1b1410; }
      .srow { display: flex; justify-content: space-between; gap: 40px; font-weight: 900; font-size: 46px; letter-spacing: .04em; }
      .srow b { font-size: 64px; min-width: 80px; text-align: right; }
      .srow.doom { color: #2f6b3f; border-top: 4px solid #1b1410; margin-top: 4px; padding-top: 4px; }
      .ticket { position: absolute; left: 90px; bottom: 90px; background: #f6efdc; color: #1b1410; padding: 22px 44px 24px; border-radius: 10px; border: 4px dashed #c8102e;
        box-shadow: 0 0 0 10px #f6efdc, 0 18px 40px 10px rgba(0,0,0,.45); text-align: center; }
      .tk1 { font-family: Typewriter, monospace; font-size: 30px; letter-spacing: .3em; color: #c8102e; }
      .tk2 { font-family: Marker, sans-serif; font-size: 56px; margin-top: 4px; }
      .tk3 { font-weight: 800; font-size: 28px; letter-spacing: .06em; margin-top: 4px; opacity: .8; }
      .rew { position: absolute; inset: 0; background: rgba(10, 14, 30, .32); overflow: hidden; }
      .rewtx { position: absolute; left: 100px; top: 80px; font-family: Typewriter, monospace; font-size: 96px; color: #fff; text-shadow: 4px 4px 0 #000; letter-spacing: .06em; }
      .band { position: absolute; left: 0; right: 0; height: 42px; background: linear-gradient(transparent, rgba(255,255,255,.55) 45%, rgba(255,255,255,.2) 60%, transparent); }
      .kin { position: absolute; left: 160px; right: 160px; bottom: 110px; text-align: center; color: #fff; font-weight: 900; font-size: 130px; line-height: 1.05; letter-spacing: .03em;
        text-shadow: 0 7px 0 #000, 4px 4px 0 #000, -4px 4px 0 #000, 4px -4px 0 #000, -4px -4px 0 #000, 0 0 40px rgba(0,0,0,.6); }
      .kin.sm { font-size: 104px; }
      .kin.top { bottom: auto; top: 110px; }
      .kw { display: inline-block; }
      .kl { color: #ff4a5e; }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="%DUR%" data-width="1920" data-height="1080">
      %HOSTS%
      %AUDIO%
    </div>
    <script>
      const tl = gsap.timeline({ paused: true });
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
"""

if __name__ == "__main__":
    build()
