// Alcachofas en flor con jamón — ilustraciones, escenas y fondo propios (dibujos nuestros, sin referencias externas).
// Se ejecuta dentro de engine.html (helpers: mk, div, pop, p, lerp, eBack, eOut, eInOut, clamp, rnd, hexMix, steamD, md, chipHTML, ILL, SCENES…).
// Todo en coordenadas de página (1080×1920). En los pasos, las ilustraciones van entre y≈720 (debajo de títulos y
// chips) e y≈1410 (encima de los subtítulos). Nada animado cruza un texto; lo que no se usa se oculta con opacidad 0
// dentro del cuadro.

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
const vis = (el, on) => el.setAttribute('opacity', on > 0 ? f1(Math.min(1, on)) : 0);
const zoomAt = (g, cx, cy, s, dx = 0, dy = 0) => g.setAttribute('transform', `translate(${f1(cx + dx)},${f1(cy + dy)}) scale(${(+s).toFixed(4)}) translate(${-cx},${-cy})`);

// ---- colores ----
const K = {
  cream: '#FFF6E4', gold: '#F4BE55', ham: '#B3313B', hamDark: '#7E1D27', fat: '#F6DCD2',
  plate: '#F4EFE6', plateRim: '#E2DACB', plateShade: '#BDB3A2', wood: '#B98551', woodDark: '#6d4522',
  steel: '#C9CFD5', steelDark: '#6f767d', iron: '#2a2a2c', oil: '#E2B44A', skin: '#F0C4A0', skinDark: '#C98E68',
  green: '#5FA83A', greenDark: '#3E7F24', lemon: '#F6D743', red: '#D63A22', ok: '#5FB43A'
};
// paletas de pétalo por anillo (de fuera a dentro): [cuerpo, punta]
const PAL = {
  cruda: [['#5E7F2E', '#5A2F55'], ['#7E9A3F', '#6B3F62'], ['#A8BA62', '#7E5A6E'], ['#CBD48A', '#9A8A70']],
  limpia: [['#B7C27A', '#9FAE5C'], ['#CBD08C', '#B7BE70'], ['#DCDC9E', '#C8C682'], ['#EAE4B0', '#D8D094']],
  frita: [['#A8641F', '#5E3210', '#D9C27A'], ['#B98A34', '#7A4316', '#DCD08A'], ['#C2B05A', '#9A6A24', '#E4E0A0'], ['#D2C878', '#A88A3A', '#EEEAB4']],
  oscura: [['#6E5A3A', '#4A3A26'], ['#7A6644', '#55432C'], ['#8A7650', '#5E4C34'], ['#977F58', '#6A563A']]
};
const mixPal = (a, b, k) => a.map((r, i) => [hexMix(r[0], b[i][0], k), hexMix(r[1], b[i][1], k)]);
const DEFS = `
<radialGradient id="gHeart" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#FBF3C4"/><stop offset=".6" stop-color="#E8DB8E"/><stop offset="1" stop-color="#BFAE5A"/></radialGradient>
<radialGradient id="gHeartF" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#FCEFB8"/><stop offset=".55" stop-color="#EDD27E"/><stop offset="1" stop-color="#C79A45"/></radialGradient>
<linearGradient id="gPlate" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFDF8"/><stop offset="1" stop-color="#E4DCCC"/></linearGradient>
<linearGradient id="gSteel" x1="0" x2="1"><stop offset="0" stop-color="#6f767d"/><stop offset=".3" stop-color="#c9cfd5"/><stop offset=".55" stop-color="#e9edf0"/><stop offset="1" stop-color="#7d848b"/></linearGradient>
<linearGradient id="gIron" x1="0" x2="1"><stop offset="0" stop-color="#1b1b1d"/><stop offset=".35" stop-color="#4a4a4f"/><stop offset=".6" stop-color="#2e2e31"/><stop offset="1" stop-color="#151516"/></linearGradient>
<linearGradient id="gOil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgba(246,205,96,.55)"/><stop offset="1" stop-color="rgba(196,140,36,.75)"/></linearGradient>
<linearGradient id="gGlass" x1="0" x2="1"><stop offset="0" stop-color="rgba(210,235,245,.30)"/><stop offset=".2" stop-color="rgba(255,255,255,.12)"/><stop offset=".8" stop-color="rgba(255,255,255,.08)"/><stop offset="1" stop-color="rgba(210,235,245,.30)"/></linearGradient>
<linearGradient id="gWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgba(150,205,220,.45)"/><stop offset="1" stop-color="rgba(70,130,160,.65)"/></linearGradient>
<linearGradient id="gWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9955E"/><stop offset="1" stop-color="#8C5E33"/></linearGradient>`;

// ---- fondo: motas doradas lentas, siempre dentro del cuadro y detrás de todo ----
(() => {
  const DECO = document.getElementById('deco');
  const mm = [...Array(10)].map(() => { const r = 60 + rnd() * 90; return { d: div('mota', null, `width:${r * 2}px;height:${r * 2}px`, DECO), x: 160 + rnd() * 760, r, v: 16 + rnd() * 16, ph: rnd() * 2000 }; });
  window.ON_RENDER = t => {
    for (const b of mm) {
      const k = ((t * b.v + b.ph) % 1300) / 1300, y = lerp(1600, 300, k);
      b.d.style.transform = `translate(${f1(b.x - b.r + Math.sin(t * .4 + b.ph) * 26)}px,${f1(y - b.r)}px)`;
      b.d.style.opacity = f1(Math.sin(Math.PI * k));
    }
  };
})();

// ---- escenas propias ----
SCENES.gancho = ({ s, add }) => {
  add(s.badge, 'rn', '', { instant: true });
  add(md(s.title), 'c title hk', 'top:292px;padding:0 30px', { instant: true });
  add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1540px', { instant: true });
};
SCENES.cierre = ({ s, add, anims }) => {
  add(md(s.title), 'c title', 'top:262px;padding:0 50px;font-size:108px', { at: .05, dy: 60 });
  const cw = add('', 'chips', 'left:50px;right:50px;top:516px', { at: 0, raw: true });
  const ch = div('chip cta', chipHTML(s.chip), null, cw); anims.push([ch, { at: .3, scale: .6, dy: 20 }]);
  add(md(s.sub), 'c sub', 'top:632px;padding:0 70px', { at: .5 });
};

