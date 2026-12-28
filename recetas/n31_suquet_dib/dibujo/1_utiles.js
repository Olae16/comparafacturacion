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

// ---------- RAPE: taco firme y nacarado, con pocas lascas grandes; medallones y tacos en la cazuela ----------
const TONO = { hecho: { f: ['#FFFEFA', '#FFF9EE', '#FBEAD6', '#F2C595', '#E08A3E'], c: ['#FFFFFC', '#FFF6E9', '#F6DCC2'], b: '#A8663F', g: '208,140,100', som: '206,128,88', per: '224,228,222', cal: 1 },
  crudo: { f: ['#FFF8F5', '#FDE9E4', '#F8D3CC', '#F0BBB4', '#E2A29C'], c: ['#FFF6F3', '#FCE3DD', '#F2C3BB'], b: '#A8635C', g: '214,134,126', som: '206,118,114', per: '244,230,236', cal: 0 } };
// pinta carne dentro de un contorno q; [bx, by, bw, bh] es su caja. o.cara: superficie de corte, más clara y plana
const carne = (x, q, [bx, by, bw, bh], C, r, o = {}) => { const m = Math.min(bw, bh), F = o.cara ? [C.c[0], C.c[0], C.c[1], C.c[2], C.cal ? C.f[3] : C.c[2]] : C.f; x.fillStyle = gl(x, bx + bw * .3, by, bx + bw * .55, by + bh, [0, F[0]], [.32, F[1]], [.62, F[2]], [.88, F[3]], [1, F[4]]); x.fill(q);
  dentro(x, q, () => { const k = o.cara ? .55 : 1;
    blur(x, m * .11, () => { x.save(); x.translate(-m * .05, -m * .06); linea(x, q, `rgba(${C.som},${(.62 * k).toFixed(2)})`, m * .22); x.restore(); });
    blur(x, 7, () => { for (let i = 0; i < 4; i++) { x.fillStyle = i % 2 ? `rgba(${C.per},.30)` : `rgba(${C.g},.15)`; x.fill(eli(bx + bw * r(.2, .8), by + bh * r(.2, .7), bw * r(.06, .15), bh * r(.05, .12), r(-.4, .2))); } });
    if (o.vetas) o.vetas(x);
    if (C.cal) blur(x, bh * .035, () => { x.fillStyle = 'rgba(236,126,38,.50)'; x.fill(mancha(bx + bw * .5, by + bh, bw * .62, bh * .13, 12, .3, r)); });
    blur(x, m * .035 + 1, () => { x.save(); x.translate(m * .05, m * .055); linea(x, q, `rgba(255,255,255,${o.cara ? .7 : .95})`, m * .07); x.restore(); }); });
  linea(x, q, C.b, o.lw || 1.9); };
// veta suave: hilo rosado con su luz al lado; nunca cruza la pieza entera
const veta = (x, P, C, a = .4, w = 1.8) => { const s = suave(P, 1); blur(x, 1.1, () => linea(x, s, `rgba(${C.g},${a})`, w)); x.save(); x.translate(.6, 2.2); linea(x, s, `rgba(255,255,255,${Math.min(.9, a * 1.6).toFixed(2)})`, w * .9); x.restore(); };
const grieta = (x, P, C, w = 4) => { const s = suave(P, 1), Q = P.map(([a, b], i) => [a + w * Math.sin(PI * (1 - i / (P.length - 1)) * .5 + .1), b + 1]); blur(x, 4, () => linea(x, s, `rgba(${C.som},.6)`, w * 3)); x.fillStyle = C.cal ? 'rgba(196,96,40,.85)' : 'rgba(188,92,88,.75)'; x.fill(suave([...P, ...Q.slice().reverse()])); x.save(); x.translate(w * 1.1 + 1.5, 1); linea(x, s, 'rgba(255,255,250,.95)', 2.6); x.restore(); };
const jugo = (x, L) => blur(x, 1.2, () => L.forEach(([a, b, c, d, e, f = .95]) => { x.fillStyle = `rgba(255,255,255,${f})`; x.fill(eli(a, b, c, d, e)); }));
// contorno firme: polígono de esquinas blandas y lados un poco irregulares
const firme = (P, r, j = 3) => suave(P.flatMap((a, i) => { const b = P[(i + 1) % P.length]; return [.13, .38, .64, .87].map(k => [lerp(a[0], b[0], k) + r(-j, j), lerp(a[1], b[1], k) + r(-j, j)]); }));
// cara del corte: un plano algo más claro, sin reborde, con la fibra vista de punta
const corte = (x, q, P, C, r, d = 1) => dentro(x, q, () => { const F = suave(P), xs = P.map(p => p[0]), ys = P.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys); blur(x, 4, () => { x.save(); x.translate(d * 5, 2); x.fillStyle = `rgba(${C.som},.34)`; x.fill(F); x.restore(); }); blur(x, 1.4, () => { x.fillStyle = gl(x, 0, y0, 0, y1, [0, C.c[0]], [.5, C.c[1]], [.85, C.c[2]], [1, C.cal ? C.f[3] : C.c[2]]); x.fill(F); });
  dentro(x, F, () => { for (let i = 0; i < 26; i++) { const a = r(x0, x1), b = r(y0, y1); linea(x, suave([[a, b], [a + r(3, 7), b + r(-3, 1)], [a + r(8, 14), b + r(-3, 3)]], 1), i % 2 ? `rgba(${C.g},.30)` : 'rgba(255,255,255,.8)', 1.5); } }); });
