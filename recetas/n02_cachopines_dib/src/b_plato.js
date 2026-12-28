// ================= 2 · el cachopín: losa redondeada en tres cuartos, cubierta miga a miga =================
const KY = .5, KZ = .87;                              // vista a 30° sobre la mesa
const FRITO = ['#6E3510', '#9C5317', '#C97F27', '#E5A640', '#F4C566', '#FCE09A'], CRUDO = ['#A27E4C', '#C6A069', '#DDBD86', '#EDD5A6', '#F8E8C6', '#FFF6E0'];
const LUZ = (() => { const v = [-.5, .3, .81], l = Math.hypot(...v); return v.map(a => a / l); })();
// q = { cx, cy, s, yaw, W, D, H, seed, ton, corte }: en la mesa, el centro (o el pie del corte) está en (cx, cy)
const PR = (q, a, b, z) => { const c = Math.cos(rad(q.yaw || 0)), n = Math.sin(rad(q.yaw || 0)), s = q.s || 1; return [q.cx + s * (a * c - b * n), q.cy + s * ((a * n + b * c) * KY - z * KZ)]; };
const planta = (q, f) => { const c = Math.cos(f), n = Math.sin(f), m = 2.7, r = 1 / Math.pow(Math.pow(Math.abs(c), m) + Math.pow(Math.abs(n), m), 1 / m), S = q.seed || 1, w = 1 + .035 * Math.sin(f * 3 + S) + .025 * Math.sin(f * 5 + S * 2.1) ; return [c * r * w * q.W, n * r * w * q.D]; };
function superficie(q, f, v) {                        // v 0..1 = cara de arriba; 1..2 = canto
  const [A, B] = planta(q, f), S = q.seed || 1, e = Math.min(.45, q.H * .62 / Math.min(q.W, q.D));
  let ro, z, nr, nz; if (v < 1) { ro = v * (1 - e); z = q.H * (1 - .05 * ro * ro); nr = .16 * ro; nz = 1; } else { const b = rad(lerp(88, -58, v - 1)); ro = 1 - e + e * Math.cos(b); z = q.H * (.5 + .47 * Math.sin(b)); nr = Math.cos(b); nz = Math.sin(b); }
  const a = A * ro, b = B * ro, l = Math.hypot(A / q.W / q.W, B / q.D / q.D) || 1, k = 60 / Math.min(q.W, q.D) * 2.2, gx = Math.sin(a * .021 * k + S) + .6 * Math.sin(b * .033 * k + S * 3 + a * .012), gy = Math.cos(b * .027 * k + S * 2) + .6 * Math.sin(a * .037 * k + S);
  z += q.H * .035 * (Math.sin(a * .021 * k + S + 1.5) + Math.sin(b * .027 * k + S * 2)) * (v < 1 ? 1 : 2 - v);
  return { a, b, z, n: [A / q.W / q.W / l * nr + gx * .13, B / q.D / q.D / l * nr + gy * .13, nz], tos: .5 + .16 * gx * gy + .3 * Math.sin(a * .0085 * k + S * 1.7) * Math.cos(b * .013 * k + S * 2.3) };
}
function miga(x, X, Y, r, R, L, v, brillo) {           // una miga: sombra debajo, cara en su tono y faceta de luz
  const P = irregular(R, X, Y, r, r * (.6 + R() * .3), 5 + Math.floor(R() * 2), .34, R() * TAU);
  x.fillStyle = hexA(L[0], .55); pts(x, P.map(q => [q[0] + r * .22, q[1] + r * .42])); x.fill();
  x.fillStyle = ramp(L, v); pts(x, P); x.fill();
  if (brillo) { x.fillStyle = ramp(L, v + .24); pts(x, irregular(R, X - r * .2, Y - r * .22, r * .5, r * .32, 4, .3, R() * 3)); x.fill(); }
}
function rebozado(x, q) {
  const s = q.s || 1, L = q.ton || FRITO, R = RNG((q.seed || 1) * 31 + 5), c = Math.cos(rad(q.yaw || 0)), sn = Math.sin(rad(q.yaw || 0)), g = (q.g || 6.4), f0 = q.corte ? PI : 0, f1 = q.corte ? TAU : TAU;
  // cuerpo macizo, por capas, para que no quede ni un hueco
  for (let i = 0; i <= 16; i++) { const v = 2 - i / 16, P = []; for (let j = 0; j <= 60; j++) { const o = superficie(q, lerp(f0, f1, j / 60), v); P.push(PR(q, o.a, o.b, o.z)); } pts(x, P); x.fillStyle = ramp(L, .06 + .36 * i / 16); x.fill(); }
  const n = Math.round((q.W * q.D * 4 + (q.W + q.D) * 4 * q.H * .8) * (q.corte ? .5 : 1) / (g * g) * (q.dens || 1.25)), M = [];
  for (let i = 0; i < n; i++) { const canto = R() < q.H * 1.9 / (q.H * 1.9 + Math.min(q.W, q.D)), f = lerp(f0, f1, R()), o = superficie(q, f, canto ? 1 + R() : Math.sqrt(R())), nx = o.n[0] * c - o.n[1] * sn, ny = o.n[0] * sn + o.n[1] * c, nz = o.n[2], l = Math.hypot(nx, ny, nz); if ((ny * .87 + nz * .5) / l < -.42) continue;
    const p0 = PR(q, o.a, o.b, o.z), luz = (nx * LUZ[0] + ny * LUZ[1] + nz * LUZ[2]) / l; M.push({ p: p0, d: (o.a * sn + o.b * c) * .87 + o.z * .5, v: .1 + .66 * Math.max(0, luz) + (o.tos - .5) * .62 + (R() - .5) * .32, r: g * s * (.62 + R() * R() * .95), h: R() }); }
  M.sort((a, b) => a.d - b.d).forEach(m => miga(x, m.p[0], m.p[1], m.r, R, L, m.v, m.h < .62 && m.v > .32));
}
// silueta del corte (en local: a, z) y el punto de la página que le toca
const bordeCorte = (q, m = 0, N = 40) => { const e = Math.min(.45, q.H * .62 / Math.min(q.W, q.D)), P = [], ex = q.W * e; for (let i = 0; i <= N; i++) { const b = rad(lerp(-90, 90, i / N)); P.push([q.W * (1 - e) + (ex - m) * Math.cos(b), q.H * .5 + (q.H * .48 - m) * Math.sin(b)]); } const X1 = q.W * (1 - e), T = [], U = []; for (let i = 1; i < 14; i++) { const a = lerp(X1, -X1, i / 14); T.push([a, q.H * .98 - m]); U.push([-a, q.H * .02 + m]); } return [...P, ...T, ...P.map(([a, z]) => [-a, z]).reverse(), ...U]; };
const ZQ = .43, QW = .8;                              // altura del queso dentro del corte
function cara(x, q) {                                 // el corte: costra, lomo, jamón, queso y lomo
  const R = RNG(q.seed * 17 + 3), s = q.s || 1, c = Math.cos(rad(q.yaw)), n = Math.sin(rad(q.yaw)), O = PR(q, 0, 0, q.H), { W, H } = q;
  con(x, () => {
    x.transform(c * s, n * KY * s, 0, KZ * s, O[0], O[1]);       // y local hacia abajo desde arriba del corte
    const B = m => bordeCorte(q, m).map(([a, z]) => [a, H - z]), Y = z => H * (1 - z);
    x.fillStyle = '#8A4712'; pts(x, B(-2)); x.fill(); x.fillStyle = LG(x, 0, 0, 0, H, [[0, '#E9AC4B'], [1, '#B26A20']]); pts(x, B(3)); x.fill();
    for (let i = 0; i < 260; i++) { const P = bordeCorte(q, 6), a = elige(R, P); x.fillStyle = elige(R, FRITO.slice(1, 5)); pts(x, irregular(R, a[0] + (R() - .5) * 9, H - a[1] + (R() - .5) * 7, 3 + R() * 3, 2 + R() * 3, 5)); x.fill(); }
    x.save(); pts(x, B(12)); x.clip();
    // carne: lomo hecho, claro y jugoso, con la fibra a la vista
    x.fillStyle = LG(x, 0, 0, 0, H, [[0, '#FCE9CF'], [.4, '#F9DCBC'], [.62, '#EFC9A2'], [1, '#E3B58A']]); x.fillRect(-W, 0, W * 2, H);
    const carne = (z0, z1) => { for (let i = 0; i < 105; i++) { const a = (R() * 2 - 1) * W, y = Y(lerp(z0, z1, R())), l = 16 + R() * 54, i1 = (R() - .5) * 10 + a * .02; x.strokeStyle = elige(R, ['rgba(255,247,235,.75)', 'rgba(255,240,224,.6)', 'rgba(214,150,104,.4)', 'rgba(226,164,120,.4)', 'rgba(184,116,70,.24)']); x.lineWidth = 1.2 + R() * 3.4; x.beginPath(); x.moveTo(a, y); x.quadraticCurveTo(a + l * .5, y + i1 - 3, a + l, y + i1); x.stroke(); }
      for (let i = 0; i < 9; i++) { const a = (R() * 2 - 1) * W * .9, y = Y(lerp(z0, z1, .15 + R() * .7)); x.fillStyle = 'rgba(255,255,255,.62)'; suave(x, irregular(R, a, y, 9 + R() * 15, 2 + R() * 2.4, 7, .3, -.05)); x.fill(); } };
    carne(.62, .95); carne(.05, .34);
    x.strokeStyle = 'rgba(150,84,44,.5)'; x.lineWidth = 7; pts(x, B(11)); x.stroke();
    x.fillStyle = LG(x, 0, Y(.66), 0, Y(.52), [[0, 'rgba(120,40,24,0)'], [1, 'rgba(120,40,24,.55)']]); x.fillRect(-W, Y(.66), W * 2, H * .14);
    x.fillStyle = LG(x, 0, Y(.37), 0, Y(.24), [[0, 'rgba(120,70,20,.62)'], [1, 'rgba(120,70,20,0)']]); x.fillRect(-W, Y(.37), W * 2, H * .13);
    // hueco del relleno, cálido
    x.fillStyle = '#7C2A12'; pts(x, [[-W, Y(.6)], [W, Y(.6)], [W, Y(.34)], [-W, Y(.34)]]); x.fill();
    // jamón serrano: lonchas plegadas, granate, con su veta de tocino
    [[.565, '#8E1B22', '#6B1018'], [.54, '#B42B33', '#8A1A22'], [.515, '#A02029', '#74131B'], [.49, '#C63D42', '#93202A']].forEach(([z, a1, a2], j) => { const f = a => Y(z) + 4.2 * Math.sin(a * .05 + j * 1.9 + q.seed) + 2.6 * Math.sin(a * .113 + j), T = [], U = []; for (let a = -W; a <= W; a += 6) { T.push([a, f(a) - 5.5 - 1.6 * Math.sin(a * .08 + j)]); U.unshift([a, f(a) + 5.5]); }
      x.fillStyle = a2; pts(x, [...T, ...U.map(u => [u[0], u[1] + 3])]); x.fill(); x.fillStyle = a1; pts(x, [...T, ...U]); x.fill(); x.strokeStyle = 'rgba(255,170,160,.7)'; x.lineWidth = 1.8; pts(x, T.map(u => [u[0], u[1] + 1.4]), false); x.stroke();
      for (let i = 0; i < 9; i++) { const a = (R() * 2 - 1) * W, l = 10 + R() * 26; x.strokeStyle = 'rgba(255,221,204,.92)'; x.lineWidth = 1.6 + R() * 2; x.beginPath(); x.moveTo(a, f(a)); x.quadraticCurveTo(a + l / 2, f(a + l / 2) - 1, a + l, f(a + l)); x.stroke(); } });
    x.restore();
    // luz general del corte
    pts(x, B(3)); x.clip(); x.fillStyle = LG(x, -W, 0, W, H * .4, q.yaw < 0 ? [[0, 'rgba(255,240,214,.2)'], [.6, 'rgba(255,240,214,0)'], [1, 'rgba(110,50,16,.26)']] : [[0, 'rgba(255,240,214,.14)'], [.5, 'rgba(110,50,16,.04)'], [1, 'rgba(110,50,16,.34)']]); x.fillRect(-W, 0, W * 2, H);
  });
  // migas del filo, que montan sobre el corte
  const P = bordeCorte(q, -1, 60); for (let i = 0; i < 330; i++) { const [a, z] = elige(R, P), p0 = PR(q, a + (R() - .5) * 7, 1, z + (R() - .5) * 7), v = z > q.H * .6 ? .5 + R() * .38 : z < q.H * .2 ? .1 + R() * .25 : .28 + R() * .35; miga(x, p0[0], p0[1], (3.6 + R() * 5) * s, R, FRITO, v, v > .4); }
}
const mitad = (x, q) => { rebozado(x, q); cara(x, q); };

