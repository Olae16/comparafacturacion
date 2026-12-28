// ================= 2 · la comida, pintada para este reel: garbanzo, espinaca, bacalao, huevo =================
// luz siempre desde arriba a la izquierda; cada pieza se pinta ya girada para que la luz no gire con ella
const memo = {}, tx = (k, fn) => memo[k] || (memo[k] = fn());
const Z = 2, capaZ = (fn, w = 1080, h = 1920, z = Z) => pinta(w * z, h * z, x => { x.scale(z, z); fn(x); });
const linea = (x, P, c, w) => { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); x.moveTo(P[0][0], P[0][1]); for (let i = 1; i < P.length - 1; i++) x.quadraticCurveTo(P[i][0], P[i][1], (P[i][0] + P[i + 1][0]) / 2, (P[i][1] + P[i + 1][1]) / 2); x.lineTo(P[P.length - 1][0], P[P.length - 1][1]); x.stroke(); };
// ---- GARBANZO: bola con pico, dos lóbulos y surco. 128×128 a escala K, centrado en (64,62)
const GCOC = [['#EDB765', '#FFE7AE', '#A4632A'], ['#E6AA58', '#FCDC9C', '#975A24'], ['#F2C274', '#FFEDBE', '#AE6E32'], ['#E0A250', '#F8D491', '#8E5220']];
const GSEC = [['#D3B383', '#EFDBB2', '#87663C'], ['#C9A877', '#E8D2A6', '#7C5B34'], ['#DABD90', '#F4E4C0', '#907046']];
const GHID = [['#E9CE96', '#FBEDC6', '#A9854E'], ['#E2C489', '#F7E5B8', '#9E7A44'], ['#EFD7A4', '#FFF3D2', '#B08C56']];
const NG = 36;
const garb = (i, t = 'c', K = 1) => tx('g' + i + t + K, () => pinta(128 * K, 128 * K, x => { x.scale(K, K); x.translate(64, 60);
  const R = RNG(900 + i * 7), C = elige(R, t === 'c' ? GCOC : t === 's' ? GSEC : GHID), a0 = -PI / 2 + (i % 12) / 12 * TAU + R() * .3, sq = .88 + R() * .1, r0 = (t === 's' ? 41 : 46) + R() * 3, seco = t === 's';
  const da = (a, b) => { let d = (a - b) % TAU; if (d > PI) d -= TAU; if (d < -PI) d += TAU; return d; };
  const rad1 = a => { const d = da(a, a0), e = da(a, a0 + PI); let r = 1 + (t === 'c' ? .115 + .06 * ((i * 5) % 4) / 3 : .17) * Math.exp(-d * d / .035) - .055 * Math.exp(-((Math.abs(d) - .5) ** 2) / .03) - .07 * Math.exp(-e * e / .05); if (seco) r += .022 * Math.sin(a * 7 + i) + .018 * Math.sin(a * 11 + i * 2); return r0 * r; };
  const P = [...Array(48)].map((_, k) => { const a = k / 48 * TAU; return [Math.cos(a) * rad1(a), Math.sin(a) * rad1(a) * sq]; }), F = () => suave(x, P);
  con(x, () => { x.translate(6, 11); x.filter = `blur(${4 * K}px)`; x.fillStyle = seco || t === 'h' ? 'rgba(50,30,10,.55)' : 'rgba(96,30,2,.66)'; F(); x.fill(); });
  F(); x.fillStyle = RG(x, 0, 0, 62, [[0, C[1]], [.34, hexMix(C[0], C[1], .55)], [.68, C[0]], [1, C[2]]], -15, -19); x.fill();
  con(x, () => { F(); x.clip();
    // surco: del pico hacia la espalda, algo curvo; un lado en sombra y el otro con luz
    const m = i % 2 ? 1 : -1, D = [Math.cos(a0), Math.sin(a0) * sq], N = [-D[1], D[0]], pt = (u, v) => [D[0] * u + N[0] * v, D[1] * u + N[1] * v], S = [pt(48, 5 * m), pt(26, 10 * m), pt(4, 13 * m), pt(-20, 9 * m), pt(-50, 0)];
    con(x, () => { x.filter = `blur(${3.4 * K}px)`; linea(x, S, hexA(C[2], .75), 9); }); linea(x, S, hexA(C[2], .5), 2.2); con(x, () => { x.translate(2, 3); x.filter = `blur(${1.2 * K}px)`; linea(x, S, hexA('#FFF6DC', .6), 3); });
    // pliegues suaves de la piel
    for (let j = 0; j < (seco ? 13 : 5); j++) { const u = -34 + R() * 60, v = (R() - .5) * 62, l = 8 + R() * 13; con(x, () => { x.filter = `blur(${(seco ? .9 : 1.6) * K}px)`; linea(x, [pt(u, v), pt(u + l * .5, v * 1.1), pt(u + l, v * .94)], hexA(C[2], seco ? .5 : .26), seco ? 2.4 : 2.6); }); }
    x.fillStyle = LG(x, -30, -40, 36, 46, [[0, 'rgba(255,255,255,.12)'], [.5, 'rgba(255,255,255,0)'], [1, hexA(C[2], .55)]]); x.fillRect(-64, -64, 128, 128);
    if (t === 'c') { x.fillStyle = LG(x, 0, 8, 0, 50, [[0, 'rgba(226,96,20,0)'], [1, 'rgba(218,84,14,.72)']]); x.fillRect(-64, 0, 128, 64); con(x, () => { x.filter = `blur(${2 * K}px)`; x.strokeStyle = 'rgba(255,170,84,.8)'; x.lineWidth = 4; elip(x, 0, 0, r0 - 3, r0 * sq - 3, 0, .45, 1.5); x.stroke(); }); } });
  x.strokeStyle = hexA(hexMix(C[2], '#5A2408', .4), .7); x.lineWidth = 1.6; F(); x.stroke();
  // brillo húmedo
  if (!seco) { x.fillStyle = `rgba(255,255,250,${t === 'c' ? .95 : .7})`; con(x, () => { x.translate(-17, -20); x.rotate(-.65); suave(x, [[-12, 0], [-5, -5.5], [6, -5], [12, 0], [5, 2.5], [-6, 3.5]]); x.fill(); }); elip(x, -30, -4, 2.6, 4, .3); x.fill(); } }));
