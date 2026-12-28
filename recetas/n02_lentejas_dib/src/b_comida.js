// ================= 2 · la comida: lenteja, chorizo, zanahoria, patata, verduritas, laurel =================
// luz siempre desde arriba a la izquierda; cada pieza se pinta ya girada para que la luz no gire con ella
const memo = {}, tx = (k, fn) => memo[k] || (memo[k] = fn());
const LX = -.55, LY = -.83;                       // dirección hacia la luz
const deLuz = (rot, d) => { const c = Math.cos(-rot), s = Math.sin(-rot); return [(LX * c - LY * s) * d, (LX * s + LY * c) * d]; };  // vector de la luz en ejes locales
const LCOC = [['#A8561A', '#E89C48', '#4A1C06'], ['#94481A', '#D68438', '#401604'], ['#BC6A26', '#F2B05C', '#5C2608'], ['#823E16', '#C67430', '#381204'], ['#AC6622', '#E8A84C', '#4C2208'], ['#90561E', '#D2923E', '#3E2008']];
const LSEC = [['#8A7350', '#C9B48C', '#44331E'], ['#7A6545', '#B8A27A', '#3A2A18'], ['#967C50', '#D3BD90', '#4A381E'], ['#6E5F3E', '#A99C70', '#332A16'], ['#80643E', '#C0A272', '#3E2914'], ['#8B8054', '#C6BC8C', '#424022']];
const NL = 40;
// una lenteja: canto (quilla) y las dos caras abombadas; 128×128, radio 50
const lenteja = (i, sec, K = 1) => tx('le' + i + (sec ? 's' : '') + K, () => pinta(128 * K, 128 * K, x => { x.scale(K, K);
  const R = RNG(500 + i * 7 + (sec ? 900 : 0)), C = elige(R, sec ? LSEC : LCOC), rot = (R() - .5) * 2.4, s = i % 6 === 0 ? .42 + R() * .1 : .6 + R() * .34, r = 47 + R() * 5, b = r * s, h = r * .2 * Math.sqrt(1 - s * s * .9);
  x.translate(62, 60);
  con(x, () => { x.filter = `blur(${4 * K}px)`; x.fillStyle = sec ? 'rgba(20,14,6,.6)' : 'rgba(58,18,2,.72)'; x.translate(7, 10); x.rotate(rot); elip(x, 0, 0, r, b + h * .7); x.fill(); });
  x.rotate(rot); const [lx, ly] = deLuz(rot, 1), up = ly < 0 ? -1 : 1;
  // cara de abajo, canto y cara de arriba
  x.fillStyle = C[2]; elip(x, 0, -up * h * .85, r * .9, b * .9 + h * .3); x.fill();
  x.fillStyle = LG(x, lx * r, ly * r, -lx * r, -ly * r, [[0, hexMix(C[1], '#FFFFFF', .12)], [.5, C[0]], [1, C[2]]]); elip(x, 0, 0, r, b + 1.5); x.fill();
  const cara = () => elip(x, 0, up * h * .55, r * .87, b * .82 + h * .55);
  con(x, () => { cara(); x.clip(); const q = r * .95; x.fillStyle = RG(x, 0, 0, r * 1.25, [[0, C[1]], [.26, hexMix(C[0], C[1], .5)], [.6, C[0]], [1, hexMix(C[0], C[2], .75)]], lx * r * .42, up * h * .55 + ly * b * .55); x.fillRect(-r * 1.2, -r * 1.2, r * 2.4, r * 2.4);
    for (let j = 0; j < 11; j++) { const a = R() * TAU, d = Math.sqrt(R()) * r * .8; x.fillStyle = hexA(j % 3 ? C[2] : C[1], j % 3 ? .1 + R() * .2 : .22); suave(x, irregular(R, Math.cos(a) * d, up * h * .5 + Math.sin(a) * d * s, 3 + R() * 9, 2 + R() * 5, 6, .4)); x.fill(); }
    for (let j = 0; j < 9; j++) { const a = R() * TAU, d = Math.sqrt(R()) * r * .75; x.fillStyle = hexA(C[2], .5); elip(x, Math.cos(a) * d, up * h * .5 + Math.sin(a) * d * s, 1 + R() * 1.7, 1 + R()); x.fill(); } });
  // mojada de caldo por abajo
  if (!sec) con(x, () => { elip(x, 0, 0, r, b + 1.5); x.clip(); x.rotate(-rot); x.fillStyle = LG(x, -8, 0, 12, 48, [[0, 'rgba(206,84,16,0)'], [1, 'rgba(206,84,16,.62)']]); x.fillRect(-60, -60, 120, 120); });
  // línea del canto y rebote de la luz en el lado de sombra
  x.strokeStyle = hexA(C[2], .55); x.lineWidth = 1.8; cara(); x.stroke();
  const aS = Math.atan2(-ly / Math.max(.4, s), -lx); x.strokeStyle = sec ? 'rgba(214,190,140,.4)' : 'rgba(255,146,58,.75)'; x.lineWidth = 3; elip(x, 0, 0, r - 2.5, b - .5, 0, aS - .75, aS + .75); x.stroke();
  // brillo con forma
  const aL = Math.atan2(ly / Math.max(.5, s), lx); x.strokeStyle = sec ? 'rgba(255,246,222,.35)' : 'rgba(255,250,236,.92)'; x.lineWidth = sec ? 5 : 6; elip(x, 0, up * h * .55, r * .56, (b * .82 + h * .55) * .56, 0, aL - .5, aL + .22); x.stroke();
  if (!sec) { x.fillStyle = 'rgba(255,252,240,.95)'; elip(x, Math.cos(aL + .62) * r * .56, up * h * .55 + Math.sin(aL + .62) * (b * .82 + h * .55) * .56, 3.2, 2.8); x.fill(); x.strokeStyle = 'rgba(255,236,200,.5)'; x.lineWidth = 2; elip(x, 0, 0, r - 1, b, 0, aL - .7, aL + .5); x.stroke(); }
}));
const ponLent = (x, X, Y, d, i, sec) => { const k = d / 96; x.drawImage(lenteja(((i % NL) + NL) % NL, sec), X - 62 * k, Y - 60 * k, 128 * k, 128 * k); };
// rodaja: cara elíptica y canto; fn pinta la cara en un círculo unidad de radio R
const rodaja = (x, R, q, th, rot, lado, fn, sombra = 'rgba(52,14,2,.7)') => {
  con(x, () => { x.filter = 'blur(9px)'; x.fillStyle = sombra; elip(x, 12, th + 14, R * 1.03, R * q * 1.05, rot); x.fill(); });
  con(x, () => { x.rotate(rot); const hull = () => { x.beginPath(); x.ellipse(0, 0, R, R * q, 0, PI, 0); x.lineTo(R * .97, th); x.ellipse(0, th, R * .97, R * q, 0, 0, PI); x.closePath(); }; hull(); x.fillStyle = LG(x, -R, 0, R, 0, lado); x.fill();
    con(x, () => { hull(); x.clip(); x.fillStyle = LG(x, 0, R * q * .4, 0, R * q + th, [[0, 'rgba(40,6,0,0)'], [1, 'rgba(40,6,0,.55)']]); x.fillRect(-R, 0, R * 2, R * 2); });
    con(x, () => { elip(x, 0, 0, R, R * q); x.clip(); x.scale(1, q); fn(R); }); }); };
