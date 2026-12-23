// Albóndigas en salsa (n26, clásico) — ilustraciones, escenas y fondo propios.
// Se ejecuta dentro de engine.html (helpers: mk, div, pop, p, lerp, eBack, eOut, eInOut, clamp, rnd, hexMix, steamD, md, chipHTML, ILL, SCENES…).
// Todo se dibuja en coordenadas de página (1080×1920). En los pasos, las ilustraciones quedan entre y≈700
// (debajo de títulos y chips) e y≈1400 (encima de los subtítulos). Nada animado cruza un texto, y lo que no se
// usa se oculta con opacidad 0 dentro del cuadro: nunca se aparca nada fuera de él.

const f1 = n => (+n).toFixed(1);
const page = (box, defs = '') => {
  box.innerHTML = `<svg viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden"><defs>${defs}</defs></svg>`;
  return box.firstChild;
};
const G = (parent, attrs = {}) => mk('g', attrs, parent);
const appear = (g, lt, instant) => {
  if (instant) { g.setAttribute('opacity', 1); g.removeAttribute('transform'); return; }
  g.setAttribute('opacity', f1(clamp(p(lt, 0, .25))));
  g.setAttribute('transform', `translate(0,${f1((1 - eBack(p(lt, 0, .55))) * 70)})`);
};
const vis = (el, on) => el.setAttribute('opacity', on > 0 ? f1(Math.min(1, on)) : 0);
const zoomT = (g, cx, cy, s) => g.setAttribute('transform', `translate(${cx},${cy}) scale(${(Math.round(s * 1000) / 1000)}) translate(${-cx},${-cy})`);
const estrella = 'M0,-22 L5,-5 L22,0 L5,5 L0,22 L-5,5 L-22,0 L-5,-5Z';

// ---- colores ----
const K = {
  barro: '#B4562A', barroDk: '#7A3214', barroLt: '#DB8550', glaze: '#5E2410',
  salsa: '#C9772E', salsaDk: '#97501A', salsaLt: '#EDAA55', oil: '#F7C866',
  carrot: '#F2801F', carrotDk: '#C0560F', onion: '#F4E6C2', onionDk: '#D8BE86', garlic: '#F8F1DC', parsley: '#3F8B2C',
  crust: '#A65A24', crustDk: '#6A3212', crustLt: '#E3A05C',
  meat: '#A9694A', meatLt: '#C98D6B', meatDk: '#7A3518', crumb: '#F3D2A2',
  raw: '#D27C76', rawDk: '#A8534F', rawLt: '#EDA7A0', flour: '#EFE3CB', flourDk: '#CDBB98',
  beef: '#B23C34', beefDk: '#7E2621', pork: '#E7A29A', porkDk: '#C27E76', fat: '#FFF1E6',
  milk: '#F6F3EA', bread: '#FBF1D8', breadDk: '#E3CFA2', wine: '#F2E39A',
  steel: '#c9cfd5', wood: '#C8935A', woodDk: '#8F5E2E', cream: '#FFF3E3'
};
const DEFS = `
<radialGradient id="gGloss" cx=".35" cy=".3" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<linearGradient id="gBarro" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6E2C10"/><stop offset=".28" stop-color="#C3622F"/><stop offset=".5" stop-color="#D98250"/><stop offset=".75" stop-color="#A84E22"/><stop offset="1" stop-color="#5E240C"/></linearGradient>
<radialGradient id="gSalsa" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#E39A47"/><stop offset=".6" stop-color="#C46F28"/><stop offset="1" stop-color="#8E4716"/></radialGradient>
<radialGradient id="gMeat" cx=".5" cy=".5" r=".55"><stop offset="0" stop-color="#E8A47C"/><stop offset=".5" stop-color="#C97E55"/><stop offset="1" stop-color="#9E5434"/></radialGradient>
<radialGradient id="gMilk" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E5E0D2"/></radialGradient>
<radialGradient id="gOilPan" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#5a4a2a"/><stop offset=".7" stop-color="#3a3020"/><stop offset="1" stop-color="#22201a"/></radialGradient>
<linearGradient id="gSteel" x1="0" x2="1"><stop offset="0" stop-color="#6f767d"/><stop offset=".3" stop-color="#c9cfd5"/><stop offset=".55" stop-color="#f2f4f6"/><stop offset="1" stop-color="#7d848b"/></linearGradient>
<radialGradient id="gSpoon" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#cfd5db"/><stop offset="1" stop-color="#7d848b"/></radialGradient>
<linearGradient id="gWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D9A56B"/><stop offset="1" stop-color="#A9743F"/></linearGradient>
<linearGradient id="gGlass" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".30"/><stop offset=".2" stop-color="#fff" stop-opacity=".08"/><stop offset=".8" stop-color="#fff" stop-opacity=".04"/><stop offset="1" stop-color="#fff" stop-opacity=".25"/></linearGradient>
<radialGradient id="gBowl" cx=".5" cy=".3" r=".8"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#C9D1D9"/></radialGradient>
<radialGradient id="gCrust" cx=".5" cy=".5" r=".5"><stop offset=".7" stop-color="#E0A15F"/><stop offset="1" stop-color="#8E4A1C"/></radialGradient>`;

// ---- fondo: motas de vapor muy tenues que suben, siempre dentro del cuadro y detrás de todo ----
(() => {
  const DECO = document.getElementById('deco');
  const vv = [...Array(9)].map(() => { const r = 30 + rnd() * 40; return { d: div('mota', null, `width:${r * 2}px;height:${r * 2}px`, DECO), x: 170 + rnd() * 740, r, v: 22 + rnd() * 18, ph: rnd() * 2000 }; });
  window.ON_RENDER = t => {
    for (const b of vv) {
      const k = ((t * b.v + b.ph) % 1200) / 1200, y = lerp(1560, 340, k);
      b.d.style.transform = `translate(${f1(b.x - b.r + Math.sin(t * .5 + b.ph) * 30)}px,${f1(y - b.r)}px)`;
      b.d.style.opacity = f1(Math.sin(Math.PI * k));
    }
  };
})();

// ---- escenas propias ----
SCENES.gancho = ({ s, add }) => {
  add(s.badge, 'rn', '', { instant: true });
  add(md(s.title), 'c title hk', 'top:296px;padding:0 30px', { instant: true });
  add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1540px', { instant: true });
};
SCENES.giro = ({ s, add }) => {
  add(md(s.title), 'c title gr', 'top:250px;padding:0 40px', { at: 0, dy: 40, scale: .85 });
};
SCENES.cierre = ({ s, add, anims }) => {
  add(md(s.title), 'c title', 'top:262px;padding:0 50px;font-size:108px', { at: .05, dy: 60 });
  const cw = add('', 'chips', 'left:50px;right:50px;top:530px', { at: 0, raw: true });
  const ch = div('chip cta', chipHTML(s.chip), null, cw); anims.push([ch, { at: .3, scale: .6, dy: 20 }]);
};

// ================= piezas =================
// ALBÓNDIGA entera con volumen: base, luz, costra enharinada con motas, brillo de salsa por encima.
// col: [base, luz, sombra]; o.glaze: velo de salsa por arriba; devuelve el grupo y un setter de color.
function bola(parent, x, y, r, o = {}) {
  const g = G(parent, { transform: `translate(${f1(x)},${f1(y)})` });
  const col = o.col || [K.crust, K.crustLt, K.crustDk];
  if (!o.noShadow) mk('ellipse', { cx: 0, cy: f1(r * .82), rx: f1(r * .95), ry: f1(r * .28), fill: 'rgba(0,0,0,.3)' }, g);
  const base = mk('circle', { cx: 0, cy: 0, r: f1(r), fill: col[0] }, g);
  const shade = mk('path', { d: `M${f1(-r)},0 A${f1(r)},${f1(r)} 0 0 0 ${f1(r)},0 A${f1(r)},${f1(r * .55)} 0 0 1 ${f1(-r)},0Z`, fill: col[2], opacity: .55 }, g);
  const lite = mk('circle', { cx: f1(-r * .22), cy: f1(-r * .25), r: f1(r * .62), fill: col[1], opacity: .7 }, g);
  const sp = G(g);
  for (let i = 0; i < 16; i++) { const a = rnd() * 6.283, rr = Math.sqrt(rnd()) * r * .85; mk('circle', { cx: f1(Math.cos(a) * rr), cy: f1(Math.sin(a) * rr), r: f1(r * (.04 + rnd() * .05)), fill: i % 3 ? col[2] : col[1], opacity: .55 }, sp); }
  let glz = null;
  if (o.glaze) glz = mk('path', { d: `M${f1(-r * .9)},${f1(-r * .2)} C${f1(-r * .7)},${f1(-r * 1.05)} ${f1(r * .7)},${f1(-r * 1.05)} ${f1(r * .9)},${f1(-r * .2)} C${f1(r * .5)},${f1(-r * .45)} ${f1(-r * .4)},${f1(-r * .1)} ${f1(-r * .9)},${f1(-r * .2)}Z`, fill: K.salsa, opacity: .55 }, g);
  const gl = mk('ellipse', { cx: f1(-r * .35), cy: f1(-r * .45), rx: f1(r * .32), ry: f1(r * .18), fill: 'url(#gGloss)', opacity: .9, transform: `rotate(-25 ${f1(-r * .35)} ${f1(-r * .45)})` }, g);
  if (o.parsley) for (let i = 0; i < 3; i++) hoja(g, (rnd() - .5) * r, -r * (.55 + rnd() * .3), r * .2);
  return { g, set: (c, k = 1) => { base.setAttribute('fill', c[0]); lite.setAttribute('fill', c[1]); shade.setAttribute('fill', c[2]); sp.querySelectorAll('circle').forEach((e, i) => e.setAttribute('fill', i % 3 ? c[2] : c[1])); } };
}
const colMix = (a, b, k) => a.map((c, i) => hexMix(c, b[i], clamp(k)));
const RAW = [K.raw, K.rawLt, K.rawDk], FLOUR = [K.flour, '#FFF8EA', K.flourDk], GOLD = [K.crust, K.crustLt, K.crustDk];

