// ================= 1 · útiles de dibujo (canvas 2D, coordenadas de página 1080×1920) =================
const PI = Math.PI, TAU = PI * 2, rad = g => g * PI / 180;
const RNG = s => { s = (s * 7919 + 13) % 2147483647; const f = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; f(); f(); return f; };
const cv = (w = 1080, h = 1920) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.lineJoin = x.lineCap = 'round'; return x; };
const capa = (fn, w = 1080, h = 1920) => { const x = cv(w, h); fn(x); return x.canvas; };
const LG = (x, a, b, c, d, st) => { const g = x.createLinearGradient(a, b, c, d); st.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const RG = (x, a, b, r, st) => { const g = x.createRadialGradient(a, b, 0, a, b, r); st.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const con = (x, fn) => { x.save(); fn(x); x.restore(); };
const elip = (x, cx, cy, rx, ry, rot = 0, a = 0, b = TAU) => { x.beginPath(); x.ellipse(cx, cy, Math.max(0, rx), Math.max(0, ry), rot, a, b); };
const pts = (x, P, cerrar = true) => { x.beginPath(); P.forEach((q, i) => i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1])); if (cerrar) x.closePath(); };
const suave = (x, P) => { const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], n = P.length; x.beginPath(); let q = m(P[n - 1], P[0]); x.moveTo(q[0], q[1]); P.forEach((a, i) => { q = m(a, P[(i + 1) % n]); x.quadraticCurveTo(a[0], a[1], q[0], q[1]); }); x.closePath(); };
const borr = (x, b, fn) => con(x, () => { x.filter = `blur(${b}px)`; fn(x); });
const hexA = (h, a) => { const n = [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16)); return `rgba(${n},${a})`; };
const ss = k => k * k * (3 - 2 * k), elige = (R, L) => L[Math.floor(R() * L.length)];

