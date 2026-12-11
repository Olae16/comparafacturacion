// Día 20 · Solomillo Wellington — ilustraciones y fondo propios.
// Mismo formato largo que los días 7–10 (y el 19, la presa y el pollo): escenas estándar del motor.
// Regla de esta pieza: ninguna animación (humo, brocha, cuchillo, cifras) pasa por encima de un texto:
// todo nace y muere dentro de la caja de la ilustración, por debajo de títulos y chips; las etiquetas quedan fuera de su camino.
// Helpers de engine.html: mk, div, pop, p, lerp, eBack, eOut, eInOut, rnd, hexMix, steamD, clamp, uid…

const CREMA = '#FBF3E2', TINTA = '#1a120a', ORO = '#E9A93C', ORO2 = '#b9771f';
const HOJ = { cruda: '#f3e1b8', dorada: '#d99a3c', tostada: '#b8722a' };   // hojaldre: crudo → dorado
const CARNE = { cruda: '#b8323a', sellada: '#6a3420', rosa: '#d9707a', centro: '#c94f5c' };
const DUX = { humeda: '#8a7258', seca: '#4a3324' };                       // duxelles: húmeda → seca
const JAMON = '#c8565c';

// ---- fondo: luces cálidas desenfocadas, como velas en el comedor ----
const DECO = document.getElementById('deco');
const luces = [...Array(10)].map((_, i) => { const s = 180 + rnd() * 240, c = ['#f0b84e', '#e2574c', '#ffe2a8'][i % 3];
  return { d: div('luzWL', null, `width:${s}px;height:${s}px;background:${c}`, DECO), x: rnd() * 1080, y: rnd() * 1920, s, ph: rnd() * 6.28 } });
window.ON_RENDER = t => { for (const l of luces) {
  l.d.style.transform = `translate(${l.x - l.s / 2 + Math.sin(t * .22 + l.ph) * 36}px,${l.y - l.s / 2 + Math.cos(t * .18 + l.ph) * 28}px)`;
  l.d.style.opacity = .06 + .035 * Math.sin(t * .9 + l.ph) } };

