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
const vapor = (x, xs, y, yMin, t, k = 1) => { xs.forEach((X, i) => { for (let j = 0; j < 24; j++) { const u = ((j + t * 3.9 + i * .37) % 24) / 24, r = 17 + u * 50; x.globalAlpha = k * .3 * Math.sin(PI * Math.min(1, u * 1.05)) * (1 - u * .35); const Y = lerp(y, yMin + r, u); x.drawImage(PUFF, X + Math.sin(u * 7 + i * 2 + t * .8) * (7 + u * 30) - r, Y - r, r * 2, r * 2); } }); x.globalAlpha = 1; };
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

const sm = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); }, ss = k => { k = clamp(k); return k * k * (3 - 2 * k); };
// ================= 2 · pintura con relieve: silueta hinchada + detalle dibujado (gris = altura) + color, con la luz de arriba a la izquierda =================
const ruido = (() => { const R = RNG(99), T = [...Array(4096)].map(() => R()), h = (i, j) => T[((i & 63) + (j & 63) * 64)]; const f = (x, y) => { const i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j, u = a * a * (3 - 2 * a), v = b * b * (3 - 2 * b); return lerp(lerp(h(i, j), h(i + 1, j), u), lerp(h(i, j + 1), h(i + 1, j + 1), u), v); }; return (x, y, o = 3) => { let s = 0, a = .5, n = 0; for (let k = 0; k < o; k++) { s += a * f(x, y); n += a; a *= .5; x = x * 2.03 + 11.3; y = y * 2.03 + 5.7; } return s / n; }; })();
// hincha una silueta (Uint8 alfa w×h): altura de almohada en px
function hincha(al, w, h, q = 5) {
  const W = Math.ceil(w / q) + 2, H = Math.ceil(h / q) + 2, m = new Float32Array(W * H), f = new Float32Array(W * H);
  for (let j = 1; j < H - 1; j++) for (let i = 1; i < W - 1; i++) { const X = Math.min(w - 1, (i - 1) * q + (q >> 1)), Y = Math.min(h - 1, (j - 1) * q + (q >> 1)); m[j * W + i] = al[(Y * w + X) * 4 + 3] > 120 ? 1 : 0; }
  const N = Math.min(260, 40 + (W + H)), om = 1.88; for (let n = 0; n < N; n++) for (let j = 1; j < H - 1; j++) for (let i = 1; i < W - 1; i++) { const k = j * W + i; if (m[k]) f[k] += om * ((f[k - 1] + f[k + 1] + f[k - W] + f[k + W] + 1) / 4 - f[k]); }
  for (let k = 0; k < f.length; k++) f[k] = Math.sqrt(Math.max(0, f[k]) * 4) * q;
  return (x, y) => { const a = clamp(x / q + .5, 0, W - 1.01), b = clamp(y / q + .5, 0, H - 1.01), i = Math.floor(a), j = Math.floor(b), u = a - i, v = b - j, k = j * W + i; return (f[k] * (1 - u) + f[k + 1] * u) * (1 - v) + (f[k + W] * (1 - u) + f[k + W + 1] * u) * v; };
}
// o: mask(x) rellena la silueta · base(x) silueta de la que sale el volumen (si es otra) · alb(x) color · det(x) detalle en grises (128 = neutro)
//    ad: altura del detalle · ap: aplasta el volumen · gr: grosor del canto · ru: [escala, altura] de rugosidad · br: brillo · pb: dureza del brillo · borde: color del contorno
function bulto(w, h, k, o) {
  const W = Math.ceil(w * k), H = Math.ceil(h * k), L = fn => { const x = cv(W, H); x.scale(k, k); fn(x); return x.getImageData(0, 0, W, H).data; };
  const M = L(o.mask), Bf = o.base ? L(o.base) : M, inf = hincha(Bf, W, H), C = L(o.alb), D = o.det ? (() => { const d = cv(W, H); d.scale(k, k); d.fillStyle = '#808080'; d.fillRect(0, 0, w, h); o.det(d); const y = cv(W, H); y.filter = `blur(${(o.sd ?? 1.1) * k}px)`; y.drawImage(d.canvas, 0, 0); return y.getImageData(0, 0, W, H).data; })() : null, G = o.gr ? L(x => { x.filter = `blur(${o.gr * k * .7}px)`; o.mask(x); }) : null;
  const suaviza = (f, r) => { const g = new Float32Array(W * H); for (let n = 0; n < 2; n++) { for (let j = 0; j < H; j++) { let a = 0; const o = j * W; for (let u = -r; u < W; u++) { if (u + r < W) a += f[o + u + r]; if (u - r - 1 >= 0) a -= f[o + u - r - 1]; if (u >= 0) g[o + u] = a / (2 * r + 1); } } for (let u = 0; u < W; u++) { let a = 0; for (let j = -r; j < H; j++) { if (j + r < H) a += g[(j + r) * W + u]; if (j - r - 1 >= 0) a -= g[(j - r - 1) * W + u]; if (j >= 0) f[j * W + u] = a / (2 * r + 1); } } } return f; };
  const F0 = new Float32Array(W * H), F1 = new Float32Array(W * H); for (let j = 0, i = 0; j < H; j++) for (let u = 0; u < W; u++, i++) { if (Bf[i * 4 + 3] > 40 || M[i * 4 + 3]) F0[i] = inf(u, j); if (D) F1[i] = D[i * 4] - 128; } suaviza(F0, 5); if (D) suaviza(F1, 1);
  const ht = new Float32Array(W * H), ap = o.ap ?? .8, ad = (o.ad ?? 8) * k, gr = (o.gr || 0) * k, [re, ra] = o.ru || [60, 0];
  for (let j = 0, i = 0; j < H; j++) for (let u = 0; u < W; u++, i++) if (M[i * 4 + 3]) ht[i] = F0[i] * ap + F1[i] / 128 * ad + (G ? G[i * 4 + 3] / 255 * gr : 0) + (ra ? ruido(u / k / re, j / k / re, 3) * ra * k : 0);
  const x = cv(W, H), im = x.createImageData(W, H), P = im.data, lx = -.52, ly = -.66, lz = .54, hl = Math.hypot(lx, ly, lz + 1), hx = lx / hl, hy = ly / hl, hz = (lz + 1) / hl, br = o.br ?? .5, pb = o.pb ?? 40, so = o.so || [92, 30, 22], sp = o.sp || [255, 250, 238];
  for (let j = 0, i = 0; j < H; j++) for (let u = 0; u < W; u++, i++) { const a = M[i * 4 + 3]; if (!a) continue; const q = i * 4;
    const g = (n, d) => n >= 0 && n < W * H && M[n * 4 + 3] ? ht[n] : ht[i]; let dx = (g(u < W - 1 ? i + 1 : i) - g(u ? i - 1 : i)) / 2, dy = (g(i + W) - g(i - W)) / 2; const n = Math.hypot(dx, dy, 1), nx = -dx / n, ny = -dy / n, nz = 1 / n;
    const d = nx * lx + ny * ly + nz * lz, l = clamp(d * .62 + .42), sh = l * l * (3 - 2 * l), s = Math.pow(Math.max(0, nx * hx + ny * hy + nz * hz), pb), s2 = clamp((s - .42) / .3), reb = Math.max(0, nx * .6 + ny * .5) * .16 * (o.reb ?? 1), oc = D ? clamp(.66 + (D[q] / 128) * .37, .5, 1.08) : 1;
    for (let c = 0; c < 3; c++) { const v = C[q + c], os = v * so[c] / 190; let r = lerp(os, v * 1.12, .12 + sh * .92) * oc; r += [255, 176, 110][c] * reb * .5; r += (sp[c] - r) * clamp(br * (s2 * s2 * (3 - 2 * s2) * .9 + s * .22)); P[q + c] = r; } P[q + 3] = a; }
  x.putImageData(im, 0, 0);
  if (o.borde) { x.scale(k, k); x.globalCompositeOperation = 'source-atop'; const m = cv(W, H); m.scale(k, k); o.mask(m); m.setTransform(1, 0, 0, 1, 0, 0); const inv = cv(W, H); inv.fillStyle = o.borde; inv.fillRect(0, 0, W, H); inv.globalCompositeOperation = 'destination-out'; inv.drawImage(m.canvas, 0, 0); x.setTransform(1, 0, 0, 1, 0, 0); x.filter = `blur(${(o.gb || 2.2) * k}px)`; x.drawImage(inv.canvas, 0, 0); x.drawImage(inv.canvas, 0, 0); x.filter = 'none'; }
  return x.canvas;
}
const sprite = (w, h, k, fn) => { const x = cv(Math.ceil(w * k), Math.ceil(h * k)); x.scale(k, k); fn(x); return { c: x.canvas, w, h }; };
const pega = (x, c, w, h) => x.drawImage(c, 0, 0, w, h);
