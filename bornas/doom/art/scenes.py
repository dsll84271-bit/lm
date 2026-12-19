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
    for x0, y0, w, h in ((-420, -260, 840, 360), (-520, -420, 200, 520), (320, -420, 200, 520), (-110, -560, 220, 660)):
        b += flat(f"M{x0 + w * .72},{y0 + 4} L{x0 + w - 4},{y0 + 4} L{x0 + w - 4},{y0 + h - 4} L{x0 + w * .72},{y0 + h - 4} Z", shade(col, .78), .8)
        for k_, yy in enumerate(range(y0 + 45, y0 + h - 10, 45)):
            b += f'<path d="M{x0 + 6},{yy} L{x0 + w - 6},{yy}" stroke="{shade(col, .72)}" stroke-width="4" opacity=".7"/>'
            b += "".join(f'<path d="M{xx},{yy - 45} L{xx},{yy}" stroke="{shade(col, .72)}" stroke-width="4" opacity=".6"/>' for xx in range(x0 + 30 + (k_ % 2) * 30, x0 + w - 10, 60))
    for cx, top, w in ((-420, -420, 200), (420, -420, 200), (0, -560, 220)):
        b += path(f"M{cx - w / 2 - 20},{top} L{cx},{top - 180} L{cx + w / 2 + 20},{top} Z", "#2c3a2f")
    for cx in (-300, -150, 150, 300):
        b += path(f"M{cx - 40},-260 L{cx - 40},-300 L{cx + 40},-300 L{cx + 40},-260 Z", col)
    if lit:
        for wx, wy in ((-420, -320), (420, -320), (0, -460), (-220, -150), (220, -150), (0, -300)):
            b += f'<circle cx="{wx}" cy="{wy + 38}" r="70" fill="#ffd36b" opacity=".16"/>' + rect(wx - 25, wy, 50, 75, "#ffd36b", 25) + line(wx, wy + 6, wx, wy + 75, 4)
    b += path("M-90,100 L-90,-40 Q0,-130 90,-40 L90,100 Z", "#2a1d18")
    if banner:
        b += line(0, -740, 0, -900, 8) + path("M0,-900 L170,-870 L0,-830 Z", banner)
    return g(b, x, y, s)


def house(x, y, s=1, wall="#c9b28f", roof="#8a3b2a", lit=True):
    b = rect(-140, -150, 280, 200, wall)
    b += flat("M60,-146 L136,-146 L136,46 L80,46 Z", shade(wall, .8), .85)
    b += "".join(f'<path d="M-136,{yy} L136,{yy}" stroke="{shade(wall, .82)}" stroke-width="4"/>' for yy in (-100, -50, 0))
    b += path("M-170,-150 L0,-300 L170,-150 Z", roof)
    b += flat("M0,-296 L166,-152 L60,-152 Z", shade(roof, .75), .85)
    b += "".join(f'<path d="M{-140 + i * 28},-160 L{-70 + i * 14},-230" stroke="{shade(roof, .7)}" stroke-width="4"/>' for i in range(4))
    b += rect(-35, -60, 70, 110, "#4a2a16") + f'<circle cx="20" cy="0" r="5" fill="#c9a24a"/>'
    if lit:
        b += '<circle cx="-82" cy="-92" r="60" fill="#ffd36b" opacity=".22"/><circle cx="82" cy="-92" r="60" fill="#ffd36b" opacity=".22"/>'
        b += rect(-110, -120, 55, 55, "#ffd36b", 6) + rect(55, -120, 55, 55, "#ffd36b", 6)
        b += line(-82, -120, -82, -65, 4) + line(82, -120, 82, -65, 4)
    return g(b, x, y, s)


def robot(x, y, s=1, eyes_col="#ff4d3a"):
    b = rect(-90, -330, 180, 160, "#8d9499", 20) + rect(-60, -280, 120, 40, "#2a2e31", 10)
    b += f'<circle cx="-30" cy="-260" r="13" fill="{eyes_col}"/><circle cx="30" cy="-260" r="13" fill="{eyes_col}"/>'
    b += rect(-130, -160, 260, 250, "#6f777c", 26) + rect(-60, -110, 120, 80, "#2f6b3f", 10)
    b += rect(-190, -150, 60, 210, "#8d9499", 26) + rect(130, -150, 60, 210, "#8d9499", 26)
    b += rect(-110, 90, 80, 200, "#5a6166", 16) + rect(30, 90, 80, 200, "#5a6166", 16)
    return prop_fig(g(b, x, y, s), "march", s)


def yeti(x, y, s=1):
    b = path("M-260,400 Q-300,-150 -120,-300 Q0,-380 120,-300 Q300,-150 260,400 Z", "#eef3f7")
    b += "".join(path(f"M{i},{-200 + abs(i) * .3} l30,60 l30,-60", "#eef3f7") for i in range(-180, 180, 60))
    b += path("M-110,-230 Q0,-290 110,-230 L100,-110 Q0,-70 -100,-110 Z", "#8fa6b8")
    b += f'<ellipse cx="-45" cy="-180" rx="16" ry="20" fill="{INK}"/><ellipse cx="45" cy="-180" rx="16" ry="20" fill="{INK}"/>'
    b += path("M-60,-120 L60,-120 L45,-95 L-45,-95 Z", "#fff")
    b += path("M-260,-40 Q-420,60 -380,260 L-310,250 Q-320,100 -220,40 Z", "#eef3f7") + path("M260,-40 Q420,60 380,260 L310,250 Q320,100 220,40 Z", "#eef3f7")
    return prop_fig(g(b, x, y, s), "breathe", s)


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
    return prop_fig(g(b, x, y, s), "float", s)


def demon_hand(x, y, s=1, rot=0):
    b = path("M-80,300 L-60,0 Q-100,-120 -60,-200 L-30,-60 L-20,-260 L10,-70 L40,-240 L50,-60 L100,-180 L90,20 L70,300 Z", "#b3261e")
    return g(b, x, y, s, rot)


def demon_shadow(x, y, s=1):
    b = path("M-500,700 Q-520,100 -300,-100 L-360,-420 L-180,-180 Q0,-260 180,-180 L360,-420 L300,-100 Q520,100 500,700 Z", "#6e0f16", 'opacity=".85"')
    b += path("M-150,-40 L-60,-10 L-150,10 Z", "#ffcc33") + path("M150,-40 L60,-10 L150,10 Z", "#ffcc33")
    return prop_fig(g(b, x, y, s), "loom", s)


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
    b = rect(-500, -300, 1000, 400, "#a8402a")
    b += flat("M220,-296 L496,-296 L496,96 L260,96 Z", "#7a2a1d", .55)
    b += path("M-620,-300 L0,-560 L620,-300 Z", "#d9a441") + flat("M0,-556 L616,-302 L200,-302 Z", "#b8862f", .85)
    b += path("M-560,-560 L0,-760 L560,-560 L460,-560 L0,-700 L-460,-560 Z", "#d9a441")
    b += "".join(f'<path d="M{-560 + i * 80},-310 L{-300 + i * 40},-420" stroke="#b8862f" stroke-width="5"/>' for i in range(14))
    b += rect(-140, -180, 280, 280, "#4a2a16", 8) + line(0, -180, 0, 100, 6) + ell(-40, -40, 12, 12, "#c9a24a") + ell(40, -40, 12, 12, "#c9a24a")
    b += "".join(rect(px, -300, 50, 400, "#7a2a1d") for px in (-420, -280, 230, 370))
    b += "".join(f'<circle cx="{px}" cy="-250" r="26" fill="#ffd36b" opacity=".85" stroke="{INK}" stroke-width="5"/>' for px in (-350, 300))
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
    r = __import__("random").Random(int(y))
    out = rect(-20, y, W + 40, H - y + 20, col, 0)
    out += f'<rect x="-20" y="{y}" width="{W + 40}" height="18" fill="{tint(col, .25)}" opacity=".55"/>'
    for _ in range(40):
        px, py = r.uniform(0, W), r.uniform(y + 30, H)
        out += f'<ellipse cx="{px:.0f}" cy="{py:.0f}" rx="{r.uniform(8, 22):.0f}" ry="{r.uniform(4, 9):.0f}" fill="{shade(col, .75)}" opacity=".6"/>'
    return out


FG = "<!--FG-->"  # everything after this marker is the foreground layer (moves more: parallax)


def place(y_feet, s, r=90):
    """The head y for a posed figure whose feet should touch y_feet."""
    return y_feet - s * r * 6.45


def doom_y(y_feet, s):
    return y_feet - s * 1040


def rifle(hands, flip=False):
    (lx, ly), (rx, ry) = hands
    dx, dy = rx - lx, ry - ly
    n = max((dx * dx + dy * dy) ** .5, 1)
    ux, uy = dx / n, dy / n
    sx, sy = lx - ux * 60, ly - uy * 60
    ex, ey = rx + ux * 170, ry + uy * 170
    return (f'<path d="M{sx:.0f},{sy:.0f} L{ex:.0f},{ey:.0f}" stroke="{INK}" stroke-width="34" stroke-linecap="round"/>'
            f'<path d="M{sx:.0f},{sy:.0f} L{(sx + ex) / 2:.0f},{(sy + ey) / 2:.0f}" stroke="#5a3a22" stroke-width="22" stroke-linecap="round"/>'
            f'<path d="M{(sx + ex) / 2:.0f},{(sy + ey) / 2:.0f} L{ex:.0f},{ey:.0f}" stroke="#3a3f45" stroke-width="16" stroke-linecap="round"/>'
            + ell(lx, ly, 22, 22, SKIN) + ell(rx, ry, 22, 22, SKIN))


