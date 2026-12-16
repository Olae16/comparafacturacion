// ==== Prueba 2×2 (reels de prueba): se añade DETRÁS del custom.js del extra 22, solo en las cuatro versiones ====
// Variable 1, el arranque visual de la escena 1 (rótulo, subtítulo del rótulo y voz: los del feed, iguales en P y M).
//   P: el plato terminado en el fotograma 0. Plano NUEVO (el feed lo enseña de lado, pequeño, con rebanadas y salsas):
//      el pastel desmoldado en tres cuartos, grande, con volumen (cara de delante, lomo y la costra de pan rallado), una
//      porción ya cortada que deja a la vista el interior rosado y cremoso, y la rebanada tumbada delante. Brillos que laten.
//      Corte a 0,9 s: plano cerca que recorre el corte y la rebanada.
//   M: una mano vierte la mezcla rosada en el molde (gesto clave) en el fotograma 0; corte a 0,9 s a un plano cerca del
//      chorro que llena el molde. A los 3,2 s, corte al plato terminado.
// Desde 3,2 s, P y M muestran exactamente el mismo plano (función platoK, semilla fija): el pastel terminado, la cámara se
// acerca despacio y un cuchillo baja y marca otra rebanada (3,9–5,6 s).
// Zona libre: por debajo del subtítulo del rótulo (acaba hacia y = 700). Los planos cerca llevan una máscara que desvanece
// los lados: nada toca los bordes.

const KO = { cut1: 0.9, cut: 3.2, knife: 3.9, slice: 4.75, lift: 5.4 };
const KT = '#2a1408';
const k1 = n => (+n).toFixed(1);
const kcam = (g, fx, fy, s, r = 0, cx = 540, cy = 1300) =>
  g.setAttribute('transform', `translate(${cx},${cy}) scale(${s.toFixed(4)}) rotate(${r.toFixed(2)}) translate(${-fx},${-fy})`);

function kPage(box) {
  const s = document.createElementNS(NS, 'svg');
  s.setAttribute('viewBox', '0 0 1080 1920');
  s.style.cssText = 'position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden';
  box.appendChild(s);
  const id = ++uid, defs = mk('defs', {}, s);
  defs.innerHTML = `<linearGradient id="kmg${id}" x1="0" x2="1080" y1="0" y2="0" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#000"/><stop offset=".045" stop-color="#000"/><stop offset=".13" stop-color="#fff"/><stop offset=".87" stop-color="#fff"/><stop offset=".955" stop-color="#000"/><stop offset="1" stop-color="#000"/></linearGradient>
    <linearGradient id="kmv${id}" x1="0" x2="0" y1="700" y2="1890" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#000"/><stop offset=".07" stop-color="#fff"/><stop offset=".9" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>
    <mask id="kmk${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="1080" height="1920"><rect width="1080" height="1920" fill="url(#kmg${id})"/></mask>
    <mask id="kmvv${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="1080" height="1920"><rect width="1080" height="1920" fill="url(#kmv${id})"/></mask>`;
  s._masks = [`url(#kmk${id})`, `url(#kmvv${id})`];
  return s;
}
const pts = a => a.map(q => q.join(',')).join(' ');

// ---- fuente blanca con borde azul, vista en tres cuartos (más alta que la del feed) ----
function fuenteK(par) {
  const g = mk('g', {}, par);
  mk('ellipse', { cx: 0, cy: 160, rx: 486, ry: 200, fill: 'rgba(0,0,0,.38)' }, g);
  mk('ellipse', { cx: 0, cy: 138, rx: 476, ry: 200, fill: '#203a50' }, g);
  mk('ellipse', { cx: 0, cy: 130, rx: 476, ry: 196, fill: '#2b4d68' }, g);
  mk('ellipse', { cx: 0, cy: 126, rx: 446, ry: 176, fill: '#f4f1ec' }, g);
  mk('ellipse', { cx: -40, cy: 100, rx: 330, ry: 110, fill: '#fff', opacity: .45 }, g);
  const glints = [[-330, 20, 40], [300, 260, 60], [360, 40, 30]].map(([x, y, w]) => mk('ellipse', { cx: x, cy: y, rx: w, ry: 6, fill: '#fff', opacity: .5 }, g));
  return { g, glints };
}

