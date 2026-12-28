// Cachopines de lomo (n02), versión en DIBUJO. Todo se pinta en canvas 2D dentro de engine.html:
// plato, manos, cacharros y movimiento propios; ninguna imagen externa. Se genera con montar.sh a partir de src/.
// ================= 1 · útiles de dibujo (canvas 2D, coordenadas de página 1080×1920) =================
const PI = Math.PI, TAU = PI * 2, rad = g => g * PI / 180;
const RNG = s => { s = (s * 7919 + 13) % 2147483647; const f = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; f(); f(); return f; };
const cv = (w = 1080, h = 1920) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.lineJoin = x.lineCap = 'round'; return x; };
const pinta = (w, h, fn) => { const x = cv(w, h); fn(x); return x.canvas; };
const LG = (x, a, b, c, d, st) => { const g = x.createLinearGradient(a, b, c, d); st.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const RG = (x, a, b, r, st, a0 = a, b0 = b, r0 = 0) => { const g = x.createRadialGradient(a0, b0, r0, a, b, r); st.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const con = (x, fn) => { x.save(); fn(x); x.restore(); };
const elip = (x, cx, cy, rx, ry, rot = 0, a = 0, b = TAU) => { x.beginPath(); x.ellipse(cx, cy, Math.max(0, rx), Math.max(0, ry), rot, a, b); };
const pts = (x, P, cerrar = true) => { x.beginPath(); P.forEach((q, i) => i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1])); if (cerrar) x.closePath(); };
// curva cerrada suave que pasa cerca de los puntos
const suave = (x, P) => { const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], n = P.length; x.beginPath(); let q = m(P[n - 1], P[0]); x.moveTo(q[0], q[1]); P.forEach((a, i) => { q = m(a, P[(i + 1) % n]); x.quadraticCurveTo(a[0], a[1], q[0], q[1]); }); x.closePath(); };
const irregular = (R, cx, cy, rx, ry, n, j = .35, rot = 0) => [...Array(n)].map((_, i) => { const a = i / n * TAU + (R() - .5) * 1.1 / n * 3, r = 1 - j + R() * j * 1.6, u = Math.cos(a) * r * rx, v = Math.sin(a) * r * ry, c = Math.cos(rot), s = Math.sin(rot); return [cx + u * c - v * s, cy + u * s + v * c]; });
const elige = (R, L) => L[Math.floor(R() * L.length)];
const borr = (x, b, fn) => con(x, () => { x.filter = `blur(${b}px)`; fn(x); });
// pulso de mano: desplaza un poco filas y columnas para que ninguna arista salga de regla
function pulso(c, amp = 1.6, seed = 3) {
  const w = c.width, h = c.height, on = v => Math.sin(v / 23 + seed) * .5 + Math.sin(v / 9.7 + seed * 2.3) * .32 + Math.sin(v / 51 + seed * 5) * .6;
  const a = pinta(w, h, x => { for (let y = 0; y < h; y += 2) x.drawImage(c, 0, y, w, 2, Math.round(on(y) * amp * 4) / 4, y, w, 2); });
  return pinta(w, h, x => { for (let u = 0; u < w; u += 2) x.drawImage(a, u, 0, 2, h, u, Math.round(on(u + 400) * amp * 4) / 4, 2, h); });
}
const capa = (fn, amp) => { const c = pinta(1080, 1920, fn); return amp === 0 ? c : pulso(c, amp); };
const hexA = (h, a) => { const n = [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16)); return `rgba(${n},${a})`; };
const ACERO = [[0, '#59656F'], [.07, '#C3CCD4'], [.16, '#F7FAFC'], [.27, '#AEB9C3'], [.44, '#7E8B97'], [.58, '#C9D2D9'], [.7, '#EFF3F6'], [.84, '#8B97A2'], [1, '#434E58']];
const sombraSuelo = (x, cx, cy, rx, ry, a = .6) => borr(x, 22, () => { x.fillStyle = `rgba(2,16,27,${a})`; elip(x, cx + rx * .07, cy, rx, ry); x.fill(); });
const cilindro = (x, cx, y0, rx, ry, y1, rx1 = rx, ry1 = ry) => { x.beginPath(); x.ellipse(cx, y0, rx, ry, 0, PI, 0, true); x.lineTo(cx + rx1, y1); x.ellipse(cx, y1, rx1, ry1, 0, 0, PI); x.closePath(); };
const PUFF = pinta(160, 160, x => { x.fillStyle = RG(x, 80, 80, 78, [[0, 'rgba(255,255,255,.5)'], [.5, 'rgba(255,255,255,.18)'], [1, 'rgba(255,255,255,0)']]); x.fillRect(0, 0, 160, 160); });
const vapor = (x, xs, y, yMin, t, k = 1) => { xs.forEach((X, i) => { for (let j = 0; j < 13; j++) { const u = ((j + t * 2.1 + i * .37) % 13) / 13, r = 30 + u * 62; x.globalAlpha = k * .34 * Math.sin(PI * Math.min(1, u * 1.05)) * (1 - u * .35); const Y = lerp(y, yMin + r, u); x.drawImage(PUFF, X + Math.sin(u * 7 + i * 2 + t * .8) * (5 + u * 17) - r, Y - r, r * 2, r * 2); } }); x.globalAlpha = 1; };
// chorro de (x0,y0) a (x1,y1): se afina al caer; k0..k1 = tramo visible
function chorro(x, x0, y0, x1, y1, w, col, t, k0 = 0, k1 = 1) {
  if (k1 <= k0) return; const L = [], Rr = [], N = 26; for (let i = 0; i <= N; i++) { const u = lerp(k0, k1, i / N), X = lerp(x0, x1, 1 - Math.pow(1 - Math.min(1, u * 1.7), 2)), Y = y0 + (y1 - y0) * Math.pow(u, 1.45), a = w * (1 - .35 * u) / 2 + Math.sin(u * 16 - t * 22) * w * .05; L.push([X - a, Y]); Rr.unshift([X + a, Y]); }
  pts(x, [...L, ...Rr]); x.fillStyle = LG(x, Math.min(x0, x1) - w / 2, 0, Math.max(x0, x1) + w / 2, 0, [[0, hexMix(col, '#FFFFFF', .5)], [.55, col], [1, hexMix(col, '#7A4312', .26)]]); x.fill(); x.strokeStyle = 'rgba(255,255,255,.75)'; x.lineWidth = w * .13; pts(x, L.map(q => [q[0] + w * .24, q[1]]), false); x.stroke();
}
const tx = (k, fn) => tx[k] || (tx[k] = fn());
// volumen: rellena una silueta y le da canto en sombra (abajo a la dcha.) y canto en luz (arriba a la izda.). B = [x, y, ancho, alto]
function relieve(x, B, forma, col, o = {}) {
  const [bx, by, w, h] = B, z = o.r || 12, d = o.d || z * .8, S = i => { const y = tx('esc' + i + w + 'x' + h, () => cv(w, h)); y.setTransform(1, 0, 0, 1, 0, 0); y.globalAlpha = 1; y.filter = 'none'; y.globalCompositeOperation = 'source-over'; y.clearRect(0, 0, w, h); return y; };
  const m = S(0); m.save(); m.translate(-bx, -by); m.fillStyle = typeof col === 'function' ? col(m) : col; forma(m); if (o.dentro) { m.globalCompositeOperation = 'source-atop'; o.dentro(m); } m.restore();
  const inv = (c, i) => { const y = S(i); y.fillStyle = c; y.fillRect(0, 0, w, h); y.save(); y.globalCompositeOperation = 'destination-out'; y.translate(-bx, -by); y.fillStyle = '#000'; forma(y); y.restore(); return y.canvas; };
  m.globalCompositeOperation = 'source-atop'; m.filter = `blur(${z}px)`; m.globalAlpha = o.as ?? .8; m.drawImage(inv(o.sombra || '#7A4312', 1), -d, -d * 1.2); m.globalAlpha = o.al ?? .7; m.drawImage(inv(o.luz || '#FFFFFF', 2), d, d * 1.2); m.filter = 'none'; m.globalAlpha = 1;
  if (o.encima) { m.save(); m.translate(-bx, -by); o.encima(m); m.restore(); }
  x.drawImage(m.canvas, bx, by);
}
const ramp = (L, v) => { v = clamp(v) * (L.length - 1); const i = Math.min(L.length - 2, Math.floor(v)); return hexMix(L[i], L[i + 1], v - i); };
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
// ================= 4 · manos =================
// mano izquierda, palma abajo, dedos hacia la derecha; el origen está en los nudillos. Cada dedo: puntos con su grosor
const DEDOS = [   // meñique, anular, corazón, índice, pulgar
  { P: [[-20, -74, 27], [52, -98, 23], [98, -94, 21], [130, -74, 17]] },
  { P: [[-6, -38, 30], [84, -62, 26], [142, -52, 24], [180, -26, 19]] },
  { P: [[2, 6, 31], [100, -10, 28], [164, 4, 25], [204, 34, 20]] },
  { P: [[-6, 50, 31], [88, 48, 28], [146, 64, 25], [182, 94, 20]] },
  { P: [[-150, 66, 44], [-84, 122, 37], [-12, 148, 31], [44, 146, 23]] }];
