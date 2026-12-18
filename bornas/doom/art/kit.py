"""Drawing kit for the "born as" films: flat comic style, clean black outlines, simple faces.
Every character is drawn by one function, so they look the same in every scene.
All drawings are 2400 x 1350 (16:9) so the camera can pan and push inside them.
"""
import math

W, H = 2400, 1350
INK = "#1b1410"
LW = 7  # outline width


class Drawing(str):
    """An SVG string that also carries the rigged figures drawn into it (for the film to animate)."""
    figs = ()


def _texture():
    """Painted grain and a soft light from the upper left, laid over a background."""
    r = __import__("random").Random(11)
    dots = "".join(f'<circle cx="{r.uniform(0, 90):.1f}" cy="{r.uniform(0, 90):.1f}" r="{r.uniform(.8, 2.2):.1f}" fill="{r.choice(("#fff", "#000"))}" opacity="{r.uniform(.05, .11):.2f}"/>' for _ in range(34))
    return (f'<defs><pattern id="grain" width="90" height="90" patternUnits="userSpaceOnUse">{dots}</pattern>'
            f'<radialGradient id="keylight" cx="18%" cy="8%" r="85%"><stop offset="0" stop-color="#fff3d6" stop-opacity=".16"/><stop offset=".55" stop-color="#fff3d6" stop-opacity=".04"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></radialGradient>'
            f'<linearGradient id="floorshade" x1="0" y1="0" x2="0" y2="1"><stop offset=".72" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></linearGradient></defs>'
            f'<rect width="{W}" height="{H}" fill="url(#keylight)"/><rect width="{W}" height="{H}" fill="url(#floorshade)"/><rect width="{W}" height="{H}" fill="url(#grain)"/>')


class Drawing(str):
    """An SVG string that also carries the rigged figures drawn into it (for the film to animate)."""
    figs = ()


def svg(body, bg="#000"):
    mark = "<!--FG-->"
    body = body.replace(mark, _texture() + mark, 1) if mark in body else body + _texture()
    d = Drawing(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">'
                f'<rect width="{W}" height="{H}" fill="{bg}"/>{body}</svg>')
    d.figs = [dict(f) for f in FIGS]
    reset_figs()
    return d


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
    """A mountain range: peaks is a list of (x, height). Shadow faces on the right, ridges, optional snow caps."""
    pts = [(-50, H + 10), (-50, y)]
    for x, h in peaks:
        pts += [(x - h * 0.9, y), (x, y - h), (x + h * 0.9, y)]
    pts += [(W + 50, y), (W + 50, H + 10)]
    d = "M" + " L".join(f"{a:.0f},{b:.0f}" for a, b in pts) + " Z"
    out = path(d, col)
    dk, lt = shade(col, .78), tint(col, .18)
    for x, h in peaks:
        out += flat(f"M{x},{y - h} L{x + h * .9:.0f},{y} L{x + h * .18:.0f},{y} Q{x + h * .3:.0f},{y - h * .45:.0f} {x},{y - h} Z", dk, .85)
        out += flat(f"M{x},{y - h} L{x - h * .55:.0f},{y - h * .38:.0f} L{x - h * .35:.0f},{y - h * .4:.0f} Z", lt, .7)
        out += f'<path d="M{x},{y - h} Q{x + h * .1:.0f},{y - h * .55:.0f} {x - h * .05:.0f},{y - h * .1:.0f} M{x - h * .3:.0f},{y - h * .55:.0f} l{h * .12:.0f},{h * .25:.0f}" fill="none" stroke="{shade(col, .65)}" stroke-width="4" opacity=".6" stroke-linecap="round"/>'
    if snow:
        for x, h in peaks:
            out += path(f"M{x - h * .3:.0f},{y - h * .67:.0f} L{x},{y - h} L{x + h * .3:.0f},{y - h * .67:.0f} "
                        f"L{x + h * .12:.0f},{y - h * .6:.0f} L{x - h * .05:.0f},{y - h * .7:.0f} L{x - h * .15:.0f},{y - h * .6:.0f} Z", snow)
            out += flat(f"M{x},{y - h} L{x + h * .3:.0f},{y - h * .67:.0f} L{x + h * .12:.0f},{y - h * .6:.0f} L{x + h * .05:.0f},{y - h * .68:.0f} Z", shade(snow, .82), .9)
    out += f'<rect x="-50" y="{y - 60}" width="{W + 100}" height="70" fill="{tint(col, .4)}" opacity=".18"/>'
    return out


def hills(y, col, amp=60, waves=3, phase=0):
    pts = [(i, y - amp * math.sin(i / W * math.pi * waves + phase)) for i in range(0, W + 41, 40)]
    d = f"M-20,{H + 20} L-20,{y}" + "".join(f" L{x},{v:.0f}" for x, v in pts) + f" L{W + 20},{H + 20} Z"
    out = path(d, col)
    edge = "M" + " L".join(f"{x},{v + 10:.0f}" for x, v in pts)
    out += f'<path d="{edge}" fill="none" stroke="{tint(col, .3)}" stroke-width="10" opacity=".6" stroke-linejoin="round"/>'
    low = f"M-20,{H + 20} L-20,{y + 120}" + "".join(f" L{x},{v + 150:.0f}" for x, v in pts) + f" L{W + 20},{H + 20} Z"
    out += flat(low, shade(col, .85), .55)
    r = __import__("random").Random(int(y) + waves * 7)
    tuft = shade(col, .7)
    for _ in range(26):
        x = r.uniform(0, W); v = y - amp * math.sin(x / W * math.pi * waves + phase) + r.uniform(40, 260)
        if v < H:
            out += f'<path d="M{x - 12:.0f},{v:.0f} l6,-22 l6,18 l6,-26 l6,24 l6,-16 l4,22" fill="none" stroke="{tuft}" stroke-width="4" stroke-linejoin="round" opacity=".7"/>'
    return out


def pine(x, y, h, col="#1f3b2c", snow=None):
    w = h * 0.42
    out = rect(x - h * .04, y - h * .12, h * .08, h * .14, "#4a3222")
    for i, f in enumerate((1.0, 0.78, 0.55)):
        ty = y - h * (0.12 + i * 0.28)
        out += path(f"M{x - w * f:.0f},{ty:.0f} L{x},{ty - h * .42:.0f} L{x + w * f:.0f},{ty:.0f} Z", col)
        out += flat(f"M{x},{ty - h * .42:.0f} L{x + w * f:.0f},{ty:.0f} L{x + w * f * .15:.0f},{ty:.0f} Z", shade(col, .7), .9)
        out += f'<path d="M{x - w * f * .7:.0f},{ty - 4:.0f} l{w * f * .2:.0f},-{h * .05:.0f} l{w * f * .2:.0f},{h * .04:.0f} l{w * f * .2:.0f},-{h * .05:.0f}" fill="none" stroke="{tint(col, .25)}" stroke-width="4" opacity=".6"/>'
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
    b += "".join(f'<path d="M-226,{yy} L226,{yy}" stroke="{shade(body, .7)}" stroke-width="5"/>' for yy in (0, 45))
    b += flat("M120,-36 L226,-36 L226,86 L150,86 Z", shade(body, .78), .8)
    b += path("M-250,-40 Q0,-260 250,-40 Z", roof)
    b += flat("M40,-160 Q180,-120 250,-40 L120,-40 Q110,-110 40,-160 Z", shade(roof, .8), .85)
    b += "".join(line(i, -40, i * 0.7, -190 + abs(i) * 0.5, 5) for i in (-150, -50, 50, 150))
    if lit:
        b += '<circle cx="0" cy="35" r="120" fill="#ffd36b" opacity=".18"/>' + rect(-60, 0, 120, 70, "#ffd36b", 10)
        b += line(0, 0, 0, 70, 5) + line(-60, 35, 60, 35, 5)
    for wx in (-150, 150):
        b += ell(wx, 110, 62, 62, "#6b4a2f") + ell(wx, 110, 14, 14, INK)
        b += "".join(line(wx, 110, wx + 55 * math.cos(a), 110 + 55 * math.sin(a), 4) for a in [k_ * math.pi / 4 for k_ in range(8)])
        b += f'<path d="M{wx - 44},{80} A54,54 0 0 1 {wx + 20},{58}" fill="none" stroke="#b08a5a" stroke-width="6" opacity=".7" stroke-linecap="round"/>'
    return g(b, x, y, s)


