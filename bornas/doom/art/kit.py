"""Drawing kit for the "born as" films: flat comic style, clean black outlines, simple faces.
Every character is drawn by one function, so they look the same in every scene.
All drawings are 2400 x 1350 (16:9) so the camera can pan and push inside them.
"""
import math

W, H = 2400, 1350
INK = "#1b1410"
LW = 7  # outline width


def svg(body, bg="#000"):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">'
            f'<rect width="{W}" height="{H}" fill="{bg}"/>{body}</svg>')


def o(fill, extra=""):  # outlined fill
    return f'fill="{fill}" stroke="{INK}" stroke-width="{LW}" stroke-linejoin="round" stroke-linecap="round" {extra}'


def g(body, x=0, y=0, s=1, rot=0, flip=False):
    sx = -s if flip else s
    return f'<g transform="translate({x},{y}) rotate({rot}) scale({sx},{s})">{body}</g>'


def path(d, fill, extra=""):
    return f'<path d="{d}" {o(fill, extra)}/>'


def flat(d, fill, op=1):  # no outline: shading and light
    return f'<path d="{d}" fill="{fill}" opacity="{op}"/>'


def ell(cx, cy, rx, ry, fill, extra=""):
    return f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" {o(fill, extra)}/>'


def rect(x, y, w, h, fill, r=0, extra=""):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" {o(fill, extra)}/>'


def line(x1, y1, x2, y2, w=LW, col=INK):
    return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{col}" stroke-width="{w}" stroke-linecap="round"/>'


# ---------- skies and grounds ----------

def sky(top, bottom, id_):
    return (f'<defs><linearGradient id="{id_}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{top}"/>'
            f'<stop offset="1" stop-color="{bottom}"/></linearGradient></defs><rect width="{W}" height="{H}" fill="url(#{id_})"/>')


def stars(n, seed=1, ymax=600, col="#fff6d8"):
    r = __import__("random").Random(seed)
    return "".join(f'<circle cx="{r.uniform(0, W):.0f}" cy="{r.uniform(0, ymax):.0f}" r="{r.choice([2, 3, 3, 4])}" fill="{col}" opacity="{r.uniform(.4, 1):.2f}"/>' for _ in range(n))


def mountains(y, col, peaks, snow=None, seed=0):
    """A mountain range: peaks is a list of (x, height). Optional snow caps."""
    pts = [(-50, H + 10), (-50, y)]
    for x, h in peaks:
        pts += [(x - h * 0.9, y), (x, y - h), (x + h * 0.9, y)]
    pts += [(W + 50, y), (W + 50, H + 10)]
    d = "M" + " L".join(f"{a:.0f},{b:.0f}" for a, b in pts) + " Z"
    out = path(d, col)
    if snow:
        for x, h in peaks:
            out += path(f"M{x - h * .3:.0f},{y - h * .67:.0f} L{x},{y - h} L{x + h * .3:.0f},{y - h * .67:.0f} "
                        f"L{x + h * .12:.0f},{y - h * .6:.0f} L{x - h * .05:.0f},{y - h * .7:.0f} L{x - h * .15:.0f},{y - h * .6:.0f} Z", snow)
    return out


def hills(y, col, amp=60, waves=3, phase=0):
    d = f"M-20,{H + 20} L-20,{y}"
    for i in range(0, W + 41, 40):
        d += f" L{i},{y - amp * math.sin(i / W * math.pi * waves + phase):.0f}"
    return path(d + f" L{W + 20},{H + 20} Z", col)


def pine(x, y, h, col="#1f3b2c", snow=None):
    w = h * 0.42
    out = rect(x - h * .04, y - h * .12, h * .08, h * .14, "#4a3222")
    for i, f in enumerate((1.0, 0.78, 0.55)):
        ty = y - h * (0.12 + i * 0.28)
        out += path(f"M{x - w * f:.0f},{ty:.0f} L{x},{ty - h * .42:.0f} L{x + w * f:.0f},{ty:.0f} Z", col)
        if snow:
            out += flat(f"M{x - w * f * .45:.0f},{ty - h * .23:.0f} L{x},{ty - h * .42:.0f} L{x + w * f * .45:.0f},{ty - h * .23:.0f} Z", snow)
    return out


