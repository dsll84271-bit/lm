"""The cast of "What if Wanda was your mother?", drawn with the Doom film's kit (bornas/doom/art/kit.py).

wperson() is kit.person() with what this cast needs: more hair styles (wavy, messy, spiky, slick, bun),
headwear drawn inside the head joint (so it turns and blinks with the face), capes drawn behind the body
inside the lean joint, eyelashes, and a child build (a bigger head and eyes on a small body).
Every character below is one function, so they look the same in every scene.
"""
import math
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "doom" / "art"))
from kit import *  # noqa: E402,F401,F403
from kit import _light  # noqa: E402

# ---------- palette ----------
WANDA_HAIR = "#7b2a1e"
WANDA_RED = "#b3122a"
SCARLET = "#d01c3a"
HEX = "#ff2d55"           # chaos magic
HEX_L = "#ff9ab0"
VISION_RED = "#c83a3a"
VISION_GREEN = "#2f7a4f"
VISION_GOLD = "#e1b13c"
BILLY_HAIR = "#2a1f1a"
TOMMY_HAIR = "#eef1f4"
PIETRO_HAIR = "#d9dee4"
SKIN_W = "#f0c4a2"
SKIN_K = "#efbf98"


def _hair(r, style, col, lt):
    """(behind the head, over the head) svg for a hair style, head centred at 0,0, radius r."""
    back, top = "", ""
    sh = shade(col, .7)
    if style == "wavy":   # long, full, side-parted waves past the shoulders
        back = path(f"M{-r * 1.15},{-r * .4} Q{-r * 1.55},{r * .9} {-r * 1.3},{r * 1.7} Q{-r * 1.55},{r * 2.1} {-r * 1.2},{r * 2.6} "
                    f"Q{-r * .9},{r * 2.35} {-r * .7},{r * 2.7} L{r * .7},{r * 2.7} Q{r * .9},{r * 2.35} {r * 1.2},{r * 2.6} "
                    f"Q{r * 1.55},{r * 2.1} {r * 1.3},{r * 1.7} Q{r * 1.55},{r * .9} {r * 1.15},{-r * .4} Z", col)
        back += flat(f"M{-lt * r * .7},{-r * .1} Q{-lt * r * 1.4},{r * 1.2} {-lt * r * 1.15},{r * 2.55} L{-lt * r * .75},{r * 2.6} Q{-lt * r * 1.0},{r * 1.3} {-lt * r * .7},{-r * .1} Z", sh, .85)
        top = path(f"M{-r * 1.1},{r * .15} Q{-r * 1.25},{-r * 1.2} {-r * .1},{-r * 1.22} Q{r * 1.15},{-r * 1.28} {r * 1.12},{-r * .05} "
                   f"Q{r * .95},{-r * .55} {r * .55},{-r * .62} Q{r * .1},{-r * .35} {-r * .55},{-r * .78} Q{-r * .75},{-r * .3} {-r * 1.1},{r * .15} Z", col)
        top += f'<path d="M{-r * .55},{-r * .78} Q{-r * .2},{-r * 1.05} {r * .3},{-r * 1.12}" fill="none" stroke="{sh}" stroke-width="{LW * .8}" stroke-linecap="round"/>'
        top += strands(r, sh, (-.75, -.4, .45, .8)) + hair_shine(r, lt)
    elif style == "messy":   # short, tufts on top
        top = path(f"M{-r * 1.05},{-r * .05} Q{-r * 1.2},{-r * 1.0} {-r * .6},{-r * 1.2} L{-r * .45},{-r * 1.45} L{-r * .2},{-r * 1.22} "
                   f"L{r * .05},{-r * 1.5} L{r * .3},{-r * 1.22} L{r * .6},{-r * 1.4} L{r * .7},{-r * 1.12} Q{r * 1.2},{-r * .9} {r * 1.06},{-r * .05} "
                   f"Q{r * .9},{-r * .5} {r * .55},{-r * .55} L{r * .35},{-r * .35} L{r * .1},{-r * .62} L{-r * .2},{-r * .4} L{-r * .4},{-r * .66} Q{-r * .85},{-r * .5} {-r * 1.05},{-r * .05} Z", col)
        top += strands(r, sh, (-.55, -.15, .3)) + hair_shine(r, lt)
    elif style == "spiky":   # white, swept up and back
        top = path(f"M{-r * 1.05},{-r * .05} Q{-r * 1.25},{-r * .9} {-r * .9},{-r * 1.2} L{-r * 1.1},{-r * 1.55} L{-r * .45},{-r * 1.35} L{-r * .4},{-r * 1.75} "
                   f"L{r * .1},{-r * 1.38} L{r * .4},{-r * 1.7} L{r * .6},{-r * 1.25} L{r * 1.15},{-r * 1.35} Q{r * 1.2},{-r * .8} {r * 1.06},{-r * .05} "
                   f"Q{r * .8},{-r * .55} {r * .3},{-r * .6} Q{-r * .3},{-r * .55} {-r * 1.05},{-r * .05} Z", col)
        top += strands(r, shade(col, .82), (-.5, 0, .45)) + hair_shine(r, lt, "#ffffff", .5)
    elif style == "slick":   # swept straight back
        top = path(f"M{-r * 1.04},{-r * .1} Q{-r * 1.12},{-r * 1.25} {r * .1},{-r * 1.25} Q{r * 1.3},{-r * 1.2} {r * 1.04},{-r * .1} "
                   f"Q{r * .7},{-r * .8} {r * .1},{-r * .82} Q{-r * .6},{-r * .78} {-r * 1.04},{-r * .1} Z", col)
        top += "".join(f'<path d="M{a * r:.1f},{-r * .85:.1f} Q{(a + .25) * r:.1f},{-r * 1.1:.1f} {(a + .6) * r:.1f},{-r * 1.15:.1f}" fill="none" stroke="{shade(col, .8)}" stroke-width="{LW * .6}" stroke-linecap="round"/>' for a in (-.8, -.4, 0))
        top += hair_shine(r, lt, "#ffffff", .45)
    elif style == "bun":     # pulled back into a bun
        back = f'<circle cx="{r * .15}" cy="{-r * 1.15}" r="{r * .5}" fill="{col}" stroke="{INK}" stroke-width="{LW}"/>'
        top = path(f"M{-r * 1.05},{-r * .05} Q{-r * 1.1},{-r * 1.15} 0,{-r * 1.15} Q{r * 1.1},{-r * 1.15} {r * 1.05},{-r * .05} Q{r * .6},{-r * .78} 0,{-r * .8} Q{-r * .6},{-r * .78} {-r * 1.05},{-r * .05} Z", col)
        top += strands(r, sh, (-.5, 0, .5)) + hair_shine(r, lt)
    elif style == "long":
        back = path(f"M{-r * 1.1},{-r * .3} Q{-r * 1.4},{r * 2.0} {-r * 1.2},{r * 2.4} L{r * 1.2},{r * 2.4} Q{r * 1.4},{r * 2.0} {r * 1.1},{-r * .3} Z", col)
        top = path(f"M{-r * 1.08},{-r * .1} Q{-r * 1.1},{-r * 1.25} 0,{-r * 1.2} Q{r * 1.1},{-r * 1.25} {r * 1.08},{-r * .1} Q{r * .5},{-r * .75} 0,{-r * .8} Q{-r * .5},{-r * .75} {-r * 1.08},{-r * .1} Z", col)
        top += strands(r, sh) + hair_shine(r, lt)
    elif style == "short":
        top = path(f"M{-r * 1.04},{-r * .15} Q{-r * 1.1},{-r * 1.2} 0,{-r * 1.18} Q{r * 1.1},{-r * 1.2} {r * 1.04},{-r * .15} Q{r * .7},{-r * .7} {r * .2},{-r * .72} Q{-r * .5},{-r * .62} {-r * 1.04},{-r * .15} Z", col)
        top += strands(r, sh, (-.7, -.35, 0, .35)) + hair_shine(r, lt)
    elif style == "tuft":   # a baby's single curl
        top = path(f"M{-r * .2},{-r * .95} q{r * .25},{-r * .45} {r * .45},{-r * .05} q{-r * .15},{-r * .05} {-r * .2},{r * .15} Z", col)
    return back, top