const ponG = (x, X, Y, d, i, t = 'c') => { const k = d / 94; x.drawImage(garb(((i % NG) + NG) % NG, t, d > 90 ? 3 : 2), X - 64 * k, Y - 60 * k, 128 * k, 128 * k); };
// ---- ESPINACA: cocida (hoja lacia, plegada y brillante) y cruda. 300×220, centro (150,110)
const ESP = [['#4FA83A', '#8FD85C', '#1D5A20'], ['#3F9A38', '#7CCB54', '#164E1E'], ['#5BB03E', '#A2E06A', '#226424']];
const espi = i => tx('es' + i, () => pinta(600, 440, x => { x.scale(2, 2); x.translate(150, 110); const R = RNG(300 + i * 5), C = ESP[i % 3], n = 11, W = 104 + R() * 26, H = 48 + R() * 16, cur = (R() - .5) * .9;
  const eje = u => [W * u, -26 * cur * (1 - u * u) + 8 * Math.sin(u * 5 + i)], an = u => H * Math.pow(Math.max(0, 1 - u * u), .5) * (u < 0 ? 1 : .86), A = [], B = [];
  for (let k = 0; k <= n; k++) { const u = -1 + 2 * k / n, [a, b] = eje(u), h = an(u); A.push([a, b - h * (.86 + .2 * Math.sin(k * 1.7 + i)) * (.92 + R() * .16)]); B.unshift([a + 6, b + h * (.84 + .2 * Math.sin(k * 1.5 + i * 2)) * (.92 + R() * .16)]); }
  const P = [...A, ...B], F = () => suave(x, P);
  con(x, () => { x.translate(6, 13); x.filter = 'blur(12px)'; x.fillStyle = 'rgba(70,24,0,.66)'; F(); x.fill(); });
  con(x, () => { x.translate(2, 6); F(); x.fillStyle = C[2]; x.fill(); }); F(); x.fillStyle = LG(x, -W * .6, -H, W * .5, H, [[0, C[1]], [.4, C[0]], [1, C[2]]]); x.fill();
  con(x, () => { F(); x.clip(); const M = [...Array(9)].map((_, k) => eje(-1 + k / 4));
    for (let k = 1; k < 8; k++) for (const s of [-1, 1]) { const [a, b] = M[k], q = [[a, b], [a + 14, b + s * H * .5], [a + 32 + R() * 10, b + s * H * 1.1]]; con(x, () => { x.filter = 'blur(5px)'; linea(x, q.map(([c, d]) => [c + 7, d + 3]), hexA(C[2], .75), 10); linea(x, q.map(([c, d]) => [c - 6, d - 3]), hexA(C[1], .7), 8); }); linea(x, q, 'rgba(206,240,160,.6)', 1.6); }
    con(x, () => { x.filter = 'blur(4px)'; linea(x, M.map(([a, b]) => [a, b + 5]), hexA(C[2], .8), 7); }); linea(x, M, '#D4EDA0', 4.5); linea(x, M.map(([a, b]) => [a, b - 1.4]), 'rgba(255,255,236,.8)', 1.4);
    // pliegue: una punta de la hoja que dobla sobre sí misma
    if (i % 2) { const s = i % 4 === 1 ? 1 : -1; x.beginPath(); x.moveTo(s * W * .3, -H * 1.4); x.quadraticCurveTo(s * W * .36, 0, s * W * .9, H * .5); x.lineTo(s * W * 1.5, -H * 1.5); x.closePath(); x.fillStyle = LG(x, s * W * .3, 0, s * W, -20, [[0, hexMix(C[0], '#CDE89A', .45)], [1, C[0]]]); con(x, () => { x.shadowColor = 'rgba(10,40,8,.75)'; x.shadowBlur = 18; x.shadowOffsetX = -s * 6; x.shadowOffsetY = 10; x.fill(); }); }
    x.fillStyle = LG(x, 0, H * .2, 0, H * 1.1, [[0, 'rgba(180,70,10,0)'], [1, 'rgba(170,66,10,.5)']]); x.fillRect(-150, 0, 300, 110); });
  x.strokeStyle = 'rgba(16,58,18,.75)'; x.lineWidth = 1.8; F(); x.stroke();
  con(x, () => { F(); x.clip(); x.filter = 'blur(1.4px)'; x.fillStyle = 'rgba(255,255,240,.8)'; [[-.5, -.42, 17, 4], [-.18, -.56, 11, 3], [.36, -.36, 13, 3.4]].forEach(([a, b, c, d]) => { const [X, Y] = eje(a); elip(x, X, Y + b * H, c, d, -.35 - cur * .3); x.fill(); }); }); }));
