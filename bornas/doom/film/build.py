"""Builds the HyperFrames project for "What if you were born as Doctor Doom?".

  python3 build.py            -> index.html + compositions/*.html (+ copies drawings/audio into assets/)
Timing comes from each segment's voiceover/timings.json; a segment not voiced yet gets estimated
timings so the film can be previewed early. Every shot is one narration line (or a part of one).
"""
import json, re, shutil, subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
DOOM = HERE.parent
VO = DOOM / "vo"
ROOT = HERE.parents[2]
W, H = 1920, 1080
CARD = 1.8      # chapter card before a segment's narration
TAIL = 0.6      # breath after each segment
SCRATCH = sys.argv[1] if len(sys.argv) > 1 else None

# ---------- the shot list: one entry per narration line ----------
# a shot: (kind, arg, move) ; kind img|map|title|text ; move names below ; a list splits the line evenly
SEGS = [
    ("00_intro", None, None, [
        ("img", "intro_wagon", "in"),
        ("img", "intro_parents", "right"),
        ("img", "intro_mask", "in_slow"),
        ("title", "intro_mask", "out"),
    ]),
    ("01_latveria", ("Chapter 1", "The Wagon"), "AGE 0 · LATVERIA", [
        ("map", "latveria", None),
        ("img", "l_flee", "left"),
        ("img", "l_healer", "in", {"name": "WERNER · your father"}),
        ("img", "l_magic", "in_slow", {"name": "CYNTHIA · your mother"}),
    ]),
    ("02_deal", ("Age 4", "The Deal"), "AGE 4 · LATVERIA", [
        ("img", "d_deal", "push_right"),
        ("img", "d_hunt", "left"),
        ("img", "d_window", "in_slow", {"fade": 0.6}),
        ("img", "d_promise", "in"),
        ("img", "d_hide", "out"),
    ]),
    ("03_alps", ("Age 11", "The Mountains"), "AGE 11 · LATVERIA", [
        ("img", "a_friend", "in", {"name": "VALERIA", "side": "right"}),
        ("img", "a_guards", "left"),
        ("img", "a_sickbed", "right"),
        ("img", "a_order", "punch"),
        ("img", "a_snow", "left"),
        ("img", "a_coat", "in_slow"),
        ("img", "a_boris", "right", {"name": "BORIS"}),
        ("img", "a_vow", "push_face"),
    ]),
    ("04_trunk", ("Teenager", "The Trunk"), "TEENAGER · LATVERIA", [
        ("img", "t_trunk", "out"),
        ("img", "t_trunk", "in"),
        ("img", "t_trunk", "books"),
        ("img", "t_valeria", "in"),
        ("img", "t_genius", "right"),
        [("img", "t_squad", "left"), ("img", "t_squad", "robot")],
        ("map", "america", None),
    ]),
    ("05_university", ("New York", "Reed Richards"), "COLLEGE · NEW YORK", [
        ("img", "u_reed", "in", {"name": "REED RICHARDS", "side": "right"}),
        ("img", "u_reed", "right"),
        ("img", "u_machine", "in_slow"),
        ("img", "u_notes", "left"),
        ("img", "u_notes", "victor_angry"),
        ("img", "u_machine", "punch_machine"),
        ("img", "u_portal", "in_slow"),
        ("img", "u_boom", "shake", {"flash": True}),
        ("img", "u_mirror", "mirror"),
        ("img", "u_expelled", "left"),
    ]),
    ("06_himalayas", ("Tibet", "The Monks"), "TIBET", [
        ("map", "tibet", None),
        ("img", "h_climb", "left"),
        ("img", "h_climb", "yeti"),
        ("img", "h_temple", "out"),
        ("img", "h_monks", "in"),
        ("img", "h_leader", "in_slow"),
        ("text", "h_leader", "DOCTOR DOOM"),
    ]),
    ("07_mask", ("Chapter 7", "The Mask"), "TIBET", [
        ("img", "m_forge", "right"),
        ("img", "m_forge", "mask"),
        ("img", "m_reveal", "reveal", {"fade": 0.4}),
    ]),
    ("08_return", ("Latveria", "The Return"), "LATVERIA", [
        [("map", "home", None), ("img", "r_army", "left")],
        ("img", "r_join", "in"),
        ("img", "r_tunnel", "push_right"),
        ("img", "r_throne", "in_slow"),
        ("img", "r_doomstadt", "out"),
        ("img", "r_valeria", "left"),
    ]),
    ("09_ending", None, None, [
        [("img", "d_window", "in"), ("img", "a_vow", "in"), ("img", "u_mirror", "mirror")],
        ("img", "e_balcony", "in_slow"),
        ("img", "e_question", "out"),
        ("end", "m_reveal", None),
    ]),
]

