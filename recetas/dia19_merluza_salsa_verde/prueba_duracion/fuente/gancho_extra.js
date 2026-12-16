// ==== Prueba de duración (reels de prueba): se añade DETRÁS del custom.js de la merluza, solo para las versiones 30/60/90 ====
// Arranque nuevo, igual en las tres, en DOS PLANOS (corte a 1,0 s):
//  A (0–1,0 s): la cazuela de barro en tres cuartos, muy de cerca, llenando el ancho del encuadre; salsa verde ligada y
//     brillante que se mece y ondula con el vaivén; delante, un lomo grueso con salsa por encima cuyas lascas empiezan a
//     separarse; almejas que terminan de abrirse; acercamiento rápido.
//  B (1,0–2,3 s): plano más cenital y más cerca del lomo, que llena la cazuela; las lascas nacaradas se separan del todo
//     y dejan ver el interior jugoso, que humea; la salsa sigue moviéndose.
// El feed arrancaba con la cazuela entera, más lejos y quieta, bajo el rótulo «Merluza en salsa verde».
// SVG a pantalla completa (coordenadas = píxeles) con una «cámara». Todo vive por debajo del subtítulo (y > 680) y a más
// de ~30 px de los bordes en todo momento, también con el zum y el vaivén.
const GFULL = (inner, defs = '') => `<svg viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden"><defs>${defs}</defs><g class="cam">${inner}</g></svg>`;
const gCam = (cam, cx, cy, s, r = 0, dx = 0, dy = 0) => cam.setAttribute('transform', `translate(${(cx + dx).toFixed(1)},${(cy + dy).toFixed(1)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)}) translate(${-cx},${-cy})`);

