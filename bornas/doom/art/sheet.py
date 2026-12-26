from kit import *
b = sky("#d8e6ee", "#f2efe6", "s")
for i, (age, ex) in enumerate([(0, "neutral"), (4, "smile"), (11, "sad"), (16, "determined"), (19, "angry")]):
    b += victor(age, ex, 230 + i * 400, 330, 1.0)
b += victor(19, "shock", 230, 1000, .9, scar=True) + victor(19, "neutral", 600, 1000, .9, bandage=True)
b += doom(1000, 980, .55) + mother(1380, 980, .8) + father(1640, 980, .8) + valeria(1880, 990, .8) + boris(2120, 980, .8)
open("sheet.svg", "w").write(svg(b))
b2 = sky("#d8e6ee", "#f2efe6", "s") + reed(300, 400, 1) + king(700, 400, 1) + monk(1100, 400, 1) + soldier(1500, 400, 1) + doom(2000, 500, .8, glow=True, full=True)
open("sheet2.svg", "w").write(svg(b2))
