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

// ---------- RAPE: pieza redondeada, partida en lascas curvas y húmedas ----------
// Cada lasca es una hoja gruesa y blanda: sube desde el caldo, se curva hacia la izquierda y se vence hacia atrás. No hay caras planas ni aristas.
const TONO = { hecho: { f: ['#FFFEFA', '#FFF8EC', '#FBE8D3', '#F2C090', '#E1883A'], d: ['#F0CDB4', '#D79C78', '#B96A3A'], b: '#A8663F', g: '208,136,92', som: '210,128,84', per: '222,226,222', cal: 1 },
  crudo: { f: ['#FFF9F6', '#FDECE7', '#F8D8D1', '#EFBFB8', '#E0A29C'], d: ['#F2C2B8', '#DD9C92', '#BE776F'], b: '#A8635C', g: '214,134,126', som: '208,122,118', per: '240,226,234', cal: 0 } };
// base de la lasca en (c.bx, c.by). o.ini / o.fin: extremos redondos de la pieza; o.dir = -1: curvada al otro lado
const lasca = (seed, w, h, tipo = 'hecho', o = {}) => { const M = 56, W = w + 2 * M + 40, H = h + 2 * M; const c = lienzo(W, H, o.k || 3, x => { const C = TONO[tipo], r = azar(seed), N = 9, dir = o.dir || 1, bul = o.bul ?? h * .09, lean = o.lean ?? h * .09, X0 = M + 14, YB = H - M, YT = M;
  const mir = X => dir > 0 ? X : W - X, eje = v => lean * Math.pow(1 - v, 1.7) - bul * Math.sin(PI * Math.pow(v, .85));
  const f1 = r(0, 6), f2 = r(0, 6), on = v => (2.4 * Math.sin(v * 7 + f1) + 1.5 * Math.sin(v * 16 + f2)) * Math.min(1, w / 60), L = [], D = [];
  for (let i = 0; i <= N; i++) { const v = i / N, cap = Math.pow(1 - v, 7), pie = Math.pow(v, 7); L.push([mir(X0 + eje(v) + on(v) + cap * w * .07 + pie * w * .12 - (o.ini ? w * .20 * Math.sin(PI * v) - w * .16 * cap - w * .16 * pie : 0)), lerp(YT, YB, v) + cap * h * .07]); D.push([mir(X0 + w + eje(v) + on(v + .4) - cap * w * .06 - pie * w * .12 + (o.fin ? w * .30 * Math.sin(PI * Math.pow(v, .8)) + bul * .9 * Math.sin(PI * v) - w * .16 * cap - w * .12 * pie : 0)), lerp(YT, YB, v) + cap * h * (o.fin ? .14 : .05)]); }
  const en = (u, v) => { const k = clamp(v) * N, i = Math.min(N - 1, Math.floor(k)), g = k - i; return [lerp(lerp(L[i][0], L[i + 1][0], g), lerp(D[i][0], D[i + 1][0], g), u), lerp(lerp(L[i][1], L[i + 1][1], g), lerp(D[i][1], D[i + 1][1], g), u)]; }, tira = (u, a, b, n = 7, j = 0) => suave([...Array(n)].map((_, i) => { const q = en(u, lerp(a, b, i / (n - 1))); return [q[0] + r(-j, j), q[1]]; }), 1);
  const cap = [.12, .36, .62, .87].map(u => { const q = en(u, 0); return [q[0], q[1] - h * .05 - r(0, h * .035)]; }), bajo = [.75, .4].map(u => { const q = en(u, 1); return [q[0], q[1] + r(2, 7)]; });
  // cara interior, la que se ve cuando la lasca se separa: rosada, mojada, con la fibra a la vista
  if (!o.fin) { const g = w * .26 + 8, E = D.map(([a, b], i) => { const v = i / N; return [a + dir * g * Math.pow(Math.sin(PI * clamp(.12 + v * .8)), .7), b + 7 * (1 - v)]; }), q = suave([...D, ...E.reverse()]); x.fillStyle = gl(x, 0, YT, 0, YB, [0, C.d[0]], [.55, C.d[1]], [1, C.d[2]]); x.fill(q); dentro(x, q, () => { for (let i = 0; i < 17; i++) { const v = r(.03, .97), a = en(1, v), b = [a[0] + dir * g, a[1] + r(4, 11)]; linea(x, suave([a, [(a[0] + b[0]) / 2, a[1] + r(5, 9)], b], 1), i % 2 ? `rgba(${C.g},.45)` : 'rgba(255,244,232,.55)', r(1, 2.4)); } blur(x, 3, () => linea(x, suave(D, 1), `rgba(${C.som},.6)`, 9)); }); linea(x, q, C.b, 1.4); }
  const q = suave([...L.slice().reverse(), ...cap, ...D, ...bajo]);
  x.fillStyle = gl(x, X0 + w * .3, YT, X0 + w * .62, YB, [0, C.f[0]], [.34, C.f[1]], [.64, C.f[2]], [.87, C.f[3]], [1, C.f[4]]); x.fill(q);
  dentro(x, q, () => {
    // redondez: sombra rosada hacia la derecha y por abajo, luz en la cresta
    const izq = dir > 0 ? 0 : 1, der = 1 - izq;
    blur(x, w * .11, () => { linea(x, tira(der, 0, 1), `rgba(${C.som},.50)`, w * .32); }); blur(x, w * .05, () => linea(x, tira(der, .02, 1), `rgba(${C.som},.50)`, w * .12));
    if (o.ini && dir > 0 || o.fin && dir < 0) blur(x, 7, () => linea(x, tira(izq, .35, 1), `rgba(${C.som},.34)`, w * .2));
    blur(x, 7, () => { x.fillStyle = `rgba(${C.per},.42)`; for (let i = 0; i < 2; i++) { const e = en(r(.3, .8), r(.2, .6)); x.fill(eli(...e, w * r(.10, .2), h * r(.07, .15), .2)); } x.fillStyle = `rgba(${C.g},.22)`; for (let i = 0; i < 3; i++) { const e = en(r(.15, .85), r(.12, .75)); x.fill(eli(...e, w * r(.12, .26), h * r(.05, .12), -.4)); } });
    // fibra: hilos finos que siguen la curva
    for (let i = 0; i < Math.round(w * .42); i++) { const a = r(.02, .75), e = a + r(.12, .4); linea(x, tira(r(.06, .95), a, Math.min(e, .98), 5, .6), i % 5 < 2 ? `rgba(${C.g},${r(.14, .32).toFixed(2)})` : `rgba(255,255,255,${r(.25, .6).toFixed(2)})`, r(.8, 2)); }
    // costuras a medias: la lasca empieza a partirse
    (o.cost || (w > 58 ? [[r(.5, .66), 0, r(.4, .62)]] : [])).forEach(([u, a, b]) => { const s = tira(u, a, b, 7, 1.2); blur(x, 3, () => linea(x, s, `rgba(${C.som},.55)`, 8)); linea(x, s, `rgba(${C.g},.85)`, 1.9); x.save(); x.translate(2.6, .8); linea(x, s, 'rgba(255,252,244,.9)', 2.2); x.restore(); });
    if (C.cal) { blur(x, h * .035, () => { x.fillStyle = 'rgba(236,122,34,.55)'; x.fill(mancha(en(.5, 1)[0], YB + h * .01, w * .8, h * r(.10, .17), 10, .3, r)); }); blur(x, 3, () => { linea(x, tira(der - (der - .5) * .16, r(.4, .55), 1), 'rgba(232,124,40,.42)', w * .09); }); }
    if (C.cal) for (let i = 0; i < 4; i++) { const uu = r(.10, .92), v0 = r(.34, .72); blur(x, 2.4, () => linea(x, tira(uu, v0, .98), `rgba(240,140,52,${r(.26, .48).toFixed(2)})`, w * r(.04, .11))); }
    blur(x, 2.2, () => linea(x, tira(izq + (izq ? -.09 : .09), .10, .74), 'rgba(255,255,255,.92)', w * .06));
  });
  linea(x, q, `rgba(${C.som},.75)`, 1.3); linea(x, suave([L[2], L[1], L[0], ...cap, D[0], D[1]], 1), C.b, 2); if (o.ini || o.fin) linea(x, suave(o.ini ? L : D, 1), C.b, 2);
  // brillo mojado, con la forma de la lasca
  const u0 = dir > 0 ? .30 : .66; blur(x, 1.3, () => { linea(x, tira(u0, .07, .22, 5), 'rgba(255,255,255,.97)', w * .10); linea(x, tira(u0 - .03, .28, .33, 4), 'rgba(255,255,255,.92)', w * .06); if (w > 50) linea(x, tira(u0 + .26, .05, .11, 4), 'rgba(255,255,255,.8)', w * .05); if (!C.cal) linea(x, tira(u0 + .1, .44, .56, 4), 'rgba(255,255,255,.75)', w * .05); });
  }); c.bx = dir2(o.dir, W, w, M); c.by = H - M; return c; };
