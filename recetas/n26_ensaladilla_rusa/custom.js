// Ensaladilla rusa (n26, variación «3 errores») — ilustraciones, escenas y fondo propios.
// Se ejecuta dentro de engine.html (helpers: mk, div, p, lerp, eBack, eOut, eInOut, clamp, rnd, hexMix, md, chipHTML, ILL, SCENES…).
// Todo se dibuja en coordenadas de página (1080×1920). En los pasos, las ilustraciones quedan entre y≈700
// (debajo de títulos y chips) e y≈1400 (encima de los subtítulos). Nada animado cruza un texto, y lo que no se
// usa se oculta con opacidad 0 dentro del cuadro: nunca se aparca nada fuera de él.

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

// ---- colores ----
const K = {
  mayo: '#F7E6A8', mayoLt: '#FFF6D2', mayoDk: '#DDBE6E', pot: '#F2DC8C', potLt: '#FFF0B8', potDk: '#CDAE5C',
  carrot: '#F58A23', carrotDk: '#C25E10', pea: '#69B536', peaDk: '#3E7E1C', olive: '#7C9A2C', oliveDk: '#56701A', pim: '#D8322A',
  tuna: '#D7A88A', tunaDk: '#A9765A', egg: '#FFFDF6', yolk: '#FFC531', skin: '#B8834E', skinDk: '#8A5A2E', skinLt: '#D6A56C',
  plate: '#FFFFFF', rim: '#2F6B3E', water: '#8EC5E8', cream: '#FFF6E6', parsley: '#3F8F2B'
};
const DEFS = `
<radialGradient id="gGloss" cx=".35" cy=".3" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<radialGradient id="gDome" cx=".42" cy=".28" r=".8"><stop offset="0" stop-color="#FFF2BE"/><stop offset=".45" stop-color="#F2D487"/><stop offset=".85" stop-color="#D6AE58"/><stop offset="1" stop-color="#B38A3E"/></radialGradient>
<radialGradient id="gCave" cx=".5" cy=".35" r=".7"><stop offset="0" stop-color="#C9A452"/><stop offset=".7" stop-color="#E2C677"/><stop offset="1" stop-color="#F6E3A2"/></radialGradient>
<linearGradient id="gPlate" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#B9C0C6"/><stop offset=".3" stop-color="#FFFFFF"/><stop offset=".6" stop-color="#F3F5F7"/><stop offset="1" stop-color="#A9B1B9"/></linearGradient>
<linearGradient id="gSteel" x1="0" x2="1"><stop offset="0" stop-color="#6f767d"/><stop offset=".3" stop-color="#c9cfd5"/><stop offset=".55" stop-color="#f2f4f6"/><stop offset="1" stop-color="#7d848b"/></linearGradient>
<radialGradient id="gSpoon" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#cfd5db"/><stop offset="1" stop-color="#7d848b"/></radialGradient>
<linearGradient id="gPot" x1="0" x2="1"><stop offset="0" stop-color="#5a6168"/><stop offset=".3" stop-color="#b9c0c7"/><stop offset=".55" stop-color="#e6eaee"/><stop offset="1" stop-color="#666d74"/></linearGradient>
<linearGradient id="gWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFE2F6" stop-opacity=".95"/><stop offset="1" stop-color="#6FA9CF" stop-opacity=".9"/></linearGradient>
<linearGradient id="gJar" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".25" stop-color="#fff" stop-opacity=".08"/><stop offset=".8" stop-color="#fff" stop-opacity=".05"/><stop offset="1" stop-color="#fff" stop-opacity=".3"/></linearGradient>
<linearGradient id="gBowl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#B98A5A"/><stop offset=".35" stop-color="#E3B27A"/><stop offset=".6" stop-color="#D49F66"/><stop offset="1" stop-color="#9C6B3E"/></linearGradient>
<linearGradient id="gWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D9A56B"/><stop offset="1" stop-color="#A9743F"/></linearGradient>
<linearGradient id="gCan" x1="0" x2="1"><stop offset="0" stop-color="#8a9198"/><stop offset=".35" stop-color="#e9edf0"/><stop offset="1" stop-color="#7a8188"/></linearGradient>`;

// ---- fondo: motas cálidas muy tenues que flotan, siempre dentro del cuadro y detrás de todo ----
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
  add(md(s.title), 'c title hk', 'top:292px;padding:0 30px', { instant: true });
  add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1560px', { instant: true });
};
SCENES.cierre = ({ s, add, anims }) => {
  add(md(s.title), 'c title', 'top:262px;padding:0 40px;font-size:104px', { at: .05, dy: 60 });
  const cw = add('', 'chips', 'left:50px;right:50px;top:540px', { at: 0, raw: true });
  const ch = div('chip cta', chipHTML(s.chip), null, cw); anims.push([ch, { at: .3, scale: .6, dy: 20 }]);
};

