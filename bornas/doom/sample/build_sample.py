"""v3 sample: the forge sequence (chapter 7), with rigged characters and detailed art.

  python3 build_sample.py   -> index.html (+ assets/) in this folder; render with the HyperFrames CLI
Shots: A forge wide, the monk hammers (sparks on every strike) | B the mask comes out of the fire,
Victor walks in and reaches for it | C close-up, he puts it on (steam) | D Doom's eyes light up.
"""
import json, math, random, shutil, subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
DOOM = HERE.parent
sys.path.insert(0, str(DOOM / "art"))
from kit import *          # noqa
from rig import *          # noqa

W, H = 1920, 1080
SW, SH = 2400, 1350
V = 0.3                    # the narration starts here
T_A, T_B, T_C, T_D, END = 0.0, 6.25, 13.2, 15.85, 19.2
JS = []
R = random.Random(7)


def js(s):
    JS.append(s)


def tw_attr(sel, a, b, t, d, ease="power2.inOut", attr="transform"):
    js(f'tl.fromTo("#{sel}", {{attr: {{{attr}: "{a}"}}}}, {{attr: {{{attr}: "{b}"}}, duration: {d:.3f}, ease: "{ease}", immediateRender: false}}, {t:.3f});')


class Anim:
    """Pose tweens for a Fig: remembers each joint's current angle."""

    def __init__(self, fig):
        self.f = fig
        self.cur = dict(fig.ang)

    def pose(self, pose, t, d, ease="power2.inOut"):
        for k, a in Fig.svg_angles(pose).items():
            a0 = self.cur.get(k, 0)
            if abs(a0 - a) < .01:
                continue
            cx, cy = self.f.piv[k]
            tw_attr(f"{self.f.pid}-{k}", f"rotate({a0:.2f}, {cx:.1f}, {cy:.1f})", f"rotate({a:.2f}, {cx:.1f}, {cy:.1f})", t, d, ease)
            self.cur[k] = a

    def move(self, x0, x1, y, t, d, ease="none"):
        tw_attr(f"{self.f.pid}-pos", f"translate({x0:.1f},{y:.1f})", f"translate({x1:.1f},{y:.1f})", t, d, ease)

    def blink(self, t):
        for k in "LR":
            sel = f"{self.f.pid}-eye{k}"
            # the eye's own centre is in its transform; read it back from the svg we built
            c = EYES[sel]
            a = f"translate({c[0]:.1f},{c[1]:.1f}) scale(1,1) translate({-c[0]:.1f},{-c[1]:.1f})"
            b = f"translate({c[0]:.1f},{c[1]:.1f}) scale(1,0.08) translate({-c[0]:.1f},{-c[1]:.1f})"
            tw_attr(sel, a, b, t, .07, "power1.in")
            tw_attr(sel, b, a, t + .08, .09, "power1.out")

    def breathe(self, t0, t1, amp=1.2, per=2.6, base=0):
        t = t0; k = 0
        while t < t1 - .2:
            a = base + (amp if k % 2 == 0 else -amp)
            self.pose({"lean": a}, t, min(per / 2, t1 - t), "sine.inOut"); t += per / 2; k += 1


EYES = {}


def reg_eyes(pid, r):
    ey, eg = r * .08, r * .38
    EYES[f"{pid}-eyeL"] = (-eg, ey); EYES[f"{pid}-eyeR"] = (eg, ey)


# ---------------- props ----------------
def hammer_prop():  # in the hand's frame (+y runs on down the forearm): handle out of the fist, head across its end
    return (f'<rect x="-11" y="-12" width="22" height="205" rx="8" fill="#7a5a3a" stroke="{INK}" stroke-width="{LW}"/>'
            f'<rect x="-105" y="168" width="150" height="64" rx="10" fill="#5b6268" stroke="{INK}" stroke-width="{LW}"/>'
            f'<rect x="-105" y="168" width="20" height="64" rx="6" fill="#9aa2a8"/><rect x="-80" y="172" width="118" height="14" rx="6" fill="#7c858b"/>')


FACE = (-105, 200)   # the hammer's striking face, in the hand's frame


def solve(fig, side, mk_pose, local, ty, lo, hi):
    """The arm angle (searched in lo..hi) that puts a point of the hand's frame at height ty."""
    best = min((abs(fig.fk_hand(side, mk_pose(a), local)[1] - ty), a) for a in [lo + k * .5 for k in range(int((hi - lo) * 2) + 1)])
    return best[1]


def tongs_prop(with_mask=None):
    out = (f'<path d="M-8,0 L-20,330 M8,0 L20,330" stroke="{INK}" stroke-width="{LW * 2.6}" stroke-linecap="round" fill="none"/>'
           f'<path d="M-8,0 L-20,330 M8,0 L20,330" stroke="#4a4f55" stroke-width="{LW * 1.3}" stroke-linecap="round" fill="none"/>')
    if with_mask:
        out += f'<g transform="translate(0,400)">{with_mask}</g>'
    return out


def hot_mask_d(mid, s=1.0, rot=0):
    """The mask, white-hot in the middle; a cool grey layer (#mid-cool) fades in later."""
    shape = "M-110,-120 Q-115,-160 0,-165 Q115,-160 110,-120 L108,60 Q100,120 0,135 Q-100,120 -108,60 Z"
    eyes_ = "".join(f'<path d="M{sx * 18},-25 L{sx * 82},-32 L{sx * 78},-8 L{sx * 20},-4 Z" fill="#2a0e06"/>' for sx in (-1, 1))
    grille = f'<line x1="-70" y1="70" x2="70" y2="70" stroke="#2a0e06" stroke-width="7"/><line x1="-50" y1="95" x2="50" y2="95" stroke="#2a0e06" stroke-width="6"/>'
    rivets = "".join(f'<circle cx="{x}" cy="{y}" r="7" fill="#2a0e06" opacity=".6"/>' for x, y in ((-92, -110), (92, -110), (-95, 40), (95, 40)))
    return (f'<g transform="rotate({rot}) scale({s})">'
            f'<circle id="{mid}-glow" r="260" fill="url(#hotglow)" opacity=".9"/>'
            f'<path d="{shape}" fill="url(#hotmetal)" stroke="#3a1208" stroke-width="{LW}"/>{eyes_}{grille}{rivets}'
            f'<g id="{mid}-cool" opacity="0"><path d="{shape}" fill="#9aa3a8" stroke="{INK}" stroke-width="{LW}"/>'
            f'<path d="M40,-160 Q110,-150 108,-60 L105,60 Q95,115 30,130 Q80,40 40,-160 Z" fill="#6f777c" opacity=".7"/>'
            + "".join(f'<path d="M{sx * 18},-25 L{sx * 82},-32 L{sx * 78},-8 L{sx * 20},-4 Z" fill="{INK}"/>' for sx in (-1, 1))
            + f'<line x1="-70" y1="70" x2="70" y2="70" stroke="{INK}" stroke-width="6"/><line x1="-50" y1="95" x2="50" y2="95" stroke="{INK}" stroke-width="5"/>'
            + "".join(f'<circle cx="{x}" cy="{y}" r="7" fill="#5b6268" stroke="{INK}" stroke-width="3"/>' for x, y in ((-92, -110), (92, -110), (-95, 40), (95, 40)))
            + '<path d="M-70,-140 Q-40,-150 -20,-140" stroke="#fff" stroke-width="8" opacity=".35" fill="none" stroke-linecap="round"/></g></g>')


