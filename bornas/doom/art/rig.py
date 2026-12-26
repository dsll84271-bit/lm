"""Rigged, detailed characters for animated scenes (inline SVG + GSAP).

A figure is nested <g> groups that each rotate around a joint: torso lean (waist), head (neck),
shoulder -> elbow, hip -> knee. Every joint group carries transform="rotate(A, cx, cy)" and the
film tweens that attribute, so limbs really move. Angles follow kit.POSES: degrees from straight
down, positive toward the figure's own +x side; the SVG angle is the negative of that.

Detail over kit.py: cel shading on every limb, a warm rim light on the side facing the light,
eyes with whites, irises and lids (they blink), noses, ears, robe folds, contact shadows.
"""
import math
from kit import INK, LW, SKIN, SKIN_D, HAIR_V

RIM = "#ffb35c"


def _r(p, a, c):  # rotate point p by SVG angle a (deg, clockwise on screen) around c
    t = math.radians(a)
    x, y = p[0] - c[0], p[1] - c[1]
    return (c[0] + x * math.cos(t) - y * math.sin(t), c[1] + x * math.sin(t) + y * math.cos(t))


def capsule(x, y0, y1, w, col, shade, light=1, rim=True):
    """A limb segment drawn straight down from (x, y0) to (x, y1): outline, fill, shade strip, rim light."""
    out = (f'<line x1="{x:.1f}" y1="{y0:.1f}" x2="{x:.1f}" y2="{y1:.1f}" stroke="{INK}" stroke-width="{w + 2 * LW:.1f}" stroke-linecap="round"/>'
           f'<line x1="{x:.1f}" y1="{y0:.1f}" x2="{x:.1f}" y2="{y1:.1f}" stroke="{col}" stroke-width="{w:.1f}" stroke-linecap="round"/>')
    sx = x - light * w * .26
    out += f'<line x1="{sx:.1f}" y1="{y0 + w * .15:.1f}" x2="{sx:.1f}" y2="{y1 - w * .05:.1f}" stroke="{shade}" stroke-width="{w * .42:.1f}" stroke-linecap="round" opacity=".55"/>'
    if rim:
        rx = x + light * w * .36
        out += f'<line x1="{rx:.1f}" y1="{y0 + w * .2:.1f}" x2="{rx:.1f}" y2="{y1 - w * .2:.1f}" stroke="{RIM}" stroke-width="{w * .12:.1f}" stroke-linecap="round" opacity=".7"/>'
    return out


def hand(x, y, r, col=SKIN, shade=SKIN_D, light=1):
    return (f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}" fill="{col}" stroke="{INK}" stroke-width="{LW}"/>'
            f'<path d="M{x - light * r * .2:.1f},{y - r * .75:.1f} A{r * .78:.1f},{r * .78:.1f} 0 0 {0 if light > 0 else 1} {x - light * r * .2:.1f},{y + r * .75:.1f}" fill="none" stroke="{shade}" stroke-width="{r * .35:.1f}" opacity=".5"/>'
            f'<ellipse cx="{x + light * r * .7:.1f}" cy="{y - r * .35:.1f}" rx="{r * .38:.1f}" ry="{r * .3:.1f}" fill="{col}" stroke="{INK}" stroke-width="{LW * .8}"/>')


def shoe(x, y, r, col="#2a201b"):
    return (f'<path d="M{x - r * .9:.1f},{y - r * .55:.1f} Q{x + r * 1.9:.1f},{y - r * .8:.1f} {x + r * 1.9:.1f},{y + r * .45:.1f} L{x - r * .9:.1f},{y + r * .45:.1f} Z" '
            f'fill="{col}" stroke="{INK}" stroke-width="{LW}" stroke-linejoin="round"/>'
            f'<line x1="{x - r * .8:.1f}" y1="{y + r * .3:.1f}" x2="{x + r * 1.75:.1f}" y2="{y + r * .3:.1f}" stroke="#000" stroke-width="{r * .22:.1f}" opacity=".35"/>')


