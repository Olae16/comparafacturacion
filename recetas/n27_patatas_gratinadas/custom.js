// Patatas gratinadas (n27, variación 2 «mano en el fotograma 0») — ilustraciones, escenas y fondo propios.
// Se ejecuta dentro de engine.html (helpers: mk, div, p, lerp, eBack, eOut, eInOut, clamp, rnd, hexMix, md, chipHTML, ILL, SCENES…).
// Todo se dibuja en coordenadas de página (1080×1920). En los pasos, las ilustraciones quedan entre y≈700 (debajo de títulos
// y chips) e y≈1400 (encima de los subtítulos). Nada animado cruza un texto; lo que no se usa se oculta con opacidad 0
// dentro del cuadro. Ningún dibujo sale de otra carpeta: fuente de barro, láminas, mano, tabla, horno y queso son nuevos.

const f1 = n => (+n).toFixed(1);
const page = (box, defs = '') => {
  box.innerHTML = `<svg viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden"><defs>${defs}</defs></svg>`;
  return box.firstChild;
};
const G = (parent, attrs = {}) => mk('g', attrs, parent);
const appear = (g, lt) => {
  g.setAttribute('opacity', f1(clamp(p(lt, 0, .25))));
  g.setAttribute('transform', `translate(0,${f1((1 - eBack(p(lt, 0, .55))) * 70)})`);
};
const vis = (el, on) => el.setAttribute('opacity', on > 0 ? f1(Math.min(1, on)) : 0);
const zoomT = (g, cx, cy, s) => g.setAttribute('transform', `translate(${cx},${cy}) scale(${(Math.round(s * 1000) / 1000)}) translate(${-cx},${-cy})`);
const tr = (g, x, y, r = 0, s = 1) => g.setAttribute('transform', `translate(${f1(x)},${f1(y)}) rotate(${f1(r)}) scale(${(Math.round(s * 1000) / 1000)})`);
const clip = (svg, build) => { const id = 'cp' + (++uid), c = mk('clipPath', { id }, svg.querySelector('defs')); build(c); return `url(#${id})`; };

// ---- colores ----
const K = {
  raw: '#F5DF9E', rawEdge: '#D6B463', rawLt: '#FFF1C4', cream: '#FFF3D4', creamDk: '#EBD7A6',
  gold: '#EDB94F', goldEdge: '#A9661F', goldLt: '#FFD97E', brown: '#8E4F17', crust: '#C9852E',
  dish: '#B3311F', dishDk: '#6E180F', dishLt: '#D9553A', glaze: '#F4E9D6',
  skin: '#EDB892', skinDk: '#B9805C', skinLt: '#F8D2B4', sleeve: '#2F5D4E', nut: '#7A4A22',
  wood: '#C99257', woodDk: '#9A6633', steel: '#C9D0D6', foil: '#D9DEE3', ink: '#FFF7E8'
};
const DEFS = `
<radialGradient id="gGloss" cx=".35" cy=".3" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<linearGradient id="gDish" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5E140C"/><stop offset=".25" stop-color="#B3311F"/><stop offset=".45" stop-color="#E06247"/><stop offset=".7" stop-color="#A72C1B"/><stop offset="1" stop-color="#4E0F08"/></linearGradient>
<linearGradient id="gRim" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8E2416"/><stop offset=".35" stop-color="#E4694C"/><stop offset=".6" stop-color="#C23A25"/><stop offset="1" stop-color="#7A1D11"/></linearGradient>
<radialGradient id="gCream" cx=".45" cy=".35" r=".75"><stop offset="0" stop-color="#FFFBEA"/><stop offset=".6" stop-color="#FFF0CC"/><stop offset="1" stop-color="#E9D29C"/></radialGradient>
<radialGradient id="gGold" cx=".45" cy=".35" r=".8"><stop offset="0" stop-color="#FFD77A"/><stop offset=".55" stop-color="#EDB54A"/><stop offset="1" stop-color="#B9732A"/></radialGradient>
<radialGradient id="gSlice" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#FFF4C8"/><stop offset=".7" stop-color="#F5DF9E"/><stop offset="1" stop-color="#E5C77C"/></radialGradient>
<radialGradient id="gSliceG" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#FFE08C"/><stop offset=".6" stop-color="#EDB54A"/><stop offset="1" stop-color="#B56D22"/></radialGradient>
<linearGradient id="gSteel" x1="0" x2="1"><stop offset="0" stop-color="#6f767d"/><stop offset=".3" stop-color="#c9cfd5"/><stop offset=".55" stop-color="#f2f4f6"/><stop offset="1" stop-color="#7d848b"/></linearGradient>
<linearGradient id="gFoil" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F4F6F8"/><stop offset=".3" stop-color="#B9C1C8"/><stop offset=".55" stop-color="#EEF1F3"/><stop offset=".8" stop-color="#A7B0B8"/><stop offset="1" stop-color="#E2E6EA"/></linearGradient>
<linearGradient id="gWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D9A469"/><stop offset="1" stop-color="#B07A40"/></linearGradient>
<linearGradient id="gOven" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3B4650"/><stop offset="1" stop-color="#1E262D"/></linearGradient>
<radialGradient id="gGlow" cx=".5" cy=".6" r=".7"><stop offset="0" stop-color="#FFB04A" stop-opacity=".95"/><stop offset=".6" stop-color="#E0661E" stop-opacity=".7"/><stop offset="1" stop-color="#5A1E08" stop-opacity=".9"/></radialGradient>
<linearGradient id="gJug" x1="0" x2="1"><stop offset="0" stop-color="#D8DEE4"/><stop offset=".35" stop-color="#FFFFFF"/><stop offset="1" stop-color="#B8C0C8"/></linearGradient>`;

// ---- fondo: motas cálidas muy tenues que suben, dentro del cuadro y detrás de todo ----
(() => {
  const DECO = document.getElementById('deco');
  const vv = [...Array(9)].map(() => { const r = 30 + rnd() * 50; return { d: div('mota', null, `width:${r * 2}px;height:${r * 2}px`, DECO), x: 160 + rnd() * 760, r, v: 22 + rnd() * 18, ph: rnd() * 2000 }; });
  window.ON_RENDER = t => {
    for (const b of vv) {
      const k = ((t * b.v + b.ph) % 1200) / 1200, y = lerp(1560, 320, k);
      b.d.style.transform = `translate(${f1(b.x - b.r + Math.sin(t * .5 + b.ph) * 30)}px,${f1(y - b.r)}px)`;
      b.d.style.opacity = f1(Math.sin(Math.PI * k));
    }
  };
})();

// ---- escenas propias ----
SCENES.gancho = ({ s, add }) => {
  add(s.badge, 'rn', '', { instant: true });
  add(md(s.title), 'c title hk', 'top:300px;padding:0 30px', { instant: true });
  add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1560px', { instant: true });
};
SCENES.cierre = ({ s, add, anims }) => {
  add(md(s.title), 'c title', 'top:262px;padding:0 40px;font-size:108px', { at: .05, dy: 60 });
  const cw = add('', 'chips', 'left:50px;right:50px;top:545px', { at: 0, raw: true });
  const ch = div('chip cta', chipHTML(s.chip), null, cw); anims.push([ch, { at: .3, scale: .6, dy: 20 }]);
};

