"""Original dark orchestral bed for the Doctor Doom film (FluidSynth + FluidR3_GM, same engine as bed_music.py).

  python music.py OUT.wav
Slow strings and choir in D minor, a low brass swell every few bars, no drums and no melody,
so it sits under the narration. Writes a seamless loop of about 2 minutes.
"""
import runpy, sys
from pathlib import Path
import numpy as np
import soundfile as sf

L = runpy.run_path(str(Path("/home/user/lm/whatif/tools/case003_music.py")), run_name="lib")
Song, SR, loopable, chord = L["Song"], L["SR"], L["loopable"], L["chord"]
STRINGS, SLOW_STR, CHOIR, CELLO, HORN, HARP = 48, 49, 52, 42, 60, 46
rng = np.random.default_rng(1964)

# Dm  Bb  Gm  A   |  Dm  F/C  Bb  A(sus4->A)
A = [[38, 50, 53, 57, 62], [34, 50, 53, 58, 62], [31, 50, 55, 58, 62], [33, 49, 52, 57, 61]]
B = [[38, 50, 53, 57, 62], [36, 48, 53, 57, 60], [34, 50, 53, 58, 62], [33, 50, 52, 57, 62]]

s = Song(56)
st, sl, ch, vc, hn, hp = (s.part("st", STRINGS), s.part("sl", SLOW_STR), s.part("ch", CHOIR),
                          s.part("vc", CELLO), s.part("hn", HORN), s.part("hp", HARP))
s.cc[("st", 7)] = 70; s.cc[("sl", 7)] = 64; s.cc[("ch", 7)] = 50; s.cc[("vc", 7)] = 86; s.cc[("hn", 7)] = 52; s.cc[("hp", 7)] = 58
for p in ("st", "sl", "ch", "hn", "hp"):
    s.cc[(p, 91)] = 115

form = [A, B, A, B, A, B, A, B]  # 32 bars at 56 bpm ~ 137 s
bar = 0
for si, sec in enumerate(form):
    for ci, c in enumerate(sec):
        t = bar * 4
        chord(sl, t, c[1:], 4.0, vel=44)
        vc.append((t, 3.9, c[0], 58)); vc.append((t, 3.9, c[0] + 12, 40))
        if si % 2 == 1:
            chord(ch, t, c[2:], 4.0, vel=36)
        if ci == 3:
            hn.append((t + 1.0, 3.0, c[0] + 24, 44))
        # a low harp figure, slow and sparse: never a tune
        for k, n in enumerate((c[1], c[2], c[3])):
            hp.append((t + k * 0.5, 1.5, n, 30 + rng.integers(-3, 4)))
        if si >= 2 and ci in (0, 2):
            st.append((t + 2.0, 2.0, c[4] + 12, 28))
        bar += 1

x = s.render(bar + 2, gain=0.5)
n = int(bar * 4 * 60 / 56 * SR)
x = x[:n]
x = np.stack([loopable(x[:, 0]), loopable(x[:, 1])], 1)
x = x / (np.max(np.abs(x)) + 1e-9) * 0.7
sf.write(sys.argv[1], x.astype(np.float32), SR, subtype="PCM_16")
print("bed", round(len(x) / SR, 1), "s", SR)
