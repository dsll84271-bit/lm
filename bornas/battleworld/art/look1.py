import sp
a = sp.person("dad", hair_style="messy", beard="#5a3a2a", pose=("rest", "wave"), x=330, y=980, mouth="grin")
b = sp.person("mum", skin="#c98d64", hair_style="bun", hair_col="#2a1c18", top="#8a3b3b", top2="#5a2424", legs="#5a3b3b",
              pose=("head", "head"), x=820, y=980, mouth="open")
c = sp.person("kid", skin="#f3d2b5", hair_style="short", hair_col="#d9a441", top="#3f6fb0", top2="#26467a", pose=("pray", "pray"), x=1260, y=980, scale=.8, mouth="o")
d = sp.baby("bb", x=1640, y=860)
svg = (f'<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">{sp.defs()}'
       f'<rect width="1920" height="1080" fill="#d9e4ee"/><rect y="900" width="1920" height="180" fill="#b9a68c"/>{a}{b}{c}{d}</svg>')
open("look1.html", "w").write(f"<html><body style='margin:0'>{svg}</body></html>")
