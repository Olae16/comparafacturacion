// ===== útiles de lienzo (los de d2_pollo_asado_a) =====
const PI = Math.PI, TAU = PI * 2, rad = g => g * PI / 180;
const RNG = s => { s = (s * 7919 + 13) % 2147483647; const f = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; f(); f(); return f; };
const cv = (w = 1080, h = 1920) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.lineJoin = x.lineCap = 'round'; return x; };
const LG = (x, a, b, c, d, st) => { const g = x.createLinearGradient(a, b, c, d); st.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const RG = (x, a, b, r, st, a0 = a, b0 = b) => { const g = x.createRadialGradient(a0, b0, 0, a, b, r); st.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const con = (x, fn) => { x.save(); fn(x); x.restore(); };
const elip = (x, cx, cy, rx, ry, rot = 0, a = 0, b = TAU) => { x.beginPath(); x.ellipse(cx, cy, Math.max(0, rx), Math.max(0, ry), rot, a, b); };
const pts = (x, P, cerrar = true) => { x.beginPath(); P.forEach((q, i) => i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1])); if (cerrar) x.closePath(); };
const suave = (x, P) => { const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], n = P.length; x.beginPath(); let q = m(P[n - 1], P[0]); x.moveTo(q[0], q[1]); P.forEach((a, i) => { q = m(a, P[(i + 1) % n]); x.quadraticCurveTo(a[0], a[1], q[0], q[1]); }); x.closePath(); };
const irregular = (R, cx, cy, rx, ry, n, j = .35, rot = 0) => [...Array(n)].map((_, i) => { const a = i / n * TAU + (R() - .5) * 3.3 / n, r = 1 - j + R() * j * 1.6, u = Math.cos(a) * r * rx, v = Math.sin(a) * r * ry, c = Math.cos(rot), s = Math.sin(rot); return [cx + u * c - v * s, cy + u * s + v * c]; });
const elige = (R, L) => L[Math.floor(R() * L.length)];
const ss = k => k * k * (3 - 2 * k), rr = (x, a, b, w, h, r) => { x.beginPath(); x.roundRect(a, b, w, h, r); };
const rgb = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16));
const hexA = (h, a) => `rgba(${rgb(h)},${a})`;
const cifra = (x, txt, X, Y, tam, col) => { x.font = `800 ${tam}px Inter`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = col; x.fillText(txt, X, Y); };
// ===== DIBUJO · tortilla, sartén, plato, patata y huevo. Todo plano: silueta con contorno, pocos colores y brillos con forma.
// Cada pieza se describe por puntos (u, v, z) y se proyecta a tres cuartos, para que gire sin deformarse. =====
const SE = Math.sin(rad(28)), CE = Math.cos(rad(28));
const mm = (a, b) => a.map((_, i) => [0, 1, 2].map(j => a[i][0] * b[0][j] + a[i][1] * b[1][j] + a[i][2] * b[2][j]));
const ID = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], RX = g => { const c = Math.cos(rad(g)), s = Math.sin(rad(g)); return [[1, 0, 0], [0, c, -s], [0, s, c]]; }, RY = g => { const c = Math.cos(rad(g)), s = Math.sin(rad(g)); return [[c, 0, s], [0, 1, 0], [-s, 0, c]]; }, RZ = g => { const c = Math.cos(rad(g)), s = Math.sin(rad(g)); return [[c, -s, 0], [s, c, 0], [0, 0, 1]]; };
const pose = (x, y, s = 1, R = ID) => ({ x, y, s, R });
const P3 = (q, u, v, w) => { const r = q.R, k = q.s, X = (r[0][0] * u + r[0][1] * v + r[0][2] * w) * k, Y = (r[1][0] * u + r[1][1] * v + r[1][2] * w) * k, Z = (r[2][0] * u + r[2][1] * v + r[2][2] * w) * k; return [q.x + X, q.y + Y * SE - Z * CE]; };
const mira = (q, a, b, c) => (q.R[1][0] * a + q.R[1][1] * b + q.R[1][2] * c) * CE + (q.R[2][0] * a + q.R[2][1] * b + q.R[2][2] * c) * SE;
const aro = (q, r, z, n = 80) => [...Array(n)].map((_, i) => { const a = i / n * TAU; return P3(q, Math.cos(a) * r, Math.sin(a) * r, z); });
const casco = L => { L = [...L].sort((a, b) => a[0] - b[0] || a[1] - b[1]); const c = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), h = D => { const s = []; D.forEach(q => { while (s.length > 1 && c(s[s.length - 2], s[s.length - 1], q) <= 0) s.pop(); s.push(q); }); s.pop(); return s; }; return [...h(L), ...h([...L].reverse())]; };
const traza = (x, L, col, w, cerrar) => { pts(x, L, cerrar); x.strokeStyle = col; x.lineWidth = w; x.stroke(); };
const llena = (x, L, col, tr, w = 6) => { pts(x, L); x.fillStyle = col; x.fill(); if (tr) { x.strokeStyle = tr; x.lineWidth = w; x.stroke(); } };
const C = { tr: '#7A3B0C', crema: '#FFF0B4', linea: '#DFA23C', huevo: '#FFCB3D', oro: '#F9BE3E', tueste: '#D9822A', tueste2: '#B9601C', liquido: '#FFB71F' };

// ---- tortilla -------------------------------------------------------
// contorno en planta: irregular muy poco; canto redondeado y alto
const ond = a => 1 + .010 * Math.sin(3 * a + 1) + .008 * Math.sin(5 * a + 2);
const canto = f => .875 + .125 * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(f * 2 - 1), 2.6)), .55);   // f: 0 abajo … 1 arriba
// planta de un trozo: arco [a0, a1] y corte de vuelta (puntos en fracción del radio)
const planta = (T, r, z) => { const L = [], n = 70, c = T.corte ? T.corte(z) : []; for (let i = 0; i <= n; i++) { const a = lerp(T.a0, T.a1, i / n); L.push([Math.cos(a) * r * ond(a), Math.sin(a) * r * ond(a)]); } c.forEach(([u, v]) => { const k = T.R * .995, d = Math.hypot(u, v) * k, m = d > r * .96 ? r * .96 / d : 1; L.push([u * k * m, v * k * m]); }); return L; };
// rotura de arriba abajo, ondulada y desigual; va de v = +1 a v = −1 (o al revés)
const zigzag = (x0, dir, am = 1) => z => [...Array(34)].map((_, i) => { const v = (1 - 2 * i / 33) * dir, w = v * 1; return [x0 + am * (.062 * Math.sin(4.3 * w + .7) + .05 * Math.sin(9.1 * w + 2) + .022 * Math.sin(19 * w + 1) + .006 * Math.sin(z * 3 + w * 5)), v * .985]; });
const cuna = () => [[0, 0]];
const T_ENTERA = R => ({ R, a0: 0, a1: TAU }), T_IZQ = (R, x0 = 0) => { const a = Math.acos(x0); return { R, a0: a, a1: TAU - a, corte: zigzag(x0, -1), cara: [1, 0] }; }, T_DER = (R, x0 = 0) => { const a = Math.acos(x0); return { R, a0: -a, a1: a, corte: zigzag(x0, 1), cara: [-1, 0] }; };

// láminas de patata de la cara de arriba, tuestes y brillos: fijos en la pieza, en fracción del radio
const ARRIBA = (() => { const R = RNG(41), L = []; let k = 0; while (L.length < 17 && k++ < 900) { const a = R() * TAU, d = Math.sqrt(R()) * .8, u = Math.cos(a) * d, v = Math.sin(a) * d, r = .12 + R() * .05; if (L.every(q => Math.hypot(q.u - u, q.v - v) > (q.r + r) * .86)) L.push({ u, v, r, g: R() * PI, e: .68 + R() * .2, s: R() * 99 }); } return L; })();
const TUESTE = (() => { const R = RNG(12); return [...Array(11)].map((_, i) => { const a = i / 11 * TAU + R() * .4, d = i % 3 ? .6 + R() * .22 : .22 + R() * .2; return irregular(R, Math.cos(a) * d, Math.sin(a) * d, .17 + R() * .12, .09 + R() * .06, 10, .22, a + PI / 2); }); })();
const mapa = (q, L, k, z) => L.map(([u, v]) => P3(q, u * k, v * k, z));
const oval = (u, v, r, e, g, s, n = 18) => [...Array(n)].map((_, i) => { const a = i / n * TAU, w = r * (1 + .07 * Math.sin(3 * a + s)), c = Math.cos(a) * w, d = Math.sin(a) * w * e; return [u + c * Math.cos(g) - d * Math.sin(g), v + c * Math.sin(g) + d * Math.cos(g)]; });

