// Extra 24 · Salsa del asado — ilustraciones, escenas y fondo propios.
// Se ejecuta dentro de engine.html (helpers: mk, div, pop, p, lerp, eBack, eOut, eInOut, clamp, rnd, hexMix, steamD, md, chipHTML, ILL, SCENES…).
// Todo se dibuja en coordenadas de página (1080×1920). En los pasos, las ilustraciones quedan entre y≈700
// (debajo de títulos y chips) e y≈1400 (encima de los subtítulos). Nada animado cruza un texto, y lo que no se
// usa se oculta con opacidad 0 dentro del cuadro: nunca se aparca nada fuera de él (todo entre x≈70 y x≈1010).

const f1 = n => (+n).toFixed(1);
const page = (box, defs = '') => {
  box.innerHTML = `<svg viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden"><defs>${defs}</defs></svg>`;
  return box.firstChild;
};
const G = (parent, attrs = {}) => mk('g', attrs, parent);
const appear = (g, lt, instant) => {
  if (instant) { g.setAttribute('opacity', 1); return; }
  g.setAttribute('opacity', f1(clamp(p(lt, 0, .25))));
  g.setAttribute('transform', `translate(0,${f1((1 - eBack(p(lt, 0, .55))) * 70)})`);
};
const vis = (el, on) => el.setAttribute('opacity', on > 0 ? f1(Math.min(1, on)) : 0);
const zoomAt = (g, cx, cy, k) => g.setAttribute('transform', `translate(${cx},${cy}) scale(${(Math.round(k * 1000) / 1000)}) translate(${-cx},${-cy})`);

// ---- colores ----
const K = {
  gravy: '#7A3814', gravyLight: '#A4561F', gravyGloss: '#C9782E', fond: '#4A1F09', fond2: '#6E3112',
  fat: '#E8C25A', fatDark: '#C99B32', broth: '#D9A24E', wine: '#E9D58C', meat: '#8E3F22', crust: '#5C2410',
  meatIn: '#D58C6C', meatPink: '#E3A08A', plate: '#F4ECDF', plateRim: '#E2D6C3', steel: '#9AA1A8', steelDark: '#4F555B',
  wood: '#B98551', woodDark: '#6d4522', leaf: '#5E8C3A', leafDark: '#3D6625', butter: '#F7DA74', cream: '#FFF1DF',
  flame: '#5AA9FF', flameIn: '#CFE6FF', red: '#B5462A'
};
const DEFS = `
<linearGradient id="gSteel" x1="0" x2="1"><stop offset="0" stop-color="#5f666d"/><stop offset=".3" stop-color="#b9c0c6"/><stop offset=".55" stop-color="#dfe4e8"/><stop offset="1" stop-color="#6b7279"/></linearGradient>
<linearGradient id="gSteelV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9cfd5"/><stop offset="1" stop-color="#5a6168"/></linearGradient>
<linearGradient id="gGlass" x1="0" x2="1"><stop offset="0" stop-color="rgba(220,235,245,.30)"/><stop offset=".2" stop-color="rgba(255,255,255,.10)"/><stop offset=".8" stop-color="rgba(255,255,255,.07)"/><stop offset="1" stop-color="rgba(220,235,245,.30)"/></linearGradient>
<linearGradient id="gJuice" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8A4318"/><stop offset="1" stop-color="#4E200A"/></linearGradient>
<linearGradient id="gFat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgba(246,214,110,.95)"/><stop offset="1" stop-color="rgba(214,168,60,.9)"/></linearGradient>
<radialGradient id="gMeat" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="${K.meatPink}"/><stop offset=".72" stop-color="${K.meatIn}"/><stop offset="1" stop-color="${K.crust}"/></radialGradient>
<radialGradient id="gRoast" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#B5622F"/><stop offset=".6" stop-color="${K.meat}"/><stop offset="1" stop-color="${K.crust}"/></radialGradient>`;

