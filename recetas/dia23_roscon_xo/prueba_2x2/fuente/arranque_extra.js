// ==== Prueba 2×2 (reels de prueba): se añade DETRÁS del custom.js del día 23, solo en las cuatro versiones ====
// Variable 1, el arranque visual de la escena 1. Rótulo, subtítulo, atribución («Inspirado en el roscón de Dabiz Muñoz
// (DiverXO, 3 estrellas Michelin)», el mismo div y el mismo texto que ILL.portada del feed), chip «Guárdalo para Reyes»
// y voz: los del feed, iguales en P y M. Solo cambia el dibujo de 0 a 3,2 s.
//   P: el plato terminado en el fotograma 0. Plano NUEVO (el feed lo enseña entero, sin cortar, más pequeño): el roscón
//      en tres cuartos, grande, con volumen (corona abombada, costados y el anillo de chantilly que asoma), una porción
//      ya cortada que enseña la miga esponjosa y el relleno rosa, brillo del almíbar, azúcar perlado, jengibre confitado
//      y lima. La porción, de pie delante, de cara. Corte a 0,9 s: plano cerca que recorre el corte y baja a la porción.
//   M: una mano forma el aro de masa en el fotograma 0 (dos dedos dentro del agujero, que gira y se agranda, harina);
//      corte a 0,9 s a un plano cerca de la mano y el agujero. A los 3,2 s, corte al plato terminado.
// Desde 3,2 s, P y M muestran exactamente el mismo plano (platoR, semilla fija): el roscón cortado, la cámara se acerca
// despacio y un cuchillo baja y marca otra porción (3,9–5,4 s).
// Zona libre: por debajo de la atribución (acaba hacia y = 835). Los planos cerca llevan una máscara que desvanece los
// lados y la parte de arriba: nada toca los bordes ni el texto.
// Dibujo del roscón: anillo en 3D de verdad (perfil girado en 150 rebanadas, ordenadas de atrás adelante, con caras
// ocultas descartadas y luz difusa + especular), proyectado en tres cuartos.

const RO = { cut1: 0.9, cut: 3.2, knife: 3.9, slice: 4.75, lift: 5.4 };
const r1 = n => (+n).toFixed(1);
const rcam = (g, fx, fy, s, r = 0, cx = 540, cy = 1300) =>
  g.setAttribute('transform', `translate(${cx},${cy}) scale(${s.toFixed(4)}) rotate(${r.toFixed(2)}) translate(${-fx},${-fy})`);

function rPage(box) {
  const s = document.createElementNS(NS, 'svg');
  s.setAttribute('viewBox', '0 0 1080 1920');
  s.style.cssText = 'position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden';
  box.appendChild(s);
  const id = ++uid, defs = mk('defs', {}, s);
  defs.innerHTML = `<linearGradient id="rmg${id}" x1="0" x2="1080" y1="0" y2="0" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#000"/><stop offset=".045" stop-color="#000"/><stop offset=".13" stop-color="#fff"/><stop offset=".87" stop-color="#fff"/><stop offset=".955" stop-color="#000"/><stop offset="1" stop-color="#000"/></linearGradient>
    <linearGradient id="rmv${id}" x1="0" x2="0" y1="850" y2="1660" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="#000"/><stop offset=".09" stop-color="#fff"/><stop offset=".88" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>
    <mask id="rmk${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="1080" height="1920"><rect width="1080" height="1920" fill="url(#rmg${id})"/></mask>
    <mask id="rmvv${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="1080" height="1920"><rect width="1080" height="1920" fill="url(#rmv${id})"/></mask>`;
  s._masks = [`url(#rmk${id})`, `url(#rmvv${id})`];
  return s;
}

// ---- proyección: x3 = cos·r·RA, y3 = sin·r·RA (profundidad, + hacia quien mira), z hacia arriba ----
const RA = 330, KY = .45, KZ = .9;
const prj = (x3, y3, z) => [x3, y3 * KY - z * KZ];
const V3 = (() => { const v = [0, .45, .9], n = Math.hypot(...v); return v.map(a => a / n) })();
const L3 = (() => { const v = [-.55, .55, .85], n = Math.hypot(...v); return v.map(a => a / n) })();
const H3 = (() => { const v = L3.map((a, i) => a + V3[i]), n = Math.hypot(...v); return v.map(a => a / n) })();
// perfil del roscón relleno (r en radios, z en px) y material de cada tramo: c costra de abajo, n chantilly, t corona dorada
const PROF = [[.42, 0], [1, 0], [1.025, 14], [1.03, 30], [1, 40], [1.07, 46], [1.078, 56], [1.02, 64], [1, 70], [.96, 88], [.88, 100], [.76, 107],
  [.64, 105], [.54, 95], [.47, 79], [.445, 66], [.41, 58], [.41, 47], [.43, 40], [.42, 20]];
