// Extra · Almendras garrapiñadas — ilustraciones, escenas y fondo propios.
// Se ejecuta dentro de engine.html con acceso a sus helpers (mk, div, pop, p, lerp, eBack, eOut, eInOut, rnd, hexMix, steamD, md, chipHTML, ILL, SCENES…)
// Todas las ilustraciones dibujan en coordenadas de página (1080×1920) y se quedan por debajo de y≈690
// (debajo de títulos y chips) y por encima de y≈1420 en los pasos (encima de los subtítulos).

// ---- fondo: guirnaldas de bombillas de feria, fijas arriba (no cruzan ningún texto) ----
const DECO = document.getElementById('deco');
const BCOL = ['#FFB547', '#FFF1DC', '#ff6b5e', '#8fd18a'];
const bombillas = [];
for (let g = 0; g < 2; g++) for (let i = 0; i <= 12; i++) {
  const u = i / 12, x = -20 + u * 1120, y = (g ? 44 : 20) + Math.sin(u * Math.PI * (g ? 3 : 2)) ** 2 * (g ? 70 : 96), c = BCOL[(i + g) % 4];
  bombillas.push({ d: div('bomb12', null, `left:${x - 11}px;top:${y - 11}px;width:22px;height:22px;background:${c};box-shadow:0 0 22px 8px ${c}66`, DECO), ph: i * 1.7 + g * 2.1 });
}
window.ON_RENDER = t => { for (const b of bombillas) b.d.style.opacity = .45 + .55 * Math.abs(Math.sin(t * 1.6 + b.ph)); };

// ---- escenas propias ----
SCENES.gancho = ({ s, add }) => {
  add(s.badge, 'rn', '', { instant: true });
  add(md(s.title), 'c title hk', 'top:296px;padding:0 30px', { instant: true });
  add(`<span>${s.sub}</span>`, 'c sub hk', 'top:618px', { instant: true });
};
SCENES.cierre = ({ s, add, anims }) => {
  add(md(s.title), 'c title', 'top:270px;padding:0 50px;font-size:108px', { at: .05, dy: 60 });
  const cw = add('', 'chips', 'left:50px;right:50px;top:536px', { at: 0, raw: true });
  const ch = div('chip cta', chipHTML(s.chip), null, cw); anims.push([ch, { at: .3, scale: .6, dy: 20 }]);
  add(md(s.sub), 'c sub', 'top:654px;padding:0 70px', { at: .5 });
};
// Paso de cantidades: tres tarjetas con la cifra grande; cada una entra cuando la voz la nombra
// y en ese momento el ingrediente cae a la sartén (los tiempos salen de las marcas de la voz).
SCENES.cantidades = ({ s, add, stepLabel }) => {
  add(`<span class="badge">${stepLabel()}</span>`, 'c', 'top:250px', { at: .05 });
  const norm = w => w.toLowerCase().replace(/[^a-záéíóúñ]/g, '');
  const D = s.end - s.start, at = s.items.map((it, i) => {
    const w = (s.words || []).find(w => norm(w.w) === norm(it[2]));
    return w ? Math.max(.05, w.start - s.start - .12) : .1 + i * D * .25;
  });
  s.items.forEach((it, i) => add(`<b>${it[0]}</b><span>${it[1]}</span>`, 'qty', `left:${48 + i * 336}px`, { at: at[i], scale: .6, dy: 30 }));
  s.illus.dropAt = at;
};

