// Extra 23 · Almejas a la marinera — ilustraciones, escenas y fondo propios.
// Se ejecuta dentro de engine.html (helpers: mk, div, pop, p, lerp, eBack, eOut, eInOut, clamp, rnd, hexMix, steamD, md, chipHTML, ILL, SCENES…).
// Todo se dibuja en coordenadas de página (1080×1920). En los pasos, las ilustraciones quedan entre y≈700
// (debajo de títulos y chips) e y≈1400 (encima de los subtítulos). Nada animado cruza un texto, y lo que no se
// usa se oculta con opacidad 0 dentro del cuadro: nunca se aparca nada fuera de él.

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

// ---- colores ----
const K = {
  clay: '#A9542E', clayDark: '#6B2C14', clayRim: '#C8703F', glaze: '#5a2010',
  salsa: '#C4471C', salsaLight: '#E06A35', oil: '#C99A3C', roux: '#B8743A',
  shell: '#CDBBA0', shellDark: '#8E7457', shellIn: '#F2E6D3', meat: '#EDB283', meatDark: '#C9814F',
  leaf: '#5FA83A', leafDark: '#3E7F24', onion: '#F4EEDC', water: '#7FB7C9', sand: '#C9A46A', sandDark: '#9C7A44',
  crust: '#B87532', crumb: '#EBCB92', wood: '#B98551', woodDark: '#6d4522', red: '#D63A22', cream: '#FFF1DF'
};
const DEFS = `
<linearGradient id="gClay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${K.clayRim}"/><stop offset=".45" stop-color="${K.clay}"/><stop offset="1" stop-color="${K.clayDark}"/></linearGradient>
<linearGradient id="gGlass" x1="0" x2="1"><stop offset="0" stop-color="rgba(210,235,245,.30)"/><stop offset=".2" stop-color="rgba(255,255,255,.12)"/><stop offset=".8" stop-color="rgba(255,255,255,.08)"/><stop offset="1" stop-color="rgba(210,235,245,.30)"/></linearGradient>
<linearGradient id="gWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgba(140,200,220,.55)"/><stop offset="1" stop-color="rgba(70,130,160,.75)"/></linearGradient>
<linearGradient id="gSteel" x1="0" x2="1"><stop offset="0" stop-color="#6f767d"/><stop offset=".3" stop-color="#c9cfd5"/><stop offset=".55" stop-color="#e9edf0"/><stop offset="1" stop-color="#7d848b"/></linearGradient>
<radialGradient id="gMeat" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#F7CBA0"/><stop offset=".7" stop-color="${K.meat}"/><stop offset="1" stop-color="${K.meatDark}"/></radialGradient>`;

