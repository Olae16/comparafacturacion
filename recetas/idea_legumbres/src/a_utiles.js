// ================= 1 · útiles de dibujo y cacharros heredados de n30_tarta_turron_dib (no el plato) =================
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
const ACERO2 = [[0, '#3C4751'], [.12, '#74828E'], [.3, '#E9EEF2'], [.42, '#A3AFB9'], [.62, '#66737F'], [.82, '#B9C4CC'], [1, '#4B5661']];
const sombraSuelo = (x, cx, cy, rx, ry, a = .6) => borr(x, 22, () => { x.fillStyle = `rgba(2,16,27,${a})`; elip(x, cx + rx * .07, cy, rx, ry); x.fill(); });
const cilindro = (x, cx, y0, rx, ry, y1, rx1 = rx, ry1 = ry) => { x.beginPath(); x.ellipse(cx, y0, rx, ry, 0, PI, 0, true); x.lineTo(cx + rx1, y1); x.ellipse(cx, y1, rx1, ry1, 0, 0, PI); x.closePath(); };

// líquido visto en tres cuartos: volumen, remolino con la dirección de las varillas y brillo de ventana
function liquido(x, cx, cy, rx, ry, col, t, o = {}) {
  const cl = hexMix(col, '#FFFFFF', .42), os = hexMix(col, '#7A4312', .34);
  con(x, () => { elip(x, cx, cy, rx, ry); x.clip(); x.fillStyle = LG(x, cx - rx, cy - ry, cx + rx * .8, cy + ry, [[0, hexMix(col, '#FFFFFF', .2)], [.5, col], [1, hexMix(col, '#7A4312', .2)]]); x.fillRect(cx - rx, cy - ry, rx * 2, ry * 2);
    const m = o.remolino ?? 0; if (m > 0) for (let i = 0; i < 9; i++) { const r = .16 + i * .092, a = t * (3.4 - i * .16) + i * 1.9; x.lineWidth = rx * (.014 + .012 * (i % 3)); x.strokeStyle = hexA(i % 2 ? cl : os, m * (i % 2 ? .75 : .4)); elip(x, cx + 14 * Math.sin(i), cy + 5, rx * r, ry * r, 0, a, a + 1.5 + .5 * Math.sin(i * 2)); x.stroke(); }
    if (o.enmedio) o.enmedio();
    x.fillStyle = LG(x, 0, cy - ry, 0, cy - ry * .45, [[0, hexA('#5A3010', .38)], [1, hexA('#5A3010', 0)]]); x.fillRect(cx - rx, cy - ry, rx * 2, ry);
    x.fillStyle = 'rgba(255,255,255,.5)'; suave(x, [[-.62, -.3], [-.35, -.56], [-.12, -.62], [-.2, -.42], [-.42, -.2], [-.55, -.05]].map(([a, b], i) => [cx + rx * a + 4 * Math.sin(t * 3 + i), cy + ry * b])); x.fill(); });
  x.strokeStyle = hexA(cl, .9); x.lineWidth = Math.max(2, rx * .012); elip(x, cx, cy, rx - 2, ry - 1, 0, rad(12), rad(168)); x.stroke();
}
// vapor: bocanadas blandas que suben y se abren; se apagan antes de llegar a los textos (yMin)
const PUFF = pinta(160, 160, x => { x.fillStyle = RG(x, 80, 80, 78, [[0, 'rgba(255,255,255,.5)'], [.5, 'rgba(255,255,255,.18)'], [1, 'rgba(255,255,255,0)']]); x.fillRect(0, 0, 160, 160); });
const vapor = (x, xs, y, yMin, t, k = 1) => { xs.forEach((X, i) => { for (let j = 0; j < 13; j++) { const u = ((j + t * 2.1 + i * .37) % 13) / 13, r = 26 + u * 58; x.globalAlpha = k * .42 * Math.sin(PI * Math.min(1, u * 1.05)) * (1 - u * .35); const Y = lerp(y, yMin + r, u); x.drawImage(PUFF, X + Math.sin(u * 7 + i * 2 + t * .8) * (10 + u * 34) - r, Y - r, r * 2, r * 2); } }); x.globalAlpha = 1; };