// lasca grande y suelta: hoja gruesa, rota por arriba, con la fibra a lo largo. Pivota en su base
const lascaG = (seed, w, h, S, tipo = 'hecho') => { const M = 40, c = lienzo(w + 2 * M, h + 2 * M, 3, x => { const C = TONO[tipo], r = azar(seed); x.translate(M + w / 2, M + h); const Z = S.map(([a, b]) => [a * w, b * h]), q = firme(Z, r, 2.4), g = firme(Z.map(([a, b]) => [a + 13, b + 7]), azar(seed), 2.4);
  x.fillStyle = gl(x, 0, -h, 0, 0, [0, '#F8DCC2'], [.6, '#E6AC7E'], [1, '#CC7830']); x.fill(g); linea(x, g, C.b, 1.7);
  carne(x, q, [-w / 2, -h, w, h], C, r, { vetas: () => { for (let i = 0; i < 22; i++) { const u = r(-.42, .42), a = r(.06, .55), e = a + r(.12, .36); linea(x, suave([0, .5, 1].map(k => { const v = lerp(a, e, k); return [u * w * (.55 + .6 * v) - 8 * Math.sin(PI * v), -h * v]; }), 1), i % 3 ? 'rgba(255,255,255,.75)' : `rgba(${C.g},.42)`, r(1.2, 2.4)); } } });
  jugo(x, [[-w * .20, -h * .72, w * .05, h * .09, .16], [-w * .22, -h * .52, w * .03, h * .03, 0, .85], [w * .14, -h * .82, w * .08, h * .018, .1, .8]]); }); c.bx = M + w / 2; c.by = M + h; return c; };
