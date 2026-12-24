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


_REMBG = _LAMA = None
def depth_layers(ep, crop, key, rect=None):
    """Split a panel into a cut-out foreground (RGBA) and a background with the subject painted out (LaMa).
    Cached in <episode>/layers. Returns (bg_path, fg_path) or None when the cut-out is unusable."""
    import numpy as np, cv2, hashlib
    cache = ep / "layers"; cache.mkdir(exist_ok=True)
    h = hashlib.md5(crop.tobytes() + str(rect).encode()).hexdigest()[:10]
    fgp, bgp = cache / f"{key}_{h}_fg.png", cache / f"{key}_{h}_bg.jpg"
    if not (fgp.exists() and bgp.exists()) and not (cache / f"{key}_{h}.none").exists():
        tmp = cache / "_crop.png"; crop.save(tmp)          # the cut-out model needs ~9 GB: run it in its own process
        r = subprocess.run([sys.executable, __file__, "--layers", str(tmp), str(fgp), str(bgp), key, json.dumps(rect)], capture_output=True, text=True)
        print("\n".join(l for l in (r.stdout + r.stderr).splitlines() if l.startswith("  ") or "Error" in l))
        if not fgp.exists():
            (cache / f"{key}_{h}.none").write_text("")
    return (bgp, fgp) if fgp.exists() and bgp.exists() else None


def make_layers(crop, fgp, bgp, key, rect=None):
    import numpy as np, cv2
    global _REMBG, _LAMA
    if rect:                                  # guided cut-out: GrabCut seeded with a box round the subject
        small = crop.copy(); small.thumbnail((900, 900))
        img = cv2.cvtColor(np.array(small), cv2.COLOR_RGB2BGR)
        hh, ww = img.shape[:2]
        r = (int(rect[0] * ww), int(rect[1] * hh), int((rect[2] - rect[0]) * ww), int((rect[3] - rect[1]) * hh))
        gm = np.zeros((hh, ww), np.uint8); b1, b2 = np.zeros((1, 65), np.float64), np.zeros((1, 65), np.float64)
        cv2.grabCut(img, gm, r, b1, b2, 8, cv2.GC_INIT_WITH_RECT)
        m = np.where((gm == 1) | (gm == 3), 255, 0).astype(np.uint8)
        m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
        n_, lab, st, _ = cv2.connectedComponentsWithStats((m > 0).astype(np.uint8))
        if n_ > 1:
            keep = [i for i in range(1, n_) if st[i, 4] > .15 * st[1:, 4].max()]
            m = np.isin(lab, keep).astype(np.uint8) * 255
        m = np.array(Image.fromarray(m).resize(crop.size, Image.BILINEAR)).astype(np.float32) / 255
        return _finish_layers(crop, m, fgp, bgp, key)
    from rembg import remove, new_session
    if _REMBG is None:
        _REMBG = new_session("birefnet-general")
    small = crop.copy(); small.thumbnail((1024, 1024))
    m = np.array(remove(small, session=_REMBG, only_mask=True).convert("L").resize(crop.size, Image.BILINEAR)).astype(np.float32) / 255
    cov = (m > .5).mean()
    if not .02 < cov < .7:                    # comic-trained cut-out
        del _REMBG; _REMBG = new_session("isnet-anime")
        m = np.array(remove(small, session=_REMBG, only_mask=True).convert("L").resize(crop.size, Image.BILINEAR)).astype(np.float32) / 255
        cov = (m > .5).mean(); print(f"  {key}: anime cut-out {cov:.0%}")
    if not .02 < cov < .7:                    # depth split: the nearest part of the picture
        from transformers import pipeline
        import torch
        dp = pipeline("depth-estimation", model="depth-anything/Depth-Anything-V2-Small-hf", device="cpu")
        d = dp(small)["predicted_depth"]
        d = torch.nn.functional.interpolate(d[None] if d.dim() == 3 else d[None, None], size=crop.size[::-1], mode="bicubic")[0, 0].numpy()
        d = (d - d.min()) / (d.max() - d.min() + 1e-9)
        thr = np.quantile(d, .62)
        m = cv2.GaussianBlur(((d > thr).astype(np.uint8) * 255), (0, 0), 3).astype(np.float32) / 255
        n_, lab, st, _ = cv2.connectedComponentsWithStats((m > .5).astype(np.uint8))
        if n_ > 1:                            # keep the biggest near blob only
            big = 1 + int(np.argmax(st[1:, 4])); m = m * (lab == big)
        cov = (m > .5).mean(); print(f"  {key}: depth split {cov:.0%}")
    if not .02 < cov < .7:
        print(f"  {key}: cut-out covers {cov:.0%}, no depth")
        return
    _finish_layers(crop, m, fgp, bgp, key)