// =====================================================================================================
// ALCACHOFA en 3/4 (vista desde arriba y delante, inclinación 0,5). Pétalos en 4 anillos; se ordenan por
// profundidad en cada fotograma. Parámetros de set(): open (0 capullo · 1 flor), pal (paleta por anillo),
// trim (0..1, corte de la punta), peel (0..1, caen las hojas duras de fuera), choke (pelillos), heart.
// =====================================================================================================
const svgDefs = el => { let n = el; while (n && n.tagName !== 'svg') n = n.parentNode; return n.querySelector('defs'); };
const RINGS = [
  { n: 11, rb: 58, w: 86, L: 124, thC: 72, thO: 16, zb: 0 },
  { n: 10, rb: 46, w: 76, L: 112, thC: 84, thO: 32, zb: 10 },
  { n: 9, rb: 33, w: 62, L: 94, thC: 94, thO: 48, zb: 20 },
  { n: 7, rb: 19, w: 46, L: 72, thC: 104, thO: 64, zb: 28 }
];
const TILT = .5;
function alcachofa(parent, x, y, s, opt = {}) {
  const g = G(parent, { transform: `translate(${f1(x)},${f1(y)}) scale(${(+s).toFixed(3)})` });
  const shadow = mk('ellipse', { cx: 0, cy: 24, rx: 170, ry: 66, fill: 'rgba(0,0,0,.30)' }, g);
  const stem = opt.stem ? G(g) : null;
  if (stem) stem.innerHTML = `<path d="M-26,10 L-22,150 Q0,162 22,150 L26,10Z" fill="#7E9A3F" stroke="#3E5A1E" stroke-width="5"/><path d="M-10,20 L-8,140" stroke="#A8BA62" stroke-width="7" stroke-linecap="round" opacity=".7"/>`;
  const body = G(g);
  const petals = [];
  RINGS.forEach((R, ri) => {
    for (let j = 0; j < R.n; j++) {
      const a = (j / R.n) * Math.PI * 2 + (ri % 2 ? Math.PI / R.n : 0) + (opt.rot || 0);
      const pg = mk('g', {}, body);
      const gid = 'pg' + (++uid), gr = mk('linearGradient', { id: gid, gradientUnits: 'userSpaceOnUse' }, svgDefs(parent));
      const s0 = mk('stop', { offset: 0 }, gr), s1 = mk('stop', { offset: .55 }, gr), s2 = mk('stop', { offset: 1 }, gr);
      const main = mk('path', { 'stroke-width': 3, 'stroke-linejoin': 'round', fill: `url(#${gid})` }, pg);
      const tip = mk('path', {}, pg);
      const rib = mk('path', { fill: 'none', stroke: '#fff', 'stroke-width': 3.5, 'stroke-linecap': 'round', opacity: .3 }, pg);
      const tex = mk('path', { fill: 'none', 'stroke-width': 2, opacity: .35 }, pg);
      petals.push({ ri, a, pg, main, tip, rib, tex, gr, s0, s1, s2, jit: (rnd() - .5) * .25, lj: 1 + (rnd() - .5) * .12 });
    }
  });
  // corazón (interior tierno) y su brillo
  const heartG = mk('g', {}, body);
  const heart = mk('ellipse', { cx: 0, rx: 46, ry: 26, fill: opt.pal === PAL.frita ? 'url(#gHeartF)' : 'url(#gHeart)', stroke: '#A8964A', 'stroke-width': 3 }, heartG);
  const hRings = [0, 1, 2].map(i => mk('path', { fill: 'none', stroke: '#B8A45A', 'stroke-width': 2.5, opacity: .75 }, heartG));
  const hShine = mk('ellipse', { rx: 16, ry: 6, fill: '#fff', opacity: .8 }, heartG);
  // cara del corte (al quitar la punta) y pelillos (barba)
  const cutG = mk('g', {}, body);
  const cut = mk('ellipse', { cx: 0, fill: '#E9E4AE', stroke: '#9FAE5C', 'stroke-width': 3 }, cutG);
  const cutRings = [0, 1, 2].map(() => mk('ellipse', { cx: 0, fill: 'none', stroke: '#B7C27A', 'stroke-width': 2.5 }, cutG));
  const hairs = G(cutG), hl = [...Array(30)].map((_, i) => { const a = rnd() * 6.283, r = 6 + rnd() * 20; return mk('path', { d: `M${f1(Math.cos(a) * r * .3)},${f1(Math.sin(a) * r * .15)} L${f1(Math.cos(a) * r)},${f1(Math.sin(a) * r * .5 - 6 - rnd() * 8)}`, stroke: i % 3 ? '#8E5C9A' : '#C9A7CF', 'stroke-width': 3, 'stroke-linecap': 'round' }, hairs); });

  const st = { open: opt.open ?? 1, pal: opt.pal || PAL.frita, trim: 0, peel: 0, choke: 0, heartK: opt.heart ?? 1, crunch: 0 };
  const P = (r, a, z) => [r * Math.cos(a), r * Math.sin(a) * TILT - z];
  function draw() {
    const { open, pal, trim, peel } = st;
    const Ztop = lerp(200, 82, trim);
    const order = [];
    petals.forEach(pt => {
      const R = RINGS[pt.ri];
      const th = (lerp(R.thC, R.thO, eInOut(clamp(open))) + pt.jit * 10) * Math.PI / 180;
      let L = R.L * pt.lj;
      if (trim > 0 && Math.sin(th) > .05) L = Math.min(L, (Ztop - R.zb) / Math.sin(th));
      const rT = R.rb + L * Math.cos(th), zT = R.zb + L * Math.sin(th);
      let [bx, by] = P(R.rb, pt.a, R.zb), [tx, ty] = P(rT, pt.a, zT);
      let drop = 0, fade = 1;
      if (pt.ri === 0 && peel > 0) { const k = clamp(peel * 1.3 - (pt.a % 1) * .3); drop = k; fade = 1 - clamp(k * 1.4 - .3); const ox = Math.cos(pt.a) * 90 * k, oy = 160 * k * k; bx += ox; tx += ox * 1.4; by += oy; ty += oy; }
      const w = R.w * (1 - .15 * pt.ri / 3);
      const tg = [-Math.sin(pt.a), Math.cos(pt.a) * TILT]; const tl = Math.hypot(tg[0], tg[1]) || 1;
      // anchura en pantalla: mezcla de la tangente (en perspectiva) y una mínima para que no desaparezca de canto
      const nx = (tg[0] / tl), ny = (tg[1] / tl), ww = w * (.55 + .45 * tl);
      const dx = tx - bx, dy = ty - by;
      const m1 = [bx + dx * .45 + nx * ww * .62, by + dy * .45 + ny * ww * .62], m2 = [bx + dx * .45 - nx * ww * .62, by + dy * .45 - ny * ww * .62];
      const b1 = [bx + nx * ww * .3, by + ny * ww * .3], b2 = [bx - nx * ww * .3, by - ny * ww * .3];
      const flat = trim > 0 && L < R.L * pt.lj - 1;  // pétalo cortado: punta recta
      const tipA = flat ? [tx + nx * ww * .28, ty + ny * ww * .28] : [tx, ty], tipB = flat ? [tx - nx * ww * .28, ty - ny * ww * .28] : [tx, ty];
      pt.main.setAttribute('d', `M${f1(b1[0])},${f1(b1[1])} Q${f1(m1[0])},${f1(m1[1])} ${f1(tipA[0])},${f1(tipA[1])} L${f1(tipB[0])},${f1(tipB[1])} Q${f1(m2[0])},${f1(m2[1])} ${f1(b2[0])},${f1(b2[1])}Z`);
      const c = pal[pt.ri];
      // cara interior (mira al espectador) un poco más clara que la exterior
      const facing = Math.sin(pt.a) * Math.cos(th) < 0 ? .12 : -.06;
      const body = facing > 0 ? hexMix(c[0], '#FFF6D8', facing) : hexMix(c[0], '#000000', -facing);
      pt.gr.setAttribute('x1', f1(bx)); pt.gr.setAttribute('y1', f1(by)); pt.gr.setAttribute('x2', f1(tx)); pt.gr.setAttribute('y2', f1(ty));
      pt.s0.setAttribute('stop-color', hexMix(body, c[2] || '#F2E3A0', .55)); pt.s1.setAttribute('stop-color', body); pt.s2.setAttribute('stop-color', hexMix(body, c[1], .6));
      pt.main.setAttribute('stroke', hexMix(c[1], '#000000', .35));
      // punta tostada (o morada en crudo)
      const s0 = flat ? .7 : .58;
      const q = [bx + dx * s0, by + dy * s0];
      const mq1 = [bx + dx * .78 + nx * ww * .32, by + dy * .78 + ny * ww * .32], mq2 = [bx + dx * .78 - nx * ww * .32, by + dy * .78 - ny * ww * .32];
      pt.tip.setAttribute('d', `M${f1(q[0] + nx * ww * .42)},${f1(q[1] + ny * ww * .42)} Q${f1(mq1[0])},${f1(mq1[1])} ${f1(tipA[0])},${f1(tipA[1])} L${f1(tipB[0])},${f1(tipB[1])} Q${f1(mq2[0])},${f1(mq2[1])} ${f1(q[0] - nx * ww * .42)},${f1(q[1] - ny * ww * .42)}Z`);
      pt.tip.setAttribute('fill', c[1]); pt.tip.setAttribute('opacity', flat ? .35 : .7);
      pt.rib.setAttribute('d', `M${f1(bx + dx * .12)},${f1(by + dy * .12)} L${f1(bx + dx * .62)},${f1(by + dy * .62)}`);
      pt.tex.setAttribute('d', `M${f1(bx + dx * .25 + nx * ww * .22)},${f1(by + dy * .25 + ny * ww * .22)} L${f1(bx + dx * .7 + nx * ww * .1)},${f1(by + dy * .7 + ny * ww * .1)} M${f1(bx + dx * .25 - nx * ww * .22)},${f1(by + dy * .25 - ny * ww * .22)} L${f1(bx + dx * .7 - nx * ww * .1)},${f1(by + dy * .7 - ny * ww * .1)}`);
      pt.tex.setAttribute('stroke', hexMix(c[1], '#000', .2));
      pt.pg.setAttribute('opacity', f1(fade));
      // profundidad: hacia delante = más tarde; al caer, delante de todo
      const depth = (R.rb + (rT - R.rb) * .5) * Math.sin(pt.a) + drop * 400 + (Math.sin(pt.a) > 0 ? 0 : -pt.ri * 2) + (Math.sin(pt.a) > 0 ? -pt.ri * 0 : 0);
      order.push([depth, pt.pg]);
    });
    // corazón: visible al abrirse (o al quitar la punta y la barba)
    const hz = RINGS[3].zb + 22;
    heart.setAttribute('cy', f1(-hz));
    hRings.forEach((r, i) => { const w = 38 - i * 11, yy = -hz + 4 - i * 6; r.setAttribute('d', `M${-w},${f1(yy)} Q0,${f1(yy + 16 - i * 3)} ${w},${f1(yy)}`); });
    hShine.setAttribute('cx', -14); hShine.setAttribute('cy', f1(-hz - 10));
    const hk = st.heartK * clamp((open - .25) * 2);
    vis(heartG, hk);
    order.push([46, heartG]);
    // corte
    const cutR = 64 * (1 - .25 * trim) + 6;
    cut.setAttribute('cy', f1(-Ztop)); cut.setAttribute('rx', f1(cutR)); cut.setAttribute('ry', f1(cutR * TILT));
    cutRings.forEach((r, i) => { r.setAttribute('cy', f1(-Ztop)); r.setAttribute('rx', f1(cutR * (.78 - i * .2))); r.setAttribute('ry', f1(cutR * TILT * (.78 - i * .2))); });
    hairs.setAttribute('transform', `translate(0,${f1(-Ztop)})`);
    vis(cutG, trim > .02 && open < .2 ? clamp(trim * 4) : 0); vis(hairs, st.choke);
    order.push([trim > .02 ? 1e4 : -2, cutG]);
    order.sort((a, b) => a[0] - b[0]).forEach(([, e]) => body.appendChild(e));
    shadow.setAttribute('rx', f1(lerp(110, 200, open))); shadow.setAttribute('ry', f1(lerp(44, 80, open)));
  }
  const A = { g, x, y, s, set: o => { Object.assign(st, o); draw(); }, st };
  draw();
  return A;
}

