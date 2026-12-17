"""Builds the HyperFrames project for "What if you were born as Doctor Doom?".

  python3 build.py            -> index.html + compositions/*.html (+ copies drawings/audio into assets/)
Timing comes from each segment's voiceover/timings.json; a segment not voiced yet gets estimated
timings so the film can be previewed early. Every shot is one narration line (or a part of one).
"""
import difflib, json, random, re, shutil, subprocess, sys, zlib
from pathlib import Path

HERE = Path(__file__).resolve().parent
DOOM = HERE.parent
VO = DOOM / "vo"
ROOT = HERE.parents[2]
FG = "<!--FG-->"
W, H = 1920, 1080
CARD = 1.8      # chapter card before a segment's narration
TAIL = 0.6      # breath after each segment
TAILX = {"07_mask": 3.5}   # the mask chapter holds on Doom's eyes lighting up
FORGE = "07_mask"          # this chapter is the fully animated forge sequence (sample/build_sample.py)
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
SEGS = [
    ("00_intro", None, None, [
        ("img", "intro_wagon", "in"),
        ("img", "intro_parents", "right"),
        ("img", "intro_mask", "in_slow"),
        ("title", "intro_mask", "out"),
    ]),
    ("01_latveria", ("Age 0", "The Wagon"), "AGE 0 · LATVERIA", [
        ("map", "latveria", None),
        ("img", "l_flee", "left"),
        ("img", "l_healer", "in", {"name": "WERNER · your father"}),
        ("img", "l_magic", "in_slow", {"name": "CYNTHIA · your mother"}),
    ]),
    ("02_deal", ("Age 4", "The Deal"), "AGE 4 · LATVERIA", [
        ("img", "d_deal", "push_right"),
        ("img", "d_hunt", "left"),
        ("img", "d_window", "in_slow", {"fade": 0.6}),
        ("img", "d_promise", "in"),
        ("img", "d_hide", "out"),
    ]),
    ("03_alps", ("Age 11", "The Mountains"), "AGE 11 · LATVERIA", [
        ("img", "a_friend", "in", {"name": "VALERIA", "side": "right"}),
        ("img", "a_guards", "left"),
        ("img", "a_sickbed", "right"),
        ("img", "a_order", "punch"),
        ("img", "a_snow", "left"),
        ("img", "a_coat", "in_slow"),
        ("img", "a_boris", "right", {"name": "BORIS"}),
        ("img", "a_vow", "push_face"),
    ]),
    ("04_trunk", ("Teenager", "The Trunk"), "TEENAGER · LATVERIA", [
        ("img", "t_trunk", "out"),
        ("img", "t_trunk", "in"),
        ("img", "t_trunk", "books"),
        ("img", "t_valeria", "in"),
        ("img", "t_genius", "right"),
        [("img", "t_squad", "left"), ("img", "t_squad", "robot")],
        ("map", "america", None),
    ]),
    ("05_university", ("New York", "Reed Richards"), "COLLEGE · NEW YORK", [
        ("img", "u_reed", "in", {"name": "REED RICHARDS", "side": "right"}),
        ("img", "u_reed", "right"),
        ("img", "u_machine", "in_slow"),
        ("img", "u_notes", "left"),
        ("img", "u_notes", "victor_angry"),
        ("img", "u_machine", "punch_machine"),
        ("img", "u_portal", "in_slow"),
        ("img", "u_boom", "shake", {"flash": True}),
        ("img", "u_mirror", "mirror"),
        ("img", "u_expelled", "left"),
    ]),
    ("06_himalayas", ("Tibet", "The Monks"), "TIBET", [
        ("map", "tibet", None),
        ("img", "h_climb", "left"),
        ("img", "h_climb", "yeti"),
        ("img", "h_temple", "out"),
        ("img", "h_monks", "in"),
        ("img", "h_leader", "in_slow"),
        ("text", "h_leader", "in", {"text": "DOCTOR DOOM"}),
    ]),
    ("07_mask", ("Tibet", "The Mask"), "TIBET", [
        ("img", "m_forge", "right"),
        ("img", "m_forge", "mask"),
        [("img", "m_puton", "in"), ("img", "m_reveal", "reveal", {"fade": 0.3})],
    ]),
    ("08_return", ("Latveria", "The Return"), "LATVERIA", [
        [("map", "home", None), ("img", "r_army", "left")],
        ("img", "r_join", "in"),
        ("img", "r_tunnel", "push_right"),
        ("img", "r_throne", "in_slow"),
        ("img", "r_doomstadt", "out"),
        ("img", "r_valeria", "left"),
    ]),
    ("09_fantastic", ("New York", "The Fantastic Four"), "NEW YORK", [
        ("img", "f_rocket", "in"),
        ("img", "f_four", "right"),
        ("img", "f_capture", "in", {"name": "SUE STORM · the Invisible Girl", "side": "right"}),
        ("img", "f_pirate", "left"),
        ("img", "f_beaten", "in"),
        ("img", "f_villain", "in_slow"),
    ]),
    ("10_mother", ("Once a year", "Your Mother"), "HELL", [
        ("img", "mo_hell", "push_right", {"name": "MEPHISTO"}),
        ("img", "mo_lose", "out"),
        ("img", "mo_strange", "in", {"name": "DOCTOR STRANGE · Sorcerer Supreme", "side": "right"}),
        ("img", "mo_find", "in_slow"),
        ("img", "mo_offer", "left"),
        ("img", "mo_disgust", "in_slow"),
        ("img", "mo_free", "out"),
        ("img", "mo_worth", "in_slow"),
    ]),
    ("11_god", ("Years later", "God Emperor"), "BATTLEWORLD", [
        ("img", "g_dying", "in_slow"),
        ("img", "g_steal", "in"),
        ("img", "g_battleworld", "out"),
        ("img", "g_family", "right"),
        ("img", "g_forget", "left"),
        ("img", "g_reed", "in"),
        ("img", "g_question", "in"),
        [("img", "g_admit", "in_slow"), ("text", "g_admit", "in_slow2", {"text": "YES."})],
        ("img", "g_heal", "in_slow"),
    ]),
    ("12_emperor", ("Earth", "Emperor Doom"), "UNITED LATVERIA", [
        ("img", "r_throne", "in_slow"),
        ("img", "em_title", "right"),
        ("img", "em_world", "in_slow"),
        ("img", "em_promise", "in"),
        ("img", "em_heroes", "out"),
        ("img", "em_spell", "shake", {"flash": True}),
        ("img", "em_valeria", "in_slow", {"name": "VALERIA · your goddaughter", "side": "right"}),
        ("img", "em_deal", "in_slow"),
        ("img", "em_reed", "in"),
        ("img", "em_reed", "right"),
        ("img", "em_fade", "in_slow"),
        ("img", "em_mask", "in_slow", {"fade": 0.5}),
    ]),
    ("13_ending", None, None, [
        [("img", "d_window", "in"), ("img", "a_vow", "in"), ("img", "u_mirror", "mirror")],
        [("img", "r_throne", "in"), ("img", "g_battleworld", "in"), ("img", "em_world", "out")],
        ("img", "a_coat", "in_slow"),
        ("img", "e_question", "out"),
        ("end", "m_reveal", None),
    ]),
]

