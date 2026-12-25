// Las uvas (n30) — montaje de las secuencias 3D (3d/*.py → build/clips/<escena>/NNNN.jpg a 30 fps, o el paso propio de cada una)
// con los rótulos de siempre y unos pocos dibujos en 2D encima: destellos, vapor, cronómetro de 30 s, marcas ✗/✓.
// Se ejecuta dentro de engine.html (mk, div, p, lerp, eBack, eOut, eInOut, clamp, rnd, md, ILL, SCENES…).
const f1 = n => (+n).toFixed(1);
// en los subtítulos, las cifras van con número, igual que en los títulos («12», «30»)
R.scenes.forEach(s => (s.words || []).forEach(w => { w.w = w.w.replace(/^doce\b/i, '12').replace(/^treinta\b/i, '30'); }));

const DIR = '../n30_uvas/build/clips/';
const SEQ = window.SEQ_N = /*SEQ*/{"clip": {"n": 191, "fps": 30}, "escaldar": {"n": 104, "fps": 30}, "guardar": {"n": 74, "fps": 30}, "heroe": {"n": 99, "fps": 30}, "hielo": {"n": 78, "fps": 30}, "manos": {"n": 43, "fps": 30}, "nevera": {"n": 86, "fps": 30}, "ninos": {"n": 124, "fps": 30}, "servir": {"n": 112, "fps": 30}, "tirar": {"n": 85, "fps": 30}}/*SEQ*/;
const load = n => { const k = SEQ[n]; if (!k) return []; if (!load[n]) load[n] = [...Array(k.n)].map((_, i) => { const im = new Image(); im.src = DIR + n + '/' + String(i + 1).padStart(4, '0') + '.jpg'; return im; }); return load[n]; };
Object.keys(SEQ).forEach(load);   // todo se precarga antes del primer fotograma (el evento «load» de la página lo espera)
// lienzo que pinta el fotograma que toca de una secuencia
function video(box, up = 0, k = 1) {   // up: píxeles que se sube la imagen para que el subtítulo no pise nada; k: escala (anclada a la izquierda y a y = 1420)
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1920; c.className = 'v'; box.appendChild(c); const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; let last = null;
  return (n, t) => { const S = load(n); if (!S.length) return; const i = clamp(Math.floor(t * SEQ[n].fps + 1e-4), 0, S.length - 1), im = S[i]; if (im === last || !im.complete || !im.naturalWidth) return; last = im; const nw = im.naturalWidth, nh = im.naturalHeight, w = Math.round(1080 * k), h = Math.round(1920 * k), y0 = Math.round(1420 * (1 - k)) - (k < 1 ? 38 : up);
    if (k < 1) {   // el fondo es liso: los márgenes que quedan se rellenan estirando el borde de la imagen
      x.drawImage(im, 0, 0, nw, 3, 0, 0, w, y0 + 2); x.drawImage(im, 0, nh - 3, nw, 3, 0, y0 + h - 2, w, 1920 - y0 - h + 2); x.drawImage(im, 0, y0, w, h); x.drawImage(c, w - 4, 0, 3, 1920, w - 2, 0, 1080 - w + 2, 1920); return; }
    x.drawImage(im, 0, -up, 1080, 1920); if (up) x.drawImage(im, 0, im.naturalHeight - 4, im.naturalWidth, 4, 0, 1920 - up - 1, 1080, up + 1); };
}
const svgOver = box => { const d = div(null, null, 'position:absolute;inset:0', box); d.innerHTML = '<svg viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden"><defs><filter id="fb" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="11"/></filter></defs></svg>'; return d.firstChild; };
const vis = (e, k) => e.setAttribute('opacity', f1(clamp(k) * 100) / 100);
// destello de cuatro puntas que titila
const star = (svg, x, y, r) => { const e = mk('path', { d: `M0,${-r} Q${r * .1},${-r * .1} ${r},0 Q${r * .1},${r * .1} 0,${r} Q${-r * .1},${r * .1} ${-r},0 Q${-r * .1},${-r * .1} 0,${-r}Z`, fill: '#FFFBE6' }, svg); return (t, ph, on = 1) => { const k = Math.max(0, Math.sin(t * 2.6 + ph)) ** 3; vis(e, k * on); e.setAttribute('transform', `translate(${x},${y}) scale(${f1((.4 + .6 * k) * 100) / 100}) rotate(${f1(t * 14 + ph * 20)})`); }; };
const mark = (svg, ok) => { const g = mk('g', {}, svg); mk('circle', { r: 62, fill: ok ? '#2E8B57' : '#C8372B', stroke: '#FFF8EC', 'stroke-width': 9 }, g); mk('path', { d: ok ? 'M-27,2 L-8,22 L29,-18' : 'M-21,-21 L21,21 M21,-21 L-21,21', stroke: '#fff', 'stroke-width': 15, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' }, g); return (x, y, k) => { vis(g, k * 3); g.setAttribute('transform', `translate(${x},${y}) scale(${f1(Math.max(.01, eBack(clamp(k))) * 100) / 100})`); }; };
const at = (s, re, n = 0) => { const w = (s.words || []).filter(w => re.test(w.w))[n]; return w ? w.start - s.start : 1e9; };

SCENES.gancho = ({ s, add }) => { s.illus.scene = s; add(s.badge, 'rn', '', { instant: true }); add(md(s.title), 'c title hk', 'top:300px;padding:0 30px', { instant: true }); add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1560px', { instant: true }); };
SCENES.cierre = ({ s, add }) => { add(md(s.title), 'c title', 'top:290px;padding:0 40px;font-size:112px', { at: .05, dy: 60 }); };

// las ilustraciones se insertan detrás de los textos de su escena
const under = box => { box.parentNode.insertBefore(box, box.parentNode.firstChild); return box; };
const CUT = 1.4;   // primer corte: de las manos al vasito terminado
ILL.gancho = box => { under(box); const v = video(box), g = svgOver(box), st = [star(g, 420, 850, 46), star(g, 700, 720, 58), star(g, 300, 1080, 38), star(g, 800, 1010, 44)];
  return (lt, D, t) => { if (lt < CUT) v('manos', lt); else v('heroe', lt - CUT); st.forEach((e, i) => e(lt, i * 1.7 + 1.2, lt >= CUT ? 1 : 0)); }; };
ILL.cierre = box => { under(box); const v = video(box), g = svgOver(box), st = [star(g, 420, 850, 46), star(g, 700, 720, 58), star(g, 300, 1080, 38), star(g, 800, 1010, 44)];
  return (lt, D, t) => { v('heroe', Math.max(0, 3.22 - lt)); st.forEach((e, i) => e(lt, i * 1.7 + 1.2)); }; };
ILL.escaldar = box => { under(box); const v = video(box), g = svgOver(box), vg = mk('g', { filter: 'url(#fb)' }, g), vp = [0, 1, 2].map(() => mk('path', { fill: 'none', stroke: '#fff', 'stroke-width': 30, 'stroke-linecap': 'round' }, vg));
  // cronómetro: 30 segundos
  const c = mk('g', { transform: 'translate(540,1290)' }, g); mk('circle', { r: 104, fill: '#1B0A28', 'fill-opacity': .9, stroke: '#5A3B70', 'stroke-width': 14 }, c); const arc = mk('circle', { r: 104, fill: 'none', stroke: '#FFD45C', 'stroke-width': 14, 'stroke-linecap': 'round', transform: 'rotate(-90)', 'stroke-dasharray': 653.5 }, c);
  const tx = mk('text', { y: 22, 'text-anchor': 'middle', 'font-family': 'Inter', 'font-weight': 800, 'font-size': 84, fill: '#FFF8EC', 'letter-spacing': -3 }, c), un = mk('text', { y: 62, 'text-anchor': 'middle', 'font-family': 'Inter', 'font-weight': 800, 'font-size': 30, fill: '#FFD45C' }, c); un.textContent = 'segundos';
  return (lt, D, t) => { v('escaldar', lt); vp.forEach((e, i) => { e.setAttribute('d', steamD(360 + i * 180, 830, i, t, 210)); vis(e, .13 + .08 * Math.sin(t * 1.4 + i * 2)); });
    tx.textContent = '30'; arc.setAttribute('stroke-dashoffset', f1(653.5 * (1 - eInOut(p(lt, .4, D - 1))))); }; };
ILL.hielo = (box, o) => { under(box); const v = video(box), s = R.scenes.find(s => s.illus === o), c = at(s, /^la$/i) - .06; return (lt) => { if (lt < c) v('hielo', lt); else v('tirar', lt - c); }; };
ILL.clip = box => { under(box); const v = video(box, 0, .89); return lt => v('clip', lt); };
ILL.guardar = (box, o) => { under(box); const v = video(box), s = R.scenes.find(s => s.illus === o), c = at(s, /^nevera/i) - .1; return lt => { if (lt < c) v('guardar', lt); else v('nevera', lt - c); }; };
ILL.servir = box => { under(box); const v = video(box, 50), g = svgOver(box), st = [star(g, 560, 710, 34), star(g, 330, 1080, 40), star(g, 760, 1000, 40)]; return lt => { v('servir', lt); st.forEach((e, i) => e(lt, i * 1.9 + .6)); }; };
ILL.ninos = (box, o) => { under(box); const v = video(box), g = svgOver(box), no = mark(g, false), si = mark(g, true), s = R.scenes.find(s => s.illus === o), a = at(s, /^nunca/i), b = at(s, /^cortadas/i);
  return lt => { v('ninos', lt); no(800, 800, lt < b - .1 ? p(lt, a, .4) : 0); si(800, 800, p(lt, b + 1.2, .4)); }; };
ILL.solo = (box, o) => { under(box); const v = video(box); return () => v(o.n, o.t || 0); };
