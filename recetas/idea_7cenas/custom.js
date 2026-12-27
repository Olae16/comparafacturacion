// «7 cenas en 30 segundos» (idea I4 · prueba) — los siete platos, las escenas y los fondos son propios de esta carpeta.
// Se ejecuta dentro de engine.html (helpers: mk, div, p, lerp, eBack, eOut, eInOut, clamp, hexMix, md…). Coordenadas de página 1080×1920.
// Cada plato se dibuja centrado en (0,0), con el borde a unos ±430 px, y devuelve { g, set(t, k) } (t: reloj; k: 0→1, su gesto).

const f1 = n => (+n).toFixed(1), f3 = n => (+n).toFixed(3);
let _s = 7; const seed = n => { _s = n; }; const rr = () => { _s = (_s * 16807) % 2147483647; return (_s - 1) / 2147483646; };
const rj = (a, b) => a + (b - a) * rr(), pick = a => a[Math.floor(rr() * a.length)];
const G = (q, a = {}) => mk('g', a, q);
const Pa = (q, d, fill, m = {}) => mk('path', { d, fill, ...m }, q);
const Ln = (q, d, c, w, m = {}) => mk('path', { d, fill: 'none', stroke: c, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...m }, q);
const El = (q, x, y, rx, ry, fill, m = {}) => mk('ellipse', { cx: f1(x), cy: f1(y), rx: f1(rx), ry: f1(ry), fill, ...m }, q);
const T = (x, y, r = 0, s = 1) => ({ transform: `translate(${f1(x)},${f1(y)}) rotate(${f1(r)}) scale(${f3(s)})` });
const put = (g, x, y, k = 1, r = 0) => g.setAttribute('transform', `translate(${f1(x)},${f1(y)}) rotate(${f1(r)}) scale(${f3(k)})`);
const vis = (e, o) => e.setAttribute('opacity', o > 0 ? f3(Math.min(1, o)) : 0);
const smooth = (P, close = true) => {
  const n = P.length, q = i => close ? P[(i + n) % n] : P[Math.max(0, Math.min(n - 1, i))]; let d = `M${f1(P[0][0])},${f1(P[0][1])}`;
  for (let i = 0; i < (close ? n : n - 1); i++) { const a = q(i - 1), b = q(i), c = q(i + 1), e = q(i + 2); d += `C${f1(b[0] + (c[0] - a[0]) / 6)},${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)},${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])},${f1(c[1])}`; }
  return d + (close ? 'Z' : '');
};
const line = P => 'M' + P.map(q => f1(q[0]) + ',' + f1(q[1])).join('L');
const blob = (rx, ry, n, j, cx = 0, cy = 0) => { const a0 = rr() * 6.28; return [...Array(n)].map((_, i) => { const a = a0 + i / n * 6.2832, k = 1 + (rr() - .5) * 2 * j; return [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]; }); };
const disc = (R = 1) => { const a = rr() * 6.2832, r = Math.sqrt(rr()) * R; return [Math.cos(a) * r, Math.sin(a) * r, r]; };
let _id = 0; const uid = q => q + (++_id);
const SQ = .47;

