// 3 errores con el arroz blanco (idea I2 · prueba) — ilustraciones, escenas y fondo propios de esta carpeta.
// Se ejecuta dentro de engine.html (helpers: mk, div, p, lerp, eBack, eOut, eInOut, clamp, hexMix, md…).
// Todo en coordenadas de página (1080×1920). En las escenas de los errores el dibujo va entre y≈620 (debajo del
// título) e y≈1400 (encima de los subtítulos). Nada animado cruza un texto.

const f1 = n => (+n).toFixed(1);
let _s = 7; const rr = () => { _s = (_s * 16807) % 2147483647; return (_s - 1) / 2147483646; };
const page = (box, defs = '') => {
  box.innerHTML = `<svg viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden"><defs>${defs}</defs></svg>`;
  return box.firstChild;
};
const G = (parent, attrs = {}) => mk('g', attrs, parent);
const vis = (el, on) => el.setAttribute('opacity', on > 0 ? f1(Math.min(1, on)) : 0);
const zoomAt = (g, cx, cy, k, dy = 0) => g.setAttribute('transform', `translate(${cx},${cy + dy}) scale(${(Math.round(k * 1000) / 1000)}) translate(${-cx},${-cy})`);
const appear = (g, lt) => {
  g.setAttribute('opacity', f1(clamp(p(lt, 0, .25))));
  g.setAttribute('transform', `translate(0,${f1((1 - eBack(p(lt, 0, .55))) * 60)})`);
};

const K = {
  cobalt: '#1F4FA8', cobaltDark: '#0F2E6E', cobaltLight: '#4F7FD6', glaze: '#F4EBDA',
  grain: '#FFFFFF', grainShade: '#D8CFBF', parsley: '#3E8E2A', parsleyDark: '#24601A', bay: '#6E8B3D',
  steel: '#B9C1C9', cream: '#FFF5E4', red: '#D6402A', green: '#3E9A4A', yellow: '#FFC233', wood: '#B97A43'
};
const DEFS = `
<radialGradient id="gGrain" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".6" stop-color="#FBF7EE"/><stop offset="1" stop-color="#D9D0BE"/></radialGradient>
<linearGradient id="gBowl" x1="0" x2="1"><stop offset="0" stop-color="${K.cobaltDark}"/><stop offset=".28" stop-color="${K.cobalt}"/><stop offset=".42" stop-color="${K.cobaltLight}"/><stop offset=".55" stop-color="${K.cobalt}"/><stop offset="1" stop-color="#0A1F4D"/></linearGradient>
<linearGradient id="gBowlIn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9BBA2"/><stop offset="1" stop-color="${K.glaze}"/></linearGradient>
<radialGradient id="gPlateW" cx=".5" cy=".4" r=".6"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".75" stop-color="#F1EFEA"/><stop offset="1" stop-color="#CFCBC2"/></radialGradient>
<linearGradient id="gSteel" x1="0" x2="1"><stop offset="0" stop-color="#5d646b"/><stop offset=".22" stop-color="#aab2ba"/><stop offset=".4" stop-color="#eef1f3"/><stop offset=".55" stop-color="#b7bec5"/><stop offset="1" stop-color="#4b5258"/></linearGradient>
<radialGradient id="gLid" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#F4F6F8"/><stop offset=".55" stop-color="#B9C1C9"/><stop offset="1" stop-color="#6A727A"/></radialGradient>
<linearGradient id="gWood" x1="0" x2="1"><stop offset="0" stop-color="#8A5428"/><stop offset=".45" stop-color="#D0955A"/><stop offset="1" stop-color="#8A5428"/></linearGradient>
<linearGradient id="gWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E8E2D2"/><stop offset="1" stop-color="#BDB39C"/></linearGradient>
<radialGradient id="gPaste" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#F3EFE6"/><stop offset=".6" stop-color="#D9D2C2"/><stop offset="1" stop-color="#A9A08C"/></radialGradient>
<radialGradient id="gFlame" cx=".5" cy=".8" r=".7"><stop offset="0" stop-color="#E9F4FF"/><stop offset=".35" stop-color="#5FA8FF"/><stop offset="1" stop-color="#1F4FD6" stop-opacity=".2"/></radialGradient>
<filter id="fSteam" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="16"/></filter>
<filter id="fSoft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3"/></filter>`;

// ---- UN GRANO de arroz largo cocido: sombra, cuerpo y, a veces, brillo húmedo ----
function grain(parent, x, y, ang, L, Wd, light, shadowOp = .38) {
  const g = mk('g', { transform: `translate(${f1(x)},${f1(y)}) rotate(${f1(ang)})` }, parent);
  mk('ellipse', { cx: 2.2, cy: 2.6, rx: f1(L * 1.02), ry: f1(Wd * 1.1), fill: `rgba(70,55,35,${shadowOp})` }, g);
  mk('ellipse', { rx: f1(L), ry: f1(Wd), fill: hexMix('#D6CDBB', '#FFFFFF', clamp(light + .1)), stroke: 'rgba(150,135,110,.55)', 'stroke-width': .9 }, g);
  if (light > .55) mk('ellipse', { cx: f1(-L * .25), cy: f1(-Wd * .38), rx: f1(L * .42), ry: f1(Wd * .32), fill: '#FFFFFF', opacity: f1(Math.min(.95, .6 + .6 * (light - .55))) }, g);
  return g;
}

