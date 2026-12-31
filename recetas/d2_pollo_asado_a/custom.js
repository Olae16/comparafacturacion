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
// ===== ESTILO A · dibujo de antes: formas grandes y limpias, contorno, degradado suave, uno o dos brillos =====
const E = (() => {
  const TR = '#6A2B0C';                                       // contorno del asado
  const PIEL = { asada: { a: '#FFC459', b: '#E68E2A', c: '#B65612', l: TR }, cruda: { a: '#FCE3CF', b: '#F2C4AC', c: '#D99A84', l: '#9A5B4A' } };
  const union = (x, L, g = 0) => { x.beginPath(); L.forEach(([a, b, r]) => { x.moveTo(a + r + g, b); x.arc(a, b, r + g, 0, TAU); }); };
  const nudo = (x, [a, b, c, d, r], e) => { const l = Math.hypot(c - a, d - b), u = (c - a) / l, v = (d - b) / l, f = (g, col) => { x.fillStyle = x.strokeStyle = col; x.lineWidth = (r + g) * 2; x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); x.stroke(); [[-v, u], [v, -u]].forEach(([m, n]) => { elip(x, c + m * r * .8 + u * 4, d + n * r * .8 + v * 4, r * 1.12 + g, r * 1.12 + g); x.fill(); }); };
    f(5, e === 'cruda' ? '#9A5B4A' : TR); f(0, '#F6E6C8'); x.strokeStyle = 'rgba(255,255,255,.75)'; x.lineWidth = 7; x.beginPath(); x.moveTo(a + v * r * .4 + u * 14, b - u * r * .4 + v * 14); x.lineTo(c + v * r * .4, d - u * r * .4); x.stroke(); };
  // pieza de piel: contorno + degradado + sombra propia abajo + brillo arriba
  const pieza = (x, P, e, o = {}) => { const L = curva(P, 60), c = PIEL[e], [x0, y0, x1, y1] = caja(L); union(x, L, 6); x.fillStyle = c.l; x.fill(); con(x, () => { union(x, L); x.clip(); x.fillStyle = LG(x, lerp(x0, x1, .3), y0, lerp(x0, x1, .55), y1, [[0, o.os ? c.b : c.a], [.5, c.b], [1, c.c]]); x.fillRect(x0 - 9, y0 - 9, x1 - x0 + 18, y1 - y0 + 18); if (e === 'asada') (o.tos || []).forEach(([a, b, r]) => { x.fillStyle = RG(x, a, b, r, [[0, 'rgba(150,62,10,.5)'], [1, 'rgba(150,62,10,0)']]); x.fillRect(a - r, b - r, 2 * r, 2 * r); }); if (o.dentro) o.dentro(x, c); }); };
  const brillo = (x, a, b, rx, ry, g, al = .42) => { x.fillStyle = `rgba(255,248,220,${al})`; elip(x, a, b, rx, ry, g); x.fill(); };
  const linea = (x, P, col, w) => { x.strokeStyle = col; x.lineWidth = w; x.beginPath(); x.moveTo(P[0], P[1]); x.bezierCurveTo(...P.slice(2)); x.stroke(); };
  const carne = (x, L, rx, ry, cx, cy) => { pts(x, L); x.fillStyle = TR; x.lineWidth = 10; x.strokeStyle = TR; x.stroke(); x.fillStyle = '#DD8A2B'; x.fill(); con(x, () => { x.translate(cx - rx * .02, cy + ry * .025); x.scale(.91, .94); x.translate(-cx, -cy); pts(x, L); x.fillStyle = LG(x, cx - rx, cy - ry, cx + rx * .6, cy + ry, [[0, '#FFFAEC'], [.6, '#FBEBCB'], [1, '#EFD3A2']]); x.fill(); x.clip(); [-.42, .02, .44].forEach((k, i) => linea(x, [cx + k * rx * 1.3 - 12, cy - ry * .72, cx + k * rx * 1.6 + 16, cy - ry * .2, cx + k * rx * 1.2 - 16, cy + ry * .2, cx + k * rx * 1.3 + 8, cy + ry * .75], 'rgba(214,168,104,.55)', 5)); brillo(x, cx - rx * .42, cy - ry * .34, rx * .13, ry * .26, .1, .95); }); };
  const O = {};
  O.pollo = (e, corte) => capa('pollo' + e + corte, 130, 740, 900, 580, x => { const as = e === 'asada', S = as ? 'rgba(120,48,8,.35)' : 'rgba(176,104,86,.28)', B = as ? .45 : .6;
    x.fillStyle = 'rgba(60,24,6,.35)'; elip(x, 550, 1216, 370, 70); x.fill();
    nudo(x, G.huesoL, e); pieza(x, G.pataL, e, { os: 1, tos: [[835, 870, 80]], dentro: x => brillo(x, 748, 908, 34, 11, -.7, B * .7) });
    pieza(x, G.lobulo, e, { tos: [[250, 960, 120], [660, 890, 100]], dentro: x => { brillo(x, 420, 822, 92, 20, -.12, B); brillo(x, 566, 826, 26, 11, .25, B); } });
    const cu = () => pieza(x, G.cuerpo, e, { tos: [[640, 900, 110], [420, 1060, 120]], dentro: x => { x.fillStyle = S; elip(x, 560, 1236, 300, 74, .1); x.fill(); brillo(x, 440, 882, 96, 20, -.1, B); brillo(x, 590, 884, 28, 11, .25, B); linea(x, [716, 924, 690, 960, 676, 990, 672, 1020], S, 9); if (as) [[380, 930], [470, 950], [540, 920], [430, 1010], [620, 950], [530, 1000], [350, 1000]].forEach(([a, b], i) => { x.fillStyle = i % 3 ? '#7A3A10' : '#5F8A3A'; elip(x, a, b, i % 3 ? 5 : 9, i % 3 ? 5 : 4, i); x.fill(); }); } });
    if (corte) { const c = G.corte; con(x, () => { x.beginPath(); x.moveTo(c.x + 12, 700); x.lineTo(1100, 700); x.lineTo(1100, 1400); x.lineTo(c.x - 12, 1400); x.closePath(); x.clip(); cu(); }); carne(x, perfil(c.x, c.y, c.rx, c.ry, c.rot), c.rx, c.ry, c.x, c.y); } else cu();
    if (!as) { x.strokeStyle = 'rgba(176,104,86,.5)'; x.lineWidth = 5; [[420, 980], [560, 960], [500, 1040], [640, 1010]].forEach(([a, b]) => { x.beginPath(); x.arc(a, b, 12, .3, 2.2); x.stroke(); }); }
    nudo(x, G.hueso, e); pieza(x, G.pata, e, { tos: [[860, 985, 90], [600, 1190, 130]], dentro: x => { x.fillStyle = S; elip(x, 700, 1236, 190, 56, -.15); x.fill(); brillo(x, 632, 1028, 74, 18, -.18, B); brillo(x, 792, 980, 40, 11, -.72, B); if (as) [[600, 1090], [690, 1070], [740, 1120], [650, 1150]].forEach(([a, b]) => { x.fillStyle = '#7A3A10'; elip(x, a, b, 5, 5); x.fill(); }); } });
    pieza(x, G.ala2, e, { os: 1 }); pieza(x, G.ala1, e, { tos: [[520, 1180, 80]], dentro: x => { brillo(x, 410, 1082, 44, 11, .55, B); } }); });
  const PL = () => capa('lon', -160, -190, 320, 380, x => { const L = perfil(0, 0, G.corte.rx, G.corte.ry); con(x, () => { x.translate(24, -5); pts(x, L); x.lineWidth = 10; x.strokeStyle = TR; x.stroke(); x.fillStyle = LG(x, 0, -146, 40, 146, [[0, '#F7B347'], [1, '#B85A14']]); x.fill(); }); carne(x, L, G.corte.rx, G.corte.ry, 0, 0); });
  O.loncha = x => pon(x, PL());
  O.cuchillo = x => pon(x, capa('cuch', -80, -690, 200, 720, x => { x.lineWidth = 5; x.strokeStyle = '#4C5A63'; x.fillStyle = LG(x, -34, 0, 40, 0, [[0, '#F4F8FA'], [.45, '#C9D4DA'], [1, '#93A2AB']]); x.beginPath(); x.moveTo(34, 0); x.quadraticCurveTo(-24, -60, -34, -190); x.lineTo(-34, -470); x.lineTo(34, -470); x.closePath(); x.fill(); x.stroke(); x.fillStyle = 'rgba(255,255,255,.8)'; rr(x, -20, -440, 9, 260, 5); x.fill(); x.fillStyle = '#8B9AA3'; rr(x, -36, -496, 74, 30, 8); x.fill(); x.stroke(); x.fillStyle = LG(x, -34, 0, 38, 0, [[0, '#6B3A1C'], [1, '#3E1E0C']]); x.strokeStyle = '#2A1206'; rr(x, -32, -680, 66, 188, 26); x.fill(); x.stroke(); x.fillStyle = '#E9D2A4';[-646, -588, -530].forEach(y => { elip(x, 2, y, 7, 7); x.fill(); }); }));
  // gotas y reguero de jugo que baja por la loncha y por la cara cortada
  O.gota = (x, X, Y, r, claro) => { if (r <= .4) return; x.beginPath(); x.moveTo(X, Y - r * 2); x.bezierCurveTo(X + r * .4, Y - r, X + r, Y - r * .5, X + r, Y); x.arc(X, Y, r, 0, PI); x.bezierCurveTo(X - r, Y - r * .5, X - r * .4, Y - r, X, Y - r * 2); x.fillStyle = claro ? '#FFE9A8' : '#FFC24A'; x.fill(); x.fillStyle = 'rgba(255,255,255,.85)'; elip(x, X - r * .3, Y, r * .25, r * .35); x.fill(); };
  const hilo = (x, X, Y, l, w) => { x.beginPath(); x.moveTo(X - w * .1, Y); x.quadraticCurveTo(X - w * .5, Y + l * .6, X - w * .62, Y + l); x.lineTo(X + w * .62, Y + l); x.quadraticCurveTo(X + w * .5, Y + l * .6, X + w * .1, Y); x.closePath(); };
  O.reguero = (x, X, Y, l, w, claro) => { x.fillStyle = claro ? '#FFE08F' : '#F5AE38'; hilo(x, X, Y, l, w); x.fill(); O.gota(x, X, Y + l, w * .8, claro); };
  O.fuente = (ju = 1) => capa('fuente' + ju, 0, 1020, 1080, 440, x => { const f = G.fuente; x.fillStyle = 'rgba(3,14,20,.45)'; elip(x, f.x, f.y + 96, f.rx + 6, f.ry * .92); x.fill(); const L = '#1F4E79';
    x.fillStyle = LG(x, 60, 0, 1020, 0, [[0, '#FFFFFF'], [.6, '#E8E4DA'], [1, '#C5C2BA']]); x.strokeStyle = L; x.lineWidth = 6; x.beginPath(); x.ellipse(f.x, f.y, f.rx, f.ry, 0, PI, 0, true); x.bezierCurveTo(f.x + f.rx - 6, f.y + 110, f.x + 250, f.y + f.ry + f.h, f.x, f.y + f.ry + f.h); x.bezierCurveTo(f.x - 250, f.y + f.ry + f.h, f.x - f.rx + 6, f.y + 110, f.x - f.rx, f.y); x.fill(); x.stroke();
    x.fillStyle = '#FBF8F0'; elip(x, f.x, f.y, f.rx, f.ry); x.fill(); x.lineWidth = 11; x.stroke(); x.fillStyle = LG(x, 0, 1080, 0, 1350, [[0, '#B9B2A2'], [1, '#EDE6D6']]); elip(x, f.x, f.y + 6, f.rx - 36, f.ry - 24); x.fill(); if (ju) { x.fillStyle = '#D8912F'; elip(x, f.x, f.y + 26, f.rx - 62, f.ry - 46); x.fill(); } });
  O.pat = (x, i, k, dx = 0, dy = 0) => { const q = PAT[i], f = as => capa('pat' + i + as, q[0] - 100, q[1] - 90, 200, 180, x => { x.translate(q[0], q[1]); x.rotate(q[3]); const r = q[2], v = r * q[4]; x.fillStyle = 'rgba(70,30,6,.35)'; elip(x, 4, 20, r + 4, v); x.fill(); x.fillStyle = as ? '#B4691C' : '#D9B765'; x.strokeStyle = as ? '#7A3E10' : '#9A7430'; x.lineWidth = 5; elip(x, 0, 12, r, v); x.fill(); x.stroke(); x.fillStyle = LG(x, -r, -v, r, v, as ? [[0, '#FFDF7E'], [.6, '#F6C04A'], [1, '#DE9428']] : [[0, '#FFF6CF'], [1, '#F2DC98']]); elip(x, 0, 0, r, v); x.fill(); x.stroke(); if (as) { x.strokeStyle = 'rgba(178,96,20,.6)'; x.lineWidth = 7; elip(x, 0, 0, r * .84, v * .82, 0, .2, 1.9); x.stroke(); } x.fillStyle = 'rgba(255,255,255,.6)'; elip(x, -r * .35, -v * .4, r * .26, v * .13, -.2); x.fill(); }); mezcla(x, f(0), f(1), k, dx, dy); };
  O.romero = (x, X, Y, g, s) => con(x, () => { x.translate(X, Y); x.rotate(g); x.scale(s, s); x.strokeStyle = '#3F6128'; x.lineWidth = 6; x.beginPath(); x.moveTo(0, 0); x.lineTo(150, 0); x.stroke(); for (let i = 0; i < 9; i++) { const a = 10 + i * 16; x.fillStyle = '#5F8A3A'; elip(x, a, -13, 5, 17, -.5); x.fill(); x.fillStyle = '#77A94C'; elip(x, a + 7, 13, 5, 17, .5); x.fill(); } });
  O.vapor = (x, xs, y, y1, t, k) => xs.forEach((X, i) => { const w = 15 + i * 3; x.strokeStyle = `rgba(255,255,255,${(.2 + .07 * Math.sin(t * 1.6 + i * 2)) * k})`; x.lineWidth = w; x.beginPath(); for (let j = 0; j <= 24; j++) { const u = j / 24, a = X + Math.sin(u * 5.4 - t * 2 + i * 1.7) * (8 + u * 24), b = lerp(y, y1, u); j ? x.lineTo(a, b) : x.moveTo(a, b); } x.stroke(); });
  // ---- utensilios ----
  O.tabla = () => capa('tabla', 0, 1060, 1080, 360, x => { x.fillStyle = 'rgba(3,14,20,.45)'; elip(x, 540, 1378, 500, 36); x.fill(); x.lineWidth = 6; x.strokeStyle = '#5E3A1A'; TABLA(x, 30); x.fillStyle = '#8A5A2C'; x.fill(); x.stroke(); TABLA(x, 0); x.fillStyle = LG(x, 0, 1100, 0, 1352, [[0, '#DDAE74'], [1, '#B9803F']]); x.fill(); x.stroke(); x.strokeStyle = 'rgba(120,74,28,.35)'; x.lineWidth = 5; [[1290, 120, 420], [1322, 300, 700], [1300, 640, 960], [1150, 840, 960]].forEach(([y, a, b]) => { x.beginPath(); x.moveTo(a, y); x.lineTo(b, y); x.stroke(); }); });
  O.agua = (x, X, Y, r) => { x.fillStyle = '#BFE6F5'; elip(x, X, Y, r, r * 1.15); x.fill(); x.strokeStyle = '#6FB3CF'; x.lineWidth = 2; x.stroke(); x.fillStyle = '#fff'; elip(x, X - r * .3, Y - r * .4, r * .28, r * .36); x.fill(); };
  O.papel = x => pon(x, capa('papel', -190, -160, 380, 320, x => { x.fillStyle = 'rgba(80,30,16,.22)'; rr(x, -150, -100, 316, 236, 40); x.fill(); x.fillStyle = LG(x, -160, -130, 160, 130, [[0, '#FFFFFF'], [1, '#DDE6EA']]); x.strokeStyle = '#8FA5AF'; x.lineWidth = 5; suave(x, HOJA); x.fill(); x.stroke(); [[0, 0, -120, -80], [0, 0, 110, -86], [0, 0, 116, 78], [0, 0, -112, 84]].forEach(([a, b, c, d]) => linea(x, [a + c * .2, b + d * .2, c * .5, d * .3, c * .7, d * .8, c, d], 'rgba(143,165,175,.7)', 5)); }));
  O.untado = () => capa('untado', 130, 740, 900, 580, x => { UNTO.forEach(([a, b, u, v, g]) => { x.fillStyle = 'rgba(247,196,60,.38)'; elip(x, a, b + 8, u + 14, v + 14, g); x.fill(); brillo(x, a, b, u, v, g, .75); }); });
  O.grano = (x, X, Y, r) => { x.fillStyle = '#fff'; x.fillRect(X - r, Y - r, r * 2, r * 2); };
  O.salero = x => pon(x, capa('salero', -80, -70, 160, 250, x => { x.strokeStyle = '#4C5A63'; x.lineWidth = 5; x.fillStyle = 'rgba(225,240,246,.92)'; SALERO(x); x.fill(); x.stroke(); x.fillStyle = '#fff'; pts(x, [[-41, 10], [41, 10], [48, 90], [-48, 90]]); x.fill(); x.fillStyle = '#AEBCC4'; TAPA(x); x.fill(); x.stroke(); x.fillStyle = '#4C5A63'; [[-18, -28], [0, -36], [18, -28], [0, -18]].forEach(([a, b]) => { elip(x, a, b, 4, 4); x.fill(); }); }));
  O.aceitera = x => pon(x, capa('aceitera', -90, -10, 180, 400, x => { x.strokeStyle = '#3C5A1E'; x.lineWidth = 5; x.fillStyle = 'rgba(214,232,190,.95)'; BOTELLA(x); x.fill(); con(x, () => { BOTELLA(x); x.clip(); x.fillStyle = LG(x, -60, 0, 60, 0, [[0, '#F2C33C'], [1, '#CF9718']]); pts(x, [[-90, -10], [30, -10], [90, 330], [-90, 330]]); x.fill(); }); BOTELLA(x); x.stroke(); x.fillStyle = 'rgba(255,255,255,.65)'; rr(x, -48, 200, 13, 130, 7); x.fill(); x.fillStyle = '#AEBCC4'; x.strokeStyle = '#4C5A63'; rr(x, -13, -8, 26, 34, 6); x.fill(); x.stroke(); }));
  O.chorro = (x, a, b, c, d, w) => { x.strokeStyle = '#F2B92E'; x.lineWidth = w; x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo(a - 6, (b + d) / 2, c, d); x.stroke(); x.fillStyle = '#F7CB55'; elip(x, c, d, w * 2.4, w * .9); x.fill(); };
  O.onda = (x, X, Y, k) => { x.strokeStyle = `rgba(255,214,110,${1 - k})`; x.lineWidth = 4; elip(x, X, Y, 8 + k * 26, 3 + k * 9); x.stroke(); };
  O.interior = () => capa('interior', 40, 540, 1000, 880, x => { x.fillStyle = 'rgba(3,14,20,.45)'; rr(x, 66, 580, 960, 836, 56); x.fill(); x.fillStyle = '#2C3A44'; x.strokeStyle = '#141E26'; x.lineWidth = 6; rr(x, 56, 556, 968, 848, 54); x.fill(); x.stroke(); x.fillStyle = LG(x, 0, 574, 0, 1386, [[0, '#8A3A10'], [.5, '#5E260A'], [1, '#2E1206']]); rr(x, 74, 574, 932, 812, 40); x.fill(); x.fillStyle = '#7A3210'; pts(x, [[180, 640], [900, 640], [900, 1090], [180, 1090]]); x.fill(); x.strokeStyle = 'rgba(30,10,2,.45)'; x.lineWidth = 6; ARISTAS.forEach(([a, b, c, d]) => { x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); x.stroke(); }); x.strokeStyle = '#A9B6BD'; x.lineWidth = 9; [1196, 1268, 1344].forEach((y, i) => { x.beginPath(); x.moveTo(90 - i * 6, y); x.lineTo(990 + i * 6, y); x.stroke(); }); });
  O.resistencia = (x, k) => { x.strokeStyle = '#4A2A20'; x.lineWidth = 20; RESIS(x); x.stroke(); x.strokeStyle = hexMix('#8E3A1C', '#FF6A2A', clamp(k)); x.lineWidth = 14; RESIS(x); x.stroke(); x.strokeStyle = `rgba(255,214,120,${clamp(k) * .9})`; x.lineWidth = 5; RESIS(x); x.stroke(); };
  O.calor = (x, t, k) => { x.fillStyle = LG(x, 0, 640, 0, 1240, [[0, `rgba(255,140,40,${.34 * k})`], [1, 'rgba(255,140,40,0)']]); x.fillRect(74, 574, 932, 812); };
  O.cristal = () => capa('cristal', 40, 540, 1000, 880, x => { x.fillStyle = 'rgba(255,255,255,.07)'; pts(x, [[90, 1240], [90, 960], [330, 590], [470, 590]]); x.fill(); });
  const panel = (x, X, Y, w, h, txt, col) => { x.fillStyle = '#10181E'; x.strokeStyle = '#4C5A63'; x.lineWidth = 4; rr(x, X, Y, w, h, 16); x.fill(); x.stroke(); cifra(x, txt, X + w / 2, Y + h / 2 + 3, h * .56, col); };
  O.horno = (x, t, fn, a, b) => { pon(x, capa('horno', 80, 660, 920, 760, x => { x.fillStyle = 'rgba(3,14,20,.45)'; elip(x, 540, 1390, 440, 26); x.fill(); x.fillStyle = LG(x, 0, 690, 0, 1390, [[0, '#50616D'], [1, '#2C3A44']]); x.strokeStyle = '#141E26'; x.lineWidth = 7; rr(x, 120, 690, 840, 696, 34); x.fill(); x.stroke(); x.fillStyle = '#3A4954'; rr(x, 138, 706, 804, 118, 22); x.fill(); [[204, 765], [876, 765]].forEach(([a, b]) => { x.fillStyle = '#E8EEF1'; x.strokeStyle = '#141E26'; x.lineWidth = 5; elip(x, a, b, 34, 34); x.fill(); x.stroke(); x.beginPath(); x.moveTo(a, b); x.lineTo(a + 14, b - 20); x.stroke(); }); x.fillStyle = '#D6DFE4'; x.lineWidth = 4; rr(x, 220, 838, 640, 20, 10); x.fill(); x.stroke(); x.fillStyle = '#10181E'; rr(x, HV.x - 14, HV.y - 14, HV.w + 28, HV.h + 28, 32); x.fill(); x.fillStyle = LG(x, 0, HV.y, 0, HV.y + HV.h, [[0, '#A8480F'], [1, '#4A1E08']]); rr(x, HV.x, HV.y, HV.w, HV.h, 22); x.fill(); }));
    con(x, () => { rr(x, HV.x, HV.y, HV.w, HV.h, 22); x.clip(); x.strokeStyle = '#A9B6BD'; x.lineWidth = 7; x.beginPath(); x.moveTo(HV.x, 1244); x.lineTo(HV.x + HV.w, 1244); x.stroke(); x.strokeStyle = '#FF7A30'; x.lineWidth = 9; x.beginPath(); x.moveTo(HV.x + 50, HV.y + 18); x.lineTo(HV.x + HV.w - 50, HV.y + 18); x.stroke(); fn(); x.fillStyle = `rgba(255,150,50,${.1 + .03 * Math.sin(t * 5)})`; x.fillRect(HV.x, HV.y, HV.w, HV.h); x.fillStyle = 'rgba(255,255,255,.08)'; pts(x, [[230, 1310], [180, 1310], [180, 1180], [380, 880], [510, 880]]); x.fill(); }); panel(x, 284, 716, 246, 98, a, '#FFC857'); panel(x, 550, 716, 246, 98, b, '#FFF8E8'); };
  O.pincho = (x, k) => { x.strokeStyle = '#4C5A63'; x.lineWidth = 15; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -240); x.stroke(); x.strokeStyle = '#D6DFE4'; x.lineWidth = 8; x.stroke(); x.fillStyle = '#C8402A'; x.strokeStyle = '#5E1A0E'; x.lineWidth = 5; rr(x, -22, -392, 44, 156, 20); x.fill(); x.stroke(); x.fillStyle = 'rgba(255,255,255,.4)'; rr(x, -12, -376, 9, 110, 5); x.fill(); };
  O.tajo = (x, k) => con(x, () => { const T = TAJO; x.translate(T.x, T.y); x.rotate(T.rot); if (k <= 0) { x.fillStyle = TR; elip(x, 0, 0, 9, 7); x.fill(); return; } const w = lerp(12, T.w, k), h = lerp(6, T.h, k); LENTE(x, w, h); x.fillStyle = LG(x, 0, -h, 0, h, [[0, '#EFD3A2'], [.4, '#FFF6E2'], [1, '#FBE6C2']]); x.fill(); con(x, () => { LENTE(x, w, h); x.clip(); linea(x, [-w, -h * .3, -w * .3, -h * .8, w * .3, -h * .7, w, -h * .2], 'rgba(214,168,104,.6)', 4); linea(x, [-w, h * .5, -w * .3, h * .9, w * .3, h * .9, w, h * .4], 'rgba(214,168,104,.6)', 4); x.fillStyle = '#F6E6C8'; x.strokeStyle = '#B98A54'; x.lineWidth = 4; rr(x, -w * .62, -11, w * 1.24, 22, 11); x.fill(); x.stroke(); brillo(x, -w * .2, -5, w * .3, 3, 0, .9); }); LENTE(x, w, h); x.strokeStyle = TR; x.lineWidth = 7; x.stroke(); });
  O.reloj = (x, X, Y, r, k, n, u) => { x.fillStyle = 'rgba(3,14,20,.4)'; elip(x, X + 6, Y + 12, r + 4, r + 4); x.fill(); x.fillStyle = '#FFF8E8'; x.strokeStyle = '#1F4E79'; x.lineWidth = 12; elip(x, X, Y, r, r); x.fill(); x.stroke(); x.strokeStyle = '#E4DAC4'; x.lineWidth = 13; elip(x, X, Y, r - 20, r - 20); x.stroke(); if (k > 0) { x.strokeStyle = '#F29A2E'; x.beginPath(); x.arc(X, Y, r - 20, -PI / 2, -PI / 2 + TAU * k); x.stroke(); } cifra(x, n, X, Y - 10, r * .72, '#0A2733'); cifra(x, u, X, Y + r * .4, r * .3, '#0A2733'); };
  return O;
})();
// ===== COMÚN 2 · escenas: qué se ve, dónde y cuándo (idéntico en A y en B) =====
const CIF = [[['cuatro', 'patatas'], '4 patatas'], [['kilo', 'y', 'medio'], '1,5 kg'], [['ochenta', 'minutos'], '80 minutos'], [['doscientos', 'grados'], '200 °C'], [['diez', 'minutos'], '10 minutos']];
R.scenes.forEach(s => { s.vw = s.words || []; const o = [], lim = w => w.toLowerCase().replace(/[.,:;]/g, ''); for (let i = 0; i < s.vw.length;) { const c = CIF.find(([k]) => k.every((x, j) => s.vw[i + j] && lim(s.vw[i + j].w) === x)); if (c) { const f = s.vw[i + c[0].length - 1], pu = (f.w.match(/[.,:;]$/) || [''])[0]; o.push({ w: c[1].replace(' ', '\u00a0') + pu, start: s.vw[i].start, end: f.end }); i += c[0].length; } else o.push(s.vw[i++]); } s.words = o; if (s.illus) s.illus.scene = s; });
const at = (s, re, n = 0) => { const w = s.vw.filter(w => re.test(w.w))[n]; return w ? w.start - s.start : 1e9; };
const lienzo = box => { box.parentNode.insertBefore(box, box.parentNode.firstChild); const x = cv(); x.canvas.style.cssText = 'position:absolute;left:0;top:0'; box.appendChild(x.canvas); return x; };
const limpia = x => { x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.clearRect(0, 0, 1080, 1920); };
const marco = (x, k, cx, cy, X, Y, fn) => con(x, () => { x.translate(X, Y); x.scale(k, k); x.translate(-cx, -cy); fn(); });   // encuadre fijo: el punto (cx, cy) del plato va a (X, Y)
const osc = (lt, a = 1) => Math.sin(lt * 2.1) * a;

