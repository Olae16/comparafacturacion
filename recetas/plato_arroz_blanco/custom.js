// Arroz blanco suelto (P4). Dibujo propio en canvas 2D dentro de engine.html; ninguna imagen externa. Se genera con montar.sh a partir de src/.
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
// ================= 7 · cacharros de los pasos =================
// cazuela esmaltada: K = { cx, cy, rx, ry, H }. Primero la cazuela, luego lo de dentro recortado con dentroCaz
const CZ = { cx: 540, cy: 960, rx: 392, ry: 150, H: 235 };
const paredCaz = (x, K) => { x.beginPath(); x.moveTo(K.cx - K.rx, K.cy); x.bezierCurveTo(K.cx - K.rx, K.cy + K.H * .55, K.cx - K.rx * .99, K.cy + K.H * .82, K.cx - K.rx * .93, K.cy + K.H * .98); x.bezierCurveTo(K.cx - K.rx * .78, K.cy + K.H + K.ry * .98, K.cx + K.rx * .78, K.cy + K.H + K.ry * .98, K.cx + K.rx * .93, K.cy + K.H * .98); x.bezierCurveTo(K.cx + K.rx * .99, K.cy + K.H * .82, K.cx + K.rx, K.cy + K.H * .55, K.cx + K.rx, K.cy); x.ellipse(K.cx, K.cy, K.rx, K.ry, 0, 0, PI); x.closePath(); };
function cazuela(x, K, som = 1) {
  const { cx, cy, rx, ry, H } = K; if (som) sombraSuelo(x, cx + 16, cy + H + ry * .72, rx * .95, ry * .5, .7);
  [-1, 1].forEach(d => con(x, () => { x.translate(cx + d * rx * .985, cy + H * .3); x.scale(d, 1); const a = () => { x.beginPath(); x.moveTo(-14, -30); x.bezierCurveTo(48, -46, 82, -30, 80, 4); x.bezierCurveTo(78, 36, 36, 42, -16, 34); }; x.strokeStyle = '#6E3C06'; x.lineWidth = 34; a(); x.stroke(); x.strokeStyle = d < 0 ? '#F0AE35' : '#C67F18'; x.lineWidth = 25; a(); x.stroke(); x.strokeStyle = 'rgba(255,240,196,.75)'; x.lineWidth = 6; x.beginPath(); x.moveTo(-4, -37); x.bezierCurveTo(44, -50, 74, -36, 78, -10); x.stroke(); }));
  paredCaz(x, K); x.fillStyle = LG(x, cx - rx, 0, cx + rx, 0, [[0, '#B87413'], [.09, '#F0B03A'], [.28, '#FFD171'], [.5, '#EBA72F'], [.8, '#B87212'], [1, '#7C4706']]); x.fill();
  con(x, () => { paredCaz(x, K); x.clip(); x.fillStyle = LG(x, 0, cy + ry * .5, 0, cy + H + ry, [[0, 'rgba(70,30,0,0)'], [.6, 'rgba(70,30,0,.14)'], [1, 'rgba(50,20,0,.68)']]); x.fillRect(cx - rx, cy, rx * 2, H + ry);
    borr(x, 9, () => { x.strokeStyle = 'rgba(255,253,240,.9)'; x.lineWidth = 20; x.beginPath(); x.moveTo(cx - rx * .8, cy + ry * .82); x.quadraticCurveTo(cx - rx * .79, cy + H * .8, cx - rx * .66, cy + H * 1.04); x.stroke(); x.strokeStyle = 'rgba(255,236,190,.35)'; x.lineWidth = 26; x.beginPath(); x.moveTo(cx + rx * .74, cy + ry * .9); x.lineTo(cx + rx * .7, cy + H); x.stroke(); });
    x.strokeStyle = 'rgba(110,60,4,.35)'; x.lineWidth = 4; elip(x, cx, cy + 24, rx, ry, 0, 0, PI); x.stroke(); });
  elip(x, cx, cy, rx, ry); x.fillStyle = LG(x, cx - rx, 0, cx + rx, 0, [[0, '#E3A02B'], [.25, '#FFE7AE'], [.55, '#F2B545'], [1, '#A2630D']]); x.fill();
  elip(x, cx, cy + 3, rx - 16, ry - 11); x.fillStyle = LG(x, cx - rx, cy - ry, cx + rx * .5, cy + ry, [[0, '#17110D'], [.5, '#33271F'], [1, '#594538']]); x.fill();
}
const dentroCaz = (x, K, fn) => con(x, () => { elip(x, K.cx, K.cy + 3, K.rx - 17, K.ry - 12); x.clip(); fn(); con(x, () => { x.lineWidth = 34; x.filter = 'blur(12px)'; x.strokeStyle = 'rgba(20,10,4,.6)'; elip(x, K.cx, K.cy - 10, K.rx - 8, K.ry - 4, 0, PI, TAU); x.stroke(); }); });
// arroz dentro de la cazuela (H bajo); hu: subida respecto al borde
const enCaz = (K, tono, dy, H, seed, L = 44, W = 10, dens = .75) => ({ cx: K.cx, cy: K.cy + dy, rx: K.rx - 24, k: (K.ry - 14) / (K.rx - 24), H, L, W, n: 4, seed, bul: .32, forma: .7, luz0: .36, dens, tono, borde: .99 });
// caída de granos: S = { x0, x1, y0, vx }, suelo(X) da la altura a la que se posan
function caen(x, S, suelo, t, o = {}) {
  const n = o.n || 34, dur = o.dur || .62, L = o.L || 52, W = o.W || 11.5, g = o.g || 2100;
  for (let i = 0; i < n; i++) { const c = t / dur + i / n + 20, ci = Math.floor(c), u = c - ci, R = RNG(i * 131 + ci * 17 + 7), T = u * dur, a = R(), X = lerp(S.x0, S.x1, a) + ((S.vx || 0) + (R() - .5) * (o.abre || 60)) * T, Y = lerp(S.y0, S.y1 ?? S.y0, a) + (o.v0 ?? 150) * T + g * T * T / 2, gi = R() * TAU + (R() - .5) * 9 * T, lu = .66 + R() * .2;
    if (o.t0 != null && (t - T < o.t0 || t - T > (o.t1 ?? 1e9))) continue; if (Y > suelo(X)) continue; grano(x, X, Y, L * (.88 + R() * .24), W, gi, lu, .03, { tono: o.tono, somb: 'rgba(60,40,18,.3)' }); }
}
// agua: superficie con brillo; turb 0 clara … 1 blanca de almidón
function agua(x, cx, cy, rx, ry, turb, t, hierve = 0) {
  con(x, () => { elip(x, cx, cy, rx, ry); x.clip(); x.fillStyle = LG(x, cx - rx, cy - ry, cx + rx, cy + ry, [[0, `rgba(${hexA(hexMix('#A9D3D6', '#F3EEDF', turb), 1).slice(5, -3)},${lerp(.26, .95, turb)})`], [1, `rgba(${hexA(hexMix('#5E9CA6', '#DDD5C0', turb), 1).slice(5, -3)},${lerp(.4, .95, turb)})`]]); x.fillRect(cx - rx, cy - ry, rx * 2, ry * 2);
    for (let i = 0; i < 7; i++) { const u = i / 7, y = cy - ry * .8 + u * ry * 1.7, w = rx * (.16 + .1 * Math.sin(i * 2.1 + t)); x.strokeStyle = `rgba(255,255,255,${.35 + .2 * Math.sin(t * 2.4 + i)})`; x.lineWidth = 4; const X = cx + rx * .62 * Math.sin(i * 2.4 + t * .35); x.beginPath(); x.moveTo(X - w, y); x.quadraticCurveTo(X, y + 9 * Math.sin(t * 3 + i), X + w, y); x.stroke(); }
    if (hierve > 0) for (let i = 0; i < 46; i++) { const c = t * 2.6 + i * .618, ci = Math.floor(c), u = c - ci, R = RNG(i * 97 + ci), a = R() * TAU, r = Math.sqrt(R()) * .93, q = (10 + R() * 24) * Math.sin(PI * Math.min(1, u * 1.2)) * hierve, X = cx + Math.cos(a) * r * rx, Y = cy + Math.sin(a) * r * ry; if (q < 2) continue; x.fillStyle = 'rgba(255,255,255,.3)'; elip(x, X, Y, q, q * .7); x.fill(); x.strokeStyle = 'rgba(255,255,255,.85)'; x.lineWidth = 2.5; x.stroke(); x.fillStyle = '#fff'; elip(x, X - q * .35, Y - q * .3, q * .22, q * .13); x.fill(); }
  });
  x.strokeStyle = 'rgba(255,255,255,.6)'; x.lineWidth = 3; elip(x, cx, cy, rx - 2, ry - 2, 0, rad(15), rad(165)); x.stroke();
}
const ondas = (x, cx, cy, r, t) => { for (let i = 0; i < 3; i++) { const u = (t * 1.7 + i / 3) % 1; x.strokeStyle = `rgba(255,255,255,${(1 - u) * .85})`; x.lineWidth = 6 * (1 - u) + 1; elip(x, cx, cy, r * (.3 + u), r * .34 * (.3 + u)); x.stroke(); } };
function chorro(x, x0, y0, x1, y1, w, t, k0 = 0, k1 = 1) {
  if (k1 <= k0) return; const L = [], D = [], N = 26; for (let i = 0; i <= N; i++) { const u = lerp(k0, k1, i / N), X = lerp(x0, x1, 1 - Math.pow(1 - Math.min(1, u * 1.7), 2)), Y = y0 + (y1 - y0) * Math.pow(u, 1.45), a = w * (1 - .3 * u) / 2 + Math.sin(u * 16 - t * 22) * w * .05; L.push([X - a, Y]); D.unshift([X + a, Y]); }
  const a = Math.min(x0, x1) - w / 2, b = Math.max(x0, x1) + w / 2; pts(x, [...L, ...D]); x.fillStyle = LG(x, a, 0, b, 0, [[0, 'rgba(236,250,252,.92)'], [.4, 'rgba(158,209,216,.72)'], [.7, 'rgba(224,245,248,.85)'], [1, 'rgba(110,170,182,.85)']]); x.fill(); x.strokeStyle = 'rgba(255,255,255,.95)'; x.lineWidth = w * .12; pts(x, L.map(q => [q[0] + w * .24, q[1]]), false); x.stroke();
}
// báscula de cocina con pantalla
function bascula(x, cx, y, w, txt) {
  sombraSuelo(x, cx, y + 175, w * .62, 40, .7); const f = () => { x.beginPath(); x.moveTo(cx - w * .43, y + 14); x.lineTo(cx + w * .43, y + 14); x.quadraticCurveTo(cx + w * .5, y + 24, cx + w * .54, y + 130); x.quadraticCurveTo(cx + w * .55, y + 172, cx + w * .5, y + 172); x.lineTo(cx - w * .5, y + 172); x.quadraticCurveTo(cx - w * .55, y + 172, cx - w * .54, y + 130); x.quadraticCurveTo(cx - w * .5, y + 24, cx - w * .43, y + 14); };
  f(); x.fillStyle = LG(x, cx - w / 2, 0, cx + w / 2, 0, [[0, '#D9CDB6'], [.25, '#FFFAEE'], [.6, '#F0E6D2'], [1, '#A89A80']]); x.fill(); con(x, () => { f(); x.clip(); x.fillStyle = LG(x, 0, y, 0, y + 172, [[0, 'rgba(60,40,16,.4)'], [.2, 'rgba(60,40,16,0)'], [.8, 'rgba(60,40,16,.05)'], [1, 'rgba(60,40,16,.45)']]); x.fillRect(cx - w, y, w * 2, 180); });
  elip(x, cx, y + 12, w * .47, 44); x.fillStyle = '#5B6872'; x.fill(); elip(x, cx, y, w * .47, 44); x.fillStyle = LG(x, cx - w * .47, 0, cx + w * .47, 0, ACERO); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 3; elip(x, cx, y, w * .465, 42, 0, .2, PI - .2); x.stroke();
  x.fillStyle = '#0B1F1A'; x.beginPath(); x.roundRect(cx - 152, y + 62, 304, 92, 18); x.fill(); x.strokeStyle = 'rgba(255,255,255,.5)'; x.lineWidth = 3; x.stroke(); x.fillStyle = '#FFD063'; x.font = '800 70px Inter'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, cx, y + 111); x.textBaseline = 'alphabetic';
}
// bolsa de papel de arroz; (0,0) = boca, se dibuja boca arriba
const BOLSA = capa(x => { x.translate(210, 60); const f = () => { x.beginPath(); x.moveTo(-120, 8); for (let i = 0; i <= 12; i++) x.lineTo(-120 + i * 20, i % 2 ? -8 : 6); x.bezierCurveTo(134, 120, 128, 300, 140, 420); x.quadraticCurveTo(0, 446, -140, 420); x.bezierCurveTo(-128, 300, -134, 120, -120, 8); x.closePath(); };
  f(); x.fillStyle = LG(x, -140, 0, 140, 0, [[0, '#A97C48'], [.2, '#E4BE88'], [.5, '#D5A768'], [.8, '#B98848'], [1, '#7C5526']]); x.fill(); con(x, () => { f(); x.clip(); [[-60, 0, -84, 430], [52, 0, 88, 430], [-20, 200, 40, 430]].forEach(([a, b, c, d]) => { x.strokeStyle = 'rgba(80,48,14,.35)'; x.lineWidth = 7; x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo((a + c) / 2 + 14, 200, c, d); x.stroke(); x.strokeStyle = 'rgba(255,236,200,.5)'; x.lineWidth = 4; x.beginPath(); x.moveTo(a + 7, b); x.quadraticCurveTo((a + c) / 2 + 21, 200, c + 7, d); x.stroke(); });
    x.fillStyle = '#17473B'; x.fillRect(-150, 150, 300, 130); x.fillStyle = '#F0B03A'; x.fillRect(-150, 150, 300, 7); x.fillRect(-150, 273, 300, 7); x.fillStyle = '#FFF6E2'; x.font = '800 47px Inter'; x.textAlign = 'center'; x.fillText('BASMATI', 0, 232); });
}, 420, 540);
// grifo: baja por la derecha; (0,0) = boca
function grifo(x) { const c = () => { x.beginPath(); x.moveTo(0, -4); x.lineTo(0, -44); x.bezierCurveTo(0, -112, 62, -120, 120, -118); x.lineTo(620, -118); }; x.lineCap = 'butt'; x.strokeStyle = '#3F4B55'; x.lineWidth = 70; c(); x.stroke(); x.strokeStyle = LG(x, 0, -150, 0, -86, [[0, '#8794A0'], [.3, '#FFFFFF'], [.6, '#B1BDC7'], [1, '#6B7884']]); x.lineWidth = 60; c(); x.stroke(); x.fillStyle = LG(x, -38, 0, 38, 0, ACERO); x.beginPath(); x.roundRect(-38, -34, 76, 38, 8); x.fill(); x.strokeStyle = 'rgba(255,255,255,.9)'; x.lineWidth = 7; x.beginPath(); x.moveTo(-14, -40); x.bezierCurveTo(-12, -120, 50, -134, 120, -134); x.lineTo(620, -134); x.stroke(); x.lineCap = 'round'; }
// jarra medidora de cristal; (0,0) = pico (arriba a la izquierda), boca arriba; se vierte hacia la izquierda
function jarraM(x, an, n) {
  con(x, () => { x.rotate(rad(an)); const f = () => { x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(34, 26, 40, 60); x.lineTo(62, 330); x.quadraticCurveTo(66, 356, 100, 358); x.lineTo(286, 358); x.quadraticCurveTo(320, 356, 324, 330); x.lineTo(346, 14); x.quadraticCurveTo(170, 44, 0, 0); x.closePath(); };
    x.strokeStyle = 'rgba(190,226,230,.75)'; x.lineWidth = 26; x.beginPath(); x.moveTo(340, 70); x.bezierCurveTo(440, 60, 440, 280, 330, 270); x.stroke(); x.strokeStyle = 'rgba(255,255,255,.85)'; x.lineWidth = 6; x.stroke();
    f(); x.fillStyle = 'rgba(210,238,240,.26)'; x.fill();
    con(x, () => { f(); x.clip(); x.rotate(rad(-an)); const y = lerp(420, 8, n), sn = Math.sin(rad(an)), base = an < -5 ? lerp(300, 6, n) : y; x.fillStyle = 'rgba(126,196,208,.62)'; x.fillRect(-700, base, 1700, 1200); x.fillStyle = 'rgba(255,255,255,.75)'; x.fillRect(-700, base, 1700, 6); });
    x.strokeStyle = 'rgba(255,255,255,.9)'; x.lineWidth = 4; for (let i = 0; i < 6; i++) { x.beginPath(); x.moveTo(300 + 0 - i * -4, 316 - i * 46); x.lineTo(300 - (i % 2 ? 34 : 56) + i * 4, 316 - i * 46); x.stroke(); }
    x.strokeStyle = 'rgba(255,255,255,.95)'; x.lineWidth = 6; f(); x.stroke(); x.strokeStyle = 'rgba(255,255,255,.8)'; x.lineWidth = 12; x.beginPath(); x.moveTo(84, 90); x.lineTo(98, 300); x.stroke(); });
}
// cuchara de madera: (0,0) = pala dentro del arroz
function palo(x, an) { con(x, () => { x.rotate(rad(an)); x.fillStyle = LG(x, -22, 0, 22, 0, [[0, '#E6B577'], [.4, '#C98A45'], [1, '#7C4A18']]); x.beginPath(); x.moveTo(-16, -120); x.lineTo(-13, -620); x.quadraticCurveTo(0, -640, 13, -620); x.lineTo(16, -120); x.bezierCurveTo(52, -80, 48, 20, 0, 30); x.bezierCurveTo(-48, 20, -52, -80, -16, -120); x.closePath(); x.fill(); x.strokeStyle = 'rgba(70,36,8,.55)'; x.lineWidth = 3; x.stroke(); x.strokeStyle = 'rgba(255,234,196,.75)'; x.lineWidth = 5; x.beginPath(); x.moveTo(-7, -600); x.lineTo(-8, -120); x.stroke(); }); }
// fogón de gas con llama: f 0 apagada … 1 fuerte
function fogon(x, cx, cy, f, t) {
  sombraSuelo(x, cx, cy + 34, 330, 40, .7); elip(x, cx, cy + 14, 250, 44); x.fillStyle = '#12100F'; x.fill(); elip(x, cx, cy, 236, 38); x.fillStyle = LG(x, cx - 236, 0, cx + 236, 0, [[0, '#2B2A2A'], [.3, '#6A6867'], [1, '#1B1A1A']]); x.fill();
  if (f > .01) { x.globalCompositeOperation = 'lighter'; borr(x, 18, () => { x.fillStyle = `rgba(60,130,255,${.35 * f})`; elip(x, cx, cy - 20, 280, 60 * f + 14); x.fill(); }); for (let i = 0; i < 21; i++) { const a = PI * (i + .5) / 21, X = cx + Math.cos(a) * 222, Y = cy + Math.sin(a) * 34 - 6, h = lerp(16, 84, f) * (.85 + .18 * Math.sin(t * 19 + i * 2.7)) * (.8 + .2 * Math.sin(a)), w = lerp(9, 16, f), inc = Math.cos(a) * h * .35; x.fillStyle = LG(x, 0, Y, 0, Y - h, [[0, 'rgba(40,110,255,.95)'], [.55, 'rgba(90,180,255,.8)'], [1, 'rgba(190,230,255,0)']]); x.beginPath(); x.moveTo(X - w, Y); x.quadraticCurveTo(X - w + inc * .4, Y - h * .6, X + inc, Y - h); x.quadraticCurveTo(X + w + inc * .4, Y - h * .6, X + w, Y); x.quadraticCurveTo(X, Y + 7, X - w, Y); x.fill(); } x.globalCompositeOperation = 'source-over'; }
}
const rejilla = (x, cx, cy) => { [-1, 1].forEach(d => { x.strokeStyle = '#0C0B0B'; x.lineWidth = 20; x.beginPath(); x.moveTo(cx + d * 300, cy + 26); x.lineTo(cx + d * 292, cy - 34); x.lineTo(cx + d * 170, cy - 26); x.stroke(); x.strokeStyle = 'rgba(255,255,255,.28)'; x.lineWidth = 4; x.beginPath(); x.moveTo(cx + d * 288, cy - 40); x.lineTo(cx + d * 172, cy - 32); x.stroke(); }); };
// tapa de cristal: cúpula, aro de acero, pomo y gotas
function tapa(x, K, dy = 0, gotas = 0, dx = 0) {
  const { rx, ry } = K, cx = K.cx + dx, cy = K.cy + dy, h = rx * .42, f = () => { x.beginPath(); x.moveTo(cx - rx + 4, cy); x.bezierCurveTo(cx - rx * .86, cy - h * .95, cx - rx * .42, cy - h - ry * .72, cx, cy - h - ry * .72); x.bezierCurveTo(cx + rx * .42, cy - h - ry * .72, cx + rx * .86, cy - h * .95, cx + rx - 4, cy); x.ellipse(cx, cy, rx - 4, ry - 2, 0, 0, PI); x.closePath(); };
  f(); x.fillStyle = LG(x, cx - rx, cy - h, cx + rx, cy, [[0, 'rgba(226,246,246,.3)'], [.5, 'rgba(226,246,246,.1)'], [1, 'rgba(180,220,222,.26)']]); x.fill();
  con(x, () => { f(); x.clip(); if (gotas > 0) { const R = RNG(12); for (let i = 0; i < 70; i++) { const a = R() * TAU, r = Math.sqrt(R()), X = cx + Math.cos(a) * r * rx * .9, Y = cy - h * .5 + Math.sin(a) * r * h * .9, q = 3 + R() * 6; x.globalAlpha = gotas * .8; x.fillStyle = 'rgba(235,250,250,.6)'; elip(x, X, Y, q, q * 1.15); x.fill(); x.fillStyle = '#fff'; elip(x, X - q * .3, Y - q * .35, q * .3, q * .3); x.fill(); } x.globalAlpha = 1; }
    borr(x, 8, () => { x.strokeStyle = 'rgba(255,255,255,.75)'; x.lineWidth = 26; x.beginPath(); x.moveTo(cx - rx * .76, cy - h * .42); x.quadraticCurveTo(cx - rx * .6, cy - h * 1.02, cx - rx * .26, cy - h * 1.26); x.stroke(); x.strokeStyle = 'rgba(255,255,255,.35)'; x.lineWidth = 16; x.beginPath(); x.moveTo(cx + rx * .8, cy - h * .3); x.quadraticCurveTo(cx + rx * .7, cy - h * .7, cx + rx * .5, cy - h * .96); x.stroke(); }); });
  x.strokeStyle = 'rgba(240,252,252,.6)'; x.lineWidth = 4; f(); x.stroke();
  x.strokeStyle = '#56636E'; x.lineWidth = 19; elip(x, cx, cy + 3, rx - 2, ry); x.stroke(); x.strokeStyle = LG(x, cx - rx, 0, cx + rx, 0, ACERO); x.lineWidth = 13; elip(x, cx, cy, rx - 2, ry); x.stroke();
  const yp = cy - h - ry * .72 + 14; x.fillStyle = LG(x, cx - 40, 0, cx + 40, 0, ACERO); x.beginPath(); x.roundRect(cx - 24, yp - 24, 48, 34, 6); x.fill(); elip(x, cx, yp - 34, 58, 25); x.fillStyle = LG(x, cx - 58, yp - 60, cx + 50, yp - 10, [[0, '#6A5A50'], [.4, '#2B211C'], [1, '#0E0A08']]); x.fill(); x.fillStyle = 'rgba(255,255,255,.65)'; elip(x, cx - 20, yp - 45, 20, 5, -.12); x.fill();
}
// temporizador: aro que se completa y la cifra
function reloj(x, cx, cy, r, k, txt, esc = 1) {
  if (esc <= .01) return; con(x, () => { x.translate(cx, cy); x.scale(esc, esc); borr(x, 14, () => { x.fillStyle = 'rgba(2,14,10,.6)'; elip(x, 6, 14, r * 1.05, r * 1.05); x.fill(); }); elip(x, 0, 0, r, r); x.fillStyle = LG(x, -r, -r, r, r, [[0, '#FFFFFF'], [.6, '#F6EDDA'], [1, '#CDBE9F']]); x.fill(); x.lineWidth = r * .15; x.strokeStyle = '#D9CCB0'; elip(x, 0, 0, r * .82, r * .82); x.stroke(); x.lineCap = 'butt'; x.strokeStyle = '#D0602A'; elip(x, 0, 0, r * .82, r * .82, 0, -PI / 2, -PI / 2 + TAU * clamp(k, .001, 1)); x.stroke(); x.lineCap = 'round';
    x.fillStyle = '#173A30'; x.textAlign = 'center'; const [a, b] = txt.split(' '); x.font = `800 ${r * .72}px Inter`; x.fillText(a, 0, r * .16); x.font = `800 ${r * .3}px Inter`; x.fillText(b, 0, r * .48); });
}
function salvamantel(x, cx, cy, rx) { const ry = rx * .3; sombraSuelo(x, cx + 10, cy + 34, rx * 1.0, ry, .7); elip(x, cx, cy + 22, rx, ry); x.fillStyle = '#5B3110'; x.fill(); elip(x, cx, cy, rx, ry); x.fillStyle = LG(x, cx - rx, cy - ry, cx + rx, cy + ry, [[0, '#DCA765'], [.5, '#B97B3A'], [1, '#855020']]); x.fill(); con(x, () => { elip(x, cx, cy, rx, ry); x.clip(); const R = RNG(6); for (let i = 0; i < 40; i++) { const y = cy - ry + R() * ry * 2; x.strokeStyle = R() < .5 ? 'rgba(80,40,10,.25)' : 'rgba(255,226,170,.22)'; x.lineWidth = 2 + R() * 4; x.beginPath(); x.moveTo(cx - rx, y); x.bezierCurveTo(cx - rx * .3, y + 14 * (R() - .5), cx + rx * .3, y + 14 * (R() - .5), cx + rx, y); x.stroke(); } }); x.strokeStyle = 'rgba(255,232,190,.7)'; x.lineWidth = 4; elip(x, cx, cy, rx - 3, ry - 2, 0, .3, PI - .3); x.stroke(); }
// ================= 8 · montaje =================
const CIF = [[['doscientos', 'gramos'], '200 g'], [['cuatrocientos', 'mililitros'], '400 ml'], [['diez', 'minutos,'], '10 minutos,'], [['cinco', 'minutos'], '5 minutos'], [['un', 'minuto.'], '1 minuto.'], [['dos', 'dientes'], '2 dientes'], [['una', 'hoja'], '1 hoja']];
R.scenes.forEach(s => { s.vw = s.words || []; const o = []; for (let i = 0; i < s.vw.length;) { const c = CIF.find(([k]) => k.every((x, j) => s.vw[i + j] && s.vw[i + j].w.toLowerCase() === x)); if (c) { o.push({ w: c[1].replace(' ', '\u00a0'), start: s.vw[i].start, end: s.vw[i + c[0].length - 1].end }); i += c[0].length; } else o.push(s.vw[i++]); } s.words = o; if (s.illus) s.illus.scene = s; });
const at = (s, re, n = 0) => { const w = s.vw.filter(w => re.test(w.w))[n]; return w ? w.start - s.start : 1e9; };
const lienzo = box => { box.parentNode.insertBefore(box, box.parentNode.firstChild); const x = cv(); x.canvas.style.cssText = 'position:absolute;left:0;top:0'; box.appendChild(x.canvas); return x; };
const cam = (x, z, fx, fy, fn) => { x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.clearRect(0, 0, 1080, 1920); x.setTransform(z, 0, 0, z, fx * (1 - z), fy * (1 - z)); fn(); x.setTransform(1, 0, 0, 1, 0, 0); };
const cuadro = (x, lt, D, fn, z = .03) => cam(x, 1 + z * lt / D, 540, 1050, fn);
const etq = (E, k) => { E.style.opacity = k > 0 ? 1 : 0; E.style.transform = `scale(${Math.max(.01, eBack(clamp(k))).toFixed(3)})`; };
// fondo: verde botella con un foco de luz detrás del plato
document.getElementById('deco').appendChild(capa(x => { x.fillStyle = LG(x, 0, 0, 0, 1920, [[0, '#0E4437'], [.5, '#12493C'], [.76, '#0B352B'], [1, '#07261F']]); x.fillRect(0, 0, 1080, 1920); x.fillStyle = RG(x, 460, 830, 860, [[0, 'rgba(74,156,126,.5)'], [1, 'rgba(74,156,126,0)']]); x.fillRect(0, 0, 1080, 1920); con(x, () => { x.scale(1, .3); x.fillStyle = RG(x, 540, 4650, 760, [[0, 'rgba(120,190,150,.24)'], [1, 'rgba(120,190,150,0)']]); x.fillRect(0, 3000, 1080, 3400); }); })).style.cssText = 'position:absolute;left:0;top:0';