# camera moves: (scale0, fx0, fy0) -> (scale1, fx1, fy1), focus as fractions of the frame
MOVES = {
    "in": ((1.0, .5, .5), (1.1, .5, .45)),
    "in_slow": ((1.02, .5, .5), (1.12, .5, .42)),
    "out": ((1.14, .5, .45), (1.0, .5, .5)),
    "left": ((1.1, .58, .5), (1.1, .42, .5)),
    "right": ((1.1, .42, .5), (1.1, .58, .5)),
    "push_right": ((1.04, .45, .5), (1.18, .62, .45)),
    "punch": ((1.0, .5, .45), (1.35, .5, .3)),
    "push_face": ((1.05, .4, .45), (1.5, .37, .38)),
    "books": ((1.4, .5, .52), (1.7, .5, .55)),
    "robot": ((1.3, .82, .55), (1.6, .87, .5)),
    "victor_angry": ((1.35, .72, .45), (1.6, .73, .4)),
    "punch_machine": ((1.1, .5, .45), (1.45, .5, .4)),
    "shake": ((1.05, .5, .5), (1.2, .5, .5)),
    "mirror": ((1.15, .4, .45), (1.4, .72, .38)),
    "yeti": ((1.3, .7, .45), (1.65, .77, .42)),
    "mask": ((1.4, .62, .5), (1.8, .63, .5)),
    "reveal": ((1.6, .5, .32), (1.0, .5, .5)),
}

# ---------- the map (equirectangular, viewBox of assets/img/world.svg) ----------
MW, MH = 2752.766, 1537.631
X = lambda lon: 7.6466 * (lon + 180) - 106
Y = lambda lat: 416 - 7.65 * (lat - 44)
PLACES = {"LAT": (X(21.5), Y(45.0)), "NY": (X(-74.0), Y(40.7)), "TIB": (X(86.0), Y(29.5))}
MAPS = {  # route, camera from -> to (zoom, cx, cy), the pin that lands, its label
    "latveria": (None, (0.75, 1376, 700), (3.2, PLACES["LAT"][0], PLACES["LAT"][1] + 20), "LAT", "LATVERIA", "a fictional country"),
    "america": (("LAT", "NY"), (2.2, PLACES["LAT"][0], PLACES["LAT"][1]), (1.45, 1070, 470), "NY", "NEW YORK", "USA"),
    "tibet": (("NY", "TIB"), (1.6, PLACES["NY"][0], PLACES["NY"][1]), (0.95, 1316, 520), "TIB", "TIBET", "the Himalayas"),
    "home": (("TIB", "LAT"), (2.0, PLACES["TIB"][0], PLACES["TIB"][1]), (2.2, 1680, 470), "LAT", "LATVERIA", "home"),
}


def esc(s):
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def timings(seg):
    f = VO / seg / "voiceover" / "timings.json"
    if f.exists():
        t = json.load(open(f))
        lines = [ln for sh in t["shots"] for ln in sh["lines"]]
        return t["seconds"], [(ln["start"], ln["end"], ln["text"]) for ln in lines], True
    # estimate: 2.6 words a second, the {pause} after each line, 0.4 s edges
    txt = (VO / seg / "script.md").read_text()
    out, t = [], 0.4
    for m in re.finditer(r"NARRATOR:\s*(.*?)(?:\{([0-9.]+)\})?\s*$", txt, re.M):
        d = len(m.group(1).split()) / 2.6
        out.append((t, t + d, m.group(1).strip())); t += d + float(m.group(2) or 0.6)
    return t + 0.4, out, False


def cam(z, cx, cy):  # a world-space point (cx, cy) at the centre of the frame, at zoom z
    return {"x": round(W / 2 - cx * z, 1), "y": round(H / 2 - cy * z, 1), "scale": z}


def img_cam(scale, fx, fy):  # the drawing is W x H; place focus (fx, fy) at the centre, clamped to cover
    x = W / 2 - fx * W * scale; y = H / 2 - fy * H * scale
    x = min(0, max(W - W * scale, x)); y = min(0, max(H - H * scale, y))
    return {"x": round(x, 1), "y": round(y, 1), "scale": scale}


