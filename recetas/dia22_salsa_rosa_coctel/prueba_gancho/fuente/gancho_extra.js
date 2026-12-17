
// ======================= PRUEBA DE GANCHO (reels de prueba) =======================
// Cuatro arranques con PLANOS DISTINTOS (retoque de la revisión: antes A, C y D eran la misma copa con el mismo encuadre).
// A: macro; la salsa llena el encuadre y una gamba grande se moja y sale cubierta, con una gota.
// B: cenital; la copa vista desde arriba (un círculo), gira despacio; la cuchara se hunde en la salsa espesa y sale llena.
// C: lateral bajo; la copa entera y grande (borde aplanado, como vista desde la mesa) con gambas colgando del borde;
//    una más cae y se engancha delante.
// D: primer plano de media naranja que se exprime sobre la copa: gotas, salpicaduras y anillos en la salsa.
// Nada cruza el título: en A, B y D la ilustración se funde a transparente por arriba (y≈600–660) y por abajo (≈1440–1550).
SCENES.gancho = ({ s, add }) => {
  add(s.badge, 'dia', '', { instant: true });
  add(md(s.title), 'c title hk', `top:292px;padding:0 30px${s.titleSize ? ';font-size:' + s.titleSize + 'px' : ''}`, { instant: true });
  add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1572px', { instant: true });
};
// copa con el borde más plano (ry propio): misma función que ILL.copa, solo cambia la elipse del borde
const copaRy = eval('(' + ILL.copa.toString().replace('ry = 74 * S', 'ry = (o.ry || 74) * S') + ')');
const DEFS_G = `
<radialGradient id="gSalsaG" cx=".38" cy=".28" r=".75"><stop offset="0" stop-color="#FFD3C3"/><stop offset=".45" stop-color="#F6A58E"/><stop offset="1" stop-color="#C9654D"/></radialGradient>
<radialGradient id="gSalsaA" gradientUnits="userSpaceOnUse" cx="430" cy="990" r="720"><stop offset="0" stop-color="#FFD8C8"/><stop offset=".4" stop-color="#F6A58E"/><stop offset="1" stop-color="#B8563F"/></radialGradient>
<radialGradient id="gSalsaB" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#FFCDBB"/><stop offset=".6" stop-color="#F6A58E"/><stop offset="1" stop-color="#D47258"/></radialGradient>
<linearGradient id="fadeV" gradientUnits="userSpaceOnUse" x1="0" y1="600" x2="0" y2="1550"><stop offset="0" stop-color="#000"/><stop offset=".063" stop-color="#fff"/><stop offset=".885" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>
<linearGradient id="fadeH" gradientUnits="userSpaceOnUse" x1="26" y1="0" x2="1054" y2="0"><stop offset="0" stop-color="#000"/><stop offset=".05" stop-color="#fff"/><stop offset=".95" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>`;
// envuelve el contenido de un svg en dos máscaras de fundido (vertical y horizontal); devuelve el grupo interior
const fundido = (svg, h) => {
  const defs = svg.querySelector('defs'), id = 'fd' + (++uid);
  defs.insertAdjacentHTML('beforeend', DEFS_G + `<mask id="${id}v" maskUnits="userSpaceOnUse" x="0" y="0" width="1080" height="1920"><rect width="1080" height="1920" fill="url(#fadeV)"/></mask>
    <mask id="${id}h" maskUnits="userSpaceOnUse" x="0" y="0" width="1080" height="1920"><rect width="1080" height="1920" fill="url(#fadeH)"/></mask>`);
  const mv = mk('g', { mask: `url(#${id}v)` }), mh = G(mv, h ? { mask: `url(#${id}h)` } : {});
  [...svg.childNodes].filter(n => n.tagName !== 'defs').forEach(n => mh.appendChild(n));
  svg.appendChild(mv);
  return mh;
};
const wavy = (cx, cy, r, ry, wob, n = 36) => {
  let d = ''; for (let i = 0; i <= n; i++) { const a = i / n * 6.283, w = 1 + .07 * Math.sin(a * 5 + wob) + .04 * Math.sin(a * 9 + wob * .7); d += `${i ? ' L' : 'M'}${f1(cx + Math.cos(a) * r * w)},${f1(cy + Math.sin(a) * ry * w)}`; }
  return d + 'Z';
};
const gota = (el, x, y, l, w = 1) => el.setAttribute('d', `M${f1(x - 8 * w)},${f1(y)} Q${f1(x - 16 * w)},${f1(y + l)} ${f1(x)},${f1(y + l + 10 * w)} Q${f1(x + 16 * w)},${f1(y + l)} ${f1(x + 8 * w)},${f1(y)}Z`);