DEFS = """<defs>
<radialGradient id="hotmetal" cx="50%" cy="40%" r="65%"><stop offset="0" stop-color="#fffbe0"/><stop offset=".35" stop-color="#ffd36b"/><stop offset=".7" stop-color="#ff7a2e"/><stop offset="1" stop-color="#c0351a"/></radialGradient>
<radialGradient id="hotglow"><stop offset="0" stop-color="#ffb347" stop-opacity=".8"/><stop offset=".5" stop-color="#ff7a2e" stop-opacity=".25"/><stop offset="1" stop-color="#ff7a2e" stop-opacity="0"/></radialGradient>
<radialGradient id="forgelight" cx="28%" cy="66%" r="75%"><stop offset="0" stop-color="#ff9a3c" stop-opacity=".55"/><stop offset=".45" stop-color="#ff7a2e" stop-opacity=".16"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<radialGradient id="vign" cx="50%" cy="50%" r="72%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></radialGradient>
<radialGradient id="coal" cx="50%" cy="100%" r="90%"><stop offset="0" stop-color="#fff2b0"/><stop offset=".3" stop-color="#ffb347"/><stop offset=".7" stop-color="#e0521f"/><stop offset="1" stop-color="#5a1408"/></radialGradient>
<linearGradient id="wallg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c120e"/><stop offset="1" stop-color="#3a2419"/></linearGradient>
<linearGradient id="floorg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2419"/><stop offset="1" stop-color="#1a100b"/></linearGradient>
<radialGradient id="smokeg"><stop offset="0" stop-color="#f4efe6" stop-opacity=".9"/><stop offset=".6" stop-color="#d8d0c8" stop-opacity=".35"/><stop offset="1" stop-color="#d8d0c8" stop-opacity="0"/></radialGradient>
<radialGradient id="doomglow"><stop offset="0" stop-color="#7dff9e" stop-opacity=".35"/><stop offset="1" stop-color="#7dff9e" stop-opacity="0"/></radialGradient>
<radialGradient id="eyeglow"><stop offset="0" stop-color="#fff3b0" stop-opacity="1"/><stop offset=".4" stop-color="#ffcc33" stop-opacity=".6"/><stop offset="1" stop-color="#ffcc33" stop-opacity="0"/></radialGradient>
</defs>"""

FORGE_MOUTH = (680, 880)
ANVIL = (1330, 805)


