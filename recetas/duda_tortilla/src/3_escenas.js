// ===== ESCENAS =====
const CIF = [[['seis', 'huevos'], '6 huevos'], [['veinticuatro', 'centímetros'], '24 cm'], [['cuatro', 'minutos'], '4 minutos']];
R.scenes.forEach(s => { s.vw = s.words || []; const o = [], lim = w => w.toLowerCase().replace(/[.,:;]/g, ''); for (let i = 0; i < s.vw.length;) { const c = CIF.find(([k]) => k.every((x, j) => s.vw[i + j] && lim(s.vw[i + j].w) === x)); if (c) { const f = s.vw[i + c[0].length - 1], pu = (f.w.match(/[.,:;]$/) || [''])[0]; o.push({ w: c[1] === '24 cm' ? '<span data-corte-de-linea>24\u00a0cm</span>' : c[1].replace(' ', '\u00a0') + pu, start: s.vw[i].start, end: f.end }); i += c[0].length; } else o.push(s.vw[i++]); } s.words = o; if (s.illus) s.illus.scene = s; });
const at = (s, re, n = 0) => { const w = s.vw.filter(w => re.test(w.w))[n]; return w ? w.start - s.start : 1e9; };
const lienzo = box => { box.parentNode.insertBefore(box, box.parentNode.firstChild); const x = cv(); x.canvas.style.cssText = 'position:absolute;left:0;top:0'; box.appendChild(x.canvas); return x; };
const limpia = x => { x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.clearRect(0, 0, 1080, 1920); };
const marco = (x, k, cx, cy, X, Y, fn) => con(x, () => { x.translate(X, Y); x.scale(k, k); x.translate(-cx, -cy); fn(); });

const buena = (x, X, Y, R, h, t) => { sombra(x, X, Y + R * .42, R * 1.24, R * .5); plato(x, pose(X, Y + h * .44 + R * .07), R * 1.22); sombra(x, X + 8, Y + h * .44 + 10, R * 1.0, R * .44, .28); tortilla(x, pose(X, Y, 1, RZ(20)), T_ENTERA(R), h); };
// la mala: la sartén volcada, media tortilla agarrada y la otra media cayendo. k: 0 recién partida … 1 caída
const sub = (q, z, u = 0, v = 0) => { const a = P3(q, u, v, z); return { ...q, x: a[0], y: a[1] }; };
const MIGAS = [[-50, 30, 46, 20, 50], [40, 60, 40, 70, -40], [-120, 140, 42, 120, 30], [70, -50, 36, 200, 80], [-10, 170, 40, 300, -70], [-76, -60, 34, 30, 60]];
// la mala: la sartén volcada, media tortilla agarrada y la otra media que se parte y cae. d: hacia dónde cae
function mala(x, lt, q, R, h, d, A, B) { const g = Math.pow(p(lt, 0, 1.45), 1.5), z0 = 10 + h / 2, izq = d < 0;
  const fija = sub(q, z0), cae = pose(lerp(A[0], B[0], g), lerp(A[1], B[1], g), 1, mm(mm(RX(lerp(A[3], B[3], g)), RY(lerp(A[2], B[2], g))), RZ((izq ? 1 : -1) * lerp(40, 75, g))));
  sarten(x, q, R, izq ? 0 : 180, null, { fuera: () => tortilla(x, fija, { ...(izq ? T_DER(R * .9, .02) : T_IZQ(R * .9, -.02)), sem: 8 }, h) });
  // huevo sin cuajar que gotea de la rotura
  [[-.5, 30, 15], [-.05, 62, 19], [.42, 44, 16]].forEach(([v, l, w], i) => { const a = P3(fija, (izq ? .02 : -.02) * R, v * R * .9, h * .46), L = l * (1 + .7 * p(lt, 0, 1.2)); gota(x, a[0] + (izq ? -2 : 2), a[1] + L * .8, w, L * .8 / w + 1.2); });
  tortilla(x, cae, { ...(izq ? T_IZQ(R * .9, .02) : T_DER(R * .9, -.02)), sem: 9, filas: 3 }, h);
  const m = izq ? [q.x - R * .62, q.y + 30] : [q.x + R * .62, q.y + 30];
  [...MIGAS, ...MIGAS.map(([a, b, r, g1, v], i) => [a * .8 - 10, b * .5 - 60, r * .92, g1 + 50, -v, .22 + i * .07])].forEach(([a, b, r, g1, v, d = 0], i) => { if (lt < d) return; const u = lt - d + (d ? .05 : .2), X = m[0] + a * (1 + u * .5) * (izq ? 1 : -1), Y = m[1] + b - 90 * u + 640 * u * u; if (Y < 1500) lamina(x, pose(X, Y, 1, mm(RZ(g1), mm(RX(30 + lt * v * 5 + i * 24), RY(14 * i - 30)))), r, i); });
  [[-20, 90, 14], [44, 130, 11], [-70, 200, 12]].forEach(([a, b, r]) => { const u = lt + .2, Y = m[1] + b + 700 * u * u; if (Y < 1400) gota(x, m[0] + a, Y, r); }); }
