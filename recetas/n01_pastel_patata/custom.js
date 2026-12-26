// Pastel de patata gratinado (n01) — montaje de las secuencias 3D propias (3d/pastel.cpp + 3d/secuencias.py → build/clips/<sec>/NNN.webp, con
// transparencia) sobre el fondo del tema, más vapor, horno, reloj y marcas en SVG. Corre dentro de engine.html.
const f1 = n => (+n).toFixed(1), f3 = n => (+n).toFixed(3);
const SEQ = { porcion: 48, fuente: 2, fuente_llena: 1, corte: 30, plato: 40, macro: 1, mal: 45, capas: 4, horno: 5, reposo: 1, patatas: 1, pure: 48, sofrito: 87, reducir: 67 }, IM = {};
Object.keys(SEQ).forEach(n => { IM[n] = [...Array(SEQ[n])].map((_, i) => { const im = new Image(); im.src = `../n01_pastel_patata/build/clips/${n}/${String(i).padStart(3, '0')}.webp`; return im; }); });
// subtítulos: las cifras, con número y unidad, igual que en títulos y píldoras
const CIF = [[['quinientos', 'gramos'], '500 g'], [['cien', 'gramos'], '100 g'], [['quince', 'minutos'], '15 minutos'], [['un', 'kilo'], '1 kilo'], [['doscientos', 'grados,'], '200 °C,'], [['veinte', 'minutos,'], '20 minutos,'], [['diez', 'minutos'], '10 minutos']];
R.scenes.forEach(s => { s.vw = s.words || []; const o = []; for (let i = 0; i < s.vw.length;) { const c = CIF.find(([k]) => k.every((x, j) => s.vw[i + j] && s.vw[i + j].w.toLowerCase() === x)); if (c) { o.push({ w: c[1].replace(' ', '\u00a0'), start: s.vw[i].start, end: s.vw[i + c[0].length - 1].end }); i += c[0].length; } else o.push(s.vw[i++]); } s.words = o; if (s.illus) s.illus.scene = s; });
const at = (o, re, n = 0) => { const s = o.scene, w = s.vw.filter(w => re.test(w.w))[n]; return w ? w.start - s.start : 1e9; };
const HX = -80;   // las imágenes de la fuente miden 1240 de ancho: 80 px de margen a cada lado
const under = box => box.parentNode.insertBefore(box, box.parentNode.firstChild);   // la imagen, detrás de los textos
// lienzo de escena: D(nombre, i, {x,y: esquina en página; s: escala; cx,cy: punto fijo del acercamiento; a: opacidad; w: barrido 0–1})
function lienzo(box) {
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1920; c.className = 'v'; box.appendChild(c); const x = c.getContext('2d'); x.imageSmoothingQuality = 'high';
  const o2 = document.createElement('canvas'), y2 = o2.getContext('2d');
  const D = (n, i, { x: px = 0, y: py = 655, s = 1, cx = 540, cy = 1060, a = 1, w = 1, dx = 0, dy = 0 } = {}) => {
    const im = IM[n][clamp(Math.floor(i + 1e-3), 0, IM[n].length - 1)]; if (!im.naturalWidth || a <= 0 || w <= 0) return; let src = im;
    if (w < 1) { const W = o2.width = im.naturalWidth, H = o2.height = im.naturalHeight; y2.drawImage(im, 0, 0); y2.globalCompositeOperation = 'destination-in'; const e = lerp(-180, W + 180, w), g = y2.createLinearGradient(e - 90, 0, e + 90, 70); g.addColorStop(0, '#000'); g.addColorStop(1, 'rgba(0,0,0,0)'); y2.fillStyle = g; y2.fillRect(0, 0, W, H); y2.globalCompositeOperation = 'source-over'; src = o2; }
    x.globalAlpha = a; x.setTransform(s, 0, 0, s, cx * (1 - s) + dx, cy * (1 - s) + dy); x.drawImage(src, px, py); x.globalAlpha = 1;
  };
  D.clear = () => { x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, 1080, 1920); };
  // difumina el pie de la sombra para que no se vea el corte de la imagen
  D.fade = (a, b) => { x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'destination-in'; const g = x.createLinearGradient(0, a, 0, b); g.addColorStop(0, '#000'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 1080, 1920); x.globalCompositeOperation = 'source-over'; };
  return D;
}
const capa = box => { const d = div(null, '<svg class="v" viewBox="0 0 1080 1920"><defs><filter id="fb" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="12"/></filter><radialGradient id="cal" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FF9A3C" stop-opacity=".6"/><stop offset="1" stop-color="#FF6A1C" stop-opacity="0"/></radialGradient></defs></svg>', 'position:absolute;inset:0', box); return d.firstChild; };
const vapor = (g, xs, y, h) => { const q = mk('g', { filter: 'url(#fb)' }, g), P = xs.map(() => mk('path', { fill: 'none', stroke: '#fff', 'stroke-width': 24, 'stroke-linecap': 'round' }, q)); return (t, k = 1, dx = 0, dy = 0) => { q.setAttribute('transform', `translate(${f1(dx)},${f1(dy)})`); P.forEach((e, i) => { e.setAttribute('d', steamD(xs[i], y, i, t, h)); e.setAttribute('opacity', f3(k * (.17 + .08 * Math.sin(t * 1.7 + i * 2)))); }); }; };
const marca = (g, ok, x, y) => { const q = mk('g', {}, g); mk('circle', { r: 62, fill: ok ? '#2E8B57' : '#D8402B', stroke: '#FFF6E6', 'stroke-width': 8 }, q); mk('path', { d: ok ? 'M-28,2 L-8,24 L30,-22' : 'M-22,-22 L22,22 M22,-22 L-22,22', fill: 'none', stroke: '#FFF6E6', 'stroke-width': 15, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, q); return k => { q.setAttribute('opacity', k > 0 ? 1 : 0); q.setAttribute('transform', `translate(${x},${y}) scale(${f3(Math.max(.01, eBack(k)))})`); }; };

// la fuente y la porción que se levanta (u: 0 abajo → 1 arriba)
const levanta = (D, u, z) => { D('fuente', 0, z); D('fuente', 1, { ...z, a: u }); D('porcion', u * 47, z); };
ILL.gancho = (box, o) => {
  under(box); const D = lienzo(box), u = vapor(capa(box), [560, 700, 830], 800, 160), c1 = at(o, /^con$/i) - .02, c2 = at(o, /^y$/i) - .02;
  return (lt, Dur, t) => { D.clear();
    if (lt < c1) { const k = lt / c1, v = lerp(.34, 1, eInOut(clamp(.12 + .88 * k)));  levanta(D, v, { x: HX, y: 520, s: lerp(.93, 1.05, eInOut(clamp(.1 + .9 * k))), cx: 600, cy: 1010 }); D.fade(1440, 1480); u(t, 1, 0, lerp(30, -60, v)); }
    else if (lt < c2) { D('plato', (lt - c1) * 30, { y: 570, s: lerp(.92, .97, (lt - c1) / (c2 - c1)), cy: 1050 }); D.fade(1478, 1524); u(t, .9, -60, 0); }
    else { D('macro', 0, { x: -110, y: 470, s: lerp(.835, .87, eOut(p(lt, c2, 1.5))), cx: 540, cy: 1000 }); D.fade(1600, 1740); u(t, .9, -60, -20); }
  };
};
ILL.mal = (box, o) => {
  under(box); const D = lienzo(box), g = capa(box), a = at(o, /^cortarlo/i) - .15, b = at(o, /^jugoso/i) - .05, c = at(o, /^con$/i) - .05, no = marca(g, false, 900, 750), si = marca(g, true, 930, 655), no2 = marca(g, false, 900, 750);
  return (lt, Dur) => { D.clear(); const bien = lt >= b && lt < c;
    if (bien) D('macro', 0, { x: -110, y: 385, s: lerp(.84, .87, (lt - b) / (c - b)), cx: 540, cy: 920 }); else D('mal', (lt - a) * 30, { y: 640, s: lt < c ? lerp(1, 1.04, lt / b) : lerp(1.10, 1.16, (lt - c) / (Dur - c)), cx: 500, cy: 1080 });
    if (bien) D.fade(1580, 1700); else D.fade(1395, 1430); no(bien || lt >= c ? 0 : p(lt, at(o, /^deshace/i), .35)); si(bien ? p(lt, b + .25, .35) : 0); no2(lt >= c ? p(lt, c + .3, .35) : 0); };
};
const seq = (n, v, fn) => (box, o) => { under(box); const D = lienzo(box), u = vapor(capa(box), [400, 540, 680], 850, 170); return (lt, Dur, t) => { D.clear(); D(n, lt * 12, { y: 655, s: lerp(1, 1.04, lt / Dur) }); D.fade(1385, 1425); u(t, v(lt)); }; };
ILL.sofrito = seq('sofrito', lt => .8);
ILL.reducir = seq('reducir', lt => 1.3);
ILL.pure = (box, o) => { under(box); const D = lienzo(box), u = vapor(capa(box), [430, 560, 690], 860, 170), c = at(o, /^mantequilla/i) - .15;
  return (lt, Dur, t) => { D.clear(); const z = { y: 672, s: lerp(.95, .98, lt / Dur) }, k = p(lt, c, .22); if (k < 1) D('patatas', 0, z); D('pure', (lt - c) * 12, { ...z, a: k }); D.fade(1370, 1410); u(t, 1); }; };
ILL.montaje = (box, o) => { under(box); const D = lienzo(box), T = [at(o, /^capa/i) - .1, at(o, /^carne/i) - .1, at(o, /^otra/i) - .05];
  return (lt, Dur) => { D.clear(); const z = { x: HX, y: 655, s: lerp(.93, .97, lt / Dur) }; D('capas', 0, z); T.forEach((c, i) => D('capas', i + 1, { ...z, w: eInOut(p(lt, c, .75)) })); D.fade(1356, 1388); }; };
ILL.horno = (box, o) => {
  under(box); const g0 = capa(box), D = lienzo(box), g1 = capa(box), c = at(o, /^horno/i) - .1;
  const h = mk('g', {}, g0); mk('rect', { x: 40, y: 662, width: 1000, height: 756, rx: 46, fill: '#1B0B10', stroke: '#C9BDB6', 'stroke-width': 10 }, h); mk('rect', { x: 66, y: 688, width: 948, height: 704, rx: 28, fill: '#2B1218' }, h);
  const luz = mk('ellipse', { cx: 540, cy: 860, rx: 470, ry: 330, fill: 'url(#cal)' }, h); const res = [0, 1].map(i => mk('path', { d: `M130,${718 + i * 26} H950`, stroke: '#FF6A2A', 'stroke-width': 11, 'stroke-linecap': 'round' }, h));
  for (let i = 0; i < 3; i++) mk('path', { d: `M72,${1180 + i * 74} H1008`, stroke: '#6B565A', 'stroke-width': 7 }, h);
  const brillo = mk('ellipse', { cx: 540, cy: 980, rx: 430, ry: 210, fill: 'url(#cal)' }, g1);
  return (lt, Dur, t) => { D.clear(); const k = p(lt, c, .3), z = { x: HX, y: 655, s: lerp(.95, .82, eInOut(p(lt, c - .1, .5))), cy: 1090 };
    D('capas', 3, z); D('horno', 0, { ...z, w: eInOut(p(lt, .08, .75)) });
    const q = clamp((lt - c - .5) / (Dur - c - 1.1)) * 4; for (let i = 1; i < 5; i++) D('horno', i, { ...z, a: clamp(q - i + 1) }); D.fade(1090 + 325 * z.s - 34, 1090 + 325 * z.s - 2);
    h.setAttribute('opacity', f3(k)); luz.setAttribute('opacity', f3(.75 + .2 * Math.sin(t * 3))); res.forEach((e, i) => e.setAttribute('stroke', hexMix('#FF5A1E', '#FFB04A', .5 + .5 * Math.sin(t * 4 + i)))); brillo.setAttribute('opacity', f3(k * (.16 + .06 * Math.sin(t * 3)))); };
};
ILL.reposo = (box, o) => {
  under(box); const D = lienzo(box), g = capa(box), u = vapor(g, [380, 540, 700], 880, 190), c = at(o, /^diez/i) - .1, q = mk('g', {}, g);
  mk('circle', { r: 108, fill: '#FFF6E6', stroke: '#3A0F22', 'stroke-width': 12 }, q); const sec = mk('path', { fill: '#FFC45E' }, q); for (let i = 0; i < 12; i++) mk('path', { d: 'M0,-94 V-80', stroke: '#3A0F22', 'stroke-width': i % 3 ? 5 : 9, 'stroke-linecap': 'round', transform: `rotate(${i * 30})` }, q);
  const m = mk('path', { d: 'M0,10 V-72', stroke: '#C2371F', 'stroke-width': 10, 'stroke-linecap': 'round' }, q); mk('circle', { r: 11, fill: '#3A0F22' }, q);
  return (lt, Dur, t) => { D.clear(); D('reposo', 0, { x: HX, y: 690, s: lerp(.92, .96, lt / Dur) }); D.fade(1388, 1417); u(t, 1.2);
    const k = p(lt, c - .15, .35), a = 60 * eInOut(p(lt, c + .1, Dur - c - .7)), r = a * Math.PI / 180;   // 10 minutos = 60° de esfera
    q.setAttribute('opacity', k > 0 ? 1 : 0); q.setAttribute('transform', `translate(900,690) scale(${f3(Math.max(.01, eBack(k)))})`); m.setAttribute('transform', `rotate(${f1(a)})`); sec.setAttribute('d', `M0,0 V-76 A76,76 0 0 1 ${f1(76 * Math.sin(r))},${f1(-76 * Math.cos(r))} Z`); };
};
ILL.cierre = (box, o) => {
  under(box); const D = lienzo(box), u = vapor(capa(box), [560, 700, 830], 780, 180), a = at(o, /^corta/i) - .35, b = at(o, /^levanta/i) - .02;
  return (lt, Dur, t) => { D.clear(); const z = { x: HX, y: 470, s: lerp(.92, 1.0, eInOut(p(lt, 0, Dur))), cx: 600, cy: 1010 };
    if (lt < a) D('fuente_llena', 0, z); else if (lt < b) D('corte', (lt - a) / (b - a) * 29.9, z); else levanta(D, eInOut(p(lt, b - .25, 2.3)), z);
    D.fade(1395, 1428); u(t, lt < b ? .7 : 1, 0, lt < b ? 60 : 0); };
};
SCENES.gancho = ({ s, add }) => {
  add(s.badge, 'rn', '', { instant: true });
  add(md(s.title), 'c title hk', 'top:300px;padding:0 30px', { instant: true });
  add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1560px', { instant: true });
};
SCENES.cierre = ({ s, add }) => { add(md(s.title), 'c title', 'top:290px;padding:0 40px;font-size:118px', { at: .05, dy: 60 }); };