// ---- fondo: vapor muy tenue que sube, siempre dentro del cuadro y detrás de todo ----
(() => {
  const DECO = document.getElementById('deco');
  const vv = [...Array(9)].map(() => { const r = 80 + rnd() * 100; return { d: div('vap', null, `width:${r * 2}px;height:${r * 2}px`, DECO), x: 270 + rnd() * 540, r, v: 22 + rnd() * 20, ph: rnd() * 2000 }; });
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
  add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1530px', { instant: true });
};
SCENES.cierre = ({ s, add, anims }) => {
  add(md(s.title), 'c title', 'top:262px;padding:0 50px;font-size:108px', { at: .05, dy: 60 });
  const cw = add('', 'chips', 'left:50px;right:50px;top:516px', { at: 0, raw: true });
  const ch = div('chip cta', chipHTML(s.chip), null, cw); anims.push([ch, { at: .3, scale: .6, dy: 20 }]);
  add(md(s.sub), 'c sub', 'top:632px;padding:0 70px', { at: .5 });
};

// ---- piezas ----
// concha vista desde arriba (bisagra arriba). r = medio ancho.
const shellD = r => `M${f1(-r)},${f1(r * .05)} C${f1(-r)},${f1(-r * .62)} ${f1(-r * .42)},${f1(-r * .86)} 0,${f1(-r * .86)} C${f1(r * .42)},${f1(-r * .86)} ${f1(r)},${f1(-r * .62)} ${f1(r)},${f1(r * .05)} C${f1(r)},${f1(r * .55)} ${f1(r * .5)},${f1(r * .8)} 0,${f1(r * .8)} C${f1(-r * .5)},${f1(r * .8)} ${f1(-r)},${f1(r * .55)} ${f1(-r)},${f1(r * .05)}Z`;
// almeja: {g, set(k)} con k = 0 cerrada, 1 abierta (las dos valvas en mariposa, la carne a la vista)
function almeja(parent, x, y, r, opt = {}) {
  const g = G(parent, { transform: `translate(${f1(x)},${f1(y)}) rotate(${f1(opt.rot || 0)})` });
  const shut = G(g);
  mk('ellipse', { cx: 0, cy: f1(r * .55), rx: f1(r * .95), ry: f1(r * .28), fill: 'rgba(0,0,0,.28)' }, shut);
  mk('path', { d: shellD(r), fill: K.shell, stroke: K.shellDark, 'stroke-width': f1(Math.max(2, r * .06)) }, shut);
  for (let i = 1; i <= 3; i++) mk('path', { d: shellD(r * (1 - i * .22)), transform: `translate(0,${f1(-r * i * .14)})`, fill: 'none', stroke: K.shellDark, 'stroke-width': f1(Math.max(1.5, r * .035)), opacity: .55 }, shut);
  [-.5, 0, .5].forEach(a => mk('path', { d: `M0,${f1(-r * .8)} L${f1(Math.sin(a) * r * .85)},${f1(r * .6)}`, stroke: '#a88d6c', 'stroke-width': f1(Math.max(2, r * .07)), opacity: .45 }, shut));
  mk('ellipse', { cx: f1(-r * .32), cy: f1(-r * .35), rx: f1(r * .22), ry: f1(r * .09), fill: '#fff', opacity: .45 }, shut);
  const open = G(g);
  // valva de atrás (exterior), hacia arriba
  mk('path', { d: shellD(r * .92), transform: `translate(0,${f1(-r * .95)}) rotate(180)`, fill: K.shell, stroke: K.shellDark, 'stroke-width': f1(Math.max(2, r * .06)) }, open);
  mk('path', { d: shellD(r * .7), transform: `translate(0,${f1(-r * .95)}) rotate(180)`, fill: 'none', stroke: K.shellDark, 'stroke-width': f1(Math.max(1.5, r * .035)), opacity: .5 }, open);
  // valva de delante (interior nacarado) con la carne
  mk('path', { d: shellD(r), fill: K.shellIn, stroke: K.shellDark, 'stroke-width': f1(Math.max(2, r * .06)) }, open);
  mk('ellipse', { cx: 0, cy: f1(r * .02), rx: f1(r * .66), ry: f1(r * .5), fill: 'url(#gMeat)', stroke: K.meatDark, 'stroke-width': f1(Math.max(1.5, r * .04)) }, open);
  mk('path', { d: `M${f1(-r * .4)},${f1(r * .05)} Q0,${f1(-r * .3)} ${f1(r * .4)},${f1(r * .05)}`, fill: 'none', stroke: K.meatDark, 'stroke-width': f1(Math.max(1.5, r * .05)), opacity: .6 }, open);
  if (opt.sauce) mk('ellipse', { cx: f1(r * .15), cy: f1(r * .2), rx: f1(r * .4), ry: f1(r * .22), fill: K.salsa, opacity: .55 }, open);
  mk('ellipse', { cx: f1(-r * .25), cy: f1(-r * .18), rx: f1(r * .18), ry: f1(r * .07), fill: '#fff', opacity: .7 }, open);
  const A = { g, x, y, rot: opt.rot || 0, shut, open, set: k => { shut.setAttribute('opacity', f1(1 - clamp(k * 1.6))); open.setAttribute('opacity', f1(clamp(k * 1.6 - .3))); open.setAttribute('transform', `scale(${f1(lerp(.7, 1, eOut(clamp(k))))})`); } };
  A.set(opt.open ?? 0);
  return A;
}
const estrella = 'M0,-22 L5,-5 L22,0 L5,5 L0,22 L-5,5 L-22,0 L-5,-5Z';
// perejil picado: trocitos verdes
const perejil = (parent, n, cx, cy, rx, ry) => [...Array(n)].map(() => { const a = rnd() * 6.283, rr = Math.sqrt(rnd()); return mk('rect', { x: f1(cx + Math.cos(a) * rr * rx), y: f1(cy + Math.sin(a) * rr * ry), width: f1(8 + rnd() * 6), height: f1(5 + rnd() * 4), rx: 2, fill: rnd() < .5 ? K.leaf : K.leafDark, transform: '' }, parent); });
// rebanada de pan (vista de canto), centrada en (0,0)
const pan = parent => {
  const g = G(parent);
  g.innerHTML = `<path d="M-70,-120 Q-92,-150 -60,-168 Q0,-196 60,-168 Q92,-150 70,-120 L66,120 Q0,134 -66,120Z" fill="${K.crust}" stroke="#7a4a1c" stroke-width="5"/>
  <path d="M-56,-112 Q-70,-138 -46,-150 Q0,-172 46,-150 Q70,-138 56,-112 L54,110 Q0,120 -54,110Z" fill="${K.crumb}"/>
  ${[...Array(14)].map(() => `<circle cx="${f1(-40 + rnd() * 80)}" cy="${f1(-130 + rnd() * 230)}" r="${f1(3 + rnd() * 4)}" fill="#d4ad6c"/>`).join('')}`;
  const soak = mk('path', { d: 'M-60,40 Q0,60 60,40 L56,112 Q0,124 -56,112Z', fill: K.salsa, opacity: 0 }, g);
  return { g, soak };
};
// cuchara de madera: cabeza en (0,0), mango hacia arriba a la derecha
const cucharaMadera = parent => {
  const g = G(parent);
  g.innerHTML = `<path d="M18,-30 L170,-250" stroke="${K.woodDark}" stroke-width="26" stroke-linecap="round"/><path d="M18,-30 L170,-250" stroke="${K.wood}" stroke-width="18" stroke-linecap="round"/><ellipse cx="0" cy="0" rx="54" ry="36" transform="rotate(-35)" fill="${K.wood}" stroke="${K.woodDark}" stroke-width="5"/><ellipse cx="-6" cy="4" rx="34" ry="20" transform="rotate(-35)" fill="#a5733f" opacity=".6"/>`;
  return g;
};
// temporizador redondo con cifra en Inter 800 (unidad debajo)
const timer = (parent, x, y, r, unit) => {
  const g = G(parent, { transform: `translate(${x},${y})` }), C = 2 * Math.PI * r;
  g.innerHTML = `<circle r="${r}" fill="rgba(18,7,5,.88)" stroke="rgba(255,241,223,.22)" stroke-width="14"/><circle class="arc" r="${r}" fill="none" stroke="#FFA36B" stroke-width="14" stroke-linecap="round" transform="rotate(-90)" stroke-dasharray="${f1(C)}" stroke-dashoffset="${f1(C)}"/><text class="num" x="0" y="${f1(r * .2)}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="${f1(r * .86)}" letter-spacing="-3" fill="${K.cream}">0</text><text x="0" y="${f1(r * .62)}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="${f1(r * .32)}" fill="#FFA36B">${unit}</text>`;
  const arc = g.querySelector('.arc'), num = g.querySelector('.num');
  return { g, set: (k, max) => { arc.setAttribute('stroke-dashoffset', f1(C * (1 - k))); num.textContent = String(Math.min(max, Math.floor(k * max + 1e-6))); } };
};

// ---- CAZUELA de barro, vista de 3/4. Modos: hook, sofrito, harina, vino, tapa, fin ----
ILL.cazuela = (box, o) => {
  const m = o.mode, hook = m === 'hook', svg = page(box, DEFS), defs = svg.querySelector('defs');
  const cx = 540, cy = hook ? 1100 : 1120, RX = 400, RY = 165, IRX = 366, IRY = 140;
  const root = G(svg), zoom = G(root), shake = G(zoom);
  // vapor detrás
  const steam = G(shake), st = [0, 1, 2, 3].map(() => mk('path', { fill: 'none', stroke: '#fff', 'stroke-linecap': 'round', 'stroke-width': 16 }, steam));
  // cuerpo
  mk('ellipse', { cx, cy: cy + 215, rx: RX + 20, ry: 46, fill: 'rgba(0,0,0,.45)' }, shake);
  [-1, 1].forEach(sg => mk('path', { d: `M${cx + sg * (RX - 16)},${cy + 6} q${sg * 46},-6 ${sg * 52},22 q${sg * -2},26 ${sg * -42},30Z`, fill: K.clay, stroke: K.clayDark, 'stroke-width': 5 }, shake));
  mk('path', { d: `M${cx - RX},${cy} A${RX},${RY} 0 0 0 ${cx + RX},${cy} L${cx + RX - 30},${cy + 150} Q${cx + RX - 60},${cy + 212} ${cx},${cy + 214} Q${cx - RX + 60},${cy + 212} ${cx - RX + 30},${cy + 150}Z`, fill: 'url(#gClay)', stroke: K.clayDark, 'stroke-width': 5 }, shake);
  mk('ellipse', { cx, cy, rx: RX, ry: RY, fill: K.clayRim, stroke: K.clayDark, 'stroke-width': 5 }, shake);
  mk('ellipse', { cx, cy: cy + 4, rx: IRX, ry: IRY, fill: K.glaze }, shake);
  // contenido recortado al interior
  const cid = 'cz' + (++uid), cp = mk('clipPath', { id: cid }, defs);
  mk('ellipse', { cx, cy: cy + 6, rx: IRX - 4, ry: IRY - 4 }, cp);
  const inside = G(shake, { 'clip-path': `url(#${cid})` });
  const base = mk('ellipse', { cx, cy: cy + 14, rx: IRX, ry: IRY, fill: K.salsa }, inside);
  const sheen = mk('ellipse', { cx: cx - 90, cy: cy - 40, rx: 150, ry: 34, fill: '#fff', opacity: .12 }, inside);
  const bubbles = [...Array(18)].map(() => { const a = rnd() * 6.283, rr = Math.sqrt(rnd()); return { c: mk('circle', { fill: 'none', stroke: 'rgba(255,230,200,.7)', 'stroke-width': 3 }, inside), x: cx + Math.cos(a) * rr * 320, y: cy + 10 + Math.sin(a) * rr * 115, ph: rnd(), sp: .6 + rnd() * .7 }; });
  // sofrito: dados de cebolla y ajo
  const sof = G(inside), dice = [];
  for (let i = 0; i < 70; i++) { const a = rnd() * 6.283, rr = Math.sqrt(rnd()), s = 14 + rnd() * 10; dice.push({ e: mk('rect', { x: f1(cx + Math.cos(a) * rr * 320 - s / 2), y: f1(cy + 10 + Math.sin(a) * rr * 112 - s / 2), width: f1(s), height: f1(s * .8), rx: 3, fill: K.onion, transform: `rotate(${f1(rnd() * 90)} ${f1(cx + Math.cos(a) * rr * 320)} ${f1(cy + 10 + Math.sin(a) * rr * 112)})` }, sof), garlic: i % 5 === 0 }); }
  // polvo de harina y pimentón que cae en la cazuela (harina)
  const dust = G(root), flour = [], pap = [];
  // almejas en la salsa
  const clamsG = G(inside), clams = [];
  const spots = [[-250, -30], [-120, -55], [20, -60], [160, -50], [280, -25], [-300, 50], [-170, 40], [-30, 30], [110, 40], [240, 50], [-200, 110], [-60, 115], [80, 112], [210, 100]];
  const showClams = ['hook', 'tapa', 'fin'].includes(m);
  if (showClams) spots.sort((a, b) => a[1] - b[1]).forEach(([dx, dy], i) => clams.push(almeja(clamsG, cx + dx, cy + 10 + dy, 56 + (i % 3) * 4, { open: m === 'tapa' ? 0 : 1, rot: (rnd() - .5) * 50, sauce: true })));
  const parsley = showClams ? perejil(clamsG, 60, cx, cy + 10, 330, 120) : [];
  // cuchara de madera (sofrito, harina)
  const spoonG = G(root), spoon = (m === 'sofrito' || m === 'harina') ? cucharaMadera(spoonG) : null;
  // botella de vino (vino)
  const bottle = G(root), wine = mk('path', { fill: 'none', stroke: '#F3E2A6', 'stroke-linecap': 'round' }, root);
  if (m === 'vino') bottle.innerHTML = `<rect x="-58" y="-150" width="116" height="300" rx="40" fill="#2f5d3a" stroke="#183522" stroke-width="6"/><rect x="-22" y="-260" width="44" height="130" rx="14" fill="#2f5d3a" stroke="#183522" stroke-width="6"/><rect x="-40" y="-60" width="80" height="110" rx="10" fill="#efe3c8"/><path d="M-26,-20 L26,-20 M-26,4 L26,4" stroke="#8a6b3b" stroke-width="6" stroke-linecap="round"/><rect x="-46" y="-130" width="10" height="240" rx="5" fill="#fff" opacity=".25"/>`;
  // tapa (tapa)
  const lid = G(root);
  if (m === 'tapa') lid.innerHTML = `<path d="M${-RX + 10},0 A${RX - 10},${RY - 8} 0 0 0 ${RX - 10},0 Q${RX - 30},-${RY + 60} 0,-${RY + 70} Q${-RX + 30},-${RY + 60} ${-RX + 10},0Z" fill="${K.clay}" stroke="${K.clayDark}" stroke-width="6"/><path d="M${-RX + 60},-30 Q0,-${RY + 40} ${RX - 120},-60" fill="none" stroke="${K.clayRim}" stroke-width="12" stroke-linecap="round" opacity=".7"/><ellipse cx="0" cy="-${RY + 72}" rx="46" ry="20" fill="${K.clayRim}" stroke="${K.clayDark}" stroke-width="6"/>`;
  const tm = m === 'tapa' ? timer(root, 900, 790, 88, 'min') : null;
  // pan (hook, fin)
  const bread = (hook || m === 'fin') ? pan(G(root)) : null;
  const drops = [0, 1, 2].map(() => mk('ellipse', { rx: 9, ry: 13, fill: K.salsa }, root));
  // perejil que cae (hook, fin)
  const flecks = (hook || m === 'fin') ? [...Array(16)].map(() => ({ c: mk('rect', { width: 12, height: 7, rx: 3, fill: K.leafDark }, root), x: cx - 280 + rnd() * 560, y0: 730 + rnd() * 90, d: rnd() * .6, r: rnd() * 180 })) : [];
  const spk = (hook || m === 'fin') ? [[150, cy - 230], [930, cy - 250], [960, cy + 60], [120, cy + 110]].map(([x, y], i) => ({ g: mk('path', { d: estrella, fill: '#FFE3C2' }, G(root)), x, y, i })) : [];

  // color de la salsa por modo
  const COL = { sofrito: [K.oil, '#D7B062'], harina: ['#D7B062', K.salsa], vino: [K.salsa, K.salsaLight], tapa: [K.salsaLight, K.salsa], hook: [K.salsa, K.salsa], fin: [K.salsa, K.salsa] }[m];

  return (lt, D, t) => {
    if (hook) { root.setAttribute('opacity', 1); zoom.setAttribute('transform', `translate(${cx},${cy}) scale(${f1(lerp(0.94, 1.08, eInOut(p(lt, 0, 2.6))) * 1000) / 1000}) translate(${-cx},${-cy})`); }
    else { appear(root, lt, false); zoom.setAttribute('transform', `translate(${cx},${cy}) scale(${f1(lerp(1, 1.04, p(lt, 0, D)) * 1000) / 1000}) translate(${-cx},${-cy})`); }
    // vapor
    st.forEach((pp, i) => { pp.setAttribute('d', steamD(cx - 210 + i * 140, cy - 60, i, t, 180)); pp.setAttribute('opacity', f1((m === 'sofrito' ? .06 : .13) + .06 * Math.sin(t * 1.3 + i))); });
    // burbujas de la salsa
    bubbles.forEach(b => { const ph = (t * b.sp + b.ph) % 1; b.c.setAttribute('cx', f1(b.x)); b.c.setAttribute('cy', f1(b.y)); b.c.setAttribute('r', f1(2 + ph * 7)); b.c.setAttribute('opacity', f1((1 - ph) * (m === 'sofrito' ? .9 : .6))); });
    let ck = 0;
    if (m === 'sofrito') ck = eInOut(p(lt, D * .15, D * .7));
    if (m === 'harina') ck = eInOut(p(lt, D * .45, D * .4));
    if (m === 'vino') ck = eInOut(p(lt, D * .15, D * .5));
    if (m === 'tapa') ck = eInOut(p(lt, D * .2, D * .6));
    base.setAttribute('fill', hexMix(COL[0], COL[1], ck));
    sheen.setAttribute('opacity', f1(m === 'sofrito' ? .22 : .12));
    // dados de sofrito: blancos -> transparentes y dorados; en el resto, ya hechos y casi fundidos
    const tr = m === 'sofrito' ? ck : 1;
    dice.forEach(d => { d.e.setAttribute('fill', hexMix(d.garlic ? '#FAF3DF' : K.onion, '#E2B866', tr * .85)); d.e.setAttribute('opacity', f1(m === 'sofrito' ? lerp(1, .7, tr) : m === 'harina' ? lerp(.7, .35, ck) : m === 'vino' ? .3 : 0)); });
    // cuchara que remueve en círculo
    if (spoon) {
      const on = clamp(p(lt, D * .12, .3)), a = t * 2.4;
      spoon.setAttribute('transform', `translate(${f1(cx + 40 + Math.cos(a) * 150)},${f1(cy + 20 + Math.sin(a) * 50)})`);
      spoonG.setAttribute('opacity', f1(on * (m === 'harina' ? clamp(p(lt, D * .42, .3)) : 1)));
    }
    // harina (blanca) y pimentón (rojo) que caen
    if (m === 'harina') {
      if (!flour.length) {
        for (let i = 0; i < 40; i++) flour.push({ c: mk('circle', { r: f1(3 + rnd() * 4), fill: '#FBF6EA' }, dust), x: cx - 120 + rnd() * 160, d: rnd() });
        for (let i = 0; i < 30; i++) pap.push({ c: mk('circle', { r: f1(2.5 + rnd() * 3), fill: K.red }, dust), x: cx + 60 + rnd() * 140, d: rnd() });
      }
      const fOn = clamp(p(lt, D * .05, .2)) * (1 - p(lt, D * .3, .2)), pOn = clamp(p(lt, D * .28, .2)) * (1 - p(lt, D * .5, .2));
      flour.forEach(f => { const ph = (t * 1.4 + f.d) % 1; f.c.setAttribute('cx', f1(f.x + Math.sin(ph * 6 + f.d * 9) * 6)); f.c.setAttribute('cy', f1(lerp(760, cy + 20, ph))); f.c.setAttribute('opacity', f1(fOn * (1 - ph * .5))); });
      pap.forEach(f => { const ph = (t * 1.6 + f.d) % 1; f.c.setAttribute('cx', f1(f.x)); f.c.setAttribute('cy', f1(lerp(760, cy + 20, ph))); f.c.setAttribute('opacity', f1(pOn * (1 - ph * .4))); });
      base.setAttribute('fill', hexMix(hexMix(COL[0], '#E6D2A6', clamp(p(lt, D * .1, D * .2)) * (1 - ck)), COL[1], ck));
    }
    // vino: botella que vierte y vapor del alcohol
    if (m === 'vino') {
      const on = clamp(p(lt, .1, .3)) * (1 - p(lt, D * .62, .3)), tilt = eInOut(p(lt, .1, .6));
      const bx = 800, by = 930, ang = lerp(-60, -105, tilt), ar = ang * Math.PI / 180;
      bottle.setAttribute('transform', `translate(${bx},${by}) rotate(${f1(ang)})`); vis(bottle, on);
      const mx = bx + 260 * Math.sin(ar), my = by - 260 * Math.cos(ar);
      const pourK = clamp(p(lt, .6, .25)) * (1 - p(lt, D * .55, .25));
      wine.setAttribute('d', `M${f1(mx)},${f1(my + 6)} Q${f1(mx - 8)},${f1((my + cy) / 2)} ${f1(mx - 10)},${f1(cy + 10)}`);
      wine.setAttribute('stroke-width', f1(4 + 14 * pourK)); vis(wine, pourK > .02 ? 1 : 0);
      st.forEach(pp => pp.setAttribute('opacity', f1(.1 + .18 * clamp(p(lt, D * .4, .6)))));
    }
    // tapa: entran las almejas cerradas, baja la tapa, se menea, temporizador 0->5 y se destapa con todas abiertas
    if (m === 'tapa') {
      clams.forEach((c, i) => { const k = eOut(p(lt, D * .04 + i * .05, .35)); c.g.setAttribute('transform', `translate(${f1(c.x)},${f1(c.y - (1 - k) * 140)}) rotate(${f1(c.rot)})`); vis(c.g, k > 0 ? 1 : 0); c.set(eInOut(p(lt, D * .7 + (i % 5) * .05, .4))); });
      const down = eOut(p(lt, D * .22, .45)), up = eInOut(p(lt, D * .78, .45));
      lid.setAttribute('transform', `translate(${cx},${f1(cy + 2 - (1 - down) * 160 - up * 190)})`);
      vis(lid, clamp(p(lt, D * .2, .2)) * (1 - up));
      const sh = clamp(p(lt, D * .35, .2)) * (1 - p(lt, D * .72, .2));
      shake.setAttribute('transform', `translate(${f1(Math.sin(t * 9) * 12 * sh)},0)`);
      tm.set(eInOut(p(lt, D * .3, D * .45)), 5); vis(tm.g, clamp(p(lt, D * .25, .3)));
      tm.g.setAttribute('transform', `translate(900,790) scale(${f1(1 + .08 * Math.sin(Math.PI * p(lt, D * .76, .4)))})`);
    }
    // perejil del plato: en el gancho y el cierre, siempre; en tapa, solo al final
    parsley.forEach(e => vis(e, m === 'tapa' ? 0 : 1));
    // pan que moja: baja, entra en la salsa y sale empapado (gancho); en el cierre, entra despacio
    if (bread) {
      const dip = hook ? eInOut(p(lt, 0, 1.0)) : eInOut(p(lt, D * .45, 1.0)), lift = hook ? eInOut(p(lt, 1.25, 1.0)) : eInOut(p(lt, D * .45 + 1.3, 1.0));
      const bx = hook ? lerp(lerp(860, 640, dip), 790, lift) : lerp(lerp(800, 700, dip), 820, lift), by = hook ? lerp(lerp(900, 1010, dip), 880, lift) : lerp(lerp(930, 1010, dip), 925, lift);
      bread.g.setAttribute('transform', `translate(${f1(bx)},${f1(by)}) rotate(${f1(hook ? lerp(lerp(-38, -6, dip), -22, lift) : lerp(lerp(-28, -12, dip), -24, lift))})`);
      vis(bread.g, hook ? 1 : clamp(p(lt, D * .4, .3)));
      bread.soak.setAttribute('opacity', f1(clamp(dip * 1.4) * .85));
      drops.forEach((d, i) => { const ph = (lt * 1.1 + i * .33) % 1, on = lift > .3 ? 1 : 0; d.setAttribute('cx', f1(bx + 10 - i * 18)); d.setAttribute('cy', f1(by + 110 + ph * 160)); vis(d, on * (1 - ph)); });
    } else drops.forEach(d => vis(d, 0));
    flecks.forEach(f => { const k = p(lt, (hook ? 0 : .5) + f.d, 1.4), y = lerp(f.y0, cy - 20 + (f.x % 60), eOut(k)); f.c.setAttribute('x', f1(f.x)); f.c.setAttribute('y', f1(y)); f.c.setAttribute('transform', `rotate(${f1(f.r + k * 200)} ${f1(f.x)} ${f1(y)})`); vis(f.c, k > 0 && k < 1 ? 1 : 0); });
    spk.forEach(s => { const k = .5 + .5 * Math.sin(t * 3 + s.i * 1.7); s.g.setAttribute('transform', `translate(${s.x},${s.y}) scale(${f1(.4 + k * .8)}) rotate(${f1(t * 40)})`); s.g.setAttribute('opacity', f1(k * .9)); });
  };
};

// ---- ARENA (el error): almeja abierta con arena; la lupa la descubre; cruz roja ----
ILL.arena = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const cx = 500, cy = 1120;
  mk('ellipse', { cx, cy: cy + 210, rx: 330, ry: 40, fill: 'rgba(0,0,0,.4)' }, root);
  const A = almeja(root, cx, cy + 60, 240, { open: 1 });
  const sand = G(root), grains = [...Array(46)].map(() => { const a = rnd() * 6.283, rr = Math.sqrt(rnd()); return mk('circle', { cx: f1(cx + Math.cos(a) * rr * 140), cy: f1(cy + 65 + Math.sin(a) * rr * 100), r: f1(3 + rnd() * 3.5), fill: rnd() < .5 ? K.sand : K.sandDark }, sand); });
  // lupa
  const lupa = G(root), lg = G(lupa);
  mk('circle', { r: 118, fill: 'rgba(255,241,223,.12)' }, lg);
  const big = G(lg); for (let i = 0; i < 9; i++) mk('circle', { cx: f1(-70 + rnd() * 140), cy: f1(-60 + rnd() * 120), r: f1(8 + rnd() * 8), fill: rnd() < .5 ? K.sand : K.sandDark, stroke: '#6d5430', 'stroke-width': 3 }, big);
  mk('circle', { r: 118, fill: 'none', stroke: '#3a2a20', 'stroke-width': 18 }, lg);
  mk('circle', { r: 118, fill: 'none', stroke: '#d8c3a0', 'stroke-width': 6 }, lg);
  mk('path', { d: 'M84,84 L180,180', stroke: '#3a2a20', 'stroke-width': 36, 'stroke-linecap': 'round' }, lg);
  const x = G(root);
  x.innerHTML = `<circle r="66" fill="${K.red}" stroke="${K.cream}" stroke-width="8"/><path d="M-28,-28 L28,28 M28,-28 L-28,28" stroke="${K.cream}" stroke-width="15" stroke-linecap="round"/>`;
  return (lt, D, t) => {
    appear(root, lt, false);
    const gk = clamp(p(lt, D * .15, D * .3));
    grains.forEach((g, i) => vis(g, gk * 1.5 - i / grains.length));
    const lk = eInOut(p(lt, D * .2, D * .5)), on = clamp(p(lt, D * .18, .3));
    lupa.setAttribute('transform', `translate(${f1(lerp(330, 600, lk) + Math.sin(t * 2) * 10)},${f1(lerp(1060, 1190, lk))})`); vis(lupa, on);
    big.setAttribute('transform', `translate(${f1(Math.sin(t * 2) * -6)},0)`);
    const xk = eBack(p(lt, D * .66, .4)); x.setAttribute('transform', `translate(860,860) scale(${f1(xk)})`); vis(x, xk > 0 ? 1 : 0);
  };
};

