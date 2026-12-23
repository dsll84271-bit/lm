"""Narration with VoxCPM2 (Apache-2.0) in the episode's voice, CPU. Same inputs/outputs as stories/tools/bella_vo.py.

  whatif/.venv-voxcpm/bin/python comics/tools/vox_vo.py comics/<episode>
voice.json: {"_ref": wav, "_ref_text": its transcript, "_say": {"word": "spoken as"}}
Each NARRATOR line is generated whole (natural phrasing), continuing from the reference clip so the voice never
drifts; the {pause} at the end of a line sets the gap after it. Writes voiceover/voiceover.wav + timings.json.
Lines already made are cached in voiceover/lines/, so a rerun only redoes changed lines.
"""
import hashlib, json, re, subprocess, sys, time
from pathlib import Path
import numpy as np, soundfile as sf, torch
torch.set_num_threads(4)
from voxcpm import VoxCPM

ROOT = Path(__file__).resolve().parents[2]
ep = Path(sys.argv[1]).resolve()
cfg = json.loads((ep / "voice.json").read_text())
ref = str(ROOT / cfg["_ref"]) if not Path(cfg["_ref"]).is_absolute() else cfg["_ref"]
say = cfg.get("_say", {})
shots, cur = [], None
for raw in (ep / "script.md").read_text().splitlines():
    if raw.startswith("### "):
        cur = {"id": raw[4:].strip(), "lines": []}; shots.append(cur)
    elif raw.startswith("NARRATOR:") and cur:
        body = raw.split(":", 1)[1].strip()
        m = re.search(r"\{([\d.]+)\}\s*$", body)
        gap = float(m.group(1)) if m else .35
        text = re.sub(r"\s*\{[\d.]+\}\s*", " ", body).strip()
        cur["lines"].append({"text": text, "gap": gap})
out = ep / "voiceover"; (out / "lines").mkdir(parents=True, exist_ok=True)
model = None
SR = 48000
t0 = time.time()
audio, timings, pos = [], {"shots": []}, 0.0
lead = np.zeros(int(.4 * SR), np.float32); audio.append(lead); pos += .4
n_all = sum(len(s["lines"]) for s in shots); k = 0
for s in shots:
    sh = {"id": s["id"], "start": pos, "lines": []}
    for ln in s["lines"]:
        k += 1
        spoken = ln["text"]
        for a, b in say.items():
            spoken = re.sub(rf"\b{re.escape(a)}\b", b, spoken)
        key = hashlib.md5((spoken + cfg["_ref"] + cfg.get("_ref_text", "")).encode()).hexdigest()[:12]
        f = out / "lines" / f"{key}.wav"
        if not f.exists():
            if model is None:
                model = VoxCPM.from_pretrained("openbmb/VoxCPM2", load_denoiser=False)
                SR = model.tts_model.sample_rate
            torch.manual_seed(int(key, 16) % 2**31)
            w = model.generate(text=spoken, prompt_wav_path=ref, prompt_text=cfg["_ref_text"],
                               cfg_value=2.0, inference_timesteps=10)
            sf.write(f, w, SR)
            print(f"{k}/{n_all} {time.time() - t0:.0f}s  {spoken[:60]}", flush=True)
        w, sr = sf.read(f, dtype="float32")
        # trim leading/trailing silence so gaps are ours
        e = np.abs(w) > 0.01
        if e.any():
            i0, i1 = max(0, np.argmax(e) - int(.03 * sr)), min(len(w), len(w) - np.argmax(e[::-1]) + int(.08 * sr))
            w = w[i0:i1]
        start = pos
        audio.append(w); pos += len(w) / sr
        sh["lines"].append({"who": "NARRATOR", "text": ln["text"], "start": round(start, 3), "end": round(pos, 3)})
        g = np.zeros(int(ln["gap"] * sr), np.float32); audio.append(g); pos += ln["gap"]
    sh["end"] = round(pos, 3); sh["start"] = round(sh["start"], 3)
    timings["shots"].append(sh)
y = np.concatenate(audio)
y = y / (np.max(np.abs(y)) + 1e-9) * .89
sf.write(out / "voiceover_dry.wav", y, SR)
# light voice chain: rumble cut, gentle compression, broadcast loudness
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(out / "voiceover_dry.wav"), "-af",
                "highpass=f=70,acompressor=threshold=0.1:ratio=2.5:attack=8:release=120:makeup=1.5,loudnorm=I=-16:TP=-1.5:LRA=9",
                "-ar", str(SR), str(out / "voiceover.wav")], check=True)
timings["seconds"] = round(len(y) / SR, 3)
(out / "timings.json").write_text(json.dumps(timings, indent=1))
print(f"done {timings['seconds']:.1f}s audio in {time.time() - t0:.0f}s")
