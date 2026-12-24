"""Comic explainer edit: page screenshots + narration -> HyperFrames film in the Comics Explained format.

  whatif/.venv-anim/bin/python comics/tools/build.py comics/<episode>

Episode folder
  script.md            narration, one "### <page id>" section per page (bella_vo format: NARRATOR: line {pause})
  voice.json           narrator voice (copy from comics/voice.json)
  voiceover/           made by: whatif/.venv-qwen/bin/python stories/tools/bella_vo.py comics/<episode>
  pages/<page id>.png  the user's screenshots (.png/.jpg/.jpeg/.webp), named after the section headings
  panels.json          optional fixes: {"<page id>": "full"} or {"<page id>": [[x,y,w,h], ...]} (fractions), or
                       {"<page id>": {"order": [3,1,2]}} to reorder / pick the auto-found panels (1-based)
Missing pages show as a card naming the page to screenshot, so the cut can be timed first.

Look (measured from the reference: one page per ~13 s, panels revealed one at a time under the narration)
  - the page, blurred and dimmed, fills the background and drifts slowly
  - each panel slides in large over it with a soft shadow; a tall panel pans top to bottom, a wide one left to right,
    others push in slowly; the previous panel slides away
  - a new page enters with a fast horizontal whip
"""
import json, shutil, subprocess, sys
from pathlib import Path

from PIL import Image, ImageFilter, ImageEnhance

sys.path.insert(0, str(Path(__file__).resolve().parent))
import panels as PN  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]
TEMPLATE = ROOT / "bornas" / "pixar_test" / "shot"
BOX_W, BOX_H = 1680, 930
MAXZ = 1.9   # never blow a screenshot up more than this (soft pixels, giant lettering)


def page_file(ep, pid):
    for ext in (".png", ".jpg", ".jpeg", ".webp"):
        p = ep / "pages" / f"{pid}{ext}"
        if p.exists():
            return p
    return None


def reveal_times(a, b, lines, n):
    """n panel start times in [a, b): even split, snapped to a narration line start when one is close."""
    out = [a]
    for i in range(1, n):
        ideal = a + (b - a) * i / n
        near = min(lines, key=lambda x: abs(x - ideal)) if lines else ideal
        t = near if abs(near - ideal) < .8 and near > out[-1] + 1.2 else ideal
        out.append(max(t, out[-1] + 1.2))
    return out


def esc(t):
    return t.replace("&", "&amp;").replace("<", "&lt;")


def word_time(words, phrase, a, b):
    """Start time of the first occurrence of phrase (case/punctuation-insensitive) spoken inside [a, b)."""
    import re
    norm = lambda x: re.sub(r"[^a-z0-9']", "", x.lower())
    target = [norm(w) for w in phrase.split() if norm(w)]
    ws = [(norm(w["word"]), w["start"]) for w in words if a - .3 <= w["start"] < b]
    for i in range(len(ws) - len(target) + 1):
        if all(ws[i + k][0] == target[k] for k in range(len(target))):
            return ws[i][1]
    return None


def when(ref, a, b, lns, starts, edge="start"):
    """A moment on a page: a narration line index (int), "pN" = when panel N (1-based) lands, "end" = page end,
    or "+S" = S seconds after the page starts."""
    if isinstance(ref, int):
        return lns[ref]["start" if edge == "start" else "end"] if ref < len(lns) else None
    if ref == "end":
        return b - .4
    if ref.startswith("p"):
        i = int(ref[1:]) - 1
        return starts[i] if i < len(starts) else None
    if ref.startswith("+"):
        return a + float(ref[1:])
    return None