// ---- jamón: tira ondulada con veta de grasa y brillo ----
// loncha doblada en ondas: (x,y) centro, w ancho, h alto, rot grados, folds pliegues
function jamon(parent, x, y, w, h, rot = 0, folds = 3) {
  const g = G(parent, { transform: `translate(${f1(x)},${f1(y)}) rotate(${f1(rot)})` });
  const top = [], bot = [], N = 24;
  for (let i = 0; i <= N; i++) {
    const u = i / N, xx = -w / 2 + u * w, wav = Math.sin(u * Math.PI * folds) * h * .32;
    top.push([xx, -h / 2 + wav - Math.sin(u * Math.PI) * h * .12]); bot.push([xx + Math.sin(u * 9) * 3, h / 2 + wav * .8]);
  }
  const pts = a => a.map(([a1, b1]) => `${f1(a1)},${f1(b1)}`).join(' L');
  const d = `M${pts(top)} L${pts(bot.slice().reverse())}Z`;
  mk('path', { d, fill: 'rgba(0,0,0,.3)', transform: 'translate(6,12)' }, g);
  const gid = 'jm' + (++uid), gr = mk('linearGradient', { id: gid, x1: 0, y1: 0, x2: 0, y2: 1 }, svgDefs(parent));
  [[0, '#C63B45'], [.5, '#A5232F'], [1, '#741622']].forEach(([o, c]) => mk('stop', { offset: o, 'stop-color': c }, gr));
  mk('path', { d, fill: `url(#${gid})`, stroke: '#5E101A', 'stroke-width': 3, 'stroke-linejoin': 'round' }, g);
  // pliegues en sombra (para el volumen)
  for (let k = 1; k < folds * 2; k += 2) { const u = k / (folds * 2), xx = -w / 2 + u * w; mk('path', { d: `M${f1(xx)},${f1(-h * .4)} q6,${f1(h * .4)} 0,${f1(h * .85)}`, stroke: 'rgba(60,0,10,.35)', 'stroke-width': 8, fill: 'none', 'stroke-linecap': 'round' }, g); }
  // veta de grasa en el borde de arriba y vetas finas
  mk('path', { d: `M${pts(top.map(([a1, b1]) => [a1, b1 + h * .1]))}`, fill: 'none', stroke: '#F4E6DC', 'stroke-width': f1(h * .14), 'stroke-linecap': 'round' }, g);
  for (let k = 0; k < 4; k++) { const x0 = -w / 2 + w * (.12 + k * .22); mk('path', { d: `M${f1(x0)},${f1(-h * .05 + Math.sin(k) * 6)} q${f1(w * .05)},${f1(h * .12)} ${f1(w * .1)},${f1(h * .05)}`, stroke: '#E9C7C0', 'stroke-width': 3, fill: 'none', opacity: .75 }, g); }
  // brillo
  mk('path', { d: `M${pts(top.slice(3, 10).map(([a1, b1]) => [a1, b1 + h * .3]))}`, fill: 'none', stroke: '#fff', 'stroke-width': 4, 'stroke-linecap': 'round', opacity: .5 }, g);
  return g;
}
// loncha fina de jamón ibérico: lámina alargada con los bordes ondulados (pliegues), translúcida, rojo granate rosado,
// borde de grasa blanca muy fino, vetas finas y brillo
function loncha(parent, x, y, w, h, rot = 0) {
  const g = G(parent, { transform: `translate(${f1(x)},${f1(y)}) rotate(${f1(rot)})` });
  const N = 28, k = Math.PI * 2.6 / w, ph = rnd() * 3, A = h * .18, top = [], bot = [];
  for (let i = 0; i <= N; i++) {
    const u = i / N, xx = -w / 2 + u * w, env = Math.sin(Math.PI * u) ** .35;
    const wav = Math.sin(xx * k + ph) * A;
    top.push([xx, wav - h / 2 * env + Math.sin(i * 1.9) * 2]); bot.push([xx + Math.sin(i * 2.3) * 2, wav * 1.15 + h / 2 * env]);
  }
  const P = a => a.map(([a1, b1]) => `${f1(a1)},${f1(b1)}`).join(' L');
  const d = `M${P(top)} L${P(bot.slice().reverse())}Z`;
  const defs = svgDefs(parent), cid = 'lc' + (++uid), cp = mk('clipPath', { id: cid }, defs); mk('path', { d }, cp);
  mk('path', { d, fill: 'rgba(40,0,8,.25)', transform: 'translate(6,10)' }, g);
  const gid = 'lg' + (++uid), gr = mk('linearGradient', { id: gid, x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
  [[0, '#E9909A'], [.35, '#CC4F66'], [1, '#9A2743']].forEach(([o, c]) => mk('stop', { offset: o, 'stop-color': c }, gr));
  mk('path', { d, fill: `url(#${gid})`, opacity: .84 }, g);
  const inn = G(g, { 'clip-path': `url(#${cid})` });
  // pliegues: bandas suaves de sombra y de luz que siguen la onda
  for (let i = 0; i < 6; i++) { const xx = (-w / 2) + ((i + .5) / 6) * w, sh = Math.cos(xx * k + ph); mk('rect', { x: f1(xx - w / 14), y: f1(-h), width: f1(w / 7), height: f1(h * 2), fill: sh > 0 ? 'rgba(255,225,230,.22)' : 'rgba(90,0,25,.22)' }, inn); }
  // vetas de grasa finas
  for (let i = 0; i < 7; i++) { const x0 = -w * .42 + rnd() * w * .75, y0 = Math.sin(x0 * k + ph) * A - h * .1 + rnd() * h * .4; mk('path', { d: `M${f1(x0)},${f1(y0)} q${f1(w * .05)},${f1(-h * .12)} ${f1(w * .11)},${f1(-h * .03)} t${f1(w * .1)},${f1(h * .05)}`, stroke: '#F8E3E2', 'stroke-width': f1(1.5 + rnd() * 2), fill: 'none', 'stroke-linecap': 'round', opacity: .85 }, inn); }
  // borde de grasa, fino, por el lado de arriba
  mk('path', { d: `M${P(top.map(([a1, b1]) => [a1, b1 + 5]))}`, fill: 'none', stroke: '#FBF1EC', 'stroke-width': 9, 'stroke-linecap': 'round', opacity: .95 }, inn);
  // brillo
  mk('path', { d: `M${P(top.slice(4, 13).map(([a1, b1]) => [a1, b1 + h * .28]))}`, fill: 'none', stroke: '#fff', 'stroke-width': 4, 'stroke-linecap': 'round', opacity: .55 }, g);
  mk('path', { d, fill: 'none', stroke: 'rgba(130,25,45,.6)', 'stroke-width': 2 }, g);
  return g;
}
// escamas de sal
const escama = (parent, x, y, r) => mk('path', { d: `M${f1(x - r)},${f1(y)} L${f1(x - r * .2)},${f1(y - r * .8)} L${f1(x + r)},${f1(y - r * .2)} L${f1(x + r * .4)},${f1(y + r * .7)}Z`, fill: '#FFFFFF', stroke: '#B9C2C8', 'stroke-width': 1.5 }, parent);
const estrella = 'M0,-22 L5,-5 L22,0 L5,5 L0,22 L-5,5 L-22,0 L-5,-5Z';
// plato blanco en 3/4
const plato = (parent, cx, cy, rx, ry) => {
  const g = G(parent);
  mk('ellipse', { cx, cy: cy + 30, rx: rx + 14, ry: ry + 12, fill: 'rgba(0,0,0,.45)' }, g);
  mk('ellipse', { cx, cy: cy + 12, rx, ry, fill: K.plateShade }, g);
  mk('ellipse', { cx, cy, rx, ry, fill: 'url(#gPlate)', stroke: K.plateRim, 'stroke-width': 4 }, g);
  mk('ellipse', { cx, cy: cy + 8, rx: rx * .72, ry: ry * .7, fill: '#EDE6D8', stroke: '#DDD3C2', 'stroke-width': 3 }, g);
  mk('path', { d: `M${cx - rx * .8},${cy - ry * .45} Q${cx - rx * .62},${cy - ry * .78} ${cx - rx * .42},${cy - ry * .9}`, fill: 'none', stroke: '#fff', 'stroke-width': 10, 'stroke-linecap': 'round', opacity: .8 }, g);
  return g;
};
// tenedor (puntas hacia abajo a la izquierda)
const tenedor = parent => {
  const g = G(parent);
  g.innerHTML = `<path d="M40,-40 L190,-190" stroke="#6f767d" stroke-width="30" stroke-linecap="round"/><path d="M40,-40 L190,-190" stroke="#dfe4e8" stroke-width="20" stroke-linecap="round"/>
  <path d="M-10,10 L40,-40" stroke="#c9cfd5" stroke-width="44" stroke-linecap="round"/>
  ${[-18, -6, 6, 18].map(o => `<path d="M${f1(-12 + o * .7)},${f1(8 + o * .7)} L${f1(-70 + o * .7)},${f1(66 + o * .7)}" stroke="#c9cfd5" stroke-width="8" stroke-linecap="round"/>`).join('')}
  <path d="M60,-70 L175,-180" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>`;
  return g;
};
// llamas
const llamas = (parent, cx, y, n, h, col) => [...Array(n)].map((_, i) => ({ e: mk('path', { fill: col, opacity: .9 }, parent), x: cx + (i - (n - 1) / 2) * (h * .55), h, ph: rnd() * 6 }));
const llamasDraw = (L, y, t, k = 1) => L.forEach(l => { const hh = l.h * k * (.8 + .2 * Math.sin(t * 9 + l.ph)); l.e.setAttribute('d', `M${f1(l.x - l.h * .22)},${y} Q${f1(l.x - l.h * .25)},${f1(y - hh * .5)} ${f1(l.x + Math.sin(t * 7 + l.ph) * 4)},${f1(y - hh)} Q${f1(l.x + l.h * .25)},${f1(y - hh * .5)} ${f1(l.x + l.h * .22)},${y}Z`); });

// =====================================================================================================
// PLATO: tres flores fritas con jamón (hook, fin) o una sola a la que le cae el jamón y la sal (jamon)
// =====================================================================================================
ILL.plato = (box, o) => {
  const m = o.mode, hook = m === 'hook', solo = m === 'jamon', svg = page(box, DEFS);
  const cx = 540, cy = hook ? 1150 : solo ? 1130 : 1120;
  const root = G(svg), zoom = G(root);
  const steam = G(zoom), sl = [0, 1, 2, 3].map(() => mk('path', { fill: 'none', stroke: '#fff', 'stroke-linecap': 'round', 'stroke-width': 16 }, steam));
  plato(zoom, cx, cy, solo ? 440 : 488, solo ? 186 : 214);
  const flores = [];
  if (solo) flores.push(alcachofa(zoom, cx, cy - 10, 2.0, { pal: PAL.frita, rot: .2 }));
  else {
    flores.push(alcachofa(zoom, cx - 215, cy - 72, 1.38, { pal: PAL.frita, rot: .5 }));
    flores.push(alcachofa(zoom, cx + 215, cy - 78, 1.38, { pal: PAL.frita, rot: 1.1 }));
  }
  const hamBack = G(zoom);
  const front = solo ? flores[0] : alcachofa(zoom, cx + 6, cy + 62, 2.0, { pal: PAL.frita, rot: .9 });
  if (!solo) flores.push(front);
  // jamón del frente (en el gancho cae al principio; en "jamon" cae a mitad; en el cierre ya está)
  const hamG = G(zoom);
  if (solo) loncha(hamG, cx - 95, cy - 30, 300, 120, -16);
  else loncha(hamG, cx - 150, cy + 20, 300, 118, -18);
  if (!solo) { loncha(hamBack, cx + 10, cy - 150, 300, 96, 4); }
  const ham2 = G(zoom);
  if (solo) loncha(ham2, cx + 150, cy + 70, 260, 104, 18); else loncha(ham2, cx + 300, cy + 120, 280, 104, 22);
  // sal en escamas sobre las flores
  const salt = G(zoom), saltOn = [...Array(solo ? 26 : 34)].map(() => { const a = rnd() * 6.283, rr = Math.sqrt(rnd()); return escama(salt, cx + Math.cos(a) * rr * (solo ? 200 : 330), cy - 60 + Math.sin(a) * rr * (solo ? 80 : 110), 6 + rnd() * 5); });
  // escamas que caen
  const fall = G(zoom), falling = [...Array(22)].map(() => ({ e: escama(fall, 0, 0, 6 + rnd() * 5), x: cx - 240 + rnd() * 480, y0: (hook ? 820 : 760) + rnd() * 60, d: rnd() * .5, r: rnd() * 360, ty: cy - 80 + rnd() * 120 }));
  const fork = hook ? tenedor(G(zoom)) : null;
  const crumbs = hook ? [...Array(8)].map(() => mk('circle', { r: f1(4 + rnd() * 4), fill: '#C07B2A' }, zoom)) : [];
  const spk = [[170, cy - 250], [920, cy - 270], [960, cy + 40], [120, cy + 90]].map(([x, y], i) => ({ g: mk('path', { d: estrella, fill: '#FFE7B0' }, G(root)), x, y, i }));

  return (lt, D, t) => {
    if (hook) {
      root.setAttribute('opacity', 1);
      // 0 s: plato entero; 1 s: el jamón ya ha caído y el plano se acerca; 2 s: primer plano, el tenedor entra en el corazón
      const z = lerp(1.16, 1.26, eInOut(p(lt, 0, 2.7)));
      zoomAt(zoom, cx, cy, z, 0, lerp(-10, 6, eInOut(p(lt, 0, 2.7))));
    } else {
      appear(root, lt);
      zoomAt(zoom, cx, cy, lerp(.96, 1.0, p(lt, 0, D)));
    }
    sl.forEach((pp, i) => { pp.setAttribute('d', steamD(cx - 200 + i * 130, hook ? cy - 150 : cy - 170, i, t, hook ? 110 : 170)); pp.setAttribute('opacity', f1(.1 + .05 * Math.sin(t * 1.3 + i))); });
    // jamón que cae y se posa
    const hk = hook ? eOut(p(lt, .05, .85)) : solo ? eOut(p(lt, D * .12, .7)) : 1;
    hamG.setAttribute('transform', `translate(0,${f1(-(1 - hk) * 230)}) rotate(${f1((1 - hk) * -8)} ${cx} ${cy})`); vis(hamG, hook ? 1 : clamp(hk * 3));
    if (solo) { const k2 = eOut(p(lt, D * .3, .7)); ham2.setAttribute('transform', `translate(0,${f1(-(1 - k2) * 230)})`); vis(ham2, clamp(k2 * 3)); }
    // sal: posada (gancho y cierre) o cae (jamon)
    const sk = solo ? clamp(p(lt, D * .5, D * .35)) : 1;
    saltOn.forEach((e, i) => vis(e, solo ? clamp(sk * 1.5 - i / saltOn.length * .5) : 1));
    falling.forEach(f => {
      const k = hook ? p(lt, f.d * .8, 1.6) : solo ? p(lt, D * .45 + f.d, 1.3) : p((lt % 3) + 0, f.d, 1.8);
      const y = lerp(f.y0, f.ty, k);
      f.e.setAttribute('transform', `translate(${f1(f.x)},${f1(y)}) rotate(${f1(f.r + k * 300)})`);
      vis(f.e, k > 0 && k < 1 ? (m === 'fin' ? .8 : 1) : 0);
    });
    // tenedor (gancho): entra por la derecha y se clava en el corazón de la flor de delante
    if (fork) {
      const fk = eInOut(p(lt, .9, 1.0)), push = eOut(p(lt, 1.85, .35));
      const fx = lerp(720, front.x + 40, fk) - push * 10, fy = lerp(930, front.y - 70, fk) + push * 24;
      fork.setAttribute('transform', `translate(${f1(fx)},${f1(fy)})`); vis(fork, clamp(p(lt, .85, .2)));
      crumbs.forEach((c, i) => { const ck = p(lt, 1.9 + i * .03, .6), a = -2.4 + i * .5; c.setAttribute('cx', f1(front.x + 20 + Math.cos(a) * 120 * ck)); c.setAttribute('cy', f1(front.y - 80 + Math.sin(a) * 90 * ck + 160 * ck * ck)); vis(c, ck > 0 && ck < 1 ? 1 : 0); });
    }
    spk.forEach(s => { const k = .5 + .5 * Math.sin(t * 3 + s.i * 1.7); s.g.setAttribute('transform', `translate(${s.x},${s.y}) scale(${f1(.4 + k * .8)}) rotate(${f1(t * 40)})`); s.g.setAttribute('opacity', f1(k * .9)); });
  };
};

// =====================================================================================================
// EL TRUCO: dos fuegos — cazo a 80 °C (suave, tiernas) y sartén a 180 °C (fuerte, crujientes)
// =====================================================================================================
ILL.fuegos = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const L = G(root), R = G(root);
  // cazo (izquierda)
  const lx = 290, ly = 1010;
  L.innerHTML = `<ellipse cx="${lx}" cy="${ly + 150}" rx="200" ry="34" fill="rgba(0,0,0,.4)"/>
   <path d="M${lx - 180},${ly} L${lx - 168},${ly + 130} Q${lx},${ly + 175} ${lx + 168},${ly + 130} L${lx + 180},${ly}Z" fill="url(#gSteel)" stroke="#4d5359" stroke-width="5"/>
   <ellipse cx="${lx}" cy="${ly}" rx="180" ry="58" fill="#5b6066" stroke="#4d5359" stroke-width="5"/>
   <ellipse cx="${lx}" cy="${ly + 6}" rx="166" ry="50" fill="${K.oil}"/>
   <path d="M${lx + 178},${ly + 10} L${lx + 300},${ly - 20}" stroke="#4d5359" stroke-width="26" stroke-linecap="round"/>`;
  const lb = G(L), budsL = [-70, 0, 70].map((dx, i) => alcachofa(lb, lx + dx, ly + 14 + (i === 1 ? 8 : 0), .42, { open: 0, pal: PAL.limpia, heart: 0 }));
  budsL.forEach(b => b.set({ trim: 1 }));
  mk('ellipse', { cx: lx, cy: ly + 6, rx: 166, ry: 50, fill: 'rgba(226,180,74,.55)' }, L);
  const bubL = [...Array(8)].map(() => ({ c: mk('circle', { fill: 'none', stroke: 'rgba(255,240,200,.8)', 'stroke-width': 2.5 }, L), x: lx - 120 + rnd() * 240, y: ly - 10 + rnd() * 30, ph: rnd() }));
  const flL = llamas(G(L), lx, ly + 205, 3, 40, '#5AA0F0');
  // sartén (derecha)
  const rx0 = 790, ry0 = 1030;
  R.innerHTML = `<ellipse cx="${rx0}" cy="${ry0 + 120}" rx="220" ry="40" fill="rgba(0,0,0,.4)"/>
   <path d="M${rx0 - 210},${ry0} L${rx0 - 190},${ry0 + 80} Q${rx0},${ry0 + 140} ${rx0 + 190},${ry0 + 80} L${rx0 + 210},${ry0}Z" fill="url(#gIron)" stroke="#111" stroke-width="5"/>
   <ellipse cx="${rx0}" cy="${ry0}" rx="210" ry="70" fill="#2b2b2e" stroke="#111" stroke-width="5"/>
   <ellipse cx="${rx0}" cy="${ry0 + 6}" rx="192" ry="60" fill="${K.oil}"/>
   <path d="M${rx0 - 50},${ry0 - 60} L${rx0 - 120},${ry0 - 240}" stroke="#1b1b1d" stroke-width="30" stroke-linecap="round"/>`;
  const fr = alcachofa(R, rx0, ry0 + 10, .62, { open: 1, pal: PAL.frita });
  const bubR = [...Array(20)].map(() => { const a = rnd() * 6.283, rr = .55 + rnd() * .45; return { c: mk('circle', { fill: 'none', stroke: 'rgba(255,240,200,.9)', 'stroke-width': 3 }, R), x: rx0 + Math.cos(a) * rr * 180, y: ry0 + 6 + Math.sin(a) * rr * 55, ph: rnd(), sp: 1.5 + rnd() }; });
  const flR = llamas(G(R), rx0, ry0 + 205, 6, 70, '#F08A2A');
  // rótulos fijos (no se mueven: nada pasa por encima)
  const T = G(root);
  T.innerHTML = `<text x="${lx}" y="1300" text-anchor="middle" font-family="Inter" font-weight="800" font-size="104" letter-spacing="-3" fill="${K.cream}">80 °C</text>
   <text x="${lx}" y="1368" text-anchor="middle" font-family="Inter" font-weight="800" font-size="42" fill="#F4BE55">tiernas</text>
   <text x="${rx0}" y="1300" text-anchor="middle" font-family="Inter" font-weight="800" font-size="104" letter-spacing="-3" fill="${K.cream}">180 °C</text>
   <text x="${rx0}" y="1368" text-anchor="middle" font-family="Inter" font-weight="800" font-size="42" fill="#F4BE55">crujientes</text>
   <path d="M505,1255 L575,1255 M550,1232 L577,1255 L550,1278" stroke="${K.cream}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/>`;
  return (lt, D, t) => {
    const kL = eBack(p(lt, 0, .5)), kR = eBack(p(lt, D * .4, .5));
    vis(L, clamp(p(lt, 0, .25))); L.setAttribute('transform', `translate(0,${f1((1 - kL) * 70)})`);
    vis(R, clamp(p(lt, D * .4, .25))); R.setAttribute('transform', `translate(0,${f1((1 - kR) * 70)})`);
    const tL = T.children; for (let i = 0; i < tL.length; i++) vis(tL[i], i < 2 ? clamp(p(lt, .2, .3)) : i < 4 ? clamp(p(lt, D * .45, .3)) : clamp(p(lt, D * .35, .3)));
    bubL.forEach(b => { const ph = (t * .5 + b.ph) % 1; b.c.setAttribute('cx', f1(b.x)); b.c.setAttribute('cy', f1(b.y)); b.c.setAttribute('r', f1(1.5 + ph * 3)); b.c.setAttribute('opacity', f1((1 - ph) * .6)); });
    bubR.forEach(b => { const ph = (t * b.sp + b.ph) % 1; b.c.setAttribute('cx', f1(b.x)); b.c.setAttribute('cy', f1(b.y)); b.c.setAttribute('r', f1(2 + ph * 8)); b.c.setAttribute('opacity', f1((1 - ph) * .9)); });
    llamasDraw(flL, ly + 205, t, .7); llamasDraw(flR, ry0 + 205, t, 1);
  };
};

// =====================================================================================================
// PASO 1: limpiar — caen las hojas duras, el cuchillo quita la punta y la cuchara saca los pelillos
// =====================================================================================================
ILL.limpia = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  mk('ellipse', { cx: 540, cy: 1300, rx: 420, ry: 90, fill: 'url(#gWood)', stroke: K.woodDark, 'stroke-width': 6 }, root);
  const A = alcachofa(root, 540, 1180, 1.75, { open: 0, pal: PAL.cruda, heart: 0, rot: .15 });
  // tapa cortada (la punta), que se va a la derecha
  const cap = G(root);
  cap.innerHTML = `<path d="M-110,0 Q-70,-120 0,-150 Q70,-120 110,0 Q0,34 -110,0Z" fill="#5E7F2E" stroke="#2f4416" stroke-width="5"/><path d="M-60,-20 Q-30,-110 0,-140 M60,-20 Q30,-110 0,-140 M0,-10 L0,-140" stroke="#5A2F55" stroke-width="8" fill="none" opacity=".7"/><ellipse cx="0" cy="0" rx="110" ry="30" fill="#DCDC9E" stroke="#9FAE5C" stroke-width="4"/>`;
  // cuchillo (hoja horizontal que barre a la altura del corte)
  const knife = G(root);
  knife.innerHTML = `<path d="M-260,0 L60,0 L40,-34 L-260,-26Z" fill="url(#gSteel)" stroke="#4d5359" stroke-width="4"/><rect x="60" y="-30" width="170" height="40" rx="14" fill="#3b2516"/><path d="M-240,-8 L30,-8" stroke="#fff" stroke-width="4" opacity=".6"/>`;
  // cuchara pequeña que saca la barba
  const spoon = G(root);
  spoon.innerHTML = `<path d="M14,-14 L160,-170" stroke="#6f767d" stroke-width="20" stroke-linecap="round"/><path d="M14,-14 L160,-170" stroke="#dfe4e8" stroke-width="12" stroke-linecap="round"/><ellipse cx="0" cy="0" rx="40" ry="26" transform="rotate(-45)" fill="#c9cfd5" stroke="#6f767d" stroke-width="4"/>`;
  const fluff = G(root), fl = [...Array(14)].map(() => mk('path', { d: `M0,0 l${f1(-8 + rnd() * 16)},${f1(-10 - rnd() * 10)}`, stroke: '#8E5C9A', 'stroke-width': 3, 'stroke-linecap': 'round', transform: `translate(${f1(-20 + rnd() * 40)},${f1(-6 + rnd() * 12)})` }, fluff));
  return (lt, D, t) => {
    appear(root, lt);
    const peel = eInOut(p(lt, D * .06, D * .3));
    const trim = eInOut(p(lt, D * .4, D * .16));
    const choke = 1 - eInOut(p(lt, D * .7, D * .2));
    A.set({ peel, trim: trim > 0 ? Math.max(trim, .02) : 0, choke: trim > .5 ? choke : 0, pal: mixPal(PAL.cruda, PAL.limpia, trim * .5) });
    // el cuchillo barre de izquierda a derecha a la altura del corte; la tapa sale hacia la derecha y se desvanece
    const yCut = 1180 - 82 * 1.75;
    const kk = p(lt, D * .36, D * .22);
    knife.setAttribute('transform', `translate(${f1(lerp(300, 760, eInOut(kk)))},${f1(yCut + 10)})`); vis(knife, kk > 0 && kk < 1 ? clamp(kk * 8) * clamp((1 - kk) * 8) : 0);
    const ck = eInOut(p(lt, D * .5, D * .2));
    cap.setAttribute('transform', `translate(${f1(540 + ck * 330)},${f1(yCut - ck * 40)}) rotate(${f1(ck * 25)})`); vis(cap, trim > .9 ? 1 - ck : 0);
    // cuchara: entra, gira y se lleva la barba
    const sk = p(lt, D * .66, D * .28);
    const sx = 560 + Math.sin(sk * Math.PI * 2) * 30 + eInOut(clamp(sk * 1.6 - .6)) * 260, sy = yCut - 6 - eInOut(clamp(sk * 1.6 - .6)) * 120;
    spoon.setAttribute('transform', `translate(${f1(sx)},${f1(sy)})`); vis(spoon, sk > 0 && sk < 1 ? clamp(sk * 6) * clamp((1 - sk) * 6) : 0);
    fluff.setAttribute('transform', `translate(${f1(sx - 6)},${f1(sy - 8)})`); vis(fluff, sk > .45 && sk < 1 ? clamp((1 - sk) * 6) : 0);
  };
};