// ---- piezas comunes ----
const page = (box, defs = '') => {
  box.innerHTML = `<svg viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:visible"><defs>${defs}</defs></svg>`;
  return box.firstChild;
};
const ALM = 'M-50,0 C-50,-34 -10,-37 20,-29 C41,-23 53,-9 53,0 C53,9 41,23 20,29 C-10,37 -50,34 -50,0 Z';
const inAlm = () => { for (;;) { const x = -46 + rnd() * 94, y = -30 + rnd() * 60; if ((x - 2) ** 2 / 46 ** 2 + y ** 2 / 29 ** 2 < 1) return [x, y]; } };
// Una almendra con tres capas superpuestas: cruda (con piel), con costra de azúcar seco («arena») y garrapiñada.
// Devuelve el grupo y las capas para poder fundir de una a otra con la opacidad.
function nut(parent, det = 1) {
  const g = mk('g', {}, parent);
  const raw = mk('g', {}, g);
  mk('path', { d: ALM, fill: '#a9683a', stroke: '#74401f', 'stroke-width': 3 }, raw);
  for (let k = -2; k <= 2; k++) mk('path', { d: `M-40,${k * 9} Q0,${k * 13} 44,${k * 5}`, fill: 'none', stroke: '#8a5029', 'stroke-width': 2, opacity: .7 }, raw);
  mk('ellipse', { cx: -8, cy: -13, rx: 26, ry: 7, fill: '#fff', opacity: .2 }, raw);
  const wet = mk('g', { opacity: 0 }, g);
  mk('ellipse', { cx: -6, cy: -12, rx: 30, ry: 9, fill: '#fff', opacity: .55 }, wet);
  mk('ellipse', { cx: 24, cy: 10, rx: 10, ry: 4, fill: '#fff', opacity: .4 }, wet);
  const sand = mk('g', { opacity: 0 }, g);
  mk('path', { d: ALM, fill: '#e9d8b3', stroke: '#c9b384', 'stroke-width': 3, transform: 'scale(1.13)' }, sand);
  for (let k = 0; k < 16 * det; k++) { const [x, y] = inAlm(); mk('circle', { cx: x * 1.08, cy: y * 1.08, r: (2 + rnd() * 3.5) / Math.sqrt(det), fill: rnd() < .5 ? '#fffaf0' : '#cdb98c' }, sand); }
  const car = mk('g', { opacity: 0 }, g);
  mk('path', { d: ALM, fill: '#a85a17', stroke: '#5f2d0c', 'stroke-width': 4, transform: 'scale(1.14)' }, car);
  const bumps = mk('g', {}, car), hi = mk('g', {}, car);
  for (let k = 0; k < 9 * det; k++) {
    const [x, y] = inAlm(), r = (9 + rnd() * 9) / Math.sqrt(det);
    mk('circle', { cx: x * 1.1, cy: y * 1.1, r, fill: ['#c9781f', '#b9681a', '#d98d2c', '#96500f'][k % 4], stroke: '#6b340d', 'stroke-width': 1.5 / det }, bumps);
    mk('ellipse', { cx: x * 1.1 - r * .3, cy: y * 1.1 - r * .35, rx: r * .38, ry: r * .2, fill: '#fff3d6', opacity: .8, transform: `rotate(-25 ${x * 1.1} ${y * 1.1})` }, hi);
  }
  mk('ellipse', { cx: -10, cy: -15, rx: 28, ry: 7, fill: '#fff', opacity: .38 }, hi);
  return { g, raw, wet, sand, car };
}
// pesos de cada capa según el estado: raw → wet (en almíbar) → sand → car
const ST = { raw: 0, wet: 1, sand: 2, car: 3 };
function setNut(n, a, b, k) {
  const w = [0, 0, 0, 0]; w[ST[a]] += 1 - k; w[ST[b]] += k;
  n.wet.setAttribute('opacity', w[1]); n.sand.setAttribute('opacity', w[2]); n.car.setAttribute('opacity', w[3]);
  return w;
}
const STAR = r => `M0,${-r} Q0,0 ${r},0 Q0,0 0,${r} Q0,0 ${-r},0 Q0,0 0,${-r} Z`;
function glints(parent, pts) { return pts.map(([x, y, r], i) => ({ e: mk('path', { d: STAR(r || 30), fill: '#fff', opacity: 0 }, parent), x, y, ph: i * 1.9 })); }
function animGlints(gl, t, amp = 1) { gl.forEach(s => { const k = Math.max(0, Math.sin(t * 3.2 + s.ph)) ** 3; s.e.setAttribute('opacity', k * amp); s.e.setAttribute('transform', `translate(${s.x},${s.y}) rotate(${t * 40}) scale(${.4 + k * .8})`); }); }
function dialG(parent, x, y) {
  const g = mk('g', { opacity: 0 }, parent);
  mk('circle', { r: 104, fill: 'rgba(25,6,11,.95)', stroke: 'rgba(255,241,220,.25)', 'stroke-width': 14 }, g);
  const arc = mk('circle', { r: 104, fill: 'none', stroke: '#FFB547', 'stroke-width': 14, 'stroke-linecap': 'round', transform: 'rotate(-90)', 'stroke-dasharray': 654, 'stroke-dashoffset': 654 }, g);
  const tx = mk('text', { y: 18, 'text-anchor': 'middle', 'font-family': 'Inter', 'font-weight': 800, 'font-size': 92, 'letter-spacing': -3, fill: '#FFF1DC' }, g); tx.textContent = '0';
  const u = mk('text', { y: 62, 'text-anchor': 'middle', 'font-family': 'Inter', 'font-weight': 800, 'font-size': 34, fill: '#FFB547' }, g); u.textContent = 'min';
  return (lt, D, to, label) => { const k0 = eBack(p(lt, .2, .4)), k = eInOut(p(lt, .35, D * .55)); g.setAttribute('opacity', clamp(p(lt, .2, .2))); g.setAttribute('transform', `translate(${x},${y}) scale(${lerp(.5, 1, k0)})`); arc.setAttribute('stroke-dashoffset', 654 * (1 - k)); if (label) { tx.textContent = label; tx.setAttribute('font-size', 60); tx.setAttribute('y', 10); tx.setAttribute('letter-spacing', -2); } else tx.textContent = Math.round(k * to); };
}

