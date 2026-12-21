// Capturas de control del móvil (esquema de la semana) a 360 y 390 px. Uso: node capturas.cjs
const { chromium } = require('playwright'); const path = require('path');
(async () => { const b = await chromium.launch();
  for (const w of [360, 390]) {
    const p = await b.newPage({ viewport: { width: w, height: 800 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    await p.goto('file://' + path.join(__dirname, 'index.html')); await p.waitForTimeout(500);
    const r = await p.evaluate(() => { const e = document.querySelector('#esquema'); window.scrollTo(0, 0); return e.getBoundingClientRect().top; });
    await p.screenshot({ path: path.join(__dirname, 'control', `movil_${w}_inicio.png`) });
    const el = await p.$('#semana'); await el.screenshot({ path: path.join(__dirname, 'control', `movil_${w}_esquema.png`) });
    // comprobación: ninguna etiqueta se monta encima del nombre del plato
    const solapes = await p.evaluate(() => { let n = 0; document.querySelectorAll('#semana .fila').forEach(f => {
      const pl = f.querySelector('.pl').getBoundingClientRect();
      f.querySelectorAll('.tag').forEach(t => { const r = t.getBoundingClientRect();
        if (r.left < pl.right && r.right > pl.left && r.top < pl.bottom && r.bottom > pl.top) n++; }); }); return n; });
    const ancho = await p.evaluate(() => document.documentElement.scrollWidth);
    console.log(`${w}px: etiquetas solapadas=${solapes}, ancho de página=${ancho}`);
    await p.close(); }
  await b.close(); })();