const fresca = i => tx('fr' + i, () => pinta(600, 440, x => { x.scale(2, 2); x.translate(150, 110); x.rotate((i % 5 - 2) * .22); const R = RNG(60 + i), C = [['#58B843', '#A6E474', '#23702A'], ['#4AAB3E', '#92D964', '#1C6226']][i % 2], F = () => { x.beginPath(); x.moveTo(-56, 0); x.bezierCurveTo(-74, -34, -44, -62, -10, -54); x.bezierCurveTo(30, -66, 84, -40, 112, 4); x.bezierCurveTo(80, 40, 34, 60, -8, 52); x.bezierCurveTo(-44, 62, -74, 34, -56, 0); };
  con(x, () => { x.translate(5, 12); x.filter = 'blur(12px)'; x.fillStyle = 'rgba(40,16,0,.45)'; F(); x.fill(); }); linea(x, [[-128, 16], [-90, 4], [-54, 0]], '#3E8A34', 11); linea(x, [[-128, 14], [-90, 2], [-54, -1]], '#BDE58E', 6);
  F(); x.fillStyle = LG(x, -40, -60, 50, 60, [[0, C[1]], [.45, C[0]], [1, C[2]]]); x.fill(); con(x, () => { F(); x.clip(); for (let k = 0; k < 6; k++) for (const s of [-1, 1]) { const a = -48 + k * 25, q = [[a, 0], [a + 20, s * 22], [a + 36, s * 58]]; con(x, () => { x.filter = 'blur(6px)'; linea(x, q.map(([c, d]) => [c + 9, d + 3]), hexA(C[2], .55), 11); }); linea(x, q, 'rgba(214,246,170,.75)', 2); } con(x, () => { x.filter = 'blur(5px)'; x.fillStyle = 'rgba(240,255,214,.45)'; elip(x, -8, -34, 40, 9, -.1); x.fill(); }); });
  linea(x, [[-56, 0], [10, -4], [108, 4]], '#D8F2AC', 5); x.strokeStyle = 'rgba(22,78,26,.7)'; x.lineWidth = 1.8; F(); x.stroke(); }));
const ponE = (x, X, Y, k, i, rot = 0, cr) => con(x, () => { x.translate(X, Y); x.rotate(rot); x.scale(k, k); x.drawImage(cr ? fresca(i) : espi(i), -150, -110, 300, 220); });
// ---- BACALAO: carne nacarada. [luz, claro, medio, sombra cálida, sombra honda, contorno]
const BA = { hecho: ['#FFFFFF', '#FFFBF1', '#F9E9D2', '#E9BC8E', '#C67A44', '#8E5634'], crudo: ['#FFFFFF', '#FDF6F0', '#F3E3DA', '#DDC2B6', '#B4938A', '#80645C'] };
// contorno firme: esquinas blandas pero lados rectos y algo irregulares
const firme = (P, s = 1, j = 2.4) => { const R = RNG(s); return P.flatMap((a, i) => { const b = P[(i + 1) % P.length]; return [.1, .36, .64, .9].map(k => [lerp(a[0], b[0], k) + (R() - .5) * j, lerp(a[1], b[1], k) + (R() - .5) * j]); }); };
const caja = P => { const xs = P.map(p => p[0]), ys = P.map(p => p[1]), a = Math.min(...xs), b = Math.min(...ys); return [a, b, Math.max(...xs) - a, Math.max(...ys) - b]; };
// un volumen de carne con el contorno P: degradado, sombra propia, fibra suave en arco y filo de luz
const carne = (x, P0, C, o = {}) => { const R = RNG(o.s || 1), P = firme(P0, o.s || 1), [x0, y0, w, h] = caja(P0), F = () => suave(x, P), a = o.arco ?? .16;
  F(); x.fillStyle = LG(x, x0 + w * .2, y0, x0 + w * .66, y0 + h, [[0, C[0]], [.4, C[1]], [.72, C[2]], [1, C[3]]]); x.fill();
  con(x, () => { F(); x.clip(); con(x, () => { x.filter = 'blur(26px)'; x.translate(-8, -8); x.strokeStyle = hexA(C[4], .55); x.lineWidth = 24; F(); x.stroke(); });
    con(x, () => { x.filter = 'blur(2.4px)'; for (let j = 0; j < (o.n ?? 26); j++) { const u = -.05 + R() * 1.05, v = R() * .75, l = .16 + R() * .3, S = [0, .5, 1].map(k => { const t = v + l * k; return o.tumbada ? [x0 + w * t, y0 + h * (u + a * (1 - 4 * (t - .5) ** 2))] : [x0 + w * (u + a * (1 - 4 * (t - .5) ** 2)), y0 + h * t]; }); linea(x, S, j % 2 ? 'rgba(255,255,255,.7)' : hexA(C[3], .5), 2 + R() * 2.4); } });
    if (o.caldo) { x.fillStyle = LG(x, 0, y0 + h * .68, 0, y0 + h, [[0, 'rgba(244,130,40,0)'], [1, 'rgba(232,104,24,.8)']]); x.fillRect(x0 - 5, y0, w + 10, h + 8); }
    con(x, () => { x.filter = 'blur(4px)'; x.translate(4, 5); x.strokeStyle = 'rgba(255,255,255,.95)'; x.lineWidth = 6; F(); x.stroke(); }); });
  x.strokeStyle = hexA(C[5], .8); x.lineWidth = 2; F(); x.stroke(); };