// ---- MONTÍCULO de arroz suelto en tres cuartos: granos sobre una cúpula, de atrás adelante ----
// R: radio de la base, H: altura; k: forma (1 cúpula, >1 más plano arriba); flat: superficie plana (en la olla)
function riceMound(parent, cx, cy, R, H, opt = {}) {
  const g = G(parent), n = opt.n || 1400, L = opt.L || 12, Wd = opt.W || 4.6, sq = opt.sq ?? .42, kk = opt.k ?? 1.3;
  const pts = [], hh = r => opt.flat ? 0 : H * Math.pow(Math.max(0, 1 - r * r), 1 / kk), rm = opt.rmax || 1;
  // cuerpo macizo debajo de los granos (sin huecos): silueta de la cúpula, sombreada
  if (opt.base !== false) {
    const top = [], bot = [];
    for (let i = 0; i <= 60; i++) {
      const u = -rm + 2 * rm * i / 60, vm = Math.sqrt(Math.max(0, rm * rm - u * u));
      let ymin = 1e9; for (let j = 0; j <= 24; j++) { const v = -vm + 2 * vm * j / 24, y = v * R * sq - hh(Math.hypot(u, v)); if (y < ymin) ymin = y; }
      top.push(`${f1(cx + u * R)},${f1(cy + ymin)}`); bot.unshift(`${f1(cx + u * R)},${f1(cy + vm * R * sq)}`);
    }
    const id = 'gm' + Math.floor(rr() * 1e6);
    mk('radialGradient', { id, cx: .4, cy: .3, r: .8 }, g).innerHTML = `<stop offset="0" stop-color="#FBF8F1"/><stop offset=".6" stop-color="#E9E2D3"/><stop offset="1" stop-color="#C2B8A3"/>`;
    mk('path', { d: 'M' + top.join(' L') + ' L' + bot.join(' L') + 'Z', fill: `url(#${id})` }, g);
  }
  for (let i = 0; i < n; i++) {
    const t = rr() * 6.2832, r = Math.sqrt(rr()) * rm;
    const u = Math.cos(t) * r, v = Math.sin(t) * r;
    const h = hh(r);
    // luz desde arriba a la izquierda: lo que mira hacia ella, más claro; la base de delante, en sombra
    const nx = -u, ny = -v;
    let light = .66 + .26 * (nx * -.5 + ny * .2) * (opt.flat ? .3 : 1) + .2 * (1 - r) - (v > .5 && !opt.flat ? .12 * (v - .5) : 0);
    light += (rr() - .5) * .22;
    pts.push({ x: cx + u * R, y: cy + v * R * sq - h, v, light, ang: rr() * 180 - 90 });
  }
  // granos en la pared delantera (en las formas de laterales empinados, como el flan)
  for (let i = 0; i < (opt.wall || 0); i++) {
    const t = .05 * Math.PI + rr() * .9 * Math.PI, u = Math.cos(t) * rm, v = Math.sin(t) * rm, f = rr();
    const h = hh(.86 + .14 * f) + (1 - f) * 0 + rr() * (hh(.86) - hh(.98)) * (1 - f);
    const hw = rr() * hh(.9);
    pts.push({ x: cx + u * R * (1 - .02 * rr()), y: cy + v * R * sq - hw, v: v + (1 - hw / H) * .2, light: .55 + .3 * (-u * .5) + (rr() - .5) * .2 + .15 * (hw / H), ang: rr() * 180 - 90 });
  }
  pts.sort((a, b) => a.v - b.v);
  pts.forEach(q => { const s = .9 + .2 * rr() + .15 * q.v; grain(g, q.x, q.y, q.ang, L * s * (.75 + .3 * Math.abs(Math.cos(q.ang * .0175))), Wd * s, q.light, opt.shadow ?? .38); });
  return g;
}

// ---- VAPOR: volutas suaves que suben y se mecen ----
function steam(parent, pts, sc = 1) {
  const g = G(parent, { filter: 'url(#fSteam)' }); sc *= 1.15;
  const ws = pts.map(([x, y], i) => ({ e: mk('path', { d: `M0,0 C${-30 * sc},${-60 * sc} ${30 * sc},${-120 * sc} 0,${-180 * sc} C${-30 * sc},${-240 * sc} ${20 * sc},${-280 * sc} 0,${-330 * sc}`, fill: 'none', stroke: '#FFFFFF', 'stroke-width': f1(44 * sc), 'stroke-linecap': 'round', opacity: 0 }, g), x, y, ph: i * 1.37 }));
  return {
    g, set(t, on = 1) {
      ws.forEach(w => {
        const k = ((t * .55 + w.ph * .23) % 1);
        w.e.setAttribute('transform', `translate(${f1(w.x + Math.sin(t * 1.3 + w.ph) * 14)},${f1(w.y - k * 90 * sc)}) scale(${f1(.8 + .4 * k)},1)`);
        w.e.setAttribute('opacity', f1(on * .3 * Math.sin(Math.PI * k)));
      });
    }
  };
}

