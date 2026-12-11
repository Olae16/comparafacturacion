// Día 21 · Cochinillo asado — ilustraciones y fondo propios.
// Mismo formato largo que los días 7–10 (y el 19): escenas estándar del motor.
// Regla de esta pieza: ninguna animación (vapor, agua, sal, tenedor, plato, migas, cifras) pasa por encima de un texto:
// todo nace y muere dentro de la caja de la ilustración, por debajo de títulos y chips; las etiquetas quedan fuera de su camino.
// Helpers de engine.html: mk, div, pop, p, lerp, eBack, eOut, eInOut, rnd, hexMix, steamD, clamp, uid…

const CREMA = '#FBF1E1', TINTA = '#2a1205', ORO = '#F0A833', ORO2 = '#c9781f', BARRO = '#a24e26';
// piel: cruda → tras el vapor → dorada → de cristal (tostada)
const PIEL = { cruda: '#f1cdb9', palida: '#ecd0a8', dorada: '#dc9a45', cristal: '#c27126' };
const CARNE = { cruda: '#e8a497', hecha: '#f2e3d2' };

// ---- fondo: brasas cálidas desenfocadas, como la boca de un horno de leña ----
const DECO = document.getElementById('deco');
const brasas = [...Array(10)].map((_, i) => { const s = 180 + rnd() * 240, c = ['#ff8a3d', '#F0A833', '#c8402f'][i % 3];
  return { d: div('brasaCS', null, `width:${s}px;height:${s}px;background:${c}`, DECO), x: rnd() * 1080, y: rnd() * 1920, s, ph: rnd() * 6.28 } });
window.ON_RENDER = t => { for (const l of brasas) {
  l.d.style.transform = `translate(${l.x - l.s / 2 + Math.sin(t * .2 + l.ph) * 34}px,${l.y - l.s / 2 + Math.cos(t * .17 + l.ph) * 26}px)`;
  l.d.style.opacity = .07 + .04 * Math.sin(t * .9 + l.ph) } };

const tagCS = (box, emo, txt, style, cls = '') => div('tagcs ' + cls, `<span class="emo">${emo}</span>${txt}`, style, box);
const okSVG = `<g class="ok" opacity="0"><circle r="56" fill="#2f9a55" stroke="${CREMA}" stroke-width="8"/><path d="M-24,2 L-6,22 L28,-20" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const enter = (svg, lt) => { svg.style.opacity = clamp(p(lt, 0, .2)); svg.style.transform = `translateY(${(1 - eBack(p(lt, 0, .5))) * 70}px)` };
const okAnim = (svg, lt, at, x, y, s = .8) => { const ko = eBack(p(lt, at, .35)), o = svg.querySelector('.ok'); o.setAttribute('opacity', clamp(ko * 2)); o.setAttribute('transform', `translate(${x},${y}) scale(${ko * s})`) };
const base = (box, T, h = 620) => { box.innerHTML = `<svg viewBox="0 0 900 ${h}" style="position:absolute;left:90px;top:${T}px;width:900px;height:${h}px;overflow:visible"></svg>`; return box.firstChild };

// ---- FUENTE DE BARRO ovalada, vista en tres cuartos desde arriba; agua en el fondo ----
function fuente(parent, cx, cy, rx = 380, ry = 190) {
  const id = ++uid, g = mk('g', { transform: `translate(${cx},${cy})` }, parent);
  const d = mk('defs', {}, g);
  d.innerHTML = `<radialGradient id="fb${id}" cx=".5" cy=".3" r=".85"><stop offset="0" stop-color="#d9844f"/><stop offset="1" stop-color="#8a3a17"/></radialGradient>
  <clipPath id="fc${id}"><ellipse rx="${rx - 34}" ry="${ry - 30}"/></clipPath>`;
  mk('ellipse', { cx: 0, cy: 64, rx: rx + 26, ry: ry + 6, fill: 'rgba(0,0,0,.35)' }, g);
  mk('ellipse', { cx: 0, cy: 40, rx, ry, fill: '#5a240d' }, g);
  mk('ellipse', { rx, ry, fill: `url(#fb${id})` }, g);
  mk('ellipse', { rx: rx - 32, ry: ry - 28, fill: '#4a1c0a' }, g);
  const inner = mk('g', { 'clip-path': `url(#fc${id})` }, g);
  const water = mk('g', { opacity: 0 }, inner);
  mk('ellipse', { rx: rx - 34, ry: ry - 30, fill: '#c98a52' }, water);
  mk('ellipse', { rx: rx - 34, ry: ry - 30, fill: 'rgba(190,225,235,.45)' }, water);
  const shine = [[-150, -50], [60, -80], [180, 40], [-60, 70]].map(([x, y]) => mk('ellipse', { cx: x, cy: y, rx: 40, ry: 7, fill: '#fff', opacity: .35 }, water));
  const laurel = mk('g', {}, inner);
  mk('ellipse', { rx: rx - 14, ry: ry - 13, fill: 'none', stroke: '#eea06b', 'stroke-width': 4, opacity: .5 }, g);
  const top = mk('g', {}, g); // lo que va encima (el cochinillo)
  return { g, water, shine, laurel, top, rx, ry };
}
// palos de laurel con hojas, en diagonal sobre el fondo de la fuente
function laurelPalo(parent, x, y, len = 520, rot = -6) {
  const g = mk('g', { transform: `translate(${x},${y}) rotate(${rot})` }, parent);
  mk('path', { d: `M${-len / 2},0 L${len / 2},0`, stroke: '#7a5634', 'stroke-width': 9, 'stroke-linecap': 'round' }, g);
  for (let k = -3; k <= 3; k++) { const s = k % 2 ? 1 : -1;
    mk('path', { d: `M${k * len / 8},0 q${18},${s * 30} ${46},${s * 30} q-12,${-s * 26} ${-46},${-s * 30}Z`, fill: k % 2 ? '#4f7a3a' : '#5f8f45', stroke: '#2f4f22', 'stroke-width': 2 }, g) }
  return g;
}