// brillo de grasa: mancha con forma y filo de luz
const brillo = (x, R, q, rot, k = 1) => con(x, () => { x.rotate(rot); x.scale(1, q); const [lx, ly] = deLuz(rot, 1), a = Math.atan2(ly / Math.max(q, .4), lx);
  x.strokeStyle = `rgba(255,240,220,${.8 * k})`; x.lineWidth = R * .055; elip(x, 0, 0, R * .955, R * .955, 0, a - .85, a + .75); x.stroke();
  x.fillStyle = `rgba(255,236,214,${.62 * k})`; const P = [[.62, -.42], [.74, -.1], [.7, .3], [.56, .5], [.55, .15], [.5, -.2]].map(([r, d]) => [Math.cos(a + d) * R * r, Math.sin(a + d) * R * r]); suave(x, P); x.fill();
  x.fillStyle = `rgba(255,250,240,${.85 * k})`; elip(x, Math.cos(a + .78) * R * .58, Math.sin(a + .78) * R * .58, R * .045, R * .04); x.fill(); });
const SP = 340, medio = SP / 2;
const chorizo = (i, q, rot, th = 34) => tx(`ch${i}_${q}_${rot}_${th}`, () => pinta(SP, SP, x => { x.translate(medio, medio - 10); const R = RNG(40 + i * 3), r = 118;
  rodaja(x, r, q, th, rot, [[0, '#C23A1E'], [.25, '#B02A14'], [.7, '#7E170A'], [1, '#560C05']], () => {
    x.fillStyle = RG(x, 0, 0, r * 1.15, [[0, '#E0582C'], [.55, '#C93C1C'], [.86, '#AE2A12'], [1, '#7C160A']], -r * .3, -r * .35); x.fillRect(-r, -r, r * 2, r * 2);
    // trozos de magro: mosaico irregular
    for (let j = 0; j < 46; j++) { const a = R() * TAU, d = Math.sqrt(R()) * r * .9, c = elige(R, ['#A82412', '#D2451F', '#B93016', '#E2622E', '#96200F']); x.fillStyle = hexA(c, .55); suave(x, irregular(R, Math.cos(a) * d, Math.sin(a) * d, 12 + R() * 20, 8 + R() * 13, 7, .35, R() * 3)); x.fill(); x.strokeStyle = 'rgba(96,14,4,.28)'; x.lineWidth = 1.5; x.stroke(); }
    // grasa: motas desiguales teñidas de pimentón
    const F = []; for (let j = 0; j < 150 && F.length < 27; j++) { const a = R() * TAU, d = Math.sqrt(R()) * r * .84, m = 4 + R() * R() * 14, X = Math.cos(a) * d, Y = Math.sin(a) * d; if (F.some(f => Math.hypot(f[0] - X, f[1] - Y) < f[2] + m + 7)) continue; F.push([X, Y, m]); const P = irregular(R, X, Y, m * (1 + R() * .6), m * .8, 7, .42, R() * 3);
      x.fillStyle = 'rgba(96,14,4,.5)'; suave(x, P.map(p => [p[0] + 1.6, p[1] + 2.6])); x.fill(); x.fillStyle = LG(x, X - m, Y - m, X + m, Y + m, [[0, '#FFDDB4'], [.55, '#F8B27C'], [1, '#E88A50']]); suave(x, P); x.fill(); }
    for (let j = 0; j < 60; j++) { const a = R() * TAU, d = Math.sqrt(R()) * r * .92; x.fillStyle = R() < .6 ? 'rgba(98,14,4,.5)' : 'rgba(255,176,110,.6)'; elip(x, Math.cos(a) * d, Math.sin(a) * d, 1 + R() * 2, 1 + R() * 1.6); x.fill(); }
    x.strokeStyle = '#7A140A'; x.lineWidth = 9; elip(x, 0, 0, r - 2, r - 2); x.stroke(); x.strokeStyle = 'rgba(232,92,48,.75)'; x.lineWidth = 3; elip(x, 0, 0, r - 8, r - 8); x.stroke();
    x.fillStyle = LG(x, -r * .5, -r * .8, r * .6, r * .9, [[0, 'rgba(255,190,130,.2)'], [.5, 'rgba(255,190,130,0)'], [1, 'rgba(70,6,0,.42)']]); x.fillRect(-r, -r, r * 2, r * 2); });
  brillo(x, r, q, rot, .8); }));
