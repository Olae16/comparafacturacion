// Día 23 · Roscón de Reyes inspirado en el roscón XO de Dabiz Muñoz — ilustraciones y fondo propios.
// Mismo formato largo que los días 7–10 (y el 19 y el 21): escenas estándar del motor.
// Regla de esta pieza: ninguna animación (harina, leche, huevo, jengibre, nata, lima, cuchillo, manga) pasa por encima de
// un texto: todo nace y muere dentro de la caja de la ilustración, por debajo de títulos y chips. Nada se aparca fuera de
// cuadro: lo que no se ve tiene opacidad 0 dentro de su caja.
// Helpers de engine.html: mk, div, pop, p, lerp, eBack, eOut, eInOut, rnd, hexMix, steamD, clamp, uid…

const CREMA = '#FFF1EC', TINTA = '#2a0718', ROSA = '#FF8FAB', ORO = '#F6C760', LIMA = '#A8D84E', CIRUELA = '#4a1a45';
const MASA = { cruda: '#f3e0bd', dorada: '#d98a35' }, COSTRA = { cruda: '#e2c597', dorada: '#9c4f16' };
const NATA = '#fff8f1', GUAYABA = '#ff9fb7';

// ---- fondo: luces de Reyes desenfocadas y unas estrellas que titilan (siempre lejos de los bordes) ----
const DECO = document.getElementById('deco');
const luces = [...Array(9)].map((_, i) => { const s = 200 + rnd() * 220, c = ['#ff8fab', '#f6c760', '#9b4fd0'][i % 3];
  return { d: div('lucesRX', null, `width:${s}px;height:${s}px;background:${c}`, DECO), x: 220 + rnd() * 640, y: 260 + rnd() * 1400, s, ph: rnd() * 6.28 } });
const estrellas = [...Array(26)].map(() => { const s = 3 + rnd() * 4;
  return { d: div('estrRX', null, `width:${s}px;height:${s}px;left:${90 + rnd() * 900}px;top:${120 + rnd() * 1680}px`, DECO), ph: rnd() * 6.28, sp: .8 + rnd() * 1.6 } });
window.ON_RENDER = t => {
  for (const l of luces) { l.d.style.transform = `translate(${l.x - l.s / 2 + Math.sin(t * .2 + l.ph) * 30}px,${l.y - l.s / 2 + Math.cos(t * .17 + l.ph) * 24}px)`;
    l.d.style.opacity = .07 + .04 * Math.sin(t * .9 + l.ph) }
  for (const e of estrellas) e.d.style.opacity = .18 + .22 * (.5 + .5 * Math.sin(t * e.sp + e.ph));
};

const tagRX = (box, emo, txt, style, cls = '') => div('tagrx ' + cls, `<span class="emo">${emo}</span>${txt}`, style, box);
const okSVG = `<g class="ok" opacity="0"><circle r="56" fill="#2f9a55" stroke="${CREMA}" stroke-width="8"/><path d="M-24,2 L-6,22 L28,-20" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const enter = (svg, lt) => { svg.style.opacity = clamp(p(lt, 0, .2)); svg.style.transform = `translateY(${(1 - eBack(p(lt, 0, .5))) * 70}px)` };
const okAnim = (svg, lt, at, x, y, s = .8) => { const ko = eBack(p(lt, at, .35)), o = svg.querySelector('.ok'); o.setAttribute('opacity', clamp(ko * 2)); o.setAttribute('transform', `translate(${x},${y}) scale(${ko * s})`) };
const base = (box, T, h = 620) => { box.innerHTML = `<svg viewBox="0 0 900 ${h}" style="position:absolute;left:90px;top:${T}px;width:900px;height:${h}px;overflow:visible"></svg>`; return box.firstChild };

// ---- geometría: anillo (elipse con agujero) y anillo festoneado (la chantilly que asoma) ----
const ell = (cx, cy, rx, ry) => `M${cx - rx},${cy} a${rx},${ry} 0 1,0 ${2 * rx},0 a${rx},${ry} 0 1,0 ${-2 * rx},0Z`;
const ring = (cx, cy, rx, ry, ir) => ell(cx, cy, rx, ry) + (ir > .01 ? ell(cx, cy, rx * ir, ry * ir) : '');
function festRing(cx, cy, rx, ry, ir, amp = .035, n = 16) {
  const pts = (R, a, dir) => { let d = ''; for (let k = 0; k <= 96; k++) { const th = dir * k / 96 * 6.2832, r = R * (1 + a * Math.sin(n * th));
    d += (k ? ' L' : 'M') + (cx + Math.cos(th) * rx * r).toFixed(1) + ',' + (cy + Math.sin(th) * ry * r).toFixed(1) } return d + 'Z' };
  return pts(1, amp, 1) + pts(ir, -amp * 1.4, -1);
}

// ---- EL ROSCÓN (vista de tres cuartos desde arriba). Coordenadas locales: rx 300, ry 128, grosor h 62 ----
const RX0 = 300, RY0 = 128, H0 = 62, IR0 = .38;
function roscon(parent, x, y, s = 1) {
  const id = ++uid, g = mk('g', { transform: `translate(${x},${y}) scale(${s})` }, parent);
  const d = mk('defs', {}, g);
  d.innerHTML = `<radialGradient id="rt${id}" cx=".5" cy=".42" r=".62"><stop class="a" offset=".45"/><stop class="b" offset="1"/></radialGradient>
  <linearGradient id="rs${id}" x1="0" y1="0" x2="0" y2="1"><stop class="c" offset="0"/><stop class="e" offset="1"/></linearGradient>`;
  const sombra = mk('ellipse', { cx: 0, cy: H0 + 26, rx: RX0 + 30, ry: RY0 + 14, fill: 'rgba(0,0,0,.32)' }, g);
  const abajo = mk('path', { fill: `url(#rs${id})`, 'fill-rule': 'evenodd', stroke: '#6b3510', 'stroke-width': 3 }, g);
  const nata = mk('g', { opacity: 0 }, g);
  const nataP = mk('path', { fill: GUAYABA, 'fill-rule': 'evenodd', stroke: '#e86f90', 'stroke-width': 3 }, nata);
  const arriba = mk('g', {}, g);
  const lado = mk('path', { fill: `url(#rs${id})`, 'fill-rule': 'evenodd', stroke: '#6b3510', 'stroke-width': 3 }, arriba);
  const tapa = mk('path', { fill: `url(#rt${id})`, 'fill-rule': 'evenodd', stroke: '#7a3e12', 'stroke-width': 3 }, arriba);
  const brillo = mk('g', { opacity: 0 }, arriba);
  [[-170, -70, 60], [-20, -100, 80], [150, -76, 56], [210, 30, 40], [-220, 30, 40]].forEach(([cx, cy, rx]) => mk('ellipse', { cx, cy, rx, ry: 7, fill: '#fff', opacity: .55 }, brillo));
  // adornos repartidos por la corona del anillo
  const spot = (r0, r1) => { const th = rnd() * 6.2832, r = r0 + rnd() * (r1 - r0); return [Math.cos(th) * RX0 * r, Math.sin(th) * RY0 * r] };
  const azucar = [...Array(46)].map(() => { const [cx, cy] = spot(.48, .93); return mk('ellipse', { cx, cy, rx: 6, ry: 4, fill: '#fffaf0', stroke: '#e8dccb', 'stroke-width': 1.2, opacity: 0 }, arriba) });
  const jengibre = [...Array(16)].map((_, i) => { const th = i / 16 * 6.2832 + .2, r = .7;
    const e = mk('g', { opacity: 0 }, arriba), cx = Math.cos(th) * RX0 * r, cy = Math.sin(th) * RY0 * r;
    mk('rect', { x: -15, y: -10, width: 30, height: 24, rx: 5, fill: '#d99b2f', stroke: '#8a5a12', 'stroke-width': 2 }, e);
    mk('rect', { x: -12, y: -10, width: 24, height: 12, rx: 4, fill: '#f6cf6a' }, e);
    return { e, cx, cy } });
  const lima = [...Array(40)].map(() => { const [cx, cy] = spot(.45, .95); return mk('rect', { x: cx, y: cy, width: 10, height: 4, rx: 2, fill: LIMA, transform: `rotate(${rnd() * 180},${cx},${cy})`, opacity: 0 }, arriba) });
  const R = { g, abajo, arriba, nata, ir: IR0, h: H0, lift: 0, crema: 0,
    geo() { const h = this.h, ir = this.ir;
      abajo.setAttribute('d', ring(0, h, RX0, RY0, ir));
      lado.setAttribute('d', ring(0, h * .45, RX0, RY0, ir));
      tapa.setAttribute('d', ring(0, 0, RX0, RY0, ir));
      nataP.setAttribute('d', festRing(0, h * .55, RX0 * 1.03, RY0 * 1.03, ir * .96));
      arriba.setAttribute('transform', `translate(0,${-this.lift})`);
      sombra.setAttribute('rx', RX0 + 30); },
    hole(ir) { this.ir = ir; this.geo() },
    bake(k) { // 0 masa cruda · 1 dorado
      const a = hexMix(MASA.cruda, MASA.dorada, k), b = hexMix(COSTRA.cruda, COSTRA.dorada, k);
      d.querySelector('.a').setAttribute('stop-color', hexMix(a, '#fff4dc', .25)); d.querySelector('.b').setAttribute('stop-color', b);
      d.querySelector('.c').setAttribute('stop-color', hexMix(b, '#000', .05)); d.querySelector('.e').setAttribute('stop-color', hexMix(b, '#2a1205', .35)) },
    shine(k) { brillo.setAttribute('opacity', k) },
    cream(k) { nata.setAttribute('opacity', k) },
    sugar(k) { azucar.forEach((e, i) => e.setAttribute('opacity', i / azucar.length < k ? .95 : 0)) },
    ginger(k, drop = 0) { jengibre.forEach((j, i) => { const ki = clamp(k * jengibre.length - i); j.e.setAttribute('opacity', clamp(ki * 3));
      j.e.setAttribute('transform', `translate(${j.cx},${j.cy - (1 - eOut(ki)) * drop}) rotate(${i * 23 % 40 - 20})`) }) },
    lime(k) { lima.forEach((e, i) => e.setAttribute('opacity', i / lima.length < k ? 1 : 0)) },
    at(tx, ty, sx, sy = sx) { g.setAttribute('transform', `translate(${tx},${ty}) scale(${sx},${sy})`) } };
  R.geo(); R.bake(1); return R;
}

