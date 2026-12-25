// Canapés de última hora (n30, variación 8 «otra voz») — ilustraciones, escenas y fondo propios.
// Se ejecuta dentro de engine.html (helpers: mk, div, p, lerp, eBack, eOut, eInOut, clamp, rnd, hexMix, md, chipHTML, ILL, SCENES…).
// Coordenadas de página (1080×1920). En los pasos los dibujos quedan entre y≈680 e y≈1400 (subtítulos en 1430).
// Cada canapé se dibuja por capas (pan, untado, relleno, remate) para poder montarlo en directo con el MISMO dibujo del plato.

const f1 = n => (+n).toFixed(1);
const page = (box, defs = '') => {
  box.innerHTML = `<svg viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden"><defs>${defs}</defs></svg>`;
  return box.firstChild;
};
let uid = 0;
// at('palabra'): segundo de la escena en que la voz la dice (vale para las dos voces)
R.scenes.forEach(s => { if (s.illus) s.illus.at = (re, def) => { const w = (s.words || []).find(w => re.test(w.w)); return w ? w.start - s.start : def; }; });
const G = (parent, attrs = {}) => mk('g', attrs, parent);
const P = (parent, d, fill, extra = {}) => mk('path', { d, fill, ...extra }, parent);
const L = (parent, d, stroke, w, extra = {}) => mk('path', { d, fill: 'none', stroke, 'stroke-width': f1(w), 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra }, parent);
const El = (parent, cx, cy, rx, ry, fill, extra = {}) => mk('ellipse', { cx: f1(cx), cy: f1(cy), rx: f1(rx), ry: f1(ry), fill, ...extra }, parent);
const vis = (el, on) => el.setAttribute('opacity', on > 0 ? (Math.min(1, on)).toFixed(2) : 0);
const tr = (g, x, y, r = 0, s = 1) => g.setAttribute('transform', `translate(${f1(x)},${f1(y)}) rotate(${f1(r)}) scale(${s.toFixed(3)})`);
const zoomT = (g, cx, cy, s, dx = 0, dy = 0) => g.setAttribute('transform', `translate(${f1(cx + dx)},${f1(cy + dy)}) scale(${s.toFixed(3)}) translate(${-cx},${-cy})`);
const clipOf = (node, d) => { const svg = node.ownerSVGElement, id = 'cp' + (++uid), c = mk('clipPath', { id }, svg.querySelector('defs')); mk('path', { d }, c); return `url(#${id})`; };
const RNG = s => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
const smooth = (pts, closed = true) => {
  const n = pts.length, at = i => closed ? pts[(i + n) % n] : pts[clamp(i, 0, n - 1)]; let d = `M${f1(pts[0][0])},${f1(pts[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2);
    d += ` C${f1(p1[0] + (p2[0] - p0[0]) / 6)},${f1(p1[1] + (p2[1] - p0[1]) / 6)} ${f1(p2[0] - (p3[0] - p1[0]) / 6)},${f1(p2[1] - (p3[1] - p1[1]) / 6)} ${f1(p2[0])},${f1(p2[1])}`;
  }
  return closed ? d + 'Z' : d;
};
const SQ = .54;   // aplastado del plano del suelo: tres cuartos

const lg = (id, stops, x2 = 1, y2 = 0) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a != null ? ` stop-opacity="${a}"` : ''}/>`).join('')}</linearGradient>`;
const rg = (id, stops, cx = .4, cy = .35, r = .7) => `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a != null ? ` stop-opacity="${a}"` : ''}/>`).join('')}</radialGradient>`;
const DEFS = [
  // pan de molde tostado: cara, canto tostado y miga del canto
  rg('tTop', [[0, '#F3CC86'], [.6, '#E4AC58'], [1, '#B9732A']], .45, .4, .65),
  lg('tE', [[0, '#C98238'], [.4, '#B36B26'], [1, '#6F3C12']]), lg('tM', [[0, '#FBE3B0'], [.45, '#EFC985'], [1, '#A87638']]),
  // barra: corteza alrededor y miga arriba
  rg('bTop', [[0, '#FBE6B6'], [.7, '#F0C983'], [1, '#D29A4C']], .45, .4, .65),
  lg('bE', [[0, '#C67A30'], [.4, '#A85C1C'], [1, '#5E2F0C']]), lg('bM', [[0, '#DB9244'], [.35, '#BE7028'], [1, '#6E3A10']]),
  rg('cheese', [[0, '#FFFFFF'], [.65, '#FBF7EE'], [1, '#DDD5C6']], .4, .3, .75), lg('cheeseS', [[0, '#F4EEE1'], [1, '#B9AE9B']]),
  rg('butter', [[0, '#FFF6C6'], [.6, '#FCE68E'], [1, '#E3BC4E']], .4, .3, .75), lg('butterS', [[0, '#F6DC86'], [1, '#B98C2C']]),
  rg('mayo', [[0, '#FFFCEB'], [.6, '#FBEFC4'], [1, '#DEC67E']], .4, .3, .75), lg('mayoS', [[0, '#F3E3AE'], [1, '#B79A54']]),
  lg('sal', [[0, '#FFB584'], [.35, '#FB8A4E'], [1, '#D9501F']], 0, 1), lg('salD', [[0, '#F98B50'], [.5, '#E9632B'], [1, '#B03A10']], 0, 1),
  rg('white', [[0, '#FFFFFF'], [.75, '#FBF9F4'], [1, '#DAD5CA']], .42, .35, .7), lg('whiteS', [[0, '#F6F1E4'], [1, '#CFC3AC']]),
  rg('yolk', [[0, '#FFE88A'], [.6, '#FFD449'], [1, '#F2AE22']], .42, .36, .7),
  lg('piq', [[0, '#FF6A4A'], [.4, '#E2281C'], [1, '#97100F']], .25, 1), lg('anch', [[0, '#F0BE98'], [.35, '#CF8562'], [.72, '#A9583B'], [1, '#7A3322']], .1, 1),
  lg('steel', [[0, '#8b949c'], [.3, '#e3e8ec'], [.55, '#ffffff'], [.8, '#b4bcc4'], [1, '#7a838b']], .2, 1), lg('steelH', [[0, '#eef2f5'], [.5, '#b9c1c8'], [1, '#6f787f']], .1, 1),
  lg('porc', [[0, '#FFFFFF'], [.55, '#F7F4EE'], [1, '#DDD7CC']], .2, 1), lg('porcS', [[0, '#B9BFC0'], [.25, '#EEF0EF'], [.55, '#FFFFFF'], [1, '#9AA3A5']]), lg('porcIn', [[0, '#DCD7CD'], [.35, '#F3F0EA'], [1, '#FFFFFF']], .1, 1),
  lg('wood', [[0, '#C58A4F'], [.5, '#A56B34'], [1, '#7E4C20']], .3, 1), lg('woodS', [[0, '#6b3e18'], [.4, '#96602f'], [1, '#4c290d']]),
  rg('gl', [[0, '#fff', .95], [1, '#fff', 0]], .5, .5, .5), rg('sh', [[0, '#1a0e04', .55], [.55, '#1a0e04', .38], [1, '#1a0e04', 0]], .5, .5, .5),
  rg('drop', [[0, '#F2FBFF'], [.5, '#9FD6EE'], [1, '#4E9CC0']], .35, .3, .8),
  rg('lem', [[0, '#FFF6B4'], [.7, '#FBDC4E'], [1, '#E0AE1E']], .5, .5, .55)
].join('') + '<filter id="bl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter><filter id="bl2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>';

