// ================= 2 · granos, dados y materiales =================
const TIPO = {
  hecha: [['#CF7F45', '#93401A'], ['#BE6A38', '#7E3214'], ['#DB9258', '#A44C22'], ['#B25C30', '#6F2A10'], ['#E0A06A', '#AE5A2C']],
  cruda: [['#F39A95', '#CC5B5C'], ['#EE8882', '#BD4B4F'], ['#F7ACA4', '#D66E6C'], ['#E67B76', '#B5444A'], ['#FBC3B9', '#DD8480']],
  cebolla: [['#FFFBEA', '#E9D3A0'], ['#FFF6DA', '#E2C688'], ['#FFFDF3', '#EFDDB4']], zanahoria: [['#FFB04A', '#DE6A14'], ['#FF9E38', '#D25E10'], ['#FFBE62', '#E67A1E']], ajo: [['#FFFDF0', '#EBD9A6'], ['#FFF7DC', '#DEC68C']],
  pure: [['#FFF9E2', '#EAD39A'], ['#FFF5D4', '#E3C988']], queso: [['#FFE79A', '#E9A93C'], ['#FFDC7C', '#DE9430']]
};
function grano(x, cx, cy, r, R, tipo, som = '88,24,8') {  // grumo de carne: sombra debajo, dos tonos, fibras y brillo de jugo
  const [cl, os] = elige(R, TIPO[tipo]), jugo = tipo === 'hecha' || tipo === 'cruda', P = jugo ? irregular(R, cx, cy, r * (1 + R() * .45), r * (.72 + R() * .2), 7, .46, (R() - .5) * 2) : irregular(R, cx, cy, r * 1.3, r * .75, 8, .4, R() * 3);
  x.fillStyle = `rgba(${som},.5)`; suave(x, P.map(q => [q[0] + r * .16, q[1] + r * .3])); x.fill();
  suave(x, P); x.fillStyle = LG(x, cx - r * .7, cy - r * .8, cx + r * .6, cy + r * .8, [[0, cl], [.55, hexMix(cl, os, .5)], [1, os]]); x.fill();
  if (jugo) { x.strokeStyle = hexMix(os, '#3A0E06', .35); x.globalAlpha = .4; x.lineWidth = r * .09; for (let i = 0; i < 3; i++) { const a = cx + (R() - .5) * r, b = cy + (R() - .2) * r * .8; x.beginPath(); x.moveTo(a - r * .22, b); x.quadraticCurveTo(a, b + r * .13, a + r * .24, b - r * .04); x.stroke(); } x.globalAlpha = 1; }
  x.fillStyle = tipo === 'hecha' ? 'rgba(255,190,120,.42)' : 'rgba(255,240,226,.55)'; suave(x, irregular(R, cx - r * .24, cy - r * .32, r * .44, r * .24, 7, .3)); x.fill();
  if (R() < .75) { x.fillStyle = 'rgba(255,255,255,.88)'; elip(x, cx - r * .34, cy - r * .4, r * .17, r * .085, -.4); x.fill(); }
}
function dado(x, cx, cy, r, R, tipo) {             // verdura en daditos: cara de arriba, canto y brillo
  const [cl, os] = elige(R, TIPO[tipo]), a0 = R() * 1.5, P = [0, 1, 2, 3].map(i => { const a = a0 + i * PI / 2 + (R() - .5) * .3, q = r * (.85 + R() * .3); return [cx + Math.cos(a) * q, cy + Math.sin(a) * q * .72]; }), g = r * .42;
  x.lineWidth = r * .22; x.fillStyle = x.strokeStyle = 'rgba(88,24,8,.35)'; pts(x, P.map(q => [q[0] + r * .16, q[1] + g + r * .14])); x.fill();
  x.fillStyle = x.strokeStyle = os; P.forEach((q, i) => { const b = P[(i + 1) % 4]; pts(x, [q, b, [b[0], b[1] + g], [q[0], q[1] + g]]); x.fill(); x.stroke(); });
  x.fillStyle = x.strokeStyle = LG(x, cx - r, cy - r, cx + r, cy + r, [[0, cl], [1, hexMix(cl, os, .45)]]); pts(x, P); x.fill(); x.stroke();
  x.strokeStyle = 'rgba(255,255,255,.8)'; x.lineWidth = r * .13; x.beginPath(); x.moveTo(cx - r * .45, cy - r * .12); x.lineTo(cx - r * .02, cy - r * .3); x.stroke();
}
const pieza = (x, cx, cy, r, R, t) => t === 'hecha' || t === 'cruda' || t === 'pure' ? grano(x, cx, cy, r, R, t, t === 'pure' ? '120,84,30' : undefined) : dado(x, cx, cy, r, R, t);