// ---- BOL de cristal con agua: purga (sal que cae, reloj 0->60 min, la arena se va al fondo) y saca (la mano las saca) ----
ILL.bol = (box, o) => {
  const saca = o.mode === 'saca', svg = page(box, DEFS), root = G(svg);
  const cx = saca ? 420 : 520, W = saca ? 300 : 360, top = 930, bot = 1330;
  mk('ellipse', { cx, cy: bot + 18, rx: W * .8, ry: 26, fill: 'rgba(0,0,0,.45)' }, root);
  const bowlD = `M${cx - W},${top} Q${cx - W + 10},${bot} ${cx},${bot} Q${cx + W - 10},${bot} ${cx + W},${top}`;
  mk('path', { d: bowlD + ' Z', fill: 'url(#gGlass)' }, root);
  // agua
  mk('path', { d: `M${cx - W + 14},${top + 40} Q${cx - W + 20},${bot - 8} ${cx},${bot - 8} Q${cx + W - 20},${bot - 8} ${cx + W - 14},${top + 40}Z`, fill: 'url(#gWater)' }, root);
  const surf = mk('ellipse', { cx, cy: top + 40, rx: W - 14, ry: 26, fill: 'rgba(190,230,240,.35)', stroke: 'rgba(230,248,255,.6)', 'stroke-width': 3 }, root);
  // capa de arena del fondo
  const sandBed = mk('path', { fill: K.sand, opacity: .9 }, root);
  // almejas en el fondo
  const cG = G(root), cl = [];
  const pos = saca ? [[-150, 1250], [-60, 1268], [40, 1262], [130, 1248], [-110, 1200], [0, 1205], [100, 1198]] : [[-200, 1250], [-100, 1268], [0, 1272], [100, 1266], [200, 1248], [-150, 1200], [-50, 1208], [50, 1210], [150, 1200]];
  pos.forEach(([dx, y], i) => cl.push(almeja(cG, cx + dx, y, 48, { open: 0, rot: (rnd() - .5) * 40 })));
  // granitos que salen de las almejas y caen al fondo
  const grains = [...Array(40)].map((_, i) => ({ c: mk('circle', { r: f1(3 + rnd() * 2.5), fill: rnd() < .5 ? K.sand : K.sandDark }, root), src: pos[i % pos.length], d: rnd(), dx: (rnd() - .5) * 60 }));
  const bub = [...Array(14)].map((_, i) => ({ c: mk('circle', { fill: 'none', stroke: 'rgba(235,250,255,.8)', 'stroke-width': 3 }, root), src: pos[i % pos.length], ph: rnd(), sp: .5 + rnd() * .5 }));
  // borde delantero del cristal
  mk('path', { d: bowlD, fill: 'none', stroke: 'rgba(230,248,255,.55)', 'stroke-width': 7 }, root);
  mk('ellipse', { cx, cy: top, rx: W, ry: 34, fill: 'none', stroke: 'rgba(230,248,255,.6)', 'stroke-width': 6 }, root);
  mk('path', { d: `M${cx - W + 40},${top + 70} Q${cx - W + 50},${bot - 80} ${cx - 120},${bot - 40}`, fill: 'none', stroke: '#fff', 'stroke-width': 10, 'stroke-linecap': 'round', opacity: .25 }, root);
  // purga: cuchara con sal y reloj
  const spoon = G(root), salt = [];
  const tm = saca ? null : timer(root, 900, 800, 82, 'min');
  if (!saca) {
    spoon.innerHTML = `<ellipse rx="58" ry="26" fill="#d7dde2" stroke="#7d868e" stroke-width="5"/><ellipse rx="44" ry="16" fill="#fff"/><path d="M-50,-8 L-230,-60" stroke="#aab3bb" stroke-width="16" stroke-linecap="round"/>`;
    for (let i = 0; i < 26; i++) salt.push({ c: mk('rect', { width: 9, height: 9, rx: 2, fill: '#fff' }, root), x: rnd() * 60 - 30, d: rnd() });
  }
  // saca: escurridor a la derecha y mano
  const col = G(root), hand = G(root), carry = G(hand), carried = [];
  if (saca) {
    col.innerHTML = `<ellipse cx="0" cy="40" rx="140" ry="22" fill="rgba(0,0,0,.4)"/><path d="M-130,-40 Q-120,40 0,44 Q120,40 130,-40Z" fill="url(#gSteel)" stroke="#5d646b" stroke-width="5"/>${[...Array(12)].map((_, i) => `<circle cx="${-90 + (i % 6) * 36}" cy="${i < 6 ? -6 : 18}" r="6" fill="#3e444a"/>`).join('')}<ellipse cx="0" cy="-40" rx="130" ry="26" fill="#cfd5da" stroke="#5d646b" stroke-width="5"/><ellipse cx="0" cy="-38" rx="112" ry="18" fill="#8d959c"/>`;
    col.setAttribute('transform', 'translate(860,1250)');
    for (let i = 0; i < 3; i++) carried.push(almeja(carry, -40 + i * 40, -10 - (i % 2) * 14, 36, { open: 0, rot: (i - 1) * 20 }));
    hand.innerHTML += `<path d="M-90,-10 Q-100,60 -40,74 L60,74 Q110,62 104,0 L96,-40 Q90,-60 70,-50 L64,-6 L56,-70 Q50,-92 30,-84 L28,-8 L18,-86 Q10,-104 -10,-96 L-12,-8 L-24,-78 Q-32,-96 -50,-86 L-50,-4 Q-70,-24 -84,-20Z" fill="#E9B48C" stroke="#9c6a47" stroke-width="5"/><path d="M-60,40 Q0,56 70,40" fill="none" stroke="#c98d66" stroke-width="5" opacity=".7"/><rect x="-60" y="74" width="150" height="120" rx="30" fill="#E9B48C" stroke="#9c6a47" stroke-width="5"/>`;
    hand.appendChild(carry);
  }
  const inCol = G(root), colClams = saca ? [[-60, 1212], [0, 1206], [60, 1214], [-30, 1196], [30, 1192], [0, 1180]].map(([dx, y], i) => almeja(inCol, 860 + dx, y, 34, { open: 0, rot: (i - 2) * 15 })) : [];
  return (lt, D, t) => {
    appear(root, lt, false);
    surf.setAttribute('ry', f1(26 + Math.sin(t * 2) * 2));
    // arena del fondo: crece en la purga; en "saca" ya está
    const bed = saca ? 1 : eInOut(p(lt, D * .4, D * .5));
    const bh = 6 + 22 * bed;
    sandBed.setAttribute('d', `M${cx - W + 70},${bot - 16} Q${cx},${f1(bot - 16 - bh)} ${cx + W - 70},${bot - 16} Q${cx},${bot + 2} ${cx - W + 70},${bot - 16}Z`);
    grains.forEach(g => {
      if (saca) { vis(g.c, 0); return; }
      const ph = clamp((lt - D * .3 - g.d * D * .5) / 1.2);
      g.c.setAttribute('cx', f1(cx + g.src[0] + g.dx * ph)); g.c.setAttribute('cy', f1(lerp(g.src[1], bot - 22, ph)));
      vis(g.c, ph > 0 && ph < 1 ? 1 : 0);
    });
    bub.forEach(b => { const ph = (t * b.sp + b.ph) % 1; b.c.setAttribute('cx', f1(cx + b.src[0] + Math.sin(ph * 8) * 6)); b.c.setAttribute('cy', f1(lerp(b.src[1] - 30, top + 50, ph))); b.c.setAttribute('r', f1(3 + ph * 4)); b.c.setAttribute('opacity', f1((1 - ph) * .8 * (saca ? .3 : 1))); });
    if (!saca) {
      // las almejas se entreabren un poco mientras purgan
      cl.forEach((c, i) => c.g.setAttribute('transform', `translate(${f1(cx + pos[i][0])},${f1(pos[i][1] + Math.sin(t * 2 + i) * 2)})`));
      const sOn = clamp(p(lt, .15, .25)) * (1 - p(lt, D * .4, .3));
      spoon.setAttribute('transform', `translate(${f1(cx + 40)},${f1(850 + Math.sin(t * 6) * 5)}) rotate(${f1(-10 + 25 * eInOut(p(lt, .3, .5)))})`); vis(spoon, sOn);
      salt.forEach(s => { const ph = (t * 1.5 + s.d) % 1; s.c.setAttribute('x', f1(cx + 40 + s.x)); s.c.setAttribute('y', f1(lerp(880, top + 40, ph))); vis(s.c, sOn * (lt > .5 ? 1 : 0) * (1 - ph)); });
      tm.set(eInOut(p(lt, D * .3, D * .55)), 60); vis(tm.g, clamp(p(lt, D * .25, .3)));
    } else {
      // dos viajes de la mano: baja al agua, coge, sube, al escurridor, suelta
      const N = 2, seg = (D * .85) / N, i = Math.min(N - 1, Math.floor(Math.max(0, lt - D * .1) / seg)), loc = clamp((lt - D * .1 - i * seg) / seg);
      const P = [[cx + 40, 790], [cx - 10, 1180], [cx + 20, 800], [860, 1000], [860, 1010]];
      const seg4 = [0, .25, .5, .8, 1]; let k = 0; while (k < 3 && loc > seg4[k + 1]) k++;
      const u = eInOut(clamp((loc - seg4[k]) / (seg4[k + 1] - seg4[k])));
      const hx = lerp(P[k][0], P[k + 1][0], u), hy = lerp(P[k][1], P[k + 1][1], u);
      hand.setAttribute('transform', `translate(${f1(hx)},${f1(hy)})`); vis(hand, clamp(p(lt, D * .05, .3)) * (1 - p(lt, D * .95, .2)));
      const holding = loc > .25 && loc < .9;
      vis(carry, holding ? 1 : 0);
      // las almejas del bol desaparecen por viajes; las del escurridor aparecen
      cl.forEach((c, j) => { const gone = (j < 4 && (i > 0 || loc > .25)) || (j >= 4 && i === 1 && loc > .25); vis(c.g, gone ? 0 : 1); });
      colClams.forEach((c, j) => { const shown = (j < 3 && (i > 0 || loc > .9)) || (j >= 3 && i === 1 && loc > .9); vis(c.g, shown ? 1 : 0); });
      // goteo al sacar
      vis(surf, 1);
    }
  };
};