// ---- queso fundido: banda, goterones y charcos en una sola masa con volumen ----
function queso(x, q, G, u, o = {}) {                  // G: [a, ancho, largo, retraso]; u 0..1 = cuánto ha caído
  const s = q.s || 1, F = (a, z) => PR(q, a, 2, z), forma = y => {
    const T = [], U = []; for (let a = -q.W * QW; a <= q.W * QW + 1; a += q.W * .05) { const e = 1 - Math.pow(Math.abs(a) / (q.W * QW), 6), t = F(a, q.H * (ZQ + .05 * e) + 2.2 * Math.sin(a * .06 + q.seed)), b = F(a, q.H * (ZQ - .085 * e) + 3.5 * Math.sin(a * .045 + q.seed * 2)); T.push(t); U.unshift(b); } suave(y, [...T, ...U]); y.fill();
    G.forEach(([a, w, l, d], i) => { const k = clamp((u - d) / (1 - d)), L = l * s * (.16 + .84 * k), p0 = F(a, q.H * (ZQ - .03)), an = w * s, X = p0[0], Y0 = p0[1], Y1 = Y0 + L, su = Y0 + (o.suelo || 1e4) * s, t = Math.min(Y1, su), v = Math.min(1, L / (60 * s)), ce = an * lerp(.5, .3, v), bu = an * .5; if (L < 4) return;
      y.beginPath(); y.moveTo(X - an * 1.15, Y0 - 5 * s); y.bezierCurveTo(X - an * .5, Y0 + 4 * s, X - ce, Y0 + 14 * s, X - ce, lerp(Y0, t, .55)); y.bezierCurveTo(X - ce, lerp(Y0, t, .8), X - bu, t - bu * .9, X - bu, t); y.arc(X, t, bu, PI, 0, true); y.bezierCurveTo(X + bu, t - bu * .9, X + ce, lerp(Y0, t, .8), X + ce, lerp(Y0, t, .55)); y.bezierCurveTo(X + ce, Y0 + 14 * s, X + an * .5, Y0 + 4 * s, X + an * 1.15, Y0 - 5 * s); y.closePath(); y.fill();
      if (Y1 > su - 4 * s) { const c = clamp((Y1 - su + 4 * s) / (30 * s)); suave(y, irregular(RNG(q.seed * 9 + i), X + 4 * s, su + 3 * s, an * (.7 + 1.35 * c), an * (.3 + .42 * c), 10, .16)); y.fill(); } });
    if (o.mas) o.mas(y); };
  // sombra del queso sobre el corte y el plato
  borr(x, 5 * s, () => { x.fillStyle = 'rgba(96,44,8,.5)'; x.translate(6 * s, 8 * s); forma(x); });
  const Bx = o.caja || [Math.floor(q.cx - q.W * s - 60), Math.floor(q.cy - q.H * s - 10), Math.ceil(q.W * s * 2 + 120), Math.ceil(q.H * s + 150 * s)];
  relieve(x, Bx, forma, y => LG(y, 0, q.cy - q.H * .6 * s, 0, q.cy + 60 * s, [[0, '#FFD65C'], [.5, '#FBC63F'], [1, '#F2B32E']]), { r: 5 * s, d: 5 * s, sombra: '#B56A0C', luz: '#FFF6BE', as: .85, al: .85, encima: y => { // brillos con forma
    y.globalCompositeOperation = 'source-atop'; y.strokeStyle = 'rgba(255,255,248,.95)'; y.lineWidth = 4.2 * s; G.forEach(([a, w, l, d]) => { const k = clamp((u - d) / (1 - d)), L = Math.min((o.suelo || 1e4) * s, l * s * (.16 + .84 * k)), p0 = F(a, q.H * (ZQ - .03)); if (L < 26 * s) return; y.beginPath(); y.moveTo(p0[0] - w * .14 * s, p0[1] + 12 * s); y.lineTo(p0[0] - w * .17 * s, p0[1] + L * .62); y.stroke(); y.beginPath(); y.arc(p0[0] - w * .14 * s, p0[1] + L - 2 * s, 2.4 * s, 0, TAU); y.stroke(); });
    y.lineWidth = 3.4 * s; [-.6, -.2, .3, .62].forEach((f, i) => { const a = F(q.W * QW * f, q.H * (ZQ + .012)), b = F(q.W * QW * (f + .14), q.H * (ZQ + .014)); y.beginPath(); y.moveTo(...a); y.lineTo(...b); y.stroke(); }); } });
}
// hebras que cuelgan de una mitad a la otra; se afinan al separarse
function hebras(x, qa, qb, sep, t) {
  const s = qa.s || 1; [[.66, .45, -.68, .45, 25, 14], [.64, .415, -.64, .415, 32, 38], [.50, .40, -.52, .40, 20, 68], [.69, .43, -.70, .43, 15, 26]].forEach(([a, za, b, zb, w, cae], i) => {
    const A = PR(qa, a * qa.W * .92, 3, za * qa.H), B = PR(qb, b * qb.W * .92, 3, zb * qb.H), g = w * s * lerp(1.15, .62, sep), c = cae * s * (.45 + .55 * sep) + 3 * s * Math.sin(t * 2.2 + i), N = 22, T = [], U = []; for (let j = 0; j <= N; j++) { const k = j / N, X = lerp(A[0], B[0], k), Y = lerp(A[1], B[1], k) + c * 4 * k * (1 - k), e = g * (.42 + .5 * Math.pow(Math.abs(2 * k - 1), 2)) * Math.min(1, .35 + 9 * k * (1 - k)); T.push([X, Y - e / 2]); U.unshift([X, Y + e / 2]); }
    x.fillStyle = 'rgba(96,44,8,.28)'; pts(x, [...T, ...U].map(p => [p[0] + 3 * s, p[1] + 7 * s])); x.fill(); x.fillStyle = '#D48F1C'; pts(x, [...T, ...U.map(p => [p[0], p[1] + 1.5 * s])]); x.fill(); x.fillStyle = '#FFD257'; pts(x, [...T, ...U.map(p => [p[0], p[1] - 1.6 * s])]); x.fill(); x.strokeStyle = 'rgba(255,253,226,.95)'; x.lineWidth = Math.max(1.4, g * .17); pts(x, T.slice(2, -2).map(p => [p[0], p[1] + g * .16]), false); x.stroke(); });
}

