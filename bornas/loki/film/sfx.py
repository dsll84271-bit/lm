"""Original sound effects, synthesised from scratch (numpy/scipy), mixed into one track.

  python sfx.py events.json out.wav
events.json: {"total": seconds, "events": [[t, kind, dur, gain_db], ...]}
Every sound is made here from noise and sine/saw waves - no samples, nothing downloaded.
"""
import json, sys
import numpy as np
import soundfile as sf
from scipy import signal

SR = 48000
RNG = np.random.default_rng(1234)


def t_(d):
    return np.arange(int(d * SR)) / SR


def noise(d):
    return RNG.standard_normal(int(d * SR))


def bp(x, lo, hi, order=2):
    b, a = signal.butter(order, [lo / (SR / 2), hi / (SR / 2)], "band")
    return signal.lfilter(b, a, x)


def lp(x, f, order=2):
    b, a = signal.butter(order, f / (SR / 2), "low")
    return signal.lfilter(b, a, x)


def hp(x, f, order=2):
    b, a = signal.butter(order, f / (SR / 2), "high")
    return signal.lfilter(b, a, x)


def norm(x, peak=0.9):
    m = np.max(np.abs(x)) or 1
    return x / m * peak


def verb(x, tail=1.2, wet=.25, hpf=200):
    ir = noise(tail) * np.exp(-t_(tail) * 5 / tail)
    ir = hp(ir, hpf)
    y = signal.fftconvolve(x, ir)[: len(x) + int(tail * SR)]
    y = y / (np.max(np.abs(y)) or 1) * np.max(np.abs(x))
    out = np.zeros(len(y)); out[: len(x)] += x
    return out * (1 - wet) + y * wet


def fade(x, a=.005, r=.05):
    n = len(x); ea, er = int(a * SR), int(r * SR)
    if ea: x[:ea] *= np.linspace(0, 1, ea)
    if er: x[-er:] *= np.linspace(1, 0, er)
    return x


# ---------------- the sounds ----------------
def whoosh(d=.9):
    t = t_(d); x = noise(d)
    env = np.sin(np.pi * np.clip(t / d, 0, 1)) ** 2.2
    # a sweeping band: filter in short blocks with a rising then falling centre
    out = np.zeros_like(x); blk = 1024
    for i in range(0, len(x), blk):
        p = i / len(x); c = 300 + 2400 * np.sin(np.pi * p)
        seg = x[max(0, i - 2048): i + blk]
        y = bp(seg, c * .6, min(c * 1.6, 20000))
        out[i: i + blk] = y[-len(x[i: i + blk]):]
    return norm(out * env, .7)


def boom(d=3.0):
    t = t_(d)
    f = 70 * np.exp(-t * 2.2) + 28
    sub = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 1.6)
    crack = lp(noise(d), 1800) * np.exp(-t * 6)
    rumble = lp(noise(d), 160, 4) * np.exp(-t * 1.1) * 3
    return norm(verb(sub * 1.2 + crack * .9 + rumble, 1.8, .3), .95)


def braam(d=3.2):
    t = t_(d); x = np.zeros_like(t)
    for f, a in ((49, 1), (49.6, .8), (98.3, .6), (73.5, .5), (147, .25)):
        x += a * signal.sawtooth(2 * np.pi * f * t + RNG.uniform(0, 6))
    env = np.minimum(t / .08, 1) * np.exp(-np.maximum(t - .25, 0) * 1.1)
    cut = 300 + 1500 * np.exp(-t * 2.5)
    y = np.zeros_like(x); blk = 2048
    for i in range(0, len(x), blk):
        seg = x[max(0, i - 4096): i + blk]
        z = lp(seg, cut[i])
        y[i: i + blk] = z[-len(x[i: i + blk]):]
    y += np.sin(2 * np.pi * 36 * t) * np.exp(-t * 1.5) * 1.5
    return norm(verb(y * env, 2.0, .3), .9)


def shot(d=1.4):
    t = t_(d)
    crack = hp(noise(d), 600) * np.exp(-t * 60)
    body = lp(noise(d), 900) * np.exp(-t * 18)
    thump = np.sin(2 * np.pi * 90 * t) * np.exp(-t * 25)
    return norm(verb(crack + body * 1.5 + thump * 1.5, 1.2, .35, 300), .85)


