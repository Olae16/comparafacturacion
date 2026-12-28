// Suquet (n31, dibujo) — ilustración en canvas 2D con el motor de siempre. Luz única: arriba a la izquierda.
// Las piezas (rape, patata, cazuela, utensilios) se pintan una vez en lienzos aparte y se animan al vuelo.
const f1 = n => (+n).toFixed(1), TAU = Math.PI * 2, PI = Math.PI;
// en los subtítulos, las cifras van con número, igual que en los rótulos
const CIF = { cuatro: '4', ochocientos: '800', dos: '2', seiscientos: '600', veinte: '20', treinta: '30', cinco: '5' };
R.scenes.forEach(s => (s.words || []).forEach(w => { w.w = w.w.replace(/^[a-záéíóú]+/i, m => CIF[m.toLowerCase()] || m); }));
const azar = s => { let v = (s * 7919 + 13) % 2147483647 || 7; for (let i = 0; i < 4; i++) v = (v * 16807) % 2147483647; return (a = 0, b = 1) => { v = (v * 16807) % 2147483647; return a + (b - a) * (v - 1) / 2147483646; }; };
const lienzo = (w, h, k, fn) => { const c = document.createElement('canvas'); c.width = Math.ceil(w * k); c.height = Math.ceil(h * k); const x = c.getContext('2d'); x.scale(k, k); x.lineJoin = x.lineCap = 'round'; fn(x, w, h); c.W = w; c.H = h; return c; };
// pinta una pieza con el ancla (ax, ay) en fracción de su tamaño
const pon = (x, c, px, py, o = {}) => { x.save(); x.translate(px, py); if (o.r) x.rotate(o.r); x.scale((o.s || 1) * (o.sx || 1), (o.s || 1) * (o.sy || 1)); if (o.a != null) x.globalAlpha *= clamp(o.a); x.drawImage(c, -c.W * (o.ax ?? .5), -c.H * (o.ay ?? .5), c.W, c.H); x.restore(); };
const suave = (P, abierto) => { const q = new Path2D(), n = P.length, m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; if (abierto) { q.moveTo(...P[0]); for (let i = 1; i < n - 1; i++) q.quadraticCurveTo(...P[i], ...m(P[i], P[i + 1])); q.lineTo(...P[n - 1]); return q; } q.moveTo(...m(P[n - 1], P[0])); for (let i = 0; i < n; i++) q.quadraticCurveTo(...P[i], ...m(P[i], P[(i + 1) % n])); q.closePath(); return q; };
const poli = P => { const q = new Path2D(); P.forEach((p, i) => i ? q.lineTo(...p) : q.moveTo(...p)); q.closePath(); return q; };
const mancha = (cx, cy, rx, ry, n, irr, r) => suave([...Array(n)].map((_, i) => { const a = i / n * TAU, k = 1 + r(-irr, irr); return [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]; }));
const eli = (cx, cy, rx, ry, rot = 0, a = 0, b = TAU) => { const q = new Path2D(); q.ellipse(cx, cy, Math.max(.01, rx), Math.max(.01, ry), rot, a, b); return q; };
const gl = (x, x0, y0, x1, y1, ...st) => { const g = x.createLinearGradient(x0, y0, x1, y1); st.forEach(([o, c]) => g.addColorStop(o, c)); return g; };
const gr = (x, cx, cy, r0, r1, ...st) => { const g = x.createRadialGradient(cx, cy, r0, cx, cy, r1); st.forEach(([o, c]) => g.addColorStop(o, c)); return g; };
const dentro = (x, path, fn) => { x.save(); x.clip(path); fn(); x.restore(); };
const linea = (x, path, col, w) => { x.strokeStyle = col; x.lineWidth = w; x.stroke(path); };
const blur = (x, px, fn) => { x.save(); x.filter = `blur(${px}px)`; fn(); x.restore(); };
// volumen: sombra propia por abajo a la derecha y luz por arriba a la izquierda, siguiendo el contorno
const volumen = (x, path, o = {}) => dentro(x, path, () => { const w = o.w || 30; blur(x, w * .45, () => { x.translate(o.dx ?? w * .35, o.dy ?? w * .45); linea(x, path, o.s || 'rgba(120,50,20,.5)', w); }); blur(x, w * .3, () => { x.translate(-(o.dx ?? w * .35) * 1.1 + w * .55, -(o.dy ?? w * .45) + w * .6); }); if (o.l) blur(x, w * .28, () => { x.translate(w * .22, w * .25); linea(x, path, o.l, w * .42); x.globalCompositeOperation = 'source-over'; }); });
const brillo = (x, cx, cy, rx, ry, rot, a = .9, b = 2) => blur(x, b, () => { x.fillStyle = `rgba(255,255,255,${a})`; x.fill(eli(cx, cy, rx, ry, rot)); });
const mezcla = (a, b, k) => hexMix(a, b, clamp(k));