const LG = [lascaG(71, 122, 200, [[-.26, 0], [-.44, -.40], [-.50, -.78], [-.22, -.96], [.02, -.90], [.26, -1], [.50, -.72], [.40, -.34], [.24, 0]]), lascaG(72, 96, 172, [[-.22, 0], [-.42, -.44], [-.36, -.88], [-.04, -1], [.40, -.86], [.50, -.50], [.28, 0]]), lascaG(73, 116, 146, [[-.20, 0], [-.42, -.38], [-.50, -.74], [-.16, -.88], [.12, -1], [.46, -.82], [.42, -.36], [.22, 0]])];
const hoja = (x, c) => x.drawImage(c, -c.bx, -c.by, c.W, c.H);
// el cuerpo: a la izquierda, corte limpio; a la derecha, la rotura de donde se sueltan las lascas
const CUERPO = (() => { const c = lienzo(480, 330, 3, x => { const C = TONO.hecho, r = azar(77); x.translate(280, 270);
  const S = [[-176, 6], [-214, -44], [-224, -138], [-168, -176], [-72, -214], [22, -208], [66, -178], [52, -128], [70, -84], [58, -30], [70, 6], [-50, 12]], q = firme(S, r, 3);
  carne(x, q, [-224, -214, 294, 226], C, r, { lw: 2.1, vetas: () => { for (let i = 0; i < 34; i++) { const a = r(-150, 40), v = r(.08, .80), b = -204 + 200 * v, l = r(22, 48); linea(x, suave([[a + 10, b], [a + 1, b + l * .5], [a + 1, b + l]], 1), i % 3 ? 'rgba(255,255,255,.55)' : `rgba(${C.g},.17)`, r(1.4, 3)); }
    [[[-104, -200], [-122, -172], [-126, -140], [-118, -112]], [[-34, -44], [-44, -70], [-42, -96]], [[20, -70], [10, -44], [14, -22]], [[-88, -78], [-92, -52], [-84, -30]]].forEach((P, i) => { const s = suave(P, 1); blur(x, 5, () => linea(x, s, `rgba(${C.som},.34)`, 11)); veta(x, P, C, i ? .38 : .55, 2.2); });
    blur(x, 4, () => [[-60, -120, -10], [34, -110, -8]].forEach(([a, b, d]) => linea(x, suave([[a, b], [a + d, b + 50], [a + d + 4, b + 104]], 1), 'rgba(240,140,52,.50)', 11))); } });
  corte(x, q, [[-176, 10], [-222, -44], [-232, -140], [-206, -160], [-178, -150], [-162, -96], [-158, -40], [-150, 10]], C, r);
  dentro(x, q, () => grieta(x, [[-10, -222], [-28, -186], [-30, -150], [-18, -112]], C, 9)); linea(x, q, C.b, 2.1);
  jugo(x, [[-196, -84, 3, 8, .05, .85], [-122, -186, 30, 6, -.38], [-74, -203, 8, 3.2, -.2, .9], [30, -190, 15, 4, .2, .95], [-206, -112, 3.6, 20, .08], [-70, -150, 5, 17, .16, .85], [-140, -132, 4, 12, .1, .8]]); }); c.bx = 280; c.by = 270; return c; })();
// ab (0-1) abre las tres lascas en abanico por la derecha. Base en (0,0)
const lomo = (x, ab, t = 0) => { x.save(); x.translate(-26, 6); const k = clamp(ab / 1.1, 0, 1.4);
  hoja(x, CUERPO);
  [[0, 66, 0, -.02, .20, 14], [1, 100, 2, .16, .62, 26], [2, 128, 4, .42, 1.06, 34]].forEach(([i, px, py, a0, a1, dx]) => { x.save(); x.translate(px + dx * k, py); x.rotate(lerp(a0, a1, k) + .006 * Math.sin(t * 2.1 + i)); blur(x, 8, () => { x.fillStyle = `rgba(150,62,20,${(.34 + .12 * clamp(k)).toFixed(2)})`; x.fill(eli(-22, -LG[i].by * .36, 34, LG[i].by * .34)); }); hoja(x, LG[i]); if (i === 0) perejil(x, 14, -150, .5, 1.2, 3); x.restore(); });
  x.drawImage(SALSA, -150, -240, 178, 184); perejil(x, -142, -96, .5, .4, 1); perejil(x, -20, -62, .44, 2.4, 0); x.restore(); };
// un hilo de salsa con picada que resbala por el lomo
const SALSA = lienzo(230, 230, 3, x => { const r = azar(91), q = suave([[22, 70], [52, 50], [58, 26], [104, 20], [128, 6], [176, 16], [212, 14], [206, 44], [186, 62], [176, 84], [178, 118], [169, 132], [160, 116], [158, 88], [142, 78], [126, 92], [127, 168], [117, 190], [107, 170], [106, 98], [90, 82], [70, 86], [66, 106], [57, 116], [49, 102], [44, 86]]);
  x.save(); x.translate(3, 5); x.fillStyle = 'rgba(150,60,14,.35)'; x.fill(q); x.restore(); x.fillStyle = gl(x, 20, 10, 170, 200, [0, 'rgba(255,184,74,.94)'], [.5, 'rgba(243,132,34,.95)'], [1, 'rgba(212,86,14,.96)']); x.fill(q);
  dentro(x, q, () => { blur(x, 3, () => { x.translate(4, 5); linea(x, q, 'rgba(255,232,160,.8)', 6); }); for (let i = 0; i < 46; i++) { const px = r(20, 210), py = r(16, 90); x.fillStyle = ['#FFE3A6', '#D9963F', '#B9661C', '#5EA536'][i % 4]; x.fill(eli(px, py, r(3, 6), r(2, 4), r(0, 3))); linea(x, eli(px, py + 1, 4, 3, 0, .3, 2.6), 'rgba(120,46,6,.45)', 1.2); } });
  linea(x, q, '#B8500F', 1.8); brillo(x, 92, 36, 22, 4, -.2, .9, 1.4); brillo(x, 170, 28, 14, 3, -.1, .8, 1.4); brillo(x, 117, 168, 3.4, 11, 0, .95, 1); brillo(x, 169, 114, 3, 8, 0, .9, 1); brillo(x, 57, 98, 2.6, 6, 0, .9, 1); });