def volley(d=1.8):
    out = np.zeros(int(d * SR))
    for k, off in enumerate((0, .045, .11)):
        s = shot(d - off) * (1 - k * .15); i = int(off * SR)
        out[i: i + len(s)] += s[: len(out) - i]
    return norm(out, .9)


def clang(d=1.6):
    t = t_(d); x = np.zeros_like(t)
    for f, a, k in ((620, 1, 4), (1550, .7, 6), (2480, .45, 8), (3710, .3, 11), (5120, .2, 14)):
        x += a * np.sin(2 * np.pi * f * t) * np.exp(-t * k)
    x += hp(noise(d), 2000) * np.exp(-t * 80) * 1.5
    return norm(verb(x, 1.0, .25), .7)


def hiss(d=2.2):
    """Steam off hot metal: a soft breathy rush (band-limited, no fizz), a few low sizzles."""
    t = t_(d)
    env = np.minimum(t / .12, 1) * np.exp(-t * 1.6)
    x = bp(noise(d), 700, 4200) * env + lp(noise(d), 600) * env * .6
    k = max(2, int(d * 3))
    for at in RNG.uniform(0, d * .6, k):   # a few sizzle bursts, rounded off
        i = int(at * SR); n = int(.08 * SR)
        if i + n < len(x):
            x[i:i + n] += lp(noise(.08), 3000) * np.hanning(n) * RNG.uniform(.3, .7) * env[i]
    return fade(norm(lp(x, 5000), .45), .01, .3)


def shimmer(d=2.2):
    """Magic: soft bell-like partials that bloom in (smooth onsets, no clicks), in a warm room."""
    t = t_(d); x = np.zeros_like(t)
    for k in range(10):
        f = RNG.uniform(700, 2600) * (1 + t * .05)
        ph = RNG.uniform(0, 6); start = RNG.uniform(0, d * .5)
        tt = np.maximum(t - start, 0)
        e = (1 - np.exp(-tt / .04)) * np.exp(-tt * RNG.uniform(1.4, 2.6))
        x += np.sin(2 * np.pi * np.cumsum(f) / SR + ph) * e * RNG.uniform(.3, 1)
    x *= np.minimum(t / .15, 1)
    return fade(norm(lp(verb(x, 1.5, .4, 400), 6000), .4), .01, .4)


def rumble(d=3.5):
    t = t_(d)
    x = lp(noise(d), 90, 4) * 4 + np.sin(2 * np.pi * 41 * t) * .6
    x *= np.sin(np.pi * np.clip(t / d, 0, 1)) ** .8
    return norm(x, .8)


def heartbeat(d=2.4, beats=2, gap=1.05):
    t = t_(d); x = np.zeros_like(t)
    def thump(at, a):
        tt = np.maximum(t - at, 0)
        return a * np.sin(2 * np.pi * 52 * tt) * np.exp(-tt * 22) * (t >= at)
    for b in range(beats):
        x += thump(b * gap, 1) + thump(b * gap + .22, .7)
    return norm(lp(x, 200), .9)


def wind(d):
    t = t_(d); x = noise(d)
    lfo = .55 + .45 * np.sin(2 * np.pi * .23 * t + 1) * np.sin(2 * np.pi * .07 * t)
    y = bp(x, 180, 700, 3) * lfo + bp(x, 700, 1400) * lfo ** 3 * .15
    return fade(norm(lp(y, 2000), .5), .8, 1.0)


def crackle(d):
    """A fire: a low warm roar that breathes, with a few soft knocks of wood (no fizz)."""
    t = t_(d)
    flick = lp(RNG.standard_normal(len(t)), 2.5, 2)
    flick = .75 + .25 * flick / (np.max(np.abs(flick)) or 1)
    x = bp(noise(d), 70, 450, 3) * flick * 1.4
    for at in RNG.uniform(0, d, int(d * 2.5)):    # ~2.5 soft pops a second
        i = int(at * SR); n = int(.025 * SR)
        if i + n < len(x):
            x[i:i + n] += lp(noise(.025), 1800) * np.exp(-np.arange(n) / (.004 * SR)) * RNG.uniform(.4, 1.2)
    return fade(norm(lp(x, 2500), .5), .5, .8)