const jugos = (x, L) => con(x, () => { x.filter = 'blur(1.6px)'; x.fillStyle = 'rgba(255,255,255,.95)'; L.forEach(([a, b, c, d, e = 0]) => { elip(x, a, b, c, d, e); x.fill(); }); });
// hendidura entre dos lascas: sombra cálida, línea honda y el filo de luz de la lasca vecina
const hend = (x, q, C, w = 5, k = 1) => { con(x, () => { x.filter = 'blur(12px)'; linea(x, q.map(([a, b]) => [a + 7, b + 2]), hexA(C[4], .6 * k), w * 3.6); }); const N = q.length - 1; x.beginPath(); q.forEach(([a, b], i) => { const g = w * Math.sin(PI * (.12 + .88 * (1 - i / N)) * .55); i ? x.lineTo(a + g, b) : x.moveTo(a + g, b); }); q.slice().reverse().forEach(([a, b]) => x.lineTo(a - 1, b)); x.closePath(); x.fillStyle = hexA(hexMix(C[4], '#7A3A16', .3), .9 * k); x.fill(); linea(x, q.map(([a, b]) => [a - 3, b + 1]), 'rgba(255,255,255,.75)', 2.2); };
const curva = (A, n = 14) => [...Array(n + 1)].map((_, i) => { const t = i / n, m = 1 - t; return [0, 1].map(k => m * m * m * A[0][k] + 3 * m * m * t * A[1][k] + 3 * m * t * t * A[2][k] + t * t * t * A[3][k]); });
// dos lascas grandes y muy distintas: 0, de pie y rota por arriba; 1, tumbada, con la cara de dentro hacia arriba. Base en (0,0)
const LASC = [
  { P: [[-50, 4], [-72, -70], [-58, -142], [-22, -164], [-6, -192], [40, -186], [66, -146], [50, -76], [54, 2]], g: 24, s: 3 },
  { P: [[-104, -4], [-96, -44], [-44, -78], [10, -74], [28, -88], [82, -66], [112, -26], [86, 4], [0, 16]], g: 0, s: 5 }];
const lasca = (i, tp = 'hecho') => tx('la' + i + tp, () => pinta(840, 780, x => { x.scale(3, 3); x.translate(136, 226); const { P, g, s } = LASC[i], C = BA[tp], OS = [C[2], C[2], hexMix(C[2], C[3], .7), C[3], C[4], C[5]];
  if (i === 0) carne(x, P.map(([a, b]) => [a + g, b + 8]), OS, { s: s + 1, n: 14, caldo: 1 }); else carne(x, P.map(([a, b]) => [a + 3, b + 20]), OS, { s: s + 1, n: 10, caldo: 1 });
  carne(x, P, C, { s, caldo: tp === 'hecho' && i === 0, n: i ? 34 : 30, arco: i ? -.3 : -.12, tumbada: i === 1 });
  if (i) { con(x, () => { suave(x, firme(P, s)); x.clip(); x.filter = 'blur(14px)'; linea(x, [[-70, -18], [0, -8], [76, -24]], hexA(C[3], .75), 16); }); jugos(x, [[-52, -58, 20, 4, -.5], [50, -66, 16, 3.4, .3], [-84, -30, 4, 9, .4]]); } else jugos(x, [[-46, -120, 5, 18, .25], [18, -176, 15, 3.4, -.1], [-58, -66, 3, 10, -.1]]); }));
