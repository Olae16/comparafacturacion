// Tarta de turrón (n30, variación 6 «lista para capturar») — versión en DIBUJO. Todo se pinta en canvas 2D dentro de engine.html:
// plato, cacharros y movimiento propios; ninguna imagen externa. Se genera con montar.sh a partir de src/.
// ================= 1 · útiles de dibujo (canvas 2D, coordenadas de página 1080×1920) =================
const PI = Math.PI, TAU = PI * 2, rad = g => g * PI / 180;
const RNG = s => { s = (s * 7919 + 13) % 2147483647; const f = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; f(); f(); return f; };
const cv = (w = 1080, h = 1920) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.lineJoin = x.lineCap = 'round'; return x; };
const pinta = (w, h, fn) => { const x = cv(w, h); fn(x); return x.canvas; };
const LG = (x, a, b, c, d, st) => { const g = x.createLinearGradient(a, b, c, d); st.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const RG = (x, a, b, r, st, a0 = a, b0 = b, r0 = 0) => { const g = x.createRadialGradient(a0, b0, r0, a, b, r); st.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const con = (x, fn) => { x.save(); fn(x); x.restore(); };
const elip = (x, cx, cy, rx, ry, rot = 0, a = 0, b = TAU) => { x.beginPath(); x.ellipse(cx, cy, Math.max(0, rx), Math.max(0, ry), rot, a, b); };
const pts = (x, P, cerrar = true) => { x.beginPath(); P.forEach((q, i) => i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1])); if (cerrar) x.closePath(); };
// curva cerrada suave que pasa cerca de los puntos
const suave = (x, P) => { const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], n = P.length; x.beginPath(); let q = m(P[n - 1], P[0]); x.moveTo(q[0], q[1]); P.forEach((a, i) => { q = m(a, P[(i + 1) % n]); x.quadraticCurveTo(a[0], a[1], q[0], q[1]); }); x.closePath(); };
const irregular = (R, cx, cy, rx, ry, n, j = .35, rot = 0) => [...Array(n)].map((_, i) => { const a = i / n * TAU + (R() - .5) * 1.1 / n * 3, r = 1 - j + R() * j * 1.6, u = Math.cos(a) * r * rx, v = Math.sin(a) * r * ry, c = Math.cos(rot), s = Math.sin(rot); return [cx + u * c - v * s, cy + u * s + v * c]; });
const elige = (R, L) => L[Math.floor(R() * L.length)];
const borr = (x, b, fn) => con(x, () => { x.filter = `blur(${b}px)`; fn(x); });

const C = { crema: '#E2B67C', luz: '#F6DCB0', sombra: '#B67D3E', oscuro: '#7C4A1C', alm: '#FCF1D8', almS: '#DDBE8E', piel: '#93501F', migas: ['#8A4715', '#A95E1E', '#C2782C', '#D99444', '#EDB566'], tinta: '#5A3010' };

// ================= 2 · almendra y turrón =================
function trozo(x, cx, cy, s, R, o = {}) {          // almendra picada: cara de arriba clara, canto más oscuro y sombra debajo
  const P = irregular(R, cx, cy, s, s * .62, 5 + Math.floor(R() * 2), .3, R() * TAU), g = s * .38;
  if (!o.sinSombra) { x.fillStyle = 'rgba(84,42,10,.38)'; pts(x, P.map(q => [q[0] + s * .3, q[1] + g + s * .2])); x.fill(); }
  x.fillStyle = R() < .22 ? '#A9642C' : '#D3AD78'; x.strokeStyle = x.fillStyle; x.lineWidth = s * .16;
  for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length]; pts(x, [a, b, [b[0], b[1] + g], [a[0], a[1] + g]]); x.fill(); x.stroke(); }
  x.fillStyle = LG(x, cx - s, cy - s, cx + s, cy + s, [[0, '#FFFCF0'], [.6, '#FAE9C8'], [1, '#EFD3A2']]); x.strokeStyle = 'rgba(150,96,40,.45)'; x.lineWidth = Math.max(1, s * .08); pts(x, P); x.fill(); x.stroke();
  x.strokeStyle = 'rgba(255,255,255,.95)'; x.lineWidth = Math.max(1, s * .11); x.beginPath(); x.moveTo(cx - s * .45, cy - s * .12); x.lineTo(cx - s * .05, cy - s * .26); x.stroke();
}
function entera(x, cx, cy, s, rot, piel, R) {      // almendra entera (con piel o pelada)
  con(x, () => {
    x.translate(cx, cy); x.fillStyle = 'rgba(84,42,10,.4)'; elip(x, s * .16, s * .34, s * 1.02, s * .56, rot); x.fill(); x.rotate(rot);
    const f = () => { x.beginPath(); x.moveTo(s * 1.12, 0); x.bezierCurveTo(s * .6, -s * .62, -s * .95, -s * .74, -s, 0); x.bezierCurveTo(-s * .95, s * .74, s * .6, s * .62, s * 1.12, 0); };
    f(); x.fillStyle = piel ? LG(x, 0, -s * .6, 0, s * .6, [[0, '#CC7E3C'], [.5, '#A35A25'], [1, '#6D3511']]) : LG(x, 0, -s * .6, 0, s * .6, [[0, '#FFFBEE'], [.55, '#F7E3BC'], [1, '#CFA469']]); x.fill();
    con(x, () => { x.clip(); x.strokeStyle = piel ? 'rgba(80,36,8,.5)' : 'rgba(176,122,60,.35)'; x.lineWidth = s * .05; for (let i = -2; i <= 2; i++) { x.beginPath(); x.moveTo(-s, i * s * .1); x.quadraticCurveTo(0, i * s * .3, s * 1.1, 0); x.stroke(); } });
    f(); x.strokeStyle = piel ? '#5B2A0B' : 'rgba(140,86,34,.7)'; x.lineWidth = s * .06; x.stroke();
    x.strokeStyle = 'rgba(255,255,255,.8)'; x.lineWidth = s * .13; x.beginPath(); x.moveTo(-s * .6, -s * .3); x.quadraticCurveTo(-s * .1, -s * .48, s * .35, -s * .26); x.stroke();
  });
}
// trozo de turrón blando: caja irregular en tres cuartos, con almendra dentro y brillo de aceite. sx, sy, sz = medidas; yaw en grados
function turron(x, cx, cy, sx, sy, sz, yaw, seed, o = {}) {
  const R = RNG(seed), k = o.k || .45, c = Math.cos(rad(yaw)), s = Math.sin(rad(yaw)), pr = (a, b, z) => [cx + a * c - b * s, cy + (a * s + b * c) * k - z];
  const j = Math.min(sx, sy) * (o.j ?? .05), J = () => (R() - .5) * 2 * j, ES = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [a * sx / 2 + J(), b * sy / 2 + J()]);
  const caras = []; for (let i = 0; i < 4; i++) { const A = ES[i], B = ES[(i + 1) % 4], nx = B[1] - A[1], ny = -(B[0] - A[0]), vy = nx * s + ny * c, vx = nx * c - ny * s, L = Math.hypot(nx, ny); if (vy > 0) caras.push({ A, B, lz: vx / L }); }
  const base = ES.map(q => pr(q[0], q[1], 0));
  if (!o.sinSombra) borr(x, sz * .1 + 2, () => { x.fillStyle = 'rgba(62,28,6,.5)'; pts(x, base.map(q => [q[0] + sz * .22, q[1] + sz * .1])); x.fill(); });
  const cara = (Q, tonos, wid, hgt) => con(x, () => { // Q: a b c d (arriba izq, arriba dcha, abajo dcha, abajo izq)
    x.lineWidth = Math.max(2, sz * .07); x.fillStyle = x.strokeStyle = LG(x, Q[0][0], Q[0][1], Q[3][0], Q[3][1], [[0, tonos[0]], [1, tonos[1]]]); pts(x, Q); x.fill(); x.stroke(); pts(x, Q); x.clip();
    const en = (u, v) => [lerp(lerp(Q[0][0], Q[1][0], u), lerp(Q[3][0], Q[2][0], u), v), lerp(lerp(Q[0][1], Q[1][1], u), lerp(Q[3][1], Q[2][1], u), v)], f = Math.min(sz, sx, sy) / 60, n = wid * hgt / (f * f);
    for (let i = 0; i < n / 260; i++) { const q = en(R(), R()); x.fillStyle = R() < .5 ? 'rgba(120,66,18,.22)' : 'rgba(255,226,170,.28)'; suave(x, irregular(R, q[0], q[1], f * (3 + R() * 7), f * (2 + R() * 4), 6)); x.fill(); }
    for (let i = 0; i < n / 420; i++) { const q = en(.06 + R() * .88, .08 + R() * .84), r = f * (3.2 + R() * 5.5), P = irregular(R, q[0], q[1], r, r * .66, 5, .3, R() * 6); x.fillStyle = 'rgba(92,46,10,.5)'; pts(x, P.map(a => [a[0] + f * 1.2, a[1] + f * 1.5])); x.fill(); x.fillStyle = elige(R, ['#FFF3D6', '#F9E2B6', '#FFF8E6', '#EBCB97']); pts(x, P); x.fill(); if (R() < .25) { x.strokeStyle = '#94511F'; x.lineWidth = f * 1.5; x.beginPath(); x.moveTo(P[0][0], P[0][1]); x.lineTo(P[1][0], P[1][1]); x.stroke(); } }
    for (let i = 0; i < n / 170; i++) { const q = en(R(), R()); x.fillStyle = R() < .6 ? 'rgba(98,50,12,.55)' : 'rgba(255,240,205,.8)'; elip(x, q[0], q[1], f * (.6 + R()), f * (.5 + R() * .7)); x.fill(); }
  });
  caras.sort((a, b) => a.lz - b.lz).forEach(({ A, B, lz }) => { const izq = lz < .15, a = pr(A[0], A[1], sz), b = pr(B[0], B[1], sz), Q = a[0] < b[0] ? [a, b, pr(B[0], B[1], 0), pr(A[0], A[1], 0)] : [b, a, pr(A[0], A[1], 0), pr(B[0], B[1], 0)]; cara(Q, izq ? ['#D9A05A', '#B87834'] : ['#B87635', '#8C5220'], Math.hypot(B[0] - A[0], B[1] - A[1]), sz); });
  const T = ES.map(q => pr(q[0], q[1], sz)), i0 = T.reduce((m, q, i) => q[0] + q[1] < T[m][0] + T[m][1] ? i : m, 0), U = [0, 1, 2, 3].map(i => T[(i0 + i) % 4]);
  cara(U, ['#F6D49B', '#DFAB67'], sx, sy);
  x.strokeStyle = 'rgba(255,244,214,.85)'; x.lineWidth = Math.max(1.4, sz * .035); const fr = T.map((q, i) => [q, T[(i + 1) % 4]]).filter(([a, b]) => (a[1] + b[1]) / 2 > cy - sz); fr.forEach(([a, b]) => { x.beginPath(); x.moveTo(a[0], a[1]); x.quadraticCurveTo((a[0] + b[0]) / 2 + J() * .5, (a[1] + b[1]) / 2 + J() * .4, b[0], b[1]); x.stroke(); });
  con(x, () => { pts(x, T); x.clip(); x.fillStyle = 'rgba(255,255,255,.5)'; const q = [cx - sx * .14, cy - sz - sy * k * .16]; suave(x, irregular(R, q[0], q[1], sx * .2, sy * k * .13, 7, .3)); x.fill(); });
}