// ---- MEDIO COCHINILLO (abierto, visto desde arriba): cara de la piel o de la carne ----
const PIG = 'M-262,-6 C-262,-60 -215,-84 -150,-88 L105,-90 C150,-90 182,-76 205,-56 C228,-40 250,-30 272,-20 C290,-12 294,6 282,14 C262,26 236,30 214,34 C196,40 178,44 160,46 L150,58 L136,92 L112,92 L116,56 L-120,56 L-128,92 L-152,92 L-160,52 C-200,46 -262,36 -262,-6Z';
function cochi(parent, x, y, s = 1) {
  const id = ++uid, g = mk('g', { transform: `translate(${x},${y}) scale(${s})` }, parent);
  const d = mk('defs', {}, g);
  d.innerHTML = `<linearGradient id="pg${id}" x1="0" y1="0" x2="0" y2="1"><stop class="a" offset="0"/><stop class="b" offset="1"/></linearGradient><clipPath id="pc${id}"><path d="${PIG}"/></clipPath>`;
  mk('path', { d: PIG, fill: 'rgba(0,0,0,.28)', transform: 'translate(6,14)' }, g);
  // cara de la piel
  const piel = mk('g', {}, g);
  mk('path', { d: PIG, fill: `url(#pg${id})`, stroke: '#7a3a12', 'stroke-width': 4 }, piel);
  const pc = mk('g', { 'clip-path': `url(#pc${id})` }, piel);
  const grietas = mk('g', { fill: 'none', stroke: '#6b2f0c', 'stroke-width': 3, 'stroke-linecap': 'round', opacity: 0 }, pc);
  for (let k = 0; k < 34; k++) { const x0 = -230 + rnd() * 470, y0 = -80 + rnd() * 120; let dd = `M${x0.toFixed(0)},${y0.toFixed(0)}`;
    for (let j = 0; j < 3; j++) dd += ` l${(rnd() * 34 - 17).toFixed(0)},${(rnd() * 22 - 11).toFixed(0)}`; mk('path', { d: dd }, grietas) }
  const ampollas = mk('g', { opacity: 0 }, pc);
  for (let k = 0; k < 40; k++) mk('ellipse', { cx: -230 + rnd() * 460, cy: -80 + rnd() * 120, rx: 4 + rnd() * 7, ry: 3 + rnd() * 4, fill: '#ffd98a', opacity: .75 }, ampollas);
  const pinchos = [...Array(48)].map(() => mk('circle', { cx: -220 + rnd() * 420, cy: -78 + rnd() * 120, r: 3.4, fill: '#7a3a12', opacity: 0 }, pc));
  const brillo = mk('g', { opacity: 0 }, pc);
  [[-150, -66, 70], [-10, -72, 90], [130, -68, 60], [-90, -30, 40], [60, -36, 50]].forEach(([cx, cy, rx]) => mk('ellipse', { cx, cy, rx, ry: 7, fill: '#fff', opacity: .55 }, brillo));
  const oreja = mk('path', { d: 'M178,-70 C190,-112 224,-104 236,-46 C214,-52 196,-58 178,-70Z', stroke: '#7a3a12', 'stroke-width': 3 }, piel);
  mk('path', { d: 'M222,-22 q8,5 16,0', fill: 'none', stroke: '#3a1a08', 'stroke-width': 4, 'stroke-linecap': 'round' }, piel);
  const hocico = mk('ellipse', { cx: 285, cy: 0, rx: 7, ry: 13, stroke: '#7a3a12', 'stroke-width': 3 }, piel);
  mk('path', { d: 'M-262,-10 c-22,-6 -28,-28 -12,-32 c13,-4 15,13 2,15', fill: 'none', stroke: '#9a5426', 'stroke-width': 6, 'stroke-linecap': 'round' }, piel);
  [[124, 92], [-140, 92]].forEach(([hx, hy]) => mk('rect', { x: hx - 13, y: hy - 8, width: 26, height: 10, rx: 4, fill: '#5a2a10' }, piel));
  // cara de la carne (costillas y espinazo)
  const carne = mk('g', { opacity: 0 }, g);
  const cf = mk('path', { d: PIG, stroke: '#c98a52', 'stroke-width': 12 }, carne);
  const cc = mk('g', { 'clip-path': `url(#pc${id})` }, carne);
  const cost = mk('g', { fill: 'none', 'stroke-width': 7, 'stroke-linecap': 'round' }, cc);
  for (let k = 0; k < 10; k++) { const x0 = -130 + k * 27; mk('path', { d: `M${x0},-62 q${8},40 ${-4},96` }, cost) }
  const esp = mk('path', { d: 'M-230,-64 L190,-64', stroke: '#f6eee2', 'stroke-width': 12, 'stroke-linecap': 'round' }, cc);
  const C = { g, piel, carne, pinchos,
    skin(k) { // 0 cruda · 1 pálida · 2 dorada · 3 cristal
      const st = [PIEL.cruda, PIEL.palida, PIEL.dorada, PIEL.cristal], i = Math.min(2, Math.floor(k)), f = k - i, c = hexMix(st[i], st[i + 1], clamp(f));
      d.querySelector('.a').setAttribute('stop-color', hexMix(c, '#fff3d6', .22)); d.querySelector('.b').setAttribute('stop-color', hexMix(c, '#5a2a10', .25));
      oreja.setAttribute('fill', hexMix(c, '#5a2a10', .25)); hocico.setAttribute('fill', hexMix(c, '#5a2a10', .12)) },
    meat(k) { const c = hexMix(CARNE.cruda, CARNE.hecha, k); cf.setAttribute('fill', c); cost.setAttribute('stroke', hexMix(c, '#ffffff', .45)) },
    crisp(k) { grietas.setAttribute('opacity', k * .8); ampollas.setAttribute('opacity', k) },
    shine(k) { brillo.setAttribute('opacity', k) },
    side(carneArriba) { carne.setAttribute('opacity', carneArriba ? 1 : 0); piel.setAttribute('opacity', carneArriba ? 0 : 1) },
    at(tx, ty, sc = s, sy = 1) { g.setAttribute('transform', `translate(${tx},${ty}) scale(${sc},${sc * sy})`) } };
  C.skin(0); C.meat(0); return C;
}