const zanahoria = (i, q, rot, th = 40, cruda) => tx(`za${i}_${q}_${rot}_${th}`, () => pinta(SP, SP, x => { x.translate(medio, medio - 10); const R = RNG(140 + i * 3), r = 112;
  rodaja(x, r, q, th, rot, [[0, '#FFA243'], [.3, '#F07C1E'], [.75, '#C4500E'], [1, '#963A08']], () => {
    x.fillStyle = RG(x, 0, 0, r * 1.1, [[0, '#FFAE4C'], [.5, '#FB922E'], [.85, '#EE7A1C'], [1, '#D05A0E']], -r * .25, -r * .3); x.fillRect(-r, -r, r * 2, r * 2);
    x.lineCap = 'round'; for (let j = 0; j < 54; j++) { const a = j / 54 * TAU + (R() - .5) * .08, a1 = .5 + R() * .08, a2 = .7 + R() * .24; x.strokeStyle = j % 2 ? 'rgba(255,212,130,.42)' : 'rgba(196,78,10,.3)'; x.lineWidth = 2 + R() * 2.5; x.beginPath(); x.moveTo(Math.cos(a) * r * a1, Math.sin(a) * r * a1); x.lineTo(Math.cos(a) * r * a2, Math.sin(a) * r * a2); x.stroke(); }
    const P = [...Array(14)].map((_, j) => { const a = j / 14 * TAU, d = r * (.44 + (j % 2 ? .05 : -.02) + R() * .03); return [Math.cos(a) * d + 4, Math.sin(a) * d]; });
    x.strokeStyle = 'rgba(196,74,8,.75)'; x.lineWidth = 5; suave(x, P); x.stroke(); x.fillStyle = RG(x, 4, 0, r * .5, [[0, '#FFD888'], [.6, '#FFBC58'], [1, '#FA9C34']], -8, -10); x.fill();
    for (let j = 0; j < 16; j++) { const a = j / 16 * TAU + R() * .2; x.strokeStyle = 'rgba(220,110,20,.4)'; x.lineWidth = 2; x.beginPath(); x.moveTo(4 + Math.cos(a) * r * .1, Math.sin(a) * r * .1); x.lineTo(4 + Math.cos(a) * r * .34, Math.sin(a) * r * .34); x.stroke(); }
    x.strokeStyle = '#C8500C'; x.lineWidth = 6; elip(x, 0, 0, r - 2, r - 2); x.stroke();
    x.fillStyle = LG(x, -r * .5, -r * .8, r * .6, r * .9, [[0, 'rgba(255,240,190,.25)'], [.5, 'rgba(255,240,190,0)'], [1, 'rgba(120,30,0,.34)']]); x.fillRect(-r, -r, r * 2, r * 2); });
  brillo(x, r, q, rot, .8); }));