// texturas en unidades de fuente; q = píxeles por unidad
const tex = (w, h, q, fn) => { const c = pinta(Math.ceil(w * q), Math.ceil(h * q), x => { x.scale(q, q); fn(x); }); c.q = q; return c; };
function mCarne(x, w, y0, h, R, e = 1) {            // relleno: salsa de tomate brillante y carne picada con verdura
  x.fillStyle = LG(x, 0, y0, 0, y0 + h, [[0, '#A92F12'], [.5, '#BE3D18'], [1, '#8C230D']]); x.fillRect(0, y0, w, h);
  const n = w * h / (e * e * 62), L = []; for (let i = 0; i < n; i++) L.push([R() * w, y0 + R() * h, R()]); L.sort((a, b) => a[1] - b[1]);
  L.forEach(([a, b, k]) => { if (k < .74) grano(x, a, b, e * (5.5 + R() * R() * 8.5), R, 'hecha', '92,18,4'); else if (k < .87) { const r = e * (4 + R() * 5); x.fillStyle = '#E2491F'; suave(x, irregular(R, a, b, r * 1.5, r, 7)); x.fill(); x.fillStyle = 'rgba(255,226,196,.85)'; elip(x, a - r * .4, b - r * .3, r * .42, r * .18, -.3); x.fill(); } else dado(x, a, b, e * (3.6 + R() * 3), R, k < .94 ? 'zanahoria' : 'cebolla'); });
  for (let i = 0; i < n / 10; i++) { x.fillStyle = 'rgba(255,238,218,.8)'; elip(x, R() * w, y0 + R() * h, e * (.8 + R() * 1.6), e * .7, -.3); x.fill(); }
}
function mPure(x, w, y0, h, R, arriba) {           // puré: pasadas suaves, grumitos y poros
  x.fillStyle = arriba ? LG(x, 0, y0, w, y0 + h, [[0, '#FFF6D8'], [.5, '#FBEBBD'], [1, '#F0D99C']]) : LG(x, 0, y0, 0, y0 + h, [[0, '#F3DFA6'], [.3, '#FFF3CF'], [.75, '#FBE9B8'], [1, '#E6CC8C']]); x.fillRect(0, y0, w, h);
  const n = w * h / 420; for (let i = 0; i < n; i++) { const a = R() * w, b = y0 + R() * h, r = 7 + R() * 17, P = irregular(R, a, b, r, r * (arriba ? .5 : .42), 8, .35, (R() - .5) * .5); x.fillStyle = `rgba(190,146,66,${arriba ? .13 : .2})`; suave(x, P.map(q => [q[0] + 1, q[1] + 2.6])); x.fill(); x.fillStyle = R() < .6 ? `rgba(255,249,226,${arriba ? .34 : .72})` : `rgba(250,230,180,${arriba ? .3 : .6})`; suave(x, P); x.fill(); }
  for (let i = 0; i < n * 1.2; i++) { const a = R() * w, b = y0 + R() * h, r = .8 + R() * 1.8; x.fillStyle = 'rgba(178,128,50,.4)'; elip(x, a, b, r * 1.3, r * .8); x.fill(); x.fillStyle = 'rgba(255,255,244,.9)'; elip(x, a + .3, b + r * .9, r * 1.1, r * .35); x.fill(); }
  for (let i = 0; i < n / 3; i++) { const a = R() * w, b = y0 + R() * h; x.strokeStyle = `rgba(255,255,246,${arriba ? .5 : .85})`; x.lineWidth = 1 + R() * 1.4; x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo(a + 8, b - 3 - R() * 3, a + 14 + R() * 12, b); x.stroke(); }
}
function hebra(x, a, b, l, g, R, cl, os) { const dx = Math.cos(g) * l, dy = Math.sin(g) * l, c = (R() - .5) * l * .5, f = d => { x.beginPath(); x.moveTo(a - dx, b - dy + d); x.quadraticCurveTo(a + c, b + c + d, a + dx, b + dy + d); }; x.strokeStyle = 'rgba(120,70,14,.35)'; x.lineWidth = 5; f(2.6); x.stroke(); x.strokeStyle = os; x.lineWidth = 4.4; f(.8); x.stroke(); x.strokeStyle = cl; x.lineWidth = 2.6; f(-.5); x.stroke(); }
function mCostra(x, w, h, R, est = 2) {            // cara gratinada. est: 0 queso rallado crudo · 1 fundido · 2 dorado con burbujas
  if (est === 0) { mPure(x, w, 0, h, R, true); for (let i = 0; i < w * h / 105; i++) hebra(x, R() * w, R() * h, 7 + R() * 10, R() * PI, R, elige(R, ['#FFF0A8', '#FFE88C', '#FFF6C4']), elige(R, ['#E8BE54', '#DDAE44'])); return; }
  const d = est === 2; x.fillStyle = LG(x, 0, 0, w, h, d ? [[0, '#FFC952'], [.5, '#F7B03A'], [1, '#EC9A2C']] : [[0, '#FFE48E'], [1, '#FBD068']]); x.fillRect(0, 0, w, h);
  const mancha = (n, r0, r1, col, a, b) => { x.save(); x.filter = `blur(${b * x.getTransform().a}px)`; for (let i = 0; i < n; i++) { x.fillStyle = hexA(elige(R, col), a * (.6 + R() * .5)); suave(x, irregular(R, R() * w, R() * h, lerp(r0, r1, R()), lerp(r0, r1, R()) * .8, 9, .5, R() * 3)); x.fill(); } x.restore(); }, A = w * h / 1000;
  mancha(A / 7, 18, 46, ['#FFE07C', '#FFEBA0'], .8, 6);
  if (d) { mancha(A / 9, 22, 52, ['#E0761A', '#D4620F'], .85, 7); mancha(A / 13, 16, 38, ['#B5450C', '#A93A0A'], .92, 5); mancha(A / 20, 7, 20, ['#7F2A08', '#8E3209'], .8, 3); }
  if (d) [[470, 170, 34], [590, 215, 40], [430, 290, 36], [565, 325, 34], [510, 235, 22], [90, 90, 34], [215, 250, 42], [300, 110, 30]].forEach(([a, b, r]) => { x.save(); x.filter = `blur(${6 * x.getTransform().a}px)`; x.fillStyle = 'rgba(196,84,16,.85)'; suave(x, irregular(R, a, b, r * 1.25, r, 9, .5)); x.fill(); x.filter = `blur(${3.5 * x.getTransform().a}px)`; x.fillStyle = 'rgba(138,50,8,.72)'; suave(x, irregular(R, a + 4, b + 3, r * .7, r * .5, 8, .6)); x.fill(); x.restore(); });
  // charcos y pliegues del queso, con canto claro arriba a la izquierda y oscuro abajo a la derecha
  for (let i = 0; i < A * .8; i++) { const a = R() * w, b = R() * h, r = 9 + R() * 22, P = irregular(R, a, b, r, r * .8, 9, .42, R() * 3); x.lineWidth = 1.8; x.strokeStyle = d ? 'rgba(134,52,8,.3)' : 'rgba(196,130,30,.4)'; suave(x, P.map(q => [q[0] + 1.6, q[1] + 2.2])); x.stroke(); x.fillStyle = d ? 'rgba(255,206,92,.2)' : 'rgba(255,240,176,.35)'; suave(x, P); x.fill(); x.save(); x.clip(); x.strokeStyle = 'rgba(255,240,176,.5)'; x.lineWidth = 3; suave(x, P.map(q => [q[0] + 1.5, q[1] + 2])); x.stroke(); x.restore(); }
  // burbujas
  const bur = []; for (let i = 0; i < A * (d ? 3 : 1.4); i++) { const a = R() * w, b = R() * h, r = 2.6 + R() * R() * 11; if (bur.every(q => Math.hypot(q[0] - a, q[1] - b) > (q[2] + r) * .82)) bur.push([a, b, r]); }
  bur.forEach(([a, b, r]) => { const t = d && R() < .42, P = irregular(R, a, b, r * 1.12, r, 8, .28, R() * 3); x.fillStyle = 'rgba(112,40,6,.38)'; suave(x, P.map(q => [q[0] + r * .2, q[1] + r * .34])); x.fill(); x.fillStyle = RG(x, a, b, r * 1.15, t ? [[0, '#F0A03A'], [.5, '#C9621A'], [1, '#8E350C']] : [[0, '#FFEDA6'], [.55, '#FBC552'], [1, d ? '#DB8420' : '#EDB445']], a - r * .3, b - r * .4); suave(x, P); x.fill(); x.fillStyle = `rgba(255,255,240,${r > 5 ? .9 : .55})`; elip(x, a - r * .34, b - r * .42, r * .3, r * .15, -.5); x.fill(); if (r > 6) { x.strokeStyle = 'rgba(255,232,160,.6)'; x.lineWidth = r * .1; x.beginPath(); x.arc(a, b, r * .74, .3, 1.5); x.stroke(); } });
  // aceite: brillos con forma, y motas tostadas
  for (let i = 0; i < A * 1.1; i++) { const a = R() * w, b = R() * h, l = 5 + R() * 13; x.strokeStyle = `rgba(255,253,228,${.5 + R() * .4})`; x.lineWidth = 1.4 + R() * 2; x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo(a + l * .5, b - 3 - R() * 4, a + l, b + (R() - .5) * 4); x.stroke(); }
  if (d) for (let i = 0; i < A * 2.4; i++) { x.fillStyle = `rgba(104,34,6,${.35 + R() * .4})`; suave(x, irregular(R, R() * w, R() * h, .8 + R() * 2.4, .7 + R() * 1.6, 6)); x.fill(); }
}