// ---- el pastel desmoldado, en tres cuartos, con la punta derecha cortada (enseña el interior) ----
function pastelK(par) {
  const id = ++uid, g = mk('g', {}, par);
  const FR = [[-330, -60], [140, -60], [140, 140], [-330, 140]];          // cara de delante (costra)
  const TP = [[-330, -60], [-190, -155], [280, -155], [140, -60]];       // lomo (costra dorada)
  const CU = [[140, -60], [280, -155], [280, 45], [140, 140]];            // corte: el interior
  mk('defs', {}, g).innerHTML = `<linearGradient id="kf${id}" x1="0" y1="-60" x2="0" y2="140" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#e99a62"/><stop offset=".5" stop-color="#cf7440"/><stop offset="1" stop-color="#9a4a22"/></linearGradient>
    <linearGradient id="kt${id}" x1="-330" y1="-155" x2="280" y2="-60" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#f2ae76"/><stop offset="1" stop-color="#df8a52"/></linearGradient>
    <linearGradient id="ki${id}" x1="140" y1="-155" x2="280" y2="140" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffd8c6"/><stop offset=".45" stop-color="#f7a98e"/><stop offset="1" stop-color="#e5856a"/></linearGradient>
    <clipPath id="kc${id}"><polygon points="${pts(CU)}"/></clipPath><clipPath id="kfc${id}"><polygon points="${pts(FR)}"/></clipPath><clipPath id="ktc${id}"><polygon points="${pts(TP)}"/></clipPath>`;
  mk('polygon', { points: pts([[-330, 150], [140, 150], [290, 52], [290, 70], [150, 168], [-330, 168]]), fill: 'rgba(0,0,0,.3)' }, g);   // sombra
  mk('polygon', { points: pts(FR), fill: `url(#kf${id})`, stroke: '#7a3412', 'stroke-width': 4, 'stroke-linejoin': 'round' }, g);
  mk('polygon', { points: pts(TP), fill: `url(#kt${id})`, stroke: '#7a3412', 'stroke-width': 4, 'stroke-linejoin': 'round' }, g);
  // costra de pan rallado: puntitos dorados y tostados en la cara y el lomo
  const crF = mk('g', { 'clip-path': `url(#kfc${id})` }, g), crT = mk('g', { 'clip-path': `url(#ktc${id})` }, g);
  for (let k = 0; k < 140; k++) mk('circle', { cx: -330 + rnd() * 470, cy: -60 + rnd() * 200, r: (1.5 + rnd() * 3).toFixed(1), fill: rnd() > .5 ? '#f6c07e' : '#8a4318', opacity: .75 }, crF);
  for (let k = 0; k < 110; k++) { const u = rnd(), v = rnd(); mk('circle', { cx: -330 + u * 470 + v * 140, cy: -60 - v * 95, r: (1.5 + rnd() * 3).toFixed(1), fill: rnd() > .5 ? '#ffd296' : '#9a4e1c', opacity: .75 }, crT) }
  const sheenT = mk('polygon', { points: pts([[-300, -78], [-200, -142], [240, -142], [130, -78]]), fill: '#fff', opacity: .18 }, crT);
  mk('path', { d: 'M-330,-58 L140,-58', stroke: '#ffcf96', 'stroke-width': 5, opacity: .6 }, g);   // arista con luz
  // el corte: interior rosado y cremoso, con hebras de pescado y puntos de tomate; borde de costra
  mk('polygon', { points: pts(CU), fill: `url(#ki${id})` }, g);
  const inC = mk('g', { 'clip-path': `url(#kc${id})` }, g);
  for (let k = 0; k < 46; k++) { const u = rnd(), v = rnd(); mk('ellipse', { cx: k1(146 + u * 128), cy: k1(-50 - u * 95 + v * 185), rx: k1(3 + rnd() * 7), ry: k1(2 + rnd() * 3), fill: rnd() > .45 ? '#fff0e8' : '#d8664a', opacity: .8, transform: `rotate(${k1(-30 + rnd() * 20)} ${k1(146 + u * 128)} ${k1(-50 - u * 95 + v * 185)})` }, inC) }
  const cream = mk('path', { d: 'M160,-40 L262,-108 M158,20 L262,-50 M160,80 L250,20', stroke: '#fff', 'stroke-width': 9, 'stroke-linecap': 'round', opacity: .35 }, inC);
  mk('polygon', { points: pts(CU), fill: 'none', stroke: '#b8622c', 'stroke-width': 9, 'stroke-linejoin': 'round' }, g);
  const glC = [[200, -60, 26], [230, 0, 18], [180, 60, 20]].map(([x, y, w]) => mk('ellipse', { cx: x, cy: y, rx: w, ry: 5, fill: '#fff', opacity: .6, transform: `rotate(-34 ${x} ${y})` }, inC));
  return { g, gl: glC, sheenT, cream };
}