class Fig:
    """One rigged character. Build its SVG with svg(); animate with Anim.pose()."""

    def __init__(self, pid, x, y, s=1.0, flip=False, r=90, tw=118, light=1):
        self.pid, self.x, self.y, self.s, self.flip, self.r, self.tw = pid, x, y, s, flip, r, tw
        self.light = light  # +1: light comes from the figure's own +x side
        self.ang, self.piv = {}, {}
        r = self.r
        self.SH = {"L": (-tw * .82, r * 1.45), "R": (tw * .82, r * 1.45)}
        self.HIP = {"L": (-tw * .42, r * 3.3), "R": (tw * .42, r * 3.3)}
        self.UA, self.FA, self.TH, self.SN = r * 1.25, r * 1.15, r * 1.5, r * 1.45
        self.AW, self.LGW = r * .5, r * .6
        self.WAIST, self.NECK = (0, r * 3.3), (0, r * .95)
        self.props = {}  # "L"/"R" -> svg drawn in that hand's forearm frame; hand at (0, 0) after translate

    # ---- joints ----
    def j(self, name, a, c, inner):
        self.ang[name], self.piv[name] = a, c
        return f'<g id="{self.pid}-{name}" transform="rotate({a:.2f}, {c[0]:.1f}, {c[1]:.1f})">{inner}</g>'

    @staticmethod
    def svg_angles(pose):
        """kit-style pose -> {joint: svg angle}"""
        out = {}
        for side in "LR":
            if f"arm{side}" in pose:
                a1, a2 = pose[f"arm{side}"]
                out[f"ua{side}"], out[f"fa{side}"] = -a1, -(a2 - a1)
            if f"leg{side}" in pose:
                a1, a2 = pose[f"leg{side}"]
                out[f"th{side}"], out[f"sn{side}"] = -a1, -(a2 - a1)
        if "head" in pose: out["head"] = -pose["head"]
        if "lean" in pose: out["lean"] = -pose["lean"]
        return out

    def arm(self, side, A, col, shade, skin=SKIN, sleeve_end=None):
        sx, sy = self.SH[side]
        ex, ey = sx, sy + self.UA
        hx, hy = sx, ey + self.FA
        lt = self.light
        fore = capsule(sx, ey, hy - self.AW * .3, self.AW * .92, col, shade, lt)
        if sleeve_end:
            fore += f'<line x1="{sx - self.AW * .55:.1f}" y1="{hy - self.AW * .55:.1f}" x2="{sx + self.AW * .55:.1f}" y2="{hy - self.AW * .55:.1f}" stroke="{sleeve_end}" stroke-width="{self.AW * .3:.1f}" stroke-linecap="round"/>'
        fore += hand(sx, hy, self.AW * .62, skin, SKIN_D, lt)
        if side in self.props:
            fore += f'<g transform="translate({sx:.1f},{hy:.1f})">{self.props[side]}</g>'
        upper = capsule(sx, sy, ey, self.AW, col, shade, lt) + self.j(f"fa{side}", A[f"fa{side}"], (ex, ey), fore)
        return self.j(f"ua{side}", A[f"ua{side}"], (sx, sy), upper)

    def leg(self, side, A, col, shade, shoe_col):
        hx, hy = self.HIP[side]
        kx, ky = hx, hy + self.TH
        fy = ky + self.SN
        shin = capsule(hx, ky, fy, self.LGW * .9, col, shade, self.light, rim=False) + shoe(hx, fy + self.LGW * .1, self.LGW * .6, shoe_col)
        thigh = capsule(hx, hy, ky, self.LGW, col, shade, self.light, rim=False) + self.j(f"sn{side}", A[f"sn{side}"], (kx, ky), shin)
        return self.j(f"th{side}", A[f"th{side}"], (hx, hy), thigh)

    def build(self, pose, torso_svg, head_svg, cloth, cloth_d, pants, pants_d, shoes="#2a201b", skin=SKIN,
              arms_over_head=False, robe_skirt=None, shadow=True):
        A = self.svg_angles(pose)
        A.setdefault("head", 0); A.setdefault("lean", 0)
        for k in ("uaL", "faL", "uaR", "faR", "thL", "snL", "thR", "snR"):
            A.setdefault(k, 0)
        legs = self.leg("L", A, pants, pants_d, shoes) + self.leg("R", A, pants, pants_d, shoes)
        arms = self.arm("L", A, cloth, cloth_d, skin) + self.arm("R", A, cloth, cloth_d, skin)
        headg = self.j("head", A["head"], self.NECK, head_svg)
        upper = torso_svg + (headg + arms if arms_over_head else arms + headg)
        body = self.j("lean", A["lean"], self.WAIST, upper)
        r = self.r
        foot = self.HIP["L"][1] + self.TH + self.SN + self.LGW * .5
        sh = f'<ellipse cx="0" cy="{foot:.1f}" rx="{self.tw * 1.25:.1f}" ry="{r * .22:.1f}" fill="#000" opacity=".35"/>' if shadow else ""
        inner = sh + legs + (robe_skirt or "") + body
        fl = -1 if self.flip else 1
        return (f'<g id="{self.pid}-pos" transform="translate({self.x:.1f},{self.y:.1f})">'
                f'<g transform="scale({fl * self.s:.4f},{self.s:.4f})">{inner}</g></g>')

    def foot_y(self):
        return self.y + self.s * (self.HIP["L"][1] + self.TH + self.SN + self.LGW * .5)

    # ---- forward kinematics: where a point in a forearm frame ends up in the scene ----
    def fk_hand(self, side, pose, local=(0, 0)):
        A = self.svg_angles(pose)
        sx, sy = self.SH[side]
        ex, ey = sx, sy + self.UA
        p = (sx + local[0], ey + self.FA + local[1])
        p = _r(p, A.get(f"fa{side}", 0), (ex, ey))
        p = _r(p, A.get(f"ua{side}", 0), (sx, sy))
        p = _r(p, A.get("lean", 0), self.WAIST)
        fl = -1 if self.flip else 1
        return (self.x + fl * self.s * p[0], self.y + self.s * p[1])


