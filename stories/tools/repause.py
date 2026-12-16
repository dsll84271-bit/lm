"""Resets every pause in a narration to a natural length, based on the punctuation before it.

Finds the gaps between words (faster-whisper word timestamps), then rebuilds the audio with each
gap set to a human-like length: comma ~0.2 s, sentence ~0.4 s, question ~0.5 s, "…" or before a
short punchline ~0.6 s, end of a thought ~0.75 s, with small random variation. Words are untouched.

  python repause.py in.wav out.wav [report.txt] [script.txt]
If the script text is given, punctuation comes from the script (it knows the intended beats),
not from the transcription.
"""
import random, re, subprocess, sys, tempfile
import numpy as np, soundfile as sf
from faster_whisper import WhisperModel

src, dst = sys.argv[1], sys.argv[2]
a, sr = sf.read(src, dtype="float32")
if a.ndim > 1: a = a.mean(1)
with tempfile.NamedTemporaryFile(suffix=".wav") as t:
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", src, "-ar", "16000", "-ac", "1", t.name], check=True)
    a16, _ = sf.read(t.name, dtype="float32")
m = WhisperModel("small.en", compute_type="int8")
segs, _ = m.transcribe(a16, beam_size=5, vad_filter=False, word_timestamps=True)
words = [w for s in segs for w in s.words]
punct = [w.word for w in words]
if len(sys.argv) > 4:
    import difflib
    norm = lambda x: re.sub(r"[^a-z0-9']", "", x.lower())
    sw = open(sys.argv[4]).read().split()
    sm = difflib.SequenceMatcher(a=[norm(w.word) for w in words], b=[norm(x) for x in sw], autojunk=False)
    for blk in sm.get_matching_blocks():
        for k in range(blk.size):
            punct[blk.a + k] = sw[blk.b + k]
rng = random.Random(7)

def target(prev, nxt):
    p = prev.strip(); n = nxt.strip()
    short_next = len(n.split()) <= 2 and n[:1].isupper()
    if p.lower().strip(".,!?") in ("yeah", "okay", "ok", "so", "well"): base = 0.28   # quick lead-in word
    elif p.endswith(("…", "...")): base = 0.45
    elif p.endswith("?"): base = 0.5
    elif p.endswith((".", "!")): base = 0.52 if short_next else 0.4
    elif p.endswith((",", ";", ":", "—")): base = 0.2
    else: base = 0.14
    return min(0.85, base * rng.uniform(0.85, 1.15))

PAD = int(0.06 * sr)  # keep word tails and breaths
out, cur, rep = [], 0, []
for i, (w, nx) in enumerate(zip(words, words[1:])):
    g0, g1 = int(w.end * sr), int(nx.start * sr)
    if g1 - g0 < int(0.12 * sr): continue          # no real pause here
    keep_end = min(g0 + PAD, g1); keep_start = max(g1 - PAD, keep_end)
    want = target(punct[i], punct[i + 1])
    fill = max(0, int(want * sr) - (keep_end - g0) - (g1 - keep_start))
    out += [a[cur:keep_end], np.zeros(fill, np.float32)]; cur = keep_start
    rep.append(f"{w.end:6.2f}s  {punct[i]:>14} | {punct[i+1]:<14} {(g1-g0)/sr:4.2f}s -> {want:4.2f}s")
out.append(a[cur:])
sf.write(dst, np.concatenate(out), sr)
if len(sys.argv) > 3: open(sys.argv[3], "w").write("\n".join(rep) + "\n")
print("\n".join(rep))
