"""Thumbnail v2 (big-character layout): an angry chibi baby, a huge Scarlet Witch throwing chaos magic, a speech bubble.
  /home/user/lm/whatif/.venv/bin/python thumb2.py OUT.svg"""
import importlib.util
import sys
from pathlib import Path
_sp = importlib.util.spec_from_file_location("wscenes", Path(__file__).with_name("scenes.py"))
_m = importlib.util.module_from_spec(_sp)
_sp.loader.exec_module(_m)
globals().update({k: v for k, v in vars(_m).items() if not k.startswith("__")})
sys.path.insert(0, str(HERE.parents[1] / "doom" / "art"))
from scenes import city as dcity  # noqa: E402


def rg(x, y, r, col, op, id_):
    return (f'<defs><radialGradient id="{id_}"><stop offset="0" stop-color="{col}" stop-opacity="{op}"/>'
            f'<stop offset="1" stop-color="{col}" stop-opacity="0"/></radialGradient></defs>'
            f'<circle cx="{x}" cy="{y}" r="{r}" fill="url(#{id_})"/>')


def chibi(x, y, s):
    """An angry chibi baby in a white onesie: big head, frown, fists on hips."""
    k, sk = INK, SKIN_K
    b = path("M-120,170 Q-150,330 -110,420 L110,420 Q150,330 120,170 Q0,130 -120,170 Z", "#f7f3ea")       # body
    b += path("M-120,190 Q-200,260 -150,330 Q-110,350 -100,300 Z", "#f7f3ea") + path("M120,190 Q200,260 150,330 Q110,350 100,300 Z", "#f7f3ea")
    b += f'<circle cx="-158" cy="322" r="34" fill="{sk}" stroke="{k}" stroke-width="{LW}"/><circle cx="158" cy="322" r="34" fill="{sk}" stroke="{k}" stroke-width="{LW}"/>'
    b += path("M-100,410 Q-110,470 -40,470 L-30,410 Z", "#f7f3ea") + path("M100,410 Q110,470 40,470 L30,410 Z", "#f7f3ea")
    b += f'<circle cx="0" cy="0" r="190" fill="{sk}" stroke="{k}" stroke-width="{LW * 1.2}"/>'                  # head
    b += f'<ellipse cx="-185" cy="10" rx="28" ry="40" fill="{sk}" stroke="{k}" stroke-width="{LW}"/><ellipse cx="185" cy="10" rx="28" ry="40" fill="{sk}" stroke="{k}" stroke-width="{LW}"/>'
    b += f'<circle cx="0" cy="0" r="186" fill="{sk}"/>'
    b += f'<path d="M-10,-188 q-30,-60 20,-70 q40,-4 30,36" fill="none" stroke="{k}" stroke-width="{LW * 1.3}" stroke-linecap="round"/>'  # curl
    b += f'<path d="M-120,-60 L-35,-25 M120,-60 L35,-25" stroke="{k}" stroke-width="26" stroke-linecap="round"/>'   # brows
    b += f'<ellipse cx="-70" cy="20" rx="22" ry="30" fill="{k}"/><ellipse cx="70" cy="20" rx="22" ry="30" fill="{k}"/>'
    b += '<circle cx="-62" cy="10" r="8" fill="#fff"/><circle cx="78" cy="10" r="8" fill="#fff"/>'
    b += ell(-120, 80, 34, 20, "#f08a8a", 'opacity=".7"') + ell(120, 80, 34, 20, "#f08a8a", 'opacity=".7"')
    b += f'<path d="M-40,110 Q0,80 40,110" fill="none" stroke="{k}" stroke-width="{LW * 1.2}" stroke-linecap="round"/>'  # frown
    return g(b, x, y, s)


b = sky("#2a0a3a", "#7a2a6a", "t2") + rg(1500, 500, 900, HEX, .45, "a1") + stars(70, 9, 700)
b += dcity(1180, "#2a1430", 5)
b += f'<rect x="0" y="1180" width="{W}" height="170" fill="#3a2a40"/>'
b += "".join(f'<rect x="{x}" y="1150" width="150" height="60" rx="6" fill="#4a3a52" stroke="#1b1410" stroke-width="6"/>' for x in range(0, 2400, 170))
# the beam: red chaos magic from the left edge into Wanda's open hand
b += '<path d="M-20,360 L1250,930 L1250,1020 L-20,500 Z" fill="#ff2d55" opacity=".55"/><path d="M-20,415 L1250,962 L1250,990 L-20,450 Z" fill="#ffe0e8" opacity=".95"/>'
b += wanda(1820, fy(1700, 2.0), 2.0, "angry", pose="reach", flip=True, prop=lambda h: hex_glow(h[1][0], h[1][1], 95))
b += chibi(520, 860, 1.05)
T = 'font-family="Montserrat, Arial Black, sans-serif" font-weight="900" stroke="#000" stroke-width="26" paint-order="stroke"'
b += f'<text x="60" y="230" font-size="200" fill="#ff3b5c" {T} transform="rotate(-4 60 230)">MY MOM?!</text>'
# speech bubble
b += '<path d="M1300,160 Q1300,60 1440,60 L2200,60 Q2340,60 2340,170 Q2340,280 2200,280 L1960,280 L1990,390 L1840,280 L1440,280 Q1300,280 1300,170 Z" fill="#fff" stroke="#000" stroke-width="12"/>'
b += f'<text x="1820" y="215" font-size="125" text-anchor="middle" fill="#111" font-family="Montserrat, Arial Black, sans-serif" font-weight="900" font-style="italic">Who are you?</text>'
open(sys.argv[1], "w").write(svg(b))
