// node render.js <outdir> : writes <key>.png (512x512) for every glyph, plus sheet.png
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const glyphs = require('./glyphs.js');
const out = process.argv[2];
fs.mkdirSync(out, { recursive: true });
const svg = ({ accent, svg }) => `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
<defs>
  <radialGradient id="bg" cx="50%" cy="42%" r="70%"><stop offset="0" stop-color="#2a1a63"/><stop offset="0.6" stop-color="#140c35"/><stop offset="1" stop-color="#07041a"/></radialGradient>
  <linearGradient id="rg" x1="0" x2="1"><stop offset="0" stop-color="#3cffdc"/><stop offset="1" stop-color="#ff4fd8"/></linearGradient>
  <filter id="glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</defs>
<rect width="512" height="512" fill="url(#bg)"/>
<circle cx="256" cy="256" r="236" fill="none" stroke="${accent}" stroke-opacity="0.55" stroke-width="6" filter="url(#glow)"/>
${svg}
</svg>`;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 512, height: 512 }, deviceScaleFactor: 1 });
  for (const [k, g] of Object.entries(glyphs)) {
    await p.setContent(`<body style="margin:0">${svg(g)}</body>`);
    await p.locator('svg').screenshot({ path: path.join(out, k + '.png') });
  }
  // contact sheet, with each icon also shown in the circle Play uses for toasts
  const keys = Object.keys(glyphs);
  await p.setViewportSize({ width: 7 * 170, height: Math.ceil(keys.length / 7) * 190 });
  await p.setContent(`<body style="margin:0;background:#222;display:flex;flex-wrap:wrap;font:12px sans-serif;color:#ccc">${keys.map(k =>
    `<div style="width:170px;height:190px;text-align:center"><img src="data:image/png;base64,${fs.readFileSync(path.join(out, k + '.png')).toString('base64')}" style="width:150px;border-radius:50%;margin-top:6px"><div>${k}</div></div>`).join('')}</body>`);
  await p.screenshot({ path: path.join(path.dirname(out), 'sheet.png') });
  await b.close();
})();
