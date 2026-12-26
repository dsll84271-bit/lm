"""bella's chosen voice (E_natural) for whole story segments: Qwen3-TTS, free, runs on CPU.

  whatif/.venv-qwen/bin/python stories/tools/bella_vo.py EP/01_name EP/02_name ...

Same method as whatif/tools/bella_voices3.py, the sample the user picked:
- each NARRATOR line is one phrase (1-3 sentences), spoken in one go so the tone flows
- the pause after a line is written at its end as {0.7}; otherwise a default by line shape.
  Every pause is multiplied by a random 0.85-1.2 so the rhythm never sounds mechanical.
- a phrase is re-taken when its pitch drifts from the voice's usual pitch or its pace is off,
  keeping the take closest to the reference
- then stories/tools/humanize.sh (room tone, mic warmth, loudness)
Do NOT run stories/tools/repause.py on this voice: the user rejected automatic pauses.

Writes SEG/voiceover/voiceover.wav and timings.json in the format assemble.py and asrcheck.py read.
Phrases are cached in SEG/voiceover/phrases/ by text, so a fixed line only re-renders that line.
voice.json "_say" maps written words to how they should be spoken (captions keep the written form).
"""
import hashlib, json, random, re, subprocess, sys, time
from pathlib import Path
import numpy as np, soundfile as sf, torch
from qwen_tts import Qwen3TTSModel

torch.set_num_threads(4)
ROOT = Path(__file__).resolve().parents[2]
REF = ROOT / "docs/voice/bella/E_calm_ref.wav"
REF_TEXT = ("Okay, so I have to tell you about this, because honestly? I still can't believe it. "
            "Like, who does that? No, seriously. Get comfy, because this one is wild.")
EDGE = 0.4  # silence at the start and end of each segment


def stretch(a, sr, factor):
    """Make a phrase longer by 1/factor (factor < 1 slows it), pitch kept, with ffmpeg's rubberband."""
    p = subprocess.run(["ffmpeg", "-loglevel", "error", "-f", "f32le", "-ar", str(sr), "-ac", "1", "-i", "pipe:0",
                        "-af", f"rubberband=tempo={factor:.4f}:pitchq=quality", "-f", "f32le", "pipe:1"],
                       input=a.astype(np.float32).tobytes(), capture_output=True, check=True)
    return np.frombuffer(p.stdout, np.float32).copy()


def med_pitch(a, sr):
    n = int(sr * 0.04); out = []
    for i in range(0, len(a) - n, n):
        x = a[i:i + n] - a[i:i + n].mean()
        if np.sqrt(np.mean(x ** 2)) < 0.02: continue
        r = np.correlate(x, x, 'full')[n - 1:]; lo, hi = int(sr / 400), int(sr / 70); k = lo + np.argmax(r[lo:hi])
        if r[k] > 0.4 * r[0]: out.append(sr / k)
    return float(np.median(out)) if out else 0.0


def parse(seg):
    shots, cur = [], None
    for raw in (seg / "script.md").read_text().splitlines():
        if raw.startswith("### "):
            cur = {"id": raw[4:].strip(), "lines": []}; shots.append(cur)
        elif raw.startswith("NARRATOR:"):
            text = raw.split(":", 1)[1].strip()
            m = re.search(r"\s*\{([\d.]+)\}\s*$", text)
            pause = float(m.group(1)) if m else None
            text = text[:m.start()].strip() if m else text
            if pause is None:
                nw = len(text.split())
                pause = 0.75 if nw <= 5 else 0.55 if text.endswith("?") else 0.38
            cur["lines"].append({"text": text, "pause": pause})
    for s in shots:  # a little more air between beats
        if s["lines"]: s["lines"][-1]["pause"] = max(s["lines"][-1]["pause"], 0.6)
    return shots


def spoken(text, say):
    for k, v in say.items():
        text = re.sub(rf"(?<![\w-]){re.escape(k)}(?![\w-])", v, text)
    return text