def drone(d):  # hell / cosmic: a low uneasy pad
    t = t_(d)
    x = sum(np.sin(2 * np.pi * f * t + RNG.uniform(0, 6)) * a for f, a in ((55, 1), (58.3, .7), (82.4, .4), (110.5, .2)))
    x += lp(noise(d), 120) * 2
    return fade(norm(x, .5), 1.0, 1.2)



def thud(d=1.2):
    """A rubber stamp hitting paper: a soft low knock and a papery slap, no ring."""
    t = t_(d)
    knock = np.sin(2 * np.pi * (110 * np.exp(-t * 9) + 55) * t) * np.exp(-t * 22)
    slap = bp(noise(d), 300, 2600) * np.exp(-t * 45)
    return fade(norm(verb(knock * 1.6 + slap, .5, .12, 250), .8), .001, .2)


def pop(d=.35):
    """A small rounded pop for things that appear on screen."""
    t = t_(d)
    f = 900 * np.exp(-t * 30) + 260
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 26)
    return fade(norm(lp(x, 3500), .5), .002, .08)


def scribble(d=1.0):
    """A marker on paper: short soft strokes of band-passed noise (kept below 3.5 kHz, no fizz)."""
    t = t_(d); x = np.zeros_like(t)
    k = 0.0
    while k < d - .12:
        n = int(RNG.uniform(.07, .16) * SR); i = int(k * SR)
        if i + n > len(x): break
        x[i:i + n] += bp(RNG.standard_normal(n), 500, 3200) * np.hanning(n) * RNG.uniform(.5, 1)
        k += n / SR + RNG.uniform(.01, .05)
    return fade(norm(lp(x, 3500), .35), .01, .1)


def rew(d=1.4):
    """Tape rewinding: a rising whirr with a little flutter, then a clunk."""
    t = t_(d)
    f = 180 + 900 * (t / d) ** 1.4
    w = signal.sawtooth(2 * np.pi * np.cumsum(f * (1 + .03 * np.sin(2 * np.pi * 13 * t))) / SR)
    w = lp(w, 2200) * np.minimum(t / .1, 1) * (1 - np.clip((t - d + .2) / .2, 0, 1))
    clunk = np.zeros_like(t); i = int((d - .18) * SR)
    c = lp(noise(.18), 900) * np.exp(-t_(.18) * 40)
    clunk[i:i + len(c)] = c[:len(t) - i]
    return fade(norm(w * .5 + clunk * 1.2, .55), .01, .05)


SOUNDS = {"thud": thud, "pop": pop, "scribble": scribble, "rew": rew, "whoosh": whoosh, "boom": boom, "braam": braam, "volley": volley, "shot": shot, "clang": clang, "hiss": hiss,
          "shimmer": shimmer, "rumble": rumble, "heartbeat": heartbeat}
BEDS = {"wind": wind, "crackle": crackle, "drone": drone}
# mix trims (dB), set from measured levels against the narration (voice RMS about -15 dBFS)
TRIM = {"shimmer": 4, "whoosh": 4, "clang": 5, "hiss": 0, "crackle": -5, "drone": -3}


def render(ev, out):
    total = ev["total"]
    mix = np.zeros(int((total + 4) * SR))
    cache = {}
    for t0, kind, dur, gain in ev["events"]:
        if kind in BEDS:
            x = BEDS[kind](dur)
        else:
            if kind not in cache:
                cache[kind] = SOUNDS[kind]()
            x = cache[kind]
        x = x * 10 ** ((gain + TRIM.get(kind, 0)) / 20)
        i = int(t0 * SR)
        n = min(len(x), len(mix) - i)
        if n > 0:
            mix[i: i + n] += x[:n]
    mix = mix[: int(total * SR)]
    pk = np.max(np.abs(mix))
    if pk > .98:
        mix *= .98 / pk
    sf.write(out, np.stack([mix, mix], 1).astype(np.float32), SR, subtype="PCM_16")
    print(f"sfx: {len(ev['events'])} events, {total:.1f}s, peak {20 * np.log10(max(pk, 1e-9)):.1f} dBFS")


if __name__ == "__main__":
    render(json.load(open(sys.argv[1])), sys.argv[2])
