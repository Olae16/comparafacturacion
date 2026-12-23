// Salpicón de pulpo (n25, clásico) — ilustraciones, escenas y fondo propios.
// Se ejecuta dentro de engine.html (helpers: mk, div, pop, p, lerp, eBack, eOut, eInOut, clamp, rnd, hexMix, steamD, md, chipHTML, ILL, SCENES…).
// Todo se dibuja en coordenadas de página (1080×1920). En los pasos, las ilustraciones quedan entre y≈700
// (debajo de títulos y chips) e y≈1400 (encima de los subtítulos). Nada animado cruza un texto, y lo que no se
// usa se oculta con opacidad 0 dentro del cuadro: nunca se aparca nada fuera de él.

const f1 = n => (+n).toFixed(1);
const page = (box, defs = '') => {
  box.innerHTML = `<svg viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden"><defs>${defs}</defs></svg>`;
  return box.firstChild;
};
const G = (parent, attrs = {}) => mk('g', attrs, parent);
const appear = (g, lt, instant) => {
  if (instant) { g.setAttribute('opacity', 1); g.removeAttribute('transform'); return; }
  g.setAttribute('opacity', f1(clamp(p(lt, 0, .25))));
  g.setAttribute('transform', `translate(0,${f1((1 - eBack(p(lt, 0, .55))) * 70)})`);
};
const vis = (el, on) => el.setAttribute('opacity', on > 0 ? f1(Math.min(1, on)) : 0);
const zoomT = (g, cx, cy, s) => g.setAttribute('transform', `translate(${cx},${cy}) scale(${(Math.round(s * 1000) / 1000)}) translate(${-cx},${-cy})`);

// ---- colores ----
const K = {
  skin: '#9A2E4C', skinDk: '#6E1C33', skinLt: '#C24E6C', gel: '#F1C7CB', meat: '#FBF4EC', core: '#EBD3CF',
  suck: '#F6DDD3', suckRim: '#C98E93',
  red: '#E5332A', redDk: '#A51B14', green: '#4EA33A', greenDk: '#2C6B21', onion: '#F7F5E8', onionDk: '#B9C47A', chive: '#6CBF45',
  parsley: '#3F8F2B', oil: '#D9B44A', oilDk: '#B38A22', vin: '#B8574A', vinLt: '#D98A70',
  bowl: '#FFFFFF', bowlSh: '#C9D3DE', band: '#1F4E7A', steel: '#c9cfd5', wood: '#C8935A', woodDk: '#9A6A38', cream: '#FFF6EC'
};
const DEFS = `
<radialGradient id="gGloss" cx=".35" cy=".3" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<linearGradient id="gBowl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#AEBBC9"/><stop offset=".3" stop-color="#FFFFFF"/><stop offset=".55" stop-color="#F4F7FA"/><stop offset="1" stop-color="#9AA8B8"/></linearGradient>
<linearGradient id="gIn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E4EAF1"/><stop offset="1" stop-color="#FFFFFF"/></linearGradient>
<radialGradient id="gDress" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#EBCB6A" stop-opacity=".7"/><stop offset=".75" stop-color="#D2A63E" stop-opacity=".62"/><stop offset="1" stop-color="#B3862A" stop-opacity=".55"/></radialGradient>
<linearGradient id="gSteel" x1="0" x2="1"><stop offset="0" stop-color="#6f767d"/><stop offset=".3" stop-color="#c9cfd5"/><stop offset=".55" stop-color="#f2f4f6"/><stop offset="1" stop-color="#7d848b"/></linearGradient>
<radialGradient id="gSpoon" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#cfd5db"/><stop offset="1" stop-color="#7d848b"/></radialGradient>
<linearGradient id="gGlass" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".30"/><stop offset=".2" stop-color="#fff" stop-opacity=".08"/><stop offset=".8" stop-color="#fff" stop-opacity=".04"/><stop offset="1" stop-color="#fff" stop-opacity=".25"/></linearGradient>
<linearGradient id="gOil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F0CF5E"/><stop offset="1" stop-color="#C79A26"/></linearGradient>
<linearGradient id="gVin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D9806B"/><stop offset="1" stop-color="#9E3F35"/></linearGradient>
<linearGradient id="gWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D9A56B"/><stop offset="1" stop-color="#A9743F"/></linearGradient>
<linearGradient id="gTent" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C24E6C"/><stop offset=".55" stop-color="#9A2E4C"/><stop offset="1" stop-color="#6E1C33"/></linearGradient>
<linearGradient id="gFridge" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F4F8FC"/><stop offset="1" stop-color="#D5DEE8"/></linearGradient>`;

// ---- fondo: burbujas muy tenues que suben, siempre dentro del cuadro y detrás de todo ----
(() => {
  const DECO = document.getElementById('deco');
  const vv = [...Array(10)].map(() => { const r = 14 + rnd() * 26; return { d: div('burb', null, `width:${r * 2}px;height:${r * 2}px`, DECO), x: 160 + rnd() * 760, r, v: 30 + rnd() * 25, ph: rnd() * 2000 }; });
  window.ON_RENDER = t => {
    for (const b of vv) {
      const k = ((t * b.v + b.ph) % 1200) / 1200, y = lerp(1560, 320, k);
      b.d.style.transform = `translate(${f1(b.x - b.r + Math.sin(t * .6 + b.ph) * 26)}px,${f1(y - b.r)}px)`;
      b.d.style.opacity = f1(Math.sin(Math.PI * k));
    }
  };
})();

// ---- escenas propias ----
SCENES.gancho = ({ s, add }) => {
  add(s.badge, 'rn', '', { instant: true });
  add(md(s.title), 'c title hk', 'top:296px;padding:0 30px', { instant: true });
  add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1540px', { instant: true });
};
SCENES.cierre = ({ s, add, anims }) => {
  add(md(s.title), 'c title', 'top:262px;padding:0 50px;font-size:112px', { at: .05, dy: 60 });
  const cw = add('', 'chips', 'left:50px;right:50px;top:530px', { at: 0, raw: true });
  const ch = div('chip cta', chipHTML(s.chip), null, cw); anims.push([ch, { at: .3, scale: .6, dy: 20 }]);
};