// ================= piezas =================
// LÁMINA de patata vista en tres cuartos: canto (grosor) + cara + brillo. pal: 'raw' (cruda, con nata) o 'gold' (gratinada)
function lamina(parent, x, y, s, rot = 0, pal = 'raw') {
  const g = G(parent, { transform: `translate(${f1(x)},${f1(y)}) rotate(${f1(rot)})` });
  const gold = pal === 'gold';
  mk('ellipse', { cx: 0, cy: f1(s * .14), rx: f1(s), ry: f1(s * .6), fill: gold ? K.goldEdge : K.rawEdge }, g);
  mk('ellipse', { cx: 0, cy: 0, rx: f1(s), ry: f1(s * .6), fill: gold ? 'url(#gSliceG)' : 'url(#gSlice)' }, g);
  if (gold) mk('path', { d: `M${f1(-s * .95)},${f1(s * .05)} A${f1(s)},${f1(s * .6)} 0 0 0 ${f1(s * .95)},${f1(s * .05)}`, stroke: K.brown, 'stroke-width': f1(s * .1), fill: 'none', opacity: .55 }, g);
  mk('path', { d: `M${f1(-s * .62)},${f1(-s * .2)} Q${f1(-s * .2)},${f1(-s * .52)} ${f1(s * .35)},${f1(-s * .4)}`, stroke: '#fff', 'stroke-width': f1(s * .09), 'stroke-linecap': 'round', fill: 'none', opacity: gold ? .45 : .75 }, g);
  return g;
}
// ABANICO de láminas dentro de la fuente (filas solapadas como tejas, de atrás adelante). Devuelve las láminas con su sitio.
function abanico(parent, cx, cy, RXi, RYi, pal = 'raw', o = {}) {
  const out = [], rows = o.rows || 6, s = o.s || 56;
  for (let j = 0; j < rows; j++) {
    const rg = G(parent), v = lerp(-.86, .8, j / (rows - 1)), y = cy + v * RYi, w = RXi * Math.sqrt(Math.max(0, 1 - v * v)) * 1.02;
    const dx = s * .6, n = Math.max(2, Math.floor((2 * w) / dx));
    for (let i = 0; i <= n; i++) {
      const x = cx - w + i * (2 * w / n), r = (j % 2 ? 8 : -8) + rnd() * 8 - 4;
      out.push({ rg, g: lamina(rg, x, y + Math.sin(i * 1.7) * 4, s * (.92 + rnd() * .14), r, pal), x, y, j, i });
    }
  }
  return out;
}
// FUENTE de barro esmaltado, ovalada, en tres cuartos. Capas: atrás (sombra, cuerpo, borde), dentro (recortado) y labio delantero
function fuenteG(svg, parent, cx, cy, RX, RY, Hd = 78) {
  const back = G(parent), inside = G(parent), front = G(parent);
  const ri = 30, RXi = RX - ri, RYi = RY - ri * .45;
  mk('ellipse', { cx, cy: cy + Hd + 22, rx: RX * 1.02, ry: RY * .62, fill: 'rgba(0,0,0,.5)' }, back);
  // asas
  [-1, 1].forEach(sg => { mk('ellipse', { cx: cx + sg * (RX + 16), cy: cy + 18, rx: 40, ry: 22, fill: K.dishDk }, back); mk('ellipse', { cx: cx + sg * (RX + 14), cy: cy + 8, rx: 37, ry: 19, fill: 'url(#gRim)' }, back); });
  // cuerpo (lado exterior)
  mk('path', { d: `M${cx - RX},${cy} L${cx - RX * .97},${cy + Hd} A${RX * .97},${RY * .97} 0 0 0 ${cx + RX * .97},${cy + Hd} L${cx + RX},${cy} Z`, fill: 'url(#gDish)' }, back);
  mk('ellipse', { cx, cy, rx: RX, ry: RY, fill: 'url(#gRim)' }, back);
  mk('ellipse', { cx, cy: cy + 3, rx: RXi, ry: RYi, fill: K.glaze }, back);
  mk('ellipse', { cx, cy: cy + 6, rx: RXi - 6, ry: RYi - 4, fill: '#E7D6BC' }, back);
  const cp = clip(svg, c => mk('ellipse', { cx, cy: cy + 2, rx: RXi - 2, ry: RYi - 2 }, c));
  inside.setAttribute('clip-path', cp);
  // labio delantero: la media corona de delante, que tapa el contenido
  mk('path', { d: `M${cx - RX},${cy} A${RX},${RY} 0 0 0 ${cx + RX},${cy} L${cx + RXi},${cy + 3} A${RXi},${RYi} 0 0 1 ${cx - RXi},${cy + 3} Z`, fill: 'url(#gRim)' }, front);
  mk('path', { d: `M${cx - RX * .8},${cy + RY * .58} A${RX},${RY} 0 0 0 ${cx + RX * .2},${cy + RY * .99}`, stroke: '#fff', 'stroke-width': 7, 'stroke-linecap': 'round', fill: 'none', opacity: .45 }, front);
  mk('path', { d: `M${cx - RXi * .9},${cy - RYi * .4} A${RXi},${RYi} 0 0 1 ${cx - RXi * .2},${cy - RYi * .98}`, stroke: '#fff', 'stroke-width': 5, 'stroke-linecap': 'round', fill: 'none', opacity: .35 }, back);
  return { back, inside, front, RXi, RYi };
}
// contenido CRUDO: nata en el fondo, abanico de láminas, charcos de nata brillante, nuez moscada y pimienta
function crudo(parent, cx, cy, RXi, RYi, o = {}) {
  const g = G(parent);
  mk('ellipse', { cx, cy, rx: RXi, ry: RYi, fill: 'url(#gCream)' }, g);
  const L = abanico(g, cx, cy - 4, RXi, RYi, 'raw', o);
  const pools = G(g), glints = [];
  for (let i = 0; i < 26; i++) {
    const a = rnd() * 6.283, r = Math.sqrt(rnd()) * .88, x = cx + Math.cos(a) * r * RXi, y = cy + Math.sin(a) * r * RYi;
    mk('ellipse', { cx: f1(x), cy: f1(y), rx: f1(18 + rnd() * 22), ry: f1(7 + rnd() * 6), fill: K.cream, opacity: .8 }, pools);
    const e = mk('ellipse', { cx: f1(x - 4), cy: f1(y - 2), rx: f1(7 + rnd() * 6), ry: f1(3), fill: '#fff' }, pools); glints.push({ e, ph: rnd() * 6 });
  }
  for (let i = 0; i < 70; i++) { const a = rnd() * 6.283, r = Math.sqrt(rnd()) * .9; mk('circle', { cx: f1(cx + Math.cos(a) * r * RXi), cy: f1(cy + Math.sin(a) * r * RYi), r: f1(1.6 + rnd() * 2.2), fill: rnd() < .5 ? K.nut : '#2a1f18', opacity: .8 }, g); }
  return { g, L, glint: t => glints.forEach(q => q.e.setAttribute('opacity', f1(clamp(.25 + .75 * Math.sin(t * 2.4 + q.ph))))) };
}
// contenido GRATINADO: láminas doradas con los bordes tostados, queso fundido, burbujas y manchas tostadas
function gratinado(parent, cx, cy, RXi, RYi, o = {}) {
  const g = G(parent);
  mk('ellipse', { cx, cy, rx: RXi, ry: RYi, fill: 'url(#gGold)' }, g);
  mk('ellipse', { cx, cy: cy + RYi * .55, rx: RXi * .95, ry: RYi * .4, fill: '#F7DA8E', opacity: .5 }, g);
  abanico(g, cx, cy - 4, RXi, RYi, 'gold', o);
  const melt = G(g);
  for (let i = 0; i < 30; i++) { const a = rnd() * 6.283, r = Math.sqrt(rnd()) * .85; mk('ellipse', { cx: f1(cx + Math.cos(a) * r * RXi), cy: f1(cy + Math.sin(a) * r * RYi), rx: f1(26 + rnd() * 30), ry: f1(10 + rnd() * 10), fill: rnd() < .5 ? K.goldLt : K.crust, opacity: .55 }, melt); }
  for (let i = 0; i < 26; i++) { const a = rnd() * 6.283, r = Math.sqrt(rnd()) * .85; mk('ellipse', { cx: f1(cx + Math.cos(a) * r * RXi), cy: f1(cy + Math.sin(a) * r * RYi), rx: f1(6 + rnd() * 12), ry: f1(4 + rnd() * 5), fill: K.brown, opacity: .55 }, melt); }
  const bub = [...Array(16)].map(() => { const a = rnd() * 6.283, r = .82 + rnd() * .14; return { e: mk('circle', { cx: f1(cx + Math.cos(a) * r * RXi), cy: f1(cy + Math.sin(a) * r * RYi), r: 6, fill: '#FFF0C0', stroke: K.crust, 'stroke-width': 2 }, g), ph: rnd() * 6 }; });
  const glints = [...Array(14)].map(() => { const a = rnd() * 6.283, r = Math.sqrt(rnd()) * .8; return { e: mk('ellipse', { cx: f1(cx + Math.cos(a) * r * RXi), cy: f1(cy + Math.sin(a) * r * RYi), rx: 10, ry: 4, fill: '#fff' }, g), ph: rnd() * 6 }; });
  return {
    g, live: t => {
      bub.forEach(b => { const k = (t * .8 + b.ph) % 1; b.e.setAttribute('r', f1(3 + k * 9)); b.e.setAttribute('opacity', f1(Math.sin(Math.PI * k) * .9)); });
      glints.forEach(q => q.e.setAttribute('opacity', f1(clamp(.2 + .7 * Math.sin(t * 2.2 + q.ph)))));
    }
  };
}
// CARA DEL CORTE: capas finas de patata y nata a la vista, bajo la costra dorada (franja de ancho w y alto h)
function capasCorte(parent, x, y, w, h, n = 7) {
  const g = G(parent);
  mk('rect', { x, y, width: w, height: h, fill: K.cream }, g);
  const lh = h / (n + .6);
  for (let i = 0; i < n; i++) {
    const yy = y + lh * .6 + i * lh, wav = i % 2 ? 3 : -3;
    mk('path', { d: `M${x},${f1(yy)} Q${f1(x + w * .25)},${f1(yy + wav)} ${f1(x + w * .5)},${f1(yy)} T${x + w},${f1(yy)} L${x + w},${f1(yy + lh * .62)} Q${f1(x + w * .75)},${f1(yy + lh * .62 - wav)} ${f1(x + w * .5)},${f1(yy + lh * .62)} T${x},${f1(yy + lh * .62)} Z`, fill: i % 3 === 0 ? '#F9E6A8' : K.raw }, g);
  }
  mk('path', { d: `M${x},${y} L${x + w},${y} L${x + w},${f1(y + lh * .7)} Q${f1(x + w * .5)},${f1(y + lh * 1.1)} ${x},${f1(y + lh * .7)} Z`, fill: K.crust }, g);
  mk('rect', { x, y, width: w, height: 5, fill: K.brown, opacity: .7 }, g);
  return g;
}
// PORCIÓN en la pala: cubo en tres cuartos (arriba dorado, delante las capas, lado más oscuro) y la pala de acero debajo
function porcion(parent, w, h, d) {
  const g = G(parent), pala = G(g), blk = G(g);
  pala.innerHTML = `<path d="M${-w * .7},${h + 4} L${w * .7},${h + 4} L${w * .7 + d},${h - d * .55} L${-w * .7 + d},${h - d * .55}Z" fill="url(#gSteel)" stroke="#6f767d" stroke-width="3"/>
    <path d="M${w * .7 + d * .5},${h - d * .3} C${w * .9 + d},${h - 120} ${w + d + 40},${h - 200} ${w + d + 60},${h - 260}" stroke="#2b2b2b" stroke-width="30" stroke-linecap="round" fill="none"/>`;
  // lado derecho
  mk('path', { d: `M${w / 2},0 L${w / 2 + d},${-d * .55} L${w / 2 + d},${h - d * .55} L${w / 2},${h}Z`, fill: '#E0BE6E' }, blk);
  // cara delantera con las capas
  capasCorte(blk, -w / 2, 0, w, h, 7);
  // tapa dorada
  mk('path', { d: `M${-w / 2},0 L${w / 2},0 L${w / 2 + d},${-d * .55} L${-w / 2 + d},${-d * .55}Z`, fill: 'url(#gGold)' }, blk);
  for (let i = 0; i < 6; i++) mk('ellipse', { cx: f1(-w / 2 + d * .4 + rnd() * w), cy: f1(-d * .3 + rnd() * 10 - 5), rx: f1(8 + rnd() * 10), ry: 4, fill: K.brown, opacity: .5 }, blk);
  mk('path', { d: `M${-w / 2 + 6},-4 Q${f1(-w / 2 + d * .5)},${f1(-d * .4)} ${-w / 2 + d},${-d * .55 + 2}`, stroke: K.goldLt, 'stroke-width': 4, fill: 'none', opacity: .8 }, blk);
  return g;
}
// MANO que coge una lámina con el pulgar y el índice (viene de arriba a la derecha; la manga se desvanece dentro del cuadro)
function mano(parent, id) {
  const g = G(parent), slice = G(g);
  const d = parent.ownerSVGElement.querySelector('defs');
  d.insertAdjacentHTML('beforeend', `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="120" y1="-160" x2="180" y2="-370"><stop offset="0" stop-color="${K.sleeve}"/><stop offset=".55" stop-color="${K.sleeve}"/><stop offset="1" stop-color="${K.sleeve}" stop-opacity="0"/></linearGradient>
    <linearGradient id="${id}s" gradientUnits="userSpaceOnUse" x1="60" y1="-60" x2="180" y2="-260"><stop offset="0" stop-color="${K.skin}"/><stop offset="1" stop-color="${K.skinDk}"/></linearGradient>`);
  // la lámina que sostiene
  lamina(slice, -18, 14, 56, -10, 'raw');
  const H = G(g);
  H.innerHTML = `
    <path d="M126,-160 C150,-220 168,-290 182,-370" stroke="url(#${id})" stroke-width="116" stroke-linecap="butt" fill="none"/>
    <path d="M70,-70 C96,-112 114,-140 130,-170" stroke="url(#${id}s)" stroke-width="86" stroke-linecap="round" fill="none"/>
    <path d="M150,-196 C180,-246 200,-286 220,-326" stroke="#E4E9E6" stroke-width="96" stroke-linecap="butt" fill="none" opacity=".0"/>
    <ellipse cx="58" cy="-48" rx="66" ry="54" fill="${K.skin}" stroke="${K.skinDk}" stroke-width="4" transform="rotate(-35 58 -48)"/>
    <path d="M18,-70 C-10,-70 -24,-48 -22,-22 C-20,-8 -8,-4 4,-10 C10,-30 22,-46 40,-56Z" fill="${K.skin}" stroke="${K.skinDk}" stroke-width="4"/>
    <path d="M10,-14 C2,-6 -2,0 2,4" stroke="${K.skinDk}" stroke-width="3" fill="none"/>
    <ellipse cx="-14" cy="-24" rx="9" ry="6" fill="${K.skinLt}" transform="rotate(-30 -14 -24)"/>
    <path d="M30,20 C10,30 -6,30 -14,22 C-18,14 -10,6 4,6 C22,4 38,-2 52,-12 C66,-4 54,12 30,20Z" fill="${K.skin}" stroke="${K.skinDk}" stroke-width="4"/>
    <ellipse cx="-6" cy="16" rx="8" ry="5" fill="${K.skinLt}"/>
    <path d="M96,-6 C110,10 104,30 86,34 C72,36 66,22 70,8" fill="${K.skin}" stroke="${K.skinDk}" stroke-width="4"/>
    <path d="M118,-30 C134,-12 128,10 110,14 C98,16 92,2 96,-10" fill="${K.skin}" stroke="${K.skinDk}" stroke-width="4"/>
    <path d="M40,-90 C70,-104 100,-96 118,-78" stroke="${K.skinLt}" stroke-width="8" stroke-linecap="round" fill="none" opacity=".7"/>`;
  return { g, slice };
}
const marca = (parent, ok) => {
  const g = G(parent);
  mk('circle', { cx: 0, cy: 0, r: 52, fill: ok ? '#3E9B35' : '#D8352A', stroke: '#FFF7E8', 'stroke-width': 8 }, g);
  mk('path', { d: ok ? 'M-22,2 L-6,18 L24,-14' : 'M-18,-18 L18,18 M18,-18 L-18,18', stroke: '#fff', 'stroke-width': 13, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' }, g);
  return g;
};
const showMarca = (m, x, y, lt, at) => { const k = eBack(p(lt, at, .45)); vis(m, p(lt, at, .15)); m.setAttribute('transform', `translate(${x},${y}) scale(${f1(Math.max(.01, k))})`); };
const vapor = (parent, n = 3) => [...Array(n)].map(() => mk('path', { fill: 'none', stroke: 'rgba(255,255,255,.38)', 'stroke-width': 13, 'stroke-linecap': 'round' }, parent));
const moverVapor = (paths, xs, base, t, h = 230) => paths.forEach((e, i) => { e.setAttribute('d', steamD(xs[i], base, i, t, h)); e.setAttribute('opacity', f1(.5 + .4 * Math.sin(t * 1.3 + i))); });
const svgText = (parent, x, y, txt, size, o = {}) => { const e = mk('text', { x, y, 'text-anchor': o.anchor || 'middle', 'font-family': 'Inter', 'font-weight': o.w || 800, 'font-size': size, fill: o.fill || K.ink, 'letter-spacing': o.ls ?? -1 }, parent); e.textContent = txt; return e; };

// ================= ILUSTRACIONES =================
// FUENTE: gancho (la mano monta el abanico; corte a primer plano a 1,6 s con la nata que cae), resultado y cierre
ILL.fuente = (box, o) => {
  const mode = o.mode, hook = mode === 'hook', svg = page(box, DEFS);
  const cx = 540, cy = hook ? 1170 : 1170, RX = hook ? 440 : 400, RY = hook ? 260 : 200;
  const root = G(svg), zoom = G(root);
  const F = fuenteG(svg, zoom, cx, cy, RX, RY, hook ? 104 : 96);
  let C, cav = null, por = null, strands = [], hand = null, held = null, jug = null, stream = null, ripples = [];
  if (hook) {
    C = crudo(F.inside, cx, cy, F.RXi, F.RYi, { rows: 6, s: 66 });
    // la lámina que falta (fila 4, a la derecha) y la siguiente, que la mano pone después del corte
    const pick = (j, x) => C.L.filter(q => q.j === j).sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0];
    held = [pick(4, cx + 90), pick(3, cx - 60)]; held.forEach(q => vis(q.g, 0));
    // jarra de nata para el primer plano
    jug = G(zoom); jug.innerHTML = `<path d="M-70,-120 L70,-120 L60,60 Q0,80 -60,60Z" fill="url(#gJug)" stroke="#9aa3ab" stroke-width="4"/><path d="M-70,-120 Q-100,-130 -96,-100 L-70,-96" fill="url(#gJug)" stroke="#9aa3ab" stroke-width="4"/><path d="M70,-80 Q118,-70 110,-20 Q104,10 64,10" fill="none" stroke="#c8d0d6" stroke-width="16"/><path d="M-60,-60 L58,-60 L52,50 Q0,66 -52,50Z" fill="${K.cream}" opacity=".9"/>`;
    stream = mk('path', { fill: K.cream, opacity: .97 }, zoom);
    ripples = [0, 1, 2].map(() => mk('ellipse', { fill: 'none', stroke: '#fff', 'stroke-width': 4 }, zoom));
    hand = mano(G(zoom), 'mn' + (++uid));
  } else {
    C = gratinado(F.inside, cx, cy, F.RXi, F.RYi, { rows: 6, s: 58 });
    // hueco de la porción que se ha sacado (delante, a la derecha): fondo con nata y la cara del corte con las capas
    const hx = cx + 40, hy = cy - 20, hw = 270, hh = 90;
    cav = G(F.inside);
    mk('path', { d: `M${hx},${hy} L${hx + hw},${hy} L${hx + hw + 40},${cy + F.RYi + 20} L${hx - 50},${cy + F.RYi + 20}Z`, fill: '#D9B46A' }, cav);
    mk('path', { d: `M${hx - 20},${hy + hh + 30} Q${hx + hw / 2},${hy + hh + 60} ${hx + hw + 20},${hy + hh + 30} L${hx + hw + 40},${cy + F.RYi + 20} L${hx - 50},${cy + F.RYi + 20}Z`, fill: '#F2DDA4', opacity: .9 }, cav);
    capasCorte(cav, hx, hy, hw, hh, 6);
    mk('ellipse', { cx: hx + hw * .35, cy: hy + hh + 40, rx: 40, ry: 8, fill: '#fff', opacity: .55 }, cav);
    por = porcion(G(zoom), 250, 110, 70);
    strands = [0, 1, 2, 3].map(() => mk('path', { stroke: K.goldLt, 'stroke-width': 6, 'stroke-linecap': 'round', fill: 'none', opacity: .9 }, zoom));
  }
  const steam = vapor(G(zoom), 3);
  // marco para el primer plano del gancho (entre el título y la píldora; nada pasa por encima del texto)
  let frame = null, cpUrl = null;
  if (hook) {
    cpUrl = clip(svg, c => mk('rect', { x: 60, y: 600, width: 960, height: 900, rx: 48 }, c));
    frame = mk('rect', { x: 60, y: 600, width: 960, height: 900, rx: 48, fill: 'none', stroke: 'rgba(255,247,232,.85)', 'stroke-width': 6 }, svg);
  }
  return (lt, D, t) => {
    if (hook) {
      const close = lt >= 1.6;
      vis(frame, close ? 1 : 0);
      if (close) { root.setAttribute('clip-path', cpUrl); const zs = lerp(1.5, 1.62, p(lt, 1.6, 2.1)); zoom.setAttribute('transform', `translate(560,1110) scale(${f1(zs * 100) / 100}) translate(${f1(-held[1].x - 10)},${f1(-held[1].y + 40)})`); }
      else { root.removeAttribute('clip-path'); zoomT(zoom, cx, cy - 120, lerp(.95, 1.0, eOut(p(lt, 0, 1.6)))); }
      C.glint(t);
      // mano: baja la lámina a su sitio (0 → 0,85 s), la suelta y sube; tras el corte pone la siguiente (1,6 → 2,5 s)
      const q = close ? held[1] : held[0], a0 = close ? 1.6 : 0, k = clamp((lt - a0) / .85), up = clamp((lt - a0 - .85) / .7);
      const down = eInOut(k), rise = eOut(up);
      const hx = q.x + 18 + rise * 20, hy = q.y - 14 - (1 - down) * 120 - rise * 90;
      tr(hand.g, hx, hy, lerp(-12, 0, down) + rise * 8, 1.4);
      vis(hand.slice, k < 1 ? 1 : 0); vis(q.g, k >= 1 ? 1 : 0);
      if (close) vis(held[0].g, 1);
      // nata: la jarra vierte en el primer plano
      const jx = held[1].x - 250, jy = held[1].y - 150; tr(jug, jx, jy, -38, .8); vis(jug, close ? 1 : 0);
      if (close) {
        const ex = held[1].x - 150, ey = held[1].y + 10, w = 10 + Math.sin(t * 9) * 2;
        stream.setAttribute('d', `M${jx + 62},${jy - 30} C${jx + 96},${jy + 10} ${ex - 10},${ey - 80} ${ex - w / 2},${ey} L${ex + w / 2},${ey} C${ex + 6},${ey - 80} ${jx + 100},${jy - 4} ${jx + 74},${jy - 42}Z`); vis(stream, 1);
        ripples.forEach((r, i) => { const kk = (t * 1.4 + i / 3) % 1; r.setAttribute('cx', ex); r.setAttribute('cy', ey + 4); r.setAttribute('rx', f1(10 + kk * 60)); r.setAttribute('ry', f1(4 + kk * 18)); r.setAttribute('opacity', f1(1 - kk)); });
      } else { vis(stream, 0); ripples.forEach(r => vis(r, 0)); }
      steam.forEach(e => vis(e, 0));
    } else {
      if (mode === 'done') { appear(root, lt); zoomT(zoom, cx, cy - 60, lerp(1, 1.05, p(lt, 0, D))); }
      else { appear(root, lt); zoomT(zoom, cx, cy - 60, lerp(1.02, 1.06, p(lt, 0, D))); }
      C.live(t);
      // la pala levanta la porción con hilos de queso
      const k = mode === 'done' ? eInOut(p(lt, .4, 2.2)) : .85 + Math.sin(t * 1.2) * .02;
      const px = lerp(cx + 175, cx + 190, k), py = lerp(cy + 10, cy - 250, k);
      tr(por, px - 130, py - 40, lerp(0, -4, k), 1);
      strands.forEach((e, i) => { const x0 = cx + 90 + i * 55, y0 = cy - 6, x1 = px - 80 + i * 50, y1 = py + 46, sag = 30 + i * 6; e.setAttribute('d', `M${f1(x0)},${f1(y0)} Q${f1((x0 + x1) / 2)},${f1((y0 + y1) / 2 + sag)} ${f1(x1)},${f1(y1)}`); vis(e, clamp(1.15 - k) * (mode === 'done' ? 1 : 0)); });
      moverVapor(steam, [cx - 200, cx - 40, px - 10], cy - 60, t, 260);
    }
  };
};

// PASO 1: patata pelada en la tabla; el cuchillo saca láminas finas que caen en abanico; medida «2–3 mm» y «sin lavar»
ILL.corte = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  // tabla
  mk('path', { d: 'M110,1060 L970,1060 L1000,1250 L80,1250Z', fill: 'url(#gWood)' }, root);
  mk('path', { d: 'M80,1250 L1000,1250 L1000,1282 L80,1282Z', fill: K.woodDk }, root);
  for (let i = 0; i < 5; i++) mk('path', { d: `M${150 + i * 40},${1090 + i * 30} q300,-12 700,6`, stroke: K.woodDk, 'stroke-width': 3, fill: 'none', opacity: .35 }, root);
  mk('ellipse', { cx: 540, cy: 1300, rx: 470, ry: 26, fill: 'rgba(0,0,0,.35)' }, root);
  // patata (se va acortando por la derecha)
  const pcx = 400, pcy = 1100, pr = 180;
  let cr; const cpid = clip(svg, c => { cr = mk('rect', { x: 100, y: 900, width: 500, height: 400 }, c); });
  const pot = G(root, { 'clip-path': cpid });
  mk('ellipse', { cx: pcx, cy: pcy + 14, rx: pr, ry: 104, fill: K.rawEdge }, pot);
  mk('ellipse', { cx: pcx, cy: pcy, rx: pr, ry: 100, fill: 'url(#gSlice)' }, pot);
  mk('ellipse', { cx: pcx - 60, cy: pcy - 46, rx: 70, ry: 18, fill: '#fff', opacity: .5 }, pot);
  [[pcx - 90, pcy + 30], [pcx + 20, pcy - 30], [pcx + 70, pcy + 40]].forEach(([x, y]) => mk('ellipse', { cx: x, cy: y, rx: 7, ry: 4, fill: K.rawEdge }, pot));
  // cara del corte (lámina en pie) que se ve al cortar
  const face = mk('ellipse', { cy: pcy, rx: 22, ry: 96, fill: K.rawLt, stroke: K.rawEdge, 'stroke-width': 4 }, root);
  // láminas que caen y se ordenan en abanico a la derecha
  const N = 8, sl = [...Array(N)].map((_, i) => ({ g: lamina(G(root), 0, 0, 62, 0, 'raw'), i }));
  // cuchillo
  const kn = G(root);
  kn.innerHTML = `<path d="M-14,-170 L14,-170 L20,40 Q0,70 -16,40Z" fill="url(#gSteel)" stroke="#6f767d" stroke-width="3"/><rect x="-20" y="-290" width="40" height="124" rx="16" fill="#2b2b2b"/><circle cx="0" cy="-260" r="5" fill="#aaa"/><circle cx="0" cy="-200" r="5" fill="#aaa"/>`;
  // medida
  const ms = G(root); mk('path', { d: 'M760,850 L760,900 M800,850 L800,900 M760,875 L800,875', stroke: K.ink, 'stroke-width': 5, 'stroke-linecap': 'round' }, ms);
  svgText(ms, 780, 830, '2–3 mm', 54);
  // sin lavar: gota tachada
  const nw = G(root); nw.innerHTML = `<path d="M0,-46 C20,-14 34,6 34,24 C34,44 18,58 0,58 C-18,58 -34,44 -34,24 C-34,6 -20,-14 0,-46Z" fill="#7FC4F0" stroke="#fff" stroke-width="5"/><circle r="64" cy="8" fill="none" stroke="#D8352A" stroke-width="10"/><path d="M-44,52 L44,-36" stroke="#D8352A" stroke-width="10" stroke-linecap="round"/>`;
  return (lt, D, t) => {
    appear(root, lt);
    // 8 cortes entre 0,15·D y 0,75·D
    const tk = p(lt, D * .15, D * .6) * N, n = Math.floor(tk), ph = tk - n;
    const edge = pcx + pr - Math.min(N, tk) * 16;
    cr.setAttribute('width', f1(edge - 100));
    face.setAttribute('cx', f1(edge)); face.setAttribute('rx', f1(18)); face.setAttribute('ry', f1(96 * Math.sqrt(Math.max(.2, 1 - Math.pow((edge - pcx) / pr, 2)))));
    vis(face, tk > .05 ? 1 : 0);
    const ky = n < N ? (ph < .5 ? eInOut(ph * 2) : 1 - eInOut((ph - .5) * 2)) : 0;
    tr(kn, edge + 6, lerp(1000, 1150, ky), 0, 1);
    sl.forEach((s, i) => {
      const k = clamp(tk - i - .45), x0 = edge + 20, x1 = 650 + i * 40, y1 = 1150 + (i % 2) * 6;
      tr(s.g, lerp(x0, x1, eOut(k)), lerp(pcy, y1, eOut(k)) - Math.sin(k * Math.PI) * 40, lerp(80, -12, eOut(k)), lerp(.6, 1, k));
      vis(s.g, k > 0 ? 1 : 0);
    });
    vis(ms, p(lt, D * .45, .3)); vis(nw, p(lt, D * .62, .3)); tr(nw, 230, 840, 0, lerp(.6, 1, eBack(p(lt, D * .62, .4))));
  };
};

