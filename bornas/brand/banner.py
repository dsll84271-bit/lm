"""Lore From Zero: YouTube channel banner (2560x1440).

One original character, drawn with the film's art kit, grows up left to right across the
strip every device shows (1546x423 centred): age 0, 8, 16, 30, then the villain they became.
Desktop adds the birth star and the gravestone; TV adds the sky and the silhouettes.

    python bornas/brand/banner.py         # writes banner.svg and banner.html next to this file
    node bornas/brand/render.js           # renders banner.png (and the crop previews)
"""
import os
import random
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "doom", "art"))
import kit  # noqa: E402
from kit import INK, LW, ell, flat, g, path, person, rect, shade  # noqa: E402

W, H = 2560, 1440
BAND = (508, 931)            # the strip every device shows (y)
SAFE = (507, 2053)           # the mobile-safe width (x)
RED, CREAM, DARK = "#c8102e", "#f4e9d3", "#0d0b0a"
SKIN = "#d9a07a"
HAIR = "#232845"             # blue-black: the character's own look
GROUND = 868                 # feet stand on the timeline


def r_s(height):
    """Head radius*scale for a person() figure of this total height (head top to shoe)."""
    return height / 7.75


def at(x, height, **kw):
    """A person() whose shoes touch GROUND."""
    r = kw.pop("age_r", 90)
    s = r_s(height) / r
    y = GROUND - 6.55 * r * s
    return person(x, y, s, age_r=r, **kw), x, y, s, r


def scarf(r, flow=1.0):
    """The red scarf the character keeps all their life (figure coords, drawn in front)."""
    tail = (f"M{-r * .35},{r * 1.0} Q{-r * 1.2},{r * 1.25} {-r * 2.2 * flow},{r * .95} "
            f"L{-r * 2.35 * flow},{r * 1.35} Q{-r * 1.3},{r * 1.7} {-r * .25},{r * 1.35} Z")
    wrap = path(f"M{-r * .62},{r * .78} Q0,{r * 1.05} {r * .62},{r * .78} L{r * .62},{r * 1.18} Q0,{r * 1.45} {-r * .62},{r * 1.18} Z", RED)
    return path(tail, RED) + flat(f"M{-r * .4},{r * 1.18} Q{-r * 1.3},{r * 1.5} {-r * 2.2 * flow},{r * 1.2} L{-r * 2.3 * flow},{r * 1.32} Q{-r * 1.3},{r * 1.62} {-r * .3},{r * 1.32} Z", shade(RED, .65), .9) + wrap


def baby(x, height):
    """Swaddled in the same red, with a tuft of the same hair."""
    s = height / 260
    b = path("M-95,30 Q-120,230 0,245 Q120,230 95,30 Q0,0 -95,30 Z", CREAM)
    b += flat("M20,40 Q100,120 40,240 Q90,140 20,40 Z", shade(CREAM, .85), .9)
    b += path("M-100,95 Q0,135 100,85 L104,125 Q0,175 -104,135 Z", RED)
    b += f'<circle cx="0" cy="-20" r="72" fill="{SKIN}" stroke="{INK}" stroke-width="{LW}"/>'
    b += f'<path d="M-34,-18 q13,11 26,0 M10,-18 q13,11 26,0" fill="none" stroke="{INK}" stroke-width="6" stroke-linecap="round"/>'
    b += f'<path d="M-12,16 q12,9 24,0" fill="none" stroke="{INK}" stroke-width="5" stroke-linecap="round"/>'
    b += ell(-38, 6, 13, 8, "#e7837a", 'opacity=".6"') + ell(38, 6, 13, 8, "#e7837a", 'opacity=".6"')
    b += path("M-24,-88 q22,-34 52,-8 q-18,-6 -24,10 q-10,-14 -28,-2 Z", HAIR)
    return g(b, x, GROUND - 245 * s, s)