// ================= piezas =================
// RODAJA de pulpo en tres cuartos: canto con la piel granate (y ventosas si suck), cara con la piel, la capa
// gelatinosa rosada y la carne blanca a la vista; brillo de aceite.
function rodaja(parent, x, y, r, o = {}) {
  const g = G(parent, { transform: `translate(${f1(x)},${f1(y)}) rotate(${f1(o.rot || 0)})` });
  const ry = r * .7, th = r * .34;
  mk('ellipse', { cx: 0, cy: th + 4, rx: r * 1.02, ry: ry * 1.02, fill: 'rgba(0,0,0,.25)' }, g);
  mk('path', { d: `M${-r},0 A${r},${ry} 0 0 0 ${r},0 L${r},${th} A${r},${ry} 0 0 1 ${-r},${th}Z`, fill: K.skinDk }, g);
  mk('path', { d: `M${-r},0 A${r},${ry} 0 0 0 ${r},0 L${r},${th} A${r},${ry} 0 0 1 ${-r},${th}Z`, fill: K.skin, opacity: .55, transform: `translate(0,${f1(-th * .2)})` }, g);
  if (o.suck) for (let i = 0; i < 3; i++) {
    const a = Math.PI * (.3 + i * .2), sx = Math.cos(a) * r * .92, sy = Math.sin(a) * ry + th * .55;
    mk('ellipse', { cx: f1(sx), cy: f1(sy), rx: f1(r * .17), ry: f1(r * .13), fill: K.suck, stroke: K.suckRim, 'stroke-width': f1(r * .05) }, g);
    mk('ellipse', { cx: f1(sx), cy: f1(sy), rx: f1(r * .06), ry: f1(r * .045), fill: K.suckRim }, g);
  }
  mk('ellipse', { cx: 0, cy: 0, rx: r, ry, fill: K.skin }, g);
  mk('ellipse', { cx: 0, cy: f1(ry * .04), rx: f1(r * .8), ry: f1(ry * .78), fill: K.gel }, g);
  mk('ellipse', { cx: 0, cy: f1(ry * .06), rx: f1(r * .66), ry: f1(ry * .64), fill: K.meat }, g);
  mk('ellipse', { cx: f1(r * .08), cy: f1(ry * .1), rx: f1(r * .22), ry: f1(ry * .2), fill: K.core, opacity: .8 }, g);
  mk('ellipse', { cx: f1(-r * .32), cy: f1(-ry * .32), rx: f1(r * .34), ry: f1(ry * .2), fill: 'url(#gGloss)', opacity: .85 }, g);
  return g;
}
// PUNTA de tentáculo enroscada: cuentas que menguan en espiral, con ventosas por dentro.
function punta(parent, x, y, s, o = {}) {
  const g = G(parent, { transform: `translate(${f1(x)},${f1(y)}) rotate(${f1(o.rot || 0)}) scale(${(o.flip ? -1 : 1) * s},${s})` });
  const N = 16, pts = [];
  for (let i = 0; i < N; i++) { const k = i / (N - 1), a = -.4 + k * 4.4, rr = 70 * (1 - k * .78); pts.push({ x: Math.cos(a) * rr - 10, y: Math.sin(a) * rr * .8, w: 30 * (1 - k * .72) }); }
  mk('ellipse', { cx: 0, cy: 34, rx: 82, ry: 20, fill: 'rgba(0,0,0,.25)' }, g);
  pts.forEach((q, i) => { if (i % 2 === 0) mk('ellipse', { cx: f1(q.x * .86), cy: f1(q.y * .86 + q.w * .45), rx: f1(q.w * .42), ry: f1(q.w * .3), fill: K.suck, stroke: K.suckRim, 'stroke-width': 2 }, g); });
  pts.forEach(q => mk('circle', { cx: f1(q.x), cy: f1(q.y), r: f1(q.w), fill: 'url(#gTent)' }, g));
  pts.forEach((q, i) => { if (i % 3 === 0) mk('ellipse', { cx: f1(q.x - q.w * .3), cy: f1(q.y - q.w * .45), rx: f1(q.w * .35), ry: f1(q.w * .18), fill: '#fff', opacity: .45 }, g); });
  return g;
}
// DADO con volumen (cara y canto): pimiento rojo, verde o cebolleta
function dado(parent, x, y, s, kind, rot = 0) {
  const c = kind === 'r' ? [K.red, K.redDk] : kind === 'g' ? [K.green, K.greenDk] : [K.onion, K.onionDk];
  const g = G(parent, { transform: `translate(${f1(x)},${f1(y)}) rotate(${f1(rot)})` });
  mk('rect', { x: f1(-s / 2), y: f1(-s / 2 + s * .32), width: f1(s), height: f1(s * .8), rx: f1(s * .18), fill: c[1] }, g);
  mk('rect', { x: f1(-s / 2), y: f1(-s / 2), width: f1(s), height: f1(s * .8), rx: f1(s * .18), fill: c[0] }, g);
  mk('rect', { x: f1(-s * .32), y: f1(-s * .38), width: f1(s * .3), height: f1(s * .14), rx: f1(s * .07), fill: '#fff', opacity: kind === 'w' ? .9 : .55 }, g);
  if (kind === 'w') mk('rect', { x: f1(-s / 2), y: f1(-s / 2), width: f1(s), height: f1(s * .8), rx: f1(s * .18), fill: 'none', stroke: '#8DB04A', 'stroke-width': f1(s * .1) }, g);
  return g;
}
const aro = (parent, x, y, s) => mk('ellipse', { cx: f1(x), cy: f1(y), rx: f1(s), ry: f1(s * .7), fill: 'none', stroke: K.chive, 'stroke-width': f1(s * .38) }, parent);
const hoja = (parent, x, y, s) => mk('path', { d: `M${f1(x)},${f1(y)} q${f1(s * .5)},${f1(-s * .6)} ${f1(s)},0 q${f1(-s * .5)},${f1(s * .6)} ${f1(-s)},0Z`, fill: K.parsley, transform: `rotate(${f1(rnd() * 180)} ${f1(x)} ${f1(y)})` }, parent);
const estrella = 'M0,-22 L5,-5 L22,0 L5,5 L0,22 L-5,5 L-22,0 L-5,-5Z';