// LOMO DE MERLUZA en tres cuartos: un lomo grueso hecho de lascas (bloques curvos con su cara de arriba y su costado),
// con la piel plateada por detrás y la salsa verde por encima; las lascas del centro se separan y dejan ver el interior
// nacarado y jugoso. (x, y) = centro de la base, sobre la salsa. set(abre 0..~1.6, t).
function lomoAbierto(parent, x, y, s = 1) {
  const g = mk('g', { transform: `translate(${x},${y}) scale(${s})` }, parent);
  const W = 230, D = 104, H = 74, N = 8, id = ++uid;
  mk('defs', {}, g).innerHTML = `<linearGradient id="lt${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffdf7"/><stop offset="1" stop-color="#f1e3cc"/></linearGradient>
    <linearGradient id="ls${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#efe0c9"/><stop offset=".7" stop-color="#d9c2a2"/><stop offset="1" stop-color="#b9a07c"/></linearGradient>`;
  const fy = (xx, side) => side * D * Math.sqrt(Math.max(0, 1 - (xx / W) ** 2)) * (1 - .12 * (xx / W));
  mk('ellipse', { cx: 0, cy: 20, rx: W + 30, ry: D + 22, fill: 'rgba(30,45,5,.42)' }, g);
  const bounds = [...Array(N + 1)].map((_, i) => -W + 2 * W * i / N);
  const slabs = [];
  for (let i = 0; i < N; i++) {
    const sg = mk('g', {}, g), x0 = bounds[i] - .5, x1 = bounds[i + 1] + .5, bend = 20;
    const pts = (side, from, to) => { const r = []; for (let k = 0; k <= 8; k++) { const xx = lerp(from, to, k / 8); r.push([xx, fy(xx, side)]) } return r };
    const back = pts(-1, x0, x1), front = pts(1, x1, x0);
    const edge = (xx, yy) => xx + bend * (1 - (yy / D) ** 2);
    const P = (arr, dy) => arr.map(([xx, yy]) => `${edge(xx, yy).toFixed(1)},${(yy + dy).toFixed(1)}`);
    const topPath = 'M' + P(back, -H).join(' L') + ' L' + P(front, -H).join(' L') + 'Z';
    const sidePath = 'M' + P(front, -H).join(' L') + ' L' + P(front.slice().reverse(), 0).join(' L') + 'Z';
    mk('path', { d: sidePath, fill: `url(#ls${id})`, stroke: '#c9ae8b', 'stroke-width': 2 }, sg);
    // capas de la lasca en el costado
    for (let k = 1; k < 4; k++) mk('path', { d: 'M' + P(front, -H + k * H / 4).join(' L'), fill: 'none', stroke: '#fff6e8', 'stroke-width': 2.5, opacity: .55 }, sg);
    mk('path', { d: topPath, fill: `url(#lt${id})`, stroke: '#d8c2a4', 'stroke-width': 3 }, sg);
    const cid = 'lc' + (++uid); mk('clipPath', { id: cid }, sg).innerHTML = `<path d="${topPath}"/>`;
    const tg = mk('g', { 'clip-path': `url(#${cid})` }, sg);
    // piel plateada al fondo, salsa verde que cae por encima y brillo nacarado
    mk('path', { d: 'M' + P(back, -H + 6).join(' L'), fill: 'none', stroke: '#8e9aa3', 'stroke-width': 14, 'stroke-linecap': 'round' }, tg);
    const sx = edge((x0 + x1) / 2, -D * .55), sy = -H - D * .5;
    mk('path', { d: `M${sx - 60},${sy - 30} Q${sx},${sy + 26 + (i % 3) * 10} ${sx + 60},${sy - 30 + (i % 2) * 12} L${sx + 60},${sy - 70} L${sx - 60},${sy - 70} Z`, fill: '#a9c65a', opacity: .92 }, tg);
    mk('path', { d: `M${sx - 30},${sy - 6} q24,${10 + (i % 3) * 4} 50,-4`, fill: 'none', stroke: '#f4fbd8', 'stroke-width': 4, opacity: .8, 'stroke-linecap': 'round' }, tg);
    const mx = edge((x0 + x1) / 2, 0);
    mk('ellipse', { cx: mx - 6, cy: -H + 14 + (i % 3) * 8, rx: 9, ry: 24, fill: '#ffffff', opacity: .9, transform: `rotate(-8 ${mx - 6} ${-H})` }, tg);
    mk('ellipse', { cx: mx + 8, cy: -H + 40, rx: 4, ry: 10, fill: '#f0f6ff', opacity: .7 }, tg);
    slabs.push({ g: sg, i });
  }
  const core = mk('g', {}, g); g.insertBefore(core, slabs[0].g);
  mk('path', { d: `M-36,${-H - D + 4} Q-6,${-H} -32,${-H + D + 4} L-6,${D - 8} Q10,${-10} 32,${D - 6} L36,${-H + D + 2} Q8,${-H} 36,${-H - D + 6} Z`, fill: '#f3e4cf' }, core);
  mk('path', { d: `M-16,${-H - D + 18} Q4,${-H} -12,${-H + D - 4} L14,${-H + D - 4} Q6,${-H} 18,${-H - D + 18} Z`, fill: '#fffdf8' }, core);
  const jugo = [[0, -H - 46, 10, 6], [6, -H + 6, 13, 7], [-2, -H + 52, 10, 5], [4, -H - 80, 7, 4]].map(([cx, cy, rx, ry]) => mk('ellipse', { cx, cy, rx, ry, fill: '#fffbe0', opacity: .8 }, core));
  mk('path', { d: `M${-W - 14},4 A${W + 14},${D + 6} 0 0 0 ${W + 14},4 L${W + 18},28 A${W + 18},${D + 24} 0 0 1 ${-W - 18},28 Z`, fill: '#a9c65a' }, g);
  mk('path', { d: `M${-W * .6},${D + 12} q${W * .6},20 ${W * 1.2},-6`, fill: 'none', stroke: '#f4fbd8', 'stroke-width': 6, opacity: .7 }, g);
  const pj = mk('g', {}, g);
  [[-170, -H - 20], [-110, -H - 50], [120, -H + 14], [170, -H - 26], [70, -H - 60], [-180, -H + 30], [-60, -H + 46], [40, -H + 40], [-20, -H - 70], [150, -H + 50]].forEach(([cx, cy], i) =>
    mk('ellipse', { cx, cy, rx: 11, ry: 5, fill: i % 2 ? '#2f6b2a' : '#4c9a36', transform: `rotate(${i * 37} ${cx} ${cy})` }, pj));
  return { g, set(k, t) {
    slabs.forEach(({ g: sg, i }) => { const c = i - (N - 1) / 2, sgn = Math.sign(c), far = Math.abs(c) - .5;
      const dx = sgn * ((14 + 20 * k) + far * (1 + 2.5 * k)); sg.setAttribute('transform', `translate(${dx.toFixed(1)},${(-far * 2 * k).toFixed(1)}) rotate(${(sgn * (1 + far * 1.2) * k).toFixed(2)} ${bounds[i]} 0)`) });
    core.setAttribute('transform', `scale(${(.7 + .5 * k).toFixed(3)},1)`);
    pj.setAttribute('opacity', clamp(1.6 - k));
    jugo.forEach((j, i) => j.setAttribute('opacity', (.45 + .5 * Math.abs(Math.sin(t * 2.4 + i * 1.3))).toFixed(2)));
  } };
}

