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
const huso = (x, P, k = 1, dx = 0, dy = 0) => { const A = [], B = []; P.forEach((q, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l, w = q[2] * k; A.push([q[0] + nx * w + dx, q[1] + ny * w + dy]); B.unshift([q[0] - nx * w + dx, q[1] - ny * w + dy]); }); suave(x, [...A, ...B]); };
const gris = v => { const c = Math.round(clamp(v, 0, 255)); return `rgb(${c},${c},${c})`; };
function jugo(x, R, w, h, n = 16) { con(x, () => { x.filter = 'blur(16px)'; for (let i = 0; i < n; i++) { x.fillStyle = i % 3 === 0 ? 'rgba(128,44,24,.4)' : i % 3 === 1 ? 'rgba(255,206,160,.34)' : 'rgba(226,112,48,.3)'; elip(x, R() * w, R() * h, 24 + R() * 56, 12 + R() * 24, (R() - .5) * .5); x.fill(); } }); }
