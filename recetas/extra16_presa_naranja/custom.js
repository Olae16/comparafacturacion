// Extra 16 · Presa ibérica a la naranja — ilustraciones y fondo propios.
// Mismo formato que los días 7–10, el pulpo y el pollo relleno: escenas estándar del motor (hook, ingredients, step, timeline, outro).
// Regla de esta pieza: ninguna animación (vapor, chorros, cuchillo, cifras) pasa por encima de un texto:
// todo nace y muere dentro de la caja de la ilustración, por debajo de títulos y chips.
// Se ejecuta dentro de engine.html con acceso a sus helpers (mk, div, pop, p, lerp, eBack, eOut, eInOut, rnd, hexMix, steamD…)

const VERDE = '#123326', NAR = '#FF9F2E', NAR2 = '#F07A12', CREMA = '#FFF6E6', TINTA = '#1b1206';
const RAWC = ['#d8606a', '#9e2f3b'], CONF = ['#ecbfa6', '#c08467'], SEAR = ['#b0602c', '#5a2810'];
const CARAM = '#c77a2a', SALSA = ['#e48a2a', '#9a4a12'];

// ---- fondo: luces cálidas desenfocadas, como naranjas al sol de invierno ----
const DECO = document.getElementById('deco');
const luces = [...Array(10)].map((_, i) => { const s = 180 + rnd() * 240, c = ['#FF9F2E', '#ffd27a', '#7fbf8a'][i % 3];
  return { d: div('lucePN', null, `width:${s}px;height:${s}px;background:${c}`, DECO), x: rnd() * 1080, y: rnd() * 1920, s, ph: rnd() * 6.28 } });
window.ON_RENDER = t => { for (const l of luces) {
  l.d.style.transform = `translate(${l.x - l.s / 2 + Math.sin(t * .22 + l.ph) * 36}px,${l.y - l.s / 2 + Math.cos(t * .18 + l.ph) * 28}px)`;
  l.d.style.opacity = .08 + .04 * Math.sin(t * .9 + l.ph) } };

const tagPN = (box, emo, txt, style, cls = '') => div('tagpn ' + cls, `<span class="emo">${emo}</span>${txt}`, style, box);
const okSVG = `<g class="ok" opacity="0"><circle r="56" fill="#2f9a55" stroke="${CREMA}" stroke-width="8"/><path d="M-24,2 L-6,22 L28,-20" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const enter = (svg, lt) => { svg.style.opacity = clamp(p(lt, 0, .2)); svg.style.transform = `translateY(${(1 - eBack(p(lt, 0, .5))) * 70}px)` };

// ---- PRESA de perfil: pieza ovalada con la grasa metida en la carne. set(confitada 0..1, dorada 0..1) ----
function presa(parent, o = {}) {
  const id = ++uid, w = o.w || 360, h = o.h || 170;
  const g = mk('g', {}, parent);
  const defs = mk('defs', {}, g);
  defs.innerHTML = `<radialGradient id="pg${id}" cx=".45" cy=".35" r=".75"><stop class="a" offset="0"/><stop class="b" offset="1"/></radialGradient>`;
  if (!o.noShadow) mk('ellipse', { cx: 0, cy: h * .5 + 6, rx: w * .5, ry: 14, fill: 'rgba(0,0,0,.28)' }, g);
  const d = `M${-w * .5},${-h * .05} C${-w * .5},${-h * .5} ${-w * .2},${-h * .55} ${w * .05},${-h * .48} C${w * .3},${-h * .42} ${w * .52},${-h * .35} ${w * .5},${h * .02}
    C${w * .48},${h * .4} ${w * .25},${h * .52} ${-w * .05},${h * .5} C${-w * .32},${h * .48} ${-w * .5},${h * .35} ${-w * .5},${-h * .05}Z`;
  const body = mk('path', { d, fill: `url(#pg${id})`, 'stroke-width': 4 }, g);
  const fat = mk('g', { fill: 'none', stroke: '#fff4ea', 'stroke-linecap': 'round' }, g);
  for (let k = 0; k < 9; k++) { const x = (rnd() - .5) * w * .75, y = (rnd() - .5) * h * .6, l = 30 + rnd() * 60;
    mk('path', { d: `M${x},${y} q${l * .3},${-8 - rnd() * 10} ${l * .6},0 t${l * .4},${4 + rnd() * 6}`, 'stroke-width': 3 + rnd() * 4, opacity: .7 }, fat) }
  const crust = mk('g', { fill: '#3a1606' }, g);
  for (let k = 0; k < 4; k++) mk('path', { d: `M${-w * .32 + k * w * .2},${-h * .38} l${w * .12},${h * .76}`, stroke: '#3a1606', 'stroke-width': 10, 'stroke-linecap': 'round', fill: 'none', opacity: .8 }, crust);
  const shine = mk('ellipse', { cx: -w * .12, cy: -h * .26, rx: w * .22, ry: h * .07, fill: '#fff', opacity: .22 }, g);
  const R = { g, w, h, set(c = 0, s = 0, marks = 0) {
    const a = s > 0 ? hexMix(hexMix(RAWC[0], CONF[0], c), SEAR[0], s) : hexMix(RAWC[0], CONF[0], c);
    const b = s > 0 ? hexMix(hexMix(RAWC[1], CONF[1], c), SEAR[1], s) : hexMix(RAWC[1], CONF[1], c);
    defs.querySelector('.a').setAttribute('stop-color', a); defs.querySelector('.b').setAttribute('stop-color', b);
    body.setAttribute('stroke', hexMix(hexMix('#7a1f2a', '#8f5a42', c), '#3a1606', s));
    fat.setAttribute('opacity', 1 - .7 * s); crust.setAttribute('opacity', marks); shine.setAttribute('opacity', .12 + .2 * (1 - s));
  } };
  R.set(o.c || 0, o.s || 0, o.marks || 0);
  return R;
}