// ---- HORNO (ventana) con resistencia arriba; dentro va la fuente ----
function horno(parent, x = 450, y = 300, w = 860, h = 540) {
  const id = ++uid, g = mk('g', {}, parent);
  const d = mk('defs', {}, g);
  d.innerHTML = `<clipPath id="hc${id}"><rect x="${x - w / 2 + 30}" y="${y - h / 2 + 30}" width="${w - 60}" height="${h - 60}" rx="26"/></clipPath>
  <radialGradient id="hg${id}" cx=".5" cy=".2" r=".9"><stop offset="0" stop-color="#ff9b45"/><stop offset=".55" stop-color="#7a2c0e"/><stop offset="1" stop-color="#2a0f05"/></radialGradient>`;
  mk('rect', { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 44, fill: '#2b2522', stroke: '#6d625b', 'stroke-width': 8 }, g);
  const glow = mk('rect', { x: x - w / 2 + 30, y: y - h / 2 + 30, width: w - 60, height: h - 60, rx: 26, fill: `url(#hg${id})` }, g);
  const inside = mk('g', { 'clip-path': `url(#hc${id})` }, g);
  let zz = `M${x - w / 2 + 70},${y - h / 2 + 62}`; for (let k = 0; k < 14; k++) zz += ` l${(w - 140) / 28},18 l${(w - 140) / 28},-18`;
  const res = mk('path', { d: zz, fill: 'none', stroke: '#ff5a2a', 'stroke-width': 8, 'stroke-linejoin': 'round' }, inside);
  const content = mk('g', {}, inside);
  mk('rect', { x: x - w / 2 + 30, y: y - h / 2 + 30, width: w - 60, height: h - 60, rx: 26, fill: 'rgba(255,255,255,.04)', stroke: 'rgba(255,255,255,.18)', 'stroke-width': 4 }, g);
  return { g, content, heat(k, t) { res.setAttribute('stroke', hexMix('#7a2c0e', '#ff6a2a', k * (.85 + .15 * Math.sin(t * 7)))); glow.setAttribute('opacity', .55 + .45 * k) } };
}

