// Extra 18 · Besugo al horno — ilustraciones y fondo propios.
// Mismo formato que los días 7–10, el pulpo, el pollo y la presa: escenas estándar del motor (hook, ingredients, step, timeline, outro).
// Regla de esta pieza: ninguna animación (vapor, chorros, cuchillo, tenedor, salpicaduras) pasa por encima de un texto:
// todo nace y muere dentro de la caja de la ilustración, por debajo de títulos y chips, y las cifras de las esferas
// solo aparecen cuando no hay nada moviéndose en su sitio.
// Se ejecuta dentro de engine.html con acceso a sus helpers (mk, div, pop, p, lerp, eBack, eOut, eInOut, rnd, hexMix, steamD…)

const MAR = '#0f2438', CORAL = '#FF9468', CREMA = '#F6EFE6', TINTA = '#0b1b2b';
const PIEL = ['#e2584a', '#a8481f'], CARNE = ['#f7ece3', '#efc184'];   // crudo / asado
const PAT = ['#f3e4ad', '#e7ad4c'], AJO = ['#fbf3df', '#d9993c'], GUIN = '#c8261f', PEREJIL = '#3f8a3a';

// ---- fondo: luces de puerto desenfocadas, frías y cálidas ----
const DECO = document.getElementById('deco');
const luces = [...Array(11)].map((_, i) => { const s = 170 + rnd() * 250, c = ['#FF9468', '#5aa6d6', '#ffd29a', '#2f6f9e'][i % 4];
  return { d: div('luceBH', null, `width:${s}px;height:${s}px;background:${c}`, DECO), x: rnd() * 1080, y: rnd() * 1920, s, ph: rnd() * 6.28 } });
window.ON_RENDER = t => { for (const l of luces) {
  l.d.style.transform = `translate(${l.x - l.s / 2 + Math.sin(t * .2 + l.ph) * 38}px,${l.y - l.s / 2 + Math.cos(t * .17 + l.ph) * 30}px)`;
  l.d.style.opacity = .09 + .04 * Math.sin(t * .9 + l.ph) } };