// ================= piezas =================
// DADO de patata con mayonesa (cara, canto y capa brillante), de zanahoria, o el de patata fría (azulado)
function dado(parent, x, y, s, kind = 'p', rot = 0, coat = 1) {
  const c = kind === 'c' ? [K.carrot, K.carrotDk, '#FFC07A'] : kind === 'f' ? ['#DCE3C8', '#A9B49A', '#F3F7EA'] : kind === 'w' ? ['#EFE4B8', '#C9B98A', '#FFF8DA'] : [K.pot, K.potDk, K.potLt];
  const g = G(parent, { transform: `translate(${f1(x)},${f1(y)}) rotate(${f1(rot)})` });
  mk('rect', { x: f1(-s / 2), y: f1(-s / 2 + s * .3), width: f1(s), height: f1(s * .82), rx: f1(s * .2), fill: c[1] }, g);
  mk('rect', { x: f1(-s / 2), y: f1(-s / 2), width: f1(s), height: f1(s * .82), rx: f1(s * .2), fill: c[0] }, g);
  mk('rect', { x: f1(-s * .34), y: f1(-s * .38), width: f1(s * .34), height: f1(s * .14), rx: f1(s * .07), fill: c[2], opacity: .9 }, g);
  if (coat > 0 && kind !== 'f') mk('path', { d: `M${f1(-s * .55)},${f1(-s * .1)} q${f1(s * .3)},${f1(-s * .5)} ${f1(s * .7)},${f1(-s * .42)} q${f1(s * .4)},${f1(s * .1)} ${f1(s * .4)},${f1(s * .4)} q${f1(-s * .5)},${f1(s * .1)} ${f1(-s * 1.1)},${f1(s * .02)}Z`, fill: K.mayoLt, opacity: f1(.75 * coat) }, g);
  return g;
}
const guisante = (parent, x, y, r) => { const g = G(parent); mk('circle', { cx: f1(x), cy: f1(y + r * .15), r: f1(r), fill: K.peaDk }, g); mk('circle', { cx: f1(x), cy: f1(y), r: f1(r * .94), fill: K.pea }, g); mk('circle', { cx: f1(x - r * .35), cy: f1(y - r * .35), r: f1(r * .3), fill: '#fff', opacity: .6 }, g); return g; };
// RODAJA de aceituna rellena de pimiento
const aceituna = (parent, x, y, r, rot = 0) => { const g = G(parent, { transform: `translate(${f1(x)},${f1(y)}) rotate(${f1(rot)})` }); mk('ellipse', { cx: 0, cy: f1(r * .18), rx: f1(r), ry: f1(r * .72), fill: K.oliveDk }, g); mk('ellipse', { cx: 0, cy: 0, rx: f1(r), ry: f1(r * .72), fill: K.olive }, g); mk('ellipse', { cx: 0, cy: 0, rx: f1(r * .42), ry: f1(r * .3), fill: K.pim }, g); mk('ellipse', { cx: f1(-r * .45), cy: f1(-r * .32), rx: f1(r * .3), ry: f1(r * .12), fill: '#fff', opacity: .55 }, g); return g; };
// LASCA de atún
const lasca = (parent, x, y, s, rot = 0) => { const g = G(parent, { transform: `translate(${f1(x)},${f1(y)}) rotate(${f1(rot)}) scale(${f1(s)})` }); mk('path', { d: 'M-30,6 C-26,-14 -6,-18 10,-14 C26,-10 34,0 30,10 C18,18 -18,20 -30,6Z', fill: K.tunaDk }, g); mk('path', { d: 'M-28,2 C-24,-14 -6,-16 10,-12 C24,-8 30,0 26,6 C14,12 -16,14 -28,2Z', fill: K.tuna }, g); for (let i = 0; i < 3; i++) mk('path', { d: `M${-18 + i * 14},-10 q4,8 0,16`, stroke: K.tunaDk, 'stroke-width': 2, fill: 'none', opacity: .6 }, g); return g; };
// RODAJA de huevo cocido (clara y yema)
const huevo = (parent, x, y, r, rot = 0) => { const g = G(parent, { transform: `translate(${f1(x)},${f1(y)}) rotate(${f1(rot)})` }); mk('ellipse', { cx: 0, cy: f1(r * .12), rx: f1(r), ry: f1(r * .66), fill: '#E6E0CC' }, g); mk('ellipse', { cx: 0, cy: 0, rx: f1(r), ry: f1(r * .66), fill: K.egg }, g); mk('ellipse', { cx: f1(r * .05), cy: f1(r * .02), rx: f1(r * .5), ry: f1(r * .36), fill: K.yolk }, g); mk('ellipse', { cx: f1(-r * .1), cy: f1(-r * .08), rx: f1(r * .2), ry: f1(r * .1), fill: '#FFE58A' }, g); return g; };
const hoja = (parent, x, y, s) => mk('path', { d: `M${f1(x)},${f1(y)} q${f1(s * .5)},${f1(-s * .6)} ${f1(s)},0 q${f1(-s * .5)},${f1(s * .6)} ${f1(-s)},0Z`, fill: K.parsley, transform: `rotate(${f1(rnd() * 180)} ${f1(x)} ${f1(y)})` }, parent);
const estrella = 'M0,-22 L5,-5 L22,0 L5,5 L0,22 L-5,5 L-22,0 L-5,-5Z';

// MEZCLA: piezas de ensaladilla en un óvalo (cx, cy, RX, RY) con altura M (cúpula); devuelve los brillos
function mezcla(parent, cx, cy, RX, RY, M, sc = 1, n = 1, o = {}) {
  const items = [];
  const add = (kind, k) => { for (let i = 0; i < Math.round(k * n); i++) { const a = rnd() * 6.283, rr = Math.sqrt(rnd()) * .94; const dx = Math.cos(a) * rr, dy = Math.sin(a) * rr; items.push({ kind, x: cx + dx * RX, y: cy + dy * RY - M * (1 - rr * rr) * (o.flat ? 0 : 1), rot: rnd() * 40 - 20 }); } };
  add(o.cold ? 'f' : 'p', 60); add('c', 26); if (!o.noPeas) add('g', 22);
  items.sort((a, b) => a.y - b.y);
  const g = G(parent);
  items.forEach(it => {
    if (it.kind === 'g') guisante(g, it.x, it.y, 11 * sc);
    else dado(g, it.x, it.y, (it.kind === 'c' ? 24 : 34 + rnd() * 8) * sc, it.kind, it.rot, o.dry ? 0 : 1);
  });
  // capa de mayonesa entre piezas: manchas cremosas semitransparentes
  if (!o.dry) for (let i = 0; i < 26 * n; i++) { const a = rnd() * 6.283, rr = Math.sqrt(rnd()) * .85; mk('ellipse', { cx: f1(cx + Math.cos(a) * rr * RX), cy: f1(cy + Math.sin(a) * rr * RY - M * (1 - rr * rr) * (o.flat ? 0 : 1)), rx: f1((18 + rnd() * 16) * sc), ry: f1((9 + rnd() * 7) * sc), fill: K.mayoLt, opacity: .55 }, g); }
  const gl = G(parent); const glints = [...Array(o.dry ? 0 : 12)].map(() => { const a = rnd() * 6.283, rr = Math.sqrt(rnd()) * .8; return { e: mk('ellipse', { cx: f1(cx + Math.cos(a) * rr * RX), cy: f1(cy + Math.sin(a) * rr * RY - M * (1 - rr * rr) * (o.flat ? 0 : 1) - 8), rx: f1(9 * sc), ry: f1(5 * sc), fill: '#fff' }, gl), ph: rnd() * 6 }; });
  return { g, glint: t => glints.forEach(q => q.e.setAttribute('opacity', f1(clamp(.2 + .75 * Math.sin(t * 2.2 + q.ph))))) };
}

