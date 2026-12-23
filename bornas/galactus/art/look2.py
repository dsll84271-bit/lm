import gal, pk
b = pk.baby("you"); gb = gal.galactus_bust("gal")
svg = (f'<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">{pk.defs()}'
       f'<rect width="1920" height="1080" fill="#120e2a"/>'
       f'<g transform="translate(1150,500) scale(.8)">{gb}</g>'
       f'<g transform="translate(420,980) scale(1.6)">{b}</g></svg>')
open("look/look2.html", "w").write(f"<html><body style='margin:0'>{svg}</body></html>")