def held(svg_fn, which=1, dx=0, dy=0):
    """A prop drawn at one hand: svg_fn(x, y) -> svg."""
    return lambda hands: svg_fn(hands[which][0] + dx, hands[which][1] + dy)


def torch_at(x, y):
    return g(rect(-10, -20, 20, 150, "#5a3a22", 4) + path("M0,-120 Q50,-50 28,-5 Q0,15 -28,-5 Q-50,-50 0,-120 Z", "#ff9a2e") + flat("M0,-70 Q22,-30 11,-5 Q0,4 -11,-5 Q-22,-30 0,-70 Z", "#ffe27a") + '<circle cx="0" cy="-40" r="150" fill="#ffb347" opacity=".14"/>', x, y)


def lantern_at(x, y):
    return g('<circle cx="0" cy="60" r="160" fill="#ffd36b" opacity=".2"/>' + line(0, 0, 0, 25, 5) + rect(-38, 25, 76, 90, "#ffe9a6", 10) + rect(-46, 18, 92, 18, "#5a3a22", 5) + rect(-46, 108, 92, 18, "#5a3a22", 5), x, y)


def hammer_at(x, y):
    return g(line(0, 0, 0, -160, 16, "#5a3a22") + rect(-70, -210, 140, 70, "#3a3f45", 8), x, y)


def horse(x, y, s=1, flip=False):
    b = path("M-260,-60 Q-250,-170 -60,-170 L140,-170 Q260,-170 300,-280 L330,-380 L400,-370 L420,-280 Q400,-200 330,-140 L300,-60 Q280,0 200,-10 L-180,-10 Q-260,0 -260,-60 Z", "#6b4a2f")
    for lx, a in ((-200, -25), (-120, 20), (130, -15), (220, 30)):
        b += f'<path d="M{lx},-30 l{math.sin(math.radians(a)) * 260:.0f},{260}" stroke="{INK}" stroke-width="54" stroke-linecap="round"/><path d="M{lx},-30 l{math.sin(math.radians(a)) * 260:.0f},{260}" stroke="#6b4a2f" stroke-width="40" stroke-linecap="round"/>'
    b += path("M330,-380 Q250,-330 240,-230 L280,-240 Q290,-320 340,-360 Z", "#2a1d18") + path("M-250,-120 Q-360,-60 -330,60 Q-300,-20 -240,-60 Z", "#2a1d18")
    b += f'<circle cx="370" cy="-330" r="10" fill="{INK}"/>'
    return g(b, x, y, s, flip=flip)


def grave(x, y, s=1):
    return g(rect(-28, -300, 56, 320, "#6b4a2f", 6) + rect(-130, -230, 260, 56, "#6b4a2f", 6) + ell(0, 30, 200, 40, "#dfe7ef"), x, y, s)


def rocket(x, y, s=1, rot=35):
    b = path("M0,-420 Q120,-250 110,120 L-110,120 Q-120,-250 0,-420 Z", "#e9eef2") + ell(0, -150, 55, 55, "#5ab0ff")
    b += path("M-110,20 L-220,200 L-110,140 Z", "#c8102e") + path("M110,20 L220,200 L110,140 Z", "#c8102e")
    b += path("M-80,120 Q0,420 80,120 Z", "#ffb347") + flat("M-40,130 Q0,300 40,130 Z", "#ffe27a")
    return g(b, x, y, s, rot)


def rays(x, y, n=9, length=1400, col="#c8ff5a", seed=2):
    r = __import__("random").Random(seed); out = ""
    for i in range(n):
        a = math.radians(-60 + i * 120 / (n - 1) + r.uniform(-5, 5))
        ex, ey = x + length * math.sin(a), y + length * math.cos(a)
        out += f'<path d="M{x:.0f},{y:.0f} L{ex:.0f},{ey:.0f}" stroke="{col}" stroke-width="{r.choice((8, 14, 22))}" opacity=".55" stroke-linecap="round"/>'
    return out


def hero(kind, x, y, s=1, pose="stand", expr="determined", flip=False):
    """Four original-design heroes in blue suits (no logos)."""
    suit = "#2f5f9e"
    if kind == "stretch":
        return reed(x, y, s, expr, flip=flip, pose=pose, suit=True)
    if kind == "invisible":
        return person(x, y, s, hair="#e6c45a", hair_style="long", cloth=suit, pants=suit, expr=expr, pose=pose, flip=flip)
    if kind == "flame":
        b = '<circle cx="0" cy="250" r="420" fill="#ff7a2e" opacity=".25"/>'
        b += person(0, 0, 1, skin="#ffb347", hair="#ff7a2e", cloth="#ff9a2e", pants="#ff7a2e", expr=expr, pose=pose)
        return g(b, x, y, s, flip=flip)
    if kind == "rock":
        return person(x, y, s * 1.15, skin="#d9823a", hair=None, bald=True, cloth=suit, pants=suit, expr=expr, pose=pose, flip=flip)


def sue(x, y, s=1, expr="neutral", pose="stand", flip=False, suit=True):
    return person(x, y, s, hair="#e6c45a", hair_style="long", cloth="#2f5f9e" if suit else "#8a6db0", pants="#2f5f9e" if suit else "#5a4a7a", expr=expr, pose=pose, flip=flip)


def bubble(x, y, r, col="#5ab0ff"):
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{col}" opacity=".18" stroke="{col}" stroke-width="10"/><path d="M{x - r * .6},{y - r * .55} q{r * .3},{-r * .25} {r * .6},{-r * .2}" fill="none" stroke="#fff" stroke-width="10" opacity=".6" stroke-linecap="round"/>'


def ship(x, y, s=1):
    b = path("M-500,0 L500,0 L400,160 L-400,160 Z", "#5a3a22") + line(-480, 40, 480, 40, 5)
    for mx, h in ((-200, 520), (150, 600)):
        b += rect(mx - 12, -h, 24, h, "#4a2e1d") + path(f"M{mx},{-h + 40} Q{mx + 230},{-h / 2} {mx},{-60} Z", "#efe3c8")
    b += path("M150,-600 L150,-660 L260,-630 Z", INK)
    return g(b, x, y, s)


def chest(x, y, s=1):
    b = '<circle cx="0" cy="-60" r="260" fill="#ffd36b" opacity=".18"/>' + trunk(0, 0, 1, open_=False)
    b += "".join(ell(-150 + i * 60, -80 - (i % 2) * 20, 32, 32, "#e1b13c") for i in range(6))
    return g(b, x, y, s)


def newspaper(x, y, s=1, rot=-6, headline="DOOM STRIKES AGAIN"):
    b = rect(-380, -250, 760, 500, "#f2ead8", 4) + f'<text x="0" y="-150" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="58" fill="{INK}">{headline}</text>'
    b += line(-340, -110, 340, -110, 4) + rect(-340, -80, 300, 260, "#2f6b3f", 4) + doom(-190, 0, .2)
    b += "".join(line(0, -70 + i * 34, 340, -70 + i * 34, 5, "#9a9284") for i in range(8))
    return g(b, x, y, s, rot)


def mephisto(x, y, s=1):
    """An original red devil: long face, swept horns, a high collar and a cape."""
    b = path("M-700,900 Q-600,200 -260,60 L260,60 Q600,200 700,900 Z", "#6e0f16")
    b += path("M-330,120 L-200,-80 L200,-80 L330,120 Q0,240 -330,120 Z", "#3a0a0e")
    b += path("M-150,-420 Q-170,-90 0,40 Q170,-90 150,-420 Q0,-500 -150,-420 Z", "#c62828")
    b += path("M-140,-400 Q-300,-520 -260,-720 Q-200,-560 -90,-470 Z", "#2a1012") + path("M140,-400 Q300,-520 260,-720 Q200,-560 90,-470 Z", "#2a1012")
    b += path("M-95,-250 L-20,-215 L-95,-200 Z", "#ffcc33") + path("M95,-250 L20,-215 L95,-200 Z", "#ffcc33")
    b += path("M-60,-90 Q0,-50 60,-90 Q0,-70 -60,-90 Z", "#fff") + line(-110, -300, -20, -260, 10) + line(110, -300, 20, -260, 10)
    return prop_fig(g(b, x, y, s), "loom", s)


def hellscape(seed=4):
    r = __import__("random").Random(seed)
    b = sky("#1a0406", "#6e1a0e", f"hell{seed}")
    b += mountains(1000, "#2a0a08", [(300, 420), (900, 300), (1600, 460), (2200, 380)])
    b += "".join(path(f"M{x},{1350} Q{x + 40},{1350 - h} {x + 10},{1350 - h * 1.3} Q{x - 20},{1350 - h} {x - 40},{1350} Z", "#ff7a2e", 'opacity=".85"') for x, h in [(r.uniform(0, W), r.uniform(120, 300)) for _ in range(9)])
    b += hills(1180, "#3a0e0a", 30, 3)
    return b


def sorcerer(x, y, s=1, expr="determined", pose="stand", flip=False):
    """An original sorcerer: blue tunic, red high-collared cloak, grey temples, goatee. Not a costume copy."""
    cloak = lambda hands: ""
    b = path("M-230,140 Q-330,500 -300,620 L300,620 Q330,500 230,140 Z", "#a3242a")
    b += person(0, 0, 1, hair="#2a201b", cloth="#2f4f8f", pants="#1f2f5a", mustache="#2a201b", expr=expr, pose=pose)
    b += path("M-210,130 L-235,30 L-110,95 Z", "#a3242a") + path("M210,130 L235,30 L110,95 Z", "#a3242a")
    b += f'<path d="M-84,-48 l0,40 M84,-48 l0,40" stroke="#d8d4cf" stroke-width="14" fill="none" stroke-linecap="round"/>'
    return g(b, x, y, s, flip=flip)