const okSVG = `<g class="ok" opacity="0"><circle r="56" fill="#2f9a55" stroke="${CREMA}" stroke-width="8"/><path d="M-24,2 L-6,22 L28,-20" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const entra = (svg, lt, dy = 70) => { svg.style.opacity = clamp(p(lt, 0, .2)); svg.style.transform = `translateY(${(1 - eBack(p(lt, 0, .5))) * dy}px)` };

// ---- piezas sueltas ----
function patata(parent, x, y, r, rot = 0) {
  const g = mk('g', { transform: `translate(${x},${y}) rotate(${rot})` }, parent);
  const a = mk('ellipse', { rx: r, ry: r * .72, 'stroke-width': 3 }, g);
  const b = mk('ellipse', { cx: -r * .15, cy: -r * .12, rx: r * .55, ry: r * .32, fill: '#fff', opacity: .25 }, g);
  return { g, set(k) { a.setAttribute('fill', hexMix(PAT[0], PAT[1], k)); a.setAttribute('stroke', hexMix('#d8c27e', '#a8661c', k)) } };
}
function ajo(parent, x, y, s = 1, rot = 0) {
  const g = mk('g', { transform: `translate(${x},${y}) rotate(${rot}) scale(${s})` }, parent);
  const a = mk('ellipse', { rx: 15, ry: 10, 'stroke-width': 2.5 }, g);
  return { g, set(k) { a.setAttribute('fill', hexMix(AJO[0], AJO[1], k)); a.setAttribute('stroke', hexMix('#e0d2b0', '#9a5f1c', k)) } };
}
function guindilla(parent, x, y, s = 1) {
  const g = mk('g', { transform: `translate(${x},${y}) scale(${s})` }, parent);
  mk('circle', { r: 10, fill: 'none', stroke: GUIN, 'stroke-width': 6 }, g); mk('circle', { r: 2.5, fill: '#f2d36b' }, g); return g;
}
function hoja(parent, x, y, s = 1, rot = 0) {
  const g = mk('g', { transform: `translate(${x},${y}) rotate(${rot}) scale(${s})` }, parent);
  mk('path', { d: 'M0,0 Q10,-14 22,-4 Q14,4 22,14 Q8,16 0,0Z', fill: PEREJIL, stroke: '#2a6128', 'stroke-width': 2 }, g); return g;
}
// cama de patatas (y cebolleta) dentro de una elipse; set(k) dora
function cama(parent, cx, cy, rx, ry, n = 26, r = 46, cebolla = true) {
  const g = mk('g', {}, parent), ps = [];
  for (let i = 0; i < n; i++) { const a = i * 2.39996, rr = Math.sqrt((i + .5) / n);
    ps.push(patata(g, cx + Math.cos(a) * rr * (rx - r * .6), cy + Math.sin(a) * rr * (ry - r * .4), r * (.85 + rnd() * .25), rnd() * 180)) }
  const ceb = [];
  if (cebolla) for (let i = 0; i < 16; i++) { const a = rnd() * 6.28, rr = Math.sqrt(rnd()) * .85, x = cx + Math.cos(a) * rr * rx, y = cy + Math.sin(a) * rr * ry;
    ceb.push(mk('path', { d: `M${x - 18},${y} Q${x},${y - 10} ${x + 18},${y}`, fill: 'none', 'stroke-width': 5, 'stroke-linecap': 'round' }, g)) }
  return { g, ps, set(k) { ps.forEach(P => P.set(k)); ceb.forEach(c => c.setAttribute('stroke', hexMix('#eef0d8', '#c98d3a', k))) } };
}

// ---- BESUGO ABIERTO (como un libro), visto desde arriba: cabeza a la izquierda, cola a la derecha. set(asado 0..1) ----
function besugoAbierto(parent, x, y, s = 1) {
  const g = mk('g', { transform: `translate(${x},${y}) scale(${s})` }, parent);
  mk('ellipse', { cx: 10, cy: 118, rx: 210, ry: 18, fill: 'rgba(0,0,0,.25)' }, g);
  const skin = mk('path', { d: 'M-212,0 C-202,-72 -122,-122 -20,-122 C80,-120 150,-72 170,-22 L232,-74 Q222,0 232,74 L170,22 C150,72 80,120 -20,122 C-122,122 -202,72 -212,0Z', 'stroke-width': 5, 'stroke-linejoin': 'round' }, g);
  const flesh = mk('path', { d: 'M-160,0 C-150,-62 -100,-104 -20,-104 C70,-102 132,-62 152,-14 L152,14 C132,62 70,102 -20,104 C-100,104 -150,62 -160,0Z' }, g);
  const spine = mk('g', { stroke: '#d9d4cc', 'stroke-linecap': 'round', fill: 'none' }, g);
  mk('path', { d: 'M-150,0 L150,0', 'stroke-width': 12 }, spine);
  for (let k = 0; k < 9; k++) { const xx = -120 + k * 30; mk('path', { d: `M${xx},0 Q${xx + 14},-46 ${xx + 26},-${80 - Math.abs(k - 3) * 7} M${xx},0 Q${xx + 14},46 ${xx + 26},${80 - Math.abs(k - 3) * 7}`, 'stroke-width': 4, opacity: .7 }, spine) }
  // cabeza partida: un ojo arriba y otro abajo
  [-1, 1].forEach(sg => { mk('circle', { cx: -182, cy: sg * 34, r: 13, fill: '#f4f1ea', stroke: '#555', 'stroke-width': 2 }, g); mk('circle', { cx: -184, cy: sg * 34, r: 6, fill: '#161616' }, g) });
  const tost = mk('g', {}, g);
  for (let k = 0; k < 22; k++) mk('ellipse', { cx: -130 + rnd() * 260, cy: (rnd() - .5) * 170, rx: 8 + rnd() * 12, ry: 4 + rnd() * 6, fill: '#b8692a' }, tost);
  const brillo = mk('ellipse', { cx: -40, cy: -60, rx: 90, ry: 16, fill: '#fff', opacity: .18 }, g);
  return { g, set(k) {
    skin.setAttribute('fill', hexMix(PIEL[0], PIEL[1], k)); skin.setAttribute('stroke', hexMix('#9e2f24', '#5e2a0e', k));
    flesh.setAttribute('fill', hexMix(CARNE[0], CARNE[1], k)); tost.setAttribute('opacity', k * .35); spine.setAttribute('opacity', 1 - k * .25) } };
}

// ---- BESUGO ENTERO de perfil (crudo): rojo arriba, plateado abajo, ojo grande y la mancha oscura tras la agalla ----
function besugoEntero(parent, x, y, s = 1) {
  const id = ++uid, g = mk('g', { transform: `translate(${x},${y}) scale(${s})` }, parent);
  const defs = mk('defs', {}, g);
  defs.innerHTML = `<linearGradient id="bg${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9483d"/><stop offset=".45" stop-color="#f09a86"/><stop offset="1" stop-color="#f4e2dc"/></linearGradient>`;
  mk('path', { d: 'M-70,-106 L-56,-150 L-36,-112 L-16,-156 L4,-114 L26,-152 L44,-110 L66,-140 L82,-98 L104,-118 L114,-80Z', fill: '#c9443a', stroke: '#8f2a22', 'stroke-width': 3, 'stroke-linejoin': 'round' }, g);
  mk('path', { d: 'M-200,10 C-190,-60 -120,-110 -10,-110 C90,-108 150,-60 170,-18 L236,-64 Q226,0 236,64 L170,18 C150,60 90,100 -10,100 C-120,100 -190,70 -200,10Z', fill: `url(#bg${id})`, stroke: '#9e2f24', 'stroke-width': 5, 'stroke-linejoin': 'round' }, g);
  for (let r = 0; r < 4; r++) mk('path', { d: `M-90,${-70 + r * 34} Q30,${-80 + r * 36} 160,${-20 + r * 12}`, fill: 'none', stroke: '#fff', 'stroke-width': 2, opacity: .25 }, g);
  const agalla = mk('path', { d: 'M-118,-70 Q-96,-5 -120,62', fill: 'none', stroke: '#b3241c', 'stroke-width': 9, 'stroke-linecap': 'round' }, g);
  mk('circle', { cx: -92, cy: -48, r: 14, fill: '#3a1f22' }, g);                // la mancha del besugo
  mk('circle', { cx: -152, cy: -22, r: 26, fill: '#f6f3ec', stroke: '#7a2a22', 'stroke-width': 3 }, g);
  mk('circle', { cx: -154, cy: -22, r: 15, fill: '#111' }, g);
  const ojo = mk('circle', { cx: -160, cy: -29, r: 6, fill: '#fff' }, g);
  mk('path', { d: 'M-200,10 Q-188,22 -176,18', fill: 'none', stroke: '#7a2a22', 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
  return { g, agalla, ojo };
}

// ---- esfera con cifra (Inter 800) ----
function dialBH(g, x, y, big, small) {
  const G = mk('g', {}, g);
  mk('circle', { r: 100, fill: CREMA, stroke: TINTA, 'stroke-width': 7 }, G);
  mk('circle', { r: 82, fill: 'none', stroke: 'rgba(11,27,43,.12)', 'stroke-width': 12 }, G);
  const arc = mk('circle', { r: 82, fill: 'none', stroke: '#d9553a', 'stroke-width': 12, 'stroke-linecap': 'round', transform: 'rotate(-90)' }, G);
  const tb = mk('text', { y: small ? 10 : 20, 'text-anchor': 'middle', style: `font:800 ${big.length > 3 ? 54 : 66}px Inter;fill:${TINTA};letter-spacing:-2px` }, G); tb.textContent = big;
  if (small) { const ts = mk('text', { y: 50, 'text-anchor': 'middle', style: `font:800 30px Inter;fill:#c2452c` }, G); ts.textContent = small }
  return (k, sc) => { arc.setAttribute('stroke-dasharray', `${(515 * clamp(k)).toFixed(1)} 515`); G.setAttribute('transform', `translate(${x},${y}) scale(${Math.max(sc, .001)})`); G.setAttribute('opacity', clamp(sc * 2)) };
}

// ---- fuente de servir con la cama de patatas, el besugo asado y (opcional) el refrito por encima ----
function fuenteBH(svg, o = {}) {
  const id = ++uid, cx = o.cx || 450, cy = o.cy || 380;
  const defs = mk('defs', {}, svg);
  defs.innerHTML = `<radialGradient id="fu${id}" cx=".5" cy=".4" r=".65"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e4ddd2"/></radialGradient>
  <radialGradient id="ac${id}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd76a" stop-opacity=".55"/><stop offset="1" stop-color="#e0a030" stop-opacity="0"/></radialGradient>`;
  mk('ellipse', { cx, cy: cy + 30, rx: 440, ry: 250, fill: 'rgba(0,0,0,.35)' }, svg);
  mk('ellipse', { cx, cy, rx: 430, ry: 240, fill: '#2f6f9e' }, svg);
  mk('ellipse', { cx, cy: cy - 4, rx: 410, ry: 224, fill: `url(#fu${id})` }, svg);
  mk('ellipse', { cx, cy: cy - 4, rx: 360, ry: 190, fill: 'none', stroke: '#9cc3dd', 'stroke-width': 4 }, svg);
  const C = cama(svg, cx, cy, 340, 168, 34, 50); C.set(1);
  const B = besugoAbierto(svg, cx + 10, cy - 10, 1.18); B.set(1);
  const ref = mk('g', {}, svg);
  const aceite = mk('ellipse', { cx: cx + 10, cy: cy - 10, rx: 250, ry: 130, fill: `url(#ac${id})`, opacity: 0 }, ref);
  const bits = [];
  for (let i = 0; i < 16; i++) { const a = rnd() * 6.28, rr = Math.sqrt(rnd()) * .85, x = cx + 10 + Math.cos(a) * rr * 200, y = cy - 10 + Math.sin(a) * rr * 100;
    const A = ajo(ref, x, y, .95, rnd() * 180); A.set(.85); bits.push({ g: A.g, x, y }) }
  for (let i = 0; i < 9; i++) { const a = rnd() * 6.28, rr = Math.sqrt(rnd()) * .85, x = cx + 10 + Math.cos(a) * rr * 200, y = cy - 10 + Math.sin(a) * rr * 100; bits.push({ g: guindilla(ref, x, y, .9), x, y }) }
  const hojas = [[cx - 300, cy + 60, -30], [cx - 270, cy + 100, 20], [cx + 300, cy - 120, 40], [cx + 330, cy - 80, -10], [cx - 40, cy - 60, 0], [cx + 90, cy + 50, 60]].map(([x, y, r]) => hoja(svg, x, y, 1.5, r));
  const glints = [[cx - 80, cy - 70], [cx + 60, cy - 40], [cx + 140, cy + 30], [cx - 20, cy + 50]].map(([x, y]) => mk('ellipse', { cx: x, cy: y, rx: 16, ry: 5, fill: '#fff', opacity: 0 }, svg));
  return { C, B, aceite, bits, hojas, glints, cx, cy };
}

// gancho: la fuente terminada, completa desde el fotograma 0: patatas panadera, besugo abierto y el refrito por encima
ILL.fuente = (box, o) => {
  const T = o.top || 660;
  box.innerHTML = `<svg viewBox="0 0 900 720" style="position:absolute;left:90px;top:${T}px;width:900px;height:720px;overflow:visible;transform-origin:50% 55%">
  <g class="st" fill="none" stroke="#ffe9cf" stroke-linecap="round"></g></svg>`;
  const svg = box.firstChild, F = fuenteBH(svg, { cx: 450, cy: 420 });
  F.aceite.setAttribute('opacity', 1);
  const st = [...Array(3)].map(() => mk('path', {}, svg.querySelector('.st')));
  return (lt, D, t) => {
    svg.style.opacity = 1; svg.style.transform = `scale(${lerp(1, 1.06, p(lt, 0, 6))})`;
    st.forEach((pp, i) => { pp.setAttribute('d', steamD(330 + i * 110, 300, i, t, 140)); pp.setAttribute('opacity', .15 + .07 * Math.sin(t * 1.3 + i)); pp.setAttribute('stroke-width', 12 + i * 3) });
    F.glints.forEach((g, i) => g.setAttribute('opacity', .2 + .55 * Math.abs(Math.sin(t * 1.8 + i * 1.4))));
    F.bits.forEach((b, i) => b.g.setAttribute('transform', `translate(${b.x},${b.y + Math.sin(t * 6 + i) * 1.5})`));
  };
};

// primero, en la pescadería: besugo entero (ojos brillantes, agallas rojas) → limpio y abierto como un libro
ILL.pescadero = (box, o) => {
  const T = o.top || 760;
  box.innerHTML = `<svg viewBox="0 0 900 600" style="position:absolute;left:90px;top:${T}px;width:900px;height:600px;overflow:visible">
  <g class="en"></g><g class="esc"></g><g class="ri"></g>
  <path class="arr" d="M420,420 L480,420 M462,402 L482,420 L462,438" fill="none" stroke="${CORAL}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
  <g class="ab"></g><g transform="translate(800,520)">${okSVG}</g></svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s);
  const E = besugoEntero(q('.en'), 260, 190, 1.1);
  // anillos que señalan el ojo y la agalla (sin texto: los chips de arriba lo dicen)
  const r1 = mk('circle', { cx: 260 - 152 * 1.1, cy: 190 - 22 * 1.1, r: 44, fill: 'none', stroke: '#ffe08a', 'stroke-width': 7 }, q('.ri'));
  const r2 = mk('ellipse', { cx: 260 - 112 * 1.1, cy: 190, rx: 34, ry: 92, fill: 'none', stroke: '#ffe08a', 'stroke-width': 7 }, q('.ri'));
  const esc = [...Array(14)].map(() => ({ c: mk('ellipse', { rx: 9, ry: 6, fill: '#e8eef2', stroke: '#9fb3c2', 'stroke-width': 2 }, q('.esc')), x: 160 + rnd() * 300, y: 120 + rnd() * 140, vx: (rnd() - .3) * 160, vy: -60 - rnd() * 80 }));
  const A = besugoAbierto(q('.ab'), 690, 420, .82); A.set(0);
  return (lt, D, t) => {
    entra(svg, lt);
    const f = lt / D;
    const k1 = clamp((f - .12) / .1) * (1 - clamp((f - .3) / .06)), k2 = clamp((f - .22) / .1) * (1 - clamp((f - .4) / .06));
    r1.setAttribute('opacity', k1); r1.setAttribute('r', 40 + 6 * Math.sin(t * 6));
    r2.setAttribute('opacity', k2); r2.setAttribute('rx', 32 + 5 * Math.sin(t * 6));
    E.ojo.setAttribute('opacity', .6 + .4 * Math.abs(Math.sin(t * 3)));
    E.agalla.setAttribute('stroke', hexMix('#b3241c', '#ff3b2e', k2));
    // escamas fuera
    esc.forEach((e, i) => { const k = clamp((f - .55 - i * .006) / .12); e.c.setAttribute('opacity', k > 0 && k < 1 ? 1 - k : 0);
      e.c.setAttribute('transform', `translate(${e.x + e.vx * k},${e.y + e.vy * k + 200 * k * k}) rotate(${k * 300})`) });
    // el entero se aparta y aparece abierto
    const ka = eInOut(clamp((f - .68) / .12));
    E.g.setAttribute('transform', `translate(${lerp(260, 230, ka)},${lerp(190, 150, ka)}) scale(${lerp(1.1, .72, ka)})`);
    E.g.setAttribute('opacity', 1 - .35 * ka);
    q('.arr').setAttribute('opacity', clamp((f - .7) / .05));
    const kb = eBack(clamp((f - .73) / .09)); A.g.setAttribute('transform', `translate(690,400) scale(${.82 * lerp(.4, 1, kb)})`); A.g.setAttribute('opacity', clamp(kb * 2));
    const ko = eBack(clamp((f - .87) / .07)); q('.ok').setAttribute('opacity', clamp(ko * 2)); q('.ok').setAttribute('transform', `scale(${Math.max(ko, .001)})`);
  };
};

// paso 1: la tabla. Patata en lonchas de 1 cm (con su regla), cebolleta en juliana y ajos laminados
ILL.tabla = (box, o) => {
  const T = o.top || 860;
  box.innerHTML = `<svg viewBox="0 0 900 540" style="position:absolute;left:90px;top:${T}px;width:900px;height:540px;overflow:visible">
  <rect x="30" y="40" width="840" height="470" rx="40" fill="#c08a52" stroke="#7a4f22" stroke-width="6"/>
  <rect x="56" y="62" width="788" height="426" rx="28" fill="none" stroke="#d6a56c" stroke-width="3"/>
  <g class="pa"></g><g class="sl"></g><g class="ce"></g><g class="aj"></g>
  <g class="re" opacity="0"><path d="M150,300 L150,326 L222,326 L222,300" fill="none" stroke="${TINTA}" stroke-width="6" stroke-linejoin="round"/>
  <rect x="112" y="340" width="150" height="66" rx="33" fill="${CREMA}" stroke="${TINTA}" stroke-width="4"/>
  <text x="187" y="388" text-anchor="middle" style="font:800 40px Inter;fill:${TINTA};letter-spacing:-1px">1 cm</text></g>
  <g class="kn"><path d="M0,-130 L0,40 Q-44,24 -48,-130Z" fill="#e5eaee" stroke="#6f7a82" stroke-width="4"/><rect x="-32" y="-226" width="28" height="98" rx="10" fill="#2a1a12"/></g></svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s);
  // patata entera (pelada) que se va acortando a medida que salen lonchas gruesas
  const pat = mk('rect', { x: 380, y: 130, width: 300, height: 150, rx: 70, fill: PAT[0], stroke: '#d8c27e', 'stroke-width': 4 }, q('.pa'));
  const N = 5, sl = [...Array(N)].map((_, i) => { const g = mk('g', {}, q('.sl')); mk('rect', { x: -36, y: -74, width: 72, height: 148, rx: 30, fill: PAT[0], stroke: '#d8c27e', 'stroke-width': 4 }, g);
    mk('ellipse', { cx: -6, cy: -20, rx: 16, ry: 40, fill: '#fff', opacity: .3 }, g); return g });
  const ce = [...Array(12)].map((_, i) => mk('path', { d: `M${560 + (i % 6) * 40},${340 + Math.floor(i / 6) * 22} l${90},${-14}`, stroke: i % 3 ? '#eef0d8' : '#8fbf5a', 'stroke-width': 7, 'stroke-linecap': 'round', opacity: 0 }, q('.ce')));
  const aj = [...Array(9)].map((_, i) => { const A = ajo(q('.aj'), 380 + (i % 5) * 40, 380 + Math.floor(i / 5) * 40, 1.05, i * 37); A.set(0); A.g.setAttribute('opacity', 0); return A.g });
  return (lt, D, t) => {
    entra(svg, lt);
    const f = lt / D, kc = clamp((f - .2) / .28), n = Math.min(N, Math.floor(kc * N + 1e-6));
    pat.setAttribute('x', 380 + n * 46); pat.setAttribute('width', Math.max(0, 300 - n * 46)); pat.setAttribute('opacity', n >= N ? 0 : 1);
    sl.forEach((g, i) => { const on = i < n; g.setAttribute('opacity', on ? 1 : 0); g.setAttribute('transform', `translate(${186 + (i - 0) * 0},${200}) translate(${i * 0},0)`);
      g.setAttribute('transform', `translate(${110 + i * 74},${200}) rotate(${i ? -6 + i * 3 : 0})`) });
    // la primera loncha se queda quieta en (110…) y la regla aparece debajo cuando el cuchillo ya se ha ido
    q('.re').setAttribute('opacity', clamp((f - .5) / .05));
    const kx = 380 + Math.min(n, N - 1) * 46, loc = (kc * N) % 1;
    q('.kn').setAttribute('transform', `translate(${kx + 30},${lerp(150, 230, Math.sin(clamp(loc) * Math.PI))})`); q('.kn').setAttribute('opacity', f > .18 && kc < 1 ? 1 : 0);
    ce.forEach((c, i) => c.setAttribute('opacity', clamp((f - .54 - i * .012) / .04)));
    aj.forEach((g, i) => { const k = eBack(clamp((f - .74 - i * .015) / .06)); g.setAttribute('opacity', clamp(k * 2)) });
  };
};

// paso 2: sartén con aceite: patatas, cebolleta y ajo a fuego medio; se doran; esfera de 15 min
ILL.sarten = (box, o) => {
  const id = ++uid, T = o.top || 830;
  box.innerHTML = `<svg viewBox="0 0 900 560" style="position:absolute;left:90px;top:${T}px;width:900px;height:560px;overflow:visible">
  <defs><radialGradient id="sg${id}" cx=".5" cy=".5" r=".55"><stop offset="0" stop-color="#2b2b2e"/><stop offset=".85" stop-color="#1a1a1c"/><stop offset="1" stop-color="#3a3a3e"/></radialGradient>
  <radialGradient id="so${id}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#e8b84a" stop-opacity=".45"/><stop offset="1" stop-color="#e8b84a" stop-opacity="0"/></radialGradient>
  <clipPath id="sc${id}"><ellipse cx="350" cy="320" rx="290" ry="200"/></clipPath></defs>
  <g class="sm" fill="none" stroke="#c9c2bb" stroke-linecap="round"></g>
  <rect x="610" y="290" width="270" height="52" rx="26" fill="#141416" transform="rotate(-8 610 310)"/>
  <ellipse cx="350" cy="330" rx="330" ry="225" fill="#0e0e10"/><ellipse cx="350" cy="320" rx="305" ry="205" fill="url(#sg${id})"/>
  <ellipse cx="350" cy="320" rx="285" ry="190" fill="url(#so${id})"/>
  <g clip-path="url(#sc${id})" class="in"></g><g class="ov"></g></svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s);
  const C = cama(q('.in'), 350, 320, 270, 175, 22, 48); C.set(0);
  const aj = [...Array(8)].map((_, i) => { const A = ajo(q('.in'), 200 + rnd() * 300, 220 + rnd() * 200, 1, rnd() * 180); A.set(0); return A });
  const sm = [...Array(3)].map(() => mk('path', {}, q('.sm')));
  const d1 = dialBH(q('.ov'), 790, 120, '15', 'min');
  return (lt, D, t) => {
    entra(svg, lt);
    const k = eInOut(p(lt, D * .1, D * .75));
    C.set(k * .75); aj.forEach(A => A.set(k * .5));
    C.ps.forEach((P, i) => P.g.setAttribute('opacity', 1));
    C.g.setAttribute('transform', `translate(0,${Math.sin(t * 14) * 1.2})`);
    sm.forEach((pp, i) => { pp.setAttribute('d', steamD(250 + i * 100, 170, i, t * 1.3, 150)); pp.setAttribute('opacity', (.12 + .06 * Math.sin(t * 2 + i)) * clamp(p(lt, D * .15, 1))); pp.setAttribute('stroke-width', 16 + i * 4) });
    d1(p(lt, D * .5, D * .4), eBack(p(lt, D * .46, .4)));
  };
};

// paso 3: las patatas pasan de la sartén a la placa de horno y se extienden; esfera de 200 °C
ILL.placa = (box, o) => {
  const T = o.top || 830;
  box.innerHTML = `<svg viewBox="0 0 900 560" style="position:absolute;left:90px;top:${T}px;width:900px;height:560px;overflow:visible">
  <path d="M60,250 L840,250 L800,530 L100,530Z" fill="#3a3f46" stroke="#1d2126" stroke-width="6" stroke-linejoin="round"/>
  <path d="M90,270 L810,270 L776,508 L124,508Z" fill="#545b64"/>
  <g class="pt"></g><g class="sa"></g><g class="ov"></g></svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s);
  // sartén arriba a la izquierda que se inclina y vacía
  const sa = q('.sa'); sa.innerHTML = `<ellipse cx="0" cy="0" rx="150" ry="70" fill="#1a1a1c" stroke="#0e0e10" stroke-width="8"/><rect x="-330" y="-16" width="190" height="32" rx="16" fill="#141416"/>`;
  const dest = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 8; c++) dest.push([150 + c * 86 + (r % 2) * 40 - (r === 1 ? 20 : 0), 310 + r * 72]);
  const ps = dest.map(([x, y], i) => { const P = patata(q('.pt'), 0, 0, 46, rnd() * 180); P.set(.72); return { P, x, y, i } });
  const d1 = dialBH(q('.ov'), 790, 110, '200', '°C');
  return (lt, D, t) => {
    entra(svg, lt);
    const f = lt / D, kt = eInOut(clamp((f - .08) / .12)) * (1 - eInOut(clamp((f - .5) / .1)));
    sa.setAttribute('transform', `translate(${lerp(300, 330, kt)},${lerp(110, 140, kt)}) rotate(${kt * 28})`); sa.setAttribute('opacity', 1 - clamp((f - .52) / .08));
    ps.forEach(({ P, x, y, i }) => { const at = .14 + i * .012, k = eOut(clamp((f - at) / .12));
      const sx = 330 + ((i * 37) % 120) - 60, sy = 160;
      P.g.setAttribute('transform', `translate(${lerp(sx, x, k)},${lerp(sy, y, k) - Math.sin(k * Math.PI) * 60}) rotate(${i * 47 + k * 90})`); P.g.setAttribute('opacity', f > at ? 1 : 0) });
    d1(p(lt, D * .62, D * .3), eBack(p(lt, D * .6, .4)));
  };
};