// piezas de la cazuela y de la tabla. 'med': medallón tumbado, con la cara redonda del corte; 'taco': de lado, con la cara de corte a un lado (cara: -1 izq., 1 der., 0 ninguna)
const TAC = [
  { s: 31, W: 176, H: 112, P: [[-.80, 0], [-1, .40], [-.94, .82], [-.40, 1], [.30, .96], [.74, .84], [1, .46], [.84, .04]], K: [[-.8, -.05], [-1.05, .4], [-1, .86], [-.74, .84], [-.62, .4], [-.60, -.05]], v: [[.05, .56, .28], [.62, .78, .30]], gr: [[.70, .55, .06]], j: [[-.30, .90, .09, -.12]], sal: [88, 58, 92, .04] },
  { s: 32, W: 148, H: 96, med: 1, hueso: 1 },
  { s: 33, W: 190, H: 104, P: [[-.84, .02], [-1, .34], [-.78, .70], [-.30, .82], [.24, 1], [.82, .92], [1, .50], [.90, 0]], K: [[.92, -.05], [1.05, .5], [.88, .96], [.70, .88], [.62, .4], [.70, -.05]], v: [[-.52, .60, .30], [.12, .50, .30]], gr: [[.34, .52, -.05]], j: [[.30, .89, .09, .02]] },
  { s: 34, W: 160, H: 108, med: 1, hueso: 1, gr: 1 },
  { s: 35, W: 150, H: 118, P: [[-.74, 0], [-.96, .46], [-.70, .92], [-.10, 1], [.52, .84], [1, .62], [.92, .20], [.60, 0]], v: [[-.36, .50, .30], [.42, .64, .32]], gr: [[.44, .46, .10]], j: [[-.36, .88, .08, -.1]], sal: [60, 60, 84, -.12] },
  { s: 36, W: 132, H: 92, P: [[-.70, 0], [-1, .30], [-.86, .74], [-.20, .90], [.36, 1], [.90, .72], [1, .28], [.66, 0]], v: [[-.20, .54, .30]], gr: [[.60, .5, .10]], j: [[-.40, .72, .08, -.2]] },
  { s: 37, W: 158, H: 100, med: 1, hueso: 0 }], MG = 75;