def forge_set(pid):
    """The monks' forge: brick wall, stone hearth with live flames, anvil on a stump, tools, warm light."""
    r = random.Random(3)
    b = f'<rect width="{SW}" height="{SH}" fill="url(#wallg)"/>'
    for row in range(16):  # bricks
        y = row * 64
        off = 0 if row % 2 == 0 else 70
        for k in range(-1, 18):
            x = k * 140 + off
            c = r.choice(("#4a2c20", "#52311f", "#45291d", "#5a3624", "#3e251a"))
            b += f'<rect x="{x + 4}" y="{y + 4}" width="132" height="56" rx="6" fill="{c}"/>'
            if r.random() < .25:
                b += f'<path d="M{x + 20},{y + 18} l{r.randint(20, 60)},{r.randint(-6, 8)}" stroke="#2a1810" stroke-width="3" opacity=".7"/>'
    b += f'<rect y="1000" width="{SW}" height="350" fill="url(#floorg)"/>'
    for k in range(9):  # floor stones
        b += f'<path d="M{k * 300 - 40},1000 L{k * 300 - 160},{SH}" stroke="#140c08" stroke-width="5" opacity=".7"/>'
    b += f'<path d="M0,1110 L{SW},1110 M0,1240 L{SW},1240" stroke="#140c08" stroke-width="4" opacity=".55"/>'
    # beams and chain
    b += f'<rect y="0" width="{SW}" height="70" fill="#24160f" stroke="{INK}" stroke-width="{LW}"/>'
    for x in (180, 1900):
        b += f'<rect x="{x}" y="0" width="70" height="1000" fill="#2b1a12" stroke="{INK}" stroke-width="{LW}"/>'
    b += "".join(f'<ellipse cx="1720" cy="{80 + k * 36}" rx="12" ry="18" fill="none" stroke="#5b6268" stroke-width="7"/>' for k in range(8))
    b += f'<path d="M1720,370 q-30,40 0,70 q30,-30 0,-70" fill="none" stroke="#5b6268" stroke-width="9"/>'
    # tool rack
    b += f'<rect x="2010" y="300" width="330" height="22" fill="#5a3a22" stroke="{INK}" stroke-width="{LW}"/>'
    for k, x in enumerate((2050, 2120, 2190, 2260, 2320)):
        if k % 2 == 0:
            b += f'<path d="M{x},322 L{x - 10},560 M{x + 12},322 L{x + 22},560" stroke="#3b3f45" stroke-width="10" stroke-linecap="round"/>'
        else:
            b += f'<rect x="{x - 6}" y="322" width="12" height="190" fill="#6b4a2f" stroke="{INK}" stroke-width="4"/><rect x="{x - 34}" y="500" width="68" height="40" rx="6" fill="#4a5056" stroke="{INK}" stroke-width="4"/>'
    # hearth: chimney hood, stone body, arch, coal bed
    b += f'<path d="M420,430 L470,90 L890,90 L940,430 Z" fill="#3a3330" stroke="{INK}" stroke-width="{LW}" stroke-linejoin="round"/>'
    b += f'<path d="M470,90 L520,430 M890,90 L840,430" stroke="#2a2522" stroke-width="10" opacity=".6"/>'
    b += f'<rect x="360" y="420" width="640" height="580" rx="14" fill="#4b4440" stroke="{INK}" stroke-width="{LW}"/>'
    for row in range(8):
        for k in range(5):
            x = 370 + k * 128 + (0 if row % 2 else 60); y = 430 + row * 72
            if x < 990:
                b += f'<rect x="{x}" y="{y}" width="{min(118, 990 - x)}" height="64" rx="10" fill="{r.choice(("#57504b", "#5f5752", "#504944"))}" stroke="#2f2926" stroke-width="3"/>'
    b += f'<path d="M470,1000 L470,780 Q470,620 680,620 Q890,620 890,780 L890,1000 Z" fill="#120806" stroke="{INK}" stroke-width="{LW}"/>'
    b += f'<path d="M470,1000 L470,780 Q470,620 680,620 Q890,620 890,780 L890,1000 Z" fill="url(#coal)" opacity=".35"/>'
    b += f'<path d="M490,1000 Q500,930 680,925 Q860,930 870,1000 Z" fill="url(#coal)" stroke="#3a1208" stroke-width="4"/>'
    b += "".join(f'<ellipse cx="{520 + k * 45 + r.randint(-8, 8)}" cy="{955 + r.randint(-12, 12)}" rx="24" ry="14" fill="{r.choice(("#5a1408", "#8a2a10", "#2a0e06"))}" opacity=".8"/>' for k in range(8))
    # anvil on a stump
    ax, ay = ANVIL
    b += f'<path d="M{ax - 110},{ay + 70} L{ax - 120},1010 L{ax + 120},1010 L{ax + 110},{ay + 70} Z" fill="#6b4a2f" stroke="{INK}" stroke-width="{LW}"/>'
    b += "".join(f'<path d="M{ax - 90 + k * 45},{ay + 80} L{ax - 95 + k * 47},1005" stroke="#4a3220" stroke-width="5"/>' for k in range(5))
    b += f'<ellipse cx="{ax}" cy="{ay + 70}" rx="112" ry="20" fill="#8a6a45" stroke="{INK}" stroke-width="{LW}"/>'
    b += (f'<path d="M{ax - 170},{ay - 40} L{ax + 150},{ay - 40} L{ax + 150},{ay} Q{ax + 60},{ay + 10} {ax + 60},{ay + 50} L{ax - 60},{ay + 50} Q{ax - 60},{ay + 10} {ax - 130},{ay} Q{ax - 240},{ay - 10} {ax - 260},{ay - 40} Z" '
          f'fill="#3b4045" stroke="{INK}" stroke-width="{LW}" stroke-linejoin="round"/>')
    b += f'<rect x="{ax - 170}" y="{ay - 46}" width="320" height="14" fill="#6f777c"/>'
    b += f'<rect x="{ax - 80}" y="{ay + 48}" width="160" height="26" fill="#2f3438" stroke="{INK}" stroke-width="{LW}"/>'
    # water bucket
    b += f'<path d="M1010,930 L1030,1015 L1150,1015 L1170,930 Z" fill="#6b4a2f" stroke="{INK}" stroke-width="{LW}"/><ellipse cx="1090" cy="930" rx="80" ry="16" fill="#2b3a44" stroke="{INK}" stroke-width="{LW}"/>'
    return b


def flames(pid, t0, t1, base=(680, 960), n=6, s=1.0):
    """Flames in the hearth: each flicks its height on a seeded rhythm."""
    r = random.Random(sum(map(ord, pid)))
    out = ""
    for k in range(n):
        x = base[0] - 150 * s + k * 60 * s
        h = r.uniform(160, 260) * s; w = r.uniform(60, 90) * s
        col = ("#ff7a2e", "#ffb347", "#ffd36b")[k % 3]
        fid = f"{pid}-fl{k}"
        out += (f'<g id="{fid}" transform="translate({x:.0f},{base[1]}) scale(1,1) translate({-x:.0f},{-base[1]})">'
                f'<path d="M{x - w / 2:.0f},{base[1]} Q{x - w / 2:.0f},{base[1] - h * .5:.0f} {x:.0f},{base[1] - h:.0f} Q{x + w / 2:.0f},{base[1] - h * .5:.0f} {x + w / 2:.0f},{base[1]} Z" fill="{col}" opacity=".9"/>'
                f'<path d="M{x - w / 4:.0f},{base[1]} Q{x - w / 4:.0f},{base[1] - h * .3:.0f} {x:.0f},{base[1] - h * .55:.0f} Q{x + w / 4:.0f},{base[1] - h * .3:.0f} {x + w / 4:.0f},{base[1]} Z" fill="#fff2b0"/></g>')
        t = t0; prev = 1.0
        while t < t1:
            v = r.uniform(.7, 1.25)
            js(f'tl.set("#{fid}", {{attr: {{transform: "translate({x:.0f},{base[1]}) scale({r.uniform(.85, 1.1):.2f},{v:.2f}) translate({-x:.0f},{-base[1]})"}}}}, {t:.3f});')
            t += r.uniform(.07, .13)
    return out


def light_flicker(lid, t0, t1, lo=.75, hi=1.0, seed=5):
    r = random.Random(seed); t = t0
    while t < t1:
        js(f'tl.set("#{lid}", {{opacity: {r.uniform(lo, hi):.2f}}}, {t:.3f});'); t += r.uniform(.08, .15)


def sparks(pid, x, y, t, n=16, seed=0, up=(80, 260), spread=360, col="#ffd36b"):
    r = random.Random(seed)
    out = ""
    for k in range(n):
        sid = f"{pid}-sp{k}"
        out += f'<circle id="{sid}" cx="{x}" cy="{y}" r="{r.uniform(4, 8):.1f}" fill="{r.choice((col, "#fff2b0", "#ffb347"))}" opacity="0"/>'
        dx = r.uniform(-spread, spread); hgt = r.uniform(*up); d = r.uniform(.45, .85)
        js(f'tl.set("#{sid}", {{opacity: 1, attr: {{cx: {x}, cy: {y}}}}}, {t:.3f});')
        js(f'tl.to("#{sid}", {{attr: {{cx: {x + dx:.0f}}}, duration: {d:.2f}, ease: "none"}}, {t:.3f});')
        js(f'tl.to("#{sid}", {{attr: {{cy: {y - hgt:.0f}}}, duration: {d * .4:.2f}, ease: "power2.out"}}, {t:.3f});')
        js(f'tl.to("#{sid}", {{attr: {{cy: {y - hgt + r.uniform(200, 380):.0f}}}, duration: {d * .6:.2f}, ease: "power2.in"}}, {t + d * .4:.3f});')
        js(f'tl.to("#{sid}", {{opacity: 0, duration: .15}}, {t + d - .15:.3f});')
    return out