// plato montado: fuente, patatas, pollo. o: { corte, estado, k: mezcla crudo→asado }
function plato(x, o = {}) { const k = o.k ?? 1, py = o.py || 0;
  mezcla(x, E.fuente(0), E.fuente(1), k); PAT.forEach((q, i) => q[5] || E.pat(x, i, k));
  if (o.py != null || k < 1) mezcla(x, E.pollo('cruda', 0), E.pollo('asada', 0), k, 0, py); else pon(x, E.pollo('asada', o.corte ? 1 : 0));
  if (o.antes) o.antes();
  PAT.forEach((q, i) => q[5] && E.pat(x, i, k)); if (k > .5) { const g = x.globalAlpha; x.globalAlpha = g * clamp(k * 2 - 1); ROM.forEach(q => E.romero(x, ...q)); x.globalAlpha = g; }
}
// loncha que se abre: k = 0 pegada al pollo … 1 tumbada sobre las patatas
const loncha = (x, k, dx = 0, dy = 0) => { const c = G.corte, e = k; con(x, () => { x.translate(lerp(c.x - 20, c.x - 120, e) + dx, lerp(c.y, c.y + 70, e) + dy); x.rotate(lerp(rad(2), rad(-24), e)); x.scale(lerp(1, 1.12, e), lerp(1, .98, e)); E.loncha(x); }); };
const cae = u => { u = clamp(u); return u < .7 ? (u / .7) ** 2 * 1.0 : 1 - Math.sin((u - .7) / .3 * PI) * .05; };
// cuchillo cortando: k = 0 arriba … 1 abajo del todo; serrucho
const filo = (x, k, t, sale = 0) => con(x, () => { x.translate(272 + sale * 1000, lerp(1040, 1176, k) - sale * 210); x.rotate(rad(41) + Math.sin(t * 17) * .012 * (1 - sale)); x.translate(0, Math.sin(t * 17) * 7 * (1 - sale)); E.cuchillo(x); });