// cara cortada o rota: huevo cuajado y láminas de patata tumbadas, en capas
function cara(x, q, L, h, sem, o = {}) { // L: z → línea en planta (px)
  const N = 14, abajo = L(0).map(([u, v]) => P3(q, u, v, -h / 2)), arr = L(1).map(([u, v]) => P3(q, u, v, h / 2));
  const poli = []; for (let i = 0; i <= N; i++) { const f = i / N, l = L(f)[0]; poli.push(P3(q, l[0], l[1], (f - .5) * h)); } poli.push(...arr.slice(1)); for (let i = N; i >= 0; i--) { const f = i / N, l = L(f); poli.push(P3(q, ...l[l.length - 1], (f - .5) * h)); } poli.push(...abajo.reverse());
  const en = (s, f) => { const l = L(clamp(f)), n = l.length - 1; let d = [0]; for (let i = 0; i < n; i++) d.push(d[i] + Math.hypot(l[i + 1][0] - l[i][0], l[i + 1][1] - l[i][1])); const t = clamp(s) * d[n]; let i = 0; while (i < n - 1 && d[i + 1] < t) i++; const k = (t - d[i]) / (d[i + 1] - d[i] || 1); return P3(q, lerp(l[i][0], l[i + 1][0], k), lerp(l[i][1], l[i + 1][1], k), (f - .5) * h); };
  let largo = 0; { const l = L(.5); for (let i = 1; i < l.length; i++) largo += Math.hypot(l[i][0] - l[i - 1][0], l[i][1] - l[i - 1][1]); }
  con(x, () => { pts(x, poli); x.fillStyle = o.huevo || '#FBC134'; x.fill(); x.clip(); if (o.finas) capasPatata(sem + 20, .2, 230 / largo, 480 / largo, 5).forEach(q => pintaTira(x, (a, f) => en((a + 1) / 2, f), q, 3)); const R = RNG(sem), filas = o.finas ? 0 : o.filas || 4;
    for (let k = 0; k < filas; k++) { const f = (k + .62) / (filas + .25); let s = -(k % 2) * 60 / largo - R() * 40 / largo; while (s < 1) { const w = (130 + R() * 100) / largo * (o.esc || 1), g = (R() - .5) * .17, al = (.088 * 4 / filas) * (.85 + R() * .4), M = []; for (let i = 0; i < 20; i++) { const a = i / 20 * TAU, c = Math.cos(a), d = Math.sin(a); M.push(en(s + w / 2 + c * w / 2, f + Math.sign(d) * Math.pow(Math.abs(d), .75) * al + c * g * .6)); } llena(x, M, R() < .3 ? '#FFE48E' : C.crema, '#D08E2C', 3.5); s += w + (10 + R() * 16) / largo; } }
    const tz = (f, col, w) => { const M = []; for (let i = 0; i <= 40; i++) M.push(en(i / 40, f)); traza(x, M, col, w, false); }; tz(1, '#C8701E', 15); tz(0, '#C8701E', 15); });
  pts(x, poli); x.strokeStyle = C.tr; x.lineWidth = 5; x.stroke(); }

// T: trozo · h: altura · o.capa: cuál de las caras es la tostada (las dos lo son)
function tortilla(x, q, T, h, o = {}) {
  const R = T.R, N = T.corte ? 64 : 48, sg = mira(q, 0, 0, 1) >= 0 ? 1 : -1, ni = [...Array(N + 1)].map((_, i) => sg > 0 ? i / N : 1 - i / N), crudo = o.crudo || 0;
  const pl = f => planta(T, R * canto(f), f).map(([u, v]) => P3(q, u, v, (f - .5) * h));
  const capas = ni.map(f => [f, pl(f)]);
  capas.forEach(([, L]) => { pts(x, L); x.strokeStyle = C.tr; x.lineWidth = 12; x.stroke(); });
  capas.forEach(([f, L]) => { const d = Math.abs(f - .5) * 2, c = crudo ? '#FFC93E' : d > .66 ? hexMix('#F3B23E', '#C97322', (d - .66) / .34) : hexMix('#FFD65A', '#F3B23E', d / .66); pts(x, L); x.fillStyle = x.strokeStyle = c; x.lineWidth = 2; x.fill(); x.stroke(); });
  // láminas que asoman por el canto
  const Z = RNG(7); con(x, () => { for (let i = 0; i < 34; i++) { const a = i / 34 * TAU + Z() * .1, f = [.3, .56, .42, .68][i % 4] + Z() * .05, w = .085 + Z() * .05, al = .042 + Z() * .014, in_ = T.corte ? [a, a + TAU, a - TAU].some(b => b > T.a0 + .09 && b < T.a1 - .09) : 1; if (!in_ || mira(q, Math.cos(a), Math.sin(a), 0) < .22) continue; const M = []; for (let j = 0; j < 16; j++) { const g = j / 16 * TAU, b = a + Math.cos(g) * w, ff = f + Math.sin(g) * al, r = R * canto(ff) * ond(b); M.push(P3(q, Math.cos(b) * r, Math.sin(b) * r, (ff - .5) * h)); } llena(x, M, '#FFE58F', '#EBAF44', 3); } });
  // cara de arriba
  const zt = sg * h / 2, rt = R * canto(1), top = planta(T, rt, sg > 0 ? 1 : 0).map(([u, v]) => P3(q, u, v, zt)), xs = top.map(a => a[0]), x0 = Math.min(...xs), x1 = Math.max(...xs), ys = top.map(a => a[1]), y0 = Math.min(...ys), y1 = Math.max(...ys);
  con(x, () => { pts(x, top); x.fillStyle = LG(x, x0, y0, lerp(x0, x1, .7), y1, crudo ? [[0, '#FFD95C'], [1, '#FFC12E']] : [[0, '#FFD257'], [.55, '#F8B93A'], [1, '#EFA02F']]); x.fill(); x.clip();
    if (!crudo) { traza(x, mapa(q, oval(0, 0, .985, 1, 0, 0, 70), rt, zt), 'rgba(206,122,36,.75)', R * .09, true); }
    ARRIBA.forEach(a => llena(x, mapa(q, oval(a.u, a.v, a.r, a.e, a.g, a.s), R, zt), crudo ? '#FFEFB0' : '#FFDF86', crudo ? '#E9AE45' : '#DC972F', 3.5));
    if (!crudo) con(x, () => { x.globalCompositeOperation = 'multiply'; TUESTE.forEach((L, i) => { suave(x, mapa(q, L, R, zt)); x.fillStyle = i % 3 ? '#EFD09A' : '#DDB788'; x.fill(); suave(x, mapa(q, L.map(([u, v]) => { const c = L.reduce((s, b) => [s[0] + b[0] / L.length, s[1] + b[1] / L.length], [0, 0]); return [lerp(c[0], u, .52), lerp(c[1], v, .52)]; }), R, zt)); x.fillStyle = '#E3C196'; x.fill(); }); });
    [[-.42, -.5, .26, .07, -.5], [-.05, -.72, .12, .05, -.1], [.3, .42, .14, .045, .5]].forEach(([u, v, r, e, g]) => { pts(x, mapa(q, oval(u, v, r, e / r, g * 1.2, 0), R, zt)); x.fillStyle = crudo ? 'rgba(255,255,255,.7)' : 'rgba(255,250,222,.62)'; x.fill(); }); });
  pts(x, top); x.strokeStyle = crudo ? 'rgba(206,122,36,.5)' : 'rgba(140,70,18,.55)'; x.lineWidth = 3; x.stroke();
  // caras cortadas que miran a cámara
  if (T.corte && T.cara && mira(q, ...T.cara, 0) > .02) cara(x, q, f => { const r = R * canto(f); return T.corte(f).map(([u, v]) => { const k = R * .995, d = Math.hypot(u, v) * k, m = d > r * .96 ? r * .96 / d : 1; return [u * k * m, v * k * m]; }); }, h, T.sem || 5, { filas: T.filas });
  if (T.cunas) T.cunas.forEach(([a, al, n]) => { if (mira(q, ...n, 0) > .02) cara(x, q, f => { const r = R * canto(f) * ond(a), A = [0, 0], B = [Math.cos(a) * r, Math.sin(a) * r]; return al ? [B, A] : [A, B]; }, h, 3 + al, { finas: 1 }); }); }

