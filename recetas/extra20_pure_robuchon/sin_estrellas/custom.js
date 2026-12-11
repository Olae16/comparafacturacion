// Extra 20 · Puré de patatas de Joël Robuchon — ilustraciones, escenas y fondo propios.
// Se ejecuta dentro de engine.html (helpers: mk, div, pop, p, lerp, eBack, eOut, eInOut, clamp, rnd, hexMix, steamD, md, chipHTML, ILL, SCENES…).
// Todo se dibuja en coordenadas de página (1080×1920). En los pasos, las ilustraciones quedan entre y≈720
// (debajo de títulos y chips) e y≈1410 (encima de los subtítulos). Nada animado cruza un texto.
// Sin logotipos, flores, muñecos ni símbolos de ninguna guía: las estrellas solo se nombran en el texto.

const page = (box, defs = '') => {
  box.innerHTML = `<svg viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:visible"><defs>${defs}</defs></svg>`;
  return box.firstChild;
};
const PURE = { a: '#fff3cf', b: '#f2d98f', groove: '#dcbd6a', hi: '#fffbea' };
const BUT = { top: '#ffe27a', front: '#f2c94c', side: '#e0b23a', melt: '#f7d556' };

// ---- fondo: mantel de bistró (cuadros muy suaves) y luz cálida que respira; fijo, detrás de todo ----
(() => {
  const DECO = document.getElementById('deco');
  const svg = page(DECO, `<pattern id="vichy" width="120" height="120" patternUnits="userSpaceOnUse">
      <rect width="120" height="120" fill="none"/><rect width="60" height="120" fill="rgba(255,246,226,.025)"/><rect width="120" height="60" fill="rgba(255,246,226,.025)"/></pattern>
    <radialGradient id="luzPR" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#f6cf5a" stop-opacity=".22"/><stop offset="1" stop-color="#f6cf5a" stop-opacity="0"/></radialGradient>`);
  mk('rect', { x: 0, y: 1380, width: 1080, height: 540, fill: 'url(#vichy)' }, svg);
  const luz = mk('ellipse', { cx: 540, cy: 1150, rx: 560, ry: 420, fill: 'url(#luzPR)' }, svg);
  window.ON_RENDER = t => luz.setAttribute('opacity', .75 + .25 * Math.sin(t * .9));
})();

// ---- escenas propias ----
SCENES.gancho = ({ s, add }) => {
  add(s.badge, 'rn', '', { instant: true });
  add(md(s.title), 'c title hk', 'top:286px;padding:0 30px', { instant: true });
  add(`<span>${s.sub}</span>`, 'c sub hk', `top:${s.subTop || 654}px`, { instant: true });
};
SCENES.cierre = ({ s, add, anims }) => {
  add(md(s.title), 'c title', 'top:262px;padding:0 50px;font-size:112px', { at: .05, dy: 60 });
  const cw = add('', 'chips', 'left:50px;right:50px;top:516px', { at: 0, raw: true });
  const ch = div('chip cta', chipHTML(s.chip), null, cw); anims.push([ch, { at: .3, scale: .6, dy: 20 }]);
  add(md(s.sub), 'c sub', 'top:632px;padding:0 70px', { at: .5 });
};

// ---- piezas comunes ----
const blob = (cx, cy, rx, ry, t, amp = .06, n = 30, ph = 0) => {
  let d = '';
  for (let i = 0; i <= n; i++) {
    const a = i / n * Math.PI * 2, r = 1 + amp * (Math.sin(a * 3 + t * 1.2 + ph) * .6 + Math.sin(a * 5 - t * .8 + ph) * .4);
    d += (i ? ' L' : 'M') + (cx + Math.cos(a) * rx * r).toFixed(1) + ',' + (cy + Math.sin(a) * ry * r).toFixed(1);
  }
  return d + ' Z';
};
// espiral de surcos sobre el puré (rot = giro, la cuchara la va dibujando)
const spiral = (cx, cy, R, flat, rot, turns = 3.2) => {
  let d = '';
  const N = 120;
  for (let i = 0; i <= N; i++) {
    const a = i / N * Math.PI * 2 * turns, r = R * (1 - i / N * .92);
    d += (i ? ' L' : 'M') + (cx + Math.cos(a + rot) * r).toFixed(1) + ',' + (cy + Math.sin(a + rot) * r * flat).toFixed(1);
  }
  return d;
};
// dado de mantequilla en perspectiva (s = lado)
const cube = (g, s) => {
  const c = mk('g', {}, g), h = s * .45;
  mk('path', { d: `M${-s / 2},${-h / 2} L${s / 2},${-h / 2} L${s / 2},${s * .6 - h / 2} L${-s / 2},${s * .6 - h / 2} Z`, fill: BUT.front, stroke: '#d6a92f', 'stroke-width': 2 }, c);
  mk('path', { d: `M${-s / 2},${-h / 2} L${-s / 2 + h},${-h / 2 - h} L${s / 2 + h},${-h / 2 - h} L${s / 2},${-h / 2} Z`, fill: BUT.top, stroke: '#d6a92f', 'stroke-width': 2 }, c);
  mk('path', { d: `M${s / 2},${-h / 2} L${s / 2 + h},${-h / 2 - h} L${s / 2 + h},${s * .6 - h / 2 - h} L${s / 2},${s * .6 - h / 2} Z`, fill: BUT.side, stroke: '#d6a92f', 'stroke-width': 2 }, c);
  return c;
};
const spatula = g => { const t = mk('g', {}, g);
  mk('rect', { x: -11, y: -330, width: 22, height: 270, rx: 11, fill: '#b47a46' }, t);
  mk('path', { d: 'M-40,-70 L40,-70 Q46,20 0,34 Q-46,20 -40,-70 Z', fill: '#c98d55', stroke: '#9c6a3a', 'stroke-width': 3 }, t);
  return t; };