def moon(x, y, r, col="#f3e7c0"):
    return f'<circle cx="{x}" cy="{y}" r="{r * 1.6}" fill="{col}" opacity=".12"/>' + ell(x, y, r, r, col)


def snowfall(n, seed=3):
    r = __import__("random").Random(seed)
    return "".join(f'<circle cx="{r.uniform(0, W):.0f}" cy="{r.uniform(0, H):.0f}" r="{r.uniform(3, 9):.1f}" fill="#fff" opacity="{r.uniform(.5, .95):.2f}"/>' for _ in range(n))


def wagon(x, y, s=1, body="#8a3b2a", roof="#d9b36c", lit=True):
    b = path("M-230,-40 L230,-40 L230,90 L-230,90 Z", body)
    b += path("M-250,-40 Q0,-260 250,-40 Z", roof)
    b += "".join(line(i, -40, i * 0.7, -190 + abs(i) * 0.5, 5) for i in (-150, -50, 50, 150))
    if lit:
        b += rect(-60, 0, 120, 70, "#ffd36b", 10)
        b += line(0, 0, 0, 70, 5) + line(-60, 35, 60, 35, 5)
    for wx in (-150, 150):
        b += ell(wx, 110, 62, 62, "#6b4a2f") + ell(wx, 110, 14, 14, INK)
        b += "".join(line(wx, 110, wx + 55 * math.cos(a), 110 + 55 * math.sin(a), 4) for a in [k * math.pi / 4 for k in range(8)])
    return g(b, x, y, s)


# ---------- faces ----------

def eyes(cx, cy, gap, r, expr):
    e = ""
    for sx in (-1, 1):
        x = cx + sx * gap
        if expr in ("closed", "sleep"):
            e += f'<path d="M{x - r * 1.2},{cy} Q{x},{cy + r * 1.1} {x + r * 1.2},{cy}" fill="none" stroke="{INK}" stroke-width="{LW * .8}" stroke-linecap="round"/>'
        elif expr == "shock":
            e += ell(x, cy, r * 1.25, r * 1.5, "#fff") + f'<circle cx="{x}" cy="{cy}" r="{r * .55}" fill="{INK}"/>'
        else:
            e += f'<ellipse cx="{x}" cy="{cy}" rx="{r * .75}" ry="{r}" fill="{INK}"/>'
            e += f'<circle cx="{x + r * .25}" cy="{cy - r * .35}" r="{r * .25}" fill="#fff"/>'
    return e


def brows(cx, cy, gap, w, expr, col=INK, thick=1.0):
    tilt = {"angry": 1, "determined": .7, "sad": -.8, "shock": -.4, "worried": -.6, "smile": -.15}.get(expr, 0)
    out = ""
    for sx in (-1, 1):
        x = cx + sx * gap
        inner, outer = x - sx * w * .5, x + sx * w * .5
        out += line(outer, cy - w * .12 * (tilt < 0) * abs(tilt), inner, cy + w * .3 * tilt, LW * 1.15 * thick, col)
    return out


def mouth(cx, cy, w, expr):
    if expr in ("smile", "sleep"):
        return f'<path d="M{cx - w},{cy} Q{cx},{cy + w * .8} {cx + w},{cy}" fill="none" stroke="{INK}" stroke-width="{LW * .8}" stroke-linecap="round"/>'
    if expr in ("sad", "worried"):
        return f'<path d="M{cx - w * .8},{cy + w * .3} Q{cx},{cy - w * .35} {cx + w * .8},{cy + w * .3}" fill="none" stroke="{INK}" stroke-width="{LW * .8}" stroke-linecap="round"/>'
    if expr == "shock":
        return ell(cx, cy + w * .2, w * .4, w * .55, "#5a1d1d")
    if expr == "angry":
        return path(f"M{cx - w * .8},{cy} L{cx + w * .8},{cy} L{cx + w * .6},{cy + w * .35} L{cx - w * .6},{cy + w * .35} Z", "#fff")
    return line(cx - w * .6, cy, cx + w * .6, cy, LW * .8)


SKIN = "#e8b089"
SKIN_D = "#c98d66"
HAIR_V = "#2b1d18"