// ---------- degradados ----------
const gr = (id, st, a = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${id}" ${a}>${st.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
const ra = (id, st, a = 'cx=".38" cy=".28" r=".85"') => `<radialGradient id="${id}" ${a}>${st.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</radialGradient>`;
const H = 'x1="0" y1="0" x2="1" y2="0"';
const DEFS = [
  gr('gLoza', [[0, '#A89C88'], [.2, '#F3ECDE'], [.45, '#FFFFFF'], [.78, '#DCD2C0'], [1, '#93876F']], H),
  gr('gLozaIn', [[0, '#C3B8A4'], [.5, '#EFE8DA'], [1, '#FFFEFA']]),
  gr('gAla', [[0, '#E3DBCB'], [.55, '#FBF8F0'], [1, '#FFFFFF']]),
  gr('gBarro', [[0, '#6E2C12'], [.2, '#BC592B'], [.42, '#E08047'], [.7, '#AC4C23'], [1, '#5A220D']], H),
  gr('gBarroRim', [[0, '#A54A22'], [.35, '#F6AC78'], [.7, '#CC6832'], [1, '#8A3A18']], H),
  gr('gBarroIn', [[0, '#5E260F'], [1, '#A4502A']]),
  gr('gHierro', [[0, '#14171A'], [.25, '#4A525A'], [.45, '#6B757E'], [.7, '#2C3238'], [1, '#0E1113']], H),
  gr('gHierroRim', [[0, '#3A4148'], [.35, '#A7B2BC'], [.7, '#565F68'], [1, '#262B30']], H),
  gr('gVerdeCue', [[0, '#1E4440'], [.22, '#3E8A80'], [.42, '#74BDB0'], [.7, '#2F7168'], [1, '#143430']], H),
  gr('gRojo', [[0, '#6E1410'], [.22, '#C2332A'], [.42, '#EE6A5B'], [.7, '#AE261E'], [1, '#590E0B']], H),
  gr('gAzulPl', [[0, '#1C4E72'], [.25, '#3F8FBE'], [.45, '#7CC0E2'], [.75, '#2D749F'], [1, '#143B57']], H),
  gr('gAzulAla', [[0, '#2F7CAB'], [1, '#69B3DA']]),
  gr('gMetal', [[0, '#737B82'], [.35, '#F7FAFC'], [.6, '#BAC2CA'], [1, '#5F676E']], H),
  ra('gMetIn', [[0, '#8C949B'], [.6, '#C9D0D6'], [1, '#F6F9FB']]),
  gr('gMad', [[0, '#C98B4E'], [.5, '#B5743A'], [1, '#9A5D2B']]),
  gr('gMadC', [[0, '#8E5426'], [1, '#5E3414']]),
  ra('gCaldoL', [[0, '#C96A26'], [.55, '#A44C16'], [1, '#6F2E0B']], 'cx=".42" cy=".4" r=".7"'),
  ra('gZan', [[0, '#FFB35C'], [.6, '#F58420'], [1, '#C95D0C']]),
  ra('gCho', [[0, '#EC6236'], [.65, '#C63C1A'], [1, '#8A1F0C']]),
  ra('gPat', [[0, '#FFF0B4'], [.7, '#F2CF74'], [1, '#CC9A3C']]),
  gr('gTor', [[0, '#FFE784'], [.3, '#FFD24A'], [.7, '#F2AE26'], [1, '#B9700F']]),
  ra('gCua', [[0, '#FFF4B8'], [.6, '#FFDF70'], [1, '#F4B733']]),
  ra('gCrema', [[0, '#CFE08A'], [.55, '#A9C85E'], [1, '#7FA23C']], 'cx=".42" cy=".38" r=".75"'),
  ra('gGar', [[0, '#FFF0C0'], [.4, '#F0C878'], [.8, '#D09A48'], [1, '#A06C28']]),
  ra('gSalsaG', [[0, '#D9762E'], [.55, '#B9561A'], [1, '#7E340C']], 'cx=".42" cy=".4" r=".7"'),
  ra('gTom', [[0, '#F0603A'], [.55, '#D23F1E'], [1, '#94220C']], 'cx=".42" cy=".4" r=".7"'),
  ra('gClara', [[0, '#FFFFFF'], [.7, '#FFFCF3'], [1, '#F0E2C4']], 'cx=".45" cy=".4" r=".65"'),
  ra('gYema', [[0, '#FFE27E'], [.35, '#FFB92A'], [.75, '#F58C0E'], [1, '#CC5C06']], 'cx=".38" cy=".3" r=".8"'),
  ra('gCaldo', [[0, '#FFDC74'], [.5, '#F6B93A'], [1, '#CC8118']], 'cx=".42" cy=".38" r=".75"'),
  gr('gPan', [[0, '#F2C681'], [.5, '#DD9C4C'], [1, '#B06E28']]),
  gr('gMiga', [[0, '#FFF6DE'], [1, '#F3DBA8']]),
  gr('gQueso', [[0, '#FFE98C'], [.5, '#FFD04A'], [1, '#F0A820']]),
  gr('gJam', [[0, '#FBB9B4'], [1, '#E98C8A']]),
  '<filter id="fVap" x="-80%" y="-40%" width="260%" height="180%"><feGaussianBlur stdDeviation="14"/></filter>',
  '<filter id="fSh" x="-30%" y="-80%" width="160%" height="260%"><feGaussianBlur stdDeviation="18"/></filter>',
  '<filter id="fSo" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6"/></filter>'
].join('');
const page = box => { box.innerHTML = `<svg viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden"><defs>${DEFS}</defs></svg>`; return box.firstChild; };

// ---------- piezas comunes ----------
const sombra = (q, y, rx, ry) => El(q, 10, y, rx, ry, 'rgba(0,0,0,.55)', { filter: 'url(#fSh)' });
function vapor(q, pts, s = 1) {
  s *= .8;
  const g = G(q, { filter: 'url(#fVap)' }), w = pts.map(([x, y], i) => ({ e: Ln(g, `M0,0C${-34 * s},${-60 * s} ${34 * s},${-120 * s} 0,${-180 * s}C${-30 * s},${-230 * s} ${20 * s},${-260 * s} 0,${-300 * s}`, '#fff', f1(38 * s)), x, y, ph: i * .37 }));
  return t => w.forEach(v => { const k = (t * .5 + v.ph) % 1; v.e.setAttribute('transform', `translate(${f1(v.x + Math.sin(t * 1.5 + v.ph * 9) * 14)},${f1(v.y - k * 90 * s)}) scale(${f3(.8 + .4 * k)},1)`); vis(v.e, .42 * Math.sin(Math.PI * k)); });
}
// cuchara de acero: el cuenco en (0,0), mango hacia arriba a la derecha. lleno(g) pinta lo que lleva
function cuchara(q, lleno, s = 1) {
  const g = G(q), w = G(g, { transform: `scale(${s})` });
  Pa(w, 'M66,-22C96,-34 122,-52 152,-80L352,-252C368,-266 392,-242 378,-226L190,-46C158,-18 120,2 84,8Z', 'url(#gMetal)', { stroke: '#4F575E', 'stroke-width': 3 });
  Ln(w, 'M160,-74L356,-242', '#fff', 6, { opacity: .85 });
  Pa(w, 'M-98,-8C-94,42 -40,62 8,56C62,50 98,20 96,-14Z', 'url(#gMetal)', { stroke: '#4F575E', 'stroke-width': 3 });
  El(w, 0, -10, 98, 37, 'url(#gMetIn)', { stroke: '#EEF3F6', 'stroke-width': 5 });
  if (lleno) lleno(w);
  Ln(w, 'M-94,2C-84,26 -40,34 0,33C44,32 84,18 93,-2', '#F4F8FA', 6);
  Ln(w, 'M-70,28C-52,42 -24,48 0,47', '#fff', 5, { opacity: .8 });
  return g;
}
const gota = (q, c, h) => { const g = G(q); Pa(g, 'M0,-22C8,-6 13,2 13,10C13,20 6,25 0,25C-6,25 -13,20 -13,10C-13,2 -8,-6 0,-22Z', c); El(g, -4, 9, 3.4, 6, h); return g; };
function hojita(q, x, y, s = 1, rot = 0) { // perejil
  const g = G(q, T(x, y, rot, s)); Ln(g, 'M0,8C-2,-8 2,-20 0,-34', '#2E6B1E', 5);
  [[0, -32, 0], [-5, -18, -64], [5, -18, 64]].forEach(([a, b, r]) => { const h = G(g, T(a, b, r)); Pa(h, 'M0,4C-14,2 -23,-8 -16,-18C-21,-28 -10,-35 -5,-30C-4,-43 6,-43 6,-30C12,-35 22,-27 16,-18C23,-8 13,2 0,4Z', '#54AC3A', { stroke: '#2A661A', 'stroke-width': 2.4 }); Ln(h, 'M0,0V-26M0,-10L-9,-18M0,-10L9,-18', '#B4E68C', 2.4); });
  return g;
}
const picado = (q, n, fn) => { for (let i = 0; i < n; i++) { const [x, y] = fn(); Pa(q, smooth(blob(rj(5, 9), rj(3, 6), 5, .4, x, y)), rr() > .4 ? '#57AD3C' : '#2F7A22'); } };
const brillo = (q, x, y, w, h = .3, o = .8) => El(q, x, y, w, w * h, '#fff', { opacity: o });
// rodaja (zanahoria, chorizo): canto, cara y brillo
function rodaja(q, x, y, r, rot, tipo) {
  const g = G(q, T(x, y, rot)), t = .56, h = r * .3, z = tipo === 'zan', E = z ? '#A84A08' : '#7A1A0A';
  El(g, 4, h + 9, r * 1.06, r * t * 1.08, 'rgba(50,16,2,.45)');
  Pa(g, `M${-r},0V${h}A${r},${r * t} 0 0 0 ${r},${h}V0Z`, E); El(g, 0, 0, r, r * t, z ? 'url(#gZan)' : 'url(#gCho)', { stroke: z ? '#B4540C' : '#7E1D0B', 'stroke-width': 3 });
  if (z) { Pa(g, smooth([...Array(14)].map((_, i) => { const a = i / 14 * 6.2832, k = i % 2 ? .4 : .54; return [Math.cos(a) * r * k, Math.sin(a) * r * t * k]; })), '#FFB458', { opacity: .8 }); El(g, 0, 0, r * .26, r * t * .26, '#FFD08A', { opacity: .75 }); El(g, 0, 0, r * .8, r * t * .8, 'none', { stroke: '#E8740F', 'stroke-width': 2, opacity: .5 }); }
  else for (let i = 0; i < 15; i++) { const [u, v] = disc(.8), k = rj(.05, .13) * r; Pa(g, smooth(blob(k * 1.25, k * .75, 5, .35, u * r, v * r * t)), i % 3 ? '#F8BC94' : '#FFE0C2', { opacity: .92 }); }
  Ln(g, `M${f1(-r * .76)},${f1(-r * t * .3)}A${f1(r * .84)},${f1(r * t * .84)} 0 0 1 ${f1(r * .05)},${f1(-r * t * .82)}`, 'rgba(255,244,224,.9)', f1(r * .1));
  return g;
}
// vasija redonda: cuerpo (perfil), boca y borde. Devuelve la capa recortada del interior y pinta el borde delantero al llamar a cierra()
function vasija(q, o) {
  const { RX, RY = RX * SQ, h, body, rim, inn, base = .5, edge = '#5b5140', rw = 16, cuenco } = o, bx = RX * base;
  sombra(q, h + RY * base * .4 + 26, RX * (.5 + base * .5), RY * .62); if (o.pre) o.pre(q);
  if (cuenco) { // cuenco redondo con pie
    Pa(q, `M${-bx * .74},${h}L${-bx * .68},${h + 44}A${bx * .68},${bx * .2} 0 0 0 ${bx * .68},${h + 44}L${bx * .74},${h}Z`, body, { stroke: edge, 'stroke-width': 3 });
    Pa(q, `M${-RX},0C${-RX + 6},${h * .7} ${-RX * .7},${h + 26} 0,${h + 26}C${RX * .7},${h + 26} ${RX - 6},${h * .7} ${RX},0Z`, body, { stroke: edge, 'stroke-width': 3 });
    Pa(q, `M${-RX * .7},${h * .72}C${-RX * .5},${h * .98} ${-RX * .3},${h + 24} 0,${h + 24}C${RX * .3},${h + 24} ${RX * .5},${h * .98} ${RX * .7},${h * .72}C${RX * .4},${h * .99} ${-RX * .4},${h * .99} ${-RX * .7},${h * .72}Z`, 'rgba(0,0,0,.13)');
  } else Pa(q, `M${-RX},0C${-RX + 2},${h * .5} ${-bx - 6},${h * .62} ${-bx},${h}C${-bx * .8},${h + RY * base * .78} ${bx * .8},${h + RY * base * .78} ${bx},${h}C${bx + 6},${h * .62} ${RX - 2},${h * .5} ${RX},0Z`, body, { stroke: edge, 'stroke-width': 3 });
  if (o.deco) o.deco(q);
  { const z = cuenco ? [[-RX, 0], [-RX + 6, h * .7], [-RX * .7, h + 26], [0, h + 26]] : [[-RX, 0], [-RX + 2, h * .5], [-bx - 6, h * .62], [-bx, h]], B = k => { const m = 1 - k, c = i => m * m * m * z[0][i] + 3 * m * m * k * z[1][i] + 3 * m * k * k * z[2][i] + k * k * k * z[3][i]; return [c(0) * .9, c(1) + 6]; }, seg = (a, b) => smooth([0, .25, .5, .75, 1].map(e => B(lerp(a, b, e))), false);
    Ln(q, cuenco ? seg(.3, .56) : seg(.45, .8), 'rgba(255,255,255,.5)', 14); if (cuenco) Ln(q, seg(.62, .66), 'rgba(255,255,255,.42)', 12); }
  El(q, 0, 0, RX, RY, inn, { stroke: edge, 'stroke-width': 3 });
  const borde = (d, w = rw) => Ln(q, `M${-RX + rw / 2},0A${RX - rw / 2},${RY - rw / 2.4} 0 0 ${d} ${RX - rw / 2},0`, rim, w, { 'stroke-linecap': 'butt' });
  borde(1);
  const id = uid('cv'); mk('ellipse', { cx: 0, cy: 0, rx: RX - rw * .6, ry: RY - rw * .5 }, mk('clipPath', { id }, q));
  const c = G(q, { 'clip-path': `url(#${id})` });
  return { c, cierra() { borde(0); Ln(q, `M${-RX + rw},2A${RX - rw},${RY - rw * .86} 0 0 0 ${RX - rw},2`, 'rgba(40,20,5,.3)', 3); Ln(q, `M${f1(-RX * .86)},${f1(RY * .48)}A${RX - rw / 2},${RY - rw / 2.4} 0 0 0 ${f1(-RX * .3)},${f1(RY * .91)}`, 'rgba(255,255,255,.75)', rw * .36); } };
}
// montón con perspectiva: reparte n piezas en una cúpula y las pinta de atrás adelante
function monton(q, R, hh, items) {
  items.map(i => { const r = Math.min(1, Math.hypot(i.u, i.v)); return { ...i, x: i.u * R, y: i.v * R * SQ - hh * Math.pow(1 - r * r, .8) }; }).sort((a, b) => (a.v + (a.dv || 0)) - (b.v + (b.dv || 0))).forEach(i => i.f(q, i.x, i.y, i));
}

// ---------- LUNES · LENTEJAS con chorizo y verduras, en plato hondo de loza ----------
const LENT = ['#94602C', '#A06C32', '#85542A', '#8F6A30', '#A8763A', '#7C4C24'];
function lenteja(q, x, y, r) { // disco plano, liso, con un brillo pequeño
  const g = G(q, T(x, y, rj(-24, 24))), c = pick(LENT), k = rj(.6, .76);
  El(g, 1, r * .34, r * 1.03, r * k * 1.02, 'rgba(70,26,4,.6)'); El(g, 0, r * .08, r, r * k, hexMix(c, '#4A2408', .35)); El(g, 0, -r * .05, r * .95, r * k * .88, c); El(g, -r * .1, -r * .14, r * .6, r * k * .5, hexMix(c, '#D99C54', .32), { opacity: .8 }); if (rr() > .45) El(g, -r * .32, -r * k * .42, r * .2, r * .1, '#FFEBC6', { opacity: .85 });
}
function dadoPat(q, x, y, s, rot) { // trozo de patata cascada, de cantos romos
  const g = G(q, T(x, y, rot, s)), w = { 'stroke-width': 20, 'stroke-linejoin': 'round' };
  El(g, 4, 30, 50, 22, 'rgba(60,20,2,.45)');
  Pa(g, 'M-32,-4L4,10L2,24L-26,14Z', '#D8A552', { stroke: '#D8A552', ...w }); Pa(g, 'M4,10L34,-2L28,14L2,24Z', '#C28B3A', { stroke: '#C28B3A', ...w }); Pa(g, 'M-32,-6L-8,-20L30,-10L4,6Z', '#F5DD98', { stroke: '#F5DD98', ...w });
  Pa(g, smooth(blob(22, 7, 8, .3, 4, -4)), '#FFF0C0'); Pa(g, smooth(blob(12, 5, 7, .3, -20, 12)), '#C97A2C', { opacity: .5 }); Ln(g, 'M-26,-10L-6,-19', '#fff', 5, { opacity: .8 });
}
function platoLentejas(q) {
  const g = G(q), RX = 432, RY = RX * SQ; seed(31);
  // plato hondo: cuerpo, ala ancha con filete azul, y pozo
  sombra(g, 112, RX * .92, RY * .72);
  Pa(g, `M${-RX},0C${-RX + 40},74 -250,120 -190,128A190,60 0 0 0 190,128C250,120 ${RX - 40},74 ${RX},0Z`, 'url(#gLoza)', { stroke: '#857962', 'stroke-width': 3 });
  El(g, 0, 0, RX, RY, 'url(#gAla)', { stroke: '#A2957D', 'stroke-width': 3 });
  El(g, 0, 1, RX - 16, RY - 9, 'none', { stroke: '#2C64A8', 'stroke-width': 9 }); El(g, 0, 2, RX - 34, RY - 19, 'none', { stroke: '#2C64A8', 'stroke-width': 3 });
  const R = 338, Ry = R * SQ; El(g, 0, 8, R + 14, Ry + 8, '#CFC5B2'); El(g, 0, 14, R + 6, Ry + 3, '#E9E1D1');
  const id = uid('cl'); mk('ellipse', { cx: 0, cy: 12, rx: R, ry: Ry }, mk('clipPath', { id }, g));
  const pool = G(g, { 'clip-path': `url(#${id})` }); El(pool, 0, 12, R, Ry, 'url(#gCaldoL)');
  for (let i = 0; i < 26; i++) { const [u, v] = disc(1); El(pool, u * R, 12 + v * Ry, rj(6, 16), rj(3, 7), '#F39A3C', { opacity: .55 }); }
  const it = [], C = G(g);
  for (let i = 0; i < 1150; i++) { const [u, v] = disc(.97); it.push({ u, v, f: (h, x, y) => lenteja(h, x, y, rj(11, 14)) }); }
  const ch = (u, v, r, rot) => it.push({ u, v, dv: .16, f: (h, x, y) => rodaja(h, x, y - 14, r, rot, 'cho') }), za = (u, v, r, rot) => it.push({ u, v, dv: .15, f: (h, x, y) => rodaja(h, x, y - 10, r, rot, 'zan') }), pa = (u, v, s, rot) => it.push({ u, v, dv: .15, f: (h, x, y) => dadoPat(h, x, y - 10, s, rot) });
  ch(-.46, -.18, 58, -16); ch(-.2, .42, 60, 8); ch(.52, .34, 58, 20); ch(.1, -.58, 52, 4); ch(.72, -.2, 50, 24);
  za(-.7, .26, 40, -14); za(.18, -.08, 42, 10); za(.24, .74, 40, 0); za(-.34, -.68, 36, -10); za(.44, -.56, 38, 14);
  pa(-.5, .66, 1, 4); pa(.46, -.02, 1, -10); pa(-.12, -.28, 1.02, 8); pa(-.78, -.18, .85, -6);
  monton(G(C, { transform: 'translate(0,6)' }), R - 14, 62, it);
  // laurel, perejil y brillo del caldo
  const l = G(C, T(-34, 22, -18)); Pa(l, 'M-74,10C-46,-28 30,-34 84,-6C40,30 -34,36 -74,10Z', 'rgba(40,16,2,.45)', { transform: 'translate(4,10)' }); Pa(l, 'M-74,8C-46,-30 30,-36 84,-8C40,28 -34,34 -74,8Z', '#6F8F3A', { stroke: '#46611E', 'stroke-width': 3 }); Ln(l, 'M-92,14C-40,2 20,-8 80,-8M-30,4L-8,-18M-4,0L22,-22M24,-4L46,-20M-26,6L4,22M8,-1L36,14', '#BCD483', 3);
  picado(C, 30, () => { const [u, v] = disc(.85); return [u * R, v * Ry - 40 * (1 - u * u - v * v)]; });
  Ln(g, `M-318,44A${R},${Ry} 0 0 0 -150,152`, '#FFC98A', 7, { opacity: .7 });
  const vp = vapor(g, [[-170, -90], [60, -120], [230, -80]], .8);
  // la cuchara sale del plato cargada
  const cu = cuchara(g, h => { seed(77); El(h, 0, -14, 84, 28, '#A44C16'); const k = []; for (let i = 0; i < 110; i++) { const [u, v] = disc(1); k.push({ u, v, f: (a, x, y) => lenteja(a, x, y, 11.5) }); } monton(G(h, { transform: 'translate(0,-16)' }), 76, 26, k); rodaja(h, -22, -44, 31, -12, 'cho'); rodaja(h, 34, -34, 23, 12, 'zan'); }, 1.12);
  const go = [0, 1].map(() => gota(g, '#B4581C', '#FFD9A4'));
  return { g, set(t, k = 1) { vp(t); const y = lerp(60, -118, eInOut(k)); put(cu, 34, y + Math.sin(t * 3) * 3, 1, lerp(8, 0, k)); vis(cu, k > 0 ? 1 : 0); go.forEach((e, i) => { const c = (t * 1.25 + i * .5) % 1; put(e, 10 + i * 44, y + 84 + c * c * (30 - y), .8); vis(e, k > .75 && y + 84 + c * c * (30 - y) < 34 ? 1 : 0); }); } };
}

// ---------- MARTES · TORTILLA FRANCESA con pan con tomate, en plato llano azul ----------
function platoAzul(g, RX) {
  const RY = RX * SQ; sombra(g, 66, RX * .96, RY * .86);
  Pa(g, `M${-RX},0C${-RX + 30},52 -300,96 -210,104A210,64 0 0 0 210,104C300,96 ${RX - 30},52 ${RX},0Z`, 'url(#gAzulPl)', { stroke: '#123247', 'stroke-width': 3 });
  El(g, 0, 0, RX, RY, 'url(#gAzulAla)', { stroke: '#174863', 'stroke-width': 3 }); El(g, 0, 2, RX - 12, RY - 7, 'none', { stroke: '#BFE6F8', 'stroke-width': 5, opacity: .8 });
  El(g, 0, 8, RX - 74, RY - 38, '#2F7CAB'); El(g, 0, 14, RX - 80, RY - 42, '#4F9FCB'); El(g, -60, 0, RX - 190, RY - 100, '#7CC2E6', { opacity: .5, filter: 'url(#fSo)' });
}
// rebanada con tomate rallado: hogaza en tres cuartos
function panTomate(q, x, y, rot, s, sd) {
  const g = G(q, T(x, y, rot, s)); seed(sd);
  const top = [[-150, 12], [-138, -34], [-84, -62], [-10, -70], [70, -62], [134, -38], [150, 6], [120, 44], [44, 62], [-50, 62], [-122, 46]];
  const m = (k, dx, dy) => smooth(top.map(p => [p[0] * k + dx, p[1] * k + dy]));
  Pa(g, m(1.02, 8, 46), 'rgba(6,30,46,.5)', { filter: 'url(#fSo)' });
  for (let i = 9; i >= 0; i--) Pa(g, m(1, 0, i * 3.2), i > 6 ? '#8A4A18' : i > 2 ? '#B96F2C' : '#D28F42');
  Pa(g, m(1, 0, 0), '#C27A30'); Pa(g, m(.93, 0, -1), 'url(#gMiga)');
  for (let i = 0; i < 40; i++) { const [u, v] = disc(.9); El(g, u * 140, v * 58 - 3, rj(3, 8), rj(2, 4), rr() > .5 ? 'rgba(200,140,60,.5)' : '#FFFDF2'); }
  Pa(g, smooth(blob(124, 48, 16, .08, 0, -4)), '#D8381C'); Pa(g, smooth(blob(114, 42, 16, .1, -3, -8)), '#EE5A34');
  for (let i = 0; i < 60; i++) { const [u, v] = disc(.92); Pa(g, smooth(blob(rj(6, 15), rj(3, 7), 6, .35, u * 112, v * 40 - 7)), pick(['#F98458', '#C92C12', '#FF9A6C', '#DB4020']), { opacity: .85 }); }
  for (let i = 0; i < 12; i++) { const [u, v] = disc(.85), a = u * 108, b = v * 36 - 8; Pa(g, `M${f1(a - 6)},${f1(b)}Q${f1(a)},${f1(b - 6)} ${f1(a + 7)},${f1(b)}Q${f1(a)},${f1(b + 5)} ${f1(a - 6)},${f1(b)}Z`, '#FFE2A0', { stroke: '#D98A3A', 'stroke-width': 1.4 }); }
  for (let i = 0; i < 9; i++) { const [u, v] = disc(.9); El(g, u * 108, v * 38 - 8, rj(5, 11), rj(3, 5), '#FFD24A', { opacity: .7 }); }
  Ln(g, 'M-84,-26C-60,-40 -20,-46 10,-44', '#fff', 7, { opacity: .75 }); brillo(g, 52, -28, 12, .4); brillo(g, -40, 14, 9, .4, .7);
  return g;
}
function platoTortilla(q) {
  const g = G(q), RX = 435; platoAzul(g, RX);
  panTomate(g, 176, -66, 8, .98, 53);
  panTomate(g, 236, 34, -6, .98, 91);
  // tortilla enrollada: cuerpo + punta cortada con el interior jugoso
  const O = G(g, { transform: 'translate(-92,6) rotate(-14) scale(.96)' }), sh = 'M-262,20C-250,96 120,118 236,40L230,76C120,150 -230,132 -262,20Z';
  Pa(O, sh, 'rgba(4,28,44,.55)', { filter: 'url(#fSo)' });
  const cuerpo = G(O);
  Pa(cuerpo, 'M-120,-84C-40,-108 70,-102 140,-78C206,-56 252,-18 246,18C240,54 170,84 80,92C0,98 -76,92 -124,76C-100,30 -98,-30 -120,-84Z', 'url(#gTor)', { stroke: '#A8640E', 'stroke-width': 3 });
  Pa(cuerpo, 'M-108,48C-20,72 130,66 240,20C232,56 168,84 80,92C0,98 -76,92 -124,76Z', '#C67A12', { opacity: .45 });
  // pliegue y tostado
  Ln(cuerpo, 'M-104,-6C-20,14 110,10 214,-22', '#C87E14', 8, { opacity: .75 }); Ln(cuerpo, 'M-106,-16C-20,4 110,0 210,-32', '#FFF0A8', 6, { opacity: .9 });
  seed(12); for (let i = 0; i < 26; i++) { const x = rj(-90, 200), y = rj(-74, 62) * (1 - Math.abs(x - 40) / 420); Pa(cuerpo, smooth(blob(rj(8, 26), rj(4, 10), 8, .35, x, y)), '#C9761A', { opacity: rj(.18, .42) }); }
  Ln(cuerpo, 'M-84,-76C-10,-94 70,-88 130,-68', '#FFFBE0', 13, { opacity: .9 }); Ln(cuerpo, 'M156,-56L176,-46', '#FFFBE0', 12, { opacity: .8 });
  const punta = G(O), corte = (h, cx, rx) => { Pa(h, smooth(blob(rx, 80, 14, .03, cx, -4)), '#E9A21E', { stroke: '#A8640E', 'stroke-width': 3 }); El(h, cx + 1, -4, rx * .82, 70, 'url(#gCua)'); seed(5); for (let i = 0; i < 16; i++) { const [u, v] = disc(.8); Pa(h, smooth(blob(rj(5, 11), rj(5, 11), 7, .3, cx + u * rx * .8, -4 + v * 66)), i % 2 ? '#FFF8D0' : '#FFCB48', { opacity: .9 }); } Ln(h, `M${cx - 9},-44C${cx - 18},-14 ${cx - 14},22 ${cx + 2},40C${cx + 14},20 ${cx + 12},-12 ${cx},-22`, '#F0A522', 5); El(h, cx - 6, -36, 5, 11, '#fff', { opacity: .9 }); };
  corte(cuerpo, -118, 30);
  Pa(punta, 'M-128,-82C-196,-74 -256,-32 -258,14C-256,52 -196,74 -132,74C-104,34 -102,-36 -128,-82Z', 'url(#gTor)', { stroke: '#A8640E', 'stroke-width': 3 });
  Pa(punta, 'M-256,22C-220,54 -170,58 -120,48L-132,74C-196,74 -250,54 -256,22Z', '#C67A12', { opacity: .45 }); Ln(punta, 'M-226,-26C-204,-52 -174,-66 -146,-70', '#FFFBE0', 11, { opacity: .9 }); seed(8); for (let i = 0; i < 8; i++) Pa(punta, smooth(blob(rj(8, 18), rj(4, 9), 8, .35, rj(-225, -135), rj(-40, 40))), '#C9761A', { opacity: rj(.2, .4) });
  seed(64); picado(cuerpo, 16, () => [rj(-80, 190), rj(-70, -10)]); hojita(g, -30, 122, 1.15, -62); hojita(g, 2, 132, 1, -20);
  const vp = vapor(g, [[-240, -70], [-60, -130], [90, -150]], .75);
  // hilo de aceite sobre el pan
  const ac = Ln(g, '', '#F2C62E', 12), ah = Ln(g, '', '#FFF2A6', 4), on = [0, 1].map(() => El(g, 0, 0, 10, 4, 'none', { stroke: '#FFE58A', 'stroke-width': 4 }));
  const jar = G(g); Pa(jar, 'M-6,-6C-40,-16 -34,-70 14,-92L118,-120C160,-112 166,-40 128,-16C90,4 30,6 -6,-6Z', 'rgba(214,190,70,.92)', { stroke: '#8E7A1A', 'stroke-width': 4 }); Pa(jar, 'M-6,-8C24,-2 90,-6 126,-22C140,-34 148,-56 144,-76C96,-52 30,-40 -20,-44C-22,-26 -16,-14 -6,-8Z', '#E0B51E'); Ln(jar, 'M22,-78L112,-104', '#FFFBE0', 8, { opacity: .9 }); Ln(jar, 'M134,-100C190,-120 196,-40 142,-34', '#D9C24E', 13);
  return { g, set(t, k = 1) {
    vp(t); const e = eInOut(clamp(k * 1.6)); punta.setAttribute('transform', `translate(${f1(-34 * e)},${f1(12 * e)}) rotate(${f1(-7 * e)} -190 0)`);
    const x = 262 + Math.sin(t * 2.4) * 34, o = k > .04 && k < 1 ? 1 : 0, y0 = -190; [jar, ac, ah, ...on].forEach(v => vis(v, o)); put(jar, x + 4, y0, .86, 0);
    const d = `M${f1(x)},${y0}Q${f1(x - 8)},-90 ${f1(x - 8)},16`; ac.setAttribute('d', d); ah.setAttribute('d', d);
    on.forEach((v, i) => { const c = (t * 1.8 + i * .5) % 1; v.setAttribute('cx', f1(x - 8)); v.setAttribute('cy', 18); v.setAttribute('rx', f1(8 + c * 32)); v.setAttribute('ry', f1(3 + c * 13)); if (o) vis(v, 1 - c); });
  } };
}

// ---------- MIÉRCOLES · CREMA DE CALABACÍN con picatostes, en cuenco verde azulado ----------
function picatoste(q, x, y, s, rot) {
  const g = G(q, T(x, y, rot, s)), w = { 'stroke-width': 8, 'stroke-linejoin': 'round' };
  El(g, 2, 34, 40, 15, 'rgba(50,70,10,.45)');
  Pa(g, 'M-34,-12L0,4L0,36L-32,18Z', '#C9802F', { stroke: '#C9802F', ...w }); Pa(g, 'M0,4L34,-12L32,18L0,36Z', '#A8611E', { stroke: '#A8611E', ...w }); Pa(g, 'M-34,-12L0,-28L34,-12L0,4Z', '#F3C06A', { stroke: '#F3C06A', ...w });
  for (let i = 0; i < 5; i++) { El(g, rj(-20, 20), -12 + rj(-7, 7), 3.4, 2, '#D08B36'); El(g, rj(-26, -6), rj(4, 20), 3, 3.4, '#8E4C14', { opacity: .7 }); } Ln(g, 'M-24,-12L-2,-22', '#FFEFC0', 4.5);
  return g;
}
function platoCrema(q) {
  const g = G(q), RX = 418, RY = RX * SQ;
  const V = vasija(g, { RX, h: 290, base: .5, cuenco: 1, body: 'url(#gVerdeCue)', rim: '#8ED0C4', inn: '#1D4540', edge: '#0F2B28', rw: 18, deco: h => { [[66, 9], [86, 4]].forEach(([y, w]) => Ln(h, `M${-RX * .972},${y}A${RX * .972},${RY * .99} 0 0 0 ${RX * .972},${y}`, '#F4E9CC', w, { opacity: .9 })); } });
  const c = V.c; El(c, 0, 16, RX - 14, RY - 10, 'url(#gCrema)');
  // surcos de la cuchara
  [[.88, .2], [.7, .9], [.52, 1.7]].forEach(([k, a]) => { const P = [...Array(28)].map((_, i) => { const b = a + i / 27 * 5.2, r = k * (1 - i * .005); return [Math.cos(b) * (RX - 30) * r, 16 + Math.sin(b) * (RY - 26) * r]; }); Ln(c, smooth(P.map(p => [p[0], p[1] + 9]), false), '#7E9F3A', 14, { opacity: .6 }); Ln(c, smooth(P, false), '#D5E79A', 11); Ln(c, smooth(P.slice(12, 21).map(p => [p[0], p[1] - 3]), false), '#FAFFE4', 4.5); });
  // hilo de nata en espiral
  const N = [...Array(70)].map((_, i) => { const b = i / 69 * 13.6 + .6, r = .1 + .62 * i / 69; return [Math.cos(b) * (RX - 40) * r - 14, 18 + Math.sin(b) * (RY - 34) * r]; }), dn = smooth(N, false);
  const LN = 3600, n1 = Ln(c, dn, '#8FAE4A', 20, { transform: 'translate(2,7)', opacity: .5 }), n2 = Ln(c, dn, '#FFFDF2', 17), nn = [n1, n2];
  seed(44); for (let i = 0; i < 26; i++) { const b = rr() * 6.28, k = rj(.72, .95), x = Math.cos(b) * (RX - 40) * k, y = 16 + Math.sin(b) * (RY - 32) * k, r = rj(5, 13); El(c, x, y, r, r * .5, '#D8B21E', { stroke: '#94801C', 'stroke-width': 1.4 }); El(c, x - r * .3, y - r * .18, r * .3, r * .12, '#fff'); }
  picado(c, 26, () => { const [u, v] = disc(.9); return [u * 360, 16 + v * 160]; });
  // láminas de calabacín y picatostes en el centro
  const lam = (x, y, r, s) => { const h = G(g, T(x, y, r, s)); El(h, 3, 13, 74, 38, 'rgba(50,70,10,.45)'); Pa(h, 'M-72,0V9A72,36 0 0 0 72,9V0Z', '#2E6A22'); El(h, 0, 0, 72, 36, '#3F8A2C'); El(h, 0, -1, 63, 30, '#EAF3B4'); El(h, 0, -1, 36, 16, '#D6E68C'); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28; El(h, Math.cos(a) * 26, Math.sin(a) * 11 - 1, 6, 3, '#FBFBDC', { stroke: '#B8CC68', 'stroke-width': 1.4 }); } Ln(h, 'M-34,-20L30,-24M-40,14L34,18', '#B87C2C', 5, { opacity: .55 }); Ln(h, 'M-54,-10C-44,-22 -24,-28 -6,-29', '#fff', 5, { opacity: .85 }); };
  lam(-104, 26, -10, 1); lam(-34, 58, 6, 1);
  seed(19); const cr = [[-52, -26, -8], [34, -22, 14], [104, 22, -12], [42, 26, 6], [-2, -2, 24]].map(([x, y, r], i) => { const h = G(g), e = picatoste(h, 0, 0, 1.04, r); return { h, x, y, i }; });
  const top = G(g); hojita(top, -66, 20, 1.15, -34); hojita(top, -36, 14, 1, 12);
  V.cierra(); const vp = vapor(g, [[-190, -70], [20, -120], [210, -70]], .8);
  const sp = cuchara(g, h => { El(h, 0, -14, 86, 29, '#A9C85E'); El(h, -4, -17, 72, 22, '#C6DB80'); Ln(h, 'M-52,-18C-30,-34 24,-34 50,-20', '#FFFDF2', 9); seed(2); picatoste(h, -6, -36, .72, 8); }, 1.05), go = gota(g, '#A9C85E', '#F4FFD0');
  return { g, set(t, k = 1) { vp(t); const d = clamp(k * 1.5); nn.forEach(e => e.setAttribute('stroke-dasharray', `${f1(LN * d)} 9999`));
    cr.forEach(o => { const f = clamp((k - .08 * o.i) / .3), b = f < 1 ? 1 - f * f : 0; put(o.h, o.x, o.y - b * 320); vis(o.h, f > 0 ? 1 : 0); });
    const m = eInOut(clamp((k - .62) / .38)), y = lerp(70, -84, m); put(sp, 142, y + Math.sin(t * 3) * 3, .86, lerp(-5, 0, m)); vis(sp, k > .64 ? 1 : 0); const q2 = (t * 1.2) % 1, gy = y + 78 + q2 * q2 * 120; put(go, 136, gy, .85); vis(go, m > .8 && gy < 70 ? 1 : 0); } };
}