const whisk = g => { const t = mk('g', {}, g);
  mk('rect', { x: -14, y: -330, width: 28, height: 110, rx: 14, fill: '#2b2b2b' }, t);
  [-1, -.5, 0, .5, 1].forEach(k => mk('path', { d: `M${k * 8},-224 Q${k * 74},-40 0,30 Q${-k * 74},-40 ${-k * 8},-224`, stroke: '#c9d0d6', 'stroke-width': 6, fill: 'none' }, t));
  return t; };
const timer = (svg, x, y, unit) => {
  const g = mk('g', { transform: `translate(${x},${y})` }, svg);
  mk('circle', { r: 74, fill: 'rgba(8,20,15,.78)', stroke: 'rgba(255,246,226,.25)', 'stroke-width': 12 }, g);
  const arc = mk('circle', { r: 74, fill: 'none', stroke: '#F6CF5A', 'stroke-width': 12, 'stroke-linecap': 'round', transform: 'rotate(-90)', 'stroke-dasharray': 465, 'stroke-dashoffset': 465 }, g);
  const num = mk('text', { y: 10, 'text-anchor': 'middle', 'font-family': 'Inter', 'font-weight': 800, 'font-size': 60, 'letter-spacing': -2, fill: '#FFF6E2' }, g);
  const u = mk('text', { y: 46, 'text-anchor': 'middle', 'font-family': 'Inter', 'font-weight': 800, 'font-size': 26, fill: '#F6CF5A' }, g); u.textContent = unit;
  return { g, set: (k, to) => { arc.setAttribute('stroke-dashoffset', 465 * (1 - k)); num.textContent = Math.round(k * to); } };
};

// ======================= PLATO con el puré terminado =======================
// mode 'hook': ya servido en el fotograma 0; la cuchara va trazando la espiral, el dado de mantequilla se funde
//              y resbala, el charco crece, vapor y acercamiento continuo. 'done': entra y gira despacio.
ILL.plato = (box, o) => {
  const id = ++uid, mode = o.mode || 'hook';
  const cx = 540, cy = mode === 'hook' ? 1190 : 1210, sc0 = mode === 'hook' ? 1.4 : 1.18;
  const svg = page(box, `
    <radialGradient id="pp${id}" cx=".42" cy=".35" r=".75"><stop offset="0" stop-color="${PURE.a}"/><stop offset="1" stop-color="${PURE.b}"/></radialGradient>
    <radialGradient id="pl${id}" cx=".5" cy=".42" r=".6"><stop offset="0" stop-color="#ffffff"/><stop offset=".85" stop-color="#f2eee6"/><stop offset="1" stop-color="#d9d2c6"/></radialGradient>
    <radialGradient id="bm${id}" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#fff0a0"/><stop offset="1" stop-color="#eebf35"/></radialGradient>
    <clipPath id="pc${id}"><ellipse cx="0" cy="-40" rx="276" ry="86"/></clipPath>
    <linearGradient id="ps${id}" x1="0" x2="1"><stop offset="0" stop-color="#d6b660"/><stop offset=".35" stop-color="#f6e2a2"/><stop offset=".7" stop-color="#ecd185"/><stop offset="1" stop-color="#c9a750"/></linearGradient>`);
  const G = mk('g', {}, svg);
  mk('ellipse', { cx: 0, cy: 40, rx: 450, ry: 140, fill: 'rgba(0,0,0,.35)', style: 'filter:blur(14px)' }, G);
  mk('ellipse', { cx: 0, cy: 16, rx: 440, ry: 136, fill: '#cfc7ba' }, G);
  mk('ellipse', { cx: 0, cy: 0, rx: 440, ry: 134, fill: `url(#pl${id})` }, G);
  mk('ellipse', { cx: 0, cy: 8, rx: 340, ry: 102, fill: 'rgba(120,100,80,.10)' }, G);
  mk('ellipse', { cx: 0, cy: 0, rx: 440, ry: 134, fill: 'none', stroke: '#1f3a2e', 'stroke-width': 5, opacity: .5 }, G);
  // puré: montículo con volumen (base, laterales y superficie a y≈-40) + superficie con surcos
  mk('ellipse', { cx: 0, cy: 14, rx: 306, ry: 98, fill: '#d9b964' }, G);
  mk('path', { d: 'M-306,14 Q-312,-28 -276,-40 A276,86 0 0 0 276,-40 Q312,-28 306,14 A306,98 0 0 1 -306,14 Z', fill: `url(#ps${id})` }, G);
  mk('ellipse', { cx: 0, cy: -40, rx: 276, ry: 86, fill: `url(#pp${id})` }, G);
  const S = mk('g', { 'clip-path': `url(#pc${id})` }, G);
  const grooveSh = mk('path', { fill: 'none', stroke: PURE.groove, 'stroke-width': 13, 'stroke-linecap': 'round', opacity: .75 }, S);
  const grooveHi = mk('path', { fill: 'none', stroke: PURE.hi, 'stroke-width': 6, 'stroke-linecap': 'round', opacity: .9 }, S);
  const pool = mk('path', { fill: `url(#bm${id})` }, S);
  const poolHi = mk('path', { fill: 'rgba(255,255,255,.55)' }, S);
  const rivers = [0, 1, 2].map(() => mk('path', { fill: 'none', stroke: BUT.melt, 'stroke-width': 9, 'stroke-linecap': 'round', opacity: .9 }, S));
  seed = 31;
  const specks = [...Array(14)].map(() => ({ e: mk('circle', { r: 2.5 + rnd() * 2, fill: rnd() < .5 ? '#2f2a22' : '#4c7a3a' }, S), a: rnd() * 6.28, r: 60 + rnd() * 200 }));
  // dado de mantequilla que se funde
  const cb = mk('g', {}, G); cube(cb, 86);
  // cuchara (dorso dentro del puré)
  const spoon = mk('g', {}, G);
  mk('rect', { x: -10, y: -190, width: 20, height: 150, rx: 10, fill: '#cfd5da' }, spoon);
  mk('ellipse', { cx: 0, cy: -20, rx: 40, ry: 26, fill: '#e3e7eb', stroke: '#9aa1a8', 'stroke-width': 4 }, spoon);
  const steam = [0, 1, 2].map(() => mk('path', { fill: 'none', stroke: 'rgba(255,255,255,.8)', 'stroke-width': 10, 'stroke-linecap': 'round' }, G));
  return (lt, D, t) => {
    const k = clamp(lt / Math.max(D, 2.8));
    let sc = sc0, dy = 0, op = 1;
    if (mode === 'hook') sc = sc0 * (1 + .13 * eInOut(k));
    else { const e = eBack(p(lt, 0, .55)); dy = (1 - e) * 90; op = clamp(p(lt, 0, .25)); sc = sc0 * (1 + .04 * eInOut(clamp(lt / D))); }
    G.setAttribute('transform', `translate(${cx + (mode === 'hook' ? -20 * Math.sin(lt * .9) : 0)},${cy + dy}) scale(${sc})`);
    G.setAttribute('opacity', op);
    // la espiral gira (en el gancho, deprisa; en el cierre, despacio)
    const rot = mode === 'hook' ? lt * 1.9 : lt * .5;
    const sp = spiral(0, -44, 254, .31, rot);
    grooveSh.setAttribute('d', sp); grooveHi.setAttribute('d', spiral(-3, -49, 250, .31, rot));
    specks.forEach(s => { const a = s.a + rot; s.e.setAttribute('cx', Math.cos(a) * s.r); s.e.setAttribute('cy', -42 + Math.sin(a) * s.r * .3); });
    // mantequilla: en el gancho, el dado ya está blando en t=0 y se hunde; el charco crece y baja en regueros
    const melt = mode === 'hook' ? .25 + .75 * eOut(clamp(lt / 2.7)) : 1;
    const pr = 42 + melt * 70;
    pool.setAttribute('d', blob(6, -48, pr, pr * .32, t, .1));
    poolHi.setAttribute('d', blob(-pr * .25, -48 - pr * .1, pr * .35, pr * .07, t, .12, 18, 2));
    rivers.forEach((r, i) => { const a = .5 + i * 1.1 + rot * .2, len = 30 + melt * 120;
      r.setAttribute('d', `M${6 + Math.cos(a) * pr * .8},${-48 + Math.sin(a) * pr * .26} q${Math.cos(a) * len * .5},${Math.sin(a) * len * .12 + 6} ${Math.cos(a) * len},${Math.sin(a) * len * .3 + 10}`);
      r.setAttribute('opacity', mode === 'hook' ? clamp(melt * 1.3) * .85 : .85); });
    const cs = mode === 'hook' ? 1 - .62 * eInOut(clamp(lt / 2.8)) : 0;
    cb.setAttribute('transform', `translate(${10 + (1 - cs) * 10},${-74 + (1 - cs) * 24}) rotate(${-8 + lt * 3}) scale(${Math.max(cs, .001)})`);
    cb.setAttribute('opacity', cs > .02 ? 1 : 0);
    // cuchara: recorre la espiral por fuera, inclinada hacia arriba a la derecha
    const sa = (mode === 'hook' ? lt * 1.9 : lt * .5) + 2.2, sr = mode === 'hook' ? 200 - 40 * Math.sin(lt * 1.3) : 210;
    spoon.setAttribute('transform', `translate(${Math.cos(sa) * sr},${-40 + Math.sin(sa) * sr * .31}) rotate(${40 + Math.sin(lt * 1.6) * 6})`);
    spoon.setAttribute('opacity', mode === 'hook' ? 1 : clamp(1 - p(lt, D * .45, .4)));
    steam.forEach((s, i) => { s.setAttribute('d', steamD(-90 + i * 90, -100, i, t + i * .5, 150)); s.setAttribute('opacity', .32 + .2 * Math.sin(t * 2 + i * 2)); });
  };
};

