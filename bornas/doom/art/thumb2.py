"""Thumbnail v2 (the prompt's layout): a furious chibi baby in a wagon, a towering Doom firing green energy past him.
  python3 thumb2.py OUT.svg"""
import sys
from kit import *  # noqa: F401,F403
from scenes import castle, doom_y  # noqa: E402


def chibi(x, y, s):
    """A furious chibi baby wrapped in a green blanket, a tiny dented mask pushed up on his forehead."""
    k, sk, bl = INK, "#f2cfb2", "#2f6b3f"
    b = path("M-150,170 Q-190,330 -140,430 L140,430 Q190,330 150,170 Q0,120 -150,170 Z", bl)          # blanket
    b += flat("M-150,190 Q-40,260 120,175 Q10,230 -150,190 Z", "#204a2c", .9)
    b += f'<circle cx="-120" cy="250" r="36" fill="{sk}" stroke="{k}" stroke-width="{LW}"/><circle cx="120" cy="250" r="36" fill="{sk}" stroke="{k}" stroke-width="{LW}"/>'  # fists
    b += f'<circle cx="0" cy="0" r="190" fill="{sk}" stroke="{k}" stroke-width="{LW * 1.2}"/>'
    b += f'<ellipse cx="-185" cy="10" rx="28" ry="40" fill="{sk}" stroke="{k}" stroke-width="{LW}"/><ellipse cx="185" cy="10" rx="28" ry="40" fill="{sk}" stroke="{k}" stroke-width="{LW}"/>'
    b += f'<circle cx="0" cy="0" r="186" fill="{sk}"/>'
    b += path("M-130,-110 Q-110,-185 0,-190 Q110,-185 130,-110 Q60,-140 0,-125 Q-60,-140 -130,-110 Z", "#3a2418")   # hair
    # the tiny mask, pushed up: steel, rivets, a dent
    b += path("M-120,-150 Q-120,-235 0,-240 Q120,-235 120,-150 Q60,-120 0,-125 Q-60,-120 -120,-150 Z", "#9aa3a8")
    b += path("M-80,-185 L-20,-185 L-25,-165 L-75,-165 Z", "#1b1410") + path("M20,-185 L80,-185 L75,-165 L25,-165 Z", "#1b1410")
    b += "".join(f'<circle cx="{cx}" cy="-210" r="7" fill="#6f777c"/>' for cx in (-95, 95))
    b += f'<path d="M30,-238 q14,16 34,4" fill="none" stroke="{k}" stroke-width="6" stroke-linecap="round"/>'       # dent
    b += f'<path d="M-125,-55 L-35,-20 M125,-55 L35,-20" stroke="{k}" stroke-width="28" stroke-linecap="round"/>'   # brows
    b += f'<ellipse cx="-70" cy="25" rx="24" ry="32" fill="{k}"/><ellipse cx="70" cy="25" rx="24" ry="32" fill="{k}"/>'
    b += '<circle cx="-62" cy="14" r="9" fill="#fff"/><circle cx="78" cy="14" r="9" fill="#fff"/>'
    b += ell(-125, 85, 36, 22, "#f08a8a", 'opacity=".75"') + ell(125, 85, 36, 22, "#f08a8a", 'opacity=".75"')   # puffed cheeks
    b += f'<path d="M-45,120 Q0,85 45,120" fill="none" stroke="{k}" stroke-width="{LW * 1.3}" stroke-linecap="round"/>'
    return g(b, x, y, s)


def cart(x, y, s):
    """The front of a wooden caravan wagon the baby sits in."""
    b = path("M-330,-90 L330,-90 L300,150 L-300,150 Z", "#8a3b2a")
    b += "".join(f'<path d="M{-322 + i * 4},{yy} L{322 - i * 4},{yy}" stroke="#5e281c" stroke-width="7"/>' for i, yy in enumerate((-20, 50, 110)))
    b += path("M-345,-110 L345,-110 L345,-80 L-345,-80 Z", "#d9b36c")
    for wx in (-230, 230):
        b += f'<circle cx="{wx}" cy="170" r="95" fill="#5e3a22" stroke="{INK}" stroke-width="{LW}"/><circle cx="{wx}" cy="170" r="22" fill="#d9b36c" stroke="{INK}" stroke-width="5"/>'
        b += "".join(f'<path d="M{wx},170 l{95 * math.cos(a):.0f},{95 * math.sin(a):.0f}" stroke="{INK}" stroke-width="6"/>' for a in [i * math.pi / 4 for i in range(8)])
    return g(b, x, y, s)


import math  # noqa: E402

b = sky("#1a0a26", "#3a1840", "t2") + '<circle cx="1750" cy="520" r="760" fill="#2f6b3f" opacity=".3"/>'
b += castle(1180, 1010, .75, col="#2a2634", lit=True)
b += '<path d="M640,0 L590,190 L650,190 L560,430" fill="none" stroke="#e8f0ff" stroke-width="14" stroke-linejoin="round" opacity=".9"/>'   # lightning
b += f'<rect x="0" y="1180" width="{W}" height="170" fill="#1f1a24"/>'
# the beam: green energy from Doom's hand, past the baby, off the left edge
b += '<path d="M1500,520 L-20,330 L-20,520 Z" fill="#39ff7a" opacity=".35"/><path d="M1500,520 L-20,395 L-20,455 Z" fill="#e8ffe8" opacity=".95"/>'
b += '<circle cx="1500" cy="520" r="120" fill="#39ff7a" opacity=".45"/><circle cx="1500" cy="520" r="55" fill="#e8ffe8"/>'
b += doom(1880, doom_y(1460, 1.18), 1.18, glow=True, full=True, pose="point", flip=True)
b += chibi(560, 760, .95) + cart(560, 1110, 1.0)
T = 'font-family="Montserrat, Arial Black, sans-serif" font-weight="900" stroke="#000" stroke-width="26" paint-order="stroke"'
b += f'<text x="70" y="235" font-size="205" fill="#fff" {T} transform="rotate(-4 70 235)">THAT\'S ME?!</text>'
b += '<path d="M1640,120 Q1640,50 1740,50 L2080,50 Q2180,50 2180,130 Q2180,210 2080,210 L1960,210 L1990,300 L1880,210 L1740,210 Q1640,210 1640,130 Z" fill="#fff" stroke="#000" stroke-width="12"/>'
b += '<text x="1910" y="168" font-size="120" text-anchor="middle" fill="#111" font-family="Montserrat, Arial Black, sans-serif" font-weight="900" font-style="italic">Kneel.</text>'
open(sys.argv[1], "w").write(svg(b))