// ---------- PEREJIL, MIGAS DE PICADA ----------
const HOJA = [1, 2, 3, 4].map(s => lienzo(46, 40, 2.4, x => { const r = azar(s + 50), P = []; for (let i = 0; i < 16; i++) { const a = i / 16 * TAU, k = (i % 2 ? .62 : 1) * r(.8, 1.05); P.push([23 + Math.cos(a) * 19 * k, 20 + Math.sin(a) * (s % 2 ? 12 : 15) * k]); } const q = suave(P); x.fillStyle = gl(x, 5, 3, 38, 36, [0, '#7CC63F'], [.5, '#3F9A2C'], [1, '#1F6A22']); x.fill(q); linea(x, q, '#1C5A1E', 1.6); linea(x, suave([[7, 25], [22, 20], [39, 14]], 1), 'rgba(214,245,150,.75)', 1.6); }));
const perejil = (x, px, py, s, rot, i = 0) => pon(x, HOJA[Math.abs(i) % 4], px, py, { s, r: rot });

// ---------- RAPE: el lomo, hecho de lascas gruesas ----------
// Cada lasca es un bloque en tres cuartos: cara de delante (nacarada, curva), lomo de arriba y, a la derecha, la cara por la que se separa.
const TONO = { hecho: { f: ['#FFFFFC', '#FCF4E7', '#EFCDA4', '#E0904E'], t: ['#FFFFFF', '#FFF9EE'], d: ['#FBE9D2', '#E9BE96', '#C97C46'], b: '#A5693C', g: '190,124,78', cal: 1 }, crudo: { f: ['#FFFEFC', '#FAF0EC', '#EFD9D3', '#D9B5AD'], t: ['#FFFFFF', '#FBF2EE'], d: ['#F7E6E1', '#E9CCC5', '#CDA097'], b: '#94706A', g: '186,136,128', cal: 0 } };
const lasca = (seed, w, h, dx, dy, tipo = 'hecho', o = {}) => lienzo(w + dx + 60, h + dy + 50, o.k || 3, x => { const C = TONO[tipo], r = azar(seed), X0 = 30, YB = h + dy + 25, YT = YB - h, cv = o.cv ?? 15, j = o.j ?? 2.2, N = 7;
  const L = [], D = []; for (let i = 0; i <= N; i++) { const v = i / N, e = 7 * Math.pow(v, 6) + 4 * Math.pow(1 - v, 5); L.push([X0 - cv * Math.sin(PI * v) + e + r(-1, 1), lerp(YT, YB, v)]); D.push([X0 + w - cv * Math.sin(PI * v) - e + r(-j, j), lerp(YT, YB, v) + (i === N ? -2 : 0)]); }
  const al = [L[0][0] + dx, L[0][1] - dy], ar = [D[0][0] + dx, D[0][1] - dy];
  // cara de separación (derecha), en sombra cálida y con la fibra tumbada
  const E = D.map(([a, b], i) => [a + dx * (1 - .10 * Math.pow(i / N, 3)) + r(-j, j), b - dy * (1 - .12 * i / N) + r(-1, 1)]), sep = suave([...D, ...E.slice().reverse()]);
  x.fillStyle = gl(x, 0, YT - dy, dx, YB, [0, C.d[0]], [.5, C.d[1]], [1, C.d[2]]); x.fill(sep); dentro(x, sep, () => { for (let i = 0; i < 13; i++) { const v = (i + r(.2, .8)) / 13, k = v * N, i0 = Math.min(N - 1, Math.floor(k)), g = k - i0, p = [lerp(D[i0][0], D[i0 + 1][0], g), lerp(D[i0][1], D[i0 + 1][1], g)], q = [lerp(E[i0][0], E[i0 + 1][0], g), lerp(E[i0][1], E[i0 + 1][1], g)]; linea(x, suave([p, [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2 + 5], q], 1), i % 2 ? `rgba(${C.g},.42)` : 'rgba(255,255,255,.62)', r(1.4, 2.8)); } }); linea(x, sep, C.b, 2);
  // lomo de arriba
  const m = 5, bor = [...Array(m + 1)].map((_, i) => [lerp(al[0], ar[0], i / m), lerp(al[1], ar[1], i / m) + r(-4, 4) - 9 * Math.sin(PI * i / m) + 5]), arr = suave([[L[0][0] + 2, L[0][1] + 8], ...bor, [D[0][0], D[0][1] + 8], [(L[0][0] + D[0][0]) / 2, L[0][1] + 14]]);
  x.fillStyle = gl(x, X0, YT - dy, X0 + w, YT + 10, [0, C.t[0]], [1, C.t[1]]); x.fill(arr); linea(x, arr, C.b, 2.2);
  // cara de delante
  const fr = suave([...L.slice().reverse(), [(L[0][0] + D[0][0]) / 2, YT - 7], ...D, [(L[N][0] + D[N][0]) / 2, YB + 6]]); x.fillStyle = gl(x, X0, YT, X0 + w * .5, YB + 4, [0, C.f[0]], [.45, C.f[1]], [.8, C.f[2]], [1, C.f[3]]); x.fill(fr); linea(x, fr, C.b, 2);
  // el canto entre las dos caras es redondo: se borra la raya
  const todo = new Path2D(); todo.addPath(arr); todo.addPath(fr); x.save(); x.clip(todo, 'nonzero'); (() => { blur(x, 3.4, () => { x.fillStyle = C.t[0]; x.fill(poli([[L[0][0] + 7, YT + 8], [L[0][0] + 15, YT - 13], [D[0][0] + 1, YT - 13], [D[0][0] - 7, YT + 8]])); }); })(); x.restore();
  dentro(x, fr, () => { x.fillStyle = gl(x, X0 + w - cv, 0, X0 + w * .35, 0, [0, `rgba(${C.g},.40)`], [.5, `rgba(${C.g},.10)`], [1, `rgba(${C.g},0)`]); x.fillRect(0, YT + 6, w + 90, h + 20);
    for (let i = 0; i < 9; i++) { const u = (i + r(.2, .8)) / 9, a = r(.12, .45), e = a + r(.2, .45), Q = [...Array(5)].map((_, q) => { const v = lerp(a, e, q / 4); return [X0 + w * u - cv * Math.sin(PI * v) + r(-.8, .8), lerp(YT, YB, v)]; }); linea(x, suave(Q, 1), i % 2 ? `rgba(${C.g},.22)` : 'rgba(255,255,255,.7)', r(1, 2)); }
    for (const u of [.36, .66]) { if (w < 40) break; const Q = [...Array(7)].map((_, q) => { const v = lerp(.05, .93, q / 6); return [X0 + w * u + 4 * v - cv * 1.1 * Math.sin(PI * v) + r(-1.2, 1.2), lerp(YT, YB, v)]; }); linea(x, suave(Q, 1), `rgba(${C.g},.50)`, 1.8); x.save(); x.translate(2.6, 0); linea(x, suave(Q, 1), 'rgba(255,255,255,.95)', 2.4); x.restore(); }
    blur(x, 2, () => linea(x, suave(L.map(([a, b]) => [a + 7, b]).slice(1, 6), 1), 'rgba(255,255,255,.95)', 6));   // filo de luz
    if (C.cal) blur(x, 4, () => { x.fillStyle = 'rgba(240,126,34,.46)'; x.fill(mancha(X0 + w * r(.2, .8), YB - h * .04, w * .7, h * r(.12, .22), 9, .3, r)); }); });
  if (w > 40) brillo(x, X0 + w * .30 + dx * .3, YT - dy * .36, w * .17, dy * .10, -.12, .98, 1.4); brillo(x, X0 + w * .22 - cv * .6, YT + h * .30, w * .06, h * .11, .08, .98, 1.3); if (w > 40) brillo(x, X0 + w * .32 - cv * .8, YT + h * .47, w * .035, h * .035, 0, .9, 1);
  if (C.cal) dentro(x, arr, () => blur(x, 5, () => { x.fillStyle = `rgba(236,150,72,${r(.16, .34).toFixed(2)})`; x.fill(mancha(X0 + w * r(.2, 1) + dx * .6, YT - dy * r(.5, .95), w * r(.2, .5), dy * r(.1, .24), 8, .4, r)); }));
});
const SEG = [[51, 70, 96], [52, 76, 138], [53, 92, 162], [54, 104, 170], [55, 74, 150], [56, 78, 112]].map(([s, w, h]) => ({ c: lasca(s, w, h, 40, 64), w, h }));
const FIN = [lasca(61, 26, 128, 30, 50, 'hecho', { cv: 12, j: 3 }), lasca(62, 24, 142, 30, 50, 'hecho', { cv: 12, j: 3 })];
// ab (0-1) dobla el lomo y separa las lascas por arriba. Base en (0,0); unos 480 de ancho cerrado
const lomo = (x, ab, t = 0) => { const tot = SEG.reduce((a, s) => a + s.w - 7, 0); let X = -tot / 2 - 20; const hue = [0, .02, .12, 2.7, .8, .06];
  let ac = 0; const gs = SEG.map((_, i) => { ac += (hue[i] || 0) * 30 * ab; return ac; }), g0 = ac / 2;
  SEG.forEach((S, i) => { const px = X + S.w / 2 + gs[i] - g0, u = (i - 2.5) / 2.5; X += S.w - 7; if (i === 3 && ab > .3) FIN.forEach((f, j) => { x.save(); x.translate(px - S.w / 2 - 34 * ab + j * 19 * ab, 6 - j * 2); x.rotate((j ? .10 : -.07) * ab + .006 * Math.sin(t * 2 + j)); x.globalAlpha *= clamp((ab - .3) * 6); x.drawImage(f, -14 - 30, -[128, 142][j] - 50 - 25, f.W, f.H); x.restore(); }); x.save(); x.translate(px, 10 * u * u * -1.6 + 6); x.rotate(u * (.05 + .17 * ab) + .004 * Math.sin(t * 2.3 + i)); 
    if (i) blur(x, 7, () => { x.fillStyle = `rgba(150,74,30,${(.30 + .28 * ab).toFixed(2)})`; x.fill(eli(-S.w * .44, -S.h * .52, 13 + 10 * ab, S.h * .5)); });
    x.drawImage(S.c, -S.w / 2 - 30, -S.h - 64 - 25, S.c.W, S.c.H); if (i === 1) perejil(x, 6, -S.h - 24, .6, .4, 1); if (i === 2) x.drawImage(SALSA, -96, -S.h - 66, 176, 190); if (i === 4) { perejil(x, 14, -S.h - 30, .7, 1.2, 3); } if (i === 3) perejil(x, 26, -S.h - 34, .55, 2.4, 0); x.restore(); }); };