const curvaDedo = (P, N = 44) => { const L = [], g = (i, k) => P[Math.max(0, Math.min(P.length - 1, i))][k]; for (let i = 0; i < P.length - 1; i++) for (let j = 0; j < N / 3; j++) { const u = j / (N / 3); L.push([0, 1, 2].map(k => { const a = g(i - 1, k), b = g(i, k), c = g(i + 1, k), d = g(i + 2, k); return .5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u * u * u); })); } L.push(P[P.length - 1].slice()); return L; };
const PIEL = ['#FBD9BE', '#EFBB97', '#DE9C76', '#B96F4C', '#8A4630'];
const MANO = (() => { const W = 1000, H = 560, OX = 660, OY = 250;
  return pinta(W, H, x => { x.translate(OX, OY); const C = DEDOS.map(d => curvaDedo(d.P));
    const dedo = (y, L) => { const a = [], b = []; L.forEach((q, i) => { const p0 = L[Math.max(0, i - 1)], p1 = L[Math.min(L.length - 1, i + 1)], dx = p1[0] - p0[0], dy = p1[1] - p0[1], l = Math.hypot(dx, dy) || 1; a.push([q[0] - dy / l * q[2], q[1] + dx / l * q[2]]); b.unshift([q[0] + dy / l * q[2], q[1] - dx / l * q[2]]); }); pts(y, [...a, ...b]); y.fill(); const f = L[L.length - 1]; y.beginPath(); y.arc(f[0], f[1], f[2], 0, TAU); y.fill(); const c = L[0]; y.beginPath(); y.arc(c[0], c[1], c[2], 0, TAU); y.fill(); };
    const dorso = y => { y.beginPath(); y.moveTo(-680, -92); y.bezierCurveTo(-480, -84, -360, -78, -268, -74); y.bezierCurveTo(-200, -78, -110, -112, -30, -101); y.bezierCurveTo(18, -84, 34, -20, 30, 20); y.bezierCurveTo(30, 60, 14, 84, -20, 83); y.bezierCurveTo(-60, 86, -70, 104, -96, 116); y.bezierCurveTo(-150, 128, -196, 98, -262, 74); y.bezierCurveTo(-360, 84, -480, 104, -680, 124); y.closePath(); y.fill(); };
    const tono = y => LG(y, 0, -120, 0, 180, [[0, '#F9D2B4'], [.45, '#EFB892'], [1, '#D8916B']]), bb = [-660, -250, W, H], op = { r: 15, d: 11, sombra: '#A8583A', luz: '#FFF0DF', as: .72, al: .62 };
    // de detrás hacia delante: cada dedo echa sombra en el siguiente
    [0, 1, 2, 3].forEach(i => { borr(x, 8, () => { x.fillStyle = 'rgba(110,48,24,.0)'; }); relieve(x, bb, y => dedo(y, C[i]), tono, op); });
    relieve(x, bb, y => { dorso(y); dedo(y, C[4]); }, tono, { ...op, r: 24, d: 15 });
    // funde los nudillos con el dorso
    [0, 1, 2, 3].forEach(i => { const [a, b, r] = DEDOS[i].P[0], q = DEDOS[i].P[1]; con(x, () => { x.globalCompositeOperation = 'source-atop'; borr(x, 9, () => { x.fillStyle = ['#F3C4A1', '#F1BF9B', '#EFB992', '#EAAE87'][i]; x.beginPath(); x.lineWidth = r * 1.25; x.strokeStyle = x.fillStyle; x.moveTo(a - 26, b + 2); x.lineTo(lerp(a, q[0], .5), lerp(b, q[1], .5)); x.stroke(); }); borr(x, 7, () => { x.fillStyle = 'rgba(255,238,220,.42)'; elip(x, a + 12, b - 9, 20, 11, -.2); x.fill(); x.fillStyle = 'rgba(206,104,80,.3)'; elip(x, a + 18, b + 9, 20, 9, -.1); x.fill(); }); }); });
    // valles entre dedos y tendones
    con(x, () => { x.globalCompositeOperation = 'source-atop'; borr(x, 4, () => { x.strokeStyle = 'rgba(138,66,42,.62)'; x.lineWidth = 7; [[8, -62, 46, -78], [20, -18, 60, -36], [18, 30, 56, 20]].forEach(([a, b, c, d]) => { x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); x.stroke(); }); }); borr(x, 9, () => { x.strokeStyle = 'rgba(176,96,66,.26)'; x.lineWidth = 9; [[-30, -58, -190, -30], [-20, -14, -190, -4], [-26, 30, -190, 24]].forEach(([a, b, c, d]) => { x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); x.stroke(); }); }); });
    // el pulgar, por delante
    // pliegues y uñas
    C.forEach((L, i) => { const n = L.length, T = f => { const j = Math.round(f * (n - 1)), a = L[Math.max(0, j - 1)], b = L[Math.min(n - 1, j + 1)]; return [...L[j], Math.atan2(b[1] - a[1], b[0] - a[0])]; };
      [i === 4 ? .52 : .36, i === 4 ? null : .7].forEach(f => { if (f == null) return; const [a, b, r, g] = T(f); con(x, () => { x.translate(a, b); x.rotate(g); x.strokeStyle = 'rgba(150,78,52,.55)'; x.lineWidth = 2.4; [-5, 1, 7].forEach((d, k) => { x.beginPath(); x.moveTo(d, -r * (.62 - k * .06)); x.quadraticCurveTo(d + 5, -r * .1, d, r * .32); x.stroke(); }); borr(x, 6, () => { x.fillStyle = 'rgba(214,106,84,.24)'; elip(x, 0, -r * .1, 15, r * .6); x.fill(); }); }); });
      const [a, b, r, g] = T(.965); con(x, () => { x.translate(a, b); x.rotate(g); borr(x, 6, () => { x.fillStyle = 'rgba(220,100,84,.35)'; elip(x, 2, 0, r * 1.1, r * .8); x.fill(); }); const u = () => { x.beginPath(); x.moveTo(-r * .62, -r * .56); x.bezierCurveTo(-r * .9, -r * .2, -r * .86, r * .22, -r * .56, r * .4); x.bezierCurveTo(0, r * .52, r * .62, r * .42, r * .86, r * .04); x.bezierCurveTo(r * .9, -r * .36, r * .4, -r * .7, -r * .62, -r * .56); }; con(x, () => { x.translate(1, 2.5); u(); x.fillStyle = 'rgba(140,60,42,.6)'; x.fill(); }); u(); x.fillStyle = LG(x, -r, -r, r, r, [[0, '#FFE3D6'], [.6, '#F6BFAE'], [1, '#E39C8A']]); x.fill(); x.save(); u(); x.clip(); x.fillStyle = 'rgba(255,248,240,.9)'; elip(x, r * .98, -r * .08, r * .3, r * .7); x.fill(); x.fillStyle = 'rgba(255,240,232,.6)'; elip(x, -r * .72, -r * .06, r * .22, r * .38); x.fill(); x.restore(); x.strokeStyle = 'rgba(255,255,255,.9)'; x.lineWidth = 3; x.beginPath(); x.moveTo(-r * .4, -r * .34); x.quadraticCurveTo(0, -r * .46, r * .34, -r * .34); x.stroke(); }); });
    // puño de la camisa
    relieve(x, bb, y => { y.beginPath(); y.moveTo(-700, -122); y.lineTo(-430, -110); y.quadraticCurveTo(-404, 0, -424, 124); y.lineTo(-700, 160); y.closePath(); y.fill(); }, y => LG(y, 0, -120, 0, 150, [[0, '#FFFDF6'], [.6, '#EFE6D6'], [1, '#BFB39C']]), { r: 14, d: 9, sombra: '#7F7560', as: .7, al: .8, encima: y => { y.strokeStyle = 'rgba(140,126,100,.55)'; y.lineWidth = 3; y.setLineDash([11, 8]); y.beginPath(); y.moveTo(-446, -104); y.quadraticCurveTo(-422, 0, -442, 118); y.stroke(); y.setLineDash([]); y.strokeStyle = 'rgba(120,108,86,.35)'; y.lineWidth = 6; [[-690, -40, -500, -20], [-690, 60, -520, 40]].forEach(([a, b, c, d]) => { y.beginPath(); y.moveTo(a, b); y.quadraticCurveTo((a + c) / 2, b + 14, c, d); y.stroke(); }); } });
  }); })();
