"""Word timestamps for an episode's narration (faster-whisper small.en), for word-cued edits.

  whatif/.venv/bin/python comics/tools/words.py comics/<episode>   -> voiceover/words.json
"""
import json, sys
from pathlib import Path
from faster_whisper import WhisperModel
ep = Path(sys.argv[1])
m = WhisperModel("small.en", device="cpu", compute_type="int8")
segs, _ = m.transcribe(str(ep / "voiceover" / "voiceover.wav"), language="en", word_timestamps=True)
words = [{"word": w.word.strip(), "start": round(w.start, 3), "end": round(w.end, 3)} for s in segs for w in s.words]
(ep / "voiceover" / "words.json").write_text(json.dumps(words))
print(len(words), "words")
