"""Every illustration in "What if Wanda was your mom?", built from the Doom film's kit plus cast.py.
  python3 scenes.py OUTDIR   -> OUTDIR/<name>.svg + <name>.json (the rigged figures in the animated layer)
"""
import math
import random
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from cast import *  # noqa: F401,F403  (also brings in the Doom kit)
sys.path.insert(0, str(HERE.parents[1] / "doom" / "art"))
from scenes import (robot, house, castle, mephisto, hellscape, throne, planet, rubble, city, rays, light_beam,  # noqa: E402
                    sparkle_field, place, doom_y, hero, explosion, worlds, kid, FG)

NIGHT = ("#0f1a33", "#2c3f63")
DUSK = ("#3a2a4f", "#d07a4f")
BLUE = "#58b4ff"       # Billy's magic
BLUE_L = "#c8e8ff"
GOLD = "#ffd36b"


def fy(y_feet, s, child=False):
    return y_feet - s * 90 * (4.7 if child else 6.45)


def glow(x, y, rr, col, op=.16):
    return f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{rr:.0f}" fill="{col}" opacity="{op}"/>'


def floor(y, col, lines_col=None, n=5):
    b = rect(0, y, W, H - y, col)
    if lines_col:
        b += "".join(line(0, y + 40 + i * (H - y) / n, W, y + 40 + i * (H - y) / n, 4, lines_col) for i in range(n))
    return b


def wall(col, y=1000):
    return rect(0, 0, W, y, col)


def window(x, y, w, h, sky_col="#13203a", frame="#f4efe6", moon_=True, seed=11):
    b = rect(x, y, w, h, sky_col, 10)
    if moon_:
        b += stars(18, seed, y + h)[:0] + f'<circle cx="{x + w * .7:.0f}" cy="{y + h * .3:.0f}" r="{w * .1:.0f}" fill="#f3e7c0"/>'
    b += f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="10" fill="none" stroke="{frame}" stroke-width="26"/>'
    b += line(x + w / 2, y, x + w / 2, y + h, 18, frame) + line(x, y + h / 2, x + w, y + h / 2, 18, frame)
    return b


def curtains(x, y, w, h, col="#b3122a"):
    return (path(f"M{x - 60},{y - 40} L{x + w * .28},{y - 40} Q{x + w * .12},{y + h * .5} {x + w * .22},{y + h + 60} L{x - 60},{y + h + 60} Z", col)
            + path(f"M{x + w + 60},{y - 40} L{x + w * .72},{y - 40} Q{x + w * .88},{y + h * .5} {x + w * .78},{y + h + 60} L{x + w + 60},{y + h + 60} Z", col))


def crib(x, y, s=1, empty=False, glow_=False):
    b = rect(-260, -40, 520, 60, "#e9d7b5", 10) + rect(-260, -300, 520, 40, "#e9d7b5", 10)
    b += "".join(rect(-250 + i * 52, -280, 18, 250, "#f4efe6", 6) for i in range(10))
    b += rect(-290, -340, 40, 400, "#d9c39b", 10) + rect(250, -340, 40, 400, "#d9c39b", 10)
    if not empty:
        b = rect(-230, -120, 460, 90, "#9fc3e8", 30) + b
    if glow_:
        b = glow(0, -150, 320, HEX, .25) + b
    return g(b, x, y, s)


def mobile(x, y, s=1):
    b = line(0, 0, 0, 120, 5) + line(-150, 120, 150, 120, 6)
    for i, (dx, col) in enumerate(((-150, "#ffd36b"), (-50, "#ff9ab0"), (50, "#9fc3e8"), (150, "#b6e3a8"))):
        b += line(dx, 120, dx, 200 + (i % 2) * 40, 4) + f'<path d="M{dx},{190 + (i % 2) * 40} l18,30 l34,4 l-26,22 l8,34 l-34,-18 l-34,18 l8,-34 l-26,-22 l34,-4 Z" fill="{col}" stroke="{INK}" stroke-width="5"/>'
    return g(b, x, y, s)


def sofa(x, y, s=1, col="#7a5a8a"):
    b = rect(-420, -260, 840, 200, col, 40) + rect(-470, -160, 120, 230, shade(col, .85), 40) + rect(350, -160, 120, 230, shade(col, .85), 40)
    b += rect(-360, -120, 340, 120, tint(col, .15), 24) + rect(20, -120, 340, 120, tint(col, .15), 24) + rect(-420, 60, 40, 60, INK, 6) + rect(380, 60, 40, 60, INK, 6)
    return g(b, x, y, s)


def lamp(x, y, s=1, on=True):
    b = (glow(0, -520, 260, GOLD, .18) if on else "") + rect(-14, -460, 28, 460, "#3a2a22", 6) + path("M-110,-460 L110,-460 L70,-640 L-70,-640 Z", "#f4d9a0") + rect(-80, -16, 160, 24, "#3a2a22", 8)
    return g(b, x, y, s)


def shards(x, y, s=1, col="#ff5a2e"):
    """Two glowing soul fragments."""
    b = ""
    for dx, rot in ((-90, -14), (90, 16)):
        b += glow(dx, 0, 150, col, .22)
        b += g(path("M0,-120 L50,-20 L20,110 L-30,90 L-55,-10 Z", col) + flat("M0,-120 L50,-20 L20,110 L5,-10 Z", "#ffd36b", .6), dx, 0, 1, rot)
    return g(b, x, y, s)


def star_hole(r, tw):
    pts = " ".join(f"{(r * (.62 if i % 2 == 0 else .26)) * math.cos(math.radians(-90 + i * 36)):.1f},{r * 1.95 + (r * (.62 if i % 2 == 0 else .26)) * math.sin(math.radians(-90 + i * 36)):.1f}" for i in range(10))
    return f'<polygon points="{pts}" fill="#120608" stroke="{INK}" stroke-width="{LW}" stroke-linejoin="round"/><polygon points="{pts}" fill="#ff5a2e" opacity=".18"/>'


def claws(h):
    out = ""
    for hx, hy in h:
        out += glow(hx, hy, 70, "#ff5a2e", .25)
        for k in (-1, 0, 1):
            out += f'<path d="M{hx + k * 16:.0f},{hy + 10:.0f} q{k * 10},28 {k * 4 + 6},52" fill="none" stroke="#f4efe6" stroke-width="9" stroke-linecap="round"/>'
    return out


def pandemonium(x, y, s=1, expr="angry", pose="stand", flip=False, prop=None, old=False):
    """A man with demon arms and a star-shaped hole in his chest (an original rendering)."""
    return wperson(x, y, s, "#e3c3ae", "#2a1a1a" if not old else "#8a8580", "slick", "#7a1530" if not old else "#4a3a4a", "#1a0a10", "#1a0a10",
                   expr, pose, flip, sleeve="#3a0a2a", front_extra=star_hole, prop=prop or claws, kind="pandemonium",
                   back_extra=cape("#1a0a10", "#3a0a2a", 5.2) if not old else None)


def iron_lad(x, y, s=1, expr="determined", pose="stand", flip=False, prop=None):
    def plate(r):
        return (path(f"M{-r * 1.08},{-r * .2} Q{-r * 1.15},{-r * 1.25} 0,{-r * 1.22} Q{r * 1.15},{-r * 1.25} {r * 1.08},{-r * .2} L{r * .95},{-r * .35} Q0,{-r * .62} {-r * .95},{-r * .35} Z", "#3a5a7a")
                + rect(-r * .75, -r * .32, r * 1.5, r * .14, "#8ad8ff", 5))
    return wperson(x, y, s, SKIN_K, None, None, "#3a5a7a", "#2a3a4a", "#1a2a3a", expr, pose, flip, head_extra=plate, front_extra=lambda r, tw: glow(0, r * 1.8, r * .35, "#8ad8ff", .8),
                   sleeve="#4a6a8a", belt="#8ad8ff", kind="ironlad", prop=prop)


def patriot(x, y, s=1, expr="determined", pose="stand", flip=False, prop=None):
    star = lambda r, tw: f'<path d="M0,{r * 1.4} l{r * .14},{r * .3} l{r * .32},{r * .04} l{-r * .24},{r * .22} l{r * .08},{r * .32} l{-r * .3},{-r * .16} l{-r * .3},{r * .16} l{r * .08},{-r * .32} l{-r * .24},{-r * .22} l{r * .32},{-r * .04} Z" fill="#f4efe6" stroke="{INK}" stroke-width="{LW * .7}"/>'
    return wperson(x, y, s, "#9a6a4a", "#1a1410", "short", "#2a4a8a", "#2a4a8a", "#b3122a", expr, pose, flip, front_extra=star, belt="#b3122a", kind="patriot", prop=prop)


def archer(x, y, s=1, expr="smile", pose="stand", flip=False, prop=None):
    return wperson(x, y, s, SKIN_W, "#2a1a14", "long", "#5a2a7a", "#2a1a3a", "#1a1a1a", expr, pose, flip, female=True, kind="kate", prop=prop,
                   back_extra=lambda r, tw: path(f"M{tw * .7},{r * 1.0} Q{tw * 1.6},{r * 2.6} {tw * .8},{r * 4.2}", "none") + line(tw * .7, r * 1.0, tw * .8, r * 4.2, 4, "#e1b13c"))


def alien(x, y, s=1, kind="kree", expr="neutral", pose="stand", flip=False, prop=None):
    if kind == "kree":
        return wperson(x, y, s, "#6a8ad8", "#1a1a2a", "short", "#2a5a3a", "#1a2a2a", "#1a1a1a", expr, pose, flip, kind="kree", prop=prop, belt="#e1b13c", collar="#e1b13c")
    return wperson(x, y, s, "#6ab86a", None, None, "#4a2a6a", "#2a1a3a", "#1a1a1a", expr, pose, flip, kind="skrull", prop=prop, collar="#9a5aaa",
                   head_extra=lambda r: "".join(f'<path d="M{sx * r * .3},{r * .15} q{sx * r * .1},{r * .3} {sx * r * .05},{r * .55}" fill="none" stroke="{shade("#6ab86a", .65)}" stroke-width="{LW * .7}" stroke-linecap="round"/>' for sx in (-1, 1)))