const SOMBRA_MANO = pinta(1000, 560, y => { y.filter = 'blur(9px)'; y.drawImage(MANO, 0, 0); y.filter = 'none'; y.globalCompositeOperation = 'source-in'; y.fillStyle = '#4A2408'; y.fillRect(0, 0, 1000, 560); });
// (px, py): dónde quedan los nudillos; lado 1 = izquierda, −1 = derecha
const mano = (x, px, py, lado, ang = 0, s = 1, harina = 0) => con(x, () => { x.translate(px, py); x.scale(lado * s, s); x.rotate(rad(ang)); x.globalAlpha = .42; x.drawImage(SOMBRA_MANO, -660 + lado * 13, -250 + 17); x.globalAlpha = 1; x.drawImage(MANO, -660, -250);
  if (harina) { const R = RNG(harina); DEDOS.forEach(d => { const q = d.P[3]; for (let i = 0; i < 6; i++) miga(x, q[0] + (R() - .75) * 40, q[1] + (R() - .15) * 24, 2.4 + R() * 3, R, CRUDO, .5 + R() * .45, true); }); } });

// ================= 5 · carne, jamón y queso en crudo =================
const TB = { x: 540, y: 1064, w0: 446, w1: 502, h: 192, g: 40 };
const tabla = () => tx('tabla', () => capa(x => { const { x: X, y: Y, w0, w1, h, g } = TB, r = 46, F = d => { const P = [[X - w0, Y - h + d], [X + w0, Y - h + d], [X + w1, Y + h + d], [X - w1, Y + h + d]]; x.beginPath(); x.moveTo((P[0][0] + P[1][0]) / 2, P[0][1]); for (let i = 1; i <= 4; i++) { const a = P[i % 4], b = P[(i + 1) % 4]; x.arcTo(a[0], a[1], b[0], b[1], r); } x.closePath(); };
  borr(x, 26, () => { x.fillStyle = 'rgba(0,18,12,.7)'; x.translate(16, 30); F(g); x.fill(); }); for (let d = g; d > 0; d -= 2) { F(d); x.fillStyle = hexMix('#B87A3E', '#6E3F18', d / g); x.fill(); } F(0); x.fillStyle = LG(x, X - w1, Y - h, X + w1, Y + h, [[0, '#F2C98C'], [.45, '#E3AE69'], [1, '#C98D48']]); x.fill();
  con(x, () => { F(0); x.clip(); const R = RNG(14); for (let i = 0; i < 120; i++) { const b = Y - h + R() * h * 2, a = X - w1 + R() * w1 * 2, l = 120 + R() * 420, o = (R() - .5) * 12; x.strokeStyle = elige(R, ['rgba(150,88,34,.26)', 'rgba(120,66,24,.2)', 'rgba(255,226,170,.38)', 'rgba(255,236,196,.3)']); x.lineWidth = 1.4 + R() * 3.6; x.beginPath(); x.moveTo(a, b); x.bezierCurveTo(a + l * .3, b + o, a + l * .7, b - o, a + l, b + o * .4); x.stroke(); }
    [[250, 1190], [860, 930]].forEach(([a, b]) => { for (let i = 5; i > 0; i--) { x.strokeStyle = `rgba(120,64,22,${.42 - i * .05})`; x.lineWidth = 3; elip(x, a, b, i * 13, i * 5.2, .04); x.stroke(); } x.fillStyle = 'rgba(110,56,18,.7)'; elip(x, a, b, 9, 4.4); x.fill(); });
    [-150, 150].forEach(d => { x.strokeStyle = 'rgba(120,64,22,.3)'; x.lineWidth = 2.5; x.beginPath(); x.moveTo(X - w1, Y + d * .42); x.lineTo(X + w1, Y + d * .42); x.stroke(); }); });
  F(1.5); x.strokeStyle = 'rgba(255,240,208,.75)'; x.lineWidth = 4; x.stroke(); }, 0));