// ---- la rebanada tumbada delante del pastel: cara de corte hacia arriba ----
function rebanadaK(par) {
  const id = ++uid, g = mk('g', {}, par);
  const FA = [[150, 178], [312, 126], [346, 236], [184, 290]];
  mk('defs', {}, g).innerHTML = `<linearGradient id="kr${id}" x1="150" y1="126" x2="346" y2="290" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffd8c6"/><stop offset=".5" stop-color="#f7a98e"/><stop offset="1" stop-color="#e5856a"/></linearGradient><clipPath id="krc${id}"><polygon points="${pts(FA)}"/></clipPath>`;
  mk('ellipse', { cx: 255, cy: 300, rx: 120, ry: 24, fill: 'rgba(0,0,0,.25)' }, g);
  mk('polygon', { points: pts([[184, 290], [346, 236], [346, 258], [184, 314]]), fill: '#a8542a', stroke: '#7a3412', 'stroke-width': 3 }, g);   // grosor
  mk('polygon', { points: pts(FA), fill: `url(#kr${id})` }, g);
  const inR = mk('g', { 'clip-path': `url(#krc${id})` }, g);
  for (let k = 0; k < 34; k++) { const u = rnd(), v = rnd(), x = 150 + u * 162 + v * 34, y = 178 - u * 52 + v * 112; mk('ellipse', { cx: k1(x), cy: k1(y), rx: k1(3 + rnd() * 6), ry: k1(2 + rnd() * 3), fill: rnd() > .45 ? '#fff0e8' : '#d8664a', opacity: .8 }, inR) }
  mk('polygon', { points: pts(FA), fill: 'none', stroke: '#b8622c', 'stroke-width': 8, 'stroke-linejoin': 'round' }, g);
  const gl = [[230, 180, 30], [280, 230, 20]].map(([x, y, w]) => mk('ellipse', { cx: x, cy: y, rx: w, ry: 5, fill: '#fff', opacity: .6, transform: `rotate(-18 ${x} ${y})` }, inR));
  return { g, gl };
}

// ---- guarnición: lechuga detrás, tostas, mayonesa y salsa rosa ----
function guarnK(par, front) {
  const g = mk('g', {}, par), gl = [];
  if (!front) {
    [[-360, -40, -24], [-250, -110, -8], [330, -110, 18], [400, -40, 30], [-410, 40, -40]].forEach(([x, y, r]) =>
      mk('path', { d: 'M-70,0 Q-46,-50 0,-36 Q46,-54 70,0 Q34,28 0,16 Q-34,30 -70,0Z', fill: '#7cbf5a', stroke: '#4f8f38', 'stroke-width': 3, transform: `translate(${x},${y}) rotate(${r})` }, g));
    [[372, 60, 16], [404, 130, -6]].forEach(([x, y, r]) => mk('rect', { x: -52, y: -17, width: 104, height: 34, rx: 9, fill: '#e2b36b', stroke: '#a7752e', 'stroke-width': 3, transform: `translate(${x},${y}) rotate(${r})` }, g));
  } else {
    const sal = (x, y, c, c2) => { const q = mk('g', { transform: `translate(${x},${y})` }, g);
      mk('ellipse', { cx: 0, cy: 14, rx: 86, ry: 40, fill: '#c9d2da' }, q); mk('ellipse', { cx: 0, cy: 4, rx: 82, ry: 34, fill: '#eef2f5' }, q);
      mk('ellipse', { cx: 0, cy: 6, rx: 68, ry: 26, fill: c }, q); mk('path', { d: 'M-30,4 q16,-16 40,-4 q-14,10 -40,4Z', fill: c2, opacity: .7 }, q);
      gl.push(mk('ellipse', { cx: -14, cy: -2, rx: 18, ry: 5, fill: '#fff', opacity: .6 }, q)) };
    sal(-290, 230, '#fff1c9', '#ffe39a'); sal(-90, 280, '#f6a58f', '#ef8a70');
  }
  return { g, gl };
}