// CARA del corte: costra dorada en el borde, carne jugosa con miga, perejil y gotas de jugo que brillan.
function cara(parent, cx, cy, rx, ry, o = {}) {
  const g = G(parent);
  mk('ellipse', { cx: f1(cx), cy: f1(cy), rx: f1(rx), ry: f1(ry), fill: '#5A2608' }, g);
  mk('ellipse', { cx: f1(cx), cy: f1(cy), rx: f1(rx * .9), ry: f1(ry * .93), fill: o.raw ? K.raw : 'url(#gMeat)' }, g);
  if (o.raw) mk('ellipse', { cx: f1(cx), cy: f1(cy), rx: f1(rx * .9), ry: f1(ry * .93), fill: 'none', stroke: K.crust, 'stroke-width': f1(rx * .14) }, g);
  const n = o.dense ? 8 : 16;
  for (let i = 0; i < n; i++) {
    const a = rnd() * 6.283, rr = Math.sqrt(rnd()) * .78;
    const x = cx + Math.cos(a) * rr * rx, y = cy + Math.sin(a) * rr * ry;
    const kind = i % 5;
    if (o.dense) mk('circle', { cx: f1(x), cy: f1(y), r: f1(rx * .05), fill: K.meatDk, opacity: .6 }, g);
    else if (kind === 0) hoja(g, x, y, rx * .14);
    else if (kind < 3) mk('ellipse', { cx: f1(x), cy: f1(y), rx: f1(rx * (.05 + rnd() * .05)), ry: f1(ry * (.025 + rnd() * .02)), fill: K.crumb, opacity: .55 }, g);
    else mk('circle', { cx: f1(x), cy: f1(y), r: f1(rx * (.03 + rnd() * .04)), fill: K.meatDk, opacity: .7 }, g);
  }
  if (!o.dense) {
    // poros con jugo (la miga mojada que guarda la humedad)
    for (let i = 0; i < 7; i++) { const a = rnd() * 6.283, rr = Math.sqrt(rnd()) * .6; const x = cx + Math.cos(a) * rr * rx, y = cy + Math.sin(a) * rr * ry; mk('circle', { cx: f1(x), cy: f1(y), r: f1(rx * .035), fill: '#fff', opacity: .8 }, g); }
    mk('ellipse', { cx: f1(cx - rx * .2), cy: f1(cy - ry * .38), rx: f1(rx * .3), ry: f1(ry * .14), fill: '#fff', opacity: .35, transform: `rotate(-12 ${f1(cx - rx * .2)} ${f1(cy - ry * .38)})` }, g);
    [[.15, .25], [-.2, .45], [.05, .65]].forEach(([a, b]) => { mk('ellipse', { cx: f1(cx + rx * a), cy: f1(cy + ry * b), rx: f1(rx * .07), ry: f1(rx * .1), fill: '#F7C866', opacity: .9 }, g); mk('circle', { cx: f1(cx + rx * (a - .02)), cy: f1(cy + ry * b - rx * .03), r: f1(rx * .025), fill: '#fff' }, g); });
  }
  if (!o.dense) for (let i = 0; i < 70; i++) { const a = rnd() * 6.283, rr = Math.sqrt(rnd()) * .85; mk('circle', { cx: f1(cx + Math.cos(a) * rr * rx), cy: f1(cy + Math.sin(a) * rr * ry), r: f1(rx * (.018 + rnd() * .02)), fill: i % 3 ? '#8A4020' : '#F4BC92', opacity: .6 }, g); }
  return g;
}
// ALBÓNDIGA PARTIDA en dos mitades que se abren como un libro: se ven las dos caras del corte.
function partida(parent, r, o = {}) {
  const g = G(parent), L = G(g), Rr = G(g);
  const half = (par, side) => {
    const s = side; // -1 izquierda, 1 derecha
    mk('ellipse', { cx: f1(s * r * .1), cy: f1(r * .82), rx: f1(r * .7), ry: f1(r * .24), fill: 'rgba(0,0,0,.3)' }, par);
    mk('path', { d: `M0,${f1(-r)} A${f1(r)},${f1(r)} 0 0 ${s < 0 ? 0 : 1} 0,${f1(r)}Z`, fill: '#8E4A1E', stroke: '#4E2208', 'stroke-width': f1(r * .04) }, par);
    mk('path', { d: `M0,${f1(-r * .96)} A${f1(r * .96)},${f1(r * .96)} 0 0 ${s < 0 ? 0 : 1} 0,${f1(r * .96)}Z`, fill: K.crust }, par);
    mk('path', { d: `M0,${f1(-r * .9)} A${f1(r * .8)},${f1(r * .85)} 0 0 ${s < 0 ? 0 : 1} 0,${f1(r * .6)}Z`, fill: K.crustLt, opacity: .55, transform: `translate(${f1(s * r * .05)},0)` }, par);
    mk('path', { d: `M0,${f1(r * .2)} A${f1(r)},${f1(r * .8)} 0 0 ${s < 0 ? 0 : 1} 0,${f1(r)} Z`, fill: K.crustDk, opacity: .5 }, par);
    for (let i = 0; i < 8; i++) { const a = (s < 0 ? Math.PI : 0) + (rnd() - .5) * 2.6, rr = (.35 + rnd() * .5) * r; mk('circle', { cx: f1(Math.cos(a) * rr), cy: f1(Math.sin(a) * rr), r: f1(r * .05), fill: i % 2 ? K.crustDk : K.crustLt, opacity: .6 }, par); }
    mk('path', { d: `M${f1(s * r * .1)},${f1(-r * .95)} C${f1(s * r * .7)},${f1(-r * 1.02)} ${f1(s * r * .95)},${f1(-r * .4)} ${f1(s * r * .96)},${f1(-r * .1)} C${f1(s * r * .6)},${f1(-r * .45)} ${f1(s * r * .3)},${f1(-r * .6)} ${f1(s * r * .1)},${f1(-r * .95)}Z`, fill: K.salsa, opacity: .6 }, par);
    mk('ellipse', { cx: f1(s * r * .55), cy: f1(-r * .55), rx: f1(r * .2), ry: f1(r * .1), fill: 'url(#gGloss)', opacity: .9 }, par);
    cara(par, s * r * .1, 0, r * .44, r * .93, o);
  };
  half(L, -1); half(Rr, 1);
  return { g, L, R: Rr, open: (sep, tilt = 0) => { L.setAttribute('transform', `translate(${f1(-sep)},0) rotate(${f1(-tilt)})`); Rr.setAttribute('transform', `translate(${f1(sep)},0) rotate(${f1(tilt)})`); } };
}
const hoja = (parent, x, y, s) => mk('path', { d: `M${f1(x)},${f1(y)} q${f1(s * .5)},${f1(-s * .6)} ${f1(s)},0 q${f1(-s * .5)},${f1(s * .6)} ${f1(-s)},0Z`, fill: K.parsley, transform: `rotate(${f1(rnd() * 180)} ${f1(x)} ${f1(y)})` }, parent);
const dado = (parent, x, y, s, c, cd, rot = 0) => {
  const g = G(parent, { transform: `translate(${f1(x)},${f1(y)}) rotate(${f1(rot)})` });
  mk('rect', { x: f1(-s / 2), y: f1(-s / 2 + s * .3), width: f1(s), height: f1(s * .8), rx: f1(s * .2), fill: cd }, g);
  mk('rect', { x: f1(-s / 2), y: f1(-s / 2), width: f1(s), height: f1(s * .8), rx: f1(s * .2), fill: c }, g);
  mk('rect', { x: f1(-s * .3), y: f1(-s * .36), width: f1(s * .28), height: f1(s * .13), rx: f1(s * .06), fill: '#fff', opacity: .5 }, g);
  return g;
};