// ---------- JUEVES · GARBANZOS CON ESPINACAS, en cazuela de barro ----------
function garbanzo(q, x, y, r, rot) {
  const g = G(q, T(x, y, rot)); El(g, 2, r * .45, r * 1.06, r * .8, 'rgba(70,24,2,.55)');
  Pa(g, `M${-r},${r * .02}C${-r},${-r * .62} ${-r * .5},${-r * .92} ${r * .08},${-r * .88}C${r * .5},${-r * .86} ${r * .72},${-r * .66} ${r * .98},${-r * .4}C${r * 1.1},${-r * .3} ${r * 1.04},${-r * .1} ${r * .98},${r * .04}C${r * .98},${r * .6} ${r * .5},${r * .9} 0,${r * .9}C${-r * .56},${r * .9} ${-r},${r * .56} ${-r},${r * .02}Z`, 'url(#gGar)', { stroke: '#A06A26', 'stroke-width': 1.8 });
  Ln(g, `M${r * .86},${-r * .3}C${r * .6},${-r * .26} ${r * .42},${-r * .1} ${r * .36},${r * .16}`, '#B98238', 2.4, { opacity: .6 });
  El(g, -r * .36, -r * .42, r * .28, r * .17, '#fff', { opacity: .92 });
}
function espinaca(q, x, y, s, rot) {
  const g = G(q, T(x, y, rot, s)), c = pick(['#2F7A2E', '#3B8C35', '#27692A']), P = blob(56, 24, 12, .24);
  Pa(g, smooth(P.map(p => [p[0] + 3, p[1] + 10])), 'rgba(40,20,2,.5)'); Pa(g, smooth(P), c, { stroke: '#174A1A', 'stroke-width': 2.5 });
  Pa(g, smooth(blob(38, 13, 9, .28, -6, -6)), hexMix(c, '#8FD06A', .4)); Ln(g, 'M-44,6C-14,-6 16,-2 46,-8M-18,0L-26,-12M4,-3L0,-16M20,-4L30,-15M-6,-1L4,13', '#A6DB82', 2.6, { opacity: .85 }); Ln(g, 'M-30,-13C-18,-19 -6,-20 6,-19', '#F4FFE4', 4, { opacity: .85 });
}
function platoGarbanzos(q) {
  const g = G(q), RX = 414, RY = RX * SQ; seed(23);
  const V = vasija(g, { RX, h: 226, base: .74, body: 'url(#gBarro)', rim: 'url(#gBarroRim)', inn: 'url(#gBarroIn)', edge: '#4D1C0A', rw: 22,
    pre: h => [-1, 1].forEach(d => { Pa(h, `M${d * (RX - 10)},8C${d * (RX + 46)},0 ${d * (RX + 50)},62 ${d * (RX - 18)},68Z`, 'url(#gBarro)', { stroke: '#4D1C0A', 'stroke-width': 3 }); Ln(h, `M${d * (RX + 4)},14C${d * (RX + 26)},13 ${d * (RX + 30)},28 ${d * (RX + 22)},42`, '#FFC9A0', 6, { opacity: .6 }); })});
  El(V.c, 0, 14, RX - 16, RY - 12, 'url(#gSalsaG)'); for (let i = 0; i < 40; i++) { const a = rr() * 6.28; El(V.c, Math.cos(a) * 372 * rj(.88, 1), 14 + Math.sin(a) * 172 * rj(.88, 1), rj(6, 17), rj(3, 7), '#FFA63C', { opacity: .75 }); }
  const it = []; for (let i = 0; i < 230; i++) { const [u, v] = disc(.96); it.push({ u, v, f: (h, x, y) => garbanzo(h, x, y, rj(21, 26), rj(-90, 90)) }); }
  for (let i = 0; i < 74; i++) { const [u, v] = disc(.95); it.push({ u, v, dv: .05, f: (h, x, y) => espinaca(h, x, y - 5, rj(.75, 1.15), rj(-40, 40)) }); }
  monton(G(g), RX - 48, 66, it);
  // majado: pan frito en triángulo, huevo duro y pimentón
  const tr = (x, y, r) => { const h = G(g, T(x, y, r)), w = { 'stroke-width': 10, 'stroke-linejoin': 'round' }; Pa(h, 'M-52,44L56,34L-2,-92Z', 'rgba(60,20,2,.5)', { transform: 'translate(8,10)' }); Pa(h, 'M-50,42L-34,52L70,42L56,32Z', '#8A4714', { stroke: '#8A4714', ...w }); Pa(h, 'M56,32L70,42L12,-84L-2,-92Z', '#B5682A', { stroke: '#B5682A', ...w }); Pa(h, 'M-50,42L56,32L-2,-92Z', '#E2A24A', { stroke: '#C27A2C', ...w }); Pa(h, 'M-32,28L36,22L-2,-58Z', '#F6CF86', { stroke: '#F6CF86', ...w }); for (let i = 0; i < 12; i++) El(h, rj(-24, 26), rj(-14, 24), rj(2, 5), rj(2, 4), '#C88434', { opacity: .7 }); Ln(h, 'M-32,14L-8,-52', '#FFF2CC', 6); };
  tr(-206, -112, -16); tr(-124, -128, 6);
  const hv = (x, y, r, s) => { const h = G(g, T(x, y, r, s)); El(h, 5, 18, 66, 42, 'rgba(60,20,2,.5)'); El(h, 0, 6, 64, 42, '#D9CDB4'); El(h, 0, 0, 64, 42, 'url(#gClara)', { stroke: '#E0D3B8', 'stroke-width': 2 }); El(h, 2, 0, 35, 23, '#F09A16'); El(h, 0, -2, 32, 20, '#FFC23A'); El(h, 4, 2, 17, 10, '#FF9E1E', { opacity: .8 }); El(h, -12, -9, 8, 4, '#fff', { opacity: .9 }); Ln(h, 'M-52,-10C-44,-26 -26,-34 -8,-36', '#fff', 6); };
  hv(94, -92, -8, 1.05); hv(182, -46, 14, 1.05);
  for (let i = 0; i < 90; i++) El(g, 60 + rj(-190, 190), -60 + rj(-60, 90), rj(1.4, 3.4), rj(1, 2.4), '#C22A10', { opacity: .85 });
  V.cierra(); const vp = vapor(g, [[-240, -110], [-10, -150], [230, -110]], .85);
  const cu = cuchara(g, h => { seed(9); El(h, 0, -14, 84, 27, '#B9561A'); [[-42, -26, 20], [6, -20, -30], [44, -26, 50], [-16, -44, 10], [26, -48, -14]].forEach(([x, y, r], i) => { if (i === 3) espinaca(h, 0, -36, .8, -10); garbanzo(h, x, y, 25, r); }); espinaca(h, 34, -58, .55, 16); }, 1.1), go = gota(g, '#C4601E', '#FFD9A4');
  return { g, set(t, k = 1) { vp(t); const m = eInOut(k), y = lerp(110, -60, m); put(cu, -36, y + Math.sin(t * 3) * 3, 1, lerp(8, -2, m)); vis(cu, k > 0 ? 1 : 0); const c = (t * 1.2) % 1, gy = y + 82 + c * c * 90; put(go, -40, gy, .85); vis(go, k > .8 && gy < 62 ? 1 : 0); } };
}