// ======================= BLOQUE de mantequilla que se corta en dados =======================
ILL.bloque = (box, o) => {
  const svg = page(box, `<linearGradient id="tabla" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#c98f56"/><stop offset="1" stop-color="#9a6537"/></linearGradient>`);
  const G = mk('g', {}, svg);
  // tabla de madera
  mk('ellipse', { cx: 540, cy: 1352, rx: 420, ry: 40, fill: 'rgba(0,0,0,.3)', style: 'filter:blur(10px)' }, G);
  mk('path', { d: 'M150,1180 L930,1180 L990,1320 L90,1320 Z', fill: 'url(#tabla)' }, G);
  mk('path', { d: 'M90,1320 L990,1320 L990,1346 L90,1346 Z', fill: '#7d4f2a' }, G);
  for (let i = 0; i < 5; i++) mk('path', { d: `M${190 + i * 30},${1200 + i * 24} L${890 - i * 6},${1200 + i * 24}`, stroke: 'rgba(90,50,20,.18)', 'stroke-width': 3 }, G);
  // papel abierto
  mk('path', { d: 'M260,1290 L300,1170 L800,1170 L830,1290 Z', fill: '#fbf7ee', stroke: '#e5dccb', 'stroke-width': 3 }, G);
  mk('path', { d: 'M300,1170 L340,1110 L760,1110 L800,1170 Z', fill: '#efe7d7' }, G);
  // el bloque: 5 columnas que se separan tras cada corte
  const N = 5, X0 = 340, BW = 400, w = BW / N, top = 1100, h = 140, dep = 46;
  const cols = [...Array(N)].map((_, i) => { const g = mk('g', {}, G);
    mk('rect', { x: X0 + i * w, y: top, width: w + .5, height: h, fill: BUT.front }, g);
    mk('path', { d: `M${X0 + i * w},${top} L${X0 + i * w + dep},${top - dep} L${X0 + (i + 1) * w + dep},${top - dep} L${X0 + (i + 1) * w},${top} Z`, fill: BUT.top }, g);
    const side = mk('path', { d: `M${X0 + (i + 1) * w},${top} L${X0 + (i + 1) * w + dep},${top - dep} L${X0 + (i + 1) * w + dep},${top + h - dep} L${X0 + (i + 1) * w},${top + h} Z`, fill: BUT.side }, g);
    mk('rect', { x: X0 + i * w, y: top + 10, width: w, height: 8, fill: 'rgba(255,255,255,.25)' }, g);
    return { g, side }; });
  // cuchillo
  const knife = mk('g', { opacity: 0 }, svg);
  mk('path', { d: 'M-10,-200 L22,-200 L22,60 Q8,110 -10,60 Z', fill: '#e6eaee', stroke: '#9aa1a8', 'stroke-width': 4 }, knife);
  mk('rect', { x: -14, y: -360, width: 40, height: 160, rx: 16, fill: '#2b2b2b' }, knife);
  // frío: escarcha que brilla en el bloque
  const frost = [...Array(8)].map((_, i) => mk('path', { d: 'M0,-12 L0,12 M-10,-6 L10,6 M-10,6 L10,-6', stroke: '#bfe6ff', 'stroke-width': 4, 'stroke-linecap': 'round' }, G));
  return (lt, D, t) => {
    const ent = eBack(p(lt, 0, .5)); svg.style.opacity = clamp(p(lt, 0, .25)); svg.style.transform = `translateY(${(1 - ent) * 80}px)`;
    const T = clamp(lt / D), cutsAt = [.5, .62, .74, .86];
    let off = 0;
    cols.forEach((c, i) => { if (i > 0) off += 22 * eOut(clamp((T - cutsAt[i - 1] - .03) / .06)); c.g.setAttribute('transform', `translate(${off - 44 * eOut(clamp((T - .5) / .4))},0)`); c.side.setAttribute('opacity', i === N - 1 || off > 0 ? 1 : 0); });
    // el cuchillo baja en cada corte
    const ci = cutsAt.findIndex(a => T >= a - .07 && T < a + .05);
    if (ci >= 0) { const q = clamp((T - (cutsAt[ci] - .07)) / .09);
      let x = X0 + (ci + 1) * w - 44 * eOut(clamp((T - .5) / .4)); for (let j = 0; j < ci; j++) x += 22;
      knife.setAttribute('opacity', 1); knife.setAttribute('transform', `translate(${x - 6},${lerp(top - 60, top + 40, eInOut(q))}) scale(.7)`);
    } else knife.setAttribute('opacity', 0);
    frost.forEach((f, i) => { const tw = Math.sin(t * 3 + i * 1.7); f.setAttribute('transform', `translate(${X0 + 30 + i * 48},${top + 40 + (i % 3) * 30}) scale(${.6 + .3 * tw})`); f.setAttribute('opacity', clamp(.4 + .5 * tw) * (1 - clamp((T - .45) / .1))); });
  };
};

