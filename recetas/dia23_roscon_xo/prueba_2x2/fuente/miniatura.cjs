// Miniatura: fotograma 0 de una variante SIN textos (distintivo, título, subtítulo, atribución y chip), reducido a 150 px de ancho.
// uso: node miniatura.cjs <data.json de la variante> <salida.png>
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
(async () => {
  const [dataPath, out] = process.argv.slice(2);
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await pg.addInitScript(`window.RECIPE = ${fs.readFileSync(dataPath, 'utf8')};`);
  await pg.goto('file://' + path.join(__dirname, '..', '..', '..', 'plantilla', 'engine.html'));
  await pg.evaluate(() => document.fonts.ready);
  await pg.evaluate(() => { render(0); document.querySelectorAll('.scene .a, .atribRX, .tagrx').forEach(e => e.style.visibility = 'hidden'); });
  const tmp = out.replace(/\.png$/, '_1080.png');
  await pg.screenshot({ path: tmp });
  await b.close();
  require('child_process').execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', tmp, '-vf', 'scale=150:-1:flags=lanczos', out]);
  fs.unlinkSync(tmp);
})();
