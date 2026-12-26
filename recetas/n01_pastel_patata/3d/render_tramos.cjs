// como plantilla/render.cjs, pero solo los fotogramas [a,b): node render_tramos.cjs data.json salida.mp4 a b
const { chromium } = require('playwright'), { spawn } = require('child_process'), fs = require('fs'), path = require('path');
(async () => { const [d, out, a, z] = process.argv.slice(2), b = await chromium.launch(), pg = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 }), errs = [];
  pg.on('pageerror', e => errs.push(e.message)); await pg.addInitScript(`window.RECIPE = ${fs.readFileSync(d, 'utf8')};`); await pg.goto('file://' + path.join(__dirname, '../../plantilla/engine.html')); await pg.evaluate(() => document.fonts.ready);
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-threads', '1', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = +a; i < +z; i++) { await pg.evaluate(t => render(t), i / 30); const buf = await pg.screenshot({ type: 'jpeg', quality: 94 }); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await b.close(); if (errs.length) { console.error(errs); process.exit(1); } })();