# ---------- colour helpers ----------

def _rgb(col):
    c = col.lstrip("#")
    if len(c) == 3:
        c = "".join(ch * 2 for ch in c)
    return [int(c[i:i + 2], 16) for i in (0, 2, 4)]


def shade(col, f=.7):
    """A darker version of a colour (cel shade)."""
    if not col or not col.startswith("#"):
        return col
    return "#%02x%02x%02x" % tuple(max(0, min(255, int(v * f))) for v in _rgb(col))


def tint(col, f=.35):
    """A lighter version of a colour (highlight)."""
    if not col or not col.startswith("#"):
        return col
    return "#%02x%02x%02x" % tuple(int(v + (255 - v) * f) for v in _rgb(col))


SKIN = "#e8b089"
SKIN_D = "#c98d66"
HAIR_V = "#2b1d18"
RIM = "#ffd9a0"

# ---------- the rig: every character is nested joint groups the film animates ----------
# Each figure gets an id prefix "@@fN" (the film swaps "@@" for a per-shot prefix). A joint is
# <g id="@@fN-ua_L" transform="rotate(a, cx, cy)">; FIGS collects what the film needs to animate it.
FIGS = []
_N = [0]


def reset_figs():
    FIGS.clear(); _N[0] = 0


def new_fig(kind, r, pose, flip, light):
    _N[0] += 1
    m = {"pid": f"@@f{_N[0]}", "kind": kind, "r": r, "pose": pose, "flip": bool(flip), "light": light,
         "props": False, "eyes": [], "piv": {}, "ang": {}, "glow": False}
    FIGS.append(m)
    return m


def prop_fig(body, motion, s=1):
    """An unrigged thing that still moves as a whole (march, float, breathe, loom): one translatable group."""
    m = new_fig("prop", 1, None, False, -1)
    m["motion"], m["s"] = motion, s
    return f'<g id="{m["pid"]}-pos">{body}</g>'


def joint(m, name, a, c, inner):
    m["ang"][name], m["piv"][name] = round(a, 2), (round(c[0], 1), round(c[1], 1))
    return f'<g id="{m["pid"]}-{name}" transform="rotate({a:.2f}, {c[0]:.1f}, {c[1]:.1f})">{inner}</g>'


def capsule(x, y0, y1, w, col, light=1, rim=True, sh=None):
    """A limb segment drawn straight down from (x, y0) to (x, y1): outline, fill, cel shade, rim light."""
    sh = sh or shade(col, .72)
    out = (f'<line x1="{x:.1f}" y1="{y0:.1f}" x2="{x:.1f}" y2="{y1:.1f}" stroke="{INK}" stroke-width="{w + 2 * LW:.1f}" stroke-linecap="round"/>'
           f'<line x1="{x:.1f}" y1="{y0:.1f}" x2="{x:.1f}" y2="{y1:.1f}" stroke="{col}" stroke-width="{w:.1f}" stroke-linecap="round"/>')
    sx = x - light * w * .25
    out += f'<line x1="{sx:.1f}" y1="{y0 + w * .12:.1f}" x2="{sx:.1f}" y2="{y1 - w * .05:.1f}" stroke="{sh}" stroke-width="{w * .45:.1f}" stroke-linecap="round" opacity=".8"/>'
    if rim:
        rx = x + light * w * .33
        out += f'<line x1="{rx:.1f}" y1="{y0 + w * .22:.1f}" x2="{rx:.1f}" y2="{y1 - w * .22:.1f}" stroke="{tint(col, .55)}" stroke-width="{w * .13:.1f}" stroke-linecap="round" opacity=".8"/>'
    return out


def hand_d(x, y, r, col=SKIN, light=1, glove=False):
    sh = shade(col, .78)
    out = (f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}" fill="{col}" stroke="{INK}" stroke-width="{LW}"/>'
           f'<path d="M{x - light * r * .15:.1f},{y - r * .72:.1f} A{r * .75:.1f},{r * .75:.1f} 0 0 {0 if light > 0 else 1} {x - light * r * .15:.1f},{y + r * .72:.1f}" fill="none" stroke="{sh}" stroke-width="{r * .32:.1f}" opacity=".7"/>'
           f'<ellipse cx="{x + light * r * .72:.1f}" cy="{y - r * .3:.1f}" rx="{r * .36:.1f}" ry="{r * .28:.1f}" fill="{col}" stroke="{INK}" stroke-width="{LW * .8}"/>')
    if not glove:
        out += f'<path d="M{x - r * .45:.1f},{y + r * .35:.1f} q{r * .45:.1f},{r * .2:.1f} {r * .9:.1f},0" fill="none" stroke="{sh}" stroke-width="{LW * .55}" stroke-linecap="round"/>'
    return out


def shoe_d(x, y, r, col="#2a201b", dx=1):
    return (f'<path d="M{x - r * .9 * dx:.1f},{y - r * .55:.1f} Q{x + r * 1.9 * dx:.1f},{y - r * .8:.1f} {x + r * 1.9 * dx:.1f},{y + r * .45:.1f} L{x - r * .9 * dx:.1f},{y + r * .45:.1f} Z" '
            f'fill="{col}" stroke="{INK}" stroke-width="{LW}" stroke-linejoin="round"/>'
            f'<path d="M{x - r * .5 * dx:.1f},{y - r * .35:.1f} Q{x + r * .8 * dx:.1f},{y - r * .55:.1f} {x + r * 1.5 * dx:.1f},{y - r * .1:.1f}" fill="none" stroke="{tint(col, .3)}" stroke-width="{r * .16:.1f}" stroke-linecap="round" opacity=".8"/>')


# ---------- faces ----------

def eye_d(pid, k, x, y, r, iris="#3b2a1f", expr="neutral"):
    """An eye with white, iris, pupil, highlight and an upper lid. Its group carries the class {pid}-e{k}, so a blink
    reaches it in every expression layer; the iris, pupil and highlight sit in {pid}-p{k}, so the eyes can glance."""
    if expr in ("closed", "sleep"):
        inner = f'<path d="M{x - r * 1.2:.1f},{y:.1f} Q{x:.1f},{y + r * .9:.1f} {x + r * 1.2:.1f},{y:.1f}" fill="none" stroke="{INK}" stroke-width="{LW * .9}" stroke-linecap="round"/>'
    else:
        ry = r * (1.12 if expr == "shock" else .8)
        ir = r * (.5 if expr == "shock" else .64)
        inner = (f'<ellipse cx="{x:.1f}" cy="{y:.1f}" rx="{r * 1.15:.1f}" ry="{ry:.1f}" fill="#fbf6ee" stroke="{INK}" stroke-width="{LW * .7}"/>'
                 f'<g class="{pid}-p{k[0]}" transform="translate(0,0)">'
                 f'<circle cx="{x + r * .08:.1f}" cy="{y + r * .05:.1f}" r="{ir:.1f}" fill="{iris}"/>'
                 f'<circle cx="{x + r * .08:.1f}" cy="{y + r * .05:.1f}" r="{ir * .5:.1f}" fill="#120c09"/>'
                 f'<circle cx="{x + r * .3:.1f}" cy="{y - r * .22:.1f}" r="{r * .19:.1f}" fill="#fff"/></g>')
        lid_y = y - ry * (.2 if expr not in ("angry", "determined") else -.05)
        if expr in ("sad", "worried"):   # heavy, drooping outer lids
            inner += f'<path d="M{x - r * 1.2:.1f},{y - ry * .55:.1f} Q{x:.1f},{y - ry * 1.05:.1f} {x + r * 1.2:.1f},{y - ry * .2:.1f}" fill="none" stroke="{INK}" stroke-width="{LW * 1.1}" stroke-linecap="round"/>'
        else:
            inner += f'<path d="M{x - r * 1.25:.1f},{lid_y:.1f} Q{x:.1f},{y - ry * 1.4:.1f} {x + r * 1.25:.1f},{lid_y:.1f}" fill="none" stroke="{INK}" stroke-width="{LW * 1.1}" stroke-linecap="round"/>'
        if expr == "smile":   # cheeks push the lower lid up
            inner += f'<path d="M{x - r * 1.05:.1f},{y + ry * .75:.1f} Q{x:.1f},{y + ry * .35:.1f} {x + r * 1.05:.1f},{y + ry * .75:.1f}" fill="none" stroke="{INK}" stroke-width="{LW * .6}" stroke-linecap="round" opacity=".8"/>'
    ident = f' id="{pid}-eye{k}"' if k in ("L", "R") else ""
    return f'<g{ident} class="{pid}-e{k[0]}" transform="translate({x:.1f},{y:.1f}) scale(1,1) translate({-x:.1f},{-y:.1f})">{inner}</g>'


