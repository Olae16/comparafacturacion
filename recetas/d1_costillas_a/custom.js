// Costillas al horno (d1, prueba de dibujo): dibujo propio en canvas 2D dentro de engine.html; ninguna imagen externa.
// Se genera con montar.sh a partir de src/. Entre las versiones A y B solo cambia el bloque 4 (src/b_dibujo.js).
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
// ================= 4 · EL DIBUJO, versión A («de antes»): formas limpias con contorno, pocos colores, degradado suave y uno o dos brillos =================
const TI = '#57200A';   // tinta del contorno en la carne
const PAL = {
  dorada: { a: '#EE9B3C', b: '#BE5517', c: '#7E2C0B', e: TI, hi: '#FFE3AE' }, palida: { a: '#EBC497', b: '#CF9763', c: '#A0663C', e: '#6E4022', hi: '#FFF3DF' },
  cruda: { a: '#F6B5AE', b: '#E08085', c: '#B9525E', e: '#8A3742', hi: '#FFEDE8' }, adobada: { a: '#F08A48', b: '#D9531F', c: '#A02E0D', e: '#6B1B07', hi: '#FFD9B0' }, reves: { a: '#F3A7A4', b: '#DB777E', c: '#B9525E', e: '#8A3742', hi: '#FFF1EA' } };
const trazo = (x, c, w) => { x.strokeStyle = c; x.lineWidth = w; x.stroke(); };
const E = {};
const oreg = (x, X, Y, r, e = 1, c = '#4F8A33') => con(x, () => { x.translate(X, Y); x.rotate(r); x.scale(e, e); x.fillStyle = c; elip(x, 0, 0, 7, 3.6); x.fill(); });
E.losa = (st, n, S, lado, giro) => sp(['losa', st, n, S, lado, giro].join(), () => { const mx = lado + 14, my = 22 + G.sube(lado), W = Math.ceil((n * Pc + mx + 14) * S), H = Math.ceil((Lc + my + 18) * S), P = PAL[st], gr = lado > 60, C = contorno(n, gr); const c = pinta(W, H, x => { x.setTransform(S, 0, 0, S, mx * S, my * S);
  if (lado) { const Q = corte(lado); pts(x, Q); x.fillStyle = LG(x, 0, 0, gr ? -lado : 0, gr ? 0 : Lc, [[0, '#C9824F'], [.4, '#DDA271'], [1, '#CB8A58']]); x.fill(); con(x, () => { pts(x, Q); x.clip(); const N = gr ? 34 : 15; for (let i = 0; i < N; i++) { const X = -lado + 10 + hs(i, 1, 83) * (lado - 18), Y = -G.sube(lado) * .6 + 16 + (i + hs(i, 2, 83) * .7) / N * (Lc - 60), l = 26 + hs(i, 3, 83) * 26; linea(x, curva([[X + 3, Y], [X - 2, Y + l * .5], [X - 6, Y + l]], 6), gr ? 3.6 : 3, i % 3 ? 'rgba(150,84,46,.42)' : 'rgba(255,226,196,.6)'); } if (gr) linea(x, [[-lado * .3, 60], [-lado * .3, 170]], 6, 'rgba(255,244,226,.75)'); pts(x, Q); trazo(x, '#B4551C', 13); }); pts(x, Q); trazo(x, TI, 5); }
  const luz = giro ? [n * Pc, 0, 0, 0] : [0, 0, 0, Lc]; pts(x, C); x.fillStyle = LG(x, ...luz, [[0, P.a], [.55, P.b], [1, P.c]]); x.fill();
  con(x, () => { pts(x, C); x.clip();
    if (st === 'reves') for (let i = 0; i < n; i++) { const B = eje(i), L = []; for (let y = -20; y <= Lc - 26; y += 20) L.push([B - 15 + Math.sin(y / 60 + i) * 3, y]); for (let y = Lc - 26; y >= -20; y -= 20) L.push([B + 15 + Math.sin(y / 60 + i) * 3, y]); suave(x, L); x.fillStyle = LG(x, 0, 0, 0, Lc, [[0, '#FBDCD0'], [1, '#E7ACA4']]); x.fill(); trazo(x, 'rgba(168,74,84,.45)', 4); linea(x, curva([[B - 6, 26], [B - 9, 110], [B - 6, 180]], 8), 6, 'rgba(255,255,255,.7)'); }
    else for (let i = 0; i < n; i++) { const X = i * Pc; if (!giro) { x.fillStyle = LG(x, X, 0, X + Pc, 0, [[0, hexA(P.c, .42)], [.3, hexA(P.c, 0)], [.62, hexA(P.c, 0)], [1, hexA(P.c, .5)]]); x.fillRect(X, -20, Pc, Lc + 40); } }
    for (let i = 1; i < n && st !== 'reves'; i++) { const X = i * Pc; linea(x, curva([[X, 4], [X + 4, 110], [X - 4, 230], [X, Lc]], 16), 5, hexA(P.e, .62)); }
    if (!giro) { x.fillStyle = LG(x, 0, Lc - 70, 0, Lc, [[0, hexA(P.e, 0)], [1, hexA(P.e, .38)]]); x.fillRect(-20, Lc - 70, n * Pc + 40, 90); }
    if (st !== 'reves') for (let i = 0; i < n; i++) { const X = eje(i) - 19, d = jit(i, 21) * 26; x.fillStyle = hexA(P.hi, st === 'dorada' ? .8 : .55); con(x, () => { x.translate(giro ? eje(i) + 14 : X, 92 + d); x.rotate(.03); elip(x, 0, 0, 6.5, 44); x.fill(); }); x.fillStyle = hexA(P.hi, st === 'dorada' ? .6 : .4); elip(x, giro ? eje(i) + 15 : X - 1, 172 + d, 5.4, 15); x.fill(); }
    if (st === 'cruda') for (let i = 0; i < n; i++) linea(x, curva([[eje(i) + 6, 130 + jit(i, 5) * 60], [eje(i) + 22, 180 + jit(i, 5) * 60], [eje(i) + 8, 236 + jit(i, 5) * 60]], 8), 8, 'rgba(255,240,226,.72)');
    if (st !== 'cruda' && st !== 'reves') for (const [X, Y, g, e, q] of PINTAS(n)) { if (!q) oreg(x, X, Y, g, e, st === 'palida' ? '#7C8A48' : '#4F8A33'); else { x.fillStyle = P.e; elip(x, X, Y, 3.6 * e, 3 * e, g); x.fill(); } } });
  pts(x, C); trazo(x, P.e, 6); }); return { c, S, ox: -mx, oy: -my }; });