def head(cx, cy, r, expr, skin=SKIN, ear=True, blush=False, jaw=1.0):
    out = ""
    if ear:
        out += ell(cx - r * .98, cy + r * .1, r * .2, r * .26, skin) + ell(cx + r * .98, cy + r * .1, r * .2, r * .26, skin)
    out += path(f"M{cx - r},{cy - r * .2} Q{cx - r},{cy - r * 1.05} {cx},{cy - r * 1.05} Q{cx + r},{cy - r * 1.05} {cx + r},{cy - r * .2} "
                f"Q{cx + r * jaw},{cy + r * 1.0} {cx},{cy + r * 1.08} Q{cx - r * jaw},{cy + r * 1.0} {cx - r},{cy - r * .2} Z", skin)
    out += flat(f"M{cx + r * .55},{cy - r * .7} Q{cx + r * .98},{cy} {cx + r * .5},{cy + r * .9} Q{cx + r * .85},{cy} {cx + r * .55},{cy - r * .7} Z", SKIN_D, .5)
    if blush:
        out += f'<ellipse cx="{cx - r * .55}" cy="{cy + r * .38}" rx="{r * .2}" ry="{r * .11}" fill="#e7837a" opacity=".55"/>'
        out += f'<ellipse cx="{cx + r * .55}" cy="{cy + r * .38}" rx="{r * .2}" ry="{r * .11}" fill="#e7837a" opacity=".55"/>'
    return out


# ---------- Victor at every age ----------

def victor_hair(cx, cy, r, age):
    if age == 0:
        return path(f"M{cx - r * .2},{cy - r * .95} q{r * .25},{-r * .45} {r * .45},{-r * .05} q{-r * .15},{-r * .05} {-r * .2},{r * .15} Z", HAIR_V)
    # side-swept dark hair with a widow's peak, the same on every age
    return path(f"M{cx - r * 1.05},{cy - r * .05} Q{cx - r * 1.15},{cy - r * 1.25} {cx - r * .1},{cy - r * 1.22} "
                f"Q{cx + r * .95},{cy - r * 1.3} {cx + r * 1.08},{cy - r * .2} Q{cx + r * .9},{cy - r * .55} {cx + r * .6},{cy - r * .62} "
                f"Q{cx + r * .2},{cy - r * .45} {cx},{cy - r * .7} Q{cx - r * .35},{cy - r * .5} {cx - r * .75},{cy - r * .6} "
                f"Q{cx - r * .9},{cy - r * .4} {cx - r * 1.05},{cy - r * .05} Z", HAIR_V)


def victor(age, expr="neutral", x=0, y=0, s=1, outfit=None, scar=False, bandage=False, flip=False, arms="down"):
    """Victor von Doom, bust and shoulders. age: 0 baby, 4, 11, 16, 19 (college), 25 (traveller)."""
    r = {0: 70, 4: 88, 11: 92, 16: 90, 19: 88, 25: 88}[age]
    torso_w = {0: 90, 4: 120, 11: 150, 16: 175, 19: 190, 25: 195}[age]
    cloth = outfit or {0: "#efe3c8", 4: "#7a4a2a", 11: "#6d3b2b", 16: "#4b5b39", 19: "#2f5a3f", 25: "#5b4a3a"}[age]
    b = ""
    if age == 0:  # swaddled baby
        b += path(f"M{-torso_w},{r * .6} Q{-torso_w * 1.2},{r * 3.4} 0,{r * 3.6} Q{torso_w * 1.2},{r * 3.4} {torso_w},{r * .6} Q0,{r * .2} {-torso_w},{r * .6} Z", cloth)
        b += f'<path d="M{-torso_w * .9},{r * 1.6} Q0,{r * 2.1} {torso_w * .9},{r * 1.4}" fill="none" stroke="{INK}" stroke-width="5"/>'
    else:
        sh = r * 1.0
        b += path(f"M{-torso_w},{r * 3.6} L{-torso_w},{sh + r * .9} Q{-torso_w},{sh + r * .2} {-torso_w * .5},{sh} "
                  f"L{torso_w * .5},{sh} Q{torso_w},{sh + r * .2} {torso_w},{sh + r * .9} L{torso_w},{r * 3.6} Z", cloth)
        b += flat(f"M{torso_w * .45},{sh + r * .1} Q{torso_w * .95},{sh + r * .4} {torso_w * .9},{r * 3.6} L{torso_w * .55},{r * 3.6} Z", "#000", .18)
        if age == 19:  # turtleneck
            b += rect(-r * .45, r * .78, r * .9, r * .45, cloth, 18)
        else:
            b += path(f"M{-r * .4},{sh - 4} L0,{sh + r * .5} L{r * .4},{sh - 4} Z", SKIN)
        b += rect(-r * .3, r * .7, r * .6, r * .45, SKIN, 10) if age != 19 else ""
    b += head(0, 0, r, expr, blush=age <= 4, jaw=1.0 if age < 16 else .9)
    b += victor_hair(0, 0, r, age)
    eg, er = r * .38, r * (.16 if age <= 4 else .12)
    if age == 0 and expr == "neutral":
        expr = "sleep"
    b += eyes(0, r * .08, eg, er, expr)
    if age > 0:
        b += brows(0, -r * .22, eg, r * .42, expr, thick=1.0 + (age >= 16) * .3)
    if age >= 11:
        b += line(0, r * .2, -r * .07, r * .42, 4, SKIN_D)  # nose
    b += mouth(0, r * .62, r * (.18 if age <= 4 else .22), expr)
    if scar:
        b += f'<path d="M{r * .15},{-r * .55} q{r * .2},{r * .35} {r * .05},{r * .7}" fill="none" stroke="#a5413a" stroke-width="6" stroke-linecap="round"/>'
    if bandage:
        b += path(f"M{-r * 1.02},{-r * .45} L{r * 1.02},{-r * .65} L{r * 1.02},{-r * .2} L{-r * 1.02},{0} Z", "#f4efe6")
        b += path(f"M{-r * .7},{r * .35} L{r * .98},{r * .1} L{r * .9},{r * .5} L{-r * .6},{r * .72} Z", "#f4efe6")
    return g(b, x, y, s, flip=flip)


