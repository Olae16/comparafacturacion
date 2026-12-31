// ================= 1 · útiles de dibujo (canvas 2D, coordenadas de página 1080×1920) =================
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
// motas redondas sueltas (pimienta, pimentón tostado)
const mota = (x, y, s, dens) => { const i = Math.floor(x), j = Math.floor(y); if (hs(i, j, s) > dens) return 0; const X = i + .3 + .4 * hs(i, j, s + 1), Y = j + .3 + .4 * hs(i, j, s + 2), r = .16 + .16 * hs(i, j, s + 3); return clamp((r - Math.hypot(x - X, y - Y)) * 8); };
const RAMPA = L => { const c = L.map(rgb), n = c.length - 1; return v => { v = clamp(v) * n; const i = Math.min(n - 1, Math.floor(v)), f = v - i, a = c[i], b = c[i + 1]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f]; }; };

const CACHE = {}, sp = (k, fn) => CACHE[k] || (CACHE[k] = fn());
const curva = (P, n) => { const L = [], m = P.length - 1; for (let i = 0; i <= n; i++) { const f = i / n * m, k = Math.min(m - 1, Math.floor(f)), t = f - k, g = j => P[clamp(j, 0, m)], q = [0, 1].map(d => { const a = g(k - 1)[d], b = g(k)[d], c = g(k + 1)[d], e = g(k + 2)[d]; return .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - e) * t * t + (3 * b - a - 3 * c + e) * t * t * t); }); L.push(q); } return L; };
const linea = (x, P, w, c) => { x.strokeStyle = c; x.lineWidth = w; pts(x, P, false); x.stroke(); };

// ================= 2 · GEOMETRÍA COMPARTIDA (la misma en las dos versiones: silueta, tamaño y sitio de todo) =================
// costillar en coordenadas propias: cada costilla mide P de ancho; la carne va de y = 0 (arriba, por donde asoma el hueso) a y = L (abajo)
const Pc = 94, Lc = 352, HU = 16;
const jit = (i, s) => hs(i, s, 91) - .5;
const G = {
  arriba: (x, n) => { const i = clamp(Math.floor(x / Pc), 0, n - 1), u = (x - (i + .5) * Pc) / (Pc / 2); return 11 * Math.sqrt(Math.max(0, 1 - u * u * 1.5)) - 4 + jit(i, 3) * 9 * (1 - u * u) + (ruido1(x / 17, 1, 5) - .5) * 5; },
  abajo: (x, n) => { const i = clamp(Math.floor(x / Pc), 0, n - 1), u = (x - (i + .5) * Pc) / (Pc / 2); return Lc - 9 + 8 * Math.sqrt(Math.max(0, 1 - u * u)) + jit(i, 5) * 20 * (1 - u * u) + (ruido1(x / 19, 7, 5) - .5) * 6; },
  izq: (y, gr) => { if (gr) return 3 + (ruido1(y / 34, 3, 8) - .5) * 7; const v = clamp(y / Lc), e = Math.max(0, 1 - v * 13), f = Math.max(0, 1 - (1 - v) * 10); return 3 + 16 * e * e + 24 * f * f + (ruido1(y / 34, 3, 8) - .5) * 8 - 6 * Math.sin(v * PI); },
  der: (y, n) => { const v = clamp(y / Lc), e = Math.max(0, 1 - v * 13), f = Math.max(0, 1 - (1 - v) * 10); return n * Pc - 3 - 16 * e * e - 24 * f * f + (ruido1(y / 34, 9, 8) - .5) * 8 + 6 * Math.sin(v * PI); },
  // cara del corte (a la izquierda de las costillas sueltas)
  sube: w => w > 60 ? 5 : w * .3,
};
const contorno = (n, gr) => sp('ct' + n + !!gr, () => { const A = [], a0 = G.izq(8, gr), a1 = G.der(8, n), b0 = G.izq(Lc - 8, gr), b1 = G.der(Lc - 8, n); for (let x = a0; x <= a1; x += 4) A.push([x, G.arriba(x, n)]); for (let y = 14; y < Lc - 12; y += 8) A.push([G.der(y, n), y]); for (let x = b1; x >= b0; x -= 4) A.push([x, G.abajo(x, n)]); for (let y = Lc - 14; y > 12; y -= 8) A.push([G.izq(y, gr), y]); return A; });
// orilla de la cara del corte cuando se ve de frente (plano de cerca)
const CX = (y, w) => { const v = clamp(y / Lc), e = Math.max(0, 1 - v * 7), f = Math.max(0, 1 - (1 - v) * 6); return -w + 40 * e * e + 46 * f * f + (ruido1(y / 40, 4, 12) - .5) * 13 - 5 * Math.sin(v * PI); };
const corte = w => { const s = G.sube(w), A = []; if (w > 60) { for (let y = 2; y < Lc - 4; y += 8) A.push([4, y]); for (let k = 0; k <= 26; k++) { const y = lerp(Lc - 4, 2, k / 26); A.push([CX(y, w), y]); } return A; } for (let y = 6; y < Lc - 10; y += 8) A.push([G.izq(y) + 3, y]); A.push([G.izq(Lc - 10) + 4, Lc - 6]); for (let k = 1; k <= 6; k++) A.push([lerp(12, -w + 5, k / 6), Lc - 6 - s * k / 6 - 3 * k / 6 - Math.sin(k / 6 * PI) * -5]); for (let y = Lc - 24; y > 14; y -= 8) A.push([-w + (ruido1(y / 26, 4, 12) - .5) * 9 + 4, y - s]); for (let k = 0; k <= 6; k++) A.push([lerp(-w + 6, 14, k / 6), 6 - s + s * k / 6 - Math.sin(k / 6 * PI) * 4]); return A; };
const anchoH = y => HU + 1.6 * Math.sin(y / 60) + 3.4 * Math.exp(-y / 16) + 3 * Math.exp(-Math.abs(y - 330) / 30);   // medio ancho del hueso
const LH = 392;   // largo del hueso
const eje = i => (i + .5) * Pc + jit(i, 1) * 8;
// fuente de horno en tres cuartos
const rr4 = (x, P, r) => { const n = P.length; x.beginPath(); P.forEach((b, i) => { const a = P[(i + n - 1) % n], c = P[(i + 1) % n], u = (q, w) => { const d = Math.hypot(q[0] - w[0], q[1] - w[1]); return [w[0] + (q[0] - w[0]) / d * r, w[1] + (q[1] - w[1]) / d * r]; }, e = u(a, b), f = u(c, b); i ? x.lineTo(...e) : x.moveTo(...e); x.quadraticCurveTo(b[0], b[1], f[0], f[1]); }); x.closePath(); };
const FU = { ext: x => rr4(x, [[104, 938], [976, 938], [1046, 1300], [34, 1300]], 74), int: x => rr4(x, [[134, 958], [946, 958], [1008, 1274], [72, 1274]], 60), suelo: x => rr4(x, [[164, 1000], [916, 1000], [970, 1262], [110, 1262]], 54), cuerpo: x => { x.beginPath(); x.moveTo(49, 1226); x.bezierCurveTo(34, 1300, 60, 1398, 150, 1402); x.lineTo(930, 1402); x.bezierCurveTo(1020, 1398, 1046, 1300, 1031, 1226); x.closePath(); } };
const TAB = (x, d) => { rr4(x, [[134, 890 + d], [946, 890 + d], [1046, 1352 + d], [34, 1352 + d]], 60); };
// papel de aluminio sobre la fuente
const FOIL = x => { x.beginPath(); x.moveTo(20, 1300); x.bezierCurveTo(28, 1150, 60, 960, 96, 880); x.bezierCurveTo(130, 806, 240, 792, 540, 782); x.bezierCurveTo(840, 792, 950, 806, 984, 880); x.bezierCurveTo(1020, 960, 1052, 1150, 1060, 1300); x.quadraticCurveTo(1062, 1330, 1030, 1334); for (let i = 1; i < 40; i++) x.lineTo(1030 - i * 24.5, 1334 + (i % 2 ? 7 : -5) * (.5 + hs(i, 2, 7))); x.lineTo(50, 1334); x.quadraticCurveTo(18, 1330, 20, 1300); x.closePath(); };
const HORNO = { X: 100, Y: 668, W: 880, H: 730, vx: 160, vy: 832, vw: 760, vh: 486 };