# ---------- detailed heads ----------

def eye(pid, k, x, y, r, iris="#3b2a1f", expr="neutral", lid=True):
    """One eye with white, iris, pupil, highlight and an upper lid; wrapped in a group that blinks."""
    if expr in ("closed", "sleep"):
        inner = f'<path d="M{x - r * 1.2:.1f},{y:.1f} Q{x:.1f},{y + r * .9:.1f} {x + r * 1.2:.1f},{y:.1f}" fill="none" stroke="{INK}" stroke-width="{LW * .9}" stroke-linecap="round"/>'
    else:
        ry = r * (1.05 if expr == "shock" else .78)
        inner = (f'<ellipse cx="{x:.1f}" cy="{y:.1f}" rx="{r * 1.15:.1f}" ry="{ry:.1f}" fill="#fbf6ee" stroke="{INK}" stroke-width="{LW * .7}"/>'
                 f'<circle cx="{x + r * .1:.1f}" cy="{y + r * .05:.1f}" r="{r * .62:.1f}" fill="{iris}"/>'
                 f'<circle cx="{x + r * .1:.1f}" cy="{y + r * .05:.1f}" r="{r * .32:.1f}" fill="#120c09"/>'
                 f'<circle cx="{x + r * .32:.1f}" cy="{y - r * .22:.1f}" r="{r * .2:.1f}" fill="#fff"/>')
        if lid:
            inner += f'<path d="M{x - r * 1.25:.1f},{y - ry * .2:.1f} Q{x:.1f},{y - ry * 1.35:.1f} {x + r * 1.25:.1f},{y - ry * .2:.1f}" fill="none" stroke="{INK}" stroke-width="{LW * 1.1}" stroke-linecap="round"/>'
    return f'<g id="{pid}-eye{k}" transform="translate({x:.1f},{y:.1f}) scale(1,1) translate({-x:.1f},{-y:.1f})">{inner}</g>'


def brow(x, y, w, tilt, col=INK, th=1.0):
    return (f'<path d="M{x - w / 2:.1f},{y - tilt * w * .25:.1f} Q{x:.1f},{y - w * .2:.1f} {x + w / 2:.1f},{y + tilt * w * .25:.1f} '
            f'L{x + w / 2:.1f},{y + tilt * w * .25 + w * .14 * th:.1f} Q{x:.1f},{y - w * .05:.1f} {x - w / 2:.1f},{y - tilt * w * .25 + w * .1 * th:.1f} Z" fill="{col}"/>')