// CAZUELA DE BARRO en tres cuartos, con asas; capas: back (cuerpo e interior), food (contenido), front (labio delantero)
function cazuelaB(parent, cx, cy, RX, RY, Hh, surfCol = 'url(#gSalsa)', asas = true) {
  const back = G(parent), food = G(parent), front = G(parent);
  mk('ellipse', { cx, cy: cy + Hh + 16, rx: RX * .85, ry: RY * .42, fill: 'rgba(0,0,0,.45)' }, back);
  // asas
  if (asas) [-1, 1].forEach(s => { mk('path', { d: `M${cx + s * (RX - 20)},${cy - 6} q${s * 44},${-6} ${s * 50},${28} q${-s * 4},${24} ${-s * 46},${20}Z`, fill: K.barroDk }, back); mk('path', { d: `M${cx + s * (RX - 6)},${cy + 2} q${s * 28},${-2} ${s * 32},${18} q${-s * 4},${12} ${-s * 30},${10}Z`, fill: '#2a1206', opacity: .5 }, back); });
  mk('path', { d: `M${cx - RX},${cy} C${cx - RX},${cy + Hh * .95} ${cx - RX * .55},${cy + Hh} ${cx},${cy + Hh} C${cx + RX * .55},${cy + Hh} ${cx + RX},${cy + Hh * .95} ${cx + RX},${cy}Z`, fill: 'url(#gBarro)' }, back);
  mk('ellipse', { cx, cy, rx: RX, ry: RY, fill: K.barroLt }, back);
  mk('ellipse', { cx, cy: cy + 6, rx: RX - 20, ry: RY - 16, fill: K.glaze }, back);
  const surf = mk('ellipse', { cx, cy: cy + 20, rx: RX - 30, ry: RY - 32, fill: surfCol }, back);
  // labio delantero
  mk('path', { d: `M${cx - RX},${cy} A${RX},${RY} 0 0 0 ${cx + RX},${cy} C${cx + RX},${cy + Hh * .95} ${cx + RX * .55},${cy + Hh} ${cx},${cy + Hh} C${cx - RX * .55},${cy + Hh} ${cx - RX},${cy + Hh * .95} ${cx - RX},${cy}Z`, fill: 'url(#gBarro)' }, front);
  mk('path', { d: `M${cx - RX},${cy} A${RX},${RY} 0 0 0 ${cx + RX},${cy}`, fill: 'none', stroke: K.barroLt, 'stroke-width': 12 }, front);
  mk('path', { d: `M${cx - RX * .8},${cy + Hh * .35} C${cx - RX * .72},${cy + Hh * .62} ${cx - RX * .52},${cy + Hh * .78} ${cx - RX * .3},${cy + Hh * .85}`, fill: 'none', stroke: '#FFD3A8', 'stroke-width': 12, 'stroke-linecap': 'round', opacity: .45 }, front);
  return { back, food, front, surf };
}
// tropezones de la salsa (zanahoria, cebolla, perejil, ojos de aceite) dentro de un óvalo
function tropezones(parent, cx, cy, RX, RY, n = 1) {
  const g = G(parent);
  for (let i = 0; i < 26 * n; i++) { const a = rnd() * 6.283, rr = Math.sqrt(rnd()) * .9; const x = cx + Math.cos(a) * rr * RX, y = cy + Math.sin(a) * rr * RY; const k = i % 4;
    if (k === 0) dado(g, x, y, 16 + rnd() * 6, K.carrot, K.carrotDk, rnd() * 60);
    else if (k === 1) mk('ellipse', { cx: f1(x), cy: f1(y), rx: 12, ry: 6, fill: K.onionDk, opacity: .7 }, g);
    else if (k === 2) hoja(g, x, y, 14);
    else mk('ellipse', { cx: f1(x), cy: f1(y), rx: f1(8 + rnd() * 8), ry: f1(4 + rnd() * 4), fill: K.oil, opacity: .55 }, g); }
  return g;
}
// burbujas que nacen y revientan sobre la superficie
function burbujas(parent, cx, cy, RX, RY, n = 8) {
  const bb = [...Array(n)].map(() => { const a = rnd() * 6.283, rr = Math.sqrt(rnd()) * .85; return { e: mk('circle', { fill: 'none', stroke: '#FFD9A0', 'stroke-width': 3 }, parent), x: cx + Math.cos(a) * rr * RX, y: cy + Math.sin(a) * rr * RY, ph: rnd(), sp: .7 + rnd() * .6 }; });
  return (t, on = 1) => bb.forEach(b => { const k = (t * b.sp + b.ph) % 1; b.e.setAttribute('cx', f1(b.x)); b.e.setAttribute('cy', f1(b.y)); b.e.setAttribute('r', f1(4 + k * 14)); b.e.setAttribute('opacity', f1(on * (k < .85 ? .7 : (1 - k) * 4))); });
}
// vapor
function vapor(parent, xs, base, h = 260, w0 = 14) {
  const st = xs.map(() => mk('path', { fill: 'none', stroke: '#FFF3E3', 'stroke-linecap': 'round' }, parent));
  return (t, on = 1) => st.forEach((pp, i) => { pp.setAttribute('d', steamD(xs[i], base, i, t, h)); pp.setAttribute('opacity', f1(on * (.13 + .07 * Math.sin(t * 1.3 + i)))); pp.setAttribute('stroke-width', w0 + i * 4); });
}
// CUCHARA metálica en tres cuartos: cazo ovalado y mango hacia arriba a la derecha
function cuchara(parent, s = 1) {
  const g = G(parent), hand = G(g), bowl = G(g), load = G(g);
  hand.innerHTML = `<path d="M70,-18 C120,-80 160,-150 190,-220" stroke="#7d848b" stroke-width="${26 * s}" stroke-linecap="round" fill="none"/><path d="M70,-18 C120,-80 160,-150 190,-220" stroke="url(#gSteel)" stroke-width="${18 * s}" stroke-linecap="round" fill="none"/>`;
  mk('ellipse', { cx: 0, cy: 6, rx: 116 * s, ry: 62 * s, fill: '#6f767d' }, bowl);
  mk('ellipse', { cx: 0, cy: 0, rx: 112 * s, ry: 56 * s, fill: 'url(#gSpoon)' }, bowl);
  mk('ellipse', { cx: 0, cy: 6, rx: 94 * s, ry: 42 * s, fill: K.salsa, opacity: .9 }, bowl);
  return { g, load };
}
// CUCHARA DE PALO
function palo(parent) {
  const g = G(parent);
  g.innerHTML = `<path d="M0,0 L170,-300" stroke="${K.woodDk}" stroke-width="30" stroke-linecap="round"/><path d="M0,0 L170,-300" stroke="${K.wood}" stroke-width="20" stroke-linecap="round"/><ellipse cx="-10" cy="16" rx="44" ry="30" fill="${K.wood}" stroke="${K.woodDk}" stroke-width="6" transform="rotate(-60 -10 16)"/>`;
  return g;
}
const reloj = (parent, x, y, r) => {
  const g = G(parent);
  mk('circle', { cx: x, cy: y, r: r + 14, fill: '#FFF3E3', stroke: '#C2551F', 'stroke-width': 10 }, g);
  mk('rect', { x: x - 22, y: y - r - 44, width: 44, height: 26, rx: 8, fill: '#C2551F' }, g);
  const arc = mk('path', { fill: 'rgba(194,85,31,.25)' }, g);
  const hand = mk('path', { stroke: '#12302c', 'stroke-width': 10, 'stroke-linecap': 'round' }, g);
  mk('circle', { cx: x, cy: y, r: 12, fill: '#12302c' }, g);
  const tx = mk('text', { x, y: y + r + 86, 'text-anchor': 'middle', 'font-family': 'Inter', 'font-weight': 800, 'font-size': 60, fill: '#FFF3E3' }, g);
  return { g, set: (k, label) => {
    const a = -Math.PI / 2 + k * 2 * Math.PI, ex = x + Math.cos(a) * r * .8, ey = y + Math.sin(a) * r * .8;
    arc.setAttribute('d', k <= 0 ? '' : k >= .999 ? `M${x - r},${y} A${r},${r} 0 1 1 ${x + r},${y} A${r},${r} 0 1 1 ${x - r},${y}Z` : `M${x},${y} L${x},${y - r} A${r},${r} 0 ${k > .5 ? 1 : 0} 1 ${f1(x + Math.cos(a) * r)},${f1(y + Math.sin(a) * r)}Z`);
    hand.setAttribute('d', `M${x},${y} L${f1(ex)},${f1(ey)}`); tx.textContent = label;
  } };
};
const marca = (parent, ok) => {
  const g = G(parent), in_ = G(g);
  mk('circle', { cx: 0, cy: 0, r: 56, fill: ok ? '#3E9B35' : '#D8352A', stroke: '#FFF3E3', 'stroke-width': 8 }, in_);
  mk('path', { d: ok ? 'M-24,2 L-6,20 L26,-16' : 'M-20,-20 L20,20 M20,-20 L-20,20', stroke: '#fff', 'stroke-width': 14, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' }, in_);
  return { g, show: (x, y, k) => { vis(g, k > 0 ? 1 : 0); g.setAttribute('transform', `translate(${x},${y}) scale(${f1(Math.max(.01, eBack(clamp(k))))})`); } };
};
// llamitas bajo el fuego (intensidad k)
function fuego(parent, cx, y, w) {
  const fl = [...Array(7)].map((_, i) => mk('path', { fill: i % 2 ? '#5AA7FF' : '#2F6FE0', opacity: .9 }, parent));
  return (t, k) => fl.forEach((e, i) => { const x = cx - w / 2 + i * w / 6, h = (18 + 10 * Math.sin(t * 9 + i * 2)) * (.5 + k); e.setAttribute('d', `M${f1(x - 10)},${y} Q${f1(x)},${f1(y - h * 1.6)} ${f1(x + 10)},${y}Z`); vis(e, k > 0 ? .9 : 0); });
}

// ================= ILUSTRACIONES =================
// CAZUELA DE ALBÓNDIGAS: gancho (la cuchara parte una albóndiga y se ve el interior), giro (primer plano) y cierre.
ILL.cazuela = (box, o) => {
  const m = o.mode, hook = m === 'hook', giro = m === 'giro', fin = m === 'fin';
  const svg = page(box, DEFS);
  const cx = 540, cy = fin ? 1130 : 1150, RX = fin ? 430 : 448, RY = fin ? 158 : 168, Hh = fin ? 230 : 240;
  const root = G(svg), zoom = G(root);
  const cpid = 'cl' + (++uid), cp = mk('clipPath', { id: cpid }, svg.querySelector('defs'));
  const fr = giro ? [70, 700, 940, 760] : [60, 610, 960, 880];
  mk('rect', { x: fr[0], y: fr[1], width: fr[2], height: fr[3], rx: 48 }, cp);
  const frame = mk('rect', { x: fr[0], y: fr[1], width: fr[2], height: fr[3], rx: 48, fill: 'none', stroke: 'rgba(255,243,227,.85)', 'stroke-width': 6 }, svg);
  const C = cazuelaB(zoom, cx, cy, RX, RY, Hh, 'url(#gSalsa)', fin);
  tropezones(C.food, cx, cy + 20, RX - 60, RY - 50, 1);
  const bub = burbujas(C.food, cx, cy + 20, RX - 70, RY - 55, 9);
  // albóndigas: fila de atrás, medio y delante; la del centro delante va partida
  const balls = G(C.food);
  const pos = [[290, -100, 78], [450, -118, 80], [620, -115, 80], [790, -95, 76], [180, -15, 80], [890, -5, 78], [215, 75, 74], [860, 80, 74]];
  pos.forEach(([x, dy, r]) => { const b = bola(balls, x, cy + dy - r * .45, r, { glaze: true, parsley: rnd() < .6 }); mk('ellipse', { cx: x, cy: f1(cy + dy + r * .3), rx: f1(r * 1.05), ry: f1(r * .32), fill: K.salsa, opacity: .95 }, balls); });
  const PX = 530, PY = cy + 40, PR = fin ? 130 : 185;
  const pa = partida(C.food, PR); pa.g.setAttribute('transform', `translate(${PX},${PY - PR * .35})`);
  const men = mk('ellipse', { cx: PX, cy: f1(PY + PR * .42), rx: f1(PR * 1.6), ry: f1(PR * .34), fill: K.salsa, opacity: .97 }, C.food);
  // perejil por encima
  const pj = G(C.food); for (let i = 0; i < 40; i++) { const a = rnd() * 6.283, rr = Math.sqrt(rnd()) * .9; hoja(pj, cx + Math.cos(a) * rr * (RX - 70), cy + 10 + Math.sin(a) * rr * (RY - 50) - 40, 14); }
  // vapor saliendo del corte y de la cazuela
  const stG = G(zoom), stCut = vapor(stG, [PX - 30, PX + 10, PX + 45], PY - PR * 1.2, 300, 12), stPot = vapor(stG, [300, 780], cy - 120, 320, 16);
  // cuchara
  const sp = cuchara(G(zoom), 1.05);
  const drops = [0, 1, 2].map(() => mk('ellipse', { rx: 8, ry: 13, fill: K.salsa }, zoom));
  // pan para mojar (cierre)
  const panG = G(zoom);
  if (fin) { panG.innerHTML = `<g transform="translate(860,1260) rotate(-18)"><path d="M-120,-60 C-120,-120 120,-120 120,-60 L110,70 L-110,70Z" fill="#8F5A28"/><path d="M-104,-50 C-104,-96 104,-96 104,-50 L96,58 L-96,58Z" fill="#F4E1BA"/>${[...Array(14)].map(() => `<circle cx="${f1((rnd() - .5) * 170)}" cy="${f1((rnd() - .3) * 110)}" r="${f1(4 + rnd() * 5)}" fill="#D9BE88"/>`).join('')}<path d="M-96,30 C-40,44 40,40 96,26 L96,58 L-96,58Z" fill="${K.salsa}" opacity=".9"/></g>`; }
  const spk = [[150, cy - 330], [930, cy - 300], [970, cy + 60], [110, cy + 70]].map(([x, y]) => ({ g: mk('path', { d: estrella, fill: '#FFF0D0' }, G(root)), x, y }));
  return (lt, D, t) => {
    const close = (hook && lt >= 1.3) || giro;
    vis(frame, close ? 1 : 0);
    if (close) {
      root.setAttribute('clip-path', `url(#${cpid})`);
      const zs = giro ? lerp(1.35, 1.45, p(lt, 0, D)) : lerp(1.3, 1.42, p(lt, 1.3, D - 1.3));
      const fy = giro ? 1080 : 1060;
      zoom.setAttribute('transform', `translate(540,${fy}) scale(${f1(zs * 100) / 100}) translate(${-PX - 20},${-(PY - PR * .3)})`);
    } else if (fin) { root.removeAttribute('clip-path'); appear(root, lt, false); zoomT(zoom, cx, cy, lerp(1, 1.03, p(lt, 0, D))); }
    else { root.removeAttribute('clip-path'); zoomT(zoom, cx, cy, lerp(1.06, 1.1, eInOut(p(lt, 0, 1.3)))); }
    bub(t);
    // la albóndiga se abre: en el fotograma 0 ya está partida y sigue abriéndose
    let sep, tilt;
    if (hook) { const k = eOut(p(lt, 0, 2.4)); sep = lerp(PR * .5, PR * .85, k); tilt = lerp(4, 12, k); }
    else if (giro) { sep = PR * .85 + Math.sin(t * 2) * 3; tilt = 12; }
    else { sep = PR * .72; tilt = 9; }
    pa.open(sep, tilt);
    stCut(t, fin ? .8 : 1.3); stPot(t, 1);
    // cuchara: en el gancho entra entre las dos mitades y luego levanta la mitad derecha con salsa que gotea
    let x, y, s, rot, sOn = 1;
    const lift = hook ? eInOut(p(lt, 1.4, 2.0)) : giro ? 1 : 0;
    if (hook || giro) { x = PX + sep + 20 + lift * 30; y = PY - PR * .35 + PR * .78 - lift * 46 + (giro ? Math.sin(t * 1.4) * 4 : 0); s = .8; rot = -8; }
    else { x = 820; y = cy - 120; s = .9; rot = 0; sOn = 1; }
    sp.g.setAttribute('transform', `translate(${f1(x)},${f1(y)}) rotate(${f1(rot)}) scale(${f1(s * 100) / 100})`); vis(sp.g, sOn);
    if (hook || giro) pa.R.setAttribute('transform', `translate(${f1(sep + lift * 30)},${f1(-lift * 46 + (giro ? Math.sin(t * 1.4) * 4 : 0))}) rotate(${f1(tilt + lift * 8)})`);
    // gotas de salsa/jugo que caen del corte
    drops.forEach((d, i) => { const k = (t * 1.05 + i / 3) % 1; vis(d, fin ? 0 : 1 - k); d.setAttribute('cx', f1(x - 50 + i * 45)); d.setAttribute('cy', f1(y + 40 + k * 130)); });
    spk.forEach((q, i) => { const k = (Math.sin(t * 2.4 + i * 1.7) + 1) / 2; q.g.setAttribute('transform', `translate(${q.x},${q.y}) scale(${f1(.5 + k * .8)}) rotate(${f1(t * 40 + i * 30)})`); q.g.setAttribute('opacity', f1(close ? 0 : .3 + k * .6)); });
  };
};

// EL ERROR: dos manos aprietan la bola; se encoge y oscurece; cae sobre la tabla y rebota como una piedra; aspa roja
ILL.piedra = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const cx = 540, by = 1260;
  mk('ellipse', { cx, cy: by + 70, rx: 420, ry: 40, fill: 'rgba(0,0,0,.4)' }, root);
  mk('rect', { x: cx - 420, y: by - 30, width: 840, height: 90, rx: 30, fill: 'url(#gWood)' }, root);
  mk('rect', { x: cx - 420, y: by + 40, width: 840, height: 26, rx: 13, fill: K.woodDk }, root);
  const ballG = G(root), b = bola(ballG, 0, 0, 120, { col: RAW });
  // manos (manoplas sencillas)
  const mano = s => { const g = G(root); g.innerHTML = `<path d="M${s * 0},-110 C${s * 120},-130 ${s * 200},-80 ${s * 210},0 C${s * 200},80 ${s * 120},130 ${s * 0},110 C${s * 30},60 ${s * 30},-60 ${s * 0},-110Z" fill="#F0B999" stroke="#C98868" stroke-width="6"/><path d="M${s * 40},-70 C${s * 70},-74 ${s * 90},-60 ${s * 100},-40" stroke="#C98868" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M${s * 40},70 C${s * 70},74 ${s * 90},60 ${s * 100},40" stroke="#C98868" stroke-width="6" fill="none" stroke-linecap="round"/>`; return g; };
  const ML = mano(-1), MR = mano(1);
  const hits = [0, 1].map(() => G(root));
  hits.forEach(h => { for (let i = 0; i < 5; i++) { const a = Math.PI + .3 + i * .6; mk('path', { d: `M${f1(Math.cos(a) * 110)},${f1(Math.sin(a) * 40)} L${f1(Math.cos(a) * 170)},${f1(Math.sin(a) * 70)}`, stroke: '#FFF3E3', 'stroke-width': 9, 'stroke-linecap': 'round' }, h); } });
  const X = marca(root, false);
  return (lt, D, t) => {
    appear(root, lt, false);
    const sq = eInOut(p(lt, D * .1, D * .32)), rel = p(lt, D * .42, .2);
    const r = lerp(1, .72, sq);
    b.set(colMix(RAW, [K.rawDk, K.raw, '#7E3A36'], sq));
    const gap = lerp(260, 120 + 40 * r, sq) + rel * 200;
    ML.setAttribute('transform', `translate(${f1(cx - gap)},${980})`); MR.setAttribute('transform', `translate(${f1(cx + gap)},${980})`);
    vis(ML, 1 - rel); vis(MR, 1 - rel);
    // caída y rebotes secos
    const kf = p(lt, D * .45, D * .4);
    let y = 980;
    if (kf > 0) { const yb = by - 30 - 120 * r; const ph = kf * 3; const seg = Math.floor(ph), u = ph - seg, hgt = [yb - 980, 70, 25][Math.min(seg, 2)] ; y = seg === 0 ? lerp(980, yb, u * u) : yb - Math.sin(u * Math.PI) * hgt; if (kf >= 1) y = yb; }
    ballG.setAttribute('transform', `translate(${cx},${f1(y)}) scale(${f1(r * 100) / 100})`);
    hits.forEach((h, i) => { const at = D * (.45 + .4 * (i + 1) / 3) - .02, k = p(lt, at, .25); vis(h, k > 0 && k < 1 ? 1 - k : 0); h.setAttribute('transform', `translate(${cx},${by - 30}) scale(${f1(.7 + k * .5)})`); });
    X.show(820, 900, p(lt, D * .8, .4));
  };
};

// SOFRITO: caen cebolla, zanahoria y ajo a la cazuela; la cuchara de palo remueve; fuego bajo; la cebolla se dora
ILL.sofrito = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const cx = 540, cy = 1080, RX = 400, RY = 145, Hh = 220;
  const C = cazuelaB(root, cx, cy, RX, RY, Hh, '#3a1c0c');
  const fu = fuego(G(root), cx, cy + Hh + 50, 300);
  const oil = mk('ellipse', { cx, cy: cy + 20, rx: RX - 40, ry: RY - 42, fill: K.oil, opacity: .35 }, C.food);
  const groups = [[K.onion, K.onionDk, 22], [K.carrot, K.carrotDk, 16], [K.garlic, '#D9CDA8', 8]].map(([c, cd, n], j) => {
    const g = G(C.food), items = [];
    for (let i = 0; i < n; i++) { const a = rnd() * 6.283, rr = Math.sqrt(rnd()) * .85; const tx = cx + Math.cos(a) * rr * (RX - 70), ty = cy + 20 + Math.sin(a) * rr * (RY - 55); const d = dado(g, 0, 0, j === 2 ? 18 : 24, c, cd, rnd() * 80); items.push({ d, tx, ty, sx: cx + (j - 1) * 200 + (rnd() - .5) * 80, dl: rnd() * .25 }); }
    return { items, c, cd };
  });
  const spoon = palo(G(root));
  const vap = vapor(G(root), [380, 540, 700], cy - 40, 260, 12);
  return (lt, D, t) => {
    appear(root, lt, false);
    groups.forEach((gr, j) => gr.items.forEach(it => { const k = eOut(p(lt, D * (.06 + j * .1 + it.dl * .3), .45)); it.d.setAttribute('transform', `translate(${f1(lerp(it.sx, it.tx, k))},${f1(lerp(760, it.ty, k))}) rotate(${f1(k * 90)})`); vis(it.d, k > 0 ? 1 : 0); }));
    const pochado = p(lt, D * .45, D * .5);
    groups[0].items.forEach(it => it.d.querySelectorAll('rect')[1].setAttribute('fill', hexMix(K.onion, '#E9C277', pochado)));
    const ks = p(lt, D * .45, .3);
    spoon.setAttribute('transform', `translate(${f1(cx + Math.sin(t * 2.4) * 150)},${f1(cy + 10 + Math.cos(t * 2.4) * 30)})`); vis(spoon, ks);
    fu(t, .35); vap(t, pochado);
    oil.setAttribute('opacity', f1(.35 + Math.sin(t * 6) * .05));
  };
};

