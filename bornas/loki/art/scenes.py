"""Every illustration in "What if Loki was your dad?", built from the Doom film's kit, the Wanda cast and lcast.py.
  python3 scenes.py OUTDIR   -> OUTDIR/<name>.svg + <name>.json (the rigged figures in the animated layer)
"""
import math
import random
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from lcast import *  # noqa: F401,F403
sys.path.insert(0, str(HERE.parents[1] / "doom" / "art"))
from scenes import (rays, explosion, chains, light_beam, sparkle_field, ground, FG, throne)  # noqa: E402


def fy(y_feet, s, child=False):
    return y_feet - s * 90 * (4.7 if child else 6.45)


def speed_lines(x, y, w=900, n=9, col="#e9edf2", seed=5, dir_=-1):
    r = random.Random(seed)
    return "".join(f'<path d="M{x},{y + r.uniform(-260, 260):.0f} l{dir_ * r.uniform(w * .4, w):.0f},0" stroke="{col}" stroke-width="{r.choice((8, 12, 18))}" opacity="{r.uniform(.35, .8):.2f}" stroke-linecap="round"/>' for _ in range(n))


# ---------- backgrounds ----------
def asgard_bg(k="a"):
    b = sky("#3a5a9a", "#f2c27a", "as" + k) + glow(1750, 260, 260, "#fff3c4", .18) + ell(1750, 260, 90, 90, "#fff3c4", 'opacity=".9"')
    b += mountains(1050, "#5a6a9a", [(300, 380), (2100, 420)], snow="#eef2f7", seed=2)
    b += asgard(1060) + rainbow(-200, 1350, 900, 900)
    b += rect(0, 1050, W, 300, "#8a7a5a") + "".join(line(0, 1080 + i * 60, W, 1080 + i * 60, 4, "#7a6a4a") for i in range(5))
    return b


def hall_bg(k="h", lit=True):
    b = rect(0, 0, W, 1100, "#4a2e1e") + "".join(rect(i * 300 - 40, 0, 26, 1100, "#3a2216") for i in range(9))
    b += "".join(rect(150 + i * 560, 0, 90, 1100, "#5a3a22") + flat(f"M{150 + i * 560},0 l30,0 l0,1100 l-30,0 Z", "#7a5232", .6) for i in range(5))
    for i in range(4):
        cx = 470 + i * 560
        b += ell(cx, 380, 95, 95, ("#a81e22", "#2a5a8a", "#e1b13c", "#2f6b3f")[i]) + ell(cx, 380, 30, 30, "#c8ccd0")
    b += rect(0, 1100, W, 250, "#3a2a1e") + "".join(line(0, 1130 + i * 55, W, 1130 + i * 55, 4, "#2a1e14") for i in range(4))
    if lit:
        b += glow(1200, 600, 900, "#ffb347", .08)
    return b


def table(x, y, w=1800, col="#6a4a32"):
    return rect(x - w / 2, y, w, 50, col, 10) + rect(x - w / 2 + 60, y + 50, 50, 250, shade(col, .8)) + rect(x + w / 2 - 110, y + 50, 50, 250, shade(col, .8))


def food(x, y):
    return (ell(x - 120, y - 20, 90, 30, "#c8ccd0") + ell(x - 120, y - 40, 55, 30, "#b0503a")
            + path(f"M{x + 40},{y - 110} L{x + 100},{y - 110} Q{x + 100},{y - 40} {x + 70},{y - 20} Q{x + 40},{y - 40} {x + 40},{y - 110} Z", "#e1b13c")
            + ell(x + 220, y - 30, 70, 40, "#d9a45a"))


def jotun_bg(k="j"):
    b = sky("#5a6a82", "#c8d2dc", "jo" + k) + mountains(1000, "#6a7a90", [(400, 600), (1200, 760), (2000, 640)], snow="#f4f7fa", seed=4)
    b += mountains(1150, "#4a5a70", [(800, 380), (1700, 420)], snow="#e9eef4") + rect(0, 1150, W, 200, "#e9eef4") + snowfall(60, 5)
    return b


def sea_bg(k="s", storm=False):
    b = sky("#1a2a3e" if storm else "#3a6a9a", "#5a7a8a" if storm else "#a8d0e8", "se" + k)
    if storm:
        b += "".join(ell(x, 200 + (x % 300) / 3, 420, 120, "#2a3646") for x in range(0, 2600, 500))
    return b + sea(900, "#1f4a6a" if not storm else "#143048", 3)


def nifl_bg(k="n"):
    b = sky("#0e1424", "#3a4a62", "nf" + k) + mountains(1100, "#1a2236", [(400, 500), (1300, 620), (2100, 520)], seed=6)
    b += rect(0, 1100, W, 250, "#20283a") + mist(7, 12, 500) + mist(9, 8, 900, "#e8f2fa")
    return b


def cave_bg(k="c"):
    b = rect(0, 0, W, H, "#1a1614") + path("M0,0 L2400,0 L2400,300 Q2000,420 1600,300 Q1200,200 800,330 Q400,420 0,280 Z", "#2a2420")
    b += "".join(path(f"M{x},{0} L{x + 40},{160 + (x % 7) * 20} L{x + 80},0 Z", "#2a2420") for x in range(60, 2400, 220))
    b += rect(0, 1150, W, 200, "#24201c") + glow(1200, 700, 900, "#5dff8a", .04)
    return b


def home_bg(k="o", lit=True):
    b = rect(0, 0, W, 1100, "#5a3a26") + "".join(line(0, 120 + i * 120, W, 120 + i * 120, 6, "#4a2e1e") for i in range(9))
    b += path("M0,0 L1200,-200 L2400,0 Z", "#3a2216") + rect(0, 1100, W, 250, "#4a3424")
    b += rect(1750, 300, 380, 420, "#1a2a4a", 10) + f'<rect x="1750" y="300" width="380" height="420" rx="10" fill="none" stroke="#7a5232" stroke-width="22"/>' + moon(2020, 400, 40)
    b += hearth(500, 1110, 1.1, lit)
    return b


def woods_bg(k="w", night=True):
    b = sky("#0e1424", "#2a3a5a", "wd" + k) if night else sky("#8ab8d8", "#e8f0d8", "wd" + k)
    if night:
        b += stars(80, 3) + moon(1900, 220, 70)
    b += hills(1000, "#1a2a22" if night else "#4a7a4a", 50, 2)
    b += "".join(pine(x, 1220 + (x % 5) * 10, 700 + (x % 3) * 120, "#0f1e18" if night else "#2f5a3a") for x in range(-40, 2500, 230))
    return b


def flames(y, seed=1, n=14, h=420):
    r = random.Random(seed)
    out = ""
    for i in range(n):
        x = i * W / (n - 1) + r.uniform(-40, 40); hh = h * r.uniform(.7, 1.3)
        out += path(f"M{x - 110},{y} Q{x - 140},{y - hh * .5} {x - 20},{y - hh} Q{x - 10},{y - hh * .5} {x + 30},{y - hh * .55} Q{x + 140},{y - hh * .4} {x + 110},{y} Z", "#ff7a2e")
        out += flat(f"M{x - 60},{y} Q{x - 70},{y - hh * .4} {x},{y - hh * .65} Q{x + 60},{y - hh * .35} {x + 60},{y} Z", "#ffd36b", .9)
    return out


def crack(x, y, s=1, rot=0):
    return g('<path d="M0,0 l60,90 l-40,40 l70,120 l-30,60" fill="none" stroke="#1b1410" stroke-width="12" stroke-linejoin="round"/>', x, y, s, rot)


def bands(xs, y=1050):
    return "".join(rect(x - 22, y - 110, 44, 220, "#7a8288", 10) + rect(x - 22, y - 110, 44, 20, "#a8b0b6", 6) for x in xs)


def tear(x, y, s=1):
    return g(path("M0,-30 Q22,0 0,20 Q-22,0 0,-30 Z", "#9fd8ff"), x, y, s)


def lake_island(k="l"):
    b = sky("#1a1a2a", "#4a4a5a", "li" + k) + mountains(900, "#2a2a3a", [(300, 300), (2100, 340)]) + rect(0, 900, W, 450, "#0e1016")
    b += "".join(f'<path d="M{x},{960 + (x * 7) % 300} q40,-14 80,0" fill="none" stroke="#3a3a4a" stroke-width="6"/>' for x in range(50, 2400, 170))
    b += ell(1200, 1180, 1100, 170, "#3a3a2e") + ell(1200, 1150, 1000, 130, "#4a4a3a")
    return b


