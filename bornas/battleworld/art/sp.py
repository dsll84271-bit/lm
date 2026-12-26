"""sp: South Park-style cutout characters for the Battleworld film (style 1 of the user's references).

A person is about 520 px tall at scale 1, origin at the feet centre. Everything has a thin dark outline
and a soft top-lit gradient. Ids are prefixed with the figure's name P, so many figures share a page.

Rig (all GSAP targets):
  #P          root (position / scale / flip)       #P-bod   body (bob, lean; origin at the feet)
  #P-head     head (tilt; origin at the neck)      #P-pL/#P-pR  pupils (x/y look)
  #P-lidL/R   upper lids (y: 0 open, 1 = closed via scaleY on a clipped lid; rotate for angry/sad)
  #P-brL/R    brows (y, rotation)                  #P-m-<shape>  mouths (show one; see MOUTHS)
  #P-aL/#P-aR shoulders (rotation)                 #P-eL/#P-eR elbows (rotation)
  #P-lgL/#P-lgR legs (rotation, for walking)
POSES gives (shoulder, elbow) angles for the screen-right arm; the screen-left arm uses the negatives.
"""
import math

INK = "#2a2420"
LW = 3.2
DEFS = {}
MOUTHS = ["line", "smile", "frown", "talk", "open", "grin", "grimace", "o", "cry", "shout"]
POSES = {
    "rest": (-8, 4), "rest2": (-4, -10), "cheer": (-160, 10), "point": (-88, 0), "wave": (-140, -30),
    "head": (-150, -96), "pray": (30, 89), "hold": (18, 72), "up": (-172, -12), "cover": (25, 134),
    "shrug": (-60, 70), "hip": (-30, 110), "out": (-50, 0), "fist": (-110, -100),
}


def grad(name, top, bot):
    DEFS[name] = (f'<linearGradient id="{name}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{top}"/>'
                  f'<stop offset="1" stop-color="{bot}"/></linearGradient>')
    return f"url(#{name})"


def shade(hexc, f):
    h = hexc.lstrip("#")
    r, g, b = (int(h[i:i + 2], 16) for i in (0, 2, 4))
    if f < 1:
        r, g, b = (int(c * f) for c in (r, g, b))
    else:
        r, g, b = (int(c + (255 - c) * (f - 1)) for c in (r, g, b))
    return f"#{max(0, min(255, r)):02x}{max(0, min(255, g)):02x}{max(0, min(255, b)):02x}"


def fill(col, key=None):
    """A soft top-lit gradient for a flat colour (cached by colour)."""
    k = key or "f" + col.lstrip("#")
    if k not in DEFS:
        grad(k, shade(col, 1.12), shade(col, .84))
    return f"url(#{k})"


def P_(d, col, extra="", lw=LW):
    return f'<path d="{d}" fill="{fill(col) if col.startswith("#") else col}" stroke="{INK}" stroke-width="{lw}" stroke-linejoin="round" {extra}/>'


def flat(d, col, op=1, extra=""):
    return f'<path d="{d}" fill="{col}" opacity="{op}" {extra}/>'


def E(cx, cy, rx, ry):
    return f"M{cx - rx:.1f},{cy:.1f} a{rx:.1f},{ry:.1f} 0 1 0 {2 * rx:.1f},0 a{rx:.1f},{ry:.1f} 0 1 0 {-2 * rx:.1f},0 Z"


def rrect(x, y, w, h, r):
    return (f"M{x + r},{y} H{x + w - r} Q{x + w},{y} {x + w},{y + r} V{y + h - r} Q{x + w},{y + h} {x + w - r},{y + h} "
            f"H{x + r} Q{x},{y + h} {x},{y + h - r} V{y + r} Q{x},{y} {x + r},{y} Z")


def G(id_, inner, tf="", origin=None, extra=""):
    s = f' id="{id_}"' if id_ else ""
    t = f' transform="{tf}"' if tf else ""
    o = f' style="transform-origin:{origin[0]}px {origin[1]}px"' if origin else ""
    return f"<g{s}{t}{o} {extra}>{inner}</g>"


DEFS["soft6"] = '<filter id="soft6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>'
DEFS["soft14"] = '<filter id="soft14" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="14"/></filter>'