def overlays(edit, pages, D):
    """Issue tag, title cards at the start of a page, lower-third name labels on a narration line."""
    els, js = [], []
    if edit.get("tag"):
        els.append(f'<div id="tagc" class="clip ov" data-start="0" data-duration="{D}" data-track-index="6">'
                   f'<div id="tagi" class="tag" style="opacity:0">{esc(edit["tag"])}</div></div>')
        js.append('tl.fromTo("#tagi",{opacity:0,x:-30},{opacity:.85,x:0,duration:.6,ease:"power3.out",immediateRender:false},.6);')
    for k, (pid, a, b, lns, starts) in enumerate(pages):
        if pid in edit.get("cards", {}):
            big, small = edit["cards"][pid]
            d = 2.2
            els.append(f'<div id="ttl{k}" class="clip ov" data-start="{a:.3f}" data-duration="{d}" data-track-index="7">'
                       f'<div id="ttl{k}i" class="ttl" style="opacity:0"><b>{esc(big)}</b><s id="ttl{k}s"></s><i>{esc(small)}</i></div></div>')
            js += [f'tl.fromTo("#ttl{k}i",{{opacity:0,scale:1.08}},{{opacity:1,scale:1,duration:.35,ease:"power3.out",immediateRender:false}},{a:.3f});',
                   f'tl.fromTo("#ttl{k}s",{{width:0}},{{width:520,duration:.6,ease:"power2.out",immediateRender:false}},{a + .2:.3f});',
                   f'tl.fromTo("#ttl{k}i",{{opacity:1}},{{opacity:0,duration:.35,ease:"power2.in",immediateRender:false}},{a + d - .4:.3f});']
        for j, (li, name, sub) in enumerate(edit.get("labels", {}).get(pid, [])):
            t0 = when(li, a, b, lns, starts)
            if t0 is None:
                continue
            t0 += .25
            d = min(3.6, max(2.2, b - t0 - .2))
            cid = f"lab{k}_{j}"
            els.append(f'<div id="{cid}" class="clip ov" data-start="{t0:.3f}" data-duration="{d:.3f}" data-track-index="8">'
                       f'<div id="{cid}i" class="lab" style="opacity:0"><b>{esc(name)}</b><i>{esc(sub)}</i></div></div>')
            js += [f'tl.fromTo("#{cid}i",{{opacity:0,x:-60}},{{opacity:1,x:0,duration:.4,ease:"power3.out",immediateRender:false}},{t0:.3f});',
                   f'tl.fromTo("#{cid}i",{{opacity:1}},{{opacity:0,x:-30,duration:.3,ease:"power2.in",immediateRender:false}},{t0 + d - .35:.3f});']
    return els, js


def mix_audio(ep, film, edit, pages, D, sfx, words_g=()):
    """Original score (bornas/doom/music.py) following the page moods + synthesised SFX, ducked under the voice,
    mastered to -14 LUFS into film/assets/mix.wav."""
    work = ep / "audio"
    work.mkdir(exist_ok=True)
    moods = edit.get("moods", {})
    secs = []
    for pid, a, b, *_ in pages:
        m = moods.get(pid, "mystery")
        if secs and secs[-1][0] == m:
            secs[-1][1] += b - a
        else:
            secs.append([m, b - a])
    if secs:
        secs[0][1] += pages[0][1]
    (work / "sections.json").write_text(json.dumps(secs))
    subprocess.run([str(ROOT / "whatif/.venv/bin/python"), str(ROOT / "bornas/doom/music.py"),
                    str(work / "music.wav"), str(work / "sections.json")], check=True)
    import runpy
    S = runpy.run_path(str(ROOT / "bornas/doom/film/sfx.py"), run_name="lib")
    S["render"]({"total": D, "events": sfx}, str(work / "sfx.wav"))
    vo = film / "assets" / "vo.wav"
    drops = []
    for pid, ref, dur in edit.get("drops", []):
        for qid, a, b, lns, starts in pages:
            if qid == pid:
                t = word_time(words_g, ref, a, b) if isinstance(ref, str) and not ref.startswith(("p", "+", "end")) else when(ref, a, b, lns, starts)
                if t is not None:
                    drops.append((t, dur))
    dv = "".join(f",volume=enable='between(t,{t:.2f},{t + d:.2f})':volume=0" for t, d in drops)
    fc = ("[1:a]loudnorm=I=-29:TP=-6:LRA=11,apad,atrim=0:{D},afade=t=out:st={fo}:d=2.5" + dv + ",aformat=channel_layouts=stereo[m];"
          "[0:a]aformat=channel_layouts=stereo,asplit=2[v][vk];"
          "[m][vk]sidechaincompress=threshold=0.03:ratio=4:attack=60:release=600[md];"
          "[2:a]apad,atrim=0:{D}[s];"
          "[v][md][s]amix=inputs=3:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5:LRA=11[out]").format(D=D, fo=max(0, D - 2.5))
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(vo), "-stream_loop", "-1", "-i", str(work / "music.wav"),
                    "-i", str(work / "sfx.wav"), "-filter_complex", fc, "-map", "[out]", "-ar", "48000",
                    str(film / "assets" / "mix.wav")], check=True)


