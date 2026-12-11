// Día 24 · Canelones de Sant Esteve, VERSIÓN JUBANY (bechamel con cebolla de Nandu Jubany) — copia del custom.js del día 24 con la firma en la portada y el paso de la bechamel nuevo (ILL.bechamelJ).
// Día 24 · Canelones de Sant Esteve — ilustraciones y fondo propios. Cierra la serie y enlaza con el día 1 (la carn d'olla).
// Mismo formato largo que los días 7–10 (y el 19, 21, 23): escenas estándar del motor.
// Regla de esta pieza: ninguna animación (vapor, chorros, cucharas, placas, carnes) pasa por encima de un texto:
// todo nace y muere dentro de la caja de la ilustración, por debajo de títulos y chips; las etiquetas quedan fuera de su camino.
// Nada queda aparcado fuera de cuadro: lo que entra lo hace desde dentro de la caja (x 90–990) y con opacidad.
// Helpers de engine.html: mk, div, pop, p, lerp, eBack, eOut, eInOut, rnd, hexMix, steamD, clamp, uid…

const CREMA = '#FBF3E2', TINTA = '#16301f', ORO = '#F2C14E', ORO2 = '#c98a1e';
const BECH = '#f7ecd0', PASTA_A = '#fbe9bd', PASTA_B = '#d9ac62';
const CARNE = '#c48f6c', CARNE2 = '#9a6446';

// ---- fondo: luces cálidas desenfocadas, como guirnaldas de una sobremesa (lejos de los bordes) ----
const DECO = document.getElementById('deco');
const luces = [...Array(9)].map((_, i) => { const s = 150 + rnd() * 110, c = ['#F2C14E', '#e2683c', '#f7dfa6'][i % 3];
  return { d: div('luzSE', null, `width:${s}px;height:${s}px;background:${c}`, DECO), x: 260 + rnd() * 560, y: 300 + rnd() * 1320, s, ph: rnd() * 6.28 } });
window.ON_RENDER = t => { for (const l of luces) {
  l.d.style.transform = `translate(${l.x - l.s / 2 + Math.sin(t * .2 + l.ph) * 28}px,${l.y - l.s / 2 + Math.cos(t * .17 + l.ph) * 22}px)`;
  l.d.style.opacity = .06 + .035 * Math.sin(t * .9 + l.ph) } };

const tagSE = (box, emo, txt, style, cls = '') => div('tagse ' + cls, (emo ? `<span class="emo">${emo}</span>` : '') + txt, style + ';opacity:0', box);
const tagAnim = (tg, lt, at) => { const k = eBack(p(lt, at, .4)); tg.style.opacity = clamp(p(lt, at, .2)); tg.style.transform = `scale(${lerp(.6, 1, k)})` };
const enter = (svg, lt) => { svg.style.opacity = clamp(p(lt, 0, .2)); svg.style.transform = `translateY(${(1 - eBack(p(lt, 0, .5))) * 70}px)` };
const base = (box, T, h = 620) => { box.innerHTML = `<svg viewBox="0 0 900 ${h}" style="position:absolute;left:90px;top:${T}px;width:900px;height:${h}px;overflow:visible"></svg>`; return box.firstChild };
const vapor = (parent, n) => [...Array(n)].map(() => mk('path', { fill: 'none', stroke: '#fff6e6', 'stroke-linecap': 'round' }, parent));
const vaporAnim = (st, t, x0, dx, b, h, k = 1) => st.forEach((pp, i) => { pp.setAttribute('d', steamD(x0 + i * dx, b, i, t, h)); pp.setAttribute('opacity', (.14 + .06 * Math.sin(t * 1.3 + i)) * k); pp.setAttribute('stroke-width', 12 + i * 3) });

// ---- FUENTE DE BARRO rectangular, en tres cuartos, con N canelones; capas: bechamel debajo, encima, queso y gratinado ----
function fuente(parent, cx, cy, W = 640, H = 330, n = 6) {
  const id = ++uid, g = mk('g', { transform: `translate(${cx},${cy})` }, parent);
  const iw = W - 60, ih = H - 56, x0 = -W / 2 + 30, y0 = -H / 2 + 28;
  const d = mk('defs', {}, g);
  d.innerHTML = `<linearGradient id="fb${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9824b"/><stop offset="1" stop-color="#8e3d1a"/></linearGradient>
  <linearGradient id="tp${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${PASTA_A}"/><stop offset=".55" stop-color="#ecc985"/><stop offset="1" stop-color="${PASTA_B}"/></linearGradient>
  <clipPath id="fc${id}"><rect x="${x0}" y="${y0}" width="${iw}" height="${ih}" rx="26"/></clipPath>
  <clipPath id="bc${id}"><rect class="bcr" x="${x0}" y="${y0 - 10}" width="0" height="${ih + 20}"/></clipPath>`;
  mk('rect', { x: -W / 2 - 8, y: -H / 2 + 30, width: W + 16, height: H + 8, rx: 52, fill: 'rgba(0,0,0,.35)' }, g);
  mk('rect', { x: -W / 2, y: -H / 2 + 20, width: W, height: H, rx: 48, fill: '#6e2c10' }, g);
  mk('rect', { x: -W / 2, y: -H / 2, width: W, height: H, rx: 48, fill: `url(#fb${id})` }, g);
  mk('rect', { x: -W / 2 + 12, y: -H / 2 + 8, width: W - 24, height: 14, rx: 7, fill: '#f0a274', opacity: .45 }, g);
  mk('rect', { x: x0, y: y0, width: iw, height: ih, rx: 26, fill: '#5a230c' }, g);
  const inner = mk('g', { 'clip-path': `url(#fc${id})` }, g);
  const capa = mk('rect', { x: x0, y: y0, width: iw, height: ih, fill: BECH, opacity: 0 }, inner);
  const th = (ih - 16) / n;
  const tubes = [...Array(n)].map((_, i) => { const y = y0 + 8 + i * th, t = mk('g', {}, inner);
    mk('rect', { x: x0 + 24, y: y + 4, width: iw - 48, height: th - 10, rx: (th - 10) / 2, fill: `url(#tp${id})`, stroke: '#b88a45', 'stroke-width': 3 }, t);
    mk('path', { d: `M${x0 + 50},${y + 4 + (th - 10) * .3} L${x0 + iw - 50},${y + 4 + (th - 10) * .3}`, stroke: '#fff8e0', 'stroke-width': 5, 'stroke-linecap': 'round', opacity: .6 }, t);
    mk('ellipse', { cx: x0 + 24 + (th - 10) * .35, cy: y + 4 + (th - 10) / 2, rx: (th - 10) * .22, ry: (th - 10) * .32, fill: CARNE2 }, t);
    return t });
  const cover = mk('g', { 'clip-path': `url(#bc${id})` }, inner);
  mk('rect', { x: x0, y: y0, width: iw, height: ih, fill: BECH }, cover);
  tubes.forEach((_, i) => { const y = y0 + 8 + i * th; mk('rect', { x: x0 + 30, y: y + 8, width: iw - 60, height: th * .38, rx: th * .19, fill: '#fffaf0', opacity: .55 }, cover) });
  const cheese = mk('g', { opacity: 0 }, inner);
  for (let k = 0; k < 90; k++) mk('rect', { x: x0 + 10 + rnd() * (iw - 20), y: y0 + 8 + rnd() * (ih - 16), width: 14 + rnd() * 10, height: 5, rx: 2.5, fill: '#fff2a8', transform: `rotate(${rnd() * 180})`, 'transform-origin': 'center' }, cheese);
  const gratin = mk('g', { opacity: 0 }, inner);
  for (let k = 0; k < 55; k++) { const x = x0 + 20 + rnd() * (iw - 40), y = y0 + 12 + rnd() * (ih - 24), r = 10 + rnd() * 24;
    mk('ellipse', { cx: x, cy: y, rx: r, ry: r * .62, fill: hexMix('#e8b158', '#9c5a1a', rnd()), opacity: .55 + rnd() * .4 }, gratin) }
  const ridges = mk('g', { opacity: 0 }, inner); // surcos entre canelones: que se lean los rollos bajo el gratinado
  tubes.forEach((_, i) => { const y = y0 + 8 + i * th; if (i) mk('path', { d: `M${x0 + 24},${y + 2} L${x0 + iw - 24},${y + 2}`, stroke: '#7a4212', 'stroke-width': 7, 'stroke-linecap': 'round', opacity: .55 }, ridges);
    mk('path', { d: `M${x0 + 60},${y + th * .32} L${x0 + iw - 60},${y + th * .32}`, stroke: '#fff3d0', 'stroke-width': 6, 'stroke-linecap': 'round', opacity: .35 }, ridges) });
  const bubbles = [...Array(14)].map(() => ({ c: mk('circle', { cx: x0 + 30 + rnd() * (iw - 60), cy: y0 + 20 + rnd() * (ih - 40), r: 0, fill: 'none', stroke: '#fff6dc', 'stroke-width': 3 }, inner), ph: rnd(), sp: .5 + rnd() * .6 }));
  const bcr = d.querySelector('.bcr');
  return { g, tubes, capa, cheese, gratin, ridges, bubbles, iw, ih, x0, y0, th,
    cover(k) { bcr.setAttribute('width', (iw * clamp(k)).toFixed(1)) },
    bub(t, k) { bubbles.forEach(b => { const ph = (t * b.sp + b.ph) % 1; b.c.setAttribute('r', k > 0 ? 3 + ph * 10 : 0); b.c.setAttribute('opacity', (1 - ph) * .7 * k) }) } };
}

// ---- carnes de la escudella (cocidas): jarrete con su hueso, muslo de gallina y pilota ----
function jarrete(parent, s = 1) { const g = mk('g', {}, parent), i = mk('g', { transform: `scale(${s})` }, g);
  i.innerHTML = `<g class="carne"><ellipse rx="70" ry="52" fill="${CARNE}" stroke="${CARNE2}" stroke-width="5"/><path d="M-50,-12 q30,-20 60,-4 M-40,18 q34,-10 70,8" fill="none" stroke="#b07a58" stroke-width="5" stroke-linecap="round"/></g>
  <g class="hueso"><circle cx="18" cy="-4" r="22" fill="#f4ead6" stroke="#cdbb98" stroke-width="5"/><circle cx="18" cy="-4" r="9" fill="#b9956a"/></g>`; return g }
function muslo(parent, s = 1) { const g = mk('g', {}, parent), i = mk('g', { transform: `scale(${s})` }, g);
  i.innerHTML = `<rect x="22" y="-9" width="70" height="18" rx="9" fill="#f4ead6" stroke="#cdbb98" stroke-width="4"/><circle cx="92" cy="-12" r="13" fill="#f4ead6" stroke="#cdbb98" stroke-width="4"/><circle cx="92" cy="12" r="13" fill="#f4ead6" stroke="#cdbb98" stroke-width="4"/>
  <path d="M-70,0 C-70,-50 -10,-56 34,-14 L34,14 C-10,56 -70,50 -70,0Z" fill="#e6c59a" stroke="#b98d5c" stroke-width="5"/><path class="piel" d="M-58,-20 q30,-26 70,-4" fill="none" stroke="#f6e2b0" stroke-width="9" stroke-linecap="round"/>`; return g }
function pilota(parent, s = 1) { const g = mk('g', {}, parent), i = mk('g', { transform: `scale(${s})` }, g);
  let h = `<ellipse rx="72" ry="44" fill="#a7745a" stroke="#7a4c34" stroke-width="5"/><ellipse cx="-16" cy="-16" rx="30" ry="9" fill="#c9987a" opacity=".7"/>`;
  for (let k = 0; k < 10; k++) h += `<ellipse cx="${(rnd() - .5) * 100}" cy="${(rnd() - .5) * 56}" rx="5" ry="3" fill="#4f7a3a"/>`;
  i.innerHTML = h; return g }

// ---- OLLA (la de la escudella del día 1 / la de cocer las placas) ----
function olla(parent, cx, cy, w = 300, h = 220, agua = '#e3b866') {
  const g = mk('g', { transform: `translate(${cx},${cy})` }, parent);
  mk('ellipse', { cx: 0, cy: h + 14, rx: w / 2 + 20, ry: 26, fill: 'rgba(0,0,0,.3)' }, g);
  mk('rect', { x: -w / 2 - 30, y: 40, width: 40, height: 22, rx: 10, fill: '#5d6b73' }, g); mk('rect', { x: w / 2 - 10, y: 40, width: 40, height: 22, rx: 10, fill: '#5d6b73' }, g);
  mk('path', { d: `M${-w / 2},0 L${-w / 2},${h - 20} Q${-w / 2},${h + 14} 0,${h + 14} Q${w / 2},${h + 14} ${w / 2},${h - 20} L${w / 2},0Z`, fill: '#8e9ca4', stroke: '#5d6b73', 'stroke-width': 6 }, g);
  mk('rect', { x: -w / 2 + 24, y: 30, width: 18, height: h - 60, rx: 9, fill: '#c3ced4', opacity: .6 }, g);
  mk('ellipse', { rx: w / 2, ry: 34, fill: '#5d6b73' }, g);
  const sup = mk('ellipse', { rx: w / 2 - 10, ry: 26, cy: 4, fill: agua }, g);
  const top = mk('g', {}, g);
  return { g, sup, top };
}

// ---- SARTÉN en tres cuartos, con su contenido recortado al fondo ----
function sarten(parent, cx, cy, rx = 300, ry = 165) {
  const id = ++uid, g = mk('g', { transform: `translate(${cx},${cy})` }, parent);
  mk('defs', {}, g).innerHTML = `<clipPath id="sc${id}"><ellipse rx="${rx - 26}" ry="${ry - 20}"/></clipPath>`;
  mk('rect', { x: rx - 20, y: -16, width: 250, height: 32, rx: 16, fill: '#3b2b22', transform: 'rotate(-8)' }, g);
  mk('ellipse', { cy: 26, rx: rx + 10, ry: ry + 6, fill: 'rgba(0,0,0,.35)' }, g);
  mk('ellipse', { cy: 16, rx, ry, fill: '#2a2f33' }, g);
  mk('ellipse', { rx, ry, fill: '#4b5359' }, g);
  mk('ellipse', { rx: rx - 26, ry: ry - 20, fill: '#262a2d' }, g);
  const in_ = mk('g', { 'clip-path': `url(#sc${id})` }, g);
  return { g, in: in_, rx, ry };
}
function llamas(parent, cx, cy, n = 5, w = 320) {
  return [...Array(n)].map((_, i) => { const f = mk('path', { fill: i % 2 ? '#f5a142' : '#5aa8e6', opacity: .9 }, parent); return { f, x: cx - w / 2 + i * w / (n - 1), y: cy } }) }
const llamasAnim = (L, t, k = 1) => L.forEach((l, i) => { const h = (22 + 8 * Math.sin(t * 9 + i * 1.7)) * k; l.f.setAttribute('d', `M${l.x - 12},${l.y} Q${l.x},${l.y - h * 2} ${l.x + 12},${l.y}Z`) });
function cuchara(parent) { const g = mk('g', { opacity: 0 }, parent);
  g.innerHTML = `<rect x="-8" y="-230" width="16" height="200" rx="8" fill="#b98a55" stroke="#7e5a33" stroke-width="3"/><ellipse cy="-14" rx="34" ry="44" fill="#c99a62" stroke="#7e5a33" stroke-width="4"/>`; return g }

// =============================== ILUSTRACIONES ===============================