// ================= 3 · texturas del corte, de la pared y de la base =================
function migas(x, w, y0, h, e, R) {                // base de galleta: grumos con luz arriba a la izquierda y huecos oscuros
  x.fillStyle = LG(x, 0, y0, 0, y0 + h, [[0, '#6B3812'], [1, '#4B250A']]); x.fillRect(0, y0, w, h);
  const n = w * h / (e * e * 34);
  for (let i = 0; i < n; i++) {
    const r = e * (3.5 + R() * R() * 9), a = R() * w, b = y0 + R() * h, P = irregular(R, a, b, r, r * .78, 7, .3, R() * 3), t = Math.min(4, Math.floor(R() * 3.4 + (1 - (b - y0) / h) * 1.7));
    x.fillStyle = 'rgba(58,26,5,.55)'; suave(x, P.map(q => [q[0] + e * 1.3, q[1] + e * 1.9])); x.fill(); x.fillStyle = C.migas[t]; suave(x, P); x.fill();
    if (r > e * 5) { x.fillStyle = 'rgba(255,226,166,.45)'; suave(x, irregular(R, a - r * .25, b - r * .28, r * .45, r * .26, 6)); x.fill(); x.fillStyle = 'rgba(80,38,8,.4)'; for (let j = 0; j < 3; j++) { elip(x, a + (R() - .3) * r, b + (R() - .3) * r * .8, e * .9, e * .8); x.fill(); } }
  }
  for (let i = 0; i < n / 9; i++) { x.fillStyle = 'rgba(255,244,214,.75)'; elip(x, R() * w, y0 + R() * h * .8, e * (.8 + R()), e * (.5 + R() * .5)); x.fill(); }
}
// w×h; fb: fracción que ocupa la base; e: tamaño del grano; fuera: pared exterior (más lisa)
function texCorte(w, h, fb, e, seed, fuera) {
  return pinta(w, h, x => {
    const R = RNG(seed), hc = h * (1 - fb);
    x.fillStyle = LG(x, 0, 0, 0, hc, [[0, '#FBDCA4'], [.12, '#F4C681'], [.6, '#EAB266'], [1, '#D49443']]); x.fillRect(0, 0, w, h);
    for (let i = 0; i < w * hc / (e * e * 900); i++) { x.fillStyle = R() < .5 ? `rgba(255,234,196,${.1 + R() * .14})` : `rgba(168,106,46,${.05 + R() * .09})`; suave(x, irregular(R, R() * w, R() * hc, e * (14 + R() * 42), e * (6 + R() * 14), 8, .4)); x.fill(); }
    for (let i = 0; i < h / (e * (fuera ? 16 : 9)); i++) { const y = R() * hc, a = R() * w, l = e * (50 + R() * 170); x.strokeStyle = R() < .55 ? 'rgba(255,240,210,.3)' : 'rgba(150,92,36,.16)'; x.lineWidth = e * (1 + R() * 2.4); x.beginPath(); x.moveTo(a, y); x.bezierCurveTo(a + l * .3, y + e * (R() - .5) * 9, a + l * .7, y + e * (R() - .5) * 9, a + l, y + e * (R() - .5) * 5); x.stroke(); }
    const area = w * hc / (e * e);
    if (!fuera) for (let i = 0; i < area / 620; i++) { const a = R() * w, b = R() * hc, r = e * (1 + R() * 2.4); x.fillStyle = 'rgba(158,92,28,.3)'; elip(x, a, b, r * 1.25, r); x.fill(); x.fillStyle = 'rgba(255,240,208,.55)'; elip(x, a + r * .2, b + r * .75, r, r * .35); x.fill(); }
    for (let i = 0; i < area / 260; i++) { x.fillStyle = R() < .5 ? 'rgba(120,64,20,.62)' : 'rgba(255,248,226,.85)'; elip(x, R() * w, R() * hc, e * (.7 + R() * 1.1), e * (.6 + R() * .8)); x.fill(); }
    for (let i = 0; i < area / (fuera ? 3000 : 1050); i++) {   // almendra dentro de la crema
      const a = R() * w, b = hc * (.05 + R() * .9), r = e * (4 + R() * (fuera ? 4 : 8)), P = irregular(R, a, b, r, r * .6, 5, .3, R() * 3);
      x.fillStyle = 'rgba(150,84,24,.42)'; suave(x, irregular(R, a + e * .8, b + e * 1.6, r * 1.06, r * .7, 7, .1)); x.fill();
      x.fillStyle = LG(x, a - r, b - r, a + r, b + r, [[0, '#FFFBEC'], [1, '#F0D6A8']]); pts(x, P); x.fill();
      if (R() < .35) { x.strokeStyle = '#9A5522'; x.lineWidth = e * 1.8; x.beginPath(); x.moveTo(P[0][0], P[0][1]); x.lineTo(P[1][0], P[1][1]); x.stroke(); }
      x.strokeStyle = '#fff'; x.lineWidth = e; x.beginPath(); x.moveTo(a - r * .45, b - r * .15); x.lineTo(a + r * .1, b - r * .25); x.stroke();
    }
    // sombra de la crema sobre la base y límite irregular
    const t = pinta(w, h, y => { migas(y, w, hc - e * 8, h - hc + e * 8, e, R); y.globalCompositeOperation = 'destination-in'; y.beginPath(); y.moveTo(0, h + 9); for (let a = 0, v = 0; a <= w + 9; a += e * 7) { v = Math.sin(a / e / 37) * 2.4 + (R() - .5) * 7; y.lineTo(a, hc + v * e); } y.lineTo(w + 9, h + 9); y.fill(); });
    x.fillStyle = LG(x, 0, hc - e * 26, 0, hc + e * 4, [[0, 'rgba(130,72,22,0)'], [1, 'rgba(130,72,22,.5)']]); x.fillRect(0, hc - e * 26, w, e * 32); x.drawImage(t, 0, 0);
    // filo de arriba, cremoso
    x.fillStyle = LG(x, 0, 0, 0, e * 9, [[0, 'rgba(255,248,228,.95)'], [1, 'rgba(255,248,228,0)']]); x.fillRect(0, 0, w, e * 9);
  });
}

// ================= 4 · la tarta: disco o cuña en tres cuartos =================
// T = { cx, cy (centro de la cara de arriba), rx, k (achatado), H, fb, e (grano) }
const P0 = (T, r, th, z = 0) => [T.cx + r * T.rx * Math.cos(rad(th)), T.cy + r * T.rx * T.k * Math.sin(rad(th)) - z];
const ENCIMA = (() => { // reparto de almendra picada y turrón: [r, ángulo, tipo, tamaño, giro, semilla]
  const R = RNG(31), L = []; const cubos = [[.62, 8, 50], [.86, -8, 38], [.78, 62, 46], [.58, 95, 52], [.8, 126, 44], [.62, 168, 50], [.84, 205, 44], [.55, 236, 40], [.82, 262, 42], [.8, 312, 42], [.28, 130, 40], [.36, 285, 36]];
  cubos.forEach(([r, a, s], i) => L.push([r, a, 'cubo', s / 370, 18 + (i * 47) % 60, 100 + i]));
  const lejos = (r, a, d) => L.every(q => { const u = r * Math.cos(rad(a)) - q[0] * Math.cos(rad(q[1])), v = r * Math.sin(rad(a)) - q[0] * Math.sin(rad(q[1])); return Math.hypot(u, v) > d + q[3] * (q[2] === 'cubo' ? .7 : .75); });
  [[.4, 20], [.8, 22], [.93, 95], [.42, 60], [.7, 145], [.5, 200], [.72, 235], [.6, 290], [.9, 340], [.88, 170]].forEach(([r, a], i) => L.push([r, a, i % 2 ? 'entera' : 'piel', .05, (i * 71) % 180, 200 + i]));
  for (let i = 0; i < 2600; i++) { const r = Math.sqrt(R()) * .955, a = R() * 360, s = .017 + R() * R() * .03; if (R() < .25 + r * .9 && lejos(r, a, s * .72)) L.push([r, a, 'trozo', s, 0, 1000 + i]); }
  return L;
})();
const dentro = (a, a0, a1) => { a = ((a - a0) % 360 + 360) % 360; return a <= a1 - a0; };
const cubreCosa = (x, T, q, dy = 0) => { const [px, py] = P0(T, q[0], q[1]), s = q[3] * T.rx, R = RNG(q[5]); if (q[2] === 'cubo') turron(x, px, py + dy, s * 1.25, s * 1.1, s * .95, q[4], q[5]); else if (q[2] === 'trozo') trozo(x, px, py - s * .35 + dy, s, R); else entera(x, px, py - s * .3 + dy, s, rad(q[4]), q[2] === 'piel', R); };
const cobertura = (x, T, f = () => true) => ENCIMA.filter(f).sort((a, b) => P0(T, a[0], a[1])[1] - P0(T, b[0], b[1])[1]).forEach(q => cubreCosa(x, T, q));
const cacheT = {};
const tex = (T, fuera) => { const k = [T.rx, T.H, fuera].join(); return cacheT[k] || (cacheT[k] = texCorte(Math.round(T.rx * (fuera ? 3.2 : 1)), T.H, T.fb, T.e, fuera ? 5 : 9, fuera)); };
// una cara plana vertical desde A a B (puntos de arriba); usa la textura entre u0 y u1; luz: −1 oscura … 1 clara
function cara(x, T, A, B, u0, u1, luz) {
  const t = tex(T, false), sx = u0 * t.width, w = (u1 - u0) * t.width;
  con(x, () => { x.transform((B[0] - A[0]) / w, (B[1] - A[1]) / w, 0, 1, A[0], A[1]); x.drawImage(t, sx, 0, w, T.H, 0, 0, w, T.H);
    x.globalCompositeOperation = 'source-atop'; x.fillStyle = luz < 0 ? `rgba(120,54,8,${-luz})` : `rgba(255,240,205,${luz})`; x.fillRect(0, 0, w, T.H);
    x.fillStyle = LG(x, 0, 0, w, 0, [[0, 'rgba(255,246,222,.22)'], [.3, 'rgba(255,246,222,0)'], [.72, 'rgba(120,62,18,0)'], [1, 'rgba(120,62,18,.2)']]); x.fillRect(0, 0, w, T.H); });
  bordeMigas(x, T, [A, B], Math.round(Math.hypot(B[0] - A[0], B[1] - A[1]) / T.e / 7), 77 + Math.round(u0 * 50));
}
function bordeMigas(x, T, L, n, seed) {            // la base no acaba en línea recta: grumos que asoman por abajo
  const R = RNG(seed), m = Math.round(n * 1.5); for (let i = 0; i < m; i++) { const u = R() * (L.length - 1), j = Math.min(L.length - 2, Math.floor(u)), f = u - j, r = T.e * (1.6 + R() * R() * 6.5), a = lerp(L[j][0], L[j + 1][0], f) + (R() - .5) * r, b = lerp(L[j][1], L[j + 1][1], f) + T.H - r * (.2 + R() * 1.3);
    const P = irregular(R, a, b, r, r * (.65 + R() * .3), 7, .38, R() * 3); x.fillStyle = 'rgba(66,30,6,.8)'; suave(x, P.map(q => [q[0] + r * .12, q[1] + r * .26])); x.fill(); x.fillStyle = elige(R, C.migas); suave(x, P); x.fill(); if (r > T.e * 3.4) { x.fillStyle = 'rgba(255,224,160,.5)'; suave(x, irregular(R, a - r * .25, b - r * .25, r * .42, r * .25, 6)); x.fill(); } }
}
function pared(x, T, a0, a1) {                     // pared exterior entre dos ángulos (solo la parte que mira hacia aquí)
  const t = tex(T, true), L = [], N = Math.max(3, Math.ceil((a1 - a0) / 1.5)); if (a1 <= a0) return;
  for (let i = 0; i <= N; i++) L.push(P0(T, 1, lerp(a1, a0, i / N)));   // de izquierda a derecha
  for (let i = 0; i < N; i++) { const A = L[i], B = L[i + 1], sw = t.width / 180 * (a1 - a0) / N, sx = clamp((180 - lerp(a1, a0, i / N)) / 180 * t.width, 0, t.width - sw - 1), dx = B[0] - A[0]; if (dx < .05) continue; con(x, () => { x.transform((dx + .8) / sw, (B[1] - A[1]) / sw, 0, 1, A[0], A[1]); x.drawImage(t, sx, 0, sw, T.H, 0, 0, sw, T.H); }); }
  const X0 = T.cx - T.rx, X1 = T.cx + T.rx, zona = () => { x.beginPath(); L.forEach((q, i) => i ? x.lineTo(q[0], q[1] - 1) : x.moveTo(q[0], q[1] - 1)); [...L].reverse().forEach(q => x.lineTo(q[0], q[1] + T.H + 1)); x.closePath(); };
  con(x, () => { zona(); x.clip(); x.fillStyle = LG(x, X0, 0, X1, 0, [[0, 'rgba(120,62,18,.34)'], [.07, 'rgba(120,62,18,.05)'], [.2, 'rgba(255,236,190,.26)'], [.36, 'rgba(255,244,214,.1)'], [.55, 'rgba(120,62,18,.04)'], [.8, 'rgba(128,56,8,.3)'], [1, 'rgba(96,38,4,.56)']]); x.fillRect(X0, T.cy - T.rx, 2 * T.rx, T.rx * 2 + T.H);
    // reflejo frío del fondo en el canto en sombra
    x.fillStyle = LG(x, X1 - T.rx * .12, 0, X1, 0, [[0, 'rgba(90,170,200,0)'], [1, 'rgba(150,205,220,.14)']]); x.fillRect(X0, T.cy - T.rx, 2 * T.rx, T.rx * 2 + T.H); });
  bordeMigas(x, T, L, Math.round((a1 - a0) / 180 * T.rx * 3 / T.e / 8), 41);
}
function tapa(x, T, camino) {                      // cara de arriba: crema con pasadas de espátula y brillo
  con(x, () => { camino(); x.fillStyle = LG(x, T.cx - T.rx, T.cy - T.rx * T.k, T.cx + T.rx, T.cy + T.rx * T.k, [[0, '#FFE7B8'], [.45, '#F6CB86'], [1, '#E0A352']]); x.fill(); x.clip(); const R = RNG(17);
    for (let i = 0; i < 46; i++) { const r = .1 + R() * .9, a = R() * TAU; x.strokeStyle = R() < .6 ? 'rgba(255,248,226,.5)' : 'rgba(170,110,48,.22)'; x.lineWidth = T.e * (2 + R() * 6); elip(x, T.cx, T.cy, T.rx * r, T.rx * r * T.k, 0, a, a + .3 + R() * .8); x.stroke(); }
    for (let i = 0; i < 260; i++) { const q = P0(T, Math.sqrt(R()), R() * 360); x.fillStyle = R() < .5 ? 'rgba(124,68,22,.55)' : 'rgba(255,252,238,.9)'; elip(x, q[0], q[1], T.e * (.8 + R()), T.e * (.5 + R() * .6)); x.fill(); }
    x.fillStyle = RG(x, T.cx - T.rx * .45, T.cy - T.rx * .1, T.rx * .5, [[0, 'rgba(255,255,255,.42)'], [1, 'rgba(255,255,255,0)']]); x.fillRect(T.cx - T.rx, T.cy - T.rx, T.rx * 2, T.rx * 2); });
}
const arcoP = (T, a0, a1, r = 1) => [...Array(41)].map((_, i) => P0(T, r, lerp(a0, a1, i / 40)));
const filo = (x, T, L, w = 3) => { x.strokeStyle = 'rgba(255,250,232,.85)'; x.lineWidth = T.e * w; pts(x, L, false); x.stroke(); };
// tarta entera, o sin la cuña que va de h0 a h1 (−90 < h0 < h1)
function tarta(x, T, h0, h1, o = {}) {
  const hay = h0 != null, O = [T.cx, T.cy];
  if (!hay) { pared(x, T, 0, 180); tapa(x, T, () => elip(x, T.cx, T.cy, T.rx, T.rx * T.k)); filo(x, T, arcoP(T, 4, 176)); if (!o.limpia) cobertura(x, T); return; }
  // cara del fondo del hueco (la de h0), con la sombra que le echa la porción
  const A = O, B = P0(T, 1, h0); if (Math.cos(rad(h0)) > 0) { cara(x, T, A, B, 0, 1, -.1); con(x, () => { pts(x, [A, B, [B[0], B[1] + T.H], [A[0], A[1] + T.H]]); x.clip(); x.fillStyle = LG(x, A[0], 0, B[0], 0, [[0, 'rgba(70,30,6,.5)'], [.35, 'rgba(70,30,6,.16)'], [1, 'rgba(70,30,6,.05)']]); x.fillRect(A[0] - 9, A[1] - T.rx, T.rx * 1.2, T.rx + T.H * 2); }); }
  if (h1 > 90) cara(x, T, P0(T, 1, h1), O, 1, 0.001, -.2);
  if (h0 > 0) pared(x, T, 0, h0);
  pared(x, T, Math.max(0, h1), 180);
  const C0 = arcoP(T, h1, h0 + 360); tapa(x, T, () => pts(x, [O, ...C0])); filo(x, T, arcoP(T, Math.max(h1, 4), 176)); filo(x, T, [O, B], 2); 
  if (!o.limpia) cobertura(x, T, q => !dentro(q[1], h0 - 3, h1 + 3));
}
// porción: cuña de a0 a a1 (se ven la cara de a1 y la pared). desde r0: solo de ese radio hacia fuera; hasta r1: solo la punta
function porcion(x, T, a0, a1, o = {}) {
  const r0 = o.r0 || 0, punta = o.r1, O = P0(T, r0, a1), rf = punta || 1, B = P0(T, rf, a1);
  if (punta) { const D = P0(T, rf, a0); if (a1 < 90) { cara(x, T, B, D, .15, .15 + rf * .8 * (a1 - a0) / 60, -.26); } }
  else pared(x, T, Math.max(0, a0), a1);
  cara(x, T, O, B, r0, rf, .06);
  const L = punta ? [[T.cx, T.cy], P0(T, rf, a0), B] : [...(r0 ? [P0(T, r0, a0)] : [[T.cx, T.cy]]), ...arcoP(T, a0, a1), O];
  tapa(x, T, () => pts(x, L)); filo(x, T, [O, B], 3.4); if (!punta) filo(x, T, arcoP(T, Math.max(0, a0), a1), 3); else filo(x, T, [B, P0(T, rf, a0)], 2);
  cobertura(x, T, q => dentro(q[1], a0 + 2.5, a1 - 2.5) && q[0] > .06 && (r0 ? q[0] > r0 + .03 : true) && (punta ? q[0] < rf - .03 : true));
  // luz de borde en la arista de la cara
  x.strokeStyle = 'rgba(255,248,226,.55)'; x.lineWidth = T.e * 2.2; x.beginPath(); x.moveTo(B[0], B[1] + 4); x.lineTo(B[0], B[1] + T.H * (1 - T.fb) - 4); x.stroke();
}

