// Solomillo al Pedro Ximénez (n27, feed corto) — ilustraciones, escenas y fondo propios (ningún dibujo de otra carpeta).
// Se ejecuta dentro de engine.html (helpers: mk, div, pop, p, lerp, eBack, eOut, eInOut, clamp, rnd, hexMix, steamD, md, chipHTML, ILL, SCENES…).
// Todo en coordenadas de página (1080×1920). En los pasos, las ilustraciones quedan entre y≈700 (debajo de títulos y
// chips) e y≈1420 (encima de los subtítulos). Nada animado cruza un texto; lo que no se usa se oculta con opacidad 0
// dentro del cuadro: nunca se aparca nada fuera de él, y nada llega a los 40 px del borde.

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
const vis = (el, on) => el.setAttribute('opacity', on > 0 ? (Math.min(1, on)).toFixed(2) : 0);
const zoomT = (g, cx, cy, s) => g.setAttribute('transform', `translate(${cx},${cy}) scale(${(Math.round(s * 1000) / 1000)}) translate(${-cx},${-cy})`);

// ---- colores ----
const K = {
  raw: '#E58E84', rawDk: '#C2675E', rawLt: '#F3B2A8', fat: '#F7E6DC',
  crust: '#7A3E1C', crustDk: '#4E230D', crustLt: '#B06A34', side: '#A66A4C', sideDk: '#6E3E27',
  pink: '#F2BBA8', pinkDk: '#DE9883', gray: '#B7A396', grayDk: '#8E7A6D',
  sauce: '#5A1A0C', sauceDk: '#2E0A04', sauceLt: '#9C3A18', wine: '#4A0F12', broth: '#C9924A',
  plate: '#FFFFFF', iron: '#2B2C30', ironLt: '#4A4C52', ironDk: '#151518',
  onion: '#F4EBC8', onionDk: '#D9C78A', garlic: '#F8F1DE', herb: '#5E8F3A', herbDk: '#3C6524',
  wood: '#C8935A', woodDk: '#9A6A38', cream: '#FFF6EC', amber: '#F2B65A', flame: '#FF8A1E', flameLt: '#FFD24A'
};
const DEFS = `
<radialGradient id="gGloss" cx=".35" cy=".3" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<linearGradient id="gPlate" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#B9C2C9"/><stop offset=".3" stop-color="#FFFFFF"/><stop offset=".6" stop-color="#F5F7F8"/><stop offset="1" stop-color="#A5B0B9"/></linearGradient>
<radialGradient id="gWell" cx=".5" cy=".4" r=".65"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#DCE2E7"/></radialGradient>
<radialGradient id="gCrust" cx=".45" cy=".42" r=".7"><stop offset="0" stop-color="#C08040"/><stop offset=".35" stop-color="#A0602C"/><stop offset=".75" stop-color="#6E3616"/><stop offset="1" stop-color="#3E1C0A"/></radialGradient>
<radialGradient id="gRaw" cx=".42" cy=".38" r=".7"><stop offset="0" stop-color="#F6B9AE"/><stop offset=".6" stop-color="#E58E84"/><stop offset="1" stop-color="#C96E63"/></radialGradient>
<linearGradient id="gSide" x1="0" x2="1"><stop offset="0" stop-color="#5E3320"/><stop offset=".35" stop-color="#A66A4C"/><stop offset=".6" stop-color="#B57A58"/><stop offset="1" stop-color="#5A301D"/></linearGradient>
<linearGradient id="gSideRaw" x1="0" x2="1"><stop offset="0" stop-color="#A9534B"/><stop offset=".4" stop-color="#E08A80"/><stop offset="1" stop-color="#9E4A43"/></linearGradient>
<linearGradient id="gPink" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E3A08B"/><stop offset=".5" stop-color="#F7C9B8"/><stop offset="1" stop-color="#E09C87"/></linearGradient>
<linearGradient id="gGray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9F8A7D"/><stop offset=".5" stop-color="#BBA79A"/><stop offset="1" stop-color="#9A8578"/></linearGradient>
<radialGradient id="gSauce" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#A9441C"/><stop offset=".45" stop-color="#6A200D"/><stop offset="1" stop-color="#2E0A04"/></radialGradient>
<linearGradient id="gIron" x1="0" x2="1"><stop offset="0" stop-color="#151518"/><stop offset=".35" stop-color="#3C3E44"/><stop offset=".6" stop-color="#2B2C30"/><stop offset="1" stop-color="#111113"/></linearGradient>
<radialGradient id="gPanIn" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#4C4E55"/><stop offset="1" stop-color="#232428"/></radialGradient>
<linearGradient id="gSteel" x1="0" x2="1"><stop offset="0" stop-color="#6f767d"/><stop offset=".3" stop-color="#c9cfd5"/><stop offset=".55" stop-color="#f2f4f6"/><stop offset="1" stop-color="#7d848b"/></linearGradient>
<radialGradient id="gSpoon" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#cfd5db"/><stop offset="1" stop-color="#7d848b"/></radialGradient>
<linearGradient id="gGlass" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset=".2" stop-color="#fff" stop-opacity=".08"/><stop offset=".8" stop-color="#fff" stop-opacity=".05"/><stop offset="1" stop-color="#fff" stop-opacity=".28"/></linearGradient>
<linearGradient id="gWine" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7A2216"/><stop offset="1" stop-color="#3A0A08"/></linearGradient>
<linearGradient id="gWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D9A56B"/><stop offset="1" stop-color="#A9743F"/></linearGradient>
<linearGradient id="gLog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F0A79D"/><stop offset=".45" stop-color="#E08A80"/><stop offset="1" stop-color="#A9534B"/></linearGradient>
<radialGradient id="gFlame" cx=".5" cy=".8" r=".8"><stop offset="0" stop-color="#FFF3B0"/><stop offset=".4" stop-color="#FFC23A"/><stop offset="1" stop-color="#FF6A10"/></radialGradient>
<radialGradient id="gPinkR" cx=".5" cy=".5" r=".62"><stop offset="0" stop-color="#FAD7C9"/><stop offset=".45" stop-color="#EFAE9B"/><stop offset=".8" stop-color="#D99583"/><stop offset="1" stop-color="#B98D7C"/></radialGradient>
<linearGradient id="gToastL" x1="0" x2="1"><stop offset="0" stop-color="#8C6A58"/><stop offset="1" stop-color="#C9A090" stop-opacity="0"/></linearGradient>
<linearGradient id="gToastR" x1="1" x2="0"><stop offset="0" stop-color="#8C6A58"/><stop offset="1" stop-color="#C9A090" stop-opacity="0"/></linearGradient>
<radialGradient id="gRoll" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#F1CDB6"/><stop offset=".7" stop-color="#E2AE92"/><stop offset="1" stop-color="#C98B6C"/></radialGradient>`;

