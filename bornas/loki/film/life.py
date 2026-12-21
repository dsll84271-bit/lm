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
    "d_take": {0: {"drift": (-70, 0)}},                   # Pandemonium leaves with the babies
    "l_healer": {1: {"drift": (-40, 0)}},                 # the woman in red kneels toward you
    "c_fake": {0: {}, 1: {"drift": (90, 0)}},            # you walk toward her
    "l_bolt": {1: {"fling": (170, -90, 28)}},             # the bully is thrown back
    "u_swallow": {0: {"float": 16}},
    "l_fly": {0: {"float": 18}},
    "e_god": {0: {"float": 10}},
    "e_stranded": {0: {"float": 12}, 1: {"float": 9}},
    "u_hug": {1: {"drift": (50, 0)}, 2: {"drift": (-50, 0)}},
    "o_beside": {0: {"speed": .55}, 1: {"speed": .55}},
    "o_road": {0: {"speed": .5}},
    "t_breakin": {i: {"speed": .7} for i in range(4)},
    "c_run": {i: {"speed": 1.1} for i in range(3)},
    "s_town": {0: {"speed": .6}, 1: {"speed": .6}},
}

def _merge(acting, faces):
    out = {i: dict(o) for i, o in acting.items()}
    for i, f in faces.items():
        out.setdefault(i, {})["faces"] = f
    return out


# ---- acted beats: keyframes timed to the narration ----
# a key is (at, pose, dur, ease): `at` < 1 is a fraction of the shot, else seconds; pose uses the kit's
# angles ({"armR": (upper, fore), "lean": deg, "head": deg}); the first key (at 0) sets the start pose.
ST = {"armL": (-12, -6), "armR": (12, 6)}
DOWN = {"armL": (-8, -3), "armR": (8, 3)}
CAST = {"armL": (-70, -100), "armR": (70, 100)}
UP = {"armL": (-150, -165), "armR": (150, 165)}
def K(*keys):
    return {"keys": list(keys)}