// ================= 2 · el grano de arroz =================
// tonos de sombra a luz: nunca gris, la sombra del arroz es cálida
const rampa = (S => { const T = []; for (let i = 0; i <= 100; i++) { const u = i / 100; let j = 0; while (j < S.length - 2 && u > S[j + 1][0]) j++; T.push(hexMix(S[j][1], S[j + 1][1], clamp((u - S[j][0]) / (S[j + 1][0] - S[j][0])))); } return u => T[Math.round(clamp(u) * 100)]; });
const COCIDO = rampa([[0, '#7A6248'], [.2, '#B7A07F'], [.38, '#DCCDB3'], [.55, '#F1EADC'], [.74, '#FBF8F1'], [1, '#FFFFFF']]);
const CRUDO = rampa([[0, '#6A4E2A'], [.25, '#AE8F5C'], [.45, '#D8C08F'], [.65, '#EFE0BC'], [.85, '#FBF3DD'], [1, '#FFFDF4']]);
// L largo, W grueso, a giro en pantalla, luz 0..1, c curvatura; relleno redondo: claro del lado de la luz, sombra del otro y brillo húmedo
function grano(x, cx, cy, L, W, a, luz, c = .08, o = {}) {
  const T = o.tono || COCIDO, l = L / 2, w = W / 2, d = Math.sin(a) * .5 - Math.cos(a) * .86, s = d < 0 ? -1 : 1, m = .55 + .45 * Math.abs(d), b = c * L;
  const f = () => { x.beginPath(); x.moveTo(-l, b + w * .1); x.bezierCurveTo(-l * .9, b - w * .75, -l * .5, -w * 1.02 - b * .4, 0, -w - b * .5); x.bezierCurveTo(l * .5, -w * .98 - b * .4, l * .88, b - w * .62, l, b - w * .05); x.bezierCurveTo(l * .92, b + w * .66, l * .5, w - b * .4, 0, w - b * .5); x.bezierCurveTo(-l * .52, w - b * .4, -l * .93, b + w * .85, -l, b + w * .1); x.closePath(); };
  if (!o.sinSombra) con(x, () => { x.translate(cx + W * .22, cy + W * .42); x.rotate(a); x.scale(1.03, 1.12); x.fillStyle = o.somb || 'rgba(84,56,26,.42)'; f(); x.fill(); });
  con(x, () => { x.translate(cx, cy); x.rotate(a); f(); x.fillStyle = LG(x, 0, s * w * 1.1, 0, -s * w * 1.1, [[0, T(luz + .16)], [.42, T(luz + .04)], [.78, T(luz - .16 * m)], [1, T(luz - .34 * m)]]); x.fill();
    if (luz > .52 && W > 5) { x.strokeStyle = `rgba(255,255,255,${clamp((luz - .45) * 1.7)})`; x.lineWidth = W * .17; x.beginPath(); x.moveTo(-l * .58, s * w * .46 + b * .3); x.quadraticCurveTo(0, s * w * .52 - b * .6, l * .3, s * w * .46 - b * .1); x.stroke(); } });
}
// ruido suave para los bultos de la montaña
const ruido = seed => { const R = RNG(seed), K = [...Array(9)].map(() => { const a = R() * TAU, f = 2 + R() * 6; return [Math.cos(a) * f, Math.sin(a) * f, R() * TAU, 1 / f]; }), s = K.reduce((m, k) => m + k[3], 0); return (u, v) => K.reduce((m, k) => m + Math.sin(k[0] * u + k[1] * v + k[2]) * k[3], 0) / s; };
// Montaña de arroz: M = { cx, cy, rx, k (achatado), H, L, W, n (capas), seed, bul, forma, luz0 }. Coordenadas (u,v) en el disco unidad; v+ hacia aquí
function monte(M) {
  const N = ruido(M.seed), bul = M.bul ?? .16, pot = M.forma ?? 1.25;
  const h = (u, v) => { const r2 = u * u + v * v; return M.H * (Math.pow(Math.max(0, 1 - r2), pot * .72) * (1 + bul * N(u, v) * 1.3) + bul * .22 * N(u * 1.9 + 3, v * 1.9)); };
  const en = (u, v, dz = 0) => [M.cx + u * M.rx, M.cy + v * M.rx * M.k - h(u, v) - dz];
  const e = .03, nor = (u, v) => { const a = -(h(u + e, v) - h(u - e, v)) / (2 * e * M.rx), b = -(h(u, v + e) - h(u, v - e)) / (2 * e * M.rx), q = Math.hypot(a, b, 1); return [a / q, b / q, 1 / q]; };
  return { h, en, nor };
}
function monton(x, M) {
  const G = monte(M), R = RNG(M.seed + 5), q = Math.sqrt(1 - M.k * M.k), capas = M.n || 4, area = PI * M.rx * M.rx * (1 + .8 * Math.pow(M.H / M.rx, 2)), por = Math.round(area / (M.L * M.W) * (M.dens || .62)), L = [];
  // cuerpo: tapa los huecos con sombra cálida
  const B = []; for (let i = 0; i < 72; i++) { const a = i / 72 * TAU; let best = null; for (let r = 0; r <= .97; r += .06) { const p0 = G.en(Math.cos(a) * r, Math.sin(a) * r); if (!best || (Math.sin(a) < 0 ? p0[1] < best[1] : p0[1] > best[1]) || Math.abs(Math.cos(a)) > .75) best = p0; } B.push(best); }
  x.fillStyle = M.tono === CRUDO ? '#A98955' : '#A78B64'; pts(x, B); x.fill();
  for (let c = 0; c < capas; c++) for (let i = 0; i < por; i++) {
    const r = Math.sqrt(R()) * (M.borde || .985), a = R() * TAU, u = r * Math.cos(a), v = r * Math.sin(a), n = G.nor(u, v), f = R() * TAU, t = c / Math.max(1, capas - 1), j = R(), j2 = R(), j3 = R(), j4 = R();
    if (n[1] * q + n[2] * M.k < -.12) continue;                       // cara de atrás: no se ve
    if (M.filtro && !M.filtro(u, v)) continue;
    // dirección en el plano tangente y su proyección en pantalla (con algo de punta hacia fuera)
    let du = Math.cos(f), dv = Math.sin(f), dz = -(du * n[0] + dv * n[1]) / Math.max(.25, n[2]) + (j - .5) * (.35 + .5 * t); const m = Math.hypot(du, dv, dz); du /= m; dv /= m; dz /= m;
    const sx = du, sy = dv * M.k - dz * q, lar = clamp(Math.hypot(sx, sy), .36, 1);
    const lz = n[0] * -.5 + n[1] * .06 + n[2] * .86, borde = clamp((1 - r) * 5), P = G.en(u, v, (t - .75) * M.W * 1.5);
    const luz0 = (M.luz0 ?? .3) + .6 * clamp(lz, -.15, 1) * (.5 + .5 * t) + (j2 - .5) * .16 - (1 - t) * .16 - (1 - borde) * .1, luz = luz0 > .7 ? .7 + (luz0 - .7) * .45 : luz0;
    L.push([v + t * .05 + (P[1] < 0 ? 0 : 0), P[0], P[1], M.L * lar * (.86 + .28 * j3), M.W * (.88 + .24 * j4), Math.atan2(sy, sx), luz, (j - .5) * .1]);
  }
  L.sort((a, b) => a[0] - b[0]).forEach(g => grano(x, g[1], g[2], g[3], g[4], g[5], g[6], g[7], { tono: M.tono }));
  return G;
}

