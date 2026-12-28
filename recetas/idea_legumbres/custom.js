// Cuánto se cuecen las legumbres (idea I6). Dibujo en canvas 2D dentro de engine.html. Se genera con montar.sh a partir de src/.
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
// ================= 2 · las tres legumbres, grano a grano =================
// cada grano se pinta una vez (varias formas y giros) y la luz viene siempre de arriba a la izquierda
const SZ = 150, NV = 18;
const forma = {
  len: (R, s, rot, c) => { const k = .62 + R() * .3; return { P: [...Array(14)].map((_, i) => { const a = i / 14 * TAU, r = s * (.97 + R() * .05), u = Math.cos(a) * r, v = Math.sin(a) * r * k, q = rot * .35; return [u * Math.cos(q) - v * Math.sin(q), u * Math.sin(q) + v * Math.cos(q)]; }), k, q: rot * .35 }; },
  gar: (R, s, rot, c) => ({ P: [...Array(18)].map((_, i) => { const a = i / 18 * TAU, d = Math.abs(((a + PI) % TAU) - PI), pico = d < .5 ? .2 * (1 - d / .5) : 0, hendido = .06 * Math.cos(2 * a), r = s * (.9 + pico - hendido * .6 + (c ? .02 : .045) * (R() - .5)); return [Math.cos(a + rot) * r * 1.02, Math.sin(a + rot) * r * .94]; }) }),
  alu: (R, s, rot, c) => ({ P: [...Array(22)].map((_, i) => { const a = i / 22 * TAU, u = Math.cos(a) * s * 1.12, v = Math.sin(a) * s * .66 + (Math.cos(a) ** 2) * s * .26 - s * .12, m = 1 + (R() - .5) * .03; return [(u * Math.cos(rot) - v * Math.sin(rot)) * m, (u * Math.sin(rot) + v * Math.cos(rot)) * m]; }) }),
};
const TONO = {
  len: { seco: [['#C6A765', '#94733A', '#553A18'], ['#B58F52', '#80592B', '#472C12'], ['#BCAA66', '#878041', '#494320']], coc: [['#CE9A5B', '#9C6130', '#55290F'], ['#BD8448', '#8A5026', '#46200B'], ['#D0A666', '#A06D38', '#5B3013']] },
  gar: { seco: [['#FBE8BD', '#E3BC7C', '#A6763A'], ['#F7DDA8', '#D9AC68', '#99682F']], coc: [['#FFF0C2', '#F2C878', '#BC7C2E'], ['#FFE9B0', '#EDBC64', '#B07026']] },
  alu: { seco: [['#FFFFFF', '#F4ECDB', '#BFAE90'], ['#FFFEF8', '#EFE5D0', '#B5A282']], coc: [['#FFFFFA', '#F9EDD0', '#CDAE78'], ['#FFFDF0', '#F4E3BE', '#C09C62']] },
};
function grano(x, k, s, seed, coc) {
  const R = RNG(seed * 31 + 7), rot = R() * TAU, F = forma[k](R, s, rot, coc), P = F.P, T = elige(R, TONO[k][coc ? 'coc' : 'seco']);
  const cont = () => suave(x, P);
  x.fillStyle = 'rgba(30,14,4,.42)'; con(x, () => { x.translate(s * .13, s * .2); cont(); x.fill(); });
  cont(); x.fillStyle = RG(x, s * .1, s * .12, s * 1.32, [[0, T[0]], [.52, T[1]], [1, T[2]]], -s * .42, -s * .46, s * .04); x.fill();
  con(x, () => { cont(); x.clip();
    if (k === 'len') { // lente: canto fino marcado y centro abombado
      con(x, () => { x.rotate(F.q); x.strokeStyle = hexA(T[2], .55); x.lineWidth = s * .05; elip(x, s * .03, s * .05, s * .8, s * .8 * F.k); x.stroke(); x.strokeStyle = 'rgba(255,240,200,.5)'; x.lineWidth = s * .05; elip(x, -s * .02, -s * .03, s * .84, s * .84 * F.k, 0, PI * 1.0, PI * 1.75); x.stroke(); });
      for (let i = 0; i < 15; i++) { x.fillStyle = hexA(T[2], .22 + R() * .3); elip(x, (R() - .5) * 1.7 * s, (R() - .5) * 1.4 * s, s * (.03 + R() * .055), s * (.02 + R() * .04), R() * 3); x.fill(); }
    } else if (k === 'gar') { // surco que baja del pico y arrugas suaves
      const c = Math.cos(rot), n = Math.sin(rot), q = (u, v) => [u * s * c - v * s * n, u * s * n + v * s * c], L = (a, b, d) => { x.beginPath(); x.moveTo(...q(...a)); x.quadraticCurveTo(...q(...b), ...q(...d)); x.stroke(); };
      x.strokeStyle = hexA(T[2], .62); x.lineWidth = s * .075; L([1.1, .02], [.45, .12], [-.1, .03]); x.strokeStyle = 'rgba(255,248,222,.7)'; x.lineWidth = s * .05; L([1.0, -.09], [.42, 0], [-.06, -.07]);
      x.strokeStyle = hexA(T[2], coc ? .16 : .32); x.lineWidth = s * .045; [[.55, .5], [-.55, .42], [-.6, -.3], [.5, -.52]].forEach(([u, v]) => L([u, v], [u * .5, v * 1.3], [u * .15 - .3, v * 1.05]));
    } else { // alubia: ojo en la parte cóncava
      const c = Math.cos(rot), n = Math.sin(rot), q = (u, v) => [u * s * c - v * s * n, u * s * n + v * s * c], o = q(0, -.62); x.fillStyle = coc ? 'rgba(176,122,58,.75)' : 'rgba(150,112,66,.8)'; elip(x, o[0], o[1], s * .16, s * .07, rot); x.fill();
      if (coc && R() < .4) { x.strokeStyle = 'rgba(196,150,88,.5)'; x.lineWidth = s * .035; x.beginPath(); x.moveTo(...q(.5, .1)); x.quadraticCurveTo(...q(.75, .25), ...q(.6, .5)); x.stroke(); }
    }
    x.strokeStyle = hexA(T[2], .5); x.lineWidth = s * .12; con(x, () => { x.translate(-s * .05, -s * .07); cont(); x.stroke(); });
    x.strokeStyle = 'rgba(255,226,170,.3)'; x.lineWidth = s * .07; x.beginPath(); x.arc(0, 0, s * .82, .25, 1.35); x.stroke(); });
  x.fillStyle = `rgba(255,255,255,${coc ? .92 : k === 'len' ? .5 : .6})`; elip(x, -s * .36, -s * (k === 'alu' ? .28 : k === 'len' ? .3 : .44), s * (coc ? .2 : .19), s * (coc ? .1 : .085), -.5); x.fill();
  if (coc) { x.fillStyle = 'rgba(255,255,255,.6)'; elip(x, -s * .06, -s * (k === 'gar' ? .58 : .4), s * .06, s * .04, -.3); x.fill(); }
}
const SPR = {}; ['len', 'gar', 'alu'].forEach(k => [0, 1].forEach(c => { SPR[k + c] = [...Array(NV)].map((_, i) => pinta(SZ, SZ, x => { x.translate(SZ / 2, SZ / 2); grano(x, k, SZ * .37, i + 1 + c * 50, c); })); }));
const pon = (x, k, c, i, X, Y, s, rot = 0) => { const q = s / (SZ * .37) * SZ, im = SPR[k + (c ? 1 : 0)][i % NV]; if (rot) con(x, () => { x.translate(X, Y); x.rotate(rot); x.drawImage(im, -q / 2, -q / 2, q, q); }); else x.drawImage(im, X - q / 2, Y - q / 2, q, q); };
const TAM = { len: .74, gar: 1.08, alu: 1.12 };          // tamaño relativo de cada grano
const sitios = {};                                         // posiciones repartidas en un disco, de atrás adelante
const reparto = (paso, seed) => sitios[paso + '_' + seed] || (sitios[paso + '_' + seed] = (() => { const R = RNG(seed), L = []; for (let j = 0, v = -1; v <= 1; v += paso * .8, j++) for (let u = -1 + (j % 2) * paso / 2; u <= 1; u += paso) { const a = u + (R() - .5) * paso * .55, b = v + (R() - .5) * paso * .5; if (a * a + b * b < 1) L.push([a, b, Math.floor(R() * 900), R()]); } return L.sort((p, q) => p[1] - q[1]); })());
// montón: disco (cx,cy,rx,ry) con cúpula; s = radio del grano
function monton(x, k, coc, cx, cy, rx, ry, dome, s, seed = 1, esc = 1, mov) {
  const g = s * TAM[k], paso = g * (k === 'alu' ? 1.5 : 1.42) / rx, capas = dome > 4 ? 2 : 1;
  for (let c = 0; c < capas; c++) reparto(paso, seed + c * 7).forEach(([a, b, i, j]) => { const r2 = a * a + b * b, z = dome * (1 - r2) * (c ? 1 : .8); pon(x, k, coc, i, cx + a * (rx - g * .8), cy + b * (ry - g * .35) - z - (c ? g * .3 : 0) + (mov ? mov(a, b, j) : 0), g * esc * (.93 + j * .14)); });
}

