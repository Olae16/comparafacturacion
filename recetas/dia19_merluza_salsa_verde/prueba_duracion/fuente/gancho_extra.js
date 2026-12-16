
// ==== Prueba de duración (reels de prueba): se añade DETRÁS del custom.js de la merluza, solo para las versiones 30/60/90 ====
// Arranque nuevo, igual en las tres: plano en tres cuartos, muy cerca, de la cazuela de barro terminada. La salsa verde ya
// ligada y brillante se mece con el vaivén; delante, un lomo de merluza alto (con volumen) abierto en lascas, con el
// interior blanco, nacarado y jugoso a la vista, que humea; alrededor, rodajas, almejas abiertas y perejil.
// El feed arrancaba con la cazuela entera, más lejos y quieta, bajo el rótulo «Merluza en salsa verde».
// SVG a pantalla completa (coordenadas = píxeles) con una «cámara». Todo vive por debajo del subtítulo (y > 680) y a más
// de ~40 px de los bordes, también con el zum y el vaivén.
const GFULL = (inner, defs = '') => `<svg viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden"><defs>${defs}</defs><g class="cam">${inner}</g></svg>`;
const gCam = (cam, cx, cy, s, r = 0, dx = 0, dy = 0) => cam.setAttribute('transform', `translate(${(cx + dx).toFixed(1)},${(cy + dy).toFixed(1)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)}) translate(${-cx},${-cy})`);

