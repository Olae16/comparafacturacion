// Extra 22 · Pastel de cabracho (el que hizo famoso Arzak) — ilustraciones y fondo propios.
// Mismo formato largo que los días 7–10 y los extras 16 y 18: escenas estándar del motor (hook, ingredients, step, timeline, outro).
// Regla de esta pieza: ninguna animación (vapor, chorros, migas, cifras) pasa por encima de un texto:
// todo nace y muere dentro de la caja de la ilustración, por debajo de títulos y chips.
// Solo texto propio: ningún logotipo, símbolo ni tipografía de terceros.

const TINTA = '#1d0d08', CREMA = '#FFF4EA', CORAL = '#FF8466', CORAL2 = '#e0553a';
const PASTEL = ['#f6b49c', '#e08a6c'], ROJO = ['#ef6a43', '#b8361f'], AGUA = '#7fc3e6';

// ---- fondo: luces cálidas desenfocadas, como un puerto de noche ----
const DECO = document.getElementById('deco');
const luces = [...Array(10)].map((_, i) => { const s = 180 + rnd() * 240, c = ['#FF8466', '#ffd2a1', '#6fa8d6'][i % 3];
  return { d: div('lucePC', null, `width:${s}px;height:${s}px;background:${c}`, DECO), x: rnd() * 1080, y: rnd() * 1920, s, ph: rnd() * 6.28 } });
window.ON_RENDER = t => { for (const l of luces) {
  l.d.style.transform = `translate(${l.x - l.s / 2 + Math.sin(t * .22 + l.ph) * 36}px,${l.y - l.s / 2 + Math.cos(t * .18 + l.ph) * 28}px)`;
  l.d.style.opacity = .07 + .04 * Math.sin(t * .9 + l.ph) } };

