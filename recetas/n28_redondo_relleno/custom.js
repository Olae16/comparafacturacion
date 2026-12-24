// Redondo de ternera relleno al horno (n28, feed, largo) — ilustraciones, escenas y fondo propios.
// Se ejecuta dentro de engine.html (helpers: mk, div, pop, p, lerp, eBack, eOut, eInOut, clamp, rnd, hexMix, md, chipHTML, ILL, SCENES…).
// Todo se dibuja en coordenadas de página (1080×1920). En los pasos, los dibujos quedan entre y≈700 (debajo de títulos y
// píldoras) e y≈1400 (encima de los subtítulos). Nada animado cruza un texto; lo que no se usa se oculta con opacidad 0
// dentro del cuadro, nunca se aparca fuera.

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
const estrella = 'M0,-22 L5,-5 L22,0 L5,5 L0,22 L-5,5 L-22,0 L-5,-5Z';
let uidR = 0;
// azar con semilla: el mismo dibujo en cada fotograma y en cada pasada
const semilla = s => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };

// ---- colores ----
const K = {
  crust: '#6B3214', crustDk: '#3E1A08', crustLt: '#B8682E', char: '#2A1004',
  meat: '#C98A70', meatLt: '#E2AE96', meatDk: '#9A573C', fiber: '#7A3A22',
  jamon: '#8E2634', jamonFat: '#F3C9C2', piq: '#C93A22', piqLt: '#E8603C',
  clara: '#FBF7EC', claraDk: '#DDD6C4', yema: '#F2B227', yemaLt: '#F9D261',
  salsa: '#8C3C16', salsaLt: '#C9803E', salsaDk: '#4A1D06',
  plato: '#F5F1E8', platoDk: '#D9D2C2', oro: '#C9A04A',
  papa: '#E3A548', papaDk: '#B06E22', papaLt: '#F6CD78', zan: '#EE7A22', zanDk: '#B8520E',
  verde: '#3F8B2C', verdeDk: '#2A6A1E', hilo: '#F1E6CC', hiloDk: '#BCA97E',
  raw: '#D0706A', rawLt: '#E8A39C', rawDk: '#A24C48', steel: '#c9cfd5', wood: '#C8935A', woodDk: '#8F5E2E', cream: '#FFF3E3'
};
const DEFS = `
<radialGradient id="gGloss" cx=".35" cy=".3" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<radialGradient id="gMeatF" cx=".46" cy=".44" r=".58"><stop offset="0" stop-color="#E0A894"/><stop offset=".5" stop-color="#CB8C73"/><stop offset=".84" stop-color="#A86A4E"/><stop offset="1" stop-color="#7C4027"/></radialGradient>
<radialGradient id="gDryF" cx=".46" cy=".44" r=".58"><stop offset="0" stop-color="#BFA391"/><stop offset="1" stop-color="#8E6E5C"/></radialGradient><linearGradient id="gDrySide" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5E4234"/><stop offset=".3" stop-color="#7A5A48"/><stop offset="1" stop-color="#2E2018"/></linearGradient><radialGradient id="gRawF" cx=".46" cy=".44" r=".58"><stop offset="0" stop-color="#EBA29B"/><stop offset="1" stop-color="#C45F59"/></radialGradient>
<linearGradient id="gCrustSide" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6E3112"/><stop offset=".2" stop-color="#A9592A"/><stop offset=".34" stop-color="#8A431B"/><stop offset=".7" stop-color="#4C1F09"/><stop offset="1" stop-color="#220B02"/></linearGradient>
<linearGradient id="gRawSide" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C86560"/><stop offset=".25" stop-color="#E59A93"/><stop offset=".7" stop-color="#B85550"/><stop offset="1" stop-color="#7E3330"/></linearGradient>
<radialGradient id="gSalsaP" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#B0652C"/><stop offset=".55" stop-color="#83401A"/><stop offset="1" stop-color="#4E1F08"/></radialGradient>
<radialGradient id="gPlato" cx=".5" cy=".38" r=".75"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".7" stop-color="#F1ECE2"/><stop offset="1" stop-color="#CFC7B6"/></radialGradient>
<radialGradient id="gPapa" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#F7C766"/><stop offset=".55" stop-color="#DB8C2A"/><stop offset="1" stop-color="#8E4A10"/></radialGradient>
<linearGradient id="gZan" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F9A055"/><stop offset=".5" stop-color="#EE7A22"/><stop offset="1" stop-color="#B04E0C"/></linearGradient>
<linearGradient id="gSteel" x1="0" x2="1"><stop offset="0" stop-color="#6f767d"/><stop offset=".3" stop-color="#c9cfd5"/><stop offset=".55" stop-color="#f2f4f6"/><stop offset="1" stop-color="#7d848b"/></linearGradient>
<radialGradient id="gSpoon" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#cfd5db"/><stop offset="1" stop-color="#7d848b"/></radialGradient>
<linearGradient id="gWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D9A56B"/><stop offset="1" stop-color="#A9743F"/></linearGradient>
<linearGradient id="gGlass" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".30"/><stop offset=".2" stop-color="#fff" stop-opacity=".08"/><stop offset=".8" stop-color="#fff" stop-opacity=".04"/><stop offset="1" stop-color="#fff" stop-opacity=".25"/></linearGradient>
<radialGradient id="gCazuela" cx=".5" cy=".3" r=".8"><stop offset="0" stop-color="#5a5f66"/><stop offset="1" stop-color="#1f2328"/></radialGradient>
<filter id="fBlur" x="-50%" y="-20%" width="200%" height="140%"><feGaussianBlur stdDeviation="5"/></filter><radialGradient id="gJugo" cx=".42" cy=".38" r=".7"><stop offset="0" stop-color="#C0642C" stop-opacity=".78"/><stop offset=".6" stop-color="#93401A" stop-opacity=".8"/><stop offset="1" stop-color="#62270C" stop-opacity=".9"/></radialGradient><radialGradient id="gEgg" cx=".42" cy=".38" r=".6"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".8" stop-color="#F7F2E6"/><stop offset="1" stop-color="#DCD3BF"/></radialGradient>`;

