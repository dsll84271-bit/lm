"""The cast of "What if Loki was your dad?": Norse myth, drawn with the Doom film's kit and the Wanda film's wperson().

People are rigged wperson() figures. The creatures (Fenrir, Jormungandr, Sleipnir, the mare, the salmon) are
unrigged drawings that move as a whole (prop_fig). All designs are original.
"""
import math
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "wanda" / "art"))
from cast import *  # noqa: E402,F401,F403  (wperson, cape, baby ... and the Doom kit)
from cast import _hair  # noqa: E402,F401

# ---------- palette ----------
LOKI_HAIR = "#15121a"
LOKI_SKIN = "#efd4be"
LOKI_GREEN = "#2f7a46"
LOKI_DARK = "#173d25"
GOLD = "#d9a92e"
MAGIC = "#5dff8a"           # Loki's green fire
MAGIC_L = "#c9ffd8"
SIGYN_HAIR = "#e6c06a"
NARFI_IRIS = "#2f8a4a"
VALI_HAIR = "#8a3f22"
HEL_DARK = "#1c2233"
WOLF = "#6e7681"
WOLF_D = "#4a5059"
WOLF_L = "#c4cad1"
SERPENT = "#2f6b55"
SERPENT_L = "#a8cf8e"
SLEIPNIR = "#9aa3ab"
RIBBON = "#bfe9ff"


# ---------- headwear ----------
def circlet(r, col=GOLD):
    """A thin gold band with two swept-back points (Loki's)."""
    out = path(f"M{-r * 1.02},{-r * .36} Q0,{-r * .72} {r * 1.02},{-r * .36} L{r * 1.0},{-r * .5} Q0,{-r * .86} {-r * 1.0},{-r * .5} Z", col)
    for sx in (-1, 1):
        out += path(f"M{sx * r * .45},{-r * .66} Q{sx * r * .7},{-r * 1.3} {sx * r * 1.15},{-r * 1.62} Q{sx * r * .72},{-r * 1.05} {sx * r * .7},{-r * .58} Z", col)
    out += f'<circle cx="0" cy="{-r * .6}" r="{r * .1}" fill="{MAGIC}" stroke="{INK}" stroke-width="{LW * .7}"/>'
    return out


def eyepatch(r):
    out = f'<path d="M{-r * 1.0},{-r * .45} L{r * 1.0},{r * .05}" stroke="{INK}" stroke-width="{LW * 1.3}" stroke-linecap="round"/>'
    out += f'<ellipse cx="{r * .38}" cy="{r * .06}" rx="{r * .24}" ry="{r * .2}" fill="#241d1a" stroke="{INK}" stroke-width="{LW * .8}"/>'
    return out


def wanderer_hat(r, col="#2a3550"):
    out = eyepatch(r)
    out += path(f"M{-r * 1.75},{-r * .48} Q0,{-r * .8} {r * 1.75},{-r * .48} Q{r * 1.4},{-r * .25} 0,{-r * .3} Q{-r * 1.4},{-r * .25} {-r * 1.75},{-r * .48} Z", col)
    out += path(f"M{-r * .85},{-r * .55} Q{-r * .9},{-r * 1.6} 0,{-r * 1.62} Q{r * .9},{-r * 1.6} {r * .85},{-r * .55} Z", col)
    out += flat(f"M{r * .2},{-r * 1.6} Q{r * .9},{-r * 1.55} {r * .85},{-r * .58} L{r * .4},{-r * .6} Z", shade(col, .7), .8)
    out += rect(-r * .86, -r * .78, r * 1.72, r * .16, "#7a5a32", 4)
    return out


def blindfold(r):
    return path(f"M{-r * 1.05},{-r * .12} Q0,{-r * .32} {r * 1.05},{-r * .12} L{r * 1.03},{r * .25} Q0,{r * .08} {-r * 1.03},{r * .25} Z", "#d9d0c0")


def hood(col):
    def f(r):
        return path(f"M{-r * 1.3},{r * .9} Q{-r * 1.5},{-r * 1.5} 0,{-r * 1.55} Q{r * 1.5},{-r * 1.5} {r * 1.3},{r * .9} L{r * 1.05},{r * .7} "
                    f"Q{r * 1.1},{-r * 1.15} 0,{-r * 1.18} Q{-r * 1.1},{-r * 1.15} {-r * 1.05},{r * .7} Z", col)
    return f


def iron_crown(r, col="#3a3f4f"):
    pts = []
    for i in range(7):
        x = -r * .95 + i * r * 1.9 / 6
        pts.append(f"L{x:.1f},{-r * (1.5 if i % 2 == 0 else 1.05):.1f}")
    return path(f"M{-r * 1.0},{-r * .55} " + " ".join(pts) + f" L{r * 1.0},{-r * .55} Q0,{-r * .8} {-r * 1.0},{-r * .55} Z", col) + \
        f'<circle cx="0" cy="{-r * .78}" r="{r * .09}" fill="#9fd8ff" stroke="{INK}" stroke-width="{LW * .6}"/>'


def half_shadow(r):
    """Hel's face: the left half dark as a winter night (drawn over the skin, under the features)."""
    return (f'<path d="M0,{-r * 1.05} Q{-r},{-r * 1.05} {-r},{-r * .2} Q{-r * .92},{r * 1.0} 0,{r * 1.08} Z" fill="{HEL_DARK}" opacity=".88"/>'
            f'<path d="M0,{-r * 1.05} L0,{r * 1.08}" stroke="#9fd8ff" stroke-width="{LW * .5}" opacity=".5"/>')


def hel_hair(r):
    """Long hair, white on the light side and black on the dark side (drawn over the head, like a parting)."""
    return (path(f"M{-r * 1.08},{r * .5} Q{-r * 1.25},{-r * 1.25} 0,{-r * 1.2} L0,{-r * .82} Q{-r * .6},{-r * .75} {-r * .95},{r * .2} Z", "#121520")
            + path(f"M{r * 1.08},{r * .5} Q{r * 1.25},{-r * 1.25} 0,{-r * 1.2} L0,{-r * .82} Q{r * .6},{-r * .75} {r * .95},{r * .2} Z", "#eef1f5"))


def tyr_helm(r):
    return path(f"M{-r * 1.08},{-r * .15} Q{-r * 1.15},{-r * 1.3} 0,{-r * 1.32} Q{r * 1.15},{-r * 1.3} {r * 1.08},{-r * .15} L{r * .9},{-r * .35} Q0,{-r * .6} {-r * .9},{-r * .35} Z", "#8d949b") + \
        rect(-r * .09, -r * .55, r * .18, r * .75, "#8d949b", 4)


def gold_helm(r):
    return path(f"M{-r * 1.1},{-r * .1} Q{-r * 1.15},{-r * 1.35} 0,{-r * 1.35} Q{r * 1.15},{-r * 1.35} {r * 1.1},{-r * .1} L{r * .92},{-r * .32} Q0,{-r * .62} {-r * .92},{-r * .32} Z", "#e1b13c") + \
        flat(f"M{r * .3},{-r * 1.3} Q{r * 1.1},{-r * 1.1} {r * 1.05},{-r * .2} L{r * .9},{-r * .3} Q{r * .9},{-r * .9} {r * .25},{-r * 1.0} Z", "#b8862f", .8)


