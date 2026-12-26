"""pk: the "Pixar illustration" kit. Lineless, soft-shaded SVG characters with real rigs.

Every material is a pair of gradients (bounding-box based, so one definition shades any shape):
  url(#m_<name>)  key light from the upper left, base, shadow at the far edge
  url(#r_<name>)  rim light on the right edge, drawn on top with screen blending
Faces have clipped eyes (lids and irises move inside the eye shape), mouth shapes that swap,
brows that move. Ids are prefixed per figure so many figures can share one page.
"""
import math

DEFS = {}


def mat(name, light, base, shadow, rim="#b9a2ff", rim_a=.55, cx=.36, cy=.3):
    DEFS["m_" + name] = (f'<radialGradient id="m_{name}" cx="{cx}" cy="{cy}" r=".78" fx="{cx}" fy="{cy}">'
                         f'<stop offset="0" stop-color="{light}"/><stop offset=".5" stop-color="{base}"/>'
                         f'<stop offset="1" stop-color="{shadow}"/></radialGradient>')
    DEFS["r_" + name] = (f'<radialGradient id="r_{name}" cx="1.08" cy=".42" r=".5">'
                         f'<stop offset="0" stop-color="{rim}" stop-opacity="{rim_a}"/>'
                         f'<stop offset=".45" stop-color="{rim}" stop-opacity="{rim_a * .45:.2f}"/>'
                         f'<stop offset="1" stop-color="{rim}" stop-opacity="0"/></radialGradient>')


def lin(id_, stops, x1=0, y1=0, x2=0, y2=1):
    DEFS[id_] = (f'<linearGradient id="{id_}" x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}">' +
                 "".join(f'<stop offset="{o}" stop-color="{c}" stop-opacity="{a}"/>' for o, c, a in stops) +
                 '</linearGradient>')


def rad(id_, stops, cx=.5, cy=.5, r=.5):
    DEFS[id_] = (f'<radialGradient id="{id_}" cx="{cx}" cy="{cy}" r="{r}">' +
                 "".join(f'<stop offset="{o}" stop-color="{c}" stop-opacity="{a}"/>' for o, c, a in stops) +
                 '</radialGradient>')


DEFS["blur2"] = '<filter id="blur2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2"/></filter>'
DEFS["blur5"] = '<filter id="blur5" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5"/></filter>'
DEFS["blur12"] = '<filter id="blur12" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="12"/></filter>'
DEFS["blur30"] = '<filter id="blur30" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="30"/></filter>'


def defs():
    return "<defs>" + "".join(DEFS.values()) + "</defs>"


def shaded(d, m, extra="", rim=True):
    """A lit shape: material fill + rim light."""
    s = f'<path d="{d}" fill="url(#m_{m})" {extra}/>'
    if rim:
        s += f'<path d="{d}" fill="url(#r_{m})" style="mix-blend-mode:screen"/>'
    return s


def ell(cx, cy, rx, ry, fill, extra=""):
    return f'<ellipse cx="{cx:.1f}" cy="{cy:.1f}" rx="{rx:.1f}" ry="{ry:.1f}" fill="{fill}" {extra}/>'


def ellpath(cx, cy, rx, ry):
    return (f"M{cx - rx:.1f},{cy:.1f} A{rx:.1f},{ry:.1f} 0 1 0 {cx + rx:.1f},{cy:.1f} "
            f"A{rx:.1f},{ry:.1f} 0 1 0 {cx - rx:.1f},{cy:.1f} Z")


def soft(cx, cy, rx, ry, col, op, blur="blur5"):
    return f'<ellipse cx="{cx:.1f}" cy="{cy:.1f}" rx="{rx:.1f}" ry="{ry:.1f}" fill="{col}" opacity="{op}" filter="url(#{blur})"/>'


def g(id_, inner, tf="", extra=""):
    t = f' transform="{tf}"' if tf else ""
    i = f' id="{id_}"' if id_ else ""
    return f"<g{i}{t} {extra}>{inner}</g>"


def capsule(x1, y1, x2, y2, r1, r2):
    """Tapered limb from (x1,y1) radius r1 to (x2,y2) radius r2, as a closed path."""
    a = math.atan2(y2 - y1, x2 - x1)
    nx, ny = -math.sin(a), math.cos(a)
    p1 = (x1 + nx * r1, y1 + ny * r1)
    p2 = (x2 + nx * r2, y2 + ny * r2)
    p3 = (x2 - nx * r2, y2 - ny * r2)
    p4 = (x1 - nx * r1, y1 - ny * r1)
    return (f"M{p1[0]:.1f},{p1[1]:.1f} L{p2[0]:.1f},{p2[1]:.1f} A{r2:.1f},{r2:.1f} 0 0 0 {p3[0]:.1f},{p3[1]:.1f} "
            f"L{p4[0]:.1f},{p4[1]:.1f} A{r1:.1f},{r1:.1f} 0 0 0 {p1[0]:.1f},{p1[1]:.1f} Z")