const ponL = (x, i, X, Y, rot, k = 1, tp) => con(x, () => { x.translate(X, Y); x.rotate(rot); x.scale(k, k); x.drawImage(lasca(i, tp), -136, -226, 280, 260); });
// piel plateada con motas, asomando por el borde
const piel = (x, P, s) => { const F = () => suave(x, firme(P, s)), [a, b, w, h] = caja(P); F(); x.fillStyle = LG(x, a, b, a + w, b + h, [[0, '#7E827E'], [.3, '#BFC2B8'], [.6, '#6A6E6A'], [1, '#8C7458']]); x.fill(); con(x, () => { F(); x.clip(); const R = RNG(s); for (let i = 0; i < 160; i++) { x.fillStyle = i % 3 ? 'rgba(50,52,46,.5)' : 'rgba(236,238,224,.6)'; elip(x, a + R() * w, b + R() * h, 1 + R() * 3, 1 + R() * 2); x.fill(); } }); x.strokeStyle = 'rgba(56,52,46,.8)'; x.lineWidth = 2; F(); x.stroke(); };
// el cuerpo del taco: bloque firme, con su cara de arriba, la piel a la izquierda y dos hendiduras curvas y desiguales
const cuerpo = (tp = 'hecho') => tx('cu' + tp, () => pinta(1380, 960, x => { x.scale(3, 3); x.translate(250, 270); const C = BA[tp], P = [[-184, 8], [-206, -64], [-190, -140], [-132, -186], [-40, -204], [34, -216], [74, -188], [56, -136], [76, -86], [58, -38], [74, 6], [-60, 14]];
  piel(x, P.map(([a, b]) => [a - (a < -120 ? 15 : 0), b - (a < -120 && b < -20 ? 6 : 0)]), 7);
  carne(x, P, C, { s: 21, n: 54, caldo: tp === 'hecho', arco: -.05 });
  con(x, () => { suave(x, firme(P, 21)); x.clip();
    // cara de arriba, más clara, con canto blando
    con(x, () => { x.filter = 'blur(10px)'; x.fillStyle = 'rgba(255,255,255,.9)'; suave(x, [[-190, -146], [-130, -192], [-30, -212], [40, -222], [80, -186], [10, -170], [-80, -152]]); x.fill(); linea(x, [[-184, -120], [-80, -138], [10, -158], [66, -172]], hexA(C[3], .5), 9); });
    if (tp === 'hecho') { hend(x, curva([[-46, -206], [-92, -150], [-106, -90], [-74, -34]]), C, 9); hend(x, curva([[-2, 14], [-26, -30], [-24, -64], [4, -104]]), C, 6, .8); }
    con(x, () => { x.filter = 'blur(9px)'; x.fillStyle = 'rgba(255,255,255,.85)'; elip(x, -152, -96, 14, 34, .15); x.fill(); elip(x, -30, -120, 14, 30, .2); x.fill(); }); });
  jugos(x, [[-140, -166, 22, 4.4, -.6], [-186, -96, 3.6, 16, .1], [-14, -200, 26, 4, -.12], [52, -200, 10, 3.4, .5], [-122, -84, 3.4, 14, .15], [28, -112, 3.6, 16, .1]]); }));
// taco entero; ab 0..1 separa las dos lascas de la derecha. Base en (0,0)
const taco = (x, ab, t = 0, k = 1, tp, n = 2) => con(x, () => { x.scale(k, k);
  if (n > 1) { con(x, () => { x.filter = 'blur(10px)'; x.fillStyle = 'rgba(130,50,10,.4)'; elip(x, lerp(150, 236, ab), 2, 92, 22); x.fill(); }); ponL(x, 1, lerp(138, 226, ab), lerp(-6, 0, ab) + 1.5 * Math.sin(t * 2), lerp(-.55, .1, ab), .92, tp); }
  if (n > 0) { const X = 84 + 34 * ab, r = lerp(.05, .3, ab) + .006 * Math.sin(t * 2); con(x, () => { x.filter = 'blur(12px)'; x.fillStyle = 'rgba(130,50,10,.45)'; elip(x, X - 26, -56, 40, 74, r); x.fill(); }); ponL(x, 0, X, 4, r, 1, tp); }
  x.drawImage(cuerpo(tp), -250, -270, 460, 320); });
// pimentón espolvoreado y aceite rojizo que resbala fino por la cara del taco (mismas coordenadas que el taco)
const PIME = () => tx('pime', () => pinta(1380, 960, x => { x.scale(3, 3); x.translate(250, 270); const R = RNG(6);
  con(x, () => { x.filter = 'blur(7px)'; x.fillStyle = 'rgba(238,110,40,.5)'; suave(x, [[-130, -176], [-60, -198], [20, -206], [52, -188], [0, -160], [-90, -152]]); x.fill(); });
  [[-78, -168, -86, 62, 7], [-14, -176, -20, 92, 8], [34, -178, 30, 44, 6]].forEach(([a, b, c, l, w]) => { const N = 16, A = [], B = []; for (let k = 0; k <= N; k++) { const u = k / N, X = lerp(a, c, u) + 2 * Math.sin(u * 5), Y = b + l * u, g = w * (.34 + (u > .72 ? .62 * Math.sin((u - .72) / .28 * PI * .8) : 0) + .5 * (1 - u) ** 3); A.push([X - g, Y]); B.unshift([X + g, Y]); } suave(x, [...A, ...B]); x.fillStyle = LG(x, 0, b, 0, b + l, [[0, 'rgba(240,120,44,.55)'], [1, 'rgba(214,72,16,.92)']]); x.fill(); con(x, () => { x.filter = 'blur(1px)'; x.fillStyle = 'rgba(255,236,190,.95)'; elip(x, c - 1.6, b + l - 6, 1.5, 4.4); x.fill(); }); });
  for (let i = 0; i < 230; i++) { const u = R() + R() - 1, v = R() + R() - 1, X = -38 + u * 100, Y = -182 + v * 24 - u * 10; x.fillStyle = ['rgba(200,48,14,.9)', 'rgba(232,88,32,.9)', 'rgba(146,26,6,.85)'][i % 3]; elip(x, X, Y, .8 + R() * 2, .7 + R() * 1.4, R()); x.fill(); } }));
