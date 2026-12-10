// Extra 19 · Coulant de chocolate — ilustraciones, escenas y fondo propios.
// Se ejecuta dentro de engine.html (helpers: mk, div, pop, p, lerp, eBack, eOut, eInOut, clamp, rnd, hexMix, steamD, md, chipHTML, ILL, SCENES…).
// Todo se dibuja en coordenadas de página (1080×1920). En los pasos, las ilustraciones quedan entre y≈720
// (debajo de títulos y chips) e y≈1410 (encima de los subtítulos). Nada animado cruza un texto.

const page = (box, defs = '') => {
  box.innerHTML = `<svg viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:visible"><defs>${defs}</defs></svg>`;
  return box.firstChild;
};

// ---- fondo: franjas fijas de chocolate que gotea, arriba y abajo ----
(() => {
  const DECO = document.getElementById('deco');
  const svg = page(DECO);
  let d = 'M0,0 H1080 V58';
  for (let x = 1080; x > 0; x -= 90) {
    const h = 20 + ((x * 37) % 70);           // goteo de largo variable, siempre por encima de y≈140
    d += ` L${x - 18},58 Q${x - 26},${58 + h} ${x - 45},${58 + h} Q${x - 64},${58 + h} ${x - 72},58`;
  }
  d += ' L0,58 Z';
  mk('path', { d, fill: '#3a1d10' }, svg);
  mk('path', { d: 'M0,40 H1080', stroke: 'rgba(255,255,255,.12)', 'stroke-width': 6 }, svg);
  mk('rect', { x: 0, y: 1858, width: 1080, height: 62, fill: '#3a1d10' }, svg);
  mk('path', { d: 'M0,1858 Q135,1840 270,1858 T540,1858 T810,1858 T1080,1858 V1920 H0 Z', fill: '#3a1d10' }, svg);
})();

// ---- escenas propias ----
SCENES.gancho = ({ s, add }) => {
  add(s.badge, 'rn', '', { instant: true });
  add(md(s.title), 'c title hk', 'top:292px;padding:0 30px', { instant: true });
  add(`<span>${s.sub}</span>`, 'c sub hk', 'top:590px', { instant: true });
};
SCENES.cierre = ({ s, add, anims }) => {
  add(md(s.title), 'c title', 'top:262px;padding:0 50px;font-size:112px', { at: .05, dy: 60 });
  const cw = add('', 'chips', 'left:50px;right:50px;top:516px', { at: 0, raw: true });
  const ch = div('chip cta', chipHTML(s.chip), null, cw); anims.push([ch, { at: .3, scale: .6, dy: 20 }]);
  add(md(s.sub), 'c sub', 'top:632px;padding:0 70px', { at: .5 });
};
// Cantidades: dos tarjetas que entran cuando la voz nombra cada ingrediente; en ese momento cae al bol.
SCENES.cantidades = ({ s, add, anims, stepLabel }) => {
  add(`<span class="badge">${stepLabel()}</span>`, 'c', 'top:250px', { at: .05 });
  const norm = w => w.toLowerCase().replace(/[^a-záéíóúñ]/g, '');
  const D = s.end - s.start, words = s.words || [];
  const find = (key, fb) => { const w = words.find(w => norm(w.w) === norm(key)); return w ? Math.max(.05, w.start - s.start - .15) : fb; };
  const at = s.items.map((it, i) => find(it[2], .2 + i * D * .3));
  s.items.forEach((it, i) => add(`<b>${it[0]}</b><span>${it[1]}</span>`, 'qty', `left:${66 + i * 496}px`, { at: at[i], scale: .6, dy: 30 }));
  const cw = add('', 'chips', 'left:40px;right:40px;top:572px', { at: 0, raw: true });
  const ch = div('chip', chipHTML(s.chip), null, cw); anims.push([ch, { at: find(s.chipWord, D * .7), scale: .6, dy: 20 }]);
  s.illus.dropAt = at;
};

// ---- colores ----
const CHOC = { dark: '#24110a', mid: '#4a2516', light: '#6e3a22', lava: '#3b1a0c', gloss: '#8a4a2a' };
const blob = (cx, cy, rx, ry, t, amp = .08, n = 28, ph = 0) => {
  let d = '';
  for (let i = 0; i <= n; i++) {
    const a = i / n * Math.PI * 2, r = 1 + amp * (Math.sin(a * 3 + t * 1.3 + ph) * .6 + Math.sin(a * 5 - t * .9 + ph) * .4);
    d += (i ? ' L' : 'M') + (cx + Math.cos(a) * rx * r).toFixed(1) + ',' + (cy + Math.sin(a) * ry * r).toFixed(1);
  }
  return d + ' Z';
};