def fur_hood(r):
    return path(f"M{-r * 1.35},{r * .95} Q{-r * 1.55},{-r * 1.55} 0,{-r * 1.6} Q{r * 1.55},{-r * 1.55} {r * 1.35},{r * .95} L{r * 1.08},{r * .75} "
                f"Q{r * 1.12},{-r * 1.15} 0,{-r * 1.2} Q{-r * 1.12},{-r * 1.15} {-r * 1.08},{r * .75} Z", "#eef2f5") + \
        "".join(f'<path d="M{sx * r * 1.2},{r * k * .4 - r * .6} l{sx * r * .14},{r * .1}" stroke="#c4ccd4" stroke-width="{LW * .7}" stroke-linecap="round"/>' for sx in (-1, 1) for k in range(4))


# ---------- props ----------
def spear(h, col="#6b4a2f"):
    (x, y) = h[1]
    return line(x, y + 380, x, y - 620, 16, INK) + line(x, y + 380, x, y - 620, 9, col) + path(f"M{x - 26},{y - 600} L{x},{y - 720} L{x + 26},{y - 600} Z", "#c8ccd0")


def hammer(h, up=False):
    (x, y) = h[1]
    if up:
        return rect(x - 10, y - 150, 20, 170, "#6b4a2f", 4) + rect(x - 70, y - 230, 140, 90, "#8d949b", 10) + flat(f"M{x - 70},{y - 230} l140,0 l0,22 l-140,0 Z", "#c8ccd0", .7)
    return rect(x - 10, y - 10, 20, 170, "#6b4a2f", 4) + rect(x - 70, y + 140, 140, 90, "#8d949b", 10)


def horn_prop(h):
    (x, y) = h[1]
    return path(f"M{x - 20},{y - 10} Q{x + 60},{y - 120} {x + 180},{y - 130} L{x + 190},{y - 70} Q{x + 80},{y - 50} {x + 20},{y + 20} Z", "#e9dcc0")


def bowl_prop(h):
    x = (h[0][0] + h[1][0]) / 2; y = min(h[0][1], h[1][1]) - 20
    return path(f"M{x - 110},{y} Q{x},{y + 110} {x + 110},{y} Z", "#b8862f") + ell(x, y, 110, 22, "#8ad46a", 'opacity=".9"')


def dart_prop(h):
    (x, y) = h[1]
    out = line(x - 10, y + 10, x + 150, y - 110, 9, "#7a5a32")
    out += "".join(f'<ellipse cx="{x + 150 + dx}" cy="{y - 110 + dy}" rx="22" ry="11" fill="#6ab04a" stroke="{INK}" stroke-width="4" transform="rotate({rot} {x + 150 + dx} {y - 110 + dy})"/>' for dx, dy, rot in ((-12, -10, -30), (14, 6, 20), (0, -26, -70)))
    out += "".join(f'<circle cx="{x + 152 + dx}" cy="{y - 104 + dy}" r="8" fill="#f4efe6" stroke="{INK}" stroke-width="3"/>' for dx, dy in ((0, 0), (16, -14)))
    return out


def sprig(x, y, s=1):
    b = line(0, 0, 0, -140, 8, "#7a5a32")
    for dx, dy, rot in ((-40, -80, -40), (40, -100, 40), (-30, -140, -20), (30, -150, 25)):
        b += f'<ellipse cx="{dx}" cy="{dy}" rx="40" ry="18" fill="#6ab04a" stroke="{INK}" stroke-width="5" transform="rotate({rot} {dx} {dy})"/>'
    b += "".join(f'<circle cx="{dx}" cy="{dy}" r="13" fill="#f4efe6" stroke="{INK}" stroke-width="4"/>' for dx, dy in ((-6, -110), (12, -122), (2, -100)))
    return g(b, x, y, s)


def magic_hands(col=MAGIC, rr=70):
    return hands_hex(col, rr)


def meat(h):
    (x, y) = h[1]
    return ell(x + 30, y - 10, 70, 45, "#b0503a") + ell(x - 30, y + 10, 26, 26, "#f4efe6") + flat(f"M{x},{y - 40} q50,-10 90,20", "#d0705a", .8)


def cup(h):
    (x, y) = h[1]
    return path(f"M{x - 34},{y - 90} L{x + 34},{y - 90} Q{x + 34},{y - 20} 0,{y}", "none")[:0] + \
        path(f"M{x - 34},{y - 100} L{x + 34},{y - 100} Q{x + 34},{y - 30} {x},{y - 20} Q{x - 34},{y - 30} {x - 34},{y - 100} Z", "#e1b13c") + rect(x - 6, y - 25, 12, 40, "#e1b13c")


def net_prop(h):
    x = (h[0][0] + h[1][0]) / 2; y = (h[0][1] + h[1][1]) / 2
    out = ""
    for i in range(7):
        out += f'<path d="M{x - 160 + i * 53},{y - 40} Q{x - 150 + i * 50},{y + 120} {x - 170 + i * 56},{y + 230}" fill="none" stroke="#d9c39b" stroke-width="6"/>'
    for k in range(5):
        out += f'<path d="M{x - 170},{y - 10 + k * 55} Q{x},{y + 20 + k * 55} {x + 170},{y - 10 + k * 55}" fill="none" stroke="#d9c39b" stroke-width="6"/>'
    return out


def ribbon_prop(h):
    (x0, y0), (x1, y1) = h
    return (f'<path d="M{x0},{y0} Q{(x0 + x1) / 2},{max(y0, y1) + 160} {x1},{y1}" fill="none" stroke="{RIBBON}" stroke-width="34" opacity=".35"/>'
            f'<path d="M{x0},{y0} Q{(x0 + x1) / 2},{max(y0, y1) + 160} {x1},{y1}" fill="none" stroke="#ffffff" stroke-width="9"/>')


def chain_prop(h):
    (x0, y0), (x1, y1) = h
    out = ""
    for i in range(9):
        t = i / 8
        x = x0 + (x1 - x0) * t; y = y0 + (y1 - y0) * t + math.sin(t * math.pi) * 90
        out += ell(x, y, 24, 15, "#7a8288")
    return out


def bow_prop(h):
    (x, y) = h[1]
    return f'<path d="M{x},{y - 240} Q{x + 120},{y} {x},{y + 240}" fill="none" stroke="#7a5a32" stroke-width="16"/>' + line(x, y - 240, x, y + 240, 3, "#f4efe6")


