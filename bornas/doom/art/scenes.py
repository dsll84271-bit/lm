"""Every illustration in "What if you were born as Doctor Doom?", built from kit.py.
  python3 scenes.py OUTDIR   -> OUTDIR/<name>.svg
"""
import sys, math
from pathlib import Path
from kit import *

NIGHT = ("#0f1a33", "#2c3f63")
DUSK = ("#3a2a4f", "#d07a4f")
SNOW = ("#5d7391", "#b9c8d8")


def torch(x, y, s=1):
    b = rect(-12, 0, 24, 170, "#5a3a22", 4)
    b += path("M0,-110 Q55,-40 30,10 Q0,30 -30,10 Q-55,-40 0,-110 Z", "#ff9a2e") + flat("M0,-60 Q25,-20 12,5 Q0,14 -12,5 Q-25,-20 0,-60 Z", "#ffe27a")
    b += f'<circle cx="0" cy="-30" r="140" fill="#ffb347" opacity=".13"/>'
    return g(b, x, y, s)


def lantern(x, y, s=1):
    b = f'<circle cx="0" cy="40" r="170" fill="#ffd36b" opacity=".18"/>' + line(0, -60, 0, -10, 6)
    b += rect(-45, -10, 90, 110, "#ffe9a6", 12) + rect(-55, -20, 110, 22, "#5a3a22", 6) + rect(-55, 95, 110, 22, "#5a3a22", 6)
    return g(b, x, y, s)


def trunk(x, y, s=1, open_=False, glow=False):
    b = ""
    if glow:
        b += f'<circle cx="0" cy="-60" r="330" fill="#7dff9e" opacity=".14"/><circle cx="0" cy="-60" r="190" fill="#b6ffc8" opacity=".18"/>'
    b += rect(-240, -60, 480, 230, "#6b3f22", 10) + rect(-250, -70, 500, 40, "#4a2a16", 8)
    b += rect(-20, -40, 40, 50, "#c9a24a", 6) + line(-240, 60, 240, 60, 6) + "".join(rect(sx, -60, 30, 230, "#c9a24a", 4) for sx in (-200, 170))
    if open_:
        b += path("M-250,-70 L-210,-330 L290,-330 L250,-70 Z", "#5a3219")
        b += rect(-150, -120, 150, 70, "#7a2335", 6) + rect(20, -110, 170, 55, "#2f6b3f", 6)  # books
        b += ell(-40, -140, 40, 40, "#bde8ff") + line(150, -160, 200, -60, 10, "#c9a24a")  # crystal ball, wand
    return g(b, x, y, s)


def book(x, y, s=1, glow=True):
    b = (f'<circle cx="0" cy="-40" r="220" fill="#7dff9e" opacity=".16"/>' if glow else "")
    b += path("M-200,0 Q-100,-40 0,0 Q100,-40 200,0 L200,120 Q100,80 0,120 Q-100,80 -200,120 Z", "#f1e4c4")
    b += line(0, 0, 0, 120, 6) + "".join(line(-170, 20 + i * 22, -30, 10 + i * 22, 3, "#8a7a5a") + line(30, 10 + i * 22, 170, 20 + i * 22, 3, "#8a7a5a") for i in range(4))
    b += f'<circle cx="-100" cy="55" r="26" fill="none" stroke="#2f8a4f" stroke-width="5"/>'
    return g(b, x, y, s)


def castle(x, y, s=1, col="#5b5f6b", banner=None, lit=True):
    b = rect(-420, -260, 840, 360, col) + rect(-520, -420, 200, 520, col) + rect(320, -420, 200, 520, col) + rect(-110, -560, 220, 660, col)
    for cx, top, w in ((-420, -420, 200), (420, -420, 200), (0, -560, 220)):
        b += path(f"M{cx - w / 2 - 20},{top} L{cx},{top - 180} L{cx + w / 2 + 20},{top} Z", "#2c3a2f")
    for cx in (-300, -150, 150, 300):
        b += path(f"M{cx - 40},-260 L{cx - 40},-300 L{cx + 40},-300 L{cx + 40},-260 Z", col)
    if lit:
        for wx, wy in ((-420, -320), (420, -320), (0, -460), (-220, -150), (220, -150), (0, -300)):
            b += rect(wx - 25, wy, 50, 75, "#ffd36b", 25)
    b += path("M-90,100 L-90,-40 Q0,-130 90,-40 L90,100 Z", "#2a1d18")
    if banner:
        b += line(0, -740, 0, -900, 8) + path("M0,-900 L170,-870 L0,-830 Z", banner)
    return g(b, x, y, s)