def brow_d(x, y, w, tilt, col=INK, th=1.0, side=1):
    """One brow; tilt > 0 lowers the inner end (angry)."""
    inner, outer = x - side * w / 2, x + side * w / 2
    yi, yo = y + tilt * w * .28, y - tilt * w * .12
    return (f'<path d="M{outer:.1f},{yo:.1f} Q{x:.1f},{y - w * .18:.1f} {inner:.1f},{yi:.1f} '
            f'L{inner:.1f},{yi + w * .15 * th:.1f} Q{x:.1f},{y - w * .02:.1f} {outer:.1f},{yo + w * .1 * th:.1f} Z" fill="{col}"/>')


TILT = {"angry": 1, "determined": .7, "sad": -.8, "shock": -.45, "worried": -.7, "smile": -.15}


EXPRS = ("neutral", "angry", "worried", "shock", "smile", "determined", "sad")


def _features(pid, r, expr, iris, brow_col, brow_th, sh, eg, ey, er, first=True):
    """Eyes, brows and mouth for one expression."""
    out = ""
    for k, sx in (("L", -1), ("R", 1)):
        out += eye_d(pid, k if first else k + expr[:3], sx * eg, ey, er, iris, expr)
    tilt = TILT.get(expr, 0)
    by = -r * .22 - (r * .06 if expr in ("shock", "worried") else 0)
    out += brow_d(-eg, by, r * .42, tilt, brow_col, brow_th, -1) + brow_d(eg, by, r * .42, tilt, brow_col, brow_th, 1)
    my, mw = r * .66, r * .23
    if expr in ("smile", "sleep"):
        out += f'<path d="M{-mw},{my} Q0,{my + mw * .85} {mw},{my}" fill="none" stroke="{INK}" stroke-width="{LW * .8}" stroke-linecap="round"/>'
    elif expr in ("sad", "worried"):
        out += f'<path d="M{-mw * .8},{my + mw * .3} Q0,{my - mw * .35} {mw * .8},{my + mw * .3}" fill="none" stroke="{INK}" stroke-width="{LW * .8}" stroke-linecap="round"/>'
    elif expr == "shock":
        out += f'<ellipse cx="0" cy="{my + mw * .2:.1f}" rx="{mw * .42:.1f}" ry="{mw * .58:.1f}" fill="#5a1d1d" stroke="{INK}" stroke-width="{LW * .7}"/>'
    elif expr == "angry":
        out += (f'<path d="M{-mw * .8:.1f},{my:.1f} L{mw * .8:.1f},{my:.1f} L{mw * .6:.1f},{my + mw * .38:.1f} L{-mw * .6:.1f},{my + mw * .38:.1f} Z" fill="#fff" stroke="{INK}" stroke-width="{LW * .8}" stroke-linejoin="round"/>'
                f'<line x1="{-mw * .7:.1f}" y1="{my + mw * .18:.1f}" x2="{mw * .7:.1f}" y2="{my + mw * .18:.1f}" stroke="{INK}" stroke-width="{LW * .4}"/>')
    elif expr == "determined":
        out += f'<path d="M{-mw * .8},{my + mw * .1} Q0,{my - mw * .14} {mw * .8},{my + mw * .1}" fill="none" stroke="{INK}" stroke-width="{LW * .9}" stroke-linecap="round"/>'
    else:
        out += f'<line x1="{-mw * .6:.1f}" y1="{my:.1f}" x2="{mw * .6:.1f}" y2="{my:.1f}" stroke="{INK}" stroke-width="{LW * .8}" stroke-linecap="round"/>'
    if expr not in ("shock", "angry"):
        out += f'<path d="M{-mw * .35:.1f},{my + mw * .5:.1f} Q0,{my + mw * .65:.1f} {mw * .35:.1f},{my + mw * .5:.1f}" fill="none" stroke="{sh}" stroke-width="{LW * .6}" opacity=".7" stroke-linecap="round"/>'
    return out


def face_d(m, r, expr, skin=SKIN, light=1, eye_k=.13, blush=False, jaw=1.0, iris="#3b2a1f", brow_col=INK, brow_th=1.0, nose=True, ears=True):
    """A detailed head centred at (0, 0) with radius r. The eyes are registered on the figure so they blink."""
    pid, sh = m["pid"], shade(skin, .8)
    out = ""
    if ears:
        for sx in (-1, 1):
            out += f'<ellipse cx="{sx * r * .98:.1f}" cy="{r * .1:.1f}" rx="{r * .2:.1f}" ry="{r * .27:.1f}" fill="{skin}" stroke="{INK}" stroke-width="{LW}"/>'
            out += f'<path d="M{sx * r * 1.0:.1f},{-r * .02:.1f} q{sx * r * .08:.1f},{r * .12:.1f} 0,{r * .24:.1f}" fill="none" stroke="{sh}" stroke-width="{LW * .7}" stroke-linecap="round"/>'
    out += (f'<path d="M{-r},{-r * .2} Q{-r},{-r * 1.05} 0,{-r * 1.05} Q{r},{-r * 1.05} {r},{-r * .2} Q{r * jaw},{r * 1.0} 0,{r * 1.08} Q{-r * jaw},{r * 1.0} {-r},{-r * .2} Z" '
            f'fill="{skin}" stroke="{INK}" stroke-width="{LW}" stroke-linejoin="round"/>')
    s = -light
    out += f'<path d="M{s * r * .5:.1f},{-r * .95:.1f} Q{s * r * 1.02:.1f},{-r * .2:.1f} {s * r * .45:.1f},{r * .98:.1f} Q{s * r * .78:.1f},{r * .1:.1f} {s * r * .5:.1f},{-r * .95:.1f} Z" fill="{sh}" opacity=".6"/>'
    out += f'<path d="M{-r * .5:.1f},{r * .84:.1f} Q0,{r * 1.0:.1f} {r * .5:.1f},{r * .84:.1f}" fill="none" stroke="{sh}" stroke-width="{LW * .9}" opacity=".6" stroke-linecap="round"/>'
    out += f'<path d="M{light * r * .88:.1f},{-r * .55:.1f} Q{light * r * 1.0:.1f},{r * .1:.1f} {light * r * .72:.1f},{r * .68:.1f}" fill="none" stroke="{RIM}" stroke-width="{LW * 1.2}" opacity=".6" stroke-linecap="round"/>'
    if blush:
        out += "".join(f'<ellipse cx="{sx * r * .56:.1f}" cy="{r * .4:.1f}" rx="{r * .2:.1f}" ry="{r * .11:.1f}" fill="#e7837a" opacity=".5"/>' for sx in (-1, 1))
    ey, eg, er = r * .08, r * .38, r * eye_k
    for sx in (-1, 1):
        m["eyes"].append((round(sx * eg, 1), round(ey, 1)))
    m["er"] = round(er, 2)
    if nose:
        out += (f'<path d="M{r * .02:.1f},{r * .14:.1f} Q{-r * .1:.1f},{r * .38:.1f} {-r * .12:.1f},{r * .44:.1f} Q{-r * .02:.1f},{r * .5:.1f} {r * .1:.1f},{r * .44:.1f}" '
                f'fill="none" stroke="{sh}" stroke-width="{LW * .8}" stroke-linecap="round"/>'
                f'<ellipse cx="{light * r * .05:.1f}" cy="{r * .33:.1f}" rx="{r * .04:.1f}" ry="{r * .08:.1f}" fill="#fff" opacity=".45"/>')
    layers = [expr] + [e for e in EXPRS if e != expr]
    m["exprs"], m["expr"] = layers, expr
    for e in layers:
        out += f'<g id="{pid}-x{e}" opacity="{1 if e == expr else 0}">' + _features(pid, r, e, iris, brow_col, brow_th, sh, eg, ey, er, first=e == expr) + '</g>'
    return out