const MATS = ['x', 'c', 'c', 'c', 'n', 'n', 'n', 't', 't', 't', 't', 't', 't', 't', 't', 'n', 'n', 'n', 'c', 'c'];
// perfil de la masa cruda (aro que se está formando): más bajo y redondo, sin relleno
const PROFM = [[.5, 0], [.95, 0], [1, 14], [1.01, 32], [.97, 50], [.88, 62], [.75, 66], [.62, 62], [.54, 50], [.5, 32], [.49, 14]];
const MATSM = ['x', 'm', 'm', 'm', 'm', 'm', 'm', 'm', 'm', 'm', 'm'];
const TOPZ = r => { let best = 0; for (let i = 8; i < 15; i++) { const [a, za] = PROF[i], [b, zb] = PROF[i + 1]; if ((r - a) * (r - b) <= 0) best = Math.max(best, lerp(za, zb, (r - a) / ((b - a) || 1))) } return best };

const RCOL = {
  t: ['#7a3608', '#d4802c', '#ffe2a6'], c: ['#6e3410', '#c27234', '#f0b070'], n: ['#c9587a', '#ff9fb7', '#ffe3ea'],
  m: ['#b39264', '#f3e0bd', '#fff6e4'], x: ['#000000', '#000000', '#000000'] };
const mix3 = (c, k, s) => { const base = k < .5 ? hexMix(c[0], c[1], k * 2) : hexMix(c[1], hexMix(c[1], c[2], .5), (k - .5) * 2); return s > 0 ? hexMix(base, c[2], Math.min(1, s)) : base };

// anillo en rebanadas. o: { prof, mats, cut: [θa, θb] en grados (porción quitada) o null, mid: función(grupo) que dibuja algo
// entre la mitad de atrás y la de delante, tops: adornos }. Devuelve { g, faceA (grupo de la cara de corte), slices }
function anillo3D(par, o) {
  const g = mk('g', {}, par), P = o.prof, M = o.mats, N = o.n || 150, gloss = o.gloss ?? 1;
  const cut = o.cut ? o.cut.map(a => a * Math.PI / 180) : null;
  const inCut = th => { if (!cut) return false; let a = ((th % 6.2832) + 6.2832) % 6.2832; return a > cut[0] && a < cut[1] };
  const list = [];
  for (let i = 0; i < N; i++) {
    const t0 = i / N * 6.2832, t1 = (i + 1) / N * 6.2832, tm = (t0 + t1) / 2;
    if (inCut(tm)) continue;
    list.push({ t0, t1, tm, d: Math.sin(tm) });
  }
  if (cut) list.push({ face: 0, d: Math.sin(cut[0]) - .001 }, { face: 1, d: Math.sin(cut[1]) - .001 });
  if (o.mid) list.push({ mid: 1, d: 0 });
  list.sort((a, b) => a.d - b.d);
  const tops = o.tops || [];
  const out = { g, faces: [], groups: [] };
  for (const it of list) {
    const sg = mk('g', {}, g);
    if (it.mid) { o.mid(sg); continue }
    if (it.face !== undefined) { const th = cut[it.face]; if ((it.face === 0 ? Math.cos(th) : -Math.cos(th)) > 0) out.faces.push(caraCorte(sg, th, o)); continue }
    const { t0, t1, tm } = it, c0 = Math.cos(t0), s0 = Math.sin(t0), c1 = Math.cos(t1), s1 = Math.sin(t1);
    for (let j = 0; j < P.length; j++) {
      const m = M[(j + 1) % P.length]; if (m === 'x') continue;
      const [ra, za] = P[j], [rb, zb] = P[(j + 1) % P.length];
      const dr = (rb - ra) * RA, dz = zb - za, nl = Math.hypot(dr, dz) || 1, nr = dz / nl, nz = -dr / nl;
      const n = [Math.cos(tm) * nr, Math.sin(tm) * nr, nz];
      if (n[0] * V3[0] + n[1] * V3[1] + n[2] * V3[2] <= 0.005) continue;
      const dif = clamp(n[0] * L3[0] + n[1] * L3[1] + n[2] * L3[2]), spec = Math.pow(clamp(n[0] * H3[0] + n[1] * H3[1] + n[2] * H3[2]), 22);
      const k = clamp(.22 + .85 * dif), s = (m === 't' ? .95 : m === 'n' ? .45 : m === 'm' ? .15 : .3) * spec * gloss;
      const q = [prj(c0 * ra * RA, s0 * ra * RA, za), prj(c1 * ra * RA, s1 * ra * RA, za), prj(c1 * rb * RA, s1 * rb * RA, zb), prj(c0 * rb * RA, s0 * rb * RA, zb)];
      const col = mix3(RCOL[m], k, s);
      mk('polygon', { points: q.map(v => v.map(r1).join(',')).join(' '), fill: col, stroke: col, 'stroke-width': 1.2, 'stroke-linejoin': 'round' }, sg);
    }
    for (const tp of tops) if (tp.th >= t0 && tp.th < t1 && !inCut(tp.th)) tp.draw(sg);
    out.groups.push({ sg, tm });
  }
  return out;
}