// ---- SARTÉN vista desde arriba: almendras + almíbar que hierve → arena → caramelo ----
ILL.sarten = (box, o) => {
  const id = ++uid, cy = o.top ?? 1070, sc = o.sc ?? 1, a = o.state || 'wet', b = o.stateTo || a, N = 24;
  const svg = page(box, `<radialGradient id="pf${id}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#34343a"/><stop offset=".85" stop-color="#1d1d21"/><stop offset="1" stop-color="#2c2c31"/></radialGradient><clipPath id="pc${id}"><circle r="298"/></clipPath>`);
  const G = mk('g', {}, svg);
  mk('rect', { x: 300, y: -36, width: 330, height: 72, rx: 36, fill: '#141416', transform: 'rotate(16)' }, G);
  mk('circle', { r: 336, fill: '#0b0b0d' }, G); mk('circle', { r: 322, fill: '#4a4a50' }, G); mk('circle', { r: 302, fill: `url(#pf${id})` }, G);
  const C = mk('g', { 'clip-path': `url(#pc${id})` }, G);
  const liq = mk('g', { opacity: 0 }, C);
  mk('circle', { r: 298, fill: 'rgba(255,232,180,.34)' }, liq);
  mk('path', { d: 'M-240,-120 Q-140,-250 40,-262', fill: 'none', stroke: '#fff', 'stroke-width': 14, 'stroke-linecap': 'round', opacity: .28 }, liq);
  const carF = mk('circle', { r: 298, fill: 'rgba(200,110,25,.3)', opacity: 0 }, C);
  const sandF = mk('g', { opacity: 0 }, C);
  for (let i = 0; i < 230; i++) { const an = rnd() * 6.283, r = Math.sqrt(rnd()) * 292; mk('circle', { cx: Math.cos(an) * r, cy: Math.sin(an) * r, r: 2.5 + rnd() * 5, fill: ['#f3e6c6', '#fffaf0', '#d8c49a'][i % 3] }, sandF); }
  const sugar = mk('g', { opacity: 0 }, C);
  for (let i = 0; i < 150; i++) { const an = rnd() * 6.283, r = Math.sqrt(rnd()) * 170; mk('circle', { cx: Math.cos(an) * r, cy: Math.sin(an) * r * .9, r: 4 + rnd() * 7, fill: i % 2 ? '#ffffff' : '#f1ece2' }, sugar); }
  const gN = mk('g', {}, C);
  const nuts = [...Array(N)].map((_, i) => { const n = nut(gN); return Object.assign(n, { r: 246 * Math.sqrt((i + .5) / N), an: i * 2.39996, rot: rnd() * 360, d: rnd(), i }); });
  const gB = mk('g', { opacity: 0 }, C);
  const bubs = [...Array(30)].map(() => { const an = rnd() * 6.283, r = Math.sqrt(rnd()) * 270; return { c: mk('circle', { fill: 'rgba(255,255,255,.2)', stroke: '#fff', 'stroke-width': 3 }, gB), x: Math.cos(an) * r, y: Math.sin(an) * r, ph: rnd(), sp: .9 + rnd() * .9, k: .6 + rnd() * .6 }; });
  const gl = o.glint ? glints(C, [[-150, -90], [90, -170], [170, 60], [-40, 110], [-200, 120], [40, -20]]) : [];
  // cuchara de madera: el mango sale hacia la derecha, por debajo de los chips
  let spoon = null;
  if (o.stir !== false) { spoon = mk('g', {}, G); spoon.L = mk('line', { stroke: '#c0915a', 'stroke-width': 34, 'stroke-linecap': 'round' }, spoon); spoon.H = mk('ellipse', { rx: 66, ry: 46, fill: '#d6a86c', stroke: '#9c7040', 'stroke-width': 5 }, spoon); }
  // ingredientes que caen (paso de cantidades): tres cuencos bajo las tarjetas
  let drop = null;
  if (o.drops) {
    const yTop = (640 - cy) / sc, mkBowl = (x, col, rim) => { const g = mk('g', { opacity: 0 }, G); mk('path', { d: 'M-78,0 A78,58 0 0 0 78,0 Z', fill: col }, g); mk('ellipse', { rx: 78, ry: 16, fill: rim }, g); return { g, x }; };
    drop = { yTop, bowls: [mkBowl(-330, '#b98652', '#8a5f35'), mkBowl(0, '#f4efe6', '#ffffff'), mkBowl(330, '#bcdcf0', '#e4f3fb')] };
    drop.grains = [...Array(34)].map((_, i) => ({ c: mk('circle', { r: 5 + rnd() * 4, fill: '#fff', opacity: 0 }, G), ph: i / 34, dx: (rnd() - .5) * 60 }));
    drop.water = mk('path', { fill: 'none', stroke: 'rgba(190,228,255,.85)', 'stroke-width': 26, 'stroke-linecap': 'round', opacity: 0 }, G);
  }
  const dial = o.dial ? dialG(svg, 176, cy - 262) : null;
  return (lt, D, t) => {
    const ent = eBack(p(lt, 0, .5));
    G.setAttribute('transform', `translate(540,${cy + (1 - ent) * 60}) scale(${sc})`);
    const K = eInOut(p(lt, D * (o.from ?? .2), D * (o.span ?? .5)));
    const W = [0, 0, 0, 0]; W[ST[a]] += 1 - K; W[ST[b]] += K;
    let liqO = W[1], sugarO = 0;
    const stir = o.stir !== false, th = t * 2.6;
    nuts.forEach(n => {
      const k = clamp(K * 1.5 - n.d * .5); setNut(n, a, b, k);
      let an = n.an, r = n.r, rot = n.rot, y0 = 0, op = 1;
      if (stir) { an += t * .4 + .12 * Math.sin(t * 2.3 + n.i); r *= 1 + .05 * Math.sin(t * 3.1 + n.i * 1.7); rot += 28 * Math.sin(t * 1.9 + n.i); }
      let x = Math.cos(an) * r, y = Math.sin(an) * r;
      if (drop) { const at = o.dropAt[0] + .15 + n.d * .5, k2 = p(lt, at, .4); op = lt < at ? 0 : 1; const e = k2 * k2; x = lerp(-330 + (n.d - .5) * 90, x, e); y = lerp(drop.yTop + 20, y, e); rot += (1 - k2) * 200; }
      n.g.setAttribute('opacity', op); n.g.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(1.06)`);
    });
    if (drop) {
      const [t0, t1, t2] = o.dropAt;
      drop.bowls.forEach((bw, i) => { const at = o.dropAt[i], k = eBack(p(lt, at - .05, .3)), out = p(lt, at + 1.15, .25), tilt = eInOut(p(lt, at + .1, .3)) * (1 - p(lt, at + .9, .25)); bw.g.setAttribute('opacity', clamp(k * 2) * (1 - out)); bw.g.setAttribute('transform', `translate(${bw.x},${drop.yTop}) rotate(${(i === 2 ? -1 : 1) * tilt * 55}) scale(${lerp(.5, 1, k)})`); });
      const sOn = lt > t1 + .25 && lt < t1 + 1.05;
      drop.grains.forEach(g => { const ph = ((lt - t1) * 2.6 + g.ph) % 1; g.c.setAttribute('opacity', sOn ? 1 : 0); g.c.setAttribute('cx', lerp(40, g.dx, ph)); g.c.setAttribute('cy', lerp(drop.yTop + 30, -20 + g.dx * .3, ph * ph)); });
      const sIn = eOut(p(lt, t1 + .45, .7)), wIn = eInOut(p(lt, t2 + .3, .8));
      sugarO = sIn * (1 - wIn * .55); liqO = wIn * .9;
      sugar.setAttribute('transform', `scale(${lerp(.3, 1, sIn) * (1 + wIn * .45)})`);
      const wOn = clamp(p(lt, t2 + .2, .15)) * (1 - p(lt, t2 + .95, .2));
      drop.water.setAttribute('opacity', wOn); drop.water.setAttribute('d', `M285,${drop.yTop + 30} Q${200 + Math.sin(lt * 9) * 8},${drop.yTop + 90} ${90 + Math.sin(lt * 7) * 10},-10`);
      nuts.forEach(n => n.wet.setAttribute('opacity', wIn));
    }
    liq.setAttribute('opacity', liqO); sugar.setAttribute('opacity', sugarO);
    sandF.setAttribute('opacity', W[2]); carF.setAttribute('opacity', W[3]);
    if (stir) sandF.setAttribute('transform', `rotate(${t * 23})`);
    // burbujas: el tamaño crece con la escena (o.bubbles = [de, a])
    const bb = o.bubbles ? lerp(o.bubbles[0], o.bubbles[1], p(lt, 0, D * .85)) : 0;
    gB.setAttribute('opacity', o.bubbles ? W[1] : 0);
    bubs.forEach(bu => { const ph = (t * bu.sp + bu.ph) % 1; bu.c.setAttribute('cx', bu.x); bu.c.setAttribute('cy', bu.y); bu.c.setAttribute('r', (6 + bb * 40 * bu.k) * Math.sin(ph * 1.7) ** .7); bu.c.setAttribute('opacity', ph > .88 ? 0 : 1 - ph * .5); });
    animGlints(gl, t, W[3]);
    if (spoon) { const hx = Math.cos(th) * 150, hy = Math.sin(th) * 140, px = 640, py = -250; spoon.L.setAttribute('x1', hx); spoon.L.setAttribute('y1', hy); spoon.L.setAttribute('x2', px); spoon.L.setAttribute('y2', py); spoon.H.setAttribute('transform', `translate(${hx},${hy}) rotate(${Math.atan2(py - hy, px - hx) * 57.3})`); }
    if (dial) dial(lt, D, o.dial.to, o.dial.label);
  };
};

// ---- LUPA: una almendra enorme; la costra de arena se funde y queda caramelo brillante ----
ILL.lupa = (box, o) => {
  const svg = page(box), cy = o.top ?? 1070;
  const halo = mk('circle', { cx: 540, cy, r: 350, fill: 'rgba(255,181,71,.10)', stroke: 'rgba(255,181,71,.5)', 'stroke-width': 8 }, svg);
  const G = mk('g', {}, svg), n = nut(G, 5);
  const loose = [...Array(46)].map(() => { const an = rnd() * 6.283, r = 60 + rnd() * 16; return { c: mk('circle', { r: 1 + rnd() * 1.6, fill: rnd() < .5 ? '#fffaf0' : '#d8c49a' }, G), x: Math.cos(an) * r, y: Math.sin(an) * r * .68, d: rnd() }; });
  const gl = glints(svg, [[400, cy - 90, 46], [640, cy - 120, 38], [700, cy + 40, 44], [470, cy + 90, 34], [560, cy - 20, 30]]);
  return (lt, D, t) => {
    const K = eInOut(p(lt, D * (o.from ?? .2), D * (o.span ?? .5))), ent = eBack(p(lt, 0, .5));
    setNut(n, 'sand', 'car', K);
    G.setAttribute('transform', `translate(540,${cy}) rotate(${-14 + Math.sin(t * 1.4) * 5}) scale(${lerp(4.2, 5.4, ent) * (1 + .03 * Math.sin(t * 2.2))})`);
    halo.setAttribute('r', 340 + Math.sin(t * 2.2) * 10);
    loose.forEach(l => { const k = clamp(K * 1.6 - l.d * .6); l.c.setAttribute('cx', lerp(l.x, l.x * .82, k)); l.c.setAttribute('cy', lerp(l.y, l.y * .82, k)); l.c.setAttribute('opacity', 1 - k); });
    animGlints(gl, t, K);
  };
};

// ---- PAPEL de horno: las garrapiñadas volcadas en un montón; dos cucharas las separan ----
ILL.papel = (box, o) => {
  const svg = page(box), cy = o.top ?? 1075, N = 15;
  mk('rect', { x: 90, y: cy - 310, width: 900, height: 620, rx: 18, fill: '#f1e4cb', stroke: '#d6c39c', 'stroke-width': 5, transform: `rotate(-3 540 ${cy})` }, svg);
  mk('path', { d: `M120,${cy - 120} L960,${cy - 150} M130,${cy + 110} L950,${cy + 90}`, stroke: '#e3d3b0', 'stroke-width': 4, fill: 'none' }, svg);
  const glow = o.hot ? mk('ellipse', { cx: 540, cy, rx: 400, ry: 250, fill: '#ff4a2e', opacity: 0, style: 'filter:blur(40px)' }, svg) : null;
  const G = mk('g', {}, svg);
  const nuts = [...Array(N)].map((_, i) => { const n = nut(G); setNut(n, 'car', 'car', 1); const c = i % 5, r = Math.floor(i / 5); return Object.assign(n, { cx: 540 + (rnd() - .5) * 190, cy0: cy + (rnd() - .5) * 130, tx: 200 + c * 170 + (rnd() - .5) * 50, ty: cy - 170 + r * 170 + (rnd() - .5) * 50, rot: rnd() * 360, d: (Math.abs(c - 2) / 2) * .5 + rnd() * .3 }); });
  const mkSpoon = dir => { const g = mk('g', {}, svg); mk('rect', { x: 40, y: -13, width: 520, height: 26, rx: 13, fill: '#c9ced4' }, g); mk('ellipse', { rx: 70, ry: 46, fill: '#e6e9ec', stroke: '#a7aeb6', 'stroke-width': 5 }, g); mk('ellipse', { cx: -12, cy: -10, rx: 34, ry: 16, fill: '#fff', opacity: .7 }, g); return { g, dir }; };
  const spoons = o.spread ? [] : [mkSpoon(-1), mkSpoon(1)];
  const gl = glints(svg, [[300, cy - 150], [540, cy - 40], [800, cy - 120], [380, cy + 140], [720, cy + 150], [880, cy + 30]]);
  const heat = o.hot ? [...Array(5)].map(() => mk('path', { fill: 'none', stroke: '#ffb39a', 'stroke-width': 12, 'stroke-linecap': 'round' }, svg)) : [];
  const no = o.hot ? div('a emo', '🚫', `left:400px;top:${cy - 140}px;width:280px;font-size:250px;line-height:280px;text-align:center;opacity:0`, box) : null;
  return (lt, D, t) => {
    const S = o.spread ? 1 : eInOut(p(lt, D * .22, D * .55));
    nuts.forEach(n => { const k = o.spread ? 1 : clamp(S * 1.5 - n.d * .5), dropK = o.spread ? 1 : p(lt, .05 + n.d * .2, .3); n.g.setAttribute('opacity', dropK > 0 ? 1 : 0); n.g.setAttribute('transform', `translate(${lerp(n.cx, n.tx, k).toFixed(1)},${(lerp(n.cy0, n.ty, k) - (1 - dropK * dropK) * 260).toFixed(1)}) rotate(${(n.rot + (1 - dropK) * 160 + k * 40).toFixed(1)}) scale(${o.spread ? 1.38 : 1.3})`); });
    spoons.forEach(sp => { const sw = Math.sin(lt * 4.2 + (sp.dir > 0 ? 1.2 : 0)), x = 540 + sp.dir * lerp(70, 330, S) + sp.dir * sw * 40, y = cy + sp.dir * 60 + sw * 50; sp.g.setAttribute('opacity', clamp(p(lt, D * .12, .25))); sp.g.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${sp.dir > 0 ? -8 : 188})`); });
    animGlints(gl, t, o.spread ? 1 : S);
    if (o.hot) {
      glow.setAttribute('opacity', .22 + .14 * Math.sin(t * 5));
      heat.forEach((h, i) => { h.setAttribute('d', steamD(210 + i * 165, cy - 200, i, t * 1.5, 150)); h.setAttribute('opacity', .35 + .2 * Math.sin(t * 2 + i)); });
      const k = eBack(p(lt, D * .28, .35)); no.style.opacity = clamp(p(lt, D * .28, .15)) * .96; no.style.transform = `scale(${lerp(.4, 1, k) * (1 + .05 * Math.sin(t * 6))})`;
    }
  };
};