const perej = (x, X, Y, k, rot, s = 0) => con(x, () => { x.translate(X, Y); x.rotate(rot); x.scale(k, k); x.fillStyle = 'rgba(60,20,0,.4)'; elip(x, 2, 5, 13, 8); x.fill(); x.fillStyle = s % 2 ? '#3F9A35' : '#55B441'; x.beginPath(); x.moveTo(-14, 2); x.quadraticCurveTo(-12, -9, -4, -6); x.quadraticCurveTo(0, -15, 6, -7); x.quadraticCurveTo(17, -7, 13, 2); x.quadraticCurveTo(10, 9, 2, 6); x.quadraticCurveTo(-6, 11, -14, 2); x.fill(); x.strokeStyle = '#B5E588'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(-10, 1); x.lineTo(9, -1); x.stroke(); });
// tacos pequeños de la cazuela (centro abajo); v: variante, cr: crudo
const taquito = (v, tp = 'hecho') => tx('tq' + v + tp, () => pinta(1200, 840, x => { x.scale(3, 3); x.translate(200, 220);
  const C = BA[tp]; if (v === 0) { con(x, () => { taco(x, .5, 0, .72, tp, tp === 'crudo' ? 0 : 1); }); return; }
  const P = v === 1 ? [[-128, 6], [-146, -48], [-124, -104], [-50, -132], [40, -138], [112, -108], [134, -50], [112, 8]] : [[-100, 8], [-120, -44], [-96, -108], [-30, -126], [30, -148], [92, -112], [110, -56], [92, 8]];
  piel(x, P.map(([a, b]) => [a + (v === 1 ? (a > 60 ? 13 : 0) : (a < -60 ? -13 : 0)), b + (b > -60 ? 0 : -3)]), 40 + v); carne(x, P, C, { s: 30 + v, n: 36, caldo: tp === 'hecho', arco: -.06 });
  con(x, () => { suave(x, firme(P, 30 + v)); x.clip(); con(x, () => { x.filter = 'blur(9px)'; x.fillStyle = 'rgba(255,255,255,.85)'; suave(x, v === 1 ? [[-130, -106], [-40, -142], [50, -146], [118, -106], [30, -100], [-60, -92]] : [[-110, -106], [-30, -134], [34, -154], [100, -106], [20, -98]]); x.fill(); });
    if (tp === 'hecho') { if (v === 1) { hend(x, curva([[24, -138], [-4, -104], [-8, -66], [18, -30]]), C, 9); hend(x, curva([[-70, 8], [-84, -20], [-80, -44], [-62, -66]]), C, 5, .7); } else hend(x, curva([[-34, -128], [-58, -90], [-54, -50], [-24, -20]]), C, 8); } });
  jugos(x, [[-70, -112, 22, 4.4, -.35], [56, -118, 16, 4, .15], [v === 1 ? -124 : -98, -56, 3.4, 12, .1]]); }));
const ponT = (x, X, Y, k, v, tp, al = 1) => { x.globalAlpha *= al; x.drawImage(taquito(v, tp), X - 200 * k, Y - 220 * k, 400 * k, 280 * k); x.globalAlpha /= al || 1; };
// ---- HUEVO cocido, medio, con la yema a la vista. 260×220, centro (130,105)
const huevo = i => tx('hu' + i, () => pinta(780, 660, x => { x.scale(3, 3); x.translate(130, 105); const rot = [-.35, .3, .06, -.12][i % 4]; con(x, () => { x.translate(8, 22); x.filter = 'blur(26px)'; x.fillStyle = 'rgba(80,26,2,.7)'; elip(x, 0, 6, 98, 62, rot); x.fill(); });
  const F = () => { x.beginPath(); x.moveTo(-94, 0); x.bezierCurveTo(-94, -44, -44, -62, 6, -60); x.bezierCurveTo(60, -56, 96, -30, 96, 2); x.bezierCurveTo(96, 36, 54, 58, 4, 58); x.bezierCurveTo(-50, 58, -94, 42, -94, 0); x.closePath(); };
  x.rotate(rot); con(x, () => { x.translate(2, 21); F(); x.fillStyle = LG(x, 0, 0, 0, 62, [[0, '#F3E6D2'], [.6, '#E2B98C'], [1, '#D07A34']]); x.fill(); x.strokeStyle = 'rgba(130,78,40,.7)'; x.lineWidth = 2; x.stroke(); });
  F(); x.fillStyle = LG(x, -60, -60, 50, 60, [[0, '#FFFFFF'], [.6, '#FFFCF4'], [1, '#EFE2CF']]); x.fill(); x.strokeStyle = 'rgba(150,110,76,.5)'; x.lineWidth = 1.6; x.stroke();
  con(x, () => { x.translate(10, 0); x.scale(1, .8); x.fillStyle = 'rgba(190,140,60,.35)'; elip(x, 0, 2, 52, 53); x.fill(); x.fillStyle = RG(x, 0, 0, 50, [[0, '#FFC43A'], [.55, '#FFB320'], [.86, '#F79A12'], [1, '#E8B24A']], -10, -12); elip(x, 0, 0, 49, 50); x.fill(); const R = RNG(4 + i); for (let k = 0; k < 70; k++) { const a = R() * TAU, d = Math.sqrt(R()) * 44; x.fillStyle = k % 2 ? 'rgba(255,236,150,.55)' : 'rgba(214,120,6,.4)'; elip(x, Math.cos(a) * d, Math.sin(a) * d, 1 + R() * 2.6, 1 + R() * 2); x.fill(); } });
  jugos(x, [[-62, -24, 5, 14, .7], [-30, -46, 18, 3.6, -.2], [-6, -20, 11, 4, -.5]]); }));
