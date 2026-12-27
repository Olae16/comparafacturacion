// Suquet (n31) — montaje de las secuencias 3D (3d/escenas.py → 3d/montar.py → build/clips/<escena>/NNNN.jpg a 30 fps)
// con los rótulos de siempre y unos pocos dibujos en 2D encima: vapor, destellos, relojes de 20 y 5 min, marcas ✗/✓, flechas.
const f1 = n => (+n).toFixed(1);
// en los subtítulos, las cifras van con número, igual que en los rótulos
const CIF = { cuatro: '4', ochocientos: '800', dos: '2', seiscientos: '600', veinte: '20', treinta: '30', cinco: '5' };
R.scenes.forEach(s => (s.words || []).forEach(w => { w.w = w.w.replace(/^[a-záéíóú]+/i, m => CIF[m.toLowerCase()] || m); }));

const DIR = '../n31_suquet/build/clips/';
const SEQ = /*SEQ*/{"barco": 109, "cierre": 173, "cocer": 177, "detalle": 117, "echar": 159, "error": 185, "giro": 79, "heroe": 97, "pata": 133, "patb": 93, "pez": 213, "picada": 238, "punto": 163, "rape": 145, "reposo": 142, "sofa": 138, "sofb": 97, "vaiven": 169}/*SEQ*/;
const load = n => { const k = SEQ[n]; if (!k) return []; if (!load[n]) load[n] = [...Array(k)].map((_, i) => { const im = new Image(); im.src = DIR + n + '/' + String(i + 1).padStart(4, '0') + '.jpg'; return im; }); return load[n]; };
Object.keys(SEQ).forEach(load);
const BAJA = { giro: 330, punto: 150, rape: 30, sofa: 50, sofb: 50, pata: 50, patb: 50, cocer: 78, picada: 70, pez: 30, reposo: 30 };   // píxeles que baja la imagen para que nada roce la píldora
const LENTO = { rape: [.92, .985, 4.8], sofa: [.92, .985, 4.6], pata: [.92, .985, 4.4], picada: [.95, 1, 7.9] };   // acercamiento lento: ningún plano quieto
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
     if (d) banda(im, 0, 0, 1080, 30, -80, -80, 1240, d + 160); x.drawImage(d ? fundido(im) : im, 0, d, 1080, 1920); };
}
const svgOver = box => { const d = div(null, null, 'position:absolute;inset:0', box); d.innerHTML = '<svg viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden"><defs><filter id="fb" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="13"/></filter></defs></svg>'; return d.firstChild; };
const vis = (e, k) => e.setAttribute('opacity', (clamp(k)).toFixed(3));
const at = (s, re, n = 0) => { const w = (s.words || []).filter(w => re.test(w.w))[n]; return w ? w.start - s.start : 1e9; };
const under = box => { box.parentNode.insertBefore(box, box.parentNode.firstChild); return box; };
// vapor: tres hilos desenfocados que suben del caldo, por debajo de los rótulos
const vapor = (g, base = 860, h = 210, xs = [360, 540, 720]) => { const vg = mk('g', { filter: 'url(#fb)' }, g), P = xs.map(() => mk('path', { fill: 'none', stroke: '#fff', 'stroke-width': 28, 'stroke-linecap': 'round' }, vg)); return (t, k = 1) => P.forEach((e, i) => { e.setAttribute('d', steamD(xs[i], base, i, t, h)); vis(e, (.15 + .07 * Math.sin(t * 1.4 + i * 2)) * k); }); };
const star = (svg, x, y, r) => { const e = mk('path', { d: `M0,${-r} Q${r * .1},${-r * .1} ${r},0 Q${r * .1},${r * .1} 0,${r} Q${-r * .1},${r * .1} ${-r},0 Q${-r * .1},${-r * .1} 0,${-r}Z`, fill: '#FFFBE6' }, svg); return (t, ph) => { const k = Math.max(0, Math.sin(t * 2.6 + ph)) ** 3; vis(e, k); e.setAttribute('transform', `translate(${x},${y}) scale(${(.4 + .6 * k).toFixed(3)}) rotate(${f1(t * 14 + ph * 20)})`); }; };
const mark = (svg, ok) => { const g = mk('g', {}, svg); mk('circle', { r: 62, fill: ok ? '#2E8B57' : '#C8372B', stroke: '#FFF8EC', 'stroke-width': 9 }, g); mk('path', { d: ok ? 'M-27,2 L-8,22 L29,-18' : 'M-21,-21 L21,21 M21,-21 L-21,21', stroke: '#fff', 'stroke-width': 15, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' }, g); return (x, y, k) => { vis(g, k * 3); g.setAttribute('transform', `translate(${x},${y}) scale(${Math.max(.01, eBack(clamp(k))).toFixed(3)})`); }; };
const reloj = (svg, n, y) => { const c = mk('g', {}, svg); mk('circle', { r: 100, fill: '#032030', 'fill-opacity': .93, stroke: '#2B6E88', 'stroke-width': 14 }, c); const a = mk('circle', { r: 100, fill: 'none', stroke: '#FFC65A', 'stroke-width': 14, 'stroke-linecap': 'round', transform: 'rotate(-90)', 'stroke-dasharray': 628.4 }, c);
  const T = (y, s, f, tx) => { const e = mk('text', { y, 'text-anchor': 'middle', 'font-family': 'Inter', 'font-weight': 800, 'font-size': s, fill: f }, c); e.textContent = tx; }; T(20, 82, '#FFF8EC', n); T(58, 32, '#FFC65A', 'min');
  return (k, q) => { vis(c, k * 3); c.setAttribute('transform', `translate(540,${y}) scale(${Math.max(.01, eBack(clamp(k))).toFixed(3)})`); a.setAttribute('stroke-dashoffset', f1(628.4 * (1 - clamp(q)))); }; };
const pp = (t, a, b) => { const L = b - a, u = ((t - a) % (2 * L) + 2 * L) % (2 * L); return t < a ? t : a + (u < L ? u : 2 * L - u); };   // va y vuelve entre a y b

SCENES.gancho = ({ s, add }) => { add(s.badge, 'rn', '', { instant: true }); add(md(s.title), 'c title hk', 'top:300px;padding:0 30px', { instant: true }); add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1560px', { instant: true }); };
SCENES.giro = ({ s, add }) => { add(md(s.title), 'c title', 'top:300px;padding:0 30px;font-size:108px', { at: .02, dy: 50 }); };
SCENES.cierre = ({ s, add }) => { add(md(s.title), 'c title', 'top:300px;padding:0 30px;font-size:104px', { at: .05, dy: 50 }); add(`<span>${s.chip[0]} ${s.chip[1]}</span>`, 'c sub hk', 'top:1540px', { at: Math.max(0, at(s, /^guárdalo/i) - .15), scale: .8 }); };

const scn = o => R.scenes.find(s => s.illus === o);
const CUT = 1.4;   // primer corte: de la cazuela entera al trozo que se abre
ILL.gancho = box => { under(box); const v = video(box), g = svgOver(box), a = vapor(g, 830, 200, [300, 470, 640]), st = [star(g, 330, 960, 40), star(g, 700, 1180, 44)]; return (lt, D, t) => { if (lt < CUT) v('heroe', lt); else v('detalle', lt - CUT); a(t, lt < CUT ? 1 : 1.2); st.forEach((e, i) => e(lt, i * 2 + 1)); }; };
ILL.cierre = box => { under(box); const v = video(box), g = svgOver(box), a = vapor(g, 830, 200, [300, 470, 640]), st = [star(g, 360, 900, 40), star(g, 720, 1160, 44)]; return (lt, D, t) => { v('cierre', lt); a(t); st.forEach((e, i) => e(lt, i * 2 + 1)); }; };
const simple2 = (n, o = {}) => (box, i) => { under(box); const v = video(box), g = svgOver(box), a = o.vapor ? vapor(g, o.base || 850, 190) : null; return (lt, D, t) => { v(n, lt); if (a) a(t); }; };
ILL.barco = simple2('barco'); ILL.rape = simple2('rape'); ILL.picada = simple2('picada'); ILL.echar = simple2('echar', { vapor: 1 }); ILL.giro = simple2('giro'); ILL.reposo = simple2('reposo', { vapor: 1 });
ILL.error = (box, o) => { under(box); const v = video(box), g = svgOver(box), a = vapor(g, 850, 190), no = mark(g, false), s = scn(o), m = at(s, /^migas/i); return (lt, D, t) => { v('error', lt); a(t); no(880, 740, p(lt, m, .4)); }; };
const dos = (A, B, c, vb) => (box, o) => { under(box); const v = video(box), g = svgOver(box), a = vapor(g, 850, 190); return (lt, D, t) => { if (lt < c) { v(A, lt); a(t, 0); } else { v(B, lt - c); a(t, vb); } }; };
ILL.sofrito = dos('sofa', 'sofb', 4.6, 1); ILL.patata = dos('pata', 'patb', 4.35, 1);
ILL.cocer = (box, o) => { under(box); const v = video(box), g = svgOver(box), a = vapor(g, 850, 190), s = scn(o), w = at(s, /^20/), c = reloj(g, '20', 1320); return (lt, D, t) => { v('cocer', pp(lt, 4.0, 5.8)); a(t, p(lt, 2.5, 1)); c(p(lt, w - .1, .4), eInOut(p(lt, w + .2, D - w - .9))); }; };
ILL.pez = (box, o) => { under(box); const v = video(box), g = svgOver(box), a = vapor(g, 850, 190), s = scn(o), w = at(s, /^5/), c = reloj(g, '5', 1320); return (lt, D, t) => { v('pez', lt); a(t); c(p(lt, w - .1, .35), eInOut(p(lt, w, 1.1))); }; };
ILL.vaiven = (box, o) => { under(box); const v = video(box), g = svgOver(box), a = vapor(g, 850, 190), s = scn(o), w = at(s, /^guarda/i), z = at(s, /^asas/i);
  const cu = mk('g', {}, g); mk('circle', { r: 104, fill: '#032030', 'fill-opacity': .93, stroke: '#FFF8EC', 'stroke-width': 8 }, cu); const sp = mk('g', { transform: 'rotate(38)' }, cu); mk('ellipse', { cx: 0, cy: -42, rx: 24, ry: 33, fill: '#D9A25C' }, sp); mk('rect', { x: -7, y: -16, width: 14, height: 88, rx: 7, fill: '#D9A25C' }, sp); mk('path', { d: 'M-70,-70 L70,70', stroke: '#E0452B', 'stroke-width': 17, 'stroke-linecap': 'round' }, cu);
  const fl = [-1, 1].map(d => mk('path', { d: `M${d * 40},0 L${d * 190},0 M${d * 146},-42 L${d * 192},0 L${d * 146},42`, fill: 'none', stroke: '#FFF8EC', 'stroke-width': 19, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g));
  return (lt, D, t) => { v('vaiven', lt); a(t); const k = p(lt, w, .35) * (1 - p(lt, z - .75, .3)); vis(cu, k * 2); cu.setAttribute('transform', `translate(540,800) scale(${Math.max(.01, eBack(k)).toFixed(3)})`); fl.forEach((e, i) => { vis(e, p(lt, z - .5, .3)); e.setAttribute('transform', `translate(${f1(540 + 16 * Math.sin((lt - 2.3) * 6.283))},1318)`); }); }; };
ILL.punto = (box, o) => { under(box); const v = video(box), g = svgOver(box), ok = mark(g, true), st = [star(g, 420, 1160, 44), star(g, 640, 1130, 38)], s = scn(o), w = at(s, /^jugosas/i), x = at(s, /^si$/i); return lt => { v('punto', lt); ok(200, 890, p(lt, w, .4) * (1 - p(lt, x, .25))); st.forEach((e, i) => e(lt, i * 2 + 1)); }; };
