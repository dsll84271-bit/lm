"""Original score + sound effects for vertical story #1 (episodes/vs01).

The score is written here as MIDI and played with FluidSynth + the FluidR3_GM
soundfont (MIT licence), so nothing in it can be claimed. It follows the story
shot by shot: curious night, a dry lecture, the spiral bug, the laugh, the cold
lab, the slow discovery, the rejection, comic piglets, the dark drink and the
sick week, the reveal, and the win. It never stops.

Sound effects are the project's own (public/sfx) plus three made here (oink,
gulp, stamp). Everything is ducked under the narration.

  .venv/bin/python tools/vs01_music.py <out.wav>
"""
import json
import re
import subprocess
import sys
from pathlib import Path

import numpy as np
import soundfile as sf

sys.path.insert(0, str(Path(__file__).resolve().parent))
import runpy  # noqa: E402

C3 = runpy.run_path(str(Path(__file__).with_name("case003_music.py")), run_name="lib")
Song, SR, chord = C3["Song"], C3["SR"], C3["chord"]

ROOT = Path(__file__).resolve().parent.parent
EP = ROOT / "episodes/vs01"
SFX = ROOT / "public/sfx"

BPM = 96
BEAT = 60 / BPM

# General MIDI programs (0-based)
PIANO, CELESTA, GLOCK, MARIMBA, VIBES = 0, 8, 9, 12, 11
PIZZ, TREM, STRINGS, SLOWSTR, CELLO, CONTRA = 45, 44, 48, 49, 42, 43
BASSOON, CLARINET, OBOE, TUBA, HORN, TRUMPET, BRASS = 70, 71, 68, 58, 60, 56, 61
TIMPANI, PAD_WARM, PAD_HALO, PAD_DARK = 47, 89, 94, 91
DRUMS = "drums"


def notes_of(name):
	"""Chord shapes (MIDI numbers)."""
	return {
		"Am": [45, 52, 57, 60, 64],
		"F": [41, 48, 53, 57, 60],
		"C": [36, 48, 52, 55, 60],
		"G": [43, 50, 55, 59, 62],
		"Dm": [38, 50, 53, 57, 62],
		"E": [40, 52, 56, 59, 64],
		"Em": [40, 52, 55, 59, 64],
		"Bb": [46, 50, 53, 58, 62],
		"D": [38, 50, 54, 57, 62],
		"A": [45, 52, 57, 61, 64],
		"Fm": [41, 48, 53, 56, 60],
		"Cm": [36, 48, 51, 55, 60],
		"Ab": [44, 51, 56, 60, 63],
		"Bbm": [46, 53, 58, 61, 65],
	}[name]


