// Sopa de ajo (n31, «así no, así sí» + seguir), versión en DIBUJO: todo se pinta en canvas 2D; ninguna imagen externa. Se genera con montar.sh a partir de src/.
// ================= 1 · útiles de dibujo (coordenadas de página 1080×1920). Luz: arriba a la izquierda =================
const PI = Math.PI, TAU = PI * 2, rad = g => g * PI / 180;
const RNG = s => { s = (s * 7919 + 13) % 2147483647; const f = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; f(); f(); return f; };
const cv = (w = 1080, h = 1920) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.lineJoin = x.lineCap = 'round'; return x; };
const LG = (x, a, b, c, d, st) => { const g = x.createLinearGradient(a, b, c, d); st.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const RG = (x, a, b, r, st, a0 = a, b0 = b, r0 = 0) => { const g = x.createRadialGradient(a0, b0, r0, a, b, r); st.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const con = (x, fn) => { x.save(); fn(x); x.restore(); };
const elip = (x, cx, cy, rx, ry, rot = 0, a = 0, b = TAU) => { x.beginPath(); x.ellipse(cx, cy, Math.max(0, rx), Math.max(0, ry), rot, a, b); };
const pts = (x, P, cerrar = true) => { x.beginPath(); P.forEach((q, i) => i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1])); if (cerrar) x.closePath(); };
const suave = (x, P) => { const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], n = P.length; x.beginPath(); let q = m(P[n - 1], P[0]); x.moveTo(q[0], q[1]); P.forEach((a, i) => { q = m(a, P[(i + 1) % n]); x.quadraticCurveTo(a[0], a[1], q[0], q[1]); }); x.closePath(); };
const irregular = (R, cx, cy, rx, ry, n, j = .35, rot = 0) => [...Array(n)].map((_, i) => { const a = i / n * TAU + (R() - .5) * 2 / n, r = 1 - j + R() * j * 1.6, u = Math.cos(a) * r * rx, v = Math.sin(a) * r * ry, c = Math.cos(rot), s = Math.sin(rot); return [cx + u * c - v * s, cy + u * s + v * c]; });
const elige = (R, L) => L[Math.floor(R() * L.length)];
let ZB = 1;                                        // el desenfoque no escala con la cámara: se corrige aquí
const borr = (x, b, fn) => con(x, () => { x.filter = `blur(${b * ZB}px)`; fn(x); });
const mez = (a, b, k) => hexMix(a, b, clamp(k));

// ================= 2 · cazuela de barro =================
const G = { cx: 540, cy: 982, rx: 438, ry: 256, g: 27, bot: 1396 };
const nivel = L => ({ cx: G.cx, cy: G.cy + lerp(132, 36, L), rx: lerp(322, 398, L), ry: lerp(178, 226, L) });
const boca = x => { x.beginPath(); x.moveTo(-3000, -3000); x.lineTo(4000, -3000); x.lineTo(4000, G.cy); x.lineTo(G.cx + G.rx - G.g, G.cy); x.ellipse(G.cx, G.cy, G.rx - G.g, G.ry - G.g * .62, 0, 0, PI); x.lineTo(-3000, G.cy); x.closePath(); };
const enBoca = (x, fn) => con(x, () => { boca(x); x.clip(); fn(x); });
function asa(x, d) {                               // d = −1 izquierda, 1 derecha
  x.save(); x.translate(0, 18); const f = (o = 0) => { x.beginPath(); x.moveTo(G.cx + d * 420, 992 + o); x.bezierCurveTo(G.cx + d * 500, 968 + o, G.cx + d * 520, 1010 + o, G.cx + d * 510, 1050 + o); x.bezierCurveTo(G.cx + d * 500, 1096 + o, G.cx + d * 450, 1104 + o, G.cx + d * 404, 1100 + o); };
  x.strokeStyle = '#4E1B0A'; x.lineWidth = 45; f(3); x.stroke();
  x.strokeStyle = LG(x, 0, 965, 0, 1115, d < 0 ? [[0, '#E68B52'], [.5, '#C2602E'], [1, '#6E280F']] : [[0, '#C96A38'], [.5, '#98431D'], [1, '#54200C']]); x.lineWidth = 39; f(); x.stroke();
  x.strokeStyle = d < 0 ? 'rgba(255,214,170,.8)' : 'rgba(255,196,146,.5)'; x.lineWidth = 7; x.beginPath(); x.moveTo(G.cx + d * 436, 978); x.bezierCurveTo(G.cx + d * 486, 966, G.cx + d * 506, 996, G.cx + d * 508, 1028); x.stroke();
x.restore();
}
function sombraMesa(x) {
  borr(x, 34, () => { x.fillStyle = 'rgba(3,6,28,.62)'; elip(x, 585, 1352, 440, 92); x.fill(); });
  borr(x, 12, () => { x.fillStyle = 'rgba(2,3,18,.8)'; elip(x, 556, 1374, 268, 34); x.fill(); });
}
function cazuelaAtras(x) {
  sombraMesa(x); asa(x, -1); asa(x, 1);
  x.fillStyle = LG(x, 100, 0, 980, 0, [[0, '#D77B45'], [.5, '#B9592A'], [1, '#7F3514']]); elip(x, G.cx, G.cy, G.rx, G.ry); x.fill();
  const ix = G.rx - G.g, iy = G.ry - G.g * .62;
  con(x, () => {
    elip(x, G.cx, G.cy, ix, iy); x.clip();
    x.fillStyle = LG(x, G.cx - ix, 0, G.cx + ix, 0, [[0, '#45160A'], [.3, '#7C2F13'], [.62, '#B4531F'], [.86, '#C9672B'], [1, '#8E3E18']]); x.fillRect(0, 700, 1080, 600);
    x.fillStyle = LG(x, 0, G.cy - iy, 0, G.cy + 150, [[0, 'rgba(255,170,96,.2)'], [.25, 'rgba(60,16,4,0)'], [1, 'rgba(46,12,4,.72)']]); x.fillRect(0, 700, 1080, 600);
    const R = RNG(4);
    for (let i = 0; i < 9; i++) { const k = i / 9; x.strokeStyle = i % 2 ? 'rgba(255,186,120,.13)' : 'rgba(52,14,4,.24)'; x.lineWidth = 3 + R() * 4; elip(x, G.cx, G.cy + 14 + k * 130, ix * (1 - k * .2), iy * (1 - k * .2)); x.stroke(); }
    for (let i = 0; i < 190; i++) { x.fillStyle = R() < .6 ? 'rgba(54,16,5,.3)' : 'rgba(255,190,130,.22)'; elip(x, R() * 1080, 740 + R() * 260, 1 + R() * 4, 1 + R() * 2.4); x.fill(); }
    borr(x, 5, () => { x.strokeStyle = 'rgba(255,226,190,.62)'; x.lineWidth = 15; elip(x, G.cx, G.cy + 30, ix - 24, iy - 10, 0, -1.02, -.66); x.stroke(); x.lineWidth = 8; elip(x, G.cx, G.cy + 32, ix - 24, iy - 8, 0, -.56, -.44); x.stroke(); x.strokeStyle = 'rgba(255,206,160,.3)'; x.lineWidth = 12; elip(x, G.cx, G.cy + 30, ix - 16, iy - 8, 0, -2.5, -2.1); x.stroke(); });
  });
  x.strokeStyle = 'rgba(56,16,4,.8)'; x.lineWidth = 5; elip(x, G.cx, G.cy, ix, iy, 0, PI, TAU); x.stroke();
  x.strokeStyle = 'rgba(255,220,180,.85)'; x.lineWidth = 6; elip(x, G.cx, G.cy, G.rx - 9, G.ry - 6, 0, PI * 1.03, PI * 1.6); x.stroke(); x.strokeStyle = 'rgba(255,206,160,.45)'; x.lineWidth = 4; elip(x, G.cx, G.cy, G.rx - 9, G.ry - 6, 0, PI * 1.64, PI * 1.9); x.stroke();
}
function cazuelaDelante(x) {
  const R = RNG(12), f = () => { x.beginPath(); x.moveTo(G.cx - G.rx, G.cy); x.bezierCurveTo(G.cx - G.rx - 2, 1180, G.cx - 330, 1345, G.cx - 215, G.bot - 14); x.quadraticCurveTo(G.cx, G.bot + 26, G.cx + 215, G.bot - 14); x.bezierCurveTo(G.cx + 330, 1345, G.cx + G.rx + 2, 1180, G.cx + G.rx, G.cy); x.ellipse(G.cx, G.cy, G.rx, G.ry, 0, 0, PI); x.closePath(); };
  con(x, () => {
    f(); x.clip();
    x.fillStyle = LG(x, 110, 0, 975, 0, [[0, '#B55A2C'], [.16, '#E58D53'], [.38, '#D37440'], [.68, '#A44B21'], [1, '#5A210C']]); x.fillRect(0, 900, 1080, 600);
    x.fillStyle = LG(x, 0, 1130, 0, G.bot, [[0, 'rgba(70,20,6,0)'], [.6, 'rgba(70,20,6,.18)'], [1, 'rgba(40,10,6,.72)']]); x.fillRect(0, 900, 1080, 600);
    for (let i = 0; i < 12; i++) { const q = .14 + i * .07, u = 1 - q, bx = u * u * u * G.rx + 3 * u * u * q * (G.rx + 2) + 3 * u * q * q * 330 + q * q * q * 215, by = u * u * u * G.cy + 3 * u * u * q * 1180 + 3 * u * q * q * 1345 + q * q * q * (G.bot - 14); x.strokeStyle = i % 2 ? 'rgba(255,206,160,.2)' : 'rgba(80,24,6,.2)'; x.lineWidth = 2 + R() * 4; elip(x, G.cx, by, bx, lerp(G.ry, 32, q ** .8), 0, .02, PI - .02); x.stroke(); }
    for (let i = 0; i < 620; i++) { x.fillStyle = R() < .55 ? 'rgba(84,26,8,.26)' : 'rgba(255,214,170,.24)'; elip(x, 90 + R() * 900, 1040 + R() * 350, .8 + R() * 3.4, .8 + R() * 2.2, R()); x.fill(); }
    // vidriado que chorrea desde el borde
    const dr = (d, col) => { x.fillStyle = col; x.beginPath(); const n = 19, Q = RNG(77), H = [...Array(n + 1)].map(() => 20 + Q() * Q() * 40); x.ellipse(G.cx, G.cy, G.rx + 4, G.ry + 4, 0, 0, PI); for (let i = 0; i < n; i++) { const a0 = PI - i / n * PI, a1 = PI - (i + 1) / n * PI, am = (a0 + a1) / 2, P = (a, h) => [G.cx + (G.rx + 4) * Math.cos(a), G.cy + (G.ry + 2) * Math.sin(a) + h + d], h0 = 18, A = P(a0, h0), B = P(a1, h0), M = P(am, H[i]); x.lineTo(A[0], A[1]); x.bezierCurveTo(A[0] + (M[0] - A[0]) * .5, A[1], M[0] - (B[0] - A[0]) * .42, M[1], M[0], M[1]); x.bezierCurveTo(M[0] + (B[0] - A[0]) * .42, M[1], B[0] - (B[0] - M[0]) * .5, B[1], B[0], B[1]); } x.closePath(); x.fill(); };
    dr(5, 'rgba(60,18,5,.4)'); dr(0, LG(x, 110, 0, 975, 0, [[0, '#8A3513'], [.2, '#B9521F'], [.5, '#8F3812'], [1, '#451508']]));
    borr(x, 9, () => { x.strokeStyle = 'rgba(255,224,186,.62)'; x.lineWidth = 20; x.beginPath(); x.moveTo(160, 1136); x.bezierCurveTo(186, 1212, 236, 1284, 300, 1328); x.stroke(); });
    borr(x, 14, () => { x.strokeStyle = 'rgba(96,116,214,.34)'; x.lineWidth = 20; x.beginPath(); x.moveTo(958, 1070); x.bezierCurveTo(930, 1200, 850, 1310, 770, 1356); x.stroke(); });
  });
  // labio
  const ix = G.rx - G.g, iy = G.ry - G.g * .62;
  x.beginPath(); x.ellipse(G.cx, G.cy, G.rx, G.ry, 0, 0, PI); x.ellipse(G.cx, G.cy, ix, iy, 0, PI, 0, true); x.closePath(); x.fillStyle = LG(x, 100, 0, 980, 0, [[0, '#E08A50'], [.3, '#CB6B34'], [.65, '#A94E20'], [1, '#74300F']]); x.fill();
  x.strokeStyle = 'rgba(60,18,5,.6)'; x.lineWidth = 4; elip(x, G.cx, G.cy, ix, iy, 0, 0, PI); x.stroke(); x.strokeStyle = 'rgba(56,16,4,.45)'; x.lineWidth = 5; elip(x, G.cx, G.cy + 2, G.rx, G.ry, 0, .05, PI - .05); x.stroke();
  x.strokeStyle = 'rgba(255,232,200,.95)'; x.lineWidth = 7; elip(x, G.cx, G.cy, G.rx - 13, G.ry - 9, 0, PI * .6, PI * .9); x.stroke(); x.lineWidth = 4.5; x.strokeStyle = 'rgba(255,222,184,.6)'; elip(x, G.cx, G.cy, G.rx - 13, G.ry - 9, 0, PI * .3, PI * .55); x.stroke(); elip(x, G.cx, G.cy, G.rx - 13, G.ry - 9, 0, PI * .1, PI * .17); x.stroke();
}

