import sp2
a = sp2.person("dad", hair="spiky", hair_col="#2a1d18", beard="#4a3426", pose=("rest", "chest"), x=300, y=1060, mouth="frown", lids=.3, brow_tilt=-10, look=(.3, 0), hands=(True, True))
b = sp2.person("mum", skin="#d9a07a", hair="long", hair_col="#8a3a1c", shirt="#efe4cf", jacket="#6b4a2c", pants="#4a3a33", pose=("rest", "rest2"), x=820, y=1060, mouth="frown", lids=.25, look=(-.3, 0))
c = sp2.person("old", skin="#e8bf9c", hair="short", hair_col="#d8d2c8", beard="#e4ddd2", glasses=True, shirt="#7a8fb0", jacket="#2f2c33", pants="#2f2c33", pose=("wave", "chest"), x=1320, y=1060, mouth="smile", lids=.45, hands=(True, True))
d = sp2.person("kid", skin="#c48a62", hair="spiky", hair_col="#1d1512", shirt="#efe7d6", jacket="#7a5a3c", collar="#d9cbb0", pose=("rest", "rest"), x=1720, y=1060, scale=.78, mouth="open", lids=0, brow_tilt=12)
svg = (f'<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">{sp2.defs()}'
       f'<rect width="1920" height="1080" fill="#cfd6df"/><rect y="960" width="1920" height="120" fill="#a99a86"/>{a}{b}{c}{d}</svg>')
open("look3.html", "w").write(f"<html><body style='margin:0'>{svg}</body></html>")
