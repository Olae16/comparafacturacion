// Pollo al ajillo — montaje de las secuencias 3D (3d/escenas.py → 3d/montar.py → build/clips/<escena>/NNNN.jpg a 30 fps)
// con los rótulos de siempre y unos pocos dibujos en 2D encima: vapor, destellos, relojes de 5 y 15 min y aspa.
const f1 = n => (+n).toFixed(1);
// en los subtítulos, las cifras van con número, igual que en los rótulos
const CIF = { ocho: '8', cinco: '5', quince: '15' };
R.scenes.forEach(s => (s.words || []).forEach((w, i, W) => { const sig = (W[i + 1] || {}).w || '', o = w.w; w.w = /^una?$/i.test(o) && /^(kilo|vaso|hoja)/i.test(sig) ? '1' : o.replace(/^[a-záéíóú]+/i, m => CIF[m.toLowerCase()] || m); }));

const DIR = '../plato_pollo_ajillo/build/clips/';
const SEQ = /*SEQ*/{"ajo": 238, "cierre": 190, "detalle": 136, "dorar": 163, "heroe": 46, "quemado": 163, "secar": 169, "tapar": 169, "vino": 181}/*SEQ*/;
const load = n => { const k = SEQ[n]; if (!k) return []; if (!load[n]) load[n] = [...Array(k)].map((_, i) => { const im = new Image(); im.src = DIR + n + '/' + String(i + 1).padStart(4, '0') + '.jpg'; return im; }); return load[n]; };
Object.keys(SEQ).forEach(load);
const BAJA = { quemado: 40, secar: 0, dorar: 40, ajo: 40, vino: 34, tapar: 34, cierre: 0 };   // píxeles que baja la imagen para que nada roce la píldora
// versión con voz de hombre: mismas imágenes; cada secuencia se estira o encoge según lo que dura ahora su escena (duraciones de la versión de Laura)
const DUR0 = { quemado: 5.4, secar: 5.63, dorar: 5.63, ajo: 7.8, vino: 6.0, tapar: 5.58, cierre: 6.22, detalle: 4.4 };
const RIT = n => { const s = R.scenes.find(s => s.illus.type === (n === 'detalle' ? 'gancho' : n)); return !s || !DUR0[n] ? 1 : DUR0[n] / (s.end - s.start - (n === 'detalle' ? 1.5 : 0)); };
const LENTO = {}, LIMPIO = { secar: 'quemado', dorar: 'quemado', ajo: 'quemado', vino: 'quemado', tapar: 'quemado' };
function video(box) {
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1920; c.className = 'v'; box.appendChild(c); const x = c.getContext('2d'); let last = null;
  // la imagen, con los bordes fundidos (8 px a los lados, 70 arriba y abajo) para que el relleno no deje costura
  const q = document.createElement('canvas'); q.width = 1080; q.height = 1920; const y = q.getContext('2d');
  const fundido = (im, lados) => { y.globalCompositeOperation = 'source-over'; y.clearRect(0, 0, 1080, 1920); y.drawImage(im, 0, 0, 1080, 1920); y.globalCompositeOperation = 'destination-in';
    const m = (g, L, r) => { [[0, 0], [r / L, 1], [1 - r / L, 1], [1, 0]].forEach(([o, a]) => g.addColorStop(o, `rgba(0,0,0,${a})`)); y.fillStyle = g; y.fillRect(0, 0, 1080, 1920); };
    m(y.createLinearGradient(0, 0, 0, 1920), 1920, 70); if (lados) m(y.createLinearGradient(0, 0, 1080, 0), 1080, 8); return q; };
  // relleno liso: la franja del borde, estirada y desenfocada (sin rayas); la imagen se pinta después, encima
  const banda = (im, sx, sy, sw, sh, dx, dy, dw, dh) => { x.filter = 'blur(26px)'; x.drawImage(im, sx, sy, sw, sh, dx, dy, dw, dh); x.filter = 'none'; };
  const ZOOM = { quemado: 1, dorar: 1, ajo: 1, vino: 1, tapar: 1, cierre: 1.6, secar: 1 };
  return (n, t) => { t *= RIT(n); if (ZOOM[n]) { c.style.transformOrigin = '540px 1010px'; c.style.transform = `scale(${(1.002 + .006 * ZOOM[n] * t).toFixed(5)})`; } const S = load(n); if (!S.length) return; const im = S[clamp(Math.floor(t * 30 + 1e-4), 0, S.length - 1)]; const z = LENTO[n]; if ((im === last && !z) || !im.complete || !im.naturalWidth) return; last = im; const d = BAJA[n] || 0;
    if (z) { const k = lerp(z[0], z[1], clamp(t / z[2])), w = 1080 * k, h = 1920 * k, X = (1080 - w) / 2, Y = d + 900 * (1 - k);   // los márgenes se rellenan estirando el borde, que es fondo liso
      banda(im, 0, 0, 3, 1920, -80, Y, X + 160, h); banda(im, 1077, 0, 3, 1920, 1000 - X, Y, X + 160, h); banda(im, 0, 0, 1080, 30, -80, -80, 1240, Y + 160); banda(im, 0, 1890, 1080, 30, -80, Y + h - 80, 1240, 2080 - Y - h); x.drawImage(fundido(im, true), X, Y, w, h); return; }
     if (d) banda(im, 0, 0, 1080, 30, -80, -80, 1240, d + 160); x.drawImage(d ? fundido(im) : im, 0, d, 1080, 1920);
    // nada pasa por detrás de títulos ni píldoras: por encima de y ≈ 660 se pinta el fondo limpio, con un fundido
    const L = LIMPIO[n] && load(LIMPIO[n]); if (L && L.length && L[L.length - 1].complete) { y.globalCompositeOperation = 'source-over'; y.clearRect(0, 0, 1080, 1920); y.drawImage(L[L.length - 1], 0, d, 1080, 1920); if (d) y.drawImage(L[L.length - 1], 0, 0, 1080, 4, 0, 0, 1080, d + 4); y.globalCompositeOperation = 'destination-in'; const g = y.createLinearGradient(0, 0, 0, 1920); [[0, 0], [70, 1], [648, 1], [700, 0], [1920, 0]].forEach(([o, a]) => g.addColorStop(o / 1920, `rgba(0,0,0,${a})`)); y.fillStyle = g; y.fillRect(0, 0, 1080, 1920); x.drawImage(q, 0, 0); } };
}
const svgOver = box => { const d = div(null, null, 'position:absolute;inset:0', box); d.innerHTML = '<svg viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden"><defs><filter id="fb" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="13"/></filter></defs></svg>'; return d.firstChild; };
const vis = (e, k) => e.setAttribute('opacity', (clamp(k)).toFixed(3));
const at = (s, re, n = 0) => { const w = (s.words || []).filter(w => re.test(w.w))[n]; return w ? w.start - s.start : 1e9; };
const under = box => { box.parentNode.insertBefore(box, box.parentNode.firstChild); return box; };
// vapor: tres hilos desenfocados que suben del caldo, por debajo de los rótulos
const vapor = (g, base = 860, h = 210, xs = [360, 540, 720]) => { const vg = mk('g', { filter: 'url(#fb)' }, g), P = xs.map(() => mk('path', { fill: 'none', stroke: '#fff', 'stroke-width': 28, 'stroke-linecap': 'round' }, vg)); return (t, k = 1) => P.forEach((e, i) => { e.setAttribute('d', steamD(xs[i], base, i, t, h)); vis(e, (.15 + .07 * Math.sin(t * 1.4 + i * 2)) * k); }); };
const star = (svg, x, y, r) => { const e = mk('path', { d: `M0,${-r} Q${r * .1},${-r * .1} ${r},0 Q${r * .1},${r * .1} 0,${r} Q${-r * .1},${r * .1} ${-r},0 Q${-r * .1},${-r * .1} 0,${-r}Z`, fill: '#FFFBE6' }, svg); return (t, ph) => { const k = Math.max(0, Math.sin(t * 2.6 + ph)) ** 3; vis(e, k); e.setAttribute('transform', `translate(${x},${y}) scale(${(.4 + .6 * k).toFixed(3)}) rotate(${f1(t * 14 + ph * 20)})`); }; };
const mark = (svg, ok) => { const g = mk('g', {}, svg); mk('circle', { r: 62, fill: ok ? '#2E8B57' : '#C8372B', stroke: '#FFF8EC', 'stroke-width': 9 }, g); mk('path', { d: ok ? 'M-27,2 L-8,22 L29,-18' : 'M-21,-21 L21,21 M21,-21 L-21,21', stroke: '#fff', 'stroke-width': 15, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' }, g); return (x, y, k) => { vis(g, k * 3); g.setAttribute('transform', `translate(${x},${y}) scale(${Math.max(.01, eBack(clamp(k))).toFixed(3)})`); }; };
const reloj = (svg, n, y) => { const c = mk('g', {}, svg); mk('circle', { r: 100, fill: '#3A0A14', 'fill-opacity': .93, stroke: '#8A3A48', 'stroke-width': 14 }, c); const a = mk('circle', { r: 100, fill: 'none', stroke: '#FFC75E', 'stroke-width': 14, 'stroke-linecap': 'round', transform: 'rotate(-90)', 'stroke-dasharray': 628.4 }, c);
  const T = (y, s, f, tx) => { const e = mk('text', { y, 'text-anchor': 'middle', 'font-family': 'Inter', 'font-weight': 800, 'font-size': s, fill: f }, c); e.textContent = tx; }; T(20, 82, '#FFF8EC', n); T(58, 32, '#FFC75E', 'min');
  return (k, q) => { vis(c, k * 3); c.setAttribute('transform', `translate(540,${y}) scale(${Math.max(.01, eBack(clamp(k))).toFixed(3)})`); a.setAttribute('stroke-dashoffset', f1(628.4 * (1 - clamp(q)))); }; };
const pp = (t, a, b) => { const L = b - a, u = ((t - a) % (2 * L) + 2 * L) % (2 * L); return t < a ? t : a + (u < L ? u : 2 * L - u); };   // va y vuelve entre a y b


SCENES.gancho = ({ s, add }) => { add(md(s.title), 'c title hk', 'top:270px;padding:0 30px', { instant: true }); add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1560px', { instant: true }); };
SCENES.cierre = ({ s, add }) => { add(md(s.title), 'c title', 'top:270px;padding:0 30px;font-size:116px', { at: .1, dy: 50 }); };
const scn = o => R.scenes.find(s => s.illus === o);
const CUT = 1.5;   // primer corte: de la cazuela al primer plano del trozo que se abre
ILL.gancho = box => { under(box); const v = video(box), g = svgOver(box), a = vapor(g, 800, 200, [330, 540, 720]), st = [star(g, 260, 860, 34), star(g, 800, 960, 36)]; return (lt, D, t) => { if (lt < CUT) v('heroe', lt); else v('detalle', lt - CUT); a(t, 1.25); st.forEach((e, i) => e(lt, i * 2 + 1)); }; };
ILL.cierre = box => { under(box); const v = video(box), g = svgOver(box), a = vapor(g, 800, 200, [330, 540, 720]), st = [star(g, 250, 860, 36), star(g, 540, 1000, 36)]; return (lt, D, t) => { v('cierre', lt); a(t, 1.25); st.forEach((e, i) => e(lt, i * 2 + 1)); }; };
const simple2 = (n, o = {}) => box => { under(box); const v = video(box), g = svgOver(box), a = o.vapor ? vapor(g, 850, 170) : null; return (lt, D, t) => { v(n, lt); if (a) a(t, o.vapor); }; };
ILL.secar = simple2('secar'); ILL.dorar = simple2('dorar', { vapor: 1 }); ILL.ajo = simple2('ajo', { vapor: .8 });
// el ajo que se quema: humo más oscuro y un aspa cuando ya está negro
ILL.quemado = box => { under(box); const v = video(box), g = svgOver(box), a = vapor(g, 850, 190), m = mark(g, false); return (lt, D, t) => { v('quemado', lt); a(t, .8 + 1.2 * p(lt, .8, 1.6)); m(540, 1310, p(lt, 2.3 / RIT('quemado'), .35)); }; };
const minutos = (n, num, re, fin) => (box, o) => { under(box); const v = video(box), g = svgOver(box), a = vapor(g, 850, 170), s = scn(o), w = at(s, re), c = reloj(g, num, 1330); return (lt, D, t) => { v(n, lt); a(t, 1.1); const f = fin ? 1 - p(lt, fin, .25) : 1; c(p(lt, w - .1, .35) * f, eInOut(p(lt, w + .1, (fin || D - .6) - w - .2))); }; };
ILL.vino = minutos('vino', '5', /^5/, 0); ILL.tapar = minutos('tapar', '15', /^15/, 3.55 / RIT('tapar'));