def torch_prop(h):
    (x, y) = h[1]
    return rect(x - 10, y - 160, 20, 200, "#6b4a2f", 4) + f'<circle cx="{x}" cy="{y - 190}" r="120" fill="#ffb347" opacity=".22"/>' + \
        path(f"M{x - 34},{y - 160} Q{x - 40},{y - 240} {x},{y - 290} Q{x + 40},{y - 240} {x + 34},{y - 160} Z", "#ff9a3a") + flat(f"M{x - 14},{y - 165} Q{x - 10},{y - 215} {x},{y - 240} Q{x + 12},{y - 210} {x + 14},{y - 165} Z", "#ffe27a")


# ---------- people ----------
def loki(x, y, s=1, expr="smile", pose="stand", flip=False, look="green", prop=None):
    """look: green (tunic, cape, circlet), plain (no cape: at home), giant (Thokk's cloak, hooded), bound (no cape)."""
    if look == "plain":
        return wperson(x, y, s, LOKI_SKIN, LOKI_HAIR, "long", LOKI_GREEN, "#2a2a30", "#1a1a1a", expr, pose, flip, iris=NARFI_IRIS,
                       belt=GOLD, collar=GOLD, kind="loki", prop=prop)
    if look == "giant":
        return wperson(x, y, s, "#d8c8b8", "#8a8580", "long", "#4a4038", "#3a3028", "#1a1a1a", expr, pose, flip, female=True, robe=True, iris=NARFI_IRIS,
                       head_extra=hood("#3a3028"), kind="thokk", prop=prop)
    return wperson(x, y, s, LOKI_SKIN, LOKI_HAIR, "long", LOKI_GREEN, "#2a2a30", "#1a1a1a", expr, pose, flip, iris=NARFI_IRIS,
                   head_extra=circlet, back_extra=cape(LOKI_DARK, "#123020", 5.4), belt=GOLD, collar=GOLD, sleeve="#235c35", kind="loki", prop=prop)


def sigyn(x, y, s=1, expr="smile", pose="stand", flip=False, prop=None):
    return wperson(x, y, s, "#f2cfb2", SIGYN_HAIR, "wavy", "#6a8ec8", "#3a5a8a", "#2a201b", expr, pose, flip, female=True, robe=True,
                   collar="#f4efe6", belt="#e1b13c", kind="sigyn", prop=prop, iris="#3a6a9a")


def narfi(x, y, s=1, expr="neutral", pose="stand", flip=False, age="adult", prop=None):
    """You. age: kid, teen, adult."""
    if age == "kid":
        return wperson(x, y, s, LOKI_SKIN, LOKI_HAIR, "messy", "#4f7a5a", "#3a3430", "#2a201b", expr, pose, flip, child=True, iris=NARFI_IRIS, kind="narfi", prop=prop)
    if age == "teen":
        return wperson(x, y, s, LOKI_SKIN, LOKI_HAIR, "messy", "#4f7a5a", "#3a3430", "#2a201b", expr, pose, flip, iris=NARFI_IRIS, belt="#7a5a32", kind="narfi", prop=prop)
    return wperson(x, y, s, LOKI_SKIN, LOKI_HAIR, "messy", "#3f6a4c", "#2f2a28", "#1a1a1a", expr, pose, flip, iris=NARFI_IRIS, belt="#7a5a32",
                   back_extra=cape("#2a3a30", "#1a2a20", 5.0), sleeve="#355a40", kind="narfi", prop=prop)


def vali(x, y, s=1, expr="neutral", pose="stand", flip=False, age="adult", prop=None):
    if age == "kid":
        return wperson(x, y, s, "#f0c8a8", VALI_HAIR, "short", "#9a6a3a", "#3a3430", "#2a201b", expr, pose, flip, child=True, kind="vali", prop=prop)
    return wperson(x, y, s, "#f0c8a8", VALI_HAIR, "short", "#8a5a32", "#3a3430", "#1a1a1a", expr, pose, flip, belt="#4a3222", kind="vali", prop=prop)


def odin(x, y, s=1, expr="neutral", pose="stand", flip=False, prop=None, hat=True):
    return wperson(x, y, s, "#e8c2a2", "#cfd3d8", "long", "#3a4a72", "#2a3048", "#1a1a1a", expr, pose, flip, robe=True, beard="#dfe3e8",
                   head_extra=wanderer_hat if hat else eyepatch, back_extra=cape("#24304e", "#7a1a22", 5.8, 1.15), belt="#e1b13c", kind="odin", prop=prop)


def thor(x, y, s=1, expr="determined", pose="stand", flip=False, prop=None):
    return wperson(x, y, s, "#efc3a0", "#c4461e", "long", "#5a6a7a", "#3a3a44", "#2a201b", expr, pose, flip, beard="#c4461e",
                   back_extra=cape("#a81e22", "#6a1014", 5.4), belt="#7a5a32", sleeve="#7a8a98", kind="thor", prop=prop or hammer)


def tyr(x, y, s=1, expr="determined", pose="stand", flip=False, prop=None):
    return wperson(x, y, s, "#d9a07a", "#3a2a22", "short", "#7a4a2a", "#3a2a22", "#1a1a1a", expr, pose, flip, beard="#3a2a22",
                   head_extra=tyr_helm, back_extra=cape("#5a3a2a", "#3a2418", 5.0), belt="#c8ccd0", kind="tyr", prop=prop)


def frigg(x, y, s=1, expr="worried", pose="stand", flip=False, prop=None):
    return wperson(x, y, s, "#f0cfb5", "#e9e2d0", "bun", "#e9eef4", "#b8c8dc", "#2a201b", expr, pose, flip, female=True, robe=True,
                   collar="#6a8ec8", belt="#e1b13c", kind="frigg", prop=prop)


def baldr(x, y, s=1, expr="smile", pose="stand", flip=False, prop=None):
    return wperson(x, y, s, "#f4d6bc", "#f2d36a", "short", "#f4f0e6", "#e2d6bc", "#c8a24a", expr, pose, flip,
                   back_extra=cape("#f2d36a", "#d9b04a", 5.0), belt="#e1b13c", kind="baldr", prop=prop)


def hod(x, y, s=1, expr="smile", pose="stand", flip=False, prop=None):
    return wperson(x, y, s, "#e2b896", "#5a4a3a", "messy", "#7a7a8a", "#4a4a5a", "#2a201b", expr, pose, flip, head_extra=blindfold, kind="hod", prop=prop)


def heimdall(x, y, s=1, expr="determined", pose="stand", flip=False, prop=None):
    return wperson(x, y, s, "#9a6a4a", "#1a1410", "short", "#e1b13c", "#b8862f", "#5a3a22", expr, pose, flip, head_extra=gold_helm,
                   back_extra=cape("#e9eef4", "#b8c8dc", 5.2), belt="#5a3a22", kind="heimdall", prop=prop or horn_prop)


def skadi(x, y, s=1, expr="angry", pose="stand", flip=False, prop=None):
    return wperson(x, y, s, "#f0d4c0", "#f2f4f6", "long", "#8ab0c8", "#4a6a7a", "#eef2f5", expr, pose, flip, female=True, head_extra=fur_hood,
                   back_extra=cape("#eef2f5", "#c4ccd4", 5.0), belt="#4a3222", kind="skadi", prop=prop)