// ---- fondo: motas muy tenues, detrás de todo ----
(() => {
  const DECO = document.getElementById('deco');
  const vv = [...Array(8)].map(() => { const r = 30 + rnd() * 50; return { d: div('mota', null, `width:${r * 2}px;height:${r * 2}px`, DECO), x: 170 + rnd() * 740, r, v: 22 + rnd() * 18, ph: rnd() * 2000 }; });
  window.ON_RENDER = t => {
    for (const b of vv) {
      const k = ((t * b.v + b.ph) % 1200) / 1200, y = lerp(1560, 320, k);
      b.d.style.transform = `translate(${f1(b.x - b.r + Math.sin(t * .5 + b.ph) * 30)}px,${f1(y - b.r)}px)`;
      b.d.style.opacity = f1(Math.sin(Math.PI * k));
    }
  };
})();

// ================= piezas =================
// contorno en el plano del suelo → pantalla (tres cuartos). n: exponente de superelipse (2 = redondo, 5 = pan cuadrado)
function outline(a, b, n = 2, rot = 0, sd = 1, wob = .012, N = 40) {
  const R = RNG(sd * 31 + 7), ph = [R() * 6.3, R() * 6.3, R() * 6.3], c = Math.cos(rot), s = Math.sin(rot), out = [];
  for (let i = 0; i < N; i++) {
    const t = i / N * Math.PI * 2, ct = Math.cos(t), st = Math.sin(t), k = 1 + wob * (Math.sin(3 * t + ph[0]) + .7 * Math.sin(5 * t + ph[1]) + .5 * Math.sin(9 * t + ph[2]));
    const x = Math.sign(ct) * Math.pow(Math.abs(ct), 2 / n) * a * k, y = Math.sign(st) * Math.pow(Math.abs(st), 2 / n) * b * k;
    out.push([x * c - y * s, (x * s + y * c) * SQ]);
  }
  return out;
}
const mv = (pts, dx, dy, k = 1) => pts.map(([x, y]) => [x * k + dx, y * k + dy]);

