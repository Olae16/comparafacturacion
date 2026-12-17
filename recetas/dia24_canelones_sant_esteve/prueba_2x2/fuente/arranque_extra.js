// ==== Prueba 2×2 (reels de prueba): se añade DETRÁS del jubany/custom.js del día 24, solo en las cuatro versiones ====
// Variable 1, el arranque visual de la escena 1 (rótulo, subtítulo, firma de Jubany y voz: los del feed, iguales en P y M).
//   P: el plato terminado en el fotograma 0. Plano NUEVO (el feed enseña la bandeja de frente, entera, con el canelón servido
//      en un plato aparte): la fuente de barro grande, en tres cuartos y girada, los canelones gratinados con queso fundido
//      y la bechamel dorada que burbujea; el canelón de delante, levantado con una pala, abierto por el extremo, enseña el
//      relleno de carne en hebras, con la bechamel que cae del extremo. Vapor. Corte a 0,9 s: plano cerca del canelón
//      abierto y de las burbujas.
//   M: dos manos enrollan un canelón sobre la tabla (gesto clave) en el fotograma 0; corte a 0,9 s a un plano cerca del
//      rollo que se cierra con el relleno a la vista. A los 3,2 s, corte al plato terminado.
// Desde 3,2 s, P y M muestran exactamente el mismo plano (platoC, semilla fija): la fuente, la cámara se acerca despacio y
// la pala acerca un poco más el canelón a la cámara entre 3,6 y 4,7 s.
// Zona libre: por debajo de la firma (acaba hacia y = 800). Todo lleva una máscara que vacía los lados y el pie.

const CO = { cut1: 0.9, cut: 3.2, up0: 3.6, up1: 4.7 };
const CT = '#2a1408';
const c1 = n => (+n).toFixed(1);
const ccam = (g, fx, fy, s, r = 0, cx = 540, cy = 1350) =>
  g.setAttribute('transform', `translate(${cx},${cy}) scale(${s.toFixed(4)}) rotate(${r.toFixed(2)}) translate(${-fx},${-fy})`);

function cPage(box) {
  const s = document.createElementNS(NS, 'svg');
  s.setAttribute('viewBox', '0 0 1080 1920');
  s.style.cssText = 'position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden';
  box.appendChild(s);
  const id = ++uid, defs = mk('defs', {}, s);
  defs.innerHTML = `<linearGradient id="cmg${id}" x1="0" x2="1080" y1="0" y2="0" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#000"/><stop offset=".045" stop-color="#000"/><stop offset=".13" stop-color="#fff"/><stop offset=".87" stop-color="#fff"/><stop offset=".955" stop-color="#000"/><stop offset="1" stop-color="#000"/></linearGradient>
    <linearGradient id="cmv${id}" x1="0" x2="0" y1="800" y2="1900" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#000"/><stop offset=".05" stop-color="#fff"/><stop offset=".88" stop-color="#fff"/><stop offset=".975" stop-color="#000"/><stop offset="1" stop-color="#000"/></linearGradient>
    <mask id="cmk${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="1080" height="1920"><rect width="1080" height="1920" fill="url(#cmg${id})"/></mask>
    <mask id="cmvv${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="1080" height="1920"><rect width="1080" height="1920" fill="url(#cmv${id})"/></mask>`;
  s._masks = [`url(#cmk${id})`, `url(#cmvv${id})`];
  return s;
}
// capa con las dos máscaras (lados y pie) y un grupo «w» que mueve la cámara
function cLayer(sv) {
  const o = mk('g', { mask: sv._masks[0] }, sv), o2 = mk('g', { mask: sv._masks[1] }, o), w = mk('g', {}, o2);
  return { o, w };
}

// ---- pala de servir (origen = centro de la hoja); el mango sale hacia abajo a la derecha ----
function palaC(par) {
  const g = mk('g', {}, par);
  mk('path', { d: 'M170,52 L330,180', stroke: '#3a2a22', 'stroke-width': 22, 'stroke-linecap': 'round' }, g);
  mk('path', { d: 'M170,52 L330,180', stroke: '#6a4e3e', 'stroke-width': 8, 'stroke-linecap': 'round', opacity: .8 }, g);
  mk('path', { d: 'M-150,36 L176,36 Q196,38 190,54 L184,62 L-144,62 Q-160,52 -150,36Z', fill: '#cfd6db', stroke: '#6d7a85', 'stroke-width': 3 }, g);
  mk('path', { d: 'M-130,44 L170,44', stroke: '#fff', 'stroke-width': 4, opacity: .8 }, g);
  return g;
}

