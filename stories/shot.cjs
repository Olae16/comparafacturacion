// Uso: node shot.cjs <pagina.html> <salida.png>  — captura 1080×1920 con las fuentes de la plantilla.
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const [html, out] = process.argv.slice(2);
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  const errs = []; pg.on('pageerror', e => errs.push(e.message));
  await pg.goto('file://' + path.resolve(html));
  await pg.evaluate(() => document.fonts.ready);
  const over = await pg.evaluate(() => window.mide ? window.mide() : 0);
  await pg.screenshot({ path: out, type: 'png' });
  await b.close();
  if (errs.length) { console.error('errores de página:', errs); process.exit(1); }
  console.log(JSON.stringify({ overflow: over }));
})();