def angrboda(x, y, s=1, expr="neutral", pose="stand", flip=False, prop=None):
    return wperson(x, y, s, "#c9b8a8", "#5a1a14", "wavy", "#3a4a32", "#2a3024", "#1a1a1a", expr, pose, flip, female=True, robe=True,
                   collar="#6a7a4a", belt="#7a5a32", kind="angrboda", prop=prop, iris="#7a3a2a")


def hel(x, y, s=1, expr="neutral", pose="stand", flip=False, prop=None, age="adult", crown=True):
    hx = (lambda r: half_shadow(r) + hel_hair(r) + (iron_crown(r) if crown else "")) if age == "adult" else (lambda r: half_shadow(r) + hel_hair(r))
    if age == "kid":
        return wperson(x, y, s, "#f2e8e4", None, None, "#3a3f5a", "#22263a", "#1a1a1a", expr, pose, flip, female=True, child=True, head_extra=hx, kind="hel", prop=prop, iris="#5a8ab0")
    return wperson(x, y, s, "#f2e8e4", None, None, "#2a2f48", "#1a1e30", "#111", expr, pose, flip, female=True, robe=True, head_extra=hx,
                   back_extra=cape("#121520", "#3a4f6a", 5.8, 1.1), collar="#9fd8ff", kind="hel", prop=prop, iris="#5a8ab0")


def god(x, y, s=1, i=0, expr="neutral", pose="stand", flip=False, prop=None):
    """Background gods of Asgard."""
    looks = (("#e8b089", "#c9a24a", "short", "#6a3a7a", None), ("#d9a07a", "#3a2a22", "long", "#2a5a7a", "#3a2a22"),
             ("#efc3a0", "#8a8580", "short", "#7a2a2a", "#8a8580"), ("#f0cfb5", "#e6c06a", "wavy", "#b0506a", None),
             ("#c98d66", "#1a1410", "short", "#3a6a3a", "#1a1410"))
    sk, hr, st, cl, bd = looks[i % len(looks)]
    return wperson(x, y, s, sk, hr, st, cl, shade(cl, .6), "#1a1a1a", expr, pose, flip, female=(i % 5 == 3), beard=bd, belt="#e1b13c", kind="god", prop=prop)


def dwarf(x, y, s=1, i=0, expr="determined", pose="stand", flip=False, prop=None):
    beard = ("#c4461e", "#8a8580", "#3a2a22")[i % 3]
    return wperson(x, y, s, "#d9a07a", beard, "short", ("#6a4a32", "#4a5a3a", "#5a3a4a")[i % 3], "#3a2a22", "#1a1a1a", expr, pose, flip, child=True, beard=beard, kind="dwarf", prop=prop)


def builder(x, y, s=1, expr="smile", pose="stand", flip=False, prop=None):
    return wperson(x, y, s, "#c9a080", "#4a3a2a", "short", "#7a5a3a", "#4a3a2a", "#2a201b", expr, pose, flip, beard="#4a3a2a", belt="#3a2a1a", kind="builder", prop=prop)


def hymir(x, y, s=1, expr="shock", pose="stand", flip=False, prop=None):
    return wperson(x, y, s, "#b8c4cc", "#eef2f5", "messy", "#4a5a6a", "#3a4450", "#1a1a1a", expr, pose, flip, beard="#eef2f5", kind="hymir", prop=prop)


def ghost(x, y, s=1, i=0, flip=False):
    """A pale soul of the dead (unrigged, translucent)."""
    b = path("M-70,-260 Q-80,-340 0,-345 Q80,-340 70,-260 L80,-40 Q60,0 40,-20 Q20,10 0,-20 Q-20,10 -40,-20 Q-60,0 -80,-40 Z", "#d8e6f2", 'opacity=".55"')
    b += f'<circle cx="-24" cy="-280" r="9" fill="{INK}" opacity=".6"/><circle cx="24" cy="-280" r="9" fill="{INK}" opacity=".6"/>'
    return g(b, x, y, s, flip=flip)


