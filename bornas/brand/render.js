// Renders banner.html to banner.png (2560x1440) and a preview of what each device shows.
const { chromium } = require('playwright');
const path = require('path');
const dir = __dirname;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 2560, height: 1440 }, deviceScaleFactor: 1 });
  await p.goto('file://' + path.join(dir, 'banner.html'));
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(300);
  await p.screenshot({ path: path.join(dir, 'banner.png') });
  // previews: desktop 2560x423, tablet 1855x423, mobile 1546x423 (all centred)
  const crops = { desktop: 2560, tablet: 1855, mobile: 1546 };
  for (const [k, w] of Object.entries(crops)) {
    await p.screenshot({ path: path.join(dir, `preview_${k}.png`), clip: { x: (2560 - w) / 2, y: 508.5, width: w, height: 423 } });
  }
  await b.close();
})();