// ---- cuchillo (origen = filo, en el punto de corte) ----
function cuchilloK(par) {
  const g = mk('g', {}, par);
  mk('path', { d: 'M-10,0 L-10,-250 Q40,-240 46,-150 L30,0Z', fill: '#dfe5ea', stroke: '#6d7a85', 'stroke-width': 4, 'stroke-linejoin': 'round' }, g);
  mk('path', { d: 'M0,-230 L0,-20', stroke: '#fff', 'stroke-width': 6, opacity: .7 }, g);
  mk('rect', { x: -20, y: -400, width: 40, height: 160, rx: 14, fill: '#3a2a22', stroke: KT, 'stroke-width': 4 }, g);
  mk('circle', { cx: 0, cy: -370, r: 5, fill: '#c9cfd4' }, g); mk('circle', { cx: 0, cy: -290, r: 5, fill: '#c9cfd4' }, g);
  return g;
}

// plano del plato terminado (P desde 0 s; P y M desde 3,2 s)
function platoK(sv) {
  seed = 2222;   // semilla fija: el plano común sale idéntico en P y M
  const o = mk('g', {}, sv), o2 = mk('g', {}, o), w = mk('g', {}, o2);
  const inner = mk('g', { transform: 'translate(540,1330)' }, w);
  const Fz = fuenteK(inner), Gb = guarnK(inner, false), Pa = pastelK(inner);
  const cutL = mk('path', { d: 'M20,-60 L160,-155 M20,-60 L20,140', stroke: '#8a3a16', 'stroke-width': 5, fill: 'none', opacity: 0 }, inner);
  const Re = rebanadaK(inner), Gf = guarnK(inner, true);
  const kn = cuchilloK(inner);
  const anim = (lt, t) => {
    Pa.gl.concat(Re.gl, Gf.gl).forEach((e, i) => e.setAttribute('opacity', (.2 + .6 * Math.abs(Math.sin(t * 1.7 + i * 1.3))).toFixed(2)));
    Pa.sheenT.setAttribute('opacity', (.14 + .08 * Math.sin(t * 1.4)).toFixed(2));
    Pa.cream.setAttribute('opacity', (.3 + .12 * Math.sin(t * 2.1)).toFixed(2));
    Fz.glints.forEach((e, i) => e.setAttribute('opacity', (.3 + .2 * Math.sin(t * 2 + i * 2)).toFixed(2)));
  };
  const knife = lt => {   // el cuchillo entra por la derecha (siempre por debajo del rótulo), baja al lomo y marca otra rebanada (3,9–5,4 s); luego se va
    const kd = eInOut(p(lt, KO.knife, KO.slice - KO.knife)), ku = eInOut(p(lt, KO.lift, .6));
    kn.setAttribute('transform', `translate(${k1(lerp(330, 90, kd) + 260 * ku)},${k1(lerp(-190, -110, kd) - 30 * ku)}) rotate(${k1(lerp(24, 0, kd) + 20 * ku)}) scale(.8)`);
    kn.setAttribute('opacity', k1((lt > KO.knife - .05 ? 1 : 0) * clamp(p(lt, KO.knife, .25)) * (1 - ku)));
    cutL.setAttribute('opacity', k1(clamp(p(lt, KO.slice - .05, .2)) * .8));
  };
  return { o, o2, w, anim, knife };
}

