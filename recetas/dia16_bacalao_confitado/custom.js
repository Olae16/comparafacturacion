// Día 16 · Bacalao confitado en lascas — ilustraciones, escenas y fondo propios.
// Se ejecuta dentro de engine.html con acceso a sus helpers (mk, div, pop, p, lerp, eBack, eOut, eInOut, rnd, hexMix, steamD, md, chipHTML, ILL, SCENES…)

// ---- fondo: gotas de aceite que suben despacio ----
const DECO = document.getElementById('deco');
const gotas = [...Array(22)].map(() => { const s = 10 + rnd() * 34; return { d: div('gota', null, `width:${s}px;height:${s}px`, DECO), x: rnd() * 1080, y: rnd() * 1920, v: 18 + rnd() * 40, ph: rnd() * 6.28, s } });
window.ON_RENDER = t => {
  for (const g of gotas) {
    const y = ((g.y - t * g.v) % 2000 + 2000) % 2000 - 50;
    g.d.style.transform = `translate(${g.x + Math.sin(t * .7 + g.ph) * 22}px,${y}px)`;
    g.d.style.opacity = .1 + .16 * Math.abs(Math.sin(t * .9 + g.ph));
  }
};

// ---- escenas propias ----
// gancho: plato grande, título corto y distintivo "Día 16" pequeño en la esquina; todo visible en t=0
SCENES.gancho = ({ s, add }) => {
  add(s.badge, 'dia', '', { instant: true });
  add(md(s.title), 'c title hk', 'top:310px;padding:0 40px', { instant: true });
  add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1490px', { instant: true });
};
// cierre: el resultado otra vez + guardar / comentar en texto
SCENES.cierre = ({ s, add, anims }) => {
  add(md(s.title), 'c title', 'top:270px;padding:0 50px;font-size:104px', { at: .05, dy: 60 });
  const cw = add('', 'chips', 'left:50px;right:50px;top:530px', { at: 0, raw: true });
  const ch = div('chip cta', chipHTML(s.chip), null, cw); anims.push([ch, { at: .3, scale: .6, dy: 20 }]);
  add(s.sub, 'c sub', 'top:650px;padding:0 60px', { at: .5 });
};

