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