const sueloA = X => { const u = clamp((X - MA.cx) / MA.rx, -.95, .95); return MA.cy - GA.h(u, .05) + 22; };
const sueloB = X => { const u = clamp((X - MB.cx) / MB.rx, -.95, .95); return MB.cy - GB.h(u, .1) + 40; };
// toma A: la cuchara sube y se inclina; el arroz cae suelto
function tomaA(x, lt, t, z, sube) {
  const k = ss(p(lt, -.3, sube)), sy = lerp(6, -34, k), an = lerp(-5, -13, k), ox = 640, oy = 744 + sy, lip = a => [ox + Math.cos(rad(an)) * a - Math.sin(rad(an)) * 40, oy + Math.sin(rad(an)) * a + Math.cos(rad(an)) * 40];
  cam(x, z, 540, 860, () => { x.drawImage(platoA(), 0, 0); con(x, () => { x.beginPath(); x.rect(0, 0, 1080, 1160); x.clip(); borr(x, 16, () => { x.fillStyle = 'rgba(96,66,34,.34)'; elip(x, 610, 1010, 180, 50); x.fill(); }); }); vapor(x, [250, 400], 900, 640, t, .9);
    const [ax, ay] = lip(-196), [bx, by] = lip(-70); caen(x, { x0: ax + 6, x1: bx, y0: ay - 26, y1: by + 14, vx: -110 }, X => sueloA(X), t, { n: 34, dur: .66, g: 800, abre: 330, L: 54 });
    con(x, () => { x.translate(ox, oy); x.rotate(rad(an)); x.drawImage(CUCH, -330, -420); }); vapor(x, [820], 900, 680, t, .4); });
}
// toma B: más cerca, el tenedor ahueca
function tomaB(x, lt, t, z) {
  const k = ss(p(lt, -.1, 1.3)), dy = lerp(70, -20, k), an = lerp(4, -5, k), ox = 560, oy = 945 + dy;
  cam(x, z, 540, 1100, () => { con(x, () => { x.translate(0, -30); x.drawImage(platoB(), 0, 0); vapor(x, [150, 330], 960, 700, t, .9);
    caen(x, { x0: ox + 10, x1: ox + 230, y0: oy + 10, y1: oy - 40, vx: -30 }, X => sueloB(X), t, { n: 34, dur: .55, g: 1000, abre: 300, L: 76, W: 15.5 });
    con(x, () => { x.translate(ox, oy); x.rotate(rad(an)); x.drawImage(TENE, -120, -520); }); }); });
}
// la cazuela con el arroz ya hecho
const KT = { cx: 540, cy: 950, rx: 385, ry: 154, H: 215 };
const MK = { ...enCaz(KT, COCIDO, 8, 105, 44, 56, 12, .74), bul: .3 }, GK = monte(MK);
const hecho = () => una('K', () => capa(x => { salvamantel(x, KT.cx, KT.cy + KT.H + 74, 412); cazuela(x, KT, 0); x.save(); x.beginPath(); x.rect(0, 0, 1080, KT.cy + 1); x.ellipse(KT.cx, KT.cy, KT.rx - 12, KT.ry - 8, 0, 0, PI); x.clip(); monton(x, MK); x.restore(); adorno(x, GK, [[-.42, .1, 'l', 96, -.4], [-.66, .42, 1, 32, .4], [-.12, .52, 1, 34, 2.3], [.3, -.2, 1, 30, 1.2], [.52, .5, 1, 33, -.4], [.7, 0, 1, 30, .9]]);
  // borde de delante, por encima del arroz
  con(x, () => { x.lineCap = 'butt'; x.strokeStyle = LG(x, KT.cx - KT.rx, 0, KT.cx + KT.rx, 0, [[0, '#E3A02B'], [.25, '#FFE7AE'], [.55, '#F2B545'], [1, '#A2630D']]); x.lineWidth = 15; elip(x, KT.cx, KT.cy + 2, KT.rx - 8, KT.ry - 5, 0, 0, PI); x.stroke(); }); }));
