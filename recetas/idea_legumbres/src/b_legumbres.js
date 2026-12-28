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
