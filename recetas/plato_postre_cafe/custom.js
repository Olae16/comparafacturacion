// Postre cremoso de café (P1, prueba) — ilustraciones, escenas y fondo propios. Todo en coordenadas de página (1080×1920).
const f1 = n => (+n).toFixed(1), f3 = n => (+n).toFixed(3);
const page = (box, defs = '') => {
  box.innerHTML = `<svg viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden"><defs>${defs}</defs></svg>`;
  return box.firstChild;
};
const G = (parent, attrs = {}) => mk('g', attrs, parent);
const P = (parent, d, fill, o = {}) => mk('path', { d, fill, ...o }, parent);
const E = (parent, cx, cy, rx, ry, fill, o = {}) => mk('ellipse', { cx, cy, rx, ry, fill, ...o }, parent);
const L = (parent, d, stroke, w, o = {}) => mk('path', { d, fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...o }, parent);
const vis = (el, k) => el.setAttribute('opacity', k > 0 ? f3(Math.min(1, k)) : 0);
const tr = (g, x, y, r = 0, s = 1) => g.setAttribute('transform', `translate(${f1(x)},${f1(y)}) rotate(${f1(r)}) scale(${f3(s)})`);
const appear = (g, lt) => { vis(g, p(lt, 0, .22)); g.setAttribute('transform', `translate(0,${f1((1 - eBack(p(lt, 0, .5))) * 60)})`); };
const clip = (svg, build) => { const id = 'cp' + (++uid), c = mk('clipPath', { id }, svg.querySelector('defs')); build(c); return `url(#${id})`; };
const own = e => e.ownerSVGElement || e;
const RNG = s => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };

const DEFS = `
<linearGradient id="gBody" x1="0" x2="1"><stop offset="0" stop-color="#96663F"/><stop offset=".1" stop-color="#BC8A5C"/><stop offset=".32" stop-color="#E2BC90"/><stop offset=".55" stop-color="#D5A878"/><stop offset=".85" stop-color="#B07C4F"/><stop offset="1" stop-color="#855632"/></linearGradient>
<linearGradient id="gBodyV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE9CB" stop-opacity=".45"/><stop offset=".25" stop-color="#FFE9CB" stop-opacity="0"/><stop offset=".7" stop-color="#5E3517" stop-opacity="0"/><stop offset="1" stop-color="#5E3517" stop-opacity=".42"/></linearGradient>
<radialGradient id="gTop" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="#F6DDBB"/><stop offset=".4" stop-color="#E5BF93"/><stop offset=".8" stop-color="#CC9A69"/><stop offset="1" stop-color="#B07D50"/></radialGradient>
<linearGradient id="gHole" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#94623A"/><stop offset=".35" stop-color="#C08D5E"/><stop offset=".7" stop-color="#E3BC8E"/><stop offset="1" stop-color="#F0D2AA"/></linearGradient>
<linearGradient id="gDrip" gradientUnits="userSpaceOnUse" x1="0" y1="4" x2="0" y2="80"><stop offset="0" stop-color="#B07C4E"/><stop offset=".4" stop-color="#D9AF80"/><stop offset="1" stop-color="#EFCFA4"/></linearGradient>
<radialGradient id="gHeap" cx=".36" cy=".22" r=".95"><stop offset="0" stop-color="#FFF0D8"/><stop offset=".3" stop-color="#F1D3AB"/><stop offset=".65" stop-color="#D9AC7C"/><stop offset="1" stop-color="#A06D42"/></radialGradient>
<linearGradient id="gSteel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F9FBFC"/><stop offset=".4" stop-color="#B9C4CC"/><stop offset=".62" stop-color="#76848F"/><stop offset="1" stop-color="#DDE5EA"/></linearGradient>
<linearGradient id="gHandle" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".45" stop-color="#C3CDD4"/><stop offset=".75" stop-color="#7F8D98"/><stop offset="1" stop-color="#B8C3CB"/></linearGradient>
<linearGradient id="gGlass" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".05" stop-color="#5E8494" stop-opacity=".35"/><stop offset=".1" stop-color="#fff" stop-opacity=".22"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset=".9" stop-color="#fff" stop-opacity=".14"/><stop offset=".95" stop-color="#4C7282" stop-opacity=".38"/><stop offset="1" stop-color="#fff" stop-opacity=".7"/></linearGradient>
<linearGradient id="gBase" x1="0" x2="1"><stop offset="0" stop-color="#7FA6B5"/><stop offset=".2" stop-color="#EAF6FA"/><stop offset=".45" stop-color="#C9A27C"/><stop offset=".7" stop-color="#F3FAFC"/><stop offset="1" stop-color="#7397A6"/></linearGradient>
<radialGradient id="gPlate" cx=".42" cy=".32" r=".75"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".7" stop-color="#F6F2EB"/><stop offset="1" stop-color="#DCD5CA"/></radialGradient>
<linearGradient id="gPan" x1="0" x2="1"><stop offset="0" stop-color="#7B8790"/><stop offset=".16" stop-color="#DCE3E8"/><stop offset=".34" stop-color="#F8FAFB"/><stop offset=".6" stop-color="#A7B2BA"/><stop offset=".84" stop-color="#D5DDE2"/><stop offset="1" stop-color="#6F7B84"/></linearGradient>
<linearGradient id="gMilk" x1="0" x2="1"><stop offset="0" stop-color="#D9DDE0"/><stop offset=".3" stop-color="#FFFFFF"/><stop offset=".7" stop-color="#FBFAF5"/><stop offset="1" stop-color="#CBD0D4"/></linearGradient>
<radialGradient id="gLuz" cx=".42" cy=".3" r=".8"><stop offset="0" stop-color="#F2FAFD"/><stop offset="1" stop-color="#F2FAFD" stop-opacity="0"/></radialGradient>
<filter id="b3" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="3"/></filter>
<filter id="b8" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="8"/></filter>
<filter id="b18" x="-40%" y="-60%" width="180%" height="220%"><feGaussianBlur stdDeviation="18"/></filter>`;

// ---- fondo: luz de ventana muy suave que se desplaza ----
(() => {
  const D = document.getElementById('deco');
  const l = [0, 1, 2].map(i => div('', null, `position:absolute;left:${-300 + i * 420}px;top:-200px;width:190px;height:2400px;background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.2),rgba(255,255,255,0));`, D));
  window.ON_RENDER = t => l.forEach((e, i) => { e.style.transform = `translateX(${f1(Math.sin(t * .25 + i) * 40)}px) rotate(18deg)`; });
})();

