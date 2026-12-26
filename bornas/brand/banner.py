"""Lore From Zero: YouTube channel banner (2560x1440).

The title sits in the strip every device shows (1546x423, centred), flanked by four original
characters, one per kind of fiction: a wizard, an anime swordswoman, a space pilot and a masked
villain, drawn with the film's art kit. Desktop adds a castle, a dragon and a city; TV adds the sky.

    python bornas/brand/banner.py         # writes banner.html next to this file
    node bornas/brand/render.js           # renders banner.png and the device previews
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
    y = GROUND - 6.05 * r * s
    return person(x, y, s, age_r=r, **kw), x, y, s, r


def glow_at(pts, r, col):
    return "".join(f'<circle cx="{hx:.1f}" cy="{hy:.1f}" r="{r * rr:.1f}" fill="{c}" opacity="{op}"/>'
                   for hx, hy in pts for rr, c, op in ((.9, col, .25), (.55, col, .6), (.25, "#ffffff", .95)))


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
    return cape, mask, glow_at(hands, r, RED)


def wizard_hat(r):
    h = path(f"M{-r * 1.0},{-r * .55} Q{-r * .2},{-r * 1.4} {r * .55},{-r * 2.9} Q{r * .55},{-r * 1.5} {r * 1.0},{-r * .55} Z", "#3a2558")
    h += flat(f"M{r * .2},{-r * 1.4} Q{r * .55},{-r * 2.2} {r * .55},{-r * 2.9} Q{r * .6},{-r * 1.5} {r * .95},{-r * .6} L{r * .5},{-r * .62} Z", "#2a1a42", .9)
    h += path(f"M{-r * 1.45},{-r * .5} Q0,{-r * .85} {r * 1.45},{-r * .5} Q0,{-r * .2} {-r * 1.45},{-r * .5} Z", "#3a2558")
    h += f'<path d="M{-r * .2},{-r * 1.25} l{r * .08},{r * .16} l{r * .17},{r * .02} l{-r * .13},{r * .1} l{r * .05},{r * .17} l{-r * .17},{-r * .1} l{-r * .17},{r * .1} l{r * .05},{-r * .17} l{-r * .13},{-r * .1} l{r * .17},{-r * .02} Z" fill="#ffd34a"/>'
    return h


def katana(hands, r):
    (x, y) = hands[1]
    import math
    a = math.radians(-58)
    L = r * 3.4
    tx, ty = x + L * math.cos(a), y + L * math.sin(a)
    hx, hy = x - r * .7 * math.cos(a), y - r * .7 * math.sin(a)
    s = f'<line x1="{hx:.1f}" y1="{hy:.1f}" x2="{x:.1f}" y2="{y:.1f}" stroke="{INK}" stroke-width="{r * .32:.1f}" stroke-linecap="round"/>'
    s += f'<line x1="{hx:.1f}" y1="{hy:.1f}" x2="{x:.1f}" y2="{y:.1f}" stroke="#7a1420" stroke-width="{r * .2:.1f}" stroke-linecap="round"/>'
    s += f'<line x1="{x:.1f}" y1="{y:.1f}" x2="{tx:.1f}" y2="{ty:.1f}" stroke="{INK}" stroke-width="{r * .26:.1f}" stroke-linecap="round"/>'
    s += f'<line x1="{x:.1f}" y1="{y:.1f}" x2="{tx:.1f}" y2="{ty:.1f}" stroke="#e8eef4" stroke-width="{r * .14:.1f}" stroke-linecap="round"/>'
    s += f'<line x1="{x:.1f}" y1="{y:.1f}" x2="{tx:.1f}" y2="{ty:.1f}" stroke="#7fd8ff" stroke-width="{r * .5:.1f}" stroke-linecap="round" opacity=".18"/>'
    s += ell(x, y, r * .3, r * .1, "#d4a63a", f'transform="rotate(32 {x:.1f} {y:.1f})"')
    return s


def blaster(hands, r):
    (x, y) = hands[1]
    b = rect(x - r * .3, y - r * .38, r * 1.5, r * .45, "#3d4550", 8)
    b += rect(x + r * 1.1, y - r * .3, r * .55, r * .25, "#5d6672", 4)
    b += rect(x - r * .15, y - r * .3, r * .5, r * .12, "#7fd8ff", 3, 'stroke="none"')
    b += rect(x - r * .15, y - r * .05, r * .3, r * .55, "#2a3038", 6)
    return b


def figures():
    out = ""
    r = 90
    # fantasy: the wizard
    hands = []
    f, x, y, s, r = at(628, 300, skin="#e0b48e", hair="#d8d4cc", beard="#ece8e0", cloth="#4b2f74", robe=True,
                       expr="determined", pose="fist", pants="#4b2f74", prop=lambda h: hands.extend(h) or "")
    out += f + g(wizard_hat(r) + glow_at(hands, r, "#5fb4ff"), x, y, s)
    # anime: the swordswoman
    f, *_ = at(815, 318, skin="#f0c6a2", hair="#2bb3a3", hair_style="long", cloth="#f1ede6", expr="determined",
               pose="hold", pants="#9a1b2b", prop=lambda h: katana(h, 90))
    out += f
    # sci-fi: the pilot
    f, *_ = at(1680, 318, skin="#b9805a", hair=None, hat="helmet", cloth="#c9cfd6", expr="determined",
               pose="hold", pants="#3d4550", prop=lambda h: blaster(h, 90))
    out += f
    # the villain
    hands = []
    s = r_s(300) / r
    y = GROUND - 6.05 * r * s
    fig = person(1895, y, s, age_r=r, skin=SKIN, hair="#e8e4dc", hair_style="long", cloth="#2a1f2e", expr="angry",
                 pose="wide", pants="#1c1520", prop=lambda h: hands.extend(h) or "")
    cape, mask, glow = villain_extras(r, hands)
    out += g(cape, 1895, y, s) + fig + g(mask, 1895, y, s) + g(glow, 1895, y, s)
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


def silhouettes():
    """Faint shapes for every kind of fiction (castle, dragon, city, mech, planet, ship). Original, generic.
    The castle, dragon and city sit in the desktop strip; the rest only shows on TV."""
    c, c2 = "#2a1c26", "#22171f"
    s = ""
    # castle, left, standing on the stage (desktop)
    base = GROUND + 6
    s += path(f"M70,{base} L70,{base - 190} L105,{base - 190} L105,{base - 220} L135,{base - 220} L135,{base - 190} L175,{base - 190} "
              f"L175,{base - 280} L210,{base - 330} L245,{base - 280} L245,{base - 190} L310,{base - 190} L310,{base - 220} L340,{base - 220} "
              f"L340,{base - 190} L380,{base - 190} L380,{base} Z", c, 'stroke="none"')
    s += f'<rect x="200" y="{base - 250}" width="20" height="30" rx="10" fill="#ffcf4a" opacity=".5"/>'
    # dragon, flying over the castle (desktop)
    s += g(path("M0,40 Q80,-30 180,10 Q240,-60 320,-80 Q280,-10 300,20 Q380,0 440,40 Q360,50 310,65 Q240,100 170,80 Q100,90 40,65 Q0,65 -20,50 Q-40,40 0,40 Z", c2, 'stroke="none"'), 60, 600, .9)
    # city skyline, right, on the stage (desktop)
    for x, h in ((2090, 250), (2150, 190), (2210, 300), (2280, 220), (2340, 330), (2410, 180), (2470, 280), (2525, 220)):
        s += f'<rect x="{x}" y="{base - h}" width="56" height="{h}" fill="{c}"/>'
        for wy in range(base - h + 25, base - 20, 45):
            s += f'<rect x="{x + 14}" y="{wy}" width="10" height="14" fill="#ffcf4a" opacity=".25"/><rect x="{x + 32}" y="{wy}" width="10" height="14" fill="#7fd8ff" opacity=".18"/>'
    # planet with ring (TV)
    s += '<circle cx="2300" cy="230" r="95" fill="#2a2032"/><ellipse cx="2300" cy="240" rx="170" ry="34" fill="none" stroke="#352a3e" stroke-width="12" transform="rotate(-14 2300 240)"/>'
    # moon (TV)
    s += '<circle cx="330" cy="230" r="70" fill="#3a3040"/><circle cx="355" cy="215" r="70" fill="#0c0b14"/>'
    # mech (TV, below the strip)
    s += path("M180,1440 L180,1180 L140,1150 L150,1060 L230,1020 L250,960 L320,960 L340,1020 L420,1060 L430,1150 L390,1180 L390,1440 Z", c, 'stroke="none"')
    s += '<rect x="262" y="985" width="46" height="12" fill="#c8102e" opacity=".55"/>'
    # spaceship (TV, below the strip)
    s += path("M2080,1180 L2420,1120 L2470,1150 L2420,1180 L2080,1200 Z", c, 'stroke="none"')
    return s


def title():
    cx = 1262
    t = ""
    t += f'<text x="{cx + 7}" y="{652 + 7}" text-anchor="middle" class="t1" fill="{INK}">LORE FROM</text>'
    t += f'<text x="{cx}" y="652" text-anchor="middle" class="t1" fill="{CREAM}">LORE FROM</text>'
    t += f'<text x="{cx + 9}" y="{800 + 9}" text-anchor="middle" class="t2" fill="{INK}">ZERO</text>'
    t += f'<text x="{cx}" y="800" text-anchor="middle" class="t2" fill="{RED}" stroke="{CREAM}" stroke-width="6" paint-order="stroke">ZERO</text>'
    t += f'<text x="{cx}" y="858" text-anchor="middle" class="tag" fill="{CREAM}">COMICS · ANIME · FILMS · GAMES · ORIGINALS</text>'
    return t


def stage():
    y = GROUND + 6
    return (f'<rect x="0" y="{y}" width="{W}" height="{H - y}" fill="#120d0c"/>'
            f'<rect x="0" y="{y}" width="{W}" height="8" fill="{RED}"/>'
            f'<ellipse cx="{W / 2}" cy="{y + 4}" rx="1100" ry="26" fill="{RED}" opacity=".25"/>')


def build():
    rnd = random.Random(7)
    stars = "".join(f'<circle cx="{rnd.uniform(0, W):.0f}" cy="{rnd.uniform(0, 480):.0f}" r="{rnd.choice((2, 2, 3, 4))}" fill="#fff6d8" opacity="{rnd.uniform(.25, .8):.2f}"/>' for _ in range(160))
    dots = '<circle cx="9" cy="9" r="3.2" fill="#000" opacity=".35"/>'
    defs = (f'<defs>'
            f'<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c0b14"/><stop offset=".45" stop-color="#1a1018"/><stop offset=".62" stop-color="#2a0f14"/><stop offset="1" stop-color="#0d0b0a"/></linearGradient>'
            f'<radialGradient id="rayfade" cx="1262" cy="720" r="1300" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="{RED}" stop-opacity=".55"/><stop offset=".45" stop-color="{RED}" stop-opacity=".16"/><stop offset="1" stop-color="{RED}" stop-opacity="0"/></radialGradient>'
            f'<radialGradient id="vig" cx="50%" cy="50%" r="75%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient>'
            f'<pattern id="halftone" width="18" height="18" patternUnits="userSpaceOnUse">{dots}</pattern>'
            f'</defs>')
    body = defs + f'<rect width="{W}" height="{H}" fill="url(#bg)"/>' + stars + stage() + silhouettes()
    body += burst(1262, 720)
    body += f'<rect width="{W}" height="{H}" fill="url(#halftone)"/>'
    body += f'<rect x="0" y="{GROUND + 6}" width="{W}" height="8" fill="{RED}"/>' + figures() + title()
    body += f'<rect width="{W}" height="{H}" fill="url(#vig)"/>'
    svg = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">{body}</svg>'
    fonts = os.path.join(HERE, "..", "doom", "film", "assets", "fonts")
    css = (f'@font-face{{font-family:"Marker";src:url("file://{os.path.abspath(fonts)}/marker.woff2")}}'
           f'@font-face{{font-family:"Typewriter";src:url("file://{os.path.abspath(fonts)}/typewriter.woff2")}}'
           f'body{{margin:0}} .t1{{font-family:"Inter";font-weight:900;font-size:118px;letter-spacing:-1px}}'
           f'.t2{{font-family:"Inter";font-weight:900;font-size:172px;letter-spacing:6px}}'
           f'.tag{{font-family:"Typewriter";font-size:33px;letter-spacing:4px}}')
    html = f'<!doctype html><html><head><meta charset="utf-8"><style>{css}</style></head><body>{svg}</body></html>'
    with open(os.path.join(HERE, "banner.html"), "w") as fh:
        fh.write(html)
    return html


if __name__ == "__main__":
    build()
    print("wrote", os.path.join(HERE, "banner.html"))