// EL PORQUÉ: grosor desigual (las finas se queman, la gruesa queda cruda por dentro) frente a grosor igual (todas en su punto)
ILL.grosor = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const panel = (x0, ok) => {
    const g = G(root);
    mk('rect', { x: x0, y: 760, width: 440, height: 560, rx: 36, fill: 'rgba(255,247,232,.07)', stroke: 'rgba(255,247,232,.35)', 'stroke-width': 3 }, g);
    const hs = ok ? [34, 34, 34, 34] : [14, 60, 22, 96], bars = [];
    let y = 1250;
    hs.forEach((h, i) => {
      y -= h + 14; const b = G(g);
      const top = mk('rect', { x: x0 + 50, y, width: 340, height: h, rx: Math.min(14, h / 2), fill: K.raw, stroke: K.rawEdge, 'stroke-width': 3 }, b);
      const core = mk('rect', { x: x0 + 90, y: y + h * .3, width: 260, height: h * .4, rx: h * .2, fill: '#FFFFFF' }, b);
      bars.push({ top, core, h });
    });
    return { g, bars };
  };
  const L = panel(80, false), R = panel(560, true);
  const lab = svgText(root, 300, 1300, 'cruda', 38, { w: 700, fill: '#FFF7E8', ls: 0 });
  const arrow = mk('path', { d: 'M300,1262 L300,1228', stroke: '#FFF7E8', 'stroke-width': 5, 'stroke-linecap': 'round' }, root);
  const mx = marca(G(root), false), mo = marca(G(root), true);
  const heat = [...Array(6)].map((_, i) => mk('path', { fill: 'none', stroke: 'rgba(255,150,60,.55)', 'stroke-width': 7, 'stroke-linecap': 'round' }, root));
  return (lt, D, t) => {
    appear(root, lt);
    const k = eInOut(p(lt, D * .15, D * .5));
    L.bars.forEach(b => {
      const thin = b.h < 30, mid = b.h < 70;
      b.top.setAttribute('fill', thin ? hexMix(K.raw, '#7A3E12', k) : mid ? hexMix(K.raw, K.gold, k) : hexMix(K.raw, '#F0D58C', k * .5));
      vis(b.core, b.h > 70 ? 1 : 0);
    });
    R.bars.forEach(b => { b.top.setAttribute('fill', hexMix(K.raw, K.gold, k)); vis(b.core, 0); });
    heat.forEach((e, i) => { const x = 160 + (i % 3) * 120 + (i > 2 ? 480 : 0); e.setAttribute('d', `M${x},1300 q14,-18 0,-36 q-14,-18 0,-36`); e.setAttribute('transform', `translate(0,${f1(-((t * 40 + i * 20) % 40))})`); vis(e, .7 * (1 - p(lt, D * .7, .3)) * p(lt, D * .1, .2)); });
    vis(lab, p(lt, D * .55, .25)); vis(arrow, p(lt, D * .55, .25));
    showMarca(mx, 300, 760, lt, D * .62); showMarca(mo, 780, 760, lt, D * .7);
  };
};