// rebanada con grosor: pila de contornos con degradado lateral, poros en el canto y cara tostada con textura
function rebanada(g, pts, T, kind, sd) {
  const R = RNG(sd * 17 + 5), E = kind === 'b' ? 'url(#bE)' : 'url(#tE)', M = kind === 'b' ? 'url(#bM)' : 'url(#tM)';
  for (let d = T; d >= 0; d -= 2) P(g, smooth(mv(pts, 0, d)), d > T - 6 || d < 5 ? E : M);
  // poros o grietas del canto visible (mitad delantera)
  const low = pts.map((q, i) => { const a = pts[(i + pts.length - 1) % pts.length], b = pts[(i + 1) % pts.length]; return { x: q[0], y: q[1], f: -(b[0] - a[0]) > 3 }; }); const mxx = Math.max(...pts.map(q => q[0])); for (let i = low.length - 1; i >= 0; i--) if (!low[i].f || Math.abs(low[i].x) > mxx * .9) low.splice(i, 1);
  for (let i = 0; i < 26; i++) {
    const q = low[Math.floor(R() * low.length)], h = 8 + R() * (T - 15);
    if (kind === 'b') L(g, `M${f1(q.x - 5)},${f1(q.y + h)} l${f1(5 + R() * 9)},${f1(R() * 3 - 1)}`, R() < .5 ? '#7A4012' : '#E9AE66', 1.6, { opacity: .55 });
    else El(g, q.x + R() * 8 - 4, q.y + h, 1.6 + R() * 3, 1.2 + R() * 1.7, R() < .65 ? '#B98A48' : '#FFF1CF', { opacity: .8 });
  }
  const top = smooth(pts); P(g, top, kind === 'b' ? 'url(#bTop)' : 'url(#tTop)');
  const inn = G(g, { 'clip-path': clipOf(g, top) });
  const mx = Math.max(...pts.map(q => q[0])), my = Math.max(...pts.map(q => q[1]));
  for (let i = 0; i < 60; i++) { const a = R() * 6.3, r = Math.sqrt(R()); El(inn, Math.cos(a) * r * mx, Math.sin(a) * r * my, 1.5 + R() * 4, 1 + R() * 2.2, R() < .6 ? '#A9662A' : '#FFEBC0', { opacity: .28 + R() * .35 }); }
  L(g, top, kind === 'b' ? '#8A4A16' : '#9C5A1E', kind === 'b' ? 5 : 4, { opacity: .75 });
  L(g, smooth(mv(pts, 0, 1.5, .965)), '#FFE3A8', 2.4, { opacity: .55 });
}
// untado cremoso con grosor, ondas del cuchillo y brillo
function untado(g, pts, T, id, sd, line) {
  const w = pts.map(([x, y], i) => { const k = 1 + .035 * Math.sin(i * 1.7 + sd) + .025 * Math.sin(i * .9 + sd * 2); return [x * k, y * k]; });
  P(g, smooth(mv(w, 0, 4)), 'rgba(70,35,5,.35)');
  for (let d = 0; d <= T; d += 2) P(g, smooth(mv(w, 0, -d, 1 - .03 * d / T)), `url(#${id}S)`);
  const top = smooth(mv(w, 0, -T, .97)); P(g, top, `url(#${id})`);
  const inn = G(g, { 'clip-path': clipOf(g, top) }), mx = Math.max(...pts.map(q => q[0])), my = Math.max(...pts.map(q => q[1]));
  for (let i = 0; i < 4; i++) { const y = -T - my * .75 + i * my * .5; L(inn, `M${f1(-mx)},${f1(y + 8)} Q${f1(-mx * .3)},${f1(y - 14)} ${f1(mx * .1)},${f1(y + 4)} T${f1(mx)},${f1(y)}`, line, 4, { opacity: .5 }); L(inn, `M${f1(-mx)},${f1(y + 3)} Q${f1(-mx * .3)},${f1(y - 19)} ${f1(mx * .1)},${f1(y - 1)} T${f1(mx)},${f1(y - 5)}`, '#fff', 3, { opacity: .7 }); }
}
// eneldo: tallo con ramitas finas
function eneldo(g, x, y, s, rot, sd = 1) {
  const q = G(g); tr(q, x, y, rot, s); const R = RNG(sd * 91 + 3);
  L(q, 'M0,0 Q6,-34 0,-74', '#2C6B22', 3.4);
  for (let i = 0; i < 9; i++) for (const sd of [-1, 1]) {
    const y0 = -10 - i * 7.2, ln = 27 - i * 1.9, a = .55 + R() * .25, x0 = 4 * Math.sin((-y0) / 74 * Math.PI), x1 = x0 + sd * Math.cos(a) * ln, y1 = y0 - Math.sin(a) * ln;
    L(q, `M${f1(x0)},${f1(y0)} L${f1(x1)},${f1(y1)}`, i % 2 ? '#4FA03A' : '#3A8A2C', 2.2);
    for (let j = 1; j < 4; j++) { const k = j / 4, bx = lerp(x0, x1, k), by = lerp(y0, y1, k); L(q, `M${f1(bx)},${f1(by)} l${f1(sd * 3)},${f1(-9 + j)} M${f1(bx)},${f1(by)} l${f1(sd * 9 - j)},${f1(1)}`, '#6BBE4C', 1.7); }
  }
  return q;
}
// pétalo de salmón: lámina doblada, borde claro y vetas de grasa que siguen la curva
function lamina(g, x, y, w, h, rot, dark, sd) {
  const q = G(g); tr(q, x, y, rot); const R = RNG(sd * 53 + 11), e = (R() - .5) * w * .14;
  const d = `M${f1(-w / 2)},${f1(h * .1)} C${f1(-w * .54)},${f1(-h * .62)} ${f1(-w * .2 + e)},${f1(-h * .74)} ${f1(e)},${f1(-h * .66)} C${f1(w * .26 + e)},${f1(-h * .58)} ${f1(w * .56)},${f1(-h * .5)} ${f1(w / 2)},${f1(h * .12)} C${f1(w * .3)},${f1(h * .42)} ${f1(-w * .3)},${f1(h * .42)} ${f1(-w / 2)},${f1(h * .1)}Z`;
  P(q, d, 'rgba(110,30,5,.4)', { transform: 'translate(3,5)' });
  P(q, d, dark ? 'url(#salD)' : 'url(#sal)');
  const c = G(q, { 'clip-path': clipOf(g, d) });
  for (let i = 1; i < 5; i++) { const k = 1 - i * .2, o = h * .1; L(c, `M${f1(-w * .5 * k)},${f1(h * .16 + o)} C${f1(-w * .52 * k)},${f1(-h * .6 * k + o * i * .5)} ${f1(-w * .1)},${f1(-h * .72 * k + o * i * .5)} ${f1(e)},${f1(-h * .66 * k + o * i * .5)} S${f1(w * .52 * k)},${f1(-h * .46 * k + o * i * .4)} ${f1(w * .5 * k)},${f1(h * .2 + o)}`, '#FFDCC2', i === 1 ? 2 : 3.2 - i * .3, { opacity: .8 }); }
  L(q, d, '#FFD0AE', 2.6, { opacity: .75 });
  El(q, -w * .2, -h * .42, w * .13, h * .07, 'url(#gl)', { transform: `rotate(-24 ${f1(-w * .2)} ${f1(-h * .42)})` });
}
// gamba cocida y pelada, enroscada, con anillos, vientre claro y cola en abanico
function gamba(g, x, y, s, rot) {
  const q = G(g); tr(q, x, y, rot, s);
  const R0 = 56, a0 = -.35, a1 = -4.35, N = 7, th = k => lerp(58, 25, Math.pow(k, 1.25));
  const pt = (a, r) => [Math.cos(a) * r, Math.sin(a) * r * .86], F = ([a, b]) => `${f1(a)},${f1(b)}`;
  // cola
  const te = a1 - .05, [tx, ty] = pt(te, R0), dir = Math.atan2(-Math.cos(te) * .86, Math.sin(te)) * 180 / Math.PI;
  const tl = G(q); tr(tl, tx, ty, dir);
  for (const [r, c] of [[-34, '#E2461F'], [34, '#D83E1A'], [-13, '#F0592C'], [13, '#F0592C']]) { const u = G(tl, { transform: `rotate(${r})` }); P(u, 'M-4,0 C6,-17 34,-17 47,-3 C36,14 8,13 -4,0Z', c); L(u, 'M4,-1 L40,-3', '#FFB08A', 2.4, { opacity: .85 }); }
  // sombra bajo el cuerpo
  for (let i = N - 1; i >= 0; i--) {
    const k0 = i / N, k1 = (i + 1.18) / N, A = lerp(a0, a1, k0), B = lerp(a0, a1, Math.min(1.02, k1)), m = (A + B) / 2, t0 = th(k0), t1 = th(Math.min(1, k1)), tm = (t0 + t1) / 2;
    const o0 = pt(A, R0 + t0 * .52), o1 = pt(B, R0 + t1 * .47), oc = pt(m, R0 + tm * .52 + 11), i0 = pt(A, R0 - t0 * .5), i1 = pt(B, R0 - t1 * .5), ic = pt(m, R0 - tm * .5 - 1);
    const d = `M${F(o0)} Q${F(oc)} ${F(o1)} L${F(i1)} Q${F(ic)} ${F(i0)} Z`;
    P(q, d, '#FFC3A6'); const c = G(q, { 'clip-path': clipOf(g, d) });
    L(c, `M${F(o0)} Q${F(oc)} ${F(o1)}`, '#F2673A', tm * .62, { opacity: .85 }); L(c, `M${F(o0)} Q${F(oc)} ${F(o1)}`, '#E4481E', tm * .26, { opacity: .7 });
    L(c, `M${F(i0)} Q${F(ic)} ${F(i1)}`, '#FFF0E4', tm * .3, { opacity: .95 });
    L(c, `M${F(o0)} L${F(i0)}`, '#D9431B', 5, { opacity: .6 });
    const h0 = pt(lerp(A, B, .25), R0 + tm * .26), h1 = pt(lerp(A, B, .72), R0 + tm * .24), hc = pt(m, R0 + tm * .3 + 4);
    L(q, `M${F(h0)} Q${F(hc)} ${F(h1)}`, '#FFF', 4.2, { opacity: .85 });
    L(q, d, '#C23A14', 1.6, { opacity: .5 });
  }
  // corte de la cabeza (carne blanca)
  const [hx, hy] = pt(a0 + .03, R0); El(q, hx, hy, 29, 13, '#FFE9DC', { transform: `rotate(${f1(a0 * 57)} ${f1(hx)} ${f1(hy)})`, stroke: '#F08A64', 'stroke-width': 3 }); El(q, hx - 4, hy - 2, 14, 5, '#fff', { opacity: .8, transform: `rotate(${f1(a0 * 57)} ${f1(hx)} ${f1(hy)})` });
  return q;
}
// tira a lo largo de una línea, con ancho variable: devuelve contorno
function tira(line, w) {
  const n = line.length, A = [], B = [];
  line.forEach(([x, y], i) => { const a = line[Math.max(0, i - 1)], b = line[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l, k = w(i / (n - 1)); A.push([x + nx * k, y + ny * k]); B.unshift([x - nx * k, y - ny * k]); });
  return smooth([...A, ...B]);
}

// ===== los tres canapés: origen = centro de la cara de arriba del pan; ≈ 270 px de ancho a escala 1 =====
function base(parent, sd, w = 150) {
  const g = G(parent); El(g, 8, 46, w * 1.08, w * .56, 'url(#sh)');
  return { g, pan: G(g), unt: G(g), top: G(g), rem: G(g), gl: [] };
}
const glint = (o, parent, x, y, rx, ry, r) => { const e = El(parent, x, y, rx, ry, 'url(#gl)', { transform: `rotate(${r} ${x} ${y})` }); o.gl.push(e); };
const CAN = {
  salmon(parent, sd = 1) {
    const o = base(parent, sd), pts = outline(132, 132, 2, 0, sd, .008);
    rebanada(o.pan, pts, 36, 't', sd); untado(o.unt, mv(pts, 0, 0, .86), 12, 'cheese', sd, '#D9D0BF');
    const s = o.top, y = -25;
    El(s, 4, y + 14, 92, 40, 'rgba(120,60,20,.28)');
    [[-52, -14, 92, 78, -30, 1], [50, -16, 94, 78, 28, 1], [0, -34, 104, 84, 2, 1], [-66, 10, 84, 60, -52, 0], [66, 8, 84, 60, 50, 0], [-26, -16, 80, 66, -16, 0], [30, -16, 80, 64, 18, 0], [2, -8, 62, 54, 4, 1], [-34, 20, 92, 58, -12, 0], [36, 22, 92, 56, 13, 0], [0, 12, 54, 40, -6, 0]]
      .forEach(([x, yy, w, h, r, d], i) => lamina(s, x, y + yy, w, h, r, d, sd * 20 + i));
    eneldo(o.rem, 34, y - 6, 1.02, 34, sd); eneldo(o.rem, 30, y - 2, .8, -8, sd + 1);
    glint(o, o.rem, -46, y - 44, 17, 7, -30); glint(o, o.rem, -38, y + 14, 16, 6, -14);
    return o;
  },
  huevo(parent, sd = 1) {
    const o = base(parent, sd, 152), pts = outline(116, 116, 6, .52, sd, .006, 48);
    rebanada(o.pan, pts, 36, 't', sd); untado(o.unt, mv(pts, 0, 0, .87), 8, 'mayo', sd, '#E3CF92');
    const s = o.top, ex = -6, ey = -15, R = RNG(sd * 77 + 1);
    // rodaja de huevo con grosor
    const eg = outline(100, 92, 2, .2, sd + 3, .008);
    P(s, smooth(mv(eg, ex + 4, ey + 3)), 'rgba(110,70,10,.35)');
    for (let d = 6; d <= 15; d += 1.5) P(s, smooth(mv(eg, ex, ey - d)), 'url(#whiteS)');
    P(s, smooth(mv(eg, ex, ey - 16)), 'url(#white)');
    const yk = outline(62, 60, 2, 0, sd + 9, .014), yx = ex - 14, yy = ey - 11;
    P(s, smooth(mv(yk, yx, yy)), '#E08A08'); P(s, smooth(mv(yk, yx, yy, .95)), 'url(#yolk)');
    const c = G(s, { 'clip-path': clipOf(s, smooth(mv(yk, yx, yy, .95))) });
    for (let i = 0; i < 70; i++) { const a = R() * 6.3, r = Math.sqrt(R()); El(c, yx + Math.cos(a) * r * 58, yy + Math.sin(a) * r * 31, 1.4 + R() * 2.6, 1 + R() * 1.4, R() < .5 ? '#E9A524' : '#FFF3B8', { opacity: .75 }); }
    L(s, smooth(mv(eg, ex, ey - 16, .97)), '#fff', 2.5, { opacity: .9 });
    // gamba encima, hacia atrás, para que la yema se vea
    El(o.rem, 34, ey - 20, 62, 17, 'rgba(90,40,5,.35)');
    gamba(o.rem, 34, ey - 62, .98, -14);
    for (let i = 0; i < 9; i++) { const x = -88 + R() * 110, y = ey - 12 + R() * 22; L(o.rem, `M${f1(x)},${f1(y)} l${f1(5 + R() * 4)},${f1(R() * 6 - 3)}`, i % 2 ? '#3E8F2F' : '#5DB044', 4.4); }
    glint(o, o.rem, yx - 22, yy - 9, 12, 4, -12);
    return o;
  },
  anchoa(parent, sd = 1) {
    const o = base(parent, sd, 158), pts = outline(150, 92, 2.5, -.42, sd, .014);
    rebanada(o.pan, pts, 38, 'b', sd); untado(o.unt, mv(pts, 0, 0, .87), 7, 'butter', sd, '#E5C65E');
    const s = o.top, y = -13, R = RNG(sd * 41 + 9);
    // el eje de la barra en pantalla sube hacia la derecha
    const ax = k => { const a = -.42, u = lerp(-112, 112, k); return [u * Math.cos(a), u * Math.sin(a) * SQ]; };
    // tira ancha de piquillo, brillante, con pliegue
    const pl = [...Array(9)].map((_, i) => { const [x, yy] = ax(i / 8); return [x * 1.0, y + yy + Math.sin(i * .95) * 3]; }), pw = k => 36 * (.82 + .18 * Math.sin(k * 7 + sd)) * Math.min(1, .55 + 3 * Math.min(k, 1 - k));
    const pd = tira(pl, pw); P(s, pd, 'rgba(100,20,0,.4)', { transform: 'translate(3,9)' });
    for (let d = 8; d > 0; d -= 2) P(s, pd, '#8E100D', { transform: `translate(0,${d})` });
    P(s, pd, 'url(#piq)'); const pc = G(s, { 'clip-path': clipOf(s, pd) });
    for (let i = -2; i <= 2; i++) L(pc, smooth(pl.map(([a, b]) => [a, b + i * 13 + 3]), false), i % 2 ? '#FF7E5E' : '#A9150F', 2.6, { opacity: .5 });
    L(pc, smooth(pl.slice(1, 5).map(([a, b]) => [a, b - 20]), false), '#FFD9CC', 6, { opacity: .8 });
    // filete de anchoa en ese, con fibras, lomo oscuro y brillo de aceite
    const a = o.rem, al = [...Array(13)].map((_, i) => { const k = i / 12, [x, yy] = ax(k); return [x * 1.13, y - 15 + yy * 1.1 + Math.sin(k * 6.6 + .3) * 13]; }), aw = k => k < .14 ? lerp(8, 17, k / .14) : lerp(17, 4, Math.pow((k - .14) / .86, 1.7));
    const ad = tira(al, aw); P(a, ad, 'rgba(50,5,0,.5)', { transform: 'translate(3,8)' }); P(a, ad, '#6B2A1A', { transform: 'translate(0,5)' });
    P(a, ad, 'url(#anch)'); const ac = G(a, { 'clip-path': clipOf(a, ad) });
    for (let i = -3; i <= 3; i++) L(ac, smooth(al.map(([u, b], j) => [u, b + i * 5.4 * (1 - j / 16)]), false), i % 2 ? '#F8D9BE' : '#8E4630', 1.5, { opacity: .6 });
    L(ac, smooth(al.map(([u, b]) => [u, b - 1]), false), '#7C3524', 2.6, { opacity: .6 });
    L(ac, smooth(al.slice(1, 6).map(([u, b]) => [u, b - 9]), false), '#FFF1E2', 5, { opacity: .8 }); L(ac, smooth(al.slice(7, 11).map(([u, b]) => [u, b - 6]), false), '#FFF1E2', 3.6, { opacity: .7 });
    L(ac, smooth(al.slice(2, 10).map(([u, b], j) => [u, b + 9 - j * .5]), false), '#D9DEE2', 5, { opacity: .6 });
    // cebollino en aros
    for (let i = 0; i < 7; i++) { const k = .1 + i * .13, [x, yy] = ax(k), sg = i % 2 ? 1 : -1, xx = x + R() * 8, y2 = y + yy + sg * 24 - 6 + R() * 5; El(o.rem, xx, y2, 6.5, 4.6, '#2F7A28'); El(o.rem, xx, y2 - .8, 3.2, 2, '#A6DB84'); }
    glint(o, o.rem, -62, y + 4, 18, 6, -14); glint(o, o.rem, 46, y - 40, 14, 5, -14);
    return o;
  }
};
const shine = (list, t) => list.forEach((o, j) => o.gl.forEach((e, i) => e.setAttribute('opacity', (.6 + .4 * Math.sin(t * 2.3 + i * 1.9 + j * 1.3)).toFixed(2))));
function estrella(g, x, y, s) { const e = P(g, `M0,-${s} Q${s * .12},-${s * .12} ${s},0 Q${s * .12},${s * .12} 0,${s} Q-${s * .12},${s * .12} -${s},0 Q-${s * .12},-${s * .12} 0,-${s}Z`, '#FFF6DF'); return t => { tr(e, x, y, 0, .6 + .4 * Math.sin(t * 2.4 + x)); vis(e, .35 + .5 * Math.abs(Math.sin(t * 1.5 + x))); }; }

// bandeja rectangular de porcelana en tres cuartos
function bandeja(parent) {
  const g = G(parent), rr = (x0, x1, y0, X0, X1, y1, r) => smoothRect([[x0, y0], [x1, y0], [X1, y1], [X0, y1]], r);
  P(g, rr(150, 940, 960, 70, 1022, 1440, 60), 'rgba(0,0,0,.45)', { filter: 'url(#bl2)' });
  for (let d = 34; d >= 0; d -= 2) P(g, rr(172, 908, 912, 88, 992, 1372 + d, 54), 'url(#porcS)');
  P(g, rr(172, 908, 908, 88, 992, 1372, 54), 'url(#porc)');
  L(g, rr(175, 905, 911, 92, 988, 1369, 52), '#FFFFFF', 4, { opacity: .95 });
  P(g, rr(206, 874, 934, 128, 952, 1340, 42), 'url(#porcIn)'); L(g, rr(206, 874, 934, 128, 952, 1340, 42), '#B9B2A4', 3, { opacity: .7 });
  L(g, rr(189, 891, 922, 107, 973, 1357, 48), '#1F6B52', 3.5, { opacity: .75 });
  return g;
}
function smoothRect(c, r) {
  let d = ''; const n = c.length;
  for (let i = 0; i < n; i++) { const a = c[(i + n - 1) % n], b = c[i], e = c[(i + 1) % n], u = (p, q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), k = Math.min(.45, r / l); return [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k]; }, s = u(b, a), t = u(b, e); d += `${i ? 'L' : 'M'}${f1(s[0])},${f1(s[1])} Q${f1(b[0])},${f1(b[1])} ${f1(t[0])},${f1(t[1])} `; }
  return d + 'Z';
}
// paleta de servir de acero, detrás del canapé levantado: hoja y mango hacia arriba a la derecha
function paleta(parent) {
  const g = G(parent);
  L(g, 'M118,40 C190,34 214,-6 262,-52', '#5f686f', 26); L(g, 'M118,38 C190,31 214,-9 262,-55', 'url(#steelH)', 20);
  L(g, 'M258,-50 L600,-215', '#3f474d', 46); L(g, 'M258,-54 L600,-219', 'url(#steelH)', 38); L(g, 'M268,-73 L600,-232', '#fff', 6, { opacity: .7 });
  P(g, 'M-150,34 C-150,14 -60,4 40,6 C110,8 150,22 148,40 C146,62 60,78 -30,74 C-110,70 -150,56 -150,34Z', '#6c757c', { transform: 'translate(0,8)' });
  P(g, 'M-150,34 C-150,14 -60,4 40,6 C110,8 150,22 148,40 C146,62 60,78 -30,74 C-110,70 -150,56 -150,34Z', 'url(#steel)');
  return g;
}
// ================= EL PLATO: propuesta A (bandeja de porcelana, tres filas) =================
const POS = [ // [x, y, escala, tipo] de atrás adelante
  [300, 972, .72, 'salmon'], [540, 972, .72, 'huevo'], [782, 972, .72, 'anchoa'],
  [274, 1102, .83, 'anchoa'], [542, 1102, .83, 'salmon'], [812, 1102, .83, 'huevo'],
  [254, 1250, .95, 'huevo'], [540, 1250, .95, 'anchoa'], [828, 1250, .95, 'salmon']
];
function platoA(root, skip = -1) {
  bandeja(root); const list = [];
  POS.forEach(([x, y, s, k], i) => { const h = G(root), o = CAN[k](h, i + 1); tr(h, x, y, 0, s); if (i === skip) h.setAttribute('opacity', 0); o.h = h; list.push(o); });
  return list;
}
// propuesta B: tabla redonda de madera, canapés en corona
function platoB(root) {
  El(root, 548, 1215, 470, 260, 'rgba(0,0,0,.5)', { filter: 'url(#bl2)' });
  for (let d = 40; d >= 0; d -= 2) El(root, 540, 1150 + d, 450, 246, 'url(#woodS)');
  El(root, 540, 1150, 450, 246, 'url(#wood)'); const c = G(root, { 'clip-path': clipOf(root, 'M90,1150 a450,246 0 1 0 900,0 a450,246 0 1 0 -900,0Z') });
  for (let i = 0; i < 16; i++) L(c, `M60,${920 + i * 30} Q400,${905 + i * 31} 620,${925 + i * 30} T1020,${915 + i * 30}`, i % 2 ? '#6E4019' : '#D9A166', 3, { opacity: .4 });
  El(root, 540, 1150, 440, 238, 'none', { stroke: '#E5B27A', 'stroke-width': 4, opacity: .6 });
  const list = [];
  [[540, 985, .72, 'huevo'], [320, 1030, .76, 'anchoa'], [762, 1030, .76, 'salmon'], [540, 1140, .82, 'salmon'], [236, 1165, .86, 'huevo'], [846, 1165, .86, 'anchoa'], [388, 1282, .96, 'anchoa'], [694, 1282, .96, 'huevo']]
    .forEach(([x, y, s, k], i) => { const h = G(root), o = CAN[k](h, i + 2); tr(h, x, y, 0, s); list.push(o); });
  return list;
}