def _locks(r, style, col, lt):
    """Long hair falling in front of the shoulders (drawn over the torso, under the arms)."""
    if style not in ("wavy", "long"):
        return ""
    sh = shade(col, .72)
    out = ""
    for sx in (-1, 1):
        x0, x1 = sx * r * .78, sx * r * 1.22
        if style == "wavy":
            d = (f"M{x0:.1f},{r * .2:.1f} Q{sx * r * .7:.1f},{r * 1.3:.1f} {sx * r * .95:.1f},{r * 1.8:.1f} Q{sx * r * .75:.1f},{r * 2.2:.1f} {sx * r * 1.0:.1f},{r * 2.55:.1f} "
                 f"Q{sx * r * 1.25:.1f},{r * 2.3:.1f} {sx * r * 1.4:.1f},{r * 2.5:.1f} Q{sx * r * 1.45:.1f},{r * 1.9:.1f} {sx * r * 1.3:.1f},{r * 1.55:.1f} Q{sx * r * 1.5:.1f},{r * .9:.1f} {x1:.1f},{r * .1:.1f} Z")
        else:
            d = f"M{x0:.1f},{r * .2:.1f} L{sx * r * .82:.1f},{r * 2.4:.1f} L{sx * r * 1.35:.1f},{r * 2.4:.1f} L{x1:.1f},{r * .1:.1f} Z"
        out += path(d, col)
        out += f'<path d="M{sx * r * 1.0:.1f},{r * .5:.1f} Q{sx * r * .95:.1f},{r * 1.5:.1f} {sx * r * 1.15:.1f},{r * 2.2:.1f}" fill="none" stroke="{sh}" stroke-width="{LW * .7}" stroke-linecap="round"/>'
    return out