const ponH = (x, X, Y, k, i) => x.drawImage(huevo(i), X - 130 * k, Y - 105 * k, 260 * k, 220 * k);
// ---- cebolla, ajo y laurel
const VERD = { ceb: ['#FFF3D2', '#F3CF94', '#BC7C34'], ajo: ['#FFF8DC', '#F2DB9A', '#C49A48'], dor: ['#FDE8B4', '#F2C878', '#C08A3C'] };
// cebolla: cuadradito translúcido con sus capas; ajo: lámina ovalada
const dado = (tipo, i) => tx('da' + tipo + i, () => pinta(220, 220, x => { x.scale(2, 2); x.translate(55, 50); const R = RNG(700 + i * 5 + tipo.length), C = VERD[tipo], ajo = tipo === 'ajo', w = 17 + R() * 7, h = 10 + R() * 4, rot = (R() - .5) * 1.7, cur = 3 + R() * 4; con(x, () => { x.filter = 'blur(6px)'; x.fillStyle = 'rgba(52,16,0,.42)'; elip(x, 3, 9, w, h, rot); x.fill(); }); x.rotate(rot);
  const F = () => { if (ajo) return suave(x, [[-w * .8, 0], [-w * .3, -h], [w * .5, -h * .9], [w * .8, 0], [w * .4, h], [-w * .4, h]]); x.beginPath(); x.moveTo(-w, -h); x.quadraticCurveTo(0, -h - cur, w * .95, -h * .8); x.lineTo(w, h * .9); x.quadraticCurveTo(0, h - cur, -w * .9, h); x.closePath(); };
  con(x, () => { x.translate(0, 4.5); F(); x.fillStyle = C[2]; x.fill(); }); F(); x.fillStyle = LG(x, -w, -h, w, h, [[0, C[0]], [1, C[1]]]); x.fill(); if (!ajo) { x.strokeStyle = hexA(C[2], .45); x.lineWidth = 1.3; [-.3, .35].forEach(k => { x.beginPath(); x.moveTo(-w * .9, h * k); x.quadraticCurveTo(0, h * k - cur, w * .92, h * k + 1); x.stroke(); }); } x.strokeStyle = 'rgba(255,250,226,.55)'; x.lineWidth = 1.2; F(); x.stroke(); x.fillStyle = 'rgba(255,255,255,.75)'; elip(x, -w * .4, -h * .5, w * .24, 2); x.fill(); }));
const ponD = (x, t, X, Y, k, i) => x.drawImage(dado(t, i), X - 55 * k, Y - 50 * k, 110 * k, 110 * k);
const laurel = () => tx('laurel', () => pinta(840, 400, x => { x.scale(2, 2); x.translate(20, 100); const hoja = () => { x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(70, -64, 230, -76, 372, -8); x.bezierCurveTo(250, 58, 90, 60, 0, 0); };
  con(x, () => { x.translate(8, 18); x.filter = 'blur(14px)'; x.fillStyle = 'rgba(52,16,0,.55)'; hoja(); x.fill(); }); hoja(); x.fillStyle = LG(x, 60, -70, 200, 70, [[0, '#B4C878'], [.48, '#7A9844'], [.52, '#5E7C36'], [1, '#3A5820']]); x.fill();
  con(x, () => { hoja(); x.clip(); x.strokeStyle = 'rgba(226,238,170,.6)'; x.lineWidth = 2.4; for (let i = 0; i < 9; i++) { const a = 34 + i * 36; x.beginPath(); x.moveTo(a, -3); x.quadraticCurveTo(a + 30, -26, a + 62, -62); x.moveTo(a, -3); x.quadraticCurveTo(a + 34, 16, a + 58, 48); x.stroke(); } x.fillStyle = 'rgba(255,255,230,.4)'; suave(x, [[70, -34], [140, -54], [220, -52], [150, -40], [90, -22]]); x.fill(); }); linea(x, [[-14, 2], [180, -12], [372, -8]], '#DEE6A4', 5); x.strokeStyle = '#34501C'; x.lineWidth = 2; hoja(); x.stroke(); }));
const ponLa = (x, X, Y, k, rot) => con(x, () => { x.translate(X, Y); x.rotate(rot); x.scale(k, k * .84); x.drawImage(laurel(), -200, -100, 420, 200); });