# ---------- creatures ----------
def wolf(x, y, s=1, expr="happy", flip=False, pup=False, bound=False, jaws=False, col=WOLF):
    """Fenrir side-on, facing right, feet at y. expr: happy (tongue out), angry (snarl), sad, sly."""
    sh, lt = shade(col, .75), tint(col, .45)
    b = ""
    # tail: bushy, swept up, a pale tip
    b += path("M-310,-340 C-430,-350 -520,-430 -560,-540 C-500,-500 -470,-500 -445,-505 C-470,-450 -430,-420 -385,-420 C-410,-385 -370,-350 -310,-300 Z", col)
    b += flat("M-560,-540 C-520,-505 -490,-505 -470,-505 C-500,-520 -530,-525 -560,-540 Z", lt, .9)
    def hind(dx, c):   # a dog's hind leg: thigh, the stifle forward, the hock back, the paw
        return path(f"M{dx - 330},-320 Q{dx - 365},-200 {dx - 285},-160 L{dx - 305},-92 L{dx - 285},-22 Q{dx - 292},8 {dx - 252},8 L{dx - 196},8 "
                    f"Q{dx - 178},-10 {dx - 214},-24 L{dx - 232},-92 L{dx - 190},-172 Q{dx - 150},-250 {dx - 180},-320 Z", c)
    def fore(dx, c):   # a front leg: elbow, a straight forearm, the wrist, the paw
        return path(f"M{dx + 30},-300 Q{dx + 18},-205 {dx + 48},-150 L{dx + 44},-40 Q{dx + 38},-18 {dx + 48},-8 Q{dx + 46},8 {dx + 82},8 L{dx + 136},8 "
                    f"Q{dx + 152},-8 {dx + 120},-22 L{dx + 104},-42 L{dx + 110},-162 Q{dx + 130},-232 {dx + 120},-300 Z", c)
    b += hind(70, sh) + fore(70, sh) + hind(0, col) + fore(0, col)
    # body: a deep chest, the belly tucked up, a ridge of fur on the back
    b += path("M-345,-320 Q-345,-445 -140,-450 L120,-458 Q265,-458 305,-350 L305,-300 Q285,-196 165,-180 Q70,-176 25,-214 Q-80,-246 -205,-226 Q-335,-214 -345,-320 Z", col)
    b += flat("M-320,-260 Q-220,-232 -120,-238 Q-40,-232 30,-205 Q-60,-222 -200,-212 Q-300,-214 -320,-260 Z", lt, .7)
    b += flat("M-130,-450 L120,-458 Q205,-458 250,-415 Q70,-405 -110,-425 Z", tint(col, .2), .7)
    b += flat("M205,-330 L250,-262 L222,-268 L238,-212 L204,-238 L196,-190 L170,-226 L150,-186 L140,-235 Q170,-300 205,-330 Z", lt, .95)   # chest ruff
    b += "".join(f'<path d="M{x0},-410 l22,32" stroke="{sh}" stroke-width="6" stroke-linecap="round"/>' for x0 in (-230, -150, -70, 10, 90))
    b += "".join(f'<path d="M{x0},-300 q14,22 6,44" fill="none" stroke="{sh}" stroke-width="5" stroke-linecap="round" opacity=".7"/>' for x0 in (-260, -200))
    b += f'<path d="M-335,-345 Q-255,-395 -190,-320 Q-160,-268 -196,-224" fill="none" stroke="{sh}" stroke-width="7" stroke-linecap="round"/>'   # the thigh
    b += f'<path d="M40,-290 Q70,-240 60,-205" fill="none" stroke="{sh}" stroke-width="6" stroke-linecap="round"/>'   # the shoulder
    # head
    hx, hy = 330, -420
    b += path(f"M{hx - 120},{hy + 60} Q{hx - 140},{hy - 70} {hx - 40},{hy - 100} L{hx - 70},{hy - 230} L{hx + 10},{hy - 120} L{hx + 40},{hy - 115} L{hx + 50},{hy - 230} L{hx + 100},{hy - 100} "
              f"Q{hx + 150},{hy - 70} {hx + 170},{hy - 20} L{hx + 300},{hy + 20} Q{hx + 330},{hy + 60} {hx + 290},{hy + 90} L{hx + 140},{hy + 110} Q{hx},{hy + 170} {hx - 120},{hy + 60} Z", col)
    b += flat(f"M{hx + 150},{hy + 40} L{hx + 290},{hy + 50} Q{hx + 300},{hy + 80} {hx + 270},{hy + 90} L{hx + 140},{hy + 105} Z", lt, .9)
    b += path(f"M{hx - 50},{hy - 190} L{hx - 30},{hy - 120} L{hx},{hy - 125} Z", "#e7a0a0") + path(f"M{hx + 55},{hy - 190} L{hx + 50},{hy - 115} L{hx + 80},{hy - 110} Z", "#e7a0a0")
    b += ell(hx + 300, hy + 32, 24, 18, INK)
    # eye
    ex, ey = hx + 70, hy - 30
    er = 34 if pup else 24
    if expr in ("happy", "sad"):
        b += ell(ex, ey, er, er * 1.1, "#fff") + ell(ex + 6, ey + 4, er * .62, er * .7, "#e0a83a") + ell(ex + 8, ey + 6, er * .32, er * .38, INK) + dot(ex, ey - 8, er * .2, er * .2, "#fff")
        if expr == "sad":
            b += f'<path d="M{ex - 40},{ey - 40} L{ex + 30},{ey - 56}" stroke="{INK}" stroke-width="10" stroke-linecap="round"/>'
    else:   # angry / sly: a narrowed eye under a heavy brow
        b += path(f"M{ex - er},{ey} Q{ex},{ey - er * .9} {ex + er * 1.2},{ey - 4} Q{ex},{ey + er * .5} {ex - er},{ey} Z", "#ffd84a")
        b += ell(ex + 6, ey - 4, er * .25, er * .4, INK)
        b += f'<path d="M{ex - 50},{ey - 50} L{ex + 40},{ey - 22}" stroke="{INK}" stroke-width="12" stroke-linecap="round"/>'
    # mouth
    if jaws:
        b += path(f"M{hx + 140},{hy + 100} L{hx + 310},{hy + 170} Q{hx + 230},{hy + 240} {hx + 80},{hy + 170} Z", col)
        b += path(f"M{hx + 150},{hy + 95} L{hx + 300},{hy + 150} L{hx + 100},{hy + 150} Z", "#8a2030")
        b += "".join(f'<path d="M{hx + 170 + k * 34},{hy + 98 + k * 9} l8,26 l10,-22 Z" fill="#fff" stroke="{INK}" stroke-width="3"/>' for k in range(4))
    elif expr == "happy":
        b += f'<path d="M{hx + 150},{hy + 95} Q{hx + 220},{hy + 120} {hx + 290},{hy + 92}" fill="none" stroke="{INK}" stroke-width="7" stroke-linecap="round"/>'
        b += path(f"M{hx + 190},{hy + 105} Q{hx + 200},{hy + 190} {hx + 240},{hy + 180} Q{hx + 260},{hy + 140} {hx + 245},{hy + 104} Z", "#e7837a")
    elif expr == "angry":
        b += path(f"M{hx + 140},{hy + 92} L{hx + 295},{hy + 90} L{hx + 280},{hy + 118} L{hx + 150},{hy + 120} Z", "#8a2030")
        b += "".join(f'<path d="M{hx + 160 + k * 30},{hy + 92} l8,20 l8,-20 Z" fill="#fff" stroke="{INK}" stroke-width="3"/>' for k in range(4))
        b += f'<path d="M{hx + 180},{hy + 10} q30,-20 60,0" fill="none" stroke="{sh}" stroke-width="7"/>'
    else:
        b += f'<path d="M{hx + 150},{hy + 100} Q{hx + 220},{hy + 92} {hx + 290},{hy + 95}" fill="none" stroke="{INK}" stroke-width="7" stroke-linecap="round"/>'
    if bound:
        b += "".join(f'<path d="M{a},-470 Q{a + 40},-300 {a - 10},-150" fill="none" stroke="{RIBBON}" stroke-width="40" opacity=".35"/>'
                     f'<path d="M{a},-470 Q{a + 40},-300 {a - 10},-150" fill="none" stroke="#fff" stroke-width="10"/>' for a in (-200, 0, 180))
        b += f'<path d="M{hx - 60},{hy - 60} Q{hx + 60},{hy + 160} {hx + 230},{hy + 60}" fill="none" stroke="#fff" stroke-width="10"/>'
    if pup:   # a pup: rounder, bigger head
        b = f'<g transform="translate(0,0) scale(1)">{b}</g>'
    return prop_fig(g(b, x, y, s, flip=flip), "breathe", s)