def build(starts, total):
	s = Song(BPM)
	P = {
		"cel": s.part("cel", CELESTA),
		"pizz": s.part("pizz", PIZZ),
		"str": s.part("str", STRINGS),
		"slow": s.part("slow", SLOWSTR),
		"cb": s.part("cb", CONTRA),
		"bsn": s.part("bsn", BASSOON),
		"mar": s.part("mar", MARIMBA),
		"pno": s.part("pno", PIANO),
		"pad": s.part("pad", PAD_HALO),
		"horn": s.part("horn", HORN),
		"tpt": s.part("tpt", BRASS),
		"timp": s.part("timp", TIMPANI),
		"glk": s.part("glk", GLOCK),
	}
	for k, v in {("cel", 91): 100, ("pno", 91): 95, ("glk", 91): 110, ("slow", 91): 90, ("horn", 91): 90}.items():
		s.cc[k] = v
	s.cc[("pizz", 7)] = 110
	s.cc[("tpt", 7)] = 92

	b = lambda t: round(t / BEAT * 2) / 2  # seconds -> beats on a half-beat grid
	ids = [k for k, _ in sorted(starts.items(), key=lambda kv: kv[1])]
	span = {k: (b(starts[k]), b(starts[ids[i + 1]]) if i + 1 < len(ids) else b(total) + 4) for i, k in enumerate(ids)}

	def bars(k, prog, per=4):
		"""Yield (beat, chord) blocks of `per` beats through shot k."""
		a, e = span[k]
		i, at = 0, a
		while at < e - 0.01:
			yield at, notes_of(prog[i % len(prog)]), min(per, e - at)
			at += per
			i += 1

	# 1 hook: night, a glass glows. Celesta question, low pad.
	for at, c, d in bars("hook", ["Am", "F"]):
		chord(P["pad"], at, c[1:4], d, 40)
		P["cb"].append((at, d, c[0] - 12 if c[0] > 40 else c[0], 46))
		for j, n in enumerate([c[2] + 12, c[3] + 12, c[4] + 12, c[3] + 12]):
			if j < d:
				P["cel"].append((at + j, 0.9, n, 62))
	# 2 dogma: dry, a little pompous. Pizzicato walk + bassoon.
	for at, c, d in bars("dogma", ["C", "G", "Am", "G"]):
		for j in range(int(d)):
			P["pizz"].append((at + j, 0.4, c[1 + (j % 3)], 72 if j == 0 else 58))
		P["cb"].append((at, d, c[0], 50))
		P["bsn"].append((at, 1.5, c[0] + 12, 60))
		P["bsn"].append((at + 2, 1.5, c[2], 56))
	# 3 spiral: curious, searching. Marimba ostinato, strings swell into the eyepiece.
	for at, c, d in bars("spiral", ["Am", "Am", "F", "G"]):
		for j in range(int(d * 2)):
			P["mar"].append((at + j / 2, 0.45, [c[2], c[3], c[4], c[3]][j % 4] + 12, 58))
		chord(P["str"], at, c[1:4], d, 42)
		P["cb"].append((at, d, c[0], 48))
	a, e = span["spiral"]
	for j, n in enumerate([76, 79, 81, 84]):  # glockenspiel sparkle when the bug appears
		P["glk"].append((a + (e - a) * 0.45 + j * 0.5, 1, n, 54))
	# 4 laugh: comic deflation. Staccato brass stabs, a sliding bassoon.
	for at, c, d in bars("laugh", ["Dm", "A"], 2):
		chord(P["tpt"], at, [c[2] + 12, c[3] + 12], 0.35, 70)
		for j in range(int(d)):
			P["pizz"].append((at + j, 0.3, c[1], 66))
		P["cb"].append((at, d, c[0], 52))
	a, e = span["laugh"]
	for j, n in enumerate([57, 56, 55, 53]):
		P["bsn"].append((e - 2.2 + j * 0.5, 0.5, n, 70))
	# 5 thirty: the cold lab. A ticking piano in minor, nothing grows.
	for at, c, d in bars("thirty", ["Am", "Em", "Dm", "E"]):
		chord(P["pad"], at, c[1:4], d, 36)
		P["cb"].append((at, d, c[0], 44))
		for j in range(int(d * 2)):
			P["pno"].append((at + j / 2, 0.3, c[4] + 12 if j % 2 == 0 else c[3] + 12, 40))
	# 6 weekend: discovery. Minor turns major, celesta arpeggios rise, strings lift.
	for i, (at, c, d) in enumerate(bars("weekend", ["Am", "F", "C", "G", "F", "G", "C", "C"])):
		v = 44 + i * 5
		chord(P["slow"], at, c[1:5], d, v)
		P["cb"].append((at, d, c[0], 50))
		for j in range(int(d * 2)):
			P["cel"].append((at + j / 2, 0.5, c[1 + j % 4] + 12, 52 + i * 3))
	# 7 rejected: the door closes. Low cello, a falling line.
	for at, c, d in bars("rejected", ["Fm", "Cm", "Ab", "Cm"]):
		chord(P["slow"], at, c[1:3], d, 42)
		P["cb"].append((at, d, c[0], 58))
	a, e = span["rejected"]
	for j, n in enumerate([67, 65, 63, 62, 60]):
		P["pno"].append((a + 1 + j * 1.0, 1.2, n, 50))
	# 8 piglets: comic bounce.
	for at, c, d in bars("piglets", ["C", "G"], 2):
		for j in range(int(d * 2)):
			P["bsn"].append((at + j / 2, 0.3, (c[0] + 12) if j % 2 == 0 else c[2], 70))
		P["pizz"].append((at, 0.3, c[3], 70))
	# 9 drink: dark. Drone, timpani heartbeat, celesta now cold.
	for at, c, d in bars("drink", ["Dm", "Bb", "Dm", "A"]):
		chord(P["pad"], at, c[1:4], d, 46)
		P["cb"].append((at, d, c[0] - 12 if c[0] > 40 else c[0], 60))
		P["timp"].append((at, 0.4, 38, 70))
		P["timp"].append((at + 0.5, 0.4, 38, 50))
		P["cel"].append((at + 1, 1.5, c[4] + 12, 44))
	# 10 sick: queasy. Tremolo-ish string pulses that lean on a semitone.
	for at, c, d in bars("sick", ["Dm", "Bbm", "Dm", "A"]):
		for j in range(int(d * 2)):
			P["str"].append((at + j / 2, 0.45, c[2] + (1 if j % 4 == 3 else 0), 46))
		chord(P["pad"], at, c[1:4], d, 40)
		P["cb"].append((at, d, c[0], 56))
		P["timp"].append((at, 0.4, 38, 60))
	# 11 scope: tension builds to the reveal. Rising strings and a timpani roll.
	a, e = span["scope"]
	for j, at in enumerate(np.arange(a, e, 1.0)):
		P["str"].append((at, 1.0, 57 + j, 40 + j * 4))
		P["cb"].append((at, 1.0, 33, 54))
	for at in np.arange(e - 2, e, 0.125):
		P["timp"].append((at, 0.12, 45, int(40 + (at - (e - 2)) * 30)))
	# 12 right: release. Full strings and horn in D major, the hook theme answered.
	for i, (at, c, d) in enumerate(bars("right", ["D", "A", "Bb", "A"] if False else ["D", "G", "D", "A"])):
		chord(P["str"], at, c[1:5], d, 66)
		chord(P["slow"], at, c[1:4], d, 52)
		P["cb"].append((at, d, c[0], 66))
		P["horn"].append((at, 2, c[4], 70))
		P["horn"].append((at + 2, 2, c[3], 66))
		for j in range(int(d * 2)):
			P["cel"].append((at + j / 2, 0.5, c[1 + j % 4] + 12, 58))
	# 13 nobel: fanfare.
	for i, (at, c, d) in enumerate(bars("nobel", ["D", "G", "A", "D"])):
		chord(P["tpt"], at, [c[2] + 12, c[3] + 12, c[4] + 12], 1.5, 84)
		chord(P["tpt"], at + 2, [c[2] + 12, c[3] + 12, c[4] + 12], 0.5, 74)
		chord(P["tpt"], at + 2.5, [c[2] + 12, c[3] + 12, c[4] + 12], 1.5, 80)
		chord(P["str"], at, c[1:5], d, 70)
		P["cb"].append((at, d, c[0], 70))
		P["timp"].append((at, 0.5, 38, 80))
		P["glk"].append((at, 1, c[4] + 12, 60))
	# 14 name: warm and quiet, then the bug's celesta figure one last time over a held D.
	for i, (at, c, d) in enumerate(bars("name", ["G", "D", "Bb", "D"])):
		chord(P["slow"], at, c[1:5], d, 50 - i * 2)
		chord(P["pad"], at, c[1:4], d, 40)
		P["cb"].append((at, d, c[0], 54))
		for j, n in enumerate([c[2] + 12, c[3] + 12, c[4] + 12, c[3] + 12]):
			if j < d:
				P["cel"].append((at + j, 0.9, n, 54))
	end_beat = b(total) + 4
	return s, end_beat