const COMP = {
  a: (x, lt, t) => { mala(x, lt, pose(706, 838, 1, mm(RX(-34), RY(-34))), 264, 118, -1, [318, 852, -24, -18], [262, 1330, 22, 8]); buena(x, 540, 1290, 340, 165, t); },
  b: (x, lt, t) => { mala(x, lt, pose(394, 838, 1, mm(RX(-34), RY(34))), 264, 118, 1, [780, 862, 20, -16], [850, 1330, -22, 8]); buena(x, 400, 1290, 320, 160, t); },
};
// sartén boca abajo que se levanta y deja la tortilla en el plato. k: 0 puesta … 1 fuera
const PX = 540, PY = 1120;
const destapa = (x, k, dib, R = 372) => { sombra(x, PX, PY + R * .46, R * 1.36, R * .52); plato(x, pose(PX, PY + 74), R * 1.34); dib(); const e = ss(clamp(k)); if (k < 1) sarten(x, pose(PX + e * 1250, PY + 74 - R * .36 - Math.sin(Math.min(1, e * 1.6) * PI / 2) * 190, 1, mm(RX(180), RY(14 * e))), R, 20); };
ILL.gancho = (box, o) => { const x = lienzo(box), c = 1.42;
  return (lt, D, t) => { limpia(x); if (lt < c) COMP[window.VAR || 'a'](x, lt, t); else { destapa(x, p(lt, c - .12, .55), () => { tortilla(x, pose(PX, PY, 1, RZ(20)), T_ENTERA(372), 178); }); vapor(x, [400, 540, 690], 980, 640, t, p(lt, c + .2, .3)); } }; };

