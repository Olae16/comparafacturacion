// Espinacas a la crema gratinadas (n01) — montaje de las secuencias 3D propias (3d/espinacas.cpp + 3d/secuencias.py → build/clips/<sec>/NNN.webp, con
// transparencia) sobre el fondo del tema, más vapor, horno, reloj y marcas en SVG. Corre dentro de engine.html.
const f1 = n => (+n).toFixed(1), f3 = n => (+n).toFixed(3);
const SEQ = { lift: 48, plato: 18, hueco: 18, mal: 20, capas: 3, horno: 3, rompe: 16, sarten: 28, colador: 24, leche: 30, roux: 30 }, IM = {};
Object.keys(SEQ).forEach(n => { IM[n] = [...Array(SEQ[n])].map((_, i) => { const im = new Image(); im.src = `../n01_espinacas_crema/build/clips/${n}/${String(i).padStart(3, '0')}.webp`; return im; }); });
// subtítulos: las cifras, con número y unidad, igual que en títulos y píldoras
const CIF = [[['un', 'kilo'], '1 kilo'], [['cinco', 'minutos'], '5 minutos'], [['cinco', 'minutos,'], '5 minutos,'], [['cincuenta', 'gramos'], '50 g'], [['quinientos', 'mililitros'], '500 ml']];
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

// arranque: la cuchara, ya cargada, sigue subiendo; corte a la ración servida, corte al hueco de cerca y vuelta a la cuchara. Sin zoom de cámara.
ILL.gancho = (box, o) => {
  under(box); const D = lienzo(box), u = vapor(capa(box), [330, 470, 600], 760, 170), c1 = .95, c2 = 1.95, c3 = at(o, /^y$/i) - .02;
  return (lt, Dur, t) => { D.clear();
    if (lt < c1) { D('lift', 14 + 32.9 * lt / c1, { y: 545 }); D.fade(1495, 1543); u(t, 1); }
    else if (lt < c2) { D('plato', 17 * (lt - c1) / (c2 - c1), { y: 620, mez: 1 }); D.fade(1465, 1518); u(t, .9, 60, 40); }
    else if (lt < c3) { D('hueco', 17 * (lt - c2) / (c3 - c2), { y: 545, mez: 1 }); D.fade(1503, 1543); u(t, .9, 60, 0); }
    else { D('lift', 10 + 37.9 * eInOut(clamp((lt - c3) / (Dur - c3))), { y: 545 }); D.fade(1495, 1543); u(t, 1); }
  };
};
const paso = (_, y) => ({ y });
ILL.mal = (box, o) => { under(box); const D = lienzo(box), g = capa(box), a = at(o, /^sueltan/i) - .55, no = marca(g, false, 905, 760);
  return (lt, Dur) => { D.clear(); D('mal', (lt - a) * 9, paso(0, 600)); D.fade(1375, 1438); no(p(lt, at(o, /^aguada/i) - .1, .35)); }; };
ILL.sarten = (box, o) => { under(box); const D = lienzo(box), u = vapor(capa(box), [400, 540, 680], 850, 170), a = at(o, /^muchísimo/i) + .1, b = at(o, /^queda/i) + .3;
  return (lt, Dur, t) => { D.clear(); D('sarten', lt < a ? Math.min(3, lt * 1.6) : 3 + 24.9 * p(lt, a, b - a), paso(0, 640)); D.fade(1415, 1478); u(t, .5 + .7 * p(lt, a, 1)); }; };
ILL.colador = (box, o) => { under(box); const D = lienzo(box);
  return lt => { D.clear(); D('colador', (lt * 10) % 24, paso(0, 565)); D.fade(1460, 1523); }; };
ILL.roux = (box, o) => { under(box); const D = lienzo(box), u = vapor(capa(box), [430, 560, 690], 860, 170), a = at(o, /^mantequilla/i) - .2;
  return (lt, Dur, t) => { D.clear(); D('roux', lt < a ? 0 : (lt - a) * 29.9 / (Dur - a), paso(0, 640)); D.fade(1415, 1478); u(t, p(lt, a, 1) * .9); }; };
ILL.leche = (box, o) => { under(box); const D = lienzo(box);
  return (lt, Dur) => { D.clear(); D('leche', lt * 29.9 / Dur, paso(0, 600)); D.fade(1375, 1438); D.techo(602, 690); }; };
ILL.montaje = (box, o) => { under(box); const D = lienzo(box), c = at(o, /^cubre/i) - .05;
  return (lt, Dur) => { D.clear(); const z = { y: 650, s: lerp(.95, 1, lt / Dur), cx: 540, cy: 1050 }; D('capas', 0, z); D('capas', 1, { ...z, w: eInOut(p(lt, c, 1.1)) }); D.fade(1395, 1430); }; };
ILL.horno = (box, o) => {
  under(box); const g0 = capa(box), D = lienzo(box), g1 = capa(box), c = .25;
  const h = mk('g', {}, g0); mk('rect', { x: 40, y: 662, width: 1000, height: 742, rx: 46, fill: '#0A1517', stroke: '#C9BDB6', 'stroke-width': 10 }, h); mk('rect', { x: 66, y: 688, width: 948, height: 690, rx: 28, fill: '#1D1412' }, h);
  const luz = mk('ellipse', { cx: 540, cy: 800, rx: 470, ry: 330, fill: 'url(#cal)' }, h); const res = [0, 1, 2].map(i => mk('path', { d: `M130,${718 + i * 24} H950`, stroke: '#FF6A2A', 'stroke-width': 12, 'stroke-linecap': 'round' }, h));
  for (let i = 0; i < 3; i++) mk('path', { d: `M72,${1180 + i * 70} H1008`, stroke: '#6B5A52', 'stroke-width': 7 }, h);
  const brillo = mk('ellipse', { cx: 540, cy: 960, rx: 430, ry: 210, fill: 'url(#cal)' }, g1);
  return (lt, Dur, t) => { D.clear(); const z = { y: 680, s: .82, cx: 540, cy: 1090 };
    D('capas', 1, z); const q = clamp((lt - .75) / (Dur - 1.45)) * 4; for (let i = 1; i < 4; i++) D('horno', i - 1, { ...z, a: clamp(q - i + 1) }); D('capas', 2, { ...z, a: clamp(q - 3) }); D.fade(1340, 1380); D.lados(98, 160);
    luz.setAttribute('opacity', f3(.75 + .2 * Math.sin(t * 3))); res.forEach((e, i) => e.setAttribute('stroke', hexMix('#FF5A1E', '#FFB04A', .5 + .5 * Math.sin(t * 4 + i)))); brillo.setAttribute('opacity', f3(.16 + .06 * Math.sin(t * 3))); };
};
ILL.cierre = (box, o) => { under(box); const D = lienzo(box), u = vapor(capa(box), [330, 470, 600], 760, 180), a = at(o, /^ahí/i) + .1;
  return (lt, Dur, t) => { D.clear(); const z = { y: 545 };
    if (lt < a) D('rompe', lt / a * 15.9, z); else D('lift', 47.9 * eInOut(p(lt, a, 3.6)), z); D.fade(1495, 1543); u(t, .4 + .7 * p(lt, .6, .8)); }; };
SCENES.gancho = ({ s, add }) => {
  add(s.badge, 'rn', '', { instant: true });
  add(md(s.title), 'c title hk', 'top:300px;padding:0 30px', { instant: true });
  add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1560px', { instant: true });
};
SCENES.cierre = ({ s, add }) => { add(md(s.title), 'c title', 'top:270px;padding:0 30px;font-size:104px', { at: .05, dy: 60 }); };