# ---------------------------------------------------------------- eyes / face parts
def eye(P, side, cx, cy, rx, ry, iris_r, iris_m, skin, lash="#2a1620", lid=.12):
    """Eye with clip. Moves: #{P}-pu{side} (iris/pupil look), #{P}-lu{side} (upper lid, y), #{P}-ll{side} (lower lid)."""
    cid = f"{P}-ec{side}"
    out = f'<clipPath id="{cid}"><path d="{ellpath(cx, cy, rx, ry)}"/></clipPath>'
    out += soft(cx, cy + ry * .1, rx * 1.12, ry * 1.1, "#5a2a3a", .25, "blur5")       # socket shade
    inner = f'<path d="{ellpath(cx, cy, rx, ry)}" fill="url(#sclera)"/>'
    pu = (f'<circle cx="{cx}" cy="{cy}" r="{iris_r}" fill="url(#{iris_m})"/>'
          f'<circle cx="{cx}" cy="{cy}" r="{iris_r}" fill="none" stroke="#120a22" stroke-width="{iris_r * .12:.1f}" opacity=".7"/>'
          f'<circle cx="{cx}" cy="{cy}" r="{iris_r * .47:.1f}" fill="#07040f"/>'
          f'<ellipse cx="{cx - iris_r * .38:.1f}" cy="{cy - iris_r * .42:.1f}" rx="{iris_r * .3:.1f}" ry="{iris_r * .26:.1f}" fill="#fff"/>'
          f'<circle cx="{cx + iris_r * .36:.1f}" cy="{cy + iris_r * .35:.1f}" r="{iris_r * .12:.1f}" fill="#fff" opacity=".9"/>')
    inner += g(f"{P}-pu{side}", pu)
    inner += f'<path d="{ellpath(cx, cy - ry * .15, rx, ry * .9)}" fill="url(#lidshade)" opacity=".55"/>'   # lid shadow on eyeball
    # upper lid: a skin block above the eye, its lower edge is the lash line; default slightly down (lid)
    top = cy - ry
    lu = (f'<path d="M{cx - rx * 1.3:.1f},{top - ry * 2.2:.1f} H{cx + rx * 1.3:.1f} V{top:.1f} '
          f'Q{cx:.1f},{top - ry * .25:.1f} {cx - rx * 1.3:.1f},{top:.1f} Z" fill="{skin}"/>'
          f'<path d="M{cx - rx * 1.3:.1f},{top:.1f} Q{cx:.1f},{top - ry * .25:.1f} {cx + rx * 1.3:.1f},{top:.1f}" '
          f'fill="none" stroke="{lash}" stroke-width="{ry * .14:.1f}"/>')
    inner += g(f"{P}-lu{side}", lu, f"translate(0,{ry * 2 * lid:.1f})")
    bot = cy + ry
    ll = (f'<path d="M{cx - rx * 1.3:.1f},{bot + ry * 2:.1f} H{cx + rx * 1.3:.1f} V{bot:.1f} '
          f'Q{cx:.1f},{bot + ry * .2:.1f} {cx - rx * 1.3:.1f},{bot:.1f} Z" fill="{skin}"/>')
    inner += g(f"{P}-ll{side}", ll)
    out += f'<g clip-path="url(#{cid})">{inner}</g>'
    # lashes flick on the outer corner
    sx = 1 if side == "R" else -1
    out += (f'<path d="M{cx + sx * rx * .78:.1f},{cy - ry * .62:.1f} q{sx * rx * .3:.1f},{-ry * .12:.1f} {sx * rx * .42:.1f},{-ry * .38:.1f}" '
            f'fill="none" stroke="{lash}" stroke-width="{ry * .1:.1f}" stroke-linecap="round"/>')
    return out


DEFS["sclera"] = ('<radialGradient id="sclera" cx=".45" cy=".42" r=".7"><stop offset="0" stop-color="#ffffff"/>'
                  '<stop offset=".7" stop-color="#f3eef6"/><stop offset="1" stop-color="#c9bfd6"/></radialGradient>')
DEFS["lidshade"] = ('<linearGradient id="lidshade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a4a6a" stop-opacity=".8"/>'
                    '<stop offset=".35" stop-color="#6a4a6a" stop-opacity="0"/></linearGradient>')


