// plato_a (fotograma 0 sin texto = miniatura) y plato_b (la otra propuesta, sobre el mismo fondo)
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
(async () => { const H = path.join(__dirname, '..'), b = await chromium.launch(), pg = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await pg.addInitScript(`window.RECIPE = ${fs.readFileSync(H + '/build/data.json', 'utf8')};`); await pg.goto('file://' + path.join(H, '../plantilla/engine.html')); await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(2500);
  await pg.addStyleTag({ content: '.title,.sub,.badge,#subs{visibility:hidden!important}' });
  await pg.evaluate(() => render(0)); await pg.screenshot({ path: `${H}/control/plato_a.png` });
  await pg.evaluate(async () => { const c = document.querySelector('canvas.v'), x = c.getContext('2d'), im = new Image(); im.src = '../plato_migas/build/clips/b.png'; await im.decode(); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, 1080, 1920); x.drawImage(im, 0, 520); });
  await pg.screenshot({ path: `${H}/control/plato_b.png` }); await b.close(); })();