def baba_yaga(x, y, s=1, expr="angry", pose="cast", flip=False, prop=None):
    def scarf(r):
        return path(f"M{-r * 1.15},{r * .2} Q{-r * 1.3},{-r * 1.35} 0,{-r * 1.32} Q{r * 1.3},{-r * 1.35} {r * 1.15},{r * .2} L{r * .95},{r * .05} Q{r * .9},{-r * .95} 0,{-r * .98} Q{-r * .9},{-r * .95} {-r * .95},{r * .05} Z", "#5a2a2a") + \
            path(f"M{-r * .1},{r * 1.0} q{r * .06},{r * .2} {r * .2},{r * .1}", "none")
    return wperson(x, y, s, "#d9c2a0", "#cfcac4", "long", "#3a2a2a", "#2a1a1a", "#1a1a1a", expr, pose, flip, female=True, robe=True,
                   head_extra=scarf, kind="babayaga", prop=prop or hands_hex("#c8f25a", 60))


def hut(x, y, s=1):
    """A hut on two bird legs."""
    b = ""
    for dx in (-90, 90):
        b += path(f"M{dx - 20},-20 L{dx - 40},220 L{dx - 120},300 L{dx - 60},300 L{dx - 20},250 L{dx},300 L{dx + 40},300 L{dx + 10},230 L{dx + 20},-20 Z", "#e0a33a")
    b += path("M-260,-20 L260,-20 L240,-420 L-240,-420 Z", "#5a3a22") + "".join(line(-250, -60 - i * 70, 250, -60 - i * 70, 5, "#3a2516") for i in range(5))
    b += path("M-320,-400 L0,-640 L320,-400 Z", "#3a4a2a") + rect(-80, -320, 160, 140, "#ffd36b", 10) + line(0, -320, 0, -180, 10, "#5a3a22")
    return g(glow(0, -250, 300, "#ffd36b", .12) + b, x, y, s)


def strings(x0, y0, pts, col="#c8f25a"):
    return "".join(f'<path d="M{x0},{y0} Q{(x0 + x) / 2},{min(y0, y) - 60} {x},{y}" fill="none" stroke="{col}" stroke-width="4" opacity=".9"/>' for x, y in pts)


def bolt_path(x0, y0, x1, y1, seed=1, col=BLUE, w=16):
    r = random.Random(seed)
    pts, n = [(x0, y0)], 7
    for i in range(1, n):
        t = i / n
        pts.append((x0 + (x1 - x0) * t + r.uniform(-50, 50), y0 + (y1 - y0) * t + r.uniform(-50, 50)))
    pts.append((x1, y1))
    d = "M" + " L".join(f"{a:.0f},{b:.0f}" for a, b in pts)
    return (f'<path d="{d}" fill="none" stroke="{col}" stroke-width="{w * 2.4}" opacity=".3" stroke-linejoin="round"/>'
            f'<path d="{d}" fill="none" stroke="{BLUE_L}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round"/>')


def hands_bolts(targets, seed=3):
    def f(h):
        out = ""
        for i, (hx, hy) in enumerate(h):
            tx, ty = targets[i % len(targets)]
            out += glow(hx, hy, 90, BLUE, .4) + bolt_path(hx, hy, tx, ty, seed + i)
        return out
    return f


def speed_lines(x, y, w=900, n=9, col="#e9edf2", seed=5, dir_=-1):
    r = random.Random(seed)
    return "".join(f'<path d="M{x},{y + r.uniform(-260, 260):.0f} l{dir_ * r.uniform(w * .4, w):.0f},0" stroke="{col}" stroke-width="{r.choice((8, 12, 18))}" opacity="{r.uniform(.35, .8):.2f}" stroke-linecap="round"/>' for _ in range(n))


def lockers(y=1000, n=12, col="#5a7a9a"):
    w = W / n
    return "".join(rect(i * w + 6, 260, w - 12, y - 260, col if i % 3 else shade(col, .85), 6) + rect(i * w + w * .7, 560, 14, 60, "#2a2e33", 4)
                   + "".join(line(i * w + w * .2, 320 + k * 26, i * w + w * .8, 320 + k * 26, 4, shade(col, .7)) for k in range(3)) for i in range(n))


def mansion(x, y, s=1, broken=False):
    b = rect(-700, -520, 1400, 520, "#e9e3d6") + path("M-760,-520 L0,-760 L760,-520 Z", "#7a8a9a")
    b += "".join(rect(-640 + i * 180, -460, 70, 460, "#f4efe6") for i in range(8))
    b += "".join(rect(-580 + i * 180, -400, 90, 140, "#2a3a5a" if not broken else "#ff6a3a", 6) for i in range(7))
    b += rect(-90, -220, 180, 220, "#5a3a22", 6)
    if broken:
        b += path("M-200,-760 L-60,-520 L-260,-300 L-80,-120 L-300,0 L-700,0 L-700,-520 Z", "#1a1416", 'opacity=".55"')
        b += explosion(150, -500, .8)
    return g(b, x, y, s)


def pool(x, y, w=1400, h=180):
    return rect(x - w / 2, y, w, h, "#5ab0e0", 30) + "".join(f'<path d="M{x - w / 2 + 80 + i * 160},{y + 60 + (i % 2) * 50} q40,-20 80,0" fill="none" stroke="#c8ecff" stroke-width="8" stroke-linecap="round"/>' for i in range(8))


def facility(dark=True):
    b = wall("#2a333c" if dark else "#7a8a96", 1050) + floor(1050, "#1a2026", "#2a333c", 3)
    b += "".join(rect(120 + i * 560, 200, 420, 700, "#131a20", 12) + f'<rect x="{120 + i * 560}" y="200" width="420" height="700" rx="12" fill="#8ad8ff" opacity=".08"/>'
                 + "".join(line(150 + i * 560 + k * 60, 210, 150 + i * 560 + k * 60, 890, 6, "#4a5a66") for k in range(7)) for i in range(4))
    b += rect(0, 120, W, 26, "#f4d94a") + rect(0, 146, W, 18, "#1a1a1a")
    return b


def table(x, y, w=1200, col="#6a4a32", cloth=None):
    b = rect(x - w / 2, y, w, 50, col, 10) + rect(x - w / 2 + 40, y + 50, 40, 260, shade(col, .8)) + rect(x + w / 2 - 80, y + 50, 40, 260, shade(col, .8))
    if cloth:
        b = rect(x - w / 2 - 20, y - 6, w + 40, 150, cloth, 14) + b[:0] + rect(x - w / 2 + 40, y + 140, 40, 170, shade(col, .8)) + rect(x + w / 2 - 80, y + 140, 40, 170, shade(col, .8))
    return b


def goblet(x, y, s=1, fumes=False):
    b = path("M-40,-120 L40,-120 Q40,-40 0,-20 Q-40,-40 -40,-120 Z", "#e1b13c") + rect(-6, -20, 12, 60, "#e1b13c") + rect(-36, 36, 72, 14, "#e1b13c", 6)
    if fumes:
        b = "".join(f'<path d="M{dx},-120 q30,-60 0,-120 q-30,-60 0,-120" fill="none" stroke="#7dff5a" stroke-width="14" opacity=".55" stroke-linecap="round"/>' for dx in (-14, 14)) + b
    return g(b, x, y, s)


def spaceship(x, y, s=1, rot=0, broken=False):
    b = path("M-320,0 Q-200,-130 160,-90 L330,0 L160,90 Q-200,130 -320,0 Z", "#8d9499") + path("M40,-60 Q150,-40 200,0 Q150,40 40,60 Z", "#8ad8ff")
    b += path("M-200,-80 L-320,-210 L-120,-100 Z", "#6f777c") + path("M-200,80 L-320,210 L-120,100 Z", "#6f777c")
    b += rect(-360, -30, 50, 60, "#ff9a3a" if not broken else "#3a3a3a", 10)
    if broken:
        b += "".join(f'<circle cx="{-360 - i * 50}" cy="{(i % 2) * 30 - 15}" r="{30 + i * 12}" fill="#5a5a5a" opacity="{.5 - i * .08:.2f}"/>' for i in range(5))
    return g(b, x, y, s, rot)


def chuppah(x, y, s=1):
    b = rect(-500, -900, 30, 900, "#e1b13c") + rect(470, -900, 30, 900, "#e1b13c")
    b += path("M-540,-900 Q0,-1020 540,-900 L540,-850 Q0,-960 -540,-850 Z", "#f4efe6")
    b += "".join(f'<circle cx="{-520 + i * 80}" cy="{-880 + abs(i - 6.5) * 8}" r="22" fill="{("#ff9ab0", "#c8e8ff", "#ffd36b")[i % 3]}" stroke="{INK}" stroke-width="5"/>' for i in range(14))
    return g(b, x, y, s)


def road(seed=7, col=GOLD):
    """A glowing road curling away into the dark."""
    b = f'<path d="M900,1350 Q700,1100 1100,950 Q1500,820 1150,700 Q900,610 1200,540" fill="none" stroke="{col}" stroke-width="260" opacity=".18" stroke-linecap="round"/>'
    b += f'<path d="M900,1350 Q700,1100 1100,950 Q1500,820 1150,700 Q900,610 1200,540" fill="none" stroke="{col}" stroke-width="90" opacity=".75" stroke-linecap="round"/>'
    b += f'<path d="M900,1350 Q700,1100 1100,950 Q1500,820 1150,700 Q900,610 1200,540" fill="none" stroke="#fff6d8" stroke-width="16" stroke-dasharray="30 40" stroke-linecap="round"/>'
    return b


