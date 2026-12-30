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

// ================= 2 · pincel de volumen: pinta una pieza a partir de su relieve =================
// F(x, y) → null fuera, o { h altura, a borde 0…1, t tono extra, m material }. Luz de arriba a la izquierda, tres tonos por material, brillo con forma.
const M = {
  dorada: { r: RAMPA(['#3E1405', '#7E2F0A', '#B7540F', '#DE8420', '#F4AE45', '#FFD98C']), g: .95, p: 26 },
  cruda: { r: RAMPA(['#8F5148', '#C5857A', '#E5AE9E', '#F5CFBF', '#FCE6DA', '#FFF6EE']), g: .5, p: 22 },
  adobada: { r: RAMPA(['#5A1606', '#94300C', '#C5531A', '#DF7A33', '#F0A05A', '#FFCF97']), g: .75, p: 24 },
  carne: { r: RAMPA(['#B38450', '#DAB27C', '#F0D3A4', '#F9E7C6', '#FFF5E0', '#FFFDF6']), g: .8, p: 24 },
  hueso: { r: RAMPA(['#7A4E2E', '#B98F66', '#DEC3A0', '#F2E2C8', '#FBF3E2', '#FFFFFF']), g: .45, p: 18 },
  huesoAsado: { r: RAMPA(['#55290F', '#955B2C', '#C99660', '#E8C695', '#F7E4C2', '#FFF8E6']), g: .5, p: 18 },
  papel: { r: RAMPA(['#7F8F8C', '#A9B8B4', '#CFD9D5', '#E9EFEC', '#FAFCFB', '#FFFFFF']), g: 0, p: 10 },
  patataPiel: { r: RAMPA(['#4A2408', '#7E4514', '#B0702A', '#D09A4C', '#E8C07A', '#F8E2B0']), g: .35, p: 16 },
  patata: { r: RAMPA(['#7A3F0A', '#B8751C', '#DFA436', '#F4C95F', '#FCE394', '#FFF6CB']), g: .35, p: 16 },
};
const ML = (() => { const v = [-.46, -.62, .64], n = Math.hypot(...v); return v.map(q => q / n); })(), MH = (() => { const v = [ML[0], ML[1], ML[2] + 1], n = Math.hypot(...v); return v.map(q => q / n); })();
function volumen(W, H, F, o = {}) {
  const A = Array(W * H), hh = new Float32Array(W * H); for (let j = 0, i = 0; j < H; j++) for (let u = 0; u < W; u++, i++) { const q = F(u, j); A[i] = q; hh[i] = q ? q.h : 0; }
  return pinta(W, H, x => { const im = x.createImageData(W, H), D = im.data;
    for (let j = 1, i = W + 1; j < H - 1; j++, i += 2) for (let u = 1; u < W - 1; u++, i++) { const q = A[i]; if (!q) continue; const m = M[q.m], e = A[i + 1], w = A[i - 1], s = A[i + W], n = A[i - W];
      let gx = e && w ? (hh[i + 1] - hh[i - 1]) / 2 : e ? hh[i + 1] - hh[i] : w ? hh[i] - hh[i - 1] : 0, gy = s && n ? (hh[i + W] - hh[i - W]) / 2 : s ? hh[i + W] - hh[i] : n ? hh[i] - hh[i - W] : 0; gx = clamp(gx, -5, 5); gy = clamp(gy, -5, 5);
      const k = 1 / Math.sqrt(gx * gx + gy * gy + 1), N = [-gx * k, -gy * k, k], dif = N[0] * ML[0] + N[1] * ML[1] + N[2] * ML[2], reb = Math.max(0, N[1]) * .13;
      let v = .1 + .62 * Math.max(0, dif) + .14 * k + reb + (q.t || 0); const z = v * 7, esc = (Math.floor(z) + ss(clamp((z - Math.floor(z)) * 1.7 - .35))) / 7; v = v * .62 + esc * .38;      // tonos en escalones suaves: aire de dibujo
      const c = m.r(v), nh = Math.max(0, N[0] * MH[0] + N[1] * MH[1] + N[2] * MH[2]), G = (q.g ?? 1) * m.g, sp = G * (clamp((Math.pow(nh, m.p) - .42) * 2.6) * .72 + Math.pow(nh, m.p / 4) * .1), d = (q.o || 0);
      D[i * 4] = lerp(c[0], 255, sp) * (1 - d); D[i * 4 + 1] = lerp(c[1], 250, sp) * (1 - d); D[i * 4 + 2] = lerp(c[2], 228, sp) * (1 - d); D[i * 4 + 3] = 255 * q.a; }
    x.putImageData(im, 0, 0); if (o.encima) o.encima(x); });
}
// ================= 3 · jamoncito: eje con radios (x, y, r); u = 0 punta gorda … 1 tobillo =================
const curva = (P, n) => { const L = [], m = P.length - 1; for (let i = 0; i <= n; i++) { const f = i / n * m, k = Math.min(m - 1, Math.floor(f)), t = f - k, g = j => P[clamp(j, 0, m)], q = [0, 1, 2].map(d => { const a = g(k - 1)[d], b = g(k)[d], c = g(k + 1)[d], e = g(k + 2)[d]; return .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - e) * t * t + (3 * b - a - 3 * c + e) * t * t * t); }); L.push(q); } return L; };
// o: { w, h, eje, hueso: [x0,y0,x1,y1,r], e: estado, s: semilla, corte: (x, y, u, v) => distancia (<0 = carne a la vista), hondo }
function jamoncito(o) {
  const L = curva(o.eje, 60), n = L.length - 1, e = o.e || 'dorada', S = o.s || 1, esc = o.eje[0][2] / 150, [hx0, hy0, hx1, hy1, hr] = o.hueso, hl = Math.hypot(hx1 - hx0, hy1 - hy0), hux = (hx1 - hx0) / hl, huy = (hy1 - hy0) / hl, cr = e === 'cruda', ad = e === 'adobada';
  const bola = [[hx1 - huy * hr * .72, hy1 + hux * hr * .72, hr * 1.12], [hx1 + huy * hr * .78, hy1 - hux * hr * .78, hr * 1.0]];
  return volumen(o.w, o.h, (x, y) => {
    // piel
    let mq = -1e9, mi = 0; if (o.sinHueso && y < 0) return null; const wob = (ruido(x / (46 * esc), y / (46 * esc), S, 2) - .5) * 13 * esc, X = x + wob, Y = y + wob * .6;
    for (let i = 0; i <= n; i++) { const q = L[i], d = q[2] * q[2] - (X - q[0]) ** 2 - (Y - q[1]) ** 2; if (d / q[2] > mq) { mq = d / q[2]; mi = i; } }
    let q = L[mi], r = q[2], fi = mi / n, borde = clamp(mq / 2.4);
    if (borde > 0) {
      const a = L[Math.max(0, mi - 1)], b = L[Math.min(n, mi + 1)], tx = b[0] - a[0], ty = b[1] - a[1], tl = Math.hypot(tx, ty) || 1, v = ((X - q[0]) * -ty + (Y - q[1]) * tx) / tl / r, al = ((X - q[0]) * tx + (Y - q[1]) * ty) / tl, u = fi + al / 600 / esc;
      let h = 0; for (let i = Math.max(0, mi - 9); i <= Math.min(n, mi + 9); i++) { const c = L[i], d = c[2] * c[2] - (X - c[0]) ** 2 - (Y - c[1]) ** 2; if (d > 0) h = Math.max(h, Math.sqrt(d)); } h *= .92;
      const sx = x / esc, sy = y / esc, tob = clamp((fi - .8) / .2), dc = o.corte ? o.corte(x, y, u, v) + (ruido(sx / 24, sy / 24, S + 5, 2) - .5) * 40 * esc : 9e9;
      if (dc < 0) { // carne: haces de fibra a lo largo del eje, hondos junto al borde de la piel
        const lar = (fi * 560 + al), tr = Math.asin(clamp(v, -1, 1)) * 108 + (ruido(lar / 170, v * 2, S + 3, 2) - .5) * 60, f1 = ruido(lar / 230, tr / 12, S + 21, 1), f2 = ruido(lar / 120, tr / 4.2, S + 22, 2), f3 = ruido(lar / 40, tr / 1.7, S + 23, 1), ho = clamp(-dc / (26 * esc)), hz = o.hondo ?? 20, raja = clamp((.36 - f1) * 5) + clamp((.3 - f2) * 3) * .6;
        if (o.huesoDentro && Math.abs(v - o.huesoDentro[0]) < o.huesoDentro[1] && -dc > 12 * esc) { const w = (v - o.huesoDentro[0]) / o.huesoDentro[1]; return { h: h * .4 + Math.sqrt(1 - w * w) * 52 * esc - 6 * esc, a: borde, m: 'hueso', t: -.02 - Math.abs(w) ** 4 * .4 + (ruido(lar / 90, w * 2, S, 2) - .5) * .1 }; }
        return { h: h * .72 - ho * hz * esc + (f1 * 22 + f2 * 7 + f3 * 1) * esc * (.35 + .65 * ho), a: borde, m: 'carne', t: (f1 - .5) * .26 + (f3 - .5) * .1 - .01 - raja * .3 - Math.max(0, .45 - ho) * .55, g: .4 + f2 * ho };
      }
      const can = clamp(1 - dc / (9 * esc)), g1 = ruido(sx / 60, sy / 60, S + 9, 3), g2 = ruido(sx / 9, sy / 9, S + 11, 2), arr = Math.sin((fi * 560 + al) / 17 + v * 2.4 + g1 * 6) * clamp((fi - .52) / .3) * (1 - tob * .4);
      if (cr || ad) { const poro = ampolla(sx / 13, sy / 13, S + 2, .7), pim = ad ? ruido(sx / 4.2, sy / 4.2, S + 31, 2) : 0, hier = ad ? mota(sx / 12, sy / 12, S + 40, .16) : 0;
        return { h: h + (poro * 2.2 + g1 * 22 + arr * 2.4) * esc, a: borde, m: ad ? 'adobada' : 'cruda', t: (g1 - .5) * (ad ? .5 : .34) + (ad ? (pim - .5) * .34 - .03 - hier * .4 : .02) - (cr ? clamp((fi - .72) * 1.6) * .16 : 0), g: ad ? .9 : 1 }; }
      const am = ampolla(sx / 30 + g1 * 1.5, sy / 26, S + 2, .42), am2 = ampolla(sx / 15, sy / 15, S + 4, .55), tos = ruido(sx / 46, sy / 36, S + 15, 4), man = clamp((tos - .52) * 4.5), esp = mota(sx / 11, sy / 11, S + 50, .13), hor = clamp((Math.abs(v) - .55) * 1.5), zo = .25 + .75 * ss(clamp((ruido(sx / 95, sy / 80, S + 71, 2) - .36) * 4));
      return { h: h + (am * 15 * zo + am2 * 3.4 * zo + g1 * 40 + g2 * 2.4 + arr * 3.6) * esc, a: borde, m: 'dorada', t: (g1 - .5) * .34 - man * .2 + am * .07 - tob * .2 - hor * .05 - esp * .3 + can * .2, g: .55 + g1 * .9 };
    }
    // hueso que asoma
    const px = x - hx0, py = y - hy0, s = clamp((px * hux + py * huy) / hl), dx = px - hux * s * hl, dy = py - huy * s * hl, rh = hr * (.86 - .2 * Math.sin(s * PI) + .1 * s); let z = rh * rh - dx * dx - dy * dy; bola.forEach(([a, b, c]) => z = Math.max(z, c * c - (x - a) ** 2 - (y - b) ** 2));
    if (z <= 0 || o.sinHueso) return null; const g = ruido(x / 16, y / 16, S + 60, 3); return { h: Math.sqrt(z) + g * 5, a: clamp(z / hr / 2.2), m: cr ? 'hueso' : 'huesoAsado', t: (g - .5) * .4 - (1 - s) * .26 + .03 };
  });
}
