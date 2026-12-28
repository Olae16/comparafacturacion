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
const borr = (x, b, fn) => con(x, () => { x.filter = `blur(${(b * Math.abs(x.getTransform().a || 1)).toFixed(2)}px)`; fn(x); });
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
const jarra = (x, px, py, ang, esc = 1, mir = 1) => con(x, () => { x.translate(px, py); x.scale(mir * esc, esc); x.rotate(rad(ang)); x.drawImage(JARRA, -330, -110); });
// jarrita de loza (el pico, en 0,0; se dibuja vertida hacia la derecha)
const JARRA = pinta(460, 460, x => { x.translate(330, 110); // pico en (330,110)
  x.lineWidth = 27; x.strokeStyle = '#A99E8E'; x.beginPath(); x.moveTo(-205, 60); x.bezierCurveTo(-320, 40, -315, 215, -196, 190); x.stroke(); x.lineWidth = 19; x.strokeStyle = '#F6F0E5'; x.beginPath(); x.moveTo(-205, 57); x.bezierCurveTo(-316, 40, -312, 210, -196, 187); x.stroke();
  const b = () => { x.beginPath(); x.moveTo(-222, 14); x.bezierCurveTo(-196, 90, -248, 150, -232, 240); x.bezierCurveTo(-222, 296, -44, 296, -34, 240); x.bezierCurveTo(-18, 150, -70, 90, -38, 34); x.quadraticCurveTo(-24, 10, 0, 0); x.quadraticCurveTo(-90, -28, -222, 14); };
  b(); x.fillStyle = LG(x, -240, 0, -20, 0, [[0, '#D8CDBB'], [.22, '#FFFFFF'], [.5, '#F3ECDF'], [1, '#A1968A']]); x.fill(); con(x, () => { b(); x.clip(); x.fillStyle = '#C4572B'; [[212, 9], [230, 4]].forEach(([y, h]) => { x.beginPath(); x.moveTo(-260, y); x.quadraticCurveTo(-130, y + 34, 0, y); x.lineTo(0, y + h); x.quadraticCurveTo(-130, y + 34 + h, -260, y + h); x.fill(); }); x.fillStyle = LG(x, 0, 130, 0, 290, [[0, 'rgba(60,44,30,0)'], [1, 'rgba(60,44,30,.35)']]); x.fillRect(-260, 100, 260, 200); borr(x, 4, () => { x.strokeStyle = 'rgba(255,255,255,.95)'; x.lineWidth = 13; x.beginPath(); x.moveTo(-190, 70); x.bezierCurveTo(-190, 120, -212, 170, -205, 222); x.stroke(); }); });
  x.fillStyle = '#B9AE9E'; x.beginPath(); x.moveTo(-222, 14); x.quadraticCurveTo(-90, -28, 0, 0); x.quadraticCurveTo(-24, 10, -38, 34); x.quadraticCurveTo(-140, 52, -222, 14); x.fill(); x.fillStyle = '#FFFDF6'; x.beginPath(); x.moveTo(-188, 18); x.quadraticCurveTo(-90, 0, -8, 3); x.quadraticCurveTo(-34, 14, -44, 28); x.quadraticCurveTo(-120, 40, -188, 18); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 5; x.beginPath(); x.moveTo(-222, 14); x.quadraticCurveTo(-90, -28, 0, 0); x.stroke(); });
// chorro de (x0,y0) a (x1,y1): se afina al caer; k0..k1 = tramo visible
function chorro(x, x0, y0, x1, y1, w, col, t, k0 = 0, k1 = 1) {
  if (k1 <= k0) return; const L = [], Rr = [], N = 26; for (let i = 0; i <= N; i++) { const u = lerp(k0, k1, i / N), X = lerp(x0, x1, 1 - Math.pow(1 - Math.min(1, u * 1.7), 2)), Y = y0 + (y1 - y0) * Math.pow(u, 1.45), a = w * (1 - .35 * u) / 2 + Math.sin(u * 16 - t * 22) * w * .05; L.push([X - a, Y]); Rr.unshift([X + a, Y]); }
  pts(x, [...L, ...Rr]); x.fillStyle = LG(x, Math.min(x0, x1) - w / 2, 0, Math.max(x0, x1) + w / 2, 0, [[0, hexMix(col, '#FFFFFF', .5)], [.55, col], [1, hexMix(col, '#7A4312', .26)]]); x.fill(); x.strokeStyle = 'rgba(255,255,255,.75)'; x.lineWidth = w * .13; pts(x, L.map(q => [q[0] + w * .24, q[1]]), false); x.stroke();
}
const ondas = (x, cx, cy, r, col, t) => { for (let i = 0; i < 3; i++) { const u = (t * 1.7 + i / 3) % 1; x.strokeStyle = hexA(hexMix(col, '#FFFFFF', .7), (1 - u) * .9); x.lineWidth = 6 * (1 - u) + 1; elip(x, cx, cy, r * (.3 + u), r * .34 * (.3 + u)); x.stroke(); } };
const CACHE = {}, tx = (k, fn) => CACHE[k] || (CACHE[k] = fn());
const mancha = (x, R, cx, cy, rx, ry, col, n = 9, j = .35, rot = 0) => { x.fillStyle = col; suave(x, irregular(R, cx, cy, rx, ry, n, j, rot)); x.fill(); };
// ruido suave (para las zonas tostadas del queso)
const RUIDO = (() => { const R = RNG(77), T = [...Array(4096)].map(() => R()), g = (i, j) => T[((i & 63) + (j & 63) * 64)], s = t => t * t * (3 - 2 * t); const n = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = s(x - i), v = s(y - j); return lerp(lerp(g(i, j), g(i + 1, j), u), lerp(g(i, j + 1), g(i + 1, j + 1), u), v); }; return (x, y, o = 4) => { let a = 0, k = .5, t = 0; for (let i = 0; i < o; i++) { a += k * n(x + i * 17.3, y + i * 9.1); t += k; x *= 2.03; y *= 2.03; k *= .5; } return a / t; }; })();