// ---- primer plano del corte: medio canapé de salmón con las capas a la vista ----
function cortado(parent) {
  const g = G(parent), sd = 5, h = G(g, { 'clip-path': clipOf(g, 'M-220,-220 H220 V1 H-220Z') });
  El(g, 6, 42, 170, 34, 'url(#sh)'); g.insertBefore(g.lastChild, h);
  const o = CAN.salmon(h, sd); o.g.firstChild.setAttribute('opacity', 0);
  const T = 36, x = 132, R = RNG(99);
  // pan: miga con alvéolos y las dos caras tostadas
  const slab = `M${-x},-2 Q0,1 ${x},-2 Q${x + 3},${T / 2} ${x - 2},${T} Q0,${T + 2} ${-x + 2},${T} Q${-x - 3},${T / 2} ${-x},-2Z`;
  P(g, slab, '#FBE8C0'); const c = G(g, { 'clip-path': clipOf(g, slab) });
  for (let i = 0; i < 90; i++) { const px = (R() * 2 - 1) * x, py = 6 + R() * 25, a = 1.4 + R() * 4.6; El(c, px, py, a * 1.3, a * .8, R() < .7 ? '#E4C084' : '#FFF6DF', { opacity: .85 }); if (a > 4) L(c, `M${f1(px - a)},${f1(py - a * .4)} q${f1(a)},-3 ${f1(a * 2)},0`, '#C99A55', 1.2); }
  L(c, `M${-x},0 Q0,3 ${x},0`, '#B8712C', 8); L(c, `M${-x},${T} Q0,${T + 2} ${x},${T}`, '#A9631F', 9); L(c, `M${-x},6 Q0,9 ${x},6`, '#E3A95A', 4, { opacity: .8 });
  L(c, `M${-x},0 V${T}`, '#B8712C', 8); L(c, `M${x},0 V${T}`, '#A9631F', 8);
  // queso crema
  const ch = 'M-114,-1 C-120,-12 -108,-22 -88,-20 C-50,-26 -20,-19 10,-22 C50,-26 80,-18 100,-20 C118,-18 120,-8 113,-1 Q0,2 -114,-1Z';
  P(g, ch, 'url(#cheese)'); L(g, 'M-104,-14 C-60,-20 0,-12 104,-15', '#fff', 3, { opacity: .9 }); L(g, 'M-100,-6 C-50,-9 30,-4 100,-7', '#D8CFBC', 2.4, { opacity: .8 });
  // salmón doblado: láminas en sección
  const sa = 'M-98,-18 C-112,-40 -92,-58 -66,-54 C-50,-72 -18,-70 -4,-60 C16,-74 48,-70 60,-54 C88,-58 108,-40 96,-18 C50,-26 -40,-26 -98,-18Z';
  P(g, sa, 'url(#sal)'); const sc = G(g, { 'clip-path': clipOf(g, sa) });
  for (const [cx, w] of [[-62, 40], [-4, 46], [56, 42]]) for (let k = 0; k < 5; k++) L(sc, `M${cx - w + k * 7},-14 C${cx - w + k * 7},${-52 + k * 8} ${cx + w - k * 7},${-56 + k * 8} ${cx + w - k * 7},-14`, k % 2 ? '#C94A18' : '#FFDCC2', k % 2 ? 1.8 : 3, { opacity: k % 2 ? .55 : .85 });
  L(g, 'M-94,-40 C-84,-52 -70,-52 -62,-49 M-46,-58 C-30,-66 -16,-64 -8,-57 M8,-60 C24,-68 42,-64 52,-54', '#FFF1E6', 3.4, { opacity: .8 });
  return o;
}
const migas = (g, x, y, n, sd) => { const R = RNG(sd * 7 + 1), M = [...Array(n)].map(() => { const r = 4 + R() * 9; return { e: P(g, `M${-r},0 L${-r * .3},${-r * .8} L${r * .8},${-r * .5} L${r},${r * .4} L${-r * .2},${r * .7}Z`, R() < .5 ? '#E9B765' : '#C07A32'), vx: (R() - .5) * 760, vy: -120 - R() * 420, r: R() * 360 }; }); return k => M.forEach(m => { const on = k > 0 && k < .8; vis(m.e, on ? 1 - p(k, .5, .3) : 0); if (on) tr(m.e, x + m.vx * k, y + m.vy * k + 900 * k * k, m.r + k * 400, 1); }); };