// ---- CERRADA (ojo): en la cazuela abierta, la única que no se abre sube y va al plato de descarte ----
ILL.cerrada = (box, o) => {
  const svg = page(box, DEFS), defs = svg.querySelector('defs'), root = G(svg);
  const cx = 470, cy = 1150, RX = 340, RY = 140;
  mk('ellipse', { cx, cy: cy + 185, rx: RX + 16, ry: 38, fill: 'rgba(0,0,0,.45)' }, root);
  mk('path', { d: `M${cx - RX},${cy} A${RX},${RY} 0 0 0 ${cx + RX},${cy} L${cx + RX - 26},${cy + 128} Q${cx + RX - 50},${cy + 180} ${cx},${cy + 182} Q${cx - RX + 50},${cy + 180} ${cx - RX + 26},${cy + 128}Z`, fill: 'url(#gClay)', stroke: K.clayDark, 'stroke-width': 5 }, root);
  mk('ellipse', { cx, cy, rx: RX, ry: RY, fill: K.clayRim, stroke: K.clayDark, 'stroke-width': 5 }, root);
  const cid = 'ce' + (++uid), cp = mk('clipPath', { id: cid }, defs); mk('ellipse', { cx, cy: cy + 6, rx: RX - 34, ry: RY - 28 }, cp);
  const ins = G(root, { 'clip-path': `url(#${cid})` });
  mk('ellipse', { cx, cy: cy + 10, rx: RX, ry: RY, fill: K.salsa }, ins);
  const spots = [[-200, -30], [-80, -45], [60, -48], [190, -30], [-230, 40], [-110, 35], [120, 38], [230, 40], [-150, 95], [-10, 100], [140, 92]];
  spots.forEach(([dx, dy], i) => almeja(ins, cx + dx, cy + 8 + dy, 50, { open: 1, rot: (rnd() - .5) * 50, sauce: true }));
  perejil(ins, 40, cx, cy + 10, 280, 100);
  // la cerrada, en el centro
  const bad = G(root), B = almeja(bad, 0, 0, 52, { open: 0 });
  const ring = mk('ellipse', { cx: 0, cy: 0, rx: 80, ry: 70, fill: 'none', stroke: '#FFE08A', 'stroke-width': 7 }, bad);
  // plato de descarte con cruz
  const plate = G(root, { transform: 'translate(900,1240)' });
  plate.innerHTML = `<ellipse cx="0" cy="18" rx="112" ry="30" fill="rgba(0,0,0,.4)"/><ellipse cx="0" cy="0" rx="110" ry="40" fill="#e9e4da" stroke="#9a9488" stroke-width="5"/><ellipse cx="0" cy="0" rx="76" ry="24" fill="#d8d1c3"/>`;
  const x = G(root);
  x.innerHTML = `<circle r="56" fill="${K.red}" stroke="${K.cream}" stroke-width="7"/><path d="M-24,-24 L24,24 M24,-24 L-24,24" stroke="${K.cream}" stroke-width="13" stroke-linecap="round"/>`;
  const steam = G(root), st = [0, 1, 2].map(() => mk('path', { fill: 'none', stroke: '#fff', 'stroke-linecap': 'round', 'stroke-width': 14 }, steam));
  return (lt, D, t) => {
    appear(root, lt, false);
    st.forEach((pp, i) => { pp.setAttribute('d', steamD(cx - 150 + i * 150, cy - 70, i, t, 160)); pp.setAttribute('opacity', f1(.1 + .05 * Math.sin(t * 1.3 + i))); });
    const pulse = .5 + .5 * Math.sin(t * 6), ringOn = clamp(p(lt, D * .1, .3)) * (1 - p(lt, D * .4, .2));
    ring.setAttribute('opacity', f1(ringOn * (.4 + .6 * pulse))); ring.setAttribute('transform', `scale(${f1(1 + .08 * pulse)})`);
    const up = eInOut(p(lt, D * .35, D * .25)), over = eInOut(p(lt, D * .55, D * .2));
    const bx = lerp(lerp(cx, cx + 40, up), 900, over), by = lerp(lerp(cy + 20, cy - 260, up), 1225, over);
    bad.setAttribute('transform', `translate(${f1(bx)},${f1(by)}) rotate(${f1(Math.sin(t * 3) * 6 * up * (1 - over))})`);
    const xk = eBack(p(lt, D * .72, .4)); x.setAttribute('transform', `translate(950,1130) scale(${f1(xk)})`); vis(x, xk > 0 ? 1 : 0);
  };
};
