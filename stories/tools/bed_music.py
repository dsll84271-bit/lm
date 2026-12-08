"""Original quiet lo-fi bed for the story channel (FluidSynth + FluidR3_GM).

Writes a seamless ~3 minute loop:  python bed_music.py OUT.wav
It is meant to sit far under the narration, so it is soft, slow and has no melody that
fights the voice: electric piano chords, a warm pad, a soft bass and light brushes.
"""
import runpy, sys
from pathlib import Path
import numpy as np
import soundfile as sf

L = runpy.run_path(str(Path("/home/user/lm/whatif/tools/case003_music.py")), run_name="lib")
Song, SR, loopable, chord = L["Song"], L["SR"], L["loopable"], L["chord"]
EPIANO, PAD_WARM, ACBASS, DRUMS, VIBES = 4, 89, 32, "drums", 11
rng = np.random.default_rng(84)

# Fmaj9  Em7  Dm9  Cmaj7/G  |  Bbmaj7  Am7  Gm7  Csus4
A = [[53, 57, 60, 64, 67], [52, 55, 59, 62, 66], [50, 53, 57, 60, 64], [43, 55, 59, 62, 64]]
B = [[46, 53, 57, 60, 62], [45, 52, 55, 60, 64], [43, 50, 53, 58, 62], [48, 53, 55, 60, 65]]
ROOT = {0: 41, 1: 40, 2: 38, 3: 43}
ROOTB = {0: 46, 1: 45, 2: 43, 3: 48}

s = Song(70)
ep, pad, bass, dr, vib = s.part("ep", EPIANO), s.part("pad", PAD_WARM), s.part("bass", ACBASS), s.part("dr", DRUMS), s.part("vib", VIBES)
s.cc[("pad", 7)] = 58; s.cc[("ep", 7)] = 92; s.cc[("bass", 7)] = 80; s.cc[("dr", 7)] = 44; s.cc[("vib", 7)] = 50
s.cc[("ep", 91)] = 90; s.cc[("vib", 91)] = 110

form = [A, A, B, A, B, B, A, A]  # 8 x 4 bars = 32 bars ~ 110 s at 70 bpm
bar = 0
for sec_i, sec in enumerate(form):
    for ci, ch in enumerate(sec):
        t = bar * 4
        # soft rolled chord on 1, a lighter restrike on the "and" of 3
        for k, n in enumerate(ch[1:]):
            ep.append((t + k * 0.06, 2.4, n, 46 + rng.integers(-4, 5)))
        for n in ch[2:]:
            ep.append((t + 2.5, 1.4, n, 34 + rng.integers(-4, 4)))
        chord(pad, t, ch[1:4], 4.0, vel=40)
        r = (ROOT if sec is A else ROOTB)[ci]
        bass.append((t, 1.6, r, 62)); bass.append((t + 2.5, 1.2, r + 7, 48))
        # brushes: gentle swish on 2 and 4, soft kick on 1
        dr.append((t, 0.2, 36, 40)); dr.append((t + 2.75, 0.2, 36, 26))
        for b in (1, 3):
            dr.append((t + b, 0.2, 38, 24 + rng.integers(0, 6)))
        for b in np.arange(0, 4, 0.5):
            dr.append((t + b, 0.1, 42, 14 + rng.integers(0, 6)))
        # a sparse vibes note now and then, never a tune
        if sec_i % 2 == 1 and ci in (1, 3):
            vib.append((t + 1.0, 2.0, ch[-1] + 12, 30))
        bar += 1

x = s.render(bar + 2, gain=0.45)
n = int(bar * 4 * 60 / 70 * SR)
x = x[:n]
x = np.stack([loopable(x[:, 0]), loopable(x[:, 1])], 1)
x = x / (np.max(np.abs(x)) + 1e-9) * 0.7
sf.write(sys.argv[1], x.astype(np.float32), SR, subtype="PCM_16")
print("bed", round(len(x) / SR, 1), "s", SR)