// ---- burbujas de la bechamel (crecen, brillan y revientan) ----
function burbujasC(par, zonas, n) {
  return [...Array(n)].map((_, i) => {
    const z = zonas[i % zonas.length];
    const b = { x: z[0] + rnd() * z[2], y: z[1] + rnd() * z[3], ph: rnd(), sp: .7 + rnd() * .6, r: 5 + rnd() * 7 };
    b.e = mk('circle', { cx: c1(b.x), cy: c1(b.y), r: 0, fill: '#fff8e6', stroke: '#d9b56a', 'stroke-width': 2 }, par);
    b.h = mk('circle', { cx: c1(b.x - 2), cy: c1(b.y - 2), r: 0, fill: '#fff' }, par);
    return b;
  });
}
const burbujasAnim = (B, t) => B.forEach(b => {
  const ph = (t * b.sp + b.ph) % 1, r = ph < .85 ? b.r * eOut(ph / .85) : b.r * (1 + (ph - .85) * 4);
  b.e.setAttribute('r', c1(r)); b.e.setAttribute('opacity', c1(ph < .85 ? .95 : (1 - ph) / .15));
  b.h.setAttribute('r', c1(r * .32)); b.h.setAttribute('opacity', c1(ph < .85 ? .9 : 0));
});

// plano del plato terminado (P desde 0 s; P y M desde 3,2 s)
const FS = 1.75, TY = .92;   // escala de la fuente y aplastado vertical (tres cuartos)
function platoC(sv) {
  seed = 2424;   // semilla fija: el plano común sale idéntico en P y M
  const L = cLayer(sv);
  const inner = mk('g', { transform: 'translate(540,1320)' }, L.w);
  const tilt = mk('g', { transform: `rotate(-6) scale(1,${TY})` }, inner);
  const st = vapor(mk('g', {}, inner), 4);
  const F = fuenteT(tilt, 0, 0, FS); F.capa.setAttribute('opacity', 1); F.cover(1); F.cheese(1); F.gratin(1);
  F.rolls[3].show(0);                                    // el de delante sale de la fuente con la pala, hacia la cámara
  const huella = mk('g', { transform: `translate(${18 * FS},${F.rollY(3) * FS}) scale(${FS})` }, tilt);
  mk('path', { d: 'M-118,-48 L150,-48 Q176,-6 150,40 L-118,40 Q-142,-4 -118,-48Z', fill: '#efd69a', stroke: '#c9a35e', 'stroke-width': 3 }, huella);
  hebras(huella, -60, -6, 40, 18, 18, 3, 5);
  const bz = mk('g', { transform: `scale(${FS})` }, tilt);
  const B = burbujasC(bz, [0, 1, 2].map(i => [-60, F.rollY(i) - 68, 200, 22]).concat([[-100, F.rollY(3) - 40, 240, 70]]), 24);
  // el canelón que sale: el extremo abierto (relleno de carne) hacia la izquierda, encima de la pala
  const up = mk('g', {}, inner);
  const pala = palaC(up);
  const C = canelonT(up, 0, -10, 1); C.queso.setAttribute('opacity', 1); C.grat.setAttribute('opacity', 1);
  const Bu = burbujasC(mk('g', { transform: 'translate(0,-10)' }, up), [[-60, -70, 200, 16]], 7);
  const glint = mk('ellipse', { cx: 20, cy: -78, rx: 60, ry: 6, fill: '#fff', opacity: .6 }, up);
  const hilo = mk('path', { fill: 'none', stroke: '#fbf0d4', 'stroke-width': 9, 'stroke-linecap': 'round' }, up);   // bechamel que cae del extremo
  const gota = mk('ellipse', { rx: 9, ry: 7, fill: '#fbf0d4' }, up);
  const y0 = F.rollY(3) * FS * TY, x0 = 18 * FS;
  const anim = (lt, t, k) => {   // k: cuánto ha salido el canelón (0 = en su sitio, 1 = delante, más cerca de la cámara)
    const x = lerp(x0, x0 - 10, k), y = lerp(y0, y0 + 130, k), s = lerp(FS, 2.2, k), r = lerp(-6, -3, k);
    up.setAttribute('transform', `translate(${c1(x)},${c1(y)}) rotate(${c1(r)}) scale(${s.toFixed(3)})`);
    burbujasAnim(B, t); burbujasAnim(Bu, t);
    const q = (Math.sin(t * 1.6) + 1) / 2;
    hilo.setAttribute('d', `M-150,-30 Q${c1(-168 - 4 * q)},6 -160,${c1(34 + 8 * q)}`); gota.setAttribute('cx', -160); gota.setAttribute('cy', c1(40 + 8 * q));
    glint.setAttribute('opacity', c1(.35 + .35 * Math.abs(Math.sin(t * 1.7))));
    vaporAnim(st, t, -300, 170, -330, 140);
  };
  return { o: L.o, w: L.w, anim };
}

