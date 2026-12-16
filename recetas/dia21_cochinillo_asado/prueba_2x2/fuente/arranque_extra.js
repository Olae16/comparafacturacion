// ==== Prueba 2×2 (reels de prueba): se añade DETRÁS del custom.js del día 21, solo en las cuatro versiones ====
// Variable 1, el arranque visual de la escena 1 (rótulo, subtítulo del rótulo y voz: los del feed, iguales en P y M).
//   P: el plato terminado en el fotograma 0. Plano NUEVO (el feed lo enseña plano, visto desde arriba): medio cochinillo en
//      tres cuartos, con volumen, piel dorada y brillante llena de burbujas y una porción ya cortada, delante, que enseña la
//      carne jugosa. Corte a 0,9 s: plano cerca que recorre la piel hasta la carne abierta.
//   M: una mano pinta la piel con manteca (el gesto clave del proceso) en el fotograma 0; corte a 0,9 s a un plano cerca de
//      la brocha que deja la piel brillante. A los 3,2 s, corte al plato terminado.
// Desde 3,2 s, P y M muestran exactamente el mismo plano (función platoC(lt)): el cochinillo terminado y, cuando la voz dice
// «se corta con el borde de un plato», un plato de canto que parte la piel (crujido a 5,0 s).
// Zona libre: por debajo del subtítulo del rótulo (acaba hacia y = 700). Los planos cerca llevan una máscara que desvanece
// los lados: nada toca los bordes.

const CO = { cut1: 0.9, cut: 3.2, plate: 3.9, crack: 5.0, lift: 5.6 };
const TIN = '#2a1205';
const f1c = n => (+n).toFixed(1);
const cam = (g, fx, fy, s, r = 0, cx = 540, cy = 1290) =>
  g.setAttribute('transform', `translate(${cx},${cy}) scale(${s.toFixed(4)}) rotate(${r.toFixed(2)}) translate(${-fx},${-fy})`);

function svgPage(box) {
  const s = document.createElementNS(NS, 'svg');
  s.setAttribute('viewBox', '0 0 1080 1920');
  s.style.cssText = 'position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden';
  box.appendChild(s);
  const id = ++uid, defs = mk('defs', {}, s);
  // máscara de los planos cerca: los lados se desvanecen (de 49 a 140 px del borde; los 48 px del borde, vacíos) para que nada toque el borde
  defs.innerHTML = `<linearGradient id="mkg${id}" x1="0" x2="1080" y1="0" y2="0" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#000"/><stop offset=".045" stop-color="#000"/><stop offset=".13" stop-color="#fff"/><stop offset=".87" stop-color="#fff"/><stop offset=".955" stop-color="#000"/><stop offset="1" stop-color="#000"/></linearGradient>
    <linearGradient id="mkv${id}" x1="0" x2="0" y1="700" y2="1890" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#000"/><stop offset=".07" stop-color="#fff"/><stop offset=".9" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>
    <mask id="mk${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="1080" height="1920"><rect width="1080" height="1920" fill="url(#mkg${id})"/></mask>
    <mask id="mv${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="1080" height="1920"><rect width="1080" height="1920" fill="url(#mkv${id})"/></mask>`;
  s._masks = [`url(#mk${id})`, `url(#mv${id})`];   // horizontal y vertical, en dos grupos anidados
  return s;
}