// patata: tajada irregular con tres caras, harinosa y teñida de caldo por abajo
const patata = (i, cruda) => tx('pa' + i + (cruda ? 'c' : ''), () => pinta(SP, SP, x => { x.translate(medio, medio); const R = RNG(240 + i), P = [[-104, -22], [-38, -78], [62, -66], [108, -12], [40, 30], [-52, 34]].map(([a, b]) => [a + (R() - .5) * 26, b + (R() - .5) * 18]), H = 62 + R() * 14;
  con(x, () => { x.filter = 'blur(9px)'; x.fillStyle = 'rgba(52,14,2,.66)'; elip(x, 10, 52, 116, 56); x.fill(); });
  const c = cruda ? ['#FFF6CF', '#F2DE9C', '#D2B060'] : ['#FFDC86', '#EFB048', '#B4661A'], red = pol => { const m = [], n = pol.length; pol.forEach((a, k) => { const b = pol[(k + 1) % n]; m.push([lerp(a[0], b[0], .16), lerp(a[1], b[1], .16)], [lerp(a[0], b[0], .84), lerp(a[1], b[1], .84)]); }); return m; };
  const cuerpo = red([P[0], P[1], P[2], P[3], [P[3][0] - 6, P[3][1] + H * .8], [P[4][0] + 4, P[4][1] + H], [P[5][0] + 2, P[5][1] + H], [P[0][0] + 8, P[0][1] + H * .8]]);
  suave(x, cuerpo); x.fillStyle = c[1]; x.fill(); con(x, () => { suave(x, cuerpo); x.clip();
    pts(x, [P[0], P[5], [P[5][0], P[5][1] + 160], [P[0][0] - 40, P[0][1] + 160]]); x.fillStyle = LG(x, 0, -10, 0, 110, [[0, hexMix(c[1], c[0], .35)], [1, hexMix(c[1], c[2], .55)]]); x.fill();
    pts(x, [P[5], P[4], [P[4][0], P[4][1] + 160], [P[5][0], P[5][1] + 160]]); x.fillStyle = LG(x, 0, 20, 0, 110, [[0, hexMix(c[1], c[2], .22)], [1, hexMix(c[1], c[2], .85)]]); x.fill();
    pts(x, [P[4], P[3], [P[3][0] + 40, P[3][1] + 160], [P[4][0], P[4][1] + 160]]); x.fillStyle = LG(x, 0, 0, 0, 100, [[0, hexMix(c[1], c[2], .6)], [1, hexMix(c[2], '#6E3408', .45)]]); x.fill();
    suave(x, red(P)); x.fillStyle = LG(x, -90, -80, 90, 40, [[0, hexMix(c[0], '#FFFFFF', .35)], [.6, c[0]], [1, hexMix(c[0], c[1], .7)]]); x.fill();
    for (let j = 0; j < 90; j++) { x.fillStyle = R() < .5 ? 'rgba(255,255,236,.5)' : 'rgba(176,110,30,.24)'; elip(x, (R() - .5) * 220, (R() - .5) * 200, 1.5 + R() * 4, 1 + R() * 2.6); x.fill(); }
    if (!cruda) { x.fillStyle = LG(x, 0, 30, 0, 110, [[0, 'rgba(206,84,14,0)'], [1, 'rgba(196,72,10,.78)']]); x.fillRect(-170, 0, 340, 170); } });
  x.strokeStyle = 'rgba(255,252,230,.85)'; x.lineWidth = 4; pts(x, [[lerp(P[0][0], P[5][0], .2), lerp(P[0][1], P[5][1], .2)], P[5], [lerp(P[5][0], P[4][0], .8), lerp(P[5][1], P[4][1], .8)]].map(p => [p[0], p[1] - 2]), false); x.stroke();
  x.fillStyle = 'rgba(255,255,248,.85)'; suave(x, [[-60, -34], [-36, -54], [-8, -58], [-20, -44], [-44, -26]]); x.fill(); }));