// paso 4: salpimentar el besugo abierto, colocarlo sobre las patatas y regarlo con aceite
ILL.encima = (box, o) => {
  const id = ++uid, T = o.top || 860;
  box.innerHTML = `<svg viewBox="0 0 900 540" style="position:absolute;left:90px;top:${T}px;width:900px;height:540px;overflow:visible">
  <defs><clipPath id="ec${id}"><rect x="0" y="-200" width="900" height="900"/></clipPath></defs>
  <path d="M40,200 L860,200 L820,520 L80,520Z" fill="#3a3f46" stroke="#1d2126" stroke-width="6" stroke-linejoin="round"/>
  <path d="M70,220 L830,220 L796,498 L104,498Z" fill="#545b64"/>
  <g class="pt"></g><g class="pe"></g><g class="sal"></g><path class="ch" fill="none" stroke="#e8c04a" stroke-width="9" stroke-linecap="round"/><g class="gl"></g></svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s);
  const C = cama(q('.pt'), 450, 360, 360, 125, 26, 44); C.set(.72);
  const B = besugoAbierto(q('.pe'), 0, 0, 1.25); B.set(0);
  const sal = [...Array(40)].map(() => ({ c: mk('circle', { r: 3.2, fill: rnd() < .55 ? '#fff' : '#2a2a2a', opacity: 0 }, q('.sal')), x: 300 + rnd() * 320, y: rnd() * 150 - 60, d: rnd() }));
  const gl = [...Array(5)].map((_, i) => mk('ellipse', { rx: 18, ry: 5, fill: '#fff', opacity: 0 }, q('.gl')));
  return (lt, D, t) => {
    entra(svg, lt);
    const f = lt / D;
    // besugo arriba, recibe sal y pimienta, y baja a la cama
    const kd = eInOut(clamp((f - .24) / .14)), bx = 460, by = lerp(10, 330, kd);
    B.g.setAttribute('transform', `translate(${bx},${by}) scale(${lerp(.95, 1.25, kd)},${lerp(.95, 1.25, kd) * lerp(.85, 1, kd)})`);
    sal.forEach(s => { const k = clamp((f - .03 - s.d * .14) / .07); const y = lerp(s.y - 120, s.y, k);
      s.c.setAttribute('cx', s.x); s.c.setAttribute('cy', y + (by - 10)); s.c.setAttribute('opacity', k > 0 ? .95 : 0) });
    // chorrito de aceite de izquierda a derecha sobre el pescado
    const ko = clamp((f - .58) / .22), on = ko > 0 && ko < 1, xo = lerp(250, 680, ko);
    q('.ch').setAttribute('d', `M${xo + 20},${120} Q${xo + 6},${220} ${xo},${310}`); q('.ch').setAttribute('opacity', on ? .95 : 0);
    gl.forEach((g, i) => { const gx = 260 + i * 95, k = clamp((xo - gx) / 40); g.setAttribute('cx', gx); g.setAttribute('cy', 320 + (i % 2 ? 30 : -30)); g.setAttribute('opacity', k * (.3 + .5 * Math.abs(Math.sin(t * 2 + i)))) });
  };
};

// paso 5: al horno a 200 °C, 20 min; luego el tenedor comprueba que la carne se separa de la espina
ILL.horno = (box, o) => {
  const id = ++uid, T = o.top || 700;
  box.innerHTML = `<svg viewBox="0 0 900 660" style="position:absolute;left:90px;top:${T}px;width:900px;height:660px;overflow:visible">
  <defs><radialGradient id="hg${id}" cx=".5" cy=".55" r=".7"><stop offset="0" stop-color="#ffb347"/><stop offset="1" stop-color="#7a2a08"/></radialGradient></defs>
  <g class="ov1">
  <rect x="20" y="60" width="620" height="520" rx="36" fill="#2b2b30" stroke="#111" stroke-width="6"/>
  <rect x="20" y="60" width="620" height="80" rx="36" fill="#3a3a40"/>
  <rect x="70" y="170" width="520" height="360" rx="26" fill="#140a06" stroke="#5a5a62" stroke-width="8"/>
  <rect class="glow" x="78" y="178" width="504" height="344" rx="20" fill="url(#hg${id})"/>
  <path class="res" d="M100,204 L560,204 M100,504 L560,504" stroke="#ff5a1f" stroke-width="10" stroke-linecap="round"/>
  <path d="M110,440 L550,440 L530,480 L130,480Z" fill="#8d939a" stroke="#4a4f55" stroke-width="5"/>
  <g class="ro"></g><rect x="100" y="88" width="140" height="22" rx="11" fill="#8d939a"/><g class="dl"></g></g>
  <g class="pl" opacity="0"><ellipse cx="450" cy="380" rx="420" ry="230" fill="#2f6f9e"/><ellipse cx="450" cy="376" rx="400" ry="214" fill="#f3efe8"/>
  <g class="pz"></g><g class="tr"></g><g class="te"></g><g transform="translate(790,110)">${okSVG}</g></g></svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s);
  const C = cama(q('.ro'), 330, 400, 200, 50, 12, 34); C.set(.75);
  const B = besugoAbierto(q('.ro'), 330, 372, .78);
  const d1 = dialBH(q('.dl'), 780, 170, '200', '°C'), d2 = dialBH(q('.dl'), 780, 430, '20', 'min');
  // fase 2: el besugo asado en el plato y el tenedor separa un trozo de carne de la espina
  const B2 = besugoAbierto(q('.pz'), 430, 380, 1.3); B2.set(1);
  const trozo = q('.tr'); mk('path', { d: 'M0,0 C20,-30 70,-34 96,-10 C110,8 90,40 50,42 C20,44 -4,24 0,0Z', fill: CARNE[1], stroke: '#c78f45', 'stroke-width': 4 }, trozo);
  for (let k = 0; k < 4; k++) mk('path', { d: `M${18 + k * 18},-14 Q${24 + k * 18},10 ${16 + k * 18},34`, fill: 'none', stroke: '#fff4dc', 'stroke-width': 3, opacity: .7 }, trozo);
  const te = q('.te'); te.innerHTML = `<rect x="-10" y="-250" width="20" height="170" rx="10" fill="#c9cfd5" stroke="#6f7a82" stroke-width="3"/>
    <path d="M-34,-90 L34,-90 L30,-70 L-30,-70Z" fill="#c9cfd5" stroke="#6f7a82" stroke-width="3"/>
    ${[-24, -8, 8, 24].map(x => `<rect x="${x - 4}" y="-74" width="8" height="74" rx="4" fill="#c9cfd5" stroke="#6f7a82" stroke-width="2"/>`).join('')}`;
  return (lt, D, t) => {
    entra(svg, lt);
    const f = lt / D, ph = clamp((f - .5) / .06);
    q('.ov1').setAttribute('opacity', 1 - ph); q('.pl').setAttribute('opacity', ph);
    const k = eInOut(p(lt, D * .05, D * .45)); B.set(lerp(.05, 1, k));
    q('.glow').setAttribute('opacity', .55 + .12 * Math.sin(t * 3)); q('.res').setAttribute('opacity', .6 + .3 * Math.sin(t * 5));
    d1(p(lt, D * .06, D * .18), eBack(p(lt, D * .04, .4))); d2(p(lt, D * .16, D * .3), eBack(p(lt, D * .14, .4)));
    // el tenedor baja, pincha y aparta la carne: se separa limpia de la espina
    const kf = eInOut(clamp((f - .58) / .1)), ks = eInOut(clamp((f - .7) / .12));
    const tx = lerp(560, 500, kf) + ks * 150, ty = lerp(120, 330, kf) + ks * 40;
    te.setAttribute('transform', `translate(${tx},${ty}) rotate(${20 + ks * 10})`); te.setAttribute('opacity', ph * (f < .92 ? 1 : 1 - clamp((f - .92) / .04)));
    trozo.setAttribute('transform', `translate(${452 + ks * 150},${300 + ks * 70}) rotate(${ks * 14})`); trozo.setAttribute('opacity', ph);
    const ko = eBack(clamp((f - .84) / .08)); q('.ok').setAttribute('opacity', clamp(ko * 2)); q('.ok').setAttribute('transform', `scale(${Math.max(ko, .001)})`);
  };
};