// ---- lomo de bacalao hecho de lascas ----
const FW = 92, FH = 180, FS = 44, TX = 34, TY = -52;
const LCOL = {
  raw: { a: '#f3eee2', b: '#d6cebd', top: '#faf6ec', end: '#c9c0ad', ln: '#b9b09c', skin: '#5c6670', sk2: '#8d99a4' },
  ok: { a: '#fffbf1', b: '#ecdfc4', top: '#fffef8', end: '#dccba8', ln: '#cdb98f', skin: '#4a545d', sk2: '#7f8b96' },
  fried: { a: '#b97a2e', b: '#74400f', top: '#c48a3c', end: '#5e350d', ln: '#6e4514', skin: '#3a2f24', sk2: '#5a4a38' }
};
const SIDE = `M0,0 Q${FW / 2},-9 ${FW},0 Q${FW + FS + 14},${FH * .5} ${FW + FS},${FH} L${FS},${FH} Q${FS + 14},${FH * .5} 0,0Z`;
const SEAM = `M0,0 Q${FS + 14},${FH * .5} ${FS},${FH}`;
function lomoHTML(id, st, n) {
  const C = LCOL[st]; let h = `<defs><linearGradient id="lf${id}${st}" x1="0" x2=".5" y1="0" y2="1"><stop offset="0" stop-color="${C.a}"/><stop offset="1" stop-color="${C.b}"/></linearGradient></defs>`;
  for (let i = 0; i < n; i++) {
    h += `<g class="fk"><path d="M${FW},0 Q${FW + FS + 14},${FH * .5} ${FW + FS},${FH} L${FW + FS + TX},${FH + TY} Q${FW + FS + 14 + TX},${FH * .5 + TY} ${FW + TX},${TY}Z" fill="${C.end}" stroke="${C.ln}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M0,0 Q${FW / 2},-9 ${FW},0 L${FW + TX},${TY} Q${FW / 2 + TX},${TY - 9} ${TX},${TY}Z" fill="${C.top}" stroke="${C.ln}" stroke-width="3" stroke-linejoin="round"/>
    <path d="${SIDE}" fill="url(#lf${id}${st})" stroke="${C.ln}" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M${FW * .36},6 Q${FW * .36 + FS + 14},${FH * .5} ${FW * .36 + FS},${FH - 22} M${FW * .7},5 Q${FW * .7 + FS + 14},${FH * .5} ${FW * .7 + FS},${FH - 22}" fill="none" stroke="${C.ln}" stroke-width="3" opacity=".45" stroke-linecap="round"/>
    <path d="M${FS + 2},${FH - 22} L${FW + FS + 2},${FH - 22} L${FW + FS},${FH} L${FS},${FH}Z" fill="${C.skin}"/>
    <path d="M${FS + 14},${FH - 12} l${FW - 30},0" stroke="${C.sk2}" stroke-width="4" stroke-linecap="round" opacity=".8"/>
    <path d="M12,10 Q${FS * .6 + 16},${FH * .36} ${FS * .62 + 8},${FH * .58}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity="${st === 'fried' ? .18 : .75}"/>`;
    if (st === 'ok') h += `<ellipse cx="${FW * .5 + TX * .5}" cy="${TY * .5 - 4}" rx="22" ry="7" fill="#F6C445" opacity=".75"/><ellipse cx="${FW * .7 + FS * .6}" cy="${FH * .55}" rx="6" ry="10" fill="#F6C445" opacity=".7"/>`;
    if (st === 'fried') h += `<path d="M${FW * .3},30 l14,30 l-12,26 l16,34 l-8,28" fill="none" stroke="#4a2c0c" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" opacity=".8"/>`;
    h += '</g>';
  }
  return h;
}
// coloca las lascas: k = 0 (lomo cerrado) … 1 (lascas separadas en abanico)
function setLomo(g, k, gap = 26, rot = 3.2, wob = 0) {
  [...g.querySelectorAll(':scope > .fk')].forEach((f, i) => f.setAttribute('transform', `translate(${i * FW + k * i * gap},${wob * Math.sin(i * 1.7 + wob)}) rotate(${k * i * rot} ${FS} ${FH})`));
}
const DIAL = (cls, col, label) => `<g class="${cls}" opacity="0"><rect x="-150" y="-66" width="300" height="132" rx="26" fill="rgba(7,21,22,.94)" stroke="${col}" stroke-width="10"/><text class="num" y="${label ? 16 : 30}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="${label ? 72 : 84}" fill="${col}">0</text>${label ? `<text y="50" text-anchor="middle" font-family="Inter" font-weight="800" font-size="22" fill="#FBF3DF" letter-spacing="3">${label}</text>` : ''}</g>`;
const RELOJ = `<g class="tim" opacity="0"><circle r="98" fill="rgba(7,21,22,.94)" stroke="rgba(251,243,223,.28)" stroke-width="14"/><circle class="arc" r="98" fill="none" stroke="#F6C445" stroke-width="14" stroke-linecap="round" transform="rotate(-90)" stroke-dasharray="616" stroke-dashoffset="616"/><text class="tn" y="12" text-anchor="middle" font-family="Inter" font-weight="800" font-size="76" fill="#FBF3DF">0</text><text class="tu" y="52" text-anchor="middle" font-family="Inter" font-weight="800" font-size="30" fill="#F6C445" letter-spacing="2"></text></g>`;
function ajoG(parent, x, y, rot) {
  const outer = mk('g', {}, parent), g = mk('g', { transform: `translate(${x},${y}) rotate(${rot})` }, outer);
  mk('path', { d: 'M0,-26 C22,-20 26,12 0,26 C-26,12 -22,-20 0,-26Z', fill: '#f7efd9', stroke: '#cdbf9f', 'stroke-width': 4 }, g);
  mk('path', { d: 'M0,-15 Q6,0 0,15', fill: 'none', stroke: '#cdbf9f', 'stroke-width': 3, opacity: .7, 'stroke-linecap': 'round' }, g); return outer;
}
function guindillaG(parent, x, y, rot, s = 1) {
  const outer = mk('g', {}, parent), g = mk('g', { transform: `translate(${x},${y}) rotate(${rot}) scale(${s})` }, outer);
  mk('path', { d: 'M-50,0 C-30,-18 30,-16 56,4 C30,10 -30,16 -50,0Z', fill: '#d8322a', stroke: '#8e1712', 'stroke-width': 4, 'stroke-linejoin': 'round' }, g);
  mk('path', { d: 'M-50,0 q-16,-4 -22,-16', fill: 'none', stroke: '#4f8a3a', 'stroke-width': 7, 'stroke-linecap': 'round' }, g);
  mk('path', { d: 'M-28,-5 Q0,-10 30,-2', fill: 'none', stroke: '#fff', 'stroke-width': 4, opacity: .5, 'stroke-linecap': 'round' }, g); return outer;
}

