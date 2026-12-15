"""Round 2: lower, slower, more natural bella voices (Qwen3-TTS, free, CPU).
Speaks one sentence at a time with real pauses between them, like a person talking.

  .venv-qwen/bin/python tools/bella_voices2.py OUT_DIR
"""
import re, sys, time, torch, numpy as np, soundfile as sf
from pathlib import Path
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4)
out = Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)
REF_TEXT = ("Okay, so I have to tell you about this, because honestly? I still can't believe it. "
            "Like, who does that? No, seriously. Get comfy, because this one is wild.")
NEW = {
 "D_low": "A woman in her late twenties with a low, warm, slightly raspy voice, lower than average pitch. "
          "She speaks slowly and casually, like she's sitting on the couch telling a friend a story, not performing. "
          "Relaxed, unhurried, natural breaths, a hint of amusement, clear diction.",
 "E_calm": "A woman in her early thirties with a calm, grounded, medium-low voice. Speaks at a slow, easy pace "
           "with thoughtful pauses, sounds genuinely surprised at times, dry sense of humor, very natural and conversational, "
           "like a podcast host, not an announcer.",
}
SAMPLE = [
 "Okay. So this woman gets a package in the mail. And it's from her ex's mom. Not her ex. His mom.",
 "She opens it. And inside, there's a wedding invitation. To his wedding. And a dress. For her to wear. To his wedding.",
 "I'm sorry… what?",
 "And it gets worse. Because the woman he's marrying? Yeah. He cheated on her with that woman. That's literally how they broke up.",
 "So his mom is inviting the ex he cheated on, to watch him marry the girl he cheated with. And she picked out the outfit.",
 "Like… babe. No.",
 "So what did she do? She said, and I quote, I have since respectfully declined the invitation and the dress.",
 "Respectfully. After all that. Honestly? Iconic.",
]
SENT_GAP, PARA_GAP = 0.42, 0.85
t0 = time.time()
if any(not (out / f"{n}_ref.wav").exists() for n in NEW):
    design = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign", device_map="cpu", dtype=torch.float32)
    for name, desc in NEW.items():
        if (out / f"{name}_ref.wav").exists(): continue
        torch.manual_seed(11)
        wavs, sr = design.generate_voice_design(text=REF_TEXT, instruct=desc, language="English")
        sf.write(out / f"{name}_ref.wav", wavs[0], sr)
        print(f"designed {name} at {time.time()-t0:.0f}s", flush=True)
    del design
base = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-Base", device_map="cpu", dtype=torch.float32)
OLD_REF = ("Okay, so I have to tell you about this, because honestly? I still can't believe it. "
           "Like, who does that? Haha, no, seriously. Get comfy, because this one is wild.")
jobs = [(n, out / f"{n}_ref.wav", REF_TEXT) for n in NEW] + [("B_chill_slow", out / "B_chill_ref.wav", OLD_REF)]
for name, ref, rt in jobs:
    prompt = base.create_voice_clone_prompt(ref_audio=str(ref), ref_text=rt)
    parts, sr = [], 24000
    for pi, para in enumerate(SAMPLE):
        sents = [s for s in re.findall(r"[^.?!…]+[.?!…]+", para)] or [para]
        for si, s in enumerate(sents):
            torch.manual_seed(200 + pi * 10 + si)
            wavs, sr = base.generate_voice_clone(text=s.strip(), language="English", voice_clone_prompt=prompt)
            a = np.asarray(wavs[0], np.float32)
            loud = np.where(np.abs(a) > 0.01)[0]
            if len(loud): a = a[max(0, loud[0] - 400): loud[-1] + 1200]
            parts += [a, np.zeros(int(sr * SENT_GAP), np.float32)]
        parts.append(np.zeros(int(sr * (PARA_GAP - SENT_GAP)), np.float32))
    sf.write(out / f"{name}_sample.wav", np.concatenate(parts), sr)
    print(f"sample {name} at {time.time()-t0:.0f}s", flush=True)