// cazo visto desde arriba, con aceite; devuelve sus piezas para el refrito
function cazoBH(svg, cx = 400, cy = 300, r = 200) {
  const id = ++uid;
  const defs = mk('defs', {}, svg);
  defs.innerHTML = `<radialGradient id="cz${id}" cx=".5" cy=".5" r=".5"><stop offset="0" class="c1" stop-color="#e9c15a"/><stop offset="1" class="c2" stop-color="#9c7020"/></radialGradient>
  <clipPath id="cc${id}"><circle cx="${cx}" cy="${cy}" r="${r - 22}"/></clipPath>`;
  mk('rect', { x: cx + r - 20, y: cy - 22, width: 300, height: 44, rx: 22, fill: '#1f2328' }, svg);
  mk('circle', { cx, cy: cy + 10, r: r + 6, fill: 'rgba(0,0,0,.35)' }, svg);
  mk('circle', { cx, cy, r, fill: '#aab2ba', stroke: '#5d646b', 'stroke-width': 6 }, svg);
  mk('circle', { cx, cy, r: r - 22, fill: `url(#cz${id})` }, svg);
  const inn = mk('g', { 'clip-path': `url(#cc${id})` }, svg);
  const bub = [...Array(30)].map(() => { const a = rnd() * 6.28, rr = Math.sqrt(rnd()) * (r - 40); return { c: mk('circle', { fill: 'none', stroke: '#fff3c4', 'stroke-width': 3 }, inn), x: cx + Math.cos(a) * rr, y: cy + Math.sin(a) * rr, ph: rnd(), sp: .9 + rnd() } });
  const bits = mk('g', {}, inn);
  return { inn, bits, bub, cx, cy, r, defs, setBub(t, amt, big = 1) { bub.forEach(b => { const ph = (t * b.sp + b.ph) % 1, on = ph < amt; b.c.setAttribute('cx', b.x); b.c.setAttribute('cy', b.y); b.c.setAttribute('r', on ? (3 + ph * 9) * big : 0); b.c.setAttribute('opacity', on ? (1 - ph / Math.max(amt, .01)) * .85 : 0) }) } };
}

