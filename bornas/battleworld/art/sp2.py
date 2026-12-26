"""sp2: characters matched to "the entire history of Doctor Doom" (the user's style 1 reference).

Lineless soft-shaded cutouts: wide square-ish heads straight on the body, big white eyes with brown irises and
lid lines, thin simple mouths, layered clothes, hands with fingers. A person is ~560 px tall at scale 1, origin at
the feet centre. Rig ids are prefixed with P:
  #P (place)  #P-bod (bob/lean, origin feet)  #P-head (tilt, origin neck)  #P-pL/#P-pR (look)
  #P-lidL/#P-lidR (scaleY 0..1 closes; default from `lids`)  #P-brL/#P-brR (y, rotation)
  #P-m-<mouth> (opacity)  #P-aL/#P-aR shoulder rot  #P-eL/#P-eR elbow rot  #P-hL/#P-hR hand shapes (open/fist)
"""
DEFS = {}
MOUTHS = ["line", "smile", "frown", "talk", "open", "grin", "grimace", "o", "cry", "shout"]
POSES = {   # (shoulder, elbow) for the screen-right arm; screen-left mirrors
    "rest": (-6, 6), "rest2": (-3, -8), "cheer": (-160, 10), "point": (-88, 0), "wave": (-150, -22),
    "head": (-148, -100), "pray": (32, 92), "hold": (22, 70), "up": (-172, -10), "cover": (26, 132),
    "shrug": (-62, 72), "chest": (30, 118), "out": (-50, 0), "lift": (-150, -30),
}


def shade(hexc, f):
    h = hexc.lstrip("#")
    r, g, b = (int(h[i:i + 2], 16) for i in (0, 2, 4))
    if f < 1:
        r, g, b = (int(c * f) for c in (r, g, b))
    else:
        r, g, b = (int(c + (255 - c) * (f - 1)) for c in (r, g, b))
    return f"#{max(0, min(255, r)):02x}{max(0, min(255, g)):02x}{max(0, min(255, b)):02x}"


def fill(col):
    k = "g" + col.lstrip("#")
    if k not in DEFS:
        DEFS[k] = (f'<linearGradient id="{k}" x1="0" y1="0" x2=".25" y2="1"><stop offset="0" stop-color="{shade(col, 1.07)}"/>'
                   f'<stop offset="1" stop-color="{shade(col, .9)}"/></linearGradient>')
    return f"url(#{k})"


def S(d, col, edge=True, extra=""):
    """A lineless shape with a soft gradient and a hairline edge in a darker shade of itself."""
    st = f' stroke="{shade(col, .72)}" stroke-width="1.6" stroke-linejoin="round"' if edge else ""
    return f'<path d="{d}" fill="{fill(col)}"{st} {extra}/>'


def F(d, col, op=1, extra=""):
    return f'<path d="{d}" fill="{col}" opacity="{op}" {extra}/>'


def E(cx, cy, rx, ry):
    return f"M{cx - rx:.1f},{cy:.1f} a{rx:.1f},{ry:.1f} 0 1 0 {2 * rx:.1f},0 a{rx:.1f},{ry:.1f} 0 1 0 {-2 * rx:.1f},0 Z"


def RR(x, y, w, h, rt, rb=None):
    rb = rt if rb is None else rb
    return (f"M{x + rt},{y} H{x + w - rt} Q{x + w},{y} {x + w},{y + rt} V{y + h - rb} Q{x + w},{y + h} {x + w - rb},{y + h} "
            f"H{x + rb} Q{x},{y + h} {x},{y + h - rb} V{y + rt} Q{x},{y} {x + rt},{y} Z")


def G(id_, inner, tf="", origin=None, extra=""):
    s = f' id="{id_}"' if id_ else ""
    t = f' transform="{tf}"' if tf else ""
    o = f' style="transform-origin:{origin[0]}px {origin[1]}px"' if origin else ""
    return f"<g{s}{t}{o} {extra}>{inner}</g>"


def PV(id_, px, py, inner, init=""):
    """A part that turns/scales about (px, py): its own (0,0) is the pivot, so GSAP needs no origin."""
    t = f' transform="{init}"' if init else ""
    return (f'<g transform="translate({px:.1f},{py:.1f})"><g id="{id_}"{t}>'
            f'<g transform="translate({-px:.1f},{-py:.1f})">{inner}</g></g></g>')