// ======================= COULANT en el plato =======================
// mode: 'hook' (ya cortado, el chocolate sale y crece; cuchara que entra y sale; acercamiento continuo)
//       'set'  (se corta y por dentro está cuajado: miga, nada sale)
//       'done' (cuchillo que corta y el chocolate sale)
ILL.coulant = (box, o) => {
  const id = ++uid, mode = o.mode || 'done', cx = o.cx ?? 540, cy = o.cy ?? 1250, sc0 = o.sc ?? 1;
  const defs = `
    <linearGradient id="cb${id}" x1="0" x2="1"><stop offset="0" stop-color="#1c0c06"/><stop offset=".3" stop-color="#4f2817"/><stop offset=".55" stop-color="#3a1c0f"/><stop offset="1" stop-color="#160905"/></linearGradient>
    <radialGradient id="ct${id}" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#5c3020"/><stop offset="1" stop-color="#2e160b"/></radialGradient>
    <linearGradient id="lv${id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#5a2a12"/><stop offset=".5" stop-color="#3b1a0c"/><stop offset="1" stop-color="#2a1006"/></linearGradient>
    <linearGradient id="lg${id}" x1="0" x2="1"><stop offset="0" stop-color="#2a1006"/><stop offset=".45" stop-color="#7a3816"/><stop offset=".6" stop-color="#9a4c22"/><stop offset="1" stop-color="#2a1006"/></linearGradient>
    <radialGradient id="pl${id}" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#ffffff"/><stop offset=".8" stop-color="#f4efe8"/><stop offset="1" stop-color="#e2d9cd"/></radialGradient>
    <radialGradient id="ic${id}" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#fffdf5"/><stop offset="1" stop-color="#efe1c0"/></radialGradient>`;
  const svg = page(box, defs);
  const G = mk('g', {}, svg);
  // plato
  mk('ellipse', { cx: 0, cy: 34, rx: 430, ry: 138, fill: 'rgba(60,30,10,.16)', style: 'filter:blur(12px)' }, G);
  mk('ellipse', { cx: 0, cy: 14, rx: 420, ry: 128, fill: '#e6ddd1' }, G);
  mk('ellipse', { cx: 0, cy: 0, rx: 420, ry: 126, fill: `url(#pl${id})`, stroke: '#ddd2c3', 'stroke-width': 3 }, G);
  mk('ellipse', { cx: 0, cy: 6, rx: 300, ry: 88, fill: 'none', stroke: 'rgba(160,140,120,.25)', 'stroke-width': 4 }, G);
  // frambuesas y menta a la izquierda (detrás)
  const berry = (x, y, s) => { const b = mk('g', { transform: `translate(${x},${y}) scale(${s})` }, G);
    mk('circle', { cx: 0, cy: 0, r: 26, fill: '#b3214a' }, b);
    for (let i = 0; i < 9; i++) mk('circle', { cx: Math.cos(i * .7) * 14, cy: Math.sin(i * 1.3) * 12 - 2, r: 8, fill: '#d23a62', opacity: .8 }, b);
    mk('circle', { cx: -8, cy: -10, r: 5, fill: '#ff9db5', opacity: .8 }, b); return b; };
  berry(-300, -12, 1.0); berry(-250, 22, .9);
  const leaf = mk('path', { d: 'M-330,30 Q-300,0 -262,40 Q-300,60 -330,30 Z', fill: '#3e8a4a' }, G);
  mk('path', { d: 'M-330,30 Q-300,32 -262,40', stroke: '#2a6334', 'stroke-width': 3, fill: 'none' }, G);
  // charco de chocolate (por delante del plato, por detrás del coulant en su parte alta)
  const pool = mk('path', { fill: `url(#lv${id})` }, G);
  const poolHi = mk('path', { fill: 'rgba(255,220,200,.22)' }, G);
  // coulant: tronco de cono (más ancho abajo), arriba con azúcar glas
  const body = mk('g', {}, G);
  mk('path', { d: 'M-172,-2 L-140,-214 A140,38 0 0 1 140,-214 L172,-2 A172,48 0 0 1 -172,-2 Z', fill: `url(#cb${id})` }, body);
  mk('ellipse', { cx: 0, cy: -214, rx: 140, ry: 38, fill: `url(#ct${id})` }, body);
  seed = 19; for (let i = 0; i < 70; i++) { const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd());
    mk('circle', { cx: Math.cos(a) * 128 * r, cy: -214 + Math.sin(a) * 33 * r, r: 2 + rnd() * 3.5, fill: '#fffaf2', opacity: .55 + rnd() * .4 }, body); }
  mk('path', { d: 'M-150,-150 Q-158,-80 -160,-20', stroke: 'rgba(255,220,200,.14)', 'stroke-width': 10, fill: 'none', 'stroke-linecap': 'round' }, body);
  // el corte: hueco por delante (lava o miga)
  const cut = mk('path', { fill: mode === 'set' ? '#7a4529' : `url(#lg${id})` }, G);
  const edges = mk('path', { fill: 'none', stroke: mode === 'set' ? '#93583a' : '#6e3a22', 'stroke-width': 9, 'stroke-linecap': 'round' }, G);
  const crumbs = mode === 'set' ? [...Array(16)].map(() => mk('circle', { r: 3 + rnd() * 5, fill: '#3a1d10', opacity: .65 }, G)) : [];
  const fall = mode === 'set' ? [...Array(7)].map((_, i) => ({ c: mk('circle', { r: 5 + (i % 3) * 3, fill: '#4f2817' }, G), x: -40 + i * 13, d: .3 + i * .05 })) : [];
  const stream = mk('path', { fill: `url(#lg${id})` }, G);
  const streamHi = mk('path', { fill: 'none', stroke: 'rgba(255,200,170,.35)', 'stroke-width': 5, 'stroke-linecap': 'round' }, G);
  // bola de helado a la derecha (por delante)
  const ice = mk('g', {}, G);
  mk('ellipse', { cx: 300, cy: 30, rx: 86, ry: 22, fill: 'rgba(80,50,20,.15)' }, ice);
  mk('path', { d: 'M222,20 Q215,-70 300,-82 Q385,-70 378,20 Q360,36 340,26 Q322,40 300,28 Q280,42 262,28 Q240,36 222,20 Z', fill: `url(#ic${id})` }, ice);
  mk('path', { d: 'M250,-40 Q270,-62 300,-66', stroke: '#fff', 'stroke-width': 6, fill: 'none', opacity: .8, 'stroke-linecap': 'round' }, ice);
  for (let i = 0; i < 7; i++) mk('circle', { cx: 262 + i * 13, cy: -30 + (i % 3) * 14, r: 2.6, fill: '#3a2414', opacity: .7 }, ice); // vainilla
  // vapor
  const steam = [0, 1, 2].map(i => mk('path', { fill: 'none', stroke: 'rgba(255,255,255,.85)', 'stroke-width': 9, 'stroke-linecap': 'round' }, G));
  // cuchara (gancho) y cuchillo (corte)
  const spoon = mk('g', { opacity: 0 }, G);
  mk('rect', { x: -9, y: -300, width: 18, height: 250, rx: 9, fill: '#c9ced4' }, spoon);
  mk('ellipse', { cx: 0, cy: -30, rx: 36, ry: 52, fill: '#dfe3e7', stroke: '#9ba1a8', 'stroke-width': 4 }, spoon);
  const spoonLoad = mk('ellipse', { cx: 0, cy: -24, rx: 28, ry: 36, fill: CHOC.lava, opacity: 0 }, spoon);
  const knife = mk('g', { opacity: 0 }, G);
  mk('path', { d: 'M-14,-150 L14,-150 L10,150 Q0,200 -14,150 Z', fill: '#e3e7ec', stroke: '#9ba1a8', 'stroke-width': 4 }, knife);
  mk('rect', { x: -18, y: -290, width: 36, height: 145, rx: 14, fill: '#2b2b2b' }, knife);
  mk('circle', { cx: 0, cy: -265, r: 5, fill: '#bbb' }, knife); mk('circle', { cx: 0, cy: -190, r: 5, fill: '#bbb' }, knife);

  const draw = (open, flow, t) => {
    // hueco del corte: ancho arriba y abajo según «open»
    const w = 8 + open * 58, wb = 6 + open * 74;
    cut.setAttribute('d', `M${-w},-184 Q0,-196 ${w},-184 L${wb},40 Q0,50 ${-wb},40 Z`);
    cut.setAttribute('opacity', clamp(open * 3));
    edges.setAttribute('d', `M${-w},-184 L${-wb},40 M${w},-184 L${wb},40`); edges.setAttribute('opacity', clamp(open * 3));
    if (mode === 'set') {
      seed = 7; crumbs.forEach(c => { c.setAttribute('cx', (rnd() - .5) * 1.4 * lerp(w, wb, .5)); c.setAttribute('cy', -170 + rnd() * 200); c.setAttribute('opacity', clamp(open * 2) * .7); });
      return;
    }
    // chorro que baja por el corte y charco en el plato
    const f = clamp(flow);
    if (f <= 0) { pool.setAttribute('d', ''); poolHi.setAttribute('d', ''); stream.setAttribute('d', ''); streamHi.setAttribute('d', ''); return; }
    const sw = wb * .8;
    stream.setAttribute('d', `M${-w * .8},-150 Q0,-160 ${w * .8},-150 L${sw},${40 + f * 20} Q0,${60 + f * 30} ${-sw},${40 + f * 20} Z`);
    streamHi.setAttribute('d', `M${-w * .3},-120 Q${-sw * .2},-40 ${-sw * .35},30`);
    const prx = 50 + f * 230, pry = 14 + f * 58, pcy = 40 + f * 34;
    pool.setAttribute('d', blob(-10 * f, pcy, prx, pry, t, .1));
    poolHi.setAttribute('d', blob(-30 * f - prx * .15, pcy - pry * .35, prx * .45, pry * .22, t, .15, 20, 2));
  };

  return (lt, D, t) => {
    let sc = sc0, dx = 0, open = 1, flow = 1;
    if (mode === 'hook') {
      // ya cortado en el fotograma 0; el chocolate sigue saliendo, acercamiento continuo y algo de giro lateral
      const k = clamp(lt / Math.max(D, 2.6));
      sc = sc0 * (1 + .14 * eInOut(k)); dx = -26 * Math.sin(lt * 1.1);
      flow = .42 + .58 * eOut(clamp(lt / 2.6));
      // cuchara: entra por la derecha, coge chocolate y se levanta (un ciclo cada ~2,4 s)
      const ph = (lt + .9) % 2.4 / 2.4, dip = Math.sin(ph * Math.PI);
      spoon.setAttribute('opacity', 1);
      spoon.setAttribute('transform', `translate(${lerp(230, 120, dip)},${lerp(-40, 70, dip)}) rotate(${lerp(38, 24, dip)})`);
      spoonLoad.setAttribute('opacity', ph > .5 ? 1 : 0);
    } else if (mode === 'set') {
      sc = sc0 * (1 + .04 * eInOut(clamp(lt / D)));
      const kc = clamp((lt - .25) / .7);
      open = eOut(clamp((lt - .55) / .6)); flow = 0;
      knife.setAttribute('opacity', lt > .15 && lt < 1.35 ? 1 : 0);
      knife.setAttribute('transform', `translate(0,${lerp(-190, -40, eInOut(kc)) - Math.max(0, lt - 1.0) * 400})`);
      fall.forEach(b => { const q = clamp((lt - .9 - b.d) / .6); b.c.setAttribute('cx', b.x); b.c.setAttribute('cy', lerp(-60, 60, q * q)); b.c.setAttribute('opacity', q > 0 && q < 1 ? 1 : (q >= 1 ? 1 : 0)); });
    } else {
      sc = sc0 * (1 + .05 * eInOut(clamp(lt / D)));
      const kc = clamp((lt - .2) / .7);
      open = eOut(clamp((lt - .5) / .5)); flow = eOut(clamp((lt - .8) / 2.4));
      knife.setAttribute('opacity', lt > .1 && lt < 1.3 ? 1 : 0);
      knife.setAttribute('transform', `translate(0,${lerp(-190, -40, eInOut(kc)) - Math.max(0, lt - .95) * 400})`);
    }
    const ent = mode === 'hook' ? 1 : eBack(p(lt, 0, .5));
    G.setAttribute('transform', `translate(${cx + dx},${cy + (1 - ent) * 80}) scale(${sc})`);
    G.setAttribute('opacity', mode === 'hook' ? 1 : clamp(p(lt, 0, .25)));
    draw(open, flow, t);
    steam.forEach((s, i) => { s.setAttribute('d', steamD(-60 + i * 60, -250, i, t + i * .4, 200)); s.setAttribute('opacity', .35 + .25 * Math.sin(t * 2 + i * 2)); });
  };
};