const tagWL = (box, emo, txt, style, cls = '') => div('tagwl ' + cls, `<span class="emo">${emo}</span>${txt}`, style, box);
const okSVG = `<g class="ok" opacity="0"><circle r="56" fill="#2f9a55" stroke="${CREMA}" stroke-width="8"/><path d="M-24,2 L-6,22 L28,-20" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const noSVG = `<g class="no" opacity="0"><circle r="44" fill="#c8402f" stroke="${CREMA}" stroke-width="7"/><path d="M-16,-16 L16,16 M16,-16 L-16,16" stroke="#fff" stroke-width="11" stroke-linecap="round"/></g>`;
const enter = (svg, lt) => { svg.style.opacity = clamp(p(lt, 0, .2)); svg.style.transform = `translateY(${(1 - eBack(p(lt, 0, .5))) * 70}px)` };
const okAnim = (svg, lt, at, x, y, s = .8) => { const ko = eBack(p(lt, at, .35)), o = svg.querySelector('.ok'); o.setAttribute('opacity', clamp(ko * 2)); o.setAttribute('transform', `translate(${x},${y}) scale(${ko * s})`) };
const base = (box, T, h = 620) => { box.innerHTML = `<svg viewBox="0 0 900 ${h}" style="position:absolute;left:90px;top:${T}px;width:900px;height:${h}px;overflow:visible"></svg>`; return box.firstChild };
const vapor = (parent, n) => [...Array(n)].map(() => mk('path', { fill: 'none', stroke: '#f3ece0', 'stroke-linecap': 'round' }, parent));
const vaporAnim = (st, t, x0, dx, b, h, k = 1) => st.forEach((pp, i) => { pp.setAttribute('d', steamD(x0 + i * dx, b, i, t, h)); pp.setAttribute('opacity', (.14 + .06 * Math.sin(t * 1.3 + i)) * k); pp.setAttribute('stroke-width', 12 + i * 3) });

// ---- esfera con cifra (Inter 800) ----
function dial(g, x, y, big, small, col = ORO2) {
  const G = mk('g', {}, g);
  mk('circle', { r: 96, fill: CREMA, stroke: TINTA, 'stroke-width': 7 }, G);
  mk('circle', { r: 78, fill: 'none', stroke: 'rgba(26,18,10,.12)', 'stroke-width': 12 }, G);
  const arc = mk('circle', { r: 78, fill: 'none', stroke: col, 'stroke-width': 12, 'stroke-linecap': 'round', transform: 'rotate(-90)' }, G);
  const tb = mk('text', { y: small ? 6 : 20, 'text-anchor': 'middle', style: `font:800 ${big.length > 3 ? 48 : 60}px Inter;fill:${TINTA};letter-spacing:-1px` }, G); tb.textContent = big;
  if (small) { const ts = mk('text', { y: 44, 'text-anchor': 'middle', style: `font:800 28px Inter;fill:${col}` }, G); ts.textContent = small }
  const f = (k, sc) => { arc.setAttribute('stroke-dasharray', `${(490 * clamp(k)).toFixed(1)} 490`); G.setAttribute('transform', `translate(${x},${y}) scale(${sc})`); G.setAttribute('opacity', clamp(sc * 2)) };
  f.text = tb; return f;
}

// ---- SOLOMILLO (vista lateral: cilindro) · set(sellado 0..1) ----
function solomillo(parent, x, y, L = 520, Rr = 70) {
  const g = mk('g', { transform: `translate(${x},${y})` }, parent), id = ++uid;
  const d = mk('defs', {}, g);
  d.innerHTML = `<linearGradient id="sl${id}" x1="0" y1="0" x2="0" y2="1"><stop class="a" offset="0"/><stop class="b" offset=".55"/><stop class="c" offset="1"/></linearGradient>`;
  mk('ellipse', { cx: 0, cy: Rr + 10, rx: L / 2 + 20, ry: 16, fill: 'rgba(0,0,0,.28)' }, g);
  const body = mk('rect', { x: -L / 2, y: -Rr, width: L, height: Rr * 2, rx: Rr * .9, fill: `url(#sl${id})` }, g);
  const fib = mk('g', { stroke: 'rgba(255,255,255,.16)', 'stroke-width': 3, fill: 'none' }, g);
  for (let k = 0; k < 9; k++) { const xx = -L / 2 + 60 + k * (L - 120) / 8; mk('path', { d: `M${xx},${-Rr + 14} q12,${Rr} 0,${Rr * 2 - 28}` }, fib) }
  const crust = mk('g', { opacity: 0 }, g);
  for (let k = 0; k < 40; k++) mk('ellipse', { cx: (rnd() - .5) * (L - 40), cy: (rnd() - .5) * Rr * 1.6, rx: 6 + rnd() * 10, ry: 3 + rnd() * 4, fill: '#3a1a0c', opacity: .5 }, crust);
  const S = { g, body, set(k) {
    const top = hexMix('#d44a52', '#8a4a28', k), mid = hexMix(CARNE.cruda, CARNE.sellada, k), bot = hexMix('#7a1c24', '#3c1a0c', k);
    d.querySelector('.a').setAttribute('stop-color', top); d.querySelector('.b').setAttribute('stop-color', mid); d.querySelector('.c').setAttribute('stop-color', bot);
    crust.setAttribute('opacity', k); fib.setAttribute('opacity', 1 - k * .7) } };
  S.set(0); return S;
}

// ---- SARTÉN vista en tres cuartos ----
function sarten(parent, cx, cy, rx = 330, ry = 150) {
  const g = mk('g', { transform: `translate(${cx},${cy})` }, parent);
  mk('rect', { x: rx - 20, y: -18, width: 260, height: 36, rx: 18, fill: '#2a2623', transform: 'rotate(-8)' }, g);
  mk('ellipse', { cx: 0, cy: 24, rx: rx + 8, ry: ry + 6, fill: '#1a1715' }, g);
  mk('ellipse', { rx, ry, fill: '#3a3632' }, g);
  mk('ellipse', { rx: rx - 26, ry: ry - 20, fill: '#24211f' }, g);
  mk('ellipse', { rx: rx - 12, ry: ry - 9, fill: 'none', stroke: 'rgba(255,255,255,.14)', 'stroke-width': 4 }, g);
  const items = mk('g', {}, g);
  return { g, items };
}