// ---- RODAJA vista desde arriba: borde dorado de la plancha, carne jugosa y vetas de grasa ----
function rodaja(parent, r, seed = 0) {
  const g = mk('g', {}, parent);
  mk('ellipse', { rx: r + 3, ry: r * .62 + 3, fill: 'rgba(0,0,0,.22)', cx: 4, cy: 6 }, g);
  mk('ellipse', { rx: r, ry: r * .62, fill: '#7a3612', stroke: '#4a1f08', 'stroke-width': 3 }, g);
  mk('ellipse', { rx: r * .86, ry: r * .5, fill: '#e2a58c' }, g);
  mk('ellipse', { rx: r * .55, ry: r * .3, fill: '#e8b09b', opacity: .9 }, g);
  for (let k = 0; k < 4; k++) { const x = -r * .55 + k * r * .34 + seed * 3, y = (k % 2 ? -1 : 1) * r * .14;
    mk('path', { d: `M${x},${y} q${r * .12},${-r * .1} ${r * .26},0`, fill: 'none', stroke: '#fff1e6', 'stroke-width': 3, opacity: .8, 'stroke-linecap': 'round' }, g) }
  return g;
}

// ---- NARANJA entera, media naranja (desde arriba), gajo pelado, tira de piel, ramita de tomillo ----
function naranja(parent, x, y, r, hoja = true) {
  const id = ++uid, g = mk('g', { transform: `translate(${x},${y})` }, parent);
  const d = mk('defs', {}, g); d.innerHTML = `<radialGradient id="na${id}" cx=".38" cy=".33" r=".75"><stop offset="0" stop-color="#ffc061"/><stop offset=".6" stop-color="${NAR}"/><stop offset="1" stop-color="${NAR2}"/></radialGradient>`;
  mk('circle', { r, fill: `url(#na${id})` }, g);
  for (let k = 0; k < 14; k++) { const a = rnd() * 6.28, rr = Math.sqrt(rnd()) * r * .85; mk('circle', { cx: Math.cos(a) * rr, cy: Math.sin(a) * rr, r: 1.6, fill: '#d86a0c', opacity: .5 }, g) }
  mk('ellipse', { cx: -r * .35, cy: -r * .4, rx: r * .22, ry: r * .12, fill: '#fff', opacity: .45, transform: `rotate(-30 ${-r * .35} ${-r * .4})` }, g);
  if (hoja) { mk('path', { d: `M0,${-r} q${r * .5},${-r * .5} ${r * .9},${-r * .25} q${-r * .4},${r * .35} ${-r * .9},${r * .25}Z`, fill: '#3f8a3a', stroke: '#2a5e26', 'stroke-width': 2 }, g); mk('circle', { cx: 0, cy: -r, r: r * .08, fill: '#5a3a1a' }, g) }
  return g;
}
function mediaNaranja(parent, x, y, r) {
  const g = mk('g', { transform: `translate(${x},${y})` }, parent);
  mk('circle', { r, fill: NAR2 }, g); mk('circle', { r: r * .9, fill: '#fff3dc' }, g); mk('circle', { r: r * .82, fill: '#ffb347' }, g);
  for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5; mk('line', { x1: 0, y1: 0, x2: Math.cos(a) * r * .82, y2: Math.sin(a) * r * .82, stroke: '#fff3dc', 'stroke-width': 3 }, g) }
  mk('circle', { r: r * .1, fill: '#fff3dc' }, g);
  return g;
}
function gajo(parent, x, y, s = 1, rot = 0) {
  const g = mk('g', { transform: `translate(${x},${y}) rotate(${rot}) scale(${s})` }, parent);
  mk('path', { d: 'M-36,8 Q0,-34 36,8 Q0,20 -36,8Z', fill: '#ffa53a', stroke: '#e07a14', 'stroke-width': 3 }, g);
  mk('path', { d: 'M-22,2 Q0,-18 22,2', fill: 'none', stroke: '#ffd08a', 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
  return g;
}
function piel(parent, x, y, s = 1, rot = 0) {
  const g = mk('g', { transform: `translate(${x},${y}) rotate(${rot}) scale(${s})` }, parent);
  mk('path', { d: 'M-50,0 Q0,-26 50,0 Q0,-12 -50,0Z', fill: NAR, stroke: NAR2, 'stroke-width': 5, 'stroke-linejoin': 'round' }, g);
  return g;
}
function tomillo(parent, x, y, s = 1, rot = 0) {
  const g = mk('g', { transform: `translate(${x},${y}) rotate(${rot}) scale(${s})` }, parent);
  mk('path', { d: 'M-70,0 Q0,-6 70,0', stroke: '#5b4a2a', 'stroke-width': 4, fill: 'none' }, g);
  for (let k = 0; k < 10; k++) mk('ellipse', { cx: -62 + k * 14, cy: k % 2 ? -7 : 6, rx: 8, ry: 4, fill: '#6f8f4a', transform: `rotate(${k % 2 ? -30 : 30} ${-62 + k * 14} ${k % 2 ? -7 : 6})` }, g);
  return g;
}

// ---- esfera con cifra (Inter 800) ----
function dialPN(g, x, y, big, small) {
  const G = mk('g', {}, g);
  mk('circle', { r: 100, fill: CREMA, stroke: TINTA, 'stroke-width': 7 }, G);
  mk('circle', { r: 82, fill: 'none', stroke: 'rgba(27,18,6,.12)', 'stroke-width': 12 }, G);
  const arc = mk('circle', { r: 82, fill: 'none', stroke: NAR2, 'stroke-width': 12, 'stroke-linecap': 'round', transform: 'rotate(-90)' }, G);
  const tb = mk('text', { y: small ? 8 : 20, 'text-anchor': 'middle', style: `font:800 ${big.length > 3 ? 50 : 62}px Inter;fill:${TINTA};letter-spacing:-1px` }, G); tb.textContent = big;
  if (small) { const ts = mk('text', { y: 46, 'text-anchor': 'middle', style: `font:800 28px Inter;fill:${NAR2}` }, G); ts.textContent = small }
  return (k, sc) => { arc.setAttribute('stroke-dasharray', `${(515 * clamp(k)).toFixed(1)} 515`); G.setAttribute('transform', `translate(${x},${y}) scale(${sc})`); G.setAttribute('opacity', clamp(sc * 2)) };
}

// ---- termómetro de sonda con pantalla (cifra en Inter 800) ----
function sonda(parent, len = 200) {
  const g = mk('g', {}, parent);
  g.innerHTML = `<line x1="0" y1="0" x2="0" y2="${len}" stroke="#d7dde2" stroke-width="12" stroke-linecap="round"/>
  <rect x="-80" y="-170" width="160" height="170" rx="26" fill="#f0ece6" stroke="${TINTA}" stroke-width="6"/>
  <rect x="-62" y="-150" width="124" height="86" rx="12" fill="#163a2e"/>
  <text class="num" x="0" y="-88" text-anchor="middle" style="font:800 58px Inter;fill:#b8ffcf">20</text>
  <text x="0" y="-28" text-anchor="middle" style="font:800 30px Inter;fill:${TINTA}">°C</text>`;
  return g;
}

// ---- cazuela de barro vista de frente, con el aceite dentro ----
function cazuela(parent, x, y, w = 520, h = 190) {
  const id = ++uid, g = mk('g', { transform: `translate(${x},${y})` }, parent);
  const d = mk('defs', {}, g);
  d.innerHTML = `<linearGradient id="cz${id}" x1="0" x2="1"><stop offset="0" stop-color="#7a3a1c"/><stop offset=".45" stop-color="#b8643a"/><stop offset="1" stop-color="#6a3016"/></linearGradient>
  <linearGradient id="ac${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3cf5a" stop-opacity=".95"/><stop offset="1" stop-color="#c9971e" stop-opacity=".95"/></linearGradient>`;
  const back = mk('ellipse', { cx: 0, cy: 0, rx: w / 2, ry: 34, fill: '#4a2210' }, g);
  const inside = mk('g', {}, g);
  const oil = mk('ellipse', { cx: 0, cy: 8, rx: w / 2 - 14, ry: 26, fill: `url(#ac${id})` }, g);
  mk('path', { d: `M${-w / 2},0 Q${-w / 2 + 10},${h} ${-w / 2 + 70},${h} L${w / 2 - 70},${h} Q${w / 2 - 10},${h} ${w / 2},0 A${w / 2},34 0 0 1 ${-w / 2},0Z`, fill: `url(#cz${id})` }, g);
  mk('path', { d: `M${-w / 2},0 A${w / 2},34 0 0 0 ${w / 2},0`, fill: 'none', stroke: '#d98c5c', 'stroke-width': 8 }, g);
  [-1, 1].forEach(sg => mk('path', { d: `M${sg * w / 2},20 q${sg * 40},6 ${sg * 40},40 q0,20 ${-sg * 30},16`, fill: 'none', stroke: '#8a4424', 'stroke-width': 14, 'stroke-linecap': 'round' }, g));
  return { g, inside, oil, back };
}

// ---- cazo de acero visto de frente con el líquido dentro (corte: se ve el nivel) ----
function cazoFrente(parent, x, y, w = 360, h = 220) {
  const id = ++uid, g = mk('g', { transform: `translate(${x},${y})` }, parent);
  const d = mk('defs', {}, g);
  d.innerHTML = `<clipPath id="cl${id}"><path d="M${-w / 2 + 10},0 L${-w / 2 + 22},${h - 14} Q${-w / 2 + 24},${h} ${-w / 2 + 40},${h} L${w / 2 - 40},${h} Q${w / 2 - 24},${h} ${w / 2 - 22},${h - 14} L${w / 2 - 10},0Z"/></clipPath>`;
  mk('rect', { x: w / 2 - 4, y: 10, width: 210, height: 26, rx: 13, fill: '#2b2b30' }, g);
  mk('path', { d: `M${-w / 2},0 L${-w / 2 + 14},${h - 10} Q${-w / 2 + 18},${h + 8} ${-w / 2 + 40},${h + 8} L${w / 2 - 40},${h + 8} Q${w / 2 - 18},${h + 8} ${w / 2 - 14},${h - 10} L${w / 2},0Z`, fill: '#a9b0b6', stroke: '#5d646a', 'stroke-width': 5 }, g);
  const win = mk('g', { 'clip-path': `url(#cl${id})` }, g);
  mk('rect', { x: -w / 2, y: 0, width: w, height: h, fill: '#2a2f33' }, win);
  const liq = mk('rect', { x: -w / 2, y: 40, width: w, height: h, fill: '#c98f4a' }, win);
  const top = mk('ellipse', { cx: 0, cy: 40, rx: w / 2 - 12, ry: 10, fill: '#e2ab64' }, win);
  mk('path', { d: `M${-w / 2},0 L${w / 2},0`, stroke: '#d7dde2', 'stroke-width': 8, 'stroke-linecap': 'round' }, g);
  return { g, liq, top, h, setLevel(y, col) { liq.setAttribute('y', y); top.setAttribute('cy', y); if (col) { liq.setAttribute('fill', col[1]); top.setAttribute('fill', col[0]) } } };
}

// ---- fogón: llamas azules bajo el recipiente ----
function fuego(parent, x, y, n = 5, sp = 46) {
  const g = mk('g', { transform: `translate(${x},${y})` }, parent);
  mk('rect', { x: -n * sp / 2 - 30, y: 26, width: n * sp + 60, height: 18, rx: 9, fill: '#2b2b30' }, g);
  const fl = [...Array(n)].map((_, i) => mk('path', { fill: '#4aa3ff', opacity: .9 }, g));
  return t => fl.forEach((f, i) => { const xx = -((n - 1) * sp) / 2 + i * sp, hh = 26 + 8 * Math.sin(t * 9 + i * 1.7);
    f.setAttribute('d', `M${xx - 12},24 Q${xx - 10},${24 - hh * .6} ${xx},${24 - hh} Q${xx + 10},${24 - hh * .6} ${xx + 12},24Z`) });
}

// gancho: la fuente terminada, completa desde el fotograma 0: rodajas en abanico, gajos, salsa brillante y tomillo
ILL.plato = (box, o) => {
  const id = ++uid, T = o.top || 650;
  box.innerHTML = `<svg viewBox="0 0 900 700" style="position:absolute;left:90px;top:${T}px;width:900px;height:700px;overflow:visible;transform-origin:50% 60%">
  <defs><radialGradient id="pl${id}" cx=".5" cy=".4" r=".6"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e6ddd0"/></radialGradient>
  <radialGradient id="sa${id}" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="${SALSA[0]}"/><stop offset="1" stop-color="${SALSA[1]}"/></radialGradient></defs>
  <g class="st" fill="none" stroke="#ffe9cf" stroke-linecap="round"></g>
  <ellipse cx="450" cy="470" rx="440" ry="190" fill="rgba(0,0,0,.35)"/>
  <ellipse cx="450" cy="440" rx="430" ry="185" fill="#1f5a44"/><ellipse cx="450" cy="436" rx="405" ry="168" fill="url(#pl${id})"/>
  <path d="M150,470 Q300,330 520,360 Q720,380 760,470 Q700,560 480,566 Q240,566 150,470Z" fill="url(#sa${id})"/>
  <g class="sl"></g><g class="gl"></g><g class="hb"></g></svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s);
  // abanico: rodaja, gajo, rodaja, gajo…
  const xs = [220, 300, 380, 460, 540, 620, 700];
  const yy = i => 455 - Math.sin(i / 6 * Math.PI) * 40;
  xs.forEach((x, i) => { if (i % 2 === 0) { const s = rodaja(q('.sl'), 88, i); s.setAttribute('transform', `translate(${x},${yy(i)}) rotate(${-14 + i * 4})`) } });
  xs.forEach((x, i) => { if (i % 2) gajo(q('.sl'), x, yy(i) + 4, 1.25, -8 + i * 3) });
  // brillo de la salsa por encima
  mk('path', { d: 'M200,440 Q330,400 460,420 Q600,438 700,420', fill: 'none', stroke: '#f2a24a', 'stroke-width': 14, opacity: .75, 'stroke-linecap': 'round' }, q('.sl'));
  const glints = [[300, 430], [470, 418], [620, 430], [380, 520], [560, 525]].map(([x, y]) => mk('ellipse', { cx: x, cy: y, rx: 16, ry: 5, fill: '#fff', opacity: .5 }, q('.gl')));
  tomillo(q('.hb'), 210, 300, 1.1, -25); tomillo(q('.hb'), 700, 560, .9, 15);
  mediaNaranja(q('.hb'), 770, 330, 62);
  const st = [...Array(3)].map(() => mk('path', {}, q('.st')));
  return (lt, D, t) => {
    svg.style.opacity = 1; svg.style.transform = `scale(${lerp(1.12, 1.18, p(lt, 0, 7))})`;
    st.forEach((pp, i) => { pp.setAttribute('d', steamD(330 + i * 110, 330, i, t, 150)); pp.setAttribute('opacity', .16 + .07 * Math.sin(t * 1.3 + i)); pp.setAttribute('stroke-width', 12 + i * 3) });
    glints.forEach((g, i) => g.setAttribute('opacity', .2 + .5 * Math.abs(Math.sin(t * 1.8 + i * 1.4))));
  };
};

// primero, la pieza: el cerdo con la presa marcada junto a la paleta, y presa (vetas) frente a lomo (magro)
ILL.pieza = (box, o) => {
  const T = o.top || 760;
  box.innerHTML = `<svg viewBox="0 0 900 600" style="position:absolute;left:90px;top:${T}px;width:900px;height:600px;overflow:visible">
  <g class="cerdo"><path d="M250,150 Q250,40 420,40 L620,40 Q720,40 740,110 L800,100 Q812,130 790,150 L760,160 Q770,200 720,215 L700,280 L660,280 L650,230 L420,230 L410,280 L370,280 L355,220 Q250,220 250,150Z" fill="#6b3b3f" opacity=".9"/>
  <path d="M250,130 q-30,-10 -28,-34" fill="none" stroke="#6b3b3f" stroke-width="8" stroke-linecap="round"/>
  <circle cx="752" cy="98" r="6" fill="${VERDE}"/>
  <circle class="spot" cx="612" cy="92" r="34" fill="${NAR}"/></g>
  <g class="lo"></g><g class="pr"></g>
  <g transform="translate(790,400)">${okSVG}</g></svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s);
  // lomo: cilindro largo y magro
  const lo = mk('g', { transform: 'translate(230,420)' }, q('.lo'));
  mk('ellipse', { cx: 0, cy: 70, rx: 170, ry: 12, fill: 'rgba(0,0,0,.25)' }, lo);
  mk('rect', { x: -170, y: -55, width: 340, height: 120, rx: 60, fill: '#d98a8e', stroke: '#9e4f57', 'stroke-width': 4 }, lo);
  mk('ellipse', { cx: -40, cy: -30, rx: 90, ry: 10, fill: '#fff', opacity: .2 }, lo);
  const pr = presa(q('.pr'), { w: 330, h: 170 }); pr.g.setAttribute('transform', 'translate(640,420)');
  const t1 = tagPN(box, '🥩', 'lomo', `left:${90 + 230 - 70}px;top:${T + 520}px`, 'off');
  const t2 = tagPN(box, '✨', 'presa', `left:${90 + 640 - 80}px;top:${T + 520}px`);
  return (lt, D, t) => {
    enter(svg, lt);
    q('.spot').setAttribute('opacity', .55 + .45 * Math.abs(Math.sin(t * 3))); q('.spot').setAttribute('r', 30 + 5 * Math.sin(t * 3));
    const k1 = eBack(p(lt, D * .12, .5)), k2 = eBack(p(lt, D * .28, .5));
    lo.setAttribute('opacity', clamp(k1 * 2) * (1 - .55 * p(lt, D * .55, .5))); pr.g.setAttribute('opacity', clamp(k2 * 2));
    pr.g.setAttribute('transform', `translate(640,420) scale(${lerp(.6, 1, k2) * (1 + .05 * eBack(p(lt, D * .55, .4)) * (1 - p(lt, D * .7, .4)))})`);
    pop(t1, lt, D * .14, { scale: .6, dy: 20 }); pop(t2, lt, D * .3, { scale: .6, dy: 20 });
    t1.style.opacity = parseFloat(t1.style.opacity) * (1 - .5 * p(lt, D * .55, .5));
    const ko = eBack(p(lt, D * .6, .35)); q('.ok').setAttribute('opacity', clamp(ko * 2)); q('.ok').setAttribute('transform', `scale(${ko * .8})`);
  };
};

// paso 1: el caldo reduce a la mitad (regla con 400 → 200 ml) y el horno se enciende a 80 °C
ILL.caldo = (box, o) => {
  const T = o.top || 780;
  box.innerHTML = `<svg viewBox="0 0 900 600" style="position:absolute;left:90px;top:${T}px;width:900px;height:600px;overflow:visible">
  <g class="st" fill="none" stroke="#ffe9cf" stroke-linecap="round"></g><g class="pot"></g><g class="fg"></g>
  <g class="regla"><rect x="30" y="200" width="130" height="230" rx="14" fill="${CREMA}" stroke="${TINTA}" stroke-width="5"/>
  <line x1="30" y1="236" x2="74" y2="236" stroke="${TINTA}" stroke-width="5"/><line x1="30" y1="333" x2="74" y2="333" stroke="${TINTA}" stroke-width="5"/>
  <text x="82" y="246" style="font:800 30px Inter;fill:${TINTA}">400</text><text x="82" y="343" style="font:800 30px Inter;fill:${NAR2}">200</text>
  <text x="95" y="418" text-anchor="middle" style="font:800 26px Inter;fill:${TINTA}">ml</text>
  <path class="fl" d="M18,0 l-20,-12 l0,24Z" fill="${NAR2}"/></g>
  <g class="ov"></g></svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s);
  const C = cazoFrente(q('.pot'), 400, 200, 380, 230);
  const fl = fuego(q('.fg'), 400, 430, 5);
  const d1 = dialPN(q('.ov'), 790, 100, '80', '°C');
  const st = [...Array(3)].map(() => mk('path', {}, q('.st')));
  // nivel: de 400 ml (y=36 en el cazo) a 200 ml (y=133); la flecha de la regla lo sigue
  return (lt, D, t) => {
    enter(svg, lt); fl(t);
    const k = eInOut(p(lt, D * .1, D * .5)), y = lerp(36, 133, k);
    C.setLevel(y, [hexMix('#e2ab64', '#c9883c', k), hexMix('#c98f4a', '#a8662a', k)]);
    q('.fl').setAttribute('transform', `translate(160,${200 + y})`);
    st.forEach((pp, i) => { pp.setAttribute('d', steamD(320 + i * 80, 190, i, t, 150)); pp.setAttribute('opacity', (.18 + .07 * Math.sin(t * 1.3 + i)) * (1 - .4 * k)); pp.setAttribute('stroke-width', 12 + i * 3) });
    d1(p(lt, D * .68, D * .25), eBack(p(lt, D * .64, .4)));
  };
};

// paso 2: el aceite se calienta en la cazuela hasta 80 °C, con termómetro; sin burbujas
ILL.aceite = (box, o) => {
  const T = o.top || 790;
  box.innerHTML = `<svg viewBox="0 0 900 560" style="position:absolute;left:90px;top:${T}px;width:900px;height:560px;overflow:visible">
  <g class="cz"></g><g class="fg"></g><g class="sh"></g><g class="pr"></g>
  <g transform="translate(790,150)">${okSVG}</g></svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s);
  const Z = cazuela(q('.cz'), 380, 250, 540, 200);
  const fl = fuego(q('.fg'), 380, 470, 6);
  const sh = [...Array(5)].map((_, i) => mk('path', { fill: 'none', stroke: '#fff7cf', 'stroke-width': 4, 'stroke-linecap': 'round', opacity: 0 }, q('.sh')));
  const pr = sonda(q('.pr'), 150);
  return (lt, D, t) => {
    enter(svg, lt); fl(t);
    const ki = eInOut(p(lt, D * .06, .5)); pr.setAttribute('transform', `translate(600,${lerp(40, 110, ki)}) rotate(14)`); pr.setAttribute('opacity', ki);
    const kn = eInOut(p(lt, D * .15, D * .45)); pr.querySelector('.num').textContent = Math.round(lerp(20, 80, kn));
    // reflejos suaves en la superficie del aceite (calor, sin hervor)
    sh.forEach((s, i) => { const x = 230 + i * 70, w = 30 + 10 * Math.sin(t * 2 + i); s.setAttribute('d', `M${x - w},${258 + (i % 2) * 8} q${w},${-6} ${w * 2},0`); s.setAttribute('opacity', (.25 + .25 * Math.sin(t * 2.4 + i * 1.3)) * kn) });
    const ko = eBack(p(lt, D * .62, .35)); q('.ok').setAttribute('opacity', clamp(ko * 2)); q('.ok').setAttribute('transform', `scale(${ko * .8})`);
  };
};