ILL.plato = (box, o) => {
  const svg = page(box, DEFS), A = G(svg), hook = o.mode === 'hook';
  const cam = G(A), list = o.prop === 'b' ? platoB(cam) : platoA(cam, 1);
  const lift = G(cam); paleta(lift); const LC = CAN.huevo(lift, 21); LC.g.firstChild.setAttribute('opacity', 0); list.push(LC);
  const st = [estrella(A, 150, 850, 20), estrella(A, 930, 1490, 16), estrella(A, 205, 1480, 13)];
  let B, C, cb, mg, bl;
  if (hook) {   // segundo plano: la fila de delante, de cerca · tercero: el corte con las capas
    B = G(svg); bl = [];
    const b0 = G(B, { 'clip-path': 'inset(0)' }); B.inner = b0;
    El(b0, 540, 1230, 470, 150, 'rgba(0,0,0,.4)', { filter: 'url(#bl2)' });
    for (let d = 40; d >= 0; d -= 2) El(b0, 540, 1150 + d, 470, 236, 'url(#porcS)'); El(b0, 540, 1150, 470, 236, 'url(#porc)'); El(b0, 540, 1150, 448, 222, 'none', { stroke: '#1F6B52', 'stroke-width': 4, opacity: .75 }); El(b0, 540, 1152, 424, 206, 'url(#porcIn)');
    for (const [k, x, y, sc] of [['huevo', 540, 1040, 1.2], ['salmon', 338, 1200, 1.42], ['anchoa', 738, 1200, 1.3]]) { const h = G(b0), c = CAN[k](h, 12); tr(h, x, y, 0, sc); bl.push(c); }
    C = G(svg); const c0 = G(C); cb = c0; C.can = G(c0); bl.push(cortado(C.can)); mg = migas(C, 540, 1120, 26, 3);
  }
  const c1 = hook ? Math.min(1.75, o.at(/^sin$/i, 1.8) - .1) : 1e9, c2 = hook ? o.at(/^y$/i, 3.4) : 1e9, c2b = hook ? (o.at(/^pan$/i, 3.8) - .42) : 1e9;
  return (lt, D, t) => {
    const n = lt >= Math.max(c1 + .5, c2b) ? 2 : lt >= c1 ? 1 : 0;
    vis(A, n === 0 ? 1 : 0); if (hook) { vis(B, n === 1 ? 1 : 0); vis(C, n === 2 ? 1 : 0); }
    if (n === 0) {
      const up = eInOut(p(lt, -.45, 1.9));
      tr(lift, 500, (hook ? lerp(832, 782, up) : lerp(850, 790, eOut(p(lt, 0, .9)))) + Math.sin(t * 1.6) * 4, Math.sin(t * 1.3) * 1.2 - 2, 1.12);
      zoomT(cam, 540, 1130, hook ? lerp(1, 1.09, eInOut(p(lt, -.2, 1.9))) : lerp(1, 1.04, p(lt, 0, D))); shine(list, t); st.forEach(f => f(t));
    } else if (n === 1) { zoomT(B.inner, 540, 1140, lerp(1, 1.05, p(lt, c1, 1.7))); shine(bl, t); }
    else { const k = lt - Math.max(c1 + .5, c2b); tr(C.can, 540, 1170, 0, 2.95 * lerp(.93, 1.02, eOut(p(k, 0, .5))) + .05 * p(k, .5, 1.5)); mg(k - .12); shine(bl, t); }
  };
};