// un hilo de salsa con picada que resbala por el lomo
const SALSA = lienzo(230, 230, 3, x => { const r = azar(91), q = suave([[22, 70], [52, 50], [58, 26], [104, 20], [128, 6], [176, 16], [212, 14], [206, 44], [186, 62], [176, 84], [178, 118], [169, 132], [160, 116], [158, 88], [142, 78], [126, 92], [127, 168], [117, 190], [107, 170], [106, 98], [90, 82], [70, 86], [66, 106], [57, 116], [49, 102], [44, 86]]);
  x.save(); x.translate(3, 5); x.fillStyle = 'rgba(150,60,14,.35)'; x.fill(q); x.restore(); x.fillStyle = gl(x, 20, 10, 170, 200, [0, 'rgba(255,184,74,.94)'], [.5, 'rgba(243,132,34,.95)'], [1, 'rgba(212,86,14,.96)']); x.fill(q);
  dentro(x, q, () => { blur(x, 3, () => { x.translate(4, 5); linea(x, q, 'rgba(255,232,160,.8)', 6); }); for (let i = 0; i < 46; i++) { const px = r(20, 210), py = r(16, 90); x.fillStyle = ['#FFE3A6', '#D9963F', '#B9661C', '#5EA536'][i % 4]; x.fill(eli(px, py, r(3, 6), r(2, 4), r(0, 3))); linea(x, eli(px, py + 1, 4, 3, 0, .3, 2.6), 'rgba(120,46,6,.45)', 1.2); } });
  linea(x, q, '#B8500F', 1.8); brillo(x, 92, 36, 22, 4, -.2, .9, 1.4); brillo(x, 170, 28, 14, 3, -.1, .8, 1.4); brillo(x, 117, 168, 3.4, 11, 0, .95, 1); brillo(x, 169, 114, 3, 8, 0, .9, 1); brillo(x, 57, 98, 2.6, 6, 0, .9, 1); });