// ---- fuente de barro ovalada en tres cuartos (más baja y más ancha que la del feed), con jugo y laurel ----
function fuente34(par, fin) {
  const id = ++uid, g = mk('g', {}, par);
  mk('defs', {}, g).innerHTML = `<radialGradient id="fz${id}" cx=".45" cy=".25" r=".9"><stop offset="0" stop-color="#d9844f"/><stop offset="1" stop-color="#7a3214"/></radialGradient>
    <radialGradient id="jz${id}" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="${fin ? '#e0a04a' : '#c9a06a'}"/><stop offset="1" stop-color="${fin ? '#8a4a16' : '#8f6a40'}"/></radialGradient>`;
  mk('ellipse', { cx: 77, cy: 118, rx: 470, ry: 150, fill: 'rgba(0,0,0,.4)' }, g);
  mk('ellipse', { cx: 77, cy: 92, rx: 455, ry: 150, fill: '#4e1f0b' }, g);
  mk('ellipse', { cx: 77, cy: 60, rx: 455, ry: 150, fill: `url(#fz${id})`, stroke: '#5a240d', 'stroke-width': 4 }, g);
  mk('ellipse', { cx: 77, cy: 58, rx: 412, ry: 122, fill: '#3e1608' }, g);
  mk('ellipse', { cx: 77, cy: 66, rx: 400, ry: 112, fill: `url(#jz${id})` }, g);
  const glints = [[-180, 120, 60], [260, 110, 70], [380, 60, 34], [-250, 40, 30]].map(([x, y, w]) => mk('ellipse', { cx: x, cy: y, rx: w, ry: 6, fill: '#fff', opacity: .4 }, g));
  // hojas de laurel asomando por debajo
  [[-300, 28, -20], [-250, 128, 12], [360, 130, -14], [430, 52, 30], [160, 150, 4]].forEach(([x, y, r], i) =>
    mk('path', { d: 'M-34,0 Q0,-20 34,0 Q0,20 -34,0Z', fill: i % 2 ? '#4f7a3a' : '#5f8f45', stroke: '#2f4f22', 'stroke-width': 2, transform: `translate(${x},${y}) rotate(${r})` }, g));
  mk('ellipse', { cx: 77, cy: 60, rx: 433, ry: 136, fill: 'none', stroke: '#eea06b', 'stroke-width': 4, opacity: .45 }, g);
  return { g, glints };
}