// ---- CORTE de Wellington (sección): hojaldre › jamón › duxelles › carne (gris-marrón fuera, rosa dentro) ----
// layers: función show(k por capa) para el truco; por defecto todo visible
function corte(parent, x, y, s = 1) {
  const g = mk('g', { transform: `translate(${x},${y}) scale(${s})` }, parent);
  const R = 150;
  mk('ellipse', { cx: 8, cy: 18, rx: R + 12, ry: R * .9 + 8, fill: 'rgba(0,0,0,.3)' }, g);
  const L = {};
  L.hoj = mk('g', {}, g);
  mk('ellipse', { rx: R, ry: R * .88, fill: HOJ.dorada, stroke: '#8a5418', 'stroke-width': 5 }, L.hoj);
  for (let k = 0; k < 3; k++) mk('ellipse', { rx: R - 8 - k * 7, ry: R * .88 - 8 - k * 7, fill: 'none', stroke: k % 2 ? '#f6d48b' : '#c4842c', 'stroke-width': 3 }, L.hoj);
  L.jam = mk('ellipse', { rx: R - 30, ry: R * .88 - 30, fill: JAMON, stroke: '#9c3a40', 'stroke-width': 3 }, g);
  L.dux = mk('ellipse', { rx: R - 40, ry: R * .88 - 40, fill: DUX.seca }, g);
  for (let k = 0; k < 30; k++) { const a = rnd() * 6.28; mk('circle', { cx: Math.cos(a) * (R - 46), cy: Math.sin(a) * (R * .88 - 46), r: 3 + rnd() * 3, fill: '#6b5038' }, L.dux) }
  L.car = mk('g', {}, g);
  mk('ellipse', { rx: R - 56, ry: R * .88 - 56, fill: '#7a4a34' }, L.car);
  mk('ellipse', { rx: R - 64, ry: R * .88 - 64, fill: CARNE.rosa }, L.car);
  mk('ellipse', { rx: R - 84, ry: R * .88 - 84, fill: CARNE.centro, opacity: .85 }, L.car);
  mk('ellipse', { cx: -30, cy: -24, rx: 30, ry: 12, fill: 'rgba(255,255,255,.18)' }, L.car);
  return { g, L };
}

// ---- WELLINGTON entero (vista lateral): tronco de hojaldre con greca marcada y brillo de yema · set(dorado 0..1) ----
function wellington(parent, x, y, L = 560, H = 190, opt = {}) {
  const g = mk('g', { transform: `translate(${x},${y})` }, parent), id = ++uid;
  const d = mk('defs', {}, g);
  d.innerHTML = `<linearGradient id="wg${id}" x1="0" y1="0" x2="0" y2="1"><stop class="a" offset="0"/><stop class="b" offset=".6"/><stop class="c" offset="1"/></linearGradient>
  <clipPath id="wc${id}"><path d="M${-L / 2},${H / 2} L${-L / 2},${-H * .1} Q${-L / 2},${-H / 2} ${-L / 2 + H * .55},${-H / 2} L${L / 2 - H * .55},${-H / 2} Q${L / 2},${-H / 2} ${L / 2},${-H * .1} L${L / 2},${H / 2}Z"/></clipPath>`;
  mk('ellipse', { cx: 0, cy: H / 2 + 8, rx: L / 2 + 30, ry: 18, fill: 'rgba(0,0,0,.3)' }, g);
  const body = mk('path', { d: `M${-L / 2},${H / 2} L${-L / 2},${-H * .1} Q${-L / 2},${-H / 2} ${-L / 2 + H * .55},${-H / 2} L${L / 2 - H * .55},${-H / 2} Q${L / 2},${-H / 2} ${L / 2},${-H * .1} L${L / 2},${H / 2}Z`, fill: `url(#wg${id})`, stroke: '#8a5418', 'stroke-width': 4 }, g);
  const marks = mk('g', { 'clip-path': `url(#wc${id})`, stroke: '#9a5f1e', 'stroke-width': 4, fill: 'none', opacity: opt.marks === false ? 0 : .8 }, g);
  for (let k = -8; k <= 8; k++) { mk('path', { d: `M${k * 60 - 60},${-H / 2} l120,${H}` }, marks); mk('path', { d: `M${k * 60 + 60},${-H / 2} l-120,${H}` }, marks) }
  const shine = mk('path', { d: `M${-L / 2 + 70},${-H / 2 + 22} L${L / 2 - 70},${-H / 2 + 22}`, stroke: '#fff7da', 'stroke-width': 12, 'stroke-linecap': 'round', opacity: .35 }, g);
  const W = { g, body, marks, shine, set(k) {
    const c = k < .5 ? hexMix(HOJ.cruda, HOJ.dorada, k * 2) : hexMix(HOJ.dorada, HOJ.tostada, (k - .5) * 2);
    d.querySelector('.a').setAttribute('stop-color', hexMix(c, '#fff2c8', .25)); d.querySelector('.b').setAttribute('stop-color', c); d.querySelector('.c').setAttribute('stop-color', hexMix(c, '#5a3410', .35)) } };
  W.set(opt.k ?? .55); return W;
}