// ================= 3 · cuencos, ollas y agua =================
const LOZA = { crema: ['#FFFDF5', '#EFE2C8', '#A08A68', '#C9472B'], teja: ['#F0915A', '#BF5328', '#5E1E0B', '#FFE3B0'], verde: ['#7CC3A2', '#2F7E68', '#0D3B32', '#FFF3D2'], azul: ['#7DB9DC', '#2D6F9E', '#0E3350', '#FFF7E0'] };
// c = { cx, cy, rx, ry, H, loza }: el borde está en cy
const silueta = (x, c) => { const { cx, cy, rx, ry, H } = c, p = rx * .46; x.beginPath(); x.moveTo(cx - rx, cy); x.bezierCurveTo(cx - rx * .99, cy + H * .62, cx - rx * .74, cy + H * .86, cx - p, cy + H); x.quadraticCurveTo(cx, cy + H + ry * .5, cx + p, cy + H); x.bezierCurveTo(cx + rx * .74, cy + H * .86, cx + rx * .99, cy + H * .62, cx + rx, cy); x.ellipse(cx, cy, rx, ry, 0, 0, PI, true); x.closePath(); };
function cuenco(x, c) {
  const { cx, cy, rx, ry, H } = c, [a, b, d, r] = LOZA[c.loza]; if (!c.sinSombra) sombraSuelo(x, cx + rx * .1, cy + H + ry * .12, rx * .84, ry * .72, .62);
  x.fillStyle = d; elip(x, cx, cy + H + ry * .1, rx * .47, ry * .34); x.fill(); // pie
  const lleno = () => { silueta(x, c); }; lleno(); x.fillStyle = LG(x, cx - rx, 0, cx + rx, 0, [[0, hexMix(b, d, .35)], [.2, a], [.5, b], [.82, hexMix(b, d, .6)], [1, d]]); x.fill();
  con(x, () => { lleno(); x.clip(); x.fillStyle = LG(x, 0, cy + ry * .5, 0, cy + H + ry * .4, [[0, hexA(d, 0)], [.5, hexA(d, .12)], [1, hexA(d, .78)]]); x.fillRect(cx - rx, cy, rx * 2, H + ry);
    const f = (e, w, al) => { x.strokeStyle = hexA(r, al); x.lineWidth = w; elip(x, cx, cy + H * e, rx * (1 - e * e * .3), ry * (1 - e * .1), 0, 0, PI); x.stroke(); }; f(.17, rx * .045, .95); f(.27, rx * .016, .85);
    const R = RNG(4); for (let i = 0; i < 60; i++) { x.fillStyle = hexA(R() < .5 ? d : '#FFFFFF', .12 + R() * .16); elip(x, cx + (R() - .5) * 2 * rx, cy + R() * (H + ry), 1 + R() * 2.6, 1 + R() * 2); x.fill(); }
    borr(x, rx * .02, () => { x.strokeStyle = 'rgba(255,255,255,.8)'; x.lineWidth = rx * .055; x.beginPath(); x.moveTo(cx - rx * .8, cy + ry * .95); x.bezierCurveTo(cx - rx * .8, cy + H * .55, cx - rx * .66, cy + H * .72, cx - rx * .55, cy + H * .84); x.stroke(); x.strokeStyle = 'rgba(255,214,150,.35)'; x.lineWidth = rx * .04; x.beginPath(); x.moveTo(cx + rx * .86, cy + ry * .8); x.bezierCurveTo(cx + rx * .84, cy + H * .55, cx + rx * .72, cy + H * .7, cx + rx * .6, cy + H * .84); x.stroke(); }); });
  elip(x, cx, cy, rx, ry); x.fillStyle = LG(x, cx - rx, 0, cx + rx, 0, [[0, '#FFFFFF'], [.5, hexMix(a, '#FFFFFF', .4)], [1, b]]); x.fill();
  elip(x, cx, cy + ry * .02, rx * .945, ry * .925); x.fillStyle = LG(x, cx - rx * .7, cy - ry, cx + rx * .6, cy + ry, [[0, hexMix(b, d, .75)], [.6, hexMix(b, d, .2)], [1, a]]); x.fill();
}
const dentroC = (x, c, fn, alto = 400) => con(x, () => { x.beginPath(); x.ellipse(c.cx, c.cy + c.ry * .02, c.rx * .945, c.ry * .925, 0, 0, PI); x.lineTo(c.cx - c.rx * .945, c.cy - alto); x.lineTo(c.cx + c.rx * .945, c.cy - alto); x.closePath(); x.clip(); fn(); });
const filo = (x, c) => { x.strokeStyle = 'rgba(255,255,255,.75)'; x.lineWidth = Math.max(2, c.rx * .012); elip(x, c.cx, c.cy + 1, c.rx * .985, c.ry * .975, 0, rad(20), rad(150)); x.stroke(); };
// cuenco de legumbre seca; f = 0..1 lo lleno que está
function seco(x, k, c, f, s) { cuenco(x, c); if (f > .02) { const h = Math.min(1, f), q = lerp(.62, .93, h); dentroC(x, c, () => monton(x, k, 0, c.cx, c.cy + lerp(c.ry * .42, c.ry * .04, h), c.rx * q, c.ry * q, lerp(2, c.ry * .62, h), s)); } filo(x, c); }

