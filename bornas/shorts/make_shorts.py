"""Vertical Shorts cut from the long videos: blurred fill, the frame in the middle, a headline, word captions, an end card.
  python3 make_shorts.py            -> out/<name>.mp4 for every entry in SHORTS"""
import re
import subprocess
from pathlib import Path

HERE = Path(__file__).resolve().parent
B = HERE.parent
SRC = {
    "wanda": (B / "wanda/deliver/What if Wanda was your mom.mp4", B / "wanda/deliver/wanda.srt", "WHAT IF WANDA WAS YOUR MOM?"),
    "loki": (B / "loki/deliver/What if Loki was your dad.mp4", B / "loki/deliver/loki.srt", "WHAT IF LOKI WAS YOUR DAD?"),
    "doom": (B / "doom/deliver/What if you were born as Doctor Doom (v5).mp4", B / "doom/deliver/doom.srt", "WHAT IF YOU WERE BORN\\NAS DOCTOR DOOM?"),
}
# name, source, start, end (seconds in the long video), headline
SHORTS = [
    ("wanda_1_hook", "wanda", 0.0, 30.9, "WHAT IF WANDA\\NWAS YOUR MOM?"),
    ("wanda_2_erased", "wanda", 145.7, 182.9, "YOUR MOM FORGETS\\NYOU EXIST"),
    ("wanda_3_twin", "wanda", 376.9, 416.5, "YOU HAVE A\\NSECRET TWIN?!"),
    ("wanda_4_doom", "wanda", 504.9, 537.7, "MY MOM IS MARRYING\\NDOCTOR DOOM?!"),
    ("doom_1_hook", "doom", 0.0, 33.2, "WHAT IF YOU WERE\\NDOCTOR DOOM?"),
    ("doom_2_mask", "doom", 260.9, 311.0, "HE PUT ON THE MASK\\NWHILE IT WAS RED HOT"),
    ("doom_3_devil", "doom", 410.2, 449.8, "HE FIGHTS THE DEVIL\\NEVERY SINGLE YEAR"),
    ("loki_1_hook", "loki", 0.0, 35.8, "WHAT IF LOKI\\NWAS YOUR DAD?"),
    ("loki_2_horse", "loki", 258.6, 322.6, "MY DAD GAVE BIRTH\\NTO A HORSE?!"),
    ("loki_3_ribbon", "loki", 421.0, 463.6, "THEY TIED MY BROTHER\\NWITH A RIBBON"),
    ("loki_4_quake", "loki", 644.8, 672.0, "THIS IS WHY\\NEARTHQUAKES HAPPEN"),
]
END = 2.6          # end card length
FONT = "Inter Display Black"


def srt(path):
    out = []
    for m in re.finditer(r"(\d\d):(\d\d):(\d\d),(\d+) --> (\d\d):(\d\d):(\d\d),(\d+)\n(.+?)\n\n", path.read_text() + "\n\n", re.S):
        g = m.groups()
        s = int(g[0]) * 3600 + int(g[1]) * 60 + int(g[2]) + int(g[3]) / 1000
        e = int(g[4]) * 3600 + int(g[5]) * 60 + int(g[6]) + int(g[7]) / 1000
        out.append((s, e, " ".join(g[8].split())))
    return out


def chunks(s, e, text):
    """Split a line into 1-3 word captions, timed by their share of the line's letters."""
    words, out, cur = text.split(), [], []
    for w in words:
        cur.append(w)
        if len(cur) == 3 or w[-1] in ".,?!…" or len(" ".join(cur)) > 16:
            out.append(" ".join(cur)); cur = []
    if cur:
        out.append(" ".join(cur))
    total = sum(len(c) + 1 for c in out); t = s; res = []
    for c in out:
        d = (e - s) * (len(c) + 1) / total
        res.append((t, t + d, c)); t += d
    return res


def ts(t):
    t = max(0, t); h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60
    return f"{h}:{m:02d}:{s:05.2f}"