const conTenedor = (x, lt, t, z = 1) => { const c = lt * 1.15, m = c % 1, k = m < .5 ? ss(m * 2) : 1 - ss((m - .5) * 2), n = Math.floor(c), X = [470, 560, 420, 520, 450][n % 5], X2 = [470, 560, 420, 520, 450][(n + 1) % 5], ox = lerp(X, X2, ss(clamp((m - .5) * 2))), oy = 930 - 125 * k, an = lerp(6, -6, k);
  cam(x, z, 540, 1000, () => { x.drawImage(hecho(), 0, 0); vapor(x, [260, 420, 840], 900, 610, t, 1); caen(x, { x0: ox - 10, x1: ox + 150, y0: oy + 4, y1: oy - 20, vx: -20 }, X => 975 - 60 * (1 - Math.pow((X - 540) / 400, 2)), t, { n: 34, dur: .5, g: 900, abre: 260, L: 56, W: 12 }); con(x, () => { x.translate(ox, oy); x.rotate(rad(an)); x.scale(.72, .72); x.drawImage(TENE, -120, -520); }); }); };

ILL.gancho = (box, o) => { const x = lienzo(box), s = o.scene, c3 = Math.max(2.6, at(s, /^cazuela/i) - .25); platoA(); platoB(); hecho(); return (lt, D, t) => { if (lt < 1.3) tomaA(x, lt, t, lerp(1, 1.14, ss(p(lt, 0, 1.3))), 1.5); else if (lt < c3) tomaB(x, lt - 1.3, t, lerp(1, 1.05, p(lt, 1.3, 1.7))); else conTenedor(x, lt - c3 + .1, t, lerp(1, 1.04, p(lt, c3, 1.8))); }; };
ILL.cierre = box => { const x = lienzo(box); return (lt, D, t) => tomaA(x, lt - .1, t, lerp(1, 1.1, ss(p(lt, 0, D))), 2.2); };
ILL.tenedor = box => { const x = lienzo(box); return (lt, D, t) => conTenedor(x, lt + .15, t, 1 + .06 * lt / D); };