class Scene:
    def __init__(self, sid):
        self.sid, self.html, self.js, self.css, self.n = sid, [], [], [], 0

    def uid(self, k):
        self.n += 1
        return f"{self.sid}-{k}{self.n}"

    def clip(self, inner, t0, dur, z=1, extra="", cls=""):
        cid = self.uid("c")
        self.html.append(f'<div id="{cid}" class="clip full {cls}" data-start="{t0:.3f}" data-duration="{dur:.3f}" data-track-index="{z}" style="z-index:{z}" {extra}>{inner}</div>')
        return cid

    # a drawing with a camera move
    def img(self, name, move, t0, dur, opts):
        wid = self.uid("w")
        a, b = MOVES[move]
        inner = f'<div id="{wid}" class="cam"><img src="assets/img/{name}.svg" alt="" class="plate"/></div>'
        self.clip(inner, t0, dur, 1)
        self.js.append(f'tl.fromTo("#{wid}", {json.dumps(img_cam(*a))}, {{...{json.dumps(img_cam(*b))}, duration: {dur:.3f}, ease: "{"none" if move == "shake" else "power1.inOut"}"}}, {t0:.3f});')
        if move == "shake":  # the explosion: a short seeded shake on an inner layer
            sid = self.uid("s"); self.html[-1] = self.html[-1].replace(f'<img src="assets/img/{name}.svg"', f'<div id="{sid}" class="full"><img src="assets/img/{name}.svg"').replace('class="plate"/></div>', 'class="plate"/></div></div>')
            import random; r = random.Random(7); k = 0.0
            while k < min(dur, 1.6):
                amp = 26 * (1 - k / 1.6)
                self.js.append(f'tl.set("#{sid}", {{x: {r.uniform(-amp, amp):.1f}, y: {r.uniform(-amp, amp):.1f}}}, {t0 + k:.3f});'); k += 1 / 15
            self.js.append(f'tl.set("#{sid}", {{x: 0, y: 0}}, {t0 + k:.3f});')
        if opts.get("fade"):
            fid = self.uid("f")
            self.clip(f'<div id="{fid}" class="full black"></div>', t0, opts["fade"] + .05, 3)
            self.js.append(f'tl.fromTo("#{fid}", {{opacity: 1}}, {{opacity: 0, duration: {opts["fade"]}, ease: "power2.out"}}, {t0:.3f});')
        if opts.get("flash"):
            fid = self.uid("f")
            self.clip(f'<div id="{fid}" class="full white"></div>', t0, 0.75, 3)
            self.js.append(f'tl.fromTo("#{fid}", {{opacity: 1}}, {{opacity: 0, duration: 0.7, ease: "power2.in"}}, {t0:.3f});')
        if opts.get("name"):
            nm, _, sub = opts["name"].partition(" · ")
            lid = self.uid("n")
            sub_html = f'<span class="nsub">{esc(sub)}</span>' if sub else ""
            self.clip(f'<div id="{lid}" class="name {opts.get("side", "left")}"><span class="nmain">{esc(nm)}</span>{sub_html}</div>', t0 + .5, min(dur - .5, 3.6), 4)
            self.js.append(f'tl.fromTo("#{lid}", {{opacity: 0, filter: "blur(8px)"}}, {{opacity: 1, filter: "blur(0px)", duration: 0.2, ease: "power4.out"}}, {t0 + .5:.3f});')
            self.js.append(f'tl.to("#{lid}", {{opacity: 0, filter: "blur(6px)", duration: 0.18, ease: "power2.in"}}, {t0 + .5 + min(dur - .5, 3.6) - .25:.3f});')

    def map(self, key, t0, dur):
        route, c0, c1, pin, label, sub = MAPS[key]
        wid, rid, pid, lid = self.uid("mw"), self.uid("r"), self.uid("p"), self.uid("ml")
        ov = []
        if route:
            (ax, ay), (bx, by) = PLACES[route[0]], PLACES[route[1]]
            mx, my = (ax + bx) / 2, min(ay, by) - abs(bx - ax) * .18
            ov.append(f'<path id="{rid}" d="M{ax:.1f},{ay:.1f} Q{mx:.1f},{my:.1f} {bx:.1f},{by:.1f}" pathLength="100" fill="none" stroke="#c8102e" stroke-width="5" stroke-linecap="round" stroke-dasharray="100 120" stroke-dashoffset="110"/>')
            ov.append(f'<circle cx="{ax:.1f}" cy="{ay:.1f}" r="6" fill="#c8102e"/>')
        px, py = PLACES[pin]
        ov.append(f'<g id="{pid}" transform="translate({px:.1f},{py:.1f})"><g class="pinb"><circle r="15" fill="#c8102e" stroke="#1b1410" stroke-width="3"/><circle r="5" fill="#f4e9d3"/></g></g>')
        world = f'<div id="{wid}" class="world"><img src="assets/img/world.svg" alt="" class="mapimg"/><svg class="mapov" viewBox="0 0 {MW} {MH}">{"".join(ov)}</svg></div>'
        lab = f'<div id="{lid}" class="maplabel"><span class="mmain">{esc(label)}</span><span class="msub">{esc(sub)}</span></div>'
        self.clip(world, t0, dur, 1, cls="sea")
        move = min(2.2, dur * .55)
        self.js.append(f'tl.fromTo("#{wid}", {json.dumps(cam(*c0))}, {{...{json.dumps(cam(*c1))}, duration: {move:.2f}, ease: "power2.inOut"}}, {t0:.3f});')
        rest = dur - move
        if rest > .3:  # keep the camera alive after it lands: a slow push on the destination
            self.js.append(f'tl.to("#{wid}", {{...{json.dumps(cam(c1[0] * 1.06, c1[1], c1[2]))}, duration: {rest:.2f}, ease: "none"}}, {t0 + move:.3f});')
        land = t0 + move * (.95 if route else .9)
        if route:
            self.js.append(f'tl.fromTo("#{rid}", {{attr: {{"stroke-dashoffset": 110}}}}, {{attr: {{"stroke-dashoffset": 0}}, duration: {move * .9:.2f}, ease: "power1.inOut"}}, {t0 + move * .08:.3f});')
        self.js.append(f'tl.fromTo("#{pid} .pinb", {{scale: 0}}, {{scale: 1, duration: 0.45, ease: "back.out(2.2)", transformOrigin: "50% 50%"}}, {land:.3f});')
        self.clip(lab, land, t0 + dur - land, 4)
        self.js.append(f'tl.fromTo("#{lid}", {{opacity: 0, filter: "blur(8px)"}}, {{opacity: 1, filter: "blur(0px)", duration: 0.22, ease: "power4.out"}}, {land:.3f});')

    def card(self, top, big, t0, dur):
        cid, a, b = self.uid("cd"), self.uid("ct"), self.uid("cb")
        self.clip(f'<div id="{cid}" class="card"><div id="{a}" class="ctop">{esc(top)}</div><div id="{b}" class="cbig">{esc(big)}</div></div>', t0, dur, 5)
        self.js.append(f'tl.fromTo("#{a}", {{opacity: 0, filter: "blur(8px)"}}, {{opacity: 1, filter: "blur(0px)", duration: 0.2, ease: "power4.out"}}, {t0 + .15:.3f});')
        self.js.append(f'tl.fromTo("#{b}", {{opacity: 0, filter: "blur(10px)", scale: 1.12}}, {{opacity: 1, filter: "blur(0px)", scale: 1, duration: 0.5, ease: "expo.out"}}, {t0 + .3:.3f});')
        self.js.append(f'tl.to("#{cid}", {{opacity: 0, duration: 0.22, ease: "power2.in"}}, {t0 + dur - .25:.3f});')

    def overlay_text(self, text, t0, dur, cls="bigtext"):
        tid = self.uid("tx")
        self.clip(f'<div id="{tid}" class="{cls}">{text}</div>', t0, dur, 4)
        self.js.append(f'tl.fromTo("#{tid}", {{opacity: 0, filter: "blur(10px)", scale: 1.08}}, {{opacity: 1, filter: "blur(0px)", scale: 1, duration: 0.45, ease: "expo.out"}}, {t0:.3f});')

    def tag(self, text, t0, dur):
        gid = self.uid("tg")
        self.clip(f'<div id="{gid}" class="tag">{esc(text)}</div>', t0, dur, 6)
        self.js.append(f'tl.fromTo("#{gid}", {{opacity: 0, x: -24}}, {{opacity: 1, x: 0, duration: 0.4, ease: "expo.out"}}, {t0 + .2:.3f});')

    def write(self, dur):
        return f"""<template>
  <style>
    #root {{ position: absolute; inset: 0; overflow: hidden; background: #0d0b0a; }}
  </style>
  <div id="root" data-composition-id="{self.sid}" data-width="{W}" data-height="{H}" data-duration="{dur:.3f}">
    {chr(10).join('    ' + h for h in self.html)}
  </div>
  <script>
    const tl = gsap.timeline({{ paused: true }});
    {chr(10).join('    ' + j for j in self.js)}
    window.__timelines["{self.sid}"] = tl;
  </script>
</template>
"""


