
// ==== Prueba de gancho (reels de prueba): se añade DETRÁS del custom.js del día 16, solo para las variantes A–D ====
// Cada variante tiene su propio plano y movimiento de arranque; desde la escena 2 todo es el vídeo del feed.
// Las ilustraciones nuevas usan un SVG a pantalla completa (coordenadas = píxeles) con una «cámara» (<g class="cam">).
// Zona libre: entre el título (acaba hacia y = 600) y la píldora (empieza en y = 1490); nada pasa por encima de un texto.

// gancho: distintivo, título (tamaño configurable) y píldora con el nombre del plato
SCENES.gancho = ({ s, add }) => {
  add(s.badge, 'dia', '', { instant: true });
  add(md(s.title), 'c title hk', `top:${s.titleTop || 300}px;padding:0 40px${s.titleSize ? ';font-size:' + s.titleSize + 'px' : ''}`, { instant: true });
  add(`<span>${s.sub}</span>`, 'c sub hk', `top:${s.subTop || 1490}px`, { instant: true });
};

const GDEFS = id => `<radialGradient id="po${id}" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#fbe07a"/><stop offset="1" stop-color="#d79a16"/></radialGradient>
  <radialGradient id="pw${id}" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#f1ece2"/><stop offset="1" stop-color="#cfc8ba"/></radialGradient>
  <linearGradient id="fk${id}" x1="0" x2="1"><stop offset="0" stop-color="#aab2ba"/><stop offset=".45" stop-color="#f4f6f8"/><stop offset="1" stop-color="#8d96a0"/></linearGradient>`;
const FULL = (id, inner, extraDefs = '') => `<svg viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden"><defs>${GDEFS(id)}${extraDefs}</defs><g class="cam">${inner}</g></svg>`;
// tenedor con la punta de las púas en (0,0), apuntando hacia abajo; mango corto para no invadir el título
function tenedorG(parent, id, len = 260) {
  const g = mk('g', {}, parent);
  mk('rect', { x: -11, y: -(len + 110), width: 22, height: len, rx: 11, fill: `url(#fk${id})`, stroke: '#7d8690', 'stroke-width': 3 }, g);
  mk('path', { d: 'M-27,-66 Q-27,-112 0,-122 Q27,-112 27,-66Z', fill: `url(#fk${id})`, stroke: '#7d8690', 'stroke-width': 3 }, g);
  [-21, -7, 7, 21].forEach(x => mk('path', { d: `M${x},-70 L${x},0`, stroke: `url(#fk${id})`, 'stroke-width': 9, 'stroke-linecap': 'round' }, g));
  return g;
}
const camSet = (cam, cx, cy, s, r = 0, dx = 0, dy = 0) => cam.setAttribute('transform', `translate(${cx + dx},${cy + dy}) rotate(${r}) scale(${s}) translate(${-cx},${-cy})`);
const LW = n => (n - 1) * FW + FW + FS + TX;   // ancho del lomo cerrado (n lascas), en unidades del lomo

