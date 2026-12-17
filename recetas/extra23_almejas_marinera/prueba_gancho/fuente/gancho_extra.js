
// ======================= PRUEBA DE GANCHO (reels de prueba) =======================
// Cuatro arranques con PLANOS DISTINTOS entre sí y del feed (el feed: cazuela entera de 3/4, lejos, y el pan que moja).
// A · MACRO: tres almejas enormes abiertas en la salsa; la cuchara de madera las napa con salsa espesa y brillante.
// B · CENITAL: la cazuela vista desde arriba (un círculo) que gira despacio; un tenedor saca una almeja hacia la cámara.
// C · LATERAL BAJO: la cazuela a ras de mesa, montaña de almejas abiertas por encima del borde; la tapa se va y sale el vapor.
// D · ACCIÓN EN PRIMER PLANO: el borde de la cazuela muy cerca y un trozo de pan grande que barre la salsa y sale empapado.
// Nada cruza el título ni la píldora: la ilustración se funde a transparente por arriba (y≈620–690) y por abajo (≈1430–1520).
SCENES.gancho = ({ s, add }) => {
  add(s.badge, 'rn', '', { instant: true });
  add(md(s.title), 'c title hk', `top:296px;padding:0 30px${s.titleSize ? ';font-size:' + s.titleSize + 'px' : ''}`, { instant: true });
  add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1530px', { instant: true });
};
const DEFS_G = `
<radialGradient id="gSalsaM" gradientUnits="userSpaceOnUse" cx="430" cy="1000" r="760"><stop offset="0" stop-color="#F08048"/><stop offset=".45" stop-color="#C4471C"/><stop offset="1" stop-color="#7d2a0e"/></radialGradient>
<radialGradient id="gSalsaR" cx=".42" cy=".38" r=".7"><stop offset="0" stop-color="#E8703A"/><stop offset=".6" stop-color="#C4471C"/><stop offset="1" stop-color="#8a3010"/></radialGradient>
<linearGradient id="gClayS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D98251"/><stop offset=".35" stop-color="#A9542E"/><stop offset="1" stop-color="#5c2410"/></linearGradient>
<linearGradient id="fadeV" gradientUnits="userSpaceOnUse" x1="0" y1="620" x2="0" y2="1520"><stop offset="0" stop-color="#000"/><stop offset=".08" stop-color="#fff"/><stop offset=".9" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>
<linearGradient id="fadeH" gradientUnits="userSpaceOnUse" x1="26" y1="0" x2="1054" y2="0"><stop offset="0" stop-color="#000"/><stop offset=".06" stop-color="#fff"/><stop offset=".94" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>`;
// envuelve todo lo que se dibuje en dos máscaras de fundido (vertical y, si h, horizontal); devuelve el grupo interior
const fundido = (svg, h) => {
  const defs = svg.querySelector('defs'), id = 'fd' + (++uid);
  defs.insertAdjacentHTML('beforeend', DEFS_G + `<mask id="${id}v" maskUnits="userSpaceOnUse" x="0" y="0" width="1080" height="1920"><rect width="1080" height="1920" fill="url(#fadeV)"/></mask>
    <mask id="${id}h" maskUnits="userSpaceOnUse" x="0" y="0" width="1080" height="1920"><rect width="1080" height="1920" fill="url(#fadeH)"/></mask>`);
  const mv = mk('g', { mask: `url(#${id}v)` }, svg), mh = G(mv, h ? { mask: `url(#${id}h)` } : {});
  return mh;
};
const wavyM = (cx, cy, r, ry, wob, n = 30) => {
  let d = ''; for (let i = 0; i <= n; i++) { const a = i / n * 6.283, w = 1 + .08 * Math.sin(a * 5 + wob) + .05 * Math.sin(a * 9 + wob * .7); d += `${i ? ' L' : 'M'}${f1(cx + Math.cos(a) * r * w)},${f1(cy + Math.sin(a) * ry * w)}`; }
  return d + 'Z';
};
const gotaM = (el, x, y, l, w = 1) => el.setAttribute('d', `M${f1(x - 8 * w)},${f1(y)} Q${f1(x - 16 * w)},${f1(y + l)} ${f1(x)},${f1(y + l + 10 * w)} Q${f1(x + 16 * w)},${f1(y + l)} ${f1(x + 8 * w)},${f1(y)}Z`);
// salsa por encima de una almeja (napada): mancha brillante sobre la carne
const napa = (parent, r) => {
  const g = G(parent);
  mk('path', { d: `M${f1(-r * .62)},${f1(-r * .05)} C${f1(-r * .5)},${f1(-r * .5)} ${f1(r * .45)},${f1(-r * .5)} ${f1(r * .62)},${f1(-r * .02)} C${f1(r * .7)},${f1(r * .4)} ${f1(r * .2)},${f1(r * .62)} ${f1(-r * .1)},${f1(r * .55)} C${f1(-r * .5)},${f1(r * .5)} ${f1(-r * .7)},${f1(r * .3)} ${f1(-r * .62)},${f1(-r * .05)}Z`, fill: 'url(#gSalsaR)', stroke: '#7d2a0e', 'stroke-width': f1(r * .03) }, g);
  mk('path', { d: `M${f1(-r * .35)},${f1(-r * .22)} Q${f1(-r * .05)},${f1(-r * .38)} ${f1(r * .28)},${f1(-r * .25)}`, fill: 'none', stroke: '#fff', 'stroke-width': f1(r * .07), 'stroke-linecap': 'round', opacity: .75 }, g);
  mk('circle', { cx: f1(r * .3), cy: f1(r * .18), r: f1(r * .05), fill: '#fff', opacity: .8 }, g);
  return g;
};
// tenedor de acero visto desde arriba: punta de los dientes en (0,0), mango hacia abajo a la derecha
const tenedor = parent => {
  const g = G(parent);
  g.innerHTML = `<g transform="translate(14,18)" opacity=".3"><path d="M30,70 L250,330" stroke="#000" stroke-width="30" stroke-linecap="round"/></g>
  <path d="M30,70 L250,330" stroke="url(#gSteel)" stroke-width="28" stroke-linecap="round"/>
  <path d="M-30,-10 Q-34,52 22,80 Q62,64 74,16" fill="none" stroke="url(#gSteel)" stroke-width="22" stroke-linecap="round"/>
  ${[-26, -6, 14, 34].map((x, i) => `<path d="M${x + i * 4},${-6 + i * 6} L${x + i * 4 - 20},${-70 + i * 8}" stroke="#d7dde2" stroke-width="11" stroke-linecap="round"/>`).join('')}`;
  return g;
};