def head(cx, cy, r, expr, skin=SKIN, ear=True, blush=False, jaw=1.0):
    """Head shape only (kept for props such as statues and portraits)."""
    out = ""
    if ear:
        out += ell(cx - r * .98, cy + r * .1, r * .2, r * .26, skin) + ell(cx + r * .98, cy + r * .1, r * .2, r * .26, skin)
    out += path(f"M{cx - r},{cy - r * .2} Q{cx - r},{cy - r * 1.05} {cx},{cy - r * 1.05} Q{cx + r},{cy - r * 1.05} {cx + r},{cy - r * .2} "
                f"Q{cx + r * jaw},{cy + r * 1.0} {cx},{cy + r * 1.08} Q{cx - r * jaw},{cy + r * 1.0} {cx - r},{cy - r * .2} Z", skin)
    out += flat(f"M{cx + r * .55},{cy - r * .7} Q{cx + r * .98},{cy} {cx + r * .5},{cy + r * .9} Q{cx + r * .85},{cy} {cx + r * .55},{cy - r * .7} Z", SKIN_D, .5)
    return out


def eyes(cx, cy, gap, r, expr):  # simple eyes, for small background faces
    e = ""
    for sx in (-1, 1):
        x = cx + sx * gap
        if expr in ("closed", "sleep"):
            e += f'<path d="M{x - r * 1.2},{cy} Q{x},{cy + r * 1.1} {x + r * 1.2},{cy}" fill="none" stroke="{INK}" stroke-width="{LW * .8}" stroke-linecap="round"/>'
        else:
            e += f'<ellipse cx="{x}" cy="{cy}" rx="{r * .75}" ry="{r}" fill="{INK}"/><circle cx="{x + r * .25}" cy="{cy - r * .35}" r="{r * .25}" fill="#fff"/>'
    return e



def mouth(cx, cy, w, expr):  # simple mouth, for small background faces
    if expr in ("smile", "sleep"):
        return f'<path d="M{cx - w},{cy} Q{cx},{cy + w * .8} {cx + w},{cy}" fill="none" stroke="{INK}" stroke-width="{LW * .8}" stroke-linecap="round"/>'
    if expr in ("sad", "worried"):
        return f'<path d="M{cx - w * .8},{cy + w * .3} Q{cx},{cy - w * .35} {cx + w * .8},{cy + w * .3}" fill="none" stroke="{INK}" stroke-width="{LW * .8}" stroke-linecap="round"/>'
    if expr == "shock":
        return ell(cx, cy + w * .2, w * .4, w * .55, "#5a1d1d")
    return line(cx - w * .6, cy, cx + w * .6, cy, LW * .8)

def hair_shine(r, light=1, col="#ffffff", op=.28):
    return (f'<path d="M{light * r * .15:.1f},{-r * 1.1:.1f} Q{light * r * .7:.1f},{-r * 1.02:.1f} {light * r * .9:.1f},{-r * .6:.1f}" fill="none" stroke="{col}" stroke-width="{LW * 1.3}" opacity="{op}" stroke-linecap="round"/>')


def strands(r, col, xs=(-.6, -.25, .15, .5)):
    return "".join(f'<path d="M{a * r:.1f},{-r * 1.08:.1f} Q{(a + .22) * r:.1f},{-r * .95:.1f} {(a + .28) * r:.1f},{-r * .72:.1f}" fill="none" stroke="{col}" stroke-width="{LW * .55}" stroke-linecap="round" opacity=".85"/>' for a in xs)


# ---------- full bodies: arms and legs with poses ----------
# angles are degrees from straight down; positive swings toward the figure's own right side of the picture (+x).
# each arm: (upper, fore), each leg: (thigh, shin). "L" is the arm/leg on the -x side of the picture.
POSES = {
    "stand":  {"armL": (-12, -6), "armR": (12, 6), "legL": (-6, -4), "legR": (6, 4)},
    "walk":   {"armL": (-25, -10), "armR": (22, 40), "legL": (-22, -8), "legR": (18, 2)},
    "run":    {"armL": (-55, 20), "armR": (40, 110), "legL": (-40, -5), "legR": (45, -20)},
    "point":  {"armL": (-12, -6), "armR": (92, 90), "legL": (-8, -4), "legR": (10, 6)},
    "raise":  {"armL": (-150, -165), "armR": (150, 165), "legL": (-10, -6), "legR": (10, 6)},
    "cast":   {"armL": (-70, -100), "armR": (70, 100), "legL": (-12, -6), "legR": (12, 6)},
    "hold":   {"armL": (-20, 55), "armR": (20, -55), "legL": (-6, -4), "legR": (6, 4)},
    "aim":    {"armL": (60, 88), "armR": (95, 90), "legL": (-14, -8), "legR": (14, 8)},
    "fist":   {"armL": (-12, -6), "armR": (160, 175), "legL": (-10, -6), "legR": (10, 6)},
    "reach":  {"armL": (-12, -6), "armR": (70, 80), "legL": (-10, -6), "legR": (16, 8)},
    "climb":  {"armL": (-35, -15), "armR": (160, 170), "legL": (-30, 10), "legR": (10, -5)},
    "face":   {"armL": (-25, 150), "armR": (25, -150), "legL": (-6, -4), "legR": (6, 4)},
    "wide":   {"armL": (-60, -70), "armR": (60, 70), "legL": (-14, -8), "legR": (14, 8)},
    "carry":  {"armL": (-15, 70), "armR": (15, -70), "legL": (-14, -4), "legR": (16, 2)},
    "hammer": {"armL": (-20, 50), "armR": (165, 150), "legL": (-12, -6), "legR": (12, 6)},
}


def _seg(x, y, a, l):
    return x + l * math.sin(math.radians(a)), y + l * math.cos(math.radians(a))


def limb(x0, y0, a1, l1, a2, l2, w, col, end="hand", end_col=SKIN, end_r=None):
    """Two outlined segments (upper and lower) ending in a hand or a shoe (unrigged; used by props)."""
    x1, y1 = _seg(x0, y0, a1, l1)
    x2, y2 = _seg(x1, y1, a2, l2)
    d = f"M{x0:.0f},{y0:.0f} L{x1:.0f},{y1:.0f} L{x2:.0f},{y2:.0f}"
    out = (f'<path d="{d}" fill="none" stroke="{INK}" stroke-width="{w + 2 * LW}" stroke-linecap="round" stroke-linejoin="round"/>'
           f'<path d="{d}" fill="none" stroke="{col}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>')
    er = end_r or w * .62
    if end == "hand":
        out += ell(x2, y2, er, er, end_col)
    elif end == "shoe":
        dx = 1 if a1 + a2 >= 0 else -1
        out += path(f"M{x2 - er * .9 * dx:.0f},{y2 - er * .5:.0f} Q{x2 + er * 1.9 * dx:.0f},{y2 - er * .7:.0f} {x2 + er * 1.8 * dx:.0f},{y2 + er * .5:.0f} "
                    f"L{x2 - er * .9 * dx:.0f},{y2 + er * .5:.0f} Z", end_col)
    return out, (x2, y2)


def rig_arm(m, side, sx, sy, a1, a2, ua, fa, w, col, hand_col, light, hand_r=None, glove=False, sleeve_end=None):
    """A rigged arm: upper arm rotates at the shoulder, forearm at the elbow. Returns (svg, hand_xy)."""
    ex, ey = sx, sy + ua
    hy = ey + fa
    fore = capsule(sx, ey, hy - w * .3, w * .92, col, light)
    if sleeve_end:
        fore += f'<line x1="{sx - w * .5:.1f}" y1="{hy - w * .62:.1f}" x2="{sx + w * .5:.1f}" y2="{hy - w * .62:.1f}" stroke="{sleeve_end}" stroke-width="{w * .26:.1f}" stroke-linecap="round"/>'
    fore += hand_d(sx, hy, hand_r or w * .62, hand_col, light, glove)
    upper = capsule(sx, sy, ey, w, col, light) + joint(m, f"fa{side}", -(a2 - a1), (ex, ey), fore)
    e = _seg(sx, sy, a1, ua)
    return joint(m, f"ua{side}", -a1, (sx, sy), upper), _seg(e[0], e[1], a2, fa)