// paso 3: la presa entra en el aceite con la piel de naranja y el tomillo, y al horno: 80 °C, 30 min
ILL.horno = (box, o) => {
  const id = ++uid, T = o.top || 830;
  box.innerHTML = `<svg viewBox="0 0 900 560" style="position:absolute;left:90px;top:${T}px;width:900px;height:560px;overflow:visible">
  <defs><radialGradient id="hg${id}" cx=".5" cy=".55" r=".7"><stop offset="0" stop-color="#ffb347"/><stop offset="1" stop-color="#7a2a08"/></radialGradient></defs>
  <rect x="20" y="30" width="620" height="500" rx="36" fill="#2b2b30" stroke="#111" stroke-width="6"/>
  <rect x="20" y="30" width="620" height="80" rx="36" fill="#3a3a40"/>
  <rect x="70" y="140" width="520" height="350" rx="26" fill="#140a06" stroke="#5a5a62" stroke-width="8"/>
  <rect class="glow" x="78" y="148" width="504" height="334" rx="20" fill="url(#hg${id})"/>
  <path class="res" d="M100,172 L560,172 M100,466 L560,466" stroke="#ff5a1f" stroke-width="10" stroke-linecap="round"/>
  <g class="cz"></g>
  <rect x="100" y="58" width="140" height="22" rx="11" fill="#8d939a"/>
  <g class="ov"></g></svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s);
  const Z = cazuela(q('.cz'), 330, 330, 400, 120);
  const pr = presa(Z.inside, { w: 250, h: 100, noShadow: true });
  const wrapIn = () => mk('g', {}, Z.inside);
  const peels = [[-110, 2, -10], [100, -2, 12], [0, 8, 4]].map(([x, y, r]) => { const w = wrapIn(); piel(w, x, y, .9, r); return w });
  const th = wrapIn(); tomillo(th, 40, -4, .8, -8);
  Z.oil.setAttribute('opacity', .72);   // el aceite (encima de la pieza) la cubre
  const d1 = dialPN(q('.ov'), 770, 150, o.temp || '80', '°C'), d2 = dialPN(q('.ov'), 770, 400, o.time || '30', o.timeUnit || 'min');
  return (lt, D, t) => {
    enter(svg, lt);
    const kp = eOut(p(lt, D * .04, .6)); pr.g.setAttribute('transform', `translate(0,${lerp(-160, 28, kp)})`); pr.g.setAttribute('opacity', clamp(kp * 3));
    peels.forEach((pe, i) => { const k = eOut(p(lt, D * .14 + i * .2, .45)); pe.setAttribute('opacity', clamp(k * 3)); pe.setAttribute('transform', `translate(0,${(k - 1) * 150})`) });
    const kt = eOut(p(lt, D * .3, .45)); th.setAttribute('opacity', clamp(kt * 3)); th.setAttribute('transform', `translate(0,${(kt - 1) * 150})`);
    pr.set(eInOut(p(lt, D * .45, D * .45)));
    q('.glow').setAttribute('opacity', .4 + .1 * Math.sin(t * 3)); q('.res').setAttribute('opacity', .45 + .25 * Math.sin(t * 5));
    d1(p(lt, D * .45, D * .2), eBack(p(lt, D * .42, .4))); d2(p(lt, D * .55, D * .4), eBack(p(lt, D * .52, .4)));
  };
};

// paso 4: la sonda en el centro de la presa; la cifra sube a 63 °C
ILL.termo = (box, o) => {
  const T = o.top || 820, to = o.to || 63;
  box.innerHTML = `<svg viewBox="0 0 900 560" style="position:absolute;left:90px;top:${T}px;width:900px;height:560px;overflow:visible">
  <g class="cz"></g><g class="pr"></g>
  <g transform="translate(760,150)">${okSVG}</g></svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s);
  const Z = cazuela(q('.cz'), 420, 300, 560, 170);
  const P = presa(Z.inside, { w: 380, h: 140, noShadow: true }); P.g.setAttribute('transform', 'translate(0,10)'); P.set(1);
  piel(Z.inside, -200, 10, .8, -10); piel(Z.inside, 200, 6, .8, 12); tomillo(Z.inside, 120, -6, .7, 0);
  Z.oil.setAttribute('opacity', .55);
  const pr = sonda(q('.pr'), 190);
  const tag = tagPN(box, '🎯', 'en el centro de la pieza', `left:0;right:0;margin:0 auto;width:max-content;top:${T + 500}px`);
  return (lt, D, t) => {
    enter(svg, lt);
    const ki = eInOut(p(lt, D * .08, D * .14));
    pr.setAttribute('transform', `translate(430,${lerp(30, 120, ki)})`); pr.setAttribute('opacity', ki);
    const kn = eInOut(p(lt, D * .25, D * .4)); pr.querySelector('.num').textContent = Math.round(lerp(20, to, kn));
    const ko = eBack(p(lt, D * .66, .35)); q('.ok').setAttribute('opacity', clamp(ko * 2)); q('.ok').setAttribute('transform', `scale(${ko * .8})`);
    pop(tag, lt, D * .4, { scale: .6, dy: 20 });
  };
};

