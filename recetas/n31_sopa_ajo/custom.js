// Sopa de ajo (n31) — montaje de las secuencias 3D (3d/escenas.py → 3d/montar.py → build/clips/<escena>/NNNN.jpg a 30 fps)
// con los rótulos de siempre y unos pocos dibujos en 2D encima: vapor, destellos, relojes de 20 y 4 min, aspa y tic, luna y sol.
const f1 = n => (+n).toFixed(1);
// en los subtítulos, las cifras van con número, igual que en los rótulos
const CIF = { cuatro: '4', ocho: '8', cien: '100', dos: '2', veinte: '20' };
R.scenes.forEach(s => (s.words || []).forEach(w => { w.w = w.w.replace(/^[a-záéíóú]+/i, m => CIF[m.toLowerCase()] || m); }));

const DIR = '../n31_sopa_ajo/build/clips/';
const SEQ = /*SEQ*/{"ajo": 175, "caldo": 183, "cierre": 162, "detalle": 97, "giro": 124, "heroe": 51, "huevos": 195, "no": 79, "pan": 132, "pimenton": 170, "si": 79}/*SEQ*/;
const load = n => { const k = SEQ[n]; if (!k) return []; if (!load[n]) load[n] = [...Array(k)].map((_, i) => { const im = new Image(); im.src = DIR + n + '/' + String(i + 1).padStart(4, '0') + '.jpg'; return im; }); return load[n]; };
Object.keys(SEQ).forEach(load);
const BAJA = { detalle: 54, ajo: 40, pan: 40, pimenton: 40, caldo: 60, huevos: 40, giro: 20 };   // píxeles que baja la imagen para que nada roce la píldora
const LENTO = {}, LIMPIO = { ajo: 'ajo', pan: 'ajo', caldo: 'caldo', huevos: 'huevos' };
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
const reloj = (svg, n, y) => { const c = mk('g', {}, svg); mk('circle', { r: 100, fill: '#10183F', 'fill-opacity': .93, stroke: '#4A5AA8', 'stroke-width': 14 }, c); const a = mk('circle', { r: 100, fill: 'none', stroke: '#FFC65A', 'stroke-width': 14, 'stroke-linecap': 'round', transform: 'rotate(-90)', 'stroke-dasharray': 628.4 }, c);
  const T = (y, s, f, tx) => { const e = mk('text', { y, 'text-anchor': 'middle', 'font-family': 'Inter', 'font-weight': 800, 'font-size': s, fill: f }, c); e.textContent = tx; }; T(20, 82, '#FFF8EC', n); T(58, 32, '#FFC65A', 'min');
  return (k, q) => { vis(c, k * 3); c.setAttribute('transform', `translate(540,${y}) scale(${Math.max(.01, eBack(clamp(k))).toFixed(3)})`); a.setAttribute('stroke-dashoffset', f1(628.4 * (1 - clamp(q)))); }; };
const pp = (t, a, b) => { const L = b - a, u = ((t - a) % (2 * L) + 2 * L) % (2 * L); return t < a ? t : a + (u < L ? u : 2 * L - u); };   // va y vuelve entre a y b


