"""Life inside every shot: animates the rigged figures that art/kit.py draws.

Each figure arrives as metadata (scenes.py writes <drawing>.json): its id prefix, joint pivots and
rest angles, eye centres, pose name, scale and facing. For one shot of `dur` seconds this returns
GSAP lines that tween the joints' rotate() attributes:
  everyone   breathes (torso sway), blinks, glances around
  idle arms  sway a little (not when the hands hold a prop or each other)
  walk/run   a real stride cycle and travel across the frame, with a bob
  cast/raise/wide   arms pulse with the magic;  point  a jab;  fist  a pump;  climb  hand over hand
  Doom       glowing eyes and magic in his hands pulse
Overrides per drawing (ACT) change direction, speed or the action for one figure.
"""
import random, zlib

ACT = {   # drawing -> {figure index: {"dir": -1|0|1, "speed": k, "act": name}}; dir 0 walks toward the camera
    "a_friend": {0: {"dir": 0}, 1: {"dir": 0}},
    "a_snow": {0: {"speed": .55}, 1: {"speed": .8}},
    "d_hunt": {0: {"dir": 0}, 1: {"dir": 0}},
    "g_forget": {i: {"dir": 0} for i in range(1, 7)},
    "r_tunnel": {0: {"speed": .35}},
    "u_expelled": {0: {"speed": .7}},
    "r_join": {1: {"dir": 0}},
    "g_family": {2: {"dir": 0}},
    "u_boom": {0: {"fling": (-170, -90, -28)}},          # thrown back by the blast, tumbling
    "f_capture": {1: {"float": 14}},                      # Sue drifts inside the bubble
    "em_valeria": {1: {"drift": (60, 0)}},               # Doom steps toward the child
    "em_reed": {1: {"drift": (-40, 0)}},
    "mo_offer": {1: {"drift": (-30, 0)}},
    "a_coat": {0: {"drift": (45, 0)}},                    # Boris steps toward Victor with the coat
    "d_promise": {0: {"drift": (-40, 0)}},
    "u_machine": {0: {"drift": (50, 0)}},
    "u_portal": {0: {"fling": (-22, 0, -5)}},             # recoils from what he sees
}


def svg_angles(P):
    out = {}
    for k in "LR":
        if "arm" + k in P:
            a1, a2 = P["arm" + k]; out["ua" + k], out["fa" + k] = -a1, -(a2 - a1)
        if "leg" + k in P:
            a1, a2 = P["leg" + k]; out["th" + k], out["sn" + k] = -a1, -(a2 - a1)
    return out


def mirror(P):
    """The other half of a stride: left and right swap and swing the other way."""
    q = dict(P)
    for a, b in (("armL", "armR"), ("legL", "legR")):
        if a in P and b in P:
            q[a] = (-P[b][0], -P[b][1]); q[b] = (-P[a][0], -P[a][1])
    return q


class Rig:
    def __init__(self, m, prefix, js):
        self.m, self.js = m, js
        self.pid = m["pid"].replace("@@", prefix)
        self.cur = dict(m["ang"])
        self.piv = m["piv"]

    def rot(self, j, a, t, d, ease="sine.inOut"):
        if j not in self.piv:
            return
        a0 = self.cur[j]
        if abs(a - a0) < .01:
            return
        cx, cy = self.piv[j]
        self.js.append(f'tl.fromTo("#{self.pid}-{j}", {{attr: {{transform: "rotate({a0:.2f}, {cx:.1f}, {cy:.1f})"}}}}, '
                       f'{{attr: {{transform: "rotate({a:.2f}, {cx:.1f}, {cy:.1f})"}}, duration: {d:.3f}, ease: "{ease}", immediateRender: false}}, {t:.3f});')
        self.cur[j] = a

    def pose(self, P, t, d, ease="sine.inOut", only=None):
        for j, a in svg_angles(P).items():
            if only is None or j[:2] in only:
                self.rot(j, a, t, d, ease)

    def move(self, p0, p1, t, d, ease="none"):
        self.js.append(f'tl.fromTo("#{self.pid}-pos", {{attr: {{transform: "translate({p0[0]:.1f},{p0[1]:.1f})"}}}}, '
                       f'{{attr: {{transform: "translate({p1[0]:.1f},{p1[1]:.1f})"}}, duration: {d:.3f}, ease: "{ease}", immediateRender: false}}, {t:.3f});')

    def blink(self, t):
        for k, (x, y) in zip("LR", self.m["eyes"]):
            a = f"translate({x:.1f},{y:.1f}) scale(1,1) translate({-x:.1f},{-y:.1f})"
            b = f"translate({x:.1f},{y:.1f}) scale(1,0.08) translate({-x:.1f},{-y:.1f})"
            sel = f"#{self.pid}-eye{k}"
            self.js.append(f'tl.fromTo("{sel}", {{attr: {{transform: "{a}"}}}}, {{attr: {{transform: "{b}"}}, duration: 0.07, ease: "power1.in", immediateRender: false}}, {t:.3f});')
            self.js.append(f'tl.fromTo("{sel}", {{attr: {{transform: "{b}"}}}}, {{attr: {{transform: "{a}"}}, duration: 0.09, ease: "power1.out", immediateRender: false}}, {t + .08:.3f});')