// ---------- VIERNES · PISTO CON HUEVO FRITO, en sartén de hierro ----------
function dado(q, x, y, tipo) {
  const s = rj(.82, 1.12), g = G(q, T(x, y, rj(-28, 28), s)), w = { 'stroke-width': 9, 'stroke-linejoin': 'round' };
  const C = { roj: ['#F2553A', '#C22A14', '#971B0A', '#FFB6A0'], ver: ['#6DBB45', '#3F8E28', '#2B6A1A', '#DDF7BC'], cal: ['#EEF2B0', '#4E9A34', '#35761F', '#FFFFF0'], ber: ['#F0DDA8', '#5A2A62', '#3E1A46', '#FFFBE6'], ceb: ['#FFF0CC', '#F0D49A', '#DDB872', '#FFFFFF'] }[tipo];
  Pa(g, 'M-26,0L0,14L28,0L28,16L0,32L-26,16Z', 'rgba(80,14,2,.45)', { transform: 'translate(3,6)' });
  Pa(g, 'M-25,-6L0,6L0,22L-24,9Z', C[1], { stroke: C[1], ...w }); Pa(g, 'M0,6L26,-6L25,9L0,22Z', C[2], { stroke: C[2], ...w }); Pa(g, 'M-25,-6L1,-18L26,-6L0,6Z', C[0], { stroke: C[0], ...w });
  if (tipo === 'cal' || tipo === 'ber') for (let i = 0; i < 4; i++) El(g, rj(-13, 14), rj(-10, -1), 2.6, 1.5, tipo === 'cal' ? '#C4D070' : '#B98C44');
  Ln(g, 'M-17,-7L-1,-14', C[3], 5, { opacity: .95 }); if (rr() > .5) El(g, rj(-4, 12), -5, 5, 2.4, '#fff', { opacity: .8 });
}
function huevoFrito(q, s) {
  const g = G(q, { transform: `scale(${s})` }), N = 24, rad = [...Array(N)].map((_, i) => 1 + .09 * Math.sin(i * 1.7 + 1) + (rr() - .5) * .17), sq = .54;
  const ring = (k, dy, j = 0) => smooth(rad.map((v, i) => { const a = i / N * 6.2832, e = v * k * (1 + (rr() - .5) * j); return [Math.cos(a) * 196 * e, Math.sin(a) * 196 * e * sq + dy]; }));
  Pa(g, ring(1.05, 24), 'rgba(70,10,2,.55)', { filter: 'url(#fSo)' }); Pa(g, ring(1.04, 10, .08), '#8E4C14'); Pa(g, ring(1.02, 5, .06), '#D08B35'); Pa(g, ring(.985, 1, .03), '#F4D292'); Pa(g, ring(.95, -5), 'url(#gClara)');
  for (let i = 0; i < 46; i++) { const j = Math.floor(rr() * N), a = j / N * 6.2832, k = rad[j] * rj(.78, .92), r = rj(3, 8); El(g, Math.cos(a) * 190 * k, Math.sin(a) * 190 * k * sq - 4, r, r * .65, i % 3 ? '#fff' : 'rgba(222,158,76,.6)', { stroke: 'rgba(190,130,60,.45)', 'stroke-width': 1.4 }); }
  Pa(g, smooth(blob(118, 64, 10, .06, -4, -12)), 'rgba(196,176,136,.36)'); Pa(g, smooth(blob(112, 60, 10, .06, -6, -18)), '#fff'); Ln(g, 'M-156,-22C-146,-62 -100,-86 -60,-90', '#fff', 9);
  El(g, 4, 4, 82, 44, 'rgba(176,112,20,.42)', { filter: 'url(#fSo)' });
  const run = G(g), D = 'M-26,16C-44,36 -34,56 -56,80C-74,100 -70,120 -92,146', ly = [['#C86206', 50], ['#F79312', 42], ['#FFB62E', 25]].map(([c, w]) => Ln(run, D, c, w)), hl = Ln(run, 'M-34,24C-50,40 -44,58 -64,80C-78,96 -78,112 -94,132', '#FFF6CE', 6);
  const dm = G(g); Pa(dm, 'M-80,-14C-82,-70 -40,-98 0,-98C40,-98 82,-70 80,-14C76,24 36,36 0,36C-36,36 -76,24 -80,-14Z', 'url(#gYema)'); Pa(dm, 'M-68,-2C-50,26 44,30 70,-6C56,38 -48,38 -68,-2Z', 'rgba(190,80,4,.32)'); Pa(dm, 'M-52,-46C-46,-72 -20,-84 2,-84C-4,-70 -26,-64 -38,-42C-42,-35 -54,-37 -52,-46Z', '#fff', { opacity: .94 }); El(dm, 34, -64, 9, 6, '#fff', { opacity: .75 });
  const slit = Pa(dm, 'M-12,-30C-34,-18 -40,6 -30,24C-14,20 -2,0 -12,-30Z', '#FFB02A', { stroke: '#D8700A', 'stroke-width': 3 });
  return { g, set(k) { ly.forEach(e => e.setAttribute('stroke-dasharray', `${f1(Math.max(.1, k * 180))} 500`)); hl.setAttribute('stroke-dasharray', `${f1(Math.max(0, k * 180 - 34))} 500`); vis(run, k > .02 ? 1 : 0); vis(slit, k > .02 ? 1 : 0); } };
}
function platoPisto(q) {
  const g = G(q), RX = 400, RY = RX * SQ; seed(29);
  const mango = h => { Pa(h, 'M330,-96L452,-188C476,-204 506,-172 484,-152L372,-44Z', 'url(#gHierro)', { stroke: '#0A0C0E', 'stroke-width': 3 }); Ln(h, 'M362,-104L458,-176', '#C3CDD6', 7, { opacity: .8 }); El(h, 470, -170, 11, 8, '#0A0C0E'); };
  const V = vasija(g, { RX, h: 158, base: .84, body: 'url(#gHierro)', rim: 'url(#gHierroRim)', inn: '#1B1F23', edge: '#07090A', rw: 18, pre: mango});
  El(V.c, 0, 12, RX - 16, RY - 12, 'url(#gTom)'); for (let i = 0; i < 40; i++) { const a = rr() * 6.28; El(V.c, Math.cos(a) * 362 * rj(.86, 1), 12 + Math.sin(a) * 168 * rj(.86, 1), rj(6, 16), rj(3, 7), i % 2 ? '#FF9258' : '#FFB53E', { opacity: .7 }); }
  const it = []; for (let i = 0; i < 330; i++) { const [u, v] = disc(.93), tp = ['roj', 'ver', 'cal', 'ber', 'roj', 'cal', 'ceb', 'ver'][i % 8]; it.push({ u, v, f: (h, x, y) => { dado(h, x, y, tp); if (rr() < .28) Pa(h, smooth(blob(rj(12, 26), rj(6, 11), 8, .3, x + rj(-14, 14), y + rj(0, 14))), pick(['#DB4422', '#E95B34', '#C8361A']), { opacity: .92 }); } }); }
  monton(G(g), RX - 42, 58, it);
  seed(61); const hG = G(g, { transform: 'translate(-6,-66)' }), hu = huevoFrito(hG, 1.12);
  picado(g, 26, () => { const a = rr() * 6.28, r = rj(.62, .95); return [Math.cos(a) * 350 * r, Math.sin(a) * 160 * r - 60 * (1 - r * r) - 8]; }); picado(hG, 9, () => [rj(-140, 150), rj(-80, 50)]); for (let i = 0; i < 26; i++) El(hG, rj(-140, 140), rj(-90, 60), 2.4, 1.8, '#3A2412', { opacity: .75 });
  hojita(g, 214, -76, 1.25, 26); hojita(g, 186, -78, 1.05, -14);
  V.cierra(); const vp = vapor(g, [[-230, -110], [60, -190], [240, -120]], .85);
  // pan que moja en la yema
  const pn = G(g), pw = G(pn, { transform: 'rotate(46)' });
  Pa(pw, 'M-50,-8C-62,-90 -58,-190 -34,-262C-8,-296 58,-290 76,-254C90,-180 78,-80 50,0C28,22 -30,20 -50,-8Z', '#9A5418'); Pa(pw, 'M-44,-8C-56,-90 -52,-186 -30,-256C-8,-284 44,-280 58,-248C70,-176 62,-80 40,-4C22,14 -26,14 -44,-8Z', 'url(#gPan)'); Pa(pw, 'M-34,-10C-44,-88 -40,-182 -22,-244C-6,-262 32,-260 42,-240C52,-172 46,-80 30,-8C16,6 -20,6 -34,-10Z', 'url(#gMiga)');
  seed(71); for (let i = 0; i < 30; i++) El(pw, rj(-28, 34), rj(-236, -30), rj(3, 7), rj(3, 9), i % 3 ? 'rgba(214,160,84,.55)' : '#FFFFF6');
  Pa(pw, 'M-44,-12C-46,-34 -46,-48 -44,-60C-26,-46 -10,-66 8,-52C22,-42 34,-60 48,-50C48,-32 44,-16 40,-2C22,16 -26,16 -44,-12Z', '#FFB52A', { stroke: '#E08A10', 'stroke-width': 3 }); Ln(pw, 'M-30,-34C-28,-22 -26,-12 -20,-6', '#FFF3C4', 7);
  const go = gota(g, '#FFA91E', '#FFF3C4');
  return { g, pan: pn, set(t, k = 1, conPan = 1) { vp(t); const c = clamp(k), dn = clamp(c / .35), up = eInOut(clamp((c - .5) / .5)), y = c < .5 ? lerp(-280, -112, eInOut(dn)) : lerp(-112, -186, up), x = c < .5 ? lerp(210, 14, eInOut(dn)) : lerp(14, 70, up); put(pn, x, y + Math.sin(t * 3) * 3, 1); vis(pn, conPan ? clamp(k / .12) : 0); hu.set(clamp((c - .28) / .5)); const q2 = (t * 1.1) % 1, gy = y + 34 + q2 * q2 * 130; put(go, x - 4, gy, .85); vis(go, conPan && up > .7 && gy < -120 ? 1 : 0); } };
}