// ---- vista de lado: la rebanada, el relleno y el agua ----
const X0 = 210, X1 = 870, YT = 1130, TH = 112;
function deLado(root, seco) {
  const g = G(root), R = RNG(17), N = 20;
  El(g, 540, 1345, 380, 34, 'url(#sh)');
  // soporte: tapón de la bandeja
  P(g, 'M450,1385 Q540,1396 630,1385 L604,1243 H476Z', 'url(#porcS)'); El(g, 540, 1244, 64, 12, '#fff');
  const pan = P(g, '', '#FBE6BC'), cp = 'cs' + (++uid), cpp = mk('path', {}, mk('clipPath', { id: cp }, g.ownerSVGElement.querySelector('defs')));
  const inn = G(g, { 'clip-path': `url(#${cp})` }), por = [...Array(120)].map(() => { const u = R() * 2 - 1, v = .14 + R() * .74, a = 3 + R() * 9; return { u, v, e: El(inn, 0, 0, a * 1.3, a * .8, R() < .7 ? '#E6C388' : '#FFF6E0', { opacity: .85 }) }; });
  const wet = P(inn, '', '#8A5A2A', { opacity: .62 }), wet2 = P(inn, '', '#5E4A3A', { opacity: .28 });
  const e1 = L(inn, '', '#A9631F', 26), e1b = L(inn, '', '#DB9A48', 8, { opacity: .8 }), e2 = L(inn, '', '#A9631F', 24), rim = L(g, '', '#8F5218', 5);
  const but = P(g, '', '#FCE58C'), butH = L(g, '', '#FFFBDD', 7, { opacity: .9 }), butS = L(g, '', '#D9B544', 5, { opacity: .7 });
  const fillG = G(g), red = P(fillG, '', '#D32318'), redD = L(fillG, '', '#8E100D', 10, { opacity: .7 }), redH = L(fillG, '', '#FF9A84', 9, { opacity: .85 });
  const X = u => 540 + u * (X1 - X0) / 2;
  return ({ sag = 0, w = 0, bk = 0, fy = 0, fo = 1 }) => {
    const y = u => YT + sag * u * u * 120, U = [...Array(N + 1)].map((_, i) => i / N * 2 - 1);
    const line = (dy, u0 = -1, u1 = 1) => smooth(U.map(u => { const v = lerp(u0, u1, (u + 1) / 2); return [X(v), y(v) + dy(v)]; }), false);
    const poly = (a, b, u0 = -1, u1 = 1) => { const vs = U.map(u => lerp(u0, u1, (u + 1) / 2)); return smooth([...vs.map(v => [X(v), y(v) + a(v)]), ...vs.slice().reverse().map(v => [X(v), y(v) + b(v)])]); };
    const d = poly(() => 0, () => TH); pan.setAttribute('d', d); cpp.setAttribute('d', d); rim.setAttribute('d', d);
    por.forEach(q => { q.e.setAttribute('cx', f1(X(q.u))); q.e.setAttribute('cy', f1(y(q.u) + q.v * TH)); });
    e1.setAttribute('d', line(() => 6)); e1b.setAttribute('d', line(() => 22)); e2.setAttribute('d', line(() => TH - 5));
    const dep = v => w * TH * (1.02 + .14 * Math.sin(v * 9) + .1 * Math.sin(v * 17 + 1)) * (1 - .25 * v * v);
    wet.setAttribute('d', poly(() => -6, dep)); wet2.setAttribute('d', poly(() => -6, v => dep(v) * .6)); vis(wet, w > .01 ? .62 : 0); vis(wet2, w > .01 ? .3 : 0);
    const e = lerp(-.94, .94, bk); [but, butH, butS].forEach(q => vis(q, bk > .02 ? 1 : 0));
    if (bk > .02) { but.setAttribute('d', poly(v => -22 + 4 * Math.sin(v * 13), () => 2, -.94, e)); butH.setAttribute('d', line(v => -16 + 4 * Math.sin(v * 13), -.9, e - .03)); butS.setAttribute('d', line(() => -4, -.93, e - .01)); }
    const lift = bk > .02 ? -22 : 0; vis(fillG, fo); fillG.setAttribute('transform', `translate(0,${f1(-fy)})`);
    const a = v => lift - 62 + 9 * Math.sin(v * 8 + 1) + 22 * Math.pow(Math.abs(v / .8), 6), b = v => lift + 1 + 2 * Math.sin(v * 13);
    red.setAttribute('d', poly(a, b, -.8, .8)); redH.setAttribute('d', line(v => a(v) + 15, -.66, .3)); redD.setAttribute('d', line(v => b(v) - 7, -.76, .76));
    return { X, y, lift };
  };
}
const gota = g => { const q = G(g); P(q, 'M0,-26 C8,-10 17,-2 17,9 A17,17 0 1 1 -17,9 C-17,-2 -8,-10 0,-26Z', 'url(#drop)'); El(q, -6, 7, 4, 7, '#fff', { opacity: .9 }); return q; };
function marca(g, ok) { const q = G(g); mk('circle', { r: 58, fill: ok ? '#2E8B57' : '#C8372B', stroke: '#FFF8EC', 'stroke-width': 8 }, q); L(q, ok ? 'M-26,2 L-7,22 L28,-20' : 'M-20,-20 L20,20 M20,-20 L-20,20', '#FFF8EC', 14); return (lt, at, x, y) => { const k = p(lt, at, .4); vis(q, k > 0 ? 1 : 0); tr(q, x, y, 0, Math.max(.01, eBack(k))); }; }
ILL.humedo = (box, o) => {
  const svg = page(box, DEFS), root = G(G(svg, { transform: 'translate(540,1385) scale(1.17) translate(-540,-1385)' })), set = deLado(root), gs = [...Array(9)].map((_, i) => ({ q: gota(root), u: -.68 + i * .17, d: (i * .37) % 1 })), m = marca(svg, false);
  const a = o.at(/^suelta$/i, 2.8), b = o.at(/^absorbe/i, 4.6);
  return (lt, D) => {
    const w = eInOut(p(lt, .5, D * .72)), sag = eInOut(p(lt, D * .3, D * .5)); const f = set({ sag, w });
    gs.forEach(({ q, u, d }) => { const k = ((lt * .85 + d) % 1), on = lt > .25; vis(q, on ? (k < .15 ? k / .15 : 1 - p(k, .7, .3)) : 0); tr(q, f.X(u), f.y(u) - 6 + k * 78, 0, .95); });
    m(lt, b, 880, 790);
  };
};
// cuchillo de untar (hoja redondeada), punta en el origen
function cuchillo(g) { const q = G(g); P(q, 'M0,0 C-8,-26 10,-46 40,-44 L210,-36 L210,-4 L36,6 C16,8 4,8 0,0Z', 'url(#steelH)', { stroke: '#7a838b', 'stroke-width': 2 }); L(q, 'M30,-34 L196,-28', '#fff', 5, { opacity: .8 }); P(q, 'M206,-40 Q300,-56 372,-40 Q392,-22 372,-4 Q300,8 206,-2Z', '#8A4B22'); L(q, 'M226,-34 Q300,-46 356,-33', '#D08C54', 6, { opacity: .8 }); return q; }
ILL.barrera = (box, o) => {
  const svg = page(box, DEFS), root = G(G(svg, { transform: 'translate(540,1385) scale(1.17) translate(-540,-1385)' })), set = deLado(root), gs = [...Array(8)].map((_, i) => ({ q: gota(root), u: -.7 + i * .2, d: (i * .37) % 1 })), kn = cuchillo(root), m = marca(svg, true);
  const a = o.at(/^capa$/i, 2.6), b = o.at(/^hace$/i, 4.6);
  return (lt, D) => {
    const bk = eInOut(p(lt, a - .5, 1.3)), fo = p(lt, a + 1.05, .2), fy = (1 - eOut(p(lt, a + 1.05, .5))) * 200;
    const f = set({ bk, fy, fo });
    const kin = eOut(p(lt, a - 1, .5)), kout = p(lt, a + .85, .35); vis(kn, kin * (1 - kout)); tr(kn, f.X(lerp(-.94, .94, bk)) - 6, f.y(0) - 26 - (1 - kin) * 160 - kout * 160, -52 - 5 * Math.sin(bk * 9), .7);
    // el agua se queda encima de la grasa: gotas que resbalan hacia los lados y caen fuera
    gs.forEach(({ q, u, d }) => { const k = (lt * .6 + d) % 1, on = lt > a + 1.6, sg = u < 0 ? -1 : 1, v = lerp(sg * .8, sg * 1.03, eInOut(p(k, 0, .55))); vis(q, on ? Math.min(1, k * 8) * (1 - p(k, .85, .15)) : 0); tr(q, f.X(v), f.y(0) - 40 + 300 * Math.pow(p(k, .5, .5), 2), 0, .8); });
    m(lt, b + .25, 880, 800);
  };
};
// ---- montaje de cada canapé, capa a capa, al ritmo de la voz ----
const cae = (g, k, h = 230) => { vis(g, k > 0 ? Math.min(1, k * 5) : 0); const e = k < 1 ? 1 - Math.pow(1 - k, 2) : 1; g.setAttribute('transform', `translate(0,${f1(-(1 - e) * h + (k > .7 && k < 1 ? Math.sin((k - .7) / .3 * Math.PI) * 5 : 0))})`); };
const montaje = (kind, t1, t2, t3, Y, S) => (box, o) => {
  const svg = page(box, DEFS), cam = G(svg), pl = G(cam), root = G(cam);
  El(pl, 548, Y + 118, 455, 170, 'rgba(0,0,0,.45)', { filter: 'url(#bl2)' });
  for (let d = 30; d >= 0; d -= 2) El(pl, 540, Y + 40 + d, 440, 200, 'url(#porcS)'); El(pl, 540, Y + 40, 440, 200, 'url(#porc)'); El(pl, 540, Y + 40, 420, 188, 'none', { stroke: '#1F6B52', 'stroke-width': 4, opacity: .75 }); El(pl, 540, Y + 42, 394, 172, 'url(#porcIn)');
  tr(root, 540, Y, 0, S); const c = CAN[kind](root, 12);
  const id = 'wp' + (++uid), wr = mk('rect', { x: -190, y: -120, width: 0, height: 260 }, mk('clipPath', { id }, svg.querySelector('defs'))); c.unt.setAttribute('clip-path', `url(#${id})`);
  const kn = cuchillo(cam), a = o.at(t1, .9), b = o.at(t2, 1.9), d = o.at(t3, 3.2);
  return (lt, D, t) => {
    zoomT(cam, 540, Y + 262, lerp(.98, 1.05, p(lt, 0, D))); vis(pl, p(lt, 0, .2)); cae(c.pan, p(lt, .05, .4), 120); vis(c.g.firstChild, p(lt, .2, .3));
    const k = eInOut(p(lt, a - .1, .75)); wr.setAttribute('width', f1(k * 380));
    const ki = p(lt, a - .4, .3), ko = p(lt, a + .6, .25); vis(kn, ki * (1 - ko)); tr(kn, 540 + S * lerp(-120, 100, k), Y - S * 12 - (1 - ki) * 90 - ko * 110, -50 - 6 * Math.sin(k * 9), .74);
    cae(c.top, p(lt, Math.max(b - .1, a + .75), .42), 100); cae(c.rem, p(lt, d - .1, .42), 100); shine([c], t);
  };
};
ILL.uno = montaje('salmon', /^queso$/i, /^rizo$/i, /^eneldo/i, 1130, 2.45);
ILL.dos = montaje('anchoa', /^mantequilla/i, /^tira$/i, /^anchoa/i, 1100, 2.3);
ILL.tres = montaje('huevo', /^mayonesa/i, /^rodaja$/i, /^gamba$/i, 1140, 2.15);
// ---- nevera con los rellenos y pan aparte; después, la bandeja montada en directo ----
function tazon(g, x, y, draw) {
  const q = G(g); tr(q, x, y); El(q, 4, 74, 104, 20, 'rgba(20,50,60,.35)');
  P(q, 'M-112,0 C-108,52 -70,80 0,80 C70,80 108,52 112,0Z', 'url(#porcS)'); El(q, 0, 0, 112, 36, '#fff'); El(q, 0, 2, 102, 30, '#D9D4C8'); 
  draw(G(q, { 'clip-path': clipOf(q, 'M-102,-140 H102 V2 A102,30 0 0 1 -102,2Z') })); L(q, 'M-112,0 A112,36 0 0 0 112,0', '#fff', 7); L(q, 'M-92,22 C-84,44 -66,58 -46,64', '#fff', 6, { opacity: .8 });
}
ILL.montar = (box, o) => {
  const svg = page(box, DEFS), A = G(svg), B = G(svg);
  // nevera
  const f = G(A); mk('rect', { x: 78, y: 700, width: 604, height: 690, rx: 44, fill: '#DDE6EA' }, f); mk('rect', { x: 78, y: 700, width: 604, height: 690, rx: 44, fill: 'none', stroke: '#F7FBFC', 'stroke-width': 10 }, f); mk('rect', { x: 106, y: 728, width: 548, height: 634, rx: 26, fill: '#A9D3E2' }, f); mk('rect', { x: 106, y: 728, width: 548, height: 200, rx: 26, fill: '#D4F0F8', opacity: .7 }, f);
  for (const y of [1010, 1310]) { mk('rect', { x: 106, y, width: 548, height: 14, fill: '#F4FBFD' }, f); mk('rect', { x: 106, y: y + 14, width: 548, height: 10, fill: '#6FA6BA', opacity: .6 }, f); }
  tazon(f, 246, 932, g => { untado(g, mv(outline(96, 74, 2, 0, 3, .03), 0, 4), 34, 'cheese', 3, '#D9D0BF'); });
  tazon(f, 514, 932, g => { [[-44, -14, 96, 74, -20, 1], [42, -14, 96, 74, 18, 1], [0, -20, 104, 84, 0, 0], [-40, 12, 90, 56, -8, 0], [44, 12, 90, 56, 8, 0], [2, 10, 70, 46, 0, 0]].forEach(([x, y, w, h, r, d], i) => lamina(g, x, y, w, h, r, d, 60 + i)); });
  tazon(f, 246, 1232, g => { [[-46, -10, -8], [4, -8, 3], [52, -4, 10]].forEach(([x, y, r]) => { const d = tira([[x - 26, 16], [x - 8, y - 16], [x + 10, y - 34], [x + 26, y - 38]], k => 24 * (1 - .5 * k)); P(g, d, 'url(#piq)', { stroke: '#8E100D', 'stroke-width': 3 }); L(g, `M${x - 16},${y - 4} Q${x - 4},${y - 26} ${x + 12},${y - 38}`, '#FFC9BA', 5, { opacity: .8 }); }); });
  tazon(f, 514, 1232, g => { gamba(g, -46, -14, .72, 12); gamba(g, 48, -14, .72, -30); gamba(g, 0, 0, .74, -8); });
  // pan aparte: pila de tostadas
  const h = G(A); El(h, 850, 1322, 150, 32, 'rgba(0,0,0,.4)', { filter: 'url(#bl)' });
  const pila = [0, 1, 2, 3, 4].map(i => { const q = G(h); rebanada(q, outline(118, 118, i % 2 ? 2 : 6, i % 2 ? 0 : .52, i + 2, .008, 48), 34, 't', i + 2); return q; });
  // bandeja que se llena capa a capa
  const bc = G(B); bandeja(bc); const list = POS.map(([x, y, s, k], i) => { const q = G(bc); tr(q, x, y, 0, s); const c = CAN[k](q, i + 1); return c; });
  const cut = o.at(/^m[oó]ntalos/i, 4) - .1;
  return (lt, D, t) => {
    const n = lt >= cut; vis(A, n ? 0 : 1); vis(B, n ? 1 : 0);
    if (!n) { f.setAttribute('transform', `translate(${f1(-(1 - eOut(p(lt, 0, .5))) * 120)},0)`); const at = o.at(/^pan$/i, 2.6) - .3; vis(h, lt > at - .05 ? 1 : 0); pila.forEach((q, i) => { const k = p(lt, at + i * .1, .3); vis(q, k > 0 ? 1 : 0); tr(q, 858 + (i % 2 ? 8 : -4), 1268 - i * 38 - (1 - eOut(k)) * 160, 0, .98); }); }
    else { const k = lt - cut, E = D - cut - .5; zoomT(bc, 540, 1150, 1, 0, -10); list.forEach((c, i) => { const s = i / 9 * E * .42; vis(c.unt, p(k, .12 + s, .15)); cae(c.top, p(k, .28 + s, .28), 130); cae(c.rem, p(k, .5 + s, .28), 130); }); shine(list, t); }
  };
};

// ---- escenas propias ----
SCENES.gancho = ({ s, add }) => {
  add(s.badge, 'rn', '', { instant: true });
  add(md(s.title), 'c title hk', 'top:300px;padding:0 30px', { instant: true });
  add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1560px', { instant: true });
};
SCENES.cierre = ({ s, add, anims }) => {
  add(md(s.title), 'c title', 'top:262px;padding:0 40px;font-size:128px', { at: .05, dy: 60 });
  const cw = add('', 'chips', 'left:40px;right:40px;top:440px', { at: 0, raw: true });
  const ch = div('chip cta', chipHTML(s.chip), null, cw); anims.push([ch, { at: .3, scale: .6, dy: 20 }]);
};