DEFS["bl8"] = '<filter id="bl8" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="8"/></filter>'
DEFS["bl3"] = '<filter id="bl3" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="3"/></filter>'


def defs():
    return "<defs>" + "".join(DEFS.values()) + "</defs>"


INK = "#2b211d"


# ------------------------------------------------------------------ face
def mouth_set(P, cx, cy, w, show="frown"):
    hw = w / 2
    ln = f'stroke="{INK}" stroke-width="4.5" stroke-linecap="round" fill="none"'
    inside = "#3d1716"
    s = {
        "line": f'<path d="M{cx - hw * .55},{cy} H{cx + hw * .55}" {ln}/>',
        "smile": f'<path d="M{cx - hw * .6},{cy - 3} Q{cx},{cy + w * .3} {cx + hw * .6},{cy - 3}" {ln}/>',
        "frown": f'<path d="M{cx - hw * .55},{cy + 8} Q{cx},{cy - w * .2} {cx + hw * .55},{cy + 8}" {ln}/>',
        "talk": f'<path d="M{cx - hw * .42},{cy - 2} Q{cx},{cy + w * .38} {cx + hw * .42},{cy - 2} Q{cx},{cy + w * .06} {cx - hw * .42},{cy - 2} Z" fill="{inside}"/>',
        "open": (f'<path d="M{cx - hw * .55},{cy - 5} Q{cx},{cy - 9} {cx + hw * .55},{cy - 5} Q{cx + hw * .42},{cy + w * .55} {cx},{cy + w * .56} Q{cx - hw * .42},{cy + w * .55} {cx - hw * .55},{cy - 5} Z" fill="{inside}"/>'
                 f'<ellipse cx="{cx}" cy="{cy + w * .42}" rx="{hw * .3}" ry="{w * .1}" fill="#c85a5a"/>'),
        "grin": (f'<path d="M{cx - hw * .75},{cy - 6} Q{cx},{cy - 1} {cx + hw * .75},{cy - 6} Q{cx + hw * .55},{cy + w * .46} {cx},{cy + w * .48} Q{cx - hw * .55},{cy + w * .46} {cx - hw * .75},{cy - 6} Z" fill="{inside}"/>'
                 f'<path d="M{cx - hw * .66},{cy - 3} Q{cx},{cy + 3} {cx + hw * .66},{cy - 3} L{cx + hw * .58},{cy + w * .12} Q{cx},{cy + w * .18} {cx - hw * .58},{cy + w * .12} Z" fill="#fff"/>'),
        "grimace": (f'<rect x="{cx - hw * .7}" y="{cy - w * .13}" width="{w * .7}" height="{w * .27}" rx="{w * .07}" fill="#fff" stroke="{INK}" stroke-width="3.5"/>'
                    + "".join(f'<line x1="{cx - hw * .7 + w * .7 * i / 6:.1f}" y1="{cy - w * .13}" x2="{cx - hw * .7 + w * .7 * i / 6:.1f}" y2="{cy + w * .14}" stroke="{INK}" stroke-width="2.4"/>' for i in range(1, 6))
                    + f'<line x1="{cx - hw * .7}" y1="{cy + w * .005}" x2="{cx + hw * .7}" y2="{cy + w * .005}" stroke="{INK}" stroke-width="2.4"/>'),
        "o": f'<ellipse cx="{cx}" cy="{cy + 4}" rx="{hw * .22}" ry="{w * .17}" fill="{inside}"/>',
        "cry": (f'<path d="M{cx - hw * .8},{cy - 2} Q{cx},{cy - w * .22} {cx + hw * .8},{cy - 2} Q{cx + hw * .65},{cy + w * .65} {cx},{cy + w * .66} Q{cx - hw * .65},{cy + w * .65} {cx - hw * .8},{cy - 2} Z" fill="{inside}"/>'
                f'<ellipse cx="{cx}" cy="{cy + w * .48}" rx="{hw * .42}" ry="{w * .13}" fill="#c85a5a"/>'),
        "shout": (f'<path d="M{cx - hw * .62},{cy - 8} Q{cx},{cy - 12} {cx + hw * .62},{cy - 8} Q{cx + hw * .5},{cy + w * .72} {cx},{cy + w * .74} Q{cx - hw * .5},{cy + w * .72} {cx - hw * .62},{cy - 8} Z" fill="{inside}"/>'
                  f'<rect x="{cx - hw * .45}" y="{cy - 7}" width="{hw * .9}" height="{w * .1}" fill="#fff"/>'),
    }
    return "".join(G(f"{P}-m-{k}", v, extra=f'opacity="{1 if k == show else 0}"') for k, v in s.items())


