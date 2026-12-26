import sp
a = sp.thor("th", x=380, y=990, pose=("rest", "rest2"), mouth="frown")
b = sp.doom("dm", x=900, y=990, pose=("rest", "out"))
c = sp.doom("ds", x=1430, y=990, stone=True, pose=("up", "up"), mouth="grimace")
d = sp.person("mum", skin="#c98d64", hair_style="bun", hair_col="#2a1c18", top="#8a3b3b", top2="#5a2424", legs="#5a3b3b", pose=("head", "head"), x=1760, y=990, scale=.6, mouth="shout")
svg = (f'<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">{sp.defs()}'
       f'<rect width="1920" height="1080" fill="#d9e4ee"/><rect y="900" width="1920" height="180" fill="#b9a68c"/>{a}{b}{c}{d}</svg>')
open("look2.html", "w").write(f"<html><body style='margin:0'>{svg}</body></html>")