// ================= 3 · líquidos =================
const CALDO = { c: ['#E07A26', '#C24E14', '#7E2607'], ojo: '#FFB23E', mota: '#6E1604' }, ACEITE = { c: ['#F6C64A', '#DE9A22', '#96560E'], ojo: '#FFE79A', mota: null };
const mezLiq = (a, b, k) => ({ c: a.c.map((c, i) => mez(c, b.c[i], k)), ojo: mez(a.ojo, b.ojo, k), mota: b.mota, km: k });
function liquido(x, S, M, t, o = {}) {
  con(x, () => {
    elip(x, S.cx, S.cy, S.rx, S.ry); x.clip();
    con(x, () => { x.translate(S.cx, S.cy); x.scale(1, S.ry / S.rx); x.fillStyle = RG(x, 0, 0, S.rx, [[0, M.c[0]], [.55, M.c[1]], [1, M.c[2]]], S.rx * .18, S.rx * .12); x.fillRect(-S.rx, -S.rx, S.rx * 2, S.rx * 2); });
    // sombra de la pared (la luz viene de la izquierda) y luz del fondo
    borr(x, 16, () => { x.strokeStyle = 'rgba(48,10,2,.6)'; x.lineWidth = 44; elip(x, S.cx, S.cy, S.rx, S.ry, 0, PI * .86, PI * 1.62); x.stroke(); });
    const R = RNG(o.seed || 8);
    if (M.mota) for (let i = 0; i < 230; i++) { const a = R() * TAU, r = Math.sqrt(R()); x.fillStyle = R() < .7 ? `rgba(98,20,4,${.5 * (M.km ?? 1)})` : `rgba(255,150,60,${.55 * (M.km ?? 1)})`; elip(x, S.cx + Math.cos(a) * r * S.rx, S.cy + Math.sin(a) * r * S.ry, 1 + R() * 2.6, .8 + R() * 1.4); x.fill(); }
    // ojos de aceite
    const n = o.ojos ?? 40; for (let i = 0; i < n; i++) { const a = R() * TAU + Math.sin(t * .5 + i) * .03, r = Math.sqrt(R()) * .95, q = 5 + R() * R() * 27, X = S.cx + Math.cos(a) * r * S.rx + Math.sin(t * .8 + i * 2) * 4, Y = S.cy + Math.sin(a) * r * S.ry, k = .55; con(x, () => { x.globalAlpha = .8; x.fillStyle = RG(x, X, Y, q, [[0, hexA(M.ojo, .5)], [.7, hexA(M.ojo, .75)], [.92, hexA(M.ojo, .95)], [1, hexA(M.ojo, 0)]]); x.translate(X, Y); x.scale(1, k); x.translate(-X, -Y); elip(x, X, Y, q, q); x.fill(); x.strokeStyle = 'rgba(110,34,4,.55)'; x.lineWidth = 1.6; x.stroke(); x.strokeStyle = 'rgba(255,250,225,.95)'; x.lineWidth = Math.max(1.4, q * .13); elip(x, X, Y, q * .7, q * .7, 0, PI * 1.05, PI * 1.5); x.stroke(); }); }
    // reflejos anchos con forma
    borr(x, 5, () => { const w = Math.sin(t * 1.3) * 5; x.strokeStyle = 'rgba(255,236,200,.5)'; x.lineWidth = 11; elip(x, S.cx + w, S.cy, S.rx * .86, S.ry * .84, 0, PI * .56, PI * .74); x.stroke(); x.lineWidth = 7; elip(x, S.cx - w, S.cy, S.rx * .78, S.ry * .74, 0, PI * .1, PI * .22); x.stroke(); });
  });
  x.strokeStyle = 'rgba(255,196,110,.75)'; x.lineWidth = 3.5; elip(x, S.cx, S.cy, S.rx - 1, S.ry - 1, 0, -.25, PI + .1); x.stroke();
}
const hexA = (h, a) => `rgba(${[1, 3, 5].map(i => parseInt(h.substr(i, 2), 16)).join(',')},${a})`;

// ================= 4 · pan de hogaza: corteza gruesa, miga abierta y caldo que sube por ella =================
// face: medidas w×h, rot (grados), k (achatado); e = vector de grosor; moja 0–1; linea = y del caldo; mcol = color de lo que lo empapa
function pan(x, o) {
  const { cx, cy, w, h, k = .7, rot = 0, e = [0, 30], seed = 1, forma = 'media', moja = .5, linea = null, mcol = '#DE6A20' } = o, R = RNG(seed), c = Math.cos(rad(rot)), s = Math.sin(rad(rot));
  const M = (u, v) => [cx + u * c - v * s, cy + (u * s + v * c) * k], P = [], nA = 26, nB = 15, f0 = forma === 'media' ? 0 : .22, f1_ = forma === 'media' ? 1 : .8;
  for (let i = 0; i <= nA; i++) { const a = PI * (1 + lerp(f0, f1_, i / nA)), cc = Math.cos(a), ss_ = Math.sin(a), j = 1 + (R() - .5) * .05; P.push([Math.sign(cc) * Math.abs(cc) ** .72 * w / 2 * j, h / 2 + Math.sign(ss_) * Math.abs(ss_) ** .8 * h * j, 1]); }
  const a = P[nA], b = P[0], x1 = forma === 'media' ? a : [a[0] * .92, h / 2], x0 = forma === 'media' ? b : [b[0] * .9, h / 2 - 6]; for (let i = 0; i < nB; i++) { const u = (i + .5) / nB; P.push([lerp(x1[0], x0[0], u) + (R() - .5) * 10, lerp(x1[1], x0[1], u) + (R() - .5) * h * .13, 0]); }
  const Q = P.map(q => M(q[0], q[1])), N = P.length, lados = [];
  for (let i = 0; i < N; i++) lados.push([Q[i], Q[(i + 1) % N], P[i][2] && P[(i + 1) % N][2]]);
  const mojar = () => { if (moja <= 0) return; const Y1 = Math.max(...Q.map(q => q[1])) + Math.max(0, e[1]), Y0 = Math.min(...Q.map(q => q[1])), yy = lerp(Y1, Y0, moja); con(x, () => { x.globalCompositeOperation = 'multiply'; [[30, .35, 9], [4, .75, 5]].forEach(([d, al, bl]) => borr(x, bl, () => { x.beginPath(); x.moveTo(cx - w, Y1 + 60); for (let i = 0; i <= 40; i++) x.lineTo(cx - w + i * w / 20, yy - d + Math.sin(i * .7 + seed) * 7 + Math.sin(i * 1.7 + seed * 2) * 5); x.lineTo(cx + w, Y1 + 60); x.closePath(); x.fillStyle = LG(x, 0, yy - 20, 0, Y1, [[0, hexA(mez(mcol, '#FFC070', .6), al)], [.5, hexA(mez(mcol, '#FFA040', .35), al)], [1, hexA(mcol, Math.min(1, al * 1.3))]]); x.fill(); })); }); };
  if (!o.sinSombra) borr(x, 8, () => { x.fillStyle = 'rgba(58,12,2,.55)'; pts(x, Q.map(q => [q[0] + 14, q[1] + Math.max(0, e[1]) + 8])); x.fill(); });
  const cuerpo = () => {
    lados.sort((p, q) => (p[0][1] + p[1][1]) - (q[0][1] + q[1][1])).forEach(([a, b, cor]) => { const nx = b[1] - a[1], L = Math.hypot(nx, b[0] - a[0]) || 1, luz = clamp(.62 - nx / L * .45); const j = (R() - .5) * .16; x.fillStyle = x.strokeStyle = cor ? mez('#6A2D0D', '#CF8138', luz + j) : LG(x, 0, a[1], 0, a[1] + e[1] + 1, [[0, '#F3D9A4'], [1, '#CB935020']]); if (!cor) x.fillStyle = x.strokeStyle = mez('#C48B48', '#F2D8A2', luz + j * 1.6); x.lineWidth = 1.5; pts(x, [a, b, [b[0] + e[0], b[1] + e[1]], [a[0] + e[0], a[1] + e[1]]]); x.fill(); x.stroke(); });
    // grano y harina de la corteza; huecos en el lado roto
    con(x, () => { x.beginPath(); lados.forEach(([a, b]) => { x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.lineTo(b[0] + e[0], b[1] + e[1]); x.lineTo(a[0] + e[0], a[1] + e[1]); x.closePath(); }); x.clip(); for (let i = 0; i < 90; i++) { const q = elige(R, lados), u = R(), v = R(); x.fillStyle = q[2] ? (R() < .5 ? 'rgba(255,214,150,.38)' : 'rgba(58,22,4,.42)') : (R() < .7 ? 'rgba(150,88,34,.6)' : 'rgba(255,244,214,.7)'); elip(x, lerp(q[0][0], q[1][0], u) + e[0] * v, lerp(q[0][1], q[1][1], u) + e[1] * v, 1.5 + R() * 6, 1.2 + R() * 3.4, R()); x.fill(); } if (e[1] > 0) { x.fillStyle = LG(x, 0, cy, 0, cy + h * k / 2 + e[1], [[0, 'rgba(70,26,4,0)'], [1, 'rgba(70,26,4,.4)']]); x.fillRect(cx - w, cy - h, w * 2, h * 2 + e[1]); } mojar(); });
    // la cara de miga
    const cara = () => pts(x, Q); cara(); x.fillStyle = LG(x, cx - w * .4, cy - h * .5, cx + w * .4, cy + h * .5, [[0, '#FFF6DE'], [.5, '#FAE8C2'], [1, '#EFD09A']]); x.fill();
    con(x, () => {
      cara(); x.clip();
      con(x, () => {
        x.transform(c, s * k, -s, c * k, cx, cy);
        for (let i = 0; i < 16; i++) { x.fillStyle = R() < .6 ? 'rgba(226,166,84,.28)' : 'rgba(255,255,244,.5)'; suave(x, irregular(R, (R() - .5) * w, (R() - .5) * h, 12 + R() * 34, 8 + R() * 22, 8)); x.fill(); }
        for (let i = 0; i < 70; i++) { x.strokeStyle = R() < .5 ? 'rgba(196,136,66,.4)' : 'rgba(255,255,246,.8)'; x.lineWidth = 1 + R() * 2; const u = (R() - .5) * w, v = (R() - .5) * h, l = 8 + R() * 26, g = R() * 6; x.beginPath(); x.moveTo(u, v); x.quadraticCurveTo(u + Math.cos(g) * l * .6, v + Math.sin(g) * l * .2, u + Math.cos(g) * l, v + Math.sin(g) * l); x.stroke(); }
        const alv = (u, v, r, q, g) => { const A = irregular(R, u, v, r, r * q, 9, .42, g); x.fillStyle = 'rgba(255,253,240,.95)'; suave(x, A.map(z => [z[0] + r * .13, z[1] + r * .15])); x.fill(); suave(x, A); x.fillStyle = LG(x, u - r, v - r * q, u + r, v + r * q, [[0, '#8F5520'], [.45, '#C08A48'], [1, '#EBCB92']]); x.fill(); if (r > 12) { x.strokeStyle = 'rgba(255,240,205,.75)'; x.lineWidth = 2.2; x.beginPath(); x.moveTo(u - r * .55, v + r * .22 * q); x.quadraticCurveTo(u, v - r * .1, u + r * .55, v + r * .1 * q); x.stroke(); } };
        const hechos = []; for (let i = 0, n = 0; i < 260 && n < w * h / 1100; i++) { const u = (R() - .5) * w * .84, v = (R() - .5) * h * .84, r = 4 + R() ** 3 * w * .1; if (hechos.some(z => Math.hypot(z[0] - u, z[1] - v) < z[2] + r + 3)) continue; hechos.push([u, v, r]); alv(u, v, r, .45 + R() * .4, (R() - .5) * 2.4); n++; }
        for (let i = 0; i < w * h / 130; i++) { x.fillStyle = R() < .65 ? 'rgba(168,106,44,.5)' : 'rgba(255,255,248,.85)'; elip(x, (R() - .5) * w, (R() - .5) * h, .9 + R() * 2.2, .7 + R() * 1.6); x.fill(); }
      });
      mojar();
      // corteza en el canto de la cara: tostado que se funde con la miga
      const C = Q.slice(0, nA + 1), tr = (lw, col, b) => borr(x, b, () => { x.strokeStyle = col; x.lineWidth = lw; pts(x, C, false); x.stroke(); }); tr(w * .15, 'rgba(214,138,54,.55)', 5); tr(w * .085, '#A9571D', 1.2); tr(w * .04, '#6B2F0D', .6);
      if (moja > 0) borr(x, 2, () => { x.strokeStyle = 'rgba(255,248,220,.75)'; for (let i = 0; i < 5; i++) { const u = M((R() - .5) * w * .7, h * (.1 + R() * .32)); x.lineWidth = 3 + R() * 3; x.beginPath(); x.moveTo(u[0], u[1]); x.quadraticCurveTo(u[0] + 10, u[1] - 4, u[0] + 20 + R() * 12, u[1]); x.stroke(); } });
    });
    x.strokeStyle = 'rgba(255,214,150,.55)'; x.lineWidth = 2; pts(x, Q.slice(2, 14), false); x.stroke();
  };
  if (linea != null) { const L = i => linea + Math.sin(i * .9 + seed) * 4; con(x, () => { x.beginPath(); x.moveTo(cx - w, cy - 900); x.lineTo(cx + w, cy - 900); for (let i = 20; i >= 0; i--) x.lineTo(cx - w + i * w / 10, L(i)); x.closePath(); x.clip(); cuerpo(); }); }
  else cuerpo();
}