// ---- medio cochinillo en tres cuartos (lomo arriba; la cabeza a la derecha). fin: asado (y con la porción cortada) ----
const BODY = 'M-200,66 L-200,-176 C-80,-206 100,-208 232,-188 C296,-178 336,-160 356,-140 C392,-152 430,-138 452,-108 C474,-80 492,-56 494,-30 C496,-4 482,12 462,14 C432,22 404,40 382,58 Z';
const BODY_ENTERO = 'M-410,40 C-430,-40 -395,-150 -300,-176 C-200,-204 100,-208 232,-188 C296,-178 336,-160 356,-140 C392,-152 430,-138 452,-108 C474,-80 492,-56 494,-30 C496,-4 482,12 462,14 C432,22 404,40 382,58 L-360,70 C-392,66 -405,56 -410,40Z';
function cochi34(par, fin) {
  const id = ++uid, g = mk('g', {}, par);
  const P = fin ? BODY : BODY_ENTERO;
  const c = fin ? ['#ffd27e', '#e89a3c', '#b8621c', '#6a2808'] : ['#f6d2b4', '#e8ab82', '#c47852', '#7a3a22'];
  mk('defs', {}, g).innerHTML = `<linearGradient id="bg${id}" x1="0" y1="-215" x2="0" y2="70" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="${c[0]}"/><stop offset=".33" stop-color="${c[1]}"/><stop offset=".72" stop-color="${c[2]}"/><stop offset="1" stop-color="${c[3]}"/></linearGradient>
    <clipPath id="bc${id}"><path d="${P}"/></clipPath>
    <radialGradient id="mt${id}" cx=".55" cy=".45" r=".7"><stop offset="0" stop-color="#f8d9c4"/><stop offset=".7" stop-color="#eab79c"/><stop offset="1" stop-color="#cf8f72"/></radialGradient>`;
  mk('path', { d: P, fill: 'rgba(0,0,0,.35)', transform: 'translate(10,22)' }, g);
  // oreja (detrás) y cuerpo
  mk('path', { d: 'M356,-140 C356,-196 380,-236 410,-238 C418,-200 410,-166 396,-136Z', fill: fin ? '#8e3f12' : '#b98756', stroke: '#4a1c06', 'stroke-width': 3 }, g);
  mk('path', { d: P, fill: `url(#bg${id})`, stroke: fin ? '#5a240a' : '#7a4a26', 'stroke-width': 4 }, g);
  const sk = mk('g', { 'clip-path': `url(#bc${id})` }, g);
  // volumen: sombra del costado y brillo ancho del lomo
  mk('path', { d: 'M-420,-10 C-200,30 200,30 500,-20 L500,80 L-420,80Z', fill: '#000', opacity: .16 }, sk);
  const sheen = mk('ellipse', { cx: 20, cy: -168, rx: 300, ry: 30, fill: '#fff', opacity: fin ? .3 : .16 }, sk);
  // burbujas (piel «de cristal»): más arriba y más grandes en el lomo
  const bub = mk('g', { opacity: fin ? 1 : 0 }, sk), bubs = [];
  for (let k = 0; k < 120; k++) {
    const x = (fin ? -195 : -400) + rnd() * (fin ? 660 : 860), y = -200 + Math.pow(rnd(), 1.4) * 230, s = 1.25 - (y + 200) / 400;
    const rx = (4 + rnd() * 8) * s, ry = rx * (.6 + rnd() * .2);
    mk('ellipse', { cx: x + 1.5, cy: y + 2, rx, ry, fill: '#6a2808', opacity: .45 }, bub);
    const e = mk('ellipse', { cx: x, cy: y, rx, ry, fill: '#ffdc8c', stroke: '#8a3f12', 'stroke-width': 1.4, opacity: .9 }, bub);
    if (rx > 6) bubs.push(mk('circle', { cx: x - rx * .35, cy: y - ry * .35, r: 1.8, fill: '#fff', opacity: .9 }, bub));
  }
  // grietas finas
  const cr = mk('g', { fill: 'none', stroke: '#5a2208', 'stroke-width': 2.4, 'stroke-linecap': 'round', opacity: fin ? .55 : 0 }, sk);
  for (let k = 0; k < 26; k++) { let d = `M${f1c(-190 + rnd() * 640)},${f1c(-180 + rnd() * 160)}`; for (let j = 0; j < 3; j++) d += ` l${f1c(rnd() * 30 - 15)},${f1c(rnd() * 18 - 9)}`; mk('path', { d }, cr) }
  // pinchazos del tenedor
  const pk = mk('g', {}, sk);
  for (let k = 0; k < 70; k++) mk('circle', { cx: f1c((fin ? -190 : -390) + rnd() * (fin ? 620 : 830)), cy: f1c(-190 + rnd() * 170), r: 2.6, fill: '#5a2a10', opacity: fin ? .35 : .7 }, pk);
  // brillos especulares largos (la manteca / la piel lacada)
  const gl = [[-120, -186, 110], [90, -192, 140], [280, -170, 60], [-40, -150, 70], [180, -140, 50], [420, -100, 26]].map(([x, y, w]) =>
    mk('ellipse', { cx: x, cy: y, rx: w, ry: 6, fill: '#fff', opacity: 0 }, sk));
  // pliegues del cuello y de la grupa, y las patas recogidas delante (pezuña oscura)
  mk('path', { d: 'M346,-150 C330,-96 334,-30 352,44', fill: 'none', stroke: '#4a1c06', 'stroke-width': 4, opacity: .4 }, sk);
  if (!fin) mk('path', { d: 'M-300,-170 C-330,-110 -330,-20 -300,60', fill: 'none', stroke: '#4a1c06', 'stroke-width': 4, opacity: .3 }, sk);
  [[fin ? -110 : -300, 46, 1], [318, 50, 1.05]].forEach(([x, y, sc]) => {
    const lg = mk('g', { transform: `translate(${x},${y}) scale(${sc})` }, g);
    mk('path', { d: 'M-52,-6 C-50,-30 30,-36 70,-22 C92,-14 94,12 72,20 L-34,24 C-52,22 -54,8 -52,-6Z', fill: c[2], stroke: '#4a1c06', 'stroke-width': 3.5 }, lg);
    mk('path', { d: 'M-40,-14 C-10,-26 30,-28 60,-20', fill: 'none', stroke: c[0], 'stroke-width': 5, opacity: .6, 'stroke-linecap': 'round' }, lg);
    mk('path', { d: 'M70,-20 C92,-14 94,12 72,20 C78,8 78,-8 70,-20Z', fill: '#3a1405' }, lg);
  });
  // cara: ojo cerrado, hocico
  mk('path', { d: 'M418,-98 q12,7 24,0', fill: 'none', stroke: '#3a1405', 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
  mk('ellipse', { cx: 488, cy: -28, rx: 10, ry: 20, fill: fin ? '#7a3210' : '#a0683c', stroke: '#4a1c06', 'stroke-width': 3 }, g);
  mk('circle', { cx: 489, cy: -34, r: 2.5, fill: '#2a1205' }, g); mk('circle', { cx: 489, cy: -20, r: 2.5, fill: '#2a1205' }, g);
  const C = { g, gl, sheen, bubs, sk };
  if (!fin) return C;
  // corte: la cara abierta del lado izquierdo (piel crujiente arriba, grasa y carne jugosa con sus fibras)
  const cf = mk('g', {}, g);
  const FACE = 'M-200,66 L-200,-176 C-262,-170 -318,-120 -330,-50 C-338,0 -322,46 -296,70 Z';
  mk('path', { d: FACE, fill: `url(#mt${id})`, stroke: '#7a3a1a', 'stroke-width': 3 }, cf);
  mk('path', { d: 'M-200,-176 C-262,-170 -318,-120 -330,-50 C-338,0 -322,46 -296,70', fill: 'none', stroke: '#b5621c', 'stroke-width': 18 }, cf);
  mk('path', { d: 'M-200,-176 C-262,-170 -318,-120 -330,-50 C-338,0 -322,46 -296,70', fill: 'none', stroke: '#ffd27e', 'stroke-width': 6, 'stroke-dasharray': '10 7' }, cf);
  mk('path', { d: 'M-204,-160 C-258,-152 -302,-112 -313,-50 C-320,-4 -306,40 -286,62', fill: 'none', stroke: '#fbeedd', 'stroke-width': 9 }, cf);
  const fib = mk('g', { fill: 'none', stroke: '#d9927a', 'stroke-width': 2.4, 'stroke-linecap': 'round', opacity: .8 }, cf);
  for (let k = 0; k < 9; k++) mk('path', { d: `M${-292 + k * 9},${-90 + k * 8} q${30 - k},${18} ${70 - k * 5},${14 + k}` }, fib);
  const jf = [[-262, -60, 26], [-240, 0, 18], [-276, 24, 14]].map(([x, y, w]) => mk('ellipse', { cx: x, cy: y, rx: w, ry: 5, fill: '#fff', opacity: .6, transform: `rotate(-60 ${x} ${y})` }, cf));
  // la porción ya cortada, tumbada delante: enseña la carne de frente
  const sl = mk('g', { transform: 'translate(-206,132) rotate(-7)' }, g);
  mk('ellipse', { cx: 8, cy: 22, rx: 150, ry: 26, fill: 'rgba(0,0,0,.4)' }, sl);
  mk('path', { d: 'M-140,14 L-140,-2 C-140,-112 -76,-170 0,-170 C76,-170 140,-112 140,-2 L140,14 C140,26 -140,26 -140,14Z', fill: '#c9784a', stroke: '#5a240a', 'stroke-width': 3 }, sl);
  mk('path', { d: 'M-140,-2 C-140,-112 -76,-170 0,-170 C76,-170 140,-112 140,-2 Z', fill: `url(#mt${id})`, stroke: '#5a240a', 'stroke-width': 3 }, sl);
  mk('path', { d: 'M-131,-4 C-131,-104 -72,-160 0,-160 C72,-160 131,-104 131,-4', fill: 'none', stroke: '#c06a1e', 'stroke-width': 22, 'stroke-linecap': 'round' }, sl);
  mk('path', { d: 'M-131,-4 C-131,-104 -72,-160 0,-160 C72,-160 131,-104 131,-4', fill: 'none', stroke: '#ffd27e', 'stroke-width': 7, 'stroke-dasharray': '12 8', 'stroke-linecap': 'round' }, sl);
  mk('path', { d: 'M-112,-6 C-112,-90 -62,-138 0,-138 C62,-138 112,-90 112,-6', fill: 'none', stroke: '#fbeedd', 'stroke-width': 11 }, sl);
  const sfib = mk('g', { fill: 'none', stroke: '#d68c74', 'stroke-width': 2.6, 'stroke-linecap': 'round', opacity: .85 }, sl);
  for (let k = 0; k < 7; k++) mk('path', { d: `M${-84 + k * 6},${-100 + k * 13} C${-40},${-112 + k * 15} ${40},${-112 + k * 15} ${84 - k * 6},${-100 + k * 13}` }, sfib);
  mk('path', { d: 'M-8,-120 L-8,-6 M10,-120 L10,-6', stroke: '#fbeedd', 'stroke-width': 5, opacity: .8 }, sl);   // hueso de la costilla
  const sj = [[-50, -70, 30], [44, -40, 26], [-20, -20, 18], [64, -90, 14]].map(([x, y, w]) => mk('ellipse', { cx: x, cy: y, rx: w, ry: 5, fill: '#fff', opacity: .65 }, sl));
  const drops = [...Array(3)].map((_, i) => ({ c: mk('ellipse', { rx: 6, ry: 9, fill: '#e0a04a', stroke: '#7a3a12', 'stroke-width': 1.5 }, sl), x: -60 + i * 60, ph: i * .33 }));
  Object.assign(C, { jf, sj, drops, sl });
  return C;
}

// plano común del plato terminado (P desde 0 s; P y M desde 3,2 s)
function platoC(sv) {
  seed = 2121;   // semilla fija: el plano común sale idéntico en P y M
  const o = mk('g', {}, sv), o2 = mk('g', {}, o), w = mk('g', {}, o2);
  const inner = mk('g', { transform: 'translate(463,1300) scale(1.05)' }, w);
  const st = [...Array(4)].map(() => mk('path', { fill: 'none', stroke: '#fff2e0', 'stroke-linecap': 'round' }, inner));
  const Fz = fuente34(inner, true);
  const C = cochi34(inner, true);
  // grieta que abre el plato y migas
  const crack = mk('g', { fill: 'none', stroke: '#3a1405', 'stroke-width': 6, 'stroke-linecap': 'round', opacity: 0 }, inner);
  mk('path', { d: 'M150,-204 l-10,34 l14,26 l-10,30 l8,30' }, crack); mk('path', { d: 'M142,-150 l-34,-8 M150,-110 l38,-12 M146,-70 l-30,10', 'stroke-width': 4 }, crack);
  const pl = platoCanto(inner);
  const migas = [...Array(16)].map(() => ({ e: mk('ellipse', { rx: 7, ry: 4.5, fill: '#e0a04a', stroke: '#7a3a12', 'stroke-width': 1.2, opacity: 0 }, inner), a: -Math.PI * (.12 + rnd() * .76), v: 90 + rnd() * 110 }));
  const anim = (lt, t) => {
    st.forEach((pp, i) => { pp.setAttribute('d', steamD(-120 + i * 170, -215, i, t, 170)); pp.setAttribute('opacity', (.16 + .07 * Math.sin(t * 1.3 + i)).toFixed(2)); pp.setAttribute('stroke-width', 13 + i * 3) });
    C.gl.forEach((e, i) => e.setAttribute('opacity', (.22 + .5 * Math.abs(Math.sin(t * 1.6 + i * 1.3))).toFixed(2)));
    C.bubs.forEach((e, i) => e.setAttribute('opacity', (.5 + .5 * Math.sin(t * 3 + i)).toFixed(2)));
    C.jf.concat(C.sj).forEach((e, i) => e.setAttribute('opacity', (.35 + .35 * Math.abs(Math.sin(t * 2.2 + i))).toFixed(2)));
    Fz.glints.forEach((e, i) => e.setAttribute('opacity', (.25 + .2 * Math.sin(t * 2 + i * 2)).toFixed(2)));
    C.drops.forEach(d => { const k = (t * .7 + d.ph) % 1; d.c.setAttribute('cx', d.x); d.c.setAttribute('cy', f1c(10 + k * 28)); d.c.setAttribute('opacity', f1c(k < .85 ? .95 : (1 - k) * 6)) });
  };
  const plate = lt => {   // el plato de canto baja y parte la piel (desde 3,9 s; crujido a 5,0 s), luego sube y se va
    const kp = eInOut(p(lt, CO.plate, CO.crack - CO.plate)), ku = eInOut(p(lt, CO.lift, .7));
    pl.setAttribute('transform', `translate(158,${f1c(lerp(-470, -250, kp) - 140 * ku)}) rotate(${f1c(lerp(-14, 84, kp))})`);
    pl.setAttribute('opacity', f1c((lt > CO.plate - .05 ? 1 : 0) * clamp(p(lt, CO.plate, .25)) * (1 - ku)));
    crack.setAttribute('opacity', f1c(clamp(p(lt, CO.crack - .05, .15) * 2)));
    migas.forEach(m => { const k = p(lt, CO.crack - .05, .8); m.e.setAttribute('cx', f1c(150 + Math.cos(m.a) * m.v * k)); m.e.setAttribute('cy', f1c(-190 + Math.sin(m.a) * m.v * k + 190 * k * k)); m.e.setAttribute('opacity', k > 0 && k < 1 ? .95 : 0) });
  };
  return { o, o2, w, anim, plate, pl };
}

// ================= P · el plato terminado en el fotograma 0 =================
ILL.cochiP = (box, o) => {
  const seed0 = seed;
  const sv = svgPage(box);
  const A = platoC(sv);              // plano general (0–0,9 s y, como plano común, desde 3,2 s)
  const B = platoC(sv);              // plano cerca (0,9–3,2 s), con los lados desvanecidos
  B.o.setAttribute('mask', sv._masks[0]); B.o2.setAttribute('mask', sv._masks[1]);
  seed = seed0;
  return (lt, D, t) => {
    const close = lt >= CO.cut1 && lt < CO.cut;
    A.o.setAttribute('opacity', close ? 0 : 1); B.o.setAttribute('opacity', close ? 1 : 0);
    if (close) {   // recorre la piel desde la cabeza hasta la carne abierta, muy cerca
      const k = eInOut(p(lt, CO.cut1, CO.cut - CO.cut1));
      cam(B.w, lerp(830, 330, k), lerp(1150, 1330, k), lerp(1.75, 1.95, k), lerp(-3, 2, k), 540, 1300);
      B.anim(lt, t); B.plate(0);
    } else if (lt < CO.cut1) {
      cam(A.w, 540, 1290, lerp(.97, 1.0, eOut(p(lt, 0, CO.cut1))), lerp(-1.2, 0, p(lt, 0, CO.cut1)));
      A.anim(lt, t); A.plate(0);
    } else comun(A, lt, t);
  };
};
// el plano común: el cochinillo entero en su fuente, la cámara se acerca despacio; el plato parte la piel
function comun(A, lt, t) {
  const k = p(lt, CO.cut, 4);
  cam(A.w, 540, 1270, lerp(.97, 1.02, eInOut(k)), lerp(1.4, 0, k));
  A.anim(lt, t); A.plate(lt);
}

// mano que agarra la brocha (origen = punta de las cerdas; el antebrazo sube hacia la derecha y la manga se desvanece)
function manoBrocha(par) {
  const g = mk('g', {}, par), id = ++uid;
  mk('defs', {}, g).innerHTML = `<linearGradient id="mn${id}" x1="0" x2="1" y1="1" y2="0"><stop offset="0" stop-color="#7a2a18"/><stop offset=".25" stop-color="#7a2a18"/><stop offset=".6" stop-color="#7a2a18" stop-opacity="0"/></linearGradient>`;
  mk('ellipse', { cx: 8, cy: 6, rx: 44, ry: 10, fill: '#fff6e0', opacity: .55 }, g);                           // manteca en la punta
  mk('path', { d: 'M-34,-4 L34,-4 L28,-72 L-28,-72Z', fill: '#f2e6c8', stroke: TIN, 'stroke-width': 4, 'stroke-linejoin': 'round' }, g);   // cerdas
  mk('path', { d: 'M-22,-8 L-18,-66 M-6,-8 L-6,-66 M8,-8 L6,-66 M22,-8 L18,-66', stroke: '#d8c9a2', 'stroke-width': 3 }, g);
  mk('path', { d: 'M-30,-4 Q0,10 30,-4', fill: 'none', stroke: '#fff', 'stroke-width': 6, opacity: .8 }, g);
  mk('rect', { x: -32, y: -96, width: 64, height: 26, rx: 5, fill: '#c9cfd4', stroke: TIN, 'stroke-width': 4 }, g);   // virola
  const h = mk('g', { transform: 'rotate(35 0 -96)' }, g);
  mk('rect', { x: -11, y: -300, width: 22, height: 210, rx: 11, fill: '#a06a3a', stroke: TIN, 'stroke-width': 4 }, h);   // mango
  mk('path', { d: 'M40,-330 L190,-480 L300,-380 L150,-230 Z', fill: `url(#mn${id})` }, h);                                // manga
  mk('path', { d: 'M20,-250 L140,-370 L200,-310 L80,-190 Z', fill: '#f2c29b', stroke: TIN, 'stroke-width': 5, 'stroke-linejoin': 'round' }, h);   // muñeca
  mk('rect', { x: -60, y: -270, width: 120, height: 104, rx: 42, fill: '#f2c29b', stroke: TIN, 'stroke-width': 6 }, h);  // puño
  for (let i = 0; i < 4; i++) mk('rect', { x: -76, y: -262 + i * 24, width: 62, height: 26, rx: 13, fill: '#f6cda9', stroke: TIN, 'stroke-width': 4 }, h);  // dedos
  mk('path', { d: 'M-4,-272 C32,-292 66,-278 62,-250 C56,-234 30,-240 10,-246 Z', fill: '#f6cda9', stroke: TIN, 'stroke-width': 4, 'stroke-linejoin': 'round' }, h);  // pulgar
  return g;
}

// ================= M · la mano pinta la piel con manteca en el fotograma 0; el plato entra a los 3,2 s =================
ILL.cochiM = (box, o) => {
  const seed0 = seed;
  const sv = svgPage(box);
  const A = platoC(sv);              // el plano común (desde 3,2 s), idéntico al de P
  seed = 777;
  const mk2 = masked => {   // el cochinillo a medio asar, piel arriba y pinchada, con la brocha
    const o = mk('g', {}, sv), o2 = mk('g', {}, o), w = mk('g', {}, o2); if (masked) { o.setAttribute('mask', sv._masks[0]); o2.setAttribute('mask', sv._masks[1]) }
    const inner = mk('g', { transform: 'translate(463,1300) scale(1.05)' }, w);
    const Fz = fuente34(inner, false);
    const C = cochi34(inner, false);
    const trail = mk('path', { d: 'M-380,-150 C-250,-196 -60,-206 120,-200 C230,-196 300,-180 340,-160', fill: 'none', stroke: '#fff6dc', 'stroke-width': 26, 'stroke-linecap': 'round', opacity: .55 }, C.sk);
    const trail2 = mk('path', { d: 'M-380,-150 C-250,-196 -60,-206 120,-200 C230,-196 300,-180 340,-160', fill: 'none', stroke: '#fff', 'stroke-width': 7, 'stroke-linecap': 'round', opacity: .8 }, C.sk);
    const len = 780; [trail, trail2].forEach(e => e.setAttribute('stroke-dasharray', `${len} ${len}`));
    const drips = [...Array(5)].map((_, i) => mk('ellipse', { rx: 6, ry: 8, fill: '#fff6dc', stroke: '#c9a06a', 'stroke-width': 1.5, opacity: 0 }, inner));
    const hand = manoBrocha(inner);
    const st = [...Array(3)].map(() => mk('path', { fill: 'none', stroke: '#fff2e0', 'stroke-linecap': 'round' }, inner));
    return { o, w, set(k, t) {   // k: avance de la pasada de brocha (0 → 1, de la grupa a la cabeza)
      const x = lerp(-380, 330, k), y = -150 - 52 * Math.sin(Math.PI * clamp((x + 380) / 760)) + 6 * Math.sin(t * 9);
      tf2(hand, x, y + 4, lerp(-12, 6, k));
      [trail, trail2].forEach(e => e.setAttribute('stroke-dashoffset', f1c(len * (1 - k))));
      drips.forEach((d, i) => { const ph = (t * 1.1 + i * .2) % 1; d.setAttribute('cx', f1c(x - 30 - i * 26)); d.setAttribute('cy', f1c(y + 10 + ph * 60)); d.setAttribute('opacity', f1c((1 - ph) * .9)) });
      C.gl.forEach((e, i) => { const ex = +e.getAttribute('cx'); e.setAttribute('opacity', ex < x - 20 ? (.3 + .3 * Math.abs(Math.sin(t * 2 + i))).toFixed(2) : 0) });
      C.sheen.setAttribute('opacity', (.12 + .2 * k).toFixed(2));
      st.forEach((pp, i) => { pp.setAttribute('d', steamD(-200 + i * 220, -215, i, t, 140)); pp.setAttribute('opacity', (.12 + .05 * Math.sin(t * 1.3 + i)).toFixed(2)); pp.setAttribute('stroke-width', 12 + i * 3) });
      Fz.glints.forEach((e, i) => e.setAttribute('opacity', (.2 + .15 * Math.sin(t * 2 + i * 2)).toFixed(2)));
    } };
  };
  const MA = mk2(false), MB = mk2(true);
  seed = seed0;
  return (lt, D, t) => {
    const a = lt < CO.cut1, b = lt >= CO.cut1 && lt < CO.cut;
    MA.o.setAttribute('opacity', a ? 1 : 0); MB.o.setAttribute('opacity', b ? 1 : 0); A.o.setAttribute('opacity', a || b ? 0 : 1);
    if (a) {   // plano general: la brocha empieza la pasada por la grupa
      cam(MA.w, 540, 1270, lerp(.92, .95, eOut(p(lt, 0, CO.cut1))), lerp(-1.5, 0, p(lt, 0, CO.cut1)));
      MA.set(lerp(.14, .24, p(lt, 0, CO.cut1)), t);
    } else if (b) {   // plano cerca: la cámara sigue a la brocha, que deja la piel brillante
      const k = eInOut(p(lt, CO.cut1, CO.cut - CO.cut1)), kk = lerp(.26, .95, k);
      const wx = 463 + 1.05 * lerp(-380, 330, kk);
      cam(MB.w, wx - 40, 1150, 1.55, lerp(2, -2, k), 540, 1420);
      MB.set(kk, t);
    } else comun(A, lt, t);
  };
};
const tf2 = (g, x, y, r) => g.setAttribute('transform', `translate(${f1c(x)},${f1c(y)}) rotate(${f1c(r)})`);