// guarnición del guiso
const CALDO = { len: ['#B5642A', '#7C3614'], gar: ['#EBA440', '#B8651A'], alu: ['#E9B56A', '#B86F2C'] };
const hoja = (x, X, Y, s, rot, col = ['#8CCB55', '#3E8A2E', '#1E5519']) => con(x, () => { x.translate(X, Y); x.fillStyle = 'rgba(40,20,4,.4)'; elip(x, Math.cos(rot) * s * .45 + s * .06, Math.sin(rot) * s * .45 + s * .13, s * .62, s * .42, rot); x.fill(); x.rotate(rot); [-.75, 0, .75].forEach(a => con(x, () => { x.rotate(a); x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(s * .3, -s * .42, s * .7, -s * .4, s * .92, -s * .12); x.lineTo(s * 1.08, 0); x.lineTo(s * .92, s * .12); x.bezierCurveTo(s * .7, s * .4, s * .3, s * .42, 0, 0); x.fillStyle = LG(x, 0, -s * .4, 0, s * .4, [[0, col[0]], [.5, col[1]], [1, col[2]]]); x.fill(); x.strokeStyle = 'rgba(226,250,190,.75)'; x.lineWidth = s * .05; x.beginPath(); x.moveTo(s * .1, 0); x.lineTo(s * .9, 0); x.stroke(); })); });
function chorizo(x, X, Y, s, seed, k = .62) { const R = RNG(seed), rot = R() * .5 - .25, h = s * .3; con(x, () => { x.translate(X, Y); x.rotate(rot); x.fillStyle = 'rgba(40,12,2,.5)'; elip(x, s * .1, h + s * .12, s * 1.03, s * k); x.fill(); x.fillStyle = LG(x, -s, 0, s, 0, [[0, '#B43617'], [.4, '#8C2009'], [1, '#4E0E03']]); x.beginPath(); x.ellipse(0, 0, s, s * k, 0, PI, 0, true); x.lineTo(s, h); x.ellipse(0, h, s, s * k, 0, 0, PI); x.closePath(); x.fill();
  elip(x, 0, 0, s, s * k); x.fillStyle = RG(x, 0, 0, s * 1.2, [[0, '#F0653A'], [.6, '#D23F1A'], [1, '#96250A']], -s * .3, -s * .3); x.fill(); con(x, () => { elip(x, 0, 0, s * .95, s * .95 * k); x.clip(); for (let i = 0; i < 26; i++) { const a = R() * TAU, r = Math.sqrt(R()) * s, q = s * (.05 + R() * .1), c = R(); x.fillStyle = c < .5 ? 'rgba(255,214,176,.9)' : c < .8 ? 'rgba(120,20,6,.6)' : 'rgba(255,140,80,.7)'; suave(x, irregular(R, Math.cos(a) * r, Math.sin(a) * r * k, q, q * .7, 6, .35)); x.fill(); } }); x.strokeStyle = '#7A1A06'; x.lineWidth = s * .06; elip(x, 0, 0, s * .97, s * .97 * k); x.stroke(); borr(x, s * .03, () => { x.strokeStyle = 'rgba(255,255,255,.85)'; x.lineWidth = s * .09; elip(x, 0, 0, s * .72, s * .72 * k, 0, PI * 1.05, PI * 1.45); x.stroke(); }); }); }