// MONTÓN de salpicón dentro de un óvalo (cx, cy, RX, RY) con volumen M: piezas ordenadas de atrás adelante.
function monton(parent, cx, cy, RX, RY, M, sc = 1, dense = 1) {
  const items = [];
  const add = (kind, n) => { for (let i = 0; i < Math.round(n * dense); i++) { const a = rnd() * 6.283, rr = Math.sqrt(rnd()) * .92; const dx = Math.cos(a) * rr, dy = Math.sin(a) * rr; items.push({ kind, x: cx + dx * RX, y: cy + dy * RY, h: M * (1 - rr * rr), rot: rnd() * 360 - 180 }); } };
  add('pulpo', 24); add('r', 26); add('g', 20); add('w', 16); add('aro', 9); add('punta', 3);
  // fila delantera más tupida: que no quede vinagreta vacía delante
  const addF = (kind, n) => { for (let i = 0; i < Math.round(n * dense); i++) { const dx = (rnd() * 2 - 1) * .95, dy = Math.sqrt(Math.max(0, 1 - dx * dx)) * (.55 + rnd() * .4); const rr = Math.min(.98, Math.hypot(dx, dy)); items.push({ kind, x: cx + dx * RX, y: cy + dy * RY, h: M * (1 - rr * rr), rot: rnd() * 360 - 180 }); } };
  addF('pulpo', 6); addF('r', 6); addF('g', 5); addF('w', 4);
  items.sort((a, b) => a.y - b.y);
  const g = G(parent), pieces = [];
  items.forEach(it => {
    const y = it.y - it.h; let el;
    if (it.kind === 'pulpo') el = rodaja(g, it.x, y, (40 + rnd() * 14) * sc, { rot: it.rot * .25, suck: rnd() < .45 });
    else if (it.kind === 'punta') el = punta(g, it.x, y - 10 * sc, .62 * sc, { rot: it.rot * .3, flip: rnd() < .5 });
    else if (it.kind === 'aro') el = aro(g, it.x, y, 11 * sc);
    else el = dado(g, it.x, y, (26 + rnd() * 6) * sc, it.kind, it.rot * .2);
    pieces.push({ el, ...it });
  });
  const hojas = G(parent); for (let i = 0; i < 46 * dense; i++) { const a = rnd() * 6.283, rr = Math.sqrt(rnd()) * .9; hoja(hojas, cx + Math.cos(a) * rr * RX, cy + Math.sin(a) * rr * RY - M * (1 - rr * rr) - 8, (12 + rnd() * 6) * sc); }
  const glints = G(parent); const gl = [...Array(10)].map(() => { const a = rnd() * 6.283, rr = Math.sqrt(rnd()) * .8; return { e: mk('ellipse', { cx: f1(cx + Math.cos(a) * rr * RX), cy: f1(cy + Math.sin(a) * rr * RY - M * (1 - rr * rr) - 14), rx: f1(9 * sc), ry: f1(5 * sc), fill: '#fff' }, glints), ph: rnd() * 6 }; });
  return { g, pieces, glint: t => gl.forEach(q => q.e.setAttribute('opacity', f1(clamp(.25 + .7 * Math.sin(t * 2.2 + q.ph))))) };
}

