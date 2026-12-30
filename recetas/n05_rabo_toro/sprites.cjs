// hoja de piezas: node sprites.cjs "expr1;;expr2" salida.png
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
(async () => { const b = await chromium.launch(), pg = await b.newPage({ viewport: { width: 2200, height: 1500 } }); pg.on('pageerror', e => console.error(e.stack)); pg.on('console', m => console.log(m.text()));
 await pg.setContent('<body style="margin:0;background:#1d5a55;display:flex;flex-wrap:wrap"></body>'); const en = fs.readFileSync(path.join(__dirname, '../plantilla/engine.html'), 'utf8'); const g = n => { const m = en.match(new RegExp('const ' + n + '=.*')); return m ? m[0] : ''; };
 const src = [`const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;`, g('hexMix'), ...['a_utiles', 'a_volumen', 'b_rabo', 'c_cazuela'].filter(f => fs.existsSync(`src/${f}.js`)).map(f => fs.readFileSync(`src/${f}.js`, 'utf8'))].join('\n');
 await pg.addScriptTag({ content: src + `;(${JSON.stringify(process.argv[2].split(';;'))}).forEach(e=>{const s=eval(e),c=s.c||s;c.style.width=(s.w||c.width)+'px';document.body.appendChild(c)})` }); await pg.screenshot({ path: process.argv[3] }); await b.close(); })();
