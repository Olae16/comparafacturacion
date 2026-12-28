
// ================= 2 · la porción de leche frita: losa de esquinas blandas en tres cuartos =================
const KY = .5, KZ = .87;                              // vista a 30° sobre la mesa
const FRITO = ['#6E3009', '#A4530F', '#CB7B1E', '#E39A33', '#F2BB58', '#FAD88C', '#FFF0C4'];
const TONOS = { frito: FRITO, harina: ['#B9AB95', '#D6CAB6', '#EAE1D2', '#F5EFE4', '#FCF9F2', '#FFFFFF', '#FFFFFF'], huevo: ['#A3660C', '#CF8F1C', '#EBB437', '#F8CC55', '#FFDE7C', '#FFEDA8', '#FFFBE0'], cuajo: ['#BFA374', '#D9C197', '#EBD9B4', '#F6E9CC', '#FCF4DF', '#FFFBF0', '#FFFFFF'] };
const LUZ = (() => { const v = [-.52, .34, .8], l = Math.hypot(...v); return v.map(a => a / l); })(), VIS = [0, .87, .5], MED = (() => { const v = LUZ.map((a, i) => a + VIS[i]), l = Math.hypot(...v); return v.map(a => a / l); })();
const hs = (i, j, k, s) => { const n = Math.sin(i * 127.1 + j * 311.7 + k * 74.7 + s * 53.3) * 43758.5453; return n - Math.floor(n); };
const ruido = (a, b, c, s) => { const i = Math.floor(a), j = Math.floor(b), k = Math.floor(c), f = v => v * v * (3 - 2 * v), u = f(a - i), v = f(b - j), w = f(c - k), h = (x, y, z) => hs(i + x, j + y, k + z, s); return lerp(lerp(lerp(h(0, 0, 0), h(1, 0, 0), u), lerp(h(0, 1, 0), h(1, 1, 0), u), v), lerp(lerp(h(0, 0, 1), h(1, 0, 1), u), lerp(h(0, 1, 1), h(1, 1, 1), u), v), w); };
const fbm = (a, b, c, s) => .55 * ruido(a, b, c, s) + .3 * ruido(a * 2.1, b * 2.1, c * 2.1, s + 3) + .15 * ruido(a * 4.3, b * 4.3, c * 4.3, s + 7);
// q = { cx, cy, s, yaw, W, D, H (semiancho, semifondo, alto), seed, ton, cut (hasta dónde llega por delante), az (azúcar 0..1) }
const PR = (q, a, b, z) => { const c = Math.cos(rad(q.yaw || 0)), n = Math.sin(rad(q.yaw || 0)), s = q.s || 1; return [q.cx + s * (a * c - b * n), q.cy + s * ((a * n + b * c) * KY - z * KZ)]; };
const giraN = (q, n) => { const c = Math.cos(rad(q.yaw || 0)), s = Math.sin(rad(q.yaw || 0)); return [n[0] * c - n[1] * s, n[0] * s + n[1] * c, n[2]]; };
const bc = (q, a) => q.cut == null ? 1e9 : q.cut + 5 * Math.sin(a * .043 + q.seed) + 3 * Math.sin(a * .11 + q.seed * 2);
function borde(q, f) { const c = Math.cos(f), n = Math.sin(f), m = 5, r = 1 / Math.pow(Math.pow(Math.abs(c), m) + Math.pow(Math.abs(n), m), 1 / m), S = q.seed, w = q.recto ? 1 : 1 + .012 * Math.sin(f * 3 + S) + .01 * Math.sin(f * 7 + S * 2.1), A = c * r * w * q.W, B = n * r * w * q.D; let nx = Math.sign(c) * Math.pow(Math.abs(c * r), m - 1) / q.W, ny = Math.sign(n) * Math.pow(Math.abs(n * r), m - 1) / q.D; const l = Math.hypot(nx, ny) || 1; return [A, B, nx / l, ny / l]; }
// punto de la superficie: v 0..1 cara de arriba; 1..2 canto redondo de arriba, costado y canto de abajo
function punto(q, f, v) {
  const [A, B, nx, ny] = borde(q, f), re = Math.min(q.H * .3, q.W * .4, q.D * .4), H = q.H; let a, b, z, n;
  if (v < 1) { a = (A - nx * re) * v; b = (B - ny * re) * v; z = H; n = [0, 0, 1]; }
  else { const u = v - 1, t = u < .4 ? u / .4 * 90 : u < .82 ? 90 : 90 + (u - .82) / .18 * 60, z0 = u < .4 ? H - re : u < .82 ? lerp(H - re, re * .6, (u - .4) / .42) : re * .6, r2 = u < .82 ? re : re * .7; a = A - nx * re + nx * re * Math.sin(rad(t)); b = B - ny * re + ny * re * Math.sin(rad(t)); z = z0 + r2 * Math.cos(rad(t)); n = [nx * Math.sin(rad(t)), ny * Math.sin(rad(t)), Math.cos(rad(t))]; }
  const k = 1 / 46, S = q.seed * 9, g = (x, y, w) => fbm(x * k + 40, y * k + 40, w * k + 10, S), e = 5, n0 = g(a, b, z), am = q.liso ? .5 : 1.25;
  n = [n[0] + (n0 - g(a + e, b, z)) * am * 2.4, n[1] + (n0 - g(a, b + e, z)) * am * 2.4, n[2] + (n0 - g(a, b, z + e)) * am * 2.4]; const l = Math.hypot(...n);
  const ab = (n0 - .5) * H * .09; return { a: a + nx * ab * (v > 1 ? 1 : 0), b: b + ny * ab * (v > 1 ? 1 : 0), z: z + (v <= 1.2 ? ab : 0), n: n.map(w => w / l), m: n0, nb: [nx, ny] };
}
function tono(q, o) { const N = giraN(q, o.n), d = Math.max(0, N[0] * LUZ[0] + N[1] * LUZ[1] + N[2] * LUZ[2]), h = Math.max(0, N[0] * MED[0] + N[1] * MED[1] + N[2] * MED[2]), mot = q.liso ? .1 : .5, c = .17 + .5 * d + (o.m - .5) * mot + .32 * Math.pow(h, 26) - (o.z < q.H * .25 ? .16 * (1 - o.z / (q.H * .25)) : 0); return clamp(c, .02, 1); }
function losa(x, q) {
  const L = TONOS[q.ton || 'frito'], s = q.s || 1, R = RNG(q.seed * 31 + 5), NF = 280, V = []; for (let i = 0; i <= 34; i++) V.push(i / 34 * .999); for (let i = 0; i <= 34; i++) V.push(1.0001 + i / 34 * .999);
  const G = V.map(v => [...Array(NF + 1)].map((_, j) => { const o = punto(q, j / NF * TAU, v), m = bc(q, o.a); o.fu = o.b > m; if (o.fu) o.b = m; o.p = PR(q, o.a, o.b, o.z); return o; }));
  x.lineWidth = 1.3; for (let i = V.length - 2; i >= 0; i--) for (let j = 0; j < NF; j++) { const A = G[i][j], B = G[i][j + 1], C = G[i + 1][j + 1], E = G[i + 1][j]; if (A.fu && B.fu && C.fu && E.fu) continue; const nb = A.nb[0] * Math.sin(rad(q.yaw || 0)) + A.nb[1] * Math.cos(rad(q.yaw || 0)); if (V[i] > 1.35 && nb < -.05) continue;
    x.fillStyle = x.strokeStyle = ramp(L, (tono(q, A) + tono(q, C)) / 2); pts(x, [A.p, B.p, C.p, E.p]); x.fill(); x.stroke(); }
  const azar = () => { const canto = R() < q.H * 1.5 / (q.H * 1.5 + Math.min(q.W, q.D) * 1.3); return punto(q, R() * TAU, canto ? 1 + R() * .92 : Math.sqrt(R())); }, ve = o => { if (o.b > bc(q, o.a) - 3) return 0; const N = giraN(q, o.n); return N[1] * .87 + N[2] * .5; };
  const area = (q.W * q.D * 4 + (q.W + q.D) * 2 * q.H) / 100;
  if ((q.ton || 'frito') === 'frito') {                // pecas tostadas y burbujitas del huevo frito
    for (let i = 0; i < area * .55; i++) { const o = azar(), w = ve(o); if (w < .1) continue; const P = PR(q, o.a, o.b, o.z), r = (1.5 + R() * R() * 8) * s, t = tono(q, o); x.fillStyle = hexA(ramp(L, t + (R() < .55 ? -.2 : .18)), .3 + R() * .35); suave(x, irregular(R, P[0], P[1], r * 1.3, r * (.45 + .5 * w), 7, .35, R())); x.fill(); }
    for (let i = 0; i < area * .16; i++) { const o = azar(), w = ve(o); if (w < .15) continue; const P = PR(q, o.a, o.b, o.z), r = (2 + R() * 3.4) * s; x.strokeStyle = hexA('#6E3009', .45); x.lineWidth = 1.5 * s; elip(x, P[0], P[1], r, r * .7, 0, .2, PI - .2); x.stroke(); x.strokeStyle = 'rgba(255,240,190,.7)'; elip(x, P[0], P[1], r, r * .7, 0, PI + .3, TAU - .5); x.stroke(); }
  }
  if (q.ton === 'harina') for (let i = 0; i < area * .7; i++) { const o = azar(); if (ve(o) < .05) continue; const P = PR(q, o.a, o.b, o.z), r = (1 + R() * 4) * s; x.fillStyle = R() < .5 ? 'rgba(255,255,255,.8)' : 'rgba(170,156,134,.3)'; elip(x, P[0], P[1], r, r * .7); x.fill(); }
  if (q.brillo) { const B = [[-.55, -.5, .3, .1], [.1, -.62, .2, .07], [-.75, .25, .1, .08]]; B.forEach(([u, v, a, b]) => { const P = PR(q, u * q.W, v * q.D, q.H); borr(x, 3, () => { x.fillStyle = `rgba(255,255,240,${q.brillo})`; suave(x, irregular(R, P[0], P[1], a * q.W * s, b * q.W * s, 8, .3)); x.fill(); }); }); }
  if (q.az) azucar(x, q, q.az, azar, ve, R, area);
}
// azúcar: cristales angulosos con sombra y cara brillante, polvo fino y canela molida
function azucar(x, q, k, azar, ve, R, area) {
  const s = q.s || 1; for (let i = 0; i < area * 1.5 * k; i++) { const o = azar(), w = ve(o); if (w < .12) continue; if (R() > .35 + o.m) continue; const P = PR(q, o.a, o.b, o.z); x.fillStyle = hexA(R() < .5 ? '#7A3411' : '#9A4A1A', .7); elip(x, P[0], P[1], (.8 + R() * 1.5) * s, (.7 + R()) * s); x.fill(); }
  for (let i = 0; i < area * 2.6 * k; i++) { const o = azar(), w = ve(o); if (w < .06 || R() > .15 + o.m * 1.35) continue; const P = PR(q, o.a, o.b, o.z), r = (.9 + R() * 1.3) * s; x.fillStyle = `rgba(255,252,240,${.45 + R() * .5})`; x.fillRect(P[0], P[1], r, r); }
  for (let i = 0; i < area * 1.25 * k; i++) { const o = azar(), w = ve(o); if (w < .06 || R() > Math.pow(o.m * 1.55, 2)) continue; cristal(x, ...PR(q, o.a, o.b, o.z), (1.9 + R() * R() * 3.4) * s, R, tono(q, o)); }
}
function cristal(x, X, Y, r, R, luz = 1, so = 'rgba(110,48,8,.5)') { const a = R() * PI, h = .6 + R() * .4, P = [0, 1, 2, 3].map(i => { const b = a + i * PI / 2 + (R() - .5) * .3; return [X + Math.cos(b) * r, Y + Math.sin(b) * r * h]; }); x.fillStyle = so; pts(x, P.map(p => [p[0] + r * .45, p[1] + r * .6])); x.fill(); x.fillStyle = luz > .42 ? '#FFFDF6' : '#EBDDCB'; pts(x, P); x.fill(); x.fillStyle = luz > .42 ? 'rgba(214,196,170,.75)' : 'rgba(160,130,100,.7)'; pts(x, [P[1], P[2], [X, Y]]); x.fill(); }