// ================= piezas del plato =================
// curva suave (Catmull-Rom → Bézier) por una lista de puntos; cerrada si closed
function suave(pts, closed = true) {
  const n = pts.length, P = i => pts[closed ? (i + n) % n : Math.max(0, Math.min(n - 1, i))];
  let d = `M${f1(pts[0][0])},${f1(pts[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    d += ` C${f1(p1[0] + (p2[0] - p0[0]) / 6)},${f1(p1[1] + (p2[1] - p0[1]) / 6)} ${f1(p2[0] - (p3[0] - p1[0]) / 6)},${f1(p2[1] - (p3[1] - p1[1]) / 6)} ${f1(p2[0])},${f1(p2[1])}`;
  }
  return d + (closed ? 'Z' : '');
}
// capa fina de jugo que sigue el borde de arriba de una cara elíptica, con goterones de punta redonda
function capaJugo(cx, cy, rx, ry, drips, g0 = 1) {
  const a0 = Math.PI * 1.1, a1 = Math.PI * 1.9, n = 90, pts = [];
  for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; pts.push([cx + Math.cos(a) * rx * 1.015, cy + Math.sin(a) * ry * 1.015]); }
  for (let i = n; i >= 0; i--) {
    const u = i / n, a = a0 + (a1 - a0) * u; let k2 = .9 - .03 * Math.sin(u * 9);
    drips.forEach(([du, len, w]) => { const q = Math.abs(u - du) / (w || .045); if (q < 1) k2 -= Math.pow(1 - Math.pow(q, 4), .5) * (len * g0) / ry; });
    pts.push([cx + Math.cos(a) * rx * k2, cy + Math.sin(a) * ry * k2]);
  }
  return suave(pts, true);
}

// CARA DEL CORTE en coordenadas unitarias (radio 100): costra tostada irregular, carne asada con fibras que siguen la
// espiral del enrollado, la loncha de jamón (con su veta de grasa) y el piquillo en espiral, y el huevo cocido en el centro.
// o.raw: carne cruda (pasos de antes del horno); o.seed: variación; o.egg: radio del huevo.
function cara100(parent, o = {}) {
  const g = G(parent), R = semilla(o.seed || 7);
  const ring = (r0, amp, n = 56) => { let d = ''; for (let i = 0; i <= n; i++) { const a = i / n * 6.2832, r = r0 + (R() - .5) * amp; d += (i ? 'L' : 'M') + f1(Math.cos(a) * r) + ',' + f1(Math.sin(a) * r); } return d + 'Z'; };
  // costra tostada fina, con borde irregular, y debajo una franja más hecha
  mk('path', { d: ring(100, 4), fill: o.raw ? K.rawDk : K.char }, g);
  mk('path', { d: ring(96, 3), fill: o.raw ? K.rawDk : K.crustDk }, g);
  mk('path', { d: ring(93, 2.5), fill: o.raw ? K.rawDk : '#94523A' }, g);
  mk('circle', { r: 90.5, fill: o.raw ? 'url(#gRawF)' : o.dry ? 'url(#gDryF)' : 'url(#gMeatF)' }, g);
  // huevo cocido grande (≈ un tercio del diámetro) y algo descentrado; la espiral se enrolla alrededor
  const E = o.egg ?? 31, ex = 9 + (R() - .5) * 6, ey = -7 + (R() - .5) * 6;
  const a0 = E + 4, a1 = 76, turns = 1.55, b = (a1 - a0) / (turns * 6.2832), ph0 = R() * 6.28;
  const w1 = R() * 6.28, w2 = R() * 6.28, w3 = R() * 6.28;
  const rad = th => a0 + b * th + Math.sin(th * 2.2 + w1) * 2.6 + Math.sin(th * 5.3 + w2) * 1.1;
  const at = (th, off) => { const r = rad(th) + off; return [ex + Math.cos(th + ph0) * r * 1.04, ey + Math.sin(th + ph0) * r]; };
  const band = (f0, f1_, wIn, wOut) => { // banda de grosor variable entre dos curvas de la espiral
    const n = 70, A = [], B = [];
    for (let i = 0; i <= n; i++) { const th = (f0 + (f1_ - f0) * i / n) * turns * 6.2832; A.push(at(th, wIn(th))); B.push(at(th, wOut(th))); }
    return suave(A.concat(B.reverse()), true);
  };
  const T = turns * 6.2832, cJ = o.dry ? '#6E3E44' : K.jamon, cP = o.dry ? '#9A5A4C' : K.piq;
  // fibras de la carne: trazos largos que siguen la vuelta (se lee carne asada, no bizcocho ni embutido)
  for (let k = 0; k < 150; k++) {
    const th = R() * T, off = -2 - R() * (2 * Math.PI * b - 6), len = .15 + R() * .35;
    const pts = []; for (let j = 0; j <= 4; j++) pts.push(at(th + j / 4 * len, off + Math.sin(j * 1.4) * .8));
    if (Math.hypot(pts[0][0], pts[0][1]) > 87) continue;
    if (Math.hypot(pts[0][0] - ex, pts[0][1] - ey) < E + 2) continue;
    mk('path', { d: suave(pts, false), fill: 'none', stroke: o.raw ? K.rawDk : (R() < .72 ? K.fiber : '#F2C6B0'), 'stroke-width': f1(.7 + R() * 1.2), 'stroke-linecap': 'round', opacity: f1(.2 + R() * .35) }, g);
  }
  // fibras rectas por fuera de la última vuelta (la carne de la última capa, ancha)
  for (let k = 0; k < 40; k++) { const a = R() * 6.28, r = 80 + R() * 8; mk('path', { d: `M${f1(Math.cos(a) * r)},${f1(Math.sin(a) * r)} l${f1(-Math.sin(a) * 9)},${f1(Math.cos(a) * 9)}`, stroke: o.raw ? K.rawDk : K.fiber, 'stroke-width': 1, opacity: .3, 'stroke-linecap': 'round' }, g); }
  // juntura de la carne enrollada (línea fina más oscura, es donde se tocan las capas)
  mk('path', { d: band(.04, .98, th => 2 * Math.PI * b * .55 - 1, th => 2 * Math.PI * b * .55 + .6), fill: o.raw ? K.rawDk : '#8E4E34', opacity: .45 }, g);
  // jamón: banda roja oscura de grosor variable, con su veta de grasa a ratos
  mk('path', { d: band(.02, 1, th => -2 - 2 * (1 + Math.sin(th * 1.7 + w3)), th => 2 + 2.2 * (1 + Math.sin(th * 2.3 + w1))), fill: cJ }, g);
  mk('path', { d: band(.15, .45, th => -2.4, th => -1.6), fill: K.jamonFat, opacity: .55 }, g);
  mk('path', { d: band(.6, .85, th => -2.6, th => -1.9), fill: K.jamonFat, opacity: .45 }, g);
  // piquillo: asoma a trozos, de grosor variable, pegado al jamón
  [[.05, .3], [.42, .58], [.7, .95]].forEach(([u, v]) => mk('path', { d: band(u, v, th => 4 + 2 * (1 + Math.sin(th * 2.3 + w1)) - 1.5, th => 4 + 2 * (1 + Math.sin(th * 2.3 + w1)) - 1.5 + 6.5 * Math.max(.2, Math.sin(Math.PI * ((th / T - u) / (v - u))))), fill: cP }, g));
  // huevo cocido
  if (E > 0) {
    const eg = G(g, { transform: `translate(${f1(ex)},${f1(ey)}) rotate(${f1(R() * 30 - 15)})` });
    mk('path', { d: suave([[-E - 3, 0], [-E * .7, -E * .95], [E * .3, -E * 1.05], [E * 1.05, -E * .2], [E * .75, E * .85], [-E * .3, E * 1.02]], true), fill: K.jamon }, eg);
    mk('path', { d: suave([[-E, 0], [-E * .66, -E * .88], [E * .28, -E * .96], [E * .95, -E * .18], [E * .68, E * .78], [-E * .28, E * .92]], true), fill: 'url(#gEgg)' }, eg);
    mk('path', { d: suave([[-E * .48, E * .05], [-E * .3, -E * .44], [E * .2, -E * .5], [E * .5, -E * .05], [E * .3, E * .42], [-E * .2, E * .48]], true), fill: K.yema }, eg);
    mk('circle', { cx: f1(-E * .1), cy: f1(-E * .14), r: f1(E * .2), fill: K.yemaLt, opacity: .9 }, eg);
    mk('ellipse', { cx: f1(-E * .45), cy: f1(-E * .55), rx: f1(E * .22), ry: f1(E * .08), fill: '#fff', opacity: .8, transform: `rotate(-30 ${f1(-E * .45)} ${f1(-E * .55)})` }, eg);
  }
  if (o.dry) for (let i = 0; i < 9; i++) { const a = R() * 6.28, r = 40 + R() * 40; mk('path', { d: `M${f1(Math.cos(a) * r)},${f1(Math.sin(a) * r)} l${f1((R() - .5) * 26)},${f1((R() - .5) * 26)} l${f1((R() - .5) * 18)},${f1((R() - .5) * 18)}`, fill: 'none', stroke: '#6E4A38', 'stroke-width': 2.2, 'stroke-linecap': 'round' }, g); }
  // jugo: brillo húmedo y gotas que brillan
  if (!o.raw && !o.dry) {
    mk('ellipse', { cx: -34, cy: -50, rx: 30, ry: 9, fill: '#fff', opacity: .24, transform: 'rotate(-26 -34 -50)' }, g);
    mk('ellipse', { cx: 46, cy: 44, rx: 13, ry: 4.5, fill: '#fff', opacity: .15, transform: 'rotate(-40 46 44)' }, g);
    [[48, 30], [-56, 24], [-14, 66], [62, -30], [-40, -20]].forEach(([x, y]) => { mk('ellipse', { cx: x, cy: y, rx: 3.6, ry: 4.6, fill: '#F6CFA8', opacity: .95 }, g); mk('circle', { cx: x - 1.1, cy: y - 1.5, r: 1.5, fill: '#fff' }, g); });
  }
  for (let i = 0; i < 34; i++) { const a = R() * 6.2832, r = 94 + R() * 6; mk('circle', { cx: f1(Math.cos(a) * r), cy: f1(Math.sin(a) * r), r: f1(1 + R() * 2.2), fill: i % 3 ? '#1A0902' : K.crustLt, opacity: .85 }, g); }
  return g;
}

// CILINDRO asado (o una loncha, si L es pequeño), en coordenadas locales: eje en x, de 0 a L; radio r; k = escorzo de la cara.
// Devuelve el grupo. La cara del corte (x = L) mira al espectador. o.ties: posiciones (0–1) del hilo de cocina.
function cilindro(parent, L, r, k, o = {}) {
  const g = G(parent), R = semilla(o.seed || 3), rx = r * k;
  const side = o.raw ? 'url(#gRawSide)' : o.dry ? 'url(#gDrySide)' : 'url(#gCrustSide)';
  // sombra en el plato
  if (!o.noShadow) mk('ellipse', { cx: f1(L * .5), cy: f1(r * .92), rx: f1(L * .5 + rx + 10), ry: f1(r * .25), fill: 'rgba(30,10,0,.38)' }, g);
  // cuerpo: lateral + extremo de atrás redondeado
  // contorno con la carne que abomba un poco entre los lazos de hilo
  const ties = o.ties || [], bump = x => { if (!ties.length) return 0; let m = 1e9; ties.forEach(tx => m = Math.min(m, Math.abs(x - tx * L))); const gap = L / (ties.length + 1); return Math.min(1, m / (gap * .5)) * .045 - .012; };
  let top = '', bot = '';
  for (let i = 0; i <= 30; i++) { const x = L - i / 30 * L; top += `L${f1(x)},${f1(-r * (1 + bump(x)))} `; }
  for (let i = 0; i <= 30; i++) { const x = i / 30 * L; bot += `L${f1(x)},${f1(r * (1 + bump(x) * .6))} `; }
  const bodyD = `M${f1(L)},${f1(-r)} ${top} A${f1(rx)},${f1(r)} 0 0 0 0,${f1(r)} ${bot} Z`;
  mk('path', { d: bodyD, fill: side }, g);
  const bcid = 'cb' + (++uidR), bcp = mk('clipPath', { id: bcid }, g); mk('path', { d: bodyD }, bcp);
  const tex = G(g, { 'clip-path': `url(#${bcid})` });
  if (!o.raw && !o.dry && L > 40) { // el extremo de atrás también tostado: motas, grietas, pimienta y brillos de jugo
    for (let i = 0; i < 140; i++) { const ph = Math.PI * (.5 + R()), x = rx * Math.cos(ph) * R(), y = r * Math.sin(ph) * .98, q = R(); mk('ellipse', { cx: f1(x), cy: f1(y), rx: f1(2 + R() * 7), ry: f1(1.5 + R() * 4), fill: q < .55 ? '#1E0A02' : q < .85 ? '#C77B3E' : '#E9A862', opacity: f1(.25 + R() * .4), transform: `rotate(${f1(R() * 180)} ${f1(x)} ${f1(y)})` }, tex); }
    for (let i = 0; i < 40; i++) { const ph = Math.PI * (.5 + R()), x = rx * Math.cos(ph) * R(), y = r * Math.sin(ph) * .95; mk('circle', { cx: f1(x), cy: f1(y), r: f1(.8 + R() * 1.4), fill: '#120500', opacity: .7 }, tex); }
    for (let i = 0; i < 8; i++) { const ph = Math.PI * (.6 + R() * .8), x = rx * Math.cos(ph) * (.4 + R() * .5), y = r * Math.sin(ph) * .8, w = 8 + R() * 14; mk('path', { d: `M${f1(x)},${f1(y)} q${f1(-3)},${f1(w * .5)} ${f1(R() * 4 - 2)},${f1(w)}`, fill: 'none', stroke: '#1E0A02', 'stroke-width': 2, opacity: .5, 'stroke-linecap': 'round' }, tex); }
    mk('path', { d: `M${f1(-rx * .55)},${f1(-r * .7)} C${f1(-rx * .85)},${f1(-r * .3)} ${f1(-rx * .85)},${f1(r * .1)} ${f1(-rx * .7)},${f1(r * .3)}`, fill: 'none', stroke: '#FFD9AE', 'stroke-width': 7, opacity: .3, 'stroke-linecap': 'round' }, tex);
    [[-.5, -.55], [-.75, -.15], [-.35, -.8]].forEach(([u, v]) => mk('ellipse', { cx: f1(rx * u), cy: f1(r * v), rx: 6, ry: 3.5, fill: '#fff', opacity: .55 }, tex));
    mk('path', { d: `M${f1(-rx * .9)},${f1(-r * .2)} A${f1(rx)},${f1(r)} 0 0 0 ${f1(-rx * .1)},${f1(r * .98)}`, fill: 'none', stroke: '#140600', 'stroke-width': 18, opacity: .35 }, tex);
  }
  if (!o.raw && L > 40) for (let i = 0; i < Math.round(L * .08); i++) { // grietas tostadas
    const x = R() * L * .95, y = (R() * 1.4 - .8) * r, w = 8 + R() * 18;
    mk('path', { d: `M${f1(x)},${f1(y)} q${f1(w * .5)},${f1(-3 - R() * 4)} ${f1(w)},${f1(R() * 4 - 2)}`, fill: 'none', stroke: '#1E0A02', 'stroke-width': f1(1.5 + R() * 2), 'stroke-linecap': 'round', opacity: .55 }, g);
  }
  if (!o.raw && L <= 40) for (let i = 0; i < 60; i++) { const ph = Math.PI * (.55 + R() * .9), u = R(), x = rx * Math.cos(ph) + L * u, y = r * Math.sin(ph) * .97; mk('ellipse', { cx: f1(x), cy: f1(y), rx: f1(1.5 + R() * 4), ry: f1(2 + R() * 6), fill: R() < .6 ? '#1E0A02' : '#C77B3E', opacity: f1(.3 + R() * .4) }, g); }
  if (!o.raw && L > 40) {
    // tostado moteado y vetas de costra
    for (let i = 0; i < Math.round(L * 1.3); i++) { const x = R() * L, y = (R() * 1.8 - .9) * r * .97, q = R(); mk('ellipse', { cx: f1(x), cy: f1(y), rx: f1(2 + R() * 9), ry: f1(1.5 + R() * 4), fill: q < .55 ? '#1E0A02' : q < .85 ? '#C77B3E' : '#E9A862', opacity: f1(q < .55 ? .2 + R() * .35 : .25 + R() * .4), transform: `rotate(${f1(R() * 60 - 30)} ${f1(x)} ${f1(y)})` }, g); }
    for (let i = 0; i < Math.round(L * .5); i++) mk('circle', { cx: f1(R() * L), cy: f1((R() * 1.8 - .9) * r * .95), r: f1(.8 + R() * 1.4), fill: '#120500', opacity: .7 }, g); // pimienta
    // brillo de la grasa/salsa en la parte alta
    mk('path', { d: `M${f1(L * .04)},${f1(-r * .62)} C${f1(L * .3)},${f1(-r * .8)} ${f1(L * .7)},${f1(-r * .8)} ${f1(L * .96)},${f1(-r * .64)} L${f1(L * .96)},${f1(-r * .5)} C${f1(L * .7)},${f1(-r * .66)} ${f1(L * .3)},${f1(-r * .66)} ${f1(L * .04)},${f1(-r * .48)}Z`, fill: '#FFE2C0', opacity: .16 }, g);
    // velo de salsa que baja por el lateral
    mk('path', { d: `M${f1(L * .1)},${f1(-r * .95)} C${f1(L * .35)},${f1(-r * 1.02)} ${f1(L * .75)},${f1(-r * 1.02)} ${f1(L * .98)},${f1(-r * .92)} L${f1(L * .98)},${f1(-r * .55)} C${f1(L * .9)},${f1(-r * .5)} ${f1(L * .85)},${f1(-r * .2)} ${f1(L * .8)},${f1(-r * .25)} C${f1(L * .74)},${f1(-r * .3)} ${f1(L * .7)},${f1(-r * .6)} ${f1(L * .55)},${f1(-r * .62)} C${f1(L * .4)},${f1(-r * .64)} ${f1(L * .36)},${f1(-r * .35)} ${f1(L * .3)},${f1(-r * .4)} C${f1(L * .24)},${f1(-r * .45)} ${f1(L * .2)},${f1(-r * .72)} ${f1(L * .1)},${f1(-r * .72)}Z`, fill: K.salsa, opacity: .55 }, g);
    for (let i = 0; i < 5; i++) { const x = L * (.15 + i * .18); mk('ellipse', { cx: f1(x), cy: f1(-r * .74), rx: f1(L * .045), ry: f1(r * .05), fill: 'url(#gGloss)', opacity: .8 }, g); }
  }
  // hilo de cocina: arcos de la mitad visible, con la carne que abomba un poco entre lazos
  (o.ties || []).forEach(tx => {
    const x = tx * L;
    // surco: la carne se hunde bajo el hilo (sombra a los lados y un poco de luz en la carne que abomba)
    mk('path', { d: `M${f1(x)},${f1(-r * 1.0)} A${f1(rx)},${f1(r)} 0 0 1 ${f1(x)},${f1(r * 1.0)}`, fill: 'none', stroke: 'rgba(20,6,0,.6)', 'stroke-width': 15 }, tex);
    if (!o.raw) { mk('path', { d: `M${f1(x - 11)},${f1(-r * .97)} A${f1(rx)},${f1(r)} 0 0 1 ${f1(x - 11)},${f1(r * .1)}`, fill: 'none', stroke: '#D88A4A', 'stroke-width': 3, opacity: .45 }, tex); mk('path', { d: `M${f1(x + 11)},${f1(-r * .97)} A${f1(rx)},${f1(r)} 0 0 1 ${f1(x + 11)},${f1(r * .1)}`, fill: 'none', stroke: '#D88A4A', 'stroke-width': 3, opacity: .35 }, tex); }
    mk('path', { d: `M${f1(x)},${f1(-r * 1.0)} A${f1(rx)},${f1(r)} 0 0 1 ${f1(x)},${f1(r * 1.0)}`, fill: 'none', stroke: K.hiloDk, 'stroke-width': 6 }, g);
    mk('path', { d: `M${f1(x - 1)},${f1(-r * .98)} A${f1(rx)},${f1(r)} 0 0 1 ${f1(x - 1)},${f1(r * .2)}`, fill: 'none', stroke: K.hilo, 'stroke-width': 2.6 }, g);
  });
  // borde de la cara (canto de la loncha) y la cara
  mk('ellipse', { cx: f1(L), cy: 0, rx: f1(rx), ry: f1(r), fill: o.raw ? K.rawDk : K.crustDk }, g);
  const face = G(g, { transform: `translate(${f1(L)},0) scale(${f1(rx / 100 * 1000) / 1000},${f1(r / 100 * 1000) / 1000})` });
  if (o.face !== false) cara100(face, { seed: o.seed, raw: o.raw, egg: o.egg, dry: o.dry });
  // salsa que cae por el borde superior de la cara
  if (!o.raw && !o.dry && o.drip !== false) { mk('path', { d: capaJugo(L, 0, rx, r, [[.3, r * .14, .05], [.62, r * .24, .045]], 1), fill: K.salsa, opacity: .72 }, g); mk('path', { d: `M${f1(L + Math.cos(Math.PI * 1.3) * rx * .97)},${f1(Math.sin(Math.PI * 1.3) * r * .97)} A${f1(rx * .97)},${f1(r * .97)} 0 0 1 ${f1(L + Math.cos(Math.PI * 1.62) * rx * .97)},${f1(Math.sin(Math.PI * 1.62) * r * .97)}`, fill: 'none', stroke: '#F2C08A', 'stroke-width': 3, opacity: .5, 'stroke-linecap': 'round' }, g); }
  return g;
}

// guarnición
function papa(parent, x, y, s, rot = 0) {
  const g = G(parent, { transform: `translate(${f1(x)},${f1(y)}) rotate(${f1(rot)}) scale(${f1(s)})` });
  mk('ellipse', { cx: 2, cy: 20, rx: 40, ry: 10, fill: 'rgba(30,10,0,.3)' }, g);
  mk('path', { d: 'M-40,4 C-42,-22 -14,-30 6,-28 C30,-26 44,-12 40,6 C36,22 12,26 -6,24 C-26,22 -38,18 -40,4Z', fill: 'url(#gPapa)' }, g);
  mk('path', { d: 'M-30,-6 C-28,-24 26,-26 32,-6 C26,6 -24,8 -30,-6Z', fill: '#F3CB72' }, g); mk('path', { d: 'M-22,-10 C-12,-20 14,-20 22,-10', fill: 'none', stroke: '#C7801E', 'stroke-width': 3, opacity: .5 }, g); mk('path', { d: 'M-30,-6 C-24,8 26,6 32,-6', fill: 'none', stroke: '#B8741E', 'stroke-width': 3 }, g);
  [[-26, 10, 9], [18, 14, 7], [30, 0, 5], [-34, -2, 5]].forEach(([a, b2, rr]) => mk('ellipse', { cx: a, cy: b2, rx: rr, ry: rr * .6, fill: '#9A4E10', opacity: .55 }, g));
  mk('ellipse', { cx: -12, cy: -14, rx: 9, ry: 4, fill: '#fff', opacity: .55 }, g);
  return g;
}
function zanahoria(parent, x, y, s, rot = 0) {
  const g = G(parent, { transform: `translate(${f1(x)},${f1(y)}) rotate(${f1(rot)}) scale(${f1(s)})` });
  mk('ellipse', { cx: 0, cy: 12, rx: 46, ry: 8, fill: 'rgba(30,10,0,.25)' }, g);
  mk('path', { d: 'M-46,-14 C-46,-22 46,-18 48,-8 C50,8 46,14 40,14 L-44,12 C-48,10 -48,-6 -46,-14Z', fill: 'url(#gZan)' }, g); mk('ellipse', { cx: 44, cy: 0, rx: 6, ry: 13, fill: '#F8A764' }, g);
  mk('path', { d: 'M-40,-6 L40,-5', stroke: '#FFD1A0', 'stroke-width': 3, 'stroke-linecap': 'round', opacity: .8 }, g);
  return g;
}
function ramita(parent, x, y, s, rot = 0) { // tomillo / perejil
  const g = G(parent, { transform: `translate(${f1(x)},${f1(y)}) rotate(${f1(rot)}) scale(${f1(s)})` });
  mk('path', { d: 'M0,0 C10,-20 18,-40 30,-60', fill: 'none', stroke: K.verdeDk, 'stroke-width': 3 }, g);
  for (let i = 0; i < 7; i++) { const t = i / 6, x2 = t * 30 - Math.sin(t * 3) * 2, y2 = -t * 60; [-1, 1].forEach(sd => mk('ellipse', { cx: f1(x2 + sd * 7), cy: f1(y2 + 2), rx: 6, ry: 3.2, fill: i % 2 ? K.verde : '#58A63A', transform: `rotate(${sd * 35 - 50} ${f1(x2 + sd * 7)} ${f1(y2 + 2)})` }, g)); }
  return g;
}
function fuente(parent, cx, cy, RX, RY) {
  const g = G(parent);
  mk('ellipse', { cx, cy: cy + RY * .18, rx: RX * 1.02, ry: RY * 1.04, fill: 'rgba(0,0,0,.45)' }, g);
  mk('ellipse', { cx, cy: cy + 10, rx: RX, ry: RY, fill: K.platoDk }, g);
  mk('ellipse', { cx, cy, rx: RX, ry: RY, fill: 'url(#gPlato)' }, g);
  mk('ellipse', { cx, cy, rx: RX * .985, ry: RY * .975, fill: 'none', stroke: K.oro, 'stroke-width': 3 }, g);
  mk('ellipse', { cx, cy: cy + 6, rx: RX * .78, ry: RY * .74, fill: '#E8E1D3' }, g);
  mk('ellipse', { cx, cy: cy + 9, rx: RX * .76, ry: RY * .71, fill: '#F3EEE5' }, g);
  return g;
}
function charco(parent, cx, cy, rx, ry, seed = 5) { // jugo de asado en el plato: pardo rojizo, translúcido, contorno redondeado
  const g = G(parent), R = semilla(seed), pts = [];
  for (let i = 0; i < 11; i++) { const a = i / 11 * 6.2832, k2 = 1 + (R() - .5) * .14; pts.push([cx + Math.cos(a) * rx * k2, cy + Math.sin(a) * ry * k2]); }
  mk('path', { d: suave(pts), fill: '#5A220A', opacity: .55, transform: 'translate(0,4)' }, g);
  mk('path', { d: suave(pts), fill: 'url(#gJugo)' }, g);
  mk('path', { d: suave(pts.map(([x, y]) => [cx + (x - cx) * .93, cy + (y - cy) * .9 - 2])), fill: 'none', stroke: '#D08A4E', 'stroke-width': 2.5, opacity: .35 }, g);
  mk('path', { d: suave([[cx - rx * .62, cy - ry * .32], [cx - rx * .25, cy - ry * .55], [cx + rx * .15, cy - ry * .5]], false), fill: 'none', stroke: '#fff', 'stroke-width': 7, 'stroke-linecap': 'round', opacity: .4 }, g);
  mk('ellipse', { cx: f1(cx + rx * .38), cy: f1(cy + ry * .12), rx: f1(rx * .1), ry: f1(ry * .06), fill: '#fff', opacity: .3 }, g);
  return g;
}
function vapor(parent, xs, base, h = 260, w0 = 14) {
  const ps = xs.map(() => mk('path', { fill: 'none', stroke: 'rgba(255,246,235,.5)', 'stroke-width': w0, filter: 'url(#fBlur)', 'stroke-linecap': 'round' }, parent));
  return (t, amp = 1) => ps.forEach((pp, i) => { const ph = t * 1.4 + i * 2.1, x = xs[i]; let d = `M${f1(x)},${f1(base)}`; for (let k = 1; k <= 4; k++) { const yy = base - k * h / 4, ym = yy + h / 8; d += ` Q${f1(x + Math.sin(ph + k * .9) * 34 * amp)},${f1(ym)} ${f1(x + Math.sin(ph + k * .9 + .8) * 12 * amp)},${f1(yy)}`; } pp.setAttribute('d', d); pp.setAttribute('opacity', f1((.35 + .25 * Math.sin(t * 1.7 + i)) * Math.min(1, amp))); });
}
function cuchara(parent, s = 1) {
  const g = G(parent);
  g.innerHTML = `<g transform="scale(${s})"><path d="M30,-6 L250,-34 L252,-20 L32,8Z" fill="url(#gSteel)"/><ellipse cx="0" cy="0" rx="62" ry="40" fill="url(#gSpoon)"/><ellipse cx="0" cy="2" rx="48" ry="28" fill="${K.salsa}"/><ellipse cx="-14" cy="-6" rx="16" ry="6" fill="#fff" opacity=".45"/></g>`;
  return g;
}

// ================= el plato terminado =================
// Propuesta A («fuente»): la pieza atada en la fuente, cortada por la derecha, con lonchas en abanico que enseñan la espiral
// y el huevo; salsa brillante, patatas, zanahoria y tomillo. Propuesta B («primer plano»): la cara del corte enorme, en tres
// cuartos, y una loncha gruesa que se separa. Las dos devuelven un setter de movimiento: (lt, t) => {...}.
function platoA(parent, o = {}) {
  const root = G(parent), cx = 540, cy = 1140;
  fuente(root, cx, cy, 480, 205);
  charco(root, 640, 1185, 300, 92, 11);
  // guarnición de atrás
  const back = G(root);
  papa(back, 250, 1000, 1.05, -10); papa(back, 360, 975, .95, 12); zanahoria(back, 820, 1010, 1, -12); papa(back, 900, 1060, 1, 8);
  ramita(back, 190, 1060, 1.3, -40);
  // la pieza sin cortar
  const piece = G(root, { transform: 'translate(150,1065) rotate(-5)' });
  cilindro(piece, 330, 122, .44, { ties: [.1, .33, .56, .8], seed: 21, drip: true });
  // lonchas en abanico (la última es la que cae)
  const sl = [];
  [[505, 1098, -5, .62, 22], [588, 1122, -3, .74, 31], [676, 1150, 0, .86, 44]].forEach(([x, y, r, k, sd]) => {
    const g = G(root, { transform: `translate(${x},${y}) rotate(${r})` });
    cilindro(g, 26, 116, k, { seed: sd, drip: true }); sl.push(g);
  });
  const fall = G(root); const fg = G(fall); cilindro(fg, 26, 114, .95, { seed: 57, drip: true });
  // guarnición de delante y brillo de salsa por encima
  const front = G(root);
  papa(front, 300, 1235, 1.1, 6); zanahoria(front, 450, 1265, .95, 8); papa(front, 900, 1225, .95, -6); ramita(front, 960, 1180, 1.1, 30); ramita(front, 380, 1250, 1, -70);
  const steam = G(root), st = vapor(steam, [560, 640, 720], 980, 300, 13);
  return { root, set: (lt, t) => {
    // la loncha de delante se separa y se tumba hacia el espectador
    const k = o.still ? .55 : eInOut(clamp(.35 + lt / 2.6));
    fall.setAttribute('transform', `translate(${f1(lerp(760, 800, k))},${f1(lerp(1170, 1196, k))}) rotate(${f1(lerp(2, 12, k))})`);
    fg.setAttribute('transform', `scale(${f1(lerp(1, 1.04, k) * 100) / 100},1)`);
    st(t, 1);
  } };
}
function platoB(parent, o = {}) {
  const root = G(parent), cx = 540, cy = 1180;
  fuente(root, cx, cy, 500, 215);
  charco(root, 560, 1230, 330, 100, 13);
  // gotas de grasa doradas en la salsa
  [[430, 1250, 9], [700, 1262, 7], [610, 1290, 6], [470, 1205, 5]].forEach(([x, y, r]) => { mk('ellipse', { cx: x, cy: y, rx: r * 1.4, ry: r * .7, fill: '#C98A3A', opacity: .8 }, root); mk('ellipse', { cx: x - r * .4, cy: y - r * .2, rx: r * .5, ry: r * .22, fill: '#fff', opacity: .7 }, root); });
  const back = G(root);
  papa(back, 800, 1030, 1.45, 10); papa(back, 900, 1105, 1.3, -14); zanahoria(back, 690, 1040, 1.15, -8); ramita(back, 960, 1050, 1.5, 25); ramita(back, 270, 985, 1.4, -30);
  const piece = G(root, { transform: 'translate(190,1075) rotate(-12)' });
  cilindro(piece, 240, 196, .6, { ties: [.12, .5, .88], seed: 23 });
  const fall = G(root); const fg = G(fall); cilindro(fg, 40, 196, .8, { seed: 61, drip: false });
  // velo de salsa recién echada sobre la loncha (crece con el chorro)
  const glaze = mk('path', { d: '', fill: K.salsa, opacity: .9 }, fg);
  const glazeHi = mk('path', { d: '', fill: 'none', stroke: '#F2C08A', 'stroke-width': 5, 'stroke-linecap': 'round', opacity: 0 }, fg);
  const FX = 40, FRX = 157, FRY = 196;
  const rimPt = (a, k2) => [FX + Math.cos(a) * FRX * k2, Math.sin(a) * FRY * k2];
  const glazeD = g0 => capaJugo(FX, 0, FRX, FRY, [[.25, 55, .05], [.52, 95, .045], [.78, 45, .05]], g0);
  const front = G(root);
  papa(front, 240, 1300, 1.5, -8); papa(front, 860, 1290, 1.4, 6); zanahoria(front, 640, 1345, 1.2, 4); zanahoria(front, 410, 1350, 1.1, -6); ramita(front, 140, 1235, 1.5, -50); ramita(front, 930, 1215, 1.3, 40); ramita(front, 520, 1330, 1.2, -80);
  const steam = G(root), st = vapor(steam, [380, 470, 560], 860, o.steamH || 200, 14);
  // cuchara que echa salsa (chorro brillante)
  const spG = G(root), sp = cuchara(spG, 1);
  const stream = mk('path', { d: '', fill: 'none', stroke: K.salsa, 'stroke-width': 13, 'stroke-linecap': 'round' }, root);
  const streamHi = mk('path', { d: '', fill: 'none', stroke: '#C8803E', 'stroke-width': 3.5, 'stroke-linecap': 'round', opacity: .9 }, root);
  const drops = [0, 1, 2].map(() => mk('ellipse', { rx: 7, ry: 11, fill: K.salsa }, root));
  return { root, set: (lt, t, m = {}) => {
    const k = m.sep ?? eInOut(clamp(.35 + lt / 2.6));
    const fx = lerp(520, 575, k), fy = lerp(1050, 1085, k), fr = lerp(-12, 4, k);
    fall.setAttribute('transform', `translate(${f1(fx)},${f1(fy)}) rotate(${f1(fr)})`);
    // chorro de salsa sobre la cara de la loncha
    const pour = m.pour ?? 0;
    const g0 = clamp(m.glaze ?? pour);
    glaze.setAttribute('d', glazeD(g0));
    { let d = ''; for (let i = 0; i <= 12; i++) { const a = Math.PI * (1.25 + .4 * i / 12), [x, y] = rimPt(a, .97); d += (i ? 'L' : 'M') + f1(x) + ',' + f1(y); } glazeHi.setAttribute('d', d); }
    glaze.setAttribute('opacity', f1(.3 + .45 * g0)); glazeHi.setAttribute('opacity', f1(.55 * g0));
    vis(spG, pour > 0 ? 1 : 0); vis(stream, pour > 0 ? 1 : 0); vis(streamHi, pour > 0 ? .9 : 0);
    if (pour > 0) {
      const sx = fx + 95, sy = fy - 330 + Math.sin(t * 2) * 4;
      spG.setAttribute('transform', `translate(${f1(sx)},${f1(sy)}) rotate(28)`);
      const ex = fx + 60, ey = fy - 175, wob = Math.sin(t * 9) * 3;
      const dd = `M${f1(sx - 40)},${f1(sy + 30)} C${f1(sx - 50 + wob)},${f1(sy + 80)} ${f1(ex + wob)},${f1(ey - 60)} ${f1(ex)},${f1(ey)}`;
      stream.setAttribute('d', dd); streamHi.setAttribute('d', dd);
    }
    drops.forEach((d, i) => { const q = (t * .9 + i / 3) % 1; vis(d, (m.drops ?? 1) * (1 - q)); d.setAttribute('cx', f1(fx + 170 + i * 6)); d.setAttribute('cy', f1(fy - 80 + q * 150)); });
    st(t, 1);
  } };
}
ILL.prueba = (box, o) => {
  const svg = page(box, DEFS), P = (o.v === 'B' ? platoB : platoA)(svg, { still: true });
  return (lt, D, t) => P.set(lt, t);
};


// ================= fondo: motas de vapor muy tenues, siempre dentro del cuadro y detrás de todo =================
(() => {
  const DECO = document.getElementById('deco');
  const vv = [...Array(9)].map(() => { const r = 30 + rnd() * 40; return { d: div('mota', null, `width:${r * 2}px;height:${r * 2}px`, DECO), x: 170 + rnd() * 740, r, v: 22 + rnd() * 18, ph: rnd() * 2000 }; });
  window.ON_RENDER = t => {
    for (const b of vv) {
      const k = ((t * b.v + b.ph) % 1200) / 1200, y = lerp(1560, 340, k);
      b.d.style.transform = `translate(${f1(b.x - b.r + Math.sin(t * .5 + b.ph) * 30)}px,${f1(y - b.r)}px)`;
      b.d.style.opacity = f1(Math.sin(Math.PI * k));
    }
  };
})();

// ================= escenas propias =================
SCENES.gancho = ({ s, add }) => {
  add(s.badge, 'rn', '', { instant: true });
  add(md(s.title), 'c title hk', 'top:300px;padding:0 30px', { instant: true });
  add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1560px', { instant: true });
};
SCENES.giro = ({ s, add }) => { add(md(s.title), 'c title gr', 'top:250px;padding:0 40px', { at: 0, dy: 40, scale: .85 }); };
SCENES.compartir = ({ s, add }) => { add(md(s.title), 'c title cp', 'top:250px;padding:0 40px', { at: 0, dy: 40, scale: .9 }); };
SCENES.cierre = ({ s, add }) => { add(md(s.title), 'c title', 'top:290px;padding:0 50px;font-size:116px', { at: .05, dy: 60 }); };
// pantalla QUIETA para capturar: sin animación ninguna (raw), fondo propio opaco que tapa las motas del fondo
SCENES.captura = ({ s, add }) => {
  add('', 'capbg', 'left:0;top:0;width:1080px;height:1920px', { raw: true });
  add(`<span class="capbadge">📸 ${s.title}</span>`, 'c', 'top:250px', { raw: true });
  add('<div class="captit">Redondo de ternera <em>relleno</em></div><div class="capsub">para 6 · ingredientes</div>', 'c', 'top:390px', { raw: true });
  const rows = s.items.map(it => `<div class="caprow"><span class="ce">${it[0]}</span><span>${it[1]}</span></div>`).join('');
  add(`<div class="capcard">${rows}<div class="capfoot">${s.foot}</div></div>`, '', 'left:60px;right:60px;top:610px', { raw: true });
};

// ================= piezas de los pasos =================
function tabla(parent, cx, cy, w, h) {
  const g = G(parent);
  mk('rect', { x: cx - w / 2 + 10, y: cy - h / 2 + 24, width: w, height: h, rx: 30, fill: 'rgba(0,0,0,.35)' }, g);
  mk('rect', { x: cx - w / 2, y: cy - h / 2 + 14, width: w, height: h, rx: 30, fill: K.woodDk }, g);
  mk('rect', { x: cx - w / 2, y: cy - h / 2, width: w, height: h, rx: 30, fill: 'url(#gWood)' }, g);
  for (let i = 0; i < 7; i++) mk('path', { d: `M${cx - w / 2 + 30},${f1(cy - h / 2 + 20 + i * h / 7)} q${f1(w * .3)},${f1(8 - (i % 3) * 6)} ${f1(w - 60)},0`, fill: 'none', stroke: '#B98247', 'stroke-width': 2, opacity: .5 }, g);
  return g;
}
function cazuela(parent, cx, cy, RX, RY, Hh) {
  const g = G(parent);
  mk('ellipse', { cx, cy: cy + Hh + 20, rx: RX * 1.05, ry: RY * .9, fill: 'rgba(0,0,0,.4)' }, g);
  [-1, 1].forEach(sd => mk('rect', { x: cx + sd * (RX + 30) - 34, y: cy + 10, width: 68, height: 30, rx: 15, fill: '#25292e' }, g));
  mk('path', { d: `M${cx - RX},${cy} L${cx - RX * .96},${cy + Hh} A${RX * .96},${RY} 0 0 0 ${cx + RX * .96},${cy + Hh} L${cx + RX},${cy} Z`, fill: 'url(#gCazuela)' }, g);
  mk('path', { d: `M${cx - RX * .7},${cy + Hh * .3} L${cx - RX * .66},${cy + Hh * .9}`, stroke: '#8c939b', 'stroke-width': 10, 'stroke-linecap': 'round', opacity: .5 }, g);
  mk('ellipse', { cx, cy, rx: RX, ry: RY, fill: '#3a3f45' }, g);
  mk('ellipse', { cx, cy: cy + 6, rx: RX * .93, ry: RY * .86, fill: '#15181b' }, g);
  const food = G(g);
  return { g, food };
}
function fuego(parent, cx, y, w) {
  const g = G(parent), fl = [];
  for (let i = 0; i < 7; i++) { const x = cx - w / 2 + i * w / 6; fl.push({ e: mk('path', { fill: i % 2 ? '#F7A21B' : '#FF6A1A', opacity: .9 }, g), x }); }
  return t => fl.forEach((f, i) => { const h = 34 + Math.sin(t * 9 + i * 1.7) * 10; f.e.setAttribute('d', `M${f1(f.x - 14)},${y} Q${f1(f.x - 10)},${f1(y - h * .6)} ${f1(f.x)},${f1(y - h)} Q${f1(f.x + 10)},${f1(y - h * .6)} ${f1(f.x + 14)},${y}Z`); });
}
// reloj: aguja que barre y la cifra debajo (Inter 800)
function reloj(parent, cx, cy, r, label) {
  const g = G(parent);
  mk('circle', { cx, cy, r: r + 8, fill: '#FFF4E6' }, g); mk('circle', { cx, cy, r, fill: '#fff', stroke: '#1d3a44', 'stroke-width': 6 }, g);
  const arc = mk('path', { fill: '#F2B44B', opacity: .85 }, g);
  const hand = mk('line', { x1: cx, y1: cy, x2: cx, y2: cy - r * .8, stroke: '#1d3a44', 'stroke-width': 7, 'stroke-linecap': 'round' }, g);
  mk('circle', { cx, cy, r: 8, fill: '#1d3a44' }, g);
  const tx = mk('text', { x: cx, y: cy + r + 66, 'text-anchor': 'middle', 'font-family': 'Inter', 'font-weight': 800, 'font-size': 54, fill: '#FFF4E6' }, g); tx.textContent = label || '';
  return { g, set: k => { const a = k * 6.2832 - Math.PI / 2; hand.setAttribute('x2', f1(cx + Math.cos(a) * r * .8)); hand.setAttribute('y2', f1(cy + Math.sin(a) * r * .8)); const big = k > .5 ? 1 : 0; arc.setAttribute('d', k <= 0 ? '' : k >= .999 ? `M${cx},${cy - r + 6} A${r - 6},${r - 6} 0 1 1 ${cx - .1},${cy - r + 6}Z` : `M${cx},${cy} L${cx},${cy - r + 6} A${r - 6},${r - 6} 0 ${big} 1 ${f1(cx + Math.cos(a) * (r - 6))},${f1(cy + Math.sin(a) * (r - 6))}Z`); } };
}
function marca(parent, x, y, ok = true, s = 1) {
  const g = G(parent, { transform: `translate(${x},${y}) scale(${s})` });
  mk('circle', { r: 46, fill: ok ? '#3BA55C' : '#D93B2B', stroke: '#fff', 'stroke-width': 6 }, g);
  mk('path', { d: ok ? 'M-20,0 L-6,15 L22,-15' : 'M-16,-16 L16,16 M16,-16 L-16,16', fill: 'none', stroke: '#fff', 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
  return g;
}
function horno(parent, x, y, w, h) {
  const g = G(parent);
  mk('rect', { x: x + 12, y: y + 18, width: w, height: h, rx: 34, fill: 'rgba(0,0,0,.4)' }, g);
  mk('rect', { x, y, width: w, height: h, rx: 34, fill: '#2c3238' }, g);
  mk('rect', { x: x + 6, y: y + 6, width: w - 12, height: 70, rx: 28, fill: '#3b434b' }, g);
  const win = { x: x + 50, y: y + 110, w: w - 100, h: h - 170 };
  mk('rect', { x: win.x - 10, y: win.y - 10, width: win.w + 20, height: win.h + 20, rx: 26, fill: '#14181c' }, g);
  const glow = mk('rect', { x: win.x, y: win.y, width: win.w, height: win.h, rx: 18, fill: '#FF9A3C', opacity: .35 }, g);
  const inner = G(g);
  const cid = 'hw' + (++uidR), cp = mk('clipPath', { id: cid }, g); mk('rect', { x: win.x, y: win.y, width: win.w, height: win.h, rx: 18 }, cp); inner.setAttribute('clip-path', `url(#${cid})`);
  mk('rect', { x: win.x, y: win.y, width: win.w, height: win.h, rx: 18, fill: 'url(#gGlass)' }, g);
  mk('rect', { x: x + 70, y: y + 84, width: w - 140, height: 14, rx: 7, fill: '#9aa3ab' }, g);
  [x + 60, x + 120, x + w - 120, x + w - 60].forEach(cx2 => { mk('circle', { cx: cx2, cy: y + 42, r: 18, fill: '#1a1f24' }, g); mk('line', { x1: cx2, y1: y + 42, x2: cx2, y2: y + 28, stroke: '#cfd5db', 'stroke-width': 4 }, g); });
  return { g, inner, glow, win };
}

// ---- PLATO (gancho, giro, cierre): el mismo plato, la misma calidad ----
ILL.plato = (box, o) => {
  const m = o.mode, hook = m === 'hook', giro = m === 'giro', fin = m === 'fin';
  const svg = page(box, DEFS);
  const root = G(svg), zoom = G(root);
  const cpid = 'cl' + (++uidR), cp = mk('clipPath', { id: cpid }, svg.querySelector('defs'));
  const fr = giro ? [70, 720, 940, 760] : [60, 640, 960, 860];
  mk('rect', { x: fr[0], y: fr[1], width: fr[2], height: fr[3], rx: 48 }, cp);
  const frame = mk('rect', { x: fr[0], y: fr[1], width: fr[2], height: fr[3], rx: 48, fill: 'none', stroke: 'rgba(255,244,230,.85)', 'stroke-width': 6 }, svg);
  const P = platoB(zoom, { steamH: fin ? 170 : 200 });
  const spk = [[120, 900], [960, 880], [990, 1300], [90, 1330]].map(([x, y]) => ({ g: mk('path', { d: estrella, fill: '#FFF0D0' }, G(root)), x, y }));
  return (lt, D, t) => {
    // gancho: 0–1,3 s plano general con acercamiento; 1,3–3,4 s corte a primer plano de la loncha; después, otro ángulo
    const close = (hook && lt >= 1.3 && lt < 3.4) || giro;
    vis(frame, close ? 1 : 0);
    if (close) {
      root.setAttribute('clip-path', `url(#${cpid})`);
      const zs = giro ? lerp(1.55, 1.65, p(lt, 0, D)) : lerp(1.6, 1.72, p(lt, 1.3, 2.1));
      const fy = giro ? 1100 : 1070;
      zoom.setAttribute('transform', `translate(540,${fy}) scale(${f1(zs * 100) / 100}) translate(-640,-1000)`);
    } else if (hook && lt >= 3.4) { // otro ángulo, también enmarcado: la pieza atada con su hilo y la salsa
      root.setAttribute('clip-path', `url(#${cpid})`); vis(frame, 1);
      const zs = lerp(1.3, 1.38, p(lt, 3.4, D - 3.4));
      zoom.setAttribute('transform', `translate(540,1080) scale(${f1(zs * 100) / 100}) translate(-470,-1110)`);
    }
    else if (fin) { root.removeAttribute('clip-path'); appear(root, lt, false); zoomT(zoom, 540, 1150, lerp(.92, .95, p(lt, 0, D))); }
    else { root.removeAttribute('clip-path'); zoomT(zoom, 540, 1150, lerp(.91, .97, eInOut(p(lt, 0, 1.3)))); }
    let sep, pour, glaze;
    if (hook) { sep = eInOut(clamp(.25 + lt / 2.2)); pour = lt < 3.4 ? 1 : 0; glaze = clamp(.35 + lt / 2); }
    else if (giro) { sep = 1; pour = 0; glaze = 1; }
    else { sep = eInOut(clamp(.3 + lt / 2)); pour = lt > .4 && lt < 2.8 ? 1 : 0; glaze = clamp(lt / 2.5); }
    P.set(lt, t, { sep, pour, glaze });
    spk.forEach((q, i) => { const k = (Math.sin(t * 2.4 + i * 1.7) + 1) / 2; q.g.setAttribute('transform', `translate(${q.x},${q.y}) scale(${f1(.5 + k * .8)}) rotate(${f1(t * 40 + i * 30)})`); q.g.setAttribute('opacity', f1(close ? 0 : .3 + k * .6)); });
  };
};

// ---- EL ERROR: alargar el horno para que se dore → loncha seca, gris, agrietada, sin jugo ----
ILL.seco = (box, o) => {
  const svg = page(box, DEFS), A = G(svg), B = G(svg);
  const H = horno(A, 190, 770, 700, 560);
  const tray = G(H.inner); mk('rect', { x: 290, y: 1170, width: 500, height: 40, rx: 12, fill: '#1c2126' }, tray);
  const rollG = G(H.inner, { transform: 'translate(330,1110)' }); cilindro(rollG, 330, 78, .4, { ties: [.15, .5, .85], seed: 5, drip: false });
  const burn = mk('rect', { x: 240, y: 880, width: 600, height: 400, fill: '#000', opacity: 0 }, H.inner);
  const clk = reloj(A, 830, 830, 62, '');
  const slice = G(B, { transform: 'translate(500,1080)' }); cilindro(slice, 34, 190, .86, { seed: 9, dry: true });
  const crumbs = G(B); for (let i = 0; i < 14; i++) mk('ellipse', { cx: f1(430 + rnd() * 340), cy: f1(1305 + rnd() * 50), rx: f1(4 + rnd() * 6), ry: f1(3 + rnd() * 3), fill: '#8E6E5C' }, crumbs);
  const x = marca(B, 860, 880, false, 1.3);
  return (lt, D, t) => {
    const ph = D * .46;
    appear(A, lt, false); vis(A, lt < ph ? 1 : 1 - p(lt, ph, .25));
    clk.set((lt * .9) % 1); H.glow.setAttribute('opacity', f1(.3 + .12 * Math.sin(t * 6)));
    burn.setAttribute('opacity', f1(.5 * p(lt, .3, ph)));
    vis(B, p(lt, ph, .3)); B.setAttribute('transform', `translate(0,${f1((1 - eBack(p(lt, ph, .5))) * 60)})`);
    vis(x, p(lt, ph + .6, .2)); x.setAttribute('transform', `translate(860,880) scale(${f1(1.3 * eBack(p(lt, ph + .6, .4)))})`);
  };
};

// ---- carne cruda abierta en una sola pieza ----
function lamina(parent, o = {}) {
  const g = G(parent), R = semilla(o.seed || 4);
  const pts = '170,880 910,880 960,1250 120,1250';
  mk('polygon', { points: '178,898 918,898 968,1268 128,1268', fill: 'rgba(0,0,0,.25)' }, g);
  mk('polygon', { points: pts, fill: 'url(#gRawF)' }, g);
  mk('polygon', { points: pts, fill: 'none', stroke: K.rawDk, 'stroke-width': 8, 'stroke-linejoin': 'round' }, g);
  for (let i = 0; i < 36; i++) { const y = 900 + R() * 330, x = 180 + R() * 700 + (y - 880) * -.1; mk('path', { d: `M${f1(x)},${f1(y)} q${f1(30 + R() * 40)},${f1(-6 + R() * 12)} ${f1(70 + R() * 60)},${f1(R() * 8 - 4)}`, fill: 'none', stroke: R() < .7 ? K.rawDk : '#F7D4CF', 'stroke-width': f1(1.5 + R() * 2), opacity: f1(.35 + R() * .35), 'stroke-linecap': 'round' }, g); }
  return g;
}
function jamonL(parent, x, y, w, h, rot) { // loncha de jamón serrano: rojo oscuro, veta de grasa blanca, borde ondulado
  const g = G(parent, { transform: `translate(${x},${y}) rotate(${rot})` });
  mk('path', { d: `M${-w / 2},${-h / 2} q${w / 4},-10 ${w / 2},0 q${w / 4},10 ${w / 2},0 L${w / 2},${h / 2} q${-w / 4},10 ${-w / 2},0 q${-w / 4},-10 ${-w / 2},0Z`, fill: K.jamon }, g);
  mk('path', { d: `M${-w / 2},${h / 2 - 12} q${w / 4},8 ${w / 2},0 q${w / 4},-8 ${w / 2},0`, fill: 'none', stroke: K.jamonFat, 'stroke-width': 9 }, g);
  mk('path', { d: `M${-w / 2 + 14},${-h / 4} q${w / 3},-8 ${w * .8},4`, fill: 'none', stroke: '#C7505C', 'stroke-width': 4, opacity: .7 }, g);
  return g;
}
function piquillo(parent, x, y, s, rot) {
  const g = G(parent, { transform: `translate(${x},${y}) rotate(${rot}) scale(${s})` });
  mk('path', { d: 'M-70,-14 C-40,-30 40,-30 72,-6 C60,14 -40,26 -70,14 C-80,6 -80,-6 -70,-14Z', fill: K.piq }, g);
  mk('path', { d: 'M-50,-12 C-20,-22 30,-20 58,-6', fill: 'none', stroke: K.piqLt, 'stroke-width': 5, 'stroke-linecap': 'round' }, g);
  return g;
}
function huevo(parent, x, y, s, rot) {
  const g = G(parent, { transform: `translate(${x},${y}) rotate(${rot}) scale(${s})` });
  mk('ellipse', { cx: 4, cy: 14, rx: 60, ry: 14, fill: 'rgba(0,0,0,.2)' }, g);
  mk('ellipse', { rx: 62, ry: 38, fill: 'url(#gEgg)' }, g);
  mk('ellipse', { cx: -18, cy: -14, rx: 18, ry: 7, fill: '#fff', opacity: .8 }, g);
  return g;
}
function cuchillo(parent) {
  const g = G(parent);
  g.innerHTML = `<path d="M0,0 L230,-10 C250,-8 258,6 240,14 L0,22Z" fill="url(#gSteel)"/><path d="M0,0 L240,-8" stroke="#fff" stroke-width="2" opacity=".7"/><rect x="-130" y="-6" width="140" height="34" rx="12" fill="#3a2414"/><circle cx="-90" cy="11" r="5" fill="#c9cfd5"/><circle cx="-40" cy="11" r="5" fill="#c9cfd5"/>`;
  return g;
}
ILL.abierta = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  tabla(root, 540, 1075, 900, 470);
  const rollG = G(root), roll = G(rollG, { transform: 'translate(290,1070)' }); cilindro(roll, 440, 112, .38, { raw: true, seed: 8, egg: 0, face: false });
  mk('ellipse', { cx: 730, cy: 1070, rx: 42, ry: 112, fill: 'url(#gRawF)' }, roll.parentNode);
  const cut = mk('line', { x1: 300, y1: 1012, x2: 300, y2: 1012, stroke: '#7E2A26', 'stroke-width': 6, 'stroke-linecap': 'round' }, rollG);
  const kn = cuchillo(G(root));
  const sheetW = G(root), sheet = G(sheetW); lamina(sheet, { seed: 4 });
  return (lt, D, t) => {
    appear(root, lt, false);
    const kc = p(lt, D * .12, D * .3);
    kn.setAttribute('transform', `translate(${f1(lerp(250, 700, kc))},${f1(1000 + Math.sin(kc * 25) * 6)}) rotate(4)`); vis(kn, lt < D * .45 ? 1 : 1 - p(lt, D * .45, .2));
    cut.setAttribute('x2', f1(lerp(300, 730, kc)));
    const u = eInOut(p(lt, D * .45, D * .35));
    vis(rollG, 1 - u); vis(sheetW, u);
    sheet.setAttribute('transform', `translate(120,0) scale(${f1(lerp(.25, 1, u) * 1000) / 1000},1) translate(-120,0)`);
  };
};
ILL.relleno = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  tabla(root, 540, 1075, 900, 470); lamina(root, { seed: 4 });
  const items = [];
  [[350, 975, -4], [560, 990, 3], [760, 980, -2]].forEach(([x, y, r]) => { const w = G(root); jamonL(w, x, y, 230, 120, r); items.push(w); });
  [[330, 1110, -6], [560, 1120, 4], [780, 1105, -3]].forEach(([x, y, r]) => { const w = G(root); piquillo(w, x, y, 1.25, r); items.push(w); });
  [[400, 1200, 0], [640, 1205, 2]].forEach(([x, y, r]) => { const w = G(root); huevo(w, x, y, 1.05, r); items.push(w); });
  const at = [.1, .18, .26, .4, .47, .54, .68, .78];
  return (lt, D, t) => {
    appear(root, lt, false);
    items.forEach((g, i) => { const k = p(lt, at[i] * D, .35); g.setAttribute('opacity', f1(clamp(k * 3))); g.style.transform = `translateY(${f1((1 - eBack(k)) * -60)}px)`; });
  };
};
ILL.atar = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  tabla(root, 540, 1075, 900, 470);
  const sheetW = G(root), sheet = G(sheetW); lamina(sheet, { seed: 4 });
  [[350, 975, -4], [560, 990, 3], [760, 980, -2]].forEach(([x, y, r]) => jamonL(sheet, x, y, 230, 120, r));
  [[330, 1110, -6], [560, 1120, 4], [780, 1105, -3]].forEach(([x, y, r]) => piquillo(sheet, x, y, 1.25, r));
  [[400, 1200, 0], [640, 1205, 2]].forEach(([x, y, r]) => huevo(sheet, x, y, 1.05, r));
  const rollW = G(root), roll = G(rollW); cilindro(roll, 640, 118, .4, { raw: true, seed: 12, egg: 26 });
  const ties = [.1, .27, .44, .61, .78, .94].map(tx => { const g = G(roll), x = tx * 640, rx = 118 * .4, r = 118; mk('path', { d: `M${f1(x)},${-r} A${f1(rx)},${r} 0 0 1 ${f1(x)},${r}`, fill: 'none', stroke: K.hiloDk, 'stroke-width': 7 }, g); mk('path', { d: `M${f1(x - 1)},${-r + 2} A${f1(rx)},${r} 0 0 1 ${f1(x - 1)},${f1(r * .2)}`, fill: 'none', stroke: K.hilo, 'stroke-width': 3 }, g); mk('path', { d: `M${f1(x + rx - 4)},-6 l14,-16 M${f1(x + rx - 4)},-6 l16,10`, stroke: K.hilo, 'stroke-width': 4, 'stroke-linecap': 'round' }, g); return g; });
  return (lt, D, t) => {
    appear(root, lt, false);
    const u = eInOut(p(lt, D * .05, D * .45));
    // la lámina se enrolla desde delante (abajo) hacia atrás: la lámina encoge y el rollo crece y sube
    sheet.setAttribute('transform', `translate(0,880) scale(1,${f1(Math.max(.001, 1 - u) * 1000) / 1000}) translate(0,-880)`); vis(sheetW, u < .98 ? 1 : 0);
    const yb = lerp(1250, 1010, u), sc = lerp(.35, 1, Math.sqrt(u));
    roll.setAttribute('transform', `translate(${f1(lerp(170, 210, u))},${f1(yb + 30)}) scale(${f1(lerp(1.2, 1, u) * 100) / 100},${f1(sc * 1000) / 1000})`); vis(rollW, p(lt, D * .05, .2));
    ties.forEach((g, i) => vis(g, p(lt, D * (.58 + i * .06), .15)));
  };
};

