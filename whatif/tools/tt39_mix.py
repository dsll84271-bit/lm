"""Music + sound effects for the vertical format test (episodes/tt39).

Public-domain Musopen recordings (see tools/ep18_music.py) plus the project's
own sound effects, placed on words of the narration, ducked under the voice.
    .venv/bin/python tools/tt39_mix.py <folder with the mp3s> <out.mp3>
"""
import json
import re
import subprocess
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
from ep18_music import PIECES, decode, SR  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
EP = ROOT / "episodes/tt39"
SFX = ROOT / "public/sfx"

# (first shot, piece, offset s, dB)
CUES = [
    ("title", "ase", 0, -2),
    ("chase", "king", 95, 0),
    ("clocks", "ase", 150, -5),
    ("victor", "morning", 0, -1),
]
FADE = 1.5
TARGET = -32.0
DUCK = -8.0

# (shot, phrase or None for shot start, frame offset, sound, dB)
FX = [
    ("title", "without light", 6, "vanish", -6),
    ("title", "torn", 0, "crunch", -8),
    ("title", "creatures", 6, "boom", -6),
    ("cavern", "the only daylight", 0, "whoosh", -6),
    ("horn", None, 0, "chime", -12),
    ("gong", None, 8, "boom", -2),
    ("careers", None, 0, "run", -10),
    ("careers", "so six", 0, "whoosh", -8),
    ("eight", "burn down", 0, "vanish", -6),
    ("eight", "something white", 0, "squeak", -10),
    ("eight", "rips", 0, "crunch", -2),
    ("pale", None, 0, "steps", -12),
    ("clock", "one minute", 0, "timestart", -6),
    ("bet", None, 14, "coins", -8),
    ("miner", "catches", 0, "swish", -6),
    ("hunt", "and refill", 8, "splash", -14),
    ("four", "when her flame", 10, "vanish", -4),
    ("four", "hours", 0, "timestart", -6),
    ("blame", None, 12, "pop", -10),
    ("roof", None, 6, "boom", -4),
    ("split", None, 10, "splash", -14),
    ("chase", None, 8, "swish", -2),
    ("chase", "and she runs", 0, "run", -6),
    ("hisout", "early", -16, "vanish", -4),
    ("hisout", "early", 0, "timestart", -6),
    ("hisout", "exactly", 0, "crunch", -8),
    ("shutter", "before she closes", 8, "shutter", -2),
    ("clocks", None, 0, "heart", -6),
    ("wall", None, 0, "heart", -6),
    ("wall", "reach him", 0, "crunch", -2),
    ("wall", "she opens", 0, "shutter", -2),
    ("victor", "39th", 0, "appear", -6),
    ("victor", "sable", 0, "chime", -6),
    ("reveal", "and four", 4, "vanish", -10),
    ("siblings", None, 0, "applause", -10),
]
TICKS = [("clock", "one minute", 0, 4.0), ("clocks", None, 0, 4.2), ("wall", None, 0, 3.0)]

norm = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())


def load(path, dur=None):
    args = ["ffmpeg", "-loglevel", "error", "-i", str(path)] + (["-t", str(dur)] if dur else []) + ["-ac", "2", "-ar", str(SR), "-f", "f32le", "-"]
    return np.frombuffer(subprocess.run(args, capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).copy()


def main():
    src, dest = Path(sys.argv[1]), Path(sys.argv[2])
    t = json.loads((EP / "voiceover/timings.json").read_text())
    W = json.loads((EP / "voiceover/words.json").read_text())
    shots = t["shots"]
    starts = {s["id"]: s["start"] for s in shots}
    ends = {s["id"]: (shots[i + 1]["start"] if i + 1 < len(shots) else t["seconds"]) for i, s in enumerate(shots)}
    total = t["seconds"]
    n = int(total * SR) + SR

    def at(shot, phrase, fo):
        a = starts[shot]
        if phrase:
            want = [norm(x) for x in phrase.split()]
            ws = [w for w in W if a - 0.05 <= w[0] < ends[shot]]
            for i in range(len(ws) - len(want) + 1):
                if all(norm(ws[i + k][2]) == want[k] for k in range(len(want))):
                    a = ws[i][0]
                    break
            else:
                raise SystemExit(f"no '{phrase}' in {shot}")
        return a + fo / 30

    out = np.zeros((n, 2), np.float32)
    for i, (shot, piece, off, db) in enumerate(CUES):
        a = starts[shot]
        b = starts[CUES[i + 1][0]] if i + 1 < len(CUES) else total
        a0 = max(0.0, a - FADE / 2)
        clip = decode(src / PIECES[piece], off, (b + FADE / 2) - a0)
        rms = np.sqrt(np.mean(clip**2)) + 1e-9
        clip *= 10 ** ((TARGET + db - 20 * np.log10(rms)) / 20)
        clip = np.tanh(clip * 2.0) / 2.0
        k = int(FADE * SR)
        r = np.linspace(0, 1, k, dtype=np.float32)[:, None]
        if i > 0:
            clip[:k] *= r
        clip[-k:] *= r[::-1]
        s = int(a0 * SR)
        e = min(n, s + len(clip))
        out[s:e] += clip[: e - s]

    # duck the music under the voice
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", str(EP / "voiceover/voiceover.wav"), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    v = np.frombuffer(raw, np.float32)
    hop = SR // 100
    lv = np.array([np.sqrt(np.mean(v[i * hop : (i + 1) * hop] ** 2)) for i in range(len(v) // hop)])
    sp = (20 * np.log10(lv + 1e-9) > -40).astype(np.float32)
    g = np.zeros_like(sp)
    cur = 0.0
    for i, x in enumerate(sp):
        cur += (x - cur) * (0.35 if x > cur else 0.04)
        g[i] = cur
    gain = np.pad(np.repeat(10 ** (DUCK * g / 20), hop), (0, n), constant_values=1.0)[:n]
    out *= gain[:, None]

    def place(name, when, db, maxdur=None):
        c = load(SFX / f"{name}.wav", maxdur)
        pk = np.abs(c).max() + 1e-9
        c *= 10 ** ((db - 6) / 20) / pk
        s = int(max(0, when) * SR)
        e = min(n, s + len(c))
        out[s:e] += c[: e - s]

    for shot, phrase, fo, name, db in FX:
        place(name, at(shot, phrase, fo), db, 4.0)
    for shot, phrase, fo, secs in TICKS:
        a = at(shot, phrase, fo)
        for k in range(int(secs)):
            place("tick", a + k, -16, 0.4)

    end = int(total * SR)
    out[: int(0.3 * SR)] *= np.linspace(0, 1, int(0.3 * SR), dtype=np.float32)[:, None]
    out[end - 2 * SR : end] *= np.linspace(1, 0, 2 * SR, dtype=np.float32)[:, None]
    pcm = (np.clip(out[:end], -1, 1) * 32767).astype(np.int16)
    dest.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "s16le", "-ar", str(SR), "-ac", "2", "-i", "-", "-c:a", "libmp3lame", "-b:a", "192k", str(dest)], input=pcm.tobytes(), check=True)
    print("wrote", dest, f"{end / SR:.1f} s")


if __name__ == "__main__":
    main()
