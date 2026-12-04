"""Builds the score for Hypothetical You episode 15 from public-domain recordings.

All recordings are from the Musopen Collection on archive.org
(https://archive.org/details/MusopenCollectionAsFlac), released under the
Public Domain Mark 1.0. Download the mp3s into one folder first, then:

    .venv/bin/python tools/ep15_music.py <folder with the mp3s>

Writes public/ep15/music.mp3: every piece placed under the shot it scores,
levelled to the same loudness, crossfaded, and ducked under the narration.
"""
import json
import subprocess
import sys
from pathlib import Path

import numpy as np

SR = 48000
ROOT = Path(__file__).resolve().parent.parent
EP = ROOT / "episodes/ep15"

PIECES = {
    "hebrides": "FelixMendelssohn-HebridesOvertureFingalsCave.mp3",
    "king": "EdvardGrieg-PeerGyntSuiteNo.1Op.46-04-InTheHallOfTheMountainKing.mp3",
    "anitra": "EdvardGrieg-PeerGyntSuiteNo.1Op.46-03-AnitrasDream.mp3",
    "coriolan": "LudwigVanBeethoven-CoriolanOverture.mp3",
    "morning": "EdvardGrieg-PeerGyntSuiteNo.1Op.46-01-Morning.mp3",
    "ase": "EdvardGrieg-PeerGyntSuiteNo.1Op.46-02-AasesDeath.mp3",
    "figaro": "WolfgangAmadeusMozart-MarriageOfFigaro.mp3",
}

# (first shot, piece, where in the piece to start, seconds; level in dB)
CUES = [
    ("cold", "coriolan", 0, 0),  # the dust, the car going past
    ("stakes", "anitra", 0, -2),  # 1904, 32 runners
    ("roadmap", "king", 0, -1),  # the dog, the nap, the winner
    ("fair", "morning", 0, -2),  # the World's Fair
    ("marathon", "figaro", 0, -3),  # the course
    ("cuba", "figaro", 60, -3),  # the mailman, the dice
    ("africa", "hebrides", 0, -2),  # the first Black Olympians
    ("start", "coriolan", 40, 0),  # the gun, the laps
    ("dust", "hebrides", 120, -1),  # dust, heat, water
    ("why", "ase", 0, -2),  # purposeful dehydration
    ("car", "king", 40, 0),  # the car, the choice
    ("garcia", "ase", 60, -2),  # the dust takes a runner
    ("dog", "king", 0, -1),  # the dog
    ("peaches", "figaro", 100, -3),  # peaches, orchard, nap, fourth
    ("well", "morning", 30, -2),  # the well
    ("leader", "coriolan", 120, 0),  # the leader, the poison
    ("breakdown", "figaro", 150, -3),  # the car breaks down, the finish
    ("caught", "king", 90, 0),  # caught
    ("winner", "ase", 0, -2),  # the real winner, the doctors
    ("you", "morning", 0, 0),  # your finish
    ("after", "anitra", 120, -3),  # then and now
    ("real", "ase", 0, -2),  # the real people
    ("outro", "morning", 0, 0),  # the question
]
FADE = 1.2  # crossfade between cues
TARGET_RMS_DB = -27.0  # each cue's level before ducking (dBFS RMS)
DUCK_DB = -7.0  # extra cut while the narrator speaks


def decode(path: Path, start: float, dur: float) -> np.ndarray:
    raw = subprocess.run(
        ["ffmpeg", "-loglevel", "error", "-ss", f"{start}", "-t", f"{dur}", "-i", str(path), "-ac", "2", "-ar", str(SR), "-f", "f32le", "-"],
        capture_output=True,
        check=True,
    ).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).copy()


def main() -> None:
    src = Path(sys.argv[1])
    t = json.loads((EP / "voiceover/timings.json").read_text())
    starts = {s["id"]: s["start"] for s in t["shots"]}
    total = t["seconds"]
    n = int(total * SR) + SR
    out = np.zeros((n, 2), np.float32)
    for i, (shot, piece, off, db) in enumerate(CUES):
        a = starts[shot]
        b = starts[CUES[i + 1][0]] if i + 1 < len(CUES) else total
        a0 = max(0.0, a - FADE / 2)
        dur = (b + FADE / 2) - a0
        clip = decode(src / PIECES[piece], off, dur)
        # Level: quiet passages stay quieter than loud ones, but every cue sits around the target.
        rms = np.sqrt(np.mean(clip**2)) + 1e-9
        clip *= 10 ** ((TARGET_RMS_DB + db - 20 * np.log10(rms)) / 20)
        # Soft limiter so orchestral peaks never jump out over the voice.
        clip = np.tanh(clip * 2.0) / 2.0
        k = int(FADE * SR)
        ramp = np.linspace(0, 1, k, dtype=np.float32)[:, None]
        if i > 0:
            clip[:k] *= ramp
        clip[-k:] *= ramp[::-1]
        s = int(a0 * SR)
        e = min(n, s + len(clip))
        out[s:e] += clip[: e - s]
    # Fade in at the very start and out at the very end.
    out[: int(0.4 * SR)] *= np.linspace(0, 1, int(0.4 * SR), dtype=np.float32)[:, None]
    end = int(total * SR)
    out[end - 2 * SR : end] *= np.linspace(1, 0, 2 * SR, dtype=np.float32)[:, None]
    out[end:] = 0

    # Duck under the narration: smooth envelope of the voice (fast attack, slow release).
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", str(EP / "voiceover/voiceover.wav"), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    v = np.frombuffer(raw, np.float32)
    hop = SR // 100
    frames = len(v) // hop
    level = np.array([np.sqrt(np.mean(v[i * hop : (i + 1) * hop] ** 2)) for i in range(frames)])
    speaking = (20 * np.log10(level + 1e-9) > -40).astype(np.float32)
    g = np.zeros_like(speaking)
    cur = 0.0
    for i, sp in enumerate(speaking):
        cur += (sp - cur) * (0.35 if sp > cur else 0.04)  # ~30 ms attack, ~250 ms release
        g[i] = cur
    gain = 10 ** (DUCK_DB * g / 20)
    gain = np.repeat(gain, hop)
    gain = np.pad(gain, (0, max(0, n - len(gain))), constant_values=1.0)[:n]
    out *= gain[:, None]

    dest = ROOT / "public/ep15"
    dest.mkdir(parents=True, exist_ok=True)
    pcm = (np.clip(out[:end], -1, 1) * 32767).astype(np.int16)
    subprocess.run(
        ["ffmpeg", "-loglevel", "error", "-y", "-f", "s16le", "-ar", str(SR), "-ac", "2", "-i", "-", "-c:a", "libmp3lame", "-b:a", "192k", str(dest / "music.mp3")],
        input=pcm.tobytes(),
        check=True,
    )
    print("wrote", dest / "music.mp3", f"{end / SR:.1f} s")


if __name__ == "__main__":
    main()