function zanahoria(x, X, Y, s, seed, k = .62) { const h = s * .34; con(x, () => { x.translate(X, Y); x.fillStyle = 'rgba(40,16,2,.45)'; elip(x, s * .1, h + s * .1, s, s * k); x.fill(); x.fillStyle = LG(x, -s, 0, s, 0, [[0, '#F08A2C'], [1, '#A8480A']]); x.beginPath(); x.ellipse(0, 0, s, s * k, 0, PI, 0, true); x.lineTo(s, h); x.ellipse(0, h, s, s * k, 0, 0, PI); x.closePath(); x.fill(); elip(x, 0, 0, s, s * k); x.fillStyle = RG(x, 0, 0, s, [[0, '#FFC45E'], [.4, '#FFAC42'], [.5, '#F98F26'], [1, '#EE7C1B']]); x.fill(); x.strokeStyle = 'rgba(255,226,160,.6)'; x.lineWidth = s * .05; for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; x.beginPath(); x.moveTo(Math.cos(a) * s * .45, Math.sin(a) * s * .45 * k); x.lineTo(Math.cos(a) * s * .8, Math.sin(a) * s * .8 * k); x.stroke(); } x.fillStyle = 'rgba(255,255,255,.8)'; elip(x, -s * .42, -s * .28 * k * 1.6, s * .2, s * .07, -.4); x.fill(); }); }
// guiso dentro de un cuenco: caldo, legumbre que asoma, chorizo, zanahoria y aceite de pimentón
function guiso(x, k, c, s, o = {}) {
  cuenco(x, c); const { cx, rx, ry } = c, cy = c.cy + ry * .07, [c0, c1] = CALDO[k], R = RNG(o.seed || 3), B = rx * .915, V = ry * .88, en = (u, v) => [cx + u * B, cy + v * V];
  dentroC(x, c, () => {
    elip(x, cx, cy, B, V); x.fillStyle = RG(x, cx, cy, B, [[0, c0], [.75, hexMix(c0, c1, .5)], [1, c1]], cx - B * .3, cy - V * .4); x.fill();
    con(x, () => { elip(x, cx, cy, B, V); x.clip(); monton(x, k, 1, cx, cy + ry * .04, B * .99, V * .97, ry * .1, s, o.seed || 3);
      // caldo por encima y, sobre él, los granos que asoman, cada uno con su menisco
      x.fillStyle = RG(x, cx, cy, B, [[0, hexA(c0, .66)], [1, hexA(hexMix(c0, c1, .6), .84)]], cx - B * .3, cy - V * .4); x.fillRect(cx - B, cy - V, B * 2, V * 2);
      const g = s * TAM[k]; reparto((k === 'alu' ? 1.62 : 1.5) * g / B, 40 + (o.seed || 3)).forEach(([a, b, i, j]) => { if (j < (k === 'alu' ? .46 : .36)) return; const [X, Y] = en(a * .95, b * .92), q = g * (.95 + j * .16); x.fillStyle = hexA(hexMix(c1, '#2A0E02', .35), .42); elip(x, X + q * .1, Y + q * .3, q * 1.12, q * .74); x.fill(); pon(x, k, 1, i, X, Y, q); x.strokeStyle = 'rgba(255,226,170,.5)'; x.lineWidth = Math.max(1, q * .07); elip(x, X, Y + q * .16, q * 1.12, q * .82, 0, .5, PI - .7); x.stroke(); });
      for (let i = 0; i < 26; i++) { const a = R() * TAU, r = Math.sqrt(R()) * .92, [X, Y] = en(Math.cos(a) * r, Math.sin(a) * r), q = B * (.01 + R() * .026); x.fillStyle = 'rgba(214,66,14,.62)'; elip(x, X, Y, q * 1.4, q * .8); x.fill(); x.strokeStyle = 'rgba(255,206,130,.85)'; x.lineWidth = Math.max(1, q * .22); elip(x, X, Y, q * 1.35, q * .75, 0, PI, PI * 1.8); x.stroke(); } });
    const G = [...(o.cho || []).map(q => [...q, 'c']), ...(o.zan || []).map(q => [...q, 'z']), ...(o.hoj || []).map(q => [...q, 'h'])].sort((a, b) => a[1] - b[1]);
    G.forEach(([u, v, m, t], i) => { const [X, Y] = en(u, v), q = B * m; t === 'c' ? chorizo(x, X, Y - q * .3, q, i + 5) : t === 'z' ? zanahoria(x, X, Y - q * .3, q, i) : hoja(x, X, Y - q * .3, q, i * 2.1 + .4); });
    con(x, () => { elip(x, cx, cy, B, V); x.clip(); x.fillStyle = LG(x, 0, cy - V, 0, cy - V * .55, [[0, 'rgba(50,18,2,.55)'], [1, 'rgba(50,18,2,0)']]); x.fillRect(cx - B, cy - V, B * 2, V); });
  });
  x.strokeStyle = 'rgba(255,232,186,.65)'; x.lineWidth = Math.max(2, rx * .01); elip(x, cx, cy, B - 2, V - 1, 0, rad(15), rad(165)); x.stroke(); filo(x, c);
}
const GUARN = { len: { cho: [[-.42, -.12, .2], [.3, .32, .21], [.42, -.42, .17]], zan: [[-.05, -.52, .1], [-.3, .52, .115], [.68, .02, .1]], hoj: [[.03, -.02, .12]] }, gar: { cho: [[.4, -.2, .19]], zan: [[-.5, .3, .12], [-.12, -.55, .1], [.2, .56, .115]], hoj: [[-.3, -.18, .13], [.62, .3, .11], [.05, .16, .1]] }, alu: { cho: [[-.4, .16, .2], [.45, .24, .19], [.05, -.48, .16]], zan: [[.6, -.28, .1], [.02, .56, .11]], hoj: [[0, .02, .13], [-.6, -.3, .1]] } };

// agua del remojo
function agua(x, cx, cy, rx, ry, t, al = 1) { con(x, () => { elip(x, cx, cy, rx, ry); x.clip(); x.globalAlpha = al; x.fillStyle = LG(x, cx - rx, cy - ry, cx + rx, cy + ry, [[0, 'rgba(214,240,250,.62)'], [.45, 'rgba(150,206,228,.3)'], [1, 'rgba(70,140,172,.5)']]); x.fillRect(cx - rx, cy - ry, rx * 2, ry * 2);
  for (let i = 0; i < 7; i++) { const u = .2 + i * .12; x.strokeStyle = `rgba(255,255,255,${.34 - i * .03})`; x.lineWidth = 4; const a = t * .5 + i * 1.7; elip(x, cx + 12 * Math.sin(t + i), cy, rx * u, ry * u, 0, a, a + 1.1); x.stroke(); }
  x.fillStyle = 'rgba(255,255,255,.72)'; suave(x, [[-.68, -.28], [-.4, -.6], [-.14, -.68], [-.24, -.46], [-.46, -.2], [-.6, -.02]].map(([a, b], i) => [cx + rx * a + 4 * Math.sin(t * 2 + i), cy + ry * b])); x.fill(); }); x.globalAlpha = al; x.strokeStyle = 'rgba(255,255,255,.8)'; x.lineWidth = 4; elip(x, cx, cy, rx - 2, ry - 2, 0, rad(12), rad(168)); x.stroke(); x.globalAlpha = 1; }

