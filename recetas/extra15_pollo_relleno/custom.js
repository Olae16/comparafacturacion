// Extra 15 · Pollo relleno de Navidad — ilustraciones y fondo propios.
// Mismo formato que los días 7–10 y el pulpo: escenas estándar del motor (hook, ingredients, step, timeline, outro).
// Regla de esta pieza: ninguna animación (vapor, cuerda, cuchillo, salsa, cifras) pasa por encima de un texto:
// todo nace y muere dentro de la caja de la ilustración, por debajo de títulos y chips.
// Se ejecuta dentro de engine.html con acceso a sus helpers (mk, div, pop, p, lerp, eBack, eOut, eInOut, rnd, hexMix, steamD…)

const VINO = '#3a1116', ORO = '#F4B84A', CREMA = '#FFF3E0', TINTA = '#2a0c10';
const RAW = ['#f6dcc6', '#d9a98c'], ROAST = ['#eaa648', '#93460f'];   // piel cruda / asada (centro, borde)
const PIEL = '#b8691f', CARNE = '#f5e3c8', RELL = '#a8735a', CIRU = '#3d1626', NUEZ = '#efd9a5';

// ---- fondo: luces cálidas desenfocadas, como velas en la mesa ----
const DECO = document.getElementById('deco');
const luces = [...Array(10)].map((_, i) => { const s = 180 + rnd() * 240, c = ['#F4B84A', '#e0643a', '#ffd9a0'][i % 3];
  return { d: div('lucePR', null, `width:${s}px;height:${s}px;background:${c}`, DECO), x: rnd() * 1080, y: rnd() * 1920, s, ph: rnd() * 6.28 } });
window.ON_RENDER = t => { for (const l of luces) {
  l.d.style.transform = `translate(${l.x - l.s / 2 + Math.sin(t * .22 + l.ph) * 36}px,${l.y - l.s / 2 + Math.cos(t * .18 + l.ph) * 28}px)`;
  l.d.style.opacity = .09 + .04 * Math.sin(t * .9 + l.ph) } };

const tagPR = (box, emo, txt, style) => div('tagpr', `<span class="emo">${emo}</span>${txt}`, style, box);
const okSVG = `<g class="ok" opacity="0"><circle r="56" fill="#2f9a55" stroke="${CREMA}" stroke-width="8"/><path d="M-24,2 L-6,22 L28,-20" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/></g>`;

// ---- RODAJA vista desde arriba: piel dorada, carne blanca y relleno con ciruelas y frutos secos ----
function rodaja(parent, r, seedA = 0) {
  const g = mk('g', {}, parent);
  mk('circle', { r: r + 3, fill: 'rgba(0,0,0,.25)', cx: 4, cy: 6 }, g);
  mk('circle', { r, fill: PIEL, stroke: '#7d3f0e', 'stroke-width': 3 }, g);
  mk('circle', { r: r * .87, fill: CARNE }, g);
  mk('circle', { r: r * .6, fill: RELL }, g);
  for (let k = 0; k < 9; k++) { const a = k * 2.4 + seedA, d = r * (.12 + (k % 3) * .14); mk('circle', { cx: Math.cos(a) * d, cy: Math.sin(a) * d, r: r * .04, fill: '#7d4c3a', opacity: .7 }, g) }
  [[.3, .2], [-.28, .12], [.02, -.32]].forEach(([x, y], k) => mk('ellipse', { cx: x * r, cy: y * r, rx: r * .15, ry: r * .1, fill: CIRU, transform: `rotate(${k * 50 + seedA * 30} ${x * r} ${y * r})` }, g));
  [[-.1, .34], [.34, -.12], [-.34, -.2], [.12, .05]].forEach(([x, y], k) => mk('ellipse', { cx: x * r, cy: y * r, rx: r * .08, ry: r * .055, fill: NUEZ, stroke: '#c7a868', 'stroke-width': 1.5, transform: `rotate(${k * 70} ${x * r} ${y * r})` }, g));
  return g;
}