// ================= 5 · láminas de ajo: tono 0 crudo · .5 dorado · 1 pasado =================
function ajo(x, cx, cy, s, rot, seed, tono = .5, o = {}) {
  const R = RNG(seed), k = o.k ?? .62, an = .6 + R() * .16, cu = (R() - .5) * .3, T = [['#FFFCEE', '#F3E6C2', '#CDB27C', '#A98C55'], ['#FFF4BC', '#FFC23A', '#D9801A', '#8E4C0C'], ['#8E5426', '#5E2F12', '#3A1A0A', '#241006']], m0 = i => tono < .5 ? mez(T[0][i], T[1][i], tono * 2) : mez(T[1][i], T[2][i], tono * 2 - 1);
  const f = (d = 0) => { x.beginPath(); const Z = (u, v) => { const c = Math.cos(rot), q = Math.sin(rot); return [cx + (u * c - v * q) * s, cy + (u * q + v * c) * s * k + d]; }, L = [[1.2, cu - .28], [.78, .1 + cu], [.42, an * .98], [-.35, an * 1.12], [-1.02, an * .55], [-1, -an * .42], [-.3, -an * .58], [.5, -an * .5]]; const A = L.map(q => Z(q[0], q[1])), mm = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; let q0 = mm(A[7], A[0]); x.moveTo(q0[0], q0[1]); A.forEach((a, i) => { const q = mm(a, A[(i + 1) % 8]); x.quadraticCurveTo(a[0], a[1], q[0], q[1]); }); x.closePath(); return Z; };
  const m = i => i === 0 && tono <= .6 ? mez(m0(0), m0(1), .62 * (o.dor ?? .45) * clamp(tono * 2)) : m0(i);
  if (!o.sinSombra) { x.fillStyle = 'rgba(60,14,2,.5)'; con(x, () => { x.translate(s * .13, s * .16); f(s * .1); x.fill(); }); }
  x.fillStyle = m(3); f(s * .15); x.fill(); const Z = f(); const g = s * 1.06;
  x.fillStyle = RG(x, cx, cy, g, [[0, m(0)], [.5, mez(m(0), m(1), .22)], [.78, m(1)], [1, m(2)]], cx - s * .12, cy - s * .08); x.fill();
  con(x, () => { f(); x.clip(); const a = Z(-.4, .12), b = Z(.4, .02), c = Z(0, .26); x.strokeStyle = hexA(m(1), .55); x.lineWidth = s * .07; x.beginPath(); x.moveTo(a[0], a[1]); x.quadraticCurveTo(c[0], c[1], b[0], b[1]); x.stroke(); const r3 = RNG(seed + 9); for (let i = 0; i < 4; i++) { const q = Z(r3() < .5 ? -.8 : .5, (r3() - .5) * 1.1); x.fillStyle = hexA(m(2), .4); elip(x, q[0], q[1], s * (.05 + r3() * .1), s * (.03 + r3() * .05), r3() * 3); x.fill(); } });
  f(); x.strokeStyle = hexA(m(3), .75); x.lineWidth = Math.max(1.3, s * .045); x.stroke();
  con(x, () => { f(); x.clip(); x.strokeStyle = `rgba(255,255,244,${tono > .7 ? .55 : .95})`; x.lineWidth = s * .1; const q = Z(-.72, -.2), q1 = Z(-.3, -.52), q2 = Z(.34, -.3); x.beginPath(); x.moveTo(q[0], q[1]); x.quadraticCurveTo(q1[0], q1[1], q2[0], q2[1]); x.stroke(); });
}
function perejil(x, cx, cy, s, seed) { const R = RNG(seed); x.fillStyle = 'rgba(40,20,0,.4)'; suave(x, irregular(R, cx + 2, cy + 3, s, s * .6, 7, .5)); x.fill(); x.fillStyle = elige(R, ['#4E9A34', '#3B7F28', '#6DB548']); suave(x, irregular(R, cx, cy, s, s * .6, 7, .5)); x.fill(); x.fillStyle = 'rgba(214,246,160,.8)'; elip(x, cx - s * .2, cy - s * .16, s * .34, s * .14, -.4); x.fill(); }

// ================= 6 · huevo =================
const CL = RNG(3), BORDE = [...Array(30)].map((_, i) => 1 + (CL() - .5) * .16 + (i % 2 ? .035 : -.035));
const claraP = (cx, cy, rx, ry, q = 1) => BORDE.map((r, i) => { const a = i / 30 * TAU; return [cx + Math.cos(a) * r * rx * q, cy + Math.sin(a) * r * ry * q]; });
// c = 0 crudo y transparente · 1 cuajado
function clara(x, cx, cy, rx, ry, c = 1) {
  con(x, () => {
    borr(x, 9, () => { x.fillStyle = `rgba(70,14,2,${.25 + .4 * c})`; suave(x, claraP(cx + 10, cy + 20, rx, ry)); x.fill(); });
    x.globalAlpha = lerp(.45, 1, c); x.fillStyle = mez('#EFC07A', '#D9B791', c); suave(x, claraP(cx, cy + 13, rx, ry)); x.fill();
    suave(x, claraP(cx, cy, rx, ry)); x.fillStyle = RG(x, cx, cy, rx * 1.05, [[0, mez('#F7D08A', '#FFFFFB', c)], [.62, mez('#F6CF90', '#FFFBF1', c)], [.86, mez('#F3C486', '#F6E7D2', c)], [1, mez('#EDB070', '#F2C79C', c)]], cx - rx * .15, cy - ry * .3); x.fill();
    suave(x, claraP(cx, cy, rx, ry)); x.clip(); const R = RNG(9);
    for (let i = 0; i < 16; i++) { const a = R() * TAU, r = .52 + R() * .36, l = .25 + R() * .4; x.strokeStyle = `rgba(206,160,116,${.4 * c})`; x.lineWidth = 3 + R() * 5; x.beginPath(); x.ellipse(cx, cy + 3, rx * r, ry * r, 0, a, a + l); x.stroke(); x.strokeStyle = `rgba(255,255,255,${.95 * c})`; x.lineWidth = 3 + R() * 3; x.beginPath(); x.ellipse(cx, cy - 2, rx * r, ry * r, 0, a, a + l); x.stroke(); }
    borr(x, 7, () => { x.fillStyle = `rgba(214,176,140,${.5 * c})`; suave(x, irregular(RNG(5), cx + rx * .4, cy + ry * .5, rx * .4, ry * .26, 9)); x.fill(); });
    for (let i = 0; i < 12; i++) { const a = R() * TAU, r = .6 + R() * .3, q = 2 + R() * 5; x.strokeStyle = `rgba(200,150,104,${.55})`; x.lineWidth = 1.4; elip(x, cx + Math.cos(a) * r * rx, cy + Math.sin(a) * r * ry, q, q * .6); x.stroke(); x.fillStyle = 'rgba(255,255,255,.8)'; x.fill(); }
    x.strokeStyle = 'rgba(255,255,255,.95)'; x.lineWidth = 6; elip(x, cx, cy, rx * .84, ry * .8, 0, PI * 1.12, PI * 1.32); x.stroke();
  });
}
function yemaEntera(x, cx, cy, r, c = 1) {
  borr(x, 5, () => { x.fillStyle = 'rgba(150,84,20,.5)'; elip(x, cx + 6, cy + r * .5, r * 1.04, r * .5); x.fill(); });
  x.beginPath(); x.moveTo(cx - r, cy + r * .12); x.bezierCurveTo(cx - r, cy - r * .92, cx + r, cy - r * .92, cx + r, cy + r * .12); x.bezierCurveTo(cx + r, cy + r * .72, cx - r, cy + r * .72, cx - r, cy + r * .12); x.closePath();
  x.fillStyle = RG(x, cx, cy, r * 1.15, [[0, '#FFE37A'], [.35, '#FFC02E'], [.75, '#F58E0C'], [1, '#C75A04']], cx - r * .32, cy - r * .38); x.fill(); x.strokeStyle = 'rgba(176,72,2,.55)'; x.lineWidth = 2.4; x.stroke();
  x.fillStyle = 'rgba(255,255,248,.96)'; elip(x, cx - r * .38, cy - r * .32, r * .25, r * .13, -.5); x.fill(); elip(x, cx - r * .06, cy - r * .5, r * .07, r * .045, 0); x.fill();
  borr(x, 3, () => { x.strokeStyle = 'rgba(255,214,110,.85)'; x.lineWidth = r * .1; elip(x, cx, cy + r * .06, r * .74, r * .42, 0, .3, 1.5); x.stroke(); });
}
// yema que corre: cadena de gotas a lo largo de una curva (sombra, cuerpo, luz y brillo)
function corre(x, C, k, w0, w1, bulbo = 1.35, ay = .72) {
  const n = 46, B = u => { const a = 1 - u; return [a * a * a * C[0][0] + 3 * a * a * u * C[1][0] + 3 * a * u * u * C[2][0] + u * u * u * C[3][0], a * a * a * C[0][1] + 3 * a * a * u * C[1][1] + 3 * a * u * u * C[2][1] + u * u * u * C[3][1]]; }, W = u => { const q = u / Math.max(.01, k); return lerp(w0, w1, u) * (q > .78 ? lerp(1, bulbo, Math.sin((q - .78) / .22 * PI / 2)) : 1) * (1 + .07 * Math.sin(u * 17)); };
  const pasa = (dx, dy, m, col) => { x.fillStyle = col; x.beginPath(); for (let i = 0; i <= n; i++) { const u = i / n * k, q = B(u), r = W(u) * m; x.moveTo(q[0] + dx + r, q[1] + dy); x.ellipse(q[0] + dx, q[1] + dy, r, r * ay, 0, 0, TAU); } x.fill(); };
  borr(x, 5, () => pasa(8, 13, 1, 'rgba(110,40,4,.85)')); pasa(0, 7, 1, '#C96206'); pasa(0, 0, 1, '#F79A12'); borr(x, 3, () => pasa(-3, -3, .66, '#FFC02E')); borr(x, 3, () => pasa(-5, -6, .3, '#FFE27A'));
  const q = B(k), r = W(k); x.fillStyle = 'rgba(255,255,246,.95)'; elip(x, q[0] - r * .3, q[1] - r * .26, r * .26, r * .12, -.4); x.fill(); const q2 = B(k * .45), r2 = W(k * .45); elip(x, q2[0] - r2 * .4, q2[1] - r2 * .2, r2 * .13, r2 * .24, .5); x.fill();
}