def eyes(P, cx, cy, rx, ry, skin, iris="#6b4a2e", lids=.22, gap=16, look=(0, 0)):
    out = ""
    for sd, sx in (("L", -1), ("R", 1)):
        ex = cx + sx * (rx + gap / 2)
        cid = f"{P}-ec{sd}"
        out += f'<clipPath id="{cid}"><path d="{E(ex, cy, rx, ry)}"/></clipPath>'
        inner = f'<path d="{E(ex, cy, rx, ry)}" fill="#fbfaf7"/>'
        ix, iy = ex + look[0] * rx * .35 - sx * rx * .05, cy + look[1] * ry * .3 + ry * .08
        inner += G(f"{P}-p{sd}", f'<circle cx="{ix:.1f}" cy="{iy:.1f}" r="{rx * .34:.1f}" fill="{iris}"/>'
                   f'<circle cx="{ix:.1f}" cy="{iy:.1f}" r="{rx * .2:.1f}" fill="#1b1311"/>'
                   f'<circle cx="{ix - rx * .1:.1f}" cy="{iy - rx * .12:.1f}" r="{rx * .07:.1f}" fill="#fff"/>')
        lid = (f'<rect x="{ex - rx * 1.3:.1f}" y="{cy - ry * 1.05:.1f}" width="{rx * 2.6:.1f}" height="{ry * 2.1:.1f}" fill="{skin}"/>'
               f'<line x1="{ex - rx * 1.3:.1f}" y1="{cy + ry * 1.05:.1f}" x2="{ex + rx * 1.3:.1f}" y2="{cy + ry * 1.05:.1f}" stroke="{INK}" stroke-width="3.4"/>')
        inner += PV(f"{P}-lid{sd}", ex, cy - ry * 1.05, lid, f"scale(1,{lids})")
        out += f'<g clip-path="url(#{cid})">{inner}</g>'
        out += f'<path d="{E(ex, cy, rx, ry)}" fill="none" stroke="{INK}" stroke-width="3"/>'
    return out


def brows(P, cx, cy, w, gapx, col=INK, thick=5.5, tilt=0):
    out = ""
    for sd, sx in (("L", -1), ("R", 1)):
        x = cx + sx * gapx
        out += PV(f"{P}-br{sd}", x, cy, f'<path d="M{x - w / 2:.1f},{cy + 2} Q{x:.1f},{cy - 7} {x + w / 2:.1f},{cy + 2}" fill="none" stroke="{col}" stroke-width="{thick}" stroke-linecap="round"/>',
                  f"rotate({sx * tilt})")
    return out