// PASO 2: medio ajo frota la fuente vacía; caen las capas de láminas; nuez moscada rallada, sal y pimienta
ILL.capas = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const cx = 540, cy = 1120, RX = 400, RY = 195;
  const F = fuenteG(svg, root, cx, cy, RX, RY, 92);
  const trail = mk('ellipse', { cx, cy: cy + 4, rx: F.RXi * .8, ry: F.RYi * .72, fill: 'none', stroke: '#fff', 'stroke-width': 18, opacity: .45, 'stroke-linecap': 'round' }, F.inside);
  const len = 2 * Math.PI * Math.sqrt(((F.RXi * .8) ** 2 + (F.RYi * .72) ** 2) / 2);
  trail.setAttribute('stroke-dasharray', `${f1(len)} ${f1(len)}`);
  const rows = G(F.inside);
  const L = abanico(rows, cx, cy - 4, F.RXi, F.RYi, 'raw', { rows: 6, s: 56 });
  const specks = G(F.inside);
  for (let i = 0; i < 90; i++) { const a = rnd() * 6.283, r = Math.sqrt(rnd()) * .9; mk('circle', { cx: f1(cx + Math.cos(a) * r * F.RXi), cy: f1(cy + Math.sin(a) * r * F.RYi), r: f1(1.8 + rnd() * 2.4), fill: rnd() < .45 ? K.nut : rnd() < .6 ? '#2a1f18' : '#fff', opacity: .85 }, specks); }
  // ajo: medio diente con su cara cortada
  const ajo = G(root); ajo.innerHTML = `<path d="M-40,10 C-40,-40 -10,-70 0,-80 C10,-70 40,-40 40,10 Q0,30 -40,10Z" fill="#F4EBDD" stroke="#CBB89A" stroke-width="4"/><ellipse cx="0" cy="10" rx="40" ry="14" fill="#FFF8E6" stroke="#E2D2A8" stroke-width="3"/><path d="M-10,-60 C-20,-30 -22,-10 -18,6" stroke="#E2D2A8" stroke-width="3" fill="none"/>`;
  // nuez moscada y rallador
  const ral = G(root); ral.innerHTML = `<rect x="-36" y="-150" width="72" height="230" rx="14" fill="url(#gSteel)" stroke="#6f767d" stroke-width="3"/>${[...Array(18)].map((_, i) => `<circle cx="${-18 + (i % 3) * 18}" cy="${-130 + Math.floor(i / 3) * 34}" r="4" fill="#5a6168"/>`).join('')}<rect x="-14" y="-200" width="28" height="56" rx="10" fill="#2b2b2b"/>`;
  const nuez = G(root); nuez.innerHTML = `<ellipse rx="32" ry="26" fill="${K.nut}"/><path d="M-20,-8 Q0,-18 20,-6 M-22,6 Q0,-2 22,8" stroke="#5B3414" stroke-width="3" fill="none"/>`;
  const fall = [...Array(14)].map(() => ({ e: mk('circle', { r: 3 + rnd() * 2, fill: rnd() < .6 ? K.nut : '#fff' }, root), x: 830 + rnd() * 60 - 30, ph: rnd() }));
  return (lt, D, t) => {
    appear(root, lt);
    // 1) el ajo da la vuelta a la fuente (0,05 → 0,4·D)
    const ka = p(lt, D * .05, D * .35), ang = -Math.PI / 2 + ka * 2 * Math.PI;
    tr(ajo, cx + Math.cos(ang) * F.RXi * .8, cy + 4 + Math.sin(ang) * F.RYi * .72 - 30, Math.sin(ang * 2) * 12, 1);
    vis(ajo, ka > 0 && lt < D * .45 ? 1 : 0);
    trail.setAttribute('stroke-dashoffset', f1(len * (1 - ka)));
    vis(trail, .45 * (1 - p(lt, D * .4, .3)));
    // 2) las filas de láminas van cayendo (0,38 → 0,72·D)
    const RG = [...new Set(L.map(q => q.rg))];
    RG.forEach((rg, j) => { const k = p(lt, D * (.38 + j * .055), .3); vis(rg, k); rg.setAttribute('transform', `translate(0,${f1((1 - eOut(k)) * -60)})`); });
    // 3) nuez moscada rallada, sal y pimienta (0,7 → 1·D)
    const kn = p(lt, D * .68, .3);
    vis(ral, kn); vis(nuez, kn); tr(ral, 860, 900, 18, 1);
    tr(nuez, 850 + Math.sin(t * 9) * 10, 820 + Math.sin(t * 9) * 30, 0, 1);
    fall.forEach(f => { const k = (t * 1.3 + f.ph) % 1; f.e.setAttribute('cx', f1(f.x - k * 40)); f.e.setAttribute('cy', f1(980 + k * 130)); vis(f.e, kn * (1 - k)); });
    vis(specks, p(lt, D * .72, D * .25));
  };
};