def lashes(r, eye_k=.13):
    eg, ey, er = r * .38, r * .08, r * eye_k
    out = ""
    for sx in (-1, 1):
        x0, y0 = sx * (eg + er * 1.05), ey - er * .55
        out += f'<path d="M{x0:.1f},{y0:.1f} l{sx * er * .55:.1f},{-er * .45:.1f} M{x0 - sx * er * .25:.1f},{y0 - er * .3:.1f} l{sx * er * .35:.1f},{-er * .6:.1f}" stroke="{INK}" stroke-width="{LW * .6}" stroke-linecap="round"/>'
    return out


def wperson(x, y, s=1, skin=SKIN, hair="#5a3a28", hair_style="short", cloth="#6a6a8a", pants="#3b3430", shoes="#2a201b",
            expr="neutral", pose="stand", flip=False, robe=False, child=False, female=False, head_extra=None, back_extra=None,
            front_extra=None, prop=None, ears=True, iris="#3b2a1f", beard=None, sleeve=None, kind="person", r=90, collar=None, belt=None):
    """A rigged figure. head_extra(r) / back_extra(r, tw) / front_extra(r, tw) return svg in figure coordinates."""
    tw = r * 1.55 if not child else r * 1.25
    lt = _light(flip)
    m = new_fig(kind, r, None, flip, lt)
    m["s"] = s
    hb, ht = _hair(r, hair_style, hair, lt) if hair and hair_style else ("", "")
    back, front, hands = "", "", ((0, 0), (0, 0))
    if child:   # a short body: shorter limbs, same rig
        P = POSES[pose] if isinstance(pose, str) else pose
        m["pose"], m["pose_name"] = P, pose if isinstance(pose, str) else "custom"
        hem = r * 2.7
        for side, k in ((-1, "L"), (1, "R")):
            a1, a2 = P["leg" + k]
            back += rig_leg(m, k, side * tw * .42, hem - r * .3, a1, a2, r * 1.05, r * 1.0, r * .55, pants, shoes, lt, side)
        hl = []
        for side, k in ((-1, "L"), (1, "R")):
            a1, a2 = P["arm" + k]
            sv, hxy = rig_arm(m, k, side * tw * .8, r * 1.35, a1, a2, r * .95, r * .85, r * .45, sleeve or cloth, skin, lt, r * .3)
            front += sv; hl.append(hxy)
        hands = tuple(hl)
        m["waist"] = (0, round(hem - r * .3, 1))
    elif pose:
        hem = r * 3.6 if not robe else r * 4.6
        back, front, hands = body(m, r, tw, pose, cloth, cloth if robe else pants, skin, shoes, sleeve=sleeve)
    hem = (r * 2.7 if child else r * 3.6) if not robe else r * 4.6
    up = ""
    if back_extra:
        up += back_extra(r, tw)
    up += hb
    up += torso_d(tw, r * 1.0, hem, cloth, lt, robe=robe)
    if collar:
        up += path(f"M{-r * .55},{r * .98} L0,{r * 1.55} L{r * .55},{r * .98} L{r * .3},{r * .98} L0,{r * 1.3} L{-r * .3},{r * .98} Z", collar)
    if belt:
        up += rect(-tw * (1.02 if not robe else 1.05), hem * .78, tw * (2.04 if not robe else 2.1), r * .28, belt, 6)
    if front_extra:
        up += front_extra(r, tw)
    if hair and hair_style:
        up += _locks(r, hair_style, hair, lt)
    up += front
    up += rect(-r * .3, r * .7, r * .6, r * .45, skin, 10)
    hd = face_d(m, r, expr, skin, lt, eye_k=.17 if child else .14 if female else .13, blush=child, nose=True, ears=ears, iris=iris,
                jaw=.92 if female else 1.0)
    if female or child:
        hd += lashes(r, .17 if child else .14) if female else ""
    if beard:
        hd += path(f"M{-r * .95},{r * .05} Q{-r * .9},{r * 1.45} 0,{r * 1.55} Q{r * .9},{r * 1.45} {r * .95},{r * .05} Q{r * .6},{r * .65} 0,{r * .62} Q{-r * .6},{r * .65} {-r * .95},{r * .05} Z", beard)
    hd += ht
    if head_extra:
        hd += head_extra(r)
    if child:   # a bigger head on a small body
        hd = f'<g transform="translate(0,{-r * .28:.1f}) scale(1.28)">{hd}</g>'
    up += joint(m, "head", 0, (0, r * .95), hd)
    if prop:
        up += prop(hands); m["props"] = True
    m.setdefault("waist", (0, round(hem - r * .3, 1)))
    b = back + joint(m, "lean", 0, m["waist"], up)
    return f'<g id="{m["pid"]}-pos">' + g(b, x, y, s, flip=flip) + '</g>'