// pulso de mano: desplaza un poco filas y columnas para que ninguna arista salga de regla
function pulso(c, amp = 1.6, seed = 3) {
  const w = c.width, h = c.height, on = v => Math.sin(v / 23 + seed) * .5 + Math.sin(v / 9.7 + seed * 2.3) * .32 + Math.sin(v / 51 + seed * 5) * .6;
  const a = pinta(w, h, x => { for (let y = 0; y < h; y += 2) x.drawImage(c, 0, y, w, 2, Math.round(on(y) * amp * 4) / 4, y, w, 2); });
  return pinta(w, h, x => { for (let u = 0; u < w; u += 2) x.drawImage(a, u, 0, 2, h, u, Math.round(on(u + 400) * amp * 4) / 4, 2, h); });
}
const capa = (fn, amp) => { const c = pinta(1080, 1920, fn); return amp === 0 ? c : pulso(c, amp); };

// ================= 5 · plato, paleta y tenedor =================
function plato(x, cx, cy, rx, ry, g = 20) {
  borr(x, 26, () => { x.fillStyle = 'rgba(2,18,30,.62)'; elip(x, cx + 26, cy + g + 30, rx * 1.0, ry * 1.02); x.fill(); });
  x.fillStyle = LG(x, cx - rx, 0, cx + rx, 0, [[0, '#C9BBA4'], [.3, '#EFE6D6'], [1, '#8D8378']]); elip(x, cx, cy + g, rx * .985, ry * .985); x.fill();
  x.fillStyle = LG(x, cx - rx, cy - ry, cx + rx * .7, cy + ry, [[0, '#FFFFFF'], [.55, '#F7F1E6'], [1, '#D9CDBA']]); elip(x, cx, cy, rx, ry); x.fill();
  x.strokeStyle = LG(x, cx - rx, 0, cx + rx, 0, [[0, '#F7D27F'], [.22, '#FFF0BE'], [.45, '#C98A2B'], [.7, '#F2C666'], [1, '#93601A']]); x.lineWidth = Math.max(5, rx * .013); elip(x, cx, cy, rx - 3, ry - 2); x.stroke();
  x.fillStyle = LG(x, cx - rx * .7, cy - ry * .7, cx + rx * .6, cy + ry * .7, [[0, '#DDD2C0'], [.5, '#F3ECE0'], [1, '#FFFDF8']]); elip(x, cx, cy, rx * .775, ry * .755); x.fill();
  x.fillStyle = LG(x, 0, cy - ry * .7, 0, cy + ry * .75, [[0, '#EFE7DA'], [1, '#FAF6EE']]); elip(x, cx + 3, cy + 5, rx * .762, ry * .735); x.fill();
  x.strokeStyle = 'rgba(255,255,255,.95)'; x.lineWidth = rx * .02; elip(x, cx, cy, rx * .89, ry * .885, 0, rad(150), rad(200)); x.stroke(); x.lineWidth = rx * .01; elip(x, cx, cy, rx * .89, ry * .885, 0, rad(205), rad(216)); x.stroke();
}
const sombraCuna = (x, T, a0, a1, dx = 36, dy = 14) => borr(x, 16, () => { x.fillStyle = 'rgba(74,40,16,.55)'; pts(x, [[T.cx, T.cy], ...arcoP(T, a0, a1)].map(q => [q[0] + dx, q[1] + T.H + dy])); x.fill(); });
const migajas = (x, L, seed, e = 1) => { const R = RNG(seed); L.forEach(([a, b, r]) => { x.fillStyle = 'rgba(80,50,28,.4)'; elip(x, a + r * .4, b + r * .55, r * 1.1, r * .6); x.fill(); if (R() < .4) trozo(x, a, b, r, R, { sinSombra: 1 }); else { const P = irregular(R, a, b, r, r * .75, 7, .3); x.fillStyle = '#6B3812'; suave(x, P.map(q => [q[0], q[1] + r * .25])); x.fill(); x.fillStyle = elige(R, C.migas.slice(1)); suave(x, P); x.fill(); x.fillStyle = 'rgba(255,232,184,.7)'; elip(x, a - r * .3, b - r * .25, r * .25, r * .16); x.fill(); } }); };
function paleta(x, T, a0, a1) {                    // pala de servir bajo la porción, con cuello y mango
  const m = lerp(a0, a1, .5), z = T.H + 6, q = (r, a, d = 0) => { const p = P0(T, r, a); return [p[0], p[1] + z + d]; }, V = [q(-.05, m), q(1.04, a0 + 6), q(1.12, m), q(1.04, a1 - 3)];
  x.fillStyle = '#5E6B76'; pts(x, V.map(p => [p[0], p[1] + 9])); x.fill(); x.fillStyle = LG(x, V[0][0], 0, V[2][0], 0, [[0, '#AEBBC5'], [.4, '#F6FAFC'], [.62, '#9AA8B3'], [1, '#E3EBF0']]); pts(x, V); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 3; pts(x, [V[0], V[3], V[2]], false); x.stroke();
  const [bx, by] = V[2]; const cu = () => { x.beginPath(); x.moveTo(bx - 34, by + 1); x.bezierCurveTo(bx + 40, by - 4, bx + 40, by - 60, bx + 110, by - 84); };
  x.lineCap = 'butt'; x.strokeStyle = '#4C5863'; x.lineWidth = 27; cu(); x.stroke(); x.strokeStyle = LG(x, 0, by - 90, 0, by, [[0, '#EFF4F7'], [.6, '#A5B2BC'], [1, '#D8E1E7']]); x.lineWidth = 21; cu(); x.stroke(); x.strokeStyle = 'rgba(255,255,255,.9)'; x.lineWidth = 5; con(x, () => { x.translate(-1, -5); cu(); x.stroke(); }); x.lineCap = 'round';
  con(x, () => { x.translate(bx + 98, by - 80); x.rotate(rad(-17)); x.fillStyle = LG(x, 0, -24, 0, 24, [[0, '#A8683A'], [.35, '#7E4421'], [1, '#3E1D0B']]); x.beginPath(); x.roundRect(0, -23, 420, 46, 20); x.fill(); x.strokeStyle = 'rgba(255,214,160,.6)'; x.lineWidth = 5; x.beginPath(); x.moveTo(20, -13); x.lineTo(400, -13); x.stroke(); });
}
// ================= 6 · cacharros y materiales de los pasos =================
const hexA = (h, a) => { const n = [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16)); return `rgba(${n},${a})`; };
const ACERO = [[0, '#59656F'], [.07, '#C3CCD4'], [.16, '#F7FAFC'], [.27, '#AEB9C3'], [.44, '#7E8B97'], [.58, '#C9D2D9'], [.7, '#EFF3F6'], [.84, '#8B97A2'], [1, '#434E58']];
const ACERO2 = [[0, '#3C4751'], [.12, '#74828E'], [.3, '#E9EEF2'], [.42, '#A3AFB9'], [.62, '#66737F'], [.82, '#B9C4CC'], [1, '#4B5661']];
const sombraSuelo = (x, cx, cy, rx, ry, a = .6) => borr(x, 22, () => { x.fillStyle = `rgba(2,16,27,${a})`; elip(x, cx + rx * .07, cy, rx, ry); x.fill(); });
const cilindro = (x, cx, y0, rx, ry, y1, rx1 = rx, ry1 = ry) => { x.beginPath(); x.ellipse(cx, y0, rx, ry, 0, PI, 0, true); x.lineTo(cx + rx1, y1); x.ellipse(cx, y1, rx1, ry1, 0, 0, PI); x.closePath(); };

// líquido visto en tres cuartos: volumen, remolino con la dirección de las varillas y brillo de ventana
function liquido(x, cx, cy, rx, ry, col, t, o = {}) {
  const cl = hexMix(col, '#FFFFFF', .42), os = hexMix(col, '#7A4312', .34);
  con(x, () => { elip(x, cx, cy, rx, ry); x.clip(); x.fillStyle = LG(x, cx - rx, cy - ry, cx + rx * .8, cy + ry, [[0, hexMix(col, '#FFFFFF', .2)], [.5, col], [1, hexMix(col, '#7A4312', .2)]]); x.fillRect(cx - rx, cy - ry, rx * 2, ry * 2);
    const m = o.remolino ?? 0; if (m > 0) for (let i = 0; i < 9; i++) { const r = .16 + i * .092, a = t * (3.4 - i * .16) + i * 1.9; x.lineWidth = rx * (.014 + .012 * (i % 3)); x.strokeStyle = hexA(i % 2 ? cl : os, m * (i % 2 ? .75 : .4)); elip(x, cx + 14 * Math.sin(i), cy + 5, rx * r, ry * r, 0, a, a + 1.5 + .5 * Math.sin(i * 2)); x.stroke(); }
    if (o.enmedio) o.enmedio();
    x.fillStyle = LG(x, 0, cy - ry, 0, cy - ry * .45, [[0, hexA('#5A3010', .38)], [1, hexA('#5A3010', 0)]]); x.fillRect(cx - rx, cy - ry, rx * 2, ry);
    x.fillStyle = 'rgba(255,255,255,.5)'; suave(x, [[-.62, -.3], [-.35, -.56], [-.12, -.62], [-.2, -.42], [-.42, -.2], [-.55, -.05]].map(([a, b], i) => [cx + rx * a + 4 * Math.sin(t * 3 + i), cy + ry * b])); x.fill(); });
  x.strokeStyle = hexA(cl, .9); x.lineWidth = Math.max(2, rx * .012); elip(x, cx, cy, rx - 2, ry - 1, 0, rad(12), rad(168)); x.stroke();
}
// cazo de acero: fondo (todo lo que queda detrás del líquido) y frente (la pared) por separado
const CZ = { cx: 490, cy: 880, rx: 395, ry: 150, H: 330 };
function cazoAtras(x, c = CZ) {
  const { cx, cy, rx, ry, H } = c; sombraSuelo(x, cx + 20, cy + H + 26, rx * 1.02, ry * .92);
  x.save(); x.translate(cx + rx * .93, cy + 66); x.rotate(rad(5)); x.fillStyle = LG(x, 0, -30, 0, 34, [[0, '#DDE4EA'], [1, '#5E6A75']]); x.beginPath(); x.roundRect(-20, -24, 100, 50, 10); x.fill(); x.fillStyle = LG(x, 0, -34, 0, 36, [[0, '#4D555D'], [.28, '#272C31'], [1, '#0A0D10']]); x.beginPath(); x.roundRect(62, -33, 420, 66, 30); x.fill(); x.strokeStyle = 'rgba(190,220,235,.6)'; x.lineWidth = 6; x.beginPath(); x.moveTo(90, -19); x.lineTo(420, -19); x.stroke(); x.restore();
  cilindro(x, cx, cy, rx, ry, cy + H, rx * .93, ry * .86); x.fillStyle = LG(x, cx - rx, 0, cx + rx, 0, ACERO); x.fill();
  con(x, () => { cilindro(x, cx, cy, rx, ry, cy + H, rx * .93, ry * .86); x.clip(); x.fillStyle = LG(x, 0, cy, 0, cy + H + ry, [[0, 'rgba(10,40,58,.05)'], [.55, 'rgba(10,40,58,.12)'], [1, 'rgba(6,28,42,.62)']]); x.fillRect(cx - rx, cy, rx * 2, H + ry);
    x.strokeStyle = 'rgba(255,255,255,.16)'; x.lineWidth = 2; for (let i = 0; i < 9; i++) { elip(x, cx, cy + 40 + i * 34, rx, ry, 0, 0, PI); x.stroke(); }
    borr(x, 5, () => { x.fillStyle = 'rgba(255,255,255,.75)'; x.beginPath(); x.roundRect(cx - rx * .72, cy + ry * .95, 20, H * .72, 10); x.fill(); x.fillStyle = 'rgba(255,214,150,.28)'; x.beginPath(); x.roundRect(cx + rx * .44, cy + ry * 1.05, 44, H * .7, 20); x.fill(); }); });
  elip(x, cx, cy, rx, ry); x.fillStyle = LG(x, cx - rx, 0, cx + rx, 0, ACERO2); x.fill(); x.lineWidth = 9; x.strokeStyle = LG(x, cx - rx, 0, cx + rx, 0, [[0, '#9AA6B0'], [.25, '#FFFFFF'], [.6, '#B5C0C9'], [.8, '#FFFFFF'], [1, '#6E7A85']]); x.stroke();
  con(x, () => { elip(x, cx, cy, rx - 6, ry - 5); x.clip(); x.fillStyle = LG(x, 0, cy - ry, 0, cy + ry * .4, [[0, 'rgba(12,34,48,.05)'], [1, 'rgba(12,34,48,.5)']]); x.fillRect(cx - rx, cy - ry, rx * 2, ry * 2); });
}
const dentroCazo = (x, fn, c = CZ) => con(x, () => { elip(x, c.cx, c.cy, c.rx - 7, c.ry - 6); x.clip(); fn(); });
const LQ = { cx: CZ.cx, cy: CZ.cy + 44, rx: CZ.rx - 14, ry: CZ.ry - 9 };