// LOMO DE MERLUZA en tres cuartos: un lomo grueso hecho de lascas (bloques curvos con su cara de arriba y su costado),
// con la piel plateada por detrás; las lascas del centro se separan y dejan ver el interior nacarado y jugoso.
// (x, y) = centro de la base, sobre la salsa. set(abre 0..1, t).
function lomoAbierto(parent, x, y, s = 1) {
  const g = mk('g', { transform: `translate(${x},${y}) scale(${s})` }, parent);
  const W = 230, D = 104, H = 46, N = 8;
  const fy = (xx, side) => side * D * Math.sqrt(Math.max(0, 1 - (xx / W) ** 2)) * (1 - .12 * (xx / W));
  mk('ellipse', { cx: 0, cy: 16, rx: W + 26, ry: D + 18, fill: 'rgba(30,45,5,.38)' }, g);
  const bounds = [...Array(N + 1)].map((_, i) => -W + 2 * W * i / N);
  const slabs = [];
  for (let i = 0; i < N; i++) {
    const sg = mk('g', {}, g), x0 = bounds[i] - .5, x1 = bounds[i + 1] + .5, bend = 18;
    const pts = (side, from, to) => { const r = []; for (let k = 0; k <= 8; k++) { const xx = lerp(from, to, k / 8); r.push([xx, fy(xx, side)]) } return r };
    const back = pts(-1, x0, x1), front = pts(1, x1, x0);
    // borde curvo de cada lasca (forma de «)»)
    const edge = (xx, y) => xx + bend * (1 - (y / D) ** 2);
    const topPath = 'M' + back.map(([xx, yy]) => `${edge(xx, yy).toFixed(1)},${(yy - H).toFixed(1)}`).join(' L') + ' L' + front.map(([xx, yy]) => `${edge(xx, yy).toFixed(1)},${(yy - H).toFixed(1)}`).join(' L') + 'Z';
    const sidePath = 'M' + front.map(([xx, yy]) => `${edge(xx, yy).toFixed(1)},${(yy - H).toFixed(1)}`).join(' L') + ' L' + front.slice().reverse().map(([xx, yy]) => `${edge(xx, yy).toFixed(1)},${yy.toFixed(1)}`).join(' L') + 'Z';
    mk('path', { d: sidePath, fill: i % 2 ? '#e8dac8' : '#eee2d2', stroke: '#d6c3ab', 'stroke-width': 1.5 }, sg);
    mk('path', { d: topPath, fill: i % 2 ? '#fbf4e8' : '#fffaf1', stroke: '#dcc8b0', 'stroke-width': 3 }, sg);
    // piel plateada en el borde de atrás y brillo húmedo en la cara de arriba
    const sk = back.map(([xx, yy]) => `${edge(xx, yy).toFixed(1)},${(yy - H + 6).toFixed(1)}`);
    mk('path', { d: 'M' + sk.join(' L'), fill: 'none', stroke: '#8e9aa3', 'stroke-width': 12, 'stroke-linecap': 'round' }, sg);
    const mx = edge((x0 + x1) / 2, 0);
    mk('ellipse', { cx: mx - 6, cy: -H - 4 + (i % 3) * 10, rx: 9, ry: 26, fill: '#ffffff', opacity: .85, transform: `rotate(-8 ${mx - 6} ${-H})` }, sg);
    slabs.push({ g: sg, i });
  }
  // interior entre las dos lascas centrales: carne nacarada y húmeda, con jugo
  const core = mk('g', {}, g); g.insertBefore(core, slabs[0].g);
  mk('path', { d: `M-34,${-H - D + 4} Q-6,${-H} -30,${-H + D + 4} L-6,${D - 8} Q10,${-10} 30,${D - 6} L34,${-H + D + 2} Q8,${-H} 34,${-H - D + 6} Z`, fill: '#f6ecdd' }, core);
  mk('path', { d: `M-14,${-H - D + 18} Q4,${-H} -12,${-H + D - 4} L14,${-H + D - 4} Q6,${-H} 18,${-H - D + 18} Z`, fill: '#fffdf8' }, core);
  const jugo = [[0, -H - 46, 10, 6], [6, -H + 6, 13, 7], [-2, -H + 52, 10, 5], [4, -H - 80, 7, 4]].map(([cx, cy, rx, ry]) => mk('ellipse', { cx, cy, rx, ry, fill: '#fffbe0', opacity: .8 }, core));
  // salsa verde que napa la base, una lasca suelta delante y motas de perejil por encima
  mk('path', { d: `M${-W - 14},4 A${W + 14},${D + 6} 0 0 0 ${W + 14},4 L${W + 18},26 A${W + 18},${D + 22} 0 0 1 ${-W - 18},26 Z`, fill: '#b6cc6a' }, g);
  mk('path', { d: `M${-W * .6},${D + 10} q${W * .6},20 ${W * 1.2},-6`, fill: 'none', stroke: '#fff6d0', 'stroke-width': 6, opacity: .6 }, g);
  const ls = mk('g', { transform: `translate(70,${D + 4}) rotate(-12)` }, g);
  mk('path', { d: 'M-48,0 Q-40,-30 0,-32 Q40,-30 48,0 L44,10 Q0,20 -44,10 Z', fill: '#efe2d0', stroke: '#d8c4ac', 'stroke-width': 3 }, ls);
  mk('path', { d: 'M-48,0 Q-40,-30 0,-32 Q40,-30 48,0 Q0,8 -48,0 Z', fill: '#fffaf1' }, ls);
  mk('path', { d: 'M-28,-14 Q0,-24 28,-14', fill: 'none', stroke: '#fff', 'stroke-width': 5, opacity: .9 }, ls);
  const pj = mk('g', {}, g);
  [[-170, -H - 20], [-110, -H - 50], [120, -H + 14], [170, -H - 26], [70, -H - 60], [-180, -H + 30], [-60, -H + 46], [40, -H + 40]].forEach(([cx, cy], i) =>
    mk('ellipse', { cx, cy, rx: 11, ry: 5, fill: i % 2 ? '#3f8a3a' : '#5aa83f', transform: `rotate(${i * 37} ${cx} ${cy})` }, pj));
  return { g, set(k, t) {
    // las lascas se abren desde el centro: las de la izquierda, a la izquierda; las de la derecha, a la derecha
    slabs.forEach(({ g: sg, i }) => { const c = i - (N - 1) / 2, sgn = Math.sign(c), far = Math.abs(c) - .5;
      const dx = sgn * ((14 + 20 * k) + far * (1 + 2.5 * k)); sg.setAttribute('transform', `translate(${dx.toFixed(1)},${(-far * 2 * k).toFixed(1)}) rotate(${(sgn * (1 + far * 1.2) * k).toFixed(2)} ${bounds[i]} 0)`) });
    core.setAttribute('transform', `scale(${(.7 + .5 * k).toFixed(3)},1)`);
    jugo.forEach((j, i) => j.setAttribute('opacity', (.45 + .5 * Math.abs(Math.sin(t * 2.4 + i * 1.3))).toFixed(2)));
  } };
}

