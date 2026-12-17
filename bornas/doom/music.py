"""Original orchestral score for the Doctor Doom film (FluidSynth + FluidR3_GM, same engine as bed_music.py).

  python music.py OUT.wav SECTIONS.json
SECTIONS.json: [[style, seconds], ...] in film order. One continuous piece at 56 bpm that follows the
story: warm (childhood) -> mystery (the trunk, university) -> rise (Tibet, the return) -> dark (the
Fantastic Four, Hell) -> epic (Battleworld, emperor) -> elegy (the last deal, the ending).
No drums and no lead melody, so it sits under the narration. Section edges snap to the bar.
"""
import json, runpy, sys
from pathlib import Path
import numpy as np
import soundfile as sf

L = runpy.run_path(str(Path("/home/user/lm/whatif/tools/case003_music.py")), run_name="lib")
Song, SR, chord = L["Song"], L["SR"], L["chord"]
STRINGS, SLOW_STR, PIZZ, CHOIR, CELLO, HORN, BRASS, HARP, TIMP = 48, 49, 45, 52, 42, 60, 61, 46, 47
rng = np.random.default_rng(1964)
BPM = 56
BAR = 4 * 60 / BPM

P = {  # bass + voicing, one chord a bar
    "A": [[38, 50, 53, 57, 62], [34, 50, 53, 58, 62], [31, 50, 55, 58, 62], [33, 49, 52, 57, 61]],          # Dm Bb Gm A
    "B": [[38, 50, 53, 57, 62], [36, 48, 53, 57, 60], [34, 50, 53, 58, 62], [33, 50, 52, 57, 62]],          # Dm F/C Bb Asus
    "DARK": [[38, 50, 53, 57, 62], [39, 51, 55, 58, 63], [38, 50, 53, 57, 62], [37, 49, 52, 55, 61]],     # Dm Eb Dm C#dim
    "EPIC": [[34, 50, 53, 58, 62], [41, 48, 53, 57, 60], [43, 50, 55, 58, 62], [45, 49, 52, 57, 61]],     # Bb F Gm A
    "EPIC2": [[38, 50, 53, 57, 62], [36, 48, 52, 55, 60], [34, 50, 53, 58, 62], [45, 49, 52, 57, 64]],    # Dm C Bb A
    "ELEGY": [[38, 50, 53, 57, 62], [34, 50, 53, 58, 62], [41, 48, 53, 57, 60], [33, 49, 52, 57, 61]],    # Dm Bb F A
}
STYLE_PROGS = {"warm": ("A", "B"), "mystery": ("A", "DARK"), "rise": ("A", "B"), "dark": ("DARK", "DARK"),
               "epic": ("EPIC", "EPIC2"), "elegy": ("ELEGY", "A")}


def main(out, sections):
    s = Song(BPM)
    st, sl, pz, ch, vc, hn, br, hp, tp = (s.part("st", STRINGS), s.part("sl", SLOW_STR), s.part("pz", PIZZ), s.part("ch", CHOIR),
                                          s.part("vc", CELLO), s.part("hn", HORN), s.part("br", BRASS), s.part("hp", HARP), s.part("tp", TIMP))
    for k, v in {"st": 70, "sl": 64, "pz": 60, "ch": 50, "vc": 86, "hn": 52, "br": 46, "hp": 58, "tp": 70}.items():
        s.cc[(k, 7)] = v
        s.cc[(k, 91)] = 40 if k in ("vc", "pz", "tp") else 115
    bar, acc = 0, 0.0
    for style, secs in sections:
        acc += secs
        nb = max(1, round(acc / BAR) - bar)  # snap the section's end to the bar nearest its time
        pa, pb = STYLE_PROGS[style]
        for i in range(nb):
            c = P[pa if (i // 4) % 2 == 0 else pb][i % 4]
            t = bar * 4
            last = i == nb - 1
            if style == "elegy":
                chord(sl, t, c[1:], 4.0, vel=36)
                vc.append((t, 3.9, c[0], 46))
                if i % 2 == 0:
                    for k, n in enumerate((c[2], c[3], c[4])):
                        hp.append((t + k * 0.75, 2.0, n, 26 + rng.integers(-3, 4)))
                if i % 8 >= 4:
                    st.append((t + 1.0, 3.0, c[4] + 12, 24))
            else:
                loud = {"warm": 0, "mystery": 2, "rise": 6, "dark": 6, "epic": 12}[style]
                chord(sl, t, c[1:], 4.0, vel=42 + loud // 2)
                vc.append((t, 3.9, c[0], 56 + loud)); vc.append((t, 3.9, c[0] + 12, 38 + loud))
                if style in ("warm", "mystery", "rise"):
                    for k, n in enumerate((c[1], c[2], c[3])):
                        hp.append((t + k * 0.5, 1.5, n, 30 + rng.integers(-3, 4)))
                if style in ("mystery", "dark"):  # a quiet plucked pulse: something is coming
                    for k in range(8):
                        pz.append((t + k * 0.5, 0.4, c[0] + 12 + (7 if k % 4 == 2 else 0), 34 + (6 if k % 2 == 0 else 0)))
                if style in ("rise", "dark", "epic") or (style == "warm" and i % 8 >= 4):
                    chord(ch, t, c[2:], 4.0, vel=32 + loud // 2)
                if i % 4 == 3 and style != "epic":
                    hn.append((t + 1.0, 3.0, c[0] + 24, 42 + loud))
                if style in ("rise", "epic") and i % 2 == 0:
                    st.append((t + 2.0, 2.0, c[4] + 12, 28 + loud))
                if style == "epic":
                    chord(br, t, [c[0] + 12, c[1], c[2]], 3.8, vel=44 + (6 if i % 4 == 0 else 0))
                    tp.append((t, 0.6, c[0] if c[0] >= 36 else c[0] + 12, 52)); tp.append((t + 2, 0.6, 38, 40))
                if style == "dark" and i % 4 == 0:
                    tp.append((t, 1.0, 38, 50))
                if last and style in ("dark", "epic"):  # land the section
                    tp.append((t + 3.0, 0.3, 38, 46)); tp.append((t + 3.5, 0.3, 38, 52))
            bar += 1
    x = s.render(bar + 3, gain=0.5)
    n = int((bar * BAR + 6) * SR)
    x = x[:n]
    fo = int(6 * SR)
    x[-fo:] *= np.linspace(1, 0, fo)[:, None]
    x = x / (np.max(np.abs(x)) + 1e-9) * 0.7
    sf.write(out, x.astype(np.float32), SR, subtype="PCM_16")
    print("score", round(len(x) / SR, 1), "s,", bar, "bars")


if __name__ == "__main__":
    main(sys.argv[1], json.load(open(sys.argv[2])) if len(sys.argv) > 2 else [["warm", 137]])