// ======================= BOL =======================
// mode: 'funde' (chocolate y mantequilla que se funden), 'bate' (huevos + azúcar que blanquean), 'harina' (tamiz y mezcla)
ILL.bol = (box, o) => {
  const id = ++uid, mode = o.mode || 'funde';
  const svg = page(box, `<linearGradient id="bw${id}" x1="0" x2="1"><stop offset="0" stop-color="#c9d3db"/><stop offset=".4" stop-color="#f4f7f9"/><stop offset="1" stop-color="#aeb9c2"/></linearGradient>`);
  const G = mk('g', {}, svg), CX = 540, TOP = 1000, RX = 330, RY = 86;
  mk('ellipse', { cx: CX, cy: 1365, rx: 250, ry: 34, fill: 'rgba(60,30,10,.18)', style: 'filter:blur(8px)' }, G);
  mk('ellipse', { cx: CX, cy: TOP, rx: RX + 8, ry: RY + 6, fill: '#9aa6b0' }, G);       // borde de atrás
  mk('ellipse', { cx: CX, cy: TOP, rx: RX, ry: RY, fill: '#7f8b95' }, G);               // interior
  const fillE = mk('ellipse', { cx: CX, cy: TOP + 18, rx: RX - 26, ry: RY - 20 }, G);   // contenido
  const swirl = mk('path', { fill: 'none', 'stroke-width': 16, 'stroke-linecap': 'round', opacity: 0 }, G);
  const gloss = mk('ellipse', { cx: CX - 90, cy: TOP + 4, rx: 90, ry: 14, fill: 'rgba(255,255,255,.28)', opacity: 0 }, G);
  const bits = []; const foam = [];
  seed = mode.length * 13;
  if (mode === 'funde') {
    for (let i = 0; i < 14; i++) { const butter = i % 3 === 0; const x = CX - 220 + rnd() * 440, y = TOP + 8 + (rnd() - .5) * 70, s = 34 + rnd() * 16;
      bits.push({ e: mk('rect', { x: -s / 2, y: -s / 2, width: s, height: s * .8, rx: 6, fill: butter ? '#f6dc7c' : '#3a1d10', stroke: butter ? '#e0bf55' : '#24110a', 'stroke-width': 3 }, G), x, y, r: rnd() * 40 - 20, butter, at: .3 + (butter ? .35 : 0) + rnd() * .2 }); }
  }
  if (mode === 'bate') for (let i = 0; i < 26; i++) foam.push(mk('circle', { cx: CX - 250 + rnd() * 500, cy: TOP + 18 + (rnd() - .5) * 90, r: 4 + rnd() * 9, fill: '#fffaf0', opacity: 0 }, G));
  // cuerpo del bol (por delante)
  mk('path', { d: `M${CX - RX - 8},${TOP} A${RX + 8},${RY + 6} 0 0 0 ${CX + RX + 8},${TOP} Q${CX + RX},${TOP + 330} ${CX},${TOP + 350} Q${CX - RX},${TOP + 330} ${CX - RX - 8},${TOP} Z`, fill: `url(#bw${id})` }, G);
  mk('path', { d: `M${CX - 250},${TOP + 70} Q${CX - 230},${TOP + 240} ${CX - 120},${TOP + 300}`, stroke: 'rgba(255,255,255,.7)', 'stroke-width': 14, fill: 'none', 'stroke-linecap': 'round' }, G);
  // utensilio
  const tool = mk('g', {}, svg);
  if (mode === 'funde') { // espátula
    mk('rect', { x: -12, y: -260, width: 24, height: 230, rx: 12, fill: '#b5763f' }, tool);
    mk('path', { d: 'M-46,-40 L46,-40 Q50,40 0,52 Q-50,40 -46,-40 Z', fill: '#e64b6b' }, tool);
  } else if (mode === 'bate') { // varillas
    mk('rect', { x: -14, y: -320, width: 28, height: 110, rx: 14, fill: '#2a160c' }, tool);
    [-1, -.5, 0, .5, 1].forEach(k => mk('path', { d: `M${k * 8},-214 Q${k * 70},-40 0,30 Q${-k * 70},-40 ${-k * 8},-214`, stroke: '#aeb9c2', 'stroke-width': 6, fill: 'none' }, tool));
  } else { // tamiz
    mk('ellipse', { cx: 0, cy: 0, rx: 150, ry: 40, fill: 'rgba(200,205,210,.55)', stroke: '#8f969c', 'stroke-width': 10 }, tool);
    for (let i = -4; i <= 4; i++) mk('line', { x1: i * 32, y1: -36 * Math.sqrt(1 - (i / 4.7) ** 2), x2: i * 32, y2: 36 * Math.sqrt(1 - (i / 4.7) ** 2), stroke: '#8f969c', 'stroke-width': 2 }, tool);
    mk('rect', { x: 140, y: -12, width: 150, height: 24, rx: 12, fill: '#8f969c' }, tool);
    mk('ellipse', { cx: 0, cy: -16, rx: 110, ry: 22, fill: '#fffdf7' }, tool);
  }
  // partículas que caen (azúcar o harina)
  const parts = mode === 'funde' ? [] : [...Array(40)].map(() => ({ c: mk('circle', { r: 3 + rnd() * 3, fill: '#fffdf7' }, svg), x: (rnd() - .5) * (mode === 'harina' ? 220 : 60), ph: rnd(), sp: .8 + rnd() * .5 }));
  const mound = mode === 'harina' ? mk('ellipse', { cx: CX, cy: TOP + 14, rx: 0, ry: 0, fill: '#fffaf0' }, G) : null;
  return (lt, D, t) => {
    const ent = eBack(p(lt, 0, .5));
    svg.style.opacity = clamp(p(lt, 0, .25)); svg.style.transform = `translateY(${(1 - ent) * 80}px)`;
    const T = clamp(lt / D);
    if (mode === 'funde') {
      const m = eInOut(clamp((T - .35) / .5));
      fillE.setAttribute('fill', hexMix('#5b3a28', '#3a1d10', m)); fillE.setAttribute('opacity', .25 + .75 * m);
      gloss.setAttribute('opacity', m * (.8 + .2 * Math.sin(t * 3)));
      const drops = o.dropAt || [.3, 1.2];
      bits.forEach(b => { const a = b.butter ? drops[1] : drops[0], q = eOut(clamp((lt - a) / .5)), melt = clamp((T - b.at) / .4);
        b.e.setAttribute('transform', `translate(${b.x},${lerp(b.y - 260, b.y, q)}) rotate(${b.r + lt * 10}) scale(${(1 - melt) * clamp(q * 3)})`); });
      const a = lt * 2.2; tool.setAttribute('transform', `translate(${CX + Math.cos(a) * 150},${TOP + 14 + Math.sin(a) * 30}) rotate(${Math.cos(a) * 14})`);
      tool.style.opacity = clamp((lt - .4) / .3);
    } else if (mode === 'bate') {
      const m = eInOut(clamp((T - .25) / .6));
      fillE.setAttribute('fill', hexMix('#f0b429', '#f7e6b4', m)); fillE.setAttribute('opacity', 1);
      fillE.setAttribute('ry', RY - 20 + m * 6);
      foam.forEach((f, i) => f.setAttribute('opacity', clamp(m * 1.6 - i / 40) * .9));
      const a = lt * 9; tool.setAttribute('transform', `translate(${CX + Math.cos(a) * 110},${TOP + 30 + Math.sin(a) * 14}) rotate(${Math.cos(a) * 18})`);
      tool.style.opacity = clamp((lt - .2) / .3);
      parts.forEach(q => { const k = (lt * q.sp + q.ph) % 1, on = T < .35; q.c.setAttribute('cx', CX + 120 + q.x); q.c.setAttribute('cy', 760 + k * 250); q.c.setAttribute('opacity', on ? 1 : 0); });
    } else {
      // masa oscura con un remolino claro que se integra; luego cae la harina por el tamiz y se mezcla
      const mix = eInOut(clamp(T / .45));
      fillE.setAttribute('fill', hexMix('#7a4a30', '#4a2616', mix)); fillE.setAttribute('opacity', 1);
      swirl.setAttribute('stroke', '#f2d9a6'); swirl.setAttribute('opacity', 1 - mix);
      const r0 = 160; let d = ''; for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 4 + lt * 2, r = r0 * (1 - i / 48); d += (i ? ' L' : 'M') + (CX + Math.cos(a) * r).toFixed(1) + ',' + (TOP + 18 + Math.sin(a) * r * .22).toFixed(1); }
      swirl.setAttribute('d', d);
      gloss.setAttribute('opacity', .6);
      const sh = Math.sin(lt * 22) * 10 * (T > .4 && T < .85 ? 1 : 0);
      tool.setAttribute('transform', `translate(${CX + sh},790)`); tool.style.opacity = clamp((T - .3) / .1);
      parts.forEach(q => { const k = (lt * q.sp + q.ph) % 1, on = T > .4 && T < .85; q.c.setAttribute('cx', CX + q.x); q.c.setAttribute('cy', 820 + k * 190); q.c.setAttribute('opacity', on ? .95 : 0); });
      const mm = clamp((T - .42) / .3), gone = clamp((T - .85) / .15);
      mound.setAttribute('rx', 120 * mm * (1 - gone)); mound.setAttribute('ry', 26 * mm * (1 - gone));
    }
  };
};

