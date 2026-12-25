// «No tires el pan de ayer» (idea I3 · prueba) — ilustraciones, escenas y fondo propios de esta carpeta.
// Se ejecuta dentro de engine.html (helpers: mk, div, p, lerp, eBack, eOut, eInOut, clamp, hexMix, md…).
// Coordenadas de página (1080×1920). El dibujo va entre el título (y≈600) y los subtítulos (y≈1415).

const f1 = n => (+n).toFixed(1), f3 = n => (+n).toFixed(3);
let _s = 7; const seed = n => { _s = n; }; const rr = () => { _s = (_s * 16807) % 2147483647; return (_s - 1) / 2147483646; };
const rj = (a, b) => a + (b - a) * rr();
const page = (box, defs = '') => {
  box.innerHTML = `<svg viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden"><defs>${defs}</defs></svg>`;
  return box.firstChild;
};
const G = (parent, attrs = {}) => mk('g', attrs, parent);
const P_ = (parent, d, fill, more = {}) => mk('path', { d, fill, ...more }, parent);
const El = (parent, cx, cy, rx, ry, fill, more = {}) => mk('ellipse', { cx: f1(cx), cy: f1(cy), rx: f1(rx), ry: f1(ry), fill, ...more }, parent);
const vis = (el, on) => el.setAttribute('opacity', on > 0 ? f3(Math.min(1, on)) : 0);
const at = (g, x, y, k = 1, rot = 0) => g.setAttribute('transform', `translate(${f1(x)},${f1(y)}) rotate(${f1(rot)}) scale(${f3(k)})`);
const zoomAt = (g, cx, cy, k, dx = 0, dy = 0) => g.setAttribute('transform', `translate(${f1(cx + dx)},${f1(cy + dy)}) scale(${k.toFixed(4)}) translate(${-cx},${-cy})`);
// curva cerrada suave por una lista de puntos
const smooth = (pts, close = true) => {
  const n = pts.length, q = i => close ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))];
  let d = `M${f1(pts[0][0])},${f1(pts[0][1])}`;
  for (let i = 0; i < (close ? n : n - 1); i++) {
    const a = q(i - 1), b = q(i), c = q(i + 1), e = q(i + 2);
    d += ` C${f1(b[0] + (c[0] - a[0]) / 6)},${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)},${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])},${f1(c[1])}`;
  }
  return d + (close ? 'Z' : '');
};
const blob = (rx, ry, n, j, cx = 0, cy = 0) => { const a0 = rr() * 6.28; return [...Array(n)].map((_, i) => { const a = a0 + i / n * 6.2832, k = 1 + (rr() - .5) * 2 * j; return [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]; }); };

const K = { cream: '#FFF6E3', red: '#D6402A', green: '#3E9A4A', yellow: '#FFC83D' };
const DEFS = `
<linearGradient id="gBarro" x1="0" x2="1"><stop offset="0" stop-color="#6E2C12"/><stop offset=".2" stop-color="#B9562A"/><stop offset=".42" stop-color="#D9763F"/><stop offset=".7" stop-color="#A94A22"/><stop offset="1" stop-color="#5A220D"/></linearGradient>
<linearGradient id="gBarroIn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5E260F"/><stop offset="1" stop-color="#A4502A"/></linearGradient>
<linearGradient id="gBarroRim" x1="0" x2="1"><stop offset="0" stop-color="#A54A22"/><stop offset=".35" stop-color="#F0A06A"/><stop offset=".7" stop-color="#C8642F"/><stop offset="1" stop-color="#8A3A18"/></linearGradient>
<radialGradient id="gHeap" cx=".4" cy=".25" r=".85"><stop offset="0" stop-color="#C9761F"/><stop offset=".6" stop-color="#A35512"/><stop offset="1" stop-color="#6A300A"/></radialGradient>
<radialGradient id="gChor" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#E4572B"/><stop offset=".65" stop-color="#C23A18"/><stop offset="1" stop-color="#8A1F0C"/></radialGradient>
<radialGradient id="gWhite" cx=".45" cy=".4" r=".65"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".7" stop-color="#FFFBF0"/><stop offset="1" stop-color="#F0E2C4"/></radialGradient>
<radialGradient id="gYolk" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#FFE07A"/><stop offset=".35" stop-color="#FFB92A"/><stop offset=".75" stop-color="#F48A0C"/><stop offset="1" stop-color="#CC5C06"/></radialGradient>
<linearGradient id="gBowl" x1="0" x2="1"><stop offset="0" stop-color="#B9AC94"/><stop offset=".25" stop-color="#F6EEDC"/><stop offset=".5" stop-color="#FFFDF6"/><stop offset=".8" stop-color="#D9CDB6"/><stop offset="1" stop-color="#998C75"/></linearGradient>
<linearGradient id="gBowlIn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B5A88F"/><stop offset="1" stop-color="#F6EEDC"/></linearGradient>
<radialGradient id="gSalm" cx=".42" cy=".35" r=".75"><stop offset="0" stop-color="#FF9A5C"/><stop offset=".55" stop-color="#F0713A"/><stop offset="1" stop-color="#D24E22"/></radialGradient>
<radialGradient id="gOil" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#F6E27A"/><stop offset=".6" stop-color="#C9B02C"/><stop offset="1" stop-color="#8E7A14"/></radialGradient>
<radialGradient id="gPlate" cx=".45" cy=".4" r=".6"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".7" stop-color="#F6F1E6"/><stop offset="1" stop-color="#D5CCBA"/></radialGradient>
<linearGradient id="gCaraTop" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#D9822B"/><stop offset=".45" stop-color="#B35414"/><stop offset="1" stop-color="#8A3A0A"/></linearGradient>
<linearGradient id="gCara" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A9500F"/><stop offset="1" stop-color="#D07A1E"/></linearGradient>
<linearGradient id="gCustF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E3A64B"/><stop offset=".25" stop-color="#F1C672"/><stop offset="1" stop-color="#D99A45"/></linearGradient>
<linearGradient id="gCustC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3C873"/><stop offset=".2" stop-color="#FCE3A4"/><stop offset="1" stop-color="#F0C67A"/></linearGradient>
<linearGradient id="gMetal" x1="0" x2="1"><stop offset="0" stop-color="#7d858c"/><stop offset=".35" stop-color="#F4F7F9"/><stop offset=".6" stop-color="#B9C1C9"/><stop offset="1" stop-color="#666e75"/></linearGradient>
<linearGradient id="gCrust" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D98F3E"/><stop offset=".5" stop-color="#B5682A"/><stop offset="1" stop-color="#6E3512"/></linearGradient>
<radialGradient id="gMiga" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#FFF3D2"/><stop offset=".75" stop-color="#F6DDA8"/><stop offset="1" stop-color="#E2B670"/></radialGradient>
<filter id="fSteam" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="15"/></filter>
<filter id="fSh" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="16"/></filter>
<filter id="fSoft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5"/></filter>`;