// ================= 3 · ajo dorado y laurel =================
function lamina(x, cx, cy, s, rot, k, dor = 1, o = {}) {   // lámina de ajo cortada a lo largo: lomo curvo, base casi recta, canto tostado; dor 0 cruda … 1 dorada
  const R = RNG(Math.round(s * 7 + rot * 31)), f = () => { x.beginPath(); x.moveTo(-s * .98, s * .34); x.bezierCurveTo(-s * 1.14, -s * .1, -s * .82, -s * .66, -s * .2, -s * .74); x.bezierCurveTo(s * .34, -s * .78, s * .7, -s * .42, s * 1.0, -s * .3); x.bezierCurveTo(s * 1.24, -s * .22, s * 1.26, s * .04, s * 1.04, s * .12); x.bezierCurveTo(s * .7, s * .26, s * .42, s * .56, -s * .1, s * .62); x.bezierCurveTo(-s * .5, s * .68, -s * .86, s * .66, -s * .98, s * .34); x.closePath(); }, giro = () => { x.scale(1, k); x.rotate(rot); };
  con(x, () => { x.translate(cx, cy);
    if (!o.sinSombra) con(x, () => { x.translate(s * .1, s * .24); giro(); x.fillStyle = 'rgba(70,40,14,.45)'; f(); x.fill(); });
    con(x, () => { x.translate(0, s * .08); giro(); f(); x.fillStyle = hexMix('#CFC19A', '#A8641C', dor); x.fill(); });
    giro(); f(); x.fillStyle = LG(x, 0, -s * .7, 0, s * .5, [[0, hexMix('#FFFDF2', '#FBE6B4', dor)], [.5, hexMix('#FBF5E2', '#FBE2A6', dor)], [1, hexMix('#EDE3C4', '#EDBE6C', dor)]]); x.fill();
    con(x, () => { f(); x.clip(); borr(x, s * .07, () => { x.strokeStyle = hexMix('#E0D4AC', '#A9601A', dor); x.lineWidth = s * .24; f(); x.stroke(); for (let i = 0; i < 4; i++) { x.fillStyle = `rgba(150,78,16,${.3 * dor})`; elip(x, (R() - .5) * s * 1.8, (R() - .6) * s * .9, s * (.08 + R() * .12), s * .08); x.fill(); } });
      x.strokeStyle = hexMix('#FFFFFF', '#FFF1CC', dor); x.lineWidth = s * .08; x.beginPath(); x.moveTo(-s * .6, s * .1); x.quadraticCurveTo(-s * .05, -s * .12, s * .5, -s * .08); x.stroke(); });
    x.strokeStyle = 'rgba(255,255,255,.8)'; x.lineWidth = s * .09; x.beginPath(); x.moveTo(-s * .72, -s * .26); x.quadraticCurveTo(-s * .3, -s * .52, s * .2, -s * .5); x.stroke(); });
}
function laurel(x, cx, cy, s, rot, o = {}) {               // hoja de laurel, combada, con nervios y brillo
  const f = (d = 0) => { x.beginPath(); x.moveTo(-s, d); x.bezierCurveTo(-s * .55, -s * .4 + d, s * .3, -s * .44 + d, s, -s * .05 + d); x.bezierCurveTo(s * .35, s * .34 + d, -s * .5, s * .36 + d, -s, d); x.closePath(); };
  con(x, () => { x.translate(cx, cy); if (o.k) x.scale(1, o.k); x.rotate(rot); if (!o.sinSombra) borr(x, 3, () => { x.translate(s * .05, s * .12); x.fillStyle = 'rgba(50,34,14,.5)'; f(); x.fill(); });
    x.strokeStyle = '#5C6B2C'; x.lineWidth = s * .055; x.beginPath(); x.moveTo(-s * 1.22, s * .06); x.lineTo(-s * .9, 0); x.stroke();
    f(); x.fillStyle = LG(x, 0, -s * .4, 0, s * .36, [[0, '#A9C26A'], [.46, '#6F9341'], [.52, '#4F7430'], [1, '#33551F']]); x.fill(); con(x, () => { f(); x.clip(); x.strokeStyle = 'rgba(214,230,160,.55)'; x.lineWidth = s * .022; for (let i = -4; i < 5; i++) { const u = i * s * .2; [-1, 1].forEach(d => { x.beginPath(); x.moveTo(u, -s * .02); x.quadraticCurveTo(u + s * .1, d * s * .14, u + s * .24, d * s * .4); x.stroke(); }); }
      borr(x, s * .03, () => { x.fillStyle = 'rgba(255,255,235,.5)'; elip(x, -s * .1, -s * .2, s * .42, s * .055, -.05); x.fill(); }); });
    x.strokeStyle = '#D5E2A0'; x.lineWidth = s * .04; x.beginPath(); x.moveTo(-s * .97, 0); x.quadraticCurveTo(0, -s * .07, s * .95, -s * .05); x.stroke(); x.strokeStyle = 'rgba(38,62,20,.8)'; x.lineWidth = s * .025; f(); x.stroke(); });
}