// ---- dorar en la cazuela: de crudo a tostado, aceite que chisporrotea ----
function rolloCaz(parent, x, y, L, r, k, o = {}) {
  const g = G(parent, { transform: `translate(${x},${y})` });
  const raw = G(g); cilindro(raw, L, r, k, { raw: true, ties: o.ties, seed: 31, egg: 22 });
  const ck = G(g); cilindro(ck, L, r, k, { ties: o.ties, seed: 31, egg: 22, drip: false });
  return { g, set: c => { vis(ck, c); } };
}
ILL.dorar = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const fire = fuego(root, 540, 1395, 520);
  const C = cazuela(root, 540, 1010, 390, 140, 190);
  mk('ellipse', { cx: 540, cy: 1020, rx: 340, ry: 110, fill: '#5a4320', opacity: .55 }, C.food);
  const R0 = rolloCaz(C.food, 240, 1000, 470, 92, .36, { ties: [.12, .32, .52, .72, .9] });
  const sp = [...Array(12)].map(() => ({ e: mk('circle', { r: 5, fill: '#FFE08A' }, C.food), x: 230 + rnd() * 600, y: 960 + rnd() * 110, ph: rnd() }));
  const tongs = G(root); tongs.innerHTML = `<path d="M0,0 L-190,-150" stroke="url(#gSteel)" stroke-width="14" stroke-linecap="round"/><path d="M14,18 L-176,-138" stroke="#9aa3ab" stroke-width="12" stroke-linecap="round"/>`;
  return (lt, D, t) => {
    appear(root, lt, false); fire(t);
    R0.set(eInOut(p(lt, D * .1, D * .7)));
    R0.g.setAttribute('transform', `translate(240,${f1(1000 + Math.sin(t * 3) * 2)})`);
    sp.forEach(q => { const k = (t * 1.6 + q.ph) % 1; q.e.setAttribute('cx', f1(q.x)); q.e.setAttribute('cy', f1(q.y - k * 40)); q.e.setAttribute('opacity', f1((1 - k) * .9)); q.e.setAttribute('r', f1(3 + (1 - k) * 4)); });
    tongs.setAttribute('transform', `translate(${f1(760 + Math.sin(t * 2) * 10)},${f1(985 + Math.cos(t * 2) * 6)})`);
  };
};