def face(pid, r, expr, skin=SKIN, shade=SKIN_D, light=1, iris="#3b2a1f", brow_col=INK, scar=False, nose=True, ears=True):
    out = ""
    if ears:
        for sx in (-1, 1):
            out += f'<ellipse cx="{sx * r * .98:.1f}" cy="{r * .1:.1f}" rx="{r * .2:.1f}" ry="{r * .27:.1f}" fill="{skin}" stroke="{INK}" stroke-width="{LW}"/>'
            out += f'<path d="M{sx * r * 1.0:.1f},{-r * .02:.1f} q{sx * r * .08:.1f},{r * .12:.1f} 0,{r * .24:.1f}" fill="none" stroke="{shade}" stroke-width="{LW * .7}" stroke-linecap="round"/>'
    out += (f'<path d="M{-r},{-r * .2} Q{-r},{-r * 1.05} 0,{-r * 1.05} Q{r},{-r * 1.05} {r},{-r * .2} Q{r * .92},{r} 0,{r * 1.08} Q{-r * .92},{r} {-r},{-r * .2} Z" '
            f'fill="{skin}" stroke="{INK}" stroke-width="{LW}" stroke-linejoin="round"/>')
    # cel shade on the side away from the light, and a jaw shadow
    s = -light
    out += f'<path d="M{s * r * .5:.1f},{-r * .95:.1f} Q{s * r * 1.02:.1f},{-r * .2:.1f} {s * r * .45:.1f},{r * .98:.1f} Q{s * r * .78:.1f},{r * .1:.1f} {s * r * .5:.1f},{-r * .95:.1f} Z" fill="{shade}" opacity=".55"/>'
    out += f'<path d="M{-r * .55:.1f},{r * .82:.1f} Q0,{r * 1.0:.1f} {r * .55:.1f},{r * .82:.1f}" fill="none" stroke="{shade}" stroke-width="{LW * .9}" opacity=".6" stroke-linecap="round"/>'
    out += f'<path d="M{light * r * .9:.1f},{-r * .5:.1f} Q{light * r * 1.0:.1f},{r * .1:.1f} {light * r * .75:.1f},{r * .65:.1f}" fill="none" stroke="{RIM}" stroke-width="{LW * 1.2}" opacity=".55" stroke-linecap="round"/>'
    ey, eg, er = r * .08, r * .38, r * .14
    tilt = {"angry": 1, "determined": .75, "sad": -.8, "shock": -.4, "worried": -.7, "smile": -.15}.get(expr, 0)
    out += eye(pid, "L", -eg, ey, er, iris, expr) + eye(pid, "R", eg, ey, er, iris, expr)
    out += brow(-eg, -r * .2, r * .42, tilt, brow_col) + f'<g transform="scale(-1,1)">{brow(-eg, -r * .2, r * .42, tilt, brow_col)}</g>'
    if nose:
        out += (f'<path d="M{r * .02:.1f},{r * .15:.1f} Q{-r * .1:.1f},{r * .38:.1f} {-r * .12:.1f},{r * .44:.1f} Q{-r * .02:.1f},{r * .5:.1f} {r * .1:.1f},{r * .44:.1f}" '
                f'fill="none" stroke="{shade}" stroke-width="{LW * .8}" stroke-linecap="round"/>'
                f'<ellipse cx="{-light * r * .05:.1f}" cy="{r * .42:.1f}" rx="{r * .07:.1f}" ry="{r * .04:.1f}" fill="{shade}"/>')
    my, mw = r * .66, r * .24
    if expr in ("smile",):
        out += f'<path d="M{-mw},{my} Q0,{my + mw * .8} {mw},{my}" fill="none" stroke="{INK}" stroke-width="{LW * .8}" stroke-linecap="round"/>'
    elif expr in ("sad", "worried"):
        out += f'<path d="M{-mw * .8},{my + mw * .3} Q0,{my - mw * .3} {mw * .8},{my + mw * .3}" fill="none" stroke="{INK}" stroke-width="{LW * .8}" stroke-linecap="round"/>'
    elif expr == "shock":
        out += f'<ellipse cx="0" cy="{my + mw * .2}" rx="{mw * .42}" ry="{mw * .55}" fill="#5a1d1d" stroke="{INK}" stroke-width="{LW * .7}"/>'
    elif expr in ("angry", "determined"):
        out += f'<path d="M{-mw * .8},{my + mw * .1} Q0,{my - mw * .12} {mw * .8},{my + mw * .1}" fill="none" stroke="{INK}" stroke-width="{LW * .9}" stroke-linecap="round"/>'
    else:
        out += f'<line x1="{-mw * .6}" y1="{my}" x2="{mw * .6}" y2="{my}" stroke="{INK}" stroke-width="{LW * .8}" stroke-linecap="round"/>'
    out += f'<path d="M{-mw * .35},{my + mw * .45} Q0,{my + mw * .6} {mw * .35},{my + mw * .45}" fill="none" stroke="{shade}" stroke-width="{LW * .6}" opacity=".7" stroke-linecap="round"/>'
    if scar:
        out += f'<path d="M{r * .18:.1f},{-r * .6:.1f} q{r * .22:.1f},{r * .35:.1f} {r * .05:.1f},{r * .75:.1f}" fill="none" stroke="#a5413a" stroke-width="{LW * 1.1}" stroke-linecap="round"/>'
        out += f'<path d="M{r * .1:.1f},{-r * .35:.1f} l{r * .2:.1f},{r * .03:.1f} M{r * .14:.1f},{-r * .05:.1f} l{r * .2:.1f},{r * .02:.1f}" stroke="#a5413a" stroke-width="{LW * .6}" stroke-linecap="round"/>'
    return out