E.hueso = (S, giro) => sp(['hueso', S, giro].join(), () => ({ c: pinta(Math.ceil(56 * S), Math.ceil((LH + 20) * S), x => { x.setTransform(S, 0, 0, S, 28 * S, 12 * S); const A = []; for (let y = 2; y <= LH - 12; y += 8) A.push([anchoH(y) - 1, y]); for (let k = 0; k <= 10; k++) { const a = k / 10 * PI; A.push([Math.cos(a) * (anchoH(LH - 14) - 1), LH - 14 + Math.sin(a) * 12]); } for (let y = LH - 14; y >= 2; y -= 8) A.push([-anchoH(y) + 1, y]); pts(x, A); x.fillStyle = LG(x, -18, 0, 18, 0, [[0, '#FFF9EA'], [.55, '#F3E6CB'], [1, '#D3BC92']]); x.fill(); trazo(x, '#A98A5C', 3.6); linea(x, [[-8, 26], [-8, 210]], 5, 'rgba(255,255,255,.9)'); elip(x, 0, 0, 18, 7.4); x.fillStyle = '#FFF6E2'; x.fill(); trazo(x, '#A98A5C', 3); elip(x, 0, .3, 10, 3.6); x.fillStyle = '#B9613C'; x.fill(); }), S, ox: -28, oy: -12 }));
E.cuello = (x, X, st, hueco) => { const cr = st === 'cruda' || st === 'reves' || st === 'adobada'; elip(x, X, 5, 45, 12); x.fillStyle = cr ? '#D9777C' : '#A8481A'; x.fill(); trazo(x, PAL[st].e, 4); elip(x, X, 4.5, 21, 7.4); x.fillStyle = '#451406'; x.fill(); if (hueco > 0) { x.globalAlpha *= hueco; elip(x, X, 6, 20, 7, 0, .3, PI - .3); trazo(x, '#F2B07A', 3); x.globalAlpha /= hueco; } };
E.sombraCarne = (x, X, Y, rx, ry) => { x.fillStyle = 'rgba(40,14,4,.34)'; elip(x, X, Y, rx, ry); x.fill(); };
E.fuente = jugo => sp('fu' + jugo, () => pinta(1080, 1920, x => { x.fillStyle = 'rgba(1,14,18,.42)'; elip(x, 545, 1398, 500, 36); x.fill(); FU.cuerpo(x); x.fillStyle = LG(x, 0, 1230, 0, 1404, [[0, '#F7F0E0'], [1, '#C9BA9C']]); x.fill(); trazo(x, '#8C7B5B', 4); con(x, () => { FU.cuerpo(x); x.clip(); x.strokeStyle = '#1D6382'; x.lineWidth = 8; x.beginPath(); x.moveTo(40, 1346); x.quadraticCurveTo(540, 1358, 1040, 1346); x.stroke(); });
  FU.ext(x); x.fillStyle = '#FBF6EA'; x.fill(); con(x, () => { FU.ext(x); x.clip(); FU.ext(x); trazo(x, '#1D6382', 13); }); FU.int(x); x.fillStyle = LG(x, 0, 956, 0, 1276, [[0, '#D3C5A6'], [1, '#F6EEDC']]); x.fill(); trazo(x, '#B7A580', 3); if (jugo) { FU.suelo(x); x.fillStyle = LG(x, 0, 1000, 0, 1262, [[0, '#8A3A0E'], [1, '#C06A22']]); x.fill(); x.fillStyle = 'rgba(255,214,140,.55)'; [[230, 1244, 10], [300, 1250, 6], [470, 1246, 8], [720, 1248, 9], [840, 1244, 6]].forEach(([a, b, r]) => { elip(x, a, b, r, r * .5); x.fill(); }); } linea(x, curva([[196, 951], [340, 949], [520, 949]], 20), 6, 'rgba(255,255,255,.95)'); }));