def doom(x=0, y=0, s=1, glow=False, hood=True, full=False):
    """Doctor Doom: grey metal mask, green hood and cloak, grey armour. full=True adds legs."""
    M, MD, GR, GRD = "#9aa3a8", "#6f777c", "#2f6b3f", "#204a2c"
    b = ""
    if full:
        b += path("M-120,560 L-150,980 L-40,980 L-20,600 Z", MD) + path("M120,560 L150,980 L40,980 L20,600 Z", MD)
        b += path("M-170,960 L-30,960 L-20,1010 L-180,1010 Z", "#4a5156") + path("M170,960 L30,960 L20,1010 L180,1010 Z", "#4a5156")
    # cloak behind
    b += path("M-150,100 Q-330,500 -300,1000 L300,1000 Q330,500 150,100 Z", GRD)
    # armoured body and green tunic
    b += path("M-210,330 Q-210,180 -110,160 L110,160 Q210,180 210,330 L190,700 L-190,700 Z", M)
    b += path("M-140,330 L140,330 L170,700 L-170,700 Z", GR)
    b += path("M-190,610 L190,610 L180,660 L-180,660 Z", "#7a5a2a")  # belt
    b += ell(0, 635, 34, 28, "#c9a24a")
    b += path("M-215,320 Q-300,330 -300,450 L-250,640 L-190,620 L-200,420 Z", M) + path("M215,320 Q300,330 300,450 L250,640 L190,620 L200,420 Z", M)
    b += ell(-260, 660, 55, 48, MD) + ell(260, 660, 55, 48, MD)
    # hood
    if hood:
        b += path("M-175,40 Q-190,-200 0,-215 Q190,-200 175,40 L160,200 L-160,200 Z", GR)
    # mask
    b += path("M-110,-120 Q-115,-160 0,-165 Q115,-160 110,-120 L108,60 Q100,120 0,135 Q-100,120 -108,60 Z", M)
    b += flat("M40,-160 Q110,-150 108,-60 L105,60 Q95,115 30,130 Q80,40 40,-160 Z", MD, .7)
    for sx in (-1, 1):  # eye slots
        b += path(f"M{sx * 18},-25 L{sx * 82},-32 L{sx * 78},-8 L{sx * 20},-4 Z", "#ffcc33" if glow else INK)
    b += line(-70, 70, 70, 70, 6) + line(-50, 95, 50, 95, 5)  # mouth grille
    b += line(0, -150, 0, -70, 4, MD) + line(-112, 20, -70, 20, 4, MD) + line(112, 20, 70, 20, 4, MD)
    if hood:
        b += path("M-175,40 Q-150,-170 0,-185 Q150,-170 175,40 Q150,-110 0,-125 Q-150,-110 -175,40 Z", GR)
    return g(b, x, y, s)