// ---- cazo visto desde arriba (para el caramelo y la salsa) ----
function cazoArriba(parent, x, y, r = 210) {
  const id = ++uid, g = mk('g', { transform: `translate(${x},${y})` }, parent);
  const d = mk('defs', {}, g);
  d.innerHTML = `<radialGradient id="ca${id}" cx=".42" cy=".38" r=".7"><stop class="a" offset="0"/><stop class="b" offset="1"/></radialGradient>
  <clipPath id="cc${id}"><circle r="${r - 18}"/></clipPath>`;
  mk('rect', { x: r - 10, y: -18, width: 230, height: 36, rx: 18, fill: '#2b2b30' }, g);
  mk('circle', { r: r + 8, fill: 'rgba(0,0,0,.3)', cx: 6, cy: 10 }, g);
  mk('circle', { r, fill: '#a9b0b6', stroke: '#5d646a', 'stroke-width': 6 }, g);
  mk('circle', { r: r - 18, fill: '#4a4f55' }, g);
  const inner = mk('g', { 'clip-path': `url(#cc${id})` }, g);
  const liq = mk('circle', { r: r - 18, fill: `url(#ca${id})`, opacity: 0 }, inner);
  const extra = mk('g', {}, inner);
  return { g, inner, liq, extra, r, col(a, b) { d.querySelector('.a').setAttribute('stop-color', a); d.querySelector('.b').setAttribute('stop-color', b) } };
}