// ---- PLATO: el lomo confitado que se abre en lascas, con su aceite, ajo y guindilla ----
ILL.plato = (box, o) => {
  const id = ++uid, T = o.top || 800, Wd = o.w || 900, X = o.left ?? (1080 - Wd) / 2, N = 5;
  box.innerHTML = `<svg viewBox="0 0 900 600" style="position:absolute;left:${X}px;top:${T}px;width:${Wd}px;height:${Wd * 2 / 3}px;overflow:visible;transform-origin:50% 60%">
  <defs><radialGradient id="pl${id}" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#f1ece2"/><stop offset="1" stop-color="#cfc8ba"/></radialGradient>
  <radialGradient id="oi${id}" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#fbe07a"/><stop offset="1" stop-color="#d79a16"/></radialGradient>
  <linearGradient id="fk${id}" x1="0" x2="1"><stop offset="0" stop-color="#aab2ba"/><stop offset=".45" stop-color="#f4f6f8"/><stop offset="1" stop-color="#8d96a0"/></linearGradient></defs>
  <ellipse cx="450" cy="520" rx="430" ry="52" fill="rgba(0,0,0,.45)"/>
  <ellipse cx="450" cy="430" rx="440" ry="158" fill="url(#pl${id})" stroke="#bdb5a5" stroke-width="5"/>
  <ellipse cx="450" cy="424" rx="350" ry="112" fill="none" stroke="#d9d2c4" stroke-width="5"/>
  <ellipse class="pool" cx="440" cy="432" rx="318" ry="86" fill="url(#oi${id})" opacity=".92"/>
  <ellipse cx="330" cy="398" rx="150" ry="14" fill="#fff" opacity=".35"/>
  <g class="gar"></g>
  <g class="lomo" transform="translate(150,226)">${lomoHTML(id, 'ok', N)}</g>
  <g class="driz" opacity="0"><path class="ds" fill="none" stroke="#F6C445" stroke-width="15" stroke-linecap="round"/><path class="ds2" fill="none" stroke="#fff3b8" stroke-width="4" stroke-linecap="round" opacity=".8"/><g class="dbot"><g transform="rotate(-100) scale(.62)"><rect x="-44" y="-70" width="88" height="170" rx="20" fill="#4c7a3a" stroke="#2f5224" stroke-width="5"/><rect x="-18" y="-128" width="36" height="64" rx="8" fill="#4c7a3a" stroke="#2f5224" stroke-width="5"/><rect x="-30" y="-20" width="60" height="70" rx="8" fill="#FBF3DF"/></g></g></g>
  <g class="drp"></g>
  <g class="steam" fill="none" stroke="#fff" stroke-linecap="round"></g></svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s), lomo = q('.lomo'), gar = q('.gar');
  // guarnición: láminas de ajo dorado, guindilla y perejil sobre el aceite
  [[196, 470, 20], [270, 498, -30], [640, 500, 14], [716, 462, -20], [520, 512, 40]].forEach(([x, y, r]) => { const g = mk('g', { transform: `translate(${x},${y}) rotate(${r})` }, gar); mk('ellipse', { rx: 26, ry: 12, fill: '#e9b85a', stroke: '#b27a22', 'stroke-width': 3 }, g); mk('ellipse', { rx: 12, ry: 4, cy: -2, fill: '#fff3c8', opacity: .7 }, g) });
  guindillaG(gar, 400, 506, -8, .8);
  for (let i = 0; i < 16; i++) mk('ellipse', { cx: 170 + (i * 131) % 560, cy: 452 + (i * 47) % 62, rx: 7, ry: 4, fill: '#4f9a3a', transform: `rotate(${i * 50} ${170 + (i * 131) % 560} ${452 + (i * 47) % 62})` }, gar);
  // tenedor clavado en la última lasca
  let fork = null;
  if (o.fork) {
    fork = mk('g', {}, lomo.querySelectorAll(':scope > .fk')[N - 1]);
    const fg = mk('g', { transform: `translate(${FW / 2 + 22},-14) rotate(30)` }, fork);
    mk('rect', { x: -11, y: -430, width: 22, height: 320, rx: 11, fill: `url(#fk${id})`, stroke: '#7d8690', 'stroke-width': 3 }, fg);
    mk('path', { d: 'M-27,-66 Q-27,-112 0,-122 Q27,-112 27,-66Z', fill: `url(#fk${id})`, stroke: '#7d8690', 'stroke-width': 3 }, fg);
    [-21, -7, 7, 21].forEach(x => mk('path', { d: `M${x},-70 L${x},0`, stroke: `url(#fk${id})`, 'stroke-width': 9, 'stroke-linecap': 'round' }, fg));
  }
  const drips = [...Array(5)].map((_, i) => ({ c: mk('ellipse', { rx: 7, ry: 11, fill: '#F6C445', stroke: '#c88a1e', 'stroke-width': 2 }, q('.drp')), i }));
  const steam = [...Array(4)].map(() => mk('path', {}, q('.steam')));
  return (lt, D, t) => {
    const ins = o.instant, ent = eBack(p(lt, 0, .5));
    svg.style.opacity = ins ? 1 : clamp(p(lt, 0, .2));
    svg.style.transform = ins ? `scale(${lerp(1, 1.08, p(lt, 0, 3))})` : `translateY(${(1 - ent) * 90}px) scale(${lerp(1, 1.05, p(lt, 0, 4))})`;
    // las lascas se abren
    let k = 0;
    if (o.open === 'wide') k = .45 + .55 * eInOut(p(lt, .1, 1.6));
    else if (o.open) k = ins ? .16 + .84 * eInOut(p(lt, .05, 1.35)) : eInOut(p(lt, D * .28, 1.1));
    setLomo(lomo, k + Math.sin(t * 2.6) * .03 * k);
    if (fork) fork.setAttribute('transform', `rotate(${Math.sin(t * 2.6) * 2 * k} ${FW / 2} 0)`);
    // hilo de aceite
    if (o.drizzle) { const dk = clamp(1 - p(lt, 1.9, .5)) * (ins ? 1 : clamp(p(lt, .2, .3))), x0 = 250 + lt * 130;
      q('.driz').setAttribute('opacity', dk);
      const d = `M${x0 - 6},-62 Q${x0 - 14 + Math.sin(t * 7) * 5},60 ${x0},${176 + Math.sin(t * 9) * 3}`; q('.ds').setAttribute('d', d); q('.ds2').setAttribute('d', d); q('.dbot').setAttribute('transform', `translate(${x0 + 74},-76)`); }
    drips.forEach(dr => { const ph = (t * .8 + dr.i * .21) % 1, x = 210 + dr.i * (FW + k * 26) + k * 12; dr.c.setAttribute('cx', x + ph * 20); dr.c.setAttribute('cy', 240 + ph * 150); dr.c.setAttribute('opacity', (o.drizzle || o.open) ? (1 - ph) * .9 * clamp(lt * 3 + (ins ? 1 : 0)) : 0) });
    const sv = o.steam ?? 0;
    steam.forEach((pp, i) => { pp.setAttribute('d', steamD(250 + i * 130, 190, i, t * 1.2, 240)); pp.setAttribute('opacity', (.15 + .08 * Math.sin(t * 1.4 + i)) * sv); pp.setAttribute('stroke-width', 16 + i * 4) });
  };
};