// ================= P · el plato terminado en el fotograma 0 =================
ILL.cabraP = (box, o) => {
  const seed0 = seed;
  const sv = kPage(box);
  const A = platoK(sv);              // plano general (0–0,9 s y, como plano común, desde 3,2 s)
  const B = platoK(sv);              // plano cerca (0,9–3,2 s), con los lados desvanecidos
  B.o.setAttribute('mask', sv._masks[0]); B.o2.setAttribute('mask', sv._masks[1]);
  seed = seed0;
  return (lt, D, t) => {
    const close = lt >= KO.cut1 && lt < KO.cut;
    A.o.setAttribute('opacity', close ? 0 : 1); B.o.setAttribute('opacity', close ? 1 : 0);
    if (close) {   // recorre el corte (interior rosado) y baja a la rebanada tumbada
      const k = eInOut(p(lt, KO.cut1, KO.cut - KO.cut1));
      kcam(B.w, lerp(745, 800, k), lerp(1300, 1530, k), lerp(2.0, 2.2, k), lerp(-2, 2, k), 540, 1310);
      B.anim(lt, t); B.knife(0);
    } else if (lt < KO.cut1) {
      kcam(A.w, 540, 1330, lerp(1.02, 1.05, eOut(p(lt, 0, KO.cut1))), lerp(-1.2, 0, p(lt, 0, KO.cut1)), 540, 1290);
      A.anim(lt, t); A.knife(0);
    } else comunK(A, lt, t);
  };
};
// el plano común: el pastel en su fuente, la cámara se acerca despacio; el cuchillo marca otra rebanada
function comunK(A, lt, t) {
  const k = p(lt, KO.cut, 4);
  kcam(A.w, 540, 1330, lerp(1.03, 1.08, eInOut(k)), lerp(1.2, 0, k), 540, 1300);
  A.anim(lt, t); A.knife(lt);
}

// mano que sujeta el bol por el borde (origen = borde del bol, a la derecha; el antebrazo sale hacia arriba a la derecha)
function manoBol(par) {
  const g = mk('g', {}, par), id = ++uid;
  mk('defs', {}, g).innerHTML = `<linearGradient id="kmn${id}" x1="0" x2="1" y1="1" y2="0"><stop offset="0" stop-color="#1f3a55"/><stop offset=".3" stop-color="#1f3a55"/><stop offset=".7" stop-color="#1f3a55" stop-opacity="0"/></linearGradient>`;
  mk('path', { d: 'M60,-150 L230,-330 L330,-230 L170,-60 Z', fill: `url(#kmn${id})` }, g);                                 // manga
  mk('path', { d: 'M30,-90 L150,-220 L210,-160 L90,-30 Z', fill: '#f2c29b', stroke: KT, 'stroke-width': 5, 'stroke-linejoin': 'round' }, g);   // muñeca
  mk('rect', { x: -10, y: -70, width: 120, height: 96, rx: 40, fill: '#f2c29b', stroke: KT, 'stroke-width': 6 }, g);   // palma
  mk('path', { d: 'M-6,-50 C-46,-64 -70,-40 -54,-18 C-40,-4 -14,-10 4,-16Z', fill: '#f6cda9', stroke: KT, 'stroke-width': 4, 'stroke-linejoin': 'round' }, g);   // pulgar, por encima del borde
  for (let i = 0; i < 3; i++) mk('rect', { x: -26 + i * 6, y: 10 + i * 22, width: 60, height: 24, rx: 12, fill: '#f6cda9', stroke: KT, 'stroke-width': 4 }, g);   // dedos, por debajo
  return g;
}

