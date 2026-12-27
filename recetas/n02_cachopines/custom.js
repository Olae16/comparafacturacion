// Cachopines de lomo — montaje de las secuencias 3D (3d/escenas.py → 3d/montar.py → build/clips/<escena>/NNNN.jpg a 30 fps)
// con los rótulos de siempre y unos pocos dibujos en 2D encima: vapor, destellos, reloj de 3 min, aspa y tic.
const f1 = n => (+n).toFixed(1);
// en los subtítulos, las cifras van con número, igual que en los rótulos
const CIF = { ocho: '8', cuatro: '4', tres: '3' };
R.scenes.forEach(s => (s.words || []).forEach((w, i, W) => { const sig = (W[i + 1] || {}).w || '', o = w.w; w.w = o.replace(/^[a-záéíóú]+/i, m => CIF[m.toLowerCase()] || m); }));

const DIR = '../n02_cachopines/build/clips/';
const SEQ = /*SEQ*/{"--help": 0, "aplanar": 110, "bordes": 47, "cierre": 121, "empanar": 151, "escape": 85, "freir": 244, "heroe": 121, "ingr": 223, "manos": 43, "relleno": 133, "tamano": 85}/*SEQ*/;
const load = n => { const k = SEQ[n]; if (!k) return []; if (!load[n]) load[n] = [...Array(k)].map((_, i) => { const im = new Image(); im.src = DIR + n + '/' + String(i + 1).padStart(4, '0') + '.jpg'; return im; }); return load[n]; };
Object.keys(SEQ).forEach(load);
const PASOS = ['tamano', 'ingr', 'aplanar', 'relleno', 'bordes', 'escape', 'empanar', 'freir'], ZOOM = {}, LIMPIO = {};
PASOS.forEach(n => { if (n === 'bordes') { ZOOM[n] = 1; return; } ZOOM[n] = 1; const im = new Image(); im.src = '../n02_cachopines/build/limpio/' + n + '.jpg'; LIMPIO[n] = im; });
const TAPA = { ingr: 762 };   // hasta dónde se pinta el fondo limpio por detrás de título y píldoras
function video(box) {
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1920; c.className = 'v'; box.appendChild(c); const x = c.getContext('2d'); let last = null;
  // la imagen, con los bordes fundidos (8 px a los lados, 70 arriba y abajo) para que el relleno no deje costura
  const q = document.createElement('canvas'); q.width = 1080; q.height = 1920; const y = q.getContext('2d');
  return (n, t) => { c.style.transformOrigin = '540px 1010px'; c.style.transform = ZOOM[n] ? `scale(${(1.002 + .006 * t).toFixed(5)})` : 'none'; const S = load(n); if (!S.length) return; const im = S[clamp(Math.floor(t * 30 + 1e-4), 0, S.length - 1)]; if (im === last || !im.complete || !im.naturalWidth) return; last = im; x.drawImage(im, 0, 0, 1080, 1920);
    // nada pasa por detrás de títulos ni píldoras: arriba se pinta el fondo limpio, con un fundido
    const L = LIMPIO[n], h = TAPA[n] || 662; if (L && L.complete && L.naturalWidth) { y.globalCompositeOperation = 'source-over'; y.clearRect(0, 0, 1080, 1920); y.drawImage(L, 0, 0, 1080, 1920); y.globalCompositeOperation = 'destination-in'; const g = y.createLinearGradient(0, 0, 0, 1920); [[0, 1], [h - 12, 1], [h + 40, 0], [1920, 0]].forEach(([o, a]) => g.addColorStop(o / 1920, `rgba(0,0,0,${a})`)); y.fillStyle = g; y.fillRect(0, 0, 1080, 1920); x.drawImage(q, 0, 0); } };
}
const svgOver = box => { const d = div(null, null, 'position:absolute;inset:0', box); d.innerHTML = '<svg viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden"><defs><filter id="fb" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="13"/></filter></defs></svg>'; return d.firstChild; };
const vis = (e, k) => e.setAttribute('opacity', (clamp(k)).toFixed(3));
const at = (s, re, n = 0) => { const w = (s.words || []).filter(w => re.test(w.w))[n]; return w ? w.start - s.start : 1e9; };
const under = box => { box.parentNode.insertBefore(box, box.parentNode.firstChild); return box; };
// vapor: tres hilos desenfocados que suben del caldo, por debajo de los rótulos
const vapor = (g, base = 860, h = 210, xs = [360, 540, 720]) => { const vg = mk('g', { filter: 'url(#fb)' }, g), P = xs.map(() => mk('path', { fill: 'none', stroke: '#fff', 'stroke-width': 28, 'stroke-linecap': 'round' }, vg)); return (t, k = 1) => P.forEach((e, i) => { e.setAttribute('d', steamD(xs[i], base, i, t, h)); vis(e, (.15 + .07 * Math.sin(t * 1.4 + i * 2)) * k); }); };
const star = (svg, x, y, r) => { const e = mk('path', { d: `M0,${-r} Q${r * .1},${-r * .1} ${r},0 Q${r * .1},${r * .1} 0,${r} Q${-r * .1},${r * .1} ${-r},0 Q${-r * .1},${-r * .1} 0,${-r}Z`, fill: '#FFFBE6' }, svg); return (t, ph) => { const k = Math.max(0, Math.sin(t * 2.6 + ph)) ** 3; vis(e, k); e.setAttribute('transform', `translate(${x},${y}) scale(${(.4 + .6 * k).toFixed(3)}) rotate(${f1(t * 14 + ph * 20)})`); }; };
const mark = (svg, ok) => { const g = mk('g', {}, svg); mk('circle', { r: 62, fill: ok ? '#2E8B57' : '#C8372B', stroke: '#FFF8EC', 'stroke-width': 9 }, g); mk('path', { d: ok ? 'M-27,2 L-8,22 L29,-18' : 'M-21,-21 L21,21 M21,-21 L-21,21', stroke: '#fff', 'stroke-width': 15, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' }, g); return (x, y, k) => { vis(g, k * 3); g.setAttribute('transform', `translate(${x},${y}) scale(${Math.max(.01, eBack(clamp(k))).toFixed(3)})`); }; };
const reloj = (svg, n, y, X = 540) => { const c = mk('g', {}, svg); mk('circle', { r: 100, fill: '#06281C', 'fill-opacity': .95, stroke: '#2C6B52', 'stroke-width': 14 }, c); const a = mk('circle', { r: 100, fill: 'none', stroke: '#FFC75E', 'stroke-width': 14, 'stroke-linecap': 'round', transform: 'rotate(-90)', 'stroke-dasharray': 628.4 }, c);
  const T = (y, s, f, tx) => { const e = mk('text', { y, 'text-anchor': 'middle', 'font-family': 'Inter', 'font-weight': 800, 'font-size': s, fill: f }, c); e.textContent = tx; }; T(20, 82, '#FFF8EC', n); T(58, 32, '#FFC75E', 'min');
  return (k, q) => { vis(c, k * 3); c.setAttribute('transform', `translate(${X},${y}) scale(${Math.max(.01, eBack(clamp(k))).toFixed(3)})`); a.setAttribute('stroke-dashoffset', f1(628.4 * (1 - clamp(q)))); }; };
const pp = (t, a, b) => { const L = b - a, u = ((t - a) % (2 * L) + 2 * L) % (2 * L); return t < a ? t : a + (u < L ? u : 2 * L - u); };   // va y vuelve entre a y b


SCENES.gancho = ({ s, add }) => { add(s.badge, 'rn', '', { instant: true }); add(md(s.title), 'c title hk', 'top:300px;padding:0 20px', { instant: true }); add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1560px', { instant: true }); };
SCENES.cierre = ({ s, add }) => { add(md(s.title), 'c title', 'top:290px;padding:0 30px;font-size:124px', { at: .1, dy: 50 }); };
const scn = o => R.scenes.find(s => s.illus === o);
const CUT = 1.4;   // primer corte: de las manos al plato terminado
const VX = [330, 540, 740];
ILL.gancho = box => { under(box); const v = video(box), g = svgOver(box), a = vapor(g, 720, 150, VX); return (lt, D, t) => { if (lt < CUT) v('manos', lt); else v('heroe', lt - CUT); a(t, lt < CUT ? .0 : 1.2); }; };
ILL.cierre = box => { under(box); const v = video(box), g = svgOver(box), a = vapor(g, 720, 150, VX); return (lt, D, t) => { v('cierre', lt); a(t, 1.2); }; };
const simple2 = n => box => { under(box); const v = video(box); return lt => v(n, lt); };
['tamano', 'ingr', 'aplanar', 'empanar'].forEach(n => ILL[n] = simple2(n));
ILL.relleno = box => { under(box); const v = video(box), g = svgOver(box), m = mark(g, true); return (lt, D, t) => { v('relleno', lt); m(540, 1270, p(lt, 4.7, .35)); }; };
// el borde bien apretado y, al decir «hueco», lo que pasa si no: el queso se sale
ILL.bordes = (box, o) => { under(box); const v = video(box), g = svgOver(box), a = vapor(g, 800, 110, VX), m = mark(g, false), w = at(scn(o), /^si$/i); return (lt, D, t) => { if (lt < w) v('bordes', lt); else v('escape', lt - w); a(t, lt < w ? 0 : 1); m(850, 1190, p(lt, w + .9, .35)); }; };
ILL.freir = (box, o) => { under(box); const v = video(box), g = svgOver(box), a = vapor(g, 800, 110, VX), w = at(scn(o), /^3/), c = reloj(g, '3', 1262, 892); return (lt, D, t) => { v('freir', lt); a(t, 1.1); c(p(lt, w - .1, .35), eInOut(p(lt, w + .1, D - .6 - w - .2))); }; };
// «esté bien hecho» va junto en el subtítulo, y en el cierre no queda ningún subtítulo de la escena anterior
R.scenes.forEach(s => { const W = s.words || [], i = W.findIndex((w, k) => w.w === 'esté' && (W[k + 2] || {}).w === 'hecho.'); if (i >= 0) W.splice(i, 3, { w: 'esté bien hecho.', start: W[i].start, end: W[i + 2].end }); });
window.ON_RENDER = t => { document.getElementById('subs').style.visibility = t >= R.scenes[R.scenes.length - 1].start - .01 ? 'hidden' : 'visible'; };