# ---------------------------------------------------------------- made-here effects
def oink():
	t = np.arange(int(0.22 * SR)) / SR
	f = np.interp(t, [0, 0.05, 0.22], [210, 260, 150])
	ph = np.cumsum(2 * np.pi * f / SR)
	x = sum(np.sin(k * ph) / k for k in range(1, 14))  # buzzy
	x = x * (1 + 0.6 * np.sin(2 * np.pi * 34 * t))  # snort wobble
	env = np.minimum(1, t / 0.015) * np.exp(-t * 7)
	x = np.convolve(x * env, np.ones(6) / 6, "same")
	g = np.zeros(int(0.1 * SR))
	return np.concatenate([x, g, x * 0.8])


def gulp():
	t = np.arange(int(0.16 * SR)) / SR
	f = np.interp(t, [0, 0.16], [340, 110])
	x = np.sin(np.cumsum(2 * np.pi * f / SR)) * np.minimum(1, t / 0.01) * np.exp(-t * 18)
	g = np.zeros(int(0.22 * SR))
	return np.concatenate([x, g, x * 0.9, g, x * 0.8])


def stamp():
	t = np.arange(int(0.35 * SR)) / SR
	rng = np.random.default_rng(7)
	thump = np.sin(2 * np.pi * np.interp(t, [0, 0.1], [120, 55]) * t) * np.exp(-t * 22)
	slap = rng.standard_normal(len(t)) * np.exp(-t * 60) * 0.5
	return thump + slap


MADE = {"oink": oink, "gulp": gulp, "stamp": stamp}

# (shot, phrase or None for the shot start, frame offset, sound, dB)
FX = [
	("hook", "glass", 0, "appear", -14),
	("dogma", "Stress", 0, "squeak", -16),
	("dogma", "Spicy", 0, "squeak", -16),
	("dogma", "acid", 0, "squeak", -16),
	("spiral", "kept finding", 0, "whoosh", -8),
	("laugh", None, 0, "crowd", -16),
	("thirty", "Nothing", 0, "thud", -10),
	("thirty", "threw", 0, "whoosh", -10),
	("weekend", "there it was", 0, "chime", -8),
	("rejected", None, 2, "whoosh", -10),
	("rejected", "Rejected", 0, "stamp", -4),
	("piglets", None, 6, "oink", -8),
	("piglets", "Nothing", 0, "oink", -12),
	("drink", "swallowed", 0, "bubbles", -14),
	("drink", "broth", 4, "gulp", -6),
	("sick", None, 0, "heart", -10),
	("sick", "day five", 0, "heart", -10),
	("scope", "red", 0, "boom", -12),
	("right", "right", 0, "appear", -10),
	("nobel", "Nobel", 0, "applause", -10),
	("nobel", "Nobel", 0, "chime", -10),
	("name", "half", 0, "appear", -12),
]
TICKS = [("thirty", "two days", -12, 4)]
FADE_OUT = 1.6
DUCK = -9.0
MUSIC_RMS = -21.0