function varillas(x, px, py, ang, esc = 1, col = '#E2B67C') { // px,py: donde entran en el líquido; mango hacia arriba a la derecha
  con(x, () => { x.translate(px, py); x.fillStyle = 'rgba(90,48,16,.28)'; elip(x, 12, 10, 74 * esc, 26 * esc); x.fill(); x.strokeStyle = hexA(hexMix(col, '#FFFFFF', .6), .95); x.lineWidth = 5; elip(x, 0, 2, 64 * esc, 22 * esc); x.stroke();
    const nx = Math.sin(ang) * 175 * esc, ny = -Math.cos(ang) * 175 * esc;
    [-1, -.68, -.34, 0, .34, .68, 1].forEach((u, i) => { const ax = u * 54 * esc, ay = (i % 2 ? 1 : -1) * 13 * Math.sqrt(1 - u * u) * esc, c = Math.cos(ang), s = Math.sin(ang), bx = u * 66 * esc; const f = () => { x.beginPath(); x.moveTo(ax, ay); x.bezierCurveTo(ax + bx * .35 + s * 55 * esc, ay - 55 * esc, nx + bx * c * .75 - s * 55 * esc, ny + bx * s * .75 + c * 55 * esc, nx, ny); }; x.strokeStyle = '#47535E'; x.lineWidth = 7 * esc; f(); x.stroke(); x.strokeStyle = i % 2 ? '#F3F7FA' : '#C2CDD6'; x.lineWidth = 4 * esc; f(); x.stroke(); });
    x.translate(nx, ny); x.rotate(ang); x.scale(esc, esc); x.fillStyle = LG(x, -15, 0, 15, 0, [[0, '#FFFFFF'], [.5, '#B3BFC9'], [1, '#5B6772']]); x.beginPath(); x.roundRect(-14, -30, 28, 46, 7); x.fill();
    x.fillStyle = LG(x, -22, 0, 22, 0, [[0, '#D89152'], [.4, '#B56C33'], [1, '#6B3512']]); x.beginPath(); x.moveTo(-13, -26); x.bezierCurveTo(-26, -80, -24, -150, -15, -176); x.quadraticCurveTo(0, -192, 15, -176); x.bezierCurveTo(24, -150, 26, -80, 13, -26); x.closePath(); x.fill(); x.strokeStyle = 'rgba(255,226,180,.65)'; x.lineWidth = 5; x.beginPath(); x.moveTo(-11, -50); x.quadraticCurveTo(-15, -110, -9, -160); x.stroke(); });
}
// vapor: bocanadas blandas que suben y se abren; se apagan antes de llegar a los textos (yMin)
const PUFF = pinta(160, 160, x => { x.fillStyle = RG(x, 80, 80, 78, [[0, 'rgba(255,255,255,.5)'], [.5, 'rgba(255,255,255,.18)'], [1, 'rgba(255,255,255,0)']]); x.fillRect(0, 0, 160, 160); });
const vapor = (x, xs, y, yMin, t, k = 1) => { xs.forEach((X, i) => { for (let j = 0; j < 13; j++) { const u = ((j + t * 2.1 + i * .37) % 13) / 13, r = 26 + u * 58; x.globalAlpha = k * .42 * Math.sin(PI * Math.min(1, u * 1.05)) * (1 - u * .35); const Y = lerp(y, yMin + r, u); x.drawImage(PUFF, X + Math.sin(u * 7 + i * 2 + t * .8) * (10 + u * 34) - r, Y - r, r * 2, r * 2); } }); x.globalAlpha = 1; };

// jarrita de loza (el pico, en 0,0; se dibuja vertida hacia la derecha)
const JARRA = pinta(460, 460, x => { x.translate(330, 110); // pico en (330,110)
  x.lineWidth = 27; x.strokeStyle = '#A99E8E'; x.beginPath(); x.moveTo(-205, 60); x.bezierCurveTo(-320, 40, -315, 215, -196, 190); x.stroke(); x.lineWidth = 19; x.strokeStyle = '#F6F0E5'; x.beginPath(); x.moveTo(-205, 57); x.bezierCurveTo(-316, 40, -312, 210, -196, 187); x.stroke();
  const b = () => { x.beginPath(); x.moveTo(-222, 14); x.bezierCurveTo(-196, 90, -248, 150, -232, 240); x.bezierCurveTo(-222, 296, -44, 296, -34, 240); x.bezierCurveTo(-18, 150, -70, 90, -38, 34); x.quadraticCurveTo(-24, 10, 0, 0); x.quadraticCurveTo(-90, -28, -222, 14); };
  b(); x.fillStyle = LG(x, -240, 0, -20, 0, [[0, '#D8CDBB'], [.22, '#FFFFFF'], [.5, '#F3ECDF'], [1, '#A1968A']]); x.fill(); con(x, () => { b(); x.clip(); x.fillStyle = '#2F7C9A'; [[212, 9], [230, 4]].forEach(([y, h]) => { x.beginPath(); x.moveTo(-260, y); x.quadraticCurveTo(-130, y + 34, 0, y); x.lineTo(0, y + h); x.quadraticCurveTo(-130, y + 34 + h, -260, y + h); x.fill(); }); x.fillStyle = LG(x, 0, 130, 0, 290, [[0, 'rgba(60,44,30,0)'], [1, 'rgba(60,44,30,.35)']]); x.fillRect(-260, 100, 260, 200); borr(x, 4, () => { x.strokeStyle = 'rgba(255,255,255,.95)'; x.lineWidth = 13; x.beginPath(); x.moveTo(-190, 70); x.bezierCurveTo(-190, 120, -212, 170, -205, 222); x.stroke(); }); });
  x.fillStyle = '#B9AE9E'; x.beginPath(); x.moveTo(-222, 14); x.quadraticCurveTo(-90, -28, 0, 0); x.quadraticCurveTo(-24, 10, -38, 34); x.quadraticCurveTo(-140, 52, -222, 14); x.fill(); x.fillStyle = '#FFFDF6'; x.beginPath(); x.moveTo(-188, 18); x.quadraticCurveTo(-90, 0, -8, 3); x.quadraticCurveTo(-34, 14, -44, 28); x.quadraticCurveTo(-120, 40, -188, 18); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 5; x.beginPath(); x.moveTo(-222, 14); x.quadraticCurveTo(-90, -28, 0, 0); x.stroke(); });
const jarra = (x, px, py, ang, esc = 1, mir = 1) => con(x, () => { x.translate(px, py); x.scale(mir * esc, esc); x.rotate(rad(ang)); x.drawImage(JARRA, -330, -110); });
// chorro de (x0,y0) a (x1,y1): se afina al caer; k0..k1 = tramo visible
function chorro(x, x0, y0, x1, y1, w, col, t, k0 = 0, k1 = 1) {
  if (k1 <= k0) return; const L = [], Rr = [], N = 26; for (let i = 0; i <= N; i++) { const u = lerp(k0, k1, i / N), X = lerp(x0, x1, 1 - Math.pow(1 - Math.min(1, u * 1.7), 2)), Y = y0 + (y1 - y0) * Math.pow(u, 1.45), a = w * (1 - .35 * u) / 2 + Math.sin(u * 16 - t * 22) * w * .05; L.push([X - a, Y]); Rr.unshift([X + a, Y]); }
  pts(x, [...L, ...Rr]); x.fillStyle = LG(x, Math.min(x0, x1) - w / 2, 0, Math.max(x0, x1) + w / 2, 0, [[0, hexMix(col, '#FFFFFF', .5)], [.55, col], [1, hexMix(col, '#7A4312', .26)]]); x.fill(); x.strokeStyle = 'rgba(255,255,255,.75)'; x.lineWidth = w * .13; pts(x, L.map(q => [q[0] + w * .24, q[1]]), false); x.stroke();
}
const ondas = (x, cx, cy, r, col, t) => { for (let i = 0; i < 3; i++) { const u = (t * 1.7 + i / 3) % 1; x.strokeStyle = hexA(hexMix(col, '#FFFFFF', .7), (1 - u) * .9); x.lineWidth = 6 * (1 - u) + 1; elip(x, cx, cy, r * (.3 + u), r * .34 * (.3 + u)); x.stroke(); } };

// vaso de cristal: detrás, líquido hasta «n» (0..1) y brillos por delante
function vaso(x, cx, y0, rx, H, n, col, t, enmedio) {
  const ry = rx * .3, r2 = rx * .9, yb = y0 + H, rl = lerp(r2, rx, n) - rx * .05, yl = lerp(yb - rx * .16, y0, n);
  sombraSuelo(x, cx + 14, yb + 12, rx * .98, ry * .95, .55);
  cilindro(x, cx, y0, rx, ry, yb, r2, ry * .88); x.fillStyle = LG(x, cx - rx, 0, cx + rx, 0, [[0, 'rgba(214,240,250,.42)'], [.12, 'rgba(190,226,240,.12)'], [.8, 'rgba(180,218,234,.1)'], [1, 'rgba(210,238,250,.4)']]); x.fill();
  elip(x, cx, y0, rx, ry); x.fillStyle = 'rgba(200,232,244,.14)'; x.fill(); elip(x, cx, yb, r2, ry * .86); x.fillStyle = 'rgba(214,240,250,.3)'; x.fill();
  if (n > .005) { x.beginPath(); x.ellipse(cx, yl, rl, ry * .93, 0, PI, 0, true); x.lineTo(cx + r2 * .95, yb - rx * .1); x.ellipse(cx, yb - rx * .1, r2 * .95, ry * .8, 0, 0, PI); x.closePath(); x.fillStyle = LG(x, cx - rx, 0, cx + rx, 0, [[0, hexMix(col, '#8D9AA2', .3)], [.18, '#FFFFFF'], [.5, col], [1, hexMix(col, '#74838F', .5)]]); x.fill(); liquido(x, cx, yl, rl, ry * .93, col, t, { enmedio: enmedio && (() => enmedio(yl)) }); }
  return { yl, rl, ry, delante: () => { x.strokeStyle = 'rgba(236,250,255,.9)'; x.lineWidth = 6; elip(x, cx, y0, rx, ry); x.stroke(); x.strokeStyle = 'rgba(20,60,80,.35)'; x.lineWidth = 2; elip(x, cx, y0 + 4, rx - 5, ry - 3); x.stroke(); x.strokeStyle = 'rgba(230,247,255,.5)'; x.lineWidth = 3; cilindro(x, cx, y0, rx, ry, yb, r2, ry * .88); x.stroke(); x.fillStyle = 'rgba(255,255,255,.55)'; pts(x, [[cx - rx * .84, y0 + ry * 1.0], [cx - rx * .7, y0 + ry * 1.12], [cx - r2 * .7, yb - H * .16], [cx - r2 * .82, yb - H * .2]]); x.fill(); x.fillStyle = 'rgba(255,255,255,.3)'; pts(x, [[cx + rx * .74, y0 + ry * 1.1], [cx + rx * .8, y0 + ry * 1.05], [cx + r2 * .79, yb - H * .3], [cx + r2 * .73, yb - H * .28]]); x.fill(); } };
}
// molde desmontable: atrás (interior) y delante (pared con cierre)
const MD = { cx: 520, cy: 960, rx: 400, ry: 158, H: 262 };
function moldeAtras(x, m = MD) {
  const { cx, cy, rx, ry, H } = m; sombraSuelo(x, cx, cy + H + 22, rx * 1.08, ry * 1.05); x.fillStyle = '#46515B'; elip(x, cx, cy + H + 12, rx * 1.065, ry * 1.06); x.fill(); x.fillStyle = LG(x, cx - rx, 0, cx + rx, 0, ACERO); elip(x, cx, cy + H, rx * 1.065, ry * 1.06); x.fill();
  elip(x, cx, cy, rx, ry); x.fillStyle = LG(x, cx - rx, 0, cx + rx, 0, ACERO2); x.fill(); con(x, () => { elip(x, cx, cy, rx, ry); x.clip(); x.fillStyle = LG(x, 0, cy - ry, 0, cy + ry * .7, [[0, 'rgba(10,30,44,0)'], [1, 'rgba(10,30,44,.55)']]); x.fillRect(cx - rx, cy - ry, rx * 2, ry * 2); });
}
function moldeDelante(x, m = MD) {
  const { cx, cy, rx, ry, H } = m, f = () => { x.beginPath(); x.ellipse(cx, cy, rx, ry, 0, PI, 0, true); x.lineTo(cx + rx, cy + H); x.ellipse(cx, cy + H, rx, ry, 0, 0, PI); x.closePath(); };
  f(); x.fillStyle = LG(x, cx - rx, 0, cx + rx, 0, ACERO); x.fill(); con(x, () => { f(); x.clip(); x.fillStyle = LG(x, 0, cy + ry * .5, 0, cy + H + ry, [[0, 'rgba(8,34,50,0)'], [1, 'rgba(8,34,50,.5)']]); x.fillRect(cx - rx, cy, rx * 2, H + ry); [[24, .8], [H - 14, .5]].forEach(([d, a]) => { x.strokeStyle = 'rgba(28,48,62,.45)'; x.lineWidth = 6; elip(x, cx, cy + d + 5, rx, ry, 0, 0, PI); x.stroke(); x.strokeStyle = `rgba(255,255,255,${a})`; x.lineWidth = 4; elip(x, cx, cy + d, rx, ry, 0, 0, PI); x.stroke(); }); borr(x, 6, () => { x.fillStyle = 'rgba(255,255,255,.7)'; x.beginPath(); x.roundRect(cx - rx * .7, cy + ry * .95, 24, H * .7, 10); x.fill(); }); });
  x.strokeStyle = LG(x, cx - rx, 0, cx + rx, 0, [[0, '#9AA6B0'], [.25, '#FFFFFF'], [.55, '#C7D0D7'], [.8, '#FFFFFF'], [1, '#76828D']]); x.lineWidth = 9; elip(x, cx, cy, rx, ry, 0, 0, PI); x.stroke();
  con(x, () => { x.translate(cx + rx * .73, cy + ry * .68 + H * .5); x.rotate(rad(-6)); x.fillStyle = 'rgba(8,28,42,.45)'; x.beginPath(); x.roundRect(-20, -72, 58, 156, 9); x.fill(); x.fillStyle = LG(x, -28, 0, 28, 0, [[0, '#F9FBFC'], [.5, '#B9C4CD'], [1, '#6C7883']]); x.beginPath(); x.roundRect(-28, -80, 54, 154, 9); x.fill(); x.fillStyle = '#5C6873'; x.fillRect(-16, -46, 30, 6); x.fillRect(-16, 38, 30, 6); x.strokeStyle = '#fff'; x.lineWidth = 4; x.beginPath(); x.moveTo(-22, -70); x.lineTo(-22, 64); x.stroke(); });
}
const boca = (x, fn, m = MD) => con(x, () => { elip(x, m.cx, m.cy, m.rx - 5, m.ry - 4); x.clip(); fn(); });