// ---- el corte: canto de costra y crema marfil que cede y tiembla ----
const CREMA = '#FFF6DE';
// contorno del corte en local (a, z) → página. m: cuánto se mete; fl: cuánto se escurre por abajo; w(z): temblor
function seccion(q, m, fl = 0, w = () => 0) {
  const re = q.H * .3, W = q.W * .985 - m, H = q.H - m, P = [], e = (a, z, g = 0) => { const p0 = PR(q, a + w(z), bc(q, a) + g, z); P.push(p0); };
  for (let i = 0; i <= 10; i++) e(-W, lerp(q.H * .06, H - re, i / 10)); for (let i = 1; i < 8; i++) { const t = rad(180 - i / 8 * 90); e(-W + re + re * Math.cos(t), H - re + re * Math.sin(t)); }
  for (let i = 0; i <= 16; i++) { const a = lerp(-W + re, W - re, i / 16); e(a, H + 2.5 * Math.sin(a * .05 + q.seed) - (m ? 2 : 0)); } for (let i = 1; i < 8; i++) { const t = rad(90 - i / 8 * 90); e(W - re + re * Math.cos(t), H - re + re * Math.sin(t)); }
  for (let i = 0; i <= 10; i++) e(W, lerp(H - re, q.H * .06, i / 10));
  for (let i = 0; i <= 22; i++) { const u = i / 22, a = lerp(W, -W, u); e(a, 0, fl * (.32 + .3 * Math.sin(u * PI) + .85 * Math.exp(-Math.pow((u - .62) / .13, 2)) + .5 * Math.exp(-Math.pow((u - .24) / .09, 2)))); }
  return P;
}
const caja = P => { const X = P.map(p => p[0]), Y = P.map(p => p[1]), a = Math.floor(Math.min(...X)) - 30, b = Math.floor(Math.min(...Y)) - 30; return [a, b, Math.ceil((Math.max(...X) - a + 60) / 80) * 80, Math.ceil((Math.max(...Y) - b + 60) / 80) * 80]; };
function corte(x, q, o = {}) {                        // o.t, o.w: temblor; o.fl: lengua de crema; o.hueco: bocado que se ha llevado la cuchara
  const s = q.s || 1, w = z => (o.w || 0) * Math.sin((o.t || 0) * 21 + z * .02) * (z / q.H) * 7, th = o.th || 9, R = RNG(q.seed * 5 + 1), A = seccion(q, 0, 0, w), P = seccion(q, th, o.fl ?? 26, w), B = caja(P);
  pts(x, A); x.fillStyle = LG(x, 0, B[1], 0, B[1] + B[3], [[0, '#F0B04C'], [.5, '#CE7F25'], [1, '#8E4A12']]); x.fill(); x.lineWidth = 13 * s; x.strokeStyle = x.fillStyle; pts(x, A.slice(0, 52), false); x.stroke();
  for (let i = 0; i < 190; i++) { const a = elige(R, A), u = R(); x.fillStyle = hexA(elige(R, ['#FBDB92', '#A8560F', '#F4C264', '#7E3A0B']), .7); elip(x, a[0] + (R() - .5) * 9 * s, a[1] + R() * 8 * s, (1 + u * 3) * s, (1 + u * 2) * s); x.fill(); }
  borr(x, 5 * s, () => { x.fillStyle = 'rgba(96,60,20,.42)'; suave(x, P.map(p => [p[0] + 5 * s, p[1] + 8 * s])); x.fill(); });
  const x0 = PR(q, -q.W, bc(q, 0), q.H)[0], x1 = PR(q, q.W, bc(q, 0), 0)[0], y0 = PR(q, 0, bc(q, 0), q.H)[1], y1 = PR(q, 0, bc(q, 0), 0)[1], w0 = x1 - x0, h0 = y1 - y0, wb = w(q.H * .7) * s, U = (u, v) => [x0 + u * w0 + wb * (1 - v), y0 + v * h0 + (u - .5) * Math.sin(rad(q.yaw || 0)) * q.W * s];
  relieve(x, B, y => { suave(y, P); y.fill(); }, y => LG(y, x0, y0, x1, y1 + 20, [[0, '#FFFBEE'], [.5, CREMA], [1, '#F3E0B4']]), { r: 13 * s, d: 9 * s, sombra: '#C79B55', luz: '#FFFFFF', as: .78, al: .85, encima: y => {
    y.globalCompositeOperation = 'source-atop';
    if (o.hueco !== 0) { borr(y, 9 * s, () => { y.fillStyle = 'rgba(196,152,84,.62)'; suave(y, [[.5, .16], [.68, .1], [.88, .16], [.93, .4], [.86, .62], [.74, .5], [.6, .36]].map(([u, v]) => U(u, v))); y.fill(); y.fillStyle = 'rgba(255,255,255,.95)'; suave(y, [[.56, .5], [.7, .62], [.82, .76], [.72, .8], [.58, .68], [.5, .56]].map(([u, v]) => U(u, v))); y.fill(); }); }
    borr(y, 7 * s, () => { y.fillStyle = 'rgba(206,166,98,.34)'; suave(y, [[.04, .62], [.2, .74], [.42, .7], [.5, .86], [.28, .92], [.06, .86]].map(([u, v]) => U(u, v))); y.fill(); });
    // brillos húmedos, con forma
    y.fillStyle = 'rgba(255,255,255,.95)'; [[[.08, .2], [.16, .12], [.34, .13], [.46, .19], [.34, .23], [.2, .25], [.11, .38]], [[.1, .5], [.13, .46], [.14, .6], [.12, .72], [.09, .64]], [[.63, .7], [.74, .78], [.8, .9], [.7, .86]]].forEach(L => { suave(y, L.map(([u, v]) => U(u, v))); y.fill(); });
    borr(y, 3.5 * s, () => { [[.12, .44, .3, .52, .5, .43], [.2, .84, .4, .78, .6, .9]].forEach(([a, b, c, d, e, g]) => { const P = U(a, b), Q = U(c, d), S = U(e, g); y.strokeStyle = 'rgba(204,160,92,.5)'; y.lineWidth = 6 * s; y.beginPath(); y.moveTo(...P); y.quadraticCurveTo(...Q, ...S); y.stroke(); y.strokeStyle = 'rgba(255,255,255,.9)'; y.lineWidth = 5 * s; y.beginPath(); y.moveTo(P[0], P[1] + 7 * s); y.quadraticCurveTo(Q[0], Q[1] + 7 * s, S[0], S[1] + 7 * s); y.stroke(); }); });
  } });
  if (q.az) for (let i = 0; i < 34; i++) { const a = A[8 + Math.floor(R() * 32)]; cristal(x, a[0] + (R() - .5) * 8 * s, a[1] + (R() - .4) * 7 * s, (2 + R() * 3) * s, R); }
}
const porcion = (x, q, o) => { losa(x, q); if (q.cut != null) corte(x, q, o); };
const sombraDe = (x, q, dx = 26, dy = 10, b = 13, a = .5) => borr(x, b * (q.s || 1), () => { const P = [], c = q.cut == null ? 1e9 : q.cut + 14; for (let j = 0; j < 60; j++) { const e = borde(q, j / 60 * TAU); P.push(PR(q, e[0], Math.min(e[1], c), 0)); } x.fillStyle = `rgba(66,34,20,${a})`; pts(x, P.map(p => [p[0] + dx * (q.s || 1), p[1] + dy * (q.s || 1)])); x.fill(); });

