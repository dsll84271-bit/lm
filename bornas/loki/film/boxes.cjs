const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const dir = process.argv[2], out = process.argv[3];
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 2400, height: 1350 } });
  const res = {};
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.svg'))) {
    const name = f.slice(0, -4);
    const meta = JSON.parse(fs.readFileSync(path.join(dir, name + '.json')));
    await p.setContent(`<html><body style="margin:0">${fs.readFileSync(path.join(dir, f), 'utf8')}</body></html>`);
    res[name] = await p.evaluate((meta) => {
      const bb = id => { const e = document.getElementById(id); if (!e) return null; const r = e.getBoundingClientRect(); return r.width ? [r.x, r.y, r.width, r.height].map(v => Math.round(v)) : null; };
      return meta.map(m => ({ kind: m.kind, pos: bb(m.pid + '-pos'), head: bb(m.pid + '-head'),
        eyeL: bb(m.pid + '-eyeL'), eyeR: bb(m.pid + '-eyeR'), glow: bb(m.pid + '-glow') }));
    }, meta);
  }
  fs.writeFileSync(out, JSON.stringify(res));
  await b.close();
})();