def main():
    ep = Path(sys.argv[1]).resolve()
    film = ep / "film"
    media = film / "assets" / "media"
    if media.exists():
        shutil.rmtree(media)
    media.mkdir(parents=True)
    for f in ("hyperframes.json", "package.json"):
        if not (film / f).exists():
            shutil.copy(TEMPLATE / f, film / f)
    shutil.copy(TEMPLATE / "assets" / "gsap.min.js", film / "assets" / "gsap.min.js")
    shutil.copy(ep / "voiceover" / "voiceover.wav", film / "assets" / "vo.wav")
    fixes = json.loads((ep / "panels.json").read_text()) if (ep / "panels.json").exists() else {}
    tj = json.loads((ep / "voiceover" / "timings.json").read_text())
    D = round(tj["seconds"], 3)
    els, js, report = [], [], []
    edit = json.loads((ep / "edit.json").read_text()) if (ep / "edit.json").exists() else {}
    sfx, pages = [], []
    wf = ep / "voiceover" / "words.json"
    words = json.loads(wf.read_text()) if wf.exists() else []
    for si, shot in enumerate(tj["shots"]):
        pid = shot["id"]
        a = shot["start"] if si else 0.0
        b = tj["shots"][si + 1]["start"] if si + 1 < len(tj["shots"]) else D
        lines = [l["start"] for l in shot["lines"]]
        src = page_file(ep, pid)
        pg = f"p{si:03d}"
        if src is None:
            els.append(f'<div id="{pg}" class="clip card" data-start="{a:.3f}" data-duration="{b - a:.3f}" data-track-index="0">'
                       f'<b>{pid}</b><span>screenshot needed</span></div>')
            report.append(f"{pid}: MISSING")
            continue
        im = Image.open(src).convert("RGB")
        W, H = im.size
        fx = fixes.get(pid)
        if fx == "full":
            boxes = [(0, 0, 1, 1)]
        elif isinstance(fx, list):
            boxes = fx
        else:
            boxes = PN.find(src)
            if isinstance(fx, dict) and "order" in fx:
                boxes = [boxes[i - 1] for i in fx["order"]]
        # background: the page, cover-scaled, blurred and dimmed
        bg = im.copy()
        s = max(1920 / W, 1080 / H) * 1.12
        bg = bg.resize((int(W * s), int(H * s)))
        l, t = (bg.width - 2150) // 2, (bg.height - 1210) // 3
        bg = bg.crop((max(0, l), max(0, t), max(0, l) + 2150, max(0, t) + 1210)).filter(ImageFilter.GaussianBlur(22))
        ImageEnhance.Brightness(bg).enhance(.42).save(media / f"{pg}bg.jpg", quality=88)
        els.append(f'<div id="{pg}" class="clip page" data-start="{a:.3f}" data-duration="{b - a:.3f}" data-track-index="0">'
                   f'<img id="{pg}bgi" class="bg" src="assets/media/{pg}bg.jpg" alt=""/></div>')
        js.append(f'tl.fromTo("#{pg}bgi",{{x:-115,y:-65}},{{x:-115+{(-1) ** si * 60},y:-65+30,duration:{b - a:.3f},ease:"none",immediateRender:false}},{a:.3f});')
        starts = reveal_times(a, b, lines, len(boxes))
        cued = {0}
        for ci, phrase in enumerate(edit.get("cues", {}).get(pid, [])):   # panel ci+2 lands on this phrase
            t = word_time(words, phrase, a, b)
            if t is not None and ci + 1 < len(starts):
                starts[ci + 1] = max(t - .08, starts[ci] + .8); cued.add(ci + 1)
        if len(cued) > 1:                      # uncued panels: spread evenly between their cued neighbours
            anchors = sorted(cued) + [len(starts)]
            for lo, hi in zip(anchors, anchors[1:]):
                end = starts[hi] if hi < len(starts) else b - .6
                for j in range(lo + 1, hi):
                    starts[j] = starts[lo] + (end - starts[lo]) * (j - lo) / (hi - lo)
        if pid in edit.get("establish", []) and len(starts) > 1 and starts[1] - a > 4:
            # whole page first (1.5 s), then the camera dives into panel 1
            fs = min(1000 / H, 1700 / W)
            im.convert("RGB").save(media / f"{pg}full.jpg", quality=90)
            fw, fh = W * fs, H * fs
            els.append(f'<div id="{pg}fp" class="clip panel" data-start="{a:.3f}" data-duration="1.900" data-track-index="3" style="z-index:9">'
                       f'<div id="{pg}fpm" class="mover" style="width:{fw:.0f}px;height:{fh:.0f}px;left:{(1920 - fw) / 2:.0f}px;top:{(1080 - fh) / 2:.0f}px">'
                       f'<img src="assets/media/{pg}full.jpg" alt="" style="width:{fw:.0f}px;height:{fh:.0f}px;left:0;top:0"/></div></div>')
            js.append(f'tl.fromTo("#{pg}fpm",{{xPercent:120}},{{xPercent:0,duration:.38,ease:"power3.out",immediateRender:false}},{a:.3f});')
            js.append(f'tl.fromTo("#{pg}fpm",{{scale:1}},{{scale:1.9,opacity:0,duration:.45,ease:"power3.in",immediateRender:false}},{a + 1.45:.3f});')
            starts[0] = a + 1.55
        pages.append((pid, a, b, shot["lines"], starts))
        # no automatic sound on every page/panel: effects only where edit.json "hits" asks for them
        report.append(f"{pid}: {len(boxes)} panels")
        for pi, (bx, by, bw, bh) in enumerate(boxes):
            pad = .004
            crop = im.crop((int(max(0, bx - pad) * W), int(max(0, by - pad) * H), int(min(1, bx + bw + pad) * W), int(min(1, by + bh + pad) * H)))
            name = f"{pg}_{pi:02d}.jpg"
            crop.save(media / name, quality=92)
            cw, ch = crop.size
            t0 = starts[pi]
            t1 = starts[pi + 1] + .45 if pi + 1 < len(boxes) else b
            du = t1 - t0
            cid = f"{pg}c{pi:02d}"
            # size + camera move inside the box
            fit = min(BOX_W / cw, BOX_H / ch)
            if ch * (BOX_W / cw) > BOX_H * 1.35:            # tall: fit width, pan down
                sc = min(BOX_W / cw, MAXZ)
                w_, h_ = cw * sc, min(ch * sc, BOX_H)
                y_from, y_to = (ch * sc - h_) / 2, -(ch * sc - h_) / 2
                move = (f'{{y:{y_from:.0f}}}', f'{{y:{y_to:.0f}', "")
            elif cw * (BOX_H / ch) > BOX_W * 1.35:          # wide: fit height, pan across
                sc = min(BOX_H / ch, MAXZ)
                w_, h_ = min(cw * sc, BOX_W), ch * sc
                x_from, x_to = (cw * sc - w_) / 2, -(cw * sc - w_) / 2
                move = (f'{{x:{x_from:.0f}}}', f'{{x:{x_to:.0f}', "")
            else:
                sc = min(fit, MAXZ)
                w_, h_ = cw * sc, ch * sc
                move = ('{scale:1}', '{scale:1.06', "")
            first = pi == 0
            els.append(f'<div id="{cid}" class="clip panel" data-start="{t0:.3f}" data-duration="{du:.3f}" data-track-index="{1 + pi % 2}" '
                       f'style="z-index:{10 + pi}"><div id="{cid}m" class="mover" style="width:{w_:.0f}px;height:{h_:.0f}px;'
                       f'left:{(1920 - w_) / 2:.0f}px;top:{(1080 - h_) / 2:.0f}px"><img id="{cid}i" src="assets/media/{name}" alt="" style="width:{cw * sc:.0f}px;height:{ch * sc:.0f}px;left:{(w_ - cw * sc) / 2:.0f}px;top:{(h_ - ch * sc) / 2:.0f}px"/></div></div>')
            # entrance: a whip from the right for a new page, otherwise a slide up
            if first:
                js.append(f'tl.fromTo("#{cid}m",{{xPercent:120,opacity:1}},{{xPercent:0,duration:.38,ease:"power3.out",immediateRender:false}},{t0:.3f});')
                js.append(f'tl.fromTo("#{pg}",{{opacity:0}},{{opacity:1,duration:.3,ease:"none",immediateRender:false}},{a:.3f});')
            else:
                js.append(f'tl.fromTo("#{cid}m",{{yPercent:18,opacity:0}},{{yPercent:0,opacity:1,duration:.45,ease:"power3.out",immediateRender:false}},{t0:.3f});')
            js.append(f'tl.fromTo("#{cid}i",{move[0]},{move[1]},duration:{du:.3f},ease:"sine.inOut",immediateRender:false}},{t0:.3f});')
            pu = edit.get("punch", {}).get(pid, {}).get(f"p{pi + 1}")
            if pu:                                           # a hard punch-in on a reveal: [phrase or "+s", scale]
                tp = word_time(words, pu[0], a, b) if not str(pu[0]).startswith("+") else t0 + float(pu[0][1:])
                if tp is not None:
                    js.append(f'tl.fromTo("#{cid}m",{{scale:1}},{{scale:{pu[1]},duration:.22,ease:"power4.out",immediateRender:false}},{tp:.3f});')
            if pi + 1 < len(boxes):                          # slide away as the next one lands
                js.append(f'tl.fromTo("#{cid}m",{{xPercent:0}},{{xPercent:-30,opacity:0,duration:.45,ease:"power2.in",immediateRender:false}},{starts[pi + 1]:.3f});')
            elif si + 1 < len(tj["shots"]):                  # last panel of the page whips out left
                js.append(f'tl.fromTo("#{cid}m",{{xPercent:0}},{{xPercent:-120,duration:.3,ease:"power3.in",immediateRender:false}},{b - .3:.3f});')
    els_o, js_o = overlays(edit, pages, D)
    els += els_o; js += js_o
    for pid, line_i, edge, kind, gain in edit.get("hits", []):
        for qid, a, b, lns, starts in pages:
            t = when(line_i, a, b, lns, starts, edge)
            if qid == pid and t is not None:
                sfx.append([t, kind, 0, gain])
    for pid, ref, kind, gain in edit.get("phits", []):   # hits on a spoken phrase
        for qid, a, b, lns, starts in pages:
            t = word_time(words, ref, a, b) if qid == pid else None
            if t is not None:
                sfx.append([t, kind, 0, gain])
    mix_audio(ep, film, edit, pages, D, sfx, words)
    html = f"""<!doctype html>
<html lang="en"><head><meta charset="UTF-8"/><meta name="viewport" content="width=1920, height=1080"/>
<script src="assets/gsap.min.js"></script>
<style>
*{{margin:0;padding:0;box-sizing:border-box}}
html,body{{width:1920px;height:1080px;overflow:hidden;background:#000}}
#root{{position:relative;width:1920px;height:1080px;overflow:hidden;background:#0b0b0d;font-family:Montserrat,sans-serif}}
.page,.panel,.card{{position:absolute;inset:0;overflow:hidden}}
.panel{{overflow:visible}}
.bg{{position:absolute;left:0;top:0;width:2150px;height:1210px}}
.mover{{position:absolute;overflow:hidden;border-radius:4px;box-shadow:0 18px 60px #000c,0 0 0 4px #0008}}
.mover img{{position:absolute}}
.card{{background:linear-gradient(#262a33,#121418);color:#e8ebf0;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:26px}}
.card b{{font-size:120px;font-weight:900;color:#ffd35a}}
.card span{{font-size:48px}}
.ov{{position:absolute;inset:0;pointer-events:none;z-index:200}}
.tag{{position:absolute;left:60px;top:44px;padding:10px 22px;border-radius:6px;background:#0009;color:#ffd35a;
  font:800 26px Montserrat,sans-serif;letter-spacing:3px;border-left:5px solid #e23b2e}}
.lab{{position:absolute;left:70px;bottom:92px;padding:18px 34px 20px 28px;background:linear-gradient(90deg,#000d,#0009 80%,#0000);
  border-left:8px solid #e23b2e}}
.lab b{{display:block;color:#ffd35a;font:900 58px/1 Montserrat,sans-serif;letter-spacing:2px}}
.lab i{{display:block;margin-top:10px;color:#f2f2f2;font:600 30px/1.1 Montserrat,sans-serif;font-style:normal}}
.ttl{{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;align-items:center;background:radial-gradient(#000a,#000e)}}
.ttl b{{color:#fff;font:900 128px/1 Montserrat,sans-serif;letter-spacing:6px;text-shadow:0 8px 40px #000}}
.ttl i{{margin-top:26px;color:#ffd35a;font:700 40px Montserrat,sans-serif;font-style:normal;letter-spacing:3px}}
.ttl s{{display:block;width:0;height:6px;background:#e23b2e;margin-top:30px}}
</style></head><body>
<div id="root" data-composition-id="comic" data-width="1920" data-height="1080" data-duration="{D}">
{chr(10).join(els)}
<audio id="vo" class="clip" src="assets/mix.wav" data-start="0" data-duration="{D}" data-track-index="5"></audio>
</div>
<script>
const tl = gsap.timeline({{paused:true}});
{chr(10).join(js)}
window.__timelines = window.__timelines || {{}};
window.__timelines["comic"] = tl;
</script></body></html>"""
    (film / "index.html").write_text(html)
    print(f"{D:.1f} s, {len(tj['shots'])} pages")
    print("\n".join(report))


if __name__ == "__main__":
    main()
