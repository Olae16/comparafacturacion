// Usage: node render.js <data.json> <out.mp4> [fps] [--preview t1,t2,...  (writes JPEGs next to out)]
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs'), path = require('path');
(async () => {
  const [dataPath, outPath, fpsArg] = process.argv.slice(2);
  const FPS = Number(fpsArg) || 30;
  const pv = process.argv.indexOf('--preview');
  const data = fs.readFileSync(dataPath, 'utf8');
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  const errs = []; pg.on('pageerror', e => errs.push(e.message));
  await pg.addInitScript(`window.RECIPE = ${data};`);
  await pg.goto('file://' + path.join(__dirname, 'engine.html'));
  await pg.evaluate(() => document.fonts.ready);
  if (errs.length) { console.error('page errors:', errs); process.exit(1); }
  if (pv > 0) {
    for (const t of process.argv[pv + 1].split(',').map(Number)) {
      await pg.evaluate(t => render(t), t);
      await pg.screenshot({ path: outPath.replace(/\.mp4$/, '') + `_t${t}.jpg`, type: 'jpeg', quality: 85 });
    }
    await b.close(); return;
  }
  const total = await pg.evaluate(() => window.TOTAL);
  const n = Math.round(total * FPS);
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', outPath], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = 0; i < n; i++) {
    await pg.evaluate(t => render(t), i / FPS);
    const buf = await pg.screenshot({ type: 'jpeg', quality: 94 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (i % 300 === 0) console.log(`frame ${i}/${n}`);
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await b.close();
  if (errs.length) console.error('page errors:', errs);
  console.log('video done', n, 'frames');
})();