SCENES.gancho = ({ s, add }) => { add(s.badge, 'rn', '', { instant: true }); add(md(s.title), 'c title hk', 'top:300px;padding:0 30px', { instant: true }); add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1560px', { instant: true }); };
SCENES.compara = ({ s, add }) => { add(md('El ajo: *así no, así sí*'), 'c title', 'top:262px;padding:0 20px;font-size:88px', { instant: true }); };
SCENES.cierre = ({ s, add }) => { add(md(s.title), 'c title', 'top:300px;padding:0 30px;font-size:124px', { at: .05, dy: 50 }); add(`<span>${s.chip[0]} ${s.chip[1]}</span>`, 'c sub hk', 'top:1540px', { at: Math.max(0, at(s, /^la$/i) - .1), scale: .8 }); };

const scn = o => R.scenes.find(s => s.illus === o);
const CUT = 1.5;   // primer corte: de la cazuelita a la cucharada
ILL.gancho = box => { under(box); const v = video(box), g = svgOver(box), a = vapor(g, 830, 200, [330, 480, 630]), st = [star(g, 250, 1010, 38), star(g, 820, 1130, 40)]; return (lt, D, t) => { const e = box.parentNode.querySelector('.sub.hk'); if (e) e.style.visibility = lt < CUT ? 'visible' : 'hidden'; if (lt < CUT) v('heroe', lt); else v('detalle', lt - CUT); a(t, lt < CUT ? 1.3 : 1.1); st.forEach((e, i) => e(lt, i * 2 + 1)); }; };
ILL.cierre = box => { under(box); const v = video(box), g = svgOver(box), a = vapor(g, 830, 200, [300, 440, 580]), st = [star(g, 250, 1010, 38), star(g, 820, 1160, 40)]; return (lt, D, t) => { v('cierre', lt); a(t, 1.3); st.forEach((e, i) => e(lt, i * 2 + 1)); }; };
const simple2 = (n, o = {}) => box => { under(box); const v = video(box), g = svgOver(box), a = o.vapor ? vapor(g, o.base || 850, 190) : null; return (lt, D, t) => { v(n, lt); if (a) a(t); }; };
ILL.ajo = simple2('ajo'); ILL.pan = simple2('pan'); ILL.pimenton = simple2('pimenton');
const minutos = (n, num, re, k) => (box, o) => { under(box); const v = video(box), g = svgOver(box), a = vapor(g, 850, 190), s = scn(o), w = at(s, re, k), c = reloj(g, num, 1310); return (lt, D, t) => { v(n, lt); a(t, p(lt, n === 'caldo' ? 3.6 : .2, .8)); c(p(lt, w - .1, .35), eInOut(p(lt, w + .15, D - w - .7))); }; };
ILL.caldo = minutos('caldo', '20', /^20/, 0); ILL.huevos = minutos('huevos', '4', /^4/, 1);
// la comparación: dos paneles, arriba el ajo pasado (aspa roja) y abajo el dorado (tic verde); se entiende desde el primer instante
ILL.compara = (box, o) => { under(box); const s = scn(o), si = at(s, /^así/i, 1), Q = [['no', 396, 'Así no', 'demasiado tostado', false], ['si', 902, 'Así sí', 'dorado', true]].map(([n, y, a, b, ok]) => {
    const d = div('panel ' + n, null, `top:${y}px`, box), c = document.createElement('canvas'); c.width = 1080; c.height = 560; d.appendChild(c); const e = div('rot', `<svg width="66" height="66" viewBox="-33 -33 66 66"><circle r="32" fill="#FFF8EC"/><path d="${ok ? 'M-15,1 L-5,12 L16,-11' : 'M-12,-12 L12,12 M12,-12 L-12,12'}" stroke="${ok ? '#1F7A45' : '#C22E1E'}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg><b>${a}</b><i>${b}</i>`, null, d); return { n, d, x: c.getContext('2d'), ok }; });
  return lt => Q.forEach(q => { const S = load(q.n), T = (S.length - 1) / 30, u = q.ok ? pp(lt, 0, T) : pp(lt, 1.2, T), im = S[clamp(Math.floor(u * 30), 0, S.length - 1)]; if (im && im.complete) q.x.drawImage(im, 0, 0, 1080, 560); const on = p(lt, si - .15, .3), k = q.ok ? on : 1 - on; q.d.style.transform = `scale(${(.955 + .045 * k).toFixed(4)})`; q.d.style.filter = `brightness(${(.62 + .38 * k).toFixed(3)})`; }); };
// de la madrugada a la mañana: la luna se pone y sale el sol
ILL.giro = box => { under(box); const v = video(box), g = svgOver(box), a = vapor(g, 850, 170);
  const lu = mk('g', {}, g); mk('path', { d: 'M18,-50 A52,52 0 1 0 50,22 A42,42 0 0 1 18,-50Z', fill: '#FFE9B0' }, lu); const so = mk('g', {}, g); mk('circle', { r: 36, fill: '#FFD24A' }, so); for (let i = 0; i < 8; i++) mk('path', { d: 'M0,-50 L0,-66', stroke: '#FFD24A', 'stroke-width': 11, 'stroke-linecap': 'round', transform: `rotate(${i * 45})` }, so);
  return (lt, D, t) => { v('giro', lt); a(t, 1.2); const k = eInOut(p(lt, 1.35, .7)); lu.setAttribute('transform', `translate(540,${f1(640 + 50 * k)}) rotate(${f1(4 * Math.sin(t * 2))})`); vis(lu, 1 - k * 1.6); so.setAttribute('transform', `translate(540,${f1(690 - 50 * k)}) rotate(${f1(lt * 14)})`); vis(so, k * 1.6 - .6); }; };