// ---- la base de la salsa: cebolla, zanahoria y ajo; vino y caldo; el rollo vuelve encima ----
function jarra(parent, label, liq) {
  const g = G(parent);
  mk('path', { d: 'M-70,-110 L70,-110 L60,100 C58,112 -58,112 -60,100Z', fill: 'url(#gGlass)', stroke: 'rgba(255,255,255,.7)', 'stroke-width': 4 }, g);
  mk('path', { d: 'M-64,-20 L64,-20 L60,100 C58,112 -58,112 -60,100Z', fill: liq, opacity: .9 }, g);
  mk('path', { d: 'M70,-100 C110,-90 110,10 64,20', fill: 'none', stroke: 'rgba(255,255,255,.7)', 'stroke-width': 8 }, g);
  const tx = mk('text', { x: 0, y: 60, 'text-anchor': 'middle', 'font-family': 'Inter', 'font-weight': 800, 'font-size': 40, fill: '#1d3a44' }, g); tx.textContent = label;
  return g;
}
ILL.base = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const fire = fuego(root, 540, 1395, 520);
  const C = cazuela(root, 540, 1050, 390, 140, 180);
  mk('ellipse', { cx: 540, cy: 1060, rx: 345, ry: 112, fill: '#4a3416', opacity: .9 }, C.food); mk('ellipse', { cx: 470, cy: 1030, rx: 150, ry: 22, fill: '#F7C866', opacity: .18 }, C.food);
  const liquid = mk('ellipse', { cx: 540, cy: 1060, rx: 345, ry: 112, fill: '#8E5A22', opacity: 0 }, C.food);
  const pieces = [];
  for (let i = 0; i < 26; i++) { const kind = i % 3, x = 260 + rnd() * 560, y = 990 + rnd() * 130; let e;
    if (kind === 0) e = mk('rect', { x: x - 11, y: y - 9, width: 22, height: 18, rx: 4, fill: '#F2E3BC' }, C.food);
    else if (kind === 1) e = mk('ellipse', { cx: x, cy: y, rx: 15, ry: 9, fill: K.zan, stroke: K.zanDk, 'stroke-width': 2 }, C.food);
    else e = mk('ellipse', { cx: x, cy: y, rx: 10, ry: 6, fill: '#FBF5E4' }, C.food);
    pieces.push({ e, at: .04 + (i / 26) * .26 }); }
  const roll = G(C.food); const rg = G(roll, { transform: 'translate(260,1010)' }); cilindro(rg, 450, 86, .36, { ties: [.12, .32, .52, .72, .9], seed: 31, egg: 22, drip: false });
  const vino = G(root); vino.appendChild(jarra(vino, '100 ml', '#F2E39A'));
  const caldo = G(root); caldo.appendChild(jarra(caldo, '250 ml', '#A8642A'));
  const stream = mk('path', { fill: 'none', 'stroke-width': 14, 'stroke-linecap': 'round' }, root);
  return (lt, D, t) => {
    appear(root, lt, false); fire(t);
    pieces.forEach(q => { const k = p(lt, q.at * D, .4); q.e.setAttribute('opacity', f1(clamp(k * 3))); q.e.style.transform = `translateY(${f1((1 - eOut(k)) * -120)}px)`; });
    const w = p(lt, D * .4, D * .2), c = p(lt, D * .64, D * .2);
    const show = (g, a, b2, col) => { const on = lt > D * a && lt < D * b2; vis(g, on ? 1 : 0); return on; };
    const v1 = show(vino, .36, .62), v2 = show(caldo, .6, .86);
    const tilt = v1 ? eInOut(p(lt, D * .38, .4)) : v2 ? eInOut(p(lt, D * .62, .4)) : 0;
    const jg = v1 ? vino : caldo;
    jg.setAttribute('transform', `translate(760,850) rotate(${f1(-tilt * 70)})`);
    const pour = (v1 && lt > D * .42 && lt < D * .6) || (v2 && lt > D * .66 && lt < D * .84);
    stream.setAttribute('stroke', v1 ? '#F2E39A' : '#A8642A'); vis(stream, pour ? .95 : 0);
    stream.setAttribute('d', `M680,820 C670,870 ${f1(640 + Math.sin(t * 8) * 4)},950 640,1040`);
    liquid.setAttribute('opacity', f1(.25 * w + .5 * c));
    const rk = p(lt, D * .87, .5); vis(roll, rk > 0 ? 1 : 0); roll.style.transform = `translateY(${f1((1 - eOut(rk)) * -140)}px)`;
  };
};