// HARINA Y VINO: una cucharada de harina cae (nube), la botella vierte el vino y sube el vapor del alcohol
ILL.vino = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const cx = 540, cy = 1090, RX = 400, RY = 145, Hh = 220;
  const C = cazuelaB(root, cx, cy, RX, RY, Hh, '#9A5A22');
  tropezones(C.food, cx, cy + 20, RX - 70, RY - 55, .9);
  const fu = fuego(G(root), cx, cy + Hh + 50, 300);
  const flourG = G(C.food); const fl = [...Array(16)].map(() => mk('circle', { r: f1(10 + rnd() * 16), fill: '#FFF8EA', opacity: .9 }, flourG));
  const sp = cuchara(G(root), .75); const spLoad = mk('ellipse', { cx: 0, cy: -10, rx: 70, ry: 36, fill: '#FFF8EA' }, sp.load);
  const bot = G(root); bot.innerHTML = `<path d="M-50,-200 L50,-200 L56,120 C56,150 -56,150 -56,120Z" fill="#2E6B3A" opacity=".92"/><path d="M-18,-200 L-18,-290 L18,-290 L18,-200" fill="#2E6B3A"/><rect x="-22" y="-305" width="44" height="22" rx="6" fill="#C2551F"/><rect x="-46" y="-60" width="92" height="90" rx="10" fill="#FFF3E3"/><path d="M-30,-30 L30,-30 M-24,-6 L24,-6" stroke="#C2551F" stroke-width="8" stroke-linecap="round"/><path d="M-34,-180 L-38,100" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".4"/>`;
  const stream = mk('path', { fill: 'none', stroke: K.wine, 'stroke-linecap': 'round', opacity: .95 }, root);
  const vap = vapor(G(root), [360, 470, 600, 720], cy - 30, 330, 16);
  return (lt, D, t) => {
    appear(root, lt, false);
    // harina: la cuchara se vuelca y la nube se posa
    const ks = p(lt, D * .05, D * .2);
    sp.g.setAttribute('transform', `translate(${f1(lerp(760, 620, ks))},${f1(lerp(800, 900, ks))}) rotate(${f1(lerp(0, 60, eInOut(p(lt, D * .15, D * .12))))})`); vis(sp.g, 1 - p(lt, D * .32, .25));
    vis(spLoad, 1 - p(lt, D * .17, .2));
    const kf = p(lt, D * .17, D * .22);
    fl.forEach((c, i) => { const a = i * 2.4, rr = 30 + (i % 5) * 26; c.setAttribute('cx', f1(600 + Math.cos(a) * rr * kf * 1.6)); c.setAttribute('cy', f1(lerp(930, cy + 20, kf) + Math.sin(a) * rr * .4 * kf)); vis(c, kf > 0 ? lerp(.95, .45, p(lt, D * .45, D * .3)) : 0); });
    // vino
    const kb = eInOut(p(lt, D * .38, D * .15)), on = p(lt, D * .45, .15) * (1 - p(lt, D * .75, .15));
    const ang = lerp(0, -118, kb);
    bot.setAttribute('transform', `translate(840,880) rotate(${f1(ang)}) scale(.6)`); vis(bot, p(lt, D * .3, .2) * (1 - p(lt, D * .82, .2)));
    const a = ang * Math.PI / 180, mx = 840 + Math.sin(-a) * 290 * .6 * -1, my = 880 - Math.cos(a) * 290 * .6;
    stream.setAttribute('d', `M${f1(mx)},${f1(my)} Q${f1(mx - 30)},${f1(my + 60)} ${f1(mx - 40)},${f1(cy + 10)}`); stream.setAttribute('stroke-width', f1(14 + 3 * Math.sin(t * 9))); vis(stream, on);
    C.surf.setAttribute('fill', hexMix('#9A5A22', '#C7832F', p(lt, D * .5, D * .3)));
    vap(t, p(lt, D * .55, D * .25)); fu(t, .6);
  };
};