// ================= 7 · cuchara =================
// (0,0) = centro de la pala; mango hacia +u. l = medio largo, b = medio ancho
function cuchara(x, l, b, lm, o = {}) {
  const P = (d = 0) => { x.beginPath(); x.moveTo(-l, d); x.bezierCurveTo(-l, -b * 1.02 + d, l * .35, -b * 1.18 + d, l * .98, -b * .2 + d); x.lineTo(l * 1.1, -b * .16 + d); x.bezierCurveTo(l * 1.6, -b * .12 + d, l + lm * .4, -b * .15 + d, l + lm * .86, -b * .3 + d); x.quadraticCurveTo(l + lm, -b * .3 + d, l + lm, d); x.quadraticCurveTo(l + lm, b * .3 + d, l + lm * .86, b * .3 + d); x.bezierCurveTo(l + lm * .4, b * .15 + d, l * 1.6, b * .12 + d, l * 1.1, b * .16 + d); x.lineTo(l * .98, b * .2 + d); x.bezierCurveTo(l * .35, b * 1.18 + d, -l, b * 1.02 + d, -l, d); x.closePath(); };
  x.fillStyle = '#39424F'; P(b * .1); x.fill(); P(); x.fillStyle = LG(x, 0, -b, 0, b, [[0, '#FDFEFF'], [.4, '#C9D3DE'], [.72, '#8593A3'], [1, '#D5DCE4']]); x.fill();
  x.fillStyle = LG(x, l + lm, -b * .3, l + lm, b * .3, [[0, '#FFFFFF'], [.3, '#DCE4EC'], [.52, '#75839A'], [.72, '#AEB9C8'], [1, '#5C6879']]); con(x, () => { P(); x.clip(); x.fillRect(l * 1.02, -b, lm + 20, b * 2); });
  // cuenco: oscuro arriba, reflejo cálido del caldo abajo
  const I = m => { x.beginPath(); x.moveTo(-l * m, 0); x.bezierCurveTo(-l * m, -b * .98 * m, l * .34, -b * 1.1 * m, l * .84 * m, -b * .1); x.quadraticCurveTo(l * .9 * m, 0, l * .84 * m, b * .1); x.bezierCurveTo(l * .34, b * 1.1 * m, -l * m, b * .98 * m, -l * m, 0); x.closePath(); };
  I(.89); x.fillStyle = LG(x, -l * .3, -b, l * .1, b, [[0, '#4C586A'], [.35, '#8996A6'], [.68, '#E3E9EE'], [1, '#C8895A']]); x.fill(); con(x, () => { I(.89); x.clip(); borr(x, 4, () => { x.strokeStyle = 'rgba(255,255,255,.95)'; x.lineWidth = b * .13; x.beginPath(); x.ellipse(-l * .06, 0, l * .62, b * .58, 0, .5, 1.9); x.stroke(); x.fillStyle = 'rgba(226,120,50,.5)'; elip(x, -l * .3, b * .72, l * .5, b * .24); x.fill(); }); });
  x.strokeStyle = 'rgba(255,255,255,.95)'; x.lineWidth = b * .05; x.beginPath(); x.moveTo(l * 1.2, -b * .08); x.quadraticCurveTo(l + lm * .5, -b * .1, l + lm * .92, -b * .18); x.stroke(); P(); x.strokeStyle = 'rgba(48,58,74,.6)'; x.lineWidth = 2; x.stroke();
}

// ================= 8 · vapor =================
const HUMO = (() => { const x = cv(160, 160); x.fillStyle = RG(x, 80, 80, 80, [[0, 'rgba(255,250,240,.5)'], [.5, 'rgba(255,250,240,.17)'], [1, 'rgba(255,250,240,0)']]); x.fillRect(0, 0, 160, 160); return x.canvas; })();
function vapor(x, xs, y0, y1, t, k = 1) { xs.forEach((X, j) => { const n = 26; for (let i = 0; i < n; i++) { const u = ((i / n + t * .16 + j * .37) % 1), y = lerp(y0, y1, u), dx = Math.sin(u * 5.2 + j * 2.1 + t * .55) * (12 + 46 * u), r = 24 + 46 * u; x.globalAlpha = Math.sin(PI * u) ** .8 * .3 * k; x.drawImage(HUMO, X + dx - r, y - r * 1.25, r * 2, r * 2.5); } }); x.globalAlpha = 1; }

// ================= 9 · el plato servido =================
const S1 = nivel(1);
// panes de atrás (apoyados en la pared, se les ve la corteza por arriba) y de delante (tumbados)
const PANES = [
  { cx: 288, cy: 893, w: 218, h: 150, k: .88, rot: -13, e: [-8, -24], seed: 21, moja: .4, linea: 950 },
  { cx: 522, cy: 838, w: 236, h: 150, k: .84, rot: 3, e: [3, -26], seed: 34, moja: .36, linea: 894 },
  { cx: 772, cy: 890, w: 214, h: 146, k: .88, rot: 14, e: [9, -24], seed: 46, moja: .42, linea: 946 },
  { cx: 226, cy: 1022, w: 150, h: 128, k: .62, rot: -28, e: [0, 40], seed: 52, forma: 'c', moja: .42 },
  { cx: 838, cy: 1032, w: 164, h: 132, k: .62, rot: 34, e: [0, 40], seed: 63, forma: 'c', moja: .42 },
  { cx: 704, cy: 1068, w: 206, h: 146, k: .62, rot: -8, e: [0, 38], seed: 71, moja: .44 }];
const AJOS = [[296, 876, 42, .5, 1], [548, 822, 43, -.3, 2], [790, 872, 41, 2.6, 3], [226, 1006, 38, .9, 4], [846, 1016, 40, -.5, 5], [676, 1046, 44, .3, 6], [752, 1078, 38, 2.3, 7], [676, 958, 42, .2, 8], [600, 924, 34, 1.1, 9], [372, 962, 38, 2.8, 10], [318, 1106, 43, .5, 11], [392, 1136, 40, -.3, 12], [574, 1112, 40, .7, 13]];
const VERDE = [[260, 895], [330, 920], [500, 868], [590, 850], [745, 915], [810, 890], [600, 1140], [690, 980], [300, 1050], [400, 1160], [780, 1070], [820, 1060], [560, 960], [690, 1120], [205, 1050]];
const HU = { cx: 468, cy: 1040, rx: 168, ry: 86, yx: 448, yy: 1016, r: 62 };
// la boca de la cazuela, más abierta: las posiciones se reparten en vertical
const AB = y => 982 + (y - 960) * 1.2;
PANES.forEach(q => { q.cy = AB(q.cy); if (q.linea) { q.h *= 1.14; q.w *= 1.04; q.linea = AB(q.linea) + 6; q.cy -= 2; } else { q.w *= 1.08; q.h *= 1.14; } }); AJOS.forEach(q => { q[1] = AB(q[1]); q[2] *= 1.14; }); VERDE.forEach(q => q[1] = AB(q[1])); HU.cy = AB(HU.cy); HU.yy = AB(HU.yy) - 2; HU.ry *= 1.16; HU.rx *= 1.03; HU.r *= 1.08;
function solidos(x, o = {}) { PANES.forEach(q => { if (q.linea) { con(x, () => { x.beginPath(); x.rect(q.cx - q.w * .56, q.linea - 6, q.w * 1.12, 40); x.clip(); borr(x, 6, () => { x.fillStyle = 'rgba(70,16,2,.6)'; elip(x, q.cx + 8, q.linea, q.w * .5, 16); x.fill(); }); }); } pan(x, q); if (q.linea) { x.strokeStyle = 'rgba(255,190,96,.8)'; x.lineWidth = 3; x.beginPath(); for (let i = 1; i < 10; i++) x.lineTo(q.cx - q.w * .5 + i * q.w * .1, q.linea + Math.sin((i - .5) * .9 + q.seed) * 3); x.stroke(); } }); }
function encima(x) { AJOS.forEach(([a, b, s, r, n]) => ajo(x, a, b, s, r, n, .5)); VERDE.forEach(([a, b], i) => perejil(x, a, b, 8 + i % 3 * 2.4, i + 1)); }