// ---- TABLA de madera ----
function tabla(parent, x, y, w = 760, h = 70) {
  const g = mk('g', { transform: `translate(${x},${y})` }, parent);
  mk('rect', { x: -w / 2, y: 0, width: w, height: h, rx: 22, fill: '#7a4a24', stroke: '#4d2c12', 'stroke-width': 5 }, g);
  mk('rect', { x: -w / 2 + 14, y: 8, width: w - 28, height: 14, rx: 7, fill: 'rgba(255,220,160,.18)' }, g);
  return g;
}

// ---- CHAMPIÑÓN ----
function champi(parent, x, y, s = 1, rot = 0) {
  const g = mk('g', { transform: `translate(${x},${y}) rotate(${rot}) scale(${s})` }, parent);
  mk('path', { d: 'M-14,0 L-18,46 Q0,54 18,46 L14,0Z', fill: '#efe6d6', stroke: '#b8a88e', 'stroke-width': 3 }, g);
  mk('path', { d: 'M-56,4 Q-56,-50 0,-52 Q56,-50 56,4 Q0,16 -56,4Z', fill: '#d8c3a4', stroke: '#9c8464', 'stroke-width': 3 }, g);
  mk('path', { d: 'M-40,-22 Q-10,-40 20,-34', fill: 'none', stroke: 'rgba(255,255,255,.45)', 'stroke-width': 6, 'stroke-linecap': 'round' }, g);
  return g;
}

// ---- LONCHA DE JAMÓN (curado), rectángulo ondulado con veta de grasa ----
function loncha(parent, x, y, w = 200, h = 120, rot = 0) {
  const g = mk('g', { transform: `translate(${x},${y}) rotate(${rot})` }, parent);
  mk('path', { d: `M${-w / 2},${-h / 2} Q0,${-h / 2 - 10} ${w / 2},${-h / 2} Q${w / 2 + 8},0 ${w / 2},${h / 2} Q0,${h / 2 + 10} ${-w / 2},${h / 2} Q${-w / 2 - 8},0 ${-w / 2},${-h / 2}Z`, fill: JAMON, stroke: '#9c3a40', 'stroke-width': 3, opacity: .96 }, g);
  mk('path', { d: `M${-w / 2 + 10},${-h / 2 + 18} Q0,${-h / 2 + 30} ${w / 2 - 10},${-h / 2 + 14}`, fill: 'none', stroke: '#f6e2d6', 'stroke-width': 10, 'stroke-linecap': 'round', opacity: .85 }, g);
  return g;
}

// ---- BROCHA ----
function brocha(parent, col = '#f2b62a') {
  const g = mk('g', {}, parent);
  mk('rect', { x: -10, y: -170, width: 20, height: 120, rx: 8, fill: '#8a5a2c' }, g);
  mk('rect', { x: -22, y: -56, width: 44, height: 22, rx: 4, fill: '#bfc4c8' }, g);
  mk('path', { d: 'M-22,-34 L22,-34 L18,10 Q0,18 -18,10Z', fill: col, stroke: '#9a6a10', 'stroke-width': 2 }, g);
  return g;
}