def build():
    comp = HERE / "compositions"; comp.mkdir(exist_ok=True)
    img = HERE / "assets" / "img"; img.mkdir(parents=True, exist_ok=True)
    aud = HERE / "assets" / "audio"; aud.mkdir(parents=True, exist_ok=True)
    # drawings
    subprocess.run([sys.executable, str(DOOM / "art" / "scenes.py"), str(img)], check=True, cwd=DOOM / "art")
    hosts, audios, t, all_voiced, srt, chapters = [], [], 0.0, True, [], []
    for si, (seg, card, tagtxt, shots) in enumerate(SEGS):
        secs, lines, voiced = timings(seg)
        all_voiced &= voiced
        sid = seg.split("_", 1)[1]
        sc = Scene(sid)
        lead = CARD if card else 0.0
        dur = lead + secs + TAIL
        assert len(lines) == len(shots), (seg, len(lines), len(shots))
        if card:
            sc.card(card[0], card[1], 0, CARD)
            chapters.append((t, f"{card[0]} · {card[1]}"))
        elif si == 0:
            chapters.append((0.0, "Intro"))
        else:
            chapters.append((t, "Ending"))
        # shot boundaries cut in the pause between lines
        bounds = [lead]
        for i in range(len(lines) - 1):
            bounds.append(lead + (lines[i][1] + lines[i + 1][0]) / 2)
        bounds.append(dur)
        for i, sh in enumerate(shots):
            a, b = bounds[i], bounds[i + 1]
            parts = sh if isinstance(sh, list) else [sh]
            step = (b - a) / len(parts)
            for k, p in enumerate(parts):
                pa, pd = a + k * step, step
                kind, arg, move = p[0], p[1], p[2]
                opts = p[3] if len(p) > 3 else {}
                if kind == "img":
                    sc.img(arg, move, pa, pd, opts)
                elif kind == "map":
                    sc.map(arg, pa, pd)
                elif kind == "title":
                    sc.img(arg, move, pa, pd, {})
                    sc.overlay_text('<div class="t1">What if you were born as</div><div class="t2">DOCTOR DOOM?</div>', pa + .3, pd - .3, "title")
                elif kind == "text":
                    sc.img(arg, "in", pa, pd, {})
                    sc.overlay_text(esc(move), pa + .15, pd - .15)
                elif kind == "end":
                    sc.img(arg, "out", pa, pd, {})
                    sc.overlay_text('<div class="t1">Who should be born next?</div><div class="t3">Tell me in the comments</div>', pa + .4, pd - .4, "title endt")
        if tagtxt:
            sc.tag(tagtxt, lead, secs)
        (comp / f"{sid}.html").write_text(sc.write(dur))
        hosts.append(f'<div id="{sid}" data-composition-id="{sid}" data-composition-src="compositions/{sid}.html" data-start="{t:.3f}" data-duration="{dur:.3f}" data-track-index="1" data-track-kind="graphics" data-width="{W}" data-height="{H}"></div>')
        wav = VO / seg / "voiceover" / "voiceover.wav"
        if voiced and wav.exists():
            shutil.copy(wav, aud / f"{seg}.wav")
            audios.append(f'<audio id="vo-{sid}" class="clip" src="assets/audio/{seg}.wav" data-start="{t + lead:.3f}" data-duration="{secs:.3f}" data-track-index="2" data-volume="1"></audio>')
        for (ls, le, tx) in lines:
            srt.append((t + lead + ls, t + lead + le, tx))
        t += dur
    total = t
    bed = aud / "bed.wav"
    if (aud / "bed_raw.wav").exists():
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-stream_loop", "-1", "-i", str(aud / "bed_raw.wav"), "-t", f"{total:.2f}",
                        "-af", f"afade=t=in:d=2,afade=t=out:st={total - 4:.2f}:d=4", "-ar", "48000", str(bed)], check=True)
        audios.append(f'<audio id="bed" class="clip" src="assets/audio/bed.wav" data-start="0" data-duration="{total:.3f}" data-track-index="3" data-volume="0.14"></audio>')
    (HERE / "index.html").write_text(INDEX.replace("%DUR%", f"{total:.3f}").replace("%HOSTS%", "\n      ".join(hosts)).replace("%AUDIO%", "\n      ".join(audios)))
    # captions file and chapters
    def ts(x):
        h, r = divmod(x, 3600); m, s = divmod(r, 60)
        return f"{int(h):02d}:{int(m):02d}:{int(s):02d},{int((s % 1) * 1000):03d}"
    (DOOM / "deliver").mkdir(exist_ok=True)
    (DOOM / "deliver" / "doom.srt").write_text("".join(f"{i + 1}\n{ts(a)} --> {ts(b)}\n{x}\n\n" for i, (a, b, x) in enumerate(srt)))
    (DOOM / "deliver" / "chapters.txt").write_text("".join(f"{int(a // 60)}:{int(a % 60):02d} {n}\n" for a, n in chapters))
    print(f"total {total:.1f}s  voiced={all_voiced}  scenes={len(hosts)}")


