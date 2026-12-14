"""Turns an episode's script.md into one narration file with Kokoro text-to-speech.

It speaks the NARRATOR:, DEX: and MUM: lines, shot by shot, and writes
  voiceover/voiceover.wav   the whole soundtrack of voices
  voiceover/timings.json    when every shot and every line starts and ends
The animation is timed from timings.json, so changing a line and running this
again re-times the whole episode.

Run from the dayonehero folder:
  .venv/bin/python tools/voiceover.py episodes/day05
  .venv/bin/python tools/voiceover.py episodes/day05 --dry-run   only list the lines
"""

import argparse
import json
import re
from pathlib import Path

import numpy as np

RATE = 24_000  # Kokoro's sample rate

# Who speaks with which Kokoro voice. British voices, because the show says "Mum".
VOICES = {
    # Day 4's narrator matched Kokoro's "Heart" voice (af_heart) most closely,
    # at a little under normal speed. Characters are not voiced: their lines are on screen.
    "NARRATOR": {"voice": "af_heart", "speed": 1.0, "pitch": 1.0, "lang": "en-us"},
    "MUM": {"voice": "bf_isabella", "speed": 0.95, "pitch": 1.0, "lang": "en-gb"},
    "DEX": {"voice": "bm_lewis", "speed": 0.78, "pitch": 1.45, "lang": "en-gb"},
}

GAP_LINE = 0.4  # silence between one line and the next
SHOT_EDGE = 0.25  # silence at the start of a shot that has lines


def read_script(path: Path):
    shots = []
    current = None
    for raw in path.read_text(encoding="utf-8").splitlines():
        line = raw.strip()
        m = re.fullmatch(r"###\s+(\S+)", line)
        if m:
            current = {"id": m.group(1), "items": []}
            shots.append(current)
            continue
        if current is None or not line or line.startswith("*"):
            continue
        m = re.fullmatch(r"\[(hold|pause)\s+([\d.]+)\]", line)
        if m:
            current["items"].append({"kind": m.group(1), "seconds": float(m.group(2))})
            continue
        m = re.fullmatch(r"([A-Z][A-Z0-9]*):\s*(.+)", line)
        if m:
            current["items"].append({"kind": "line", "who": m.group(1), "text": m.group(2).strip()})
    return shots


def pitch_up(audio: np.ndarray, factor: float) -> np.ndarray:
    """Plays the audio faster by `factor`, which raises the pitch (a chipmunk voice)."""
    if factor == 1.0:
        return audio
    n = int(len(audio) / factor)
    return np.interp(np.linspace(0, len(audio) - 1, n), np.arange(len(audio)), audio).astype(np.float32)


def cap_pauses(audio, cap, thresh=0.012, hop=240):
    """Shorten any quiet stretch inside a line to `cap` seconds (keeps half at each edge)."""
    n = len(audio) // hop
    if n < 3:
        return audio
    rms = np.sqrt(np.mean(audio[: n * hop].reshape(n, hop) ** 2, axis=1))
    quiet = rms < thresh
    keep = int(cap * RATE / hop)
    out, last, i = [], 0, 0
    while i < n:
        if quiet[i]:
            j = i
            while j < n and quiet[j]:
                j += 1
            if j - i > keep and i > 0 and j < n:
                a, b = (i + keep // 2) * hop, (j - (keep - keep // 2)) * hop
                out.append(audio[last:a]); last = b
            i = j
        else:
            i += 1
    out.append(audio[last:])
    return np.concatenate(out)


def main():
    parser = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    parser.add_argument("episode", type=Path)
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args()

    shots = read_script(args.episode / "script.md")
    # Optional per-episode voice settings, e.g. {"NARRATOR": {"speed": 0.93}}
    over = args.episode / "voice.json"
    # "_say" maps a word to a respelling the voice pronounces better; the
    # timings keep the original text.
    # "_gap" / "_edge" override the silences between lines and at shot starts;
    # "_holds" scales every [hold]/[pause] (0.5 = half as long). Faster pacing.
    say = {}
    gap_line, shot_edge, hold_scale = GAP_LINE, SHOT_EDGE, 1.0
    max_pause = None  # "_maxpause": cap silences inside a line (seconds)
    if over.exists():
        for who, cfg in json.loads(over.read_text()).items():
            if who == "_say":
                say = cfg
                continue
            if who == "_gap":
                gap_line = float(cfg)
                continue
            if who == "_edge":
                shot_edge = float(cfg)
                continue
            if who == "_maxpause":
                max_pause = float(cfg)
                continue
            if who == "_holds":
                hold_scale = float(cfg)
                continue
            VOICES.setdefault(who, {"voice": "af_heart", "speed": 1.0, "pitch": 1.0, "lang": "en-us"}).update(cfg)
    if args.dry_run:
        for s in shots:
            print(f"### {s['id']}")
            for it in s["items"]:
                print("   ", it)
        return

    import soundfile as sf
    from kokoro_onnx import Kokoro

    models = Path(__file__).parent / "models"
    kokoro = Kokoro(str(models / "kokoro-v1.0.onnx"), str(models / "voices-v1.0.bin"))

    pieces = []
    t = 0.0

    def silence(seconds):
        nonlocal t
        pieces.append(np.zeros(int(seconds * RATE), dtype=np.float32))
        t += seconds

    out = []
    for s in shots:
        start = t
        lines = []
        spoken = [it for it in s["items"] if it["kind"] == "line"]
        if spoken:
            silence(shot_edge)
        first = True
        for it in s["items"]:
            if it["kind"] in ("hold", "pause"):
                silence(it["seconds"] * hold_scale)
                continue
            if not first:
                silence(gap_line)
            first = False
            v = VOICES[it["who"]]
            spoken_text = it["text"]
            for w, r in say.items():
                spoken_text = re.sub(rf"\b{re.escape(w)}\b", r, spoken_text)
            voice = v["voice"]
            if "+" in voice or ":" in voice:
                # Blend, e.g. "af_heart:0.6+af_bella:0.4" mixes two Kokoro voice styles.
                parts = [p.split(":") for p in voice.split("+")]
                voice = sum(kokoro.get_voice_style(p[0]) * float(p[1] if len(p) > 1 else 1)
                            for p in parts)
            audio, rate = kokoro.create(spoken_text, voice=voice, speed=v["speed"], lang=v["lang"])
            assert rate == RATE
            audio = pitch_up(np.asarray(audio, dtype=np.float32), v["pitch"])
            # Trim Kokoro's own leading and trailing quiet.
            loud = np.where(np.abs(audio) > 0.01)[0]
            if len(loud):
                audio = audio[max(0, loud[0] - 600): loud[-1] + 2400]
            if max_pause:
                audio = cap_pauses(audio, max_pause)
            a = t
            pieces.append(audio)
            t += len(audio) / RATE
            lines.append({"who": it["who"], "text": it["text"], "start": round(a, 3), "end": round(t, 3)})
            print(f"{s['id']:>10}  {it['who']:<8} {t - a:5.2f}s  {it['text']}")
        out.append({"id": s["id"], "start": round(start, 3), "end": round(t, 3), "lines": lines})

    audio = np.concatenate(pieces)
    peak = np.max(np.abs(audio))
    audio = audio / peak * 0.89
    vo = args.episode / "voiceover"
    vo.mkdir(exist_ok=True)
    sf.write(vo / "voiceover.wav", audio, RATE)
    (vo / "timings.json").write_text(json.dumps({"seconds": round(t, 3), "shots": out}, indent=1))
    print(f"total {t:.1f} s ({int(t // 60)}:{t % 60:04.1f})")


if __name__ == "__main__":
    main()