// ================= 3 · plato de loza, canela en rama, limón y cuchara =================
function loza(x, cx, cy, rx, ry, g = 24, o = {}) {
  borr(x, 28, () => { x.fillStyle = 'rgba(2,5,24,.7)'; elip(x, cx + 28, cy + g + 34, rx, ry * 1.02); x.fill(); });
  x.fillStyle = LG(x, cx - rx, 0, cx + rx, 0, [[0, '#7E9BDD'], [.25, '#4A74CC'], [.7, '#2C4F9F'], [1, '#1B3372']]); elip(x, cx, cy + g, rx * .985, ry * .985); x.fill();
  x.fillStyle = LG(x, cx - rx, cy - ry, cx + rx * .7, cy + ry, [[0, '#FFFFFF'], [.55, '#F6F4F0'], [1, '#CFCBC8']]); elip(x, cx, cy, rx, ry); x.fill();
  const az = LG(x, cx - rx, 0, cx + rx, 0, [[0, '#5C86DC'], [.3, '#3E6BC8'], [1, '#274891']]); x.strokeStyle = az; x.lineWidth = rx * .032; elip(x, cx, cy, rx * .985, ry * .982); x.stroke(); x.lineWidth = rx * .008; elip(x, cx, cy, rx * .945, ry * .938); x.stroke(); x.lineWidth = rx * .011; elip(x, cx, cy, rx * .785, ry * .765); x.stroke();
  // cenefa pintada a mano: hojitas y puntos
  if (!o.lisa) { const R = RNG(4), N = 40; for (let i = 0; i < N; i++) { const a = i / N * TAU + .03, P = (r, d) => [cx + Math.cos(a + d) * rx * r, cy + Math.sin(a + d) * ry * r]; x.strokeStyle = hexA('#3563BF', .72 + R() * .25); x.lineWidth = rx * (.009 + R() * .003); x.beginPath(); x.moveTo(...P(.825, 0)); x.quadraticCurveTo(...P(.88, .035), ...P(.905, .012)); x.stroke(); x.beginPath(); x.moveTo(...P(.835, 0)); x.quadraticCurveTo(...P(.87, -.03), ...P(.89, -.042)); x.stroke(); x.fillStyle = '#3563BF'; const d = P(.862, TAU / N / 2); elip(x, d[0], d[1], rx * .0085, rx * .006); x.fill(); } }
  // pozo con sombra dentro y brillos
  x.fillStyle = LG(x, cx - rx * .7, cy - ry * .7, cx + rx * .6, cy + ry * .7, [[0, '#D9D6D4'], [.4, '#F1EFEC'], [1, '#FFFFFF']]); elip(x, cx, cy, rx * .765, ry * .742); x.fill(); x.fillStyle = LG(x, 0, cy - ry * .7, 0, cy + ry * .75, [[0, '#ECEAE8'], [1, '#FBFAF7']]); elip(x, cx + 3, cy + 5, rx * .75, ry * .722); x.fill();
  x.strokeStyle = 'rgba(255,255,255,.95)'; x.lineWidth = rx * .02; elip(x, cx, cy, rx * .915, ry * .91, 0, rad(150), rad(196)); x.stroke(); x.lineWidth = rx * .01; elip(x, cx, cy, rx * .915, ry * .91, 0, rad(202), rad(212)); x.stroke();
}
function canela(x, cx, cy, L, r, rot, seed) {         // rama enrollada por los dos lados
  con(x, () => { x.translate(cx, cy); borr(x, 7, () => { x.fillStyle = 'rgba(50,24,14,.5)'; x.save(); x.rotate(rot); x.beginPath(); x.roundRect(-L / 2 + 8, -r * .3 + 6, L, r * 1.9, r * .6); x.fill(); x.restore(); }); x.rotate(rot); const R = RNG(seed);
    [[-r * .62, r * .98, 0], [r * .5, r, 7]].forEach(([y, g, d]) => { const f = () => { x.beginPath(); x.moveTo(-L / 2 + d, y - g * .72); x.quadraticCurveTo(0, y - g * .8, L / 2 + d * .6, y - g * .7); x.quadraticCurveTo(L / 2 + g * .3 + d, y, L / 2 + d, y + g * .72); x.quadraticCurveTo(0, y + g * .64, -L / 2 + d, y + g * .72); x.closePath(); }; f(); x.fillStyle = LG(x, 0, y - g * .8, 0, y + g * .8, [[0, '#D8854A'], [.35, '#AE5A28'], [.75, '#7E3913'], [1, '#4E1F08']]); x.fill(); con(x, () => { f(); x.clip(); for (let i = 0; i < 26; i++) { const v = y + (R() - .5) * g * 1.4, a = -L / 2 + R() * L * .6; x.strokeStyle = i % 3 ? 'rgba(70,26,6,.4)' : 'rgba(255,190,130,.45)'; x.lineWidth = 1 + R() * 2; x.beginPath(); x.moveTo(a, v); x.quadraticCurveTo(a + L * .2, v + (R() - .5) * 5, a + L * (.2 + R() * .5), v); x.stroke(); } });
      elip(x, -L / 2 + d, y, g * .34, g * .72); x.fillStyle = '#5A260C'; x.fill(); x.strokeStyle = '#E09A60'; x.lineWidth = r * .16; x.stroke(); x.strokeStyle = '#B66A38'; x.lineWidth = r * .12; elip(x, -L / 2 + d + 1, y + g * .08, g * .15, g * .38, 0, -1, PI + 1); x.stroke(); }); });
}
function limon(x, cx, cy, s, rot) {                   // tira ancha de piel de limón: cara amarilla con poros, canto blanco y una punta que se levanta
  con(x, () => { x.translate(cx, cy); x.rotate(rot); x.scale(s, s); const ar = u => [lerp(-80, 78, u), 16 - 34 * Math.sin(u * PI * .92) * .8 + 6 * u], aw = u => 19 + 5 * Math.sin(u * 5 + 1), T = [], B = [], C = []; for (let i = 0; i <= 26; i++) { const u = i / 26, [a, b] = ar(u), w = aw(u) * Math.pow(Math.min(1, Math.min(u, 1 - u) * 9 + .45), .6); T.push([a + 9, b - w]); B.unshift([a - 9, b + w * .8]); C.unshift([a - 8, b + w * .8 + 8]); }
    borr(x, 6, () => { x.fillStyle = 'rgba(60,50,30,.45)'; pts(x, [...T, ...C].map(q => [q[0] + 12, q[1] * .8 + 14])); x.fill(); });
    pts(x, [...T, ...C]); x.fillStyle = LG(x, 0, 0, 0, 44, [[0, '#FFFBE6'], [1, '#E3D4A0']]); x.fill(); pts(x, [...T, ...B]); x.fillStyle = LG(x, -50, -36, 40, 40, [[0, '#FFF38A'], [.45, '#FBD530'], [1, '#DDA014']]); x.fill(); con(x, () => { x.clip(); const R = RNG(8); for (let i = 0; i < 150; i++) { x.fillStyle = i % 2 ? 'rgba(178,116,0,.5)' : 'rgba(255,253,200,.9)'; elip(x, -90 + R() * 180, -44 + R() * 90, 1.7, 1.3); x.fill(); } x.strokeStyle = 'rgba(255,255,255,.75)'; x.lineWidth = 5; pts(x, T.slice(4, 15).map(q => [q[0], q[1] + 9]), false); x.stroke(); });
  });
}
// cuchara de postre: cuenco centrado en (0,0) y mango hacia arriba a la derecha
const CUCH = () => tx('cuch', () => pinta(900, 620, x => { x.translate(170, 480); const m = d => { x.beginPath(); x.moveTo(82, -34 + d); x.bezierCurveTo(150, -58 + d, 220, -120 + d, 700, -424 + d); x.lineTo(716, -396 + d); x.bezierCurveTo(260, -96 + d, 170, -28 + d, 96, -6 + d); x.closePath(); };
  m(7); x.fillStyle = '#3C4660'; x.fill(); m(0); x.fillStyle = LG(x, 1, 2, 22, 36, [[0, '#FFFFFF'], [.4, '#D3DBE7'], [.75, '#9AA6BC'], [1, '#6D7892']]); x.fill(); x.strokeStyle = 'rgba(255,255,255,.95)'; x.lineWidth = 4; x.beginPath(); x.moveTo(110, -36); x.bezierCurveTo(170, -58, 240, -116, 700, -410); x.stroke();
  elip(x, 2, 9, 116, 60, -.16); x.fillStyle = LG(x, -110, 0, 110, 30, [[0, '#8793AC'], [.5, '#4A556E'], [1, '#2B344C']]); x.fill(); elip(x, 0, 0, 116, 58, -.16); x.fillStyle = LG(x, -110, -40, 100, 50, [[0, '#FFFFFF'], [.3, '#B9C4D4'], [.6, '#F4F7FB'], [1, '#7D89A2']]); x.fill(); elip(x, 1, 2, 105, 49, -.16); x.fillStyle = LG(x, -90, -40, 90, 50, [[0, '#6B7790'], [.5, '#AFBACB'], [1, '#F2F5FA']]); x.fill(); }));