def defs():
    return "<defs>" + "".join(DEFS.values()) + "</defs>"


# ------------------------------------------------------------------ face parts
def mouth_set(P, cx, cy, w, tongue="#e46b6b", inside="#5b1a1f", show="smile"):
    hw = w / 2
    s = {
        "line": f'<path d="M{cx - hw * .6},{cy} H{cx + hw * .6}" stroke="{INK}" stroke-width="{LW * 1.1}" stroke-linecap="round"/>',
        "smile": f'<path d="M{cx - hw * .7},{cy - 4} Q{cx},{cy + w * .32} {cx + hw * .7},{cy - 4}" fill="none" stroke="{INK}" stroke-width="{LW * 1.1}" stroke-linecap="round"/>',
        "frown": f'<path d="M{cx - hw * .6},{cy + 8} Q{cx},{cy - w * .22} {cx + hw * .6},{cy + 8}" fill="none" stroke="{INK}" stroke-width="{LW * 1.1}" stroke-linecap="round"/>',
        "talk": (f'<path d="M{cx - hw * .5},{cy - 3} Q{cx},{cy + w * .42} {cx + hw * .5},{cy - 3} Z" fill="{inside}" stroke="{INK}" stroke-width="{LW}" stroke-linejoin="round"/>'),
        "open": (f'<path d="M{cx - hw * .62},{cy - 6} Q{cx},{cy - 10} {cx + hw * .62},{cy - 6} Q{cx + hw * .5},{cy + w * .62} {cx},{cy + w * .64} Q{cx - hw * .5},{cy + w * .62} {cx - hw * .62},{cy - 6} Z" fill="{inside}" stroke="{INK}" stroke-width="{LW}"/>'
                 f'<ellipse cx="{cx}" cy="{cy + w * .46}" rx="{hw * .34}" ry="{w * .12}" fill="{tongue}"/>'),
        "grin": (f'<path d="M{cx - hw * .8},{cy - 6} Q{cx},{cy - 2} {cx + hw * .8},{cy - 6} Q{cx + hw * .6},{cy + w * .5} {cx},{cy + w * .52} Q{cx - hw * .6},{cy + w * .5} {cx - hw * .8},{cy - 6} Z" fill="#fff" stroke="{INK}" stroke-width="{LW}"/>'
                 f'<path d="M{cx - hw * .72},{cy + w * .12} Q{cx},{cy + w * .2} {cx + hw * .72},{cy + w * .12}" stroke="{INK}" stroke-width="{LW * .7}" fill="none"/>'),
        "grimace": (f'<rect x="{cx - hw * .75}" y="{cy - w * .14}" width="{w * .75}" height="{w * .3}" rx="{w * .1}" fill="#fff" stroke="{INK}" stroke-width="{LW}"/>'
                    + "".join(f'<line x1="{cx - hw * .75 + w * .75 * i / 5:.1f}" y1="{cy - w * .14}" x2="{cx - hw * .75 + w * .75 * i / 5:.1f}" y2="{cy + w * .16}" stroke="{INK}" stroke-width="{LW * .6}"/>' for i in range(1, 5))
                    + f'<line x1="{cx - hw * .75}" y1="{cy + w * .01}" x2="{cx + hw * .75}" y2="{cy + w * .01}" stroke="{INK}" stroke-width="{LW * .6}"/>'),
        "o": f'<ellipse cx="{cx}" cy="{cy + 4}" rx="{hw * .26}" ry="{w * .2}" fill="{inside}" stroke="{INK}" stroke-width="{LW}"/>',
        "cry": (f'<path d="M{cx - hw * .85},{cy - 2} Q{cx},{cy - w * .25} {cx + hw * .85},{cy - 2} Q{cx + hw * .7},{cy + w * .7} {cx},{cy + w * .72} Q{cx - hw * .7},{cy + w * .7} {cx - hw * .85},{cy - 2} Z" fill="{inside}" stroke="{INK}" stroke-width="{LW}"/>'
                f'<ellipse cx="{cx}" cy="{cy + w * .52}" rx="{hw * .45}" ry="{w * .14}" fill="{tongue}"/>'
                f'<path d="M{cx - hw * .5},{cy - w * .1} Q{cx},{cy - w * .16} {cx + hw * .5},{cy - w * .1} L{cx + hw * .45},{cy - w * .02} Q{cx},{cy - w * .07} {cx - hw * .45},{cy - w * .02} Z" fill="#fff"/>'),
        "shout": (f'<path d="M{cx - hw * .7},{cy - 8} Q{cx},{cy - 14} {cx + hw * .7},{cy - 8} Q{cx + hw * .55},{cy + w * .8} {cx},{cy + w * .82} Q{cx - hw * .55},{cy + w * .8} {cx - hw * .7},{cy - 8} Z" fill="{inside}" stroke="{INK}" stroke-width="{LW}"/>'
                  f'<rect x="{cx - hw * .5}" y="{cy - 6}" width="{hw}" height="{w * .12}" fill="#fff"/>'
                  f'<ellipse cx="{cx}" cy="{cy + w * .6}" rx="{hw * .38}" ry="{w * .14}" fill="{tongue}"/>'),
    }
    return "".join(G(f"{P}-m-{k}", v, extra=f'opacity="{1 if k == show else 0}"') for k, v in s.items())