// ---- fondo: luces de bodega muy tenues que flotan, siempre dentro del cuadro y detrás de todo ----
(() => {
  const DECO = document.getElementById('deco');
  const vv = [...Array(9)].map(() => { const r = 50 + rnd() * 70; return { d: div('luz', null, `width:${r * 2}px;height:${r * 2}px`, DECO), x: 180 + rnd() * 720, y: 300 + rnd() * 1200, r, ph: rnd() * 6 }; });
  window.ON_RENDER = t => {
    for (const b of vv) {
      b.d.style.transform = `translate(${f1(b.x - b.r + Math.sin(t * .25 + b.ph) * 40)}px,${f1(b.y - b.r + Math.cos(t * .2 + b.ph) * 30)}px)`;
      b.d.style.opacity = f1(.5 + .5 * Math.sin(t * .5 + b.ph));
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
// petición SEGUIR: frase arriba, el plato de la próxima receta en el centro y el botón abajo (nada se mueve encima del texto)
SCENES.seguir = ({ s, add }) => {
  add(md(s.title), 'c title', 'top:280px;padding:0 40px;font-size:94px', { at: .05, dy: 60 });
  add(s.line, 'c sg-line', 'top:530px', { at: .3, dy: 30 });
  add(s.next, 'c sg-next', 'top:1250px', { at: .55, dy: 30 });
  add('<span class="sg-btn">＋ Seguir</span>', 'c', 'top:1380px', { at: .45, scale: .6, dy: 20 });
};

// ================= piezas =================
// MEDALLÓN de carne en tres cuartos: cilindro bajo y ancho; cara de arriba cruda → costra sellada irregular (de marrón
// oscuro a dorado, con poros y vetas), canto cocido con fibras y, si se pide, solo un hilo de salsa por encima.
function medallon(parent, x, y, r, o = {}) {
  const g = G(parent), ry = r * .4, h = o.h ?? r * .36;
  mk('ellipse', { cx: f1(x), cy: f1(y + h + ry * .3), rx: f1(r * 1.06), ry: f1(ry * .85), fill: 'rgba(0,0,0,.32)' }, g);
  const sideD = `M${f1(x - r)},${f1(y)} L${f1(x - r)},${f1(y + h)} A${f1(r)},${f1(ry)} 0 0 0 ${f1(x + r)},${f1(y + h)} L${f1(x + r)},${f1(y)} A${f1(r)},${f1(ry)} 0 0 1 ${f1(x - r)},${f1(y)}Z`;
  const sideRaw = mk('path', { d: sideD, fill: 'url(#gSideRaw)' }, g);
  const sideCk = mk('path', { d: sideD, fill: 'url(#gSide)' }, g);
  const fib = G(g, { opacity: .3 });
  for (let i = 0; i < 9; i++) { const xx = x - r * .9 + i * r * .225, yb = y + ry * Math.sqrt(Math.max(0, 1 - ((xx - x) / r) ** 2)); mk('path', { d: `M${f1(xx)},${f1(yb + 2)} q${f1(r * .02)},${f1(h * .45)} ${f1(-r * .01)},${f1(h * .9)}`, stroke: '#3a1a0c', 'stroke-width': 2, fill: 'none' }, fib); }
  // cara de arriba con borde irregular (la carne no es un círculo perfecto)
  let d = '';
  for (let i = 0; i <= 24; i++) { const a = i / 24 * Math.PI * 2, w = 1 + .045 * Math.sin(a * 3 + x) + .03 * Math.sin(a * 5 + y); d += `${i ? 'L' : 'M'}${f1(x + Math.cos(a) * r * w)},${f1(y + Math.sin(a) * ry * w)}`; }
  d += 'Z';
  const topRaw = mk('path', { d, fill: 'url(#gRaw)' }, g);
  const topCk = mk('path', { d, fill: 'url(#gCrust)' }, g);
  const tex = G(g);
  // vetas tostadas y doradas
  for (let i = 0; i < 7; i++) { const yy = y - ry * .6 + i * ry * .2, half = r * .8 * Math.sqrt(Math.max(.05, 1 - ((yy - y) / ry) ** 2)); mk('path', { d: `M${f1(x - half)},${f1(yy)} q${f1(half * .5)},${f1((rnd() - .5) * 10)} ${f1(half)},${f1((rnd() - .5) * 6)} t${f1(half)},${f1((rnd() - .5) * 6)}`, stroke: i % 2 ? '#C98543' : '#3E1A08', 'stroke-width': f1(3 + rnd() * 4), fill: 'none', opacity: .55, 'stroke-linecap': 'round' }, tex); }
  // poros
  for (let i = 0; i < 34; i++) { const a = rnd() * 6.28, dd = Math.sqrt(rnd()) * .85; mk('circle', { cx: f1(x + Math.cos(a) * r * dd), cy: f1(y + Math.sin(a) * ry * dd), r: f1(1.5 + rnd() * 3.5), fill: rnd() < .7 ? '#2E1205' : '#E0A35C', opacity: .75 }, tex); }
  // borde de la cara un poco más oscuro (costra)
  mk('path', { d, fill: 'none', stroke: '#3A1808', 'stroke-width': 5, opacity: .7 }, tex);
  // salsa: solo un hilo brillante por encima y una gota que cae por el canto
  const sc = G(g);
  const th = `M${f1(x - r * .7)},${f1(y + ry * .1)} C${f1(x - r * .3)},${f1(y - ry * .5)} ${f1(x + r * .1)},${f1(y + ry * .5)} ${f1(x + r * .65)},${f1(y - ry * .15)}`;
  mk('path', { d: th, stroke: K.sauce, 'stroke-width': f1(r * .11), fill: 'none', 'stroke-linecap': 'round' }, sc);
  const hi = mk('path', { d: th, stroke: '#D0703A', 'stroke-width': f1(r * .03), fill: 'none', 'stroke-linecap': 'round', transform: 'translate(-2,-3)' }, sc);
  mk('path', { d: `M${f1(x + r * .6)},${f1(y + ry * .75)} l2,${f1(h * .55)} q7,11 14,0 l1,${f1(-h * .55)}Z`, fill: K.sauce }, sc);
  const hi2 = mk('circle', { cx: f1(x - r * .2), cy: f1(y - ry * .15), r: f1(r * .04), fill: '#fff' }, sc);
  const st = { g, top: [x, y], r, ry, h };
  st.cook = k => { vis(topCk, k); vis(sideCk, k); vis(tex, k); vis(topRaw, 1 - k * .999); vis(sideRaw, 1 - k * .999); };
  st.sauce = k => vis(sc, k);
  st.glint = t => { hi.setAttribute('opacity', f1(.5 + .3 * Math.sin(t * 2.2 + x))); hi2.setAttribute('opacity', f1(.35 + .45 * Math.sin(t * 3.1 + y))); };
  st.cook(o.cook ?? 1); st.sauce(o.sauce ?? 0);
  return st;
}

// MEDALLÓN PARTIDO, de frente: costra fina e irregular arriba y abajo, interior rosado con degradado (claro en el centro,
// gris tostado hacia el borde), fibras finas y una gota de jugo. dry(k): de jugoso a seco (gris, encogido, sin jugo).
function partido(parent, x, y, r, o = {}) {
  const g = G(parent), ry = r * .4, H = o.h ?? r * .5;
  mk('ellipse', { cx: f1(x), cy: f1(y + H + 8), rx: f1(r * 1.05), ry: f1(ry * .5), fill: 'rgba(0,0,0,.35)' }, g);
  const back = mk('path', { fill: 'url(#gCrust)' }, g);
  const backTex = G(g);
  const pores = [...Array(14)].map(() => ({ el: mk('circle', { r: f1(1.5 + rnd() * 3), fill: rnd() < .7 ? '#2E1205' : '#E0A35C', opacity: .75 }, backTex), a: rnd(), b: rnd() }));
  const face = mk('rect', { fill: 'url(#gPinkR)' }, g), faceDry = mk('rect', { fill: 'url(#gGray)', opacity: 0 }, g);
  const edgeL = mk('rect', { fill: 'url(#gToastL)' }, g), edgeR = mk('rect', { fill: 'url(#gToastR)' }, g);
  const cT = mk('path', { fill: K.crust }, g), cB = mk('path', { fill: K.crust }, g);
  const fib = G(g, { opacity: .16 });
  const fl = [...Array(9)].map(() => mk('path', { stroke: '#9c4a3c', 'stroke-width': 2, fill: 'none' }, fib));
  const juice = mk('path', { fill: 'rgba(255,214,196,.85)' }, g), juiceHi = mk('circle', { fill: '#fff' }, g);
  const thread = mk('path', { stroke: K.sauce, fill: 'none', 'stroke-linecap': 'round' }, g);
  const st = { g };
  st.dry = (k, t = 0) => {
    const h = H * lerp(1, .74, k), w = r * lerp(1, .9, k), top = y + (H - h);
    back.setAttribute('d', `M${f1(x - w)},${f1(top)} A${f1(w)},${f1(ry)} 0 0 1 ${f1(x + w)},${f1(top)}Z`);
    pores.forEach(q => { const xx = x - w * .9 + q.a * w * 1.8, lim = ry * Math.sqrt(Math.max(0, 1 - ((xx - x) / w) ** 2)); q.el.setAttribute('cx', f1(xx)); q.el.setAttribute('cy', f1(top - q.b * lim * .9)); });
    for (const el of [face, faceDry]) { el.setAttribute('x', f1(x - w)); el.setAttribute('y', f1(top)); el.setAttribute('width', f1(2 * w)); el.setAttribute('height', f1(h)); }
    edgeL.setAttribute('x', f1(x - w)); edgeL.setAttribute('y', f1(top)); edgeL.setAttribute('width', f1(w * .22)); edgeL.setAttribute('height', f1(h));
    edgeR.setAttribute('x', f1(x + w * .78)); edgeR.setAttribute('y', f1(top)); edgeR.setAttribute('width', f1(w * .22)); edgeR.setAttribute('height', f1(h));
    vis(faceDry, k); vis(edgeL, 1 - k * .6); vis(edgeR, 1 - k * .6);
    const c = h * lerp(.09, .14, k);
    const wav = (yy, dir) => { let d = `M${f1(x - w)},${f1(yy)}`; for (let i = 0; i <= 10; i++) d += ` L${f1(x - w + i * w / 5)},${f1(yy + dir * c * (.6 + .5 * Math.sin(i * 1.7 + x)))}`; return d + ` L${f1(x + w)},${f1(yy)}Z`; };
    cT.setAttribute('d', wav(top, 1)); cB.setAttribute('d', wav(top + h, -1));
    fl.forEach((f, i) => { const xx = x - w * .85 + i * w * .21; f.setAttribute('d', `M${f1(xx)},${f1(top + c + 2)} q${f1(4 * Math.sin(i))},${f1((h - 2 * c) * .5)} 0,${f1(h - 2 * c - 4)}`); });
    // gota de jugo que asoma por el corte y resbala
    const jk = (t * .35) % 1, jx = x + w * .15, jy = top + h * .45 + jk * h * .35;
    juice.setAttribute('d', `M${f1(jx)},${f1(jy - 16)} C${f1(jx + 10)},${f1(jy - 4)} ${f1(jx + 11)},${f1(jy + 8)} ${f1(jx)},${f1(jy + 10)} C${f1(jx - 11)},${f1(jy + 8)} ${f1(jx - 10)},${f1(jy - 4)} ${f1(jx)},${f1(jy - 16)}Z`);
    juiceHi.setAttribute('cx', f1(jx - 3)); juiceHi.setAttribute('cy', f1(jy)); juiceHi.setAttribute('r', 3);
    vis(juice, 1 - k); vis(juiceHi, (1 - k) * .9);
    thread.setAttribute('d', `M${f1(x - w * .7)},${f1(top - ry * .3)} C${f1(x - w * .2)},${f1(top - ry * .9)} ${f1(x + w * .2)},${f1(top - ry * .1)} ${f1(x + w * .6)},${f1(top - ry * .55)}`);
    thread.setAttribute('stroke-width', f1(r * .1)); vis(thread, o.sauce ? 1 : 0);
  };
  st.dry(0);
  return st;
}

// PATATAS: gajos asados, con la piel tostada, la cara cortada dorada y bordes más oscuros (guarnición salada)
function patata(parent, x, y, s, rot = 0) {
  const g = G(parent, { transform: `translate(${f1(x)},${f1(y)}) rotate(${f1(rot)}) scale(${f1(s)})` });
  mk('ellipse', { cx: 0, cy: 22, rx: 62, ry: 15, fill: 'rgba(0,0,0,.3)' }, g);
  // lomo con piel
  mk('path', { d: 'M-60,6 C-56,34 52,36 62,4 L56,-6 C40,10 -40,12 -54,-4Z', fill: '#9A5E22' }, g);
  // cara cortada (media luna) dorada con borde tostado
  mk('path', { d: 'M-58,0 C-50,-40 50,-44 60,0 C40,12 -40,14 -58,0Z', fill: '#E3A445' }, g);
  mk('path', { d: 'M-40,-6 C-30,-30 30,-32 42,-6 C24,2 -22,3 -40,-6Z', fill: '#F6CF72' }, g);
  mk('path', { d: 'M-58,0 C-50,-40 50,-44 60,0', stroke: '#8A4E18', 'stroke-width': 5, fill: 'none', opacity: .8 }, g);
  for (let i = 0; i < 6; i++) mk('circle', { cx: f1(-34 + rnd() * 68), cy: f1(-22 + rnd() * 16), r: f1(1.5 + rnd() * 2), fill: rnd() < .5 ? '#8A4E18' : '#fff', opacity: .75 }, g);
  mk('ellipse', { cx: -10, cy: -20, rx: 14, ry: 4, fill: '#fff', opacity: .45 }, g);
  mk('circle', { cx: 18, cy: -12, r: 3, fill: K.herb }, g); mk('circle', { cx: -22, cy: -6, r: 2.5, fill: K.herbDk }, g);
  return g;
}

// PLATO blanco en tres cuartos, con su pozo y la salsa caoba en el fondo
function plato(parent, cx, cy, RX, RY) {
  const g = G(parent);
  mk('ellipse', { cx, cy: cy + RY * .2, rx: RX * 1.03, ry: RY * 1.05, fill: 'rgba(0,0,0,.45)' }, g);
  mk('ellipse', { cx, cy: cy + 14, rx: RX, ry: RY, fill: '#AEB8C1' }, g);
  mk('ellipse', { cx, cy, rx: RX, ry: RY, fill: 'url(#gPlate)' }, g);
  mk('ellipse', { cx, cy: cy + 6, rx: RX * .76, ry: RY * .72, fill: 'url(#gWell)' }, g);
  mk('ellipse', { cx, cy: cy + 4, rx: RX * .76, ry: RY * .72, fill: 'none', stroke: 'rgba(120,135,150,.35)', 'stroke-width': 4 }, g);
  const pool = mk('path', { d: `M${cx - RX * .66},${cy + 10} C${cx - RX * .7},${cy - RY * .45} ${cx + RX * .6},${cy - RY * .55} ${cx + RX * .68},${cy + 6} C${cx + RX * .72},${cy + RY * .55} ${cx - RX * .55},${cy + RY * .62} ${cx - RX * .66},${cy + 10}Z`, fill: 'url(#gSauce)' }, g);
  const poolHi = mk('ellipse', { cx: cx + RX * .3, cy: cy + RY * .3, rx: RX * .16, ry: RY * .06, fill: '#fff', opacity: .35 }, g);
  mk('path', { d: `M${cx - RX * .55},${cy + RY * .35} q${RX * .2},${RY * .14} ${RX * .45},${RY * .1}`, stroke: '#fff', 'stroke-width': 6, fill: 'none', opacity: .3, 'stroke-linecap': 'round' }, g);
  return { g, food: G(g), pool, poolHi };
}

// SARTÉN de hierro en tres cuartos, mango a la derecha
function sarten(parent, cx, cy, RX, RY, o = {}) {
  const g = G(parent), D = o.depth ?? 70;
  mk('ellipse', { cx, cy: cy + D + 20, rx: RX * 1.02, ry: RY * .9, fill: 'rgba(0,0,0,.45)' }, g);
  const ang = o.handle ?? -12;
  const hd = G(g, { transform: `rotate(${ang} ${cx + RX - 10} ${cy + D * .4})` });
  mk('rect', { x: cx + RX - 30, y: cy + D * .4 - 22, width: 200, height: 44, rx: 22, fill: K.ironDk }, hd);
  mk('rect', { x: cx + RX + 50, y: cy + D * .4 - 26, width: 120, height: 52, rx: 26, fill: '#3a2a1e' }, hd);
  mk('path', { d: `M${cx - RX},${cy} L${cx - RX * .9},${cy + D} A${RX * .9},${RY * .9} 0 0 0 ${cx + RX * .9},${cy + D} L${cx + RX},${cy}Z`, fill: 'url(#gIron)' }, g);
  mk('ellipse', { cx, cy, rx: RX, ry: RY, fill: K.ironLt }, g);
  mk('ellipse', { cx, cy: cy + 8, rx: RX * .93, ry: RY * .86, fill: 'url(#gPanIn)' }, g);
  return { g, food: G(g), cx, cy, RX, RY };
}

// LLAMAS del fogón (debajo de la sartén)
function llamas(parent, cx, cy, w, n = 9) {
  const g = G(parent);
  const ff = [...Array(n)].map((_, i) => ({ el: mk('path', { fill: 'url(#gFlame)' }, g), x: cx - w / 2 + w * (i + .5) / n, ph: rnd() * 6 }));
  return { g, draw: (t, k = 1) => ff.forEach(f => { const hh = (40 + 26 * Math.sin(t * 9 + f.ph) + 14 * Math.sin(t * 15 + f.ph * 2)) * k, ww = 22; f.el.setAttribute('d', `M${f1(f.x - ww)},${cy} Q${f1(f.x - ww * .6)},${f1(cy - hh * .6)} ${f1(f.x + Math.sin(t * 7 + f.ph) * 8)},${f1(cy - hh)} Q${f1(f.x + ww * .6)},${f1(cy - hh * .6)} ${f1(f.x + ww)},${cy}Z`); }) };
}

function cuchara(parent, s = 1) {
  const g = G(parent);
  mk('path', { d: `M0,0 L${170 * s},${-150 * s}`, stroke: 'url(#gSteel)', 'stroke-width': 22 * s, 'stroke-linecap': 'round' }, g);
  mk('ellipse', { cx: 0, cy: 0, rx: 70 * s, ry: 44 * s, fill: 'url(#gSpoon)', transform: 'rotate(-20)' }, g);
  const load = mk('ellipse', { cx: -4 * s, cy: 2 * s, rx: 56 * s, ry: 30 * s, fill: 'url(#gSauce)', transform: 'rotate(-20)' }, g);
  mk('ellipse', { cx: -22 * s, cy: -8 * s, rx: 18 * s, ry: 7 * s, fill: '#fff', opacity: .6, transform: 'rotate(-20)' }, g);
  return { g, load };
}

function romero(parent, x, y, s = 1, rot = 0) {
  const g = G(parent, { transform: `translate(${x},${y}) rotate(${rot}) scale(${s})` });
  mk('path', { d: 'M0,0 C40,-10 90,-14 150,-8', stroke: '#6B5A32', 'stroke-width': 5, fill: 'none' }, g);
  for (let i = 0; i < 11; i++) { const xx = 12 + i * 12.5; mk('ellipse', { cx: xx, cy: -6 - i * .2 - 10, rx: 4, ry: 13, fill: i % 2 ? K.herb : K.herbDk, transform: `rotate(-30 ${xx} ${-14 - i * .2})` }, g); mk('ellipse', { cx: xx + 5, cy: -2 - i * .2 + 6, rx: 4, ry: 12, fill: i % 2 ? K.herbDk : K.herb, transform: `rotate(35 ${xx + 5} ${-2 - i * .2 + 6})` }, g); }
  return g;
}

const reloj = (parent, x, y, r) => {
  const g = G(parent, { transform: `translate(${x},${y})` });
  mk('circle', { r: r + 10, fill: 'rgba(0,0,0,.35)', cy: 8 }, g);
  mk('circle', { r, fill: K.cream, stroke: K.amber, 'stroke-width': 10 }, g);
  for (let i = 0; i < 12; i++) mk('line', { x1: 0, y1: -r + 12, x2: 0, y2: -r + 26, stroke: '#3a2a1e', 'stroke-width': 5, transform: `rotate(${i * 30})` }, g);
  const arc = mk('path', { fill: 'rgba(242,182,90,.55)' }, g);
  const hand = mk('line', { x1: 0, y1: 0, x2: 0, y2: -r + 34, stroke: '#7A1E2C', 'stroke-width': 9, 'stroke-linecap': 'round' }, g);
  mk('circle', { r: 10, fill: '#7A1E2C' }, g);
  const txt = mk('text', { y: r + 66, 'text-anchor': 'middle', 'font-family': 'Inter', 'font-weight': 800, 'font-size': 56, fill: K.cream }, g);
  return { g, set: (frac, label) => {
    const a = frac * Math.PI * 2, R0 = r - 30;
    arc.setAttribute('d', frac > .001 ? `M0,0 L0,${-R0} A${R0},${R0} 0 ${frac > .5 ? 1 : 0} 1 ${f1(Math.sin(a) * R0)},${f1(-Math.cos(a) * R0)}Z` : '');
    hand.setAttribute('transform', `rotate(${f1(frac * 360)})`); txt.textContent = label;
  } };
};

const marca = (parent, x, y, ok) => {
  const g = G(parent, { transform: `translate(${x},${y})` });
  mk('circle', { r: 64, fill: ok ? '#3FA34D' : '#D8322A' }, g);
  mk('path', { d: ok ? 'M-28,2 L-8,24 L30,-22' : 'M-24,-24 L24,24 M24,-24 L-24,24', stroke: '#fff', 'stroke-width': 16, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' }, g);
  return g;
};

const vapor = (parent, n = 3) => [...Array(n)].map(() => mk('path', { fill: 'none', stroke: 'rgba(255,255,255,.28)', 'stroke-width': 14, 'stroke-linecap': 'round' }, parent));
const vaporDraw = (paths, xs, base, t, h = 200) => paths.forEach((pp, i) => { pp.setAttribute('d', steamD(xs[i], base, i, t + i * .7, h)); pp.setAttribute('opacity', f1(.55 + .35 * Math.sin(t * 1.3 + i))); });

// ================= ilustraciones =================
// PLATO PROTAGONISTA (gancho y cierre): medallones sellados con la salsa caoba brillante, uno partido con el interior
// rosado a la vista; en el gancho la cuchara ya está napando desde el fotograma 0 y a 2,6 s hay corte duro al primer plano.
ILL.plato = (box, o) => {
  const hook = o.mode === 'hook', svg = page(box, DEFS);
  const cx = 540, cy = hook ? 1160 : 1170, RX = hook ? 470 : 440, RY = hook ? 205 : 190;
  const root = G(svg), zoom = G(root);
  const cpid = 'cl' + (++uid), cp = mk('clipPath', { id: cpid }, svg.querySelector('defs'));
  mk('rect', { x: 60, y: 640, width: 960, height: 840, rx: 48 }, cp);
  const frame = mk('rect', { x: 60, y: 640, width: 960, height: 840, rx: 48, fill: 'none', stroke: 'rgba(255,246,236,.85)', 'stroke-width': 6 }, svg);
  const P = plato(zoom, cx, cy, RX, RY);
  romero(P.food, cx - RX * .78, cy - RY * .1, 1.15, -18);
  const sc = hook ? 1 : .95;
  // patatas detrás a la izquierda y delante a la derecha (guarnición salada: «segundo plato»)
  [[-310, -55, 1.1, -14], [-300, 10, 1.05, 12]].forEach(([dx, dy, s2, rr]) => patata(P.food, cx + dx * sc, cy + dy * sc, s2 * sc, rr));
  const meds = [
    medallon(P.food, cx - 120 * sc, cy - 110 * sc, 118 * sc, { sauce: 1 }),
    medallon(P.food, cx + 120 * sc, cy - 118 * sc, 118 * sc, { sauce: 1 }),
    medallon(P.food, cx - 150 * sc, cy + 30 * sc, 124 * sc, { sauce: 1 })
  ];
  const cut = partido(P.food, cx + 130 * sc, cy - 20 * sc, 130 * sc, { sauce: true, h: 74 * sc });
  [[290, 70, 1.15, 10], [340, 5, 1.0, -16]].forEach(([dx, dy, s2, rr]) => patata(P.food, cx + dx * sc, cy + dy * sc, s2 * sc, rr));
  // brillos que parpadean sobre la salsa del plato
  const spk = [[cx - 290, cy + 70], [cx + 360, cy - 30], [cx - 20, cy + 135]].map(([x, y]) => mk('ellipse', { cx: x, cy: y, rx: 18, ry: 6, fill: '#fff' }, P.food));
  const steam = vapor(zoom, 3);
  // cuchara que napa desde arriba a la derecha (solo en el gancho)
  const pourG = G(zoom), sp = cuchara(G(pourG), 1.1);
  const ribbon = mk('path', { fill: 'none', stroke: K.sauce, 'stroke-linecap': 'round' }, pourG);
  const ribHi = mk('path', { fill: 'none', stroke: '#C2552A', 'stroke-width': 4, 'stroke-linecap': 'round', opacity: .8 }, pourG);
  const blobs = [0, 1, 2].map(() => mk('ellipse', { fill: K.sauce }, pourG));
  return (lt, D, t) => {
    // gancho en tres planos: general (0–0,9 s) → medio sobre los medallones (0,9–2,0 s) → primer plano del partido (2,0 s+)
    const close = hook && lt >= 2.0, mid = hook && lt >= .9 && !close;
    vis(frame, close || mid ? 1 : 0);
    if (close) { root.setAttribute('clip-path', `url(#${cpid})`); const zs = lerp(1.72, 1.85, p(lt, 2.0, 3.3)); zoom.setAttribute('transform', `translate(540,1060) scale(${f1(zs * 100) / 100}) translate(${-(cx + 130)},${-(cy - 5)})`); }
    else if (mid) { root.setAttribute('clip-path', `url(#${cpid})`); const zs = lerp(1.32, 1.4, p(lt, .9, 1.1)); zoom.setAttribute('transform', `translate(540,1080) scale(${f1(zs * 100) / 100}) translate(${-(cx - 20)},${-(cy - 80)})`); }
    else if (hook) { root.removeAttribute('clip-path'); zoomT(zoom, cx, cy, lerp(.97, 1.04, eInOut(p(lt, 0, .9)))); }
    else { appear(root, lt, false); zoomT(zoom, cx, cy, lerp(1, 1.03, p(lt, 0, D))); }
    meds.forEach(m => m.glint(t)); cut.dry(0, t);
    spk.forEach((s, i) => s.setAttribute('opacity', f1(.25 + .45 * (Math.sin(t * 2.6 + i * 2) + 1) / 2)));
    vaporDraw(steam, [cx - 130, cx + 120, cx + 160], cy - 180, t, hook ? 260 : 200);
    // cuchara: en el gancho vierte un hilo de salsa sobre el medallón del centro; en el primer plano, sobre el partido
    vis(pourG, hook ? 1 : 0);
    if (hook) {
      const sx = close ? cx + 240 : cx + 195, sy = close ? cy - 300 : cy - 380;
      sp.g.setAttribute('transform', `translate(${f1(sx + Math.sin(t * 1.5) * 8)},${f1(sy)}) rotate(${f1(28 + Math.sin(t * 2) * 3)})`);
      const ex = close ? cx + 140 : cx + 110, ey = close ? cy - 45 : cy - 125, w = 13 + 3 * Math.sin(t * 6);
      const d = `M${f1(sx - 40)},${f1(sy + 30)} C${f1(sx - 60)},${f1(sy + 90)} ${f1(ex + 10)},${f1(ey - 120)} ${f1(ex)},${f1(ey)}`;
      ribbon.setAttribute('d', d); ribbon.setAttribute('stroke-width', f1(w)); ribHi.setAttribute('d', d);
      blobs.forEach((b, i) => { const kk = (t * 1.3 + i / 3) % 1; b.setAttribute('cx', f1(ex + Math.cos(i * 2.1) * kk * 40)); b.setAttribute('cy', f1(ey + 6 + kk * 10)); b.setAttribute('rx', f1(10 * (1 - kk) + 4)); b.setAttribute('ry', f1(6 * (1 - kk) + 2)); });
    }
  };
};

// EL ERROR: el medallón partido se queda en la sartén y se pasa: el interior pasa de rosado a gris, encoge y suelta el jugo
ILL.seco = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const S = sarten(root, 500, 1150, 360, 140, { depth: 66 });
  const fl = llamas(root, 500, 1290, 520); root.insertBefore(fl.g, S.g);
  const m = partido(S.food, 500, 1020, 190, { h: 140 });
  const jugo = [...Array(7)].map(() => mk('ellipse', { rx: 9, ry: 13, fill: '#E7B08F' }, root));
  const steam = vapor(root, 3);
  const rj = reloj(root, 860, 840, 70);
  const x = marca(G(root), 190, 860, false);
  return (lt, D, t) => {
    appear(root, lt, false); fl.draw(t);
    const k = eInOut(p(lt, D * .1, D * .6)); m.dry(k, t);
    rj.set(k * .8, '');
    jugo.forEach((j, i) => { const kk = (t * .9 + i / 7) % 1, on = p(lt, D * .15, .3) * (1 - p(lt, D * .7, .3)); j.setAttribute('cx', f1(360 + i * 46 + Math.sin(i) * 10)); j.setAttribute('cy', f1(1090 + kk * 60)); vis(j, on * (1 - kk)); });
    vaporDraw(steam, [380, 500, 620], 1000, t, 180 * (.4 + k));
    const km = eBack(p(lt, D * .72, .45)); vis(x, p(lt, D * .72, .2)); x.setAttribute('transform', `translate(190,860) scale(${f1(Math.max(.01, km))})`);
  };
};

// MEDALLONES GRUESOS: el cuchillo corta la pieza de solomillo en cuatro medallones que se separan; regla de 2–3 cm
ILL.tabla = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  mk('ellipse', { cx: 540, cy: 1350, rx: 460, ry: 46, fill: 'rgba(0,0,0,.4)' }, root);
  mk('path', { d: 'M90,1110 L990,1110 L1010,1310 L70,1310Z', fill: 'url(#gWood)' }, root);
  mk('path', { d: 'M70,1310 L1010,1310 L1010,1340 L70,1340Z', fill: K.woodDk }, root);
  for (let i = 0; i < 5; i++) mk('path', { d: `M${120 + i * 10},${1140 + i * 34} L${960 - i * 6},${1140 + i * 34}`, stroke: 'rgba(120,80,40,.25)', 'stroke-width': 3 }, root);
  // la pieza entera (lo que queda sin cortar) a la izquierda
  const log = G(root);
  const logBody = mk('path', { fill: 'url(#gLog)' }, log);
  const logEnd = mk('ellipse', { fill: 'url(#gRaw)' }, log);
  const silver = mk('path', { stroke: 'rgba(255,255,255,.55)', 'stroke-width': 5, fill: 'none' }, log);
  // los medallones crudos que salen
  const ms = [0, 1, 2, 3].map(i => medallon(root, 0, 0, 92, { cook: 0, h: 62 }));
  const knife = G(root);
  mk('path', { d: 'M0,0 L26,0 L26,250 Q13,300 0,250Z', fill: 'url(#gSteel)' }, knife);
  mk('rect', { x: -6, y: -150, width: 38, height: 150, rx: 14, fill: '#2b1d14' }, knife);
  // regla
  const rule = G(root);
  mk('rect', { x: 0, y: 0, width: 230, height: 40, rx: 8, fill: '#F2E3B6' }, rule);
  for (let i = 0; i <= 10; i++) mk('line', { x1: i * 22 + 5, y1: 0, x2: i * 22 + 5, y2: i % 5 ? 14 : 26, stroke: '#4a3a1a', 'stroke-width': 3 }, rule);
  return (lt, D, t) => {
    appear(root, lt, false);
    const cuts = [.18, .35, .52, .69].map(a => p(lt, D * a, D * .12));
    const n = cuts.reduce((s, c) => s + (c > 0 ? 1 : 0), 0);
    const L = 560 - n * 70, x0 = 130, y0 = 1130;
    logBody.setAttribute('d', `M${x0},${y0 - 70} L${x0 + L},${y0 - 70} L${x0 + L},${y0 + 70} L${x0},${y0 + 70} Q${x0 - 60},${y0} ${x0},${y0 - 70}Z`);
    logEnd.setAttribute('cx', x0 + L); logEnd.setAttribute('cy', y0); logEnd.setAttribute('rx', 34); logEnd.setAttribute('ry', 70);
    silver.setAttribute('d', `M${x0 + 20},${y0 - 40} q${L * .3},-14 ${L * .7},4`);
    ms.forEach((m, i) => {
      const c = cuts[i], e = eOut(c);
      const tx = lerp(x0 + 560 - (i + 1) * 70 + 35, 560 + i * 115, e), ty = lerp(y0 - 100, 1140 + (i % 2) * 40 - 60, e);
      vis(m.g, c > 0 ? 1 : 0);
      m.g.setAttribute('transform', `translate(${f1(tx)},${f1(ty)}) scale(${f1(lerp(.6, 1, e))})`);
    });
    const ci = cuts.findIndex(c => c > 0 && c < 1), kx = x0 + L - 10;
    const kd = ci >= 0 ? Math.sin(cuts[ci] * Math.PI) : 0;
    knife.setAttribute('transform', `translate(${f1(ci >= 0 ? x0 + 560 - (ci + 1) * 70 + 70 : kx + 40)},${f1(860 + kd * 140)})`);
    vis(rule, p(lt, D * .8, .3)); rule.setAttribute('transform', `translate(600,${f1(1250 - eBack(p(lt, D * .8, .4)) * 20)})`);
  };
};

// EL TRUCO: cuatro medallones a fuego fuerte, se doran, se les da la vuelta y salen de la sartén en cuanto están dorados
ILL.sellar = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const S = sarten(root, 470, 1130, 360, 140, { depth: 66 });
  const fl = llamas(root, 470, 1272, 560, 11); root.insertBefore(fl.g, S.g);
  const pos = [[340, 1070], [580, 1065], [380, 1175], [610, 1172]];
  const ms = pos.map(([x, y]) => medallon(S.food, x, y, 92, { cook: 0, h: 58 }));
  const bub = [...Array(16)].map(() => mk('circle', { r: 5, fill: 'rgba(255,240,200,.7)' }, S.food));
  // plato pequeño de espera a la derecha, arriba
  const wait = G(root);
  mk('ellipse', { cx: 860, cy: 860, rx: 150, ry: 54, fill: 'url(#gPlate)' }, wait);
  mk('ellipse', { cx: 860, cy: 862, rx: 112, ry: 38, fill: 'url(#gWell)' }, wait);
  const arrow = mk('path', { d: 'M650,960 Q720,870 760,860', stroke: K.amber, 'stroke-width': 12, fill: 'none', 'stroke-linecap': 'round', 'stroke-dasharray': '4 22' }, root);
  const ok = marca(G(root), 190, 860, true);
  return (lt, D, t) => {
    appear(root, lt, false); fl.draw(t, 1.2);
    const ck = eInOut(p(lt, D * .08, D * .4));
    vis(arrow, p(lt, D * .55, .2));
    ms.forEach((m, i) => {
      m.cook(ck);
      const fl1 = p(lt, D * (.5 + i * .02), .25), jump = eInOut(p(lt, D * (.62 + i * .05), D * .14));
      const [x, y] = pos[i], tx = lerp(0, 860 - x + (i - 1.5) * 34, jump), ty = lerp(0, 840 - y - (i % 2) * 14, jump) - Math.sin(jump * Math.PI) * 120 - Math.sin(fl1 * Math.PI) * 50;
      m.g.setAttribute('transform', `translate(${f1(x + tx)},${f1(y + ty)}) scale(${f1(lerp(1, .5, jump))}) translate(${-x},${-y})`);
    });
    bub.forEach((b, i) => { const kk = (t * 2 + i / 16) % 1, a = i * 2.4; b.setAttribute('cx', f1(470 + Math.cos(a) * 300 * ((i % 4 + 1) / 4))); b.setAttribute('cy', f1(1130 + Math.sin(a) * 100 * ((i % 4 + 1) / 4) - kk * 20)); vis(b, (1 - kk) * (1 - p(lt, D * .7, .3))); });
    const km = eBack(p(lt, D * .82, .45)); vis(ok, p(lt, D * .82, .2)); ok.setAttribute('transform', `translate(190,860) scale(${f1(Math.max(.01, km))})`);
  };
};

// SEGUIR: el plato de la próxima receta (una rodaja de redondo relleno, con su espiral y su bramante), quieto y con vapor
ILL.seguir = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const cx = 540, cy = 960, r = 230, ry = r * .5, h = 90;
  mk('ellipse', { cx, cy: cy + h + 60, rx: r * 1.4, ry: ry * .8, fill: 'rgba(0,0,0,.4)' }, root);
  mk('ellipse', { cx, cy: cy + h + 40, rx: r * 1.35, ry: ry * .85, fill: 'url(#gPlate)' }, root);
  mk('path', { d: `M${cx - r},${cy} L${cx - r},${cy + h} A${r},${ry} 0 0 0 ${cx + r},${cy + h} L${cx + r},${cy}Z`, fill: 'url(#gSide)' }, root);
  for (let i = 0; i < 3; i++) mk('path', { d: `M${cx - r * .7 + i * r * .7},${cy + ry * .85} l0,${h + 10}`, stroke: '#F2E3C6', 'stroke-width': 8 }, root);
  mk('ellipse', { cx, cy, rx: r, ry, fill: K.crust }, root);
  mk('ellipse', { cx, cy, rx: r * .93, ry: ry * .91, fill: 'url(#gRoll)' }, root);
  // espiral del relleno
  let d = '';
  for (let a = 0; a < Math.PI * 7; a += .12) { const rr = (a / (Math.PI * 7)) * r * .85; d += `${d ? 'L' : 'M'}${f1(cx + Math.cos(a) * rr)},${f1(cy + Math.sin(a) * rr * .5)}`; }
  mk('path', { d, stroke: '#8A3E26', 'stroke-width': 13, fill: 'none', 'stroke-linecap': 'round' }, root);
  mk('path', { d, stroke: '#D9A441', 'stroke-width': 4, fill: 'none', transform: 'translate(4,3)', opacity: .8 }, root);
  [[-80, -20, K.herb], [60, 30, '#C8402A'], [110, -40, K.herb], [-40, 50, '#C8402A'], [20, -60, '#D9A441']].forEach(([dx, dy, c]) => mk('ellipse', { cx: cx + dx, cy: cy + dy, rx: 14, ry: 8, fill: c }, root));
  mk('ellipse', { cx: cx - 60, cy: cy - 45, rx: 70, ry: 14, fill: '#fff', opacity: .3 }, root);
  const steam = vapor(root, 3);
  return (lt, D, t) => {
    appear(root, lt, false);
    vaporDraw(steam, [cx - 120, cx, cx + 120], cy - 70, t, 140);
  };
};

// LA MISMA SARTÉN: cebolla y dos ajos pochándose; un vaso de Pedro Ximénez se inclina y vierte el vino oscuro
ILL.vino = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const S = sarten(root, 470, 1170, 360, 140, { depth: 66 });
  const fl = llamas(root, 470, 1312, 440, 8); root.insertBefore(fl.g, S.g);
  const on = G(S.food);
  for (let i = 0; i < 38; i++) { const a = rnd() * 6.28, d = Math.sqrt(rnd()) * .8; mk('rect', { x: f1(470 + Math.cos(a) * 300 * d), y: f1(1175 + Math.sin(a) * 110 * d), width: 22, height: 14, rx: 4, fill: rnd() < .5 ? K.onion : K.onionDk, transform: `rotate(${f1(rnd() * 90)} ${f1(470 + Math.cos(a) * 300 * d)} ${f1(1175 + Math.sin(a) * 110 * d)})` }, on); }
  [[390, 1150], [560, 1190]].forEach(([x, y]) => { mk('ellipse', { cx: x, cy: y, rx: 34, ry: 22, fill: K.garlic }, on); mk('path', { d: `M${x - 26},${y} q26,-14 52,0`, stroke: '#E2D4A8', 'stroke-width': 4, fill: 'none' }, on); });
  const pool = mk('ellipse', { cx: 470, cy: 1180, fill: 'url(#gWine)' }, S.food);
  const poolHi = mk('ellipse', { cx: 400, cy: 1150, fill: '#fff' }, S.food);
  // vaso
  const glass = G(root), gIn = G(glass);
  const wineIn = mk('path', { fill: 'url(#gWine)' }, gIn);
  mk('path', { d: 'M-70,-150 L70,-150 L58,110 L-58,110Z', fill: 'url(#gGlass)', stroke: 'rgba(255,255,255,.7)', 'stroke-width': 5 }, glass);
  mk('line', { x1: -40, y1: -100, x2: -10, y2: -100, stroke: K.amber, 'stroke-width': 6 }, glass);
  const stream = mk('path', { fill: 'none', stroke: '#5A1210', 'stroke-linecap': 'round' }, root);
  return (lt, D, t) => {
    appear(root, lt, false); fl.draw(t, .7);
    const ang = lerp(0, -105, eInOut(p(lt, D * .38, D * .16))), pour = p(lt, D * .5, .2) * (1 - p(lt, D * .86, .15));
    const lvl = 1 - eInOut(p(lt, D * .5, D * .38));
    const gx = 820, gy = 900;
    glass.setAttribute('transform', `translate(${gx},${gy}) rotate(${f1(ang)})`);
    // el líquido del vaso se queda horizontal en pantalla (aprox.) y baja
    const top = lerp(110, -100, lvl);
    wineIn.setAttribute('d', `M${f1(-58 - (110 - top) * .045)},${f1(top)} L${f1(58 + (110 - top) * .045)},${f1(top)} L58,110 L-58,110Z`);
    vis(gIn, lvl > .02 ? 1 : 0);
    const a = ang * Math.PI / 180, lx = gx + (-70 * Math.cos(a) + 150 * Math.sin(a)), ly = gy + (-70 * Math.sin(a) - 150 * Math.cos(a));
    stream.setAttribute('d', `M${f1(lx)},${f1(ly)} Q${f1(lx - 30)},${f1(ly + 60)} ${f1(lx - 60)},1150`); stream.setAttribute('stroke-width', f1(16 + 3 * Math.sin(t * 9))); vis(stream, pour);
    const k = eInOut(p(lt, D * .52, D * .4));
    pool.setAttribute('rx', f1(300 * k + 1)); pool.setAttribute('ry', f1(110 * k + 1)); vis(pool, k * .92);
    poolHi.setAttribute('rx', f1(80 * k + 1)); poolHi.setAttribute('ry', f1(16 * k + 1)); vis(poolHi, k * .35);
  };
};

// REDUCE: el caldo entra, la batidora tritura y la salsa baja de nivel y oscurece hasta que la cuchara sale napada
ILL.reducir = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const S = sarten(root, 470, 1180, 360, 140, { depth: 66 });
  const fl = llamas(root, 470, 1322, 520, 10); root.insertBefore(fl.g, S.g);
  const sauce = mk('ellipse', { cx: 470, cy: 1190, fill: K.sauce }, S.food);
  const ring = mk('ellipse', { cx: 470, cy: 1190, rx: 318, ry: 118, fill: 'none', stroke: 'rgba(242,182,90,.7)', 'stroke-width': 5, 'stroke-dasharray': '14 12' }, S.food);
  const hi = mk('ellipse', { cx: 390, cy: 1160, fill: 'url(#gGloss)' }, S.food);
  const bub = [...Array(14)].map(() => mk('circle', { fill: 'none', stroke: 'rgba(255,220,180,.6)', 'stroke-width': 3 }, S.food));
  const jug = G(root);
  mk('path', { d: 'M-60,-90 L60,-90 L50,90 L-50,90Z', fill: 'rgba(255,255,255,.2)', stroke: 'rgba(255,255,255,.7)', 'stroke-width': 5 }, jug);
  mk('path', { d: 'M-50,-20 L50,-20 L46,86 L-46,86Z', fill: K.broth, opacity: .85 }, jug);
  const bStream = mk('path', { fill: 'none', stroke: K.broth, 'stroke-width': 14, 'stroke-linecap': 'round' }, root);
  const blender = G(root);
  mk('rect', { x: -34, y: -260, width: 68, height: 200, rx: 26, fill: '#E9ECEF' }, blender);
  mk('rect', { x: -14, y: -60, width: 28, height: 120, fill: 'url(#gSteel)' }, blender);
  mk('path', { d: 'M-46,60 L46,60 L36,100 L-36,100Z', fill: 'url(#gSteel)' }, blender);
  const sp = cuchara(G(root), 1.1);
  const drip = mk('ellipse', { rx: 9, ry: 14, fill: K.sauce }, root);
  return (lt, D, t) => {
    appear(root, lt, false); fl.draw(t);
    const red = eInOut(p(lt, D * .45, D * .45));
    const rx = lerp(316, 250, red), ry = lerp(116, 92, red);
    sauce.setAttribute('rx', f1(rx)); sauce.setAttribute('ry', f1(ry)); sauce.setAttribute('fill', hexMix('#7A3016', '#3E0E06', red));
    vis(ring, p(lt, D * .45, .3));
    hi.setAttribute('rx', f1(rx * .35)); hi.setAttribute('ry', f1(ry * .14)); vis(hi, .25 + red * .6);
    bub.forEach((b, i) => { const kk = (t * (1.4 - red * .6) + i / 14) % 1, a = i * 2.2, dd = ((i % 5) + 1) / 6; b.setAttribute('cx', f1(470 + Math.cos(a) * rx * dd)); b.setAttribute('cy', f1(1190 + Math.sin(a) * ry * dd)); b.setAttribute('r', f1(4 + kk * 12 * (1 - red * .4))); vis(b, 1 - kk); });
    // jarra de caldo (0,15–0,35)
    const jIn = p(lt, D * .12, .3) * (1 - p(lt, D * .36, .2)), jAng = lerp(0, -80, eInOut(p(lt, D * .15, D * .08)));
    jug.setAttribute('transform', `translate(820,880) rotate(${f1(jAng)})`); vis(jug, jIn);
    vis(bStream, p(lt, D * .2, .1) * (1 - p(lt, D * .33, .1))); bStream.setAttribute('d', 'M740,850 Q690,950 650,1160');
    // batidora (0,38–0,52)
    const bk = p(lt, D * .36, .25) * (1 - p(lt, D * .52, .2));
    vis(blender, bk); blender.setAttribute('transform', `translate(${f1(470 + Math.sin(t * 30) * 4 * bk)},${f1(lerp(860, 1060, bk))})`);
    // cuchara napada (desde 0,78)
    const sk = eOut(p(lt, D * .76, D * .2));
    vis(sp.g, sk); sp.g.setAttribute('transform', `translate(${f1(800)},${f1(lerp(1060, 900, sk))}) rotate(-10)`);
    const dk = (t * .7) % 1; vis(drip, sk > .9 ? 1 - dk : 0); drip.setAttribute('cx', 770); drip.setAttribute('cy', f1(930 + dk * 120));
  };
};