// Portada: la fuente gratinada, completa desde el fotograma 0, con vapor y burbujas
ILL.portada = (box, o) => {
  const svg = base(box, o.top || 800, 640); svg.style.transformOrigin = '50% 55%';
  const st = vapor(mk('g', {}, svg), 4);
  const F = fuente(svg, 450, 340, 830, 430, 7);
  F.capa.setAttribute('opacity', 1); F.cover(1); F.gratin.setAttribute('opacity', 1); F.ridges.setAttribute('opacity', 1);
  if (o.firma) div('a c', o.firma, `top:${(o.top || 800) - 72}px;font:600 34px Inter;color:#F7DFA6`, box); // texto quieto: nada pasa por encima
  const gl = [[-260, -120], [-60, -150], [150, -110], [260, -40], [-180, 40], [40, 90]].map(([x, y]) => mk('ellipse', { cx: x, cy: y, rx: 26, ry: 6, fill: '#fff', opacity: .4 }, F.g));
  // sobre la fuente, una ramita de perejil para el plato de fiesta (dentro de la caja)
  return (lt, D, t) => {
    svg.style.opacity = 1; svg.style.transform = `scale(${lerp(1, 1.05, p(lt, 0, 8))})`;
    vaporAnim(st, t, 240, 140, 150, 140);
    F.bub(t, 1);
    gl.forEach((g, i) => g.setAttribute('opacity', .12 + .4 * Math.abs(Math.sin(t * 1.7 + i * 1.3))));
  };
};

// Truco: la olla del día 1 suelta su carne: jarrete, gallina y pilota
ILL.truco = (box, o) => {
  const T = o.top || 700, svg = base(box, T);
  const O = olla(svg, 450, 150, 280, 190);
  const st = vapor(mk('g', {}, svg), 3);
  const items = [jarrete(svg, 1.45), muslo(svg, 1.3), pilota(svg, 1.45)];
  const dest = [[170, 395], [430, 395], [740, 395]];
  const tags = [['jarrete', 170, 100], ['gallina', 440, 100], ['pilota', 740, 88]].map(([n, x, w]) => tagSE(box, '', n, `left:${90 + x - w}px;top:${T + 515}px`, 'off'));
  const dia = tagSE(box, '🍲', 'Día 1', `left:${90 + 640}px;top:${T + 180}px`);
  return (lt, D, t) => {
    enter(svg, lt);
    vaporAnim(st, t, 380, 70, 120, 130);
    tagAnim(dia, lt, .3);
    items.forEach((g, i) => { const at = D * .18 + i * D * .11, k = eInOut(p(lt, at, .7));
      const x = lerp(450, dest[i][0], k), y = lerp(160, dest[i][1], k) - Math.sin(k * Math.PI) * 120 + (k >= 1 ? 4 * Math.sin(t * 2 + i) : 0);
      g.setAttribute('transform', `translate(${x},${y}) rotate(${(1 - k) * -40})`); g.setAttribute('opacity', lt > at ? clamp(p(lt, at, .15)) : 0);
      tagAnim(tags[i], lt, at + .75) });
  };
};

// Paso 1: limpia la carne — el hueso fuera, la carne desmigada; dial de 500 g
function dial(g, x, y, big, small, fs) {
  const G = mk('g', {}, g);
  mk('circle', { r: 96, fill: CREMA, stroke: TINTA, 'stroke-width': 7 }, G);
  mk('circle', { r: 78, fill: 'none', stroke: 'rgba(22,48,31,.12)', 'stroke-width': 12 }, G);
  const arc = mk('circle', { r: 78, fill: 'none', stroke: ORO2, 'stroke-width': 12, 'stroke-linecap': 'round', transform: 'rotate(-90)' }, G);
  const tb = mk('text', { y: small ? 6 : 20, 'text-anchor': 'middle', style: `font:800 ${fs || (big.length > 3 ? 48 : 60)}px Inter;fill:${TINTA};letter-spacing:-1px` }, G); tb.textContent = big;
  if (small) { const ts = mk('text', { y: 46, 'text-anchor': 'middle', style: `font:800 30px Inter;fill:${ORO2}` }, G); ts.textContent = small }
  G.setAttribute('opacity', 0);
  return (k, sc) => { arc.setAttribute('stroke-dasharray', `${(490 * clamp(k)).toFixed(1)} 490`); G.setAttribute('transform', `translate(${x},${y}) scale(${sc})`); G.setAttribute('opacity', clamp(sc * 2)) };
}
ILL.limpia = (box, o) => {
  const T = o.top || 760, svg = base(box, T);
  const tabla = mk('g', {}, svg);
  tabla.innerHTML = `<rect x="40" y="200" width="600" height="380" rx="40" fill="#b9874f" stroke="#7a5230" stroke-width="6"/><path d="M80,290 L600,290 M80,390 L600,390 M80,490 L600,490" stroke="#a5743f" stroke-width="4" opacity=".7"/>`;
  const bol = mk('g', {}, svg); bol.innerHTML = `<ellipse cx="560" cy="110" rx="110" ry="34" fill="#e9e2d2" stroke="#a89f8c" stroke-width="5"/><ellipse cx="560" cy="104" rx="84" ry="20" fill="#cfc6b2"/>`;
  const J = jarrete(svg, 1.5), hueso = J.querySelector('.hueso');
  const M = muslo(svg, 1.15), piel = M.querySelector('.piel');
  const migas = [...Array(48)].map(() => ({ e: mk('rect', { width: 44 + rnd() * 30, height: 18 + rnd() * 10, rx: 8, fill: hexMix(CARNE, '#e6c59a', rnd()), stroke: CARNE2, 'stroke-width': 2, opacity: 0 }, svg), x: 150 + rnd() * 360, y: 300 + rnd() * 200, r: rnd() * 180, d: rnd() }));
  const cuchillo = mk('g', { opacity: 0 }, svg);
  cuchillo.innerHTML = `<path d="M0,0 L150,-10 Q170,0 150,14 L0,14Z" fill="#dfe6ea" stroke="#8b979e" stroke-width="3"/><rect x="-90" y="-2" width="92" height="20" rx="8" fill="#3b2b22"/>`;
  const d1 = dial(svg, 770, 420, '500', 'g');
  return (lt, D, t) => {
    enter(svg, lt);
    J.setAttribute('transform', `translate(210,320)`); M.setAttribute('transform', `translate(430,300)`);
    const kc = p(lt, D * .1, D * .35); cuchillo.setAttribute('opacity', kc > 0 && kc < 1 ? 1 : 0);
    cuchillo.setAttribute('transform', `translate(${lerp(130, 420, kc)},${250 + 30 * Math.abs(Math.sin(lt * 9))}) rotate(-12)`);
    const kh = eInOut(p(lt, D * .3, .8)); // el hueso sale hacia el cuenco
    hueso.setAttribute('transform', `translate(${(560 - 237) * kh / 1.5},${(100 - 314) * kh / 1.5 - Math.sin(kh * Math.PI) * 60})`);
    piel.setAttribute('opacity', 1 - p(lt, D * .38, .4));
    const km = p(lt, D * .5, D * .3); J.querySelector('.carne').setAttribute('opacity', 1 - km); M.setAttribute('opacity', 1 - km);
    migas.forEach(m => { const k = eBack(p(lt, D * .5 + m.d * D * .25, .4)); m.e.setAttribute('opacity', clamp(k * 2)); m.e.setAttribute('transform', `translate(${m.x},${lerp(m.y - 60, m.y, k)}) rotate(${m.r})`) });
    d1(p(lt, D * .45, D * .4), eBack(p(lt, D * .4, .4)));
  };
};

// Paso 2: sofrito lento — cebolla que se dora a fuego lento y tomate que se seca
ILL.sofrito = (box, o) => {
  const T = o.top || 760, svg = base(box, T);
  const L = llamas(svg, 400, 520, 6, 360);
  const S = sarten(svg, 400, 330);
  const fondo = mk('ellipse', { rx: 280, ry: 150, fill: '#e9a63c', opacity: 0 }, S.in);
  const dados = [...Array(90)].map(() => mk('rect', { x: (rnd() - .5) * 460, y: (rnd() - .5) * 220, width: 16, height: 14, rx: 3, transform: `rotate(${rnd() * 90})`, 'transform-origin': 'center', opacity: .95 }, S.in));
  const toma = mk('ellipse', { rx: 280, ry: 150, fill: '#c9452b', opacity: 0 }, S.in);
  const gotas = [...Array(16)].map(() => ({ e: mk('ellipse', { rx: 18, ry: 13, fill: '#d63a24', opacity: 0 }, svg), x: 260 + rnd() * 280, y: 300 + rnd() * 90, d: rnd() }));
  const tomate = mk('g', { opacity: 0 }, svg); tomate.innerHTML = `<circle r="58" fill="#d63a24" stroke="#9c2414" stroke-width="5"/><path d="M-18,-52 l18,12 l18,-12 l-8,18 l-10,-4 l-10,4z" fill="#4f7a3a"/>`;
  const C = cuchara(svg); const bub = [...Array(10)].map(() => ({ c: mk('circle', { cx: (rnd() - .5) * 400, cy: (rnd() - .5) * 180, r: 0, fill: 'none', stroke: '#ffd9b0', 'stroke-width': 3 }, S.in), ph: rnd() }));
  return (lt, D, t) => {
    enter(svg, lt); llamasAnim(L, t, .7);
    const kd = p(lt, D * .05, D * .45); // cebolla: blanca → transparente → dorada
    dados.forEach((d, i) => d.setAttribute('fill', hexMix(hexMix('#f6f1e4', '#f2d27a', clamp(kd * 1.6)), '#c9822e', clamp(kd * 1.6 - .6))));
    fondo.setAttribute('opacity', kd * .6);
    const kt = p(lt, D * .5, D * .2); tomate.setAttribute('opacity', kt > 0 && kt < 1 ? 1 : 0); tomate.setAttribute('transform', `translate(${lerp(700, 640, kt)},${90}) rotate(${kt * 30})`);
    gotas.forEach(g => { const k = p(lt, D * .52 + g.d * D * .18, .45); g.e.setAttribute('opacity', k > 0 && k < 1 ? .95 : 0); g.e.setAttribute('cx', lerp(600, g.x, k)); g.e.setAttribute('cy', lerp(110, g.y, eInOut(k))) });
    const kr = p(lt, D * .58, D * .3); toma.setAttribute('opacity', kr * .55);
    bub.forEach(b => { const ph = (t * .9 + b.ph) % 1, on = kr > 0; b.c.setAttribute('r', on ? 3 + ph * 9 : 0); b.c.setAttribute('opacity', on ? (1 - ph) * .7 * (1 - p(lt, D * .8, D * .2)) : 0) });
    const kc = p(lt, D * .15, .4) * (1 - p(lt, D * .45, .3)) + p(lt, D * .82, .3); C.setAttribute('opacity', clamp(kc));
    const a = t * 2.4; C.setAttribute('transform', `translate(${400 + Math.cos(a) * 120},${330 + Math.sin(a) * 60}) rotate(${15 + Math.cos(a) * 10})`);
  };
};

// Paso 3: carne y brandy — la carne desmenuzada cae al sofrito; un chorrito de brandy y el alcohol se evapora
ILL.brandy = (box, o) => {
  const T = o.top || 760, svg = base(box, T);
  const L = llamas(svg, 400, 520, 6, 360);
  const S = sarten(svg, 400, 330);
  mk('ellipse', { rx: 280, ry: 150, fill: '#c7652e' }, S.in);
  const migas = [...Array(70)].map(() => ({ e: mk('rect', { width: 26 + rnd() * 18, height: 11 + rnd() * 6, rx: 5, fill: hexMix(CARNE, '#8a5236', rnd()), opacity: 0 }, S.in), x: (rnd() - .5) * 440, y: (rnd() - .5) * 200, r: rnd() * 180, d: rnd() }));
  const brillo = mk('ellipse', { rx: 200, ry: 90, fill: '#f2a35a', opacity: 0 }, S.in);
  const botella = mk('g', { opacity: 0 }, svg);
  botella.innerHTML = `<rect x="-46" y="-80" width="92" height="170" rx="22" fill="#a8551c" stroke="#5e2a0a" stroke-width="5"/><rect x="-16" y="-140" width="32" height="70" rx="8" fill="#a8551c" stroke="#5e2a0a" stroke-width="5"/><rect x="-34" y="-30" width="68" height="62" rx="8" fill="#f3e3bf"/><rect x="-20" y="-6" width="40" height="8" rx="4" fill="#a8551c"/>`;
  const chorro = mk('path', { fill: 'none', stroke: '#c9782a', 'stroke-width': 10, 'stroke-linecap': 'round', opacity: 0 }, svg);
  const st = vapor(mk('g', {}, svg), 4);
  const C = cuchara(svg);
  return (lt, D, t) => {
    enter(svg, lt); llamasAnim(L, t, .9);
    migas.forEach(m => { const k = eOut(p(lt, D * .05 + m.d * D * .22, .4)); m.e.setAttribute('opacity', clamp(k * 3)); m.e.setAttribute('transform', `translate(${m.x},${lerp(m.y - 120, m.y, k)}) rotate(${m.r})`) });
    const kb = p(lt, D * .32, .4) * (1 - p(lt, D * .62, .4)), tilt = eInOut(p(lt, D * .34, .5)) * (1 - eInOut(p(lt, D * .58, .4)));
    botella.setAttribute('opacity', kb); botella.setAttribute('transform', `translate(690,150) rotate(${-tilt * 115})`);
    const kp = clamp(p(lt, D * .4, .25)) * (1 - p(lt, D * .56, .2));
    chorro.setAttribute('d', `M ${640} ${100} Q ${560} ${130} ${520} ${lerp(110, 300, kp)}`); chorro.setAttribute('opacity', kp > .02 ? .9 : 0);
    const ke = p(lt, D * .48, .4) * (1 - p(lt, D * .9, D * .1)); brillo.setAttribute('opacity', .5 * ke);
    vaporAnim(st, t, 260, 90, 250, 200, ke * 1.4);
    const kc = p(lt, D * .7, .3); C.setAttribute('opacity', kc); const a = t * 2.6;
    C.setAttribute('transform', `translate(${400 + Math.cos(a) * 120},${330 + Math.sin(a) * 60}) rotate(${15 + Math.cos(a) * 10})`);
  };
};