// galleta María: canto ondulado, cenefa y puntitos
function galleta(x, cx, cy, r, seed) {
  const R = RNG(seed), k = .4, th = r * .13, onda = (d, z) => [...Array(145)].map((_, i) => { const a = i / 144 * TAU, q = r * d * (1 + .013 * Math.cos(a * 36)); return [cx + Math.cos(a) * q, cy + Math.sin(a) * q * k + z]; });
  x.fillStyle = 'rgba(60,28,6,.35)'; pts(x, onda(1, th + 7)); x.fill(); for (let z = th; z >= 0; z -= 1.5) { x.fillStyle = hexMix('#D8923F', '#8E5118', z / th); pts(x, onda(1, z)); x.fill(); }
  pts(x, onda(1, 0)); x.fillStyle = RG(x, cx, cy, r, [[0, '#F6D08A'], [.62, '#EDBB69'], [.86, '#DD9C48'], [1, '#C07B2C']], cx - r * .2, cy - r * .12); x.fill();
  con(x, () => { x.translate(cx, cy); x.scale(1, k); [[.87, 4, '#FFE5AE', -3], [.87, 4, '#A9671F', 3], [.52, 3, '#FFE5AE', -2], [.52, 3, '#B4732A', 2]].forEach(([d, w, c, o]) => { x.strokeStyle = c; x.globalAlpha = .75; x.lineWidth = r * w / 165; elip(x, 0, o, r * d, r * d); x.stroke(); }); for (let i = 0; i < 40; i++) { const a = i / 40 * TAU, q = r * .7; x.strokeStyle = '#A9671F'; x.lineWidth = r * .02; x.globalAlpha = .7; x.beginPath(); x.moveTo(Math.cos(a) * q * .93, Math.sin(a) * q * .93); x.lineTo(Math.cos(a + .09) * q * 1.1, Math.sin(a + .09) * q * 1.1); x.stroke(); } x.globalAlpha = 1; for (let i = 0; i < 26; i++) { const a = i * 2.4, q = r * .47 * Math.sqrt((i + .5) / 26); x.fillStyle = '#9A5A18'; elip(x, Math.cos(a) * q, Math.sin(a) * q, r * .017, r * .024); x.fill(); } for (let i = 0; i < 90; i++) { x.fillStyle = R() < .5 ? 'rgba(150,88,26,.3)' : 'rgba(255,240,200,.5)'; elip(x, (R() - .5) * r * 1.6, (R() - .5) * r * 1.5, r * .01 * (1 + R() * 2), r * .015); x.fill(); } });
  x.strokeStyle = 'rgba(255,242,206,.85)'; x.lineWidth = r * .02; elip(x, cx, cy + 1, r * .97, r * .97 * k, 0, rad(165), rad(285)); x.stroke();
}
// bloque liso (mantequilla)
function bloque(x, cx, cy, sx, sy, sz, yaw, [a, b, c], o = {}) {
  const k = .42, co = Math.cos(rad(yaw)), s = Math.sin(rad(yaw)), pr = (u, v, z) => [cx + u * co - v * s, cy + (u * s + v * co) * k - z], E = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => [u * sx / 2, v * sy / 2]), F = (i, j) => [pr(...E[i], sz), pr(...E[j], sz), pr(...E[j], 0), pr(...E[i], 0)];
  borr(x, 9, () => { x.fillStyle = 'rgba(80,54,20,.42)'; pts(x, E.map(q => pr(...q, 0)).map(q => [q[0] + sz * .22, q[1] + 9])); x.fill(); });
  x.lineWidth = 7; const cara = (Q, t0, t1) => { x.fillStyle = x.strokeStyle = LG(x, Q[0][0], Q[0][1], Q[3][0], Q[3][1], [[0, t0], [1, t1]]); pts(x, Q); x.fill(); x.stroke(); };
  if (s > 0) cara(F(1, 2), hexMix(c, '#FFFFFF', .12), c); else cara(F(0, 3), b, hexMix(b, c, .5)); cara(F(3, 2), b, hexMix(b, c, .55)); const T = E.map(q => pr(...q, sz)); cara([T[0], T[1], T[2], T[3]], a, hexMix(a, b, .5));
  x.strokeStyle = 'rgba(255,255,244,.95)'; x.lineWidth = 4; pts(x, [T[3], T[2], ...(s > 0 ? [T[1]] : [])], false); x.stroke(); x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = sz * .09; const q = F(3, 2); x.beginPath(); x.moveTo(lerp(q[0][0], q[1][0], .06), lerp(q[0][1], q[3][1], .3)); x.lineTo(lerp(q[0][0], q[1][0], .5), lerp(lerp(q[0][1], q[1][1], .5), lerp(q[3][1], q[2][1], .5), .3)); x.stroke();
}
// suelo de galleta en el fondo del molde (h: 0 suelto … 1 prensado)
const suelo = (rx, ry, h) => pinta(rx * 2, ry * 2 + 60, x => { const R = RNG(h ? 8 : 6), g = pinta(rx * 2, ry * 2 + 60, y => migas(y, rx * 2, 0, ry * 2 + 60, h ? 1.3 : 2.5, R)); con(x, () => { elip(x, rx, ry + 30, rx, ry); x.clip(); x.drawImage(g, 0, 0); if (h) { x.fillStyle = 'rgba(232,172,92,.42)'; x.fillRect(0, 0, rx * 2, ry * 2 + 60); x.fillStyle = LG(x, 0, 0, rx * 2, ry * 2, [[0, 'rgba(255,232,180,.35)'], [1, 'rgba(90,40,8,.35)']]); x.fillRect(0, 0, rx * 2, ry * 2 + 60); } }); if (!h) for (let i = 0; i < 230; i++) { const a = R() * TAU, r = Math.sqrt(R()), s = 7 + R() * 15, X = rx + Math.cos(a) * r * rx * .95, Y = ry + 26 + Math.sin(a) * r * ry * .93, P = irregular(R, X, Y, s, s * .72, 7, .35); x.fillStyle = 'rgba(66,30,6,.6)'; suave(x, P.map(q => [q[0] + s * .2, q[1] + s * .4])); x.fill(); x.fillStyle = elige(R, C.migas.slice(1)); suave(x, P); x.fill(); x.fillStyle = 'rgba(255,232,180,.5)'; elip(x, X - s * .25, Y - s * .25, s * .35, s * .2); x.fill(); } });
const llama = (x, cx, cy, rx, ry, t, k) => { if (k <= 0) return; for (let i = 0; i < 17; i++) { const a = rad(8 + i * 10.25), h = (64 + 13 * Math.sin(t * 17 + i * 2.1)) * k, X = cx - Math.cos(a) * rx, Y = cy + Math.sin(a) * ry; x.globalAlpha = Math.min(1, k * 1.4) * .92; x.fillStyle = LG(x, 0, Y + 6, 0, Y - h, [[0, '#1C5BD8'], [.5, '#4FA8FF'], [1, 'rgba(190,232,255,.3)']]); x.beginPath(); x.moveTo(X - 17, Y); x.quadraticCurveTo(X - 18, Y - h * .5, X + 2 * Math.sin(t * 13 + i), Y - h); x.quadraticCurveTo(X + 18, Y - h * .5, X + 17, Y); x.quadraticCurveTo(X, Y + 14, X - 17, Y); x.fill(); x.fillStyle = 'rgba(255,214,130,.9)'; elip(x, X, Y - 3, 3.5, h * .16); x.fill(); } x.globalAlpha = 1; };
const burbujas = (x, L, t, k, col) => { const R = RNG(12); for (let i = 0; i < 46; i++) { const a = R() * TAU, r = Math.sqrt(R()) * .93, ph = R(), sp = 1 + R() * 1.3, m = 12 + R() * 27, on = R(); if (on > k) continue; const u = (t * sp + ph) % 1, X = L.cx + Math.cos(a) * r * L.rx, Y = L.cy + Math.sin(a) * r * L.ry, q = m * Math.min(1, u * 1.5); if (u < .82) { x.fillStyle = 'rgba(110,60,16,.3)'; elip(x, X + 3, Y + q * .28, q * 1.08, q * .5); x.fill(); x.fillStyle = RG(x, X, Y - q * .3, q, [[0, hexMix(col, '#FFFFFF', .7)], [.7, hexMix(col, '#FFFFFF', .2)], [1, hexMix(col, '#7A4312', .3)]], X - q * .3, Y - q * .6); x.beginPath(); x.ellipse(X, Y, q, q * .8, 0, PI, 0); x.ellipse(X, Y, q, q * .38, 0, 0, PI); x.fill(); x.fillStyle = 'rgba(255,255,255,.95)'; elip(x, X - q * .36, Y - q * .42, q * .2, q * .13, -.5); x.fill(); } else { x.strokeStyle = hexA('#FFF4DC', (1 - u) * 5); x.lineWidth = 4; elip(x, X, Y, q * (1 + (u - .82) * 2.4), q * .4 * (1 + (u - .82) * 2.4)); x.stroke(); } } };
// ================= 7 · montaje =================
// en los subtítulos, las cifras van con número y unidad, igual que en los títulos y píldoras
const CIF = [[['ciento', 'cincuenta', 'gramos'], '150 g'], [['setenta', 'y', 'cinco', 'gramos'], '75 g'], [['doscientos', 'cincuenta', 'gramos'], '250 g'], [['trescientos', 'mililitros'], '300 ml'], [['doscientos', 'mililitros'], '200 ml'], [['cuatro', 'horas'], '4 horas'], [['un', 'sobre'], '1 sobre']];
R.scenes.forEach(s => { s.vw = s.words || []; const o = []; for (let i = 0; i < s.vw.length;) { const c = CIF.find(([k]) => k.every((x, j) => s.vw[i + j] && s.vw[i + j].w.toLowerCase() === x)); if (c) { o.push({ w: c[1].replace(' ', '\u00a0'), start: s.vw[i].start, end: s.vw[i + c[0].length - 1].end }); i += c[0].length; } else o.push(s.vw[i++]); } s.words = o; if (s.illus) s.illus.scene = s; });
const at = (s, re, n = 0) => { const w = s.vw.filter(w => re.test(w.w))[n]; return w ? w.start - s.start : 1e9; };
const f1 = n => (+n).toFixed(1), f3 = n => (+n).toFixed(3), ss = k => k * k * (3 - 2 * k), TT = '#E9B873', LECHE = '#FBF6EA';
const lienzo = box => { box.parentNode.insertBefore(box, box.parentNode.firstChild); const x = cv(); x.canvas.style.cssText = 'position:absolute;left:0;top:0'; box.appendChild(x.canvas); return x; };
// en los pasos la imagen nunca se queda del todo quieta
const cuadro = (x, lt, D, fn, z = .02) => { const k = 1 + z * lt / D; x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.clearRect(0, 0, 1080, 1920); x.setTransform(k, 0, 0, k, 540 * (1 - k), 1400 * (1 - k)); fn(); };
const etq = (E, k) => { E.style.opacity = k ? 1 : 0; E.style.transform = `scale(${f3(Math.max(.01, eBack(k)))})`; };
(() => { const x = cv(); x.fillStyle = LG(x, 0, 0, 0, 1920, [[0, '#0B4E69'], [.45, '#0D506B'], [.72, '#0A3A52'], [1, '#082B3E']]); x.fillRect(0, 0, 1080, 1920); x.fillStyle = RG(x, 420, 620, 900, [[0, 'rgba(38,150,182,.5)'], [1, 'rgba(38,150,182,0)']]); x.fillRect(0, 0, 1080, 1920); con(x, () => { x.scale(1, .36); x.fillStyle = RG(x, 520, 3560, 720, [[0, 'rgba(70,160,184,.3)'], [1, 'rgba(70,160,184,0)']]); x.fillRect(0, 2600, 1080, 2000); }); x.fillStyle = RG(x, 1010, 1650, 560, [[0, 'rgba(255,190,110,.13)'], [1, 'rgba(255,190,110,0)']]); x.fillRect(0, 0, 1080, 1920); x.canvas.style.cssText = 'position:absolute;left:0;top:0'; document.getElementById('deco').appendChild(x.canvas); })();

// ---- capas del plato (se dibujan una vez) ----
const TA = { cx: 440, cy: 960, rx: 370, k: .42, H: 262, fb: .21, e: 1.25 }, TB = { cx: 190, cy: 795, rx: 760, k: .4, H: 440, fb: .21, e: 2.1 }, W0 = -22, W1 = 32, B0 = -22, B1 = 30, RB = .3;
const memo = {}, sp = (k, fn, amp) => memo[k] || (memo[k] = capa(fn, amp));
const platoA = () => sp('platoA', x => { plato(x, 505, 1235, 498, 212); borr(x, 18, () => { x.fillStyle = 'rgba(74,40,16,.6)'; elip(x, TA.cx + 34, TA.cy + TA.H + 12, TA.rx, TA.rx * TA.k); x.fill(); }); }, 0);
const tartaHueco = () => sp('hueco', x => tarta(x, TA, W0, W1)), tartaLimpia = () => sp('limpia', x => tarta(x, TA, null, null, { limpia: 1 }));
const cuna = () => sp('cuna', x => porcion(x, TA, W0, W1)), pala = () => sp('pala', x => paleta(x, TA, W0, W1), .6);
const somCuna = () => sp('somCuna', x => { x.filter = 'blur(20px)'; x.drawImage(pinta(1080, 1920, y => { y.drawImage(cuna(), 0, 0); y.globalCompositeOperation = 'source-in'; y.fillStyle = 'rgba(74,34,6,.62)'; y.fillRect(0, 0, 1080, 1920); }), 0, 0); }, 0);
const platoB = () => sp('platoB', x => { plato(x, 560, 1230, 690, 240); migajas(x, [[150, 1300, 11], [205, 1345, 7], [335, 1385, 12], [430, 1372, 6], [985, 1310, 9], [90, 1262, 7], [575, 1425, 9]], 4); }, 0);
const somB = () => sp('somB', x => sombraCuna(x, TB, B0, B1), 0), porB = () => sp('porB', x => porcion(x, TB, B0, B1)), restoB = () => sp('restoB', x => porcion(x, TB, B0, B1, { r0: RB })), puntaB = () => sp('puntaB', x => porcion(x, TB, B0, B1, { r1: RB }));
[platoA, tartaHueco, tartaLimpia, cuna, somCuna, pala, platoB, somB, porB, restoB, puntaB].forEach(f => f());