// FUENTE blanca ovalada con filete verde, en tres cuartos
function fuente(parent, cx, cy, RX, RY) {
  const g = G(parent);
  mk('ellipse', { cx, cy: cy + 34, rx: RX * .98, ry: RY * .9, fill: 'rgba(0,0,0,.45)' }, g);
  mk('ellipse', { cx, cy: cy + 16, rx: RX, ry: RY, fill: '#AEB6BE' }, g);
  mk('ellipse', { cx, cy, rx: RX, ry: RY, fill: 'url(#gPlate)' }, g);
  mk('ellipse', { cx, cy, rx: RX - 26, ry: RY - 12, fill: 'none', stroke: K.rim, 'stroke-width': 7, opacity: .85 }, g);
  mk('ellipse', { cx, cy: cy + 6, rx: RX - 70, ry: RY - 34, fill: '#F1F3F5' }, g);
  mk('path', { d: `M${cx - RX * .82},${cy - RY * .35} C${cx - RX * .55},${cy - RY * .8} ${cx - RX * .2},${cy - RY * .9} ${cx + RX * .05},${cy - RY * .92}`, stroke: '#fff', 'stroke-width': 10, 'stroke-linecap': 'round', fill: 'none', opacity: .9 }, g);
  return g;
}
// CÚPULA de ensaladilla sobre la fuente, con el hueco de la cucharada (el interior a la vista) y la guarnición
function cupula(parent, cx, cy, RX, RY, H, o = {}) {
  const g = G(parent);
  // cuerpo con volumen
  mk('path', { d: `M${cx - RX},${cy} C${cx - RX},${cy - H * .9} ${cx - RX * .45},${cy - H * 1.05} ${cx},${cy - H} C${cx + RX * .45},${cy - H * 1.05} ${cx + RX},${cy - H * .9} ${cx + RX},${cy} A${RX},${RY} 0 0 1 ${cx - RX},${cy}Z`, fill: 'url(#gDome)' }, g);
  mk('ellipse', { cx, cy: cy + RY * .1, rx: RX * 1.01, ry: RY * .9, fill: K.mayoDk, opacity: .5 }, g);
  mk('ellipse', { cx: cx - RX * .35, cy: cy - H * .72, rx: RX * .28, ry: H * .12, fill: 'url(#gGloss)', opacity: .7, transform: `rotate(-18 ${f1(cx - RX * .35)} ${f1(cy - H * .72)})` }, g);
  // textura de la cara delantera de la cúpula: dados, zanahoria y guisantes asomando entre la mayonesa, con brillos
  const fr = G(g), fit = [];
  for (let i = 0; i < 150 * (o.n || 1.6) / 1.6; i++) {
    const u = rnd() * 2 - 1, h = Math.pow(rnd(), 1.3) * .8, w = Math.sqrt(1 - h * h);
    fit.push({ x: cx + u * RX * w * .93, y: cy + RY * Math.sqrt(1 - u * u) * .8 * w - H * h * .95 - 6, k: rnd() });
  }
  fit.sort((a, b) => a.y - b.y).forEach(q => {
    const s = (o.sc || 1);
    if (q.k < .18) guisante(fr, q.x, q.y, 10 * s);
    else if (q.k < .38) dado(fr, q.x, q.y, 22 * s, 'c', rnd() * 30 - 15);
    else dado(fr, q.x, q.y, (28 + rnd() * 10) * s, 'p', rnd() * 30 - 15);
  });
  for (let i = 0; i < 40; i++) { const u = rnd() * 2 - 1, h = rnd() * .8, w = Math.sqrt(1 - h * h); mk('ellipse', { cx: f1(cx + u * RX * w * .9), cy: f1(cy + RY * Math.sqrt(1 - u * u) * .8 * w - H * h * .95 - 10), rx: f1(16 + rnd() * 14), ry: f1(7 + rnd() * 5), fill: K.mayoLt, opacity: .6 }, fr); }
  // piezas en la superficie, de atrás adelante (en el óvalo «aplastado» de la cúpula)
  const pieces = mezcla(g, cx, cy - H * .12, RX * .9, RY * .95, H * .78, o.sc || 1, o.n || 1.6);
  // hueco de la cucharada: corte con el interior (dados, zanahoria, guisantes) a la vista
  if (o.cave) {
    const [hx, hy, hr] = o.cave;
    mk('ellipse', { cx: hx, cy: hy, rx: hr, ry: hr * .62, fill: 'url(#gCave)' }, g);
    const inG = G(g); mezcla(inG, hx, hy + hr * .08, hr * .78, hr * .42, 0, (o.sc || 1) * .95, .32, { flat: true });
    mk('path', { d: `M${hx - hr},${hy} A${hr},${hr * .62} 0 0 0 ${hx + hr},${hy}`, fill: 'none', stroke: K.mayoLt, 'stroke-width': 12, 'stroke-linecap': 'round', opacity: .9 }, g);
  }
  // guarnición: aceitunas, lascas de atún, huevo y perejil
  const top = G(g);
  const gar = o.gar || [];
  gar.forEach(([k, x, y, s, r]) => { if (k === 'a') aceituna(top, x, y, s, r); else if (k === 't') lasca(top, x, y, s, r); else if (k === 'h') huevo(top, x, y, s, r); });
  for (let i = 0; i < 18; i++) { const a = rnd() * 6.283, rr = Math.sqrt(rnd()) * .7; hoja(top, cx + Math.cos(a) * rr * RX, cy - H * .15 + Math.sin(a) * rr * RY - H * .75 * (1 - rr * rr), 14); }
  return { g, glint: pieces.glint };
}
// CUCHARA vista de tres cuartos: cazo ovalado y mango hacia arriba a la derecha (corto, para no tocar los bordes)
function cuchara(parent, s = 1) {
  const g = G(parent), hand = G(g), bowl = G(g), load = G(g);
  hand.innerHTML = `<path d="M60,-20 C100,-80 135,-140 160,-195" stroke="#7d848b" stroke-width="${26 * s}" stroke-linecap="round" fill="none"/><path d="M60,-20 C100,-80 135,-140 160,-195" stroke="url(#gSteel)" stroke-width="${18 * s}" stroke-linecap="round" fill="none"/>`;
  mk('ellipse', { cx: 0, cy: 6, rx: 112 * s, ry: 64 * s, fill: '#6f767d' }, bowl);
  mk('ellipse', { cx: 0, cy: 0, rx: 108 * s, ry: 58 * s, fill: 'url(#gSpoon)' }, bowl);
  return { g, load };
}
// cucharada colmada de ensaladilla (montoncito con dados, zanahoria, guisante y aceituna)
const llenar = (load, s) => {
  mk('path', { d: `M${-100 * s},${4 * s} C${-96 * s},${-70 * s} ${-40 * s},${-96 * s} ${0},${-96 * s} C${44 * s},${-96 * s} ${98 * s},${-70 * s} ${100 * s},${4 * s} Q0,${40 * s} ${-100 * s},${4 * s}Z`, fill: 'url(#gDome)' }, load);
  mezcla(load, 0, -30 * s, 82 * s, 30 * s, 52 * s, s * .95, .42);
  aceituna(load, 28 * s, -84 * s, 20 * s, -8); lasca(load, -40 * s, -78 * s, .8 * s, 14);
  mk('ellipse', { cx: -36 * s, cy: -60 * s, rx: 26 * s, ry: 9 * s, fill: '#fff', opacity: .7 }, load);
};
const marca = (parent, x, y, ok) => {
  const g = G(parent, { transform: `translate(${x},${y})` });
  mk('circle', { cx: 0, cy: 0, r: 56, fill: ok ? '#3E9B35' : '#D8352A', stroke: '#FFF6E6', 'stroke-width': 8 }, g);
  mk('path', { d: ok ? 'M-24,2 L-6,20 L26,-16' : 'M-20,-20 L20,20 M20,-20 L-20,20', stroke: '#fff', 'stroke-width': 14, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' }, g);
  return g;
};
const showMarca = (m, x, y, lt, at) => { const k = eBack(p(lt, at, .45)); vis(m, p(lt, at, .15)); m.setAttribute('transform', `translate(${x},${y}) scale(${f1(Math.max(.01, k))})`); };
// CUENCO de barro (para mezclar), en tres cuartos; capas: fondo, comida y labio delantero
function cuenco(parent, cx, cy, RX, RY, Hh) {
  const back = G(parent), food = G(parent), front = G(parent);
  mk('ellipse', { cx, cy: cy + Hh + 16, rx: RX * .8, ry: RY * .45, fill: 'rgba(0,0,0,.45)' }, back);
  mk('path', { d: `M${cx - RX},${cy} C${cx - RX},${cy + Hh * .95} ${cx - RX * .45},${cy + Hh} ${cx},${cy + Hh} C${cx + RX * .45},${cy + Hh} ${cx + RX},${cy + Hh * .95} ${cx + RX},${cy}Z`, fill: 'url(#gBowl)' }, back);
  mk('ellipse', { cx, cy, rx: RX, ry: RY, fill: '#E8BE8A', stroke: '#9C6B3E', 'stroke-width': 4 }, back);
  mk('ellipse', { cx, cy: cy + 8, rx: RX - 22, ry: RY - 16, fill: '#8E5B32' }, back);
  mk('path', { d: `M${cx - RX},${cy} A${RX},${RY} 0 0 0 ${cx + RX},${cy} C${cx + RX},${cy + Hh * .95} ${cx + RX * .45},${cy + Hh} ${cx},${cy + Hh} C${cx - RX * .45},${cy + Hh} ${cx - RX},${cy + Hh * .95} ${cx - RX},${cy}Z`, fill: 'url(#gBowl)' }, front);
  mk('path', { d: `M${cx - RX},${cy} A${RX},${RY} 0 0 0 ${cx + RX},${cy}`, fill: 'none', stroke: '#F2CC98', 'stroke-width': 10 }, front);
  mk('path', { d: `M${cx - RX * .96},${cy + Hh * .3} C${cx - RX * .7},${cy + Hh * .62} ${cx + RX * .7},${cy + Hh * .62} ${cx + RX * .96},${cy + Hh * .3}`, fill: 'none', stroke: '#FFF6E6', 'stroke-width': 8, opacity: .55 }, front);
  return { back, food, front };
}
// OLLA de acero con agua (vista de tres cuartos); capas: fondo, agua+contenido, frente
function olla(parent, cx, cy, RX, RY, Hh) {
  const back = G(parent), water = G(parent), food = G(parent), front = G(parent);
  mk('ellipse', { cx, cy: cy + Hh + 14, rx: RX * .9, ry: RY * .5, fill: 'rgba(0,0,0,.45)' }, back);
  mk('ellipse', { cx, cy, rx: RX, ry: RY, fill: '#4a5056' }, back);
  mk('ellipse', { cx, cy: cy + 30, rx: RX - 16, ry: RY - 10, fill: 'url(#gWater)' }, water);
  mk('path', { d: `M${cx - RX},${cy} A${RX},${RY} 0 0 0 ${cx + RX},${cy} L${cx + RX},${cy + Hh} A${RX},${RY} 0 0 1 ${cx - RX},${cy + Hh}Z`, fill: 'url(#gPot)' }, front);
  mk('path', { d: `M${cx - RX},${cy} A${RX},${RY} 0 0 0 ${cx + RX},${cy}`, fill: 'none', stroke: '#f2f4f6', 'stroke-width': 10 }, front);
  [-1, 1].forEach(sg => mk('path', { d: `M${cx + sg * RX},${cy + 40} q${sg * 60},0 ${sg * 60},34 q0,30 ${-sg * 60},30`, fill: 'none', stroke: '#3c4247', 'stroke-width': 18, 'stroke-linecap': 'round' }, front));
  const bubbles = [...Array(14)].map(() => ({ e: mk('circle', { r: 6 + rnd() * 8, fill: 'none', stroke: '#fff', 'stroke-width': 3 }, food), x: cx + (rnd() * 2 - 1) * (RX - 60), y: cy + 30 + (rnd() * 2 - 1) * (RY - 30), ph: rnd() }));
  return { back, water, food, front, boil: t => bubbles.forEach(b => { const k = (t * 1.3 + b.ph) % 1; b.e.setAttribute('cx', f1(b.x)); b.e.setAttribute('cy', f1(b.y - k * 14)); b.e.setAttribute('opacity', f1(Math.sin(k * Math.PI) * .9)); }) };
}
// PATATA entera con piel (ovalada, con ojos y brillo)
function patata(parent, x, y, s, rot = 0) {
  const g = G(parent, { transform: `translate(${f1(x)},${f1(y)}) rotate(${f1(rot)}) scale(${f1(s)})` });
  mk('ellipse', { cx: 0, cy: 10, rx: 86, ry: 58, fill: K.skinDk }, g);
  mk('ellipse', { cx: 0, cy: 0, rx: 86, ry: 58, fill: K.skin }, g);
  mk('ellipse', { cx: -24, cy: -20, rx: 40, ry: 16, fill: K.skinLt, opacity: .8 }, g);
  [[-40, 8], [20, -18], [44, 18], [-6, 28]].forEach(([a, b]) => mk('ellipse', { cx: a, cy: b, rx: 6, ry: 3.5, fill: K.skinDk }, g));
  mk('ellipse', { cx: -38, cy: -28, rx: 16, ry: 6, fill: '#fff', opacity: .5 }, g);
  return g;
}
function zanahoria(parent, x, y, s, rot = 0) {
  const g = G(parent, { transform: `translate(${f1(x)},${f1(y)}) rotate(${f1(rot)}) scale(${f1(s)})` });
  mk('path', { d: 'M-130,-22 C-60,-30 60,-18 130,0 C60,18 -60,30 -130,22 C-142,10 -142,-10 -130,-22Z', fill: K.carrotDk }, g);
  mk('path', { d: 'M-130,-24 C-60,-30 60,-18 128,-2 C60,10 -60,20 -130,16 C-140,6 -140,-12 -130,-24Z', fill: K.carrot }, g);
  [-80, -30, 20, 70].forEach(a => mk('path', { d: `M${a},-16 q6,10 0,20`, stroke: K.carrotDk, 'stroke-width': 4, fill: 'none' }, g));
  mk('path', { d: 'M-134,-6 l-40,-30 M-134,-2 l-46,0 M-134,2 l-40,26', stroke: '#4E9A2E', 'stroke-width': 10, 'stroke-linecap': 'round' }, g);
  return g;
}
// GOTA de mayonesa (cucharada que cae)
const pegote = (parent, s) => { const g = G(parent); mk('path', { d: `M${-40 * s},0 C${-44 * s},${-34 * s} ${-14 * s},${-50 * s} 0,${-60 * s} C${14 * s},${-50 * s} ${44 * s},${-34 * s} ${40 * s},0 C${30 * s},${22 * s} ${-30 * s},${22 * s} ${-40 * s},0Z`, fill: K.mayoLt, stroke: K.mayoDk, 'stroke-width': 3 }, g); mk('ellipse', { cx: -14 * s, cy: -24 * s, rx: 10 * s, ry: 6 * s, fill: '#fff', opacity: .85 }, g); return g; };

// ================= ILUSTRACIONES =================
// FUENTE DE ENSALADILLA: gancho (la cuchara sale con una cucharada que gotea mayonesa; corte a primer plano a 1,7 s) y cierre
ILL.fuente = (box, o) => {
  const hook = o.mode === 'hook', svg = page(box, DEFS);
  const cx = 540, cy = hook ? 1230 : 1240, RX = hook ? 470 : 450, RY = hook ? 175 : 165;
  const root = G(svg), zoom = G(root);
  const cpid = 'cl' + (++uid), cp = mk('clipPath', { id: cpid }, svg.querySelector('defs'));
  mk('rect', { x: 60, y: 600, width: 960, height: 900, rx: 48 }, cp);
  const frame = mk('rect', { x: 60, y: 600, width: 960, height: 900, rx: 48, fill: 'none', stroke: 'rgba(255,246,230,.85)', 'stroke-width': 6 }, svg);
  fuente(zoom, cx, cy, RX, RY);
  const H = hook ? 330 : 300;
  const gar = [['a', cx - 150, cy - H - 10, 30, -10], ['a', cx + 40, cy - H - 30, 28, 12], ['a', cx - 280, cy - H * .55, 26, 6], ['a', cx + 250, cy - H * .62, 26, -6],
    ['t', cx - 60, cy - H - 20, 1.25, -12], ['t', cx + 150, cy - H * .85, 1.1, 18], ['t', cx - 230, cy - H * .82, 1.05, 8],
    ['h', cx + 330, cy - H * .25, 40, -6], ['h', cx - 360, cy - H * .2, 38, 8], ['h', cx - 10, cy - H * .62, 36, 4]];
  const C = cupula(zoom, cx, cy - 10, RX - 80, RY - 40, H, { cave: [cx + 150, cy - H * .2, 110], gar, n: 1.7, sc: 1.05 });
  // cuchara con su cucharada
  const sp = cuchara(G(zoom), hook ? 1.15 : 1); llenar(sp.load, hook ? 1.15 : 1);
  const drip = mk('path', { fill: K.mayoLt, opacity: .95 }, zoom);
  const drops = [0, 1].map(() => mk('ellipse', { rx: 9, ry: 13, fill: K.mayoLt }, zoom));
  const peaF = guisante(G(zoom), 0, 0, 13);
  const spk = [[150, cy - 520], [930, cy - 470], [960, cy - 60], [120, cy + 40]].map(([x, y]) => ({ g: mk('path', { d: estrella, fill: '#FFF3D9' }, G(root)), x, y }));
  return (lt, D, t) => {
    const close = hook && lt >= 1.7;
    vis(frame, close ? 1 : 0);
    if (close) { root.setAttribute('clip-path', `url(#${cpid})`); const zs = lerp(1.5, 1.64, p(lt, 1.7, 2.8)); zoom.setAttribute('transform', `translate(540,1050) scale(${f1(zs * 100) / 100}) translate(-700,-830)`); }
    else if (hook) { root.removeAttribute('clip-path'); zoomT(zoom, cx, cy - 150, lerp(.9, 1.02, eOut(p(lt, 0, 1.7)))); }
    else { appear(root, lt); zoomT(zoom, cx, cy, lerp(1, 1.03, p(lt, 0, D))); }
    C.glint(t);
    let x, y, s, rot;
    if (hook) { const k = Math.sin(p(lt, 0, 3.4) * Math.PI / 2); x = lerp(700, 730, k); y = lerp(960, 740, k); s = lerp(1, 1.18, k); rot = lerp(6, -6, k); }
    else { x = 800; y = cy - 330 + Math.sin(t * 1.2) * 5; s = .9; rot = -4; }
    sp.g.setAttribute('transform', `translate(${f1(x)},${f1(y)}) rotate(${f1(rot)}) scale(${f1(s * 100) / 100})`);
    // hilo de mayonesa entre la cucharada y el hueco, que se estira y se corta
    const hx = cx + 150, hy = cy - 10 - H * .2;
    const kd = hook ? p(lt, 0, 1.6) : 1;
    if (hook && kd < 1) { const w = 16 * (1 - kd); drip.setAttribute('d', `M${f1(x - 60 - w)},${f1(y + 30)} C${f1(x - 60)},${f1((y + hy) / 2)} ${f1(hx - 20)},${f1(hy - 40)} ${f1(hx - 20 - w)},${f1(hy)} L${f1(hx - 20 + w)},${f1(hy)} C${f1(hx - 10)},${f1(hy - 40)} ${f1(x - 40)},${f1((y + hy) / 2)} ${f1(x - 40 + w)},${f1(y + 30)}Z`); vis(drip, 1 - kd * .3); } else vis(drip, 0);
    drops.forEach((d, i) => { const k = (t * .9 + i / 2) % 1; vis(d, hook && lt > 1 ? (1 - k) : 0); d.setAttribute('cx', f1(x - 40 + i * 50)); d.setAttribute('cy', f1(y + 50 * s + k * 150)); });
    if (hook) { const k = p(lt, .6, 1); peaF.setAttribute('transform', `translate(${f1(x + 60 * s)},${f1(y - 30 + eInOut(k) * 230)})`); vis(peaF, k > 0 && k < 1 ? 1 : 0); } else vis(peaF, 0);
    spk.forEach((q, i) => { const k = (Math.sin(t * 2.4 + i * 1.7) + 1) / 2; q.g.setAttribute('transform', `translate(${q.x},${q.y}) scale(${f1(.5 + k * .8)}) rotate(${f1(t * 40 + i * 30)})`); q.g.setAttribute('opacity', f1(.3 + k * .6)); });
  };
};

// ERROR 1: patata pelada y troceada en el agua hirviendo; chupa agua (gotas que entran), se hincha, palidece y se rompe
ILL.aguada = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const cx = 540, cy = 980, RX = 380, RY = 120, Hh = 300;
  const P = olla(root, cx, cy, RX, RY, Hh);
  const cubes = [...Array(14)].map((_, i) => { const x = cx - 280 + (i % 7) * 92 + (Math.floor(i / 7) ? 40 : 0), y = cy + 6 + Math.floor(i / 7) * 46; return { g: G(P.food), x, y, r: rnd() * 30 - 15, ph: rnd() * 6 }; });
  cubes.forEach(c => { c.inner = dado(c.g, 0, 0, 58, 'p', 0, 0); c.wet = dado(c.g, 0, 0, 58, 'w', 0, 0); });
  const crumbs = [...Array(12)].map(() => ({ e: mk('circle', { r: 5 + rnd() * 5, fill: '#F6EAC0' }, P.food), x: cx + (rnd() * 2 - 1) * 280, y: cy + 20 + rnd() * 60 }));
  const drops = [...Array(10)].map(() => ({ e: mk('ellipse', { rx: 7, ry: 11, fill: '#BFE2F6', stroke: '#fff', 'stroke-width': 2 }, root), c: Math.floor(rnd() * 14), ph: rnd() }));
  const x = marca(G(root), 860, 860, false);
  return (lt, D, t) => {
    appear(root, lt); P.boil(t);
    const k = eInOut(p(lt, D * .2, D * .55));
    cubes.forEach(c => { const s = 1 + .22 * k, wob = Math.sin(t * 5 + c.ph) * 4; c.g.setAttribute('transform', `translate(${f1(c.x)},${f1(c.y + wob)}) rotate(${f1(c.r + wob)}) scale(${f1(s)})`); vis(c.wet, k); vis(c.inner, 1); });
    drops.forEach(d => { const c = cubes[d.c], kk = (t * 1.2 + d.ph) % 1, on = p(lt, D * .15, .3) * (1 - p(lt, D * .8, .2)); d.e.setAttribute('cx', f1(c.x + Math.sin(d.ph * 9) * 30)); d.e.setAttribute('cy', f1(lerp(c.y - 130, c.y - 10, kk))); vis(d.e, on * (1 - kk)); });
    crumbs.forEach((q, i) => { const kk = p(lt, D * (.45 + i * .02), .5); q.e.setAttribute('cx', f1(q.x)); q.e.setAttribute('cy', f1(q.y + kk * 10)); vis(q.e, kk); });
    showMarca(x, 860, 830, lt, D * .72);
  };
};

// ASÍ NO FALLA 1: patatas enteras con piel y zanahorias en la olla; un palillo entra sin esfuerzo y sale la marca verde
ILL.olla = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const cx = 540, cy = 1000, RX = 380, RY = 120, Hh = 300;
  const P = olla(root, cx, cy, RX, RY, Hh);
  const z1 = zanahoria(P.food, cx - 60, cy - 30, .95, -6), z2 = zanahoria(P.food, cx + 80, cy + 10, .95, 8);
  const pats = [[cx - 230, cy + 20, .95, -10], [cx + 10, cy + 40, 1.05, 6], [cx + 240, cy + 16, .95, 14]].map(a => ({ g: patata(G(P.food), ...a), a }));
  const stick = G(root); mk('path', { d: 'M0,0 L0,-200', stroke: '#E8C88E', 'stroke-width': 12, 'stroke-linecap': 'round' }, stick); mk('path', { d: 'M0,0 L0,-200', stroke: '#B98D4E', 'stroke-width': 3, opacity: .6 }, stick);
  const steam = [0, 1, 2].map(i => mk('path', { fill: 'none', stroke: 'rgba(255,255,255,.45)', 'stroke-width': 12, 'stroke-linecap': 'round' }, root));
  const ok = marca(G(root), 870, 840, true);
  return (lt, D, t) => {
    appear(root, lt); P.boil(t);
    pats.forEach((q, i) => q.g.setAttribute('transform', `translate(${f1(q.a[0])},${f1(q.a[1] + Math.sin(t * 3 + i) * 4)}) rotate(${q.a[3]}) scale(${q.a[2]})`));
    const k = eInOut(p(lt, D * .35, D * .25)), on = p(lt, D * .28, .25);
    stick.setAttribute('transform', `translate(${cx + 10},${f1(lerp(cy - 80, cy + 45, k))}) rotate(8)`); vis(stick, on);
    steam.forEach((e, i) => { const kk = (t * .5 + i / 3) % 1, x0 = cx - 160 + i * 160; e.setAttribute('d', `M${x0},${f1(cy - 60 - kk * 120)} q30,-40 0,-80 q-30,-40 0,-80`); vis(e, Math.sin(kk * Math.PI) * .8); });
    showMarca(ok, 870, 840, lt, D * .68);
  };
};

