"""Case File 004 (Pearl Harbor): the series stings, in Navy dress.

The Fiction Files motif (D, F, A, G#, resolving to D only at CASE CLOSED) on
French horn and trumpet over a snare roll and timpani. The beds under the
narration are public-domain orchestral recordings from the Musopen collection
(Internet Archive), copied to public/case004/music/ by hand.

Writes public/case004/music/{ident,closed}.wav

  .venv/bin/python tools/case004_music.py
"""
import runpy
from pathlib import Path

L = runpy.run_path(str(Path(__file__).with_name("case003_music.py")), run_name="lib")
Song, motif, chord, save_, MOTIF, RESOLVE = L["Song"], L["motif"], L["chord"], L["save"], L["MOTIF"], L["RESOLVE"]
HORN, TRUMPET, STRINGS, SLOWSTR, CONTRA, TIMPANI, DRUMS = 60, 56, 48, 49, 43, 47, "drums"
OUT = Path(__file__).resolve().parent.parent / "public/case004/music"
save_.__globals__["OUT"] = OUT


def roll(kit, at, dur, vel0=30, vel1=80, note=38):
	n = int(dur * 8)
	for i in range(n):
		kit.append((at + i / 8, 0.12, note, int(vel0 + (vel1 - vel0) * i / max(1, n - 1))))


def ident():
	s = Song(72)
	hrn, trp, st, cb, tim, kit = s.part("hrn", HORN), s.part("trp", TRUMPET), s.part("st", STRINGS), s.part("cb", CONTRA), s.part("tim", TIMPANI), s.part("kit", DRUMS)
	roll(kit, 0, 0.5, 20, 70)
	motif(hrn, 0.5, vel=96)
	motif(trp, 0.5, shift=12, vel=64)
	chord(st, 0.5, [50, 57, 62, 65], 6, 58)
	cb.append((0.5, 6, 38, 80))
	tim.append((0.5, 1, 38, 96)); tim.append((2.5, 1, 45, 80))
	kit.append((0.5, 0.3, 49, 70))
	save_("ident", s.render(3), loop=False, peak=0.85, length=9.0)


def closed():
	s = Song(66)
	hrn, trp, st, cb, tim, kit = s.part("hrn", HORN), s.part("trp", TRUMPET), s.part("st", SLOWSTR), s.part("cb", CONTRA), s.part("tim", TIMPANI), s.part("kit", DRUMS)
	roll(kit, 0, 0.5, 20, 60)
	motif(hrn, 0.5, RESOLVE, vel=92)
	motif(trp, 0.5, RESOLVE, shift=12, vel=58)
	chord(st, 2.5, [50, 57, 62, 66], 9, 62)
	cb.append((2.5, 9, 38, 74))
	tim.append((2.5, 2, 38, 84))
	kit.append((2.5, 0.3, 49, 54))
	save_("closed", s.render(4), loop=False, peak=0.85, length=13.0)


if __name__ == "__main__":
	ident()
	closed()
