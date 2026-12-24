// Pastel de atún frío (n29, clásico) — ilustraciones, escenas y fondo propios.
// Se ejecuta dentro de engine.html (helpers: mk, div, p, lerp, eBack, eOut, eInOut, clamp, rnd, hexMix, md, chipHTML, ILL, SCENES…).
// Todo se dibuja en coordenadas de página (1080×1920). En los pasos, las ilustraciones quedan entre y≈700 (debajo de títulos
// y píldoras) e y≈1440 (encima de los subtítulos). Nada animado cruza un texto. Ningún dibujo sale de otra carpeta: pastel,
// capas, bandeja, lechuga, latas, molde y nevera son nuevos.

const f1 = n => (+n).toFixed(1);
const page = (box, defs = '') => {
  box.innerHTML = `<svg viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden"><defs>${defs}</defs></svg>`;
  return box.firstChild;
};
const G = (parent, attrs = {}) => mk('g', attrs, parent);
const appear = (g, lt) => {
  g.setAttribute('opacity', f1(clamp(p(lt, 0, .25))));
  g.setAttribute('transform', `translate(0,${f1((1 - eBack(p(lt, 0, .55))) * 70)})`);
};
const vis = (el, on) => el && el.setAttribute('opacity', on > 0 ? f1(Math.min(1, on)) : 0);
const tr = (g, x, y, r = 0, s = 1) => g.setAttribute('transform', `translate(${f1(x)},${f1(y)}) rotate(${f1(r)}) scale(${(Math.round(s * 1000) / 1000)})`);
const clipD = (svg, d) => { const id = 'cp' + (++uid), c = mk('clipPath', { id }, svg.querySelector('defs')); mk('path', { d }, c); return `url(#${id})`; };
const RNG = s => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
const svgOf = el => el.ownerSVGElement || el;

// ---- colores ----
const K = {
  bread: '#F7E7C1', breadDk: '#DCBC7E', breadLt: '#FFF6DE', fill: '#D06A3C', fillDk: '#9E4424', fillLt: '#E9A877',
  mayo: '#FFFAEE', mayoDk: '#D9CDB3', red: '#CF2B1F', redLt: '#F26B50', redDk: '#8E1A12', olive: '#231E1C', oliveG: '#869636',
  egg: '#FFFDF6', yolk: '#F7B52A', yolkLt: '#FFD86A', lettuce: '#78BE43', lettuceDk: '#3F7F25', plate: '#FBF8F2', plateEdge: '#D6D0C4',
  parsley: '#3E9437', parsleyDk: '#24631F', tom: '#E0402E', ink: '#FFF8EC', steel: '#CBD3DA', steelDk: '#8C98A3'
};
const DEFS = `
<linearGradient id="gMayo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFEF8"/><stop offset=".6" stop-color="#FBF5E8"/><stop offset="1" stop-color="#E4DAC5"/></linearGradient>
<linearGradient id="gMayoTop" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#FFFEFA"/><stop offset="1" stop-color="#F3ECDD"/></linearGradient>
<linearGradient id="gMayoSide" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#E9E1CF"/><stop offset=".7" stop-color="#F3EDE0"/><stop offset="1" stop-color="#FBF7EE"/></linearGradient>
<linearGradient id="gPlateSide" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9E4DA"/><stop offset="1" stop-color="#B9B2A5"/></linearGradient>
<radialGradient id="gPlate" cx=".45" cy=".35" r=".75"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#EDE8DE"/></radialGradient>
<radialGradient id="gTom" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#FF7A5E"/><stop offset=".7" stop-color="#E0402E"/><stop offset="1" stop-color="#A8241A"/></radialGradient>
<radialGradient id="gYolk" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#FFE08A"/><stop offset="1" stop-color="#F0A81C"/></radialGradient>
<linearGradient id="gWood" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#D6A06A"/><stop offset="1" stop-color="#9C6534"/></linearGradient>
<linearGradient id="gCutShade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".08"/><stop offset=".55" stop-color="#7a3a10" stop-opacity="0"/><stop offset="1" stop-color="#4a2208" stop-opacity=".13"/></linearGradient>
<linearGradient id="gCutSide" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4a2208" stop-opacity=".12"/><stop offset=".12" stop-color="#4a2208" stop-opacity="0"/><stop offset=".85" stop-color="#4a2208" stop-opacity="0"/><stop offset="1" stop-color="#4a2208" stop-opacity=".16"/></linearGradient>
<linearGradient id="gFrio" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F4FAFF"/><stop offset="1" stop-color="#A9CBE6"/></linearGradient>
<filter id="fBlur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9"/></filter>
<filter id="fSoft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.2"/></filter>`;

// ---- fondo: motas tenues que suben, dentro del cuadro y detrás de todo ----
(() => {
  const DECO = document.getElementById('deco');
  const vv = [...Array(8)].map(() => { const r = 30 + rnd() * 50; return { d: div('mota', null, `width:${r * 2}px;height:${r * 2}px`, DECO), x: 160 + rnd() * 760, r, v: 20 + rnd() * 16, ph: rnd() * 2000 }; });
  window.ON_RENDER = t => {
    for (const b of vv) {
      const k = ((t * b.v + b.ph) % 1200) / 1200, y = lerp(1560, 320, k);
      b.d.style.transform = `translate(${f1(b.x - b.r + Math.sin(t * .5 + b.ph) * 30)}px,${f1(y - b.r)}px)`;
      b.d.style.opacity = f1(Math.sin(Math.PI * k));
    }
  };
})();

// ================= geometría: caras de una caja en tres cuartos (proyección oblicua) =================
// Una cara: P (esquina de abajo a la izquierda), U (a lo ancho), V (hacia arriba). Un punto: P + a·U + b·V, con a, b en 0..1.
const at = (F, a, b) => [F.P[0] + a * F.U[0] + b * F.V[0], F.P[1] + a * F.U[1] + b * F.V[1]];
const P2 = q => `${f1(q[0])},${f1(q[1])}`;
const quad = (F, a0 = 0, a1 = 1, b0 = 0, b1 = 1) => `M${P2(at(F, a0, b0))} L${P2(at(F, a1, b0))} L${P2(at(F, a1, b1))} L${P2(at(F, a0, b1))}Z`;
const caras = ({ x, y, w, h, dx, dy }) => ({
  front: { P: [x, y], U: [w, 0], V: [0, -h] },
  top: { P: [x, y - h], U: [w, 0], V: [dx, dy] },
  side: dx >= 0 ? { P: [x + w, y], U: [dx, dy], V: [0, -h] } : { P: [x + dx, y + dy], U: [-dx, -dy], V: [0, -h] }
});

// capas del corte, de abajo arriba: pan de molde y relleno de atún con tomate (4 de pan, 3 de relleno) y mayonesa encima
const LAYS = [['pan', .128], ['rel', .15], ['pan', .128], ['rel', .15], ['pan', .128], ['rel', .15], ['pan', .124], ['mayo', .07]];

function blob(parent, cx, cy, r, R, fill, n = 6, attrs = {}, sq = .8) {
  let d = '';
  for (let i = 0; i < n; i++) { const a = i / n * 6.283 + R(), rr = r * (.6 + R() * .6); d += (i ? ' L' : 'M') + f1(cx + Math.cos(a) * rr * (1.6 - sq)) + ',' + f1(cy + Math.sin(a) * rr * sq); }
  return mk('path', { d: d + 'Z', fill, ...attrs }, parent);
}