def wall_stones(x, y, w, h, col="#8a8a8a", done=1.0):
    out = ""
    rows = int(h / 80)
    for r_ in range(rows):
        ww = w if r_ / rows < done else w * .25
        for c in range(int(ww / 160) + 1):
            out += rect(x + c * 160 + (r_ % 2) * 80 - 80 * (r_ % 2 and c == 0), y - (r_ + 1) * 80, 156, 76, col if (r_ + c) % 3 else shade(col, .88), 6)
    return out


def sunmoon(x, y, s=1):
    return g(glow(-200, 0, 200, "#ffd36b", .3) + ell(-200, 0, 110, 110, "#ffd36b") + moon(200, 0, 100), x, y, s)


def wolves_chase(y=500):
    return wolf(700, y, .55, "angry", flip=False, col="#3a3a44") + glow(1500, y - 300, 260, "#ffd36b", .35) + ell(1500, y - 300, 140, 140, "#ffd36b") + \
        wolf(1700, y + 450, .5, "angry", col="#3a3a44") + moon(2150, y + 150, 90)


def chain_burst(x, y, s=1):
    b = ""
    for i, a in enumerate(range(0, 360, 40)):
        dx, dy = 260 * math.cos(math.radians(a)), 260 * math.sin(math.radians(a))
        b += ell(dx, dy, 40, 24, "#7a8288", f'transform="rotate({a} {dx} {dy})"')
    return g(glow(0, 0, 300, "#fff6d8", .4) + b + explosion(0, 0, .35), x, y, s)


def book_cover(x, y, s=1):
    b = rect(-260, -340, 520, 680, "#2f6b3f", 16) + '<rect x="-230" y="-310" width="460" height="620" rx="12" fill="none" stroke="#d9a92e" stroke-width="10"/>'
    b += g(circlet(120), 0, -40, 1) + f'<text x="0" y="220" text-anchor="middle" font-family="Georgia, serif" font-size="64" font-weight="700" fill="#d9a92e">EDDA</text>'
    return g(b, x, y, s)


def screen_room():
    b = rect(0, 0, W, H, "#0a0a10") + rect(300, 120, 1800, 760, "#1a2a3a", 10)
    b += glow(1200, 500, 900, "#9fd8ff", .12)
    b += "".join(ell(x, 1180, 120, 150, "#15151c") for x in range(150, 2400, 260)) + "".join(ell(x + 130, 1320, 130, 150, "#101016") for x in range(0, 2400, 260))
    return b