const saca = (x, lt, t, k0, k1, s, sale, ju) => plato(x, { corte: 1, antes: () => { filo(x, lerp(k0, 1, k1), t, sale); loncha(x, cae(s)); E.jugo(x, lt - ju); } });
ILL.gancho = (box, o) => { const x = lienzo(box), c1 = 1.62, c2 = 3.02;
  return (lt, D, t) => { limpia(x);
    if (lt < c1) { saca(x, lt, t, .3, p(lt, 0, .5), clamp(.36 + .64 * p(lt, .1, .6)), ss(p(lt, 1.0, .5)), 0); E.vapor(x, [420, 560, 700], 850, 560, t, 1); }
    else if (lt < c2) { marco(x, 1.5, 330, 1060, 500, 1010, () => plato(x, { corte: 1, antes: () => { loncha(x, 1); E.jugo(x, lt); } })); E.vapor(x, [520, 760], 760, 540, t, 1); }
    else dentro(x, t, clamp(.55 + .45 * p(lt, c2, 1.6)), 1); }; };
ILL.cierre = (box, o) => { const x = lienzo(box);
  return (lt, D, t) => { limpia(x); saca(x, lt, t, -.12, ss(p(lt, .45, .75)), p(lt, .85, .7), ss(p(lt, 1.9, .5)), .75); E.vapor(x, [420, 560, 700], 850, 560, t, 1); }; };