// ---- ROLLO: el pollo deshuesado, relleno y bridado, de perfil. set(asado 0..1, cuerda 0..1) ----
function rollo(parent, o = {}) {
  const id = ++uid, w = o.w || 460, h = o.h || 220, n = o.loops ?? 5;
  const g = mk('g', {}, parent);
  const defs = mk('defs', {}, g);
  defs.innerHTML = `<radialGradient id="rg${id}" cx=".45" cy=".32" r=".75"><stop class="a" offset="0"/><stop class="b" offset="1"/></radialGradient>`;
  mk('ellipse', { cx: 0, cy: h * .5 + 8, rx: w * .5, ry: 16, fill: 'rgba(0,0,0,.28)' }, g);
  // un extremo algo más gordo (el de las patas) y el otro más fino (el cuello): se lee como pollo, no como salchicha
  const d = `M${-w / 2 + h * .42},${-h * .5} C${-w * .1},${-h * .56} ${w * .2},${-h * .5} ${w / 2 - h * .36},${-h * .4}
    C${w / 2 + h * .02},${-h * .34} ${w / 2 + h * .02},${h * .36} ${w / 2 - h * .36},${h * .42}
    C${w * .2},${h * .52} ${-w * .1},${h * .54} ${-w / 2 + h * .42},${h * .5}
    C${-w / 2 - h * .14},${h * .46} ${-w / 2 - h * .14},${-h * .46} ${-w / 2 + h * .42},${-h * .5}Z`;
  const body = mk('path', { d, fill: `url(#rg${id})`, 'stroke-width': 5 }, g);
  const spots = mk('g', {}, g);
  for (let k = 0; k < 26; k++) mk('ellipse', { cx: (rnd() - .5) * w * .8, cy: (rnd() - .5) * h * .7, rx: 6 + rnd() * 10, ry: 4 + rnd() * 6, fill: '#7a3a0c' }, spots);
  mk('ellipse', { cx: -w * .12, cy: -h * .27, rx: w * .26, ry: h * .08, fill: '#fff', opacity: .22 }, g);
  const str = mk('g', { fill: 'none', stroke: '#fbf2e2', 'stroke-width': 7, 'stroke-linecap': 'round' }, g);
  const loops = [...Array(n)].map((_, i) => { const x = lerp(-w * .36, w * .34, n > 1 ? i / (n - 1) : .5), hh = h * (.5 - .06 * Math.abs(i - (n - 1) / 2) / Math.max(1, (n - 1) / 2));
    const L = mk('path', { d: `M${x - 6},${-hh + 2} Q${x + 10},0 ${x - 6},${hh - 2}` }, str); mk('circle', { cx: x - 6, cy: -hh + 2, r: 6, fill: '#fbf2e2', stroke: 'none' }, L.parentNode); return L });
  const knots = [...str.querySelectorAll('circle')];
  const len = h * 1.1; loops.forEach(L => { L.setAttribute('stroke-dasharray', len); L.setAttribute('stroke-dashoffset', len) });
  return { g, w, h, set(k, sp = 1) {
    const a = hexMix(RAW[0], ROAST[0], k), b = hexMix(RAW[1], ROAST[1], k);
    defs.querySelector('.a').setAttribute('stop-color', a); defs.querySelector('.b').setAttribute('stop-color', b);
    body.setAttribute('stroke', hexMix('#c98f74', '#6e3308', k)); spots.setAttribute('opacity', k * .35);
    loops.forEach((L, i) => { const kk = clamp(sp * n - i); L.setAttribute('stroke-dashoffset', len * (1 - kk)); knots[i].setAttribute('opacity', kk >= 1 ? 1 : 0) });
  } };
}

// ---- POLLO ENTERO crudo, visto desde arriba (pechuga arriba, muslos abajo) ----
function polloEntero(parent, x, y, s) {
  const g = mk('g', { transform: `translate(${x},${y}) scale(${s})` }, parent);
  [-1, 1].forEach(sg => {
    mk('path', { d: `M${sg * 70},-40 Q${sg * 150},-60 ${sg * 140},10 Q${sg * 120},20 ${sg * 92},6Z`, fill: RAW[0], stroke: '#c98f74', 'stroke-width': 4 }, g);   // alas
    mk('path', { d: `M${sg * 40},50 Q${sg * 110},70 ${sg * 100},140 Q${sg * 80},168 ${sg * 56},150 Q${sg * 30},110 ${sg * 30},70Z`, fill: RAW[0], stroke: '#c98f74', 'stroke-width': 4 }, g); // muslos
    mk('circle', { cx: sg * 62, cy: 160, r: 13, fill: '#fbf6ee', stroke: '#c9b8a2', 'stroke-width': 3 }, g);
  });
  mk('ellipse', { cx: 0, cy: 0, rx: 105, ry: 120, fill: RAW[0], stroke: '#c98f74', 'stroke-width': 5 }, g);
  mk('path', { d: 'M0,-110 Q8,0 0,110', fill: 'none', stroke: '#e3b9a0', 'stroke-width': 4 }, g);
  mk('ellipse', { cx: -38, cy: -50, rx: 26, ry: 44, fill: '#fff', opacity: .3 }, g);
  return g;
}

// ---- POLLO ABIERTO (deshuesado, piel abajo): una sola pieza con las cuatro «puntas» de muslos y alas ----
function polloAbierto(parent, x, y, s, piel = false) {
  const g = mk('g', { transform: `translate(${x},${y}) scale(${s})` }, parent);
  const d = 'M-190,-90 Q-230,-150 -170,-150 Q-120,-150 -110,-118 Q0,-140 110,-118 Q120,-150 170,-150 Q230,-150 190,-90 Q215,0 190,90 Q236,150 170,158 Q120,160 110,122 Q0,142 -110,122 Q-120,160 -170,158 Q-236,150 -190,90 Q-215,0 -190,-90Z';
  mk('path', { d, fill: piel ? RAW[0] : '#f0bfa8', stroke: '#c98f74', 'stroke-width': 6, 'stroke-linejoin': 'round' }, g);
  if (!piel) for (let k = 0; k < 7; k++) mk('path', { d: `M${-150 + k * 50},-80 q20,80 0,160`, fill: 'none', stroke: '#e5a68f', 'stroke-width': 5, opacity: .6 }, g);
  return g;
}

// ---- CARCASA (los huesos que se queda el carnicero) ----
function carcasa(parent) {
  const g = mk('g', { fill: 'none', stroke: '#b9ab95', 'stroke-linecap': 'round' }, parent);
  mk('path', { d: 'M-120,0 L120,0', 'stroke-width': 16 }, g);
  mk('path', { d: 'M-120,0 L120,0', 'stroke-width': 9, stroke: '#f3ece0' }, g);
  for (let k = 0; k < 6; k++) { const x = -90 + k * 36; mk('path', { d: `M${x},0 Q${x - 18},-60 ${x + 6},-92 M${x},0 Q${x - 18},60 ${x + 6},92`, 'stroke-width': 12 }, g); mk('path', { d: `M${x},0 Q${x - 18},-60 ${x + 6},-92 M${x},0 Q${x - 18},60 ${x + 6},92`, 'stroke-width': 6, stroke: '#f3ece0' }, g) }
  return g;
}