// tenedor: entra por la izquierda, púas hacia abajo a la derecha; (px,py) = donde pincha
const TENEDOR = pinta(760, 200, x => { x.translate(700, 100); const g = LG(x, 0, -44, 0, 44, [[0, '#FFFFFF'], [.42, '#C6D0D8'], [1, '#5F6C77']]); x.fillStyle = '#3F4B55'; const f = d => { x.beginPath(); x.moveTo(-700, -17 + d); x.lineTo(-250, -9 + d); x.bezierCurveTo(-205, -9 + d, -196, -44 + d, -150, -44 + d); x.lineTo(-10, -40 + d); [0, 1, 2, 3].forEach(i => { const y = -44 + i * 24 + d; x.lineTo(0, y + 5); x.lineTo(-6, y + 13); if (i < 3) { x.lineTo(-112, y + 14); x.quadraticCurveTo(-120, y + 19, -112, y + 23); } }); x.lineTo(-150, 44 + d); x.bezierCurveTo(-196, 44 + d, -205, 9 + d, -250, 9 + d); x.lineTo(-700, 17 + d); x.closePath(); }; f(7); x.fill(); f(0); x.fillStyle = g; x.fill(); x.strokeStyle = 'rgba(255,255,255,.9)'; x.lineWidth = 4; x.beginPath(); x.moveTo(-690, -9); x.lineTo(-245, -3); x.bezierCurveTo(-200, -4, -190, -34, -150, -36); x.stroke(); });
const ANG = 38;
function bocado(x, lt, t0, sube) {                  // el tenedor pincha la punta, la separa y (sube) la levanta
  const baja = eInOut(p(lt, t0, .42)), sep = eOut(p(lt, t0 + .46, .4)), up = sube ? eInOut(p(lt, t0 + .85, .75)) : 0;
  const apr = Math.sin(PI * p(lt, t0 + .34, .22)) * 7, dx = -34 * sep - 40 * up, dy = 6 * sep - 118 * up + (up ? Math.sin(lt * 2.6) * 5 * up : 0), rot = rad(-3 * sep - 3 * up);
  x.drawImage(platoB(), 0, 0); con(x, () => { if (sep) { x.globalAlpha = 1 - sep * .0; } x.drawImage(somB(), 0, 0); });
  if (!sep) { x.setTransform(1, 0, 0, 1 - apr / 900, 0, 1290 * apr / 900); x.drawImage(porB(), 0, 0); x.setTransform(1, 0, 0, 1, 0, 0); }
  const px = 292, py = 838, hx = lerp(-150, 0, baja), hy = lerp(-128, 0, baja), ten = clip => con(x, () => { x.translate(px + hx, py + hy); x.rotate(rad(ANG)); if (clip) { x.beginPath(); x.rect(-760, -120, 760 - lerp(0, 62, p(baja, .72, .28)), 240); x.clip(); } x.drawImage(TENEDOR, -700, -100); });
  if (sep) { x.drawImage(restoB(), 0, 0); con(x, () => { x.translate(px + dx, py + dy); x.rotate(rot); x.translate(-px, -py); x.drawImage(puntaB(), 0, 0); ten(true); }); } else ten(baja > .72);
  // miguitas que caen al separarse
  const R = RNG(5); if (sep) for (let i = 0; i < 13; i++) { const a = p(lt, t0 + .46 + R() * .5, .45), X = 330 + R() * 80, Y0 = 1160 + R() * 70, Y1 = 1335 + R() * 55, r = 4 + R() * 7; const c = elige(R, C.migas); if (a > 0) { x.fillStyle = c; elip(x, X - 30 * a, lerp(Y0, Y1, a * a), r, r * .8); x.fill(); } }
}
function lluvia(x, lt, dur, y0) {                   // almendra y turrón que caen sobre la tarta limpia
  const L = memo.orden || (memo.orden = ENCIMA.map((q, i) => ({ q, t: ((i * 37) % 97) / 97, y: P0(TA, q[0], q[1])[1] })).sort((a, b) => a.y - b.y));
  L.forEach(({ q, t }) => { const k = p(lt, t * dur - .28, .34); if (k <= 0) return; if (k >= 1) return cubreCosa(x, TA, q); const Y = P0(TA, q[0], q[1])[1], dy = lerp(y0 + ((q[5] * 53) % 71) - Y, 0, k * k); x.globalAlpha = Math.min(1, k * 5); cubreCosa(x, TA, q, dy); x.globalAlpha = 1; });
}
ILL.gancho = box => { const x = lienzo(box); return lt => { x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, 1080, 1920);
  if (lt < .92) { const k = ss(p(lt, -.25, 1.2)), k0 = ss(.25 / 1.2), u = (k - k0) / (1 - k0), dx = lerp(118, 158, u), dy = lerp(-188, -268, u); x.drawImage(platoA(), 0, 0); { const y = memo.tmp || (memo.tmp = cv()); y.globalCompositeOperation = 'copy'; y.drawImage(tartaHueco(), 0, 0); y.globalCompositeOperation = 'source-atop'; y.drawImage(somCuna(), dx - 34 - 10 * u, dy + 46 + 30 * u); x.drawImage(y.canvas, 0, 0); } con(x, () => { x.translate(dx, dy); x.translate(800, 1200); x.rotate(rad(-2.4 * u)); x.translate(-800, -1200); x.drawImage(pala(), 0, 0); x.drawImage(cuna(), 0, 0); });
    const R = RNG(9); for (let i = 0; i < 16; i++) { const a = p(lt, R() * .55 - .12, .42), u0 = R(), X = lerp(TA.cx + dx + 40, TA.cx + dx + 300, u0), Y = lerp(1040, 1100, u0) + dy + 160, r = 3 + R() * 5, c = elige(R, C.migas); if (a > 0) { x.fillStyle = c; elip(x, X + R() * 12, lerp(Y, 1262 + R() * 50, a * a), r, r * .8); x.fill(); } } }
  else if (lt < 1.95) { const u = lt - .92, c = p(u, 0, .2), y = -210 * (1 - c * c), b = u > .2 ? Math.exp(-(u - .2) * 5) * Math.sin((u - .2) * 24) * .042 : 0; x.drawImage(platoB(), 0, 0); con(x, () => { x.globalAlpha = .35 + .65 * c; x.drawImage(somB(), 0, 0); }); con(x, () => { x.translate(540, 1300 + y); x.transform(1 + b * .5, 0, b * .35, 1 - b, 0, 0); x.translate(-540, -1300); x.drawImage(porB(), 0, 0); });
    const R = RNG(21); if (u > .2) for (let i = 0; i < 22; i++) { const v = u - .2, vx = (R() - .5) * 300, vy = -(120 + R() * 330), X0 = 250 + R() * 520, Y0 = 1300 + (X0 - 190) * .17, g = 1500, yy = Y0 + vy * v + g * v * v / 2, suelo = Y0 + 30 + R() * 40, tf = (-vy + Math.sqrt(vy * vy + 2 * g * (suelo - Y0))) / g, vv = Math.min(v, tf), r = 4 + R() * 7; x.fillStyle = elige(R, C.migas); elip(x, X0 + vx * vv, v < tf ? yy : suelo, r, r * .8); x.fill(); } }
  else if (lt < 3.2) { x.drawImage(platoA(), 0, 0); x.drawImage(tartaLimpia(), 0, 0); lluvia(x, lt - 1.95 + .34, 1.35, 590); }
  else bocado(x, lt - 3.2, .1, false); }; };
ILL.cierre = box => { const x = lienzo(box); return lt => { x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, 1080, 1920); bocado(x, lt, .3, true); }; };

ILL.truco = (box, o) => { const x = lienzo(box), a = capa(y => cazoAtras(y), 0), cub = [...Array(8)].map((_, i) => pinta(260, 240, y => turron(y, 130, 160, 100 - i % 3 * 12, 88, 66, 14 + i * 29, 300 + i, { sinSombra: 1 }))), pos = [[-.55, -.1], [-.2, -.45], [.2, -.5], [.52, -.18], [-.42, .42], [-.02, .1], [.3, .4], [.02, .62]];
  return (lt, D, t) => cuadro(x, lt, D, () => { const k = ss(p(lt, 1.2, 3.9)), col = hexMix(LECHE, TT, .1 + .9 * k), an = t * 4.2, wx = LQ.cx + 60 + Math.cos(an) * 130, wy = LQ.cy + 22 + Math.sin(an) * 46; x.drawImage(a, 0, 0);
    dentroCazo(x, () => { liquido(x, LQ.cx, LQ.cy, LQ.rx, LQ.ry, col, t, { remolino: .35 + .6 * k, enmedio: () => { pos.forEach(([u, v], i) => { const g = p(lt, 1 + i * .3, 1.9), r = Math.hypot(u, v), b = Math.atan2(v, u) + lt * .55 * (1 - r * .3), X = LQ.cx + Math.cos(b) * r * LQ.rx, Y = LQ.cy + Math.sin(b) * r * LQ.ry; if (g < 1) { x.fillStyle = hexA(TT, .75 * (1 - g) * Math.min(1, lt * 1.5 + .3)); suave(x, irregular(RNG(i + 40), X, Y + 6, 62 + 74 * g, 24 + 26 * g, 9, .25)); x.fill(); } }); } });
      pos.map(([u, v], i) => { const g = p(lt, 1 + i * .3, 1.9), r = Math.hypot(u, v), b = Math.atan2(v, u) + lt * .55 * (1 - r * .3); return { i, g, X: LQ.cx + Math.cos(b) * r * LQ.rx, Y: LQ.cy + Math.sin(b) * r * LQ.ry }; }).sort((p, q) => p.Y - q.Y).forEach(({ i, g, X, Y }) => { if (g >= 1) return; const s = 1 - .62 * g, h = 26 + 46 * g, bob = Math.sin(t * 3 + i) * 3; con(x, () => { x.beginPath(); x.rect(X - 200, Y - 300, 400, 300 + 8); x.clip(); x.translate(X, Y + h * s * .5 + bob); x.scale(s, s * (1 - .25 * g)); x.drawImage(cub[i], -130, -160); }); x.strokeStyle = hexA('#FFFFFF', .7 * (1 - g)); x.lineWidth = 4; elip(x, X, Y + 6, 60 * s, 17 * s, 0, .1, PI - .1); x.stroke(); }); varillas(x, wx, wy, .72, .95, col); });
    varillas(x, wx, wy, .72, .95, col); vapor(x, [330, 500, 660], 850, 660, t, 1); }); };

ILL.base = (box, o) => { const x = lienzo(box), s = o.scene, c = at(s, /^aplasta/i) - .08, bt = at(s, /^setenta/i), G = [0, 1, 2].map(i => pinta(380, 200, y => galleta(y, 190, 90, 172, 60 + i))), fondo = capa(y => { plato(y, 775, 1235, 275, 104, 13); sombraSuelo(y, 285, 1345, 180, 62); }, 0), front = capa(y => { borr(y, 9, () => { y.fillStyle = 'rgba(2,16,27,.6)'; elip(y, 484, 1352, 172, 50); y.fill(); }); y.drawImage(G[1], 474 - 190, 1322 - 90); migajas(y, [[150, 1395, 8], [110, 1360, 6], [205, 1408, 5], [690, 1392, 8], [735, 1370, 5], [255, 1398, 6]], 2); }, 0);
  const mA = capa(y => moldeAtras(y), 0), mD = capa(y => moldeDelante(y), 0), F = { rx: 372, ry: 142, y: MD.cy + 92 }, su = suelo(F.rx, F.ry, 0), pr = suelo(F.rx, F.ry, 1), toq = [[-150, .1], [130, .62], [-10, 1.14]];
  return (lt, D, t) => { if (lt < c) cuadro(x, lt, D, () => { x.drawImage(fondo, 0, 0); for (let i = 0; i < 9; i++) { const k = i < 3 ? 1 : p(lt, .75 + (i - 3) * .3, .3); if (k <= 0) continue; const y = 1312 - i * 34 - (1 - k * k) * 310; x.globalAlpha = Math.min(1, k * 4); x.drawImage(G[i % 3], 280 - 190 + ((i * 37) % 13 - 6), y - 90); x.globalAlpha = 1; } x.drawImage(front, 0, 0);
      const k = p(lt, bt - .12, .3), y = -(1 - k * k) * 380; if (k > 0) con(x, () => { x.globalAlpha = Math.min(1, k * 4); x.translate(0, y); const cu = [0, 1, 2].map(i => p(lt, bt + .75 + i * .42, .26)), q = 210 - cu.reduce((m, v) => m + (v > 0 ? 24 : 0), 0); [2, 1, 0].forEach(i => { }); bloque(x, 690 + q / 2 + (0), 1262, q, 128, 100, 8, ['#FFF6C9', '#FBE08A', '#E3B348']); cu.forEach((v, i) => { if (v > 0) con(x, () => { const X = 690 + 186 - i * 24 + v * (62 + i * 6), Y = 1276 - i * 3; x.translate(X, Y); x.rotate(rad(17 * v)); bloque(x, 0, 0, 19, 124, 98, 8, ['#FFF6C9', '#FBE08A', '#E9BD55']); }); });
        const n = cu.findIndex(v => v < 1), lb = bt + .75 + (n < 0 ? 2 : n) * .42, kk = lt > bt + .4 ? (n < 0 ? 1 - p(lt, bt + 2, .3) : 1) : 0; if (kk > 0) { const u = p(lt, lb - .2, .24), X = 890 - (n < 0 ? 2 : n) * 24, Y = 1165 + 84 * ss(u) - (n < 0 ? 60 * p(lt, bt + 1.9, .3) : 0); con(x, () => { x.globalAlpha = kk * p(lt, bt + .4, .15); x.translate(X, Y); x.rotate(rad(-14)); x.fillStyle = LG(x, 0, -52, 0, 6, [[0, '#8492A0'], [.5, '#F5F9FB'], [1, '#B8C4CD']]); x.beginPath(); x.moveTo(-120, 0); x.quadraticCurveTo(-130, -40, -84, -46); x.lineTo(60, -46); x.lineTo(60, 0); x.closePath(); x.fill(); x.fillStyle = LG(x, 0, -44, 0, -8, [[0, '#A8683A'], [1, '#4A230E']]); x.beginPath(); x.roundRect(58, -44, 190, 36, 16); x.fill(); }); } }); });
    else cuadro(x, lt - c, D - c, () => { const l = lt - c; x.drawImage(mA, 0, 0); boca(x, () => { x.drawImage(su, MD.cx - F.rx, F.y - F.ry - 30); toq.forEach(([dx, q]) => { const k = p(l, q + .16, .12); if (k > 0) con(x, () => { x.globalAlpha = k; elip(x, MD.cx + dx, F.y + 4, 205 * (.9 + .1 * k) * (dx === -10 ? 1.9 : 1), 82 * (dx === -10 ? 1.9 : 1)); x.clip(); x.drawImage(pr, MD.cx - F.rx, F.y - F.ry - 22); }); }); x.fillStyle = LG(x, 0, MD.cy - 60, 0, MD.cy + 70, [[0, 'rgba(50,22,4,.5)'], [1, 'rgba(50,22,4,0)']]); elip(x, MD.cx, F.y, F.rx, F.ry); x.fill(); });
      let vx = toq[0][0], vy = -70; toq.forEach(([dx, q], i) => { const m = ss(p(l, q - .22, .2)); if (i) vx = lerp(vx, dx, m); const h = p(l, q, .16), r = p(l, q + .24, .2); if (l >= q - .06) vy = h < 1 ? -70 * (1 - h * h) : -70 * ss(r) * (i < 2 ? 1 : 0); }); boca(x, () => { x.fillStyle = `rgba(50,22,4,${.45 + vy / 300})`; elip(x, MD.cx + vx + 14, F.y + 12, 150, 52); x.fill(); });
      con(x, () => { x.beginPath(); x.rect(0, 0, 1080, MD.cy); x.ellipse(MD.cx, MD.cy, MD.rx - 5, MD.ry - 4, 0, 0, PI); x.clip(); x.translate(MD.cx + vx, F.y + vy); const v = vaso(x, 0, -262, 128, 248, 0, LECHE, t); v.delante(); x.fillStyle = 'rgba(225,245,252,.35)'; elip(x, 0, -14, 114, 34); x.fill(); x.strokeStyle = 'rgba(255,255,255,.9)'; x.lineWidth = 5; elip(x, 0, -14, 114, 34, 0, .2, PI - .2); x.stroke(); }); x.drawImage(mD, 0, 0); }); }; };