def mouths(P, cx, cy, w, lip="#b3475a", inside="#5a1522", tongue="#e0717c"):
    """Mouth shapes, each a group #{P}-m-<name>; show one at a time via opacity."""
    hw = w / 2
    shapes = {
        "closed": f'<path d="M{cx - hw * .55},{cy} Q{cx},{cy + w * .12} {cx + hw * .55},{cy}" fill="none" stroke="{lip}" stroke-width="{w * .07:.1f}" stroke-linecap="round"/>',
        "smile": (f'<path d="M{cx - hw},{cy - w * .05} Q{cx},{cy + w * .55} {cx + hw},{cy - w * .05} Q{cx},{cy + w * .2} {cx - hw},{cy - w * .05} Z" fill="{inside}"/>'
                  f'<path d="M{cx - hw * .5},{cy + w * .2} Q{cx},{cy + w * .4} {cx + hw * .5},{cy + w * .2} Q{cx},{cy + w * .3} {cx - hw * .5},{cy + w * .2} Z" fill="{tongue}"/>'),
        "o": (f'<ellipse cx="{cx}" cy="{cy + w * .12}" rx="{hw * .48:.1f}" ry="{w * .32:.1f}" fill="{inside}"/>'
              f'<ellipse cx="{cx}" cy="{cy + w * .3}" rx="{hw * .32:.1f}" ry="{w * .1:.1f}" fill="{tongue}"/>'),
        "open": (f'<path d="M{cx - hw * .8},{cy} Q{cx},{cy - w * .08} {cx + hw * .8},{cy} Q{cx + hw * .5},{cy + w * .6} {cx},{cy + w * .62} Q{cx - hw * .5},{cy + w * .6} {cx - hw * .8},{cy} Z" fill="{inside}"/>'
                 f'<ellipse cx="{cx}" cy="{cy + w * .45}" rx="{hw * .45:.1f}" ry="{w * .13:.1f}" fill="{tongue}"/>'),
        "frown": f'<path d="M{cx - hw * .55},{cy + w * .1} Q{cx},{cy - w * .12} {cx + hw * .55},{cy + w * .1}" fill="none" stroke="{lip}" stroke-width="{w * .07:.1f}" stroke-linecap="round"/>',
    }
    return "".join(g(f"{P}-m-{k}", v, extra=f'opacity="{1 if k == "closed" else 0}"') for k, v in shapes.items())


# ---------------------------------------------------------------- the baby ("you")
mat("skin", "#ffe3cf", "#f4b896", "#c97b62", rim="#c6a8ff")
mat("onesie", "#e9e6ff", "#a99ce8", "#5b4aa8", rim="#d7c6ff")
mat("hair", "#5b4a8a", "#2a1f46", "#120c22", rim="#a58bff", rim_a=.7)
rad("iris_you", [(0, "#f0d7ff", 1), (.35, "#a56cff", 1), (.8, "#4b1fa6", 1), (1, "#21094f", 1)])
rad("blush", [(0, "#ff6f8a", .55), (1, "#ff6f8a", 0)])