def rig_leg(m, side, hx, hy, a1, a2, th, sn, w, col, shoe_col, light, dx):
    kx, ky = hx, hy + th
    fy = ky + sn
    shin = capsule(hx, ky, fy, w * .9, col, light, rim=False) + shoe_d(hx, fy + w * .1, w * .6, shoe_col, dx)
    thigh = capsule(hx, hy, ky, w, col, light, rim=False) + joint(m, f"sn{side}", -(a2 - a1), (kx, ky), shin)
    return joint(m, f"th{side}", -a1, (hx, hy), thigh)


def body(m, r, tw, pose, cloth, pants, skin=SKIN, shoes="#2a201b", sleeve=None, arm_w=None, leg_w=None, hem=None, light=1):
    """Rigged legs (drawn behind the torso) and arms (in front) for a figure whose head radius is r.
    Returns (back, front, hands) where hands = (left_hand_xy, right_hand_xy)."""
    P = POSES[pose] if isinstance(pose, str) else pose
    m["pose"], m["pose_name"] = P, pose if isinstance(pose, str) else "custom"
    hem = hem if hem is not None else r * 3.6
    aw, lw = arm_w or r * .5, leg_w or r * .62
    back = ""
    for side, k in ((-1, "L"), (1, "R")):
        a1, a2 = P["leg" + k]
        back += rig_leg(m, k, side * tw * .45, hem - r * .3, a1, a2, r * 1.5, r * 1.45, lw, pants, shoes, light, side)
    front, hands = "", []
    for side, k in ((-1, "L"), (1, "R")):
        a1, a2 = P["arm" + k]
        svg_, hxy = rig_arm(m, k, side * tw * .82, r * 1.45, a1, a2, r * 1.25, r * 1.15, aw, sleeve or cloth, skin, light, aw * .62)
        front += svg_; hands.append(hxy)
    m["waist"] = (0, round(hem - r * .3, 1))
    return back, front, tuple(hands)


def torso_d(tw, top, hem, col, light=1, robe=False, folds=True):
    """Shoulders-to-hem torso with cel shade, folds and a rim light."""
    w2 = tw * (1.15 if robe else 1)
    out = path(f"M{-w2},{hem} L{-tw},{top + tw * .45} Q{-tw},{top + tw * .1} {-tw * .5},{top} L{tw * .5},{top} Q{tw},{top + tw * .1} {tw},{top + tw * .45} L{w2},{hem} Z", col)
    s = -light
    out += flat(f"M{s * tw * .4},{top + 6} Q{s * tw * .98},{top + tw * .25} {s * w2 * .94},{hem - 4} L{s * w2 * .5},{hem - 4} Q{s * tw * .55},{top + tw * .6} {s * tw * .4},{top + 6} Z", shade(col, .68), .85)
    if folds:
        for a, b in ((-.42, -.3), (.08, .16), (.46, .4)):
            out += f'<path d="M{a * tw:.1f},{top + (hem - top) * .3:.1f} Q{(a + .05) * tw:.1f},{top + (hem - top) * .7:.1f} {b * w2:.1f},{hem - 6:.1f}" fill="none" stroke="{shade(col, .62)}" stroke-width="{LW * .8}" stroke-linecap="round" opacity=".75"/>'
    out += f'<path d="M{light * tw * .95:.1f},{top + tw * .35:.1f} L{light * w2 * .97:.1f},{hem - 14:.1f}" stroke="{tint(col, .5)}" stroke-width="{LW * 1.1}" opacity=".7" stroke-linecap="round"/>'
    return out


def _light(flip):
    """The scene light comes from the left: in a flipped figure that is its own +x side."""
    return 1 if flip else -1


# ---------- Victor at every age ----------

def victor_hair(cx, cy, r, age, light=1):
    if age == 0:
        return path(f"M{cx - r * .2},{cy - r * .95} q{r * .25},{-r * .45} {r * .45},{-r * .05} q{-r * .15},{-r * .05} {-r * .2},{r * .15} Z", HAIR_V)
    out = path(f"M{cx - r * 1.05},{cy - r * .05} Q{cx - r * 1.15},{cy - r * 1.25} {cx - r * .1},{cy - r * 1.22} "
               f"Q{cx + r * .95},{cy - r * 1.3} {cx + r * 1.08},{cy - r * .2} Q{cx + r * .9},{cy - r * .55} {cx + r * .6},{cy - r * .62} "
               f"Q{cx + r * .2},{cy - r * .45} {cx},{cy - r * .7} Q{cx - r * .35},{cy - r * .5} {cx - r * .75},{cy - r * .6} "
               f"Q{cx - r * .9},{cy - r * .4} {cx - r * 1.05},{cy - r * .05} Z", HAIR_V)
    return out + strands(r, "#5a4036") + hair_shine(r, light)


def victor(age, expr="neutral", x=0, y=0, s=1, outfit=None, scar=False, bandage=False, flip=False, arms="down",
           pose=None, pants="#2f2a26", prop=None, robe=False):
    """Victor von Doom, rigged. age: 0 baby, 4, 11, 16, 19 (college), 25 (traveller)."""
    r = {0: 70, 4: 88, 11: 92, 16: 90, 19: 88, 25: 88}[age]
    torso_w = {0: 90, 4: 120, 11: 150, 16: 175, 19: 190, 25: 195}[age]
    cloth = outfit or {0: "#efe3c8", 4: "#7a4a2a", 11: "#6d3b2b", 16: "#4b5b39", 19: "#2f5a3f", 25: "#5b4a3a"}[age]
    lt = _light(flip)
    m = new_fig("victor", r, None, flip, lt)
    m["s"] = s
    back, front, hands = "", "", ((0, 0), (0, 0))
    if pose and age > 0:
        torso_w *= .8
        back, front, hands = body(m, r, torso_w, pose, cloth, cloth if robe else pants, light=lt)
    up = ""
    if age == 0:  # swaddled baby
        up += path(f"M{-torso_w},{r * .6} Q{-torso_w * 1.2},{r * 3.4} 0,{r * 3.6} Q{torso_w * 1.2},{r * 3.4} {torso_w},{r * .6} Q0,{r * .2} {-torso_w},{r * .6} Z", cloth)
        up += flat(f"M{-lt * torso_w * .2},{r * .8} Q{-lt * torso_w * 1.1},{r * 2.2} {-lt * torso_w * .3},{r * 3.5} Q{-lt * torso_w * .9},{r * 2.2} {-lt * torso_w * .2},{r * .8} Z", shade(cloth, .8), .8)
        up += f'<path d="M{-torso_w * .9},{r * 1.6} Q0,{r * 2.1} {torso_w * .9},{r * 1.4}" fill="none" stroke="{INK}" stroke-width="5"/>'
        up += f'<path d="M{-torso_w * .8},{r * 2.4} Q0,{r * 2.9} {torso_w * .8},{r * 2.2}" fill="none" stroke="{shade(cloth, .7)}" stroke-width="5"/>'
    else:
        sh = r * 1.0
        up += torso_d(torso_w, sh, r * 3.6, cloth, lt)
        up += front
        if age == 19:  # turtleneck
            up += rect(-r * .45, r * .78, r * .9, r * .45, cloth, 18)
        else:
            up += path(f"M{-r * .4},{sh - 4} L0,{sh + r * .5} L{r * .4},{sh - 4} Z", SKIN)
            up += rect(-r * .3, r * .7, r * .6, r * .45, SKIN, 10)
            up += f'<path d="M{-r * .42},{sh - 2} L0,{sh + r * .52} L{r * .42},{sh - 2}" fill="none" stroke="{shade(cloth, .6)}" stroke-width="{LW * 1.2}" stroke-linejoin="round"/>'
    hd = face_d(m, r, "sleep" if age == 0 and expr == "neutral" else expr, light=lt, eye_k=.17 if age <= 4 else .13,
                blush=age <= 4, jaw=1.0 if age < 16 else .9, brow_th=1.0 + (age >= 16) * .3) if age > 0 else ""
    if age == 0:
        hd = face_d(m, r, "sleep" if expr == "neutral" else expr, light=lt, eye_k=.17, blush=True, nose=False)
    hd += victor_hair(0, 0, r, age, lt)
    if scar:
        hd += f'<path d="M{r * .15},{-r * .55} q{r * .2},{r * .35} {r * .05},{r * .7}" fill="none" stroke="#a5413a" stroke-width="6" stroke-linecap="round"/>'
        hd += f'<path d="M{r * .1:.1f},{-r * .32:.1f} l{r * .2:.1f},{r * .03:.1f} M{r * .13:.1f},{-r * .05:.1f} l{r * .2:.1f},{r * .02:.1f}" stroke="#a5413a" stroke-width="4" stroke-linecap="round"/>'
    if bandage:
        hd += path(f"M{-r * 1.02},{-r * .45} L{r * 1.02},{-r * .65} L{r * 1.02},{-r * .2} L{-r * 1.02},{0} Z", "#f4efe6")
        hd += path(f"M{-r * .7},{r * .35} L{r * .98},{r * .1} L{r * .9},{r * .5} L{-r * .6},{r * .72} Z", "#f4efe6")
    up += joint(m, "head", 0, (0, r * .95), hd)
    if prop:
        up += prop(hands); m["props"] = True
    m.setdefault("waist", (0, r * 3.3))
    b = back + joint(m, "lean", 0, m["waist"], up)
    return f'<g id="{m["pid"]}-pos">' + g(b, x, y, s, flip=flip) + '</g>'