// PASO 3: dos jarras (nata y leche, 250 ml cada una) vierten sobre las láminas y la nata sube
ILL.nata = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const cx = 540, cy = 1170, RX = 400, RY = 190;
  const F = fuenteG(svg, root, cx, cy, RX, RY, 92);
  const C = crudo(F.inside, cx, cy, F.RXi, F.RYi, { rows: 6, s: 54 });
  const level = mk('ellipse', { cx, cy: cy + 6, rx: F.RXi, ry: F.RYi, fill: K.cream }, F.inside);
  const levelGl = mk('ellipse', { cx: cx - 120, cy: cy - 40, rx: 120, ry: 22, fill: '#fff' }, F.inside);
  const jar = (label, fill) => {
    const g = G(root);
    g.innerHTML = `<path d="M-80,-140 L80,-140 L70,80 Q0,100 -70,80Z" fill="url(#gJug)" stroke="#9aa3ab" stroke-width="4"/><path d="M-80,-140 Q-112,-150 -108,-118 L-80,-112" fill="url(#gJug)" stroke="#9aa3ab" stroke-width="4"/><path d="M80,-100 Q132,-90 124,-30 Q118,6 74,6" fill="none" stroke="#c8d0d6" stroke-width="18"/><path d="M-70,-90 L68,-90 L62,70 Q0,86 -62,70Z" fill="${fill}"/>`;
    svgText(g, 0, -10, label, 34, { w: 800, fill: '#5b4a2a', ls: 0 });
    svgText(g, 0, 40, '250 ml', 40, { fill: '#2b2418' });
    return g;
  };
  const J1 = jar('nata', K.cream), J2 = jar('leche', '#FFFFFF');
  const st = [0, 1].map(() => mk('path', { fill: K.cream, opacity: .97 }, root));
  return (lt, D, t) => {
    appear(root, lt); C.glint(t);
    const k1 = p(lt, D * .1, D * .38), k2 = p(lt, D * .52, D * .38);
    const pour = (J, k, x, y, side, s) => {
      const tilt = Math.sin(Math.min(1, k * 1.3) * Math.PI) ; const a = side * lerp(0, 52, clamp(k * 4) * (k < .85 ? 1 : (1 - k) / .15));
      tr(J, x, y, a, 1);
      return Math.abs(a) > 40;
    };
    const on1 = pour(J1, k1, 270, 860, 1), on2 = pour(J2, k2, 810, 860, -1);
    vis(J1, 1 - p(lt, D * .5, .2) * .55); vis(J2, .45 + p(lt, D * .42, .2) * .55);
    [[on1, 370, 820, 430], [on2, 710, 820, 650]].forEach(([on, sx, sy, ex], i) => {
      const w = 12 + Math.sin(t * 9 + i) * 2, ey = cy - 20;
      st[i].setAttribute('d', `M${sx - 8},${sy} C${sx},${sy + 120} ${ex - w},${ey - 120} ${ex - w},${ey} L${ex + w},${ey} C${ex + w},${ey - 120} ${sx + 18},${sy + 120} ${sx + 10},${sy}Z`);
      vis(st[i], on ? 1 : 0); st[i].setAttribute('fill', i ? '#FFFFFF' : K.cream);
    });
    const lv = clamp(k1 * .5 + k2 * .5);
    vis(level, lv * .55); vis(levelGl, lv * (.4 + .3 * Math.sin(t * 2.5)));
  };
};