def villain_extras(r, hands):
    """Mask, horns, glowing eyes and the cape (figure coords). Original design, no franchise look."""
    cape = (f'<path d="M{-r * 1.1},{r * 1.0} Q{-r * 2.6},{r * 3.6} {-r * 2.3},{r * 6.5} L{r * 2.3},{r * 6.5} '
            f'Q{r * 2.6},{r * 3.6} {r * 1.1},{r * 1.0} Z" fill="#5a0f1a" stroke="{INK}" stroke-width="{LW}" stroke-linejoin="round"/>')
    mask = path(f"M{-r * .95},{-r * .55} Q{-r * 1.0},{r * .55} {-r * .35},{r * .9} L0,{r * 1.02} L{r * .35},{r * .9} "
                f"Q{r * 1.0},{r * .55} {r * .95},{-r * .55} Q0,{-r * .95} {-r * .95},{-r * .55} Z", "#ece6da")
    mask += flat(f"M{r * .25},{-r * .78} Q{r * .95},{-r * .5} {r * .9},{r * .3} Q{r * .55},{r * .75} {r * .3},{r * .88} Q{r * .7},{r * .2} {r * .25},{-r * .78} Z", "#bfb6a6", .7)
    mask += f'<path d="M{-r * .08},{-r * .85} L{r * .06},{-r * .35} L{-r * .1},{r * .1} L{r * .05},{r * .5}" fill="none" stroke="{RED}" stroke-width="{LW * 1.1}" stroke-linejoin="round"/>'
    for sx in (-1, 1):
        mask += path(f"M{sx * r * .62},{-r * .62} Q{sx * r * 1.2},{-r * 1.3} {sx * r * 1.0},{-r * 2.0} Q{sx * r * .85},{-r * 1.25} {sx * r * .3},{-r * .82} Z", "#d4a63a")
        mask += path(f"M{sx * r * .62},{-r * .02} L{sx * r * .2},{r * .05} L{sx * r * .25},{-r * .22} Z", "#1b1410")
        mask += f'<ellipse cx="{sx * r * .38}" cy="{-r * .04}" rx="{r * .12}" ry="{r * .07}" fill="#ffcf4a"/>'
    glow = "".join(f'<circle cx="{hx:.1f}" cy="{hy:.1f}" r="{r * rr:.1f}" fill="{c}" opacity="{op}"/>'
                   for hx, hy in hands for rr, c, op in ((.9, RED, .25), (.55, "#ff4a3a", .55), (.25, "#ffd9a0", .95)))
    return cape, mask, glow


def figures():
    out = ""
    # age 0
    out += baby(600, 112)
    # age 8: hoodie, a stick for a sword
    f, *_ = at(752, 200, skin=SKIN, hair=HAIR, cloth="#3d6fa8", expr="smile", pose="point", pants="#2c3a52")
    out += f
    # age 16: the scarf appears
    f, x, y, s, r = at(915, 278, skin=SKIN, hair=HAIR, cloth="#2f4f6f", expr="determined", pose="walk", pants="#232a36")
    out += f + g(scarf(r, .8), x, y, s)
    # age 30: the hero
    f, x, y, s, r = at(1700, 340, skin=SKIN, hair=HAIR, cloth="#1f2f4a", expr="determined", pose="fist", pants="#161d2b")
    out += f + g(scarf(r, 1.1), x, y, s)
    # ???: the villain they became (white hair, horned mask, cape)
    hands = []
    r = 90
    s = r_s(356) / r
    y = GROUND - 6.55 * r * s
    fig = person(1905, y, s, age_r=r, skin=SKIN, hair="#e8e4dc", hair_style="long", cloth="#2a1f2e", expr="angry",
                 pose="wide", pants="#1c1520", prop=lambda h: hands.extend(h) or "")
    cape, mask, glow = villain_extras(r, hands)
    out += g(cape, 1905, y, s) + fig + g(mask, 1905, y, s) + g(glow, 1905, y, s)
    kit.reset_figs()
    return out.replace("@@f", "lfz")


def burst(cx, cy, n=28, r0=60, r1=1500):
    rays = ""
    import math
    for i in range(n):
        a0 = 2 * math.pi * i / n
        a1 = a0 + math.pi / n * .9
        rays += (f"M{cx + r0 * math.cos(a0):.0f},{cy + r0 * math.sin(a0):.0f} L{cx + r1 * math.cos(a0):.0f},{cy + r1 * math.sin(a0):.0f} "
                 f"L{cx + r1 * math.cos(a1):.0f},{cy + r1 * math.sin(a1):.0f} Z ")
    return f'<path d="{rays}" fill="url(#rayfade)"/>'