// CALDO: la jarra vierte, sube el nivel y hierve; luego aparece el pasapurés y la salsa queda lisa
ILL.caldo = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const cx = 470, cy = 1090, RX = 360, RY = 132, Hh = 210;
  const C = cazuelaB(root, cx, cy, RX, RY, Hh, '#B06A2A');
  const tro = tropezones(C.food, cx, cy + 20, RX - 70, RY - 55, .8);
  const liq = mk('ellipse', { cx, cy: cy + 20, rx: RX - 30, ry: RY - 32, fill: 'url(#gSalsa)', opacity: 0 }, C.food);
  const bub = burbujas(C.food, cx, cy + 20, RX - 70, RY - 55, 8);
  const fu = fuego(G(root), cx, cy + Hh + 50, 280);
  const jar = G(root); jar.innerHTML = `<path d="M-80,-140 L80,-140 L70,110 C70,130 -70,130 -70,110Z" fill="url(#gGlass)" stroke="rgba(255,255,255,.75)" stroke-width="6"/><path d="M-74,-40 L74,-40 L68,108 C68,124 -68,124 -68,108Z" fill="#D99A4A" opacity=".85"/><path d="M80,-110 C140,-100 140,40 76,40" fill="none" stroke="rgba(255,255,255,.75)" stroke-width="12"/><path d="M-80,-140 L-110,-170" stroke="rgba(255,255,255,.75)" stroke-width="8" stroke-linecap="round"/>`;
  const stream = mk('path', { fill: 'none', stroke: '#D99A4A', 'stroke-linecap': 'round', opacity: .95 }, root);
  // pasapurés (opcional), a la derecha
  const pp = G(root); pp.innerHTML = `<ellipse cx="0" cy="0" rx="120" ry="40" fill="#9aa3ab"/><path d="M-120,0 C-110,120 110,120 120,0Z" fill="url(#gSteel)"/><ellipse cx="0" cy="0" rx="104" ry="30" fill="#5d646b"/>${[...Array(12)].map((_, i) => `<circle cx="${f1(Math.cos(i * .52) * 60)}" cy="${f1(Math.sin(i * .52) * 16)}" r="5" fill="#2c3136"/>`).join('')}<path d="M-120,0 L-200,-10 M120,0 L190,-6" stroke="#7d848b" stroke-width="14" stroke-linecap="round"/>`;
  const crank = mk('path', { stroke: '#c9cfd5', 'stroke-width': 12, 'stroke-linecap': 'round', fill: 'none' }, pp);
  const vap = vapor(G(root), [360, 520], cy - 40, 260, 12);
  return (lt, D, t) => {
    appear(root, lt, false);
    const kj = eInOut(p(lt, D * .05, D * .12)), on = p(lt, D * .12, .15) * (1 - p(lt, D * .45, .15));
    jar.setAttribute('transform', `translate(760,850) rotate(${f1(lerp(0, -70, kj))}) scale(.8)`); vis(jar, 1 - p(lt, D * .5, .2));
    stream.setAttribute('d', `M${640},${f1(820)} Q${600},${f1(880)} ${590},${f1(cy + 10)}`); stream.setAttribute('stroke-width', f1(18 + 4 * Math.sin(t * 9))); vis(stream, on);
    const kl = p(lt, D * .15, D * .3);
    liq.setAttribute('opacity', f1(kl * .75)); vis(tro, 1 - p(lt, D * .7, .5) * .7);
    bub(t, p(lt, D * .35, .4)); fu(t, .7); vap(t, p(lt, D * .3, .5));
    const kp = eBack(p(lt, D * .6, .45));
    pp.setAttribute('transform', `translate(860,${f1(lerp(1400, 1180, kp))}) scale(.8)`); vis(pp, p(lt, D * .6, .2));
    const a = t * 4; crank.setAttribute('d', `M0,-10 L0,-90 L${f1(Math.cos(a) * 60)},${f1(-90 + Math.sin(a) * 20)}`);
    liq.setAttribute('opacity', f1(kl * lerp(.75, .97, p(lt, D * .72, .4))));
  };
};

