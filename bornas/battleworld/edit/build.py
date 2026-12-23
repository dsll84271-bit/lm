"""Builds the Battleworld film (HyperFrames) from the narration + the user's AI clips.

  python3 bornas/battleworld/edit/build.py [chapter ...]     (default: every chapter whose voice is done)

Inputs
  vo/<chapter>/voiceover/{voiceover.wav,timings.json}   narration (stories/tools/bella_vo.py)
  clips/<shot>.mp4 or clips/<shot>.png                  the user's clips / stills, named by shot id (02-04.mp4)
  shots.py                                              the shot list (order, VIDEO/STILL, prompts)
Missing media becomes a labelled placeholder card, so the cut can be timed before the clips exist.

Cutting rules (from the reference video: a cut every ~2.4 s)
  - each chapter's shots share its narration time; cut points snap to the nearest line start
  - a slot longer than 4.4 s on a video clip is split in two: the full frame, then a 1.3x punch-in later in the clip
  - stills get a slow push-in, alternating direction
"""
import json, random, shutil, subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
BW = HERE.parent
sys.path.insert(0, str(BW))
import shots as SL  # noqa: E402

PROJ = HERE / "film"
CLIPS = BW / "clips"
GAP = 0.35      # silence between chapters
SPLIT = 4.4     # split a video slot longer than this
SHORT = {"{BABY}": "baby", "{TODDLER}": "toddler", "{KID}": "kid", "{MUM}": "mum", "{DAD}": "dad", "{DOOM}": "god-emperor",
         "{THOR}": "police knight", "{CITY}": "the city", "{SUN}": "fire-man sun", "{MOON}": "stone-head moon"}


def short(s):
    for k, v in SHORT.items():
        s = s.replace(k, v)
    return s.split(". ")[0][:110]


def dur(p):
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)], capture_output=True, text=True)
    return float(r.stdout.strip() or 0)


def plan(chapters):
    t0, slots, vo_parts = 0.0, [], []
    for ch in chapters:
        tj = json.load(open(BW / "vo" / ch / "voiceover" / "timings.json"))
        D = tj["seconds"]
        lines = [l["start"] for s in tj["shots"] for l in s["lines"]]
        shots = SL.SHOTS[ch]
        n = len(shots)
        cuts = [0.0]
        for i in range(1, n):
            ideal = D * i / n
            near = min(lines, key=lambda x: abs(x - ideal))
            c = near if abs(near - ideal) < 1.2 and near > cuts[-1] + 1.4 else ideal
            cuts.append(max(c, cuts[-1] + 1.4))
        cuts.append(D + GAP)
        for i, (sid, kind, img, mot) in enumerate(shots):
            a, b = t0 + cuts[i], t0 + cuts[i + 1]
            mp4, png = CLIPS / f"{sid}.mp4", CLIPS / f"{sid}.png"
            media = "video" if mp4.exists() else "still" if png.exists() else "card"
            src = mp4 if media == "video" else png if media == "still" else None
            if media == "video" and b - a > SPLIT:
                m = (a + b) / 2
                slots += [dict(id=sid, part="a", start=a, end=m, media=media, src=src, mstart=0.2, punch=1.0, text=short(img)),
                          dict(id=sid, part="b", start=m, end=b, media=media, src=src, mstart=0.2 + (m - a), punch=1.3, text=short(img))]
            else:
                slots.append(dict(id=sid, part="", start=a, end=b, media=media, src=src, mstart=0.2, punch=1.0, text=short(img)))
        vo_parts.append((BW / "vo" / ch / "voiceover" / "voiceover.wav", t0))
        t0 += D + GAP
    return slots, vo_parts, t0