// =====================================================================================================
// QUE NO SE OSCUREZCAN: fuera del agua se ennegrece; dentro del agua con limón y perejil se queda clara
// =====================================================================================================
ILL.agua = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  // tabla con una alcachofa que se oscurece
  const bx = 275, by = 1220;
  mk('ellipse', { cx: bx, cy: by + 60, rx: 190, ry: 56, fill: 'url(#gWood)', stroke: K.woodDark, 'stroke-width': 5 }, root);
  const bad = alcachofa(root, bx, by + 40, .95, { open: 0, pal: PAL.limpia, heart: 0, rot: .4 }); bad.set({ trim: 1 });
  // bol de cristal con agua, limón y perejil
  const wx = 720, wy = 1110;
  const bowl = G(root);
  mk('ellipse', { cx: wx, cy: wy + 250, rx: 290, ry: 40, fill: 'rgba(0,0,0,.35)' }, bowl);
  mk('path', { d: `M${wx - 300},${wy} Q${wx - 290},${wy + 250} ${wx},${wy + 258} Q${wx + 290},${wy + 250} ${wx + 300},${wy}Z`, fill: 'url(#gWater)' }, bowl);
  const inner = G(bowl);
  const goods = [[-120, 70], [40, 100], [150, 40]].map(([dx, dy], i) => { const a = alcachofa(inner, wx + dx, wy + dy, .62, { open: 0, pal: PAL.limpia, heart: 0, rot: i }); a.set({ trim: 1 }); return a; });
  mk('ellipse', { cx: wx, cy: wy, rx: 300, ry: 78, fill: 'rgba(170,215,230,.35)', stroke: 'rgba(230,245,250,.8)', 'stroke-width': 5 }, bowl);
  mk('path', { d: `M${wx - 300},${wy} Q${wx - 290},${wy + 250} ${wx},${wy + 258} Q${wx + 290},${wy + 250} ${wx + 300},${wy}`, fill: 'url(#gGlass)', stroke: 'rgba(230,245,250,.8)', 'stroke-width': 5 }, bowl);
  // limones y perejil flotando
  const floats = G(bowl);
  const lemons = [[-190, -10], [110, -20], [-20, 30]].map(([dx, dy]) => { const g = G(floats); g.innerHTML = `<ellipse rx="54" ry="24" fill="${K.lemon}" stroke="#C9A21A" stroke-width="4"/><ellipse rx="42" ry="17" fill="#FBEA8C"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M0,0 L${f1(Math.cos(i * 1.047) * 40)},${f1(Math.sin(i * 1.047) * 16)}" stroke="#E8C93A" stroke-width="3"/>`).join('')}`; return { g, x: wx + dx, y: wy + dy }; });
  const leaves = [...Array(9)].map(() => { const g = G(floats); g.innerHTML = `<path d="M0,0 q14,-18 30,0 q-14,18 -30,0Z" fill="${K.green}" stroke="${K.greenDark}" stroke-width="2"/>`; return { g, x: wx - 220 + rnd() * 440, y: wy - 30 + rnd() * 50, r: rnd() * 360 }; });
  // marcas: cruz (fuera) y visto bueno (dentro)
  const xG = G(root); xG.innerHTML = `<circle r="56" fill="${K.red}" stroke="${K.cream}" stroke-width="7"/><path d="M-24,-24 L24,24 M24,-24 L-24,24" stroke="${K.cream}" stroke-width="13" stroke-linecap="round"/>`;
  const okG = G(root); okG.innerHTML = `<circle r="56" fill="${K.ok}" stroke="${K.cream}" stroke-width="7"/><path d="M-24,2 L-6,20 L26,-18" stroke="${K.cream}" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  return (lt, D, t) => {
    appear(root, lt);
    const dk = eInOut(p(lt, D * .15, D * .55));
    bad.set({ pal: mixPal(PAL.limpia, PAL.oscura, dk) });
    goods.forEach((g, i) => { const k = eOut(p(lt, D * .12 + i * .25, .5)); g.g.setAttribute('transform', `translate(${f1(g.x)},${f1(g.y - (1 - k) * 260)}) scale(${g.s})`); vis(g.g, clamp(k * 4)); });
    lemons.forEach((l, i) => l.g.setAttribute('transform', `translate(${f1(l.x + Math.sin(t * 1.2 + i) * 8)},${f1(l.y + Math.sin(t * 1.7 + i) * 4)})`));
    leaves.forEach((l, i) => l.g.setAttribute('transform', `translate(${f1(l.x + Math.sin(t + i) * 6)},${f1(l.y)}) rotate(${f1(l.r + t * 10)})`));
    const xk = eBack(p(lt, D * .62, .4)); xG.setAttribute('transform', `translate(${bx + 120},${by - 140}) scale(${f1(xk)})`); vis(xG, xk > 0 ? 1 : 0);
    const ok = eBack(p(lt, D * .72, .4)); okG.setAttribute('transform', `translate(${wx + 230},${wy - 150}) scale(${f1(ok)})`); vis(okG, ok > 0 ? 1 : 0);
  };
};