const tagPC = (box, emo, txt, style, cls = '') => div('tagpc ' + cls, `${emo ? `<span class="emo">${emo}</span>` : ''}${txt}`, style, box);
const okSVG = `<g class="ok" opacity="0"><circle r="56" fill="#2f9a55" stroke="${CREMA}" stroke-width="8"/><path d="M-24,2 L-6,22 L28,-20" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const enter = (svg, lt) => { svg.style.opacity = clamp(p(lt, 0, .2)); svg.style.transform = `translateY(${(1 - eBack(p(lt, 0, .5))) * 70}px)` };
const svgBox = (box, T, h, inner, w = 900) => { box.innerHTML = `<svg viewBox="0 0 ${w} ${h}" style="position:absolute;left:${(1080 - w) / 2}px;top:${T}px;width:${w}px;height:${h}px;overflow:visible">${inner}</svg>`; return box.firstChild };
const showOk = (svg, lt, at) => { const ko = eBack(p(lt, at, .35)), g = svg.querySelector('.ok'); g.setAttribute('opacity', clamp(ko * 2)); g.setAttribute('transform', `scale(${ko * .8})`) };

// ---- esfera con cifra (Inter 800) ----
function dialPC(g, x, y, big, small) {
  const G = mk('g', {}, g);
  mk('circle', { r: 100, fill: CREMA, stroke: TINTA, 'stroke-width': 7 }, G);
  mk('circle', { r: 82, fill: 'none', stroke: 'rgba(29,13,8,.12)', 'stroke-width': 12 }, G);
  const arc = mk('circle', { r: 82, fill: 'none', stroke: CORAL2, 'stroke-width': 12, 'stroke-linecap': 'round', transform: 'rotate(-90)' }, G);
  const tb = mk('text', { y: small ? 8 : 20, 'text-anchor': 'middle', style: `font:800 ${big.length > 3 ? 52 : 64}px Inter;fill:${TINTA};letter-spacing:-1px` }, G); tb.textContent = big;
  if (small) { const ts = mk('text', { y: 46, 'text-anchor': 'middle', style: `font:800 28px Inter;fill:${CORAL2}` }, G); ts.textContent = small }
  return (k, sc) => { arc.setAttribute('stroke-dasharray', `${(515 * clamp(k)).toFixed(1)} 515`); G.setAttribute('transform', `translate(${x},${y}) scale(${sc})`); G.setAttribute('opacity', clamp(sc * 2)) };
}

// ---- CABRACHO de perfil: cabeza grande, espinas en el lomo, rojo anaranjado ----
function cabracho(parent, o = {}) {
  const id = ++uid, g = mk('g', {}, parent), s = o.s || 1;
  g.innerHTML = `<defs><linearGradient id="cb${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${ROJO[0]}"/><stop offset=".7" stop-color="${ROJO[1]}"/><stop offset="1" stop-color="#f3b08f"/></linearGradient></defs>
  <g transform="scale(${s})">
  <path class="dors" d="M-150,-70 L-130,-128 L-112,-74 L-92,-132 L-72,-78 L-48,-128 L-30,-80 L-6,-120 L10,-80 L34,-108 L52,-74 L80,-92 L96,-64Z" fill="#c9442a" stroke="#7a1e10" stroke-width="4" stroke-linejoin="round"/>
  <path class="tail" d="M150,-6 L250,-74 Q232,-6 250,62Z" fill="#d9573a" stroke="#7a1e10" stroke-width="4" stroke-linejoin="round"/>
  <path d="M-250,0 Q-246,-74 -160,-84 Q-20,-96 110,-54 Q160,-30 160,-4 Q160,24 110,44 Q-10,84 -160,78 Q-246,70 -250,0Z" fill="url(#cb${id})" stroke="#7a1e10" stroke-width="5"/>
  <g class="body"><path d="M-30,60 L-10,104 L20,62Z M60,40 L84,84 L100,36Z" fill="#d9573a" stroke="#7a1e10" stroke-width="3"/>
  ${[...Array(7)].map((_, k) => `<circle cx="${-120 + k * 34}" cy="${-30 + (k % 2) * 34}" r="${9 + (k % 3) * 3}" fill="#8f2514" opacity=".55"/>`).join('')}
  <path d="M-60,-10 Q40,-20 140,-6" fill="none" stroke="#ffd0b8" stroke-width="4" opacity=".55"/></g>
  <g class="head"><path d="M-170,-82 Q-176,0 -166,76" fill="none" stroke="#7a1e10" stroke-width="5"/>
  <circle cx="-200" cy="-26" r="22" fill="#ffe08a" stroke="#7a1e10" stroke-width="4"/><circle cx="-196" cy="-26" r="11" fill="#1a0a05"/>
  <path d="M-250,14 Q-226,24 -206,18" fill="none" stroke="#7a1e10" stroke-width="5" stroke-linecap="round"/>
  <path d="M-222,-52 l-6,-20 M-206,-56 l2,-22 M-188,-54 l8,-18" stroke="#7a1e10" stroke-width="4" stroke-linecap="round"/></g>
  <g class="bones" opacity="0" stroke="${CREMA}" stroke-linecap="round" fill="none">
   <path d="M-150,0 L140,-4" stroke-width="7"/>
   ${[...Array(10)].map((_, k) => { const x = -130 + k * 28; return `<path d="M${x},-2 L${x + 14},-56 M${x},0 L${x + 14},48" stroke-width="4"/>` }).join('')}
  </g></g>`;
  return { g, q: s => g.querySelector(s) };
}

// ---- trozo de PASTEL (bloque o rebanada): salmón con motitas de pescado y borde dorado del pan rallado ----
function bloque(parent, x, y, w, h, d = 70, id = ++uid) {
  const g = mk('g', { transform: `translate(${x},${y})` }, parent);
  g.innerHTML = `<defs><linearGradient id="bl${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${PASTEL[0]}"/><stop offset="1" stop-color="${PASTEL[1]}"/></linearGradient></defs>
  <ellipse cx="${w / 2 + d * .3}" cy="${h + 10}" rx="${w * .62}" ry="18" fill="rgba(0,0,0,.28)"/>
  <path d="M0,0 L${d},${-d * .55} L${w + d},${-d * .55} L${w},0Z" fill="#c9784e"/>
  <path d="M${w},0 L${w + d},${-d * .55} L${w + d},${h - d * .55} L${w},${h}Z" fill="#b8673f"/>
  <rect width="${w}" height="${h}" fill="url(#bl${id})" stroke="#a65a36" stroke-width="4"/>
  ${[...Array(Math.round(w * h / 900))].map(() => `<circle cx="${(6 + rnd() * (w - 12)).toFixed(0)}" cy="${(6 + rnd() * (h - 12)).toFixed(0)}" r="${(1.5 + rnd() * 3).toFixed(1)}" fill="${rnd() > .5 ? '#fde0d2' : '#d0755a'}" opacity=".8"/>`).join('')}`;
  return g;
}

// ---- cuenco visto de frente, con contenido (corte) ----
function cuenco(parent, x, y, w = 420, h = 200, col = '#ffd977') {
  const id = ++uid, g = mk('g', { transform: `translate(${x},${y})` }, parent);
  g.innerHTML = `<defs><clipPath id="cu${id}"><path d="M${-w / 2 + 8},0 Q${-w / 2 + 20},${h} 0,${h} Q${w / 2 - 20},${h} ${w / 2 - 8},0Z"/></clipPath></defs>
  <ellipse cx="0" cy="0" rx="${w / 2}" ry="30" fill="#2a3d4f"/>
  <g clip-path="url(#cu${id})"><rect class="liq" x="${-w / 2}" y="${h}" width="${w}" height="${h}" fill="${col}"/></g>
  <g class="in"></g>
  <path d="M${-w / 2},0 Q${-w / 2 + 12},${h + 10} 0,${h + 10} Q${w / 2 - 12},${h + 10} ${w / 2},0 A${w / 2},30 0 0 1 ${-w / 2},0Z" fill="#eef3f6" opacity=".9"/>
  <path d="M${-w / 2},0 Q${-w / 2 + 12},${h + 10} 0,${h + 10} Q${w / 2 - 12},${h + 10} ${w / 2},0" fill="none" stroke="#b9c6d0" stroke-width="6"/>
  <path d="M${-w / 2},0 A${w / 2},30 0 0 0 ${w / 2},0" fill="none" stroke="#fff" stroke-width="7"/>`;
  // dentro: superficie del contenido, se ve por la boca
  const surf = mk('ellipse', { cx: 0, cy: 6, rx: w / 2 - 14, ry: 22, fill: col, opacity: 0 }, g.querySelector('.in'));
  return { g, surf, inG: g.querySelector('.in'), set(level, c) { surf.setAttribute('opacity', level > 0 ? 1 : 0); surf.setAttribute('cy', lerp(h * .7, 8, level)); surf.setAttribute('rx', lerp(w * .22, w / 2 - 14, level)); if (c) surf.setAttribute('fill', c) } };
}

// ---- molde de cake visto en tres cuartos, con el contenido que sube ----
function moldeCake(parent, x, y, w = 420, h = 130, d = 90) {
  const id = ++uid, g = mk('g', { transform: `translate(${x},${y})` }, parent);
  g.innerHTML = `<path d="M0,0 L${w},0 L${w - 24},${h} L24,${h}Z" fill="#9aa4ad" stroke="#4f5860" stroke-width="5"/>
  <path class="fill" d="" fill="${PASTEL[0]}"/>
  <path d="M0,0 L${d},${-d * .5} L${w + d},${-d * .5} L${w},0Z" fill="#3b444c" stroke="#4f5860" stroke-width="5"/>
  <path class="top" d="" fill="${PASTEL[0]}" stroke="#d98a6c" stroke-width="3"/>
  <g class="crumbs"></g>
  <path d="M${w},0 L${w + d},${-d * .5} L${w + d - 20},${h - d * .5} L${w - 24},${h}Z" fill="#7f8992" stroke="#4f5860" stroke-width="5"/>`;
  const top = g.querySelector('.top');
  return { g, w, h, d, crumbs: g.querySelector('.crumbs'), setFill(k, col) { // k 0..1 nivel
    if (k <= 0) { top.setAttribute('d', ''); return }
    const dy = (1 - k) * h * .75, s = dy / h * 24;
    top.setAttribute('d', `M${s},${dy} L${d + s * .3},${dy - d * .5} L${w + d - s * .7},${dy - d * .5} L${w - s},${dy}Z`);
    if (col) top.setAttribute('fill', col);
  } };
}

// ================= ILUSTRACIONES =================

// gancho: el pastel desmoldado en una fuente, con rebanadas cortadas, lechuga, tostas y las dos salsas. Completo desde el fotograma 0.
ILL.plato = (box, o) => {
  const svg = svgBox(box, o.top || 650, 700, `<g class="all" style="transform-origin:450px 420px">
  <ellipse cx="450" cy="500" rx="440" ry="170" fill="rgba(0,0,0,.35)"/>
  <ellipse cx="450" cy="470" rx="430" ry="165" fill="#203a50"/><ellipse cx="450" cy="466" rx="405" ry="148" fill="#f4f1ec"/>
  <g class="lech"></g><g class="pas"></g><g class="sl"></g><g class="tost"></g><g class="salsas"></g><g class="gl"></g></g>`);
  const q = s => svg.querySelector(s);
  // lechuga
  [[200, 470, -20], [270, 520, 10], [640, 520, -8], [700, 460, 20], [360, 540, 0]].forEach(([x, y, r]) =>
    mk('path', { d: 'M-60,0 Q-40,-40 0,-30 Q40,-44 60,0 Q30,24 0,14 Q-30,26 -60,0Z', fill: '#7cbf5a', stroke: '#4f8f38', 'stroke-width': 3, transform: `translate(${x},${y}) rotate(${r})` }, q('.lech')));
  bloque(q('.pas'), 250, 330, 250, 130, 90);
  // rebanadas caídas hacia delante
  [[540, 430, 8], [620, 448, 14]].forEach(([x, y, r]) => { const g = bloque(q('.sl'), 0, 0, 60, 120, 40); g.setAttribute('transform', `translate(${x},${y}) rotate(${r})`) });
  // tostas
  [[690, 380, -12], [760, 410, 6]].forEach(([x, y, r]) => mk('rect', { x: -50, y: -16, width: 100, height: 32, rx: 8, fill: '#e2b36b', stroke: '#a7752e', 'stroke-width': 3, transform: `translate(${x},${y}) rotate(${r})` }, q('.tost')));
  // salsas: mayonesa y salsa rosa en cuencos pequeños
  const sal = (x, y, c) => { const g = mk('g', { transform: `translate(${x},${y})` }, q('.salsas'));
    mk('ellipse', { cx: 0, cy: 10, rx: 70, ry: 34, fill: '#d7dee4' }, g); mk('ellipse', { cx: 0, cy: 4, rx: 60, ry: 26, fill: c }, g);
    mk('path', { d: 'M-22,0 q12,-14 30,-4', stroke: '#fff', 'stroke-width': 5, fill: 'none', opacity: .6, 'stroke-linecap': 'round' }, g) };
  sal(170, 380, '#fff1c9'); sal(290, 560, '#f6a58f');
  const glints = [[300, 360], [420, 352], [180, 376], [292, 556]].map(([x, y]) => mk('ellipse', { cx: x, cy: y, rx: 14, ry: 4, fill: '#fff', opacity: .5 }, q('.gl')));
  return (lt, D, t) => {
    svg.style.opacity = 1; q('.all').style.transform = `scale(${lerp(1.1, 1.16, p(lt, 0, 8))})`;
    glints.forEach((g, i) => g.setAttribute('opacity', .2 + .55 * Math.abs(Math.sin(t * 1.8 + i * 1.4))));
  };
};

// primero, el pescado: el cabracho entra, se señala la cabeza (fuera) y se ven sus espinas
ILL.pez = (box, o) => {
  const T = o.top || 800;
  const svg = svgBox(box, T, 540, `<g class="f" transform="translate(470,250)"></g>
  <path class="cut" d="M278,100 L278,400" stroke="${CREMA}" stroke-width="6" stroke-dasharray="16 14" opacity="0"/>
  <g transform="translate(800,120)">${okSVG}</g>`);
  const q = s => svg.querySelector(s);
  const F = cabracho(q('.f'), { s: 1.35 });
  const t1 = tagPC(box, '🦴', 'muchas espinas', `left:${90 + 420}px;top:${T + 440}px`);
  const t2 = tagPC(box, '✂️', 'sin cabeza', `left:${90 + 90}px;top:${T + 440}px`, 'off');
  return (lt, D, t) => {
    enter(svg, lt);
    const kf = eOut(p(lt, 0, .8)); q('.f').setAttribute('transform', `translate(${lerp(760, 470, kf)},${250 + Math.sin(t * 2.2) * 6}) rotate(${Math.sin(t * 2.2) * 1.5})`);
    F.q('.tail').setAttribute('transform', `skewY(${Math.sin(t * 6) * 6})`);
    const kb = p(lt, D * .3, .6); F.q('.bones').setAttribute('opacity', kb * (.75 + .25 * Math.sin(t * 5)));
    F.q('.body').setAttribute('opacity', 1 - .6 * kb);
    pop(t1, lt, D * .32, { scale: .6, dy: 20 });
    const kc = p(lt, D * .62, .4); q('.cut').setAttribute('opacity', kc);
    F.q('.head').setAttribute('opacity', 1 - .55 * p(lt, D * .7, .5));
    pop(t2, lt, D * .66, { scale: .6, dy: 20 });
    showOk(svg, lt, D * .82);
  };
};

// paso 1: olla con agua, entran puerro, zanahoria y el pescado; hierve suave
ILL.olla = (box, o) => {
  const id = ++uid, T = o.top || 800;
  const svg = svgBox(box, T, 560, `<defs><clipPath id="ol${id}"><rect x="210" y="240" width="480" height="250" rx="20"/></clipPath></defs>
  <g class="st" fill="none" stroke="#e7f2fa" stroke-linecap="round"></g>
  <g class="drop"></g>
  <rect x="190" y="200" width="520" height="300" rx="34" fill="#7d8b96" stroke="#3d4852" stroke-width="6"/>
  <g clip-path="url(#ol${id})"><rect x="200" y="260" width="500" height="240" fill="#2c5e7a"/><g class="inpot"></g><g class="bub"></g></g>
  <rect x="170" y="186" width="560" height="30" rx="15" fill="#9aa7b1" stroke="#3d4852" stroke-width="5"/>
  <rect x="120" y="230" width="70" height="26" rx="13" fill="#3d4852"/><rect x="710" y="230" width="70" height="26" rx="13" fill="#3d4852"/>
  <rect x="160" y="508" width="580" height="18" rx="9" fill="#1d2329"/><g class="fl"></g>`);
  const q = s => svg.querySelector(s);
  // objetos que caen y quedan dentro: puerro, zanahoria, pez
  const mkDrop = (fn) => { const g = mk('g', {}, q('.drop')); fn(g); return g };
  const puerro = mkDrop(g => { mk('rect', { x: -110, y: -16, width: 150, height: 32, rx: 16, fill: '#f2f2e6', stroke: '#b8b8a0', 'stroke-width': 3 }, g); mk('rect', { x: 36, y: -16, width: 90, height: 32, rx: 12, fill: '#5f9e48', stroke: '#3c6e2c', 'stroke-width': 3 }, g) });
  const zana = mkDrop(g => { mk('path', { d: 'M-80,-14 L70,-4 Q80,0 70,4 L-80,14Z', fill: '#f08a2a', stroke: '#b8611a', 'stroke-width': 3 }, g); mk('path', { d: 'M-80,0 l-30,-18 M-80,0 l-34,4 M-80,0 l-26,20', stroke: '#4f8f38', 'stroke-width': 6, 'stroke-linecap': 'round' }, g) });
  const pez = mkDrop(g => { const F = cabracho(g, { s: .55 }); F.q('.head').setAttribute('opacity', .2) });
  const items = [[puerro, 320, 330, .05, -8], [zana, 560, 350, .16, 10], [pez, 450, 300, .3, 0]];
  const bub = [...Array(12)].map(() => ({ x: 220 + rnd() * 460, ph: rnd(), c: mk('circle', { r: 4 + rnd() * 6, fill: 'none', stroke: '#cfe6f4', 'stroke-width': 3 }, q('.bub')) }));
  const st = [...Array(3)].map(() => mk('path', {}, q('.st')));
  const fls = [...Array(6)].map(() => mk('path', { fill: '#4aa3ff', opacity: .9 }, q('.fl')));
  return (lt, D, t) => {
    enter(svg, lt);
    items.forEach(([g, x, y, at, r]) => { const k = eOut(p(lt, D * at, .5)); const yy = lerp(60, y, k); g.setAttribute('transform', `translate(${x},${yy + (k >= 1 ? Math.sin(t * 2 + x) * 4 : 0)}) rotate(${r})`); g.setAttribute('opacity', clamp(k * 3));
      // al entrar en el agua pasa detrás del borde de la olla: se mueve al grupo recortado
      if (k >= 1 && g.parentNode !== q('.inpot')) q('.inpot').appendChild(g); if (k < 1 && g.parentNode !== q('.drop')) q('.drop').appendChild(g) });
    const kb = p(lt, D * .4, .6);
    bub.forEach(b => { const ph = (t * .5 + b.ph) % 1; b.c.setAttribute('cx', b.x + Math.sin(t * 3 + b.ph * 9) * 5); b.c.setAttribute('cy', 490 - ph * 220); b.c.setAttribute('opacity', kb * (1 - ph) * .8) });
    st.forEach((pp, i) => { pp.setAttribute('d', steamD(330 + i * 120, 180, i, t, 130)); pp.setAttribute('opacity', kb * (.18 + .07 * Math.sin(t * 1.3 + i))); pp.setAttribute('stroke-width', 12 + i * 3) });
    fls.forEach((f, i) => { const xx = 220 + i * 92, hh = 22 + 7 * Math.sin(t * 9 + i * 1.7); f.setAttribute('d', `M${xx - 12},508 Q${xx - 10},${508 - hh * .6} ${xx},${508 - hh} Q${xx + 10},${508 - hh * .6} ${xx + 12},508Z`) });
  };
};

// paso 2: el pescado cocido se desmiga en un cuenco; las espinas van aparte (✗)
ILL.desmiga = (box, o) => {
  const T = o.top || 800;
  const svg = svgBox(box, T, 560, `<g class="tabla"><rect x="40" y="150" width="440" height="250" rx="26" fill="#c99a62" stroke="#8a6237" stroke-width="6"/>
  <path d="M70,200 L450,200 M70,350 L450,350" stroke="#b3864f" stroke-width="4" opacity=".5"/></g>
  <g class="lomo"></g><g class="bowlg"></g><g class="flk"></g>
  <g class="espg" transform="translate(720,140)"><ellipse rx="130" ry="44" fill="#d7dee4"/><ellipse rx="112" ry="32" fill="#f4f7f9"/><g class="esp" stroke="#8c99a4" stroke-width="5" stroke-linecap="round" fill="none"></g>
  <g class="x" opacity="0" transform="translate(130,-60)"><circle r="40" fill="${CORAL2}" stroke="${CREMA}" stroke-width="6"/><path d="M-14,-14 L14,14 M14,-14 L-14,14" stroke="#fff" stroke-width="10" stroke-linecap="round"/></g></g>`);
  const q = s => svg.querySelector(s);
  // trozo cocido: blanco rosado
  const lomo = mk('g', { transform: 'translate(260,270)' }, q('.lomo'));
  mk('path', { d: 'M-160,-10 Q-150,-70 -40,-74 Q100,-78 160,-30 Q170,40 80,60 Q-60,74 -150,40Z', fill: '#f8e3d6', stroke: '#d7a88f', 'stroke-width': 5 }, lomo);
  for (let k = 0; k < 6; k++) mk('path', { d: `M${-110 + k * 44},-50 q14,50 0,90`, fill: 'none', stroke: '#e6c2ae', 'stroke-width': 4 }, lomo);
  const B = cuenco(q('.bowlg'), 700, 360, 320, 130, '#f8e3d6');
  const flakes = [...Array(14)].map((_, i) => ({ i, c: mk('ellipse', { rx: 20 + rnd() * 10, ry: 10 + rnd() * 5, fill: i % 3 ? '#f8e3d6' : '#f1cdb8', stroke: '#d7a88f', 'stroke-width': 2 }, q('.flk')), x0: 160 + rnd() * 200, y0: 230 + rnd() * 60, x1: 620 + rnd() * 160, y1: 345 + rnd() * 10 }));
  const esp = [...Array(5)].map((_, i) => { const g = mk('g', {}, q('.esp')); mk('path', { d: 'M-50,0 L50,0 M-30,0 l10,-14 M-10,0 l10,-14 M10,0 l10,-14 M30,0 l10,-14', }, g); return g });
  const tg = tagPC(box, '🖐️', 'a mano', `left:${90 + 150}px;top:${T + 430}px`, 'cream');
  return (lt, D, t) => {
    enter(svg, lt);
    const n = flakes.length;
    flakes.forEach(f => { const k = eInOut(p(lt, D * .08 + f.i * D * .035, .7)); const x = lerp(f.x0, f.x1, k), y = lerp(f.y0, f.y1, k) - Math.sin(k * Math.PI) * 120;
      f.c.setAttribute('cx', x); f.c.setAttribute('cy', y); f.c.setAttribute('opacity', k >= 1 ? 0 : 1) });
    const done = clamp((lt - D * .08) / (n * D * .035 + .7));
    B.set(done * .8);
    lomo.setAttribute('transform', `translate(260,270) scale(${lerp(1, .15, done)})`); lomo.setAttribute('opacity', 1 - done * .9);
    esp.forEach((e, i) => { const k = eOut(p(lt, D * .2 + i * D * .1, .5)); e.setAttribute('transform', `translate(${lerp(-360, -40 + (i % 3) * 40, k)},${lerp(130, -10 + (i % 2) * 16, k) - Math.sin(k * Math.PI) * 80}) rotate(${i * 25})`); e.setAttribute('opacity', clamp(k * 3)) });
    const kx = eBack(p(lt, D * .7, .35)); q('.x').setAttribute('opacity', clamp(kx * 2)); q('.x').setAttribute('transform', `translate(130,-60) scale(${kx})`);
    pop(tg, lt, D * .12, { scale: .6, dy: 20 });
  };
};

// paso 3: horno a 225 °C con la bandeja de agua dentro (el baño maría)
ILL.horno = (box, o) => {
  const id = ++uid, T = o.top || 760;
  const svg = svgBox(box, T, 560, `<defs><radialGradient id="hg${id}" cx=".5" cy=".55" r=".7"><stop offset="0" stop-color="#ffb347"/><stop offset="1" stop-color="#7a2a08"/></radialGradient></defs>
  <rect x="20" y="30" width="620" height="500" rx="36" fill="#2b2b30" stroke="#111" stroke-width="6"/>
  <rect x="20" y="30" width="620" height="80" rx="36" fill="#3a3a40"/>
  <rect x="70" y="140" width="520" height="350" rx="26" fill="#140a06" stroke="#5a5a62" stroke-width="8"/>
  <rect class="glow" x="78" y="148" width="504" height="334" rx="20" fill="url(#hg${id})" opacity="0"/>
  <path class="res" d="M100,172 L560,172 M100,466 L560,466" stroke="#ff5a1f" stroke-width="10" stroke-linecap="round" opacity="0"/>
  <g class="tray"><rect x="120" y="350" width="420" height="70" rx="10" fill="#8d969e" stroke="#3d4852" stroke-width="5"/>
  <rect class="w" x="130" y="420" width="400" height="0" fill="${AGUA}" opacity=".85"/><path class="wv" d="" fill="none" stroke="#e9f6ff" stroke-width="5" stroke-linecap="round"/></g>
  <rect x="100" y="58" width="140" height="22" rx="11" fill="#8d939a"/>
  <g class="ov"></g>`);
  const q = s => svg.querySelector(s);
  const d1 = dialPC(q('.ov'), 770, 260, '225', '°C');
  return (lt, D, t) => {
    enter(svg, lt);
    const kh = p(lt, D * .05, D * .35); q('.glow').setAttribute('opacity', kh * (.4 + .1 * Math.sin(t * 3))); q('.res').setAttribute('opacity', kh * (.45 + .25 * Math.sin(t * 5)));
    d1(kh, eBack(p(lt, D * .05, .4)));
    const kt = eOut(p(lt, D * .35, .5)); q('.tray').setAttribute('transform', `translate(${lerp(-560, 0, kt)},0)`);
    const kw = eInOut(p(lt, D * .5, D * .3)), lvl = 54 * kw; q('.w').setAttribute('y', 412 - lvl); q('.w').setAttribute('height', lvl);
    let d = ''; if (kw > .05) { d = `M135,${412 - lvl}`; for (let x = 135; x <= 525; x += 15) d += ` L${x},${(412 - lvl + Math.sin(x / 22 + t * 4) * 3).toFixed(1)}` } q('.wv').setAttribute('d', d);
  };
};

// paso 4: los 8 huevos caen al bol y la varilla los bate a punto de tortilla
ILL.huevos = (box, o) => {
  const T = o.top || 780;
  const svg = svgBox(box, T, 560, `<g class="eggs"></g><g class="bowl"></g><g class="wh"></g><g class="ov"></g>`);
  const q = s => svg.querySelector(s);
  const B = cuenco(q('.bowl'), 400, 300, 480, 200, '#ffd24a');
  const eggs = [...Array(8)].map((_, i) => { const g = mk('g', {}, q('.eggs')); mk('ellipse', { rx: 34, ry: 44, fill: '#fbf1e2', stroke: '#c9b392', 'stroke-width': 4 }, g); mk('ellipse', { cx: -10, cy: -14, rx: 8, ry: 12, fill: '#fff', opacity: .7 }, g); return { g, x: 120 + (i % 4) * 90 + (i > 3 ? 45 : 0), y: i > 3 ? 120 : 50 } });
  const wh = mk('g', {}, q('.wh'));
  mk('rect', { x: -12, y: -250, width: 24, height: 130, rx: 10, fill: '#5d646a' }, wh);
  for (let k = -2; k <= 2; k++) mk('path', { d: `M0,-125 Q${k * 22},-40 0,10`, fill: 'none', stroke: '#c8d0d6', 'stroke-width': 5 }, wh);
  const d1 = dialPC(q('.ov'), 790, 160, '8', 'huevos');
  return (lt, D, t) => {
    enter(svg, lt);
    eggs.forEach((e, i) => { const at = D * .04 + i * D * .045, k = p(lt, at, .45); const kin = eOut(clamp(k * 1.6));
      e.g.setAttribute('transform', `translate(${lerp(e.x, 400 + (i - 3.5) * 20, k)},${lerp(e.y, 290, k * k)}) rotate(${i * 12})`);
      e.g.setAttribute('opacity', (k >= 1 ? 0 : 1) * clamp(kin * 2)) });
    const n = clamp((lt - D * .04) / (8 * D * .045 + .45)); B.set(.15 + .45 * n, hexMix('#f6efe0', '#ffd24a', p(lt, D * .45, D * .3)));
    d1(n, eBack(p(lt, D * .04, .4)));
    const kw = p(lt, D * .45, .4), sp = t * 10;
    wh.setAttribute('opacity', kw); wh.setAttribute('transform', `translate(${400 + Math.sin(sp) * 90 * kw},${lerp(140, 290, kw) + Math.cos(sp) * 14}) rotate(${Math.sin(sp) * 20})`);
  };
};

// paso 5: nata, tomate y pescado al bol; la mezcla se vuelve color salmón
ILL.mezcla = (box, o) => {
  const T = o.top || 860;
  const svg = svgBox(box, T, 540, `<g class="pours"></g><g class="bowl"></g><g class="flk"></g><g class="jars"></g>`);
  const q = s => svg.querySelector(s);
  const B = cuenco(q('.bowl'), 450, 330, 460, 180, '#ffd24a');
  const jar = (x, col, lab, emo) => { const g = mk('g', { transform: `translate(${x},110)` }, q('.jars'));
    mk('path', { d: 'M-50,-70 L50,-70 L44,70 L-44,70Z', fill: 'rgba(255,255,255,.25)', stroke: '#e9f0f5', 'stroke-width': 5 }, g);
    const lq = mk('path', { d: 'M-46,-20 L46,-20 L42,66 L-42,66Z', fill: col }, g);
    const tx = mk('text', { y: 112, 'text-anchor': 'middle', style: `font:800 32px Inter;fill:${CREMA}` }, g); tx.textContent = lab;
    return { g, lq } };
  const J1 = jar(140, '#fffaf0', '250 ml'), J2 = jar(760, '#d8402a', '250 ml');
  const stream = (col) => mk('path', { fill: 'none', stroke: col, 'stroke-width': 16, 'stroke-linecap': 'round', opacity: 0 }, q('.pours'));
  const s1 = stream('#fffaf0'), s2 = stream('#d8402a');
  const flakes = [...Array(10)].map((_, i) => ({ c: mk('ellipse', { rx: 18, ry: 9, fill: '#f8e3d6', stroke: '#d7a88f', 'stroke-width': 2 }, q('.flk')), x: 360 + rnd() * 180, d: i * .06 }));
  return (lt, D, t) => {
    enter(svg, lt);
    const k1 = p(lt, D * .08, D * .25), k2 = p(lt, D * .3, D * .25);
    const tilt = (J, k, sg) => J.g.setAttribute('transform', `translate(${sg < 0 ? 140 : 760},110) rotate(${sg * -50 * Math.sin(Math.min(1, k) * Math.PI)})`);
    tilt(J1, k1, -1); tilt(J2, k2, 1);
    J1.lq.setAttribute('opacity', 1 - k1 * .85); J2.lq.setAttribute('opacity', 1 - k2 * .85);
    s1.setAttribute('d', 'M215,90 Q300,120 380,310'); s1.setAttribute('opacity', Math.sin(Math.min(1, k1) * Math.PI) > .4 ? .95 : 0);
    s2.setAttribute('d', 'M685,90 Q600,120 520,310'); s2.setAttribute('opacity', Math.sin(Math.min(1, k2) * Math.PI) > .4 ? .95 : 0);
    flakes.forEach(f => { const k = p(lt, D * (.55 + f.d * .4), .5); f.c.setAttribute('cx', f.x); f.c.setAttribute('cy', lerp(130, 320, k * k)); f.c.setAttribute('opacity', k > 0 && k < 1 ? 1 : 0) });
    let c = '#ffd24a'; c = hexMix(c, '#fbe6b0', k1); c = hexMix(c, '#f08f6c', k2); c = hexMix(c, PASTEL[0], p(lt, D * .7, D * .2));
    B.set(.45 + .2 * k1 + .2 * k2, c);
  };
};

// paso 6: molde untado (mantequilla), pan rallado que cae, la mezcla entra y se alisa
ILL.molde = (box, o) => {
  const T = o.top || 800;
  const svg = svgBox(box, T, 560, `<g class="m"></g><g class="pr"></g><g class="pour"></g><g class="esp"></g>`);
  const q = s => svg.querySelector(s);
  const M = moldeCake(q('.m'), 200, 290, 440, 150, 100);
  const shine = mk('path', { d: 'M40,20 L400,20', stroke: '#ffe9a8', 'stroke-width': 10, 'stroke-linecap': 'round', opacity: 0 }, M.g);
  const crumbs = [...Array(40)].map(() => ({ c: mk('circle', { r: 3 + rnd() * 3, fill: '#d9a35a' }, q('.pr')), x: 220 + rnd() * 480, ph: rnd() }));
  const stuck = [...Array(30)].map(() => mk('circle', { cx: 30 + rnd() * 470, cy: -40 + rnd() * 40, r: 2.5, fill: '#c98c42', opacity: 0 }, M.crumbs));
  const st = mk('path', { fill: 'none', stroke: PASTEL[0], 'stroke-width': 34, 'stroke-linecap': 'round', opacity: 0 }, q('.pour'));
  const sp = mk('g', {}, q('.esp')); mk('rect', { x: -110, y: -12, width: 160, height: 24, rx: 12, fill: '#e9edf0', stroke: '#8d969e', 'stroke-width': 4 }, sp); mk('rect', { x: 50, y: -9, width: 110, height: 18, rx: 9, fill: '#3d4852' }, sp);
  return (lt, D, t) => {
    enter(svg, lt);
    shine.setAttribute('opacity', .7 * Math.sin(Math.PI * p(lt, D * .05, D * .2)));
    const kc = p(lt, D * .25, D * .25);
    crumbs.forEach(c => { const ph = (kc * 2 + c.ph) % 1; c.c.setAttribute('cx', c.x); c.c.setAttribute('cy', 60 + ph * 200); c.c.setAttribute('opacity', kc > 0 && kc < 1 ? .9 : 0) });
    stuck.forEach((s, i) => s.setAttribute('opacity', p(lt, D * .3 + i * .03, .3) * (1 - p(lt, D * .62, .4))));
    const kp = p(lt, D * .55, D * .25);
    st.setAttribute('d', `M420,40 L${420 + Math.sin(t * 3) * 6},${lerp(60, 260, Math.min(1, kp * 3))}`); st.setAttribute('opacity', kp > 0 && kp < 1 ? .95 : 0);
    M.setFill(eOut(kp) * .9);
    const ks = p(lt, D * .82, D * .15); sp.setAttribute('opacity', Math.sin(Math.PI * ks)); sp.setAttribute('transform', `translate(${lerp(260, 640, ks)},${255 - 26})`);
  };
};

// paso 7: el molde, dentro del agua; el agua no pasa de 100 °C; 1 hora; brocheta limpia
ILL.bano = (box, o) => {
  const T = o.top || 840;
  const svg = svgBox(box, T, 520, `<rect x="30" y="250" width="560" height="170" rx="14" fill="#8d969e" stroke="#3d4852" stroke-width="5"/>
  <g class="m"></g>
  <rect class="w" x="42" y="330" width="536" height="82" fill="${AGUA}" opacity=".7"/><path class="wv" d="" fill="none" stroke="#e9f6ff" stroke-width="5"/>
  <g class="bub"></g>
  <g class="br"><rect x="-6" y="-150" width="12" height="160" rx="6" fill="#e2c39a" stroke="#a7834f" stroke-width="3"/><circle cy="-156" r="14" fill="#a7834f"/></g>
  <g class="ov"></g><g transform="translate(470,170)">${okSVG}</g>`);
  const q = s => svg.querySelector(s);
  const M = moldeCake(q('.m'), 120, 260, 340, 130, 80); M.setFill(.9);
  const d1 = dialPC(q('.ov'), 780, 120, '1', 'hora'), d2 = dialPC(q('.ov'), 780, 360, '100', '°C máx.');
  const bub = [...Array(8)].map(() => ({ x: 60 + rnd() * 500, ph: rnd(), c: mk('circle', { r: 4 + rnd() * 4, fill: 'none', stroke: '#e9f6ff', 'stroke-width': 3 }, q('.bub')) }));
  return (lt, D, t) => {
    enter(svg, lt);
    let d = 'M48,330'; for (let x = 48; x <= 572; x += 16) d += ` L${x},${(330 + Math.sin(x / 24 + t * 3) * 3).toFixed(1)}`; q('.wv').setAttribute('d', d);
    bub.forEach(b => { const ph = (t * .35 + b.ph) % 1; b.c.setAttribute('cx', b.x); b.c.setAttribute('cy', 410 - ph * 70); b.c.setAttribute('opacity', (1 - ph) * .6) });
    d1(p(lt, D * .05, D * .4), eBack(p(lt, D * .05, .4)));
    d2(1, eBack(p(lt, D * .3, .4)));
    // brocheta: entra y sale limpia
    const kb = p(lt, D * .62, D * .25), dip = Math.sin(Math.PI * kb);
    const g = q('.br'); g.setAttribute('opacity', kb > 0 && kb < 1 ? 1 : (kb >= 1 ? 1 : 0)); g.setAttribute('transform', `translate(330,${lerp(150, 290, dip)})`);
    showOk(svg, lt, D * .85);
  };
};

// paso 8: frío (nevera 2 h), desmoldado, en rebanadas, con mayonesa o salsa rosa
ILL.servir = (box, o) => {
  const T = o.top || 880;
  const svg = svgBox(box, T, 520, `<g class="fr"><rect x="30" y="20" width="230" height="330" rx="26" fill="#dfe8ee" stroke="#8d9aa5" stroke-width="6"/>
  <path d="M30,150 L260,150" stroke="#8d9aa5" stroke-width="6"/><rect x="226" y="60" width="14" height="60" rx="7" fill="#8d9aa5"/><rect x="226" y="180" width="14" height="80" rx="7" fill="#8d9aa5"/>
  <text x="145" y="112" text-anchor="middle" style="font:800 64px Inter;fill:#5b8fb3">❄</text></g>
  <g class="plate"><ellipse cx="590" cy="380" rx="300" ry="96" fill="#203a50"/><ellipse cx="590" cy="376" rx="282" ry="84" fill="#f4f1ec"/></g>
  <g class="pas"></g><g class="sls"></g><g class="kn"></g><g class="sauce"></g><g class="ov"></g>`);
  const q = s => svg.querySelector(s);
  const d1 = dialPC(q('.ov'), 145, 300, '2', 'h mín.');
  const P = bloque(q('.pas'), 0, 0, 230, 120, 80);
  const slices = [0, 1, 2].map(i => { const g = bloque(q('.sls'), 0, 0, 50, 120, 36); return g });
  const kn = mk('g', {}, q('.kn')); mk('path', { d: 'M0,0 L0,-150 Q18,-150 22,-120 L22,0Z', fill: '#dfe5ea', stroke: '#7d8a95', 'stroke-width': 3 }, kn); mk('rect', { x: -4, y: 0, width: 30, height: 90, rx: 8, fill: '#3d2a1e' }, kn);
  const sal = (x, c, lab) => { const g = mk('g', {}, q('.sauce')); mk('ellipse', { cx: x, cy: 466, rx: 74, ry: 30, fill: '#d7dee4' }, g); mk('ellipse', { cx: x, cy: 460, rx: 62, ry: 22, fill: c }, g); return g };
  const m1 = sal(420, '#fff1c9'), m2 = sal(760, '#f6a58f');
  const t1 = tagPC(box, '', 'mayonesa', `left:${90 + 330}px;top:${T + 400}px`, 'cream'), t2 = tagPC(box, '', 'salsa rosa', `left:${90 + 660}px;top:${T + 400}px`);
  return (lt, D, t) => {
    enter(svg, lt);
    d1(p(lt, D * .02, D * .25), eBack(p(lt, D * .02, .4)));
    const kd = eOut(p(lt, D * .25, .6)); P.setAttribute('transform', `translate(${lerp(200, 440, kd)},${lerp(120, 290, kd)}) scale(${lerp(.6, 1, kd)})`); P.setAttribute('opacity', clamp(kd * 3));
    const kk = p(lt, D * .4, D * .25);
    kn.setAttribute('opacity', Math.sin(Math.PI * kk)); kn.setAttribute('transform', `translate(${lerp(640, 520, kk)},${300 - 40 * Math.abs(Math.sin(kk * Math.PI * 3))})`);
    slices.forEach((s, i) => { const k = eOut(p(lt, D * .42 + i * D * .08, .4)); s.setAttribute('opacity', clamp(k * 3)); s.setAttribute('transform', `translate(${lerp(640, 700 + i * 50, k)},${290 + i * 6}) rotate(${lerp(0, 8 + i * 4, k)})`) });
    [m1, m2].forEach((m, i) => { const k = eBack(p(lt, D * .68 + i * .25, .4)); m.setAttribute('opacity', clamp(k * 2)); m.setAttribute('transform', `translate(0,${(1 - k) * 40})`) });
    pop(t1, lt, D * .7, { scale: .6, dy: 20 }); pop(t2, lt, D * .7 + .25, { scale: .6, dy: 20 });
  };
};