def feet_y(y_feet, s, r=90, child=False):
    """Head-centre y for a figure whose shoes touch y_feet."""
    return y_feet - s * r * (4.85 if child else 6.45)


# ---------- headwear and capes ----------
def crown(r, col=WANDA_RED):
    """The Scarlet Witch's headpiece: a band over the brow rising to a tall point."""
    c = path(f"M{-r * 1.02},{-r * .32} Q{-r * .6},{-r * .62} {-r * .32},{-r * .66} L{-r * .2},{-r * 1.15} L{-r * .06},{-r * .8} L0,{-r * 1.62} "
             f"L{r * .06},{-r * .8} L{r * .2},{-r * 1.15} L{r * .32},{-r * .66} Q{r * .6},{-r * .62} {r * 1.02},{-r * .32} "
             f"L{r * .98},{-r * .5} Q{r * .55},{-r * .86} 0,{-r * .9} Q{-r * .55},{-r * .86} {-r * .98},{-r * .5} Z", col)
    c += flat(f"M0,{-r * 1.55} L{r * .06},{-r * .82} L{r * .18},{-r * 1.1} L{r * .3},{-r * .68} Q{r * .6},{-r * .64} {r * .95},{-r * .38} L{r * .92},{-r * .48} Q{r * .5},{-r * .8} 0,{-r * .84} Z", shade(col, .7), .8)
    return c


def headband(r, col=SCARLET):
    """A red band with a small point (the son's version of the crown)."""
    return path(f"M{-r * 1.02},{-r * .38} Q0,{-r * .78} {r * 1.02},{-r * .38} L{r * 1.0},{-r * .54} Q{r * .3},{-r * .86} {r * .08},{-r * .88} L0,{-r * 1.18} L{-r * .08},{-r * .88} Q{-r * .3},{-r * .86} {-r * 1.0},{-r * .54} Z", col)