// ---- fondo: motas cálidas muy tenues que suben, siempre dentro del cuadro y detrás de todo ----
(() => {
  const DECO = document.getElementById('deco');
  const vv = [...Array(9)].map(() => { const r = 80 + rnd() * 100; return { d: div('mota', null, `width:${r * 2}px;height:${r * 2}px`, DECO), x: 270 + rnd() * 540, r, v: 20 + rnd() * 20, ph: rnd() * 2000 }; });
  window.ON_RENDER = t => {
    for (const b of vv) {
      const k = ((t * b.v + b.ph) % 1200) / 1200, y = lerp(1500, 300, k);
      b.d.style.transform = `translate(${f1(b.x - b.r + Math.sin(t * .5 + b.ph) * 30)}px,${f1(y - b.r)}px)`;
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
  add(md(s.title), 'c title', 'top:262px;padding:0 50px;font-size:108px', { at: .05, dy: 60 });
  const cw = add('', 'chips', 'left:50px;right:50px;top:516px', { at: 0, raw: true });
  const ch = div('chip cta', chipHTML(s.chip), null, cw); anims.push([ch, { at: .3, scale: .6, dy: 20 }]);
  add(md(s.sub), 'c sub', 'top:632px;padding:0 70px', { at: .5 });
};

// ---- piezas ----
const estrella = 'M0,-22 L5,-5 L22,0 L5,5 L0,22 L-5,5 L-22,0 L-5,-5Z';
const sparkles = (parent, pts) => pts.map(([x, y], i) => ({ g: mk('path', { d: estrella, fill: '#FFE3B8' }, G(parent)), x, y, i }));
const twinkle = (sp, t, on = 1) => sp.forEach(s => { const k = .5 + .5 * Math.sin(t * 3 + s.i * 1.7); s.g.setAttribute('transform', `translate(${s.x},${s.y}) scale(${f1(.4 + k * .8)}) rotate(${f1(t * 40)})`); s.g.setAttribute('opacity', f1(k * .9 * on)); });
// chorro ondulado de (x1,y1) a (x2,y2)
const streamD = (x1, y1, x2, y2, t, amp = 5) => { let d = `M${f1(x1)},${f1(y1)}`; for (let i = 1; i <= 12; i++) { const k = i / 12; d += ` L${f1(lerp(x1, x2, k) + Math.sin(k * 9 - t * 14) * amp * k)},${f1(lerp(y1, y2, k))}`; } return d; };
// cuchara de madera: cabeza en (0,0), mango hacia arriba a la derecha
const cucharaMadera = parent => {
  const g = G(parent);
  g.innerHTML = `<path d="M18,-30 L160,-235" stroke="${K.woodDark}" stroke-width="26" stroke-linecap="round"/><path d="M18,-30 L160,-235" stroke="${K.wood}" stroke-width="18" stroke-linecap="round"/><ellipse cx="0" cy="0" rx="54" ry="34" transform="rotate(-35)" fill="${K.wood}" stroke="${K.woodDark}" stroke-width="5"/><ellipse cx="-6" cy="4" rx="34" ry="18" transform="rotate(-35)" fill="#a5733f" opacity=".6"/>`;
  return g;
};
// cuchara metálica: cazoleta en (0,0), mango hacia arriba a la derecha
const cucharaMetal = parent => {
  const g = G(parent);
  g.innerHTML = `<path d="M22,-14 L190,-150" stroke="${K.steelDark}" stroke-width="20" stroke-linecap="round"/><path d="M22,-14 L190,-150" stroke="#cfd5da" stroke-width="12" stroke-linecap="round"/><ellipse cx="0" cy="0" rx="46" ry="24" fill="url(#gSteel)" stroke="${K.steelDark}" stroke-width="4"/>`;
  const fill = mk('ellipse', { cx: 0, cy: 2, rx: 36, ry: 16, fill: K.fat, opacity: 0 }, g);
  return { g, fill };
};
// llamas de fogón (azules) centradas en (cx, y), ancho w
const llamas = (parent, cx, y, w, n = 9) => [...Array(n)].map((_, i) => {
  const x = cx - w / 2 + (i + .5) * w / n;
  const g = G(parent, { transform: `translate(${f1(x)},${y})` });
  const o = mk('path', { fill: K.flame, opacity: .9 }, g), iN = mk('path', { fill: K.flameIn, opacity: .9 }, g);
  return { g, o, iN, ph: rnd() * 6 };
});
const flameSet = (fl, t, k) => fl.forEach(f => { const h = (34 + 10 * Math.sin(t * 13 + f.ph)) * k; f.o.setAttribute('d', `M-13,0 Q-12,${f1(-h * .6)} 0,${f1(-h)} Q12,${f1(-h * .6)} 13,0Z`); f.iN.setAttribute('d', `M-6,0 Q-6,${f1(-h * .35)} 0,${f1(-h * .55)} Q6,${f1(-h * .35)} 6,0Z`); vis(f.g, k > .03 ? 1 : 0); });

// ---- PLATO con lonchas de asado y la salsera que vierte. Modos: hook, fin ----
ILL.plato = (box, o) => {
  const hook = o.mode === 'hook', svg = page(box, DEFS), defs = svg.querySelector('defs');
  const cx = 540, cy = hook ? 1150 : 1160;
  const root = G(svg), zoom = G(root);
  // vapor detrás
  const steam = G(zoom), st = [0, 1, 2, 3].map(() => mk('path', { fill: 'none', stroke: '#fff', 'stroke-linecap': 'round', 'stroke-width': 16 }, steam));
  // plato
  mk('ellipse', { cx, cy: cy + 34, rx: 430, ry: 150, fill: 'rgba(0,0,0,.45)' }, zoom);
  mk('ellipse', { cx, cy, rx: 420, ry: 170, fill: K.plateRim, stroke: '#bfae95', 'stroke-width': 4 }, zoom);
  mk('ellipse', { cx, cy: cy + 4, rx: 320, ry: 124, fill: K.plate }, zoom);
  mk('ellipse', { cx: cx - 120, cy: cy - 70, rx: 120, ry: 22, fill: '#fff', opacity: .5 }, zoom);
  // charco de salsa (crece)
  const cid = 'pl' + (++uid), cp = mk('clipPath', { id: cid }, defs);
  mk('ellipse', { cx, cy: cy + 4, rx: 318, ry: 122 }, cp);
  const poolG = G(zoom, { 'clip-path': `url(#${cid})` });
  const pool = mk('ellipse', { cx: cx + 20, cy: cy + 40, fill: K.gravy }, poolG);
  const poolGloss = mk('ellipse', { cx: cx - 20, cy: cy + 20, fill: '#fff', opacity: .14 }, poolG);
  // lonchas de asado en abanico
  const slices = G(zoom), sl = [];
  [[-170, -20, -18], [-70, -30, -8], [30, -26, 4], [130, -16, 14]].forEach(([dx, dy, r], i) => {
    const g = G(slices, { transform: `translate(${cx + dx},${cy + dy}) rotate(${r})` });
    mk('ellipse', { cx: 0, cy: 30, rx: 92, ry: 30, fill: 'rgba(0,0,0,.25)' }, g);
    mk('ellipse', { cx: 0, cy: 0, rx: 92, ry: 62, fill: 'url(#gMeat)', stroke: K.crust, 'stroke-width': 10 }, g);
    mk('path', { d: 'M-60,-10 Q0,-30 60,-6 M-50,18 Q0,2 54,22', stroke: '#c97a5c', 'stroke-width': 4, fill: 'none', opacity: .6 }, g);
    const sauce = mk('path', { d: 'M-70,-24 Q-20,-50 40,-34 Q70,-20 60,6 Q30,-6 0,6 Q-40,-2 -70,-24Z', fill: K.gravy, opacity: 0 }, g);
    const gl = mk('ellipse', { cx: -10, cy: -30, rx: 34, ry: 8, fill: '#fff', opacity: 0 }, g);
    sl.push({ g, sauce, gl, x: cx + dx, y: cy + dy });
  });
  // romero
  const rom = G(zoom, { transform: `translate(${cx + 230},${cy + 40}) rotate(-20)` });
  rom.innerHTML = `<path d="M-80,0 L90,0" stroke="${K.leafDark}" stroke-width="6" stroke-linecap="round"/>` + [...Array(12)].map((_, i) => `<ellipse cx="${-70 + i * 14}" cy="${i % 2 ? -9 : 9}" rx="13" ry="4" transform="rotate(${i % 2 ? -30 : 30} ${-70 + i * 14} ${i % 2 ? -9 : 9})" fill="${K.leaf}"/>`).join('');
  // salsera
  const boat = G(root);
  boat.innerHTML = `<path d="M-150,-10 Q-150,70 -40,80 L60,80 Q150,70 150,-10 Q60,-40 -60,-36 Q-120,-32 -150,-10Z" fill="${K.plate}" stroke="#bfae95" stroke-width="6"/>
    <path d="M-150,-10 Q-200,-34 -226,-56 Q-196,-20 -150,10Z" fill="${K.plate}" stroke="#bfae95" stroke-width="6"/>
    <path d="M150,-6 Q214,-20 206,30 Q198,64 140,54" fill="none" stroke="${K.plate}" stroke-width="18" stroke-linecap="round"/>
    <path d="M150,-6 Q214,-20 206,30 Q198,64 140,54" fill="none" stroke="#bfae95" stroke-width="4" stroke-linecap="round" opacity=".6"/>
    <ellipse cx="0" cy="-14" rx="140" ry="22" fill="${K.gravy}"/><ellipse cx="-30" cy="-18" rx="60" ry="6" fill="#fff" opacity=".18"/>
    <path d="M-60,30 Q0,40 80,28" stroke="${K.red}" stroke-width="8" fill="none" stroke-linecap="round" opacity=".8"/>`;
  const stream = mk('path', { fill: 'none', stroke: K.gravyLight, 'stroke-linecap': 'round' }, root);
  const streamHi = mk('path', { fill: 'none', stroke: '#E0A060', 'stroke-linecap': 'round', opacity: .5 }, root);
  const spk = sparkles(root, [[150, cy - 260], [930, cy + 80], [120, cy + 120], [880, cy - 300]]);

  return (lt, D, t) => {
    // gancho: en movimiento desde el fotograma 0 (ya vertiendo); cierre: la salsera entra y vierte
    const T0 = hook ? -0.3 : D * .3;                 // momento en que empieza a verter
    const pt = lt - T0;                              // tiempo de vertido
    if (hook) { root.setAttribute('opacity', 1); zoomAt(zoom, cx, cy, lerp(.95, 1.08, eInOut(p(lt, 0, 2.7)))); }
    else { appear(root, lt, false); zoomAt(zoom, cx, cy, lerp(1, 1.04, p(lt, 0, D))); }
    st.forEach((pp, i) => { pp.setAttribute('d', steamD(cx - 210 + i * 140, cy - 70, i, t, 180)); pp.setAttribute('opacity', f1(.12 + .06 * Math.sin(t * 1.3 + i))); });
    // la salsera recorre las lonchas de derecha a izquierda mientras vierte
    const travel = hook ? clamp(pt / 2.9) : eInOut(clamp(pt / 2.2));
    const tilt = hook ? 1 : eOut(p(lt, D * .2, .6));
    const bx = hook ? lerp(830, 500, travel) : lerp(820, 560, travel), by = hook ? 815 : 830;
    boat.setAttribute('transform', `translate(${f1(bx)},${f1(by)}) rotate(${f1(lerp(-4, -24, tilt) + Math.sin(t * 2) * 2)})`);
    vis(boat, hook ? 1 : clamp(p(lt, D * .18, .3)));
    const th = lerp(-4, -24, tilt) * Math.PI / 180, lipX = bx + (-226 * Math.cos(th) + 56 * Math.sin(th)), lipY = by + (-226 * Math.sin(th) - 56 * Math.cos(th));
    const tx = lipX - 14, ty = lerp(cy - 40, cy - 24, travel);
    const pouring = hook ? 1 : clamp(p(lt, D * .3, .25)) * (1 - p(lt, D - .5, .4));
    stream.setAttribute('d', streamD(lipX, lipY, tx, ty, t, 5)); stream.setAttribute('stroke-width', f1(24 * pouring)); vis(stream, pouring > .02 ? 1 : 0);
    streamHi.setAttribute('d', streamD(lipX - 4, lipY, tx - 4, ty, t, 5)); streamHi.setAttribute('stroke-width', f1(7 * pouring)); vis(streamHi, pouring > .02 ? .5 : 0);
    // la salsa cubre cada loncha cuando el chorro pasa por encima (de derecha a izquierda)
    sl.forEach(s => { const wet = (pt > 0 || hook) ? clamp((s.x + 90 - tx) / 120) : 0; s.sauce.setAttribute('opacity', f1(wet * .92)); s.gl.setAttribute('opacity', f1(wet * .35)); });
    // el charco crece
    const pk = hook ? clamp(.25 + lt / 2.6) : clamp(pt / 2.6) * (pt > 0 ? 1 : 0);
    pool.setAttribute('rx', f1(lerp(60, 300, eOut(pk)))); pool.setAttribute('ry', f1(lerp(20, 100, eOut(pk))));
    poolGloss.setAttribute('rx', f1(lerp(20, 120, eOut(pk)))); poolGloss.setAttribute('ry', f1(lerp(6, 18, eOut(pk))));
    vis(pool, pk > 0 ? 1 : 0); vis(poolGloss, pk > 0 ? .14 : 0);
    twinkle(spk, t);
  };
};

// ---- BANDEJA de horno (3/4). Modos: fondo (sale el asado y queda lo pegado), vino (al fuego, vino y cuchara que rasca) ----
ILL.bandeja = (box, o) => {
  const m = o.mode, svg = page(box, DEFS), defs = svg.querySelector('defs');
  const cx = 540, top = 930, W2 = 380, H = 300, dep = 70;    // cara superior: rectángulo redondeado en perspectiva
  const root = G(svg), shake = G(root);
  const steam = G(shake), st = [0, 1, 2, 3].map(() => mk('path', { fill: 'none', stroke: '#fff', 'stroke-linecap': 'round', 'stroke-width': 16 }, steam));
  // fogón (solo en vino)
  const fire = G(root), fl = m === 'vino' ? llamas(fire, cx, top + H + dep + 26, 560, 11) : [];
  // cuerpo
  const rimD = (x0, y0, w, h, r) => `M${x0 + r},${y0} L${x0 + w - r},${y0} Q${x0 + w},${y0} ${x0 + w},${y0 + r} L${x0 + w},${y0 + h - r} Q${x0 + w},${y0 + h} ${x0 + w - r},${y0 + h} L${x0 + r},${y0 + h} Q${x0},${y0 + h} ${x0},${y0 + h - r} L${x0},${y0 + r} Q${x0},${y0} ${x0 + r},${y0}Z`;
  mk('ellipse', { cx, cy: top + H + dep + 10, rx: W2 + 40, ry: 40, fill: 'rgba(0,0,0,.45)' }, shake);
  mk('path', { d: `M${cx - W2},${top + H / 2} L${cx - W2 + 20},${top + H + dep - 30} Q${cx - W2 + 24},${top + H + dep} ${cx - W2 + 60},${top + H + dep} L${cx + W2 - 60},${top + H + dep} Q${cx + W2 - 24},${top + H + dep} ${cx + W2 - 20},${top + H + dep - 30} L${cx + W2},${top + H / 2}Z`, fill: 'url(#gSteelV)', stroke: K.steelDark, 'stroke-width': 5 }, shake);
  mk('path', { d: rimD(cx - W2, top, W2 * 2, H, 50), fill: '#c3c9cf', stroke: K.steelDark, 'stroke-width': 5 }, shake);
  // asas
  [-1, 1].forEach(sg => mk('path', { d: `M${cx + sg * (W2 - 4)},${top + 110} q${sg * 46},0 ${sg * 46},40 q0,40 ${sg * -46},40`, fill: 'none', stroke: K.steelDark, 'stroke-width': 14, 'stroke-linecap': 'round' }, shake));
  const inD = rimD(cx - W2 + 34, top + 28, W2 * 2 - 68, H - 56, 34);
  mk('path', { d: inD, fill: '#7c838a' }, shake);
  const cid = 'bd' + (++uid), cp = mk('clipPath', { id: cid }, defs);
  mk('path', { d: inD }, cp);
  const inside = G(shake, { 'clip-path': `url(#${cid})` });
  const floor = mk('path', { d: inD, fill: '#5d4535' }, inside);
  // fondo tostado: manchas y trocitos pegados
  const bits = [];
  for (let i = 0; i < 26; i++) { const x = cx - W2 + 70 + rnd() * (W2 * 2 - 140), y = top + 50 + rnd() * (H - 100), r = 18 + rnd() * 34; bits.push(mk('ellipse', { cx: f1(x), cy: f1(y), rx: f1(r), ry: f1(r * .55), fill: rnd() < .5 ? K.fond : K.fond2, opacity: .95 }, inside)); }
  const crumbs = [];
  for (let i = 0; i < 40; i++) { const x = cx - W2 + 70 + rnd() * (W2 * 2 - 140), y = top + 50 + rnd() * (H - 100); crumbs.push(mk('rect', { x: f1(x), y: f1(y), width: f1(8 + rnd() * 10), height: f1(6 + rnd() * 6), rx: 3, fill: rnd() < .5 ? '#2e1205' : '#8a4a20' }, inside)); }
  // jugo (charcos)
  const juice = mk('ellipse', { cx: cx + 40, cy: top + 180, rx: 160, ry: 50, fill: K.gravy, opacity: .8 }, inside);
  // líquido del desglasado (vino) que se extiende y oscurece
  const liq = mk('path', { d: inD, fill: K.wine, opacity: 0 }, inside);
  const bub = [...Array(20)].map(() => ({ c: mk('circle', { fill: 'none', stroke: 'rgba(255,235,200,.7)', 'stroke-width': 3 }, inside), x: cx - W2 + 70 + rnd() * (W2 * 2 - 140), y: top + 50 + rnd() * (H - 100), ph: rnd(), sp: .7 + rnd() * .7 }));
  // asado (en fondo): pieza grande que se levanta y se va
  const roast = G(root);
  if (m === 'fondo') roast.innerHTML = `<ellipse cx="0" cy="40" rx="250" ry="60" fill="rgba(0,0,0,.35)"/><path d="M-250,10 Q-260,-120 -120,-150 Q0,-175 130,-150 Q262,-120 250,10 Q240,80 0,86 Q-240,80 -250,10Z" fill="url(#gRoast)" stroke="${K.crust}" stroke-width="8"/>
    ${[-160, -80, 0, 80, 160].map(x => `<path d="M${x},-150 Q${x + 12},-40 ${x},80" stroke="#3b1608" stroke-width="7" fill="none" opacity=".55"/>`).join('')}
    <ellipse cx="-70" cy="-110" rx="90" ry="18" fill="#fff" opacity=".18"/>
    <path d="M-40,-150 L60,-190" stroke="${K.leafDark}" stroke-width="6"/>${[...Array(8)].map((_, i) => `<ellipse cx="${-30 + i * 12}" cy="${-154 - i * 4.6 + (i % 2 ? -8 : 8)}" rx="12" ry="4" fill="${K.leaf}" transform="rotate(${i % 2 ? -50 : 10} ${-30 + i * 12} ${-154 - i * 4.6})"/>`).join('')}`;
  // cuchara de madera (vino)
  const spoonG = G(root), spoon = m === 'vino' ? cucharaMadera(spoonG) : null;
  // botella (vino)
  const bottle = G(root), wine = mk('path', { fill: 'none', stroke: K.wine, 'stroke-linecap': 'round' }, root);
  if (m === 'vino') bottle.innerHTML = `<rect x="-52" y="-140" width="104" height="280" rx="38" fill="#3e5f2f" stroke="#1d3216" stroke-width="6"/><rect x="-20" y="-246" width="40" height="122" rx="13" fill="#3e5f2f" stroke="#1d3216" stroke-width="6"/><rect x="-38" y="-56" width="76" height="100" rx="10" fill="#efe3c8"/><path d="M-24,-20 L24,-20 M-24,4 L24,4" stroke="#8a6b3b" stroke-width="6" stroke-linecap="round"/><rect x="-42" y="-120" width="10" height="220" rx="5" fill="#fff" opacity=".25"/>`;
  const spk = m === 'fondo' ? sparkles(root, [[cx - 230, top + 90], [cx + 60, top + 200], [cx + 250, top + 110], [cx - 80, top + 220], [cx + 170, top + 240]]) : [];

  return (lt, D, t) => {
    appear(root, lt, false);
    st.forEach((pp, i) => { pp.setAttribute('d', steamD(cx - 210 + i * 140, top + 60, i, t, 170)); pp.setAttribute('opacity', f1((m === 'vino' ? .08 + .14 * clamp(p(lt, D * .3, .8)) : .08) + .05 * Math.sin(t * 1.3 + i))); });
    if (m === 'fondo') {
      const up = eInOut(p(lt, D * .12, D * .3));
      roast.setAttribute('transform', `translate(${cx},${f1(lerp(top + 150, 820, up))}) scale(${f1(lerp(1, .8, up))})`);
      vis(roast, 1 - clamp(p(lt, D * .3, D * .14)));
      const on = clamp(p(lt, D * .38, .4));
      twinkle(spk, t, on);
      bits.forEach((b, i) => b.setAttribute('opacity', f1(.95)));
      bub.forEach(b => vis(b.c, 0)); vis(liq, 0);
    }
    if (m === 'vino') {
      const fk = clamp(p(lt, 0, .4)); flameSet(fl, t, fk);
      // la botella vierte
      const on = clamp(p(lt, .1, .3)) * (1 - p(lt, D * .45, .3)), tilt = eInOut(p(lt, .1, .5));
      const bx = 840, by = 800, ang = lerp(-60, -108, tilt), ar = ang * Math.PI / 180;
      bottle.setAttribute('transform', `translate(${bx},${by}) rotate(${f1(ang)})`); vis(bottle, on);
      const mx = bx + 246 * Math.sin(ar), my = by - 246 * Math.cos(ar);
      const pourK = clamp(p(lt, .5, .2)) * (1 - p(lt, D * .4, .25));
      wine.setAttribute('d', streamD(mx, my + 6, mx - 12, top + 140, t, 3)); wine.setAttribute('stroke-width', f1(4 + 14 * pourK)); vis(wine, pourK > .02 ? 1 : 0);
      // el líquido se extiende y se oscurece al soltar lo pegado
      const spread = clamp(p(lt, .6, .9)), dis = eInOut(p(lt, D * .35, D * .5));
      liq.setAttribute('fill', hexMix(K.wine, K.gravyLight, dis)); vis(liq, spread * lerp(.55, .9, dis));
      bits.forEach((b, i) => b.setAttribute('opacity', f1(.95 * (1 - dis * (.6 + (i % 3) * .13)))));
      crumbs.forEach((c, i) => c.setAttribute('opacity', f1(1 - dis * (.5 + (i % 4) * .12))));
      bub.forEach(b => { const ph = (t * b.sp + b.ph) % 1; b.c.setAttribute('cx', f1(b.x)); b.c.setAttribute('cy', f1(b.y)); b.c.setAttribute('r', f1(2 + ph * 8)); b.c.setAttribute('opacity', f1((1 - ph) * .7 * spread)); });
      // la cuchara rasca de lado a lado
      const sOn = clamp(p(lt, D * .3, .3)), a = t * 4.2;
      spoon.setAttribute('transform', `translate(${f1(cx + Math.sin(a) * 230)},${f1(top + 160 + Math.cos(a * .5) * 50)})`);
      vis(spoonG, sOn);
      shake.setAttribute('transform', `translate(${f1(Math.sin(t * 30) * 1.5 * sOn)},0)`);
    }
  };
};

// ---- VASO con el jugo: la grasa sube y la cuchara la retira ----
ILL.vaso = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const cx = 440, W = 170, top = 760, bot = 1330;
  mk('ellipse', { cx, cy: bot + 14, rx: W + 40, ry: 26, fill: 'rgba(0,0,0,.45)' }, root);
  // líquido: jugo oscuro y capa de grasa (nivel total fijo; la grasa adelgaza)
  const level = 880;
  const juice = mk('rect', { x: cx - W + 10, width: (W - 10) * 2, fill: 'url(#gJuice)' }, root);
  const fat = mk('rect', { x: cx - W + 10, width: (W - 10) * 2, fill: 'url(#gFat)' }, root);
  const fatTop = mk('ellipse', { cx, rx: W - 10, ry: 18, fill: '#F6DA80', stroke: '#fff3c4', 'stroke-width': 3 }, root);
  const drops = [...Array(26)].map(() => ({ c: mk('circle', { r: f1(5 + rnd() * 7), fill: K.fat, opacity: .9 }, root), x: cx - W + 30 + rnd() * (W * 2 - 60), y0: 1060 + rnd() * 240, d: rnd() * .5 }));
  // vaso de cristal
  mk('path', { d: `M${cx - W},${top} L${cx - W + 6},${bot - 20} Q${cx - W + 8},${bot} ${cx - W + 30},${bot} L${cx + W - 30},${bot} Q${cx + W - 8},${bot} ${cx + W - 6},${bot - 20} L${cx + W},${top}`, fill: 'url(#gGlass)', stroke: 'rgba(230,245,255,.55)', 'stroke-width': 5 }, root);
  mk('ellipse', { cx, cy: top, rx: W, ry: 20, fill: 'none', stroke: 'rgba(230,245,255,.6)', 'stroke-width': 5 }, root);
  mk('rect', { x: cx - W + 22, y: top + 40, width: 14, height: bot - top - 90, rx: 7, fill: '#fff', opacity: .18 }, root);
  // cuenco para la grasa (derecha)
  const bowl = G(root, { transform: 'translate(830,1250)' });
  bowl.innerHTML = `<ellipse cx="0" cy="70" rx="130" ry="22" fill="rgba(0,0,0,.4)"/><path d="M-120,0 Q-110,80 0,80 Q110,80 120,0Z" fill="${K.plate}" stroke="#bfae95" stroke-width="5"/><ellipse cx="0" cy="0" rx="120" ry="30" fill="${K.plateRim}" stroke="#bfae95" stroke-width="5"/>`;
  const bowlFat = mk('ellipse', { cx: 0, cy: 6, rx: 0, ry: 0, fill: K.fat }, bowl);
  const sp = cucharaMetal(root);
  // flecha "sube"
  const arrow = G(root); arrow.innerHTML = `<path d="M0,40 L0,-40 M-22,-16 L0,-42 L22,-16" stroke="${K.cream}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;

  return (lt, D, t) => {
    appear(root, lt, false);
    // la grasa sube (gotas) y forma la capa
    const rise = p(lt, .2, D * .32);
    drops.forEach(d => { const k = eInOut(clamp((rise - d.d) / .5)); d.c.setAttribute('cx', f1(d.x + Math.sin(t * 3 + d.x) * 4)); d.c.setAttribute('cy', f1(lerp(d.y0, level + 30, k))); vis(d.c, k < 1 ? .9 : 0); });
    vis(arrow, clamp(p(lt, .3, .3)) * (1 - p(lt, D * .4, .3))); arrow.setAttribute('transform', `translate(${cx + W + 70},${f1(1010 - 30 * ((t * .8) % 1))})`);
    // espesor de la capa: crece y luego la cuchara la retira en dos pasadas
    const grow = eOut(clamp(rise * 1.2));
    const s1 = eInOut(p(lt, D * .45, D * .2)), s2 = eInOut(p(lt, D * .7, D * .2));
    const thick = lerp(10, 80, grow) - 34 * s1 - 34 * s2;
    fat.setAttribute('y', level); fat.setAttribute('height', f1(Math.max(4, thick)));
    fatTop.setAttribute('cy', level);
    juice.setAttribute('y', f1(level + Math.max(4, thick))); juice.setAttribute('height', f1(bot - 24 - level - Math.max(4, thick)));
    fatTop.setAttribute('fill', hexMix('#F6DA80', '#9b5a26', clamp(1 - thick / 30) * .6));
    // cuchara: entra en la capa, sale llena y vuelca en el cuenco (dos veces)
    const cyc = k => { // k 0..1 dentro de una pasada
      const dip = eInOut(clamp(k / .35)), go = eInOut(clamp((k - .4) / .45));
      return { x: lerp(lerp(cx + 160, cx + 20, dip), 830, go), y: lerp(lerp(level - 120, level + 8, dip), 1220, go), full: k > .3 && k < .9 };
    };
    const ph1 = p(lt, D * .42, D * .25), ph2 = p(lt, D * .67, D * .25);
    const c = lt < D * .67 ? cyc(ph1) : cyc(ph2);
    sp.g.setAttribute('transform', `translate(${f1(c.x)},${f1(c.y)})`); vis(sp.g, clamp(p(lt, D * .38, .3)));
    vis(sp.fill, c.full ? .95 : 0);
    const bf = clamp(ph1 * 1.1 - .85) * 6 * .5 + clamp(ph2 * 1.1 - .85) * 6 * .5;
    bowlFat.setAttribute('rx', f1(clamp(bf) * 80)); bowlFat.setAttribute('ry', f1(clamp(bf) * 16));
  };
};

// ---- CAZO al fuego (3/4). Modos: caldo, maicena, mantequilla, sal ----
ILL.cazo = (box, o) => {
  const m = o.mode, svg = page(box, DEFS), defs = svg.querySelector('defs');
  const cx = 500, cy = 1000, RX = 290, RY = 100, HB = 250;   // boca del cazo y alto del cuerpo
  const root = G(svg), shake = G(root);
  const steam = G(shake), st = [0, 1, 2, 3].map(() => mk('path', { fill: 'none', stroke: '#fff', 'stroke-linecap': 'round', 'stroke-width': 16 }, steam));
  const fire = G(root), fl = llamas(fire, cx, cy + HB + 34, 440, 9);
  // mango a la izquierda
  mk('path', { d: `M${cx - RX + 10},${cy + 30} L${110},${cy - 30}`, stroke: '#2a2d31', 'stroke-width': 34, 'stroke-linecap': 'round' }, shake);
  mk('path', { d: `M${cx - RX + 10},${cy + 30} L${110},${cy - 30}`, stroke: '#3b3f44', 'stroke-width': 22, 'stroke-linecap': 'round' }, shake);
  // cuerpo
  mk('path', { d: `M${cx - RX},${cy} L${cx - RX + 8},${cy + HB - 30} Q${cx - RX + 14},${cy + HB + 20} ${cx},${cy + HB + 22} Q${cx + RX - 14},${cy + HB + 20} ${cx + RX - 8},${cy + HB - 30} L${cx + RX},${cy}Z`, fill: 'url(#gSteel)', stroke: K.steelDark, 'stroke-width': 5 }, shake);
  mk('ellipse', { cx, cy, rx: RX, ry: RY, fill: '#d7dce0', stroke: K.steelDark, 'stroke-width': 5 }, shake);
  mk('ellipse', { cx, cy: cy + 2, rx: RX - 16, ry: RY - 12, fill: '#6f767d' }, shake);
  const cid = 'cz' + (++uid), cp = mk('clipPath', { id: cid }, defs);
  mk('ellipse', { cx, cy: cy + 2, rx: RX - 18, ry: RY - 14 }, cp);
  const inside = G(shake, { 'clip-path': `url(#${cid})` });
  // pared interior de atrás (se ve cuando baja el nivel)
  mk('rect', { x: cx - RX, y: cy - RY, width: RX * 2, height: RY * 2, fill: '#7d848b' }, inside);
  const surf = mk('ellipse', { cx, rx: RX - 18, ry: RY - 14, fill: K.broth }, inside);
  const mark = mk('ellipse', { cx, rx: RX - 30, ry: RY - 24, fill: 'none', stroke: K.cream, 'stroke-width': 5, 'stroke-dasharray': '18 14', opacity: 0 }, inside);
  const gloss = mk('ellipse', { cx: cx - 70, rx: 110, ry: 20, fill: '#fff', opacity: .12 }, inside);
  const bubbles = [...Array(16)].map(() => { const a = rnd() * 6.283, rr = Math.sqrt(rnd()); return { c: mk('circle', { fill: 'none', stroke: 'rgba(255,235,205,.75)', 'stroke-width': 3 }, inside), dx: Math.cos(a) * rr * 220, dy: Math.sin(a) * rr * 60, ph: rnd(), sp: .6 + rnd() * .7 }; });
  const swirl = mk('path', { fill: 'none', stroke: '#F6DA80', 'stroke-width': 9, 'stroke-linecap': 'round', opacity: 0 }, inside);
  const extras = G(root);
  // jarra medidora (caldo)
  const jug = G(extras), broth = mk('path', { fill: 'none', stroke: K.broth, 'stroke-linecap': 'round' }, extras);
  if (m === 'caldo') jug.innerHTML = `<path d="M-90,-130 L90,-130 L80,130 Q78,150 58,150 L-58,150 Q-78,150 -80,130Z" fill="url(#gGlass)" stroke="rgba(230,245,255,.7)" stroke-width="6"/>
    <path d="M-84,-40 L84,-40 L80,130 Q78,148 58,148 L-58,148 Q-78,148 -80,130Z" fill="${K.broth}" opacity=".85"/>
    <path d="M-90,-130 L-120,-150 L-86,-112" fill="none" stroke="rgba(230,245,255,.7)" stroke-width="6" stroke-linejoin="round"/>
    <path d="M90,-90 Q150,-90 150,-10 Q150,60 86,60" fill="none" stroke="rgba(230,245,255,.7)" stroke-width="16" stroke-linecap="round"/>
    <path d="M-80,-40 L-40,-40 M-80,20 L-56,20 M-80,80 L-56,80" stroke="${K.cream}" stroke-width="5"/>
    <text x="-30" y="-30" font-family="Inter" font-weight="800" font-size="40" letter-spacing="-2" fill="${K.cream}">250</text>`;
  // vasito con maicena (maicena)
  const cup = G(extras), slurry = mk('path', { fill: 'none', stroke: '#F3EEE2', 'stroke-linecap': 'round' }, extras);
  let cupLiq = null, powder = [], spoonM = null;
  if (m === 'maicena') {
    cup.innerHTML = `<path d="M-80,-110 L80,-110 L68,110 Q66,124 50,124 L-50,124 Q-66,124 -68,110Z" fill="url(#gGlass)" stroke="rgba(230,245,255,.7)" stroke-width="6"/>`;
    cupLiq = mk('path', { d: 'M-74,-30 L74,-30 L68,110 Q66,122 50,122 L-50,122 Q-66,122 -68,110Z', fill: 'rgba(150,200,225,.55)' }, cup);
    powder = [...Array(26)].map(() => ({ c: mk('circle', { r: f1(3 + rnd() * 4), fill: '#FFFDF6' }, cup), x: -40 + rnd() * 80, d: rnd() }));
    spoonM = G(cup); spoonM.innerHTML = `<path d="M0,0 L70,-200" stroke="${K.steelDark}" stroke-width="14" stroke-linecap="round"/><path d="M0,0 L70,-200" stroke="#cfd5da" stroke-width="8" stroke-linecap="round"/><ellipse cx="0" cy="0" rx="26" ry="14" fill="url(#gSteel)" stroke="${K.steelDark}" stroke-width="3"/>`;
  }
  // mantequilla
  const butter = G(extras);
  if (m === 'mantequilla') butter.innerHTML = `<path d="M-50,-30 L40,-46 L60,-20 L60,30 L-30,46 L-50,20Z" fill="${K.butter}" stroke="#c9a23c" stroke-width="5"/><path d="M-50,-30 L40,-46 L60,-20 L-30,-4Z" fill="#FBE9A6"/><path d="M-30,-4 L-30,46" stroke="#c9a23c" stroke-width="4"/>`;
  // salero
  const shaker = G(extras), salt = [];
  if (m === 'sal') {
    shaker.innerHTML = `<rect x="-55" y="-90" width="110" height="170" rx="26" fill="#F4F1EA" stroke="#bdb6a8" stroke-width="6"/><path d="M-55,-60 Q-55,-130 0,-132 Q55,-130 55,-60Z" fill="#c9cfd5" stroke="${K.steelDark}" stroke-width="6"/>${[-20, 0, 20].map(x => `<circle cx="${x}" cy="-104" r="5" fill="${K.steelDark}"/>`).join('')}<rect x="-40" y="-60" width="16" height="120" rx="8" fill="#fff" opacity=".6"/>`;
    for (let i = 0; i < 34; i++) salt.push({ c: mk('rect', { width: 7, height: 7, fill: '#FFFFFF' }, extras), x: (rnd() - .5) * 40, d: rnd(), r: rnd() * 90 });
  }
  const spk = (m === 'mantequilla') ? sparkles(root, [[cx - 200, cy - 150], [cx + 230, cy - 120], [cx + 80, cy - 190]]) : [];
  // apagado (mantequilla): mando del fogón
  const knobG = G(root, { transform: 'translate(890,1180)' }), knob = G(knobG);
  if (m === 'mantequilla') { knob.innerHTML = `<circle r="56" fill="#26292d" stroke="#8a9096" stroke-width="6"/><rect x="-10" y="-46" width="20" height="44" rx="8" fill="${K.cream}"/>`; mk('text', { x: 0, y: 96, 'text-anchor': 'middle', 'font-family': 'Inter', 'font-weight': 800, 'font-size': 34, fill: K.cream }, knobG).textContent = 'OFF'; }

  // colores y nivel por modo
  const COL = { caldo: [K.broth, K.gravyLight], maicena: [K.gravyLight, K.gravy], mantequilla: [K.gravy, K.gravyGloss], sal: [K.gravyGloss, K.gravyGloss] }[m];

  return (lt, D, t) => {
    appear(root, lt, false);
    let heat = 1, ck = 0, lvl = 0;            // lvl: hundimiento de la superficie (px)
    if (m === 'caldo') {
      // la jarra entra y vierte, el nivel sube; luego reduce: el nivel baja por debajo de la marca
      const on = clamp(p(lt, .1, .3)) * (1 - p(lt, D * .42, .3)), tilt = eInOut(p(lt, .15, .5));
      const jx = 800, jy = 820;
      jug.setAttribute('transform', `translate(${jx},${jy}) rotate(${f1(lerp(0, -58, tilt))})`); vis(jug, on);
      const ang = lerp(0, -58, tilt) * Math.PI / 180, lx = jx + (-120 * Math.cos(ang) - -150 * Math.sin(ang)), ly = jy + (-120 * Math.sin(ang) + -150 * Math.cos(ang));
      const pk = clamp(p(lt, .55, .2)) * (1 - p(lt, D * .38, .2));
      broth.setAttribute('d', streamD(lx, ly, lx - 20, cy + 10, t, 4)); broth.setAttribute('stroke-width', f1(4 + 16 * pk)); vis(broth, pk > .02 ? 1 : 0);
      const fill = eOut(p(lt, .55, D * .3)), red = eInOut(p(lt, D * .45, D * .45));
      lvl = lerp(70, 0, fill) + 46 * red;
      ck = red;
      vis(mark, clamp(p(lt, D * .42, .3))); mark.setAttribute('cy', cy + 2);
    }
    if (m === 'maicena') {
      lvl = 46;
      const on = clamp(p(lt, .1, .3)) * (1 - p(lt, D * .85, .2));
      const pourT = eInOut(p(lt, D * .52, .5));
      const ux = lerp(860, 820, pourT), uy = lerp(840, 800, pourT), ang = lerp(0, -70, pourT);
      cup.setAttribute('transform', `translate(${f1(ux)},${f1(uy)}) rotate(${f1(ang)})`); vis(cup, on);
      const fall = p(lt, .3, .9), stir = clamp(p(lt, D * .25, .3)) * (1 - p(lt, D * .5, .2));
      powder.forEach(q => { const ph = clamp((fall - q.d * .4) / .6); q.c.setAttribute('cx', f1(q.x + Math.sin(t * 9 + q.d * 9) * 20 * stir)); q.c.setAttribute('cy', f1(lerp(-150, lerp(-10, 80, q.d), eOut(ph)))); vis(q.c, ph > 0 ? (1 - p(lt, D * .3, D * .18)) : 0); });
      cupLiq.setAttribute('fill', hexMix('#96c8e1', '#f2efe6', clamp(p(lt, D * .28, D * .2))));
      spoonM.setAttribute('transform', `translate(${f1(Math.sin(t * 9) * 26)},${f1(30 + Math.cos(t * 9) * 8)})`); vis(spoonM, stir);
      const a = ang * Math.PI / 180, lx = ux + (-80 * Math.cos(a) - -110 * Math.sin(a)), ly = uy + (-80 * Math.sin(a) + -110 * Math.cos(a));
      const pk = clamp(p(lt, D * .58, .2)) * (1 - p(lt, D * .8, .2));
      slurry.setAttribute('d', streamD(lx, ly, lx - 10, cy + 20, t, 3)); slurry.setAttribute('stroke-width', f1(3 + 12 * pk)); vis(slurry, pk > .02 ? 1 : 0);
      ck = eInOut(p(lt, D * .7, D * .28));
      gloss.setAttribute('opacity', f1(.12 + .16 * ck));
    }
    if (m === 'mantequilla') {
      lvl = 46;
      heat = 1 - clamp(p(lt, .2, .5));
      knob.setAttribute('transform', `rotate(${f1(lerp(-90, 0, eInOut(p(lt, .1, .5))))})`); vis(knobG, clamp(p(lt, 0, .3)));
      const drop = eOut(p(lt, D * .3, .5)), melt = eInOut(p(lt, D * .42, D * .4));
      butter.setAttribute('transform', `translate(${cx + 30},${f1(lerp(740, cy + 6, drop))}) scale(${f1(lerp(1, .15, melt))}) rotate(${f1(drop * 20)})`);
      vis(butter, clamp(p(lt, D * .28, .2)) * (1 - p(lt, D * .78, .1)));
      const a0 = t * 3;
      let d = ''; for (let i = 0; i <= 30; i++) { const a = a0 + i * .35, r = 10 + i * 6; d += `${i ? 'L' : 'M'}${f1(cx + 30 + Math.cos(a) * r)},${f1(cy + 48 + Math.sin(a) * r * .32)}`; }
      swirl.setAttribute('d', d); vis(swirl, Math.sin(Math.PI * melt) * .8);
      ck = melt; gloss.setAttribute('opacity', f1(.12 + .3 * melt));
      twinkle(spk, t, clamp(p(lt, D * .7, .4)));
    }
    if (m === 'sal') {
      lvl = 46; ck = 0; gloss.setAttribute('opacity', .3);
      const on = clamp(p(lt, .1, .3));
      const shk = clamp(p(lt, D * .25, .2)) * (1 - p(lt, D * .7, .2));
      const sx = 760 + Math.sin(t * 16) * 14 * shk, sy = 800 + Math.cos(t * 16) * 6 * shk;
      shaker.setAttribute('transform', `translate(${f1(sx)},${f1(sy)}) rotate(${f1(lerp(0, 150, eInOut(p(lt, .2, .5))))})`); vis(shaker, on);
      salt.forEach(s => { const ph = (t * 1.5 + s.d) % 1; const x = sx - 30 + s.x, y = lerp(sy + 110, cy + 30, ph); s.c.setAttribute('x', f1(x)); s.c.setAttribute('y', f1(y)); s.c.setAttribute('transform', `rotate(${f1(s.r + ph * 200)} ${f1(x)} ${f1(y)})`); vis(s.c, shk * (1 - ph * .3)); });
    }
    flameSet(fl, t, heat * clamp(p(lt, 0, .3)));
    const sy = cy + 2 + lvl;
    surf.setAttribute('cy', f1(sy)); surf.setAttribute('fill', hexMix(COL[0], COL[1], ck));
    gloss.setAttribute('cy', f1(sy - 24));
    bubbles.forEach(b => { const ph = (t * b.sp * (m === 'maicena' ? lerp(1, .55, ck) : 1) + b.ph) % 1; b.c.setAttribute('cx', f1(cx + b.dx)); b.c.setAttribute('cy', f1(sy + b.dy * .8)); b.c.setAttribute('r', f1(2 + ph * (m === 'maicena' ? lerp(7, 12, ck) : 7))); b.c.setAttribute('opacity', f1((1 - ph) * .65 * heat)); });
    st.forEach((pp, i) => { pp.setAttribute('d', steamD(cx - 180 + i * 120, cy - 40, i, t, 170)); pp.setAttribute('opacity', f1((.08 + .06 * Math.sin(t * 1.3 + i)) * lerp(.4, 1, heat) + (m === 'caldo' ? .06 * ck : 0))); });
  };
};