// ---- A · MACRO: un solo lomo enorme; el tenedor baja, presiona, las lascas se abren y levanta una lasca chorreando ----
ILL.macro = (box, o) => {
  const id = ++uid, N = 4, S = 1.62, BASE = 1262, gap = 24;
  box.innerHTML = FULL(id, `
  <ellipse cx="540" cy="1336" rx="420" ry="34" fill="rgba(0,0,0,.45)"/>
  <ellipse cx="540" cy="1262" rx="430" ry="112" fill="url(#pw${id})" stroke="#bdb5a5" stroke-width="5"/>
  <ellipse cx="540" cy="1262" rx="372" ry="84" fill="url(#po${id})" opacity=".95"/>
  <ellipse cx="420" cy="1236" rx="150" ry="12" fill="#fff" opacity=".35"/>
  <g class="gar"></g>
  <g class="lw"><g class="lomo">${lomoHTML(id, 'ok', N)}</g></g>
  <g class="drp"></g><g class="steam" fill="none" stroke="#fff" stroke-linecap="round"></g><g class="frk"></g>`);
  const svg = box.firstChild, q = s => svg.querySelector(s), cam = q('.cam'), lw = q('.lw'), lomo = q('.lomo');
  const fks = [...lomo.querySelectorAll(':scope > .fk')];
  [[248, 1300, 20], [338, 1322, -30], [742, 1318, 14], [820, 1280, -20]].forEach(([x, y, r]) => { const g = mk('g', { transform: `translate(${x},${y}) rotate(${r})` }, q('.gar')); mk('ellipse', { rx: 26, ry: 12, fill: '#e9b85a', stroke: '#b27a22', 'stroke-width': 3 }, g); mk('ellipse', { rx: 12, ry: 4, cy: -2, fill: '#fff3c8', opacity: .7 }, g) });
  guindillaG(q('.gar'), 560, 1326, -8, .8);
  for (let i = 0; i < 12; i++) mk('ellipse', { cx: 230 + (i * 131) % 620, cy: 1286 + (i * 47) % 40, rx: 7, ry: 4, fill: '#4f9a3a' }, q('.gar'));
  // brillos de aceite en la cara de arriba de cada lasca
  const shine = fks.map(f => mk('ellipse', { cx: FW * .5 + TX * .5, cy: TY * .5 - 4, rx: 30, ry: 8, fill: '#fff6c8', opacity: 0 }, f));
  const fork = mk('g', {}, q('.frk')); tenedorG(fork, id, 200);
  const drips = [...Array(6)].map(() => mk('ellipse', { rx: 8, ry: 12, fill: '#F6C445', stroke: '#c88a1e', 'stroke-width': 2, opacity: 0 }, q('.drp')));
  const steam = [...Array(3)].map(() => mk('path', {}, q('.steam')));
  return (lt, D, t) => {
    // cámara: acercamiento continuo con un leve barrido lateral (nunca está quieta)
    const cp = p(lt, 0, 2.8);
    camSet(cam, 540, 1150, lerp(1, 1.1, eInOut(cp)), lerp(-1.5, 1.5, cp), lerp(22, -18, cp), lerp(10, -14, cp));
    // tenedor: 0–0,55 s baja y presiona; 1,15–2,2 s levanta la lasca 3
    const dn = eInOut(p(lt, 0, .55)), lift = eInOut(p(lt, 1.15, 1.0));
    const open = eInOut(p(lt, .5, .8));
    const k = .06 + .94 * open, wob = Math.sin(t * 2.6) * .025 * open;
    setLomo(lomo, k + wob, gap, 3.4);
    const W = (LW(N) + (N - 1) * gap * k) * S;
    lw.setAttribute('transform', `translate(${540 - W / 2},${BASE - FH * S}) scale(${S})`);
    // la lasca 3 sube con el tenedor
    const L = 2, fx = L * FW + k * L * gap;
    fks[L].setAttribute('transform', `translate(${fx + lift * 24},${-lift * 95}) rotate(${k * L * 3.4 - lift * 10} ${FS} ${FH})`);
    // punta del tenedor en la cara de arriba de la lasca 3 (en píxeles)
    const tipX = 540 - W / 2 + (fx + FW * .5 + TX * .6) * S, tipY = BASE - FH * S + (TY * .5) * S;
    const press = Math.sin(clamp(p(lt, .4, .5)) * Math.PI) * 14;
    fork.setAttribute('transform', `translate(${tipX + lift * 24 * S + (1 - dn) * 70},${tipY - lift * 95 * S - (1 - dn) * 120 + press}) rotate(62)`);
    shine.forEach((e, i) => e.setAttribute('opacity', (.35 + .35 * Math.sin(t * 3 + i * 1.3)) * open));
    // gotas de aceite: caen de la lasca levantada y entre lascas
    drips.forEach((d, i) => { const ph = (t * .9 + i * .17) % 1, on = i < 3 ? lift : open;
      const x = i < 3 ? tipX + lift * 24 * S - 40 + i * 30 : 540 - W / 2 + ((i - 2) * (FW + gap * k) + FS) * S, y0 = i < 3 ? tipY - lift * 95 * S + 150 : BASE - 120;
      d.setAttribute('cx', x); d.setAttribute('cy', y0 + ph * (i < 3 ? 160 : 90)); d.setAttribute('opacity', on * (1 - ph) * .95) });
    steam.forEach((pp, i) => { pp.setAttribute('d', steamD(380 + i * 150, 900, i, t * 1.2, 230)); pp.setAttribute('opacity', (.12 + .1 * open) + .05 * Math.sin(t * 1.4 + i)); pp.setAttribute('stroke-width', 16 + i * 4) });
  };
};