def eyes(P, cx, cy, rx, ry, skin, gap=0.0, pupil=None):
    """Two big touching white eyes, clipped lids and pupils."""
    out = ""
    pr = pupil or rx * .2
    for sd, sx in (("L", -1), ("R", 1)):
        ex = cx + sx * (rx + gap - rx * .08)
        cid = f"{P}-ec{sd}"
        out += f'<clipPath id="{cid}"><path d="{E(ex, cy, rx, ry)}"/></clipPath>'
        inner = f'<path d="{E(ex, cy, rx, ry)}" fill="#fff"/>'
        inner += f'<path d="{E(ex, cy + ry * .12, rx, ry)}" fill="#e9e6ea" opacity=".0"/>'
        inner += G(f"{P}-p{sd}", f'<circle cx="{ex - sx * rx * .18:.1f}" cy="{cy + ry * .05:.1f}" r="{pr:.1f}" fill="{INK}"/>')
        # upper lid: skin block whose bottom edge sits at the top of the eye; scaleY from the top closes it
        lid = (f'<rect x="{ex - rx * 1.2:.1f}" y="{cy - ry * 1.02:.1f}" width="{rx * 2.4:.1f}" height="{ry * 2.1:.1f}" fill="{skin}"/>'
               f'<line x1="{ex - rx * 1.2:.1f}" y1="{cy + ry * 1.07:.1f}" x2="{ex + rx * 1.2:.1f}" y2="{cy + ry * 1.07:.1f}" stroke="{INK}" stroke-width="{LW}"/>')
        inner += G(f"{P}-lid{sd}", lid, origin=(round(ex, 1), round(cy - ry * 1.02, 1)), extra='transform="scale(1,0)"')
        out += f'<g clip-path="url(#{cid})">{inner}</g>'
        out += f'<path d="{E(ex, cy, rx, ry)}" fill="none" stroke="{INK}" stroke-width="{LW}"/>'
    return out


def brows(P, cx, cy, w, gapx, col=INK, thick=7):
    out = ""
    for sd, sx in (("L", -1), ("R", 1)):
        x = cx + sx * gapx
        out += G(f"{P}-br{sd}", f'<path d="M{x - w / 2:.1f},{cy} Q{x:.1f},{cy - 6} {x + w / 2:.1f},{cy}" fill="none" stroke="{col}" stroke-width="{thick}" stroke-linecap="round"/>',
                 origin=(round(x, 1), cy))
    return out


