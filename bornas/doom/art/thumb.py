"""Thumbnail: angry baby Victor (AGE 0) -> glowing Doom, GOD.  python3 thumb.py OUT.svg"""
import sys
from kit import *

b = sky("#2a0f14", "#0b0d12", "t") + '<rect x="1200" y="0" width="1200" height="1350" fill="#07090c"/>'
b += '<circle cx="1800" cy="560" r="620" fill="#2f6b3f" opacity=".28"/><circle cx="1800" cy="430" r="330" fill="#ffcc33" opacity=".12"/>'
b += '<circle cx="560" cy="640" r="520" fill="#c8102e" opacity=".18"/>'
b += victor(0, "angry", 560, 470, 1.9) + g(brows(0, -70 * .22, 70 * .38, 70 * .42, "angry", thick=1.4), 560, 470, 1.9)
b += '<circle cx="1800" cy="300" r="250" fill="none" stroke="#ffcc33" stroke-width="26" opacity=".9"/>' + doom(1800, 470, .95, glow=True)
# arrow
b += path("M1060,700 L1260,700 L1260,620 L1420,760 L1260,900 L1260,820 L1060,820 Z", "#c8102e")
T = 'font-family="Montserrat, Arial Black, sans-serif" font-weight="900" text-anchor="middle" stroke="#000" stroke-width="18" paint-order="stroke"'
b += f'<text x="560" y="1270" font-size="170" fill="#fff" {T}>AGE 0</text>'
b += f'<text x="1800" y="1270" font-size="170" fill="#ffcc33" {T}>GOD</text>'
open(sys.argv[1], "w").write(svg(b))