// ---- plato de loza con filo dorado, limón y perejil ----
function plato(x, cx, cy, rx, ry, g = 20, oro = true) {
  borr(x, 26, () => { x.fillStyle = 'rgba(0,20,13,.66)'; elip(x, cx + 22, cy + g + 34, rx * .99, ry * 1.02); x.fill(); });
  x.fillStyle = LG(x, cx - rx, 0, cx + rx, 0, [[0, '#C9BBA4'], [.3, '#EFE6D6'], [1, '#8D8570']]); elip(x, cx, cy + g, rx * .985, ry * .985); x.fill();
  x.fillStyle = LG(x, cx - rx, cy - ry, cx + rx * .7, cy + ry, [[0, '#FFFFFF'], [.55, '#FBF5EA'], [1, '#DCD1BC']]); elip(x, cx, cy, rx, ry); x.fill();
  x.strokeStyle = oro ? LG(x, cx - rx, 0, cx + rx, 0, [[0, '#F7D27F'], [.22, '#FFF0BE'], [.45, '#C98A2B'], [.7, '#F2C666'], [1, '#93601A']]) : 'rgba(255,255,255,.9)'; x.lineWidth = Math.max(4, rx * .012); elip(x, cx, cy, rx - 3, ry - 2); x.stroke();
  x.fillStyle = LG(x, cx - rx * .7, cy - ry * .7, cx + rx * .6, cy + ry * .7, [[0, '#D9CDB8'], [.5, '#F1E9DB'], [1, '#FFFDF8']]); elip(x, cx, cy, rx * .805, ry * .785); x.fill();
  x.fillStyle = LG(x, 0, cy - ry * .7, 0, cy + ry * .75, [[0, '#EDE4D5'], [1, '#FBF7EF']]); elip(x, cx + 3, cy + 5, rx * .792, ry * .765); x.fill();
  x.strokeStyle = 'rgba(255,255,255,.95)'; x.lineWidth = rx * .018; elip(x, cx, cy, rx * .9, ry * .895, 0, rad(150), rad(200)); x.stroke(); x.lineWidth = rx * .009; elip(x, cx, cy, rx * .9, ry * .895, 0, rad(205), rad(216)); x.stroke();
}
function limon(x, cx, cy, s, rot) {                   // cuarto de limón: corteza, blanco y gajos
  con(x, () => { borr(x, 9, () => { x.fillStyle = 'rgba(80,56,20,.45)'; elip(x, cx + 14 * s, cy + 34 * s, 108 * s, 24 * s); x.fill(); }); x.translate(cx, cy); x.rotate(rad(rot)); x.scale(s, s);
    x.fillStyle = LG(x, 0, -80, 0, 40, [[0, '#FFE34A'], [.6, '#F3BE1B'], [1, '#C98A08']]); x.beginPath(); x.moveTo(-112, 26); x.bezierCurveTo(-96, -64, -30, -92, 20, -86); x.bezierCurveTo(76, -78, 110, -30, 116, 14); x.quadraticCurveTo(20, -30, -112, 26); x.fill();
    const R = RNG(8); for (let i = 0; i < 70; i++) { const a = -100 + R() * 205, b = -80 + R() * 90; if (b > -10 - Math.cos(a / 90) * 20) continue; x.fillStyle = 'rgba(190,128,8,.28)'; elip(x, a, b * Math.cos(a / 118 * 1.1), 2.2, 1.7); x.fill(); }
    x.fillStyle = '#FFF9DC'; const g = () => { x.beginPath(); x.moveTo(-112, 26); x.quadraticCurveTo(20, -34, 116, 14); x.quadraticCurveTo(66, 66, -4, 64); x.quadraticCurveTo(-70, 60, -112, 26); }; g(); x.fill(); x.save(); g(); x.clip();
    [[-98, 25, -44, 6, -12, 52, -66, 48], [-38, 4, 20, -8, 12, 54, -4, 54], [28, -8, 74, 0, 58, 46, 20, 54], [80, 2, 106, 14, 88, 34, 66, 44]].forEach(P => { x.beginPath(); x.moveTo(P[0], P[1]); x.lineTo(P[2], P[3]); x.quadraticCurveTo(P[4] + 6, P[5] - 20, P[4], P[5]); x.lineTo(P[6], P[7]); x.closePath(); x.fillStyle = LG(x, 0, -10, 0, 60, [[0, '#FFEE7C'], [1, '#F6CB2C']]); x.fill(); });
    for (let i = 0; i < 34; i++) { const a = -90 + R() * 190, b = 4 + R() * 44; x.strokeStyle = 'rgba(255,255,226,.85)'; x.lineWidth = 2.4; x.beginPath(); x.moveTo(a, b); x.lineTo(a - 3 + a * .03, b + 9); x.stroke(); } x.restore(); x.strokeStyle = 'rgba(255,255,255,.85)'; x.lineWidth = 6; x.beginPath(); x.moveTo(-62, -42); x.quadraticCurveTo(-28, -72, 14, -74); x.stroke(); });
}
function perejil(x, cx, cy, s, rot, seed) {           // ramita: hojas dentadas con nervio
  const R = RNG(seed); con(x, () => { x.translate(cx, cy); x.rotate(rad(rot)); x.scale(s, s); x.strokeStyle = '#4F7F2A'; x.lineWidth = 6; x.beginPath(); x.moveTo(0, 60); x.quadraticCurveTo(6, 20, 0, -10); x.stroke();
    [[-32, 14, -62], [34, 10, 58], [-26, -22, -30], [28, -26, 28], [0, -44, 0]].forEach(([a, b, g], i) => con(x, () => { x.translate(a, b); x.rotate(rad(g)); const P = []; [[0, 26], [-13, 18], [-10, 10], [-27, 6], [-18, -2], [-30, -15], [-15, -15], [-16, -31], [-5, -23], [0, -42], [6, -23], [17, -30], [15, -14], [30, -13], [18, -1], [27, 8], [10, 10], [12, 18]].forEach(([u, v]) => P.push([u * (1 + R() * .15), v * (1 + R() * .15)])); x.fillStyle = 'rgba(10,40,16,.45)'; pts(x, P.map(q => [q[0] + 5, q[1] + 7])); x.fill(); x.fillStyle = LG(x, -20, -30, 20, 26, [[0, '#9BD04E'], [.5, '#57A034'], [1, '#2B6B24']]); pts(x, P); x.fill(); x.strokeStyle = 'rgba(225,250,180,.8)'; x.lineWidth = 2; x.beginPath(); x.moveTo(0, 24); x.lineTo(0, -34); x.moveTo(0, 6); x.lineTo(-16, -8); x.moveTo(0, 6); x.lineTo(17, -7); x.stroke(); })); });
}
const migasSueltas = (x, L, seed, s = 1, ton = FRITO) => { const R = RNG(seed); L.forEach(([a, b, r]) => { x.fillStyle = 'rgba(90,58,24,.4)'; elip(x, a + r * .5, b + r * .7, r * 1.2, r * .6); x.fill(); miga(x, a, b, r * s, R, ton, .4 + R() * .45, true); }); };

