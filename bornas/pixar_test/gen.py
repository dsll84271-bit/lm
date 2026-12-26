"""Build the Pixar-style test shot (HyperFrames) from the cut layers.

10 s, 1920x1080: parallax camera push on the baby, wolf lunge + glowing eyes,
baby blink + tremble, whip pan to the sorcerer, live magic, rain, embers,
lightning, title slam and speech bubble.
"""
import json, random

K = 1920 / 1672          # source px -> stage px
STAGE_H = 1081
D = 10.0
rnd = random.Random(7)


def S(x, y):
    return round(x * K, 1), round(y * K, 1)


# ---- camera: (time, focus x, focus y, zoom, ease into this key)
CAM = [
    (0.0, 960, 540, 1.04, "none"),
    (3.0, 560, 640, 1.42, "sine.inOut"),
    (5.15, 600, 600, 1.48, "sine.inOut"),
    (5.75, 1420, 560, 1.50, "power3.inOut"),   # whip pan to the sorcerer
    (8.4, 1380, 600, 1.40, "sine.inOut"),
    (10.0, 960, 560, 1.06, "power2.inOut"),
]
LAYERS = {"bg": 0.55, "wolf": 0.9, "sorc": 0.95, "baby": 1.1, "fx": 1.15}


def xf(fx, fy, z, f):
    """Transform of a layer with depth factor f (origin 0 0), clamped to cover the frame."""
    zf = 1 + (z - 1) * f + (0.08 if f < 0.7 else 0.03)
    Fx = 960 + (fx - 960) * f
    Fy = 540 + (fy - 540) * f
    tx = 960 - Fx * zf
    ty = 540 - Fy * zf
    tx = min(0, max(1920 - 1920 * zf, tx))
    ty = min(0, max(1080 - STAGE_H * zf, ty))
    return round(tx, 2), round(ty, 2), round(zf, 4)


cam_js = []
for name, f in LAYERS.items():
    t0, fx, fy, z, _ = CAM[0]
    x, y, s = xf(fx, fy, z, f)
    cam_js.append(f'gsap.set("#C{name}",{{x:{x},y:{y},scale:{s},transformOrigin:"0 0"}});')
    for (ta, ax, ay, az, _), (tb, fx, fy, z, ease) in zip(CAM, CAM[1:]):
        x0, y0, s0 = xf(ax, ay, az, f)
        x, y, s = xf(fx, fy, z, f)
        cam_js.append(f'tl.fromTo("#C{name}",{{x:{x0},y:{y0},scale:{s0}}},{{x:{x},y:{y},scale:{s},duration:{tb - ta:.3f},ease:"{ease}",immediateRender:false}},{ta});')

# ---- particles (static DOM, seeded)
rain, rain_js = [], []
for i in range(70):
    x = rnd.uniform(-200, 2000)
    dur = rnd.uniform(0.45, 0.8)
    L = rnd.uniform(60, 130)
    o = rnd.uniform(.12, .35)
    rain.append(f'<div id="r{i}" class="rain" style="left:{x:.0f}px;height:{L:.0f}px;opacity:{o:.2f}"></div>')
    p = rnd.random()
    rain_js.append(f'tl.fromTo("#r{i}",{{y:{-200 + 1500 * p:.0f},x:{-160 * p:.0f}}},{{y:1300,x:-160,duration:{dur * (1 - p):.3f},ease:"none"}},0);')
    rain_js.append(f'tl.fromTo("#r{i}",{{y:-200,x:0}},{{y:1300,x:-160,duration:{dur:.3f},ease:"none",repeat:{int(D / dur) + 1},immediateRender:false}},{dur * (1 - p):.3f});')