def timeline():
    y = GROUND + 6
    t = f'<rect x="0" y="{y}" width="{W}" height="10" fill="#2a2320"/>'
    t += f'<rect x="300" y="{y}" width="1950" height="10" fill="{RED}"/>'
    for i, x in enumerate(range(300, 2260, 49)):
        big = i % 5 == 0
        t += f'<rect x="{x - 2}" y="{y + 10}" width="4" height="{18 if big else 9}" fill="#6b5a4a"/>'
    for x, label in ((600, "AGE 0"), (752, "AGE 8"), (915, "AGE 16"), (1700, "AGE 30"), (1905, "AGE ???")):
        w = len(label) * 15 + 26
        t += rect(x - w / 2, y + 16, w, 38, RED, 6, 'stroke="#1b1410" stroke-width="4"')
        t += f'<text x="{x}" y="{y + 44}" text-anchor="middle" font-family="Typewriter" font-size="26" fill="#fff">{label}</text>'
    return t


def birth_star(x, y):
    import math
    pts = " ".join(f"{x + (70 if i % 2 == 0 else 28) * math.cos(math.pi / 2 + i * math.pi / 5):.0f},{y - (70 if i % 2 == 0 else 28) * math.sin(math.pi / 2 + i * math.pi / 5):.0f}" for i in range(10))
    s = f'<circle cx="{x}" cy="{y}" r="150" fill="#ffd98a" opacity=".10"/><circle cx="{x}" cy="{y}" r="95" fill="#ffd98a" opacity=".14"/>'
    s += f'<polygon points="{pts}" fill="#ffd98a" stroke="{INK}" stroke-width="{LW}" stroke-linejoin="round"/>'
    s += f'<text x="{x}" y="{y + 150}" text-anchor="middle" font-family="Marker" font-size="54" fill="{CREAM}">born.</text>'
    return s


def grave(x):
    b = path("M-95,0 L-95,-160 Q-95,-250 0,-250 Q95,-250 95,-160 L95,0 Z", "#6b6f78")
    b += flat("M30,-245 Q95,-235 95,-160 L95,0 L55,0 L55,-160 Q55,-225 30,-245 Z", "#4d5058", .9)
    b += f'<text x="0" y="-150" text-anchor="middle" font-family="Typewriter" font-size="34" fill="#2a2320">THE</text>'
    b += f'<text x="0" y="-105" text-anchor="middle" font-family="Typewriter" font-size="34" fill="#2a2320">END?</text>'
    b += path("M-150,0 Q0,-30 150,0 Z", "#2f3d2a")
    return g(b, x, GROUND + 4)


def silhouettes():
    """TV-only: faint shapes for every kind of fiction (castle, city, mech, dragon, planet). Original, generic."""
    c = "#1c1820"
    s = ""
    # castle, far left
    s += path("M60,500 L60,330 L100,330 L100,300 L130,300 L130,330 L170,330 L170,260 L200,210 L230,260 L230,330 L300,330 L300,300 L330,300 L330,330 L360,330 L360,500 Z", c, 'stroke="none"')
    # planet with ring, upper right
    s += f'<circle cx="2300" cy="190" r="95" fill="#241d2b"/><ellipse cx="2300" cy="200" rx="170" ry="34" fill="none" stroke="#2e2535" stroke-width="12" transform="rotate(-14 2300 200)"/>'
    # city skyline, right
    xs = [(2080, 360), (2140, 300), (2200, 400), (2270, 330), (2330, 420), (2400, 280), (2470, 380), (2520, 320)]
    for x, h in xs:
        s += f'<rect x="{x}" y="{500 - h + 200}" width="58" height="{h}" fill="{c}"/>'
    # dragon, flying top left
    s += path("M520,190 Q600,120 700,160 Q760,90 840,70 Q800,140 820,170 Q900,150 960,190 Q880,200 830,215 Q760,250 690,230 Q620,240 560,215 Q520,215 500,200 Q480,190 520,190 Z", "#211b26", 'stroke="none"')
    # mech, bottom left (below the strip, TV only)
    s += path("M180,1440 L180,1180 L140,1150 L150,1060 L230,1020 L250,960 L320,960 L340,1020 L420,1060 L430,1150 L390,1180 L390,1440 Z", c, 'stroke="none"')
    s += '<rect x="262" y="985" width="46" height="12" fill="#c8102e" opacity=".55"/>'
    # spaceship, bottom right
    s += path("M2080,1180 L2420,1120 L2470,1150 L2420,1180 L2080,1200 Z", c, 'stroke="none"')
    return s