// bocado: un montoncito de crema con su trozo de costra
const BOC = { cx: 230, cy: 246, s: 1, yaw: -9, W: 74, D: 52, H: 104, seed: 23, cut: 14, az: 1 };
const BOCADO = () => tx('boca', () => pinta(480, 340, x => { x.save(); borr(x, 6, () => { x.fillStyle = 'rgba(40,40,70,.45)'; elip(x, 238, 262, 98, 34); x.fill(); }); x.restore(); relieve(x, [80, 170, 320, 160], y => { suave(y, [[140, 252], [158, 232], [226, 226], [300, 228], [334, 246], [322, 272], [262, 290], [190, 286], [150, 272]]); y.fill(); }, CREMA, { r: 9, d: 7, sombra: '#CBA25E', luz: '#FFFFFF' }); porcion(x, BOC, { fl: 34, hueco: 0, th: 8 }); }));
function cuchara(x, px, py, rot = 0, t = 0, tem = 0, carga = true) { con(x, () => { x.translate(px, py); x.rotate(rot); x.drawImage(CUCH(), -170, -480); if (carga) { x.transform(1, 0, Math.sin(t * 23) * .05 * tem, 1, 0, 0); x.drawImage(BOCADO(), -232, -256); } }); }
// hilo de crema entre la porción y la cuchara
function hilo(x, x0, y0, x1, y1, k) { if (k <= 0) return; const w = 34 * k; const f = y => { y.beginPath(); y.moveTo(x0 - w * 1.5, y0 + 8); y.bezierCurveTo(x0 - w * .3, y0 - 6, lerp(x0, x1, .4) - w * .35, lerp(y0, y1, .4), x1 - w, y1); y.lineTo(x1 + w, y1); y.bezierCurveTo(lerp(x0, x1, .6) + w * .35, lerp(y0, y1, .5), x0 + w * .4, y0 - 4, x0 + w * 1.6, y0 + 10); y.closePath(); y.fill(); }; const X = Math.floor(Math.min(x0, x1) - 80), Y = Math.floor(Math.min(y0, y1) - 20); relieve(x, [X, Y, 400, 400], f, CREMA, { r: 7, d: 6, sombra: '#C79B55', luz: '#FFFFFF', as: .8 }); }