// dadito de verdura: ci = pimiento, cebolla o ajo
const VERD = { pim: ['#A9BE48', '#6C8A26', '#36500F'], pimc: ['#B4C258', '#7C8E2C', '#46520F'], ceb: ['#FFF3D2', '#F0C98A', '#BC7C34'], ajo: ['#FFF8DC', '#F2DB9A', '#C49A48'], quem: ['#B8743A', '#7E441C', '#34160A'], zan: ['#FFC05C', '#F28420', '#B04A0A'] };
const dado = (tipo, i) => tx('da' + tipo + i, () => pinta(110, 110, x => { x.translate(55, 50); const R = RNG(700 + i * 5 + (tipo === 'quem' ? 3 : tipo.length)), C = VERD[tipo], w = 21 + R() * 9, h = 10 + R() * 5, t = tipo === 'ceb' || tipo === 'ajo' || tipo === 'quem' ? 9 : 13, rot = (R() - .5) * 1.5;
  con(x, () => { x.filter = 'blur(4px)'; x.fillStyle = 'rgba(52,16,0,.55)'; elip(x, 5, t + 6, w, h * 1.1, rot); x.fill(); }); const c = Math.cos(rot), s = Math.sin(rot) * .6, P = [[-w, -h], [w * .9, -h * 1.1], [w, h], [-w * .86, h * .9]].map(([a, b]) => { a += (R() - .5) * 7; b += (R() - .5) * 5; return [a * c - b * s, a * s + b * c]; });
  for (let k = t; k > 0; k--) { pts(x, P.map(p => [p[0], p[1] + k])); x.fillStyle = hexMix(C[1], C[2], .35 + .6 * k / t); x.fill(); }
  pts(x, P); x.fillStyle = LG(x, -w, -h, w, h, [[0, C[0]], [1, C[1]]]); x.fill(); x.lineJoin = 'round'; x.strokeStyle = hexA(hexMix(C[0], '#FFFFFF', .5), .85); x.lineWidth = 2.6; x.stroke();
  if (tipo === 'ceb') { x.strokeStyle = 'rgba(190,156,96,.5)'; x.lineWidth = 1.6; x.beginPath(); x.moveTo(-w * .7 * c, -w * .7 * s - 2); x.lineTo(w * .7 * c, w * .7 * s - 2); x.stroke(); }
  x.fillStyle = 'rgba(255,255,255,.8)'; elip(x, -w * .35 * c, -w * .35 * s - h * .3, w * .2, 2.6, rot); x.fill(); }));