// ---- al horno: 180 °C, tapado, 1 h ----
function cazTapada(parent, cx, cy) {
  const g = G(parent);
  mk('ellipse', { cx, cy: cy + 120, rx: 230, ry: 40, fill: 'rgba(0,0,0,.45)' }, g);
  [-1, 1].forEach(sd => mk('rect', { x: cx + sd * 240 - 26, y: cy + 10, width: 52, height: 26, rx: 13, fill: '#25292e' }, g));
  mk('path', { d: `M${cx - 220},${cy} L${cx - 212},${cy + 110} A212,50 0 0 0 ${cx + 212},${cy + 110} L${cx + 220},${cy}Z`, fill: 'url(#gCazuela)' }, g);
  mk('ellipse', { cx, cy, rx: 226, ry: 54, fill: '#4a5058' }, g);
  mk('path', { d: `M${cx - 220},${cy} C${cx - 200},${cy - 90} ${cx + 200},${cy - 90} ${cx + 220},${cy}`, fill: '#3a3f45' }, g);
  mk('path', { d: `M${cx - 150},${cy - 40} C${cx - 90},${cy - 70} ${cx - 20},${cy - 72} ${cx + 40},${cy - 66}`, fill: 'none', stroke: '#8c939b', 'stroke-width': 8, 'stroke-linecap': 'round', opacity: .6 }, g);
  mk('rect', { x: cx - 40, y: cy - 92, width: 80, height: 28, rx: 14, fill: '#1f2328' }, g);
  return g;
}
ILL.horno = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const H = horno(root, 120, 770, 640, 560);
  cazTapada(H.inner, 440, 1130);
  const st = vapor(H.inner, [300, 580], 1060, 120, 9);
  const tx = mk('text', { x: 440, y: 829, 'text-anchor': 'middle', 'font-family': 'Inter', 'font-weight': 800, 'font-size': 42, fill: '#FFB15C' }, root); tx.textContent = '180 °C';
  const clk = reloj(root, 900, 960, 72, '1 h');
  return (lt, D, t) => {
    appear(root, lt, false);
    H.glow.setAttribute('opacity', f1(.35 + .12 * Math.sin(t * 3)));
    st(t, .6); clk.set(eInOut(p(lt, D * .15, D * .7)));
  };
};

