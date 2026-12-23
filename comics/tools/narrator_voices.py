"""Design original narrator voices for the comic explainer channel with Qwen3-TTS VoiceDesign (Apache 2.0, free, CPU),
lock each in as a clone reference, and have each read the same opening of the Secret Wars prototype.

  whatif/.venv-qwen/bin/python comics/tools/narrator_voices.py docs/voice/comics
Writes <name>_ref.wav (the voice, reusable with bella_vo.py as "_ref") and <name>_sample.wav.
"""
import sys, time, torch, numpy as np, soundfile as sf
from pathlib import Path
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4)
out = Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)

VOICES = {
 "N1_hype": "A young American man in his mid twenties with a clear, warm, medium-pitched voice. An energetic comic book YouTuber "
            "explaining a story he loves: excited, quick, punchy delivery, grinning through the crazy parts, natural pauses, crisp diction.",
 "N2_epic": "A British man in his forties with a deep, rich, resonant voice and low pitch. A documentary narrator telling an epic story: "
            "authoritative, measured but gripping, dramatic weight on key words, short pauses for effect, very clear diction.",
 "N3_story": "An American man in his early thirties with a smooth, medium-low voice. A confident storyteller talking to a friend: "
             "relaxed and conversational, builds suspense, lands each reveal with a little punch, natural pace, clear diction.",
}
REF_TEXT = ("Alright, so this is one of the craziest comics Marvel ever made. The whole multiverse is dying, "
            "and only one man has a plan. Let's get into it.")
SAMPLE = [
 "Avengers Doomsday ends with Doctor Doom ruling a world he built himself. But the comic it comes from opens with something even crazier.",
 "Three men, standing in front of a light so bright the story calls it God. Doctor Strange, the Molecule Man, and Doom.",
 "And that light is the Beyonders, the beings who destroy whole realities for fun. They ask who dares to stand before them. And Doom answers with two words.",
]

t0 = time.time()
todo = [n for n in VOICES if not (out / f"{n}_ref.wav").exists()]
if todo:
    design = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign", device_map="cpu", dtype=torch.float32)
    for name in todo:
        torch.manual_seed(11)
        wavs, sr = design.generate_voice_design(text=REF_TEXT, instruct=VOICES[name], language="English")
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
        parts += [np.asarray(wavs[0], np.float32), np.zeros(int(sr * 0.5), np.float32)]
    sf.write(out / f"{name}_sample.wav", np.concatenate(parts), sr)
    print(f"sample {name} at {time.time()-t0:.0f}s", flush=True)