// lámina de patata suelta
const lamina = (x, q, r, s = 1) => { const L = z => oval(0, 0, r, .84, 0, s, 26).map(([u, v]) => P3(q, u, v, z)), sg = mira(q, 0, 0, 1) >= 0 ? 1 : -1, g = r * .11; [-g, g].forEach(z => traza(x, L(z * sg), C.tr, 9, true)); [-g, 0].forEach(z => { pts(x, L(z * sg)); x.fillStyle = x.strokeStyle = '#E9AE45'; x.lineWidth = 3; x.fill(); x.stroke(); }); const T = L(g * sg); llena(x, T, '#FFEBA2', '#DC972F', 3); pts(x, oval(-r * .25, -r * .2, r * .34, .4, -.4, 0).map(([u, v]) => P3(q, u, v, g * sg))); x.fillStyle = 'rgba(255,255,255,.75)'; x.fill(); };
// huevo sin cuajar: gota, hilo y charco
const gota = (x, X, Y, r, al = 1.9) => { if (r < .5) return; x.beginPath(); x.moveTo(X, Y - r * al); x.bezierCurveTo(X + r * .35, Y - r, X + r, Y - r * .5, X + r, Y); x.arc(X, Y, r, 0, PI); x.bezierCurveTo(X - r, Y - r * .5, X - r * .35, Y - r, X, Y - r * al); x.fillStyle = C.liquido; x.strokeStyle = C.tr; x.lineWidth = 4; x.fill(); x.stroke(); x.fillStyle = 'rgba(255,255,255,.85)'; elip(x, X - r * .32, Y - r * .05, r * .2, r * .32); x.fill(); };
const hilo = (x, X, Y, X2, Y2, w0, w1, com = 30) => { const d = Math.hypot(X2 - X, Y2 - Y) || 1, n = [-(Y2 - Y) / d, (X2 - X) / d], A = [], B = []; for (let i = 0; i <= 20; i++) { const u = i / 20, w = lerp(w0, w1, u) * (.3 + .7 * Math.pow(Math.abs(u * 2 - 1), 1.7)), a = lerp(X, X2, u), b = lerp(Y, Y2, u) + Math.sin(u * PI) * com; A.push([a + n[0] * w, b + n[1] * w]); B.push([a - n[0] * w, b - n[1] * w]); } pts(x, [...A, ...[...B].reverse()]); x.fillStyle = C.liquido; x.fill(); traza(x, A, C.tr, 4, false); traza(x, B, C.tr, 4, false); };
const charco = (x, X, Y, rx, s = 3) => { if (rx < 6) return; suave(x, irregular(RNG(s), X, Y, rx, rx * .36, 11, .2)); x.fillStyle = C.liquido; x.strokeStyle = C.tr; x.lineWidth = 5; x.fill(); x.stroke(); x.fillStyle = 'rgba(255,255,255,.7)'; elip(x, X - rx * .35, Y - rx * .1, rx * .2, rx * .045, -.1); x.fill(); };

// ---- sartén: fondo rb, boca rt, altura hs, mango hacia el ángulo g -----
const SAR = { rb: .93, rt: 1.14, h: .30 };
function mango(x, q, R, g) { const a = rad(g), u = Math.cos(a), v = Math.sin(a), z = R * SAR.h * .82, B = (d, w, e) => P3(q, u * d - v * w, v * d + u * w, z + e), barra = (d0, d1, w0, w1, e, col, tr, n = 10) => { const L = []; for (let i = 0; i < n; i++) { const t = i / n * TAU, c = Math.cos(t), s = Math.sin(t), m = (c + 1) / 2, d = lerp(d0, d1, c > 0 ? 1 : 0) + c * (c > 0 ? w1 : w0) * .8; [-e, e].forEach(k => L.push(B(d, s * lerp(w0, w1, c > 0 ? 1 : 0), k))); } llena(x, casco(L), col, tr, 6); };
  barra(R * 1.06, R * 1.36, R * .05, R * .06, R * .02, '#8E9BA3', '#1B2328'); barra(R * 1.36, R * 2.02, R * .085, R * .105, R * .035, '#39454D', '#12181C', 24); const L = [B(R * 1.42, -R * .03, R * .035), B(R * 1.9, -R * .04, R * .035)]; traza(x, L, 'rgba(255,255,255,.35)', R * .03, false); elip(x, ...B(R * 2.0, 0, R * .035), R * .035, R * .025); x.fillStyle = '#12181C'; x.fill(); }
function sarten(x, q, R, g, dentro, o = {}) { const b = R * SAR.rb, t = R * SAR.rt, h = R * SAR.h, ab = mira(q, 0, 0, 1) > 0, det = mira(q, Math.cos(rad(g)), Math.sin(rad(g)), 0) < 0; if (det) mango(x, q, R, g);
  const A = aro(q, t, h), F = aro(q, b, 0), H = casco([...A, ...F]), xs = H.map(a => a[0]), m0 = Math.min(...xs), m1 = Math.max(...xs); llena(x, H, LG(x, m0, 0, m1, 0, [[0, '#5A6871'], [.3, '#3C4850'], [1, '#232B31']]), '#12181C', 7);
  if (ab) { llena(x, A, '#8795A0', '#12181C', 4); const I = aro(q, t * .965, h); llena(x, I, LG(x, m0, 0, m1, 0, [[0, '#20272C'], [1, '#4A565E']]), 0); con(x, () => { pts(x, I); x.clip(); const S = aro(q, b, h * .06); llena(x, S, o.fondo || '#333D44', 'rgba(12,16,20,.5)', 4); if (!o.sinBrillo) { traza(x, aro(q, b * .8, h * .06).slice(44, 58), 'rgba(255,255,255,.16)', R * .05, false); } if (dentro) dentro(); });
    if (o.fuera) o.fuera(); }
  else { llena(x, F, '#2B343A', '#12181C', 5); traza(x, aro(q, b * .72, 0), 'rgba(255,255,255,.14)', 8, true); traza(x, aro(q, b * .36, 0), 'rgba(255,255,255,.12)', 7, true); }
  if (!det) mango(x, q, R, g); }

// ---- plato blanco con filo azul -----
function plato(x, q, R, o = {}) { const ab = mira(q, 0, 0, 1) > 0, h = R * .11, A = aro(q, R, h), F = aro(q, R * .6, 0), H = casco([...A, ...F]), xs = H.map(a => a[0]), a0 = Math.min(...xs), a1 = Math.max(...xs), az = '#1F4E79';
  llena(x, H, LG(x, a0, 0, a1, 0, [[0, '#FFFFFF'], [.6, '#E4E0D6'], [1, '#C2BFB6']]), az, 6);
  if (ab) { llena(x, A, '#FBF8F0', az, 10); llena(x, aro(q, R * .76, h * .35), LG(x, 0, Math.min(...A.map(a => a[1])), 0, Math.max(...A.map(a => a[1])), [[0, '#CFC9BB'], [1, '#F2ECDF']]), 0); }
  else { llena(x, F, '#F4F1E8', 'rgba(31,78,121,.45)', 5); } }
const sombra = (x, X, Y, rx, ry = rx * .3, a = .42) => { x.fillStyle = `rgba(3,14,20,${a})`; elip(x, X, Y, rx, ry); x.fill(); };
const vapor = (x, xs, y, y1, t, k) => xs.forEach((X, i) => { x.strokeStyle = `rgba(255,255,255,${(.2 + .07 * Math.sin(t * 1.6 + i * 2)) * k})`; x.lineWidth = 15 + i * 3; x.beginPath(); for (let j = 0; j <= 24; j++) { const u = j / 24, a = X + Math.sin(u * 5.4 - t * 2 + i * 1.7) * (8 + u * 24), b = lerp(y, y1, u); j ? x.lineTo(a, b) : x.moveTo(a, b); } x.stroke(); });