def house(x, y, s=1, wall="#c9b28f", roof="#8a3b2a", lit=True):
    b = rect(-140, -150, 280, 200, wall) + path("M-170,-150 L0,-300 L170,-150 Z", roof)
    b += rect(-35, -60, 70, 110, "#4a2a16") + (rect(-110, -120, 55, 55, "#ffd36b", 6) + rect(55, -120, 55, 55, "#ffd36b", 6) if lit else "")
    return g(b, x, y, s)


def robot(x, y, s=1, eyes_col="#ff4d3a"):
    b = rect(-90, -330, 180, 160, "#8d9499", 20) + rect(-60, -280, 120, 40, "#2a2e31", 10)
    b += f'<circle cx="-30" cy="-260" r="13" fill="{eyes_col}"/><circle cx="30" cy="-260" r="13" fill="{eyes_col}"/>'
    b += rect(-130, -160, 260, 250, "#6f777c", 26) + rect(-60, -110, 120, 80, "#2f6b3f", 10)
    b += rect(-190, -150, 60, 210, "#8d9499", 26) + rect(130, -150, 60, 210, "#8d9499", 26)
    b += rect(-110, 90, 80, 200, "#5a6166", 16) + rect(30, 90, 80, 200, "#5a6166", 16)
    return g(b, x, y, s)


def yeti(x, y, s=1):
    b = path("M-260,400 Q-300,-150 -120,-300 Q0,-380 120,-300 Q300,-150 260,400 Z", "#eef3f7")
    b += "".join(path(f"M{i},{-200 + abs(i) * .3} l30,60 l30,-60", "#eef3f7") for i in range(-180, 180, 60))
    b += path("M-110,-230 Q0,-290 110,-230 L100,-110 Q0,-70 -100,-110 Z", "#8fa6b8")
    b += f'<ellipse cx="-45" cy="-180" rx="16" ry="20" fill="{INK}"/><ellipse cx="45" cy="-180" rx="16" ry="20" fill="{INK}"/>'
    b += path("M-60,-120 L60,-120 L45,-95 L-45,-95 Z", "#fff")
    b += path("M-260,-40 Q-420,60 -380,260 L-310,250 Q-320,100 -220,40 Z", "#eef3f7") + path("M260,-40 Q420,60 380,260 L310,250 Q320,100 220,40 Z", "#eef3f7")
    return g(b, x, y, s)


def machine(x, y, s=1, on=False):
    b = ""
    if on:
        b += f'<circle cx="0" cy="-260" r="520" fill="#ff5a36" opacity=".12"/><circle cx="0" cy="-260" r="330" fill="#ff8a3a" opacity=".16"/>'
    b += ell(0, -260, 330, 330, "#5b636b") + ell(0, -260, 250, 250, "#1a1020" if on else "#2b3640")
    if on:
        b += ell(0, -260, 250, 250, "#3a1230")
        b += f'<circle cx="0" cy="-260" r="200" fill="#ff5a36" opacity=".35"/><circle cx="0" cy="-260" r="120" fill="#ffd36b" opacity=".35"/>'
    for a in range(0, 360, 30):
        rx, ry = 290 * math.cos(math.radians(a)), -260 + 290 * math.sin(math.radians(a))
        b += ell(rx, ry, 20, 20, "#c9a24a")
    b += rect(-380, 60, 760, 90, "#3e454c", 12)
    b += "".join(f'<path d="M{-300 + i * 140},150 q-40,120 {-160 + i * 30},160" fill="none" stroke="{INK}" stroke-width="16"/>' for i in range(5))
    return g(b, x, y, s)


def spirit_mother(x, y, s=1):
    b = path("M-150,350 Q-170,0 -110,-140 Q0,-260 110,-140 Q170,0 150,350 Q80,300 0,360 Q-80,300 -150,350 Z", "#bfe7ff", 'opacity=".85"')
    b += ell(0, -110, 85, 95, "#e7f6ff", 'opacity=".95"') + eyes(0, -100, 32, 11, "sad") + mouth(0, -50, 22, "sad")
    b += path("M-90,-150 Q-120,60 -70,200 L-40,0 Z", "#20151a", 'opacity=".7"') + path("M90,-150 Q120,60 70,200 L40,0 Z", "#20151a", 'opacity=".7"')
    b += path("M-150,60 Q-260,0 -320,-80 L-290,-100 Q-230,-30 -140,10 Z", "#bfe7ff", 'opacity=".85"')
    return g(b, x, y, s)