# ------------------------------------------------------------------ hair
def hair_shape(style, hw, top, hy):
    if style == "spiky":
        import math
        cy, rx, ry = hy - 40, hw * 1.06, (hy - 40 - top) * 1.12
        pts = []
        n = 15
        for i in range(n + 1):
            a = math.pi * (1.06 - 1.12 * i / n)
            r = 1.17 if i % 2 else 1.0
            pts.append((math.cos(a) * rx * r, cy - math.sin(a) * ry * r))
        d = f"M{pts[0][0]:.1f},{pts[0][1] + 40:.1f} " + " ".join(f"L{x:.1f},{y:.1f}" for x, y in pts)
        d += f" L{pts[-1][0]:.1f},{pts[-1][1] + 40:.1f}"
        # hairline: soft zigzag across the forehead, right to left
        for i in range(9):
            x = hw * (1 - 2 * (i + 1) / 10)
            d += f" L{x:.1f},{top + (62 if i % 2 else 40):.1f}"
        return d + " Z", ""
    if style == "long":     # long hair falling behind the shoulders on one side (Valeria)
        d = (f"M{-hw * 1.1},{hy + 160} C{-hw * 1.35},{hy} {-hw * 1.2},{top - 40} {hw * .1},{top - 34} C{hw * 1.2},{top - 30} {hw * 1.16},{hy - 20} {hw * 1.06},{hy + 20} "
             f"C{hw * .9},{top + 40} {hw * .3},{top + 20} {-hw * .2},{top + 46} C{-hw * .7},{top + 70} {-hw * .82},{hy + 40} {-hw * .7},{hy + 170} Z")
        return d, ""
    if style == "bun":
        d = (f"M{-hw * 1.04},{hy + 6} C{-hw * 1.1},{top - 34} {hw * 1.1},{top - 34} {hw * 1.04},{hy + 6} "
             f"C{hw * .95},{top + 36} {hw * .4},{top + 26} 0,{top + 34} C{-hw * .4},{top + 26} {-hw * .95},{top + 36} {-hw * 1.04},{hy + 6} Z")
        return d, E(0, top - 30, hw * .36, hw * .3)
    if style == "short":
        d = (f"M{-hw * 1.03},{hy - 24} C{-hw * 1.08},{top - 30} {hw * 1.08},{top - 30} {hw * 1.03},{hy - 24} "
             f"C{hw * .95},{top + 30} {hw * .4},{top + 34} {hw * .1},{top + 26} C{-hw * .3},{top + 38} {-hw * .95},{top + 30} {-hw * 1.03},{hy - 24} Z")
        return d, ""
    if style == "bald":
        return "", ""
    if style == "curl":
        return "", f"M-8,{top + 8} C-16,{top - 30} 24,{top - 42} 26,{top - 14} C28,{top - 2} 12,{top + 2} 8,{top - 8} C16,{top - 12} 12,{top - 22} 4,{top - 18} C0,{top - 14} 0,{top - 4} -8,{top + 8} Z"
    return "", ""


# ------------------------------------------------------------------ hands
def hand(P, sd, skin, open_=True):
    """Hand at the end of the forearm, pointing along +y. Two shapes: open (4 fingers) and fist."""
    sk = shade(skin, .9)
    op = S(E(0, 22, 21, 19), skin)
    for i, a in enumerate((-30, -10, 10, 30)):
        op += S(RR(-5, 26, 10, 26 - abs(i - 1.5) * 3, 5), skin, extra=f'transform="rotate({a} 0 26)"')
    op += S(RR(-5, 6, 10, 24, 5), skin, extra=f'transform="rotate({-70 if sd == "R" else 70} 0 14)"')
    fist = S(E(0, 22, 22, 22), skin) + F(f"M-14,30 Q0,38 14,30", "none", extra=f'stroke="{sk}" stroke-width="2"')
    return (G(f"{P}-ho{sd}", op, extra=f'opacity="{1 if open_ else 0}"') +
            G(f"{P}-hf{sd}", fist, extra=f'opacity="{0 if open_ else 1}"'))