// ---- corte: sartén y tortilla partidas por la mitad. M(s, z): s de −1 a 1 a lo ancho, z de 0 (fondo) a 1 ----
const capasPatata = (sem, paso, largo0, largo1, filas = 6) => { const R = RNG(sem), L = []; for (let k = 0; k < filas; k++) { let s = -1.02 + R() * paso; while (s < .98) { const w = largo0 + R() * (largo1 - largo0), f = (k + .5) / filas, lib = 1 - Math.abs(f * 2 - 1) * .75; L.push([s + w * .5, lerp(.085, .915, f) + (R() - .5) * .075, w * .5, .040 + R() * .024, (R() - .5) * .34 * lib, (R() - .5) * .17 * lib, R(), R()]); s += w * (.66 + R() * .42); } } return L.sort((a, b) => a[7] - b[7]); };
const LAM = capasPatata(31, .2, .26, .62);
// contorno de una lámina: línea curva con grosor y puntas redondas
const tira = (en, [s, z, w, h, g, c]) => { const A = [], B = []; for (let i = 0; i <= 14; i++) { const t = i / 14 * 2 - 1, m = h * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(t), 5)), .5) * (1 + .22 * Math.sin(t * 3 + s * 9)), y = z + g * t * w + c * (1 - t * t) + .012 * Math.sin(t * 5 + z * 20); A.push(en(s + t * w, y + m)); B.push(en(s + t * w, y - m)); } return [...A, ...B.reverse()]; };
const pintaTira = (x, en, l, lw) => { llena(x, tira(en, l), l[6] < .3 ? '#FFE08A' : l[6] < .55 ? '#FFE9A4' : '#FFF3C4', '#D9982F', lw); const [s, z, w, h, g, c] = l, b = []; for (let i = 0; i <= 6; i++) { const t = -.6 + .45 * i / 6; b.push(en(s + t * w, z + g * t * w + c * (1 - t * t) + h * .35)); } if (l[6] > .5) traza(x, b, 'rgba(255,255,255,.8)', lw, false); };
const GR = s => .05 * Math.sin(s * 9 + 1) + .035 * Math.sin(s * 21);          // grieta, de abajo arriba
// o.lado: 0 entera, −1 izquierda de la grieta, 1 derecha · o.set: altura ya cuajada desde abajo (1 = toda)
function seccion(x, M, o = {}) { const l = o.lado || 0, set = o.set ?? 1, xc = o.xc || 0, N = 30, ca = z => 1 - .13 * Math.pow(Math.abs(z * 2 - 1), 2.6), domo = (s, z) => z * (1.05 - .17 * Math.pow(Math.min(1, Math.abs(s)), 2.4)), V = (s, z) => M(clamp(s, -1, 1), domo(s, z)), P = [];
  const iz = z => l > 0 ? xc + GR(z) : -ca(z), de = z => l < 0 ? xc + GR(z) : ca(z);
  for (let i = 0; i <= N; i++) P.push(V(lerp(iz(0), de(0), i / N), 0)); for (let i = 1; i <= 16; i++) P.push(V(de(i / 16), i / 16)); for (let i = 1; i <= N; i++) P.push(V(lerp(de(1), iz(1), i / N), 1)); for (let i = 15; i > 0; i--) P.push(V(iz(i / 16), i / 16));
  llena(x, P, set < 1 ? '#FFB321' : '#FBC134', C.tr, 12); con(x, () => { pts(x, P); x.clip();
    if (set > 0 && set < 1) { const B = []; for (let i = 0; i <= N; i++) B.push(V(-1 + 2 * i / N, 0)); for (let i = N; i >= 0; i--) { const q = -1 + 2 * i / N; B.push(V(q, Math.min(1, set * (1 + .25 * q * q) + .02 * Math.sin(q * 14)))); } llena(x, B, '#FFDD73', 'rgba(214,138,40,.55)', 4); } });
  const borde = o.arriba ? 1 : 0;
  con(x, () => { pts(x, P); x.clip(); LAM.forEach(q => { if (l && (q[0] < xc + GR(q[1])) !== (l < 0)) return; pintaTira(x, V, q, 3.5); }); if (borde) { pts(x, P); x.strokeStyle = '#E39A35'; x.lineWidth = 34; x.stroke(); x.strokeStyle = '#C8701E'; x.lineWidth = 20; x.stroke(); } });
  // en la rotura asoman las puntas de las láminas
  if (l) LAM.forEach(q => { const d = (xc + GR(q[1]) - q[0]) * -l; if ((q[0] < xc + GR(q[1])) === (l < 0) && Math.abs(d) < q[2] * 1.05) { const c = [...q]; c[2] *= .8; c[0] -= l * .02; con(x, () => { const lim = []; for (let i = 0; i <= 16; i++) lim.push(V(xc + GR(i / 16) + l * .05, i / 16)); for (let i = 16; i >= 0; i--) lim.push(V(xc + GR(i / 16) - l * .10, i / 16)); pts(x, lim); x.clip(); pintaTira(x, V, c, 3.5); }); } });
  pts(x, P); x.strokeStyle = C.tr; x.lineWidth = 6; if (!l) x.stroke();
  const B = (z, col, w, k) => { const L = []; for (let i = 0; i <= N; i++) L.push(V(lerp(iz(z), de(z), i / N), z + k)); traza(x, L, col, w, false); }; if (set > 0 && !borde) B(0, '#C8701E', 16 * Math.min(1, .35 + set), .03); }
// sartén en corte; N(s, z) con las mismas unidades que la tortilla
function sartenCorte(x, N, o = {}) { const g = .09, D = [[-1.30, .98], [-1.10, .10], [-1.02, 0], [1.02, 0], [1.10, .10], [1.30, .98]], F = [[1.35, .98], [1.15, .02], [1.05, -g * 1.5], [-1.05, -g * 1.5], [-1.15, .02], [-1.35, .98]], m = o.mango || 1;
  const L = [[1.28, .86], [1.5, .9], [1.5, .78], [1.25, .72]].map(([a, b]) => N(a * m, b)); llena(x, L, '#8E9BA3', '#12181C', 6); llena(x, [[1.48, .96], [2.3, 1.06], [2.36, .98], [2.3, .84], [1.48, .72]].map(([a, b]) => N(a * m, b)), '#39454D', '#12181C', 7);
  llena(x, [...D, ...F].map(([a, b]) => N(a, b)), '#4A5860', '#12181C', 7); traza(x, [[-1.0, -.06], [-.3, -.06]].map(([a, b]) => N(a, b)), 'rgba(255,255,255,.3)', 6, false); }
// placa encendida: aro al rojo bajo la sartén
const fuego = (x, X, Y, rx, ry, t, k = 1) => con(x, () => { x.globalAlpha *= clamp(k * 1.2); const v = .5 + .5 * Math.sin(t * 3); x.fillStyle = '#0A1A22'; x.strokeStyle = '#2A3A43'; x.lineWidth = 5; elip(x, X, Y, rx * 1.42, ry * 1.42); x.fill(); x.stroke(); x.strokeStyle = '#B93A14'; x.lineWidth = 34; elip(x, X, Y, rx * 1.16, ry * 1.16); x.stroke(); x.strokeStyle = hexMix('#FF6A24', '#FF8A3A', v); x.lineWidth = 20; x.stroke(); x.strokeStyle = '#FFC06A'; x.lineWidth = 5; x.stroke(); });
const huevoCrudo = (x, X, Y, r, g) => con(x, () => { sombra(x, X + 6, Y + r * 1.02, r * 1.0, r * .24, .35); x.translate(X, Y); x.rotate(g); x.beginPath(); x.moveTo(0, -r * 1.28); x.bezierCurveTo(r * .62, -r * 1.28, r, -r * .3, r, r * .18); x.bezierCurveTo(r, r * .76, r * .55, r, 0, r); x.bezierCurveTo(-r * .55, r, -r, r * .76, -r, r * .18); x.bezierCurveTo(-r, -r * .3, -r * .62, -r * 1.28, 0, -r * 1.28); x.fillStyle = LG(x, -r, -r, r, r, [[0, '#F9D9B4'], [.6, '#E9B888'], [1, '#C98F5E']]); x.strokeStyle = C.tr; x.lineWidth = 6; x.fill(); x.stroke(); x.fillStyle = 'rgba(255,255,255,.65)'; elip(x, -r * .38, -r * .45, r * .17, r * .34, .35); x.fill(); });
const espatula = (x, X, Y, g, s = 1) => con(x, () => { x.translate(X, Y); x.rotate(g); x.scale(s, s); x.strokeStyle = '#4E2A10'; x.lineWidth = 6; x.fillStyle = LG(x, 0, -14, 0, 14, [[0, '#D9A25C'], [1, '#A86E30']]); x.beginPath(); x.moveTo(0, 4); x.quadraticCurveTo(10, -10, 60, -14); x.lineTo(250, -15); x.lineTo(700, -13); x.lineTo(700, 13); x.lineTo(250, 11); x.lineTo(40, 11); x.closePath(); x.fill(); x.stroke(); });
const reloj = (x, X, Y, r, k, txt) => { x.fillStyle = '#08242F'; x.strokeStyle = '#FFF8E8'; x.lineWidth = 9; elip(x, X, Y, r, r); x.fill(); x.stroke(); x.fillStyle = '#FFC857'; x.beginPath(); x.moveTo(X, Y); x.arc(X, Y, r * .84, -PI / 2, -PI / 2 + TAU * k); x.closePath(); x.fill(); x.strokeStyle = '#FFF8E8'; x.lineWidth = 7; for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; x.beginPath(); x.moveTo(X + Math.cos(a) * r * .78, Y + Math.sin(a) * r * .78); x.lineTo(X + Math.cos(a) * r * .88, Y + Math.sin(a) * r * .88); x.stroke(); } const a = -PI / 2 + TAU * k; x.strokeStyle = '#FFF8E8'; x.lineWidth = 9; x.beginPath(); x.moveTo(X, Y); x.lineTo(X + Math.cos(a) * r * .66, Y + Math.sin(a) * r * .66); x.stroke(); elip(x, X, Y, 11, 11); x.fillStyle = '#FFF8E8'; x.fill(); };
const aceitera = x => { const B = () => { x.beginPath(); x.moveTo(-17, 10); x.lineTo(17, 10); x.lineTo(20, 120); x.quadraticCurveTo(66, 150, 66, 210); x.lineTo(66, 350); x.quadraticCurveTo(66, 374, 44, 374); x.lineTo(-44, 374); x.quadraticCurveTo(-66, 374, -66, 350); x.lineTo(-66, 210); x.quadraticCurveTo(-66, 150, -20, 120); x.closePath(); }; x.strokeStyle = '#3C5A1E'; x.lineWidth = 6; x.fillStyle = 'rgba(214,232,190,.95)'; B(); x.fill(); con(x, () => { B(); x.clip(); x.fillStyle = LG(x, -60, 0, 60, 0, [[0, '#F2C33C'], [1, '#CF9718']]); pts(x, [[-90, -10], [30, -10], [90, 330], [-90, 330]]); x.fill(); }); B(); x.stroke(); x.fillStyle = 'rgba(255,255,255,.65)'; rr(x, -48, 200, 13, 130, 7); x.fill(); x.fillStyle = '#AEBCC4'; x.strokeStyle = '#4C5A63'; rr(x, -13, -8, 26, 34, 6); x.fill(); x.stroke(); };
// cuenco (boca hacia +z)
function cuenco(x, q, R, dentro) { const A = aro(q, R, R * .62), H = casco([...A, ...aro(q, R * .86, R * .3), ...aro(q, R * .5, 0)]); llena(x, H, '#D9E3E6', '#1F4E79', 7); if (mira(q, 0, 0, 1) > 0) { llena(x, A, '#F7FAFA', '#1F4E79', 7); llena(x, aro(q, R * .88, R * .5), dentro || '#DDE6E8', 0); } }
// ===== ESCENAS =====
const CIF = [[['seis', 'huevos'], '6 huevos'], [['veinticuatro', 'centímetros'], '24 cm'], [['cuatro', 'minutos'], '4 minutos']];
R.scenes.forEach(s => { s.vw = s.words || []; const o = [], lim = w => w.toLowerCase().replace(/[.,:;]/g, ''); for (let i = 0; i < s.vw.length;) { const c = CIF.find(([k]) => k.every((x, j) => s.vw[i + j] && lim(s.vw[i + j].w) === x)); if (c) { const f = s.vw[i + c[0].length - 1], pu = (f.w.match(/[.,:;]$/) || [''])[0]; o.push({ w: c[1] === '24 cm' ? '<span data-corte-de-linea>24\u00a0cm</span>' : c[1].replace(' ', '\u00a0') + pu, start: s.vw[i].start, end: f.end }); i += c[0].length; } else o.push(s.vw[i++]); } s.words = o; if (s.illus) s.illus.scene = s; });
const at = (s, re, n = 0) => { const w = s.vw.filter(w => re.test(w.w))[n]; return w ? w.start - s.start : 1e9; };
const lienzo = box => { box.parentNode.insertBefore(box, box.parentNode.firstChild); const x = cv(); x.canvas.style.cssText = 'position:absolute;left:0;top:0'; box.appendChild(x.canvas); return x; };
const limpia = x => { x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.clearRect(0, 0, 1080, 1920); };
const marco = (x, k, cx, cy, X, Y, fn) => con(x, () => { x.translate(X, Y); x.scale(k, k); x.translate(-cx, -cy); fn(); });

