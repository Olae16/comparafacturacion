// Genera los PDF desde index.html con el Chromium de Playwright.
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch();
  const url = 'file://' + path.join(__dirname, 'index.html');
  for (const [hash, out] of [['', 'menu_semana_muestra.pdf'], ['#nevera', 'menu_nevera.pdf']]) {
    const p = await b.newPage();
    await p.goto(url + hash, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    await p.emulateMedia({ media: 'print' });
    await p.pdf({ path: path.join(__dirname, out), format: 'A4', printBackground: true, preferCSSPageSize: true });
    console.log(out);
    await p.close();
  }
  await b.close();
})();