ILL.arroz = box => { const x = lienzo(box), V = { cx: 520, cy: 1010, rx: 330, k: .32, H: 150, g: 22, col: ['#5FA6B8', '#2F7C93', '#12475A', '#E9F1EE', '#1F5F73'], seed: 9 };
  const base = capa(y => { bascula(y, 520, 1190, 640, '200 g'); cuenco(y, V); }), ms = [.35, .55, .78, 1].map((h, i) => capa(y => monton(y, { cx: 520, cy: 1018, rx: lerp(270, 300, h), k: .31, H: 132 * h, L: 40, W: 8.5, n: 4, seed: 60 + i, bul: .15, forma: 1.2, luz0: .36, dens: .8, tono: CRUDO })));
  return (lt, D, t) => cuadro(x, lt, D, () => { const k = p(lt, -.2, 2.6), n = Math.min(3, Math.floor(k * 4)), fin = 2.45, H = [46, 73, 103, 132][n], sal = ss(p(lt, fin + .15, .5)); x.drawImage(base, 0, 0); x.drawImage(ms[n], 0, 0);
    caen(x, { x0: 584, x1: 618, y0: 725, y1: 800, vx: -70 }, X => 1018 - H * (1 - Math.pow((X - 520) / 300, 2)) + 16, t, { n: 120, dur: .36, g: 2600, abre: 120, L: 40, W: 8.5, v0: 40, tono: CRUDO, t0: -9 + t - lt, t1: t - lt + fin });
    if (sal < 1) con(x, () => { x.translate(600 + sal * 620, 715 - sal * 60); x.scale(.78, .78); x.rotate(rad(lerp(-102, -160, sal))); x.rotate(rad(3 * Math.sin(t * 13) * (1 - sal))); x.drawImage(BOLSA, -210, -60); });
    const b = p(lt, 2.9, .9); if (b > 0 && b < 1) con(x, () => { x.globalAlpha = Math.sin(PI * b) * .5; x.globalCompositeOperation = 'lighter'; borr(x, 26, () => { x.fillStyle = '#FFE9B0'; elip(x, lerp(300, 760, b), 930, 60, 90, .4); x.fill(); }); }); }); };