def osc(rig, j, base, amp, t0, t1, per, phase=0):
    """Swing joint j around base by +-amp until t1."""
    t, k = t0, phase
    while t < t1 - .25:
        d = min(per / 2, t1 - t)
        rig.rot(j, base + (amp if k % 2 == 0 else -amp), t, d)
        t += d; k += 1


def animate(figs, prefix, t0, dur, name, seed_key=""):
    """GSAP lines bringing every rigged figure of one shot to life."""
    js = []
    t1 = t0 + dur
    over = ACT.get(name, {})
    for i, m in enumerate(figs):
        r = random.Random(zlib.crc32(f"{name}|{seed_key}|{i}".encode()))
        rig = Rig(m, prefix, js)
        o = over.get(i, {})
        pn = o.get("act", m.get("pose_name"))
        P = m.get("pose")
        props = m.get("props")
        s = m.get("s", 1)
        face = 1 if not m.get("flip") else -1
        # breathing: the torso sways around the waist
        osc(rig, "lean", 0, r.uniform(.6, 1.0), t0 + r.uniform(0, .6), t1, r.uniform(2.6, 3.4), r.randint(0, 1))
        # glances: the head turns a little and back
        t = t0 + r.uniform(.4, 1.4)
        while t < t1 - 1.2:
            a = r.choice((-1, 1)) * r.uniform(2.5, 5.5)
            rig.rot("head", a, t, r.uniform(.5, .8)); t += r.uniform(1.0, 2.2)
            if t < t1 - .8:
                rig.rot("head", r.uniform(-1, 1), t, r.uniform(.5, .8))
            t += r.uniform(1.2, 2.5)
        # blinks
        if m.get("eyes"):
            t = t0 + r.uniform(.3, 1.6)
            while t < t1 - .2:
                rig.blink(t); t += r.uniform(2.2, 4.4)
        if m.get("glow"):  # Doom's eyes
            t, k = t0, 0
            while t < t1 - .2:
                js.append(f'tl.to("#{rig.pid}-glow", {{opacity: {(.55 if k % 2 == 0 else 1):.2f}, duration: .8, ease: "sine.inOut"}}, {t:.3f});'); t += .8; k += 1
        for k_, (hx, hy) in zip("LR", m.get("magic") or []):  # magic in his hands
            a = f"translate({hx:.1f},{hy:.1f}) scale(1) translate({-hx:.1f},{-hy:.1f})"
            b = f"translate({hx:.1f},{hy:.1f}) scale(1.28) translate({-hx:.1f},{-hy:.1f})"
            t, k = t0, 0
            while t < t1 - .2:
                js.append(f'tl.fromTo("#{rig.pid}-mag{k_}", {{attr: {{transform: "{a if k % 2 == 0 else b}"}}}}, {{attr: {{transform: "{b if k % 2 == 0 else a}"}}, duration: .45, ease: "sine.inOut", immediateRender: false}}, {t:.3f});')
                t += .45; k += 1
        if "fling" in o:   # blown backwards: travel out fast, then settle into a slow tumble
            dx, dy, rot = o["fling"]
            rig.move((0, 0), (dx * s, dy * s), t0, min(1.2, dur * .4), "power3.out")
            rig.move((dx * s, dy * s), (dx * 1.25 * s, dy * 1.1 * s), t0 + min(1.2, dur * .4), dur - min(1.2, dur * .4), "sine.out")
            rig.rot("lean", rot, t0, min(1.0, dur * .35), "power3.out")
            rig.rot("head", rot * .5, t0 + .1, .5, "power2.out")
        if "float" in o:
            a, t, k = o["float"] * s, t0, 0
            while t < t1 - .3:
                d = min(1.6, t1 - t)
                rig.move((0, -a if k % 2 else a), (0, a if k % 2 else -a), t, d, "sine.inOut"); t += d; k += 1
        if "drift" in o:
            dx, dy = o["drift"]
            rig.move((0, 0), (dx * s, dy * s), t0 + .3, dur - .4, "sine.inOut")
        if not P:
            continue
        A = svg_angles(P)
        arms_free = not props
        if pn in ("walk", "run"):
            run = pn == "run"
            step = .3 if run else .44
            P2 = mirror(P)
            d = o.get("dir", face)
            speed = o.get("speed", 1.0) * (230 if run else 85) * s
            t, k = t0 + .05, 0
            only = None if arms_free else ("th", "sn")
            while t < t1 - .1:
                rig.pose(P2 if k % 2 == 0 else P, t, step, "sine.inOut", only); t += step; k += 1
            if d:
                bob = (10 if run else 7) * s
                t, x, k = t0, 0.0, 0
                while t < t1 - .05:
                    h = min(step / 2, t1 - t)
                    x2 = x + d * speed * h
                    rig.move((x, 0 if k % 2 == 0 else -bob), (x2, -bob if k % 2 == 0 else 0), t, h, "sine.inOut")
                    x, t, k = x2, t + h, k + 1
            continue
        if not arms_free:
            continue
        if pn in ("cast", "raise", "wide"):
            amp = 6 if pn != "wide" else 4
            if "fling" in o:   # arms flail
                amp = 16
            t, k = t0 + .1, 0
            while t < t1 - .3:
                sg = 1 if k % 2 == 0 else -1
                rig.rot("uaL", A["uaL"] + sg * amp, t, .7); rig.rot("uaR", A["uaR"] - sg * amp, t, .7)
                t += .7; k += 1
        elif pn == "point":
            ta = t0 + r.uniform(.2, .5)
            rig.rot("uaR", A["uaR"] - 9, ta, .16, "power2.out"); rig.rot("faR", A["faR"] - 6, ta, .16, "power2.out")
            rig.rot("uaR", A["uaR"], ta + .2, .45, "power2.inOut"); rig.rot("faR", A["faR"], ta + .2, .45, "power2.inOut")
            osc(rig, "uaL", A["uaL"], 2, t0 + .3, t1, 3.0)
            osc(rig, "uaR", A["uaR"], 1.5, ta + .8, t1, 2.4)
        elif pn == "fist":
            t = t0 + .25
            while t < t1 - .6:
                rig.rot("uaR", A["uaR"] - 12, t, .18, "power2.out"); rig.rot("uaR", A["uaR"], t + .22, .4, "power1.inOut"); t += 1.3
        elif pn == "climb":
            P2 = dict(P); P2["armL"], P2["armR"] = (-P["armR"][0], -P["armR"][1]), (-P["armL"][0], -P["armL"][1])
            t, k = t0 + .1, 0
            while t < t1 - .3:
                rig.pose(P2 if k % 2 == 0 else P, t, .6, "power1.inOut", ("ua", "fa")); t += .75; k += 1
        elif pn == "reach":
            rig.rot("uaR", A["uaR"] - 8, t0 + .2, dur * .6, "power1.inOut"); rig.rot("faR", A["faR"] - 6, t0 + .2, dur * .6, "power1.inOut")
            osc(rig, "uaL", A["uaL"], 2, t0 + .3, t1, 3.0)
        elif pn == "hammer":
            HIT = dict(P); HIT["armR"] = (70, 100)
            t = t0 + .3
            while t < t1 - .7:
                rig.pose(HIT, t, .16, "power3.in", ("ua", "fa")); rig.pose(P, t + .22, .4, "power2.out", ("ua", "fa")); t += .8
        elif pn in ("stand", "custom", "aim") and "fling" not in o:
            osc(rig, "uaL", A["uaL"], 2.2, t0 + r.uniform(0, .5), t1, r.uniform(2.6, 3.4))
            osc(rig, "uaR", A["uaR"], 2.2, t0 + r.uniform(0, .5), t1, r.uniform(2.6, 3.4), 1)
    return js