def make():
    S = {}

    # ================= 00 hook =================
    b = sky("#0e1424", "#2a3a5a", "hw") + stars(90, 2) + moon(1800, 260, 110) + hills(1100, "#141e2e", 60, 2) + FG
    b += wolf(1000, 1250, 1.15, "angry", jaws=True)
    S["h_wolf"] = svg(b)

    b = sky("#05070f", "#101a30", "hs") + stars(220, 3, 1350) + FG + world_serpent(1200, 680, 430)
    S["h_world"] = svg(b)

    b = nifl_bg("h") + throne(1200, 1150, 1.15) + FG + glow(1200, 650, 600, "#9fd8ff", .1)
    b += hel(1200, fy(1180, .95), .95, "neutral", pose="stand") + ghost(500, 1250, 1.0) + ghost(1900, 1250, .9, flip=True) + ghost(300, 1300, .8)
    S["h_hel"] = svg(b)

    b = asgard_bg("h") + FG + eight_legged(1450, 1280, .85, foal=True)
    b += loki(800, fy(1290, .9), .9, "worried", pose="face", look="plain")
    S["h_sleipnir"] = svg(b)

    b = hall_bg("hg") + FG + glow(1200, 900, 500, "#ffd36b", .12)
    b += odin(1200, fy(1300, 1.05), 1.05, "angry", pose="point", prop=spear) + god(500, fy(1300, .9), .9, 0, "angry") + god(1900, fy(1300, .9), .9, 2, "angry", flip=True)
    b += baby(1200, 1180, .75, LOKI_HAIR, "#4f7a5a", expr="neutral")
    S["h_gods"] = svg(b)

    b = jotun_bg("ht") + FG
    b += odin(700, fy(1300, .85), .85, "determined", pose="walk", prop=spear) + thor(1050, fy(1300, .85), .85, "determined", pose="walk") + tyr(1400, fy(1300, .85), .85, "determined", pose="walk", prop=chain_prop)
    b += god(1750, fy(1300, .8), .8, 4, "determined", pose="walk", prop=torch_prop)
    S["h_taken"] = svg(b)

    b = cave_bg("hy") + FG + glow(1200, 650, 500, "#5dff8a", .1)
    b += narfi(1200, fy(1300, 1.1), 1.1, "worried", pose="stand")
    S["h_you"] = svg(b)

    b = sky("#05100a", "#163a24", "hti") + stars(120, 6) + FG + glow(1200, 600, 750, MAGIC, .16) + rays(1200, 560, 13, 1300, MAGIC_L, 4)
    b += '<g opacity=".55">' + wolf(450, 1150, .55, "angry", col="#20302a") + eight_legged(2000, 1150, .5, col="#20302a") + '</g>'
    b += loki(1200, fy(1320, 1.1), 1.1, "smile", pose="raise", prop=magic_hands())
    S["h_title"] = svg(b)

    # ================= 01 father =================
    b = asgard_bg("f1") + FG + loki(1200, fy(1300, 1.05), 1.05, "smile", pose="stand")
    S["f_loki"] = svg(b)

    b = jotun_bg("f2") + FG
    b += wperson(800, fy(1300, 1.2), 1.2, "#b8c4cc", "#3a3a44", "messy", "#4a5a6a", "#3a4450", "#1a1a1a", "angry", "stand", False, beard="#3a3a44", kind="farbauti")
    b += wperson(1600, fy(1300, 1.15), 1.15, "#c8d0d8", "#5a4a5a", "long", "#5a4a6a", "#3a3a4a", "#1a1a1a", "neutral", "stand", True, female=True, robe=True, kind="laufey")
    S["f_giants"] = svg(b)

    b = hall_bg("f3") + table(1200, 960) + food(700, 960) + food(1700, 960) + FG
    b += odin(1200, fy(1250, .8), .8, "smile", pose="hold", hat=False, prop=cup) + loki(1650, fy(1250, .8), .8, "smile", pose="fist", prop=cup)
    b += god(500, fy(1250, .75), .75, 1, "smile") + thor(2000, fy(1250, .78), .78, "smile", flip=True)
    S["f_feast"] = svg(b)

    b = asgard_bg("f4") + FG
    b += thor(1500, fy(1300, .95), .95, "smile", flip=True) + loki(900, fy(1300, .95), .95, "smile", pose="reach")
    b += g(path("M0,0 l-14,-60 l24,-4 Z", LOKI_SKIN) + path("M14,0 l10,-62 l22,6 Z", LOKI_SKIN), 650, 820, 1.0)
    S["f_lies"] = svg(b)

    b = hall_bg("f5") + FG
    b += odin(600, fy(1300, .9), .9, "angry", pose="point", hat=False) + thor(1050, fy(1300, .9), .9, "angry") + loki(1700, fy(1300, .95), .95, "worried", pose="wide", flip=True)
    S["f_trouble"] = svg(b)

    b = hall_bg("f6") + FG + sparkle_field(31, 40, "#ffd36b")
    b += god(500, fy(1300, .85), .85, 0, "smile", pose="raise") + god(900, fy(1300, .85), .85, 3, "smile", pose="raise") + loki(1500, fy(1300, .95), .95, "smile", pose="point", flip=True)
    S["f_saves"] = svg(b)

    # ================= 02 born =================
    b = asgard_bg("b1") + FG + sigyn(1200, fy(1300, 1.0), 1.0, "smile", pose="stand")
    S["b_sigyn"] = svg(b)

    b = home_bg("b2") + FG + glow(1200, 700, 500, "#ffd36b", .12)
    b += sigyn(1050, fy(1250, .95), .95, "smile", pose="carry", prop=lambda h: baby((h[0][0] + h[1][0]) / 2, (h[0][1] + h[1][1]) / 2 - 50, .7, LOKI_HAIR, "#4f7a5a"))
    b += loki(1550, fy(1250, .95), .95, "smile", pose="stand", flip=True, look="plain")
    S["b_baby"] = svg(b)

    b = home_bg("b3") + FG
    b += narfi(1000, fy(1250, .9, True), .9, "smile", age="kid") + vali(1350, fy(1250, .8, True), .8, "smile", age="kid", flip=True)
    S["b_vali"] = svg(b)

    b = home_bg("b4", lit=True) + rect(800, 1000, 700, 140, "#8a6a4a", 14) + rect(800, 940, 700, 90, "#c8b090", 20) + FG
    b += narfi(1000, fy(1060, .7, True), .7, "smile", age="kid", pose="raise") + vali(1300, fy(1060, .65, True), .65, "smile", age="kid", pose="raise")
    b += loki(1800, fy(1280, .9), .9, "smile", pose="cast", flip=True, look="plain", prop=magic_hands(rr=50))
    b += g(path("M0,0 q-40,-40 -10,-60 q20,10 10,60 Z", "#5dff8a") + path("M0,0 q40,-40 10,-60 q-20,10 -10,60 Z", "#5dff8a") + ell(0, 10, 14, 24, INK), 1450, 600, 1.2)
    S["b_fly"] = svg(b)

    b = home_bg("b5") + rect(1950, 500, 320, 600, "#3a2216", 8) + rect(1980, 530, 260, 570, "#0e1424") + FG
    b += loki(2050, fy(1250, .9), .9, "smile", pose="wide", flip=True, look="plain")
    b += narfi(1450, fy(1250, .75, True), .75, "smile", age="kid", pose="run") + vali(1100, fy(1250, .7, True), .7, "smile", age="kid", pose="run")
    S["b_home"] = svg(b)

    b = home_bg("b6") + FG + glow(700, 800, 600, "#ffb347", .1)
    b += loki(1150, fy(1250, .9), .9, "smile", look="plain") + sigyn(1550, fy(1250, .88), .88, "smile", flip=True)
    b += narfi(1350, fy(1250, .65, True), .65, "smile", age="kid") + vali(900, fy(1250, .6, True), .6, "smile", age="kid")
    S["b_family"] = svg(b)

    b = hall_bg("b7") + table(1200, 960, 2000) + food(500, 960) + food(1500, 960) + FG
    b += narfi(900, fy(1250, .7, True), .7, "neutral", age="kid") + loki(550, fy(1250, .8), .8, "smile", look="plain")
    b += god(1750, fy(1250, .95), .95, 2, "smile", pose="point", flip=True)
    S["b_dinner"] = svg(b)

    b = hall_bg("b8") + table(1200, 960, 2000) + food(1500, 960) + FG
    b += narfi(900, fy(1250, .7, True), .7, "shock", age="kid") + loki(550, fy(1250, .8), .8, "worried", look="plain", pose="face")
    b += god(1750, fy(1250, .95), .95, 2, "smile", flip=True)
    S["b_shock"] = svg(b)

    # ================= 03 siblings =================
    b = jotun_bg("s1") + FG + angrboda(1200, fy(1300, 1.15), 1.15, "neutral", pose="stand")
    S["s_angrboda"] = svg(b)

    b = jotun_bg("s2") + FG + angrboda(1500, fy(1300, 1.05), 1.05, "smile", pose="wide", flip=True)
    b += hel(800, fy(1300, .7, True), .7, "neutral", age="kid") + pup(450, 1300, .9) + serpent_head(1050, 1300, .55, "calm", young=True, neck=True)
    S["s_three"] = svg(b)

    b = jotun_bg("s3") + FG + glow(1200, 700, 500, "#9fd8ff", .1) + hel(1200, fy(1300, 1.15, True), 1.15, "neutral", age="kid")
    S["s_hel"] = svg(b)

    b = jotun_bg("s4") + FG + pup(1100, 1300, 1.6)
    S["s_fenrir"] = svg(b)

    b = jotun_bg("s5") + rect(0, 1100, W, 250, "#5a7a9a") + FG + serpent_head(1300, 1250, .95, "calm", young=True)
    S["s_jor"] = svg(b)

    b = hall_bg("s6") + throne(1200, 1150, 1.15) + FG + glow(1200, 600, 600, "#ffd36b", .1)
    b += odin(1200, fy(1180, .95), .95, "neutral", pose="stand", prop=spear)
    b += g(path("M0,0 q40,-60 100,-40 q-20,20 10,40 q-60,20 -110,0 Z", "#15121a"), 700, 500, 1.4) + g(path("M0,0 q-40,-60 -100,-40 q20,20 -10,40 q60,20 110,0 Z", "#15121a"), 1700, 520, 1.4)
    S["s_odin"] = svg(b)

    b = sky("#1a0e0a", "#7a2a1a", "s7") + glow(1200, 400, 500, "#ffd36b", .3) + ell(1200, 400, 200, 200, "#ffd36b")
    b += '<g opacity=".8">' + wolf(1300, 760, 1.1, "angry", jaws=True, col="#15121a") + '</g>' + hills(1150, "#2a1410", 40, 2) + FG
    b += odin(500, fy(1300, .9), .9, "shock", pose="face", prop=spear)
    S["s_vision"] = svg(b)

    b = hall_bg("s8") + FG
    b += god(500, fy(1300, .9), .9, 0, "angry") + odin(900, fy(1300, .95), .95, "angry", hat=False) + god(1300, fy(1300, .9), .9, 4, "angry", flip=True)
    b += loki(1900, fy(1300, .95), .95, "worried", flip=True)
    S["s_judge"] = svg(b)

    b = jotun_bg("s9")
    b += '<g style="filter:brightness(0)" opacity=".55">' + odin(500, fy(1350, 1.7), 1.7, "angry", prop=spear) + thor(1950, fy(1350, 1.7), 1.7, "angry", flip=True) + '</g>' + FG
    b += hel(950, fy(1300, .75, True), .75, "worried", age="kid") + pup(1350, 1300, .8, "sad") + serpent_head(1700, 1300, .45, "calm", young=True)
    S["s_innocent"] = svg(b)

    S["s_march"] = S["h_taken"]

    # ================= 04 serpent =================
    b = sea_bg("j1") + rect(0, 700, 900, 650, "#5a5a52") + FG
    b += serpent_head(1300, 1180, .8, "calm", young=True) + odin(450, fy(720, .7), .7, "angry", pose="point", prop=spear)
    S["j_small"] = svg(b)

    b = sea_bg("j2", storm=True) + rect(0, 650, 800, 700, "#4a4a44") + FG + foam(1500, 900, 400)
    b += g(serpent_head(0, 0, .6, "angry", young=True, neck=True), 1550, 750, 1, 160)
    b += odin(450, fy(670, .75), .75, "angry", pose="wide", prop=spear)
    S["j_throw"] = svg(b)

    b = rect(0, 0, W, H, "#0e2a44") + "".join(f'<circle cx="{x}" cy="{y}" r="{r_}" fill="#9fd8ff" opacity=".3"/>' for x, y, r_ in ((300, 300, 20), (500, 900, 14), (2000, 400, 26), (1800, 1100, 18), (900, 200, 12))) + FG
    b += coils(500, 1350, 1.2, 4, gap=420) + serpent_head(1950, 1250, .9, "calm", neck=True)
    S["j_grows"] = svg(b)

    b = sky("#05070f", "#101a30", "j4") + stars(240, 8, 1350) + FG + world_serpent(1200, 680, 470)
    S["j_world"] = svg(b)

    b = sea_bg("j5") + FG + longship(1200, 1000, .7, sail="#c8b48a")
    b += thor(1000, fy(980, .65), .65, "determined", pose="hold") + hymir(1450, fy(980, .7), .7, "worried", flip=True)
    b += line(1030, 650, 1700, 1300, 6, "#f4efe6") + ell(1750, 1320, 60, 40, "#b0503a")
    S["j_fishing"] = svg(b)

    b = sea_bg("j6", storm=True) + FG + longship(1200, 1000, .7)
    b += thor(1000, fy(980, .65), .65, "angry", pose="fist") + hymir(1450, fy(980, .7), .7, "shock", pose="reach", flip=True)
    b += serpent_head(1950, 1150, .55, "angry", neck=True) + foam(1950, 960, 300)
    S["j_cut"] = svg(b)

    b = rect(0, 0, W, H, "#06121e") + FG + glow(1200, 700, 500, "#ffd84a", .08)
    b += path("M700,700 Q1200,420 1700,700 Q1200,980 700,700 Z", "#ffd84a") + ell(1200, 700, 60, 240, INK) + ell(1160, 580, 26, 26, "#fff")
    b += f'<path d="M600,520 L1800,600" stroke="{INK}" stroke-width="40" stroke-linecap="round"/>' + path("M0,0 L2400,0 L2400,500 Q1200,380 0,500 Z", "#123a2c", 'opacity=".7"') + path("M0,1350 L2400,1350 L2400,900 Q1200,1020 0,900 Z", "#123a2c", 'opacity=".7"')
    S["j_eye"] = svg(b)

    # ================= 05 sister =================
    b = nifl_bg("x1") + FG + glow(1200, 700, 600, "#9fd8ff", .1) + hel(1200, fy(1300, 1.1), 1.1, "neutral", crown=False)
    S["x_hel"] = svg(b)

    b = nifl_bg("x2") + FG + glow(1200, 300, 500, "#ffd36b", .12)
    b += g(path("M-700,0 L700,0 L500,200 L-500,200 Z", "#3a3a44") + '', 1200, 120, 1)
    b += odin(1200, fy(300, .45), .45, "angry", pose="point", prop=spear) + hel(1200, fy(1250, .85), .85, "sad", crown=False, pose="reach")
    S["x_niflheim"] = svg(b)

    b = nifl_bg("x3") + gate(1900, 1200, .9) + FG
    b += "".join(ghost(x, 1260 + (i % 2) * 40, .9 - i * .05, flip=True) for i, x in enumerate((300, 600, 900, 1200, 1500)))
    S["x_souls"] = svg(b)

    b = nifl_bg("x4") + rect(0, 0, W, H, "#141a2a", 0, 'opacity=".6"') + table(1200, 960, 1600, "#3a3f4f") + FG
    b += ell(900, 950, 140, 30, "#c8ccd0") + g(path("M0,0 l200,-20 l20,20 l-220,10 Z", "#c8ccd0") + rect(-80, -10, 80, 20, "#3a2a22", 4), 1450, 940, 1)
    b += rect(1800, 900, 500, 160, "#3a3f4f", 20) + rect(1820, 860, 160, 70, "#d8e6f2", 20)
    S["x_hall"] = svg(b)

    b = nifl_bg("x5") + throne(1200, 1150, 1.2) + FG + glow(1200, 600, 700, "#9fd8ff", .12)
    b += hel(1200, fy(1180, 1.0), 1.0, "smile", pose="stand") + ghost(450, 1280, 1.0) + ghost(1950, 1280, 1.0, flip=True)
    S["x_queen"] = svg(b)

    b = asgard_bg("x6") + FG + god(700, fy(1300, .9), .9, 0, "smile") + odin(1200, fy(1300, .95), .95, "smile", prop=spear) + god(1700, fy(1300, .9), .9, 2, "smile", flip=True)
    S["x_gods"] = svg(b)

    # ================= 06 horse =================
    b = asgard_bg("o1") + FG + loki(1200, fy(1300, 1.05), 1.05, "worried", pose="face")
    S["o_sheep"] = svg(b)

    b = asgard_bg("o2") + wall_stones(200, 1060, 2000, 400, done=.35) + FG
    b += builder(800, fy(1300, 1.1), 1.1, "smile", pose="point") + mare(1600, 1300, .8, stallion=True)
    S["o_builder"] = svg(b)

    b = sky("#1a2a4a", "#5a7aaa", "o3") + stars(60, 4) + FG + sunmoon(900, 600, 1.4)
    b += sigyn(1750, fy(1300, .95), .95, "shock")[:0] + wperson(1750, fy(1300, .95), .95, "#f2cfb2", "#e6a04a", "wavy", "#e9a0c0", "#b0607a", "#2a201b", "shock", "stand", True, female=True, robe=True, belt="#e1b13c", kind="freyja")
    S["o_price"] = svg(b)

    b = hall_bg("o4") + FG
    b += loki(1500, fy(1300, .95), .95, "smile", pose="wide", flip=True) + odin(700, fy(1300, .9), .9, "worried", hat=False) + god(1000, fy(1300, .85), .85, 1, "worried")
    S["o_council"] = svg(b)

    b = sky("#0e1424", "#2a3a5a", "o5") + stars(80, 5) + moon(2000, 200, 70) + wall_stones(100, 1060, 2200, 500, done=.6) + rect(0, 1060, W, 290, "#5a5a52") + FG
    b += mare(1000, 1280, .9, stallion=True) + rect(1350, 1000, 600, 300, "#8a8a8a", 20) + line(1300, 1100, 1350, 1100, 12, "#7a5a32")
    S["o_haul"] = svg(b)

    b = asgard_bg("o6") + wall_stones(100, 1060, 2200, 640, done=.95) + FG
    b += builder(1800, fy(1300, .9), .9, "smile", pose="wide")
    S["o_wall"] = svg(b)

    b = hall_bg("o7") + FG
    b += odin(800, fy(1300, 1.0), 1.0, "angry", pose="point", hat=False) + thor(400, fy(1300, .95), .95, "angry", pose="fist") + loki(1600, fy(1300, .95), .95, "shock", pose="face", flip=True)
    S["o_threat"] = svg(b)

    b = woods_bg("o8", night=False) + FG + glow(1200, 700, 500, MAGIC, .14)
    b += loki(1200, fy(1300, 1.0), 1.0, "determined", pose="cast", prop=magic_hands())
    S["o_think"] = svg(b)

    b = woods_bg("o9", night=True) + FG + glow(900, 900, 400, MAGIC, .1)
    b += mare(900, 1280, .9) + mare(1850, 1280, .8, stallion=True, flip=True)
    b += "".join(g(path("M0,0 q10,-20 20,0 q-10,20 -20,0 Z", "#ff6a8a"), 1500 + i * 60, 800 - i * 40) for i in range(3))
    S["o_mare"] = svg(b)

    b = woods_bg("oa", night=True) + FG + speed_lines(700, 1000, 600, 7, "#c8d2dc", 3, 1)
    b += mare(1300, 1270, .7, flip=True) + mare(1900, 1270, .7, stallion=True, flip=True)
    S["o_chase"] = svg(b)

    b = asgard_bg("ob") + FG
    b += loki(800, fy(1300, .95), .95, "smile", pose="wide", look="plain") + eight_legged(1550, 1290, .85, foal=True)
    S["o_foal"] = svg(b)

    b = sky("#5a8ad8", "#e8f0fa", "oc") + "".join(ell(x, 1100 + (x % 3) * 40, 300, 90, "#fff") for x in range(0, 2600, 380)) + FG + speed_lines(400, 800, 700, 9, "#fff", 5, -1)
    b += eight_legged(1300, 1000, 1.0, gallop=True)
    S["o_sleipnir"] = svg(b)

    b = asgard_bg("od") + FG
    b += loki(700, fy(1300, .9), .9, "sad", pose="reach") + eight_legged(1250, 1290, .7) + odin(1800, fy(1300, .95), .95, "smile", flip=True, prop=spear)
    S["o_gift"] = svg(b)

    b = sky("#7a2a1a", "#e8a05a", "oe") + hills(1150, "#4a2a1a", 50, 2) + FG + speed_lines(300, 800, 700, 9, "#ffe2b0", 7, -1)
    b += eight_legged(1200, 1150, 1.0, gallop=True) + odin(1250, fy(820, .7), .7, "determined", pose="point", prop=spear)
    S["o_ride"] = svg(b)

    # ================= 07 wolf =================
    b = asgard_bg("w1") + FG + pup(1150, 1300, 1.7)
    S["w_pup"] = svg(b)

    b = asgard_bg("w2") + FG + pup(1200, 1300, 1.1)
    b += god(500, fy(1300, .85), .85, 0, "worried") + god(800, fy(1300, .85), .85, 3, "worried") + god(1750, fy(1300, .85), .85, 4, "worried", flip=True) + god(2050, fy(1300, .85), .85, 1, "worried", flip=True)
    S["w_asgard"] = svg(b)

    b = asgard_bg("w3") + FG + pup(1450, 1300, 1.2, flip=True) + narfi(850, fy(1300, .9, True), .9, "shock", age="kid", pose="stand")
    S["w_meet"] = svg(b)

    b = asgard_bg("w4") + FG + sparkle_field(14, 20, "#ffd36b") + pup(1350, 1300, 1.1, flip=True) + narfi(850, fy(1300, .9, True), .9, "smile", age="kid", pose="raise")
    S["w_play"] = svg(b)

    b = asgard_bg("w5") + FG + pup(1500, 1300, 1.3, flip=True) + tyr(850, fy(1300, 1.0), 1.0, "smile", pose="reach", prop=meat)
    S["w_tyr"] = svg(b)

    b = asgard_bg("w6") + FG + wolf(1500, 1300, .75, "happy", flip=True) + tyr(800, fy(1300, .95), .95, "smile", pose="reach")
    S["w_friends"] = svg(b)

    b = asgard_bg("w7") + FG + wolf(1450, 1300, .95, "happy", flip=True) + narfi(700, fy(1300, .75, True), .75, "shock", age="kid")
    S["w_grow"] = svg(b)

    b = asgard_bg("w8") + FG + wolf(1250, 1300, 1.9, "sly", flip=True)
    b += g(rect(-180, -260, 360, 260, "#c9b28f") + path("M-220,-260 L0,-420 L220,-260 Z", "#8a3b2a") + rect(-50, -140, 100, 140, "#4a3222", 6), 2150, 1300, .7)
    S["w_huge"] = svg(b)

    b = hall_bg("w9", lit=False) + '<g opacity=".5">' + wolf(1500, 1200, 1.4, "angry", jaws=True, col="#0a0a10") + '</g>' + FG
    b += odin(700, fy(1300, 1.0), 1.0, "worried", hat=False, prop=spear)
    S["w_prophecy"] = svg(b)

    b = asgard_bg("wa") + FG + wolf(1550, 1300, 1.0, "sly", flip=True) + chains(1150, 1000, 700, 400)
    b += god(500, fy(1300, .85), .85, 0, "smile", pose="hold") + tyr(850, fy(1300, .85), .85, "worried")
    S["w_leyding"] = svg(b)

    b = asgard_bg("wb") + FG + wolf(1500, 1300, 1.0, "angry", flip=True) + chain_burst(1350, 900, 1.0)
    b += god(500, fy(1300, .85), .85, 0, "shock") + tyr(850, fy(1300, .85), .85, "shock")
    S["w_break"] = svg(b)

    b = asgard_bg("wc") + FG + wolf(1550, 1300, 1.1, "sly", flip=True) + chains(1100, 950, 900, 500) + chains(1100, 1080, 900, 400)
    b += thor(500, fy(1300, .85), .85, "determined", pose="hold")
    S["w_dromi"] = svg(b)

    b = asgard_bg("wd") + FG + wolf(1550, 1300, 1.1, "angry", flip=True, jaws=True) + chain_burst(1250, 900, 1.3)
    b += thor(500, fy(1300, .85), .85, "shock")
    S["w_break2"] = svg(b)

    b = asgard_bg("we") + FG
    b += "".join(god(300 + i * 380, fy(1300, .85), .85, i, "smile") for i in range(4)) + wolf(1950, 1300, .7, "sly", flip=True)
    S["w_smiles"] = svg(b)

    # ================= 08 ribbon =================
    b = rect(0, 0, W, H, "#1a120e") + glow(1200, 800, 700, "#ff9a3a", .14) + FG
    b += "".join(dwarf(600 + i * 400, fy(1300, .9, True), .9, i, "determined", pose="hammer") for i in range(3)) + god(1950, fy(1300, .85), .85, 4, "neutral", flip=True)
    b += explosion(1000, 1180, .12)
    S["r_forge"] = svg(b)

    b = rect(0, 0, W, H, "#1a120e") + glow(1200, 700, 500, RIBBON, .2) + FG
    b += "".join(dwarf(700 + i * 500, fy(1300, .95, True), .95, i, "smile", pose="raise") for i in range(3))
    b += f'<path d="M500,500 Q1200,300 1900,520" fill="none" stroke="{RIBBON}" stroke-width="40" opacity=".4"/><path d="M500,500 Q1200,300 1900,520" fill="none" stroke="#fff" stroke-width="10"/>'
    S["r_dwarves"] = svg(b)

    b = rect(0, 0, W, H, "#0e0e18") + sparkle_field(5, 50, RIBBON) + FG
    b += f'<path d="M100,900 C600,300 1000,1200 1400,600 S2100,400 2300,700" fill="none" stroke="{RIBBON}" stroke-width="90" opacity=".25"/><path d="M100,900 C600,300 1000,1200 1400,600 S2100,400 2300,700" fill="none" stroke="#fff" stroke-width="24"/>'
    S["r_ribbon"] = svg(b)

    def icon_card(x, label, body):
        return g(rect(-260, -300, 520, 600, "#f6efdc", 30) + body + f'<text x="0" y="250" text-anchor="middle" font-family="Inter, sans-serif" font-weight="800" font-size="46" fill="{INK}">{label}</text>', x, 680)

    cat = path("M-120,40 Q-140,-80 -60,-100 L-80,-170 L-20,-120 L40,-120 L90,-170 L80,-100 Q150,-60 120,40 Z", "#3a3a44")
    paw = "".join(ell(dx, dy, 18, 22, "#3a3a44") for dx, dy in ((-40, -40), (0, -60), (40, -40))) + ell(0, 10, 40, 34, "#3a3a44")
    beard = path("M-120,-140 Q0,-60 120,-140 Q100,40 0,90 Q-100,40 -120,-140 Z", "#8a5a32")
    mtn = path("M-200,80 L-60,-160 L40,-40 L100,-120 L200,80 Z", "#6a7a90") + "".join(line(dx, 80, dx + 30, 160, 8, "#7a5a32") for dx in (-120, -20, 80))
    bear = ell(0, -20, 140, 110, "#6a4a2f") + ell(-90, -110, 40, 40, "#6a4a2f") + ell(90, -110, 40, 40, "#6a4a2f") + ell(0, 20, 50, 34, "#c9a080")
    fish = salmon(0, -20, .9)
    bubbles = "".join(f'<circle cx="{dx}" cy="{dy}" r="{r_}" fill="#9fd8ff" stroke="{INK}" stroke-width="5"/>' for dx, dy, r_ in ((140, -120, 26), (180, -190, 18), (150, -250, 12)))
    bird = path("M-140,0 Q-40,-120 80,-60 L150,-80 L110,-30 Q40,60 -140,0 Z", "#5ab0e0") + ell(40, -60, 10, 10, INK) + path("M-60,-40 Q-20,-140 60,-100 Z", "#3a8ac0")
    b = rect(0, 0, W, H, "#0e0e18") + FG + icon_card(500, "A CAT'S STEPS", paw) + icon_card(1200, "A WOMAN'S BEARD", beard) + icon_card(1900, "A MOUNTAIN'S ROOTS", mtn)
    S["r_six1"] = svg(b)
    b = rect(0, 0, W, H, "#0e0e18") + FG + icon_card(500, "A BEAR'S SINEWS", bear) + icon_card(1200, "A FISH'S BREATH", fish + bubbles) + icon_card(1900, "A BIRD'S SPIT", bird)
    S["r_six2"] = svg(b)

    b = lake_island("r7") + FG + wolf(1400, 1180, .85, "sly", flip=True)
    b += "".join(god(400 + i * 260, fy(1180, .7), .7, i, "neutral") for i in range(3))
    S["r_island"] = svg(b)

    b = lake_island("r8") + FG + wolf(1550, 1180, 1.05, "sly", flip=True)
    b += god(700, fy(1180, .85), .85, 0, "smile", pose="hold", prop=ribbon_prop)
    S["r_suspect"] = svg(b)

    b = lake_island("r9") + FG + wolf(1250, 1200, 1.3, "angry", flip=True, jaws=True)
    S["r_promise"] = svg(b)

    b = lake_island("ra") + FG + wolf(1850, 1180, .8, "sly", flip=True)
    b += "".join(god(350 + i * 300, fy(1180, .8), .8, i, "worried", pose="face" if i % 2 else "stand") for i in range(4))
    S["r_nobody"] = svg(b)

    b = lake_island("rb") + FG + wolf(1850, 1180, .8, "sad", flip=True) + glow(1200, 700, 400, "#ffd36b", .12)
    b += tyr(1200, fy(1180, .95), .95, "determined", pose="reach") + god(500, fy(1180, .8), .8, 1, "shock") + god(800, fy(1180, .8), .8, 4, "shock")
    S["r_tyr"] = svg(b)

    b = lake_island("rc") + FG + wolf(1300, 1200, 1.15, "angry", flip=True, bound=True, jaws=True)
    S["r_bound"] = svg(b)

    b = lake_island("rd") + FG
    b += "".join(god(300 + i * 450, fy(1180, .85), .85, i, "smile", pose="raise" if i % 2 else "wide") for i in range(5))
    S["r_laugh"] = svg(b)

    b = lake_island("re") + FG + glow(1200, 700, 500, "#ffd36b", .08)
    b += tyr(1200, fy(1250, 1.1), 1.1, "sad", pose=K_TUCK, prop=lambda h: ell(h[1][0], h[1][1], 62, 54, "#e9dcc0") + f'<path d="M{h[1][0] - 50},{h[1][1] - 10} q50,24 100,0 M{h[1][0] - 44},{h[1][1] + 22} q44,20 88,0" fill="none" stroke="#c8b898" stroke-width="7"/>')
    S["r_tyrsad"] = svg(b)

    b = lake_island("rf") + FG
    b += f'<path d="M1420,950 Q1600,1150 1500,1350" fill="none" stroke="#5ab0e0" stroke-width="80" opacity=".7"/><path d="M1420,950 Q1600,1150 1500,1350" fill="none" stroke="#c8ecff" stroke-width="14"/>'
    b += wolf(1100, 1180, .9, "sad", flip=False, bound=True, jaws=True) + line(1460, 690, 1500, 860, 16, "#c8ccd0")
    S["r_river"] = svg(b)

    # ================= 09 baldr =================
    b = home_bg("l1", lit=False) + FG
    b += loki(1650, fy(1250, .95), .95, "angry", pose="stand", flip=True, look="plain") + narfi(900, fy(1250, .95), .95, "worried")
    S["l_older"] = svg(b)

    b = asgard_bg("l2") + FG + glow(1200, 650, 600, "#ffd36b", .25) + rays(1200, 560, 11, 1100, "#fff3c4", 3) + baldr(1200, fy(1300, 1.05), 1.05, "smile")
    S["l_baldr"] = svg(b)

    b = home_bg("l3", lit=False) + rect(700, 1000, 1000, 140, "#8a6a4a", 14) + rect(700, 950, 1000, 80, "#e9eef4", 20) + FG
    b += g(baldr(0, 0, .7, "worried", pose="stand"), 1150, 760, 1, -80)
    S["l_dream"] = svg(b)

    b = asgard_bg("l4") + FG + frigg(1200, fy(1300, 1.0), 1.0, "determined", pose="wide")
    b += path("M300,1300 Q250,1150 330,1050 Q360,1150 400,1100 Q420,1200 380,1300 Z", "#ff9a3a") + g(path("M-120,0 Q-140,-160 0,-180 Q140,-160 120,0 Z", "#8a8a8a"), 600, 1300)
    b += pup(1900, 1300, .6)[:0] + g(path("M-80,0 Q-90,-60 -30,-80 L-40,-120 L0,-90 L30,-120 L30,-80 Q80,-60 70,0 Z", "#c9a080"), 1850, 1300, 1.5) + g(rect(-100, -40, 200, 40, "#c8ccd0", 6), 2150, 1300)
    S["l_frigg"] = svg(b)

    b = woods_bg("l5", night=False) + FG + glow(1200, 700, 300, "#fff3c4", .2)
    b += rect(1120, 700, 160, 600, "#6a4a32", 10) + path("M1200,820 Q1400,760 1500,640", "none")[:0] + line(1260, 820, 1480, 660, 40, "#6a4a32")
    b += "".join(ell(x, y, r_, r_ * .8, "#3f7a3a") for x, y, r_ in ((1000, 520, 260), (1400, 460, 280), (1200, 380, 300), (1650, 560, 200)))
    b += sprig(1480, 700, 1.6)
    S["l_mistletoe"] = svg(b)

    b = asgard_bg("l6") + FG + glow(1200, 650, 500, "#ffd36b", .2) + baldr(1200, fy(1300, .95), .95, "smile", pose="wide")
    b += god(400, fy(1300, .85), .85, 0, "smile", pose="point") + god(1950, fy(1300, .85), .85, 2, "smile", pose="point", flip=True)
    b += "".join(g(path("M-30,-10 L30,-10 L20,20 L-20,20 Z", "#8a8a8a"), x, y) for x, y in ((850, 600), (1550, 700), (950, 900)))
    S["l_game"] = svg(b)

    b = woods_bg("l7", night=True) + FG + glow(1200, 650, 400, MAGIC, .12) + loki(1200, fy(1300, 1.0), 1.0, "smile", pose="reach", prop=dart_prop)
    S["l_finds"] = svg(b)

    b = asgard_bg("l8") + FG + loki(800, fy(1300, .95), .95, "smile", pose="reach", prop=dart_prop) + hod(1500, fy(1300, .95), .95, "neutral", flip=True)
    S["l_hod"] = svg(b)

    b = asgard_bg("l9") + FG + hod(1250, fy(1300, 1.0), 1.0, "smile", pose="aim", prop=dart_prop) + loki(800, fy(1300, .95), .95, "smile", pose="point")
    S["l_guide"] = svg(b)

    b = asgard_bg("la") + FG + speed_lines(1300, 760, 800, 7, "#fff", 9, 1) + hod(700, fy(1300, .95), .95, "neutral", pose="point")
    b += g(dart_prop(((0, 0), (0, 0))), 1850, 760, 1.0, 40)
    S["l_throw"] = svg(b)

    b = asgard_bg("lb") + rect(0, 0, W, H, "#1a1a2a", 0, 'opacity=".45"') + FG
    b += "".join(god(350 + i * 430, fy(1300, .85), .85, i, "shock", pose="face" if i % 2 else "stand") for i in range(5))
    S["l_fall"] = svg(b)

    b = nifl_bg("lc") + gate(1100, 1250, .8) + FG + speed_lines(400, 700, 700, 7, "#cfe0ee", 4, -1)
    b += wperson(1190, 470, .55, "#e8b089", "#c9a24a", "short", "#2a5a7a", "#1a3a4a", "#1a1a1a", "determined", "point", False, kind="hermod") + eight_legged(1250, 900, .75, gallop=True)
    S["l_ride"] = svg(b)

    b = nifl_bg("ld") + throne(1600, 1150, 1.0) + FG
    b += hel(1600, fy(1180, .95), .95, "neutral", pose="point", flip=True) + wperson(700, fy(1280, .85), .85, "#e8b089", "#c9a24a", "short", "#2a5a7a", "#1a3a4a", "#1a1a1a", "worried", "stand", False, kind="hermod")
    S["l_chance"] = svg(b)

    b = woods_bg("le", night=False) + FG
    b += "".join(god(300 + i * 450, fy(1300, .8), .8, i, "sad", pose="face") for i in range(4)) + "".join(tear(x, y, 1.2) for x, y in ((420, 760), (870, 760), (1320, 760), (1770, 760), (2100, 1100), (200, 1150)))
    b += g(path("M-120,0 Q-140,-160 0,-180 Q140,-160 120,0 Z", "#8a8a8a"), 2150, 1320) + tear(2190, 1220, 1.1)
    S["l_weep"] = svg(b)

    b = cave_bg("lf") + FG + glow(1200, 800, 400, "#ff9a3a", .12) + hearth(1200, 1300, .5)
    b += loki(900, fy(1300, 1.0), 1.0, "smile", look="giant")
    S["l_thokk"] = svg(b)

    b = cave_bg("lg") + FG + '<g opacity=".45">' + loki(1350, fy(1300, 1.15), 1.15, "smile", flip=True) + '</g>' + glow(1000, 600, 300, MAGIC, .2)
    b += loki(900, fy(1300, 1.0), 1.0, "smile", look="giant")
    S["l_reveal"] = svg(b)

    # ================= 10 hunt =================
    b = asgard_bg("u1") + rect(0, 0, W, H, "#2a0a0a", 0, 'opacity=".35"') + FG
    b += thor(700, fy(1300, .95), .95, "angry", pose="walk") + odin(1150, fy(1300, .95), .95, "angry", pose="walk", prop=spear) + god(1600, fy(1300, .9), .9, 4, "angry", pose="walk", prop=torch_prop) + tyr(2000, fy(1300, .9), .9, "angry", pose="walk")
    S["u_gods"] = svg(b)

    b = sky("#5a7aaa", "#d8e4ee", "u2") + mountains(1100, "#5a6a7a", [(600, 600), (1800, 700)], snow="#f4f7fa") + FG
    hs = rect(-320, -360, 640, 360, "#7a5a3a") + path("M-380,-360 L0,-560 L380,-360 Z", "#4a3a2a")
    hs += "".join(rect(dx - 50, -220, 100, 220, "#2a1e14", 6) for dx in (-220, -70, 80, 230))
    b += g(hs, 1200, 1150, 1.1) + rect(0, 1150, W, 200, "#e9eef4")
    S["u_house"] = svg(b)

    b = woods_bg("u3", night=False) + rect(1000, 0, 500, 1350, "#9fd8ff") + "".join(line(1030 + i * 50, 0, 1030 + i * 50, 1350, 8, "#e8f6ff") for i in range(9)) + FG
    b += salmon(1250, 800, 1.1, -70) + foam(1250, 1250, 600)
    S["u_falls"] = svg(b)

    b = woods_bg("u4", night=True) + FG + hearth(1500, 1300, .8) + loki(900, fy(1300, 1.0), 1.0, "determined", pose="face", look="plain")
    S["u_fire"] = svg(b)

    b = woods_bg("u5", night=True) + FG + hearth(1700, 1300, .7) + loki(1000, fy(1300, 1.05), 1.05, "smile", pose="carry", look="plain", prop=net_prop)
    S["u_net"] = svg(b)

    b = woods_bg("u6", night=True) + FG + hearth(900, 1300, .9) + '<g opacity=".8">' + net_prop(((800, 1050), (1000, 1050))) + '</g>'
    b += g(loki(0, 0, .8, "shock", pose="run", look="plain"), 1700, fy(1200, .8), 1, 20) + foam(2050, 1250, 300)
    S["u_dive"] = svg(b)

    b = woods_bg("u7", night=False) + FG + g(rect(-300, -40, 600, 80, "#3a3430", 30) + net_prop(((-100, -100), (100, -100))), 1200, 1200, .9)
    b += odin(600, fy(1300, .9), .9, "smile", pose="point", prop=spear) + god(1800, fy(1300, .9), .9, 0, "smile", flip=True)
    S["u_ashes"] = svg(b)

    b = woods_bg("u8", night=False) + rect(0, 1050, W, 300, "#5a9ad8") + FG + foam(1400, 1060, 500)
    b += thor(1000, fy(1300, 1.0), 1.0, "determined", pose="raise", prop=lambda h: "") + salmon(1050, 480, 1.0, 90)
    S["u_grab"] = svg(b)

    b = hall_bg("u9") + FG + odin(1200, fy(1300, 1.05), 1.05, "determined", hat=False, prop=spear)
    S["u_remember"] = svg(b)

    b = home_bg("ua", lit=False) + rect(0, 0, 700, 1100, "#0e1424") + glow(350, 700, 400, "#ff9a3a", .25) + FG
    b += god(250, fy(1250, .9), .9, 2, "angry", prop=torch_prop) + thor(550, fy(1250, .9), .9, "angry")
    b += narfi(1400, fy(1250, .95), .95, "shock", flip=True) + vali(1800, fy(1250, .9), .9, "worried", flip=True)
    S["u_door"] = svg(b)

    # ================= 11 cave =================
    b = cave_bg("c1") + FG + narfi(1300, fy(1300, .9), .9, "worried", pose="walk", flip=True) + vali(1650, fy(1300, .85), .85, "worried", pose="walk", flip=True)
    b += god(800, fy(1300, .9), .9, 0, "angry", pose="point") + god(500, fy(1300, .9), .9, 4, "angry", prop=torch_prop)
    S["c_cave"] = svg(b)

    b = rect(0, 0, W, H, "#e9dcc0") + "".join(line(200, 200 + i * 70, 1050, 200 + i * 70, 6, "#b8a888") for i in range(14)) + "".join(line(1350, 200 + i * 70, 2200, 200 + i * 70, 6, "#b8a888") for i in range(14))
    b += line(1200, 120, 1200, 1250, 10, "#8a7a5a") + FG
    S["c_split"] = svg(b)

    b = cave_bg("c3") + FG + line(1200, 0, 1200, H, 12, "#f4efe6")
    b += '<g opacity=".4">' + wolf(600, 1150, .7, "angry", col="#0a0a10") + '</g>' + vali(600, fy(1300, .9), .9, "angry")
    b += '<g opacity=".4">' + wolf(1800, 1150, .7, "angry", col="#0a0a10", flip=True) + '</g>' + narfi(1800, fy(1300, .9), .9, "angry", flip=True)
    S["c_fork"] = svg(b)

    b = cave_bg("c4") + path("M900,1150 Q900,500 1200,450 Q1500,500 1500,1150 Z", "#c8d8e8") + glow(1200, 800, 500, "#fff", .2) + FG
    b += wolf(1200, 1150, .45, "sad", col="#15121a")
    S["c_one"] = svg(b)

    b = cave_bg("c5") + stones3(1150, 1300, .75) + FG
    b += g(loki(0, 0, .85, "angry", pose="wide", look="plain"), 900, 1050, 1, -90)
    b += bands((1050, 1200, 1350))
    S["c_bind"] = svg(b)

    b = rect(0, 0, W, H, "#1a1614") + FG + glow(1200, 650, 700, "#ff9a3a", .12)
    b += "".join(f'<ellipse cx="{300 + i * 225}" cy="650" rx="{140 if i % 2 == 0 else 150}" ry="{80 if i % 2 == 0 else 26}" fill="none" stroke="#1b1410" stroke-width="58"/><ellipse cx="{300 + i * 225}" cy="650" rx="{140 if i % 2 == 0 else 150}" ry="{80 if i % 2 == 0 else 26}" fill="none" stroke="#8a9298" stroke-width="40"/>' for i in range(9))
    S["c_iron"] = svg(b)

    b = cave_bg("c7") + stones3(1150, 1300, .75) + FG + g(loki(0, 0, .85, "worried", pose="wide", look="plain"), 900, 1050, 1, -90)
    b += bands((1050, 1200, 1350)) + snake_hang(930, 760, .8)
    b += skadi(400, fy(1300, .9), .9, "angry", pose="point")
    S["c_snake"] = svg(b)

    b = cave_bg("c8") + FG + glow(1200, 650, 500, "#9fd8ff", .1) + sigyn(1200, fy(1300, 1.05), 1.05, "sad", pose="stand")
    S["c_sigyn"] = svg(b)

    b = cave_bg("c9") + stones3(950, 1300, .75) + FG + g(loki(0, 0, .85, "sad", pose="wide", look="plain"), 700, 1050, 1, -90)
    b += bands((850, 1000, 1150)) + snake_hang(730, 740, .8, drip=False)
    b += sigyn(470, fy(1300, .95), .95, "determined", pose="reach", prop=lambda h: bowl(h[1][0] + 10, h[1][1] - 10, .8))
    S["c_bowl"] = svg(b)

    b = cave_bg("ca") + FG + sigyn(1500, fy(1300, 1.0), 1.0, "sad", pose="carry", prop=bowl_prop, flip=False) + '<g opacity=".7">' + snake_hang(700, 500, .9) + '</g>'
    S["c_empty"] = svg(b)

    b = cave_bg("cb") + stones3(1150, 1300, .75) + FG + g(loki(0, 0, .85, "angry", pose="raise", look="plain"), 900, 1050, 1, -90)
    b += "".join(crack(x, y, 1.2) for x, y in ((300, 200), (1900, 150), (900, 1180)))
    S["c_quake"] = svg(b)

    b = sky("#5a7aaa", "#d8e4ee", "cc") + hills(1000, "#5a8a4a", 40, 2) + FG
    b += "".join(g(rect(-160, -200, 320, 200, "#c9b28f") + path("M-200,-200 L0,-340 L200,-200 Z", "#8a3b2a"), x, 1150, .9, (-6, 5, -4, 7)[i]) for i, x in enumerate((400, 900, 1500, 2000)))
    b += "".join(crack(x, 1180, .8) for x in (650, 1250, 1750))
    b += "".join(god(x, fy(1320, .6), .6, i, "shock", pose="wide") for i, x in enumerate((650, 1200, 1800)))
    S["c_world"] = svg(b)

    # ================= 12 hall =================
    b = rect(0, 0, W, H, "#020306") + FG + glow(1200, 700, 200, "#cfe0ee", .1)
    S["n_dark"] = svg(b)

    b = nifl_bg("n2") + FG + narfi(1200, fy(1300, 1.0), 1.0, "shock", pose="stand")
    S["n_open"] = svg(b)

    b = nifl_bg("n3") + gate(1200, 1150, 1.1) + FG + narfi(500, fy(1300, .7), .7, "worried", pose="walk")
    S["n_mist"] = svg(b)

    b = nifl_bg("n4") + FG + hel(1600, fy(1300, 1.0), 1.0, "neutral", pose="walk", flip=True) + narfi(700, fy(1300, .95), .95, "worried")
    S["n_approach"] = svg(b)

    b = nifl_bg("n5") + FG + glow(1200, 650, 500, "#9fd8ff", .12) + hel(1200, fy(1450, 1.5), 1.5, "smile", pose="stand")
    S["n_eyes"] = svg(b)

    b = nifl_bg("n6") + FG + glow(1200, 650, 600, "#9fd8ff", .1) + hel(1450, fy(1300, 1.0), 1.0, "smile", pose="reach", flip=True) + narfi(900, fy(1300, .97), .97, "smile", pose="reach")
    S["n_meet"] = svg(b)

    b = nifl_bg("n7") + table(1200, 960, 1800, "#3a3f4f") + FG + glow(1200, 700, 700, "#9fd8ff", .1)
    b += hel(1500, fy(1250, .85), .85, "smile", flip=True) + narfi(900, fy(1250, .85), .85, "smile") + ghost(300, 1250, .9) + ghost(2100, 1250, .9, flip=True)
    S["n_table"] = svg(b)

    # ================= 13 ragnarok =================
    b = sky("#1a0e0a", "#5a2a1a", "g1") + hills(1000, "#2a1a14", 50, 2) + FG
    b += "".join(crack(x, y, 1.3) for x, y in ((300, 1000), (1100, 1050), (1900, 980)))
    b += "".join(g(rect(-160, -200, 320, 200, "#5a4a3a") + path("M-200,-200 L0,-340 L200,-200 Z", "#3a2a22"), x, 1100, .8, (-9, 8, -6)[i]) for i, x in enumerate((600, 1400, 2100)))
    S["g_shake"] = svg(b)

    b = sky("#8a9aa8", "#e9eef4", "g2") + snowfall(260, 8) + hills(1100, "#e9eef4", 40, 2) + FG + "".join(pine(x, 1250, 600, "#3a4a42", snow="#fff") for x in range(100, 2400, 400))
    S["g_winter"] = svg(b)

    b = sky("#0a0814", "#3a1a2a", "g3") + stars(100, 9) + FG + wolves_chase(500)
    S["g_sun"] = svg(b)

    b = rect(0, 0, W, H, "#120a0a") + FG + chain_burst(600, 500, 1.2) + chain_burst(1800, 800, 1.4) + chain_burst(1100, 1100, .9)
    S["g_snap"] = svg(b)

    b = cave_bg("g5") + FG + glow(1200, 650, 700, MAGIC, .2) + rays(1200, 560, 13, 1300, MAGIC_L, 5) + chain_burst(1200, 1000, .7)
    b += loki(1200, fy(1300, 1.1), 1.1, "angry", pose="raise", prop=magic_hands())
    S["g_free"] = svg(b)

    b = sea_bg("g6", storm=True) + FG + longship(1200, 1050, 1.0, sail="#2a3a3a", stripes="#5dff8a")
    b += "".join(ghost(x, 950, .7) for x in range(700, 1800, 180)) + loki(1700, fy(980, .75), .75, "determined", pose="point", flip=False)
    S["g_ship"] = svg(b)

    b = sea_bg("g7", storm=True) + FG + longship(1200, 1100, 1.1, sail="#2a3a3a", stripes="#5dff8a")
    b += hel(800, fy(1000, .75), .75, "determined") + narfi(1200, fy(1000, .8), .8, "determined") + loki(1600, fy(1000, .8), .8, "determined", flip=True)
    S["g_you"] = svg(b)

    b = sea_bg("g8", storm=True) + FG + foam(1200, 920, 700) + serpent_head(1200, 1250, 1.2, "angry") + coils(300, 940, .7, 2) + coils(1900, 940, .7, 2)
    S["g_serpent"] = svg(b)

    b = sky("#2a0a0a", "#8a3a1a", "g9") + hills(1100, "#2a1410", 50, 2) + FG + speed_lines(300, 800, 700, 9, "#ffb38a", 9, -1)
    b += g(wolf(0, 0, 1.4, "angry", jaws=True), 1200, 1250, 1, -8)
    S["g_fenrir"] = svg(b)

    b = sky("#3a1a1a", "#c86a3a", "ga") + hills(1050, "#3a2418", 40, 2) + FG
    b += "".join(god(250 + i * 330, fy(1280, .75), .75, i, "determined", prop=spear if i % 2 else None) for i in range(4))
    b += thor(1650, fy(1300, .85), .85, "determined") + odin(2050, fy(1300, .9), .9, "determined", prop=spear, flip=True)
    S["g_field"] = svg(b)

    b = sky("#2a0a0a", "#8a3a1a", "gb") + hills(1100, "#2a1410", 50, 2) + FG
    b += odin(450, fy(1300, .9), .9, "determined", pose="stand", prop=spear) + wolf(1750, 1300, 1.25, "angry", jaws=True, flip=True)
    S["g_odin"] = svg(b)

    b = sea_bg("gc", storm=True) + rect(0, 1000, 900, 350, "#3a3a32") + FG
    b += thor(600, fy(1050, .9), .9, "angry", pose="hammer", prop=lambda h: hammer(h, up=True)) + serpent_head(1650, 1300, 1.0, "angry") + foam(1650, 960, 400)
    b += "".join(f'<path d="M{a},{0} L{a + 60},{300} L{a + 10},{320} L{a + 80},{600}" fill="none" stroke="#fff6a0" stroke-width="14"/>' for a in (900, 1300))
    S["g_thor"] = svg(b)

    b = sky("#2a1a1a", "#6a3a2a", "gd") + hills(1100, "#2a1a14", 50, 2) + FG
    b += thor(1200, fy(1300, 1.0), 1.0, "sad", pose="walk") + "".join(f'<ellipse cx="{300 + i * 100}" cy="{1250 + (i % 2) * 30}" rx="30" ry="14" fill="#1a1410" opacity=".6"/>' for i in range(9))
    S["g_nine"] = svg(b)

    b = sky("#2a0a0a", "#8a3a1a", "ge") + hills(1100, "#2a1410", 50, 2) + FG
    b += wperson(700, fy(1300, 1.0), 1.0, "#d9a07a", "#5a3a22", "short", "#4a5a3a", "#2a3024", "#4a3222", "determined", "fist", False, beard="#5a3a22", kind="vidar") + wolf(1700, 1300, 1.1, "angry", flip=True)
    S["g_vidar"] = svg(b)

    b = sky("#120814", "#5a1a2a", "gf") + FG + glow(1200, 600, 400, "#fff", .4) + explosion(1200, 650, .5)
    b += loki(700, fy(1300, 1.0), 1.0, "angry", pose="aim", prop=magic_hands()) + heimdall(1700, fy(1300, 1.0), 1.0, "angry", pose="aim", flip=True)
    S["g_heimdall"] = svg(b)

    b = sky("#3a0a0a", "#ff7a2e", "gg") + sea(950, "#3a1a14", 9) + FG + flames(1000, 2, 14, 520) + '<g opacity=".7">' + asgard(1000, "#3a2a22", lit=False) + '</g>'
    S["g_fire"] = svg(b)

    # ================= 14 ending =================
    b = sky("#e9a05a", "#fff3c4", "z1") + glow(1200, 700, 400, "#fff", .4) + sea(950, "#3a8ac0", 5) + FG
    b += path("M500,1000 Q700,700 1200,680 Q1700,700 1900,1000 Z", "#5ab05a") + "".join(pine(x, 900 + abs(x - 1200) / 4, 260, "#2f6b3f") for x in range(800, 1650, 140))
    S["z_new"] = svg(b)

    b = home_bg("z2", lit=True) + FG + book_cover(1600, 700, 1.0) + narfi(800, fy(1250, .9, True), .9, "smile", age="kid")[:0] + \
        wperson(800, fy(1250, .9, True), .9, "#e8b089", "#c9a24a", "messy", "#5a6a9a", "#2a2a3a", "#1a1a1a", "shock", "hold", False, child=True, kind="reader")
    S["z_stories"] = svg(b)

    b = screen_room() + FG + '<g opacity=".85">' + g(rect(-100, -200, 200, 200, "#5dff8a")[:0] + loki(0, 0, .5, "smile")[:0], 0, 0) + '</g>'
    b += f'<text x="1200" y="560" text-anchor="middle" font-family="Inter, sans-serif" font-weight="900" font-size="120" fill="#9fd8ff" opacity=".8">NOW SHOWING</text>'
    S["z_movies"] = svg(b)

    b = asgard_bg("z4") + FG + loki(1200, fy(1300, 1.05), 1.05, "smile", pose="wide")
    S["z_recap"] = svg(b)

    b = sky("#120814", "#2a1a3a", "z5") + stars(120, 4) + FG + glow(1200, 700, 800, MAGIC, .08)
    b += serpent_head(350, 1300, .75, "calm") + wolf(900, 1300, .65, "happy") + hel(1500, fy(1300, .85), .85, "smile") + narfi(1850, fy(1300, .8), .8, "smile", flip=True) + eight_legged(2250, 1300, .45)
    S["z_siblings"] = svg(b)

    b = rect(0, 0, W, H, "#1a1a2a") + FG + line(1200, 0, 1200, H, 14, "#f4efe6")
    b += g(lake_island("zq")[:0], 0, 0) + glow(600, 700, 500, "#9fd8ff", .1) + odin(600, fy(1300, .9), .9, "angry", pose="point", prop=spear) + wolf(900, 1300, .4, "sad", bound=True)
    b += glow(1800, 700, 500, "#ffb347", .15) + loki(1600, fy(1300, .85), .85, "smile", look="plain") + pup(2000, 1300, .6, flip=True) + hel(2200, fy(1300, .6, True), .6, "smile", age="kid", flip=True)
    S["z_question"] = svg(b)

    b = sky("#05100a", "#163a24", "z7") + stars(140, 12) + FG + glow(1200, 650, 800, MAGIC, .14)
    b += loki(1200, fy(1300, 1.0), 1.0, "smile", pose="wide") + sigyn(1550, fy(1300, .95), .95, "smile", flip=True) + narfi(850, fy(1300, .85), .85, "smile")
    b += wolf(400, 1300, .5, "happy") + eight_legged(2050, 1300, .4) + hel(1850, fy(1300, .8), .8, "smile", flip=True)
    S["z_end"] = svg(b)
    return S


K_TUCK = {"armL": (-20, 140), "armR": (20, -140), "legL": (-6, -4), "legR": (6, 4)}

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