// ---- molde de cake en tres cuartos, con la mezcla que sube ----
function moldeK(par) {
  const id = ++uid, g = mk('g', {}, par);
  const OP = [[-330, -60], [-190, -155], [290, -155], [150, -60]];
  mk('defs', {}, g).innerHTML = `<clipPath id="kop${id}"><polygon points="${pts(OP)}"/></clipPath>
    <linearGradient id="kmf${id}" x1="0" y1="-60" x2="0" y2="140" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#c3ccd4"/><stop offset="1" stop-color="#6f7a84"/></linearGradient>`;
  mk('polygon', { points: pts([[-310, 150], [130, 150], [270, 55], [270, 72], [140, 168], [-310, 168]]), fill: 'rgba(0,0,0,.3)' }, g);
  mk('polygon', { points: pts(OP), fill: '#3b444c', stroke: '#4f5860', 'stroke-width': 5 }, g);   // boca (fondo oscuro)
  const inn = mk('g', { 'clip-path': `url(#kop${id})` }, g);
  mk('polygon', { points: pts([[-190, -155], [290, -155], [270, 45], [-170, 45]]), fill: '#58626b' }, inn);   // pared del fondo
  const surf = mk('polygon', { fill: '#f6a58a', stroke: '#e08a6c', 'stroke-width': 3 }, inn);
  const fl = mk('g', {}, inn), flecks = [...Array(40)].map(() => ({ e: mk('ellipse', { rx: k1(3 + rnd() * 5), ry: 2.5, fill: rnd() > .4 ? '#fff0e8' : '#d8664a', opacity: .8 }, fl), u: rnd(), v: rnd() }));
  const rip = [...Array(3)].map(() => mk('ellipse', { fill: 'none', stroke: '#ffd8c6', 'stroke-width': 4 }, inn));
  mk('polygon', { points: pts([[-330, -60], [150, -60], [130, 140], [-310, 140]]), fill: `url(#kmf${id})`, stroke: '#4f5860', 'stroke-width': 5 }, g);
  mk('polygon', { points: pts([[150, -60], [290, -155], [270, 45], [130, 140]]), fill: '#8d969e', stroke: '#4f5860', 'stroke-width': 5 }, g);
  mk('path', { d: 'M-320,-52 L140,-52', stroke: '#fff', 'stroke-width': 6, opacity: .55 }, g);
  return { g, surfY: k => lerp(110, 0, k),   // desplazamiento de la superficie (0 = enrasada)
    set(k, t, x0) {
      const dy = lerp(110, 4, k);
      surf.setAttribute('points', pts([[-330, -60 + dy], [-190, -155 + dy], [290, -155 + dy], [150, -60 + dy]]));
      flecks.forEach(f => { f.e.setAttribute('cx', k1(-320 + f.u * 460 + f.v * 130)); f.e.setAttribute('cy', k1(-62 + dy - f.v * 90)) });
      rip.forEach((r, i) => { const ph = (t * 1.3 + i / 3) % 1; r.setAttribute('cx', k1(x0)); r.setAttribute('cy', k1(-108 + dy)); r.setAttribute('rx', k1(10 + ph * 110)); r.setAttribute('ry', k1(4 + ph * 32)); r.setAttribute('opacity', k1((1 - ph) * .8)) });
    } };
}

// ---- bol inclinado con la mezcla, sujeto por la mano; el chorro cae al molde ----
function bolK(par) {
  const g = mk('g', {}, par), id = ++uid;
  mk('defs', {}, g).innerHTML = `<linearGradient id="kb${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#c9d2da"/></linearGradient>`;
  mk('path', { d: 'M-150,0 Q-140,150 0,150 Q140,150 150,0Z', fill: `url(#kb${id})`, stroke: '#8d99a4', 'stroke-width': 5 }, g);
  mk('ellipse', { cx: 0, cy: 0, rx: 150, ry: 38, fill: '#eef2f5', stroke: '#8d99a4', 'stroke-width': 5 }, g);
  mk('ellipse', { cx: -16, cy: 4, rx: 128, ry: 28, fill: '#f6a58a' }, g);
  mk('path', { d: 'M-150,0 Q-160,10 -170,6', stroke: '#f6a58a', 'stroke-width': 22, 'stroke-linecap': 'round', fill: 'none' }, g);   // la mezcla rebosa por el pico
  mk('path', { d: 'M-110,80 Q-80,130 -20,136', stroke: '#fff', 'stroke-width': 10, 'stroke-linecap': 'round', fill: 'none', opacity: .6 }, g);
  const h = manoBol(g); h.setAttribute('transform', 'translate(138,-6)');
  return g;
}