def pup(x, y, s=1, expr="happy", flip=False):
    """Fenrir as a puppy: a chubby little wolf with a big head and big eyes."""
    col, sh, lt = WOLF, WOLF_D, WOLF_L
    b = path("M-150,-110 Q-240,-120 -260,-210 Q-200,-180 -170,-185 Z", col)
    b += path("M-170,-90 Q-180,-220 -40,-230 Q90,-235 120,-150 Q120,-60 40,-50 L-120,-50 Q-180,-55 -170,-90 Z", col)
    b += flat("M-150,-70 Q-20,-40 100,-80 Q40,-60 -120,-60 Z", lt, .8)
    for lx in (-130, -60, 30, 90):
        b += path(f"M{lx - 20},-80 L{lx - 22},-8 Q{lx - 24},6 {lx},6 L{lx + 22},6 Q{lx + 24},-6 {lx + 16},-12 L{lx + 18},-80 Z", col if lx in (-130, 30) else sh)
    hx, hy = 130, -250
    b += path(f"M{hx - 120},{hy + 30} Q{hx - 140},{hy - 110} {hx - 50},{hy - 120} L{hx - 90},{hy - 230} L{hx - 10},{hy - 130} L{hx + 30},{hy - 130} L{hx + 70},{hy - 230} L{hx + 80},{hy - 110} "
              f"Q{hx + 140},{hy - 90} {hx + 140},{hy - 20} L{hx + 210},{hy + 10} Q{hx + 230},{hy + 50} {hx + 190},{hy + 70} L{hx + 90},{hy + 80} Q{hx - 20},{hy + 130} {hx - 120},{hy + 30} Z", col)
    b += flat(f"M{hx + 100},{hy + 20} L{hx + 200},{hy + 30} Q{hx + 210},{hy + 60} {hx + 185},{hy + 68} L{hx + 90},{hy + 76} Z", lt, .9)
    b += path(f"M{hx - 70},{hy - 200} L{hx - 40},{hy - 130} L{hx - 10},{hy - 135} Z", "#e7a0a0") + path(f"M{hx + 60},{hy - 200} L{hx + 55},{hy - 125} L{hx + 25},{hy - 130} Z", "#e7a0a0")
    b += ell(hx + 205, hy + 22, 18, 14, INK)
    for ex in (hx - 30, hx + 60):
        ey = hy - 40
        b += ell(ex, ey, 30, 34, "#fff") + ell(ex + 5, ey + 4, 21, 25, "#e0a83a") + ell(ex + 7, ey + 6, 11, 14, INK) + dot(ex - 3, ey - 8, 7, 7, "#fff")
    if expr == "happy":
        b += f'<path d="M{hx + 90},{hy + 70} Q{hx + 140},{hy + 90} {hx + 190},{hy + 66}" fill="none" stroke="{INK}" stroke-width="6" stroke-linecap="round"/>'
        b += path(f"M{hx + 120},{hy + 80} Q{hx + 128},{hy + 140} {hx + 158},{hy + 134} Q{hx + 170},{hy + 104} {hx + 160},{hy + 78} Z", "#e7837a")
        b += dot(hx - 60, hy + 20, 22, 12, "#e7837a", .5)
    else:
        b += f'<path d="M{hx + 90},{hy + 76} Q{hx + 140},{hy + 66} {hx + 190},{hy + 72}" fill="none" stroke="{INK}" stroke-width="6" stroke-linecap="round"/>'
    return prop_fig(g(b, x, y, s, flip=flip), "breathe", s)


def serpent_head(x, y, s=1, expr="angry", flip=False, col=SERPENT, neck=True, young=False):
    """Jormungandr's head rising, facing left; the neck curves down to y (the waterline)."""
    sh, lt = shade(col, .72), SERPENT_L
    b = ""
    if neck:
        b += path("M120,0 Q160,-260 40,-420 Q-40,-520 -10,-640 L110,-640 Q120,-540 180,-460 Q300,-280 300,0 Z", col)
        b += flat("M150,-20 Q190,-260 90,-420 Q50,-500 60,-600 L90,-600 Q100,-520 150,-450 Q250,-290 230,-20 Z", lt, .85)
        b += "".join(f'<path d="M{170 + k * 8},{-80 - k * 90} q40,-10 70,10" fill="none" stroke="{sh}" stroke-width="6"/>' for k in range(5))
    hx, hy = 40, -700
    b += path(f"M{hx + 120},{hy + 80} Q{hx + 150},{hy - 80} {hx + 20},{hy - 110} L{hx - 180},{hy - 90} Q{hx - 280},{hy - 70} {hx - 290},{hy} Q{hx - 280},{hy + 60} {hx - 180},{hy + 70} Q{hx},{hy + 130} {hx + 120},{hy + 80} Z", col)
    b += flat(f"M{hx - 280},{hy + 10} Q{hx - 150},{hy + 60} {hx + 60},{hy + 60} Q{hx - 40},{hy + 100} {hx - 180},{hy + 70} Q{hx - 260},{hy + 55} {hx - 280},{hy + 10} Z", lt, .9)
    # crest spines
    b += "".join(path(f"M{hx + 40 - k * 50},{hy - 100 + k * 4} l-20,-60 l-30,58 Z", "#c9a23a") for k in range(4))
    b += ell(hx - 250, hy - 30, 10, 6, INK)
    ex, ey = hx - 70, hy - 50
    if expr == "angry":
        b += path(f"M{ex - 40},{ey} Q{ex},{ey - 34} {ex + 40},{ey - 6} Q{ex},{ey + 22} {ex - 40},{ey} Z", "#ffd84a") + ell(ex + 4, ey - 4, 8, 18, INK)
        b += f'<path d="M{ex - 60},{ey - 40} L{ex + 40},{ey - 26}" stroke="{INK}" stroke-width="10" stroke-linecap="round"/>'
        b += path(f"M{hx - 280},{hy + 20} L{hx - 120},{hy + 36} L{hx - 140},{hy + 60} Z", "#8a2030")
        b += "".join(f'<path d="M{hx - 260 + k * 36},{hy + 20 + k * 3} l6,22 l8,-20 Z" fill="#fff" stroke="{INK}" stroke-width="3"/>' for k in range(3))
    else:
        b += ell(ex, ey, 34, 30, "#ffd84a") + ell(ex - 4, ey, 10, 22, INK) + dot(ex + 10, ey - 10, 7, 7, "#fff")
        b += f'<path d="M{hx - 280},{hy + 20} Q{hx - 200},{hy + 40} {hx - 120},{hy + 30}" fill="none" stroke="{INK}" stroke-width="6" stroke-linecap="round"/>'
        if young:
            b += path(f"M{hx - 290},{hy + 10} l-60,-14 l-12,-24 m12,24 l-14,24", "none") + f'<path d="M{hx - 290},{hy + 10} l-50,-6 l-14,-18 m14,18 l-12,20" fill="none" stroke="#c83a3a" stroke-width="6" stroke-linecap="round"/>'
    return prop_fig(g(b, x, y, s, flip=flip), "breathe", s)


def coils(x, y, s=1, n=3, col=SERPENT, gap=330):
    """Humps of the serpent's body breaking the water at y."""
    b = ""
    for i in range(n):
        cx = i * gap
        b += path(f"M{cx - 120},0 Q{cx - 120},-210 {cx},-210 Q{cx + 120},-210 {cx + 120},0 L{cx + 60},0 Q{cx + 60},-140 {cx},-140 Q{cx - 60},-140 {cx - 60},0 Z", col)
        b += "".join(path(f"M{cx - 40 + k * 40},-206 l-10,-40 l-20,40 Z", "#c9a23a") for k in range(3))
        b += flat(f"M{cx - 100},-20 Q{cx - 100},-180 {cx},-190 Q{cx - 80},-170 {cx - 80},-20 Z", SERPENT_L, .6)
    return g(b, x, y, s)


def sea(y, col="#1f4a6a", seed=3):
    import random
    r = random.Random(seed)
    b = rect(-20, y, W + 40, H - y + 20, col)
    b += "".join(f'<path d="M{x},{y + dy} q40,-22 80,0 q40,22 80,0" fill="none" stroke="{tint(col, .35)}" stroke-width="7" opacity="{r.uniform(.4, .8):.2f}" stroke-linecap="round"/>'
                 for x, dy in ((r.uniform(-50, W), r.uniform(20, H - y - 20)) for _ in range(26)))
    return b