# flash-forward cold open: the ending's "You became a king. A god. The ruler of the whole world."
COLD = ("13_ending", 1, [(0, "r_throne", "punch"), (4, "g_battleworld", "in"), (6, "em_world", "out")])

# life inside the shots
PFX = {}
for k in "a_snow a_coat a_boris a_vow h_climb h_temple".split(): PFX[k] = "snow"
for k in "m_forge m_puton mo_hell mo_lose mo_find mo_offer mo_worth mo_disgust em_heroes u_boom em_spell".split(): PFX[k] = "embers"
for k in "l_magic intro_parents h_monks g_steal em_fade mo_free g_heal t_trunk u_portal mo_strange em_title em_deal g_battleworld em_mask d_deal".split(): PFX[k] = "sparkle"
FIRE = set("d_hunt a_guards r_tunnel d_window m_forge m_puton mo_hell mo_lose mo_find mo_offer mo_disgust mo_worth em_heroes".split())
# sound on visible actions: drawing -> [(offset s, kind, gain dB)] ; (drawing, move) overrides
SFX = {
    "u_boom": [(0, "boom", -1)], "em_spell": [(0, "boom", -3)],
    ("t_squad", "robot"): [(.35, "volley", -5)],
    ("m_forge", "right"): [(.5, "clang", -11), (1.25, "clang", -12), (2.0, "clang", -11)],
    ("m_forge", "mask"): [(.2, "hiss", -14)], "m_puton": [(.15, "hiss", -9)], "m_reveal": [(0, "braam", -5)],
    "em_mask": [(0, "braam", -7)], "d_deal": [(0, "rumble", -9), (.4, "shimmer", -15)], "mo_hell": [(0, "rumble", -8), (.3, "shimmer", -15)],
    "mo_lose": [(0, "rumble", -10)], "g_dying": [(0, "rumble", -11)], "em_valeria": [(.4, "heartbeat", -6)], "em_deal": [(.2, "heartbeat", -11), (.6, "shimmer", -16)],
}
for k in "l_magic h_monks g_steal em_title mo_free g_heal u_portal mo_strange intro_parents".split():
    SFX.setdefault(k, [(.3, "shimmer", -15)])
