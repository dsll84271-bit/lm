"""Widens a narration's pitch range so it sounds less flat (free, runs locally).

Each pitch point is pushed away from the speaker's median pitch by FACTOR
(in semitones), then the audio is resynthesised with Praat's PSOLA, which
keeps the voice and timing. 1.0 = unchanged; 1.3-1.5 sounds livelier.

  .venv/bin/python expressive.py in.wav out.wav 1.4
"""
import sys

import numpy as np
import parselmouth
from parselmouth.praat import call

src, dst, factor = sys.argv[1], sys.argv[2], float(sys.argv[3])
snd = parselmouth.Sound(src)
man = call(snd, "To Manipulation", 0.01, 75, 400)
tier = call(man, "Extract pitch tier")
n = call(tier, "Get number of points")
hz = np.array([call(tier, "Get value at index", i + 1) for i in range(n)])
ts = np.array([call(tier, "Get time from index", i + 1) for i in range(n)])
med = np.median(hz)
new = med * 2 ** (factor * np.log2(hz / med))
new = np.clip(new, 90, 420)
call(tier, "Remove points between", 0, snd.duration)
for t, f in zip(ts, new):
    call(tier, "Add point", float(t), float(f))
call([man, tier], "Replace pitch tier")
out = call(man, "Get resynthesis (overlap-add)")
out.save(dst, "WAV")