def gem(r):
    """Vision's forehead stone and the lines of his synthetic head."""
    out = f'<path d="M0,{-r * .78} L{r * .14},{-r * .6} L0,{-r * .42} L{-r * .14},{-r * .6} Z" fill="#f6d44a" stroke="{INK}" stroke-width="{LW * .7}"/>'
    out += f'<path d="M{-r * .05},{-r * .7} l{r * .06},{-r * .04}" stroke="#fff" stroke-width="{LW * .6}" stroke-linecap="round"/>'
    out += f'<circle cx="0" cy="{-r * .6}" r="{r * .5}" fill="#f6d44a" opacity=".12"/>'
    for sx in (-1, 1):
        out += f'<path d="M{sx * r * .22},{-r * .98} Q{sx * r * .6},{-r * .55} {sx * r * .62},{r * .1}" fill="none" stroke="{shade(VISION_RED, .7)}" stroke-width="{LW * .7}" stroke-linecap="round"/>'
    return out


def goggles(r):
    out = rect(-r * 1.05, -r * .78, r * 2.1, r * .16, "#2a2e33", 6)
    for sx in (-1, 1):
        out += f'<ellipse cx="{sx * r * .4}" cy="{-r * .72}" rx="{r * .3}" ry="{r * .2}" fill="#6be3a0" stroke="{INK}" stroke-width="{LW * .8}"/>'
        out += f'<path d="M{sx * r * .4 - r * .12},{-r * .78} l{r * .1},{-r * .05}" stroke="#fff" stroke-width="{LW * .6}" stroke-linecap="round"/>'
    return out


def helmet(r, col="#b3122a", trim="#6b2f7a"):
    """A rounded war helmet with a face opening (the grandfather)."""
    out = path(f"M{-r * 1.18},{r * .2} Q{-r * 1.3},{-r * 1.45} 0,{-r * 1.45} Q{r * 1.3},{-r * 1.45} {r * 1.18},{r * .2} L{r * .9},{r * .25} "
               f"Q{r * .95},{-r * .62} 0,{-r * .62} Q{-r * .95},{-r * .62} {-r * .9},{r * .25} Z", col)
    out += flat(f"M{r * .4},{-r * 1.4} Q{r * 1.25},{-r * 1.2} {r * 1.15},{r * .15} L{r * .92},{r * .2} Q{r * .98},{-r * .6} {r * .35},{-r * .66} Z", shade(col, .7), .8)
    out += path(f"M{-r * .2},{-r * .66} L0,{-r * .38} L{r * .2},{-r * .66} Z", col)
    out += f'<path d="M{-r * .95},{-r * 1.0} Q0,{-r * 1.55} {r * .95},{-r * 1.0}" fill="none" stroke="{trim}" stroke-width="{LW * 1.6}"/>'
    return out


def cape(col, lining=None, length=5.6, flare=1.0):
    def f(r, tw):
        w = tw * 1.05
        out = path(f"M{-w * .9},{r * .95} Q{-w * (1.45 * flare)},{r * 3} {-w * (1.35 * flare)},{r * length} L{w * (1.35 * flare)},{r * length} "
                   f"Q{w * (1.45 * flare)},{r * 3} {w * .9},{r * .95} Z", lining or shade(col, .75))
        out += path(f"M{-w * .9},{r * .95} Q{-w * (1.4 * flare)},{r * 3} {-w * (1.3 * flare)},{r * length} L{-w * .95},{r * (length - .3)} Q{-w * 1.05},{r * 3} {-w * .6},{r * 1.0} Z", col)
        out += path(f"M{w * .9},{r * .95} Q{w * (1.4 * flare)},{r * 3} {w * (1.3 * flare)},{r * length} L{w * .95},{r * (length - .3)} Q{w * 1.05},{r * 3} {w * .6},{r * 1.0} Z", col)
        return out
    return f


def coat_tails(col):
    """A long open coat that falls past the knees (Wanda's)."""
    def f(r, tw):
        return (path(f"M{-tw * .95},{r * 1.3} L{-tw * 1.25},{r * 5.4} L{-tw * .35},{r * 5.2} L{-tw * .3},{r * 2.2} Z", col)
                + path(f"M{tw * .95},{r * 1.3} L{tw * 1.25},{r * 5.4} L{tw * .35},{r * 5.2} L{tw * .3},{r * 2.2} Z", col))
    return f


def bolt(col="#ffffff"):
    def f(r, tw):
        return path(f"M{-tw * .2},{r * 1.2} L{tw * .25},{r * 1.9} L{-tw * .05},{r * 2.0} L{tw * .3},{r * 2.9} L{-tw * .3},{r * 2.05} L{0},{r * 1.95} Z", col)
    return f