function dir2(d, W, w, M) { return (d || 1) > 0 ? M + 14 + w / 2 : W - (M + 14 + w / 2); }
const SEG = [[51, 74, 128, { ini: 1 }], [52, 104, 176, { cost: [[.46, 0, .78]] }], [53, 122, 202, { cost: [[.64, 0, .5], [.30, .5, 1]] }], [54, 128, 206, { cost: [[.40, 0, .66], [.72, 0, .34], [.68, .62, 1]] }], [55, 66, 184], [57, 92, 146, { fin: 1 }]].map(([s, w, h, o]) => ({ c: lasca(s, w, h, 'hecho', o), w, h }));
const FIN = [lasca(61, 34, 158, 'hecho', { bul: 18 }), lasca(62, 30, 172, 'hecho', { bul: 14 })];
const hoja = (x, c) => x.drawImage(c, -c.bx, -c.by, c.W, c.H);
// ab (0-1) dobla el lomo y separa las lascas por arriba. Base en (0,0); unos 460 de ancho cerrado
const lomo = (x, ab, t = 0) => { const sol = 22, tot = SEG.reduce((a, s) => a + s.w - sol, 0); let X = -tot / 2 - 4; const hue = [0, .10, .30, 2.2, .62, .30];
  let ac = 0; const gs = SEG.map((_, i) => { ac += (hue[i] || 0) * 30 * ab; return ac; }), g0 = ac / 2;
  SEG.forEach((S, i) => { const px = X + S.w / 2 + gs[i] - g0, u = (i - 2.5) / 2.5; X += S.w - sol;
    if (i === 3 && ab > .3) FIN.forEach((f, j) => { x.save(); x.translate(px - S.w / 2 - 38 * ab + j * 21 * ab, 4 - j * 2); x.rotate((j ? .10 : -.05) * ab + .006 * Math.sin(t * 2 + j)); x.globalAlpha *= clamp((ab - .3) * 6); hoja(x, f); x.restore(); });
    x.save(); x.translate(px, -8 * u * u + 6); x.rotate(u * (.05 + .15 * ab) + .004 * Math.sin(t * 2.3 + i));
    if (i) blur(x, 7, () => { x.fillStyle = `rgba(158,74,38,${(.16 + .32 * ab).toFixed(2)})`; x.fill(eli(-S.w * .46 - 8, -S.h * .44, 12 + 9 * ab, S.h * .42)); });
    hoja(x, S.c); if (i === 1) perejil(x, 6, -S.h * .80, .5, .4, 1); if (i === 2) x.drawImage(SALSA, -104, -S.h - 30, 190, 205); if (i === 4) perejil(x, 8, -S.h * .84, .55, 1.2, 3); if (i === 3) { perejil(x, 16, -S.h * .9, .45, 2.4, 0); perejil(x, -14, -S.h * .55, .38, .9, 2); } x.restore(); }); };