// ================= 3 · el potaje dentro de una elipse S = {cx,cy,rx,ry} =================
const CALDO = ['#FF9A3A', '#E9701C', '#9C360A'], CLARO = ['#F6DFA6', '#E3BE74', '#A67A38'];
const caldoBase = (x, S, C, k = 1) => { x.fillStyle = RG(x, S.cx, S.cy, S.rx * 1.05, [[0, C[0]], [.55, C[1]], [1, hexMix(C[1], C[2], .8)]], S.cx - S.rx * .2, S.cy + S.ry * .1); x.globalAlpha *= k; x.fillRect(S.cx - S.rx - 9, S.cy - S.ry - 9, S.rx * 2 + 18, S.ry * 2 + 18); x.globalAlpha /= k || 1; };
const ojo = (x, X, Y, r) => { x.fillStyle = 'rgba(150,40,0,.4)'; elip(x, X + 1, Y + r * .16, r * 1.08, r * .62); x.fill(); x.fillStyle = RG(x, X, Y, r, [[0, 'rgba(255,186,80,.85)'], [.7, 'rgba(244,104,24,.8)'], [1, 'rgba(255,206,120,.95)']]); elip(x, X, Y, r, r * .54); x.fill(); x.fillStyle = 'rgba(255,252,236,.95)'; elip(x, X - r * .36, Y - r * .2, r * .26, r * .13, -.4); x.fill(); };
// menisco: el caldo que abraza la base de una pieza grande
const menisco = (x, X, Y, w, C = CALDO) => { x.strokeStyle = hexA(C[2], .5); x.lineWidth = 7; elip(x, X, Y, w, w * .24, 0, .1, PI - .1); x.stroke(); x.strokeStyle = 'rgba(255,226,160,.85)'; x.lineWidth = 3; elip(x, X, Y + 5, w * 1.02, w * .25, 0, .3, PI - .5); x.stroke(); };
// red de garbanzos: posiciones fijas y sin montarse demasiado
const red = (seed, d, S, n = 400) => tx(`red${seed}_${d}_${S.rx}`, () => { const R = RNG(seed), L = []; for (let i = 0; i < n * 14 && L.length < n; i++) { const a = R() * TAU, r = Math.sqrt(R()) * .985, u = Math.cos(a) * r, v = Math.sin(a) * r, X = S.cx + u * S.rx, Y = S.cy + v * S.ry; if (L.some(q => Math.hypot(q[0] - X, (q[1] - Y) * 1.45) < d * .8)) continue; L.push([X, Y, d * (.9 + .12 * v) * (.95 + R() * .12), i * 7 + 3, R()]); } return L.sort((a, b) => a[1] - b[1]); });
// o: caldo, piezas [[tipo,x,y,k,variante,rot]], dens, d, seed, velo, huecos [[x,y,rx,ry]] sin garbanzos
function potaje(x, S, o = {}) { const C = o.caldo || CALDO, R = RNG(o.seed || 9), d = o.d || 62, L = red(o.seed || 9, d, S), H = o.huecos || [], dentro = q => H.some(h => ((q[0] - h[0]) / h[2]) ** 2 + ((q[1] - h[1]) / h[3]) ** 2 < 1);
  con(x, () => { elip(x, S.cx, S.cy, S.rx, S.ry); x.clip(); caldoBase(x, S, C);
    red((o.seed || 9) + 50, d, S).forEach(q => ponG(x, q[0], q[1] + 7, q[2] * .95, q[3] + 4)); caldoBase(x, S, C, o.velo ?? .66);
    for (let i = 0; i < 40; i++) { const m = R() * TAU, k = Math.sqrt(R()) * .95; ojo(x, S.cx + Math.cos(m) * k * S.rx, S.cy + Math.sin(m) * k * S.ry, 4 + R() * R() * 14); }
    const T = L.filter(q => q[4] < (o.dens ?? .62) && !dentro(q)).map(q => [q[1], 'g', q]); (o.piezas || []).forEach(p => T.push([p[2] + (p[0] === 'e' ? 4 : 16), 'p', p]));
    T.sort((a, b) => a[0] - b[0]).forEach(([, t, q]) => { if (t === 'g') { ponG(x, q[0], q[1], q[2], q[3]); return; } const [tp, X, Y, k, v = 0, rot = 0] = q; if (tp === 'e') ponE(x, X, Y, k, v, rot); else if (tp === 'h') ponH(x, X, Y, k, v); else if (tp === 't') { con(x, () => { x.filter = `blur(${12 * Z}px)`; x.fillStyle = 'rgba(120,36,4,.55)'; elip(x, X + 14, Y, 150 * k, 40 * k); x.fill(); }); ponT(x, X, Y, k, v); menisco(x, X, Y - 4, 128 * k, C); } else if (tp === 'l') ponLa(x, X, Y, k, rot); else if (tp === 'p') perej(x, X, Y, k, rot, v); });
    for (let i = 0; i < 60; i++) { const m = R() * TAU, k = Math.sqrt(R()) * .97; x.fillStyle = 'rgba(255,240,200,.75)'; elip(x, S.cx + Math.cos(m) * k * S.rx, S.cy + Math.sin(m) * k * S.ry, 3 + R() * 5, 1.2 + R() * 1.6, -.3); x.fill(); }
    con(x, () => { x.globalCompositeOperation = 'multiply'; x.fillStyle = LG(x, S.cx - S.rx * .8, S.cy - S.ry * .95, S.cx - S.rx * .5, S.cy - S.ry * .3, [[0, '#C98A5C'], [1, '#FFFFFF']]); x.fillRect(S.cx - S.rx, S.cy - S.ry, S.rx * 2, S.ry * 2); });
    borr(x, 10, () => { x.lineWidth = 14; x.strokeStyle = 'rgba(110,34,4,.42)'; elip(x, S.cx, S.cy, S.rx, S.ry); x.stroke(); }); }); }