// Paso 4: bechamel — mantequilla, harina (que se cuece), leche poco a poco con las varillas, nuez moscada
ILL.bechamel = (box, o) => {
  const T = o.top || 760, svg = base(box, T);
  const L = llamas(svg, 400, 520, 5, 300);
  const id = ++uid, g = mk('g', { transform: 'translate(400,330)' }, svg);
  mk('defs', {}, g).innerHTML = `<clipPath id="cz${id}"><ellipse rx="226" ry="112"/></clipPath>`;
  mk('rect', { x: -470, y: -18, width: 230, height: 34, rx: 16, fill: '#3b2b22', transform: 'rotate(6)' }, g);
  mk('path', { d: 'M-250,0 L-250,120 Q-250,190 0,190 Q250,190 250,120 L250,0Z', fill: '#9aa7ae', stroke: '#5d6b73', 'stroke-width': 6 }, g);
  mk('ellipse', { rx: 250, ry: 130, fill: '#5d6b73' }, g);
  const ins = mk('g', { 'clip-path': `url(#cz${id})` }, g);
  mk('ellipse', { rx: 226, ry: 112, fill: '#2d3236' }, ins);
  const roux = mk('ellipse', { rx: 226, ry: 112, fill: '#f3d98a', opacity: 0 }, ins);
  const salsa = mk('ellipse', { rx: 226, ry: 112, fill: BECH, opacity: 0 }, ins);
  const mantequilla = mk('rect', { x: -60, y: -40, width: 120, height: 80, rx: 12, fill: '#f6d66b', stroke: '#c9a53a', 'stroke-width': 4 }, ins);
  const harina = [...Array(60)].map(() => ({ e: mk('circle', { r: 4 + rnd() * 3, fill: '#fffaf0', opacity: 0 }, svg), x: 300 + rnd() * 200, y: 270 + rnd() * 110, d: rnd() }));
  const nuez = [...Array(30)].map(() => mk('circle', { cx: 200 + rnd() * 400, cy: 260 + rnd() * 140, r: 3, fill: '#8a5a2b', opacity: 0 }, svg));
  const jarra = mk('g', { opacity: 0 }, svg);
  jarra.innerHTML = `<path d="M-60,-90 L60,-90 L50,80 L-50,80Z" fill="#eef4f7" stroke="#8fa2ad" stroke-width="5"/><path d="M-56,-40 L56,-40 L50,80 L-50,80Z" fill="#ffffff"/><path d="M60,-60 q50,10 40,60 q-8,30 -46,30" fill="none" stroke="#8fa2ad" stroke-width="10"/><path d="M-60,-90 l-24,-14 l20,26z" fill="#eef4f7" stroke="#8fa2ad" stroke-width="4"/>`;
  const chorro = mk('path', { fill: 'none', stroke: '#ffffff', 'stroke-width': 12, 'stroke-linecap': 'round', opacity: 0 }, svg);
  const varillas = mk('g', { opacity: 0 }, svg);
  varillas.innerHTML = `<rect x="-9" y="-260" width="18" height="120" rx="9" fill="#3b2b22"/>` + [-26, -9, 9, 26].map(x => `<path d="M0,-146 C${x * 2},-110 ${x * 1.6},-20 0,0" fill="none" stroke="#c3ced4" stroke-width="5"/>`).join('');
  return (lt, D, t) => {
    enter(svg, lt); llamasAnim(L, t, .7);
    const km = p(lt, D * .03, D * .2); mantequilla.setAttribute('transform', `scale(${1 - km * .9})`); mantequilla.setAttribute('opacity', 1 - km);
    roux.setAttribute('opacity', clamp(km * 1.2) * 0 + clamp(p(lt, D * .12, D * .1)));
    roux.setAttribute('fill', hexMix('#f8e6a6', '#e2b562', p(lt, D * .25, D * .2)));
    harina.forEach(h => { const k = p(lt, D * .14 + h.d * D * .12, .5); h.e.setAttribute('opacity', k > 0 && k < 1 ? .95 : 0); h.e.setAttribute('cx', h.x); h.e.setAttribute('cy', lerp(60, h.y, eInOut(k))) });
    const kj = p(lt, D * .42, .35) * (1 - p(lt, D * .8, .35)), tilt = eInOut(p(lt, D * .44, .5)) * (1 - eInOut(p(lt, D * .76, .4)));
    jarra.setAttribute('opacity', kj); jarra.setAttribute('transform', `translate(720,140) rotate(${-tilt * 70})`);
    const kp = clamp(p(lt, D * .5, .25)) * (1 - p(lt, D * .74, .2));
    chorro.setAttribute('d', `M ${625} ${90} Q ${560} ${110} ${540} ${lerp(100, 300, kp)}`); chorro.setAttribute('opacity', kp > .02 ? .95 : 0);
    salsa.setAttribute('opacity', p(lt, D * .52, D * .3));
    const kv = p(lt, D * .45, .4); varillas.setAttribute('opacity', kv); const a = t * 5;
    varillas.setAttribute('transform', `translate(${380 + Math.cos(a) * 110},${330 + Math.sin(a) * 50}) rotate(${Math.cos(a) * 12})`);
    nuez.forEach((n, i) => n.setAttribute('opacity', p(lt, D * .86 + i * .01, .3)));
  };
};

// Paso 5: relleno fino — la picadora deja la carne con el sofrito como una pasta; dos cucharadas de bechamel
ILL.tritura = (box, o) => {
  const T = o.top || 760, svg = base(box, T);
  const id = ++uid, g = mk('g', { transform: 'translate(360,0)' }, svg);
  mk('defs', {}, g).innerHTML = `<clipPath id="pv${id}"><path d="M-150,60 L150,60 L120,450 L-120,450Z"/></clipPath>`;
  mk('rect', { x: -170, y: 450, width: 340, height: 130, rx: 30, fill: '#3e4a50', stroke: '#252d31', 'stroke-width': 6 }, g);
  mk('circle', { cx: 0, cy: 515, r: 26, fill: '#F2C14E' }, g);
  const ins = mk('g', { 'clip-path': `url(#pv${id})` }, g);
  const pasta = mk('rect', { x: -160, y: 450, width: 320, height: 0, fill: '#b07a52' }, ins);
  const trozos = [...Array(36)].map(() => ({ e: mk('rect', { width: 36 + rnd() * 26, height: 22 + rnd() * 14, rx: 8, fill: rnd() < .3 ? '#d0703a' : hexMix(CARNE, CARNE2, rnd()) }, ins), x: -110 + rnd() * 200, y: 250 + rnd() * 180, r: rnd() * 180, ph: rnd() * 6 }));
  const bech = [0, 1].map(i => mk('ellipse', { rx: 46, ry: 22, fill: BECH, opacity: 0 }, ins));
  const cuchilla = mk('g', {}, ins); cuchilla.innerHTML = `<rect x="-6" y="-90" width="12" height="100" fill="#8b979e"/><path d="M-90,0 L90,0" stroke="#dfe6ea" stroke-width="10" stroke-linecap="round"/>`;
  mk('path', { d: 'M-150,60 L150,60 L120,450 L-120,450Z', fill: 'rgba(220,240,250,.14)', stroke: '#cfe3ec', 'stroke-width': 6 }, g);
  mk('rect', { x: -110, y: 90, width: 16, height: 320, rx: 8, fill: '#fff', opacity: .25 }, g);
  mk('rect', { x: -168, y: 30, width: 336, height: 40, rx: 14, fill: '#3e4a50' }, g);
  const C = mk('g', { opacity: 0 }, svg);
  C.innerHTML = `<rect x="-8" y="-170" width="16" height="150" rx="8" fill="#c3ced4"/><ellipse cy="-6" rx="40" ry="26" fill="#c3ced4"/><ellipse cy="-8" rx="30" ry="16" fill="${BECH}"/>`;
  return (lt, D, t) => {
    enter(svg, lt);
    const kg = p(lt, D * .1, D * .4), on = kg > 0 && kg < 1;
    cuchilla.setAttribute('transform', `translate(0,420) scale(${on ? Math.cos(t * 40) : 1},1)`);
    trozos.forEach(z => { const sh = on ? 6 : 0; z.e.setAttribute('transform', `translate(${z.x + sh * Math.sin(t * 30 + z.ph)},${z.y + sh * Math.cos(t * 27 + z.ph)}) rotate(${z.r + (on ? t * 200 : 0)}) scale(${1 - kg * .85})`); z.e.setAttribute('opacity', 1 - clamp(kg * 1.3 - .3)) });
    const h = 170 + 0 * kg; pasta.setAttribute('y', 450 - h * eOut(kg)); pasta.setAttribute('height', h * eOut(kg)); pasta.setAttribute('fill', hexMix('#b07a52', '#c08a62', p(lt, D * .7, .6)));
    [0, 1].forEach(i => { const at = D * (.58 + i * .14), k = p(lt, at, .35);
      bech[i].setAttribute('opacity', clamp(k * 2) * (1 - p(lt, D * .9, .3))); bech[i].setAttribute('cx', i ? 40 : -40); bech[i].setAttribute('cy', 450 - 170 - 4) });
    const kc = p(lt, D * .52, .3) * (1 - p(lt, D * .84, .3)); C.setAttribute('opacity', kc);
    const ph = (lt - D * .55) / (D * .14), bob = Math.sin(clamp(ph % 1) * Math.PI);
    C.setAttribute('transform', `translate(${700 - bob * 40},${230 + bob * 40}) rotate(${-25 - bob * 25})`);
  };
};

// Paso 6: las placas — cuecen en la olla y salen, una a una, a un paño limpio
ILL.placas = (box, o) => {
  const T = o.top || 760, svg = base(box, T);
  const O = olla(svg, 200, 250, 300, 230, '#bcd6df');
  const asomadas = [-60, 0, 60].map((x, i) => { const r = mk('rect', { x: x - 30, y: -120, width: 60, height: 130, rx: 6, fill: PASTA_A, stroke: PASTA_B, 'stroke-width': 4, transform: `rotate(${(i - 1) * 14},${x},0)` }, O.top); return r });
  O.top.appendChild(O.sup); // el agua por delante de las placas
  const bub = [...Array(10)].map(() => ({ c: mk('circle', { cx: (rnd() - .5) * 240, cy: (rnd() - .5) * 30 + 4, r: 0, fill: 'none', stroke: '#fff', 'stroke-width': 3 }, O.top), ph: rnd() }));
  const st = vapor(mk('g', {}, svg), 3);
  const pano = mk('g', {}, svg);
  let ph = `<rect x="470" y="200" width="400" height="330" rx="18" fill="#fbf6ec" stroke="#d8cdb8" stroke-width="4"/>`;
  for (let k = 0; k < 6; k++) ph += `<rect x="470" y="${214 + k * 54}" width="400" height="10" fill="#c8352b" opacity=".55"/>`;
  pano.innerHTML = ph;
  const pos = [[565, 290], [775, 290], [565, 440], [775, 440]];
  const placas = pos.map(() => mk('rect', { x: -85, y: -58, width: 170, height: 116, rx: 8, fill: PASTA_A, stroke: PASTA_B, 'stroke-width': 4, opacity: 0 }, svg));
  return (lt, D, t) => {
    enter(svg, lt);
    vaporAnim(st, t, 140, 60, 210, 170, 1 - p(lt, D * .7, .5));
    bub.forEach(b => { const q = (t * 1.2 + b.ph) % 1; b.c.setAttribute('r', 3 + q * 10); b.c.setAttribute('opacity', (1 - q) * .8) });
    asomadas.forEach((r, i) => r.setAttribute('opacity', 1 - p(lt, D * .45 + i * D * .08, .3)));
    placas.forEach((r, i) => { const at = D * .45 + i * D * .09, k = eInOut(p(lt, at, .6));
      const x = lerp(200, pos[i][0], k), y = lerp(130, pos[i][1], k) - Math.sin(k * Math.PI) * 90;
      r.setAttribute('transform', `translate(${x},${y}) rotate(${(1 - k) * 30})`); r.setAttribute('opacity', lt > at ? clamp(p(lt, at, .12)) : 0) });
  };
};

// Paso 7: rellena y enrolla — cucharada de relleno, la placa se enrolla y va a la fuente, con espacio y bechamel debajo
ILL.enrolla = (box, o) => {
  const T = o.top || 760, svg = base(box, T);
  const placa = mk('rect', { x: 120, y: 60, width: 300, height: 190, rx: 10, fill: PASTA_A, stroke: PASTA_B, 'stroke-width': 4 }, svg);
  const relleno = mk('rect', { x: 150, y: 190, width: 0, height: 34, rx: 17, fill: '#b07a52' }, svg);
  const rollo = mk('rect', { x: 120, y: 0, width: 300, height: 0, rx: 30, fill: PASTA_A, stroke: PASTA_B, 'stroke-width': 4 }, svg);
  const C = mk('g', { opacity: 0 }, svg);
  C.innerHTML = `<rect x="-8" y="-170" width="16" height="150" rx="8" fill="#c3ced4"/><ellipse cy="-6" rx="40" ry="26" fill="#c3ced4"/><ellipse class="carga" cy="-8" rx="30" ry="16" fill="#b07a52"/>`;
  const carga = C.querySelector('.carga');
  const F = fuente(svg, 600, 445, 560, 300, 5); F.capa.setAttribute('opacity', 1);
  F.tubes.forEach((tb, i) => tb.setAttribute('opacity', i < 3 ? 1 : 0));
  const vuela = mk('rect', { x: -150, y: -24, width: 300, height: 48, rx: 24, fill: PASTA_A, stroke: PASTA_B, 'stroke-width': 4, opacity: 0 }, svg);
  return (lt, D, t) => {
    enter(svg, lt);
    const kc = p(lt, D * .06, .3) * (1 - p(lt, D * .3, .3)); C.setAttribute('opacity', kc);
    const ks = p(lt, D * .1, D * .18); C.setAttribute('transform', `translate(${lerp(170, 390, ks)},${170}) rotate(-20)`);
    carga.setAttribute('opacity', 1 - ks); relleno.setAttribute('width', 240 * ks);
    const kr = eInOut(p(lt, D * .32, D * .2)); // se enrolla de abajo arriba
    placa.setAttribute('height', 190 * (1 - kr)); relleno.setAttribute('opacity', 1 - clamp(kr * 1.5));
    rollo.setAttribute('y', 60 + 190 * (1 - kr) - 24 * kr); rollo.setAttribute('height', 48 * clamp(kr * 1.2)); rollo.setAttribute('opacity', kr < 1 ? 1 : 0);
    const kf = eInOut(p(lt, D * .54, .7));
    const tgt = F.y0 + 8 + 3 * F.th + 4 + (F.th - 10) / 2, x = lerp(270, 600, kf), y = lerp(60 + 166, 445 + tgt, kf) - Math.sin(kf * Math.PI) * 60;
    vuela.setAttribute('transform', `translate(${x},${y}) scale(${lerp(1, (F.iw - 48) / 300, kf)},${lerp(1, (F.th - 10) / 48, kf)})`);
    vuela.setAttribute('opacity', kr >= 1 && kf < 1 ? 1 : 0);
    F.tubes[3].setAttribute('opacity', kf >= 1 ? 1 : 0);
    F.tubes[4].setAttribute('opacity', clamp(p(lt, D * .82, .3)));
  };
};