# ---------- the people around him ----------

def person(x, y, s=1, skin=SKIN, hair="#5a3a28", hair_style="short", cloth="#6a6a8a", expr="neutral",
           beard=None, mustache=None, hat=None, age_r=90, flip=False, extra="", earrings=False, bald=False):
    r = age_r
    tw = r * 2.0
    b = ""
    if hair_style == "long":
        b += path(f"M{-r * 1.1},{-r * .3} Q{-r * 1.4},{r * 2.0} {-r * 1.2},{r * 2.4} L{r * 1.2},{r * 2.4} Q{r * 1.4},{r * 2.0} {r * 1.1},{-r * .3} Z", hair)
    b += path(f"M{-tw},{r * 3.6} L{-tw},{r * 1.9} Q{-tw},{r * 1.2} {-tw * .5},{r * 1.0} L{tw * .5},{r * 1.0} "
             f"Q{tw},{r * 1.2} {tw},{r * 1.9} L{tw},{r * 3.6} Z", cloth)
    b += flat(f"M{tw * .45},{r * 1.1} Q{tw * .95},{r * 1.4} {tw * .9},{r * 3.6} L{tw * .55},{r * 3.6} Z", "#000", .18)
    b += rect(-r * .3, r * .7, r * .6, r * .45, skin, 10)
    b += head(0, 0, r, expr, skin)
    if hair_style == "long":
        b += path(f"M{-r * 1.08},{-r * .1} Q{-r * 1.1},{-r * 1.25} 0,{-r * 1.2} Q{r * 1.1},{-r * 1.25} {r * 1.08},{-r * .1} Q{r * .5},{-r * .75} 0,{-r * .8} Q{-r * .5},{-r * .75} {-r * 1.08},{-r * .1} Z", hair)
    elif hair_style == "braid":
        b += path(f"M{-r * 1.08},{-r * .1} Q{-r * 1.1},{-r * 1.25} 0,{-r * 1.2} Q{r * 1.1},{-r * 1.25} {r * 1.08},{-r * .1} Q{r * .5},{-r * .75} 0,{-r * .8} Q{-r * .5},{-r * .75} {-r * 1.08},{-r * .1} Z", hair)
        b += "".join(ell(r * 1.05, r * (.2 + i * .42), r * .2, r * .24, hair) for i in range(5))
    elif not bald:
        b += path(f"M{-r * 1.04},{-r * .15} Q{-r * 1.1},{-r * 1.2} 0,{-r * 1.18} Q{r * 1.1},{-r * 1.2} {r * 1.04},{-r * .15} Q{r * .7},{-r * .7} {r * .2},{-r * .72} Q{-r * .5},{-r * .62} {-r * 1.04},{-r * .15} Z", hair)
    eg = r * .38
    b += eyes(0, r * .08, eg, r * .12, expr) + brows(0, -r * .22, eg, r * .42, expr)
    b += line(0, r * .2, -r * .07, r * .42, 4, SKIN_D)
    if beard:
        b += path(f"M{-r * .95},{r * .05} Q{-r * .9},{r * 1.45} 0,{r * 1.55} Q{r * .9},{r * 1.45} {r * .95},{r * .05} Q{r * .6},{r * .65} 0,{r * .62} Q{-r * .6},{r * .65} {-r * .95},{r * .05} Z", beard)
    if mustache:
        b += path(f"M{-r * .7},{r * .62} Q{-r * .35},{r * .3} 0,{r * .45} Q{r * .35},{r * .3} {r * .7},{r * .62} Q{r * .3},{r * .55} 0,{r * .6} Q{-r * .3},{r * .55} {-r * .7},{r * .62} Z", mustache)
    if not beard:
        b += mouth(0, r * .65, r * .22, expr)
    if earrings:
        b += f'<circle cx="{-r * .98}" cy="{r * .45}" r="{r * .12}" fill="none" stroke="#e1b13c" stroke-width="7"/>'
        b += f'<circle cx="{r * .98}" cy="{r * .45}" r="{r * .12}" fill="none" stroke="#e1b13c" stroke-width="7"/>'
    if hat == "crown":
        b += path(f"M{-r * .8},{-r * .8} L{-r * .9},{-r * 1.6} L{-r * .45},{-r * 1.2} L0,{-r * 1.75} L{r * .45},{-r * 1.2} L{r * .9},{-r * 1.6} L{r * .8},{-r * .8} Z", "#e1b13c")
        b += f'<circle cx="0" cy="{-r * 1.05}" r="{r * .12}" fill="#b3261e"/>'
    elif hat == "helmet":
        b += path(f"M{-r * 1.12},{-r * .25} Q{-r * 1.1},{-r * 1.35} 0,{-r * 1.35} Q{r * 1.1},{-r * 1.35} {r * 1.12},{-r * .25} L{r * 1.35},{-r * .2} L{-r * 1.35},{-r * .2} Z", "#4f5d6b")
    elif hat == "fur":
        b += path(f"M{-r * 1.1},{-r * .35} Q{-r * 1.2},{-r * 1.45} 0,{-r * 1.45} Q{r * 1.2},{-r * 1.45} {r * 1.1},{-r * .35} Z", "#5b3f2b")
    return g(b + extra, x, y, s, flip=flip)