def ass(lines, a, b, head, tagline):
    dur = b - a + END
    o = ["[Script Info]", "ScriptType: v4.00+", "PlayResX: 1080", "PlayResY: 1920", "WrapStyle: 2", "",
         "[V4+ Styles]",
         "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding",
         f"Style: Head,{FONT},88,&H00FFFFFF,&H00FFFFFF,&H002E10C8,&H002E10C8,-1,0,0,0,100,100,0,0,3,18,0,8,60,60,250,1",
         f"Style: Cap,{FONT},96,&H00FFFFFF,&H00FFFFFF,&H00000000,&H80000000,-1,0,0,0,100,100,0,0,1,9,4,2,60,60,330,1",
         f"Style: End,{FONT},92,&H0000D8FF,&H0000D8FF,&H00000000,&H00000000,-1,0,0,0,100,100,0,0,1,9,0,5,60,60,0,1",
         f"Style: End2,{FONT},60,&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,-1,0,0,0,100,100,0,0,1,7,0,5,60,60,0,1",
         "", "[Events]", "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text"]
    o.append(f"Dialogue: 0,{ts(0)},{ts(b - a)},Head,,0,0,0,,{head}")
    for s, e, text in lines:
        if e <= a or s >= b:
            continue
        for cs, ce, c in chunks(s, e, text):
            if ce <= a or cs >= b:
                continue
            o.append(f"Dialogue: 1,{ts(cs - a)},{ts(min(ce, b) - a)},Cap,,0,0,0,,{{\\fscx80\\fscy80\\t(0,90,\\fscx100\\fscy100)}}{c.upper()}")
    e0 = b - a
    o.append(f"Dialogue: 2,{ts(e0)},{ts(dur)},End,,0,0,0,,{{\\pos(540,880)\\fad(150,0)}}FULL STORY\\NON MY CHANNEL")
    o.append(f"Dialogue: 2,{ts(e0)},{ts(dur)},End2,,0,0,0,,{{\\pos(540,1130)\\fad(250,0)}}{tagline}")
    return "\n".join(o) + "\n"


def make(name, src, a, b, head):
    video, sub, tagline = SRC[src]
    out = HERE / "out"; out.mkdir(exist_ok=True)
    af = out / f"{name}.ass"
    af.write_text(ass(srt(sub), a, b, head, tagline.replace("?", "?")))
    dur = b - a + END
    fc = (f"[0:v]trim=0:{b - a:.2f},setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop_duration={END}[src];"   # the end card holds the last frame
          f"[src]split[v1][v2];"
          f"[v1]scale=-2:1920,crop=1080:1920,gblur=sigma=28,eq=brightness=-0.22[bg];"
          f"[v2]scale=1700:-2,crop=1080:ih[fg];"
          f"[bg][fg]overlay=0:(H-h)/2[m];"
          f"[m]drawbox=enable='gte(t,{b - a:.2f})':x=0:y=0:w=iw:h=ih:color=black@0.78:t=fill[d];"
          f"[d]ass='{af}'[v]")
    afl = (f"volume=enable='gte(t,{b - a + .15:.2f})':volume=0.12,"
           f"afade=t=in:st=0:d=0.15,afade=t=out:st={dur - 0.8:.2f}:d=0.8")
    cmd = ["ffmpeg", "-v", "error", "-y", "-ss", f"{a:.2f}", "-t", f"{dur:.2f}", "-i", str(video),
           "-filter_complex", fc, "-map", "[v]", "-map", "0:a", "-af", afl,
           "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-pix_fmt", "yuv420p", "-r", "30",
           "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", str(out / f"{name}.mp4")]
    subprocess.run(cmd, check=True)
    print(name, f"{dur:.1f}s")


if __name__ == "__main__":
    import sys
    for s in SHORTS:
        if len(sys.argv) < 2 or s[0] in sys.argv[1:]:
            make(*s)