// olla de acero (borde en cy) y olla rápida
const OL = { cx: 540, cy: 985, rx: 385, ry: 128, H: 285 };
const asa = (x, X, Y, m) => con(x, () => { x.translate(X, Y); x.scale(m, 1); [['#0D1013', 34], ['#3B444C', 24], ['rgba(200,225,238,.5)', 5]].forEach(([c, w], i) => { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); x.moveTo(-12, -20 - (i === 2 ? 8 : 0)); x.bezierCurveTo(82, -34 - (i === 2 ? 8 : 0), 84, 62, -12, 50); x.stroke(); }); });
function ollaCuerpo(x, c = OL) { const { cx, cy, rx, ry, H } = c; sombraSuelo(x, cx + 14, cy + H + 22, rx * 1.05, ry * .95, .62); asa(x, cx - rx + 4, cy + 86, -1); asa(x, cx + rx - 4, cy + 86, 1);
  const f = () => cilindro(x, cx, cy, rx, ry, cy + H, rx * .97, ry * .92); f(); x.fillStyle = LG(x, cx - rx, 0, cx + rx, 0, ACERO); x.fill();
  con(x, () => { f(); x.clip(); x.fillStyle = LG(x, 0, cy, 0, cy + H + ry, [[0, 'rgba(20,30,40,.05)'], [.6, 'rgba(20,30,40,.14)'], [1, 'rgba(10,18,26,.66)']]); x.fillRect(cx - rx, cy, rx * 2, H + ry); x.strokeStyle = 'rgba(255,255,255,.14)'; x.lineWidth = 2; for (let i = 0; i < 9; i++) { elip(x, cx, cy + 34 + i * 33, rx, ry, 0, 0, PI); x.stroke(); } x.strokeStyle = 'rgba(30,42,52,.5)'; x.lineWidth = 5; elip(x, cx, cy + H - 46, rx, ry, 0, 0, PI); x.stroke(); x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = 3; elip(x, cx, cy + H - 41, rx, ry, 0, 0, PI); x.stroke();
    borr(x, 5, () => { x.fillStyle = 'rgba(255,255,255,.8)'; x.beginPath(); x.roundRect(cx - rx * .73, cy + ry * .95, 20, H * .66, 10); x.fill(); x.fillStyle = 'rgba(255,200,130,.32)'; x.beginPath(); x.roundRect(cx + rx * .45, cy + ry * 1.05, 44, H * .62, 20); x.fill(); }); }); }
function ollaBoca(x, c = OL) { const { cx, cy, rx, ry } = c; elip(x, cx, cy, rx, ry); x.fillStyle = LG(x, cx - rx, 0, cx + rx, 0, ACERO2); x.fill(); x.lineWidth = 10; x.strokeStyle = LG(x, cx - rx, 0, cx + rx, 0, [[0, '#9AA6B0'], [.25, '#FFFFFF'], [.6, '#B5C0C9'], [.8, '#FFFFFF'], [1, '#6E7A85']]); x.stroke(); con(x, () => { elip(x, cx, cy, rx - 6, ry - 5); x.clip(); x.fillStyle = LG(x, 0, cy - ry, 0, cy + ry * .4, [[0, 'rgba(12,24,34,.05)'], [1, 'rgba(12,24,34,.55)']]); x.fillRect(cx - rx, cy - ry, rx * 2, ry * 2); }); }
function tapa(x, c = OL) { // tapa de la olla rápida con mango largo, asa y válvula
  const { cx, cy, rx, ry } = c, h = 92; const f = () => { x.beginPath(); x.moveTo(cx - rx - 10, cy); x.bezierCurveTo(cx - rx * .92, cy - h * 1.0, cx - rx * .5, cy - h - ry * .62, cx, cy - h - ry * .66); x.bezierCurveTo(cx + rx * .5, cy - h - ry * .62, cx + rx * .92, cy - h, cx + rx + 10, cy); x.ellipse(cx, cy, rx + 10, ry + 4, 0, 0, PI); x.closePath(); };
  x.fillStyle = '#1B2126'; elip(x, cx, cy + 16, rx + 9, ry + 5); x.fill(); f(); x.fillStyle = LG(x, cx - rx, 0, cx + rx, 0, ACERO); x.fill();
  con(x, () => { f(); x.clip(); x.fillStyle = RG(x, cx - 90, cy - 90, 420, [[0, 'rgba(255,255,255,.62)'], [.5, 'rgba(255,255,255,.08)'], [1, 'rgba(12,22,32,.42)']]); x.fillRect(cx - rx - 20, cy - 260, rx * 2 + 40, 420); x.strokeStyle = 'rgba(40,54,66,.42)'; x.lineWidth = 4; elip(x, cx, cy - 34, rx * .84, ry * .8); x.stroke(); x.strokeStyle = 'rgba(255,255,255,.6)'; x.lineWidth = 3; elip(x, cx, cy - 30, rx * .84, ry * .8); x.stroke(); borr(x, 7, () => { x.strokeStyle = 'rgba(255,255,255,.9)'; x.lineWidth = 16; elip(x, cx, cy - 20, rx * .9, ry * .95, 0, PI * 1.08, PI * 1.32); x.stroke(); }); });
  x.strokeStyle = 'rgba(255,255,255,.75)'; x.lineWidth = 5; elip(x, cx, cy, rx + 7, ry + 2, 0, rad(10), rad(170)); x.stroke();
  // puente y pomo negros
  const Y = cy - 118; x.fillStyle = 'rgba(8,14,20,.45)'; elip(x, cx + 12, Y + 42, 214, 40); x.fill(); x.fillStyle = LG(x, 0, Y - 50, 0, Y + 44, [[0, '#59636C'], [.3, '#262C32'], [1, '#0A0D10']]); x.beginPath(); x.roundRect(cx - 200, Y - 26, 400, 62, 31); x.fill(); x.strokeStyle = 'rgba(205,228,240,.65)'; x.lineWidth = 6; x.beginPath(); x.moveTo(cx - 168, Y - 14); x.lineTo(cx + 40, Y - 14); x.stroke(); }