// ================= P · el plato terminado en el fotograma 0 =================
ILL.canelP = (box, o) => {
  if (o.firma) div('a c', o.firma, `top:${(o.top || 830) - 72}px;font:600 34px Inter;color:#F7DFA6`, box);
  const seed0 = seed;
  const sv = cPage(box);
  const A = platoC(sv);              // plano general (0–0,9 s y, como plano común, desde 3,2 s)
  const B = platoC(sv);              // plano cerca (0,9–3,2 s)
  seed = seed0;
  return (lt, D, t) => {
    const close = lt >= CO.cut1 && lt < CO.cut;
    A.o.setAttribute('opacity', close ? 0 : 1); B.o.setAttribute('opacity', close ? 1 : 0);
    if (close) {   // recorre el canelón abierto (relleno, bechamel que cae, queso) y baja a las burbujas de la fuente
      const k = eInOut(p(lt, CO.cut1, CO.cut - CO.cut1));
      ccam(B.w, lerp(330, 560, k), lerp(1440, 1330, k), lerp(1.9, 2.05, k), lerp(-2, 2, k), 540, 1330);
      B.anim(lt, t, .65);
    } else if (lt < CO.cut1) {
      ccam(A.w, 500, 1450, lerp(1.2, 1.24, eOut(p(lt, 0, CO.cut1))), lerp(-1.2, 0, p(lt, 0, CO.cut1)), 540, 1380);
      A.anim(lt, t, .65);
    } else comunC(A, lt, t);
  };
};
// el plano común: la fuente, la cámara se acerca despacio y la pala sube un poco más el canelón
function comunC(A, lt, t) {
  const k = p(lt, CO.cut, 4);
  ccam(A.w, 540, 1370, lerp(1.02, 1.08, eInOut(k)), lerp(1.2, 0, k), 540, 1370);
  A.anim(lt, t, lerp(.35, .8, eInOut(p(lt, CO.up0, CO.up1 - CO.up0))));
}

// ---- una mano vista desde arriba, dedos hacia arriba (origen = yemas); el antebrazo sale hacia abajo ----
function manoC(par, flip) {
  const g = mk('g', {}, par), i = mk('g', { transform: flip ? 'scale(-1,1)' : '' }, g);
  mk('path', { d: 'M-70,120 L-90,420 L110,420 L80,120Z', fill: '#1f3a55' }, i);                                       // manga
  mk('path', { d: 'M-62,60 Q-80,130 -66,150 L74,150 Q86,120 70,60Z', fill: '#f2c29b', stroke: CT, 'stroke-width': 5, 'stroke-linejoin': 'round' }, i);   // muñeca y palma
  mk('path', { d: 'M-78,70 Q-120,40 -128,0 Q-132,-24 -112,-24 Q-96,-22 -86,6 L-60,40Z', fill: '#f6cda9', stroke: CT, 'stroke-width': 4, 'stroke-linejoin': 'round' }, i);   // pulgar
  for (let k = 0; k < 4; k++) mk('rect', { x: -62 + k * 34, y: -14 + Math.abs(k - 1.5) * 8, width: 32, height: 96, rx: 16, fill: '#f6cda9', stroke: CT, 'stroke-width': 4 }, i);   // dedos
  mk('path', { d: 'M-60,96 Q4,108 70,96', fill: 'none', stroke: '#d9a47e', 'stroke-width': 4 }, i);
  return g;
}