// filete de lomo: magro rosado con veta y su cinta de grasa a un lado. th = grosor
const contF = (seed, cx, cy, rx, ry) => { const R = RNG(seed), P = [], f = R() * 6; for (let i = 0; i < 30; i++) { const a = i / 30 * TAU, m = 2.35, c = Math.cos(a), s = Math.sin(a), r = (1 / Math.pow(Math.pow(Math.abs(c), m) + Math.pow(Math.abs(s), m), 1 / m)) * (1 + .035 * Math.sin(a * 2 + f) + .03 * Math.sin(a * 5 + f * 2) + (R() - .5) * .025); P.push([cx + c * r * rx, cy + s * r * ry]); } return P; };
function filete(x, cx, cy, rx, ry, th, seed, o = {}) {
  const P = contF(seed, cx, cy, rx, ry), z = Math.min(1.4, rx / 260), B = [Math.floor(cx - rx * 1.2), Math.floor(cy - ry * 1.3 - 4), Math.ceil(rx * 2.4 / 60) * 60 + 60, Math.ceil((ry * 2.6 + th + 20) / 60) * 60];
  if (o.sombra !== 0) borr(x, 8 + th * .2, () => { x.fillStyle = `rgba(70,28,8,${o.sombra || .5})`; suave(x, P.map(q => [q[0] + 8 + th * .3, q[1] + th + 6])); x.fill(); });
  const [c1, c2, c3] = o.col || ['#F7B7AA', '#EC9A90', '#DC7D77'];
  for (let d = Math.round(th); d > 0; d -= 2) { x.fillStyle = hexMix(c3, '#A9443F', d / th * .75); suave(x, P.map(q => [q[0], q[1] + d])); x.fill(); }
  relieve(x, B, y => { suave(y, P); y.fill(); }, y => LG(y, cx - rx, cy - ry, cx + rx * .7, cy + ry, [[0, c1], [.55, c2], [1, c3]]), { r: 7 * z + 3, d: 6 * z + 2, sombra: '#B0453F', luz: '#FFE9DF', as: .55, al: .75, dentro: y => { const R = RNG(seed + 70);
    y.save(); suave(y, P); y.clip();
    for (let i = 0; i < 52; i++) { const a = R() * TAU, r = Math.sqrt(R()) * .95, X = cx + Math.cos(a) * r * rx, Y = cy + Math.sin(a) * r * ry, l = rx * (.1 + R() * .22), g = (R() - .5) * .9; y.strokeStyle = elige(R, ['rgba(255,232,222,.62)', 'rgba(255,240,232,.5)', 'rgba(196,86,84,.26)', 'rgba(206,98,92,.24)']); y.lineWidth = (1.4 + R() * 4) * z; y.beginPath(); y.moveTo(X, Y); y.quadraticCurveTo(X + l * .5, Y + ry * .09 * Math.sin(g * 5), X + l, Y + ry * .1 * g); y.stroke(); }
    // cinta de grasa por detrás y a la izquierda
    y.strokeStyle = '#FBE9D6'; y.lineWidth = 24 * z; pts(y, P.slice(14, 26), false); y.stroke(); y.strokeStyle = 'rgba(224,160,136,.6)'; y.lineWidth = 3 * z; pts(y, P.slice(14, 26).map(q => [lerp(q[0], cx, .055), lerp(q[1], cy, .09)]), false); y.stroke(); y.restore(); },
    encima: y => { const R = RNG(seed + 9); y.globalCompositeOperation = 'source-atop'; for (let i = 0; i < 6; i++) { const X = cx + (-.55 + R() * .95) * rx, Y = cy + (-.5 + R() * .7) * ry; y.fillStyle = 'rgba(255,255,255,.6)'; suave(y, irregular(R, X, Y, rx * (.05 + R() * .07), ry * (.025 + R() * .03), 7, .3, -.1)); y.fill(); } if (o.velo) { y.fillStyle = o.velo; y.fillRect(B[0], B[1], B[2], B[3]); } } });
}
function jamon(x, cx, cy, rx, ry, seed, rot = 0) {   // loncha de serrano: granate, tocino en el borde, vetas y ondas
  const R = RNG(seed), P = []; for (let i = 0; i < 36; i++) { const a = i / 36 * TAU, c = Math.cos(a), s = Math.sin(a), r = 1 / Math.pow(Math.pow(Math.abs(c), 3.2) + Math.pow(Math.abs(s), 3.2), 1 / 3.2) * (1 + .05 * Math.sin(a * 7 + seed) + .03 * Math.sin(a * 11 + seed * 2)); P.push([c * r * rx, s * r * ry]); }
  con(x, () => { x.translate(cx, cy); x.rotate(rad(rot)); const z = rx / 200; x.fillStyle = 'rgba(80,20,14,.45)'; suave(x, P.map(q => [q[0] + 5 * z + 2, q[1] + 8 * z + 2])); x.fill(); x.fillStyle = '#7C141C'; suave(x, P.map(q => [q[0], q[1] + 4 * z])); x.fill(); x.fillStyle = LG(x, -rx, -ry, rx, ry, [[0, '#D34A4C'], [.5, '#B32A33'], [1, '#8E1A25']]); suave(x, P); x.fill();
    suave(x, P); x.clip(); x.strokeStyle = '#F8DCC4'; x.lineWidth = 26 * z; pts(x, P.slice(19, 35), false); x.stroke(); x.strokeStyle = 'rgba(232,150,130,.9)'; x.lineWidth = 6 * z; pts(x, P.slice(19, 35).map(q => [q[0] * .92, q[1] * .86]), false); x.stroke();
    // ondas suaves de la loncha, no rayas
    borr(x, 7 * z, () => { [[-.62, .5], [-.2, -.6], [.24, .4], [.66, -.4]].forEach(([u, g]) => { const X = u * rx, d = g * rx * .2; x.lineWidth = 22 * z; x.strokeStyle = 'rgba(92,8,18,.42)'; x.beginPath(); x.moveTo(X, -ry); x.quadraticCurveTo(X + d, 0, X - d * .4, ry); x.stroke(); x.lineWidth = 15 * z; x.strokeStyle = 'rgba(255,150,140,.5)'; x.beginPath(); x.moveTo(X - 25 * z, -ry); x.quadraticCurveTo(X + d - 25 * z, 0, X - d * .4 - 25 * z, ry); x.stroke(); }); });
    for (let i = 0; i < 17; i++) { const X = (R() * 2 - 1) * rx * .8, Y = (R() * 1.6 - .7) * ry, l = rx * (.1 + R() * .26); x.strokeStyle = `rgba(255,${212 + R() * 25 | 0},${196 + R() * 20 | 0},${.5 + R() * .45})`; x.lineWidth = (1.2 + R() * 4) * z; x.beginPath(); x.moveTo(X, Y); x.bezierCurveTo(X + l * .3, Y - 8 * z, X + l * .6, Y + 10 * z, X + l, Y + (R() - .5) * 12 * z); x.stroke(); } });
}
function lonchaQueso(x, cx, cy, w, h, seed, rot = 0) { // loncha de queso tierno: canto, ojitos y brillo; en perspectiva
  const R = RNG(seed), z = w / 170; con(x, () => { x.translate(cx, cy); x.rotate(rad(rot)); const q = d => { x.beginPath(); x.moveTo(-w * .94, -h + d); x.quadraticCurveTo(0, -h - 3 * z + d, w * .95, -h + 2 * z + d); x.quadraticCurveTo(w * 1.0, 0 + d, w * 1.02, h + d); x.quadraticCurveTo(0, h + 5 * z + d, -w * 1.03, h - 2 * z + d); x.closePath(); };
    x.fillStyle = 'rgba(80,34,8,.4)'; con(x, () => { x.translate(7 * z + 1, 6 * z); q(8 * z); x.fill(); }); x.lineWidth = 6 * z; x.strokeStyle = x.fillStyle = '#D79A2B'; q(9 * z); x.fill(); x.stroke(); x.strokeStyle = x.fillStyle = LG(x, -w, -h, w, h, [[0, '#FFF1A6'], [.5, '#FFDF78'], [1, '#F6C44E']]); q(0); x.fill(); x.stroke(); q(0); x.clip();
    for (let i = 0; i < 13; i++) { const a = (R() * 2 - 1) * w * .86, b = (R() * 2 - 1) * h * .8, r = (3 + R() * 8) * z; x.fillStyle = 'rgba(190,124,22,.62)'; elip(x, a, b, r, r * .5); x.fill(); x.fillStyle = 'rgba(255,248,200,.9)'; elip(x, a + r * .16, b + r * .3, r * .72, r * .2); x.fill(); } x.fillStyle = 'rgba(255,255,255,.4)'; pts(x, [[-w * .8, -h], [-w * .4, -h], [-w * .72, h], [-w, h]]); x.fill(); });
}
// ================= 6 · sartén, platos de empanar, mazo =================
const SA = { cx: 500, cy: 1030, rx: 440, ry: 208, H: 74 };
const sarten = () => tx('sarten', () => capa(x => { const { cx, cy, rx, ry, H } = SA; borr(x, 26, () => { x.fillStyle = 'rgba(0,18,12,.72)'; elip(x, cx + 24, cy + H + 46, rx * .98, ry * .98); x.fill(); });
  con(x, () => { x.translate(cx + rx * .93, cy + 46); x.rotate(rad(9)); x.fillStyle = LG(x, 0, -30, 0, 34, [[0, '#DDE4EA'], [1, '#5E6A75']]); x.beginPath(); x.roundRect(-24, -26, 90, 54, 10); x.fill(); x.fillStyle = LG(x, 0, -36, 0, 38, [[0, '#575D63'], [.28, '#2A2E32'], [1, '#090B0D']]); x.beginPath(); x.roundRect(48, -36, 420, 72, 30); x.fill(); x.strokeStyle = 'rgba(205,230,220,.6)'; x.lineWidth = 6; x.beginPath(); x.moveTo(74, -22); x.lineTo(420, -22); x.stroke(); });
  cilindro(x, cx, cy, rx, ry, cy + H, rx * .86, ry * .84); x.fillStyle = LG(x, cx - rx, 0, cx + rx, 0, ACERO); x.fill(); con(x, () => { cilindro(x, cx, cy, rx, ry, cy + H, rx * .86, ry * .84); x.clip(); x.fillStyle = LG(x, 0, cy + ry * .5, 0, cy + H + ry, [[0, 'rgba(4,30,22,.05)'], [1, 'rgba(4,30,22,.62)']]); x.fillRect(cx - rx, cy, rx * 2, H + ry); borr(x, 5, () => { x.strokeStyle = 'rgba(255,255,255,.75)'; x.lineWidth = 13; elip(x, cx, cy + 40, rx * .95, ry * .95, 0, rad(118), rad(152)); x.stroke(); }); });
  elip(x, cx, cy, rx, ry); x.fillStyle = LG(x, cx - rx, 0, cx + rx, 0, [[0, '#6A7681'], [.3, '#E9EEF2'], [.6, '#8B97A1'], [1, '#C3CCD3']]); x.fill(); x.lineWidth = 9; x.strokeStyle = LG(x, cx - rx, 0, cx + rx, 0, [[0, '#9AA6B0'], [.25, '#FFFFFF'], [.6, '#B5C0C9'], [.8, '#FFFFFF'], [1, '#6E7A85']]); x.stroke();
  // aceite dorado
  const ax = cx, ay = cy + 22, ar = rx * .925, br = ry * .885; con(x, () => { elip(x, cx, cy, rx - 6, ry - 5); x.clip(); elip(x, ax, ay, ar, br); x.fillStyle = RG(x, ax, ay, ar, [[0, '#F0B437'], [.55, '#DE971F'], [.86, '#B96F0F'], [1, '#8E4F09']], ax - 90, ay - 30); x.save(); x.translate(0, 0); x.fill(); x.clip(); x.fillStyle = LG(x, 0, ay - br, 0, ay - br * .4, [[0, 'rgba(70,34,4,.6)'], [1, 'rgba(70,34,4,0)']]); x.fillRect(cx - rx, cy - ry, rx * 2, ry); borr(x, 4, () => { x.fillStyle = 'rgba(255,240,170,.55)'; suave(x, [[-.8, -.1], [-.62, -.44], [-.34, -.66], [-.42, -.5], [-.6, -.22], [-.7, .06]].map(([a, b]) => [ax + ar * a, ay + br * b])); x.fill(); }); x.restore(); x.strokeStyle = 'rgba(255,226,130,.8)'; x.lineWidth = 5; elip(x, ax, ay, ar - 2, br - 2, 0, rad(10), rad(170)); x.stroke(); }); }, 0));
function burbujas(x, L, t, k = 1) {                  // L: [cx, cy, rx, ry]; burbujitas pegadas al contorno de cada pieza
  L.forEach(([cx, cy, rx, ry], j) => { const R = RNG(20 + j); for (let i = 0; i < 74; i++) { const a = R() * TAU, d = 1 + R() * R() * .28, ph = R(), v = .9 + R() * 1.7, r0 = 4 + R() * 11, on = R(); if (on > k) continue; const u = (t * v + ph) % 1, c = Math.cos(a), s = Math.sin(a), X = cx + c * rx * (d + u * .06), Y = cy + s * ry * (d + u * .06), r = r0 * Math.sin(PI * Math.min(1, u * 1.15 + .1)); if (r < 1) continue; x.fillStyle = 'rgba(255,232,150,.5)'; elip(x, X, Y, r, r * .74); x.fill(); x.strokeStyle = 'rgba(255,248,210,.95)'; x.lineWidth = 1.8; x.stroke(); x.fillStyle = '#fff'; elip(x, X - r * .34, Y - r * .28, r * .22, r * .16); x.fill(); } }); }