// ================= 3 · los dos platos =================
// A · uno abierto en dos, con las caras hacia aquí, y otro entero detrás. e = escala; (ox, oy) = centro del plato
const PLA = (n, e, ox, oy) => { const X = a => ox + (a - 540) * e, Y = b => oy + (b - 1090) * e, qa = { cx: X(304), cy: Y(1170), s: e, yaw: -12, W: 208, D: 214, H: 196, seed: 3, corte: 1 }, qb = { cx: X(778), cy: Y(1166), s: e, yaw: 12, W: 208, D: 214, H: 196, seed: 8, corte: 1 }, qc = { cx: X(560), cy: Y(968), s: e, yaw: 7, W: 300, D: 178, H: 158, seed: 12 }, K = (k, fn, amp = 0) => tx('PLA' + n + k, () => capa(fn, amp));
  const som = (x, q, dy = 0) => borr(x, 15 * e, () => { x.fillStyle = 'rgba(78,44,14,.62)'; const P = []; for (let i = 0; i <= 40; i++) { const o = planta(q, q.corte ? lerp(PI, TAU, i / 40) : i / 40 * TAU); P.push(PR(q, o[0] * 1.03, o[1], 0)); } pts(x, P.map(p => [p[0] + 24 * e, p[1] + (14 + dy) * e])); x.fill(); });
  const o = { qa, qb, e, fondo: () => K('f', x => { plato(x, ox, oy, 512 * e, 262 * e, 20 * e); perejil(x, X(104), Y(1050), 1.0 * e, -52, 3); perejil(x, X(976), Y(1046), .96 * e, 50, 5); som(x, qc); rebozado(x, qc); borr(x, 20 * e, () => { x.globalCompositeOperation = 'source-atop'; x.fillStyle = 'rgba(70,30,4,.42)'; elip(x, X(330), Y(1010), 190 * e, 60 * e, -.2); x.fill(); elip(x, X(790), Y(1010), 190 * e, 60 * e, .2); x.fill(); });
      const R = RNG(4), L = []; for (let i = 0; i < 26; i++) { const a = rad(20 + R() * 140), r = .78 + R() * .12; L.push([X(540 + Math.cos(a) * 470 * r), Y(1090 + Math.sin(a) * 225 * r), (3 + R() * 5) * e]); } migasSueltas(x, L, 6); }),
    a: () => K('a', x => mitad(x, qa)), b: () => K('b', x => mitad(x, qb)), sa: () => K('sa', x => som(x, qa)), sb: () => K('sb', x => som(x, qb)), lim: () => K('l', x => limon(x, X(900), Y(1236), .95 * e, -8)) };
  const GA = [[-118, 34, 150, .0], [-52, 27, 92, .12], [22, 38, 138, .05], [92, 30, 108, .2]], GB = [[-104, 34, 120, .1], [-34, 40, 150, .0], [38, 26, 84, .22], [106, 34, 140, .08]];
  // sep: 0 juntas … 1 separadas; u: queso caído
  o.pinta = (x, sep, u, t) => { const d = (1 - sep) * 46 * e, A = { ...qa, cx: qa.cx + d }, B = { ...qb, cx: qb.cx - d }; x.drawImage(o.fondo(), 0, 0); x.drawImage(o.sa(), d, 0); x.drawImage(o.sb(), -d, 0); x.drawImage(o.a(), d, 0); x.drawImage(o.b(), -d, 0); hebras(x, A, B, sep, t); queso(x, A, GA, u, { suelo: 92 }); queso(x, B, GB, u, { suelo: 90 }); x.drawImage(o.lim(), 0, 0); };
  return o; };
// B · media pieza apoyada sobre la otra, un solo corte grande
const PLB = x => { const q1 = { cx: 420, cy: 1185, s: 1.32, yaw: -8, W: 235, D: 190, H: 215, seed: 5, corte: 1 }, q0 = { cx: 740, cy: 1040, s: 1.1, yaw: 24, W: 230, D: 185, H: 180, seed: 15 }; plato(x, 540, 1100, 512, 262, 20); perejil(x, 930, 1150, 1.2, 40, 3); rebozado(x, q0); borr(x, 16, () => { x.fillStyle = 'rgba(60,28,6,.6)'; elip(x, 470, 1190, 320, 40); x.fill(); }); mitad(x, q1); queso(x, q1, [[-150, 36, 130, 0], [-80, 28, 80, 0], [10, 42, 135, 0], [90, 30, 100, 0], [150, 34, 125, 0]], 1, { suelo: 90 }); limon(x, 860, 1262, .95, -8); };
