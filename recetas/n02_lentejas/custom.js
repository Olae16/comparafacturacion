// Lentejas (n02) — montaje de las secuencias 3D (3d/escenas.py → 3d/montar.py → build/clips/<escena>/NNNN.jpg a 30 fps)
// con los rótulos de siempre y unos pocos dibujos en 2D encima: vapor, humo, destellos, relojes de 45 y 10 min, aspas y tics.
const f1 = n => (+n).toFixed(1);
// en los subtítulos, las cifras van con número, igual que en los rótulos
const CIF = { cuatro: '4', trescientos: '300', uno: '1', dos: '2', tres: '3', diez: '10' };
R.scenes.forEach(s => { const W = s.words || [], i = W.findIndex(w => /^cuarenta$/i.test(w.w)); if (i >= 0) { W[i].w = '45'; W[i].end = W[i + 2].end; W.splice(i + 1, 2); } });
R.scenes.forEach(s => (s.words || []).forEach(w => { w.w = w.w.replace(/^[a-záéíóú]+/i, m => CIF[m.toLowerCase()] || m); }));

const DIR = '../n02_lentejas/build/clips/';
const SEQ = /*SEQ*/{"agua": 249, "cierre": 271, "detalle": 125, "error1": 125, "error2": 178, "error3": 168, "giro": 129, "heroe": 43, "pardina": 213, "pimenton": 189, "reposo": 140, "sofrito": 230, "suave": 164, "triturar": 174, "volver": 228}/*SEQ*/;
const load = n => { const k = SEQ[n]; if (!k) return []; if (!load[n]) load[n] = [...Array(k)].map((_, i) => { const im = new Image(); im.src = DIR + n + '/' + String(i + 1).padStart(4, '0') + '.jpg'; return im; }); return load[n]; };
Object.keys(SEQ).forEach(load);
const BAJA = { cierre: 108, detalle: 40, sofrito: 60, agua: 66, pardina: 74, pimenton: 40, triturar: 20, error1: 30, error3: 50, volver: 50, reposo: 40 };   // píxeles que baja la imagen para que nada roce la píldora
const LENTO = {}, LIMPIO = { pardina: 'sofrito', sofrito: 'sofrito', agua: 'sofrito', triturar: 'sofrito', pimenton: 'sofrito', volver: 'sofrito', reposo: 'sofrito', error3: 'sofrito' };
// la misma imagen con los 70 px de arriba fundidos (sin costura con el relleno)
const _fa = new Map(); const fundirArriba = im => { if (!_fa.has(im)) { const c = document.createElement('canvas'); c.width = 1080; c.height = 1920; const k = c.getContext('2d'); k.drawImage(im, 0, 0, 1080, 1920); k.globalCompositeOperation = 'destination-in'; const g = k.createLinearGradient(0, 0, 0, 1920); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(70 / 1920, 'rgba(0,0,0,1)'); k.fillStyle = g; k.fillRect(0, 0, 1080, 1920); _fa.set(im, c); } return _fa.get(im); };
// ningún subtítulo se queda colgado sobre la escena siguiente
window.ON_RENDER = () => { chunks.forEach(c => { const s = R.scenes.find(s => c.start >= s.start && c.start < s.end); if (s) c.hold = Math.min(c.hold, s.end - .02); }); window.ON_RENDER = null; };
// el fondo limpio se retira cuando ya no cae nada: si no, al acercarse la cámara se nota el escalón
const HASTA = { volver: 3.2, pardina: 2.9, reposo: 1.7 };
function video(box) {
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1920; c.className = 'v'; box.appendChild(c); const x = c.getContext('2d'); let last = null;
  // la imagen, con los bordes fundidos (8 px a los lados, 70 arriba y abajo) para que el relleno no deje costura
  const q = document.createElement('canvas'); q.width = 1080; q.height = 1920; const y = q.getContext('2d');
  const fundido = (im, lados) => { y.globalCompositeOperation = 'source-over'; y.clearRect(0, 0, 1080, 1920); y.drawImage(im, 0, 0, 1080, 1920); y.globalCompositeOperation = 'destination-in';
    const m = (g, L, r) => { [[0, 0], [r / L, 1], [1 - r / L, 1], [1, 0]].forEach(([o, a]) => g.addColorStop(o, `rgba(0,0,0,${a})`)); y.fillStyle = g; y.fillRect(0, 0, 1080, 1920); };
    m(y.createLinearGradient(0, 0, 0, 1920), 1920, 70); if (lados) m(y.createLinearGradient(0, 0, 1080, 0), 1080, 8); return q; };
  // relleno liso: la franja del borde, estirada y desenfocada (sin rayas); la imagen se pinta después, encima
  const banda = (im, sx, sy, sw, sh, dx, dy, dw, dh) => { x.filter = 'blur(26px)'; x.drawImage(im, sx, sy, sw, sh, dx, dy, dw, dh); x.filter = 'none'; };
  return (n, t) => { const S = load(n); if (!S.length) return; const im = S[clamp(Math.floor(t * 30 + 1e-4), 0, S.length - 1)]; const z = LENTO[n]; if ((im === last && !z) || !im.complete || !im.naturalWidth) return; last = im; const d = BAJA[n] || 0;
    if (z) { const k = lerp(z[0], z[1], clamp(t / z[2])), w = 1080 * k, h = 1920 * k, X = (1080 - w) / 2, Y = d + 900 * (1 - k);   // los márgenes se rellenan estirando el borde, que es fondo liso
      banda(im, 0, 0, 3, 1920, -80, Y, X + 160, h); banda(im, 1077, 0, 3, 1920, 1000 - X, Y, X + 160, h); banda(im, 0, 0, 1080, 30, -80, -80, 1240, Y + 160); banda(im, 0, 1890, 1080, 30, -80, Y + h - 80, 1240, 2080 - Y - h); x.drawImage(fundido(im, true), X, Y, w, h); return; }
     if (d) banda(im, 0, 0, 1080, 30, -80, -80, 1240, d + 160); x.drawImage(d ? fundido(im) : im, 0, d, 1080, 1920);
    // nada pasa por detrás de títulos ni píldoras: por encima de y ≈ 660 se pinta el fondo limpio, con un fundido
    const L = LIMPIO[n] && load(LIMPIO[n]); const al = HASTA[n] ? 1 - eInOut(p(t, HASTA[n], .5)) : 1; if (al > 0 && L && L.length && L[L.length - 1].complete) { y.globalCompositeOperation = 'source-over'; y.clearRect(0, 0, 1080, 1920); if (!d) y.drawImage(L[L.length - 1], 0, 0, 1080, 1920); if (d) { y.filter = 'blur(26px)'; y.drawImage(L[L.length - 1], 0, 0, 1080, 30, -80, -80, 1240, d + 160); y.filter = 'none'; y.drawImage(fundirArriba(L[L.length - 1]), 0, d, 1080, 1920); } y.globalCompositeOperation = 'destination-in'; const g = y.createLinearGradient(0, 0, 0, 1920); [[0, 1], [70, 1], [648, 1], [700, 0], [1920, 0]].forEach(([o, a]) => g.addColorStop(o / 1920, `rgba(0,0,0,${a})`)); y.fillStyle = g; y.fillRect(0, 0, 1080, 1920); x.globalAlpha = al; x.drawImage(q, 0, 0); x.globalAlpha = 1; } };
}
const svgOver = box => { const d = div(null, null, 'position:absolute;inset:0', box); d.innerHTML = '<svg viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden"><defs><filter id="fb" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="13"/></filter></defs></svg>'; return d.firstChild; };
const vis = (e, k) => e.setAttribute('opacity', (clamp(k)).toFixed(3));
const at = (s, re, n = 0) => { const w = (s.words || []).filter(w => re.test(w.w))[n]; return w ? w.start - s.start : 1e9; };
const under = box => { box.parentNode.insertBefore(box, box.parentNode.firstChild); return box; };
// vapor: tres hilos desenfocados que suben del caldo, por debajo de los rótulos
const vapor = (g, base = 860, h = 210, xs = [360, 540, 720]) => { const vg = mk('g', { filter: 'url(#fb)' }, g), P = xs.map(() => mk('path', { fill: 'none', stroke: '#fff', 'stroke-width': 28, 'stroke-linecap': 'round' }, vg)); return (t, k = 1) => P.forEach((e, i) => { e.setAttribute('d', steamD(xs[i], base, i, t, h)); vis(e, (.15 + .07 * Math.sin(t * 1.4 + i * 2)) * k); }); };
const star = (svg, x, y, r) => { const e = mk('path', { d: `M0,${-r} Q${r * .1},${-r * .1} ${r},0 Q${r * .1},${r * .1} 0,${r} Q${-r * .1},${r * .1} ${-r},0 Q${-r * .1},${-r * .1} 0,${-r}Z`, fill: '#FFFBE6' }, svg); return (t, ph) => { const k = Math.max(0, Math.sin(t * 2.6 + ph)) ** 3; vis(e, k); e.setAttribute('transform', `translate(${x},${y}) scale(${(.4 + .6 * k).toFixed(3)}) rotate(${f1(t * 14 + ph * 20)})`); }; };
const mark = (svg, ok) => { const g = mk('g', {}, svg); mk('circle', { r: 62, fill: ok ? '#2E8B57' : '#C8372B', stroke: '#FFF8EC', 'stroke-width': 9 }, g); mk('path', { d: ok ? 'M-27,2 L-8,22 L29,-18' : 'M-21,-21 L21,21 M21,-21 L-21,21', stroke: '#fff', 'stroke-width': 15, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' }, g); return (x, y, k) => { vis(g, k * 3); g.setAttribute('transform', `translate(${x},${y}) scale(${Math.max(.01, eBack(clamp(k))).toFixed(3)})`); }; };
const reloj = (svg, n, y, x = 890) => { const c = mk('g', {}, svg); mk('circle', { r: 100, fill: '#0B2A20', 'fill-opacity': .93, stroke: '#3E8E6E', 'stroke-width': 14 }, c); const a = mk('circle', { r: 100, fill: 'none', stroke: '#FFC65A', 'stroke-width': 14, 'stroke-linecap': 'round', transform: 'rotate(-90)', 'stroke-dasharray': 628.4 }, c);
  const T = (y, s, f, tx) => { const e = mk('text', { y, 'text-anchor': 'middle', 'font-family': 'Inter', 'font-weight': 800, 'font-size': s, fill: f }, c); e.textContent = tx; }; T(20, 82, '#FFF8EC', n); T(58, 32, '#FFC65A', 'min');
  return (k, q) => { vis(c, k * 3); c.setAttribute('transform', `translate(${x},${y}) scale(${Math.max(.01, eBack(clamp(k))).toFixed(3)})`); a.setAttribute('stroke-dashoffset', f1(628.4 * (1 - clamp(q)))); }; };
const pp = (t, a, b) => { const L = b - a, u = ((t - a) % (2 * L) + 2 * L) % (2 * L); return t < a ? t : a + (u < L ? u : 2 * L - u); };   // va y vuelve entre a y b


// humo: volutas grises que crecen (el pimentón que se quema)
const humo = (g, xs = [300, 420, 540, 660, 760], base = 960) => { const vg = mk('g', { filter: 'url(#fb)' }, g), P = xs.map(() => mk('path', { fill: 'none', stroke: '#C9C2BA', 'stroke-width': 46, 'stroke-linecap': 'round' }, vg)); return (t, k) => P.forEach((e, i) => { e.setAttribute('d', steamD(xs[i], base - 20 * (i % 2), i, t * 1.5, 190 + 60 * k)); vis(e, (.5 + .12 * Math.sin(t * 2 + i * 2)) * k); }); };

SCENES.gancho = ({ s, add }) => { add(s.badge, 'rn', '', { instant: true }); add(md(s.title), 'c title hk', 'top:300px;padding:0 30px', { instant: true }); add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1560px', { instant: true }); };
SCENES.giro = ({ s, add }) => { add(md(s.title), 'c title', 'top:300px;padding:0 30px;font-size:104px', { at: .02, dy: 50 }); };
SCENES.cierre = ({ s, add }) => { add(md(s.title), 'c title', 'top:300px;padding:0 30px;font-size:98px', { at: .05, dy: 50 }); add(`<span style="font-size:38px">${s.chip[0]} ${s.chip[1]}</span>`, 'c sub hk', 'top:1540px', { at: Math.max(0, at(s, /^pásaselo/i) - .15), scale: .8 }); };

const scn = o => R.scenes.find(s => s.illus === o);
const CUT = 1.35;   // primer corte: de la cazuela a la cucharada
ILL.gancho = box => { under(box); const pil = box.parentNode.querySelector('.sub.hk'); const v = video(box), g = svgOver(box), a = vapor(g, 800, 190, [250, 400, 660]), st = [star(g, 480, 930, 40), star(g, 760, 1190, 40)]; return (lt, D, t) => { pil.style.visibility = lt < CUT ? 'visible' : 'hidden'; if (lt < CUT) v('heroe', lt); else v('detalle', lt - CUT); a(t, lt < CUT ? 1.3 : 1.1); st.forEach((e, i) => e(lt, i * 2 + 1)); }; };
ILL.cierre = box => { under(box); const v = video(box), g = svgOver(box), a = vapor(g, 800, 190, [250, 400, 660]), st = [star(g, 480, 930, 40), star(g, 760, 1190, 40)]; return (lt, D, t) => { v('cierre', 1.6 + lt * .82); a(t, 1.3); st.forEach((e, i) => e(lt, i * 2 + 1)); }; };
// una escena con lo que lleve encima: vapor, humo, aspa o tic (en la palabra que toca) y reloj
const esc = (n, o = {}) => (box, i) => { under(box); const v = video(box), g = svgOver(box), s = scn(i), a = o.vapor ? vapor(g, o.base || 830, 190) : null, h = o.humo ? humo(g) : null, m = o.marca ? mark(g, o.marca === 'ok') : null, tm = m ? at(s, o.en, o.nth || 0) : 0, c = o.reloj ? reloj(g, o.reloj, o.ry || 720) : null, w = c ? at(s, o.re) : 0;
  return (lt, D, t) => { v(n, lt); if (a) a(t, o.vapor * p(lt, o.desde || 0, .8)); if (h) h(t, p(lt, .5, 1.8)); if (m) m(o.mx || 900, o.my || 740, p(lt, tm - .05, .4)); if (c) c(p(lt, w - .1, .35), eInOut(p(lt, w + .15, D - w - .7))); }; };
ILL.error1 = esc('error1', { humo: 1, marca: 'no', en: /^amarga/i, mx: 170, my: 760 });
ILL.pardina = esc('pardina'); ILL.sofrito = esc('sofrito', { vapor: .8, desde: 1 });
ILL.pimenton = esc('pimenton', { marca: 'ok', en: /^cucharadita/i, mx: 170, my: 790 });
ILL.agua = esc('agua');
ILL.error2 = esc('error2', { vapor: 2.4, base: 800, marca: 'no', en: /^pierden/i, my: 730 });
ILL.suave = esc('suave', { vapor: 1, base: 800, reloj: '45', re: /^45/ });
ILL.giro = esc('giro', { vapor: 1.1, base: 760 });
ILL.error3 = esc('error3', { marca: 'no', en: /^aguado/i, mx: 170, my: 800 });
ILL.triturar = esc('triturar');
ILL.volver = esc('volver', { vapor: 1, desde: 3 });
ILL.reposo = esc('reposo', { reloj: '10', ry: 790, re: /^10/ });