// LA MASA: dos montones de picada (ternera y cerdo) en un bol; caen huevo, ajo, perejil y sal
ILL.bol = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const cx = 540, cy = 1070, RX = 420, RY = 140, Hh = 250;
  const back = G(root), food = G(root), front = G(root);
  mk('ellipse', { cx, cy: cy + Hh + 16, rx: RX * .8, ry: RY * .4, fill: 'rgba(0,0,0,.45)' }, back);
  mk('path', { d: `M${cx - RX},${cy} C${cx - RX},${cy + Hh} ${cx + RX},${cy + Hh} ${cx + RX},${cy}Z`, fill: 'url(#gBowl)' }, back);
  mk('ellipse', { cx, cy, rx: RX, ry: RY, fill: '#F2F5F8', stroke: '#B9C3CD', 'stroke-width': 3 }, back);
  mk('ellipse', { cx, cy: cy + 8, rx: RX - 24, ry: RY - 20, fill: '#DCE3EA' }, back);
  mk('path', { d: `M${cx - RX},${cy} A${RX},${RY} 0 0 0 ${cx + RX},${cy} C${cx + RX},${cy + Hh} ${cx - RX},${cy + Hh} ${cx - RX},${cy}Z`, fill: 'url(#gBowl)' }, front);
  mk('path', { d: `M${cx - RX},${cy} A${RX},${RY} 0 0 0 ${cx + RX},${cy}`, fill: 'none', stroke: '#fff', 'stroke-width': 10 }, front);
  const monte = (x, c, cd, w) => { const g = G(food); mk('ellipse', { cx: x, cy: cy + 10, rx: w, ry: 60, fill: cd }, g); mk('path', { d: `M${x - w},${cy + 10} C${x - w * .8},${cy - 120} ${x + w * .8},${cy - 120} ${x + w},${cy + 10}Z`, fill: c }, g); for (let i = 0; i < 46; i++) { const xx = x + (rnd() - .5) * w * 1.6, yy = cy - 70 + rnd() * 90; mk('path', { d: `M${f1(xx)},${f1(yy)} q6,-6 12,0 q6,6 12,0`, stroke: i % 3 ? cd : (c === K.pork ? K.fat : '#E2716A'), 'stroke-width': 5, fill: 'none', 'stroke-linecap': 'round' }, g); } return g; };
  const M1 = monte(400, K.beef, K.beefDk, 170), M2 = monte(680, K.pork, K.porkDk, 170);
  // huevo
  const egg = G(root); mk('ellipse', { cx: 0, cy: 0, rx: 52, ry: 66, fill: '#F3E3CF', stroke: '#D5BFA2', 'stroke-width': 4 }, egg);
  const yolk = G(food); mk('ellipse', { cx: 540, cy: cy - 40, rx: 80, ry: 30, fill: '#FFFFFF', opacity: .85 }, yolk); mk('circle', { cx: 540, cy: cy - 46, r: 30, fill: '#F7A91C' }, yolk); mk('circle', { cx: 530, cy: cy - 54, r: 9, fill: '#fff', opacity: .7 }, yolk);
  // ajo, perejil y sal
  const bits = G(food), items = [];
  for (let i = 0; i < 30; i++) { const tx = 300 + rnd() * 480, ty = cy - 70 + rnd() * 60, k = i % 3; const e = k === 0 ? dado(bits, 0, 0, 14, K.garlic, '#D9CDA8') : k === 1 ? hoja(G(bits), 0, 0, 16).parentNode : mk('circle', { cx: 0, cy: 0, r: 4, fill: '#fff' }, bits); items.push({ e, tx, ty, dl: rnd() }); }
  return (lt, D, t) => {
    appear(root, lt, false);
    [M1, M2].forEach((m, i) => { const k = eBack(p(lt, D * (.05 + i * .08), .5)); vis(m, p(lt, D * (.05 + i * .08), .15)); m.setAttribute('transform', `translate(0,${f1((1 - k) * -180)})`); });
    const ke = p(lt, D * .3, D * .14);
    egg.setAttribute('transform', `translate(540,${f1(lerp(840, cy - 70, ke * ke))}) rotate(${f1(ke * 40)})`); vis(egg, ke < 1 ? (ke > 0 ? 1 : 0) : 0);
    vis(yolk, ke >= 1 ? 1 : 0);
    items.forEach(it => { const k = eOut(p(lt, D * (.5 + it.dl * .25), .4)); it.e.setAttribute('transform', `translate(${f1(it.tx)},${f1(lerp(800, it.ty, k))})`); vis(it.e, k > 0 ? 1 : 0); });
  };
};

