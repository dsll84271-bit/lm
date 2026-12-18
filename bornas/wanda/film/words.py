"""Word timings for the captions: whisper (faster-whisper, local) on each voiced segment.

  HF_HUB_OFFLINE=1 whatif/.venv/bin/python bornas/wanda/film/words.py
Writes vo/<seg>/voiceover/words.json = [[word, start, end], ...]; skips segments already done
for the current voiceover.wav. Display text comes from the script; whisper only gives the times.
"""
import json, subprocess
import numpy as np
from pathlib import Path
from faster_whisper import WhisperModel

VO = Path(__file__).resolve().parents[1] / "vo"
model = None
for seg in sorted(VO.iterdir()):
    wav = seg / "voiceover" / "voiceover.wav"
    out = seg / "voiceover" / "words.json"
    if not wav.exists() or (out.exists() and out.stat().st_mtime > wav.stat().st_mtime):
        continue
    model = model or WhisperModel("small.en", device="cpu", compute_type="int8")
    pcm = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", str(wav), "-f", "f32le", "-ac", "1", "-ar", "16000", "-"], capture_output=True, check=True).stdout
    segs, _ = model.transcribe(np.frombuffer(pcm, np.float32), word_timestamps=True, beam_size=5, vad_filter=False)
    words = [[w.word.strip(), round(w.start, 3), round(w.end, 3)] for s in segs for w in s.words]
    out.write_text(json.dumps(words))
    print(seg.name, len(words), "words")