def _finish_layers(crop, m, fgp, bgp, key):
    import numpy as np, cv2
    global _LAMA
    cov = (m > .5).mean()
    src = np.array(crop)
    H_, W_ = m.shape
    k = max(3, int(min(H_, W_) * .035)) | 1
    hole = cv2.dilate((m > .3).astype(np.uint8), np.ones((k, k), np.uint8)) > 0
    if _LAMA is None:
        import onnxruntime as ort
        from huggingface_hub import hf_hub_download
        _LAMA = ort.InferenceSession(hf_hub_download("Carve/LaMa-ONNX", "lama_fp32.onnx"), providers=["CPUExecutionProvider"])
    i = cv2.resize(src, (512, 512), interpolation=cv2.INTER_AREA).astype(np.float32) / 255
    mm = (cv2.resize(hole.astype(np.uint8) * 255, (512, 512)) > 0).astype(np.float32)
    out = _LAMA.run(None, {"image": i.transpose(2, 0, 1)[None], "mask": mm[None, None]})[0][0].transpose(1, 2, 0)
    out = out * 255 if out.max() <= 1.5 else out
    out = cv2.resize(np.clip(out, 0, 255).astype(np.uint8), (W_, H_), interpolation=cv2.INTER_CUBIC)
    bg = np.where(hole[..., None], out, src)
    Image.fromarray(bg).save(bgp, quality=92)
    a = cv2.GaussianBlur(np.clip((m - .3) / .4, 0, 1), (0, 0), 1.2)   # hard edges: no ghostly half-see-through figures
    Image.fromarray(np.dstack([src, (a * 255).astype(np.uint8)])).save(fgp)
    print(f"  {key}: depth layers, subject {cov:.0%}")