// EL PAN MOJADO: dos rebanadas sin corteza se empapan en un plato de leche, reloj 2 min, se escurren y van a la masa
ILL.pan = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const cx = 440, cy = 1150;
  mk('ellipse', { cx, cy: cy + 50, rx: 330, ry: 80, fill: 'rgba(0,0,0,.4)' }, root);
  mk('ellipse', { cx, cy, rx: 360, ry: 130, fill: '#C9D2DB', stroke: '#8FA0B0', 'stroke-width': 4 }, root);
  mk('ellipse', { cx, cy: cy + 6, rx: 300, ry: 100, fill: 'url(#gMilk)', stroke: '#E0D9C6', 'stroke-width': 6 }, root);
  const slices = [-1, 1].map(s => { const g = G(root); const top = mk('path', { fill: K.bread, stroke: K.breadDk, 'stroke-width': 6 }, g); const holes = G(g); for (let i = 0; i < 12; i++) mk('circle', { cx: f1((rnd() - .5) * 170), cy: f1((rnd() - .5) * 110), r: f1(3 + rnd() * 4), fill: K.breadDk, opacity: .6 }, holes); return { g, top, s }; });
  const drops = [0, 1, 2, 3].map(() => mk('ellipse', { rx: 7, ry: 11, fill: '#FFFFFF' }, root));
  // bol pequeño con la carne (a la derecha) donde acaban
  const bw = G(root); bw.innerHTML = `<ellipse cx="0" cy="40" rx="170" ry="40" fill="rgba(0,0,0,.35)"/><path d="M-170,-20 C-170,90 170,90 170,-20Z" fill="url(#gBowl)"/><ellipse cx="0" cy="-20" rx="170" ry="52" fill="#F2F5F8" stroke="#B9C3CD" stroke-width="3"/><path d="M-130,-14 C-110,-80 110,-80 130,-14Z" fill="${K.beef}"/><path d="M-20,-16 C0,-74 110,-74 128,-14Z" fill="${K.pork}"/>`;
  const rel = reloj(G(root), 870, 860, 70);
  return (lt, D, t) => {
    appear(root, lt, false);
    const kd = eOut(p(lt, D * .05, D * .18)), soak = p(lt, D * .22, D * .4), lift = eInOut(p(lt, D * .66, D * .14)), go = eInOut(p(lt, D * .82, D * .14));
    slices.forEach(({ g, top, s }, i) => {
      const sag = soak * 14;
      top.setAttribute('d', `M-95,-70 Q0,${f1(-70 + sag)} 95,-70 L95,70 Q0,${f1(70 + sag)} -95,70Z`);
      top.setAttribute('fill', hexMix(K.bread, '#EDE4CC', soak));
      const x = cx + s * 115, y = lerp(780, cy - 10, kd) - lift * 120;
      const gx = lerp(x, 845 + s * 34, go), gy = lerp(y, 1030, go), sc = lerp(1, .5, go);
      g.setAttribute('transform', `translate(${f1(gx)},${f1(gy)}) rotate(${f1(s * 6 + soak * s * 4)}) scale(${f1(sc * 125) / 100},${f1(sc * .9 * 100) / 100})`);
      vis(g, 1 - p(lt, D * .95, .15));
    });
    drops.forEach((d, i) => { const k = (t * 1.5 + i / 4) % 1; const on = lift > .3 && go < .2 ? 1 : 0; vis(d, on * (1 - k)); d.setAttribute('cx', f1(cx + (i - 1.5) * 70)); d.setAttribute('cy', f1(cy - 70 + k * 80)); });
    rel.set(clamp(soak), `${Math.min(2, Math.floor(soak * 2.001))} min`); vis(rel.g, p(lt, D * .2, .3) * (1 - p(lt, D * .7, .3)));
    vis(bw, p(lt, D * .72, .25)); bw.setAttribute('transform', `translate(850,1080) scale(.85)`);
  };
};

// EL PORQUÉ: una albóndiga grande abierta: la miga mojada guarda el jugo, que brilla y gotea; marca verde
ILL.corte = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const cx = 540, cy = 1060, r = 210;
  mk('ellipse', { cx, cy: cy + r * .95, rx: 380, ry: 60, fill: 'rgba(0,0,0,.35)' }, root);
  mk('ellipse', { cx, cy: cy + r * .85, rx: 400, ry: 80, fill: '#F3F5F7', stroke: '#B9C3CD', 'stroke-width': 4 }, root);
  mk('ellipse', { cx, cy: cy + r * .88, rx: 330, ry: 58, fill: K.salsa }, root);
  const pa = partida(G(root, { transform: `translate(${cx},${cy})` }), r);
  const st = vapor(G(root), [cx - 40, cx + 10, cx + 60], cy - r, 260, 12);
  const drops = [0, 1, 2].map(() => mk('ellipse', { rx: 9, ry: 14, fill: '#F7C866' }, root));
  const lens = G(root); mk('circle', { cx: 0, cy: 0, r: 120, fill: 'url(#gMeat)', stroke: '#FFF3E3', 'stroke-width': 10 }, lens);
  for (let i = 0; i < 9; i++) { const a = i * .7, rr = 30 + (i % 3) * 22; mk('ellipse', { cx: f1(Math.cos(a) * rr), cy: f1(Math.sin(a) * rr), rx: 22, ry: 13, fill: K.crumb }, lens); mk('circle', { cx: f1(Math.cos(a) * rr - 5), cy: f1(Math.sin(a) * rr - 3), r: 6, fill: '#fff', opacity: .9 }, lens); }
  const ok = marca(root, true);
  return (lt, D, t) => {
    appear(root, lt, false);
    const k = eOut(p(lt, D * .1, D * .3)); pa.open(lerp(r * .1, r * .62, k), lerp(0, 9, k));
    st(t, k);
    drops.forEach((d, i) => { const kk = (t * .9 + i / 3) % 1; vis(d, k > .5 ? 1 - kk : 0); d.setAttribute('cx', f1(cx - r * .62 * k + 20 + i * 18)); d.setAttribute('cy', f1(cy + 30 + kk * 150)); });
    const kl = eBack(p(lt, D * .45, .45)); vis(lens, p(lt, D * .45, .15)); lens.setAttribute('transform', `translate(870,860) scale(${f1(Math.max(.01, kl) * 100) / 100})`);
    ok.show(200, 880, p(lt, D * .72, .4));
  };
};

// MEZCLA LO JUSTO: lupa sobre la picada de cerdo con su grasa; el tenedor da pocas vueltas y para; marca verde
ILL.mezcla = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const cx = 600, cy = 1110, RX = 360, RY = 125, Hh = 230;
  mk('ellipse', { cx, cy: cy + Hh + 14, rx: RX * .8, ry: RY * .4, fill: 'rgba(0,0,0,.45)' }, root);
  mk('path', { d: `M${cx - RX},${cy} C${cx - RX},${cy + Hh} ${cx + RX},${cy + Hh} ${cx + RX},${cy}Z`, fill: 'url(#gBowl)' }, root);
  mk('ellipse', { cx, cy, rx: RX, ry: RY, fill: '#F2F5F8', stroke: '#B9C3CD', 'stroke-width': 3 }, root);
  const mass = G(root); mk('path', { d: `M${cx - RX + 40},${cy + 10} C${cx - RX + 60},${cy - 110} ${cx + RX - 60},${cy - 110} ${cx + RX - 40},${cy + 10}Z`, fill: '#C9615A' }, mass);
  for (let i = 0; i < 70; i++) { const xx = cx + (rnd() - .5) * (RX * 1.5), yy = cy - 70 + rnd() * 80; mk('path', { d: `M${f1(xx)},${f1(yy)} q6,-6 12,0 q6,6 12,0`, stroke: i % 4 === 0 ? K.fat : i % 4 === 1 ? K.crumb : i % 4 === 2 ? K.beefDk : K.porkDk, 'stroke-width': 5, fill: 'none', 'stroke-linecap': 'round' }, mass); }
  for (let i = 0; i < 12; i++) hoja(mass, cx + (rnd() - .5) * RX * 1.4, cy - 60 + rnd() * 60, 14);
  mk('path', { d: `M${cx - RX},${cy} A${RX},${RY} 0 0 0 ${cx + RX},${cy} C${cx + RX},${cy + Hh} ${cx - RX},${cy + Hh} ${cx - RX},${cy}Z`, fill: 'url(#gBowl)' }, root);
  const fork = G(root); fork.innerHTML = `<path d="M0,0 L120,-300" stroke="url(#gSteel)" stroke-width="20" stroke-linecap="round"/>${[-21, -7, 7, 21].map(dx => `<path d="M${dx},0 L${dx - 20},60" stroke="#c9cfd5" stroke-width="9" stroke-linecap="round"/>`).join('')}`;
  const lens = G(root); mk('circle', { cx: 0, cy: 0, r: 130, fill: K.pork, stroke: '#FFF3E3', 'stroke-width': 10 }, lens);
  for (let i = 0; i < 16; i++) { const a = rnd() * 6.283, rr = Math.sqrt(rnd()) * 100; mk('path', { d: `M${f1(Math.cos(a) * rr - 14)},${f1(Math.sin(a) * rr)} q7,-8 14,0 q7,8 14,0`, stroke: i % 2 ? K.fat : K.porkDk, 'stroke-width': 9, fill: 'none', 'stroke-linecap': 'round' }, lens); }
  mk('line', { x1: 92, y1: 92, x2: 150, y2: 150, stroke: '#FFF3E3', 'stroke-width': 18, 'stroke-linecap': 'round' }, lens);
  const ok = marca(root, true);
  return (lt, D, t) => {
    appear(root, lt, false);
    const kl = eBack(p(lt, D * .05, .45)); vis(lens, p(lt, D * .05, .15) * (1 - p(lt, D * .45, .3))); lens.setAttribute('transform', `translate(230,880) scale(${f1(Math.max(.01, kl) * 100) / 100})`);
    // pocas vueltas: tres giros suaves entre el 40 % y el 75 %, y quieto
    const km = p(lt, D * .4, D * .35), a = km * 3 * 2 * Math.PI;
    fork.setAttribute('transform', `translate(${f1(cx + Math.sin(a) * 140)},${f1(cy - 60 + Math.cos(a) * 30)})`); vis(fork, p(lt, D * .35, .2));
    ok.show(870, 860, p(lt, D * .78, .4));
  };
};