// interior del horno: fuente con el pollo dorándose. k = tostado, f = fuerza de la resistencia
function dentro(x, t, k, f) { pon(x, E.interior()); E.resistencia(x, f * (.86 + .14 * Math.sin(t * 7))); con(x, () => { rr(x, 74, 574, 932, 812, 40); x.clip(); marco(x, .82, 540, 1230, 540, 1214, () => plato(x, { k })); E.calor(x, t, f); E.vapor(x, [380, 540, 700], 880, 660, t, .7); }); pon(x, E.cristal()); }

ILL.secar = (box, o) => { const x = lienzo(box), a = 1.5, dur = 3.6, px = lt => { const u = p(lt, a, dur); return [lerp(250, 900, u) + Math.sin(u * 22) * 34, lerp(1010, 1020, u) + Math.cos(u * 22) * 62 - Math.sin(u * PI) * 40]; };
  return (lt, D, t) => { limpia(x); pon(x, E.tabla()); pon(x, E.pollo('cruda', 0)); const [X, Y] = px(lt), ent = ss(p(lt, .75, .75));
    AGUA.forEach(([a, b, r]) => { const seco = lt > 1.5 ? clamp((X - a + 10) / 40) : 0; if (seco < 1) { x.globalAlpha = 1 - seco; E.agua(x, a, b + ((t * 5 + a) % 9) * .7, r); x.globalAlpha = 1; } });
    if (ent > 0) con(x, () => { x.translate(lerp(-260, X, ent), lerp(760, Y, ent)); x.rotate(Math.sin(lt * 5) * .09); E.papel(x); }); }; };