def doom(x=0, y=0, s=1, glow=False, hood=True, full=False, pose=None, prop=None, magic=None, flip=False, face=None):
    """Doctor Doom, rigged: steel mask with rivets and seams, green hood and cloak, plated armour.
    pose= gives him posed arms (and legs when full); magic= a colour glowing in both hands; face= an unmasked expression."""
    M, MD, GR, GRD = "#9aa3a8", "#6f777c", "#2f6b3f", "#204a2c"
    lt = _light(flip)
    m = new_fig("doom", 118, None, flip, lt)
    m["s"] = s
    m["glow"] = bool(glow)
    hands = ((-260, 660), (260, 660))
    arms, legs = "", ""
    if pose:
        P = POSES[pose] if isinstance(pose, str) else pose
        m["pose"], m["pose_name"] = P, pose if isinstance(pose, str) else "custom"
        m["full"] = bool(full)
        hl = []
        for side, k in ((-1, "L"), (1, "R")):
            a1, a2 = P["arm" + k]
            a_, hxy = rig_arm(m, k, side * 205, 300, a1, a2, 220, 200, 92, M, MD, lt, 56, glove=True)
            arms += a_; hl.append(hxy)
        hands = tuple(hl)
        if magic:
            for k, (hx, hy) in zip("LR", hands):
                arms += (f'<g id="{m["pid"]}-mag{k}"><circle cx="{hx:.0f}" cy="{hy:.0f}" r="150" fill="{magic}" opacity=".25"/><circle cx="{hx:.0f}" cy="{hy:.0f}" r="80" fill="{magic}" opacity=".45"/>'
                         f'<circle cx="{hx:.0f}" cy="{hy:.0f}" r="30" fill="#fff" opacity=".9"/></g>')
            m["magic"] = [list(map(lambda v: round(v, 1), h)) for h in hands]
        if full:
            for side, k in ((-1, "L"), (1, "R")):
                a1, a2 = P["leg" + k]
                legs += rig_leg(m, k, side * 95, 640, a1, a2, 200, 190, 112, MD, "#4a5156", lt, side)
    b = ""
    if full and not pose:
        b += path("M-120,560 L-150,980 L-40,980 L-20,600 Z", MD) + path("M120,560 L150,980 L40,980 L20,600 Z", MD)
        b += path("M-170,960 L-30,960 L-20,1010 L-180,1010 Z", "#4a5156") + path("M170,960 L30,960 L20,1010 L180,1010 Z", "#4a5156")
    # cloak behind, with folds
    b += path("M-150,100 Q-330,500 -300,1000 L300,1000 Q330,500 150,100 Z", GRD)
    b += "".join(f'<path d="M{a},{200} Q{a * 1.5},{600} {a * 1.85},{990}" fill="none" stroke="#163520" stroke-width="9" stroke-linecap="round"/>' for a in (-120, -60, 60, 120))
    b += legs
    up = ""
    # armoured body: breastplate, green tunic, belt
    up += path("M-210,330 Q-210,180 -110,160 L110,160 Q210,180 210,330 L190,700 L-190,700 Z", M)
    up += flat(f"M{-lt * 60},170 Q{-lt * 205},190 {-lt * 205},330 L{-lt * 188},690 L{-lt * 120},690 Z", MD, .8)
    up += f'<path d="M{lt * 175},230 Q{lt * 200},300 {lt * 196},420" stroke="#e6eaed" stroke-width="10" opacity=".55" fill="none" stroke-linecap="round"/>'
    up += path("M-140,330 L140,330 L170,700 L-170,700 Z", GR)
    up += flat(f"M{-lt * 20},335 L{-lt * 140},335 L{-lt * 168},695 L{-lt * 60},695 Z", GRD, .7)
    up += f'<path d="M0,340 L0,600" stroke="{GRD}" stroke-width="8"/>'
    up += "".join(f'<circle cx="{sx * 175}" cy="{yy}" r="9" fill="{MD}" stroke="{INK}" stroke-width="3"/>' for sx in (-1, 1) for yy in (250, 400, 550))
    up += path("M-190,610 L190,610 L180,660 L-180,660 Z", "#7a5a2a")  # belt
    up += f'<path d="M-185,622 L185,622" stroke="#a07a3a" stroke-width="6"/>'
    up += ell(0, 635, 34, 28, "#c9a24a") + f'<circle cx="-8" cy="626" r="8" fill="#fff3c4" opacity=".8"/>'
    if pose:
        for sx in (-1, 1):  # pauldrons with lames
            up += ell(sx * 205, 330, 80, 70, M)
            up += f'<path d="M{sx * 140},{330} Q{sx * 205},{300} {sx * 275},{335}" stroke="{MD}" stroke-width="7" fill="none"/><path d="M{sx * 150},{360} Q{sx * 205},{332} {sx * 270},{368}" stroke="{MD}" stroke-width="7" fill="none"/>'
            up += f'<path d="M{sx * 165},{295} Q{sx * 205},{278} {sx * 245},{292}" stroke="#eef2f4" stroke-width="8" opacity=".6" fill="none" stroke-linecap="round"/>'
        up += arms
    else:
        up += path("M-215,320 Q-300,330 -300,450 L-250,640 L-190,620 L-200,420 Z", M) + path("M215,320 Q300,330 300,450 L250,640 L190,620 L200,420 Z", M)
        up += flat(f"M{-lt * 215},330 Q{-lt * 290},340 {-lt * 290},450 L{-lt * 255},620 L{-lt * 230},620 L{-lt * 240},440 Z", MD, .8)
        up += ell(-260, 660, 55, 48, MD) + ell(260, 660, 55, 48, MD)
    # gold cloak clasps and chain
    up += "".join(f'<circle cx="{sx * 150}" cy="175" r="30" fill="#c9a24a" stroke="{INK}" stroke-width="{LW}"/><circle cx="{sx * 156}" cy="167" r="8" fill="#fff3c4" opacity=".8"/>' for sx in (-1, 1))
    up += '<path d="M-120,185 Q0,240 120,185" fill="none" stroke="#c9a24a" stroke-width="9" stroke-dasharray="16 8"/>'
    hd = ""
    if hood:
        hd += path("M-175,40 Q-190,-200 0,-215 Q190,-200 175,40 L160,200 L-160,200 Z", GR)
        hd += f'<path d="M{-lt * 150},-120 Q{-lt * 170},20 {-lt * 150},190" stroke="{GRD}" stroke-width="10" fill="none" stroke-linecap="round"/>'
        hd += f'<path d="M{lt * 60},-205 Q{lt * 170},-170 {lt * 172},-20" stroke="#7fbf8f" stroke-width="8" opacity=".6" fill="none" stroke-linecap="round"/>'
    if face:  # unmasked: Victor's own face inside the hood
        fm = face_d(m, 118, face, light=lt, jaw=.9, brow_th=1.3)
        hd += f'<g transform="translate(0,-15)">{fm}{victor_hair(0, 0, 118, 25, lt)}</g>'
        if hood:
            hd += path("M-175,40 Q-150,-170 0,-185 Q150,-170 175,40 Q150,-110 0,-125 Q-150,-110 -175,40 Z", GR)
    else:
        sh = "M-110,-120 Q-115,-160 0,-165 Q115,-160 110,-120 L108,60 Q100,120 0,135 Q-100,120 -108,60 Z"
        hd += path(sh, M)
        hd += flat(f"M{-lt * 40},-160 Q{-lt * 110},-150 {-lt * 108},-60 L{-lt * 105},60 Q{-lt * 95},115 {-lt * 30},130 Q{-lt * 80},40 {-lt * 40},-160 Z", MD, .75)
        hd += f'<path d="M-104,-72 Q0,-92 104,-72" stroke="{INK}" stroke-width="5" fill="none"/>'
        hd += f'<path d="M0,-158 L0,-80 M-15,-18 L0,36 L15,-18" stroke="{shade(M, .6)}" stroke-width="5" fill="none" stroke-linejoin="round"/>'
        hd += f'<path d="M-106,22 Q-70,30 -58,100 M106,22 Q70,30 58,100" stroke="{INK}" stroke-width="4" fill="none"/>'
        for sx in (-1, 1):  # eye slots
            hd += path(f"M{sx * 18},-25 L{sx * 82},-32 L{sx * 78},-8 L{sx * 20},-4 Z", INK)
        hd += f'<path d="M-62,72 L62,72" stroke="{INK}" stroke-width="8" stroke-linecap="round"/>'
        hd += "".join(f'<path d="M{xx},84 L{xx},108" stroke="{INK}" stroke-width="5" stroke-linecap="round"/>' for xx in (-36, -18, 0, 18, 36))
        hd += "".join(f'<circle cx="{xx}" cy="{yy}" r="7" fill="{MD}" stroke="{INK}" stroke-width="3"/><circle cx="{xx - 2}" cy="{yy - 2}" r="2.5" fill="#fff" opacity=".8"/>'
                      for xx, yy in ((-95, -128), (95, -128), (-99, 5), (99, 5), (-82, 92), (82, 92)))
        hd += f'<path d="M{lt * 75},-148 Q{lt * 40},-160 {lt * 8},-155" stroke="#fff" stroke-width="9" opacity=".45" fill="none" stroke-linecap="round"/>'
        hd += f'<path d="M{-lt * 55},-5 l{-lt * 22},30 M{lt * 60},40 l{lt * 18},-10" stroke="{MD}" stroke-width="4" stroke-linecap="round"/>'
        if glow:
            hd += (f'<g id="{m["pid"]}-glow">' + "".join(path(f"M{sx * 18},-25 L{sx * 82},-32 L{sx * 78},-8 L{sx * 20},-4 Z", "#ffcc33") for sx in (-1, 1))
                   + "".join(f'<circle cx="{sx * 50}" cy="-18" r="70" fill="#ffcc33" opacity=".25"/>' for sx in (-1, 1)) + '</g>')
        if hood:
            hd += path("M-175,40 Q-150,-170 0,-185 Q150,-170 175,40 Q150,-110 0,-125 Q-150,-110 -175,40 Z", GR)
            hd += f'<path d="M{lt * 30},-182 Q{lt * 150},-165 {lt * 168},0" stroke="#7fbf8f" stroke-width="7" opacity=".55" fill="none" stroke-linecap="round"/>'
    up += joint(m, "head", 0, (0, 160), hd)
    if prop:
        up += prop(hands); m["props"] = True
    m["waist"] = (0, 640)
    b += joint(m, "lean", 0, (0, 640), up)
    return f'<g id="{m["pid"]}-pos">' + g(b, x, y, s, flip=flip) + '</g>'


