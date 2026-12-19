"""Round 3: voice E made to sound less AI (Qwen3-TTS, free, CPU).
- speaks 1-3 sentences at a time so the tone flows instead of resetting every sentence
- pauses vary like a person's (short, long, longer around punchlines), not one fixed length
- two takes of each phrase; keeps the take whose pitch sits closest to the voice's usual pitch
Writes OUT/E_natural_dry.wav; tools/humanize.sh adds room tone and mic warmth.

  .venv-qwen/bin/python tools/bella_voices3.py OUT_DIR
"""
import random, sys, time, torch, numpy as np, soundfile as sf
from pathlib import Path
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4)
out = Path(sys.argv[1])
REF_TEXT = ("Okay, so I have to tell you about this, because honestly? I still can't believe it. "
            "Like, who does that? No, seriously. Get comfy, because this one is wild.")
# (text, pause after it in seconds). Short punchy lines get space around them.
PHRASES = [
 ("Okay. So… this woman gets a package in the mail, right? And it's from her ex's mom.", 0.35),
 ("Not her ex. His mom.", 0.7),
 ("So she opens it up, and inside there's a wedding invitation. To his wedding.", 0.3),
 ("And… a dress. Like, for her to wear. To his wedding.", 0.9),
 ("I'm sorry… what?", 1.0),
 ("And okay, it gets worse. Because the woman he's marrying? Yeah. He cheated on her with that woman.", 0.3),
 ("Like, that's literally how they broke up.", 0.6),
 ("So his mom is inviting the ex he cheated on… to watch him marry the girl he cheated with. And she picked out the outfit!", 0.8),
 ("Like… babe. No.", 1.0),
 ("So what did she do? She said, and I'm quoting her here, I have since respectfully declined the invitation and the dress.", 0.55),
 ("Respectfully. After all that. Honestly? Iconic.", 0.3),
]

def med_pitch(a, sr):
    n = int(sr * 0.04); out = []
    for i in range(0, len(a) - n, n):
        x = a[i:i + n] - a[i:i + n].mean()
        if np.sqrt(np.mean(x ** 2)) < 0.02: continue
        r = np.correlate(x, x, 'full')[n - 1:]; lo, hi = int(sr / 400), int(sr / 70); k = lo + np.argmax(r[lo:hi])
        if r[k] > 0.4 * r[0]: out.append(sr / k)
    return float(np.median(out)) if out else 0.0

base = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-Base", device_map="cpu", dtype=torch.float32)
ref = out / "E_calm_ref.wav"
prompt = base.create_voice_clone_prompt(ref_audio=str(ref), ref_text=REF_TEXT)
ra, rsr = sf.read(ref, dtype="float32"); target = med_pitch(ra, rsr)
rng = random.Random(5); t0 = time.time(); parts = []; sr = 24000
for i, (text, pause) in enumerate(PHRASES):
    takes = []
    for take in range(2):
        torch.manual_seed(300 + i * 7 + take)
        wavs, sr = base.generate_voice_clone(text=text, language="English", voice_clone_prompt=prompt)
        a = np.asarray(wavs[0], np.float32)
        loud = np.where(np.abs(a) > 0.01)[0]
        if len(loud): a = a[max(0, loud[0] - 500): loud[-1] + 1500]
        takes.append((abs(med_pitch(a, sr) - target), a))
    takes.sort(key=lambda x: x[0]); parts.append(takes[0][1])
    parts.append(np.zeros(int(sr * pause * rng.uniform(0.85, 1.2)), np.float32))
    print(f"phrase {i} at {time.time()-t0:.0f}s (pitch off by {takes[0][0]:.0f} Hz)", flush=True)
sf.write(out / "E_natural_dry.wav", np.concatenate(parts), sr)