// marco del corte: gira alrededor del centro de la sartén
const CX = 500, CY = 830, CW = 330, CH = 250;
const corte = (g, dx = 0, dy = 0) => (s, z) => { const u = s * CW, v = -(z - .5) * CH, c = Math.cos(g), n = Math.sin(g); return [CX + u * c - v * n + dx, CY + u * n + v * c + dy]; };
const fuegoCorte = (x, t, k, Y = CY + 200) => { if (k <= 0) return; con(x, () => { x.globalAlpha = k; x.fillStyle = '#16242C'; x.strokeStyle = '#2A3A43'; x.lineWidth = 6; rr(x, CX - 420, Y - 14, 840, 48, 16); x.fill(); x.stroke(); x.fillStyle = '#B93A14'; rr(x, CX - 300, Y - 22, 600, 24, 12); x.fill(); x.fillStyle = hexMix('#FF6A24', '#FF9A4A', .5 + .5 * Math.sin(t * 3)); rr(x, CX - 288, Y - 18, 576, 14, 7); x.fill(); }); };
ILL.pega = (box, o) => { const x = lienzo(box), s = o.scene, a = at(s, /^pega/i) - .1, b = at(s, /^girar/i) - .12, c = at(s, /^mitad/i) - .05;
  const PEG = [.14, .27, .41, .55, .68, .82];
  return (lt, D, t) => { limpia(x); const g = -PI * ss(p(lt, b, .8)), M = corte(g), k = p(lt, c, .55), f = k * k, dy = f * 300;
    fuegoCorte(x, t, 1 - p(lt, b - .25, .25));
    if (lt > b) { const e = ss(p(lt, b, .5)); con(x, () => { x.globalAlpha = e; const q = pose(CX + 20, 1230); sombra(x, CX + 20, 1260, 450, 180); plato(x, q, 430); }); }
    sartenCorte(x, M);
    const roto = lt >= c - .05, pz = l => seccion(x, l < 0 ? M : ((a, z) => { const q = M(a, z), r = f * .10, X = q[0] - CX - 170, Y = q[1] - CY; return [CX + 170 + X * Math.cos(r) - Y * Math.sin(r) + f * 26, CY + X * Math.sin(r) + Y * Math.cos(r) + dy]; }), { lado: l, xc: .02, arriba: 1 });
    // pegado: la mitad de la derecha (al girar pasa a la izquierda)
    const lev = lt < b ? 30 * Math.max(0, Math.sin((lt - .55) * 4.2)) * ss(p(lt, .5, .2)) * (1 - ss(p(lt, b - .3, .25))) : 0, es = ss(p(lt, .15, .45)) * (1 - ss(p(lt, b - .35, .3))); if (es > 0) con(x, () => { x.translate(2 * CX, 0); x.scale(-1, 1); espatula(x, CX + 210 + (1 - es) * 560, CY + 118 - lev * .55, -.34, 1); });
    if (!roto) seccion(x, (a, z) => { const q = M(a, z); return [q[0], q[1] - lev * Math.pow(Math.max(0, .1 - a), 1.3)]; }, { arriba: 1 }); else { seccion(x, (a, z) => M(a, z), { lado: 1, xc: .02, arriba: 1 }); const caeM = (a, z) => { const q = M(a, z), r = f * .07, X = q[0] - CX - 170, Y = q[1] - CY; return [CX + 170 + X * Math.cos(r) - Y * Math.sin(r) + f * 20, CY + X * Math.sin(r) + Y * Math.cos(r) + dy]; }; seccion(x, caeM, { lado: -1, xc: .02, arriba: 1 });
      [[.3, 0], [.62, .15], [.85, .3]].forEach(([z, d]) => { const q = M(.02 + GR(z), z), r = 15 * p(lt, c + .1 + d, .4), v = Math.max(0, lt - c - .5 - d); gota(x, q[0] + 4, q[1] + 20 + v * v * 500, r); }); }
    const e = p(lt, a, .6); if (e > 0) PEG.forEach((q, i) => { const k = eBack(clamp(e * 1.7 - i * .12)); if (k <= 0) return; const w = .052 * k, L = [M(q - w, -.035), M(q - w * .8, .05 * k), M(q - w * .35, .03 * k), M(q, .13 * k), M(q + w * .4, .03 * k), M(q + w * .9, .06 * k), M(q + w, -.035)]; llena(x, L, '#5B2A0E', '#2E1406', 4); });
    if (lt < b) vapor(x, [380, 500, 620], 760, 600, t, .8); }; };

