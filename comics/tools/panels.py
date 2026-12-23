"""Finds the panels on a comic page screenshot and returns them in reading order.

  python3 comics/tools/panels.py page.png [--debug out.png]

Works on gutters: the page background (usually white, sometimes black) is found from the border, then the page
is cut recursively along gutter rows and columns (XY-cut), which also gives comic reading order: top to bottom,
left to right. A gutter only needs to be 70% background, so a balloon crossing it doesn't merge two panels. Returns boxes as fractions of the page (x, y, w, h).
"""
import json, sys
import cv2
import numpy as np


def _runs(frac, thr, minlen):
    """(start, end) runs where frac >= thr for at least minlen samples."""
    out, st = [], None
    for i, f in enumerate(list(frac) + [0]):
        if f >= thr and st is None:
            st = i
        elif f < thr and st is not None:
            if i - st >= minlen:
                out.append((st, i))
            st = None
    return out


_WHITE = None


def _cut(isbg, x0, y0, x1, y1, g, depth=0):
    """Recursive XY-cut along gutters; a gutter row/column only needs 70% background (balloons may cross it)."""
    sub = isbg[y0:y1, x0:x1]
    if depth > 8 or sub.size == 0:
        return [(x0, y0, x1, y1)]
    for axis in (1, 0):                       # 1: rows (horizontal gutters) first, then columns
        frac = sub.mean(axis=axis)
        # a thin white rule across the whole panel is a gutter too (dark pages, full-bleed art)
        if _WHITE is not None:
            wf = _WHITE[y0:y1, x0:x1].mean(axis=axis)
            frac = np.maximum(frac, np.where(wf >= .97, 1.0, 0.0))
        runs = [r for r in _runs(frac, .7, g) if r[0] > 0 and r[1] < len(frac)]
        if runs:
            edges = [0] + [v for r in runs for v in ((r[0] + r[1]) // 2,)] + [len(frac)]
            out = []
            for a, b in zip(edges, edges[1:]):
                if axis == 1:
                    out += _cut(isbg, x0, y0 + a, x1, y0 + b, g, depth + 1)
                else:
                    out += _cut(isbg, x0 + a, y0, x0 + b, y1, g, depth + 1)
            return out
    return [(x0, y0, x1, y1)]


def find(path, min_area=0.012):
    img = cv2.imread(str(path))
    h, w = img.shape[:2]
    border = np.concatenate([img[:6].reshape(-1, 3), img[-6:].reshape(-1, 3), img[:, :6].reshape(-1, 3), img[:, -6:].reshape(-1, 3)])
    bg = np.median(border, axis=0)
    isbg = (np.abs(img.astype(int) - bg).sum(axis=2) < 60).astype(np.float32)
    g = max(4, int(min(w, h) * .004))
    global _WHITE
    _WHITE = (img.min(axis=2) > 225).astype(np.float32)
    boxes = []
    for x0, y0, x1, y1 in _cut(isbg, 0, 0, w, h, g):
        ink = isbg[y0:y1, x0:x1] < .5
        ys, xs = np.where(ink)
        if len(xs) == 0:
            continue
        bx0, bx1, by0, by1 = x0 + xs.min(), x0 + xs.max(), y0 + ys.min(), y0 + ys.max()
        if (bx1 - bx0) * (by1 - by0) >= min_area * w * h:
            boxes.append((bx0 / w, by0 / h, (bx1 - bx0) / w, (by1 - by0) / h))
    return [tuple(round(float(v), 4) for v in b) for b in boxes] or [(0.0, 0.0, 1.0, 1.0)]


if __name__ == "__main__":
    p = find(sys.argv[1])
    print(json.dumps(p))
    if "--debug" in sys.argv:
        img = cv2.imread(sys.argv[1]); h, w = img.shape[:2]
        for i, (x, y, bw, bh) in enumerate(p):
            cv2.rectangle(img, (int(x * w), int(y * h)), (int((x + bw) * w), int((y + bh) * h)), (0, 0, 255), 6)
            cv2.putText(img, str(i + 1), (int(x * w) + 20, int(y * h) + 80), cv2.FONT_HERSHEY_SIMPLEX, 3, (0, 0, 255), 8)
        cv2.imwrite(sys.argv[sys.argv.index("--debug") + 1], img)