// ---------- piezas de comida ----------
// MIGA de pan frita: trozo irregular con cara tostada, cara iluminada y poros
const TOST = ['#D98A2B', '#E9A53F', '#CC7620', '#F2BC5C', '#B8651A', '#E39A35', '#F6CD7E', '#DE8F2E'];
function miga(parent, x, y, r, l) {
  const g = G(parent, { transform: `translate(${f1(x)},${f1(y)}) rotate(${f1(rj(-60, 60))})` });
  const n = 9 + Math.floor(rr() * 4), a0 = rr() * 6.28, el = rj(.62, .95), base = TOST[Math.floor(rr() * TOST.length)];
  const pts = [...Array(n)].map((_, i) => { const a = a0 + i / n * 6.2832, k = i % 2 ? rj(.72, .95) : rj(.95, 1.25); return [Math.cos(a) * r * k, Math.sin(a) * r * el * k]; });
  const lum = clamp(l), c = lum > .5 ? hexMix(base, '#FFDD8A', (lum - .5) * .7) : hexMix(base, '#6A2E08', (.5 - lum) * 1.15), dk = hexMix(c, '#7A3408', .5);
  const poly = (k, dx, dy) => smooth(pts.map(q => [q[0] * k + dx, q[1] * k + dy]));
  P_(g, poly(1.1, 1, r * .3), 'rgba(70,26,4,.5)');
  P_(g, poly(1, 0, r * .06), dk);
  P_(g, poly(.86, -r * .07, -r * .1), c);
  // miga clara a la vista y bordes churruscados
  if (rr() > .35) P_(g, smooth(blob(r * .48, r * .34, 7, .32, -r * .2, -r * .22)), hexMix(c, '#FFEDB8', .62));
  else P_(g, smooth(blob(r * .42, r * .26, 6, .35, r * .2, r * .12)), hexMix(c, '#8A3E0A', .5), { opacity: .75 });
  for (let i = 0; i < 4; i++) El(g, rj(-.6, .6) * r, rj(-.45, .4) * r, r * rj(.05, .11), r * rj(.04, .08), i % 2 ? 'rgba(120,56,10,.6)' : 'rgba(255,240,190,.8)');
  return g;
}
// RODAJA de chorizo frita: canto, cara con tropezones de grasa y brillo. tilt = achatamiento de la cara
function chorizo(parent, x, y, r, tilt, rot, th = 16) {
  const g = G(parent, { transform: `translate(${f1(x)},${f1(y)}) rotate(${rot})` });
  El(g, 4, th + 8, r * 1.04, r * tilt * 1.04, 'rgba(45,12,2,.5)');
  P_(g, `M${-r},0 L${-r},${th} A${r},${f1(r * tilt)} 0 0 0 ${r},${th} L${r},0Z`, '#7A1A0A');
  P_(g, `M${-r * .9},${f1(th * .4 + r * tilt * .42)} A${r},${f1(r * tilt)} 0 0 0 ${r * .2},${f1(th * .5 + r * tilt * .98)}`, 'none', { stroke: 'rgba(255,150,90,.55)', 'stroke-width': 4, 'stroke-linecap': 'round' });
  El(g, 0, 0, r, r * tilt, 'url(#gChor)', { stroke: '#7E1D0B', 'stroke-width': 3.5 });
  for (let i = 0; i < 15; i++) {
    const a = rr() * 6.28, q = Math.sqrt(rr()) * .8, px = Math.cos(a) * q * r, py = Math.sin(a) * q * r * tilt, s = rj(.05, .13) * r;
    P_(g, smooth(blob(s * 1.25, s * tilt * 1.2, 5, .35, px, py)), i % 3 ? '#F6B58A' : '#FFDDBB', { opacity: .9 });
  }
  for (let i = 0; i < 7; i++) { const a = rr() * 6.28, q = Math.sqrt(rr()) * .82; El(g, Math.cos(a) * q * r, Math.sin(a) * q * r * tilt, r * .07, r * .05 * tilt, 'rgba(95,14,4,.6)'); }
  P_(g, `M${f1(-r * .72)},${f1(-r * tilt * .3)} A${f1(r * .8)},${f1(r * tilt * .8)} 0 0 1 ${f1(-r * .05)},${f1(-r * tilt * .8)}`, 'none', { stroke: 'rgba(255,232,205,.8)', 'stroke-width': f1(r * .1), 'stroke-linecap': 'round' });
  El(g, r * .32, r * tilt * .3, r * .15, r * .06, 'rgba(255,225,190,.6)');
  return g;
}
// HUEVO FRITO con puntilla dorada y yema que se abre. P.run(k): 0 entera, 1 chorreando
function huevo(parent, x, y, s = 1) {
  const g = G(parent, { transform: `translate(${x},${y}) scale(${s})` }), P = { g }, sq = .56;
  const N = 22, rad = [...Array(N)].map((_, i) => 1 + .11 * Math.sin(i * 1.9) + (rr() - .5) * .16);
  const ring = (k, dy, j = 0) => rad.map((q, i) => { const a = i / N * 6.2832, e = q * k * (1 + (rr() - .5) * j); return [Math.cos(a) * 190 * e, Math.sin(a) * 190 * e * sq + dy]; });
  P_(g, smooth(ring(1.05, 24)), 'rgba(45,18,3,.5)', { filter: 'url(#fSoft)' });
  P_(g, smooth(ring(1.045, 9, .07)), '#8E4C14');
  P_(g, smooth(ring(1.02, 4, .05)), '#D08B35');
  P_(g, smooth(ring(.985, 1, .03)), '#F0CB86');
  P_(g, smooth(ring(.95, -5)), 'url(#gWhite)');
  for (let i = 0; i < 40; i++) { const j = Math.floor(rr() * N), a = j / N * 6.2832, k = rad[j] * rj(.78, .9), q = rj(3, 8); El(g, Math.cos(a) * 186 * k, Math.sin(a) * 186 * k * sq - 4, q, q * .65, i % 3 ? 'rgba(255,255,255,.9)' : 'rgba(214,150,70,.55)', { stroke: 'rgba(190,130,60,.45)', 'stroke-width': 1.5 }); }
  P_(g, smooth(blob(116, 66, 10, .07, -4, -14)), 'rgba(196,176,136,.38)');
  P_(g, smooth(blob(110, 61, 10, .07, -6, -19)), '#FFFFFF');
  P_(g, 'M-150,-22 C-140,-62 -96,-86 -58,-90', 'none', { stroke: '#fff', 'stroke-width': 9, 'stroke-linecap': 'round', opacity: .95 });
  // yema: cúpula
  El(g, 4, 2, 78, 44, 'rgba(170,110,20,.4)', { filter: 'url(#fSoft)' });
  P.run = G(g);
  P.dome = G(g);
  P_(P.dome, 'M-74,-14 C-76,-66 -38,-92 0,-92 C38,-92 76,-66 74,-14 C70,22 34,32 0,32 C-34,32 -70,22 -74,-14Z', 'url(#gYolk)');
  P_(P.dome, 'M-62,-4 C-46,22 40,26 64,-6 C52,34 -44,34 -62,-4Z', 'rgba(190,80,4,.32)');
  P_(P.dome, 'M-46,-44 C-40,-68 -18,-78 2,-78 C-4,-66 -24,-60 -34,-40 C-38,-34 -48,-36 -46,-44Z', 'rgba(255,255,255,.92)');
  El(P.dome, 32, -60, 9, 6, 'rgba(255,255,255,.75)');
  const D = 'M22,14 C40,34 26,58 44,84 C58,106 50,128 62,158';
  const L = 170, ly = [['#C86206', 54, .9], ['#F79312', 46, 1], ['#FFB62E', 26, 1]].map(([c, w, o]) => P_(P.run, D, 'none', { stroke: c, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-dasharray': `${L} 400`, opacity: o }));
  const hl = P_(P.run, 'M14,22 C30,38 16,60 34,88 C46,108 40,126 50,150', 'none', { stroke: 'rgba(255,248,214,.9)', 'stroke-width': 7, 'stroke-linecap': 'round' });
  P.slit = P_(P.dome, 'M4,-34 C18,-22 28,-4 26,18 C14,14 0,-8 4,-34Z', '#FFA91E', { stroke: '#D8700A', 'stroke-width': 3 });
  P.setRun = k => { const n = Math.max(.1, k * L); ly.forEach(e => e.setAttribute('stroke-dasharray', `${f1(n)} 400`)); hl.setAttribute('stroke-dasharray', `${f1(Math.max(0, n - 26))} 400`); vis(P.run, k > .01 ? 1 : 0); vis(P.slit, k > .01 ? 1 : 0); };
  P.setRun(1);
  return P;
}
function ajo(parent, x, y, s, rot) {
  const g = G(parent, { transform: `translate(${x},${y}) rotate(${rot}) scale(${s})` });
  P_(g, 'M-36,14 C-34,-14 -6,-26 20,-22 C36,-20 44,-8 38,4 C28,24 -34,34 -36,14Z', 'rgba(50,20,4,.5)', { transform: 'translate(3,9)' });
  P_(g, 'M-36,10 C-34,-16 -6,-28 20,-24 C36,-22 44,-10 38,2 C28,22 -34,30 -36,10Z', '#EBC47A', { stroke: '#A8692A', 'stroke-width': 3 });
  P_(g, 'M-26,4 C-18,-12 0,-19 20,-17', 'none', { stroke: '#FFF3CF', 'stroke-width': 7, 'stroke-linecap': 'round' });
  P_(g, 'M-24,16 C-4,20 18,14 32,2', 'none', { stroke: '#C98436', 'stroke-width': 5, 'stroke-linecap': 'round' });
  return g;
}
function perejil(parent, x, y, s = 1, rot = 0) {
  const g = G(parent, { transform: `translate(${f1(x)},${f1(y)}) rotate(${rot}) scale(${s})` });
  P_(g, 'M0,6 C-2,-8 2,-20 0,-34', 'none', { stroke: '#2E6B1E', 'stroke-width': 5, 'stroke-linecap': 'round' });
  [[0, -34, 0], [-6, -20, -62], [6, -20, 62]].forEach(([dx, dy, r]) => {
    const h = G(g, { transform: `translate(${dx},${dy}) rotate(${r})` });
    P_(h, 'M0,4 C-14,2 -22,-8 -16,-18 C-20,-28 -10,-34 -5,-30 C-4,-42 6,-42 6,-30 C12,-34 21,-27 16,-18 C22,-8 13,2 0,4Z', '#4FA336', { stroke: '#2A661A', 'stroke-width': 2.5, 'stroke-linejoin': 'round' });
    P_(h, 'M0,0 L0,-26 M0,-10 L-9,-18 M0,-10 L9,-18', 'none', { stroke: '#A6DC7E', 'stroke-width': 2.5, 'stroke-linecap': 'round' });
  });
  return g;
}
// picadito de perejil
const picado = (parent, n, fn) => { for (let i = 0; i < n; i++) { const [x, y] = fn(); P_(parent, smooth(blob(rj(5, 9), rj(3, 6), 5, .4, x, y)), rr() > .4 ? '#4FA336' : '#2F7A22'); } };
function vapor(parent, pts, sc = 1) {
  const g = G(parent, { filter: 'url(#fSteam)' });
  const ws = pts.map(([x, y], i) => ({ e: P_(g, `M0,0 C${-34 * sc},${-60 * sc} ${34 * sc},${-120 * sc} 0,${-180 * sc} C${-30 * sc},${-230 * sc} ${20 * sc},${-260 * sc} 0,${-300 * sc}`, 'none', { stroke: '#fff', 'stroke-width': f1(40 * sc), 'stroke-linecap': 'round' }), x, y, ph: i * 1.37 }));
  return { g, set(t, on = 1) { ws.forEach(w => { const k = ((t * .5 + w.ph * .31) % 1); w.e.setAttribute('transform', `translate(${f1(w.x + Math.sin(t * 1.4 + w.ph) * 14)},${f1(w.y - k * 80 * sc)}) scale(${f3(.8 + .4 * k)},1)`); w.e.setAttribute('opacity', f3(on * .34 * Math.sin(Math.PI * k))); }); } };
}
function tenedor(parent, s = 1) { // punta en (0,0), mango hacia arriba
  const g = G(parent, { transform: `scale(${s})` });
  P_(g, 'M-30,-86 C-30,-60 -28,-30 -25,0 L-19,0 C-18,-30 -17,-55 -15,-78 L-9,-78 L-6,0 L0,0 L4,-78 L9,-78 C11,-55 13,-30 15,0 L21,0 C25,-30 28,-60 28,-86 C28,-128 12,-138 8,-160 L15,-400 C15,-424 -17,-424 -17,-400 L-10,-160 C-14,-138 -30,-128 -30,-86Z', 'url(#gMetal)', { stroke: '#4c545b', 'stroke-width': 3, 'stroke-linejoin': 'round' });
  P_(g, 'M-4,-180 L-5,-390', 'none', { stroke: '#fff', 'stroke-width': 5, 'stroke-linecap': 'round', opacity: .8 });
  return g;
}

// ---------- PLATO 1 · MIGAS en cazuela de barro, con chorizo, ajo y huevo frito con la yema abierta ----------
function monton(parent, cx, cy, R, sq, H, n, o = {}) {
  const g = G(parent), hh = r => H * Math.pow(Math.max(0, 1 - r * r), o.k || .75), items = [];
  if (o.base !== false) {
    const top = [], bot = [];
    for (let i = 0; i <= 50; i++) { const u = -1 + 2 * i / 50, vm = Math.sqrt(1 - u * u); let y = 1e9; for (let j = 0; j <= 20; j++) { const v = -vm + 2 * vm * j / 20; y = Math.min(y, v * R * sq - hh(Math.hypot(u, v))); } top.push(`${f1(cx + u * R)},${f1(cy + y)}`); bot.unshift(`${f1(cx + u * R)},${f1(cy + vm * R * sq)}`); }
    P_(g, 'M' + top.join(' L') + ' L' + bot.join(' L') + 'Z', 'url(#gHeap)');
  }
  for (let i = 0; i < n; i++) {
    const a = rr() * 6.2832, r = Math.sqrt(rr()), u = Math.cos(a) * r, v = Math.sin(a) * r;
    items.push({ v, f: () => miga(g, cx + u * R, cy + v * R * sq - hh(r), (o.r || 19) * (rr() < .3 ? rj(.38, .62) : rj(.7, 1.25)) * (.9 + .16 * v), .56 - u * .2 - v * .16 + (rr() - .5) * .3 + (1 - r) * .1) });
  }
  (o.extra || []).forEach(e => { const r = Math.hypot(e.u, e.v); items.push({ v: e.v + (e.dv || .1), f: () => e.f(g, cx + e.u * R, cy + e.v * R * sq - hh(Math.min(1, r)) - (e.up || 0)) }); });
  items.sort((a, b) => a.v - b.v).forEach(q => q.f());
  return g;
}
function platoMigas(parent, cx, cy, s = 1, o = {}) {
  const g = G(parent, { transform: `translate(${cx},${cy}) scale(${s})` }), P = { g }, RX = 425, RY = 170, Hb = 135;
  seed(o.seed || 21);
  El(g, 8, Hb + 84, RX * .98, RY * .72, 'rgba(0,0,0,.55)', { filter: 'url(#fSh)' });
  // asas
  [-1, 1].forEach(d => { P_(g, `M${d * (RX - 8)},14 C${d * (RX + 58)},4 ${d * (RX + 62)},64 ${d * (RX - 14)},70Z`, 'url(#gBarro)', { stroke: '#4d1c0a', 'stroke-width': 3 }); P_(g, `M${d * (RX + 4)},20 C${d * (RX + 36)},16 ${d * (RX + 40)},34 ${d * (RX + 30)},46`, 'none', { stroke: 'rgba(255,190,140,.6)', 'stroke-width': 6, 'stroke-linecap': 'round' }); });
  P_(g, `M${-RX},0 C${-RX + 4},${Hb * .7} ${-RX + 60},${Hb + 40} ${-RX * .62},${Hb + 78} A${RX * .9},${RY * .66} 0 0 0 ${RX * .62},${Hb + 78} C${RX - 60},${Hb + 40} ${RX - 4},${Hb * .7} ${RX},0Z`, 'url(#gBarro)', { stroke: '#4d1c0a', 'stroke-width': 3 });
  // zócalo sin vidriar y brillos del vidriado
  P_(g, `M${-RX + 32},${Hb * .66} C${-RX + 120},${Hb + RY * .72} ${RX - 120},${Hb + RY * .72} ${RX - 32},${Hb * .66} C${RX - 60},${Hb + 40} ${RX * .8},${Hb + 58} ${RX * .62},${Hb + 78} A${RX * .9},${RY * .66} 0 0 1 ${-RX * .62},${Hb + 78} C${-RX * .8},${Hb + 58} ${-RX + 60},${Hb + 40} ${-RX + 32},${Hb * .66}Z`, 'rgba(60,20,6,.28)');
  P_(g, `M${-RX + 46},${70} C${-RX + 70},${120} ${-RX + 130},${152} ${-RX + 190},${170}`, 'none', { stroke: 'rgba(255,214,176,.75)', 'stroke-width': 13, 'stroke-linecap': 'round' });
  P_(g, `M${-RX + 215},${177} L${-RX + 240},${182}`, 'none', { stroke: 'rgba(255,214,176,.6)', 'stroke-width': 12, 'stroke-linecap': 'round' });
  El(g, 0, 0, RX, RY, 'url(#gBarroIn)');
  El(g, 0, 0, RX - 9, RY - 7, 'none', { stroke: 'url(#gBarroRim)', 'stroke-width': 19 });
  const ch = (u, v, r, t, rot, up = 6, dv = .12) => ({ u, v, up, dv, f: (q, x, y) => chorizo(q, x, y, r, t, rot) });
  P.heap = monton(g, 0, 10, RX - 26, (RY - 18) / (RX - 26), 118, o.n || 1050, { r: 18.5, extra: [
    ch(-.68, -.1, 58, .62, -24, 14), ch(-.36, -.62, 52, .6, 12, 10), ch(.66, -.34, 58, .6, 22, 14), ch(-.55, .56, 60, .66, -10, 10), ch(.78, .22, 56, .64, 26, 12), ch(.42, .72, 56, .68, 8, 12), ch(.2, -.86, 48, .55, 0, 8),
    { u: -.86, v: .22, up: 6, f: (q, x, y) => ajo(q, x, y, .95, -28) }, { u: .1, v: .86, up: 10, f: (q, x, y) => ajo(q, x, y, .95, 12) }, { u: .5, v: -.7, up: 6, f: (q, x, y) => ajo(q, x, y, .85, 24) }
  ] });
  // borde delantero por encima
  P_(g, `M${-RX + 9},4 A${RX - 9},${RY - 7} 0 0 0 ${RX - 9},4`, 'none', { stroke: 'url(#gBarroRim)', 'stroke-width': 19 });
  P_(g, `M${-RX * .8},${RY * .58} A${RX - 9},${RY - 7} 0 0 0 ${-RX * .2},${RY * .94}`, 'none', { stroke: 'rgba(255,236,214,.85)', 'stroke-width': 6, 'stroke-linecap': 'round' });
  // unas migas que rebosan
  seed(77); [[-250, 142, 15], [-215, 156, 12], [196, 158, 15], [236, 146, 12], [330, 112, 13]].forEach(([x, y, r]) => miga(g, x, y, r, .62));
  P.eggG = G(g); P.egg = huevo(P.eggG, 10, -98, o.eggS || 1.12);
  P.top = G(g);
  picado(P.top, 26, () => { const a = rr() * 6.28, q = rj(.55, .95); return [Math.cos(a) * 370 * q, Math.sin(a) * 140 * q - 96 * (1 - q * q) - 8]; });
  picado(P.top, 9, () => [rj(-130, 150), rj(-150, -60) + 0]);
  perejil(P.top, -196, -112, 1.15, -28); perejil(P.top, -166, -108, .95, 14);
  P.steam = vapor(g, [[-190, -130], [20, -190], [220, -130], [-70, -170]], .78);
  return P;
}

// ---------- PLATO 2 · SALMOREJO en cuenco claro, con huevo duro, jamón y aceite ----------
function jamonTaco(parent, x, y, s, rot) { // taquito fino de jamón serrano: rojo asalmonado, veta fina
  const g = G(parent, { transform: `translate(${f1(x)},${f1(y)}) rotate(${f1(rot)}) scale(${f3(s)})` }), c = ['#C4403C', '#B5332F', '#CE5548'][Math.floor(rr() * 3)];
  P_(g, 'M-20,3 L-5,-9 L22,-3 L9,10Z', 'rgba(80,20,5,.4)', { transform: 'translate(2,8)' });
  P_(g, 'M-20,0 C-12,2 0,6 9,8 L9,16 C0,14 -12,10 -20,7Z', '#8A1F1E', { stroke: '#8A1F1E', 'stroke-width': 3, 'stroke-linejoin': 'round' }); P_(g, 'M9,8 L22,-4 L22,3 L9,16Z', '#6E1516', { stroke: '#6E1516', 'stroke-width': 3, 'stroke-linejoin': 'round' });
  P_(g, 'M-20,0 L-6,-11 L22,-4 L9,8Z', c, { stroke: c, 'stroke-width': 4, 'stroke-linejoin': 'round' });
  if (rr() > .45) P_(g, 'M-12,1 C-4,-4 4,-3 13,-4', 'none', { stroke: '#F2BFAE', 'stroke-width': 2.2, 'stroke-linecap': 'round' });
  P_(g, 'M-10,-5 L0,-7', 'none', { stroke: 'rgba(255,205,190,.75)', 'stroke-width': 2.2, 'stroke-linecap': 'round' });
}
function huevoTrozo(parent, x, y, s, yolk) { // clara o yema picada, de cantos irregulares
  parent = G(parent);
  const n = 5 + Math.floor(rr() * 2), a0 = rr() * 6.28, pts = [...Array(n)].map((_, i) => { const a = a0 + i / n * 6.2832, k = rj(.75, 1.2); return [x + Math.cos(a) * 15 * s * k, y + Math.sin(a) * 10.5 * s * k]; });
  const d = dy => 'M' + pts.map(q => f1(q[0]) + ',' + f1(q[1] + dy)).join(' L') + 'Z', w = { 'stroke-width': 4, 'stroke-linejoin': 'round' };
  P_(parent, d(9), 'rgba(110,40,10,.35)'); const sd = yolk ? '#D48A1A' : '#D9CCB2', tp = yolk ? '#FFC23A' : '#FFFCF3';
  P_(parent, d(5), sd, { stroke: sd, ...w }); P_(parent, d(0), tp, { stroke: tp, ...w });
  if (yolk) for (let i = 0; i < 3; i++) El(parent, x + rj(-7, 7) * s, y + rj(-4, 4) * s, 1.8, 1.4, 'rgba(200,120,10,.7)');
}
function platoSalmorejo(parent, cx, cy, s = 1, o = {}) {
  const g = G(parent, { transform: `translate(${cx},${cy}) scale(${s})` }), P = { g }, RX = 410, RY = 172;
  seed(o.seed || 133);
  El(g, 6, 318, RX * .74, 74, 'rgba(0,0,0,.55)', { filter: 'url(#fSh)' });
  P_(g, `M-150,284 L-138,318 A150,40 0 0 0 138,318 L150,284Z`, 'url(#gBowl)', { stroke: '#8a7d66', 'stroke-width': 2 });
  P_(g, `M${-RX},0 C${-RX + 12},150 -260,306 0,306 C260,306 ${RX - 12},150 ${RX},0Z`, 'url(#gBowl)', { stroke: '#8a7d66', 'stroke-width': 3 });
  // cenefa pintada a mano
  P_(g, `M${-RX + 12},46 C-290,246 290,246 ${RX - 12},46`, 'none', { stroke: '#2B6E8F', 'stroke-width': 9 });
  P_(g, `M${-RX + 46},122 C-250,322 250,322 ${RX - 46},122`, 'none', { stroke: '#2B6E8F', 'stroke-width': 6 });
  for (let i = 1; i < 12; i++) { const k = i / 12, x = lerp(-RX + 34, RX - 34, k), y = 96 + Math.sin(Math.PI * k) * 138; P_(g, 'M0,-15 C7,-7 7,7 0,15 C-7,7 -7,-7 0,-15Z', i % 2 ? '#E9A62C' : '#2B6E8F', { transform: `translate(${f1(x)},${f1(y)}) rotate(${f1((k - .5) * -50)})` }); }
  P_(g, `M${-RX + 60},40 C${-RX + 74},120 -270,176 -210,204`, 'none', { stroke: 'rgba(255,255,255,.85)', 'stroke-width': 15, 'stroke-linecap': 'round' });
  El(g, 0, 0, RX, RY, 'url(#gBowlIn)', { stroke: '#FFFDF6', 'stroke-width': 13 });
  mk('clipPath', { id: 'cSal' + (o.id || '') }, g).innerHTML = `<ellipse cx="0" cy="12" rx="${RX - 26}" ry="${RY - 22}"/>`;
  const c = G(g, { 'clip-path': `url(#cSal${o.id || ''})` }); P.surf = c;
  El(c, 0, 12, RX - 26, RY - 22, 'url(#gSalm)');
  El(c, 0, -2, RX - 26, RY - 22, 'none', { stroke: 'rgba(130,40,10,.35)', 'stroke-width': 20, transform: 'translate(0,-8)' });
  // ondas cremosas que deja la cuchara
  [[.86, 0], [.68, .5], [.5, 1.1]].forEach(([k, a]) => {
    const pts = [...Array(26)].map((_, i) => { const q = a + i / 25 * 5.1, r = k * (1 - i * .006); return [Math.cos(q) * (RX - 40) * r, 12 + Math.sin(q) * (RY - 34) * r]; });
    P_(c, smooth(pts.map(q => [q[0], q[1] + 9]), false), 'none', { stroke: 'rgba(176,56,18,.5)', 'stroke-width': 15, 'stroke-linecap': 'round' });
    P_(c, smooth(pts, false), 'none', { stroke: 'rgba(255,176,124,.95)', 'stroke-width': 11, 'stroke-linecap': 'round' });
    P_(c, smooth(pts.slice(9, 17).map(q => [q[0], q[1] - 3]), false), 'none', { stroke: 'rgba(255,238,220,.9)', 'stroke-width': 4.5, 'stroke-linecap': 'round' });
  });
  // aceite de oliva: hilo y gotas
  P.oil = G(c);
  const oil = (x, y, r) => { El(P.oil, x + 2, y + 4, r, r * .5, 'rgba(130,50,10,.35)'); El(P.oil, x, y, r, r * .5, 'url(#gOil)', { stroke: '#94801c', 'stroke-width': 1.5 }); El(P.oil, x - r * .3, y - r * .18, r * .32, r * .11, 'rgba(255,255,255,.95)'); };
  // aceite: gotas de distinto tamaño siguiendo el surco
  for (let i = 0; i < 30; i++) { const a = lerp(.35, 2.75, i / 29) + rj(-.03, .03), k = .84 + rj(-.05, .05); oil(Math.cos(a) * (RX - 40) * k, 12 + Math.sin(a) * (RY - 34) * k, i % 4 === 1 ? rj(15, 21) : rj(5, 11)); }
  [[-300, -52, 13], [-262, -78, 8], [326, -10, 15], [270, -58, 12], [214, -92, 15], [-196, -100, 13], [342, -32, 8], [-318, 34, 9]].forEach(q => oil(...q));
  // guarnición: montón de huevo duro picado y jamón en el centro
  P.gar = G(g); const it = [];
  El(P.gar, 0, 26, 214, 80, 'rgba(150,46,14,.55)', { filter: 'url(#fSoft)' }); El(P.gar, 0, 6, 188, 70, '#E8B08A'); P_(P.gar, 'M-186,6 C-150,-70 -70,-86 0,-86 C70,-86 150,-70 186,6Z', '#E3A57C');
  for (let i = 0; i < 420; i++) { const a = rr() * 6.28, r = Math.pow(rr(), .55), x = Math.cos(a) * r * 200, y = Math.sin(a) * r * 72, h = 92 * Math.pow(1 - r * r, .8); it.push({ v: y, x, y: 10 + y - h, k: rr() }); }
  P.base = G(P.gar); while (P.gar.firstChild !== P.base) P.base.appendChild(P.gar.firstChild);
  P.items = it.sort((a, b) => a.v - b.v).map(q => { const w = G(P.gar), jam = q.k < .36; if (jam) jamonTaco(w, q.x, q.y, rj(.75, 1.05), rj(-50, 50)); else huevoTrozo(w, q.x, q.y, rj(.7, 1.1), q.k > .72); return { g: w, jam, ph: rr() }; });
  P.top = G(P.gar); perejil(P.top, 8, -84, 1.1, 10); perejil(P.top, -26, -74, .85, -30);
  P_(g, `M${-RX},0 A${RX},${RY} 0 0 0 ${RX},0`, 'none', { stroke: '#FFFDF6', 'stroke-width': 13 });
  P_(g, `M${-RX - 5},4 A${RX + 5},${RY + 5} 0 0 0 ${RX + 5},4`, 'none', { stroke: 'rgba(120,105,80,.55)', 'stroke-width': 3 });
  return P;
}

// ---------- PLATO 3 · PUDIN DE PAN con caramelo, cortado ----------
const AX = (() => { const a = .72, c = Math.cos(a), s = Math.sin(a), q = .5; return (x, y, z) => [x * c - y * s, (x * s + y * c) * q - z * .93]; })();
const poly3 = pts => 'M' + pts.map(q => { const [x, y] = AX(...q); return f1(x) + ',' + f1(y); }).join(' L') + 'Z';
// bloque: x0..x1 (largo), y0..y1 (fondo), alto h; la cara x1 es la del corte (interior)
function bloque(parent, x0, x1, y0, y1, h, id, drip = true) {
  const g = G(parent), R = { 'stroke-linejoin': 'round', 'stroke-width': 24 };
  const F = [[x0, y1, 0], [x1, y1, 0], [x1, y1, h], [x0, y1, h]], C = [[x1, y1, 0], [x1, y0, 0], [x1, y0, h], [x1, y1, h]], T = [[x0, y0, h], [x1, y0, h], [x1, y1, h], [x0, y1, h]];
  P_(g, poly3(F), 'url(#gCustF)', { stroke: 'url(#gCustF)', ...R });
  P_(g, poly3(C), 'url(#gCustC)', { stroke: 'url(#gCustC)', ...R });
  // cara de fuera: dorada, con poros
  const on = (f, u, v) => { const a = f[0], b = f[1], e = f[3]; return AX(a[0] + (b[0] - a[0]) * u + (e[0] - a[0]) * v, a[1] + (b[1] - a[1]) * u + (e[1] - a[1]) * v, h * v); };
  const Lf = Math.abs(x1 - x0), Lc = Math.abs(y1 - y0);
  for (let i = 0; i < Lf * .16; i++) { const [x, y] = on(F, rr(), rj(.03, .8)); El(g, x, y, rj(2, 6), rj(1.5, 3.5), rr() > .4 ? 'rgba(150,84,22,.4)' : 'rgba(255,232,170,.6)'); }
  // corte: trocitos de pan empapado y agujeritos de flan
  for (let i = 0; i < Lc * h / 620; i++) { const [x, y] = on(C, rj(.05, .95), rj(.04, .84)); P_(g, smooth(blob(rj(8, 19), rj(6, 13), 7, .28, x, y)), rr() > .45 ? 'rgba(226,166,84,.5)' : 'rgba(255,244,206,.85)'); }
  for (let i = 0; i < Lc * h / 900; i++) { const [x, y] = on(C, rj(.06, .94), rj(.05, .84)), r = rj(2.5, 6); El(g, x, y, r, r * .8, 'rgba(166,100,34,.62)'); El(g, x + 1, y + r * .55, r * .8, r * .3, 'rgba(255,248,220,.8)'); }
  P_(g, poly3([[x1, y1, 0], [x1, y0, 0], [x1, y0, h * .07], [x1, y1, h * .07]]), 'rgba(196,122,46,.45)');
  // caramelo: capa de arriba con brillo y chorretones
  P_(g, poly3(T), 'url(#gCaraTop)', { stroke: 'url(#gCaraTop)', ...R });
  // chorretones redondeados: v(u) baja en forma de U en cada gota
  const lip = (f, L, amp, id2) => {
    const m = Math.max(2, Math.round(L / 52)), ds = [...Array(m)].map((_, i) => ({ u: (i + .5 + rj(-.18, .18)) / m, w: rj(.26, .36) / m, a: amp * (i % 2 ? rj(.75, 1) : rj(.25, .55)) }));
    const v = u => .88 - .02 * Math.sin(u * 11) - Math.max(0, ...ds.map(q => { const k = Math.abs(u - q.u) / (q.w * 1.5); return k < 1 ? q.a * Math.pow(1 - Math.pow(k, 3.2), .62) : 0; }));
    const top = [], bot = [], N = 90; for (let i = 0; i <= N; i++) { bot.unshift(on(f, i / N, v(i / N))); } top.push(on(f, 0, 1.02), on(f, 1, 1.02));
    const ln = a => a.map(q => f1(q[0]) + ',' + f1(q[1])).join(' L');
    P_(g, 'M' + ln(bot), 'none', { stroke: 'rgba(110,50,8,.4)', 'stroke-width': 7, transform: 'translate(2,5)' });
    P_(g, 'M' + ln(top.concat(bot)) + 'Z', 'url(#gCara)', { stroke: '#93430C', 'stroke-width': 2.5, 'stroke-linejoin': 'round' });
    ds.forEach(q => { if (q.a > amp * .5) { const a = on(f, q.u - q.w * .45, .84), b = on(f, q.u - q.w * .45, .9 - q.a * .8); P_(g, `M${a.map(f1)} L${b.map(f1)}`, 'none', { stroke: 'rgba(255,222,160,.8)', 'stroke-width': 5, 'stroke-linecap': 'round' }); } });
  };
  if (drip) { lip(F, Lf, .5); lip(C, Lc * .8, .3); }
  const gl = (pts, w, o) => P_(g, 'M' + pts.map(q => AX(...q).map(f1).join(',')).join(' L'), 'none', { stroke: '#FFE2AE', 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: o });
  gl([[x0 + 14, y1 - 12, h], [x1 - 16, y1 - 12, h]], 7, .9);
  gl([[lerp(x0, x1, .12), lerp(y0, y1, .28), h], [lerp(x0, x1, .62), lerp(y0, y1, .28), h]], 17, .5);
  gl([[lerp(x0, x1, .7), lerp(y0, y1, .28), h], [lerp(x0, x1, .77), lerp(y0, y1, .28), h]], 17, .5);
  return g;
}
function platoPudin(parent, cx, cy, s = 1, o = {}) {
  const g = G(parent, { transform: `translate(${cx},${cy}) scale(${s})` }), P = { g }, RX = 440, RY = 186;
  seed(o.seed || 211);
  El(g, 8, 52, RX * .98, RY * .98, 'rgba(0,0,0,.55)', { filter: 'url(#fSh)' });
  El(g, 0, 22, RX, RY, '#A89C86'); El(g, 0, 10, RX, RY, '#CFC5B2');
  El(g, 0, 0, RX, RY, 'url(#gPlate)', { stroke: '#BDB29D', 'stroke-width': 2 });
  El(g, 0, 0, RX - 18, RY - 9, 'none', { stroke: '#2B6E8F', 'stroke-width': 8 });
  El(g, 0, 0, RX - 34, RY - 17, 'none', { stroke: '#E9A62C', 'stroke-width': 3 });
  El(g, 0, 6, RX - 96, RY - 46, 'rgba(180,168,142,.28)');
  // charco de caramelo
  P.pool = G(g);
  P_(P.pool, smooth(blob(318, 112, 13, .07, 0, 22)), '#7E3608', { transform: 'translate(0,5)' });
  seed(212); P_(P.pool, smooth(blob(314, 109, 13, .07, 0, 20)), 'url(#gCara)');
  P_(P.pool, 'M-262,66 C-206,112 -120,128 -40,130', 'none', { stroke: 'rgba(255,226,172,.9)', 'stroke-width': 8, 'stroke-linecap': 'round' });
  P_(P.pool, 'M206,86 C240,72 266,52 280,30', 'none', { stroke: 'rgba(255,226,172,.75)', 'stroke-width': 7, 'stroke-linecap': 'round' });
  P.loaf = G(g, { transform: 'translate(-88,-40)' });
  P_(P.loaf, poly3([[-200, -115, 0], [150, -115, 0], [150, 120, 0], [-200, 120, 0]]), 'rgba(60,22,2,.55)', { transform: 'translate(12,16)', filter: 'url(#fSoft)' });
  bloque(P.loaf, -190, 62, -125, 125, 225, 'a');
  // porción separada, delante a la derecha, con el corte a la vista
  P.slice = G(g, { transform: 'translate(104,34)' });
  P_(P.slice, poly3([[-30, -115, 0], [90, -115, 0], [90, 125, 0], [-30, 125, 0]]), 'rgba(60,22,2,.55)', { transform: 'translate(12,14)', filter: 'url(#fSoft)' });
  bloque(P.slice, -30, 48, -125, 125, 225, 'b');
  return P;
}

// ---- fin de los platos ----

// ================== piezas de las escenas ==================
const cruz = parent => { const g = G(parent); g.innerHTML = `<circle r="66" fill="${K.red}" stroke="${K.cream}" stroke-width="9"/><path d="M-27,-27 L27,27 M27,-27 L-27,27" stroke="${K.cream}" stroke-width="15" stroke-linecap="round"/>`; return g; };
const num = (parent, n) => { const g = G(parent); mk('circle', { r: 46, fill: K.yellow, stroke: '#0B3336', 'stroke-width': 7 }, g); const t = mk('text', { x: 0, y: 21, 'text-anchor': 'middle', fill: '#0B3336', 'font-family': 'Inter', 'font-weight': 800, 'font-size': 60 }, g); t.textContent = n; return g; };
const marca = (el, x, y, lt, t0) => { const k = eBack(clamp(p(lt, t0, .32))); at(el, x, y, Math.max(.001, k * (1 + .04 * Math.sin(lt * 7)))); vis(el, k > .01 ? 1 : 0); };
// segundo (dentro de la escena) en que la voz dice una palabra; si no la encuentra, una fracción de la escena
const cuando = (i, w, f = .5) => { const s = window.RECIPE.scenes[i], q = (s.words || []).find(x => x.w.toLowerCase().includes(w)); return q ? q.start - s.start : (s.end - s.start) * f; };
const entra = (g, lt) => { vis(g, clamp(p(lt, 0, .18))); g.setAttribute('transform', `translate(0,${f1((1 - eOut(clamp(p(lt, 0, .4)))) * 46)})`); };
const sombra = (g, x, y, rx, ry) => El(g, x, y, rx, ry, 'rgba(0,0,0,.5)', { filter: 'url(#fSh)' });

// HOGAZA de pan de ayer, empezada: corteza enharinada con greñas y el corte con su miga
function hogaza(parent, s = 1) {
  const g = G(parent, { transform: `scale(${s})` }); seed(301);
  P_(g, 'M-330,70 C-352,-40 -270,-168 -120,-196 C10,-218 150,-196 214,-120 C262,-60 268,60 232,112 C170,150 -230,150 -330,70Z', 'url(#gCrust)', { stroke: '#4F230A', 'stroke-width': 4 });
  P_(g, 'M-300,-6 C-288,-96 -212,-154 -110,-172 C-190,-120 -250,-60 -262,30 C-282,28 -298,16 -300,-6Z', 'rgba(255,214,150,.4)');
  // greñas
  [[-232, -104, -168, 20], [-140, -158, -82, -6], [-44, -182, 6, -40]].forEach(([x0, y0, x1, y1]) => { const mx = (x0 + x1) / 2 - 34, my = (y0 + y1) / 2 + 8; P_(g, `M${x0},${y0} Q${mx - 12},${my} ${x1},${y1} Q${mx + 34},${my - 6} ${x0},${y0}Z`, '#F0C98A', { stroke: '#7A3B12', 'stroke-width': 4, 'stroke-linejoin': 'round' }); });
  for (let i = 0; i < 90; i++) { const a = rr() * 6.28, r = Math.sqrt(rr()); El(g, -110 + Math.cos(a) * r * 190, -50 + Math.sin(a) * r * 116, rj(2, 7), rj(1.5, 4), 'rgba(255,246,226,.5)'); }
  // corte
  const F = 'M34,112 C16,20 40,-104 118,-128 C196,-146 268,-60 268,30 C268,84 252,112 226,120 C160,136 84,134 34,112Z';
  P_(g, F, '#8A4A1C', { stroke: '#5A2A0C', 'stroke-width': 4 });
  const h = G(g, { transform: 'translate(12,-1) scale(.925,.92)' }); P_(h, F, 'url(#gMiga)');
  mk('clipPath', { id: 'cHog' }, g).innerHTML = `<path d="${F}"/>`;
  const c = G(h, { 'clip-path': 'url(#cHog)' });
  for (let i = 0; i < 74; i++) { const x = rj(48, 256), y = rj(-112, 112), r = rj(2.5, 11) * (rr() > .8 ? 1.5 : 1); El(c, x, y, r * 1.15, r * .8, 'rgba(190,130,62,.55)'); El(c, x + 1, y + r * .35, r * .9, r * .45, 'rgba(255,250,232,.8)'); }
  return g;
}
// dado de pan (crudo): tres caras, una con corteza
function dado(parent, x, y, s, rot = 0, moj = 0) {
  const g = G(parent, { transform: `translate(${f1(x)},${f1(y)}) rotate(${f1(rot)}) scale(${f3(s)})` }), w = { 'stroke-width': 7, 'stroke-linejoin': 'round' }, t = hexMix('#FFF0C8', '#EACB8C', moj), l = hexMix('#F0CE8E', '#D8AC62', moj), cr = rr() > .5 ? '#B4692A' : hexMix('#DDB06A', '#C08E48', moj);
  P_(g, 'M-28,-8 L4,-22 L32,-8 L30,24 L0,38 L-28,22Z', 'rgba(50,20,4,.4)', { transform: 'translate(3,10)' });
  P_(g, 'M-28,-8 L0,6 L0,36 L-28,20Z', l, { stroke: l, ...w }); P_(g, 'M0,6 L32,-8 L30,22 L0,36Z', cr, { stroke: cr, ...w }); P_(g, 'M-28,-8 L4,-22 L32,-8 L0,6Z', t, { stroke: t, ...w });
  for (let i = 0; i < 5; i++) El(g, rj(-20, -5), rj(2, 22), rj(1.6, 3.6), rj(1.4, 2.6), 'rgba(150,90,30,.5)');
  for (let i = 0; i < 3; i++) El(g, rj(-10, 14), rj(-13, -4), rj(2, 4), rj(1.2, 2), 'rgba(190,130,60,.5)');
  return g;
}
function bolLoza(parent, RX, RY, H) { // cuenco de loza: devuelve capa interior y tapa el borde delantero
  const g = G(parent); sombra(g, 0, H + 26, RX * .8, 60);
  P_(g, `M${-RX},0 C${-RX + 16},${H * .7} ${-RX * .55},${H + 8} 0,${H + 8} C${RX * .55},${H + 8} ${RX - 16},${H * .7} ${RX},0Z`, 'url(#gBowl)', { stroke: '#8a7d66', 'stroke-width': 3 });
  P_(g, `M${-RX + 16},${H * .24} C${-RX * .6},${H * 1.02} ${RX * .6},${H * 1.02} ${RX - 16},${H * .24}`, 'none', { stroke: '#2B6E8F', 'stroke-width': 9 });
  P_(g, `M${-RX + 52},46 C${-RX + 66},${H * .5} ${-RX * .7},${H * .66} ${-RX * .56},${H * .78}`, 'none', { stroke: 'rgba(255,255,255,.85)', 'stroke-width': 14, 'stroke-linecap': 'round' });
  El(g, 0, 0, RX, RY, 'url(#gBowlIn)', { stroke: '#FFFDF6', 'stroke-width': 12 });
  const id = 'cb' + Math.floor(rr() * 1e6);
  // el contenido se ve por la boca: se recorta por debajo con el borde delantero, por arriba es libre (montón)
  mk('clipPath', { id }, g).innerHTML = `<path d="M${-RX + 6},-900 L${RX - 6},-900 L${RX - 6},0 A${RX - 6},${RY - 5} 0 0 1 ${-RX + 6},0Z"/>`;
  const inn = G(g, { 'clip-path': `url(#${id})` });
  P_(g, `M${-RX},0 A${RX},${RY} 0 0 0 ${RX},0`, 'none', { stroke: '#FFFDF6', 'stroke-width': 12 });
  return { g, inn };
}
// sartén de hierro en tres cuartos con el mango hacia la derecha
function sarten(parent, RX = 350, RY = 142) {
  const g = G(parent), H = 62; sombra(g, 10, H + 66, RX * .95, 90);
  P_(g, `M${RX - 30},-10 L${RX + 205},-92 C${RX + 232},-100 ${RX + 244},-62 ${RX + 218},-52 L${RX - 6},42Z`, '#26292c', { stroke: '#0d0f10', 'stroke-width': 4, 'stroke-linejoin': 'round' });
  P_(g, `M${RX + 26},-16 L${RX + 200},-77`, 'none', { stroke: 'rgba(255,255,255,.35)', 'stroke-width': 7, 'stroke-linecap': 'round' });
  P_(g, `M${-RX},0 C${-RX + 8},${H} ${-RX * .84},${H + 28} ${-RX * .8},${H + 34} A${RX * .84},${RY * .8} 0 0 0 ${RX * .8},${H + 34} C${RX * .84},${H + 28} ${RX - 8},${H} ${RX},0Z`, '#1d2022', { stroke: '#0a0b0c', 'stroke-width': 3 });
  P_(g, `M${-RX + 22},44 C${-RX * .7},${H + 86} ${-RX * .3},${H + 112} 0,${H + 114}`, 'none', { stroke: 'rgba(255,255,255,.22)', 'stroke-width': 9, 'stroke-linecap': 'round' });
  El(g, 0, 0, RX, RY, '#303539', { stroke: '#565d63', 'stroke-width': 9 });
  El(g, 0, 10, RX - 24, RY - 16, '#17191b');
  El(g, 0, 14, RX - 40, RY - 26, 'rgba(214,150,40,.32)'); P_(g, `M${-RX + 74},26 C${-RX + 130},84 -80,112 0,112`, 'none', { stroke: 'rgba(255,214,120,.5)', 'stroke-width': 7, 'stroke-linecap': 'round' });
  return g;
}
function pala(parent, s = 1) { // pala de madera, punta en (0,0)
  const g = G(parent, { transform: `scale(${s})` });
  P_(g, 'M-44,-6 C-46,-60 -34,-104 -15,-126 L-12,-360 C-12,-378 12,-378 12,-360 L15,-126 C34,-104 46,-60 44,-6 C24,8 -24,8 -44,-6Z', '#C48848', { stroke: '#6B3E1C', 'stroke-width': 4, 'stroke-linejoin': 'round' });
  P_(g, 'M-24,-26 C-24,-66 -16,-94 -4,-116 L-3,-346', 'none', { stroke: 'rgba(255,226,170,.65)', 'stroke-width': 7, 'stroke-linecap': 'round' });
  return g;
}
// jarra que vierte (boca en 0,0), inclinada; el chorro va aparte
function jarra(parent, tipo, dir = 1) {
  const g = G(parent, { transform: `scale(${dir},1)` });
  if (tipo === 'aceite') {
    P_(g, 'M-6,-8 L20,-52 L78,-104 L112,-66 L56,-20 L6,8Z', 'rgba(214,186,60,.9)', { stroke: '#6f7d2a', 'stroke-width': 4, 'stroke-linejoin': 'round' });
    P_(g, 'M74,-108 C120,-176 214,-196 262,-146 C306,-98 270,-14 204,18 C160,38 128,-20 108,-62Z', 'rgba(206,176,44,.92)', { stroke: '#6f7d2a', 'stroke-width': 5, 'stroke-linejoin': 'round' });
    P_(g, 'M126,-134 C160,-160 204,-164 234,-138', 'none', { stroke: 'rgba(255,255,230,.9)', 'stroke-width': 12, 'stroke-linecap': 'round' });
    P_(g, 'M8,-22 L34,-54 L74,-88', 'none', { stroke: 'rgba(255,255,230,.8)', 'stroke-width': 6, 'stroke-linecap': 'round' });
  } else {
    P_(g, 'M232,-122 C300,-150 320,-30 206,-26', 'none', { stroke: '#D9CDB6', 'stroke-width': 24, 'stroke-linecap': 'round' });
    P_(g, 'M-4,-4 C10,-34 30,-52 56,-64 L128,-196 C176,-196 262,-150 274,-114 L196,34 C150,40 82,16 60,-10 C38,-14 18,-8 -4,-4Z', 'url(#gBowl)', { stroke: '#8a7d66', 'stroke-width': 4, 'stroke-linejoin': 'round' });
    P_(g, 'M58,-62 L128,-196 C146,-180 98,-60 60,-10 C38,-14 18,-8 -4,-4 C10,-34 30,-52 58,-62Z', tipo === 'leche' ? '#FFFFFF' : '#FFCB4A', { stroke: tipo === 'leche' ? '#D9CDB6' : '#D99A22', 'stroke-width': 3 });
    P_(g, 'M216,-120 L160,-8', 'none', { stroke: '#2B6E8F', 'stroke-width': 9 });
  }
  return g;
}
// chorro vertical con ondulación; set(on, t): on 0..1 largo
function chorro(parent, x0, y0, y1, w, c1, c2) {
  const a = P_(parent, '', 'none', { stroke: c1, 'stroke-width': w, 'stroke-linecap': 'round' }), b = P_(parent, '', 'none', { stroke: c2, 'stroke-width': w * .34, 'stroke-linecap': 'round' });
  return (k, t, cut = 0) => { const n = 12, ya = lerp(y0, y1, cut), yb = lerp(y0, y1, k), pts = [...Array(n + 1)].map((_, i) => { const y = lerp(ya, yb, i / n), q = (y - y0) / (y1 - y0); return [x0 + Math.sin(q * 5 - t * 11) * 3.5 * q, y]; }); const on = k > cut + .02; vis(a, on ? 1 : 0); vis(b, on ? 1 : 0); a.setAttribute('d', smooth(pts, false)); b.setAttribute('d', smooth(pts.map(q => [q[0] - w * .2, q[1]]), false)); };
}
const cae = (g, x, y, lt, t0, h = 420, d = .42) => { const k = clamp(p(lt, t0, d)), b = k >= 1 ? Math.max(0, Math.sin(clamp(p(lt, t0 + d, .22)) * Math.PI)) * 10 : 0; g.setAttribute('transform', `translate(${f1(x)},${f1(y - (1 - k * k) * h - b)})`); vis(g, k > .02 ? Math.min(1, k * 5) : 0); };

// ================== escenas (textos) ==================
SCENES.gancho = ({ s, add }) => {
  add(md(s.title), 'c title hk', 'top:268px;padding:0 30px', { instant: true });
  add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1560px', { instant: true });
};
SCENES.uso = ({ s, add }) => {
  add(`<span class="badge"><span class="n">${s.n}</span>${s.badge}</span>`, 'c', 'top:226px', { at: .02 });
  add(md(s.title), 'c title', `top:342px;padding:0 50px;font-size:${s.titleSize || 104}px`, { at: .06, dy: 60 });
};
SCENES.cierre = ({ s, add }) => { add(md(s.title), 'c title', `top:280px;padding:0 40px;font-size:${s.titleSize || 112}px`, { at: .02, dy: 40 }); };

// ---- los tres platos juntos: salmorejo y pudin detrás, las migas delante ----
function trio(root, dy = 0) {
  const T = {};
  T.s = G(root); T.S = platoSalmorejo(T.s, 285, 770 + dy, .515, { id: 't' + dy });
  T.p = G(root); T.P = platoPudin(T.p, 800, 850 + dy, .5);
  T.m = G(root); T.M = platoMigas(T.m, 540, 1210 + dy, .9);
  T.M.steam.g.remove(); T.M.steam = vapor(T.m, [[330, 1090 + dy], [560, 1040 + dy], [745, 1090 + dy]], .55);
  T.n = [num(root, 1), num(root, 2), num(root, 3)]; T.np = [[180, 1420 + dy], [116, 912 + dy], [955, 996 + dy]];
  return T;
}

// ---- GANCHO: 0–0,95 s las migas (el tenedor abre la yema y chorrea); corte: el pan cae al cubo y ✕; corte: los tres platos ----
ILL.gancho = (box, o) => {
  const svg = page(box, DEFS), root = G(svg), cx = 540, cy = 1060;
  const w1 = G(root), z1 = G(w1), M = platoMigas(z1, cx, cy, 1.0);
  const fk = G(z1), ft = tenedor(G(fk, { transform: 'rotate(38)' }), .92);
  const w2 = G(root), z2 = G(w2);
  // cubo de basura abierto
  sombra(z2, 540, 1452, 300, 50);
  P_(z2, 'M318,1010 L350,1420 A190,44 0 0 0 730,1420 L762,1010Z', 'url(#gMetal)', { stroke: '#4c545b', 'stroke-width': 4 });
  P_(z2, 'M318,1010 L350,1420 A190,44 0 0 0 730,1420 L762,1010Z', 'rgba(20,50,54,.5)');
  [.25, .5, .75].forEach(k => P_(z2, `M${lerp(330, 750, k)},1080 L${lerp(362, 718, k)},1446`, 'none', { stroke: 'rgba(10,30,32,.35)', 'stroke-width': 8 }));
  El(z2, 540, 1010, 226, 62, '#0d2426', { stroke: '#C5CDD3', 'stroke-width': 15 });
  mk('clipPath', { id: 'cBin' }, z2).innerHTML = '<path d="M0,0 H1080 V1010 H766 A226,62 0 0 1 314,1010 H0Z"/>';
  const bc = G(z2, { 'clip-path': 'url(#cBin)' }), hb = G(bc); hogaza(hb, .64);
  P_(z2, 'M314,1010 A226,62 0 0 0 766,1010', 'none', { stroke: '#E4E9EC', 'stroke-width': 15 });
  const X = cruz(w2);
  const w3 = G(root), z3 = G(w3), T = trio(z3);
  return (lt, D, t) => {
    const c1 = .95, c2 = 1.8;
    vis(w1, lt < c1 ? 1 : 0); vis(w2, lt >= c1 && lt < c2 ? 1 : 0); vis(w3, lt >= c2 ? 1 : 0);
    if (lt < c1) {
      zoomAt(z1, cx, cy, lerp(1, 1.07, eInOut(p(lt, 0, c1))));
      M.egg.setRun(lerp(.55, 1, eOut(clamp(p(lt, 0, .8)))));
      const dip = Math.sin(clamp(p(lt, 0, .9)) * Math.PI); at(fk, 566 + dip * 26, 932 - 6 * dip, 1, -4 * dip); M.steam.set(t + 1.2);
    } else if (lt < c2) {
      const k = clamp(p(lt, c1, .42)); hb.setAttribute('transform', `translate(${f1(560)},${f1(lerp(780, 985, k * k))}) rotate(${f1(lerp(-10, 6, k))})`);
      zoomAt(z2, 540, 1060, 1.0, k >= 1 ? Math.sin((lt - c1 - .42) * 40) * 5 * Math.exp(-(lt - c1 - .42) * 7) : 0);
      marca(X, 850, 780, lt, c1 + .3);
    } else {
      zoomAt(z3, 540, 1060, lerp(.98, 1.02, eOut(p(lt, c2, D - c2)))); T.M.steam.set(t);
      T.n.forEach((g, i) => marca(g, T.np[i][0], T.np[i][1], lt, c2 + .02 + i * .14));
    }
  };
};

// ---- USO 1a: pan en trocitos, se humedece; corte: a la sartén con ajo y chorizo ----
ILL.humedece = (box, o) => {
  const svg = page(box, DEFS), root = G(svg), w1 = G(root), w2 = G(root);
  const b = G(w1, { transform: 'translate(540,1010)' }); seed(41); const B = bolLoza(b, 350, 138, 250);
  const ds = []; for (let i = 0; i < 120; i++) { const a = rr() * 6.28, r = Math.sqrt(rr()); ds.push([Math.cos(a) * r * 296, Math.sin(a) * r * 104 - 105 * (1 - r * r) + 12, Math.sin(a) * r]); }
  ds.sort((a, c) => a[2] - c[2]); const dry = G(B.inn), wet = G(B.inn);
  ds.forEach(q => { const s0 = _s; q.g = G(dry); q.d = rr() * .95; _s = s0; dado(q.g, q[0], q[1], rj(1.0, 1.25), rj(-30, 30), 0); _s = s0; dado(wet, q[0], q[1], rj(1.0, 1.25), rj(-30, 30), .6); });
  const gotas = [...Array(26)].map(() => ({ e: P_(w1, 'M0,-15 C7,-4 9,3 0,9 C-9,3 -7,-4 0,-15Z', '#CFF1FF', { stroke: '#5FB4D8', 'stroke-width': 2 }), x: rj(-210, 210), ph: rr(), v: rj(.9, 1.3) }));
  const z = G(w2), s = G(z, { transform: 'translate(440,1040)' }); sarten(s);
  seed(52); const its = []; const IT = G(s);
  for (let i = 0; i < 95; i++) { const a = rr() * 6.28, r = Math.sqrt(rr()); its.push({ x: Math.cos(a) * r * 285, y: Math.sin(a) * r * 96 - 46 * (1 - r * r) + 10, v: Math.sin(a) * r, k: 'pan' }); }
  [[-190, -30], [150, -52], [20, 66], [-120, 58], [205, 34], [-20, -66]].forEach(([x, y]) => its.push({ x, y: y - 8, v: y / 96 + .25, k: 'ch' }));
  [[-60, 20], [100, 8], [-230, 24]].forEach(([x, y]) => its.push({ x, y: y - 6, v: y / 96 + .3, k: 'aj' }));
  its.sort((a, c) => a.v - c.v).forEach((q, i) => { q.g = G(IT); q.d = q.k === 'pan' ? .12 + rr() * .75 : -1; const h = G(q.g); if (q.k === 'pan') dado(h, 0, 0, rj(.82, 1.05), rj(-40, 40), .45); else if (q.k === 'ch') chorizo(h, 0, 0, 50, .6, rj(-25, 25)); else ajo(h, 0, 0, .9, rj(-30, 30)); });
  const st = vapor(w2, [[260, 960], [440, 930], [620, 960]], .6);
  const chis = [...Array(12)].map((_, i) => ({ e: El(s, 0, 0, 6, 6, '#FFD98A'), x: rj(-290, 290), y: rj(20, 90), ph: rr() }));
  return (lt, D, t) => {
    const c = cuando(o.ix, 'sartén', .55) - .22; vis(w1, lt < c ? 1 : 0); vis(w2, lt >= c ? 1 : 0);
    if (lt < c) {
      entra(w1, lt); ds.forEach(q => cae(q.g, 0, 0, lt, .05 + q.d, 225, .32)); vis(wet, clamp(p(lt, 1.7, c - 1.8)));
      gotas.forEach(q => { const k = (lt * q.v * 1.5 + q.ph) % 1, on = lt > 1.45 + q.ph * .4; at(q.e, 540 + q.x, lerp(690, 940 + Math.abs(q.x) * .22, k), 1.25); vis(q.e, on ? Math.min(1, (1 - k) * 6) : 0); });
    } else {
      its.forEach(q => { if (q.d < 0) { q.g.setAttribute('transform', `translate(${f1(q.x + Math.sin(t * 21 + q.y) * 1.2)},${f1(q.y)})`); } else cae(q.g, q.x, q.y, lt, c + q.d, 300, .36); });
      chis.forEach(q => { const k = (t * 2 + q.ph) % 1; q.e.setAttribute('transform', `translate(${f1(q.x)},${f1(q.y - Math.sin(k * Math.PI) * 46)})`); vis(q.e, 1 - k); });
      st.set(t, 1);
    }
  };
};

// ---- USO 1b: se remueve hasta que queda suelto y dorado; corte: cazuela y el huevo cae encima ----
ILL.dorado = (box, o) => {
  const svg = page(box, DEFS), root = G(svg), w1 = G(root), w2 = G(root);
  const s = G(w1, { transform: 'translate(440,1040)' }); sarten(s); seed(61);
  const mont = G(s); const ch = (u, v, rot) => ({ u, v, up: 8, f: (q, x, y) => chorizo(q, x, y, 48, .6, rot) });
  const cap = [0, 1, 2].map(i => { const g = G(mont); monton(g, 0, 14, 300, .38, 78, 260, { r: 19, base: i === 0, extra: i === 0 ? [] : i === 1 ? [ch(-.6, -.2, -20), ch(.5, .5, 14)] : [ch(.55, -.35, 22), ch(-.4, .6, -8)] }); return g; });
  const pl = G(s), pal = pala(G(pl, { transform: 'rotate(24)' }), .95), st = vapor(w1, [[250, 930], [440, 900], [610, 930]], .7);
  const salt = [...Array(14)].map((_, i) => { const g = G(s); miga(g, 0, 0, rj(12, 18), .7); return { g, x: rj(-200, 200), ph: rr() }; });
  const M = platoMigas(w2, 540, 1100, .98);
  return (lt, D, t) => {
    const c = cuando(o.ix, 'encima', .62) - .1; vis(w1, lt < c ? 1 : 0); vis(w2, lt >= c ? 1 : 0);
    if (lt < c) {
      entra(w1, lt); const a = lt * 6.4, X = Math.cos(a) * 130, Y = 18 + Math.sin(a) * 40; pl.setAttribute('transform', `translate(${f1(X)},${f1(Y)}) rotate(${f1(Math.cos(a) * 9)})`);
      cap.forEach((g, i) => g.setAttribute('transform', `translate(${f1(Math.cos(a - .5 - i * .5) * 9 * i)},${f1(Math.sin(a - .5 - i * .5) * 4 * i)})`));
      salt.forEach(q => { const k = (lt * 1.7 + q.ph) % 1; q.g.setAttribute('transform', `translate(${f1(q.x + X * .4)},${f1(-20 - Math.sin(k * Math.PI) * 120)}) rotate(${f1(k * 200)})`); vis(q.g, Math.sin(k * Math.PI) > .25 ? 1 : 0); });
      st.set(t);
    } else {
      const k = clamp(p(lt, c + .06, .34)), q = clamp(p(lt, c + .4, .3)); M.eggG.setAttribute('transform', `translate(0,${f1(-(1 - k * k) * 240 - Math.sin(q * Math.PI) * 14)})`); vis(M.eggG, k > 0 ? Math.min(1, .5 + k * 6) : 0); vis(M.top, k >= 1 ? 1 : 0);
      M.egg.setRun(eOut(clamp(p(lt, c + .8, .9)))); M.steam.set(t + 1);
    }
  };
};

// tomate en mitad (corte a la vista) y entero
function tomate(parent, x, y, s, rot, medio) {
  const g = G(parent, { transform: `translate(${f1(x)},${f1(y)}) rotate(${rot}) scale(${s})` });
  if (medio) {
    P_(g, 'M-80,-8 C-84,50 -40,76 0,76 C40,76 84,50 80,-8Z', '#B3200F', { stroke: '#7c1408', 'stroke-width': 3 });
    El(g, 0, -8, 80, 40, '#E8402A', { stroke: '#C22A16', 'stroke-width': 5 }); El(g, 0, -8, 66, 31, '#F2694A');
    [[-34, -14], [32, -16], [0, 8], [-4, -26]].forEach(([a, b], i) => { El(g, a, b, 20, 9, '#D8331C'); for (let j = 0; j < 4; j++) El(g, a - 11 + j * 7, b + (j % 2 ? 3 : -2), 3.4, 2.4, '#FFE09A'); });
    P_(g, 'M-58,-22 C-40,-36 -14,-40 8,-40', 'none', { stroke: 'rgba(255,235,220,.9)', 'stroke-width': 5, 'stroke-linecap': 'round' });
  } else {
    P_(g, 'M-84,0 C-88,-62 -40,-80 0,-70 C40,-80 88,-62 84,0 C82,54 42,76 0,76 C-42,76 -82,54 -84,0Z', '#D9301A', { stroke: '#8a1a0a', 'stroke-width': 3 });
    P_(g, 'M-62,-14 C-60,-44 -40,-56 -20,-58', 'none', { stroke: 'rgba(255,220,205,.9)', 'stroke-width': 12, 'stroke-linecap': 'round' });
    P_(g, 'M0,-66 L-34,-80 L-12,-60 L-28,-42 L0,-56 L28,-42 L12,-60 L36,-80Z', '#3F8E2C', { stroke: '#245a18', 'stroke-width': 3, 'stroke-linejoin': 'round' });
  }
  return g;
}
// ---- USO 2a: vaso de batidora: pan, tomate, ajo y sal; se tritura y queda una crema naranja ----
ILL.tritura = (box, o) => {
  const svg = page(box, DEFS + '<clipPath id="cVaso"><path d="M322,560 L758,560 L738,1330 A198,48 0 0 1 342,1330 Z"/></clipPath>'), root = G(svg);
  sombra(root, 540, 1378, 260, 44);
  P_(root, 'M310,800 L340,1330 A200,50 0 0 0 740,1330 L770,800Z', 'rgba(210,240,240,.16)');
  El(root, 540, 800, 230, 58, 'rgba(210,240,240,.12)', { stroke: 'rgba(235,250,250,.6)', 'stroke-width': 7 });
  const cl = G(root, { 'clip-path': 'url(#cVaso)' }), solid = G(cl), crema = G(cl); seed(71);
  const its = []; const add = (f, x, y, w) => { const g = G(solid); f(g); its.push({ g, x, y, w }); };
  add(g => tomate(g, 0, 0, 1.0, -14, 1), 440, 1262, 'tomate'); add(g => tomate(g, 0, 0, 1.0, 12, 1), 640, 1258, 'tomate');
  [[430, 1170], [505, 1200], [585, 1180], [655, 1175], [540, 1140], [470, 1120], [620, 1115]].forEach(([x, y]) => add(g => dado(g, 0, 0, 1.45, rj(-30, 30), 0), x, y, 'pan'));
  add(g => tomate(g, 0, 0, 1.0, 10, 1), 455, 1040, 'tomate'); add(g => tomate(g, 0, 0, .95, -12, 1), 630, 1040, 'tomate');
  add(g => ajo(g, 0, 0, 1.25, -20), 545, 985, 'ajo');
  const sal = [...Array(40)].map(() => ({ e: El(cl, 0, 0, 4, 4, '#fff'), x: rj(470, 610), ph: rr() }));
  P_(crema, 'M300,1000 H780 V1420 H300Z', 'url(#gSalm)'); const sup = G(crema); El(sup, 540, 1000, 214, 50, '#FF9C62', { stroke: '#FFC79E', 'stroke-width': 5 });
  const ond = [0, 1, 2].map(i => El(sup, 540, 1000, 170 - i * 48, 38 - i * 11, 'none', { stroke: i % 2 ? 'rgba(200,76,28,.6)' : 'rgba(255,216,186,.95)', 'stroke-width': 9, 'stroke-dasharray': '150 60' }));
  const bub = [...Array(16)].map(() => ({ x: rj(360, 720), y: rj(1050, 1340), e: El(crema, 0, 0, rj(5, 12), rj(5, 12), 'rgba(255,206,170,.6)') }));
  const br = G(root); // brazo de la batidora
  const brazo = G(br); P_(brazo, 'M514,620 L518,1130 C480,1140 470,1180 470,1200 L610,1200 C610,1180 600,1140 562,1130 L566,620Z', 'url(#gMetal)', { stroke: '#4c545b', 'stroke-width': 4 });
  P_(brazo, 'M488,596 H592 V700 C592,722 572,730 562,730 H518 C508,730 488,722 488,700Z', '#22393c', { stroke: '#0b1b1d', 'stroke-width': 4 });
  // cristal por delante
  const front = G(root); P_(front, 'M310,800 A230,58 0 0 0 770,800', 'none', { stroke: 'rgba(240,252,252,.9)', 'stroke-width': 8 });
  P_(front, 'M310,800 L340,1330 A200,50 0 0 0 740,1330 L770,800', 'none', { stroke: 'rgba(240,252,252,.75)', 'stroke-width': 7 });
  P_(front, 'M352,880 L374,1270', 'none', { stroke: 'rgba(255,255,255,.55)', 'stroke-width': 17, 'stroke-linecap': 'round' }); P_(front, 'M716,890 L708,1010', 'none', { stroke: 'rgba(255,255,255,.4)', 'stroke-width': 10, 'stroke-linecap': 'round' });
  // orden: la parte sumergida del brazo queda detrás de la crema
  root.insertBefore(br, cl);
  return (lt, D, t) => {
    entra(root, lt); const b0 = D - 1.3;
    const seq = [.35, .5, .8, .88, .96, 1.04, 1.12, 1.2, 1.28, 1.6, 1.75, 2.1], f = (b0 - .55) / 2.1;
    its.forEach((q, i) => { cae(q.g, q.x, q.y, lt, seq[i] * f, 400, .34); });
    sal.forEach(q => { const k = clamp(p(lt, b0 - .75 + q.ph * .45, .4)); q.e.setAttribute('transform', `translate(${f1(q.x)},${f1(lerp(720, 1010, k * k))})`); vis(q.e, k > 0 && k < 1 ? 1 : 0); });
    const bk = eOut(clamp(p(lt, b0 - .1, .32))); br.setAttribute('transform', `translate(${f1(bk >= 1 ? Math.sin(t * 40) * 3 : 0)},${f1((1 - bk) * 30)})`); vis(br, bk);
    const m = clamp(p(lt, b0 + .22, .5)); vis(crema, m); vis(solid, 1 - p(lt, b0 + .5, .15)); crema.setAttribute('transform', `translate(0,${f1(lerp(-60, 20, eOut(m)))})`);
    ond.forEach((e, i) => e.setAttribute('stroke-dashoffset', f1(-t * (520 - i * 90))));
    bub.forEach((q, i) => q.e.setAttribute('transform', `translate(${f1(540 + (q.x - 540) * Math.cos(t * 3 + i))},${f1(q.y + Math.sin(t * 4 + i) * 12)})`));
  };
};

// ---- USO 2b: aceite en hilo sobre el salmorejo; corte de ritmo: caen el huevo duro y el jamón ----
ILL.salmorejo = (box, o) => {
  const svg = page(box, DEFS), root = G(svg), z = G(root), S = platoSalmorejo(z, 540, 1000, 1.0, { id: 'b' });
  const J = G(root), ch = chorro(root, 700, 790, 1010, 13, '#C9AE28', '#F8EC9A'); jarra(G(J, { transform: 'scale(.88)' }), 'aceite', 1);
  // frío: gotitas en el cuenco
  const fr = G(z); seed(91); for (let i = 0; i < 26; i++) { const x = rj(-290, 290), y = 214 + rj(0, 60) - Math.abs(x) * .22, r = rj(3, 7); El(fr, 540 + x, 1000 + y, r, r * 1.2, 'rgba(225,246,250,.85)', { stroke: 'rgba(90,140,150,.7)', 'stroke-width': 1.5 }); El(fr, 540 + x - r * .3, 1000 + y - r * .4, r * .3, r * .3, '#fff'); }
  return (lt, D, t) => {
    entra(root, lt); const g0 = cuando(o.ix, 'huevo', .6) - .65;
    const out = eInOut(clamp(p(lt, g0 - .45, .4))); J.setAttribute('transform', `translate(${f1(700 + out * 120)},${f1(782 - out * 40)}) rotate(${f1(out * 22)})`); vis(J, 1 - clamp(p(lt, g0 - .2, .15)));
    ch(clamp(p(lt, .25, .3)), t, clamp(p(lt, g0 - .6, .3)));
    vis(S.oil, clamp(p(lt, .5, .8)));
    vis(fr, clamp(p(lt, cuando(o.ix, 'frío', .4) - .2, .4)));
    const j0 = cuando(o.ix, 'jamón', .8) - .85; vis(S.base, clamp(p(lt, g0 + .55, .35))); vis(S.top, clamp(p(lt, j0 + .75, .15)));
    S.items.forEach(q => { const k = clamp(p(lt, (q.jam ? j0 : g0) + q.ph * .55, .3)); q.g.setAttribute('transform', `translate(0,${f1(-(1 - k * k) * 210)})`); vis(q.g, k > .02 ? 1 : 0); });
    zoomAt(z, 540, 1000, lerp(1, 1.05, eInOut(p(lt, g0, D - g0))));
  };
};

// ---- USO 3a: el pan se remoja en leche y luego entra el huevo batido con azúcar ----
ILL.remoja = (box, o) => {
  const svg = page(box, DEFS), root = G(svg), b = G(root, { transform: 'translate(540,1040)' }); seed(81);
  const B = bolLoza(b, 370, 146, 260);
  const fondo = G(B.inn); seed(82);
  const liq = G(B.inn), L = El(liq, 0, 0, 340, 120, '#FFFDF5', { stroke: '#E8DCC4', 'stroke-width': 4 }), Ly = El(liq, 0, 0, 340, 120, '#FFDF8E', { stroke: '#F0BE52', 'stroke-width': 4 });
  const cs = [...Array(30)].map(() => { const a = rr() * 6.28, r = Math.sqrt(rr()); return { x: Math.cos(a) * r * 285, y: Math.sin(a) * r * 88, ph: rr() }; }).sort((a, c) => a.y - c.y).map(q => { const g = G(B.inn); dado(g, 0, 0, 1.4, rj(-30, 30), .25); return { ...q, g }; });
  const esp = G(B.inn), ondas = [0, 1].map(() => El(esp, 0, 0, 40, 14, 'none', { stroke: 'rgba(255,255,255,.95)', 'stroke-width': 5 }));
  const J1 = G(root), c1 = chorro(root, 360, 770, 1050, 26, '#FFFFFF', '#E6E0D2'); jarra(G(J1, { transform: 'scale(.95)' }), 'leche', -1);
  const J2 = G(root), c2 = chorro(root, 720, 770, 1050, 24, '#FFC23A', '#FFE796'); jarra(G(J2, { transform: 'scale(.95)' }), 'huevo', 1);
  const az = [...Array(46)].map(() => ({ e: mk('rect', { width: 7, height: 7, fill: '#fff', stroke: '#d8cfbd', 'stroke-width': 1 }, root), x: rj(470, 610), ph: rr() }));
  return (lt, D, t) => {
    entra(root, lt); const h0 = cuando(o.ix, 'huevo', .6) - .5, a0 = cuando(o.ix, 'azúcar', .8) - .35;
    const l = eInOut(clamp(p(lt, .45, h0 - .5))), y = lerp(70, 14, l); [L, Ly].forEach(e => { e.setAttribute('cy', f1(y)); e.setAttribute('rx', f1(lerp(250, 346, l))); e.setAttribute('ry', f1(lerp(70, 124, l))); }); vis(L, clamp(p(lt, .45, .2))); vis(Ly, clamp(p(lt, h0 + .4, .9)) * .95);
    cs.forEach(q => q.g.setAttribute('transform', `translate(${f1(q.x * lerp(.9, 1, l))},${f1(lerp(q.y * .8 + 34, q.y + y - 14, l) + Math.sin(t * 2.6 + q.ph * 6) * 3 * l)}) scale(1,${f3(lerp(1, .8, l))})`));
    const o1 = clamp(p(lt, h0 - .35, .3)); J1.setAttribute('transform', `translate(${f1(360 - o1 * 60)},${f1(764 - o1 * 40)})`); vis(J1, clamp(p(lt, .1, .2)) * (1 - o1)); c1(clamp(p(lt, .3, .25)), t, clamp(p(lt, h0 - .45, .25)));
    const i2 = clamp(p(lt, h0, .22)); J2.setAttribute('transform', `translate(${f1(720 + (1 - i2) * 20)},${f1(764 - (1 - i2) * 40)})`); vis(J2, i2); c2(clamp(p(lt, h0 + .15, .22)), t);
    ondas.forEach((e, i) => { const k = (t * 1.6 + i * .5) % 1, x = lt < h0 - .2 ? -180 : 180; e.setAttribute('cx', x); e.setAttribute('cy', f1(y + 6)); e.setAttribute('rx', f1(20 + k * 60)); e.setAttribute('ry', f1(7 + k * 20)); vis(e, l > .1 ? 1 - k : 0); });
    az.forEach(q => { const k = clamp(p(lt, a0 + q.ph * .9, .42)); q.e.setAttribute('transform', `translate(${f1(q.x)},${f1(lerp(720, 1040, k * k))}) rotate(${f1(q.ph * 360 + lt * 200)})`); vis(q.e, k > 0 && k < 1 ? 1 : 0); });
  };
};

// ---- USO 3b: horno, molde con caramelo al baño maría; corte: se desmolda y se separa una porción ----
ILL.horno = (box, o) => {
  const svg = page(box, DEFS + `<linearGradient id="gHor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5A2408"/><stop offset=".55" stop-color="#C45F16"/><stop offset="1" stop-color="#5A2408"/></linearGradient><clipPath id="cHor"><rect x="196" y="800" width="688" height="470" rx="26"/></clipPath>`), root = G(svg), w1 = G(root), w2 = G(root);
  sombra(w1, 540, 1384, 420, 34);
  mk('rect', { x: 130, y: 640, width: 820, height: 730, rx: 34, fill: '#E9E4D8', stroke: '#8d8674', 'stroke-width': 4 }, w1);
  mk('rect', { x: 130, y: 640, width: 820, height: 104, rx: 34, fill: '#CFC8B8' }, w1);
  [230, 330, 750, 850].forEach((x, i) => { mk('circle', { cx: x, cy: 692, r: 30, fill: '#2B3B3D', stroke: '#8d8674', 'stroke-width': 4 }, w1); P_(w1, `M${x},692 L${x + [0, 17, 14, -12][i]},${692 - [22, 14, 17, 18][i]}`, 'none', { stroke: '#FFF6E3', 'stroke-width': 6, 'stroke-linecap': 'round' }); });
  const luz = mk('circle', { cx: 540, cy: 692, r: 15, fill: '#FF7A2A' }, w1);
  mk('rect', { x: 230, y: 760, width: 620, height: 20, rx: 10, fill: '#8f979d', stroke: '#5a6268', 'stroke-width': 3 }, w1);
  const h = G(w1, { 'clip-path': 'url(#cHor)' }); mk('rect', { x: 196, y: 800, width: 688, height: 470, fill: 'url(#gHor)' }, h);
  const glow = El(h, 540, 1040, 330, 200, 'rgba(255,190,90,.45)', { filter: 'url(#fSh)' });
  for (let i = 0; i < 9; i++) P_(h, `M${210 + i * 84},1212 V1226`, 'none', { stroke: '#d9d2c4', 'stroke-width': 6 }); P_(h, 'M196,1214 H884', 'none', { stroke: '#d9d2c4', 'stroke-width': 8 });
  // molde de frente con el pudin dentro, en una bandeja con agua
  const cor = G(h); P_(cor, 'M330,960 L352,1176 H728 L750,960Z', 'url(#gCustC)'); seed(95);
  for (let i = 0; i < 60; i++) { const y = rj(985, 1130); P_(cor, smooth(blob(rj(9, 20), rj(7, 13), 7, .28, rj(372, 708), y)), rr() > .5 ? 'rgba(226,166,84,.55)' : 'rgba(255,244,206,.85)'); }
  P_(cor, 'M349,1140 L353,1176 H727 L731,1140 C640,1150 440,1132 349,1140Z', 'url(#gCara)');
  const tapa = P_(cor, '', '#E2A24A', { stroke: '#B5702A', 'stroke-width': 4 });
  P_(cor, 'M318,952 L342,1184 H738 L762,952', 'none', { stroke: '#C9D0D5', 'stroke-width': 15, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' });
  const agua = P_(h, '', 'rgba(150,214,236,.55)', { stroke: '#D9F3FC', 'stroke-width': 4 });
  P_(h, 'M236,1080 L256,1206 H824 L844,1080', 'none', { stroke: '#8f979d', 'stroke-width': 13, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' });
  const st = vapor(h, [[290, 1080], [790, 1080], [540, 960]], .5), bs = [...Array(12)].map((_, i) => ({ x: i % 2 ? rj(262, 322) : rj(758, 818), ph: rr(), e: El(h, 0, 0, 6, 6, 'rgba(255,255,255,.85)') }));
  mk('rect', { x: 196, y: 800, width: 688, height: 470, rx: 26, fill: 'none', stroke: '#3a3f42', 'stroke-width': 14 }, w1);
  P_(w1, 'M236,1000 L390,820 M260,1080 L470,830', 'none', { stroke: 'rgba(255,255,255,.16)', 'stroke-width': 24, 'stroke-linecap': 'round' });
  // corte: el plato y el molde que se levanta
  const P = platoPudin(w2, 540, 1130, 1.0), mol = G(P.g), mm = G(mol, { transform: 'translate(-88,-40)' });
  const R = { 'stroke-linejoin': 'round', 'stroke-width': 26 }, Q = [-200, 180, -135, 135, 238], F = poly3([[Q[0], Q[3], 0], [Q[1], Q[3], 0], [Q[1], Q[3], Q[4]], [Q[0], Q[3], Q[4]]]), C = poly3([[Q[1], Q[3], 0], [Q[1], Q[2], 0], [Q[1], Q[2], Q[4]], [Q[1], Q[3], Q[4]]]), Tt = poly3([[Q[0], Q[2], Q[4]], [Q[1], Q[2], Q[4]], [Q[1], Q[3], Q[4]], [Q[0], Q[3], Q[4]]]);
  P_(mm, F, '#9AA3AA', { stroke: '#9AA3AA', ...R }); P_(mm, C, '#C3CBD1', { stroke: '#C3CBD1', ...R }); P_(mm, Tt, '#E6EBEE', { stroke: '#E6EBEE', ...R });
  P_(mm, `M${AX(-206, 146, 2).map(f1)} L${AX(190, 146, 2).map(f1)} L${AX(190, -140, 2).map(f1)}`, 'none', { stroke: '#6d767d', 'stroke-width': 20, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }); P_(mm, `M${AX(-206, 146, 7).map(f1)} L${AX(190, 146, 7).map(f1)} L${AX(190, -140, 7).map(f1)}`, 'none', { stroke: '#EEF2F4', 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  const gl = (a, b, w) => P_(mm, `M${AX(...a).map(f1)} L${AX(...b).map(f1)}`, 'none', { stroke: '#fff', 'stroke-width': w, 'stroke-linecap': 'round', opacity: .85 }); gl([-190, 137, 228], [165, 137, 228], 7); gl([-150, 40, 238], [60, 40, 238], 16);
  return (lt, D, t) => {
    const c = cuando(o.ix, 'frío', .6) - .12; vis(w1, lt < c ? 1 : 0); vis(w2, lt >= c ? 1 : 0);
    if (lt < c) {
      entra(w1, lt); const y = i => 1108 + Math.sin(t * 4 + i) * 4; agua.setAttribute('d', `M240,${f1(y(0))} Q280,${f1(y(1) - 6)} 334,${f1(y(2))} L342,1186 H738 L746,${f1(y(3))} Q800,${f1(y(4) - 6)} 840,${f1(y(5))} L824,1200 H256Z`);
      const s = lerp(4, 34, eOut(clamp(p(lt, .2, c - .3)))); tapa.setAttribute('d', `M328,962 C400,${f1(962 - s)} 680,${f1(962 - s)} 752,962 L750,982 C640,972 440,972 330,982Z`);
      glow.setAttribute('opacity', f3(.75 + .25 * Math.sin(t * 5))); luz.setAttribute('opacity', f3(.7 + .3 * Math.sin(t * 6))); st.set(t, 1.1);
      bs.forEach(q => { const k = (t * 1.3 + q.ph) % 1; q.e.setAttribute('transform', `translate(${f1(q.x)},${f1(lerp(1190, 1112, k))})`); vis(q.e, Math.sin(k * Math.PI)); });
    } else {
      const u = clamp(p(lt, c + .3, .5)); mol.setAttribute('transform', `translate(${f1(eInOut(u) * 60)},${f1(-eInOut(u) * 95 + (u <= 0 ? Math.sin(lt * 40) * 2 : 0))})`); vis(mol, 1 - clamp(p(lt, c + .5, .22)));
      const k = eInOut(clamp(p(lt, c + .95, .55))); P.slice.setAttribute('transform', `translate(${f1(lerp(-19, 104, k))},${f1(lerp(-10, 34, k))})`);
      zoomAt(w2, 540, 1130, lerp(1, 1.04, eInOut(p(lt, c, D - c))));
    }
  };
};

// ---- CIERRE: los tres platos, la yema chorrea, vapor y números ----
ILL.final = (box, o) => {
  const svg = page(box, DEFS), root = G(svg), z = G(root), T = trio(z, 60);
  return (lt, D, t) => {
    entra(root, lt); zoomAt(z, 540, 1120, lerp(1, 1.035, eInOut(p(lt, 0, D)))); T.M.steam.set(t); T.M.egg.setRun(lerp(.2, 1, eOut(clamp(p(lt, .3, 1.3)))));
    T.n.forEach((g, i) => marca(g, T.np[i][0], T.np[i][1], lt, .15 + i * .22));
  };
};

// Limpieza de los cambios de escena: el subtítulo no pasa a la escena siguiente y el título que sale se va antes de que entre el nuevo
window.ON_RENDER = () => { if (window._sub) return; window._sub = 1; chunks.forEach(c => { const e = R.scenes.find(s => c.start >= s.start && c.start < s.end); if (e) c.hold = Math.min(c.hold, e.end - .02); }); };
Object.keys(ILL).filter(k => ['gancho', 'humedece', 'dorado', 'tritura', 'salmorejo', 'remoja', 'horno'].includes(k)).forEach(k => {
  const f = ILL[k]; ILL[k] = (box, o) => { const run = f(box, o), sc = box.parentNode; return (lt, D, t) => { run(lt, D, t); if (lt > D - .14) sc.querySelectorAll(':scope > .a').forEach(e => { e.style.opacity = Math.max(0, 1 - (lt - D + .14) / .12); }); }; };
});