// ======================= FLANERAS =======================
// 6 flaneras (2 filas de 3): brillo de mantequilla y luego la masa que llena cada una por turno desde una jarra.
const ramekin = (g, x, y, s, frost) => {
  const R = mk('g', { transform: `translate(${x},${y}) scale(${s})` }, g);
  mk('ellipse', { cx: 0, cy: 6, rx: 96, ry: 26, fill: 'rgba(60,30,10,.18)' }, R);
  mk('path', { d: 'M-100,-110 L-86,0 A86,24 0 0 0 86,0 L100,-110 Z', fill: '#f7f3ee', stroke: '#d8cfc4', 'stroke-width': 3 }, R);
  for (let i = -4; i <= 4; i++) mk('path', { d: `M${i * 22},-104 L${i * 19},12`, stroke: '#e3dbd0', 'stroke-width': 5 }, R);
  mk('ellipse', { cx: 0, cy: -110, rx: 100, ry: 28, fill: '#e9e1d6', stroke: '#d8cfc4', 'stroke-width': 3 }, R);
  const inner = mk('ellipse', { cx: 0, cy: -106, rx: 84, ry: 21, fill: '#3a1d10', opacity: 0 }, R);
  const dome = mk('path', { d: 'M-86,-108 Q0,-150 86,-108 A86,22 0 0 1 -86,-108 Z', fill: '#4f2817', opacity: 0 }, R);
  const shine = mk('ellipse', { cx: -30, cy: -110, rx: 50, ry: 8, fill: '#fff6c8', opacity: 0 }, R);
  const fr = frost ? [...Array(5)].map((_, i) => mk('path', { d: 'M0,-12 L0,12 M-10,-6 L10,6 M-10,6 L10,-6', stroke: '#7cc4ef', 'stroke-width': 4, 'stroke-linecap': 'round', transform: `translate(${-60 + i * 30},${-60 + (i % 2) * 30})` }, R)) : [];
  return { R, inner, dome, shine, fr };
};
ILL.moldes = (box, o) => {
  const svg = page(box), G = mk('g', {}, svg);
  const pos = [[300, 1010], [540, 1010], [780, 1010], [270, 1290], [540, 1290], [810, 1290]];
  const rs = pos.map(([x, y], i) => ramekin(G, x, y, i < 3 ? .95 : 1.08));
  const jug = mk('g', { opacity: 0 }, svg);
  mk('path', { d: 'M-60,-90 L60,-90 L50,40 L-50,40 Z', fill: '#e8eef2', stroke: '#9aa6b0', 'stroke-width': 5 }, jug);
  mk('path', { d: 'M-50,-50 L50,-50 L46,36 L-46,36 Z', fill: '#3a1d10' }, jug);
  mk('path', { d: 'M60,-70 Q100,-40 56,0', stroke: '#9aa6b0', 'stroke-width': 10, fill: 'none' }, jug);
  const pourS = mk('path', { stroke: '#3a1d10', 'stroke-width': 14, 'stroke-linecap': 'round', fill: 'none' }, svg);
  return (lt, D, t) => {
    const ent = eBack(p(lt, 0, .5)); svg.style.opacity = clamp(p(lt, 0, .25)); svg.style.transform = `translateY(${(1 - ent) * 80}px)`;
    // brillo de mantequilla (0–25 %)
    rs.forEach((r, i) => { const q = clamp((lt / D - .04 - i * .025) / .12); r.shine.setAttribute('opacity', Math.sin(q * Math.PI) * .9); });
    // relleno por turno (25–95 %)
    const seg = .7 / 6; let cur = -1;
    rs.forEach((r, i) => { const q = clamp((lt / D - .25 - i * seg) / seg); r.inner.setAttribute('opacity', q > 0 ? 1 : 0);
      r.inner.setAttribute('rx', 84 * (.75 + .25 * q)); r.inner.setAttribute('cy', -40 - 66 * q); r.inner.setAttribute('ry', 21 * (.75 + .25 * q));
      if (q > 0 && q < 1) cur = i; });
    if (cur >= 0) {
      const [x, y] = pos[cur], s = cur < 3 ? .95 : 1.08, top = y - 110 * s;
      jug.setAttribute('opacity', 1); jug.setAttribute('transform', `translate(${x - 70},${top - 110}) rotate(-35)`);
      pourS.setAttribute('d', `M${x - 26},${top - 100} Q${x - 6},${top - 50} ${x},${top - 10}`); pourS.setAttribute('opacity', 1);
    } else { jug.setAttribute('opacity', 0); pourS.setAttribute('opacity', 0); }
  };
};