SFX[("t_trunk", "out")] = [(.3, "shimmer", -17)]
# the score follows the story; 12_emperor turns to elegy at its 6th line (the last spell)
MOOD = {"00": "warm", "01": "warm", "02": "warm", "03": "warm", "04": "mystery", "05": "mystery", "06": "rise", "07": "rise",
        "08": "rise", "09": "dark", "10": "dark", "11": "epic", "12": "epic", "13": "elegy"}
MOOD_TURN = ("12_emperor", 5, "elegy")
BED = {"snow": ("wind", -5)}
for k in FIRE: BED[k] = ("crackle", -9)
for k in "mo_hell mo_lose mo_find mo_offer mo_disgust mo_worth mo_free g_dying g_steal g_battleworld em_deal".split(): BED[k] = ("drone", -9)

# camera moves: (scale0, fx0, fy0) -> (scale1, fx1, fy1), focus as fractions of the frame
MOVES = {
    "in": ((1.0, .5, .5), (1.1, .5, .45)),
    "in_slow": ((1.02, .5, .5), (1.12, .5, .42)),
    "out": ((1.14, .5, .45), (1.0, .5, .5)),
    "left": ((1.1, .58, .5), (1.1, .42, .5)),
    "right": ((1.1, .42, .5), (1.1, .58, .5)),
    "push_right": ((1.04, .45, .5), (1.18, .62, .45)),
    "punch": ((1.0, .5, .45), (1.35, .5, .3)),
    "push_face": ((1.05, .4, .45), (1.5, .37, .38)),
    "books": ((1.4, .5, .52), (1.7, .5, .55)),
    "robot": ((1.3, .82, .55), (1.6, .87, .5)),
    "victor_angry": ((1.35, .72, .45), (1.6, .73, .4)),
    "punch_machine": ((1.1, .5, .45), (1.45, .5, .4)),
    "shake": ((1.05, .5, .5), (1.2, .5, .5)),
    "mirror": ((1.15, .4, .45), (1.4, .72, .38)),
    "yeti": ((1.3, .7, .45), (1.65, .77, .42)),
    "mask": ((1.4, .62, .5), (1.8, .63, .5)),
    "reveal": ((1.6, .5, .32), (1.0, .5, .5)),
    "in_slow2": ((1.12, .5, .42), (1.2, .5, .38)),
}