def embers(pid, t0, t1, n=26, seed=1, area=(300, 1100, 2100, 1000)):
    r = random.Random(seed)
    out = ""
    for k in range(n):
        eid = f"{pid}-em{k}"
        x = r.uniform(area[0], area[2]); y = r.uniform(area[1] - 300, area[1])
        out += f'<circle id="{eid}" cx="{x:.0f}" cy="{y:.0f}" r="{r.uniform(3, 6):.1f}" fill="#ffb347" opacity="{r.uniform(.4, .9):.2f}"/>'
        js(f'tl.fromTo("#{eid}", {{attr: {{cx: {x:.0f}, cy: {y:.0f}}}}}, {{attr: {{cx: {x + r.uniform(-120, 120):.0f}, cy: {y - r.uniform(400, 800):.0f}}}, duration: {t1 - t0:.2f}, ease: "none", immediateRender: false}}, {t0:.3f});')
    return out


def smoke(pid, x, y, t0, t1, n=8, seed=2, col="#d8d0c8"):
    r = random.Random(seed)
    out = ""
    for k in range(n):
        sid = f"{pid}-sm{k}"
        st = t0 + k * (t1 - t0) / n; d = r.uniform(1.4, 2.2)
        out += f'<circle id="{sid}" cx="{x}" cy="{y}" r="20" fill="url(#smokeg)" opacity="0"/>'
        js(f'tl.fromTo("#{sid}", {{opacity: .55, attr: {{r: 20, cx: {x + r.uniform(-20, 20):.0f}, cy: {y}}}}}, {{opacity: 0, attr: {{r: {r.uniform(70, 120):.0f}, cx: {x + r.uniform(-90, 90):.0f}, cy: {y - r.uniform(260, 420):.0f}}}, duration: {d:.2f}, ease: "power1.out", immediateRender: false}}, {st:.3f});')
    return out


# ---------------- characters ----------------
def monk(pid, x, y, s, pose, flip=False, light=1, expr="determined", props=None):
    f = Fig(pid, x, y, s, flip=flip, light=light)
    f.props = props or {}
    t = robe_torso(90, 118, "#d77a2a", "#a2541a", sash="#8c2a1a", light=light)
    reg_eyes(pid, 90)
    return f, f.build(pose, t, monk_head_d(pid, 90, expr, light), "#d77a2a", "#a2541a", "#5a3a22", "#3e2816",
                      robe_skirt=robe_skirt(90, 118, "#d77a2a", "#a2541a", light, .55), skin="#c98d66")


def victor(pid, x, y, s, pose, flip=False, light=1, expr="determined", arms_over_head=False, skirt=True):
    f = Fig(pid, x, y, s, flip=flip, light=light)
    t = robe_torso(90, 118, "#2f6b3f", "#1f4a2b", trim="#c9a24a", light=light)
    reg_eyes(pid, 90)
    h = face(pid, 90, expr, light=light, scar=True) + victor_hair_d(90, light)
    return f, f.build(pose, t, h, "#2f6b3f", "#1f4a2b", "#2a2622", "#1a1714", arms_over_head=arms_over_head,
                      robe_skirt=robe_skirt(90, 118, "#2f6b3f", "#1f4a2b", light, .7) if skirt else None)


def place_y(foot, s):
    return foot - s * (90 * 3.3 + 90 * 1.5 + 90 * 1.45 + 90 * .6 * .5)


# hammer poses for the monk (he faces left, so his "R" arm is the one toward the anvil)
UP = {"armL": (-20, 40), "armR": (160, 200), "legL": (-10, -4), "legR": (12, 6), "lean": -4, "head": 6}
LEGS = {"armL": (-20, 45), "legL": (-10, -4), "legR": (12, 6), "lean": 8, "head": -8}


def hit_pose(a1):
    return {**LEGS, "armR": (a1, 90 - LEGS["lean"])}


def shot_a(cam):
    """Forge wide: the monk hammers the hot metal on the anvil, Victor watches from the right."""
    pid = "a"
    s = .9
    ax, ay = ANVIL
    target = (ax - 40, ay - 46 - 34)       # top of the glowing slab on the anvil
    my = place_y(1010, s)
    m, _ = monk("am", 0, my, s, UP, flip=True, props={"R": hammer_prop()})
    a1 = solve(m, "R", hit_pose, FACE, target[1], 20, 120)
    HIT = hit_pose(a1)
    hx0, _ = m.fk_hand("R", HIT, FACE)
    mx = target[0] - hx0
    m, msvg = monk("am", mx, my, s, UP, flip=True, light=1, props={"R": hammer_prop()})
    hx, hy = m.fk_hand("R", HIT, FACE)
    print(f"  strike: arm {a1:.1f}, face at ({hx:.0f},{hy:.0f}) target {target}")
    mask_y = hy + 34
    v, vsvg = victor("av", 2120, place_y(1030, .95), .95, {"armL": (-10, -4), "armR": (8, 30), "legL": (-6, -3), "legR": (8, 4), "head": -6}, flip=True, light=1)
    b = forge_set(pid)
    b += f'<rect id="a-light" width="{SW}" height="{SH}" fill="url(#forgelight)"/>'
    b += flames(pid, T_A, T_B)
    b += f'<g transform="translate({hx + 30:.0f},{mask_y:.0f}) scale(1,.16)">{hot_mask_d("am-mask", .46, 0)}</g>'
    b += FG_MARK + msvg + vsvg
    am, av = Anim(m), Anim(v)
    strikes = []
    t = T_A + .55
    while t + .7 < T_B - .1:
        am.pose(UP, t, .38, "power2.out")
        am.pose(HIT, t + .46, .16, "power3.in")
        hit = t + .62
        strikes.append(hit)
        b += sparks(f"a-s{len(strikes)}", round(hx), round(hy), hit, 16, len(strikes))
        js(f'tl.fromTo("#am-mask-glow", {{attr: {{r: 420}}}}, {{attr: {{r: 260}}, duration: .35, ease: "power2.out", immediateRender: false}}, {hit:.3f});')
        t += .78
    av.breathe(T_A, T_B, 1.0, 2.8)
    av.blink(T_A + 1.9); av.blink(T_A + 4.4)
    av.pose({"head": -2}, T_A + 2.6, 1.2, "sine.inOut")
    b += embers(pid, T_A, T_B, 24, 4)
    b += f'<rect width="{SW}" height="{SH}" fill="url(#vign)"/>'
    light_flicker("a-light", T_A, T_B, seed=11)
    cam_tween(cam, (1.0, .5, .55), (1.12, .52, .6), T_A, T_B - T_A)
    return b, strikes