ILL.ligaMacro = (box, o) => {
  const CX = 540, CY = 1190, RX = 410, RY = 300;
  box.innerHTML = GFULL(`<g class="mv"></g><g class="st" fill="none" stroke="#eef6f8" stroke-linecap="round"></g>`);
  const svg = box.firstChild, q = s => svg.querySelector(s), cam = q('.cam'), mv = q('.mv');
  // volumen de la cazuela: una pared de barro más alta que la del feed (se ve el costado)
  mk('ellipse', { cx: CX, cy: CY + 150, rx: RX + 40, ry: RY * .55, fill: 'rgba(0,0,0,.38)' }, mv);
  mk('path', { d: `M${CX - RX},${CY} L${CX - RX + 18},${CY + 96} A${RX - 18},${RY - 10} 0 0 0 ${CX + RX - 18},${CY + 96} L${CX + RX},${CY} Z`, fill: '#7a3415' }, mv);
  mk('path', { d: `M${CX - RX + 40},${CY + 60} A${RX - 40},${RY - 30} 0 0 0 ${CX - 40},${CY + RY + 50}`, fill: 'none', stroke: '#b9643a', 'stroke-width': 10, opacity: .55 }, mv);
  const C = cazuela(mv, CX, CY, RX, RY);
  const glossy = () => C.set('#a2c255', '#d6e69a', .28);
  glossy();
  // rodajas al fondo, almejas abiertas, perejil y brillo cremoso
  [[-215, -125, -12], [262, -30, 24], [70, -205, 8]].forEach(([x, y, r], i) => rodaja(C.items, x, y, i === 2 ? 70 : 82, r).set(1));
  [[-320, 40, -20], [-90, -215, 5], [200, -175, 30], [300, 130, 40]].forEach(([x, y, r]) => almeja(C.items, x, y, 1, r).open(1));
  motas(C.surf, RX * .82, RY * .8, 110).forEach(m => m.e.setAttribute('opacity', .95));
  const sheen = [...Array(3)].map((_, i) => mk('path', { fill: 'none', stroke: '#fffbe0', 'stroke-width': 9 - i * 2, 'stroke-linecap': 'round', opacity: .5 }, C.over));
  const gl = [[-280, -60], [-120, 170], [150, 190], [300, 50], [60, -150], [-200, 60]].map(([x, y]) => mk('ellipse', { cx: x, cy: y, rx: 20, ry: 6, fill: '#fff', opacity: .4 }, C.over));
  // el lomo, delante y en el centro, sobre la salsa (fuera del recorte para que tenga volumen)
  const M = lomoAbierto(mk('g', { transform: `translate(${CX},${CY}) rotate(-7)` }, mv), -20, 95, .9);
  const st = [...Array(3)].map(() => mk('path', {}, q('.st')));
  return (lt, D, t) => {
    // cámara: acercamiento ×1,00 → ×1,06 hacia el lomo, con un giro mínimo
    const k = eInOut(p(lt, 0, 2.6));
    gCam(cam, CX, CY + 60, lerp(1, 1.06, k), lerp(-.6, .6, k), 0, lerp(0, -24, k));
    // vaivén suave de la cazuela (sin cuchara): la salsa ligada se mece y brilla
    const ph = t * 5.2;
    mv.setAttribute('transform', `translate(${(Math.sin(ph) * 11).toFixed(1)},${(Math.cos(ph * 2) * 2).toFixed(1)}) rotate(${(Math.sin(ph) * 1.1).toFixed(2)} ${CX} ${CY})`);
    sheen.forEach((s, i) => { let d = ''; const y0 = -40 + i * 90;
      for (let x = -300 + i * 30; x <= 300 - i * 30; x += 15) d += (d ? ' L' : 'M') + x + ',' + (y0 + Math.sin(x / 55 - ph + i) * 9 + (x / 300) ** 2 * 40).toFixed(1);
      s.setAttribute('d', d); s.setAttribute('opacity', (.22 + .2 * Math.sin(ph + i * 2)).toFixed(2)) });
    gl.forEach((g, i) => g.setAttribute('opacity', (.15 + .5 * Math.abs(Math.sin(t * 1.9 + i * 1.3))).toFixed(2)));
    // las lascas se abren un poco más y el interior humea
    M.set(lerp(.75, 1.15, eOut(p(lt, 0, 2.2))), t);
    st.forEach((pp, i) => { pp.setAttribute('d', steamD(CX - 80 + i * 80, CY - 60, i, t * 1.3, 260)); pp.setAttribute('opacity', (.13 + .05 * Math.sin(t * 1.3 + i)).toFixed(2)); pp.setAttribute('stroke-width', 13 + i * 3) });
  };
};
