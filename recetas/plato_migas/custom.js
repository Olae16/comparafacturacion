// Migas de pastor (plato_migas) — montaje de las secuencias 3D propias (3d/migas.cpp + 3d/secuencias.py → build/clips/<sec>/NNN.webp, con transparencia)
// sobre el fondo del tema, más vapor, relojes de 10 y 20 min y aspa en SVG. Corre dentro de engine.html.
const f1 = n => (+n).toFixed(1), f3 = n => (+n).toFixed(3);
const SEQ = { heroe: 45, mal: 40, detalle: 60, pan: 54, agua: 54, agua2: 26, reposo: 20, carne: 48, carne2: 40, remover: 66, remover2: 39, pimenton: 71, cierre: 56 }, IM = {};
Object.keys(SEQ).forEach(n => { IM[n] = [...Array(SEQ[n])].map((_, i) => { const im = new Image(); im.src = `../plato_migas/build/clips/${n}/${String(i).padStart(3, '0')}.webp`; return im; }); });
// subtítulos: las cifras, con número y unidad, igual que en títulos y píldoras
const CIF = [[['quinientos', 'gramos'], '500 g'], [['ciento', 'cincuenta', 'mililitros'], '150 ml'], [['ciento', 'cincuenta', 'gramos'], '150 g'], [['cinco', 'ajos'], '5 ajos'], [['diez', 'minutos.'], '10 minutos.'], [['veinte', 'minutos'], '20 minutos'], [['una', 'cucharadita'], '1 cucharadita']];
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
  D.calido = (k = 1) => { c.style.filter = k > .01 ? `sepia(${f3(.24 * k)}) saturate(${f3(1 + .4 * k)}) brightness(${f3(1 + .03 * k)})` : 'none'; };   // pan crudo: miga crema, no gris
  return D;
}
const capa = box => { const d = div(null, '<svg class="v" viewBox="0 0 1080 1920"><defs><filter id="fb" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="12"/></filter><radialGradient id="cal" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FF9A3C" stop-opacity=".6"/><stop offset="1" stop-color="#FF6A1C" stop-opacity="0"/></radialGradient></defs></svg>', 'position:absolute;inset:0', box); return d.firstChild; };
const vapor = (g, xs, y, h) => { const q = mk('g', { filter: 'url(#fb)' }, g), P = xs.map(() => mk('path', { fill: 'none', stroke: '#fff', 'stroke-width': 24, 'stroke-linecap': 'round' }, q)); return (t, k = 1, dx = 0, dy = 0) => { q.setAttribute('transform', `translate(${f1(dx)},${f1(dy)})`); P.forEach((e, i) => { e.setAttribute('d', steamD(xs[i], y, i, t, h)); e.setAttribute('opacity', f3(k * (.17 + .08 * Math.sin(t * 1.7 + i * 2)))); }); }; };
const marca = (g, ok, x, y) => { const q = mk('g', {}, g); mk('circle', { r: 62, fill: ok ? '#2E8B57' : '#D8402B', stroke: '#FFF6E6', 'stroke-width': 8 }, q); mk('path', { d: ok ? 'M-28,2 L-8,24 L30,-22' : 'M-22,-22 L22,22 M22,-22 L-22,22', fill: 'none', stroke: '#FFF6E6', 'stroke-width': 15, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, q); return k => { q.setAttribute('opacity', k > 0 ? 1 : 0); q.setAttribute('transform', `translate(${x},${y}) scale(${f3(Math.max(.01, eBack(k)))})`); }; };

// reloj de cuenta: el aro se llena mientras pasa el tiempo; la cifra es la del rótulo y la voz
const reloj = (g, n, x, y) => { const c = mk('g', {}, g); mk('circle', { r: 104, fill: '#12352B', stroke: '#3B6E5E', 'stroke-width': 16 }, c); const a = mk('circle', { r: 104, fill: 'none', stroke: '#FFC45E', 'stroke-width': 16, 'stroke-linecap': 'round', transform: 'rotate(-90)', 'stroke-dasharray': 653.5 }, c);
  const T = (y, s, f, tx) => { const e = mk('text', { y, 'text-anchor': 'middle', 'font-family': 'Inter', 'font-weight': 800, 'font-size': s, fill: f }, c); e.textContent = tx; }; T(22, 86, '#FFF6E6', n); T(60, 32, '#FFC45E', 'min');
  return (k, q) => { c.setAttribute('opacity', k > 0 ? 1 : 0); c.setAttribute('transform', `translate(${x},${y}) scale(${f3(Math.max(.01, eBack(clamp(k))))})`); a.setAttribute('stroke-dashoffset', f1(653.5 * (1 - clamp(q)))); }; };
const paso = y => ({ y });
// imagen de paso: 1080 × 841 desde y; difuminada arriba (lo que cae entra suave) y abajo (sombra)
const plano = (D, n, i, y = 635, techo = 0) => { D.clear(); D(n, i, { y }); D.fade(y + 775, y + 838); if (techo) D.techo(y, y + techo); };
const cerca = (D, n, i, y = 635) => { D.clear(); D(n, i, { y }); D.techo(y, y + 120); D.fade(y + 700, y + 838); };

// arranque: la cuchara, ya cargada, sube y las migas saltan; corte al primer plano (la cámara solo gira). Sin acercamiento de cámara.
const CUT = 1.45;
ILL.gancho = (box, o) => { under(box); const D = lienzo(box), u = vapor(capa(box), [300, 470, 640], 860, 210);
  return (lt, Dur, t) => { D.clear();
    if (lt < CUT) { D('heroe', 30 * lt, { y: 520 }); D.fade(1450, 1518); u(t + .4, 1); }
    else { D('detalle', 20 * (lt - CUT), { y: 535 }); D.techo(536, 575); D.fade(1430, 1556); u(t, .9); } }; };
ILL.mal = (box, o) => { under(box); const D = lienzo(box), no = marca(capa(box), false, 190, 770);
  return lt => { plano(D, 'mal', 13 * lt, 635, 60); no(p(lt, at(o, /^pasado/i), .35)); }; };
ILL.pan = (box, o) => { under(box); const D = lienzo(box); D.calido(); return lt => plano(D, 'pan', 15 * lt, 640, 110); };
ILL.agua = (box, o) => { under(box); const D = lienzo(box), c = at(o, /^húmedo/i) - .1; D.calido(); return lt => lt < c ? plano(D, 'agua', 12 * lt, 650, 110) : cerca(D, 'agua2', 13 * (lt - c), 650); };
ILL.reposo = (box, o) => { under(box); const D = lienzo(box), r = reloj(capa(box), '10', 540, 985), a = at(o, /^diez/i) - .15; return (lt, Dur) => { plano(D, 'reposo', 21 * lt, 640, 110); r(p(lt, a, .35), eInOut(p(lt, a + .1, Dur - a - .35))); }; };
ILL.carne = (box, o) => { under(box); const D = lienzo(box), u = vapor(capa(box), [400, 540, 680], 860, 170), c = at(o, /^ciento/i) - .05;
  return (lt, Dur, t) => { if (lt < c) plano(D, 'carne', 8.1 * lt, 660); else cerca(D, 'carne2', 10 * (lt - c), 660); u(t, .8); }; };
ILL.remover = (box, o) => { under(box); const D = lienzo(box), g = capa(box), u = vapor(g, [360, 540, 720], 840, 160), r = reloj(g, '20', 890, 1285), c = at(o, /^así/i) - .05, a = at(o, /^veinte/i) - .1;
  return (lt, Dur, t) => { D.calido(1 - clamp(lt / c)); if (lt < c) plano(D, 'remover', 12 * lt, 640, 60); else cerca(D, 'remover2', 12 * (lt - c), 640); u(t, .8); r(p(lt, a, .35), eInOut(p(lt, a + .2, Dur - a - .7))); }; };
ILL.pimenton = (box, o) => { under(box); const D = lienzo(box), u = vapor(capa(box), [360, 540, 720], 860, 160); return (lt, Dur, t) => { plano(D, 'pimenton', 12 * lt, 640, 110); u(t, .7); }; };
ILL.cierre = (box, o) => { under(box); const D = lienzo(box), u = vapor(capa(box), [300, 470, 640], 860, 210); return (lt, Dur, t) => { D.clear(); D('cierre', 12 * lt, { y: 520 }); D.techo(520, 600); D.fade(1450, 1518); u(t, 1); }; };
SCENES.gancho = ({ s, add }) => {
  add(md(s.title), 'c title hk', 'top:270px;padding:0 30px', { instant: true });
  add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1560px', { instant: true });
};
SCENES.cierre = ({ s, add }) => { add(md(s.title), 'c title', 'top:270px;padding:0 30px;font-size:112px', { at: .05, dy: 50 }); };
// el gancho y el cierre van sin subtítulos: nada pisa el plato
window.ON_RENDER = t => { document.getElementById('subs').style.visibility = t >= R.scenes[R.scenes.length - 1].start - .02 ? 'hidden' : 'visible'; };
