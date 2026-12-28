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
