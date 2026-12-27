// «¿Con cebolla o sin cebolla?» — monta las secuencias 3D (3d/escenas.py → 3d/montar.py → build/clips/<escena>/NNNN.jpg, 30 fps) con rótulos y vapor.
const DIR = '../idea_cebolla/build/clips/', FIN = { g1: 44, g2: 71, g3: 64, macro_con: 142, macro_sin: 142, porcion_con: 164, porcion_sin: 164, comun: 139, cierre: 121 };
const C1 = 1.45, C2 = 3.72;   // cortes del gancho: a los dos primeros planos y a las dos partidas («en dos equipos»)
// carga perezosa: solo la escena que se ve y la siguiente
const IM = window.IM = {}; const pide = (n, i) => { const k = n + i; if (!IM[k]) { const im = new Image(); im.src = DIR + n + '/' + String(i + 1).padStart(4, '0') + '.jpg'; IM[k] = im; } return IM[k]; };
function video(box) {
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1920; c.className = 'v'; box.appendChild(c); const x = c.getContext('2d');
  return (n, t) => { const i = clamp(Math.floor(t * 30 + 1e-3), 0, FIN[n] - 1), im = pide(n, i); window.ESPERA = im; c._d = () => x.drawImage(im, 0, 0, 1080, 1920); if (im.complete && im.naturalWidth) c._d(); else im.onload = c._d; };
}
const under = box => { box.parentNode.insertBefore(box, box.parentNode.firstChild); return box; };
const svgOver = box => { const d = div(null, null, 'position:absolute;inset:0', box); d.innerHTML = '<svg viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden"><defs><filter id="fb" x="-80%" y="-60%" width="260%" height="220%"><feGaussianBlur stdDeviation="12"/></filter></defs></svg>'; return d.firstChild; };
const vapor = (g, base, h, xs) => { const vg = mk('g', { filter: 'url(#fb)' }, g), P = xs.map(() => mk('path', { fill: 'none', stroke: '#fff', 'stroke-width': 24, 'stroke-linecap': 'round' }, vg)); return (t, k = 1) => P.forEach((e, i) => { e.setAttribute('d', steamD(xs[i], base, i, t, h)); e.setAttribute('opacity', (k * (.17 + .08 * Math.sin(t * 1.6 + i * 2))).toFixed(3)); }); };
const eq = (box, tx, x, y) => div('eq', tx, `left:${x}px;top:${y}px`, box);
SCENES.gancho = ({ s, add }) => { add(md(s.title), 'c title hk', 'top:262px', { instant: true }); };
SCENES.bando = ({ s, add }) => { add(`<span>${s.b.toUpperCase()} CEBOLLA</span>`, 'c bnd', 'top:236px', { at: 0, dy: 20 }); add(md(s.title), 'c title', 'top:336px', { at: .08, dy: 40 }); };
SCENES.comun = ({ s, add }) => { add(md(s.title), 'c title', 'top:290px', { at: .05, dy: 40 }); };
SCENES.cierre = ({ s, add }) => { add(md(s.title), 'c title fin', 'top:262px', { at: .02, dy: 30 }); };
ILL.gancho = box => { under(box); const v = video(box), g = svgOver(box), a = vapor(g, 770, 180, [380, 540, 700]), b = vapor(g, 1300, 170, [380, 540, 700]); eq(box, 'CON', 64, 606); eq(box, 'SIN', 64, 1122);
  return (lt, D, t) => { if (lt < C1) v('g1', lt); else if (lt < C2) v('g2', lt - C1); else v('g3', lt - C2); const k = lt >= C1 && lt < C2 ? 0 : 1; a(t, k); b(t, k); }; };
ILL.cierre = box => { under(box); const v = video(box), g = svgOver(box), a = vapor(g, 770, 180, [380, 540, 700]), b = vapor(g, 1300, 170, [380, 540, 700]); eq(box, 'SIN', 64, 606); eq(box, 'CON', 64, 1122); return (lt, D, t) => { v('cierre', lt); a(t); b(t); }; };
ILL.bando = (box, o) => { under(box); const v = video(box), po = /porcion/.test(o.clip), g = svgOver(box), a = vapor(g, 830, 190, [380, 520, 660]); return (lt, D, t) => { v(o.clip, lt); a(t, po ? 1 : 0); }; };
ILL.comun = (box, o) => { under(box); const v = video(box), s = R.scenes.find(s => s.illus === o), at = re => { const w = s.words.find(w => re.test(w.w)); return w.start - s.start; };
  const C = [['patata', 126, /^patata/], ['huevo', 356, /^huevo/], ['aceite de oliva', 578, /^aceite/]].map(([t, x, r]) => [div('ch', t, `left:${x}px;top:1300px`, box), at(r)]);
  return lt => { v('comun', lt); C.forEach(([e, w]) => pop(e, lt, w - .1, { scale: .6, dur: .35 })); }; };
// corte limpio entre escenas: sin fundido, para que no se solapen dos títulos
Object.keys(ILL).filter(k => ['gancho', 'bando', 'comun', 'cierre'].includes(k)).forEach(k => { const f = ILL[k]; ILL[k] = (box, o) => { const g = f(box, o), el = box.parentNode; return (lt, D, t) => { g(lt, D, t); if (lt < 0) { el.style.opacity = 0; return; } el.style.opacity = 1; const a = el.previousElementSibling; if (a && a.classList.contains('scene')) a.style.opacity = 0; }; }; });
// ningún subtítulo de una escena pasa a la siguiente (ni pisa el plato del cierre)
window.ON_RENDER = t => { const s = R.scenes.filter(s => t >= s.start - .001).pop(); document.getElementById('subs').style.visibility = s && s.subs !== false && s.words && t >= s.words[0].start - .05 ? 'visible' : 'hidden'; };
