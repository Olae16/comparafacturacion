// Prueba en móvil emulado (Chromium de Playwright con los perfiles iPhone 13 y Pixel 7):
//  1) botón de WhatsApp: el enlace lleva solo lo que falta (ni lo comprado ni lo «ya lo tengo»)
//  2) «Léemelo»: (a) con la voz real del navegador; (b) con speechSynthesis espiado y una lista de
//     voces simulada, para comprobar que se pide voz es-ES y el texto del paso.
// Uso: node prueba_movil.cjs   (sale con código 1 si algo falla)
const { chromium, devices } = require('playwright'); const path = require('path');
const URL = 'file://' + path.join(__dirname, 'index.html');
let fallos = 0; const ok = (c, m) => { console.log((c ? '  ✓ ' : '  ✗ ') + m); if (!c) fallos++; };
const ESPIA = () => {
  window.__dichos = [];
  class U { constructor(t){ this.text = t; this.lang = ''; this.voice = null; this.rate = 1; } }
  window.SpeechSynthesisUtterance = U;
  const vs = [{ name: 'English', lang: 'en-US' }, { name: 'Español (México)', lang: 'es-MX' }, { name: 'Español (España)', lang: 'es-ES' }];
  const ss = { speaking: false, pending: false, getVoices: () => vs, cancel(){}, speak(u){ window.__dichos.push({ text: u.text, lang: u.lang, voz: u.voice && u.voice.lang, rate: u.rate }); },
    addEventListener(){}, removeEventListener(){} };
  Object.defineProperty(window, 'speechSynthesis', { value: ss, configurable: true });
};
(async () => {
  const b = await chromium.launch();
  for (const nombre of ['iPhone 13', 'Pixel 7']) {
    const d = { ...devices[nombre] }; delete d.defaultBrowserType;
    console.log(`\n== ${nombre} (${d.viewport.width}×${d.viewport.height}, ${d.userAgent.includes('iPhone') ? 'UA de Safari iOS' : 'UA de Chrome Android'}; motor: Chromium)`);
    for (const modo of ['real', 'espiado']) {
      const ctx = await b.newContext({ ...d, locale: 'es-ES' });
      if (modo === 'espiado') await ctx.addInitScript(ESPIA);
      // wa.me no se abre de verdad: se intercepta y se contesta con una página vacía para leer la URL
      let pedidoWa = null;
      await ctx.route('https://wa.me/**', r => { pedidoWa = r.request().url(); r.fulfill({ status: 200, contentType: 'text/html', body: 'wa.me (simulado)' }); });
      const errores = [];
      const p = await ctx.newPage();
      p.on('pageerror', e => errores.push('pageerror: ' + e.message));
      p.on('console', m => { if (m.type() === 'error') errores.push('console: ' + m.text()); });
      p.on('requestfailed', r => { if (!r.url().startsWith('data:')) errores.push('petición fallida: ' + r.url()); });
      const externas = []; p.on('request', r => { const u = r.url(); if (!/^(file|data|blob|about):/.test(u)) externas.push(u); });
      await p.goto(URL); await p.waitForTimeout(400);
      if (modo === 'real') {
        // ---- WhatsApp ----
        await p.locator('.personas .btn[data-p="2"]').tap();
        const base = decodeURIComponent((await p.getAttribute('#wa', 'href')).replace('https://wa.me/?text=', ''));
        const items = await p.$$eval('#lista-compra .item', els => els.map(e => ({ id: e.dataset.id, basico: !!e.querySelector('.tengo') })));
        const comprado = items.find(i => !i.basico), tengo = items.find(i => i.basico);
        await p.locator(`#lista-compra .item[data-id="${comprado.id}"] input`).tap();
        await p.locator(`#lista-compra .item[data-id="${tengo.id}"] .tengo`).tap();
        const href = await p.getAttribute('#wa', 'href');
        const txt = decodeURIComponent(href.replace('https://wa.me/?text=', ''));
        ok(href.startsWith('https://wa.me/?text='), 'el enlace es https://wa.me/?text=…');
        ok(txt.startsWith('Lista de la compra · El menú de la semana (para 2)'), 'el texto empieza con la cabecera «(para 2)»');
        const nom = id => id.split('|')[0];
        ok(!txt.includes(nom(comprado.id) + ':'), `lo marcado como comprado no sale («${nom(comprado.id)}»)`);
        ok(!txt.includes(nom(tengo.id) + ':'), `lo marcado «ya lo tengo» no sale («${nom(tengo.id)}»)`);
        const faltan = items.filter(i => i !== comprado && i !== tengo).every(i => txt.includes('☐ ' + nom(i.id) + ':'));
        ok(faltan, `salen las otras ${items.length - 2} líneas (${base.split('☐').length - 1} antes de marcar)`);
        ok(txt.includes('Palometa en rodajas, sin piel: 300 g'), 'la palometa sale con 300 g para 2');
        await p.locator('.personas .btn[data-p="4"]').tap();
        const t4 = decodeURIComponent((await p.getAttribute('#wa', 'href')).replace('https://wa.me/?text=', ''));
        ok(t4.includes('(para 4)') && t4.includes('Palometa en rodajas, sin piel: 600 g'), 'al pasar a 4 el texto cambia (palometa 600 g)');
        const hrefAhora = await p.getAttribute('#wa', 'href');
        const [nueva] = await Promise.all([ctx.waitForEvent('page', { timeout: 5000 }).catch(() => null), p.locator('#wa').tap()]);
        if (nueva) { await nueva.waitForLoadState().catch(() => {});
          ok(pedidoWa === hrefAhora, `al tocar el botón se abre una pestaña nueva que pide exactamente ese enlace (${(pedidoWa || 'nada').length} caracteres)`); await nueva.close(); }
        else ok(false, 'al tocar el botón no se abrió pestaña nueva');
        console.log('    (muestra del mensaje) ' + txt.split('\n').slice(0, 5).join(' / '));
      }
      // ---- Léemelo ----
      await p.locator('[data-cocina="3"]').first().scrollIntoViewIfNeeded();
      await p.locator('[data-cocina="3"]').first().tap();
      await p.locator('#ck-s').tap(); // paso 1
      const visible = await p.isVisible('#ck-l');
      ok(visible, `[${modo}] el botón «Léemelo» se ve en el modo cocina`);
      if (modo === 'real') {
        const info = await p.evaluate(() => ({ hay: 'speechSynthesis' in window, voces: speechSynthesis.getVoices().map(v => v.lang + ' ' + v.name) }));
        await p.locator('#ck-l').tap(); await p.waitForTimeout(600);
        await p.waitForTimeout(1500);
        const est = await p.evaluate(() => ({ speaking: speechSynthesis.speaking, pending: speechSynthesis.pending, boton: document.querySelector('#ck-l').textContent }));
        console.log(`    speechSynthesis: ${info.hay ? 'existe' : 'NO existe'}; voces instaladas: ${info.voces.length}${info.voces.length ? ' (' + info.voces.filter(v => v.startsWith('es')).join(', ') + ')' : ''}; tras tocar: speaking=${est.speaking}, pending=${est.pending}; botón: «${est.boton}»`);
        ok(info.hay, '[real] el navegador tiene speechSynthesis');
      } else {
        await p.locator('#ck-l').tap(); await p.waitForTimeout(200);
        const d2 = await p.evaluate(() => window.__dichos);
        const paso1 = await p.evaluate(() => document.querySelector('#ck-p').textContent);
        ok(d2.length === 1, `[espiado] speechSynthesis.speak() llamado ${d2.length} vez`);
        ok(d2[0] && d2[0].lang === 'es-ES', `[espiado] utterance.lang = ${d2[0] && d2[0].lang}`);
        ok(d2[0] && d2[0].voz === 'es-ES', `[espiado] elige la voz es-ES aunque haya es-MX antes (${d2[0] && d2[0].voz})`);
        ok(d2[0] && paso1.includes(d2[0].text), `[espiado] lee el texto del paso en pantalla: «${d2[0] && d2[0].text.slice(0, 60)}…»`);
      }
      ok(errores.length === 0, `[${modo}] sin errores de JavaScript ni de consola${errores.length ? ': ' + errores.join(' | ') : ''}`);
      ok(externas.filter(u => !u.startsWith('https://wa.me/')).length === 0, `[${modo}] ninguna petición externa salvo wa.me${externas.length ? ' (' + [...new Set(externas.map(u => new URL(u).host))].join(', ') + ')' : ''}`);
      await ctx.close();
    }
  }
  await b.close();
  console.log(fallos ? `\n✗ ${fallos} fallos` : '\n✓ TODO EN VERDE'); process.exit(fallos ? 1 : 0);
})();