const taco = (e, tipo) => { const { s, W, H } = e, C = TONO[tipo], crudo = tipo === 'crudo'; const c = lienzo(W + 2 * MG, H + 90, 2.6, x => { const r = azar(s * 3), cx = MG + W / 2, B = H + 74;
  if (e.med) { const ry = H * .36, cy = B - H + ry + 6, al = H - 2 * ry + 2, f1 = r(0, 6), R = a => 1 + .05 * Math.sin(2 * a + f1) + .04 * Math.sin(3 * a + f1 * 2) + r(-.018, .018), n = 18, T = [...Array(n)].map((_, i) => { const a = i / n * TAU, k = R(a); return [cx + Math.cos(a) * W * .5 * k, cy + Math.sin(a) * ry * k]; }), top = suave(T);
    const lado = suave([T[n - 1], T[0], ...T.slice(1, n / 2).map(p => [cx + (p[0] - cx) * .97, p[1] + al * r(.92, 1.06)]), T[n / 2], T[n / 2 + 1], T[n * .75 | 0]]); carne(x, lado, [cx - W / 2, cy, W, ry + al], C, r, { vetas: () => { for (let i = 0; i < 9; i++) { const a = cx + W * r(-.42, .4), b = cy + ry * .7 + r(4, al); linea(x, suave([[a, b], [a + 12, b + 2], [a + r(18, 34), b]], 1), 'rgba(255,255,255,.5)', 1.8); } } });
    carne(x, top, [cx - W / 2, cy - ry, W, 2 * ry], C, r, { cara: 1, lw: 1.6, vetas: () => { [[.74, .3, 1.7], [.76, 2.4, 3.9], [.72, 4.5, 5.7], [.48, 1.3, 2.7], [.46, 3.6, 5]].forEach(([k, a, b]) => veta(x, [...Array(7)].map((_, i) => { const t = lerp(a, b, i / 6); return [cx + Math.cos(t) * W * .5 * k + r(-1, 1), cy + Math.sin(t) * ry * k + r(-1, 1)]; }), C, crudo ? .30 : .38, 1.8));
      if (e.gr && !crudo) grieta(x, [[cx + W * .44, cy - ry * .42], [cx + W * .30, cy - ry * .22], [cx + W * .15, cy - ry * .16]], C, 5); } });
    if (e.hueso) { blur(x, 3, () => { x.fillStyle = `rgba(${C.som},.5)`; x.fill(eli(cx - 3, cy + 1, 15, 9)); }); x.fillStyle = gl(x, cx - 12, cy - 7, cx + 8, cy + 8, [0, '#FFFDF2'], [1, '#E3C79E']); const h = eli(cx - 4, cy - 1, 11, 6.6); x.fill(h); linea(x, h, '#B98A5C', 1.3); x.fillStyle = crudo ? '#C98A80' : '#C48C5C'; x.fill(eli(cx - 4, cy - 1, 4.2, 2.5)); }
    jugo(x, [[cx - W * .24, cy - ry * .60, W * .10, 3.2, -.22], [cx - W * .08, cy - ry * .74, W * .03, 2.4, -.1, .9], [cx + W * .20, cy + ry * .46, W * .07, 2.8, -.2, .75], [cx - W * .30, cy + ry * .9 + al * .3, W * .06, 3, .25, .8]]); if (crudo) jugo(x, [[cx + W * .1, cy - ry * .55, W * .08, 2.8, .05, .85]]);
  } else { const Z = e.P.map(([u, v]) => [cx + u * W * .5, B - v * H]), q = firme(Z, r, 2.2);
    carne(x, q, [cx - W / 2, B - H, W, H], C, r, { vetas: () => { for (let i = 0; i < 26; i++) { const a = cx + W * r(-.4, .42), b = B - H * r(.25, .95), l = r(9, 20); linea(x, suave([[a + 6, b], [a, b + l * .5], [a, b + l]], 1), i % 3 ? 'rgba(255,255,255,.5)' : `rgba(${C.g},.16)`, r(1.2, 2.6)); } e.v.forEach(([u, v, l]) => { const X = cx + u * W * .5, Y = B - v * H, P = [[X + 5, Y], [X - 3, Y + l * H * .5], [X, Y + l * H]]; blur(x, 4, () => linea(x, suave(P, 1), `rgba(${C.som},.30)`, 8)); veta(x, P, C, crudo ? .30 : .42, 1.9); }); } });
    if (e.K) corte(x, q, e.K.map(([u, v]) => [cx + u * W * .5, B - v * H]), C, r, e.K[0][0] < 0 ? 1 : -1);
    if (!crudo) dentro(x, q, () => e.gr.forEach(([u, l, d]) => { const X = MG + W * u, y0 = B - H * 1.04; grieta(x, [[X, y0], [X - W * .05, y0 + H * l * .4], [X - W * .04, y0 + H * l * .75], [X + W * d, y0 + H * l]], C, 7); })); linea(x, q, C.b, 1.9);
    e.j.forEach(([u, v, a, rot]) => jugo(x, [[cx + u * W * .5, B - v * H, W * a, 3.4, rot], [cx + u * W * .5 + W * a * 1.7, B - v * H + 4, W * a * .25, 2.4, rot, .9]])); if (crudo) jugo(x, [[cx, B - H * .56, W * .07, 3, .05, .8], [cx - W * .24, B - H * .5, 3, H * .10, .1, .8]]); }
  if (e.sal && !crudo) { x.save(); x.translate(MG + e.sal[0] - 20, e.sal[1]); x.rotate(e.sal[3]); x.drawImage(SALSA, 0, 0, e.sal[2], e.sal[2] * .86); x.restore(); } }); c.pez = W; return c; };
const TACOS = TAC.map(e => ({ h: taco(e, 'hecho'), c: taco(e, 'crudo') }));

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