// ======================= EL ERROR: batidora → puré chicle =======================
ILL.chicle = (box, o) => {
  const id = ++uid;
  const svg = page(box, `<linearGradient id="bw${id}" x1="0" x2="1"><stop offset="0" stop-color="#cfd6dc"/><stop offset=".4" stop-color="#f7fafc"/><stop offset="1" stop-color="#b9c2ca"/></linearGradient>
    <clipPath id="cc${id}"><ellipse cx="540" cy="1080" rx="290" ry="70"/></clipPath>`);
  const G = mk('g', {}, svg);
  mk('ellipse', { cx: 540, cy: 1370, rx: 280, ry: 34, fill: 'rgba(0,0,0,.3)', style: 'filter:blur(8px)' }, G);
  mk('ellipse', { cx: 540, cy: 1070, rx: 330, ry: 86, fill: '#c6ced5' }, G);
  const surf = mk('ellipse', { cx: 540, cy: 1080, rx: 290, ry: 70, fill: '#e6dcbc' }, G);
  const S = mk('g', { 'clip-path': `url(#cc${id})` }, G);
  const sw = mk('path', { fill: 'none', stroke: '#cbbd93', 'stroke-width': 12, 'stroke-linecap': 'round' }, S);
  const gloss = mk('ellipse', { cx: 470, cy: 1066, rx: 120, ry: 16, fill: 'rgba(255,255,255,.35)' }, S);
  // batidora de mano (detrás del borde delantero)
  const bl = mk('g', {}, svg);
  mk('rect', { x: -48, y: -360, width: 96, height: 230, rx: 40, fill: '#ececec', stroke: '#b9b9b9', 'stroke-width': 4 }, bl);
  mk('rect', { x: -18, y: -300, width: 36, height: 50, rx: 10, fill: '#d23a3a' }, bl);
  mk('rect', { x: -16, y: -134, width: 32, height: 170, fill: '#c9ced4' }, bl);
  mk('path', { d: 'M-50,30 Q0,0 50,30 L44,62 L-44,62 Z', fill: '#aab2b9' }, bl);
  const lines = [0, 1, 2, 3].map(i => mk('path', { stroke: 'rgba(255,246,226,.7)', 'stroke-width': 6, 'stroke-linecap': 'round', fill: 'none' }, svg));
  // borde delantero del bol
  mk('path', { d: 'M210,1070 A330,86 0 0 0 870,1070 Q860,1310 540,1350 Q220,1310 210,1070 Z', fill: `url(#bw${id})` }, G);
  mk('path', { d: 'M260,1130 Q290,1260 400,1310', stroke: 'rgba(255,255,255,.75)', 'stroke-width': 14, fill: 'none', 'stroke-linecap': 'round' }, G);
  // cuchara que levanta el puré elástico (por delante de todo)
  const strand = mk('path', { fill: '#e2d6b0', stroke: '#c9b98b', 'stroke-width': 3 }, svg);
  const spoon = mk('g', { opacity: 0 }, svg);
  mk('rect', { x: -10, y: -300, width: 20, height: 270, rx: 10, fill: '#cfd5da' }, spoon);
  mk('ellipse', { cx: 0, cy: 0, rx: 46, ry: 32, fill: '#e3e7eb', stroke: '#9aa1a8', 'stroke-width': 4 }, spoon);
  mk('ellipse', { cx: 0, cy: 6, rx: 36, ry: 20, fill: '#e2d6b0' }, spoon);
  return (lt, D, t) => {
    const ent = eBack(p(lt, 0, .5)); svg.style.opacity = clamp(p(lt, 0, .25)); svg.style.transform = `translateY(${(1 - ent) * 80}px)`;
    const T = clamp(lt / D), A = T < .42;
    // fase 1: batidora que vibra y remueve
    const out = eInOut(clamp((T - .36) / .12));
    bl.setAttribute('transform', `translate(${560 + Math.sin(lt * 60) * 3},${1095 - out * 420 + Math.cos(lt * 47) * 2})`);
    bl.setAttribute('opacity', 1 - clamp((T - .44) / .06));
    lines.forEach((l, i) => { const a = i * 1.6 + lt * 9; l.setAttribute('d', `M${560 + Math.cos(a) * 110},${1040 + Math.sin(a) * 26} q${Math.cos(a + 1) * 30},${Math.sin(a + 1) * 8} ${Math.cos(a + 2) * 50},${Math.sin(a + 2) * 12}`); l.setAttribute('opacity', A ? .8 : 0); });
    let d = ''; for (let i = 0; i <= 50; i++) { const a = i / 50 * Math.PI * 5 + lt * (A ? 9 : 1), r = 250 * (1 - i / 60); d += (i ? ' L' : 'M') + (540 + Math.cos(a) * r).toFixed(1) + ',' + (1080 + Math.sin(a) * r * .24).toFixed(1); }
    sw.setAttribute('d', d);
    // fase 2: la cuchara sube y el puré se estira como chicle (hilo que oscila sin romperse)
    const q = clamp((T - .45) / .4), up = eInOut(q), wob = Math.sin(lt * 5) * 18 * q;
    const sx = 600 + wob * .6, sy = 1080 - up * 300;
    spoon.setAttribute('opacity', T > .43 ? 1 : 0);
    spoon.setAttribute('transform', `translate(${sx},${sy}) rotate(${-18 + wob * .3})`);
    if (T > .43) {
      const wt = 22 - 10 * up, wb = 70 - 20 * up, mx = 560 + wob, my = (sy + 1080) / 2;
      strand.setAttribute('d', `M${sx - wt},${sy + 10} C${mx - wt * .6},${my - 40} ${mx - wb * .4},${my + 40} ${560 - wb},${1084}
        L${560 + wb},${1084} C${mx + wb * .4},${my + 40} ${mx + wt * .6},${my - 40} ${sx + wt},${sy + 10} Z`);
      strand.setAttribute('opacity', 1);
    } else strand.setAttribute('opacity', 0);
    gloss.setAttribute('opacity', .25);
    surf.setAttribute('fill', hexMix('#efe2b8', '#ddd3b2', T));
  };
};

