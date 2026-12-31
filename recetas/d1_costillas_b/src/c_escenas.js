// ================= 5 · ESCENAS (este bloque es el mismo en las dos versiones: qué se ve, dónde, cuándo y a qué ritmo) =================
const CIF = [[['dos', 'horas'], '2 horas'], [['un', 'kilo'], '1 kilo'], [['ciento', 'sesenta', 'grados'], '160 °C'], [['veinte', 'minutos'], '20 minutos'], [['doscientos', 'grados'], '200 °C'], [['diez', 'minutos'], '10 minutos']];
R.scenes.forEach(s => { s.vw = s.words || []; const o = [], lim = w => w.toLowerCase().replace(/[.,:;]/g, ''); for (let i = 0; i < s.vw.length;) { const c = CIF.find(([k]) => k.every((x, j) => s.vw[i + j] && lim(s.vw[i + j].w) === x)); if (c) { const f = s.vw[i + c[0].length - 1], pu = (f.w.match(/[.,:;]$/) || [''])[0]; o.push({ w: c[1].replace(/ /g, '\u00a0') + pu, start: s.vw[i].start, end: f.end }); i += c[0].length; } else o.push(s.vw[i++]); } s.words = o; if (s.illus) s.illus.scene = s; });
const at = (s, re, n = 0) => { const w = s.vw.filter(w => re.test(w.w))[n]; return w ? w.start - s.start : 1e9; };
const lienzo = box => { box.parentNode.insertBefore(box, box.parentNode.firstChild); const x = cv(); x.canvas.style.cssText = 'position:absolute;left:0;top:0'; box.appendChild(x.canvas); return x; };
const limpia = x => { x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.clearRect(0, 0, 1080, 1920); };
const pon = (x, m, a = 1) => { x.globalAlpha *= a; x.drawImage(m.c, m.ox, m.oy, m.c.width / m.S, m.c.height / m.S); x.globalAlpha /= a || 1; };
const bote = (lt, d = .4) => { const k = p(lt, 0, d); return -(1 - k * k) * 150 + (lt > d ? Math.exp(-(lt - d) * 8) * Math.sin((lt - d) * 26) * 8 : 0); };
SCENES.gancho = ({ s, add }) => { add(md(s.title), 'c title hk', 'top:262px;padding:0 30px', { instant: true }); add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1560px', { instant: true }); };
SCENES.cierre = ({ s, add }) => { add(md(s.title), 'c title', 'top:262px;padding:0 20px;font-size:92px', { at: .02, dy: 50 }); add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1560px', { at: .3, scale: .7, dy: 20 }); };

// pieza de n costillas. o: { X, Y, rot, k escala, S finura, lado, st, st2 + mez (mezcla de estados), asoma, baja (cuánto se ha encogido la carne), saca [i, avance, giro] }
function pieza(x, o) {
  const n = o.n, S = o.S || (o.k || 1), saca = o.saca || [-1, 0, 0], lado = o.lado || 0, enc = o.baja || 0;
  con(x, () => { x.translate(o.X, o.Y); x.rotate(rad(o.rot || 0)); x.scale(o.k || 1, o.k || 1); if (o.eje0) x.translate(-n * Pc / 2, 0);
    const carne = fn => con(x, () => { x.translate(0, Lc * enc); x.scale(1, 1 - enc); fn(); });
    carne(() => { for (let i = 0; i < n; i++) E.cuello(x, eje(i), o.st, i === saca[0] ? clamp(saca[1] * 4) : 0); });
    for (let i = 0; i < n; i++) { const s = i === saca[0], a = (o.asoma ?? 92) + jit(i, 7) * 22; con(x, () => { x.beginPath(); x.rect(-400, -700, 2000, 700 + Lc * enc + 14); x.clip(); x.translate(eje(i), -a - (s ? saca[1] * 300 : 0)); if (!s) { x.translate(0, a); x.rotate(jit(i, 11) * .13); x.translate(0, -a); } if (s && saca[2]) { x.translate(0, a); x.rotate(rad(saca[2])); x.translate(0, -a); } pon(x, E.hueso(S, o.luz || 0)); }); }
    carne(() => { pon(x, E.losa(o.st, n, S, lado, o.luz || 0)); if (o.st2 && o.mez > 0) pon(x, E.losa(o.st2, n, S, lado, o.luz || 0), o.mez); if (o.encima) o.encima(x); });
  });
}
const punta = (o, i) => { const n = o.n, a = (o.asoma ?? 92) + jit(i, 7) * 22, k = o.k || 1, s = o.saca && o.saca[0] === i ? o.saca : [0, 0, 0], q = rad(o.rot || 0), g = rad(s[2] || 0); let X = eje(i) + Math.sin(g) * a - (o.eje0 ? n * Pc / 2 : 0), Y = -a * Math.cos(g) - s[1] * 300; X *= k; Y *= k; return [o.X + X * Math.cos(q) - Y * Math.sin(q), o.Y + X * Math.sin(q) + Y * Math.cos(q)]; };

// ---- EL PLATO: fuente con costillar, tres costillas sueltas y un hueso que sale ----
const SUELTAS = [{ n: 1, X: 640, Y: 886, rot: 4, lado: 40 }, { n: 1, X: 762, Y: 902, rot: 8, lado: 40 }, { n: 1, X: 880, Y: 926, rot: 13, lado: 40 }];
function plato(x, t, av, cual = 1, rama = 1) {
  x.drawImage(E.fuente(true), 0, 0);
  E.sombraCarne(x, 370, 1236, 290, 26); SUELTAS.forEach((q, i) => E.sombraCarne(x, q.X - 26 + i * -14, q.Y + 344, 76, 18));
  E.rama(x, 300, 1262, 96, -.16, 1);
  pieza(x, { n: 5, X: 126, Y: 884, rot: -2, st: 'dorada', S: 1.25 });
  const q2 = { ...SUELTAS[cual], st: 'dorada', S: 1.25, saca: [0, av, Math.sin(t * 5) * 1.2 * (av > .02 ? 1 : 0)] };
  SUELTAS.forEach((q, i) => pieza(x, i === cual ? q2 : { ...q, st: 'dorada', S: 1.25 }));
  E.ajo(x, 590, 1244, 40, .35); E.ajo(x, 938, 1216, 38, .9); E.rama(x, 760, 1258, 84, .12, 2); if (rama) E.rama(x, 352, 1010, 104, -.42, 3);
  E.brilloFuente(x, t);
  for (let i = 0; i < 2; i++) { const h = ((t * .55 + i * .5) % 1); E.gota(x, 648 + i * 124, lerp(1130, 1222, h * h), 7, Math.min(1, (1 - h) * 5) * Math.min(1, h * 6)); }
  const P = punta(q2, 0); E.pinzas(x, P[0] - 6, P[1] + 34, rad(-24), .03);
  E.vapor(x, [250, 470, 700], 880, 560, t, .9);
}
// plano de cerca: una costilla tumbada, con el corte arriba; el hueso sale entero por la derecha
function cerca(x, t, av) {
  x.drawImage(E.tabla(), 0, 0); E.charco(x, 600, 1262, 400, 58); E.sombraCarne(x, 630, 1216, 380, 40);
  const q = { n: 1, X: 286, Y: 1024, rot: -90, k: 1.94, S: 1.94, lado: 96, st: 'dorada', luz: -90, asoma: 60, saca: [0, av, Math.sin(t * 6) * .8] };
  pieza(x, q); E.rama(x, 210, 1306, 104, -.1, 4); E.ajo(x, 960, 1330, 46, .4);
  for (let i = 0; i < 3; i++) { const h = ((t * .7 + i * .37) % 1); E.gota(x, 420 + i * 190, lerp(1206, 1272, h * h), 10, Math.min(1, (1 - h) * 5) * Math.min(1, h * 6)); }
  const P = punta(q, 0); E.pinzas(x, P[0] + 40, P[1] + 4, rad(199), .045); E.vapor(x, [420, 640, 860], 860, 600, t, 1);
}
const cuadro = (x, fn) => { limpia(x); fn(); };
ILL.gancho = (box, o) => { const x = lienzo(box), c = 1.62; return (lt, D, t) => cuadro(x, () => lt < c ? plato(x, t, .26 + .5 * eOut(p(lt, 0, .85)) + .05 * p(lt, .85, .8)) : cerca(x, t, .04 + 1.16 * eInOut(p(lt, c + .1, 1.25)))); };

// ---- la telilla de debajo ----
ILL.telilla = (box, o) => { const x = lienzo(box), s = o.scene, a = at(s, /telilla/i) - .55; return (lt, D, t) => cuadro(x, () => { x.drawImage(E.tabla(), 0, 0); const y = bote(lt); E.sombraCarne(x, 545, 1276, 400, 34);
  con(x, () => { x.translate(0, y); const k = eInOut(p(lt, a, 2.1)), q = { n: 8, X: 160, Y: 916, rot: 0, st: 'reves', S: 1.25, asoma: 12 }; pieza(x, q);
    const X = lerp(166, 926, k); con(x, () => { x.beginPath(); x.rect(X, 700, 1000, 700); x.clip(); x.translate(160, 916); pon(x, E.membrana()); });
    if (k < 1) { E.rizo(x, X, 926, 1258, k, t); E.pinzas(x, X + 26 + 40 * k + lerp(420, 0, eOut(p(lt, a - .6, .5))), 936 - 40 * Math.sin(PI * k), rad(-11), .04 + .06 * (1 - p(lt, a - .15, .2))); } else E.telillaFuera(x, X + (lt - a - 2.1) * 900, 960 - (lt - a - 2.1) * 260, t); });
  E.ajo(x, 120, 1318, 40, .4); E.rama(x, 930, 1318, 90, -.2, 5); }); };

// ---- el adobo ----
const MIG = [...Array(120)].map((_, i) => ({ u: .04 + .92 * hs(i, 1, 41), v: .1 + .8 * hs(i, 2, 41), q: i % 3, d: hs(i, 3, 41), r: hs(i, 4, 41) * 6, e: .7 + .6 * hs(i, 5, 41) }));
ILL.adobo = (box, o) => { const x = lienzo(box), s = o.scene, T = [at(s, /ajo/) - .05, at(s, /piment/) + .1, at(s, /orégano/)], ta = at(s, /aceite/), tb = ta + .55; return (lt, D, t) => cuadro(x, () => { const y = bote(lt); x.drawImage(E.fuente(false), 0, 0);
  con(x, () => { x.translate(0, y); E.sombraCarne(x, 540, 1236, 400, 26); const X0 = 164, Y0 = 884, q = { n: 8, X: X0, Y: Y0, st: 'cruda', S: 1.25, asoma: 16 }, k = p(lt, tb, 2.1), W8 = 8 * Pc, F = lerp(-40, W8 + 60, k); pieza(x, q);
    MIG.forEach(m => { const c = p(lt, T[m.q] + m.d * .7, .3); if (c <= 0 || m.u * W8 < F - 20) return; E.miga(x, X0 + m.u * W8, lerp(668, Y0 + m.v * Lc, c * c), m.q, m.r + (1 - c) * 4, m.e); });
    const ka = p(lt, ta, .75); if (ka > 0 && lt < tb + 1.9) { const L = []; for (let i = 0; i <= 60 * ka; i++) { const u = i / 60; if (u * W8 > F - 10) L.push([X0 + 30 + u * (W8 - 60), Y0 + 170 + Math.sin(u * 22) * 90]); } if (L.length > 2) E.aceite(x, L); if (ka < 1 && L.length) { const e = L[L.length - 1]; E.chorro(x, e[0], 640, e[1]); } }
    if (k > 0) { con(x, () => { x.beginPath(); x.moveTo(X0 - 90, Y0 - 60); for (let i = 0; i <= 24; i++) { const v = i / 24; x.lineTo(X0 + F + Math.sin(v * 9 + 1) * 16 + (hs(i, 6, 2) - .5) * 26, Y0 - 60 + v * (Lc + 90)); } x.lineTo(X0 - 90, Y0 + Lc + 40); x.closePath(); x.clip(); con(x, () => { x.translate(X0, Y0); pon(x, E.losa('adobada', 8, 1.25, 0, 0)); }); });
      if (k < 1) E.pincel(x, X0 + F + 4, Y0 + 170 + Math.sin(k * 34) * 118, rad(32 + 8 * Math.sin(k * 34)), 1); } });
  E.ajo(x, 150, 1252, 40, -.4); E.rama(x, 900, 1262, 84, .1, 6); }); };

// ---- el aluminio: se extiende de izquierda a derecha ----
const enFuente = (x, st, o = {}) => { x.drawImage(E.fuente(st !== 'adobada'), 0, 0); E.sombraCarne(x, 540, 1236, 400, 26); pieza(x, { n: 8, X: 164, Y: 884, st, S: 1.25, asoma: st === 'adobada' ? 16 : 40, ...o }); };
ILL.tapar = (box, o) => { const x = lienzo(box), a = at(o.scene, /tápalo/) - .35; return (lt, D, t) => cuadro(x, () => { const y = bote(lt, .3) * .5; con(x, () => { x.translate(0, y); enFuente(x, 'adobada'); const k = eInOut(p(lt, a, 1.75)), X = lerp(-60, 1130, k);
  if (k > 0) { con(x, () => { x.beginPath(); x.moveTo(-50, 700); x.lineTo(X - 14, 700); x.lineTo(X + 14, 1400); x.lineTo(-50, 1400); x.closePath(); x.clip(); x.drawImage(E.alu(), 0, 0); if (k >= 1) FOIL(x), x.clip(), E.reflejo(x, lerp(-300, 1400, p(lt, a + 1.8, 1.3))); }); if (k < 1) E.rollo(x, X, t * 6); }
  else { const q = eOut(p(lt, 0, a)); E.rollo(x, lerp(-160, -60, q), 0); } }); }); };

// ---- el horno ----
const pantalla = (x, X, Y, w, h, txt, tam) => { x.fillStyle = '#0B1512'; rr(x, X, Y, w, h, 18); x.fill(); x.strokeStyle = 'rgba(255,255,255,.25)'; x.lineWidth = 3; x.stroke(); x.font = `800 ${tam}px Inter`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#FFC44D'; x.fillText(txt, X + w / 2, Y + h / 2 + tam * .04); };
ILL.horno = (box, o) => { const x = lienzo(box), s = o.scene, H = HORNO; return (lt, D, t) => cuadro(x, () => { x.drawImage(E.horno(), 0, 0); const g = .72 + .16 * Math.sin(t * 3.1) + .06 * Math.sin(t * 7);
  con(x, () => { rr(x, H.vx, H.vy, H.vw, H.vh, 34); x.clip(); E.luzHorno(x, g); con(x, () => { x.translate(540, 1300 + lerp(60, 0, eOut(p(lt, 0, .5)))); x.scale(.66, .66); x.translate(-540, -1350); x.drawImage(E.fuente(false), 0, 0); x.drawImage(E.alu(), 0, 0); }); E.cristal(x, t); });
  pantalla(x, 150, 694, 240, 96, '160 °C', 58); const k = p(lt, .4, D - .9); E.reloj(x, 860, 742, 52, k); pantalla(x, 610, 694, 170, 96, '2 h', 58); }); };

// ---- destapar: el vapor sale de golpe ----
ILL.destapar = (box, o) => { const x = lienzo(box); return (lt, D, t) => cuadro(x, () => { enFuente(x, 'palida'); E.ajo(x, 150, 1252, 40, -.4); const k = eInOut(p(lt, .1, 1.7)), X = lerp(16, 1150, k); E.vapor(x, [200, 380, 560, 740, 900].filter(v => v < X + 40), 1000, 680, t * 1.25, 1.6 * clamp(k * 4));
  if (k < 1) { con(x, () => { x.beginPath(); x.moveTo(X - 14, 700); x.lineTo(1100, 700); x.lineTo(1100, 1400); x.lineTo(X + 14, 1400); x.closePath(); x.clip(); x.drawImage(E.alu(), 0, 0); }); E.rizoAlu(x, X, k); E.pinzas(x, X + 30, 880 - 30 * Math.sin(PI * k), rad(-9), .035); } }); };

// ---- dorar ----
ILL.dorar = (box, o) => { const x = lienzo(box), s = o.scene, td = at(s, /sin/) - .1; return (lt, D, t) => cuadro(x, () => { const kb = p(lt, .05, 1.5), m = ss(p(lt, td, D - td - .7)); E.resistencia(x, .25 + .75 * p(lt, td - .4, .8) + .06 * Math.sin(t * 9)); enFuente(x, 'palida', { st2: 'dorada', mez: m, asoma: lerp(40, 70, m), baja: .03 * m });
  E.ajo(x, 150, 1252, 40, -.4); E.rama(x, 900, 1262, 84, .1, 6); for (let i = 0; i < 16; i++) { const h = (t * (1.1 + hs(i, 3, 9)) + hs(i, 4, 9)) % 1; E.burbuja(x, 190 + hs(i, 5, 9) * 700, 1244 + hs(i, 6, 9) * 16, 5 + 9 * h, (1 - h) * (.3 + .7 * m)); }
  if (kb < 1) { const X = lerp(200, 900, kb); E.pincel(x, X, 1060 + Math.sin(kb * 26) * 110, rad(32 + 8 * Math.sin(kb * 26)), 0); for (let i = 0; i < 3; i++) { const h = (t * 1.6 + i / 3) % 1; E.gota(x, X - 14 + i * 12, 1090 + Math.sin(kb * 26) * 110 + h * h * 70, 7, 1 - h); } } E.vapor(x, [260, 540, 820], 900, 700, t, .5); }); };

// ---- la señal: la carne se encoge y el hueso gira y se suelta ----
ILL.senal = (box, o) => { const x = lienzo(box), s = o.scene, a = at(s, /carne/), g = at(s, /giras/) - .25, z = at(s, /suelta/); return (lt, D, t) => cuadro(x, () => { x.drawImage(E.tabla(), 0, 0); E.charco(x, 540, 1300, 400, 44); E.sombraCarne(x, 540, 1296, 330, 34);
  const k = eInOut(p(lt, a, 1.5)), gi = Math.sin(clamp(p(lt, g, 1)) * TAU) * 13, sa = eOut(p(lt, z, .7)) * .3, q = { n: 5, X: 540, Y: 872, eje0: 1, k: 1.25, S: 1.25, st: 'dorada', asoma: 14 + 4 * Math.sin(PI * p(lt, .5, .5)), baja: .17 * k, saca: [3, sa, gi] }; pieza(x, q);
  const P = punta(q, 3), en = eOut(p(lt, g - .7, .5)); if (en > 0) E.pinzas(x, P[0] + lerp(420, 0, en), P[1] + 30, rad(-7), .03 + .08 * (1 - p(lt, g - .25, .2)));
  const to = Math.sin(PI * p(lt, .35, .7)) + Math.sin(PI * p(lt, 1.15, .7)); if (lt < 2) E.pinzas(x, 640 + 700 * ss(p(lt, 1.6, .4)), 1040 - 60 * (1 - to), rad(-14), .02);
  E.rama(x, 170, 1330, 96, -.1, 4); E.ajo(x, 930, 1310, 44, .4); E.vapor(x, [330, 540, 750], 860, 690, t, .7); }); };

ILL.cierre = (box, o) => { const x = lienzo(box), a = at(o.scene, /comerlas/) - .25; return (lt, D, t) => cuadro(x, () => { plato(x, t, .02 + .7 * eOut(p(lt, a, 1)) + .05 * p(lt, a + 1, 1.5)); for (let i = 0; i < 16; i++) { const c = p(lt, .15 + hs(i, 1, 77) * .9, .45); if (c > 0 && c < 1) E.miga(x, 170 + hs(i, 2, 77) * 740, lerp(640, 960 + hs(i, 3, 77) * 230, c * c), 2, i + c * 5, 1.2); } }); };