// huevo roto: k = cuánto ha corrido la yema (0–1); abre = hueco que deja la cuchara
function huevoRoto(x, k, t = 0, resto = false) {
  clara(x, HU.cx, HU.cy, HU.rx, HU.ry); const { yx, yy, r } = HU;
  if (resto) { // ya servida: solo queda el charco de yema
    const C = irregular(RNG(15), yx + 6, yy + 22, 92, 42, 12, .22); borr(x, 4, () => { x.fillStyle = 'rgba(150,84,20,.4)'; suave(x, C.map(q => [q[0] + 4, q[1] + 8])); x.fill(); }); x.fillStyle = '#D9730A'; suave(x, C.map(q => [q[0], q[1] + 4])); x.fill(); suave(x, C); x.fillStyle = RG(x, yx, yy + 20, 100, [[0, '#FFC63C'], [.7, '#F99D14'], [1, '#E27C08']], yx - 24, yy + 8); x.fill();
    corre(x, [[yx + 30, yy + 34], [yx + 40, yy + 60], [yx + 26, yy + 80], [yx + 36, yy + 112]], 1, 24, 19, 1.4); x.fillStyle = 'rgba(255,255,246,.95)'; elip(x, yx - 42, yy + 10, 22, 5, -.15); x.fill(); elip(x, yx - 8, yy + 3, 6, 3); x.fill(); return; }
  borr(x, 5, () => { x.fillStyle = 'rgba(150,84,20,.5)'; elip(x, yx + 6, yy + r * .45, r * 1.15, r * .55); x.fill(); });
  const P = [[-1.06, .1], [-.95, -.44], [-.4, -.72], [.2, -.66], [.62, -.34], [.98, -.3], [1.12, .06], [.8, .42], [.2, .62], [-.6, .56]].map(([u, v]) => [yx + u * r, yy + v * r]);
  x.fillStyle = '#C96206'; suave(x, P.map(q => [q[0], q[1] + 7])); x.fill(); suave(x, P); x.fillStyle = RG(x, yx, yy, r * 1.3, [[0, '#FFD95E'], [.4, '#FFBB28'], [.8, '#F4900E'], [1, '#D06506']], yx - r * .35, yy - r * .35); x.fill();
  x.fillStyle = '#E07A08'; suave(x, [[.02, -.4], [.6, -.26], [.86, .02], [.5, .3], [.06, .22], [-.16, -.1]].map(([u, v]) => [yx + u * r, yy + v * r])); x.fill(); x.fillStyle = '#FFA81E'; suave(x, [[.08, -.24], [.56, -.14], [.74, .06], [.46, .26], [.12, .2], [-.04, -.02]].map(([u, v]) => [yx + u * r, yy + v * r])); x.fill();
  corre(x, [[yx + 22, yy + 6], [yx + 30, yy + 40], [yx + 2, yy + 66], [yx + 20 + 20 * k, yy + 116]], lerp(.3, 1, k), 28, 24, 1.5);
  x.fillStyle = 'rgba(255,255,248,.96)'; elip(x, yx - r * .48, yy - r * .34, r * .24, r * .12, -.5); x.fill(); elip(x, yx - r * .16, yy - r * .5, r * .07, r * .045); x.fill();
}
// cucharada: pala en (0,0); pan empapado, clara, yema que cae y ajo dorado. g = largo de la gota
function cucharada(x, t, g = .5) {
  const rot = rad(-27), l = 236, b = 122;
  borr(x, 20, () => { x.fillStyle = 'rgba(40,8,2,.45)'; elip(x, 40, 170, 230, 60); x.fill(); });
  con(x, () => { x.rotate(rot); cuchara(x, l, b, 900); x.fillStyle = LG(x, 0, -80, 0, 100, [[0, '#7E2607'], [.5, '#C24E14'], [1, '#F09A3C']]); x.beginPath(); x.ellipse(-20, 0, l * .86, b * .86, 0, 0, TAU); x.fill(); x.strokeStyle = 'rgba(255,214,140,.9)'; x.lineWidth = 4; x.beginPath(); x.ellipse(-20, 0, l * .82, b * .82, 0, .3, 2.6); x.stroke(); });
  con(x, () => {                                   // el contenido se hunde en la pala: recortado por el borde de delante
    x.beginPath(); x.rotate(rot); x.moveTo(-l * 1.4, 0); x.lineTo(-l * .9, 0); x.ellipse(-20, 0, l * .85, b * .84, 0, PI, 0, true); x.lineTo(900, 0); x.lineTo(900, -900); x.lineTo(-l * 1.4, -900); x.closePath(); x.rotate(-rot); x.clip();
    pan(x, { cx: 72, cy: -46, w: 250, h: 176, k: .8, rot: -20, e: [6, 62], seed: 46, moja: .46 });
    pan(x, { cx: -96, cy: 46, w: 196, h: 128, k: .72, rot: -6, e: [0, 64], seed: 34, moja: .55 }); pan(x, { cx: 66, cy: 40, w: 150, h: 100, k: .7, rot: -34, e: [0, 50], seed: 63, forma: 'c', moja: .6 });
    con(x, () => { x.translate(-58, -36); x.rotate(rad(-14)); clara(x, 0, 0, 138, 82); });
    ajo(x, 122, -70, 50, -.5, 6, .5); ajo(x, 82, 34, 44, .5, 3, .5); perejil(x, 60, -104, 13, 3); perejil(x, 158, -20, 11, 5); perejil(x, -150, 20, 12, 7); perejil(x, -20, 62, 11, 8);
  });
  const yx = -66, yy = -62, r = 74, P = [[-1.02, .1], [-.9, -.46], [-.35, -.78], [.3, -.72], [.86, -.36], [1.02, .1], [.66, .5], [0, .6], [-.7, .52]].map(([u, v]) => [yx + u * r, yy + v * r]);
  borr(x, 6, () => { x.fillStyle = 'rgba(150,84,20,.5)'; elip(x, yx + 6, yy + 38, r * 1.1, r * .5); x.fill(); }); x.fillStyle = '#C96206'; suave(x, P.map(q => [q[0], q[1] + 9])); x.fill(); suave(x, P); x.fillStyle = RG(x, yx, yy, r * 1.3, [[0, '#FFD95E'], [.4, '#FFBB28'], [.8, '#F4900E'], [1, '#D06506']], yx - r * .35, yy - r * .35); x.fill();
  const L = lerp(70, 250, g); corre(x, [[yx - 4, yy + 14], [yx - 14, yy + 80], [yx - 36, yy + 110], [yx - 34 + Math.sin(t * 3) * 3, yy + 110 + L]], 1, 31, lerp(12, 6, g), 2.5, 1);
  x.fillStyle = 'rgba(255,255,248,.96)'; elip(x, yx - r * .4, yy - r * .4, r * .26, r * .13, -.5); x.fill(); elip(x, yx - r * .05, yy - r * .56, r * .07, r * .045); x.fill();
  ajo(x, 26, -112, 48, .3, 11, .5);
}
// ================= 10 · rótulos y tiempos =================
// en los subtítulos, las cifras van con número, igual que en los rótulos
const CIF = { cuatro: '4', ocho: '8', cien: '100', dos: '2', veinte: '20' };
R.scenes.forEach(s => (s.words || []).forEach(w => { w.w = w.w.replace(/^[a-záéíóú]+/i, m => CIF[m.toLowerCase()] || m); }));
const at = (s, re, n = 0) => { const w = (s.words || []).filter(w => re.test(w.w))[n]; return w ? w.start - s.start : 1e9; };
const scn = o => R.scenes.find(s => s.illus === o);
SCENES.gancho = ({ s, add }) => { add(s.badge, 'rn', '', { instant: true }); add(md(s.title), 'c title hk', 'top:300px;padding:0 30px', { instant: true }); add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1560px', { instant: true }); };
SCENES.compara = ({ s, add }) => { add(md('El ajo: *así no, así sí*'), 'c title', 'top:262px;padding:0 20px;font-size:88px', { instant: true }); };
SCENES.cierre = ({ s, add }) => { add(md(s.title), 'c title', 'top:300px;padding:0 30px;font-size:124px', { at: .05, dy: 50 }); add(`<span>${s.chip[0]} ${s.chip[1]}</span>`, 'c sub hk', 'top:1540px', { at: Math.max(0, at(s, /^la$/i) - .1), scale: .8 }); };
// ================= 11 · fondo: noche añil, luz de lámpara a la izquierda y mesa =================
const FONDO = (() => { const x = cv(); x.fillStyle = LG(x, 0, 0, 0, 1920, [[0, '#17225C'], [.35, '#22338A'], [.56, '#1E2C78'], [.7, '#121C54'], [1, '#0B1238']]); x.fillRect(0, 0, 1080, 1920); x.fillStyle = RG(x, 380, 700, 820, [[0, 'rgba(98,124,232,.42)'], [1, 'rgba(98,124,232,0)']]); x.fillRect(0, 0, 1080, 1920); con(x, () => { x.scale(1, .3); x.fillStyle = RG(x, 470, 4560, 760, [[0, 'rgba(255,186,104,.26)'], [.5, 'rgba(150,130,190,.14)'], [1, 'rgba(90,110,220,0)']]); x.fillRect(0, 3600, 1080, 2200); }); x.canvas.className = 'v'; document.getElementById('deco').appendChild(x.canvas); return x.canvas; })();
const lienzo = box => { box.parentNode.insertBefore(box, box.parentNode.firstChild); const x = cv(); x.canvas.className = 'v'; box.appendChild(x.canvas); return x; };
// capas fijas: se pintan una vez, a la escala de la cámara (z, px, py) para que el primer plano salga nítido
const memo = {}, capa = (n, fn, z = 1, px = 0, py = 0) => { const k = n + z; if (memo[k]) return memo[k]; const x = cv(); ZB = z; x.setTransform(z, 0, 0, z, px, py); fn(x); ZB = 1; return memo[k] = x.canvas; };
const limpia = x => { x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.clearRect(0, 0, 1080, 1920); };
const pega = (x, c) => con(x, () => { x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(c, 0, 0); });
// el plato servido con la cámara (z, px, py); yema: k de lo que ha corrido, o null si está entera
function plato(x, t, { z = 1, px = 0, py = 0, k = null, cuch = null, resto = false } = {}) {
  const c = (n, f) => x.drawImage(capa(n, f, z, px, py), -px / z, -py / z, 1080 / z, 1920 / z);
  c('atras', cazuelaAtras); enBoca(x, () => { liquido(x, S1, CALDO, t); c('solidos', solidos); });
  enBoca(x, () => { if (k == null) { clara(x, HU.cx, HU.cy, HU.rx, HU.ry); yemaEntera(x, HU.yx, HU.yy, HU.r); } else huevoRoto(x, k, t, resto); c('encima', encima); });
  if (cuch) cuch(); c('delante', cazuelaDelante);
}
// ================= 12 · utensilios y piezas de los pasos =================
const spr = (k, w, h, fn) => { if (memo[k]) return memo[k]; const x = cv(w * 1.5, h * 1.5); x.scale(1.5, 1.5); fn(x); return memo[k] = x.canvas; };
const ss = k => { k = clamp(k); return k * k * (3 - 2 * k); };
const cam = (x, z, cx = 540, cy = 1080) => x.setTransform(z, 0, 0, z, cx * (1 - z), cy * (1 - z));
// trozos de pan de los pasos: [u, v] en la superficie, medidas y semilla
const TR = [[-.5, -.52, 150, 104, -16, 21, 'media'], [.04, -.66, 156, 104, 6, 34, 'media'], [.54, -.46, 146, 104, 18, 46, 'media'], [-.74, .06, 132, 104, -30, 52, 'c'], [-.18, .02, 146, 108, 10, 63, 'c'], [.36, .1, 152, 108, -8, 71, 'media'], [.8, .1, 126, 100, 32, 84, 'c'], [-.36, .5, 146, 104, -10, 95, 'media'], [.14, .56, 140, 100, 14, 107, 'c']];
const trozo = (i, m) => spr('tr' + i + m, 260, 220, y => { const q = TR[i]; pan(y, { cx: 130, cy: 92, w: q[2], h: q[3], k: .66, rot: q[4], e: [0, 36], seed: q[5], forma: q[6], moja: [0, .7, .5][m], mcol: ['#fff', '#E3A02C', '#DE6A20'][m] }); });
const pon = (x, c, X, Y, z = 1) => x.drawImage(c, X - 130 * z, Y - 110 * z, 260 * z, 220 * z);
// láminas: 8 dientes, 5 láminas de cada uno
const LA = (() => { const R2 = RNG(17), L = []; for (let i = 0; i < 1400 && L.length < 40; i++) { const a = R2() * TAU, r = Math.sqrt(R2()) * .84, u = Math.cos(a) * r, v = Math.sin(a) * r; if (v > .62 || L.some(q => Math.hypot((q[0] - u) * 1.05, (q[1] - v) * .72) < .165)) continue; L.push([u, v, 27 + R2() * 9, R2() * TAU, i % 90 + 1]); } return L; })();
const Fr = (() => { const R2 = RNG(41); return [...Array(70)].map(() => { const a = R2() * TAU, r = Math.sqrt(R2()) * .93; return [Math.cos(a) * r, Math.sin(a) * r, 3 + R2() * 7, R2(), 1.1 + R2() * 1.6]; }); })();
// burbujas: nacen, crecen y estallan
const burbujas = (x, S, t, k, n = 70, col = 'rgba(255,250,214,.95)') => { for (let i = 0; i < n; i++) { const [u, v, r, f, w] = Fr[i], q = (t * w + f) % 1, X = S.cx + u * S.rx, Y = S.cy + v * S.ry, e = r * (.4 + q) * k; x.globalAlpha = Math.min(1, k) * (q > .85 ? (1 - q) / .15 : 1); x.fillStyle = 'rgba(255,236,170,.3)'; elip(x, X, Y, e, e * .66); x.fill(); x.strokeStyle = 'rgba(120,56,8,.5)'; x.lineWidth = 1.6; x.stroke(); x.strokeStyle = col; x.lineWidth = 2; elip(x, X, Y, e * .72, e * .46, 0, PI, PI * 1.6); x.stroke(); } x.globalAlpha = 1; };
const laminas = (x, S, tono, t, o = {}) => LA.forEach((q, i) => { const c = o.cae ? o.cae(i) : 1; if (c <= 0) return; const X = S.cx + q[0] * S.rx + Math.sin(t * 1.6 + i) * 2, Y = S.cy + q[1] * S.ry + Math.cos(t * 1.9 + i * 2) * 1.6; if (c < 1) { const e = c * c; x.globalAlpha = Math.min(1, c * 4); ajo(x, X + (1 - c) * 60, lerp(690, Y, e), q[2] * 1.05, q[3] + (1 - c) * 5, q[4], tono, { sinSombra: 1, k: .8 }); x.globalAlpha = 1; } else ajo(x, X, Y, q[2], q[3], q[4], tono, { dor: 1 }); });
function madera(x, X, Y, an, largo = 400) {        // cuchara de palo: pala en (X, Y), mango hacia arriba
  borr(x, 7, () => { x.fillStyle = 'rgba(60,20,2,.45)'; elip(x, X + 16, Y + 12, 52, 24); x.fill(); });
  con(x, () => { x.translate(X, Y); x.rotate(an); const f = () => { x.beginPath(); x.moveTo(-13, -largo); x.quadraticCurveTo(0, -largo - 14, 13, -largo); x.lineTo(15, -120); x.bezierCurveTo(18, -92, 44, -74, 44, -26); x.bezierCurveTo(44, 24, -44, 24, -44, -26); x.bezierCurveTo(-44, -74, -18, -92, -15, -120); x.closePath(); };
    con(x, () => { x.translate(6, 4); f(); x.fillStyle = '#6E3D15'; x.fill(); }); f(); x.fillStyle = LG(x, -44, 0, 44, 0, [[0, '#F0C183'], [.4, '#D79A55'], [1, '#9A5E28']]); x.fill(); x.clip(); const R2 = RNG(6); for (let i = 0; i < 9; i++) { x.strokeStyle = i % 2 ? 'rgba(110,60,20,.4)' : 'rgba(255,226,170,.5)'; x.lineWidth = 1.6; const a = -40 + i * 10; x.beginPath(); x.moveTo(a * .3, -largo); x.bezierCurveTo(a * .3 + R2() * 4, -200, a, -100, a, 20); x.stroke(); }
    x.fillStyle = LG(x, -30, -70, 30, 0, [[0, '#A96A30'], [1, '#E4AC68']]); elip(x, 0, -32, 30, 35); x.fill(); x.strokeStyle = 'rgba(255,240,206,.7)'; x.lineWidth = 4; elip(x, 0, -32, 30, 35, 0, .2, 1.7); x.stroke(); x.beginPath(); x.moveTo(-8, -largo); x.lineTo(-9, -120); x.stroke(); });
}
const tapa = (x, S, X, Y, M) => { x.fillStyle = hexA(M.c[1], .62); elip(x, X, Y + 6, 58, 22); x.fill(); x.strokeStyle = hexA(M.ojo, .9); x.lineWidth = 3; elip(x, X, Y - 4, 58, 20, 0, .1, PI - .1); x.stroke(); };   // el líquido cubre la punta de la pala
// cuchara de postre de lado, con montoncito de pimentón q (0–1); gira al volcar
const PIM = ['#B3200A', '#D6340F', '#8C1606', '#EE5A22', '#C82A0C'];
function cucharita(x, X, Y, d, vuelco, q) { con(x, () => { x.translate(X, Y); x.scale(d, 1); x.rotate(rad(4 - 21 * vuelco)); if (q > .02) { const R2 = RNG(3); con(x, () => { x.beginPath(); x.moveTo(-64, 2); x.quadraticCurveTo(-30, -58 * q - 4, 0, -52 * q); x.quadraticCurveTo(36, -46 * q, 60, 2); x.closePath(); x.fillStyle = LG(x, -50, -40, 50, 0, [[0, '#EE5320'], [.5, '#C92C0C'], [1, '#8C1606']]); x.fill(); x.clip(); for (let i = 0; i < 130; i++) { x.fillStyle = elige(R2, PIM); elip(x, -64 + R2() * 128, -56 * R2(), 1.5 + R2() * 3, 1 + R2() * 2); x.fill(); } }); }
    const f = dy => { x.beginPath(); x.moveTo(-74, dy); x.bezierCurveTo(-62, 44 + dy, 44, 44 + dy, 72, 2 + dy); x.bezierCurveTo(150, -14 + dy, 220, -6 + dy, 310, -20 + dy); x.quadraticCurveTo(326, -30 + dy, 310, -36 + dy); x.bezierCurveTo(240, -22 + dy, 150, -30 + dy, 70, -8 + dy); x.lineTo(-74, -3 + dy); x.closePath(); }; f(6); x.fillStyle = '#39424F'; x.fill(); f(0); x.fillStyle = LG(x, 0, -30, 0, 40, [[0, '#FFFFFF'], [.4, '#C6D0DB'], [.75, '#7F8D9D'], [1, '#C7D0D9']]); x.fill(); x.strokeStyle = 'rgba(255,255,255,.95)'; x.lineWidth = 4; x.beginPath(); x.moveTo(-52, 14); x.quadraticCurveTo(-30, 28, 6, 28); x.stroke(); }); }
const POLVO = (() => { const R2 = RNG(23); return [...Array(420)].map((_, i) => [R2(), R2(), R2(), i % 2]); })();
function polvoPosado(x, S, k1, k2, a = 1) { POLVO.forEach(([a1, b, c, m], i) => { const k = m ? k2 : k1; if ((i % 97) / 97 > k) return; const g = a1 * TAU, r = Math.sqrt(b) * .62, X = S.cx + (m ? 60 : -70) + Math.cos(g) * r * S.rx * .82, Y = S.cy - 26 + Math.sin(g) * r * S.ry; x.globalAlpha = a * .92; x.fillStyle = PIM[i % 5]; elip(x, X, Y, 2.4 + c * 6.4, 1.6 + c * 3.4); x.fill(); }); x.globalAlpha = 1; }
function polvoCae(x, X, Y, S, t, k) { if (k <= 0) return; for (let i = 0; i < 150; i++) { const [a, b, c] = POLVO[i], q = (t * 1.9 + a) % 1, yy = lerp(Y, S.cy - 20 + (b - .5) * 120, q * q), xx = X + (b - .5) * (24 + 170 * q) + Math.sin(i) * 6; x.globalAlpha = k * .95; x.fillStyle = PIM[i % 5]; elip(x, xx, yy, 1.8 + c * 3.4, 2 + c * 4.6); x.fill(); } x.globalAlpha = k * .24; borr(x, 14, () => { x.fillStyle = '#E0451A'; x.beginPath(); x.moveTo(X - 14, Y); x.lineTo(X + 14, Y); x.lineTo(X + 110, S.cy); x.lineTo(X - 110, S.cy); x.fill(); }); x.globalAlpha = 1; }
function jarra(x, X, Y, rot) {                     // jarra de loza: el pico está a la izquierda, en (−104, −104)
  con(x, () => { x.translate(X, Y); x.rotate(rot); x.strokeStyle = '#8C8272'; x.lineWidth = 34; const as = () => { x.beginPath(); x.moveTo(84, -66); x.bezierCurveTo(176, -84, 176, 66, 78, 62); }; as(); x.stroke(); x.strokeStyle = LG(x, 0, -80, 0, 80, [[0, '#FFFBF0'], [1, '#C9BCA4']]); x.lineWidth = 27; as(); x.stroke();
    const f = () => { x.beginPath(); x.moveTo(-108, -108); x.quadraticCurveTo(-78, -92, -84, -60); x.bezierCurveTo(-118, 20, -100, 92, -66, 118); x.quadraticCurveTo(0, 134, 66, 118); x.bezierCurveTo(104, 88, 112, 10, 86, -96); x.closePath(); }; f(); x.fillStyle = LG(x, -110, 0, 110, 0, [[0, '#E9DFCB'], [.24, '#FFFDF6'], [.6, '#EFE4D0'], [1, '#A5967C']]); x.fill(); con(x, () => { x.clip(); x.strokeStyle = '#2F55A8'; x.lineWidth = 12; elip(x, 0, 48, 130, 22, 0, 0, PI); x.stroke(); x.lineWidth = 5; elip(x, 0, 70, 130, 22, 0, 0, PI); x.stroke(); borr(x, 7, () => { x.strokeStyle = '#fff'; x.lineWidth = 15; x.beginPath(); x.moveTo(-72, -40); x.quadraticCurveTo(-92, 30, -62, 88); x.stroke(); }); });
    x.beginPath(); x.moveTo(-108, -108); x.bezierCurveTo(-60, -134, 60, -128, 88, -98); x.bezierCurveTo(60, -78, -50, -76, -108, -108); x.closePath(); x.fillStyle = LG(x, -90, 0, 90, 0, [[0, '#D98A35'], [.5, '#A2551A'], [1, '#6E3710']]); x.fill(); x.strokeStyle = '#FFFDF6'; x.lineWidth = 8; x.stroke(); }); }
function chorro(x, X, Y, Y1, k, fin, t, w = 17) {
  const a = lerp(Y, Y1, fin), b = lerp(Y, Y1, k); if (b - a < 4) return; const f = (m, dx) => { x.beginPath(); x.moveTo(X - w * m + dx, a); for (let i = 0; i <= 14; i++) { const u = i / 14; x.lineTo(X - 26 * Math.sqrt(u) - w * m * (1 - .3 * u) + Math.sin(u * 9 - t * 22) * 2 + dx, lerp(a, b, u)); } for (let i = 14; i >= 0; i--) { const u = i / 14; x.lineTo(X - 26 * Math.sqrt(u) + w * m * (1 - .3 * u) + Math.sin(u * 8 - t * 20) * 2 + dx, lerp(a, b, u)); } x.closePath(); };
  f(1.12, 0); x.fillStyle = '#9A5316'; x.fill(); f(.9, -1); x.fillStyle = '#E39A3C'; x.fill(); f(.32, -5); x.fillStyle = '#FFE2A4'; x.fill();
  if (k >= 1 && fin < 1) { for (let i = 0; i < 3; i++) { const q = (t * 1.7 + i / 3) % 1; x.strokeStyle = `rgba(255,222,150,${.85 * (1 - q)})`; x.lineWidth = 4; elip(x, X - 26, Y1, 20 + 95 * q, 8 + 38 * q); x.stroke(); } for (let i = 0; i < 11; i++) { const q = (t * 2.3 + i * .37) % 1, g = i * 2.4; x.fillStyle = i % 2 ? '#F2B45A' : '#C97322'; elip(x, X - 26 + Math.cos(g) * 74 * q, Y1 + Math.sin(g) * 14 - 62 * Math.sin(PI * q), 5, 5.6); x.fill(); } } }
function cascara(x, X, Y, ab, al) {                // huevo que se abre en dos mitades
  con(x, () => { x.globalAlpha = al; for (const d of [-1, 1]) con(x, () => { x.translate(X + d * 46 * ab, Y - 10 * ab); x.rotate(d * .75 * ab); x.beginPath(); x.moveTo(0, -64); x.bezierCurveTo(d * 46, -60, d * 62, -4, d * 50, 30); x.bezierCurveTo(d * 40, 56, d * 14, 62, 0, 62); for (let i = 0; i <= 8; i++) x.lineTo((i % 2 ? 9 : -5) * d, 62 - i * 15.7); x.closePath(); x.fillStyle = RG(x, 0, 10, 86, [[0, '#F9DDBC'], [.6, '#E3AE7B'], [1, '#A9683A']], -26, -26); x.fill(); x.strokeStyle = 'rgba(110,60,26,.5)'; x.lineWidth = 2; x.stroke(); const R2 = RNG(5); for (let i = 0; i < 14; i++) { x.fillStyle = 'rgba(150,86,44,.35)'; elip(x, d * (12 + R2() * 34), -34 + R2() * 74, 1.6, 1.4); x.fill(); } if (ab > .1) { x.strokeStyle = '#FFFDF5'; x.lineWidth = 6; x.beginPath(); for (let i = 0; i <= 8; i++) x.lineTo((i % 2 ? 9 : -5) * d + d * 2, 60 - i * 15.2); x.stroke(); } }); }); }
function fogon(x, cx, cy, k, t) {                  // quemador de gas con llama azul
  borr(x, 10, () => { x.fillStyle = 'rgba(2,4,20,.7)'; elip(x, cx + 10, cy + 34, 236, 92); x.fill(); });
  x.fillStyle = LG(x, cx - 220, 0, cx + 220, 0, [[0, '#5A6275'], [.4, '#343B4C'], [1, '#181C28']]); elip(x, cx, cy + 14, 222, 92); x.fill(); x.fillStyle = LG(x, cx - 220, 0, cx + 220, 0, [[0, '#444C5E'], [1, '#20242F']]); elip(x, cx, cy, 222, 90); x.fill(); x.strokeStyle = 'rgba(180,196,226,.6)'; x.lineWidth = 3; elip(x, cx, cy, 218, 87, 0, PI * .95, PI * 1.6); x.stroke();
  x.fillStyle = '#12151D'; elip(x, cx, cy, 122, 48); x.fill(); x.fillStyle = LG(x, cx - 90, cy - 40, cx + 90, cy + 20, [[0, '#6B7488'], [1, '#262B38']]); elip(x, cx, cy - 10, 98, 37); x.fill();
  const N = 22, L = [...Array(N)].map((_, i) => i / N * TAU).sort((a, b) => Math.sin(a) - Math.sin(b)); borr(x, 16, () => { x.fillStyle = `rgba(60,130,255,${.4 * k})`; elip(x, cx, cy - 16, 158, 66); x.fill(); });
  L.forEach((a, i) => { const X = cx + Math.cos(a) * 124, Y = cy + Math.sin(a) * 49, h = (50 + 11 * Math.sin(t * 13 + i * 2.1) + 6 * Math.sin(t * 21 + i)) * k, w = 13; const f = (m, h2) => { x.beginPath(); x.moveTo(X - w * m, Y); x.bezierCurveTo(X - w * m * 1.2, Y - h2 * .5, X + Math.cos(a) * 9, Y - h2 * .7, X + Math.cos(a) * 14, Y - h2); x.bezierCurveTo(X + Math.cos(a) * 12, Y - h2 * .6, X + w * m * 1.2, Y - h2 * .4, X + w * m, Y); x.quadraticCurveTo(X, Y + 7, X - w * m, Y); x.closePath(); }; if (h < 3) return; f(1, h); x.fillStyle = LG(x, 0, Y, 0, Y - h, [[0, '#2A63F0'], [.6, '#5FA8FF'], [1, 'rgba(170,220,255,.5)']]); x.fill(); f(.45, h * .62); x.fillStyle = 'rgba(222,244,255,.95)'; x.fill(); });
  x.strokeStyle = '#0D1018'; x.lineWidth = 17; [0, 1, 2, 3].forEach(i => { const a = i * PI / 2 + .5; x.beginPath(); x.moveTo(cx + Math.cos(a) * 214, cy + Math.sin(a) * 86 - 6); x.lineTo(cx + Math.cos(a) * 84, cy + Math.sin(a) * 34 - 26); x.stroke(); }); x.strokeStyle = 'rgba(150,166,200,.55)'; x.lineWidth = 4; [0, 1, 2, 3].forEach(i => { const a = i * PI / 2 + .5; x.beginPath(); x.moveTo(cx + Math.cos(a) * 212, cy + Math.sin(a) * 86 - 11); x.lineTo(cx + Math.cos(a) * 86, cy + Math.sin(a) * 34 - 31); x.stroke(); });
}
function tabla(x, cx, cy, rx, ry) { borr(x, 18, () => { x.fillStyle = 'rgba(2,4,24,.65)'; elip(x, cx + 14, cy + 40, rx, ry); x.fill(); }); x.fillStyle = LG(x, cx - rx, 0, cx + rx, 0, [[0, '#A8672C'], [.4, '#8A4F1E'], [1, '#4E2A0E']]); elip(x, cx, cy + 26, rx, ry); x.fill(); x.fillRect(cx - rx, cy, rx * 2, 26); con(x, () => { elip(x, cx, cy, rx, ry); x.fillStyle = LG(x, cx - rx, cy - ry, cx + rx, cy + ry, [[0, '#F0C68A'], [.5, '#D99F58'], [1, '#A66A2E']]); x.fill(); x.clip(); const R2 = RNG(14); for (let i = 0; i < 22; i++) { const y = cy - ry + i * ry / 10.5; x.strokeStyle = i % 3 ? 'rgba(120,66,20,.34)' : 'rgba(255,232,186,.45)'; x.lineWidth = 2 + R2() * 4; x.beginPath(); x.moveTo(cx - rx, y); x.bezierCurveTo(cx - rx * .4, y + (R2() - .5) * 30, cx + rx * .4, y + (R2() - .5) * 30, cx + rx, y); x.stroke(); } }); x.strokeStyle = 'rgba(255,236,196,.8)'; x.lineWidth = 4; elip(x, cx, cy, rx - 2, ry - 2, 0, PI * .5, PI * 1.4); x.stroke(); }
function reloj(x, n, k, q) { if (k <= 0) return; con(x, () => { x.setTransform(1, 0, 0, 1, 0, 0); x.translate(540, 1322); const e = Math.max(.01, eBack(k) * .84); x.scale(e, e); borr(x, 10, () => { x.fillStyle = 'rgba(2,4,24,.6)'; elip(x, 4, 12, 108, 108); x.fill(); }); x.fillStyle = '#10183F'; elip(x, 0, 0, 100, 100); x.fill(); x.lineWidth = 14; x.strokeStyle = '#4A5AA8'; x.stroke(); x.strokeStyle = '#FFC65A'; x.beginPath(); x.arc(0, 0, 100, -PI / 2, -PI / 2 + TAU * clamp(q)); x.stroke(); x.textAlign = 'center'; x.fillStyle = '#FFF8EC'; x.font = '800 82px Inter'; x.fillText(n, 0, 20); x.fillStyle = '#FFC65A'; x.font = '800 32px Inter'; x.fillText('min', 0, 58); }); }
// cazuela con lo que se le ponga dentro
const conCazuela = (x, dentro, fuera) => { x.drawImage(capa('atras', cazuelaAtras), 0, 0); enBoca(x, dentro); if (fuera) fuera(); x.drawImage(capa('delante', cazuelaDelante), 0, 0); };
const S0 = nivel(0), pos = (S, u, v) => [S.cx + u * S.rx, S.cy + v * S.ry];
const flota = (S, i, t) => { const [X, Y] = pos(S, TR[i][0], TR[i][1]); return [X + Math.sin(t * 1.1 + i * 2) * 3, Y - 16 + Math.sin(t * 1.7 + i * 1.3) * 2.6]; };
const ORD = TR.map((_, i) => i).sort((a, b) => TR[a][1] - TR[b][1]);

// ================= 13 · escenas =================
ILL.gancho = box => { const x = lienzo(box); escena2(x, 0, 0, .3); return (lt, D, t) => { limpia(x); const e = box.parentNode.querySelector('.sub.hk'); if (e) e.style.visibility = lt < 1.5 ? 'visible' : 'hidden';
  if (lt < 1.5) { const q = lt / 1.5, z = 1 + .13 * eInOut(clamp(q * .5 + .06)) * 2, k = .5 + .5 * eOut(p(lt, 0, 1.45)); cam(x, z, 470, 1040); plato(x, t, { k, cuch: () => con(x, () => { x.translate(582 + 34 * ss(q), 1028 - 26 * ss(q) + Math.sin(lt * 5) * 3); x.rotate(rad(-33 - 5 * ss(q))); cuchara(x, 92, 56, 330); }) }); vapor(x, [330, 540, 740], 820, 640, t); }
  else escena2(x, t, lt - 1.5, D - 1.5); }; };
// segundo plano: la cucharada, con la cazuela detrás algo desenfocada
function escena2(x, t, u, D) {
  const F = memo.f2 || (memo.f2 = (() => { const y = cv(); y.setTransform(1.62, 0, 0, 1.62, -262, -430); plato(y, 0, { k: 1, resto: true }); const w = cv(); w.filter = 'blur(5px)'; w.drawImage(y.canvas, 0, 0); w.filter = 'none'; w.globalCompositeOperation = 'source-atop'; w.fillStyle = 'rgba(24,8,30,.26)'; w.fillRect(0, 0, 1080, 1920); return w.canvas; })());
  const z = 1 + .05 * u / 3; cam(x, z, 480, 900); x.drawImage(F, 0, 0); vapor(x, [300, 620, 830], 900, 590, t, .9);
  const s = eOut(p(u, -.25, 1.5)); con(x, () => { x.translate(500, lerp(1010, 830, s) + Math.sin(u * 2.2) * 5); x.scale(1.14, 1.14); x.rotate(Math.sin(u * 1.7) * .012); cucharada(x, t, .12 + .7 * ss(p(u, .1, 2.2))); });
}
ILL.compara = (box, o) => { box.parentNode.insertBefore(box, box.parentNode.firstChild); const s = scn(o), si = at(s, /^así/i, 1), R2 = RNG(31), L = [];
  for (let i = 0; i < 4000 && L.length < 17; i++) { const u = 40 + R2() * 906, v = 92 + R2() * 390; if (L.some(q => Math.hypot(q[0] - u, (q[1] - v) * 1.25) < 146)) continue; L.push([u, v, 66 + R2() * 14, R2() * TAU, 1 + i % 80]); } L.sort((a, b) => a[1] - b[1]);
  const Q = [['no', 396, 'Así no', 'demasiado tostado', false], ['si', 902, 'Así sí', 'dorado', true]].map(([n, y, a, b, ok]) => { const d = div('panel ' + n, null, `top:${y}px`, box), z = cv(986, 511); d.appendChild(z.canvas); div('rot', `<svg width="66" height="66" viewBox="-33 -33 66 66"><circle r="32" fill="#FFF8EC"/><path d="${ok ? 'M-15,1 L-5,12 L16,-11' : 'M-12,-12 L12,12 M12,-12 L-12,12'}" stroke="${ok ? '#1F7A45' : '#C22E1E'}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg><b>${a}</b><i>${b}</i>`, null, d); return { d, x: z, ok }; });
  return (lt, D, t) => Q.forEach(({ d, x, ok }) => { const on = p(lt, si - .15, .3), k = ok ? on : 1 - on, C = ok ? ['#FFEDB0', '#F7CE68', '#D49A34'] : ['#EFB95A', '#C98328', '#7E430E'];
    x.fillStyle = RG(x, 493, 260, 660, [[0, C[0]], [.55, C[1]], [1, C[2]]], 330, 150); x.fillRect(0, 0, 986, 511); borr(x, 10, () => { x.fillStyle = 'rgba(255,253,226,.55)'; suave(x, irregular(RNG(3), 780, 150, 130, 34, 9, .3)); x.fill(); suave(x, irregular(RNG(7), 210, 400, 110, 24, 9, .3)); x.fill(); });
    const S = { cx: 493, cy: 262, rx: 480, ry: 240 }; burbujas(x, S, t, ok ? 1.5 : 1.9, 60); const tono = ok ? lerp(.3, .52, ss(p(lt, si - .4, 1.6))) : lerp(.86, .99, ss(p(lt, 0, 1.6)));
    L.forEach((q, i) => { const X = q[0] + Math.sin(t * 1.5 + i * 2) * 4, Y = q[1] + Math.cos(t * 1.8 + i) * 3; ajo(x, X, Y, q[2], q[3] + Math.sin(t * .9 + i) * .05, q[4], tono, { k: .74, dor: .95 }); const g = RNG(q[4]); for (let j = 0; j < 5; j++) { const a = g() * TAU, e = (t * 1.6 + g()) % 1, r = (4 + g() * 6) * e; x.globalAlpha = 1 - e; x.fillStyle = 'rgba(255,248,208,.9)'; elip(x, X + Math.cos(a) * q[2] * 1.1, Y + Math.sin(a) * q[2] * .85, r, r * .8); x.fill(); x.globalAlpha = 1; } });
    d.style.transform = `scale(${(.955 + .045 * k).toFixed(4)})`; d.style.filter = `brightness(${(.7 + .3 * k).toFixed(3)})`; }); };
ILL.ajo = box => { const x = lienzo(box); return (lt, D, t) => { limpia(x); cam(x, 1 + .03 * lt / D); conCazuela(x, () => { liquido(x, S0, ACEITE, t, { ojos: 10 }); burbujas(x, S0, t, .25 + .95 * p(lt, .8, 2.4), 70); laminas(x, S0, lerp(.02, .52, ss(p(lt, 2.1, 2.6))), t, { cae: i => p(lt, (i % 8) * .3 - .32 + (i >> 3) * .035, .42) }); }); vapor(x, [400, 660], 880, 700, t, .7 * p(lt, 2, 1)); }; };
ILL.pan = box => { const x = lienzo(box); return (lt, D, t) => { limpia(x); cam(x, 1 + .03 * lt / D); const m = ss(p(lt, 1.9, 1.7)), sale = p(lt, 1.75, .4), an = (lt - 1.8) * 3.1, wx = 540 + Math.cos(an) * 150, wy = 1108 + Math.sin(an) * 44, T = i => -.18 + i * .2;
  conCazuela(x, () => { liquido(x, S0, ACEITE, t, { ojos: 10 }); burbujas(x, S0, t, 1.1, 70); laminas(x, S0, .5, t); let pala = sale <= 0; const P = () => { con(x, () => { x.globalAlpha = sale; madera(x, wx, wy + 16, .26 + Math.cos(an) * .12, 390 + (wy - 1108)); }); tapa(x, S0, wx, wy + 22, ACEITE); pala = true; };
    ORD.forEach(i => { const c = p(lt, T(i), .4); if (c <= 0) return; let [X, Y] = flota(S0, i, t); if (sale > 0) { const dx = X - wx, dy = (Y - wy) * 2, d = Math.hypot(dx, dy), e = Math.max(0, 1 - d / 190) * 34 * sale; X += dx / (d + 1) * e; Y += dy / (d + 1) * e * .4; } if (!pala && Y > wy - 10) P(); con(x, () => { x.globalAlpha = Math.min(1, c * 4); const yy = lerp(715, Y, c * c), g = p(lt, T(i) + .4, .3), b = g > 0 && g < 1 ? Math.sin(g * PI) * 6 : 0; x.translate(X, yy + b); x.rotate((1 - c) * (i % 2 ? .8 : -.8)); pon(x, trozo(i, 0), 0, 0, .8); if (m > 0) { x.globalAlpha = m; pon(x, trozo(i, 1), 0, 0, .8); } }); if (c >= 1) { const g = p(lt, T(i) + .38, .4); if (g < 1) { x.strokeStyle = `rgba(255,238,170,${1 - g})`; x.lineWidth = 4; elip(x, X, Y + 34, 60 + 50 * g, 24 + 20 * g); x.stroke(); } } }); if (!pala) P(); }); vapor(x, [400, 660], 880, 700, t, .7); }; };
ILL.pimenton = (box, o) => { const x = lienzo(box), s = scn(o), c = at(s, /^porque/i) - .1; return (lt, D, t) => { limpia(x);
  const M = mezLiq(ACEITE, CALDO, .0), dentro = (k1, k2) => () => { const kk = (k1 + k2) / 2; liquido(x, S0, { ...ACEITE, c: ACEITE.c.map((q, i) => mez(q, ['#E9852A', '#C95A16', '#7E2607'][i], kk * .75)) }, t, { ojos: 10 }); burbujas(x, S0, t, lt < c ? 1 : .55 - .4 * p(lt, c, 2), 40); laminas(x, S0, .52, t); ORD.forEach(i => { const [X, Y] = flota(S0, i, t); pon(x, trozo(i, 1), X, Y, .8); }); };
  if (lt < c) { const k = ss(p(lt, .25, .95)), sube = Math.sin(PI * k) * 46, z = .6; fogon(x, 300, 1196, lerp(1, .8, p(lt, 1.2, .5)), t); tabla(x, 742, 1216, 306, 118); x.setTransform(z, 0, 0, z, lerp(300, 742, k) - 540 * z, lerp(1172, 1212, k) - 1352 * z - sube); const S = capa('atras', cazuelaAtras); con(x, () => { x.drawImage(S, 0, 0); }); enBoca(x, dentro(0, 0)); x.drawImage(capa('delante', cazuelaDelante), 0, 0); x.setTransform(1, 0, 0, 1, 0, 0); vapor(x, [lerp(260, 700, k), lerp(350, 800, k)], 880 - sube, 720, t, .7);
    const f = p(lt, .1, .3) * (1 - p(lt, 1.35, .2)); x.globalAlpha = f; x.strokeStyle = '#FFC65A'; x.lineWidth = 13; x.beginPath(); x.moveTo(330, 800); x.quadraticCurveTo(520, 708, 700, 786); x.stroke(); x.beginPath(); x.moveTo(664, 744); x.lineTo(704, 788); x.lineTo(646, 800); x.stroke(); x.globalAlpha = 1; }
  else { const u = lt - c, n2 = at(s, /^2/) - c, a1 = .3, a2 = Math.max(a1 + 1.1, n2 - .05), k1 = ss(p(u, a1 + .2, .8)), k2 = ss(p(u, a2 + .2, .8)); cam(x, 1 + .03 * u / (D - c)); tabla(x, 540, 1330, 470, 100); conCazuela(x, () => { dentro(k1, k2)(); polvoPosado(x, S0, k1, k2); });
    [[a1, 1, -1, 400], [a2, -1, 1, 680]].forEach(([a, , d, X0], j) => { const e = eOut(p(u, a - .35, .35)), f = ss(p(u, a + 1.15, .3)), v = ss(p(u, a + .1, .3)), q = 1 - p(u, a + .2, .85), X = X0 + d * 720 * (1 - e + f), Y = 788; if (e <= 0 || f >= 1) return; polvoCae(x, X - d * 58, Y + 40, S0, t, p(u, a + .18, .12) * (1 - p(u, a + 1, .16))); cucharita(x, X, Y, d, v, q); }); } }; };
ILL.caldo = (box, o) => { const x = lienzo(box), s = scn(o), w20 = at(s, /^20/); return (lt, D, t) => { limpia(x); cam(x, 1 + .03 * lt / D); const a = .75, k = ss(p(lt, a + .2, 2.3)), S = nivel(k), M = mezLiq({ c: ['#EE9A34', '#CE6A1C', '#863208'], ojo: '#FFE79A' }, CALDO, k), rem = 1 - p(lt, a - .1, .3), an = lt * 6, wx = 540 + Math.cos(an) * 140, wy = 1108 + Math.sin(an) * 42;
  conCazuela(x, () => { liquido(x, S, M, t, { ojos: 14 + Math.round(26 * k) }); laminas(x, S, .52, t); polvoPosado(x, S0, 1, 1, .9 * (1 - p(lt, .5, .7))); const h = p(lt, 3.1, .8); burbujas(x, S, t * .8, .25 + h, 54, 'rgba(255,226,170,.95)');
    let pala = rem <= 0; const P = () => { con(x, () => { x.globalAlpha = rem; madera(x, wx, wy + 16 - 60 * (1 - rem), .26 + Math.cos(an) * .12, 390); }); x.globalAlpha = rem; tapa(x, S, wx, wy + 22, M); x.globalAlpha = 1; pala = true; };
    ORD.forEach(i => { let [X, Y] = flota(S, i, t); if (!pala && Y > wy - 10) P(); const g = 1 - .22 * ss(p(lt, 3.2, 2)); pon(x, trozo(i, 1), X, Y + 5 * k, lerp(.8, .96, k)); if (k > 0) { x.globalAlpha = k; pon(x, trozo(i, 2), X, Y + 5 * k, lerp(.8, .96, k)); x.globalAlpha = 1; } }); if (!pala) P(); });
  const e = eOut(p(lt, a - .45, .45)), f = ss(p(lt, 3.15, .4)); if (e > 0 && f < 1) { const X = 800 + 420 * (1 - e + f), v = ss(p(lt, a - .15, .35)) * (1 - ss(p(lt, 2.95, .3))), rot = rad(-8 - 40 * v), Y = 800, px = X + (-108 * Math.cos(rot) + 108 * Math.sin(rot)), py = Y + (-108 * Math.sin(rot) - 108 * Math.cos(rot)); chorro(x, px + 4, py + 6, S.cy - 6, p(lt, a + .05, .22), p(lt, 2.95, .2), t); jarra(x, X, Y, rot); }
  vapor(x, [330, 540, 740], 860, 690, t, p(lt, 2.6, .8)); reloj(x, '20', p(lt, w20 - .1, .35), eInOut(p(lt, w20 + .15, D - w20 - .7))); }; };
const HV = [[-.4, -.36, 21], [.36, -.42, 34], [-.32, .34, 46], [.42, .28, 52]], TH_ = [0, 2, 3, 6];
ILL.huevos = (box, o) => { const x = lienzo(box), s = scn(o), w4 = at(s, /^4/, 1), S = S1, T = i => .12 + i * .5; return (lt, D, t) => { limpia(x); cam(x, 1 + .03 * lt / D);
  const HP = HV.map(([u, v]) => { const [X, Y] = pos(S, u, v); return [X, Y]; });
  conCazuela(x, () => { liquido(x, S, CALDO, t); burbujas(x, S, t * .7, .8, 40, 'rgba(255,226,170,.95)'); laminas(x, S, .52, t); [[-.86, -.1, 3], [0, -.76, 1], [.86, -.06, 6], [.04, .06, 4], [.02, .72, 8]].forEach(([u, v, i]) => { const [X, Y] = pos(S, u, v); pon(x, trozo(i, 2), X + Math.sin(t + i) * 2, Y - 10 + Math.sin(t * 1.6 + i) * 2); });
    HP.forEach(([X, Y], i) => { const c = p(lt, T(i) + .3, .32), e = p(lt, T(i) + .6, .45); if (e > 0) { const cu = ss(p(lt, w4 - .3 + i * .12, D - w4 - .6)), g = eOut(e), b = Math.sin(t * 2 + i) * 1.6; clara(x, X, Y + b, 124 * lerp(.4, 1, g), 72 * lerp(.4, 1, g), cu); yemaEntera(x, X - 4, Y - 14 + b, 43); if (e < 1) { x.strokeStyle = `rgba(255,214,140,${1 - e})`; x.lineWidth = 5; elip(x, X, Y, 100 + 70 * e, 50 + 36 * e); x.stroke(); } } }); });
  HP.forEach(([X, Y], i) => { const c = p(lt, T(i) + .28, .32), ab = eOut(p(lt, T(i) + .1, .25)), al = p(lt, T(i) - .12, .12) * (1 - p(lt, T(i) + .62, .16)); if (c > 0 && c < 1) { const y = lerp(770, Y - 10, c * c); x.globalAlpha = .75; x.fillStyle = '#F6DCA6'; elip(x, X, y + 4, 40, 62); x.fill(); x.fillStyle = 'rgba(255,255,255,.7)'; elip(x, X - 18, y - 22, 7, 20); x.fill(); x.globalAlpha = 1; yemaEntera(x, X, y + 12, 37); } if (al > 0) cascara(x, X, 752, ab, al); });
  vapor(x, [330, 540, 740], 860, 690, t, p(lt, 2.4, .6)); reloj(x, '4', p(lt, w4 - .1, .35), eInOut(p(lt, w4 + .15, D - w4 - .7))); }; };
// de la madrugada a la mañana: la luna se pone, sale el sol y cambia la luz
ILL.giro = box => { const x = lienzo(box), dia = (() => { const y = cv(); y.fillStyle = LG(y, 0, 0, 0, 1920, [[0, '#4F93D2'], [.4, '#8CC4EC'], [.62, '#6FAEE0'], [.74, '#3C7DBE'], [1, '#235C9C']]); y.fillRect(0, 0, 1080, 1920); y.fillStyle = RG(y, 540, 640, 760, [[0, 'rgba(255,232,170,.75)'], [.5, 'rgba(255,232,190,.25)'], [1, 'rgba(255,232,190,0)']]); y.fillRect(0, 0, 1080, 1920); return y.canvas; })();
  return (lt, D, t) => { limpia(x); const k = eInOut(p(lt, 1.35, .8)); x.globalAlpha = k; x.drawImage(dia, 0, 0); x.globalAlpha = 1;
    const R2 = RNG(12); if (k < 1) for (let i = 0; i < 26; i++) { const X = 60 + R2() * 960, Y = 560 + R2() * 170, r = 1.6 + R2() * 2.6; x.globalAlpha = (1 - k) * (.5 + .5 * Math.sin(t * 2.4 + i * 2)); x.fillStyle = '#FFF3CF'; elip(x, X, Y, r, r); x.fill(); } x.globalAlpha = clamp(1 - k * 1.6);
    con(x, () => { x.translate(540, 640 + 60 * k); x.rotate(Math.sin(t * 2) * .06); borr(x, 18, () => { x.fillStyle = 'rgba(255,233,176,.4)'; elip(x, -4, 0, 60, 60); x.fill(); }); x.beginPath(); x.arc(0, 0, 54, rad(-70), rad(24), true); x.arc(24, -14, 43, rad(52), rad(-112)); x.closePath(); x.fillStyle = LG(x, -50, -50, 40, 50, [[0, '#FFF7DC'], [1, '#F3CF7E']]); x.fill(); x.fillStyle = 'rgba(214,166,84,.45)'; elip(x, -34, 6, 7, 7); x.fill(); elip(x, -20, 32, 5, 5); x.fill(); });
    x.globalAlpha = clamp(k * 1.6 - .6); con(x, () => { x.translate(540, 700 - 60 * k); x.rotate(lt * .25); x.strokeStyle = '#FFC52E'; x.lineWidth = 11; for (let i = 0; i < 12; i++) { x.rotate(TAU / 12); x.beginPath(); x.moveTo(0, -50); x.lineTo(0, i % 2 ? -64 : -72); x.stroke(); } x.fillStyle = RG(x, 0, 0, 40, [[0, '#FFF3A8'], [.6, '#FFD23E'], [1, '#F8A81A']], -12, -12); elip(x, 0, 0, 38, 38); x.fill(); }); x.globalAlpha = 1;
    cam(x, 1 + .045 * lt / D); plato(x, t, {}); vapor(x, [330, 540, 740], 830, 700, t, 1); }; };
ILL.cierre = box => { const x = lienzo(box); return (lt, D, t) => { limpia(x); cam(x, 1.0 + .06 * eInOut(p(lt, 0, D)), 500, 1000); const s = eInOut(p(lt, -.35, 1.7)), y = lerp(1000, 838, s) + Math.sin(lt * 2) * 5 * s;
  plato(x, t, { k: 1, resto: true }); vapor(x, [300, 560, 760], 830, 620, t, .9); con(x, () => { x.translate(486, y); x.scale(.7, .7); x.rotate(Math.sin(lt * 1.6) * .014); cucharada(x, t, .1 + .62 * ss(p(lt, .4, 2.6))); }); }; };