// PASO 4: horno a 180 °C con la fuente tapada con aluminio; después, primer plano: el cuchillo entra sin esfuerzo
ILL.horno = (box, o) => {
  const svg = page(box, DEFS), root = G(svg), ov = G(root), cl = G(root);
  // horno
  mk('rect', { x: 140, y: 720, width: 800, height: 640, rx: 40, fill: 'url(#gOven)', stroke: '#5c6873', 'stroke-width': 4 }, ov);
  mk('rect', { x: 170, y: 745, width: 740, height: 92, rx: 20, fill: '#151b21' }, ov);
  const dial = G(ov, { transform: 'translate(250,791)' }); mk('circle', { r: 34, fill: 'url(#gSteel)' }, dial); const needle = mk('path', { d: 'M0,0 L0,-28', stroke: '#1b1b1b', 'stroke-width': 7, 'stroke-linecap': 'round' }, dial);
  const disp = mk('rect', { x: 600, y: 760, width: 280, height: 62, rx: 12, fill: '#0b0f12', stroke: '#33414c', 'stroke-width': 3 }, ov);
  const num = svgText(ov, 740, 808, '0 °C', 48, { fill: '#FFB04A' });
  mk('rect', { x: 200, y: 870, width: 680, height: 430, rx: 28, fill: '#11161b', stroke: '#8a96a0', 'stroke-width': 6 }, ov);
  const glow = mk('rect', { x: 214, y: 884, width: 652, height: 402, rx: 20, fill: 'url(#gGlow)' }, ov);
  mk('rect', { x: 230, y: 1210, width: 620, height: 10, rx: 5, fill: '#5c6873' }, ov);
  // dentro: fuente tapada con papel de aluminio (abombado y arrugado)
  const inner = G(ov); const F = fuenteG(svg, inner, 540, 1150, 250, 100, 46);
  mk('path', { d: 'M282,1150 C290,1060 400,1030 540,1028 C680,1030 790,1060 798,1150 C760,1186 320,1186 282,1150Z', fill: 'url(#gFoil)', stroke: '#8f99a2', 'stroke-width': 3 }, inner);
  for (let i = 0; i < 7; i++) mk('path', { d: `M${330 + i * 66},${1060 + (i % 2) * 14} l${20 + rnd() * 20},${40 + rnd() * 30} l${-10},${30}`, stroke: '#fff', 'stroke-width': 4, fill: 'none', opacity: .6 }, inner);
  mk('rect', { x: 214, y: 884, width: 652, height: 402, rx: 20, fill: 'url(#gGloss)', opacity: .12 }, ov);
  const heat = [...Array(5)].map(() => mk('path', { fill: 'none', stroke: 'rgba(255,190,110,.5)', 'stroke-width': 6, 'stroke-linecap': 'round' }, ov));
  // primer plano: el aluminio doblado en una esquina, y el cuchillo que entra solo
  const CX = 540, CY = 1130; const F2 = fuenteG(svg, cl, CX, CY, 410, 200, 96);
  const C2 = crudo(F2.inside, CX, CY, F2.RXi, F2.RYi, { rows: 6, s: 58 });
  mk('ellipse', { cx: CX, cy: CY, rx: F2.RXi, ry: F2.RYi, fill: '#F6E4AE', opacity: .45 }, F2.inside);
  mk('path', { d: `M${CX - 410},${CY} C${CX - 400},${CY - 120} ${CX - 200},${CY - 205} ${CX + 60},${CY - 208} L${CX - 120},${CY + 40} Z`, fill: 'url(#gFoil)', stroke: '#8f99a2', 'stroke-width': 3, opacity: .95 }, cl);
  const knW = G(cl), kn = G(knW); kn.innerHTML = `<path d="M-12,-260 L12,-260 L16,30 Q0,60 -14,30Z" fill="url(#gSteel)" stroke="#6f767d" stroke-width="3"/><rect x="-18" y="-400" width="36" height="150" rx="14" fill="#2b2b2b"/>`;
  const knClip = clip(svg, c => mk('rect', { x: 0, y: 0, width: 1080, height: CY + 10 }, c));
  knW.setAttribute('clip-path', knClip);
  const ok = marca(G(cl), true);
  return (lt, D, t) => {
    appear(root, lt);
    const sw = p(lt, D * .52, .35);
    vis(ov, 1 - sw); vis(cl, sw);
    const kt = p(lt, D * .08, D * .35), T = Math.round(eOut(kt) * 180);
    num.textContent = `${T} °C`;
    needle.setAttribute('transform', `rotate(${f1(-120 + eOut(kt) * 200)})`);
    glow.setAttribute('opacity', f1(.35 + .65 * eOut(kt) + Math.sin(t * 3) * .04));
    heat.forEach((e, i) => { const x = 300 + i * 120; e.setAttribute('d', `M${x},1030 q14,-18 0,-36 q-14,-18 0,-36`); e.setAttribute('transform', `translate(0,${f1(-((t * 36 + i * 17) % 40))})`); vis(e, .6 * eOut(kt)); });
    C2.glint(t);
    const kk = eInOut(p(lt, D * .6, D * .22));
    tr(kn, CX + 90, lerp(CY - 230, CY + 30, kk), 4, 1);
    vis(kn, sw);
    showMarca(ok, 860, 860, lt, D * .82);
  };
};