// ================= 4 · las dos composiciones =================
const TA = { cx: 535, cy: 1160, rx: 492, ry: 232 };
// A: cuatro porciones; la de delante, abierta. az: con o sin azúcar; ent: la de delante, entera
const PZ = [{ cx: 690, cy: 1068, yaw: 24, W: 172, D: 100, H: 108, seed: 3 }, { cx: 300, cy: 1128, yaw: -7, W: 182, D: 104, H: 112, seed: 5 }, { cx: 492, cy: 966, yaw: -5, W: 192, D: 104, H: 114, seed: 8 }];
const PF = { cx: 520, cy: 1190, yaw: -7, W: 152, D: 122, H: 146, seed: 11, cut: 74 };
function fondoA(x, az) { loza(x, TA.cx, TA.cy, TA.rx, TA.ry); const R = RNG(6); if (az) for (let i = 0; i < 150; i++) { const a = R() * TAU, r = .2 + R() * .5; cristal(x, TA.cx + Math.cos(a) * r * TA.rx, TA.cy + 26 + Math.sin(a) * r * TA.ry, 1.7 + R() * 2.6, R, 1, 'rgba(96,100,130,.55)'); } [PZ[0], PZ[1]].forEach(q => sombraDe(x, q)); sombraDe(x, { ...PF, cut: null }, 30, 12); losa(x, { ...PZ[0], az }); losa(x, { ...PZ[1], az });
  x.globalCompositeOperation = 'source-atop'; sombraDe(x, { ...PZ[2], cx: PZ[2].cx + 6, cy: 1010 }, 24, 26, 13, .62); x.globalCompositeOperation = 'source-over'; losa(x, { ...PZ[2], az });
  x.globalCompositeOperation = 'source-atop'; borr(x, 16, () => { x.fillStyle = 'rgba(70,28,6,.5)'; x.beginPath(); x.roundRect(PF.cx - 172, 1010, 370, 160, 30); x.fill(); }); x.globalCompositeOperation = 'source-over';
  canela(x, 245, 1300, 150, 19, -.42, 3); limon(x, 818, 1262, .95, .28); }