// ---- CAZO en corte: aceite, lomos sumergidos, burbujas (o ninguna), llama, termómetro y reloj ----
ILL.cazo = (box, o) => {
  const id = ++uid, T = o.top || 800, st0 = o.state || 'ok', TOPY = 292, BOT = 500;
  const tc = o.temp?.color || '#F6C445';
  box.innerHTML = `<svg viewBox="0 0 900 600" style="position:absolute;left:90px;top:${T}px;width:900px;height:600px;overflow:visible;transform-origin:50% 0">
  <defs><linearGradient id="ol${id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#f9d960"/><stop offset="1" stop-color="#d0900f"/></linearGradient>
  <linearGradient id="stl${id}" x1="0" x2="1"><stop offset="0" stop-color="#77808a"/><stop offset=".3" stop-color="#e6eaee"/><stop offset=".6" stop-color="#9aa3ad"/><stop offset="1" stop-color="#6a727b"/></linearGradient>
  <clipPath id="in${id}"><path d="M150,200 L150,468 Q150,500 184,500 L716,500 Q750,500 750,468 L750,200Z"/></clipPath></defs>
  <ellipse cx="450" cy="590" rx="400" ry="22" fill="rgba(0,0,0,.45)"/>
  <rect x="210" y="566" width="480" height="22" rx="8" fill="#15191c" stroke="#3a4248" stroke-width="4"/>
  <g class="flame"></g>
  <path d="M150,250 L150,468 Q150,500 184,500 L716,500 Q750,500 750,468 L750,250Z" fill="#132124"/>
  <g clip-path="url(#in${id})"><g class="aro"></g>
  <g class="fish">${o.fish === false ? '' : [[196, 384], [476, 384]].map(([x, y], j) => `<g transform="translate(${x},${y}) scale(.6)">${o.stateTo ? `<g class="lm to">${lomoHTML(id + 'b' + j, o.stateTo, 3)}</g>` : ''}<g class="lm over">${lomoHTML(id + 'a' + j, st0, 3)}</g></g>`).join('')}</g>
  <rect class="oil" x="150" y="${TOPY}" width="600" height="${BOT - TOPY}" fill="url(#ol${id})" opacity=".6"/>
  <path class="surf" fill="none" stroke="#fff3b8" stroke-width="6" opacity=".85"/>
  <g class="bub"></g></g>
  <g class="spl"></g>
  <path d="M142,244 L142,470 Q142,508 182,508 L718,508 Q758,508 758,470 L758,244" fill="none" stroke="url(#stl${id})" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="764" y="262" width="150" height="30" rx="15" fill="#1d2327" stroke="#465057" stroke-width="4"/><rect x="92" y="262" width="46" height="30" rx="15" fill="#1d2327" stroke="#465057" stroke-width="4"/>
  <g class="bot" opacity="0"><path class="ps" fill="none" stroke="#F6C445" stroke-width="18" stroke-linecap="round"/><g transform="translate(690,40) rotate(-118)"><rect x="-44" y="-70" width="88" height="170" rx="20" fill="#4c7a3a" stroke="#2f5224" stroke-width="5"/><rect x="-18" y="-128" width="36" height="64" rx="8" fill="#4c7a3a" stroke="#2f5224" stroke-width="5"/><rect x="-30" y="-20" width="60" height="70" rx="8" fill="#FBF3DF"/><rect x="-28" y="-60" width="14" height="140" rx="7" fill="#fff" opacity=".25"/></g></g>
  <g class="cross" opacity="0"><path d="M300,270 L600,480 M600,270 L300,480" fill="none" stroke="#ff4a3d" stroke-width="34" stroke-linecap="round"/></g>
  <g class="probe" opacity="0"><path d="M210,150 L268,440" stroke="#dfe4e8" stroke-width="9" stroke-linecap="round"/></g>
  ${DIAL('tmp', tc, 'ACEITE')}${RELOJ}</svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s), oil = q('.oil'), surf = q('.surf');
  const aro = [];
  if (o.aromatics) { aro.push(ajoG(q('.aro'), 420, 470, 80), ajoG(q('.aro'), 690, 466, -70), guindillaG(q('.aro'), 420, 330, -12, .9)) }
  svg.querySelectorAll('.lm').forEach(g => setLomo(g, 0));
  const flames = [...Array(7)].map((_, i) => mk('path', { fill: i % 2 ? '#ffd166' : '#ff8a2a', opacity: .95 }, q('.flame')));
  const bubs = [...Array(44)].map(() => ({ c: mk('circle', { fill: 'rgba(255,255,255,.25)', stroke: '#fff8d8', 'stroke-width': 3 }, q('.bub')), x: 170 + rnd() * 560, ph: rnd(), sp: .9 + rnd() * 1.3, r: 5 + rnd() * 9 }));
  const spl = [...Array(10)].map(() => ({ c: mk('ellipse', { rx: 6, ry: 9, fill: '#F6C445' }, q('.spl')), x: 190 + rnd() * 520, ph: rnd(), sp: 1.4 + rnd(), h: 40 + rnd() * 80 }));
  const tmp = q('.tmp'), tim = q('.tim'), fish = q('.fish');
  return (lt, D, t) => {
    const ent = eBack(p(lt, 0, .5));
    svg.style.opacity = clamp(p(lt, 0, .2)); svg.style.transform = `translateY(${(1 - ent) * 90}px) scale(${o.sc || 1})`;
    // nivel del aceite
    let lv = 1; if (o.pour) lv = eInOut(p(lt, D * .08, D * .34));
    const top = lerp(BOT, TOPY, lv); oil.setAttribute('y', top); oil.setAttribute('height', BOT - top + 2);
    const heat = (o.bubbles ?? 0) * clamp(p(lt, .25, .9));
    let sd = `M150,${top}`; for (let x = 150; x <= 750; x += 30) sd += ` L${x},${(top + Math.sin(x / 40 + t * (2 + heat * 8)) * (2 + heat * 7)).toFixed(1)}`;
    surf.setAttribute('d', sd); surf.setAttribute('opacity', lv > .03 ? .85 : 0);
    if (o.pour) { const on = lt > D * .06 && lt < D * .44; q('.bot').setAttribute('opacity', clamp(p(lt, D * .02, .25)) * (1 - p(lt, D * .46, .25)));
      q('.ps').setAttribute('d', `M596,96 Q${560 + Math.sin(t * 9) * 4},220 556,${lerp(140, top, clamp(p(lt, D * .06, .2)))}`); q('.ps').setAttribute('opacity', on ? 1 : 0) }
    // burbujas y salpicaduras (solo si el aceite está demasiado caliente)
    bubs.forEach(b => { const ph = (t * b.sp + b.ph) % 1; b.c.setAttribute('cx', b.x + Math.sin(ph * 9 + b.ph * 6) * 6); b.c.setAttribute('cy', lerp(BOT - 6, top + 6, ph)); b.c.setAttribute('r', b.r * (.5 + ph * .7)); b.c.setAttribute('opacity', heat * (ph < .9 ? 1 : (1 - ph) * 10)) });
    spl.forEach(s => { const ph = (t * s.sp + s.ph) % 1; s.c.setAttribute('cx', s.x + ph * 16); s.c.setAttribute('cy', top - Math.sin(ph * Math.PI) * s.h); s.c.setAttribute('opacity', heat > .5 ? (1 - ph) * heat : 0) });
    // llama
    const fl = o.flame ?? 0;
    flames.forEach((f, i) => { const x = 270 + i * 60, h = (26 + 86 * fl) * (1 + .22 * Math.sin(t * 13 + i * 2.1)) * clamp(p(lt, .1, .3)), w = 15 + 14 * fl;
      f.setAttribute('d', `M${x - w},566 Q${x - w},${566 - h * .5} ${x},${566 - h} Q${x + w},${566 - h * .5} ${x + w},566Z`) });
    // pescado: cae al aceite / cambia de estado (frito)
    if (o.fish === 'drop') { const a0 = D * .62, k = p(lt, a0, .4); fish.setAttribute('opacity', lt > a0 - .02 ? 1 : 0); fish.setAttribute('transform', `translate(0,${(1 - eOut(k)) * -330})`) }
    if (o.stateTo) { const k = eInOut(p(lt, D * .32, D * .3)); svg.querySelectorAll('.over').forEach(g => g.setAttribute('opacity', 1 - k)) }
    aro.forEach((g, i) => { if (o.aromatics !== 'drop') { g.setAttribute('transform', `translate(0,${Math.sin(t * 1.3 + i * 2) * 4})`); return } const at = D * .4 + i * .14, k = p(lt, at, .35); g.setAttribute('opacity', k > 0 ? 1 : 0); g.setAttribute('transform', `translate(0,${(1 - eOut(k)) * -320})`) });
    if (o.cross) { const k = p(lt, D * .6, .3); q('.cross').setAttribute('opacity', clamp(k * 2)); q('.cross').setAttribute('transform', `translate(450,375) scale(${lerp(1.6, 1, eOut(k))}) translate(-450,-375)`) }
    // termómetro
    if (o.temp) { const k = eBack(p(lt, .1, .4)), n = eOut(p(lt, .15, .8)); tmp.setAttribute('opacity', clamp(p(lt, .1, .2))); q('.probe').setAttribute('opacity', clamp(p(lt, .1, .2)));
      tmp.setAttribute('transform', `translate(206,96) scale(${lerp(.5, 1, k)})`); tmp.querySelector('.num').textContent = Math.round(lerp(o.temp.from ?? 20, o.temp.to, n)) + ' °C' }
    // reloj
    if (o.timer) { const k0 = eBack(p(lt, .2, .4)), k = eInOut(p(lt, .35, D * .6)); tim.setAttribute('opacity', clamp(p(lt, .2, .2))); tim.setAttribute('transform', `translate(742,112) scale(${lerp(.5, 1, k0)})`);
      tim.querySelector('.arc').setAttribute('stroke-dashoffset', 616 * (1 - k)); tim.querySelector('.tn').textContent = Math.round(k * o.timer.to); tim.querySelector('.tu').textContent = o.timer.unit || '' }
  };
};

// ---- DESALAR: bol de cristal con agua en la nevera; la sal sale y el agua se renueva ----
ILL.desalar = (box, o) => {
  const id = ++uid, T = o.top || 820;
  box.innerHTML = `<svg viewBox="0 0 900 600" style="position:absolute;left:90px;top:${T}px;width:900px;height:600px;overflow:visible;transform-origin:50% 0">
  <defs><clipPath id="bw${id}"><path d="M152,236 Q160,540 450,540 Q740,540 748,236Z"/></clipPath></defs>
  <ellipse cx="450" cy="560" rx="330" ry="26" fill="rgba(0,0,0,.45)"/>
  <path d="M130,210 Q140,560 450,560 Q760,560 770,210Z" fill="rgba(210,236,246,.14)" stroke="rgba(235,248,255,.8)" stroke-width="6"/>
  <g clip-path="url(#bw${id})"><rect class="wat" x="140" y="262" width="620" height="290" fill="#8fd0ee" opacity=".5"/>
  <g transform="translate(300,330) scale(.72)"><g class="lm">${lomoHTML(id, 'raw', 4)}</g></g>
  <rect class="cloud" x="140" y="262" width="620" height="290" fill="#ffffff" opacity="0"/>
  <g class="salt"></g><path class="wave" fill="none" stroke="#ffffff" stroke-width="8" opacity=".9"/>
  <rect class="sweep" x="0" y="250" width="120" height="310" fill="#e8f8ff" opacity="0"/></g>
  <ellipse cx="450" cy="210" rx="320" ry="30" fill="none" stroke="rgba(235,248,255,.85)" stroke-width="6"/>
  <path d="M180,300 Q190,470 300,520" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".35"/>
  <g class="ice"></g>${RELOJ}</svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s);
  setLomo(q('.lm'), 0);
  const salt = [...Array(34)].map(() => { const a = rnd() * 6.28; return { c: mk('circle', { r: 3 + rnd() * 3, fill: '#fff' }, q('.salt')), a, ph: rnd(), sp: .35 + rnd() * .4, x0: 330 + rnd() * 240, y0: 340 + rnd() * 120 } });
  [[196, 120, 1], [86, 300, .7], [826, 380, .8]].forEach(([x, y, s]) => { const g = mk('g', { transform: `translate(${x},${y}) scale(${s})`, stroke: '#bfe9ff', 'stroke-width': 8, 'stroke-linecap': 'round', opacity: .9 }, q('.ice')); for (let i = 0; i < 3; i++) mk('path', { d: 'M0,-44 L0,44 M-14,-30 L0,-16 L14,-30 M-14,30 L0,16 L14,30', transform: `rotate(${i * 60})`, fill: 'none' }, g) });
  const tim = q('.tim'), ices = [...q('.ice').children];
  return (lt, D, t) => {
    svg.style.opacity = clamp(p(lt, 0, .2)); svg.style.transform = `translateY(${(1 - eBack(p(lt, 0, .5))) * 90}px) scale(${o.sc || 1})`;
    // tres cambios de agua: el agua se enturbia con la sal y se renueva
    const cyc = clamp((lt - .3) / Math.max(D - .7, .1)) * 3, c = cyc % 1, done = cyc >= 3;
    q('.cloud').setAttribute('opacity', done ? 0 : .34 * clamp(c * 1.6) * (1 - p(c, .78, .2)));
    const sw = p(c, .72, .26); q('.sweep').setAttribute('x', lerp(20, 780, sw)); q('.sweep').setAttribute('opacity', !done && sw > 0 && sw < 1 ? .55 : 0);
    let wd = 'M140,262'; for (let x = 140; x <= 760; x += 31) wd += ` L${x},${(262 + Math.sin(x / 46 + t * 3) * (4 + 10 * (sw > 0 && sw < 1 ? 1 : 0))).toFixed(1)}`; q('.wave').setAttribute('d', wd);
    salt.forEach(s => { const ph = (t * s.sp + s.ph) % 1; s.c.setAttribute('cx', s.x0 + Math.cos(s.a) * ph * 150); s.c.setAttribute('cy', s.y0 + Math.sin(s.a) * ph * 70 - ph * 30); s.c.setAttribute('opacity', done ? 0 : (1 - ph) * .9) });
    ices.forEach((g, i) => g.setAttribute('opacity', (.6 + .3 * Math.sin(t * 2 + i * 2)) * clamp(p(lt, .3 + i * .15, .3))));
    if (o.timer) { const k0 = eBack(p(lt, .2, .4)), k = clamp(cyc / 3); tim.setAttribute('opacity', clamp(p(lt, .2, .2))); tim.setAttribute('transform', `translate(748,96) scale(${lerp(.5, 1, k0)})`);
      tim.querySelector('.arc').setAttribute('stroke-dashoffset', 616 * (1 - k)); tim.querySelector('.tn').textContent = Math.round(k * o.timer.to); tim.querySelector('.tu').textContent = 'HORAS' }
  };
};

