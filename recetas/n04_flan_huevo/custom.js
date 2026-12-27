// Flan de huevo (n04) — montaje de las secuencias 3D propias (3d/flan.cpp + 3d/secuencias.py → build/clips/<sec>/NNN.webp, con transparencia)
// sobre el fondo del tema, más destellos, horno, nevera y reloj en SVG. Corre dentro de engine.html.
const f1 = n => (+n).toFixed(1), f3 = n => (+n).toFixed(3);
const SEQ = { lift: 119, torre: 24, cerca: 45, mal: 24, cazo: 40, molde: 24, huevos: 30, mez: 45, bano: 40, hierve: 36, calma: 36, frio: 1, cuchi: 47, alza: 107 }, IM = {};
Object.keys(SEQ).forEach(n => { IM[n] = [...Array(SEQ[n])].map((_, i) => { const im = new Image(); im.src = `../n04_flan_huevo/build/clips/${n}/${String(i).padStart(3, '0')}.webp`; return im; }); });
// subtítulos: las cifras, con número y unidad, igual que en títulos y píldoras
const CIF = [[['medio', 'litro'], '½ litro'], [['cien', 'gramos'], '100 g'], [['cuatro', 'huevos'], '4 huevos'], [['cuatro', 'horas'], '4 horas'], [['ciento', 'sesenta', 'grados'], '160 °C'], [['cincuenta', 'minutos'], '50 min']];
R.scenes.forEach(s => { s.vw = s.words || []; const o = []; for (let i = 0; i < s.vw.length;) { const c = CIF.find(([k]) => k.every((x, j) => s.vw[i + j] && s.vw[i + j].w.toLowerCase().replace(/[.,:;]/g, '') === x)); if (c) { o.push({ w: c[1].replace(' ', '\u00a0') + (s.vw[i + c[0].length - 1].w.match(/[.,:;]$/) || [''])[0], start: s.vw[i].start, end: s.vw[i + c[0].length - 1].end }); i += c[0].length; } else o.push(s.vw[i++]); } s.words = o; if (s.illus) s.illus.scene = s; });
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

// destellos en el caramelo
const brillos = (g, pts) => { const P = pts.map(([x, y, r]) => [mk('path', { d: 'M0,-1 Q.08,-.08 1,0 Q.08,.08 0,1 Q-.08,.08 -1,0 Q-.08,-.08 0,-1Z', fill: '#fff' }, g), x, y, r]); return (t, k = 1) => P.forEach(([e, x, y, r], i) => { const b = Math.pow(Math.max(0, Math.sin(t * 3.1 + i * 1.9)), 3); e.setAttribute('transform', `translate(${x},${y}) scale(${f1(Math.max(.1, r * b))})`); e.setAttribute('opacity', f3(k * b)); }); };
const CH = [[352, 1002, 30], [330, 1290, 24], [792, 912, 24]];
const eOut = q => 1 - (1 - q) * (1 - q), paso = y => ({ y });
// arranque: la cuchara sube con el bocado, el flan tiembla y el caramelo baja; corte al flan partido, corte al interior de cerca y vuelta a la cuchara. Sin zoom de cámara.
ILL.gancho = (box, o) => {
  under(box); const D = lienzo(box), g = capa(box), br = brillos(g, CH), c1 = .95, c2 = 1.95, c3 = at(o, /^solo/i) - .1;
  return (lt, Dur, t) => { D.clear(); let b = 0;
    if (lt < c1) { D('lift', 42 + 52 * lt / c1, { y: 545 }); D.fade(1480, 1543); b = 1; }
    else if (lt < c2) { D('torre', 23.9 * (lt - c1) / (c2 - c1), { y: 545 }); D.fade(1465, 1540); }
    else if (lt < c3) { D('cerca', 40 * (lt - c2) / Math.max(.8, c3 - c2), { y: 488 }); D.techo(515, 650); D.fade(1455, 1545); }
    else { D('lift', 44 + 74 * clamp((lt - c3) / (Dur - c3)), { y: 545 }); D.fade(1480, 1543); b = 1; }
    br(t + .35, b); };
};
ILL.mal = (box, o) => { under(box); const D = lienzo(box), g = capa(box), no = marca(g, false, 890, 720);
  return (lt, Dur) => { D.clear(); D('mal', 22.9 * clamp(lt / Dur), { y: 632, mez: 1 }); D.fade(1412, 1470); no(p(lt, at(o, /^salen/i) - .1, .35)); }; };
ILL.caramelo = (box, o) => { under(box); const D = lienzo(box), u = vapor(capa(box), [430, 560, 690], 850, 160), a = at(o, /^molde/i) - .45;
  return (lt, Dur, t) => { D.clear(); if (lt < a) { D('cazo', 39 * clamp(lt / (a - .1)), { y: 640, mez: 1 }); D.fade(1415, 1478); } else { D('molde', 22.9 * clamp((lt - a) / (Dur - a)), { y: 640, mez: 1 }); D.techo(642, 760); D.fade(1415, 1478); } u(t, lt < a ? p(lt, 1.5, 2) * .8 : 0); }; };
ILL.mezcla = (box, o) => { under(box); const D = lienzo(box), a = at(o, /^medio/i) - .25;
  return (lt, Dur) => { D.clear(); if (lt < a) D('huevos', 29 * clamp(lt / a), { y: 650, mez: 1 }); else D('mez', 43.9 * clamp((lt - a) / (Dur - a)), { y: 650, mez: 1 }); D.techo(652, 750); D.fade(1415, 1488); }; };