// gancho: la bandeja terminada, completa desde el fotograma 0: el pollo bridado y dorado, rodajas en abanico y salsa
ILL.mesa = (box, o) => {
  const id = ++uid, T = o.top || 700;
  box.innerHTML = `<svg viewBox="0 0 900 700" style="position:absolute;left:90px;top:${T}px;width:900px;height:700px;overflow:visible;transform-origin:50% 60%">
  <defs><radialGradient id="pl${id}" cx=".5" cy=".4" r=".6"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e6ddd0"/></radialGradient>
  <radialGradient id="sa${id}" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#9a4f22"/><stop offset="1" stop-color="#5a2410"/></radialGradient></defs>
  <g class="st" fill="none" stroke="#ffe9cf" stroke-linecap="round"></g>
  <ellipse cx="450" cy="500" rx="440" ry="186" fill="rgba(0,0,0,.35)"/>
  <ellipse cx="450" cy="470" rx="430" ry="180" fill="${ORO}"/><ellipse cx="450" cy="466" rx="410" ry="166" fill="url(#pl${id})"/>
  <ellipse cx="450" cy="466" rx="360" ry="136" fill="none" stroke="#e7c98a" stroke-width="4"/>
  <g class="sa"></g><g class="ro"></g><g class="sl"></g><g class="hb"></g></svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s);
  // salsa: charco brillante bajo las rodajas
  mk('path', { d: 'M470,520 Q520,440 640,450 Q790,450 800,520 Q790,590 640,600 Q520,600 470,520Z', fill: `url(#sa${id})` }, q('.sa'));
  const glints = [[560, 500], [700, 470], [740, 560], [610, 575]].map(([x, y]) => mk('ellipse', { cx: x, cy: y, rx: 18, ry: 6, fill: '#fff', opacity: .5 }, q('.sa')));
  const R = rollo(q('.ro'), { w: 470, h: 230, loops: 5 }); R.g.setAttribute('transform', 'translate(330,370) rotate(-4)'); R.set(1, 1);
  [[520, 520, 0], [600, 528, 1], [680, 522, 2], [760, 515, 3]].forEach(([x, y, k]) => { const s = rodaja(q('.sl'), 76, k); s.setAttribute('transform', `translate(${x},${y}) scale(1,.8)`) });
  // ramitas de romero y unas ciruelas
  [[150, 520, -20], [200, 560, 10]].forEach(([x, y, r]) => { const g = mk('g', { transform: `translate(${x},${y}) rotate(${r})` }, q('.hb'));
    mk('path', { d: 'M-70,0 L70,0', stroke: '#3f6b2a', 'stroke-width': 5 }, g); for (let k = 0; k < 9; k++) mk('ellipse', { cx: -60 + k * 15, cy: k % 2 ? -9 : 9, rx: 12, ry: 4, fill: '#5c8f3a', transform: `rotate(${k % 2 ? -30 : 30} ${-60 + k * 15} ${k % 2 ? -9 : 9})` }, g) });
  [[260, 590], [300, 600]].forEach(([x, y]) => mk('ellipse', { cx: x, cy: y, rx: 20, ry: 15, fill: CIRU }, q('.hb')));
  const st = [...Array(3)].map(() => mk('path', {}, q('.st')));
  return (lt, D, t) => {
    svg.style.opacity = 1; svg.style.transform = `scale(${lerp(1, 1.06, p(lt, 0, 6))})`;
    st.forEach((pp, i) => { pp.setAttribute('d', steamD(250 + i * 90, 250, i, t, 150)); pp.setAttribute('opacity', .14 + .07 * Math.sin(t * 1.3 + i)); pp.setAttribute('stroke-width', 12 + i * 3) });
    glints.forEach((g, i) => g.setAttribute('opacity', .2 + .5 * Math.abs(Math.sin(t * 1.8 + i * 1.4))));
  };
};

// el truco del carnicero: pollo entero → abierto en una pieza, sin huesos y con la piel entera
ILL.deshuesa = (box, o) => {
  const T = o.top || 780;
  box.innerHTML = `<svg viewBox="0 0 900 560" style="position:absolute;left:90px;top:${T}px;width:900px;height:560px;overflow:visible">
  <g class="pe"></g>
  <path class="arr" d="M300,250 L360,250 M342,232 L362,250 L342,268" fill="none" stroke="${ORO}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
  <g class="ab"></g><g class="ca"></g></svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s);
  const ent = polloEntero(q('.pe'), 160, 220, .9);
  const ab = polloAbierto(q('.ab'), 630, 250, .95), ca = carcasa(q('.ca'));
  const tag = tagPR(box, '🐔', 'una pieza, piel entera', `left:0;right:0;margin:0 auto;width:max-content;top:${T + 500}px`);
  return (lt, D, t) => {
    svg.style.opacity = clamp(p(lt, 0, .2)); svg.style.transform = `translateY(${(1 - eBack(p(lt, 0, .5))) * 70}px)`;
    const k1 = eBack(p(lt, D * .22, .5)); q('.arr').setAttribute('opacity', clamp(p(lt, D * .18, .3)));
    ab.setAttribute('transform', `translate(630,250) scale(${.95 * lerp(.5, 1, k1)})`); ab.setAttribute('opacity', clamp(k1 * 2));
    // los huesos salen del pollo abierto hacia arriba y se apartan
    const k2 = eInOut(p(lt, D * .4, D * .25));
    ca.setAttribute('transform', `translate(${lerp(630, 790, k2)},${lerp(250, 40, k2)}) scale(${lerp(.95, .45, k2)}) rotate(${lerp(0, 20, k2)})`);
    ca.setAttribute('opacity', clamp(p(lt, D * .3, .3)) * (1 - .45 * k2));
    ent.setAttribute('opacity', 1 - .45 * p(lt, D * .25, .5));
    pop(tag, lt, D * .62, { scale: .6, dy: 20 });
  };
};

// bol del relleno: caen pan mojado, carne picada, huevo, ciruelas y frutos secos; luego se mezcla
ILL.bol = (box, o) => {
  const id = ++uid, T = o.top || 790, A = o.at || {};
  box.innerHTML = `<svg viewBox="0 0 900 560" style="position:absolute;left:90px;top:${T}px;width:900px;height:560px;overflow:visible">
  <defs><linearGradient id="bw${id}" x1="0" x2="1"><stop offset="0" stop-color="#c9b9a6"/><stop offset=".4" stop-color="#fffaf2"/><stop offset="1" stop-color="#c2b09a"/></linearGradient>
  <clipPath id="bc${id}"><ellipse cx="450" cy="250" rx="300" ry="70"/></clipPath></defs>
  <ellipse cx="450" cy="530" rx="300" ry="22" fill="rgba(0,0,0,.3)"/>
  <ellipse cx="450" cy="244" rx="330" ry="84" fill="#efe6d8"/><ellipse class="fo" cx="450" cy="250" rx="300" ry="70" fill="#8a5b46"/>
  <g clip-path="url(#bc${id})"><g class="in"></g><path class="sw" fill="none" stroke="rgba(255,230,200,.35)" stroke-width="10" stroke-linecap="round"/></g>
  <g class="fall"></g>
  <path d="M120,244 A330,84 0 0 0 780,244 Q760,470 560,510 L340,510 Q140,470 120,244Z" fill="url(#bw${id})"/>
  <path d="M120,244 A330,84 0 0 0 780,244" fill="none" stroke="#fff" stroke-width="8"/>
  <path d="M120,244 A330,84 0 0 1 780,244" fill="none" stroke="#d9cdbb" stroke-width="4"/></svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s);
  // cada ingrediente: piezas que caen y quedan en la superficie
  const groups = [
    { at: A.pan ?? .1, n: 8, mk: g => mk('rect', { x: -16, y: -16, width: 32, height: 32, rx: 6, fill: '#f0d9a6', stroke: '#c9a15a', 'stroke-width': 3 }, g) },
    { at: A.carne ?? .3, n: 7, mk: g => mk('path', { d: 'M-30,0 Q-30,-22 -8,-20 Q4,-34 20,-20 Q36,-14 30,4 Q34,22 10,22 Q-6,30 -20,20 Q-36,16 -30,0Z', fill: '#d98a86', stroke: '#a85a58', 'stroke-width': 3 }, g) },
    { at: A.huevo ?? .45, n: 1, mk: g => { mk('ellipse', { rx: 40, ry: 28, fill: '#fffaf0' }, g); mk('circle', { r: 17, fill: '#f6b62a' }, g) } },
    { at: A.ciru ?? .55, n: 6, mk: g => mk('ellipse', { rx: 17, ry: 12, fill: CIRU, stroke: '#1d0a12', 'stroke-width': 2 }, g) },
    { at: A.nuez ?? .64, n: 8, mk: g => mk('ellipse', { rx: 10, ry: 7, fill: NUEZ, stroke: '#c7a868', 'stroke-width': 2 }, g) } ];
  const pieces = []; groups.forEach((G, gi) => { for (let i = 0; i < G.n; i++) {
    const a = rnd() * 6.28, rr = Math.sqrt(rnd()) * .8, x = 450 + Math.cos(a) * rr * 260, y = 250 + Math.sin(a) * rr * 52;
    const f = mk('g', {}, q('.fall')); G.mk(f); const s = mk('g', {}, q('.in')); G.mk(s);
    pieces.push({ f, s, x, y, at: G.at + i * .012, rot: rnd() * 360 }) } });
  let milk = mk('rect', { x: 560, y: 0, width: 16, height: 0, rx: 8, fill: '#fffdf6', opacity: 0 }, q('.fall'));
  return (lt, D, t) => {
    svg.style.opacity = clamp(p(lt, 0, .2)); svg.style.transform = `translateY(${(1 - eBack(p(lt, 0, .5))) * 70}px)`;
    const f = lt / D, mix = eInOut(p(f, A.mix ?? .76, .16));
    pieces.forEach(P => { const k = clamp((f - P.at) / .07);
      P.f.setAttribute('transform', `translate(${P.x},${lerp(70, P.y, k * k)}) rotate(${P.rot * k})`); P.f.setAttribute('opacity', k > 0 && k < 1 ? 1 : 0);
      P.s.setAttribute('transform', `translate(${P.x + Math.sin(t * 3 + P.rot) * 4 * mix},${P.y}) rotate(${P.rot + mix * 180}) scale(${1 - .35 * mix})`); P.s.setAttribute('opacity', k >= 1 ? 1 - .5 * mix : 0) });
    const km = clamp((f - (A.leche ?? .18)) / .08) * (1 - clamp((f - (A.leche ?? .18) - .1) / .04));
    milk.setAttribute('opacity', km > 0 ? 1 : 0); milk.setAttribute('height', 180 * clamp(km * 2)); milk.setAttribute('y', 70);
    q('.fo').setAttribute('fill', hexMix('#8a5b46', '#b07f68', mix));
    let d = ''; const rot = t * 2.4; for (let a = 0; a < 5 * 6.28; a += .25) { const r = 10 + a * 8; d += (a ? ' L' : 'M') + (450 + Math.cos(a + rot) * r).toFixed(1) + ',' + (250 + Math.sin(a + rot) * r * .22).toFixed(1) }
    q('.sw').setAttribute('d', d); q('.sw').setAttribute('opacity', mix);
  };
};