ILL.alinar = (box, o) => { const x = lienzo(box), c = 1.74, R = RNG(5), GR = [...Array(90)].map(() => [(R() - .5) * 150, R(), 2 + R() * 2.6, R()]), SAL = [...Array(90)].map(() => [330 + R() * 440, 880 + R() * 210, 1.8 + R() * 2]);
  return (lt, D, t) => { limpia(x); pon(x, E.tabla()); pon(x, E.pollo('cruda', 0)); const oil = clamp(p(lt, c + .35, 1.2)); if (oil > 0) { x.globalAlpha = oil; pon(x, E.untado()); x.globalAlpha = 1; }
    const sx = lerp(330, 760, .5 - .5 * Math.cos(Math.min(lt, c) * 3.4)), fin = ss(p(lt, c - .15, .35));
    GR.forEach(([a, u, r, g]) => { const v = (lt * 1.7 + u) % 1; if (lt > .1 && lt < c + .2) E.grano(x, sx + a * (.3 + v * .7), lerp(752, 900 + g * 170, v * v), r); }); SAL.forEach(([a, b, r], i) => { if (lt > .4 + i * .014) E.grano(x, a, b, r); });
    if (fin < 1) con(x, () => { x.translate(sx, 716 - fin * 480); x.rotate(rad(160) + Math.sin(lt * 16) * .1); E.salero(x); });
    const e2 = ss(p(lt, c, .35)); if (e2 > 0) { const ox = lerp(420, 640, ss(p(lt, c + .3, 1.3))); if (lt > c + .3) E.chorro(x, ox - 4, 712, ox - 8, 892 + (ox > 600 ? 14 : 0), 11 + Math.sin(t * 20)); con(x, () => { x.translate(lerp(1500, ox, e2), 706); x.rotate(rad(-103) + Math.sin(lt * 3) * .03); E.aceitera(x); }); } }; };