def title():
    cx = 1300
    t = ""
    t += f'<text x="{cx + 8}" y="{665 + 8}" text-anchor="middle" class="t1" fill="{INK}">LORE FROM</text>'
    t += f'<text x="{cx}" y="665" text-anchor="middle" class="t1" fill="{CREAM}">LORE FROM</text>'
    t += f'<text x="{cx + 10}" y="{830 + 10}" text-anchor="middle" class="t2" fill="{INK}">ZERO</text>'
    t += f'<text x="{cx}" y="830" text-anchor="middle" class="t2" fill="{RED}" stroke="{CREAM}" stroke-width="7" paint-order="stroke">ZERO</text>'
    return t


def build():
    rnd = random.Random(7)
    stars = "".join(f'<circle cx="{rnd.uniform(0, W):.0f}" cy="{rnd.uniform(0, 480):.0f}" r="{rnd.choice((2, 2, 3, 4))}" fill="#fff6d8" opacity="{rnd.uniform(.25, .8):.2f}"/>' for _ in range(160))
    dots = '<circle cx="9" cy="9" r="3.2" fill="#000" opacity=".35"/>'
    defs = (f'<defs>'
            f'<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c0b14"/><stop offset=".45" stop-color="#1a1018"/><stop offset=".62" stop-color="#2a0f14"/><stop offset="1" stop-color="#0d0b0a"/></linearGradient>'
            f'<radialGradient id="rayfade" cx="1300" cy="720" r="1300" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="{RED}" stop-opacity=".55"/><stop offset=".45" stop-color="{RED}" stop-opacity=".16"/><stop offset="1" stop-color="{RED}" stop-opacity="0"/></radialGradient>'
            f'<radialGradient id="vig" cx="50%" cy="50%" r="75%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient>'
            f'<pattern id="halftone" width="18" height="18" patternUnits="userSpaceOnUse">{dots}</pattern>'
            f'</defs>')
    body = defs + f'<rect width="{W}" height="{H}" fill="url(#bg)"/>' + stars + silhouettes()
    body += burst(1300, 720)
    body += f'<rect width="{W}" height="{H}" fill="url(#halftone)"/>'
    body += f'<rect x="0" y="{GROUND + 6}" width="{W}" height="{H - GROUND}" fill="#120d0c"/>'
    body += birth_star(300, 690) + grave(2290)
    body += timeline() + figures() + title()
    body += f'<rect width="{W}" height="{H}" fill="url(#vig)"/>'
    svg = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">{body}</svg>'
    fonts = os.path.join(HERE, "..", "doom", "film", "assets", "fonts")
    css = (f'@font-face{{font-family:"Marker";src:url("file://{os.path.abspath(fonts)}/marker.woff2")}}'
           f'@font-face{{font-family:"Typewriter";src:url("file://{os.path.abspath(fonts)}/typewriter.woff2")}}'
           f'body{{margin:0}} .t1{{font-family:"Inter";font-weight:900;font-size:150px;letter-spacing:-2px}}'
           f'.t2{{font-family:"Inter";font-weight:900;font-size:210px;letter-spacing:4px}}')
    html = f'<!doctype html><html><head><meta charset="utf-8"><style>{css}</style></head><body>{svg}</body></html>'
    with open(os.path.join(HERE, "banner.html"), "w") as fh:
        fh.write(html)
    return html


if __name__ == "__main__":
    build()
    print("wrote", os.path.join(HERE, "banner.html"))