// ---- esfera con cifra (Inter 800) ----
function dial(g, x, y, big, small, fs) {
  const G = mk('g', {}, g);
  mk('circle', { r: 96, fill: CREMA, stroke: TINTA, 'stroke-width': 7 }, G);
  mk('circle', { r: 78, fill: 'none', stroke: 'rgba(42,18,5,.12)', 'stroke-width': 12 }, G);
  const arc = mk('circle', { r: 78, fill: 'none', stroke: ORO2, 'stroke-width': 12, 'stroke-linecap': 'round', transform: 'rotate(-90)' }, G);
  const tb = mk('text', { y: small ? 6 : 20, 'text-anchor': 'middle', style: `font:800 ${fs || (big.length > 3 ? 48 : 60)}px Inter;fill:${TINTA};letter-spacing:-1px` }, G); tb.textContent = big;
  if (small) { const ts = mk('text', { y: 46, 'text-anchor': 'middle', style: `font:800 30px Inter;fill:${ORO2}` }, G); ts.textContent = small }
  G.setAttribute('opacity', 0);
  return (k, sc) => { arc.setAttribute('stroke-dasharray', `${(490 * clamp(k)).toFixed(1)} 490`); G.setAttribute('transform', `translate(${x},${y}) scale(${sc})`); G.setAttribute('opacity', clamp(sc * 2)) };
}
const vapor = (parent, n) => [...Array(n)].map(() => mk('path', { fill: 'none', stroke: '#fff2e0', 'stroke-linecap': 'round' }, parent));
const vaporAnim = (st, t, x0, dx, b, h, k = 1) => st.forEach((pp, i) => { pp.setAttribute('d', steamD(x0 + i * dx, b, i, t, h)); pp.setAttribute('opacity', (.14 + .06 * Math.sin(t * 1.3 + i)) * k); pp.setAttribute('stroke-width', 12 + i * 3) });
// jarra de agua (para verter)
function jarra(parent) {
  const g = mk('g', {}, parent);
  g.innerHTML = `<path d="M-60,-90 L60,-90 L50,70 Q50,84 36,84 L-36,84 Q-50,84 -50,70Z" fill="rgba(240,248,250,.5)" stroke="#d8e6ea" stroke-width="5"/><path d="M-55,-20 L55,-20 L50,70 Q50,84 36,84 L-36,84 Q-50,84 -50,70Z" fill="#a9d3e0" opacity=".85"/>
  <path d="M60,-60 q40,10 36,50 q-4,36 -40,40" fill="none" stroke="#d8e6ea" stroke-width="10"/><path d="M-60,-90 l-22,-12" stroke="#d8e6ea" stroke-width="8" stroke-linecap="round"/>`;
  return g;
}
// plato blanco visto de canto (para trinchar)
function platoCanto(parent) {
  const g = mk('g', {}, parent);
  g.innerHTML = `<ellipse cx="0" cy="0" rx="150" ry="34" fill="#f4f1ea" stroke="#b9b2a6" stroke-width="5"/><ellipse cx="0" cy="-4" rx="96" ry="18" fill="#e7e2d8"/><path d="M-150,0 Q0,46 150,0" fill="none" stroke="#9a9286" stroke-width="5"/>`;
  return g;
}

// el cochinillo terminado en su fuente, sobre el laurel (gancho y corte)
function cochiHecho(svg, cx, cy, rx, ry, s) {
  const F = fuente(svg, cx, cy, rx, ry); F.water.setAttribute('opacity', .55);
  laurelPalo(F.laurel, -10, -30, rx * 1.5, -5); laurelPalo(F.laurel, 10, 40, rx * 1.5, 4);
  const C = cochi(F.top, 0, -18, s); C.skin(2.75); C.crisp(1); C.shine(.9);
  for (const pc of C.pinchos) pc.setAttribute('opacity', .55);
  return { F, C };
}

// gancho: el cochinillo dorado, completo desde el fotograma 0; brillo, vapor y un plato que lo parte
ILL.plato = (box, o) => {
  const svg = base(box, o.top || 800, 640); svg.style.transformOrigin = '50% 55%';
  const st = vapor(mk('g', {}, svg), 3);
  const { F, C } = cochiHecho(svg, 450, 330, 410, 215, 1.28);
  const gl = [[-200, -95], [-40, -105], [140, -98], [-120, -50], [60, -60]].map(([x, y]) => mk('ellipse', { cx: x, cy: y - 18, rx: 22, ry: 5, fill: '#fff', opacity: .4 }, F.top));
  const pl = platoCanto(svg);
  const crack = mk('g', { fill: 'none', stroke: '#4a1c06', 'stroke-width': 6, 'stroke-linecap': 'round', opacity: 0 }, F.top);
  mk('path', { d: 'M86,-128 l-10,30 l12,24 l-8,28 l10,30', }, crack); mk('path', { d: 'M78,-80 l-34,-8 M84,-40 l40,-12', 'stroke-width': 4 }, crack);
  const migas = [...Array(14)].map(() => ({ e: mk('ellipse', { rx: 6, ry: 4, fill: '#c98a3a', opacity: 0 }, svg), a: -Math.PI * (.15 + rnd() * .7), v: 80 + rnd() * 90 }));
  return (lt, D, t) => {
    svg.style.opacity = 1; svg.style.transform = `scale(${lerp(1, 1.05, p(lt, 0, 7))})`;
    vaporAnim(st, t, 330, 120, 110, 110);
    gl.forEach((g, i) => g.setAttribute('opacity', .15 + .45 * Math.abs(Math.sin(t * 1.8 + i * 1.4))));
    // el plato baja de canto sobre el lomo y lo parte (hacia el 70 % de la escena)
    const kp = eInOut(p(lt, D * .45, D * .25)), ku = eInOut(p(lt, D * .82, D * .15));
    pl.setAttribute('transform', `translate(${540 + 6},${lerp(40, 150, kp) - 80 * ku}) rotate(${lerp(-8, 82, kp)})`);
    pl.setAttribute('opacity', 1 - ku);
    const kc = p(lt, D * .68, .25); crack.setAttribute('opacity', clamp(kc * 2));
    migas.forEach(m => { const k = p(lt, D * .7, .8); m.e.setAttribute('cx', 546 + Math.cos(m.a) * m.v * k); m.e.setAttribute('cy', 190 + Math.sin(m.a) * m.v * k + 160 * k * k); m.e.setAttribute('opacity', k > 0 && k < 1 ? .95 : 0) });
  };
};