// ======================= CAZO de cobre =======================
// mode: 'cuece' (patatas con piel en agua que tiembla, temporizador 25 min), 'pasa' (pasapurés que gira encima),
//       'seca' (pulpa con espátula y mucho vapor, 5 min), 'mantequilla' (dados que caen y se funden),
//       'leche' (chorro de leche caliente y varillas; brillo)
ILL.cazo = (box, o) => {
  const id = ++uid, mode = o.mode || 'cuece', CX = 520, TOP = 1060, RX = 290, RY = 70, BOT = 1350;
  const svg = page(box, `
    <linearGradient id="cu${id}" x1="0" x2="1"><stop offset="0" stop-color="#6e3317"/><stop offset=".18" stop-color="#b8622f"/><stop offset=".38" stop-color="#f2ae78"/><stop offset=".55" stop-color="#c9733d"/><stop offset=".82" stop-color="#e59a61"/><stop offset="1" stop-color="#6e3317"/></linearGradient>
    <radialGradient id="pu${id}" cx=".42" cy=".4" r=".7"><stop offset="0" class="p1" stop-color="${PURE.a}"/><stop offset="1" class="p2" stop-color="${PURE.b}"/></radialGradient>
    <radialGradient id="wa${id}" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#cfe6ec"/><stop offset="1" stop-color="#7fa7b3"/></radialGradient>
    <clipPath id="in${id}"><ellipse cx="${CX}" cy="${TOP + 8}" rx="${RX - 18}" ry="${RY - 14}"/></clipPath>`);
  const G = mk('g', {}, svg);
  mk('ellipse', { cx: CX, cy: BOT + 16, rx: 330, ry: 36, fill: 'rgba(0,0,0,.35)', style: 'filter:blur(10px)' }, G);
  // mango (hierro) hacia la derecha
  mk('path', { d: `M${CX + RX - 20},${TOP + 70} L1050,${TOP + 10}`, stroke: '#2f3337', 'stroke-width': 34, 'stroke-linecap': 'round' }, G);
  mk('path', { d: `M${CX + RX - 20},${TOP + 62} L1046,${TOP + 2}`, stroke: '#5a6066', 'stroke-width': 8, 'stroke-linecap': 'round' }, G);
  mk('ellipse', { cx: CX, cy: TOP, rx: RX, ry: RY, fill: '#d98f57' }, G);
  mk('ellipse', { cx: CX, cy: TOP + 4, rx: RX - 12, ry: RY - 10, fill: '#7e8287' }, G);    // interior estañado
  const IN = mk('g', { 'clip-path': `url(#in${id})` }, G);
  const isWater = mode === 'cuece';
  const content = mk('ellipse', { cx: CX, cy: TOP + 8, rx: RX - 18, ry: RY - 14, fill: isWater ? `url(#wa${id})` : `url(#pu${id})` }, IN);
  const grooves = mk('path', { fill: 'none', stroke: PURE.groove, 'stroke-width': 10, 'stroke-linecap': 'round', opacity: 0 }, IN);
  const gloss = mk('ellipse', { cx: CX - 80, cy: TOP - 4, rx: 110, ry: 14, fill: 'rgba(255,255,255,.5)', opacity: 0 }, IN);
  const meltSpots = [], bubbles = [], pots = [];
  seed = 5 + mode.length;
  if (isWater) {
    for (let i = 0; i < 18; i++) bubbles.push({ c: mk('circle', { fill: 'none', stroke: '#eef8fb', 'stroke-width': 3 }, IN), x: CX - 230 + rnd() * 460, y: TOP + 8 + (rnd() - .5) * 80, ph: rnd(), sp: .6 + rnd() * .6 });
    [[-170, 0], [-60, -18], [60, 4], [170, -12], [0, 30]].forEach(([dx, dy], i) => { const g = mk('g', {}, IN);
      mk('ellipse', { cx: 0, cy: 0, rx: 66, ry: 40, fill: '#b98552', stroke: '#8e5f33', 'stroke-width': 3 }, g);
      mk('ellipse', { cx: -16, cy: -12, rx: 30, ry: 10, fill: 'rgba(255,230,190,.35)' }, g);
      for (let k = 0; k < 4; k++) mk('circle', { cx: -40 + k * 26, cy: (k % 2 ? 10 : -6), r: 3.5, fill: '#6e4524' }, g);
      pots.push({ g, x: CX + dx, y: TOP + 14 + dy, ph: i * 1.3 }); });
  }
  if (mode === 'mantequilla') for (let i = 0; i < 6; i++) meltSpots.push(mk('ellipse', { rx: 0, ry: 0, fill: BUT.melt, opacity: .9 }, IN));
  // cuerpo de cobre (por delante)
  mk('path', { d: `M${CX - RX},${TOP} A${RX},${RY} 0 0 0 ${CX + RX},${TOP} L${CX + RX - 6},${BOT - 40} Q${CX + RX - 10},${BOT} ${CX + RX - 60},${BOT} L${CX - RX + 60},${BOT} Q${CX - RX + 10},${BOT} ${CX - RX + 6},${BOT - 40} Z`, fill: `url(#cu${id})` }, G);
  mk('path', { d: `M${CX - RX},${TOP} A${RX},${RY} 0 0 0 ${CX + RX},${TOP}`, fill: 'none', stroke: '#ffd0a6', 'stroke-width': 7 }, G);
  mk('rect', { x: CX - RX + 40, y: TOP + 110, width: 20, height: 150, rx: 10, fill: 'rgba(255,255,255,.35)' }, G);
  // vapor
  const steam = [0, 1, 2, 3].map(() => mk('path', { fill: 'none', stroke: 'rgba(255,255,255,.85)', 'stroke-linecap': 'round' }, svg));
  // herramientas y extras por modo
  let tool = null, tm = null;
  if (mode === 'cuece') tm = timer(svg, 900, 830, 'min');
  if (mode === 'seca') { tm = timer(svg, 900, 830, 'min'); tool = spatula(svg); }
  if (mode === 'mantequilla') tool = spatula(svg);
  if (mode === 'leche') tool = whisk(svg);
  // dados de mantequilla que caen
  const cubes = mode === 'mantequilla' ? [...Array(6)].map((_, i) => { const g = mk('g', { opacity: 0 }, svg); cube(g, 58); return { g, x: CX - 170 + i * 68 + (i % 2) * 10, y: TOP + (i % 3 - 1) * 18 + 6, at: .18 + i * .1, r: (i % 2 ? 1 : -1) * (20 + i * 7) }; }) : [];
  // pasapurés encima del cazo
  let mill = null, arm = null, strands = [], fallers = [];
  if (mode === 'pasa') {
    mill = mk('g', {}, svg);
    mk('path', { d: `M${CX - 210},800 L${CX + 210},800 L${CX + 120},990 L${CX - 120},990 Z`, fill: '#c3cad0', stroke: '#8b949b', 'stroke-width': 5 }, mill);
    mk('ellipse', { cx: CX, cy: 800, rx: 210, ry: 40, fill: '#8b949b' }, mill);
    mk('ellipse', { cx: CX, cy: 804, rx: 196, ry: 32, fill: '#ecdba4' }, mill);
    for (let i = 0; i < 6; i++) mk('ellipse', { cx: CX - 130 + i * 52, cy: 800 + (i % 2) * 10, rx: 30, ry: 16, fill: '#f6e6b0', stroke: '#e0c983', 'stroke-width': 2 }, mill);
    mk('path', { d: `M${CX - 210},800 L${CX - 330},770 M${CX + 210},800 L${CX + 330},770`, stroke: '#8b949b', 'stroke-width': 12, 'stroke-linecap': 'round' }, mill);
    mk('rect', { x: CX - 8, y: 740, width: 16, height: 70, fill: '#5d646b' }, mill);
    arm = mk('g', {}, svg);
    mk('path', { d: 'M0,0 L150,0', stroke: '#5d646b', 'stroke-width': 14, 'stroke-linecap': 'round' }, arm);
    mk('rect', { x: 138, y: -46, width: 26, height: 56, rx: 12, fill: '#b5763f' }, arm);
    for (let i = 0; i < 9; i++) strands.push(mk('path', { fill: 'none', stroke: '#f3e0a2', 'stroke-width': 7, 'stroke-linecap': 'round' }, svg));
    // patatas peladas que caen dentro al principio
    for (let i = 0; i < 3; i++) { const g = mk('g', { opacity: 0 }, svg); mk('ellipse', { rx: 58, ry: 38, fill: '#f6e3a4', stroke: '#e0c983', 'stroke-width': 3 }, g); fallers.push({ g, x: CX - 90 + i * 90, at: .02 + i * .07 }); }
  }
  // leche: cazo pequeño inclinado que vierte
  let jug = null, milk = null;
  if (mode === 'leche') {
    jug = mk('g', {}, svg);
    mk('path', { d: 'M-90,-60 L90,-60 L80,60 Q0,80 -80,60 Z', fill: '#c9733d', stroke: '#8e4a22', 'stroke-width': 4 }, jug);
    mk('ellipse', { cx: 0, cy: -60, rx: 90, ry: 20, fill: '#fbfaf6' }, jug);
    mk('path', { d: 'M-90,-40 L-200,-20', stroke: '#2f3337', 'stroke-width': 20, 'stroke-linecap': 'round' }, jug);
    milk = mk('path', { fill: 'none', stroke: '#fbfaf6', 'stroke-width': 16, 'stroke-linecap': 'round' }, svg);
  }
  return (lt, D, t) => {
    const ent = eBack(p(lt, 0, .5)), T = clamp(lt / D);
    svg.style.opacity = clamp(p(lt, 0, .25)); svg.style.transform = `translateY(${(1 - ent) * 80}px)`;
    let steamK = .6, steamW = 12;
    if (mode === 'cuece') {
      bubbles.forEach(b => { const ph = (t * b.sp + b.ph) % 1; b.c.setAttribute('cx', b.x); b.c.setAttribute('cy', b.y); b.c.setAttribute('r', 3 + ph * 8); b.c.setAttribute('opacity', (1 - ph) * .8); });
      pots.forEach(pp => pp.g.setAttribute('transform', `translate(${pp.x + Math.sin(t * 1.4 + pp.ph) * 6},${pp.y + Math.sin(t * 2.1 + pp.ph) * 4}) rotate(${Math.sin(t + pp.ph) * 6})`));
      tm.set(eInOut(clamp((T - .1) / .7)), 25); steamK = .5;
    }
    if (mode === 'pasa') {
      const fill = eInOut(clamp((T - .2) / .7));
      content.setAttribute('opacity', fill); content.setAttribute('ry', (RY - 14) * (.6 + .4 * fill)); content.setAttribute('rx', (RX - 18) * (.6 + .4 * fill));
      const a = lt * 3.2; arm.setAttribute('transform', `translate(${CX},748) scale(${Math.cos(a)},1)`);
      strands.forEach((s, i) => { const x = CX - 100 + i * 25, ph = (lt * 1.6 + i * .37) % 1, on = T > .15;
        s.setAttribute('d', `M${x},992 q${Math.sin(lt * 3 + i) * 8},${30} ${Math.sin(lt * 2 + i) * 4},${60 + ph * 20}`); s.setAttribute('opacity', on ? .95 : 0); });
      fallers.forEach(f => { const q = clamp((T - f.at) / .12); f.g.setAttribute('opacity', q > 0 && q < 1 ? 1 : 0); f.g.setAttribute('transform', `translate(${f.x},${lerp(735, 805, q * q)}) rotate(${q * 40}) scale(.8)`); });
      steamK = .45;
    }
    if (mode === 'seca') {
      grooves.setAttribute('opacity', .7);
      let d = ''; for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 4 + lt * 2.2, r = 220 * (1 - i / 48); d += (i ? ' L' : 'M') + (CX + Math.cos(a) * r).toFixed(1) + ',' + (TOP + 8 + Math.sin(a) * r * .22).toFixed(1); }
      grooves.setAttribute('d', d);
      const a = lt * 2.6; tool.setAttribute('transform', `translate(${CX + Math.cos(a) * 160},${TOP + 10 + Math.sin(a) * 30}) rotate(${Math.cos(a) * 16})`);
      tm.set(eInOut(clamp((T - .05) / .75)), 5); steamK = 1 - .5 * T; steamW = 18;
      svg.querySelector('.p2').setAttribute('stop-color', hexMix('#e7d39a', PURE.b, T));
    }
    if (mode === 'mantequilla') {
      grooves.setAttribute('opacity', .55);
      let d = ''; for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 4 + lt * 1.6, r = 220 * (1 - i / 48); d += (i ? ' L' : 'M') + (CX + Math.cos(a) * r).toFixed(1) + ',' + (TOP + 8 + Math.sin(a) * r * .22).toFixed(1); }
      grooves.setAttribute('d', d);
      cubes.forEach((c, i) => { const q = clamp((T - c.at) / .1), m = clamp((T - c.at - .1) / .22);
        c.g.setAttribute('opacity', q > 0 && m < 1 ? 1 : 0);
        c.g.setAttribute('transform', `translate(${c.x},${lerp(760, c.y, q * q)}) rotate(${c.r * (1 - q)}) scale(${Math.max(.001, 1 - m)})`);
        meltSpots[i].setAttribute('cx', c.x); meltSpots[i].setAttribute('cy', c.y + 8);
        meltSpots[i].setAttribute('rx', 46 * m * (1 - clamp((T - c.at - .4) / .3))); meltSpots[i].setAttribute('ry', 13 * m * (1 - clamp((T - c.at - .4) / .3))); });
      const rich = eInOut(clamp((T - .25) / .7));
      svg.querySelector('.p2').setAttribute('stop-color', hexMix(PURE.b, '#f4cf5e', rich * .6));
      gloss.setAttribute('opacity', rich * .7);
      const a = lt * 2; tool.setAttribute('transform', `translate(${CX + Math.cos(a) * 170},${TOP + 12 + Math.sin(a) * 30}) rotate(${Math.cos(a) * 14})`);
      tool.style.opacity = clamp((T - .12) / .1); steamK = .35;
    }
    if (mode === 'leche') {
      const pour = clamp((T - .08) / .1) * (1 - clamp((T - .62) / .08));
      jug.setAttribute('transform', `translate(270,${880}) rotate(${-40 * pour - 5})`);
      milk.setAttribute('d', `M310,880 Q335,${940} ${335},${TOP + 4}`); milk.setAttribute('opacity', pour);
      const sm = eInOut(clamp((T - .2) / .6));
      svg.querySelector('.p1').setAttribute('stop-color', hexMix(PURE.a, '#fffaf0', sm));
      svg.querySelector('.p2').setAttribute('stop-color', hexMix('#f0cf6c', '#f7e3a4', sm));
      gloss.setAttribute('opacity', .4 + .5 * sm);
      grooves.setAttribute('opacity', .35);
      let d = ''; for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 4 + lt * 7, r = 200 * (1 - i / 48); d += (i ? ' L' : 'M') + (CX + 40 + Math.cos(a) * r).toFixed(1) + ',' + (TOP + 8 + Math.sin(a) * r * .22).toFixed(1); }
      grooves.setAttribute('d', d);
      const a = lt * 8; tool.setAttribute('transform', `translate(${CX + 60 + Math.cos(a) * 120},${TOP + 20 + Math.sin(a) * 22}) rotate(${Math.cos(a) * 18})`);
      tool.style.opacity = clamp((T - .25) / .1); steamK = .4;
    }
    steam.forEach((s, i) => { s.setAttribute('d', steamD(CX - 150 + i * 100, TOP - 30, i, t + i * .3, mode === 'seca' ? 260 : 200)); s.setAttribute('stroke-width', steamW + i * 2); s.setAttribute('opacity', (.22 + .14 * Math.sin(t * 2 + i * 1.7)) * steamK * 1.6); });
  };
};