// la cazuela del arranque, sin asas (para poder llenar el ancho sin tocar los bordes), con la pared alta a la vista
function cazuelaCerca(parent, CX, CY, RX, RY) {
  const g = mk('g', {}, parent);
  mk('ellipse', { cx: CX, cy: CY + RY * .45 + 40, rx: RX + 10, ry: RY * .62, fill: 'rgba(0,0,0,.4)' }, g);
  mk('path', { d: `M${CX - RX},${CY} L${CX - RX + 16},${CY + 110} A${RX - 16},${RY - 8} 0 0 0 ${CX + RX - 16},${CY + 110} L${CX + RX},${CY} Z`, fill: '#76320f' }, g);
  mk('path', { d: `M${CX - RX + 40},${CY + 70} A${RX - 40},${RY - 30} 0 0 0 ${CX - 60},${CY + RY + 60}`, fill: 'none', stroke: '#c06b3d', 'stroke-width': 12, opacity: .5 }, g);
  const C = cazuela(g, CX, CY, RX, RY);
  C.g.querySelectorAll(':scope > path').forEach(e => e.remove());   // fuera las asas
  C.set('#a2c255', '#d6e69a', .28);
  C.wrap = g;
  return C;
}
// brillos de la salsa que ondulan con el vaivén
function salsaViva(C, RX, RY) {
  motas(C.surf, RX * .85, RY * .82, 140).forEach(m => m.e.setAttribute('opacity', .95));
  const sheen = [...Array(4)].map((_, i) => mk('path', { fill: 'none', stroke: '#fbffe4', 'stroke-width': 11 - i * 2, 'stroke-linecap': 'round', opacity: .5 }, C.over));
  const gl = [...Array(9)].map((_, i) => mk('ellipse', { cx: (rnd() - .5) * RX * 1.5, cy: (rnd() - .5) * RY * 1.4, rx: 22, ry: 7, fill: '#fff', opacity: .4 }, C.over));
  return (ph, t) => {
    sheen.forEach((s, i) => { let d = ''; const y0 = -RY * .55 + i * RY * .36, w = RX * (.8 - .1 * Math.abs(i - 1.5));
      for (let x = -w; x <= w; x += 15) d += (d ? ' L' : 'M') + x.toFixed(0) + ',' + (y0 + Math.sin(x / 50 - ph * 1.3 + i) * 12 + Math.sin(ph) * 14).toFixed(1);
      s.setAttribute('d', d); s.setAttribute('opacity', (.3 + .25 * Math.sin(ph + i * 2)).toFixed(2)) });
    gl.forEach((g, i) => g.setAttribute('opacity', (.15 + .6 * Math.abs(Math.sin(t * 2.6 + i * 1.3))).toFixed(2)));
  };
}

