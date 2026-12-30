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
  frita: { r: RAMPA(['#7E2C06', '#C25F0C', '#E88F1E', '#FAB43A', '#FFD06A', '#FFE9AE']), g: .4, p: 22 },
  palida: { r: RAMPA(['#7C5210', '#B98A2C', '#DFB64E', '#F2D67C', '#FBEBAE', '#FFFAE0']), g: .5, p: 20 },
  cruda: { r: RAMPA(['#B98A34', '#E2BE66', '#F5DC94', '#FCECBC', '#FFF7DA', '#FFFEF4']), g: .6, p: 26 },
  miga: { r: RAMPA(['#C08A34', '#E6BE66', '#F6DB94', '#FCEBB8', '#FFF5D6', '#FFFBEC']), g: .12, p: 10 },
  piel: { r: RAMPA(['#5A2A0C', '#8A4A16', '#B26A24', '#CC8A3C', '#E2AC62', '#F6D6A0']), g: .3, p: 16 },
  pielCruda: { r: RAMPA(['#4A2C10', '#7E5426', '#AD8046', '#CFA66A', '#E8CB98', '#FBEBC8']), g: .3, p: 14 },
  salsa: { r: RAMPA(['#6A1204', '#A92707', '#D8420E', '#EE621C', '#F98B3A', '#FFC489']), g: 1, p: 46 },
  papel: { r: RAMPA(['#8792A6', '#AEB8C8', '#D2D9E3', '#EAEEF4', '#FAFBFD', '#FFFFFF']), g: 0, p: 10 },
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