# ------------------------------------------------------------------ person
def person(P, skin="#e6b48f", hair="spiky", hair_col="#2a1d18", shirt="#e9dcc3", jacket="#5d4030", pants="#3b3a45",
           shoes="#2c2522", beard=None, glasses=False, x=0, y=0, scale=1.0, flip=False, pose=("rest", "rest"),
           mouth="frown", lids=.22, brow_tilt=0, look=(0, 0), iris="#6b4a2e", collar=None, hands=(False, False),
           extra_head="", extra_back="", extra_front="", hold_r="", hw=128):
    hy, top = -420, -530
    # legs
    legs = ""
    for sd, sx in (("L", -1), ("R", 1)):
        lg = S(RR(sx * 38 - 30, -112, 60, 104, 10, 6), pants)
        lg += S(RR(sx * 42 - 38, -24, 76, 26, 13), shoes)
        legs += PV(f"{P}-lg{sd}", sx * 38, -100, lg)
    # torso: shirt + jacket panels + collar
    torso = S("M-104,-296 C-112,-220 -114,-160 -112,-100 L112,-100 C114,-160 112,-220 104,-296 C50,-312 -50,-312 -104,-296 Z", jacket if jacket else shirt)
    if jacket:
        torso += S("M-34,-304 L34,-304 L30,-100 L-30,-100 Z", shirt, edge=False)
        for sx in (-1, 1):
            torso += S(f"M{sx * 34},-306 L{sx * 70},-300 L{sx * 40},-210 L{sx * 30},-200 Z", shade(jacket, .88))
        torso += F("M-30,-304 L0,-262 L30,-304 Z", shade(shirt, .8))
    if collar:
        torso += S("M-96,-300 C-70,-330 70,-330 96,-300 C70,-280 -70,-280 -96,-300 Z", collar)
    torso += F(E(0, -298, 92, 20), "#000", .16, 'filter="url(#bl8)"')     # head shadow on the chest
    # arms
    arms = {}
    for i, (sd, sx) in enumerate((("L", -1), ("R", 1))):
        sh, el = POSES[pose[i]]
        sh, el = (-sh, -el) if sx < 0 else (sh, el)
        sleeve = jacket or shirt
        upper = S(RR(-19, -10, 38, 92, 18), sleeve)
        fore = G(None, G(f"{P}-e{sd}", S(RR(-17, -6, 34, 76, 16), sleeve) + G(None, hand(P, sd, skin, hands[i]), tf="translate(0,62)") +
                 (hold_r if sd == "R" else ""), tf=f"rotate({el})"), tf="translate(0,80)")
        arms[sd] = G(None, G(f"{P}-a{sd}", upper + fore, tf=f"rotate({sh})"), tf=f"translate({sx * 92},-280)")
    # head: wide rounded rectangle, broad jaw
    hd = (f"M{-hw},{hy - 30} C{-hw},{top - 2} {-hw * .7},{top} 0,{top} C{hw * .7},{top} {hw},{top - 2} {hw},{hy - 30} "
          f"L{hw},{hy + 30} C{hw},{hy + 100} {hw * .75},{hy + 128} 0,{hy + 130} C{-hw * .75},{hy + 128} {-hw},{hy + 100} {-hw},{hy + 30} Z")
    hb, hf = hair_shape(hair, hw, top, hy)
    head = ""
    if hair == "long":
        head += S(hb, hair_col)
    head += S(hd, skin)
    head += F(f"M{-hw * .9},{hy + 70} C{-hw * .7},{hy + 126} {hw * .7},{hy + 126} {hw * .9},{hy + 70} C{hw * .6},{hy + 112} {-hw * .6},{hy + 112} {-hw * .9},{hy + 70} Z", shade(skin, .86), .7)
    if beard:
        head += S(f"M{-hw * .96},{hy + 10} C{-hw * .9},{hy + 150} {hw * .9},{hy + 150} {hw * .96},{hy + 10} C{hw * .6},{hy + 76} {-hw * .6},{hy + 76} {-hw * .96},{hy + 10} Z", beard)
    head += eyes(P, 0, hy - 4, 40, 46, skin, iris=iris, lids=lids, look=look)
    if glasses:
        for sx in (-1, 1):
            head += f'<path d="{E(sx * 46, hy - 4, 50, 52)}" fill="none" stroke="#3a2c24" stroke-width="5"/>'
    head += brows(P, 0, hy - 64, 50, 54, INK, tilt=brow_tilt)
    head += G(f"{P}-mouth", mouth_set(P, 0, hy + 74, 58, show=mouth))
    if hair != "long" and hb:
        head += S(hb, hair_col)
    if hf:
        head += S(hf, hair_col)
    head += extra_head
    head = PV(f"{P}-head", 0, hy + 120, head)
    shadow = f'<ellipse cx="0" cy="-2" rx="130" ry="18" fill="#000" opacity=".25" filter="url(#bl8)"/>'
    body = extra_back + legs + torso + extra_front + head + arms["L"] + arms["R"]
    return G(P, shadow + G(f"{P}-bod", body), tf=f"translate({x},{y}) scale({-scale if flip else scale},{scale})")