def foam(x, y, w=260):
    """White water: a ring of splash around (x, y)."""
    import random
    r = random.Random(int(x + y))
    out = ""
    for k in range(int(w / 45)):
        dx = -w / 2 + k * 45 + r.uniform(-10, 10)
        hh = r.uniform(40, 110) * (1 - abs(dx) / w)
        out += path(f"M{x + dx - 34:.0f},{y + 10:.0f} Q{x + dx - 20:.0f},{y - hh:.0f} {x + dx + 6:.0f},{y - hh * 1.1:.0f} Q{x + dx + 30:.0f},{y - hh * .5:.0f} {x + dx + 34:.0f},{y + 10:.0f} Z", "#e8f4fb")
    return out + ell(x, y + 12, w * .55, 26, "#cfe8f6")


def world_serpent(x, y, rr=380):
    """The earth with the serpent wrapped around it, biting its own tail."""
    b = f'<circle cx="{x}" cy="{y}" r="{rr * 1.35}" fill="#5ab0ff" opacity=".1"/>' + ell(x, y, rr, rr, "#2e6fbf")
    b += path(f"M{x - rr * .7},{y - rr * .3} q{rr * .2},{-rr * .3} {rr * .5},{-rr * .2} q{rr * .1},{rr * .3} {-rr * .1},{rr * .5} q{-rr * .3},{rr * .1} {-rr * .4},{-rr * .3} Z", "#5aa05a")
    b += path(f"M{x + rr * .1},{y + rr * .1} q{rr * .4},{-rr * .2} {rr * .55},{rr * .1} q{-rr * .05},{rr * .4} {-rr * .35},{rr * .45} q{-rr * .25},{-rr * .2} {-rr * .2},{-rr * .55} Z", "#5aa05a")
    rs = rr * 1.12
    b += f'<circle cx="{x}" cy="{y}" r="{rs}" fill="none" stroke="{INK}" stroke-width="{rr * .2 + 14}"/><circle cx="{x}" cy="{y}" r="{rs}" fill="none" stroke="{SERPENT}" stroke-width="{rr * .2}"/>'
    b += f'<circle cx="{x}" cy="{y}" r="{rs + rr * .05}" fill="none" stroke="{SERPENT_L}" stroke-width="{rr * .05}" stroke-dasharray="{rr * .08} {rr * .12}" opacity=".7"/>'
    hx, hy = x + rs * math.cos(math.radians(-60)), y + rs * math.sin(math.radians(-60))
    b += g(path("M-90,-60 Q60,-90 120,0 Q60,80 -90,60 Q-130,0 -90,-60 Z", SERPENT) + ell(10, -25, 16, 12, "#ffd84a") + ell(14, -25, 5, 10, INK)
           + path("M-100,0 L-170,-30 L-170,30 Z", SERPENT), hx, hy, rr / 380, 30)
    return b


HORSE = "M-280,-60 Q-270,-180 -60,-185 L150,-185 Q250,-190 290,-300 L320,-400 Q340,-440 390,-430 L520,-350 Q545,-320 515,-300 L440,-290 Q400,-250 360,-170 L320,-80 Q290,0 200,-10 L-200,-10 Q-280,0 -280,-60 Z"
MANE = "M335,-425 Q260,-360 250,-230 L300,-240 Q305,-330 360,-405 Z"


def eight_legged(x, y, s=1, flip=False, foal=False, col=SLEIPNIR, gallop=False):
    """Sleipnir: a grey horse with eight legs (a foal with big eyes, or grown)."""
    sh = shade(col, .72)
    b = ""
    legs = (-220, -170, -120, -70, 110, 160, 210, 255)
    for i, lx in enumerate(legs):
        a = ((-25, 20, -10, 30, -20, 25, -5, 35)[i]) if gallop else ((-6, 4, -3, 6, -5, 5, -2, 6)[i])
        c = sh if i % 2 else col
        b += f'<path d="M{lx},-60 l{math.sin(math.radians(a)) * 250:.0f},{250}" stroke="{INK}" stroke-width="46" stroke-linecap="round"/><path d="M{lx},-60 l{math.sin(math.radians(a)) * 250:.0f},{250}" stroke="{c}" stroke-width="32" stroke-linecap="round"/>'
        b += ell(lx + math.sin(math.radians(a)) * 250, 196, 24, 12, "#3a3430")
    b += path(HORSE, col)
    b += flat("M-240,-60 Q-100,-20 200,-40 Q100,-20 -200,-25 Z", tint(col, .4), .8)
    b += path(MANE, "#e9edf2") + path("M-270,-130 Q-380,-70 -350,60 Q-320,-20 -260,-70 Z", "#e9edf2")
    b += path("M352,-415 L352,-490 L392,-425 Z", col) + f'<circle cx="505" cy="-325" r="7" fill="{INK}"/>'
    if foal:
        b += ell(405, -385, 22, 24, "#fff") + ell(410, -381, 13, 16, INK) + dot(402, -391, 5, 5, "#fff")
    else:
        b += ell(405, -385, 11, 11, INK)
    return prop_fig(g(b, x, y - 190 * s, s, flip=flip), "breathe", s)


def mare(x, y, s=1, flip=False, col="#f4efe6", mane="#15121a", stallion=False):
    """A horse; Loki's mare (white with a black mane and green eyes) or Svadilfari (the builder's stallion)."""
    if stallion:
        col, mane = "#3a2a22", "#15121a"
    sh = shade(col, .78)
    b = ""
    for i, (lx, a) in enumerate(((-200, -25), (-120, 20), (130, -15), (220, 30))):
        b += f'<path d="M{lx},-60 l{math.sin(math.radians(a)) * 250:.0f},{250}" stroke="{INK}" stroke-width="50" stroke-linecap="round"/><path d="M{lx},-60 l{math.sin(math.radians(a)) * 250:.0f},{250}" stroke="{col if i % 2 == 0 else sh}" stroke-width="36" stroke-linecap="round"/>'
    b += path(HORSE, col)
    b += path(MANE, mane) + path("M-270,-130 Q-380,-70 -350,60 Q-320,-20 -260,-70 Z", mane)
    b += path("M352,-415 L352,-490 L392,-425 Z", col) + f'<circle cx="505" cy="-325" r="7" fill="{INK}"/>'
    if not stallion:
        b += ell(405, -385, 16, 16, "#fff") + ell(408, -383, 10, 11, NARFI_IRIS) + ell(409, -383, 4, 6, INK)
        b += f'<path d="M390,-407 l-12,-10 M402,-411 l-6,-14" stroke="{INK}" stroke-width="5" stroke-linecap="round"/>'
    else:
        b += ell(405, -385, 11, 11, INK) + f'<path d="M385,-405 L425,-397" stroke="{INK}" stroke-width="7"/>'
    return prop_fig(g(b, x, y - 190 * s, s, flip=flip), "breathe", s)