// ================= EL PLATO =================
// remolino suave en la superficie, en perspectiva (escala vertical k)
function swirl(parent, cx, cy, R, k, turns = 2.3, w = 10) {
  let d = '', d2 = '';
  for (let a = 0; a <= turns * 6.283; a += .12) {
    const r = R * (.1 + .9 * a / (turns * 6.283)), x = cx + Math.cos(a + 2.4) * r, y = cy + Math.sin(a + 2.4) * r * k;
    d += (d ? 'L' : 'M') + f1(x) + ',' + f1(y); d2 += (d2 ? 'L' : 'M') + f1(x - 2) + ',' + f1(y - w * .55);
  }
  L(parent, d, '#A06C40', w, { opacity: .42, filter: 'url(#b3)' });
  L(parent, d2, '#FFEBCF', w * .6, { opacity: .75, filter: 'url(#b3)' });
}
// café soluble espolvoreado (el mismo café de la receta)
function polvo(parent, cx, cy, rx, ry, n, seed = 5, big = 1) {
  const r = RNG(seed), cols = ['#4A2712', '#6B3D1E', '#3A1D0C', '#8A5630'];
  for (let i = 0; i < n; i++) {
    const a = r() * 6.283, q = Math.pow(r(), .8), s = (.9 + r() * r() * 3.4) * big;
    E(parent, f1(cx + Math.cos(a) * q * rx), f1(cy + Math.sin(a) * q * ry), f1(s), f1(s * .68), cols[i % 4], { opacity: f1(.6 + r() * .4) });
  }
}
// hueco de la cucharada: pared del fondo iluminada, suelo cremoso y labio brillante
function hueco(parent, x, y, s = 1) {
  const g = G(parent); tr(g, x, y, 0, s);
  const d = 'M-186,-6 C-180,-44 -120,-60 -52,-58 C6,-68 88,-62 134,-46 C184,-32 196,-4 172,20 C146,48 62,58 -8,58 C-84,60 -178,40 -186,-6 Z';
  P(g, d, '#FFF0D6', { transform: 'translate(0,6)', opacity: .9 });
  P(g, d, 'url(#gHole)');
  const c = clip(own(parent), q => mk('path', { d }, q)), i = G(g, { 'clip-path': c });
  E(i, 6, 38, 150, 34, '#F3D7B0', { filter: 'url(#b8)' });
  // surcos que deja la cuchara
  L(i, 'M-170,2 C-110,-30 0,-34 160,-14', '#8D5C35', 10, { opacity: .4, filter: 'url(#b3)' });
  L(i, 'M-160,14 C-90,-10 20,-14 164,4', '#FFE6C4', 7, { opacity: .8, filter: 'url(#b3)' });
  L(i, 'M-140,34 C-70,14 40,10 150,22', '#FFF3DF', 6, { opacity: .8, filter: 'url(#b3)' });
  L(i, 'M-60,42 C-20,34 30,34 70,38', '#FFFFFF', 6, { opacity: .85 });
  const r = RNG(21); for (let k = 0; k < 14; k++) E(i, f1(-140 + r() * 280), f1(-34 + r() * 60), f1(2 + r() * 3), f1(1.4 + r() * 2), '#A67347', { opacity: .55 });
  L(g, 'M-184,-12 C-174,-44 -118,-60 -52,-59 C6,-69 88,-63 134,-47 C166,-38 184,-22 184,-6', '#FFEFD5', 6, { opacity: .95 });
  return g;
}
// cuchara con su cucharada. Origen: centro de la pala. El mango sale hacia arriba a la derecha.
function cuchara(parent, o = {}) {
  const g = G(parent), svg = own(parent);
  const m = G(g, { transform: 'translate(96,-22) rotate(-36)' });
  P(m, 'M-14,-9 C70,-10 150,-12 260,-17 C330,-21 372,-23 398,-12 C412,-4 412,8 398,15 C372,25 330,22 260,17 C150,10 70,10 -14,12 Z', 'url(#gHandle)', { stroke: '#6B7983', 'stroke-width': 2.5 });
  L(m, 'M20,-4 C120,-6 240,-11 384,-9', '#FFFFFF', 5, { opacity: .9 });
  P(g, 'M-128,-4 C-118,52 -58,74 2,72 C66,70 112,32 120,-24 C70,8 -60,18 -128,-4 Z', 'url(#gSteel)', { stroke: '#6B7983', 'stroke-width': 2.5 });
  L(g, 'M-92,34 C-60,56 -10,60 34,50', '#FFFFFF', 7, { opacity: .85, filter: 'url(#b3)' });
  E(g, -4, -12, 126, 30, '#8D9AA4', { transform: 'rotate(-5)', stroke: '#F4F8FA', 'stroke-width': 5 });
  if (o.empty) return { g, live() { } };
  // la cucharada
  const d = 'M-122,-2 C-136,-34 -112,-58 -84,-66 C-78,-104 -34,-128 4,-118 C38,-134 78,-112 82,-84 C112,-74 124,-44 112,-20 C96,2 74,2 56,4 C40,24 16,10 -4,14 C-28,30 -46,12 -66,12 C-92,14 -114,12 -122,-2 Z';
  const drip = P(g, '', 'url(#gDrip)'), hl = L(g, '', '#FFFFFF', 4, { opacity: .85 });   // gota que se estira desde el borde
  P(g, d, 'url(#gHeap)');
  const i = G(g, { 'clip-path': clip(svg, q => mk('path', { d }, q)) });
  E(i, 30, 10, 110, 26, '#8D5B33', { opacity: .45, filter: 'url(#b8)' });
  L(i, 'M-118,-28 C-70,-52 -8,-30 40,-46 C76,-56 100,-52 118,-42', '#9A683E', 12, { opacity: .5, filter: 'url(#b3)' });
  L(i, 'M-108,-40 C-66,-66 -10,-46 38,-60 C70,-70 92,-68 108,-58', '#FFF0D9', 9, { opacity: .85, filter: 'url(#b3)' });
  L(i, 'M-78,-70 C-40,-88 0,-74 34,-86 C52,-92 66,-92 78,-86', '#A06D42', 9, { opacity: .38, filter: 'url(#b3)' });
  L(i, 'M-96,-14 C-50,-26 10,-8 90,-24', '#FFEBD0', 8, { opacity: .5, filter: 'url(#b3)' });
  E(i, -36, -98, 34, 11, '#FFFFFF', { opacity: .9, transform: 'rotate(-16 -36 -98)', filter: 'url(#b3)' });
  L(i, 'M-58,-90 C-46,-102 -32,-108 -18,-109', '#FFFFFF', 7);
  L(i, 'M-108,-34 C-106,-44 -100,-50 -92,-54', '#FFFFFF', 6, { opacity: .95 });
  E(i, 62, -88, 10, 5, '#FFFFFF', { opacity: .9 });
  if (o.dust !== false) polvo(G(i), 30, -104, 52, 13, 70, 9);
  return { g, live(k) { const h = 14 + 62 * k, w = lerp(17, 10, k), b = lerp(12, 15, k);
    drip.setAttribute('d', `M-70,-14 C-62,20 ${f1(-40 - w)},${f1(h * .5)} ${f1(-40 - b)},${f1(h)} C${f1(-40 - b)},${f1(h + b * 1.5)} ${f1(-40 + b)},${f1(h + b * 1.5)} ${f1(-40 + b)},${f1(h)} C${f1(-40 + w)},${f1(h * .5)} -18,20 -8,-14 Z`);
    hl.setAttribute('d', `M${f1(-45)},${f1(h - 4)} l0,${f1(6 + 4 * k)}`); } };
}
// grano de café tostado
function grano(parent, x, y, r, s = 1) {
  const g = G(parent); tr(g, x, y, r, s);
  E(g, 3, 10, 27, 13, 'rgba(60,40,25,.35)', { filter: 'url(#b3)' });
  E(g, 0, 0, 26, 17, '#4E2A15'); E(g, -4, -5, 17, 7, '#94613A', { opacity: .75, filter: 'url(#b3)' });
  L(g, 'M-24,1 C-10,-7 8,8 24,-1', '#210E05', 4); L(g, 'M-12,-10 C-6,-12 2,-12 8,-10', '#F2D2AE', 3, { opacity: .8 });
}
function platillo(parent, cx, cy, rx) {
  const ry = rx * .25;
  E(parent, cx + 16, cy + 46, rx * 1.02, ry * .95, 'rgba(40,66,80,.42)', { filter: 'url(#b18)' });
  E(parent, cx, cy + 20, rx, ry, '#B9B0A3'); E(parent, cx, cy, rx, ry, 'url(#gPlate)');
  E(parent, cx, cy - 2, rx * .965, ry * .945, 'none', { stroke: '#2F6E86', 'stroke-width': 7 });
  E(parent, cx, cy + 2, rx * .7, ry * .66, '#E9E3D9'); E(parent, cx, cy + 6, rx * .69, ry * .64, '#FBF8F3');
  L(parent, `M${cx - rx * .82},${cy - ry * .34} C${cx - rx * .6},${cy - ry * .72} ${cx - rx * .3},${cy - ry * .86} ${cx - rx * .05},${cy - ry * .88}`, '#FFFFFF', 9, { opacity: .9 });
}
// PROPUESTA A · vaso bajo de cristal. (cx, cy): centro de la boca. R=390 a escala 1.
// o: {hole, dust, plate}
function vaso(parent, cx, cy, s = 1, o = {}) {
  const g = G(parent); tr(g, cx, cy, 0, s); const svg = own(parent);
  const R = 390, ry = 112, H = 400;
  if (o.plate !== false) { platillo(g, 0, H + 62, 470); [[-392, H + 66, -28], [-352, H + 92, 24], [388, H + 84, -20]].forEach(q => grano(g, ...q)); }
  else E(g, 14, H + 74, 330, 54, 'rgba(40,66,80,.4)', { filter: 'url(#b18)' });
  const wall = `M${-R},0 C${-R + 6},170 ${-R + 40},330 ${-R + 84},${H + 6} C${-R + 100},${H + 62} -150,${H + 96} 0,${H + 96} C150,${H + 96} ${R - 100},${H + 62} ${R - 84},${H + 6} C${R - 40},330 ${R - 6},170 ${R},0`;
  // interior trasero del cristal
  E(g, 0, 0, R, ry, 'rgba(255,255,255,.5)');
  E(g, 0, 0, R - 6, ry - 5, 'none', { stroke: '#7FA3B2', 'stroke-width': 3, opacity: .8 });
  P(g, wall + ` A${R},${ry} 0 0 1 ${-R},0 Z`, 'url(#gBase)', { opacity: .85 });
  // crema (se ve a través del cristal)
  const y0 = 44, r0 = R - 19, rt = ry - 8;
  const body = `M${-r0},${y0} C${-r0 + 6},180 ${-r0 + 36},310 ${-r0 + 72},${H - 22} C${-r0 + 96},${H + 24} -140,${H + 48} 0,${H + 48} C140,${H + 48} ${r0 - 96},${H + 24} ${r0 - 72},${H - 22} C${r0 - 36},310 ${r0 - 6},180 ${r0},${y0} A${r0},${rt} 0 0 1 ${-r0},${y0} Z`;
  P(g, body, 'url(#gBody)'); P(g, body, 'url(#gBodyV)');
  const bc = G(g, { 'clip-path': clip(svg, q => mk('path', { d: body }, q)) }), r = RNG(o.seed || 31);
  for (let k = 0; k < 9; k++) L(bc, `M${f1(-340 + r() * 120)},${f1(190 + k * 27)} q${f1(150 + r() * 100)},${f1(40 + r() * 20)} ${f1(420 + r() * 200)},${f1(-8 + r() * 24)}`, k % 2 ? '#FFEBCD' : '#99683F', f1(8 + r() * 12), { opacity: .15, filter: 'url(#b8)' });
  for (let k = 0; k < 46; k++) { const x = (r() * 2 - 1) * 330, q = 1.6 + r() * r() * 5, y = 180 + r() * 230; E(bc, f1(x), f1(y), f1(q), f1(q * .92), '#8E5D36', { opacity: .5 }); E(bc, f1(x - q * .3), f1(y - q * .35), f1(q * .5), f1(q * .4), '#FFEFD8', { opacity: .8 }); }
  // superficie
  const top = G(g, { 'clip-path': clip(svg, q => mk('ellipse', { cx: 0, cy: y0, rx: r0, ry: rt }, q)) });
  E(top, 0, y0, r0, rt, 'url(#gTop)');
  E(top, 0, y0 - 4, r0 + 4, rt + 2, 'none', { stroke: '#8E5C35', 'stroke-width': 22, opacity: .42, filter: 'url(#b8)' });
  swirl(top, -30, y0 - 2, 320, .27, 2.4, 12);
  if (o.dust !== false) { polvo(top, -165, y0 - 20, 175, 52, 430, 5); polvo(top, 60, y0 - 62, 190, 24, 110, 8); }
  E(top, -90, y0 - 74, 190, 13, '#FFFFFF', { opacity: .6, filter: 'url(#b8)' });
  L(top, `M-290,${y0 - 38} C-240,${y0 - 70} -170,${y0 - 86} -96,${y0 - 91}`, '#FFFFFF', 9, { opacity: .95, filter: 'url(#b3)' });
  E(top, 262, y0 - 34, 40, 9, '#FFFFFF', { opacity: .75, filter: 'url(#b3)', transform: `rotate(16 262 ${y0 - 34})` });
  const h = hueco(top, 100, y0 + 18, .9); if (o.hole === false) vis(h, 0);
  L(g, `M${-r0},${y0} A${r0},${rt} 0 0 0 ${r0},${y0}`, '#FFEFD8', 6, { opacity: .85 });
  const mid = G(g);   // hueco para la cuchara cuando está dentro
  // cristal delantero: brillos
  P(g, wall + ` A${R},${ry} 0 0 1 ${-R},0 Z`, 'url(#gGlass)');
  L(g, wall, '#6F96A6', 4, { opacity: .85 });
  P(g, 'M-318,140 C-312,240 -292,330 -268,392 L-222,404 C-250,330 -266,250 -272,158 Z', '#FFFFFF', { opacity: .62, filter: 'url(#b3)' });
  P(g, 'M-244,166 C-238,250 -224,320 -206,380 L-190,384 C-208,320 -222,250 -228,170 Z', '#FFFFFF', { opacity: .4, filter: 'url(#b3)' });
  P(g, 'M306,146 C298,240 282,320 262,378 L282,370 C304,310 320,232 326,138 Z', '#FFFFFF', { opacity: .55, filter: 'url(#b3)' });
  L(g, `M-250,${H + 58} C-160,${H + 84} 60,${H + 90} 200,${H + 68}`, '#FFFFFF', 9, { opacity: .85 });
  L(g, `M${-R},0 A${R},${ry} 0 0 0 ${R},0`, '#FFFFFF', 11); L(g, `M${-R},4 A${R},${ry} 0 0 0 ${R},4`, '#6F96A6', 3, { opacity: .8 });
  L(g, `M${-R},0 A${R},${ry} 0 0 1 ${R},0`, '#FFFFFF', 6, { opacity: .9 });
  return { g, mid, h, top };
}
// PROPUESTA B · desmoldado en plato, con la cucharada que falta
function desmoldado(parent, cx, cy, s = 1) {
  const g = G(parent); tr(g, cx, cy, 0, s); const svg = own(parent);
  platillo(g, 0, 330, 480);
  E(g, 14, 352, 345, 66, 'rgba(70,40,18,.4)', { filter: 'url(#b8)' });
  const d = 'M-232,0 C-262,20 -290,190 -318,306 C-322,372 -160,402 0,402 C160,402 322,372 318,306 C290,190 262,20 232,0 A232,66 0 0 0 -232,0 Z';
  P(g, d, 'url(#gBody)'); P(g, d, 'url(#gBodyV)');
  const c = G(g, { 'clip-path': clip(svg, q => mk('path', { d }, q)) });
  for (let k = -5; k <= 5; k++) L(c, `M${k * 46},40 C${k * 50},160 ${k * 57},280 ${k * 63},400`, k % 2 ? '#FFEBD0' : '#8E5C35', 16, { opacity: .22, filter: 'url(#b8)' });
  P(c, 'M-236,70 C-250,160 -268,250 -282,320 L-222,338 C-210,260 -200,170 -192,84 Z', '#FFFFFF', { opacity: .55, filter: 'url(#b8)' });
  E(g, 0, 0, 236, 68, 'url(#gTop)'); swirl(g, 0, 0, 190, .28, 2, 9);
  L(g, 'M-190,-22 C-150,-46 -90,-56 -30,-58', '#FFFFFF', 9, { opacity: .95, filter: 'url(#b3)' });
  polvo(g, -50, -8, 150, 40, 260, 5);
  // corte de la cuchara en la cara delantera derecha
  const k = 'M58,64 C70,30 150,22 214,30 C250,60 290,190 306,268 C262,320 160,330 112,300 C72,268 44,150 58,64 Z';
  P(g, k, 'url(#gHole)'); const kc = G(g, { 'clip-path': clip(svg, q => mk('path', { d: k }, q)) });
  [[60, 0], [112, 1], [170, 2], [226, 3]].forEach(([y, i]) => { L(kc, `M50,${y + 24} C120,${y - 8} 220,${y - 6} 310,${y + 26}`, '#8E5C35', 9, { opacity: .3, filter: 'url(#b3)' }); L(kc, `M60,${y + 40} C130,${y + 8} 220,${y + 10} 310,${y + 42}`, '#FFF1DB', 9, { opacity: .7, filter: 'url(#b3)' }); });
  L(g, 'M58,64 C44,150 72,268 112,300', '#FFF0D8', 7, { opacity: .95 });
  return { g };
}
ILL.prueba = (box, o) => {
  const svg = page(box, DEFS);
  if (o.v === 'a') { vaso(svg, 540, 965, 1); const c = cuchara(svg); tr(c.g, 665, 830, -4, 1.25); c.live(.6); }
  else { desmoldado(svg, 520, 900, 1.02); const c = cuchara(svg); tr(c.g, 780, 850, -4, 1.1); c.live(.4); }
  return () => { };
};
SCENES.vacio = () => { };