// ---- BOL (cerámica rosa) con su contenido recortado ----
function bol(parent, cx, cy, r = 220) {
  const id = ++uid, g = mk('g', { transform: `translate(${cx},${cy})` }, parent);
  const d = mk('defs', {}, g);
  d.innerHTML = `<linearGradient id="bg${id}" x1="0" x2="1"><stop offset="0" stop-color="#c25a7a"/><stop offset=".4" stop-color="#ffb3c6"/><stop offset="1" stop-color="#b44d6d"/></linearGradient>
  <clipPath id="bc${id}"><path d="M${-r},0 A${r},${r * .3} 0 0 0 ${r},0 L${r},-400 L${-r},-400Z"/></clipPath>`;
  mk('ellipse', { cx: 0, cy: r * .78, rx: r * .9, ry: r * .14, fill: 'rgba(0,0,0,.3)' }, g);
  mk('ellipse', { rx: r, ry: r * .3, fill: '#7a2a45' }, g);
  const dentro = mk('g', { 'clip-path': `url(#bc${id})` }, g);
  mk('path', { d: `M${-r},0 A${r},${r * .3} 0 0 0 ${r},0 Q${r * .95},${r * .72} ${r * .45},${r * .78} L${-r * .45},${r * .78} Q${-r * .95},${r * .72} ${-r},0Z`, fill: `url(#bg${id})` }, g);
  mk('path', { d: `M${-r},0 A${r},${r * .3} 0 0 0 ${r},0`, fill: 'none', stroke: '#ffd6e0', 'stroke-width': 7 }, g);
  const delante = mk('g', {}, g);
  return { g, dentro, delante, r };
}
// masa en el bol: cúpula que crece (k 0..1 → de bola a doble volumen)
function cupula(parent, r) {
  const g = mk('g', {}, parent);
  const dome = mk('path', { fill: MASA.cruda, stroke: '#c9a46c', 'stroke-width': 4 }, g);
  const bur = [...Array(10)].map(() => mk('circle', { r: 4 + rnd() * 5, fill: 'none', stroke: '#d8b77f', 'stroke-width': 2.5, opacity: 0 }, g));
  const pos = bur.map(() => [(rnd() - .5) * 1.2, rnd()]);
  return (k, b = 0) => { const w = r * lerp(.55, .86, k), h = r * lerp(.32, .72, k);
    dome.setAttribute('d', `M${-w},${r * .1} Q${-w},${-h} 0,${-h} Q${w},${-h} ${w},${r * .1}Z`);
    bur.forEach((c, i) => { c.setAttribute('cx', pos[i][0] * w); c.setAttribute('cy', -pos[i][1] * h * .8); c.setAttribute('opacity', b * (.5 + .5 * Math.sin(i * 2.1))) }) };
}