// cara de corte en el ángulo th: el perfil visto de lado (miga, chantilly, costra), dibujado en coordenadas (u = r·RA, v = z)
function caraCorte(par, th, o, mtx) {
  const id = ++uid, P = o.prof;
  const m = mtx || [Math.cos(th), Math.sin(th) * KY, 0, -KZ, 0, 0];
  const g = mk('g', { transform: `matrix(${m.map(v => v.toFixed(4)).join(',')})` }, par);
  const d = 'M' + P.map(([r, z]) => `${r1(r * RA)},${r1(z)}`).join(' L') + 'Z';
  mk('defs', {}, g).innerHTML = `<clipPath id="rcc${id}"><path d="${d}"/></clipPath>
    <linearGradient id="rmi${id}" x1="0" y1="0" x2="0" y2="110" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff0c8"/><stop offset="1" stop-color="#f0c98a"/></linearGradient>`;
  mk('path', { d, fill: `url(#rmi${id})` }, g);
  const inn = mk('g', { 'clip-path': `url(#rcc${id})` }, g);
  // miga esponjosa: alveolos
  const s0 = seed; seed = 5150 + Math.round(th * 100);
  for (let k = 0; k < 70; k++) { const u = lerp(.43, 1.02, rnd()) * RA, v = rnd() * 110; if (v > 38 && v < 68) continue;
    mk('ellipse', { cx: r1(u), cy: r1(v), rx: r1(2 + rnd() * 5), ry: r1(1.5 + rnd() * 3.5), fill: '#d9a85e', opacity: (.35 + rnd() * .4).toFixed(2) }, inn) }
  seed = s0;
  // relleno de chantilly de guayaba, con su ola
  let w = `M${.38 * RA},40`; for (let u = .38; u <= 1.1; u += .04) w += ` L${r1(u * RA)},${r1(40 + 3 * Math.sin(u * 40))}`;
  for (let u = 1.1; u >= .38; u -= .04) w += ` L${r1(u * RA)},${r1(66 + 3 * Math.sin(u * 33 + 1))}`;
  mk('path', { d: w + 'Z', fill: '#ff9fb7' }, inn);
  mk('path', { d: `M${.45 * RA},52 L${1.05 * RA},50`, stroke: '#ffe3ea', 'stroke-width': 5, 'stroke-linecap': 'round', opacity: .8 }, inn);
  for (let k = 0; k < 9; k++) mk('circle', { cx: r1(lerp(.48, 1, k / 8) * RA), cy: r1(50 + 6 * Math.sin(k * 2.3)), r: 2.6, fill: '#d8264a', opacity: .55 }, inn);   // chile y guayaba
  // costra: corona dorada (arriba) y base tostada
  const top = 'M' + P.slice(7, 16).map(([r, z]) => `${r1(r * RA)},${r1(z)}`).join(' L');
  mk('path', { d: top, fill: 'none', stroke: '#b5601c', 'stroke-width': 9, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', 'clip-path': `url(#rcc${id})` }, g);
  mk('path', { d: `M${P[18][0] * RA},40 L${P[19][0] * RA},20 L${P[0][0] * RA},0 L${RA},0 L${P[2][0] * RA},14 L${P[3][0] * RA},30 L${RA},40`, fill: 'none', stroke: '#a85a22', 'stroke-width': 7, 'stroke-linejoin': 'round', 'clip-path': `url(#rcc${id})` }, g);
  return g;
}

// adornos sobre la corona: azúcar perlado, jengibre confitado (dados de ámbar con brillo) y ralladura de lima
function adornos(n0 = 7771) {
  const s0 = seed; seed = n0; const T = [];
  const put = (th, r, fn) => { const z = TOPZ(r), [x, y] = prj(Math.cos(th) * r * RA, Math.sin(th) * r * RA, z); T.push({ th: ((th % 6.2832) + 6.2832) % 6.2832, draw: sg => fn(sg, x, y) }) };
  for (let k = 0; k < 70; k++) put(rnd() * 6.2832, lerp(.56, .97, rnd()), (sg, x, y) => mk('ellipse', { cx: r1(x), cy: r1(y), rx: 6.5, ry: 4.5, fill: '#fffaf2', stroke: '#e7d8c4', 'stroke-width': 1.2 }, sg));
  for (let k = 0; k < 22; k++) { const rot = rnd() * 40 - 20; put(k / 22 * 6.2832 + rnd() * .15, lerp(.68, .82, rnd()), (sg, x, y) => {
    const e = mk('g', { transform: `translate(${r1(x)},${r1(y - 4)}) rotate(${r1(rot)})` }, sg);
    mk('rect', { x: -15, y: -11, width: 30, height: 24, rx: 6, fill: '#d6951f', stroke: '#8a5a12', 'stroke-width': 2 }, e);
    mk('rect', { x: -12, y: -11, width: 24, height: 12, rx: 5, fill: '#f8d36c' }, e);
    mk('ellipse', { cx: -4, cy: -6, rx: 6, ry: 2.5, fill: '#fff', opacity: .8 }, e) }) }
  for (let k = 0; k < 50; k++) { const rot = rnd() * 180; put(rnd() * 6.2832, lerp(.55, .97, rnd()), (sg, x, y) => mk('rect', { x: r1(x), y: r1(y), width: 11, height: 4, rx: 2, fill: '#a8d84e', transform: `rotate(${r1(rot)} ${r1(x)} ${r1(y)})` }, sg)) }
  seed = s0; return T;
}

// plato grande de loza con filo rosa
function platoR(par, rx, ry) {
  const g = mk('g', {}, par);
  mk('ellipse', { cx: 0, cy: 26, rx: rx + 10, ry: ry + 10, fill: 'rgba(0,0,0,.4)' }, g);
  mk('ellipse', { cx: 0, cy: 8, rx, ry, fill: '#cfc4bd' }, g);
  mk('ellipse', { cx: 0, cy: 0, rx, ry, fill: '#f7f1ec', stroke: '#d9ccc4', 'stroke-width': 4 }, g);
  mk('ellipse', { cx: 0, cy: 8, rx: rx * .8, ry: ry * .76, fill: '#ece3da' }, g);
  mk('ellipse', { cx: 0, cy: 0, rx: rx - 16, ry: ry - 10, fill: 'none', stroke: '#FF8FAB', 'stroke-width': 4, opacity: .65 }, g);
  return g;
}

// la porción cortada, de pie y de cara (cara de corte hacia quien mira), con su costado de costra detrás
function porcionR(par, x, y, s) {
  const g = mk('g', { transform: `translate(${x},${y}) scale(${s})` }, par);
  mk('ellipse', { cx: 0, cy: 6, rx: 190, ry: 58, fill: 'rgba(0,0,0,.35)' }, g);
  mk('ellipse', { cx: 0, cy: 0, rx: 180, ry: 54, fill: '#f7f1ec', stroke: '#d9ccc4', 'stroke-width': 4 }, g);
  mk('ellipse', { cx: 0, cy: 0, rx: 150, ry: 42, fill: 'none', stroke: '#FF8FAB', 'stroke-width': 3, opacity: .6 }, g);
  const ox = -(.42 + 1.078) / 2 * RA;
  const back = mk('g', { transform: `translate(${ox + 34},-14)` }, g);       // costado: la costra dorada que se ve detrás
  const P = PROF, dpath = 'M' + P.map(([r, z]) => `${r1(r * RA)},${r1(-z * KZ)}`).join(' L') + 'Z';
  mk('path', { d: dpath, fill: '#b8641f', stroke: '#7a3608', 'stroke-width': 3 }, back);
  mk('path', { d: 'M' + P.slice(7, 16).map(([r, z]) => `${r1(r * RA)},${r1(-z * KZ)}`).join(' L'), fill: 'none', stroke: '#ffd48a', 'stroke-width': 5, opacity: .6 }, back);
  for (let k = 0; k < 9; k++) mk('ellipse', { cx: r1((.6 + k * .045) * RA), cy: r1(-TOPZ(.6 + k * .045) * KZ - 3), rx: 6, ry: 4, fill: '#fffaf2' }, back);
  mk('rect', { x: r1(.74 * RA), y: r1(-TOPZ(.74) * KZ - 14), width: 26, height: 20, rx: 5, fill: '#d6951f', stroke: '#8a5a12', 'stroke-width': 2 }, back);
  const front = mk('g', { transform: `translate(${ox},0)` }, g);
  caraCorte(front, 0, { prof: PROF }, [1, 0, 0, -KZ, 0, 0]);
  const gl = [[.6, 22], [.95, 18]].map(([u, v]) => mk('ellipse', { cx: r1(ox + u * RA), cy: -v, rx: 16, ry: 4, fill: '#fff', opacity: .6 }, g));
  return { g, gl };
}

// cuchillo (origen = filo, en el punto de corte)
function cuchilloR(par) {
  const g = mk('g', {}, par);
  mk('path', { d: 'M-10,0 L-10,-230 Q40,-220 46,-140 L30,0Z', fill: '#dfe5ea', stroke: '#6d7a85', 'stroke-width': 4, 'stroke-linejoin': 'round' }, g);
  mk('path', { d: 'M0,-210 L0,-20', stroke: '#fff', 'stroke-width': 6, opacity: .7 }, g);
  mk('rect', { x: -20, y: -370, width: 40, height: 150, rx: 14, fill: '#3a2a22', stroke: '#1a0e08', 'stroke-width': 4 }, g);
  mk('circle', { cx: 0, cy: -340, r: 5, fill: '#c9cfd4' }, g); mk('circle', { cx: 0, cy: -260, r: 5, fill: '#c9cfd4' }, g);
  return g;
}

// destellos alrededor (como en la portada del feed), siempre lejos de los bordes y por debajo del texto
function destellosR(par, P) { return P.map(([x, y]) => ({ e: destello(par), x, y })) }
const destAnim = (D, t) => D.forEach((d, i) => { const k = .5 + .5 * Math.sin(t * 2.2 + i * 1.7); d.e.setAttribute('opacity', (.25 + .6 * k).toFixed(2)); d.e.setAttribute('transform', `translate(${d.x},${d.y}) scale(${(.6 + .5 * k).toFixed(2)})`) });

// plano del plato terminado (P desde 0 s; P y M desde 3,2 s). Mundo: el centro del roscón en (0,0).
const CUT = [18, 72], CUT2 = 104;
function platoRos(sv) {
  seed = 2323;   // semilla fija: el plano común sale idéntico en P y M
  const o = mk('g', {}, sv), o2 = mk('g', {}, o), w = mk('g', {}, o2);
  const inner = mk('g', { transform: 'translate(540,1150) scale(1.3)' }, w);
  platoR(inner, 345, 172);
  // guarnición: media guayaba y una lima detrás, en el plato
  guayabaMedia(inner, -285, -40, .6); limaFruta(inner, 285, -44, .52);
  const R = anillo3D(inner, { prof: PROF, mats: MATS, cut: CUT, tops: adornos() });
  // brillos de almíbar que laten en la corona (parte de atrás, la que más luz coge)
  const gl = [[-2.2, .74], [-1.6, .8], [-1.0, .76], [-2.7, .7], [2.6, .8], [3.0, .72]].map(([th, r]) => {
    const [x, y] = prj(Math.cos(th) * r * RA, Math.sin(th) * r * RA, TOPZ(r) + 2);
    return mk('ellipse', { cx: r1(x), cy: r1(y), rx: 26, ry: 5, fill: '#fff8e8', opacity: .5, transform: `rotate(${r1(Math.cos(th) * 12)} ${r1(x)} ${r1(y)})` }, inner) });
  const cutL = mk('path', { fill: 'none', stroke: '#7a3608', 'stroke-width': 5, 'stroke-linecap': 'round', opacity: 0 }, inner);
  { const th = CUT2 * Math.PI / 180, q = [.45, .55, .65, .76, .88, .95, .99].map(r => prj(Math.cos(th) * r * RA, Math.sin(th) * r * RA, TOPZ(r) - 1));
    cutL.setAttribute('d', 'M' + q.map(v => v.map(r1).join(',')).join(' L')) }
  const Po = porcionR(inner, 150, 285, .9);
  const dest = destellosR(inner, [[-320, -110], [320, -120], [-250, 200], [-315, 130]]);
  const kn = cuchilloR(inner);
  const kt = prj(Math.cos(CUT2 * Math.PI / 180) * .8 * RA, Math.sin(CUT2 * Math.PI / 180) * .8 * RA, TOPZ(.8));
  const anim = (lt, t) => {
    gl.concat(Po.gl).forEach((e, i) => e.setAttribute('opacity', (.25 + .55 * Math.abs(Math.sin(t * 1.6 + i * 1.3))).toFixed(2)));
    destAnim(dest, t);
  };
  const knife = lt => {   // el cuchillo entra por la derecha (por debajo del rótulo), baja a la corona y marca otra porción; luego se va
    const kd = eInOut(p(lt, RO.knife, RO.slice - RO.knife)), ku = eInOut(p(lt, RO.lift, .6));
    kn.setAttribute('transform', `translate(${r1(lerp(kt[0] + 210, kt[0], kd) + 220 * ku)},${r1(lerp(kt[1] - 70, kt[1], kd) - 20 * ku)}) rotate(${r1(lerp(22, 0, kd) + 18 * ku)}) scale(.62)`);
    kn.setAttribute('opacity', r1((lt > RO.knife - .05 ? 1 : 0) * clamp(p(lt, RO.knife, .25)) * (1 - ku)));
    cutL.setAttribute('opacity', r1(clamp(p(lt, RO.slice - .05, .2)) * .85));
  };
  return { o, o2, w, anim, knife };
}

// la atribución y el chip del feed, iguales en P y M (mismo div, mismo texto, misma clase que ILL.portada)
function rotuloFeed(box) {
  div('atribRX', 'Inspirado en el roscón de <b>Dabiz Muñoz</b><br>(DiverXO, <b>3</b> estrellas Michelin)', `top:740px`, box);
  tagRX(box, '🔖', 'Guárdalo para Reyes', `left:50%;top:1700px;transform:translateX(-50%)`);
}

// ================= P · el plato terminado en el fotograma 0 =================
ILL.rosP = (box, o) => {
  const seed0 = seed;
  const sv = rPage(box);
  const A = platoRos(sv);              // plano general (0–0,9 s y, como plano común, desde 3,2 s)
  const B = platoRos(sv);              // plano cerca (0,9–3,2 s), con los lados y la parte de arriba desvanecidos
  B.o.setAttribute('mask', sv._masks[0]); B.o2.setAttribute('mask', sv._masks[1]);
  seed = seed0;
  rotuloFeed(box);
  return (lt, D, t) => {
    const close = lt >= RO.cut1 && lt < RO.cut;
    A.o.setAttribute('opacity', close ? 0 : 1); B.o.setAttribute('opacity', close ? 1 : 0);
    if (close) {   // recorre el corte (miga y relleno) y baja a la porción de pie
      const k = eInOut(p(lt, RO.cut1, RO.cut - RO.cut1));
      rcam(B.w, lerp(800, 830, k), lerp(1170, 1440, k), lerp(2.0, 2.15, k), lerp(-2, 2, k), 540, 1330);
      B.anim(lt, t); B.knife(0);
    } else if (lt < RO.cut1) {
      rcam(A.w, 540, 1200, lerp(1.0, 1.03, eOut(p(lt, 0, RO.cut1))), lerp(-1.2, 0, p(lt, 0, RO.cut1)), 540, 1200);
      A.anim(lt, t); A.knife(0);
    } else comunR(A, lt, t);
  };
};
// el plano común: el roscón en su plato, la cámara se acerca despacio; el cuchillo marca otra porción
function comunR(A, lt, t) {
  const k = p(lt, RO.cut, 4);
  rcam(A.w, 540, 1200, lerp(1.01, 1.06, eInOut(k)), lerp(1.2, 0, k), 540, 1200);
  A.anim(lt, t); A.knife(lt);
}

// ---- mano que forma el aro: dos dedos dentro del agujero, el pulgar fuera; el antebrazo sale por la derecha (manga
// oscura que se desvanece antes del borde). Origen = yemas de los dedos.
function manoAro(par) {
  const g = mk('g', {}, par), id = ++uid;
  mk('defs', {}, g).innerHTML = `<linearGradient id="rma${id}" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#2a1a3a"/><stop offset=".45" stop-color="#2a1a3a"/><stop offset=".95" stop-color="#2a1a3a" stop-opacity="0"/></linearGradient>`;
  mk('path', { d: 'M110,-190 L420,-250 L440,-110 L140,-80 Z', fill: `url(#rma${id})` }, g);                                  // manga
  mk('path', { d: 'M70,-170 L170,-190 L190,-90 L90,-70 Z', fill: '#f0bf98', stroke: '#5a2a1a', 'stroke-width': 5, 'stroke-linejoin': 'round' }, g);   // muñeca
  mk('path', { d: 'M-40,-150 Q20,-200 100,-176 Q130,-120 110,-70 Q40,-40 -30,-70 Z', fill: '#f2c4a0', stroke: '#5a2a1a', 'stroke-width': 6, 'stroke-linejoin': 'round' }, g);   // dorso
  mk('path', { d: 'M-10,-150 Q30,-170 70,-160', fill: 'none', stroke: '#d9a07c', 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
  // dedos índice y corazón, hacia abajo, metidos en el agujero (las yemas, en el origen)
  mk('path', { d: 'M-42,-110 Q-46,-40 -30,4 Q-14,14 0,2 Q-4,-50 4,-100 Z', fill: '#f6cba8', stroke: '#5a2a1a', 'stroke-width': 5, 'stroke-linejoin': 'round' }, g);
  mk('path', { d: 'M2,-100 Q4,-40 18,10 Q34,18 44,4 Q34,-50 40,-96 Z', fill: '#f2c4a0', stroke: '#5a2a1a', 'stroke-width': 5, 'stroke-linejoin': 'round' }, g);
  mk('path', { d: 'M-34,-70 q12,4 24,0 M10,-66 q12,4 24,0', fill: 'none', stroke: '#c98d6a', 'stroke-width': 3 }, g);
  return g;
}
// pulgar por encima de la corona del aro (delante), para que se vea que la mano lo agarra
function pulgarAro(par) {
  const g = mk('g', {}, par);
  mk('path', { d: 'M0,0 Q-50,-6 -70,20 Q-60,44 -20,40 Q10,34 20,14 Z', fill: '#f6cba8', stroke: '#5a2a1a', 'stroke-width': 5, 'stroke-linejoin': 'round' }, g);
  mk('path', { d: 'M-58,22 q8,-12 22,-12', fill: 'none', stroke: '#fff2e6', 'stroke-width': 4, 'stroke-linecap': 'round', opacity: .7 }, g);
  return g;
}

// ================= M · la mano forma el aro en el fotograma 0; el plato entra a los 3,2 s =================
ILL.rosM = (box, o) => {
  const seed0 = seed;
  const sv = rPage(box);
  const A = platoRos(sv);              // el plano común (desde 3,2 s), idéntico al de P
  seed = 909;
  const mk2 = masked => {
    const o = mk('g', {}, sv), o2 = mk('g', {}, o), w = mk('g', {}, o2); if (masked) { o.setAttribute('mask', sv._masks[0]); o2.setAttribute('mask', sv._masks[1]) }
    const inner = mk('g', { transform: 'translate(540,1230) scale(1.3)' }, w);
    // tabla de madera enharinada
    mk('ellipse', { cx: 0, cy: 30, rx: 375, ry: 190, fill: 'rgba(0,0,0,.4)' }, inner);
    mk('ellipse', { cx: 0, cy: 10, rx: 365, ry: 182, fill: '#9a6a3e' }, inner);
    mk('ellipse', { cx: 0, cy: 0, rx: 365, ry: 182, fill: '#c8925a', stroke: '#8a5a2e', 'stroke-width': 4 }, inner);
    for (let k = 0; k < 7; k++) mk('path', { d: `M${-330 + k * 20},${-90 + k * 32} Q0,${-80 + k * 32} ${330 - k * 20},${-96 + k * 32}`, fill: 'none', stroke: '#b07c48', 'stroke-width': 3, opacity: .6 }, inner);
    const harina = mk('g', {}, inner);
    for (let k = 0; k < 90; k++) { const a = rnd() * 6.2832, r = Math.sqrt(rnd()); mk('circle', { cx: r1(Math.cos(a) * r * 360), cy: r1(Math.sin(a) * r * 170), r: r1(2 + rnd() * 4), fill: '#fbf5ea', opacity: (.4 + rnd() * .5).toFixed(2) }, harina) }
    const ringG = mk('g', {}, inner);
    let hand, thumb;
    const R = anillo3D(ringG, { prof: PROFM, mats: MATSM, n: 110, gloss: .6, mid: sg => { hand = mk('g', {}, sg); manoAro(hand) } });
    // harina en la masa que gira (motas sobre la corona, delante y detrás)
    const motas = [...Array(26)].map(() => ({ th: rnd() * 6.2832, r: lerp(.62, .9, rnd()), e: mk('ellipse', { rx: 5, ry: 3, fill: '#fffdf6', opacity: .85 }, ringG) }));
    thumb = mk('g', { opacity: 0 }, ringG);
    const puff = [...Array(7)].map(() => mk('circle', { fill: '#fffaf0', opacity: 0 }, inner));
    return { o, w, set(k, t) {   // k: lo abierto del aro (0 → 1)
      const s = lerp(.82, 1.0, k);
      ringG.setAttribute('transform', `scale(${s.toFixed(3)})`);
      const sp = t * 1.4;   // giro de la masa
      motas.forEach(m => { const th = m.th + sp, [x, y] = prj(Math.cos(th) * m.r * RA, Math.sin(th) * m.r * RA, 64 * (1 - Math.abs(m.r - .75) * 1.6));
        m.e.setAttribute('cx', r1(x)); m.e.setAttribute('cy', r1(y)); m.e.setAttribute('opacity', Math.sin(th) > -.1 ? .85 : .5) });
      // los dedos empujan el borde interior del agujero hacia fuera y lo hacen girar
      const ang = -.35 + .25 * Math.sin(t * 2.6), rr = PROFM[8][0] * RA * .98;
      const [hx, hy] = prj(Math.cos(ang) * rr, Math.sin(ang) * rr, 40);
      hand.setAttribute('transform', `translate(${r1(hx)},${r1(hy)}) rotate(${r1(-8 + 6 * Math.sin(t * 2.6))})`);
      const [tx, ty] = prj(Math.cos(ang) * .86 * RA, Math.sin(ang) * .86 * RA, 64);
      thumb.setAttribute('transform', `translate(${r1(tx + 40)},${r1(ty - 6)}) rotate(${r1(-20 + 6 * Math.sin(t * 2.6))})`);
      puff.forEach((c, i) => { const ph = (t * .9 + i / 7) % 1; c.setAttribute('cx', r1(hx - 120 + i * 40)); c.setAttribute('cy', r1(hy + 40 - ph * 60)); c.setAttribute('r', r1(6 + ph * 22)); c.setAttribute('opacity', r1((1 - ph) * .35)) });
    } };
  };
  const MA = mk2(false), MB = mk2(true);
  seed = seed0;
  rotuloFeed(box);
  return (lt, D, t) => {
    const a = lt < RO.cut1, b = lt >= RO.cut1 && lt < RO.cut;
    MA.o.setAttribute('opacity', a ? 1 : 0); MB.o.setAttribute('opacity', b ? 1 : 0); A.o.setAttribute('opacity', a || b ? 0 : 1);
    if (a) {   // plano general: la mano agranda el agujero del aro de masa
      rcam(MA.w, 540, 1230, lerp(.98, 1.01, eOut(p(lt, 0, RO.cut1))), lerp(-1.5, 0, p(lt, 0, RO.cut1)), 540, 1230);
      MA.set(lerp(.1, .25, p(lt, 0, RO.cut1)), t);
    } else if (b) {   // plano cerca: los dedos en el agujero, el aro gira y se abre
      const k = eInOut(p(lt, RO.cut1, RO.cut - RO.cut1));
      rcam(MB.w, lerp(690, 660, k), lerp(1150, 1190, k), lerp(1.45, 1.6, k), lerp(2, -2, k), 540, 1300);
      MB.set(lerp(.3, 1, k), t);
    } else comunR(A, lt, t);
  };
};