def demon_hand(x, y, s=1, rot=0):
    b = path("M-80,300 L-60,0 Q-100,-120 -60,-200 L-30,-60 L-20,-260 L10,-70 L40,-240 L50,-60 L100,-180 L90,20 L70,300 Z", "#b3261e")
    return g(b, x, y, s, rot)


def demon_shadow(x, y, s=1):
    b = path("M-500,700 Q-520,100 -300,-100 L-360,-420 L-180,-180 Q0,-260 180,-180 L360,-420 L300,-100 Q520,100 500,700 Z", "#6e0f16", 'opacity=".85"')
    b += path("M-150,-40 L-60,-10 L-150,10 Z", "#ffcc33") + path("M150,-40 L60,-10 L150,10 Z", "#ffcc33")
    return g(b, x, y, s)


def chalkboard(x, y, s=1):
    b = rect(-600, -300, 1200, 600, "#2f4a3a", 10) + rect(-620, -320, 1240, 640, "none", 10)
    b += '<g fill="none" stroke="#e8efe6" stroke-width="5" stroke-linecap="round" opacity=".9">'
    b += '<path d="M-520,-200 q60,-60 120,0 t120,0"/><path d="M-520,-100 h300 M-480,-40 h220"/><circle cx="250" cy="-80" r="120"/><circle cx="330" cy="-80" r="120"/>'
    b += '<path d="M-500,120 l80,-60 l80,60 l80,-60 l80,60 M120,120 h380 M150,190 h300"/></g>'
    b += '<text x="-150" y="-150" font-family="Montserrat" font-weight="800" font-size="60" fill="#e8efe6" opacity=".9">E = ?</text>'
    return g(b, x, y, s)


def explosion(x, y, s=1):
    pts = " ".join(f"{(700 if i % 2 == 0 else 330) * math.cos(i * math.pi / 9):.0f},{(700 if i % 2 == 0 else 330) * math.sin(i * math.pi / 9):.0f}" for i in range(18))
    pts2 = " ".join(f"{(430 if i % 2 == 0 else 200) * math.cos(i * math.pi / 9 + .2):.0f},{(430 if i % 2 == 0 else 200) * math.sin(i * math.pi / 9 + .2):.0f}" for i in range(18))
    return g(f'<polygon points="{pts}" {o("#ff7a2e")}/><polygon points="{pts2}" {o("#ffe27a")}/><circle r="120" fill="#fff"/>', x, y, s)


def temple(x, y, s=1):
    b = rect(-500, -300, 1000, 400, "#a8402a") + path("M-620,-300 L0,-560 L620,-300 Z", "#d9a441") + path("M-560,-560 L0,-760 L560,-560 L460,-560 L0,-700 L-460,-560 Z", "#d9a441")
    b += rect(-140, -180, 280, 280, "#4a2a16", 8) + line(0, -180, 0, 100, 6) + ell(-40, -40, 12, 12, "#c9a24a") + ell(40, -40, 12, 12, "#c9a24a")
    b += "".join(rect(px, -300, 50, 400, "#7a2a1d") for px in (-420, -280, 230, 370))
    return g(b, x, y, s)


def anvil_forge(x, y, s=1):
    b = f'<circle cx="0" cy="-200" r="520" fill="#ff7a2e" opacity=".14"/>'
    b += rect(-480, -120, 380, 300, "#3a3f45", 20) + path("M-440,-120 Q-290,-330 -140,-120 Z", "#ff7a2e") + flat("M-380,-120 Q-290,-260 -200,-120 Z", "#ffe27a")
    b += path("M60,40 L460,40 L420,-40 L100,-40 Z", "#2e3236") + rect(180, 40, 160, 160, "#2e3236")
    return g(b, x, y, s)