ILL.cama = (box, o) => { const x = lienzo(box), c = at(o.scene, /^recogen/i) - .08;
  return (lt, D, t) => { limpia(x);
    if (lt < c) { pon(x, E.fuente(0)); PAT.forEach((q, i) => { const u = p(lt, .06 + i * .115, .3); if (u > 0) { const b = lt - .36 - i * .115, reb = b > 0 ? -Math.abs(Math.sin(b * 16)) * 16 * Math.exp(-b * 9) : 0; E.pat(x, i, 0, 0, -(1 - u * u) * 620 + reb); } }); }
    else marco(x, 1.3, 600, 1080, 540, 975, () => { plato(x, {}); const v = lt - c; [[648, 1240, 0], [566, 1246, .33], [764, 1226, .62]].forEach(([a, b, f]) => { const u = ((v * 1.15 + f) % 1); E.gota(x, a, b - 22 + u * u * 66, 9 * Math.min(1, u * 5)); if (u > .86) E.onda(x, a, b + 46, (u - .86) / .14); }); }); }; };
ILL.horno = (box, o) => { const x = lienzo(box), c = at(o.scene, /^si$/i) - .1;
  return (lt, D, t) => { limpia(x);
    if (lt < c) { const u = p(lt, .12, .5), b = lt - .62, reb = b > 0 ? -Math.abs(Math.sin(b * 13)) * 22 * Math.exp(-b * 7) : 0; plato(x, { k: 0, py: -(1 - u * u) * 700 + reb }); }
    else { const u = (lt - c) / (D - c); E.horno(x, t, () => marco(x, .6, 540, 1230, 540, 1186, () => plato(x, { k: .05 + .6 * u })), '200 °C', '80 min'); E.vapor(x, [330, 750], 700, 640, t, .25); } }; };