// ======================= TAMIZ (colador fino) con rasqueta =======================
ILL.tamiz = (box, o) => {
  const id = ++uid, CX = 540, TY = 900;
  const svg = page(box, `<pattern id="mesh${id}" width="14" height="14" patternUnits="userSpaceOnUse"><path d="M0 0H14M0 0V14" stroke="#7c858c" stroke-width="2"/></pattern>
    <radialGradient id="pu${id}" cx=".42" cy=".4" r=".7"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#f4dc95"/></radialGradient>`);
  const G = mk('g', {}, svg);
  // bol de abajo
  mk('ellipse', { cx: CX, cy: 1370, rx: 270, ry: 32, fill: 'rgba(0,0,0,.3)', style: 'filter:blur(8px)' }, G);
  mk('ellipse', { cx: CX, cy: 1180, rx: 300, ry: 76, fill: '#c6ced5' }, G);
  const lvl = mk('ellipse', { cx: CX, cy: 1196, rx: 240, ry: 56, fill: `url(#pu${id})` }, G);
  const shine = mk('ellipse', { cx: CX - 70, cy: 1186, rx: 90, ry: 12, fill: 'rgba(255,255,255,.6)' }, G);
  const threads = [...Array(16)].map(() => mk('path', { fill: 'none', stroke: '#f6e4ad', 'stroke-width': 4, 'stroke-linecap': 'round' }, G));
  mk('path', { d: `M${CX - 300},1180 A300,76 0 0 0 ${CX + 300},1180 Q${CX + 290},1360 ${CX},1380 Q${CX - 290},1360 ${CX - 300},1180 Z`, fill: '#eef2f5' }, G);
  // tamiz (aro de madera con malla)
  const T = mk('g', {}, G);
  mk('path', { d: `M${CX - 300},${TY} L${CX - 300},${TY + 60} A300,74 0 0 0 ${CX + 300},${TY + 60} L${CX + 300},${TY} Z`, fill: '#c8955c' }, T);
  mk('ellipse', { cx: CX, cy: TY, rx: 300, ry: 74, fill: '#b07a44' }, T);
  mk('ellipse', { cx: CX, cy: TY + 6, rx: 280, ry: 64, fill: `url(#mesh${id})` }, T);
  const heap = mk('path', { fill: '#efdc9f', stroke: '#dcc27a', 'stroke-width': 3 }, T);
  const smear = mk('path', { fill: 'rgba(239,220,159,.85)' }, T);
  // rasqueta
  const sc = mk('g', {}, svg);
  mk('path', { d: 'M-90,0 A90,90 0 0 1 90,0 Z', fill: '#e8792f', stroke: '#b9561a', 'stroke-width': 4 }, sc);
  return (lt, D, t) => {
    const ent = eBack(p(lt, 0, .5)), k = clamp(lt / D);
    svg.style.opacity = clamp(p(lt, 0, .25)); svg.style.transform = `translateY(${(1 - ent) * 80}px)`;
    const sx = CX + Math.sin(lt * 3.2) * 170;
    sc.setAttribute('transform', `translate(${sx},${TY - 6}) rotate(${Math.cos(lt * 3.2) * 25}) scale(1,.9)`);
    const hr = 170 * (1 - .6 * k);
    heap.setAttribute('d', blob(CX - 20, TY - 4, hr, hr * .26, t, .08));
    smear.setAttribute('d', blob(sx, TY + 4, 120, 22, t, .05));
    threads.forEach((th, i) => { const x = CX - 220 + i * 29, ph = (lt * 1.8 + i * .29) % 1;
      th.setAttribute('d', `M${x},${TY + 70} L${x + Math.sin(t * 3 + i) * 3},${TY + 70 + 60 + ph * 140}`); th.setAttribute('opacity', (.5 + .5 * Math.sin(i * 2.3 + lt * 4)) * clamp(lt / .4)); });
    const f = eOut(clamp(k / .9));
    lvl.setAttribute('rx', 200 + 50 * f); lvl.setAttribute('ry', 46 + 12 * f);
    shine.setAttribute('opacity', .3 + .5 * f);
  };
};