def chains(x, y, w=600, h=500):
    out = ""
    for i in range(10):
        t = i / 9
        out += ell(x - w / 2 + t * w, y - h / 2 + (t - .5) ** 2 * h * 1.6, 26, 16, "#6f777c")
    return out


def light_beam(x, top=0, w=420, col="#fff6d8"):
    return f'<path d="M{x - w / 3},{top} L{x + w / 3},{top} L{x + w},{H} L{x - w},{H} Z" fill="{col}" opacity=".35"/><path d="M{x - w / 6},{top} L{x + w / 6},{top} L{x + w / 2},{H} L{x - w / 2},{H} Z" fill="{col}" opacity=".35"/>'


def worlds(seed=5, broken=True):
    r = __import__("random").Random(seed); out = ""
    for _ in range(14):
        cx, cy, rr = r.uniform(100, 2300), r.uniform(100, 1250), r.uniform(50, 170)
        col = r.choice(("#5ab0ff", "#7dff9e", "#ffd36b", "#e7837a", "#b59cff"))
        out += f'<circle cx="{cx:.0f}" cy="{cy:.0f}" r="{rr * 1.6:.0f}" fill="{col}" opacity=".12"/>' + ell(cx, cy, rr, rr, col)
        if broken:
            out += f'<path d="M{cx - rr * .7:.0f},{cy - rr * .2:.0f} L{cx - rr * .1:.0f},{cy + rr * .1:.0f} L{cx + rr * .2:.0f},{cy - rr * .4:.0f} L{cx + rr * .8:.0f},{cy + rr * .2:.0f}" stroke="{INK}" stroke-width="7" fill="none"/>'
    return out


def planet(x, y, rr, seed=6):
    r = __import__("random").Random(seed)
    out = f'<circle cx="{x}" cy="{y}" r="{rr * 1.25}" fill="#7dff9e" opacity=".1"/>' + ell(x, y, rr, rr, "#3d6f8f")
    out += f'<clipPath id="pl{seed}"><circle cx="{x}" cy="{y}" r="{rr}"/></clipPath><g clip-path="url(#pl{seed})">'
    for i in range(16):
        px, py = x + r.uniform(-rr, rr * .6), y + r.uniform(-rr, rr * .6)
        out += rect(px, py, r.uniform(rr * .3, rr * .7), r.uniform(rr * .2, rr * .5), r.choice(("#7fae5a", "#c9b28f", "#e8eef4", "#a8402a", "#2f6b3f", "#d9a441")), 4)
    return out + "</g>" + ell(x, y, rr, rr, "none")


def kid(x, y, s=1, girl=False, expr="smile", pose="stand", flip=False, hair=None):
    return person(x, y, s, age_r=70, hair=hair or ("#c9a24a" if girl else "#e6c45a"), hair_style="long" if girl else "short",
                  cloth="#2f5f9e", pants="#1f3f6e", expr=expr, pose=pose, flip=flip)


def statue(x, y, s=1):
    return g(rect(-260, 0, 520, 160, "#8d9499") + doom(0, -1040 * .8, .8, full=True, pose="point"), x, y, s)


def city(y, col="#2b3640", seed=7, lit=True):
    r = __import__("random").Random(seed); out = ""; x = -40
    while x < W + 40:
        w, h = r.uniform(120, 260), r.uniform(200, 620)
        out += rect(x, y - h, w, h + 400, col)
        out += f'<rect x="{x + w * .68:.0f}" y="{y - h + 4:.0f}" width="{w * .3:.0f}" height="{h + 390:.0f}" fill="{shade(col, .72)}" opacity=".8"/>'
        out += f'<rect x="{x - 6:.0f}" y="{y - h - 14:.0f}" width="{w + 12:.0f}" height="18" fill="{shade(col, .8)}" stroke="{INK}" stroke-width="5"/>'
        if r.random() < .35:
            out += f'<rect x="{x + w * .2:.0f}" y="{y - h - 60:.0f}" width="{w * .22:.0f}" height="48" fill="{shade(col, .85)}" stroke="{INK}" stroke-width="5"/>'
        if r.random() < .25:
            out += f'<line x1="{x + w * .7:.0f}" y1="{y - h - 14:.0f}" x2="{x + w * .7:.0f}" y2="{y - h - 110:.0f}" stroke="{INK}" stroke-width="5"/><circle cx="{x + w * .7:.0f}" cy="{y - h - 112:.0f}" r="6" fill="#ff5a4a"/>'
        if lit:
            for wy in range(int(y - h + 30), int(y - 30), 70):
                for wx in range(int(x + 25), int(x + w - 40), 60):
                    if r.random() < .5:
                        out += f'<rect x="{wx - 6}" y="{wy - 6}" width="38" height="46" fill="#ffd36b" opacity=".12"/><rect x="{wx}" y="{wy}" width="26" height="34" fill="#ffd36b" opacity=".85"/>'
                    else:
                        out += f'<rect x="{wx}" y="{wy}" width="26" height="34" fill="{shade(col, .6)}" opacity=".8"/>'
        x += w + r.uniform(0, 20)
    return out


def globe(x, y, rr, doomed=True):
    out = f'<circle cx="{x}" cy="{y}" r="{rr * 1.3}" fill="#2f6b3f" opacity=".18"/>' + ell(x, y, rr, rr, "#22344f")
    out += f'<clipPath id="gl"><circle cx="{x}" cy="{y}" r="{rr}"/></clipPath><g clip-path="url(#gl)">'
    land = "#2f6b3f" if doomed else "#7fae5a"
    for dx, dy, w, h in ((-.7, -.5, .6, .5), (-.4, .1, .3, .7), (.1, -.6, .7, .45), (.25, -.1, .4, .5), (.5, .45, .35, .3)):
        out += path(f"M{x + dx * rr},{y + dy * rr} q{w * rr * .5},{-h * rr * .3} {w * rr},0 q{w * rr * .1},{h * rr * .6} {-w * rr * .3},{h * rr} q{-w * rr * .6},{h * rr * .1} {-w * rr * .7},{-h * rr * .4} Z", land)
    return out + "</g>" + ell(x, y, rr, rr, "none")


def leader(x, y, s=1, i=0, expr="worried"):
    skins = ("#e8b089", "#c98d66", "#8a5a3c", "#f1c9a5", "#a8714e")
    hairs = ("#2a201b", "#8f8a86", "#1f1a17", "#c9a24a", "#3a2a20")
    return person(x, y, s, skin=skins[i % 5], hair=hairs[i % 5], cloth=("#2b2f3a", "#3a3f52", "#4a3a3a")[i % 3], pants="#22252d",
                  expr=expr, pose="stand", hair_style="long" if i % 3 == 1 else "short")


def podium(x, y, s=1):
    return g(path("M-200,0 L200,0 L170,320 L-170,320 Z", "#2f6b3f") + ell(0, 140, 70, 70, "#c9a24a"), x, y, s)


def rubble(y, seed=8):
    r = __import__("random").Random(seed)
    return "".join(path(f"M{x},{y} l{r.uniform(60, 160):.0f},{-r.uniform(40, 140):.0f} l{r.uniform(60, 160):.0f},{r.uniform(40, 140):.0f} Z", r.choice(("#5b5f6b", "#4a4f58", "#6f777c"))) for x in range(-60, W, 140))


def tribunal(x, y, s=1):
    """An original cosmic judge: a towering robed shape made of stars, with scales."""
    b = path("M-500,1100 Q-520,300 -260,-100 Q0,-260 260,-100 Q520,300 500,1100 Z", "#141a3a")
    b += f'<g opacity=".9">' + "".join(f'<circle cx="{(i * 137) % 900 - 450}" cy="{(i * 211) % 1100 - 120}" r="{3 + i % 4}" fill="#fff6d8"/>' for i in range(60)) + "</g>"
    b += ell(0, -230, 170, 200, "#1d2550") + path("M-90,-250 L-20,-230 L-90,-210 Z", "#ffd36b") + path("M90,-250 L20,-230 L90,-210 Z", "#ffd36b")
    b += line(-420, 200, 420, 200, 12, "#c9a24a") + line(0, 60, 0, 200, 12, "#c9a24a")
    for sx in (-1, 1):
        b += line(sx * 420, 200, sx * 340, 380, 6, "#c9a24a") + line(sx * 420, 200, sx * 500, 380, 6, "#c9a24a") + path(f"M{sx * 300},380 Q{sx * 420},460 {sx * 540},380 Z", "#c9a24a")
    return g(b, x, y, s)


def mask_alone(x, y, s=1):
    M, MD = "#9aa3a8", "#6f777c"
    b = '<ellipse cx="0" cy="150" rx="320" ry="60" fill="#000" opacity=".35"/>'
    b += path("M-110,-120 Q-115,-160 0,-165 Q115,-160 110,-120 L108,60 Q100,120 0,135 Q-100,120 -108,60 Z", M)
    b += flat("M40,-160 Q110,-150 108,-60 L105,60 Q95,115 30,130 Q80,40 40,-160 Z", MD, .7)
    for sx in (-1, 1):
        b += path(f"M{sx * 18},-25 L{sx * 82},-32 L{sx * 78},-8 L{sx * 20},-4 Z", INK)
    b += line(-70, 70, 70, 70, 6) + line(-50, 95, 50, 95, 5)
    return g(b, x, y, s, 72)