const fondoSA = az => tx('fondoA' + az, () => pinta(1080, 1920, x => fondoA(x, az)));
const frente = az => tx('frente' + az, () => pinta(1080, 1920, x => losa(x, { ...PF, az })));
const enteraF = az => tx('entera' + az, () => pinta(1080, 1920, x => losa(x, { ...PF, cy: 1186, D: 104, H: 122, cut: null, az, brillo: az ? 0 : .5 })));
function platoA(x, o = {}) { x.drawImage(fondoSA(1), 0, 0); x.drawImage(frente(1), 0, 0); corte(x, { ...PF, az: 1 }, { fl: 40, ...o }); }
// B: torre de dos con la de arriba partida, mirando de frente
const TB = [{ cx: 372, cy: 1190, yaw: 16, W: 236, D: 124, H: 134, seed: 14 }, { cx: 742, cy: 1150, yaw: -20, W: 210, D: 118, H: 130, seed: 17 }], TF = { cx: 552, cy: 1072, yaw: 5, W: 214, D: 130, H: 178, seed: 21, cut: 60 };
const fondoB = () => tx('fondoB', () => pinta(1080, 1920, x => { loza(x, 540, 1190, 560, 262, 27); TB.forEach(q => sombraDe(x, q, 34, 14)); losa(x, { ...TB[1], az: 1 }); losa(x, { ...TB[0], az: 1 }); x.globalCompositeOperation = 'source-atop'; sombraDe(x, { ...TF, cy: 1092, cut: null }, 20, 22, 16, .62); x.globalCompositeOperation = 'source-over'; canela(x, 760, 1336, 190, 23, -.12, 9); limon(x, 250, 1338, 1.15, -.1); }));
const torre = () => tx('torre', () => pinta(1080, 1920, x => losa(x, { ...TF, az: 1 })));
function platoB(x, o = {}) { const dy = o.dy || 0; x.drawImage(fondoB(), 0, 0); x.drawImage(torre(), 0, dy); corte(x, { ...TF, cy: TF.cy + dy, az: 1 }, { fl: 62, th: 10, hueco: 0, ...o }); }
// de cerca: la misma composición A, pintada a 1,55 para que no pierda nitidez
const ZS = 1.55, ZX = 540 - 520 * ZS, ZY = 1085 - 1130 * ZS, PC = { ...PF, s: ZS, cx: PF.cx * ZS + ZX, cy: PF.cy * ZS + ZY, az: 1 };
const fondoC = () => tx('fondoC', () => pinta(1080, 1920, x => { x.setTransform(ZS, 0, 0, ZS, ZX, ZY); fondoA(x, 1); losa(x, { ...PF, az: 1 }); }));
function platoC(x, o = {}) { x.drawImage(fondoC(), 0, 0); corte(x, PC, { fl: 44, hueco: 0, ...o }); }