# ------------------------------------------------------------------ hair & hats
def hair(style, col, hw, top, hy):
    """hw: half head width, top: y of head top, hy: head centre y."""
    c = col
    if style == "messy":
        d = (f"M{-hw * 1.02},{hy - 20} C{-hw * 1.1},{top - 30} {hw * 1.1},{top - 30} {hw * 1.02},{hy - 20} "
             f"L{hw * .9},{top + 46} L{hw * .62},{top + 22} L{hw * .45},{top + 50} L{hw * .2},{top + 24} L{0},{top + 48} "
             f"L{-hw * .22},{top + 22} L{-hw * .46},{top + 48} L{-hw * .66},{top + 22} L{-hw * .9},{top + 46} Z")
        spikes = "".join(f'M{x * hw},{top + 6} l{s * 16},-34 l{s * 10},30 Z' for x, s in ((-.6, 1), (-.15, -1), (.3, 1), (.7, -1)))
        return P_(d, c) + P_(spikes, c)
    if style == "bun":
        d = (f"M{-hw * 1.03},{hy + 10} C{-hw * 1.12},{top - 26} {hw * 1.12},{top - 26} {hw * 1.03},{hy + 10} "
             f"C{hw * .9},{top + 40} {hw * .4},{top + 30} 0,{top + 38} C{-hw * .4},{top + 30} {-hw * .9},{top + 40} {-hw * 1.03},{hy + 10} Z")
        return P_(E(0, top - 22, hw * .42, hw * .34), c) + P_(d, c)
    if style == "short":
        d = (f"M{-hw * 1.02},{hy - 10} C{-hw * 1.1},{top - 22} {hw * 1.1},{top - 22} {hw * 1.02},{hy - 10} "
             f"C{hw * .9},{top + 30} {hw * .5},{top + 36} {hw * .1},{top + 30} C{-hw * .3},{top + 40} {-hw * .9},{top + 34} {-hw * 1.02},{hy - 10} Z")
        return P_(d, c)
    if style == "curl":           # a baby's single curl
        return P_(f"M-6,{top + 4} C-14,{top - 30} 22,{top - 40} 24,{top - 14} C26,{top - 2} 12,{top + 2} 8,{top - 8} C16,{top - 12} 12,{top - 22} 4,{top - 18} C0,{top - 14} 0,{top - 4} -6,{top + 4} Z", c)
    return ""


# ------------------------------------------------------------------ the person
def person(P, skin="#f1c7a4", hair_style="messy", hair_col="#4a2f22", top="#4f7a46", top2="#2f4a2c",
           legs="#4a4f63", shoes="#2b2522", beard=None, scale=1.0, x=0, y=0, flip=False, extra_head="", extra_body="",
           extra_back="", hold_r="", pose=("rest", "rest"), mouth="smile", head_w=1.0):
    hw = 112 * head_w
    hy = -372
    htop = hy - 98
    # ---------- legs
    legs_s = ""
    for sd, sx in (("L", -1), ("R", 1)):
        lg = P_(rrect(sx * 34 - 26, -110, 52, 96, 14), legs)
        lg += P_(E(sx * 40, -10, 40, 16), shoes)
        legs_s += G(f"{P}-lg{sd}", lg, origin=(sx * 34, -100))
    # ---------- torso
    torso = P_("M-84,-282 C-92,-200 -98,-150 -100,-96 L100,-96 C98,-150 92,-200 84,-282 C40,-298 -40,-298 -84,-282 Z", top)
    torso += flat("M-26,-290 L0,-226 L26,-290 Z", shade(top, .6))
    torso += f'<path d="M0,-226 V-104" stroke="{shade(top, .55)}" stroke-width="3"/>'
    torso += "".join(f'<circle cx="0" cy="{yy}" r="5" fill="{shade(top, .5)}"/>' for yy in (-200, -160, -124))
    torso += P_("M-100,-112 L100,-112 L100,-94 L-100,-94 Z", top2, lw=LW * .8)
    # ---------- arms
    arms = {}
    for sd, sx in (("L", -1), ("R", 1)):
        sh, el = POSES[pose[0 if sd == "L" else 1]]
        sh, el = (sh * -1, el * -1) if sx < 0 else (sh, el)
        upper = P_(rrect(-17, -6, 34, 84, 16), top)
        hand = P_(E(0, 74, 21, 21), skin) + P_(E(sx * -14, 62, 9, 12), skin, lw=LW * .8)
        fore = G(f"{P}-e{sd}", P_(rrect(-15, -4, 30, 70, 14), top) + hand + (hold_r if sd == "R" else ""),
                 tf=f"translate(0,74) rotate({el})", origin=(0, 0))
        arms[sd] = G(f"{P}-a{sd}", upper + fore, tf=f"translate({sx * 80},-270) rotate({sh})", origin=(0, 0))
    # ---------- head
    head = P_(E(0, hy + 70, 38, 22), skin)                                      # neck
    hd = (f"M{-hw},{hy - 10} C{-hw},{htop - 4} {hw},{htop - 4} {hw},{hy - 10} "
          f"C{hw * 1.02},{hy + 50} {hw * .7},{hy + 92} 0,{hy + 94} C{-hw * .7},{hy + 92} {-hw * 1.02},{hy + 50} {-hw},{hy - 10} Z")
    head += P_(hd, skin)
    for sx in (-1, 1):
        head += P_(E(sx * hw * .98, hy + 8, 14, 20), skin)
    head += flat(E(-hw * .62, hy + 46, 22, 12), "#ff8a8a", .28)
    head += flat(E(hw * .62, hy + 46, 22, 12), "#ff8a8a", .28)
    if beard:
        head += P_(f"M{-hw * .92},{hy + 20} C{-hw * .8},{hy + 120} {hw * .8},{hy + 120} {hw * .92},{hy + 20} C{hw * .6},{hy + 70} {-hw * .6},{hy + 70} {-hw * .92},{hy + 20} Z", beard)
    head += eyes(P, 0, hy + 2, 38 * head_w, 46 * head_w, skin)
    head += brows(P, 0, hy - 56, 46, 38 * head_w, hair_col if hair_col != "none" else INK)
    head += G(f"{P}-mouth", mouth_set(P, 0, hy + 64, 52, show=mouth))
    head += hair(hair_style, hair_col, hw, htop, hy)
    head += extra_head
    head = G(f"{P}-head", head, origin=(0, hy + 80))
    body = extra_back + legs_s + torso + extra_body + head + arms["L"] + arms["R"]
    shadow = f'<ellipse cx="0" cy="-4" rx="120" ry="18" fill="#000" opacity=".22" filter="url(#soft6)"/>'
    sxv = -scale if flip else scale
    inner = shadow + G(f"{P}-bod", body, origin=(0, 0))
    out = G(P, inner, tf=f"translate({x},{y}) scale({sxv},{scale})")
    return out