def dark_woods(seed=3):
    r = random.Random(seed)
    b = sky("#0a0814", "#1f1430", f"woods{seed}") + stars(60, seed, 500)
    b += "".join(pine(x, 1250 + r.uniform(-60, 40), r.uniform(600, 950), "#120e1c") for x in list(range(-40, 700, 160)) + list(range(1700, 2500, 160)))
    return b


def ring_sparkle(x, y):
    return glow(x, y, 50, "#fff6d8", .6) + f'<path d="M{x},{y - 50} L{x + 10},{y - 10} L{x + 50},{y} L{x + 10},{y + 10} L{x},{y + 50} L{x - 10},{y + 10} L{x - 50},{y} L{x - 10},{y - 10} Z" fill="#fff6d8"/>'


def make():
    S = {}

    # ================= hook =================
    b = hellscape(4) + FG + mephisto(1200, 520, .95) + shards(1200, 1000, 1.05)
    S["h_devil"] = svg(b)

    b = wall("#2a2440") + floor(1050, "#3a2a2a", "#2a1e1e", 3) + window(1650, 220, 460, 540) + curtains(1650, 220, 460, 540, "#5a3a6a") + mobile(900, 0, 1.2) + FG
    b += crib(900, 1080, 1.25) + pandemonium(1650, fy(1280, .95), .95, "angry", pose="reach", flip=True)
    S["h_crib"] = svg(b)

    b = sky("#2b1f3a", "#4a2f4f", "hm") + FG + glow(650, 650, 520, HEX, .14) + glow(1750, 650, 520, GOLD, .12)
    b += wanda(650, fy(1280, .95), .95, "sad", pose="reach") + parent(1750, fy(1280, .95), .95, "smile", pose="carry", flip=True, prop=lambda h: baby((h[0][0] + h[1][0]) / 2, (h[0][1] + h[1][1]) / 2 - 40, .7))
    b += line(1200, 0, 1200, H, 14, "#f4efe6")
    S["h_twomoms"] = svg(b)

    b = sky("#1a2a22", "#3a4a3a", "hd") + castle(1200, 1000, 1.6, banner="#2f6b3f") + rect(0, 1150, W, 200, "#2a2a2a") + FG
    b += wperson(950, fy(1330, .85), .85, SKIN_W, WANDA_HAIR, "wavy", "#f4efe6", "#d9d0c4", "#c8bfb4", "neutral", "hold", False, female=True, robe=True, kind="wanda", collar="#2f6b3f")
    b += doom(1500, doom_y(1330, .68), .68, full=True, pose="stand", flip=True) + ring_sparkle(1040, fy(1330, .85) + 380)
    S["h_engaged"] = svg(b)

    b = wall("#e9d7b5") + floor(1080, "#b08a5a", "#9a7448", 3) + window(1600, 220, 520, 520, "#9fc3e8", moon_=False) + lamp(380, 1080, 1.1) + sofa(1200, 1100, 1.1, "#7a5a8a") + FG
    b += wanda(950, fy(1240, .85), .85, "smile", look="home", pose="hold") + vision(1450, fy(1240, .85), .85, "smile", flip=True, human=False)
    S["h_house"] = svg(b)

    b = sky("#120814", "#3a0a1e", "ht") + FG + glow(1200, 600, 700, HEX, .14) + hex_wisps(1200, 640, 8, 340, seed=4)
    b += wanda(1200, fy(1330, 1.05), 1.05, "determined", pose="cast", prop=hands_hex())
    S["h_title"] = svg(b)

    # ================= 01 wish =================
    b = sky("#3a1a2a", "#7a2a3a", "w1") + city(1150, "#2a1a24", 3) + FG + glow(1200, 560, 620, HEX, .16)
    b += wanda(1200, fy(1300, 1.0), 1.0, "determined", look="classic", pose="cast", prop=hands_hex()) + hex_wisps(1200, 760, 6, 300, seed=2)
    S["w_witch"] = svg(b)

    b = sky("#1a2a3a", "#3a5a6a", "w2") + stars(70, 4) + FG + glow(1200, 600, 600, "#f6d44a", .1)
    b += vision(1200, fy(1300, 1.0), 1.0, "neutral", pose="stand") + robot(420, 1300, .7) + robot(1980, 1300, .7)
    S["w_vision"] = svg(b)

    b = sky("#e9c7a5", "#f2e0c4", "w3") + rect(0, 1150, W, 200, "#7aa05a") + house(1750, 1150, 1.0, wall="#f4efe6", roof="#5a7a9a")
    b += "".join(f'<circle cx="{x}" cy="1120" r="60" fill="#5a8a4a" stroke="{INK}" stroke-width="6"/>' for x in (300, 420, 2250)) + FG
    b += wanda(800, fy(1310, .85), .85, "smile", look="home", pose="walk") + vision(1150, fy(1310, .85), .85, "smile", pose="walk", human=True)
    S["w_wedding_home"] = svg(b)

    b = wall("#2a3a4a") + floor(1080, "#3a3a3a") + window(1650, 220, 460, 540) + FG
    b += vision(1300, fy(1260, .95), .95, "sad", pose="face") + wanda(800, fy(1260, .9), .9, "sad", look="home", pose="reach")
    S["w_machine"] = svg(b)

    b = sky("#1c1430", "#2e1f45", "w5") + stars(90, 8) + FG + glow(1450, 560, 520, "#9a5aff", .14)
    b += agatha(1550, fy(1290, .95), .95, "neutral", pose="point", flip=True) + wanda(850, fy(1290, .9), .9, "worried", look="classic", pose="stand") + ebony(1950, 1290, .7, flip=True)
    S["w_agatha"] = svg(b)

    b = sky("#140814", "#3a0a22", "w6") + stars(60, 9) + FG + glow(1200, 520, 640, HEX, .2)
    b += wanda(1200, fy(1310, 1.0), 1.0, "determined", look="classic", pose="raise", prop=hands_hex(HEX, 90)) + hex_wisps(1200, 420, 9, 420, seed=6)
    S["w_wish"] = svg(b)

    b = wall("#f2e6e0") + floor(1100, "#d9c3a8", "#c8b090", 3) + window(1750, 200, 420, 480, "#9fc3e8", moon_=False) + FG + glow(1200, 760, 520, GOLD, .12)
    b += wanda(1200, fy(1290, 1.0), 1.0, "smile", look="home", pose="carry", prop=lambda h: baby(h[0][0] + 40, h[0][1] - 60, .6) + baby(h[1][0] - 40, h[1][1] - 60, .6, TOMMY_HAIR, "#b6e3a8", style="spiky"))
    S["w_twins"] = svg(b)

    b = wall("#f2e6e0") + floor(1100, "#d9c3a8", "#c8b090", 3) + FG + glow(1200, 700, 520, GOLD, .12)
    b += vision(1200, fy(1290, 1.0), 1.0, "smile", pose="carry", prop=lambda h: baby((h[0][0] + h[1][0]) / 2, (h[0][1] + h[1][1]) / 2 - 50, .75, expr="smile"))
    S["w_glass"] = svg(b)

    # ================= 02 devil =================
    b = sky("#9fd0f0", "#e3f2fa", "d1") + rect(0, 1120, W, 230, "#7aa05a") + house(1850, 1120, .9, wall="#f4efe6", roof="#5a7a9a") + FG
    b += wanda(650, fy(1300, .85), .85, "smile", look="home", pose="hold") + vision(1050, fy(1300, .85), .85, "smile") + billy(1380, fy(1300, .55, True), .55, "smile", age="kid") + tommy(1600, fy(1300, .55, True), .55, "smile", age="kid", pose="run")
    S["d_perfect"] = svg(b)

    b = wall("#3a3450") + floor(1050, "#4a3a3a", "#3a2c2c", 3) + mobile(1200, 0, 1.1) + FG
    b += crib(1200, 1100, 1.3, empty=True, glow_=True) + wanda(450, fy(1300, .9), .9, "shock", look="home", pose="wide")
    S["d_gone"] = svg(b)

    b = wall("#c8d0d6") + floor(1050, "#9aa3a8", "#8a9398", 3) + rect(0, 130, W, 40, "#e9edf2") + FG
    b += rect(500, 880, 1400, 60, "#6f777c", 10) + rect(560, 940, 40, 340, "#5a6166") + rect(1800, 940, 40, 340, "#5a6166")
    b += g(path("M0,0 L260,-20 L280,40 L10,60 Z", VISION_GREEN) + f'<circle cx="420" cy="-10" r="90" fill="{VISION_RED}" stroke="{INK}" stroke-width="7"/>' + path("M405,-110 L425,-80 L405,-60 L385,-80 Z", "#f6d44a") + path("M-200,10 L-20,0 L-20,40 L-200,50 Z", VISION_RED) + path("M560,0 L780,10 L770,50 L560,40 Z", VISION_GREEN), 820, 860)
    b += doctor(400, fy(1290, .85), .85, "neutral", pose="reach") + doctor(2000, fy(1290, .85), .85, "neutral", pose="hold", flip=True)
    S["d_apart"] = svg(b)

    b = wall("#2a3a4a") + floor(1080, "#3a3a3a") + FG
    b += wperson(1450, fy(1260, .95), .95, "#f4f4f4", None, None, "#e9edf2", "#d9dee4", "#c8ced4", "neutral", "stand", True, ears=False, iris="#9aa3a8",
                 head_extra=gem, back_extra=cape("#e9edf2", "#c8ced4", 5.2), kind="vision") + wanda(800, fy(1260, .9), .9, "sad", look="home", pose="reach")
    S["d_white"] = svg(b)

    b = wall("#1a1428") + floor(1050, "#2a1e2a", "#221822", 3) + window(1700, 200, 440, 520, "#0a0a1a") + curtains(1700, 200, 440, 520, "#3a2a4a") + mobile(800, 0, 1.1) + FG
    b += glow(1500, 700, 480, "#ff5a2e", .12) + crib(800, 1100, 1.25) + pandemonium(1550, fy(1290, 1.0), 1.0, "angry", pose="stand", flip=True)
    S["d_thief"] = svg(b)

    b = sky("#1a0a10", "#4a1020", "d6") + FG + glow(1200, 700, 600, "#ff5a2e", .12)
    b += pandemonium(1200, fy(1320, 1.25), 1.25, "determined", pose="wide")
    S["d_pandemonium"] = svg(b)

    b = sky("#0a0a1a", "#2a1a2a", "d7") + rect(0, 1150, W, 200, "#1a1418") + FG
    b += g(path("M-300,0 L-220,-120 L120,-130 L260,-20 L300,60 L-300,60 Z", "#5a6a7a") + f'<circle cx="-170" cy="70" r="55" fill="#1a1a1a"/><circle cx="170" cy="70" r="55" fill="#1a1a1a"/>' + path("M-180,-110 L-120,-60 L100,-70 L110,-120 Z", "#8ad8ff"), 650, 1100, 1.0, 12) + explosion(780, 950, .35)
    b += pandemonium(1550, fy(1320, .85), .85, "worried", pose="stand", flip=True) + mephisto(2150, 300, .4)
    S["d_deal"] = svg(b)

    b = wall("#1a1428") + floor(1050, "#2a1e2a", "#221822", 3) + window(1700, 200, 440, 520, "#0a0a1a") + FG
    b += crib(700, 1100, 1.1, empty=True) + pandemonium(1500, fy(1290, .95), .95, "smile", pose="carry", prop=lambda h: baby(h[0][0] - 20, h[0][1] - 60, .5) + baby(h[1][0] + 20, h[1][1] - 60, .5, TOMMY_HAIR, "#b6e3a8", style="spiky"), flip=True)
    S["d_take"] = svg(b)

    b = sky("#1c1430", "#2e1f45", "d9") + stars(60, 3) + FG + glow(1200, 600, 600, "#9a5aff", .1)
    b += agatha(800, fy(1290, .95), .95, "sad", pose="reach") + wanda(1550, fy(1290, .95), .95, "shock", look="classic", pose="face", flip=True)
    S["d_truth"] = svg(b)

    b = hellscape(6) + FG + mephisto(1200, 520, .95) + shards(1200, 1050, .8)
    b += '<g opacity=".85">' + baby(800, 1000, .55) + baby(1600, 1000, .55, TOMMY_HAIR, "#b6e3a8", style="spiky") + '</g>'
    S["d_mephisto"] = svg(b)

    b = sky("#120814", "#3a0a22", "da") + FG + glow(1200, 650, 600, "#ff5a2e", .1)
    b += '<g opacity=".35">' + baby(900, 820, 1.0) + baby(1500, 820, 1.0, TOMMY_HAIR, "#b6e3a8", style="spiky") + '</g>' + sparkle_field(21, 70, "#ffb08a")
    S["d_fade"] = svg(b)

    b = sky("#1c1430", "#2e1f45", "db") + stars(60, 5) + FG + glow(1200, 520, 600, "#9a5aff", .16)
    b += wanda(1450, fy(1310, 1.0), 1.0, "sad", look="classic", pose="stand", flip=True) + agatha(700, fy(1310, .95), .95, "determined", pose="cast", prop=hands_hex("#b88aff", 70))
    b += hex_wisps(1450, 420, 6, 220, "#b88aff", 8)
    S["d_erase"] = svg(b)

    b = wall("#f2e6e0") + floor(1100, "#d9c3a8", "#c8b090", 3) + window(1650, 200, 520, 520, "#ffd9a0", moon_=False) + FG + glow(1900, 460, 400, GOLD, .2)
    b += wanda(1100, fy(1290, 1.0), 1.0, "neutral", look="home", pose="stand") + crib(1800, 1120, .9, empty=True)
    S["d_morning"] = svg(b)

    # ================= 03 reborn =================
    b = sky("#3a2a4f", "#d07a4f", "r1") + city(1200, "#2a2236", 4, lit=True) + rect(0, 1200, W, 150, "#2a2a2a") + FG
    S["r_city"] = svg(b)

    b = wall("#e3eef2") + floor(1080, "#c8d4d8", "#b8c4c8", 3) + window(1700, 200, 440, 480, "#9fc3e8", moon_=False) + FG
    b += parent(850, fy(1280, .9), .9, "smile", pose="carry", prop=lambda h: baby((h[0][0] + h[1][0]) / 2, (h[0][1] + h[1][1]) / 2 - 40, .6, expr="smile")) + parent(1450, fy(1280, .9), .9, "smile", mom=False, flip=True)
    S["r_kaplans"] = svg(b)

    b = sky("#120814", "#2a0a1e", "r3") + stars(120, 2) + FG + glow(1200, 650, 500, "#ffb08a", .16)
    b += shards(1200, 600, .55, "#ffb08a") + sparkle_field(23, 60, "#ffb08a")
    b += '<path d="M1200,700 Q1000,900 1120,1250" fill="none" stroke="#ffb08a" stroke-width="10" opacity=".6" stroke-dasharray="10 30" stroke-linecap="round"/>'
    S["r_survive"] = svg(b)

    b = wall("#3a4a7a") + floor(1080, "#6a4a32", "#5a3a22", 3)
    b += "".join(rect(200 + i * 360, 240 + (i % 2) * 60, 260, 360, ("#d01c3a", "#2f5f9e", "#e1b13c", "#2f7a4f", "#7a2a9a", "#ff7a2e")[i], 6) for i in range(6))
    b += "".join(f'<path d="M{330 + i * 360},{360 + (i % 2) * 60} l20,40 l44,6 l-32,30 l8,44 l-40,-22 l-40,22 l8,-44 l-32,-30 l44,-6 Z" fill="#f4efe6" opacity=".9"/>' for i in range(6)) + FG
    b += billy(1200, fy(1290, .8, True), .8, "smile", age="kid", pose="hold", prop=lambda h: g(rect(-110, -150, 220, 300, "#d01c3a", 8) + rect(-90, -120, 180, 120, "#f4efe6", 6), (h[0][0] + h[1][0]) / 2, (h[0][1] + h[1][1]) / 2 - 30))
    S["r_nerd"] = svg(b)

    b = wall("#3a4a7a") + floor(1080, "#6a4a32", "#5a3a22", 3) + FG
    b += rect(780, 180, 840, 820, "#f4efe6", 8) + rect(810, 210, 780, 760, "#2a3a6a", 6)
    b += wanda(1200, fy(980, .55), .55, "determined", look="classic", pose="cast", prop=hands_hex(HEX, 40)) + hero("invisible", 950, fy(980, .45), .45) + hero("rock", 1450, fy(980, .45), .45)
    b += billy(600, fy(1320, .7, True), .7, "smile", age="kid", pose="point", flip=False)
    S["r_poster"] = svg(b)

    # ================= 04 lightning =================
    b = wall("#c8d4d8", 1000) + lockers(1000) + floor(1000, "#9aa3a8", "#8a9398", 3) + FG
    b += billy(900, fy(1300, .9), .9, "worried", age="teen", pose="hold") + wperson(1500, fy(1300, .95), .95, "#e8b089", "#c9a24a", "short", "#b3122a", "#2a3a5a", "#1a1a1a", "angry", "point", True, kind="bully")
    S["l_bully"] = svg(b)

    b = sky("#5a6a7a", "#9aa3a8", "l2") + rect(0, 1050, W, 300, "#6a6a6a") + rect(0, 380, W, 670, "#8a5a4a") + "".join(line(0, 420 + i * 70, W, 420 + i * 70, 4, "#6a4a3a") for i in range(9)) + FG
    b += billy(1200, fy(1320, 1.0), 1.0, "sad", age="teen", pose="face")
    S["l_ground"] = svg(b)

    b = sky("#5a6a7a", "#9aa3a8", "l3") + rect(0, 1050, W, 300, "#6a6a6a") + rect(0, 380, W, 670, "#8a5a4a") + FG + glow(1300, 700, 560, HEX, .16)
    b += billy(800, fy(1320, .85), .85, "sad", age="teen", pose="face") + wanda(1500, fy(1320, .95), .95, "sad", look="witch", pose="reach", flip=True, prop=lambda h: hex_glow(h[1][0], h[1][1], 60))
    S["l_healer"] = svg(b)

    b = sky("#5a6a7a", "#9aa3a8", "l4") + rect(0, 1050, W, 300, "#6a6a6a") + rect(0, 380, W, 670, "#8a5a4a") + FG + glow(1500, 700, 480, HEX, .12)
    b += wanda(1500, fy(1320, 1.05), 1.05, "smile", look="witch", pose="point", flip=True) + billy(800, fy(1320, .9), .9, "worried", age="teen", pose="stand")
    S["l_stand"] = svg(b)

    b = sky("#5a6a7a", "#9aa3a8", "l5") + rect(0, 1050, W, 300, "#6a6a6a") + rect(0, 380, W, 670, "#8a5a4a") + FG
    b += '<g opacity=".25">' + wanda(1700, fy(1320, 1.0), 1.0, "smile", look="witch", pose="stand", flip=True) + '</g>' + sparkle_field(31, 40, HEX_L)
    b += billy(900, fy(1320, .95), .95, "worried", age="teen", pose="stand")
    S["l_gone"] = svg(b)

    b = sky("#7a9ab0", "#c8d8e0", "l6") + rect(0, 1100, W, 250, "#6a6a6a") + FG
    b += wperson(1700, fy(1310, .95), .95, "#e8b089", "#c9a24a", "short", "#b3122a", "#2a3a5a", "#1a1a1a", "angry", "fist", True, kind="bully")
    b += billy(1250, fy(1310, .55, True), .55, "worried", age="kid", pose="face", flip=True) + billy(750, fy(1310, .95), .95, "determined", age="teen", pose="wide")
    S["l_between"] = svg(b)

    b = sky("#1a2a4a", "#3a5a8a", "l7") + rect(0, 1100, W, 250, "#3a3a4a") + FG + glow(900, 650, 620, BLUE, .18)
    b += billy(900, fy(1310, 1.0), 1.0, "angry", age="teen", pose="cast", prop=hands_bolts([(1900, 500), (2100, 900)], 3))
    b += wperson(2050, fy(1310, .85), .85, "#e8b089", "#c9a24a", "short", "#b3122a", "#2a3a5a", "#1a1a1a", "shock", "wide", True, kind="bully")
    S["l_bolt"] = svg(b)

    b = sky("#7a9ab0", "#c8d8e0", "l8") + rect(0, 1100, W, 250, "#6a6a6a") + FG
    b += "".join(kid(x, place(1310, .6), .6, i % 2 == 0, "shock", pose="wide" if i % 2 else "face", flip=x > 1200) for i, x in enumerate((250, 520, 1880, 2150)))
    b += billy(1200, fy(1310, .95), .95, "shock", age="teen", pose="face")
    S["l_scared"] = svg(b)

    b = wall("#2a3a6a") + floor(1080, "#6a4a32", "#5a3a22", 3) + window(1650, 220, 480, 520) + FG + glow(1100, 560, 520, BLUE, .16)
    b += billy(1100, fy(1290, .95), .95, "determined", age="teen", pose="raise", prop=lambda h: "".join(hex_glow(x, y, 70, BLUE) for x, y in h))
    b += g(rect(-120, -20, 240, 40, "#e1b13c", 8) + rect(-110, -140, 220, 120, "#f4efe6", 6), 1750, 1260)
    S["l_practice"] = svg(b)

    b = sky("#3a5a8a", "#c8d8e0", "l9") + city(1250, "#4a5a6a", 9, lit=False) + FG + glow(1200, 620, 520, BLUE, .14)
    b += billy(1200, 560, .9, "smile", age="hero", pose="raise") + speed_lines(1200, 980, 400, 6, BLUE_L, 4, 1)[:0]
    S["l_fly"] = svg(b)

    # ================= 05 break =================
    b = sky("#9fd0f0", "#e3f2fa", "b1") + mansion(1200, 900, 1.15) + rect(0, 900, W, 450, "#e9e3d6") + pool(1200, 1000, 1700, 200) + FG
    b += wanda(700, fy(1320, .8), .8, "smile", look="witch", pose="stand") + wperson(1700, fy(1320, .8), .8, SKIN_W, "#2a1a14", "short", "#e1b13c", "#2a2a2a", "#1a1a1a", "smile", "point", True, female=True, kind="wasp")
    S["b_pool"] = svg(b)

    b = sky("#120814", "#3a0a22", "b2") + FG + glow(1200, 600, 620, HEX, .16)
    b += wanda(1200, fy(1330, 1.15), 1.15, "shock", look="witch", pose="face") + hex_wisps(1200, 430, 5, 260, seed=11)
    S["b_crack"] = svg(b)

    b = wall("#1a1428") + floor(1050, "#2a1e2a", "#221822", 3) + FG + glow(1200, 650, 600, HEX, .1)
    b += '<g opacity=".55">' + crib(700, 1100, 1.0) + baby(1700, 820, .9) + baby(2050, 820, .9, TOMMY_HAIR, "#b6e3a8", style="spiky") + '</g>'
    b += wanda(1200, fy(1320, 1.0), 1.0, "sad", look="witch", pose="face")
    S["b_memories"] = svg(b)

    b = sky("#3a0a14", "#ff6a3a", "b4") + mansion(1200, 1000, 1.2, broken=True) + rubble(1250, 3) + FG + glow(1200, 600, 700, HEX, .18)
    b += wanda(1200, fy(1340, .75), .75, "angry", look="witch", pose="raise", prop=hands_hex(HEX, 80)) + hex_wisps(1200, 500, 9, 420, seed=13)
    S["b_mansion"] = svg(b)

    b = sky("#2a0a14", "#7a1a2a", "b5") + rubble(1150, 5) + FG
    b += g(path("M0,0 L260,-20 L280,40 L10,60 Z", VISION_GREEN) + path("M-200,10 L-20,0 L-20,40 L-200,50 Z", VISION_RED) + f'<circle cx="420" cy="-10" r="90" fill="{VISION_RED}" stroke="{INK}" stroke-width="7"/>' + path("M405,-110 L425,-80 L405,-60 L385,-80 Z", "#f6d44a"), 700, 1120, 1.6)
    b += sparkle_field(41, 40, "#f6d44a")
    S["b_vision"] = svg(b)

    b = sky("#ffd36b", "#ff9a3a", "b6") + city(1150, "#c8823a", 12, lit=False) + FG + glow(1200, 400, 800, "#fff6d8", .2)
    b += "".join(hex_wisps(x, 300, 4, 200, HEX, i) for i, x in enumerate((400, 1200, 2000)))
    b += wanda(1200, fy(1300, .8), .8, "smile", look="witch", pose="wide")
    S["b_rewrite"] = svg(b)

    b = sky("#0a0814", "#2a0a1e", "b7") + FG + glow(1200, 650, 700, HEX, .22)
    b += wanda(1200, fy(1340, 1.25), 1.25, "sad", look="witch", pose="stand")
    S["b_words"] = svg(b)

    b = sky("#1a1a2a", "#3a3a4a", "b8") + city(1250, "#2a2a3a", 14, lit=True) + FG
    b += "".join(f'<circle cx="{x}" cy="{y}" r="{r_}" fill="#ffd36b" opacity=".5"/>' for x, y, r_ in ((300, 700, 30), (700, 500, 24), (1100, 800, 28), (1500, 600, 30), (1900, 750, 26), (2200, 520, 22)))
    b += "".join(person(x, place(1330, .55), .55, hair=("#2a1a14", "#c9a24a", "#6a4a32")[i % 3], cloth=("#5a6a8a", "#8a5a6a", "#5a8a6a")[i % 3], expr="shock", flip=x > 1200, pose="face") for i, x in enumerate((300, 650, 1000, 1400, 1750, 2100)))
    S["b_mday"] = svg(b)

    b = sky("#0a0814", "#1a0a1e", "b9") + FG + '<g opacity=".3">' + wanda(1200, fy(1330, 1.0), 1.0, "sad", look="witch") + '</g>' + sparkle_field(43, 60, HEX_L)
    S["b_vanish"] = svg(b)

    # ================= 06 young =================
    b = sky("#2a0a14", "#5a1a2a", "y1") + rubble(1150, 7) + FG + glow(1200, 760, 500, "#8ad8ff", .2)
    b += g(f'<circle cx="0" cy="0" r="90" fill="{VISION_RED}" stroke="{INK}" stroke-width="7"/>' + path("M-15,-100 L15,-70 L-15,-40 L-45,-70 Z", "#f6d44a") + glow(0, -70, 160, "#8ad8ff", .5), 1200, 860, 1.4)
    b += rays(1200, 790, 9, 900, "#8ad8ff", 3)
    S["y_protocol"] = svg(b)

    b = sky("#0a1a2a", "#1a3a5a", "y2") + city(1200, "#14243a", 15, lit=True) + FG + glow(1200, 600, 520, "#8ad8ff", .18)
    b += iron_lad(1200, fy(1300, 1.0), 1.0, "determined", pose="point")
    S["y_ironlad"] = svg(b)

    b = sky("#0a1a2a", "#1a3a5a", "y3") + FG + glow(1200, 600, 600, "#8ad8ff", .1)
    b += g(rect(-520, -360, 1040, 680, "#14243a", 20) + f'<rect x="-520" y="-360" width="1040" height="680" rx="20" fill="none" stroke="#8ad8ff" stroke-width="10"/>', 1200, 620)
    b += billy(1200, fy(900, .55), .55, "neutral", age="teen") + iron_lad(400, fy(1320, .9), .9, "determined", pose="point")
    S["y_list"] = svg(b)

    b = sky("#2a3a6a", "#d07a4f", "y4") + city(1200, "#1a2236", 16, lit=True) + rect(0, 1200, W, 150, "#2a2a2a") + FG
    b += iron_lad(350, fy(1320, .72), .72) + patriot(750, fy(1320, .72), .72) + billy(1200, fy(1320, .76), .76, "smile", age="hero") + teddy(1650, fy(1320, .74), .74, "smile") + archer(2050, fy(1320, .72), .72, flip=True)
    S["y_team"] = svg(b)

    b = sky("#2a3a6a", "#4a5a8a", "y5") + city(1250, "#1a2236", 17) + FG
    b += billy(1000, fy(1320, 1.0), 1.0, "smile", age="hero", pose="raise", prop=lambda h: "".join(hex_glow(x, y, 50, BLUE) for x, y in h))
    b += teddy(1650, fy(1320, .9), .9, "smile", flip=True) + patriot(2150, fy(1320, .8), .8, "smile", flip=True)
    S["y_name"] = svg(b)

    b = sky("#3a2a4f", "#d07a4f", "y6") + city(1200, "#2a2236", 18) + FG
    b += teddy(1300, fy(1320, 1.05), 1.05, "smile", shifted=True, pose="wide") + billy(700, fy(1320, .9), .9, "smile", age="hero")
    S["y_teddy"] = svg(b)

    b = sky("#3a2a4f", "#ff9a6a", "y7") + rect(0, 1100, W, 250, "#3a3036") + moon(1900, 260, 90) + FG + glow(1200, 700, 500, "#ff9ab0", .12)
    b += billy(1000, fy(1310, .95), .95, "smile", age="teen") + teddy(1400, fy(1310, .97), .97, "smile", flip=True, pose="reach")
    S["y_together"] = svg(b)

    # ================= 07 tommy =================
    b = sky("#0a0a14", "#1a1a2a", "t1") + rect(0, 1100, W, 250, "#1a1a1a") + g(rect(-700, -600, 1400, 600, "#3a4a56") + "".join(rect(-640 + i * 160, -520, 90, 60, "#f4d94a", 4) for i in range(9)), 1200, 1100) + FG
    b += iron_lad(500, fy(1320, .7), .7, pose="walk") + billy(850, fy(1320, .7), .7, "determined", age="hero", pose="walk") + teddy(1200, fy(1320, .7), .7, "determined", pose="walk") + archer(1550, fy(1320, .68), .68, "determined", pose="walk")
    S["t_breakin"] = svg(b)

    b = facility() + FG + speed_lines(1600, 700, 1300, 14, "#e9edf2", 6, -1)
    b += tommy(1600, fy(1280, .95), .95, "smile", age="teen", pose="run", flip=True)
    S["t_blur"] = svg(b)

    b = facility() + FG
    b += tommy(1200, fy(1320, 1.15), 1.15, "smile", age="teen", pose="stand")
    S["t_face"] = svg(b)

    b = facility() + FG + speed_lines(800, 700, 600, 10, "#e9edf2", 8, -1)
    b += tommy(1100, fy(1300, .95), .95, "smile", age="hero", pose="fist") + billy(1800, fy(1300, .85), .85, "shock", age="hero", flip=True)
    S["t_speed"] = svg(b)

    b = sky("#1a1a2a", "#3a3a4a", "t5") + FG + line(1200, 0, 1200, H, 14, "#f4efe6")
    b += glow(650, 650, 480, BLUE, .12) + glow(1750, 650, 480, "#e9edf2", .12)
    b += billy(650, fy(1320, 1.05), 1.05, "neutral", age="teen") + tommy(1750, fy(1320, 1.05), 1.05, "neutral", age="teen", flip=True)
    S["t_mirror"] = svg(b)

    b = sky("#120814", "#3a0a22", "t6") + FG + glow(1200, 520, 560, HEX, .16)
    b += '<g opacity=".4">' + wanda(1200, fy(900, .6), .6, "smile", look="classic", pose="carry", prop=lambda h: baby(h[0][0] + 30, h[0][1] - 40, .35) + baby(h[1][0] - 30, h[1][1] - 40, .35, TOMMY_HAIR, "#b6e3a8", style="spiky")) + '</g>'
    b += billy(800, fy(1330, .8), .8, "shock", age="hero") + tommy(1600, fy(1330, .8), .8, "shock", age="hero", flip=True)
    S["t_click"] = svg(b)

    b = wall("#3a4a7a") + floor(1080, "#6a4a32", "#5a3a22", 3) + FG
    b += rect(780, 180, 840, 820, "#f4efe6", 8) + rect(810, 210, 780, 760, "#2a3a6a", 6) + wanda(1200, fy(980, .7), .7, "smile", look="classic", pose="cast", prop=hands_hex(HEX, 50))
    b += billy(500, fy(1320, .85), .85, "shock", age="teen", pose="face")
    S["t_mom"] = svg(b)

    # ================= 08 search =================
    b = sky("#c8b090", "#e9d7b5", "s1") + rect(0, 1150, W, 200, "#6a6a6a") + "".join(house(x, 1150, .7, wall=w_, roof=r_) for x, w_, r_ in ((300, "#d9c39b", "#7a3a2a"), (1000, "#c8d0d6", "#3a4a5a"), (1700, "#e9d7b5", "#5a3a2a"), (2350, "#c9b28f", "#3a5a3a"))) + FG
    b += billy(1000, fy(1330, .7), .7, "determined", age="hero", pose="walk") + tommy(1350, fy(1330, .7), .7, "determined", age="hero", pose="walk")
    S["s_town"] = svg(b)

    b = wall("#5a4a3a") + floor(1080, "#3a2a22", "#2a1e18", 3) + lamp(450, 1080, 1.0) + FG
    b += g(rect(-300, -300, 600, 340, "#7a2a2a", 40) + rect(-360, -160, 110, 230, "#6a2222", 30) + rect(250, -160, 110, 230, "#6a2222", 30), 1350, 1180)
    b += pandemonium(1350, fy(1180, .85), .85, "sad", pose="hold", old=True)
    S["s_old"] = svg(b)

    b = wall("#5a4a3a") + floor(1080, "#3a2a22", "#2a1e18", 3) + FG
    b += pandemonium(1550, fy(1300, .95), .95, "neutral", pose="point", flip=True, old=True) + billy(750, fy(1300, .9), .9, "worried", age="hero")
    S["s_advice"] = svg(b)

    b = sky("#3a2a4f", "#d07a4f", "s4") + rect(0, 1120, W, 230, "#3a3036") + moon(1950, 280, 80) + FG
    b += billy(1200, fy(1320, 1.0), 1.0, "sad", age="teen", pose="stand")
    S["s_listen"] = svg(b)

    b = wall("#f2e6e0") + floor(1100, "#b08a5a", "#9a7448", 3) + lamp(300, 1100, 1.0) + FG
    b += parent(500, fy(1300, .78), .78, "smile", pose="hold") + billy(950, fy(1300, .78), .78, "smile", age="teen") + teddy(1400, fy(1300, .78), .78, "smile") + tommy(1800, fy(1300, .78), .78, "smile", age="teen", flip=True) + parent(2150, fy(1300, .78), .78, "smile", mom=False, flip=True)
    b += table(1300, 1030, 2100, "#6a4a32", "#f4efe6")
    S["s_family"] = svg(b)

    b = wall("#3a4a7a") + floor(1080, "#6a4a32", "#5a3a22", 3) + FG
    b += rect(780, 180, 840, 820, "#f4efe6", 8) + rect(810, 210, 780, 760, "#2a3a6a", 6) + wanda(1200, fy(980, .7), .7, "neutral", look="classic")
    b += billy(500, fy(1320, .85), .85, "sad", age="teen", pose="reach")
    S["s_stop"] = svg(b)

    # ================= 09 crusade =================
    b = sky("#1a2a4a", "#3a5a8a", "c1") + city(1200, "#14243a", 19) + rubble(1250, 9) + FG + glow(1200, 600, 800, BLUE, .2)
    b += billy(1200, fy(1320, 1.0), 1.0, "angry", age="hero", pose="raise", prop=lambda h: "".join(hex_glow(x, y, 110, BLUE) for x, y in h)) + "".join(bolt_path(1200, 500, x, y, i + 30) for i, (x, y) in enumerate(((300, 200), (2100, 300), (400, 1100), (2000, 1000))))
    S["c_lose"] = svg(b)

    b = sky("#8aa0b0", "#c8d4d8", "c2") + city(1200, "#6a7a86", 20, lit=False) + FG
    b += hero("invisible", 500, place(1320, .85), .85, "stand", "angry") + hero("rock", 900, place(1320, .78), .78, "stand", "angry") + iron_lad(1300, fy(1320, .85), .85)[:0]
    b += billy(1700, fy(1320, .85), .85, "worried", age="hero", flip=True)
    S["c_avengers"] = svg(b)

    b = sky("#0a1a2a", "#1a3a5a", "c3") + city(1250, "#0a1420", 21) + FG + speed_lines(1600, 800, 900, 8, BLUE_L, 9, 1)
    b += billy(900, fy(1320, .85), .85, "determined", age="hero", pose="run") + tommy(1300, fy(1320, .85), .85, "determined", age="hero", pose="run") + teddy(500, fy(1320, .85), .85, "determined", pose="run")
    S["c_run"] = svg(b)

    b = sky("#3a1a3a", "#7a3a5a", "c4") + city(1250, "#2a1430", 22) + FG + glow(1200, 600, 560, "#b88aff", .12)
    b += magneto(1200, fy(1320, 1.05), 1.05, "determined", pose="wide")
    S["c_magneto"] = svg(b)

    b = sky("#3a1a3a", "#7a3a5a", "c5") + FG
    b += magneto(1500, fy(1320, .95), .95, "smile", pose="reach", flip=True) + billy(800, fy(1320, .85), .85, "shock", age="hero") + tommy(400, fy(1320, .85), .85, "neutral", age="hero")
    S["c_grandpa"] = svg(b)

    b = sky("#5a7a9a", "#c8d8e0", "c6") + mountains(1000, "#4a5a6a", [(300, 380), (1200, 300), (2000, 420)], snow="#e9edf2") + FG + speed_lines(1900, 760, 900, 10, "#e9edf2", 12, 1)
    b += pietro(1200, fy(1320, 1.0), 1.0, "determined", pose="run")
    S["c_pietro"] = svg(b)

    b = sky("#5a7a9a", "#c8d8e0", "c7") + mountains(1000, "#4a5a6a", [(300, 380), (1200, 300), (2000, 420)], snow="#e9edf2") + FG + speed_lines(500, 760, 600, 12, "#e9edf2", 14, -1)
    b += pietro(1300, fy(1320, 1.0), 1.0, "smile", pose="carry", prop=lambda h: "") + billy(1700, fy(1320, .85), .85, "shock", age="hero", pose="wide", flip=True)
    S["c_grab"] = svg(b)

    b = sky("#3a4a6a", "#8a9ab0", "c8") + castle(1250, 900, .55, col="#5a5a6a", lit=True) + mountains(1050, "#2a3446", [(200, 300), (700, 180), (1800, 260), (2300, 320)], snow="#c8d4e0") + hills(1150, "#2a3a2a", 30, 2) + FG
    b += "" + "".join(f'<path d="M{x},{1350} l0,-{h}" stroke="#c8d4e0" stroke-width="3" opacity=".25"/>' for x, h in ((200, 300), (2200, 260)))
    S["c_wundagore"] = svg(b)

    b = sky("#3a4a6a", "#8a9ab0", "c9") + mountains(1050, "#2a3446", [(200, 300), (900, 180), (1500, 260), (2200, 320)], snow="#c8d4e0") + FG
    b += wanda(1500, fy(1320, .95), .95, "neutral", look="witch", flip=True) + billy(700, fy(1320, .85), .85, "worried", age="hero", pose="reach")
    S["c_fake"] = svg(b)

    b = sky("#3a4a6a", "#8a9ab0", "ca") + mountains(1050, "#2a3446", [(200, 300), (900, 180), (1500, 260), (2200, 320)], snow="#c8d4e0") + FG + glow(1300, 600, 520, "#c8f25a", .12)
    b += wperson(1300, fy(1320, 1.05), 1.05, "#9aa3a8", WANDA_HAIR, "wavy", "#2f6b3f", "#204a2c", "#163520", "neutral", "stand", True, female=True, iris="#ff4d3a",
                 head_extra=lambda r: crown(r, "#6f777c") + "".join(f'<path d="M{sx * r * .4},{r * .45} l{sx * r * .2},{r * .1}" stroke="#ff4d3a" stroke-width="{LW}"/>' for sx in (-1, 1)), kind="doombot")
    b += sparkle_field(51, 30, "#c8f25a")
    S["c_robot"] = svg(b)

    b = sky("#1a2a22", "#3a4a3a", "cb") + castle(1200, 1050, 1.8, banner="#2f6b3f") + rect(0, 1150, W, 200, "#2a2a2a") + FG
    S["c_latveria"] = svg(b)

    b = sky("#1a2a22", "#3a4a3a", "cc") + castle(1900, 1050, .9, banner="#2f6b3f") + rect(0, 1150, W, 200, "#2a2a2a") + FG
    b += wperson(1000, fy(1330, 1.0), 1.0, SKIN_K, WANDA_HAIR, "wavy", WANDA_RED, "#5a0a18", "#3a0a12", "worried", "stand", False, head_extra=crown, back_extra=coat_tails("#8a0e22"), collar="#e04a64", kind="billy")
    S["c_disguise"] = svg(b)

    b = wall("#1a2a22") + floor(1100, "#3a2a22", "#2a1e18", 3) + "".join(rect(200 + i * 500, 150, 160, 900, "#2a3a2a") for i in range(5)) + "".join(rect(320 + i * 500, 200, 120, 400, "#2f6b3f") for i in range(4)) + FG
    b += glow(1200, 650, 500, GOLD, .12) + wperson(1200, fy(1320, 1.05), 1.05, SKIN_W, WANDA_HAIR, "wavy", "#f4efe6", "#d9d0c4", "#c8bfb4", "neutral", "stand", False, female=True, robe=True, head_extra=lambda r: "", kind="wanda", collar="#2f6b3f")
    S["c_dress"] = svg(b)

    b = wall("#1a2a22") + floor(1100, "#3a2a22", "#2a1e18", 3) + "".join(rect(200 + i * 500, 150, 160, 900, "#2a3a2a") for i in range(5)) + FG
    b += wperson(900, fy(1320, .9), .9, SKIN_W, WANDA_HAIR, "wavy", "#f4efe6", "#d9d0c4", "#c8bfb4", "smile", "hold", False, female=True, robe=True, kind="wanda", collar="#2f6b3f")
    b += doom(1500, doom_y(1320, .72), .72, full=True, pose="stand", flip=True) + ring_sparkle(1010, fy(1320, .9) + 400)
    S["c_doom"] = svg(b)

    b = wall("#1a2a22") + floor(1100, "#3a2a22", "#2a1e18", 3) + FG
    b += wperson(1500, fy(1320, 1.0), 1.0, SKIN_W, WANDA_HAIR, "wavy", "#f4efe6", "#d9d0c4", "#c8bfb4", "neutral", "stand", True, female=True, robe=True, kind="wanda", collar="#2f6b3f")
    b += billy(750, fy(1320, .9), .9, "sad", age="hero", pose="reach")
    S["c_stranger"] = svg(b)

    # ================= 10 reunion =================
    b = sky("#0a0814", "#2a1430", "u1") + stars(120, 6) + glow(1200, 500, 700, "#fff6d8", .2) + rays(1200, 480, 13, 1400, "#fff6d8", 5) + FG
    b += wanda(800, fy(1330, .85), .85, "determined", look="witch", pose="cast", prop=hands_hex()) + doom(1600, doom_y(1330, .7), .7, full=True, pose="cast", flip=True, glow=True)
    S["u_lifeforce"] = svg(b)

    b = sky("#0a0814", "#2a1430", "u2") + glow(1200, 600, 800, "#fff6d8", .3) + rays(1200, 600, 17, 1400, "#fff6d8", 7) + FG
    b += wanda(1200, fy(1330, 1.0), 1.0, "shock", look="witch", pose="raise")
    S["u_swallow"] = svg(b)

    b = wall("#1a2a22") + floor(1100, "#3a2a22", "#2a1e18", 3) + FG + glow(1200, 600, 600, "#2f6b3f", .14)
    b += doom(1200, doom_y(1330, 1.1), 1.1, full=True, pose="fist", glow=True)
    S["u_doomwants"] = svg(b)

    b = sky("#120814", "#3a0a22", "u4") + FG + glow(1200, 520, 600, HEX, .2) + hex_wisps(1200, 420, 7, 300, seed=17)
    b += wanda(1200, fy(1330, 1.15), 1.15, "shock", look="witch", pose="face")
    S["u_flood"] = svg(b)

    b = sky("#3a2a4f", "#d07a4f", "u5") + FG + glow(1200, 700, 640, GOLD, .14)
    b += billy(700, fy(1320, .85), .85, "sad", age="hero") + wanda(1200, fy(1320, .95), .95, "smile", look="witch", pose="wide") + tommy(1700, fy(1320, .85), .85, "sad", age="hero", flip=True)
    S["u_knows"] = svg(b)

    b = sky("#3a2a4f", "#d07a4f", "u6") + FG + glow(1200, 700, 640, GOLD, .18) + sparkle_field(61, 50, GOLD)
    b += wanda(1200, fy(1320, 1.0), 1.0, "smile", look="witch", pose="carry") + billy(900, fy(1320, .9), .9, "smile", age="hero", flip=True) + tommy(1500, fy(1320, .9), .9, "smile", age="hero")
    S["u_hug"] = svg(b)

    b = sky("#0a1a10", "#2f6b3f", "u7") + city(1250, "#0a1a10", 23) + glow(1200, 600, 700, "#c8ff5a", .2) + rays(1200, 560, 11, 1300, "#c8ff5a", 9) + FG
    b += doom(1200, doom_y(1330, 1.15), 1.15, full=True, pose="raise", glow=True)
    S["u_godlike"] = svg(b)

    b = sky("#3a1a14", "#8a3a2a", "u8") + rubble(1180, 11) + FG + explosion(1900, 500, .8)
    b += hero("rock", 400, place(1330, .7), .7, "fist", "angry") + magneto(750, fy(1330, .7), .7, pose="cast") + billy(1100, fy(1330, .7), .7, "angry", age="hero", pose="cast", prop=hands_bolts([(2100, 400)], 7)) + tommy(1450, fy(1330, .7), .7, "angry", age="hero", pose="run") + wanda(1800, fy(1330, .72), .72, "determined", pose="cast", prop=hands_hex())
    S["u_battle"] = svg(b)

    b = sky("#4a5a6a", "#7a8a96", "u9") + rect(0, 1150, W, 200, "#3a3a3a") + FG
    b += "".join(f'<path d="M{x},{0} l-40,{H}" stroke="#c8d4e0" stroke-width="3" opacity=".35"/>' for x in range(0, W + 200, 70))
    b += iron_lad(350, fy(1330, .72), .72, "sad", flip=True) + patriot(800, fy(1330, .72), .72, "sad", flip=True) + billy(1300, fy(1330, .76), .76, "sad", age="hero") + teddy(1700, fy(1330, .74), .74, "sad") + archer(2120, fy(1330, .72), .72, "sad")
    S["u_apart"] = svg(b)

    b = sky("#3a2a4f", "#ff9a6a", "ua") + rect(0, 1120, W, 230, "#3a3036") + FG + glow(1200, 650, 600, HEX, .12)
    b += wanda(1200, fy(1320, 1.05), 1.05, "determined", look="witch", pose="fist")
    S["u_vow"] = svg(b)

    b = sky("#3a2a4f", "#ff9a6a", "ub") + rect(0, 1120, W, 230, "#3a3036") + FG + glow(1200, 650, 600, GOLD, .12)
    b += wanda(1250, fy(1320, 1.0), 1.0, "smile", look="witch", pose="reach", flip=True) + billy(700, fy(1320, .9), .9, "smile", age="hero")
    S["u_name"] = svg(b)

    # ================= 11 emperor =================
    b = sky("#0a0814", "#1a0a2a", "e1") + stars(200, 7) + glow(1200, 600, 800, BLUE, .22) + rays(1200, 560, 15, 1300, BLUE_L, 11) + FG
    b += billy(1200, fy(1330, 1.15), 1.15, "determined", age="adult", pose="raise", prop=lambda h: "".join(hex_glow(x, y, 120, BLUE) for x, y in h))
    S["e_power"] = svg(b)

    b = sky("#0a0814", "#1a0a2a", "e2") + stars(220, 8) + "".join(planet(x, y, r_, i) for i, (x, y, r_) in enumerate(((400, 300, 120), (2000, 250, 160), (1700, 1000, 90)))) + FG
    b += glow(1200, 650, 600, BLUE, .14) + billy(1200, 650, .55, "neutral", age="adult", pose="wide")
    b += "".join(f'<circle cx="1200" cy="650" r="{r_}" fill="none" stroke="{BLUE_L}" stroke-width="6" opacity="{.6 - i * .12:.2f}"/>' for i, r_ in enumerate((360, 480, 600, 720)))
    S["e_god"] = svg(b)

    b = sky("#1a0a2a", "#3a1a4a", "e3") + stars(120, 9) + FG + glow(1200, 600, 700, "#7dff9e", .12)
    b += alien(500, fy(1320, .8), .8, "kree") + alien(1900, fy(1320, .8), .8, "skrull", flip=True) + teddy(1200, fy(1320, 1.0), 1.0, "shock", shifted=True, pose="wide")
    S["e_heir"] = svg(b)

    b = wall("#2a1a3a") + floor(1100, "#3a2a4a", "#2a1e3a", 3) + "".join(rect(200 + i * 500, 100, 140, 1000, "#3a2a5a") for i in range(5)) + "".join(rect(280 + i * 1000, 120, 220, 520, ("#2a5a3a", "#4a2a6a")[i % 2]) for i in range(3)) + throne(1200, 1100, 1.1) + FG
    b += teddy(1200, fy(1240, .9), .9, "determined", shifted=True, pose="stand") + alien(450, fy(1320, .75), .75, "kree") + alien(1950, fy(1320, .75), .75, "skrull", flip=True)
    b += g(path("M-90,0 L-70,-70 L-30,-20 L0,-90 L30,-20 L70,-70 L90,0 Z", "#e1b13c"), 1200, fy(1240, .9) - 95, .9)
    S["e_emperor"] = svg(b)

    b = sky("#3a2a4f", "#d07a4f", "e5") + stars(40, 12) + FG + glow(1200, 650, 520, "#ff9ab0", .14)
    b += teddy(1450, fy(1320, 1.0), 1.0, "smile", shifted=True, pose="reach", flip=True) + billy(850, fy(1320, .95), .95, "shock", age="hero", pose="face")
    S["e_propose"] = svg(b)

    b = sky("#e9d7b5", "#f4e6cc", "e6") + floor(1150, "#d9c39b") + chuppah(1200, 1150, 1.0) + FG + sparkle_field(71, 50, "#ffd36b")
    b += billy(950, fy(1300, .85), .85, "smile", age="adult") + teddy(1450, fy(1300, .87), .87, "smile", shifted=True, flip=True)
    S["e_wedding"] = svg(b)

    b = sky("#e9d7b5", "#f4e6cc", "e7") + floor(1150, "#d9c39b") + FG
    b += "".join(alien(x, fy(1330, .6), .6, ("kree", "skrull")[i % 2], "smile") for i, x in enumerate((250, 550, 1650, 1950, 2250)))
    b += tommy(1100, fy(1330, .8), .8, "smile", age="hero", pose="stand")
    S["e_tommy"] = svg(b)

    b = wall("#1a1a2a") + floor(1100, "#2a2a3a") + FG + table(1200, 950, 1800, "#4a3a5a")
    b += "".join(goblet(x, 945, .9, fumes=True) for x in (500, 900, 1300, 1700, 2000))
    b += alien(450, fy(1330, .7), .7, "kree", "shock") + alien(1950, fy(1330, .7), .7, "skrull", "shock", flip=True) + teddy(1400, fy(1330, .72), .72, "shock", shifted=True, pose="face") + billy(1000, fy(1330, .7), .7, "shock", age="adult")
    S["e_poison"] = svg(b)

    b = sky("#05050a", "#0a0a1a", "e9") + stars(300, 13) + planet(1900, 1050, 300, 3) + FG
    b += spaceship(1100, 600, .9, -12, broken=True)
    S["e_adrift"] = svg(b)

    b = sky("#05050a", "#0a0a1a", "ea") + stars(240, 14) + FG
    b += billy(950, 420, .85, "worried", age="adult", pose="reach") + teddy(1500, 480, .85, "sad", shifted=True, pose="face", flip=True)
    S["e_stranded"] = svg(b)

    # ================= 12 road =================
    b = sky("#1a0a14", "#5a2a2a", "o1") + "".join(pine(x, 1220, h, "#120a10") for x, h in ((150, 800), (450, 700), (1900, 760), (2250, 820))) + FG
    b += rect(0, 1150, W, 200, "#2a1a14") + explosion(1200, 1050, 1.0) + spaceship(1200, 980, .6, 25, broken=True)
    S["o_crash"] = svg(b)

    b = sky("#1a0a14", "#3a1a1a", "o2") + rect(0, 1150, W, 200, "#2a1a14") + FG
    b += teddy(1400, fy(1320, .95), .95, "sad", shifted=True, pose="face") + billy(800, fy(1320, .9), .9, "worried", age="adult", pose="reach")
    S["o_hurt"] = svg(b)

    b = sky("#1a0a14", "#3a1a1a", "o3") + rect(0, 1150, W, 200, "#2a1a14") + FG + '<g opacity=".4">' + "".join(hex_glow(x, y, 60, BLUE) for x, y in ((900, 700), (1500, 700))) + '</g>'
    b += billy(1200, fy(1330, 1.05), 1.05, "sad", age="adult", pose="raise")
    S["o_nopower"] = svg(b)

    b = dark_woods(5) + hut(1800, 920, .9) + FG + glow(900, 600, 500, "#c8f25a", .12)
    b += baba_yaga(800, fy(1320, .95), .95, "angry", pose="cast") + teddy(1400, fy(1320, .85), .85, "sad", shifted=True, pose="wide")
    b += strings(800, 300, [(1300, 780), (1500, 780), (1400, 650)])
    S["o_yaga"] = svg(b)

    b = dark_woods(7) + road(7) + FG
    b += billy(1050, fy(1320, .9), .9, "determined", age="adult", pose="walk", flip=True)
    S["o_road"] = svg(b)

    b = dark_woods(9) + road(9) + FG + glow(1500, 700, 500, HEX, .14)
    b += billy(850, fy(1320, .88), .88, "worried", age="adult") + wanda(1550, fy(1320, .95), .95, "determined", look="witch", pose="stand", flip=True)
    S["o_mother"] = svg(b)

    b = sky("#120814", "#3a0a22", "o7") + FG + glow(1200, 520, 600, HEX, .2) + hex_wisps(1200, 420, 9, 380, seed=19)
    b += wanda(1200, fy(1330, 1.1), 1.1, "determined", look="witch", pose="raise", prop=hands_hex(HEX, 90))
    S["o_supreme"] = svg(b)

    b = dark_woods(11) + road(11) + FG
    b += '<g opacity=".8">' + crib(500, 1250, .5, empty=True) + '</g>'
    b += wanda(1100, fy(1320, 1.0), 1.0, "sad", look="witch", pose="stand") + billy(1600, fy(1320, .9), .9, "neutral", age="adult", flip=True)
    S["o_made"] = svg(b)

    b = dark_woods(13) + road(13) + FG + glow(1200, 700, 600, GOLD, .14)
    b += wanda(1350, fy(1320, .95), .95, "smile", look="witch", pose="walk", flip=True) + billy(1000, fy(1320, .9), .9, "smile", age="adult", pose="walk", flip=True)
    S["o_beside"] = svg(b)

    # ================= 13 ending =================
    b = sky("#120814", "#3a0a22", "z1") + FG + glow(1200, 650, 600, HEX, .14)
    b += wanda(1200, fy(1330, .9), .9, "smile", look="witch", pose="carry", prop=lambda h: baby(h[0][0] + 40, h[0][1] - 50, .5) + baby(h[1][0] - 40, h[1][1] - 50, .5, TOMMY_HAIR, "#b6e3a8", style="spiky")) + shards(1200, 300, .5)
    S["z_recap"] = svg(b)

    b = sky("#1a1a2a", "#3a3a4a", "z2") + FG + line(1200, 0, 1200, H, 14, "#f4efe6")
    b += glow(650, 650, 500, HEX, .14) + agatha(650, fy(1320, .9), .9, "determined", pose="cast", prop=hands_hex("#b88aff", 60))
    b += glow(1750, 650, 500, "#ff6a3a", .14) + wanda(1750, fy(1320, .95), .95, "angry", look="witch", pose="raise", flip=True, prop=hands_hex())
    S["z_question"] = svg(b)

    b = sky("#120814", "#2a0a1e", "z3") + stars(80, 21) + FG + glow(1200, 650, 700, HEX, .16)
    b += billy(800, fy(1330, .85), .85, "smile", age="hero") + wanda(1200, fy(1330, .95), .95, "smile", look="witch") + tommy(1600, fy(1330, .85), .85, "smile", age="hero", flip=True)
    S["z_end"] = svg(b)
    return S


if __name__ == "__main__":
    import json
    out = Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)
    S = make()
    nfig = 0
    for k, v in S.items():
        (out / f"{k}.svg").write_text(v)
        fg = v.split(FG, 1)[1] if FG in v else ""
        figs = [f for f in getattr(v, "figs", []) if f'id="{f["pid"]}-pos"' in fg]
        (out / f"{k}.json").write_text(json.dumps(figs))
        nfig += len(figs)
    print(len(S), "drawings,", nfig, "rigged figures")
