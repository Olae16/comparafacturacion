// Día 19 · Merluza en salsa verde — ilustraciones y fondo propios.
// Mismo formato largo que los días 7–10 (y el 14 largo, el pulpo, el pollo y la presa): escenas estándar del motor.
// Regla de esta pieza: ninguna animación (vapor, chorros, harina, perejil, cifras) pasa por encima de un texto:
// todo nace y muere dentro de la caja de la ilustración, por debajo de títulos y chips; las etiquetas quedan fuera de su camino.
// Helpers de engine.html: mk, div, pop, p, lerp, eBack, eOut, eInOut, rnd, hexMix, steamD, clamp, uid…

const CREMA = '#F7F3E8', TINTA = '#0d1b24', PERE = '#8CCB5E', PERE2 = '#3f8a3a', PERE3 = '#2f6b2a';
// salsa: aceite → base (harina, vino, fumet) → ligada (cremosa) → verde (perejil)
const SALSA = { aceite: '#e6c552', base: '#e4d6a4', ligada: '#ece2bb', verde: '#c6d48c' };

// ---- fondo: luces frías y verdes desenfocadas, como el puerto de noche ----
const DECO = document.getElementById('deco');
const luces = [...Array(10)].map((_, i) => { const s = 180 + rnd() * 240, c = ['#4fa3c7', '#8CCB5E', '#ffd99a'][i % 3];
  return { d: div('luzMV', null, `width:${s}px;height:${s}px;background:${c}`, DECO), x: rnd() * 1080, y: rnd() * 1920, s, ph: rnd() * 6.28 } });
window.ON_RENDER = t => { for (const l of luces) {
  l.d.style.transform = `translate(${l.x - l.s / 2 + Math.sin(t * .22 + l.ph) * 36}px,${l.y - l.s / 2 + Math.cos(t * .18 + l.ph) * 28}px)`;
  l.d.style.opacity = .07 + .04 * Math.sin(t * .9 + l.ph) } };

const tagMV = (box, emo, txt, style, cls = '') => div('tagmv ' + cls, `<span class="emo">${emo}</span>${txt}`, style, box);
const okSVG = `<g class="ok" opacity="0"><circle r="56" fill="#2f9a55" stroke="${CREMA}" stroke-width="8"/><path d="M-24,2 L-6,22 L28,-20" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const noSVG = `<g class="no" opacity="0"><circle r="44" fill="#c8402f" stroke="${CREMA}" stroke-width="7"/><path d="M-16,-16 L16,16 M16,-16 L-16,16" stroke="#fff" stroke-width="11" stroke-linecap="round"/></g>`;
const enter = (svg, lt) => { svg.style.opacity = clamp(p(lt, 0, .2)); svg.style.transform = `translateY(${(1 - eBack(p(lt, 0, .5))) * 70}px)` };
const okAnim = (svg, lt, at, x, y, s = .8) => { const ko = eBack(p(lt, at, .35)), o = svg.querySelector('.ok'); o.setAttribute('opacity', clamp(ko * 2)); o.setAttribute('transform', `translate(${x},${y}) scale(${ko * s})`) };
const base = (box, T, h = 620) => { box.innerHTML = `<svg viewBox="0 0 900 ${h}" style="position:absolute;left:90px;top:${T}px;width:900px;height:${h}px;overflow:visible"></svg>`; return box.firstChild };

// ---- CAZUELA DE BARRO vista en tres cuartos (desde arriba): aro, fondo, salsa y capas recortadas dentro ----
function cazuela(parent, cx, cy, rx = 340, ry = 200) {
  const id = ++uid, g = mk('g', { transform: `translate(${cx},${cy})` }, parent);
  const d = mk('defs', {}, g);
  d.innerHTML = `<radialGradient id="cb${id}" cx=".5" cy=".3" r=".85"><stop offset="0" stop-color="#d98552"/><stop offset="1" stop-color="#8a3d1a"/></radialGradient>
  <radialGradient id="sg${id}" cx=".42" cy=".35" r=".8"><stop class="a" offset="0"/><stop class="b" offset="1"/></radialGradient>
  <clipPath id="ci${id}"><ellipse rx="${rx - 36}" ry="${ry - 32}"/></clipPath>`;
  mk('ellipse', { cx: 0, cy: 70, rx: rx + 24, ry: ry + 4, fill: 'rgba(0,0,0,.32)' }, g);
  mk('ellipse', { cx: 0, cy: 44, rx, ry, fill: '#5e260e' }, g);
  [-1, 1].forEach(s => mk('path', { d: `M${s * (rx - 24)},-6 q${s * 74},-4 ${s * 74},32 q0,30 ${-s * 66},28`, fill: '#b35d30', stroke: '#5e260e', 'stroke-width': 6 }, g));
  mk('ellipse', { rx, ry, fill: `url(#cb${id})` }, g);
  mk('ellipse', { rx: rx - 34, ry: ry - 30, fill: '#4a1e0c' }, g);
  const sauce = mk('ellipse', { rx: rx - 36, ry: ry - 32, fill: `url(#sg${id})` }, g);
  const inner = mk('g', { 'clip-path': `url(#ci${id})` }, g);
  const surf = mk('g', {}, inner), items = mk('g', {}, inner), over = mk('g', {}, inner);
  mk('ellipse', { rx: rx - 16, ry: ry - 15, fill: 'none', stroke: '#eea06b', 'stroke-width': 4, opacity: .55 }, g);
  const C = { g, sauce, surf, items, over, rx, ry,
    set(c1, c2, k) { const c = hexMix(c1, c2, k); d.querySelector('.a').setAttribute('stop-color', hexMix(c, '#ffffff', .18)); d.querySelector('.b').setAttribute('stop-color', hexMix(c, '#7a5a1a', .22)) } };
  C.set(SALSA.aceite, SALSA.aceite, 0);
  return C;
}
// brillos que flotan en la salsa (aceite suelto: gotas que se ven; ligada: brillo cremoso)
function gotas(parent, rx, ry, n = 16) {
  return [...Array(n)].map(() => { const a = rnd() * 6.28, r = Math.sqrt(rnd()); return mk('ellipse', { cx: Math.cos(a) * r * rx, cy: Math.sin(a) * r * ry, rx: 10 + rnd() * 14, ry: 5 + rnd() * 6, fill: '#fff6c8', opacity: .5 }, parent) });
}
// motas de perejil (y = 0 dentro de la salsa)
function motas(parent, rx, ry, n = 70) {
  return [...Array(n)].map(() => { const a = rnd() * 6.28, r = Math.sqrt(rnd()); const x = Math.cos(a) * r * rx, y = Math.sin(a) * r * ry;
    return { e: mk('ellipse', { cx: x, cy: y, rx: 5 + rnd() * 4, ry: 3, fill: rnd() < .5 ? PERE2 : '#5aa83f', transform: `rotate(${rnd() * 180} ${x} ${y})`, opacity: 0 }, parent), x, y, d: rnd() } });
}