// ================= 4 · loza: cuenco de barro y fuente verde =================
const sombraSuelo = (x, cx, cy, rx, ry, a = .6, b = 24) => borr(x, b, () => { x.fillStyle = `rgba(4,18,14,${a})`; elip(x, cx, cy, rx, ry); x.fill(); });
// V = { cx, cy (centro del borde), rx, k, H, col: [luz, medio, oscuro, borde, dentro] }
function cuenco(x, V) {
  const { cx, cy, rx, H } = V, ry = rx * V.k, [lu, me, os, bo, de] = V.col, pie = rx * (V.pie || .44), yp = cy + H, g = V.g || rx * .06;
  const f = () => { x.beginPath(); x.moveTo(cx - rx, cy); x.bezierCurveTo(cx - rx * .97, cy + H * .62, cx - pie * 1.5, yp + ry * .02, cx - pie, yp + ry * .16); x.bezierCurveTo(cx - pie * .5, yp + ry * .3, cx + pie * .5, yp + ry * .3, cx + pie, yp + ry * .16); x.bezierCurveTo(cx + pie * 1.5, yp + ry * .02, cx + rx * .97, cy + H * .62, cx + rx, cy); x.ellipse(cx, cy, rx, ry, 0, 0, PI); x.closePath(); };
  f(); x.fillStyle = LG(x, cx - rx, 0, cx + rx, 0, [[0, me], [.1, lu], [.3, hexMix(lu, '#FFFFFF', .12)], [.52, me], [.82, os], [1, hexMix(os, '#000000', .25)]]); x.fill();
  con(x, () => { f(); x.clip(); const R = RNG(V.seed || 3);
    for (let i = 0; i < 26; i++) { const y = cy + R() * (H + ry) - 10, a = .05 + R() * .09; x.strokeStyle = R() < .5 ? `rgba(255,226,190,${a})` : `rgba(60,20,6,${a * 1.3})`; x.lineWidth = 2 + R() * 7; elip(x, cx, y, rx * 1.02, ry * 1.04, 0, 0, PI); x.stroke(); }   // marcas de torno
    for (let i = 0; i < 260; i++) { x.fillStyle = R() < .5 ? 'rgba(60,20,8,.2)' : 'rgba(255,232,200,.2)'; elip(x, cx + (R() * 2 - 1) * rx, cy + R() * (H + ry), 1 + R() * 2.6, 1 + R() * 1.6); x.fill(); }
    if (V.vidrio) { x.beginPath(); x.moveTo(cx - rx - 9, cy - 20); for (let i = 0; i <= 60; i++) { const u = -1 + i / 30, y = cy + ry * Math.sqrt(Math.max(0, 1 - u * u)) + H * (.2 + .05 * Math.sin(i * .37) + .03 * Math.sin(i * .71 + 1)); x.lineTo(cx + u * rx * 1.01, y); } x.lineTo(cx + rx + 9, cy - 20); x.closePath(); x.fillStyle = hexA(V.vidrio, .5); x.fill(); x.strokeStyle = hexA(V.vidrio, .55); x.lineWidth = 6; x.stroke(); }
    x.fillStyle = LG(x, 0, cy + ry * .4, 0, yp + pie * V.k, [[0, 'rgba(20,6,0,0)'], [.55, 'rgba(20,6,0,.12)'], [1, 'rgba(14,4,0,.62)']]); x.fillRect(cx - rx, cy - 10, rx * 2, H + ry * 2);
    borr(x, 9, () => { x.strokeStyle = 'rgba(255,246,228,.78)'; x.lineWidth = rx * .036; x.beginPath(); x.moveTo(cx - rx * .83, cy + ry * .62 + H * .1); x.quadraticCurveTo(cx - rx * .76, cy + H * .62, cx - rx * .54, cy + H * .84); x.stroke(); x.strokeStyle = 'rgba(255,236,205,.3)'; x.lineWidth = rx * .02; x.beginPath(); x.moveTo(cx + rx * .86, cy + ry * .6 + H * .1); x.quadraticCurveTo(cx + rx * .78, cy + H * .6, cx + rx * .6, cy + H * .82); x.stroke(); });
  });
  // borde con grosor y hueco
  elip(x, cx, cy, rx, ry); x.fillStyle = LG(x, cx - rx, cy - ry, cx + rx, cy + ry, [[0, hexMix(bo, '#FFFFFF', .45)], [.4, bo], [1, hexMix(bo, '#2A0D02', .35)]]); x.fill();
  elip(x, cx, cy + 2, rx - g, ry - g * .62); x.fillStyle = LG(x, cx - rx, 0, cx + rx, 0, [[0, hexMix(de, '#000000', .45)], [.6, de], [1, hexMix(de, '#FFFFFF', .16)]]); x.fill();
  con(x, () => { elip(x, cx, cy + 2, rx - g, ry - g * .62); x.clip(); borr(x, 16, () => { x.strokeStyle = 'rgba(26,8,0,.6)'; x.lineWidth = 40; elip(x, cx, cy - 14, rx, ry, 0, PI, TAU); x.stroke(); }); });
  x.strokeStyle = 'rgba(255,244,222,.8)'; x.lineWidth = 4; elip(x, cx, cy, rx - 5, ry - 3, 0, rad(150), rad(262)); x.stroke(); x.lineWidth = 3; x.strokeStyle = 'rgba(255,244,222,.5)'; elip(x, cx, cy, rx - 6, ry - 4, 0, rad(60), rad(132)); x.stroke();
}
const ACERO = [[0, '#66727C'], [.18, '#E4EAEE'], [.34, '#FFFFFF'], [.5, '#A8B4BE'], [.72, '#6F7C88'], [.88, '#CDD6DD'], [1, '#5A6670']];
// cuchara de servir: cazo ovalado inclinado, arroz encima y mango hacia arriba a la derecha. (0,0) = centro del cazo
function cuchara(x, s) {
  // mango
  const P = [[s * .86, -s * .1], [s * 1.5, -s * .52], [s * 2.3, -s * .86], [s * 4.4, -s * 1.78]], m = d => { x.beginPath(); x.moveTo(P[0][0], P[0][1] + d); x.bezierCurveTo(P[1][0], P[1][1] + d, P[1][0] + s * .3, P[1][1] - s * .12 + d, P[2][0], P[2][1] + d); x.lineTo(P[3][0], P[3][1] + d); };
  x.lineCap = 'round'; x.strokeStyle = '#3F4B55'; x.lineWidth = s * .2; m(s * .05); x.stroke(); x.strokeStyle = LG(x, 0, -s * 1.4, s * .3, -s * .1, [[0, '#EDF2F5'], [.5, '#B9C5CE'], [1, '#93A1AC']]); x.lineWidth = s * .17; m(0); x.stroke(); x.strokeStyle = 'rgba(255,255,255,.95)'; x.lineWidth = s * .04; m(-s * .045); x.stroke();
  // cazo por fuera
  const c = () => { x.beginPath(); x.moveTo(-s * 1.06, -s * .02); x.bezierCurveTo(-s * .98, s * .5, -s * .3, s * .66, s * .16, s * .56); x.bezierCurveTo(s * .62, s * .46, s * .98, s * .16, s * 1.02, -s * .1); x.closePath(); };
  c(); x.fillStyle = LG(x, -s, s * .1, s * .5, s * .8, [[0, '#F4F8FA'], [.2, '#A9B6C0'], [.38, '#E9EFF3'], [.62, '#7E8C98'], [1, '#46525D']]); x.fill();
  con(x, () => { c(); x.clip(); borr(x, 5, () => { x.fillStyle = 'rgba(214,130,70,.42)'; elip(x, s * .1, s * .62, s * .75, s * .16, -.1); x.fill(); x.fillStyle = 'rgba(255,255,255,.95)'; elip(x, -s * .52, s * .24, s * .2, s * .055, .62); x.fill(); }); });
  elip(x, -s * .02, -s * .05, s * 1.05, s * .4, rad(-3)); x.fillStyle = LG(x, -s, 0, s, 0, ACERO); x.fill(); elip(x, -s * .02, -s * .03, s * .98, s * .35, rad(-3)); x.fillStyle = '#5D5140'; x.fill();
}
const CUCH = capa(x => { x.translate(330, 420); cuchara(x, 190); monton(x, { cx: -6, cy: -2, rx: 178, k: .36, H: 118, L: 54, W: 11.5, n: 5, seed: 21, bul: .22, forma: 1.1, luz0: .4, dens: .8 }); lamina(x, 34, -122, 27, .5, .72); // granos que asoman por el labio
  [[-172, 22, 1.2], [-150, 48, 1.9], [-186, -6, .5], [-120, 60, 1.35], [-60, 66, .3], [-94, 58, 2.4], [30, 66, -.2]].forEach(([a, b, r], i) => grano(x, a, b, 52, 11.5, r, .86 - i * .02, .04)); }, 1240, 640);