ILL.lavar = box => { const x = lienzo(box), V = { cx: 540, cy: 1000, rx: 430, k: .37, H: 270, g: 20, col: ['#EDF2F5', '#A9B6C0', '#5B6873', '#DCE4E9', '#8D9AA5'], seed: 2 }, W = { cx: 540, cy: 1022, rx: 396, ry: 140 };
  const base = capa(y => { sombraSuelo(y, 556, 1325, 340, 52, .7); cuenco(y, V); }), fondo = capa(y => { elip(y, W.cx, W.cy, W.rx, W.ry); y.clip(); y.fillStyle = '#8F7F5E'; y.fillRect(0, 800, 1080, 500); monton(y, { cx: 540, cy: 1040, rx: 392, k: .355, H: 46, L: 46, W: 9.5, n: 4, seed: 71, bul: .5, forma: .6, luz0: .3, dens: .8, tono: CRUDO }); });
  return (lt, D, t) => cuadro(x, lt, D, () => { const tb = lerp(.93, .04, ss(p(lt, .5, D - 1.5))); x.drawImage(base, 0, 0); x.drawImage(fondo, 0, 0);
    // granos que giran con el agua
    agua(x, W.cx, W.cy, W.rx, W.ry, tb, t); con(x, () => { elip(x, W.cx, W.cy, W.rx - 8, W.ry - 6); x.clip(); const R = RNG(5); for (let i = 0; i < 46; i++) { const r = .3 + R() * .62, a = R() * TAU + t * (1.5 - r), g = R() * 3; grano(x, W.cx + Math.cos(a) * r * W.rx, W.cy + Math.sin(a) * r * W.ry, 44, 9, a + g * .3 + 1.2, .8, .03, { tono: CRUDO, somb: 'rgba(60,50,30,.25)' }); }
      for (let i = 0; i < 6; i++) { x.strokeStyle = `rgba(255,255,255,${.5 * tb + .12})`; x.lineWidth = 8; elip(x, W.cx, W.cy, W.rx * (.25 + i * .12), W.ry * (.25 + i * .12), 0, t * 1.4 + i, t * 1.4 + i + 1.5); x.stroke(); } ondas(x, 540, 1010, 110, t); });
    // agua turbia que rebosa y se va aclarando
    con(x, () => { const c = hexMix('#BFE3E6', '#F1EAD8', tb); [[400, 26, .62], [560, 30, .7], [700, 24, .55]].forEach(([X, w, v], i) => { const y0 = V.cy + V.rx * V.k * Math.sqrt(1 - Math.pow((X - V.cx) / V.rx, 2)) - 10, L = []; for (let j = 0; j <= 10; j++) L.push([X + (540 - X) * .05 * j * .6 + Math.sin(j + t * 6 + i) * 3, y0 + j * 20 * v]); x.lineCap = 'round'; x.strokeStyle = hexA(c, .62); x.lineWidth = w; pts(x, L, false); x.stroke(); x.strokeStyle = 'rgba(255,255,255,.75)'; x.lineWidth = 5; pts(x, L.map(q => [q[0] - w * .25, q[1]]), false); x.stroke(); }); });
    chorro(x, 540, 700, 540, 1012, 44, t); con(x, () => { x.translate(540, 702); grifo(x); }); for (let i = 0; i < 12; i++) { const u = (t * 2.2 + i / 12) % 1, a = i * 2.4; x.fillStyle = 'rgba(235,250,252,.9)'; elip(x, 540 + Math.cos(a) * 120 * u, 1005 - 90 * Math.sin(PI * u) * (.5 + .5 * Math.sin(i)) + 20 * u, 5, 6); x.fill(); } }); };