// cara cortada: las siete capas con su textura (miga con poros, relleno con hebras de atún, tomate, aceituna y huevo)
function corte(parent, F, sd = 1, o = {}) {
  const g = G(parent), R = RNG(sd * 7919 + 13), N = 44, scale = o.scale || 1, LAY = o.lay || LAYS;
  const len = Math.hypot(F.U[0], F.U[1]), hgt = Math.hypot(F.V[0], F.V[1]);
  // límites ondulados entre capas
  const tot = LAY.reduce((s, l) => s + l[1], 0);
  let acc = 0; const lim = [Array(N + 1).fill(0)];
  LAY.forEach(([, f], k) => {
    acc += f / tot;
    const ph = R() * 6, last = k === LAY.length - 1, wv = o.flat ? 0 : 1;
    lim.push([...Array(N + 1)].map((_, i) => last ? 1 : acc + wv * (.014 * Math.sin(i / N * 7 + ph) + .007 * Math.sin(i / N * 23 + ph * 2) + (R() - .5) * .012)));
  });
  const line = (arr, rev) => { const idx = [...Array(N + 1).keys()]; if (rev) idx.reverse(); return idx.map(i => P2(at(F, i / N, arr[i]))).join(' L'); };
  const svg = svgOf(parent);
  mk('path', { d: quad(F), fill: K.bread }, g);
  LAY.forEach(([kind], k) => {
    const lo = lim[k], hi = lim[k + 1];
    const d = `M${line(lo)} L${line(hi, true)}Z`;
    const band = G(g);
    if (kind === 'pan') {
      mk('path', { d, fill: K.bread }, band);
      const cp = clipD(svg, d), tx = G(band, { 'clip-path': cp });
      // sombra suave abajo (pan prensado) y luz arriba
      mk('path', { d: `M${line(lo)} L${line(lo.map((v, i) => v + (hi[i] - v) * .35), true)}Z`, fill: K.breadDk, opacity: .35 }, tx);
      const np = Math.round(len * hgt * .145 / 260 * scale);
      for (let i = 0; i < np; i++) {
        const a = R(), i0 = Math.min(N, Math.round(a * N)), b = lerp(lo[i0], hi[i0], .12 + R() * .76), q = at(F, a, b);
        mk('ellipse', { cx: f1(q[0]), cy: f1(q[1]), rx: f1((1.6 + R() * 3.2) * scale), ry: f1((1.1 + R() * 1.8) * scale), fill: R() < .75 ? K.breadDk : K.breadLt, opacity: .75 }, tx);
      }
    } else if (kind === 'rel') {
      mk('path', { d, fill: K.fill }, band);
      const cp = clipD(svg, d), tx = G(band, { 'clip-path': cp });
      const nf = Math.round(len * hgt * .15 / 55 * scale);
      const cols = [K.fillLt, '#DD8A5A', '#B3532F', '#F2C19A', '#E9A877', '#F5CDAA', '#D9784A', '#EDB38A'];
      for (let i = 0; i < nf; i++) {
        const a = R(), i0 = Math.min(N, Math.round(a * N)), b = lerp(lo[i0], hi[i0], R()), q = at(F, a, b);
        blob(tx, q[0], q[1], (3.5 + R() * 6.5) * scale, R, cols[Math.floor(R() * cols.length)], 5, {}, .5);
      }
      // trocitos de aceituna, de huevo duro y de pimiento
      for (let i = 0; i < Math.round(len / 26); i++) {
        const a = .04 + R() * .92, i0 = Math.round(a * N), b = lerp(lo[i0], hi[i0], .25 + R() * .5), q = at(F, a, b), r = R();
        if (r < .15) { const e = mk('ellipse', { cx: f1(q[0]), cy: f1(q[1]), rx: f1(8 * scale), ry: f1(5.5 * scale), fill: K.olive }, tx); mk('ellipse', { cx: f1(q[0]), cy: f1(q[1]), rx: f1(3.2 * scale), ry: f1(2.2 * scale), fill: '#6B5545' }, tx); }
        else if (r < .42) { blob(tx, q[0], q[1], 7 * scale, R, K.oliveG, 6); }
        else if (r < .8) { blob(tx, q[0], q[1], 7 * scale, R, K.egg, 6); if (R() < .6) blob(tx, q[0] + 2, q[1] + 1, 3.6 * scale, R, K.yolk, 5); }
        else blob(tx, q[0], q[1], 6 * scale, R, K.red, 5);
      }
      // jugo: zonas más oscuras y húmedas
      for (let i = 0; i < Math.round(len / 30); i++) {
        const a = R(), i0 = Math.min(N, Math.round(a * N)), b = lerp(lo[i0], hi[i0], .2 + R() * .6), q = at(F, a, b);
        blob(tx, q[0], q[1], (5 + R() * 7) * scale, R, '#9C3A1E', 6, { opacity: .45 }, .55);
      }
      // hebras de atún (trazos finos y claros, en varias direcciones)
      for (let i = 0; i < Math.round(len / 20); i++) {
        const a = R(), i0 = Math.min(N, Math.round(a * N)), b = lerp(lo[i0], hi[i0], .1 + R() * .8), q = at(F, a, b), L = (8 + R() * 12) * scale, an = (R() - .5) * 1.2;
        mk('path', { d: `M${f1(q[0])},${f1(q[1])} q${f1(Math.cos(an) * L * .5)},${f1(Math.sin(an) * L * .5 - 3 * scale)} ${f1(Math.cos(an) * L)},${f1(Math.sin(an) * L)}`, stroke: R() < .5 ? '#F2BE95' : '#E9A877', 'stroke-width': f1((1.4 + R() * 1.4) * scale), fill: 'none', 'stroke-linecap': 'round', opacity: .8 }, tx);
      }
      // relleno cremoso: luz suave en la mitad de arriba de la capa
      mk('path', { d: `M${line(lo.map((v, i) => v + (hi[i] - v) * .55))} L${line(hi.map((v, i) => v - (hi[i] - lo[i]) * .08), true)}Z`, fill: '#FFDCC0', opacity: .2 }, tx);
      // brillo cremoso
      for (let i = 0; i < Math.round(len / 40); i++) {
        const a = R(), i0 = Math.min(N, Math.round(a * N)), b = lerp(lo[i0], hi[i0], .6 + R() * .3), q = at(F, a, b);
        mk('ellipse', { cx: f1(q[0]), cy: f1(q[1]), rx: f1((5 + R() * 6) * scale), ry: f1(2.2 * scale), fill: '#FFF1E6', opacity: .75 }, tx);
      }
      // hebras que asoman hacia el pan por arriba y por abajo
      for (let i = 0; i < Math.round(len / 45); i++) {
        const a = .05 + R() * .9, i0 = Math.round(a * N), up = R() < .5, q = at(F, a, up ? hi[i0] : lo[i0]), L = (6 + R() * 7) * scale;
        blob(band, q[0], q[1] + (up ? -L * .25 : L * .25), L * .55, R, R() < .5 ? K.fill : '#E19066', 5, {}, .5);
      }
    } else {
      mk('path', { d, fill: K.mayo }, band);
    }
  });
  // mayonesa untada sobre cada capa de pan (línea cremosa) y sombra fina bajo cada capa de relleno
  LAY.forEach(([kind], k) => {
    if (kind !== 'rel') return;
    mk('path', { d: 'M' + line(lim[k]), fill: 'none', stroke: K.mayo, 'stroke-width': f1(4.5 * scale), opacity: .95, 'stroke-linejoin': 'round' }, g);
    mk('path', { d: 'M' + line(lim[k + 1]), fill: 'none', stroke: 'rgba(120,50,20,.35)', 'stroke-width': f1(2.4 * scale) }, g);
  });
  if (o.noEdge) return g;
  // volumen: luz arriba, sombra abajo y en los cantos
  mk('path', { d: quad(F), fill: 'url(#gCutShade)' }, g);
  mk('path', { d: quad(F), fill: 'url(#gCutSide)' }, g);
  // capa fina de mayonesa en los bordes del corte (la cobertura)
  mk('path', { d: quad(F), fill: 'none', stroke: K.mayo, 'stroke-width': f1(7 * scale), 'stroke-linejoin': 'round' }, g);
  // el relleno asoma un poco por los dos lados del corte (jugoso, irregular)
  if (o.noJut) return g;
  const ux = F.U[0] / len, uy = F.U[1] / len;
  LAY.forEach(([kind], k) => {
    if (kind !== 'rel') return;
    [0, 1].forEach(side => {
      const i0 = side * N, dir = side ? 1 : -1;
      for (let j = 0; j < 3; j++) {
        const b = lerp(lim[k][i0], lim[k + 1][i0], .2 + j * .3 + (R() - .5) * .1), q = at(F, side, b), off = (1 + R() * 3) * scale;
        blob(g, q[0] + ux * off * dir, q[1] + uy * off * dir, (5 + R() * 4) * scale, R, j % 2 ? K.fill : '#DA7A4E', 6, {}, .6);
      }
    });
  });
  return g;
}

// cara cubierta de mayonesa: lisa y brillante, con las pasadas de la espátula
function cubierta(parent, F, sd = 1, o = {}) {
  const g = G(parent), R = RNG(sd * 104729 + 7), svg = svgOf(parent);
  mk('path', { d: quad(F), fill: o.fill || 'url(#gMayo)' }, g);
  const cp = clipD(svg, quad(F)), tx = G(g, { 'clip-path': cp });
  const L = Math.hypot(F.U[0], F.U[1]), sw = Math.max(10, Math.min(24, L / 18));
  // pasadas de espátula: cresta con luz arriba y sombra suave debajo
  for (let i = 0; i < (o.strokes ?? 6); i++) {
    const b = .12 + R() * .78, a0 = -.05 + R() * .45, a1 = a0 + .35 + R() * .45, bend = .08 + R() * .1;
    const q0 = at(F, a0, b), q1 = at(F, a1, b + (R() - .5) * .08), qm = at(F, (a0 + a1) / 2, b + bend);
    const d = `M${P2(q0)} Q${P2(qm)} ${P2(q1)}`;
    mk('path', { d, stroke: '#CDBF9F', 'stroke-width': f1(sw * 1.3), fill: 'none', opacity: .22, transform: `translate(2,${f1(sw * .75)})`, 'stroke-linecap': 'round', filter: 'url(#fSoft)' }, tx);
    mk('path', { d, stroke: '#FFFFFF', 'stroke-width': f1(sw), fill: 'none', opacity: .9, 'stroke-linecap': 'round', filter: 'url(#fSoft)' }, tx);
  }
  // sombra suave hacia la base (volumen) y brillo largo
  mk('path', { d: quad(F, 0, 1, 0, .22), fill: '#BBAE92', opacity: .18, filter: 'url(#fSoft)' }, tx);
  if (o.shine !== false) { const q0 = at(F, .06, .82), q1 = at(F, .5, .9); mk('path', { d: `M${P2(q0)} L${P2(q1)}`, stroke: '#fff', 'stroke-width': f1(sw * 1.2), 'stroke-linecap': 'round', opacity: .9, filter: 'url(#fSoft)' }, tx); }
  // gotas de mayonesa que caen desde el canto de arriba
  for (let i = 0; i < (o.drips ?? 2); i++) {
    const a = .15 + R() * .7, len = .07 + R() * .07, top = at(F, a, 1), bot = at(F, a, 1 - len), w = sw * .75;
    mk('ellipse', { cx: f1(bot[0] + 2), cy: f1(bot[1] + w * .7), rx: f1(w * .8), ry: f1(w * .35), fill: '#BFB194', opacity: .35, filter: 'url(#fSoft)' }, g);
    mk('path', { d: `M${f1(top[0] - w)},${f1(top[1])} L${f1(bot[0] - w * .6)},${f1(bot[1] - w * .4)} Q${f1(bot[0])},${f1(bot[1] + w * 1.2)} ${f1(bot[0] + w * .6)},${f1(bot[1] - w * .4)} L${f1(top[0] + w)},${f1(top[1])}Z`, fill: '#FFFEF8' }, g);
    mk('path', { d: `M${f1(bot[0] - w * .55)},${f1(bot[1] - w * .2)} Q${f1(bot[0])},${f1(bot[1] + w * 1.15)} ${f1(bot[0] + w * .55)},${f1(bot[1] - w * .2)}`, stroke: '#D4C7AA', 'stroke-width': 2.5, fill: 'none', opacity: .8 }, g);
    mk('ellipse', { cx: f1(bot[0] - w * .25), cy: f1(bot[1] - w * .1), rx: f1(w * .22), ry: f1(w * .35), fill: '#fff' }, g);
  }
  // exceso que se queda en la base, sobre la bandeja
  if (o.foot !== false) {
    const n = 5;
    for (let i = 0; i < n; i++) {
      const a = (i + .3 + R() * .4) / n, q = at(F, a, 0), w = L / n * (.35 + R() * .25);
      mk('ellipse', { cx: f1(q[0]), cy: f1(q[1] + 2), rx: f1(w), ry: f1(sw * .55), fill: '#F7F1E3', stroke: '#D9CDB3', 'stroke-width': 2 }, g);
      mk('ellipse', { cx: f1(q[0] - w * .3), cy: f1(q[1] - 1), rx: f1(w * .3), ry: f1(sw * .15), fill: '#fff' }, g);
    }
  }
  return g;
}