// CUENCO blanco en tres cuartos con filete azul; devuelve capas para meter el montón entre el interior y el labio delantero
function cuenco(parent, cx, cy, RX, RY, Hh) {
  const back = G(parent), food = G(parent), front = G(parent);
  mk('ellipse', { cx, cy: cy + Hh + 18, rx: RX * .78, ry: RY * .45, fill: 'rgba(0,0,0,.45)' }, back);
  mk('path', { d: `M${cx - RX},${cy} C${cx - RX},${cy + Hh * .95} ${cx - RX * .45},${cy + Hh} ${cx},${cy + Hh} C${cx + RX * .45},${cy + Hh} ${cx + RX},${cy + Hh * .95} ${cx + RX},${cy}Z`, fill: 'url(#gBowl)' }, back);
  mk('ellipse', { cx, cy, rx: RX, ry: RY, fill: '#F3F6F9', stroke: '#B7C3D0', 'stroke-width': 3 }, back);
  mk('ellipse', { cx, cy: cy + 8, rx: RX - 22, ry: RY - 18, fill: 'url(#gIn)' }, back);
  mk('ellipse', { cx, cy: cy + 18, rx: RX - 40, ry: RY - 34, fill: 'url(#gDress)' }, back);
  // labio delantero (tapa la base del montón) + filete azul + brillo
  mk('path', { d: `M${cx - RX},${cy} A${RX},${RY} 0 0 0 ${cx + RX},${cy} C${cx + RX},${cy + Hh * .95} ${cx + RX * .45},${cy + Hh} ${cx},${cy + Hh} C${cx - RX * .45},${cy + Hh} ${cx - RX},${cy + Hh * .95} ${cx - RX},${cy}Z`, fill: 'url(#gBowl)' }, front);
  mk('path', { d: `M${cx - RX},${cy} A${RX},${RY} 0 0 0 ${cx + RX},${cy}`, fill: 'none', stroke: '#FFFFFF', 'stroke-width': 10 }, front);
  mk('path', { d: `M${cx - RX * .96},${cy + Hh * .28} C${cx - RX * .7},${cy + Hh * .62} ${cx + RX * .7},${cy + Hh * .62} ${cx + RX * .96},${cy + Hh * .28}`, fill: 'none', stroke: K.band, 'stroke-width': 12, opacity: .9 }, front);
  mk('path', { d: `M${cx - RX * .78},${cy + Hh * .35} C${cx - RX * .7},${cy + Hh * .6} ${cx - RX * .5},${cy + Hh * .75} ${cx - RX * .3},${cy + Hh * .82}`, fill: 'none', stroke: '#fff', 'stroke-width': 14, 'stroke-linecap': 'round', opacity: .8 }, front);
  return { back, food, front };
}
// CUCHARA (vista de tres cuartos): cazo ovalado y mango hacia arriba a la derecha
function cuchara(parent, s = 1) {
  const g = G(parent), hand = G(g), bowl = G(g), load = G(g);
  hand.innerHTML = `<path d="M60,-20 C110,-90 160,-170 200,-250" stroke="#7d848b" stroke-width="${26 * s}" stroke-linecap="round" fill="none"/><path d="M60,-20 C110,-90 160,-170 200,-250" stroke="url(#gSteel)" stroke-width="${18 * s}" stroke-linecap="round" fill="none"/>`;
  mk('ellipse', { cx: 0, cy: 6, rx: 112 * s, ry: 64 * s, fill: '#6f767d' }, bowl);
  mk('ellipse', { cx: 0, cy: 0, rx: 108 * s, ry: 58 * s, fill: 'url(#gSpoon)' }, bowl);
  mk('ellipse', { cx: 0, cy: 4, rx: 90 * s, ry: 44 * s, fill: 'url(#gDress)' }, bowl);
  return { g, load };
}
const llenaCuchara = (load, s, todo = true) => {
  if (todo) {
    rodaja(load, -40 * s, -18 * s, 34 * s, { rot: -8, suck: true }); rodaja(load, 34 * s, -14 * s, 30 * s, { rot: 10 });
    dado(load, -6 * s, -42 * s, 24 * s, 'r', 12); dado(load, 58 * s, -40 * s, 22 * s, 'g', -10); dado(load, -66 * s, -44 * s, 22 * s, 'w', 5);
    dado(load, 10 * s, 8 * s, 22 * s, 'g', 20); dado(load, -30 * s, 14 * s, 22 * s, 'r', -14); aro(load, 52 * s, 6 * s, 10 * s);
    for (let i = 0; i < 6; i++) hoja(load, -60 * s + i * 22 * s, -50 * s + (i % 2) * 40 * s, 12 * s);
  }
};
// VINAGRERA (aceitera de cristal) que vierte desde arriba a la izquierda
function aceitera(parent, color = 'url(#gOil)') {
  const g = G(parent);
  g.innerHTML = `<path d="M-60,-150 L60,-150 L70,60 C70,90 -70,90 -70,60Z" fill="${color}" opacity=".9"/>
  <path d="M-60,-150 L60,-150 L70,60 C70,90 -70,90 -70,60Z" fill="url(#gGlass)" stroke="rgba(255,255,255,.7)" stroke-width="5"/>
  <path d="M-24,-150 L-24,-200 L24,-200 L24,-150" fill="rgba(255,255,255,.25)" stroke="rgba(255,255,255,.7)" stroke-width="5"/>
  <path d="M-30,-212 L30,-212" stroke="#8a6a3a" stroke-width="14" stroke-linecap="round"/>
  <path d="M-46,-120 L-50,40" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".55"/>`;
  return g;
}
const reloj = (parent, x, y, r) => {
  const g = G(parent);
  mk('circle', { cx: x, cy: y, r: r + 14, fill: '#FFF6EC', stroke: '#C8281C', 'stroke-width': 10 }, g);
  mk('rect', { x: x - 22, y: y - r - 44, width: 44, height: 26, rx: 8, fill: '#C8281C' }, g);
  const arc = mk('path', { fill: 'rgba(200,40,28,.22)' }, g);
  const hand = mk('path', { stroke: '#11233a', 'stroke-width': 10, 'stroke-linecap': 'round' }, g);
  mk('circle', { cx: x, cy: y, r: 12, fill: '#11233a' }, g);
  const tx = mk('text', { x, y: y + r + 92, 'text-anchor': 'middle', 'font-family': 'Inter', 'font-weight': 800, 'font-size': 64, fill: '#FFF6EC' }, g);
  return { g, set: (k, label) => {
    const a = -Math.PI / 2 + k * 2 * Math.PI, ex = x + Math.cos(a) * r * .8, ey = y + Math.sin(a) * r * .8;
    arc.setAttribute('d', k <= 0 ? '' : k >= .999 ? `M${x - r},${y} A${r},${r} 0 1 1 ${x + r},${y} A${r},${r} 0 1 1 ${x - r},${y}Z` : `M${x},${y} L${x},${y - r} A${r},${r} 0 ${k > .5 ? 1 : 0} 1 ${f1(x + Math.cos(a) * r)},${f1(y + Math.sin(a) * r)}Z`);
    hand.setAttribute('d', `M${x},${y} L${f1(ex)},${f1(ey)}`); tx.textContent = label;
  } };
};
const marca = (parent, x, y, ok) => {
  const g = G(parent, { transform: `translate(${x},${y})` });
  mk('circle', { cx: 0, cy: 0, r: 56, fill: ok ? '#3E9B35' : '#D8352A', stroke: '#FFF6EC', 'stroke-width': 8 }, g);
  mk('path', { d: ok ? 'M-24,2 L-6,20 L26,-16' : 'M-20,-20 L20,20 M20,-20 L-20,20', stroke: '#fff', 'stroke-width': 14, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' }, g);
  return g;
};

// ================= ILUSTRACIONES =================
// CUENCO DE SALPICÓN: gancho (la cuchara se lleva una cucharada que gotea y la vinagreta cae) y cierre.
ILL.cuenco = (box, o) => {
  const m = o.mode, hook = m === 'hook', svg = page(box, DEFS);
  const cx = 540, cy = hook ? 1120 : 1150, RX = hook ? 445 : 420, RY = hook ? 165 : 150, Hh = hook ? 250 : 230;
  const root = G(svg), zoom = G(root);
  // gancho: corte duro a 2,6 s a un primer plano de la cucharada, recortado entre el título y la píldora
  const cpid = 'cl' + (++uid), cp = mk('clipPath', { id: cpid }, svg.querySelector('defs'));
  mk('rect', { x: 60, y: 640, width: 960, height: 840, rx: 48 }, cp);
  const frame = mk('rect', { x: 60, y: 640, width: 960, height: 840, rx: 48, fill: 'none', stroke: 'rgba(255,246,236,.85)', 'stroke-width': 6 }, svg);
  const B = cuenco(zoom, cx, cy, RX, RY, Hh);
  const mon = monton(B.food, cx, cy + 14, RX - 55, RY - 18, hook ? 270 : 230, hook ? 1.12 : 1.05, 2.3);
  // vinagreta que cae desde la aceitera (izquierda)
  const pourG = G(zoom), ace = aceitera(G(pourG));
  const stream = mk('path', { fill: 'none', stroke: K.oil, 'stroke-width': 12, 'stroke-linecap': 'round', opacity: .9 }, pourG);
  const splash = [...Array(6)].map(() => mk('circle', { r: 6, fill: K.oil }, pourG));
  // cuchara con su cucharada
  const sp = cuchara(G(zoom), hook ? 1.15 : 1); llenaCuchara(sp.load, hook ? 1.15 : 1);
  const drops = [0, 1, 2].map(() => mk('ellipse', { rx: 7, ry: 11, fill: K.oil }, zoom));
  const falling = dado(G(zoom), 0, 0, 26, 'r', 20);
  const spk = [[150, cy - 330], [930, cy - 300], [960, cy + 40], [120, cy + 60]].map(([x, y]) => ({ g: mk('path', { d: estrella, fill: '#FFF3D9' }, G(root)), x, y }));
  return (lt, D, t) => {
    const close = hook && lt >= 2.6;
    vis(frame, close ? 1 : 0);
    if (close) { root.setAttribute('clip-path', `url(#${cpid})`); const zs = lerp(1.55, 1.68, p(lt, 2.6, 1.4)); zoom.setAttribute('transform', `translate(540,1080) scale(${f1(zs * 100) / 100}) translate(-720,-860)`); }
    else if (hook) { root.removeAttribute('clip-path'); zoomT(zoom, cx, cy, lerp(.95, 1.04, eInOut(p(lt, 0, 2.6)))); }
    else { appear(root, lt, false); zoomT(zoom, cx, cy, lerp(1, 1.03, p(lt, 0, D))); }
    mon.glint(t);
    // aceitera: solo en el gancho, ya vertiendo en el fotograma 0
    vis(pourG, hook ? 1 - p(lt, 2.4, .5) : 0);
    if (hook) {
      const ax = 200, ay = 800, ang = 50 + Math.sin(t * 2) * 3;
      ace.setAttribute('transform', `translate(${ax},${ay}) rotate(${f1(ang)}) scale(.62)`);
      const ra = 212 * .62, sx = ax + Math.sin(ang * Math.PI / 180) * ra, sy = ay - Math.cos(ang * Math.PI / 180) * ra, ex = 390, ey = cy - 150, w = 9 + 3 * Math.sin(t * 7);
      stream.setAttribute('d', `M${f1(sx)},${f1(sy)} C${f1(sx + 40)},${f1(sy - 10)} ${ex - 10},${f1((sy + ey) / 2)} ${ex},${ey}`); stream.setAttribute('stroke-width', f1(w));
      splash.forEach((c, i) => { const k = (t * 1.6 + i / 6) % 1; c.setAttribute('cx', f1(ex + Math.cos(i * 1.1) * k * 50)); c.setAttribute('cy', f1(ey - Math.sin(k * Math.PI) * 30)); c.setAttribute('opacity', f1((1 - k) * .9)); });
    }
    // cuchara: en el gancho sube con la cucharada hacia la cámara; en el cierre descansa en el borde
    let x, y, s, rot;
    if (hook) { const k = Math.sin(p(lt, 0, 2.6) * Math.PI / 2); x = lerp(700, 735, k); y = lerp(985, 760, k); s = lerp(1, 1.22, k); rot = lerp(4, -6, k); }
    else { x = 760; y = cy - 150 + Math.sin(t * 1.2) * 4; s = .95; rot = 0; }
    sp.g.setAttribute('transform', `translate(${f1(x)},${f1(y)}) rotate(${f1(rot)}) scale(${f1(s * 100) / 100})`);
    drops.forEach((d, i) => { const k = (t * 1.1 + i / 3) % 1; vis(d, hook ? (1 - k) : 0); d.setAttribute('cx', f1(x - 30 + i * 30)); d.setAttribute('cy', f1(y + 60 * s + k * 160)); });
    if (hook) { const k = p(lt, 1.2, .9); falling.setAttribute('transform', `translate(${f1(x - 85 * s)},${f1(y - 10 + eInOut(k) * 210)}) rotate(${f1(20 + k * 140)})`); vis(falling, k > 0 && k < 1 ? 1 : 0); }
    else vis(falling, 0);
    spk.forEach((q, i) => { const k = (Math.sin(t * 2.4 + i * 1.7) + 1) / 2; q.g.setAttribute('transform', `translate(${q.x},${q.y}) scale(${f1(.5 + k * .8)}) rotate(${f1(t * 40 + i * 30)})`); q.g.setAttribute('opacity', f1(.3 + k * .6)); });
  };
};

// EL ERROR: la vinagrera de vinagre no para y el líquido tapa el salpicón; aspa roja al final
ILL.ahogado = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const cx = 520, cy = 1150, RX = 360, RY = 130, Hh = 210;
  const B = cuenco(root, cx, cy, RX, RY, Hh);
  const mon = monton(B.food, cx, cy + 8, RX - 60, RY - 34, 70, .9, 1);
  const flood = mk('ellipse', { cx, fill: 'url(#gVin)' }, B.food);
  const floodHi = mk('ellipse', { cx: cx - 80, fill: '#fff', opacity: .35 }, B.food);
  const pourG = G(root), bot = aceitera(G(pourG), 'url(#gVin)');
  const stream = mk('path', { fill: 'none', stroke: K.vin, 'stroke-linecap': 'round', opacity: .95 }, pourG);
  const x = marca(G(root), 200, 860, false);
  return (lt, D, t) => {
    appear(root, lt, false); mon.glint(t);
    const k = eInOut(p(lt, D * .18, D * .5));
    const ang = lerp(-10, -115, eInOut(p(lt, D * .05, D * .18)));
    bot.setAttribute('transform', `translate(860,820) rotate(${f1(ang)}) scale(.7)`);
    const on = p(lt, D * .16, .2) * (1 - p(lt, D * .78, .2));
    const sx = 860 + Math.sin(ang * Math.PI / 180) * 212 * .7, sy = 820 - Math.cos(ang * Math.PI / 180) * 212 * .7;
    stream.setAttribute('d', `M${f1(sx)},${f1(sy)} L${f1(sx - 8)},${f1(cy - 40 - k * 60)}`); stream.setAttribute('stroke-width', f1(18 + 4 * Math.sin(t * 9))); vis(stream, on);
    const lvl = cy + 30 - k * 50, rx = (RX - 30) * lerp(.6, 1, k), ry = (RY - 22) * lerp(.6, 1, k);
    flood.setAttribute('cy', f1(lvl)); flood.setAttribute('rx', f1(rx)); flood.setAttribute('ry', f1(ry)); flood.setAttribute('opacity', f1(k * .8));
    floodHi.setAttribute('cy', f1(lvl - ry * .4)); floodHi.setAttribute('rx', f1(rx * .35)); floodHi.setAttribute('ry', f1(ry * .14)); vis(floodHi, k * .5);
    const km = eBack(p(lt, D * .72, .45)); vis(x, p(lt, D * .72, .2)); x.setAttribute('transform', `translate(200,860) scale(${f1(Math.max(.01, km))})`);
  };
};

// PULPO YA COCIDO: el paquete con la pata cocida cae sobre la báscula y la pantalla sube a 750 g
ILL.bascula = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const cx = 540, by = 1260;
  // báscula
  mk('ellipse', { cx, cy: by + 120, rx: 380, ry: 40, fill: 'rgba(0,0,0,.4)' }, root);
  mk('path', { d: `M${cx - 360},${by} L${cx + 360},${by} L${cx + 330},${by + 110} L${cx - 330},${by + 110}Z`, fill: '#E9EEF3' }, root);
  mk('path', { d: `M${cx - 360},${by} L${cx + 360},${by} L${cx + 350},${by + 30} L${cx - 350},${by + 30}Z`, fill: '#FFFFFF' }, root);
  mk('rect', { x: cx - 120, y: by + 44, width: 240, height: 56, rx: 12, fill: '#10202f' }, root);
  const disp = mk('text', { x: cx, y: by + 89, 'text-anchor': 'middle', 'font-family': 'Inter', 'font-weight': 800, 'font-size': 46, fill: '#8FF07A' }, root);
  mk('ellipse', { cx, cy: by - 6, rx: 330, ry: 36, fill: '#cfd6dd' }, root);
  // paquete al vacío con la pata cocida dentro
  const pk = G(root), pkIn = G(pk);
  mk('rect', { x: -250, y: -150, width: 500, height: 250, rx: 46, fill: 'rgba(230,240,250,.22)', stroke: 'rgba(255,255,255,.75)', 'stroke-width': 6 }, pk);
  punta(pkIn, -10, -30, 1.45, { rot: 8 });
  rodaja(pkIn, 160, 40, 34, { suck: true, rot: -10 });
  mk('path', { d: 'M-220,-120 C-150,-140 -60,-138 20,-130', stroke: '#fff', 'stroke-width': 10, 'stroke-linecap': 'round', fill: 'none', opacity: .6 }, pk);
  mk('rect', { x: 120, y: -132, width: 110, height: 44, rx: 10, fill: '#C8281C' }, pk);
  mk('path', { d: 'M138,-110 L212,-110', stroke: '#FFF6EC', 'stroke-width': 8, 'stroke-linecap': 'round' }, pk);
  return (lt, D, t) => {
    appear(root, lt, false);
    const k = eBack(p(lt, D * .12, D * .22)), y = lerp(780, by - 110, k);
    pk.setAttribute('transform', `translate(${cx},${f1(y)}) rotate(${f1(lerp(-8, 0, k))})`);
    const g = Math.round(750 * eOut(p(lt, D * .3, D * .4)) / 5) * 5;
    disp.textContent = `${g} g`;
  };
};