ILL.almejasG = (box, o) => {
  const sv = seed, v = o.v;   // lo que se dibuja aquí no altera el azar de las escenas siguientes (iguales en A–D)
  const svg = page(box, DEFS), defs = svg.querySelector('defs');
  let draw;
  if (v === 'A') {   // MACRO: tres almejas enormes en la salsa; la cuchara de madera las napa
    const W0 = fundido(svg, true), root = G(W0);
    // borde de la cazuela al fondo (arco ancho) y la salsa llenando el plano
    mk('path', { d: 'M-120,900 Q540,640 1200,900 L1200,820 Q540,560 -120,820Z', fill: K.clayRim, stroke: K.clayDark, 'stroke-width': 6 }, root);
    mk('path', { d: 'M-120,900 Q540,650 1200,900 L1200,1700 L-120,1700Z', fill: 'url(#gSalsaM)' }, root);
    mk('path', { d: 'M-120,900 Q540,650 1200,900', fill: 'none', stroke: '#5a2010', 'stroke-width': 14, opacity: .7 }, root);
    const bub = [...Array(10)].map(() => ({ c: mk('circle', { fill: 'none', stroke: 'rgba(255,230,200,.7)', 'stroke-width': 4 }, root), x: 120 + rnd() * 840, y: 880 + rnd() * 520, ph: rnd(), sp: .6 + rnd() * .6 }));
    // brillos largos de la salsa
    [['M100,1000 Q300,900 520,880', 16, .35], ['M640,900 Q820,920 980,1010', 12, .3], ['M80,1380 Q300,1330 420,1360', 10, .25]].forEach(([d, w, op]) => mk('path', { d, fill: 'none', stroke: '#fff', 'stroke-width': w, 'stroke-linecap': 'round', opacity: op }, root));
    const cG = G(root);
    const cl = [[300, 930, 130, -18], [790, 950, 140, 22], [250, 1210, 190, -10], [800, 1230, 185, 14], [540, 1120, 235, 4]]
      .map(([x, y, r, rot]) => ({ a: almeja(cG, x, y, r, { open: 1, rot, sauce: true }), x, y, r }));
    cl.forEach(c => c.a.g.setAttribute('transform', `translate(${c.x},${c.y}) rotate(${f1(c.a.rot)}) scale(1,.86)`));
    const front = cl[4], nap = napa(G(cG, { transform: `translate(${front.x},${front.y + 10}) scale(1,.86)` }), front.r);
    perejil(root, 40, 540, 1120, 470, 300);
    // cuchara de madera (grande) que napa
    const spG = G(root), sp = cucharaMadera(spG);
    const stream = mk('path', { fill: 'none', stroke: K.salsa, 'stroke-linecap': 'round' }, root);
    const streamS = mk('path', { fill: 'none', stroke: '#F08048', 'stroke-linecap': 'round', opacity: .8 }, root);
    const drip = mk('path', { fill: K.salsa, stroke: '#7d2a0e', 'stroke-width': 3 }, root);
    const rings = [0, 1].map(() => mk('ellipse', { fill: 'none', stroke: '#FFD3B0', 'stroke-width': 5 }, root));
    draw = (lt, D, t) => {
      bub.forEach(b => { const ph = (t * b.sp + b.ph) % 1; b.c.setAttribute('cx', f1(b.x)); b.c.setAttribute('cy', f1(b.y)); b.c.setAttribute('r', f1(3 + ph * 10)); b.c.setAttribute('opacity', f1((1 - ph) * .6)); });
      const tilt = eInOut(p(lt, 0, .7)), away = eInOut(p(lt, 1.5, .9));
      const sx = lerp(720, 650, tilt) + 260 * away, sy = lerp(800, 830, tilt) - 160 * away;
      sp.setAttribute('transform', `translate(${f1(sx)},${f1(sy)}) rotate(${f1(lerp(-10, 35, tilt) - 20 * away)}) scale(1.7)`);
      vis(spG, 1 - clamp(p(lt, 1.9, .4)));
      const pour = clamp(p(lt, .35, .25)) * (1 - p(lt, 1.35, .3));
      const mx = sx - 40, my = sy + 40;
      const dsv = `M${f1(mx)},${f1(my)} Q${f1(mx - 30)},${f1((my + front.y) / 2)} ${f1(front.x + 10)},${f1(front.y - 20)}`;
      stream.setAttribute('d', dsv); stream.setAttribute('stroke-width', f1(6 + 34 * pour)); vis(stream, pour > .02 ? 1 : 0);
      streamS.setAttribute('d', dsv); streamS.setAttribute('stroke-width', f1(3 + 8 * pour)); vis(streamS, pour > .02 ? .8 : 0);
      const cover = clamp(p(lt, .45, 1.0));
      nap.setAttribute('opacity', f1(cover * .72)); nap.setAttribute('transform', `translate(${f1(front.r * .12)},${f1(front.r * .18)}) scale(${f1(lerp(.3, .62, eOut(cover)) * 100) / 100})`);
      rings.forEach((r, i) => { const k = p(lt, .5 + i * .35, .9); r.setAttribute('cx', front.x); r.setAttribute('cy', front.y + 150); r.setAttribute('rx', f1(180 + 200 * k)); r.setAttribute('ry', f1(40 + 50 * k)); r.setAttribute('opacity', f1(k > 0 && k < 1 ? .5 * (1 - k) : 0)); });
      const dk = p(lt, 1.6, .8); gotaM(drip, front.x + 120, front.y + 120 + 120 * dk * dk, 20 + 40 * Math.sin(dk * Math.PI), 1.6); vis(drip, dk > 0 && dk < 1 ? 1 : 0);
      root.setAttribute('transform', `translate(540,1120) scale(${f1(lerp(1.0, 1.06, eInOut(p(lt, 0, 2.6))) * 1000) / 1000}) rotate(${f1(lerp(-1.2, 1.2, p(lt, 0, 2.6)))}) translate(-540,-1120)`);
    };
  } else if (v === 'B') {   // CENITAL: la cazuela desde arriba; un tenedor saca una almeja hacia la cámara
    const W0 = fundido(svg, false), root = G(W0);
    const cx = 540, cy = 1075, R = 430;
    const plate = G(root);
    mk('circle', { cx: cx + 24, cy: cy + 28, r: R + 8, fill: 'rgba(0,0,0,.45)' }, plate);
    [-1, 1].forEach(sg => mk('path', { d: `M${cx + sg * (R - 10)},${cy - 50} q${sg * 70},10 ${sg * 72},50 q${sg * -2},40 ${sg * -72},50Z`, fill: K.clay, stroke: K.clayDark, 'stroke-width': 6 }, plate));
    mk('circle', { cx, cy, r: R, fill: K.clayRim, stroke: K.clayDark, 'stroke-width': 7 }, plate);
    mk('circle', { cx, cy, r: R - 36, fill: '#5a2010' }, plate);
    mk('circle', { cx, cy, r: R - 46, fill: 'url(#gSalsaR)' }, plate);
    mk('path', { d: `M${cx - 300},${cy - 150} A${R - 30},${R - 30} 0 0 1 ${cx - 80},${cy - R + 40}`, fill: 'none', stroke: '#fff', 'stroke-width': 12, 'stroke-linecap': 'round', opacity: .3 }, plate);
    const pos = [];
    for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283 + .3; pos.push([cx + Math.cos(a) * 270, cy + Math.sin(a) * 270, 70, a * 57.3 + 90]); }
    for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283 + 1; pos.push([cx + Math.cos(a) * 130, cy + Math.sin(a) * 130, 66, a * 57.3 - 90]); }
    const pick = [cx + 10, cy + 10, 78, 20];
    pos.forEach(([x, y, r, rot]) => almeja(plate, x, y, r, { open: 1, rot, sauce: true }));
    perejil(plate, 70, cx, cy, 340, 340);
    const hole = mk('ellipse', { cx: pick[0], cy: pick[1] - 10, rx: 70, ry: 60, fill: '#7d2a0e', opacity: 0 }, plate);
    const pG = G(root), pc = almeja(pG, 0, 0, pick[2], { open: 1, rot: pick[3], sauce: true });
    const pNap = napa(G(pG), pick[2] * .9);
    const fk = tenedor(root);
    const drips = [0, 1].map(() => mk('circle', { fill: K.salsa, stroke: '#7d2a0e', 'stroke-width': 3 }, root));
    const rings = [0, 1].map(() => mk('circle', { fill: 'none', stroke: '#FFD3B0', 'stroke-width': 5 }, root));
    draw = (lt, D, t) => {
      plate.setAttribute('transform', `translate(${cx},${cy}) rotate(${f1(lerp(-7, 7, eInOut(p(lt, 0, 2.8))))}) translate(${-cx},${-cy})`);
      const reach = eInOut(p(lt, 0, .8)), lift = eInOut(p(lt, .95, 1.0));
      const px = pick[0] + 150 * lift, py = pick[1] + 60 * lift, ps = 1 + .9 * lift;
      pG.setAttribute('transform', `translate(${f1(px)},${f1(py)}) scale(${f1(ps * 100) / 100})`);
      pNap.setAttribute('opacity', f1(.55)); pNap.setAttribute('transform', `translate(10,14) scale(.55)`);
      const fx = lerp(pick[0] + 260, pick[0] + 30, reach) + 150 * lift + 30 * lift, fy = lerp(pick[1] + 250, pick[1] + 30, reach) + 60 * lift;
      fk.setAttribute('transform', `translate(${f1(fx)},${f1(fy)}) scale(${f1((1.1 + .5 * lift) * 100) / 100})`);
      hole.setAttribute('opacity', f1(.5 * clamp(lift * 3) * (1 - p(lt, 1.8, .8))));
      rings.forEach((r, i) => { const k = p(lt, 1.0 + i * .3, .9); r.setAttribute('cx', pick[0]); r.setAttribute('cy', pick[1]); r.setAttribute('r', f1(70 + 150 * k)); r.setAttribute('opacity', f1(k > 0 && k < 1 ? .5 * (1 - k) : 0)); });
      drips.forEach((d, i) => { const k = p(lt, 1.2 + i * .4, .6); d.setAttribute('cx', f1(lerp(px - 20, pick[0] + 40, k))); d.setAttribute('cy', f1(lerp(py + 70, pick[1] + 30, k))); d.setAttribute('r', f1(20 * (1 - k * .6))); vis(d, k > 0 && k < 1 ? 1 : 0); });
    };
  } else if (v === 'C') {   // LATERAL BAJO: la cazuela a ras de mesa con la montaña de almejas; la tapa se va y sale el vapor
    const W0 = fundido(svg, false), root = G(W0);
    const cx = 540, rimY = 1240, RX = 430, RY = 46;
    mk('rect', { x: 40, y: 1408, width: 1000, height: 70, rx: 30, fill: '#3a1a0c', opacity: .8 }, root);
    mk('path', { d: 'M150,1412 H930', stroke: '#FFD3A8', 'stroke-width': 4, opacity: .25, 'stroke-linecap': 'round' }, root);
    const pot = G(root);
    mk('ellipse', { cx, cy: 1410, rx: RX + 10, ry: 26, fill: 'rgba(0,0,0,.5)' }, pot);
    [-1, 1].forEach(sg => mk('path', { d: `M${cx + sg * (RX - 14)},${rimY + 20} q${sg * 60},-4 ${sg * 66},28 q${sg * -2},30 ${sg * -56},34Z`, fill: K.clay, stroke: K.clayDark, 'stroke-width': 5 }, pot));
    mk('path', { d: `M${cx - RX},${rimY} L${cx - RX + 40},${rimY + 140} Q${cx - RX + 70},${rimY + 172} ${cx},${rimY + 174} Q${cx + RX - 70},${rimY + 172} ${cx + RX - 40},${rimY + 140} L${cx + RX},${rimY}Z`, fill: 'url(#gClayS)', stroke: K.clayDark, 'stroke-width': 5 }, pot);
    mk('path', { d: `M${cx - RX + 50},${rimY + 50} Q${cx - 200},${rimY + 80} ${cx - 60},${rimY + 78}`, fill: 'none', stroke: '#F2A877', 'stroke-width': 12, 'stroke-linecap': 'round', opacity: .35 }, pot);
    // montaña de almejas (vistas de lado: aplastadas en vertical), de atrás adelante
    const heap = G(root);
    mk('path', { d: `M${cx - RX + 20},${rimY} Q${cx - 330},${rimY - 300} ${cx},${rimY - 330} Q${cx + 330},${rimY - 300} ${cx + RX - 20},${rimY}Z`, fill: 'url(#gSalsaR)', stroke: '#7d2a0e', 'stroke-width': 4 }, heap);
    [['M200,1140 Q300,980 470,930', 18, .4], ['M720,960 Q820,1010 880,1120', 12, .3]].forEach(([d, w, op]) => mk('path', { d, fill: 'none', stroke: '#fff', 'stroke-width': w, 'stroke-linecap': 'round', opacity: op }, heap));
    const rows = [[rimY - 250, 2, 190, 78], [rimY - 185, 3, 200, 86], [rimY - 115, 4, 190, 92], [rimY - 40, 5, 170, 96]];
    rows.forEach(([y, n, gap, r], ri) => { for (let i = 0; i < n; i++) { const x = cx + (i - (n - 1) / 2) * gap + (ri % 2 ? 18 : -12); const a = almeja(heap, x, y, r, { open: 1, rot: (rnd() - .5) * 40, sauce: true }); a.g.setAttribute('transform', `translate(${f1(x)},${f1(y)}) rotate(${f1(a.rot)}) scale(1,.72)`); } });
    perejil(heap, 50, cx, rimY - 140, 360, 130);
    // salsa que rebosa por el borde delantero
    [[-250, 60], [-60, 80], [170, 70], [330, 50]].forEach(([dx, l]) => mk('path', { d: `M${cx + dx - 40},${rimY + 30} Q${cx + dx - 30},${rimY + 40 + l} ${cx + dx},${rimY + 46 + l} Q${cx + dx + 30},${rimY + 40 + l} ${cx + dx + 40},${rimY + 30}Z`, fill: K.salsa, stroke: '#7d2a0e', 'stroke-width': 3 }, root));
    [['M260,1080 Q400,1020 520,1010', 12, .45], ['M640,1030 Q760,1050 840,1110', 9, .35]].forEach(([d, w, op]) => mk('path', { d, fill: 'none', stroke: '#fff', 'stroke-width': w, 'stroke-linecap': 'round', opacity: op }, heap));
    // borde delantero de la cazuela, por delante de la montaña
    mk('path', { d: `M${cx - RX},${rimY} A${RX},${RY} 0 0 0 ${cx + RX},${rimY}`, fill: 'none', stroke: K.clayRim, 'stroke-width': 22, 'stroke-linecap': 'round' }, root);
    mk('path', { d: `M${cx - RX + 10},${rimY + 6} A${RX - 10},${RY - 4} 0 0 0 ${cx + RX - 10},${rimY + 6}`, fill: 'none', stroke: K.clayDark, 'stroke-width': 4, opacity: .7 }, root);
    // vapor que sale al destapar
    const steam = G(root), st = [0, 1, 2, 3, 4].map(() => mk('path', { fill: 'none', stroke: '#fff', 'stroke-linecap': 'round', 'stroke-width': 22 }, steam));
    const puffs = [...Array(7)].map((_, i) => ({ c: mk('ellipse', { fill: '#FFF1DF' }, steam), x: cx - 330 + i * 110, d: (i % 3) * .18 + (i % 2) * .1 }));
    // tapa de barro (de lado), que sube y se va hacia la derecha
    const lid = G(root);
    lid.innerHTML = `<path d="M${-RX + 6},0 Q${-RX + 40},-150 0,-168 Q${RX - 40},-150 ${RX - 6},0 A${RX - 6},${RY} 0 0 1 ${-RX + 6},0Z" fill="url(#gClayS)" stroke="${K.clayDark}" stroke-width="6"/><path d="M${-RX + 80},-40 Q-140,-150 140,-150" fill="none" stroke="#F2A877" stroke-width="14" stroke-linecap="round" opacity=".45"/><ellipse cx="0" cy="-172" rx="54" ry="20" fill="${K.clayRim}" stroke="${K.clayDark}" stroke-width="6"/>`;
    draw = (lt, D, t) => {
      const up = eInOut(p(lt, 0, 1.1));
      lid.setAttribute('transform', `translate(${f1(cx + 90 * up)},${f1(rimY - 250 - 190 * up)}) rotate(${f1(lerp(-5, 12, up))}) scale(${f1(lerp(.92, .78, up) * 100) / 100})`);
      vis(lid, 1 - clamp(p(lt, .55, .45)));
      const s = clamp(p(lt, .1, .4));
      st.forEach((pp, i) => { pp.setAttribute('d', steamD(cx - 280 + i * 140, rimY - 220, i, t * 1.4, 320)); pp.setAttribute('opacity', f1((.16 + .06 * Math.sin(t * 2 + i)) * s * (1 - .5 * p(lt, 1.8, 1)))); });
      puffs.forEach(pf => { const k = clamp(p(lt, .05 + pf.d, 1.4)); pf.c.setAttribute('cx', f1(pf.x + 20 * Math.sin(k * 4 + pf.x))); pf.c.setAttribute('cy', f1(lerp(rimY - 200, 760, eOut(k)))); pf.c.setAttribute('rx', f1(40 + 80 * k)); pf.c.setAttribute('ry', f1(30 + 50 * k)); pf.c.setAttribute('opacity', f1(k > 0 && k < 1 ? .1 * Math.sin(Math.PI * k) : 0)); });
      root.setAttribute('transform', `translate(${f1(lerp(-14, 10, eInOut(p(lt, 0, 2.6))))},${f1(lerp(-20, 0, eInOut(p(lt, 0, 2.6))))})`);
    };
  } else {   // D: ACCIÓN EN PRIMER PLANO: el pan grande barre la salsa y sale empapado
    const W0 = fundido(svg, true), root = G(W0);
    const cx = 540, cy = 1060, RX = 620, RY = 300;
    mk('ellipse', { cx, cy, rx: RX, ry: RY, fill: K.clayRim, stroke: K.clayDark, 'stroke-width': 8 }, root);
    mk('ellipse', { cx, cy: cy + 8, rx: RX - 50, ry: RY - 42, fill: '#5a2010' }, root);
    const cid = 'cD' + (++uid), cp = mk('clipPath', { id: cid }, defs); mk('ellipse', { cx, cy: cy + 10, rx: RX - 56, ry: RY - 48 }, cp);
    const inside = G(root, { 'clip-path': `url(#${cid})` });
    mk('ellipse', { cx, cy: cy + 14, rx: RX - 50, ry: RY - 40, fill: 'url(#gSalsaM)' }, inside);
    const groove = mk('path', { fill: 'none', stroke: '#7d2a0e', 'stroke-linecap': 'round', opacity: 0 }, inside);
    const sheen = mk('path', { d: `M${cx - 380},${cy - 120} Q${cx - 150},${cy - 220} ${cx + 120},${cy - 200}`, fill: 'none', stroke: '#fff', 'stroke-width': 14, 'stroke-linecap': 'round', opacity: .3 }, inside);
    const spots = [[-360, -150, 92], [-180, -200, 92], [10, -215, 92], [200, -195, 92], [380, -140, 92], [-420, 0, 104], [-230, -40, 104], [230, -40, 104], [420, -10, 104], [-320, 140, 116], [-100, 170, 120], [330, 140, 116]];
    spots.forEach(([dx, dy, r]) => { const a = almeja(inside, cx + dx, cy + dy, r, { open: 1, rot: (rnd() - .5) * 50, sauce: true }); a.g.setAttribute('transform', `translate(${cx + dx},${cy + dy}) rotate(${f1(a.rot)}) scale(1,.8)`); });
    perejil(inside, 60, cx, cy, 520, 230);
    const bub = [...Array(8)].map(() => ({ c: mk('circle', { fill: 'none', stroke: 'rgba(255,230,200,.7)', 'stroke-width': 4 }, inside), x: cx - 400 + rnd() * 800, y: cy - 150 + rnd() * 300, ph: rnd(), sp: .6 + rnd() * .6 }));
    // pan grande en primer plano
    const bG = G(root), br = pan(bG);
    const drops = [0, 1, 2].map(() => mk('path', { fill: K.salsa, stroke: '#7d2a0e', 'stroke-width': 3 }, root));
    draw = (lt, D, t) => {
      bub.forEach(b => { const ph = (t * b.sp + b.ph) % 1; b.c.setAttribute('cx', f1(b.x)); b.c.setAttribute('cy', f1(b.y)); b.c.setAttribute('r', f1(3 + ph * 9)); b.c.setAttribute('opacity', f1((1 - ph) * .6)); });
      const sw = eInOut(p(lt, 0, .75)), lift = eInOut(p(lt, .8, .65));
      const bx = lerp(800, 330, sw) + 60 * lift, by = lerp(1090, 1150, sw) - 260 * lift;
      br.g.setAttribute('transform', `translate(${f1(bx)},${f1(by)}) rotate(${f1(lerp(70, 95, sw) - 50 * lift)}) scale(1.9)`);
      br.soak.setAttribute('opacity', f1(clamp(sw * 1.5) * .9));
      groove.setAttribute('d', `M${f1(cx + 300)},${f1(cy + 120)} Q${f1(cx + 60)},${f1(cy + 160)} ${f1(lerp(cx + 280, bx - 30, sw))},${f1(cy + 150)}`);
      groove.setAttribute('stroke-width', 46); groove.setAttribute('opacity', f1(.35 * clamp(sw * 2) * (1 - p(lt, 1.2, .5))));
      drops.forEach((d, i) => { const k = ((lt - .9) * 1.6 + i * .33) % 1; gotaM(d, bx - 30 + i * 26, by + 200 + k * 150, 18 + 20 * k, 1.5); vis(d, lift > .3 ? 1 - k : 0); });
      root.setAttribute('transform', `translate(540,1100) scale(${f1(lerp(1.0, 1.05, eInOut(p(lt, 0, 2.6))) * 1000) / 1000}) translate(-540,-1100)`);
    };
  }
  seed = sv;
  return (lt, D, t) => { svg.setAttribute('opacity', 1); draw(lt, D, t); };
};