def soldier(x, y, s=1, flip=False, rifle=True):
    extra = ""
    if rifle:
        extra = path("M-150,300 L60,150 L75,170 L-135,322 Z", "#4a3222") + path("M40,165 L250,15 L262,32 L55,182 Z", "#3a3f45") + ell(-60, 235, 34, 28, SKIN) + ell(60, 165, 30, 26, SKIN)
    return person(x, y, s, cloth="#465566", hat="helmet", mustache="#3a2a20", expr="angry", flip=flip, extra=extra)


def mother(x, y, s=1, expr="neutral", flip=False):
    shawl = path("M-185,200 Q0,330 185,200 L200,330 L-200,330 Z", "#2f6b3f")
    return person(x, y, s, hair="#20151a", hair_style="long", cloth="#7a2335", expr=expr, earrings=True, flip=flip, extra=shawl)


def father(x, y, s=1, expr="neutral", flip=False):
    strap = line(-150, 110, 170, 330, 16, "#4a3222")
    return person(x, y, s, hair="#3a2a20", cloth="#6b5233", beard="#3a2a20", expr=expr, flip=flip, extra=strap)


def valeria(x, y, s=1, expr="neutral", age_r=80, flip=False):
    return person(x, y, s, hair="#9a5b2e", hair_style="braid", cloth="#3d6f8f", expr=expr, age_r=age_r, flip=flip)


def boris(x, y, s=1, expr="neutral", flip=False):
    return person(x, y, s, hair="#8f8a86", cloth="#5b3f2b", mustache="#d8d4cf", hat="fur", expr=expr, flip=flip)


def reed(x, y, s=1, expr="neutral", flip=False):
    vest = path("M-120,100 L-60,330 L60,330 L120,100 Z", "#3c5f86")
    return person(x, y, s, hair="#6b4a2e", cloth="#d9d2c2", expr=expr, flip=flip, extra=vest)


def king(x, y, s=1, expr="angry", flip=False):
    cape = path("M-200,120 L-215,330 L215,330 L200,120 Z", "#8c1f2a")
    return person(x, y, s, hair="#1f1a17", cloth="#8c1f2a", beard="#1f1a17", hat="crown", expr=expr, flip=flip, extra=cape)


def monk(x, y, s=1, expr="neutral", flip=False):
    return person(x, y, s, skin="#d9a172", cloth="#d77a2a", expr=expr, bald=True, flip=flip,
                  extra=path("M-180,150 L180,330 L120,330 L-180,210 Z", "#b5551d"))


def label_box(x, y, text, size=56, fill="#f4e9d3"):
    """A comic caption box drawn into the art (only for a sign inside the world)."""
    w = len(text) * size * .62 + 60
    return rect(x, y, w, size + 40, fill, 6) + f'<text x="{x + 30}" y="{y + size + 8}" font-family="Montserrat" font-weight="800" font-size="{size}" fill="{INK}">{text}</text>'