// ---- la tabla con la placa: el relleno en línea y el canelón que se enrolla, empujado por dos manos ----
function enrolloC(par) {
  const id = ++uid, g = mk('g', {}, par);
  mk('path', { d: 'M-440,-250 L440,-250 L480,330 L-480,330Z', fill: '#7a5230' }, g);
  mk('path', { d: 'M-440,-270 L440,-270 L480,306 L-480,306Z', fill: '#c4935a', stroke: '#7a5230', 'stroke-width': 4 }, g);
  for (let k = 0; k < 6; k++) mk('path', { d: `M${-420 + k * 10},${-200 + k * 90} L${420 - k * 6},${-196 + k * 90}`, stroke: '#b48250', 'stroke-width': 3, opacity: .6 }, g);
  const placa = mk('path', { fill: '#f6e0a6', stroke: '#b98a45', 'stroke-width': 5 }, g);
  defsOf(g).innerHTML = `<clipPath id="ecl${id}"><rect x="-320" y="-400" width="640" height="10"/></clipPath>`;
  const clipR = g.querySelector(`#ecl${id} rect`);
  const relleno = mk('g', { 'clip-path': `url(#ecl${id})` }, g);
  mk('rect', { x: -270, y: 120, width: 540, height: 70, rx: 35, fill: '#7d4a2c' }, relleno); hebras(relleno, 0, 155, 260, 30, 110, 4, 7);
  const R = canelonT(g, 0, 0, 1); R.sauce(0);
  const M1 = manoC(g, false), M2 = manoC(g, true);
  return { g, set(k, t) {   // k: cuánto se ha enrollado (0 → 1)
    const yb = lerp(250, -120, k), half = lerp(300, 286, k);
    placa.setAttribute('d', `M-280,-210 L280,-210 L${c1(half)},${c1(yb)} L${c1(-half)},${c1(yb)}Z`);
    clipR.setAttribute('y', -400); clipR.setAttribute('height', c1(yb - 40 + 400));
    const s = lerp(1.75, 2.15, k);
    R.g.setAttribute('transform', `translate(${c1(-20 + 30 * k)},${c1(yb)}) scale(${s.toFixed(3)},${(s * .95).toFixed(3)})`);
    const w = 6 * Math.sin(t * 5);
    M1.setAttribute('transform', `translate(${c1(-90 + w)},${c1(yb - 34 * s)}) rotate(-6)`);
    M2.setAttribute('transform', `translate(${c1(170 - w)},${c1(yb - 34 * s)}) rotate(6)`);
  } };
}

// ================= M · dos manos enrollan un canelón en el fotograma 0; el plato entra a los 3,2 s =================
ILL.canelM = (box, o) => {
  if (o.firma) div('a c', o.firma, `top:${(o.top || 830) - 72}px;font:600 34px Inter;color:#F7DFA6`, box);
  const seed0 = seed;
  const sv = cPage(box);
  const A = platoC(sv);              // el plano común (desde 3,2 s), idéntico al de P
  seed = 888;
  const mk2 = () => { const L = cLayer(sv), inner = mk('g', { transform: 'translate(540,1420)' }, L.w); return { ...L, E: enrolloC(inner) } };
  const MA = mk2(), MB = mk2();
  seed = seed0;
  return (lt, D, t) => {
    const a = lt < CO.cut1, b = lt >= CO.cut1 && lt < CO.cut;
    MA.o.setAttribute('opacity', a ? 1 : 0); MB.o.setAttribute('opacity', b ? 1 : 0); A.o.setAttribute('opacity', a || b ? 0 : 1);
    if (a) {   // plano general: las manos empiezan a enrollar la placa sobre el relleno
      ccam(MA.w, 540, 1500, lerp(1.12, 1.15, eOut(p(lt, 0, CO.cut1))), lerp(-1.5, 0, p(lt, 0, CO.cut1)), 540, 1440);
      MA.E.set(lerp(.18, .32, p(lt, 0, CO.cut1)), t);
    } else if (b) {   // plano cerca: el rollo avanza y se cierra, con el relleno a la vista en el extremo
      const k = eInOut(p(lt, CO.cut1, CO.cut - CO.cut1));
      ccam(MB.w, lerp(430, 470, k), lerp(1560, 1460, k), lerp(1.55, 1.7, k), lerp(2, -2, k), 540, 1400);
      MB.E.set(lerp(.36, .92, k), t);
    } else comunC(A, lt, t);
  };
};