// ---- termómetro hasta el centro del relleno: 74 °C ----
ILL.termo = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  tabla(root, 520, 1180, 860, 330);
  const rg = G(root, { transform: 'translate(150,1110) rotate(-4)' }); cilindro(rg, 330, 160, .55, { ties: [.14, .45, .76], seed: 41, drip: false });
  // la cara del rollo queda en x≈480+, y≈1085: la sonda entra hasta el huevo
  const probe = G(root);
  probe.innerHTML = `<path d="M0,0 L250,-150" stroke="url(#gSteel)" stroke-width="9" stroke-linecap="round"/><rect x="230" y="-230" width="230" height="130" rx="26" fill="#2c3238" transform="rotate(-31 345 -165)"/>`;
  const disp = G(root);
  mk('rect', { x: 700, y: 780, width: 300, height: 150, rx: 30, fill: '#14181c', stroke: '#FFF4E6', 'stroke-width': 5 }, disp);
  const bar = mk('rect', { x: 724, y: 892, width: 0, height: 20, rx: 10, fill: '#3BA55C' }, disp);
  const tt = mk('text', { x: 850, y: 870, 'text-anchor': 'middle', 'font-family': 'Inter', 'font-weight': 800, 'font-size': 70, fill: '#FFF4E6' }, disp); tt.textContent = '74 °C';
  const ok = marca(root, 980, 790, true, .8);
  return (lt, D, t) => {
    appear(root, lt, false);
    const k = eOut(p(lt, D * .1, D * .25));
    probe.setAttribute('transform', `translate(${f1(lerp(720, 520, k))},${f1(lerp(980, 1100, k))})`);
    const h = p(lt, D * .35, D * .35);
    bar.setAttribute('width', f1(252 * h)); bar.setAttribute('fill', h < 1 ? '#F2B44B' : '#3BA55C');
    tt.setAttribute('opacity', f1(p(lt, D * .3, .3)));
    vis(ok, p(lt, D * .72, .2)); ok.setAttribute('transform', `translate(980,790) scale(${f1(.8 * eBack(p(lt, D * .72, .4)))})`);
  };
};