// un hilo de salsa con picada que resbala por el lomo
const SALSA = lienzo(230, 230, 3, x => { const r = azar(91), q = suave([[22, 70], [52, 50], [58, 26], [104, 20], [128, 6], [176, 16], [212, 14], [206, 44], [186, 62], [176, 84], [178, 118], [169, 132], [160, 116], [158, 88], [142, 78], [126, 92], [127, 168], [117, 190], [107, 170], [106, 98], [90, 82], [70, 86], [66, 106], [57, 116], [49, 102], [44, 86]]);
  x.save(); x.translate(3, 5); x.fillStyle = 'rgba(150,60,14,.35)'; x.fill(q); x.restore(); x.fillStyle = gl(x, 20, 10, 170, 200, [0, 'rgba(255,184,74,.94)'], [.5, 'rgba(243,132,34,.95)'], [1, 'rgba(212,86,14,.96)']); x.fill(q);
  dentro(x, q, () => { blur(x, 3, () => { x.translate(4, 5); linea(x, q, 'rgba(255,232,160,.8)', 6); }); for (let i = 0; i < 46; i++) { const px = r(20, 210), py = r(16, 90); x.fillStyle = ['#FFE3A6', '#D9963F', '#B9661C', '#5EA536'][i % 4]; x.fill(eli(px, py, r(3, 6), r(2, 4), r(0, 3))); linea(x, eli(px, py + 1, 4, 3, 0, .3, 2.6), 'rgba(120,46,6,.45)', 1.2); } });
  linea(x, q, '#B8500F', 1.8); brillo(x, 92, 36, 22, 4, -.2, .9, 1.4); brillo(x, 170, 28, 14, 3, -.1, .8, 1.4); brillo(x, 117, 168, 3.4, 11, 0, .95, 1); brillo(x, 169, 114, 3, 8, 0, .9, 1); brillo(x, 57, 98, 2.6, 6, 0, .9, 1); });