def victor_hair_d(r, light=1):
    base = (f'<path d="M{-r * 1.06},{-r * .02} Q{-r * 1.18},{-r * 1.28} {-r * .1},{-r * 1.24} Q{r * .98},{-r * 1.32} {r * 1.1},{-r * .2} '
            f'Q{r * .9},{-r * .55} {r * .6},{-r * .62} Q{r * .2},{-r * .45} 0,{-r * .7} Q{-r * .35},{-r * .5} {-r * .75},{-r * .6} Q{-r * .9},{-r * .4} {-r * 1.06},{-r * .02} Z" '
            f'fill="{HAIR_V}" stroke="{INK}" stroke-width="{LW}" stroke-linejoin="round"/>')
    strands = "".join(f'<path d="M{a * r:.1f},{-r * 1.12:.1f} Q{(a + .25) * r:.1f},{-r * .95:.1f} {(a + .3) * r:.1f},{-r * .7:.1f}" fill="none" stroke="#5a4036" stroke-width="{LW * .6}" stroke-linecap="round" opacity=".8"/>'
                      for a in (-.7, -.35, .05, .45))
    return base + strands + f'<path d="M{light * r * .2:.1f},{-r * 1.18:.1f} Q{light * r * .75:.1f},{-r * 1.08:.1f} {light * r * .95:.1f},{-r * .55:.1f}" fill="none" stroke="{RIM}" stroke-width="{LW}" opacity=".5" stroke-linecap="round"/>'


def monk_head_d(pid, r, expr, light=1):
    skin, shade = "#c98d66", "#a26c4a"
    out = face(pid, r, expr, skin, shade, light, iris="#2a1a10")
    out += f'<ellipse cx="{light * r * .35:.1f}" cy="{-r * .72:.1f}" rx="{r * .3:.1f}" ry="{r * .14:.1f}" fill="#fff" opacity=".35" transform="rotate({light * 25}, {light * r * .35:.1f}, {-r * .72:.1f})"/>'
    return out


# ---------- detailed torsos ----------