// TODO DEL MISMO TAMAÑO: el cuchillo corta la pata en rodajas finas y salen tres montones de dados iguales
ILL.tabla = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const cx = 540, cy = 1120;
  mk('ellipse', { cx, cy: cy + 210, rx: 460, ry: 40, fill: 'rgba(0,0,0,.4)' }, root);
  mk('rect', { x: cx - 460, y: cy - 190, width: 920, height: 390, rx: 40, fill: 'url(#gWood)' }, root);
  mk('rect', { x: cx - 460, y: cy + 170, width: 920, height: 40, rx: 20, fill: K.woodDk }, root);
  for (let i = 0; i < 6; i++) mk('path', { d: `M${cx - 420},${cy - 150 + i * 60} C${cx - 200},${cy - 160 + i * 60} ${cx + 200},${cy - 130 + i * 60} ${cx + 420},${cy - 150 + i * 60}`, stroke: 'rgba(120,70,30,.25)', 'stroke-width': 3, fill: 'none' }, root);
  // pata: cilindro que se va acortando; rodajas que aparecen a su derecha
  const leg = G(root);
  const legBody = mk('rect', { y: cy - 150, height: 80, rx: 40, fill: 'url(#gTent)' }, leg);
  const legSuck = [...Array(6)].map((_, i) => mk('ellipse', { cy: cy - 72, rx: 14, ry: 9, fill: K.suck, stroke: K.suckRim, 'stroke-width': 3 }, leg));
  const cut = mk('ellipse', { cy: cy - 110, rx: 22, ry: 40, fill: K.meat, stroke: K.skin, 'stroke-width': 8 }, leg);
  const slices = [...Array(5)].map((_, i) => rodaja(G(root), cx + 20 + i * 72, cy - 112, 28, { suck: i % 2 === 0, rot: -4 + i * 3 }));
  const knife = G(root);
  knife.innerHTML = `<path d="M0,0 L0,-150 C40,-150 70,-120 70,-70 L70,0Z" fill="url(#gSteel)" stroke="#6f767d" stroke-width="3"/><rect x="-8" y="-230" width="30" height="90" rx="10" fill="#2a2a2a" transform="rotate(0)"/>`;
  // tres montones de dados iguales
  const piles = ['r', 'g', 'w'].map((kd, j) => { const g = G(root); for (let i = 0; i < 9; i++) dado(g, cx - 290 + j * 290 + (i % 3) * 58 - 58, cy + 40 + Math.floor(i / 3) * 46 - (i % 3 === 1 ? 16 : 0), 44, kd, (i * 37) % 20 - 10); return g; });
  return (lt, D, t) => {
    appear(root, lt, false);
    const n = Math.min(5, Math.floor(p(lt, D * .1, D * .4) * 5.999));
    const left = cx - 400, right = cx - 20 - n * 0;
    legBody.setAttribute('x', left); legBody.setAttribute('width', f1(right - left - n * 26 + 40));
    const re = right - n * 26 + 20;
    cut.setAttribute('cx', f1(re));
    legSuck.forEach((e, i) => { const xx = left + 40 + i * 62; e.setAttribute('cx', xx); vis(e, xx < re - 20 ? 1 : 0); });
    slices.forEach((s, i) => { const k = eBack(p(lt, D * .1 + (i + 1) * D * .08 - D * .03, .35)); vis(s, i < n ? 1 : 0); s.setAttribute('transform', `translate(${f1(cx + 40 + i * 76)},${f1(cy - 112 - (1 - k) * 30)}) rotate(${-4 + i * 3})`); });
    const kp = p(lt, D * .1, D * .45), ph = (kp * 5.999) % 1, ky = kp < 1 ? Math.sin(ph * Math.PI) : 0;
    knife.setAttribute('transform', `translate(${f1(re - 6)},${f1(cy - 150 - 40 + ky * 70 - 20)})`); vis(knife, 1 - p(lt, D * .55, .3));
    piles.forEach((g, j) => { const k = eBack(p(lt, D * .52 + j * D * .07, .45)); vis(g, p(lt, D * .52 + j * D * .07, .15)); g.setAttribute('transform', `translate(0,${f1((1 - k) * 50)})`); });
  };
};