// ---- reposo: 10 min tapado con papel de aluminio, con el hilo puesto ----
ILL.reposo = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  tabla(root, 460, 1180, 760, 330);
  const rg = G(root, { transform: 'translate(150,1120) rotate(-3)' }); cilindro(rg, 400, 120, .45, { ties: [.12, .37, .62, .87], seed: 43, drip: false });
  const foil = G(root);
  foil.innerHTML = `<path d="M110,1250 L170,980 C260,900 600,880 690,960 L800,1240 Z" fill="#c9cfd5"/><path d="M170,980 C260,900 600,880 690,960 L640,1010 C540,960 300,960 220,1030Z" fill="#eef1f4"/>${[...Array(9)].map((_, i) => `<path d="M${200 + i * 62},${990 + (i % 2) * 20} l${20 - (i % 3) * 15},${200 + (i % 2) * 30}" stroke="#9aa3ab" stroke-width="3" opacity=".7"/>`).join('')}<path d="M260,1010 C360,970 520,970 600,1000" stroke="#fff" stroke-width="10" fill="none" opacity=".8" stroke-linecap="round"/>`;
  const st = vapor(root, [300, 600], 930, 120, 10);
  const clk = reloj(root, 925, 845, 62, '10 min');
  return (lt, D, t) => {
    appear(root, lt, false);
    const k = eOut(p(lt, D * .15, D * .25));
    foil.style.transform = `translateY(${f1((1 - k) * -260)}px)`; vis(foil, clamp(k * 2));
    st(t, .5 * k); clk.set(eInOut(p(lt, D * .3, D * .6)));
  };
};