def both(*fs):
    return lambda *a: "".join(f(*a) for f in fs)


# ---------- the cast ----------
def wanda(x, y, s=1, expr="neutral", pose="stand", flip=False, look="witch", prop=None):
    """look: witch (crown, scarlet coat), classic (red and pink, short cape), home (sweater), young (Sokovia girl)."""
    if look == "witch":
        return wperson(x, y, s, SKIN_W, WANDA_HAIR, "wavy", WANDA_RED, "#5a0a18", "#3a0a12", expr, pose, flip, female=True,
                       head_extra=crown, back_extra=coat_tails("#8a0e22"), collar="#e04a64", belt="#5a0a18", kind="wanda", prop=prop)
    if look == "classic":
        return wperson(x, y, s, SKIN_W, WANDA_HAIR, "wavy", "#d0306a", "#b3122a", "#7a0a22", expr, pose, flip, female=True,
                       head_extra=crown, back_extra=cape("#b3122a", "#7a0a22", 4.4), kind="wanda", prop=prop)
    if look == "home":
        return wperson(x, y, s, SKIN_W, WANDA_HAIR, "wavy", "#c9506a", "#2f3a56", "#3a2a2a", expr, pose, flip, female=True,
                       collar="#f4e9d3", kind="wanda", prop=prop)
    if look == "young":   # a girl in Eastern Europe
        return wperson(x, y, s, SKIN_W, WANDA_HAIR, "long", "#6a4a7a", "#3b3a4a", "#2a201b", expr, pose, flip, female=True, child=True, kind="wanda", prop=prop)
    return wperson(x, y, s, SKIN_W, WANDA_HAIR, "wavy", WANDA_RED, "#5a0a18", "#3a0a12", expr, pose, flip, female=True, kind="wanda", prop=prop)


def vision(x, y, s=1, expr="neutral", pose="stand", flip=False, human=False, prop=None):
    if human:   # his human disguise
        return wperson(x, y, s, "#f0c8a8", "#6b4a32", "short", "#3a4a6a", "#2a3040", "#1a1a1a", expr, pose, flip, kind="vision", prop=prop, collar="#f4f4f4")
    return wperson(x, y, s, VISION_RED, None, None, VISION_GREEN, VISION_GREEN, "#1f5236", expr, pose, flip, ears=False, iris="#2c8a5a",
                   head_extra=gem, back_extra=cape(VISION_GOLD, "#b8862f", 5.2), collar=VISION_GOLD, belt=VISION_GOLD, kind="vision", prop=prop)


def billy(x, y, s=1, expr="neutral", pose="stand", flip=False, age="teen", prop=None):
    """age: kid (5-10), teen (plain clothes), hero (Wiccan: red cape and headband), adult (older, the emperor's robe)."""
    if age == "kid":
        return wperson(x, y, s, SKIN_K, BILLY_HAIR, "messy", "#c8323a", "#2a3a5a", "#2a201b", expr, pose, flip, child=True, kind="billy", prop=prop)
    if age == "teen":
        return wperson(x, y, s, SKIN_K, BILLY_HAIR, "messy", "#3a3f52", "#22283a", "#1a1a1a", expr, pose, flip, kind="billy", prop=prop, collar="#c8323a")
    if age == "adult":
        return wperson(x, y, s, SKIN_K, BILLY_HAIR, "messy", "#2a2a3e", "#1a1a2a", "#1a1a1a", expr, pose, flip, kind="billy", robe=True, prop=prop,
                       head_extra=headband, back_extra=cape(SCARLET, "#7a0a22", 5.6, 1.15), belt="#e1b13c")
    return wperson(x, y, s, SKIN_K, BILLY_HAIR, "messy", "#2a2a3e", "#1a1a2a", "#1a1a1a", expr, pose, flip, kind="billy", prop=prop,
                   head_extra=headband, back_extra=cape(SCARLET, "#7a0a22", 5.0), belt=SCARLET)