# ------------------------------------------------------------------ Battleworld cast
def baby(P, skin="#e9bd98", blanket="#e7dcc2", hair_col="#2a1d18", x=0, y=0, scale=1.0, mouth="smile", lids=.18):
    """Swaddled newborn, origin at the bundle's centre. Same face rig as person (#P-head pivots at the neck)."""
    hy = -96
    bund = S("M-104,-6 C-112,-70 -64,-96 0,-96 C64,-96 112,-70 104,-6 C98,84 46,112 0,112 C-46,112 -98,84 -104,-6 Z", blanket)
    bund += f'<path d="M-86,24 Q0,70 86,16 M-66,70 Q0,98 66,60" fill="none" stroke="{shade(blanket, .78)}" stroke-width="5" stroke-linecap="round"/>'
    hw, top = 96, hy - 86
    hd = (f"M{-hw},{hy - 20} C{-hw},{top} {hw},{top} {hw},{hy - 20} L{hw},{hy + 20} C{hw},{hy + 78} {hw * .7},{hy + 96} 0,{hy + 98} "
          f"C{-hw * .7},{hy + 96} {-hw},{hy + 78} {-hw},{hy + 20} Z")
    head = S(hd, skin)
    head += F(E(-hw * .66, hy + 44, 18, 10), "#ff7f7f", .3) + F(E(hw * .66, hy + 44, 18, 10), "#ff7f7f", .3)
    head += eyes(P, 0, hy + 2, 33, 38, skin, lids=lids, gap=12)
    head += brows(P, 0, hy - 50, 34, 42, hair_col, 4.5)
    head += G(f"{P}-mouth", mouth_set(P, 0, hy + 60, 44, show=mouth))
    head += S(f"M-6,{top + 8} C-14,{top - 26} 22,{top - 36} 24,{top - 12} C26,{top} 12,{top + 4} 8,{top - 6} C16,{top - 10} 12,{top - 20} 4,{top - 16} C0,{top - 12} 0,{top - 2} -6,{top + 8} Z", hair_col)
    tear = "#8fd0ff"
    head += G(f"{P}-tears", "".join(
        f'<path d="M{sx * 52},{hy + 30} q{sx * 6},40 {sx * 2},{80}" stroke="{tear}" stroke-width="9" fill="none" stroke-linecap="round" opacity=".9"/>' for sx in (-1, 1)),
        extra='opacity="0"')
    hood = S(f"M-108,{hy + 30} C-128,{hy - 130} 128,{hy - 130} 108,{hy + 30} C96,{hy - 76} -96,{hy - 76} -108,{hy + 30} Z", blanket)
    body = bund + PV(f"{P}-head", 0, hy + 90, head + hood)
    return G(P, G(f"{P}-bod", body), tf=f"translate({x},{y}) scale({scale})")


def wings_helm(hw, top, hy):
    out = ""
    for sx in (-1, 1):
        w = (f"M{sx * hw * .92},{top + 50} C{sx * hw * 1.55},{top + 20} {sx * hw * 1.75},{top - 70} {sx * hw * 1.6},{top - 128} "
             f"C{sx * hw * 1.42},{top - 70} {sx * hw * 1.24},{top - 30} {sx * hw * .98},{top + 4} Z")
        out += S(w, "#eef0f2")
        out += "".join(f'<path d="M{sx * hw * (1.08 + k * .13):.1f},{top + 18 - k * 26} q{sx * 28},-32 {sx * 24},-62" stroke="#b9c0c8" stroke-width="3" fill="none"/>' for k in range(3))
    out += S(f"M{-hw * 1.05},{hy - 24} C{-hw * 1.1},{top - 44} {hw * 1.1},{top - 44} {hw * 1.05},{hy - 24} Z", "#aeb6bf")
    out += S(f"M{-hw * 1.1},{hy - 50} H{hw * 1.1} V{hy - 22} H{-hw * 1.1} Z", "#848e99")
    out += "".join(f'<circle cx="{x * hw:.1f}" cy="{hy - 36}" r="7" fill="#e4c25a"/>' for x in (-.75, -.25, .25, .75))
    return out


def hammer():
    return G(None, S("M-8,0 H8 V150 H-8 Z", "#7a5233") + S(RR(-62, 128, 124, 76, 12), "#9aa3ad") + F(RR(-54, 136, 44, 60, 8), "#d5dbe0", .55),
             tf="translate(0,70)")


def thor(P, x=0, y=0, scale=1.0, flip=False, pose=("rest", "rest"), mouth="frown", lids=.35, look=(0, 0), brow_tilt=-14):
    hw, hy, top = 128, -420, -530
    cape = S("M-96,-300 C-150,-220 -170,-120 -176,-10 L176,-10 C170,-120 150,-220 96,-300 Z", "#b33a33")
    discs = "".join(S(E(sx * 50, -238, 22, 22), "#cfd5da") for sx in (-1, 1))
    return person(P, skin="#eec4a0", hair="bald", hair_col="#d9a53c", beard="#d9a53c", shirt="#7d8794", jacket=None, pants="#3c4350",
                  shoes="#5a3a24", x=x, y=y, scale=scale, flip=flip, pose=pose, mouth=mouth, lids=lids, look=look, brow_tilt=brow_tilt,
                  extra_head=wings_helm(hw, top, hy), extra_back=cape, extra_front=discs, hold_r=hammer(), hands=(False, False))