embers, ember_js = [], []
for i in range(34):
    x = rnd.uniform(0, 900)
    dur = rnd.uniform(3.5, 6.5)
    sz = rnd.uniform(3, 8)
    embers.append(f'<div id="e{i}" class="ember" style="left:{x:.0f}px;top:1120px;width:{sz:.1f}px;height:{sz:.1f}px"></div>')
    p = rnd.random(); hh = rnd.uniform(700, 1100)
    ember_js.append(f'tl.fromTo("#e{i}",{{y:{-hh * p:.0f},opacity:{p:.2f}}},{{y:{-hh:.0f},opacity:1,duration:{dur * (1 - p):.2f},ease:"none"}},0);')
    ember_js.append(f'tl.fromTo("#e{i}",{{y:0,opacity:0}},{{y:{-hh:.0f},opacity:1,duration:{dur:.2f},ease:"none",repeat:{int(D / dur) + 1},immediateRender:false}},{dur * (1 - p):.2f});')
    ember_js.append(f'tl.fromTo("#e{i}",{{x:-{rnd.uniform(10, 40):.0f}}},{{x:{rnd.uniform(10, 40):.0f},duration:{rnd.uniform(.8, 1.6):.2f},ease:"sine.inOut",yoyo:true,repeat:{int(D / .8) + 1}}},0);')

mx, my = S(1150, 440)
sparks, spark_js = [], []
for i in range(26):
    r = rnd.uniform(25, 95)
    sz = rnd.uniform(4, 11)
    per = rnd.uniform(1.1, 2.4)
    a0 = rnd.uniform(0, 360)
    d = 1 if rnd.random() < .7 else -1
    sparks.append(f'<div id="so{i}" class="orb" style="left:{mx}px;top:{my + rnd.uniform(-30, 30):.0f}px"><div id="si{i}" class="spark" style="transform:translateX({r:.0f}px);width:{sz:.1f}px;height:{sz:.1f}px"></div></div>')
    spark_js.append(f'tl.fromTo("#so{i}",{{rotation:{a0:.0f}}},{{rotation:{a0 + d * 360 * D / per:.0f},duration:{D},ease:"none"}},0);')
    spark_js.append(f'tl.fromTo("#si{i}",{{opacity:.2}},{{opacity:1,duration:{rnd.uniform(.15, .4):.2f},yoyo:true,repeat:{rnd.randint(25, 40)},ease:"sine.inOut"}},0);')

# ---- face / eye rigs (stage px)
eL, eR = S(352, 590), S(522, 577)
wL, wR = S(608, 235), S(810, 265)

