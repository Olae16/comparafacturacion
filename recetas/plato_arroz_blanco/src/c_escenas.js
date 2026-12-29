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
