"""Word timestamps for an episode's narration (faster-whisper small.en), for word-cued edits.

  whatif/.venv/bin/python comics/tools/words.py comics/<episode>   -> voiceover/words.json
"""
import json, sys
from pathlib import Path
import numpy as np, soundfile as sf
from faster_whisper import WhisperModel
ep = Path(sys.argv[1])
m = WhisperModel("small.en", device="cpu", compute_type="int8")
y, sr = sf.read(str(ep / "voiceover" / "voiceover.wav"), dtype="float32")
y = y.mean(1) if y.ndim > 1 else y
x = np.interp(np.linspace(0, len(y) - 1, int(len(y) * 16000 / sr)), np.arange(len(y)), y).astype("float32")
segs, _ = m.transcribe(x, language="en", word_timestamps=True)
words = [{"word": w.word.strip(), "start": round(w.start, 3), "end": round(w.end, 3)} for s in segs for w in s.words]
(ep / "voiceover" / "words.json").write_text(json.dumps(words))
print(len(words), "words")