const buena = (x, X, Y, R, h, t) => { sombra(x, X, Y + R * .42, R * 1.24, R * .5); plato(x, pose(X, Y + h * .44 + R * .07), R * 1.22); sombra(x, X + 8, Y + h * .44 + 10, R * 1.0, R * .44, .28); tortilla(x, pose(X, Y, 1, RZ(20)), T_ENTERA(R), h); };
// la mala: la sartén volcada, media tortilla agarrada y la otra media cayendo. k: 0 recién partida … 1 caída
const sub = (q, z, u = 0, v = 0) => { const a = P3(q, u, v, z); return { ...q, x: a[0], y: a[1] }; };
const MIGAS = [[-50, 30, 46, 20, 50], [40, 60, 40, 70, -40], [-120, 140, 42, 120, 30], [70, -50, 36, 200, 80], [-10, 170, 40, 300, -70], [-76, -60, 34, 30, 60]];
// la mala: la sartén volcada, media tortilla agarrada y la otra media que se parte y cae. d: hacia dónde cae
function mala(x, lt, q, R, h, d, A, B) { const g = Math.pow(p(lt, 0, 1.45), 1.5), z0 = 10 + h / 2, izq = d < 0;
  const fija = sub(q, z0), cae = pose(lerp(A[0], B[0], g), lerp(A[1], B[1], g), 1, mm(mm(RX(lerp(A[3], B[3], g)), RY(lerp(A[2], B[2], g))), RZ((izq ? 1 : -1) * lerp(40, 75, g))));
  sarten(x, q, R, izq ? 0 : 180, null, { fuera: () => tortilla(x, fija, { ...(izq ? T_DER(R * .9, .02) : T_IZQ(R * .9, -.02)), sem: 8 }, h) });
  // huevo sin cuajar que gotea de la rotura
  [[-.5, 30, 15], [-.05, 62, 19], [.42, 44, 16]].forEach(([v, l, w], i) => { const a = P3(fija, (izq ? .02 : -.02) * R, v * R * .9, h * .46), L = l * (1 + .7 * p(lt, 0, 1.2)); gota(x, a[0] + (izq ? -2 : 2), a[1] + L * .8, w, L * .8 / w + 1.2); });
  tortilla(x, cae, { ...(izq ? T_IZQ(R * .9, .02) : T_DER(R * .9, -.02)), sem: 9, filas: 3 }, h);
  const m = izq ? [q.x - R * .62, q.y + 30] : [q.x + R * .62, q.y + 30];
  [...MIGAS, ...MIGAS.map(([a, b, r, g1, v], i) => [a * .8 - 10, b * .5 - 60, r * .92, g1 + 50, -v, .22 + i * .07])].forEach(([a, b, r, g1, v, d = 0], i) => { if (lt < d) return; const u = lt - d + (d ? .05 : .2), X = m[0] + a * (1 + u * .5) * (izq ? 1 : -1), Y = m[1] + b - 90 * u + 640 * u * u; if (Y < 1500) lamina(x, pose(X, Y, 1, mm(RZ(g1), mm(RX(30 + lt * v * 5 + i * 24), RY(14 * i - 30)))), r, i); });
  [[-20, 90, 14], [44, 130, 11], [-70, 200, 12]].forEach(([a, b, r]) => { const u = lt + .2, Y = m[1] + b + 700 * u * u; if (Y < 1400) gota(x, m[0] + a, Y, r); }); }
const COMP = {
  a: (x, lt, t) => { mala(x, lt, pose(706, 838, 1, mm(RX(-34), RY(-34))), 264, 118, -1, [318, 852, -24, -18], [262, 1330, 22, 8]); buena(x, 540, 1290, 340, 165, t); },
  b: (x, lt, t) => { mala(x, lt, pose(394, 838, 1, mm(RX(-34), RY(34))), 264, 118, 1, [780, 862, 20, -16], [850, 1330, -22, 8]); buena(x, 400, 1290, 320, 160, t); },
};
// sartén boca abajo que se levanta y deja la tortilla en el plato. k: 0 puesta … 1 fuera
const PX = 540, PY = 1120;
const destapa = (x, k, dib, R = 372) => { sombra(x, PX, PY + R * .46, R * 1.36, R * .52); plato(x, pose(PX, PY + 74), R * 1.34); dib(); const e = ss(clamp(k)); if (k < 1) sarten(x, pose(PX + e * 1250, PY + 74 - R * .36 - Math.sin(Math.min(1, e * 1.6) * PI / 2) * 190, 1, mm(RX(180), RY(14 * e))), R, 20); };
ILL.gancho = (box, o) => { const x = lienzo(box), c = 1.42;
  return (lt, D, t) => { limpia(x); if (lt < c) COMP[window.VAR || 'a'](x, lt, t); else { destapa(x, p(lt, c - .12, .55), () => { tortilla(x, pose(PX, PY, 1, RZ(20)), T_ENTERA(372), 178); }); vapor(x, [400, 540, 690], 980, 640, t, p(lt, c + .2, .3)); } }; };