// relleno y cierre: el pollo abierto, el relleno en el centro, se cierra y se cose por la costura
ILL.cierra = (box, o) => {
  const T = o.top || 800;
  box.innerHTML = `<svg viewBox="0 0 900 540" style="position:absolute;left:90px;top:${T}px;width:900px;height:540px;overflow:visible">
  <rect x="70" y="40" width="760" height="460" rx="40" fill="#c08a52" stroke="#7a4f22" stroke-width="6"/>
  <g class="pa"></g><g class="re"></g><g class="ro"></g><g class="co" fill="none" stroke="#fbf2e2" stroke-width="7" stroke-linecap="round"></g><g class="ag"></g></svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s);
  const ab = polloAbierto(q('.pa'), 450, 270, 1.3);
  const sal = [...Array(40)].map(() => mk('circle', { cx: 230 + rnd() * 440, cy: 140 + rnd() * 260, r: 3, fill: rnd() < .5 ? '#fff' : '#3b2a22', opacity: 0 }, q('.pa')));
  const re = mk('rect', { x: 240, y: 205, width: 420, height: 130, rx: 65, fill: RELL, stroke: '#6e4434', 'stroke-width': 5 }, q('.re'));
  for (let k = 0; k < 10; k++) mk('ellipse', { cx: 270 + k * 38, cy: 240 + (k % 3) * 30, rx: 13, ry: 9, fill: k % 2 ? CIRU : NUEZ }, q('.re'));
  const R = rollo(q('.ro'), { w: 560, h: 250, loops: 0 }); R.g.setAttribute('transform', 'translate(450,270)'); R.set(0, 0);
  // costura: puntadas en zigzag a lo largo del rollo
  let d = 'M200,170'; for (let k = 1; k <= 12; k++) d += ` L${200 + k * 42},${k % 2 ? 196 : 170}`;
  const cos = mk('path', { d }, q('.co')); const L = 560; cos.setAttribute('stroke-dasharray', L);
  const needle = mk('g', {}, q('.ag')); needle.innerHTML = `<line x1="0" y1="0" x2="70" y2="-70" stroke="#d7dde2" stroke-width="7" stroke-linecap="round"/><circle cx="62" cy="-62" r="6" fill="none" stroke="#8a949c" stroke-width="3"/>`;
  return (lt, D, t) => {
    svg.style.opacity = clamp(p(lt, 0, .2)); svg.style.transform = `translateY(${(1 - eBack(p(lt, 0, .5))) * 70}px)`;
    const f = lt / D;
    sal.forEach((s, i) => s.setAttribute('opacity', clamp((f - .05 - i * .002) / .05) * .9));
    const kr = eBack(clamp((f - .18) / .1)); re.parentNode.setAttribute('transform', `translate(450,270) scale(${kr}) translate(-450,-270)`); re.parentNode.setAttribute('opacity', clamp(kr * 2));
    const kc = eInOut(clamp((f - .38) / .16));     // se cierra: el pollo abierto se pliega y aparece el rollo
    ab.setAttribute('transform', `translate(450,270) scale(1.3,${1.3 * (1 - .75 * kc)})`); ab.setAttribute('opacity', 1 - kc);
    re.parentNode.setAttribute('opacity', clamp(kr * 2) * (1 - kc)); sal.forEach(s => s.setAttribute('visibility', kc > .5 ? 'hidden' : 'visible'));
    R.g.setAttribute('opacity', kc); R.g.setAttribute('transform', `translate(450,270) scale(1,${lerp(.6, 1, kc)})`);
    const ks = clamp((f - .58) / .3); cos.setAttribute('stroke-dashoffset', L * (1 - ks));
    const nx = 200 + ks * 504, ny = (Math.floor(ks * 12) % 2 ? 196 : 170) - 4;
    needle.setAttribute('transform', `translate(${nx},${ny})`); needle.setAttribute('opacity', ks > 0 && ks < 1 ? 1 : 0);
  };
};

// bridar: cuerda alrededor del rollo, vuelta a vuelta
ILL.brida = (box, o) => {
  const T = o.top || 820;
  box.innerHTML = `<svg viewBox="0 0 900 480" style="position:absolute;left:90px;top:${T}px;width:900px;height:480px;overflow:visible">
  <rect x="70" y="40" width="760" height="420" rx="40" fill="#c08a52" stroke="#7a4f22" stroke-width="6"/><g class="ro"></g></svg>`;
  const svg = box.firstChild, R = rollo(svg.querySelector('.ro'), { w: 580, h: 260, loops: 6 }); R.g.setAttribute('transform', 'translate(450,250)');
  return (lt, D, t) => {
    svg.style.opacity = clamp(p(lt, 0, .2)); svg.style.transform = `translateY(${(1 - eBack(p(lt, 0, .5))) * 70}px)`;
    R.set(0, eInOut(p(lt, D * .12, D * .55)));
  };
};

// ---- esfera con cifra (Inter 800) ----
function dialPR(g, x, y, big, small) {
  const G = mk('g', {}, g);
  mk('circle', { r: 100, fill: CREMA, stroke: TINTA, 'stroke-width': 7 }, G);
  mk('circle', { r: 82, fill: 'none', stroke: 'rgba(42,12,16,.12)', 'stroke-width': 12 }, G);
  const arc = mk('circle', { r: 82, fill: 'none', stroke: '#c8412b', 'stroke-width': 12, 'stroke-linecap': 'round', transform: 'rotate(-90)' }, G);
  const tb = mk('text', { y: small ? 8 : 20, 'text-anchor': 'middle', style: `font:800 ${big.length > 4 ? 46 : 60}px Inter;fill:${TINTA};letter-spacing:-1px` }, G); tb.textContent = big;
  if (small) { const ts = mk('text', { y: 46, 'text-anchor': 'middle', style: `font:800 28px Inter;fill:#c8412b` }, G); ts.textContent = small }
  return (k, sc) => { arc.setAttribute('stroke-dasharray', `${(515 * clamp(k)).toFixed(1)} 515`); G.setAttribute('transform', `translate(${x},${y}) scale(${sc})`); G.setAttribute('opacity', clamp(sc * 2)) };
}