# ---------- the people around him ----------

def person(x, y, s=1, skin=SKIN, hair="#5a3a28", hair_style="short", cloth="#6a6a8a", expr="neutral",
           beard=None, mustache=None, hat=None, age_r=90, flip=False, extra="", earrings=False, bald=False,
           pose=None, pants="#3b3430", prop=None, robe=False):
    """A rigged figure; with pose= it gets arms and legs. prop(hands) returns SVG drawn in front, in the figure's own coordinates."""
    r = age_r
    tw = r * 2.0 if not pose else r * 1.55
    lt = _light(flip)
    m = new_fig("person", r, None, flip, lt)
    m["s"] = s
    hair_back = ""
    if hair_style == "long" and hair:
        hair_back = path(f"M{-r * 1.1},{-r * .3} Q{-r * 1.4},{r * 2.0} {-r * 1.2},{r * 2.4} L{r * 1.2},{r * 2.4} Q{r * 1.4},{r * 2.0} {r * 1.1},{-r * .3} Z", hair)
        hair_back += flat(f"M{-lt * r * .6},{-r * .2} Q{-lt * r * 1.3},{r * 1.2} {-lt * r * 1.15},{r * 2.35} L{-lt * r * .7},{r * 2.35} Z", shade(hair, .7), .8)
    front, back, hands = "", "", ((0, 0), (0, 0))
    if pose:
        back, front, hands = body(m, r, tw, pose, cloth, cloth if robe else pants, skin, light=lt)
    hem = r * 3.6 if not robe else r * 4.6
    up = hair_back
    up += torso_d(tw, r * 1.0, hem, cloth, lt, robe=robe)
    up += (extra if pose else "") + front
    up += rect(-r * .3, r * .7, r * .6, r * .45, skin, 10)
    hd = face_d(m, r, expr, skin, lt, nose=True)
    hc = hair or "#000"
    if hair_style == "long" and hair:
        hd += path(f"M{-r * 1.08},{-r * .1} Q{-r * 1.1},{-r * 1.25} 0,{-r * 1.2} Q{r * 1.1},{-r * 1.25} {r * 1.08},{-r * .1} Q{r * .5},{-r * .75} 0,{-r * .8} Q{-r * .5},{-r * .75} {-r * 1.08},{-r * .1} Z", hair)
        hd += strands(r, shade(hc, .7)) + hair_shine(r, lt)
    elif hair_style == "braid" and hair:
        hd += path(f"M{-r * 1.08},{-r * .1} Q{-r * 1.1},{-r * 1.25} 0,{-r * 1.2} Q{r * 1.1},{-r * 1.25} {r * 1.08},{-r * .1} Q{r * .5},{-r * .75} 0,{-r * .8} Q{-r * .5},{-r * .75} {-r * 1.08},{-r * .1} Z", hair)
        hd += "".join(ell(r * 1.05, r * (.2 + i * .42), r * .2, r * .24, hair) for i in range(5))
        hd += strands(r, shade(hc, .7)) + hair_shine(r, lt)
    elif not bald and hair:
        hd += path(f"M{-r * 1.04},{-r * .15} Q{-r * 1.1},{-r * 1.2} 0,{-r * 1.18} Q{r * 1.1},{-r * 1.2} {r * 1.04},{-r * .15} Q{r * .7},{-r * .7} {r * .2},{-r * .72} Q{-r * .5},{-r * .62} {-r * 1.04},{-r * .15} Z", hair)
        hd += strands(r, shade(hc, .7), (-.7, -.35, 0, .35)) + hair_shine(r, lt)
    elif bald:
        hd += f'<ellipse cx="{lt * r * .35:.1f}" cy="{-r * .72:.1f}" rx="{r * .3:.1f}" ry="{r * .14:.1f}" fill="#fff" opacity=".35" transform="rotate({lt * 25}, {lt * r * .35:.1f}, {-r * .72:.1f})"/>'
    if beard:
        hd += path(f"M{-r * .95},{r * .05} Q{-r * .9},{r * 1.45} 0,{r * 1.55} Q{r * .9},{r * 1.45} {r * .95},{r * .05} Q{r * .6},{r * .65} 0,{r * .62} Q{-r * .6},{r * .65} {-r * .95},{r * .05} Z", beard)
        hd += "".join(f'<path d="M{a * r:.1f},{r * .85:.1f} q{r * .05:.1f},{r * .3:.1f} 0,{r * .5:.1f}" fill="none" stroke="{shade(beard, .65)}" stroke-width="{LW * .6}" stroke-linecap="round"/>' for a in (-.5, -.15, .2, .5))
    if mustache:
        hd += path(f"M{-r * .7},{r * .62} Q{-r * .35},{r * .3} 0,{r * .45} Q{r * .35},{r * .3} {r * .7},{r * .62} Q{r * .3},{r * .55} 0,{r * .6} Q{-r * .3},{r * .55} {-r * .7},{r * .62} Z", mustache)
    if earrings:
        hd += f'<circle cx="{-r * .98}" cy="{r * .45}" r="{r * .12}" fill="none" stroke="#e1b13c" stroke-width="7"/>'
        hd += f'<circle cx="{r * .98}" cy="{r * .45}" r="{r * .12}" fill="none" stroke="#e1b13c" stroke-width="7"/>'
    if hat == "crown":
        hd += path(f"M{-r * .8},{-r * .8} L{-r * .9},{-r * 1.6} L{-r * .45},{-r * 1.2} L0,{-r * 1.75} L{r * .45},{-r * 1.2} L{r * .9},{-r * 1.6} L{r * .8},{-r * .8} Z", "#e1b13c")
        hd += flat(f"M{-lt * r * .1},{-r * .85} L{-lt * r * .45},{-r * 1.2} L{-lt * r * .9},{-r * 1.6} L{-lt * r * .8},{-r * .85} Z", "#b8861f", .8)
        hd += f'<circle cx="0" cy="{-r * 1.05}" r="{r * .12}" fill="#b3261e" stroke="{INK}" stroke-width="4"/><circle cx="{-r * .5}" cy="{-r * 1.0}" r="{r * .07}" fill="#2f6b9e"/><circle cx="{r * .5}" cy="{-r * 1.0}" r="{r * .07}" fill="#2f6b9e"/>'
    elif hat == "helmet":
        hd += path(f"M{-r * 1.12},{-r * .25} Q{-r * 1.1},{-r * 1.35} 0,{-r * 1.35} Q{r * 1.1},{-r * 1.35} {r * 1.12},{-r * .25} L{r * 1.35},{-r * .2} L{-r * 1.35},{-r * .2} Z", "#4f5d6b")
        hd += f'<path d="M{lt * r * .2:.1f},{-r * 1.28:.1f} Q{lt * r * .8:.1f},{-r * 1.15:.1f} {lt * r * .98:.1f},{-r * .5:.1f}" fill="none" stroke="#c9d3dc" stroke-width="{LW * 1.2}" opacity=".55" stroke-linecap="round"/>'
        hd += f'<circle cx="0" cy="{-r * .9:.1f}" r="{r * .1:.1f}" fill="#c9a24a" stroke="{INK}" stroke-width="4"/>'
    elif hat == "fur":
        hd += path(f"M{-r * 1.1},{-r * .35} Q{-r * 1.2},{-r * 1.45} 0,{-r * 1.45} Q{r * 1.2},{-r * 1.45} {r * 1.1},{-r * .35} Z", "#5b3f2b")
        hd += "".join(f'<path d="M{a * r:.1f},{-r * 1.3:.1f} l{r * .06:.1f},{r * .25:.1f}" stroke="#3e2a1c" stroke-width="5" stroke-linecap="round"/>' for a in (-.8, -.45, -.1, .25, .6))
    up += joint(m, "head", 0, (0, r * .95), hd)
    if not pose:
        up += extra
    if prop:
        up += prop(hands); m["props"] = True
    m.setdefault("waist", (0, round(hem - r * .3, 1)))
    b = back + joint(m, "lean", 0, m["waist"], up)
    return f'<g id="{m["pid"]}-pos">' + g(b, x, y, s, flip=flip) + '</g>'