// ---- B · PICADO: el cazo visto desde arriba; el aceite empieza a hervir alrededor del bacalao y se fríe ----
ILL.picado = (box, o) => {
  const id = ++uid, CX = 540, CY = 1040, RX = 400, RY = 280;
  box.innerHTML = FULL(id, `
  <ellipse class="glow" cx="${CX}" cy="${CY + 60}" rx="${RX + 40}" ry="${RY + 50}" fill="url(#hg${id})" opacity="0"/>
  <path d="M${CX - RX},${CY} L${CX - RX + 8},${CY + 64} Q${CX},${CY + RY + 120} ${CX + RX - 8},${CY + 64} L${CX + RX},${CY}Z" fill="url(#ps${id})"/>
  <rect x="${CX - RX - 50}" y="${CY - 22}" width="64" height="40" rx="18" fill="#1d2327" stroke="#465057" stroke-width="4"/>
  <rect x="${CX + RX - 14}" y="${CY - 22}" width="64" height="40" rx="18" fill="#1d2327" stroke="#465057" stroke-width="4"/>
  <ellipse cx="${CX}" cy="${CY}" rx="${RX}" ry="${RY}" fill="#cfd5da" stroke="#8d969e" stroke-width="6"/>
  <g clip-path="url(#ci${id})">
    <ellipse cx="${CX}" cy="${CY}" rx="${RX - 26}" ry="${RY - 22}" fill="url(#po${id})"/>
    <g class="aro"></g>
    <g class="fish">${[[CX - 330, CY - 30], [CX + 16, CY - 30]].map(([x, y], j) => `<g transform="translate(${x},${y})"><g class="sz"><g class="lm to">${lomoHTML(id + 'f' + j, 'fried', 3)}</g><g class="lm over">${lomoHTML(id + 'o' + j, 'ok', 3)}</g></g></g>`).join('')}</g>
    <rect x="${CX - RX}" y="${CY + 70}" width="${RX * 2}" height="300" fill="#e0a524" opacity=".42"/>
    <path class="surf" fill="none" stroke="#fff3b8" stroke-width="5" opacity=".8"/>
    <ellipse class="sh" cx="${CX - 120}" cy="${CY - 170}" rx="170" ry="16" fill="#fff" opacity=".3"/>
    <g class="bub"></g></g>
  <ellipse cx="${CX}" cy="${CY}" rx="${RX - 13}" ry="${RY - 11}" fill="none" stroke="#eef1f3" stroke-width="10" opacity=".7"/>
  <g class="spl"></g><g class="steam" fill="none" stroke="#fff" stroke-linecap="round"></g>`,
    `<clipPath id="ci${id}"><ellipse cx="${CX}" cy="${CY}" rx="${RX - 20}" ry="${RY - 17}"/></clipPath>
    <linearGradient id="ps${id}" x1="0" x2="1"><stop offset="0" stop-color="#6a727b"/><stop offset=".35" stop-color="#d8dde2"/><stop offset=".7" stop-color="#9aa3ad"/><stop offset="1" stop-color="#5e666e"/></linearGradient>
    <radialGradient id="hg${id}"><stop offset=".55" stop-color="#ff7a2a" stop-opacity=".9"/><stop offset="1" stop-color="#ff7a2a" stop-opacity="0"/></radialGradient>`);
  const svg = box.firstChild, q = s => svg.querySelector(s), cam = q('.cam');
  svg.querySelectorAll('.lm').forEach(g => setLomo(g, 0));
  ajoG(q('.aro'), CX - 230, CY + 170, 40); ajoG(q('.aro'), CX + 250, CY + 160, -60); ajoG(q('.aro'), CX + 300, CY - 150, 20);
  guindillaG(q('.aro'), CX - 30, CY + 190, -8, .9);
  const bubs = [...Array(46)].map((_, i) => { const a = rnd() * 6.28, r = Math.sqrt(rnd()); return { c: mk('circle', { fill: 'rgba(255,255,255,.28)', stroke: '#fff8d8', 'stroke-width': 3 }, q('.bub')), x: CX + Math.cos(a) * r * (RX - 40), y: CY + Math.sin(a) * r * (RY - 34), ph: rnd(), sp: 1.4 + rnd() * 1.6, r: 6 + rnd() * 12 } });
  const spl = [...Array(12)].map(() => { const a = rnd() * 6.28; return { c: mk('ellipse', { rx: 6, ry: 9, fill: '#F6C445' }, q('.spl')), x: CX + Math.cos(a) * (RX - 60) * rnd(), y: CY + Math.sin(a) * (RY - 60) * rnd(), ph: rnd(), sp: 1.5 + rnd(), h: 50 + rnd() * 70 } });
  const steam = [...Array(4)].map(() => mk('path', {}, q('.steam')));
  const over = [...svg.querySelectorAll('.over')], sz = [...svg.querySelectorAll('.sz')];
  return (lt, D, t) => {
    const cp = p(lt, 0, 2.8);
    camSet(cam, CX, CY, lerp(1, 1.08, eInOut(cp)), lerp(-3, 3, cp));
    // 0–0,3 s aceite en calma; luego hierve cada vez más
    const heat = eInOut(p(lt, .25, .8));
    q('.glow').setAttribute('opacity', heat * (.55 + .2 * Math.sin(t * 9)));
    let sd = ''; for (let a = 0; a <= 6.3; a += .2) { const w = 3 + heat * 8 * Math.sin(a * 7 + t * 9); sd += (a ? ' L' : 'M') + `${(CX + Math.cos(a) * (RX - 30 + w)).toFixed(1)},${(CY + Math.sin(a) * (RY - 26 + w * .7)).toFixed(1)}` } q('.surf').setAttribute('d', sd);
    bubs.forEach(b => { const ph = (t * b.sp + b.ph) % 1; b.c.setAttribute('cx', b.x); b.c.setAttribute('cy', b.y); b.c.setAttribute('r', b.r * Math.sqrt(ph)); b.c.setAttribute('opacity', heat * (ph < .85 ? 1 : (1 - ph) * 6.6)) });
    spl.forEach(s => { const ph = (t * s.sp + s.ph) % 1; s.c.setAttribute('cx', s.x + ph * 14); s.c.setAttribute('cy', s.y - Math.sin(ph * Math.PI) * s.h); s.c.setAttribute('opacity', heat > .5 ? (1 - ph) * heat : 0) });
    // el bacalao se dora por fuera, se encoge y se seca
    const fr = eInOut(p(lt, .7, 1.4));
    over.forEach(g => g.setAttribute('opacity', 1 - fr));
    sz.forEach(g => g.setAttribute('transform', `translate(${177 + Math.sin(t * 23) * 2 * heat},${64 + Math.cos(t * 19) * 2 * heat}) scale(${1 - .1 * fr}) translate(-177,-64)`));
    q('.sh').setAttribute('opacity', .3 * (1 - heat * .6));
    steam.forEach((pp, i) => { pp.setAttribute('d', steamD(330 + i * 140, 900, i, t * 1.6, 220)); pp.setAttribute('opacity', .1 + .3 * heat); pp.setAttribute('stroke-width', 16 + i * 4) });
  };
};