ILL.pronto = (box, o) => { const x = lienzo(box), s = o.scene, c = at(s, /^si$/i) - .1, d = at(s, /^aguanta/i) - .1, R0 = 372;
  return (lt, D, t) => { limpia(x); x.translate(0, -150);
    if (lt < c) { const k = p(lt, .05, .6), m = ss(p(lt, .2, 1.0)); destapa(x, k, () => { charco(x, PX, PY + 62, lerp(330, 500, m), 4); con(x, () => { tortilla(x, pose(PX - 30, PY + lerp(0, 46, m), 1, mm(RZ(12), ID)), T_ENTERA(lerp(360, 384, m)), lerp(170, 62, m), { crudo: 1 }); }); [[-330, 120, 50], [310, 150, 56], [60, 196, 52], [-150, 190, 46]].forEach(([a, b, r], i) => { const e = ss(p(lt, .35 + i * .07, .5)); if (e > 0) lamina(x, pose(PX + a * (.6 + .4 * e), PY + b * e + 20, 1, mm(RZ(40 * i), RX(8 * i - 10))), r, i); });
        [[-300, 150, .5], [20, 205, .62], [330, 130, .74]].forEach(([a, b, d0], i) => { const e = p(lt, d0, .6); if (e > .25) { const L = 90 * ss(e); hilo(x, PX + a, PY + b, PX + a, PY + b + L, 20, 9, 0); gota(x, PX + a, PY + b + L, 15 * Math.min(1, e * 3), 1.3); } }); }); }
    else { x.translate(0, 190); const u = lt - c, sube = ss(p(u, .1, .75)), pesa = ss(p(u, .55, d - c - .55)), k = p(lt, d, .45), f = eOut(k), set = .10, M0 = corte(0), cae = p(lt, d + .1, 1.5);
      // dos espátulas la levantan por los extremos; el centro cede, se dobla y se parte
      const W = l => (a, z) => { const comba = (1 - a * a) * 92 * pesa, Q = [CX + a * CW * (1 - .02 * pesa), CY - (z * .88 - .5) * CH - sube * 262 + comba - (z - .5) * 10 * pesa]; if (!l) return Q; const r = -l * f * .30, px = CX + l * CW * .74, py = CY + CH * .5 - sube * 262, X = Q[0] - px, Y = Q[1] - py; return [px + X * Math.cos(r) - Y * Math.sin(r) + l * f * 30, py + X * Math.sin(r) + Y * Math.cos(r)]; };
      sartenCorte(x, M0);
      // huevo que se junta en el fondo de la sartén
      if (cae > .12) { const n = .20 * (cae - .12), L = []; for (let i = 0; i <= 24; i++) { const a = -1 + i / 12; L.push(M0(a * (1.02 + n * .5), n * (1 + .05 * Math.sin(t * 7 + i)))); } L.push(M0(1.02, .0), M0(-1.02, .0)); llena(x, L, C.liquido, C.tr, 4); }
      if (sube > 0) [-1, 1].forEach(l => con(x, () => { const q = W(lt < d ? 0 : l)(l * .80, 0); x.translate(CX, 0); x.scale(l, 1); espatula(x, l * (q[0] - CX) - 78 + (1 - ss(p(u, 0, .3))) * 420, q[1] + 12, .05, 1); }));
      // el chorro sale de la rotura, entre las dos mitades
      if (lt > d - .05) { const ca = p(lt, d, .3), A = W(-1)(0, .42), B = W(1)(0, .42), X = (A[0] + B[0]) / 2, Y = (A[1] + B[1]) / 2, F = M0(0, .02 + .17 * cae)[1]; const Yf = lerp(Y, F, ca * ca), w0 = 22 + 20 * f, w1 = 17, w2 = ca < 1 ? 17 : 40, on = Math.sin(t * 9) * 3; x.beginPath(); x.moveTo(X, Y - 72); x.bezierCurveTo(X - w0 * 1.5, Y + 20, X - w1 + on, lerp(Y, Yf, .5), X - w1 + on, lerp(Y, Yf, .8)); x.quadraticCurveTo(X - w1, Yf, X - w2, Yf + (ca < 1 ? 14 : 4)); x.quadraticCurveTo(X, Yf + (ca < 1 ? 40 : 8), X + w2, Yf + (ca < 1 ? 14 : 4)); x.quadraticCurveTo(X + w1, Yf, X + w1 + on, lerp(Y, Yf, .8)); x.bezierCurveTo(X + w1 + on, lerp(Y, Yf, .5), X + w0 * 1.5, Y + 20, X, Y - 72); x.fillStyle = C.liquido; x.strokeStyle = C.tr; x.lineWidth = 5; x.fill(); x.stroke(); if (ca >= 1) { x.strokeStyle = 'rgba(255,255,255,.75)'; x.lineWidth = 7; x.beginPath(); x.moveTo(X - 7, Y + 120); x.lineTo(X - 6, lerp(Y, F, .72)); x.stroke(); } }
      if (lt < d) seccion(x, W(0), { set }); else { seccion(x, W(-1), { set, lado: -1 }); seccion(x, W(1), { set, lado: 1 }); }
      if (pesa > .3 && lt < d) { const g = ss((pesa - .3) / .7), L = []; for (let i = 0; i <= 8; i++) L.push(W(0)(GR(i / 8) - .035 * g * (1 - i / 8), i / 8 * .75 * g)); for (let i = 8; i >= 0; i--) L.push(W(0)(GR(i / 8) + .035 * g * (1 - i / 8), i / 8 * .75 * g)); llena(x, L, C.liquido, C.tr, 5); }
      [[-.42, 0], [-.2, .3], [.16, .15], [.4, .45]].forEach(([a, e0]) => { const e = u - .6 - e0; if (e <= 0) return; const q = W(lt < d ? 0 : Math.sign(a))(a, 0), v = (e * 1.15) % 1; gota(x, q[0], q[1] + 16, 9, 1.5); if (q[1] + 24 + v * v * 420 < CY + 105) gota(x, q[0], q[1] + 24 + v * v * 420, 12 * Math.min(1, v * 6)); }); } }; };