def sparkle_field(seed=9, n=80, col="#7dff9e"):
    r = __import__("random").Random(seed)
    return "".join(f'<circle cx="{r.uniform(0, W):.0f}" cy="{r.uniform(0, H):.0f}" r="{r.uniform(3, 10):.1f}" fill="{col}" opacity="{r.uniform(.3, .9):.2f}"/>' for _ in range(n))

def make():
    S = {}
    R = 90

    # ================= intro =================
    b = sky(*NIGHT, "a") + stars(160, 2) + moon(1900, 220, 90)
    b += mountains(860, "#22304d", [(350, 380), (1000, 520), (1700, 430), (2250, 350)], snow="#c7d3e6")
    b += hills(1010, "#1d2b22", 50, 2) + FG + wagon(1200, 900, 2.1, lit=True)
    b += g(mother(0, 0, .55, "smile") + victor(0, 0, 0, 185, .55), 1205, 690)
    S["intro_wagon"] = svg(b)

    b = sky("#2b1f3a", "#4a2f4f", "b") + stars(70, 5) + hills(1150, "#2a2236", 20, 1) + FG
    b += f'<circle cx="700" cy="600" r="420" fill="#7dff9e" opacity=".14"/>'
    b += mother(700, place(1250, .95), .95, "neutral", pose="cast")
    b += father(1750, place(1250, .95), .95, "smile", pose="hold", prop=lambda h: "".join(path(f"M{h[0][0] + 40 + i * 30},{h[0][1]} q20,-90 0,-150 q-20,60 0,150 Z", "#5f9a4a") for i in range(3)))
    S["intro_parents"] = svg(b)

    b = sky("#05070c", "#0d1420", "c") + f'<circle cx="1200" cy="640" r="560" fill="#2f6b3f" opacity=".15"/>' + FG
    b += doom(1200, 760, 1.25, glow=True)
    S["intro_mask"] = svg(b)

    # ================= age 0 =================
    b = sky(*DUSK, "d") + mountains(900, "#3b3656", [(300, 420), (900, 300), (1500, 470), (2100, 380)], snow="#efe3d6")
    b += hills(1050, "#344a2f", 70, 2.5) + FG + wagon(700, 980, 1.2) + wagon(1500, 1000, 1.2, body="#2f5a6b", roof="#c97b4a")
    b += soldier(2180, place(1280, .6), .6, flip=True, pose="walk", prop=held(torch_at, 0)) + soldier(2380, place(1300, .6), .6, flip=True, pose="hold", prop=held(torch_at, 1))
    S["l_flee"] = svg(b)

    b = sky("#e9d7b5", "#f2e6cc", "e") + rect(0, 1000, W, 400, "#a07a50") + house(2150, 1000, 1.1) + FG
    b += father(850, place(1260, .95), .95, "smile", pose="reach", prop=held(lambda x, y: "".join(path(f"M{x - 30 + i * 30},{y} q20,-90 0,-150 q-20,60 0,150 Z", "#5f9a4a") for i in range(3))))
    b += person(1650, place(1280, .85), .85, hair="#7a5a3a", cloth="#8c6d9e", expr="worried", flip=True, pose="reach", robe=True) + person(1980, place(1300, .8), .8, hair="#2a2a2a", cloth="#5f7a5a", expr="sad", flip=True, pose="stand")
    S["l_healer"] = svg(b)

    b = sky("#1c1430", "#2e1f45", "f") + stars(90, 8) + FG
    b += f'<circle cx="1200" cy="560" r="560" fill="#7dff9e" opacity=".12"/>'
    b += mother(1200, 520, 1.7, "neutral") + ell(860, 900, 95, 70, "#7dff9e", 'opacity=".85"') + ell(1540, 900, 95, 70, "#7dff9e", 'opacity=".85"')
    b += victor(0, "neutral", 1200, 820, .9)
    S["l_magic"] = svg(b)

    # ================= age 4 =================
    b = sky("#140b14", "#3a1022", "g") + demon_shadow(1650, 420, 1.1) + pine(250, 1150, 700, "#0f1d16") + pine(2250, 1200, 650, "#0f1d16") + FG
    b += mother(850, place(1300, 1.0), 1.0, "determined", pose="raise", prop=lambda h: "".join(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="110" fill="#7dff9e" opacity=".35"/><circle cx="{x:.0f}" cy="{y:.0f}" r="55" fill="#b6ffc8" opacity=".9"/>' for x, y in h))
    S["d_deal"] = svg(b)

    b = sky("#0b1220", "#1d2a3d", "h") + stars(50, 9) + "".join(pine(x, 1200, h, "#13261c") for x, h in ((150, 800), (520, 900), (1950, 850), (2300, 780))) + FG
    b += soldier(850, place(1300, .95), .95, pose="walk", prop=held(torch_at, 1)) + soldier(1500, place(1320, .9), .9, flip=True, pose="walk", prop=held(torch_at, 1)) + soldier(1180, place(1250, .7), .7, pose="hold", prop=held(lantern_at, 0))
    S["d_hunt"] = svg(b)

    b = sky("#0f1a33", "#22304d", "i") + rect(0, 0, W, H, "#3a2a22") + rect(600, 180, 1200, 760, "#13203a", 20)
    b += stars(40, 11, 800) + f'<rect x="580" y="160" width="1240" height="800" rx="20" fill="none" stroke="#3a2a22" stroke-width="40"/>' + line(1200, 160, 1200, 960, 30, "#3a2a22") + line(580, 560, 1820, 560, 30, "#3a2a22") + FG
    b += victor(4, "sad", 1200, 760, 1.6) + rect(500, 1050, 1400, 120, "#5a3a22", 8) + g(rect(-20, -150, 40, 150, "#f4efe6", 6) + path("M0,-230 Q30,-180 0,-160 Q-30,-180 0,-230 Z", "#ffb347"), 1750, 1050)
    S["d_window"] = svg(b)

    b = sky("#2c2236", "#4b3a4a", "j") + f'<circle cx="1200" cy="600" r="600" fill="#ffd36b" opacity=".08"/>' + rect(0, 1150, W, 200, "#3a2a2a") + FG
    b += father(1450, place(1290, 1.05), 1.05, "sad", flip=True, pose="reach") + victor(4, "worried", 900, place(1290, .72, 88), .72, pose="stand")
    S["d_promise"] = svg(b)

    b = sky("#2a1a12", "#4a2e1d", "k") + rect(0, 860, W, 500, "#5a3a22") + "".join(line(0, 900 + i * 90, W, 900 + i * 90, 5, "#3a2516") for i in range(5)) + lantern(380, 420, 1.2) + FG
    b += trunk(900, 1050, 1.4) + father(1650, place(1250, .95), .95, "worried", flip=True, pose="hold")
    S["d_hide"] = svg(b)

    # ================= age 11 =================
    b = sky("#8fc3e8", "#e6f2f6", "l") + mountains(820, "#6d8fae", [(400, 380), (1100, 520), (1900, 450)], snow="#ffffff")
    b += hills(960, "#7fae5a", 60, 2) + FG + hills(1100, "#5e8f42", 40, 3, 1)
    b += victor(11, "smile", 980, place(1290, .82, 92), .82, pose="walk") + valeria(1420, place(1300, .82, 82), .82, "smile", 82, flip=True, pose="walk")
    b += "".join(ell(x, 1180, 14, 14, c) for x, c in ((300, "#e7c04a"), (560, "#e7837a"), (1900, "#ffffff"), (2150, "#e7c04a")))
    S["a_friend"] = svg(b)

    b = sky("#1d2438", "#3b3f55", "m") + wagon(1750, 1020, 1.6) + rect(0, 1180, W, 200, "#2a2e3a") + FG
    b += soldier(620, place(1300, .95), .95, pose="point") + soldier(1020, place(1300, .9), .9, pose="hold", prop=held(torch_at, 1))
    b += father(1500, place(1310, .9), .9, "worried", flip=True, pose="stand")
    S["a_guards"] = svg(b)

    b = sky("#3a2a22", "#5a4030", "n") + rect(0, 0, W, H, "#4a342a") + rect(300, 150, 600, 620, "#1d2a44", 300) + rect(1500, 150, 600, 620, "#1d2a44", 300) + stars(30, 12, 700) + FG
    b += rect(400, 820, 1200, 260, "#8c1f2a", 20) + ell(560, 800, 120, 70, "#f4efe6") + person(560, 690, .8, hair="#d9c38a", hair_style="long", cloth="#f4efe6", expr="sleep")
    b += father(1300, 520, 1.3, "worried") + king(1950, 470, 1.4, "sad", flip=True)
    S["a_sickbed"] = svg(b)

    b = sky("#2a0f14", "#5a1a22", "o") + f'<circle cx="1200" cy="560" r="600" fill="#ff3a2e" opacity=".1"/>' + rect(0, 1200, W, 200, "#2a0f14") + FG
    b += king(1200, place(1330, 1.25), 1.25, "angry", pose="point")
    S["a_order"] = svg(b)

    b = sky(*SNOW, "p") + mountains(800, "#8ea2ba", [(300, 420), (1200, 560), (2000, 480)], snow="#ffffff")
    b += hills(1000, "#e8eef4", 80, 2) + "".join(pine(x, 1080, h, "#2a4a3a", "#ffffff") for x, h in ((200, 500), (2200, 560))) + horse(2050, 980, .55, flip=False) + FG
    b += father(900, place(1300, .9), .9, "worried", pose="run") + victor(11, "worried", 1300, place(1300, .62, 92), .62, pose="run")
    S["a_snow"] = svg(b)

    b = sky("#1f2a3d", "#3b4a63", "q") + hills(1000, "#dfe7ef", 50, 2) + FG
    b += father(850, place(1320, 1.0), 1.0, "sad", coat=False, pose="reach") + victor(11, "worried", 1500, place(1320, .72, 92), .72, outfit="#6b5233", pose="stand")
    b += path("M1395,985 Q1500,950 1605,985 L1650,1310 L1350,1310 Z", "#6b5233") + line(1500, 990, 1500, 1300, 6, "#4a3a22")
    S["a_coat"] = svg(b)

    b = sky("#1a2233", "#2f3d55", "r") + hills(1020, "#dfe7ef", 40, 2) + FG
    b += boris(900, place(1300, .95), .95, "worried", pose="carry", prop=held(lantern_at, 1, 20, -40)) + victor(11, "sad", 1500, place(1300, .62, 92), .62, flip=True, pose="walk")
    S["a_boris"] = svg(b)

    b = sky("#3b4a63", "#8a9bb3", "s") + hills(1040, "#e8eef4", 30, 1) + FG + grave(1750, 1150, 1.1)
    b += victor(11, "determined", 900, place(1300, .95, 92), .95, pose="fist")
    S["a_vow"] = svg(b)

    # ================= the trunk =================
    b = sky("#120c08", "#2a1a10", "t") + rect(0, 950, W, 400, "#4a2e1d") + FG + trunk(1200, 1000, 1.8, open_=True, glow=True)
    S["t_trunk"] = svg(b)

    b = sky("#1d1626", "#36294a", "u") + f'<circle cx="1200" cy="900" r="420" fill="#7dff9e" opacity=".12"/>' + rect(0, 1180, W, 200, "#2a2236") + FG
    b += victor(16, "determined", 850, place(1300, .9), .9, pose="hold", prop=lambda h: book((h[0][0] + h[1][0]) / 2, (h[0][1] + h[1][1]) / 2 - 20, .55))
    b += valeria(1550, place(1300, .9, 86), .9, "worried", 86, flip=True, pose="reach")
    S["t_valeria"] = svg(b)

    b = sky("#120f1a", "#24203a", "v") + lantern(300, 380, 1.1) + FG + rect(0, 920, W, 430, "#4a2e1d", 0)
    b += victor(16, "determined", 1200, 460, 1.4, pose="hold", prop=lambda h: line(h[1][0], h[1][1], h[1][0] + 150, h[1][1] - 120, 12, "#c9a24a"))
    b += book(650, 950, 1.0) + g(rect(-160, -200, 320, 200, "#8d9499", 16) + "".join(ell(-100 + i * 70, -100, 22, 22, c) for i, c in enumerate(("#ff4d3a", "#7dff9e", "#ffd36b", "#5ab0ff"))), 1800, 1000)
    S["t_genius"] = svg(b)

    b = sky("#c9d6e0", "#eef2f4", "w") + rect(0, 1050, W, 300, "#9a8a6a") + g(rect(-80, -640, 160, 640, "#7a6a5a") + rect(-110, -520, 220, 40, "#5a4a3a"), 2100, 1100) + FG
    b += pine(1150, 1080, 520, "#2a4a3a") + robot(2100, 1050, 1.3) + "".join(soldier(250 + i * 330, place(1300, .8), .8, pose="aim", prop=rifle) for i in range(3))
    b += victor(16, "smile", 1700, place(1300, .62), .62, flip=True, pose="stand")
    S["t_squad"] = svg(b)

    # ================= university =================
    b = sky("#d9cbb3", "#efe5d2", "x") + rect(0, 0, W, H, "#cdbb9c") + chalkboard(1200, 420, 1.2) + rect(0, 1180, W, 200, "#a89a7e") + FG
    b += victor(19, "neutral", 700, place(1320, .95, 88), .95, pose="stand") + reed(1700, place(1320, .95), .95, "smile", flip=True, pose="reach")
    S["u_reed"] = svg(b)

    b = sky("#141a22", "#232c38", "y") + rect(0, 950, W, 400, "#2a2e33") + lantern(2100, 380, .9) + FG + machine(1300, 900, 1.25)
    b += victor(19, "determined", 450, place(1300, .9, 88), .9, pose="reach")
    S["u_machine"] = svg(b)

    b = sky("#141a22", "#232c38", "z") + rect(0, 950, W, 400, "#2a2e33") + FG
    b += reed(800, place(1300, .95), .95, "worried", pose="hold", prop=lambda h: g(rect(-130, -90, 260, 180, "#f4efe6", 6) + "".join(line(-100, -50 + i * 32, 100, -50 + i * 32, 4, "#8a8a8a") for i in range(4)) + f'<circle cx="50" cy="20" r="32" fill="none" stroke="#d33" stroke-width="8"/>', (h[0][0] + h[1][0]) / 2, (h[0][1] + h[1][1]) / 2 - 40))
    b += victor(19, "angry", 1650, place(1300, .95, 88), .95, flip=True, pose="point")
    S["u_notes"] = svg(b)

    b = sky("#0d0710", "#1e0c18", "aa") + FG + machine(1300, 1000, 1.3, on=True) + spirit_mother(1300, 640, .95) + demon_hand(1660, 720, 1.0, 20)
    b += victor(19, "shock", 380, place(1320, .85, 88), .85, pose="reach")
    S["u_portal"] = svg(b)

    b = sky("#2a0d0a", "#ff7a2e", "ab") + FG + explosion(1200, 640, 1.4) + g(victor(19, "shock", 0, 0, .7, pose="wide"), 1250, 560, 1, -25)
    S["u_boom"] = svg(b)

    b = sky("#e6ecef", "#cfd8dd", "ac") + rect(0, 950, W, 400, "#b8c2c7") + rect(1350, 150, 780, 900, "#7d8a92", 30) + rect(1390, 190, 700, 820, "#c9dfe8", 20) + FG
    b += victor(19, "sad", 750, 560, 1.5, bandage=True, outfit="#dfe7ec")
    b += g(victor(19, "angry", 0, 0, 1.0, scar=True) + f'<path d="M-90,-60 q30,40 0,90 M60,-40 q-20,60 10,110" fill="none" stroke="#a5413a" stroke-width="12"/>' + f'<path d="M-200,-160 L-260,-260 M200,-160 L260,-260" stroke="#a5413a" stroke-width="10"/>', 1740, 480, 1.3, flip=True)
    S["u_mirror"] = svg(b)

    b = sky("#9fb6c9", "#e3e9ee", "ad") + rect(0, 980, W, 370, "#7f8a6a")
    b += g(rect(-700, -700, 1400, 700, "#b8a07a") + "".join(rect(-640 + i * 240, -620, 120, 260, "#3d4a5a", 8) for i in range(6)) + rect(-140, -260, 280, 260, "#4a2a16"), 1500, 980) + FG
    b += victor(19, "angry", 600, place(1300, .95, 88), .95, scar=True, pose="walk", prop=held(lambda x, y: rect(x - 70, y - 20, 140, 110, "#6b4a2f", 8), 0)) + reed(1750, place(1100, .6), .6, "sad", pose="stand")
    S["u_expelled"] = svg(b)

    # ================= Himalayas =================
    b = sky("#5d7391", "#cfd9e4", "ae") + mountains(1150, "#8ea2ba", [(400, 700), (1300, 900), (2100, 760)], snow="#ffffff") + FG
    b += yeti(1850, 760, 1.2) + victor(25, "determined", 800, place(1350, .9, 88), .9, outfit="#7a6a5a", pose="climb") + path("M-20,1180 Q600,1060 1300,1140 Q1900,1200 2420,1100 L2420,1370 L-20,1370 Z", "#eef3f7")
    S["h_climb"] = svg(b)

    b = sky("#8aa0b8", "#dfe6ee", "af") + hills(1050, "#f2f5f8", 30, 1) + temple(1300, 900, 1.0) + FG
    b += g(victor(25, "closed", 0, 0, .8, outfit="#7a6a5a", pose="stand"), 700, 1185, 1, -86) + path("M-20,1230 Q500,1190 1100,1240 Q1800,1270 2420,1210 L2420,1370 L-20,1370 Z", "#f2f5f8")
    S["h_temple"] = svg(b)

    b = sky("#6a2a1a", "#b5551d", "ag") + rect(0, 1150, W, 250, "#7a3a1d") + FG
    b += victor(25, "determined", 1200, place(1300, 1.0, 88), 1.0, scar=True, outfit="#d77a2a", pose="cast", prop=lambda h: "".join(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="90" fill="#ffd36b" opacity=".4"/><circle cx="{x:.0f}" cy="{y:.0f}" r="40" fill="#fff6d8"/>' for x, y in h))
    b += monk(480, place(1300, .9), .9, "smile", pose="cast") + monk(1920, place(1300, .9), .9, "smile", flip=True, pose="point")
    S["h_monks"] = svg(b)

    b = sky("#3a1a12", "#7a3a1d", "ah") + rect(0, 950, W, 400, "#5a2a14") + f'<circle cx="1200" cy="400" r="460" fill="#ffd36b" opacity=".12"/>' + rect(850, 880, 700, 90, "#7a3a1d", 6) + FG
    b += victor(25, "determined", 1200, place(880, .85, 88), .85, scar=True, outfit="#2f6b3f", pose="wide", robe=True)
    b += "".join(g(monk(0, 0, .9, "closed"), x, 900, 1, 0) for x in (250, 650, 1750, 2150))
    S["h_leader"] = svg(b)

    # ================= mask =================
    b = sky("#120806", "#3a160c", "ai") + rect(0, 980, W, 370, "#2a1610") + FG + anvil_forge(900, 1000, 1.3)
    b += hot_mask(1450, 720, 1.1) + line(1280, 1000, 1430, 820, 18, "#3a3f45") + monk(2050, place(1300, .85), .85, "worried", flip=True, pose="hammer", prop=held(hammer_at, 1))
    S["m_forge"] = svg(b)

    b = sky("#120806", "#3a160c", "ai2") + f'<circle cx="1200" cy="560" r="620" fill="#ff7a2e" opacity=".14"/>' + FG
    b += victor(25, "determined", 1200, place(1400, 1.25, 88), 1.25, scar=True, outfit="#2f6b3f", pose="face", robe=True,
                prop=lambda h: hot_mask(0, 20, .95))
    S["m_puton"] = svg(b)

    b = sky("#05070c", "#1a1f26", "aj") + f'<circle cx="1200" cy="520" r="700" fill="#ff7a2e" opacity=".08"/>' + FG
    b += doom(1200, 330, .95, glow=True, full=True)
    S["m_reveal"] = svg(b)

    # ================= Latveria again =================
    b = sky(*DUSK, "ak") + mountains(820, "#3b3656", [(400, 350), (1300, 420), (2100, 380)]) + castle(1900, 820, .7, banner="#8c1f2a") + hills(1000, "#2a3a22", 40, 2) + FG
    b += "".join(robot(250 + i * 230, 1180 - (i % 2) * 40, .7) for i in range(6)) + doom(1650, doom_y(1300, .5), .5, full=True, pose="point")
    S["r_army"] = svg(b)

    b = sky("#d9a56a", "#f2d9a8", "al") + hills(1000, "#7fae5a", 50, 2) + house(300, 1000, 1.1) + house(2150, 1000, 1.1, roof="#2f5a6b") + FG
    b += person(800, place(1300, .85), .85, hair="#5a3a28", cloth="#7a5a3a", expr="determined", pose="fist") + person(1150, place(1310, .8), .8, hair="#20151a", hair_style="long", cloth="#3d6f8f", expr="determined", pose="walk", robe=True)
    b += soldier(1650, place(1300, .85), .85, rifle=False, pose="wide", expr="determined") + g(rifle(((0, 0), (300, 40))), 1500, 1280, 1, 10)
    S["r_join"] = svg(b)

    b = sky("#0a0806", "#1a120c", "am") + path("M0,1350 L700,250 L1700,250 L2400,1350 Z", "#2a2018") + path("M700,250 L1700,250 L1550,900 L850,900 Z", "#1a140f")
    b += "".join(line(700 + i * 40, 250 + i * 54, 1700 - i * 40, 250 + i * 54, 3, "#3a2e22") for i in range(12)) + FG
    b += king(800, place(1300, .9), .9, "shock", pose="run", prop=held(lantern_at, 1)) + doom(1700, doom_y(1250, .55), .55, glow=True, full=True, pose="stand")
    S["r_tunnel"] = svg(b)

    b = sky("#1a1414", "#2e2222", "an") + rect(0, 950, W, 400, "#3a2a2a") + throne(1200, 950, 1.1) + FG
    b += g(path("M-300,0 Q-360,500 -330,700 L330,700 Q360,500 300,0 Z", "#8c1f2a"), 1200, 300) + doom(1200, 420, .62, glow=False)
    S["r_throne"] = svg(b)

    b = sky("#3a3656", "#c9805a", "ao") + mountains(780, "#2e2b45", [(300, 360), (1100, 300), (2000, 380)]) + castle(1200, 700, 1.0, banner="#2f6b3f") + FG
    b += "".join(house(x, 1150 + (i % 2) * 40, .8, roof=("#8a3b2a", "#2f5a6b")[i % 2]) for i, x in enumerate(range(150, 2400, 320)))
    S["r_doomstadt"] = svg(b)

    b = sky("#1a1414", "#2e2222", "ap") + rect(0, 1150, W, 250, "#3a2a2a") + FG
    b += valeria(800, place(1300, .95, 92), .95, "shock", 92, pose="face") + doom(1650, doom_y(1300, .62), .62, full=True, pose="stand")
    S["r_valeria"] = svg(b)

    # ================= the Fantastic Four =================
    b = sky("#05060d", "#111a33", "fa") + stars(220, 21, 1350) + FG + rays(500, -200, 11, 1900) + rocket(1300, 700, 1.0, 35)
    S["f_rocket"] = svg(b)

    b = sky("#1d2a44", "#5a7aa8", "fb") + city(1150, "#22304d", 3) + rect(0, 1150, W, 200, "#2b3640") + FG
    b += hero("stretch", 500, place(1320, .85), .85, pose="wide") + hero("invisible", 950, place(1320, .85, 90), .85, pose="stand")
    b += hero("flame", 1450, place(1320, .85), .85, pose="raise") + hero("rock", 1950, place(1320, .85, 100), .85, pose="fist")
    S["f_four"] = svg(b)

    b = sky("#1d2a44", "#3a4a6a", "fc") + city(1150, "#1a2233", 4) + FG
    b += doom(800, doom_y(1300, .62), .62, full=True, pose="point") + bubble(1650, 760, 330) + sue(1650, place(1000, .7), .7, "shock", pose="face")
    S["f_capture"] = svg(b)

    b = sky("#e9a66a", "#f6d9a8", "fd") + rect(0, 950, W, 400, "#3d7fa6") + "".join(path(f"M{x},{960} q60,-30 120,0", "none") for x in range(0, W, 240)) + FG
    b += ship(1500, 980, 1.0) + chest(600, 1180, .9) + hero("stretch", 380, place(1250, .6), .6, pose="hold") + hero("rock", 830, place(1260, .6, 100), .6, pose="carry")
    S["f_pirate"] = svg(b)

    b = sky("#1d2a44", "#3a4a6a", "fe") + city(1150, "#1a2233", 5) + rect(0, 1150, W, 200, "#2b3640") + FG
    b += doom(700, doom_y(1300, .58), .58, full=True, pose="wide") + "".join(f'<path d="M{620 + i * 60},{520} q20,-60 0,-120" stroke="#8a8f96" stroke-width="16" fill="none" opacity=".7" stroke-linecap="round"/>' for i in range(3))
    b += hero("flame", 1450, place(1320, .7), .7, pose="point") + hero("rock", 1800, place(1320, .7, 100), .7, pose="fist") + hero("invisible", 2150, place(1320, .7, 90), .7, pose="cast")
    S["f_beaten"] = svg(b)

    b = sky("#0b0d14", "#1d2233", "ff") + moon(1900, 260, 110) + city(1250, "#141a24", 6, lit=False) + FG
    b += newspaper(700, 620, 1.05, -7) + newspaper(1250, 760, .9, 5, "WHO IS DOCTOR DOOM?")
    S["f_villain"] = svg(b)

    # ================= his mother =================
    b = hellscape(1) + FG + mephisto(1750, 420, .9)
    b += doom(700, doom_y(1300, .58), .58, full=True, pose="cast", magic="#7dff9e")
    S["mo_hell"] = svg(b)

    b = hellscape(2) + FG + mephisto(1900, 380, .7) + doom(900, doom_y(1400, .7), .7, full=True, pose="stand") + path("M-20,1180 Q600,1120 1300,1180 Q1900,1230 2420,1160 L2420,1370 L-20,1370 Z", "#3a0e0a")
    S["mo_lose"] = svg(b)

    b = sky("#140a24", "#3a1a5a", "mc") + sparkle_field(31, 90, "#ffd36b") + rect(0, 1180, W, 200, "#24163a") + FG
    b += doom(800, doom_y(1310, .6), .6, full=True, pose="stand") + sorcerer(1600, place(1310, .95), .95, "determined", pose="cast")
    S["mo_strange"] = svg(b)

    b = hellscape(3) + FG + chains(1200, 520, 900, 500) + spirit_mother(1200, 640, .95) + chains(1200, 860, 700, 300)
    b += doom(400, doom_y(1300, .5), .5, full=True, pose="reach")
    S["mo_find"] = svg(b)

    b = hellscape(4) + FG + spirit_mother(1600, 600, .8) + doom(650, doom_y(1300, .55), .55, full=True, pose="point")
    b += sorcerer(1080, place(1300, .75), .75, "shock", pose="stand")
    S["mo_offer"] = svg(b)

    b = hellscape(5) + f'<circle cx="1200" cy="560" r="560" fill="#fff6d8" opacity=".14"/>' + FG + g(spirit_mother(0, 0, 1.0), 1200, 620, 1.1)
    b += f'<path d="M1110,540 L1170,520 M1290,540 L1230,520" stroke="{INK}" stroke-width="12" stroke-linecap="round"/>'
    S["mo_disgust"] = svg(b)

    b = hellscape(6) + light_beam(1200, 0, 520) + FG + spirit_mother(1200, 420, .85) + sparkle_field(32, 60, "#fff6d8")
    S["mo_free"] = svg(b)

    b = hellscape(7) + FG + doom(1200, doom_y(1320, .7), .7, full=True, pose="stand")
    S["mo_worth"] = svg(b)

    # ================= god =================
    b = sky("#04050c", "#0d1228", "ga") + stars(200, 41, 1350) + FG + worlds(5, True)
    S["g_dying"] = svg(b)

    b = sky("#04050c", "#0d1228", "gb") + stars(200, 42, 1350) + f'<circle cx="1200" cy="560" r="700" fill="#ffd36b" opacity=".16"/>' + FG
    b += rays(1200, 300, 14, 1500, "#ffd36b", 4) + doom(1200, doom_y(1320, .75), .75, full=True, pose="raise", magic="#ffd36b")
    S["g_steal"] = svg(b)

    b = sky("#05060d", "#151a33", "gc") + stars(160, 43, 1350) + FG + planet(1200, 1500, 900) + doom(1200, doom_y(620, .42), .42, full=True, pose="wide", magic="#ffd36b")
    b += f'<circle cx="1200" cy="170" r="130" fill="none" stroke="#ffd36b" stroke-width="16" opacity=".8"/>'
    S["g_battleworld"] = svg(b)

    b = sky("#3a2a4f", "#c9805a", "gd") + castle(1200, 980, .8, banner="#2f6b3f") + rect(0, 1150, W, 200, "#3a3a2a") + FG
    b += doom(700, doom_y(1320, .58), .58, full=True, pose="stand") + sue(1250, place(1320, .82), .82, "smile", pose="stand", suit=False)
    b += kid(1650, place(1320, .55, 70), .55, False, "smile", pose="walk") + kid(1950, place(1320, .5, 70), .5, True, "smile", pose="wide")
    S["g_family"] = svg(b)

    b = sky("#9fb6c9", "#e3e9ee", "ge") + city(1150, "#7d8a92", 8, lit=False) + FG + statue(1200, 1080, .9)
    b += "".join(person(200 + i * 320, place(1340, .55), .55, hair=("#2a201b", "#c9a24a", "#6b4a2e")[i % 3], cloth=("#8c6d9e", "#5f7a5a", "#a3242a", "#3d6f8f")[i % 4], expr="smile", pose="walk", flip=i % 2 == 1) for i in range(8) if i not in (3, 4))
    S["g_forget"] = svg(b)

    b = sky("#05060d", "#151a33", "gf") + stars(120, 44, 1350) + planet(1200, 1500, 900, 7) + FG
    b += f'<circle cx="1200" cy="500" r="380" fill="#fff6d8" opacity=".2"/>' + reed(1200, place(1100, .8), .8, "determined", suit=True, grey=True, pose="wide")
    S["g_reed"] = svg(b)

    b = sky("#05060d", "#151a33", "gg") + stars(120, 45, 1350) + FG + rays(1200, 600, 9, 400, "#fff6d8", 6)
    b += doom(600, doom_y(1300, .65), .65, full=True, pose="cast", magic="#ffd36b") + reed(1800, place(1300, .9), .9, "determined", suit=True, grey=True, flip=True, pose="cast")
    S["g_question"] = svg(b)

    b = sky("#05060d", "#151a33", "gh") + stars(80, 46, 1350) + FG + doom(1200, doom_y(1450, .95), .95, full=True)
    b += f'<rect x="0" y="0" width="{W}" height="{H}" fill="#05060d" opacity=".25"/>'
    S["g_admit"] = svg(b)

    b = sky("#0a0d1a", "#1d2550", "gi") + f'<circle cx="1200" cy="520" r="520" fill="#fff6d8" opacity=".16"/>' + FG
    b += doom(1200, 600, 1.15, face="closed") + g(ell(0, 0, 70, 70, "#fff6d8") + '<circle r="160" fill="#fff6d8" opacity=".35"/>', 1650, 560)
    S["g_heal"] = svg(b)

    # ================= emperor =================
    b = sky("#140a24", "#3a1a5a", "ea") + sparkle_field(51, 90, "#ffd36b") + rect(0, 1180, W, 200, "#24163a") + FG
    b += sorcerer(700, place(1310, .9), .9, "worried", pose="reach") + doom(1650, doom_y(1310, .62), .62, full=True, pose="raise", magic="#ffd36b")
    S["em_title"] = svg(b)

    b = sky("#05060d", "#151a33", "eb") + stars(160, 52, 1350) + FG + globe(1200, 560, 420, True)
    b += "".join(leader(x, place(1380, .9), .9, i, "worried") for i, x in enumerate((260, 640, 1760, 2140)))
    S["em_world"] = svg(b)

    b = sky("#7a8aa8", "#c9d6e0", "ec") + city(1050, "#5b6670", 9, lit=False) + FG
    b += "".join(rect(250 + i * 720, 140, 480, 300, "#2f6b3f", 4) + f'<text x="{490 + i * 720}" y="340" text-anchor="middle" font-family="Arial Black, sans-serif" font-size="120" fill="#f4e9d3">{w}</text>' for i, w in enumerate(("NO", "MORE", "WAR")))
    b += podium(1200, 980, 1.0) + doom(1200, doom_y(1000, .45), .45, full=True, pose="wide")
    b += "".join(g(person(0, 0, .5, hair=("#2a201b", "#c9a24a", "#6b4a2e")[i % 3], cloth=("#8c6d9e", "#5f7a5a", "#a3242a")[i % 3], expr="neutral"), 100 + i * 240, 1200 + (i % 2) * 40) for i in range(10))
    S["em_promise"] = svg(b)

    b = sky("#2a1a12", "#6a3a1d", "ed") + rubble(1200) + FG
    b += doom(1200, doom_y(1250, .6), .6, full=True, pose="raise", magic="#7dff9e")
    b += hero("flame", 300, place(1350, .5), .5, pose="cast", flip=False) + hero("rock", 2100, place(1350, .5, 100), .5, pose="fist", flip=True)
    b += reed(560, place(1350, .48), .48, "worried", suit=True, grey=True, pose="wide") + sue(1850, place(1350, .48), .48, "shock", pose="cast")
    S["em_heroes"] = svg(b)

    b = sky("#0a1a10", "#2f6b3f", "ee") + FG + explosion(1200, 640, 1.3).replace("#ff7a2e", "#7dff9e").replace("#ffe27a", "#d9ffe4")
    S["em_spell"] = svg(b)

    b = sky("#1a2233", "#3b4a63", "ef") + f'<circle cx="1300" cy="820" r="420" fill="#fff6d8" opacity=".18"/>' + rect(0, 1150, W, 200, "#2b3640") + FG
    b += g(kid(0, 0, .6, True, "closed", pose="stand", hair="#e6c45a"), 1450, 1080, 1, -84) + doom(800, doom_y(1320, .58), .58, full=True, pose="reach")
    S["em_valeria"] = svg(b)

    b = sky("#020308", "#0a0d1a", "eg") + stars(240, 53, 1350) + FG + tribunal(1450, 420, .95) + doom(600, doom_y(1300, .45), .45, full=True, pose="wide")
    S["em_deal"] = svg(b)

    b = sky("#1d2233", "#3a4a6a", "eh") + rect(0, 1150, W, 200, "#2b3640") + FG
    b += doom(800, doom_y(1320, .62), .62, full=True, pose="stand") + sparkle_field(54, 40, "#fff6d8") + reed(1600, place(1320, .9), .9, "sad", suit=True, grey=True, flip=True, pose="reach")
    S["em_reed"] = svg(b)

    b = sky("#1d2233", "#3a4a6a", "ei") + FG + doom(1200, 620, 1.2, glow=True) + sparkle_field(55, 120, "#fff6d8")
    b += f'<rect x="0" y="0" width="{W}" height="{H}" fill="#3a4a6a" opacity=".35"/>'
    S["em_fade"] = svg(b)

    b = sky("#1d2233", "#3a4a6a", "ej") + rect(0, 1000, W, 400, "#2b3640") + light_beam(1200, 0, 380) + FG + mask_alone(1200, 980, 1.6)
    S["em_mask"] = svg(b)

    # ================= ending =================
    b = sky("#2a2236", "#d07a4f", "aq") + castle(500, 1150, .9, banner="#2f6b3f") + hills(1150, "#2a3a22", 20, 1) + FG
    b += doom(1450, 700, .55) + rect(950, 1000, 1000, 400, "#5b5f6b", 6) + "".join(rect(980 + i * 120, 940, 70, 80, "#5b5f6b", 6) for i in range(8))
    S["e_balcony"] = svg(b)

    b = sky("#e9dcc0", "#f2e9d6", "ar") + rect(1195, 0, 10, H, INK) + f'<rect x="1200" y="0" width="1200" height="{H}" fill="#101418"/>' + FG
    b += victor(19, "worried", 600, 640, 1.7) + doom(1800, 620, .8, glow=True)
    S["e_question"] = svg(b)
    # ================= v5: new beats =================
    def gear(x, y, rr, col="#c9a24a", n=10):
        t = "".join(f'<rect x="{-rr * .14:.0f}" y="{-rr * 1.22:.0f}" width="{rr * .28:.0f}" height="{rr * .34:.0f}" fill="{col}" stroke="{INK}" stroke-width="5" transform="rotate({i * 360 / n:.0f})"/>' for i in range(n))
        return g(t + f'<circle r="{rr}" fill="{col}" stroke="{INK}" stroke-width="6"/><circle r="{rr * .35:.0f}" fill="#3a2516" stroke="{INK}" stroke-width="5"/>', x, y)

    b = sky("#2a1a10", "#5a3a22", "v1") + rect(0, 0, W, H, "#5a3a22") + rect(0, 1000, W, 400, "#3a2516") + lantern(1900, 360, 1.2)
    b += "".join(line(0, 120 + i * 140, W, 120 + i * 140, 6, "#4a2e1d") for i in range(7)) + f'<circle cx="1900" cy="420" r="420" fill="#ffb347" opacity=".12"/>' + FG
    b += rect(500, 1060, 1400, 60, "#7a4a2a", 8) + gear(760, 1010, 60) + gear(870, 1030, 36, "#9aa3a8") + gear(1620, 1005, 52, "#9aa3a8")
    b += "".join(line(1000 + i * 40, 1050, 1060 + i * 40, 1000, 10, "#6f777c") for i in range(3))
    b += victor(4, "determined", 1200, place(1290, .9, 88), .9, pose="hold", prop=lambda h: gear((h[0][0] + h[1][0]) / 2, (h[0][1] + h[1][1]) / 2 - 10, 44))
    S["l_tinker"] = svg(b)

    b = sky("#0b1124", "#26305a", "v2") + stars(200, 61) + moon(400, 260, 80) + mountains(900, "#1a2240", [(600, 300), (1500, 380), (2200, 320)]) + hills(1100, "#1d2b22", 40, 2) + FG
    b += f'<circle cx="1200" cy="1180" r="300" fill="#ffb347" opacity=".18"/>' + g(path("M-60,0 Q-20,-140 0,-200 Q30,-120 60,0 Z", "#ff9a2e") + path("M-30,0 Q0,-90 30,0 Z", "#ffe27a"), 1200, 1260)
    b += victor(16, "smile", 860, place(1310, .9), .9, pose="stand") + valeria(1540, place(1310, .9, 86), .9, "smile", 86, flip=True, pose="stand")
    S["t_love"] = svg(b)

    b = sky("#0c1310", "#1d2a22", "v3") + rect(0, 1080, W, 300, "#18201b") + "".join(f'<rect x="{x}" y="0" width="60" height="1080" fill="#142019"/>' for x in (300, 1000, 1700))
    b += "".join(g(doom(0, 0, .3, glow=True, full=True), x, 380 + (i % 2) * 18) for i, x in enumerate(range(150, 2400, 270))) + FG
    b += doom(520, doom_y(1330, .5), .5, glow=True, full=True, pose="stand") + doom(1200, doom_y(1330, .55), .55, glow=True, full=True, pose="wide") + doom(1880, doom_y(1330, .5), .5, glow=True, full=True, pose="stand", flip=True)
    S["r_doombots"] = svg(b)

    b = sky("#8fc3e8", "#f2e6cc", "v4") + mountains(760, "#8aa3bf", [(400, 300), (1300, 420), (2100, 340)], snow="#ffffff") + castle(1200, 760, .6, banner="#2f6b3f")
    b += "".join(house(x, 1000 + (i % 2) * 30, .9, roof=("#8a3b2a", "#2f5a6b", "#a0642a")[i % 3]) for i, x in enumerate(range(100, 2400, 380)))
    b += rect(0, 1080, W, 300, "#b09a72") + FG
    b += rect(1500, 1080, 520, 120, "#7a4a2a", 10) + "".join(ell(1560 + i * 90, 1070, 34, 28, c) for i, c in enumerate(("#e7c04a", "#c8102e", "#7fae5a", "#e7837a", "#ffb347")))
    b += person(600, place(1320, .85), .85, hair="#5a3a28", cloth="#7a5a3a", expr="smile", pose="carry") + person(1150, place(1330, .8), .8, hair="#20151a", hair_style="long", cloth="#3d6f8f", expr="smile", pose="wide", robe=True)
    b += person(1760, place(1320, .85), .85, hair="#2a2a2a", cloth="#8c6d9e", expr="smile", flip=True, pose="reach", beard="#2a2a2a") + kid(2150, place(1330, .55, 70), .55, True, "smile", pose="wide")
    S["r_utopia"] = svg(b)

    b = sky("#5a5f6b", "#a3a8b0", "v5") + castle(1200, 700, .8, banner="#2f6b3f") + rect(0, 1050, W, 350, "#7d7a72") + statue(1200, 1060, 1.0) + FG
    b += robot(2150, 1200, .75)
    b += person(500, place(1330, .85), .85, hair="#5a3a28", cloth="#7a5a3a", expr="worried", pose="stand") + person(820, place(1340, .8), .8, hair="#20151a", hair_style="long", cloth="#8c6d9e", expr="worried", flip=True, pose="face", robe=True)
    S["r_statue"] = svg(b)

    def bed(x, y, w=1000):
        return rect(x - w / 2, y, w, 200, "#e8eef4", 16) + rect(x - w / 2, y + 180, w, 40, "#9aa3a8", 8) + rect(x - w / 2 - 40, y - 140, 60, 380, "#9aa3a8", 10)
    b = sky("#1a2233", "#2b3a52", "v6") + rect(0, 0, W, H, "#2b3a52") + rect(1700, 160, 500, 600, "#0d1420", 20) + stars(20, 62, 700)
    b += rect(250, 260, 360, 240, "#0d1420", 14) + f'<path d="M280,400 L360,400 L380,330 L410,460 L440,380 L470,400 L580,400" fill="none" stroke="#7dff9e" stroke-width="8"/>' + FG
    b += bed(1200, 960) + ell(820, 930, 120, 60, "#f4efe6") + person(820, 800, .8, hair="#e6c45a", hair_style="long", cloth="#e8eef4", expr="sleep")
    b += reed(1750, place(1330, .9), .9, "worried", flip=True, pose="face") + hero("flame", 300, place(1330, .8), .8, pose="stand", expr="worried")
    S["mo_baby"] = svg(b)

    b = sky("#0a1a10", "#1d2a33", "v7") + rect(0, 0, W, H, "#1d2a33") + f'<circle cx="1000" cy="800" r="600" fill="#7dff9e" opacity=".12"/>' + FG
    b += bed(1000, 980) + ell(640, 950, 120, 60, "#f4efe6") + person(640, 820, .8, hair="#e6c45a", hair_style="long", cloth="#e8eef4", expr="sleep")
    b += doom(1700, doom_y(1340, .62), .62, glow=True, full=True, pose="cast", magic="#7dff9e", flip=True) + sparkle_field(63, 50, "#b6ffc8")
    S["mo_save"] = svg(b)

    def baby(x, y, s=1):
        return g(ell(0, 40, 120, 90, "#e8eef4") + f'<path d="M-110,40 Q0,150 110,40" fill="none" stroke="#c7d3e6" stroke-width="10"/>'
                 + f'<circle cx="0" cy="-20" r="62" fill="{SKIN}" stroke="{INK}" stroke-width="6"/>'
                 + f'<path d="M-30,-18 q12,10 24,0 M8,-18 q12,10 24,0" fill="none" stroke="{INK}" stroke-width="5" stroke-linecap="round"/>'
                 + f'<path d="M-10,12 q10,7 20,0" fill="none" stroke="{INK}" stroke-width="4" stroke-linecap="round"/>'
                 + ell(-30, 0, 12, 7, "#e7837a", 'opacity=".55"') + ell(30, 0, 12, 7, "#e7837a", 'opacity=".55"')
                 + f'<path d="M-20,-78 q20,-22 40,-4" fill="none" stroke="#c9a24a" stroke-width="8" stroke-linecap="round"/>', x, y, s)
    b = sky("#1a2233", "#3b4a63", "v8") + f'<circle cx="1200" cy="640" r="520" fill="#fff6d8" opacity=".14"/>' + rect(0, 1150, W, 200, "#2b3640") + FG
    b += doom(1200, doom_y(1330, .78), .78, glow=True, full=True, pose="carry", prop=lambda h: baby((h[0][0] + h[1][0]) / 2, (h[0][1] + h[1][1]) / 2 - 60, 1.15)) + sparkle_field(64, 40, "#fff6d8")
    S["mo_name"] = svg(b)

    def ironman(svgtxt):
        for a, b_ in (("#2f6b3f", "#a8232a"), ("#204a2c", "#6e141a"), ("#163520", "#4a0d12"), ("#7fbf8f", "#e0606a"), ("#9aa3a8", "#d4a63a"), ("#6f777c", "#9a7424"), ("#4a5156", "#7a5a1a")):
            svgtxt = svgtxt.replace(a, b_)
        return svgtxt
    b = sky("#3a2a4f", "#d07a4f", "v9") + city(1150, "#4a3a4a", 21, lit=True) + rect(0, 1150, W, 200, "#3a3036") + FG
    b += f'<circle cx="1200" cy="700" r="460" fill="#ffd36b" opacity=".12"/>' + ironman(doom(1200, doom_y(1330, .72), .72, full=True, hood=False, face="determined", pose="fist"))
    S["em_ironman"] = svg(b)

    b = sky("#9fb6c9", "#e3e9ee", "va") + city(1150, "#7d8a92", 22, lit=False) + rect(0, 1150, W, 200, "#6d7378") + FG
    b += ironman(doom(1900, doom_y(1330, .55), .55, full=True, hood=False, face="worried", pose="reach", flip=True))
    b += hero("rock", 420, place(1330, .78), .78, pose="stand", expr="angry") + sue(800, place(1330, .82), .82, "angry", pose="stand") + reed(1150, place(1330, .85), .85, "determined", suit=True, grey=True, pose="stand")
    S["em_distrust"] = svg(b)
    return S


if __name__ == "__main__":
    out = Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)
    S = make()
    import json
    nfig = 0
    for k, v in S.items():
        (out / f"{k}.svg").write_text(v)
        fg = v.split(FG, 1)[1] if FG in v else ""
        figs = [f for f in getattr(v, "figs", []) if f'id="{f["pid"]}-pos"' in fg]   # only figures in the animated layer
        (out / f"{k}.json").write_text(json.dumps(figs))
        nfig += len(figs)
    print(len(S), "drawings,", nfig, "rigged figures")