INDEX = """<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1920, height=1080" />
    <script src="assets/gsap.min.js"></script>
    <style>
      :root { --ground: #0d0b0a; --ink: #f4e9d3; --accent: #c8102e; --green: #2f6b3f; }
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body { margin: 0; width: 1920px; height: 1080px; overflow: hidden; background: var(--ground); }
      #root { position: relative; width: 1920px; height: 1080px; overflow: hidden; background: var(--ground); font-family: Montserrat, sans-serif; }
      .full { position: absolute; inset: 0; }
      .black { background: #000; }
      .white { background: #fff8e6; }
      .cam { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; transform-origin: 0 0; }
      .plate { display: block; width: 1920px; height: 1080px; }
      .sea { background: #22344f; }
      .world { position: absolute; left: 0; top: 0; width: 2752.766px; height: 1537.631px; transform-origin: 0 0; }
      .mapimg, .mapov { position: absolute; left: 0; top: 0; width: 2752.766px; height: 1537.631px; }
      .maplabel { position: absolute; left: 50%; top: 600px; transform: translateX(-50%); text-align: center; color: var(--ink);
        background: rgba(13, 11, 10, .78); padding: 18px 40px 20px; border-radius: 14px; border: 3px solid var(--accent); }
      .mmain { display: block; font-weight: 900; font-size: 64px; letter-spacing: .06em; }
      .msub { display: block; font-weight: 600; font-size: 30px; opacity: .8; margin-top: 4px; }
      .card { position: absolute; inset: 0; background: #0d0b0a; display: flex; flex-direction: column; align-items: center; justify-content: center; }
      .ctop { color: var(--accent); font-weight: 800; font-size: 40px; letter-spacing: .3em; text-transform: uppercase; }
      .cbig { color: var(--ink); font-weight: 900; font-size: 120px; letter-spacing: .04em; text-transform: uppercase; margin-top: 18px; }
      .tag { position: absolute; left: 96px; top: 72px; background: var(--accent); color: #fff; font-weight: 900; font-size: 40px; letter-spacing: .08em; padding: 12px 26px; border-radius: 10px; }
      .name { position: absolute; left: 96px; bottom: 110px; background: rgba(13, 11, 10, .82); border-left: 10px solid var(--accent); color: var(--ink); padding: 16px 30px; border-radius: 6px; }
      .name.right { left: auto; right: 96px; border-left: 0; border-right: 10px solid var(--accent); text-align: right; }
      .nmain { display: block; font-weight: 900; font-size: 56px; letter-spacing: .05em; }
      .nsub { display: block; font-weight: 600; font-size: 30px; opacity: .85; }
      .bigtext { position: absolute; left: 0; right: 0; bottom: 130px; text-align: center; color: #fff; font-weight: 900; font-size: 150px; letter-spacing: .06em;
        text-shadow: 0 6px 0 #000, 0 0 40px rgba(47, 107, 63, .9); }
      .title { position: absolute; left: 0; right: 0; bottom: 0; padding: 220px 0 120px; background: linear-gradient(transparent, rgba(0,0,0,.85)); text-align: center; color: #fff; }
      .title .t1 { font-weight: 700; font-size: 64px; text-shadow: 0 4px 0 #000; }
      .title .t2 { font-weight: 900; font-size: 150px; color: #fff; letter-spacing: .04em; text-shadow: 0 7px 0 #000, 0 0 50px rgba(200, 16, 46, .8); }
      .title .t3 { font-weight: 700; font-size: 48px; color: var(--ink); margin-top: 10px; text-shadow: 0 4px 0 #000; }
      .endt .t1 { font-size: 96px; font-weight: 900; }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="%DUR%" data-width="1920" data-height="1080">
      %HOSTS%
      %AUDIO%
    </div>
    <script>
      const tl = gsap.timeline({ paused: true });
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
"""

if __name__ == "__main__":
    build()