// ---------- SÁBADO · SÁNDWICH MIXTO en tabla de madera: dos triángulos, el queso hace hilos ----------
const PX = yaw => { const c = Math.cos(yaw), s = Math.sin(yaw); return (x, y, z) => [x * c - y * s, (x * s + y * c) * .5 - z * .9]; };
function triangulo(q, yaw, sd, esp) { // prisma triangular: cara de corte en y=0 (hacia el espectador), de x=-W a W; punta en y=-D
  const g = G(q), A = PX(yaw), W = 188, Dp = 196, L = [[0, 42, 'pan'], [42, 56, 'que'], [56, 94, 'jam'], [94, 108, 'que'], [108, 150, 'pan']], pt = (x, y, z) => A(x * esp, y, z), P3 = a => line(a.map(v => pt(...v))) + 'Z';
  seed(sd); const w = c => ({ stroke: c, 'stroke-width': 10, 'stroke-linejoin': 'round' });
  Pa(g, P3([[-W, 0, -6], [W, 0, -6], [0, -Dp, -6]]), 'rgba(30,10,0,.5)', { filter: 'url(#fSo)', transform: 'translate(6,20)' });
  L.forEach(([a, b, k]) => { const c = k === 'pan' ? '#C98439' : k === 'que' ? '#F0B22C' : '#DE7F80';[[-W, 1], [W, -1]].forEach(([x]) => Pa(g, P3([[x, 0, a], [0, -Dp, a], [0, -Dp, b], [x, 0, b]]), c, w(c))); });
  // cara del corte por capas
  L.forEach(([a, b, k]) => { const c = k === 'pan' ? '#FBE7BC' : k === 'que' ? '#FFD04A' : '#F4A3A0'; Pa(g, P3([[-W, 0, a], [W, 0, a], [W, 0, b], [-W, 0, b]]), c, { stroke: c, 'stroke-width': 4, 'stroke-linejoin': 'round' }); });
  const at = (x, z) => pt(x, 0, z);
  [[0, 42], [108, 150]].forEach(([a, b], i) => { for (let j = 0; j < 46; j++) { const [x, y] = at(rj(-W + 10, W - 10), rj(a + 8, b - 8)); El(g, x, y, rj(2, 7), rj(1.6, 4), rr() > .45 ? 'rgba(214,160,84,.6)' : '#FFFCEE'); } const e = i ? b : a; Ln(g, line([at(-W, e), at(W, e)]), '#B4682A', 11); Ln(g, line([at(-W, e + (i ? -8 : 8)), at(W, e + (i ? -8 : 8))]), '#E5AE62', 5); });
  // jamón cocido en lonchas onduladas
  [62, 70, 78, 86].forEach((z, i) => Ln(g, smooth([...Array(17)].map((_, j) => { const [x, y] = at(-W + 6 + j * (2 * W - 12) / 16, z); return [x, y + Math.sin(j * 1.9 + i * 2) * 3]; }), false), i % 2 ? '#FFD0CB' : '#D96F74', i % 2 ? 6 : 4));
  // queso fundido: labio con goterones
  const lab = (z, amp, sd2) => { seed(sd2); const n = 34, up = [], dn = [], ds = [...Array(6)].map((_, i) => [(i + rj(.3, .7)) / 6, rj(.35, 1) * amp, rj(.045, .07)]); for (let i = 0; i <= n * 3; i++) { const u = i / (n * 3), [x, y] = at(lerp(-W, W, u), z); up.push([x, y - 8]); let d = 7; ds.forEach(([a, h, ww]) => { const k = Math.abs(u - a) / ww; if (k < 1.5) d = Math.max(d, 7 + h * Math.pow(Math.max(0, 1 - Math.pow(k / 1.5, 2.6)), .7)); }); dn.unshift([x, y + d]); }
    Pa(g, line(up.concat(dn)) + 'Z', 'rgba(150,70,10,.4)', { transform: 'translate(2,7)' }); Pa(g, line(up.concat(dn)) + 'Z', 'url(#gQueso)', { stroke: '#E29A1C', 'stroke-width': 2.5, 'stroke-linejoin': 'round' }); ds.forEach(([a, h]) => { if (h > amp * .4) { const [x, y] = at(lerp(-W, W, a), z); Ln(g, `M${f1(x - 5)},${f1(y)}V${f1(y + h * .72)}`, '#FFFBD8', 6); } }); Ln(g, line([at(-W * .8, z + 4), at(-W * .3, z + 4)]), '#FFF9CC', 5); };
  lab(106, 20, sd + 3); lab(52, 46, sd + 8);
  // tapa tostada con marcas de plancha
  const T3 = P3([[-W, 0, 152], [W, 0, 152], [0, -Dp, 152]]); Pa(g, T3, '#B56B2A', w('#B56B2A')); Pa(g, P3([[-W * .93, -6, 155], [W * .93, -6, 155], [0, -Dp * .95, 155]]), '#E3A552', w('#E3A552'));
  for (let i = 0; i < 26; i++) { const v = rr(), u = rj(-1, 1) * (1 - v) * .9, [x, y] = pt(u * W, -v * Dp, 156); Pa(g, smooth(blob(rj(8, 22), rj(4, 9), 7, .35, x, y)), rr() > .5 ? '#C77D30' : '#F4C67C', { opacity: .55 }); }
  [-.62, -.3, .02, .34, .66].forEach(u => { const a = pt(u * W, -8, 157), v = Math.min(.86, 1 - Math.abs(u) - .08), b = pt(u * W * .98, -v * Dp, 157); if (v > .1) Ln(g, line([a, b]), '#7E3F12', 13, { opacity: .8 }); });
  Ln(g, line([pt(-W * .8, -8, 157), pt(W * .2, -8, 157)]), '#FFE9BC', 6, { opacity: .9 });
  g.at = at; return g;
}
function platoSandwich(q) {
  const g = G(q), RX = 440; sombra(g, 128, 440, 130);
  // tabla
  Pa(g, 'M-392,8L-330,-138C-324,-152 -312,-158 -298,-158H310C326,-158 336,-152 342,-138L420,96C426,118 414,130 396,130H-396C-414,130 -424,118 -418,98Z', 'url(#gMad)', { stroke: '#6E3E18', 'stroke-width': 3 });
  Pa(g, 'M-420,100C-424,120 -414,130 -396,130H396C414,130 424,118 420,98V136C420,156 408,164 392,164H-392C-410,164 -420,156 -420,136Z', 'url(#gMadC)', { stroke: '#4A2810', 'stroke-width': 3 }); seed(41);
  for (let i = 0; i < 15; i++) { const y = lerp(-146, 116, i / 14), k = 1 + (y + 158) / 288 * .27; Ln(g, smooth([-310, -150, 0, 150, 312].map(x => [x * k, y + rj(-6, 6)]), false), i % 3 ? '#8E5426' : '#E0A868', rj(2, 5), { opacity: .5 }); }
  Ln(g, 'M-404,108H380', '#F0C088', 5, { opacity: .8 });
  const hi = G(g), R = G(g), Lf = G(g), tR = triangulo(R, -.42, 17, 1), tL = triangulo(Lf, .42, 37, 1), hf = G(g);
  // hilos de queso entre los dos triángulos
  const hs = [[0, 104, 24], [0, 54, 34], [0, 46, 16]].map(([, z, w]) => ({ z, w, b: Pa(hf, '', '#E29A1C'), a: Pa(hf, '', 'url(#gQueso)'), c: Ln(hf, '', '#FFFBD8', 5) }));
  // patatas de bolsa y hoja al lado
  const vp = vapor(g, [[-170, -230], [20, -200], [190, -230]], .65);
  return { g, set(t, k = 1) { vp(t); const s = lerp(0, 1, eInOut(k)), xL = lerp(-172, -240, s), xR = lerp(172, 240, s), yy = 72; put(Lf, xL, yy, 1.02, -2 * s); put(R, xR, yy, 1.02, 2 * s);
    const A = PX(.42)(188, 0, 0), B = PX(-.42)(-188, 0, 0);
    hs.forEach((h, i) => { const x0 = xL + A[0] * 1.02 - 8, x1 = xR + B[0] * 1.02 + 8, y0 = yy + (A[1] - h.z * .9) * 1.02, gap = x1 - x0, sag = 8 + gap * (.22 + .1 * (i % 3)) + Math.sin(t * 3 + i) * 3, m = (x0 + x1) / 2, th = Math.max(3, h.w * lerp(.62, .2, clamp(gap / 130))), d = e => `M${f1(x0)},${f1(y0 - h.w / 2 - e)}Q${f1(m - gap * .22)},${f1(y0 + sag - th / 2 - e)} ${f1(m)},${f1(y0 + sag - th / 2 - e)}T${f1(x1)},${f1(y0 - h.w / 2 - e)}V${f1(y0 + h.w / 2 + e)}Q${f1(m + gap * .22)},${f1(y0 + sag + th / 2 + e)} ${f1(m)},${f1(y0 + sag + th / 2 + e)}T${f1(x0)},${f1(y0 + h.w / 2 + e)}Z`;
      h.b.setAttribute('d', d(2.5)); h.a.setAttribute('d', d(0)); h.c.setAttribute('d', `M${f1(x0 + 6)},${f1(y0 - 2)}Q${f1(m - gap * .2)},${f1(y0 + sag - 2)} ${f1(m)},${f1(y0 + sag - 2)}`); }); } };
}

