// Fits the AI-generated art (ai/source.png) into a YouTube banner (2560x1440):
// the whole art sits inside the phone-safe width (1546) with its characters in the 423px strip
// every device shows; a blurred, enlarged copy fills the desktop and TV edges; the title goes in the burst.
const { chromium } = require('playwright');
const path = require('path');
const dir = __dirname;
const src = 'file://' + path.join(dir, 'ai', 'source.png');
const fonts = 'file://' + path.resolve(dir, '..', 'doom', 'film', 'assets', 'fonts');
const S = 0.935, IW = 1672 * S, IH = 941 * S;          // art size on the canvas
const X = (2560 - IW) / 2, Y = 720 - 545 * S;           // art row 545 (character middle) on the strip's centre
const cx = X + 836 * S, cy = Y + 468 * S;               // centre of the empty burst
// sparkles in the art's style, for the margins the art does not cover (desktop sides, TV top and bottom)
let seed = 5; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
let stars = '';
for (let i = 0; i < 140; i++) {
  const x = rnd() * 2560, y = rnd() * 1440;
  if (x > X + 40 && x < X + IW - 40 && y > Y + 40 && y < Y + IH - 40) continue;
  const r = rnd() < .12 ? 14 + rnd() * 8 : 2 + rnd() * 3, c = rnd() < .08 ? '#c8102e' : '#f1d9a6';
  stars += r > 10 ? `<path d="M${x},${y - r} Q${x + r * .15},${y - r * .15} ${x + r},${y} Q${x + r * .15},${y + r * .15} ${x},${y + r} Q${x - r * .15},${y + r * .15} ${x - r},${y} Q${x - r * .15},${y - r * .15} ${x},${y - r} Z" fill="${c}"/>`
                  : `<circle cx="${x}" cy="${y}" r="${r / 2}" fill="${c}" opacity="${.4 + rnd() * .5}"/>`;
}
const haze = [[X + 40, 640, '#8a0d1c'], [X + IW - 40, 600, '#8a0d1c'], [X + 60, 860, '#6a0a15'], [X + IW - 60, 860, '#6a0a15']]
  .map(([x, y, c]) => `<ellipse cx="${x}" cy="${y}" rx="420" ry="190" fill="${c}" opacity=".3" filter="url(#soft)"/>`).join('');
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Typewriter;src:url("${fonts}/typewriter.woff2")}
body{margin:0;width:2560px;height:1440px;overflow:hidden;background:#070405;position:relative}
svg{position:absolute;left:0;top:0}
.art{position:absolute;left:${X}px;top:${Y}px;width:${IW}px;height:${IH}px;background:url("${src}") 0 0/100% 100%;
 -webkit-mask-image:linear-gradient(90deg,transparent 0,#000 7%,#000 93%,transparent 100%),linear-gradient(0deg,transparent 0,#000 10%,#000 90%,transparent 100%);
 -webkit-mask-composite:source-in;mask-composite:intersect}
.t1{font-family:Inter;font-weight:900;font-size:96px;letter-spacing:-1px}
.t2{font-family:Inter;font-weight:900;font-size:150px;letter-spacing:5px}
.t3{font-family:Typewriter;font-size:27px;letter-spacing:4px}
</style></head><body>
<svg width="2560" height="1440"><defs><filter id="soft" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="110"/></filter></defs>${haze}${stars}</svg>
<div class="art"></div>
<svg width="2560" height="1440" viewBox="0 0 2560 1440">
 <text x="${cx + 6}" y="${cy - 34 + 6}" text-anchor="middle" class="t1" fill="#000">LORE FROM</text>
 <text x="${cx}" y="${cy - 34}" text-anchor="middle" class="t1" fill="#f4e9d3" stroke="#000" stroke-width="6" paint-order="stroke">LORE FROM</text>
 <text x="${cx + 9}" y="${cy + 112 + 9}" text-anchor="middle" class="t2" fill="#000">ZERO</text>
 <text x="${cx}" y="${cy + 112}" text-anchor="middle" class="t2" fill="#c8102e" stroke="#f4e9d3" stroke-width="7" paint-order="stroke">ZERO</text>
 <text x="${cx}" y="${cy + 168}" text-anchor="middle" class="t3" fill="#f4e9d3" stroke="#000" stroke-width="7" paint-order="stroke">EVERY FICTIONAL WORLD</text>
</svg></body></html>`;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 2560, height: 1440 }, deviceScaleFactor: 1 });
  require('fs').writeFileSync(path.join(dir, 'ai', 'banner.html'), html);
  await p.goto('file://' + path.join(dir, 'ai', 'banner.html'), { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
  await p.screenshot({ path: path.join(dir, 'banner_ai.jpg'), type: 'jpeg', quality: 92 });
  for (const [k, w] of Object.entries({ desktop: 2560, mobile: 1546 }))
    await p.screenshot({ path: path.join(dir, `ai/preview_${k}.png`), clip: { x: (2560 - w) / 2, y: 508.5, width: w, height: 423 } });
  await b.close();
})();