// jarrita de loza (el pico, en 0,0; se dibuja vertida hacia la derecha)
const JARRA = pinta(460, 460, x => { x.translate(330, 110); // pico en (330,110)
  x.lineWidth = 27; x.strokeStyle = '#A99E8E'; x.beginPath(); x.moveTo(-205, 60); x.bezierCurveTo(-320, 40, -315, 215, -196, 190); x.stroke(); x.lineWidth = 19; x.strokeStyle = '#F6F0E5'; x.beginPath(); x.moveTo(-205, 57); x.bezierCurveTo(-316, 40, -312, 210, -196, 187); x.stroke();
  const b = () => { x.beginPath(); x.moveTo(-222, 14); x.bezierCurveTo(-196, 90, -248, 150, -232, 240); x.bezierCurveTo(-222, 296, -44, 296, -34, 240); x.bezierCurveTo(-18, 150, -70, 90, -38, 34); x.quadraticCurveTo(-24, 10, 0, 0); x.quadraticCurveTo(-90, -28, -222, 14); };
  b(); x.fillStyle = LG(x, -240, 0, -20, 0, [[0, '#D8CDBB'], [.22, '#FFFFFF'], [.5, '#F3ECDF'], [1, '#A1968A']]); x.fill(); con(x, () => { b(); x.clip(); x.fillStyle = '#2F7C9A'; [[212, 9], [230, 4]].forEach(([y, h]) => { x.beginPath(); x.moveTo(-260, y); x.quadraticCurveTo(-130, y + 34, 0, y); x.lineTo(0, y + h); x.quadraticCurveTo(-130, y + 34 + h, -260, y + h); x.fill(); }); x.fillStyle = LG(x, 0, 130, 0, 290, [[0, 'rgba(60,44,30,0)'], [1, 'rgba(60,44,30,.35)']]); x.fillRect(-260, 100, 260, 200); borr(x, 4, () => { x.strokeStyle = 'rgba(255,255,255,.95)'; x.lineWidth = 13; x.beginPath(); x.moveTo(-190, 70); x.bezierCurveTo(-190, 120, -212, 170, -205, 222); x.stroke(); }); });
  x.fillStyle = '#B9AE9E'; x.beginPath(); x.moveTo(-222, 14); x.quadraticCurveTo(-90, -28, 0, 0); x.quadraticCurveTo(-24, 10, -38, 34); x.quadraticCurveTo(-140, 52, -222, 14); x.fill(); x.fillStyle = '#FFFDF6'; x.beginPath(); x.moveTo(-188, 18); x.quadraticCurveTo(-90, 0, -8, 3); x.quadraticCurveTo(-34, 14, -44, 28); x.quadraticCurveTo(-120, 40, -188, 18); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 5; x.beginPath(); x.moveTo(-222, 14); x.quadraticCurveTo(-90, -28, 0, 0); x.stroke(); });