// ---------- DOMINGO · SOPA DE FIDEOS en sopera roja ----------
function fideo(q, x, y, l, rot, c) {
  const a = rj(-.6, .6) * l, b = rj(-.5, .5) * l, d = `M${f1(-l)},0C${f1(-l * .4)},${f1(a)} ${f1(l * .3)},${f1(b)} ${f1(l)},${f1(rj(-.2, .2) * l)}`, g = G(q, { transform: `translate(${f1(x)},${f1(y)}) scale(1,.56) rotate(${f1(rot)})` });
  Ln(g, d, 'rgba(150,84,6,.5)', 13, { transform: 'translate(1,7)' }); Ln(g, d, '#D99A2A', 12.5); Ln(g, d, c, 9.5); Ln(g, d, '#FFFBE2', 3, { opacity: .85, transform: 'translate(-1,-3)' });
}
const FID = ['#FFE79A', '#FFDF82', '#FFEDB2', '#F9D672'];
function platoSopa(q) {
  const g = G(q), RX = 400, RY = RX * SQ; seed(37);
  const asa = h => [-1, 1].forEach(d => { Ln(h, `M${d * (RX - 14)},40C${d * (RX + 62)},14 ${d * (RX + 58)},100 ${d * (RX - 44)},98`, '#590E0B', 32); Ln(h, `M${d * (RX - 14)},40C${d * (RX + 62)},14 ${d * (RX + 58)},100 ${d * (RX - 44)},98`, '#C2332A', 25); Ln(h, `M${d * (RX - 4)},34C${d * (RX + 34)},24 ${d * (RX + 42)},46 ${d * (RX + 34)},62`, '#FFB6AC', 6, { opacity: .85 }); });
  const V = vasija(g, { RX, h: 280, base: .5, cuenco: 1, body: 'url(#gRojo)', rim: '#FFF9EE', inn: 'url(#gLozaIn)', edge: '#4D0B08', rw: 18, pre: asa});
  const c = V.c; El(c, 0, 20, RX - 16, RY - 12, 'url(#gCaldo)'); El(c, 0, 8, RX - 18, RY - 14, 'none', { stroke: '#B06A10', 'stroke-width': 16, opacity: .4, transform: 'translate(0,-6)' });
  for (let i = 0; i < 60; i++) { const [u, v] = disc(.95); fideo(c, u * 370, 22 + v * 164, rj(26, 46), rr() * 360, '#E9B44A'); }
  El(c, 0, 20, RX - 16, RY - 12, 'url(#gCaldo)', { opacity: .55 });
  const it = []; for (let i = 0; i < 190; i++) { const [u, v] = disc(.9); it.push({ u, v, f: (h, x, y) => fideo(h, x, y, rj(28, 50), rr() * 360, pick(FID)) }); }
  const zan = (x, y) => { const h = G(c, T(x, y, rj(-30, 30))); }; void zan;
  const cub = (h, x, y, r) => { const a = G(h, T(x, y, r, .72)), w = { 'stroke-width': 8, 'stroke-linejoin': 'round' }; El(a, 2, 24, 32, 12, 'rgba(140,70,4,.45)'); Pa(a, 'M-25,-6L0,6L0,24L-24,11Z', '#E8740F', { stroke: '#E8740F', ...w }); Pa(a, 'M0,6L26,-6L25,11L0,24Z', '#C4570A', { stroke: '#C4570A', ...w }); Pa(a, 'M-25,-6L1,-18L26,-6L0,6Z', '#FFA544', { stroke: '#FFA544', ...w }); Ln(a, 'M-16,-7L0,-14', '#FFF0D8', 5); };
  const pol = (h, x, y, r, s) => { const a = G(h, T(x, y, r, s)); Pa(a, 'M-58,8C-40,-22 20,-30 60,-10C66,8 40,24 0,24C-30,26 -60,22 -58,8Z', 'rgba(130,64,4,.45)', { transform: 'translate(3,9)' }); Pa(a, 'M-58,4C-40,-24 20,-32 60,-12C66,6 40,20 0,20C-30,22 -60,18 -58,4Z', '#F7DDB4', { stroke: '#CFA066', 'stroke-width': 2.5 }); Ln(a, 'M-44,4C-20,-12 14,-18 46,-10M-40,12C-14,0 20,-4 50,-2M-26,16C-4,8 20,6 40,8', '#D9AE74', 3.5); Ln(a, 'M-32,-10C-14,-20 8,-23 26,-20', '#FFFCEE', 6); };
  for (let i = 0; i < 17; i++) { const [u, v] = disc(.84); it.push({ u, v, dv: .1, f: (h, x, y) => cub(h, x, y - 5, rj(-30, 30)) }); }
  [[-.42, .1, -12], [.2, -.32, 10], [.46, .36, 18], [-.12, .56, -4], [-.3, -.5, 8]].forEach(([u, v, r]) => it.push({ u, v, dv: .12, f: (h, x, y) => pol(h, x, y - 8, r, 1.08) }));
  monton(G(c, { transform: 'translate(0,22)' }), 356, 30, it);
  // ojos de caldo y brillo
  for (let i = 0; i < 22; i++) { const a = rr() * 6.28, k = rj(.88, .97), x = Math.cos(a) * 372 * k, y = 20 + Math.sin(a) * 166 * k, r = rj(5, 15); El(c, x, y, r, r * .5, 'rgba(255,240,170,.4)', { stroke: '#FFF1B8', 'stroke-width': 1.8, opacity: .8 }); }
  picado(c, 44, () => { const [u, v] = disc(.9); return [u * 350, 8 + v * 150]; }); hojita(g, -18, -18, 1.25, -18); hojita(g, 14, -16, 1.05, 24);
  V.cierra(); const vp = vapor(g, [[-200, -70], [-20, -120], [200, -80]], .9);
  const cu = cuchara(g, h => { seed(6); El(h, 0, -14, 86, 28, '#F2B534'); for (let i = 0; i < 24; i++) { const [u, v] = disc(.75); fideo(h, u * 74, -22 + v * 22, rj(20, 30), rr() * 360, pick(FID)); } cub(h, -30, -36, 8); cub(h, 28, -32, -12); picado(h, 5, () => [rj(-40, 40), rj(-40, -14)]); }, 1.12);
  // fideos que cuelgan de la cuchara
  const col = [[-66, 100], [-34, 128], [58, 112]].map(([x, l], i) => { const h = G(cu); return { h, x, l, e: [Ln(h, '', '#D99A2A', 13), Ln(h, '', '#FFE79A', 9.5), Ln(h, '', '#FFFBE2', 3)] }; }), go = [0, 1].map(() => gota(g, '#F6B93A', '#FFF6CE'));
  return { g, set(t, k = 1) { vp(t); const m = eInOut(k), y = lerp(80, -130, m); put(cu, 24, y + Math.sin(t * 3) * 3, 1, lerp(8, 0, m)); vis(cu, k > 0 ? 1 : 0); col.forEach((o, i) => { const l = Math.max(4, Math.min(o.l, 34 - y - 24)), s = Math.sin(t * 3.4 + i) * 9, d = `M${o.x},8C${o.x - 8},${f1(22 + l * .3)} ${f1(o.x + 12 + s * .5)},${f1(22 + l * .6)} ${f1(o.x + s)},${f1(20 + l)}`; o.e.forEach(e => e.setAttribute('d', d)); vis(o.h, k > .15 ? 1 : 0); });
    go.forEach((e, i) => { const c2 = (t * 1.3 + i * .5) % 1, gy = y + 82 + c2 * c2 * 150; put(e, 20 + i * 42, gy, .8); vis(e, m > .85 && gy < 44 ? 1 : 0); }); } };
}
const PLATOS = { len: platoLentejas, tor: platoTortilla, cre: platoCrema, gar: platoGarbanzos, pis: platoPisto, san: platoSandwich, sop: platoSopa };
const DIAS = [['LUNES', 'len'], ['MARTES', 'tor'], ['MIÉRCOLES', 'cre'], ['JUEVES', 'gar'], ['VIERNES', 'pis'], ['SÁBADO', 'san'], ['DOMINGO', 'sop']];