// rodaja de huevo duro, aceituna negra, aceituna verde rellena y tira de pimiento rojo (vistos sobre la cara de arriba)
function huevo(parent, x, y, r, k = .5) {
  const g = G(parent), th = r * .2;
  mk('ellipse', { cx: x + r * .08, cy: y + th + r * k * .35, rx: r * 1.06, ry: r * k * 1.02, fill: 'rgba(70,50,20,.3)', filter: 'url(#fSoft)' }, g);
  mk('path', { d: `M${f1(x - r)},${f1(y)} L${f1(x - r)},${f1(y + th)} A${f1(r)},${f1(r * k)} 0 0 0 ${f1(x + r)},${f1(y + th)} L${f1(x + r)},${f1(y)}Z`, fill: '#E6DDC6' }, g);
  mk('ellipse', { cx: x, cy: y, rx: r, ry: r * k, fill: K.egg, stroke: '#E1D8C2', 'stroke-width': 2 }, g);
  mk('ellipse', { cx: x + r * .04, cy: y + r * k * .06, rx: r * .52, ry: r * k * .54, fill: '#E3A019' }, g);
  mk('ellipse', { cx: x + r * .02, cy: y + r * k * .02, rx: r * .47, ry: r * k * .47, fill: 'url(#gYolk)' }, g);
  mk('ellipse', { cx: x - r * .16, cy: y - r * k * .2, rx: r * .16, ry: r * k * .14, fill: '#FFF2B8', opacity: .9 }, g);
  mk('path', { d: `M${f1(x - r * .7)},${f1(y - r * k * .55)} Q${f1(x)},${f1(y - r * k * 1.02)} ${f1(x + r * .6)},${f1(y - r * k * .65)}`, stroke: '#fff', 'stroke-width': f1(r * .08), fill: 'none', 'stroke-linecap': 'round' }, g);
  return g;
}
function aceituna(parent, x, y, r, k = .55, verde = false) {
  const g = G(parent);
  mk('ellipse', { cx: x + 1.5, cy: y + r * k * .5, rx: r, ry: r * k, fill: 'rgba(60,40,20,.3)' }, g);
  mk('ellipse', { cx: x, cy: y, rx: r, ry: r * k, fill: verde ? K.oliveG : K.olive }, g);
  mk('ellipse', { cx: x, cy: y, rx: r * .42, ry: r * k * .42, fill: verde ? K.red : '#5C4A3C' }, g);
  mk('ellipse', { cx: x - r * .45, cy: y - r * k * .45, rx: r * .28, ry: r * k * .2, fill: '#fff', opacity: verde ? .5 : .45 }, g);
  return g;
}
function tira(parent, pts, w) {
  const g = G(parent), d = 'M' + pts.map(P2).join(' L');
  mk('path', { d, stroke: K.redDk, 'stroke-width': w + 3, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', transform: 'translate(1.5,3)', opacity: .55 }, g);
  mk('path', { d, stroke: K.red, 'stroke-width': w, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
  mk('path', { d, stroke: K.redLt, 'stroke-width': w * .28, fill: 'none', 'stroke-linecap': 'round', transform: `translate(-${f1(w * .18)},-${f1(w * .18)})`, opacity: .9 }, g);
  return g;
}
// roseta de mayonesa con manga
function roseta(parent, x, y, r) {
  const g = G(parent);
  mk('ellipse', { cx: x + 2, cy: y + r * .55, rx: r, ry: r * .5, fill: 'rgba(120,90,40,.25)' }, g);
  mk('circle', { cx: x, cy: y, r, fill: K.mayo, stroke: K.mayoDk, 'stroke-width': 2 }, g);
  mk('path', { d: `M${f1(x - r * .7)},${f1(y)} Q${f1(x)},${f1(y - r * 1.1)} ${f1(x + r * .7)},${f1(y - r * .1)} Q${f1(x)},${f1(y + r * .5)} ${f1(x - r * .3)},${f1(y - r * .2)}`, stroke: K.mayoDk, 'stroke-width': 2, fill: 'none' }, g);
  mk('ellipse', { cx: x - r * .35, cy: y - r * .4, rx: r * .3, ry: r * .18, fill: '#fff' }, g);
  return g;
}
function hojita(parent, x, y, s = 1, rot = 0) {
  // perejil de hoja plana: tres lóbulos dentados
  const g = G(parent, { transform: `translate(${f1(x)},${f1(y)}) rotate(${f1(rot)}) scale(${s})` });
  mk('path', { d: 'M0,0 L0,-16', stroke: K.parsleyDk, 'stroke-width': 3, 'stroke-linecap': 'round' }, g);
  [[-14, -24, -30], [0, -32, 0], [14, -24, 30]].forEach(([lx, ly, r]) => {
    mk('path', { d: 'M0,-14 C-9,-16 -10,-26 -6,-30 L-3,-27 L0,-34 L3,-27 L6,-30 C10,-26 9,-16 0,-14Z', fill: K.parsley, stroke: K.parsleyDk, 'stroke-width': 1.5, transform: `translate(${lx * .5},${ly * .3 + 4}) rotate(${r})` }, g);
  });
  return g;
}

// decoración de la cara de arriba: rejilla de tiras de pimiento, rodajas de huevo, aceitunas, rosetas y perejil
function decoTop(parent, F, sd = 1, o = {}) {
  const g = G(parent), R = RNG(sd * 31 + 5), sc = o.scale || 1;
  const gg = G(g);
  const step = o.step || .5, sk = o.skew || .55, ma = o.ma ?? .06, mb = o.mb ?? .12;
  // cada tira es un segmento en la cara de arriba, recortado para que acabe DENTRO de la superficie
  const seg = (a0, a1) => {
    let u0 = mb, u1 = 1 - mb;
    const da = a1 - a0, lo = ma, hi = 1 - ma;
    if (Math.abs(da) > 1e-6) { let ua = (lo - a0) / da, ub = (hi - a0) / da; if (ua > ub) [ua, ub] = [ub, ua]; u0 = Math.max(u0, ua); u1 = Math.min(u1, ub); }
    else if (a0 < lo || a0 > hi) return;
    if (u1 - u0 < .18) return;
    const A = u => at(F, a0 + da * u, u);
    tira(gg, [A(u0), A((u0 + u1) / 2), A(u1)], 11 * sc);
  };
  // tiras enteras en aspa, de borde a borde pero siempre dentro de la superficie
  if (o.strips !== false) { const sk2 = Math.min(sk, .4), n = Math.max(1, Math.round((1 - 2 * ma - sk2) / step)); for (let i = 0; i <= n; i++) { const c = ma + (1 - 2 * ma - sk2) * (n ? i / n : .5); seg(c, c + sk2); seg(c + sk2, c); } }
  (o.eggs || [[.18, .5], [.5, .5], [.82, .5]]).forEach(([a, b]) => { const q = at(F, a, b); huevo(gg, q[0], q[1], 40 * sc, o.k || .48); });
  (o.olives || [[.34, .22], [.66, .22], [.34, .8], [.66, .8], [.05, .22], [.95, .8]]).forEach(([a, b], i) => { const q = at(F, a, b); aceituna(gg, q[0], q[1], 17 * sc, o.k ? o.k + .05 : .55, i % 2 === 1); });
  (o.leaves || [[.06, .62], [.94, .35], [.5, .9]]).forEach(([a, b], i) => { const q = at(F, a, b); hojita(gg, q[0], q[1], .8 * sc, -30 + i * 40); });
  if (o.rosetas !== false) {
    // borde de huevo duro rallado (yema y clara) a lo largo del canto de delante
    const n = Math.round(Math.hypot(F.U[0], F.U[1]) / 5);
    for (let i = 0; i < n; i++) { const a = R(), b = R() * .12, q = at(F, a, b); blob(g, q[0], q[1] + 3, (3 + R() * 3.5) * sc, R, R() < .6 ? K.yolk : (R() < .5 ? K.egg : K.yolkLt), 5); }
  }
  return g;
}

// el PASTEL (o una porción): caja con cara de delante, de arriba y lateral; las cortadas llevan capas, las demás mayonesa
function pastel(parent, o) {
  const g = G(parent), C = caras(o), sd = o.sd || 1;
  // sombra en la bandeja
  mk('path', { d: `M${f1(o.x - 10)},${f1(o.y + 4)} L${f1(o.x + o.w + 14)},${f1(o.y + 4)} L${f1(o.x + o.w + o.dx + 24)},${f1(o.y + o.dy)} L${f1(o.x + o.dx)},${f1(o.y + o.dy)}Z`, fill: 'rgba(40,30,20,.42)', filter: 'url(#fBlur)', transform: 'translate(10,12)' }, g);
  const faces = {};
  faces.front = o.frontCut ? corte(g, C.front, sd, { scale: o.scale }) : cubierta(g, C.front, sd);
  faces.side = o.sideCut ? corte(g, C.side, sd + 1, { scale: o.scale }) : cubierta(g, C.side, sd + 1, { fill: 'url(#gMayoSide)', shine: false, strokes: 2 });
  faces.top = G(g);
  mk('path', { d: quad(C.top), fill: 'url(#gMayoTop)' }, faces.top);
  { const q0 = at(C.top, .1, .75), q1 = at(C.top, .6, .9); mk('path', { d: `M${P2(q0)} L${P2(q1)}`, stroke: '#fff', 'stroke-width': 14, 'stroke-linecap': 'round', opacity: .55, filter: 'url(#fSoft)' }, faces.top); }
  // borde redondeado de la mayonesa entre caras (canto con volumen y brillo)
  const e0 = at(C.front, 0, 1), e1 = at(C.front, 1, 1), sc0 = o.scale || 1;
  mk('path', { d: `M${P2(e0)} L${P2(e1)}`, stroke: K.mayoDk, 'stroke-width': f1(16 * sc0), 'stroke-linecap': 'round', transform: 'translate(0,4)' }, g);
  mk('path', { d: `M${P2(e0)} L${P2(e1)}`, stroke: K.mayo, 'stroke-width': f1(15 * sc0), 'stroke-linecap': 'round' }, g);
  mk('path', { d: `M${f1(e0[0] + 14)},${f1(e0[1] - 3)} L${f1(e0[0] + (e1[0] - e0[0]) * .55)},${f1(e0[1] - 3)}`, stroke: '#fff', 'stroke-width': f1(4 * sc0), 'stroke-linecap': 'round', opacity: .95 }, g);
  const s0 = o.dx < 0 ? at(C.side, 0, 1) : at(C.side, 1, 1), s1 = o.dx < 0 ? at(C.side, 1, 1) : at(C.side, 0, 1);
  mk('path', { d: `M${P2(s0)} L${P2(s1)}`, stroke: K.mayo, 'stroke-width': f1(13 * sc0), 'stroke-linecap': 'round' }, g);
  // silueta con aristas redondeadas (la mayonesa no deja cantos vivos)
  {
    const fb = [o.x, o.y], fr = [o.x + o.w, o.y], tr_ = [o.x + o.w, o.y - o.h], tl = [o.x, o.y - o.h], D = [o.dx, o.dy];
    const add = (q) => [q[0] + D[0], q[1] + D[1]];
    const hull = o.dx < 0 ? [fb, fr, tr_, add(tr_), add(tl), add(fb)] : [fb, fr, add(fr), add(tr_), add(tl), tl];
    mk('path', { d: 'M' + hull.map(P2).join(' L') + 'Z', fill: 'none', stroke: o.frontCut || o.sideCut ? K.mayo : '#F7F1E3', 'stroke-width': f1((o.frontCut || o.sideCut ? 8 : 12) * sc0), 'stroke-linejoin': 'round', opacity: .95 }, g);
    const vEdge = o.dx < 0 ? [fb, tl] : [fr, tr_];
    if (!o.frontCut && !o.sideCut) mk('path', { d: `M${P2(vEdge[0])} L${P2(vEdge[1])}`, stroke: '#FFFDF6', 'stroke-width': f1(12 * sc0), 'stroke-linecap': 'round', opacity: .9, filter: 'url(#fSoft)' }, g);
  }
  if (o.deco !== false) decoTop(g, C.top, sd + 2, o.decoOpts || {});
  // pie de mayonesa sobre la bandeja, delante
  if (!o.frontCut) mk('path', { d: `M${f1(o.x - 4)},${f1(o.y - 6)} Q${f1(o.x + o.w * .5)},${f1(o.y + 10)} ${f1(o.x + o.w + 4)},${f1(o.y - 6)} L${f1(o.x + o.w)},${f1(o.y)} L${f1(o.x)},${f1(o.y)}Z`, fill: K.mayoDk, opacity: .6 }, g);
  g._C = C;
  return g;
}

// bandeja blanca ovalada, lechuga rizada y tomatitos
function bandeja(parent, cx, cy, RX, RY) {
  const g = G(parent);
  mk('ellipse', { cx, cy: cy + RY * .22, rx: RX * 1.02, ry: RY, fill: 'rgba(0,0,0,.4)', filter: 'url(#fBlur)' }, g);
  mk('ellipse', { cx, cy: cy + 18, rx: RX, ry: RY, fill: 'url(#gPlateSide)' }, g);
  mk('ellipse', { cx, cy, rx: RX, ry: RY, fill: K.plate, stroke: K.plateEdge, 'stroke-width': 3 }, g);
  mk('ellipse', { cx, cy: cy + RY * .04, rx: RX * .8, ry: RY * .74, fill: 'url(#gPlate)', stroke: '#E4DED3', 'stroke-width': 4 }, g);
  mk('path', { d: `M${cx - RX * .86},${cy - RY * .3} Q${cx - RX * .6},${cy - RY * .92} ${cx - RX * .05},${cy - RY * .97}`, stroke: '#fff', 'stroke-width': 10, fill: 'none', 'stroke-linecap': 'round', opacity: .9 }, g);
  return g;
}
function lechuga(parent, pts, s = 1, sd = 3) {
  // hojas rizadas asomando por debajo del pastel
  const g = G(parent), R = RNG(sd);
  pts.forEach(([x, y, rot]) => {
    const h = G(g, { transform: `translate(${x},${y}) rotate(${rot}) scale(${s})` });
    let d = 'M-70,0';
    for (let i = 0; i <= 12; i++) { const a = Math.PI + i / 12 * Math.PI, r = 62 + (i % 2 ? 12 : -2) + R() * 6; d += ` Q${f1(Math.cos(a - .12) * (r + 10))},${f1(Math.sin(a - .12) * (r + 10) * .55)} ${f1(Math.cos(a) * r)},${f1(Math.sin(a) * r * .55)}`; }
    mk('path', { d: d + ' Q0,24 -70,0Z', fill: K.lettuce, stroke: K.lettuceDk, 'stroke-width': 3 }, h);
    mk('path', { d: 'M-50,4 Q0,-10 50,2', stroke: '#C7E89A', 'stroke-width': 5, fill: 'none', opacity: .8 }, h);
    for (let i = -2; i <= 2; i++) mk('path', { d: `M${i * 6},0 Q${i * 14},-18 ${i * 22},-30`, stroke: '#B6DE84', 'stroke-width': 3, fill: 'none', opacity: .7 }, h);
  });
  return g;
}
function tomatito(parent, x, y, r = 26) {
  const g = G(parent);
  mk('ellipse', { cx: x + 4, cy: y + r * .7, rx: r * 1.1, ry: r * .4, fill: 'rgba(0,0,0,.25)' }, g);
  mk('circle', { cx: x, cy: y, r, fill: 'url(#gTom)' }, g);
  mk('ellipse', { cx: x - r * .3, cy: y - r * .35, rx: r * .28, ry: r * .18, fill: '#fff', opacity: .8 }, g);
  mk('path', { d: `M${x - 8},${y - r + 3} l8,6 l8,-6 M${x},${y - r + 9} l0,-8`, stroke: K.parsleyDk, 'stroke-width': 4, 'stroke-linecap': 'round', fill: 'none' }, g);
  return g;
}
function tomateMitad(parent, x, y, r = 24) {
  const g = G(parent);
  mk('ellipse', { cx: x + 3, cy: y + r * .5, rx: r * 1.05, ry: r * .45, fill: 'rgba(0,0,0,.25)' }, g);
  mk('ellipse', { cx: x, cy: y, rx: r, ry: r * .62, fill: K.tom, stroke: '#A8241A', 'stroke-width': 3 }, g);
  mk('ellipse', { cx: x, cy: y, rx: r * .78, ry: r * .46, fill: '#F26A4E' }, g);
  [[-.35, 0], [.35, 0], [0, -.25]].forEach(([a, b]) => mk('ellipse', { cx: x + a * r, cy: y + b * r, rx: r * .2, ry: r * .14, fill: '#FBD27A', opacity: .9 }, g));
  mk('ellipse', { cx: x - r * .3, cy: y - r * .25, rx: r * .2, ry: r * .08, fill: '#fff', opacity: .7 }, g);
  return g;
}
// pala de servir
function pala(parent, x, y, s = 1, rot = 0) {
  const g = G(parent, { transform: `translate(${x},${y}) rotate(${rot}) scale(${s})` });
  mk('path', { d: 'M0,0 L150,-10 L160,30 L10,40Z', fill: K.steel, stroke: K.steelDk, 'stroke-width': 3 }, g);
  mk('path', { d: 'M150,6 L330,-2', stroke: '#3B2A1E', 'stroke-width': 22, 'stroke-linecap': 'round' }, g);
  mk('path', { d: 'M20,6 L140,0', stroke: '#fff', 'stroke-width': 5, opacity: .7 }, g);
  return g;
}

// ---- COMPOSICIONES DEL PLATO ----
// A · bandeja en tres cuartos: el pastel a lo largo, cortado por la derecha, y la porción que se separa hacia la derecha
function platoA(parent, o = {}) {
  const g = G(parent), cx = o.cx ?? 540, cy = o.cy ?? 1220;
  bandeja(g, cx, cy, 470, 205);
  lechuga(g, [[cx - 330, cy - 20, -18], [cx + 280, cy - 70, 12], [cx - 120, cy + 60, 4], [cx + 140, cy + 70, -6]], 1.1, 5);
  tomateMitad(g, cx - 360, cy + 70, 26); tomatito(g, cx + 395, cy + 10, 26); tomateMitad(g, cx + 330, cy + 105, 24);
  const L = { x: cx - 380, y: cy + 58, w: 450, h: 250, dx: 205, dy: -118, sd: 11, sideCut: true, decoOpts: { eggs: [[.17, .5], [.5, .5], [.83, .5]], olives: [[.33, .2], [.67, .2], [.33, .8], [.67, .8], [.02, .2], [.98, .8]] } };
  const loaf = pastel(g, L);
  const slice = G(g);
  const S = { x: 0, y: 0, w: 78, h: 250, dx: 205, dy: -118, sd: 21, sideCut: true, decoOpts: { eggs: [[.5, .5]], olives: [[.5, .16], [.5, .85]], leaves: [], step: .9, skew: .2, rstep: .5 } };
  const sl = pastel(slice, S);
  const place = gap => tr(slice, L.x + L.w + gap, L.y + gap * .18, 0, 1);
  place(o.gap ?? 70);
  return { g, loaf, slice, place, L };
}

// B · el pastel con el corte de frente y la porción, más cerca, sobre la pala
function platoB(parent, o = {}) {
  const g = G(parent), cx = o.cx ?? 540, cy = o.cy ?? 1200;
  bandeja(g, cx, cy, 470, 215);
  lechuga(g, [[cx - 300, cy - 40, -14], [cx + 300, cy - 60, 14], [cx, cy + 90, 0]], 1.1, 9);
  tomatito(g, cx - 390, cy + 30, 26); tomateMitad(g, cx + 380, cy + 70, 24);
  const L = { x: cx - 240, y: cy + 10, w: 380, h: 240, dx: -150, dy: -95, sd: 31, frontCut: true, decoOpts: { eggs: [[.2, .45], [.55, .45], [.88, .45]], olives: [[.38, .18], [.72, .18], [.38, .8], [.72, .8]] } };
  pastel(g, L);
  lechuga(g, [[cx - 250, cy + 40, -6]], 1.0, 12);
  hojita(g, cx - 330, cy + 120, 1.5, -20); hojita(g, cx + 420, cy - 20, 1.4, 25);
  const sg = G(g);
  mk('rect', { x: cx - 60, y: cy - 95, width: 440, height: 250, rx: 30, fill: 'rgba(20,10,5,.35)', filter: 'url(#fBlur)' }, sg);
  mk('ellipse', { cx: cx + 170, cy: cy + 175, rx: 250, ry: 40, fill: 'rgba(30,20,10,.45)', filter: 'url(#fBlur)' }, sg);
  pala(sg, cx + 20, cy + 150, 1.15, 5);
  const S = { x: cx - 30, y: cy + 165, w: 400, h: 255, dx: -70, dy: -44, sd: 41, frontCut: true, decoOpts: { strips: false, eggs: [[.2, .5], [.55, .5], [.88, .5]], olives: [[.38, .5], [.72, .5]], leaves: [[.06, .5]], k: .3 } };
  pastel(sg, S);
  return { g, slice: sg };
}

// ================= piezas de los pasos =================
const marca = (parent, ok) => {
  const g = G(parent);
  mk('circle', { cx: 0, cy: 0, r: 52, fill: ok ? '#2E8B57' : '#C8372B', stroke: '#FFF8EC', 'stroke-width': 8 }, g);
  mk('path', { d: ok ? 'M-22,2 L-6,18 L24,-14' : 'M-18,-18 L18,18 M18,-18 L-18,18', stroke: '#fff', 'stroke-width': 13, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' }, g);
  return g;
};
const showMarca = (m, x, y, lt, at0) => { const k = eBack(p(lt, at0, .45)); vis(m, p(lt, at0, .15)); m.setAttribute('transform', `translate(${x},${y}) scale(${f1(Math.max(.01, k))})`); };
const svgText = (parent, x, y, txt, size, o = {}) => { const e = mk('text', { x, y, 'text-anchor': o.anchor || 'middle', 'font-family': 'Inter', 'font-weight': o.w || 800, 'font-size': size, fill: o.fill || K.ink, 'letter-spacing': o.ls ?? -1 }, parent); e.textContent = txt; return e; };
const marco = (svg, x, y, w, h) => {
  const cp = clipD(svg, `M${x + 48},${y} H${x + w - 48} Q${x + w},${y} ${x + w},${y + 48} V${y + h - 48} Q${x + w},${y + h} ${x + w - 48},${y + h} H${x + 48} Q${x},${y + h} ${x},${y + h - 48} V${y + 48} Q${x},${y} ${x + 48},${y}Z`);
  return cp;
};

// lata de atún abierta (vista de lado, en tres cuartos)
function lata(parent, s = 1) {
  const g = G(parent, {});
  const W = 120 * s, H = 62 * s, ry = 24 * s;
  mk('ellipse', { cx: 0, cy: H + 6, rx: W / 2 + 6, ry: ry * .7, fill: 'rgba(0,0,0,.3)' }, g);
  mk('path', { d: `M${-W / 2},0 V${H} A${W / 2},${ry} 0 0 0 ${W / 2},${H} V0Z`, fill: '#AEB8C2' }, g);
  mk('path', { d: `M${-W / 2},${H * .2} V${H * .85} A${W / 2},${ry} 0 0 0 ${W / 2},${H * .85} V${H * .2} A${W / 2},${ry} 0 0 1 ${-W / 2},${H * .2}Z`, fill: '#1F5FA8' }, g);
  mk('path', { d: `M${-W * .22},${H * .62} q${W * .12},${-H * .3} ${W * .3},0 l${W * .1},${-H * .12} v${H * .26} l${-W * .1},${-H * .12} q${-W * .18},${H * .3} ${-W * .3},0Z`, fill: '#FFF8EC' }, g);
  mk('ellipse', { cx: 0, cy: 0, rx: W / 2, ry, fill: '#D7DEE4', stroke: '#8C98A3', 'stroke-width': 3 }, g);
  mk('ellipse', { cx: 0, cy: 2, rx: W / 2 - 8 * s, ry: ry - 5 * s, fill: '#E7B987' }, g);
  const R = RNG(Math.round(s * 100) + 3);
  for (let i = 0; i < 9; i++) blob(g, (R() - .5) * W * .7, (R() - .5) * ry * 1.2, 7 * s, R, R() < .5 ? '#F2CDA2' : '#C98E5E', 5);
  mk('path', { d: `M${-W / 2 + 6},${H * .3} V${H * .8}`, stroke: '#fff', 'stroke-width': 5 * s, opacity: .5, 'stroke-linecap': 'round' }, g);
  return g;
}
// colador de malla con asa
function colador(parent, x, y, r = 170) {
  const g = G(parent);
  mk('path', { d: `M${x + r - 6},${y - 4} L${x + r + 150},${y - 30}`, stroke: '#8C98A3', 'stroke-width': 16, 'stroke-linecap': 'round' }, g);
  mk('path', { d: `M${x - r},${y} A${r},${r * .95} 0 0 0 ${x + r},${y}Z`, fill: '#9AA6B1', opacity: .55 }, g);
  for (let i = -6; i <= 6; i++) mk('path', { d: `M${x + i * r / 7},${y} L${x + i * r / 7 * .75},${y + Math.sqrt(Math.max(0, 1 - (i / 7) ** 2)) * r * .93}`, stroke: '#D0D7DD', 'stroke-width': 2, opacity: .8 }, g);
  for (let j = 1; j <= 4; j++) mk('path', { d: `M${x - r * Math.sqrt(1 - (j / 5) ** 2)},${y + j * r * .19} Q${x},${y + j * r * .19 + 18} ${x + r * Math.sqrt(1 - (j / 5) ** 2)},${y + j * r * .19}`, stroke: '#D0D7DD', 'stroke-width': 2, fill: 'none', opacity: .8 }, g);
  mk('ellipse', { cx: x, cy: y, rx: r, ry: r * .2, fill: 'none', stroke: '#C9D0D6', 'stroke-width': 9 }, g);
  return g;
}
// bol (en tres cuartos): devuelve el grupo y la elipse de la superficie
function bol(parent, x, y, r = 280, col = '#E9EEF2') {
  const g = G(parent);
  mk('ellipse', { cx: x, cy: y + r * .62, rx: r * .8, ry: r * .12, fill: 'rgba(0,0,0,.35)', filter: 'url(#fBlur)' }, g);
  mk('path', { d: `M${x - r},${y} Q${x - r * .95},${y + r * .66} ${x},${y + r * .66} Q${x + r * .95},${y + r * .66} ${x + r},${y}Z`, fill: col }, g);
  mk('path', { d: `M${x - r * .8},${y + r * .2} Q${x - r * .6},${y + r * .5} ${x - r * .2},${y + r * .58}`, stroke: '#fff', 'stroke-width': 12, fill: 'none', opacity: .7, 'stroke-linecap': 'round' }, g);
  mk('ellipse', { cx: x, cy: y, rx: r, ry: r * .26, fill: '#C9D3DB' }, g);
  return g;
}
// cuchillo (hoja hacia abajo)
function cuchillo(parent, s = 1) {
  const g = G(parent);
  mk('path', { d: 'M-14,-330 L14,-330 L14,-200 L-14,-200Z', fill: '#3B2A1E' }, g);
  mk('path', { d: 'M-12,-200 L12,-200 L14,0 Q0,30 -12,10Z', fill: '#DCE3E8', stroke: '#8C98A3', 'stroke-width': 3 }, g);
  mk('path', { d: 'M4,-190 L6,-10', stroke: '#fff', 'stroke-width': 3, opacity: .8 }, g);
  g.setAttribute('transform', `scale(${s})`);
  return g;
}
// corte limpio: la cara del pastel con las capas, un cuchillo que baja y la porción que se separa
function corteLimpio(parent, x, y, w, h, sd = 51) {
  const svg = svgOf(parent), g = G(parent), cutX = x + w * .62;
  mk('rect', { x: x - 10, y: y - 6, width: w + 40, height: 26, rx: 13, fill: 'rgba(0,0,0,.35)', filter: 'url(#fBlur)' }, g);
  const F = { P: [x, y], U: [w, 0], V: [0, -h] };
  const left = G(g, { 'clip-path': clipD(svg, `M${x - 20},${y - h - 40} H${cutX} V${y + 30} H${x - 20}Z`) });
  const rightW = G(g), right = G(rightW, { 'clip-path': clipD(svg, `M${cutX},${y - h - 40} H${x + w + 30} V${y + 30} H${cutX}Z`) });
  corte(left, F, sd, { scale: 1.6 }); corte(right, F, sd, { scale: 1.6 });
  decoTop(left, { P: [x, y - h], U: [w, 0], V: [0, -1] }, sd, { strips: false, eggs: [], olives: [], leaves: [], rosetas: true, scale: 1.4 });
  decoTop(right, { P: [x, y - h], U: [w, 0], V: [0, -1] }, sd, { strips: false, eggs: [], olives: [], leaves: [], rosetas: true, scale: 1.4 });
  const line = mk('path', { d: '', stroke: 'rgba(60,25,10,.55)', 'stroke-width': 4 }, g);
  const kn = G(g); cuchillo(kn, 1.25);
  return (k, sep) => {
    const yy = lerp(y - h - 90, y + 4, eInOut(k));
    kn.setAttribute('transform', `translate(${f1(cutX)},${f1(yy)})`);
    vis(kn, k < 1 ? 1 : 1 - sep * 3);
    line.setAttribute('d', `M${f1(cutX)},${f1(y - h)} L${f1(cutX)},${f1(Math.min(y, yy))}`);
    rightW.setAttribute('transform', `translate(${f1(sep * 46)},0)`);
  };
}
// molde de plum cake en corte (de frente), forrado de film
function molde(parent, x, y, w, h) {
  const g = G(parent);
  mk('ellipse', { cx: x + w / 2, cy: y + 14, rx: w * .55, ry: 22, fill: 'rgba(0,0,0,.35)', filter: 'url(#fBlur)' }, g);
  const back = mk('path', { d: `M${x - 26},${y - h} L${x},${y} L${x + w},${y} L${x + w + 26},${y - h}`, fill: 'none', stroke: '#9AA6B1', 'stroke-width': 14, 'stroke-linejoin': 'round' }, g);
  return g;
}
function moldeFrente(parent, x, y, w, h) {
  const g = G(parent);
  mk('path', { d: `M${x - 26},${y - h} L${x},${y} L${x + w},${y} L${x + w + 26},${y - h}`, fill: 'none', stroke: '#C9D0D6', 'stroke-width': 14, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, g);
  mk('path', { d: `M${x - 22},${y - h + 6} L${x + 3},${y - 4}`, stroke: '#fff', 'stroke-width': 4, opacity: .8 }, g);
  // film transparente que sobresale
  mk('path', { d: `M${x - 70},${y - h - 30} Q${x - 40},${y - h - 10} ${x - 18},${y - h + 4} L${x + 8},${y - 8} L${x + w - 8},${y - 8} L${x + w + 18},${y - h + 4} Q${x + w + 40},${y - h - 10} ${x + w + 70},${y - h - 30}`, fill: 'none', stroke: 'rgba(220,240,255,.75)', 'stroke-width': 5, 'stroke-linejoin': 'round' }, g);
  return g;
}
// nevera abierta por dentro (fondo de las escenas de frío)
function nevera(parent, x, y, w, h) {
  const g = G(parent);
  mk('rect', { x: x - 18, y: y - 18, width: w + 36, height: h + 36, rx: 40, fill: '#E9EEF3' }, g);
  mk('rect', { x, y, width: w, height: h, rx: 26, fill: '#CFE3F2' }, g);
  mk('rect', { x, y, width: w, height: h, rx: 26, fill: 'url(#gFrio)' }, g);
  [.36, .72].forEach(f => { mk('rect', { x: x + 10, y: y + h * f, width: w - 20, height: 10, rx: 5, fill: 'rgba(255,255,255,.85)' }, g); });
  mk('circle', { cx: x + w / 2, cy: y + 34, r: 16, fill: '#FFF7C8', opacity: .9 }, g);
  return g;
}
function copo(parent, x, y, r) {
  const g = G(parent, { transform: `translate(${x},${y})` });
  for (let i = 0; i < 3; i++) mk('path', { d: `M0,${-r} L0,${r} M${-r * .3},${-r * .75} L0,${-r * .5} L${r * .3},${-r * .75} M${-r * .3},${r * .75} L0,${r * .5} L${r * .3},${r * .75}`, stroke: '#EAF6FF', 'stroke-width': 5, 'stroke-linecap': 'round', fill: 'none', transform: `rotate(${i * 60})` }, g);
  return g;
}
function cartonLeche(parent, s = 1) {
  const g = G(parent, {});
  mk('path', { d: 'M-50,0 V-170 L-30,-210 H30 L50,-170 V0Z', fill: '#F4F6F8', stroke: '#B9C2CA', 'stroke-width': 3 }, g);
  mk('path', { d: 'M-30,-210 L-20,-232 H20 L30,-210Z', fill: '#E1E6EA', stroke: '#B9C2CA', 'stroke-width': 3 }, g);
  mk('rect', { x: -50, y: -120, width: 100, height: 70, fill: '#3C7DD9' }, g);
  mk('path', { d: 'M-50,-60 Q0,-80 50,-60', stroke: '#fff', 'stroke-width': 6, fill: 'none' }, g);
  g.setAttribute('transform', `scale(${s})`);
  return g;
}

// ================= escenas propias =================
SCENES.gancho = ({ s, add }) => {
  // cortes del gancho, sacados de la voz: en «frío», en «y sin horno» y en «Con capas…»
  if (s.words && s.words.length) {
    const nm = w => w.w.replace(/[^\wáéíóúñ]/gi, '').toLowerCase();
    const i0 = s.words.findIndex(w => nm(w) === 'frío'), i1 = s.words.findIndex(w => nm(w) === 'y'), i2 = s.words.findIndex(w => nm(w) === 'con');
    if (i0 > 0 && i1 > 0 && i2 > 0) s.illus.cuts = [s.words[i0].start - s.start + .18, s.words[i1].start - s.start - .05, s.words[i2].start - s.start - .05];
  }
  add(s.badge, 'rn', '', { instant: true });
  add(md(s.title), 'c title hk', 'top:300px;padding:0 30px', { instant: true });
  add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1560px', { instant: true });
};
SCENES.cierre = ({ s, add, anims }) => {
  add(md(s.title), 'c title', 'top:262px;padding:0 40px;font-size:108px', { at: .05, dy: 60 });
  const cw = add('', 'chips', 'left:50px;right:50px;top:545px', { at: 0, raw: true });
  const ch = div('chip cta', chipHTML(s.chip), null, cw); anims.push([ch, { at: .3, scale: .6, dy: 20 }]);
};
SCENES.vacia = () => {};

// ================= ILUSTRACIONES =================
// PLATO: gancho (la porción que se separa del pastel; corte al primer plano de las capas; corte al cuchillo que corta limpio)
// y cierre (el mismo plato)
ILL.plato = (box, o) => {
  const hook = o.mode === 'hook', svg = page(box, DEFS);
  const cuts = o.cuts || [.92, 1.96, 2.98];
  const root = G(svg), cy = hook ? 1190 : 1150;
  const M = platoB(root, { cy });
  let close = null, cutS = null, frame = null, mSi = null, crumbs = [], det = null;
  if (hook) {
    const cp = marco(svg, 60, 640, 960, 860);
    // segundo plano (0,92 s): el pastel en tres cuartos visto desde la derecha: mayonesa, decoración y el corte con sus capas
    det = G(svg, { 'clip-path': cp });
    mk('rect', { x: 60, y: 640, width: 960, height: 860, fill: '#142a4a' }, det);
    det._z = G(det);
    bandeja(det._z, 560, 1500, 720, 200);
    lechuga(det._z, [[240, 1440, -8], [900, 1400, 10]], 1.4, 21);
    pastel(det._z, { x: 70, y: 1440, w: 560, h: 380, dx: 250, dy: -160, sd: 131, sideCut: true, scale: 1.5,
      decoOpts: { eggs: [[.2, .5], [.52, .5], [.84, .5]], olives: [[.36, .2], [.68, .2], [.36, .8], [.68, .8], [.06, .8]], leaves: [[.95, .25]], scale: 1.5, step: .45, skew: .35, mb: .08, k: .5 } });
    // tercer plano (1,96 s): la porción de cerca en la pala, en tres cuartos, con una miga que cae
    close = G(svg, { 'clip-path': cp });
    mk('rect', { x: 60, y: 640, width: 960, height: 860, fill: '#142a4a' }, close);
    const cz = G(close);
    bandeja(cz, 540, 1520, 760, 200);
    mk('ellipse', { cx: 560, cy: 1410, rx: 380, ry: 50, fill: 'rgba(30,20,10,.45)', filter: 'url(#fBlur)' }, cz);
    cz._s = G(cz);
    pala(cz._s, 230, 1360, 2.1, 3);
    pastel(cz._s, { x: 270, y: 1380, w: 600, h: 440, dx: -170, dy: -105, sd: 61, frontCut: true, scale: 1.8,
      decoOpts: { strips: false, eggs: [[.2, .5], [.55, .5], [.88, .5]], olives: [[.38, .5], [.72, .5]], leaves: [[.06, .5]], k: .42, scale: 1.7 } });
    close._s = cz._s;
    const R = RNG(9);
    crumbs = [...Array(3)].map((_, i) => ({ e: blob(close, 0, 0, 14 + i * 3, R, i === 1 ? K.fill : K.bread, 6, { stroke: i === 1 ? K.fillDk : K.breadDk, 'stroke-width': 2 }), x: 380 + i * 170, ph: i * .33 }));
    mSi = marca(close, true);
    // cuarto plano: corte limpio con cuchillo
    cutS = G(svg, { 'clip-path': cp });
    mk('rect', { x: 60, y: 640, width: 960, height: 860, fill: '#142a4a' }, cutS);
    bandeja(cutS, 540, 1440, 640, 150);
    cutS._f = corteLimpio(cutS, 170, 1400, 740, 520, 71);
    frame = mk('path', { d: '', fill: 'none' }, svg);
    frame = mk('rect', { x: 60, y: 640, width: 960, height: 860, rx: 48, fill: 'none', stroke: 'rgba(255,248,236,.85)', 'stroke-width': 6 }, svg);
  }
  return (lt, D, t) => {
    // la porción sale despacio hacia delante sobre la pala (nunca plano quieto)
    const k = hook ? eOut(clamp(lt / Math.max(.6, cuts[0]))) : eOut(p(lt, .2, 1.6));
    M.slice.setAttribute('transform', `translate(${f1(lerp(-12, 34, k))},${f1(lerp(-7, 20, k))})`);
    if (hook) {
      const ph = lt < cuts[0] ? 0 : lt < cuts[1] ? 1 : lt < cuts[2] ? 2 : 3;
      vis(root, ph === 0 ? 1 : 0); vis(det, ph === 1 ? 1 : 0); vis(close, ph === 2 ? 1 : 0); vis(cutS, ph === 3 ? 1 : 0); vis(frame, ph ? 1 : 0);
      if (ph === 1) {
        const q = p(lt, cuts[0], cuts[1] - cuts[0]);
        det._z.setAttribute('transform', `translate(${f1(lerp(10, -30, q))},0)`);
      }
      if (ph === 2) {
        const q = p(lt, cuts[1], cuts[2] - cuts[1]), lift = eOut(q) * 30;
        close._s.setAttribute('transform', `translate(${f1(-lift * .3)},${f1(-lift)})`);
        crumbs.forEach(c => { const qq = clamp(q * 1.3 - c.ph * .5); c.e.setAttribute('transform', `translate(${f1(c.x + qq * 10)},${f1(1370 + qq * qq * 95)}) rotate(${f1(qq * 90)})`); vis(c.e, qq > 0 ? 1 : 0); });
        showMarca(mSi, 900, 740, lt, cuts[1] + .3);
      }
      if (ph === 3) {
        const q = p(lt, cuts[2] + .05, Math.min(1.1, D - cuts[2] - .5));
        cutS._f(q, p(lt, cuts[2] + 1.2, .6));
      }
    } else appear(root, lt);
  };
};

// 4 LATAS, una se escurre en el colador y el aceite gotea al bol
ILL.escurrir = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const xs = [210, 420, 660, 870], cans = xs.map((x, i) => { const g = G(root); lata(g, 1.15); g._x = x; return g; });
  const bowl = G(root); bol(bowl, 540, 1290, 250);
  const pool = mk('ellipse', { cx: 540, cy: 1292, rx: 0, ry: 0, fill: '#D9A42E', opacity: .9 }, bowl);
  const col = G(root); colador(col, 540, 1130, 165);
  const tuna = G(col); const R = RNG(17);
  const fl = [...Array(22)].map(() => blob(tuna, 540 + (R() - .5) * 230, 1150 + R() * 70, 12 + R() * 8, R, R() < .5 ? '#F0CBA0' : '#D59B6A', 6));
  const drops = [...Array(8)].map(() => mk('ellipse', { cx: 0, cy: 0, rx: 7, ry: 11, fill: '#E7B63C' }, root));
  const stream = mk('path', { d: '', stroke: '#E7B63C', 'stroke-width': 9, fill: 'none', 'stroke-linecap': 'round', opacity: .9 }, root);
  const ok = marca(root, true);
  return (lt, D, t) => {
    cans.forEach((g, i) => {
      const k = eBack(p(lt, .25 + i * .3, .45));
      if (i === 1 && lt > 2.0) {
        // la segunda lata se levanta y se vuelca sobre el colador
        const q = eInOut(p(lt, 2.0, .7));
        tr(g, lerp(g._x, 520, q), lerp(820, 940, q) + Math.sin(t * 6) * 2 * q, lerp(0, 118, q), 1);
        g.setAttribute('opacity', 1);
      } else { tr(g, g._x, 820 + (1 - k) * 60, 0, 1); g.setAttribute('opacity', f1(clamp(p(lt, .25 + i * .3, .2)))); }
    });
    const pouring = lt > 2.6;
    stream.setAttribute('d', pouring ? `M528,962 Q534,1020 540,1090` : '');
    fl.forEach((e, i) => vis(e, clamp((lt - 2.7 - i * .06) * 3)));
    drops.forEach((d, i) => { const q = ((t * 1.3 + i / drops.length) % 1); const on = lt > 2.9; d.setAttribute('cx', f1(500 + (i % 4) * 26)); d.setAttribute('cy', f1(1215 + q * 70)); vis(d, on ? Math.sin(Math.PI * q) : 0); });
    const pk = clamp((lt - 3) / 2.2);
    pool.setAttribute('rx', f1(150 * pk)); pool.setAttribute('ry', f1(32 * pk));
    showMarca(ok, 870, 1180, lt, D - 1.3);
  };
};

// MEZCLA: atún en el bol, chorro de tomate frito, dos huevos cocidos y aceitunas; la cuchara remueve
ILL.mezcla = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const bw = G(root); bol(bw, 540, 1110, 330, '#F3EFE6');
  const surf = mk('ellipse', { cx: 540, cy: 1116, rx: 300, ry: 74, fill: '#E3B489' }, bw);
  const cp = clipD(svg, 'M240,1116 A300,74 0 1 0 840,1116 A300,74 0 1 0 240,1116Z');
  const inside = G(bw, { 'clip-path': cp }); const R = RNG(23);
  const tunaB = [...Array(40)].map(() => blob(inside, 540 + (R() - .5) * 560, 1116 + (R() - .5) * 130, 14 + R() * 10, R, R() < .5 ? '#F0CBA0' : '#CF9363', 6));
  const red = [...Array(34)].map(() => blob(inside, 540 + (R() - .5) * 560, 1116 + (R() - .5) * 130, 16 + R() * 12, R, R() < .5 ? '#D0603A' : '#E07A4E', 6));
  const bits = [...Array(26)].map((_, i) => i % 3 === 2 ? aceituna(inside, 540 + (R() - .5) * 520, 1116 + (R() - .5) * 110, 12, .55, R() < .4) : blob(inside, 540 + (R() - .5) * 520, 1116 + (R() - .5) * 110, 11, R, i % 3 ? K.egg : K.yolk, 6));
  // tarro de tomate frito que vierte desde la derecha
  const jar = G(root);
  mk('rect', { x: -60, y: -90, width: 120, height: 180, rx: 22, fill: '#C9301F' }, jar);
  mk('rect', { x: -60, y: -40, width: 120, height: 70, fill: '#FFF2D6' }, jar);
  mk('circle', { cx: 0, cy: -5, r: 22, fill: '#E0402E' }, jar);
  mk('rect', { x: -52, y: -110, width: 104, height: 26, rx: 8, fill: '#8C98A3' }, jar);
  const stream = mk('path', { d: '', stroke: '#C8331F', 'stroke-width': 22, fill: 'none', 'stroke-linecap': 'round' }, root);
  // dos huevos cocidos que caen
  const eggs = [0, 1].map(i => { const g = G(root); mk('ellipse', { cx: 0, cy: 0, rx: 46, ry: 60, fill: K.egg, stroke: '#E2DACA', 'stroke-width': 3 }, g); mk('ellipse', { cx: -14, cy: -22, rx: 12, ry: 18, fill: '#fff' }, g); return g; });
  const olv = [...Array(4)].map((_, i) => { const g = G(root); aceituna(g, 0, 0, 22, .9, i % 2 === 1); return g; });
  const spoon = G(root);
  mk('path', { d: 'M0,0 L0,-300', stroke: '#B8814A', 'stroke-width': 22, 'stroke-linecap': 'round' }, spoon);
  mk('ellipse', { cx: 0, cy: 20, rx: 34, ry: 48, fill: '#C99257' }, spoon);
  return (lt, D, t) => {
    // tomate: de 0,4 a 1,9 s
    const jk = eOut(p(lt, .2, .5)), pour = lt > .6 && lt < 2.0;
    tr(jar, lerp(880, 800, jk), 820, pour ? -100 : lerp(0, -100, p(lt, .3, .4)) * (lt < 2 ? 1 : 1 - p(lt, 2, .4)), 1);
    vis(jar, lt < 2.6 ? clamp(p(lt, .15, .3)) : 1 - p(lt, 2.6, .3));
    stream.setAttribute('d', pour ? `M${730},${800} Q${690},${900} ${660 + Math.sin(t * 9) * 4},${1080}` : '');
    red.forEach((e, i) => vis(e, clamp((lt - .7 - i * .035) * 4)));
    // huevos y aceitunas caen y se quedan como trocitos
    eggs.forEach((g, i) => { const a = 2.2 + i * .45, q = p(lt, a, .45); tr(g, 430 + i * 200, lerp(700, 1100, eOut(q) ** 2), q * 30, 1); vis(g, lt > a ? (q < 1 ? 1 : 0) : 0); });
    olv.forEach((g, i) => { const a = 3.1 + i * .15, q = p(lt, a, .4); tr(g, 380 + i * 110, lerp(700, 1100, q * q), 0, 1); vis(g, lt > a ? (q < 1 ? 1 : 0) : 0); });
    bits.forEach((e, i) => vis(e, clamp((lt - (i % 3 === 2 ? 3.5 : 2.65 + (i % 2) * .45)) * 4)));
    // cuchara que remueve
    const sk = p(lt, 1.2, .4) * (1 - p(lt, D - .5, .4));
    const a = t * 2.4; tr(spoon, 540 + Math.cos(a) * 170, 1110 + Math.sin(a) * 32, Math.cos(a) * 10, 1); vis(spoon, sk);
  };
};

// MONTAJE: molde con film; caen 4 capas de pan y 3 de relleno, alternas
ILL.montaje = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const x = 270, y = 1360, w = 540, h = 520;
  molde(root, x, y, w, h);
  const heights = [], kinds = ['pan', 'rel', 'pan', 'rel', 'pan', 'rel', 'pan'];
  let yy = y - 10; const layers = kinds.map((k, i) => {
    const hh = k === 'pan' ? 64 : 60, g = G(root), g2 = G(g);
    const F = { P: [x + 6 + i * 1.5, yy], U: [w - 12 - i * 3, 0], V: [0, -hh] };
    corte(g2, F, 80 + i, { lay: [[k, 1]], noEdge: true, flat: true, scale: 1.3 });
    if (k === 'pan') mk('path', { d: `M${F.P[0]},${yy - hh} H${F.P[0] + F.U[0]}`, stroke: K.mayo, 'stroke-width': 6, opacity: .9 }, g2);
    g._y = yy; yy -= hh; return g;
  });
  const front = moldeFrente(root, x, y, w, h);
  return (lt, D, t) => {
    const t0 = .5, dt = (D - 1.4) / 7;
    layers.forEach((g, i) => { const q = p(lt, t0 + i * dt, .45); g.setAttribute('transform', `translate(0,${f1(-(1 - eOut(q)) * 380)})`); vis(g, clamp(q * 3)); });
  };
};

// REPOSO: molde tapado con film y peso encima, dentro de la nevera, con el reloj de 4 h; luego, el corte limpio
ILL.reposo = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const fr = G(root); nevera(fr, 150, 700, 780, 720);
  const st = G(fr);
  // molde visto de lado (tres cuartos) envuelto en film
  const tin = G(st);
  { const inn = G(tin, { 'clip-path': clipD(svg, 'M300,1080 L340,1250 L740,1250 L780,1080Z') });
    corte(inn, { P: [300, 1250], U: [480, 0], V: [0, -172] }, 141, { lay: LAYS.slice(0, 7), noEdge: true, scale: .9 }); }
  mk('path', { d: 'M300,1080 L340,1250 L740,1250 L780,1080Z', fill: 'rgba(190,205,215,.35)', stroke: '#8C98A3', 'stroke-width': 5 }, tin);
  mk('path', { d: 'M300,1080 Q540,1060 780,1080', stroke: 'rgba(235,248,255,.9)', 'stroke-width': 6, fill: 'none' }, tin);
  mk('path', { d: 'M310,1100 L350,1240', stroke: '#fff', 'stroke-width': 5, opacity: .6 }, tin);
  const w1 = G(st), w2 = G(st); cartonLeche(w1, 1); cartonLeche(w2, 1);
  const flakes = [...Array(7)].map((_, i) => copo(fr, 210 + i * 110, 760 + (i % 2) * 40, 14));
  // reloj
  const clk = G(fr, { transform: 'translate(800,840)' });
  mk('circle', { cx: 0, cy: 0, r: 86, fill: '#FFF8EC', stroke: '#C8372B', 'stroke-width': 10 }, clk);
  const arc = mk('path', { d: '', fill: 'rgba(200,55,43,.25)' }, clk);
  const hand = mk('path', { d: 'M0,0 L0,-62', stroke: '#1b1206', 'stroke-width': 8, 'stroke-linecap': 'round' }, clk);
  mk('circle', { cx: 0, cy: 0, r: 9, fill: '#1b1206' }, clk);
  svgText(clk, 0, 150, '4 h', 52, { fill: '#1b1206' });
  // corte limpio
  const cutG = G(root, { 'clip-path': clipD(svg, 'M120,700 H960 V1420 H120Z') }); mk('rect', { x: 120, y: 700, width: 840, height: 720, rx: 40, fill: '#1c3558' }, cutG);
  bandeja(cutG, 540, 1330, 420, 110);
  const cf = corteLimpio(cutG, 230, 1310, 600, 420, 91);
  const ok = marca(root, true);
  return (lt, D, t) => {
    const sw = D * .56, phase2 = lt > sw;
    vis(fr, phase2 ? 0 : 1); vis(cutG, phase2 ? 1 : 0);
    const dk = eOut(p(lt, .3, .5)), dk2 = eOut(p(lt, .55, .5));
    tr(w1, 450, lerp(930, 1078, dk), 0, .9); tr(w2, 630, lerp(930, 1078, dk2), 0, .9);
    vis(w1, clamp(p(lt, .3, .25))); vis(w2, clamp(p(lt, .55, .25)));
    tin.setAttribute('transform', `translate(0,${f1(3 * dk2)})`);
    const a = clamp(p(lt, .6, sw - 1)) * 2 * Math.PI * .999;
    hand.setAttribute('transform', `rotate(${f1(a * 180 / Math.PI)})`);
    arc.setAttribute('d', a > .01 ? `M0,0 L0,-70 A70,70 0 ${a > Math.PI ? 1 : 0} 1 ${f1(Math.sin(a) * 70)},${f1(-Math.cos(a) * 70)}Z` : '');
    flakes.forEach((f, i) => f.setAttribute('opacity', f1(.5 + .4 * Math.sin(t * 2 + i))));
    if (phase2) cf(p(lt, sw + .1, 1.0), p(lt, sw + 1.2, .5));
    showMarca(ok, 880, 760, lt, D - 1.0);
  };
};

// COBERTURA: el pastel desmoldado, la espátula lo cubre de mayonesa y luego llegan pimiento, huevo y aceitunas
ILL.cubrir = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  bandeja(root, 540, 1260, 460, 170);
  const L = { x: 250, y: 1290, w: 470, h: 250, dx: 150, dy: -95 };
  const C = caras(L);
  // pastel sin cubrir: se ven el pan y el relleno por los lados
  mk('path', { d: `M${L.x - 8},${L.y + 6} L${L.x + L.w + 160},${L.y + 6} L${L.x + L.w + L.dx + 24},${L.y + L.dy} L${L.x + L.dx},${L.y + L.dy}Z`, fill: 'rgba(40,30,20,.42)', filter: 'url(#fBlur)' }, root);
  corte(root, C.front, 101, { scale: 1.1, noJut: true }); corte(root, C.side, 102, { scale: 1.1, noJut: true });
  mk('path', { d: quad(C.top), fill: K.bread }, root);
  { const R = RNG(5); for (let i = 0; i < 90; i++) { const q = at(C.top, R(), R()); mk('ellipse', { cx: f1(q[0]), cy: f1(q[1]), rx: 3, ry: 2, fill: K.breadDk, opacity: .7 }, root); } }
  // mayonesa que avanza de izquierda a derecha
  const mayoG = G(root), cl = mk('rect', { x: 0, y: 600, width: 0, height: 900 }, mk('clipPath', { id: 'cpMayo' }, svg.querySelector('defs')));
  const mg = G(mayoG, { 'clip-path': 'url(#cpMayo)' });
  cubierta(mg, C.front, 103); cubierta(mg, C.side, 104, { fill: 'url(#gMayoSide)', shine: false, strokes: 2 });
  mk('path', { d: quad(C.top), fill: 'url(#gMayoTop)' }, mg);
  const e0 = at(C.front, 0, 1), e1 = at(C.front, 1, 1);
  mk('path', { d: `M${P2(e0)} L${P2(e1)}`, stroke: K.mayo, 'stroke-width': 15, 'stroke-linecap': 'round' }, mg);
  const spat = G(root);
  mk('path', { d: 'M-10,-40 L60,-40 L70,120 L-20,120Z', fill: '#DCE3E8', stroke: '#8C98A3', 'stroke-width': 3 }, spat);
  mk('path', { d: 'M25,-40 L35,-230', stroke: '#3B2A1E', 'stroke-width': 24, 'stroke-linecap': 'round' }, spat);
  const d1 = decoTop(root, C.top, 105, { eggs: [], olives: [], leaves: [], rosetas: false });
  const d2 = decoTop(root, C.top, 105, { strips: false, olives: [], leaves: [], rosetas: true });
  const d3 = decoTop(root, C.top, 105, { strips: false, eggs: [], rosetas: false });
  const ok = marca(root, true);
  return (lt, D, t) => {
    const k = eInOut(p(lt, .3, 2.0)), xx = lerp(220, 900, k);
    cl.setAttribute('width', f1(xx));
    tr(spat, xx - 20, 1110 + Math.sin(lt * 7) * 8, -8, 1); vis(spat, lt < 2.5 ? 1 : 1 - p(lt, 2.5, .3));
    [d1, d2, d3].forEach((d, i) => { const q = p(lt, 2.6 + i * .5, .35); vis(d, q); d.setAttribute('transform', `translate(0,${f1(-(1 - eBack(q)) * 40)})`); });
    showMarca(ok, 880, 820, lt, D - .9);
  };
};

// FRÍO: el pastel en la nevera, la puerta se cierra; copos de frío
ILL.frio = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const fr = G(root); nevera(fr, 190, 700, 700, 720);
  const sh = G(fr);
  pastel(sh, { x: 330, y: 1160, w: 330, h: 150, dx: 90, dy: -56, sd: 111, decoOpts: { eggs: [[.2, .5], [.5, .5], [.8, .5]], olives: [[.35, .2], [.65, .8]], leaves: [], scale: .6, step: .5 }, scale: .7 });
  const flakes = [...Array(9)].map((_, i) => copo(fr, 240 + (i % 5) * 140, 780 + Math.floor(i / 5) * 470, 16));
  const door = G(root);
  mk('rect', { x: 0, y: 682, width: 736, height: 756, rx: 40, fill: '#F2F5F8', stroke: '#C9D3DB', 'stroke-width': 4 }, door);
  mk('rect', { x: 40, y: 900, width: 18, height: 220, rx: 9, fill: '#AEB8C2' }, door);
  const ok = marca(root, true);
  return (lt, D, t) => {
    flakes.forEach((f, i) => { f.setAttribute('opacity', f1(.55 + .4 * Math.sin(t * 2 + i))); });
    // la puerta, abierta (de canto a la derecha), se cierra al final
    const q = eInOut(p(lt, D * .55, .8)), wv = lerp(.06, 1, q);
    door.setAttribute('transform', `translate(${f1(lerp(905, 172, q))},0) scale(${f1(wv)},1)`);
    showMarca(ok, 860, 760, lt, D - .9);
  };
};

// PLATO de prueba (control/plato_a.png y plato_b.png): solo el plato, sin texto
ILL.prueba = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const M = o.v === 'a' ? platoA(root) : platoB(root);
  return (lt, D, t) => {};
};