// ---- MONTÓN (gancho y cierre): cucurucho de feria que vuelca garrapiñadas sobre un montón que brilla ----
ILL.monton = (box, o) => {
  const id = ++uid, cx = o.cx ?? 540, cy = o.cy ?? 1240, sc = o.sc ?? 1;
  const svg = page(box, `<pattern id="ry${id}" width="64" height="64" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><rect width="64" height="64" fill="#FFF1DC"/><rect width="32" height="64" fill="#c8303f"/></pattern>`);
  const G = mk('g', {}, svg);
  mk('ellipse', { cx: 0, cy: 178, rx: 450, ry: 64, fill: 'rgba(0,0,0,.4)' }, G);
  mk('ellipse', { cx: 0, cy: 160, rx: 430, ry: 58, fill: '#f1e4cb' }, G);
  // cucurucho: punta arriba a la izquierda, boca hacia el montón
  const cone = mk('g', {}, G);
  mk('path', { d: 'M-455,-400 L-168,-318 L-318,-150 Z', fill: `url(#ry${id})`, stroke: '#7d1522', 'stroke-width': 5, 'stroke-linejoin': 'round' }, cone);
  mk('ellipse', { cx: -243, cy: -234, rx: 113, ry: 40, fill: '#5a2a12', stroke: '#7d1522', 'stroke-width': 5, transform: 'rotate(-48 -243 -234)' }, cone);
  const inCone = [[-262, -250, 30], [-232, -214, 110]].map(([x, y, r]) => { const n = nut(cone); setNut(n, 'car', 'car', 1); n.g.setAttribute('transform', `translate(${x},${y}) rotate(${r}) scale(1.25)`); return n; });
  // montón: filas de atrás (arriba) a delante (abajo)
  const rows = [[1, -205], [3, -140], [4, -62], [5, 22], [6, 104]];
  const heap = []; const gH = mk('g', {}, G);
  rows.forEach(([n, y], ri) => { for (let i = 0; i < n; i++) { const nn = nut(gH); setNut(nn, 'car', 'car', 1); heap.push(Object.assign(nn, { x: (i - (n - 1) / 2) * 128 + (rnd() - .5) * 26 + 40 - ri * 8, y: y + (rnd() - .5) * 22, rot: rnd() * 360, ph: rnd() * 6.28 })); } });
  // las que caen del cucurucho, golpean el montón y rebotan hacia la derecha, en bucle
  const fall = [...Array(9)].map((_, i) => { const n = nut(G); setNut(n, 'car', 'car', 1); return Object.assign(n, { ph: i / 9, tx: -60 + ((i * 97) % 250), ty: -235 + ((i * 53) % 70), bx: 300 + ((i * 71) % 170), spin: (i % 2 ? 1 : -1) * (300 + i * 40) }); });
  const gl = glints(G, [[-210, 60, 46], [-40, -150, 40], [170, -60, 50], [300, 90, 42], [20, 60, 36], [-120, -40, 34], [230, 20, 30]]);
  return (lt, D, t) => {
    const ent = o.instant ? 1 : eBack(p(lt, 0, .5));
    G.setAttribute('transform', `translate(${cx},${cy + (1 - ent) * 70}) scale(${sc * lerp(.86, 1.05, eOut(p(lt, 0, 2.8)))})`);
    cone.setAttribute('transform', `rotate(${Math.sin(t * 9) * 3 + Math.sin(t * 2.1) * 3} -243 -234) translate(0,${Math.sin(t * 9) * 7})`);
    heap.forEach(n => n.g.setAttribute('transform', `translate(${n.x + Math.sin(t * 6 + n.ph) * 5},${n.y - Math.abs(Math.sin(t * 5.5 + n.ph)) * 12}) rotate(${n.rot + Math.sin(t * 4 + n.ph) * 14}) scale(1.72)`));
    fall.forEach(n => {
      const k = (t * .8 + n.ph) % 1; let x, y;
      if (k < .55) { const u = k / .55; x = lerp(-225, n.tx, u); y = lerp(-215, n.ty, u * u) - Math.sin(u * Math.PI) * 150; }
      else { const u = (k - .55) / .45; x = lerp(n.tx, n.bx, u); y = lerp(n.ty, 110, u * u) - Math.sin(u * Math.PI) * 190; }
      n.g.setAttribute('opacity', k > .95 ? (1 - k) * 20 : Math.min(1, k * 14));
      n.g.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${(n.spin * k).toFixed(1)}) scale(1.6)`);
    });
    animGlints(gl, t, 1);
  };
};