// marco del corte: gira alrededor del centro de la sartén
const CX = 500, CY = 830, CW = 330, CH = 250;
const corte = (g, dx = 0, dy = 0) => (s, z) => { const u = s * CW, v = -(z - .5) * CH, c = Math.cos(g), n = Math.sin(g); return [CX + u * c - v * n + dx, CY + u * n + v * c + dy]; };
const fuegoCorte = (x, t, k, Y = CY + 200) => { if (k <= 0) return; con(x, () => { x.globalAlpha = k; x.fillStyle = '#16242C'; x.strokeStyle = '#2A3A43'; x.lineWidth = 6; rr(x, CX - 420, Y - 14, 840, 48, 16); x.fill(); x.stroke(); x.fillStyle = '#B93A14'; rr(x, CX - 300, Y - 22, 600, 24, 12); x.fill(); x.fillStyle = hexMix('#FF6A24', '#FF9A4A', .5 + .5 * Math.sin(t * 3)); rr(x, CX - 288, Y - 18, 576, 14, 7); x.fill(); }); };
ILL.pega = (box, o) => { const x = lienzo(box), s = o.scene, a = at(s, /^pega/i) - .1, b = at(s, /^girar/i) - .12, c = at(s, /^mitad/i) - .05;
  const PEG = [.14, .27, .41, .55, .68, .82];
  return (lt, D, t) => { limpia(x); const g = -PI * ss(p(lt, b, .8)), M = corte(g), k = p(lt, c, .55), f = k * k, dy = f * 300;
    fuegoCorte(x, t, 1 - p(lt, b - .25, .25));
    if (lt > b) { const e = ss(p(lt, b, .5)); con(x, () => { x.globalAlpha = e; const q = pose(CX + 20, 1230); sombra(x, CX + 20, 1260, 450, 180); plato(x, q, 430); }); }
    sartenCorte(x, M);
    const roto = lt >= c - .05, pz = l => seccion(x, l < 0 ? M : ((a, z) => { const q = M(a, z), r = f * .10, X = q[0] - CX - 170, Y = q[1] - CY; return [CX + 170 + X * Math.cos(r) - Y * Math.sin(r) + f * 26, CY + X * Math.sin(r) + Y * Math.cos(r) + dy]; }), { lado: l, xc: .02, arriba: 1 });
    // pegado: la mitad de la derecha (al girar pasa a la izquierda)
    const lev = lt < b ? 30 * Math.max(0, Math.sin((lt - .55) * 4.2)) * ss(p(lt, .5, .2)) * (1 - ss(p(lt, b - .3, .25))) : 0, es = ss(p(lt, .15, .45)) * (1 - ss(p(lt, b - .35, .3))); if (es > 0) con(x, () => { x.translate(2 * CX, 0); x.scale(-1, 1); espatula(x, CX + 210 + (1 - es) * 560, CY + 118 - lev * .55, -.34, 1); });
    if (!roto) seccion(x, (a, z) => { const q = M(a, z); return [q[0], q[1] - lev * Math.pow(Math.max(0, .1 - a), 1.3)]; }, { arriba: 1 }); else { seccion(x, (a, z) => M(a, z), { lado: 1, xc: .02, arriba: 1 }); const caeM = (a, z) => { const q = M(a, z), r = f * .07, X = q[0] - CX - 170, Y = q[1] - CY; return [CX + 170 + X * Math.cos(r) - Y * Math.sin(r) + f * 20, CY + X * Math.sin(r) + Y * Math.cos(r) + dy]; }; seccion(x, caeM, { lado: -1, xc: .02, arriba: 1 });
      [[.3, 0], [.62, .15], [.85, .3]].forEach(([z, d]) => { const q = M(.02 + GR(z), z), r = 15 * p(lt, c + .1 + d, .4), v = Math.max(0, lt - c - .5 - d); gota(x, q[0] + 4, q[1] + 20 + v * v * 500, r); }); }
    const e = p(lt, a, .6); if (e > 0) PEG.forEach((q, i) => { const k = eBack(clamp(e * 1.7 - i * .12)); if (k <= 0) return; const w = .052 * k, L = [M(q - w, -.035), M(q - w * .8, .05 * k), M(q - w * .35, .03 * k), M(q, .13 * k), M(q + w * .4, .03 * k), M(q + w * .9, .06 * k), M(q + w, -.035)]; llena(x, L, '#5B2A0E', '#2E1406', 4); });
    if (lt < b) vapor(x, [380, 500, 620], 760, 600, t, .8); }; };

ILL.pronto = (box, o) => { const x = lienzo(box), s = o.scene, c = at(s, /^si$/i) - .1, d = at(s, /^aguanta/i) - .1, R0 = 372;
  return (lt, D, t) => { limpia(x); x.translate(0, -150);
    if (lt < c) { const k = p(lt, .05, .6), m = ss(p(lt, .2, 1.0)); destapa(x, k, () => { charco(x, PX, PY + 62, lerp(330, 500, m), 4); con(x, () => { tortilla(x, pose(PX - 30, PY + lerp(0, 46, m), 1, mm(RZ(12), ID)), T_ENTERA(lerp(360, 384, m)), lerp(170, 62, m), { crudo: 1 }); }); [[-330, 120, 50], [310, 150, 56], [60, 196, 52], [-150, 190, 46]].forEach(([a, b, r], i) => { const e = ss(p(lt, .35 + i * .07, .5)); if (e > 0) lamina(x, pose(PX + a * (.6 + .4 * e), PY + b * e + 20, 1, mm(RZ(40 * i), RX(8 * i - 10))), r, i); });
        [[-300, 150, .5], [20, 205, .62], [330, 130, .74]].forEach(([a, b, d0], i) => { const e = p(lt, d0, .6); if (e > .25) { const L = 90 * ss(e); hilo(x, PX + a, PY + b, PX + a, PY + b + L, 20, 9, 0); gota(x, PX + a, PY + b + L, 15 * Math.min(1, e * 3), 1.3); } }); }); }
    else { x.translate(0, 190); const u = lt - c, sube = ss(p(u, .1, .75)), pesa = ss(p(u, .55, d - c - .55)), k = p(lt, d, .45), f = eOut(k), set = .10, M0 = corte(0), cae = p(lt, d + .1, 1.5);
      // dos espátulas la levantan por los extremos; el centro cede, se dobla y se parte
      const W = l => (a, z) => { const comba = (1 - a * a) * 92 * pesa, Q = [CX + a * CW * (1 - .02 * pesa), CY - (z * .88 - .5) * CH - sube * 262 + comba - (z - .5) * 10 * pesa]; if (!l) return Q; const r = -l * f * .30, px = CX + l * CW * .74, py = CY + CH * .5 - sube * 262, X = Q[0] - px, Y = Q[1] - py; return [px + X * Math.cos(r) - Y * Math.sin(r) + l * f * 30, py + X * Math.sin(r) + Y * Math.cos(r)]; };
      sartenCorte(x, M0);
      // huevo que se junta en el fondo de la sartén
      if (cae > .12) { const n = .20 * (cae - .12), L = []; for (let i = 0; i <= 24; i++) { const a = -1 + i / 12; L.push(M0(a * (1.02 + n * .5), n * (1 + .05 * Math.sin(t * 7 + i)))); } L.push(M0(1.02, .0), M0(-1.02, .0)); llena(x, L, C.liquido, C.tr, 4); }
      if (sube > 0) [-1, 1].forEach(l => con(x, () => { const q = W(lt < d ? 0 : l)(l * .80, 0); x.translate(CX, 0); x.scale(l, 1); espatula(x, l * (q[0] - CX) - 78 + (1 - ss(p(u, 0, .3))) * 420, q[1] + 12, .05, 1); }));
      // el chorro sale de la rotura, entre las dos mitades
      if (lt > d - .05) { const ca = p(lt, d, .3), A = W(-1)(0, .42), B = W(1)(0, .42), X = (A[0] + B[0]) / 2, Y = (A[1] + B[1]) / 2, F = M0(0, .02 + .17 * cae)[1]; const Yf = lerp(Y, F, ca * ca), w0 = 22 + 20 * f, w1 = 17, w2 = ca < 1 ? 17 : 40, on = Math.sin(t * 9) * 3; x.beginPath(); x.moveTo(X, Y - 72); x.bezierCurveTo(X - w0 * 1.5, Y + 20, X - w1 + on, lerp(Y, Yf, .5), X - w1 + on, lerp(Y, Yf, .8)); x.quadraticCurveTo(X - w1, Yf, X - w2, Yf + (ca < 1 ? 14 : 4)); x.quadraticCurveTo(X, Yf + (ca < 1 ? 40 : 8), X + w2, Yf + (ca < 1 ? 14 : 4)); x.quadraticCurveTo(X + w1, Yf, X + w1 + on, lerp(Y, Yf, .8)); x.bezierCurveTo(X + w1 + on, lerp(Y, Yf, .5), X + w0 * 1.5, Y + 20, X, Y - 72); x.fillStyle = C.liquido; x.strokeStyle = C.tr; x.lineWidth = 5; x.fill(); x.stroke(); if (ca >= 1) { x.strokeStyle = 'rgba(255,255,255,.75)'; x.lineWidth = 7; x.beginPath(); x.moveTo(X - 7, Y + 120); x.lineTo(X - 6, lerp(Y, F, .72)); x.stroke(); } }
      if (lt < d) seccion(x, W(0), { set }); else { seccion(x, W(-1), { set, lado: -1 }); seccion(x, W(1), { set, lado: 1 }); }
      if (pesa > .3 && lt < d) { const g = ss((pesa - .3) / .7), L = []; for (let i = 0; i <= 8; i++) L.push(W(0)(GR(i / 8) - .035 * g * (1 - i / 8), i / 8 * .75 * g)); for (let i = 8; i >= 0; i--) L.push(W(0)(GR(i / 8) + .035 * g * (1 - i / 8), i / 8 * .75 * g)); llena(x, L, C.liquido, C.tr, 5); }
      [[-.42, 0], [-.2, .3], [.16, .15], [.4, .45]].forEach(([a, e0]) => { const e = u - .6 - e0; if (e <= 0) return; const q = W(lt < d ? 0 : Math.sign(a))(a, 0), v = (e * 1.15) % 1; gota(x, q[0], q[1] + 16, 9, 1.5); if (q[1] + 24 + v * v * 420 < CY + 105) gota(x, q[0], q[1] + 24 + v * v * 420, 12 * Math.min(1, v * 6)); }); } }; };