// ---- COMPARTIR: el móvil con el plato y el envío ----
ILL.compartir = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  mk('rect', { x: 312, y: 772, width: 456, height: 640, rx: 60, fill: 'rgba(0,0,0,.4)' }, root);
  mk('rect', { x: 300, y: 760, width: 456, height: 640, rx: 60, fill: '#0b1418', stroke: '#FFF4E6', 'stroke-width': 8 }, root);
  mk('rect', { x: 328, y: 800, width: 400, height: 520, rx: 30, fill: '#1d3a44' }, root);
  const cid = 'mv' + (++uidR), cp = mk('clipPath', { id: cid }, root); mk('rect', { x: 328, y: 800, width: 400, height: 520, rx: 30 }, cp);
  const mini = G(root, { 'clip-path': `url(#${cid})` }), mi = G(mini, { transform: 'translate(528,1060) scale(.36) translate(-540,-1150)' });
  const P = platoB(mi, { steamH: 160 });
  mk('rect', { x: 340, y: 1336, width: 300, height: 46, rx: 23, fill: 'rgba(255,244,230,.14)' }, root);
  const send = G(root, { transform: 'translate(690,1359)' }); mk('circle', { r: 34, fill: '#F2B44B' }, send); mk('path', { d: 'M-16,-14 L20,0 L-16,14 L-10,0Z', fill: '#11262e' }, send);
  const plane = G(root); plane.innerHTML = `<path d="M0,0 L80,-30 L40,30 L30,8Z" fill="#FFF4E6"/><path d="M30,8 L80,-30" stroke="#c9cfd5" stroke-width="3"/>`;
  const trail = mk('path', { fill: 'none', stroke: 'rgba(255,244,230,.6)', 'stroke-width': 5, 'stroke-dasharray': '4 16', 'stroke-linecap': 'round' }, root);
  return (lt, D, t) => {
    appear(root, lt, false); P.set(lt, t, { sep: 1, pour: 0, glaze: 1, drops: 0 });
    const k = eInOut(p(lt, D * .35, D * .5));
    const x = lerp(700, 930, k), y = lerp(1340, 880, k);
    plane.setAttribute('transform', `translate(${f1(x)},${f1(y)}) rotate(${f1(-20 - k * 10)}) scale(${f1(.6 + k * .6)})`); vis(plane, p(lt, D * .3, .15));
    trail.setAttribute('d', `M700,1350 Q${f1(lerp(700, 900, k))},${f1(lerp(1350, 1250, k))} ${f1(x)},${f1(y + 20)}`); vis(trail, k > .02 ? 1 : 0);
    send.setAttribute('transform', `translate(690,1359) scale(${f1(1 + .15 * Math.sin(t * 6))})`);
  };
};

// ---- la salsa: verduras y jugo, triturados ----
ILL.salsa = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const C = cazuela(root, 540, 1060, 390, 140, 180);
  mk('ellipse', { cx: 540, cy: 1068, rx: 345, ry: 112, fill: 'url(#gSalsaP)' }, C.food);
  const chunks = G(C.food);
  for (let i = 0; i < 26; i++) { const x = 260 + rnd() * 560, y = 1000 + rnd() * 130, kind = i % 3; if (kind === 0) mk('rect', { x: x - 11, y: y - 9, width: 22, height: 18, rx: 4, fill: '#E3C98E' }, chunks); else if (kind === 1) mk('ellipse', { cx: x, cy: y, rx: 15, ry: 9, fill: K.zan }, chunks); else mk('ellipse', { cx: x, cy: y, rx: 10, ry: 6, fill: '#F3E8CC' }, chunks); }
  const gloss = G(C.food); mk('ellipse', { cx: 450, cy: 1035, rx: 160, ry: 26, fill: '#fff', opacity: .3 }, gloss); mk('ellipse', { cx: 680, cy: 1095, rx: 60, ry: 12, fill: '#fff', opacity: .2 }, gloss);
  const bl = G(root); bl.innerHTML = `<rect x="-36" y="-330" width="72" height="250" rx="30" fill="#e9edf0"/><rect x="-30" y="-300" width="60" height="40" rx="12" fill="#F2B44B"/><rect x="-16" y="-84" width="32" height="120" fill="url(#gSteel)"/><path d="M-50,36 L50,36 L36,70 L-36,70Z" fill="url(#gSteel)"/>`;
  const sw = [...Array(5)].map(() => mk('ellipse', { rx: 40, ry: 10, fill: 'none', stroke: '#C8803E', 'stroke-width': 4 }, C.food));
  return (lt, D, t) => {
    appear(root, lt, false);
    const k = eOut(p(lt, D * .08, D * .2)), m = p(lt, D * .25, D * .5);
    bl.setAttribute('transform', `translate(${f1(560 + Math.sin(t * 40) * 2.5 * (m > 0 && m < 1))},${f1(lerp(760, 990, k))})`);
    vis(chunks, 1 - m); vis(gloss, m);
    sw.forEach((e, i) => { const q = (t * 1.5 + i / 5) % 1; e.setAttribute('cx', 560); e.setAttribute('cy', 1075); e.setAttribute('rx', f1(40 + q * 220)); e.setAttribute('ry', f1(10 + q * 70)); e.setAttribute('opacity', f1(m > 0 && m < 1 ? (1 - q) * .7 : 0)); });
  };
};

// ---- el corte: fuera el hilo y rodajas de un dedo ----
ILL.corte = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  tabla(root, 540, 1180, 880, 330);
  const rg = G(root, { transform: 'translate(130,1110) rotate(-3)' }); cilindro(rg, 380, 150, .5, { seed: 47, drip: false });
  const tiesG = G(rg); [.12, .4, .68, .94].forEach(tx => { const x = tx * 380, rx = 75, r = 150; mk('path', { d: `M${f1(x)},${-r} A${rx},${r} 0 0 1 ${f1(x)},${r}`, fill: 'none', stroke: K.hiloDk, 'stroke-width': 6 }, tiesG); });
  const s1 = G(root), s1g = G(s1); cilindro(s1g, 34, 148, .78, { seed: 48, drip: false });
  const s2 = G(root), s2g = G(s2); cilindro(s2g, 34, 148, .84, { seed: 49, drip: false });
  const br = G(root); br.innerHTML = `<path d="M0,0 L0,-22 M0,-11 L46,-11 M46,0 L46,-22" stroke="#FFF4E6" stroke-width="6" stroke-linecap="round" fill="none"/>`;
  const kn = cuchillo(G(root));
  return (lt, D, t) => {
    appear(root, lt, false);
    vis(tiesG, 1 - p(lt, D * .05, D * .15));
    const a = eOut(p(lt, D * .3, D * .25)), b = eOut(p(lt, D * .58, D * .25));
    s1.setAttribute('transform', `translate(${f1(lerp(540, 600, a))},${f1(lerp(1088, 1110, a))}) rotate(${f1(lerp(-3, 6, a))})`); vis(s1, a > 0 ? 1 : 0);
    s2.setAttribute('transform', `translate(${f1(lerp(600, 720, b))},${f1(lerp(1110, 1130, b))}) rotate(${f1(lerp(6, 10, b))})`); vis(s2, b > 0 ? 1 : 0);
    const cy = lt < D * .55 ? p(lt, D * .2, D * .15) : p(lt, D * .5, D * .12);
    kn.setAttribute('transform', `translate(${f1(lt < D * .55 ? 555 : 590)},${f1(lerp(900, 1180, eInOut(cy)))}) rotate(84)`); vis(kn, lt < D * .75 ? 1 : 0);
    br.setAttribute('transform', `translate(${f1(lerp(600, 720, b) + 10)},905)`); vis(br, p(lt, D * .78, .2));
  };
};