// ERROR 3: el tarro de mayonesa entero cae de golpe; el cuenco se inunda y los dados flotan
ILL.golpe = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const cx = 520, cy = 1110, RX = 380, RY = 130, Hh = 220;
  const B = cuenco(root, cx, cy, RX, RY, Hh);
  mezcla(B.food, cx, cy + 20, RX - 70, RY - 40, 30, 1.05, .8, { dry: true });
  const flood = mk('ellipse', { cx, fill: K.mayoLt, stroke: K.mayoDk, 'stroke-width': 3 }, B.food);
  const floaters = [...Array(7)].map((_, i) => ({ g: dado(G(B.food), 0, 0, 34, i % 3 ? 'p' : 'c', 0, 1), x: cx - 240 + i * 80, ph: rnd() * 6 }));
  const jarG = G(root), jar = G(jarG);
  mk('rect', { x: -95, y: -120, width: 190, height: 230, rx: 34, fill: K.mayoLt }, jar);
  mk('rect', { x: -95, y: -120, width: 190, height: 230, rx: 34, fill: 'url(#gJar)', stroke: 'rgba(255,255,255,.8)', 'stroke-width': 5 }, jar);
  mk('rect', { x: -70, y: -40, width: 140, height: 80, rx: 12, fill: '#2F6B3E' }, jar);
  mk('rect', { x: -84, y: -156, width: 168, height: 40, rx: 10, fill: '#E23B2E' }, jar);
  const pour = mk('path', { fill: K.mayoLt, stroke: K.mayoDk, 'stroke-width': 3 }, root);
  const x = marca(G(root), 200, 840, false);
  return (lt, D, t) => {
    appear(root, lt);
    const ka = eInOut(p(lt, D * .05, D * .18)), ang = lerp(0, 150, ka);
    jar.setAttribute('transform', `translate(780,850) rotate(${f1(ang)}) scale(.8)`);
    const kp = p(lt, D * .2, D * .35), onP = kp > 0 && kp < 1 ? 1 : 0;
    const w = 46 * (1 - Math.abs(kp - .5) * .8);
    pour.setAttribute('d', `M${f1(700 - w)},${f1(900)} C${f1(690 - w)},${f1(980)} ${f1(640 - w)},${f1(cy - 60)} ${f1(630 - w)},${f1(cy - 20)} L${f1(630 + w)},${f1(cy - 20)} C${f1(650 + w)},${f1(cy - 60)} ${f1(700 + w)},${f1(980)} ${f1(700 + w)},${f1(900)}Z`); vis(pour, onP);
    const kf = eInOut(p(lt, D * .22, D * .4));
    flood.setAttribute('cy', f1(cy + 26 - kf * 36)); flood.setAttribute('rx', f1((RX - 30) * lerp(.4, 1, kf))); flood.setAttribute('ry', f1((RY - 22) * lerp(.4, 1, kf))); vis(flood, kf);
    floaters.forEach((q, i) => { q.g.setAttribute('transform', `translate(${f1(q.x)},${f1(cy - 8 + Math.sin(t * 2.4 + q.ph) * 6 + (i % 2) * 24)}) rotate(${f1(Math.sin(t * 2 + q.ph) * 14)})`); vis(q.g, p(lt, D * .45 + i * D * .02, .3)); });
    showMarca(x, 200, 840, lt, D * .72);
  };
};