function valvula(x, cx, y, sube) { const Y = y - 16 * sube; x.fillStyle = LG(x, cx - 34, 0, cx + 34, 0, [[0, '#8B97A2'], [.3, '#FFFFFF'], [1, '#5D6973']]); x.beginPath(); x.roundRect(cx - 34, y - 14, 68, 34, 8); x.fill(); x.fillStyle = LG(x, cx - 17, 0, cx + 17, 0, [[0, '#C9342A'], [.35, '#FF7A66'], [1, '#8E150E']]); x.beginPath(); x.roundRect(cx - 17, Y - 40, 34, 40, 9); x.fill(); x.fillStyle = '#FFF4DC'; x.fillRect(cx - 17, Y - 18, 34, 6); }
const chorroVapor = (x, X, Y, t, k) => { for (let j = 0; j < 26; j++) { const u = ((j / 26 + t * 1.5) % 1), r = 10 + u * 50; x.globalAlpha = k * .62 * (1 - u) * Math.min(1, u * 9); x.drawImage(PUFF, X + Math.sin(j * 7.3) * u * 34 + u * u * 190 - r, Y - 90 * (1 - (1 - u) ** 2) - r, r * 2, r * 2); } x.globalAlpha = 1; };

// cuchara de madera (la pala, en 0,0; el mango sube a la derecha)
const PALA = pinta(620, 200, x => { x.translate(110, 100); const f = () => { x.beginPath(); x.moveTo(-92, 0); x.bezierCurveTo(-90, -62, 20, -66, 62, -22); x.lineTo(470, -15); x.quadraticCurveTo(492, 0, 470, 15); x.lineTo(62, 22); x.bezierCurveTo(20, 66, -90, 62, -92, 0); x.closePath(); }; x.fillStyle = '#5A2F10'; con(x, () => { x.translate(0, 8); f(); x.fill(); }); f(); x.fillStyle = LG(x, 0, -60, 0, 60, [[0, '#F1C98A'], [.45, '#D39A55'], [1, '#8E5724']]); x.fill(); elip(x, -22, 0, 56, 40); x.fillStyle = LG(x, 0, -40, 0, 40, [[0, '#8E5724'], [1, '#E5B674']]); x.fill(); x.strokeStyle = 'rgba(110,62,22,.4)'; x.lineWidth = 2; [-6, 2, 8].forEach(y => { x.beginPath(); x.moveTo(80, y); x.bezierCurveTo(200, y - 4, 300, y + 4, 460, y); x.stroke(); }); x.strokeStyle = 'rgba(255,246,220,.75)'; x.lineWidth = 5; x.beginPath(); x.moveTo(66, -14); x.lineTo(455, -9); x.stroke(); });
// ================= 4 · montaje =================
// en los subtítulos, las cifras van con número y unidad, igual que en la pantalla
const NUMS = { 'cuarenta y cinco a sesenta minutos': '45 a 60 min', 'quince a veinte minutos': '15 a 20 min', 'ocho a doce horas': '8 a 12 h', 'noventa a ciento veinte minutos': '90 a 120 min', 'veinte a veinticinco minutos': '20 a 25 min', 'veinticinco a treinta minutos': '25 a 30 min' };
const lim = w => w.toLowerCase().replace(/[.,:;]/g, '');
R.scenes.forEach(s => { s.vw = s.words || []; const o = []; for (let i = 0; i < s.vw.length;) { let hit = null; for (const k in NUMS) { const q = k.split(' '); if (q.every((w, j) => s.vw[i + j] && lim(s.vw[i + j].w) === w)) hit = [k, q.length]; } if (hit) { const z = s.vw[i + hit[1] - 1], f = /[.,:;]$/.exec(z.w); o.push({ w: NUMS[hit[0]].replace(/ /g, '\u00a0') + (f ? f[0] : ''), start: s.vw[i].start, end: z.end }); i += hit[1]; } else o.push(s.vw[i++]); } s.words = o; if (s.type === 'prueba') { const z = o[o.length - 1]; z.end = Math.min(z.end, s.end - .62); } if (s.illus) s.illus.scene = s; });
const at = (s, re, n = 0) => { const w = s.vw.filter(w => re.test(w.w))[n]; return w ? w.start - s.start : 1e9; };
const lienzo = box => { box.parentNode.insertBefore(box, box.parentNode.firstChild); const x = cv(); x.canvas.style.cssText = 'position:absolute;left:0;top:0'; box.appendChild(x.canvas); return x; };
const memo = {}, sp = (k, fn) => memo[k] || (memo[k] = capa(fn, 0));
const FON = { trio: ['#7A3A5E', '#4C2140', '#260E22'], len: ['#3F7F5E', '#1F513D', '#0C2A20'], gar: ['#A33B45', '#6E1F2C', '#360B14'], alu: ['#2F76A6', '#184A70', '#0A263E'] };
const fondo = k => sp('fondo' + k, x => { const [a, b, c] = FON[k]; x.fillStyle = LG(x, 0, 0, 0, 1920, [[0, b], [.45, hexMix(a, b, .55)], [.66, b], [1, c]]); x.fillRect(0, 0, 1080, 1920); x.fillStyle = RG(x, 420, 760, 820, [[0, hexA(a, .85)], [1, hexA(a, 0)]]); x.fillRect(0, 0, 1080, 1920); con(x, () => { x.scale(1, .34); x.fillStyle = RG(x, 540, 3880, 760, [[0, hexA(hexMix(a, '#FFE2B0', .3), .42)], [1, hexA(a, 0)]]); x.fillRect(0, 2700, 1080, 2300); }); x.fillStyle = RG(x, 1000, 1640, 560, [[0, 'rgba(255,190,110,.12)'], [1, 'rgba(255,190,110,0)']]); x.fillRect(0, 0, 1080, 1920); });