const ajos = [[-.55, -.1, .3], [-.2, -.5, 1.8], [.2, -.4, .8], [.56, -.15, 2.6], [-.38, .42, 4], [0, .1, 5.2], [.36, .35, 3.1], [.03, .62, .2], [-.72, .25, 2]];
ILL.ajo = (box, o) => { const x = lienzo(box), s = o.scene, ta = at(s, /^arroz/i) - .15, tm = at(s, /^un$/i) - .1, td = at(s, /^dos$/i) - .1, K = CZ, S = { cx: K.cx, cy: K.cy + 40, rx: K.rx - 20, ry: K.ry - 14 }, base = capa(y => cazuela(y, K));
  const ar = [.3, .6, 1].map((h, i) => { const M = { ...enCaz(K, CRUDO, 34, 55 * h, 80 + i, 42, 9, .5 + .3 * h) }; M.rx *= lerp(.5, 1, h); return capa(y => { monton(y, M); adorno(y, monte(M), [[-.5, .2, 1, 30, .4], [.05, .5, 1, 31, 2.3], [.45, -.1, 1, 28, 1.2], [-.1, -.4, 1, 27, 3], [.6, .45, 1, 29, .4]]); }); });
  const E = s.etq.map(h => div('a etq', `<span>${h}</span>`, 'left:0;width:1080px;top:566px;text-align:center', box.parentNode));
  return (lt, D, t) => { cuadro(x, lt, D, () => { x.drawImage(base, 0, 0); const d = ss(p(lt, .3, ta - .5)), ka = p(lt, ta + .15, .9), n = ka <= 0 ? -1 : Math.min(2, Math.floor(ka * 3)); dentroCaz(x, K, () => { elip(x, S.cx, S.cy, S.rx, S.ry); x.fillStyle = LG(x, S.cx - S.rx, S.cy - S.ry, S.cx + S.rx, S.cy + S.ry, [[0, '#3A2C20'], [1, '#5A4433']]); x.fill(); suave(x, [...Array(16)].map((_, i) => { const b = i / 16 * TAU, r = .93 + .05 * Math.sin(i * 2.3 + t * .8); return [S.cx + Math.cos(b) * r * S.rx, S.cy + 4 + Math.sin(b) * r * S.ry]; })); x.fillStyle = LG(x, S.cx - S.rx, S.cy - S.ry, S.cx + S.rx, S.cy + S.ry, [[0, 'rgba(240,190,70,.78)'], [.5, 'rgba(206,146,34,.6)'], [1, 'rgba(150,98,18,.7)']]); x.fill(); x.strokeStyle = 'rgba(255,226,140,.7)'; x.lineWidth = 4; x.stroke(); x.fillStyle = 'rgba(255,250,214,.6)'; suave(x, [[-.6, -.3], [-.3, -.6], [-.05, -.6], [-.25, -.35], [-.5, -.05]].map(([a, b], i) => [S.cx + a * S.rx + 4 * Math.sin(t * 3 + i), S.cy + b * S.ry])); x.fill();
      if (n < 2) ajos.forEach(([u, v, r], i) => { const X = S.cx + u * S.rx * .92 + Math.sin(t * 9 + i * 2) * 2, Y = S.cy + v * S.ry * .9; const R = RNG(i + 9); for (let j = 0; j < 9; j++) { const w = (t * 3 + R()) % 1, a = R() * TAU; x.strokeStyle = `rgba(255,248,214,${.9 * (1 - w)})`; x.lineWidth = 2.5; elip(x, X + Math.cos(a) * 46, Y + Math.sin(a) * 24 + 6, 3 + 6 * w, 2 + 4 * w); x.stroke(); } lamina(x, X, Y, 42, r, .72, d); });
      if (n >= 0) x.drawImage(ar[n], 0, 0); });
      if (lt > ta - .2) caen(x, { x0: 440, x1: 620, y0: 640, vx: 0 }, X => 990, t, { n: 90, dur: .5, g: 2500, abre: 260, L: 42, W: 9, tono: CRUDO, t0: t - lt + ta - .15, t1: t - lt + ta + .75 });
      const pa = p(lt, ta + 1.0, .3); if (pa > 0) { const a = lt * 5.2, X = 640 + Math.cos(a) * 75, Y = 1000 + Math.sin(a) * 40; con(x, () => { x.beginPath(); x.rect(0, 0, 1080, Y - 18); x.clip(); x.globalAlpha = pa; x.translate(X, Y - (1 - pa) * 160); x.scale(.74, .74); palo(x, 46 + 4 * Math.cos(a)); }); const R = RNG(3); for (let i = 0; i < 26; i++) { const b = R() * TAU, r = 30 + R() * 50; grano(x, X + Math.cos(b) * r, Y - 6 + Math.sin(b) * r * .34 - Math.abs(Math.sin(t * 11 + i)) * 12, 42, 9, R() * 6 + a * .4, .82, .03, { tono: CRUDO }); } }
      vapor(x, [330, 760], 880, 690, t, .55); });
    etq(E[0], p(lt, td, .3) * (lt < ta ? 1 : 0)); etq(E[1], p(lt, Math.min(tm, D - .9), .3)); }; };

