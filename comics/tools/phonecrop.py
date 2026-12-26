"""Crop iPhone screenshots of a web comic reader down to the comic page.

Strips the status bar at the top and the reader / browser bar (and any
"Read more FREE comics" watermark line) at the bottom.

usage: python comics/tools/phonecrop.py OUT_DIR shot1.png shot2.png ...
       Files are written as OUT_DIR/p01.png, p02.png ... in the order given.
"""
import sys, os
import numpy as np
from PIL import Image

def comic_box(img):
    a = np.asarray(img.convert("L")).astype(int)
    h, w = a.shape
    sc = w / 1179.0
    # status bar: flat rows of one colour at the top
    # skip past the clock/battery text, then the flat band below it
    top = int(0.045 * h)
    ref = a[top].mean()
    while top < h // 5 and a[top].std() < 1 and abs(a[top].mean() - ref) < 2:
        top += 1
    # comic ends at ~77.7% of the screen on this reader (page counter below it)
    bot = int(round(1986 * sc * (h / w) / (2556 / 1179)))
    return (0, top, w, min(bot, h))

if __name__ == "__main__":
    out = sys.argv[1]; os.makedirs(out, exist_ok=True)
    for i, f in enumerate(sys.argv[2:], 1):
        im = Image.open(f).convert("RGB")
        box = comic_box(im)
        im.crop(box).save(os.path.join(out, f"p{i:02d}.png"))
        print(f, "->", f"p{i:02d}.png", box)
