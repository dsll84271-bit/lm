import sp2
a = sp2.thor("th", x=420, y=1060, pose=("rest", "rest2"))
b = sp2.baby("bb", x=900, y=800, mouth="cry", lids=0)
c = sp2.G(None, sp2.doom_statue("ds", 520), tf="translate(1480,1060)")
svg = (f'<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">{sp2.defs()}'
       f'<rect width="1920" height="1080" fill="#cfd6df"/>{c}{a}{b}</svg>')
open("look4.html", "w").write(f"<html><body style='margin:0'>{svg}</body></html>")