// EL PORQUÉ: dos cucharadas; trozos desiguales (la vinagreta resbala) frente a todo igual (cada bocado lleva de todo)
ILL.cucharas = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const L = cuchara(G(root), 1.6), R = cuchara(G(root), 1.6);
  // izquierda: un trozo grande de pulpo y un trozo grande de pimiento
  rodaja(L.load, -16, -30, 112, { suck: true, rot: -6 }); dado(L.load, 100, -72, 82, 'r', 14);
  llenaCuchara(R.load, 1.6);
  const dropsL = [0, 1, 2].map(() => mk('ellipse', { rx: 8, ry: 12, fill: K.oil }, root));
  const dropsR = [0, 1, 2].map(() => mk('ellipse', { rx: 8, ry: 12, fill: K.oil }, root));
  const glR = [...Array(6)].map((_, i) => mk('path', { d: estrella, fill: '#FFF3D9' }, root));
  const mL = marca(G(root), 260, 1360, false), mR = marca(G(root), 780, 1360, true);
  const pos = [[275, 1130], [800, 1130]];
  return (lt, D, t) => {
    appear(root, lt, false);
    L.g.setAttribute('transform', `translate(${pos[0][0]},${f1(pos[0][1] + Math.sin(t * 1.4) * 5)}) rotate(-4)`);
    R.g.setAttribute('transform', `translate(${pos[1][0]},${f1(pos[1][1] + Math.sin(t * 1.4 + 1) * 5)}) rotate(-4)`);
    const pour = p(lt, D * .2, D * .4);
    [dropsL, dropsR].forEach((ds, j) => ds.forEach((d, i) => { const k = (pour * 3 + i / 3) % 1; vis(d, pour > 0 && pour < 1 ? 1 - k : 0); d.setAttribute('cx', f1(pos[j][0] - 40 + i * 40)); d.setAttribute('cy', f1(760 + k * (pos[j][1] - 790))); }));
    glR.forEach((g, i) => { const kk = (Math.sin(t * 3 + i * 1.3) + 1) / 2, on = p(lt, D * .5, .4); g.setAttribute('transform', `translate(${pos[1][0] - 90 + (i % 3) * 80},${pos[1][1] - 70 + Math.floor(i / 3) * 60}) scale(${f1((.35 + kk * .5) * on + .01)})`); vis(g, on * (.4 + kk * .6)); });
    [mL, mR].forEach((m, j) => { const at = D * (.62 + j * .08), k = eBack(p(lt, at, .45)); vis(m, p(lt, at, .15)); m.setAttribute('transform', `translate(${j ? 800 : 275},1330) scale(${f1(Math.max(.01, k))})`); });
  };
};