// horno: el rollo se dora dentro; esferas con temperatura y tiempo
ILL.horno = (box, o) => {
  const id = ++uid, T = o.top || 790;
  box.innerHTML = `<svg viewBox="0 0 900 600" style="position:absolute;left:90px;top:${T}px;width:900px;height:600px;overflow:visible">
  <defs><radialGradient id="hg${id}" cx=".5" cy=".55" r=".7"><stop offset="0" stop-color="#ffb347"/><stop offset="1" stop-color="#7a2a08"/></radialGradient></defs>
  <rect x="40" y="70" width="600" height="500" rx="36" fill="#2b2b30" stroke="#111" stroke-width="6"/>
  <rect x="40" y="70" width="600" height="80" rx="36" fill="#3a3a40"/>
  <rect x="90" y="180" width="500" height="340" rx="26" fill="#140a06" stroke="#5a5a62" stroke-width="8"/>
  <rect class="glow" x="98" y="188" width="484" height="324" rx="20" fill="url(#hg${id})"/>
  <path class="res" d="M120,214 L560,214 M120,494 L560,494" stroke="#ff5a1f" stroke-width="10" stroke-linecap="round"/>
  <g class="ro"></g>
  <path d="M130,440 L550,440 L530,480 L150,480Z" fill="#8d939a" stroke="#4a4f55" stroke-width="5"/>
  <rect x="120" y="98" width="140" height="22" rx="11" fill="#8d939a"/>
  <g class="ov"></g></svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s);
  const R = rollo(q('.ro'), { w: 340, h: 160, loops: 5 }); R.g.setAttribute('transform', 'translate(340,360)');
  const d1 = dialPR(q('.ov'), 770, 170, o.temp || '180', '°C'), d2 = dialPR(q('.ov'), 770, 420, o.time || '2', o.timeUnit || 'horas');
  return (lt, D, t) => {
    svg.style.opacity = clamp(p(lt, 0, .2)); svg.style.transform = `translateY(${(1 - eBack(p(lt, 0, .5))) * 70}px)`;
    const k = eInOut(p(lt, D * .1, D * .75)); R.set(lerp(.05, 1, k), 1);
    q('.glow').setAttribute('opacity', .55 + .12 * Math.sin(t * 3)); q('.res').setAttribute('opacity', .6 + .3 * Math.sin(t * 5));
    d1(p(lt, D * .1, D * .3), eBack(p(lt, D * .08, .4))); d2(p(lt, D * .3, D * .6), eBack(p(lt, D * .28, .4)));
  };
};

// termómetro: sonda en el centro del relleno; la cifra sube hasta la temperatura segura
ILL.termo = (box, o) => {
  const T = o.top || 800, to = o.to || 75;
  box.innerHTML = `<svg viewBox="0 0 900 560" style="position:absolute;left:90px;top:${T}px;width:900px;height:560px;overflow:visible">
  <rect x="60" y="300" width="780" height="40" rx="20" fill="#8d939a"/>
  <g class="ro"></g>
  <g class="pr"><line x1="0" y1="0" x2="0" y2="230" stroke="#d7dde2" stroke-width="12" stroke-linecap="round"/>
  <rect x="-80" y="-170" width="160" height="170" rx="26" fill="#f0ece6" stroke="${TINTA}" stroke-width="6"/>
  <rect x="-62" y="-150" width="124" height="86" rx="12" fill="#163a2e"/>
  <text class="num" x="0" y="-88" text-anchor="middle" style="font:800 58px Inter;fill:#b8ffcf">20</text>
  <text x="0" y="-28" text-anchor="middle" style="font:800 30px Inter;fill:${TINTA}">°C</text></g>
  <g transform="translate(720,110)">${okSVG}</g></svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s);
  const R = rollo(q('.ro'), { w: 600, h: 260, loops: 6 }); R.g.setAttribute('transform', 'translate(420,240)'); R.set(1, 1);
  // corte en la piel: se ve que la punta llega al centro del relleno
  const tag = tagPR(box, '🎯', 'en el centro del relleno', `left:0;right:0;margin:0 auto;width:max-content;top:${T + 440}px`);
  return (lt, D, t) => {
    svg.style.opacity = clamp(p(lt, 0, .2)); svg.style.transform = `translateY(${(1 - eBack(p(lt, 0, .5))) * 70}px)`;
    const ki = eInOut(p(lt, D * .08, D * .14));
    q('.pr').setAttribute('transform', `translate(430,50) scale(${lerp(.85, 1, ki)})`); q('.pr').setAttribute('opacity', ki);
    const kn = eInOut(p(lt, D * .25, D * .4)); q('.num').textContent = Math.round(lerp(20, to, kn));
    const ko = eBack(p(lt, D * .67, .35)); q('.ok').setAttribute('opacity', clamp(ko * 2)); q('.ok').setAttribute('transform', `scale(${ko})`);
    pop(tag, lt, D * .45, { scale: .6, dy: 20 });
  };
};

