// imágenes sin rótulos: las dos propuestas del plato y la miniatura (node control.cjs)
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
(async () => { const b = await chromium.launch(), pg = await b.newPage({ viewport: { width: 1080, height: 1920 } }); await pg.addInitScript(`window.RECIPE = ${fs.readFileSync(__dirname + '/build/data.json', 'utf8')};`); await pg.goto('file://' + path.join(__dirname, '../plantilla/engine.html')); await pg.evaluate(() => document.fonts.ready);
  await pg.addStyleTag({ content: '.rn,.title,.sub,.badge,.chip,#subs{visibility:hidden!important}' });
  for (const [t, f] of [[0, 'miniatura.png'], [0, 'control/plato_a.png'], [2.8, 'control/plato_b.png']]) { await pg.evaluate(t => { render(t); document.querySelectorAll('.sub.hk').forEach(e => e.style.display = 'none'); }, t); await pg.screenshot({ path: __dirname + '/' + f }); } await b.close(); })();