def bright_spot(crop):
    """Where the light is: centre of the brightest blurred region, as percentages."""
    import numpy as np
    g = np.array(crop.convert("L").resize((64, 64)).filter(ImageFilter.GaussianBlur(6)), dtype=np.float32)
    y, x = np.unravel_index(np.argmax(g), g.shape)
    return x / 64 * 100, y / 64 * 100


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
            nxt = min([st for st in starts if st > t0 + .1] + [b])      # never outstay the panel it names
            d = max(1.4, min(d, nxt - t0 + .1))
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
    if sys.argv[1] == "--layers":
        make_layers(Image.open(sys.argv[2]).convert("RGB"), Path(sys.argv[3]), Path(sys.argv[4]), sys.argv[5],
                    json.loads(sys.argv[6]) if len(sys.argv) > 6 else None)
        return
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
    sfx, pages, spans = [], [], []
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
        if pid in edit.get("establish", []) and len(starts) > 1 and starts[1] - a > 2.8:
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
            cw, ch = crop.size
            zoom = min(min(BOX_W / cw, BOX_H / ch), MAXZ) if not (ch / cw > 1.3) else min(BOX_W / cw, MAXZ)
            if zoom > 1.1:                       # upscale here (Lanczos + unsharp), not by the browser
                up = crop.resize((int(cw * zoom), int(ch * zoom)), Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=2.2, percent=70, threshold=2))
                up.save(media / name, quality=93)
            else:
                crop.save(media / name, quality=92)
            t0 = starts[pi]
            t1 = starts[pi + 1] + .45 if pi + 1 < len(boxes) else b
            du = t1 - t0
            cid = f"{pg}c{pi:02d}"
            # size + camera move inside the box
            fit = min(BOX_W / cw, BOX_H / ch)
            if ch / cw > 1.3 and ch * (BOX_W / cw) > BOX_H * 1.35:   # truly tall: fit width, pan down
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
            key = f"p{pi + 1}"
            inner = f'<img src="assets/media/{name}" alt=""/>'
            dr = edit.get("depth_rect", {}).get(pid, {}).get(key)
            dl = depth_layers(ep, crop, f"{pid}_{key}", dr) if key in edit.get("depth", {}).get(pid, []) else None
            if dl:                                           # 2.5D: subject and background drift apart
                lb, lf = Image.open(dl[0]), Image.open(dl[1])
                if zoom > 1.1:
                    lb = lb.resize((int(cw * zoom), int(ch * zoom)), Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=2.2, percent=70, threshold=2))
                    lf = lf.resize((int(cw * zoom), int(ch * zoom)), Image.LANCZOS)
                lb.save(media / f"{cid}_bg.jpg", quality=93); lf.save(media / f"{cid}_fg.png")
                inner = (f'<img id="{cid}b" src="assets/media/{cid}_bg.jpg" alt=""/>'
                         f'<img id="{cid}f" src="assets/media/{cid}_fg.png" alt=""/>')
                dx = cw * sc * .022
                js.append(f'tl.fromTo("#{cid}b",{{x:{dx * .5:.1f},scale:1.03}},{{x:{-dx * .5:.1f},scale:1.03,duration:{du:.3f},ease:"sine.inOut",immediateRender:false}},{t0:.3f});')
                js.append(f'tl.fromTo("#{cid}f",{{x:{-dx:.1f},scale:1}},{{x:{dx:.1f},scale:1.06,duration:{du:.3f},ease:"sine.inOut",immediateRender:false}},{t0:.3f});')
            if key in edit.get("glow", {}).get(pid, []):     # the light breathes
                gx, gy = bright_spot(crop)
                inner += (f'<div id="{cid}g" class="glow" style="opacity:0;background:radial-gradient(circle at {gx:.0f}% {gy:.0f}%,'
                          f'#f4e9ffd0,#a98bff66 22%,#0000 55%)"></div>')
                n = max(0, int(du / 1.1) - 1)
                js.append(f'tl.fromTo("#{cid}g",{{opacity:.08}},{{opacity:.55,duration:1.1,ease:"sine.inOut",repeat:{n},yoyo:true,immediateRender:false}},{t0:.3f});')
            for si_, sp in enumerate(edit.get("spot", {}).get(pid, {}).get(key, [])):   # spotlight on the bubble being talked about
                ref, (x0, y0, x1, y1) = sp[0], sp[1]
                ts = word_time(words, ref, a, b)
                if ts is None:
                    continue
                sid = f"{cid}s{si_}"
                inner += (f'<div id="{sid}" class="spot" style="opacity:0;left:{x0}%;top:{y0}%;width:{x1 - x0}%;height:{y1 - y0}%"></div>')
                hold = sp[2] if len(sp) > 2 else 2.2
                js.append(f'tl.fromTo("#{sid}",{{opacity:0,scale:1.25}},{{opacity:1,scale:1,duration:.3,ease:"power3.out",immediateRender:false}},{ts - .05:.3f});')
                js.append(f'tl.fromTo("#{sid}",{{opacity:1}},{{opacity:0,duration:.4,ease:"none",immediateRender:false}},{min(ts + hold, t1 - .5):.3f});')
            spans.append((cid, t0, t1))
            els.append(f'<div id="{cid}" class="clip panel" data-start="{t0:.3f}" data-duration="{du:.3f}" data-track-index="{1 + pi % 2}" '
                       f'style="z-index:{10 + pi}"><div id="{cid}m" class="mover" style="width:{w_:.0f}px;height:{h_:.0f}px;'
                       f'left:{(1920 - w_) / 2:.0f}px;top:{(1080 - h_) / 2:.0f}px"><div id="{cid}i" class="lay" style="width:{cw * sc:.0f}px;height:{ch * sc:.0f}px;left:{(w_ - cw * sc) / 2:.0f}px;top:{(h_ - ch * sc) / 2:.0f}px">{inner}</div></div></div>')
            # entrance: a whip from the right for a new page, otherwise a slide up
            if first and pid in edit.get("rewind", []):    # going back in time: the page arrives from the left
                js.append(f'tl.fromTo("#{cid}m",{{xPercent:-120,opacity:1}},{{xPercent:0,duration:.42,ease:"power3.out",immediateRender:false}},{t0:.3f});')
            elif first and pid in edit.get("whip", []):    # action: a fast whip with motion smear
                js.append(f'tl.fromTo("#{cid}m",{{xPercent:110,skewX:-14,filter:"blur(14px)",opacity:1}},{{xPercent:0,skewX:0,filter:"blur(0px)",duration:.24,ease:"power4.out",immediateRender:false}},{t0:.3f});')
            elif first:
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
            elif si + 1 < len(tj["shots"]):                  # last panel of the page whips out (right if the next page rewinds)
                nxt = tj["shots"][si + 1]["id"]
                if nxt in edit.get("rewind", []):
                    js.append(f'tl.fromTo("#{cid}m",{{xPercent:0,skewX:0,filter:"blur(0px)"}},{{xPercent:120,skewX:-10,filter:"blur(10px)",duration:.32,ease:"power3.in",immediateRender:false}},{b - .32:.3f});')
                    els.append(f'<div id="rw{si}" class="clip ov" data-start="{b - .4:.3f}" data-duration=".900" data-track-index="7">'
                               f'<div id="rw{si}i" class="rew" style="opacity:0"><b>&#9664;&#9664;</b></div></div>')
                    js.append(f'tl.fromTo("#rw{si}i",{{opacity:0}},{{opacity:1,duration:.12,ease:"none",immediateRender:false}},{b - .4:.3f});')
                    js.append(f'tl.fromTo("#rw{si}i",{{opacity:1}},{{opacity:0,duration:.2,ease:"none",immediateRender:false}},{b + .25:.3f});')
                    sfx.append([b - .4, "rew", 0, -15])
                elif nxt in edit.get("whip", []):
                    js.append(f'tl.fromTo("#{cid}m",{{xPercent:0,skewX:0,filter:"blur(0px)"}},{{xPercent:-110,skewX:14,filter:"blur(14px)",duration:.22,ease:"power4.in",immediateRender:false}},{b - .22:.3f});')
                else:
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
    for n, (t, kind, _, gain) in enumerate(e for e in sfx if e[1] in ("boom", "braam")):
        vis = [c for c, t0, t1 in spans if t0 <= t < t1]
        if vis:
            m = f"#{vis[-1]}m"
            amp = 16 if kind == "boom" else 9
            seq = [(amp, -amp * .6), (-amp * .8, amp * .5), (amp * .5, amp * .4), (-amp * .3, -amp * .3), (amp * .15, amp * .1), (0, 0)]
            px, py = 0, 0
            for k_, (x_, y_) in enumerate(seq):
                js.append(f'tl.fromTo("{m}",{{x:{px},y:{py}}},{{x:{x_},y:{y_},duration:.045,ease:"none",immediateRender:false}},{t + k_ * .045:.3f});')
                px, py = x_, y_
        els.append(f'<div id="fl{n}" class="clip ov" data-start="{t:.3f}" data-duration=".600" data-track-index="9">'
                   f'<div id="fl{n}i" class="flash" style="opacity:0"></div></div>')
        js.append(f'tl.fromTo("#fl{n}i",{{opacity:.7}},{{opacity:0,duration:.5,ease:"power2.out",immediateRender:false}},{t:.3f});')
    els.append(f'<div id="endf" class="clip ov" data-start="{D - 1.1:.3f}" data-duration="1.100" data-track-index="10">'
               f'<div id="endfi" style="position:absolute;inset:0;background:#000;opacity:0"></div></div>')
    js.append(f'tl.fromTo("#endfi",{{opacity:0}},{{opacity:1,duration:.9,ease:"power1.in",immediateRender:false}},{D - 1.1:.3f});')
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
.lay{{position:absolute}}
.lay img{{position:absolute;left:0;top:0;width:100%;height:100%}}
.glow{{position:absolute;inset:0;mix-blend-mode:screen}}
.spot{{position:absolute;border-radius:22px;box-shadow:0 0 0 4000px #000a,0 0 0 5px #ffd35a,0 0 46px 10px #ffd35a99}}
.flash{{position:absolute;inset:0;background:radial-gradient(#fff,#ffe8c0 45%,#ff9a5000 90%);mix-blend-mode:screen}}
.rew{{position:absolute;inset:0;background:repeating-linear-gradient(0deg,#ffffff10 0 2px,#0000 2px 6px),#0003}}
.rew b{{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);color:#fff;font:900 220px/1 Montserrat,sans-serif;letter-spacing:-12px;text-shadow:0 0 30px #fff8,4px 0 #e23b2e,-4px 0 #3bb6e2}}
.vig{{position:absolute;inset:0;z-index:150;pointer-events:none;background:radial-gradient(ellipse at center,#0000 55%,#0008 100%)}}
.card{{background:linear-gradient(#262a33,#121418);color:#e8ebf0;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:26px}}
.card b{{font-size:120px;font-weight:900;color:#ffd35a}}
.card span{{font-size:48px}}
.ov{{position:absolute;inset:0;pointer-events:none;z-index:200}}
.tag{{position:absolute;left:40px;top:16px;padding:6px 16px;border-radius:6px;background:#0009;color:#ffd35a;
  font:800 20px Montserrat,sans-serif;letter-spacing:3px;border-left:5px solid #e23b2e}}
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
<div class="vig"></div>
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