// el truco: vapor del agua → carne jugosa; la piel arriba, al final → crujiente
ILL.truco = (box, o) => {
  const T = o.top || 760, svg = base(box, T);
  const st = vapor(mk('g', {}, svg), 4);
  const F = fuente(svg, 450, 300, 400, 200); F.water.setAttribute('opacity', 1);
  laurelPalo(F.laurel, 0, -20, 560, -5); laurelPalo(F.laurel, 0, 40, 560, 4);
  const C = cochi(F.top, 0, -20, 1.2);
  const t1 = tagCS(box, '💧', 'vapor: jugoso', `left:${90 + 40}px;top:${T + 545}px`, 'off');
  const t2 = tagCS(box, '✨', 'piel crujiente', `left:${90 + 470}px;top:${T + 545}px`);
  return (lt, D, t) => {
    enter(svg, lt);
    const kv = clamp(p(lt, D * .1, .6)) * (1 - .6 * p(lt, D * .6, .6));
    vaporAnim(st, t, 210, 160, 150, 140, kv * 1.4);
    F.shine.forEach((e, i) => e.setAttribute('opacity', .2 + .25 * Math.sin(t * 2 + i)));
    const k = eInOut(p(lt, D * .5, D * .35));
    C.skin(1 + 1.7 * k); C.crisp(k); C.shine(k * .9);
    pop(t1, lt, D * .1, { scale: .6, dy: 20 }); t1.style.opacity = parseFloat(t1.style.opacity) * (1 - .45 * p(lt, D * .6, .5));
    pop(t2, lt, D * .62, { scale: .6, dy: 20 });
  };
};

// paso 1: horno a 180 ºC y sal gorda sobre el cochinillo crudo (por dentro y por fuera)
ILL.sal = (box, o) => {
  const T = o.top || 760, svg = base(box, T);
  const tabla = mk('g', {}, svg);
  tabla.innerHTML = `<rect x="70" y="250" width="760" height="300" rx="40" fill="#b9874f" stroke="#7a5230" stroke-width="6"/><path d="M110,330 L790,330 M110,420 L790,420 M110,500 L790,500" stroke="#a5743f" stroke-width="4" opacity=".7"/>`;
  const C = cochi(svg, 450, 390, 1.18);
  const d1 = dial(svg, 120, 110, '180', 'ºC');
  const sal = [...Array(70)].map(() => ({ e: mk('rect', { width: 9, height: 9, rx: 2, fill: '#ffffff', stroke: '#d9d4cc', 'stroke-width': 1.5, opacity: 0 }, svg), x: 450 + (rnd() - .5) * 560, y: 390 + (rnd() - .5) * 150, r: rnd() * 90, d: rnd() }));
  const salero = mk('g', {}, svg);
  salero.innerHTML = `<rect x="-38" y="-60" width="76" height="110" rx="14" fill="#eef1f2" stroke="#9aa3a8" stroke-width="5"/><rect x="-38" y="-70" width="76" height="26" rx="8" fill="#9aa3a8"/><circle cx="-14" cy="-57" r="4" fill="#59626a"/><circle cx="0" cy="-57" r="4" fill="#59626a"/><circle cx="14" cy="-57" r="4" fill="#59626a"/>`;
  return (lt, D, t) => {
    enter(svg, lt);
    d1(p(lt, D * .05, D * .35), eBack(p(lt, D * .02, .4)));
    // vuelta rápida a mitad: primero la carne (por dentro), luego la piel (por fuera)
    const kf = eInOut(p(lt, D * .5, .6)), sy = Math.cos(kf * Math.PI);
    C.side(sy > 0 ? true : false); C.at(450, 390 - Math.sin(kf * Math.PI) * 30, 1.18, Math.max(.04, Math.abs(sy)));
    const sx = lerp(260, 680, (Math.sin(lt * 2.2) + 1) / 2);
    salero.setAttribute('transform', `translate(${sx},${130 + 10 * Math.sin(lt * 14)}) rotate(160)`);
    salero.setAttribute('opacity', clamp(p(lt, D * .15, .3)) * (1 - p(lt, D * .9, .3)));
    sal.forEach(s => { const half = s.d < .5, at = half ? D * .18 + s.d * D * .6 : D * .62 + (s.d - .5) * D * .5;
      const kk = p(lt, at, .45), vis = half ? lt < D * .5 : true;
      s.e.setAttribute('transform', `translate(${s.x},${lerp(170, s.y, eOut(kk))}) rotate(${s.r})`); s.e.setAttribute('opacity', kk > 0 && vis ? .95 : 0) });
  };
};