const enFuego = (x, q, R, t, k = 1) => { fuego(x, q.x, q.y + 34, R * .86, R * .86 * SE, t, k); sombra(x, q.x, q.y + 26, R * .97, R * .5, .5); };
ILL.sarten = (box, o) => { const x = lienzo(box), s = o.scene, a = at(s, /^una$/i) - .05, b = at(s, /^veinticuatro/i) - .05, H = [[165, 1290, -.12], [315, 1322, .06], [465, 1336, -.04], [615, 1336, .05], [765, 1322, -.07], [915, 1290, .12]];
  return (lt, D, t) => { limpia(x); const q = pose(500, 930 - 40 * (1 - ss(p(lt, 0, .4)))), R = 352; sombra(x, 510, 1000, R * 1.2, R * .5); sarten(x, q, R, -24);
    const z = R * SAR.h, e = ss(p(lt, b, .6)); if (e > 0) { const A = P3(q, -R * SAR.rt, 0, z), B = P3(q, R * SAR.rt, 0, z), m = (A[0] + B[0]) / 2, l = (B[0] - A[0]) / 2 * e; x.strokeStyle = '#FFC857'; x.fillStyle = '#FFC857'; x.lineWidth = 12; x.beginPath(); x.moveTo(m - l * .96, A[1]); x.lineTo(m + l * .96, A[1]); x.stroke(); [[-1, m - l], [1, m + l]].forEach(([d, X]) => { const j = Math.min(1, l / 120); pts(x, [[X, A[1]], [X - d * 40 * j, A[1] - 24 * j], [X - d * 40 * j, A[1] + 24 * j]]); x.fill(); }); }
    H.forEach(([X, Y, g], i) => { const u = p(lt, .05 + i * .07, .3), v = lt - .35 - i * .07, rb = v > 0 ? -Math.abs(Math.sin(v * 15)) * 22 * Math.exp(-v * 8) : 0; if (u > 0) huevoCrudo(x, X, Y - (1 - u * u) * 260 + rb, 62, g + (v > 0 ? Math.sin(v * 11) * .12 * Math.exp(-v * 4) : 0)); });
    const br = p(lt, at(s, /^pegue/i) - .25, .7); if (br > 0 && br < 1) con(x, () => { pts(x, aro(q, R * .93, R * .02)); x.clip(); x.globalAlpha = Math.sin(br * PI) * .22; x.fillStyle = '#fff'; const X = lerp(120, 900, br); pts(x, [[X, 700], [X + 80, 700], [X - 60, 1200], [X - 140, 1200]]); x.fill(); }); }; };

const aceite = (x, q, R, k, t) => { if (k <= 0) return; suave(x, irregular(RNG(8), 0, 0, 1, 1, 12, .12).map(([u, v]) => { const a = P3(q, u * R * .8 * k, v * R * .8 * k, R * .03); return [a[0], a[1] + Math.sin(t * 9 + u * 7) * 1.5]; })); x.fillStyle = '#E9AE2B'; x.strokeStyle = '#A86E12'; x.lineWidth = 4; x.fill(); x.stroke(); [[-.3, -.3, .2], [.25, .2, .14], [.05, -.5, .1]].forEach(([u, v, r]) => { pts(x, oval(u * R * .8 * k, v * R * .8 * k, r * R * k, .35, .1 * Math.sin(t * 5), 0).map(([a, b]) => P3(q, a, b, R * .035))); x.fillStyle = 'rgba(255,255,255,.55)'; x.fill(); }); };
// mezcla cruda dentro de la sartén, r en fracción
const mezclaCruda = (x, q, R, k, al = 1) => { if (k > 0) tortilla(x, sub(q, R * .03 + R * .2 * k * al / 2), T_ENTERA(R * (.5 + .46 * k)), R * .2 * k * al + 8, { crudo: 1 }); };
ILL.aceite = (box, o) => { const x = lienzo(box), s = o.scene, b = at(s, /^caliente/i), c = at(s, /^echa/i) - .12, R = 380;
  return (lt, D, t) => { limpia(x); x.translate(0, -50); const q = pose(520, 1080); enFuego(x, q, R, t); const k = ss(p(lt, .25, 1.1)), e = ss(p(lt, c, .25)), v = clamp(p(lt, c + .15, 1.1));
    sarten(x, q, R, -18, () => { aceite(x, q, R, k, t); if (lt > 1.3 && lt < c + .3) { const u = RNG(4); for (let i = 0; i < 16; i++) { const a = u() * TAU, d = Math.sqrt(u()) * .66, f = (t * 2.2 + u()) % 1, P = P3(q, Math.cos(a) * d * R, Math.sin(a) * d * R, R * .04); x.strokeStyle = `rgba(255,246,206,${.9 * (1 - f)})`; x.lineWidth = 4; elip(x, P[0], P[1], 4 + f * 13, 2 + f * 6); x.stroke(); } } mezclaCruda(x, q, R, v); });
    if (lt < 1.75) { const ent = ss(p(lt, -.1, .3)) * (1 - ss(p(lt, 1.35, .35))), X = lerp(1500, 560, ent); if (lt > .2 && lt < 1.4) { x.strokeStyle = '#F2B92E'; x.lineWidth = 15 + Math.sin(t * 20); x.beginPath(); x.moveTo(X - 4, 722); x.quadraticCurveTo(X - 10, 900, X - 10, 1078); x.stroke(); x.strokeStyle = 'rgba(255,255,255,.5)'; x.lineWidth = 4; x.stroke(); } con(x, () => { x.translate(X, 716); x.rotate(rad(-112) + Math.sin(lt * 3) * .03); x.scale(1.15, 1.15); aceitera(x); }); }
    else vapor(x, [380, 540, 690], 960, 660, t, p(lt, 1.6, .5));
    if (e > 0) { const Q = pose(lerp(1400, 800, e), 690, 1, mm(RX(-8), RY(lerp(-30, -76, ss(p(lt, c, .5)))))); cuenco(x, Q, 200, C.liquido); if (lt > c + .2) { const B = P3(Q, -196, 0, 124); hilo(x, B[0], B[1], 560, 1060, 52, 84, 0); const u = RNG(6); for (let i = 0; i < 6; i++) { const f = (lt * 1.5 + i / 6) % 1, g = f * f; lamina(x, pose(lerp(B[0], 560, f) + (i % 2 ? 1 : -1) * (14 + u() * 40), lerp(B[1], 1050, g), 1, mm(RZ(i * 70), RX(30 + f * 120 + i * 20))), 36, i); } } } }; };

ILL.vaiven = (box, o) => { const x = lienzo(box), s = o.scene, a = at(s, /^un$/i) - .1, R = 380;
  return (lt, D, t) => { limpia(x); x.translate(0, -170); const u = Math.max(0, lt - a), am = ss(p(u, 0, .3)) * (1 - ss(p(lt, D - .9, .6))), X = 520 + Math.sin(u * 8.2) * 62 * am, dr = -Math.sin(u * 8.2 - .8) * 26 * am, q = pose(X, 1060); enFuego(x, { x: 520, y: 1060 }, R, t); if (am > .1) { x.strokeStyle = `rgba(255,255,255,${.5 * am})`; x.lineWidth = 9; [[-1, 24], [1, 24]].forEach(([d]) => [0, 1].forEach(j => { x.beginPath(); x.ellipse(520, 1010, 490 + j * 34, 235 + j * 20, 0, d > 0 ? -.34 : PI - .06, d > 0 ? .06 : PI + .34); x.stroke(); })); }
    sarten(x, q, R, -18, () => { aceite(x, q, R, 1.12, t); const Q = sub(q, R * .13, dr / 1); tortilla(x, { ...Q, R: RZ(Math.sin(u * 8.2 - .6) * 9 * am) }, T_ENTERA(R * .86), R * .2, { crudo: 1 }); }); vapor(x, [380, 540, 690], 930, 640, t, .8); }; };