# ---------- the map (equirectangular, viewBox of assets/img/world.svg) ----------
MW, MH = 2752.766, 1537.631
X = lambda lon: 7.6466 * (lon + 180) - 106
Y = lambda lat: 416 - 7.65 * (lat - 44)
PLACES = {"LAT": (X(21.5), Y(45.0)), "NY": (X(-74.0), Y(40.7)), "TIB": (X(86.0), Y(29.5))}
MAPS = {  # route, camera from -> to (zoom, cx, cy), the pin that lands, its label
    "latveria": (None, (0.75, 1376, 700), (3.2, PLACES["LAT"][0], PLACES["LAT"][1] + 20), "LAT", "LATVERIA", "a fictional country"),
    "america": (("LAT", "NY"), (2.2, PLACES["LAT"][0], PLACES["LAT"][1]), (1.45, 1070, 470), "NY", "NEW YORK", "USA"),
    "tibet": (("NY", "TIB"), (1.6, PLACES["NY"][0], PLACES["NY"][1]), (0.95, 1316, 520), "TIB", "TIBET", "the Himalayas"),
    "home": (("TIB", "LAT"), (2.0, PLACES["TIB"][0], PLACES["TIB"][1]), (2.2, 1680, 470), "LAT", "LATVERIA", "home"),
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
        a, b = MOVES[move]
        A, B = img_cam(*a), img_cam(*b)
        inner = (f'<div id="{wid}" class="cam"><div id="{kid}" class="full">'
                 f'<img src="assets/img/{name}_bg.svg" alt="" class="plate"/>'
                 f'<div id="{fid}" class="full fgw">{inline_fg(name, kid)}</div></div></div>')
        self.clip(inner, t0, dur, 1)
        self.js += life.animate(FIGS.get(name, []), kid + "-", t0, dur, name, f"{self.sid}{t0:.2f}")
        ease = "none" if move == "shake" else "power1.inOut"
        self.js.append(f'tl.fromTo("#{wid}", {json.dumps(A)}, {{...{json.dumps(B)}, duration: {dur:.3f}, ease: "{ease}"}}, {t0:.3f});')
        # the characters move a little more than the world behind them
        sc = 1 + 0.45 * (B["scale"] / A["scale"] - 1) + 0.015
        dx = 0.3 * (B["x"] - A["x"]) / ((A["scale"] + B["scale"]) / 2)
        self.js.append(f'tl.fromTo("#{fid}", {{x: 0, scale: 1}}, {{x: {dx:.1f}, scale: {sc:.4f}, duration: {dur:.3f}, ease: "{ease}", transformOrigin: "50% 96%"}}, {t0:.3f});')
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
                dots.append(f'<i class="pt spark" style="width:{sz:.0f}px;height:{sz:.0f}px"></i>')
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
        move = min(2.2, dur * .55)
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
        self.clip(f'<div id="{cid}" class="card"><div id="{a}" class="ctop">{esc(top)}</div><div id="{b}" class="cbig">{esc(big)}</div></div>', t0, dur, 5)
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
    used |= {c[1] for c in COLD[2]}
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
    cseg, cline, cshots = COLD
    secs, lines, voiced = timings(cseg)
    wf = VO / cseg / "voiceover" / "words.json"
    if voiced and wf.exists():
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
        lead = CARD if card else 0.0
        dur = lead + secs + TAILX.get(seg, TAIL)
        assert len(lines) == len(shots), (seg, len(lines), len(shots))
        if card:
            sc.card(card[0], card[1], 0, CARD)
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
        for i, sh in enumerate(shots):
            a, b = bounds[i], bounds[i + 1]
            parts = sh if isinstance(sh, list) else [sh]
            step = (b - a) / len(parts)
            for k, p in enumerate(parts):
                pa, pd = a + k * step, step
                kind, arg, move = p[0], p[1], p[2]
                opts = p[3] if len(p) > 3 else {}
                if kind == "img":
                    sc.img(arg, move, pa, pd, opts); shot_sfx(arg, move, t + pa, pd)
                elif kind == "map":
                    sc.map(arg, pa, pd)
                    if MAPS[arg][0]: sfx.append([t + pa + .1, "whoosh", 0, -14])
                elif kind == "title":
                    sc.img(arg, move, pa, pd, {})
                    sc.overlay_text('<div class="t1">What if you were born as</div><div class="t2">DOCTOR DOOM?</div>', pa + .3, pd - .3, "title")
                    sfx.append([t + pa + .3, "braam", 0, -6]); hide.append((t + pa, t + pa + pd))
                elif kind == "text":
                    sc.img(arg, move, pa, pd, {})
                    sc.overlay_text(esc(opts["text"]), pa + .15, pd - .15)
                    sfx.append([t + pa + .15, "braam", 0, -5]); hide.append((t + pa, t + pa + pd))
                elif kind == "end":
                    sc.img(arg, "out", pa, pd, {})
                    sc.overlay_text('<div class="t1">Who should be born next?</div><div class="t3">Tell me in the comments</div>', pa + .4, pd - .4, "title endt")
                    hide.append((t + pa, t + pa + pd))
        if tagtxt:
            sc.tag(tagtxt, lead, secs)
        (comp / f"{sid}.html").write_text(sc.write(dur))
        hosts.append(f'<div id="{sid}" data-composition-id="{sid}" data-composition-src="compositions/{sid}.html" data-start="{t:.3f}" data-duration="{dur:.3f}" data-track-index="1" data-track-kind="graphics" data-width="{W}" data-height="{H}"></div>')
        wav = VO / seg / "voiceover" / "voiceover.wav"
        if voiced and wav.exists():
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(wav), "-af", VOFX, "-ar", "48000", str(aud / f"{seg}.wav")], check=True)
            audios.append(f'<audio id="vo-{sid}" class="clip" src="assets/audio/{seg}.wav" data-start="{t + lead:.3f}" data-duration="{secs:.3f}" data-track-index="2" data-volume="1"></audio>')
        wf = VO / seg / "voiceover" / "words.json"
        words = json.loads(wf.read_text()) if (voiced and wf.exists() and wf.stat().st_mtime >= wav.stat().st_mtime) else []
        for line in align(lines, words):
            cap_words.append([(tok, t + lead + s, t + lead + e) for tok, s, e in line])
        for (ls, le, tx) in lines:
            srt.append((t + lead + ls, t + lead + le, tx))
        t += dur
    total = t
    # captions: one composition over the whole film
    cp = Captions("captions")
    cp.add(cap_words, hide)
    (comp / "captions.html").write_text(cp.write(total))
    hosts.append(f'<div id="captions" data-composition-id="captions" data-composition-src="compositions/captions.html" data-start="0" data-duration="{total:.3f}" data-track-index="4" data-track-kind="captions" data-width="{W}" data-height="{H}" style="z-index:10"></div>')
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
    (DOOM / "deliver" / "doom.srt").write_text("".join(f"{i + 1}\n{ts(a)} --> {ts(b)}\n{x}\n\n" for i, (a, b, x) in enumerate(srt)))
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
      .title .t2 { font-weight: 900; font-size: 150px; color: #fff; letter-spacing: .04em; text-shadow: 0 7px 0 #000, 0 0 50px rgba(200, 16, 46, .8); }
      .title .t3 { font-weight: 700; font-size: 48px; color: var(--ink); margin-top: 10px; text-shadow: 0 4px 0 #000; }
      .endt .t1 { font-size: 96px; font-weight: 900; }
      .fgw { transform-origin: 50% 96%; }
      .ptl { pointer-events: none; }
      .pt { position: absolute; left: 0; top: 0; border-radius: 50%; }
      .snow { background: #fff; }
      .ember { background: #ffb347; box-shadow: 0 0 10px 3px rgba(255, 120, 40, .8); }
      .spark { background: #fffbe8; box-shadow: 0 0 12px 4px rgba(255, 230, 150, .85); opacity: 0; }
      .flick { background: radial-gradient(ellipse at 50% 70%, rgba(255, 150, 60, .16), rgba(255, 120, 40, .05) 55%, transparent 75%); }
      .cap { position: absolute; left: 160px; right: 160px; bottom: 92px; text-align: center; font-weight: 900; font-size: 66px; line-height: 1.12; letter-spacing: .01em; color: #fff;
        text-shadow: 0 5px 0 #000, 3px 3px 0 #000, -3px 3px 0 #000, 3px -3px 0 #000, -3px -3px 0 #000, 0 0 22px rgba(0, 0, 0, .6); }
      .cw { display: inline-block; }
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