// ================= 5 · vapor =================
const PUFF = capa(x => { x.fillStyle = RG(x, 80, 80, 78, [[0, 'rgba(255,255,255,.5)'], [.5, 'rgba(255,255,255,.18)'], [1, 'rgba(255,255,255,0)']]); x.fillRect(0, 0, 160, 160); }, 160, 160);
const vapor = (x, xs, y, yMin, t, k = 1) => { xs.forEach((X, i) => { for (let j = 0; j < 13; j++) { const u = ((j + t * 2.1 + i * .37 + 1300) % 13) / 13, r = 26 + u * 58; x.globalAlpha = k * .42 * Math.sin(PI * Math.min(1, u * 1.05)) * (1 - u * .35); const Y = lerp(y, yMin + r, u); x.drawImage(PUFF, X + Math.sin(u * 7 + i * 2 + t * .8) * (10 + u * 34) - r, Y - r, r * 2, r * 2); } }); x.globalAlpha = 1; };

// ================= 6 · los dos platos =================
const VA = { cx: 520, cy: 1130, rx: 450, k: .36, H: 262, g: 30, col: ['#E08A54', '#C4632F', '#7E3413', '#D0702F', '#7A3512'], vidrio: '#8C3A12', seed: 4 };
const MA = { cx: 520, cy: 1138, rx: 418, k: .37, H: 196, L: 58, W: 12, n: 5, seed: 8, bul: .2, forma: 1.15, luz0: .35, dens: .7, borde: .95 };
const GA = monte(MA);
const adorno = (x, G, L) => L.forEach(([u, v, tipo, s, r]) => { const [a, b] = G.en(u, v); if (tipo === 'l') laurel(x, a, b - s * .12, s, r, { k: .8 }); else lamina(x, a, b - s * .2, s * 1.12, r, .82, tipo); });
const memo = {}, una = (k, f) => memo[k] || (memo[k] = f());
const platoA = () => una('A', () => capa(x => { sombraSuelo(x, 560, 1428, 400, 62, .7); sombraSuelo(x, 530, 1408, 240, 44, .7, 10); cuenco(x, VA); borr(x, 14, () => { x.fillStyle = 'rgba(40,14,2,.55)'; elip(x, 530, 1150, 414, 140); x.fill(); }); monton(x, MA);
  adorno(x, GA, [[-.42, -.02, 'l', 92, -.5], [-.6, .3, 1, 30, .4], [-.18, .34, .95, 33, 2.3], [.12, -.1, 1, 28, 1.2], [.36, .42, 1, 32, -.4], [-.3, .72, .9, 28, 3], [.66, .16, 1, 29, .9], [.1, .7, 1, 26, .2]]); }));