// ---- el trío: composición del arranque y del cierre ----
const TRIO = [['len', { cx: 278, cy: 850, rx: 242, ry: 96, H: 176, loza: 'crema' }, 17], ['gar', { cx: 802, cy: 850, rx: 242, ry: 96, H: 176, loza: 'verde' }, 21], ['alu', { cx: 540, cy: 1088, rx: 318, ry: 128, H: 226, loza: 'teja' }, 26]];
const trioGuiso = x => TRIO.forEach(([k, c, s], i) => guiso(x, k, c, s, { ...GUARN[k], seed: i + 3 }));
const CB = { cx: 540, cy: 930, rx: 455, ry: 190, H: 330, loza: 'teja' };
const CZOOM = { k: 1.34, ox: 540, oy: 1330 };
const cierreP = () => sp('cierreP', x => { x.translate(CZOOM.ox, CZOOM.oy); x.scale(CZOOM.k, CZOOM.k); x.translate(-CZOOM.ox, -CZOOM.oy); trioGuiso(x); });
['trio', 'len', 'gar', 'alu'].forEach(fondo); sp('trioG', trioGuiso); cierreP();
// cuchara con alubias: sale del cuenco de delante
const CUCHARADA = pinta(700, 320, x => { x.translate(150, 170); x.drawImage(PALA, -110, -100); con(x, () => { x.scale(1.05, 1); [[-52, 6, 3], [-6, 12, 8], [30, 2, 1], [-34, -16, 12], [8, -18, 5], [-14, -2, 15]].forEach(([a, b, i]) => pon(x, 'alu', 1, i, a, b, 30)); }); hoja(x, 4, -30, 17, .6); });
function cucharada(x, X, Y, ang, gotas, t) { con(x, () => { x.translate(X, Y); x.rotate(rad(ang)); x.drawImage(CUCHARADA, -150, -170); }); if (gotas) for (let i = 0; i < 4; i++) { const u = (t * 1.25 + i * .27) % 1; x.fillStyle = `rgba(222,140,58,${.95 * (1 - u * .4)})`; elip(x, X - 40 + i * 17, Y + 52 + u * u * 190, 5, 8); x.fill(); } }
function cae(x, k, s, X, w, Y0, Y1, t, n, seed, t1 = 9) { const G = RNG(seed); for (let i = 0; i < n; i++) { const ph = (i * .618 + G() * .12) % 1, sp1 = .5 + G() * .12, u = (t / sp1 + ph + 5) % 1, naz = t - u * sp1; const a = ((i * .3247 + G() * .3 + seed * .2) % 1) - .5, rot = G() * 9, id = Math.floor(G() * 99); if (naz > t1) continue; const Y = lerp(Y0, Y1, .42 * u + .58 * u * u); x.globalAlpha = Math.min(1, u * 6); pon(x, k, 0, id, X + a * w * (.6 + .4 * u), Y, s * TAM[k], rot + u * 4 * (a > 0 ? 1 : -1)); } x.globalAlpha = 1; }
function rebota(x, k, s, c, t, n, seed) { const G = RNG(seed); for (let i = 0; i < n; i++) { const u = ((t + 3) * (1.7 + G() * .5) + G()) % 1, d = G() < .5 ? -1 : 1, vx = d * (40 + G() * 110), h = 40 + G() * 75; const X = c.cx + (G() - .5) * c.rx * .5 + vx * u, Y = c.cy - 4 * h * u * (1 - u) + (G() - .3) * c.ry * .5; pon(x, k, 0, i * 3, X, Y, s * TAM[k], u * 5 * d); } }
ILL.gancho = box => { const x = lienzo(box), T1 = 1.5; return (lt, D, t) => { x.drawImage(fondo('trio'), 0, 0);
  if (lt < T1) TRIO.forEach(([k, c, s], i) => { const f = lerp(.34, 1, eOut(p(lt, -.1, 1.45))); seco(x, k, c, f, s); cae(x, k, s, c.cx, c.rx * .72, 530, c.cy + c.ry * .1 - f * 30, lt, 34, 7 + i); rebota(x, k, s, c, lt, 7, 20 + i); });
  else { const u = lt - T1; x.drawImage(sp('trioG'), 0, 0); const e = eOut(p(u, -.1, .8)); cucharada(x, lerp(560, 600, e), lerp(1040, 840, e), -24 + 4 * Math.sin(u * 2), true, t); vapor(x, [200, 340, 730, 880], 820, 520, t, .85); vapor(x, [400, 700], 1040, 700, t, .55); } }; };
ILL.prueba = box => { const x = lienzo(box); return (lt, D, t) => { x.drawImage(fondo('trio'), 0, 0); x.drawImage(cierreP(), 0, 0); const e = eInOut(p(lt, .05, .75)), m = Math.sin(lt * 2.3) * 5; con(x, () => { const X = lerp(560, 590, e), Y = lerp(1010, 800, e) + m; x.translate(X, Y); x.scale(1.32, 1.32); x.translate(-X, -Y); cucharada(x, X, Y, -24, true, t); }); vapor(x, [330, 540, 740], 950, 560, t, .75); }; };