// VINAGRETA 3 a 1: vaso medidor; el aceite sube 3 rayas, el vinagre 1 y el tenedor lo bate
ILL.vaso = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const cx = 540, top = 760, bot = 1330, w = 230;
  mk('ellipse', { cx, cy: bot + 20, rx: w + 40, ry: 30, fill: 'rgba(0,0,0,.4)' }, root);
  const oil = mk('rect', { x: cx - w + 8, width: 2 * w - 16, fill: 'url(#gOil)' }, root);
  const vin = mk('rect', { x: cx - w + 8, width: 2 * w - 16, fill: 'url(#gVin)' }, root);
  const mix = mk('rect', { x: cx - w + 8, width: 2 * w - 16, fill: '#E2B75A' }, root);
  const surf = mk('ellipse', { cx, rx: w - 8, ry: 22, fill: '#F3D274' }, root);
  mk('path', { d: `M${cx - w},${top} L${cx - w},${bot - 20} Q${cx - w},${bot} ${cx - w + 20},${bot} L${cx + w - 20},${bot} Q${cx + w},${bot} ${cx + w},${bot - 20} L${cx + w},${top}`, fill: 'url(#gGlass)', stroke: 'rgba(255,255,255,.75)', 'stroke-width': 7 }, root);
  mk('ellipse', { cx, cy: top, rx: w, ry: 24, fill: 'none', stroke: 'rgba(255,255,255,.75)', 'stroke-width': 6 }, root);
  const step = 120; // una "parte"
  for (let i = 1; i <= 4; i++) mk('path', { d: `M${cx + w - 70},${bot - 20 - i * step} L${cx + w - 10},${bot - 20 - i * step}`, stroke: '#fff', 'stroke-width': 6, opacity: .8 }, root);
  const n3 = mk('text', { x: cx - w - 70, y: bot - 20 - 1.5 * step + 30, 'text-anchor': 'middle', 'font-family': 'Inter', 'font-weight': 800, 'font-size': 110, fill: '#F3D274' }, root); n3.textContent = '3';
  const n1 = mk('text', { x: cx - w - 70, y: bot - 20 - 3.5 * step + 30, 'text-anchor': 'middle', 'font-family': 'Inter', 'font-weight': 800, 'font-size': 110, fill: K.vinLt }, root); n1.textContent = '1';
  const aceG = G(root), ace = aceitera(G(aceG)), vinG = G(root), vb = aceitera(G(vinG), 'url(#gVin)');
  const sA = mk('path', { stroke: K.oil, 'stroke-width': 14, 'stroke-linecap': 'round', fill: 'none' }, root);
  const sV = mk('path', { stroke: K.vin, 'stroke-width': 12, 'stroke-linecap': 'round', fill: 'none' }, root);
  const fork = G(root); fork.innerHTML = `<path d="M0,0 L0,-300" stroke="url(#gSteel)" stroke-width="18" stroke-linecap="round"/>${[-21, -7, 7, 21].map(dx => `<path d="M${dx},0 L${dx},70" stroke="#c9cfd5" stroke-width="8" stroke-linecap="round"/>`).join('')}`;
  return (lt, D, t) => {
    appear(root, lt, false);
    const kA = eInOut(p(lt, D * .1, D * .35)), kV = eInOut(p(lt, D * .5, D * .14)), kM = p(lt, D * .7, D * .2);
    const hA = 3 * step * kA, hV = step * kV, base = bot - 14;
    oil.setAttribute('y', f1(base - hA)); oil.setAttribute('height', f1(hA)); vis(oil, kA > 0 ? 1 : 0);
    vin.setAttribute('y', f1(base - hA - hV)); vin.setAttribute('height', f1(hV)); vis(vin, kV > 0 ? 1 - kM : 0);
    mix.setAttribute('y', f1(base - hA - hV)); mix.setAttribute('height', f1(hA + hV)); vis(mix, kM);
    surf.setAttribute('cy', f1(base - hA - hV)); surf.setAttribute('fill', kV > .02 ? hexMix('#D98A70', '#F0CB6A', kM) : '#F3D274'); vis(surf, kA > .02 ? 1 : 0);
    vis(n3, p(lt, D * .3, .3)); vis(n1, p(lt, D * .58, .3));
    // aceitera (izquierda) y vinagrera (derecha), siempre debajo de los chips
    const aOn = p(lt, D * .05, .3) * (1 - p(lt, D * .47, .3)), vOn = p(lt, D * .44, .3) * (1 - p(lt, D * .68, .3));
    ace.setAttribute('transform', `translate(300,820) rotate(${f1(lerp(0, 52, eInOut(p(lt, D * .05, .4))))}) scale(.55)`); vis(aceG, aOn);
    vb.setAttribute('transform', `translate(800,820) rotate(${f1(lerp(0, -52, eInOut(p(lt, D * .44, .4))))}) scale(.55)`); vis(vinG, vOn);
    const surfY = base - hA - hV;
    sA.setAttribute('d', `M${f1(300 + Math.sin(52 * Math.PI / 180) * 118)},${f1(820 - Math.cos(52 * Math.PI / 180) * 118)} Q${cx - 60},${f1(760)} ${cx - 60},${f1(surfY)}`); vis(sA, kA > 0 && kA < 1 ? aOn : 0);
    sV.setAttribute('d', `M${f1(800 - Math.sin(52 * Math.PI / 180) * 118)},${f1(820 - Math.cos(52 * Math.PI / 180) * 118)} Q${cx + 60},${f1(760)} ${cx + 60},${f1(surfY)}`); vis(sV, kV > 0 && kV < 1 ? vOn : 0);
    const fOn = p(lt, D * .68, .2);
    fork.setAttribute('transform', `translate(${f1(cx + Math.sin(t * 9) * 80 * fOn)},${f1(surfY + 120)}) rotate(${f1(Math.sin(t * 9) * 10)})`); vis(fork, fOn);
  };
};