E.brilloFuente = (x, t) => { linea(x, curva([[200 + 8 * Math.sin(t * 1.3), 1250], [330, 1254], [470, 1250]], 10), 5, `rgba(255,232,180,${.45 + .2 * Math.sin(t * 2.2)})`); };
E.tabla = () => sp('tabla', () => pinta(1080, 1920, x => { x.fillStyle = 'rgba(1,14,18,.42)'; elip(x, 545, 1390, 520, 38); x.fill(); TAB(x, 34); x.fillStyle = '#7C4A1F'; x.fill(); TAB(x, 0); x.fillStyle = LG(x, 0, 890, 0, 1352, [[0, '#E6BD82'], [1, '#C98F4E']]); x.fill(); con(x, () => { TAB(x, 0); x.clip(); [930, 990, 1064, 1140, 1230, 1310].forEach((y, i) => linea(x, curva([[20, y], [340, y + (i % 2 ? 10 : -8)], [720, y + (i % 2 ? -6 : 9)], [1060, y]], 20), 4, 'rgba(150,94,40,.35)')); }); TAB(x, 0); trazo(x, '#8A5526', 5); }));
E.charco = (x, X, Y, rx, ry) => x.drawImage(sp(['ch', X, Y, rx, ry].join(), () => pinta(1080, 1920, x => { suave(x, irregular(RNG(21), X, Y, rx, ry, 22, .16)); x.fillStyle = LG(x, 0, Y - ry, 0, Y + ry, [[0, '#8A3A0E'], [1, '#C06A22']]); x.fill(); linea(x, curva([[X - rx * .75, Y + ry * .5], [X - rx * .3, Y + ry * .72], [X + rx * .1, Y + ry * .74]], 16), 7, 'rgba(255,226,170,.75)'); })), 0, 0);
E.ajo = (x, X, Y, r, g) => { x.fillStyle = 'rgba(40,14,4,.3)'; elip(x, X + 4, Y + r * .66, r * .85, r * .28); x.fill(); con(x, () => { x.translate(X, Y); x.rotate(g); x.beginPath(); x.moveTo(0, -r); x.bezierCurveTo(r * .8, -r * .66, r, r * .5, 0, r); x.bezierCurveTo(-r, r * .5, -r * .8, -r * .66, 0, -r); x.closePath(); x.fillStyle = '#F0D39C'; x.fill(); trazo(x, '#A9762C', 4); x.beginPath(); x.moveTo(0, -r * .6); x.quadraticCurveTo(r * .22, 0, 0, r * .6); trazo(x, 'rgba(169,118,44,.7)', 3); }); };
E.rama = (x, X, Y, l, g, s) => con(x, () => { x.translate(X, Y); x.rotate(g); const T = curva([[-l, 8], [-l * .3, -6], [l * .3, 4], [l, -8]], 24); linea(x, T, 6, '#3C6A26'); for (let i = 1; i < 12; i++) { const q = T[i * 2]; linea(x, [q, [q[0] + 16, q[1] - 22]], 10, '#5F9A3E'); linea(x, [q, [q[0] + 16, q[1] + 20]], 10, '#5F9A3E'); } linea(x, [T[24], [T[24][0] + 24, T[24][1] - 2]], 10, '#5F9A3E'); });
const brazoP = (x, s) => { x.beginPath(); x.moveTo(-10, s * 3); x.quadraticCurveTo(0, s * 34, 50, s * 33); x.bezierCurveTo(240, s * 30, 320, s * 18, 860, s * 10); x.lineTo(1200, s * 8); x.lineTo(1200, s * 34); x.lineTo(860, s * 36); x.bezierCurveTo(330, s * 44, 200, s * 58, 48, s * 58); x.quadraticCurveTo(-10, s * 52, -10, s * 3); x.closePath(); };
E.pinzas = (x, X, Y, g, ab) => con(x, () => { x.translate(X, Y); x.rotate(g); [1, -1].forEach(s => con(x, () => { x.rotate(s * ab); brazoP(x, s); x.fillStyle = LG(x, 0, s < 0 ? -60 : 6, 0, s < 0 ? -6 : 60, [[0, '#EEF2F5'], [1, '#9FAAB3']]); x.fill(); trazo(x, '#6C7882', 4); linea(x, curva([[40, s * 47], [220, s * 41], [420, s * 29], [1190, s * 20]], 20), 4, 'rgba(255,255,255,.75)'); })); });
E.gota = (x, X, Y, r, a) => { if (a <= 0) return; con(x, () => { x.globalAlpha = a; x.translate(X, Y); x.beginPath(); x.moveTo(0, -r * 1.9); x.bezierCurveTo(r * .5, -r * .7, r, 0, r, r * .3); x.arc(0, r * .3, r, 0, PI); x.bezierCurveTo(-r, 0, -r * .5, -r * .7, 0, -r * 1.9); x.closePath(); x.fillStyle = '#F0B04E'; x.fill(); }); };
const recorrido = (X, y, h, i, t, u) => X + Math.sin(u * 5.2 + i * 2 - t * 2.1) * (8 + u * 26);
E.vapor = (x, xs, y, yMin, t, k = 1) => xs.forEach((X, i) => { const L = []; for (let j = 0; j <= 24; j++) { const u = j / 24; const v = .16 + .84 * u; L.push([recorrido(X, y, 0, i, t, v), lerp(y, yMin + 14, v)]); } linea(x, L, 20 + (i % 3) * 4, `rgba(255,255,255,${Math.min(.5, k * (.24 + .07 * Math.sin(t * 1.4 + i)))})`); });
E.membrana = () => sp('memb', () => ({ c: pinta(8 * Pc + 28, Lc + 40, x => { x.translate(14, 22); pts(x, contorno(8)); x.fillStyle = 'rgba(255,246,240,.55)'; x.fill(); trazo(x, 'rgba(255,255,255,.9)', 5); con(x, () => { pts(x, contorno(8)); x.clip(); for (let i = 0; i < 8; i += 2) linea(x, [[eje(i) - 10, 46], [eje(i) - 26, 190]], 11, 'rgba(255,255,255,.5)'); }); }), S: 1, ox: -14, oy: -22 }));
const RIZO = (x, X, y0, y1, k) => { const w = 34 + 40 * k; x.beginPath(); x.moveTo(X - 4, y0); x.bezierCurveTo(X + w, y0 - 18, X + w * 1.3, y0 + 60, X + w, (y0 + y1) / 2); x.bezierCurveTo(X + w * .8, y1 - 60, X + w * 1.1, y1 + 10, X - 2, y1); x.bezierCurveTo(X + 14, y1 - 90, X - 12, y0 + 90, X - 4, y0); x.closePath(); };
E.rizo = (x, X, y0, y1, k, t) => { RIZO(x, X, y0, y1, k); x.fillStyle = LG(x, X, 0, X + 50 + 40 * k, 0, [[0, '#FFFAF6'], [1, '#EBCFC7']]); x.fill(); trazo(x, '#B98A84', 4); };
E.telillaFuera = (x, X, Y, t) => { if (X > 1300) return; con(x, () => { x.translate(X - 926, Y - 960); E.rizo(x, 926, 926, 1258, 1, t); }); };
E.miga = (x, X, Y, q, r, e) => { if (q === 2) return oreg(x, X, Y, r, 1.3 * e, '#5F9A3E'); con(x, () => { x.translate(X, Y); x.rotate(r); x.scale(e, e); if (q === 0) { rr(x, -10, -7, 20, 14, 5); x.fillStyle = '#FBF1D6'; x.fill(); trazo(x, '#CDB682', 2.5); } else { x.fillStyle = '#C93A14'; [[0, 0, 7], [11, 4, 4.5], [-10, 5, 4]].forEach(([a, b, c]) => { elip(x, a, b, c, c * .85); x.fill(); }); } }); };
E.aceite = (x, L) => { linea(x, L, 13, '#E9B82E'); linea(x, L.map(q => [q[0] - 2, q[1] - 2.6]), 3.6, 'rgba(255,248,196,.9)'); };
E.chorro = (x, X, y0, y1) => { x.fillStyle = '#F2C638'; x.beginPath(); x.moveTo(X - 7, y0); x.quadraticCurveTo(X - 3, (y0 + y1) / 2, X - 4, y1); x.lineTo(X + 4, y1); x.quadraticCurveTo(X + 3, (y0 + y1) / 2, X + 7, y0); x.fill(); };
E.pincel = (x, X, Y, g, rojo) => con(x, () => { x.translate(X, Y); x.rotate(g); x.beginPath(); x.moveTo(-19, -128); x.bezierCurveTo(-24, -240, -12, -300, -13, -470); x.quadraticCurveTo(0, -492, 13, -470); x.bezierCurveTo(12, -300, 24, -240, 19, -128); x.closePath(); x.fillStyle = LG(x, -18, 0, 18, 0, [[0, '#E0AC67'], [1, '#A8692C']]); x.fill(); trazo(x, '#7A4516', 4); x.beginPath(); x.moveTo(-31, -92); x.quadraticCurveTo(-44, -40, -30, -8); x.quadraticCurveTo(0, 26, 38, -8); x.quadraticCurveTo(42, -40, 31, -92); x.closePath(); x.fillStyle = LG(x, 0, -92, 0, 12, [[0, '#F6E0B4'], [.5, '#F6E0B4'], [.62, rojo ? '#D2491A' : '#C06A22'], [1, rojo ? '#B0300E' : '#8A3A0E']]); x.fill(); trazo(x, '#8A5526', 4); linea(x, [[-12, -84], [-16, -30]], 3, 'rgba(160,110,54,.6)'); linea(x, [[12, -84], [15, -30]], 3, 'rgba(160,110,54,.6)'); rr(x, -34, -142, 68, 52, 7); x.fillStyle = LG(x, -34, 0, 34, 0, [[0, '#EEF2F5'], [1, '#9FAAB3']]); x.fill(); trazo(x, '#6C7882', 4); });
E.alu = () => sp('alu', () => pinta(1080, 1920, x => { FOIL(x); x.fillStyle = LG(x, 40, 780, 1040, 1330, [[0, '#A3ADB6'], [.22, '#EEF2F5'], [.45, '#B2BCC5'], [.7, '#E6EBEF'], [1, '#929CA6']]); x.fill(); con(x, () => { FOIL(x); x.clip(); for (let i = 0; i < 34; i++) { const a = 50 + hs(i, 1, 55) * 980, b = 800 + hs(i, 2, 55) * 470, P = [[a, b]]; for (let k = 0; k < 3; k++) P.push([P[k][0] + (hs(i, k + 3, 55) - .5) * 120, P[k][1] + (hs(i, k + 9, 55) - .5) * 80]); linea(x, P, 3.6, i % 2 ? 'rgba(255,255,255,.75)' : 'rgba(95,104,113,.4)'); } x.fillStyle = 'rgba(255,255,255,.26)'; elip(x, 400, 900, 270, 58, -.08); x.fill(); linea(x, curva([[28, 1285], [300, 1277], [780, 1277], [1052, 1285]], 24), 4, 'rgba(95,104,113,.6)'); }); FOIL(x); trazo(x, '#7D8690', 5); }));
E.rollo = (x, X, g) => con(x, () => { x.translate(X, 1050); x.rotate(rad(-2)); rr(x, -48, -280, 96, 566, 26); x.fillStyle = LG(x, -48, 0, 48, 0, [[0, '#A3ADB6'], [.35, '#F2F5F7'], [1, '#929CA6']]); x.fill(); trazo(x, '#7D8690', 5); con(x, () => { rr(x, -48, -280, 96, 566, 26); x.clip(); for (let i = 0; i < 3; i++) { const u = ((i / 3 + g * .12) % 1) * 2 - 1, X = Math.sin(u * 1.5) * 48; linea(x, [[X, -280], [X, 290]], 4, `rgba(255,255,255,${.8 * (1 - Math.abs(u))})`); } }); elip(x, 0, 284, 47, 15); x.fillStyle = '#D8C19A'; x.fill(); trazo(x, '#8A7650', 4); elip(x, 0, 284, 24, 7); x.fillStyle = '#6A5230'; x.fill(); });
E.reflejo = (x, X) => { x.fillStyle = 'rgba(255,255,255,.34)'; x.beginPath(); x.moveTo(X, 760); x.lineTo(X + 90, 760); x.lineTo(X - 30, 1340); x.lineTo(X - 120, 1340); x.fill(); };
E.rizoAlu = (x, X, k) => { RIZO(x, X - 6, 796, 1332, k * .6 + .5); x.fillStyle = LG(x, X - 10, 0, X + 78, 0, [[0, '#F2F5F7'], [.5, '#B2BCC5'], [1, '#E6EBEF']]); x.fill(); trazo(x, '#7D8690', 5); };
E.horno = () => sp('horno', () => pinta(1080, 1920, x => { const { X, Y, W, H, vx, vy, vw, vh } = HORNO; x.fillStyle = 'rgba(1,14,18,.45)'; elip(x, 545, 1402, 450, 32); x.fill(); rr(x, X, Y, W, H, 40); x.fillStyle = LG(x, 0, Y, 0, Y + H, [[0, '#DCE3E8'], [1, '#A9B4BC']]); x.fill(); con(x, () => { rr(x, X, Y, W, H, 40); x.clip(); x.fillStyle = '#23323A'; x.fillRect(X, Y, W, 142); }); rr(x, X, Y, W, H, 40); trazo(x, '#6C7882', 6); rr(x, vx - 16, vy - 16, vw + 32, vh + 32, 46); x.fillStyle = '#23323A'; x.fill(); rr(x, 250, 1348, 580, 30, 15); x.fillStyle = '#F4F7F9'; x.fill(); trazo(x, '#6C7882', 4); }));
E.luzHorno = (x, g) => { x.fillStyle = '#5A1E08'; x.fillRect(100, 800, 880, 560); x.fillStyle = RG(x, 540, 880, 620, [[0, `rgba(255,150,40,${g})`], [1, 'rgba(180,60,10,.2)']]); x.fillRect(100, 800, 880, 560); linea(x, [[210, 854], [870, 854]], 12, `rgba(255,${150 + g * 90},90,${g})`); linea(x, [[150, 1296], [930, 1296]], 8, '#3A1206'); };
E.cristal = (x, t) => { x.fillStyle = 'rgba(255,255,255,.12)'; pts(x, [[250, 832], [380, 832], [230, 1318], [100, 1318]]); x.fill(); };
E.reloj = (x, X, Y, r, k) => { elip(x, X, Y, r, r); x.fillStyle = '#FBF6EA'; x.fill(); trazo(x, '#0B1512', 4); elip(x, X, Y, r - 9, r - 9, -PI / 2, 0, TAU * clamp(k)); trazo(x, '#FFB02E', 9); const h = (a, l, w) => linea(x, [[X, Y], [X + Math.sin(a) * l, Y - Math.cos(a) * l]], w, '#23323A'); h(k * TAU / 6, r * .4, 7); h(k * TAU * 2, r * .58, 5); };
E.resistencia = (x, k) => { con(x, () => { x.globalAlpha = k; x.fillStyle = RG(x, 540, 700, 620, [[0, 'rgba(255,130,30,.55)'], [.5, 'rgba(255,100,20,.18)'], [1, 'rgba(255,90,10,0)']]); x.fillRect(0, 0, 1080, 1920); }); [690, 726].forEach((y, i) => { const w = 400 - i * 20; linea(x, [[540 - w, y], [540 + w, y]], 40, `rgba(255,120,30,${.28 * k})`); linea(x, [[540 - w, y], [540 + w, y]], 18, '#4A1C0C'); linea(x, [[540 - w, y], [540 + w, y]], 13, `rgba(255,96,24,${k})`); linea(x, [[540 - w, y - 3], [540 + w, y - 3]], 5, `rgba(255,220,140,${k})`); }); };
E.burbuja = (x, X, Y, r, a) => { x.fillStyle = `rgba(255,214,140,${clamp(a) * .85})`; elip(x, X, Y, r, r * .7); x.fill(); };
// ================= 5 · ESCENAS (este bloque es el mismo en las dos versiones: qué se ve, dónde, cuándo y a qué ritmo) =================
const CIF = [[['dos', 'horas'], '2 horas'], [['un', 'kilo'], '1 kilo'], [['ciento', 'sesenta', 'grados'], '160 °C'], [['veinte', 'minutos'], '20 minutos'], [['doscientos', 'grados'], '200 °C'], [['diez', 'minutos'], '10 minutos']];
R.scenes.forEach(s => { s.vw = s.words || []; const o = [], lim = w => w.toLowerCase().replace(/[.,:;]/g, ''); for (let i = 0; i < s.vw.length;) { const c = CIF.find(([k]) => k.every((x, j) => s.vw[i + j] && lim(s.vw[i + j].w) === x)); if (c) { const f = s.vw[i + c[0].length - 1], pu = (f.w.match(/[.,:;]$/) || [''])[0]; o.push({ w: c[1].replace(/ /g, '\u00a0') + pu, start: s.vw[i].start, end: f.end }); i += c[0].length; } else o.push(s.vw[i++]); } s.words = o; if (s.illus) s.illus.scene = s; });
const at = (s, re, n = 0) => { const w = s.vw.filter(w => re.test(w.w))[n]; return w ? w.start - s.start : 1e9; };
const lienzo = box => { box.parentNode.insertBefore(box, box.parentNode.firstChild); const x = cv(); x.canvas.style.cssText = 'position:absolute;left:0;top:0'; box.appendChild(x.canvas); return x; };
const limpia = x => { x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.clearRect(0, 0, 1080, 1920); };
const pon = (x, m, a = 1) => { x.globalAlpha *= a; x.drawImage(m.c, m.ox, m.oy, m.c.width / m.S, m.c.height / m.S); x.globalAlpha /= a || 1; };
const bote = (lt, d = .4) => { const k = p(lt, 0, d); return -(1 - k * k) * 150 + (lt > d ? Math.exp(-(lt - d) * 8) * Math.sin((lt - d) * 26) * 8 : 0); };
SCENES.gancho = ({ s, add }) => { add(md(s.title), 'c title hk', 'top:262px;padding:0 30px', { instant: true }); add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1560px', { instant: true }); };
SCENES.cierre = ({ s, add }) => { add(md(s.title), 'c title', 'top:262px;padding:0 20px;font-size:92px', { at: .02, dy: 50 }); add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1560px', { at: .3, scale: .7, dy: 20 }); };

// pieza de n costillas. o: { X, Y, rot, k escala, S finura, lado, st, st2 + mez (mezcla de estados), asoma, baja (cuánto se ha encogido la carne), saca [i, avance, giro] }
function pieza(x, o) {
  const n = o.n, S = o.S || (o.k || 1), saca = o.saca || [-1, 0, 0], lado = o.lado || 0, enc = o.baja || 0;
  con(x, () => { x.translate(o.X, o.Y); x.rotate(rad(o.rot || 0)); x.scale(o.k || 1, o.k || 1); if (o.eje0) x.translate(-n * Pc / 2, 0);
    const carne = fn => con(x, () => { x.translate(0, Lc * enc); x.scale(1, 1 - enc); fn(); });
    carne(() => { for (let i = 0; i < n; i++) E.cuello(x, eje(i), o.st, i === saca[0] ? clamp(saca[1] * 4) : 0); });
    for (let i = 0; i < n; i++) { const s = i === saca[0], a = (o.asoma ?? 92) + jit(i, 7) * 22; con(x, () => { x.beginPath(); x.rect(-400, -700, 2000, 700 + Lc * enc + 14); x.clip(); x.translate(eje(i), -a - (s ? saca[1] * 300 : 0)); if (!s) { x.translate(0, a); x.rotate(jit(i, 11) * .13); x.translate(0, -a); } if (s && saca[2]) { x.translate(0, a); x.rotate(rad(saca[2])); x.translate(0, -a); } pon(x, E.hueso(S, o.luz || 0)); }); }
    carne(() => { pon(x, E.losa(o.st, n, S, lado, o.luz || 0)); if (o.st2 && o.mez > 0) pon(x, E.losa(o.st2, n, S, lado, o.luz || 0), o.mez); if (o.encima) o.encima(x); });
  });
}
const punta = (o, i) => { const n = o.n, a = (o.asoma ?? 92) + jit(i, 7) * 22, k = o.k || 1, s = o.saca && o.saca[0] === i ? o.saca : [0, 0, 0], q = rad(o.rot || 0), g = rad(s[2] || 0); let X = eje(i) + Math.sin(g) * a - (o.eje0 ? n * Pc / 2 : 0), Y = -a * Math.cos(g) - s[1] * 300; X *= k; Y *= k; return [o.X + X * Math.cos(q) - Y * Math.sin(q), o.Y + X * Math.sin(q) + Y * Math.cos(q)]; };

// ---- EL PLATO: fuente con costillar, tres costillas sueltas y un hueso que sale ----
const SUELTAS = [{ n: 1, X: 640, Y: 886, rot: 4, lado: 40 }, { n: 1, X: 762, Y: 902, rot: 8, lado: 40 }, { n: 1, X: 880, Y: 926, rot: 13, lado: 40 }];
function plato(x, t, av, cual = 1, rama = 1) {
  x.drawImage(E.fuente(true), 0, 0);
  E.sombraCarne(x, 370, 1236, 290, 26); SUELTAS.forEach((q, i) => E.sombraCarne(x, q.X - 26 + i * -14, q.Y + 344, 76, 18));
  E.rama(x, 300, 1262, 96, -.16, 1);
  pieza(x, { n: 5, X: 126, Y: 884, rot: -2, st: 'dorada', S: 1.25 });
  const q2 = { ...SUELTAS[cual], st: 'dorada', S: 1.25, saca: [0, av, Math.sin(t * 5) * 1.2 * (av > .02 ? 1 : 0)] };
  SUELTAS.forEach((q, i) => pieza(x, i === cual ? q2 : { ...q, st: 'dorada', S: 1.25 }));
  E.ajo(x, 590, 1244, 40, .35); E.ajo(x, 938, 1216, 38, .9); E.rama(x, 760, 1258, 84, .12, 2); if (rama) E.rama(x, 352, 1010, 104, -.42, 3);
  E.brilloFuente(x, t);
  for (let i = 0; i < 2; i++) { const h = ((t * .55 + i * .5) % 1); E.gota(x, 648 + i * 124, lerp(1130, 1222, h * h), 7, Math.min(1, (1 - h) * 5) * Math.min(1, h * 6)); }
  const P = punta(q2, 0); E.pinzas(x, P[0] - 6, P[1] + 34, rad(-24), .03);
  E.vapor(x, [250, 470, 700], 880, 560, t, .9);
}
// plano de cerca: una costilla tumbada, con el corte arriba; el hueso sale entero por la derecha
function cerca(x, t, av) {
  x.drawImage(E.tabla(), 0, 0); E.charco(x, 600, 1262, 400, 58); E.sombraCarne(x, 630, 1216, 380, 40);
  const q = { n: 1, X: 286, Y: 1024, rot: -90, k: 1.94, S: 1.94, lado: 96, st: 'dorada', luz: -90, asoma: 60, saca: [0, av, Math.sin(t * 6) * .8] };
  pieza(x, q); E.rama(x, 210, 1306, 104, -.1, 4); E.ajo(x, 960, 1330, 46, .4);
  for (let i = 0; i < 3; i++) { const h = ((t * .7 + i * .37) % 1); E.gota(x, 420 + i * 190, lerp(1206, 1272, h * h), 10, Math.min(1, (1 - h) * 5) * Math.min(1, h * 6)); }
  const P = punta(q, 0); E.pinzas(x, P[0] + 40, P[1] + 4, rad(199), .045); E.vapor(x, [420, 640, 860], 860, 600, t, 1);
}
const cuadro = (x, fn) => { limpia(x); fn(); };
ILL.gancho = (box, o) => { const x = lienzo(box), c = 1.62; return (lt, D, t) => cuadro(x, () => lt < c ? plato(x, t, .26 + .5 * eOut(p(lt, 0, .85)) + .05 * p(lt, .85, .8)) : cerca(x, t, .04 + 1.16 * eInOut(p(lt, c + .1, 1.25)))); };

// ---- la telilla de debajo ----
ILL.telilla = (box, o) => { const x = lienzo(box), s = o.scene, a = at(s, /telilla/i) - .55; return (lt, D, t) => cuadro(x, () => { x.drawImage(E.tabla(), 0, 0); const y = bote(lt); E.sombraCarne(x, 545, 1276, 400, 34);
  con(x, () => { x.translate(0, y); const k = eInOut(p(lt, a, 2.1)), q = { n: 8, X: 160, Y: 916, rot: 0, st: 'reves', S: 1.25, asoma: 12 }; pieza(x, q);
    const X = lerp(166, 926, k); con(x, () => { x.beginPath(); x.rect(X, 700, 1000, 700); x.clip(); x.translate(160, 916); pon(x, E.membrana()); });
    if (k < 1) { E.rizo(x, X, 926, 1258, k, t); E.pinzas(x, X + 26 + 40 * k + lerp(420, 0, eOut(p(lt, a - .6, .5))), 936 - 40 * Math.sin(PI * k), rad(-11), .04 + .06 * (1 - p(lt, a - .15, .2))); } else E.telillaFuera(x, X + (lt - a - 2.1) * 900, 960 - (lt - a - 2.1) * 260, t); });
  E.ajo(x, 120, 1318, 40, .4); E.rama(x, 930, 1318, 90, -.2, 5); }); };

// ---- el adobo ----
const MIG = [...Array(120)].map((_, i) => ({ u: .04 + .92 * hs(i, 1, 41), v: .1 + .8 * hs(i, 2, 41), q: i % 3, d: hs(i, 3, 41), r: hs(i, 4, 41) * 6, e: .7 + .6 * hs(i, 5, 41) }));
ILL.adobo = (box, o) => { const x = lienzo(box), s = o.scene, T = [at(s, /ajo/) - .05, at(s, /piment/) + .1, at(s, /orégano/)], ta = at(s, /aceite/), tb = ta + .55; return (lt, D, t) => cuadro(x, () => { const y = bote(lt); x.drawImage(E.fuente(false), 0, 0);
  con(x, () => { x.translate(0, y); E.sombraCarne(x, 540, 1236, 400, 26); const X0 = 164, Y0 = 884, q = { n: 8, X: X0, Y: Y0, st: 'cruda', S: 1.25, asoma: 16 }, k = p(lt, tb, 2.1), W8 = 8 * Pc, F = lerp(-40, W8 + 60, k); pieza(x, q);
    MIG.forEach(m => { const c = p(lt, T[m.q] + m.d * .7, .3); if (c <= 0 || m.u * W8 < F - 20) return; E.miga(x, X0 + m.u * W8, lerp(668, Y0 + m.v * Lc, c * c), m.q, m.r + (1 - c) * 4, m.e); });
    const ka = p(lt, ta, .75); if (ka > 0 && lt < tb + 1.9) { const L = []; for (let i = 0; i <= 60 * ka; i++) { const u = i / 60; if (u * W8 > F - 10) L.push([X0 + 30 + u * (W8 - 60), Y0 + 170 + Math.sin(u * 22) * 90]); } if (L.length > 2) E.aceite(x, L); if (ka < 1 && L.length) { const e = L[L.length - 1]; E.chorro(x, e[0], 640, e[1]); } }
    if (k > 0) { con(x, () => { x.beginPath(); x.moveTo(X0 - 90, Y0 - 60); for (let i = 0; i <= 24; i++) { const v = i / 24; x.lineTo(X0 + F + Math.sin(v * 9 + 1) * 16 + (hs(i, 6, 2) - .5) * 26, Y0 - 60 + v * (Lc + 90)); } x.lineTo(X0 - 90, Y0 + Lc + 40); x.closePath(); x.clip(); con(x, () => { x.translate(X0, Y0); pon(x, E.losa('adobada', 8, 1.25, 0, 0)); }); });
      if (k < 1) E.pincel(x, X0 + F + 4, Y0 + 170 + Math.sin(k * 34) * 118, rad(60 + 6 * Math.sin(k * 34)), 1); } });
  E.ajo(x, 150, 1252, 40, -.4); E.rama(x, 900, 1262, 84, .1, 6); }); };

// ---- el aluminio: se extiende de izquierda a derecha ----
const enFuente = (x, st, o = {}) => { x.drawImage(E.fuente(st !== 'adobada'), 0, 0); E.sombraCarne(x, 540, 1236, 400, 26); pieza(x, { n: 8, X: 164, Y: 884, st, S: 1.25, asoma: st === 'adobada' ? 16 : 40, ...o }); };
ILL.tapar = (box, o) => { const x = lienzo(box), a = at(o.scene, /tápalo/) - .35; return (lt, D, t) => cuadro(x, () => { const y = bote(lt, .3) * .5; con(x, () => { x.translate(0, y); enFuente(x, 'adobada'); const k = eInOut(p(lt, a, 1.75)), X = lerp(-60, 1130, k);
  if (k > 0) { con(x, () => { x.beginPath(); x.moveTo(-50, 700); x.lineTo(X - 14, 700); x.lineTo(X + 14, 1400); x.lineTo(-50, 1400); x.closePath(); x.clip(); x.drawImage(E.alu(), 0, 0); if (k >= 1) FOIL(x), x.clip(), E.reflejo(x, lerp(-300, 1400, p(lt, a + 1.8, 1.3))); }); if (k < 1) E.rollo(x, X, t * 6); }
  else { const q = eOut(p(lt, 0, a)); E.rollo(x, lerp(-160, -60, q), 0); } }); }); };

// ---- el horno ----
const pantalla = (x, X, Y, w, h, txt, tam) => { x.fillStyle = '#0B1512'; rr(x, X, Y, w, h, 18); x.fill(); x.strokeStyle = 'rgba(255,255,255,.25)'; x.lineWidth = 3; x.stroke(); x.font = `800 ${tam}px Inter`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#FFC44D'; x.fillText(txt, X + w / 2, Y + h / 2 + tam * .04); };
ILL.horno = (box, o) => { const x = lienzo(box), s = o.scene, H = HORNO; return (lt, D, t) => cuadro(x, () => { x.drawImage(E.horno(), 0, 0); const g = .72 + .16 * Math.sin(t * 3.1) + .06 * Math.sin(t * 7);
  con(x, () => { rr(x, H.vx, H.vy, H.vw, H.vh, 34); x.clip(); E.luzHorno(x, g); con(x, () => { x.translate(540, 1300 + lerp(60, 0, eOut(p(lt, 0, .5)))); x.scale(.66, .66); x.translate(-540, -1350); x.drawImage(E.fuente(false), 0, 0); x.drawImage(E.alu(), 0, 0); }); E.cristal(x, t); });
  pantalla(x, 150, 694, 240, 96, '160 °C', 58); const k = p(lt, .4, D - .9); E.reloj(x, 860, 742, 52, k); pantalla(x, 610, 694, 170, 96, '2 h', 58); }); };

// ---- destapar: el vapor sale de golpe ----
ILL.destapar = (box, o) => { const x = lienzo(box); return (lt, D, t) => cuadro(x, () => { enFuente(x, 'palida'); E.ajo(x, 150, 1252, 40, -.4); const k = eInOut(p(lt, .1, 1.7)), X = lerp(16, 1150, k); E.vapor(x, [200, 380, 560, 740, 900].filter(v => v < X + 40), 1000, 680, t * 1.25, 1.6 * clamp(k * 4));
  if (k < 1) { con(x, () => { x.beginPath(); x.moveTo(X - 14, 700); x.lineTo(1100, 700); x.lineTo(1100, 1400); x.lineTo(X + 14, 1400); x.closePath(); x.clip(); x.drawImage(E.alu(), 0, 0); }); E.rizoAlu(x, X, k); E.pinzas(x, X + 30, 880 - 30 * Math.sin(PI * k), rad(-9), .035); } }); };

// ---- dorar ----
ILL.dorar = (box, o) => { const x = lienzo(box), s = o.scene, td = at(s, /sin/) - .1; return (lt, D, t) => cuadro(x, () => { const kb = p(lt, .05, 1.5), m = ss(p(lt, td, D - td - .7)); E.resistencia(x, .25 + .75 * p(lt, td - .4, .8) + .06 * Math.sin(t * 9)); enFuente(x, 'palida', { st2: 'dorada', mez: m, asoma: lerp(40, 70, m), baja: .03 * m });
  E.ajo(x, 150, 1252, 40, -.4); E.rama(x, 900, 1262, 84, .1, 6); for (let i = 0; i < 16; i++) { const h = (t * (1.1 + hs(i, 3, 9)) + hs(i, 4, 9)) % 1; E.burbuja(x, 190 + hs(i, 5, 9) * 700, 1244 + hs(i, 6, 9) * 16, 5 + 9 * h, (1 - h) * (.3 + .7 * m)); }
  if (kb < 1) { const X = lerp(200, 900, kb); E.pincel(x, X, 1060 + Math.sin(kb * 26) * 110, rad(60 + 6 * Math.sin(kb * 26)), 0); for (let i = 0; i < 3; i++) { const h = (t * 1.6 + i / 3) % 1; E.gota(x, X - 14 + i * 12, 1090 + Math.sin(kb * 26) * 110 + h * h * 70, 7, 1 - h); } } E.vapor(x, [260, 540, 820], 900, 700, t, .5); }); };

// ---- la señal: la carne se encoge y el hueso gira y se suelta ----
ILL.senal = (box, o) => { const x = lienzo(box), s = o.scene, a = at(s, /carne/), g = at(s, /giras/) - .25, z = at(s, /suelta/); return (lt, D, t) => cuadro(x, () => { x.drawImage(E.tabla(), 0, 0); E.charco(x, 540, 1300, 400, 44); E.sombraCarne(x, 540, 1296, 330, 34);
  const k = eInOut(p(lt, a, 1.5)), gi = Math.sin(clamp(p(lt, g, 1)) * TAU) * 13, sa = eOut(p(lt, z, .7)) * .3, q = { n: 5, X: 540, Y: 872, eje0: 1, k: 1.25, S: 1.25, st: 'dorada', asoma: 14 + 4 * Math.sin(PI * p(lt, .5, .5)), baja: .17 * k, saca: [3, sa, gi] }; pieza(x, q);
  const P = punta(q, 3), en = eOut(p(lt, g - .7, .5)); if (en > 0) E.pinzas(x, P[0] + lerp(420, 0, en), P[1] + 30, rad(-7), .03 + .08 * (1 - p(lt, g - .25, .2)));
  const to = Math.sin(PI * p(lt, .35, .7)) + Math.sin(PI * p(lt, 1.15, .7)); if (lt < 2) E.pinzas(x, 640 + 700 * ss(p(lt, 1.6, .4)), 1040 - 60 * (1 - to), rad(-14), .02);
  E.rama(x, 170, 1330, 96, -.1, 4); E.ajo(x, 930, 1310, 44, .4); E.vapor(x, [330, 540, 750], 860, 690, t, .7); }); };

ILL.cierre = (box, o) => { const x = lienzo(box), a = at(o.scene, /comerlas/) - .25; return (lt, D, t) => cuadro(x, () => { plato(x, t, .02 + .7 * eOut(p(lt, a, 1)) + .05 * p(lt, a + 1, 1.5)); for (let i = 0; i < 16; i++) { const c = p(lt, .15 + hs(i, 1, 77) * .9, .45); if (c > 0 && c < 1) E.miga(x, 170 + hs(i, 2, 77) * 740, lerp(640, 960 + hs(i, 3, 77) * 230, c * c), 2, i + c * 5, 1.2); } }); };