def shot_b(cam):
    """The mask comes out of the fire on the monk's tongs; Victor walks in and reaches for it."""
    pid = "b"
    s = .9
    LEGS_B = {"armL": (-25, 20), "legL": (-12, -4), "legR": (14, 6), "head": 8}
    inf = lambda a1: {**LEGS_B, "armR": (a1, a1 - 8), "lean": 9, "head": 14}          # tongs down in the coals
    out = lambda a1: {**LEGS_B, "armR": (a1, a1 + 28), "lean": -3, "head": -2}         # held up, out of the fire
    mk = hot_mask_d("bm-mask", .42, 100)
    my = place_y(1010, s)
    m, _ = monk("bm", 0, my, s, inf(50), props={"R": tongs_prop(mk)})
    INF = inf(solve(m, "R", inf, (0, 400), 925, 20, 80))
    OUT = out(solve(m, "R", out, (0, 400), 560, 40, 110))
    mx = FORGE_MOUTH[0] - m.fk_hand("R", INF, (0, 400))[0]
    m, msvg = monk("bm", mx, my, s, INF, expr="worried", props={"R": tongs_prop(mk)})
    held = m.fk_hand("R", OUT, (0, 400))
    print(f"  tongs: monk at {mx:.0f}, in fire {m.fk_hand('R', INF, (0, 400))}, held {held}")
    WALK1 = {"armL": (-20, -8), "armR": (22, 35), "legL": (-24, -6), "legR": (20, 4), "head": 0}
    WALK2 = {"armL": (20, 35), "armR": (-20, -8), "legL": (20, 4), "legR": (-24, -6), "head": 0}
    REACH = {"armL": (-12, -6), "armR": (96, 92), "legL": (-10, -4), "legR": (14, 6), "lean": 5, "head": -4}
    vs = .95
    vy = place_y(1030, vs)
    v, _ = victor("bv", 0, vy, vs, WALK1, flip=True)
    vx1 = held[0] + 150 - v.fk_hand("R", REACH)[0]       # stop with his hand just short of the hot mask
    v, vsvg = victor("bv", 2350, vy, vs, WALK1, flip=True, expr="determined")
    b = forge_set(pid)
    b += f'<rect id="b-light" width="{SW}" height="{SH}" fill="url(#forgelight)"/>'
    b += flames(pid, T_B, T_C)
    b += FG_MARK + msvg + vsvg
    am, av = Anim(m), Anim(v)
    t_pull = T_B + .75
    am.pose(OUT, t_pull, 1.6, "power2.inOut")
    b += smoke("b-sm", round(held[0]), round(held[1] - 60), t_pull + 1.4, T_C - 1.8, 8, 3)
    js(f'tl.fromTo("#bm-mask-glow", {{attr: {{r: 330}}}}, {{attr: {{r: 230}}, duration: .5, ease: "sine.inOut", repeat: 7, yoyo: true, immediateRender: false}}, {t_pull + 1.7:.3f});')
    am.blink(T_B + 3.2)
    am.pose({"head": 4}, T_B + 4.4, .8, "sine.inOut")      # he looks up at the boy coming in
    # Victor walks in (a stride every .4 s) and reaches
    w0, w1 = T_B + 3.0, T_B + 5.6
    av.move(2350, vx1, vy, w0, w1 - w0, "power1.out")
    t = w0; k = 0
    while t < w1 - .1:
        av.pose(WALK2 if k % 2 == 0 else WALK1, t, .4, "sine.inOut"); t += .4; k += 1
    av.pose(REACH, w1, .7, "power2.out")
    av.blink(T_B + 6.3)
    b += embers(pid, T_B, T_C, 22, 5)
    b += f'<rect width="{SW}" height="{SH}" fill="url(#vign)"/>'
    light_flicker("b-light", T_B, T_C, seed=12)
    cam_tween(cam, (1.2, .36, .6), (1.32, .4, .56), T_B, T_C - T_B)
    return b, t_pull, w0


def shot_c(cam):
    """Close-up: he raises the glowing mask and puts it on. Steam."""
    pid = "c"
    s = 2.3
    HOLD = {"armL": (-14, 60), "armR": (14, -60), "legL": (-6, -3), "legR": (6, 3), "head": 0}
    ON = {"armL": (-28, 150), "armR": (28, -150), "legL": (-6, -3), "legR": (6, 3), "head": -4, "lean": -2}
    v, vsvg = victor("cv", 1200, 330, s, HOLD, light=-1, expr="determined", arms_over_head=True, skirt=False)
    # where his hands are: hold the mask between them, then on his face
    hl = v.fk_hand("L", HOLD); hr = v.fk_hand("R", HOLD)
    m0 = ((hl[0] + hr[0]) / 2, (hl[1] + hr[1]) / 2 - 40)
    m1 = (1200, 330 + s * 10)
    b = f'<rect width="{SW}" height="{SH}" fill="#140a06"/><circle cx="600" cy="700" r="900" fill="url(#hotglow)" opacity=".8"/>'
    b += f'<circle cx="1200" cy="600" r="700" fill="url(#forgelight)"/>'
    b += FG_MARK + vsvg
    b += f'<g id="cm-pos" transform="translate({m0[0]:.0f},{m0[1]:.0f}) scale(1.35)">{hot_mask_d("cm-mask", 1.0, 0)}</g>'
    av = Anim(v)
    t_up = T_C + .65
    av.blink(T_C + .3)
    av.pose(ON, t_up, 1.05, "power2.inOut")
    tw_attr("cm-pos", f"translate({m0[0]:.0f},{m0[1]:.0f}) scale(1.35)", f"translate({m1[0]:.0f},{m1[1]:.0f}) scale(1.75)", t_up, 1.05)
    on = t_up + 1.05
    js(f'tl.to("#cm-mask-cool", {{opacity: .9, duration: .75, ease: "power1.out"}}, {on:.3f});')
    js(f'tl.to("#cm-mask-glow", {{opacity: 0, duration: .9, ease: "power1.out"}}, {on:.3f});')
    b += smoke("c-st", 1200, 120, on, on + .9, 10, 6, "#f4efe6")
    b += sparks("c-sp", 1200, 420, on, 22, 9, (120, 380), 600)
    b += f'<rect width="{SW}" height="{SH}" fill="url(#vign)"/>'
    cam_tween(cam, (1.0, .5, .45), (1.1, .5, .38), T_C, T_D - T_C)
    return b, on


