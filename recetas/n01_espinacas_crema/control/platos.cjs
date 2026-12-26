// las dos propuestas del plato, sin texto (fotograma 0 y ración servida) → control/plato_a.png, plato_b.png
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
(async () => { const H = path.join(__dirname, '..'), b = await chromium.launch(), pg = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await pg.addInitScript(`window.RECIPE = ${fs.readFileSync(H + '/build/data.json', 'utf8')};`); await pg.goto('file://' + path.join(H, '../plantilla/engine.html')); await pg.evaluate(() => document.fonts.ready);
  await pg.addStyleTag({ content: '.a,#subs{visibility:hidden!important}' });
  for (const [n, t] of [['plato_a', 0], ['plato_b', 2.4]]) { await pg.evaluate(t => render(t), t); await pg.screenshot({ path: `${H}/control/${n}.png` }); } await b.close(); })();