const jarra = (x, px, py, ang, esc = 1, mir = 1) => con(x, () => { x.translate(px, py); x.scale(mir * esc, esc); x.rotate(rad(ang)); x.drawImage(JARRA, -330, -110); });
// chorro de (x0,y0) a (x1,y1): se afina al caer; k0..k1 = tramo visible
function chorro(x, x0, y0, x1, y1, w, col, t, k0 = 0, k1 = 1) {
  if (k1 <= k0) return; const L = [], Rr = [], N = 26; for (let i = 0; i <= N; i++) { const u = lerp(k0, k1, i / N), X = lerp(x0, x1, 1 - Math.pow(1 - Math.min(1, u * 1.7), 2)), Y = y0 + (y1 - y0) * Math.pow(u, 1.45), a = w * (1 - .35 * u) / 2 + Math.sin(u * 16 - t * 22) * w * .05; L.push([X - a, Y]); Rr.unshift([X + a, Y]); }
  pts(x, [...L, ...Rr]); x.fillStyle = LG(x, Math.min(x0, x1) - w / 2, 0, Math.max(x0, x1) + w / 2, 0, [[0, hexMix(col, '#FFFFFF', .5)], [.55, col], [1, hexMix(col, '#7A4312', .26)]]); x.fill(); x.strokeStyle = 'rgba(255,255,255,.75)'; x.lineWidth = w * .13; pts(x, L.map(q => [q[0] + w * .24, q[1]]), false); x.stroke();
}
const ondas = (x, cx, cy, r, col, t) => { for (let i = 0; i < 3; i++) { const u = (t * 1.7 + i / 3) % 1; x.strokeStyle = hexA(hexMix(col, '#FFFFFF', .7), (1 - u) * .9); x.lineWidth = 6 * (1 - u) + 1; elip(x, cx, cy, r * (.3 + u), r * .34 * (.3 + u)); x.stroke(); } };
const llama = (x, cx, cy, rx, ry, t, k) => { if (k <= 0) return; for (let i = 0; i < 17; i++) { const a = rad(8 + i * 10.25), h = (64 + 13 * Math.sin(t * 17 + i * 2.1)) * k, X = cx - Math.cos(a) * rx, Y = cy + Math.sin(a) * ry; x.globalAlpha = Math.min(1, k * 1.4) * .92; x.fillStyle = LG(x, 0, Y + 6, 0, Y - h, [[0, '#1C5BD8'], [.5, '#4FA8FF'], [1, 'rgba(190,232,255,.3)']]); x.beginPath(); x.moveTo(X - 17, Y); x.quadraticCurveTo(X - 18, Y - h * .5, X + 2 * Math.sin(t * 13 + i), Y - h); x.quadraticCurveTo(X + 18, Y - h * .5, X + 17, Y); x.quadraticCurveTo(X, Y + 14, X - 17, Y); x.fill(); x.fillStyle = 'rgba(255,214,130,.9)'; elip(x, X, Y - 3, 3.5, h * .16); x.fill(); } x.globalAlpha = 1; };
const burbujas = (x, L, t, k, col) => { const R = RNG(12); for (let i = 0; i < 46; i++) { const a = R() * TAU, r = Math.sqrt(R()) * .93, ph = R(), sp = 1 + R() * 1.3, m = 12 + R() * 27, on = R(); if (on > k) continue; const u = (t * sp + ph) % 1, X = L.cx + Math.cos(a) * r * L.rx, Y = L.cy + Math.sin(a) * r * L.ry, q = m * Math.min(1, u * 1.5); if (u < .82) { x.fillStyle = 'rgba(110,60,16,.3)'; elip(x, X + 3, Y + q * .28, q * 1.08, q * .5); x.fill(); x.fillStyle = RG(x, X, Y - q * .3, q, [[0, hexMix(col, '#FFFFFF', .7)], [.7, hexMix(col, '#FFFFFF', .2)], [1, hexMix(col, '#7A4312', .3)]], X - q * .3, Y - q * .6); x.beginPath(); x.ellipse(X, Y, q, q * .8, 0, PI, 0); x.ellipse(X, Y, q, q * .38, 0, 0, PI); x.fill(); x.fillStyle = 'rgba(255,255,255,.95)'; elip(x, X - q * .36, Y - q * .42, q * .2, q * .13, -.5); x.fill(); } else { x.strokeStyle = hexA('#FFF4DC', (1 - u) * 5); x.lineWidth = 4; elip(x, X, Y, q * (1 + (u - .82) * 2.4), q * .4 * (1 + (u - .82) * 2.4)); x.stroke(); } } };