// paso 6: el refrito: 4 ajos laminados en buena cantidad de aceite; se doran; guindilla en rodajas y perejil
ILL.refrito = (box, o) => {
  const T = o.top || 860;
  box.innerHTML = `<svg viewBox="0 0 900 540" style="position:absolute;left:90px;top:${T}px;width:900px;height:540px;overflow:visible"></svg>`;
  const svg = box.firstChild, Z = cazoBH(svg, 380, 280, 230);
  const aj = [...Array(16)].map((_, i) => { const a = i * 2.4, rr = Math.sqrt((i + .5) / 16) * 160, x = 380 + Math.cos(a) * rr, y = 280 + Math.sin(a) * rr; const A = ajo(Z.bits, 0, 0, 1.3, rnd() * 180); A.set(0); return { A, x, y, at: .1 + i * .012, rot: rnd() * 180 } });
  const gu = [...Array(7)].map((_, i) => { const a = i * 2.2 + .5, rr = 60 + (i % 3) * 45; return { g: guindilla(Z.bits, 0, 0, 1.4), x: 380 + Math.cos(a) * rr, y: 280 + Math.sin(a) * rr, at: .7 + i * .02 } });
  const pe = [...Array(22)].map((_, i) => { const a = rnd() * 6.28, rr = Math.sqrt(rnd()) * 170; return { c: mk('circle', { r: 5, fill: PEREJIL, opacity: 0 }, Z.bits), x: 380 + Math.cos(a) * rr, y: 280 + Math.sin(a) * rr, at: .82 + rnd() * .08 } });
  return (lt, D, t) => {
    entra(svg, lt);
    const f = lt / D, kg = eInOut(clamp((f - .25) / .4));
    Z.setBub(t, .2 + .5 * clamp((f - .1) / .2));
    aj.forEach(({ A, x, y, at, rot }) => { const k = clamp((f - at) / .06); A.g.setAttribute('opacity', k > 0 ? 1 : 0);
      A.g.setAttribute('transform', `translate(${x},${lerp(y - 90, y, eOut(k)) + Math.sin(t * 7 + x) * 1.5}) rotate(${rot}) scale(1.3)`); A.set(kg * .85) });
    gu.forEach(G => { const k = eBack(clamp((f - G.at) / .06)); G.g.setAttribute('opacity', clamp(k * 2)); G.g.setAttribute('transform', `translate(${G.x},${G.y}) scale(${1.4 * Math.max(k, .001)})`) });
    pe.forEach(P => { const k = clamp((f - P.at) / .05); P.c.setAttribute('cx', P.x); P.c.setAttribute('cy', lerp(P.y - 40, P.y, k)); P.c.setAttribute('opacity', k > 0 ? 1 : 0) });
  };
};

