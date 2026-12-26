"""Thumbnail: a worried teen Billy (blue magic) looks up at his mom, the Scarlet Witch, with Doom behind her.
  /home/user/lm/whatif/.venv/bin/python thumb.py OUT.svg"""
import sys
import importlib.util
from pathlib import Path
_sp = importlib.util.spec_from_file_location("wscenes", Path(__file__).with_name("scenes.py"))
_m = importlib.util.module_from_spec(_sp)
_sp.loader.exec_module(_m)
globals().update({k: v for k, v in vars(_m).items() if not k.startswith("__")})

def rg(x, y, r, col, op, id_):
    return (f'<defs><radialGradient id="{id_}"><stop offset="0" stop-color="{col}" stop-opacity="{op}"/>'
            f'<stop offset="1" stop-color="{col}" stop-opacity="0"/></radialGradient></defs>'
            f'<circle cx="{x}" cy="{y}" r="{r}" fill="url(#{id_})"/>')


b = sky("#12050c", "#2e0614", "th") + rg(1450, 520, 1000, HEX, .55, "g1") + rg(1450, 420, 420, HEX_L, .35, "g2")
b += rg(480, 760, 620, BLUE, .45, "g3")
b += doom(2170, doom_y(1640, 1.05), 1.05, full=True, pose="stand", flip=True)
b += wanda(1400, fy(1880, 2.35), 2.35, "angry", pose="raise", prop=hands_hex(rr=62))
b += billy(470, fy(1760, 1.75), 1.75, "shock", pose="stand")
T = 'font-family="Montserrat, Arial Black, sans-serif" font-weight="900" text-anchor="middle" stroke="#000" stroke-width="22" paint-order="stroke"'
b += f'<text x="640" y="240" font-size="215" fill="#ffd36b" {T}>MY MOM?</text>'
open(sys.argv[1], "w").write(svg(b))