def baby(P, skin="#f6cfae", blanket="#e8d6a8", hair_col="#3a2a22", x=0, y=0, scale=1.0):
    """A swaddled newborn: big head, huge eyes, blanket bundle. Origin at the bundle's centre."""
    hy = -70
    out = P_("M-110,10 C-120,-60 -60,-90 0,-90 C60,-90 120,-60 110,10 C100,90 40,110 0,110 C-40,110 -100,90 -110,10 Z", blanket)
    out += f'<path d="M-90,30 Q0,70 90,20 M-70,70 Q0,95 70,62" fill="none" stroke="{shade(blanket, .7)}" stroke-width="4"/>'
    head = P_(E(0, hy, 92, 82), skin)
    head += flat(E(-52, hy + 30, 18, 10), "#ff8a8a", .35) + flat(E(52, hy + 30, 18, 10), "#ff8a8a", .35)
    head += eyes(P, 0, hy - 8, 30, 36, skin)
    head += brows(P, 0, hy - 52, 30, 30, hair_col, 5)
    head += G(f"{P}-mouth", mouth_set(P, 0, hy + 44, 36))
    head += hair("curl", hair_col, 92, hy - 82, hy)
    head += G(f"{P}-tears", f'<path d="M-62,{hy + 10} q-10,30 -4,60" stroke="#7fc8ff" stroke-width="8" fill="none" stroke-linecap="round"/>'
              f'<path d="M62,{hy + 10} q10,30 4,60" stroke="#7fc8ff" stroke-width="8" fill="none" stroke-linecap="round"/>', extra='opacity="0"')
    hood = P_(f"M-104,{hy + 10} C-120,{hy - 120} 120,{hy - 120} 104,{hy + 10} C90,{hy - 70} -90,{hy - 70} -104,{hy + 10} Z", blanket)
    out += G(f"{P}-head", head + hood, origin=(0, hy + 60))
    return G(P, G(f"{P}-bod", out, origin=(0, 100)), tf=f"translate({x},{y}) scale({scale})")