def tommy(x, y, s=1, expr="neutral", pose="stand", flip=False, age="teen", prop=None):
    if age == "kid":
        return wperson(x, y, s, SKIN_K, TOMMY_HAIR, "spiky", "#2f7a4f", "#2a3a5a", "#2a201b", expr, pose, flip, child=True, kind="tommy", prop=prop)
    if age == "teen":
        return wperson(x, y, s, SKIN_K, TOMMY_HAIR, "spiky", "#5a6a3a", "#2a2f22", "#1a1a1a", expr, pose, flip, kind="tommy", prop=prop)
    return wperson(x, y, s, SKIN_K, TOMMY_HAIR, "spiky", "#22282e", "#22282e", "#e9edf2", expr, pose, flip, kind="tommy", prop=prop,
                   head_extra=goggles, front_extra=bolt("#e9edf2"), sleeve="#3a4048")


def baby(x, y, s=1, hair=BILLY_HAIR, blanket="#9fc3e8", expr="sleep", style="messy"):
    """A swaddled baby (unrigged). style: messy (dark curl) or spiky (white tuft)."""
    b = path("M-95,30 Q-120,230 0,245 Q120,230 95,30 Q0,0 -95,30 Z", blanket)
    b += flat("M20,40 Q100,120 40,240 Q90,140 20,40 Z", shade(blanket, .82), .9)
    b += f'<path d="M-90,120 Q0,160 90,110" fill="none" stroke="{shade(blanket, .7)}" stroke-width="6"/>'
    b += f'<circle cx="0" cy="-20" r="72" fill="{SKIN_K}" stroke="{INK}" stroke-width="{LW}"/>'
    if expr == "sleep":
        b += f'<path d="M-34,-18 q13,11 26,0 M10,-18 q13,11 26,0" fill="none" stroke="{INK}" stroke-width="6" stroke-linecap="round"/>'
    else:
        b += eyes(0, -18, 24, 9, expr)
    b += f'<path d="M-12,16 q12,9 24,0" fill="none" stroke="{INK}" stroke-width="5" stroke-linecap="round"/>'
    b += ell(-38, 6, 13, 8, "#e7837a", 'opacity=".6"') + ell(38, 6, 13, 8, "#e7837a", 'opacity=".6"')
    if style == "spiky":
        b += path("M-30,-86 L-22,-118 L-6,-92 L6,-124 L18,-92 L34,-112 L30,-84 Q0,-96 -30,-86 Z", hair)
    else:
        b += path("M-24,-88 q22,-34 52,-8 q-18,-6 -24,10 q-10,-14 -28,-2 Z", hair)
    return g(b, x, y, s)


def pietro(x, y, s=1, expr="neutral", pose="stand", flip=False, young=False, prop=None):
    if young:
        return wperson(x, y, s, SKIN_W, PIETRO_HAIR, "slick", "#3a5a8a", "#3b3a4a", "#2a201b", expr, pose, flip, child=True, kind="pietro", prop=prop)
    return wperson(x, y, s, SKIN_W, PIETRO_HAIR, "slick", "#2e6fbf", "#2e6fbf", "#e9edf2", expr, pose, flip, kind="pietro", prop=prop,
                   front_extra=bolt("#e9edf2"))


def magneto(x, y, s=1, expr="determined", pose="stand", flip=False, prop=None):
    return wperson(x, y, s, "#e2b59a", "#d8d8d8", "short", "#b3122a", "#b3122a", "#6b2f7a", expr, pose, flip, kind="magneto", prop=prop,
                   head_extra=helmet, back_extra=cape("#6b2f7a", "#4a1f55", 5.6, 1.1), belt="#6b2f7a")


def agatha(x, y, s=1, expr="neutral", pose="stand", flip=False, prop=None, old=True):
    if old:   # the old witch: grey bun, green dress, a brooch
        return wperson(x, y, s, "#e8c2a8", "#cfcac4", "bun", "#3f6b4a", "#2f4f3a", "#2a201b", expr, pose, flip, female=True, robe=True, kind="agatha",
                       prop=prop, collar="#6a3f8a", head_extra=lambda r: f'<path d="M{-r * .7},{r * .55} q{r * .2},{r * .12} {r * .35},{r * .02} M{r * .35},{r * .57} q{r * .2},{r * .1} {r * .35},{-r * .02}" fill="none" stroke="{shade("#e8c2a8", .7)}" stroke-width="{LW * .6}" stroke-linecap="round"/>')
    return wperson(x, y, s, "#ebc6a8", "#3a2230", "wavy", "#4a2a5a", "#2a1a3a", "#1a1a1a", expr, pose, flip, female=True, robe=True, kind="agatha", prop=prop, collar="#7a4a9a")