norm = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())


def load(path, dur=None):
	args = ["ffmpeg", "-loglevel", "error", "-i", str(path)] + (["-t", str(dur)] if dur else []) + ["-ac", "2", "-ar", str(SR), "-f", "f32le", "-"]
	return np.frombuffer(subprocess.run(args, capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).copy()


def main():
	dest = Path(sys.argv[1])
	t = json.loads((EP / "voiceover/timings.json").read_text())
	W = json.loads((EP / "voiceover/words.json").read_text())
	shots = t["shots"]
	starts = {s_["id"]: s_["start"] for s_ in shots}
	ends = {s_["id"]: (shots[i + 1]["start"] if i + 1 < len(shots) else t["seconds"]) for i, s_ in enumerate(shots)}
	total = t["seconds"]
	n = int(total * SR)

	song, end_beat = build(starts, total)
	x = song.render(end_beat / 4 + 1, gain=0.6)
	x = x[:n] if len(x) >= n else np.pad(x, ((0, n - len(x)), (0, 0)))
	x = x / (np.sqrt(np.mean(x**2)) + 1e-9) * 10 ** (MUSIC_RMS / 20)
	x = np.tanh(x * 1.6) / 1.6

	# duck under the voice
	v, vsr = sf.read(EP / "voiceover/voiceover.wav", dtype="float32")
	if v.ndim > 1:
		v = v.mean(1)
	if vsr != SR:
		v = np.interp(np.arange(int(len(v) * SR / vsr)) * vsr / SR, np.arange(len(v)), v).astype(np.float32)
	hop = SR // 100
	lv = np.array([np.sqrt(np.mean(v[i * hop : (i + 1) * hop] ** 2)) for i in range(len(v) // hop)])
	sp = (20 * np.log10(lv + 1e-9) > -40).astype(np.float32)
	g = np.zeros_like(sp)
	cur = 0.0
	for i, s_ in enumerate(sp):
		cur += (s_ - cur) * (0.35 if s_ > cur else 0.04)
		g[i] = cur
	gain = np.pad(np.repeat(10 ** (DUCK * g / 20), hop), (0, n), constant_values=1.0)[:n]
	x *= gain[:, None]

	def at(shot, phrase, fo):
		a = starts[shot]
		if phrase:
			want = [norm(w) for w in phrase.split()]
			ws = [w for w in W if a - 0.05 <= w[0] < ends[shot]]
			for i in range(len(ws) - len(want) + 1):
				if all(norm(ws[i + k][2]) == want[k] for k in range(len(want))):
					a = ws[i][0]
					break
			else:
				raise SystemExit(f"no '{phrase}' in {shot}")
		return a + fo / 30

	def place(name, when, db, maxdur=4.0):
		if name in MADE:
			m = MADE[name]().astype(np.float32)
			c = np.stack([m, m], 1)
		else:
			c = load(SFX / f"{name}.wav", maxdur)
		c *= 10 ** ((db - 6) / 20) / (np.abs(c).max() + 1e-9)
		s0 = int(max(0, when) * SR)
		e0 = min(n, s0 + len(c))
		x[s0:e0] += c[: e0 - s0]

	for shot, phrase, fo, name, db in FX:
		place(name, at(shot, phrase, fo), db)
	for shot, phrase, fo, k in TICKS:
		a = at(shot, phrase, fo)
		for j in range(k):
			place("tick", a + j * 0.5, -14, 0.4)

	x[: int(0.25 * SR)] *= np.linspace(0, 1, int(0.25 * SR), dtype=np.float32)[:, None]
	k = int(FADE_OUT * SR)
	x[-k:] *= np.linspace(1, 0.25, k, dtype=np.float32)[:, None]  # the loop point: never silent
	x = np.clip(x, -0.98, 0.98)
	dest.parent.mkdir(parents=True, exist_ok=True)
	sf.write(dest, x, SR)
	print("wrote", dest, f"{n / SR:.1f} s", "peak", round(float(np.abs(x).max()), 2))


if __name__ == "__main__":
	main()