// ---- HORNO (ventana) con resistencia; dentro va el roscón ----
function horno(parent, x = 420, y = 300, w = 760, h = 540) {
  const id = ++uid, g = mk('g', {}, parent);
  const d = mk('defs', {}, g);
  d.innerHTML = `<clipPath id="hc${id}"><rect x="${x - w / 2 + 30}" y="${y - h / 2 + 30}" width="${w - 60}" height="${h - 60}" rx="26"/></clipPath>
  <radialGradient id="hg${id}" cx=".5" cy=".2" r=".9"><stop offset="0" stop-color="#ff9b45"/><stop offset=".55" stop-color="#7a2c0e"/><stop offset="1" stop-color="#2a0f05"/></radialGradient>`;
  mk('rect', { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 44, fill: '#2b2229', stroke: '#6d5f6a', 'stroke-width': 8 }, g);
  const glow = mk('rect', { x: x - w / 2 + 30, y: y - h / 2 + 30, width: w - 60, height: h - 60, rx: 26, fill: `url(#hg${id})` }, g);
  const inside = mk('g', { 'clip-path': `url(#hc${id})` }, g);
  let zz = `M${x - w / 2 + 70},${y - h / 2 + 62}`; for (let k = 0; k < 14; k++) zz += ` l${(w - 140) / 28},18 l${(w - 140) / 28},-18`;
  const res = mk('path', { d: zz, fill: 'none', stroke: '#ff5a2a', 'stroke-width': 8, 'stroke-linejoin': 'round' }, inside);
  mk('rect', { x: x - w / 2 + 50, y: y + 150, width: w - 100, height: 10, rx: 5, fill: '#8a7d86' }, inside);
  const content = mk('g', {}, inside);
  mk('rect', { x: x - w / 2 + 30, y: y - h / 2 + 30, width: w - 60, height: h - 60, rx: 26, fill: 'rgba(255,255,255,.04)', stroke: 'rgba(255,255,255,.18)', 'stroke-width': 4 }, g);
  return { g, content, heat(k, t) { res.setAttribute('stroke', hexMix('#7a2c0e', '#ff6a2a', k * (.85 + .15 * Math.sin(t * 7)))); glow.setAttribute('opacity', .55 + .45 * k) } };
}

// ---- esfera con cifra (Inter 800) ----
function dial(g, x, y, big, small, fs) {
  const G = mk('g', {}, g);
  mk('circle', { r: 96, fill: CREMA, stroke: TINTA, 'stroke-width': 7 }, G);
  mk('circle', { r: 78, fill: 'none', stroke: 'rgba(42,7,24,.12)', 'stroke-width': 12 }, G);
  const arc = mk('circle', { r: 78, fill: 'none', stroke: '#e0587f', 'stroke-width': 12, 'stroke-linecap': 'round', transform: 'rotate(-90)' }, G);
  const tb = mk('text', { y: small ? 6 : 20, 'text-anchor': 'middle', style: `font:800 ${fs || (big.length > 3 ? 48 : 60)}px Inter;fill:${TINTA};letter-spacing:-1px` }, G); tb.textContent = big;
  if (small) { const ts = mk('text', { y: 46, 'text-anchor': 'middle', style: `font:800 30px Inter;fill:#c23f68` }, G); ts.textContent = small }
  G.setAttribute('opacity', 0);
  return (k, sc) => { arc.setAttribute('stroke-dasharray', `${(490 * clamp(k)).toFixed(1)} 490`); G.setAttribute('transform', `translate(${x},${y}) scale(${Math.max(.001, sc)})`); G.setAttribute('opacity', clamp(sc * 2)) };
}
const vapor = (parent, n) => [...Array(n)].map(() => mk('path', { fill: 'none', stroke: '#fff2e0', 'stroke-linecap': 'round' }, parent));
const vaporAnim = (st, t, x0, dx, b, h, k = 1) => st.forEach((pp, i) => { pp.setAttribute('d', steamD(x0 + i * dx, b, i, t, h)); pp.setAttribute('opacity', (.14 + .06 * Math.sin(t * 1.3 + i)) * k); pp.setAttribute('stroke-width', 12 + i * 3) });

// ---- atrezo ----
function bandeja(parent, cx, cy, w = 760, h = 300) { const g = mk('g', {}, parent);
  mk('ellipse', { cx, cy: cy + 18, rx: w / 2, ry: h / 2, fill: 'rgba(0,0,0,.3)' }, g);
  mk('ellipse', { cx, cy, rx: w / 2, ry: h / 2, fill: '#3a3138', stroke: '#7a6b76', 'stroke-width': 6 }, g);
  mk('ellipse', { cx, cy, rx: w / 2 - 26, ry: h / 2 - 16, fill: '#efe7dc' }, g); return g }
function plato(parent, cx, cy, rx = 420, ry = 165) { const g = mk('g', {}, parent);
  mk('ellipse', { cx, cy: cy + 22, rx: rx + 8, ry: ry + 6, fill: 'rgba(0,0,0,.35)' }, g);
  mk('ellipse', { cx, cy, rx, ry, fill: '#f6f0ea', stroke: '#c9bcb4', 'stroke-width': 5 }, g);
  mk('ellipse', { cx, cy: cy + 6, rx: rx * .8, ry: ry * .78, fill: '#ece3da' }, g);
  mk('ellipse', { cx, cy, rx: rx - 14, ry: ry - 10, fill: 'none', stroke: ROSA, 'stroke-width': 4, opacity: .6 }, g); return g }
function guayabaMedia(parent, x, y, s = 1) { const g = mk('g', { transform: `translate(${x},${y}) scale(${s})` }, parent);
  g.innerHTML = `<ellipse cx="0" cy="8" rx="74" ry="34" fill="#4f7a2a"/><ellipse cx="0" cy="0" rx="72" ry="32" fill="#8cc04a"/><ellipse cx="0" cy="0" rx="62" ry="26" fill="#ff8fab"/><ellipse cx="0" cy="0" rx="30" ry="12" fill="#ff6f93"/>` +
    [...Array(12)].map((_, i) => `<circle cx="${(Math.cos(i * .52) * 22).toFixed(0)}" cy="${(Math.sin(i * .52) * 8).toFixed(0)}" r="2.6" fill="#f7e2b5"/>`).join(''); return g }
function jengibreRaiz(parent, x, y, s = 1) { const g = mk('g', { transform: `translate(${x},${y}) scale(${s})` }, parent);
  g.innerHTML = `<path d="M-70,10 C-70,-20 -40,-26 -20,-14 C-14,-40 16,-44 22,-18 C40,-30 70,-20 66,6 C62,30 30,30 10,24 C-10,34 -66,36 -70,10Z" fill="#d9b06a" stroke="#8a6a32" stroke-width="4"/><path d="M-40,4 q14,-6 26,0 M10,0 q14,-6 30,2" fill="none" stroke="#a88442" stroke-width="3"/>`; return g }