DOOM_DEFS = """
<linearGradient id="steel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d9dee2"/><stop offset=".45" stop-color="#a9b1b7"/><stop offset="1" stop-color="#5d666d"/></linearGradient>
<linearGradient id="steelv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9c0c5"/><stop offset="1" stop-color="#5d666d"/></linearGradient>
<linearGradient id="hoodg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3f8a52"/><stop offset=".5" stop-color="#2c6b3d"/><stop offset="1" stop-color="#173d22"/></linearGradient>
<linearGradient id="cloakg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#245a33"/><stop offset="1" stop-color="#0e2416"/></linearGradient>
<radialGradient id="wallglow" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#1d3a2a"/><stop offset="1" stop-color="#05070c"/></radialGradient>"""


def doom_bust(cx, cy):
    """Doom, chest-up: green hood and cloak, steel mask with rivets and seams, armoured shoulders, gold clasps."""
    g = f'<g transform="translate({cx},{cy})">'
    # cloak and shoulders
    g += f'<path d="M-760,800 L-600,330 Q-420,250 0,250 Q420,250 600,330 L760,800 Z" fill="url(#cloakg)" stroke="{INK}" stroke-width="{LW}"/>'
    g += f'<path d="M-280,300 L280,300 L330,800 L-330,800 Z" fill="#2f6b3f" stroke="{INK}" stroke-width="{LW}"/>'
    g += f'<path d="M0,300 L0,800" stroke="#1f4a2b" stroke-width="10"/><path d="M-280,300 L-330,800 L-200,800 Z" fill="#1f4a2b" opacity=".6"/>'
    for sx in (-1, 1):   # pauldrons, three lames each
        for k in range(3):
            y = 330 + k * 70
            g += (f'<path d="M{sx * 250},{y} Q{sx * 470},{y - 90 + k * 10} {sx * 640},{y + 40} L{sx * 620},{y + 110} Q{sx * 460},{y + 20 + k * 10} {sx * 260},{y + 80} Z" '
                  f'fill="url(#steelv)" stroke="{INK}" stroke-width="{LW}" stroke-linejoin="round"/>')
            g += f'<path d="M{sx * 300},{y + 18} Q{sx * 460},{y - 55 + k * 10} {sx * 590},{y + 40}" stroke="#e6eaed" stroke-width="7" opacity=".55" fill="none" stroke-linecap="round"/>'
            g += "".join(f'<circle cx="{sx * (330 + j * 120)}" cy="{y + 50 - j * 12 + k * 2}" r="9" fill="#5b6268" stroke="{INK}" stroke-width="3"/>' for j in range(3))
        g += f'<circle cx="{sx * 245}" cy="330" r="46" fill="#c9a24a" stroke="{INK}" stroke-width="{LW}"/><circle cx="{sx * 245}" cy="330" r="22" fill="#8a6a2a"/><circle cx="{sx * 255}" cy="318" r="9" fill="#fff3c4" opacity=".8"/>'
    g += f'<path d="M-200,345 Q0,420 200,345" fill="none" stroke="#c9a24a" stroke-width="12" stroke-dasharray="22 10"/>'
    # hood
    g += f'<path d="M-330,330 L-345,-80 Q-345,-470 0,-480 Q345,-470 345,-80 L330,330 Q170,290 0,300 Q-170,290 -330,330 Z" fill="url(#hoodg)" stroke="{INK}" stroke-width="{LW}"/>'
    g += f'<path d="M-300,-200 Q-280,-430 -60,-462 M290,-120 Q300,-300 200,-400 M-320,200 Q-300,0 -310,-120" stroke="#173d22" stroke-width="9" fill="none" stroke-linecap="round"/>'
    g += f'<path d="M-318,-160 Q-305,-420 -40,-458" stroke="#7dff9e" stroke-width="8" opacity=".35" fill="none" stroke-linecap="round"/>'
    g += f'<path d="M-250,300 L-250,-150 Q-245,-370 0,-375 Q245,-370 250,-150 L250,300 Z" fill="#081209"/>'
    # mask
    sh = "M-195,-215 Q-205,-290 0,-300 Q205,-290 195,-215 L190,90 Q180,205 0,240 Q-180,205 -190,90 Z"
    g += f'<g id="d-head">'
    g += f'<path d="{sh}" fill="url(#steel)" stroke="{INK}" stroke-width="{LW * 1.2}"/>'
    g += f'<path d="M60,-295 Q200,-285 195,-215 L190,90 Q180,205 40,236 Q140,100 60,-295 Z" fill="#4b5359" opacity=".45"/>'
    g += f'<path d="M-180,-130 Q0,-165 180,-130" stroke="{INK}" stroke-width="6" fill="none"/>'                         # brow ridge
    g += f'<path d="M-185,40 Q-120,55 -95,170 M185,40 Q120,55 95,170" stroke="{INK}" stroke-width="5" fill="none"/>'      # cheek plates
    g += f'<path d="M0,-290 L0,-150 M-28,-60 L0,40 L28,-60" stroke="{INK}" stroke-width="5" fill="none" stroke-linejoin="round"/>'
    g += f'<path d="M-12,-285 L-12,-160" stroke="#eef2f4" stroke-width="8" opacity=".6" stroke-linecap="round"/>'
    eye_d = lambda sx: f"M{sx * 30},-85 L{sx * 150},-100 L{sx * 145},-62 L{sx * 35},-55 Z"
    g += "".join(f'<path d="{eye_d(sx)}" fill="#0b0d10" stroke="{INK}" stroke-width="4"/>' for sx in (-1, 1))
    g += f'<path d="M-95,125 L95,125" stroke="{INK}" stroke-width="12" stroke-linecap="round"/>'
    g += "".join(f'<path d="M{x},145 L{x},185" stroke="{INK}" stroke-width="6" stroke-linecap="round"/>' for x in (-60, -30, 0, 30, 60))
    g += "".join(f'<circle cx="{x}" cy="{y}" r="11" fill="#6f777c" stroke="{INK}" stroke-width="4"/><circle cx="{x - 3}" cy="{y - 3}" r="4" fill="#eef2f4" opacity=".8"/>'
                 for x, y in ((-165, -230), (165, -230), (-172, -20), (172, -20), (-150, 150), (150, 150)))
    g += f'<path d="M95,-20 l38,52 M-120,40 l32,-14 M60,180 l20,-30" stroke="#4b5359" stroke-width="5" stroke-linecap="round"/>'  # scratches
    g += f'<path d="M-150,-265 Q-80,-292 -20,-282" stroke="#fff" stroke-width="12" opacity=".4" fill="none" stroke-linecap="round"/>'
    # the eyes ignite
    g += (f'<g id="d-eyes" opacity="0">' + "".join(f'<path d="{eye_d(sx)}" fill="#ffe27a"/>' for sx in (-1, 1))
          + "".join(f'<circle cx="{sx * 90}" cy="-78" r="150" fill="url(#eyeglow)"/>' for sx in (-1, 1))
          + f'<path d="M-330,-78 L330,-78" stroke="#fff3b0" stroke-width="5" opacity=".7" stroke-linecap="round"/></g>')
    g += '</g></g>'
    return g