def baby(P="you", skin="#f4b896"):
    """A toddler, ~ 360 px tall, origin at the feet centre. Rig groups (all GSAP-ready):
    {P}-body (breath, lean)  {P}-head (tilt)  {P}-aL/{P}-aR shoulders, {P}-fL/{P}-fR elbows,
    {P}-legL/{P}-legR, {P}-brL/{P}-brR brows, eyes and mouths as in eye()/mouths(), {P}-hair (sway)."""
    hy = -238                          # head centre
    R = 92
    head = ""
    # ears
    for sx in (-1, 1):
        head += shaded(ellpath(sx * R * .98, hy + 12, 17, 22), "skin", rim=sx > 0)
        head += ell(sx * R * .98, hy + 14, 8, 12, "#d98a72", 'opacity=".6"')
    # head shape: round, slightly wider cheeks
    hd = (f"M{-R},{hy - 10} C{-R},{hy - R * 1.05} {R},{hy - R * 1.05} {R},{hy - 10} "
          f"C{R},{hy + R * .62} {R * .55},{hy + R * .88} 0,{hy + R * .9} "
          f"C{-R * .55},{hy + R * .88} {-R},{hy + R * .62} {-R},{hy - 10} Z")
    head += shaded(hd, "skin")
    head += soft(0, hy + R * .62, R * .7, R * .2, "#a85a52", .28, "blur12")      # under-chin shade on the face
    # cheeks
    for sx in (-1, 1):
        head += ell(sx * 52, hy + 36, 26, 17, "url(#blush)")
    # hair shadow on forehead
    head += soft(0, hy - 26, 80, 18, "#7a3a4a", .4, "blur12")
    # eyes
    head += eye(P, "L", -38, hy - 4, 25, 29, 21, "iris_you", "#f1b493", lid=.17)
    head += eye(P, "R", 38, hy - 4, 25, 29, 21, "iris_you", "#f3b896", lid=.17)
    # nose
    head += soft(2, hy + 26, 11, 6, "#b8644f", .45, "blur2")
    head += ell(-3, hy + 19, 4, 3, "#fff2ea", 'opacity=".7"')
    # mouth
    head += g(f"{P}-mouth", mouths(P, 0, hy + 52, 34))
    # hair: cap + curls on top
    hair = (f'<path d="M{-R * 1.04},{hy + 4} C{-R * 1.2},{hy - R * 1.32} {R * 1.2},{hy - R * 1.32} {R * 1.04},{hy + 4} '
            f'C{R * .98},{hy - 14} {R * .86},{hy - 30} {R * .7},{hy - 26} C{R * .6},{hy - 46} {R * .38},{hy - 42} {R * .26},{hy - 30} '
            f'C{R * .1},{hy - 50} {-R * .18},{hy - 46} {-R * .28},{hy - 30} C{-R * .48},{hy - 48} {-R * .76},{hy - 40} {-R * .84},{hy - 22} '
            f'C{-R * .94},{hy - 14} {-R * 1.0},{hy - 6} {-R * 1.04},{hy + 4} Z')
    curls = ""
    for i, (x, y, s, rot) in enumerate([(-8, hy - R * .96, 1.1, -20), (22, hy - R * .98, .95, 25), (-38, hy - R * .88, .85, -50)]):
        curls += (f'<path transform="translate({x},{y}) rotate({rot}) scale({s})" '
                  f'd="M0,0 C-6,-30 26,-44 30,-20 C32,-6 18,0 12,-8 C20,-14 16,-26 6,-22 C0,-18 2,-6 0,0 Z" fill="url(#m_hair)"/>')
    head += g(f"{P}-hair", shaded(hair, "hair") + curls +
              f'<path d="M{-R * .55},{hy - R * .82} Q{-R * .1},{hy - R * 1.0} {R * .45},{hy - R * .86}" fill="none" stroke="#8c76d6" stroke-width="5" stroke-linecap="round" opacity=".55" filter="url(#blur2)"/>',
              extra=f'style="transform-origin:0px {hy - R * .6}px"')
    # brows
    for sd, sx in (("L", -1), ("R", 1)):
        bd = f"M{sx * 16},{hy - 33} Q{sx * 40},{hy - 45} {sx * 62},{hy - 35} Q{sx * 40},{hy - 39} {sx * 16},{hy - 29} Z"
        head += g(f"{P}-br{sd}", f'<path d="{bd}" fill="#2a1f46"/>')
    # body
    body = ""
    # legs
    for sd, sx in (("L", -1), ("R", 1)):
        lg = shaded(capsule(sx * 30, -88, sx * 36, -26, 30, 26), "onesie")
        lg += shaded(ellpath(sx * 40, -16, 34, 20), "onesie")
        body += g(f"{P}-leg{sd}", lg, extra=f'style="transform-origin:{sx * 30}px -88px"')
    torso = (f"M-70,-120 C-78,-190 -50,-162 0,-166 C50,-162 78,-190 70,-120 C78,-70 52,-50 0,-48 C-52,-50 -78,-70 -70,-120 Z")
    body += shaded(torso, "onesie")
    body += soft(0, -166, 54, 12, "#3b2c78", .45, "blur5")            # neck shadow
    body += f'<path d="M-22,-112 Q0,-100 22,-112 Q0,-90 -22,-112 Z" fill="#fff" opacity=".35"/>'   # tummy shine
    body += ell(0, -122, 15, 15, "url(#star)")                                                   # cosmic badge (original)
    arms = {}
    for sd, sx in (("L", -1), ("R", 1)):
        upper = shaded(capsule(0, 0, 0, 56, 21, 18), "onesie")
        fore = shaded(capsule(0, 0, 0, 46, 17, 15), "onesie")
        hand = shaded(ellpath(0, 58, 19, 21), "skin")
        hand += shaded(ellpath(sx * -12, 48, 8, 11), "skin", rim=False)           # thumb
        fore_g = g(f"{P}-f{sd}", fore + hand, "translate(0,52)")
        arms[sd] = g(f"{P}-a{sd}", upper + fore_g, f"translate({sx * 64},-166) rotate({sx * -14})")
    body = arms["L"] + body + arms["R"]
    out = soft(0, 0, 110, 16, "#000", .35, "blur12")                           # contact shadow
    out += g(f"{P}-body", body + g(f"{P}-head", head, extra=f'style="transform-origin:0px {hy + R * .8}px"'),
             extra='style="transform-origin:0px 0px"')
    return out


lin("facelight", [(0, "#fff6e8", 1), (.5, "#fff6e8", 0), (1, "#7a3a4a", .6)], 0, 0, 1, 1)
rad("star", [(0, "#ffffff", 1), (.3, "#ffe68a", 1), (.7, "#ff9a3c", 1), (1, "#ff9a3c", 0)])