// 30 MIN EN LA NEVERA: el cuenco tapado reposa en la balda; el reloj llega a 30 min y el salpicón brilla más
ILL.nevera = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const fx = 110, fy = 700, fw = 560, fh = 700;
  mk('rect', { x: fx - 18, y: fy - 18, width: fw + 36, height: fh + 36, rx: 40, fill: '#B9C7D6' }, root);
  mk('rect', { x: fx, y: fy, width: fw, height: fh, rx: 26, fill: 'url(#gFridge)' }, root);
  mk('ellipse', { cx: fx + fw / 2, cy: fy + 30, rx: 120, ry: 16, fill: '#FFFDE8', opacity: .9 }, root);
  [fy + 250, fy + 560].forEach(y => { mk('rect', { x: fx + 10, y, width: fw - 20, height: 14, rx: 7, fill: 'rgba(160,190,220,.9)' }, root); });
  // tarros del fondo
  mk('rect', { x: fx + 60, y: fy + 120, width: 90, height: 130, rx: 16, fill: '#E9A23B', opacity: .85 }, root);
  mk('rect', { x: fx + 400, y: fy + 100, width: 100, height: 150, rx: 18, fill: '#8BC34A', opacity: .8 }, root);
  const B = cuenco(root, fx + fw / 2, fy + 470, 220, 72, 110);
  const mon = monton(B.food, fx + fw / 2, fy + 474, 170, 50, 70, .55, .7);
  const film = mk('path', { d: `M${fx + fw / 2 - 236},${fy + 470} C${fx + fw / 2 - 200},${fy + 330} ${fx + fw / 2 + 200},${fy + 330} ${fx + fw / 2 + 236},${fy + 470}`, fill: 'rgba(220,235,255,.18)', stroke: 'rgba(255,255,255,.7)', 'stroke-width': 5 }, root);
  const frost = [...Array(14)].map(() => ({ e: mk('path', { d: estrella, fill: '#E6F3FF' }, root), x: fx + 40 + rnd() * (fw - 80), y: fy + 40 + rnd() * (fh - 80), ph: rnd() * 6 }));
  const R = reloj(root, 860, 980, 120);
  return (lt, D, t) => {
    appear(root, lt, false); mon.glint(t * (1 + p(lt, D * .3, D * .5)));
    const k = eInOut(p(lt, D * .15, D * .65)); R.set(k, `${Math.round(30 * k)} min`);
    frost.forEach(q => { const kk = (Math.sin(t * 2 + q.ph) + 1) / 2; q.e.setAttribute('transform', `translate(${f1(q.x)},${f1(q.y)}) scale(${f1(.25 + kk * .35)})`); q.e.setAttribute('opacity', f1(.25 + kk * .5)); });
    vis(film, 1);
  };
};