// nevera: enfriar y guardar de un día para otro (de la luna al sol)
ILL.nevera = (box, o) => {
  const T = o.top || 780;
  box.innerHTML = `<svg viewBox="0 0 900 600" style="position:absolute;left:90px;top:${T}px;width:900px;height:600px;overflow:visible">
  <rect x="150" y="6" width="600" height="590" rx="44" fill="#d9e8ef" stroke="#0e2a36" stroke-width="8"/>
  <rect x="186" y="40" width="528" height="522" rx="26" fill="#f3fafc" stroke="#9cc3d3" stroke-width="5"/>
  <rect x="186" y="176" width="528" height="12" fill="#9cc3d3"/><rect x="186" y="470" width="528" height="12" fill="#9cc3d3"/>
  <g><text x="290" y="140" text-anchor="middle" style="font:76px 'Noto Color Emoji'">🌙</text>
  <line x1="350" y1="112" x2="550" y2="112" stroke="rgba(14,42,54,.25)" stroke-width="8" stroke-linecap="round" stroke-dasharray="0.1 22"/>
  <line class="pr" x1="350" y1="112" x2="350" y2="112" stroke="#c8412b" stroke-width="10" stroke-linecap="round"/>
  <text class="sun" x="610" y="140" text-anchor="middle" style="font:76px 'Noto Color Emoji'">☀️</text></g>
  <g class="ro"></g><rect class="film" x="236" y="300" width="428" height="166" rx="70" fill="#dff3ff" stroke="#9cc3d3" stroke-width="4" opacity="0"/>
  <g class="cry"></g></svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s);
  const R = rollo(q('.ro'), { w: 400, h: 160, loops: 5 }); R.g.setAttribute('transform', 'translate(450,385)'); R.set(1, 1);
  const crys = [[250, 240], [650, 250], [450, 222], [230, 430], [670, 430]].map(([x, y], i) => { const G = mk('g', {}, q('.cry')); for (let k = 0; k < 3; k++) mk('line', { x1: -16, y1: 0, x2: 16, y2: 0, stroke: '#3f9fd0', 'stroke-width': 6, 'stroke-linecap': 'round', transform: `rotate(${k * 60})` }, G); G._x = x; G._y = y; return G });
  return (lt, D, t) => {
    svg.style.opacity = clamp(p(lt, 0, .2)); svg.style.transform = `translateY(${(1 - eBack(p(lt, 0, .5))) * 70}px)`;
    const k = eInOut(p(lt, D * .15, D * .6));
    q('.film').setAttribute('opacity', .38 * clamp(p(lt, D * .08, .4)));
    crys.forEach((c, i) => { const a = eBack(p(lt, D * .2 + i * .25, .35)); c.setAttribute('transform', `translate(${c._x},${c._y}) scale(${a}) rotate(${t * 12 + i * 20})`); c.setAttribute('opacity', clamp(a * 2)) });
    q('.pr').setAttribute('x2', 350 + 200 * k);
    const sk = .55 + .45 * eBack(p(lt, D * .72, .35)); q('.sun').setAttribute('transform', `translate(610,112) scale(${sk}) translate(-610,-112)`); q('.sun').setAttribute('opacity', .35 + .65 * p(lt, D * .72, .2));
  };
};

// cortar en frío: el cuchillo avanza y cada rodaja sale limpia a la fila de delante
ILL.corta = (box, o) => {
  const id = ++uid, T = o.top || 780, N = 5;
  box.innerHTML = `<svg viewBox="0 0 900 600" style="position:absolute;left:90px;top:${T}px;width:900px;height:600px;overflow:visible">
  <defs><clipPath id="cc${id}"><rect class="cr" x="0" y="0" width="900" height="400"/></clipPath></defs>
  <rect x="40" y="70" width="820" height="500" rx="40" fill="#c08a52" stroke="#7a4f22" stroke-width="6"/>
  <g clip-path="url(#cc${id})"><g class="ro"></g></g><ellipse class="cara" cx="0" cy="190" rx="34" ry="104" fill="${CARNE}" stroke="${PIEL}" stroke-width="8"/>
  <g class="sl"></g>
  <g class="kn"><path d="M0,-150 L0,60 Q-50,40 -54,-150Z" fill="#e5eaee" stroke="#6f7a82" stroke-width="4"/><rect x="-36" y="-250" width="30" height="104" rx="10" fill="#2a1a12"/></g></svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s);
  const R = rollo(q('.ro'), { w: 560, h: 240, loops: 5 }); R.g.setAttribute('transform', 'translate(450,190)'); R.set(1, 1);
  // cara del corte: el relleno con ciruelas y frutos secos
  const cara = q('.cara'), cg = mk('g', {}, svg); [[0, -40, CIRU], [6, 10, NUEZ], [-4, 50, CIRU], [8, -6, RELL]].forEach(([x, y, c]) => mk('ellipse', { cx: x, cy: 190 + y, rx: 12, ry: 16, fill: c }, cg));
  mk('ellipse', { cx: 0, cy: 190, rx: 20, ry: 66, fill: RELL, opacity: .85 }, cg); cg.appendChild(cg.firstChild); cg.appendChild(cg.firstChild); cg.appendChild(cg.firstChild);
  const xs0 = 730, xs1 = 330, sw = (xs0 - xs1) / N;
  const slices = [...Array(N)].map((_, i) => { const g = rodaja(q('.sl'), 66, i); return { g, x: 160 + i * 145, y: 470 } });
  return (lt, D, t) => {
    svg.style.opacity = clamp(p(lt, 0, .2)); svg.style.transform = `translateY(${(1 - eBack(p(lt, 0, .5))) * 70}px)`;
    const f = lt / D, kc = clamp((f - .1) / .62), cut = Math.floor(kc * N + 1e-6), loc = kc * N - cut;
    const xEnd = xs0 - Math.min(cut, N) * sw;
    q('.cr').setAttribute('width', xEnd);
    cara.setAttribute('cx', xEnd); cg.setAttribute('transform', `translate(${xEnd},0)`);
    const kx = xEnd - sw * (kc < 1 ? clamp(loc * 1.4) : 0), ky = kc < 1 ? Math.sin(clamp(loc * 1.4) * Math.PI) * 110 : -200;
    q('.kn').setAttribute('transform', `translate(${xEnd - sw + 10},${lerp(150, 250, kc < 1 ? Math.sin(clamp(loc) * Math.PI) : 0)})`); q('.kn').setAttribute('opacity', f > .08 && kc < 1 ? 1 : 0);
    slices.forEach((s, i) => { const a = (i + 1) / N, k = eOut(clamp((kc - a + 1 / N) * N * 1.2)), sx = xs0 - (i + .5) * sw;
      const on = kc * N >= i + 1 || (kc >= 1);
      s.g.setAttribute('transform', `translate(${lerp(sx, s.x, on ? 1 : k)},${lerp(190, s.y, on ? 1 : k)}) scale(${on ? 1 : lerp(.6, 1, k)},${on ? .8 : lerp(1.2, .8, k)})`); s.g.setAttribute('opacity', on ? 1 : 0) });
  };
};

