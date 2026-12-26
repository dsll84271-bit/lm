import pk
body = pk.baby("you")
svg = (f'<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">{pk.defs()}'
       f'<rect width="1920" height="1080" fill="#1b1638"/>'
       f'<g transform="translate(560,960) scale(2.2)">{body}</g>'
       f'<g transform="translate(1400,900) scale(1.2)">{body.replace("id=\"you-","id=\"y2-").replace("url(#you-","url(#y2-")}</g></svg>')
open("look/look1.html", "w").write(f"<html><body style='margin:0'>{svg}</body></html>")