// 3–4 MIN EN LA SALSA: los medallones sellados vuelven a la salsa brillante; se riegan con la cuchara y corre el reloj
ILL.vuelta = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const S = sarten(root, 450, 1180, 360, 140, { depth: 66 });
  const fl = llamas(root, 450, 1322, 420, 8); root.insertBefore(fl.g, S.g);
  mk('ellipse', { cx: 450, cy: 1190, rx: 300, ry: 108, fill: 'url(#gSauce)' }, S.food);
  const pos = [[320, 1130], [560, 1125], [360, 1230], [590, 1225]];
  const ms = pos.map(([x, y]) => medallon(S.food, x, y, 90, { cook: 1, h: 56 }));
  const bub = [...Array(10)].map(() => mk('circle', { fill: 'none', stroke: 'rgba(255,220,180,.55)', 'stroke-width': 3 }, S.food));
  const rj = reloj(root, 860, 830, 80);
  return (lt, D, t) => {
    appear(root, lt, false); fl.draw(t, .6);
    ms.forEach((m, i) => {
      const k = eBack(p(lt, D * (.08 + i * .07), D * .2)), [x, y] = pos[i];
      m.g.setAttribute('transform', `translate(0,${f1(lerp(-260, 0, k))})`); vis(m.g, p(lt, D * (.08 + i * .07), .1));
      m.sauce(eInOut(p(lt, D * (.45 + i * .06), D * .2))); m.glint(t);
    });
    bub.forEach((b, i) => { const kk = (t * .9 + i / 10) % 1, a = i * 2.6; b.setAttribute('cx', f1(450 + Math.cos(a) * 250)); b.setAttribute('cy', f1(1190 + Math.sin(a) * 85)); b.setAttribute('r', f1(4 + kk * 9)); vis(b, 1 - kk); });
    const c = eInOut(p(lt, D * .2, D * .65)), mins = Math.min(4, Math.floor(c * 4.0001));
    rj.set(c * 4 / 60 * 6, `${mins} min`);
  };
};
