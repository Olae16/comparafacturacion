// ===== COMÚN 1 · útiles y geometría (idéntico en A y en B) =====
const PI = Math.PI, TAU = PI * 2, rad = g => g * PI / 180;
const RNG = s => { s = (s * 7919 + 13) % 2147483647; const f = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; f(); f(); return f; };
const cv = (w = 1080, h = 1920) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.lineJoin = x.lineCap = 'round'; return x; };
const pinta = (w, h, fn) => { const x = cv(w, h); fn(x); return x.canvas; };
const LG = (x, a, b, c, d, st) => { const g = x.createLinearGradient(a, b, c, d); st.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const RG = (x, a, b, r, st, a0 = a, b0 = b) => { const g = x.createRadialGradient(a0, b0, 0, a, b, r); st.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const con = (x, fn) => { x.save(); fn(x); x.restore(); };
const elip = (x, cx, cy, rx, ry, rot = 0, a = 0, b = TAU) => { x.beginPath(); x.ellipse(cx, cy, Math.max(0, rx), Math.max(0, ry), rot, a, b); };
const pts = (x, P, cerrar = true) => { x.beginPath(); P.forEach((q, i) => i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1])); if (cerrar) x.closePath(); };
const suave = (x, P) => { const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], n = P.length; x.beginPath(); let q = m(P[n - 1], P[0]); x.moveTo(q[0], q[1]); P.forEach((a, i) => { q = m(a, P[(i + 1) % n]); x.quadraticCurveTo(a[0], a[1], q[0], q[1]); }); x.closePath(); };
const irregular = (R, cx, cy, rx, ry, n, j = .35, rot = 0) => [...Array(n)].map((_, i) => { const a = i / n * TAU + (R() - .5) * 3.3 / n, r = 1 - j + R() * j * 1.6, u = Math.cos(a) * r * rx, v = Math.sin(a) * r * ry, c = Math.cos(rot), s = Math.sin(rot); return [cx + u * c - v * s, cy + u * s + v * c]; });
const elige = (R, L) => L[Math.floor(R() * L.length)];
const borr = (x, b, fn) => con(x, () => { x.filter = `blur(${b}px)`; fn(x); });
const ss = k => k * k * (3 - 2 * k), rr = (x, a, b, w, h, r) => { x.beginPath(); x.roundRect(a, b, w, h, r); };
const rgb = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16));
const hexA = (h, a) => `rgba(${rgb(h)},${a})`;
// ruido de valor, con octavas
const hs = (i, j, s) => { let n = Math.imul(i, 374761393) + Math.imul(j, 668265263) + Math.imul(s, 974634777); n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };
const ruido1 = (x, y, s) => { const i = Math.floor(x), j = Math.floor(y), a = ss(x - i), b = ss(y - j); return lerp(lerp(hs(i, j, s), hs(i + 1, j, s), a), lerp(hs(i, j + 1, s), hs(i + 1, j + 1, s), a), b); };
const ruido = (x, y, s = 1, o = 3) => { let v = 0, a = .5, f = 1, n = 0; for (let i = 0; i < o; i++) { v += a * ruido1(x * f, y * f, s + i); n += a; a *= .5; f *= 2.03; } return v / n; };
// ampollas: cúpulas repartidas en celdas irregulares; 0…1
const ampolla = (x, y, s, dens = .6) => { const i = Math.floor(x), j = Math.floor(y); let m = 0; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const q = hs(i + a, j + b, s); if (q > dens) continue; const X = i + a + .2 + .6 * hs(i + a, j + b, s + 7), Y = j + b + .2 + .6 * hs(i + a, j + b, s + 13), r = .28 + .5 * hs(i + a, j + b, s + 19), d = ((x - X) ** 2 + (y - Y) ** 2) / (r * r); if (d < 1) m += (1 - d) * (1 - d) * r * 1.5; } return Math.min(m, 1.3); };
const mota = (x, y, s, dens) => { const i = Math.floor(x), j = Math.floor(y); if (hs(i, j, s) > dens) return 0; const X = i + .3 + .4 * hs(i, j, s + 1), Y = j + .3 + .4 * hs(i, j, s + 2), r = .16 + .16 * hs(i, j, s + 3); return clamp((r - Math.hypot(x - X, y - Y)) * 8); };
const RAMPA = L => { const c = L.map(rgb), n = c.length - 1; return v => { v = clamp(v) * n; const i = Math.min(n - 1, Math.floor(v)), f = v - i, a = c[i], b = c[i + 1]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f]; }; };
// capa: dibujo guardado, en coordenadas de página (x0, y0, w, h), a Q píxeles por punto
const Q = 1.5, CACHE = {}, guarda = (k, fn) => CACHE[k] || (CACHE[k] = fn());
const capa = (k, x0, y0, w, h, fn) => guarda(k, () => { const x = cv(Math.ceil(w * Q), Math.ceil(h * Q)); x.scale(Q, Q); x.translate(-x0, -y0); fn(x); return { c: x.canvas, x0, y0, w, h }; });
const pon = (x, P, dx = 0, dy = 0) => x.drawImage(P.c, P.x0 + dx, P.y0 + dy, P.w, P.h);
const mezcla = (x, a, b, k, dx = 0, dy = 0) => { const g = x.globalAlpha; pon(x, a, dx, dy); if (k > 0) { x.globalAlpha = g * clamp(k); pon(x, b, dx, dy); x.globalAlpha = g; } };
const curva = (P, n) => { const L = [], m = P.length - 1; for (let i = 0; i <= n; i++) { const f = i / n * m, k = Math.min(m - 1, Math.floor(f)), t = f - k, g = j => P[clamp(j, 0, m)], q = [0, 1, 2].map(d => { const a = g(k - 1)[d], b = g(k)[d], c = g(k + 1)[d], e = g(k + 2)[d]; return .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - e) * t * t + (3 * b - a - 3 * c + e) * t * t * t); }); L.push(q); } return L; };
const caja = L => { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; L.forEach(([x, y, r]) => { a = Math.min(a, x - r); b = Math.min(b, y - r); c = Math.max(c, x + r); d = Math.max(d, y + r); }); return [a, b, c, d]; };
// ---- el pollo: ejes con radio (x, y, r), de tres cuartos, pechuga arriba y a la izquierda, patas a la derecha ----
const G = {
  lobulo: [[318, 962, 122], [410, 930, 150], [520, 935, 158], [640, 985, 140]],
  cuerpo: [[322, 1040, 140], [410, 1012, 172], [520, 1020, 186], [650, 1062, 160], [760, 1090, 112], [826, 1090, 62]],
  pataL: [[690, 985, 96], [780, 915, 68], [842, 862, 40]], huesoL: [842, 862, 902, 806, 17],
  pata: [[628, 1118, 128], [712, 1092, 112], [806, 1026, 70], [872, 968, 41]], hueso: [872, 968, 944, 902, 19],
  ala1: [[388, 1076, 48], [452, 1124, 52], [522, 1160, 42]], ala2: [[524, 1172, 40], [452, 1216, 38], [378, 1232, 27], [322, 1230, 15]],
  corte: { x: 306, y: 1027, rx: 98, ry: 158, rot: rad(4) },
  fuente: { x: 540, y: 1212, rx: 486, ry: 150, h: 62 },
};
// perfil de la loncha: pechuga cortada (más ancha arriba, casi recta abajo)
const perfil = (cx, cy, rx, ry, rot = 0, n = 48) => [...Array(n)].map((_, i) => { const a = i / n * TAU, c = Math.cos(a), s = Math.sin(a), u = rx * (c * (1 - .2 * s) + (s > 0 ? .16 * s * s : -.05 * s * s)), v = ry * s * (c < 0 && s > 0 ? 1 - .1 * -c : 1), k = Math.cos(rot), q = Math.sin(rot); return [cx + u * k - v * q, cy + u * q + v * k]; });
// patatas en rodajas: x, y, tamaño, giro, inclinación (alto/ancho), delante o detrás del pollo
const PAT = [[150, 1166, 60, -.2, .6, 0], [246, 1130, 56, .3, .55, 0], [706, 1120, 58, .1, .55, 0], [842, 1140, 60, -.25, .6, 0], [932, 1184, 58, .25, .62, 0], [470, 1120, 60, 0, .5, 0], [590, 1130, 60, 0, .5, 0],
  [886, 1240, 64, -.35, .62, 1], [128, 1232, 58, .35, .62, 1], [770, 1268, 66, .22, .64, 1], [236, 1284, 64, -.2, .62, 1], [640, 1288, 66, -.18, .62, 1], [366, 1300, 66, .16, .62, 1], [504, 1306, 68, -.05, .6, 1]];