// BOLAS SIN APRETAR: cuenco de agua (manos húmedas); salen tres bolas, una nuez al lado para el tamaño; ruedan por la harina
ILL.bolas = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const by = 1200;
  mk('ellipse', { cx: 540, cy: by + 60, rx: 450, ry: 46, fill: 'rgba(0,0,0,.4)' }, root);
  mk('rect', { x: 90, y: by - 40, width: 900, height: 100, rx: 34, fill: 'url(#gWood)' }, root);
  mk('rect', { x: 90, y: by + 40, width: 900, height: 26, rx: 13, fill: K.woodDk }, root);
  // agua
  const wat = G(root); wat.innerHTML = `<ellipse cx="0" cy="0" rx="110" ry="38" fill="#E9EEF3"/><ellipse cx="0" cy="4" rx="92" ry="28" fill="#9CCBEB"/><ellipse cx="-30" cy="-2" rx="30" ry="8" fill="#fff" opacity=".6"/>`; wat.setAttribute('transform', `translate(210,${by - 60})`);
  const wdrops = [0, 1, 2].map(() => mk('ellipse', { rx: 8, ry: 12, fill: '#9CCBEB' }, root));
  // nuez
  const nuez = G(root); nuez.innerHTML = `<ellipse cx="0" cy="0" rx="44" ry="38" fill="#B98552"/><path d="M0,-38 C-10,-10 10,10 0,38" stroke="#7E5530" stroke-width="5" fill="none"/>${[...Array(6)].map((_, i) => `<path d="M${-34 + i * 12},-20 q6,10 0,20" stroke="#8E623A" stroke-width="3" fill="none"/>`).join('')}`;
  // plato de harina
  const pl = G(root); pl.innerHTML = `<ellipse cx="0" cy="0" rx="170" ry="52" fill="#F3F5F7" stroke="#B9C3CD" stroke-width="4"/><ellipse cx="0" cy="2" rx="140" ry="38" fill="#FFF8EA"/>${[...Array(18)].map(() => `<circle cx="${f1((rnd() - .5) * 240)}" cy="${f1((rnd() - .5) * 50)}" r="${f1(3 + rnd() * 5)}" fill="#E7DCC5"/>`).join('')}`; pl.setAttribute('transform', `translate(820,${by - 30})`);
  const bs = [0, 1, 2].map(i => ({ b: bola(G(root), 0, 0, 78, { col: RAW }), x: 420 + i * 170 }));
  return (lt, D, t) => {
    appear(root, lt, false);
    wdrops.forEach((d, i) => { const k = (t * 1.2 + i / 3) % 1; vis(d, (1 - k) * (1 - p(lt, D * .5, .3))); d.setAttribute('cx', f1(200 + i * 20)); d.setAttribute('cy', f1(by - 200 + k * 130)); });
    nuez.setAttribute('transform', `translate(300,${by - 82})`); vis(nuez, p(lt, D * .3, .3));
    bs.forEach((o2, i) => {
      const k = eBack(p(lt, D * (.12 + i * .1), .4));
      const kr = eInOut(p(lt, D * (.62 + i * .08), D * .12));
      const x = lerp(o2.x, 760 + i * 60, kr), y = lerp(by - 118, by - 80, kr) - Math.sin(kr * Math.PI) * 60;
      o2.b.g.setAttribute('transform', `translate(${f1(x)},${f1(y)}) scale(${f1(Math.max(.01, k) * (kr > 0 ? .85 : 1) * 100) / 100}) rotate(${f1(kr * 300)})`);
      vis(o2.b.g, p(lt, D * (.12 + i * .1), .15));
      o2.b.set(colMix(RAW, FLOUR, p(lt, D * (.66 + i * .08), D * .1)));
    });
  };
};

// DORAR SOLO POR FUERA: sartén con aceite que burbujea, las bolas enharinadas se doran; corte con el centro aún crudo; 2 min
ILL.sarten = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const cx = 520, cy = 1110, RX = 390, RY = 140;
  mk('ellipse', { cx, cy: cy + 70, rx: RX * .9, ry: 50, fill: 'rgba(0,0,0,.45)' }, root);
  mk('path', { d: `M${cx + RX - 20},${cy - 10} L${cx + RX + 170},${cy - 110}`, stroke: '#2b2b2b', 'stroke-width': 40, 'stroke-linecap': 'round' }, root);
  mk('ellipse', { cx, cy: cy + 30, rx: RX, ry: RY, fill: '#2b2b2b' }, root);
  mk('ellipse', { cx, cy, rx: RX, ry: RY, fill: '#4a4a4a' }, root);
  mk('ellipse', { cx, cy: cy + 8, rx: RX - 26, ry: RY - 22, fill: 'url(#gOilPan)' }, root);
  const sheen = mk('ellipse', { cx: cx - 80, cy: cy - 30, rx: 160, ry: 30, fill: K.oil, opacity: .25 }, root);
  const fu = fuego(G(root), cx, cy + RY + 60, 320);
  const P = [[360, -10], [500, -40], [650, -10], [430, 50], [600, 50]];
  const bs = P.map(([x, dy]) => ({ b: bola(G(root), x, cy + dy - 20, 60, { col: FLOUR }), x, y: cy + dy }));
  const bub = bs.map(o2 => [...Array(5)].map((_, i) => ({ e: mk('circle', { fill: 'none', stroke: '#FFE9B0', 'stroke-width': 3 }, root), a: i * 1.25 + rnd(), ph: rnd() })));
  const rel = reloj(G(root), 880, 860, 66);
  // lupa del corte: costra dorada y centro todavía sin hacer
  const lens = G(root); mk('circle', { cx: 0, cy: 0, r: 120, fill: '#12302c', stroke: '#FFF3E3', 'stroke-width': 10 }, lens);
  mk('circle', { cx: 0, cy: 0, r: 96, fill: K.crust }, lens); mk('circle', { cx: 0, cy: 0, r: 78, fill: K.raw }, lens); mk('circle', { cx: -16, cy: -12, r: 44, fill: K.rawLt, opacity: .6 }, lens);
  for (let i = 0; i < 9; i++) mk('circle', { cx: f1((rnd() - .5) * 110), cy: f1((rnd() - .5) * 110), r: 5, fill: K.crumb, opacity: .8 }, lens);
  return (lt, D, t) => {
    appear(root, lt, false);
    const k = p(lt, D * .1, D * .5);
    bs.forEach((o2, i) => { o2.b.set(colMix(FLOUR, GOLD, clamp(k * 1.1 - i * .04))); o2.b.g.setAttribute('transform', `translate(${o2.x},${f1(o2.y - 20 + Math.sin(t * 5 + i) * 2)}) rotate(${f1(k * 120 + i * 20)})`); });
    bub.forEach((arr, j) => arr.forEach(b => { const kk = (t * 1.6 + b.ph) % 1; const x = bs[j].x + Math.cos(b.a) * 70, y = bs[j].y + 10 + Math.sin(b.a) * 24; b.e.setAttribute('cx', f1(x)); b.e.setAttribute('cy', f1(y)); b.e.setAttribute('r', f1(3 + kk * 8)); b.e.setAttribute('opacity', f1((1 - kk) * .8)); }));
    sheen.setAttribute('opacity', f1(.22 + Math.sin(t * 5) * .06));
    fu(t, 1); rel.set(clamp(k), `${Math.min(2, Math.floor(k * 2.001))} min`); vis(rel.g, p(lt, D * .08, .3) * (1 - p(lt, D * .6, .3)));
    const kl = eBack(p(lt, D * .62, .45)); vis(lens, p(lt, D * .62, .15)); lens.setAttribute('transform', `translate(870,860) scale(${f1(Math.max(.01, kl) * 100) / 100})`);
  };
};

// JUNTAS: las albóndigas doradas caen a la cazuela de salsa con salpicón; hierve suave; reloj 10 min
ILL.juntas = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const cx = 480, cy = 1110, RX = 390, RY = 140, Hh = 220;
  const C = cazuelaB(root, cx, cy, RX, RY, Hh);
  tropezones(C.food, cx, cy + 20, RX - 70, RY - 55, .7);
  const bub = burbujas(C.food, cx, cy + 20, RX - 70, RY - 55, 7);
  const fu = fuego(G(root), cx, cy + Hh + 50, 300);
  const P = [[320, -40], [470, -55], [620, -40], [380, 40], [560, 40], [700, 20], [250, 30]];
  const bs = P.map(([x, dy], i) => { const g = G(C.food); const b = bola(g, 0, 0, 58, { glaze: true }); const m = mk('ellipse', { cx: 0, cy: 34, rx: 62, ry: 18, fill: K.salsa }, g); return { g, x, y: cy + dy, dl: i * .07 }; });
  const spl = bs.map(() => G(C.food)); spl.forEach(g => { for (let i = 0; i < 5; i++) mk('circle', { cx: f1((i - 2) * 18), cy: 0, r: 7, fill: K.salsaLt }, g); });
  const rel = reloj(G(root), 900, 860, 66);
  const vap = vapor(G(root), [340, 520, 660], cy - 40, 280, 14);
  return (lt, D, t) => {
    appear(root, lt, false);
    bs.forEach((o2, i) => { const k = p(lt, D * (.05 + o2.dl), .35); const y = lerp(760, o2.y - 18, k * k); o2.g.setAttribute('transform', `translate(${o2.x},${f1(y + (k >= 1 ? Math.sin(t * 3 + i) * 2 : 0))})`); vis(o2.g, k > 0 ? 1 : 0);
      const ks = p(lt, D * (.05 + o2.dl) + .35, .35); vis(spl[i], ks > 0 && ks < 1 ? 1 - ks : 0); spl[i].setAttribute('transform', `translate(${o2.x},${f1(o2.y - ks * 40)}) scale(${f1(.6 + ks)})`); });
    bub(t, p(lt, D * .45, .4)); fu(t, .3); vap(t, p(lt, D * .4, .5));
    const kr = p(lt, D * .45, D * .45); rel.set(kr, `${Math.min(10, Math.floor(kr * 10.001))} min`); vis(rel.g, p(lt, D * .4, .3));
  };
};