ILL.fuerte = (box, o) => { const x = lienzo(box), a = at(o.scene, /^sube/i);
  return (lt, D, t) => { limpia(x); dentro(x, t, clamp(.55 + .45 * p(lt, a, 2.6)), lerp(.35, 1, ss(p(lt, a, .7)))); }; };
ILL.punto = (box, o) => { const x = lienzo(box), a = at(o.scene, /^pincha/i), j = at(o.scene, /^jugo/i) - .1, n = at(o.scene, /^nada/i) - .1;
  return (lt, D, t) => { limpia(x); marco(x, 1.3, 640, 1080, 560, 975, () => { plato(x, {}); const T = TAJO, en = ss(p(lt, a, .4)) * (1 - ss(p(lt, j - .1, .4))), ab = ss(p(lt, n, .5));
      if (lt > a + .3) E.tajo(x, ab); if (lt > j) [[-8, 14, 74, 12, 0], [22, 8, 52, 9, .35]].forEach(([u, v, l, w, d]) => { const k = ss(p(lt, j + d, .8)); if (k > 0) E.reguero(x, T.x + u, T.y + v + ab * 14, l * k, w, 1); });
      if (en > 0 || lt < a + .5) con(x, () => { x.translate(lerp(900, T.x + 4, en), lerp(640, T.y, en)); x.rotate(rad(36)); E.pincho(x, en); }); }); E.vapor(x, [330, 520], 800, 560, t, 1); }; };