// =====================================================================================================
// PASO 2: confitar — cazo con aceite que las cubre, fuego mínimo, termómetro a 80 y la puntilla entra sola
// =====================================================================================================
ILL.confit = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const cx = 520, cy = 1050;
  mk('ellipse', { cx, cy: cy + 270, rx: 400, ry: 50, fill: 'rgba(0,0,0,.4)' }, root);
  mk('path', { d: `M${cx - 370},${cy} L${cx - 350},${cy + 230} Q${cx},${cy + 300} ${cx + 350},${cy + 230} L${cx + 370},${cy}Z`, fill: 'url(#gSteel)', stroke: '#4d5359', 'stroke-width': 6 }, root);
  mk('ellipse', { cx, cy, rx: 370, ry: 110, fill: '#5b6066', stroke: '#4d5359', 'stroke-width': 6 }, root);
  mk('ellipse', { cx, cy: cy + 10, rx: 350, ry: 98, fill: '#B88A2E' }, root);
  const buds = G(root);
  const bb = [[-200, 20], [-60, -10], [90, 0], [220, 26], [-130, 70], [20, 80], [160, 76]].map(([dx, dy], i) => { const a = alcachofa(buds, cx + dx, cy + dy + 40, .62, { open: 0, pal: PAL.limpia, heart: 0, rot: i * .7 }); a.set({ trim: 1 }); return a; });
  mk('ellipse', { cx, cy: cy + 10, rx: 350, ry: 98, fill: 'rgba(232,186,80,.58)' }, root);
  mk('path', { d: `M${cx - 250},${cy - 30} Q${cx - 60},${cy - 70} ${cx + 160},${cy - 52}`, fill: 'none', stroke: '#FFF1C4', 'stroke-width': 9, 'stroke-linecap': 'round', opacity: .55 }, root);
  const bub = [...Array(12)].map(() => { const a = rnd() * 6.283, rr = Math.sqrt(rnd()); return { c: mk('circle', { fill: 'none', stroke: 'rgba(255,245,210,.85)', 'stroke-width': 2.5 }, root), x: cx + Math.cos(a) * rr * 300, y: cy + 10 + Math.sin(a) * rr * 80, ph: rnd() }; });
  const fl = llamas(G(root), cx, cy + 330, 4, 38, '#5AA0F0');
  // termómetro de pinza con esfera (aguja de 0 a 80)
  const th = G(root);
  th.innerHTML = `<rect x="-7" y="0" width="14" height="250" rx="7" fill="#c9cfd5" stroke="#6f767d" stroke-width="3"/><circle cx="0" cy="-40" r="62" fill="#FFF6E4" stroke="#6f767d" stroke-width="8"/>
   ${[...Array(11)].map((_, i) => { const a = (-210 + i * 24) * Math.PI / 180; return `<path d="M${f1(Math.cos(a) * 46)},${f1(-40 + Math.sin(a) * 46)} L${f1(Math.cos(a) * 54)},${f1(-40 + Math.sin(a) * 54)}" stroke="#333" stroke-width="${i % 5 ? 3 : 5}"/>`; }).join('')}
   <path class="nd" d="M0,-40 L44,-40" stroke="${K.red}" stroke-width="6" stroke-linecap="round"/><circle cx="0" cy="-40" r="8" fill="#333"/>`;
  const nd = th.querySelector('.nd');
  // puntilla que entra sin esfuerzo en una alcachofa
  const kn = G(root);
  kn.innerHTML = `<path d="M0,0 L-14,-150 L14,-150Z" fill="url(#gSteel)" stroke="#4d5359" stroke-width="3"/><rect x="-16" y="-260" width="32" height="112" rx="10" fill="#3b2516"/>`;
  return (lt, D, t) => {
    appear(root, lt);
    bub.forEach(b => { const ph = (t * .45 + b.ph) % 1; b.c.setAttribute('cx', f1(b.x)); b.c.setAttribute('cy', f1(b.y)); b.c.setAttribute('r', f1(1.5 + ph * 3)); b.c.setAttribute('opacity', f1((1 - ph) * .55)); });
    llamasDraw(fl, cy + 330, t, .6);
    th.setAttribute('transform', `translate(${cx + 300},${cy - 200}) rotate(12)`);
    // la escala va de -210° (0 °C) a 30° (200 °C): 80 °C = -114°
    nd.setAttribute('transform', `rotate(${f1(lerp(-210, -114, eInOut(p(lt, .3, D * .35))))} 0 -40)`);
    const kk = eInOut(p(lt, D * .62, D * .22));
    kn.setAttribute('transform', `translate(${cx - 60},${f1(cy - 230 + kk * 190)})`); vis(kn, clamp(p(lt, D * .55, .25)));
  };
};

