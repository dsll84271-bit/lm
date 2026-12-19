"""Builds the deliverables for one story episode from its segment folders.

  python assemble.py /home/user/lm/stories/ep01 BED.wav

Each segment folder (00_open, 01_lotto, ...) holds voiceover/voiceover.wav and timings.json.
Writes to EP/deliver/:
  episode_narration.mp3     every segment in order, 1.6 s apart (voice only)
  episode_with_music.mp3    the same with the original bed, gently ducked under the voice
  stories/NN_name.mp3       each segment on its own (voice only)
  episode.srt               captions for the full episode
  stories/NN_name.srt       captions for each segment
  script_with_timestamps.md the full script with the time each line starts
  chapters.txt              YouTube chapters
"""
import json, os, re, subprocess, sys
from pathlib import Path
import numpy as np
import soundfile as sf

EP, BED = Path(sys.argv[1]), Path(sys.argv[2])
OUT = EP / "deliver"; (OUT / "stories").mkdir(parents=True, exist_ok=True)
GAP = float(os.environ.get("GAP", "1.6"))  # silence between segments; ep03 uses 0.9
TITLES = {}
for seg in sorted(p for p in EP.iterdir() if re.match(r"\d\d_", p.name)):
    first = (seg / "script.md").read_text().splitlines()[0]
    TITLES[seg.name] = re.sub(r"^#\s*", "", first)


def ts(t, srt=True):
    h, r = divmod(max(t, 0), 3600); m, s = divmod(r, 60)
    if srt:
        return f"{int(h):02}:{int(m):02}:{int(s):02},{int(round((s - int(s)) * 1000)) % 1000:03}"
    return f"{int(h)}:{int(m):02}:{int(s):02}" if h else f"{int(m)}:{int(s):02}"


def chunks(text, limit=84):
    """Split a line into caption-sized pieces at sentence, then comma, then word boundaries."""
    parts = re.findall(r"[^.?!]+[.?!]*\s*", text)
    out = []
    for p in parts:
        p = p.strip()
        while len(p) > limit:
            cut = p.rfind(", ", 0, limit)
            cut = cut + 1 if cut > limit * 0.4 else p.rfind(" ", 0, limit)
            out.append(p[:cut].strip()); p = p[cut:].strip()
        if p:
            out.append(p)
    merged = []
    for p in out:  # glue very short pieces to the previous one
        if merged and len(merged[-1]) + len(p) + 1 <= limit and (len(p) < 18 or len(merged[-1]) < 18):
            merged[-1] += " " + p
        else:
            merged.append(p)
    return merged


def wrap2(s, w=42):
    if len(s) <= w:
        return s
    mid = len(s) // 2
    left, right = s.rfind(" ", 0, mid + 1), s.find(" ", mid)
    cut = left if right < 0 or (left >= 0 and mid - left <= right - mid) else right
    return s[:cut] + "\n" + s[cut + 1:]


def cues_for(lines, offset):
    cues = []
    for ln in lines:
        pieces = chunks(ln["text"])
        total = sum(len(p) for p in pieces)
        t = ln["start"]; dur = ln["end"] - ln["start"]
        for p in pieces:
            d = dur * len(p) / total
            cues.append((offset + t, offset + t + d, wrap2(p)))
            t += d
    return cues


def write_srt(path, cues):
    path.write_text("".join(f"{i}\n{ts(a)} --> {ts(b)}\n{txt}\n\n" for i, (a, b, txt) in enumerate(cues, 1)))


def mp3(wav, path, extra=()):
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(wav), *extra, "-codec:a", "libmp3lame", "-b:a", "160k", str(path)], check=True)


segs = sorted(p for p in EP.iterdir() if re.match(r"\d\d_", p.name))
audio, all_cues, script_md, chapters = [], [], ["# Episode script with timestamps\n"], []
t = 0.0
SR = None
for i, seg in enumerate(segs):
    x, sr = sf.read(seg / "voiceover/voiceover.wav", dtype="float32")
    SR = SR or sr; assert sr == SR
    tm = json.loads((seg / "voiceover/timings.json").read_text())
    lines = [ln for s in tm["shots"] for ln in s["lines"]]
    # per-story files
    write_srt(OUT / "stories" / f"{seg.name}.srt", cues_for(lines, 0.0))
    mp3(seg / "voiceover/voiceover.wav", OUT / "stories" / f"{seg.name}.mp3", ["-af", "loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", "44100"])
    # episode
    chapters.append(f"{ts(t, False)} {TITLES[seg.name].split(':', 1)[-1].strip()}")
    script_md.append(f"\n## [{ts(t, False)}] {TITLES[seg.name]}\n")
    for s in tm["shots"]:
        for ln in s["lines"]:
            script_md.append(f"- `{ts(t + ln['start'], False)}` {ln['text']}")
    all_cues += cues_for(lines, t)
    audio.append(x); t += len(x) / SR
    if i < len(segs) - 1:
        audio.append(np.zeros(int(GAP * SR), np.float32)); t += GAP

full = np.concatenate(audio)
tmp = OUT / "_narration.wav"
sf.write(tmp, full, SR, subtype="PCM_16")
mp3(tmp, OUT / "episode_narration.mp3", ["-af", "loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", "44100"])
# music version: bed looped, about 17 dB under the voice, ducked a little more while she speaks
total = len(full) / SR
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(tmp), "-stream_loop", "-1", "-i", str(BED), "-filter_complex",
    f"[0:a]aresample=48000,loudnorm=I=-16:TP=-1.5:LRA=11,aformat=channel_layouts=stereo,asplit=2[v][sc];"
    f"[1:a]aresample=48000,atrim=0:{total + 4:.2f},volume=-10dB,afade=t=in:d=3,afade=t=out:st={total + 1:.2f}:d=3[b];"
    f"[b][sc]sidechaincompress=threshold=0.03:ratio=3:attack=80:release=900[bd];"
    f"[v][bd]amix=inputs=2:normalize=0:duration=longest,alimiter=limit=0.89",
    "-codec:a", "libmp3lame", "-b:a", "192k", str(OUT / "episode_with_music.mp3")], check=True)
tmp.unlink()
write_srt(OUT / "episode.srt", all_cues)
(OUT / "script_with_timestamps.md").write_text("\n".join(script_md) + "\n")
(OUT / "chapters.txt").write_text("\n".join(chapters) + "\n")
print(f"episode {ts(total, False)}  cues {len(all_cues)}")
print("\n".join(chapters))