// ---------- fondos: un color por día, que contraste con el plato ----------
const FONDO = { mesa: ['#2F6A8C', '#17405C', '#081A28'], len: ['#2C7377', '#134548', '#062224'], tor: ['#A03B47', '#641C29', '#2C0A12'], cre: ['#B25A32', '#74331A', '#34140A'], gar: ['#6B4390', '#3E2360', '#190C2C'], pis: ['#7E8B34', '#4A5518', '#1E2408'], san: ['#2B6E9C', '#15415F', '#071D2D'], sop: ['#2E7A66', '#144A3E', '#06211B'] };
function lienzo(box, c) {
  const svg = page(box), id = uid('fo'), [a, b, d] = FONDO[c];
  mk('rect', { x: 0, y: 0, width: 1080, height: 1920, fill: `url(#${id})` }, svg); svg.querySelector('defs').insertAdjacentHTML('beforeend', `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="540" cy="1000" r="1080" gradientTransform="translate(540,0) scale(.82,1) translate(-540,0)"><stop offset="0" stop-color="${a}"/><stop offset=".5" stop-color="${b}"/><stop offset="1" stop-color="${d}"/></radialGradient>`);
  return svg;
}
const zoom = (g, x, y, k) => g.setAttribute('transform', `translate(${x},${y}) scale(${k.toFixed(4)}) translate(${-x},${-y})`);
// postura de reposo de cada plato (sin cubierto que tape la comida)
const REPOSO = { len: [0], tor: [0], cre: [.63], gar: [0], pis: [.8, 0], san: [.75], sop: [0] };
// mesa con los siete: [plato, x, y, escala, protagonista?], de atrás adelante
function mesa(q, L) { return L.map(([k, x, y, s, prot]) => { const h = G(q, T(x, y, 0, s)); return { k, h, P: PLATOS[k](h), prot }; }); }
const MESA_A = [['tor', 545, 694, .37], ['len', 216, 772, .40], ['san', 866, 764, .39], ['cre', 540, 894, .40], ['gar', 246, 1012, .46], ['sop', 838, 1008, .46], ['pis', 516, 1262, .93, 1]];
const MESA_B = [['san', 545, 712, .37], ['tor', 216, 768, .40], ['cre', 866, 752, .39], ['sop', 540, 890, .41], ['gar', 246, 1016, .46], ['pis', 832, 1010, .45], ['len', 540, 1290, .95, 1]];