// =====================================================================================================
// PASO 3: abrir en flor con los dedos y secar con papel
// =====================================================================================================
ILL.abrir = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const cx = 540, cy = 1170;
  mk('ellipse', { cx, cy: cy + 70, rx: 440, ry: 120, fill: 'url(#gWood)', stroke: K.woodDark, 'stroke-width': 6 }, root);
  const drops = [...Array(10)].map(() => mk('ellipse', { cx: f1(cx - 330 + rnd() * 660), cy: f1(cy + 40 + rnd() * 90), rx: f1(8 + rnd() * 6), ry: f1(4 + rnd() * 3), fill: 'rgba(200,230,245,.85)' }, root));
  const A = alcachofa(root, cx, cy + 20, 1.95, { open: 0, pal: PAL.limpia, rot: .3 });
  // yemas de los dedos (dos manos) que empujan los pétalos hacia fuera
  const finger = side => { const g = G(root); g.innerHTML = `<path d="M0,0 C${side * 20},-50 ${side * 80},-60 ${side * 120},-44 L${side * 170},-20 Q${side * 190},20 ${side * 165},52 L${side * 110},50 C${side * 50},50 ${side * 10},40 0,0Z" fill="${K.skin}" stroke="${K.skinDark}" stroke-width="5"/><ellipse cx="${side * 30}" cy="-6" rx="22" ry="14" fill="#F7D9C2" stroke="${K.skinDark}" stroke-width="3"/>`; return g; };
  const fL = finger(-1), fR = finger(1);
  // papel de cocina que seca
  const pap = G(root);
  pap.innerHTML = `<path d="M-170,-90 L170,-110 L190,90 L-160,110Z" fill="#FBFBF7" stroke="#D9D6CC" stroke-width="5"/>${[...Array(6)].map((_, i) => `<path d="M${-150 + i * 60},-95 L${-140 + i * 60},100" stroke="#ECEAE2" stroke-width="3"/>`).join('')}`;
  return (lt, D, t) => {
    appear(root, lt);
    const ok = eInOut(p(lt, D * .1, D * .42));
    A.set({ open: ok, pal: PAL.limpia });
    const r = lerp(110, 300, ok);
    fL.setAttribute('transform', `translate(${f1(cx - r)},${f1(cy - 60 + ok * 30)})`); fR.setAttribute('transform', `translate(${f1(cx + r)},${f1(cy - 60 + ok * 30)})`);
    const fo = clamp(p(lt, D * .05, .25)) * (1 - p(lt, D * .55, .3)); vis(fL, fo); vis(fR, fo);
    // papel: baja, presiona y se va
    const pd = eInOut(p(lt, D * .62, D * .12)), pu = eInOut(p(lt, D * .82, D * .12));
    pap.setAttribute('transform', `translate(${f1(cx + pu * 280)},${f1(cy - 330 + pd * 230 - pu * 100)}) rotate(${f1(-6 + pu * 20)})`); vis(pap, clamp(p(lt, D * .6, .2)) * (1 - pu));
    drops.forEach(d => vis(d, 1 - clamp(p(lt, D * .72, D * .1))));
  };
};