// trozo de la cazuela: tres o cuatro lascas aún juntas
const taco = (seed, W, H, tipo = 'hecho') => { const n = 3 - (seed % 3 === 0), r = azar(seed), w = W / n, ls = [...Array(n)].map((_, i) => { const u = Math.abs((i + .5) / n - .5) * 2, h = H * (1 - .34 * u * u) * r(.96, 1.04); return { c: lasca(seed * 10 + i, w + 6, h, 30, 46, tipo, { cv: 9, k: 2.6, j: 1.4 }), h }; });
  return lienzo(W + 70, H + 90, 2.6, x => ls.forEach((L, i) => { const u = ((i + .5) / n - .5) * 2, px = 30 + w * i; x.save(); x.translate(px + w / 2, H + 74 - 7 * u * u); x.rotate(u * .07); x.drawImage(L.c, -w / 2 - 3 - 30, -L.h - 46 - 25, L.c.W, L.c.H); x.restore(); })); };
const TACOS = [[31, 158, 92], [32, 146, 86], [33, 168, 96], [34, 150, 84], [35, 160, 94], [36, 142, 82], [37, 164, 90]].map(a => ({ h: taco(...a, 'hecho'), c: taco(...a, 'crudo') }));

// ---------- PATATA CHASCADA: caras rotas, con grano ----------
const patata = (seed, W, H, alto, o = {}) => lienzo(W + 30, H + alto + 30, 2.6, x => { const r = azar(seed), cx = W / 2 + 15, cy = H / 2 + 13, n = 5 + seed % 3, A = [...Array(n)].map((_, i) => (i + r(-.34, .34)) / n * TAU + r(0, .3)), roto = (a, b, m = 5, j = 3) => { const L = [a]; for (let i = 1; i < m; i++) L.push([lerp(a[0], b[0], i / m) + r(-j, j), lerp(a[1], b[1], i / m) + r(-j, j)]); return L; };
  const T = A.map(a => [cx + Math.cos(a) * W * .5 * r(.86, 1.06), cy + Math.sin(a) * H * .5 * r(.78, 1.12)]), B = T.map(p => [cx + (p[0] - cx) * .92 + r(-3, 3), p[1] + alto * r(.8, 1.08)]);
  const top = poli(T.flatMap((p, i) => roto(p, T[(i + 1) % n])));
  for (let i = 0; i < n; i++) { const j = (i + 1) % n, m = (T[i][1] + T[j][1]) / 2; if ((T[i][0] - T[j][0]) < 4) continue; const q = poli([...roto(T[i], T[j]), ...roto(T[j], B[j], 3), ...roto(B[j], B[i]), ...roto(B[i], T[i], 3)]), u = clamp(((T[i][0] + T[j][0]) / 2 - cx) / W + .5); x.fillStyle = gl(x, 0, m, 0, m + alto, [0, mezcla('#F0C04C', '#C98A22', u)], [1, mezcla('#D6912B', '#A25A12', u)]); x.fill(q); linea(x, q, '#935410', 1.8); dentro(x, q, () => { for (let k = 0; k < 12; k++) { x.fillStyle = k % 2 ? 'rgba(255,232,150,.4)' : 'rgba(140,76,14,.20)'; x.fill(eli(r(T[j][0], T[i][0]), m + r(0, alto), r(1, 2.6), r(.8, 1.8))); } }); }
  x.fillStyle = gl(x, cx - W * .4, cy - H * .5, cx + W * .4, cy + H * .5, [0, '#FFF3B4'], [.45, '#FBDD78'], [1, '#EBB23E']); x.fill(top);
  dentro(x, top, () => { for (let k = 0; k < 34; k++) { x.fillStyle = k % 2 ? 'rgba(255,253,224,.7)' : 'rgba(206,138,32,.26)'; x.fill(eli(cx + r(-W / 2, W / 2), cy + r(-H / 2, H / 2), r(1, 3), r(.8, 2))); } const Q = roto([cx - W * .4, cy + r(-5, 9)], [cx + W * .42, cy + r(-9, 7)], 7, 6); linea(x, suave(Q, 1), 'rgba(196,124,24,.55)', 3); x.save(); x.translate(-1, -3); linea(x, suave(Q, 1), 'rgba(255,255,236,.85)', 2.4); x.restore(); blur(x, 3, () => { x.translate(3, 4); linea(x, top, 'rgba(255,255,235,.9)', 6); }); brillo(x, cx - W * .2, cy - H * .2, W * .11, H * .06, -.3, .85, 1.8); });
  linea(x, top, '#A8661A', 2);
});
const PATS = [[41, 134, 84, 30], [42, 146, 74, 26], [43, 112, 86, 34], [44, 138, 92, 26], [45, 124, 70, 32], [46, 150, 88, 28], [47, 108, 66, 28], [48, 130, 78, 30]].map(a => patata(...a));