// ================= ESCENAS =================
SCENES.gancho = ({ s, add }) => {
  if (s.words && s.words.length) {   // cortes en la voz: «con» y «sin horno»; el primero nunca más tarde de 1 s
    const w = s.words.map(x => x.w.toLowerCase().replace(/[^a-záéíóúñ]/g, '')), at = q => s.words[w.indexOf(q)].start - s.start - .05;
    s.illus.cuts = [.93, at('cuatro'), at('sin')];
    if (s.illus.cuts[1] < 1.7) s.illus.cuts[1] = 1.75;
  }
  add(md(s.title), 'c title hk', 'top:292px;padding:0 20px', { instant: true });
  add(`<span>${s.sub}</span>`, 'c sub hk', 'top:550px', { instant: true });
};
SCENES.cierre = ({ s, add }) => { add(md(s.title), 'c title', 'top:300px;padding:0 40px;font-size:118px', { at: .05, dy: 50 }); };
const POS = [[60, 925], [580, 925], [60, 1330], [580, 1330]];
SCENES.ingr = ({ s, add, anims }) => {
  add(`<span class="badge">${s.badge}</span>`, 'c', 'top:250px', { at: .02 });
  add(md(s.title), 'c title', 'top:320px;font-size:104px', { at: .08 });
  s.items.forEach((it, i) => add(`<div class="q">${it[0]}</div><div class="w">${it[1]}</div>`, 'it', `left:${POS[i][0]}px;top:${POS[i][1] - 45}px`, { at: s._at ? s._at[i] : .3 + i * .8 }));
};