const enFuego = (x, q, R, t, k = 1) => { fuego(x, q.x, q.y + 34, R * .86, R * .86 * SE, t, k); sombra(x, q.x, q.y + 26, R * .97, R * .5, .5); };
ILL.sarten = (box, o) => { const x = lienzo(box), s = o.scene, a = at(s, /^una$/i) - .05, b = at(s, /^veinticuatro/i) - .05, H = [[165, 1290, -.12], [315, 1322, .06], [465, 1336, -.04], [615, 1336, .05], [765, 1322, -.07], [915, 1290, .12]];
  return (lt, D, t) => { limpia(x); const q = pose(500, 930 - 40 * (1 - ss(p(lt, 0, .4)))), R = 352; sombra(x, 510, 1000, R * 1.2, R * .5); sarten(x, q, R, -24);
    const z = R * SAR.h, e = ss(p(lt, b, .6)); if (e > 0) { const A = P3(q, -R * SAR.rt, 0, z), B = P3(q, R * SAR.rt, 0, z), m = (A[0] + B[0]) / 2, l = (B[0] - A[0]) / 2 * e; x.strokeStyle = '#FFC857'; x.fillStyle = '#FFC857'; x.lineWidth = 12; x.beginPath(); x.moveTo(m - l * .96, A[1]); x.lineTo(m + l * .96, A[1]); x.stroke(); [[-1, m - l], [1, m + l]].forEach(([d, X]) => { const j = Math.min(1, l / 120); pts(x, [[X, A[1]], [X - d * 40 * j, A[1] - 24 * j], [X - d * 40 * j, A[1] + 24 * j]]); x.fill(); }); }
    H.forEach(([X, Y, g], i) => { const u = p(lt, .05 + i * .07, .3), v = lt - .35 - i * .07, rb = v > 0 ? -Math.abs(Math.sin(v * 15)) * 22 * Math.exp(-v * 8) : 0; if (u > 0) huevoCrudo(x, X, Y - (1 - u * u) * 260 + rb, 62, g + (v > 0 ? Math.sin(v * 11) * .12 * Math.exp(-v * 4) : 0)); });
    const br = p(lt, at(s, /^pegue/i) - .25, .7); if (br > 0 && br < 1) con(x, () => { pts(x, aro(q, R * .93, R * .02)); x.clip(); x.globalAlpha = Math.sin(br * PI) * .22; x.fillStyle = '#fff'; const X = lerp(120, 900, br); pts(x, [[X, 700], [X + 80, 700], [X - 60, 1200], [X - 140, 1200]]); x.fill(); }); }; };