// salsa: las rodajas en la fuente, la salsa por encima y a calentar
ILL.salsa = (box, o) => {
  const id = ++uid, T = o.top || 800;
  box.innerHTML = `<svg viewBox="0 0 900 560" style="position:absolute;left:90px;top:${T}px;width:900px;height:560px;overflow:visible">
  <defs><radialGradient id="ss${id}" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#9a4f22"/><stop offset="1" stop-color="#5a2410"/></radialGradient>
  <clipPath id="sc${id}"><rect x="110" y="170" width="680" height="300" rx="60"/></clipPath></defs>
  <g class="st" fill="none" stroke="#ffe9cf" stroke-linecap="round"></g>
  <rect x="80" y="150" width="740" height="350" rx="80" fill="#f3ece2" stroke="#b9aa95" stroke-width="6"/>
  <rect x="110" y="170" width="680" height="300" rx="60" fill="#e6dccd"/>
  <g clip-path="url(#sc${id})"><rect class="pool" x="110" y="470" width="680" height="300" fill="url(#ss${id})"/></g>
  <g class="sl"></g><g class="gl"></g>
  <g class="cazo"><path d="M-80,-40 L80,-40 L70,40 Q68,60 48,60 L-48,60 Q-68,60 -70,40Z" fill="#8d939a" stroke="#4a4f55" stroke-width="5"/><rect x="80" y="-34" width="150" height="20" rx="10" fill="#3a3a40"/></g>
  <path class="chorro" fill="none" stroke="#7a3815" stroke-width="20" stroke-linecap="round"/></svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s);
  [[230, 310], [340, 318], [450, 310], [560, 318], [670, 310]].forEach(([x, y], i) => { const s = rodaja(q('.sl'), 64, i); s.setAttribute('transform', `translate(${x},${y}) scale(1,.8)`) });
  const gl = [[180, 420], [400, 430], [620, 425], [740, 300]].map(([x, y]) => mk('ellipse', { cx: x, cy: y, rx: 20, ry: 6, fill: '#fff', opacity: 0 }, q('.gl')));
  const st = [...Array(4)].map(() => mk('path', {}, q('.st')));
  return (lt, D, t) => {
    svg.style.opacity = clamp(p(lt, 0, .2)); svg.style.transform = `translateY(${(1 - eBack(p(lt, 0, .5))) * 70}px)`;
    const kp = clamp(p(lt, D * .12, D * .1)) * (1 - p(lt, D * .48, D * .08)), kf = eInOut(p(lt, D * .18, D * .32));
    q('.cazo').setAttribute('transform', `translate(${lerp(690, 300, kf)},${110 - 20 * kp}) rotate(${-25 * kp})`); q('.cazo').setAttribute('opacity', kp);
    const cx = lerp(690, 300, kf) - 74; q('.chorro').setAttribute('d', `M${cx},${124} L${cx - 6},${300}`); q('.chorro').setAttribute('opacity', kp > .6 ? 1 : 0);
    q('.pool').setAttribute('y', lerp(470, 175, kf));
    gl.forEach((g, i) => g.setAttribute('opacity', kf * (.2 + .5 * Math.abs(Math.sin(t * 1.8 + i * 1.4)))));
    const heat = p(lt, D * .55, D * .2);
    st.forEach((pp, i) => { pp.setAttribute('d', steamD(250 + i * 130, 150, i, t, 130)); pp.setAttribute('opacity', (.16 + .07 * Math.sin(t * 1.3 + i)) * heat); pp.setAttribute('stroke-width', 12 + i * 3) });
  };
};