const ROM = [[708, 1306, -.35, 1], [262, 1322, -.12, .8]];
const AGUA = (() => { const R = RNG(33), L = [...curva(G.cuerpo, 8), ...curva(G.pata, 6), ...curva(G.lobulo, 6).map(q => [q[0], q[1] - 60, q[2] * .5])]; return [...Array(46)].map(() => { const q = elige(R, L), a = R() * TAU, k = R() * .8; return [q[0] + Math.cos(a) * k * q[2], q[1] + Math.sin(a) * k * q[2] * .9 - 14, 5 + R() * 8]; }); })();
const HV = { x: 176, y: 880, w: 728, h: 430 };          // ventana del horno
const TAJO = { x: 690, y: 1086, w: 92, h: 34, rot: rad(-22) };
// siluetas de los utensilios: las mismas en A y en B
const TABLA = (x, d) => { x.beginPath(); x.moveTo(130, 1100 + d); x.lineTo(950, 1100 + d); x.quadraticCurveTo(976, 1100 + d, 984, 1126 + d); x.lineTo(1030, 1318 + d); x.quadraticCurveTo(1036, 1352 + d, 1000, 1352 + d); x.lineTo(80, 1352 + d); x.quadraticCurveTo(44, 1352 + d, 50, 1318 + d); x.lineTo(96, 1126 + d); x.quadraticCurveTo(104, 1100 + d, 130, 1100 + d); x.closePath(); };
const HOJA = [[-165, -90], [-90, -132], [10, -112], [110, -136], [168, -70], [150, 20], [170, 96], [90, 128], [0, 112], [-96, 132], [-164, 84], [-146, 0]];
const UNTO = [[440, 884, 118, 24, -.1], [600, 896, 46, 16, .3], [420, 822, 104, 22, -.12], [640, 1030, 96, 22, -.18], [796, 978, 50, 13, -.72], [430, 1082, 44, 13, .62], [500, 970, 40, 12, .1], [300, 980, 26, 40, .1]];
const SALERO = x => { x.beginPath(); x.moveTo(-42, 0); x.lineTo(42, 0); x.lineTo(58, 160); x.quadraticCurveTo(58, 172, 44, 172); x.lineTo(-44, 172); x.quadraticCurveTo(-58, 172, -58, 160); x.closePath(); }, TAPA = x => { x.beginPath(); x.moveTo(-46, 4); x.quadraticCurveTo(-44, -52, 0, -54); x.quadraticCurveTo(44, -52, 46, 4); x.closePath(); };
const BOTELLA = x => { x.beginPath(); x.moveTo(-17, 10); x.lineTo(17, 10); x.lineTo(20, 120); x.quadraticCurveTo(66, 150, 66, 210); x.lineTo(66, 350); x.quadraticCurveTo(66, 374, 44, 374); x.lineTo(-44, 374); x.quadraticCurveTo(-66, 374, -66, 350); x.lineTo(-66, 210); x.quadraticCurveTo(-66, 150, -20, 120); x.closePath(); };
const ARISTAS = [[74, 574, 180, 640], [1006, 574, 900, 640], [180, 640, 180, 1090], [900, 640, 900, 1090], [180, 1090, 74, 1240], [900, 1090, 1006, 1240]];
const RESIS = x => { x.beginPath(); x.moveTo(150, 640); x.lineTo(900, 640); x.arc(900, 664, 24, -PI / 2, PI / 2); x.lineTo(190, 688); };
const LENTE = (x, w, h) => { x.beginPath(); x.moveTo(-w, 0); x.bezierCurveTo(-w * .5, -h * 1.2, w * .5, -h * 1.25, w, 0); x.bezierCurveTo(w * .5, h * 1.25, -w * .5, h * 1.2, -w, 0); x.closePath(); };
const cifra = (x, txt, X, Y, tam, col) => { x.font = `800 ${tam}px Inter`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = col; x.fillText(txt, X, Y); };