def soldier(x, y, s=1, flip=False, rifle=True, **kw):
    extra = ""
    if rifle and not kw.get("pose"):
        extra = path("M-150,300 L60,150 L75,170 L-135,322 Z", "#4a3222") + path("M40,165 L250,15 L262,32 L55,182 Z", "#3a3f45") + ell(-60, 235, 34, 28, SKIN) + ell(60, 165, 30, 26, SKIN)
    kw.setdefault("expr", "angry")
    return person(x, y, s, cloth="#465566", pants="#2f3a46", hat="helmet", mustache="#3a2a20", flip=flip, extra=extra, **kw)


def mother(x, y, s=1, expr="neutral", flip=False, **kw):
    shawl = path("M-185,200 Q0,330 185,200 L200,330 L-200,330 Z", "#2f6b3f") if not kw.get("pose") else path("M-140,110 Q0,230 140,110 L130,200 Q0,300 -130,200 Z", "#2f6b3f")
    kw.setdefault("robe", bool(kw.get("pose")))
    return person(x, y, s, hair="#20151a", hair_style="long", cloth="#7a2335", expr=expr, earrings=True, flip=flip, extra=shawl, **kw)


def father(x, y, s=1, expr="neutral", flip=False, coat=True, **kw):
    strap = line(-120, 110, 130, 320, 16, "#4a3222") if coat else ""
    return person(x, y, s, hair="#3a2a20", cloth="#6b5233" if coat else "#d9d2c2", pants="#3a2e24", beard="#3a2a20", expr=expr, flip=flip, extra=strap, **kw)


def valeria(x, y, s=1, expr="neutral", age_r=80, flip=False, **kw):
    kw.setdefault("robe", bool(kw.get("pose")))
    return person(x, y, s, hair="#9a5b2e", hair_style="braid", cloth="#3d6f8f", pants="#2a2a3a", expr=expr, age_r=age_r, flip=flip, **kw)


def boris(x, y, s=1, expr="neutral", flip=False, **kw):
    return person(x, y, s, hair="#8f8a86", cloth="#5b3f2b", mustache="#d8d4cf", hat="fur", expr=expr, flip=flip, **kw)


def reed(x, y, s=1, expr="neutral", flip=False, suit=False, grey=False, **kw):
    """Reed Richards. suit=True: the blue hero suit (plain, no logo). grey=True: grey temples (older)."""
    vest = path("M-120,100 L-60,330 L60,330 L120,100 Z", "#3c5f86") if not suit else ""
    extra = vest + (f'<path d="M-92,-60 q-10,30 0,50 M92,-60 q10,30 0,50" stroke="#d8d4cf" stroke-width="14" fill="none" stroke-linecap="round"/>' if grey or suit else "")
    return person(x, y, s, hair="#6b4a2e", cloth="#2f5f9e" if suit else "#d9d2c2", pants="#2f5f9e" if suit else "#3b3430", expr=expr, flip=flip, extra=extra, **kw)


def king(x, y, s=1, expr="angry", flip=False, **kw):
    cape = path("M-200,120 L-215,330 L215,330 L200,120 Z", "#8c1f2a") if not kw.get("pose") else ""
    return person(x, y, s, hair="#1f1a17", cloth="#8c1f2a", pants="#2a1a1a", beard="#1f1a17", hat="crown", expr=expr, flip=flip, extra=cape, **kw)


def monk(x, y, s=1, expr="neutral", flip=False, **kw):
    sash = path("M-180,150 L180,330 L120,330 L-180,210 Z", "#b5551d") if not kw.get("pose") else path("M-130,110 L140,330 L90,330 L-130,170 Z", "#b5551d")
    kw.setdefault("robe", bool(kw.get("pose")))
    return person(x, y, s, skin="#d9a172", cloth="#d77a2a", expr=expr, bald=True, flip=flip, extra=sash, **kw)


def label_box(x, y, text, size=56, fill="#f4e9d3"):
    """A comic caption box drawn into the art (only for a sign inside the world)."""
    w = len(text) * size * .62 + 60
    return rect(x, y, w, size + 40, fill, 6) + f'<text x="{x + 30}" y="{y + size + 8}" font-family="Montserrat" font-weight="800" font-size="{size}" fill="{INK}">{text}</text>'