// ================= 3 · la fuente en tres cuartos (proyección paralela) =================
const G = rad(28), KA = .5, AX = Math.cos(G), AY = -Math.sin(G) * KA, BX = Math.sin(G), BY = Math.cos(G) * KA;
const DA = 650, DB = 360, Z1 = 38, Z2 = 102, Z3 = 156, Z4 = 174, ZR = 190, A0 = 370, B0 = 110, LA = DA - A0, LB = DB - B0;
const pr = (F, a, b, z = 0) => [F.x + F.s * (a * AX + b * BX), F.y + F.s * (a * AY + b * BY - z)];
const plano = (x, F, a, b, z, u, v) => { const o = pr(F, a, b, z), s = F.s; x.transform(s * u[0], s * u[1], s * v[0], s * v[1], o[0], o[1]); };
const EA = [AX, AY], EB = [BX, BY], EZ = [0, 1];
const rr = (a0, b0, a1, b1, r, N = 9) => { const L = []; [[a1 - r, b0 + r, -90], [a1 - r, b1 - r, 0], [a0 + r, b1 - r, 90], [a0 + r, b0 + r, 180]].forEach(([a, b, g]) => { for (let i = 0; i <= N; i++) { const t = rad(g + 90 * i / N); L.push([a + r * Math.cos(t), b + r * Math.sin(t)]); } }); return L; };
const poli = (F, L, z) => L.map(q => pr(F, q[0], q[1], z));
const LUZ = (na, nb) => clamp(.5 - na * .42 + nb * .16);
// pared extruida: tramos cuya normal (hacia fuera, o hacia dentro si «int») mira aquí
function paredes(x, F, L, z0, z1, tono, int, L2 = L) { for (let i = 0; i < L.length; i++) { const A = L[i], B = L[(i + 1) % L.length], A2 = L2[i], B2 = L2[(i + 1) % L.length]; let na = B[1] - A[1], nb = -(B[0] - A[0]); const m = Math.hypot(na, nb) || 1; na /= m; nb /= m; if (int) { na = -na; nb = -nb; } if (na * AY + nb * BY <= .001) continue; const a = pr(F, ...A, z1), b = pr(F, ...B, z1), c = pr(F, ...B2, z0), d = pr(F, ...A2, z0); x.fillStyle = x.strokeStyle = tono(x, LUZ(na, nb), Math.min(a[1], b[1]), Math.max(c[1], d[1])); x.lineWidth = 1; pts(x, [a, b, c, d]); x.fill(); x.stroke(); } }
const loza = (x, l, y0, y1) => LG(x, 0, y0, 0, y1, [[0, hexMix('#B7A6AC', '#FFFFFF', l)], [.6, hexMix('#A8959D', '#F6EFEA', l)], [1, hexMix('#6F5560', '#CDBDBC', l)]]);
const azul = (x, l) => hexMix('#16305F', '#4F82C9', l), lozaInt = (x, l, y0, y1) => LG(x, 0, y0, 0, y1, [[0, hexMix('#B5A4A6', '#FFFDF8', l)], [1, hexMix('#8D777D', '#E2D6CF', l)]]);
const INT = rr(0, 0, DA, DB, 26), BOCA = rr(-3, -3, DA + 3, DB + 3, 28), EXT = rr(-13, -13, DA + 13, DB + 13, 36), PIE = rr(12, 10, DA - 12, DB - 10, 34), ALA = rr(-23, -23, DA + 23, DB + 23, 44), ALA2 = rr(-17, -17, DA + 17, DB + 17, 39);
function asa(x, F, izq) {
  const a = izq ? -20 : DA + 20, f = izq ? -1 : 1, b0 = 92, b1 = DB - 92, z = ZR - 16, T = 15, S = rr(Math.min(a, a + f * 62), b0, Math.max(a, a + f * 62), b1, 20), H = rr(Math.min(a + f * 20, a + f * 42), b0 + 40, Math.max(a + f * 20, a + f * 42), b1 - 40, 10.9);
  paredes(x, F, S, z - T, z, loza); x.beginPath(); const P = poli(F, S, z), Q = poli(F, H, z); [P, Q].forEach(L => { L.forEach((q, i) => i ? x.lineTo(...q) : x.moveTo(...q)); x.closePath(); }); x.fillStyle = LG(x, P[0][0] - 80, P[0][1] - 40, P[0][0] + 60, P[0][1] + 120, [[0, '#FFFFFF'], [1, '#E2D6D2']]); x.fill('evenodd');
  con(x, () => { pts(x, Q); x.clip(); paredes(x, F, H, z - T, z, (x, l) => hexMix('#7E6A70', '#CFC2BF', l), true); }); x.strokeStyle = 'rgba(255,255,255,.9)'; x.lineWidth = 2.4 * F.s; pts(x, P.slice(18, 34), false); x.stroke();
}
// fuente entera; «dentro» pinta el contenido, ya recortado a la boca
function fuente(x, F, dentro, o = {}) {
  const s = F.s, som = poli(F, PIE, -14);
  if (!o.sinSombra) { borr(x, 26 * s, () => { x.fillStyle = 'rgba(14,0,8,.62)'; pts(x, som.map(q => [q[0] + 34 * s, q[1] + 20 * s])); x.fill(); }); borr(x, 7 * s, () => { x.fillStyle = 'rgba(10,0,6,.7)'; pts(x, som.map(q => [q[0] + 6 * s, q[1] + 5 * s])); x.fill(); }); }
  asa(x, F, false); { const y = cv(); paredes(y, F, EXT, -14, ZR - 6, loza, false, PIE); y.globalCompositeOperation = 'source-atop'; const g0 = pr(F, 0, DB, 0)[0], g1 = pr(F, DA, DB, 0)[0]; y.fillStyle = LG(y, g0, 0, g1, 0, [[0, 'rgba(80,30,50,0)'], [.5, 'rgba(80,30,50,.06)'], [1, 'rgba(80,30,50,.36)']]); y.fillRect(g0, 0, 1080, 1920); const v = pr(F, 0, DB, -14)[1]; y.transform(1, AY / AX, 0, 1, 0, 0); const bb = pr(F, 0, DB, -14), w0 = bb[1] - bb[0] * AY / AX; y.fillStyle = LG(y, 0, w0 - 70 * s, 0, w0, [[0, 'rgba(110,30,60,0)'], [1, 'rgba(110,30,60,.3)']]); y.fillRect(g0 - 20 * s, w0 - 70 * s, 1080, 120 * s); x.drawImage(y.canvas, 0, 0); }
  // brillo de ventana en la pared larga y sombra bajo el ala
  con(x, () => { const f = [pr(F, 40, DB + 13, ZR - 30), pr(F, DA - 30, DB + 13, ZR - 30), pr(F, DA - 40, DB - 10, -4), pr(F, 50, DB - 10, -4)]; borr(x, 5 * s, () => { x.strokeStyle = 'rgba(70,40,54,.35)'; x.lineWidth = 16 * s; pts(x, [pr(F, -8, 20, ZR - 26), pr(F, -8, DB, ZR - 26), pr(F, 8, DB + 12, ZR - 26), pr(F, DA, DB + 12, ZR - 26)], false); x.stroke(); }); pts(x, f); x.clip(); borr(x, 4 * s, () => { [[60, 26], [98, 9]].forEach(([a, w]) => { x.fillStyle = 'rgba(255,255,255,.9)'; pts(x, [pr(F, a, DB + 13, ZR - 44), pr(F, a + w, DB + 13, ZR - 44), pr(F, a + w + 6, DB, 40), pr(F, a + 6, DB, 40)]); x.fill(); }); }); });
  asa(x, F, true);
  paredes(x, F, ALA, ZR - 13, ZR, azul); x.fillStyle = LG(x, F.x, 0, F.x + 780 * s, 0, [[0, '#5F92D6'], [.5, '#3F70B8'], [1, '#28508F']]); pts(x, poli(F, ALA, ZR)); x.fill();
  const P2 = poli(F, ALA2, ZR); x.fillStyle = LG(x, F.x, F.y - 200 * s, F.x + 700 * s, F.y, [[0, '#FFFFFF'], [.6, '#F8F2EC'], [1, '#DDD0CB']]); pts(x, P2); x.fill();
  const B = poli(F, BOCA, ZR); con(x, () => { pts(x, B); x.clip(); x.fillStyle = '#CDBFB9'; x.fillRect(0, 0, 1080, 1920); paredes(x, F, INT, 0, ZR, lozaInt, true); const S = poli(F, INT, 0); x.fillStyle = LG(x, S[0][0] - 600 * s, 0, S[0][0], 0, [[0, '#C9BBB6'], [.4, '#F2EAE4'], [1, '#FFFCF7']]); pts(x, S); x.fill(); borr(x, 12 * s, () => { x.strokeStyle = 'rgba(70,36,46,.35)'; x.lineWidth = 18 * s; pts(x, S); x.stroke(); }); if (dentro) dentro(); });
  x.strokeStyle = 'rgba(90,60,66,.35)'; x.lineWidth = 2 * s; pts(x, B); x.stroke();
  x.strokeStyle = 'rgba(255,255,255,.95)'; x.lineWidth = 3.4 * s; const V = poli(F, ALA, ZR - 3); pts(x, V.slice(16, 25), false); x.globalAlpha = .55; x.stroke(); x.globalAlpha = 1;
}
// superficie de una capa a la altura z. hasta: 0–1 (extendida de izquierda a derecha, con frente irregular)
function nivel(x, F, t, z, o = {}) {
  const L = poli(F, INT, z), k = o.hasta ?? 1; if (k <= 0) return;
  con(x, () => { pts(x, L); x.clip();
    if (k < 1) { const R = RNG(5), e = k * (DA + 90) - 45, W = []; for (let i = 0; i <= 26; i++) W.push([e + Math.sin(i * .9) * 15 + Math.sin(i * 2.3 + 1) * 8 + R() * 6, i * DB / 26]); borr(x, 8 * F.s, () => { x.strokeStyle = 'rgba(70,24,10,.55)'; x.lineWidth = 26 * F.s; pts(x, W.map(q => pr(F, q[0] + 6, q[1], z - 14)), false); x.stroke(); }); pts(x, [...W.map(q => pr(F, q[0], q[1], z)), pr(F, -20, DB + 9, z), pr(F, -20, -9, z)]); x.clip(); }
    if (o.hueco) { x.beginPath(); [poli(F, [[-40, -40], [DA + 40, -40], [DA + 40, DB + 40], [-40, DB + 40]], z), poli(F, BORDE_H, z)].forEach(P => { P.forEach((q, i) => i ? x.lineTo(...q) : x.moveTo(...q)); x.closePath(); }); x.clip('evenodd'); }
    con(x, () => { plano(x, F, 0, 0, z, EA, EB); x.drawImage(t, 0, 0, DA, DB); });
    // volumen general: luz de arriba a la izquierda, canto en sombra junto a la loza
    x.fillStyle = LG(x, F.x, F.y - 200 * F.s, F.x + 780 * F.s, F.y, [[0, 'rgba(255,250,220,.2)'], [.45, 'rgba(255,250,220,0)'], [1, 'rgba(96,30,4,.24)']]); x.fillRect(0, 0, 1080, 1920);
    borr(x, 5 * F.s, () => { x.strokeStyle = o.canto || 'rgba(120,50,8,.5)'; x.lineWidth = 13 * F.s; pts(x, L); x.stroke(); });
  });
}
// ================= 4 · la porción =================
const ond = (u, f) => Math.sin(u * .043 + f) * 3 + Math.sin(u * .11 + f * 2.1) * 1.8 + Math.sin(u * .023 + f * .7) * 3;
const BORDE_H = (() => { const L = []; for (let i = 0; i <= 20; i++) L.push([A0 + ond(i * 13, 2) * .45, DB + 9 - i / 20 * (DB + 9 - B0)]); for (let i = 0; i <= 20; i++) L.push([A0 + i / 20 * (LA + 9), B0 + ond(i * 14, 5) * .45]); L.push([DA + 9, DB + 9]); return L; })();
// cara vertical con las cuatro capas: costra con goteo, puré, carne, puré
function texCapas(w, q, seed) { return tex(w, Z4, q, x => { const R = RNG(seed), H = Z4, y1 = H - Z3, y2 = H - Z2, y3 = H - Z1;
  mPure(x, w, 0, y2 + 10, R); mPure(x, w, y3 - 8, Z1 + 8, R);
  const carne = tex(w, Z4, q, y => { mCarne(y, w, y2 - 9, y3 - y2 + 18, RNG(seed + 1)); y.globalCompositeOperation = 'destination-in'; y.beginPath(); for (let a = 0; a <= w + 4; a += 4) y.lineTo(a, y2 + ond(a, seed)); for (let a = w + 4; a >= -4; a -= 4) y.lineTo(a, y3 + ond(a, seed + 3) * .8); y.closePath(); y.fill(); });
  borr(x, 3.4 * q, () => { x.strokeStyle = 'rgba(150,64,14,.55)'; x.lineWidth = 9; x.beginPath(); for (let a = 0; a <= w + 4; a += 4) x.lineTo(a, y3 + ond(a, seed + 3) * .8 + 2); x.stroke(); x.strokeStyle = 'rgba(170,100,30,.4)'; x.beginPath(); for (let a = 0; a <= w + 4; a += 4) x.lineTo(a, y2 + ond(a, seed) - 1); x.stroke(); });
  x.drawImage(carne, 0, 0, w, Z4);
  for (let i = 0; i < w / 12; i++) { const a = R() * w; pieza(x, a, (R() < .5 ? y2 + ond(a, seed) : y3 + ond(a, seed + 3) * .8) + (R() - .5) * 5, 3.4 + R() * 3.6, R, R() < .8 ? 'hecha' : 'zanahoria'); }
  for (let i = 0; i < w / 34; i++) { const a = R() * w, l = 5 + R() * 13, b = y3 + ond(a, seed + 3) * .8; x.strokeStyle = 'rgba(203,66,24,.85)'; x.lineWidth = 3 + R() * 2.4; x.beginPath(); x.moveTo(a, b - 2); x.lineTo(a + 1, b + l); x.stroke(); x.strokeStyle = 'rgba(255,214,180,.8)'; x.lineWidth = 1; x.beginPath(); x.moveTo(a - .8, b + 1); x.lineTo(a, b + l - 1); x.stroke(); }
  // canto de la costra, con queso que gotea
  const gota = a => y1 + ond(a, seed + 6) * .7 + 13 * Math.pow(Math.max(0, Math.sin(a * .052 + seed)), 3) + 9 * Math.pow(Math.max(0, Math.sin(a * .087 + seed * 2)), 5), camino = d => { x.beginPath(); x.moveTo(-4, -4); for (let a = -4; a <= w + 4; a += 3) x.lineTo(a, gota(a) + d); x.lineTo(w + 4, -4); x.closePath(); };
  borr(x, 2.6 * q, () => { camino(6); x.fillStyle = 'rgba(140,70,12,.55)'; x.fill(); }); camino(0); x.fillStyle = LG(x, 0, 0, 0, y1 + 14, [[0, '#F2A432'], [.35, '#D97A1C'], [.8, '#F0A83A'], [1, '#FFD066']]); x.fill();
  con(x, () => { camino(0); x.clip(); for (let i = 0; i < w / 5; i++) { x.fillStyle = hexA(elige(R, ['#9C400E', '#FFD978', '#B9560F', '#FFE79E']), .55); suave(x, irregular(R, R() * w, R() * 24, 3 + R() * 9, 2 + R() * 4, 7)); x.fill(); } }); x.strokeStyle = 'rgba(255,240,180,.85)'; x.lineWidth = 1.5; x.beginPath(); for (let a = 0; a <= w; a += 3) x.lineTo(a, gota(a) - 2.2); x.stroke();
}); }
const TX = {}, tx = (k, fn) => TX[k] || (TX[k] = fn()), COS = (est, q = 1.7) => tx('cos' + est + q, () => tex(DA, DB, q, x => mCostra(x, DA, DB, RNG(23 + (est === 0 ? 5 : 0)), est)));
// una losa: caras izquierda (a = a0) y frontal (b = b1) y tapa
function luces(x, F, a0, b0, a1, b1, z0, z1) {
  const q = (x, P, st) => con(x, () => { pts(x, P); x.clip(); x.globalCompositeOperation = 'source-atop'; x.fillStyle = st; x.fillRect(0, 0, 1080, 1920); }), I = [pr(F, a0, b0, z1), pr(F, a0, b1, z1), pr(F, a0, b1, z0), pr(F, a0, b0, z0)], D = [pr(F, a0, b1, z1), pr(F, a1, b1, z1), pr(F, a1, b1, z0), pr(F, a0, b1, z0)];
  q(x, I, LG(x, I[0][0], 0, I[1][0], 0, [[0, 'rgba(96,36,6,.2)'], [.4, 'rgba(255,246,214,.1)'], [1, 'rgba(255,246,214,.2)']])); q(x, D, LG(x, D[0][0], 0, D[1][0], 0, [[0, 'rgba(96,40,10,.04)'], [.5, 'rgba(110,40,6,.08)'], [1, 'rgba(110,34,6,.28)']]));
}
function porcion(x, F, q = F.s * 1.5) {
  const f = tx('f' + q, () => texCapas(LA, q, 11)), l = tx('l' + q, () => texCapas(LB, q, 29)), R = RNG(8), s = F.s, c = COS(2, Math.max(1.7, q));
  con(x, () => { plano(x, F, A0, B0, Z4, EB, EZ); x.drawImage(l, 0, 0, LB, Z4); }); con(x, () => { plano(x, F, A0, DB, Z4, EA, EZ); x.drawImage(f, 0, 0, LA, Z4); }); luces(x, F, A0, B0, DA, DB, 0, Z4);
  // aristas vivas: granos de carne y grumos de puré que asoman por la silueta y por la esquina
  [[A0, B0, 1], [A0, DB, .8], [DA, DB, 1]].forEach(([a, b, k]) => { for (let z = Z1 + 3; z < Z2 - 2; z += 7 + R() * 4) { const p0 = pr(F, a, b, z); pieza(x, p0[0] + (R() - .5) * 5 * s, p0[1], s * (4.6 + R() * 3.4) * k, R, 'hecha'); } for (let z = 3; z < Z3 - 8; z += 5 + R() * 6) if (z < Z1 - 5 || z > Z2 + 6) { const p0 = pr(F, a, b, z); x.fillStyle = a === DA ? '#D9BF86' : b === DB ? '#FFF6D8' : '#F6E6B6'; suave(x, irregular(R, p0[0], p0[1], s * (1.6 + R() * 2.6), s * (4 + R() * 4), 7, .35)); x.fill(); } });
  [[A0, B0, A0, DB, 17], [A0, DB, DA, DB, 20]].forEach(([a, b, c, d, n]) => { for (let i = 0; i < n; i++) { const u = R(), p0 = pr(F, lerp(a, c, u), lerp(b, d, u), 1); if (R() < .12) grano(x, p0[0], p0[1], s * (3 + R() * 3), R, 'hecha'); else { x.fillStyle = '#E3CB91'; suave(x, irregular(R, p0[0], p0[1] - s, s * (4 + R() * 6), s * (2 + R() * 2), 8, .3)); x.fill(); } } });
  // tapa de costra: borde irregular con bultos dorados
  const T = []; [[A0, B0, DA, B0], [DA, B0, DA, DB], [DA, DB, A0, DB], [A0, DB, A0, B0]].forEach(([a, b, c, d], j) => { for (let i = 0; i < 16; i++) { const u = i / 16, w = ond(u * 300, j * 3 + 1) * .55; T.push(pr(F, lerp(a, c, u) + (j % 2 ? w : 0), lerp(b, d, u) + (j % 2 ? 0 : w), Z4 + ond(u * 260, j + 4) * .35)); } });
  x.strokeStyle = '#D9831F'; x.lineWidth = 9 * s; suave(x, T.map(q => [q[0], q[1] + 4 * s])); x.stroke();
  con(x, () => { suave(x, T); x.clip(); plano(x, F, A0, B0, Z4 + 1, EA, EB); const e = c.width / DA; x.drawImage(c, A0 * e - 6 * e, B0 * e - 6 * e, (LA + 6) * e, (LB + 6) * e, -6, -6, LA + 6, LB + 6); });
  con(x, () => { suave(x, T); x.clip(); x.fillStyle = LG(x, ...pr(F, A0, B0, Z4), ...pr(F, DA, DB, Z4), [[0, 'rgba(255,250,214,.3)'], [.5, 'rgba(255,250,214,0)'], [1, 'rgba(110,34,4,.22)']]); x.fillRect(0, 0, 1080, 1920); });
  for (let i = 0; i < 30; i++) { const j = Math.floor(R() * 64), p0 = T[j], r = s * (2 + R() * 3.4); x.fillStyle = RG(x, p0[0], p0[1], r * 1.2, j < 32 || R() < .4 ? [[0, '#F3A83E'], [.6, '#CC6A1A'], [1, '#93390C']] : [[0, '#FFEBA2'], [.6, '#F7BC48'], [1, '#D07C1E']], p0[0] - r * .3, p0[1] - r * .4); suave(x, irregular(R, p0[0], p0[1] + r * .3, r * 2.3, r * .8, 8, .4)); x.fill(); x.fillStyle = 'rgba(255,255,236,.6)'; elip(x, p0[0] - r * .4, p0[1] - r * .3, r * .4, r * .16, -.3); x.fill(); }
  x.strokeStyle = 'rgba(255,240,178,.7)'; x.lineWidth = 2.2 * s; pts(x, T.slice(33, 63), false); x.stroke();
}
// hueco que deja la porción: suelo con restos, corte del fondo y sombra
function hueco(x, F) {
  const s = F.s, R = RNG(77); con(x, () => { plano(x, F, A0, B0, 0, EA, EB); x.fillStyle = 'rgba(203,120,60,.3)'; suave(x, irregular(R, LA * .5, LB * .5, LA * .4, LB * .36, 12, .3)); x.fill(); });
  // restos pegados a la pared del fondo
  for (let i = 0; i < 30; i++) { const z = R() < .4 ? Z4 - 8 + R() * 12 : R() * Z3, q = pr(F, DA - 1, B0 + 8 + R() * (LB - 16), z); x.fillStyle = hexA(z > Z3 ? elige(R, ['#C8681A', '#9C430F', '#E9A238']) : z > Z1 && z < Z2 ? elige(R, ['#C4502A', '#A64A24']) : '#EAD6A0', .75); suave(x, irregular(R, q[0], q[1], s * (4 + R() * 9), s * (2 + R() * 5), 8, .5)); x.fill(); }
  for (let i = 0; i < 24; i++) { const q = pr(F, A0 + R() * LA, B0 + R() * LB * .8, 2); pieza(x, q[0], q[1], s * (3 + R() * 4), R, R() < .45 ? 'pure' : R() < .85 ? 'hecha' : 'zanahoria'); }
  const f = tx('f' + s * 1.5, () => texCapas(LA, s * 1.5, 11)); con(x, () => { plano(x, F, A0, B0, Z4, EA, EZ); x.drawImage(f, 0, 0, LA, Z4); x.fillStyle = LG(x, 0, 0, LA, 0, [[0, 'rgba(70,16,4,.5)'], [.4, 'rgba(70,16,4,.2)'], [1, 'rgba(70,16,4,.12)']]); x.fillRect(0, 0, LA, Z4); x.fillStyle = LG(x, 0, 0, 0, Z4, [[0, 'rgba(60,10,4,0)'], [1, 'rgba(60,10,4,.4)']]); x.fillRect(0, 0, LA, Z4); });
}
const fuenteHueco = (x, F, o) => fuente(x, F, () => { hueco(x, F); nivel(x, F, COS(2), Z4, { hueco: 1 }); x.strokeStyle = 'rgba(255,226,140,.9)'; x.lineWidth = 3 * F.s; pts(x, poli(F, BORDE_H.slice(0, 41), Z4), false); x.stroke(); }, o);
const fuenteLlena = (x, F, est = 2, o) => fuente(x, F, () => nivel(x, F, COS(est), Z4, est === 2 ? {} : { canto: 'rgba(150,96,30,.35)' }), o);
// hilos de queso, de la costra de la fuente al canto de la porción (dx, dy: cuánto se ha separado)
const HILOS = (() => { const R = RNG(12); return [...Array(9)].map((_, i) => ({ b: B0 + 14 + i / 8 * (LB - 34) + (R() - .5) * 12, w: 7 + R() * 7, z: Z3 - 2 - R() * 10, c: R(), r: .62 + R() * .7, d: (R() - .5) * 24 })); })();
function hilos(x, F, dx, dy, u) {
  const s = F.s; HILOS.forEach(h => { const A = pr(F, A0 - 6 - h.c * 16, h.b + h.d * .5, Z4 - 1), B0_ = pr(F, A0 + 2, h.b, h.z), B = [B0_[0] + dx, B0_[1] + dy], roto = clamp((u - h.r) / .16), Lg = Math.hypot(B[0] - A[0], B[1] - A[1]); if (Lg < 12 || roto >= 1 && h.r < .75 && u > h.r + .5) return;
    const tramo = (P, Q, w0, w1, wm, g) => { const m = [(P[0] + Q[0]) / 2 - 8 * s, (P[1] + Q[1]) / 2 + g], I = [], D = []; for (let i = 0; i <= 16; i++) { const t = i / 16, a = (1 - t) * (1 - t), b = 2 * t * (1 - t), c = t * t, X = a * P[0] + b * m[0] + c * Q[0], Y = a * P[1] + b * m[1] + c * Q[1], w = lerp(wm, t < .5 ? w0 : w1, Math.pow(Math.abs(t - .5) * 2, 3)) / 2; I.push([X - w, Y]); D.unshift([X + w, Y]); } x.fillStyle = LG(x, P[0] - 6, 0, P[0] + 14 * s, 0, [[0, '#FFF0A8'], [.5, '#FBCB58'], [1, '#D98E24']]); pts(x, [...I, ...D]); x.fill(); x.strokeStyle = 'rgba(148,76,10,.45)'; x.lineWidth = 1.2; pts(x, D, false); x.stroke(); x.strokeStyle = 'rgba(255,255,232,.9)'; x.lineWidth = Math.max(1, wm * .3); pts(x, I.map(q => [q[0] + wm * .35, q[1]]), false); x.stroke(); };
    const w = h.w * s, wm = Math.max(1.6 * s, w * (1 - .75 * clamp(u))); if (!roto) tramo(A, B, w * 2.2, w * 1.9, wm, (10 + 16 * h.c) * s * (1 - u * .5)); else { const q = lerp(.48, .1, roto); tramo(A, [lerp(A[0], B[0], q), lerp(A[1], B[1], q) + 6], w * 2.2, wm, wm, 6); tramo(B, [lerp(B[0], A[0], q) , lerp(B[1], A[1], q) + 16 * roto], w * 1.9, wm, wm, 4); } });
}
// paleta de servir: hoja bajo la porción, cuello y mango hacia arriba a la derecha
function paleta(x, F) {
  const s = F.s, V = [[A0 + 26, B0 + 40], [DA + 26, B0 + 20], [DA + 58, B0 + 92], [DA + 58, B0 + 150], [DA + 26, DB - 26], [A0 + 26, DB - 46]].map(q => pr(F, q[0], q[1], -3));
  x.fillStyle = '#4F4A55'; pts(x, V.map(p => [p[0], p[1] + 8 * s])); x.fill(); x.fillStyle = LG(x, V[0][0], 0, V[3][0], 0, [[0, '#A9AEBA'], [.55, '#8D93A0'], [.8, '#FBFCFE'], [1, '#B4BAC6']]); pts(x, V); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2.4 * s; pts(x, [V[5], V[4], V[3]], false); x.stroke();
  const [bx, by] = pr(F, DA + 50, B0 + 122, -3), cu = d => { x.beginPath(); x.moveTo(bx - 8 * s, by + d); x.bezierCurveTo(bx + 42 * s, by - 12 * s + d, bx + 40 * s, by - 62 * s + d, bx + 92 * s, by - 96 * s + d); };
  x.lineCap = 'butt'; x.strokeStyle = '#4A4450'; x.lineWidth = 25 * s; cu(3); x.stroke(); x.strokeStyle = LG(x, 0, by - 96 * s, 0, by, [[0, '#F4F6FA'], [.5, '#A0A6B2'], [1, '#E2E6EC']]); x.lineWidth = 19 * s; cu(0); x.stroke(); x.strokeStyle = 'rgba(255,255,255,.95)'; x.lineWidth = 4 * s; cu(-5 * s); x.stroke(); x.lineCap = 'round';
  con(x, () => { x.translate(bx + 82 * s, by - 90 * s); x.rotate(rad(-32)); x.scale(s, s); x.fillStyle = LG(x, 0, -24, 0, 24, [[0, '#B87A48'], [.35, '#8A4F28'], [1, '#43200D']]); x.beginPath(); x.roundRect(0, -22, 430, 44, 20); x.fill(); x.strokeStyle = 'rgba(60,24,8,.4)'; x.lineWidth = 2; [-6, 3, 11].forEach((y, i) => { x.beginPath(); x.moveTo(26, y); x.bezierCurveTo(120, y + 5, 260, y - 5, 410, y + i); x.stroke(); }); x.strokeStyle = 'rgba(255,220,170,.75)'; x.lineWidth = 5; x.beginPath(); x.moveTo(20, -13); x.lineTo(400, -13); x.stroke(); });
}
// ================= 5 · plato y guarnición =================
function plato(x, cx, cy, rx, ry, g = 22) {
  borr(x, 24, () => { x.fillStyle = 'rgba(14,0,8,.6)'; elip(x, cx + 24, cy + g + 28, rx, ry * 1.02); x.fill(); });
  x.fillStyle = LG(x, cx - rx, 0, cx + rx, 0, [[0, '#6E96CF'], [.3, '#3E6DB3'], [1, '#16305F']]); elip(x, cx, cy + g, rx * .985, ry * .985); x.fill();
  x.fillStyle = LG(x, cx - rx, cy - ry, cx + rx, cy + ry, [[0, '#7FA9E2'], [.5, '#4877BE'], [1, '#294F8F']]); elip(x, cx, cy, rx, ry); x.fill();
  x.fillStyle = LG(x, cx - rx, cy - ry, cx + rx * .7, cy + ry, [[0, '#FFFFFF'], [.55, '#F8F2EC'], [1, '#D6C8C4']]); elip(x, cx, cy, rx * .962, ry * .955); x.fill();
  x.strokeStyle = '#4E7DC2'; x.lineWidth = rx * .008; elip(x, cx, cy, rx * .9, ry * .89); x.stroke();
  x.fillStyle = LG(x, cx - rx * .7, cy - ry * .7, cx + rx * .6, cy + ry * .7, [[0, '#D3C5C1'], [.5, '#F0E8E3'], [1, '#FFFFFF']]); elip(x, cx, cy, rx * .78, ry * .76); x.fill();
  x.fillStyle = LG(x, 0, cy - ry * .7, 0, cy + ry * .75, [[0, '#EEE5E0'], [1, '#FBF7F3']]); elip(x, cx + 3, cy + 5, rx * .765, ry * .74); x.fill();
  x.strokeStyle = 'rgba(255,255,255,.95)'; x.lineWidth = rx * .02; elip(x, cx, cy, rx * .845, ry * .835, 0, rad(150), rad(198)); x.stroke();
}
function lechuga(x, cx, cy, r, rot, R) {        // hoja rizada: borde ondulado, nervio claro y pliegues
  con(x, () => { x.translate(cx, cy); x.rotate(rot); const P = []; for (let i = 0; i < 46; i++) { const a = i / 46 * TAU, q = r * (.86 + .1 * Math.sin(a * 11 + rot) + R() * .1) * (Math.cos(a) < -.6 ? .72 : 1); P.push([Math.cos(a) * q + r * .55, Math.sin(a) * q * .72]); }
    borr(x, 5, () => { x.fillStyle = 'rgba(50,30,30,.4)'; suave(x, P.map(q => [q[0] + 5, q[1] + 8])); x.fill(); }); suave(x, P); x.fillStyle = RG(x, r * .3, 0, r * 1.35, [[0, '#F0F6C2'], [.35, '#C9E37E'], [.75, '#8DC343'], [1, '#5E9C2B']]); x.fill(); x.clip();
    for (let i = 0; i < 15; i++) { const a = (R() - .5) * 2.6, l = r * (.7 + R() * .8); x.strokeStyle = i % 2 ? 'rgba(74,128,30,.4)' : 'rgba(250,255,214,.75)'; x.lineWidth = 2 + R() * 4; x.beginPath(); x.moveTo(-r * .1, 0); x.quadraticCurveTo(l * .5, a * r * .12, Math.cos(a) * l + r * .3, Math.sin(a) * l * .7); x.stroke(); }
    x.strokeStyle = '#FBFDE4'; x.lineWidth = r * .09; x.beginPath(); x.moveTo(-r * .3, 0); x.quadraticCurveTo(r * .4, -r * .05, r * 1.1, 0); x.stroke(); x.strokeStyle = 'rgba(240,255,190,.8)'; x.lineWidth = 4; suave(x, P.map(q => [q[0] * .97, q[1] * .97])); x.stroke(); });
}
function medioTomate(x, cx, cy, r, rot = 0) {      // tomate cortado: piel, carne y tres huecos con pepitas
  borr(x, 6, () => { x.fillStyle = 'rgba(60,14,20,.45)'; elip(x, cx + r * .16, cy + r * .5, r * 1.05, r * .6); x.fill(); }); x.fillStyle = LG(x, cx - r, 0, cx + r, 0, [[0, '#E8402A'], [.5, '#C62416'], [1, '#8C120E']]); elip(x, cx, cy + r * .24, r, r * .74, rot); x.fill();
  x.fillStyle = LG(x, cx - r, cy - r, cx + r, cy + r, [[0, '#FF8A66'], [1, '#EA4A30']]); elip(x, cx, cy, r, r * .7, rot); x.fill(); x.strokeStyle = '#D0301C'; x.lineWidth = r * .06; x.stroke();
  for (let i = 0; i < 3; i++) { const a = rot + .5 + i / 3 * TAU, X = cx + Math.cos(a) * r * .47, Y = cy + Math.sin(a) * r * .33; x.fillStyle = '#C9301A'; elip(x, X, Y, r * .27, r * .19, a * .5); x.fill(); x.fillStyle = '#FFE3A0'; [[-.1, -.03], [.09, .04], [0, .08], [.02, -.09]].forEach(q => { elip(x, X + q[0] * r, Y + q[1] * r, r * .05, r * .032, a); x.fill(); }); }
  x.strokeStyle = 'rgba(255,255,255,.85)'; x.lineWidth = r * .07; elip(x, cx, cy, r * .86, r * .58, rot, 3.5, 4.5); x.stroke();
}
const guarnicion = (x, cx, cy, s) => { const R = RNG(3); [[-6, -34, 74, -2.5], [26, -44, 72, -1.2], [-16, 12, 72, 2.9], [22, 22, 70, 1.7], [6, -4, 70, -.3], [-2, -6, 58, -2.0]].forEach(([a, b, l, r]) => lechuga(x, cx + a * s, cy + b * s, l * s, r, R)); medioTomate(x, cx + 112 * s, cy + 52 * s, 50 * s, -.15); };
const sombraP = (x, F, dx = 46, dy = 6, a = .5) => { borr(x, 15 * F.s, () => { x.fillStyle = `rgba(60,16,26,${a})`; pts(x, poli(F, [[A0, B0], [DA, B0], [DA, DB], [A0, DB]], 0).map(q => [q[0] + dx * F.s, q[1] + dy * F.s])); x.fill(); }); borr(x, 4 * F.s, () => { x.fillStyle = `rgba(60,16,16,${a + .1})`; pts(x, poli(F, [[A0, B0], [DA, B0], [DA, DB], [A0, DB]], 0).map(q => [q[0] + 5 * F.s, q[1] + 5 * F.s])); x.fill(); }); };