// horno: cavidad oscura con las resistencias encendidas; la fuente va dentro
const horno = g => { const h = mk('g', {}, g); mk('rect', { x: 40, y: 655, width: 1000, height: 755, rx: 48, fill: '#CFC8D6', stroke: '#F4F0F8', 'stroke-width': 10 }, h); mk('rect', { x: 76, y: 691, width: 928, height: 683, rx: 30, fill: '#2A1712' }, h);
  const c = mk('ellipse', { cx: 540, cy: 1000, rx: 440, ry: 330, fill: 'url(#cal)' }, h), R1 = [722, 1350].map(y => mk('rect', { x: 130, y, width: 820, height: 13, rx: 6, fill: '#FF7A2A' }, h)); for (let i = 0; i < 13; i++) mk('rect', { x: 100 + i * 72, y: 1306, width: 9, height: 32, fill: '#8C8078' }, h); mk('rect', { x: 80, y: 1300, width: 920, height: 12, fill: '#B9AFA8' }, h);
  return (t, k) => { h.setAttribute('opacity', k); c.setAttribute('opacity', f3(.75 + .15 * Math.sin(t * 2.2))); R1.forEach((e, i) => e.setAttribute('opacity', f3(.85 + .15 * Math.sin(t * 3 + i)))); }; };
const dentro = (D, n, i) => { D(n, i, { y: 640, s: .86, cx: 540, cy: 1130, mez: 1 }); D.lados(80, 112); D.fade(1330, 1372); };
ILL.bano = (box, o) => { under(box); const hh = horno(capa(box)), D = lienzo(box), a = at(o, /^horno/i) - .15;
  return (lt, Dur, t) => { D.clear(); hh(t, lt >= a ? 1 : 0); if (lt < a) { D('bano', 38.9 * clamp(lt / a), { y: 622, mez: 1 }); D.techo(645, 740); D.fade(1412, 1460); } else dentro(D, 'calma', ((lt - a) * 10) % 35); }; };
ILL.truco = (box, o) => { under(box); const hh = horno(capa(box)), D = lienzo(box), g = capa(box), no = marca(g, false, 900, 795), si = marca(g, true, 900, 795), a = at(o, /^con/i) - .1;
  return (lt, Dur, t) => { D.clear(); hh(t, 1); if (lt < a) dentro(D, 'hierve', 34.9 * clamp(lt / a)); else dentro(D, 'calma', ((lt - a) * 11) % 35); no(lt < a ? p(lt, .35, .35) : 0); si(p(lt, a + .15, .35)); }; };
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
  return (lt, Dur, t) => { D.clear(); D('frio', 0, { y: 800, s: .62, cx: 540, cy: 1180 }); D.fade(1326, 1331); D.lados(206, 300);
    const q = eInOut(clamp((lt - .3) / (Dur - 1))), A = q * 120, a = A * Math.PI / 180; c.setAttribute('transform', `rotate(${f1(A)})`); m.setAttribute('transform', `rotate(${f1(q * 1440)})`); s.setAttribute('d', `M0,0 V-60 A60,60 0 0 1 ${f1(60 * Math.sin(a))},${f1(-60 * Math.cos(a))} Z`);
    N.forEach((e, i) => { const u = (t * .22 + i * .27) % 1; e.setAttribute('cx', f1(250 + i * 190 + 40 * Math.sin(t + i))); e.setAttribute('cy', f1(1010 + 210 * u)); e.setAttribute('opacity', f3(.30 * Math.sin(Math.PI * u))); }); };
};
ILL.alza = (box, o) => { under(box); const D = lienzo(box), g = capa(box), br = brillos(g, [[430, 1010, 24], [700, 1240, 20]]), a = at(o, /^dale/i) - .15;
  return (lt, Dur, t) => { D.clear(); if (lt < a) { D('cuchi', 46.9 * clamp(lt / a), { y: 640 }); D.techo(642, 740); D.fade(1415, 1478); } else { D('alza', 106.9 * clamp((lt - a) / (Dur - a - .1)), { y: 602 }); D.techo(604, 730); D.fade(1378, 1440); } br(t, p(lt, a + 1.6, .5)); }; };
ILL.cierre = (box, o) => { under(box); const D = lienzo(box), g = capa(box), br = brillos(g, CH), a = at(o, /^temblando/i) - .2;
  return (lt, Dur, t) => { D.clear(); if (lt < a) { D('cerca', 43.9 * clamp(lt / a), { y: 488 }); D.techo(515, 650); D.fade(1455, 1545); br(t, 0); } else { D('lift', 20 + 98 * clamp((lt - a) / Math.max(2.6, Dur - a)), { y: 545 }); D.fade(1480, 1543); br(t, 1); } }; };
SCENES.gancho = ({ s, add }) => {
  add(s.badge, 'rn', '', { instant: true });
  add(md(s.title), 'c title hk', 'top:300px;padding:0 30px', { instant: true });
  add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1560px', { instant: true });
};
SCENES.cierre = ({ s, add }) => {
  add(md(s.title), 'c title', 'top:270px;padding:0 30px;font-size:112px', { at: .05, dy: 60 });
  add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1500px', { at: ILL.sig(s), dy: 40 }).id = 'sig';
};
ILL.sig = s => { const w = s.vw.find(w => /^el$/i.test(w.w)); return w ? w.start - s.start - .05 : 1; };
// el último subtítulo no pisa el plato del cierre
window.ON_RENDER = t => { document.getElementById('subs').style.visibility = t >= R.scenes[R.scenes.length - 1].start - .02 ? 'hidden' : 'visible'; };