// segundo plano: el mismo cuenco, más cerca, y un tenedor que lo ahueca
const VB = { ...VA, cx: 520, cy: 1180, rx: 548, k: .35, H: 322, g: 37 };
const MB = { cx: 520, cy: 1191, rx: 512, k: .36, H: 262, L: 78, W: 16, n: 5, seed: 15, bul: .22, forma: 1.1, luz0: .35, dens: .72, borde: .95 };
const GB = monte(MB);
const platoB = () => una('B', () => capa(x => { sombraSuelo(x, 550, 1540, 440, 60, .7); cuenco(x, VB); borr(x, 18, () => { x.fillStyle = 'rgba(40,14,2,.55)'; elip(x, 530, 1206, 508, 172); x.fill(); }); monton(x, MB);
  adorno(x, GB, [[-.5, .1, 'l', 118, -.45], [-.62, .5, 1, 44, .4], [-.2, .5, .95, 46, 2.3], [.02, .02, 1, 40, 1.2], [.3, .72, 1, 45, -.4], [.72, .3, 1, 42, .9]]); }));
// tenedor de servir con granos entre las púas; (0,0) = punta de las púas, mango hacia arriba a la derecha
const TENE = capa(x => { x.translate(120, 520);
  con(x, () => { x.rotate(rad(-28)); const f = d => { x.beginPath(); x.moveTo(980, -20 + d); x.lineTo(420, -15 + d); x.bezierCurveTo(350, -14 + d, 330, -70 + d, 262, -72 + d); for (let i = 0; i < 4; i++) { const y = -72 + i * 41 + d; x.lineTo(14, y + 6 - (1.5 - i) * 4); x.quadraticCurveTo(-2, y + 11, 14, y + 17 - (1.5 - i) * 4); if (i < 3) { x.lineTo(196, y + 21); x.quadraticCurveTo(212, y + 31, 196, y + 41); } } x.lineTo(262, 72 + d); x.bezierCurveTo(330, 70 + d, 350, 14 + d, 420, 15 + d); x.lineTo(980, 20 + d); x.closePath(); };
    x.fillStyle = '#3F4B55'; f(11); x.fill(); f(0); x.fillStyle = LG(x, 0, -72, 0, 72, [[0, '#FFFFFF'], [.4, '#C9D3DB'], [.7, '#8795A1'], [1, '#D5DDE3']]); x.fill(); x.strokeStyle = 'rgba(255,255,255,.95)'; x.lineWidth = 5; x.beginPath(); x.moveTo(970, -11); x.lineTo(420, -7); x.bezierCurveTo(345, -6, 326, -60, 262, -62); x.stroke(); });
  x.translate(118, -92); monton(x, { cx: 0, cy: 0, rx: 150, k: .5, H: 92, L: 80, W: 16.5, n: 6, seed: 33, bul: .24, forma: 1, luz0: .42, dens: .9 }); lamina(x, 30, -96, 36, .5, 1);
  [[-150, 10, 2.5], [-110, 70, 1.8], [-40, 92, 1.3], [40, 88, .5], [120, 40, -.3], [-160, -26, .5]].forEach(([a, b, r], i) => grano(x, a, b, 80, 16.5, r, .85, .03)); }, 1100, 760);