// ---- una escena por legumbre: remojo · olla normal · olla rápida ----
const REM = { len: { cx: 540, cy: 960, rx: 400, ry: 158, H: 300, loza: 'crema' }, gar: { cx: 540, cy: 960, rx: 400, ry: 158, H: 300, loza: 'verde' }, alu: { cx: 540, cy: 960, rx: 400, ry: 158, H: 300, loza: 'teja' } }, GS = { len: 34, gar: 40, alu: 40 };
const fijas = k => { sp('rem' + k, x => cuenco(x, REM[k])); sp('olla', x => { ollaCuerpo(x); ollaBoca(x); }); sp('rapida', x => { ollaCuerpo(x); tapa(x); }); };
ILL.legumbre = (box, o) => { const x = lienzo(box), k = o.k, s = o.scene, c = REM[k], n = at(s, /^normal/i) - .42, r = at(s, /^r[áa]pida/i) - .3, g = GS[k]; fijas(k); s.cortes = [0, n, r];
  return (lt, D, t) => { x.drawImage(fondo(k), 0, 0); const b = lt < n ? 0 : lt < r ? 1 : 2; if (s._cifras) s._cifras(b, lt - s.cortes[b]);
    if (b === 0) { x.drawImage(memo['rem' + k], 0, 0);
      if (k === 'len') { const f = lerp(.45, 1, eOut(p(lt, -.1, 1.7))); dentroC(x, c, () => monton(x, k, 0, c.cx, c.cy + lerp(60, 8, f), c.rx * lerp(.78, .93, f), c.ry * lerp(.78, .93, f), c.ry * .6 * f, g)); filo(x, c); cae(x, k, g, c.cx, 380, 690, c.cy - 40 * f, lt, 46, 3, 1.75); if (lt < 2.1) rebota(x, k, g, c, lt, 7, 5); }
      else { const h = eInOut(p(lt, .15, 1.5)), cre = lerp(.86, 1.06, eInOut(p(lt, .9, 2.2))), Y = lerp(74, 14, h), q = lerp(.8, .925, h); dentroC(x, c, () => { monton(x, k, 0, c.cx, c.cy + 74 - 14 * cre, c.rx * .77, c.ry * .74, 10 * cre, g, 1, cre, (a, d, j) => Math.sin(t * 2 + j * 20) * 1.6); if (lt > .12) agua(x, c.cx, c.cy + Y, c.rx * q, c.ry * q, t, Math.min(1, p(lt, .12, .35))); }); filo(x, c);
        const k0 = p(lt, 1.55, .3), k1 = p(lt, .02, .22), sal = eInOut(p(lt, 1.7, .35)); chorro(x, 742, 800, 690, c.cy + Y + 6, 40, '#BFE4F2', t, k0, k1); if (k1 >= 1 && k0 < 1) ondas(x, 690, c.cy + Y + 8, 74, '#BFE4F2', t); if (sal < 1) { x.globalAlpha = 1 - sal; jarra(x, 744 + 90 * sal, 800 - 20 * sal, lerp(44, 14, p(lt, 1.5, .3)), .72, -1); x.globalAlpha = 1; } } }
    else if (b === 1) { const u = lt - n, L = { cx: OL.cx, cy: OL.cy + 30, rx: OL.rx - 14, ry: OL.ry - 10 }, [c0, c1] = CALDO[k], an = t * 2.1, wx = L.cx - 110 + Math.cos(an) * 120, wy = L.cy + 14 + Math.sin(an) * 44; x.drawImage(memo.olla, 0, 0);
      con(x, () => { elip(x, OL.cx, OL.cy, OL.rx - 7, OL.ry - 6); x.clip(); liquido(x, L.cx, L.cy, L.rx, L.ry, hexMix(c0, c1, .25), t, { remolino: .3, enmedio: () => { monton(x, k, 1, L.cx, L.cy + 6, L.rx * .98, L.ry * .97, 3, g * .82, 5, 1, (a, d, j) => Math.sin(t * 7 + j * 40 + a * 5) * 6); x.fillStyle = hexA(hexMix(c0, c1, .4), .3); x.fillRect(L.cx - L.rx, L.cy - L.ry, L.rx * 2, L.ry * 2); } }); burbujas(x, { ...L, rx: L.rx * .9, ry: L.ry * .86 }, t, .8, c0); });
      con(x, () => { x.save(); x.beginPath(); x.rect(0, 0, 1080, wy + 16); x.clip(); x.translate(wx, wy); x.rotate(rad(-47)); x.scale(.83, .83); x.drawImage(PALA, -110, -100); x.restore(); x.strokeStyle = 'rgba(255,232,190,.8)'; x.lineWidth = 4; elip(x, wx + 12, wy + 8, 62, 18, 0, 0, PI); x.stroke(); });
      vapor(x, [330, 500, 690], OL.cy - 40, 660, t, Math.min(1, u * 3 + .3)); }
    else { const u = lt - r, tm = Math.sin(t * 46) * 1.5; x.drawImage(memo.rapida, tm, Math.sin(t * 39) * 1.1); con(x, () => { x.translate(tm, 0); valvula(x, OL.cx, OL.cy - 150, eOut(p(u, 0, .35))); }); chorroVapor(x, OL.cx + 6, OL.cy - 206, t, .55 + .45 * p(u, .1, .3)); } }; };
const gui = q => q.replace('–', '<span class="g">–</span>');
const GRANDE = (b, i) => `<div class="et">${b[0]}</div><div class="ci ${b[2] ? '' : 'tx'}">${gui(b[1])}${b[2] ? `<small>${b[2]}</small>` : ''}</div>`;
SCENES.gancho = SCENES.prueba = ({ s, add, el }) => { add(md(s.title), 'c title hk', 'top:236px', { at: 0, instant: true }); };
SCENES.legumbre = ({ s, add, el }) => { add(s.title, 'c title lg', 'top:236px', { at: 0, instant: true }); const E = s.cifras.map((b, i) => div('a c gr ' + s.k, GRANDE(b, i), 'top:384px', el));
  s._cifras = (b, u) => E.forEach((d, i) => { d.style.opacity = i === b ? 1 : 0; if (i === b) { const q = b === 0 && u < .02 ? 0 : p(u, 0, .28); d.style.transform = `scale(${lerp(1.07, 1, eOut(q)).toFixed(4)})`; } }); };

// ---- la tabla: entra en 0,35 s y se queda quieta ----
const mini = (k, loza) => pinta(230, 190, x => guiso(x, k, { cx: 115, cy: 66, rx: 106, ry: 44, H: 82, loza, sinSombra: 1 }, k === 'len' ? 9.5 : k === 'gar' ? 11 : 12, { ...GUARN[k], seed: 4 }));
SCENES.tabla = ({ s, el }) => { const w = div('a tb', null, 'inset:0', el); div('tt', s.title, null, w); div('ts', 'legumbres secas: cuánto se cuecen', null, w);
  R.scenes.filter(q => q.type === 'legumbre').forEach((q, i) => { const f = div('fila ' + q.k, null, `top:${420 + i * 306}px`, w), h = div('fh', `<span>${q.title}</span>`, null, f); const m = mini(q.k, { len: 'crema', gar: 'verde', alu: 'teja' }[q.k]); m.className = 'mn'; f.appendChild(m); const c = div('fc', null, null, f); q.cifras.forEach(b => div('cd', `<i>${b[0]}</i>${b[2] ? `<b>${gui(b[1])}</b><u>${b[2]}</u>` : `<b class="no">No hace<br>falta</b>`}`, null, c)); });
  div('tf', 'En la rápida, desde que coge presión.<br>Prueba antes de apagar.', null, w); s._tb = w; };
ILL.tabla = (box, o) => { const x = lienzo(box); x.drawImage(fondo('trio'), 0, 0); return lt => { const w = o.scene._tb, q = p(lt, 0, .35); w.style.opacity = 1; w.style.transform = q < 1 ? `translateY(${((1 - eOut(q)) * 46).toFixed(2)}px)` : 'none'; }; };
window.__leg = { cv, fondo, memo, guiso, vapor, cucharada, GUARN }; // para sacar control/plato_a y plato_b