def ebony(x, y, s=1, flip=False):
    """Agatha's black cat."""
    b = path("M-90,0 Q-110,-90 -40,-110 L-60,-170 L-10,-125 L30,-125 L60,-170 L50,-105 Q110,-80 90,0 Z", "#1a1620")
    b += path("M80,-10 Q180,-20 170,-130 Q160,-60 70,-50 Z", "#1a1620")
    b += f'<ellipse cx="-12" cy="-80" rx="10" ry="14" fill="#c8f25a"/><ellipse cx="38" cy="-80" rx="10" ry="14" fill="#c8f25a"/>'
    b += f'<ellipse cx="-12" cy="-80" rx="3" ry="10" fill="{INK}"/><ellipse cx="38" cy="-80" rx="3" ry="10" fill="{INK}"/>'
    return prop_fig(g(b, x, y, s, flip=flip), "breathe", s)


def teddy(x, y, s=1, expr="smile", pose="stand", flip=False, shifted=False, prop=None):
    skin = "#7ec26a" if shifted else SKIN_K
    return wperson(x, y, s, skin, "#e6c45a", "short", "#3a6a3a" if shifted else "#4a6a9a", "#2a3a2a", "#1a1a1a", expr, pose, flip, kind="teddy", prop=prop)


def parent(x, y, s=1, expr="smile", pose="stand", flip=False, mom=True, prop=None, look=0):
    """Ordinary parents (the adoptive families)."""
    if mom:
        hair, st, cloth = (("#a0522d", "long", "#6a8ab0"), ("#c9a24a", "bun", "#8a6a9a"))[look % 2]
        return wperson(x, y, s, "#efc3a0", hair, st, cloth, "#3a3a4a", "#2a201b", expr, pose, flip, female=True, kind="mom", prop=prop)
    hair, cloth = (("#3a2a22", "#5a7a5a"), ("#6a5a4a", "#7a5a3a"))[look % 2]
    return wperson(x, y, s, "#e8b089", hair, "short", cloth, "#3a3430", "#2a201b", expr, pose, flip, kind="dad", prop=prop, collar="#f4f4f4")


def doctor(x, y, s=1, expr="worried", pose="stand", flip=False, prop=None):
    return wperson(x, y, s, "#d9a07a", "#3a2a22", "short", "#f2f4f6", "#4a6a8a", "#2a201b", expr, pose, flip, kind="doctor", prop=prop, collar="#8ab0d8")


# ---------- magic ----------
def hex_glow(x, y, rr=120, col=HEX):
    core = HEX_L if col == HEX else tint(col, .6)
    return (f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{rr * 1.7:.0f}" fill="{col}" opacity=".16"/>'
            f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{rr:.0f}" fill="{col}" opacity=".35"/>'
            f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{rr * .45:.0f}" fill="{core}" opacity=".95"/>')


def hex_wisps(x, y, n=5, rr=160, col=HEX, seed=1):
    """Curling ribbons of chaos magic around a point."""
    import random
    r = random.Random(seed)
    out = ""
    for i in range(n):
        a = r.uniform(0, math.tau)
        x1, y1 = x + rr * math.cos(a), y + rr * math.sin(a)
        x2, y2 = x + rr * 1.6 * math.cos(a + 1.2), y + rr * 1.6 * math.sin(a + 1.2)
        out += f'<path d="M{x:.0f},{y:.0f} Q{x1:.0f},{y1:.0f} {x2:.0f},{y2:.0f}" fill="none" stroke="{col}" stroke-width="{r.choice((10, 14, 18))}" opacity=".7" stroke-linecap="round"/>'
        out += f'<path d="M{x:.0f},{y:.0f} Q{x1:.0f},{y1:.0f} {x2:.0f},{y2:.0f}" fill="none" stroke="{HEX_L}" stroke-width="4" opacity=".9" stroke-linecap="round"/>'
    return out


def hands_hex(col=HEX, rr=70):
    """A prop: glowing chaos magic in both hands."""
    return lambda h: "".join(hex_glow(hx, hy, rr, col) for hx, hy in h)