def salmon(x, y, s=1, rot=0, flip=False):
    b = path("M-180,0 Q-60,-90 120,-30 L220,-80 L200,0 L220,80 L120,30 Q-60,90 -180,0 Z", "#d9806a")
    b += flat("M-160,10 Q-40,70 110,26 L120,30 Q-60,90 -170,6 Z", "#f4c4b0", .9)
    b += "".join(f'<circle cx="{dx}" cy="{dy}" r="6" fill="#5a3a3a"/>' for dx, dy in ((-40, -40), (0, -46), (40, -38), (-10, -25)))
    b += ell(-120, -14, 13, 13, "#fff") + ell(-118, -12, 8, 9, NARFI_IRIS) + ell(-117, -12, 3, 5, INK)
    return g(b, x, y, s, rot, flip)


def mjolnir(x, y, s=1, rot=0):
    return g(rect(-12, -10, 24, 190, "#6b4a2f", 4) + rect(-80, -100, 160, 100, "#8d949b", 10), x, y, s, rot)


def magic(x, y, rr=120):
    return hex_glow(x, y, rr, MAGIC)


def bowl(x, y, s=1):
    return g(path("M-110,0 Q0,110 110,0 Z", "#b8862f") + ell(0, 0, 110, 22, "#8ad46a", 'opacity=".9"'), x, y, s)


def snake_hang(x, y, s=1, drip=True):
    """A snake hanging from the rock above, venom gathering at its fangs."""
    b = path("M-20,-600 Q60,-480 -10,-360 Q-80,-240 10,-120 L50,-120 Q-40,-240 30,-360 Q100,-480 20,-600 Z", "#3a7a3a")
    b += path("M-30,-140 Q-50,-40 30,-20 Q90,-40 70,-140 Z", "#3a7a3a") + ell(0, -90, 9, 9, "#ffd84a") + ell(44, -90, 9, 9, "#ffd84a")
    if drip:
        b += "".join(f'<path d="M{20 + dx},{dy} q10,18 0,30 q-10,-12 0,-30 Z" fill="#8ad46a" stroke="{INK}" stroke-width="3"/>' for dx, dy in ((0, 0), (6, 70)))
    return g(b, x, y, s)


def stones3(x, y, s=1):
    return g("".join(path(f"M{dx - 120},0 Q{dx - 130},-150 {dx - 40},-170 L{dx + 60},-165 Q{dx + 130},-140 {dx + 120},0 Z", "#6a6460") for dx in (-380, 0, 380)), x, y, s)


def gate(x, y, s=1, col="#2a3048"):
    b = rect(-420, -700, 120, 700, col) + rect(300, -700, 120, 700, col) + path("M-460,-700 Q0,-900 460,-700 L460,-640 Q0,-830 -460,-640 Z", col)
    b += "".join(line(-300 + i * 75, -650, -300 + i * 75, 0, 16, "#4a5470") for i in range(9))
    return g(b, x, y, s)


def longship(x, y, s=1, col="#5a3a22", sail="#c8b48a", stripes="#7a1a22"):
    b = path("M-700,-60 Q-600,120 0,130 Q600,120 700,-60 L640,-80 Q500,40 0,40 Q-500,40 -640,-80 Z", col)
    b += path("M640,-80 Q720,-250 650,-320 Q610,-280 640,-260 Q680,-180 600,-90 Z", col)
    b += path("M-640,-80 Q-720,-200 -680,-260 Q-660,-200 -610,-110 Z", col)
    b += rect(-14, -700, 28, 740, "#4a3222")
    b += path("M-320,-660 L320,-660 Q360,-400 320,-160 L-320,-160 Q-360,-400 -320,-660 Z", sail)
    b += "".join(flat(f"M{-320 + i * 128},-660 l64,0 l0,500 l-64,0 Z", stripes, .8) for i in range(5))
    b += "".join(f'<circle cx="{-560 + i * 140}" cy="-10" r="44" fill="#b8862f" stroke="{INK}" stroke-width="6"/>' for i in range(9))
    return g(b, x, y, s)


def asgard(y=1050, col="#e1b13c", lit=True):
    """Golden halls of Asgard on the skyline."""
    b = ""
    for i, (x, w, h) in enumerate(((300, 260, 520), (620, 200, 380), (1000, 340, 700), (1400, 240, 460), (1760, 300, 600), (2120, 220, 420))):
        c = col if i % 2 == 0 else shade(col, .85)
        b += path(f"M{x - w / 2},{y} L{x - w / 2},{y - h} L{x},{y - h - w * .7} L{x + w / 2},{y - h} L{x + w / 2},{y} Z", c)
        b += flat(f"M{x},{y - h - w * .7} L{x + w / 2},{y - h} L{x + w / 2},{y} L{x + w * .15},{y} Z", shade(c, .78), .7)
        if lit:
            b += "".join(rect(x - w * .3 + k * w * .25, y - h + 60, w * .12, h * .22, "#fff3c4", 6) for k in range(3))
    return b


def rainbow(x0=0, y0=1350, x1=2400, y1=700):
    cols = ("#e85a5a", "#f4a63a", "#f4e04a", "#5ac05a", "#5ab0e0", "#7a5ad0")
    return "".join(f'<path d="M{x0},{y0} Q{(x0 + x1) / 2},{y1 - 400 + i * 30} {x1},{y1 + i * 30}" fill="none" stroke="{c}" stroke-width="32" opacity=".55"/>' for i, c in enumerate(cols))


def mist(seed=3, n=9, y0=600, col="#cfe0ee"):
    import random
    r = random.Random(seed)
    return "".join(f'<ellipse cx="{r.uniform(-100, W + 100):.0f}" cy="{r.uniform(y0, H):.0f}" rx="{r.uniform(300, 700):.0f}" ry="{r.uniform(40, 110):.0f}" fill="{col}" opacity="{r.uniform(.08, .2):.2f}"/>' for _ in range(n))


def hearth(x, y, s=1, lit=True):
    b = rect(-260, -60, 520, 60, "#6a6460", 8) + "".join(path(f"M{dx - 40},-60 Q{dx},-90 {dx + 40},-60 Z", "#5a4a3a") for dx in (-120, -40, 40, 120))
    if lit:
        b = glow(0, -200, 420, "#ffb347", .18) + b
        b += path("M-120,-60 Q-150,-220 -40,-320 Q-40,-220 0,-200 Q20,-300 90,-360 Q160,-220 120,-60 Z", "#ff9a3a") + flat("M-60,-70 Q-70,-170 0,-230 Q60,-170 50,-70 Z", "#ffe27a")
    return g(b, x, y, s)


def dot(cx, cy, rx, ry, fill, op=1):
    return f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="{fill}" opacity="{op}"/>'


def glow(x, y, rr, col, op=.16):
    return f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{rr:.0f}" fill="{col}" opacity="{op}"/>'