def hot_mask(x, y, s=1, hot=1.0):
    col = "#ff8a2e" if hot > .5 else "#9aa3a8"
    b = f'<circle cx="0" cy="-20" r="260" fill="#ff7a2e" opacity="{.2 * hot:.2f}"/>'
    b += path("M-110,-120 Q-115,-160 0,-165 Q115,-160 110,-120 L108,60 Q100,120 0,135 Q-100,120 -108,60 Z", col)
    for sx in (-1, 1):
        b += path(f"M{sx * 18},-25 L{sx * 82},-32 L{sx * 78},-8 L{sx * 20},-4 Z", INK)
    b += line(-70, 70, 70, 70, 6) + line(-50, 95, 50, 95, 5)
    b += f'<path d="M-60,-150 q20,-40 0,-80 M0,-160 q20,-50 0,-100 M60,-150 q20,-40 0,-80" fill="none" stroke="#ffd9b0" stroke-width="8" stroke-linecap="round" opacity="{.8 * hot:.2f}"/>'
    return g(b, x, y, s)


def throne(x, y, s=1):
    b = path("M-260,-700 L-200,-760 L0,-820 L200,-760 L260,-700 L240,200 L-240,200 Z", "#2a3a2e")
    b += path("M-220,-660 L0,-740 L220,-660 L200,180 L-200,180 Z", "#204a2c") + rect(-330, -80, 130, 300, "#2a3a2e", 10) + rect(200, -80, 130, 300, "#2a3a2e", 10)
    b += ell(0, -700, 50, 50, "#c9a24a")
    return g(b, x, y, s)


def ground(y, col):
    return rect(-20, y, W + 40, H - y + 20, col, 0)