def main():
    chapters = sys.argv[1:] or [c for c in SL.SHOTS if (BW / "vo" / c / "voiceover" / "timings.json").exists()]
    slots, vo_parts, D = plan(chapters)
    (PROJ / "assets" / "media").mkdir(parents=True, exist_ok=True)
    for f in ("hyperframes.json", "package.json"):
        if not (PROJ / f).exists():
            shutil.copy(BW.parent / "pixar_test" / "shot" / f, PROJ / f)
    shutil.copy(BW.parent / "pixar_test" / "shot" / "assets" / "gsap.min.js", PROJ / "assets" / "gsap.min.js")
    # one narration track
    inputs, filt = [], []
    for i, (wav, t) in enumerate(vo_parts):
        inputs += ["-i", str(wav)]
        filt.append(f"[{i}]adelay={int(t * 1000)}:all=1[a{i}]")
    filt.append("".join(f"[a{i}]" for i in range(len(vo_parts))) + f"amix=inputs={len(vo_parts)}:normalize=0[o]")
    subprocess.run(["ffmpeg", "-v", "error", "-y", *inputs, "-filter_complex", ";".join(filt), "-map", "[o]", "-ar", "48000",
                    str(PROJ / "assets" / "vo.wav")], check=True)

    els, js = [], []
    rnd = random.Random(5)
    for k, s in enumerate(slots):
        cid = f"s{k:03d}"
        st, du = round(s["start"], 3), round(s["end"] - s["start"], 3)
        if s["media"] == "video":
            name = f"{s['id']}.mp4"
            shutil.copy(s["src"], PROJ / "assets" / "media" / name)
            inner = (f'<div id="{cid}w" class="fill" style="transform:scale({s["punch"]});transform-origin:{rnd.choice(["45% 40%", "55% 40%", "50% 35%"])}">'
                     f'<video id="{cid}v" class="clip fill" src="assets/media/{name}" muted playsinline data-start="{st}" data-duration="{du}" '
                     f'data-media-start="{s["mstart"]:.2f}" data-track-index="1"></video></div>')
            els.append(f'<div id="{cid}" class="shot">{inner}</div>')
        elif s["media"] == "still":
            name = f"{s['id']}.png"
            shutil.copy(s["src"], PROJ / "assets" / "media" / name)
            els.append(f'<div id="{cid}" class="clip shot" data-start="{st}" data-duration="{du}" data-track-index="0">'
                       f'<img id="{cid}i" class="fill" src="assets/media/{name}" alt=""/></div>')
            a, b = (1.0, 1.12) if k % 2 else (1.12, 1.0)
            js.append(f'tl.fromTo("#{cid}i",{{scale:{a}}},{{scale:{b},duration:{du},ease:"none",immediateRender:false}},{st});')
        else:
            els.append(f'<div id="{cid}" class="clip shot card" data-start="{st}" data-duration="{du}" data-track-index="0">'
                       f'<b>{s["id"]}{s["part"]}</b><span>{s["text"]}</span></div>')
    html = f"""<!doctype html>
<html lang="en"><head><meta charset="UTF-8"/><meta name="viewport" content="width=1920, height=1080"/>
<script src="assets/gsap.min.js"></script>
<style>
*{{margin:0;padding:0;box-sizing:border-box}}
html,body{{width:1920px;height:1080px;overflow:hidden;background:#000}}
#root{{position:relative;width:1920px;height:1080px;overflow:hidden;background:#000;font-family:Nunito,sans-serif}}
.shot{{position:absolute;inset:0;overflow:hidden}}
.fill{{position:absolute;inset:0;width:1920px;height:1080px;object-fit:cover}}
.card{{background:linear-gradient(#2b2f3a,#15171d);color:#dfe3ea;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:30px;padding:0 160px;text-align:center}}
.card b{{font-size:140px;font-weight:900;color:#ffd35a}}
.card span{{font-size:46px;line-height:1.25}}
</style></head><body>
<div id="root" data-composition-id="battleworld" data-width="1920" data-height="1080" data-duration="{D:.3f}">
{chr(10).join(els)}
<audio id="vo" class="clip" src="assets/vo.wav" data-start="0" data-duration="{D:.3f}" data-track-index="5"></audio>
</div>
<script>
const tl = gsap.timeline({{paused:true}});
{chr(10).join(js)}
window.__timelines = window.__timelines || {{}};
window.__timelines["battleworld"] = tl;
</script></body></html>"""
    (PROJ / "index.html").write_text(html)
    have = sum(1 for s in slots if s["media"] != "card")
    print(f"{len(chapters)} chapters, {D:.1f} s, {len(slots)} cuts ({have} with media, {len(slots) - have} placeholder cards)")


if __name__ == "__main__":
    main()