// trozo de la cazuela: medallones de dos a cuatro lascas; cada uno con su ancho, su alto, su giro y su lado abierto
const TAC = [ // semilla, ancho, alto, reparto de lascas, separación por lasca, sentido, vencimiento, salsa [x, y, tamaño, giro]
  [31, 176, 104, [.30, .44, .26], [0, 0, 12], 1, .10, [34, 58, 104, .06]], [32, 138, 90, [.64, .36], [0, 8], -1, .13, 0], [33, 188, 98, [.20, .30, .32, .18], [0, 12, 0, 0], 1, .06, 0], [34, 150, 112, [.42, .58], [0, 5], 1, .15, 0],
  [35, 172, 92, [.44, .22, .34], [0, 0, 14], -1, .09, [58, 58, 92, -.14]], [36, 128, 84, [.36, .64], [0, 3], 1, .05, 0], [37, 166, 108, [.24, .50, .26], [0, 7, 0], -1, .12, 0]], MG = 75;
const taco = ([seed, W, H, rep, sep, dir, len, sal], tipo) => { const n = rep.length, r = azar(seed); let a = 0; const ls = rep.map((q, i) => { const w = W * q + (n > 1 ? 18 : 0), m = (a + q / 2) * 2 - 1, h = H * (n > 1 ? 1.08 - .20 * m * m : 1.06) * r(.95, 1.05), X = MG + W * (a + q / 2) + sep.slice(0, i + 1).reduce((p, c) => p + c, 0) - sep.reduce((p, c) => p + c, 0) / 2; a += q;
    return { X, m, h, w, c: lasca(seed * 10 + i, w, h, tipo, { k: 2.6, dir, lean: h * len, bul: h * r(.07, .13), ini: i === 0, fin: i === n - 1, ...(n === 1 ? { cost: [[.36, 0, .66], [.68, 0, .8]] } : {}) }) }; }), ord = dir > 0 ? ls : ls.map((l, i) => { return l; });
  if (dir < 0) { // curvado al otro lado: el principio de la pieza queda a la derecha
    ls.forEach(l => { l.X = W + 2 * MG - l.X; }); }
  const c = lienzo(W + 2 * MG, H + 90, 2.6, x => { ord.forEach((L, i) => { x.save(); x.translate(L.X, H + 74 - 6 * L.m * L.m); x.rotate(dir * L.m * .08); if (i) blur(x, 5, () => { x.fillStyle = 'rgba(158,74,38,.34)'; x.fill(eli(-dir * (L.w * .46 + 4), -L.h * .45, 8, L.h * .40)); }); hoja(x, L.c); x.restore(); });
    if (sal && tipo === 'hecho') { x.save(); x.translate(MG + sal[0], sal[1]); x.rotate(sal[3]); x.drawImage(SALSA, 0, 0, sal[2], sal[2] * .86); x.restore(); } }); c.pez = W; return c; };
const TACOS = TAC.map(a => ({ h: taco(a, 'hecho'), c: taco(a, 'crudo') }));