def robe_torso(r, tw, col, dark, trim=None, sash=None, light=1):
    sh = r * 1.0
    out = f'<rect x="{-r * .3:.1f}" y="{r * .7:.1f}" width="{r * .6:.1f}" height="{r * .45:.1f}" rx="10" fill="{SKIN}" stroke="{INK}" stroke-width="{LW}"/>'
    out += (f'<path d="M{-tw},{r * 3.6} L{-tw},{sh + r * .9} Q{-tw},{sh + r * .2} {-tw * .5},{sh} L{tw * .5},{sh} Q{tw},{sh + r * .2} {tw},{sh + r * .9} L{tw},{r * 3.6} Z" '
            f'fill="{col}" stroke="{INK}" stroke-width="{LW}" stroke-linejoin="round"/>')
    s = -light
    out += f'<path d="M{s * tw * .35:.1f},{sh + r * .1:.1f} Q{s * tw * .98:.1f},{sh + r * .4:.1f} {s * tw * .94:.1f},{r * 3.55:.1f} L{s * tw * .5:.1f},{r * 3.55:.1f} Z" fill="{dark}" opacity=".7"/>'
    for k, (a, b) in enumerate(((-.45, -.3), (.1, .2), (.5, .42))):
        out += f'<path d="M{a * tw:.1f},{sh + r * .9:.1f} Q{(a + .05) * tw:.1f},{r * 2.6:.1f} {b * tw:.1f},{r * 3.5:.1f}" fill="none" stroke="{dark}" stroke-width="{LW * .8}" stroke-linecap="round" opacity=".8"/>'
    out += f'<path d="M{light * tw * .96:.1f},{sh + r * .5:.1f} L{light * tw * .96:.1f},{r * 3.4:.1f}" stroke="{RIM}" stroke-width="{LW * 1.1}" opacity=".6" stroke-linecap="round"/>'
    out += f'<path d="M{-r * .45:.1f},{sh - 4:.1f} L0,{sh + r * .55:.1f} L{r * .45:.1f},{sh - 4:.1f}" fill="{dark}" stroke="{INK}" stroke-width="{LW}" stroke-linejoin="round"/>'
    if trim:
        out += f'<path d="M{-r * .45:.1f},{sh - 4:.1f} L0,{sh + r * .55:.1f} L{r * .45:.1f},{sh - 4:.1f}" fill="none" stroke="{trim}" stroke-width="{LW * 1.3}" stroke-linejoin="round"/>'
        out += f'<rect x="{-tw:.1f}" y="{r * 2.75:.1f}" width="{2 * tw:.1f}" height="{r * .32:.1f}" fill="{trim}" stroke="{INK}" stroke-width="{LW}"/>'
        out += f'<rect x="{-r * .18:.1f}" y="{r * 2.71:.1f}" width="{r * .36:.1f}" height="{r * .4:.1f}" rx="6" fill="#e8c86a" stroke="{INK}" stroke-width="{LW * .8}"/>'
    if sash:
        out += f'<path d="M{-tw * .75:.1f},{sh + r * .1:.1f} L{-tw * .45:.1f},{sh:.1f} L{tw * .9:.1f},{r * 3.1:.1f} L{tw * .6:.1f},{r * 3.35:.1f} Z" fill="{sash}" stroke="{INK}" stroke-width="{LW}" stroke-linejoin="round"/>'
        out += "".join(f'<circle cx="{(-tw * .45 + (tw * 1.25) * t):.1f}" cy="{(sh + r * .25 + (r * 2.95) * t):.1f}" r="{r * .06:.1f}" fill="#e8c86a"/>' for t in (.15, .35, .55, .75))
    return out


def robe_skirt(r, tw, col, dark, light=1, length=1.0):
    """The part of a long robe that hangs over the legs (drawn in front of the thighs, behind the arms)."""
    y0, y1 = r * 3.2, r * (3.6 + 2.1 * length)
    out = (f'<path d="M{-tw:.1f},{y0:.1f} L{-tw * 1.12:.1f},{y1:.1f} Q0,{y1 + r * .15:.1f} {tw * 1.12:.1f},{y1:.1f} L{tw:.1f},{y0:.1f} Z" '
           f'fill="{col}" stroke="{INK}" stroke-width="{LW}" stroke-linejoin="round"/>')
    out += f'<path d="M{-light * tw * .2:.1f},{y0:.1f} L{-light * tw * 1.05:.1f},{y1:.1f} L{-light * tw * .55:.1f},{y1:.1f} Z" fill="{dark}" opacity=".6"/>'
    out += "".join(f'<path d="M{a * tw:.1f},{y0 + r * .2:.1f} Q{(a + .03) * tw:.1f},{(y0 + y1) / 2:.1f} {(a * 1.1) * tw:.1f},{y1 - r * .05:.1f}" fill="none" stroke="{dark}" stroke-width="{LW * .8}" stroke-linecap="round"/>'
                   for a in (-.5, 0, .45))
    return out