# ------------------------------------------------------------------ Battleworld cast
def thor_helm(hw, top, hy, metal="#b9c2cc"):
    """Winged helmet sitting on the head."""
    out = ""
    for sx in (-1, 1):
        out += P_(f"M{sx * hw * .9},{top + 40} C{sx * hw * 1.5},{top + 10} {sx * hw * 1.7},{top - 60} {sx * hw * 1.55},{top - 110} "
                  f"C{sx * hw * 1.4},{top - 60} {sx * hw * 1.25},{top - 30} {sx * hw * .95},{top - 4} Z", "#eef1f4")
        for k in range(3):
            out += f'<path d="M{sx * hw * (1.05 + k * .12)},{top + 10 - k * 22} q{sx * 30},{-30} {sx * 26},{-60}" stroke="#aab3bd" stroke-width="3" fill="none"/>'
    out += P_(f"M{-hw * 1.04},{hy - 6} C{-hw * 1.08},{top - 36} {hw * 1.08},{top - 36} {hw * 1.04},{hy - 6} L{hw * 1.04},{hy - 30} L{-hw * 1.04},{hy - 30} Z", metal)
    out += P_(f"M{-hw * 1.08},{hy - 40} H{hw * 1.08} V{hy - 18} H{-hw * 1.08} Z", "#8c96a1")
    out += "".join(f'<circle cx="{x * hw}" cy="{hy - 29}" r="6" fill="#e2c35a" stroke="{INK}" stroke-width="2"/>' for x in (-.7, -.25, .25, .7))
    return out


def hammer():
    return (P_("M-7,74 L7,74 L7,200 L-7,200 Z", "#7a5233") +
            P_(rrect(-58, 170, 116, 70, 10), "#9aa3ad") + flat(rrect(-50, 176, 40, 58, 8), "#c9d0d6", .6))


def cape(col, w=150, top=-290, bot=-40):
    return P_(f"M{-w * .6},{top} C{-w},{top + 60} {-w * 1.15},{bot - 40} {-w * 1.2},{bot} L{w * 1.2},{bot} C{w * 1.15},{bot - 40} {w},{top + 60} {w * .6},{top} Z", col)


def thor(P, x=0, y=0, scale=1.0, flip=False, pose=("rest", "rest"), mouth="frown"):
    hw, hy = 112, -372
    top = hy - 98
    return person(P, skin="#f0c9a6", hair_style="none", hair_col="#d6a63e", top="#7d8794", top2="#4f5763", legs="#3b4250",
                  shoes="#5a3a24", beard="#d6a63e", x=x, y=y, scale=scale, flip=flip, pose=pose, mouth=mouth,
                  extra_head=thor_helm(hw, top, hy), extra_back=cape("#b8322f", 150), hold_r=hammer(),
                  extra_body="".join(f'<circle cx="{sx * 46}" cy="-232" r="20" fill="#c9d0d6" stroke="{INK}" stroke-width="3"/>' for sx in (-1, 1)))


def doom_hood(hw, top, hy, col):
    return (P_(f"M{-hw * 1.25},{hy + 110} C{-hw * 1.35},{top - 70} {hw * 1.35},{top - 70} {hw * 1.25},{hy + 110} "
               f"L{hw * 1.0},{hy + 100} C{hw * 1.08},{top + 10} {-hw * 1.08},{top + 10} {-hw * 1.0},{hy + 100} Z", col))


def doom(P, x=0, y=0, scale=1.0, flip=False, pose=("rest", "rest"), mouth="grimace", stone=False):
    hw, hy = 112, -372
    top = hy - 98
    green = "#7f8c7c" if stone else "#2f7a3a"
    mask = "#b4b8b0" if stone else "#a7adb5"
    metal = "#9da29a" if stone else "#b8bec6"
    out = person(P, skin=mask, hair_style="none", hair_col=INK, top=green, top2=shade(green, .7), legs=metal, shoes=shade(metal, .7),
                 x=x, y=y, scale=scale, flip=flip, pose=pose, mouth=mouth,
                 extra_head=doom_hood(hw, top, hy, green), extra_back=cape(shade(green, .8), 170, -300, -20),
                 extra_body=P_("M-100,-150 H100 V-128 H-100 Z", "#6b4a2a") + P_(E(0, -139, 16, 14), "#d9b23a") +
                 "".join(P_(E(sx * 56, -262, 18, 18), "#d9b23a") for sx in (-1, 1)))
    # metal hands/forearms: recolour the skin-coloured hands to metal
    return out.replace(f'fill="{fill(mask)}"', f'fill="{fill(mask)}"')