// ASÍ NO FALLA 3: tres cucharadas, de una en una (contador hasta 150 g) y la lata de atún escurrida con el tenedor
ILL.poco = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const cx = 430, cy = 1120, RX = 320, RY = 110, Hh = 200;
  const B = cuenco(root, cx, cy, RX, RY, Hh);
  const dry = G(B.food), wet = G(B.food);
  mezcla(dry, cx, cy + 16, RX - 60, RY - 34, 40, .95, .7, { dry: true });
  const W = mezcla(wet, cx, cy + 8, RX - 60, RY - 34, 60, .95, .8);
  const sp = cuchara(G(root), .75); const dl = pegote(sp.load, 1.2);
  const fall = G(root); pegote(fall, 1.2);
  const cnt = mk('text', { x: 270, y: 790, 'text-anchor': 'middle', 'font-family': 'Inter', 'font-weight': 800, 'font-size': 120, fill: '#FFD25E' }, root);
  // lata de atún (derecha) con el aceite que gotea al presionar
  const can = G(root);
  mk('ellipse', { cx: 860, cy: 1330, rx: 120, ry: 26, fill: 'rgba(0,0,0,.4)' }, can);
  mk('path', { d: 'M750,1250 L750,1310 A110,32 0 0 0 970,1310 L970,1250Z', fill: 'url(#gCan)' }, can);
  mk('ellipse', { cx: 860, cy: 1250, rx: 110, ry: 32, fill: '#cfd5db', stroke: '#8a9198', 'stroke-width': 4 }, can);
  mk('ellipse', { cx: 860, cy: 1252, rx: 92, ry: 24, fill: K.tuna }, can);
  lasca(can, 840, 1248, .9, 10); lasca(can, 885, 1256, .8, -14);
  const fork = G(root); fork.innerHTML = `<path d="M0,0 L0,-200" stroke="url(#gSteel)" stroke-width="16" stroke-linecap="round"/>${[-18, -6, 6, 18].map(dx => `<path d="M${dx},0 L${dx},40" stroke="#c9cfd5" stroke-width="7" stroke-linecap="round"/>`).join('')}`;
  const oil = [0, 1, 2].map(() => mk('ellipse', { rx: 7, ry: 11, fill: '#E7B93A' }, root));
  const ok = marca(G(root), 860, 950, true);
  return (lt, D, t) => {
    appear(root, lt);
    // tres cucharadas
    const n = Math.min(3, Math.floor(p(lt, D * .1, D * .45) * 3.999));
    const ph = (p(lt, D * .1, D * .45) * 3) % 1, active = lt > D * .1 && lt < D * .55;
    cnt.textContent = `${Math.min(150, 50 * (n + (active && ph > .72 ? 1 : 0)))} g`;
    sp.g.setAttribute('transform', `translate(${f1(cx + 40)},${f1(lerp(860, 950, Math.sin(ph * Math.PI)))}) rotate(-8)`); vis(sp.g, active ? 1 : 0);
    vis(dl, active && ph < .45 ? 1 : 0);
    const kf = clamp((ph - .45) / .3); fall.setAttribute('transform', `translate(${cx},${f1(lerp(960, cy - 20, kf))})`); vis(fall, active && ph > .45 && ph < .78 ? 1 : 0);
    const km = clamp(n / 3 + (active ? ph / 3 : 0)); vis(dry, 1 - km); vis(wet, km); W.glint(t);
    // tenedor que presiona el atún y gotea el aceite
    const kfk = p(lt, D * .55, D * .3), on = p(lt, D * .52, .2);
    fork.setAttribute('transform', `translate(870,${f1(1210 + Math.abs(Math.sin(kfk * Math.PI * 3)) * 26)}) rotate(14)`); vis(fork, on);
    oil.forEach((d, i) => { const kk = (t * 1.3 + i / 3) % 1; d.setAttribute('cx', f1(970 - i * 6)); d.setAttribute('cy', f1(1290 + kk * 70)); vis(d, kfk > 0 && kfk < 1 ? 1 - kk : 0); });
    showMarca(ok, 860, 950, lt, D * .82);
  };
};