const aceite = (x, q, R, k, t) => { if (k <= 0) return; suave(x, irregular(RNG(8), 0, 0, 1, 1, 12, .12).map(([u, v]) => { const a = P3(q, u * R * .8 * k, v * R * .8 * k, R * .03); return [a[0], a[1] + Math.sin(t * 9 + u * 7) * 1.5]; })); x.fillStyle = '#E9AE2B'; x.strokeStyle = '#A86E12'; x.lineWidth = 4; x.fill(); x.stroke(); [[-.3, -.3, .2], [.25, .2, .14], [.05, -.5, .1]].forEach(([u, v, r]) => { pts(x, oval(u * R * .8 * k, v * R * .8 * k, r * R * k, .35, .1 * Math.sin(t * 5), 0).map(([a, b]) => P3(q, a, b, R * .035))); x.fillStyle = 'rgba(255,255,255,.55)'; x.fill(); }); };
// mezcla cruda dentro de la sartén, r en fracción
const mezclaCruda = (x, q, R, k, al = 1) => { if (k > 0) tortilla(x, sub(q, R * .03 + R * .2 * k * al / 2), T_ENTERA(R * (.5 + .46 * k)), R * .2 * k * al + 8, { crudo: 1 }); };
ILL.aceite = (box, o) => { const x = lienzo(box), s = o.scene, b = at(s, /^caliente/i), c = at(s, /^echa/i) - .12, R = 380;
  return (lt, D, t) => { limpia(x); x.translate(0, -50); const q = pose(520, 1080); enFuego(x, q, R, t); const k = ss(p(lt, .25, 1.1)), e = ss(p(lt, c, .25)), v = clamp(p(lt, c + .15, 1.1));
    sarten(x, q, R, -18, () => { aceite(x, q, R, k, t); if (lt > 1.3 && lt < c + .3) { const u = RNG(4); for (let i = 0; i < 16; i++) { const a = u() * TAU, d = Math.sqrt(u()) * .66, f = (t * 2.2 + u()) % 1, P = P3(q, Math.cos(a) * d * R, Math.sin(a) * d * R, R * .04); x.strokeStyle = `rgba(255,246,206,${.9 * (1 - f)})`; x.lineWidth = 4; elip(x, P[0], P[1], 4 + f * 13, 2 + f * 6); x.stroke(); } } mezclaCruda(x, q, R, v); });
    if (lt < 1.75) { const ent = ss(p(lt, -.1, .3)) * (1 - ss(p(lt, 1.35, .35))), X = lerp(1500, 560, ent); if (lt > .2 && lt < 1.4) { x.strokeStyle = '#F2B92E'; x.lineWidth = 15 + Math.sin(t * 20); x.beginPath(); x.moveTo(X - 4, 722); x.quadraticCurveTo(X - 10, 900, X - 10, 1078); x.stroke(); x.strokeStyle = 'rgba(255,255,255,.5)'; x.lineWidth = 4; x.stroke(); } con(x, () => { x.translate(X, 716); x.rotate(rad(-112) + Math.sin(lt * 3) * .03); x.scale(1.15, 1.15); aceitera(x); }); }
    else vapor(x, [380, 540, 690], 960, 660, t, p(lt, 1.6, .5));
    if (e > 0) { const Q = pose(lerp(1400, 800, e), 690, 1, mm(RX(-8), RY(lerp(-30, -76, ss(p(lt, c, .5)))))); cuenco(x, Q, 200, C.liquido); if (lt > c + .2) { const B = P3(Q, -196, 0, 124); hilo(x, B[0], B[1], 560, 1060, 52, 84, 0); const u = RNG(6); for (let i = 0; i < 6; i++) { const f = (lt * 1.5 + i / 6) % 1, g = f * f; lamina(x, pose(lerp(B[0], 560, f) + (i % 2 ? 1 : -1) * (14 + u() * 40), lerp(B[1], 1050, g), 1, mm(RZ(i * 70), RX(30 + f * 120 + i * 20))), 36, i); } } } }; };