// plato hondo con harina, huevo o pan rallado
function cuenco(x, cx, cy, rx, ry, tipo, seed) {
  plato(x, cx, cy, rx, ry, rx * .06, false); const R = RNG(seed), a = rx * .83, b = ry * .8;
  if (tipo === 'huevo') { elip(x, cx, cy + 4, a, b); x.fillStyle = RG(x, cx, cy, a, [[0, '#FFC93C'], [.7, '#F6A81E'], [1, '#D07F0C']], cx - a * .3, cy - b * .3); x.fill(); con(x, () => { elip(x, cx, cy + 4, a, b); x.clip(); for (let i = 0; i < 17; i++) { const u = R() * TAU, r = .2 + R() * .7; x.strokeStyle = elige(R, ['rgba(255,236,150,.7)', 'rgba(214,122,8,.4)', 'rgba(255,248,210,.55)']); x.lineWidth = 3 + R() * 6; elip(x, cx, cy + 4, a * r, b * r, 0, u, u + .5 + R()); x.stroke(); } for (let i = 0; i < 24; i++) { const u = R() * TAU, r = .7 + R() * .25, q = 2 + R() * 5; x.fillStyle = 'rgba(255,246,196,.8)'; elip(x, cx + Math.cos(u) * r * a, cy + 4 + Math.sin(u) * r * b, q, q * .7); x.fill(); } x.fillStyle = 'rgba(255,255,255,.8)'; suave(x, [[-.6, -.2], [-.36, -.52], [-.1, -.6], [-.28, -.38], [-.46, -.06]].map(([u, v]) => [cx + a * u, cy + b * v])); x.fill(); }); return; }
  const L = tipo === 'pan' ? CRUDO : ['#C9BFAF', '#E2DACC', '#F1EBE0', '#FAF6EF', '#FFFDF9', '#FFFFFF'], g = tipo === 'pan' ? 5.4 * Math.max(1, rx / 330) : 4;
  const M = [], n = a * b * 3.14 / (g * g) * (tipo === 'pan' ? 1.25 : .3); x.fillStyle = LG(x, cx - a, cy - b, cx + a, cy + b, [[0, L[4]], [1, L[2]]]); suave(x, irregular(R, cx, cy + 4, a, b, 40, .04)); x.fill(); if (tipo !== 'pan') { borr(x, 7, () => { for (let i = 0; i < 16; i++) { const u = R() * TAU, r = Math.sqrt(R()) * .75; x.fillStyle = i % 2 ? 'rgba(255,255,255,.95)' : 'rgba(176,164,144,.42)'; elip(x, cx + Math.cos(u) * r * a, cy + Math.sin(u) * r * b, a * .2, b * .13); x.fill(); } }); }
  for (let i = 0; i < n; i++) { const u = R() * TAU, r = Math.sqrt(R()) * 1.0, h = Math.sin(u * 3 + seed) * .06 + .1 * (1 - r); M.push([cx + Math.cos(u) * r * a, cy + 2 + Math.sin(u) * r * b - h * b, .44 + .34 * (-Math.cos(u) * .5 - Math.sin(u) * .5) * r + (R() - .5) * .42]); } M.sort((p, q) => p[1] - q[1]).forEach(q => miga(x, q[0], q[1], g * (.6 + R() * .7), R, L, q[2] + .16, R() < .4)); }
// mazo de madera: cabeza de barrilete, cara de golpe abajo y mango que sale por la derecha. (px, py) = donde golpea
const MAZO = () => tx('mazo', () => pinta(1500, 420, x => { x.translate(210, 370); const mg = d => { x.beginPath(); x.moveTo(70, -196 + d); x.bezierCurveTo(260, -214 + d, 560, -250 + d, 1270, -318 + d); x.lineTo(1270, -254 + d); x.bezierCurveTo(560, -194 + d, 260, -160 + d, 70, -140 + d); x.closePath(); };
  mg(0); x.fillStyle = LG(x, 0, -240, 20, -150, [[0, '#F0C488'], [.4, '#D29852'], [1, '#7E4A1E']]); x.fill(); x.save(); mg(0); x.clip(); const R = RNG(3); for (let i = 0; i < 26; i++) { const b = -260 + R() * 110; x.strokeStyle = i % 2 ? 'rgba(110,58,20,.3)' : 'rgba(255,232,190,.4)'; x.lineWidth = 2 + R() * 2; x.beginPath(); x.moveTo(60, b + 30); x.lineTo(1270, b - 86); x.stroke(); } x.restore();
  const cb = () => { x.beginPath(); x.moveTo(-132, -300); x.bezierCurveTo(-156, -210, -156, -110, -136, -22); x.quadraticCurveTo(0, 38, 136, -22); x.bezierCurveTo(156, -110, 156, -210, 132, -300); x.closePath(); };
  cb(); x.fillStyle = LG(x, -150, 0, 150, 0, [[0, '#B97A3C'], [.2, '#F3CB92'], [.5, '#D69B57'], [1, '#6F3E18']]); x.fill(); x.save(); cb(); x.clip(); for (let i = 0; i < 44; i++) { const a = -150 + R() * 300; x.strokeStyle = elige(R, ['rgba(104,54,18,.34)', 'rgba(255,234,194,.42)', 'rgba(140,80,30,.26)']); x.lineWidth = 1.5 + R() * 3; x.beginPath(); x.moveTo(a * .93, -300); x.quadraticCurveTo(a * 1.1, -150, a, 20); x.stroke(); }
  [[-262, 12], [-58, 12]].forEach(([b, g]) => { x.strokeStyle = 'rgba(92,46,14,.75)'; x.lineWidth = g; x.beginPath(); x.moveTo(-170, b - 12); x.quadraticCurveTo(0, b + 42, 170, b - 12); x.stroke(); x.strokeStyle = 'rgba(255,230,186,.6)'; x.lineWidth = 3; x.beginPath(); x.moveTo(-170, b - 4); x.quadraticCurveTo(0, b + 51, 170, b - 4); x.stroke(); }); x.restore();
  elip(x, 0, -300, 132, 40); x.fillStyle = LG(x, -130, -330, 130, -270, [[0, '#FFE3B4'], [1, '#D8A05C']]); x.fill(); for (let i = 1; i < 6; i++) { x.strokeStyle = 'rgba(140,80,30,.45)'; x.lineWidth = 2.5; elip(x, 5, -300, i * 22, i * 6.6); x.stroke(); } }));