def shot_d(cam):
    """Doom: the eyes light up."""
    cx, cy = 1200, 560
    b = f'<defs>{DOOM_DEFS}</defs><rect width="{SW}" height="{SH}" fill="url(#wallglow)"/>'
    r = random.Random(21)
    for row in range(22):  # dim castle stones behind him
        for k in range(12):
            x = k * 220 + (0 if row % 2 else 110) - 110; y = row * 64
            b += f'<rect x="{x + 5}" y="{y + 5}" width="210" height="54" rx="8" fill="#0d1a14" opacity="{r.uniform(.35, .75):.2f}"/>'
    b += f'<circle cx="{cx}" cy="{cy - 40}" r="820" fill="url(#doomglow)"/>'
    b += FG_MARK + doom_bust(cx, cy)
    b += f'<rect width="{SW}" height="{SH}" fill="url(#vign)"/>'
    ign = T_D + .45
    js(f'tl.fromTo("#d-eyes", {{opacity: 0}}, {{opacity: 1, duration: .25, ease: "power3.in", immediateRender: false}}, {ign:.3f});')
    js(f'tl.to("#d-eyes", {{opacity: .8, duration: .6, ease: "sine.inOut", repeat: 3, yoyo: true}}, {ign + .3:.3f});')
    tw_attr("d-head", f"rotate(-2, 0, 200) translate(0,8)", f"rotate(1.5, 0, 200) translate(0,-6)", T_D, END - T_D, "sine.inOut")
    cam_tween(cam, (1.45, .5, .42), (1.18, .5, .46), T_D, END - T_D, "power2.out")
    return b, ign


FG_MARK = ""


def img_cam(scale, fx, fy):
    x = W / 2 - fx * W * scale; y = H / 2 - fy * H * scale
    x = min(0, max(W - W * scale, x)); y = min(0, max(H - H * scale, y))
    return {"x": round(x, 1), "y": round(y, 1), "scale": scale}


def cam_tween(cam, a, b, t, d, ease="power1.inOut"):
    js(f'tl.fromTo("#{cam}", {json.dumps(img_cam(*a))}, {{...{json.dumps(img_cam(*b))}, duration: {d:.3f}, ease: "{ease}", immediateRender: false}}, {t:.3f});')


def clip(cid, cam, svgbody, t0, t1, z=1):
    return (f'<div id="{cid}" class="clip full" data-start="{t0:.3f}" data-duration="{t1 - t0:.3f}" data-track-index="{z}" style="z-index:{z}">'
            f'<div id="{cam}" class="cam"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {SW} {SH}" width="{W}" height="{H}">{DEFS}{svgbody}</svg></div></div>')


def captions(t_off):
    words = json.loads((DOOM / "vo" / "07_mask" / "voiceover" / "words.json").read_text())
    script = ["You have them forge a suit of armor.", "And a mask, to hide your face forever.",
              "When the mask finally comes out of the fire,", "still glowing hot…", "you don't wait", "for it to cool.", "You put it on."]
    toks = [w for line in script for w in line.split()]
    assert len(toks) == len(words), (len(toks), len(words))
    html, k, n = [], 0, 0
    for line in script:
        ws = line.split()
        grp = []
        for i in range(0, len(ws), 5):
            grp.append(ws[i:i + 5])
        for gw in grp:
            st = words[k][1] + t_off; en = words[k + len(gw) - 1][2] + t_off
            nxt = words[k + len(gw)][1] + t_off if k + len(gw) < len(words) else en + .4
            spans = []
            for j, w in enumerate(gw):
                sid = f"cw{n}"; n += 1
                spans.append(f'<span id="{sid}" class="cw">{w.upper()}</span>')
                js(f'tl.set("#{sid}", {{color: "#ffd84a"}}, {words[k + j][1] + t_off:.3f});')
                if j + 1 < len(gw):
                    js(f'tl.set("#{sid}", {{color: "#ffffff"}}, {words[k + j + 1][1] + t_off - .001:.3f});')
            gid = f"cg{n}"
            html.append(f'<div id="{gid}" class="clip full" data-start="{st:.3f}" data-duration="{min(nxt, en + .6) - st:.3f}" data-track-index="9" style="z-index:9"><div class="cap">{" ".join(spans)}</div></div>')
            k += len(gw)
    return "\n".join(html)