// ================= RETOQUE (error 2 nuevo: cocerla de más) =================
// PATATA cocida pelada (entera), con brillo y motas
function pelada(parent, x, y, s) {
  const g = G(parent, { transform: `translate(${f1(x)},${f1(y)}) scale(${f1(s)})` });
  mk('ellipse', { cx: 0, cy: 12, rx: 92, ry: 62, fill: K.potDk }, g);
  mk('ellipse', { cx: 0, cy: 0, rx: 92, ry: 62, fill: K.pot }, g);
  mk('ellipse', { cx: -26, cy: -22, rx: 44, ry: 18, fill: K.potLt, opacity: .9 }, g);
  [[-40, 14], [24, -14], [46, 22], [0, 30], [-60, -6]].forEach(([a, b]) => mk('circle', { cx: a, cy: b, r: 3.5, fill: K.potDk, opacity: .6 }, g));
  mk('ellipse', { cx: -40, cy: -30, rx: 16, ry: 6, fill: '#fff', opacity: .6 }, g);
  return g;
}
// PURÉ: montón deshecho, grumoso, con surcos
function pure(parent, x, y, s) {
  const g = G(parent, { transform: `translate(${f1(x)},${f1(y)}) scale(${f1(s)})` });
  mk('ellipse', { cx: 0, cy: 26, rx: 130, ry: 30, fill: 'rgba(0,0,0,.25)' }, g);
  mk('path', { d: 'M-130,24 C-140,-6 -100,-20 -80,-30 C-70,-56 -30,-60 -10,-50 C10,-70 50,-60 62,-38 C96,-40 128,-14 126,18 C90,40 -90,42 -130,24Z', fill: '#EED48A' }, g);
  ['M-90,0 C-60,-16 -30,-14 -6,-4', 'M10,-24 C34,-34 56,-26 70,-12', 'M-40,18 C-10,8 30,10 60,20'].forEach(d => mk('path', { d, stroke: '#D7B866', 'stroke-width': 6, fill: 'none', 'stroke-linecap': 'round' }, g));
  mk('ellipse', { cx: -40, cy: -34, rx: 26, ry: 8, fill: '#fff', opacity: .5 }, g);
  return g;
}
// ERROR 2: la olla sigue hirviendo; las patatas (con piel) revientan, se deshacen en trozos y enturbian el agua
ILL.pure = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const cx = 540, cy = 990, RX = 380, RY = 120, Hh = 300;
  const P = olla(root, cx, cy, RX, RY, Hh);
  const cloud = mk('ellipse', { cx, cy: cy + 30, rx: RX - 16, ry: RY - 10, fill: '#F4EBD0' }, P.water);
  const pts = [[cx - 220, cy + 20, .9], [cx + 10, cy + 40, 1], [cx + 230, cy + 18, .9]];
  const whole = pts.map(a => ({ g: patata(G(P.food), a[0], a[1], a[2]), a }));
  const cracks = pts.map(([x, y, s]) => mk('path', { d: `M${x - 50 * s},${y - 20 * s} L${x - 10 * s},${y + 4 * s} L${x + 14 * s},${y - 16 * s} L${x + 50 * s},${y + 10 * s}`, stroke: K.potLt, 'stroke-width': 14, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, P.food));
  const mush = pts.map(([x, y, s]) => pure(G(P.food), x, y + 10, s * .8));
  const bits = [...Array(18)].map(() => ({ e: mk('circle', { r: 6 + rnd() * 8, fill: '#F2DC8C' }, P.food), x: cx + (rnd() * 2 - 1) * 300, y: cy + 10 + rnd() * 70, ph: rnd() * 6 }));
  const x = marca(G(root), 870, 840, false);
  return (lt, D, t) => {
    appear(root, lt); P.boil(t);
    const kc = p(lt, D * .15, D * .2), kd = eInOut(p(lt, D * .35, D * .3));
    whole.forEach((q, i) => { q.g.setAttribute('transform', `translate(${f1(q.a[0])},${f1(q.a[1] + Math.sin(t * 3 + i) * 4)}) scale(${f1(q.a[2] * (1 + .06 * kc))},${f1(q.a[2] * (1 - .25 * kd))})`); vis(q.g, 1 - kd); });
    cracks.forEach(c => vis(c, kc * (1 - kd)));
    mush.forEach(m => vis(m, kd));
    bits.forEach((b, i) => { const k = p(lt, D * (.3 + i * .015), .5); b.e.setAttribute('cx', f1(b.x + Math.sin(t * 2 + b.ph) * 8)); b.e.setAttribute('cy', f1(b.y + Math.cos(t * 2 + b.ph) * 4)); vis(b.e, k); });
    vis(cloud, kd * .75);
    showMarca(x, 870, 840, lt, D * .72);
  };
};
// ASÍ NO FALLA 2: a la izquierda la patata pasada, deshecha (✗); a la derecha la patata en su punto: el cuchillo entra
// hasta la mitad y sale, y la patata sigue entera (✓)
ILL.pincha = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const cy = 1180;
  mk('ellipse', { cx: 540, cy: cy + 150, rx: 470, ry: 40, fill: 'rgba(0,0,0,.4)' }, root);
  mk('rect', { x: 70, y: cy - 110, width: 940, height: 250, rx: 40, fill: 'url(#gWood)' }, root);
  mk('rect', { x: 70, y: cy + 110, width: 940, height: 36, rx: 18, fill: '#9A6A38' }, root);
  const mal = G(root); pure(mal, 260, cy - 20, 1.05);
  const bien = G(root); pelada(bien, 720, cy - 30, 1.7);
  const cut = mk('path', { d: `M720,${cy - 110} L720,${cy - 40}`, stroke: K.potDk, 'stroke-width': 6, 'stroke-linecap': 'round' }, root);
  const knife = G(root);
  knife.innerHTML = `<rect x="-14" y="-300" width="28" height="110" rx="12" fill="#2a2a2a"/><path d="M-10,-192 L-10,0 L8,-30 L14,-192Z" fill="url(#gSteel)" stroke="#6f767d" stroke-width="3"/>`;
  const cpk = 'pk' + (++uid), cpe = mk('clipPath', { id: cpk }, svg.querySelector('defs'));
  mk('rect', { x: 540, y: cy - 30, width: 400, height: 140 }, cpe);
  const front = G(root, { 'clip-path': `url(#${cpk})` }); pelada(front, 720, cy - 30, 1.7);
  const xm = marca(G(root), 260, 880, false), ok = marca(G(root), 900, 860, true);
  return (lt, D, t) => {
    appear(root, lt);
    const kin = eInOut(p(lt, D * .2, D * .2)), kout = eInOut(p(lt, D * .55, D * .15));
    const depth = 95 * kin * (1 - kout);
    knife.setAttribute('transform', `translate(720,${f1(cy - 130 + depth)})`); vis(knife, p(lt, D * .12, .2));
    vis(cut, kin > .9 ? 1 : 0);
    showMarca(xm, 260, 900, lt, D * .45);
    showMarca(ok, 900, 900, lt, D * .74);
  };
};