// ---- C · INMERSIÓN: plano lateral muy cerrado; el lomo entra en el aceite quieto, la aguja llega a su zona y corre el tiempo ----
ILL.inmersion = (box, o) => {
  const id = ++uid, N = 3, S = 1.5, SURF = 930, BOT = 1400;
  box.innerHTML = FULL(id, `
  <ellipse cx="540" cy="${BOT + 26}" rx="440" ry="22" fill="rgba(0,0,0,.45)"/>
  <rect x="118" y="740" width="844" height="${BOT - 740}" rx="40" fill="rgba(210,236,246,.08)" stroke="rgba(235,248,255,.75)" stroke-width="7"/>
  <g clip-path="url(#vc${id})">
    <rect class="oil" x="118" y="${SURF}" width="844" height="${BOT - SURF}" fill="url(#ol${id})" opacity=".9"/>
    <g class="aro"></g>
    <g class="lw"><g class="lomo">${lomoHTML(id, 'ok', N)}</g></g>
    <rect x="118" y="${SURF}" width="844" height="${BOT - SURF}" fill="#e7a81e" opacity=".33"/>
    <g class="streak"></g>
    <path class="surf" fill="none" stroke="#fff3b8" stroke-width="7" opacity=".9"/>
    <g class="rip" fill="none" stroke="#fff3b8" stroke-width="5"></g></g>
  <path d="M150,780 Q160,1100 210,1340" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".25"/>
  <g class="spl"></g>
  <g transform="translate(846,820)"><path d="M0,0 L-70,330" stroke="#dfe4e8" stroke-width="12" stroke-linecap="round"/>
    <circle r="96" fill="#FBF3DF" stroke="#7d8690" stroke-width="10"/>
    <path d="M${Math.cos(-2.4) * 72},${Math.sin(-2.4) * 72} A72,72 0 1 1 ${Math.cos(-.74) * 72},${Math.sin(-.74) * 72}" fill="none" stroke="#d9d2c4" stroke-width="14"/>
    <path d="M${Math.cos(-.95) * 72},${Math.sin(-.95) * 72} A72,72 0 0 1 ${Math.cos(-.52) * 72},${Math.sin(-.52) * 72}" fill="none" stroke="#F6C445" stroke-width="18" stroke-linecap="round"/>
    <g class="ndl"><path d="M-6,8 L0,-70 L6,8Z" fill="#0e2b2c"/></g><circle r="12" fill="#0e2b2c"/></g>
  <g transform="translate(230,822)"><circle r="78" fill="rgba(7,21,22,.94)" stroke="rgba(251,243,223,.28)" stroke-width="14"/>
    <circle class="arc" r="78" fill="none" stroke="#F6C445" stroke-width="14" stroke-linecap="round" transform="rotate(-90)" stroke-dasharray="490" stroke-dashoffset="490"/>
    <g class="hand"><path d="M0,6 L0,-52" stroke="#FBF3DF" stroke-width="10" stroke-linecap="round"/></g><circle r="10" fill="#FBF3DF"/></g>`,
    `<clipPath id="vc${id}"><rect x="122" y="600" width="836" height="${BOT - 604}" rx="36"/></clipPath>
    <linearGradient id="ol${id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#f9d960"/><stop offset="1" stop-color="#c78a0c"/></linearGradient>`);
  const svg = box.firstChild, q = s => svg.querySelector(s), cam = q('.cam'), lw = q('.lw'), lomo = q('.lomo');
  setLomo(lomo, 0);
  const aro = [ajoG(q('.aro'), 250, 1300, 70), ajoG(q('.aro'), 840, 1290, -60), guindillaG(q('.aro'), 800, 1010, -14, 1)];
  const W = LW(N) * S, X0 = 540 - W / 2 - 30, REST = BOT - 40 - FH * S;
  const rips = [...Array(3)].map(() => mk('ellipse', {}, q('.rip')));
  const spl = [...Array(8)].map((_, i) => ({ c: mk('ellipse', { rx: 7, ry: 10, fill: '#F6C445', opacity: 0 }, q('.spl')), dx: (i - 3.5) * 34, h: 60 + (i * 37) % 70 }));
  const streaks = [...Array(4)].map((_, i) => mk('rect', { x: 0, y: SURF + 60 + i * 95, width: 200, height: 10, rx: 5, fill: '#fff8d8', opacity: .22 }, q('.streak')));
  return (lt, D, t) => {
    const cp = p(lt, 0, 2.8);
    // cámara: baja con el pescado (inclinación) y se acerca
    camSet(cam, 540, 1100, lerp(1.03, 1.1, eInOut(cp)), 0, 0, lerp(34, -26, eInOut(cp)));
    const dn = eOut(p(lt, 0, 1.0));
    lw.setAttribute('transform', `translate(${X0},${lerp(SURF - FH * S * .62, REST, dn)}) scale(${S})`);
    let sd = 'M118,' + SURF; const wv = 3 + 9 * Math.exp(-Math.max(0, lt - .2) * 2.5);
    for (let x = 118; x <= 962; x += 24) sd += ` L${x},${(SURF + Math.sin(x / 38 + t * 3) * wv).toFixed(1)}`; q('.surf').setAttribute('d', sd);
    rips.forEach((r, i) => { const k = p(lt, .15 + i * .25, 1.2); r.setAttribute('cx', 520); r.setAttribute('cy', SURF); r.setAttribute('rx', 60 + k * 360); r.setAttribute('ry', 8 + k * 16); r.setAttribute('opacity', k > 0 && k < 1 ? (1 - k) * .9 : 0) });
    spl.forEach(s => { const k = p(lt, .2, .7); s.c.setAttribute('cx', 520 + s.dx * (1 + k)); s.c.setAttribute('cy', SURF - Math.sin(k * Math.PI) * s.h); s.c.setAttribute('opacity', k > 0 && k < 1 ? 1 - k * .5 : 0) });
    aro.forEach((g, i) => g.setAttribute('transform', `translate(0,${Math.sin(t * 1.3 + i * 2) * 5})`));
    streaks.forEach((r, i) => r.setAttribute('x', 118 + ((t * (90 + i * 25) + i * 210) % 1000) - 160));
    // termómetro: la aguja sube de frío a la zona dorada (65–70 °C) y se queda ahí temblando
    const nk = eOut(p(lt, .15, 1.1)); q('.ndl').setAttribute('transform', `rotate(${lerp(-130, 48, nk) + Math.sin(t * 11) * 1.2 * nk})`);
    // reloj: la aguja da la vuelta y el arco se llena
    const tk = p(lt, .3, 2.6); q('.arc').setAttribute('stroke-dashoffset', 490 * (1 - tk)); q('.hand').setAttribute('transform', `rotate(${tk * 360})`);
  };
};