ILL.cazo = (box, o) => { const x = lienzo(box), s = o.scene, T = [at(s, /^doscientos/i), at(s, /^trescientos/i), at(s, /^doscientos/i, 1)], pos = [[540, 545], [300, 985], [780, 985]], V = [[300, 1], [780, -1]], N = [.78, .52];
  const E = s.etq.map((h, i) => { const e = div('a etq' + (i ? '' : ' grande'), `<span>${h}</span>`, `left:${pos[i][0] - 300}px;width:600px;top:${pos[i][1]}px;text-align:center`, box.parentNode); return e; });
  const B = [0, 1, 2, 3].map(i => pinta(330, 330, y => turron(y, 165, 235, 196, 190, 104, 3, 70 + i, { k: .42, j: .006 }))), ch = [...Array(7)].map((_, i) => pinta(140, 130, y => turron(y, 70, 85, 52, 46, 40, 15 + i * 23, 90 + i)));
  return (lt, D, t) => { cuadro(x, lt, D, () => { V.forEach(([cx, m], i) => { const t0 = T[i + 1] - .1, k = ss(p(lt, t0 + .12, 1.15)), n = N[i] * k, act = p(lt, t0 - .45, .3) * (1 - p(lt, t0 + 1.45, .3)), v = vaso(x, cx, 775, 158, 385, n, i ? LECHE : '#FFF7E2', t, yl => { if (k > 0 && k < 1) ondas(x, cx, yl, 90, LECHE, t); }); if (act > 0) { const an = lerp(6, 62, ss(p(lt, t0 - .25, .3)) * (1 - ss(p(lt, t0 + 1.2, .25)))), jx = cx - m * 58, jy = 718; const ca = p(lt, t0, .16), co = p(lt, t0 + 1.2, .16); if (ca > 0) con(x, () => { x.beginPath(); x.rect(0, 0, 1080, v.yl + 6); x.clip(); chorro(x, jx + m * 4, jy + 4, cx, v.yl + 8, 34, LECHE, t, co, ca); }); x.globalAlpha = act; jarra(x, jx - m * (1 - act) * 180, jy, an, .72, m); x.globalAlpha = 1; } v.delante(); });
      const en = eOut(p(lt, -.15, .45)), se = eBack(p(lt, T[0] - .15, .5)); B.forEach((b, i) => { x.drawImage(b, 540 + (i - 1.5) * lerp(195.5, 232, se) - 165 - (1 - en) * 900, 1275 - 235 + (i - 1.5) * 4.3 * (1 - se) + (i % 2 ? 0 : 6 * se) + Math.sin(PI * p(lt, T[0] - .15 + i * .05, .3)) * -26); });
      ch.forEach((c, i) => { const k = p(lt, T[0] + .15 + i * .12, .45); if (k <= 0) return; const X = 120 + i * 141 + (i % 2) * 12, X0 = 540 + ((i % 4) - 1.5) * 232, Y = lerp(1190, 1372 + (i % 3) * 14, k) - Math.sin(PI * k) * 120; con(x, () => { x.translate(lerp(X0, X, k), Y); x.rotate((1 - k) * 2); x.drawImage(c, -70, -85); }); }); });
    E.forEach((e, i) => etq(e, p(lt, T[i] - .1, .35))); }; };

const SOBRE = pinta(300, 380, x => { x.translate(150, 190); const P = [[-118, -165], [118, -165], [112, 150], [-112, 150]]; x.fillStyle = 'rgba(6,24,36,.4)'; pts(x, P.map(q => [q[0] + 9, q[1] + 11])); x.fill(); x.fillStyle = LG(x, -118, 0, 118, 0, [[0, '#E6E1D6'], [.2, '#FFFFFF'], [.55, '#F5F0E6'], [1, '#BDB5A6']]); pts(x, P); x.fill(); x.fillStyle = LG(x, -118, 0, 118, 0, [[0, '#A93420'], [.25, '#E45A3C'], [1, '#8E2715']]); pts(x, [[-116, -62], [116, -62], [114, 48], [-114, 48]]); x.fill(); x.fillStyle = '#FFF8EA'; x.font = '800 42px Inter'; x.textAlign = 'center'; x.fillText('CUAJADA', 0, 8); x.strokeStyle = 'rgba(120,108,92,.5)'; x.lineWidth = 2; for (let i = 0; i < 27; i++) { const u = -108 + i * 8.4; x.beginPath(); x.moveTo(u, 128); x.lineTo(u - 1, 147); x.stroke(); } x.strokeStyle = 'rgba(255,255,255,.8)'; x.lineWidth = 7; x.beginPath(); x.moveTo(-92, -146); x.quadraticCurveTo(-100, 0, -90, 120); x.stroke(); x.fillStyle = 'rgba(120,108,92,.18)'; pts(x, [[40, -165], [70, -20], [46, 150], [112, 150], [118, -165]]); x.fill(); x.fillStyle = '#A9A08F'; pts(x, [[-118, -165], [-60, -174], [0, -162], [60, -176], [118, -165], [80, -156], [0, -152], [-80, -156]]); x.fill(); });
ILL.cuajada = (box, o) => { const x = lienzo(box), cx = 500, v0 = [900, 225, 415], gotas = [...Array(26)].map((_, i) => { const R = RNG(i + 3); return [cx + (R() - .5) * 380, 990 + R() * 300, 3 + R() * 5]; });
  return (lt, D, t) => cuadro(x, lt, D, () => { const n = .5 * ss(p(lt, .0, 1.35)) + .08 * p(lt, -.4, .4), re = p(lt, 3.35, .3), a = t * 7, v = vaso(x, cx, v0[0], v0[1], v0[2], n, LECHE, t, yl => { if (lt > .15 && lt < 1.45) ondas(x, cx, yl, 130, LECHE, t); const k = p(lt, 2.15, .9) * (1 - p(lt, 3.5, 1)); if (k > 0) { const R = RNG(33); for (let i = 0; i < 90; i++) { if (R() > k) { R(); R(); continue; } const b = R() * TAU + re * lt * 1.4, r = Math.sqrt(R()) * 74; x.fillStyle = i % 3 ? '#FFFFFF' : '#D9CCAE'; elip(x, cx + 10 + Math.cos(b) * r * 1.4, yl + 4 + Math.sin(b) * r * .4, 9, 5); x.fill(); } } if (re > 0) { for (let i = 0; i < 5; i++) { x.strokeStyle = hexA(i % 2 ? '#C9BC9F' : '#FFFFFF', re * .85); x.lineWidth = 6; elip(x, cx, yl + 4, 44 + i * 32, 13 + i * 9, 0, a - i * .5, a - i * .5 + 2.6); x.stroke(); } } });
      const ja = 1 - p(lt, 1.35, .3), jx = cx - 100, jy = 842; if (ja > 0) { const ang = 64 * (1 - ss(p(lt, 1.15, .25))), co = p(lt, 1.12, .16); con(x, () => { x.beginPath(); x.rect(0, 0, 1080, v.yl + 6); x.clip(); chorro(x, jx + 4, jy + 4, cx, v.yl + 8, 40, LECHE, t, co, p(lt, -.1, .16)); }); x.globalAlpha = ja; jarra(x, jx - (1 - ja) * 160, jy, ang, .7); x.globalAlpha = 1; }
      const e = eOut(p(lt, 1.55, .4)) * (1 - eInOut(p(lt, 3.15, .3))); if (e > 0) { const cae = p(lt, 2.0, .2) * (1 - p(lt, 3.05, .1)), sx = 660 + (1 - e) * 420, sy = 826 - (1 - e) * 60 + Math.sin(lt * 26) * 5 * cae, bx = 562 + (1 - e) * 420; if (cae > 0) { const R = RNG(77); for (let i = 0; i < 110; i++) { const u = (t * 2.1 + R()) % 1, w = (R() - .5), q = lerp(866, v.yl + 4, u * u), r = 2.5 + R() * 4; if (lt - u / 2.1 < 1.98) continue; x.fillStyle = i % 4 ? '#FFFFFF' : '#E9DDC2'; elip(x, bx + w * (26 + 50 * u), q, r, r); x.fill(); } } con(x, () => { x.translate(sx, sy); x.rotate(rad(-112)); x.scale(.92, .92); x.drawImage(SOBRE, -150, -190); }); }
      if (re > 0) con(x, () => { const px = cx + Math.cos(a) * 82, py = v.yl + 4 + Math.sin(a) * 26, ey = lerp(-260, 0, eOut(re)); x.beginPath(); x.rect(0, 0, 1080, py + ey + 4); x.clip(); x.translate(px, py + ey); x.rotate(rad(17 + 5 * Math.cos(a))); x.fillStyle = LG(x, -13, 0, 13, 0, [[0, '#FFFFFF'], [.45, '#BECAD3'], [1, '#596671']]); x.beginPath(); x.moveTo(-7, 40); x.lineTo(-8, -190); x.quadraticCurveTo(-17, -262, 0, -272); x.quadraticCurveTo(17, -262, 8, -190); x.lineTo(7, 40); x.closePath(); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 3; x.beginPath(); x.moveTo(-3, 20); x.lineTo(-4, -230); x.stroke(); });
      v.delante(); gotas.forEach(([a, b, r]) => { x.globalAlpha = .85 * p(lt, .5, 1); x.fillStyle = 'rgba(18,66,88,.35)'; elip(x, a + 1.5, b + 2, r, r * 1.2); x.fill(); x.fillStyle = 'rgba(226,246,255,.75)'; elip(x, a, b, r, r * 1.2); x.fill(); x.fillStyle = '#fff'; elip(x, a - r * .3, b - r * .4, r * .3, r * .3); x.fill(); }); x.globalAlpha = 1; }); };

ILL.hervir = (box, o) => { const s = o.scene, c = at(s, /^vuelva/i), ec = at(s, /^échala/i), E = div('a c etq', `<span>${s.etq[0]}</span>`, 'top:560px', box.parentNode), x = lienzo(box), a = capa(y => cazoAtras(y), 0);
  return (lt, D, t) => { const f = ss(p(lt, c + .35, .45)); cuadro(x, lt, D, () => { llama(x, CZ.cx, CZ.cy + CZ.H + 34, CZ.rx * .95, CZ.ry * .84, t, 1 - f); x.translate(0, -26 * f); x.drawImage(a, 0, 0); if (f < 1) { x.globalAlpha = (1 - f) * .5; borr(x, 12, () => { x.strokeStyle = '#58B4FF'; x.lineWidth = 16; elip(x, CZ.cx, CZ.cy + CZ.H - 6, CZ.rx * .9, CZ.ry * .84, 0, .25, PI - .25); x.stroke(); }); x.globalAlpha = 1; }
      const vi = p(lt, ec - .1, .9), mz = p(lt, ec + .4, 1.4), col = hexMix(TT, '#F4D3A0', .5 * p(lt, ec, 1.2)), an = t * 5, wx = LQ.cx + 95 + Math.cos(an) * 100, wy = LQ.cy + 26 + Math.sin(an) * 40, hier = lt < ec ? .75 : lerp(.75, .18, p(lt, ec, .5)) + .82 * p(lt, c - .5, .7);
      dentroCazo(x, () => { liquido(x, LQ.cx, LQ.cy, LQ.rx, LQ.ry, col, t, { remolino: .8, enmedio: () => { if (vi > 0 && mz < 1) { x.globalAlpha = (1 - mz) * .95; x.fillStyle = LECHE; suave(x, irregular(RNG(7), LQ.cx - 150 + 60 * mz, LQ.cy - 4, 60 + 150 * vi, 20 + 42 * vi, 11, .2)); x.fill(); x.globalAlpha = 1; } } }); burbujas(x, LQ, t, Math.min(1, hier), col); });
      const ja = p(lt, ec - .5, .3) * (1 - p(lt, ec + .95, .3)), jx = 262, jy = 725; if (ja > 0) { const an2 = 64 * ss(p(lt, ec - .28, .28)) * (1 - ss(p(lt, ec + .75, .25))); chorro(x, jx + 4, jy + 4, LQ.cx - 150, LQ.cy - 4, 34, LECHE, t, p(lt, ec + .72, .16), p(lt, ec - .04, .16)); if (vi > 0 && lt < ec + .9) ondas(x, LQ.cx - 150, LQ.cy - 4, 80, LECHE, t); x.globalAlpha = ja; jarra(x, jx - (1 - ja) * 200, jy, an2, .8); x.globalAlpha = 1; }
      varillas(x, wx, wy, .72, .95, col); vapor(x, [330, 500, 640], 840, 650, t, 1.35); }); etq(E, p(lt, c, .35)); }; };