ILL.agua = (box, o) => { const x = lienzo(box), s = o.scene, tl = at(s, /^laurel/i) - .35, ts = at(s, /^sal$/i) - .1, K = CZ, base = capa(y => cazuela(y, K)), M = enCaz(K, CRUDO, 40, 50, 82, 42, 9, .8), arr = capa(y => { monton(y, M); adorno(y, monte(M), [[-.5, .2, 1, 30, .4], [.05, .5, 1, 31, 2.3], [.45, -.1, 1, 28, 1.2], [-.1, -.4, 1, 27, 3], [.6, .45, 1, 29, .4]]); });
  return (lt, D, t) => cuadro(x, lt, D, () => { const fin = Math.min(2.1, ts), k = p(lt, .1, fin - .1), a = ss(k), ny = lerp(1040, 984, a), q = lerp(.45, 1, a); x.drawImage(base, 0, 0); dentroCaz(x, K, () => { x.drawImage(arr, 0, 0); if (k > 0) con(x, () => { x.globalAlpha = Math.min(1, a * 1.3); agua(x, K.cx, ny, (K.rx - 22) * lerp(.9, 1, q), (K.ry - 18) * lerp(.88, 1, q), .16, t); }); if (lt < fin + .1) ondas(x, 560, ny, 120, t); });
    if (lt < fin + .2) chorro(x, 652, 778, 560, ny + 6, 42, t, p(lt, fin, .18), p(lt, -.15, .2)); const f = ss(p(lt, fin + .1, .5)); if (f < 1) con(x, () => { x.translate(648 + f * 600, 772 - f * 60); x.scale(.68, .68); jarraM(x, lerp(-52, -6, f), lerp(1, .12, a)); });
    if (lt > ts - .1) { const R = RNG(8); for (let i = 0; i < 170; i++) { const u = p(lt, ts - .05 + R() * .5, .42), X = 400 + (R() - .5) * 130; if (u > 0 && u < 1) { x.fillStyle = '#FFFFFF'; const r = 4 + R() * 4; x.fillRect(X, lerp(650, 985, u * u), r, r); } } }
    const l = p(lt, tl, .55); if (l > 0) { const Y = lerp(640, 985, l * l), m = l >= 1 ? Math.sin(t * 2) * 5 : 0; if (l >= 1) { const w = p(lt, tl + .55, .5); if (w < 1) { x.strokeStyle = `rgba(255,255,255,${1 - w})`; x.lineWidth = 5; elip(x, 640, 990, 100 + 90 * w, 32 + 28 * w); x.stroke(); } } laurel(x, 640 + 40 * Math.sin(l * 5) * (1 - l) + m, Y, 104, lerp(1.6, -.32, l), { k: lerp(1, .62, l), sinSombra: l < 1 }); } }); };