function chile(parent, x, y, s = 1, rot = 0) { const g = mk('g', { transform: `translate(${x},${y}) rotate(${rot}) scale(${s})` }, parent);
  g.innerHTML = `<path d="M-60,0 C-40,-22 30,-22 62,-4 C40,10 -20,22 -60,0Z" fill="#d8262e" stroke="#8a1018" stroke-width="3"/><path d="M-40,-8 q30,-12 70,-6" fill="none" stroke="#ff8f8f" stroke-width="4" stroke-linecap="round"/><path d="M62,-4 q14,-4 18,-18" fill="none" stroke="#3f7a2a" stroke-width="8" stroke-linecap="round"/>`; return g }
function limaFruta(parent, x, y, s = 1) { const g = mk('g', { transform: `translate(${x},${y}) scale(${s})` }, parent);
  g.innerHTML = `<ellipse cx="0" cy="0" rx="58" ry="46" fill="#7fbf3a" stroke="#3f6f1a" stroke-width="4"/><ellipse cx="-16" cy="-14" rx="18" ry="8" fill="#c9ea8a" opacity=".7"/><path d="M56,-6 q10,0 14,-8" fill="none" stroke="#3f6f1a" stroke-width="5" stroke-linecap="round"/>`; return g }
function rallador(parent) { const g = mk('g', { opacity: 0 }, parent);
  g.innerHTML = `<rect x="-26" y="-170" width="52" height="210" rx="10" fill="#cfd5da" stroke="#7d868c" stroke-width="4"/>` +
    [...Array(8)].map((_, i) => `<path d="M-14,${-150 + i * 24} l10,6 M6,${-150 + i * 24} l10,6" stroke="#59626a" stroke-width="3"/>`).join('') + `<rect x="-14" y="40" width="28" height="70" rx="12" fill="#2a2229"/>`; return g }