// ---- RODAJA DE MERLUZA vista desde arriba: piel plateada, carne en lascas y la espina en el centro. set(hecha 0..1) ----
function rodaja(parent, x, y, r = 76, rot = 0) {
  const g = mk('g', { transform: `translate(${x},${y}) rotate(${rot})` }, parent);
  const inn = mk('g', {}, g);
  mk('ellipse', { cx: 3, cy: 7, rx: r + 4, ry: r * .78 + 4, fill: 'rgba(0,0,0,.22)' }, inn);
  mk('path', { d: `M${-r},0 A${r},${r * .78} 0 1 1 ${r * .22},${r * .76} L0,${r * .3} L${-r * .22},${r * .76} A${r},${r * .78} 0 0 1 ${-r},0Z`, fill: '#8f9aa3', stroke: '#5f6a73', 'stroke-width': 3 }, inn);
  const flesh = mk('path', { d: `M${-r * .88},0 A${r * .88},${r * .68} 0 1 1 ${r * .18},${r * .66} L0,${r * .3} L${-r * .18},${r * .66} A${r * .88},${r * .68} 0 0 1 ${-r * .88},0Z` }, inn);
  const fl = mk('g', { fill: 'none', 'stroke-width': 3, 'stroke-linecap': 'round' }, inn);
  for (let k = 0; k < 7; k++) { const a = -Math.PI * .95 + k * Math.PI * .32; mk('path', { d: `M${Math.cos(a) * r * .2},${Math.sin(a) * r * .16} Q${Math.cos(a + .35) * r * .5},${Math.sin(a + .35) * r * .4} ${Math.cos(a) * r * .8},${Math.sin(a) * r * .62}` }, fl) }
  mk('ellipse', { rx: r * .17, ry: r * .14, fill: '#f7f3ee', stroke: '#b4aca5', 'stroke-width': 4 }, inn);
  mk('circle', { r: r * .055, fill: '#a39a92' }, inn);
  const R = { g, inn, set(c) { flesh.setAttribute('fill', hexMix('#e6d8d2', '#fbf8f2', c)); fl.setAttribute('stroke', hexMix('#d4c2ba', '#e3dbd0', c)) } };
  R.set(0); return R;
}
// ---- ALMEJA: cerrada (0) → abierta (1), con la carne a la vista ----
function almeja(parent, x, y, s = 1, rot = 0) {
  const g = mk('g', { transform: `translate(${x},${y}) rotate(${rot}) scale(${s})` }, parent);
  const valva = () => { const h = mk('g', {}, g);
    mk('path', { d: 'M-32,0 Q-30,-32 0,-36 Q30,-32 32,0 Q0,7 -32,0Z', fill: '#d9ccb6', stroke: '#7d6d55', 'stroke-width': 3 }, h);
    for (let k = -2; k <= 2; k++) mk('path', { d: `M${k * 5},-2 L${k * 11},-31`, stroke: '#a8957a', 'stroke-width': 2 }, h);
    mk('path', { d: 'M-26,-10 Q0,-16 26,-10', fill: 'none', stroke: '#b8a687', 'stroke-width': 2 }, h); return h };
  const back = valva(), front = valva();
  const meat = mk('ellipse', { cx: 0, cy: -2, rx: 20, ry: 9, fill: '#f2b88f', stroke: '#d98d5f', 'stroke-width': 2, opacity: 0 }, g);
  const A = { g, open(k) { front.setAttribute('transform', `scale(1,${(1 - 2 * k).toFixed(3)})`); meat.setAttribute('opacity', clamp(k * 1.6)) } };
  A.open(0); return A;
}
// ---- RAMILLETE DE PEREJIL ----
function perejil(parent, x, y, s = 1, rot = 0) {
  const g = mk('g', { transform: `translate(${x},${y}) rotate(${rot}) scale(${s})` }, parent);
  [[-30, -6], [0, 0], [30, 6], [-12, 10], [16, -10]].forEach(([a, o]) => mk('path', { d: `M0,90 Q${o},40 ${a * 1.6},-10`, stroke: '#4c8a33', 'stroke-width': 5, fill: 'none' }, g));
  [[-48, -22], [0, -30], [46, -16], [-22, -48], [24, -50], [-60, 6], [58, 8]].forEach(([cx, cy]) => {
    for (let k = 0; k < 3; k++) mk('circle', { cx: cx + (k - 1) * 14, cy: cy + (k % 2) * 8, r: 16, fill: k % 2 ? '#3f8a3a' : '#57a843' }, g) });
  return g;
}
// ---- esfera con cifra (Inter 800) ----
function dial(g, x, y, big, small) {
  const G = mk('g', {}, g);
  mk('circle', { r: 96, fill: CREMA, stroke: TINTA, 'stroke-width': 7 }, G);
  mk('circle', { r: 78, fill: 'none', stroke: 'rgba(13,27,36,.12)', 'stroke-width': 12 }, G);
  const arc = mk('circle', { r: 78, fill: 'none', stroke: PERE2, 'stroke-width': 12, 'stroke-linecap': 'round', transform: 'rotate(-90)' }, G);
  const tb = mk('text', { y: small ? 6 : 20, 'text-anchor': 'middle', style: `font:800 ${big.length > 3 ? 48 : 60}px Inter;fill:${TINTA};letter-spacing:-1px` }, G); tb.textContent = big;
  if (small) { const ts = mk('text', { y: 44, 'text-anchor': 'middle', style: `font:800 28px Inter;fill:${PERE3}` }, G); ts.textContent = small }
  return (k, sc) => { arc.setAttribute('stroke-dasharray', `${(490 * clamp(k)).toFixed(1)} 490`); G.setAttribute('transform', `translate(${x},${y}) scale(${sc})`); G.setAttribute('opacity', clamp(sc * 2)) };
}
// flechas curvas del vaivén, a izquierda y derecha de la cazuela
function flechas(parent, cx, cy, w) {
  const g = mk('g', { fill: 'none', stroke: PERE, 'stroke-width': 12, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, parent);
  [-1, 1].forEach(s => { mk('path', { d: `M${cx + s * w},${cy - 60} Q${cx + s * (w + 50)},${cy} ${cx + s * w},${cy + 60}` }, g);
    mk('path', { d: `M${cx + s * w - 2},${cy + 60} l${s * 30},-4 M${cx + s * w - 2},${cy + 60} l${s * 6},-28` }, g) });
  return g;
}
const vapor = (parent, n) => [...Array(n)].map(() => mk('path', { fill: 'none', stroke: '#e9f2f5', 'stroke-linecap': 'round' }, parent));
const vaporAnim = (st, t, x0, dx, base, h, k = 1) => st.forEach((pp, i) => { pp.setAttribute('d', steamD(x0 + i * dx, base, i, t, h)); pp.setAttribute('opacity', (.14 + .06 * Math.sin(t * 1.3 + i)) * k); pp.setAttribute('stroke-width', 12 + i * 3) });

// la cazuela terminada (gancho y cierre visual): 4 rodajas, almejas abiertas, salsa verde con perejil
function cazuelaHecha(svg, cx, cy, rx, ry) {
  const C = cazuela(svg, cx, cy, rx, ry); C.set(SALSA.verde, SALSA.verde, 0);
  gotas(C.surf, rx * .8, ry * .8, 14).forEach(e => e.setAttribute('opacity', .35));
  const pos = [[-150, -55, -10], [70, -75, 12], [-70, 70, 8], [150, 45, -14]];
  pos.forEach(([x, y, r]) => rodaja(C.items, x, y, 80, r).set(1));
  [[-255, 10, -20], [245, -55, 25], [0, -125, 5], [-10, 140, -10], [260, 95, 40], [-250, -80, -40]].forEach(([x, y, r]) => almeja(C.items, x, y, 1.05, r).open(1));
  motas(C.over, rx * .85, ry * .85, 90).forEach(m => m.e.setAttribute('opacity', .95));
  return C;
}

// gancho: la cazuela terminada, completa desde el fotograma 0
ILL.plato = (box, o) => {
  const svg = base(box, o.top || 760, 640); svg.style.transformOrigin = '50% 55%';
  const st = vapor(mk('g', {}, svg), 3);
  const C = cazuelaHecha(svg, 450, 330, 400, 230);
  const glint = mk('g', {}, C.over);
  const gl = [[-200, 60], [40, 20], [200, -10], [-40, -150], [120, 140]].map(([x, y]) => mk('ellipse', { cx: x, cy: y, rx: 18, ry: 5, fill: '#fff', opacity: .4 }, glint));
  perejil(svg, 800, 110, .9, 20);
  return (lt, D, t) => {
    svg.style.opacity = 1; svg.style.transform = `scale(${lerp(1, 1.05, p(lt, 0, 7))})`;
    vaporAnim(st, t, 330, 120, 120, 120);
    gl.forEach((g, i) => g.setAttribute('opacity', .15 + .45 * Math.abs(Math.sin(t * 1.8 + i * 1.4))));
  };
};

// el truco: la merluza suelta gelatina (perlas brillantes) y el vaivén la mezcla con el aceite: de gotas sueltas a salsa ligada
ILL.truco = (box, o) => {
  const svg = base(box, o.top || 740);
  const ar = flechas(svg, 450, 300, 390);
  const mv = mk('g', {}, svg);
  const C = cazuela(mv, 450, 300, 330, 190);
  const gs = gotas(C.surf, 250, 130, 18);
  const rs = [[-120, -10, -8], [110, -30, 10], [0, 70, 4]].map(([x, y, r]) => { const R = rodaja(C.items, x, y, 74, r); R.set(.8); return R });
  const perlas = [...Array(26)].map((_, i) => { const R = [[-120, -10], [110, -30], [0, 70]][i % 3], a = rnd() * 6.28;
    return { e: mk('circle', { r: 5 + rnd() * 5, fill: '#fffbe6', stroke: '#ffffff', 'stroke-width': 2, opacity: 0 }, C.over), x0: R[0] + Math.cos(a) * 70, y0: R[1] + Math.sin(a) * 50, a, d: rnd() } });
  const t1 = tagMV(box, '💧', 'aceite suelto', `left:${90 + 70}px;top:${(o.top || 740) + 545}px`, 'off');
  const t2 = tagMV(box, '✨', 'salsa ligada', `left:${90 + 500}px;top:${(o.top || 740) + 545}px`);
  return (lt, D, t) => {
    enter(svg, lt);
    const amp = clamp(p(lt, D * .3, .5)) * (1 - p(lt, D * .85, .4));
    mv.setAttribute('transform', `translate(${Math.sin(t * 5) * 26 * amp},0) rotate(${Math.sin(t * 5) * 2.5 * amp} 450 300)`);
    ar.setAttribute('opacity', .35 + .65 * amp);
    const k = eInOut(p(lt, D * .35, D * .45));
    C.set(SALSA.aceite, SALSA.ligada, k);
    gs.forEach((g, i) => g.setAttribute('opacity', (.55 * (1 - k) + .1) * (1 + .2 * Math.sin(t * 3 + i))));
    perlas.forEach(pl => { const kk = p(lt, D * .12 + pl.d * D * .3, D * .45);
      pl.e.setAttribute('cx', pl.x0 + Math.cos(pl.a) * 70 * kk); pl.e.setAttribute('cy', pl.y0 + Math.sin(pl.a) * 40 * kk);
      pl.e.setAttribute('opacity', kk > 0 ? .9 * (1 - p(lt, D * .55 + pl.d * D * .2, .6)) : 0) });
    pop(t1, lt, D * .1, { scale: .6, dy: 20 }); t1.style.opacity = parseFloat(t1.style.opacity) * (1 - .55 * p(lt, D * .6, .5));
    pop(t2, lt, D * .62, { scale: .6, dy: 20 });
  };
};

// paso 1: el ajo picado cae al aceite y se dora suave; dorado sí, quemado no
ILL.ajo = (box, o) => {
  const T = o.top || 740, svg = base(box, T);
  const C = cazuela(svg, 450, 290, 330, 190);
  gotas(C.surf, 250, 130, 10).forEach(e => e.setAttribute('opacity', .35));
  const bits = [...Array(34)].map(() => { const a = rnd() * 6.28, r = Math.sqrt(rnd()); return { e: mk('rect', { width: 13, height: 11, rx: 3, fill: '#f6efd9', stroke: '#d8c9a0', 'stroke-width': 1.5, opacity: 0 }, C.items), x: Math.cos(a) * r * 160, y: Math.sin(a) * r * 90, d: rnd() } });
  const bub = [...Array(30)].map(() => ({ e: mk('circle', { r: 3, fill: 'none', stroke: '#fff7d0', 'stroke-width': 2, opacity: 0 }, C.over), x: (rnd() - .5) * 340, y: (rnd() - .5) * 190, ph: rnd() * 6 }));
  // comparación bajo la cazuela: dorado ✓ / quemado ✗ (las etiquetas quedan fuera del camino de cualquier animación)
  const cmp = mk('g', { opacity: 0 }, svg);
  const chip = (x, col, st) => { const g = mk('g', { transform: `translate(${x},545) scale(1.6)` }, cmp); for (let k = 0; k < 3; k++) mk('rect', { x: -40 + k * 28, y: -12 + (k % 2) * 8, width: 22, height: 18, rx: 4, fill: col, stroke: st, 'stroke-width': 2 }, g); return g };
  chip(235, '#f0cf7a', '#c99a3a'); chip(635, '#5a3416', '#2b170a');
  cmp.innerHTML += `<g transform="translate(345,545)">${okSVG}</g><g transform="translate(745,545)">${noSVG}</g>`;
  return (lt, D, t) => {
    enter(svg, lt);
    const heat = clamp(p(lt, D * .3, 1));
    bits.forEach(b => { const kk = p(lt, D * .08 + b.d * D * .25, .45);
      b.e.setAttribute('x', b.x); b.e.setAttribute('y', lerp(b.y - 140, b.y, eOut(kk))); b.e.setAttribute('opacity', kk > 0 ? 1 : 0);
      b.e.setAttribute('fill', hexMix('#f6efd9', '#efcd78', eInOut(p(lt, D * .35, D * .4)))) });
    bub.forEach(b => { const ph = (t * 1.6 + b.ph) % 1; b.e.setAttribute('cx', b.x); b.e.setAttribute('cy', b.y); b.e.setAttribute('r', 2 + ph * 6); b.e.setAttribute('opacity', heat * (1 - ph) * .7) });
    const kc = p(lt, D * .62, .4); cmp.setAttribute('opacity', kc);
    const ok = svg.querySelector('.ok'), no = svg.querySelector('.no');
    ok.setAttribute('opacity', kc); ok.setAttribute('transform', `scale(${.6 * eBack(kc)})`);
    no.setAttribute('opacity', kc); no.setAttribute('transform', `scale(${.75 * eBack(kc)})`);
  };
};

// paso 2: la cebolleta picada entra y se vuelve tierna y transparente
ILL.cebolleta = (box, o) => {
  const T = o.top || 740, svg = base(box, T);
  const C = cazuela(svg, 450, 330, 330, 190);
  // cebolleta entera arriba, en horizontal (bulbo blanco y hojas verdes)
  const ceb = mk('g', { transform: 'translate(450,60)' }, svg);
  mk('path', { d: 'M-210,0 Q-210,-30 -170,-34 L60,-14 L60,14 L-170,34 Q-210,30 -210,0Z', fill: '#f8f6ee', stroke: '#cfc9b6', 'stroke-width': 3 }, ceb);
  mk('path', { d: 'M-212,-6 l-24,-8 M-212,0 l-28,0 M-212,6 l-24,8', stroke: '#cdbf9a', 'stroke-width': 3 }, ceb);
  [[-10, '#5aa83f'], [0, '#4c9a36'], [10, '#3f8a3a']].forEach(([o2, c]) => mk('path', { d: `M50,${o2} Q160,${o2 * 3 - 10} 250,${o2 * 4 - 14}`, stroke: c, 'stroke-width': 16, 'stroke-linecap': 'round', fill: 'none' }, ceb));
  C.set(SALSA.aceite, SALSA.aceite, 0);
  svg.insertAdjacentHTML('beforeend', okSVG);
  const ajo = [...Array(26)].map(() => { const a = rnd() * 6.28, r = Math.sqrt(rnd()); return mk('rect', { x: Math.cos(a) * r * 200, y: Math.sin(a) * r * 110, width: 12, height: 10, rx: 3, fill: '#efcd78' }, C.items) });
  const bits = [...Array(60)].map(() => { const a = rnd() * 6.28, r = Math.sqrt(rnd()); return { e: mk('path', { d: 'M0,0 q9,-9 18,0', fill: 'none', 'stroke-width': 6, 'stroke-linecap': 'round', opacity: 0 }, C.items), x: Math.cos(a) * r * 230, y: Math.sin(a) * r * 125, d: rnd(), r: rnd() * 180 } });
  return (lt, D, t) => {
    enter(svg, lt);
    ceb.setAttribute('opacity', 1 - p(lt, D * .3, .4));
    const kt = eInOut(p(lt, D * .4, D * .45));
    bits.forEach(b => { const kk = p(lt, D * .12 + b.d * D * .25, .45);
      b.e.setAttribute('transform', `translate(${b.x},${lerp(b.y - 150, b.y, eOut(kk))}) rotate(${b.r})`); b.e.setAttribute('opacity', kk > 0 ? lerp(1, .55, kt) : 0);
      b.e.setAttribute('stroke', hexMix('#ffffff', '#f2e6a8', kt)) });
    okAnim(svg, lt, D * .78, 800, 470, .7);
  };
};

// paso 3: una cucharada de harina (10 g) cae en la cazuela; se remueve 1–2 minutos
ILL.harina = (box, o) => {
  const T = o.top || 740, svg = base(box, T);
  const C = cazuela(svg, 450, 340, 330, 190);
  C.set(SALSA.aceite, SALSA.aceite, 0);
  const sof = [...Array(70)].map(() => { const a = rnd() * 6.28, r = Math.sqrt(rnd()); return mk('path', { d: 'M0,0 q8,-8 16,0', transform: `translate(${Math.cos(a) * r * 230},${Math.sin(a) * r * 125}) rotate(${rnd() * 180})`, stroke: '#f0e6b4', 'stroke-width': 6, 'stroke-linecap': 'round', fill: 'none', opacity: .65 }, C.items) });
  const cloud = mk('g', {}, C.over);
  const flour = [...Array(90)].map(() => { const a = rnd() * 6.28, r = Math.sqrt(rnd()); return { e: mk('circle', { r: 3 + rnd() * 4, fill: '#fffdf6', opacity: 0 }, cloud), x: Math.cos(a) * r * 110, y: Math.sin(a) * r * 60, d: rnd() } });
  // cuchara arriba, en el centro, entre las dos esferas
  const sp = mk('g', { transform: 'translate(450,90)' }, svg);
  mk('rect', { x: 40, y: -10, width: 180, height: 20, rx: 10, fill: '#c9cfd4', stroke: '#7d868c', 'stroke-width': 3 }, sp);
  mk('ellipse', { cx: 0, cy: 0, rx: 52, ry: 34, fill: '#d8dde1', stroke: '#7d868c', 'stroke-width': 3 }, sp);
  const heap = mk('ellipse', { cx: 0, cy: -8, rx: 40, ry: 22, fill: '#fffdf6' }, sp);
  const d1 = dial(svg, 110, 120, '10', 'g'), d2 = dial(svg, 790, 120, '1–2', 'min');
  // remover: una espiral suave sobre la salsa
  const sw = mk('path', { fill: 'none', stroke: 'rgba(255,255,255,.35)', 'stroke-width': 8, 'stroke-linecap': 'round' }, C.over);
  return (lt, D, t) => {
    enter(svg, lt);
    const tip = eInOut(p(lt, D * .15, .5));
    sp.setAttribute('transform', `translate(450,${lerp(90, 120, tip)}) rotate(${lerp(0, 50, tip)})`);
    heap.setAttribute('opacity', 1 - p(lt, D * .2, .5));
    flour.forEach(f => { const kk = p(lt, D * .2 + f.d * D * .15, .5); f.e.setAttribute('cx', f.x); f.e.setAttribute('cy', lerp(f.y - 120, f.y, eOut(kk))); f.e.setAttribute('opacity', kk > 0 ? .95 * (1 - p(lt, D * .5 + f.d * D * .1, .6)) : 0) });
    C.set(SALSA.aceite, SALSA.base, eInOut(p(lt, D * .45, D * .3)));
    sof.forEach(s => s.setAttribute('opacity', .65 - .3 * p(lt, D * .45, D * .3)));
    let d = ''; const rot = t * 2.4, ks = p(lt, D * .5, .4);
    for (let a = 0; a < 5 * 6.28; a += .25) { const r = 6 + a * 6; d += (a ? ' L' : 'M') + (Math.cos(a + rot) * r).toFixed(1) + ',' + (Math.sin(a + rot) * r * .5).toFixed(1) }
    sw.setAttribute('d', d); sw.setAttribute('opacity', ks);
    d1(p(lt, D * .2, D * .3), eBack(p(lt, D * .1, .4))); d2(p(lt, D * .5, D * .35), eBack(p(lt, D * .45, .4)));
  };
};

// paso 4: vino (y se evapora el alcohol) y fumet poco a poco
ILL.liquidos = (box, o) => {
  const T = o.top || 740, svg = base(box, T);
  const C = cazuela(svg, 450, 360, 330, 190);
  // botella (izquierda, arriba) y jarra (derecha, arriba); los chorros caen por el centro. Las cifras van en los chips
  const bot = mk('g', {}, svg);
  bot.innerHTML = `<rect x="-36" y="-110" width="72" height="170" rx="20" fill="#e9eedc" opacity=".92" stroke="#9fae8a" stroke-width="4"/><rect x="-14" y="-170" width="28" height="70" rx="8" fill="#e9eedc" stroke="#9fae8a" stroke-width="4"/>
  <rect x="-36" y="-50" width="72" height="80" fill="#f6e9a8"/><rect x="-36" y="-10" width="72" height="70" rx="0" fill="#f3e7b8" opacity=".55"/>`;
  const jar = mk('g', {}, svg);
  jar.innerHTML = `<path d="M-60,-90 L60,-90 L50,70 Q50,84 36,84 L-36,84 Q-50,84 -50,70Z" fill="rgba(240,248,250,.5)" stroke="#cfe0e6" stroke-width="5"/><path d="M-55,-30 L55,-30 L50,70 Q50,84 36,84 L-36,84 Q-50,84 -50,70Z" fill="#d9c58a" opacity=".85"/>
  <path d="M60,-60 q40,10 36,50 q-4,36 -40,40" fill="none" stroke="#cfe0e6" stroke-width="10"/><path d="M-60,-90 l-22,-12" stroke="#cfe0e6" stroke-width="8" stroke-linecap="round"/>`;
  const s1 = mk('path', { fill: 'none', stroke: '#f3e59a', 'stroke-width': 14, 'stroke-linecap': 'round', opacity: 0 }, svg);
  const s2 = mk('path', { fill: 'none', stroke: '#e2cd8a', 'stroke-width': 10, 'stroke-linecap': 'round', opacity: 0 }, svg);
  const st = vapor(mk('g', {}, svg), 3);
  return (lt, D, t) => {
    enter(svg, lt);
    const k1 = eInOut(p(lt, D * .06, .5)) * (1 - eInOut(p(lt, D * .32, .5)));
    bot.setAttribute('transform', `translate(${lerp(150, 290, k1)},${lerp(110, 90, k1)}) rotate(${lerp(0, 105, k1)})`);
    const on1 = lt > D * .1 && lt < D * .32;
    s1.setAttribute('d', `M${lerp(150, 290, k1) + 150},${150} Q${370},${200} ${380},${330}`); s1.setAttribute('opacity', on1 ? .9 : 0);
    const k2 = eInOut(p(lt, D * .45, .5)) * (1 - eInOut(p(lt, D * .9, .4)));
    jar.setAttribute('transform', `translate(${lerp(760, 640, k2)},${lerp(120, 100, k2)}) rotate(${lerp(0, -70, k2)})`);
    const on2 = lt > D * .5 && lt < D * .9;
    s2.setAttribute('d', `M516,142 Q520,230 520,350`); s2.setAttribute('opacity', on2 ? .85 : 0);
    // color: aceite+harina → base; el alcohol se va en vapor
    C.set(SALSA.base, hexMix(SALSA.base, '#e8dcae', .5), eInOut(p(lt, D * .5, D * .4)));
    vaporAnim(st, t, 330, 120, 175, 90, clamp(p(lt, D * .2, .4)) * (1 - p(lt, D * .45, .4)));
  };
};

// paso 5: sal sobre las rodajas y a la salsa, con su espina en el centro
ILL.merluza = (box, o) => {
  const T = o.top || 800, svg = base(box, T, 600);
  const C = cazuela(svg, 450, 330, 340, 195); C.set(SALSA.base, SALSA.base, 0);
  const pos = [[-150, -40, -10], [80, -60, 12], [-50, 75, 8], [170, 55, -14]];
  const rs = pos.map(([x, y, r]) => { const R = rodaja(C.items, x, y, 78, r); R.set(0); return { R, x, y, r } });
  const sal = [...Array(40)].map(() => ({ e: mk('rect', { width: 5, height: 5, fill: '#fff', opacity: 0 }, C.over), x: (rnd() - .5) * 420, y: (rnd() - .5) * 200, d: rnd() }));
  const ring = rs.map(({ x, y }) => mk('ellipse', { cx: x, cy: y, rx: 90, ry: 66, fill: 'none', stroke: '#fff8dc', 'stroke-width': 4, opacity: 0 }, C.surf));
  return (lt, D, t) => {
    enter(svg, lt);
    rs.forEach(({ R, x, y, r }, i) => { const kk = eBack(p(lt, D * .1 + i * D * .08, .5));
      R.g.setAttribute('transform', `translate(${x},${lerp(y - 260, y, kk)}) rotate(${r})`); R.g.setAttribute('opacity', clamp(kk * 3));
      R.set(.25 * p(lt, D * .6, D * .4));
      const kr = p(lt, D * .1 + i * D * .08 + .4, .8); ring[i].setAttribute('opacity', kr > 0 && kr < 1 ? .7 * (1 - kr) : 0); ring[i].setAttribute('rx', 90 + 40 * kr); ring[i].setAttribute('ry', 66 + 28 * kr) });
    sal.forEach(s => { const kk = p(lt, D * .45 + s.d * D * .15, .4); s.e.setAttribute('x', s.x); s.e.setAttribute('y', lerp(s.y - 80, s.y, kk)); s.e.setAttribute('opacity', kk > 0 && kk < 1 ? .9 : 0) });
  };
};

// paso 6: el vaivén — la cazuela se mece; la salsa pasa de suelta a cremosa (sin cuchara)
ILL.vaiven = (box, o) => {
  const T = o.top || 740, svg = base(box, T);
  const ar = flechas(svg, 450, 330, 395);
  const mv = mk('g', {}, svg);
  const C = cazuela(mv, 450, 330, 340, 195);
  const gs = gotas(C.surf, 260, 135, 18);
  const pos = [[-150, -40, -10], [80, -60, 12], [-50, 75, 8], [170, 55, -14]];
  const rs = pos.map(([x, y, r]) => { const R = rodaja(C.items, x, y, 78, r); R.set(.3); return R });
  const sw = mk('path', { fill: 'none', stroke: 'rgba(255,255,255,.4)', 'stroke-width': 7, 'stroke-linecap': 'round' }, C.surf);
  // cuchara tachada, arriba a la derecha (estática)
  const no = mk('g', { transform: 'translate(800,90)', opacity: 0 }, svg);
  no.innerHTML = `<g transform="rotate(-35)"><rect x="-8" y="-10" width="16" height="110" rx="8" fill="#c9cfd4" stroke="#7d868c" stroke-width="3"/><ellipse cx="0" cy="-30" rx="26" ry="36" fill="#d8dde1" stroke="#7d868c" stroke-width="3"/></g>
  <circle r="80" fill="none" stroke="#e0533f" stroke-width="12"/><path d="M-56,-56 L56,56" stroke="#e0533f" stroke-width="12" stroke-linecap="round"/>`;
  return (lt, D, t) => {
    enter(svg, lt);
    const amp = clamp(p(lt, D * .12, .5));
    mv.setAttribute('transform', `translate(${Math.sin(t * 5.2) * 28 * amp},${Math.cos(t * 10.4) * 4 * amp}) rotate(${Math.sin(t * 5.2) * 2.5 * amp} 450 330)`);
    ar.setAttribute('opacity', .35 + .65 * amp * (.75 + .25 * Math.sin(t * 5.2)));
    const k = eInOut(p(lt, D * .2, D * .6));
    C.set(SALSA.base, SALSA.ligada, k);
    gs.forEach((g, i) => g.setAttribute('opacity', (.5 * (1 - k) + .12) * (1 + .2 * Math.sin(t * 3 + i))));
    rs.forEach((R, i) => R.set(.3 + .4 * k));
    let d = ''; const ph = t * 5.2;
    for (let x = -240; x <= 240; x += 12) d += (x === -240 ? 'M' : ' L') + x + ',' + (Math.sin(x / 40 + ph) * 10 + 120).toFixed(1);
    sw.setAttribute('d', d); sw.setAttribute('opacity', .25 + .45 * k);
    no.setAttribute('opacity', clamp(p(lt, D * .3, .4))); no.setAttribute('transform', `translate(800,90) scale(${.55 * eBack(p(lt, D * .3, .4))})`);
  };
};

// paso 7: vuelta a la merluza, unos 5 minutos en total; las almejas se abren con la tapa puesta
ILL.vuelta = (box, o) => {
  const T = o.top || 760, svg = base(box, T);
  const C = cazuela(svg, 420, 340, 330, 190); C.set(SALSA.ligada, SALSA.ligada, 0);
  gotas(C.surf, 240, 120, 10).forEach(e => e.setAttribute('opacity', .2));
  const pos = [[-150, -40, -10], [70, -60, 12], [-50, 75, 8], [160, 55, -14]];
  const rs = pos.map(([x, y, r]) => { const R = rodaja(C.items, x, y, 74, r); R.set(.6); return { R, x, y, r } });
  const al = [[-250, 0, -20], [245, -40, 25], [10, -120, 5], [-10, 140, -10], [250, 100, 40], [-240, -85, -40]].map(([x, y, r]) => { const A = almeja(C.items, x, y, 1, r); return A });
  // tapa: entra, se queda un momento y se retira (las almejas, ya abiertas)
  const lid = mk('g', { opacity: 0 }, svg);
  lid.innerHTML = `<ellipse cx="0" cy="0" rx="300" ry="170" fill="#b85f32" stroke="#6a2c12" stroke-width="6"/><ellipse cx="0" cy="-8" rx="240" ry="130" fill="#c97445" opacity=".7"/><ellipse cx="0" cy="-20" rx="46" ry="26" fill="#6a2c12"/>`;
  const d1 = dial(svg, 790, 110, '5', 'min');
  return (lt, D, t) => {
    enter(svg, lt);
    rs.forEach(({ R, x, y, r }, i) => { const kf = eInOut(p(lt, D * .08 + i * D * .06, .5)); const sy = Math.cos(kf * Math.PI);
      R.g.setAttribute('transform', `translate(${x},${y - Math.sin(kf * Math.PI) * 30}) rotate(${r}) scale(1,${Math.abs(sy) < .04 ? .04 : sy})`); R.set(.6 + .4 * p(lt, D * .3, D * .5)) });
    al.forEach((A, i) => { const ka = p(lt, D * .4 + i * .05, .3); A.g.setAttribute('opacity', clamp(ka * 2)); A.open(eOut(p(lt, D * .58 + i * .06, .5))) });
    const kl = eInOut(p(lt, D * .44, .4)) * (1 - eInOut(p(lt, D * .7, .4)));
    lid.setAttribute('opacity', kl); lid.setAttribute('transform', `translate(420,${lerp(150, 330, kl)})`);
    d1(p(lt, D * .05, D * .85), eBack(p(lt, D * .02, .4)));
  };
};

// paso 8: el perejil picado, al final: la salsa se vuelve verde; último meneo y a la mesa
ILL.perejil = (box, o) => {
  const T = o.top || 740, svg = base(box, T);
  const mv = mk('g', {}, svg);
  const C = cazuela(mv, 450, 340, 340, 195);
  const pos = [[-150, -40, -10], [80, -60, 12], [-50, 75, 8], [170, 55, -14]];
  pos.forEach(([x, y, r]) => rodaja(C.items, x, y, 78, r).set(1));
  [[-255, 10, -20], [250, -45, 25], [10, -125, 5], [-5, 145, -10]].forEach(([x, y, r]) => almeja(C.items, x, y, 1, r).open(1));
  const ms = motas(C.over, 280, 150, 110);
  const pj = perejil(svg, 450, 70, 1, 0);
  const st = vapor(mk('g', {}, svg), 3);
  svg.insertAdjacentHTML('beforeend', okSVG);
  return (lt, D, t) => {
    enter(svg, lt);
    pj.setAttribute('opacity', 1 - p(lt, D * .35, .4));
    pj.setAttribute('transform', `translate(450,${70 + 8 * Math.sin(t * 6) * (1 - p(lt, D * .3, .3))})`);
    ms.forEach(m => { const kk = p(lt, D * .12 + m.d * D * .25, .45); m.e.setAttribute('cy', lerp(m.y - 150, m.y, eOut(kk))); m.e.setAttribute('opacity', kk > 0 ? .95 : 0) });
    C.set(SALSA.ligada, SALSA.verde, eInOut(p(lt, D * .3, D * .35)));
    const am = clamp(p(lt, D * .5, .3)) * (1 - p(lt, D * .7, .3));
    mv.setAttribute('transform', `translate(${Math.sin(t * 5.2) * 22 * am},0)`);
    vaporAnim(st, t, 330, 120, 150, 110, clamp(p(lt, D * .6, .5)));
    const ko = eBack(p(lt, D * .72, .35)), ok = svg.querySelector('.ok');
    ok.setAttribute('opacity', clamp(ko * 2)); ok.setAttribute('transform', `translate(800,470) scale(${ko * .75})`);
  };
};