def make():
    S = {}

    # ---------- intro ----------
    b = sky(*NIGHT, "a") + stars(160, 2) + moon(1900, 220, 90)
    b += mountains(860, "#22304d", [(350, 380), (1000, 520), (1700, 430), (2250, 350)], snow="#c7d3e6")
    b += hills(1010, "#1d2b22", 50, 2) + wagon(1200, 900, 2.1, lit=True)
    b += g(mother(0, 0, .55, "smile") + victor(0, 0, 0, 185, .55), 1205, 690)  # glimpsed in the lit window? drawn small in front
    S["intro_wagon"] = svg(b)

    b = sky("#2b1f3a", "#4a2f4f", "b") + stars(70, 5)
    b += f'<circle cx="700" cy="560" r="420" fill="#7dff9e" opacity=".14"/>'
    b += mother(700, 560, 1.6, "neutral") + ell(470, 900, 80, 60, "#7dff9e", 'opacity=".8"') + ell(930, 900, 80, 60, "#7dff9e", 'opacity=".8"')
    b += father(1750, 560, 1.6, "smile") + "".join(path(f"M{1450 + i * 90},{1000} q30,-120 0,-200 q-30,80 0,200 Z", "#5f9a4a") for i in range(4))
    S["intro_parents"] = svg(b)

    b = sky("#05070c", "#0d1420", "c") + f'<circle cx="1200" cy="640" r="560" fill="#2f6b3f" opacity=".15"/>'
    b += doom(1200, 760, 1.25, glow=True)
    S["intro_mask"] = svg(b)

    # ---------- age 0 ----------
    b = sky(*DUSK, "d") + mountains(900, "#3b3656", [(300, 420), (900, 300), (1500, 470), (2100, 380)], snow="#efe3d6")
    b += hills(1050, "#344a2f", 70, 2.5) + wagon(700, 980, 1.2) + wagon(1500, 1000, 1.2, body="#2f5a6b", roof="#c97b4a")
    b += torch(2150, 980, 1.1) + soldier(2250, 980, .9, flip=True) + torch(2350, 990, 1.0)
    S["l_flee"] = svg(b)

    b = sky("#e9d7b5", "#f2e6cc", "e") + rect(0, 900, W, 450, "#a07a50")
    b += father(900, 470, 1.6, "smile") + "".join(path(f"M{1350 + i * 110},{900} q30,-140 0,-240 q-30,100 0,240 Z", "#5f9a4a") for i in range(5))
    b += person(1900, 560, 1.3, hair="#7a5a3a", cloth="#8c6d9e", expr="worried", flip=True) + person(2250, 600, 1.2, hair="#2a2a2a", cloth="#5f7a5a", expr="sad", flip=True)
    S["l_healer"] = svg(b)

    b = sky("#1c1430", "#2e1f45", "f") + stars(90, 8)
    b += f'<circle cx="1200" cy="560" r="560" fill="#7dff9e" opacity=".12"/>'
    b += mother(1200, 520, 1.7, "neutral") + ell(860, 900, 95, 70, "#7dff9e", 'opacity=".85"') + ell(1540, 900, 95, 70, "#7dff9e", 'opacity=".85"')
    b += victor(0, "neutral", 1200, 820, .9)
    S["l_magic"] = svg(b)

    # ---------- age 4 ----------
    b = sky("#140b14", "#3a1022", "g") + demon_shadow(1650, 420, 1.1)
    b += pine(250, 1150, 700, "#0f1d16") + pine(2250, 1200, 650, "#0f1d16")
    b += mother(900, 560, 1.5, "determined") + ell(650, 940, 90, 65, "#7dff9e", 'opacity=".85"') + ell(1150, 940, 90, 65, "#7dff9e", 'opacity=".85"')
    S["d_deal"] = svg(b)

    b = sky("#0b1220", "#1d2a3d", "h") + stars(50, 9)
    b += "".join(pine(x, 1200, h, "#13261c") for x, h in ((150, 800), (520, 900), (1950, 850), (2300, 780)))
    b += soldier(950, 560, 1.2) + torch(1350, 900, 1.3) + soldier(1700, 620, 1.1, flip=True)
    S["d_hunt"] = svg(b)

    b = sky("#0f1a33", "#22304d", "i") + rect(0, 0, W, H, "#3a2a22") + rect(600, 180, 1200, 760, "#13203a", 20)
    b += stars(40, 11, 800) + f'<rect x="580" y="160" width="1240" height="800" rx="20" fill="none" stroke="#3a2a22" stroke-width="40"/>' + line(1200, 160, 1200, 960, 30, "#3a2a22") + line(580, 560, 1820, 560, 30, "#3a2a22")
    b += victor(4, "sad", 1200, 760, 1.6) + rect(500, 1050, 1400, 120, "#5a3a22", 8) + g(rect(-20, -150, 40, 150, "#f4efe6", 6) + path("M0,-230 Q30,-180 0,-160 Q-30,-180 0,-230 Z", "#ffb347"), 1750, 1050)
    S["d_window"] = svg(b)

    b = sky("#2c2236", "#4b3a4a", "j") + f'<circle cx="1200" cy="600" r="600" fill="#ffd36b" opacity=".08"/>'
    b += father(1500, 460, 1.7, "sad", flip=True) + victor(4, "worried", 800, 640, 1.4)
    S["d_promise"] = svg(b)

    b = sky("#2a1a12", "#4a2e1d", "k") + rect(0, 860, W, 500, "#5a3a22") + "".join(line(0, 900 + i * 90, W, 900 + i * 90, 5, "#3a2516") for i in range(5))
    b += trunk(900, 980, 1.4) + father(1650, 480, 1.5, "worried", flip=True) + lantern(380, 420, 1.2)
    S["d_hide"] = svg(b)

    # ---------- age 11 ----------
    b = sky("#8fc3e8", "#e6f2f6", "l") + mountains(820, "#6d8fae", [(400, 380), (1100, 520), (1900, 450)], snow="#ffffff")
    b += hills(960, "#7fae5a", 60, 2) + hills(1100, "#5e8f42", 40, 3, 1)
    b += victor(11, "smile", 950, 640, 1.35) + valeria(1450, 670, 1.35, "smile", 82, flip=True)
    b += "".join(ell(x, 1180, 14, 14, c) for x, c in ((300, "#e7c04a"), (560, "#e7837a"), (1900, "#ffffff"), (2150, "#e7c04a")))
    S["a_friend"] = svg(b)

    b = sky("#1d2438", "#3b3f55", "m") + wagon(1700, 1020, 1.6) + soldier(700, 540, 1.35) + soldier(1100, 600, 1.2) + torch(330, 980, 1.2)
    b += father(1900, 520, 1.25, "worried", flip=True)
    S["a_guards"] = svg(b)

    b = sky("#3a2a22", "#5a4030", "n") + rect(0, 0, W, H, "#4a342a") + rect(300, 150, 600, 620, "#1d2a44", 300) + rect(1500, 150, 600, 620, "#1d2a44", 300) + stars(30, 12, 700)
    b += rect(400, 820, 1200, 260, "#8c1f2a", 20) + ell(560, 800, 120, 70, "#f4efe6") + person(560, 690, .8, hair="#d9c38a", hair_style="long", cloth="#f4efe6", expr="sleep")
    b += father(1300, 520, 1.3, "worried") + king(1950, 470, 1.4, "sad", flip=True)
    S["a_sickbed"] = svg(b)

    b = sky("#2a0f14", "#5a1a22", "o") + f'<circle cx="1200" cy="560" r="600" fill="#ff3a2e" opacity=".1"/>'
    b += king(1200, 470, 2.0, "angry")
    S["a_order"] = svg(b)

    b = sky(*SNOW, "p") + mountains(800, "#8ea2ba", [(300, 420), (1200, 560), (2000, 480)], snow="#ffffff")
    b += hills(1000, "#e8eef4", 80, 2) + "".join(pine(x, 1080, h, "#2a4a3a", "#ffffff") for x, h in ((200, 500), (2200, 560), (2400, 420)))
    b += g(father(0, 0, 1.0, "worried") + victor(11, "worried", -150, 180, .7), 1100, 560)
    b += snowfall(260, 4)
    S["a_snow"] = svg(b)

    b = sky("#1f2a3d", "#3b4a63", "q") + hills(1000, "#dfe7ef", 50, 2) + snowfall(200, 6)
    b += father(1150, 470, 1.6, "sad") + victor(11, "worried", 1150, 830, 1.0, outfit="#6b5233")
    S["a_coat"] = svg(b)

    b = sky("#1a2233", "#2f3d55", "r") + hills(1020, "#dfe7ef", 40, 2) + snowfall(180, 7)
    b += boris(800, 520, 1.5, "worried") + lantern(1250, 560, 1.4) + victor(11, "sad", 1750, 640, 1.2, flip=True)
    S["a_boris"] = svg(b)

    b = sky("#3b4a63", "#8a9bb3", "s") + hills(1040, "#e8eef4", 30, 1) + snowfall(120, 8)
    b += g(rect(-60, -320, 120, 320, "#6b4a2f", 6) + rect(-180, -250, 360, 80, "#6b4a2f", 6), 1700, 1050)
    b += victor(11, "determined", 900, 520, 1.7)
    S["a_vow"] = svg(b)

    # ---------- the trunk ----------
    b = sky("#120c08", "#2a1a10", "t") + rect(0, 950, W, 400, "#4a2e1d") + trunk(1200, 1000, 1.8, open_=True, glow=True)
    S["t_trunk"] = svg(b)

    b = sky("#1d1626", "#36294a", "u") + f'<circle cx="1200" cy="900" r="420" fill="#7dff9e" opacity=".12"/>'
    b += victor(16, "determined", 850, 520, 1.5) + valeria(1600, 540, 1.5, "worried", 86, flip=True) + book(1200, 1060, 1.0)
    S["t_valeria"] = svg(b)

    b = sky("#120f1a", "#24203a", "v") + rect(0, 920, W, 430, "#4a2e1d", 0)
    b += victor(16, "determined", 1200, 460, 1.4) + book(650, 950, 1.0) + g(rect(-160, -200, 320, 200, "#8d9499", 16) + "".join(ell(-100 + i * 70, -100, 22, 22, c) for i, c in enumerate(("#ff4d3a", "#7dff9e", "#ffd36b", "#5ab0ff"))), 1800, 1000)
    b += line(1500, 900, 1700, 820, 10, "#c9a24a") + lantern(300, 380, 1.1)
    S["t_genius"] = svg(b)

    b = sky("#c9d6e0", "#eef2f4", "w") + rect(0, 950, W, 400, "#9a8a6a")
    b += g(rect(-80, -640, 160, 640, "#7a6a5a") + rect(-110, -520, 220, 40, "#5a4a3a"), 2100, 1000)
    b += robot(2100, 950, 1.3) + "".join(soldier(300 + i * 360, 600 + (i % 2) * 30, 1.0) for i in range(3))
    b += g(pine(0, 0, 700, "#2a4a3a") + victor(16, "smile", 250, -250, .7, flip=True), 1500, 1100)
    S["t_squad"] = svg(b)

    # ---------- university ----------
    b = sky("#d9cbb3", "#efe5d2", "x") + rect(0, 0, W, H, "#cdbb9c") + chalkboard(1200, 420, 1.2)
    b += victor(19, "neutral", 700, 760, 1.25) + reed(1700, 760, 1.25, "smile", flip=True)
    S["u_reed"] = svg(b)

    b = sky("#141a22", "#232c38", "y") + rect(0, 950, W, 400, "#2a2e33") + machine(1200, 900, 1.25)
    b += victor(19, "determined", 380, 920, 1.3) + lantern(2100, 380, .9)
    S["u_machine"] = svg(b)

    b = sky("#141a22", "#232c38", "z") + rect(0, 950, W, 400, "#2a2e33")
    b += reed(800, 520, 1.45, "worried") + g(rect(-160, -110, 320, 220, "#f4efe6", 6) + "".join(line(-120, -60 + i * 40, 120, -60 + i * 40, 4, "#8a8a8a") for i in range(4)) + f'<circle cx="60" cy="20" r="40" fill="none" stroke="#d33" stroke-width="8"/>', 1150, 820)
    b += victor(19, "angry", 1750, 540, 1.45, flip=True)
    S["u_notes"] = svg(b)

    b = sky("#0d0710", "#1e0c18", "aa") + machine(1200, 1000, 1.3, on=True) + spirit_mother(1200, 640, .95) + demon_hand(1560, 720, 1.0, 20)
    b += victor(19, "shock", 330, 1000, 1.25)
    S["u_portal"] = svg(b)

    b = sky("#2a0d0a", "#ff7a2e", "ab") + explosion(1200, 640, 1.4)
    S["u_boom"] = svg(b)

    b = sky("#e6ecef", "#cfd8dd", "ac") + rect(0, 950, W, 400, "#b8c2c7")
    b += rect(1350, 150, 780, 900, "#7d8a92", 30) + rect(1390, 190, 700, 820, "#c9dfe8", 20)
    b += victor(19, "sad", 750, 560, 1.5, bandage=True, outfit="#dfe7ec")
    b += g(victor(19, "angry", 0, 0, 1.0, scar=True) + f'<path d="M-90,-60 q30,40 0,90 M60,-40 q-20,60 10,110" fill="none" stroke="#a5413a" stroke-width="12"/>', 1740, 480, 1.3, flip=True)
    S["u_mirror"] = svg(b)

    b = sky("#9fb6c9", "#e3e9ee", "ad") + rect(0, 980, W, 370, "#7f8a6a")
    b += g(rect(-700, -700, 1400, 700, "#b8a07a") + "".join(rect(-640 + i * 240, -620, 120, 260, "#3d4a5a", 8) for i in range(6)) + rect(-140, -260, 280, 260, "#4a2a16"), 1500, 980)
    b += victor(19, "angry", 600, 600, 1.3, scar=True) + reed(1750, 700, .9, "sad")
    S["u_expelled"] = svg(b)

    # ---------- Himalayas ----------
    b = sky("#5d7391", "#cfd9e4", "ae") + mountains(1150, "#8ea2ba", [(400, 700), (1300, 900), (2100, 760)], snow="#ffffff") + snowfall(180, 9)
    b += yeti(1850, 760, 1.2) + victor(25, "determined", 800, 700, 1.1, outfit="#7a6a5a") + path("M-20,1080 Q600,960 1300,1040 Q1900,1100 2420,1000 L2420,1370 L-20,1370 Z", "#eef3f7")
    S["h_climb"] = svg(b)

    b = sky("#8aa0b8", "#dfe6ee", "af") + hills(1050, "#f2f5f8", 30, 1) + temple(1300, 820, 1.2) + snowfall(120, 10)
    b += victor(25, "closed", 520, 1060, .9, outfit="#7a6a5a") + path("M-20,1200 Q500,1130 1100,1210 Q1800,1260 2420,1180 L2420,1370 L-20,1370 Z", "#f2f5f8")
    S["h_temple"] = svg(b)

    b = sky("#6a2a1a", "#b5551d", "ag") + rect(0, 950, W, 400, "#7a3a1d")
    b += victor(25, "determined", 1200, 470, 1.4, scar=True, outfit="#d77a2a") + monk(500, 560, 1.2, "smile") + monk(1900, 560, 1.2, "smile", flip=True)
    b += book(1200, 1080, .9) + g(rect(-140, -180, 280, 180, "#8d9499", 16), 2200, 1000)
    S["h_monks"] = svg(b)

    b = sky("#3a1a12", "#7a3a1d", "ah") + rect(0, 950, W, 400, "#5a2a14") + f'<circle cx="1200" cy="400" r="460" fill="#ffd36b" opacity=".12"/>'
    b += victor(25, "determined", 1200, 380, 1.3, scar=True, outfit="#2f6b3f")
    b += "".join(g(monk(0, 0, .9, "closed"), x, 900, 1, 0) for x in (250, 650, 1750, 2150))
    S["h_leader"] = svg(b)

    # ---------- mask ----------
    b = sky("#120806", "#3a160c", "ai") + rect(0, 980, W, 370, "#2a1610") + anvil_forge(900, 1000, 1.3)
    b += hot_mask(1500, 720, 1.1) + line(1300, 1000, 1480, 820, 18, "#3a3f45") + monk(2150, 600, 1.0, "worried", flip=True)
    S["m_forge"] = svg(b)

    b = sky("#05070c", "#1a1f26", "aj") + f'<circle cx="1200" cy="520" r="700" fill="#ff7a2e" opacity=".08"/>'
    b += doom(1200, 330, .95, glow=True, full=True)
    S["m_reveal"] = svg(b)

    # ---------- Latveria again ----------
    b = sky(*DUSK, "ak") + mountains(820, "#3b3656", [(400, 350), (1300, 420), (2100, 380)]) + castle(1900, 820, .7, banner="#8c1f2a")
    b += hills(1000, "#2a3a22", 40, 2) + "".join(robot(250 + i * 230, 1180 - (i % 2) * 40, .7) for i in range(6))
    b += doom(1550, 950, .45)
    S["r_army"] = svg(b)

    b = sky("#d9a56a", "#f2d9a8", "al") + hills(1000, "#7fae5a", 50, 2) + house(300, 1000, 1.1) + house(2150, 1000, 1.1, roof="#2f5a6b")
    b += person(800, 620, 1.1, hair="#5a3a28", cloth="#7a5a3a", expr="determined") + person(1150, 650, 1.0, hair="#20151a", hair_style="long", cloth="#3d6f8f", expr="determined")
    b += soldier(1650, 620, 1.1, rifle=False)
    S["r_join"] = svg(b)

    b = sky("#0a0806", "#1a120c", "am") + path("M0,1350 L700,250 L1700,250 L2400,1350 Z", "#2a2018") + path("M700,250 L1700,250 L1550,900 L850,900 Z", "#1a140f")
    b += "".join(line(700 + i * 40, 250 + i * 54, 1700 - i * 40, 250 + i * 54, 3, "#3a2e22") for i in range(12))
    b += king(800, 600, 1.2, "shock") + lantern(1100, 680, 1.0) + doom(1700, 520, .55, glow=True)
    S["r_tunnel"] = svg(b)

    b = sky("#1a1414", "#2e2222", "an") + rect(0, 950, W, 400, "#3a2a2a") + throne(1200, 950, 1.1)
    b += g(path("M-300,0 Q-360,500 -330,700 L330,700 Q360,500 300,0 Z", "#8c1f2a"), 1200, 300) + doom(1200, 420, .62, glow=False)
    S["r_throne"] = svg(b)

    b = sky("#3a3656", "#c9805a", "ao") + mountains(780, "#2e2b45", [(300, 360), (1100, 300), (2000, 380)])
    b += castle(1200, 700, 1.0, banner="#2f6b3f") + "".join(house(x, 1150 + (i % 2) * 40, .8, roof=("#8a3b2a", "#2f5a6b")[i % 2]) for i, x in enumerate(range(150, 2400, 320)))
    S["r_doomstadt"] = svg(b)

    b = sky("#1a1414", "#2e2222", "ap") + rect(0, 950, W, 400, "#3a2a2a")
    b += valeria(800, 520, 1.5, "shock", 92) + doom(1700, 640, .75)
    S["r_valeria"] = svg(b)

    # ---------- ending ----------
    b = sky("#2a2236", "#d07a4f", "aq") + castle(500, 1150, .9, banner="#2f6b3f") + hills(1150, "#2a3a22", 20, 1)
    b += doom(1450, 700, .55) + rect(950, 1000, 1000, 400, "#5b5f6b", 6) + "".join(rect(980 + i * 120, 940, 70, 80, "#5b5f6b", 6) for i in range(8))
    S["e_balcony"] = svg(b)

    b = sky("#e9dcc0", "#f2e9d6", "ar") + rect(1195, 0, 10, H, INK) + f'<rect x="1200" y="0" width="1200" height="{H}" fill="#101418"/>'
    b += victor(19, "worried", 600, 640, 1.7) + doom(1800, 620, .8, glow=True)
    S["e_question"] = svg(b)
    return S


if __name__ == "__main__":
    out = Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)
    for k, v in make().items():
        (out / f"{k}.svg").write_text(v)
    print(len(make()), "drawings")