ACTING = {
    "l_healer": {1: K((0, {**ST, "head": 0}, .01, "none"), (.12, {"armR": (70, 80), "lean": -5, "head": 7}, 1.1, "sine.inOut"))},
    "d_erase": {1: K((0, CAST, .01, "none"), (.35, {**UP, "lean": -2}, .8, "power2.out"))},
    "c_stranger": lambda d: ({1: K((0, {"armR": (20, 28)}, .01, "none"), (.08, {"armR": (70, 80), "lean": -3}, 1.0, "sine.inOut"),
                                   (.62, {"armR": (15, 20), "lean": 1, "head": 6}, .9, "sine.inOut"))} if d > 3 else
                             {1: K((0, {"armR": (15, 20), "head": 6}, .01, "none"))}),
    "w_agatha": {0: K((0, ST, .01, "none"), (.25, {"armR": (92, 90), "lean": -2}, .35, "power3.out"))},
    "w_wish": {0: K((0, CAST, .01, "none"), (.3, {**UP, "lean": -2}, 1.0, "power2.out"))},
    "b_crack": {0: K((0, {**DOWN, "head": 0}, .01, "none"), (.25, {"armL": (-25, 150), "armR": (25, -150), "head": 4}, .35, "power3.out"))},
    "u_vow": {0: K((0, {**DOWN, "head": 6}, .01, "none"), (.4, {"armR": (160, 175), "head": 0, "lean": -2}, .4, "power3.out"))},
    "l_between": {2: K((0, ST, .01, "none"), (.2, {"armL": (-60, -70), "armR": (60, 70), "lean": 2}, .3, "power3.out"))},
    "s_advice": {0: K((0, ST, .01, "none"), (.3, {"armR": (92, 90), "head": -3}, .4, "power2.out"))},
    "e_propose": {0: K((0, {"armR": (30, 40)}, .01, "none"), (.15, {"armR": (70, 80), "lean": -3}, 1.2, "sine.inOut"))},
    "o_mother": {1: K((0, ST, .01, "none"), (.45, {"armR": (70, 80), "head": 5}, 1.0, "sine.inOut"))},
    "u_name": {0: K((0, ST, .01, "none"), (.2, {"armR": (70, 80), "head": 6, "lean": -3}, 1.4, "sine.inOut"))},
    "c_disguise": {0: K((0, {**ST, "head": 0}, .01, "none"), (.5, {"head": -8}, .3, "power2.out"), (.7, {"head": 8}, .35, "power2.inOut"), (.9, {"head": 0}, .3, "sine.inOut"))},
}
# ---- facial acting: (at, expression) per figure, pose to pose (at < 1 is a fraction of the shot) ----
FACES = {
    "w_witch": {0: [(0, "determined"), (.6, "smile")]},
    "w_machine": {0: [(0, "sad")], 1: [(0, "worried"), (.5, "sad")]},
    "w_agatha": {1: [(0, "worried"), (.55, "determined")]},
    "w_twins": {0: [(0, "shock"), (.3, "smile")]},
    "w_glass": {0: [(0, "neutral"), (.4, "smile")]},
    "d_gone": {0: [(0, "worried"), (.4, "shock")]},
    "d_white": {0: [(0, "neutral")], 1: [(0, "worried"), (.5, "sad")]},
    "d_truth": {0: [(0, "sad")], 1: [(0, "worried"), (.5, "shock")]},
    "d_erase": {0: [(0, "sad"), (.55, "neutral")], 1: [(0, "sad"), (.4, "determined")]},
    "d_morning": {0: [(0, "neutral"), (.6, "smile")]},
    "r_kaplans": {0: [(0, "smile")], 1: [(0, "smile")]},
    "r_poster": {0: [(0, "smile"), (.5, "determined")]},
    "l_bully": {0: [(0, "worried"), (.5, "sad")], 1: [(0, "angry")]},
    "l_ground": {0: [(0, "sad")]},
    "l_healer": {0: [(0, "sad"), (.5, "shock")], 1: [(0, "sad"), (.6, "smile")]},
    "l_stand": {0: [(0, "smile")], 1: [(0, "worried"), (.6, "determined")]},
    "l_gone": {1: [(0, "worried"), (.5, "sad")]},
    "l_between": {0: [(0, "angry")], 1: [(0, "worried")], 2: [(0, "worried"), (.3, "determined")]},
    "l_bolt": {0: [(0, "angry")], 1: [(0, "shock")]},
    "l_scared": {4: [(0, "shock"), (.6, "worried")]},
    "l_practice": {0: [(0, "determined"), (.6, "smile")]},
    "b_pool": {0: [(0, "smile"), (.6, "neutral")], 1: [(0, "smile")]},
    "b_crack": {0: [(0, "neutral"), (.25, "shock")]},
    "b_memories": {0: [(0, "shock"), (.5, "sad")]},
    "b_words": {0: [(0, "sad"), (.6, "angry")]},
    "y_list": {0: [(0, "neutral"), (.6, "smile")]},
    "y_teddy": {0: [(0, "smile")], 1: [(0, "shock"), (.4, "smile")]},
    "y_together": {0: [(0, "neutral"), (.4, "smile")], 1: [(0, "smile")]},
    "t_face": {0: [(0, "neutral"), (.5, "smile")]},
    "t_speed": {1: [(0, "shock"), (.6, "neutral")]},
    "t_mirror": {0: [(0, "neutral"), (.5, "shock")], 1: [(0, "neutral"), (.5, "shock")]},
    "t_click": {0: [(0, "shock")], 1: [(0, "shock"), (.6, "worried")]},
    "t_mom": {1: [(0, "neutral"), (.4, "shock")]},
    "s_advice": {1: [(0, "worried"), (.6, "sad")]},
    "s_old": {0: [(0, "sad"), (.6, "neutral")]},
    "s_listen": {0: [(0, "sad"), (.6, "neutral")]},
    "s_stop": {1: [(0, "sad")]},
    "c_lose": {0: [(0, "angry"), (.6, "shock")]},
    "c_avengers": {2: [(0, "worried"), (.6, "sad")]},
    "c_grandpa": {0: [(0, "smile")], 1: [(0, "shock")], 2: [(0, "neutral"), (.5, "angry")]},
    "c_fake": {0: [(0, "neutral")], 1: [(0, "worried"), (.4, "smile")]},
    "c_stranger": {0: [(0, "neutral")], 1: [(0, "smile"), (.45, "sad")]},
    "c_doom": {0: [(0, "smile")]},
    "c_disguise": {0: [(0, "worried")]},
    "u_flood": {0: [(0, "shock"), (.6, "sad")]},
    "u_knows": {0: [(0, "sad"), (.5, "smile")], 1: [(0, "worried"), (.45, "smile")], 2: [(0, "sad"), (.55, "smile")]},
    "u_hug": {0: [(0, "smile")], 1: [(0, "smile")], 2: [(0, "smile")]},
    "u_apart": {i: [(0, "sad")] for i in range(5)},
    "u_vow": {0: [(0, "sad"), (.4, "determined")]},
    "u_name": {0: [(0, "smile")], 1: [(0, "neutral"), (.5, "smile")]},
    "e_propose": {0: [(0, "smile")], 1: [(0, "shock"), (.5, "smile")]},
    "e_poison": {0: [(0, "neutral"), (.4, "shock")], 3: [(0, "neutral"), (.4, "shock")]},
    "o_hurt": {0: [(0, "sad")], 1: [(0, "worried")]},
    "o_nopower": {0: [(0, "determined"), (.5, "sad")]},
    "o_mother": {0: [(0, "worried"), (.5, "smile")], 1: [(0, "determined"), (.5, "smile")]},
    "o_made": {0: [(0, "sad"), (.6, "smile")], 1: [(0, "neutral"), (.6, "smile")]},
    "o_beside": {0: [(0, "smile")], 1: [(0, "smile")]},
    "z_end": {0: [(0, "smile")], 1: [(0, "smile")], 2: [(0, "smile")]},
}
for _n, _f in FACES.items():
    _a = ACTING.get(_n)
    if callable(_f) or callable(_a):
        _f0, _a0 = _f, _a
        ACTING[_n] = (lambda f, a: lambda d: _merge(a(d) if callable(a) else (a or {}), f(d) if callable(f) else f))(_f0, _a0)
    else:
        ACTING[_n] = _merge(_a or {}, _f)


