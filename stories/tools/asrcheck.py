"""Word check for story segments: transcribes each segment line by line and lists mismatches.

  python asrcheck.py EP/01_name EP/02_name ...   (uses faster-whisper small.en)
Transcribing per line (from timings.json) avoids whisper skipping tails on long files.
"""
import json, re, sys, difflib
import numpy as np, soundfile as sf
from faster_whisper import WhisperModel

NUM = {"twenty": "20"}  # numbers are reported, not fixed: whisper writes digits
m = WhisperModel("small.en", device="cpu", compute_type="int8")
words = lambda s: re.findall(r"[a-z0-9']+", s.lower().replace("-", " "))
for seg in sys.argv[1:]:
    t = json.load(open(f"{seg}/voiceover/timings.json"))
    y, sr = sf.read(f"{seg}/voiceover/voiceover.wav", dtype="float32")
    ref_all, hyp_all, bad = [], [], []
    for shot in t["shots"]:
        for ln in shot["lines"]:
            x = y[int(ln["start"] * sr): int(ln["end"] * sr) + int(0.1 * sr)]
            x = np.interp(np.linspace(0, len(x) - 1, int(len(x) * 16000 / sr)), np.arange(len(x)), x).astype("float32")
            segs, _ = m.transcribe(x, beam_size=1, vad_filter=False)
            r, h = words(ln["text"]), words(" ".join(s.text for s in segs))
            ref_all += r; hyp_all += h
            for op, a, b, c, d in difflib.SequenceMatcher(None, r, h).get_opcodes():
                if op != "equal":
                    bad.append(f"  {op}: {' '.join(r[max(0,a-3):b+3])!r} -> {' '.join(h[max(0,c-3):d+3])!r}")
    ratio = difflib.SequenceMatcher(None, ref_all, hyp_all).ratio()
    print(f"== {seg}  word match {ratio:.3f}"); print("\n".join(bad), flush=True)