function nevera(parent, x, y, w = 330, h = 470) { const g = mk('g', { transform: `translate(${x},${y})` }, parent);
  mk('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 30, fill: '#dfe7ee', stroke: '#8a98a6', 'stroke-width': 7 }, g);
  mk('rect', { x: -w / 2 + 22, y: -h / 2 + 22, width: w - 44, height: h - 44, rx: 18, fill: '#bcd2e2' }, g);
  mk('rect', { x: -w / 2 + 22, y: 30, width: w - 44, height: 10, fill: '#ffffff', opacity: .8 }, g);
  const dentro = mk('g', {}, g);
  const puerta = mk('g', {}, g);
  mk('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 30, fill: '#eef3f7', stroke: '#8a98a6', 'stroke-width': 7 }, puerta);
  mk('rect', { x: w / 2 - 46, y: -h / 2 + 60, width: 16, height: 130, rx: 8, fill: '#8a98a6' }, puerta);
  const copos = mk('g', { fill: 'none', stroke: '#7ab3d6', 'stroke-width': 5, 'stroke-linecap': 'round' }, puerta);
  copos.innerHTML = [[-40, -60, 34], [30, 40, 26], [-30, 120, 22]].map(([cx, cy, r]) => [0, 60, 120].map(a => { const c = Math.cos(a * Math.PI / 180) * r, s = Math.sin(a * Math.PI / 180) * r; return `<path d="M${cx - c},${cy - s} L${cx + c},${cy + s}"/>` }).join('')).join('');
  return { g, dentro, puerta, w, h, door(k) { puerta.setAttribute('transform', `translate(${-w / 2},0) scale(${Math.max(.03, 1 - k)},1) translate(${w / 2},0)`) } };
}
function luna(parent, x, y, r = 46) { const g = mk('g', { transform: `translate(${x},${y})` }, parent);
  g.innerHTML = `<circle r="${r}" fill="#ffe9a8"/><circle cx="${r * .45}" cy="${-r * .25}" r="${r * .9}" fill="${CIRUELA}"/>`; return g }
function corona(parent, x, y, s = 1) { const g = mk('g', { transform: `translate(${x},${y}) scale(${s})` }, parent);
  g.innerHTML = `<path d="M-70,30 L-80,-40 L-40,-6 L0,-56 L40,-6 L80,-40 L70,30Z" fill="${ORO}" stroke="#a8741a" stroke-width="5" stroke-linejoin="round"/><rect x="-72" y="26" width="144" height="22" rx="6" fill="#e2a93a" stroke="#a8741a" stroke-width="4"/><circle cx="0" cy="-8" r="10" fill="${ROSA}"/><circle cx="-44" cy="10" r="7" fill="${LIMA}"/><circle cx="44" cy="10" r="7" fill="${LIMA}"/>`; return g }
// destello de 4 puntas
function destello(parent) { return mk('path', { d: 'M0,-22 C3,-4 4,-3 22,0 C4,3 3,4 0,22 C-3,4 -4,3 -22,0 C-4,-3 -3,-4 0,-22Z', fill: '#fff6dc', opacity: 0 }, parent) }

// =============================== ESCENAS ===============================

// gancho: el roscón XO relleno de chantilly de guayaba, completo desde el fotograma 0, en su plato con guayaba, jengibre y chile.
// La atribución y el aviso son texto fijo (sin animación) fuera del camino de todo lo que se mueve.
ILL.portada = (box, o) => {
  const T = o.top || 880;
  const svg = base(box, T, 500); svg.style.transformOrigin = '50% 60%';
  div('atribRX', 'Inspirado en el roscón de <b>Dabiz Muñoz</b><br>(DiverXO, <b>3</b> estrellas Michelin)', `top:${T - 140}px`, box);
  tagRX(box, '🔖', 'Guárdalo para Reyes', `left:50%;top:${T + 540}px;transform:translateX(-50%)`);
  plato(svg, 450, 300, 430, 168);
  const R = roscon(svg, 450, 236, 1.08); R.lift = 16; R.geo(); R.cream(1); R.shine(.8); R.sugar(1); R.ginger(1); R.lime(1);
  guayabaMedia(svg, 70, 430, .9); jengibreRaiz(svg, 820, 440, .8); chile(svg, 760, 486, .7, -12);
  const dest = [[80, 110], [830, 130], [450, 40], [180, 30], [720, 40]].map(([x, y]) => ({ e: destello(svg), x, y }));
  return (lt, D, t) => {
    svg.style.opacity = 1; svg.style.transform = `scale(${lerp(1, 1.04, p(lt, 0, 7))})`;
    dest.forEach((d, i) => { const k = .5 + .5 * Math.sin(t * 2.2 + i * 1.7); d.e.setAttribute('opacity', .25 + .6 * k); d.e.setAttribute('transform', `translate(${d.x},${d.y}) scale(${.6 + .5 * k})`) });
  };
};

// el truco: la víspera (luna, nevera) → el día de Reyes (corona, roscón)
ILL.truco = (box, o) => {
  const T = o.top || 780, svg = base(box, T);
  const L = mk('g', {}, svg), Rg = mk('g', {}, svg);
  mk('rect', { x: 20, y: 40, width: 400, height: 440, rx: 36, fill: '#241634', stroke: 'rgba(255,255,255,.25)', 'stroke-width': 4 }, L);
  mk('rect', { x: 480, y: 40, width: 400, height: 440, rx: 36, fill: '#5a2a3a', stroke: 'rgba(255,255,255,.25)', 'stroke-width': 4 }, Rg);
  const moon = luna(L, 372, 84, 32);
  const B = bol(L, 200, 360, 130); const cup = cupula(B.dentro, 130);
  const N = nevera(L, 200, 300, 250, 330); N.g.setAttribute('opacity', 0);
  const cor = corona(Rg, 680, 140, .9);
  const R = roscon(Rg, 680, 340, .52); R.bake(1); R.shine(.8); R.sugar(1); R.ginger(1);
  const fl = mk('path', { d: 'M440,260 l30,0 m-14,-14 l14,14 l-14,14', fill: 'none', stroke: ORO, 'stroke-width': 8, 'stroke-linecap': 'round', opacity: 0 }, svg);
  const t1 = tagRX(box, '🌙', 'víspera', `left:${90 + 130}px;top:${T + 510}px`, 'off');
  const t2 = tagRX(box, '👑', 'día de Reyes', `left:${90 + 555}px;top:${T + 510}px`);
  return (lt, D, t) => {
    enter(svg, lt);
    cup(eInOut(p(lt, D * .08, D * .3)), .6);
    const kn = eInOut(p(lt, D * .5, .6)); N.g.setAttribute('opacity', kn); B.g.setAttribute('opacity', 1 - kn);
    moon.setAttribute('opacity', .6 + .4 * Math.sin(t * 1.5));
    Rg.setAttribute('opacity', .35 + .65 * eOut(p(lt, D * .74, .5)));
    cor.setAttribute('transform', `translate(680,${140 - 8 * Math.sin(t * 2)}) scale(.9)`);
    fl.setAttribute('opacity', clamp(p(lt, D * .68, .4)));
    pop(t1, lt, D * .1, { scale: .6, dy: 20 }); pop(t2, lt, D * .74, { scale: .6, dy: 20 });
  };
};

// paso 1: leche a 40 ºC + levadura, 100 g de harina → una bolita que burbujea 30 min
ILL.prefermento = (box, o) => {
  const T = o.top || 780, svg = base(box, T);
  const B = bol(svg, 450, 360, 220);
  const leche = mk('ellipse', { cx: 0, cy: 40, rx: 200, ry: 50, fill: '#fbf5ea', opacity: 0 }, B.dentro);
  const bola = mk('g', { opacity: 0 }, B.dentro);
  mk('ellipse', { cx: 0, cy: -10, rx: 110, ry: 78, fill: MASA.cruda, stroke: '#c9a46c', 'stroke-width': 4 }, bola);
  const bur = [...Array(12)].map((_, i) => mk('circle', { cx: -80 + (i * 37) % 160, cy: -50 + (i * 23) % 70, r: 5 + (i % 3) * 3, fill: 'none', stroke: '#c9a46c', 'stroke-width': 2.5, opacity: 0 }, bola));
  const jarra = mk('g', {}, svg);
  jarra.innerHTML = `<path d="M-50,-80 L50,-80 L42,60 Q42,74 28,74 L-28,74 Q-42,74 -42,60Z" fill="rgba(240,248,250,.55)" stroke="#e4e9ec" stroke-width="5"/><path d="M-46,-20 L46,-20 L42,60 Q42,74 28,74 L-28,74 Q-42,74 -42,60Z" fill="#fbf5ea"/><path d="M50,-56 q34,8 30,42 q-4,30 -34,34" fill="none" stroke="#e4e9ec" stroke-width="9"/><path d="M-50,-80 l-18,-10" stroke="#e4e9ec" stroke-width="7" stroke-linecap="round"/>`;
  const chorro = mk('path', { d: 'M560,150 Q566,230 560,330', fill: 'none', stroke: '#fbf5ea', 'stroke-width': 12, 'stroke-linecap': 'round', opacity: 0 }, svg);
  const harina = [...Array(40)].map(() => ({ e: mk('circle', { r: 3 + rnd() * 3, fill: '#fffaf0', opacity: 0 }, svg), x: 380 + rnd() * 140, d: rnd() }));
  const levadura = mk('g', { opacity: 0 }, svg);
  levadura.innerHTML = `<rect x="-34" y="-24" width="68" height="48" rx="6" fill="#d9c08a" stroke="#8a6a32" stroke-width="3"/>`;
  const d1 = dial(svg, 110, 110, '40', 'ºC'), d2 = dial(svg, 790, 110, '30', 'min');
  return (lt, D, t) => {
    enter(svg, lt);
    const kj = eInOut(p(lt, D * .04, .5)) * (1 - eInOut(p(lt, D * .32, .4)));
    jarra.setAttribute('transform', `translate(${lerp(760, 650, kj)},${lerp(150, 110, kj)}) rotate(${lerp(0, -70, kj)})`);
    jarra.setAttribute('opacity', 1 - p(lt, D * .32, .4));
    chorro.setAttribute('opacity', lt > D * .1 && lt < D * .32 ? .9 : 0);
    leche.setAttribute('opacity', clamp(p(lt, D * .12, D * .2)) * (1 - p(lt, D * .55, .5)));
    d1(p(lt, D * .05, D * .3), eBack(p(lt, D * .03, .4)));
    const kl = p(lt, D * .3, .5); levadura.setAttribute('opacity', kl > 0 && kl < 1 ? 1 : 0); levadura.setAttribute('transform', `translate(450,${lerp(170, 330, eOut(kl))})`);
    harina.forEach(h => { const k = p(lt, D * .4 + h.d * D * .12, .5); h.e.setAttribute('cx', h.x); h.e.setAttribute('cy', lerp(150, 330, k)); h.e.setAttribute('opacity', k > 0 && k < 1 ? .95 : 0) });
    const kb = eBack(p(lt, D * .52, .5)); bola.setAttribute('opacity', clamp(kb * 2)); bola.setAttribute('transform', `scale(${.6 + .4 * kb + .03 * Math.sin(t * 3) * p(lt, D * .65, .5)})`);
    bur.forEach((c, i) => c.setAttribute('opacity', p(lt, D * .62 + i * .08, .3) * (.5 + .5 * Math.sin(t * 3 + i))));
    d2(p(lt, D * .6, D * .35), eBack(p(lt, D * .58, .4)));
  };
};

// paso 2: amasa; entran huevos, azúcar, azahar y cítricos; la mantequilla, al final; prueba del velo (fina y elástica)
ILL.amasa = (box, o) => {
  const T = o.top || 800, svg = base(box, T, 600);
  const tabla = mk('g', {}, svg);
  tabla.innerHTML = `<rect x="80" y="250" width="740" height="300" rx="40" fill="#b9874f" stroke="#7a5230" stroke-width="6"/><path d="M120,330 L780,330 M120,420 L780,420 M120,500 L780,500" stroke="#a5743f" stroke-width="4" opacity=".7"/>`;
  const masa = mk('ellipse', { cx: 450, cy: 400, rx: 170, ry: 92, fill: MASA.cruda, stroke: '#c9a46c', 'stroke-width': 4 }, svg);
  const pliegue = mk('path', { d: 'M330,400 q120,-50 240,0', fill: 'none', stroke: '#d9bd8a', 'stroke-width': 5, 'stroke-linecap': 'round' }, svg);
  const huevo = mk('g', { opacity: 0 }, svg); huevo.innerHTML = `<ellipse rx="40" ry="50" fill="#f7efe2" stroke="#cbbca6" stroke-width="3"/>`;
  const azuc = [...Array(30)].map(() => ({ e: mk('rect', { width: 7, height: 7, fill: '#fff', opacity: 0 }, svg), x: 330 + rnd() * 90, d: rnd() }));
  const zest = [...Array(26)].map((_, i) => ({ e: mk('rect', { width: 12, height: 4, rx: 2, fill: i % 2 ? '#f5a623' : '#f4e04d', opacity: 0 }, svg), x: 500 + rnd() * 100, d: rnd() }));
  const mant = mk('g', { opacity: 0 }, svg); mant.innerHTML = `<path d="M-50,-18 L20,-40 L60,-18 L-10,6Z" fill="#fff3b0" stroke="#c9a84a" stroke-width="3"/><path d="M-50,-18 L-10,6 L-10,40 L-50,16Z" fill="#f6dc6a" stroke="#c9a84a" stroke-width="3"/><path d="M-10,6 L60,-18 L60,16 L-10,40Z" fill="#ecd055" stroke="#c9a84a" stroke-width="3"/>`;
  const halo = mk('circle', { r: 70, fill: 'none', stroke: ORO, 'stroke-width': 6, opacity: 0 }, svg);
  // velo: la masa estirada deja pasar la luz
  const velo = mk('g', { opacity: 0 }, svg);
  velo.innerHTML = `<ellipse cx="0" cy="0" rx="110" ry="92" fill="#f8e7c6" stroke="#c9a46c" stroke-width="4"/><ellipse cx="6" cy="-4" rx="70" ry="56" fill="#fffaf0" opacity=".85"/><ellipse cx="-20" cy="-22" rx="18" ry="8" fill="#fff" opacity=".9"/>`;
  const d1 = dial(svg, 110, 100, '10', 'min');
  svg.insertAdjacentHTML('beforeend', okSVG);
  return (lt, D, t) => {
    enter(svg, lt);
    const ka = p(lt, D * .05, D * .8), sq = Math.sin(lt * 5) * (ka > 0 && ka < 1 ? 1 : 0);
    masa.setAttribute('rx', 170 + 26 * sq); masa.setAttribute('ry', 92 - 12 * sq); pliegue.setAttribute('transform', `translate(450,400) scale(${1 + .15 * sq},1) translate(-450,-400)`);
    const kh = p(lt, D * .14, .55); huevo.setAttribute('opacity', kh > 0 && kh < 1 ? 1 : 0); huevo.setAttribute('transform', `translate(330,${lerp(120, 360, eOut(kh))})`);
    azuc.forEach(a => { const k = p(lt, D * .22 + a.d * D * .08, .45); a.e.setAttribute('x', a.x); a.e.setAttribute('y', lerp(120, 360, k)); a.e.setAttribute('opacity', k > 0 && k < 1 ? 1 : 0) });
    zest.forEach(z => { const k = p(lt, D * .33 + z.d * D * .1, .45); z.e.setAttribute('x', z.x); z.e.setAttribute('y', lerp(120, 370, k)); z.e.setAttribute('opacity', k > 0 && k < 1 ? 1 : 0) });
    const km = p(lt, D * .68, .6); mant.setAttribute('opacity', km > 0 && km < 1 ? 1 : 0); mant.setAttribute('transform', `translate(560,${lerp(120, 360, eOut(km))})`);
    halo.setAttribute('transform', `translate(560,${lerp(120, 360, eOut(km))})`); halo.setAttribute('opacity', km > 0 && km < 1 ? .5 + .4 * Math.sin(t * 8) : 0);
    d1(p(lt, D * .05, D * .7), eBack(p(lt, D * .03, .4)));
    const kv = eBack(p(lt, D * .84, .5)); velo.setAttribute('opacity', clamp(kv * 2)); velo.setAttribute('transform', `translate(760,150) scale(${.5 + .5 * kv})`);
    okAnim(svg, lt, D * .92, 820, 250, .55);
  };
};

// paso 3: tapada, dobla en 2–3 h; luego a la nevera toda la noche
ILL.levado = (box, o) => {
  const T = o.top || 780, svg = base(box, T);
  const N = nevera(svg, 640, 300, 330, 470);
  const B2 = bol(N.dentro, 0, 30, 190 * .62); cupula(B2.dentro, 190 * .62)(1, .7); B2.g.setAttribute('opacity', 0);
  mk('path', { d: 'M-124,-6 Q0,-40 124,-6 L118,18 Q0,-12 -118,18Z', fill: '#e0587f', opacity: .9, transform: `translate(0,${-140 * .62})` }, B2.delante);
  const B = bol(svg, 300, 400, 190); const cup = cupula(B.dentro, 190);
  const trapo = mk('path', { d: 'M-200,-6 Q0,-60 200,-6 L190,30 Q0,-20 -190,30Z', fill: '#e0587f', opacity: .9 }, B.delante);
  const d1 = dial(svg, 110, 90, '2–3', 'h', 54);
  const moon = luna(svg, 840, 60, 34); moon.setAttribute('opacity', 0);
  return (lt, D, t) => {
    enter(svg, lt);
    const kr = eInOut(p(lt, D * .08, D * .42)); cup(kr, .7);
    trapo.setAttribute('transform', `translate(0,${-lerp(60, 140, kr)})`);
    d1(p(lt, D * .08, D * .42), eBack(p(lt, D * .05, .4)));
    // la puerta se abre, el bol entra en la nevera y la puerta se cierra
    const ko = eInOut(p(lt, D * .5, .3)), km = eInOut(p(lt, D * .56, .7)), kc = eInOut(p(lt, D * .56 + .75, .4));
    N.door(ko * (1 - kc));
    B.g.setAttribute('transform', `translate(${lerp(300, 640, km)},${lerp(400, 330, km)}) scale(${lerp(1, .62, km)})`);
    B.g.setAttribute('opacity', km < 1 ? 1 : 0); B2.g.setAttribute('opacity', km >= 1 ? 1 : 0);
    moon.setAttribute('opacity', clamp(p(lt, D * .75, .4)));
  };
};

// paso 4: fuera 1 h antes; bola → agujero → anillo bien abierto
ILL.forma = (box, o) => {
  const T = o.top || 780, svg = base(box, T);
  bandeja(svg, 450, 380, 780, 330);
  const R = roscon(svg, 450, 350, .92); R.bake(0); R.h = 50;
  const dedo = mk('g', { opacity: 0 }, svg);
  dedo.innerHTML = `<rect x="-26" y="-150" width="52" height="150" rx="26" fill="#f2c7a6" stroke="#9a6a4a" stroke-width="4"/><path d="M-18,-128 q18,-14 36,0 l0,10 q-18,10 -36,0Z" fill="#fbe4d4" stroke="#c99a7a" stroke-width="3"/>`;
  const fl = mk('g', { fill: 'none', stroke: ORO, 'stroke-width': 10, 'stroke-linecap': 'round', opacity: 0 }, svg);
  fl.innerHTML = `<path d="M330,350 l-60,0 m16,-16 l-16,16 l16,16"/><path d="M570,350 l60,0 m-16,-16 l16,16 l-16,16"/>`;
  const d1 = dial(svg, 110, 90, '1 h', null, 64);
  svg.insertAdjacentHTML('beforeend', okSVG);
  return (lt, D, t) => {
    enter(svg, lt);
    d1(p(lt, D * .03, D * .3), eBack(p(lt, D * .02, .4)));
    const kb = eInOut(p(lt, D * .38, D * .4));
    // de bola (anillo estrecho y alto) a anillo ancho
    const sx = lerp(.5, .92, kb), sy = lerp(.62, .92, kb); R.at(450, 350, sx, sy); R.hole(lerp(0, .44, eOut(p(lt, D * .42, D * .4))));
    const kd = p(lt, D * .36, .5) * (1 - p(lt, D * .5, .4)); dedo.setAttribute('opacity', clamp(kd * 3)); dedo.setAttribute('transform', `translate(450,${lerp(200, 330, eOut(p(lt, D * .36, .5)))})`);
    fl.setAttribute('opacity', clamp(p(lt, D * .55, .3)) * (1 - p(lt, D * .82, .3)));
    okAnim(svg, lt, D * .84, 800, 520, .6);
  };
};

// paso 5: segundo levado (unas 2 h), huevo con brocha, jengibre confitado y azúcar
ILL.segundo = (box, o) => {
  const T = o.top || 780, svg = base(box, T);
  bandeja(svg, 450, 380, 780, 330);
  const R = roscon(svg, 450, 350, .9); R.bake(0); R.h = 44; R.hole(.42);
  const brocha = mk('g', { opacity: 0 }, svg);
  brocha.innerHTML = `<rect x="-8" y="-190" width="16" height="120" rx="8" fill="#a06a3a"/><rect x="-24" y="-74" width="48" height="20" rx="4" fill="#c9cfd4"/><path d="M-26,-56 L26,-56 L22,0 L-22,0Z" fill="#f6d36a"/>`;
  const azuc = [...Array(30)].map(() => ({ e: mk('circle', { r: 4, fill: '#fff', opacity: 0 }, svg), x: 250 + rnd() * 400, d: rnd() }));
  const d1 = dial(svg, 110, 90, '2', 'h');
  return (lt, D, t) => {
    enter(svg, lt);
    const kp = eInOut(p(lt, D * .05, D * .35)); R.h = lerp(44, 66, kp); const s = lerp(.86, .96, kp); R.at(450, 350 - 10 * kp, s, s); R.geo();
    d1(p(lt, D * .05, D * .35), eBack(p(lt, D * .03, .4)));
    const kb = p(lt, D * .4, D * .22); brocha.setAttribute('opacity', kb > 0 && kb < 1 ? 1 : 0);
    brocha.setAttribute('transform', `translate(${lerp(230, 670, kb)},${300 + 30 * Math.sin(kb * 9)}) rotate(-20)`);
    R.shine(clamp(kb) * .7); R.bake(.12 * clamp(kb));
    R.ginger(clamp(p(lt, D * .66, D * .16)), 160);
    azuc.forEach(a => { const k = p(lt, D * .8 + a.d * D * .08, .4); a.e.setAttribute('cx', a.x); a.e.setAttribute('cy', lerp(150, 330, k)); a.e.setAttribute('opacity', k > 0 && k < 1 ? 1 : 0) });
    R.sugar(clamp(p(lt, D * .84, D * .12)));
  };
};

// paso 6: 10 min a 200 ºC y 15–20 min a 180 ºC: se dora; después, a enfriar
ILL.horno = (box, o) => {
  const T = o.top || 780, svg = base(box, T);
  const H = horno(svg, 380, 300, 680, 540);
  const R = roscon(H.content, 380, 330, .82); R.bake(.1); R.shine(.6); R.ginger(1); R.sugar(1);
  const d1 = dial(svg, 820, 90, '200', 'ºC'), d2 = dial(svg, 820, 300, '10', 'min');
  const d3 = dial(svg, 820, 90, '180', 'ºC'), d4 = dial(svg, 820, 300, '15–20', 'min', 42);
  const st = vapor(mk('g', {}, svg), 3);
  svg.insertAdjacentHTML('beforeend', okSVG);
  return (lt, D, t) => {
    enter(svg, lt);
    H.heat(lt < D * .36 ? 1 : .8, t);
    R.bake(.1 + .9 * eInOut(p(lt, D * .1, D * .7)));
    const a1 = eBack(p(lt, D * .04, .4)) * (1 - p(lt, D * .32, .25)), a2 = eBack(p(lt, D * .36, .4));
    d1(p(lt, D * .05, D * .35), a1); d2(p(lt, D * .05, D * .35), a1);
    d3(p(lt, D * .38, D * .35), lt > D * .36 ? a2 : 0); d4(p(lt, D * .38, D * .35), lt > D * .36 ? a2 : 0);
    vaporAnim(st, t, 300, 80, 200, 120, clamp(p(lt, D * .3, .6)) * .9);
    okAnim(svg, lt, D * .86, 820, 500, .6);
  };
};

// paso 7: chantilly: nata fría montada con azúcar glas; al final, guayaba, jengibre rallado y una pizca de chile
ILL.chantilly = (box, o) => {
  const T = o.top || 800, svg = base(box, T, 600);
  const B = bol(svg, 400, 380, 230);
  const crema = mk('path', { fill: NATA, stroke: '#e6d9cc', 'stroke-width': 4 }, B.dentro);
  const vetas = mk('g', { fill: 'none', stroke: '#ff7fa0', 'stroke-width': 9, 'stroke-linecap': 'round', opacity: 0 }, B.dentro);
  vetas.innerHTML = `<path d="M-140,-30 q60,-40 120,0 t120,0"/><path d="M-100,10 q50,-30 100,0 t100,0"/>`;
  const varillas = mk('g', { opacity: 0 }, svg);
  varillas.innerHTML = `<rect x="-10" y="-230" width="20" height="110" rx="10" fill="#4a3a48"/>` + [-30, -12, 12, 30].map(x => `<path d="M0,-120 C${x * 2},-80 ${x * 1.6},-10 0,0" fill="none" stroke="#cfd5da" stroke-width="5"/>`).join('');
  const cuenco = mk('g', { opacity: 0 }, svg); cuenco.innerHTML = `<path d="M-60,0 Q-56,40 0,44 Q56,40 60,0Z" fill="#fff" stroke="#c9bcb4" stroke-width="4"/><ellipse rx="60" ry="16" fill="#ff8fab" stroke="#c9bcb4" stroke-width="4"/>`;
  const chorro = mk('path', { d: 'M640,190 Q610,250 540,320', fill: 'none', stroke: '#ff8fab', 'stroke-width': 16, 'stroke-linecap': 'round', opacity: 0 }, svg);
  const raiz = jengibreRaiz(svg, 820, 470, .7); raiz.setAttribute('opacity', 0);
  const ginger = [...Array(16)].map(() => ({ e: mk('rect', { width: 8, height: 5, rx: 2, fill: '#e9c27a', opacity: 0 }, svg), x: 340 + rnd() * 60, d: rnd() }));
  const ch = chile(svg, 120, 150, .8, 20); ch.setAttribute('opacity', 0);
  const pizca = [...Array(14)].map(() => ({ e: mk('circle', { r: 3, fill: '#d8262e', opacity: 0 }, svg), x: 430 + rnd() * 40, d: rnd() }));
  return (lt, D, t) => {
    enter(svg, lt);
    // la nata sube a picos mientras baten las varillas
    const km = eInOut(p(lt, D * .05, D * .45)), r = 230;
    let dd = `M${-r},40`; for (let k = 0; k <= 12; k++) { const x = -r + k * r / 6, pk = (k % 2 ? 1 : .6) * lerp(10, 110, km) * (1 - Math.abs(k - 6) / 9);
      dd += ` Q${x - r / 12},${30 - pk} ${x},${40 - pk * .6}` } dd += ` L${r},200 L${-r},200Z`;
    crema.setAttribute('d', dd); crema.setAttribute('fill', hexMix(NATA, '#ffc2d2', eInOut(p(lt, D * .56, D * .2))));
    const kv = p(lt, D * .05, D * .45); varillas.setAttribute('opacity', kv > 0 && kv < 1 ? 1 : 0);
    varillas.setAttribute('transform', `translate(${400 + 70 * Math.sin(lt * 9)},${300 + 10 * Math.cos(lt * 9)}) rotate(${12 * Math.sin(lt * 9)})`);
    const kc = clamp(p(lt, D * .45, .3)) * (1 - p(lt, D * .72, .3)); cuenco.setAttribute('opacity', kc); cuenco.setAttribute('transform', `translate(700,160) rotate(${lerp(0, -40, eInOut(p(lt, D * .5, .4)))})`);
    chorro.setAttribute('opacity', lt > D * .53 && lt < D * .66 ? .9 : 0);
    vetas.setAttribute('opacity', clamp(p(lt, D * .56, .4)) * .8);
    raiz.setAttribute('opacity', clamp(p(lt, D * .6, .3)));
    ginger.forEach(g => { const k = p(lt, D * .63 + g.d * D * .08, .4); g.e.setAttribute('x', g.x); g.e.setAttribute('y', lerp(170, 330, k)); g.e.setAttribute('opacity', k > 0 && k < 1 ? 1 : 0) });
    ch.setAttribute('opacity', clamp(p(lt, D * .74, .3)));
    pizca.forEach(g => { const k = p(lt, D * .77 + g.d * D * .06, .4); g.e.setAttribute('cx', g.x); g.e.setAttribute('cy', lerp(180, 320, k)); g.e.setAttribute('opacity', k > 0 && k < 1 ? 1 : 0) });
  };
};

// paso 8: córtalo en horizontal, rellena de chantilly y ralla lima por encima
ILL.rellena = (box, o) => {
  const T = o.top || 800, svg = base(box, T, 600);
  plato(svg, 450, 380, 420, 160);
  const R = roscon(svg, 450, 330, 1.05); R.bake(1); R.shine(.7); R.ginger(1); R.sugar(1);
  const cuchillo = mk('g', { opacity: 0 }, svg);
  cuchillo.innerHTML = `<path d="M0,-12 L230,-12 Q260,0 230,12 L0,12Z" fill="#dfe4e8" stroke="#7d868c" stroke-width="3"/><rect x="-120" y="-16" width="124" height="32" rx="12" fill="#3a2a30"/>`;
  const manga = mk('g', { opacity: 0 }, svg);
  manga.innerHTML = `<path d="M-60,-150 L60,-150 L12,0 L-12,0Z" fill="#fff" stroke="#d9c8cf" stroke-width="4"/><path d="M-40,-110 L40,-110 L12,-20 L-12,-20Z" fill="#ffb3c6"/>`;
  const lim = limaFruta(svg, 0, 0, .9); lim.setAttribute('opacity', 0);
  const rall = rallador(svg);
  svg.insertAdjacentHTML('beforeend', okSVG);
  return (lt, D, t) => {
    enter(svg, lt);
    const kk = p(lt, D * .06, D * .22); cuchillo.setAttribute('opacity', kk > 0 && kk < 1 ? 1 : 0);
    cuchillo.setAttribute('transform', `translate(${lerp(820, 100, eInOut(kk))},${330 + 38})`);
    const kl = eInOut(p(lt, D * .2, .5)) * (1 - eInOut(p(lt, D * .42, .45)));
    R.lift = 90 * kl + 16 * clamp(p(lt, D * .3, .3)); R.geo();
    R.cream(clamp(p(lt, D * .26, D * .16)));
    const km = p(lt, D * .24, D * .2); manga.setAttribute('opacity', km > 0 && km < 1 ? 1 : 0);
    manga.setAttribute('transform', `translate(${450 + 260 * Math.cos(km * 5.5)},${300 - 20 + 40 * Math.sin(km * 5.5) - 40})`);
    const kz = p(lt, D * .48, D * .18); rall.setAttribute('opacity', kz > 0 && kz < 1 ? 1 : 0); rall.setAttribute('transform', `translate(${lerp(300, 600, kz)},${140}) rotate(-20)`);
    lim.setAttribute('opacity', kz > 0 && kz < 1 ? 1 : 0); lim.setAttribute('transform', `translate(${lerp(300, 600, kz) + 60},${120 + 20 * Math.sin(lt * 14)}) scale(.7)`);
    R.lime(clamp(p(lt, D * .5, D * .16)));
    okAnim(svg, lt, D * .8, 820, 520, .6);
  };
};