def main():
    segs = [Path(p).resolve() for p in sys.argv[1:]]
    base = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-Base", device_map="cpu", dtype=torch.float32)
    voices = {}

    def voice(ref, ref_text):  # each reference voice is prepared once
        if ref not in voices:
            ra, rsr = sf.read(ref, dtype="float32")
            voices[ref] = (base.create_voice_clone_prompt(ref_audio=str(ref), ref_text=ref_text), med_pitch(ra, rsr))
        return voices[ref]
    t0 = time.time()

    state = {}

    def take(text, seed):
        torch.manual_seed(seed)
        wavs, sr = base.generate_voice_clone(text=text, language="English", voice_clone_prompt=state['prompt'])
        a = np.asarray(wavs[0], np.float32)
        loud = np.where(np.abs(a) > 0.01)[0]
        if len(loud): a = a[max(0, loud[0] - 500): loud[-1] + 1500]
        wps = len(text.split()) / max(len(a) / sr, 0.1)
        off = abs(med_pitch(a, sr) - state['target'])
        lo, hi = state['pace']
        pace = max(0.0, lo - wps, wps - hi)  # bella's window is 1.9-3.9 words a second (her pace is about 2.8)
        return off + 60 * pace, a, sr, off, wps

    for seg in segs:
        cfg = json.loads((seg / "voice.json").read_text()) if (seg / "voice.json").exists() else {}
        say = cfg.get("_say", {})
        # bella by default; another channel's narrator via "_ref" (a WAV under the repo) and "_ref_text"
        ref = ROOT / cfg["_ref"] if cfg.get("_ref") else REF
        state['prompt'], state['target'] = voice(ref, cfg.get("_ref_text", REF_TEXT))
        state['pace'] = tuple(cfg.get("_pace", (1.9, 3.9)))
        max_wps = cfg.get("_max_wps")  # a line still faster than this is slowed (pitch kept) when assembled
        shots = parse(seg)
        vo = seg / "voiceover"; cache = vo / "phrases"; cache.mkdir(parents=True, exist_ok=True)
        rng = random.Random(seg.name)
        sr = 24000; parts = [np.zeros(int(sr * EDGE), np.float32)]; t = EDGE; out_shots = []
        n = sum(len(s["lines"]) for s in shots); k = 0
        for s in shots:
            lines = []; s0 = t
            for ln in s["lines"]:
                text = spoken(ln["text"], say)
                h = hashlib.sha1(text.encode()).hexdigest()[:12]
                f = cache / f"{h}.wav"
                if f.exists():
                    a, sr = sf.read(f, dtype="float32"); note = "cached"
                else:
                    seed = int(h[:6], 16)
                    best = take(text, seed)
                    tries = 1
                    while (best[3] > 20 or best[0] > best[3]) and tries < cfg.get("_takes", 2):
                        nxt = take(text, seed + tries); tries += 1
                        if nxt[0] < best[0]: best = nxt
                    _, a, sr, off, wps = best
                    sf.write(f, a, sr); note = f"{tries} take(s), pitch off {off:.0f} Hz, {wps:.1f} w/s"
                wps = len(text.split()) / (len(a) / sr)
                if max_wps and wps > max_wps:
                    a = stretch(a, sr, max_wps / wps); note += f", slowed {wps:.1f}->{max_wps} w/s"
                k += 1
                print(f"{seg.name} {k}/{n} {time.time() - t0:.0f}s {note}", flush=True)
                lines.append({"who": "NARRATOR", "text": ln["text"], "start": round(t, 3), "end": round(t + len(a) / sr, 3)})
                parts.append(a); t += len(a) / sr
                gap = ln["pause"] * rng.uniform(0.85, 1.2)
                parts.append(np.zeros(int(sr * gap), np.float32)); t += gap
            out_shots.append({"id": s["id"], "start": round(s0, 3), "end": round(t, 3), "lines": lines})
        # replace the last pause with the closing edge
        parts[-1] = np.zeros(int(sr * EDGE), np.float32)
        dry = vo / "voiceover_dry.wav"
        sf.write(dry, np.concatenate(parts), sr)
        subprocess.run(["sh", str(ROOT / "stories/tools/humanize.sh"), str(dry), str(vo / "voiceover.wav")], check=True)
        total = sf.info(vo / "voiceover.wav").duration
        (vo / "timings.json").write_text(json.dumps({"seconds": round(total, 3), "voice": "bella E_natural (Qwen3-TTS)",
                                                    "shots": out_shots}, indent=1))
        print(f"== {seg.name} done: {total:.1f}s", flush=True)


if __name__ == "__main__":
    main()