def doom_statue(P, w=1000):
    """A colossal stone bust of the god-king: hood, riveted mask, glowing eye slits. Origin at the chest centre bottom."""
    st, st2, dk = "#8f978d", "#737b72", "#4f564e"
    o = S(f"M{-w * .95},0 C{-w * .9},-{w * .5} {-w * .62},-{w * .66} {-w * .3},-{w * .7} L{w * .3},-{w * .7} C{w * .62},-{w * .66} {w * .9},-{w * .5} {w * .95},0 Z", st2)
    for sx in (-1, 1):
        o += S(E(sx * w * .5, -w * .55, w * .16, w * .12), "#a7a07e")                     # shoulder clasps
    o += S(f"M{-w * .62},-{w * .4} C{-w * .66},-{w * 1.1} {-w * .5},-{w * 1.52} 0,-{w * 1.54} C{w * .5},-{w * 1.52} {w * .66},-{w * 1.1} {w * .62},-{w * .4} "
           f"C{w * .4},-{w * .5} {-w * .4},-{w * .5} {-w * .62},-{w * .4} Z", st)                                   # hood
    o += F(f"M{-w * .4},-{w * .6} C{-w * .44},-{w * 1.2} {-w * .32},-{w * 1.42} 0,-{w * 1.43} C{w * .32},-{w * 1.42} {w * .44},-{w * 1.2} {w * .4},-{w * .6} "
           f"C{w * .2},-{w * .52} {-w * .2},-{w * .52} {-w * .4},-{w * .6} Z", "#2d332c")                              # hood opening
    o += "".join(F(f"M{sx * w * .5},-{w * .5} C{sx * w * .52},-{w * .9} {sx * w * .45},-{w * 1.2} {sx * w * .3},-{w * 1.38}", "none", extra=f'stroke="{st2}" stroke-width="{w * .008:.1f}"') for sx in (-1, 1))
    mk = f"M{-w * .3},-{w * 1.24} C{-w * .3},-{w * 1.36} {w * .3},-{w * 1.36} {w * .3},-{w * 1.24} L{w * .3},-{w * .86} C{w * .3},-{w * .7} {w * .14},-{w * .64} 0,-{w * .64} C{-w * .14},-{w * .64} {-w * .3},-{w * .7} {-w * .3},-{w * .86} Z"
    o += S(mk, "#a9aea6")
    o += F(f"M{-w * .3},-{w * 1.0} L{w * .3},-{w * 1.0}", "none", extra=f'stroke="{dk}" stroke-width="{w * .006:.1f}"')
    for sx in (-1, 1):
        o += F(f"M{sx * w * .07},-{w * 1.12} L{sx * w * .24},-{w * 1.1} L{sx * w * .22},-{w * 1.05} L{sx * w * .07},-{w * 1.06} Z", "#1a1d19")
        o += G(f"{P}-eye{'L' if sx < 0 else 'R'}", F(E(sx * w * .15, -w * 1.083, w * .07, w * .022), "#7dff6a", .95, 'filter="url(#bl3)"') +
               F(E(sx * w * .15, -w * 1.083, w * .045, w * .012), "#eaffd8"))
        for k in range(4):
            o += F(E(sx * w * .27, -w * (1.2 - k * .1), w * .012, w * .012), dk)
    o += S(RR(-w * .14, -w * .82, w * .28, w * .08, w * .02), "#5f665d")
    o += "".join(F(f"M{-w * .14 + w * .28 * i / 7:.1f},-{w * .82:.1f} V-{w * .74:.1f}", "none", extra=f'stroke="#2c302b" stroke-width="{w * .006:.1f}"') for i in range(1, 7))
    # weathering: cracks + moss
    o += F(f"M{w * .12},-{w * 1.3} l{w * .03},{w * .07} l-{w * .02},{w * .05} l{w * .03},{w * .06}", "none", extra=f'stroke="{dk}" stroke-width="{w * .004:.1f}"')
    o += F(E(-w * .42, -w * .9, w * .05, w * .025), "#5d7a4d", .7) + F(E(w * .7, -w * .2, w * .08, w * .03), "#5d7a4d", .6)
    return G(P, o)