const laurel = () => tx('laurel', () => pinta(420, 200, x => { x.translate(20, 100); const hoja = () => { x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(70, -70, 230, -82, 372, -8); x.bezierCurveTo(250, 62, 90, 64, 0, 0); };
  con(x, () => { x.translate(8, 18); x.filter = 'blur(8px)'; x.fillStyle = 'rgba(52,16,0,.6)'; hoja(); x.fill(); }); hoja(); x.fillStyle = LG(x, 60, -70, 200, 70, [[0, '#A9BE6A'], [.48, '#6E8C3C'], [.52, '#557330'], [1, '#33501C']]); x.fill();
  con(x, () => { hoja(); x.clip(); x.strokeStyle = 'rgba(220,232,160,.6)'; x.lineWidth = 2.6; for (let i = 0; i < 9; i++) { const a = 34 + i * 36; x.beginPath(); x.moveTo(a, -3); x.quadraticCurveTo(a + 30, -26, a + 62, -62); x.moveTo(a, -3); x.quadraticCurveTo(a + 34, 16, a + 58, 48); x.stroke(); } x.fillStyle = 'rgba(255,255,230,.4)'; suave(x, [[70, -34], [140, -54], [220, -52], [150, -40], [90, -22]]); x.fill(); });
  x.strokeStyle = '#D6DE98'; x.lineWidth = 5; x.beginPath(); x.moveTo(-14, 2); x.quadraticCurveTo(180, -12, 372, -8); x.stroke(); x.strokeStyle = '#2F4A18'; x.lineWidth = 2; hoja(); x.stroke(); }));
// pieza grande del guiso: [tipo, x, y, tamaño (radio), achatado, giro, semilla]
const pieza = (x, [t, X, Y, r, q = .6, g = 0, i = 0], cr) => { const k = r / 116, c = t === 'ch' ? chorizo(i, q, g) : t === 'za' ? zanahoria(i, q, g) : patata(i, cr); x.drawImage(c, X - medio * k, Y - (medio - (t === 'pa' ? 0 : 10)) * k, SP * k, SP * k); };