for _n, _a in ACTING.items():
    if callable(_a) or _n not in ACT:
        ACT[_n] = _a
    else:
        for _i, _o in _a.items():
            ACT[_n].setdefault(_i, {}).update(_o)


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
        self.cur_x, self.cur_p = m.get("expr"), (0, 0)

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
            sel = f".{self.pid}-e{k}" if self.m.get("exprs") else f"#{self.pid}-eye{k}"
            self.js.append(f'tl.fromTo("{sel}", {{attr: {{transform: "{a}"}}}}, {{attr: {{transform: "{b}"}}, duration: 0.07, ease: "power1.in", immediateRender: false}}, {t:.3f});')
            self.js.append(f'tl.fromTo("{sel}", {{attr: {{transform: "{b}"}}}}, {{attr: {{transform: "{a}"}}, duration: 0.09, ease: "power1.out", immediateRender: false}}, {t + .08:.3f});')


    def face(self, e, t, d=.12):
        """Snap to another expression (eyes, brows and mouth), pose to pose."""
        if not self.m.get("exprs") or e not in self.m["exprs"] or e == self.cur_x:
            return
        self.js.append(f'tl.fromTo("#{self.pid}-x{self.cur_x}", {{opacity: 1}}, {{opacity: 0, duration: {d:.2f}, ease: "none", immediateRender: false}}, {t:.3f});')
        self.js.append(f'tl.fromTo("#{self.pid}-x{e}", {{opacity: 0}}, {{opacity: 1, duration: {d:.2f}, ease: "none", immediateRender: false}}, {t:.3f});')
        self.cur_x = e

    def look(self, dx, dy, t, d=.09):
        """The pupils dart: (dx, dy) in eye radii from centre."""
        if not self.m.get("exprs") or (dx, dy) == self.cur_p:
            return
        er = self.m.get("er", 10)
        a = f"translate({self.cur_p[0] * er:.1f},{self.cur_p[1] * er:.1f})"
        b = f"translate({dx * er:.1f},{dy * er:.1f})"
        self.js.append(f'tl.fromTo(".{self.pid}-pL, .{self.pid}-pR", {{attr: {{transform: "{a}"}}}}, {{attr: {{transform: "{b}"}}, duration: {d:.2f}, ease: "power2.out", immediateRender: false}}, {t:.3f});')
        self.cur_p = (dx, dy)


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
    if callable(over):
        over = over(dur)
    ci = -1   # ACT indexes count characters only (props are numbered apart)
    for n_, m in enumerate(figs):
        if m.get("kind") != "prop":
            ci += 1
        i = ci if m.get("kind") != "prop" else 100 + n_
        r = random.Random(zlib.crc32(f"{name}|{seed_key}|{n_}".encode()))
        rig = Rig(m, prefix, js)
        o = over.get(i, {})
        pn = o.get("act", m.get("pose_name"))
        P = m.get("pose")
        props = m.get("props")
        s = m.get("s", 1)
        face = 1 if not m.get("flip") else -1
        if m.get("kind") == "prop":
            mo, k = m.get("motion"), 0
            ph = r.uniform(0, .6)
            if mo == "march":   # stomping in place, out of step with its neighbours
                t, st = t0 + ph, .42
                while t < t1 - .1:
                    h = min(st, t1 - t)
                    rig.move((0, 0 if k % 2 else -14 * s), (0, -14 * s if k % 2 else 0), t, h, "power1.inOut" if k % 2 else "power2.in"); t += h; k += 1
            elif mo in ("float", "breathe", "loom"):
                a, per = {"float": (16, 1.7), "breathe": (6, 1.4), "loom": (9, 2.2)}[mo]
                t = t0 + ph
                while t < t1 - .2:
                    h = min(per, t1 - t)
                    rig.move((0, a * s if k % 2 else -a * s), (0, -a * s if k % 2 else a * s), t, h, "sine.inOut"); t += h; k += 1
            continue
        keys = o.get("keys") or []
        keys = keys + [(at, {"face": e}, .1, "none") for at, e in (o.get("faces") or [])]
        kj = {j for _, p, _, _ in keys for j in p}
        for at, p, d_, ease in keys:   # acted beats
            ta = t0 + (at * dur if at < 1 else at) if at > 0 else t0
            rig.pose(p, ta, d_, ease)
            for j in ("lean", "head"):
                if j in p:
                    rig.rot(j, -p[j] if j == "head" else p[j], ta, d_, ease)
            if "face" in p:
                rig.face(p["face"], ta, .01 if at == 0 else .12)
            if "look" in p:
                rig.look(*p["look"], ta)
        # breathing: the torso sways around the waist
        if "lean" in kj:
            pass
        else:
          osc(rig, "lean", 0, r.uniform(.6, 1.0), t0 + r.uniform(0, .6), t1, r.uniform(2.6, 3.4), r.randint(0, 1))
        looks = []
        # glances: the head turns a little and back
        t = t0 + r.uniform(.4, 1.4) if "head" not in kj else t1
        while t < t1 - 1.2:
            a = r.choice((-1, 1)) * r.uniform(2.5, 5.5)
            looks.append((t - .06, round(-face * (a / abs(a)) * r.uniform(.25, .4), 2), round(r.uniform(-.1, .12), 2), 1))
            rig.rot("head", a, t, r.uniform(.5, .8)); t += r.uniform(1.0, 2.2)
            if t < t1 - .8:
                rig.rot("head", r.uniform(-1, 1), t, r.uniform(.5, .8))
                looks.append((t + .1, 0, 0, 1))
            t += r.uniform(1.2, 2.5)
        # eye darts: the pupils never sit still for long (unless the shot aims them)
        if m.get("exprs") and "look" not in kj:
            t = t0 + r.uniform(.3, .9)
            while t < t1 - .4:
                looks.append((t, round(r.choice((-1, 0, 1)) * r.uniform(.2, .38), 2), round(r.uniform(-.12, .14), 2), 0))
                t += r.uniform(.8, 1.8)
            last = -9
            for t, dx, dy, pri in sorted(looks):
                if t - last > .35 or pri:
                    rig.look(dx, dy, max(t, last + .1)); last = max(t, last + .1)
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
        if o.get("keys"):   # acted: keep the arms where the keys put them, with a tiny settle sway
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
