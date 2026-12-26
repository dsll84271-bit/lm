"""Thumbnail (big-character layout): a shocked chibi baby between a giant snarling wolf and a smirking Loki.
  python3 thumb.py OUT.svg"""
import importlib.util
import sys
from pathlib import Path
_sp = importlib.util.spec_from_file_location("lscenes", Path(__file__).with_name("scenes.py"))
_m = importlib.util.module_from_spec(_sp)
_sp.loader.exec_module(_m)
globals().update({k: v for k, v in vars(_m).items() if not k.startswith("__")})


def rg(x, y, r, col, op, id_):
    return (f'<defs><radialGradient id="{id_}"><stop offset="0" stop-color="{col}" stop-opacity="{op}"/>'
            f'<stop offset="1" stop-color="{col}" stop-opacity="0"/></radialGradient></defs>'
            f'<circle cx="{x}" cy="{y}" r="{r}" fill="url(#{id_})"/>')


def chibi(x, y, s):
    """A shocked chibi baby in a green onesie with tiny gold horns: big head, wide eyes, open mouth."""
    k, sk, on = INK, "#f2cfb2", "#2f7a46"
    b = path("M-120,170 Q-150,330 -110,420 L110,420 Q150,330 120,170 Q0,130 -120,170 Z", on)       # body
    b += flat("M-60,190 L0,260 L60,190 Z", "#e1b13c", 1)                                             # gold collar
    b += path("M-120,190 Q-230,170 -250,90 Q-200,70 -170,110 Q-150,160 -100,200 Z", on)             # arms up in shock
    b += path("M120,190 Q230,170 250,90 Q200,70 170,110 Q150,160 100,200 Z", on)
    b += f'<circle cx="-250" cy="80" r="36" fill="{sk}" stroke="{k}" stroke-width="{LW}"/><circle cx="250" cy="80" r="36" fill="{sk}" stroke="{k}" stroke-width="{LW}"/>'
    b += path("M-100,410 Q-110,470 -40,470 L-30,410 Z", on) + path("M100,410 Q110,470 40,470 L30,410 Z", on)
    # tiny gold horns, swept back
    b += path("M-95,-150 Q-150,-250 -120,-330 Q-90,-250 -40,-175 Z", "#e1b13c") + path("M95,-150 Q150,-250 120,-330 Q90,-250 40,-175 Z", "#e1b13c")
    b += f'<circle cx="0" cy="0" r="190" fill="{sk}" stroke="{k}" stroke-width="{LW * 1.2}"/>'                  # head
    b += f'<ellipse cx="-185" cy="10" rx="28" ry="40" fill="{sk}" stroke="{k}" stroke-width="{LW}"/><ellipse cx="185" cy="10" rx="28" ry="40" fill="{sk}" stroke="{k}" stroke-width="{LW}"/>'
    b += f'<circle cx="0" cy="0" r="186" fill="{sk}"/>'
    b += path("M-150,-110 Q-120,-200 0,-195 Q120,-200 150,-110 Q90,-150 40,-120 Q0,-160 -40,-120 Q-90,-150 -150,-110 Z", "#1a1a1a")   # black hair
    b += f'<path d="M-115,-75 Q-75,-105 -35,-80 M115,-75 Q75,-105 35,-80" fill="none" stroke="{k}" stroke-width="18" stroke-linecap="round"/>'   # raised brows
    for ex in (-72, 72):   # wide eyes, green irises
        b += ell(ex, 10, 46, 52, "#fff") + f'<circle cx="{ex}" cy="16" r="26" fill="#2f9a56"/><circle cx="{ex}" cy="16" r="14" fill="{k}"/><circle cx="{ex + 10}" cy="4" r="8" fill="#fff"/>'
    b += ell(-125, 90, 30, 18, "#f08a8a", 'opacity=".7"') + ell(125, 90, 30, 18, "#f08a8a", 'opacity=".7"')
    b += ell(0, 118, 34, 44, "#6a1a2a")                                                                          # open mouth
    return g(b, x, y, s)


b = sky("#04120a", "#1d4a2c", "t1") + rg(1750, 520, 900, MAGIC, .35, "a1") + rg(500, 700, 800, "#b02030", .28, "a2") + stars(70, 9, 700)
b += asgard(1150)
b += f'<rect x="0" y="1180" width="{W}" height="170" fill="#1a2a20"/>'
# the wolf: only the head and shoulders fit in the frame
b += wolf(-330, 1560, 1.9, "angry", jaws=True)
# Loki, huge, on the right: a sly smile and green magic in his hand
b += loki(1990, fy(1760, 1.85), 1.85, "smile", pose="raise", flip=True, prop=magic_hands(rr=65))
b += chibi(1290, 800, .98)
T = 'font-family="Montserrat, Arial Black, sans-serif" font-weight="900" stroke="#000" stroke-width="26" paint-order="stroke"'
b += f'<text x="1200" y="250" font-size="215" text-anchor="middle" fill="#7dff9a" {T} transform="rotate(-3 1200 250)">MY BROTHER?!</text>'
# speech bubble from Loki
b += '<path d="M1560,1040 Q1560,960 1680,960 L2300,960 Q2380,960 2380,1040 Q2380,1130 2300,1130 L1840,1130 L1760,1230 L1770,1130 L1680,1130 Q1560,1130 1560,1040 Z" fill="#fff" stroke="#000" stroke-width="12"/>'
b += '<text x="1970" y="1080" font-size="92" text-anchor="middle" fill="#111" font-family="Montserrat, Arial Black, sans-serif" font-weight="900" font-style="italic">Be nice. He bites.</text>'
open(sys.argv[1], "w").write(svg(b))