// ---- D · DUELO: dos lomos, dos tenedores. El de la izquierda (frito) no se abre; el de la derecha se abre en lascas ----
ILL.duelo = (box, o) => {
  const id = ++uid, N = 3, S = .98, gap = 26;
  const P = [{ cx: 306, st: 'fried' }, { cx: 774, st: 'ok' }], PY = 1170;
  box.innerHTML = FULL(id, P.map((pl, j) => `
  <ellipse cx="${pl.cx}" cy="${PY + 62}" rx="214" ry="26" fill="rgba(0,0,0,.45)"/>
  <ellipse cx="${pl.cx}" cy="${PY}" rx="222" ry="82" fill="url(#pw${id})" stroke="#bdb5a5" stroke-width="5"/>
  ${pl.st === 'ok' ? `<ellipse class="pool" cx="${pl.cx}" cy="${PY + 2}" rx="176" ry="54" fill="url(#po${id})" opacity=".95"/>` : `<ellipse cx="${pl.cx}" cy="${PY + 2}" rx="150" ry="44" fill="#d7cdb8" opacity=".6"/>`}
  <g class="lw${j}"><g class="lomo${j}">${lomoHTML(id + 'd' + j, pl.st, N)}</g></g>
  <g class="mk${j}" opacity="0"></g>`).join('') + `<g class="crumbs"></g><g class="drp"></g><g class="steam" fill="none" stroke="#fff" stroke-linecap="round"></g><g class="frk"></g>`);
  const svg = box.firstChild, q = s => svg.querySelector(s), cam = q('.cam');
  const lomos = [q('.lomo0'), q('.lomo1')], lws = [q('.lw0'), q('.lw1')];
  // marcas sin texto: ✗ rojo bajo el frito, ✓ dorado bajo el jugoso
  const m0 = q('.mk0'), m1 = q('.mk1');
  mk('circle', { cx: P[0].cx, cy: PY + 150, r: 44, fill: '#ff4a3d' }, m0); mk('path', { d: `M${P[0].cx - 18},${PY + 132} l36,36 m0,-36 l-36,36`, stroke: '#fff', 'stroke-width': 11, 'stroke-linecap': 'round' }, m0);
  mk('circle', { cx: P[1].cx, cy: PY + 150, r: 44, fill: '#F6C445' }, m1); mk('path', { d: `M${P[1].cx - 20},${PY + 150} l13,14 l26,-28`, stroke: '#0e2b2c', 'stroke-width': 11, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' }, m1);
  const forks = [0, 1].map(() => { const g = mk('g', {}, q('.frk')); tenedorG(g, id, 210); return g });
  const crumbs = [...Array(6)].map(() => mk('path', { d: 'M0,-7 L7,0 L0,7 L-7,0Z', fill: '#8a5a1e', opacity: 0 }, q('.crumbs')));
  const drips = [...Array(4)].map(() => mk('ellipse', { rx: 7, ry: 11, fill: '#F6C445', stroke: '#c88a1e', 'stroke-width': 2, opacity: 0 }, q('.drp')));
  const steam = [...Array(2)].map(() => mk('path', {}, q('.steam')));
  return (lt, D, t) => {
    const cp = p(lt, 0, 2.8);
    // cámara: barrido lateral de izquierda a derecha, del frito al jugoso
    camSet(cam, 540, 1120, lerp(1, 1.05, eInOut(cp)), 0, lerp(18, -18, eInOut(cp)), 0);
    const dn = eInOut(p(lt, .05, .5)), open = eInOut(p(lt, .55, .9));
    const shake = Math.sin(t * 40) * 3 * Math.sin(clamp(p(lt, .5, .6)) * Math.PI);
    [0, 1].forEach(j => {
      const k = j ? .04 + .96 * open : 0, sc = j ? S : S * .9;
      setLomo(lomos[j], k + (j ? Math.sin(t * 2.6) * .025 * open : 0), gap, 3.2);
      const W = (LW(N) + (N - 1) * gap * k) * sc;
      lws[j].setAttribute('transform', `translate(${P[j].cx - W / 2 + (j ? 0 : shake)},${PY + 8 - FH * sc}) scale(${sc})`);
      // tenedor: baja y presiona la lasca del medio
      const tipX = P[j].cx - W / 2 + (FW + k * gap + FW * .5 + TX * .6) * sc, tipY = PY + 8 - FH * sc + TY * .5 * sc;
      const press = Math.sin(clamp(p(lt, .45, .5)) * Math.PI) * 12;
      forks[j].setAttribute('transform', `translate(${tipX + (j ? 1 : -1) * (1 - dn) * 40 + (j ? 0 : shake)},${tipY - (1 - dn) * 100 + press + (j ? -open * 22 : 0)}) rotate(${j ? 26 : -26})`);
    });
    // el frito suelta migas secas; el jugoso, gotas de aceite y vapor
    crumbs.forEach((c, i) => { const ph = p(lt, .6 + i * .07, .6); c.setAttribute('transform', `translate(${P[0].cx - 60 + i * 26},${PY - 40 + ph * ph * 80}) rotate(${ph * 200})`); c.setAttribute('opacity', ph > 0 && ph < 1 ? 1 - ph * .6 : 0) });
    drips.forEach((d, i) => { const ph = (t * .9 + i * .25) % 1; d.setAttribute('cx', P[1].cx - 110 + i * (70 + open * 8)); d.setAttribute('cy', PY - 60 + ph * 70); d.setAttribute('opacity', open * (1 - ph) * .9) });
    steam.forEach((pp, i) => { pp.setAttribute('d', steamD(P[1].cx - 60 + i * 120, 1000, i, t * 1.3, 220)); pp.setAttribute('opacity', (.1 + .22 * open)); pp.setAttribute('stroke-width', 14 + i * 4) });
    const mk_ = eBack(p(lt, 1.25, .45));
    m0.setAttribute('opacity', clamp(p(lt, 1.25, .2))); m1.setAttribute('opacity', clamp(p(lt, 1.4, .2)));
    m0.setAttribute('transform', `translate(${P[0].cx},${PY + 150}) scale(${lerp(.4, 1, mk_)}) translate(${-P[0].cx},${-PY - 150})`);
    const mk1 = eBack(p(lt, 1.4, .45)); m1.setAttribute('transform', `translate(${P[1].cx},${PY + 150}) scale(${lerp(.4, 1, mk1)}) translate(${-P[1].cx},${-PY - 150})`);
  };
};

// ---- Bordes: en «¿Está listo?» (escena 8, plato no instantáneo) el mango del tenedor salía por el borde derecho.
// En las variantes se acorta el mango (320 → 170 unidades). Nada más cambia en esa escena.
{ const base = ILL.plato;
  ILL.plato = (box, o) => { const f = base(box, o);
    if (o.fork && !o.instant) { const h = box.querySelector('rect[height="320"]'); if (h) { h.setAttribute('y', '-280'); h.setAttribute('height', '170') } }
    return f } }