// paso 2: un dedo de agua en la fuente y los palos de laurel encima
ILL.agua = (box, o) => {
  const T = o.top || 760, svg = base(box, T);
  const F = fuente(svg, 450, 360, 400, 200);
  const j = jarra(svg);
  const chorro = mk('path', { fill: 'none', stroke: '#bfe3ee', 'stroke-width': 14, 'stroke-linecap': 'round', opacity: 0 }, svg);
  const palos = [laurelPalo(F.laurel, 0, -30, 560, -5), laurelPalo(F.laurel, 0, 45, 560, 4)];
  // medida: «un dedo», con un dedo dibujado junto al borde (la cifra va en el chip)
  const dedo = mk('g', { opacity: 0 }, svg);
  dedo.innerHTML = `<rect x="-26" y="-120" width="52" height="150" rx="26" fill="#f2c7a6" stroke="#9a6a4a" stroke-width="4"/><path d="M-18,-96 q18,-14 36,0 l0,10 q-18,10 -36,0Z" fill="#fbe4d4" stroke="#c99a7a" stroke-width="3"/><path d="M-22,0 L22,0 M-22,-30 L22,-30" stroke="#9a6a4a" stroke-width="3"/>`;
  svg.insertAdjacentHTML('beforeend', okSVG);
  return (lt, D, t) => {
    enter(svg, lt);
    const kj = eInOut(p(lt, D * .05, .5)) * (1 - eInOut(p(lt, D * .48, .4)));
    j.setAttribute('transform', `translate(${lerp(760, 650, kj)},${lerp(120, 90, kj)}) rotate(${lerp(0, -70, kj)})`);
    const on = lt > D * .1 && lt < D * .48;
    chorro.setAttribute('d', 'M556,120 Q560,220 556,330'); chorro.setAttribute('opacity', on ? .85 : 0);
    F.water.setAttribute('opacity', clamp(p(lt, D * .12, D * .36)));
    F.shine.forEach((e, i) => e.setAttribute('opacity', .2 + .2 * Math.sin(t * 2 + i)));
    const kd = clamp(p(lt, D * .3, .4)); dedo.setAttribute('opacity', kd); dedo.setAttribute('transform', `translate(${110},${250 + (1 - eOut(kd)) * 30})`);
    palos.forEach((pg, i) => { const kk = eBack(p(lt, D * .55 + i * D * .1, .5)); pg.setAttribute('opacity', clamp(kk * 3));
      pg.setAttribute('transform', `translate(0,${[-30, 45][i] - (1 - kk) * 200}) rotate(${[-5, 4][i]})`) });
    okAnim(svg, lt, D * .85, 800, 500, .7);
  };
};

// paso 3: el cochinillo entra con la piel hacia abajo (carne arriba): 1 h a 180 ºC, con el vapor
ILL.abajo = (box, o) => {
  const T = o.top || 760, svg = base(box, T);
  const H = horno(svg, 420, 300, 760, 540);
  const F = fuente(H.content, 420, 360, 330, 160); F.water.setAttribute('opacity', 1);
  laurelPalo(F.laurel, 0, -20, 460, -5); laurelPalo(F.laurel, 0, 35, 460, 4);
  const C = cochi(F.top, 0, -20, 1.05); C.side(true); C.meat(0);
  const st = vapor(mk('g', {}, H.content), 4);
  const d1 = dial(svg, 820, 90, '1 h', null, 64);
  return (lt, D, t) => {
    enter(svg, lt);
    H.heat(clamp(p(lt, D * .1, .6)), t);
    const kd = eOut(p(lt, D * .12, .7)); C.at(0, lerp(-260, -20, kd), 1.05);
    C.meat(.55 * p(lt, D * .4, D * .55));
    vaporAnim(st, t, 200, 140, 330, 150, clamp(p(lt, D * .35, .8)) * 1.3);
    d1(p(lt, D * .3, D * .65), eBack(p(lt, D * .25, .4)));
  };
};

