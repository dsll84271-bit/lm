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
            if pi + 1 < len(boxes):                          # slide away as the next one lands
                js.append(f'tl.fromTo("#{cid}m",{{xPercent:0}},{{xPercent:-30,opacity:0,duration:.45,ease:"power2.in",immediateRender:false}},{starts[pi + 1]:.3f});')
            elif si + 1 < len(tj["shots"]):                  # last panel of the page whips out left
                js.append(f'tl.fromTo("#{cid}m",{{xPercent:0}},{{xPercent:-120,duration:.3,ease:"power3.in",immediateRender:false}},{b - .3:.3f});')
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
</style></head><body>
<div id="root" data-composition-id="comic" data-width="1920" data-height="1080" data-duration="{D}">
{chr(10).join(els)}
<audio id="vo" class="clip" src="assets/vo.wav" data-start="0" data-duration="{D}" data-track-index="5"></audio>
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