ILL.cuaja = (box, o) => { const x = lienzo(box), s = o.scene, b = at(s, /^hasta/i);
  return (lt, D, t) => { limpia(x); const M = (a, z) => { const q = corte(0)(a, z); return [q[0], q[1] + 230]; }, set = lerp(.08, .55, ss(p(lt, .3, D - .9))); fuegoCorte(x, t, 1, CY + 430); sartenCorte(x, M); seccion(x, M, { set });
    const u = RNG(9); for (let i = 0; i < 9; i++) { const f = (t * .9 + u()) % 1, a = -.85 + u() * 1.7, q = M(a, lerp(set + .04, .96, f)); if (q[1] < M(0, set)[1]) { x.strokeStyle = `rgba(255,246,200,${.9 * (1 - f)})`; x.lineWidth = 4; elip(x, q[0], q[1], 8, 8); x.stroke(); } }
    reloj(x, 540, 690, 112, ss(p(lt, .1, D - .7)) * .999); vapor(x, [250, 800], 880, 700, t, .8); }; };

ILL.vuelta = (box, o) => { const x = lienzo(box), s = o.scene, a = at(s, /^ponle/i) - .1, b = at(s, /^fuera/i) - .1, c = at(s, /^gira/i) - .08, R = 330, h = R * .36;
  return (lt, D, t) => { limpia(x); x.translate(0, -50);
    if (lt < a) { // fuera el aceite suelto: la sartén se inclina sobre un cuenco
      const k = ss(p(lt, 0, .45)), q = pose(600, 900, 1, mm(RX(-6), RY(-26 * k))); sombra(x, 250, 1330, 190, 60); cuenco(x, pose(250, 1310), 185, '#E9AE2B'); const B = P3(q, -R * SAR.rt, 0, R * SAR.h); if (lt > .3) { const e = p(lt, .3, .25); x.strokeStyle = '#F2B92E'; x.lineWidth = 15 * (1 - p(lt, a - .3, .3) * .6); x.beginPath(); x.moveTo(B[0] + 16, B[1] + 4); x.quadraticCurveTo(B[0] - 20, B[1] + 20, B[0] - 24, lerp(B[1], 1218, e)); x.stroke(); }
      sarten(x, q, R, -14, () => { llena(x, aro(q, R * .95, R * .09).filter((_, i) => i > 22 && i < 62), '#E9AE2B', '#A86E12', 4); tortilla(x, sub(q, R * .06 + h / 2 - 20, 6), T_ENTERA(R * .87), h * .8, { crudo: 1 }); }); espatula(x, 560, 790, -.62, 1); return; }
    const f = ss(p(lt, b, .5)), g = 180 * ss(p(lt, c, .62)), y = 1040 - 90 * f - 60 * Math.sin(g / 180 * PI), rot = RX(-g), q0 = { x: 520, y, s: 1, R: rot }, zc = R * .2, q = sub(q0, -zc), pos = at(s, /^sartén/i) - .2, entra = ss(p(lt, a + .05, .55)), baja = ss(p(lt, pos, .45));
    con(x, () => { x.globalAlpha = 1 - f; fuego(x, 520, 1040 + 100, R * .86, R * .86 * SE, t, 1); }); sombra(x, 520, 1240, R * 1.25, R * .42, .34);
    const PL = () => { const z = lerp(lerp(R * 2.3, R * 1.5 + Math.sin(lt * 4) * 7, entra), R * SAR.h + R * .11, baja), Q = sub(q, z); plato(x, { ...Q, R: mm(rot, RX(180)) }, R * 1.36); }, SA = () => sarten(x, q, R, -14, () => tortilla(x, sub(q, R * .03 + h * .4), T_ENTERA(R * .9), h * .8, { crudo: 1 }));
    if (mira(q, 0, 0, 1) > 0) { SA(); con(x, () => { x.globalAlpha = p(lt, a, .2); PL(); }); } else { PL(); SA(); } if (baja < .9) vapor(x, [400, 540, 660], 880, 640, t, .7 * (1 - baja)); }; };

// cierre: un momento en la sartén, y la buena en el plato con una cuña que sale
ILL.cierre = (box, o) => { const x = lienzo(box), s = o.scene, c = at(s, /^sale/i) - .14, R = 400, h = 196, a0 = 62, a1 = 104, mid = (a0 + a1) / 2;
  return (lt, D, t) => { limpia(x); x.translate(0, -20);
    if (lt < c) { const q = pose(520, 1060); enFuego(x, q, 380, t, .8); sarten(x, q, 380, -18, () => tortilla(x, sub(q, 12 + 62, (1 - ss(p(lt, -.1, .5))) * -90), T_ENTERA(345), 124)); vapor(x, [380, 540, 690], 900, 620, t, 1); return; }
    const X = 540, Y = 960, k = ss(p(lt, c + .55, .9)), q = pose(X, Y); sombra(x, X, Y + R * .5, R * 1.28, R * .5); plato(x, pose(X, Y + h * .44 + R * .13), R * 1.27); sombra(x, X + 8, Y + h * .44 + 14, R, R * .44, .28);
    const T = { R, a0: rad(a1) , a1: rad(a0 + 360), corte: () => [[0, 0]], cunas: [[rad(a0), 0, [Math.cos(rad(a0 + 90)), Math.sin(rad(a0 + 90))]], [rad(a1), 1, [Math.cos(rad(a1 - 90)), Math.sin(rad(a1 - 90))]]] };
    if (k <= 0) tortilla(x, q, T_ENTERA(R), h); else { tortilla(x, q, T, h); const d = k * 190, Q = pose(X + Math.cos(rad(mid)) * d - k * 60, Y + Math.sin(rad(mid)) * d * SE + k * 22, 1, RZ(-58 * k)); const W = { R, a0: rad(a0), a1: rad(a1), corte: () => [[0, 0]], cunas: [[rad(a0), 1, [Math.cos(rad(a0 - 90)), Math.sin(rad(a0 - 90))]], [rad(a1), 0, [Math.cos(rad(a1 + 90)), Math.sin(rad(a1 + 90))]]] }; tortilla(x, Q, W, h); }
    vapor(x, [400, 540, 700], 800, 520, t, 1); }; };
// ---- fondo: el de la prueba del dibujo (azul petróleo, luz arriba a la izquierda, motas que suben) ----
(() => { const x = cv(); x.fillStyle = LG(x, 0, 0, 0, 1920, [[0, '#0B2F3F'], [.42, '#134A60'], [.68, '#0D3344'], [1, '#061A23']]); x.fillRect(0, 0, 1080, 1920); x.fillStyle = RG(x, 420, 760, 900, [[0, 'rgba(80,170,196,.36)'], [1, 'rgba(80,170,196,0)']]); x.fillRect(0, 0, 1080, 1920); x.fillStyle = RG(x, 980, 1600, 620, [[0, 'rgba(255,180,80,.12)'], [1, 'rgba(255,180,80,0)']]); x.fillRect(0, 0, 1080, 1920); x.canvas.style.cssText = 'position:absolute;left:0;top:0'; document.getElementById('deco').appendChild(x.canvas);
  const m = cv(); m.canvas.style.cssText = 'position:absolute;left:0;top:0'; document.getElementById('deco').appendChild(m.canvas); const R = RNG(77), P = [...Array(26)].map(() => [R() * 1080, R() * 1920, 2 + R() * 4, 18 + R() * 30, R() * TAU]);
  window.ON_RENDER = t => { m.clearRect(0, 0, 1080, 1920); P.forEach(([a, b, r, v, f]) => { m.globalAlpha = .1 + .22 * Math.abs(Math.sin(t * .9 + f)); m.fillStyle = '#FFD98A'; elip(m, a + Math.sin(t * .5 + f) * 24, (b - t * v + 5760) % 1960 - 20, r, r); m.fill(); }); }; })();
SCENES.gancho = ({ s, add }) => { add(md(s.title), 'c title hk', 'top:262px;padding:0 20px', { instant: true }); add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1560px', { instant: true }); };
SCENES.escena = ({ s, add }) => { if (s.title) add(md(s.title), 'c title hk', 'top:262px;padding:0 20px', { at: .02, dy: 50 }); };
SCENES.cierre = ({ s, add }) => { add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1620px', { at: .3, scale: .7, dy: 20 }); };
