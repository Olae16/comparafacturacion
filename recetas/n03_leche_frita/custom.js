// Leche frita (n03) — montaje de las secuencias 3D propias (3d/leche.cpp + 3d/secuencias.py → build/clips/<sec>/NNN.webp, con transparencia)
// sobre el fondo del tema, más vapor, azúcar que cae, nevera y reloj en SVG. Corre dentro de engine.html.
const f1 = n => (+n).toFixed(1), f3 = n => (+n).toFixed(3);
const SEQ = { lift: 60, torre: 24, cerca: 45, mal: 24, vasito: 40, azucar: 30, infus: 36, espesa: 50, fuente: 1, corta: 40, reb: 45, sarten: 45 }, IM = {};
Object.keys(SEQ).forEach(n => { IM[n] = [...Array(SEQ[n])].map((_, i) => { const im = new Image(); im.src = `../n03_leche_frita/build/clips/${n}/${String(i).padStart(3, '0')}.webp`; return im; }); });
// subtítulos: las cifras, con número y unidad, igual que en títulos y píldoras
const CIF = [[['medio', 'litro'], '½ litro'], [['setenta', 'gramos'], '70 g'], [['cincuenta', 'gramos'], '50 g'], [['cuatro', 'horas'], '4 horas']];
R.scenes.forEach(s => { s.vw = s.words || []; const o = []; for (let i = 0; i < s.vw.length;) { const c = CIF.find(([k]) => k.every((x, j) => s.vw[i + j] && s.vw[i + j].w.toLowerCase() === x)); if (c) { o.push({ w: c[1].replace(' ', '\u00a0'), start: s.vw[i].start, end: s.vw[i + c[0].length - 1].end }); i += c[0].length; } else o.push(s.vw[i++]); } s.words = o; if (s.illus) s.illus.scene = s; });
const at = (o, re, n = 0) => { const s = o.scene, w = s.vw.filter(w => re.test(w.w))[n]; return w ? w.start - s.start : 1e9; };
const under = box => box.parentNode.insertBefore(box, box.parentNode.firstChild);   // la imagen, detrás de los textos
// lienzo de escena: D(nombre, i, {x,y: esquina en página; s: escala; cx,cy: punto fijo del acercamiento; a: opacidad; w: barrido 0–1})
function lienzo(box) {
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1920; c.className = 'v'; box.appendChild(c); const x = c.getContext('2d'); x.imageSmoothingQuality = 'high';
  const o2 = document.createElement('canvas'), y2 = o2.getContext('2d');
  const D = (n, i, { x: px = 0, y: py = 655, s = 1, cx = 540, cy = 1060, a = 1, w = 1, dx = 0, dy = 0, mez = 0 } = {}) => {
    if (mez) { const e = Math.floor(i), q = i - e; D(n, e, { x: px, y: py, s, cx, cy, a, w }); if (q > .02) D(n, e + 1, { x: px, y: py, s, cx, cy, a: a * q, w }); return; }
    const im = IM[n][clamp(Math.floor(i + 1e-3), 0, IM[n].length - 1)]; if (!im.naturalWidth || a <= 0 || w <= 0) return; let src = im;
    if (w < 1) { const W = o2.width = im.naturalWidth, H = o2.height = im.naturalHeight; y2.drawImage(im, 0, 0); y2.globalCompositeOperation = 'destination-in'; const e = lerp(-180, W + 180, w), g = y2.createLinearGradient(e - 90, 0, e + 90, 70); g.addColorStop(0, '#000'); g.addColorStop(1, 'rgba(0,0,0,0)'); y2.fillStyle = g; y2.fillRect(0, 0, W, H); y2.globalCompositeOperation = 'source-over'; src = o2; }
    x.globalAlpha = a; x.setTransform(s, 0, 0, s, cx * (1 - s) + dx, cy * (1 - s) + dy); x.drawImage(src, px, py, 1080, 1080 * im.naturalHeight / im.naturalWidth)   // todas las secuencias ocupan 1080 de ancho
    ; x.globalAlpha = 1;
  };
  D.clear = () => { x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, 1080, 1920); };
  // difumina el pie de la sombra para que no se vea el corte de la imagen
  D.fade = (a, b) => { x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'destination-in'; const g = x.createLinearGradient(0, a, 0, b); g.addColorStop(0, '#000'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 1080, 1920); x.globalCompositeOperation = 'source-over'; };
  // lo mismo por arriba (chorro de leche) y por los lados (sombra dentro del horno)
  const grad = (x0, y0, x1, y1) => { x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'destination-in'; const g = x.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, '#000'); x.fillStyle = g; x.fillRect(0, 0, 1080, 1920); x.globalCompositeOperation = 'source-over'; };
  D.techo = (a, b) => grad(0, a, 0, b); D.lados = (a, b) => { grad(a, 0, b, 0); grad(1080 - a, 0, 1080 - b, 0); };
  return D;
}
const capa = box => { const d = div(null, '<svg class="v" viewBox="0 0 1080 1920"><defs><filter id="fb" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="12"/></filter><radialGradient id="cal" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FF9A3C" stop-opacity=".6"/><stop offset="1" stop-color="#FF6A1C" stop-opacity="0"/></radialGradient></defs></svg>', 'position:absolute;inset:0', box); return d.firstChild; };
const vapor = (g, xs, y, h) => { const q = mk('g', { filter: 'url(#fb)' }, g), P = xs.map(() => mk('path', { fill: 'none', stroke: '#fff', 'stroke-width': 24, 'stroke-linecap': 'round' }, q)); return (t, k = 1, dx = 0, dy = 0) => { q.setAttribute('transform', `translate(${f1(dx)},${f1(dy)})`); P.forEach((e, i) => { e.setAttribute('d', steamD(xs[i], y, i, t, h)); e.setAttribute('opacity', f3(k * (.17 + .08 * Math.sin(t * 1.7 + i * 2)))); }); }; };
const marca = (g, ok, x, y) => { const q = mk('g', {}, g); mk('circle', { r: 62, fill: ok ? '#2E8B57' : '#D8402B', stroke: '#FFF6E6', 'stroke-width': 8 }, q); mk('path', { d: ok ? 'M-28,2 L-8,24 L30,-22' : 'M-22,-22 L22,22 M22,-22 L-22,22', fill: 'none', stroke: '#FFF6E6', 'stroke-width': 15, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, q); return k => { q.setAttribute('opacity', k > 0 ? 1 : 0); q.setAttribute('transform', `translate(${x},${y}) scale(${f3(Math.max(.01, eBack(k)))})`); }; };

// azúcar que cae: cristales con brillo, por delante del plato
const lluvia = (g, n, x0, x1, y0, y1, vel = 1, can = 0) => { const P = [...Array(n)].map((_, i) => ({ e: mk('rect', { width: 1, height: 1, fill: can && i % 3 === 0 ? '#B5672E' : i % 5 ? '#FFFDF6' : '#FFE3A8' }, g), x: lerp(x0, x1, rnd(i * 3 + 1)), f: rnd(i * 7 + 2), v: (.55 + .5 * rnd(i * 5 + 3)) * vel, s: 5 + 6 * rnd(i * 11 + 4), g: rnd(i * 13 + 5) * 360 }));
  return (t, k = 1) => P.forEach((q, i) => { const u = (t * q.v + q.f) % 1, y = lerp(y0, y1, u * u * .55 + u * .45), b = .72 + .28 * Math.sin(t * 9 + i * 2.3); q.e.setAttribute('transform', `translate(${f1(q.x + 7 * Math.sin(t * 2 + i))},${f1(y)}) rotate(${f1(q.g + t * 260 * q.v)}) scale(${f1(q.s)})`); q.e.setAttribute('opacity', f3(k * b * clamp(u * 8) * clamp((1 - u) * 7))); }); };
// destellos en los cristales de azúcar
const brillos = (g, pts) => { const P = pts.map(([x, y, r]) => [mk('path', { d: 'M0,-1 Q.08,-.08 1,0 Q.08,.08 0,1 Q-.08,.08 -1,0 Q-.08,-.08 0,-1Z', fill: '#fff' }, g), x, y, r]); return (t, k = 1) => P.forEach(([e, x, y, r], i) => { const b = Math.pow(Math.max(0, Math.sin(t * 3.1 + i * 1.9)), 3); e.setAttribute('transform', `translate(${x},${y}) scale(${f1(Math.max(.1, r * b))})`); e.setAttribute('opacity', f3(k * b)); }); };
const CH = [[372, 868, 26], [610, 850, 30], [232, 1010, 24], [560, 1075, 28], [760, 905, 22]];

// arranque: la cuchara, ya cargada, sigue subiendo mientras cae azúcar; corte a la torre, corte al interior de cerca y vuelta a la cuchara. Sin zoom de cámara.
ILL.gancho = (box, o) => {
  under(box); const D = lienzo(box), g = capa(box), u = vapor(g, [330, 470, 600], 790, 170), ll = lluvia(g, 46, 210, 760, 640, 1090), br = brillos(g, CH), c1 = .95, c2 = 1.95, c3 = at(o, /^pura/i) - .05;
  return (lt, Dur, t) => { D.clear();
    if (lt < c1) { D('lift', 22 + 24 * lt / c1, { y: 545 }); D.fade(1495, 1543); u(t, .9); ll(t + .3, 1); br(t + .5, 1); }
    else if (lt < c2) { D('torre', 23 * (lt - c1) / (c2 - c1), { y: 545, mez: 1 }); D.fade(1465, 1540); u(t, .8, 60, 0); ll(t + .3, .9); br(t, 0); }
    else if (lt < c3) { D('cerca', 24 * (lt - c2) / Math.max(.8, c3 - c2), { y: 520 }); D.techo(560, 700); D.fade(1500, 1590); u(t, .7, 0, 40); ll(t, 0); br(t, 0); }
    else { D('lift', 20 + 39.5 * eOut(clamp((lt - c3) / (Dur - c3))), { y: 545 }); D.fade(1495, 1543); u(t, .9); ll(t, 1); br(t, 1); }
  };
};
const eOut = q => 1 - (1 - q) * (1 - q), paso = y => ({ y });
ILL.mal = (box, o) => { under(box); const D = lienzo(box), g = capa(box), no = marca(g, false, 890, 760);
  return (lt, Dur) => { D.clear(); D('mal', 23.9 * eOut(clamp((lt - .25) / 1.7)), paso(610)); D.fade(1385, 1448); no(p(lt, at(o, /^espesar/i) - .1, .35)); }; };
ILL.infus = (box, o) => { under(box); const D = lienzo(box), u = vapor(capa(box), [430, 560, 690], 860, 170), a = at(o, /^setenta/i) - .2;
  return (lt, Dur, t) => { D.clear(); D('infus', lt < a ? 5 * lt / a : 5 + 30.9 * p(lt, a, Dur - a), paso(640)); D.fade(1415, 1478); u(t, .4 + .7 * p(lt, .5, 1.5)); }; };
ILL.espesa = (box, o) => { under(box); const D = lienzo(box), u = vapor(capa(box), [430, 560, 690], 860, 170), a = at(o, /^échala/i) - .05;
  return (lt, Dur, t) => { D.clear(); D('espesa', 49.9 * p(lt, a, Dur - a), paso(630)); if (lt < a) { D.clear(); D('vasito', 39.9 * lt / a, paso(630)); } D.fade(1400, 1463); if (lt >= a) D.techo(632, 730); u(t, p(lt, a + 1.2, 1) * .9); }; };
ILL.frio = (box, o) => {
  under(box); const g0 = capa(box), D = lienzo(box), g1 = capa(box), h = mk('g', {}, g0);
  mk('rect', { x: 60, y: 600, width: 960, height: 820, rx: 50, fill: '#DCE8F4', stroke: '#F7FBFF', 'stroke-width': 12 }, h); mk('rect', { x: 92, y: 632, width: 896, height: 756, rx: 30, fill: '#8FB2D6' }, h);
  mk('ellipse', { cx: 540, cy: 850, rx: 400, ry: 195, fill: '#EAF6FF', opacity: .55, filter: 'url(#fb)' }, h); mk('rect', { x: 440, y: 640, width: 200, height: 16, rx: 8, fill: '#FFFDF0' }, h);
  mk('rect', { x: 92, y: 1318, width: 896, height: 14, fill: '#EFF7FF' }, h); mk('rect', { x: 92, y: 1332, width: 896, height: 54, fill: '#7699C2' }, h);
  // reloj: una vuelta = 12 h; la aguja corta avanza 4 horas
  const r = mk('g', { transform: 'translate(540,788)' }, g1), T = 100; mk('circle', { r: T, fill: '#FFF6E6', stroke: '#16244F', 'stroke-width': 9 }, r); const s = mk('path', { fill: '#FFC45E' }, r);
  for (let i = 0; i < 12; i++) mk('path', { d: `M0,${-T + 13} V${-T + (i % 3 ? 22 : 30)}`, transform: `rotate(${i * 30})`, stroke: '#16244F', 'stroke-width': i % 3 ? 4 : 7 }, r);
  const m = mk('path', { d: 'M0,8 V-66', stroke: '#16244F', 'stroke-width': 7, 'stroke-linecap': 'round' }, r), c = mk('path', { d: 'M0,8 V-44', stroke: '#D8402B', 'stroke-width': 11, 'stroke-linecap': 'round' }, r); mk('circle', { r: 9, fill: '#16244F' }, r);
  const nie = mk('g', { filter: 'url(#fb)' }, g1), N = [0, 1, 2, 3].map(() => mk('ellipse', { rx: 150, ry: 26, fill: '#fff' }, nie));
  return (lt, Dur, t) => { D.clear(); D('fuente', 0, { y: 735, s: .83, cx: 540, cy: 1130 }); D.fade(1316, 1320); D.lados(98, 150);
    const q = eInOut(clamp((lt - .3) / (Dur - 1))), A = q * 120, a = A * Math.PI / 180; c.setAttribute('transform', `rotate(${f1(A)})`); m.setAttribute('transform', `rotate(${f1(q * 1440)})`); s.setAttribute('d', `M0,0 V-60 A60,60 0 0 1 ${f1(60 * Math.sin(a))},${f1(-60 * Math.cos(a))} Z`);
    N.forEach((e, i) => { const u = (t * .22 + i * .27) % 1; e.setAttribute('cx', f1(250 + i * 190 + 40 * Math.sin(t + i))); e.setAttribute('cy', f1(1010 + 210 * u)); e.setAttribute('opacity', f3(.30 * Math.sin(Math.PI * u))); }); };
};
ILL.corta = (box, o) => { under(box); const D = lienzo(box); return (lt, Dur) => { D.clear(); D('corta', 39.9 * clamp(lt / (Dur - .25)), paso(620)); D.fade(1395, 1458); }; };
ILL.reb = (box, o) => { under(box); const D = lienzo(box); return (lt, Dur) => { D.clear(); D('reb', 2 + 42.9 * clamp(lt / (Dur - .1)), paso(620)); D.fade(1395, 1458); }; };
ILL.sarten = (box, o) => { under(box); const D = lienzo(box), u = vapor(capa(box), [400, 540, 680], 850, 170); return (lt, Dur, t) => { D.clear(); D('sarten', 44.9 * lt / Dur, paso(612)); D.fade(1387, 1450); u(t, .8); }; };
ILL.azucar = (box, o) => { under(box); const D = lienzo(box), g = capa(box), u = vapor(g, [330, 470, 600], 790, 170), ll = lluvia(g, 90, 170, 850, 600, 1100, 1.3, 1), br = brillos(g, CH);
  return (lt, Dur, t) => { D.clear(); D('azucar', 29.9 * clamp((lt - .2) / (Dur - .7)), { y: 515 }); D.fade(1465, 1513); u(t, .8); ll(t, clamp((Dur - lt) * 3)); br(t, p(lt, Dur * .5, .6)); }; };
ILL.cierre = (box, o) => { under(box); const D = lienzo(box), g = capa(box), u = vapor(g, [330, 470, 600], 790, 180), ll = lluvia(g, 40, 210, 760, 640, 1090), br = brillos(g, CH), a = at(o, /^síguenos/i) - .15;
  return (lt, Dur, t) => { D.clear();
    if (lt < a) { D('cerca', 44.9 * lt / a, { y: 520 }); D.techo(560, 700); D.fade(1500, 1590); u(t, .7, 0, 40); ll(t, 0); br(t, 0); }
    else { D('lift', 59.9 * eOut(p(lt, a, 3)), { y: 545 }); D.fade(1495, 1543); u(t, .9); ll(t, 1); br(t, 1); } }; };
SCENES.gancho = ({ s, add }) => {
  add(s.badge, 'rn', '', { instant: true });
  add(md(s.title), 'c title hk', 'top:300px;padding:0 30px', { instant: true });
  add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1560px', { instant: true });
};
SCENES.cierre = ({ s, add }) => {
  add(md(s.title), 'c title', 'top:270px;padding:0 30px;font-size:112px', { at: .05, dy: 60 });
  add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1500px', { at: ILL.sig(s), dy: 40 }).id = 'sig';
};
ILL.sig = s => { const w = s.vw.find(w => /^síguenos/i.test(w.w)); return w ? w.start - s.start - .05 : 1; };
// el último subtítulo no pisa el plato del cierre
window.ON_RENDER = t => { document.getElementById('subs').style.visibility = t >= R.scenes[R.scenes.length - 1].start - .02 ? 'hidden' : 'visible'; };