// ================= M · la mano vierte la mezcla en el molde en el fotograma 0; el plato entra a los 3,2 s =================
ILL.cabraM = (box, o) => {
  const seed0 = seed;
  const sv = kPage(box);
  const A = platoK(sv);              // el plano común (desde 3,2 s), idéntico al de P
  seed = 888;
  const mk2 = masked => {
    const o = mk('g', {}, sv), o2 = mk('g', {}, o), w = mk('g', {}, o2); if (masked) { o.setAttribute('mask', sv._masks[0]); o2.setAttribute('mask', sv._masks[1]) }
    const inner = mk('g', { transform: 'translate(540,1420)' }, w);
    // encimera de madera
    mk('ellipse', { cx: 0, cy: 150, rx: 520, ry: 170, fill: '#6b4a30', opacity: .55 }, inner);
    const M = moldeK(inner);
    const st = mk('path', { fill: 'none', stroke: '#f6a58a', 'stroke-linecap': 'round' }, inner);
    const st2 = mk('path', { fill: 'none', stroke: '#ffd8c6', 'stroke-width': 6, 'stroke-linecap': 'round', opacity: .7 }, inner);
    const bol = bolK(inner);
    const drops = [...Array(6)].map(() => mk('circle', { r: 7, fill: '#f6a58a', opacity: 0 }, inner));
    return { o, w, set(k, t) {   // k: nivel de la mezcla (0 → 1)
      const bx = 230, by = -380, ang = -32 + 3 * Math.sin(t * 2.2);
      bol.setAttribute('transform', `translate(${bx},${by}) rotate(${k1(ang)})`);
      const a = ang * Math.PI / 180, lx = bx + (-170) * Math.cos(a) - 6 * Math.sin(a), ly = by + (-170) * Math.sin(a) + 6 * Math.cos(a);
      const x0 = lx - 10, yS = -108 + lerp(110, 4, k);
      const wob = 7 * Math.sin(t * 9);
      st.setAttribute('d', `M${k1(lx)},${k1(ly)} C${k1(lx - 18)},${k1(ly + 60)} ${k1(x0 + wob)},${k1((ly + yS) / 2)} ${k1(x0)},${k1(yS)}`);
      st.setAttribute('stroke-width', k1(30 + 3 * Math.sin(t * 7)));
      st2.setAttribute('d', `M${k1(lx - 4)},${k1(ly + 10)} C${k1(lx - 20)},${k1(ly + 60)} ${k1(x0 + wob - 6)},${k1((ly + yS) / 2)} ${k1(x0 - 6)},${k1(yS - 10)}`);
      M.set(k, t, x0);
      drops.forEach((d, i) => { const ph = (t * 1.6 + i / 6) % 1, ang2 = -Math.PI * (.15 + .7 * (i / 5)); d.setAttribute('cx', k1(x0 + Math.cos(ang2) * 70 * ph)); d.setAttribute('cy', k1(yS + Math.sin(ang2) * 50 * ph + 90 * ph * ph)); d.setAttribute('opacity', k1(ph < .8 ? .9 : 0)) });
    } };
  };
  const MA = mk2(false), MB = mk2(true);
  seed = seed0;
  return (lt, D, t) => {
    const a = lt < KO.cut1, b = lt >= KO.cut1 && lt < KO.cut;
    MA.o.setAttribute('opacity', a ? 1 : 0); MB.o.setAttribute('opacity', b ? 1 : 0); A.o.setAttribute('opacity', a || b ? 0 : 1);
    if (a) {   // plano general: el bol vierte y el molde empieza a llenarse
      kcam(MA.w, 560, 1310, lerp(.94, .97, eOut(p(lt, 0, KO.cut1))), lerp(-1.5, 0, p(lt, 0, KO.cut1)), 540, 1290);
      MA.set(lerp(.2, .32, p(lt, 0, KO.cut1)), t);
    } else if (b) {   // plano cerca: el chorro cae y la mezcla sube en el molde
      const k = eInOut(p(lt, KO.cut1, KO.cut - KO.cut1));
      kcam(MB.w, lerp(640, 600, k), lerp(1250, 1320, k), lerp(1.65, 1.8, k), lerp(2, -2, k), 540, 1330);
      MB.set(lerp(.36, .85, k), t);
    } else comunK(A, lt, t);
  };
};