ILL.vaiven = (box, o) => { const x = lienzo(box), s = o.scene, a = at(s, /^un$/i) - .1, R = 380;
  return (lt, D, t) => { limpia(x); x.translate(0, -170); const u = Math.max(0, lt - a), am = ss(p(u, 0, .3)) * (1 - ss(p(lt, D - .9, .6))), X = 520 + Math.sin(u * 8.2) * 62 * am, dr = -Math.sin(u * 8.2 - .8) * 26 * am, q = pose(X, 1060); enFuego(x, { x: 520, y: 1060 }, R, t); if (am > .1) { x.strokeStyle = `rgba(255,255,255,${.5 * am})`; x.lineWidth = 9; [[-1, 24], [1, 24]].forEach(([d]) => [0, 1].forEach(j => { x.beginPath(); x.ellipse(520, 1010, 490 + j * 34, 235 + j * 20, 0, d > 0 ? -.34 : PI - .06, d > 0 ? .06 : PI + .34); x.stroke(); })); }
    sarten(x, q, R, -18, () => { aceite(x, q, R, 1.12, t); const Q = sub(q, R * .13, dr / 1); tortilla(x, { ...Q, R: RZ(Math.sin(u * 8.2 - .6) * 9 * am) }, T_ENTERA(R * .86), R * .2, { crudo: 1 }); }); vapor(x, [380, 540, 690], 930, 640, t, .8); }; };

ILL.cuaja = (box, o) => { const x = lienzo(box), s = o.scene, b = at(s, /^hasta/i);
  return (lt, D, t) => { limpia(x); const M = (a, z) => { const q = corte(0)(a, z); return [q[0], q[1] + 230]; }, set = lerp(.08, .55, ss(p(lt, .3, D - .9))); fuegoCorte(x, t, 1, CY + 430); sartenCorte(x, M); seccion(x, M, { set });
    const u = RNG(9); for (let i = 0; i < 9; i++) { const f = (t * .9 + u()) % 1, a = -.85 + u() * 1.7, q = M(a, lerp(set + .04, .96, f)); if (q[1] < M(0, set)[1]) { x.strokeStyle = `rgba(255,246,200,${.9 * (1 - f)})`; x.lineWidth = 4; elip(x, q[0], q[1], 8, 8); x.stroke(); } }
    reloj(x, 540, 690, 112, ss(p(lt, .1, D - .7)) * .999); vapor(x, [250, 800], 880, 700, t, .8); }; };

