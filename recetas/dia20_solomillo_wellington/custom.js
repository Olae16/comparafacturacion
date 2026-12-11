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

// ---- FILM transparente (rectángulo con brillos) ----
function filmSheet(parent, x, y, w, h) {
  const g = mk('g', { transform: `translate(${x},${y})` }, parent);
  mk('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 10, fill: 'rgba(220,235,245,.16)', stroke: 'rgba(230,240,250,.55)', 'stroke-width': 3 }, g);
  mk('path', { d: `M${-w / 2 + 30},${-h / 2 + 30} l${w * .3},0 M${w / 2 - 40},${h / 2 - 34} l${-w * .25},0`, stroke: 'rgba(255,255,255,.45)', 'stroke-width': 6, 'stroke-linecap': 'round' }, g);
  return g;
}

// gancho: el Wellington dorado en la tabla, con dos rodajas cortadas delante (el corte rosa); completo desde el fotograma 0
ILL.plato = (box, o) => {
  const svg = base(box, o.top || 700, 700); svg.style.transformOrigin = '50% 55%';
  const st = vapor(mk('g', {}, svg), 3);
  tabla(svg, 450, 420, 860, 74);
  const W = wellington(svg, 360, 300, 600, 220, { k: .62 });
  // el extremo cortado: sección a la vista en la punta derecha del tronco
  corte(svg, 680, 318, .78);
  corte(svg, 760, 470, .62).g.setAttribute('transform', 'translate(770,470) scale(.62) rotate(8)');
  const glint = [[-180, -86], [-40, -92], [100, -88]].map(([x, y]) => mk('ellipse', { cx: 360 + x, cy: 300 + y, rx: 30, ry: 7, fill: '#fff', opacity: .4 }, svg));
  // ramita de tomillo
  const th = mk('g', { transform: 'translate(120,470) rotate(-12)' }, svg);
  mk('path', { d: 'M0,0 L160,-10', stroke: '#6a5a3a', 'stroke-width': 4 }, th);
  for (let k = 0; k < 9; k++) mk('ellipse', { cx: 14 + k * 17, cy: -4 + (k % 2 ? -9 : 7), rx: 9, ry: 5, fill: k % 2 ? '#6f9a4a' : '#86b35c' }, th);
  return (lt, D, t) => {
    svg.style.opacity = 1; svg.style.transform = `scale(${lerp(1, 1.05, p(lt, 0, 7))})`;
    vaporAnim(st, t, 230, 120, 170, 140);
    glint.forEach((g, i) => g.setAttribute('opacity', .15 + .45 * Math.abs(Math.sin(t * 1.8 + i * 1.4))));
  };
};

// el truco: el corte en grande; las capas aparecen de dentro afuera, el agua (gotas) sale antes de cerrar
ILL.truco = (box, o) => {
  const T = o.top || 760, svg = base(box, T);
  const C = corte(svg, 450, 250, 1.35);
  const drops = [...Array(16)].map((_, i) => { const a = -Math.PI / 2 + (rnd() - .5) * 2.4; return { e: mk('path', { d: 'M0,-14 Q10,0 0,10 Q-10,0 0,-14Z', fill: '#8fd0f0', opacity: 0 }, svg), a, d: rnd() } });
  svg.insertAdjacentHTML('beforeend', okSVG);
  return (lt, D, t) => {
    enter(svg, lt);
    const ks = [C.L.car, C.L.dux, C.L.jam, C.L.hoj].map((e, i) => { const k = eBack(p(lt, D * (.12 + i * .14), .4)); e.setAttribute('opacity', clamp(k * 2)); return k });
    C.L.hoj.setAttribute('transform', `scale(${lerp(1.15, 1, clamp(ks[3]))})`);
    drops.forEach(dr => { const kk = p(lt, D * .2 + dr.d * D * .25, 1.1); const r = lerp(120, 330, kk);
      dr.e.setAttribute('transform', `translate(${450 + Math.cos(dr.a) * r},${250 + Math.sin(dr.a) * r * .8})`); dr.e.setAttribute('opacity', kk > 0 && kk < 1 ? .9 * (1 - kk) : 0) });
    okAnim(svg, lt, D * .78, 760, 470, .8);
  };
};

// paso 1: el solomillo se envuelve en film (tres capas) y pasa la noche en la nevera (luna)
ILL.film = (box, o) => {
  const T = o.top || 760, svg = base(box, T);
  tabla(svg, 450, 330, 820, 60);
  const S = solomillo(svg, 450, 250, 540, 72);
  const capas = [0, 1, 2].map(i => mk('rect', { x: -290 - i * 8, y: -84 - i * 8, width: 580 + i * 16, height: 168 + i * 16, rx: 80, fill: 'rgba(220,235,245,.13)', stroke: 'rgba(235,245,252,.6)', 'stroke-width': 3, opacity: 0, transform: 'translate(450,250)' }, svg));
  const tw = [-1, 1].map(s => mk('path', { d: `M${450 + s * 296},250 l${s * 40},-26 l0,52Z`, fill: 'rgba(230,240,250,.4)', stroke: 'rgba(235,245,252,.7)', 'stroke-width': 3, opacity: 0 }, svg));
  const moon = mk('g', { opacity: 0, transform: 'translate(780,70)' }, svg);
  mk('circle', { r: 56, fill: '#f6e7b0' }, moon); mk('circle', { cx: 24, cy: -14, r: 50, fill: '#112219' }, moon);
  const n3 = mk('text', { x: 120, y: 520, style: `font:800 64px Inter;fill:${CREMA}`, opacity: 0 }, svg); n3.textContent = '×3';
  return (lt, D, t) => {
    enter(svg, lt);
    capas.forEach((c, i) => { const k = eOut(p(lt, D * (.12 + i * .13), .45)); c.setAttribute('opacity', k); c.setAttribute('transform', `translate(450,250) scale(${lerp(1.3, 1, k)})`) });
    n3.setAttribute('opacity', p(lt, D * .45, .3));
    tw.forEach(e => e.setAttribute('opacity', p(lt, D * .5, .3)));
    const km = eBack(p(lt, D * .62, .4)); moon.setAttribute('opacity', clamp(km * 2)); moon.setAttribute('transform', `translate(780,70) scale(${km})`);
  };
};

// paso 2: sellar 30–60 s en sartén muy caliente; la carne pasa de roja a dorada por todas partes
ILL.sellar = (box, o) => {
  const T = o.top || 760, svg = base(box, T);
  const P = sarten(svg, 400, 300, 340, 160);
  const rot = mk('g', {}, P.items);
  const S = solomillo(rot, 0, 0, 460, 66);
  const st = vapor(mk('g', {}, svg), 4);
  const d1 = dial(svg, 790, 80, '30–60', 's');
  return (lt, D, t) => {
    enter(svg, lt);
    S.set(eInOut(p(lt, D * .15, D * .55)));
    rot.setAttribute('transform', `translate(0,${Math.sin(t * 7) * 4 * clamp(p(lt, D * .15, .3)) * (1 - p(lt, D * .72, .3))})`);
    vaporAnim(st, t, 230, 110, 200, 160, clamp(p(lt, D * .12, .4)) * (1 - .7 * p(lt, D * .75, .5)));
    d1(p(lt, D * .2, D * .5), eBack(p(lt, D * .15, .4)));
  };
};

// paso 3: duxelles — setas picadas que sueltan agua (charco, vapor) y se secan hasta pasta oscura
ILL.duxelles = (box, o) => {
  const T = o.top || 760, svg = base(box, T);
  const P = sarten(svg, 400, 320, 340, 160);
  const puddle = mk('ellipse', { rx: 280, ry: 120, fill: '#7fb6cf', opacity: 0 }, P.items);
  const bits = [...Array(110)].map(() => { const a = rnd() * 6.28, r = Math.sqrt(rnd()); return { e: mk('ellipse', { cx: Math.cos(a) * r * 270, cy: Math.sin(a) * r * 115, rx: 9 + rnd() * 6, ry: 6 + rnd() * 3, opacity: 0 }, P.items), d: rnd() } });
  const st = vapor(mk('g', {}, svg), 4);
  const ch = [champi(svg, 90, 60, .9, -12), champi(svg, 200, 40, .75, 10)];
  const d1 = dial(svg, 790, 90, '10', 'min');
  const t1 = tagWL(box, '💧', 'sueltan agua', `left:${90 + 40}px;top:${T + 520}px`, 'off');
  const t2 = tagWL(box, '✅', 'pasta seca', `left:${90 + 520}px;top:${T + 520}px`);
  return (lt, D, t) => {
    enter(svg, lt);
    ch.forEach(c => c.setAttribute('opacity', 1 - p(lt, D * .12, .3)));
    const kw = clamp(p(lt, D * .2, D * .15)) * (1 - eInOut(p(lt, D * .4, D * .35)));
    puddle.setAttribute('opacity', .5 * kw);
    const kd = eInOut(p(lt, D * .4, D * .35));
    bits.forEach(b => { const kk = p(lt, D * .05 + b.d * D * .15, .35); b.e.setAttribute('opacity', kk > 0 ? 1 : 0); b.e.setAttribute('fill', hexMix(hexMix('#cdb48e', DUX.humeda, clamp(p(lt, D * .2, .6))), DUX.seca, kd)) });
    vaporAnim(st, t, 230, 110, 220, 170, clamp(p(lt, D * .22, .4)) * (1 - .8 * kd));
    d1(p(lt, D * .3, D * .45), eBack(p(lt, D * .25, .4)));
    pop(t1, lt, D * .22, { scale: .6, dy: 20 }); t1.style.opacity = parseFloat(t1.style.opacity) * (1 - .55 * p(lt, D * .6, .5));
    pop(t2, lt, D * .72, { scale: .6, dy: 20 });
  };
};

// paso 4: el hojaldre se corta en dos y cada mitad se estira en un rectángulo; copo de frío
ILL.hojaldre = (box, o) => {
  const T = o.top || 760, svg = base(box, T);
  const h = [-1, 1].map(s => mk('rect', { x: -140, y: -110, width: 280, height: 220, rx: 12, fill: HOJ.cruda, stroke: '#c9a86a', 'stroke-width': 4 }, svg));
  const cut = mk('path', { d: 'M450,60 L450,460', stroke: CREMA, 'stroke-width': 6, 'stroke-dasharray': '18 14', opacity: 0 }, svg);
  const rod = mk('g', {}, svg);
  mk('rect', { x: -260, y: -20, width: 520, height: 40, rx: 20, fill: '#c89a62', stroke: '#7a5428', 'stroke-width': 4 }, rod);
  [-1, 1].forEach(s => mk('rect', { x: s * 260 - (s < 0 ? 70 : 0), y: -14, width: 70, height: 28, rx: 14, fill: '#8a5a2c' }, rod));
  const snow = mk('text', { x: 800, y: 110, 'text-anchor': 'middle', style: 'font:110px "Noto Color Emoji"', opacity: 0 }, svg); snow.textContent = '❄️';
  return (lt, D, t) => {
    enter(svg, lt);
    const kc = p(lt, D * .15, .35), ks = eInOut(p(lt, D * .3, .5)), kr = eInOut(p(lt, D * .45, D * .3));
    cut.setAttribute('opacity', kc * (1 - ks));
    h.forEach((r, i) => { const s = i ? 1 : -1; const x = 450 + s * lerp(140, 215, ks), w = lerp(280, 400, kr), hh = lerp(220, 300, kr);
      r.setAttribute('x', x - w / 2 + (i ? 0 : 0)); r.setAttribute('width', w * lerp(1, .98, ks) - (ks > 0 ? 12 : 0)); r.setAttribute('y', 260 - hh / 2); r.setAttribute('height', hh) });
    const ry = 260 + Math.sin(t * 5) * 70 * clamp(p(lt, D * .45, .2)) * (1 - p(lt, D * .75, .2));
    rod.setAttribute('transform', `translate(450,${ry})`); rod.setAttribute('opacity', clamp(p(lt, D * .4, .3)) * (1 - p(lt, D * .78, .3)));
    const kn = eBack(p(lt, D * .8, .35)); snow.setAttribute('opacity', clamp(kn * 2)); snow.setAttribute('transform', `translate(800,110) scale(${kn}) translate(-800,-110)`);
  };
};

// paso 5: sobre el film, 4 lonchas de jamón montadas en cuadrado; encima, la duxelles
ILL.jamon = (box, o) => {
  const T = o.top || 760, svg = base(box, T);
  filmSheet(svg, 450, 270, 760, 480);
  const L = [[-95, -60, -3], [95, -60, 4], [-95, 70, 2], [95, 70, -4]].map(([x, y, r]) => { const g = loncha(svg, 450 + x, 270 + y, 230, 150, r); g.setAttribute('opacity', 0); return { g, x, y, r } });
  const dux = mk('rect', { x: 450 - 190, y: 270 - 120, width: 380, height: 240, rx: 30, fill: DUX.seca, opacity: 0 }, svg);
  const dots = [...Array(60)].map(() => mk('circle', { cx: 450 + (rnd() - .5) * 360, cy: 270 + (rnd() - .5) * 220, r: 3 + rnd() * 4, fill: '#6b5038', opacity: 0 }, svg));
  const n = [1, 2, 3, 4].map((k, i) => { const e = mk('text', { x: 450 + L[i].x, y: 270 + L[i].y + 22, 'text-anchor': 'middle', style: `font:800 60px Inter;fill:${CREMA};paint-order:stroke;stroke:#7a2a30;stroke-width:8px`, opacity: 0 }, svg); e.textContent = k; return e });
  return (lt, D, t) => {
    enter(svg, lt);
    L.forEach((l, i) => { const k = eBack(p(lt, D * (.1 + i * .09), .35)); l.g.setAttribute('opacity', clamp(k * 2)); l.g.setAttribute('transform', `translate(${450 + l.x + Math.sign(l.x) * (1 - k) * 120},${270 + l.y}) rotate(${l.r})`);
      n[i].setAttribute('opacity', clamp(p(lt, D * (.14 + i * .09), .2)) * (1 - p(lt, D * .52, .25))) });
    const kd = eInOut(p(lt, D * .58, D * .25));
    dux.setAttribute('opacity', kd); dux.setAttribute('width', 380 * kd); dux.setAttribute('x', 450 - 190);
    dots.forEach(d => d.setAttribute('opacity', +d.getAttribute('cx') < 260 + 380 * kd ? kd : 0));
  };
};

// paso 6: la carne sobre la duxelles; se enrolla con el film en un cilindro y se cierra como un caramelo; 30 min
ILL.enrollar = (box, o) => {
  const T = o.top || 760, svg = base(box, T);
  const flat = mk('g', {}, svg);
  filmSheet(flat, 450, 290, 760, 380);
  mk('rect', { x: 450 - 330, y: 290 - 140, width: 660, height: 280, rx: 20, fill: JAMON, stroke: '#9c3a40', 'stroke-width': 3 }, flat);
  mk('rect', { x: 450 - 300, y: 290 - 112, width: 600, height: 224, rx: 26, fill: DUX.seca }, flat);
  const meat = mk('g', {}, svg); const S = solomillo(meat, 0, 0, 500, 66); S.set(1);
  const log = mk('g', { opacity: 0 }, svg);
  mk('rect', { x: -300, y: -92, width: 600, height: 184, rx: 88, fill: JAMON, stroke: '#9c3a40', 'stroke-width': 4 }, log);
  for (let k = -2; k <= 2; k++) mk('path', { d: `M${k * 110 - 30},-88 q40,90 0,176`, stroke: '#f2d6cc', 'stroke-width': 6, fill: 'none', opacity: .6 }, log);
  mk('rect', { x: -316, y: -104, width: 632, height: 208, rx: 100, fill: 'rgba(220,235,245,.16)', stroke: 'rgba(235,245,252,.65)', 'stroke-width': 3 }, log);
  [-1, 1].forEach(s => mk('path', { d: `M${s * 312},-30 l${s * 70},-46 l0,152 l${-s * 70},-46Z`, fill: 'rgba(230,240,250,.35)', stroke: 'rgba(235,245,252,.75)', 'stroke-width': 3 }, log));
  const d1 = dial(svg, 790, 80, '30', 'min');
  const snow = mk('text', { x: 110, y: 120, 'text-anchor': 'middle', style: 'font:100px "Noto Color Emoji"', opacity: 0 }, svg); snow.textContent = '❄️';
  return (lt, D, t) => {
    enter(svg, lt);
    const km = eOut(p(lt, D * .08, .45)); meat.setAttribute('transform', `translate(450,${lerp(80, 290, km)})`); meat.setAttribute('opacity', clamp(km * 3) * (1 - p(lt, D * .45, .15)));
    const kr = eInOut(p(lt, D * .3, D * .2));
    flat.setAttribute('opacity', 1 - kr); flat.setAttribute('transform', `translate(450,290) scale(1,${lerp(1, .3, kr)}) translate(-450,-290)`);
    log.setAttribute('opacity', kr); log.setAttribute('transform', `translate(450,300) scale(${lerp(.9, 1, kr)})`);
    d1(p(lt, D * .6, D * .3), eBack(p(lt, D * .55, .4)));
    snow.setAttribute('opacity', p(lt, D * .6, .3));
  };
};

// paso 7: brocha con yema sobre el hojaldre; el cilindro se envuelve, se recorta y se vuelve a pintar; 30 min más
ILL.envolver = (box, o) => {
  const T = o.top || 760, svg = base(box, T);
  const sheet = mk('rect', { x: 450 - 360, y: 300 - 190, width: 720, height: 380, rx: 12, fill: HOJ.cruda, stroke: '#c9a86a', 'stroke-width': 4 }, svg);
  const wash = mk('rect', { x: 450 - 360, y: 300 - 190, width: 0, height: 380, rx: 12, fill: '#f5c64a', opacity: .45 }, svg);
  const log = mk('rect', { x: 450 - 290, y: 300 - 80, width: 580, height: 160, rx: 76, fill: JAMON, stroke: '#9c3a40', 'stroke-width': 4 }, svg);
  const W = wellington(svg, 450, 300, 600, 210, { k: .08, marks: false }); W.g.setAttribute('opacity', 0);
  const b = brocha(svg);
  const scraps = [-1, 1].map(s => mk('rect', { x: 450 + s * 330 - 30, y: 200, width: 60, height: 200, rx: 8, fill: HOJ.cruda, stroke: '#c9a86a', 'stroke-width': 3, opacity: 0 }, svg));
  const d1 = dial(svg, 790, 60, '30', 'min');
  return (lt, D, t) => {
    enter(svg, lt);
    const kb = p(lt, D * .08, D * .25); wash.setAttribute('width', 720 * kb);
    const kw = eInOut(p(lt, D * .38, D * .18));
    sheet.setAttribute('opacity', 1 - kw); wash.setAttribute('opacity', .45 * (1 - kw)); log.setAttribute('opacity', 1 - kw);
    W.g.setAttribute('opacity', kw);
    const kt = p(lt, D * .55, .4); scraps.forEach((s, i) => { s.setAttribute('opacity', kt > 0 && kt < 1 ? 1 - kt : 0); s.setAttribute('transform', `translate(${(i ? 1 : -1) * 80 * kt},${60 * kt})`) });
    const kg = p(lt, D * .62, D * .15); W.set(lerp(.08, .3, kg)); W.shine.setAttribute('opacity', .35 + .4 * kg);
    // brocha: barre la plancha y luego el tronco; nunca sale de la caja
    let bx, by, bo;
    if (lt < D * .36) { bx = 450 - 340 + 680 * kb; by = 300 + Math.sin(t * 9) * 60; bo = clamp(p(lt, D * .05, .2)) }
    else { bx = 450 - 280 + 560 * kg; by = 220 + Math.sin(t * 9) * 8; bo = clamp(p(lt, D * .6, .2)) * (1 - p(lt, D * .8, .2)) }
    b.setAttribute('transform', `translate(${bx},${by}) rotate(20)`); b.setAttribute('opacity', bo);
    d1(p(lt, D * .88, D * .1), eBack(p(lt, D * .86, .4)));
  };
};

// paso 8: horno a 200 °C 15–20 min: se marca, se dora; reposo de 10 min y corte (rosa por dentro)
ILL.horno = (box, o) => {
  const T = o.top || 780, svg = base(box, T);
  const ov = mk('g', {}, svg);
  mk('rect', { x: 120, y: 40, width: 560, height: 400, rx: 30, fill: '#2b2b2b', stroke: '#111', 'stroke-width': 6 }, ov);
  mk('rect', { x: 160, y: 110, width: 480, height: 300, rx: 18, fill: '#1a0e06' }, ov);
  const glow = mk('rect', { x: 160, y: 110, width: 480, height: 300, rx: 18, fill: '#ff9a2e', opacity: 0 }, ov);
  [0, 1, 2].forEach(k => mk('circle', { cx: 230 + k * 70, cy: 75, r: 16, fill: '#555' }, ov));
  const W = wellington(svg, 400, 320, 380, 140, { k: .3 });
  const d1 = dial(svg, 790, 130, '200', '°C'), d2 = dial(svg, 790, 360, '15–20', 'min');
  const cut = mk('g', { opacity: 0 }, svg);
  tabla(cut, 400, 400, 640, 60);
  const W2 = wellington(cut, 330, 330, 360, 140, { k: .68 });
  const C1 = corte(cut, 560, 330, .5), C2 = corte(cut, 640, 360, .45);
  return (lt, D, t) => {
    enter(svg, lt);
    const kg = eInOut(p(lt, D * .12, D * .35));
    W.set(lerp(.3, .68, kg)); glow.setAttribute('opacity', .18 + .08 * Math.sin(t * 3));
    d1(p(lt, D * .1, D * .2), eBack(p(lt, D * .08, .4))); d2(p(lt, D * .2, D * .3), eBack(p(lt, D * .16, .4)));
    const ks = eInOut(p(lt, D * .55, .5));
    ov.setAttribute('opacity', 1 - ks); W.g.setAttribute('opacity', 1 - ks);
    cut.setAttribute('opacity', ks);
    d1.text.parentNode.setAttribute('visibility', ks > .5 ? 'hidden' : 'visible'); d2.text.parentNode.setAttribute('visibility', ks > .5 ? 'hidden' : 'visible');
    C2.g.setAttribute('transform', `translate(${640 + 40 * eOut(p(lt, D * .7, .5))},360) scale(.45)`);
  };
};