// PASO 5: fuera el aluminio; cae el queso rallado y gratina hasta dorarse (de crema a dorado, con burbujas y vapor)
ILL.queso = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const cx = 540, cy = 1160, RX = 400, RY = 195;
  const F = fuenteG(svg, root, cx, cy, RX, RY, 96);
  const C0 = crudo(F.inside, cx, cy, F.RXi, F.RYi, { rows: 6, s: 58 });
  mk('ellipse', { cx, cy, rx: F.RXi, ry: F.RYi, fill: '#F2D891', opacity: .45 }, F.inside);
  const shreds = G(F.inside), sh = [];
  for (let i = 0; i < 120; i++) { const a = rnd() * 6.283, r = Math.sqrt(rnd()) * .92, x = cx + Math.cos(a) * r * F.RXi, y = cy + Math.sin(a) * r * F.RYi; sh.push({ e: mk('rect', { x: f1(x), y: f1(y), width: f1(18 + rnd() * 16), height: 6, rx: 3, fill: rnd() < .5 ? '#FFF2B0' : '#F7DE86', transform: `rotate(${f1(rnd() * 180)} ${f1(x)} ${f1(y)})` }, shreds), k: rnd() }); }
  const Gd = G(F.inside); const C1 = gratinado(Gd, cx, cy, F.RXi, F.RYi, { rows: 6, s: 58 });
  const fall = [...Array(26)].map(() => ({ e: mk('rect', { width: 22, height: 7, rx: 3, fill: '#FFF2B0' }, root), x: 300 + rnd() * 480, ph: rnd(), r: rnd() * 180 }));
  const steam = vapor(G(root), 3);
  return (lt, D, t) => {
    appear(root, lt); C0.glint(t); C1.live(t);
    const kc = p(lt, D * .05, D * .4);
    sh.forEach(s => vis(s.e, kc > s.k ? 1 : 0));
    fall.forEach(f => { const k = (t * 1.1 + f.ph) % 1; f.e.setAttribute('x', f1(f.x)); f.e.setAttribute('y', f1(lerp(760, 1080, k))); f.e.setAttribute('transform', `rotate(${f1(f.r + k * 200)} ${f1(f.x + 11)} ${f1(lerp(760, 1080, k) + 3)})`); vis(f.e, (1 - p(lt, D * .45, .2)) * p(lt, .1, .2) * (1 - k * .3)); });
    const kg = eInOut(p(lt, D * .48, D * .4));
    vis(Gd, kg); vis(shreds, 1 - kg * .9);
    moverVapor(steam, [cx - 220, cx, cx + 200], cy - 80, t, 240); steam.forEach(e => e.setAttribute('opacity', f1(kg * (.5 + .3 * Math.sin(t + 1)))));
  };
};