// ================= PIEZAS DE LOS PASOS =================
const sombra = (g, x, y, rx, ry = 30) => E(g, x, y, rx, ry, 'rgba(40,66,80,.38)', { filter: 'url(#b8)' });
function jarraLeche(parent, x, y, s = 1, txt) {
  const g = G(parent); tr(g, x, y, 0, s); sombra(g, 8, 262, 150, 26);
  L(g, 'M128,60 C230,40 226,200 118,200', '#8DB1BF', 30); L(g, 'M128,60 C230,40 226,200 118,200', '#E8F5F9', 20);
  const d = 'M-140,0 L-122,232 C-120,264 120,264 122,232 L140,0 Z';
  P(g, d, 'rgba(255,255,255,.55)', { stroke: '#7FA3B2', 'stroke-width': 4 });
  P(g, 'M-133,62 L-116,226 C-114,252 114,252 116,226 L133,62 A133,27 0 0 1 -133,62 Z', 'url(#gMilk)');
  E(g, 0, 62, 133, 27, '#FFFFFF', { stroke: '#D4DADD', 'stroke-width': 3 });
  E(g, 0, 0, 140, 30, 'rgba(255,255,255,.35)', { stroke: '#7FA3B2', 'stroke-width': 4 });
  P(g, 'M-138,-4 L-176,-18 L-128,-16 Z', '#E8F5F9', { stroke: '#7FA3B2', 'stroke-width': 4, 'stroke-linejoin': 'round' });
  for (let i = 0; i < 4; i++) L(g, `M-34,${104 + i * 32} l${i % 2 ? 24 : 40},0`, '#2F6E86', 5, { opacity: .75 });
  L(g, 'M-108,86 L-96,216', '#FFFFFF', 12, { opacity: .9 });
  return g;
}
// cuenco con montoncito: kind 'azucar' | 'maicena' | 'cafe'
function cuenco(parent, x, y, s, kind) {
  const g = G(parent), r = RNG(kind.length * 77 + 3); tr(g, x, y, 0, s); sombra(g, 8, 152, 150, 26);
  const col = { azucar: ['#2F6E86', '#5FA0B8', '#1F4F62'], maicena: ['#B5522C', '#DB8258', '#83381B'], cafe: ['#EFE7DA', '#FFFFFF', '#BFB4A2'] }[kind];
  E(g, 0, 0, 176, 48, col[2]);
  const pw = { azucar: ['#FFFFFF', '#E3E9EC'], maicena: ['#FFFDF6', '#E9E2D2'], cafe: ['#6B3D1E', '#3A1D0C'] }[kind];
  const d = kind === 'maicena' ? 'M-158,6 C-110,-14 -70,-86 -8,-92 C54,-88 104,-20 158,6 C120,46 -120,46 -158,6 Z' : 'M-158,6 C-120,-34 -60,-70 0,-70 C64,-70 122,-34 158,6 C120,46 -120,46 -158,6 Z';
  P(g, d, pw[0]); const c = G(g, { 'clip-path': clip(own(parent), q => mk('path', { d }, q)) });
  E(c, 70, 0, 120, 60, pw[1], { opacity: .9, filter: 'url(#b8)' });
  if (kind === 'azucar') for (let i = 0; i < 260; i++) mk('rect', { x: f1(-155 + r() * 310), y: f1(-74 + r() * 110), width: 4, height: 4, fill: i % 3 ? '#C9D6DC' : '#FFFFFF', transform: '' }, c);
  if (kind === 'cafe') for (let i = 0; i < 420; i++) { const q = 3 + r() * 5; E(c, f1(-155 + r() * 310), f1(-74 + r() * 112), f1(q), f1(q * .75), ['#4A2712', '#7A4A27', '#2C1408', '#9A6538'][i % 4]); }
  if (kind === 'maicena') { L(c, 'M-60,-46 C-30,-60 -10,-66 10,-62', '#FFFFFF', 12, { filter: 'url(#b3)' }); L(c, 'M20,-70 C44,-40 60,-20 92,-6', '#CFC6B2', 8, { opacity: .6, filter: 'url(#b3)' }); }
  P(g, 'M-176,0 A176,48 0 0 0 176,0 C172,92 110,148 60,154 L-60,154 C-110,148 -172,92 -176,0 Z', col[0]);
  P(g, 'M-150,42 C-136,92 -104,126 -74,136 L-52,136 C-92,112 -116,82 -126,50 Z', col[1], { opacity: .9, filter: 'url(#b3)' });
  L(g, 'M-176,0 A176,48 0 0 0 176,0', col[1], 9);
  return g;
}
// cazo en tres cuartos. set(color, t, {swirl, vap, bub})
function cazo(parent, x, y, s = 1) {
  const g = G(parent); tr(g, x, y, 0, s); sombra(g, 10, 330, 330, 44);
  P(g, 'M300,34 L560,-26 C596,-32 604,14 570,24 L300,86 Z', '#33241C'); L(g, 'M330,42 L556,-10', '#7A5C48', 8, { opacity: .8 });
  E(g, 0, 0, 330, 104, '#E9EEF1', { stroke: '#7B8790', 'stroke-width': 4 }); E(g, 0, 8, 312, 94, '#8F9BA4');
  const liq = E(g, 0, 44, 302, 80, '#FFFFFF'), id = clip(own(parent), q => mk('ellipse', { cx: 0, cy: 44, rx: 302, ry: 80 }, q));
  const inn = G(g, { 'clip-path': id });
  E(inn, 0, 40, 306, 84, 'none', { stroke: '#5E3517', 'stroke-width': 20, opacity: .3, filter: 'url(#b8)' });
  const sw = G(inn), a1 = L(sw, '', '#8E5C35', 13, { opacity: .45, filter: 'url(#b3)' }), a2 = L(sw, '', '#FFF3DF', 9, { opacity: .85, filter: 'url(#b3)' });
  L(inn, 'M-240,10 C-190,-14 -110,-26 -40,-28', '#FFFFFF', 10, { opacity: .85, filter: 'url(#b3)' });
  const mid = G(g);
  P(g, 'M-330,0 A330,104 0 0 0 330,0 L322,236 C318,320 170,346 0,346 C-170,346 -318,320 -322,236 Z', 'url(#gPan)');
  P(g, 'M-322,236 C-318,320 -170,346 0,346 C170,346 318,320 322,236 C250,300 -250,300 -322,236 Z', '#59656E', { opacity: .3 });
  L(g, 'M-330,0 A330,104 0 0 0 330,0', '#FFFFFF', 10); L(g, 'M-330,6 A330,104 0 0 0 330,6', '#7B8790', 3);
  const front = G(g), st = [0, 1, 2].map(i => L(g, '', '#FFFFFF', 20 + i * 5, { filter: 'url(#b8)' }));
  return { g, inn, mid, front, set(color, t, k = 1, vap = 1, amp = 1) {
    liq.setAttribute('fill', color); vis(sw, k);
    let d = '', d2 = ''; for (let a = 0; a < 2.2 * 6.283; a += .16) { const r = 14 + a * 18 * amp, q = a - t * 3.4, xx = Math.cos(q) * r, yy = 44 + Math.sin(q) * r * .27; d += (d ? 'L' : 'M') + f1(xx) + ',' + f1(yy); d2 += (d2 ? 'L' : 'M') + f1(xx - 1) + ',' + f1(yy - 9); }
    a1.setAttribute('d', d); a2.setAttribute('d', d2);
    st.forEach((e, i) => { e.setAttribute('d', steamD(-150 + i * 150, -30, i, t, 170)); vis(e, vap * (.34 + .12 * Math.sin(t * 1.4 + i * 2))); });
  } };
}
// varillas: origen en la punta
function varillas(parent) {
  const g = G(parent);
  for (const w of [66, 44, 20]) L(g, `M0,0 C${-w * 1.5},-50 ${-w * 1.2},-150 -8,-250 M0,0 C${w * 1.5},-50 ${w * 1.2},-150 8,-250`, '#6F7D87', 9);
  for (const w of [66, 44, 20]) L(g, `M0,0 C${-w * 1.5},-50 ${-w * 1.2},-150 -8,-250 M0,0 C${w * 1.5},-50 ${w * 1.2},-150 8,-250`, '#EDF2F5', 4);
  mk('rect', { x: -19, y: -430, width: 38, height: 190, rx: 19, fill: '#33241C' }, g); L(g, 'M-8,-410 L-8,-270', '#7A5C48', 6);
  return g;
}
function vasoLeche(parent, x, y, s = 1) {
  const g = G(parent); tr(g, x, y, 0, s); sombra(g, 8, 318, 140, 26);
  P(g, 'M-150,0 L-124,292 C-120,326 120,326 124,292 L150,0 Z', 'rgba(255,255,255,.5)');
  P(g, 'M-138,104 L-119,284 C-114,308 114,308 119,284 L138,104 A138,34 0 0 1 -138,104 Z', 'url(#gMilk)');
  E(g, 0, 104, 138, 34, '#FFFFFF', { stroke: '#CBD5DA', 'stroke-width': 3 });
  const inn = G(g, { 'clip-path': clip(own(parent), q => mk('ellipse', { cx: 0, cy: 104, rx: 136, ry: 32 }, q)) }), mid = G(g);
  P(g, 'M-150,0 A150,36 0 0 0 150,0 L124,292 C120,326 -120,326 -124,292 Z', 'url(#gGlass)');
  E(g, 0, 0, 150, 36, 'none', { stroke: '#FFFFFF', 'stroke-width': 9 }); E(g, 0, 0, 154, 40, 'none', { stroke: '#7FA3B2', 'stroke-width': 3 });
  L(g, 'M-150,4 L-124,292 C-120,326 120,326 124,292 L150,4', '#7FA3B2', 4); L(g, 'M-118,60 L-100,250', '#FFFFFF', 14, { opacity: .9 });
  return { g, inn, mid };
}
function marca(parent, ok) {
  const g = G(parent); E(g, 0, 0, 52, 52, ok ? '#2C7A4B' : '#C2341F', { stroke: '#FFFFFF', 'stroke-width': 8 });
  L(g, ok ? 'M-22,2 L-6,19 L24,-17' : 'M-18,-18 L18,18 M18,-18 L-18,18', '#FFFFFF', 11); return g;
}
const sale = (g, x, y, lt, at, s = 1) => { const k = p(lt, at, .35); vis(g, k * 3); tr(g, x, y, 0, s * lerp(.4, 1, eBack(k))); };
const rotulo = (parent, x, y, txt, size = 46, fill = '#2E1A10') => { const e = mk('text', { x, y, 'text-anchor': 'middle', 'font-family': 'Inter', 'font-weight': 800, 'font-size': size, fill, 'letter-spacing': -1 }, parent); e.textContent = txt; return e; };