ILL.copaG = (box, o) => {
  const sv = seed, v = o.v;   // lo que se dibuja aquí no altera el azar de las escenas siguientes (iguales en A–D)
  let draw;
  if (v === 'A') {   // MACRO: la salsa llena el encuadre; una gamba grande se moja y sale cubierta
    const svg = page(box, DEFS), W0 = fundido(svg, false), root = G(W0);
    const back = G(root);
    lechuga(back, 540, 1000, 440, 60, 40);
    gamba(back, 230, 1040, 2.0, -35); gamba(back, 850, 1040, 2.0, 35);
    const surfD = 'M100,1600 C70,1320 100,1120 240,1035 C335,982 425,962 540,958 C655,962 745,982 840,1035 C980,1120 1010,1320 980,1600Z';
    mk('path', { d: surfD, fill: 'url(#gSalsaA)', stroke: K.rosaDark, 'stroke-width': 6 }, root);
    const tc = 'cT' + (++uid); mk('path', { d: surfD }, mk('clipPath', { id: tc }, svg.querySelector('defs')));
    const tex = G(root, { 'clip-path': `url(#${tc})` });
    // textura: surcos de la salsa espesa (siguen la cúpula), un rizo de salsa y brillos
    [['M60,1210 Q540,1030 1020,1210', .3], ['M40,1330 Q540,1140 1040,1330', .24], ['M60,1450 Q540,1260 1020,1450', .18]]
      .forEach(([d, op]) => mk('path', { d, fill: 'none', stroke: K.rosaDark, 'stroke-width': 10, 'stroke-linecap': 'round', opacity: op }, tex));
    mk('path', { d: 'M700,1010 C760,960 830,985 815,1030 C800,1065 740,1050 760,1020', fill: 'none', stroke: K.rosaDark, 'stroke-width': 8, 'stroke-linecap': 'round', opacity: .35 }, tex);
    [['M150,1180 Q200,1070 320,1015', 20, .8], ['M380,990 Q460,972 520,970', 14, .85], ['M700,995 Q790,1012 860,1060', 12, .55], ['M230,1250 Q300,1160 440,1110', 10, .4], ['M640,1120 Q760,1130 850,1200', 9, .35]]
      .forEach(([d, w, op]) => mk('path', { d, fill: 'none', stroke: '#fff', 'stroke-width': w, 'stroke-linecap': 'round', opacity: op }, tex));
    [[600, 1460], [260, 1480], [820, 1420]].forEach(([x, y]) => mk('ellipse', { cx: x, cy: y, rx: 160, ry: 40, fill: '#7a3020', opacity: .12 }, tex));
    [[330, 1040, 10], [760, 1060, 7], [470, 1140, 6], [640, 1220, 8], [250, 1240, 5], [880, 1200, 6]].forEach(([x, y, r]) => mk('circle', { cx: x, cy: y, r, fill: '#fff', opacity: .75 }, root));
    [[400, 1090], [650, 1080], [560, 1200], [330, 1320], [780, 1300], [480, 1380]].forEach(([x, y], i) => mk('path', { d: `M${x},${y} l${8 + i * 2},-6`, stroke: K.leafDark, 'stroke-width': 7, 'stroke-linecap': 'round' }, root));
    // gamba: recortada por la superficie mientras está dentro
    const clip = 'cA' + (++uid), cp = mk('clipPath', { id: clip }, svg.querySelector('defs'));
    mk('path', { d: 'M0,0 H1080 V1600 H980 C1010,1320 980,1120 840,1045 C745,992 655,972 540,968 C425,972 335,992 240,1045 C100,1120 70,1320 100,1600 H0Z' }, cp);
    const gc = G(root, { 'clip-path': `url(#${clip})` }), gg = G(gc);
    gamba(gg, 0, 0, 2.6, 200);
    const coat = mk('path', { d: 'M-62,6 Q-70,52 -20,66 Q30,74 58,40 Q66,20 60,4 Q30,40 -10,38 Q-44,34 -62,6Z', fill: K.rosa, stroke: K.rosaDark, 'stroke-width': 4, transform: 'scale(2.08)' }, gg);
    const cs = mk('path', { d: 'M-40,44 Q-6,60 30,48', fill: 'none', stroke: '#fff', 'stroke-width': 7, 'stroke-linecap': 'round', transform: 'scale(2.08)' }, gg);
    const lip = mk('path', { fill: K.rosa, stroke: K.rosaDark, 'stroke-width': 4 }, root);
    const rings = [0, 1].map(() => mk('ellipse', { fill: 'none', stroke: '#fff', 'stroke-width': 5 }, root));
    const drip = mk('path', { fill: K.rosa, stroke: K.rosaDark, 'stroke-width': 3 }, root);
    draw = (lt, D, t) => {
      const down = eInOut(p(lt, 0, .75)), up = eInOut(p(lt, 1.0, .9));
      const x = 540 + 40 * up, y = 830 + 130 * down - 120 * up;
      gg.setAttribute('transform', `translate(${f1(x)},${f1(y)}) rotate(${f1(-8 + 16 * up)})`);
      const c = clamp(p(lt, .55, .3)); coat.setAttribute('opacity', f1(c)); cs.setAttribute('opacity', f1(c * .7));
      const sub = clamp(down - up * 1.6);   // cuánto está dentro
      lip.setAttribute('d', wavy(545, 960, 150 + 30 * sub, 26 + 6 * sub, t * 4)); lip.setAttribute('opacity', f1(clamp(sub * 3)));
      rings.forEach((r, i) => { const k = p(lt, .7 + i * .25, .9); r.setAttribute('cx', 545); r.setAttribute('cy', 966); r.setAttribute('rx', f1(150 + 260 * k)); r.setAttribute('ry', f1(28 + 50 * k)); r.setAttribute('opacity', f1(k > 0 && k < 1 ? .6 * (1 - k) : 0)); });
      const dk = p(lt, 1.35, .9), dl = 20 + 70 * Math.sin(dk * Math.PI);
      gota(drip, x - 20, y + 120, dl, 1.8); drip.setAttribute('opacity', dk > 0 && dk < 1 ? 1 : 0);
      root.setAttribute('transform', `translate(540,1150) scale(${f1(lerp(1.0, 1.05, eInOut(p(lt, 0, 2.6))) * 1000) / 1000}) rotate(${f1(lerp(1.5, -1.5, p(lt, 0, 2.6)))}) translate(-540,-1150)`);
    };
  } else if (v === 'B') {   // CENITAL: copa vista desde arriba; la cuchara se hunde en la salsa y sale llena
    const svg = page(box, DEFS), W0 = fundido(svg, false), root = G(W0);
    const cx = 540, cy = 1075, R = 420;
    const plate = G(root);
    mk('circle', { cx: cx + 22, cy: cy + 26, r: R + 6, fill: 'rgba(0,0,0,.35)' }, plate);
    mk('circle', { cx, cy, r: R, fill: 'url(#gGlass)', stroke: '#e9f6f6', 'stroke-width': 9 }, plate);
    mk('circle', { cx, cy, r: R - 34, fill: '#9fd06a', stroke: 'rgba(255,255,255,.5)', 'stroke-width': 4 }, plate);
    lechuga(plate, cx, cy, R - 70, R - 70, 90);
    for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283 + .2; gamba(plate, cx + Math.cos(a) * 285, cy + Math.sin(a) * 285, 1.05, a * 57.3 + 90); }
    [.9, 2.5, 4.0, 5.4].forEach(a => gamba(plate, cx + Math.cos(a) * (R - 6), cy + Math.sin(a) * (R - 6), 1.05, a * 57.3 + 90));
    const lem = G(plate, { transform: `translate(${cx - 250},${cy + 250}) rotate(40)` });
    lem.innerHTML = `<path d="M-70,0 A70,70 0 0 0 70,0Z" fill="#FFE45C" stroke="#E2B52A" stroke-width="6"/><path d="M-56,4 A56,56 0 0 0 56,4Z" fill="#FFF3A8"/>`;
    const sauce = mk('path', { fill: 'url(#gSalsaB)', stroke: K.rosaDark, 'stroke-width': 5 }, plate);
    const swirl = mk('path', { fill: 'none', stroke: K.rosaDark, 'stroke-width': 7, 'stroke-linecap': 'round', opacity: .3 }, plate);
    let sd = ''; for (let a = 0; a < 3.2 * 6.283; a += .2) { const r = 20 + a * 9; sd += (a ? ' L' : 'M') + f1(cx + Math.cos(a) * r) + ',' + f1(cy + Math.sin(a) * r); }
    swirl.setAttribute('d', sd);
    [['M440,990 Q500,940 590,960', 16, .75], ['M610,1170 Q660,1150 690,1110', 10, .5], ['M450,1150 Q480,1175 520,1180', 8, .4]].forEach(([d, w, op]) => mk('path', { d, fill: 'none', stroke: '#fff', 'stroke-width': w, 'stroke-linecap': 'round', opacity: op }, plate));
    [[500, 1010], [600, 1060], [470, 1100], [570, 1140], [650, 1010], [530, 1180]].forEach(([x, y], i) => mk('path', { d: `M${x},${y} l${7 + i},-7`, stroke: K.leafDark, 'stroke-width': 7, 'stroke-linecap': 'round' }, plate));
    const dent = mk('ellipse', { rx: 70, ry: 52, fill: K.rosaDark, opacity: 0 }, plate);
    const rings = [0, 1].map(() => mk('circle', { fill: 'none', stroke: '#fff', 'stroke-width': 5 }, root));
    // cuchara vista desde arriba: cazo (0,0), mango hacia arriba a la derecha
    const sp = G(root);
    mk('path', { d: 'M40,-40 L250,-250', stroke: 'rgba(0,0,0,.25)', 'stroke-width': 26, 'stroke-linecap': 'round', transform: 'translate(14,16)' }, sp);
    mk('path', { d: 'M40,-40 L250,-250', stroke: 'url(#gSteel)', 'stroke-width': 24, 'stroke-linecap': 'round' }, sp);
    mk('ellipse', { rx: 92, ry: 66, fill: 'url(#gSteel)', stroke: '#6b7884', 'stroke-width': 5, transform: 'rotate(-45)' }, sp);
    const heap = mk('ellipse', { rx: 76, ry: 54, fill: 'url(#gSalsaB)', stroke: K.rosaDark, 'stroke-width': 4, transform: 'rotate(-45)' }, sp);
    const heapS = mk('path', { d: 'M-40,-6 Q-20,-36 14,-38', fill: 'none', stroke: '#fff', 'stroke-width': 9, 'stroke-linecap': 'round' }, sp);
    const cover = mk('path', { fill: K.rosa, stroke: K.rosaDark, 'stroke-width': 4 }, root);
    const drip = mk('circle', { fill: K.rosa, stroke: K.rosaDark, 'stroke-width': 3 }, root);
    draw = (lt, D, t) => {
      plate.setAttribute('transform', `translate(${cx},${cy}) rotate(${f1(lerp(-8, 8, eInOut(p(lt, 0, 2.8))))}) scale(${f1(lerp(1.0, 1.05, p(lt, 0, 2.8)) * 1000) / 1000}) translate(${-cx},${-cy})`);
      sauce.setAttribute('d', wavy(cx, cy, 215, 205, t * 1.2));
      const down = eInOut(p(lt, 0, .8)), up = eInOut(p(lt, 1.05, .9));
      const dx = cx + 40, dy = cy - 10;
      const x = lerp(dx + 120, dx, down) + 130 * up, y = lerp(dy - 120, dy, down) - 130 * up, s = lerp(1.3, .95, down) + .35 * up;
      sp.setAttribute('transform', `translate(${f1(x)},${f1(y)}) scale(${f1(s * 100) / 100})`);
      const full = clamp(p(lt, .9, .25)); heap.setAttribute('opacity', f1(full)); heapS.setAttribute('opacity', f1(full * .8));
      const inside = clamp(p(lt, .45, .35)) * (1 - p(lt, 1.05, .3));
      cover.setAttribute('d', wavy(x - 4, y + 4, 105 * s, 82 * s, t * 5, 24)); cover.setAttribute('opacity', f1(inside));
      dent.setAttribute('cx', dx); dent.setAttribute('cy', dy); dent.setAttribute('opacity', f1(.35 * clamp(p(lt, 1.1, .2)) * (1 - p(lt, 1.7, .7))));
      rings.forEach((r, i) => { const k = p(lt, .6 + i * .3, .9); r.setAttribute('cx', dx); r.setAttribute('cy', dy); r.setAttribute('r', f1(80 + 150 * k)); r.setAttribute('opacity', f1(k > 0 && k < 1 ? .55 * (1 - k) : 0)); });
      const dk = p(lt, 1.4, .6);
      drip.setAttribute('cx', f1(lerp(x - 30, dx + 60, dk))); drip.setAttribute('cy', f1(lerp(y + 30, dy + 40, dk))); drip.setAttribute('r', f1(24 * (1 - dk * .7)));
      drip.setAttribute('opacity', dk > 0 && dk < 1 ? 1 : 0);
    };
  } else if (v === 'C') {   // LATERAL BAJO: copa entera y grande, gambas colgando del borde; una cae y se engancha
    const inner = copaRy(box, { mode: 'final', rim: 860, s: 1.2, ry: 16 });
    const root0 = box.firstChild.querySelector(':scope > g'), tbl = mk('g', {}); box.firstChild.insertBefore(tbl, root0);
    tbl.innerHTML = `<rect x="40" y="1470" width="1000" height="70" rx="30" fill="#2E6B5E" opacity=".55"/><path d="M150,1474 H930" stroke="#9fd0c4" stroke-width="4" opacity=".4" stroke-linecap="round"/>`;
    const svg = box.firstChild, root = root0, zoom = root.firstChild, X = G(zoom);
    const cx = 540, y0 = 860, rx = 432, ry = 19;
    const rimY = dx => y0 + ry * Math.sqrt(1 - (dx / rx) ** 2);
    [[-270, -14], [-110, 6], [250, 14]].forEach(([dx, r]) => gamba(X, cx + dx, rimY(dx) - 18, 1.3, r));
    const gg = G(X); gamba(gg, 0, 0, 1.3, 0);
    draw = (lt, D, t) => {
      inner(lt, D, t); root.setAttribute('opacity', 1);
      const k = p(lt, .1, .85), bounce = Math.sin(clamp((lt - .95) / .35) * Math.PI) * 22 * (1 - p(lt, .95, .45));
      gg.setAttribute('transform', `translate(${cx + 85},${f1(lerp(700, rimY(85) - 18, eOut(k)) - bounce)}) rotate(${f1(lerp(-70, 4, eOut(k)))})`);
      root.setAttribute('transform', `translate(${f1(lerp(-12, 6, eInOut(p(lt, 0, 2.6))))},${f1(lerp(-30, 0, eInOut(p(lt, 0, 2.6))))})`);   // paneo lateral y subida, sin zoom (las gambas colgadas no tocan el borde)
    };
  } else {   // D: PRIMER PLANO de media naranja que se exprime sobre la copa
    const inner = ILL.copa(box, { mode: 'final', rim: 1300, s: 1.15 });
    const svg = box.firstChild, root = svg.querySelector(':scope > g'), zoom = root.firstChild;
    const lp = zoom.querySelector('path[fill="#FFE45C"]'), lemon = lp && lp.parentNode;
    if (lemon) lemon.innerHTML = lemon.innerHTML.replace(/#FFE45C/g, K.nar).replace(/#E2B52A/g, K.narDark).replace(/#FFF3A8/g, '#FFC867').replace(/#F0D04A/g, '#FFE2A0');
    const W0 = fundido(svg, false);
    const X = G(W0), cx = 540, oy = 880, scy = 1300 - 80;
    const drops = [...Array(14)].map((_, i) => ({ e: mk('path', { fill: '#FFB43C', stroke: K.narDark, 'stroke-width': 2 }, X), t0: -.55 + i * .17, x: cx + 110 * Math.sin(i * 2.4) }));
    const spray = [...Array(10)].map((_, i) => ({ e: mk('circle', { r: 5 + (i % 3) * 2, fill: '#FFC867' }, X), a: -2.6 + i * .58, t0: (i % 5) * .35 }));
    const stream = mk('path', { fill: 'none', stroke: '#FFB43C', 'stroke-linecap': 'round', opacity: .85 }, X);
    const splash = [0, 1, 2].map(() => mk('ellipse', { fill: 'none', stroke: '#FFC867', 'stroke-width': 5 }, X));
    const ng = G(X), nb = G(ng); naranja(nb);
    nb.insertAdjacentHTML('beforeend', `<path d="M-80,-40 Q-60,-86 -10,-98" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" opacity=".55"/>`);
    draw = (lt, D, t) => {
      inner(lt, D, t); root.setAttribute('opacity', 1);
      root.setAttribute('transform', `translate(540,1250) scale(${f1(lerp(1.0, 1.05, eInOut(p(lt, 0, 2.6))) * 1000) / 1000}) translate(-540,-1250)`);
      const sq = Math.pow(.5 + .5 * Math.sin(lt * 7 - 1), 2);
      ng.setAttribute('transform', `translate(${cx},${f1(oy + 14 * sq)}) rotate(${f1(5 * Math.sin(lt * 3.3))}) scale(${f1(2.45 * (1 + .07 * sq) * 100) / 100},${f1(2.45 * (1 - .1 * sq) * 100) / 100})`);
      drops.forEach(d => { const k = p(lt, d.t0, .55), y = lerp(oy + 60, scy - 30, k * k); gota(d.e, d.x + 8 * Math.sin(k * 3), y, 18 + 34 * k, 1.6); d.e.setAttribute('opacity', k > 0 && k < 1 ? 1 : 0); });
      spray.forEach(s => { const k = ((lt + s.t0) % 1.4) / .5, r = 160 + 160 * k; s.e.setAttribute('cx', f1(cx + Math.cos(s.a) * r * 1.3)); s.e.setAttribute('cy', f1(oy + 50 + Math.sin(s.a) * r * .3 + 120 * k * k)); s.e.setAttribute('opacity', k < 1 ? f1(1 - k) : 0); });
      stream.setAttribute('d', `M${cx - 6},${oy + 66} Q${cx - 16},${f1((oy + scy) / 2)} ${cx + 4},${scy - 24}`); stream.setAttribute('stroke-width', f1(4 + 12 * sq));
      splash.forEach((e, i) => { const k = ((lt + i * .4) % 1.2) / 1.2; e.setAttribute('cx', cx + [-40, 60, 0][i]); e.setAttribute('cy', scy - 20); e.setAttribute('rx', f1(30 + 120 * k)); e.setAttribute('ry', f1(8 + 30 * k)); e.setAttribute('opacity', f1(.8 * (1 - k))); });
    };
  }
  seed = sv;
  return draw;
};