// ======================= HORNO =======================
// mode: 'prueba' (uno dentro y cinco huecos que se llenan al final), 'fresco' (6 a 190 °C, temporizador), 'congelado' (entran con escarcha)
ILL.horno = (box, o) => {
  const id = ++uid, mode = o.mode || 'fresco';
  const svg = page(box, `<radialGradient id="hg${id}" cx=".5" cy=".55" r=".65"><stop offset="0" stop-color="#ffc061"/><stop offset=".7" stop-color="#e8692b"/><stop offset="1" stop-color="#7d2c15"/></radialGradient>
    <clipPath id="hw${id}"><rect x="200" y="880" width="680" height="440" rx="28"/></clipPath>`);
  const G = mk('g', {}, svg);
  mk('rect', { x: 140, y: 730, width: 800, height: 650, rx: 44, fill: '#3a2a22' }, G);
  mk('rect', { x: 140, y: 730, width: 800, height: 110, rx: 44, fill: '#2a1d17' }, G);
  // pantalla con la temperatura (cifra en Inter 800)
  mk('rect', { x: 540, y: 752, width: 360, height: 70, rx: 14, fill: '#120c09' }, G);
  const num = mk('text', { x: 860, y: 808, 'text-anchor': 'end', 'font-family': 'Inter', 'font-weight': 800, 'font-size': 58, 'letter-spacing': -2, fill: '#ffb347' }, G); num.textContent = '0 °C';
  // temporizador (aguja que gira)
  mk('circle', { cx: 260, cy: 786, r: 40, fill: '#c9ced4', stroke: '#8f949a', 'stroke-width': 5 }, G);
  const hand = mk('line', { x1: 0, y1: 0, x2: 0, y2: -30, stroke: '#b3214a', 'stroke-width': 7, 'stroke-linecap': 'round' }, G);
  mk('circle', { cx: 380, cy: 786, r: 26, fill: '#c9ced4', stroke: '#8f949a', 'stroke-width': 5 }, G);
  mk('rect', { x: 200, y: 880, width: 680, height: 440, rx: 28, fill: '#1c1411' }, G);
  const glow = mk('rect', { x: 200, y: 880, width: 680, height: 440, rx: 28, fill: `url(#hg${id})`, opacity: 0 }, G);
  const inside = mk('g', { 'clip-path': `url(#hw${id})` }, G);
  mk('path', { d: 'M220,1250 L860,1250', stroke: '#9a8f86', 'stroke-width': 8 }, inside);   // rejilla
  const tray = mk('g', {}, inside);
  const n = 6, xs = [300, 420, 540, 660, 780], rs = [];
  if (mode === 'prueba') {
    rs.push(ramekin(tray, 540, 1240, .95));
  } else {
    [[330, 1150], [540, 1150], [750, 1150], [300, 1245], [540, 1245], [780, 1245]].forEach(([x, y], i) => rs.push(ramekin(tray, x, y, i < 3 ? .7 : .8, mode === 'congelado')));
  }
  rs.forEach(r => { r.inner.setAttribute('opacity', 1); r.inner.setAttribute('cy', -106); });
  // en «prueba»: los otros cinco esperan fuera, en una bandeja delante del horno (siluetas que se rellenan al final)
  const ghosts = mode === 'prueba' ? xs.map(x => { const g = mk('g', { opacity: .0 }, svg); const r = ramekin(g, x, 1395, .5); r.inner.setAttribute('opacity', 1); r.inner.setAttribute('cy', -106); return g; }) : [];
  const bars = [0, 1].map(i => mk('path', { d: `M250,${905 + i * 390} L830,${905 + i * 390}`, stroke: '#ffd27a', 'stroke-width': 12, 'stroke-linecap': 'round', opacity: 0 }, G));
  mk('rect', { x: 200, y: 880, width: 680, height: 440, rx: 28, fill: 'none', stroke: 'rgba(255,255,255,.22)', 'stroke-width': 6 }, G);
  return (lt, D, t) => {
    const ent = eBack(p(lt, 0, .5)), T = clamp(lt / D);
    G.setAttribute('transform', `translate(0,${(1 - ent) * 80})`); svg.style.opacity = clamp(p(lt, 0, .25));
    const heat = eInOut(clamp(lt / Math.min(1.4, D * .35)));
    num.textContent = Math.round(heat * (o.to || 190)) + ' °C';
    glow.setAttribute('opacity', heat * (.8 + .1 * Math.sin(t * 6)));
    bars.forEach((b, i) => b.setAttribute('opacity', heat * (.6 + .4 * Math.sin(t * 5 + i))));
    hand.setAttribute('transform', `translate(260,786) rotate(${T * 300})`);
    // entra la bandeja (congelado: desde la derecha, con escarcha que se va)
    const inK = mode === 'congelado' ? eOut(clamp((lt - .2) / .8)) : 1;
    tray.setAttribute('transform', `translate(${(1 - inK) * 700},0)`);
    const bake = eInOut(clamp((T - .3) / .55));
    rs.forEach(r => { r.dome.setAttribute('opacity', bake); r.dome.setAttribute('transform', `translate(0,${-bake * 6}) scale(1,${.5 + bake * .5})`);
      r.fr.forEach((f, i) => f.setAttribute('opacity', 1 - clamp((T - .35 - i * .04) / .3))); });
    ghosts.forEach((g, i) => g.setAttribute('opacity', T < .62 ? .0 : eOut(clamp((T - .62 - i * .05) / .12))));
  };
};