// paso 4: la vuelta — de carne arriba a piel arriba; si la fuente se ha secado, un poco de agua
ILL.vuelta = (box, o) => {
  const T = o.top || 760, svg = base(box, T);
  const F = fuente(svg, 420, 360, 380, 190); F.water.setAttribute('opacity', .4);
  laurelPalo(F.laurel, 0, -24, 520, -5); laurelPalo(F.laurel, 0, 40, 520, 4);
  const C = cochi(F.top, 0, -20, 1.15); C.meat(.6); C.skin(1);
  const j = jarra(svg);
  const chorro = mk('path', { fill: 'none', stroke: '#bfe3ee', 'stroke-width': 10, 'stroke-linecap': 'round', opacity: 0 }, svg);
  // flechas de giro, a los lados (fuera del camino de los chips)
  const fl = mk('g', { fill: 'none', stroke: ORO, 'stroke-width': 12, 'stroke-linecap': 'round', opacity: 0 }, svg);
  fl.innerHTML = `<path d="M40,250 Q0,170 60,110"/><path d="M60,110 l-34,4 M60,110 l-6,32"/><path d="M800,110 Q860,190 800,250"/><path d="M800,250 l34,-4 M800,250 l6,-32"/>`;
  return (lt, D, t) => {
    enter(svg, lt);
    const kf = eInOut(p(lt, D * .15, .9)), sy = Math.cos(kf * Math.PI);
    C.side(sy > 0); C.at(0, -20 - Math.sin(kf * Math.PI) * 120, 1.15, Math.max(.04, Math.abs(sy)));
    fl.setAttribute('opacity', clamp(p(lt, D * .08, .3)) * (1 - p(lt, D * .5, .4)));
    const kj = eInOut(p(lt, D * .6, .45)) * (1 - eInOut(p(lt, D * .9, .3)));
    j.setAttribute('transform', `translate(${lerp(860, 780, kj)},${lerp(140, 120, kj)}) rotate(${lerp(0, -70, kj)}) scale(.8)`);
    j.setAttribute('opacity', clamp(p(lt, D * .55, .3)));
    chorro.setAttribute('d', 'M688,150 Q692,230 690,330'); chorro.setAttribute('opacity', lt > D * .66 && lt < D * .9 ? .85 : 0);
    F.water.setAttribute('opacity', .4 + .5 * clamp(p(lt, D * .66, D * .25)));
  };
};

// paso 5: pincha la piel con un tenedor (sin burbujas) y úntala con manteca
ILL.pincha = (box, o) => {
  const T = o.top || 760, svg = base(box, T);
  const F = fuente(svg, 450, 360, 400, 200); F.water.setAttribute('opacity', .8);
  laurelPalo(F.laurel, 0, -24, 540, -5); laurelPalo(F.laurel, 0, 40, 540, 4);
  const C = cochi(F.top, 0, -24, 1.3); C.skin(1);
  const order = C.pinchos.map((e, i) => ({ e, x: +e.getAttribute('cx'), y: +e.getAttribute('cy') })).sort((a, b) => a.x - b.x);
  const fork = mk('g', {}, svg);
  fork.innerHTML = `<rect x="-7" y="-210" width="14" height="130" rx="7" fill="#7a5634"/><path d="M-22,-80 L22,-80 L18,-50 L-18,-50Z" fill="#c9cfd4" stroke="#7d868c" stroke-width="3"/>${[-16, -5, 5, 16].map(x => `<rect x="${x - 3}" y="-50" width="6" height="50" rx="3" fill="#d8dde1" stroke="#7d868c" stroke-width="2"/>`).join('')}`;
  const brocha = mk('g', { opacity: 0 }, svg);
  brocha.innerHTML = `<rect x="-8" y="-190" width="16" height="120" rx="8" fill="#a06a3a"/><rect x="-24" y="-74" width="48" height="20" rx="4" fill="#c9cfd4"/><path d="M-26,-56 L26,-56 L22,0 L-22,0Z" fill="#f2e6c8"/>`;
  return (lt, D, t) => {
    enter(svg, lt);
    // tenedor: de izquierda a derecha, picando
    const kf = p(lt, D * .08, D * .45), on = kf > 0 && kf < 1, idx = Math.floor(kf * order.length);
    const tg = order[Math.min(order.length - 1, idx)], peck = Math.abs(Math.sin(lt * 18));
    fork.setAttribute('opacity', on ? 1 : clamp(1 - p(lt, D * .53, .2)));
    fork.setAttribute('transform', `translate(${450 + tg.x * 1.3},${360 - 24 + tg.y * 1.3 - 10 - peck * 30}) rotate(12)`);
    order.forEach((o2, i) => o2.e.setAttribute('opacity', i < idx || kf >= 1 ? .85 : 0));
    // brocha con manteca: barre la piel y la deja brillante
    const kb = p(lt, D * .58, D * .32);
    brocha.setAttribute('opacity', kb > 0 && kb < 1 ? 1 : 0);
    brocha.setAttribute('transform', `translate(${lerp(170, 740, kb)},${270 + 14 * Math.sin(kb * 20)}) rotate(-20)`);
    C.shine(clamp(kb) * .8);
  };
};