const NEVERA = () => capa(x => { x.fillStyle = LG(x, 0, 0, 0, 1920, [[0, '#B9D3E0'], [.35, '#EAF4F8'], [.7, '#D5E6EE'], [1, '#8FB1C2']]); x.fillRect(0, 0, 1080, 1920); x.fillStyle = LG(x, 0, 0, 1080, 0, [[0, 'rgba(40,86,110,.42)'], [.13, 'rgba(40,86,110,0)'], [.87, 'rgba(40,86,110,0)'], [1, 'rgba(40,86,110,.5)']]); x.fillRect(0, 0, 1080, 1920); x.strokeStyle = 'rgba(70,120,146,.3)'; x.lineWidth = 3; [860, 930, 1000].forEach(y => { x.beginPath(); x.moveTo(110, y); x.lineTo(970, y); x.stroke(); });
  const balda = (y, g) => { x.fillStyle = LG(x, 0, y - g, 0, y + 40, [[0, 'rgba(232,248,255,.9)'], [1, 'rgba(176,212,228,.95)']]); pts(x, [[90, y - g], [990, y - g], [1080, y], [0, y]]); x.fill(); x.fillStyle = LG(x, 0, y, 0, y + 34, [[0, '#FFFFFF'], [.3, '#BFD9E5'], [1, '#6F9BB0']]); x.fillRect(0, y, 1080, 34); borr(x, 16, () => { x.fillStyle = 'rgba(20,60,84,.35)'; x.fillRect(0, y + 38, 1080, 40); }); };
  // al fondo: tarro de mermelada, botella de leche y limones
  const tarro = (cx, y, w, h, c1, c2, tapa) => { borr(x, 9, () => { x.fillStyle = 'rgba(20,60,84,.4)'; elip(x, cx + 14, y, w * .56, 22); x.fill(); }); cilindro(x, cx, y - h, w / 2, w * .13, y, w / 2, w * .13); x.fillStyle = LG(x, cx - w / 2, 0, cx + w / 2, 0, [[0, c2], [.25, hexMix(c1, '#FFFFFF', .35)], [.6, c1], [1, c2]]); x.fill(); x.fillStyle = 'rgba(255,255,255,.55)'; x.beginPath(); x.roundRect(cx - w * .34, y - h * .86, w * .09, h * .66, 8); x.fill(); cilindro(x, cx, y - h - 36, w * .47, w * .12, y - h, w * .47, w * .12); x.fillStyle = LG(x, cx - w / 2, 0, cx + w / 2, 0, [[0, hexMix(tapa, '#000000', .35)], [.3, hexMix(tapa, '#FFFFFF', .4)], [1, hexMix(tapa, '#000000', .4)]]); x.fill(); elip(x, cx, y - h - 36, w * .47, w * .12); x.fillStyle = hexMix(tapa, '#FFFFFF', .25); x.fill(); };
  balda(1392, 260); tarro(78, 1190, 150, 190, '#F2A32B', '#B86A10', '#D8DFE4'); tarro(1000, 1190, 160, 215, '#7FAF45', '#47701F', '#E0A93B'); }, 0);
ILL.molde = (box, o) => { const s = o.scene, c = at(s, /^templar/i) + .3, E = div('a c etq', `<span>${s.etq[0]}</span>`, 'top:560px', box.parentNode), x = lienzo(box), mA = capa(y => moldeAtras(y), 0), mD = capa(y => moldeDelante(y), 0), nev = NEVERA(), M2 = { ...MD, cx: 540, cy: 985, H: 235 }, su = suelo(372, 142, 1);
  const frio = capa(y => { moldeAtras(y, M2); boca(y, () => { liquido(y, M2.cx, M2.cy + 26, M2.rx - 4, M2.ry - 3, TT, 1.2); const R = RNG(3); for (let i = 0; i < 160; i++) { const a = R() * TAU, r = Math.sqrt(R()); y.fillStyle = i % 2 ? 'rgba(124,68,22,.5)' : 'rgba(255,250,232,.9)'; elip(y, M2.cx + Math.cos(a) * r * 380, M2.cy + 26 + Math.sin(a) * r * 140, 1.4 + R() * 1.6, 1 + R()); y.fill(); } }, M2); moldeDelante(y, M2); }, 0);
  // cazo volcado, de lado: se ve la boca y sale el chorro por el borde de abajo
  const volc = pinta(900, 1000, y => { y.translate(330, 560); y.rotate(rad(-58)); const b = { cx: 0, cy: 0, rx: 170, ry: 60, H: 190 }; y.fillStyle = LG(y, 0, -26, 0, 30, [[0, '#4D555D'], [.3, '#272C31'], [1, '#0A0D10']]); y.beginPath(); y.roundRect(176, 18, 330, 42, 20); y.fill(); cilindro(y, 0, 0, 170, 60, 190, 158, 52); y.fillStyle = LG(y, -170, 0, 170, 0, ACERO); y.fill(); elip(y, 0, 0, 170, 60); y.fillStyle = LG(y, -170, 0, 170, 0, ACERO2); y.fill(); con(y, () => { elip(y, 0, 0, 163, 54); y.clip(); y.fillStyle = LG(y, -170, 0, 40, 0, [[0, '#F6D39A'], [1, '#D39A50']]); suave(y, [[-190, -60], [-60, -50], [30, 0], [-40, 44], [-170, 70], [-200, 0]]); y.fill(); }); y.strokeStyle = '#F4F8FA'; y.lineWidth = 7; elip(y, 0, 0, 170, 60); y.stroke(); });
  const g = div(null, '<svg viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden"><defs><linearGradient id="osc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B3549"/><stop offset=".62" stop-color="#0B3549" stop-opacity=".94"/><stop offset="1" stop-color="#0B3549" stop-opacity="0"/></linearGradient></defs></svg>', 'position:absolute;inset:0', box).firstChild;
  const osc = mk('rect', { width: 1080, height: 880, fill: 'url(#osc)' }, g), q = mk('g', {}, g); mk('circle', { r: 128, fill: '#0E2A3D', stroke: '#2F6079', 'stroke-width': 16 }, q); const arc = mk('circle', { r: 128, fill: 'none', stroke: '#FFC76B', 'stroke-width': 16, 'stroke-linecap': 'round', transform: 'rotate(-90)', 'stroke-dasharray': 804.3 }, q), tx = mk('text', { y: 32, 'text-anchor': 'middle', 'font-family': 'Inter', 'font-weight': 800, 'font-size': 92, fill: '#FFF6E6', 'letter-spacing': -3 }, q); tx.textContent = '4 h';
  return (lt, D, t) => { const n = lt >= c; osc.setAttribute('opacity', n ? 1 : 0);
    if (n) cuadro(x, lt - c, D - c, () => { x.drawImage(nev, 0, 0); x.drawImage(frio, 0, 0); for (let i = 0; i < 9; i++) { const u = (t * .13 + i / 9) % 1, r = 150; x.globalAlpha = .5 * Math.sin(PI * u); x.drawImage(PUFF, lerp(-200, 1000, u), 1120 + (i % 3) * 50, r * 2.6, r); } x.globalAlpha = 1; }, .05);
    else cuadro(x, lt, D, () => { const k = p(lt, -.1, 1.75), fin = p(lt, 1.55, .2), y = lerp(MD.cy + 104, MD.cy + 30, k), rr = lerp(372, 392, k), ry = lerp(140, 153, k), jx = 640; x.drawImage(mA, 0, 0); boca(x, () => { x.drawImage(su, MD.cx - 372, MD.cy + 104 - 142 - 30); const ab = ss(p(lt, -.35, .7)); liquido(x, lerp(jx, MD.cx, ab), y, rr * ab, ry * ab, TT, t, { remolino: .55, enmedio: () => { if (fin < 1) ondas(x, jx, y + 6, 170, TT, t); } }); });
      if (fin < 1) chorro(x, 772, 800, jx, y + 8, 46, TT, t, fin, 1); x.drawImage(mD, 0, 0); con(x, () => { const l = 1 - .0, o2 = ss(p(lt, 1.6, .32)); x.translate(o2 * 420, -o2 * 60); x.translate(846, 690 + 6 * Math.sin(lt * 3)); x.scale(.8, .8); x.drawImage(volc, -330, -560); }); vapor(x, [330, 480], 900, 610, t, .8); });
    etq(E, n ? p(lt, c + .05, .35) : 0); const k = p(lt, c + .1, .35); q.setAttribute('opacity', k ? 1 : 0); q.setAttribute('transform', `translate(540,1240) scale(${f3(Math.max(.01, eBack(k)))})`); arc.setAttribute('stroke-dashoffset', f1(804.3 * (1 - eInOut(p(lt, c + .3, D - c - .5))))); }; };

ILL.almendra = (box, o) => { const x = lienzo(box), c = at(o.scene, /^cortar/i) - .3, entera2 = capa(y => { tarta(y, TA); }), O = [TA.cx, TA.cy], B = P0(TA, 1, W1), ang = Math.atan2(B[1] - O[1], B[0] - O[0]);
  return (lt, D, t) => cuadro(x, lt, D, () => { x.translate(30, -52); x.drawImage(platoA(), 0, 0); if (lt < c) { x.drawImage(tartaLimpia(), 0, 0); lluvia(x, lt + .3, 1.5, 640); return; } x.drawImage(entera2, 0, 0);
    const l = lt - c, k = p(l, .22, .5), b = ss(k), dy = lerp(-170, 0, ss(p(l, 0, .24))), hon = b * TA.H * .8; // corte que baja por la pared
    const P1 = P0(TA, 1, W1); if (b > 0) { x.strokeStyle = 'rgba(96,46,10,.85)'; x.lineWidth = 6; x.beginPath(); x.moveTo(...O); x.lineTo(...P1); x.lineTo(P1[0], P1[1] + hon); x.stroke(); x.strokeStyle = 'rgba(255,244,214,.7)'; x.lineWidth = 2.5; x.beginPath(); x.moveTo(O[0], O[1] + 5); x.lineTo(P1[0] - 4, P1[1] + 4); x.lineTo(P1[0] - 4, P1[1] + hon); x.stroke(); }
    con(x, () => { x.translate(...O); x.rotate(ang); const vy = dy + b * 62; x.beginPath(); x.rect(-300, -900, 300 + Math.hypot(P1[0] - O[0], P1[1] - O[1]) - 2, 900); x.rect(Math.hypot(P1[0] - O[0], P1[1] - O[1]) - 2, -900, 900, 1800); x.clip(); x.translate(0, vy); const L = 372; x.fillStyle = LG(x, 0, -112, 0, 6, [[0, '#75838F'], [.3, '#D5DEE5'], [.55, '#FFFFFF'], [.8, '#AFBCC6'], [1, '#F2F6F9']]); x.beginPath(); x.moveTo(-26, 2); x.quadraticCurveTo(40, -92, 150, -112); x.lineTo(L + 40, -112); x.lineTo(L + 40, 4); x.closePath(); x.fill(); x.strokeStyle = 'rgba(40,58,72,.6)'; x.lineWidth = 3; x.stroke(); x.fillStyle = '#5B6772'; x.beginPath(); x.roundRect(L + 32, -114, 26, 92, 6); x.fill(); x.fillStyle = LG(x, 0, -112, 0, -36, [[0, '#A8683A'], [.4, '#7A4120'], [1, '#371808']]); x.beginPath(); x.roundRect(L + 54, -112, 330, 78, 24); x.fill(); x.fillStyle = '#E8D3A6'; [L + 110, L + 200].forEach(q => { elip(x, q, -74, 8, 8); x.fill(); }); x.strokeStyle = 'rgba(255,220,170,.55)'; x.lineWidth = 5; x.beginPath(); x.moveTo(L + 74, -98); x.lineTo(L + 330, -98); x.stroke(); }); }); };
ILL.nada = box => { box.remove(); return null; };

SCENES.gancho = ({ s, add }) => { add(s.badge, 'rn', '', { instant: true }); add(md(s.title), 'c title hk', 'top:300px;padding:0 30px', { instant: true }); add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1560px', { instant: true }); };
SCENES.cierre = ({ s, add }) => { add(md(s.title), 'c title', 'top:262px;padding:0 30px;font-size:112px', { at: .02, dy: 50 }); add(`<span>${s.chip[1]}</span>`, 'c sub hk', 'top:1560px', { at: .3, scale: .7, dy: 20 }); };
// lista para capturar: todo quieto, fondo propio opaco
SCENES.captura = ({ s, add }) => {
  const B = add('', 'cap', '', { raw: true });
  B.innerHTML = `<div class="ct"><span class="emo">📸</span>${s.title}</div><div class="cn">Tarta de turrón sin horno</div>
  <div class="cc"><div class="ch">Ingredientes</div>${s.items.map(([a, b]) => `<div class="cr"><b>${a}</b><span>${b}</span></div>`).join('')}<div class="ch p2">Pasos</div>${s.pasos.map((a, i) => `<div class="cp"><i>${i + 1}</i><span>${a}</span></div>`).join('')}</div><div class="cf">${s.foot}</div>`;
  const TC = { cx: 250, cy: 870, rx: 590, k: .4, H: 345, fb: .21, e: 1.9 }, c = capa(x => { plato(x, 540, 1215, 520, 200); sombraCuna(x, TC, B0, B1, 24, 10); porcion(x, TC, B0, B1); }, 0); c.className = 'ci'; B.appendChild(c);
};