ILL.vuelta = (box, o) => { const x = lienzo(box), s = o.scene, a = at(s, /^ponle/i) - .1, b = at(s, /^fuera/i) - .1, c = at(s, /^gira/i) - .08, R = 330, h = R * .36;
  return (lt, D, t) => { limpia(x); x.translate(0, -50);
    if (lt < a) { // fuera el aceite suelto: la sartén se inclina sobre un cuenco
      const k = ss(p(lt, 0, .45)), q = pose(600, 900, 1, mm(RX(-6), RY(-26 * k))); sombra(x, 250, 1330, 190, 60); cuenco(x, pose(250, 1310), 185, '#E9AE2B'); const B = P3(q, -R * SAR.rt, 0, R * SAR.h); if (lt > .3) { const e = p(lt, .3, .25); x.strokeStyle = '#F2B92E'; x.lineWidth = 15 * (1 - p(lt, a - .3, .3) * .6); x.beginPath(); x.moveTo(B[0] + 16, B[1] + 4); x.quadraticCurveTo(B[0] - 20, B[1] + 20, B[0] - 24, lerp(B[1], 1218, e)); x.stroke(); }
      sarten(x, q, R, -14, () => { llena(x, aro(q, R * .95, R * .09).filter((_, i) => i > 22 && i < 62), '#E9AE2B', '#A86E12', 4); tortilla(x, sub(q, R * .06 + h / 2 - 20, 6), T_ENTERA(R * .87), h * .8, { crudo: 1 }); }); espatula(x, 560, 790, -.62, 1); return; }
    const f = ss(p(lt, b, .5)), g = 180 * ss(p(lt, c, .62)), y = 1040 - 90 * f - 60 * Math.sin(g / 180 * PI), rot = RX(-g), q0 = { x: 520, y, s: 1, R: rot }, zc = R * .2, q = sub(q0, -zc), pos = at(s, /^sartén/i) - .2, entra = ss(p(lt, a + .05, .55)), baja = ss(p(lt, pos, .45));
    con(x, () => { x.globalAlpha = 1 - f; fuego(x, 520, 1040 + 100, R * .86, R * .86 * SE, t, 1); }); sombra(x, 520, 1240, R * 1.25, R * .42, .34);
    const PL = () => { const z = lerp(lerp(R * 2.3, R * 1.5 + Math.sin(lt * 4) * 7, entra), R * SAR.h + R * .11, baja), Q = sub(q, z); plato(x, { ...Q, R: mm(rot, RX(180)) }, R * 1.36); }, SA = () => sarten(x, q, R, -14, () => tortilla(x, sub(q, R * .03 + h * .4), T_ENTERA(R * .9), h * .8, { crudo: 1 }));
    if (mira(q, 0, 0, 1) > 0) { SA(); con(x, () => { x.globalAlpha = p(lt, a, .2); PL(); }); } else { PL(); SA(); } if (baja < .9) vapor(x, [400, 540, 660], 880, 640, t, .7 * (1 - baja)); }; };

// cierre: un momento en la sartén, y la buena en el plato con una cuña que sale
ILL.cierre = (box, o) => { const x = lienzo(box), s = o.scene, c = at(s, /^sale/i) - .14, R = 400, h = 196, a0 = 62, a1 = 104, mid = (a0 + a1) / 2;
  return (lt, D, t) => { limpia(x); x.translate(0, -20);
    if (lt < c) { const q = pose(520, 1060); enFuego(x, q, 380, t, .8); sarten(x, q, 380, -18, () => tortilla(x, sub(q, 12 + 62, (1 - ss(p(lt, -.1, .5))) * -90), T_ENTERA(345), 124)); vapor(x, [380, 540, 690], 900, 620, t, 1); return; }
    const X = 540, Y = 960, k = ss(p(lt, c + .55, .9)), q = pose(X, Y); sombra(x, X, Y + R * .5, R * 1.28, R * .5); plato(x, pose(X, Y + h * .44 + R * .13), R * 1.27); sombra(x, X + 8, Y + h * .44 + 14, R, R * .44, .28);
    const T = { R, a0: rad(a1) , a1: rad(a0 + 360), corte: () => [[0, 0]], cunas: [[rad(a0), 0, [Math.cos(rad(a0 + 90)), Math.sin(rad(a0 + 90))]], [rad(a1), 1, [Math.cos(rad(a1 - 90)), Math.sin(rad(a1 - 90))]]] };
    if (k <= 0) tortilla(x, q, T_ENTERA(R), h); else { tortilla(x, q, T, h); const d = k * 190, Q = pose(X + Math.cos(rad(mid)) * d - k * 60, Y + Math.sin(rad(mid)) * d * SE + k * 22, 1, RZ(-58 * k)); const W = { R, a0: rad(a0), a1: rad(a1), corte: () => [[0, 0]], cunas: [[rad(a0), 1, [Math.cos(rad(a0 - 90)), Math.sin(rad(a0 - 90))]], [rad(a1), 0, [Math.cos(rad(a1 + 90)), Math.sin(rad(a1 + 90))]]] }; tortilla(x, Q, W, h); }
    vapor(x, [400, 540, 700], 800, 520, t, 1); }; };