// paso 6: otra vez al horno, 45 min a 180 ºC: la piel pasa de pálida a dorada
ILL.dora = (box, o) => {
  const T = o.top || 760, svg = base(box, T);
  const H = horno(svg, 420, 300, 760, 540);
  const F = fuente(H.content, 420, 360, 330, 160); F.water.setAttribute('opacity', .8);
  laurelPalo(F.laurel, 0, -20, 460, -5); laurelPalo(F.laurel, 0, 35, 460, 4);
  const C = cochi(F.top, 0, -20, 1.05); C.skin(1); C.shine(.6);
  for (const pc of C.pinchos) pc.setAttribute('opacity', .8);
  const d1 = dial(svg, 820, 90, '45', 'min');
  svg.insertAdjacentHTML('beforeend', okSVG);
  return (lt, D, t) => {
    enter(svg, lt);
    H.heat(1, t);
    const k = eInOut(p(lt, D * .15, D * .65)); C.skin(1 + k); C.shine(.6 + .3 * k);
    C.pinchos.forEach(pc => pc.setAttribute('opacity', .8 - .3 * k));
    d1(p(lt, D * .1, D * .7), eBack(p(lt, D * .05, .4)));
    okAnim(svg, lt, D * .82, 820, 470, .7);
  };
};

// paso 7: sube el horno a 190–200 ºC, 15–20 min: la piel se tuesta y se vuelve de cristal (vigilando)
ILL.sube = (box, o) => {
  const T = o.top || 760, svg = base(box, T);
  const H = horno(svg, 420, 300, 760, 540);
  const F = fuente(H.content, 420, 360, 330, 160); F.water.setAttribute('opacity', .6);
  laurelPalo(F.laurel, 0, -20, 460, -5); laurelPalo(F.laurel, 0, 35, 460, 4);
  const C = cochi(F.top, 0, -20, 1.05); C.skin(2); C.shine(.9);
  for (const pc of C.pinchos) pc.setAttribute('opacity', .5);
  const d1 = dial(svg, 820, 90, '190–200', 'ºC', 36);
  const d2 = dial(svg, 820, 470, '15–20', 'min', 42);
  return (lt, D, t) => {
    enter(svg, lt);
    H.heat(.75 + .25 * clamp(p(lt, D * .15, .6)), t);
    const k = eInOut(p(lt, D * .25, D * .55)); C.skin(2 + .85 * k); C.crisp(k);
    d1(p(lt, D * .05, D * .3), eBack(p(lt, D * .03, .4)));
    d2(p(lt, D * .3, D * .6), eBack(p(lt, D * .25, .4)));
  };
};

// paso 8: se trincha con el borde de un plato; la salsa, su propio jugo con sal
ILL.corte = (box, o) => {
  const T = o.top || 780, svg = base(box, T);
  const { F, C } = cochiHecho(svg, 420, 330, 400, 205, 1.25);
  // la porción de la cabeza se separa tras el corte
  const corte = mk('g', { fill: 'none', stroke: '#4a1c06', 'stroke-width': 7, 'stroke-linecap': 'round', opacity: 0 }, F.top);
  mk('path', { d: 'M30,-128 l-8,32 l12,26 l-10,30 l8,34' }, corte); mk('path', { d: 'M24,-84 l-30,-10 M28,-40 l36,-12 M22,8 l-28,10', 'stroke-width': 4 }, corte);
  const pl = platoCanto(svg);
  const migas = [...Array(18)].map(() => ({ e: mk('ellipse', { rx: 6, ry: 4, fill: '#c98a3a', opacity: 0 }, svg), a: -Math.PI * (.1 + rnd() * .8), v: 90 + rnd() * 110 }));
  const salsera = mk('g', { opacity: 0 }, svg);
  salsera.innerHTML = `<ellipse cx="0" cy="26" rx="96" ry="30" fill="rgba(0,0,0,.3)"/><path d="M-90,0 Q-84,56 0,60 Q84,56 90,0Z" fill="#a24e26" stroke="#5a240d" stroke-width="5"/><ellipse cx="0" cy="0" rx="90" ry="26" fill="#c47a3a" stroke="#5a240d" stroke-width="5"/><ellipse cx="0" cy="2" rx="74" ry="18" fill="#d99a4a"/><ellipse cx="-20" cy="-2" rx="22" ry="4" fill="#fff" opacity=".5"/>`;
  svg.insertAdjacentHTML('beforeend', okSVG);
  return (lt, D, t) => {
    enter(svg, lt);
    const kp = eInOut(p(lt, D * .12, D * .2)), ku = eInOut(p(lt, D * .52, D * .14));
    pl.setAttribute('transform', `translate(${420 + 30 * 1.25},${lerp(20, 150, kp) - 110 * ku}) rotate(${lerp(-10, 84, kp)})`);
    pl.setAttribute('opacity', 1 - ku);
    corte.setAttribute('opacity', clamp(p(lt, D * .3, .2) * 2));
    migas.forEach(m => { const k = p(lt, D * .3, .9); m.e.setAttribute('cx', 458 + Math.cos(m.a) * m.v * k); m.e.setAttribute('cy', 170 + Math.sin(m.a) * m.v * k + 170 * k * k); m.e.setAttribute('opacity', k > 0 && k < 1 ? .95 : 0) });
    const ks = eBack(p(lt, D * .66, .45)); salsera.setAttribute('opacity', clamp(ks * 2)); salsera.setAttribute('transform', `translate(790,${520 + (1 - ks) * 40}) scale(${.9 * ks})`);
    okAnim(svg, lt, D * .8, 80, 500, .65);
  };
};