// ---------- ARRANQUE: la mesa entera, corte al queso y corte a la cuchara de fideos ----------
ILL.gancho = (box, o) => {
  const svg = lienzo(box, 'mesa'), v = [0, 1, 2, 3].map(() => G(svg)), M1 = mesa(v[0], o.b ? MESA_B : MESA_A), S = platoSandwich(G(v[1], T(540, 1040, 0, 1.06))), F = platoSopa(G(v[2], T(540, 990, 0, 1.02))), M2 = o.b ? [] : mesa(v[3], MESA_B);
  const c = [0, .95, 1.85, 2.8], gesto = (M, k, e, t) => M.forEach(m => { const f = m.prot; m.P.set(t + .7, ...(f ? [k] : REPOSO[m.k])); const [, x, y, s] = (M === M2 || o.b ? MESA_B : MESA_A).find(q => q[0] === m.k); put(m.h, lerp(540, x, 1 + .02 * e), y + (f ? 0 : -6 * e), s * (1 + (f ? .055 : .02) * e)); });
  return (lt, D, t) => {
    const i = o.b || lt < c[1] ? 0 : lt < c[2] ? 1 : lt < c[3] ? 2 : 3; v.forEach((g, j) => vis(g, i === j ? 1 : 0));
    if (i === 0) gesto(M1, lerp(o.b ? .7 : .62, 1, clamp(lt / .8)), clamp(lt / c[1]), t);
    else if (i === 1) { zoom(v[1], 540, 1040, lerp(1, 1.04, p(lt, c[1], .8))); S.set(t, clamp(p(lt, c[1], .7))); }
    else if (i === 2) { zoom(v[2], 540, 990, lerp(1, 1.03, p(lt, c[2], .9))); F.set(t, clamp(lerp(.25, 1, p(lt, c[2], .6)))); }
    else gesto(M2, clamp(lerp(.3, 1, p(lt, c[3], .8))), clamp(p(lt, c[3], D - c[3])), t);
  };
};
// ---------- UN DÍA: su plato y su gesto ----------
ILL.dia = (box, o) => {
  const svg = lienzo(box, o.plato), Z = G(svg), y = { len: 1010, tor: 1010, cre: 960, gar: 980, pis: 1030, san: 1050, sop: 970 }[o.plato], P = PLATOS[o.plato](G(Z, T(o.plato === 'pis' ? 510 : 540, y, 0, { len: 1.03, tor: 1.05, san: 1.03 }[o.plato] || 1)));
  return (lt, D, t) => { zoom(Z, 540, y + 40, lerp(.985, 1.035, eOut(clamp(lt / D)))); P.set(t, clamp(p(lt, .25, o.plato === 'tor' ? 2.5 : 1.35))); };
};
// ---------- CIERRE: los siete, cada uno con su día ----------
const FINAL = [['len', 206, 732, .385], ['tor', 540, 732, .37], ['cre', 874, 720, .375], ['gar', 292, 988, .47], ['pis', 780, 994, .47], ['san', 292, 1322, .46], ['sop', 788, 1302, .46]];
const ETQ = [[206, 856], [540, 856], [874, 876], [292, 1152], [780, 1152], [292, 1444], [788, 1482]];
ILL.final = (box, o) => {
  const svg = lienzo(box, 'mesa'), M = mesa(svg, FINAL);
  const E = ETQ.map(([x, y], i) => { const g = G(svg), n = DIAS[i][0], w = n.length * 23 + 46; mk('rect', { x: -w / 2, y: -27, width: w, height: 54, rx: 27, fill: '#FFC83D' }, g); mk('text', { x: 0, y: 12, 'text-anchor': 'middle', fill: '#0B2233', style: 'font:800 33px Inter;letter-spacing:1px' }, g).textContent = n; return { g, x, y }; });
  return (lt, D, t) => {
    M.forEach((m, i) => { const [, x, y, s] = FINAL[i], k = lerp(.8, 1, eBack(clamp(p(lt, i * .05, .3)))); put(m.h, x, y, s * k); const R0 = REPOSO[m.k]; m.P.set(t + i * .4, ...(m.k === 'san' ? [.72 + .28 * Math.sin(t * 1.6)] : R0)); });
    E.forEach((e, i) => { const k = eBack(clamp(p(lt, .2 + i * .07, .28))), pul = i === 0 ? 1 + .07 * Math.max(0, Math.sin((lt - 1.9) * 5)) * (lt > 1.9 ? 1 : 0) : 1; put(e.g, e.x, e.y, Math.max(.001, k * pul)); vis(e.g, k > .01 ? 1 : 0); });
  };
};
// ---------- textos ----------
const semana = i => `<div class="sem">${['L', 'M', 'X', 'J', 'V', 'S', 'D'].map((l, j) => `<i class="${j < i ? 'ya' : j === i ? 'hoy' : ''}">${l}</i>`).join('')}</div>`;
SCENES.gancho = ({ s, add }) => { add(md(s.title), 'c title hk', 'top:272px;padding:0 30px', { raw: true }); add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1558px', { raw: true }); };
SCENES.dia = ({ s, add }) => { add(semana(s.n - 1), 'c', 'top:206px', { raw: true }); add(s.dia, 'c dia', 'top:304px', { at: -.25, dy: 0, scale: .7 }); add(s.title, 'c title', 'top:462px;padding:0 20px', { at: -.15, dy: 24 }); };
SCENES.cierre = ({ s, add }) => { add(md(s.title), 'c title fin', 'top:300px;padding:0 40px', { at: -.25, dy: 30 }); };
// el subtítulo no pasa a la escena siguiente y los rótulos que salen se van con el corte
window.ON_RENDER = () => { if (window._sub) return; window._sub = 1; chunks.forEach(c => { const e = R.scenes.find(s => c.start >= s.start && c.start < s.end); if (e) c.hold = Math.min(c.hold, e.end - .02); }); };
// cortes limpios: la escena que entra tapa del todo a la que sale (sin platos superpuestos)
['gancho', 'dia', 'final'].forEach(k => { const f = ILL[k]; ILL[k] = (box, o) => { const run = f(box, o), sc = box.parentNode; return (lt, D, t) => { run(lt, D, t); sc.style.opacity = lt >= -.004 ? 1 : 0; if (k !== 'final' && lt > D - .1) sc.querySelectorAll(':scope > .a').forEach(e => { e.style.opacity = Math.max(0, 1 - (lt - D + .1) / .1); }); }; }; });