// paso 5: el azúcar moreno se funde sin tocarlo hasta un caramelo dorado
ILL.caramelo = (box, o) => {
  const T = o.top || 800;
  box.innerHTML = `<svg viewBox="0 0 900 560" style="position:absolute;left:90px;top:${T}px;width:900px;height:560px;overflow:visible">
  <g class="cz"></g><g class="fg"></g>
  <g class="mu" transform="translate(110,470)"><circle r="40" fill="#e9c99a" stroke="${CREMA}" stroke-width="6"/><circle class="m1" r="40" fill="#e9c99a"/>
  <circle r="40" fill="none" stroke="${CREMA}" stroke-width="6"/></g>
  <g class="mu2" transform="translate(790,470)"><circle r="40" fill="${CARAM}" stroke="${CREMA}" stroke-width="6"/></g>
  <path d="M170,470 L710,470" stroke="rgba(255,246,230,.35)" stroke-width="6" stroke-dasharray="2 18" stroke-linecap="round"/>
  <circle class="mk" cx="170" cy="470" r="14" fill="${NAR}"/></svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s);
  const C = cazoArriba(q('.cz'), 400, 230, 200);
  const gr = [...Array(80)].map(() => { const a = rnd() * 6.28, rr = Math.sqrt(rnd()) * 150; return mk('rect', { x: Math.cos(a) * rr, y: Math.sin(a) * rr, width: 9, height: 9, rx: 2, fill: rnd() < .5 ? '#b77a3e' : '#8f5a2a', transform: `rotate(${rnd() * 90} ${Math.cos(a) * rr} ${Math.sin(a) * rr})` }, C.extra) });
  const bub = [...Array(10)].map(() => ({ e: mk('circle', { r: 0, fill: 'none', stroke: '#ffe2a8', 'stroke-width': 3 }, C.extra), x: (rnd() - .5) * 260, y: (rnd() - .5) * 260, ph: rnd() * 6 }));
  const glint = mk('ellipse', { cx: -60, cy: -70, rx: 60, ry: 16, fill: '#fff', opacity: 0, transform: 'rotate(-25 -60 -70)' }, C.extra);
  return (lt, D, t) => {
    enter(svg, lt);
    const k = eInOut(p(lt, D * .15, D * .6));
    gr.forEach((g, i) => g.setAttribute('opacity', clamp(1 - (k * 1.4 - (i % 10) * .03))));
    C.liq.setAttribute('opacity', clamp(k * 1.6));
    C.col(hexMix('#e9b56a', '#e39a3a', k), hexMix('#c9883c', '#9a5418', k));
    bub.forEach(b => { const ph = (t * .9 + b.ph) % 1; b.e.setAttribute('cx', b.x); b.e.setAttribute('cy', b.y); b.e.setAttribute('r', 4 + ph * 14); b.e.setAttribute('opacity', k * (1 - ph) * .8) });
    glint.setAttribute('opacity', .35 * k);
    // regla de color: del azúcar al caramelo dorado
    q('.mk').setAttribute('cx', lerp(170, 710, k));
    q('.m1').setAttribute('fill', hexMix('#e9c99a', CARAM, k));
  };
};

// paso 6: coñac (y se evapora el alcohol), zumo de dos naranjas y el caldo reducido: la salsa
ILL.salsa = (box, o) => {
  const T = o.top || 860;
  box.innerHTML = `<svg viewBox="0 0 900 540" style="position:absolute;left:90px;top:${T}px;width:900px;height:540px;overflow:visible">
  <g class="cz"></g><g class="va"></g><path class="ch" fill="none" stroke-width="16" stroke-linecap="round"/><g class="ev" fill="none" stroke="#fff" stroke-linecap="round"></g></svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s);
  const C = cazoArriba(q('.cz'), 380, 300, 200);
  C.liq.setAttribute('opacity', 1); C.col('#e39a3a', '#9a5418');
  const swirl = mk('path', { fill: 'none', stroke: 'rgba(255,230,180,.45)', 'stroke-width': 8, 'stroke-linecap': 'round' }, C.extra);
  // vaso de coñac, media naranja exprimiéndose y jarra de caldo: entran y salen por turnos, por encima del cazo
  const vaso = mk('g', {}, q('.va')); vaso.innerHTML = `<path d="M-34,-50 L34,-50 L26,40 Q24,52 12,52 L-12,52 Q-24,52 -26,40Z" fill="rgba(255,255,255,.35)" stroke="#fff" stroke-width="4"/><path d="M-30,-8 L30,-8 L26,40 Q24,50 12,50 L-12,50 Q-24,50 -26,40Z" fill="#b5651d"/>`;
  const nar = mk('g', {}, q('.va')); mediaNaranja(nar, 0, 0, 62);
  const jar = mk('g', {}, q('.va')); jar.innerHTML = `<path d="M-50,-70 L50,-70 L44,60 Q42,72 30,72 L-30,72 Q-42,72 -44,60Z" fill="rgba(255,255,255,.3)" stroke="#fff" stroke-width="4"/><path d="M-46,-10 L46,-10 L44,60 Q42,70 30,70 L-30,70 Q-42,70 -44,60Z" fill="#c9883c"/><path d="M50,-50 q30,10 0,50" fill="none" stroke="#fff" stroke-width="6"/>`;
  const ev = [...Array(3)].map(() => mk('path', {}, q('.ev')));
  const W = [[vaso, .02, .34, '#b5651d'], [nar, .4, .6, '#ffb347'], [jar, .6, .86, '#c9883c']];
  return (lt, D, t) => {
    enter(svg, lt);
    const f = lt / D; let ch = null;
    W.forEach(([g, a, b, col], i) => { const kin = eOut(clamp((f - a) / .06)), kout = clamp((f - b + .05) / .05), on = kin * (1 - kout);
      const x = 380 + 120, y = 60; g.setAttribute('transform', `translate(${x + (1 - kin) * 260},${y - 10 * on}) rotate(${-35 * on})${i === 1 ? ` scale(${1 - .12 * Math.abs(Math.sin(t * 8)) * on},1)` : ''}`);
      g.setAttribute('opacity', on); if (on > .7) ch = col });
    q('.ch').setAttribute('d', 'M450,110 L440,290'); q('.ch').setAttribute('stroke', ch || 'none'); q('.ch').setAttribute('opacity', ch ? .95 : 0);
    // el alcohol se evapora: vapor sobre el cazo tras el coñac
    const ke = clamp((f - .12) / .08) * (1 - clamp((f - .34) / .08));
    ev.forEach((pp, i) => { pp.setAttribute('d', steamD(260 + i * 90, 250, i, t, 140)); pp.setAttribute('opacity', (.3 + .1 * Math.sin(t * 2 + i)) * ke); pp.setAttribute('stroke-width', 12 + i * 3) });
    const km = eInOut(clamp((f - .38) / .5));
    C.col(hexMix('#e39a3a', '#f2a440', km), hexMix('#9a5418', '#c0661c', km));
    let d = ''; const rot = t * 2; for (let a = 0; a < 4 * 6.28; a += .25) { const r = 8 + a * 6; d += (a ? ' L' : 'M') + (Math.cos(a + rot) * r).toFixed(1) + ',' + (Math.sin(a + rot) * r).toFixed(1) }
    swirl.setAttribute('d', d); swirl.setAttribute('opacity', km);
  };
};

