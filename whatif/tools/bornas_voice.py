"""Designs an original narrator for the "born as" channel (Qwen3-TTS VoiceDesign, free, CPU).
Not a clone of anyone: the voice comes from a written description only.
  .venv-qwen/bin/python tools/bornas_voice.py
Writes docs/voice/bornas/narrator_{A,B}.wav; pick one, it becomes the reference for stories/tools/bella_vo.py.
"""
import sys, torch, soundfile as sf
from pathlib import Path
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4)
OUT = Path(__file__).resolve().parents[2] / "docs/voice/bornas"
REF_TEXT = ("You're born in the back of a wagon, in a country most people can't find on a map. "
            "And one day, the whole world will know you by a mask. This is your life.")
DESC = {
 "A": "A deep, warm, calm male narrator in his forties with a neutral American accent. He tells the story slowly "
      "and intimately, like a documentary storyteller speaking to one listener, with gentle gravity and clear diction.",
 "B": "A low, slightly husky male storyteller in his thirties, American accent, unhurried and quietly dramatic, "
      "like narrating a dark fairy tale by a fire. Relaxed, natural, never theatrical or loud.",
}
design = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign", device_map="cpu", dtype=torch.float32)
for k, desc in DESC.items():
    torch.manual_seed(11)
    wavs, sr = design.generate_voice_design(text=REF_TEXT, instruct=desc, language="English")
    sf.write(OUT / f"narrator_{k}.wav", wavs[0], sr); print(k, "done", flush=True)