// paso 7: vinagre y txakoli al refrito: hierve fuerte y salpica (las gotas no salen de la caja)
ILL.hervor = (box, o) => {
  const T = o.top || 860;
  box.innerHTML = `<svg viewBox="0 0 900 540" style="position:absolute;left:90px;top:${T}px;width:900px;height:540px;overflow:visible">
  <g class="cz"></g><g class="sp"></g>
  <g class="vi"><rect x="-34" y="-150" width="68" height="190" rx="18" fill="#d9e6c8" stroke="#56663f" stroke-width="5" opacity=".95"/><rect x="-14" y="-200" width="28" height="56" rx="8" fill="#d9e6c8" stroke="#56663f" stroke-width="5"/><rect x="-34" y="-60" width="68" height="100" rx="14" fill="#c7a24a" opacity=".55"/><rect x="-26" y="-120" width="52" height="40" rx="6" fill="${CREMA}"/></g>
  <g class="tx"><path d="M-62,-90 L62,-90 L50,60 Q48,74 32,74 L-32,74 Q-48,74 -50,60Z" fill="rgba(240,245,250,.55)" stroke="#e8eef2" stroke-width="5"/><path d="M-56,-30 L56,-30 L50,60 Q48,74 32,74 L-32,74 Q-48,74 -50,60Z" fill="#f2e3a0" opacity=".85"/>
  <text x="0" y="36" text-anchor="middle" style="font:800 34px Inter;fill:${TINTA};letter-spacing:-1px">50 ml</text></g>
  <path class="c1" fill="none" stroke="#e6d9a8" stroke-width="10" stroke-linecap="round"/><path class="c2" fill="none" stroke="#f2e3a0" stroke-width="12" stroke-linecap="round"/></svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s);
  const Z = cazoBH(q('.cz'), 400, 320, 200);
  for (let i = 0; i < 14; i++) { const a = i * 2.4, rr = Math.sqrt((i + .5) / 14) * 140; const A = ajo(Z.bits, 400 + Math.cos(a) * rr, 320 + Math.sin(a) * rr, 1.2, rnd() * 180); A.set(.85) }
  for (let i = 0; i < 6; i++) { const a = i * 2.2 + .5, rr = 50 + (i % 3) * 40; guindilla(Z.bits, 400 + Math.cos(a) * rr, 320 + Math.sin(a) * rr, 1.3) }
  for (let i = 0; i < 18; i++) { const a = rnd() * 6.28, rr = Math.sqrt(rnd()) * 150; mk('circle', { cx: 400 + Math.cos(a) * rr, cy: 320 + Math.sin(a) * rr, r: 5, fill: PEREJIL }, Z.bits) }
  const sp = [...Array(18)].map(() => ({ c: mk('circle', { r: 5 + rnd() * 4, fill: '#ffe7a0', opacity: 0 }, q('.sp')), a: -Math.PI / 2 + (rnd() - .5) * 2.2, v: 140 + rnd() * 120, ph: rnd() }));
  return (lt, D, t) => {
    entra(svg, lt);
    const f = lt / D;
    // la botella de vinagre (izquierda) y luego el vaso de txakoli (derecha) se inclinan sobre el cazo
    const kv = eInOut(clamp((f - .1) / .08)) * (1 - eInOut(clamp((f - .3) / .08)));
    q('.vi').setAttribute('transform', `translate(${lerp(110, 250, kv)},${lerp(260, 150, kv)}) rotate(${kv * 70})`); q('.vi').setAttribute('opacity', 1 - clamp((f - .36) / .06));
    q('.c1').setAttribute('d', `M${lerp(110, 250, kv) + 150},${165} Q${360},${200} ${372},${290}`); q('.c1').setAttribute('opacity', kv > .85 ? 1 : 0);
    const kt = eInOut(clamp((f - .32) / .08)) * (1 - eInOut(clamp((f - .52) / .08)));
    q('.tx').setAttribute('transform', `translate(${lerp(730, 590, kt)},${lerp(300, 150, kt)}) rotate(${-kt * 75})`);
    q('.c2').setAttribute('d', `M${lerp(730, 590, kt) - 80},${180} Q${450},${210} ${430},${300}`); q('.c2').setAttribute('opacity', kt > .85 ? 1 : 0);
    // hervor: burbujas grandes y salpicaduras que caen dentro de la caja
    const boil = clamp((f - .2) / .1);
    Z.setBub(t, .3 + .6 * boil, 1 + boil);
    sp.forEach(s => { const ph = (t * 1.1 + s.ph) % 1, on = boil > 0 && f < .96; const d = s.v * ph;
      s.c.setAttribute('cx', 400 + Math.cos(s.a) * d * 1.2); s.c.setAttribute('cy', 320 + Math.sin(s.a) * d + 260 * ph * ph); s.c.setAttribute('opacity', on ? (1 - ph) * .9 * boil : 0) });
  };
};

// paso 8: servir: la fuente con patatas y besugo; el cazo vierte el refrito por encima y se reparte; perejil
ILL.riega = (box, o) => {
  const T = o.top || 800;
  box.innerHTML = `<svg viewBox="0 0 900 620" style="position:absolute;left:90px;top:${T}px;width:900px;height:620px;overflow:visible">
  <g class="st" fill="none" stroke="#ffe9cf" stroke-linecap="round"></g><g class="fu"></g>
  <path class="ch" fill="none" stroke="#e8b84a" stroke-width="16" stroke-linecap="round"/>
  <g class="cz"><circle r="90" fill="#aab2ba" stroke="#5d646b" stroke-width="5"/><circle r="74" fill="#d9a83f"/><rect x="80" y="-16" width="160" height="32" rx="16" fill="#1f2328"/></g></svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s);
  const F = fuenteBH(q('.fu'), { cx: 450, cy: 360 });
  F.bits.forEach(b => b.g.setAttribute('opacity', 0)); F.hojas.forEach(h => h.setAttribute('opacity', 0));
  const st = [...Array(3)].map(() => mk('path', {}, q('.st')));
  return (lt, D, t) => {
    entra(svg, lt);
    const f = lt / D, kp = eInOut(clamp((f - .12) / .08)) * (1 - eInOut(clamp((f - .6) / .08)));
    const kx = eInOut(clamp((f - .2) / .38)), cx = lerp(230, 640, kx);
    q('.cz').setAttribute('transform', `translate(${cx},${lerp(40, 70, kp)}) rotate(${kp * 25}) scale(.95)`); q('.cz').setAttribute('opacity', kp);
    q('.ch').setAttribute('d', `M${cx - 50},${110} Q${cx - 58},${200} ${cx - 50},${330}`); q('.ch').setAttribute('opacity', kp > .8 ? .95 : 0);
    F.bits.forEach(b => { const k = clamp((cx - 40 - b.x) / 30); b.g.setAttribute('opacity', kp > .5 || f > .6 ? k : 0) });
    F.aceite.setAttribute('opacity', kx);
    F.hojas.forEach((h, i) => { const k = eBack(clamp((f - .58 - i * .02) / .06)); h.setAttribute('opacity', clamp(k * 2)) });
    F.glints.forEach((g, i) => g.setAttribute('opacity', kx * (.2 + .55 * Math.abs(Math.sin(t * 1.8 + i * 1.4)))));
    st.forEach((pp, i) => { pp.setAttribute('d', steamD(330 + i * 110, 250, i, t, 110)); pp.setAttribute('opacity', (.14 + .07 * Math.sin(t * 1.3 + i)) * clamp((f - .62) / .1)); pp.setAttribute('stroke-width', 12 + i * 3) });
  };
};
