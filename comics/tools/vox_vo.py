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
from faster_whisper import WhisperModel

ASR = None
def heard(w, sr):
    """What a listener hears (faster-whisper small.en)."""
    global ASR
    if ASR is None:
        ASR = WhisperModel("small.en", device="cpu", compute_type="int8")
    x = np.interp(np.linspace(0, len(w) - 1, int(len(w) * 16000 / sr)), np.arange(len(w)), w).astype("float32")
    segs, _ = ASR.transcribe(x, language="en")
    return " ".join(s.text for s in segs)

NUM = {"616": "six one six", "1610": "sixteen ten", "dr": "doctor"}
ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TENS = "_ _ twenty thirty forty fifty sixty seventy eighty ninety".split()

def spell(n):
    """Digits as a narrator would say them, so whisper's '2015' or '250' matches the script's words."""
    if n < 20: return ONES[n]
    if n < 100: return TENS[n // 10] + ("" if n % 10 == 0 else " " + ONES[n % 10])
    if 1100 <= n < 2100 and n % 100 and n // 100 != 20:      # years: nineteen eighty four
        return spell(n // 100) + " " + (spell(n % 100) if n % 100 >= 10 else "oh " + ONES[n % 10])
    if 2010 <= n < 2100: return "twenty " + spell(n % 100)
    if n < 1000: return ONES[n // 100] + " hundred" + ("" if n % 100 == 0 else " and " + spell(n % 100))
    if n < 1000000: return spell(n // 1000) + " thousand" + ("" if n % 1000 == 0 else " " + spell(n % 1000))
    return str(n)

# the same word as the script, spelled another way by whisper: not a misread
ALIAS = {"sioux": "sue", "steven": "stephen", "grim": "grimm", "reese": "reece", "susie": "suzie", "mr": "mister",
         "tachala": "t challa", "tchalla": "t challa", "t'challa": "t challa", "t'challa's": "t challa's",
         "read": "reed", "susie's": "suzie's", "thor's": "thors", "maker's": "maker",
         "doomstat": "doomstadt", "son": "sun", "week": "weak", "asked": "asks", "noticed": "notice"}

def toks(t):
    t = t.lower().replace("-", " ")
    t = re.sub(r"(?<=\d),(?=\d{3})", "", t)
    out = []
    for w in re.findall(r"[a-z0-9']+", t):
        w = ALIAS.get(NUM.get(w, w), NUM.get(w, w))
        out += (spell(int(w)) if w.isdigit() else w).split()
    return [x for x in out if x not in ("and", "an")]

def score(target, got):
    """Share of the target's words heard in order (difflib), penalising extra words such as a spoken 'dot'."""
    import difflib
    a, b = toks(target), toks(got)
    sm = difflib.SequenceMatcher(None, a, b)
    match = sum(bl.size for bl in sm.get_matching_blocks())
    sc = match / max(len(a), len(b), 1)
    if a and b and b[0] != a[0]:              # a stray sound before the first word is the worst artefact
        sc -= .3
    return sc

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
        # a line is spoken as phrases: each {x} marks where a person would pause, and for how long
        parts = re.split(r"\{([\d.]+)\}", body)
        chunks = []
        for i in range(0, len(parts), 2):
            t = parts[i].strip()
            g = float(parts[i + 1]) if i + 1 < len(parts) else .35
            if t:
                chunks.append([t, g])
            elif chunks:
                chunks[-1][1] = g
        text = re.sub(r"\s*\{[\d.]+\}\s*", " ", body).strip()
        cur["lines"].append({"text": text, "chunks": chunks})
out = ep / "voiceover"; (out / "lines").mkdir(parents=True, exist_ok=True)
model = None
SR = 48000
t0 = time.time()
audio, timings, pos = [], {"shots": []}, 0.0
lead = np.zeros(int(.4 * SR), np.float32); audio.append(lead); pos += .4
n_all = sum(len(l["chunks"]) for s in shots for l in s["lines"]); k = 0
rng = np.random.default_rng(7)
for s in shots:
    sh = {"id": s["id"], "start": pos, "lines": []}
    for ln in s["lines"]:
        start = None
        for ci, (ctext, gap) in enumerate(ln["chunks"]):
            k += 1
            spoken = re.sub(r"\s*(\.\.\.|…)\s*", " ", ctext).strip()
            if spoken and spoken[-1].isalnum():
                spoken += "."  if not ctext.rstrip().endswith(("...", "…")) else ","
            spoken = spoken[:1].upper() + spoken[1:]
            for a, b in say.items():
                spoken = re.sub(rf"\b{re.escape(a)}\b", b, spoken)
            key = hashlib.md5((spoken + cfg["_ref"] + "|refmode").encode()).hexdigest()[:12]
            f = out / "lines" / f"{key}.wav"
            redo = 0
            if f.exists():                            # re-check old takes too; drop any a listener would mishear
                w0, sr0 = sf.read(f, dtype="float32")
                if score(spoken, heard(w0, sr0)) < .95:
                    f.unlink(); redo = 4                # and try new seeds, not the four that already lost
            if not f.exists():
                if model is None:
                    model = VoxCPM.from_pretrained("openbmb/VoxCPM2", load_denoiser=False)
                    SR = model.tts_model.sample_rate
                best = None
                for attempt in range(redo, redo + 4):              # re-record a phrase until every word is heard right
                    torch.manual_seed((int(key, 16) + 7919 * attempt) % 2**31)
                    # isolated reference mode: continuing the reference clip leaks its last word into each phrase
                    w = model.generate(text=spoken, reference_wav_path=ref, cfg_value=2.0, inference_timesteps=10)
                    sc = score(spoken, heard(w, SR))
                    if best is None or sc > best[0]:
                        best = (sc, w)
                    if sc >= .95:
                        break
                sf.write(f, best[1], SR)
                print(f"{k}/{n_all} {time.time() - t0:.0f}s  take {attempt + 1} match {best[0]:.2f}  {spoken[:60]}", flush=True)
            w, sr = sf.read(f, dtype="float32")
            e = np.abs(w) > 0.01                       # trim the model's own silence so the gaps are ours
            if e.any():
                i0, i1 = max(0, np.argmax(e) - int(.03 * sr)), min(len(w), len(w) - np.argmax(e[::-1]) + int(.08 * sr))
                w = w[i0:i1]
            if start is None:
                start = pos
            audio.append(w); pos += len(w) / sr
            g = gap * float(rng.uniform(.92, 1.08))    # people never pause the same length twice
            audio.append(np.zeros(int(g * sr), np.float32)); pos += g
        sh["lines"].append({"who": "NARRATOR", "text": ln["text"], "start": round(start, 3), "end": round(pos - g, 3)})
    sh["end"] = round(pos, 3); sh["start"] = round(sh["start"], 3)
    timings["shots"].append(sh)
y = np.concatenate(audio)
y = y / (np.max(np.abs(y)) + 1e-9) * .89
# quiet room tone under everything: digital silence between phrases is what makes TTS sound pasted together
room = np.cumsum(rng.standard_normal(len(y))).astype(np.float32)
cs = np.concatenate([[0], np.cumsum(room, dtype=np.float64)]); n = 4096   # minus a moving average (O(n))
ma = (cs[n:] - cs[:-n]) / n
room = room[n // 2: n // 2 + len(ma)] - ma
room = np.pad(room, (0, len(y) - len(room)), mode="wrap").astype(np.float32)
room = room / (np.std(room) + 1e-9) * 10 ** (-62 / 20)
y = y + room
sf.write(out / "voiceover_dry.wav", y, SR)
# light voice chain: rumble cut, gentle compression, broadcast loudness
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(out / "voiceover_dry.wav"), "-af",
                "highpass=f=70,acompressor=threshold=0.1:ratio=2.5:attack=8:release=120:makeup=1.5,loudnorm=I=-16:TP=-1.5:LRA=9",
                "-ar", str(SR), str(out / "voiceover.wav")], check=True)
timings["seconds"] = round(len(y) / SR, 3)
(out / "timings.json").write_text(json.dumps(timings, indent=1))
print(f"done {timings['seconds']:.1f}s audio in {time.time() - t0:.0f}s")
