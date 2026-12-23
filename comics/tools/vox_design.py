"""Design original narrator voices with VoxCPM2 (Apache-2.0) from a text description, CPU.

  whatif/.venv-voxcpm/bin/python comics/tools/vox_design.py OUT_DIR
VoxCPM2 voice design: a description in parentheses before the text. Each voice reads the same lines.
"""
import sys, time, torch, soundfile as sf
from pathlib import Path
torch.set_num_threads(4)
from voxcpm import VoxCPM
out = Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)
VOICES = {
 "V1": "A British man in his late twenties, natural relaxed London accent, warm mid-low voice, talking casually to a friend about a comic he loves, slightly amused, real and unpolished",
 "V2": "An American man around thirty, deep warm conversational voice, a podcaster telling a story, natural breaths and small pauses, confident and a little playful",
 "V3": "A young British man, clear friendly voice, energetic YouTuber explaining a story, natural rhythm, grins at the crazy parts, not announcer-like",
}
TEXT = ("Alright, so this is one of the craziest comics Marvel has ever made. And honestly? I'm not exaggerating. "
        "The whole multiverse is dying, and only one man has a plan. Doctor Doom.")
m = VoxCPM.from_pretrained("openbmb/VoxCPM2", load_denoiser=False)
sr = m.tts_model.sample_rate
for name, desc in VOICES.items():
    if (out / f"{name}.wav").exists():
        continue
    t = time.time()
    torch.manual_seed(5)
    w = m.generate(text=f"({desc}){TEXT}", cfg_value=2.0, inference_timesteps=10)
    sf.write(out / f"{name}.wav", w, sr)
    print(name, f"{len(w)/sr:.1f}s audio in {time.time()-t:.0f}s", flush=True)