// Paso 8: al horno — bechamel por encima, queso, y a gratinar hasta que se dore
ILL.horno = (box, o) => {
  const T = o.top || 760, svg = base(box, T);
  const marco = mk('g', { opacity: 0 }, svg);
  marco.innerHTML = `<rect x="20" y="40" width="860" height="540" rx="44" fill="#1d2124" stroke="#4b5359" stroke-width="12"/><rect x="50" y="70" width="800" height="480" rx="30" fill="#3a1d0c"/>`;
  const glow = mk('rect', { x: 50, y: 70, width: 800, height: 480, rx: 30, fill: '#ff9a3c', opacity: 0 }, marco);
  const res = mk('path', { d: 'M90,100 L810,100', stroke: '#ff7a2a', 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-dasharray': '40 18', opacity: 0 }, marco);
  const F = fuente(svg, 450, 330, 700, 360, 6); F.capa.setAttribute('opacity', 1);
  const cazo = mk('g', { opacity: 0 }, svg);
  cazo.innerHTML = `<rect x="-200" y="-14" width="150" height="26" rx="12" fill="#3b2b22"/><path d="M-60,-30 L60,-30 L50,40 Q0,60 -50,40Z" fill="#9aa7ae" stroke="#5d6b73" stroke-width="5"/>`;
  const chorro = mk('path', { fill: 'none', stroke: BECH, 'stroke-width': 18, 'stroke-linecap': 'round', opacity: 0 }, svg);
  const queso = [...Array(50)].map(() => ({ e: mk('rect', { width: 16, height: 5, rx: 2.5, fill: '#fff2a8', opacity: 0 }, svg), x: 160 + rnd() * 580, y: 220 + rnd() * 220, d: rnd(), r: rnd() * 180 }));
  const st = vapor(mk('g', {}, svg), 4);
  return (lt, D, t) => {
    enter(svg, lt);
    const kb = p(lt, D * .04, D * .28); F.cover(eInOut(kb));
    const kz = p(lt, D * .02, .3) * (1 - p(lt, D * .32, .3)); cazo.setAttribute('opacity', kz);
    const cx = 170 + (F.iw) * eInOut(kb); cazo.setAttribute('transform', `translate(${cx + 40},${110}) rotate(${-30})`);
    chorro.setAttribute('d', `M${cx},${130} L${cx - 6},${250}`); chorro.setAttribute('opacity', kb > 0 && kb < 1 ? .95 : 0);
    queso.forEach(q => { const k = p(lt, D * .3 + q.d * D * .14, .4); q.e.setAttribute('opacity', k > 0 && k < 1 ? 1 : 0); q.e.setAttribute('transform', `translate(${q.x},${lerp(140, q.y, eInOut(k))}) rotate(${q.r})`) });
    F.cheese.setAttribute('opacity', p(lt, D * .32, D * .16) * (1 - p(lt, D * .72, D * .15)));
    const ko = p(lt, D * .48, .4) * (1 - p(lt, D * .9, .35)); marco.setAttribute('opacity', ko);
    glow.setAttribute('opacity', ko * (.16 + .05 * Math.sin(t * 3))); res.setAttribute('opacity', ko);
    const kg = p(lt, D * .52, D * .35); F.gratin.setAttribute('opacity', eInOut(kg)); F.ridges.setAttribute('opacity', eInOut(kg)); F.bub(t, kg);
    vaporAnim(st, t, 300, 100, 150, 120, p(lt, D * .88, .4));
  };
};

// Paso 4 (versión Jubany): su proporción por litro (100 g de cebolla, 50 g de mantequilla, 50 g de harina, 1 l de leche),
// y luego el orden: cebolla en juliana pochada en la mantequilla, harina, leche poco a poco. Sin nuez moscada.
ILL.bechamelJ = (box, o) => {
  const T = o.top || 760, svg = base(box, T);
  // 1) la proporción: cuatro ingredientes en fila con su cifra (etiquetas quietas; se van antes de cocinar)
  const fila = mk('g', {}, svg);
  const cebollaR = `<g><ellipse cx="0" cy="8" rx="62" ry="58" fill="#9b3b6a" stroke="#6a2148" stroke-width="5"/><path d="M-40,-10 q40,-40 80,0 M-48,20 q48,-30 96,0" fill="none" stroke="#c76b98" stroke-width="5"/><path d="M0,-50 q-6,-26 8,-40" fill="none" stroke="#6f8f45" stroke-width="7" stroke-linecap="round"/></g>`;
  const mant = `<g><rect x="-62" y="-34" width="124" height="74" rx="10" fill="#f6d66b" stroke="#c9a53a" stroke-width="5"/><rect x="-62" y="-34" width="124" height="20" rx="8" fill="#fbe7a0"/></g>`;
  const harina = `<g><path d="M-52,-60 L52,-60 L62,58 L-62,58Z" fill="#efe6d2" stroke="#b9ab8c" stroke-width="5"/><rect x="-40" y="-10" width="80" height="34" rx="6" fill="#c8352b"/></g>`;
  const leche = `<g><path d="M-44,-70 L44,-70 L50,60 L-50,60Z" fill="#ffffff" stroke="#8fa2ad" stroke-width="5"/><path d="M-44,-70 L0,-100 L44,-70Z" fill="#dfe9ee" stroke="#8fa2ad" stroke-width="5"/><rect x="-40" y="-10" width="80" height="30" fill="#5aa8e6"/></g>`;
  const xs = [120, 340, 560, 780], gs = [cebollaR, mant, harina, leche].map((h, i) => { const g = mk('g', { opacity: 0 }, fila); g.innerHTML = h; return g });
  const tags = [['100 g', 120], ['50 g', 340], ['50 g', 560], ['1 l', 780]].map(([n, x]) => tagSE(box, '', n, `left:${90 + x - (n.length > 4 ? 66 : n.length > 3 ? 54 : 40)}px;top:${T + 330}px`));
  const pie = tagSE(box, '', 'por cada litro de leche', `left:${90 + 245}px;top:${T + 420}px`, 'off');
  // 2) el cazo: mantequilla, cebolla en juliana que se poche, harina, leche y varillas
  const cz = mk('g', { opacity: 0 }, svg);
  const L = llamas(cz, 400, 540, 5, 300);
  const id = ++uid, g = mk('g', { transform: 'translate(400,350)' }, cz);
  mk('defs', {}, g).innerHTML = `<clipPath id="cj${id}"><ellipse rx="226" ry="112"/></clipPath>`;
  mk('rect', { x: -470, y: -18, width: 230, height: 34, rx: 16, fill: '#3b2b22', transform: 'rotate(6)' }, g);
  mk('path', { d: 'M-250,0 L-250,120 Q-250,190 0,190 Q250,190 250,120 L250,0Z', fill: '#9aa7ae', stroke: '#5d6b73', 'stroke-width': 6 }, g);
  mk('ellipse', { rx: 250, ry: 130, fill: '#5d6b73' }, g);
  const ins = mk('g', { 'clip-path': `url(#cj${id})` }, g);
  mk('ellipse', { rx: 226, ry: 112, fill: '#2d3236' }, ins);
  const grasa = mk('ellipse', { rx: 226, ry: 112, fill: '#f3d98a', opacity: 0 }, ins);
  const tiras = [...Array(46)].map(() => mk('path', { d: `M${(rnd() - .5) * 360},${(rnd() - .5) * 160} q${14 + rnd() * 10},${-8 + rnd() * 16} ${30 + rnd() * 20},${-4 + rnd() * 8}`, fill: 'none', 'stroke-width': 6, 'stroke-linecap': 'round', opacity: 0 }, ins));
  const roux = mk('ellipse', { rx: 226, ry: 112, fill: '#f1dfa8', opacity: 0 }, ins);
  const salsa = mk('ellipse', { rx: 226, ry: 112, fill: BECH, opacity: 0 }, ins);
  const tirasS = [...Array(30)].map(() => mk('path', { d: `M${(rnd() - .5) * 360},${(rnd() - .5) * 160} q${14 + rnd() * 10},${-8 + rnd() * 16} ${30 + rnd() * 20},${-4 + rnd() * 8}`, fill: 'none', stroke: '#e7cfa0', 'stroke-width': 5, 'stroke-linecap': 'round', opacity: 0 }, ins));
  const mantequilla = mk('rect', { x: -60, y: -40, width: 120, height: 80, rx: 12, fill: '#f6d66b', stroke: '#c9a53a', 'stroke-width': 4 }, ins);
  const harinaP = [...Array(60)].map(() => ({ e: mk('circle', { r: 4 + rnd() * 3, fill: '#fffaf0', opacity: 0 }, cz), x: 300 + rnd() * 200, y: 290 + rnd() * 110, d: rnd() }));
  const jarra = mk('g', { opacity: 0 }, cz);
  jarra.innerHTML = `<path d="M-60,-90 L60,-90 L50,80 L-50,80Z" fill="#eef4f7" stroke="#8fa2ad" stroke-width="5"/><path d="M-56,-40 L56,-40 L50,80 L-50,80Z" fill="#ffffff"/><path d="M60,-60 q50,10 40,60 q-8,30 -46,30" fill="none" stroke="#8fa2ad" stroke-width="10"/><path d="M-60,-90 l-24,-14 l20,26z" fill="#eef4f7" stroke="#8fa2ad" stroke-width="4"/>`;
  const chorro = mk('path', { fill: 'none', stroke: '#ffffff', 'stroke-width': 12, 'stroke-linecap': 'round', opacity: 0 }, cz);
  const varillas = mk('g', { opacity: 0 }, cz);
  varillas.innerHTML = `<rect x="-9" y="-260" width="18" height="120" rx="9" fill="#3b2b22"/>` + [-26, -9, 9, 26].map(x => `<path d="M0,-146 C${x * 2},-110 ${x * 1.6},-20 0,0" fill="none" stroke="#c3ced4" stroke-width="5"/>`).join('');
  return (lt, D, t) => {
    enter(svg, lt);
    // fase 1: la proporción (hasta ~40 % de la escena, cuando la voz termina las cifras)
    const out = p(lt, D * .49, .35);
    const AT = [.22, .34, .45, .15].map(f => f * D);
    gs.forEach((g, i) => { const k = eBack(p(lt, AT[i], .45)); g.setAttribute('opacity', clamp(k * 2) * (1 - out)); g.setAttribute('transform', `translate(${xs[i]},${200 + (1 - k) * 40}) scale(${lerp(.6, 1, k)})`) });
    tags.forEach((tg, i) => { tagAnim(tg, lt, AT[i] + .2); if (out > 0) tg.style.opacity = 1 - out });
    tagAnim(pie, lt, D * .1); if (out > 0) pie.style.opacity = 1 - out;
    // fase 2: el cazo
    const kc = p(lt, D * .52, .35); cz.setAttribute('opacity', kc); llamasAnim(L, t, .7);
    const km = p(lt, D * .53, D * .07); mantequilla.setAttribute('transform', `scale(${1 - km * .9})`); mantequilla.setAttribute('opacity', 1 - km); grasa.setAttribute('opacity', km * .8);
    const kt = p(lt, D * .62, D * .12); // la cebolla entra y se ablanda: de morada a translúcida
    tiras.forEach((pp, i) => { pp.setAttribute('opacity', clamp(p(lt, D * .6 + i * .01, .2)) * (1 - p(lt, D * .8, .3))); pp.setAttribute('stroke', hexMix('#b0507f', '#e6c9a8', kt)) });
    harinaP.forEach(h => { const k = p(lt, D * .78 + h.d * D * .06, .4); h.e.setAttribute('opacity', k > 0 && k < 1 ? .95 : 0); h.e.setAttribute('cx', h.x); h.e.setAttribute('cy', lerp(90, h.y, eInOut(k))) });
    roux.setAttribute('opacity', p(lt, D * .8, .4));
    tirasS.forEach(pp => pp.setAttribute('opacity', p(lt, D * .8, .3) * .9));
    const kj = p(lt, D * .84, .3) * (1 - p(lt, D * .98, .25)), tilt = eInOut(p(lt, D * .85, .3)) * (1 - eInOut(p(lt, D * .97, .25)));
    jarra.setAttribute('opacity', kj); jarra.setAttribute('transform', `translate(720,160) rotate(${-tilt * 70})`);
    const kp = clamp(p(lt, D * .87, .2)) * (1 - p(lt, D * .96, .15));
    chorro.setAttribute('d', `M ${625} ${110} Q ${560} ${130} ${540} ${lerp(120, 320, kp)}`); chorro.setAttribute('opacity', kp > .02 ? .95 : 0);
    salsa.setAttribute('opacity', .9 * p(lt, D * .88, D * .1));
    const kv = p(lt, D * .84, .4); varillas.setAttribute('opacity', kv); const a = t * 5;
    varillas.setAttribute('transform', `translate(${380 + Math.cos(a) * 110},${350 + Math.sin(a) * 50}) rotate(${Math.cos(a) * 12})`);
  };
};

// =====================================================================================================================
// REDISEÑO DE LOS ALIMENTOS (encargo del dueño: «debemos cuidar el diseño de los alimentos»). Criterio: el alimento
// protagonista con volumen, en tres cuartos, con textura y brillo, y enseñando el interior (el relleno) cuando lo tiene.
// Estas definiciones sustituyen a las de arriba (portada, limpia, brandy, bechamelJ, tritura, enrolla, horno).
// =====================================================================================================================
const rr = (x, y, w, h, rx, ry) => `M${x + rx},${y} H${x + w - rx} A${rx} ${ry} 0 0 1 ${x + w},${y + ry} V${y + h - ry} A${rx} ${ry} 0 0 1 ${x + w - rx},${y + h} H${x + rx} A${rx} ${ry} 0 0 1 ${x},${y + h - ry} V${y + ry} A${rx} ${ry} 0 0 1 ${x + rx},${y} Z`;
const HEBRA = ['#7a4426', '#8f5534', '#a5683f', '#b77a4c', '#6a381e', '#c48f63'];
// carne desmigada: hebras cortas y curvas, en varios marrones, con alguna clara (brillo de la grasa)
function hebras(parent, cx, cy, rx, ry, n = 40, wmin = 4, wmax = 7) {
  const g = mk('g', {}, parent);
  for (let k = 0; k < n; k++) {
    const a = rnd() * 6.28, r = Math.sqrt(rnd()), x = cx + Math.cos(a) * rx * r, y = cy + Math.sin(a) * ry * r, L = 10 + rnd() * 22, an = rnd() * 3.14;
    mk('path', { d: `M${(x - Math.cos(an) * L / 2).toFixed(1)},${(y - Math.sin(an) * L / 2).toFixed(1)} q${(rnd() * 10 - 5).toFixed(1)},${(rnd() * 10 - 5).toFixed(1)} ${(Math.cos(an) * L).toFixed(1)},${(Math.sin(an) * L).toFixed(1)}`,
      fill: 'none', stroke: HEBRA[k % HEBRA.length], 'stroke-width': (wmin + rnd() * (wmax - wmin)).toFixed(1), 'stroke-linecap': 'round' }, g) }
  for (let k = 0; k < n / 6; k++) { const x = cx + (rnd() - .5) * rx * 1.4, y = cy + (rnd() - .5) * ry * 1.4;
    mk('path', { d: `M${x.toFixed(1)},${y.toFixed(1)} l${(6 + rnd() * 8).toFixed(1)},${(rnd() * 4 - 2).toFixed(1)}`, stroke: '#e9b88a', 'stroke-width': 2.5, 'stroke-linecap': 'round', opacity: .8 }, g) }
  return g;
}
// un montón de carne desmigada (relieve: sombra, base y hebras)
function monton(parent, cx, cy, rx, ry, n = 70) {
  const g = mk('g', {}, parent);
  mk('ellipse', { cx, cy: cy + ry * .45, rx: rx * 1.05, ry: ry * .5, fill: 'rgba(0,0,0,.28)' }, g);
  mk('path', { d: `M${cx - rx},${cy + ry * .3} Q${cx - rx * .8},${cy - ry * 1.1} ${cx},${cy - ry} Q${cx + rx * .8},${cy - ry * 1.1} ${cx + rx},${cy + ry * .3} Q${cx},${cy + ry * .7} ${cx - rx},${cy + ry * .3}Z`, fill: '#8a5234' }, g);
  hebras(g, cx, cy - ry * .2, rx * .9, ry * .75, n);
  return g;
}
const defsOf = (g) => mk('defs', {}, g);

// ---- FUENTE DE BARRO EN TRES CUARTOS con N canelones (rollos con volumen, de atrás hacia delante: se ve el relleno) ----
function fuente3q(parent, cx, cy, s = 1, n = 6) {
  const id = ++uid, g = mk('g', { transform: `translate(${cx},${cy}) scale(${s})` }, parent);
  const RX = 360, RY = 150, CR = 120, IN = 30;
  defsOf(g).innerHTML = `
  <filter id="bl${id}" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>
  <filter id="sb${id}"><feGaussianBlur stdDeviation="3"/></filter>
  <linearGradient id="wa${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a64a22"/><stop offset="1" stop-color="#5a210b"/></linearGradient>
  <linearGradient id="ri${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f09a5e"/><stop offset="1" stop-color="#c25e2e"/></linearGradient>
  <linearGradient id="pa${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b9843f"/><stop offset=".3" stop-color="#f8e2a8"/><stop offset=".55" stop-color="#eccb84"/><stop offset="1" stop-color="#a8752f"/></linearGradient>
  <linearGradient id="be${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3e2b8"/><stop offset=".7" stop-color="#fdf4dc"/><stop offset="1" stop-color="#efdcae"/></linearGradient>
  <radialGradient id="gr${id}"><stop offset="0" stop-color="#9c5418"/><stop offset=".45" stop-color="#c9822c" stop-opacity=".95"/><stop offset="1" stop-color="#e9b85e" stop-opacity="0"/></radialGradient>
  <radialGradient id="me${id}" cx=".45" cy=".4"><stop offset="0" stop-color="#a86a45"/><stop offset="1" stop-color="#6a3a20"/></radialGradient>
  <clipPath id="ic${id}"><path d="${rr(-RX + IN, -RY + IN * .6, 2 * (RX - IN), 2 * (RY - IN * .6), CR - IN, (CR - IN) * .6)}"/></clipPath>
  <clipPath id="bk${id}"><rect class="bkr" x="${-RX}" y="${-RY - 40}" width="${2 * RX}" height="0"/></clipPath>`;
  mk('ellipse', { cy: RY + 85, rx: RX + 30, ry: 52, fill: 'rgba(0,0,0,.45)', filter: `url(#bl${id})` }, g);
  mk('path', { d: rr(-RX, -RY + 70, 2 * RX, 2 * RY, CR, CR * .6), fill: `url(#wa${id})` }, g);                    // pared
  mk('path', { d: `M${-RX + 40},${RY + 40} Q0,${RY + 78} ${RX - 40},${RY + 40}`, stroke: '#c96a38', 'stroke-width': 6, fill: 'none', opacity: .5 }, g);
  mk('path', { d: rr(-RX, -RY, 2 * RX, 2 * RY, CR, CR * .6), fill: `url(#ri${id})` }, g);                           // borde
  mk('path', { d: rr(-RX + 10, -RY + 6, 2 * RX - 20, 2 * RY - 12, CR - 10, (CR - 10) * .6), fill: 'none', stroke: '#ffc79a', 'stroke-width': 4, opacity: .5 }, g);
  mk('path', { d: rr(-RX + IN, -RY + IN * .6, 2 * (RX - IN), 2 * (RY - IN * .6), CR - IN, (CR - IN) * .6), fill: '#5b230c' }, g);
  const ins = mk('g', { 'clip-path': `url(#ic${id})` }, g);
  const capa = mk('rect', { x: -RX, y: -RY, width: 2 * RX, height: 2 * RY, fill: '#ead39c', opacity: 0 }, ins);      // bechamel del fondo
  const W = 2 * (RX - IN) - 20, step = W / n, tw = step - 10, yF = RY - 62, er = tw * .34;
  const xs = [...Array(n)].map((_, i) => -W / 2 + step * (i + .5));
  const tubes = xs.map(x => { const t = mk('g', {}, ins);
    mk('rect', { x: x - tw / 2 + 4, y: -RY - 30, width: tw, height: yF + RY + 30, fill: 'rgba(0,0,0,.35)', filter: `url(#sb${id})` }, t);
    mk('rect', { x: x - tw / 2, y: -RY - 30, width: tw, height: yF + RY + 30, fill: `url(#pa${id})` }, t);
    mk('ellipse', { cx: x, cy: yF, rx: tw / 2, ry: er, fill: '#e8c27c', stroke: '#b5823f', 'stroke-width': 3 }, t);  // canto de la pasta
    mk('ellipse', { cx: x, cy: yF + 1, rx: tw / 2 - 9, ry: er - 7, fill: `url(#me${id})` }, t);                       // relleno
    const cl = ++uid; defsOf(t).innerHTML = `<clipPath id="tc${cl}"><ellipse cx="${x}" cy="${yF + 1}" rx="${tw / 2 - 10}" ry="${er - 8}"/></clipPath>`;
    hebras(mk('g', { 'clip-path': `url(#tc${cl})` }, t), x, yF + 1, tw / 2 - 10, er - 8, 22, 3, 5);
    mk('path', { d: `M${x - tw * .32},${-RY} L${x - tw * .32},${yF - er}`, stroke: '#fff6d6', 'stroke-width': 6, 'stroke-linecap': 'round', opacity: .6 }, t);
    return t });
  // manta de bechamel: cubre los rollos (se intuyen los bultos) y cae por delante sobre la mitad de arriba de cada extremo
  const manta = mk('g', { 'clip-path': `url(#bk${id})` }, ins);
  let d = `M${-RX},${-RY - 40} L${RX},${-RY - 40} L${RX},${yF + er + 30}`;
  for (let i = n - 1; i >= 0; i--) { const x = xs[i], a = x + step / 2, b = x - step / 2;
    d += ` L${a},${yF + er + 30} Q${x + tw * .5},${yF + er * .2} ${x + tw * .3},${yF - er * .1} Q${x + tw * .12},${yF + er * .55} ${x},${yF - er * .15} Q${x - tw * .2},${yF + er * .35} ${x - tw * .34},${yF - er * .05} Q${x - tw * .5},${yF + er * .3} ${b},${yF + er + 30}` }
  d += ` L${-RX},${yF + er + 30}Z`;
  mk('path', { d, fill: `url(#be${id})` }, manta);
  // volumen de cada rollo bajo la bechamel: sombreado cilíndrico (bordes oscuros, cresta clara) y surco entre rollos
  defsOf(g).innerHTML += `<linearGradient id="cy${id}" x1="0" x2="1"><stop offset="0" stop-color="#a77a3c" stop-opacity=".75"/><stop offset=".22" stop-color="#d9bd84" stop-opacity=".25"/><stop offset=".4" stop-color="#ffffff" stop-opacity=".75"/><stop offset=".62" stop-color="#fff8e6" stop-opacity="0"/><stop offset="1" stop-color="#a77a3c" stop-opacity=".8"/></linearGradient>`;
  xs.forEach(x => mk('rect', { x: x - step / 2, y: -RY - 40, width: step, height: yF + RY + 40 - er * .2, fill: `url(#cy${id})` }, manta));
  // queso fundido (brillos amarillos) y gratinado: manchas doradas sobre los bultos, borde tostado y ampollas
  const queso = mk('g', { opacity: 0 }, manta);
  xs.forEach(x => { for (let k = 0; k < 5; k++) mk('ellipse', { cx: x + (rnd() - .5) * tw * .7, cy: -RY + 20 + rnd() * (yF + RY - 40), rx: 10 + rnd() * 16, ry: 6 + rnd() * 6, fill: '#fff0a0', opacity: .75 }, queso) });
  const grat = mk('g', { opacity: 0 }, manta);
  mk('path', { d: rr(-RX + IN, -RY + IN * .6, 2 * (RX - IN), 2 * (RY - IN * .6), CR - IN, (CR - IN) * .6), fill: 'none', stroke: '#8a4a14', 'stroke-width': 30, opacity: .7, filter: `url(#sb${id})` }, grat);
  mk('rect', { x: -RX, y: -RY - 40, width: 2 * RX, height: 2 * RY + 80, fill: '#dc9a3e', opacity: .42 }, grat);
  xs.forEach(x => { for (let k = 0; k < 3; k++) { const y = -RY + 30 + (k + rnd() * .8) * (yF + RY - 50) / 3, r = 24 + rnd() * 16;
    mk('ellipse', { cx: x + (rnd() - .5) * tw * .35, cy: y, rx: r * .9, ry: r * .6, fill: `url(#gr${id})`, opacity: .85 }, grat) } });
  const ampollas = xs.flatMap(x => [...Array(2)].map(() => { const ax = x + (rnd() - .5) * tw * .6, ay = -RY + 20 + rnd() * (yF + RY - 50), r = 5 + rnd() * 6;
    const a = mk('g', {}, grat); mk('ellipse', { cx: ax, cy: ay, rx: r, ry: r * .7, fill: '#6e3510' }, a); mk('ellipse', { cx: ax - r * .3, cy: ay - r * .3, rx: r * .4, ry: r * .25, fill: '#f6d08a', opacity: .8 }, a); return a }));
  const brillos = xs.map(x => mk('ellipse', { cx: x - tw * .2, cy: -RY + 40 + rnd() * 60, rx: 7, ry: 3, fill: '#fff', opacity: 0 }, manta));
  const bubbles = [...Array(12)].map(() => ({ c: mk('circle', { cx: (rnd() - .5) * W, cy: -RY + 30 + rnd() * (yF + RY - 50), r: 0, fill: 'none', stroke: '#fff6dc', 'stroke-width': 3 }, manta), ph: rnd(), sp: .5 + rnd() * .6 }));
  const bkr = g.querySelector('.bkr');
  return { g, tubes, capa, xs, yF, tw,
    cover(k) { bkr.setAttribute('height', ((yF + er + 30 + RY + 50) * clamp(k)).toFixed(1)) },
    cheese(k) { queso.setAttribute('opacity', k) }, gratin(k) { grat.setAttribute('opacity', k) },
    live(t, k) { bubbles.forEach(b => { const ph = (t * b.sp + b.ph) % 1; b.c.setAttribute('r', k > 0 ? 2 + ph * 8 : 0); b.c.setAttribute('opacity', (1 - ph) * .7 * k) });
      brillos.forEach((b, i) => b.setAttribute('opacity', k * (.25 + .5 * Math.abs(Math.sin(t * 1.6 + i * 1.3))))) } };
}

// ---- CANELÓN SERVIDO Y CORTADO, en un plato: se ve el corte con el relleno de carne y un hilo de bechamel ----
function servido(parent, cx, cy, s = 1) {
  const id = ++uid, g = mk('g', { transform: `translate(${cx},${cy}) scale(${s})` }, parent);
  defsOf(g).innerHTML = `<filter id="pb${id}" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="10"/></filter>
  <radialGradient id="pl${id}" cx=".5" cy=".4"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dfe3e6"/></radialGradient>
  <linearGradient id="tb${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f8e2a8"/><stop offset=".6" stop-color="#e5bf78"/><stop offset="1" stop-color="#a8752f"/></linearGradient>
  <linearGradient id="bs${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fdf4dc"/><stop offset="1" stop-color="#ecd7a6"/></linearGradient>
  <radialGradient id="mt${id}" cx=".4" cy=".4"><stop offset="0" stop-color="#b0724a"/><stop offset="1" stop-color="#6a3a20"/></radialGradient>
  <radialGradient id="gs${id}"><stop offset="0" stop-color="#a45a1a"/><stop offset=".5" stop-color="#d08c33" stop-opacity=".9"/><stop offset="1" stop-color="#e9b85e" stop-opacity="0"/></radialGradient>
  <clipPath id="cc${id}"><ellipse cx="-110" cy="-6" rx="44" ry="52"/></clipPath>`;
  mk('ellipse', { cy: 40, rx: 200, ry: 62, fill: 'rgba(0,0,0,.45)', filter: `url(#pb${id})` }, g);
  mk('ellipse', { rx: 200, ry: 74, fill: `url(#pl${id})`, stroke: '#b9c1c6', 'stroke-width': 3 }, g);
  mk('ellipse', { rx: 140, ry: 48, fill: 'none', stroke: '#cfd5d9', 'stroke-width': 4 }, g);
  mk('ellipse', { cx: 20, cy: 8, rx: 150, ry: 34, fill: 'rgba(120,80,30,.25)' }, g);                                  // sombra del canelón
  // cuerpo (horizontal), de -110 a 120
  mk('path', { d: 'M-110,-58 L120,-58 Q164,-58 164,-6 Q164,46 120,46 L-110,46Z', fill: `url(#tb${id})`, stroke: '#a8752f', 'stroke-width': 3 }, g);
  // bechamel por encima que cae por los lados, con gratinado
  mk('path', { d: 'M-118,-40 Q-110,-74 -60,-72 L120,-72 Q168,-70 170,-20 Q172,6 158,10 Q150,-6 140,16 Q128,34 118,10 Q100,-4 86,22 Q70,30 60,6 Q40,-8 24,18 Q6,26 -6,4 Q-30,-8 -46,16 Q-64,24 -74,2 Q-96,-12 -104,8 Q-118,14 -118,-40Z', fill: `url(#bs${id})` }, g);
  [[-40, -52, 26], [30, -56, 30], [100, -50, 24], [140, -36, 16], [-80, -46, 18]].forEach(([x, y, r]) => mk('ellipse', { cx: x, cy: y, rx: r, ry: r * .55, fill: `url(#gs${id})` }, g));
  [[-20, -58], [64, -62], [118, -54]].forEach(([x, y]) => { mk('ellipse', { cx: x, cy: y, rx: 6, ry: 4, fill: '#6e3510' }, g); mk('ellipse', { cx: x - 2, cy: y - 2, rx: 2.5, ry: 1.5, fill: '#f6d08a' }, g) });
  mk('ellipse', { cx: 10, cy: -64, rx: 40, ry: 5, fill: '#fff', opacity: .6 }, g);
  // el corte: anillo de pasta y relleno de carne desmigada
  mk('ellipse', { cx: -110, cy: -6, rx: 52, ry: 60, fill: '#efcf8c', stroke: '#b5823f', 'stroke-width': 3 }, g);
  mk('ellipse', { cx: -110, cy: -6, rx: 44, ry: 52, fill: `url(#mt${id})` }, g);
  hebras(mk('g', { 'clip-path': `url(#cc${id})` }, g), -110, -6, 44, 52, 46, 3.5, 6);
  mk('path', { d: 'M-156,-30 Q-140,-66 -100,-64 Q-66,-62 -62,-36 Q-80,-48 -96,-40 Q-112,-30 -126,-40 Q-142,-46 -156,-30Z', fill: `url(#bs${id})` }, g); // bechamel que asoma sobre el corte
  const hilo = mk('path', { d: 'M-150,-20 Q-170,10 -162,40', fill: 'none', stroke: '#fbf0d4', 'stroke-width': 8, 'stroke-linecap': 'round' }, g); // hilo de bechamel
  const gota = mk('ellipse', { cx: -162, cy: 44, rx: 9, ry: 6, fill: '#fbf0d4' }, g);
  return { g, hilo, gota };
}

// Portada: fuente gratinada en tres cuartos + canelón servido y cortado delante, con vapor
ILL.portada = (box, o) => {
  const svg = base(box, o.top || 800, 640); svg.style.transformOrigin = '50% 55%';
  if (o.firma) div('a c', o.firma, `top:${(o.top || 800) - 72}px;font:600 34px Inter;color:#F7DFA6`, box);
  const st = vapor(mk('g', {}, svg), 4), st2 = vapor(mk('g', {}, svg), 2);
  const F = fuente3q(svg, 400, 190, 1.1, 6);
  F.capa.setAttribute('opacity', 1); F.cover(1); F.cheese(1); F.gratin(1);
  const P = servido(svg, 625, 515, 1.45);
  return (lt, D, t) => {
    svg.style.opacity = 1; svg.style.transform = `scale(${lerp(1, 1.05, p(lt, 0, 8))})`;
    vaporAnim(st, t, 230, 110, 150, 80); vaporAnim(st2, t, 560, 90, 400, 120, .9);
    F.live(t, 1);
    const k = (Math.sin(t * 1.4) + 1) / 2; P.hilo.setAttribute('d', `M-150,-20 Q${-170 - 4 * k},10 -162,${40 + 6 * k}`); P.gota.setAttribute('cy', 44 + 6 * k);
  };
};

// Paso 1: limpia la carne — el hueso fuera; la carne se desmiga en hebras
ILL.limpia = (box, o) => {
  const T = o.top || 760, svg = base(box, T);
  const tabla = mk('g', {}, svg);
  tabla.innerHTML = `<path d="M60,250 L620,250 Q650,250 650,280 L650,540 Q650,570 620,570 L60,570 Q30,570 30,540 L30,280 Q30,250 60,250Z" fill="#7a5230"/><path d="M60,230 L620,230 Q650,230 650,260 L650,520 Q650,550 620,550 L60,550 Q30,550 30,520 L30,260 Q30,230 60,230Z" fill="#c4935a"/><path d="M70,310 L610,300 M70,400 L610,392 M70,480 L610,476" stroke="#ad7d45" stroke-width="4" opacity=".7"/>`;
  const bol = mk('g', {}, svg); bol.innerHTML = `<ellipse cx="560" cy="120" rx="110" ry="34" fill="#e9e2d2" stroke="#a89f8c" stroke-width="5"/><ellipse cx="560" cy="114" rx="84" ry="20" fill="#cfc6b2"/>`;
  const J = jarrete(svg, 1.5), hueso = J.querySelector('.hueso');
  const M = muslo(svg, 1.15), piel = M.querySelector('.piel');
  const pila = monton(svg, 330, 430, 190, 70, 120); pila.setAttribute('opacity', 0);
  const cuchillo = mk('g', { opacity: 0 }, svg);
  cuchillo.innerHTML = `<path d="M0,0 L150,-10 Q170,0 150,14 L0,14Z" fill="#dfe6ea" stroke="#8b979e" stroke-width="3"/><rect x="-90" y="-2" width="92" height="20" rx="8" fill="#3b2b22"/>`;
  const d1 = dial(svg, 790, 420, '500', 'g');
  return (lt, D, t) => {
    enter(svg, lt);
    J.setAttribute('transform', `translate(210,330)`); M.setAttribute('transform', `translate(430,310)`);
    const kc = p(lt, D * .1, D * .35); cuchillo.setAttribute('opacity', kc > 0 && kc < 1 ? 1 : 0);
    cuchillo.setAttribute('transform', `translate(${lerp(130, 420, kc)},${260 + 30 * Math.abs(Math.sin(lt * 9))}) rotate(-12)`);
    const kh = eInOut(p(lt, D * .3, .8));
    hueso.setAttribute('transform', `translate(${(560 - 237) * kh / 1.5},${(110 - 324) * kh / 1.5 - Math.sin(kh * Math.PI) * 60})`);
    piel.setAttribute('opacity', 1 - p(lt, D * .38, .4));
    const km = p(lt, D * .5, D * .25); J.querySelector('.carne').setAttribute('opacity', 1 - km); M.setAttribute('opacity', 1 - km);
    const kp = eBack(p(lt, D * .52, .6)); pila.setAttribute('opacity', clamp(kp * 2)); pila.setAttribute('transform', `translate(0,${(1 - kp) * 30})`);
    d1(p(lt, D * .45, D * .4), eBack(p(lt, D * .4, .4)));
  };
};

// Paso 3: carne y brandy — hebras de carne en el sofrito, brandy y el vapor del alcohol
ILL.brandy = (box, o) => {
  const T = o.top || 760, svg = base(box, T);
  const L = llamas(svg, 400, 520, 6, 360);
  const S = sarten(svg, 400, 330);
  const id = ++uid; defsOf(S.g).innerHTML += `<radialGradient id="so${id}" cx=".45" cy=".4"><stop offset="0" stop-color="#d77a3a"/><stop offset="1" stop-color="#a84a22"/></radialGradient>`;
  mk('ellipse', { rx: 280, ry: 150, fill: `url(#so${id})` }, S.in);
  const grumos = [...Array(9)].map((_, i) => { const a = i / 9 * 6.28, r = i ? 150 : 0; const gg = monton(S.in, Math.cos(a) * r * 1.2, Math.sin(a) * r * .5, 70, 30, 34); gg.setAttribute('opacity', 0); return { gg, d: rnd() } });
  const brillo = mk('g', { opacity: 0 }, S.in); [[-120, -60], [40, -80], [150, 10], [-40, 50]].forEach(([x, y]) => mk('ellipse', { cx: x, cy: y, rx: 30, ry: 6, fill: '#fff', opacity: .5 }, brillo));
  const botella = mk('g', { opacity: 0 }, svg);
  botella.innerHTML = `<rect x="-46" y="-80" width="92" height="170" rx="22" fill="#a8551c" stroke="#5e2a0a" stroke-width="5"/><rect x="-30" y="-70" width="14" height="140" rx="7" fill="#e7a466" opacity=".55"/><rect x="-16" y="-140" width="32" height="70" rx="8" fill="#a8551c" stroke="#5e2a0a" stroke-width="5"/><rect x="-34" y="-30" width="68" height="62" rx="8" fill="#f3e3bf"/><rect x="-20" y="-6" width="40" height="8" rx="4" fill="#a8551c"/>`;
  const chorro = mk('path', { fill: 'none', stroke: '#c9782a', 'stroke-width': 10, 'stroke-linecap': 'round', opacity: 0 }, svg);
  const st = vapor(mk('g', {}, svg), 4);
  const C = cuchara(svg);
  return (lt, D, t) => {
    enter(svg, lt); llamasAnim(L, t, .9);
    grumos.forEach(m => { const k = eOut(p(lt, D * .05 + m.d * D * .22, .4)); m.gg.setAttribute('opacity', clamp(k * 3)); m.gg.setAttribute('transform', `translate(0,${(1 - k) * -90})`) });
    const kb = p(lt, D * .32, .4) * (1 - p(lt, D * .62, .4)), tilt = eInOut(p(lt, D * .34, .5)) * (1 - eInOut(p(lt, D * .58, .4)));
    botella.setAttribute('opacity', kb); botella.setAttribute('transform', `translate(690,150) rotate(${-tilt * 115})`);
    const kp = clamp(p(lt, D * .4, .25)) * (1 - p(lt, D * .56, .2));
    chorro.setAttribute('d', `M ${640} ${100} Q ${560} ${130} ${520} ${lerp(110, 300, kp)}`); chorro.setAttribute('opacity', kp > .02 ? .9 : 0);
    const ke = p(lt, D * .48, .4) * (1 - p(lt, D * .9, D * .1)); brillo.setAttribute('opacity', .4 + .6 * ke);
    vaporAnim(st, t, 260, 90, 250, 200, ke * 1.4);
    const kc = p(lt, D * .7, .3); C.setAttribute('opacity', kc); const a = t * 2.6;
    C.setAttribute('transform', `translate(${400 + Math.cos(a) * 120},${330 + Math.sin(a) * 60}) rotate(${15 + Math.cos(a) * 10})`);
  };
};

// Paso 4 (Jubany): la proporción por litro; luego la cebolla en juliana sudando en la mantequilla, la harina y la leche:
// una bechamel con brillo y textura, que nape (no un disco liso)
ILL.bechamelJ = (box, o) => {
  const T = o.top || 760, svg = base(box, T);
  const fila = mk('g', {}, svg);
  const cebollaR = `<g><ellipse cx="0" cy="8" rx="62" ry="58" fill="#9b3b6a" stroke="#6a2148" stroke-width="5"/><path d="M-40,-10 q40,-40 80,0 M-48,20 q48,-30 96,0" fill="none" stroke="#c76b98" stroke-width="5"/><ellipse cx="-22" cy="-14" rx="14" ry="8" fill="#fff" opacity=".35"/><path d="M0,-50 q-6,-26 8,-40" fill="none" stroke="#6f8f45" stroke-width="7" stroke-linecap="round"/></g>`;
  const mant = `<g><path d="M-62,-20 L-30,-44 L94,-44 L62,-20Z" fill="#fbe7a0" stroke="#c9a53a" stroke-width="4"/><rect x="-62" y="-20" width="124" height="60" rx="6" fill="#f6d66b" stroke="#c9a53a" stroke-width="4"/><path d="M62,-20 L94,-44 L94,16 L62,40Z" fill="#e8bf4a" stroke="#c9a53a" stroke-width="4"/></g>`;
  const harina = `<g><path d="M-52,-60 L52,-60 L62,58 L-62,58Z" fill="#efe6d2" stroke="#b9ab8c" stroke-width="5"/><rect x="-40" y="-10" width="80" height="34" rx="6" fill="#c8352b"/><path d="M-52,-60 q52,-20 104,0" fill="#fffaf0" stroke="#b9ab8c" stroke-width="4"/></g>`;
  const leche = `<g><path d="M-44,-70 L44,-70 L50,60 L-50,60Z" fill="#ffffff" stroke="#8fa2ad" stroke-width="5"/><path d="M-44,-70 L0,-100 L44,-70Z" fill="#dfe9ee" stroke="#8fa2ad" stroke-width="5"/><rect x="-40" y="-10" width="80" height="30" fill="#5aa8e6"/></g>`;
  const xs = [120, 340, 560, 780], gs = [cebollaR, mant, harina, leche].map(h => { const g = mk('g', { opacity: 0 }, fila); g.innerHTML = h; return g });
  const tags = [['100 g', 120], ['50 g', 340], ['50 g', 560], ['1 l', 780]].map(([n, x]) => tagSE(box, '', n, `left:${90 + x - (n.length > 4 ? 66 : n.length > 3 ? 54 : 40)}px;top:${T + 330}px`));
  const pie = tagSE(box, '', 'por cada litro de leche', `left:${90 + 245}px;top:${T + 420}px`, 'off');
  const cz = mk('g', { opacity: 0 }, svg);
  const L = llamas(cz, 400, 545, 5, 300);
  const id = ++uid, g = mk('g', { transform: 'translate(400,350)' }, cz);
  defsOf(g).innerHTML = `<clipPath id="cj${id}"><ellipse rx="226" ry="112"/></clipPath>
  <linearGradient id="cw${id}" x1="0" x2="1"><stop offset="0" stop-color="#6f7c83"/><stop offset=".35" stop-color="#c9d3d8"/><stop offset="1" stop-color="#6f7c83"/></linearGradient>
  <radialGradient id="bm${id}" cx=".42" cy=".38" r=".7"><stop offset="0" stop-color="#fffaf0"/><stop offset=".7" stop-color="#f3e4bd"/><stop offset="1" stop-color="#dcc48e"/></radialGradient>
  <radialGradient id="mg${id}" cx=".45" cy=".4"><stop offset="0" stop-color="#ffe28a"/><stop offset="1" stop-color="#d9a93c"/></radialGradient>
  <radialGradient id="rx${id}" cx=".45" cy=".4"><stop offset="0" stop-color="#f7e3a6"/><stop offset="1" stop-color="#d9b56a"/></radialGradient>`;
  mk('rect', { x: -470, y: -18, width: 230, height: 34, rx: 16, fill: '#3b2b22', transform: 'rotate(6)' }, g);
  mk('path', { d: 'M-250,0 L-250,120 Q-250,190 0,190 Q250,190 250,120 L250,0Z', fill: `url(#cw${id})`, stroke: '#5d6b73', 'stroke-width': 6 }, g);
  mk('ellipse', { rx: 250, ry: 130, fill: '#5d6b73' }, g);
  const ins = mk('g', { 'clip-path': `url(#cj${id})` }, g);
  mk('ellipse', { rx: 226, ry: 112, fill: '#2d3236' }, ins);
  const grasa = mk('ellipse', { rx: 226, ry: 112, fill: `url(#mg${id})`, opacity: 0 }, ins);
  const grasaB = mk('g', { opacity: 0 }, ins); [[-90, -40, 50], [60, -60, 40], [120, 30, 30], [-30, 50, 36]].forEach(([x, y, r]) => mk('ellipse', { cx: x, cy: y, rx: r, ry: r * .3, fill: '#fff6c8', opacity: .7 }, grasaB));
  const mantequilla = mk('g', {}, ins); mantequilla.innerHTML = mant;
  // cebolla en juliana: tiras con cuerpo (dos trazos: color y brillo) que pasan de morada a translúcida y dorada
  const tiras = [...Array(60)].map(() => { const x = (rnd() - .5) * 380, y = (rnd() - .5) * 170, dx = 26 + rnd() * 22, dy = -10 + rnd() * 20, q = -10 + rnd() * 20;
    const gg = mk('g', { opacity: 0 }, ins); const dd = `M${x},${y} q${dx / 2},${q} ${dx},${dy}`;
    const a = mk('path', { d: dd, fill: 'none', 'stroke-width': 8, 'stroke-linecap': 'round' }, gg); mk('path', { d: dd, fill: 'none', stroke: '#fff', 'stroke-width': 2.5, 'stroke-linecap': 'round', opacity: .55, transform: 'translate(-1,-2)' }, gg);
    return { gg, a } });
  const roux = mk('ellipse', { rx: 226, ry: 112, fill: `url(#rx${id})`, opacity: 0 }, ins);
  const salsa = mk('g', { opacity: 0 }, ins);
  mk('ellipse', { rx: 226, ry: 112, fill: `url(#bm${id})` }, salsa);
  const rastro = mk('g', { fill: 'none', stroke: '#e3cf9c', 'stroke-width': 5, 'stroke-linecap': 'round', opacity: .8 }, salsa); // surcos de las varillas
  const surcos = [0, 1, 2, 3].map(i => mk('path', {}, rastro));
  const tirasS = [...Array(34)].map(() => { const x = (rnd() - .5) * 360, y = (rnd() - .5) * 160; return mk('path', { d: `M${x},${y} q${12 + rnd() * 10},${-6 + rnd() * 12} ${28 + rnd() * 18},${-4 + rnd() * 8}`, fill: 'none', stroke: '#e2c68e', 'stroke-width': 5, 'stroke-linecap': 'round', opacity: .85 }, salsa) });
  const gloss = mk('g', {}, salsa); [[-80, -56, 70], [70, -70, 46], [-150, 10, 30], [130, 20, 26]].forEach(([x, y, r]) => mk('ellipse', { cx: x, cy: y, rx: r, ry: r * .22, fill: '#fff', opacity: .7 }, gloss));
  const harinaP = [...Array(60)].map(() => ({ e: mk('circle', { r: 4 + rnd() * 3, fill: '#fffaf0', opacity: 0 }, cz), x: 300 + rnd() * 200, y: 290 + rnd() * 110, d: rnd() }));
  const jarra = mk('g', { opacity: 0 }, cz);
  jarra.innerHTML = `<path d="M-60,-90 L60,-90 L50,80 L-50,80Z" fill="#eef4f7" stroke="#8fa2ad" stroke-width="5"/><path d="M-56,-40 L56,-40 L50,80 L-50,80Z" fill="#ffffff"/><path d="M60,-60 q50,10 40,60 q-8,30 -46,30" fill="none" stroke="#8fa2ad" stroke-width="10"/><path d="M-60,-90 l-24,-14 l20,26z" fill="#eef4f7" stroke="#8fa2ad" stroke-width="4"/>`;
  const chorro = mk('path', { fill: 'none', stroke: '#ffffff', 'stroke-width': 12, 'stroke-linecap': 'round', opacity: 0 }, cz);
  const varillas = mk('g', { opacity: 0 }, cz);
  varillas.innerHTML = `<rect x="-9" y="-260" width="18" height="120" rx="9" fill="#3b2b22"/>` + [-26, -9, 9, 26].map(x => `<path d="M0,-146 C${x * 2},-110 ${x * 1.6},-20 0,0" fill="none" stroke="#c3ced4" stroke-width="5"/>`).join('');
  const st = vapor(mk('g', {}, cz), 3);
  return (lt, D, t) => {
    enter(svg, lt);
    const AT = [.22, .34, .45, .15].map(f => f * D), out = p(lt, D * .49, .35);
    gs.forEach((g, i) => { const k = eBack(p(lt, AT[i], .45)); g.setAttribute('opacity', clamp(k * 2) * (1 - out)); g.setAttribute('transform', `translate(${xs[i]},${200 + (1 - k) * 40}) scale(${lerp(.6, 1, k)})`) });
    tags.forEach((tg, i) => { tagAnim(tg, lt, AT[i] + .2); if (out > 0) tg.style.opacity = 1 - out });
    tagAnim(pie, lt, D * .1); if (out > 0) pie.style.opacity = 1 - out;
    const kc = p(lt, D * .52, .35); cz.setAttribute('opacity', kc); llamasAnim(L, t, .7);
    const km = p(lt, D * .53, D * .08); mantequilla.setAttribute('transform', `scale(${1 - km * .85})`); mantequilla.setAttribute('opacity', 1 - km);
    grasa.setAttribute('opacity', km); grasaB.setAttribute('opacity', km * (.6 + .4 * Math.sin(t * 2)));
    const kt = p(lt, D * .62, D * .14); // la cebolla suda: de morada a translúcida y apenas dorada
    tiras.forEach((ti, i) => { ti.gg.setAttribute('opacity', clamp(p(lt, D * .58 + i * .012, .25)) * (1 - p(lt, D * .82, .3)));
      ti.a.setAttribute('stroke', hexMix(hexMix('#a3457a', '#e6c3c9', clamp(kt * 1.5)), '#e9c98e', clamp(kt * 1.5 - .5))); ti.gg.setAttribute('transform', `translate(${Math.sin(t * 3 + i) * 2},0)`) });
    vaporAnim(st, t, 330, 70, 280, 110, p(lt, D * .62, .4) * (1 - p(lt, D * .86, .3)) * .8);
    harinaP.forEach(h => { const k = p(lt, D * .78 + h.d * D * .06, .4); h.e.setAttribute('opacity', k > 0 && k < 1 ? .95 : 0); h.e.setAttribute('cx', h.x); h.e.setAttribute('cy', lerp(90, h.y, eInOut(k))) });
    roux.setAttribute('opacity', p(lt, D * .8, .4) * .85);
    const kj = p(lt, D * .84, .3) * (1 - p(lt, D * .98, .25)), tilt = eInOut(p(lt, D * .85, .3)) * (1 - eInOut(p(lt, D * .97, .25)));
    jarra.setAttribute('opacity', kj); jarra.setAttribute('transform', `translate(720,160) rotate(${-tilt * 70})`);
    const kp = clamp(p(lt, D * .87, .2)) * (1 - p(lt, D * .96, .15));
    chorro.setAttribute('d', `M ${625} ${110} Q ${560} ${130} ${540} ${lerp(120, 320, kp)}`); chorro.setAttribute('opacity', kp > .02 ? .95 : 0);
    salsa.setAttribute('opacity', p(lt, D * .88, D * .1));
    const a = t * 5;
    surcos.forEach((s, i) => { const r = 40 + i * 38, a0 = a - i * .6; s.setAttribute('d', `M${Math.cos(a0) * r * 1.6},${Math.sin(a0) * r * .7} A${r * 1.6} ${r * .7} 0 0 1 ${Math.cos(a0 + 1.4) * r * 1.6},${Math.sin(a0 + 1.4) * r * .7}`) });
    gloss.setAttribute('opacity', .6 + .4 * Math.sin(t * 1.7));
    const kv = p(lt, D * .84, .4); varillas.setAttribute('opacity', kv);
    varillas.setAttribute('transform', `translate(${380 + Math.cos(a) * 110},${350 + Math.sin(a) * 50}) rotate(${Math.cos(a) * 12})`);
  };
};

// Paso 5: relleno fino — en la picadora, las hebras de carne y el sofrito pasan a un relleno fino con textura; 2 cdas. de bechamel
ILL.tritura = (box, o) => {
  const T = o.top || 760, svg = base(box, T);
  const id = ++uid, g = mk('g', { transform: 'translate(360,0)' }, svg);
  defsOf(g).innerHTML = `<clipPath id="pv${id}"><path d="M-150,60 L150,60 L120,450 L-120,450Z"/></clipPath>
  <linearGradient id="ps${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b98058"/><stop offset="1" stop-color="#7d4a2c"/></linearGradient>`;
  mk('rect', { x: -170, y: 450, width: 340, height: 130, rx: 30, fill: '#3e4a50', stroke: '#252d31', 'stroke-width': 6 }, g);
  mk('circle', { cx: 0, cy: 515, r: 26, fill: '#F2C14E' }, g);
  const ins = mk('g', { 'clip-path': `url(#pv${id})` }, g);
  const grueso = mk('g', {}, ins);
  const grumos = [...Array(10)].map((_, i) => { const gg = monton(grueso, -90 + (i % 4) * 60, 300 + Math.floor(i / 4) * 55, 50, 22, 26); return { gg, ph: rnd() * 6 } });
  const pasta = mk('g', {}, ins);
  const pr = mk('rect', { x: -160, y: 450, width: 320, height: 0, fill: `url(#ps${id})` }, pasta);
  const fino = mk('g', { opacity: 0 }, pasta); hebras(fino, 0, 360, 120, 70, 90, 2, 3.5);
  const bech = [0, 1].map(i => { const b = mk('g', { opacity: 0 }, ins); mk('ellipse', { rx: 46, ry: 22, fill: BECH }, b); mk('ellipse', { cx: -10, cy: -8, rx: 16, ry: 5, fill: '#fff', opacity: .7 }, b); return b });
  const cuchilla = mk('g', {}, ins); cuchilla.innerHTML = `<rect x="-6" y="-90" width="12" height="100" fill="#8b979e"/><path d="M-90,0 L90,0" stroke="#dfe6ea" stroke-width="10" stroke-linecap="round"/>`;
  mk('path', { d: 'M-150,60 L150,60 L120,450 L-120,450Z', fill: 'rgba(220,240,250,.14)', stroke: '#cfe3ec', 'stroke-width': 6 }, g);
  mk('rect', { x: -110, y: 90, width: 16, height: 320, rx: 8, fill: '#fff', opacity: .25 }, g);
  mk('rect', { x: -168, y: 30, width: 336, height: 40, rx: 14, fill: '#3e4a50' }, g);
  const C = mk('g', { opacity: 0 }, svg);
  C.innerHTML = `<rect x="-8" y="-170" width="16" height="150" rx="8" fill="#c3ced4"/><ellipse cy="-6" rx="40" ry="26" fill="#c3ced4"/><ellipse cy="-8" rx="30" ry="16" fill="${BECH}"/>`;
  return (lt, D, t) => {
    enter(svg, lt);
    const kg = p(lt, D * .1, D * .4), on = kg > 0 && kg < 1;
    cuchilla.setAttribute('transform', `translate(0,420) scale(${on ? Math.cos(t * 40) : 1},1)`);
    grumos.forEach(z => { const sh = on ? 6 : 0; z.gg.setAttribute('transform', `translate(${sh * Math.sin(t * 30 + z.ph)},${sh * Math.cos(t * 27 + z.ph)})`) });
    grueso.setAttribute('opacity', 1 - clamp(kg * 1.4 - .3));
    const h = 180 * eOut(kg); pr.setAttribute('y', 450 - h); pr.setAttribute('height', h);
    fino.setAttribute('opacity', clamp(kg * 1.5 - .3)); fino.setAttribute('transform', `translate(0,${(1 - eOut(kg)) * 120})`);
    [0, 1].forEach(i => { const k = p(lt, D * (.58 + i * .14), .35); bech[i].setAttribute('opacity', clamp(k * 2) * (1 - p(lt, D * .9, .3))); bech[i].setAttribute('transform', `translate(${i ? 40 : -40},${450 - 184})`) });
    const kc = p(lt, D * .52, .3) * (1 - p(lt, D * .84, .3)); C.setAttribute('opacity', kc);
    const ph = (lt - D * .55) / (D * .14), bob = Math.sin(clamp(ph % 1) * Math.PI);
    C.setAttribute('transform', `translate(${700 - bob * 40},${230 + bob * 40}) rotate(${-25 - bob * 25})`);
  };
};

// Paso 7: rellena y enrolla — placa cuadrada con la línea de relleno; se enrolla en un tubo con volumen y va a la fuente
ILL.enrolla = (box, o) => {
  const T = o.top || 760, svg = base(box, T);
  const id = ++uid; defsOf(svg).innerHTML = `<linearGradient id="tu${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f8e2a8"/><stop offset=".55" stop-color="#e5bf78"/><stop offset="1" stop-color="#a8752f"/></linearGradient>
  <linearGradient id="pq${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbeac0"/><stop offset="1" stop-color="#ecd08e"/></linearGradient>
  <clipPath id="lr${id}"><rect x="96" y="176" width="290" height="40" rx="20"/></clipPath>`;
  const tabla = mk('g', {}, svg); tabla.innerHTML = `<path d="M40,60 L500,60 L520,290 L20,290Z" fill="#7a5230"/><path d="M40,46 L500,46 L520,276 L20,276Z" fill="#c4935a"/>`;
  // placa: lado de atrás fijo (y 70); el borde de delante (con el relleno) sube al enrollar
  const placa = mk('path', { fill: `url(#pq${id})`, stroke: '#cfa760', 'stroke-width': 4 }, svg);
  const relleno = mk('g', { 'clip-path': `url(#lr${id})` }, svg);
  mk('rect', { x: 96, y: 176, width: 290, height: 40, rx: 20, fill: '#8a5234' }, relleno); hebras(relleno, 241, 196, 140, 18, 60, 3, 5);
  const rollo = mk('g', { opacity: 0 }, svg);
  mk('ellipse', { cx: 0, cy: 36, rx: 160, ry: 14, fill: 'rgba(0,0,0,.35)' }, rollo);
  mk('rect', { x: -150, y: -34, width: 300, height: 68, rx: 34, fill: `url(#tu${id})`, stroke: '#a8752f', 'stroke-width': 3 }, rollo);
  mk('ellipse', { cx: 150, cy: 0, rx: 20, ry: 34, fill: '#e8c27c', stroke: '#b5823f', 'stroke-width': 3 }, rollo);
  mk('path', { d: 'M150,-24 a14,24 0 1 1 -1,0 M150,-12 a7,12 0 1 1 -1,0', fill: 'none', stroke: '#b5823f', 'stroke-width': 3 }, rollo); // espiral de la pasta
  mk('path', { d: 'M-130,-20 L120,-20', stroke: '#fff6d6', 'stroke-width': 7, 'stroke-linecap': 'round', opacity: .6 }, rollo);
  const C = mk('g', { opacity: 0 }, svg);
  C.innerHTML = `<rect x="-8" y="-170" width="16" height="150" rx="8" fill="#c3ced4"/><ellipse cy="-6" rx="40" ry="26" fill="#c3ced4"/>`;
  const carga = monton(C, 0, -12, 28, 12, 20);
  const F = fuente3q(svg, 640, 460, .5, 6); F.capa.setAttribute('opacity', 1);
  F.tubes.forEach((tb, i) => tb.setAttribute('opacity', i < 3 ? 1 : 0));
  return (lt, D, t) => {
    enter(svg, lt);
    const kc = p(lt, D * .06, .3) * (1 - p(lt, D * .3, .3)); C.setAttribute('opacity', kc);
    const ks = p(lt, D * .1, D * .18); C.setAttribute('transform', `translate(${lerp(120, 360, ks)},${190}) rotate(-20)`);
    carga.setAttribute('opacity', 1 - ks);
    relleno.querySelector('rect').setAttribute('width', 290); relleno.setAttribute('opacity', 1);
    const cr = relleno.getAttribute('clip-path'); svg.querySelector(`#lr${id} rect`).setAttribute('width', 290 * ks);
    const kr = eInOut(p(lt, D * .32, D * .2));
    const yb = lerp(250, 86, kr); // borde delantero que sube
    placa.setAttribute('d', `M80,70 L400,70 L${lerp(420, 404, kr)},${yb} L${lerp(60, 76, kr)},${yb}Z`); placa.setAttribute('opacity', kr < .98 ? 1 : 0);
    relleno.setAttribute('transform', `translate(0,${lerp(0, yb - 230, kr)})`); relleno.setAttribute('opacity', kr < .6 ? 1 : 0);
    rollo.setAttribute('opacity', kr > .05 ? 1 : 0);
    const kf = eInOut(p(lt, D * .56, .7)), tx = 640 + F.xs[3] * .5, ty = 460 + (-150 + F.yF) * .5 / 1.6;
    rollo.setAttribute('transform', `translate(${lerp(240, tx, kf)},${lerp(yb, ty, kf) - Math.sin(kf * Math.PI) * 60}) rotate(${kf * 90}) scale(${lerp(lerp(.4, 1, kr), F.tw * .5 / 68, kf)})`);
    if (kf >= 1) rollo.setAttribute('opacity', 0);
    F.tubes[3].setAttribute('opacity', kf >= 1 ? 1 : 0);
    F.tubes[4].setAttribute('opacity', clamp(p(lt, D * .82, .3))); F.tubes[5].setAttribute('opacity', clamp(p(lt, D * .9, .3)));
  };
};

// Paso 8: al horno — la bechamel cubre los rollos (se intuyen los bultos), queso, y el gratinado aparece poco a poco
ILL.horno = (box, o) => {
  const T = o.top || 760, svg = base(box, T);
  const marco = mk('g', { opacity: 0 }, svg);
  marco.innerHTML = `<rect x="10" y="20" width="880" height="580" rx="44" fill="#1d2124" stroke="#4b5359" stroke-width="12"/><rect x="40" y="50" width="820" height="520" rx="30" fill="#3a1d0c"/>`;
  const glow = mk('rect', { x: 40, y: 50, width: 820, height: 520, rx: 30, fill: '#ff9a3c', opacity: 0 }, marco);
  const res = mk('path', { d: 'M80,80 L820,80', stroke: '#ff7a2a', 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-dasharray': '40 18', opacity: 0 }, marco);
  const F = fuente3q(svg, 450, 300, .95, 6); F.capa.setAttribute('opacity', 1);
  const cazo = mk('g', { opacity: 0 }, svg);
  cazo.innerHTML = `<rect x="-200" y="-14" width="150" height="26" rx="12" fill="#3b2b22"/><path d="M-60,-30 L60,-30 L50,40 Q0,60 -50,40Z" fill="#9aa7ae" stroke="#5d6b73" stroke-width="5"/><ellipse cx="0" cy="-30" rx="60" ry="12" fill="${BECH}"/>`;
  const chorro = mk('path', { fill: 'none', stroke: BECH, 'stroke-width': 22, 'stroke-linecap': 'round', opacity: 0 }, svg);
  const queso = [...Array(50)].map(() => ({ e: mk('rect', { width: 16, height: 5, rx: 2.5, fill: '#fff2a8', opacity: 0 }, svg), x: 150 + rnd() * 600, y: 200 + rnd() * 200, d: rnd(), r: rnd() * 180 }));
  const st = vapor(mk('g', {}, svg), 4);
  return (lt, D, t) => {
    enter(svg, lt);
    const kb = eInOut(p(lt, D * .04, D * .28)); F.cover(kb);
    const kz = p(lt, D * .02, .3) * (1 - p(lt, D * .32, .3)); cazo.setAttribute('opacity', kz);
    const cy = 150 + 300 * kb; cazo.setAttribute('transform', `translate(${560 + 40 * Math.sin(t * 3)},${cy - 120}) rotate(-28)`);
    chorro.setAttribute('d', `M${540 + 40 * Math.sin(t * 3)},${cy - 100} L${530 + 40 * Math.sin(t * 3)},${cy}`); chorro.setAttribute('opacity', kb > 0 && kb < 1 ? .95 : 0);
    queso.forEach(q => { const k = p(lt, D * .3 + q.d * D * .14, .4); q.e.setAttribute('opacity', k > 0 && k < 1 ? 1 : 0); q.e.setAttribute('transform', `translate(${q.x},${lerp(120, q.y, eInOut(k))}) rotate(${q.r})`) });
    F.cheese(p(lt, D * .32, D * .16));
    const ko = p(lt, D * .48, .4) * (1 - p(lt, D * .9, .35)); marco.setAttribute('opacity', ko);
    glow.setAttribute('opacity', ko * (.16 + .05 * Math.sin(t * 3))); res.setAttribute('opacity', ko);
    const kg = p(lt, D * .52, D * .35); F.gratin(eInOut(kg)); F.live(t, kg);
    vaporAnim(st, t, 300, 100, 150, 120, p(lt, D * .88, .4));
  };
};

// Cierre: plano final con la fuente gratinada y el canelón servido (sin vapor: el título está justo encima)
ILL.final = (box, o) => {
  const svg = base(box, o.top || 850, 260);
  const F = fuente3q(svg, 380, 100, .5, 6); F.capa.setAttribute('opacity', 1); F.cover(1); F.cheese(1); F.gratin(1);
  const P = servido(svg, 610, 190, .62);
  return (lt, D, t) => { const k = eBack(p(lt, .3, .6)); svg.style.opacity = clamp(p(lt, .3, .25)); svg.style.transform = `translateY(${(1 - k) * 40}px)`; F.live(t, 1) };
};

// =====================================================================================================================
// BANDEJA, 2.ª vuelta (el dueño: «el canelón individual es OK, pero lo que hay en la bandeja está borroso»).
// La bandeja se monta con EL MISMO canelón del plato, repetido: 4 rollos grandes con contorno nítido, bechamel con borde
// ondulado y gratinado en parches planos de 3 tonos. Sin desenfoques ni degradados en la comida; sin puntitos sueltos.
// Tres cuartos: se ven la pared frontal de la fuente, la parte de arriba de cada rollo y el relleno en los extremos.
// Sustituye a fuente3q en portada, «Rellena y enrolla», «Al horno» y cierre. El canelón del plato (servido) no cambia.
// =====================================================================================================================
function blob(cx, cy, r, n = 7, sq = .6) {
  const pts = [...Array(n)].map((_, i) => { const a = i / n * 6.283, rr2 = r * (.72 + rnd() * .45); return [cx + Math.cos(a) * rr2, cy + Math.sin(a) * rr2 * sq] });
  let d = ''; pts.forEach((pt, i) => { const q = pts[(i + 1) % n], m = [(pt[0] + q[0]) / 2, (pt[1] + q[1]) / 2]; d += (i ? ' Q' : `M${((pts[n - 1][0] + pt[0]) / 2).toFixed(1)},${((pts[n - 1][1] + pt[1]) / 2).toFixed(1)} Q`) + `${pt[0].toFixed(1)},${pt[1].toFixed(1)} ${m[0].toFixed(1)},${m[1].toFixed(1)}` });
  return d + 'Z';
}
const BECH_T = 'M-118,-40 Q-110,-74 -60,-72 L120,-72 Q168,-70 170,-20 Q172,6 158,10 Q150,-6 140,16 Q128,34 118,10 Q100,-4 86,22 Q70,30 60,6 Q40,-8 24,18 Q6,26 -6,4 Q-30,-8 -46,16 Q-64,24 -74,2 Q-96,-12 -104,8 Q-118,14 -118,-40Z';
// un canelón como el del plato, en estilo plano: cuerpo, banda de sombra, brillo, bechamel ondulada, gratinado y el extremo con el relleno
function canelonT(parent, x, y, s = 1) {
  const g = mk('g', { transform: `translate(${x},${y}) scale(${s})` }, parent);
  mk('path', { d: 'M-104,40 L126,40 Q150,40 150,52 Q150,62 126,62 L-104,62Z', fill: '#2a0f04', opacity: .55 }, g); // sombra/hueco bajo el rollo
  const body = mk('g', {}, g);
  mk('path', { d: 'M-110,-58 L120,-58 Q164,-58 164,-6 Q164,46 120,46 L-110,46Z', fill: '#ecc985', stroke: '#7a4c1a', 'stroke-width': 4 }, body);
  mk('path', { d: 'M-110,16 L128,16 Q156,14 162,4 Q156,42 120,44 L-110,44Z', fill: '#c9974f' }, body);
  mk('path', { d: 'M-92,-42 L112,-42', stroke: '#fff3cf', 'stroke-width': 9, 'stroke-linecap': 'round' }, body);
  const bech = mk('g', {}, g);
  mk('path', { d: BECH_T, fill: '#fbf1d6', stroke: '#b8955a', 'stroke-width': 3.5 }, bech);
  mk('path', { d: 'M-40,-62 L96,-62', stroke: '#ffffff', 'stroke-width': 7, 'stroke-linecap': 'round' }, bech);
  const queso = mk('g', { opacity: 0 }, bech);
  [[-60, -50], [-10, -56], [40, -48], [90, -55], [130, -40], [10, -38], [70, -36]].forEach(([qx, qy]) => mk('path', { d: blob(qx, qy, 11, 6, .5), fill: '#fff2a0', stroke: '#e3c65c', 'stroke-width': 2 }, queso));
  const grat = mk('g', { opacity: 0 }, bech);
  // parches de gratinado: forma irregular y alargada siguiendo el rollo; el tostado oscuro, desplazado hacia la cresta
  [[-50, -50, 40, 1], [30, -54, 46, 0], [110, -46, 34, 1]].forEach(([gx, gy, r, dk]) => {
    mk('path', { d: blob(gx, gy, r, 9, .42), fill: '#e7ab52', stroke: '#b9732a', 'stroke-width': 2.5 }, grat);
    mk('path', { d: blob(gx - r * .25, gy - 4, r * .55, 8, .35), fill: '#cf8a35' }, grat);
    if (dk) mk('path', { d: blob(gx + r * .35, gy - 6, r * .3, 7, .4), fill: '#a8632a' }, grat) });
  // extremo abierto: anillo de pasta y relleno de carne en hebras
  const id = ++uid; defsOf(g).innerHTML = `<clipPath id="ct${id}"><ellipse cx="-110" cy="-6" rx="43" ry="51"/></clipPath>`;
  mk('ellipse', { cx: -110, cy: -6, rx: 52, ry: 60, fill: '#efcf8c', stroke: '#7a4c1a', 'stroke-width': 4 }, g);
  mk('ellipse', { cx: -110, cy: -6, rx: 44, ry: 52, fill: '#7d4a2c', stroke: '#5a3018', 'stroke-width': 2 }, g);
  hebras(mk('g', { 'clip-path': `url(#ct${id})` }, g), -110, -6, 43, 51, 46, 3.5, 6);
  const bechE = mk('path', { d: 'M-156,-30 Q-140,-66 -100,-64 Q-66,-62 -62,-36 Q-80,-48 -96,-40 Q-112,-30 -126,-40 Q-142,-46 -156,-30Z', fill: '#fbf1d6', stroke: '#b8955a', 'stroke-width': 3 }, g);
  return { g, bech, bechE, grat, queso, show(k) { g.setAttribute('opacity', k) }, sauce(k) { bech.setAttribute('opacity', k); bechE.setAttribute('opacity', k) } };
}
// la fuente en tres cuartos, en estilo plano: borde, suelo, 4 rollos de atrás hacia delante y la pared frontal por delante
function fuenteT(parent, cx, cy, s = 1, n = 4) {
  const g = mk('g', { transform: `translate(${cx},${cy}) scale(${s})` }, parent);
  mk('path', { d: 'M-200,226 L220,226 Q262,226 262,240 Q262,254 220,254 L-200,254 Q-242,254 -242,240 Q-242,226 -200,226Z', fill: 'rgba(0,0,0,.4)' }, g); // sombra en la mesa
  mk('path', { d: rr(-235, -215, 470, 400, 70, 50), fill: '#d97a42', stroke: '#6e2c0f', 'stroke-width': 5 }, g);          // borde (arriba)
  mk('path', { d: rr(-210, -196, 420, 360, 52, 38), fill: '#5b230c', stroke: '#6e2c0f', 'stroke-width': 4 }, g);          // interior
  const capa = mk('path', { d: rr(-206, -192, 412, 352, 50, 36), fill: '#ead39c', opacity: 0 }, g);                         // bechamel del fondo
  const dy = 80, y0 = -128;
  const rolls = [...Array(n)].map((_, i) => canelonT(g, 18, y0 + i * dy, 1));
  // pared frontal y labio del borde, por delante de los rollos
  mk('path', { d: 'M-235,128 L235,128 L235,150 Q235,214 170,214 L-170,214 Q-235,214 -235,150Z', fill: '#d97a42', stroke: '#6e2c0f', 'stroke-width': 5 }, g);
  mk('path', { d: 'M-235,160 Q-235,214 -170,214 L170,214 Q235,214 235,160 L235,196 Q235,250 170,250 L-170,250 Q-235,250 -235,196Z', fill: '#9c4320', stroke: '#6e2c0f', 'stroke-width': 5 }, g);
  mk('path', { d: 'M-205,140 L205,140', stroke: '#f6a874', 'stroke-width': 6, 'stroke-linecap': 'round' }, g);
  mk('path', { d: 'M-200,236 Q0,246 200,236', fill: 'none', stroke: '#c9622f', 'stroke-width': 5 }, g);
  return { g, rolls, capa, rollY: i => y0 + i * dy,
    cover(k) { rolls.forEach((r, i) => r.sauce(clamp(k * n - i))) },
    cheese(k) { rolls.forEach(r => r.queso.setAttribute('opacity', k)) },
    gratin(k) { rolls.forEach((r, i) => r.grat.setAttribute('opacity', clamp(k * 1.6 - i * .2))) } };
}

ILL.portada = (box, o) => {
  const svg = base(box, o.top || 800, 680); svg.style.transformOrigin = '50% 55%';
  if (o.firma) div('a c', o.firma, `top:${(o.top || 800) - 72}px;font:600 34px Inter;color:#F7DFA6`, box);
  const st = vapor(mk('g', {}, svg), 3), st2 = vapor(mk('g', {}, svg), 2);
  const F = fuenteT(svg, 330, 335, 1.42); F.capa.setAttribute('opacity', 1); F.cover(1); F.cheese(1); F.gratin(1);
  const P = o.solo ? null : servido(svg, 655, 565, 1.28);
  return (lt, D, t) => {
    svg.style.opacity = 1; svg.style.transform = `scale(${lerp(1, 1.04, p(lt, 0, 8))})`;
    vaporAnim(st, t, 220, 120, 150, 90); vaporAnim(st2, t, 600, 80, 460, 110, P ? .9 : 0);
    if (!P) return; const k = (Math.sin(t * 1.4) + 1) / 2; P.hilo.setAttribute('d', `M-150,-20 Q${-170 - 4 * k},10 -162,${40 + 6 * k}`); P.gota.setAttribute('cy', 44 + 6 * k);
  };
};

ILL.final = (box, o) => {
  const svg = base(box, o.top || 850, 260);
  const F = fuenteT(svg, 330, 112, .46); F.capa.setAttribute('opacity', 1); F.cover(1); F.cheese(1); F.gratin(1);
  servido(svg, 610, 178, .6);
  return (lt, D, t) => { const k = eBack(p(lt, .3, .6)); svg.style.opacity = clamp(p(lt, .3, .25)); svg.style.transform = `translateY(${(1 - k) * 40}px)` };
};

ILL.enrolla = (box, o) => {
  const T = o.top || 760, svg = base(box, T);
  const id = ++uid; defsOf(svg).innerHTML = `<clipPath id="lr${id}"><rect x="96" y="176" width="290" height="40" rx="20"/></clipPath>`;
  const tabla = mk('g', {}, svg); tabla.innerHTML = `<path d="M40,60 L500,60 L520,290 L20,290Z" fill="#7a5230"/><path d="M40,46 L500,46 L520,276 L20,276Z" fill="#c4935a" stroke="#7a5230" stroke-width="3"/>`;
  const placa = mk('path', { fill: '#f6e0a6', stroke: '#b98a45', 'stroke-width': 4 }, svg);
  const relleno = mk('g', { 'clip-path': `url(#lr${id})` }, svg);
  mk('rect', { x: 96, y: 176, width: 290, height: 40, rx: 20, fill: '#7d4a2c' }, relleno); hebras(relleno, 241, 196, 140, 18, 60, 3, 5);
  // el rollo que se forma: el mismo canelón, sin bechamel
  const R = canelonT(svg, 0, 0, 1); R.sauce(0); R.g.setAttribute('opacity', 0);
  const C = mk('g', { opacity: 0 }, svg);
  C.innerHTML = `<rect x="-8" y="-170" width="16" height="150" rx="8" fill="#c3ced4"/><ellipse cy="-6" rx="40" ry="26" fill="#c3ced4"/>`;
  const carga = monton(C, 0, -12, 28, 12, 20);
  const F = fuenteT(svg, 690, 430, .56); F.capa.setAttribute('opacity', 1); F.cover(0);
  F.rolls.forEach((r, i) => r.show(i < 2 ? 1 : 0));
  const tx = 690 + 18 * .56, ty = 430 + F.rollY(2) * .56;
  return (lt, D, t) => {
    enter(svg, lt);
    const kc = p(lt, D * .06, .3) * (1 - p(lt, D * .3, .3)); C.setAttribute('opacity', kc);
    const ks = p(lt, D * .1, D * .18); C.setAttribute('transform', `translate(${lerp(120, 360, ks)},${190}) rotate(-20)`);
    carga.setAttribute('opacity', 1 - ks); svg.querySelector(`#lr${id} rect`).setAttribute('width', 290 * ks);
    const kr = eInOut(p(lt, D * .32, D * .2)), yb = lerp(250, 110, kr);
    placa.setAttribute('d', `M80,70 L400,70 L${lerp(420, 404, kr)},${yb} L${lerp(60, 76, kr)},${yb}Z`); placa.setAttribute('opacity', kr < .9 ? 1 : 0);
    relleno.setAttribute('transform', `translate(0,${lerp(0, yb - 230, kr)})`); relleno.setAttribute('opacity', kr < .6 ? 1 : 0);
    const kf = eInOut(p(lt, D * .56, .7));
    const sc = lerp(lerp(.5, .95, kr), .56, kf);
    R.g.setAttribute('opacity', kr > .3 && kf < 1 ? 1 : 0);
    R.g.setAttribute('transform', `translate(${lerp(250, tx, kf)},${lerp(yb - 10, ty, kf) - Math.sin(kf * Math.PI) * 70}) scale(${sc})`);
    F.rolls[2].show(kf >= 1 ? 1 : 0); F.rolls[3].show(clamp(p(lt, D * .84, .3)));
  };
};

ILL.horno = (box, o) => {
  const T = o.top || 760, svg = base(box, T);
  const marco = mk('g', { opacity: 0 }, svg);
  marco.innerHTML = `<rect x="10" y="20" width="880" height="590" rx="44" fill="#1d2124" stroke="#4b5359" stroke-width="12"/><rect x="40" y="50" width="820" height="530" rx="30" fill="#3a1d0c"/>`;
  const glow = mk('rect', { x: 40, y: 50, width: 820, height: 530, rx: 30, fill: '#ff9a3c', opacity: 0 }, marco);
  const res = mk('path', { d: 'M80,80 L820,80', stroke: '#ff7a2a', 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-dasharray': '40 18', opacity: 0 }, marco);
  const F = fuenteT(svg, 440, 335, 1.0); F.capa.setAttribute('opacity', 1); F.cover(0);
  const cazo = mk('g', { opacity: 0 }, svg);
  cazo.innerHTML = `<rect x="-200" y="-14" width="150" height="26" rx="12" fill="#3b2b22"/><path d="M-60,-30 L60,-30 L50,40 Q0,60 -50,40Z" fill="#9aa7ae" stroke="#5d6b73" stroke-width="5"/><ellipse cx="0" cy="-30" rx="60" ry="12" fill="${BECH}"/>`;
  const chorro = mk('path', { fill: 'none', stroke: BECH, 'stroke-width': 22, 'stroke-linecap': 'round', opacity: 0 }, svg);
  const queso = [...Array(46)].map(() => ({ e: mk('rect', { width: 16, height: 5, rx: 2.5, fill: '#fff2a8', stroke: '#e3c65c', 'stroke-width': 1, opacity: 0 }, svg), x: 260 + rnd() * 400, y: 200 + rnd() * 240, d: rnd(), r: rnd() * 180 }));
  const st = vapor(mk('g', {}, svg), 4);
  return (lt, D, t) => {
    enter(svg, lt);
    const kb = eInOut(p(lt, D * .04, D * .28)); F.cover(kb);
    const kz = p(lt, D * .02, .3) * (1 - p(lt, D * .32, .3)); cazo.setAttribute('opacity', kz);
    const cy = 170 + 300 * kb; cazo.setAttribute('transform', `translate(${640 + 30 * Math.sin(t * 3)},${cy - 120}) rotate(-28)`);
    chorro.setAttribute('d', `M${620 + 30 * Math.sin(t * 3)},${cy - 100} L${610 + 30 * Math.sin(t * 3)},${cy}`); chorro.setAttribute('opacity', kb > 0 && kb < 1 ? .95 : 0);
    queso.forEach(q => { const k = p(lt, D * .3 + q.d * D * .14, .4); q.e.setAttribute('opacity', k > 0 && k < 1 ? 1 : 0); q.e.setAttribute('transform', `translate(${q.x},${lerp(120, q.y, eInOut(k))}) rotate(${q.r})`) });
    F.cheese(p(lt, D * .34, D * .14) * (1 - p(lt, D * .7, D * .1)));
    const ko = p(lt, D * .48, .4) * (1 - p(lt, D * .9, .35)); marco.setAttribute('opacity', ko);
    glow.setAttribute('opacity', ko * (.16 + .05 * Math.sin(t * 3))); res.setAttribute('opacity', ko);
    F.gratin(p(lt, D * .52, D * .35));
    vaporAnim(st, t, 300, 100, 160, 110, p(lt, D * .88, .4));
  };
};