// ================= 3 · fondo (el mismo en las dos) =================
(() => { const D = document.getElementById('deco'), x = cv(); x.fillStyle = LG(x, 0, 0, 0, 1920, [[0, '#0F4550'], [.4, '#16606B'], [.7, '#0C3A45'], [1, '#061F27']]); x.fillRect(0, 0, 1080, 1920); x.fillStyle = RG(x, 400, 720, 860, [[0, 'rgba(120,214,214,.36)'], [1, 'rgba(120,214,214,0)']]); x.fillRect(0, 0, 1080, 1920); x.fillStyle = RG(x, 1000, 1700, 700, [[0, 'rgba(255,160,70,.13)'], [1, 'rgba(255,160,70,0)']]); x.fillRect(0, 0, 1080, 1920); x.canvas.style.cssText = 'position:absolute;left:0;top:0'; D.appendChild(x.canvas);
  const M = [...Array(26)].map((_, i) => ({ d: div('mota', null, `width:${4 + hs(i, 1, 3) * 7}px;height:${4 + hs(i, 1, 3) * 7}px`, D), x: hs(i, 2, 3) * 1080, y: hs(i, 3, 3) * 1920, v: 24 + hs(i, 4, 3) * 46, p: hs(i, 5, 3) * TAU }));
  window.ON_RENDER = t => M.forEach(b => { const y = ((b.y - t * b.v) % 1960 + 1960) % 1960 - 20; b.d.style.transform = `translate(${b.x + Math.sin(t * .9 + b.p) * 22}px,${y}px)`; b.d.style.opacity = .1 + .26 * Math.abs(Math.sin(t * .8 + b.p)); }); })();
// hojitas de orégano y pimienta pegadas a la carne: mismas posiciones en las dos versiones [x, y, giro, tamaño, tipo]
const PINTAS = n => sp('pin' + n, () => [...Array(n * 8)].map((_, i) => [18 + ((i % n) + .12 + .76 * hs(i, 1, 63 + n)) / n * (n * Pc - 36), 34 + ((Math.floor(i / n) + hs(i, 2, 63 + n)) / 8) * (Lc - 72), hs(i, 3, 63) * 6, .75 + .45 * hs(i, 4, 63), hs(i, 5, 63) < .62 ? 0 : 1]));