ILL.reposo = (box, o) => { const x = lienzo(box);
  return (lt, D, t) => { limpia(x); plato(x, {}); E.vapor(x, [330, 470, 610], 850, 560, t, 1); E.reloj(x, 884, 650, 108, p(lt, .3, D - 1.2), '10', 'min'); }; };

E.jugo = (x, lt) => { const c = G.corte, r = (L, u) => L.forEach(([a, b, l, w, d]) => { const k = ss(p(u, d * .5, .6)); if (k > 0) E.reguero(x, c.x + a, c.y + b, l * k, w); });
  r([[-172, 74, 84, 13, 0], [-104, 112, 70, 12, .35]], p(lt, .6, 1.3)); r([[14, 24, 70, 11, .2]], p(lt, .8, 1.5));
  if (lt > 1) [[-140, 214, 0], [-86, 226, .5]].forEach(([a, b, f]) => { const g = (lt * .95 + f) % 1; E.gota(x, c.x + a, c.y + b + g * g * 46, 9 * Math.min(1, g * 4) * (1 - ss(clamp(g * 5 - 4)))); }); };
// ---- fondo: azul petróleo con luz arriba a la izquierda, mesa en sombra y motas de luz que suben despacio ----
(() => { const x = cv(); x.fillStyle = LG(x, 0, 0, 0, 1920, [[0, '#0B2F3F'], [.42, '#134A60'], [.68, '#0D3344'], [1, '#061A23']]); x.fillRect(0, 0, 1080, 1920); x.fillStyle = RG(x, 420, 760, 900, [[0, 'rgba(80,170,196,.36)'], [1, 'rgba(80,170,196,0)']]); x.fillRect(0, 0, 1080, 1920); x.fillStyle = RG(x, 980, 1600, 620, [[0, 'rgba(255,180,80,.12)'], [1, 'rgba(255,180,80,0)']]); x.fillRect(0, 0, 1080, 1920); x.canvas.style.cssText = 'position:absolute;left:0;top:0'; document.getElementById('deco').appendChild(x.canvas);
  const m = cv(); m.canvas.style.cssText = 'position:absolute;left:0;top:0'; document.getElementById('deco').appendChild(m.canvas); const R = RNG(77), P = [...Array(26)].map(() => [R() * 1080, R() * 1920, 2 + R() * 4, 18 + R() * 30, R() * TAU]);
  window.ON_RENDER = t => { m.clearRect(0, 0, 1080, 1920); P.forEach(([a, b, r, v, f]) => { m.globalAlpha = .1 + .22 * Math.abs(Math.sin(t * .9 + f)); m.fillStyle = '#FFD98A'; elip(m, a + Math.sin(t * .5 + f) * 24, (b - t * v + 5760) % 1960 - 20, r, r); m.fill(); }); }; })();
SCENES.gancho = ({ s, add }) => { add(md(s.title), 'c title hk', 'top:262px;padding:0 30px', { instant: true }); add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1560px', { instant: true }); };
SCENES.cierre = ({ s, add }) => { add(md(s.title), 'c title hk', 'top:262px;padding:0 30px', { at: .02, dy: 50 }); add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1560px', { at: .3, scale: .7, dy: 20 }); };