def build():
    (HERE / "assets").mkdir(exist_ok=True)
    shutil.copy(DOOM / "film" / "assets" / "gsap.min.js", HERE / "assets" / "gsap.min.js")
    a, strikes = shot_a("camA")
    b, t_pull, w0 = shot_b("camB")
    c, on = shot_c("camC")
    d, ign = shot_d("camD")
    clips = [clip("shotA", "camA", a, T_A, T_B), clip("shotB", "camB", b, T_B, T_C), clip("shotC", "camC", c, T_C, T_D), clip("shotD", "camD", d, T_D, END)]
    # white-hot flash on the cut to Doom, black at the end
    clips.append(f'<div id="flash" class="clip full" data-start="{T_D:.3f}" data-duration="0.5" data-track-index="5" style="z-index:5;background:#fff3d0"></div>')
    js(f'tl.fromTo("#flash", {{opacity: 1}}, {{opacity: 0, duration: .45, ease: "power2.in", immediateRender: false}}, {T_D:.3f});')
    clips.append(f'<div id="fadeout" class="clip full" data-start="{END - .7:.3f}" data-duration=".7" data-track-index="6" style="z-index:6;background:#000"></div>')
    js(f'tl.fromTo("#fadeout", {{opacity: 0}}, {{opacity: 1, duration: .6, ease: "power1.in", immediateRender: false}}, {END - .7:.3f});')
    caps = captions(V)
    # audio: narration, the score at the same point of the film, synthesised sound effects
    aud = HERE / "assets"
    shutil.copy(DOOM / "vo" / "07_mask" / "voiceover" / "voiceover.wav", aud / "vo.wav")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-ss", "271.95", "-t", f"{END:.2f}", "-i", str(DOOM / "film" / "assets" / "audio" / "bed.wav"),
                    "-af", f"afade=t=in:d=0.8,afade=t=out:st={END - 1.2:.2f}:d=1.2", str(aud / "bed.wav")], check=True)
    ev = [[h, "clang", 0, -10] for h in strikes] + [[0, "crackle", T_C, -4], [t_pull + .3, "hiss", 0, -16], [w0 + 2.0, "shimmer", 0, -20],
          [on, "hiss", 0, -6], [T_D, "boom", 0, -16], [ign, "braam", 0, -4]]
    (HERE / ".sfx.json").write_text(json.dumps({"total": END, "events": ev}))
    subprocess.run([str(DOOM.parents[1] / "whatif" / ".venv-qwen" / "bin" / "python"), str(DOOM / "film" / "sfx.py"), str(HERE / ".sfx.json"), str(aud / "sfx.wav")], check=True)
    audio = (f'<audio id="vo" class="clip" src="assets/vo.wav" data-start="{V}" data-duration="15.383" data-track-index="20" data-volume="1"></audio>'
             f'<audio id="bed" class="clip" src="assets/bed.wav" data-start="0" data-duration="{END:.3f}" data-track-index="21" data-volume="0.14"></audio>'
             f'<audio id="sfx" class="clip" src="assets/sfx.wav" data-start="0" data-duration="{END:.3f}" data-track-index="22" data-volume="0.55"></audio>')
    html = PAGE.replace("%DUR%", f"{END:.3f}").replace("%CLIPS%", "\n".join(clips) + "\n" + caps + "\n" + audio).replace("%JS%", "\n".join(JS))
    (HERE / "index.html").write_text(html)
    if not (HERE / "meta.json").exists():
        (HERE / "meta.json").write_text(json.dumps({"id": "doom-sample", "name": "doom-sample"}))
    print(f"sample {END}s, strikes {len(strikes)}, tweens {len(JS)}")


def film_parts(off, end):
    """The forge sequence for the full film: (html, js lines, sfx events) with every time shifted by off,
    ending at `end`, and every id prefixed so it cannot clash with the rest of the film."""
    import re
    global T_A, T_B, T_C, T_D, END, JS
    T_A, T_B, T_C, T_D, END = off, 6.25 + off, 13.2 + off, 15.85 + off, end
    JS = []
    EYES.clear()
    a, strikes = shot_a("camA")
    b, t_pull, w0 = shot_b("camB")
    c, on = shot_c("camC")
    d, ign = shot_d("camD")
    clips = [clip("shotA", "camA", a, T_A, T_B), clip("shotB", "camB", b, T_B, T_C), clip("shotC", "camC", c, T_C, T_D), clip("shotD", "camD", d, T_D, END)]
    clips.append(f'<div id="flash" class="clip full" data-start="{T_D:.3f}" data-duration="0.5" data-track-index="5" style="z-index:5;background:#fff3d0"></div>')
    js(f'tl.fromTo("#flash", {{opacity: 1}}, {{opacity: 0, duration: .45, ease: "power2.in", immediateRender: false}}, {T_D:.3f});')
    clips.append(f'<div id="fadeout" class="clip full" data-start="{END - .6:.3f}" data-duration=".6" data-track-index="6" style="z-index:6;background:#000"></div>')
    js(f'tl.fromTo("#fadeout", {{opacity: 0}}, {{opacity: 1, duration: .5, ease: "power1.in", immediateRender: false}}, {END - .6:.3f});')
    ev = [[h, "clang", 0, -10] for h in strikes] + [[T_A, "crackle", T_C - T_A, -4], [t_pull + .3, "hiss", 0, -16], [w0 + 2.0, "shimmer", 0, -20],
          [on, "hiss", 0, -6], [T_D, "boom", 0, -16], [ign, "braam", 0, -4]]
    html = "\n".join(clips)
    ids = set(re.findall(r'id="([^"]+)"', html))
    html = re.sub(r'id="([^"]+)"', r'id="fx-\1"', html)
    html = re.sub(r'url\(#([^)]+)\)', r'url(#fx-\1)', html)
    lines = [re.sub(r'"#([A-Za-z][\w-]*)', lambda mm: f'"#fx-{mm.group(1)}' if mm.group(1) in ids else mm.group(0), j) for j in JS]
    return html, lines, ev


PAGE = """<!doctype html>
<html lang="en"><head><meta charset="UTF-8"/><meta name="viewport" content="width=1920, height=1080"/>
<script src="assets/gsap.min.js"></script>
<style>
* { margin: 0; padding: 0; box-sizing: border-box; }
html, body { width: 1920px; height: 1080px; overflow: hidden; background: #000; }
#root { position: relative; width: 1920px; height: 1080px; overflow: hidden; background: #000; font-family: Montserrat, sans-serif; }
.full { position: absolute; inset: 0; }
.cam { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; transform-origin: 0 0; }
.cam svg { display: block; }
.cap { position: absolute; left: 160px; right: 160px; bottom: 92px; text-align: center; font-weight: 900; font-size: 66px; line-height: 1.12; color: #fff;
  text-shadow: 0 5px 0 #000, 3px 3px 0 #000, -3px 3px 0 #000, 3px -3px 0 #000, -3px -3px 0 #000, 0 0 22px rgba(0, 0, 0, .6); }
.cw { display: inline-block; }
.tag { position: absolute; left: 96px; top: 72px; background: #c8102e; color: #fff; font-weight: 900; font-size: 40px; letter-spacing: .08em; padding: 12px 26px; border-radius: 10px; }
</style></head>
<body>
<div id="root" data-composition-id="main" data-start="0" data-duration="%DUR%" data-width="1920" data-height="1080">
<div id="tagclip" class="clip full" data-start="0" data-duration="13.2" data-track-index="8" style="z-index:8"><div class="tag">TIBET</div></div>
%CLIPS%
</div>
<script>
window.__timelines = window.__timelines || {};
const tl = gsap.timeline({ paused: true });
%JS%
window.__timelines["main"] = tl;
</script>
</body></html>
"""

if __name__ == "__main__":
    build()