// ================= ILUSTRACIONES =================
const CARD = { x: 60, y: 662, w: 960, h: 908 };
function tarjeta(svg, y = CARD.y, h = CARD.h) {
  const g = G(svg, { 'clip-path': clip(svg, c => mk('rect', { x: CARD.x, y, width: CARD.w, height: h, rx: 46 }, c)) });
  mk('rect', { x: CARD.x, y, width: CARD.w, height: h, fill: '#A9D0DE' }, g);
  mk('rect', { x: CARD.x, y, width: CARD.w, height: h, fill: 'url(#gLuz)' }, g);
  return g;
}
// general: el vaso y la cuchara que sube con la cucharada (t0 → sacada)
function general(svg, cy) {
  const g = G(svg); vaso(g, 540, cy); const c = cuchara(g);
  return { g, set(k, t) { tr(c.g, 665 + 16 * k + Math.sin(t * 2) * 3, cy - 84 - 52 * k + Math.sin(t * 2.6) * 4, -4 - 5 * k, 1.25); c.live(clamp(.12 + k * .9)); } };
}
ILL.gancho = (box, o) => {
  const svg = page(box, DEFS), A = general(svg, 965), cuts = o.cuts || [.93, 1.9, 3.4];
  // primer plano de la cucharada
  const B = tarjeta(svg), fondo = G(B, { filter: 'url(#b8)' }); vaso(fondo, 400, 1420, 1.55, { plate: false });
  const cb = cuchara(B);
  // la cuchara vacía entra en la superficie entera y sale cargada
  const C = tarjeta(svg), v = vaso(C, 520, 1090, 1.2, { hole: true }), SY = 1090 + 74 * 1.2;
  const cc = G(C, { 'clip-path': clip(svg, q => mk('path', { d: `M0,0 H1080 V${SY} C900,${SY + 26} 420,${SY + 26} 0,${SY} Z` }, q)) });
  const vac = cuchara(cc, { empty: true }), lle = cuchara(cc);
  const marco = mk('rect', { x: CARD.x, y: CARD.y, width: CARD.w, height: CARD.h, rx: 46, fill: 'none', stroke: '#FFFFFF', 'stroke-width': 8 }, svg);
  return (lt, D, t) => {
    const f = lt < cuts[0] ? 0 : lt < cuts[1] ? 1 : lt < cuts[2] ? 2 : 3;
    vis(A.g, f === 0 || f === 3); vis(B, f === 1); vis(C, f === 2); vis(marco, f === 1 || f === 2);
    if (f === 0) A.set(eOut(p(lt, -.12, cuts[0] + .3)), t);
    if (f === 3) A.set(eInOut(p(lt, cuts[2], D - cuts[2])), t);
    if (f === 1) { const k = p(lt, cuts[0], cuts[1] - cuts[0]); tr(cb.g, 500 - 26 * k, 1070 - 30 * k, -4 - 8 * k, 2.75); cb.live(.25 + .75 * k); fondo.setAttribute('transform', `translate(${f1(30 * k)},0)`); }
    if (f === 2) {
      const u = lt - cuts[1], T = cuts[2] - cuts[1], dn = eInOut(p(u, 0, T * .34)), up = eInOut(p(u, T * .42, T * .5)), dentro = u < T * .42;
      vis(v.h, up > .0 ? up * 8 : 0); vis(vac.g, dentro); vis(lle.g, !dentro);
      tr(vac.g, lerp(700, 628, dn), lerp(900, SY + 26, dn), lerp(-14, 8, dn), 1.45);
      tr(lle.g, lerp(628, 670, up), lerp(SY + 20, 905, up), lerp(8, -8, up), 1.45); lle.live(up * .8);
    }
  };
};
ILL.cierre = (box, o) => {
  const svg = page(box, DEFS), A = general(svg, 965);
  return (lt, D, t) => { vis(A.g, p(lt, 0, .15)); const q = lt / D; A.set(q < .5 ? eInOut(p(lt, .1, D * .4)) : 1 - .55 * eInOut(p(lt, D * .55, D * .4)), t); };
};
ILL.ingr = (box, o) => {
  const svg = page(box, DEFS), fs = [g => jarraLeche(g, 270, 600, .98), g => cuenco(g, 800, 690, .92, 'azucar'), g => cuenco(g, 280, 1120, .92, 'maicena'), g => cuenco(g, 800, 1120, .92, 'cafe')];
  const gs = fs.map(f => { const g = G(svg); f(g); return g; }), ats = o.ats || [.2, 1.4, 2.6, 3.8];
  return (lt, D, t) => gs.forEach((g, i) => { const k = p(lt, ats[i], .45); vis(g, k * 3); g.setAttribute('transform', `translate(0,${f1((1 - eBack(k)) * 70)})`); });
};
// el truco: en frío se deshace; en caliente, grumos
ILL.truco = (box, o) => {
  const svg = page(box, DEFS), a = G(svg), b = G(svg);
  const V = vasoLeche(a, 285, 860, 1.12), r = RNG(3);
  const pol = [...Array(80)].map(() => ({ x: (r() - .5) * 120, ph: r(), q: 2 + r() * 5 }));
  const pe = pol.map(q => E(a, 0, 0, q.q, q.q, '#FFFFFF', { stroke: '#E2D8C4', 'stroke-width': 1 }));
  const sp = G(a), sc = cuchara(sp, { empty: true }); P(sc.g, 'M-112,-12 C-70,-34 -40,-66 0,-66 C40,-64 70,-36 104,-26 C70,4 -60,14 -112,-12 Z', '#FFFDF6', { stroke: '#E2D8C4', 'stroke-width': 3 });
  const cs = cuchara(V.mid, { empty: true }); const sup = E(V.mid, 0, 122, 136, 26, '#FFFFFF', { opacity: 0 });
  const ond = L(V.inn, '', '#C6D3DA', 6, { filter: 'url(#b3)' }), okm = marca(a, true); rotulo(a, 285, 1310, 'leche fría', 50); const sg = rotulo(a, 285, 1368, 'sin grumos', 38, '#2C7A4B');
  const Z = cazo(b, 760, 930, .66), gr = RNG(12);
  const lumps = [...Array(17)].map(() => { const an = gr() * 6.283, q = Math.sqrt(gr()), x = Math.cos(an) * q * 235, y = 44 + Math.sin(an) * q * 52, w = 20 + gr() * 22, g = G(Z.inn); E(g, 3, 8, w, w * .55, '#A9A08D', { opacity: .7 }); P(g, `M${-w},0 C${-w},${-w * .8} ${-w * .3},${-w * .7} 0,${-w * .75} C${w * .5},${-w} ${w},${-w * .5} ${w},0 C${w * .8},${w * .6} ${-w * .7},${w * .6} ${-w},0 Z`, '#FFFAEC', { stroke: '#D8CDB5', 'stroke-width': 3 }); return { g, x, y, at: gr() }; });
  const nom = marca(b, false); rotulo(b, 760, 1310, 'leche caliente', 50); rotulo(b, 760, 1368, 'grumos', 38, '#C2341F');
  const half = o.at2;
  return (lt, D, t) => {
    const T2 = half || D * .55; appear(a, lt);
    const k = p(lt, .5, T2 * .4), fuera = p(lt, .5 + T2 * .4, .3);
    tr(sc.g, 318, 790 - 30 * fuera, 28 - 14 * eInOut(p(lt, .3, .5)), .6); vis(sp, 1 - fuera);
    pe.forEach((e, i) => { const q = pol[i], u = (t * 1.5 + q.ph) % 1; e.setAttribute('cx', f1(255 + q.x * (.5 + u * .5))); e.setAttribute('cy', f1(lerp(812, 972, u * u))); vis(e, k > 0 && !fuera ? 1 : 0); });
    const ba = t * 7, on = fuera > .3; vis(cs.g, on ? 1 : 0); cs.g.setAttribute('transform', `translate(${f1(Math.cos(ba) * 44)},${f1(96 + Math.sin(ba) * 10)}) rotate(-26) scale(.62)`); vis(sup, on ? .92 : 0);
    let d = ''; for (let q = 0; q < 9; q += .3) d += (d ? 'L' : 'M') + f1(Math.cos(q - ba) * q * 13) + ',' + f1(106 + Math.sin(q - ba) * q * 3); ond.setAttribute('d', d);
    sale(okm, 440, 850, lt, T2 * .8, .95); vis(sg, p(lt, T2 * .8, .25));
    const kb = p(lt, T2, .3); vis(b, kb * 2); b.setAttribute('transform', `translate(${f1((1 - eOut(kb)) * 80)},0)`);
    Z.set('#FFFFFF', t * .3, .25, 1, .9);
    lumps.forEach(q => { const z = p(lt, T2 + .3 + q.at * .7, .3); vis(q.g, z * 3); tr(q.g, q.x + Math.sin(t * 1.5 + q.at * 9) * 5, q.y - (1 - z) * 60, 0, lerp(.5, 1, z)); });
    sale(nom, 960, 850, lt, T2 + 1.1, .95);
  };
};
// el resto de la leche con azúcar y café; después, la maicena disuelta en hilo
ILL.calienta = (box, o) => {
  const svg = page(box, DEFS), root = G(svg), Z = cazo(root, 500, 1000, 1.05), r = RNG(8);
  const cae = [...Array(60)].map((_, i) => ({ e: i % 2 ? E(Z.mid, 0, 0, 5, 4, ['#4A2712', '#7A4A27', '#2C1408'][i % 3]) : mk('rect', { width: 7, height: 7, fill: '#FFFFFF', stroke: '#BFD0D8', 'stroke-width': 1 }, Z.mid), x: (r() - .5) * 230, ph: r(), i }));
  const hilo = P(root, '', '#FFFFFF', { stroke: '#D9E1E5', 'stroke-width': 3 }), jv = G(root), vs = vasoLeche(jv, 0, 0, .74); vs.g.firstChild.remove();
  P(vs.mid, 'M-136,108 C-20,100 90,40 147,4 L138,116 C100,146 -100,146 -136,108 Z', '#FFFFFF');
  return (lt, D, t) => {
    const T2 = o.at2 || D * .6; appear(root, lt);
    const m = eInOut(p(lt, .6, T2 - .8)), c0 = hexMix('#FFFFFF', '#C2905F', m), k2 = p(lt, T2 + .3, D - T2 - .3);
    Z.set(hexMix(c0, '#D6AC7D', k2), t * .7, .35 + .4 * m, .4 + .6 * m);
    cae.forEach(q => { const u = (t * 1.3 + q.ph) % 1, on = lt < T2 - .5 && lt > .2, x = q.x * (.6 + .4 * u), y = lerp(-250, 40, u * u); if (q.i % 2) { q.e.setAttribute('cx', f1(x)); q.e.setAttribute('cy', f1(y)); } else { q.e.setAttribute('x', f1(x)); q.e.setAttribute('y', f1(y)); } vis(q.e, on ? 1 : 0); });
    const e = eOut(p(lt, T2 - .15, .45)); vis(jv, e * 2); tr(jv, lerp(225, 300, e), 780, lerp(10, 72, e), 1);
    // el labio del vaso inclinado y el hilo que cae al cazo
    const an = 72 * Math.PI / 180, sx = 300 + Math.cos(an) * 111 + 4, sy = 780 + Math.sin(an) * 111, on = p(lt, T2 + .25, .25), ey = lerp(sy, 1046, on), wb = Math.sin(t * 9) * 2;
    hilo.setAttribute('d', on ? `M${f1(sx - 12)},${f1(sy - 14)} C${f1(sx + 30)},${f1(sy - 14)} ${f1(sx + 50)},${f1(sy + 20)} ${f1(sx + 50 + wb)},${f1(Math.max(sy + 24, ey))} L${f1(sx + 34 + wb)},${f1(Math.max(sy + 24, ey))} C${f1(sx + 34)},${f1(sy + 30)} ${f1(sx + 20)},${f1(sy + 8)} ${f1(sx - 8)},${f1(sy + 6)} Z` : '');
  };
};
// remover sin parar: las varillas giran y el surco se va marcando
ILL.remueve = (box, o) => {
  const svg = page(box, DEFS), root = G(svg), Z = cazo(root, 500, 1000, 1.05), c = G(Z.mid), w = varillas(c);
  const ola = E(Z.mid, 0, 0, 74, 20, '#E3BE92', { opacity: .95 }), ol2 = L(Z.mid, '', '#FFF1DA', 7, { filter: 'url(#b3)' });
  // segundo plano: apartado del fuego, la cuchara enseña lo que ha espesado
  const dos = tarjeta(svg, 672, 730), Z2 = cazo(dos, 500, 1130, 1.3), cu = cuchara(dos, { dust: false }), mar = mk('rect', { x: 60, y: 672, width: 960, height: 730, rx: 46, fill: 'none', stroke: '#FFFFFF', 'stroke-width': 8 }, svg);
  return (lt, D, t) => {
    const T2 = o.at2 || D * .55, z = lt >= T2; vis(dos, z); vis(mar, z);
    if (z) { const u = eOut(p(lt, T2, 1.3)); vis(root, 0); Z2.set('#DDB586', .4, .8, 1); tr(cu.g, 480 + Math.sin(t * 1.7) * 6, 1085 - 150 * u + Math.sin(t * 2.2) * 5, -4 - 6 * u, 1.45); cu.live(clamp(u * .5 + p(lt, T2 + .8, 2.4) * .6)); return; }
    appear(root, lt); const k = eInOut(p(lt, .2, D * .7)), a = t * 5.2, x = Math.cos(a) * 140, y = 56 + Math.sin(a) * 32;
    Z.set(hexMix('#CFA071', '#DDB586', k), t * 1.5, .5 + .5 * k, 1, 1);
    tr(w, x, y, 9 + Math.cos(a) * 7, .78); ola.setAttribute('cx', f1(x)); ola.setAttribute('cy', f1(y - 4)); ola.setAttribute('ry', f1(14 + 10 * k)); ol2.setAttribute('d', `M${f1(x - 66)},${f1(y - 6)} q66,${f1(20 + 14 * k)} 132,0`);
  };
};
// nevera: cuatro vasitos y el reloj de 2 h
ILL.nevera = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  mk('rect', { x: 96, y: 580, width: 888, height: 830, rx: 54, fill: '#F6FAFC', stroke: '#6E97A8', 'stroke-width': 6 }, root);
  mk('rect', { x: 136, y: 620, width: 808, height: 750, rx: 34, fill: '#CDE5EF' }, root); E(root, 540, 700, 330, 110, '#FFFFFF', { opacity: .9, filter: 'url(#b18)' });
  mk('rect', { x: 430, y: 634, width: 220, height: 16, rx: 8, fill: '#FFFFFF' }, root);
  const balda = y => { mk('rect', { x: 136, y, width: 808, height: 20, fill: '#FFFFFF', opacity: .92 }, root); mk('rect', { x: 136, y: y + 20, width: 808, height: 7, fill: '#7FAABB', opacity: .7 }, root); };
  balda(972); balda(1322);
  const vs = [[330, 790], [750, 790], [330, 1140], [750, 1140]].map((q, i) => { const g = G(root); vaso(g, q[0], q[1], .37, { plate: false, hole: false, seed: 11 + i * 7 }); return g; });
  const niebla = [0, 1, 2, 3].map(i => E(root, 0, 0, 150, 26, '#FFFFFF', { filter: 'url(#b18)' }));
  const rel = G(svg); E(rel, 5, 9, 124, 124, 'rgba(40,66,80,.4)', { filter: 'url(#b8)' }); E(rel, 0, 0, 122, 122, '#FFFBF3', { stroke: '#2E1A10', 'stroke-width': 9 });
  const arco = mk('circle', { r: 100, fill: 'none', stroke: '#A8431F', 'stroke-width': 17, 'stroke-linecap': 'round', transform: 'rotate(-90)', 'stroke-dasharray': '628.3', 'stroke-dashoffset': 628.3 }, rel); rotulo(rel, 0, 27, '2 h', 78);
  return (lt, D, t) => {
    appear(root, lt);
    vs.forEach((g, i) => { const k = p(lt, .15 + i * .22, .4); vis(g, k * 3); g.setAttribute('transform', `translate(0,${f1((eBack(k) - 1) * 90)})`); });
    niebla.forEach((e, i) => { const u = (t * .12 + i * .25) % 1; e.setAttribute('cx', f1(lerp(260, 820, u))); e.setAttribute('cy', i % 2 ? 1310 : 960); vis(e, Math.sin(u * Math.PI) * .75); });
    sale(rel, 540, 1000, lt, D * .38); arco.setAttribute('stroke-dashoffset', f1(628.3 * (1 - eInOut(p(lt, D * .42, D * .42)))));
  };
};
// los dibujos siguen a la voz: cada cosa aparece cuando se nombra
R.scenes.forEach(s => {
  if (!s.words || !s.words.length || !s.illus) return;
  const w = s.words.map(x => x.w.toLowerCase().replace(/[^a-záéíóúñ]/g, '')), at = (q, n = 0) => { let i = -1; for (let k = 0; k <= n; k++) i = w.indexOf(q, i + 1); return i < 0 ? null : s.words[i].start - s.start; };
  if (s.type === 'ingr') { const a = [.05, at('tres') - .1, at('tres', 1) - .1, at('dos') - .1]; s.illus.ats = a; s._at = a; }
  if (s.illus.type === 'truco') s.illus.at2 = at('si');
  if (s.illus.type === 'remueve') s.illus.at2 = at('apártalo') - .1;
  if (s.illus.type === 'calienta') s.illus.at2 = at('añade');
});