ILL.ligaMacro = (box, o) => {
  const CUT = 1.0;
  box.innerHTML = GFULL(`<g class="A"></g><g class="B"></g><g class="st" fill="none" stroke="#eef6f8" stroke-linecap="round"></g>`);
  const svg = box.firstChild, q = s => svg.querySelector(s), cam = q('.cam'), A = q('.A'), B = q('.B');
  // --- plano A: la cazuela llena el ancho (40–1040 px) ---
  const a = { CX: 540, CY: 1160, RX: 494, RY: 360 };
  const CA = cazuelaCerca(A, a.CX, a.CY, a.RX, a.RY);
  [[-250, -150, -12], [300, -60, 24], [60, -250, 8]].forEach(([x, y, r], i) => rodaja(CA.items, x, y, i === 2 ? 82 : 96, r).set(1));
  const almA = [[-390, 40, -20], [-120, -270, 5], [230, -235, 30], [370, 150, 40], [-330, 190, -30]].map(([x, y, r]) => almeja(CA.items, x, y, 1.3, r));
  const vivaA = salsaViva(CA, a.RX, a.RY);
  const MA = lomoAbierto(mk('g', { transform: `translate(${a.CX},${a.CY}) rotate(-7)` }, CA.wrap), -10, 140, 1.22);
  // --- plano B: más cenital y más cerca; el lomo llena la cazuela ---
  const b = { CX: 540, CY: 1190, RX: 478, RY: 420 };
  const CB = cazuelaCerca(B, b.CX, b.CY, b.RX, b.RY);
  [[-300, -230, -20], [310, -210, 30]].forEach(([x, y, r]) => almeja(CB.items, x, y, 1.5, r).open(1));
  rodaja(CB.items, 40, -300, 90, 10).set(1);
  const vivaB = salsaViva(CB, b.RX, b.RY);
  const MB = lomoAbierto(mk('g', { transform: `translate(${b.CX},${b.CY}) rotate(9)` }, CB.wrap), 0, 140, 1.42);
  const st = [...Array(3)].map(() => mk('path', {}, q('.st')));
  return (lt, D, t) => {
    const ph = t * 5.2, inA = lt < CUT;
    A.setAttribute('display', inA ? 'inline' : 'none'); B.setAttribute('display', inA ? 'none' : 'inline');
    if (inA) {
      // acercamiento rápido ×1,00 → ×1,04 que baja hacia el lomo (la cazuela sigue dentro del encuadre)
      const k = eOut(p(lt, 0, CUT));
      gCam(cam, a.CX, 1300, lerp(1, 1.035, k), lerp(-1.2, 0, k), 0, lerp(0, -30, k));
      CA.wrap.setAttribute('transform', `translate(${(Math.sin(ph) * 6).toFixed(1)},0) rotate(${(Math.sin(ph) * .8).toFixed(2)} ${a.CX} ${a.CY})`);
      vivaA(ph, t);
      almA.forEach((al, i) => al.open(clamp(.35 + eOut(p(lt, i * .08, .6)) * .65)));
      MA.set(lerp(.35, .8, eInOut(k)), t);
    } else {
      const k = eOut(p(lt, CUT, 1.3));
      gCam(cam, b.CX, 1150, lerp(1, 1.04, k), lerp(.8, -.6, k), lerp(14, -14, k), 0);
      CB.wrap.setAttribute('transform', `translate(${(Math.sin(ph) * 5).toFixed(1)},0) rotate(${(Math.sin(ph) * .7).toFixed(2)} ${b.CX} ${b.CY})`);
      vivaB(ph, t);
      MB.set(lerp(.8, 1.4, k), t);
    }
    const sy = inA ? 1080 : 1040, ko = inA ? .7 : 1;
    st.forEach((pp, i) => { pp.setAttribute('d', steamD(440 + i * 100, sy, i, t * 1.4, 300)); pp.setAttribute('opacity', ((.12 + .05 * Math.sin(t * 1.3 + i)) * ko).toFixed(2)); pp.setAttribute('stroke-width', 14 + i * 4) });
  };
};