// ================= 7 · montaje =================
// en los subtítulos, las cifras van con número, igual que en los rótulos
const CIF = { ocho: '8', cuatro: '4', tres: '3' };
R.scenes.forEach(s => { (s.words || []).forEach((w, i, W) => { w.w = w.w.replace(/^[a-záéíóú]+/i, m => CIF[m.toLowerCase()] || m); }); if (s.illus) s.illus.scene = s; });
const at = (o, re, n = 0) => { const s = o.scene, w = (s.words || []).filter(w => re.test(w.w))[n]; return w ? w.start - s.start : 1e9; };
const lienzo = box => { box.parentNode.insertBefore(box, box.parentNode.firstChild); const x = cv(); x.canvas.className = 'v'; box.appendChild(x.canvas); return x; };
const cuadro = (x, k, fn, z0 = 1, z1 = 1.02, cx = 540, cy = 1100) => { const s = lerp(z0, z1, k); x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.clearRect(0, 0, 1080, 1920); x.setTransform(s, 0, 0, s, cx * (1 - s), cy * (1 - s)); fn(); };
(() => { const x = cv(); x.fillStyle = LG(x, 0, 0, 0, 1920, [[0, '#04543D'], [.42, '#075A42'], [.7, '#053F2E'], [1, '#032A1E']]); x.fillRect(0, 0, 1080, 1920); x.fillStyle = RG(x, 400, 700, 860, [[0, 'rgba(60,170,124,.34)'], [1, 'rgba(60,170,124,0)']]); x.fillRect(0, 0, 1080, 1920); con(x, () => { x.scale(1, .34); x.fillStyle = RG(x, 540, 3640, 760, [[0, 'rgba(120,200,150,.2)'], [1, 'rgba(120,200,150,0)']]); x.fillRect(0, 2700, 1080, 2000); }); x.fillStyle = RG(x, 60, 260, 720, [[0, 'rgba(255,214,130,.1)'], [1, 'rgba(255,214,130,0)']]); x.fillRect(0, 0, 1080, 1920); x.canvas.className = 'v'; document.getElementById('deco').appendChild(x.canvas); })();
const marca = (x, ok, px, py, k) => { if (k <= 0) return; con(x, () => { x.translate(px, py); const s = Math.max(.01, eBack(k)); x.scale(s, s); x.fillStyle = 'rgba(0,20,12,.4)'; elip(x, 4, 10, 68, 68); x.fill(); x.fillStyle = ok ? '#2E8B57' : '#D8402B'; elip(x, 0, 0, 62, 62); x.fill(); x.strokeStyle = '#FFF8EC'; x.lineWidth = 8; x.stroke(); x.lineWidth = 15; x.beginPath(); if (ok) { x.moveTo(-28, 2); x.lineTo(-8, 24); x.lineTo(30, -22); } else { x.moveTo(-22, -22); x.lineTo(22, 22); x.moveTo(22, -22); x.lineTo(-22, 22); } x.stroke(); }); };
SCENES.gancho = ({ s, add }) => { add(s.badge, 'rn', '', { instant: true }); add(md(s.title), 'c title hk', 'top:300px;padding:0 20px', { instant: true }); add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1560px', { instant: true }); };
SCENES.cierre = ({ s, add }) => { add(md(s.title), 'c title', 'top:290px;padding:0 30px;font-size:124px', { at: .1, dy: 50 }); };

const PA = PLA('g', 1, 540, 1090), PM = PLA('m', .68, 540, 812), PZ = PLA('z', 1.5, 600, 1060);
[PA, PM, PZ].forEach(q => ['fondo', 'sa', 'sb', 'a', 'b', 'lim'].forEach(k => q[k]()));
// pieza suelta como estampa: canvas pequeño con su centro en (ox, oy)
const pieza = (k, q, fn = rebozado) => tx('pz' + k, () => { const w = Math.ceil(q.W * 2.5 + 40), h = Math.ceil(q.D * 1.3 + q.H * 1.2 + 60), ox = w / 2, oy = h - q.D * .62 - 20; return { c: pinta(w, h, x => fn(x, { ...q, cx: ox, cy: oy })), ox, oy, q }; });
const pon = (x, P, X, Y, s = 1, a = 1, rot = 0) => { if (a <= 0) return; con(x, () => { x.globalAlpha = a; x.translate(X, Y); x.rotate(rot); x.scale(s, s); x.drawImage(P.c, -P.ox, -P.oy); }); };
const sombraP = (x, X, Y, rx, ry, a = .5, b = 12) => borr(x, b, () => { x.fillStyle = `rgba(60,30,8,${a})`; elip(x, X, Y, rx, ry); x.fill(); });
const EMP = pieza('emp', { W: 262, D: 215, H: 128, seed: 21, ton: CRUDO, g: 7 });
const panGr = () => tx('panGr', () => capa(x => cuenco(x, 540, 1262, 478, 212, 'pan', 5), 0));
const lluviaMigas = (x, t, X0, X1, y0, y1, n, ton) => { const Q = RNG(77); for (let i = 0; i < n; i++) { const ph = Q(), X = lerp(X0, X1, Q()), r = 3.4 + Q() * 4.6, k = (t * (1.5 + Q() * .7) + ph) % 1, v = .5 + Q() * .4; miga(x, X + (Q() - .5) * 20, lerp(y0, y1 + Q() * 40, k * k), r, RNG(i + 1), ton, v, true); } };
const CUT = 1.4, CUT2 = 3.35;
function manosPan(x, t) { const v = Math.sin(t * 5.2 + .6), g = Math.sin(t * 5.2 + 1.9), X = 540 + v * 30, Y = 1250 + g * 9; x.drawImage(panGr(), 0, 0); sombraP(x, X + 16, Y + 28, 288, 108, .5, 14); pon(x, EMP, X, Y, 1, 1, v * .018); // pan que sube por los lados
  const Q = RNG(12); for (let i = 0; i < 330; i++) { const a = lerp(-.1, PI + .1, Q()), r = .97 + Q() * Q() * .42; miga(x, 540 + v * 12 + Math.cos(a) * 268 * r, 1262 + g * 4 + Math.sin(a) * 118 * r, 4 + Q() * 6, Q, CRUDO, .3 + Q() * .5, true); }
  mano(x, X - 292, Y - 78 + g * 3, 1, 9 + v * 1.4, 1, 5); mano(x, X + 292, Y - 78 - g * 3, -1, 9 - v * 1.4, 1, 9); lluviaMigas(x, t, 330, 750, 1190, 1330, 12, CRUDO); }
ILL.gancho = box => { const x = lienzo(box); return (lt, D, t) => {
  if (lt < CUT) cuadro(x, 0, () => { PM.pinta(x, .55 + .45 * eOut(lt / CUT), .5 + .45 * lt / CUT, t); vapor(x, [470, 620], 640, 540, t, .5); manosPan(x, t); });
  else if (lt < CUT2) { const u = lt - CUT; cuadro(x, 0, () => { PA.pinta(x, .15 + .85 * eOut(p(u, 0, 1.1)), .2 + .8 * eOut(p(u, .1, 2.2)), t); vapor(x, [370, 560, 740], 810, 545, t, .9); }); }
  else { const u = lt - CUT2; cuadro(x, 0, () => { PZ.pinta(x, .8 + .2 * eOut(p(u, 0, 1.6)), .5 + .5 * p(u, 0, 2), t); vapor(x, [330, 600, 850], 610, 530, t, .3); }); } }; };
ILL.cierre = box => { const x = lienzo(box); return (lt, D, t) => cuadro(x, 0, () => { PA.pinta(x, .1 + .9 * eOut(p(lt, .1, 1.5)), .15 + .85 * eOut(p(lt, .2, 2.8)), t); vapor(x, [370, 560, 740], 810, 560, t, .95); }); };

ILL.tamano = (box, o) => { const x = lienzo(box), G = pieza('cgr', { W: 304, D: 225, H: 122, seed: 4, g: 7.4 }), C1 = pieza('cch', { W: 134, D: 100, H: 82, seed: 9, g: 6 }), w = Math.min(at(o, /^peque/i), 1.1); return (lt, D, t) => cuadro(x, lt / D, () => { x.drawImage(tabla(), 0, 0); const g = eOut(p(lt, 0, .3)); sombraP(x, 408, 1096, 314, 112, .55 * g, 16); pon(x, G, 392, 1076 - (1 - g) * 60); vapor(x, [300, 440], 880, 640, t, .6);
  const k = p(lt, .75, .3), b = k >= 1 ? Math.exp(-(lt - 1.05) * 6) * Math.sin((lt - 1.05) * 24) * .06 : 0; if (k > 0) { sombraP(x, 868, 1172, 142 * k, 54 * k, .55, 11); con(x, () => { x.translate(858, 1158 - (1 - k * k) * 330); x.scale(1 + b, 1 - b); pon(x, C1, 0, 0, 1, Math.min(1, k * 4)); }); }
  const M = RNG(6); for (let i = 0; i < 16; i++) { const a = p(lt, .02 + M() * .15 + (i > 7 ? 1.0 : 0), .35), X = i > 7 ? 720 + M() * 290 : 90 + M() * 600; if (a > 0) miga(x, X, lerp(1150, 1200 + M() * 36, a * a), 4 + M() * 4, RNG(i), FRITO, .6, true); } }); };

const POSF = [...Array(8)].map((_, i) => { const f = i < 4 ? 0 : 1, c = i % 4 - 1.5; return [540 + c * (f ? 244 : 226), f ? 1156 : 966, f ? 1 : .93]; });
ILL.ingr = (box, o) => { const x = lienzo(box), a = at(o, /^8/), j = at(o, /^4/, 1), q = at(o, /^4/, 2), F = POSF.map((_, i) => tx('fi' + i, () => pinta(320, 220, y => filete(y, 150, 100, 104, 72, 12, 30 + i, { sombra: 0 })))), J = [0, 1, 2, 3].map(i => pinta(280, 200, y => jamon(y, 140, 95, 82, 50, 50 + i, (i % 2 ? 5 : -5)))), Q = [0, 1, 2, 3].map(i => pinta(240, 160, y => lonchaQueso(y, 120, 75, 56, 30, 60 + i, i % 2 ? -4 : 5)));
  return (lt, D, t) => cuadro(x, lt / D, () => { x.drawImage(tabla(), 0, 0); const cae = (im, X, Y, w, h, k, s, an) => { if (k <= 0) return; const e = 1 - k * k, b = k >= 1 ? 0 : 0; x.fillStyle = `rgba(70,28,8,${.1 + .32 * k})`; borr(x, 6 + e * 14, () => { elip(x, X + 7 + e * 26, Y + 13 + e * 10, w * s, h * s); x.fill(); }); con(x, () => { x.globalAlpha = Math.min(1, k * 3); x.translate(X, Y - e * 150); x.rotate(rad(an * e)); x.scale(s, s); x.drawImage(im, -im.ox, -im.oy); }); };
    F.forEach(f => { f.ox = 150; f.oy = 100; }); J.forEach(f => { f.ox = 140; f.oy = 95; }); Q.forEach(f => { f.ox = 120; f.oy = 75; });
    POSF.forEach(([X, Y, s], i) => cae(F[i], X, Y, 100, 66, p(lt, Math.max(.3, a - 1.5) + i * .27, .24), s, 16)); for (let i = 0; i < 4; i++) { const [X, Y] = POSF[4 + i]; cae(J[i], X, Y + 2, 72, 40, p(lt, j - .1 + i * .24, .24), 1, -22); cae(Q[i], X, Y - 1, 50, 26, p(lt, q - .1 + i * .24, .24), 1, 20); } }); };

ILL.aplanar = (box, o) => { const x = lienzo(box), G = [.42, 1.06, 1.7, 2.34], im = MAZO(); return (lt, D, t) => cuadro(x, lt / D, () => { x.drawImage(tabla(), 0, 0); let k = 0, y = -74, gol = 0, dx = 0; G.forEach((g, i) => { k += eOut(p(lt, g, .16)) / G.length; const a = p(lt, g - .2, .2), b = p(lt, g + .1, .32); if (lt > g - .2 && lt < g + .42) { y = lt < g + .1 ? lerp(-74, 0, a * a) : lerp(0, -74, eOut(b)); } const v = lt - g; if (v > 0 && v < .3) gol = Math.sin(v * 40) * Math.exp(-v * 12); if (lt > g + .2) dx = [70, -60, 40, 90][i]; else if (i === 0 && lt <= g + .2) dx = -40; });
    const pos = G.map((g, i) => [-50, 74, -78, 40][i]), n = G.findIndex(g => lt < g + .42), X = n < 0 ? 60 : n === 0 ? pos[0] : lerp(pos[n - 1], pos[n], ss(p(lt, G[n - 1] + .42 - .18, .2))), th = lerp(66, 16, k), rx = lerp(196, 372, k), ry = lerp(98, 152, k); y -= n < 0 ? 26 * eOut(p(lt, G[3] + .42, .3)) : 0;
    filete(x, 540, 1080 - th, rx * (1 + gol * .015), ry, th, 33); sombraP(x, 540 + X + 26, 1080 - th + 8, 92, 27, .42 + y / 340, 10 - y * .09); con(x, () => { x.translate(540 + X, 1090 - th + y); x.scale(.74, .74); x.drawImage(im, -210, -370); }); 
    G.forEach((g, i) => { const v = p(lt, g, .3); if (v > 0 && v < 1) { x.strokeStyle = `rgba(255,248,226,${(1 - v) * .9})`; x.lineWidth = 7 * (1 - v) + 1; for (let j = 0; j < 7; j++) { const a = rad(200 + j * 23), r0 = 170 + 60 * v, r1 = r0 + 46; if (j > 1 && j < 5) continue; x.beginPath(); x.moveTo(540 + pos[i] + Math.cos(a) * r0, 1080 + Math.sin(a) * r0 * .5); x.lineTo(540 + pos[i] + Math.cos(a) * r1, 1080 + Math.sin(a) * r1 * .5); x.stroke(); } } }); }); };
const ss = k => k * k * (3 - 2 * k);
const capaF = (k, fn) => tx('cF' + k, () => capa(fn, 0));
const F1 = () => capaF('1', x => filete(x, 540, 1082, 366, 146, 14, 33)), F2 = () => capaF('2', x => filete(x, 536, 1050, 360, 140, 15, 47, { sombra: .55 }));
ILL.relleno = (box, o) => { const x = lienzo(box), a = at(o, /^jam/i), b = at(o, /^queso/i), c = at(o, /^otro/i), d = at(o, /^asome/i), J1 = capaF('j', y => jamon(y, 540, 1074, 236, 88, 52, -3)), Q1 = capaF('q', y => lonchaQueso(y, 540, 1062, 158, 52, 61, 3));
  return (lt, D, t) => cuadro(x, lt / D, () => { x.drawImage(tabla(), 0, 0); x.drawImage(F1(), 0, 0); const cae = (im, t0, h, rot) => { const k = p(lt, t0 - .14, .3), e = 1 - k * k, v = k >= 1 ? Math.exp(-(lt - t0 - .16) * 8) * Math.sin((lt - t0 - .16) * 26) * .03 : 0; if (k > 0) con(x, () => { x.globalAlpha = Math.min(1, k * 3); x.translate(540, 1090 - e * h); x.rotate(rad(rot * e)); x.scale(1 + v, 1 - v * 1.5); x.translate(-540, -1090); x.drawImage(im, 0, 0); }); }; cae(J1, a, 190, -10); cae(Q1, b, 180, 12); cae(F2(), c, 170, -5); marca(x, true, 880, 1262, p(lt, d - .1, .35)); }); };

const FUGA = (x, u, t) => { const X = 500, Y = 1052; x.drawImage(sarten(), 0, 0); const P = pieza('fuga', { W: 218, D: 165, H: 106, seed: 7, g: 6.6 }); sombraP(x, X + 12, Y + 10, 236, 100, .5, 10); burbujas(x, [[X, Y + 2, 222, 88]], t, .8); pon(x, P, X, Y);
  // la raja sin sellar: oscura, y el queso que sale y se extiende por el aceite
  x.fillStyle = '#6A2F0E'; suave(x, [[X - 112, Y + 22], [X - 40, Y + 36], [X + 50, Y + 36], [X + 118, Y + 18], [X + 60, Y + 54], [X - 50, Y + 56]]); x.fill();
  const e = .25 + .75 * u, forma = y => { suave(y, [[X - 116, Y + 20], [X - 84, Y + 32], [X - 30, Y + 40], [X + 40, Y + 40], [X + 92, Y + 30], [X + 122, Y + 16], [X + 104, Y + 50], [X + 86, Y + 60 + 22 * e], [X + 96 + 50 * e, Y + 74 + 34 * e], [X + 60 + 84 * e, Y + 76 + 56 * e], [X + 70, Y + 78 + 62 * e], [X + 18, Y + 76 + 80 * e], [X - 30, Y + 78 + 66 * e], [X - 60 - 60 * e, Y + 76 + 58 * e], [X - 86 - 64 * e, Y + 72 + 34 * e], [X - 82, Y + 58 + 18 * e], [X - 104, Y + 48]]); y.fill(); };
  borr(x, 6, () => { x.fillStyle = 'rgba(90,44,4,.5)'; x.translate(6, 9); forma(x); }); relieve(x, [240, 1040, 540, 240], forma, y => LG(y, 0, Y + 20, 0, Y + 170, [[0, '#FFD85F'], [1, '#F4B52F']]), { r: 7, d: 6, sombra: '#B56A0C', luz: '#FFF6BE', as: .8, al: .8, encima: y => { y.globalCompositeOperation = 'source-atop'; y.strokeStyle = 'rgba(255,255,246,.95)'; y.lineWidth = 6; [[-46, 58, -58, 100], [30, 58, 34, 88]].forEach(([a, b, c, d]) => { y.beginPath(); y.moveTo(X + a, Y + b); y.quadraticCurveTo(X + a - 4, Y + (b + d) / 2, X + c, Y + lerp(b, d, u)); y.stroke(); }); y.lineWidth = 7; y.beginPath(); y.moveTo(X - 60 - 44 * e, Y + 74 + 34 * e); y.quadraticCurveTo(X - 50 - 26 * e, Y + 78 + 44 * e, X - 34, Y + 80 + 46 * e); y.stroke(); } });
  burbujas(x, [[X + 6, Y + 118, 74 + 84 * u, 20 + 30 * u]], t * 1.2, .5);
  const Q = RNG(8); for (let i = 0; i < 12; i++) { const k = (t * (1.1 + Q() * .5) + Q()) % 1, a = (Q() - .5) * 2, r = 3 + Q() * 4, vx = a * 190, X1 = X + a * 120 + vx * k * .5, Y1 = Y + 90 - 260 * k * (1 - k) * (.6 + Q() * .5); x.globalAlpha = 1 - k * .6; x.fillStyle = '#FFD983'; elip(x, X1, Y1, r, r); x.fill(); x.fillStyle = '#fff'; elip(x, X1 - r * .3, Y1 - r * .3, r * .3, r * .3); x.fill(); x.globalAlpha = 1; } };
ILL.bordes = (box, o) => { const x = lienzo(box), w = at(o, /^si$/i) - .04; return (lt, D, t) => { if (lt < w) cuadro(x, lt / w, () => { const ap = .5 - .5 * Math.cos(lt * 6.6 + .4), k = p(lt, 0, w); x.drawImage(tabla(), 0, 0); filete(x, 540, 1092, 300 - ap * 5, 128, 22, 33); filete(x, 538, 1066, 296 - ap * 7, 122, 17, 47, { sombra: .5 }); // marcas del borde ya apretado
      const M = 26; for (let i = 0; i < M; i++) { const u = i / (M - 1); if (u > k * 1.25 + .2) continue; const a = rad(172 - u * 164), X = 538 + Math.cos(a) * 278, Y = 1066 + Math.sin(a) * 113; x.fillStyle = 'rgba(170,64,58,.42)'; elip(x, X, Y, 13, 7, a); x.fill(); x.fillStyle = 'rgba(255,236,226,.65)'; elip(x, X - 4, Y + 6, 9, 3, a); x.fill(); }
      mano(x, 262 + ap * 14, 1000 + ap * 9, 1, 10 + ap * 2, .94); mano(x, 818 - ap * 14, 1000 + ap * 9, -1, 10 + ap * 2, .94); });
    else { const u = lt - w; cuadro(x, u / (D - w), () => { FUGA(x, eOut(p(u, .05, 1.9)), t); vapor(x, [400, 600], 900, 670, t, .9); marca(x, false, 868, 1236, p(u, .8, .35)); }); } }; };

const CU = [[262, 958, 226, 104], [818, 958, 226, 104], [540, 1200, 272, 126]];
ILL.empanar = (box, o) => { const x = lienzo(box), a = at(o, /^harina/i), b = at(o, /^huevo/i), c = at(o, /^pan$/i), base = capa(y => { cuenco(y, ...CU[0], 'harina', 3); cuenco(y, ...CU[1], 'huevo', 4); cuenco(y, ...CU[2], 'pan', 5); }, 0);
  const est = (k, col, velo) => tx('es' + k, () => ({ ox: 200, oy: 130, c: pinta(400, 260, y => filete(y, 200, 120, 124, 54, 26, 33, { sombra: 0, col, velo })) })), S = [est('c'), est('h', ['#FFFFFF', '#F8F1E8', '#E6D9CB'], 'rgba(255,252,247,.62)'), est('e', ['#FFD867', '#F9B52E', '#DE8C10'], 'rgba(255,190,40,.5)'), pieza('epan', { W: 138, D: 108, H: 66, seed: 23, ton: CRUDO, g: 6 })];
  const V = [[a - .25, 0], [b - .2, 1], [c - .1, 2]];
  return (lt, D, t) => cuadro(x, lt / D, () => { x.drawImage(base, 0, 0); const T = [[-.35, -60, 700, 0], [a - .1, CU[0][0], CU[0][1] - 4, 1], [Math.max(b - .1, a + .5), CU[1][0], CU[1][1] - 2, 2], [Math.max(c - .05, b + .45), CU[2][0], CU[2][1] + 10, 3]], n = T.filter(q => lt >= q[0]).length - 1, V = .34, A = T[Math.max(0, n)], B = T[Math.min(3, n + 1)], k = n < 3 ? eInOut(p(lt, B[0] - V, V)) : 0, X = lerp(A[1], B[1], k), Y = lerp(A[2], B[2], k) - Math.sin(PI * k) * 95, bz = k ? 0 : Math.sin(lt * 15) * Math.exp(-(lt - A[0]) * 2.6), im = S[lt >= A[0] + .14 || n === 0 ? n : n - 1], im0 = S[Math.max(0, n - 1)], m = p(lt, A[0], .22);
    const al = Math.sin(PI * k); sombraP(x, X + 10 + al * 14, lerp(A[2], B[2], k) + 24, 126, 46, .42, 10 + al * 10); const giro = bz * .05 + (n === 3 ? .035 * Math.sin(lt * 4.6) * p(lt, A[0] + .5, .5) : 0); if (n > 0 && m < 1) pon(x, im0, X + bz * 9, Y); pon(x, S[Math.max(0, n)], X + bz * 9, Y, 1, n > 0 ? Math.max(.001, m) : 1, giro);
    // salpica de cada plato al entrar
    T.slice(1).forEach(([t0, X1, Y1], j) => { const v = lt - t0; if (v < 0 || v > .8) return; const Q = RNG(j + 40); for (let i = 0; i < 22; i++) { const u = rad(200 + Q() * 140), f = 120 + Q() * 260, X2 = X1 + Math.cos(u) * 150 + Math.cos(u) * f * v, Y2 = Y1 + 20 + Math.sin(u) * f * v * .9 + 620 * v * v, r = 3 + Q() * 6; x.globalAlpha = clamp(1.6 - v * 2); if (j === 2) miga(x, X2, Y2, r, RNG(i), CRUDO, .7, true); else { x.fillStyle = j ? '#FFC02E' : 'rgba(255,255,255,.9)'; elip(x, X2, Y2, r, r * .9); x.fill(); if (j) { x.fillStyle = '#FFF6C8'; elip(x, X2 - r * .3, Y2 - r * .3, r * .3, r * .25); x.fill(); } } } x.globalAlpha = 1; });
    if (n === 1) { const v = clamp(1 - (lt - A[0]) * 1.4); if (v > 0) { x.globalAlpha = .55 * v; [-90, 0, 90].forEach((d, i) => { const r = 60 + (1 - v) * 80; x.drawImage(PUFF, X + d - r, CU[0][1] - 60 - (1 - v) * 40 - r, r * 2, r * 2); }); x.globalAlpha = 1; } }
    if (n === 3) lluviaMigas(x, lt, 430, 650, 1000, 1150, Math.round(lerp(9, 22, clamp(1.6 - (lt - A[0]) * .7))), CRUDO); }); };

const EN = [[318, 990, 0], [690, 990, 1], [508, 1132, 2]];
ILL.freir = (box, o) => { const x = lienzo(box), w = at(o, /^3/), g = w - .75, P = EN.map((e, i) => { const q = { W: 158, D: 112, H: 72, seed: 31 + i * 3, yaw: [-8, 9, 3][i], g: 6 }; return { c: pieza('fc' + i, { ...q, ton: CRUDO }), f: pieza('ff' + i, q), f2: pieza('fg' + i, { ...q, seed: 41 + i * 3, yaw: [6, -7, -3][i] }) }; }), rel = (px, py, k, q) => { if (k <= 0) return; con(x, () => { x.translate(px, py); const s = Math.max(.01, eBack(k)); x.scale(s, s); x.fillStyle = 'rgba(0,20,12,.4)'; elip(x, 4, 9, 112, 112); x.fill(); x.fillStyle = '#06281C'; elip(x, 0, 0, 107, 107); x.fill(); x.lineWidth = 14; x.strokeStyle = '#2C6B52'; elip(x, 0, 0, 100, 100); x.stroke(); x.strokeStyle = '#FFC75E'; elip(x, 0, 0, 100, 100, 0, -PI / 2, -PI / 2 + TAU * Math.max(.002, q)); x.stroke(); x.textAlign = 'center'; x.fillStyle = '#FFF8EC'; x.font = '800 82px Inter'; x.fillText('3', 0, 20); x.fillStyle = '#FFC75E'; x.font = '800 32px Inter'; x.fillText('min', 0, 58); }); };
  return (lt, D, t) => cuadro(x, lt / D, () => { x.drawImage(sarten(), 0, 0); const E = EN.map(([X, Y, i]) => { const c = p(lt, .05 + i * .22, .26), v = p(lt, w + .55 + i * .16, .5), al = Math.sin(PI * v); return { X, Y, i, c, v, al, y: Y - (1 - c * c) * 170 - al * 120 }; });
    E.forEach(({ X, Y, c, al }) => { if (c >= 1) sombraP(x, X + 10 + al * 12, Y + 14, 162, 62, .5 - al * .25, 9 + al * 10); }); burbujas(x, E.filter(q => q.c >= 1 && q.al < .1).map(q => [q.X, q.Y + 6, 164, 62]), t, 1);
    E.forEach(({ X, i, c, v, al, y }) => { if (c <= 0) return; const s = Math.abs(Math.cos(PI * v)), tu = eInOut(p(lt, .9, g + .8)); con(x, () => { x.globalAlpha = Math.min(1, c * 4); x.translate(X, y); x.scale(1, Math.max(.52, s)); if (v < .5) { pon(x, P[i].c, 0, 0); pon(x, P[i].f, 0, 0, 1, tu * .55); } else pon(x, P[i].f2, 0, 0); }); });
    burbujas(x, E.filter(q => q.c >= 1 && q.al < .1).map(q => [q.X, q.Y + 14, 150, 54]).map(q => q), t + 3, .28);
    const Q = RNG(5); if (lt > .3) for (let i = 0; i < 12; i++) { const k = (t * (1 + Q() * .7) + Q()) % 1, X = 180 + Q() * 640, a = Q() - .5, r = 2.6 + Q() * 3; x.fillStyle = `rgba(255,222,140,${1 - k * .7})`; elip(x, X + a * 110 * k, 1040 - 280 * k * (1 - k) + Q() * 90, r, r); x.fill(); }
    vapor(x, [330, 510, 690], 880, 665, t, 1); rel(890, 1256, p(lt, w - .1, .35), eInOut(p(lt, w + .1, D - .6 - w - .2))); }); };
// «esté bien hecho» va junto en el subtítulo, y en el cierre no queda ningún subtítulo de la escena anterior
R.scenes.forEach(s => { const W = s.words || [], i = W.findIndex((w, k) => w.w === 'esté' && (W[k + 2] || {}).w === 'hecho.'); if (i >= 0) W.splice(i, 3, { w: 'esté bien hecho.', start: W[i].start, end: W[i + 2].end }); });
window.ON_RENDER = t => { document.getElementById('subs').style.visibility = t >= R.scenes[R.scenes.length - 1].start - .01 ? 'hidden' : 'visible'; };
window.PLB = PLB;   // la propuesta B, para control.cjs