// ---- POR QUÉ: lo que une las lascas (colágeno) se funde con calor suave y el jugo se queda dentro ----
ILL.lomo = (box, o) => {
  const id = ++uid, T = o.top || 800, N = 5, S = 1.2, X0 = 96, Y0 = 250;
  box.innerHTML = `<svg viewBox="0 0 900 600" style="position:absolute;left:90px;top:${T}px;width:900px;height:600px;overflow:visible;transform-origin:50% 0">
  <ellipse cx="450" cy="500" rx="380" ry="30" fill="rgba(0,0,0,.4)"/>
  <ellipse class="pool" cx="450" cy="486" rx="360" ry="40" fill="#F6C445" opacity="0"/>
  <g transform="translate(${X0},${Y0}) scale(${S})"><g class="lm">${lomoHTML(id, 'ok', N)}</g></g>
  <g class="heat" fill="none" stroke="#F6C445" stroke-width="10" stroke-linecap="round"></g></svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s), lm = q('.lm'), fks = [...lm.querySelectorAll(':scope > .fk')];
  // costuras de colágeno (blancas) entre lasca y lasca, y gotas de jugo dentro de cada una
  const seams = fks.slice(1).map(f => mk('path', { d: SEAM, fill: 'none', stroke: '#ffffff', 'stroke-width': 13, 'stroke-linecap': 'round' }, f));
  const juice = fks.map((f, i) => [0, 1].map(j => mk('path', { d: 'M0,-15 C10,-2 12,6 0,13 C-12,6 -10,-2 0,-15Z', fill: '#7fd0f2', stroke: '#2f8fbd', 'stroke-width': 3, transform: `translate(${FW * .5 + FS * (.3 + j * .4)},${FH * (.3 + j * .36)})` }, f)));
  const heat = [...Array(5)].map(() => mk('path', {}, q('.heat')));
  const t1 = div('tag16', 'colágeno', `left:150px;top:${T + 70}px;background:#fff;color:#0e2b2c`, box), t2 = div('tag16', 'jugo dentro', `left:610px;top:${T + 70}px;background:#7fd0f2;color:#0e2b2c`, box);
  return (lt, D, t) => {
    svg.style.opacity = clamp(p(lt, 0, .2)); svg.style.transform = `translateY(${(1 - eBack(p(lt, 0, .5))) * 80}px) scale(${o.sc || 1})`;
    const k = eInOut(p(lt, D * .25, D * .35)), op = eInOut(p(lt, D * .5, D * .3));
    setLomo(lm, op * .55, 22, 2.4);
    seams.forEach((s, i) => { s.setAttribute('stroke', hexMix('#ffffff', '#F6C445', clamp(k * 1.6))); s.setAttribute('opacity', 1 - p(k, .25 + i * .12, .5)); s.setAttribute('stroke-width', lerp(13, 5, k)) });
    juice.forEach((pr, i) => pr.forEach((d, j) => { const s = 1 + .16 * Math.sin(t * 4 + i + j * 2), x = FW * .5 + FS * (.3 + j * .4), y = FH * (.3 + j * .36); d.setAttribute('transform', `translate(${x},${y}) scale(${s * clamp(p(lt, .3 + i * .06, .3))})`) }));
    q('.pool').setAttribute('opacity', .5 * k);
    heat.forEach((h, i) => { h.setAttribute('d', steamD(190 + i * 130, 590, i, t * 1.5, 70)); h.setAttribute('opacity', .55 * clamp(p(lt, .2, .4))) });
    pop(t1, lt, .25, { scale: .6, dy: 20 }); t1.style.opacity = clamp(p(lt, .25, .2)) * (1 - k * .8);
    pop(t2, lt, D * .5, { scale: .6, dy: 20 });
  };
};