// =====================================================================================================
// PASO 4: freír boca abajo en aceite a 180 °C; se dora y sale crujiente
// =====================================================================================================
ILL.freir = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const cx = 540, cy = 1110;
  mk('ellipse', { cx, cy: cy + 220, rx: 440, ry: 56, fill: 'rgba(0,0,0,.45)' }, root);
  mk('path', { d: `M${cx - 420},${cy} L${cx - 390},${cy + 150} Q${cx},${cy + 240} ${cx + 390},${cy + 150} L${cx + 420},${cy}Z`, fill: 'url(#gIron)', stroke: '#111', 'stroke-width': 6 }, root);
  mk('ellipse', { cx, cy, rx: 420, ry: 130, fill: '#2b2b2e', stroke: '#111', 'stroke-width': 6 }, root);
  mk('ellipse', { cx, cy: cy + 10, rx: 396, ry: 114, fill: '#B88A2E' }, root);
  // alcachofa boca abajo: la flor volteada (se ve el dorso de los pétalos), medio hundida
  const flipG = G(root), down = alcachofa(G(flipG, { transform: `translate(${cx},${cy + 10}) scale(1,-1) translate(${-cx},${-(cy + 10)})` }), cx, cy + 10, 1.25, { open: .75, pal: PAL.limpia, heart: 0, rot: .4 });
  const oil = mk('ellipse', { cx, cy: cy + 10, rx: 396, ry: 114, fill: 'rgba(232,186,80,.5)' }, root);
  const bub = [...Array(34)].map(() => { const a = rnd() * 6.283, rr = .3 + Math.sqrt(rnd()) * .7; return { c: mk('circle', { fill: 'none', stroke: 'rgba(255,245,210,.9)', 'stroke-width': 3 }, root), x: cx + Math.cos(a) * rr * 360, y: cy + 10 + Math.sin(a) * rr * 100, ph: rnd(), sp: 1.6 + rnd() * 1.2 }; });
  // al final, sale dorada y del derecho, sobre la espumadera
  const upG = G(root);
  const esp = G(upG); esp.innerHTML = `<ellipse cx="${cx}" cy="${cy - 40}" rx="190" ry="56" fill="#c9cfd5" stroke="#6f767d" stroke-width="6"/>${[...Array(12)].map((_, i) => `<circle cx="${f1(cx - 130 + (i % 6) * 52)}" cy="${f1(cy - 58 + Math.floor(i / 6) * 34)}" r="7" fill="#8a9096"/>`).join('')}<path d="M${cx + 180},${cy - 50} L${cx + 400},${cy - 200}" stroke="#6f767d" stroke-width="22" stroke-linecap="round"/>`;
  const upF = alcachofa(upG, cx, cy - 50, 1.25, { open: 1, pal: PAL.frita, rot: .4 });
  const drip = [0, 1, 2].map(() => mk('ellipse', { rx: 7, ry: 11, fill: K.oil }, root));
  return (lt, D, t) => {
    appear(root, lt);
    const fk = eInOut(p(lt, D * .08, D * .6));
    down.set({ pal: mixPal(PAL.limpia, PAL.frita, fk) });
    const bobble = Math.sin(t * 6) * 3;
    flipG.setAttribute('transform', `translate(0,${f1(bobble)})`);
    bub.forEach(b => { const ph = (t * b.sp + b.ph) % 1; b.c.setAttribute('cx', f1(b.x)); b.c.setAttribute('cy', f1(b.y)); b.c.setAttribute('r', f1(2 + ph * 9)); b.c.setAttribute('opacity', f1((1 - ph) * .9)); });
    const uk = eInOut(p(lt, D * .72, D * .18));
    vis(flipG, 1 - clamp(uk * 3)); vis(upG, clamp(uk * 3));
    upG.setAttribute('transform', `translate(0,${f1(lerp(80, -60, uk))})`);
    drip.forEach((d, i) => { const ph = (lt * 1.2 + i * .33) % 1; d.setAttribute('cx', f1(cx - 60 + i * 60)); d.setAttribute('cy', f1(cy - 10 + lerp(80, -60, uk) + ph * 70)); vis(d, uk > .5 ? 1 - ph : 0); });
  };
};