// ---------- PATATA CHASCADA: rotura harinosa, cantos blandos y deshechos ----------
const patata = (seed, W, H, alto) => lienzo(W + 30, H + alto + 30, 2.6, x => { const r = azar(seed), cx = W / 2 + 15, cy = H / 2 + 13, m = 5 + seed % 2, A = [...Array(m)].map((_, i) => { const a = (i + r(-.28, .28)) / m * TAU + seed; return [cx + Math.cos(a) * W * .5 * r(.84, 1.0), cy + Math.sin(a) * H * .5 * r(.84, 1.08)]; });
  const T = A.flatMap((a, i) => { const b = A[(i + 1) % m]; return [.06, .3, .52, .74, .94].map(k => [Math.max(5, Math.min(W + 25, lerp(a[0], b[0], k) + r(-3.4, 3.4))), lerp(a[1], b[1], k) + r(-3, 3)]); }), top = suave(T), n = T.length;
  const xs = T.map(p => p[0]), x0 = Math.min(...xs), x1 = Math.max(...xs), ab = T.filter(p => p[1] > cy - H * .12).sort((a, b) => b[0] - a[0]), cuerpo = suave([[x1 - 1, ab[0][1] - 4], ...ab.map(p => [cx + (p[0] - cx) * .92 + r(-2, 2), p[1] + alto * r(.95, 1.03)]), [x0 + 1, ab[ab.length - 1][1] - 4]]);
  x.fillStyle = gl(x, cx - W * .45, cy, cx + W * .45, cy + alto + H * .3, [0, '#F0BE4A'], [.5, '#DE9F34'], [1, '#B06A1C']); x.fill(cuerpo);
  dentro(x, cuerpo, () => { blur(x, 6, () => { x.fillStyle = 'rgba(214,96,20,.5)'; x.fill(eli(cx, cy + H * .5 + alto, W * .5, alto * .6)); }); for (let k = 0; k < 40; k++) { x.fillStyle = k % 2 ? 'rgba(255,228,140,.5)' : 'rgba(150,84,16,.25)'; x.fill(eli(cx + r(-W / 2, W / 2), cy + r(0, H * .5 + alto), r(1, 3), r(.8, 2))); } }); linea(x, cuerpo, '#965812', 1.8);
  x.fillStyle = gl(x, cx - W * .4, cy - H * .5, cx + W * .4, cy + H * .5, [0, '#FFEFA6'], [.5, '#FBD869'], [1, '#EBB43C']); x.fill(top);
  dentro(x, top, () => { // la rotura: un escalón, hoyos blandos y grano de harina
    const g = r(-.5, .5), Q = [...Array(8)].map((_, q) => { const u = q / 7 - .5; return [cx + W * u, cy + H * (g * u + .10) + r(-6, 6)]; }), s = suave(Q, 1); blur(x, 5, () => { x.save(); x.translate(2, 8); linea(x, s, 'rgba(192,120,24,.55)', 13); x.restore(); }); linea(x, suave(Q.slice(1, 7), 1), 'rgba(255,250,214,.9)', 2.6);
    blur(x, 5, () => { for (let i = 0; i < 5; i++) { x.fillStyle = i % 2 ? 'rgba(206,136,34,.34)' : 'rgba(255,252,222,.75)'; x.fill(eli(cx + r(-W * .38, W * .38), cy + r(-H * .36, H * .3), W * r(.07, .14), H * r(.06, .12), r(-.5, .5))); } });
    for (let k = 0; k < 70; k++) { x.fillStyle = k % 3 ? 'rgba(255,252,222,.7)' : 'rgba(200,132,34,.32)'; x.fill(eli(cx + r(-W / 2, W / 2), cy + r(-H / 2, H / 2), r(.8, 2.4), r(.7, 1.7), r(0, 3))); } blur(x, 3, () => { x.save(); x.translate(3, 4); linea(x, top, 'rgba(255,253,226,.9)', 6); x.restore(); }); });
  linea(x, top, '#B4761E', 1.5); for (let k = 0; k < 14; k++) { const p = ab[Math.floor(r(0, ab.length - .01))]; x.fillStyle = k % 3 ? '#FFEDA8' : '#E2AC44'; x.fill(eli(p[0] + r(-4, 4), p[1] + r(-1, 7), r(1.6, 3.8), r(1.2, 2.8), r(0, 3))); }
  brillo(x, cx - W * .18, cy - H * .24, W * .10, H * .05, -.2, .8, 1.6);
});
const PATS = [[41, 134, 84, 30], [42, 146, 74, 26], [43, 112, 86, 34], [44, 138, 92, 26], [45, 124, 70, 32], [52, 150, 88, 28], [47, 108, 66, 28], [48, 130, 78, 30]].map(a => patata(...a));