// hojita de perejil
function parsley(parent, x, y, s = 1, rot = 0) {
  const g = G(parent, { transform: `translate(${f1(x)},${f1(y)}) rotate(${rot}) scale(${s})` });
  mk('path', { d: 'M0,0 C-10,-14 -4,-34 6,-40', fill: 'none', stroke: K.parsleyDark, 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
  [[-14, -22, -30], [10, -26, 25], [-2, -46, 0], [14, -44, 40], [-16, -40, -50]].forEach(([dx, dy, r]) => {
    mk('path', { d: 'M0,0 c-12,-4 -16,-18 -6,-24 c4,-8 14,-6 14,2 c10,-2 14,10 6,16 c4,8 -6,12 -14,6Z', fill: K.parsley, stroke: K.parsleyDark, 'stroke-width': 2, transform: `translate(${dx},${dy}) rotate(${r})` }, g);
  });
  mk('path', { d: 'M-12,-30 l6,-6', stroke: '#8BD06A', 'stroke-width': 3, 'stroke-linecap': 'round' }, g);
  return g;
}

// CUCHARA de madera con una cucharada de arroz (interior a la vista)
function spoon(parent, opt = {}) {
  const g = G(parent), s = opt.s || 1;
  const handle = mk('path', { d: `M${-14 * s},0 L${-9 * s},${-430 * s} Q0,${-446 * s} ${9 * s},${-430 * s} L${14 * s},0Z`, fill: 'url(#gWood)', stroke: '#6B3E1C', 'stroke-width': 3 }, g);
  mk('ellipse', { cx: 0, cy: 36 * s, rx: 92 * s, ry: 56 * s, fill: 'url(#gWood)', stroke: '#6B3E1C', 'stroke-width': 3 }, g);
  mk('ellipse', { cx: 0, cy: 30 * s, rx: 76 * s, ry: 40 * s, fill: '#7A4720' }, g);
  const heap = riceMound(g, 0, 34 * s, 74 * s, 54 * s, { n: opt.n || 150, L: 11 * s, W: 4.3 * s, sq: .5, k: 1.2 });
  return { g, heap, handle };
}

// ---- EL PLATO terminado ----
// 'a': cuenco de loza azul en tres cuartos, arroz en montículo, cuchara de madera sacando una cucharada, perejil, vapor
// 'b': plato llano blanco, arroz moldeado en flan (cúpula), perejil arriba y una cuchara a un lado
function plato(parent, cx, cy, v = 'a', ss = 1.1) {
  const g = G(parent), parts = {};
  _s = 7;
  if (v === 'a') {
    const RX = 440, RY = 124;
    // servilleta de cuadros rojos y blancos debajo, en perspectiva
    const nap = G(g);
    const NP = [[cx - 455, cy + 190], [cx + 250, cy + 150], [cx + 455, cy + 420], [cx - 300, cy + 470]];
    mk('clipPath', { id: 'cNap' }, nap).innerHTML = `<path d="M${NP.map(q => q.join(',')).join(' L')}Z"/>`;
    const ng = G(nap, { 'clip-path': 'url(#cNap)' });
    mk('path', { d: `M${NP.map(q => q.join(',')).join(' L')}Z`, fill: '#F3EBDD' }, ng);
    for (let i = -10; i < 14; i++) {
      const a = (i / 12), x0 = lerp(NP[0][0], NP[1][0], a), y0 = lerp(NP[0][1], NP[1][1], a), x1 = lerp(NP[3][0], NP[2][0], a), y1 = lerp(NP[3][1], NP[2][1], a);
      if (i % 2 === 0) mk('path', { d: `M${f1(x0)},${f1(y0)} L${f1(x1)},${f1(y1)}`, stroke: 'rgba(196,40,36,.55)', 'stroke-width': 30 }, ng);
      const b = i / 10, xa = lerp(NP[0][0], NP[3][0], b), ya = lerp(NP[0][1], NP[3][1], b), xb = lerp(NP[1][0], NP[2][0], b), yb = lerp(NP[1][1], NP[2][1], b);
      if (i % 2 === 0) mk('path', { d: `M${f1(xa)},${f1(ya)} L${f1(xb)},${f1(yb)}`, stroke: 'rgba(196,40,36,.55)', 'stroke-width': 26 }, ng);
    }
    mk('path', { d: `M${NP.map(q => q.join(',')).join(' L')}Z`, fill: 'none', stroke: 'rgba(120,30,20,.5)', 'stroke-width': 3 }, nap);
    mk('ellipse', { cx, cy: cy + 300, rx: 380, ry: 70, fill: 'rgba(0,0,0,.5)', filter: 'url(#fSoft)' }, g);
    // cuerpo del cuenco
    mk('path', { d: `M${cx - RX},${cy} C${cx - RX + 10},${cy + 220} ${cx - 210},${cy + 300} ${cx},${cy + 300} C${cx + 210},${cy + 300} ${cx + RX - 10},${cy + 220} ${cx + RX},${cy}Z`, fill: 'url(#gBowl)', stroke: '#081a40', 'stroke-width': 3 }, g);
    // franja de loza pintada (dos filetes crema y una cenefa de puntos)
    mk('path', { d: `M${cx - RX + 12},${cy + 58} C${cx - 250},${cy + 150} ${cx + 250},${cy + 150} ${cx + RX - 12},${cy + 58}`, fill: 'none', stroke: K.glaze, 'stroke-width': 7, opacity: .9 }, g);
    mk('path', { d: `M${cx - RX + 40},${cy + 120} C${cx - 230},${cy + 210} ${cx + 230},${cy + 210} ${cx + RX - 40},${cy + 120}`, fill: 'none', stroke: K.glaze, 'stroke-width': 5, opacity: .8 }, g);
    for (let i = 1; i < 14; i++) { const t = i / 14, x = cx - RX + 30 + t * (2 * RX - 60), y = cy + 90 + Math.sin(Math.PI * t) * 72; mk('circle', { cx: f1(x), cy: f1(y), r: 7, fill: K.yellow, opacity: .9 }, g); }
    mk('path', { d: `M${cx - 300},${cy + 40} C${cx - 290},${cy + 150} ${cx - 220},${cy + 220} ${cx - 140},${cy + 250}`, fill: 'none', stroke: 'rgba(255,255,255,.35)', 'stroke-width': 16, 'stroke-linecap': 'round' }, g);
    // pared interior al fondo y borde
    mk('ellipse', { cx, cy, rx: RX, ry: RY, fill: 'url(#gBowlIn)' }, g);
    mk('ellipse', { cx, cy, rx: RX, ry: RY, fill: 'none', stroke: K.glaze, 'stroke-width': 14 }, g);
    mk('ellipse', { cx, cy, rx: RX + 6, ry: RY + 5, fill: 'none', stroke: '#0F2E6E', 'stroke-width': 3 }, g);
    // el arroz: cúpula que asoma por encima del borde
    parts.rice = riceMound(g, cx, cy + 4, RX - 34, 250, { n: 3600, wall: 500, L: 12.5, W: 4.8, sq: .28, k: 1.5, shadow: .26 });
    // borde delantero por encima del arroz (el cuenco lo abraza)
    mk('path', { d: `M${cx - RX},${cy} A${RX},${RY} 0 0 0 ${cx + RX},${cy}`, fill: 'none', stroke: K.glaze, 'stroke-width': 14 }, g);
    mk('path', { d: `M${cx - RX - 6},${cy + 2} A${RX + 6},${RY + 5} 0 0 0 ${cx + RX + 6},${cy + 2}`, fill: 'none', stroke: '#0F2E6E', 'stroke-width': 3 }, g);
    mk('path', { d: `M${cx - RX + 10},${cy + 8} A${RX - 10},${RY - 8} 0 0 0 ${cx - 120},${cy + RY + 2}`, fill: 'none', stroke: '#FFFFFF', 'stroke-width': 5, opacity: .7 }, g);
    parts.parsley = [parsley(g, cx + 70, cy - 205, 1.25, 15), parsley(g, cx - 60, cy - 222, 1.0, -25)];
    // la cuchara de madera, sacando una cucharada por la derecha
    parts.spoon = spoon(G(g), { s: 1.0, n: 170 });
    parts.spoonBase = [cx + 190, cy - 120, 32];
    parts.spoon.g.setAttribute('transform', `translate(${cx + 190},${cy - 120}) rotate(32)`);
    parts.steam = steam(g, [[cx - 170, cy - 150], [cx + 30, cy - 190], [cx + 200, cy - 150], [cx - 40, cy - 120]], ss);
  } else {
    const RX = 450, RY = 150;
    mk('ellipse', { cx, cy: cy + 40, rx: RX + 20, ry: RY + 10, fill: 'rgba(0,0,0,.5)', filter: 'url(#fSoft)' }, g);
    mk('ellipse', { cx, cy: cy + 18, rx: RX, ry: RY, fill: '#BDB8AE' }, g);
    mk('ellipse', { cx, cy, rx: RX, ry: RY, fill: 'url(#gPlateW)', stroke: '#B5B0A6', 'stroke-width': 3 }, g);
    mk('ellipse', { cx, cy, rx: RX - 22, ry: RY - 8, fill: 'none', stroke: K.red, 'stroke-width': 6 }, g);
    mk('ellipse', { cx, cy: cy + 6, rx: RX - 110, ry: RY - 46, fill: 'rgba(225,221,212,.5)' }, g);
    // sombra del flan y el flan (cúpula moldeada, laterales casi rectos)
    mk('ellipse', { cx, cy: cy + 20, rx: 250, ry: 66, fill: 'rgba(80,60,40,.35)' }, g);
    parts.rice = riceMound(g, cx, cy + 4, 240, 300, { n: 2600, wall: 1400, L: 12, W: 4.6, sq: .28, k: 3.2, shadow: .26 });
    parts.parsley = [parsley(g, cx + 10, cy - 290, 1.4, 5)];
    parts.spoon = spoon(G(g), { s: .9, n: 130 });
    parts.spoonBase = [cx + 300, cy + 40, 40];
    parts.spoon.g.setAttribute('transform', `translate(${cx + 300},${cy + 40}) rotate(40)`);
    parts.steam = steam(g, [[cx - 120, cy - 300], [cx + 60, cy - 330], [cx + 170, cy - 260]], 1.1);
  }
  return parts;
}

const estrella = 'M0,-22 L5,-5 L22,0 L5,5 L0,22 L-5,5 L-22,0 L-5,-5Z';
const cruz = parent => { const g = G(parent); g.innerHTML = `<circle r="58" fill="${K.red}" stroke="${K.cream}" stroke-width="8"/><path d="M-24,-24 L24,24 M24,-24 L-24,24" stroke="${K.cream}" stroke-width="13" stroke-linecap="round"/>`; return g; };
const check = parent => { const g = G(parent); g.innerHTML = `<circle r="58" fill="${K.green}" stroke="${K.cream}" stroke-width="8"/><path d="M-24,2 L-6,20 L26,-18" fill="none" stroke="${K.cream}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>`; return g; };

// ---- ilustración del plato (propuestas) ----
// ================== resto del reel ==================
// ---- OLLA de acero en tres cuartos sobre el fuego. cy = centro del borde. contenido: 'agua' (cociendo), 'arroz' (seco, suelto)
function olla(parent, cx, cy, o = {}) {
  const g = G(parent), RX = o.RX || 290, RY = RX * .28, Hb = o.H || 270, P = {};
  // fogón: rejilla y llama
  const fire = G(g);
  mk('ellipse', { cx, cy: cy + Hb + 36, rx: RX * 1.05, ry: RY * .9, fill: '#141414' }, fire);
  mk('ellipse', { cx, cy: cy + Hb + 30, rx: RX * .55, ry: RY * .42, fill: '#2b2b2b', stroke: '#555', 'stroke-width': 4 }, fire);
  P.flames = [...Array(14)].map((_, i) => { const a = i / 14 * 6.283, x = cx + Math.cos(a) * RX * .9, y = cy + Hb + 34 + Math.sin(a) * RY * .7; return { e: mk('path', { d: 'M-16,0 C-16,-34 -4,-56 0,-84 C4,-56 16,-34 16,0Z', fill: 'url(#gFlame)', opacity: 0 }, fire), x, y, i, front: Math.sin(a) > 0 }; }).sort((a, b) => a.y - b.y);
  P.flames.forEach(f => fire.appendChild(f.e));
  const fireFront = [];
  // cuerpo
  mk('path', { d: `M${cx - RX},${cy} L${cx - RX},${cy + Hb} A${RX},${RY} 0 0 0 ${cx + RX},${cy + Hb} L${cx + RX},${cy}Z`, fill: 'url(#gSteel)', stroke: '#3c4247', 'stroke-width': 3 }, g);
  mk('path', { d: `M${cx - RX * .62},${cy + 20} L${cx - RX * .62},${cy + Hb - 10}`, stroke: 'rgba(255,255,255,.5)', 'stroke-width': 18, 'stroke-linecap': 'round' }, g);
  // asas
  [-1, 1].forEach(sd => mk('path', { d: `M${cx + sd * RX},${cy + 40} q${sd * 70},-6 ${sd * 78},22 q${-sd * 2},20 ${-sd * 78},20`, fill: 'none', stroke: '#2a2e32', 'stroke-width': 18, 'stroke-linecap': 'round' }, g));
  // llamas de delante, por encima del cuerpo
  const ff = G(g); P.flames.filter(f => f.front).forEach(f => ff.appendChild(f.e));
  // boca: interior y contenido
  mk('ellipse', { cx, cy, rx: RX, ry: RY, fill: '#6c737a' }, g);
  P.inner = G(g);
  mk('clipPath', { id: 'cMouth' + (o.id || '') }, g).innerHTML = `<ellipse cx="${cx}" cy="${cy}" rx="${RX - 8}" ry="${RY - 5}"/>`;
  const mouth = G(P.inner, { 'clip-path': `url(#cMouth${o.id || ''})` });
  mk('ellipse', { cx, cy: cy + 10, rx: RX - 8, ry: RY - 6, fill: 'url(#gWater)' }, mouth);
  P.rice = riceMound(mouth, cx, cy + 14, RX - 12, 0, { flat: true, n: o.n || 700, L: 11, W: 4.3, sq: .27, shadow: .3, base: false });
  P.water = G(mouth); // burbujas del hervor
  P.bub = [...Array(16)].map(() => ({ e: mk('circle', { r: 8, fill: 'rgba(255,255,255,.75)', stroke: 'rgba(160,150,130,.6)', 'stroke-width': 2, opacity: 0 }, P.water), x: cx + (rr() - .5) * RX * 1.6, y: cy + 14 + (rr() - .5) * RY * 1.2, ph: rr() }));
  mk('ellipse', { cx, cy, rx: RX, ry: RY, fill: 'none', stroke: '#e7ebee', 'stroke-width': 8 }, g);
  // tapa
  P.lid = G(g);
  const lidIn = G(P.lid);
  mk('ellipse', { cx, cy: cy + 4, rx: RX + 10, ry: RY + 6, fill: '#4b5258' }, lidIn);
  mk('path', { d: `M${cx - RX - 8},${cy} Q${cx},${cy - RY * 2.4} ${cx + RX + 8},${cy} A${RX + 8},${RY + 4} 0 0 1 ${cx - RX - 8},${cy}Z`, fill: 'url(#gLid)', stroke: '#3c4247', 'stroke-width': 3 }, lidIn);
  mk('path', { d: `M${cx - RX * .6},${cy - RY * .55} Q${cx - RX * .2},${cy - RY * 1.05} ${cx + RX * .15},${cy - RY * 1.1}`, fill: 'none', stroke: 'rgba(255,255,255,.8)', 'stroke-width': 10, 'stroke-linecap': 'round' }, lidIn);
  mk('rect', { x: cx - 46, y: cy - RY * 1.3 - 34, width: 92, height: 34, rx: 16, fill: '#22262a' }, lidIn);
  mk('rect', { x: cx - 36, y: cy - RY * 1.3 - 30, width: 40, height: 9, rx: 4, fill: 'rgba(255,255,255,.35)' }, lidIn);
  P.RX = RX; P.RY = RY; P.H = Hb; P.cx = cx; P.cy = cy;
  P.setFire = (lvl, t) => P.flames.forEach(f => { const k = lvl * (1 + .12 * Math.sin(t * 17 + f.i * 1.9)); f.e.setAttribute('transform', `translate(${f1(f.x)},${f1(f.y)}) scale(${f1(.6 + .4 * lvl)},${f1(Math.max(.01, k))})`); vis(f.e, lvl > .02 ? 1 : 0); });
  P.setBoil = (on, t) => P.bub.forEach(b => { const k = (t * 1.4 + b.ph) % 1; b.e.setAttribute('transform', `translate(${f1(b.x)},${f1(b.y)}) scale(${f1(.3 + k * 1.1)})`); vis(b.e, on * Math.sin(Math.PI * k)); });
  P.setLid = (lift, tilt = 0) => P.lid.setAttribute('transform', `translate(${f1(lift * 40)},${f1(-lift * 230)}) rotate(${f1(tilt)} ${cx} ${cy})`);
  return P;
}

// cuchara de madera sola (para remover o servir), sin arroz
function cuchara(parent, s = 1) {
  const g = G(parent);
  mk('path', { d: `M${-13 * s},0 L${-9 * s},${-420 * s} Q0,${-436 * s} ${9 * s},${-420 * s} L${13 * s},0Z`, fill: 'url(#gWood)', stroke: '#6B3E1C', 'stroke-width': 3 }, g);
  mk('ellipse', { cx: 0, cy: 34 * s, rx: 58 * s, ry: 44 * s, fill: 'url(#gWood)', stroke: '#6B3E1C', 'stroke-width': 3 }, g);
  return g;
}

// ARROZ PEGADO: un bloque apelmazado, gris y húmedo, con los granos deshechos
function pegote(parent, cx, cy, s = 1) {
  const g = G(parent, { transform: `translate(${cx},${cy}) scale(${s})` });
  mk('ellipse', { cx: 0, cy: 70, rx: 330, ry: 90, fill: 'url(#gPlateW)', stroke: '#B5B0A6', 'stroke-width': 3 }, g);
  mk('ellipse', { cx: 0, cy: 74, rx: 300, ry: 76, fill: 'none', stroke: K.red, 'stroke-width': 5, opacity: .7 }, g);
  mk('ellipse', { cx: 10, cy: 82, rx: 230, ry: 46, fill: 'rgba(190,180,150,.55)' }, g); // agua que suelta
  mk('path', { d: 'M-200,70 C-215,10 -170,-60 -100,-80 C-40,-110 40,-104 100,-84 C170,-60 215,0 200,66 C150,96 -140,100 -200,70Z', fill: 'url(#gPaste)', stroke: '#8f8672', 'stroke-width': 4 }, g);
  for (let i = 0; i < 60; i++) { const x = (rr() - .5) * 340, y = -60 + rr() * 120; if (Math.abs(x) > 190 - Math.abs(y) * .3) continue; mk('ellipse', { cx: f1(x), cy: f1(y), rx: 12, ry: 5, fill: 'none', stroke: 'rgba(140,128,105,.45)', 'stroke-width': 2, transform: `rotate(${f1(rr() * 180)} ${f1(x)} ${f1(y)})` }, g); }
  mk('path', { d: 'M-120,-50 C-60,-80 20,-84 70,-70', fill: 'none', stroke: 'rgba(255,255,255,.65)', 'stroke-width': 14, 'stroke-linecap': 'round' }, g);
  [[-60, 20], [50, -10], [120, 40], [-140, 40]].forEach(([x, y]) => mk('ellipse', { cx: x, cy: y, rx: 16, ry: 9, fill: 'rgba(255,255,255,.5)' }, g));
  return g;
}

// reloj de reposo: anillo que se llena y la cifra «5 min»
function relojMin(parent, x, y, txt) {
  const g = G(parent, { transform: `translate(${x},${y})` });
  mk('circle', { r: 120, fill: 'rgba(20,12,6,.85)', stroke: K.cream, 'stroke-width': 8 }, g);
  const arc = mk('circle', { r: 96, fill: 'none', stroke: K.yellow, 'stroke-width': 22, 'stroke-dasharray': '603 603', 'stroke-dashoffset': 603, transform: 'rotate(-90)', 'stroke-linecap': 'round' }, g);
  const tx = mk('text', { x: 0, y: 22, 'text-anchor': 'middle', fill: K.cream, 'font-family': 'Inter', 'font-weight': 800, 'font-size': 54 }, g); tx.textContent = txt;
  return { g, set: k => arc.setAttribute('stroke-dashoffset', f1(603 * (1 - k))) };
}
// cuchara tachada (prohibido remover)
function sinCuchara(parent, x, y) {
  const g = G(parent, { transform: `translate(${x},${y})` });
  mk('circle', { r: 104, fill: 'rgba(20,12,6,.8)', stroke: K.red, 'stroke-width': 14 }, g);
  const c = cuchara(G(g, { transform: 'rotate(35) translate(0,70) scale(.33)' }), 1);
  mk('path', { d: 'M-70,-70 L70,70', stroke: K.red, 'stroke-width': 16, 'stroke-linecap': 'round' }, g);
  return g;
}

const estrellas = (root, pts) => pts.map(([x, y], i) => ({ g: mk('path', { d: estrella, fill: '#FFF3C8' }, root), x, y, i }));
const brillar = (spk, t, on = 1) => spk.forEach(s => { const k = .5 + .5 * Math.sin(t * 3 + s.i * 1.7); s.g.setAttribute('transform', `translate(${s.x},${s.y}) scale(${f1(.4 + k * .8)}) rotate(${f1(t * 40)})`); s.g.setAttribute('opacity', f1(k * .9 * on)); });
const marca = (el, x, y, lt, at) => { const k = eBack(clamp(p(lt, at, .35))); el.setAttribute('transform', `translate(${x},${y}) scale(${f1(k * (1 + .05 * Math.sin(lt * 7)))})`); vis(el, k > .01 ? 1 : 0); };

// granos que caen de la cuchara
function caida(parent, n, x0, y0, wid) {
  const gs = [...Array(n)].map((_, i) => ({ e: grain(parent, 0, 0, rr() * 180, 11, 4.3, .9, .2), x: x0 + (rr() - .5) * wid, ph: rr(), sp: .8 + rr() * .5 }));
  return (t, on = 1, sc = 1) => gs.forEach(q => { const k = (t * q.sp * .9 + q.ph) % 1; q.e.setAttribute('transform', `translate(${f1(q.x)},${f1(y0 + k * k * 260 * sc)}) rotate(${f1(q.ph * 360 + t * 200)}) scale(${sc})`); vis(q.e, on * Math.min(1, (1 - k) * 4)); });
}

// ---- escenas propias: gancho, error/arreglo (distintivo + título) y cierre ----
SCENES.gancho = ({ s, add }) => {
  add(md(s.title), 'c title hk', 'top:280px;padding:0 30px', { instant: true });
  add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1560px', { instant: true });
};
SCENES.error = ({ s, add }) => {
  add(`<span class="badge ${s.tono || 'mal'}">${s.badge}</span>`, 'c', 'top:240px', { at: .02 });
  add(md(s.title), 'c title', `top:320px;padding:0 50px;font-size:${s.titleSize || 100}px`, { at: .06, dy: 60 });
};
SCENES.cierre = ({ s, add }) => {
  add(md(s.title), 'c title', `top:290px;padding:0 50px;font-size:${s.titleSize || 108}px`, { at: .05, dy: 60 });
};

// ---- GANCHO: 0–0,9 s el cuenco de arroz suelto (acercándose, vapor, granos que caen de la cuchara);
//      corte a 0,9 s: el arroz pegado (✕); corte a 1,7 s: primerísimo plano de la cucharada suelta y humeante ----
ILL.gancho = (box, o) => {
  const svg = page(box, DEFS + `<linearGradient id="gFade" x1="0" x2="0" gradientUnits="userSpaceOnUse" y1="560" y2="720"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#fff"/></linearGradient><mask id="mFade"><rect x="0" y="0" width="1080" height="1920" fill="url(#gFade)"/></mask>`), root = G(svg), cx = 540, cy = 1040;
  const w1 = G(root), z1 = G(w1); const P = plato(z1, cx, cy, 'a', .55);
  const fall1 = caida(G(z1), 6, cx + 215, cy - 60, 60);
  const V = check(w1);
  const w2 = G(root), z2 = G(w2); _s = 31; pegote(z2, cx, 1060, 1.25);
  const stuck = G(z2); cuchara(stuck, .85);
  const X = cruz(w2);
  const w3 = G(root, { mask: 'url(#mFade)' }), z3 = G(w3); _s = 53;
  const sp = spoon(G(z3, { transform: `translate(${cx - 10},${980}) rotate(-12) scale(3.1)` }), { s: 1, n: 260 });
  const fall3 = caida(G(z3), 10, cx - 30, 1150, 360);
  const st3 = steam(z3, [[cx - 160, 860], [cx + 40, 830], [cx + 200, 870]], .55);
  const spk = estrellas(root, [[150, 760], [980, 960], [960, 1320], [120, 1300]]);
  return (lt, D, t) => {
    const c1 = .9, c2 = 1.7;
    vis(w1, lt < c1 ? 1 : 0); vis(w2, lt >= c1 && lt < c2 ? 1 : 0); vis(w3, lt >= c2 ? 1 : 0);
    zoomAt(z1, cx, cy, lerp(1, 1.07, eInOut(p(lt, 0, c1))));
    const [sx, sy, sa] = P.spoonBase, up = Math.sin(Math.min(1, lt / c1) * Math.PI / 2) * 40;
    P.spoon.g.setAttribute('transform', `translate(${sx},${sy - up}) rotate(${sa})`);
    fall1(t, 1); P.steam.set(t + 2);
    V.setAttribute('transform', `translate(905,780) scale(${f1(1 + .06 * Math.sin(lt * 6))})`);
    zoomAt(z2, cx, 1060, lerp(1.02, 1.08, p(lt, c1, c2 - c1)));
    stuck.setAttribute('transform', `translate(${cx + 30 + Math.sin(lt * 14) * 3},1000) rotate(${f1(8 + Math.sin(lt * 14) * 1.5)})`);
    marca(X, 190, 800, lt, c1 - .36);
    zoomAt(z3, cx, 1000, lerp(1, 1.06, eOut(p(lt, c2, D - c2))));
    fall3(t, 1, 1.4); st3.set(t);
    brillar(spk, t, lt >= c2 || lt < c1 ? 1 : 0);
  };
};

// ---- ERROR 1: removerlo mientras cuece: la cuchara da vueltas, sale espuma de almidón y el arroz se apelmaza ----
ILL.remover = (box, o) => {
  const svg = page(box, DEFS), root = G(svg); _s = 101;
  const P = olla(root, 540, 930, { id: 'r', n: 650 }); P.setLid(9); vis(P.lid, 0);
  const foam = G(P.inner), blobs = [...Array(14)].map((_, i) => ({ e: mk('ellipse', { rx: 46, ry: 17, fill: 'rgba(250,248,242,.95)', stroke: 'rgba(190,180,160,.6)', 'stroke-width': 2, opacity: 0 }, foam), a: rr() * 6.283, r: .2 + rr() * .6, d: i / 14 }));
  const spn = G(root); cuchara(G(spn, { transform: 'rotate(14)' }), .72);
  const X = cruz(root);
  return (lt, D, t) => {
    appear(root, lt); P.setFire(1, t); P.setBoil(1 - p(lt, D * .3, D * .4) * .7, t);
    const a = lt * 6.5, x = 540 + Math.cos(a) * 150, y = 950 + Math.sin(a) * 34;
    spn.setAttribute('transform', `translate(${f1(x)},${f1(y)}) rotate(${f1(Math.cos(a) * 10)})`);
    blobs.forEach(b => { const k = clamp(p(lt, .3 + b.d * D * .5, .5)); b.e.setAttribute('transform', `translate(${f1(540 + Math.cos(b.a + lt * .8) * 250 * b.r)},${f1(946 + Math.sin(b.a + lt * .8) * 60 * b.r)}) scale(${f1(.4 + k * (1.1 + .1 * Math.sin(t * 5 + b.a)))})`); vis(b.e, k); });
    marca(X, 900, 760, lt, D * .45);
  };
};

// ---- ARREGLO 1: fuego al mínimo, tapada, sin cuchara ----
ILL.minimo = (box, o) => {
  const svg = page(box, DEFS), root = G(svg); _s = 151;
  const P = olla(root, 560, 860, { id: 'm' });
  const NO = sinCuchara(root, 175, 1265), V = check(root);
  const st = steam(root, [[300, 870], [820, 870]], .35);
  return (lt, D, t) => {
    appear(root, lt);
    P.setFire(lerp(1, .32, eInOut(p(lt, .2, .8))), t); P.setLid(0, Math.sin(t * 9) * .3 * p(lt, 0, .5));
    st.set(t, .7); marca(NO, 175, 1265, lt, .5); marca(V, 925, 1250, lt, D * .55);
  };
};

// ---- ERROR 2: levantar la tapa para mirar: sale una nube de vapor ----
ILL.tapa = (box, o) => {
  const svg = page(box, DEFS), root = G(svg); _s = 201;
  const P = olla(root, 540, 900, { id: 't' });
  const puff = G(root, { filter: 'url(#fSteam)' }), cl = [...Array(9)].map((_, i) => ({ e: mk('circle', { r: 70, fill: '#FFFFFF', opacity: 0 }, puff), a: -Math.PI / 2 + (i - 4) * .3, d: .7 + rr() * .5 }));
  const X = cruz(root);
  return (lt, D, t) => {
    appear(root, lt); P.setFire(.35, t);
    const lift = eOut(clamp(p(lt, .35, .45))); P.setLid(lift * .78, -lift * 16); P.setBoil(.6, t);
    cl.forEach(c => { const k = clamp(p(lt, .45, 2.6 * c.d)); c.e.setAttribute('transform', `translate(${f1(540 + Math.cos(c.a) * 260 * k * c.d)},${f1(880 + Math.sin(c.a) * 210 * k)}) scale(${f1(.5 + k * 1.3)})`); c.e.setAttribute('opacity', f1(.85 * Math.sin(Math.PI * Math.min(1, .15 + k * .95)))); });
    marca(X, 900, 1210, lt, D * .45);
  };
};

// ---- ARREGLO 2: tapa puesta hasta que se consuma el agua ----
ILL.tapada = (box, o) => {
  const svg = page(box, DEFS), root = G(svg); _s = 251;
  const P = olla(root, 540, 880, { id: 'td' });
  const V = check(root), st = steam(root, [[280, 900], [800, 890]], .35);
  // indicador del agua: en el lateral, una ventana en corte que muestra cómo baja el agua y el arroz se hincha
  const win = G(root); mk('clipPath', { id: 'cWin' }, win).innerHTML = `<rect x="400" y="960" width="280" height="150" rx="22"/>`;
  const wg = G(win, { 'clip-path': 'url(#cWin)' });
  mk('rect', { x: 400, y: 960, width: 280, height: 150, fill: '#3a3f44' }, wg);
  const wat = mk('rect', { x: 400, y: 990, width: 280, height: 140, fill: 'rgba(150,200,230,.75)' }, wg);
  const rg = G(wg); _s = 261; riceMound(rg, 540, 1080, 150, 0, { flat: true, n: 160, L: 11, W: 4.2, sq: .25, base: false, shadow: .3 });
  mk('rect', { x: 400, y: 960, width: 280, height: 150, rx: 22, fill: 'none', stroke: '#e7ebee', 'stroke-width': 6 }, win);
  return (lt, D, t) => {
    appear(root, lt); P.setFire(.32, t); P.setLid(0, Math.sin(t * 9) * .25);
    const k = eInOut(p(lt, .3, D * .6)); wat.setAttribute('y', f1(lerp(990, 1080, k))); rg.setAttribute('transform', `translate(0,${f1(lerp(20, -18, k))})`);
    st.set(t, .6); marca(V, 920, 760, lt, D * .6);
  };
};

// ---- ERROR 3: servirlo nada más apagar: sale pegado y húmedo ----
ILL.servir = (box, o) => {
  const svg = page(box, DEFS), root = G(svg); _s = 301;
  const w1 = G(root); const P = olla(w1, 540, 860, { id: 's' });
  const w2 = G(root); pegote(w2, 540, 1050, 1.35);
  const spn = G(w2); cuchara(G(spn), .6);
  const X = cruz(root);
  return (lt, D, t) => {
    appear(root, lt);
    const c = D * .4; vis(w1, lt < c ? 1 : 0); vis(w2, lt >= c ? 1 : 0);
    P.setFire(clamp(1 - p(lt, .1, .4)) * .4, t); P.setLid(eOut(clamp(p(lt, .55, .4))) * .8, -10 * clamp(p(lt, .55, .4)));
    const k = eOut(clamp(p(lt, c, .5)));
    spn.setAttribute('transform', `translate(${f1(720 + 40 * (1 - k))},${f1(960 - 100 * (1 - k))}) rotate(${f1(40 - 15 * k)})`);
    marca(X, 900, 780, lt, c + .3);
  };
};

// ---- ARREGLO 3: reposo de 5 min, tapado y sin fuego ----
ILL.reposo = (box, o) => {
  const svg = page(box, DEFS), root = G(svg); _s = 351;
  const P = olla(root, 420, 900, { id: 'rp', RX: 250 });
  const R = relojMin(root, 860, 900, o.txt || '5 min'), V = check(root);
  const st = steam(root, [[260, 900], [600, 890]], .3);
  return (lt, D, t) => {
    appear(root, lt); P.setFire(0, t); P.setLid(0, 0);
    R.set(eInOut(p(lt, .3, D * .7))); st.set(t, .5);
    marca(V, 860, 1100, lt, D * .78);
  };
};

// ---- CIERRE: el mismo cuenco del arranque, más cerca, con vapor, granos que caen y destellos ----
ILL.final = (box, o) => {
  const svg = page(box, DEFS), root = G(svg), cx = 540, cy = 1080;
  const z = G(root); const P = plato(z, cx, cy, 'a', .55);
  const fall = caida(G(z), 6, cx + 215, cy - 60, 60);
  const spk = estrellas(root, [[150, 780], [930, 820], [960, 1330], [120, 1290], [780, 700]]);
  const sweep = mk('ellipse', { rx: 34, ry: 220, fill: '#fff', opacity: 0 }, root);
  return (lt, D, t) => {
    appear(root, lt);
    zoomAt(z, cx, cy, lerp(1, 1.07, eInOut(p(lt, 0, D))));
    const [sx, sy, sa] = P.spoonBase, up = Math.sin(clamp(lt / 1.2) * Math.PI / 2) * 40;
    P.spoon.g.setAttribute('transform', `translate(${sx},${sy - up}) rotate(${sa})`);
    fall(t, 1); P.steam.set(t + 2);
    const sw = p(lt, .5, 1.1); sweep.setAttribute('transform', `translate(${f1(lerp(150, 930, sw))},${cy - 80}) rotate(22)`); sweep.setAttribute('opacity', f1(Math.sin(Math.PI * sw) * .25));
    brillar(spk, t);
  };
};

ILL.plato = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const P = plato(root, 540, o.cy || 1000, o.v || 'a');
  return (lt, D, t) => { P.steam.set(1.2); };
};