// ================= 3 · el guiso visto en tres cuartos, dentro de una elipse =================
// S = { cx, cy, rx, ry }; o: caldo [claro, medio, oscuro], piezas, charcos, n, d (diámetro de lenteja), seed, sec, velo
const CALDO = ['#F08A34', '#C9591A', '#7E2C0A'], FINO = ['#F3BE78', '#D99648', '#9C5E22'], ROJO = ['#F26A24', '#C43E12', '#741A06'];
const ruido = (a, b) => Math.sin(a * 1.7 + b * 2.3) * .5 + Math.sin(a * 3.1 - b * 1.9 + 1.3) * .3 + Math.sin(a * 5.3 + b * 4.1 + 4) * .2;
function caldoBase(x, S, C, k = 1) { x.fillStyle = RG(x, S.cx, S.cy, S.rx * 1.05, [[0, C[0]], [.5, C[1]], [1, hexMix(C[1], C[2], .75)]], S.cx - S.rx * .25, S.cy + S.ry * .1); x.globalAlpha = k; x.fillRect(S.cx - S.rx - 9, S.cy - S.ry - 9, S.rx * 2 + 18, S.ry * 2 + 18); x.globalAlpha = 1; }
const ojo = (x, X, Y, r, R) => { x.fillStyle = 'rgba(120,26,0,.45)'; elip(x, X + 1, Y + r * .16, r * 1.08, r * .62); x.fill(); x.fillStyle = RG(x, X, Y, r, [[0, 'rgba(255,170,60,.85)'], [.7, 'rgba(240,96,20,.8)'], [1, 'rgba(255,190,96,.95)']]); elip(x, X, Y, r, r * .54); x.fill(); x.fillStyle = 'rgba(255,252,236,.95)'; elip(x, X - r * .36, Y - r * .2, r * .26, r * .13, -.4); x.fill(); };
function guiso(x, S, o = {}) {
  const R = RNG(o.seed || 9), C = o.caldo || CALDO, d = o.d || 46, pz = o.piezas || [], ch = o.charcos || [], L = [], per = v => .84 + .2 * (v + 1) / 2;
  con(x, () => { elip(x, S.cx, S.cy, S.rx, S.ry); x.clip(); caldoBase(x, S, C);
    // las de abajo, ya bajo el caldo
    const paso = d * .62; for (let v = -1; v < 1.02; v += paso * .62 / S.ry) for (let u = -1; u < 1.02; u += paso / S.rx) { const a = u + (R() - .5) * paso / S.rx * 1.1, b = v + (R() - .5) * paso * .7 / S.ry; if (a * a + b * b < 1.02) L.push([a, b, R()]); }
    if (!o.sinFondo) L.forEach(([a, b, r], i) => { if (r < (o.fondo ?? .75)) ponLent(x, S.cx + a * S.rx, S.cy + b * S.ry + 5, d * per(b) * .96, i * 7 + 3, o.sec); });
    caldoBase(x, S, C, o.velo ?? .5);
    // charcos de caldo brillante
    const enCharco = (a, b) => ch.some(q => ((a - q[0]) / q[2]) ** 2 + ((b - q[1]) / q[3]) ** 2 < 1.25 + .5 * ruido(a * 9, b * 9));
    if (!o.sinCharco) ch.forEach(([a, b, w, h], j) => { x.fillStyle = hexA(C[0], .62); suave(x, irregular(RNG(60 + j), S.cx + a * S.rx, S.cy + b * S.ry, w * S.rx * 1.1, h * S.ry * 1.1, 12, .2)); x.fill(); });
    const T = []; L.forEach(([a, b, r], i) => { if (r < (enCharco(a, b) ? .05 : (o.dens ?? .54))) T.push([S.cy + b * S.ry, 'le', S.cx + a * S.rx, d * per(b) * (.92 + .16 * r), i * 11 + 5]); });
    ch.forEach(([a, b, w, h], j) => { const X = S.cx + a * S.rx, Y = S.cy + b * S.ry, W = w * S.rx, H = h * S.ry; for (let i = 0; i < 7; i++) { const m = R() * TAU, k = Math.sqrt(R()) * .8; ojo(x, X + Math.cos(m) * W * k, Y + Math.sin(m) * H * k, 5 + R() * R() * 15, R); }
      x.fillStyle = 'rgba(255,238,206,.8)'; suave(x, [[-.6, -.1], [-.35, -.5], [.05, -.62], [-.05, -.42], [-.34, -.2], [-.48, .1]].map(([p, q]) => [X + p * W, Y + q * H])); x.fill(); x.strokeStyle = 'rgba(255,214,150,.65)'; x.lineWidth = 3; elip(x, X, Y, W * .82, H * .8, 0, .5, 1.5); x.stroke(); });
    pz.forEach(p => T.push([p[2] + p[3] * (p[4] || .6) * .72, 'pz', p])); (o.verde || []).forEach(p => T.push([p[1] + 6, 'da', p]));
    T.sort((a, b) => a[0] - b[0]).forEach(q => { if (q[1] === 'le') ponLent(x, q[2], q[0], q[3], q[4], o.sec); else if (q[1] === 'pz') pieza(x, q[2], o.cruda); else { const [X, Y, t, i, k = 1] = q[2]; x.drawImage(dado(t, i), X - 55 * k, Y - 50 * k, 110 * k, 110 * k); } });
    // caldo que moja entre las lentejas: chispas de luz y gotas de grasa
    if (!o.mate) { for (let i = 0; i < 70; i++) { const m = R() * TAU, k = Math.sqrt(R()) * .97, X = S.cx + Math.cos(m) * k * S.rx, Y = S.cy + Math.sin(m) * k * S.ry; x.fillStyle = 'rgba(255,224,170,.7)'; elip(x, X, Y, 3 + R() * 5, 1.2 + R() * 1.6, -.3); x.fill(); } }
    // sombra de la pared (la luz entra por la izquierda y arriba) y oscurecido del fondo
    con(x, () => { x.globalCompositeOperation = 'multiply'; x.fillStyle = LG(x, S.cx - S.rx * .8, S.cy - S.ry * .9, S.cx - S.rx * .45, S.cy - S.ry * .2, [[0, '#B8703C'], [1, '#FFFFFF']]); x.fillRect(S.cx - S.rx, S.cy - S.ry, S.rx * 2, S.ry * 2); });
    x.lineWidth = 16; x.strokeStyle = 'rgba(66,16,2,.45)'; borr(x, 6, () => { elip(x, S.cx, S.cy, S.rx, S.ry); x.stroke(); }); });
}