// paso 7: secar con papel y marcar a la plancha por las dos caras
ILL.plancha = (box, o) => {
  const T = o.top || 800;
  box.innerHTML = `<svg viewBox="0 0 900 560" style="position:absolute;left:90px;top:${T}px;width:900px;height:560px;overflow:visible">
  <g class="st" fill="none" stroke="#ffe9cf" stroke-linecap="round"></g>
  <rect x="80" y="300" width="740" height="56" rx="14" fill="#2b2b30" stroke="#111" stroke-width="5"/>
  <path d="M120,306 L780,306" stroke="#4a4a52" stroke-width="6"/>
  <g class="fg"></g><g class="pr"></g>
  <g class="pa"><rect x="-130" y="-20" width="260" height="40" rx="6" fill="#ffffff" stroke="#d9d4cc" stroke-width="4"/>
  <path d="M-110,-6 L110,-6 M-110,8 L110,8" stroke="#ece6dc" stroke-width="3"/></g></svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s);
  const fl = fuego(q('.fg'), 450, 360, 8, 70);
  const P = presa(q('.pr'), { w: 400, h: 170, c: 1 });
  const shine = [...Array(4)].map((_, i) => mk('ellipse', { cx: -120 + i * 80, cy: -40 + (i % 2) * 30, rx: 26, ry: 6, fill: '#fff6b0', opacity: .7 }, P.g));
  const st = [...Array(4)].map(() => mk('path', {}, q('.st')));
  return (lt, D, t) => {
    enter(svg, lt); fl(t);
    const f = lt / D;
    // 0–0,3: secado (encima de la tabla, fuera de la plancha); luego baja a la plancha
    const kpat = clamp((f - .05) / .22), pd = Math.abs(Math.sin(kpat * Math.PI * 2));
    q('.pa').setAttribute('transform', `translate(450,${lerp(60, 120, pd)})`); q('.pa').setAttribute('opacity', kpat > 0 && kpat < 1 ? 1 : 0);
    shine.forEach((s, i) => s.setAttribute('opacity', .7 * (1 - clamp(kpat * 1.3 - i * .1))));
    const kd = eInOut(clamp((f - .3) / .08));
    const flip = clamp((f - .62) / .08), sy = Math.cos(flip * Math.PI);
    P.g.setAttribute('transform', `translate(450,${lerp(200, 216, kd) - Math.sin(flip * Math.PI) * 90}) scale(1,${Math.max(.3, Math.abs(sy))})`);
    const s1 = clamp((f - .34) / .25), s2 = clamp((f - .7) / .2);
    P.set(1, flip < .5 ? s1 * .9 : .9 * s2 + .1, flip < .5 ? s1 * .8 : s2 * .8);
    const heat = kd * (f < .95 ? 1 : 0);
    st.forEach((pp, i) => { pp.setAttribute('d', steamD(300 + i * 100, 150, i, t, 110)); pp.setAttribute('opacity', (.2 + .08 * Math.sin(t * 2 + i)) * heat); pp.setAttribute('stroke-width', 10 + i * 3) });
  };
};

// paso 8: reposo de 3 min, rodajas no muy gruesas intercaladas con gajos y la salsa por encima
ILL.emplata = (box, o) => {
  const id = ++uid, T = o.top || 880;
  box.innerHTML = `<svg viewBox="0 0 900 520" style="position:absolute;left:90px;top:${T}px;width:900px;height:520px;overflow:visible">
  <defs><radialGradient id="ep${id}" cx=".5" cy=".4" r=".6"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e6ddd0"/></radialGradient>
  <radialGradient id="es${id}" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="${SALSA[0]}"/><stop offset="1" stop-color="${SALSA[1]}"/></radialGradient></defs>
  <ellipse cx="420" cy="330" rx="400" ry="160" fill="rgba(0,0,0,.3)"/>
  <ellipse cx="420" cy="310" rx="390" ry="155" fill="#1f5a44"/><ellipse cx="420" cy="306" rx="366" ry="138" fill="url(#ep${id})"/>
  <g class="sl"></g><path class="sa" fill="none" stroke="url(#es${id})" stroke-width="26" stroke-linecap="round" stroke-linejoin="round" opacity=".92"/>
  <g class="gl"></g>
  <g class="cazo"><circle r="70" fill="#a9b0b6" stroke="#5d646a" stroke-width="5"/><circle r="56" fill="${SALSA[0]}"/><rect x="62" y="-12" width="120" height="24" rx="12" fill="#2b2b30"/></g>
  <g class="ov"></g></svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s);
  const xs = [150, 230, 310, 390, 470, 550, 630];
  const items = xs.map((x, i) => ({ x, y: 310 - Math.sin(i / 6 * Math.PI) * 30, i, rod: i % 2 === 0 }));
  items.filter(it => it.rod).forEach(it => it.g = rodaja(q('.sl'), 74, it.i));
  items.filter(it => !it.rod).forEach(it => it.g = gajo(q('.sl'), 0, 0, 1.15, 0));
  const sauceD = 'M140,300 Q230,270 310,292 T470,290 T640,296';
  q('.sa').setAttribute('d', sauceD); const L = 560; q('.sa').setAttribute('stroke-dasharray', L);
  const gl = [[220, 290], [380, 286], [540, 292]].map(([x, y]) => mk('ellipse', { cx: x, cy: y, rx: 14, ry: 4, fill: '#fff', opacity: 0 }, q('.gl')));
  const d1 = dialPN(q('.ov'), 790, 90, '3', 'min');
  return (lt, D, t) => {
    enter(svg, lt);
    const f = lt / D;
    d1(clamp(f / .18), f < .24 ? eBack(p(lt, 0, .4)) : 1 - eInOut(clamp((f - .24) / .06)));
    items.forEach(it => { const a = it.rod ? .22 + (it.i / 2) * .07 : .45 + ((it.i - 1) / 2) * .05, k = eBack(clamp((f - a) / .06));
      const extra = it.rod ? ` rotate(${-12 + it.i * 4})` : ` rotate(${-10 + it.i * 3})`;
      it.g.setAttribute('transform', `translate(${it.x},${it.y - (1 - k) * 40})${extra} scale(${(it.rod ? 1 : 1.15) * Math.max(.01, k)})`); it.g.setAttribute('opacity', clamp(k * 2)) });
    const ks = clamp((f - .64) / .22);
    q('.sa').setAttribute('stroke-dashoffset', L * (1 - ks));
    const on = ks > 0 && ks < 1; const cx = 140 + ks * 500;
    q('.cazo').setAttribute('transform', `translate(${cx + 40},${120}) rotate(-20)`); q('.cazo').setAttribute('opacity', on ? 1 : 0);
    gl.forEach((g, i) => g.setAttribute('opacity', clamp((ks - .3) * 2) * (.2 + .5 * Math.abs(Math.sin(t * 1.8 + i * 1.4)))));
  };
};
