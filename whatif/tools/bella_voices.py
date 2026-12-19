"""Design three original "bella" narrator voices with Qwen3-TTS (Apache 2.0, free, runs on CPU),
lock each one in as a clone reference, and have each read the same sample story.

  .venv-qwen/bin/python tools/bella_voices.py OUT_DIR
Writes OUT_DIR/<name>_ref.wav (the voice, reusable) and OUT_DIR/<name>_sample.wav.
"""
import sys, time, torch, numpy as np, soundfile as sf
from pathlib import Path
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4)
out = Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)

VOICES = {
 "A_bestie": "A young American woman in her early twenties with a warm, bright voice and medium pitch. "
             "She talks like she is telling her best friend the craziest gossip: animated, expressive, playful sarcasm, "
             "little laughs at the absurd parts, natural pauses, clear diction.",
 "B_chill": "A young American woman in her mid twenties with a soft, slightly husky, relaxed voice and medium-low pitch. "
            "Calm and cozy like a late-night podcast host, dry humor, amused tone, an occasional soft chuckle, "
            "unhurried pace with natural pauses, clear diction.",
 "C_drama": "A young American woman in her late twenties with a clear, expressive voice and medium-high pitch. "
            "A theatrical storyteller who builds suspense, gasps in disbelief, laughs out loud at the ridiculous parts, "
            "and varies her pace a lot, clear diction.",
}
REF_TEXT = ("Okay, so I have to tell you about this, because honestly? I still can't believe it. "
            "Like, who does that? Haha, no, seriously. Get comfy, because this one is wild.")
SAMPLE = [
 "Okay. So this woman gets a package in the mail. And it's from her ex's mom. Not her ex. His mom.",
 "She opens it, and inside there's a wedding invitation. To his wedding. And… a dress. For her to wear. To his wedding. Haha, I'm sorry, what?",
 "And it gets worse. Because the woman he's marrying? Yeah. He cheated on her with that woman. That's literally how they broke up.",
 "So his mom is inviting the ex he cheated on, to watch him marry the girl he cheated with. And she picked out the outfit! Like, babe. No.",
 "And what did she do? She said, and I quote, I have since respectfully declined the invitation and the dress. Respectfully! After all that. Honestly, iconic.",
]

t0 = time.time()
design = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign", device_map="cpu", dtype=torch.float32)
for name, desc in VOICES.items():
    if (out / f"{name}_ref.wav").exists(): continue
    torch.manual_seed(7)
    wavs, sr = design.generate_voice_design(text=REF_TEXT, instruct=desc, language="English")
    sf.write(out / f"{name}_ref.wav", wavs[0], sr)
    print(f"designed {name} ({len(wavs[0])/sr:.1f}s) at {time.time()-t0:.0f}s", flush=True)
del design

base = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-Base", device_map="cpu", dtype=torch.float32)
for name in VOICES:
    prompt = base.create_voice_clone_prompt(ref_audio=str(out / f"{name}_ref.wav"), ref_text=REF_TEXT)
    parts = []
    for i, p in enumerate(SAMPLE):
        torch.manual_seed(100 + i)
        wavs, sr = base.generate_voice_clone(text=p, language="English", voice_clone_prompt=prompt)
        parts += [np.asarray(wavs[0], np.float32), np.zeros(int(sr * 0.45), np.float32)]
    sf.write(out / f"{name}_sample.wav", np.concatenate(parts), sr)
    print(f"sample {name} at {time.time()-t0:.0f}s", flush=True)