ILL.tapar = (box, o) => { const x = lienzo(box), s = o.scene, tt = at(s, /^tapa$/i) - .1, tm = at(s, /^mínimo/i) - .35, td = at(s, /^diez/i) - .1, K = { cx: 500, cy: 960, rx: 362, ry: 132, H: 205 }, base = capa(y => cazuela(y, K, 0)), M = enCaz(K, COCIDO, 46, 38, 91, 46, 10, .8), arr = capa(y => { monton(y, M); laurel(y, 600, 960, 88, -.3, { k: .62 }); adorno(y, monte(M), [[-.5, .2, 1, 28, .4], [.05, .6, 1, 28, 2.3], [-.1, -.3, 1, 25, 3]]); });
  return (lt, D, t) => cuadro(x, lt, D, () => { const f = lerp(1, .1, ss(p(lt, tm, .6))), h = ss(p(lt, tt - .35, .5)), hv = lerp(1, .35, p(lt, tm, 1.2)), dy = -110 * Math.sin(PI * (.5 + .5 * h)), dx = 640 * (1 - ss(h)); fogon(x, K.cx, 1300, f, t); rejilla(x, K.cx, 1300); x.drawImage(base, 0, 0); dentroCaz(x, K, () => { x.drawImage(arr, 0, 0); con(x, () => { x.globalAlpha = lerp(1, .3, p(lt, tm + 1, D - tm - 1.4)); agua(x, K.cx, 992, K.rx - 22, K.ry - 16, .2, t, hv); }); });
    vapor(x, [350, 500, 650], 930, 610, t, 1.1 * (1 - h)); if (h > 0) { x.globalAlpha = clamp(h * 3); if (h >= 1) { con(x, () => { x.globalAlpha = .6; vapor(x, [380, 500, 620], 960, 830, t, .7); }); } tapa(x, K, dy - 6, p(lt, tt + .3, 1.5), dx); x.globalAlpha = 1; }
    if (h >= 1) vapor(x, [140], 925, 760, t, .5); reloj(x, 905, 730, 118, p(lt, td + .2, D - td - .5), o.txt, eBack(p(lt, td, .35))); }); };

ILL.reposo = (box, o) => { const x = lienzo(box), s = o.scene, td = at(s, /^cinco/i) - .1, K = KT, K2 = { ...K, cx: 505, cy: 960 }, dx = -35, dy = 10;
  return (lt, D, t) => cuadro(x, lt, D, () => { x.drawImage(hecho(), dx, dy); con(x, () => { x.beginPath(); x.rect(0, 660, 1080, 470); x.clip(); vapor(x, [250, 400, 560, 720], 950, 795, t * .8, 1.2); }); tapa(x, K2, -4, 1);
    // gotas que resbalan por el cristal
    for (let i = 0; i < 7; i++) { const u = (t * .45 + i * .37) % 1, a = -1 + 2 * ((i * .29 + .1) % 1), X = K2.cx + a * 330 * (.7 + .3 * u), Y = lerp(820, 1000, u) - 60 * (1 - a * a); x.globalAlpha = Math.sin(PI * u) * .9; x.fillStyle = 'rgba(240,252,252,.8)'; elip(x, X, Y, 6, 10); x.fill(); x.fillStyle = '#fff'; elip(x, X - 2, Y - 3, 2, 3); x.fill(); } x.globalAlpha = 1;
    reloj(x, 905, 700, 118, p(lt, td + .2, D - td - .5), o.txt, eBack(p(lt, td, .35))); }, .06); };

SCENES.gancho = ({ s, add }) => { add(md(s.title), 'c title hk', 'top:244px;padding:0 40px', { at: 0, instant: true }); add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1560px', { at: 0, instant: true }); };
SCENES.cierre = ({ s, add }) => { add(md(s.title), 'c title hk', 'top:244px;padding:0 40px', { at: .05 }); };
// el último subtítulo no se queda encima del plato del cierre
window.ON_RENDER = t => { document.getElementById('subs').style.visibility = t >= R.scenes[R.scenes.length - 1].start - .02 ? 'hidden' : 'visible'; };