html = f"""<!doctype html>
<html lang="en"><head><meta charset="UTF-8"/><meta name="viewport" content="width=1920, height=1080"/>
<script src="assets/gsap.min.js"></script>
<style>
*{{margin:0;padding:0;box-sizing:border-box}}
html,body{{width:1920px;height:1080px;overflow:hidden;background:#000}}
#root{{position:relative;width:1920px;height:1080px;overflow:hidden;background:#05080a;font-family:Montserrat,sans-serif}}
.cam{{position:absolute;left:0;top:0;width:1920px;height:{STAGE_H}px}}
.in{{position:absolute;inset:0}}
.in img{{position:absolute;left:0;top:0;width:1920px;height:{STAGE_H}px}}
.rain{{position:absolute;top:0;width:2px;background:linear-gradient(#cfe8ff00,#cfe8ffcc);transform:rotate(7deg)}}
.ember{{position:absolute;border-radius:50%;background:#ffb45a;box-shadow:0 0 10px 3px #ff5a1f}}
.orb{{position:absolute;width:0;height:0}}
.spark{{position:absolute;left:0;top:0;border-radius:50%;background:#d8ffd0;box-shadow:0 0 10px 4px #39ff5a,0 0 26px 8px #0f9d2a}}
.glow{{position:absolute;border-radius:50%;mix-blend-mode:screen;pointer-events:none}}
.lid{{position:absolute;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;transform-origin:50% 0;overflow:hidden;
  background:linear-gradient(#f0b08e,#e9a07c 55%,#d4845f 88%,#9a5038);filter:blur(1.2px);
  box-shadow:0 0 6px 3px #e8a07c99}}
.lid:after{{content:"";position:absolute;left:4%;right:4%;bottom:6%;height:16%;border-bottom:5px solid #2a140e;border-radius:0 0 50% 50%}}
#flash{{position:absolute;inset:0;background:radial-gradient(70% 60% at 70% 20%,#e6f2ff,#9cc4ff55 60%,#0000);mix-blend-mode:screen}}
#vig{{position:absolute;inset:0;background:radial-gradient(120% 100% at 50% 50%,#0000 55%,#000a 100%)}}
#title{{position:absolute;left:0;right:0;top:40px;text-align:center;font-weight:900;font-size:150px;letter-spacing:2px;
  color:#62ff1a;-webkit-text-stroke:10px #050505;paint-order:stroke fill;text-shadow:0 10px 0 #000,0 0 40px #39ff5a88}}
#bub{{position:absolute;left:1035px;top:205px;width:330px;padding:26px 30px;background:#fff;border-radius:50%/44%;
  border:6px solid #111;font-weight:800;font-size:46px;line-height:1.05;text-align:center;color:#111;transform-origin:85% 95%}}
#bub:after{{content:"";position:absolute;right:20px;bottom:-34px;border:22px solid transparent;border-top:40px solid #111;transform:rotate(-28deg)}}
</style></head><body>
<div id="root" data-composition-id="pixartest" data-width="1920" data-height="1080" data-duration="{D}">
 <div id="Cbg" class="cam"><div id="Ibg" class="in"><img src="assets/img/bg.jpg" alt=""/>
   <div id="castle" class="glow" style="left:{S(1060,560)[0]}px;top:{S(1060,560)[1]}px;width:300px;height:180px;background:radial-gradient(#ffd36a88,#0000 70%)"></div>
   <div id="flashbg" class="in" style="background:linear-gradient(#bcd7ff,#0000 70%);mix-blend-mode:screen;opacity:0"></div>
 </div></div>
 <div id="Cwolf" class="cam"><div id="Iwolf" class="in"><div id="Jwolf" class="in"><img src="assets/img/wolf.png" alt=""/></div>
   <div id="wgL" class="glow" style="left:{wL[0] - 55}px;top:{wL[1] - 40}px;width:110px;height:80px;background:radial-gradient(#ffe95acc,#ffb00055 45%,#0000 70%)"></div>
   <div id="wgR" class="glow" style="left:{wR[0] - 45}px;top:{wR[1] - 34}px;width:90px;height:68px;background:radial-gradient(#ffe95acc,#ffb00055 45%,#0000 70%)"></div>
 </div></div>
 <div id="Csorc" class="cam"><div id="Isorc" class="in"><img src="assets/img/sorc.png" alt=""/><img id="magic" src="assets/img/magic.png" alt=""/>
   <div id="mglow" class="glow" style="left:{mx - 190}px;top:{my - 150}px;width:380px;height:300px;background:radial-gradient(#7dff8aaa,#1fd94455 40%,#0000 70%)"></div>
   {''.join(sparks)}
 </div></div>
 <div id="Cbaby" class="cam"><div id="Ibaby" class="in"><img src="assets/img/baby.png" alt=""/>
   <div id="lidL" class="lid" style="left:{eL[0] - 66}px;top:{eL[1] - 62}px;width:132px;height:122px"></div>
   <div id="lidR" class="lid" style="left:{eR[0] - 50}px;top:{eR[1] - 50}px;width:100px;height:98px"></div>
 </div></div>
 <div id="Cfx" class="cam"><div class="in">{''.join(embers)}{''.join(rain)}</div></div>
 <div id="flash" style="opacity:0"></div>
 <div id="vig"></div>
 <div id="title-c" class="clip" data-start="0.6" data-duration="9.4" data-track-index="2" style="position:absolute;inset:0;z-index:20"><div id="title">MY BROTHER?!</div></div>
 <div id="bub-c" class="clip" data-start="5.85" data-duration="3.0" data-track-index="3" style="position:absolute;inset:0;z-index:21"><div id="bub">Be nice.<br/>He bites.</div></div>
</div>
<script>
const tl = gsap.timeline({{paused:true}});
{chr(10).join(cam_js)}
// breathing / idle
tl.fromTo("#Iwolf",{{scale:1}},{{scale:1.012,duration:1.6,yoyo:true,repeat:6,ease:"sine.inOut",transformOrigin:"35% 100%"}},0);
tl.fromTo("#Jwolf",{{scale:1,x:0,y:0}},{{scale:1.06,x:40,y:-10,duration:.35,ease:"back.out(3)",transformOrigin:"35% 100%",immediateRender:false}},3.05);
tl.fromTo("#Jwolf",{{scale:1.06,x:40,y:-10}},{{scale:1,x:0,y:0,duration:1.2,ease:"sine.inOut",transformOrigin:"35% 100%",immediateRender:false}},3.5);
tl.fromTo("#Isorc",{{rotation:-.4}},{{rotation:.5,duration:2.2,yoyo:true,repeat:4,ease:"sine.inOut",transformOrigin:"78% 100%"}},0);
tl.fromTo("#Ibaby",{{rotation:0}},{{rotation:1.4,duration:.07,yoyo:true,repeat:9,ease:"none",transformOrigin:"26% 95%"}},3.1);
tl.fromTo("#Ibaby",{{scaleY:1}},{{scaleY:1.012,duration:1.1,yoyo:true,repeat:8,ease:"sine.inOut",transformOrigin:"26% 100%"}},0);
// blinks
gsap.set(["#lidL","#lidR"],{{scaleY:0,transformOrigin:"50% 0"}});
for (const t of [1.7,4.6,7.9]) {{
  tl.fromTo(["#lidL","#lidR"],{{scaleY:0}},{{scaleY:1,duration:.07,ease:"power1.in",immediateRender:false}},t);
  tl.fromTo(["#lidL","#lidR"],{{scaleY:1}},{{scaleY:0,duration:.11,ease:"power1.out",immediateRender:false}},t+.11);
}}
// eyes, magic, castle
tl.fromTo(["#wgL","#wgR"],{{opacity:.35}},{{opacity:1,duration:.9,yoyo:true,repeat:10,ease:"sine.inOut"}},0);
tl.fromTo(["#wgL","#wgR"],{{scale:1}},{{scale:1.6,duration:.2,immediateRender:false}},3.05);
tl.fromTo(["#wgL","#wgR"],{{scale:1.6}},{{scale:1,duration:.8,immediateRender:false}},3.3);
tl.fromTo("#magic",{{opacity:.75}},{{opacity:1,duration:.5,yoyo:true,repeat:19,ease:"sine.inOut"}},0);
tl.fromTo("#mglow",{{scale:.85,opacity:.6}},{{scale:1.15,opacity:1,duration:.7,yoyo:true,repeat:13,ease:"sine.inOut"}},0);
tl.fromTo("#castle",{{opacity:.5}},{{opacity:1,duration:.23,yoyo:true,repeat:42,ease:"rough"}},0);
{chr(10).join(spark_js)}
{chr(10).join(ember_js)}
{chr(10).join(rain_js)}
// lightning
for (const [t,a,b] of [[6.9,0,.85],[7.0,.85,0],[7.1,0,.55],[7.3,.55,0]]) {{ tl.fromTo(["#flash","#flashbg"],{{opacity:a}},{{opacity:b,duration:t>=7.3?.35:.06,immediateRender:false}},t); }}
// title + bubble
tl.fromTo("#title",{{scale:2.4,opacity:0,y:-40}},{{scale:1,opacity:1,y:0,duration:.32,ease:"back.out(2.2)"}},0.6);
tl.fromTo("#title",{{scale:1}},{{scale:1.06,duration:.12,yoyo:true,repeat:1,immediateRender:false}},3.05);
tl.fromTo("#bub",{{scale:0,rotation:-8}},{{scale:1,rotation:0,duration:.35,ease:"back.out(2.6)"}},5.85);
tl.fromTo("#bub",{{scale:1}},{{scale:0,duration:.2,ease:"power2.in",immediateRender:false}},8.6);
window.__timelines = window.__timelines || {{}};
window.__timelines["pixartest"] = tl;
</script></body></html>
"""
open("shot/index.html", "w").write(html)
print("ok", len(html))
