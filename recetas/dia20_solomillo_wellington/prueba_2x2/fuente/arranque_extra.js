// ==== Test 2×2 del Wellington (reels de prueba): se añade DETRÁS del custom.js del día 20, solo en estas versiones ====
// Variable de arranque: la ilustración de la escena 1. Rótulo, subtítulo y voz, los del feed (iguales en P y M).
//   P: el plato terminado en el fotograma 0 (plano NUEVO): el Wellington en tres cuartos sobre la tabla, con una rodaja
//      grande de pie delante que enseña el hojaldre dorado, el jamón, la duxelles y el centro rosado y jugoso, con brillo.
//      0–1,5 s la rodaja se separa del tronco; corte a 1,5 s a un plano de detalle de la rodaja; a 3,4 s, el plano común.
//   M: la mano en el fotograma 0: dos manos enrollan el solomillo en el jamón con el film (0–1,6 s); corte a 1,6 s a una
//      mano que pinta y sella el hojaldre con la yema (1,6–3,4 s); a 3,4 s, corte al plato terminado (plano común).
// Desde 3,4 s, P y M muestran exactamente el mismo plano (platoWL(lt)). La semilla se guarda y se restaura: el resto de
// escenas recibe los mismos números aleatorios en P y M. En el render no se llama a rnd().
// Zona libre: por debajo del subtítulo del rótulo (acaba hacia y = 650) y por encima de y = 1800; nada toca los bordes.

const WL2 = { cutP: 1.5, cutM: 1.6, plato: 3.4 };
const PIEL = '#f0c09a', PIEL2 = '#d9a27a', PIELB = '#7a4a2a';
const f2 = n => (+n).toFixed(2);

function pageWL(box) {
  box.innerHTML = `<svg viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:visible"><defs></defs></svg>`;
  return box.firstChild;
}

// rodaja de Wellington vista de frente (cara del corte), con grosor detrás. Capas: hojaldre › jamón › duxelles › carne
function rodaja(par, R, opt = {}) {
  const g = mk('g', {}, par), s = R / 150;
  const ry = .94;
  // grosor (canto de hojaldre) detrás, hacia la izquierda y arriba
  mk('ellipse', { cx: -26 * s, cy: -10 * s, rx: R, ry: R * ry, fill: '#a8641f', stroke: '#6e3f12', 'stroke-width': 4 }, g);
  mk('rect', { x: -26 * s, y: -R * ry - 10 * s, width: 26 * s, height: 2 * R * ry, fill: '#a8641f' }, g);
  // hojaldre: anillo dorado con láminas
  mk('ellipse', { rx: R, ry: R * ry, fill: '#e0a040', stroke: '#7d4a14', 'stroke-width': 5 }, g);
  for (let k = 0; k < 4; k++) mk('ellipse', { rx: R - 6 - k * 5.5 * s, ry: (R - 6 - k * 5.5 * s) * ry, fill: 'none', stroke: k % 2 ? '#f7d58c' : '#bf7a26', 'stroke-width': 2.6 * s }, g);
  // jamón
  const rj = R - 28 * s;
  mk('ellipse', { rx: rj, ry: rj * ry, fill: JAMON, stroke: '#8c2f36', 'stroke-width': 3 }, g);
  mk('ellipse', { rx: rj - 4 * s, ry: (rj - 4 * s) * ry, fill: 'none', stroke: '#f2d6cc', 'stroke-width': 2 * s, opacity: .7 }, g);
  // duxelles (oscura, con grano)
  const rd = rj - 8 * s;
  mk('ellipse', { rx: rd, ry: rd * ry, fill: DUX.seca }, g);
  for (let k = 0; k < 44; k++) { const a = k / 44 * 6.283 + (k % 3) * .05, rr = rd - (5 + (k % 4) * 2.2) * s;
    mk('circle', { cx: f2(Math.cos(a) * rr), cy: f2(Math.sin(a) * rr * ry), r: f2((2 + (k % 3)) * s), fill: k % 2 ? '#6b5038' : '#2e1f14' }, g) }
  // carne: borde sellado, rosa, centro más jugoso
  const rc = rd - 15 * s;
  mk('ellipse', { rx: rc, ry: rc * ry, fill: '#7a4632' }, g);
  mk('ellipse', { rx: rc - 5 * s, ry: (rc - 5 * s) * ry, fill: '#df7f86' }, g);
  mk('ellipse', { rx: rc - 22 * s, ry: (rc - 22 * s) * ry, fill: '#d4606c' }, g);
  mk('ellipse', { cx: 4 * s, cy: 6 * s, rx: rc - 42 * s, ry: (rc - 42 * s) * ry, fill: '#c44a5a' }, g);
  // fibras suaves
  for (let k = 0; k < 6; k++) mk('path', { d: `M${f2(-rc * .6 + k * rc * .24)},${f2(-rc * .55)} q${f2(10 * s)},${f2(rc * .55)} 0,${f2(rc * 1.1)}`, fill: 'none', stroke: 'rgba(255,255,255,.10)', 'stroke-width': 2.5 * s }, g);
  // brillo: jugo en la carne y yema en el hojaldre
  const glints = [
    mk('ellipse', { cx: -rc * .32, cy: -rc * .38, rx: rc * .30, ry: rc * .11, fill: '#fff', opacity: .38, transform: `rotate(-18 ${f2(-rc * .32)} ${f2(-rc * .38)})` }, g),
    mk('ellipse', { cx: rc * .30, cy: rc * .25, rx: rc * .10, ry: rc * .05, fill: '#fff', opacity: .3 }, g),
    mk('path', { d: `M${f2(-R * .72)},${f2(-R * .62)} A${R} ${R * ry} 0 0 1 ${f2(R * .1)},${f2(-R * .93)}`, fill: 'none', stroke: '#fff6d8', 'stroke-width': 7 * s, 'stroke-linecap': 'round', opacity: .55 }, g)];
  // gota de jugo que resbala por la carne
  const drop = mk('ellipse', { rx: 5 * s, ry: 7 * s, fill: '#e9939b', stroke: '#fff', 'stroke-width': 1.5 * s, opacity: .85 }, g);
  return { g, glints, drop, rc };
}

// Wellington entero en tres cuartos: tronco de hojaldre dorado con greca; el extremo derecho, cortado (sección a la vista)
function troncoWL(par) {
  const g = mk('g', {}, par), id = ++uid;
  const d = mk('defs', {}, g);
  d.innerHTML = `<linearGradient id="tw${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3c66a"/><stop offset=".5" stop-color="#d99a3c"/><stop offset="1" stop-color="#8f5418"/></linearGradient>
   <clipPath id="tc${id}"><path d="M120,1420 L120,1200 Q120,1090 240,1075 L640,1060 L640,1430 Z"/></clipPath>`;
  mk('ellipse', { cx: 390, cy: 1440, rx: 320, ry: 26, fill: 'rgba(0,0,0,.35)' }, g);
  mk('path', { d: 'M120,1420 L120,1200 Q120,1090 240,1075 L640,1060 L640,1430 Z', fill: `url(#tw${id})`, stroke: '#7d4a14', 'stroke-width': 5 }, g);
  const mm = mk('g', { 'clip-path': `url(#tc${id})`, stroke: '#9a5f1e', 'stroke-width': 5, fill: 'none', opacity: .75 }, g);
  for (let k = -6; k <= 8; k++) { mk('path', { d: `M${k * 70},1060 l220,380` }, mm); mk('path', { d: `M${k * 70 + 220},1060 l-220,380` }, mm) }
  mk('path', { d: 'M170,1150 Q200,1095 300,1088 L600,1078', fill: 'none', stroke: '#fff4cc', 'stroke-width': 14, 'stroke-linecap': 'round', opacity: .5 }, g);
  // la sección del extremo (en perspectiva: elipse estrecha)
  const sec = mk('g', { transform: 'translate(640,1245) scale(.46,1)' }, g);
  rodaja(sec, 185);
  return g;
}

function tabla2(par) {
  const g = mk('g', {}, par);
  mk('rect', { x: 130, y: 1600, width: 820, height: 92, rx: 26, fill: '#7a4a24', stroke: '#4d2c12', 'stroke-width': 5 }, g);
  mk('rect', { x: 150, y: 1610, width: 780, height: 16, rx: 8, fill: 'rgba(255,220,160,.2)' }, g);
  mk('path', { d: 'M130,1600 L185,1470 L895,1470 L950,1600 Z', fill: '#8e5a2e', stroke: '#4d2c12', 'stroke-width': 5, 'stroke-linejoin': 'round' }, g);
  return g;
}

function tomillo2(par, x, y, r) {
  const th = mk('g', { transform: `translate(${x},${y}) rotate(${r})` }, par);
  mk('path', { d: 'M0,0 L170,-10', stroke: '#6a5a3a', 'stroke-width': 5 }, th);
  for (let k = 0; k < 10; k++) mk('ellipse', { cx: 14 + k * 16, cy: -4 + (k % 2 ? -10 : 8), rx: 10, ry: 5.5, fill: k % 2 ? '#6f9a4a' : '#86b35c' }, th);
}

// plano común del plato terminado (P desde 0 s; P y M desde 3,4 s). abrir(0..1): la rodaja se separa del tronco
function platoWL(sv) {
  const pg = mk('g', {}, sv);
  tabla2(pg);
  const st = vapor(mk('g', {}, pg), 4);
  troncoWL(pg);
  const sl = mk('g', {}, pg);
  const R = rodaja(sl, 255);
  return (lt, t, on, abrir = 1) => {
    pg.setAttribute('opacity', on ? 1 : 0); if (!on) return;
    const k = clamp(lt >= WL2.plato ? p(lt, WL2.plato, 4) : p(lt, 0, 1.5));
    const z = lt >= WL2.plato ? lerp(1.0, 1.05, eInOut(k)) : lerp(1.0, 1.04, eOut(k));
    pg.setAttribute('transform', `translate(540,1380) scale(${(z * 1.08).toFixed(4)}) rotate(${lerp(-1, .6, k).toFixed(2)}) translate(-540,-1380)`);
    const e = eOut(abrir);
    sl.setAttribute('transform', `translate(${f2(lerp(620, 715, e))},${f2(lerp(1420, 1335, e))}) rotate(${f2(lerp(-4, 7, e))}) scale(.9,1)`);
    vaporAnim(st, t, 330, 120, 1060, 200, 1.6);
    R.glints.forEach((gl, i) => gl.setAttribute('opacity', f2(.22 + .3 * Math.abs(Math.sin(t * 1.7 + i * 1.3)))));
    const dk = (t * .35) % 1; R.drop.setAttribute('cx', f2(R.rc * .18)); R.drop.setAttribute('cy', f2(lerp(-R.rc * .1, R.rc * .55, dk))); R.drop.setAttribute('opacity', f2(.85 * (1 - dk)));
  };
}

// mano vista desde arriba, plana (para empujar el rulo): origen = centro de la palma; dedos hacia −y
function manoPlana(par, flip = 1) {
  const g = mk('g', {}, par), id = ++uid;
  const d = mk('defs', {}, g);
  d.innerHTML = `<linearGradient id="ab${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${PIEL}"/><stop offset=".35" stop-color="${PIEL2}"/><stop offset=".75" stop-color="${PIEL2}" stop-opacity="0"/></linearGradient>`;
  mk('path', { d: 'M-62,40 L-70,420 L70,420 L62,40 Z', fill: `url(#ab${id})` }, g);   // antebrazo que se desvanece
  mk('rect', { x: -78, y: -40, width: 156, height: 130, rx: 52, fill: PIEL, stroke: PIELB, 'stroke-width': 4 }, g);
  for (let k = 0; k < 4; k++) mk('rect', { x: -70 + k * 36, y: -118 + Math.abs(k - 1.5) * 10, width: 32, height: 96, rx: 16, fill: PIEL, stroke: PIELB, 'stroke-width': 4 }, g);
  mk('rect', { x: flip > 0 ? 62 : -112, y: -10, width: 50, height: 30, rx: 15, fill: PIEL, stroke: PIELB, 'stroke-width': 4, transform: `rotate(${flip * -30} ${flip > 0 ? 70 : -70} 0)` }, g);
  mk('path', { d: 'M-40,20 Q0,40 40,20', fill: 'none', stroke: PIELB, 'stroke-width': 3, opacity: .45 }, g);
  return g;
}

// mano que sujeta una brocha (de lado): origen = punta de la brocha; el brazo sube hacia la derecha y se desvanece
function manoBrocha(par) {
  const g = mk('g', {}, par), id = ++uid;
  const d = mk('defs', {}, g);
  d.innerHTML = `<linearGradient id="mb${id}" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="${PIEL}"/><stop offset=".3" stop-color="${PIEL2}"/><stop offset=".5" stop-color="${PIEL2}" stop-opacity="0"/></linearGradient>`;
  mk('path', { d: 'M-22,-30 L22,-30 L18,10 Q0,20 -18,10Z', fill: '#f2b62a', stroke: '#9a6a10', 'stroke-width': 3 }, g);
  mk('rect', { x: -24, y: -56, width: 48, height: 28, rx: 5, fill: '#bfc4c8', stroke: '#6d7378', 'stroke-width': 3 }, g);
  mk('rect', { x: -11, y: -220, width: 22, height: 170, rx: 9, fill: '#8a5a2c', stroke: '#4d2c12', 'stroke-width': 3 }, g);
  mk('path', { d: 'M30,-200 L230,-380 L300,-310 L90,-120 Z', fill: `url(#mb${id})` }, g);   // antebrazo
  mk('rect', { x: -50, y: -210, width: 110, height: 120, rx: 44, fill: PIEL, stroke: PIELB, 'stroke-width': 4 }, g);   // puño
  for (let k = 0; k < 4; k++) mk('rect', { x: -66, y: -200 + k * 27, width: 56, height: 28, rx: 14, fill: '#f5cca8', stroke: PIELB, 'stroke-width': 3.5 }, g);
  mk('path', { d: 'M10,-214 C40,-232 70,-220 66,-192 C60,-176 34,-182 14,-190 Z', fill: '#f5cca8', stroke: PIELB, 'stroke-width': 3.5 }, g);
  return g;
}

// ================= P · el plato terminado en el fotograma 0 =================
ILL.wlP = (box, o) => {
  const seed0 = seed;
  const sv = pageWL(box);
  const plato = platoWL(sv);
  // plano B (1,5–3,4 s): detalle de la rodaja, llenando el ancho
  const bg = mk('g', { opacity: 0 }, sv);
  const sB = mk('g', {}, bg); const RB = rodaja(sB, 400);
  const stB = vapor(mk('g', {}, bg), 3);
  seed = seed0;
  return (lt, D, t) => {
    const inB = lt >= WL2.cutP && lt < WL2.plato;
    bg.setAttribute('opacity', inB ? 1 : 0);
    if (inB) {
      const k = p(lt, WL2.cutP, WL2.plato - WL2.cutP);
      bg.setAttribute('transform', `translate(540,1290) scale(${lerp(1.0, 1.06, eInOut(k)).toFixed(4)}) rotate(${lerp(2, -1, k).toFixed(2)})`);
      RB.glints.forEach((gl, i) => gl.setAttribute('opacity', f2(.25 + .3 * Math.abs(Math.sin(t * 2 + i * 1.3)))));
      const dk = p(lt, WL2.cutP + .1, 1.6); RB.drop.setAttribute('cx', f2(RB.rc * .2)); RB.drop.setAttribute('cy', f2(lerp(-RB.rc * .2, RB.rc * .6, eInOut(dk)))); RB.drop.setAttribute('opacity', .9);
      vaporAnim(stB, t, -200, 200, -380, 220, 1.4);
    }
    plato(lt, t, !inB, lt < WL2.cutP ? eOut(p(lt, 0, 1.3)) * .85 + .15 : 1);
  };
};

// ================= M · la mano en el fotograma 0; el plato entra a los 3,4 s =================
ILL.wlM = (box, o) => {
  const seed0 = seed;
  const sv = pageWL(box);
  const defs = sv.querySelector('defs');
  // --- plano M1 (0–1,6 s): enrollar el solomillo en el jamón con el film ---
  const m1 = mk('g', {}, sv), cid = 'rc' + (++uid);
  mk('clipPath', { id: cid }, defs).appendChild(mk('rect', { x: 0, y: 0, width: 1080, height: 1500 }));
  const clipR = defs.querySelector('#' + cid + ' rect');
  mk('rect', { x: 110, y: 820, width: 860, height: 880, rx: 14, fill: 'rgba(220,235,245,.13)', stroke: 'rgba(230,240,250,.55)', 'stroke-width': 4 }, m1);   // film
  mk('path', { d: 'M150,860 l260,0 M930,1660 l-220,0', stroke: 'rgba(255,255,255,.45)', 'stroke-width': 7, 'stroke-linecap': 'round' }, m1);
  const lay = mk('g', { 'clip-path': `url(#${cid})` }, m1);   // jamón + duxelles que quedan por enrollar
  [[340, 1060], [740, 1060], [340, 1330], [740, 1330]].forEach(([x, y], i) => loncha(lay, x, y, 420, 300, i % 2 ? 2 : -2));
  mk('rect', { x: 200, y: 930, width: 680, height: 560, rx: 40, fill: DUX.seca, opacity: .97 }, lay);
  for (let k = 0; k < 70; k++) mk('circle', { cx: 220 + (k * 97) % 640, cy: 950 + (k * 53) % 520, r: 4 + k % 4, fill: k % 2 ? '#6b5038' : '#2e1f14' }, lay);
  const roll = mk('g', {}, m1);   // el rulo: carne envuelta en jamón, de lado
  mk('ellipse', { cx: 0, cy: 92, rx: 410, ry: 22, fill: 'rgba(0,0,0,.35)' }, roll);
  mk('rect', { x: -400, y: -88, width: 800, height: 176, rx: 80, fill: JAMON, stroke: '#8c2f36', 'stroke-width': 5 }, roll);
  const fid = 'fc' + (++uid);   // las vetas de grasa giran con el rulo: recortadas a su forma
  mk('clipPath', { id: fid }, defs).appendChild(mk('rect', { x: -396, y: -84, width: 792, height: 168, rx: 78 }));
  const fat = mk('g', {}, mk('g', { 'clip-path': `url(#${fid})` }, roll));
  for (let k = 0; k < 6; k++) mk('path', { d: `M${-330 + k * 160},-80 q40,80 0,160`, fill: 'none', stroke: '#f2d6cc', 'stroke-width': 10, 'stroke-linecap': 'round', opacity: .8 }, fat);
  mk('rect', { x: -370, y: -70, width: 740, height: 30, rx: 15, fill: 'rgba(255,255,255,.22)' }, roll);
  mk('rect', { x: -420, y: -96, width: 840, height: 192, rx: 86, fill: 'rgba(220,235,245,.16)', stroke: 'rgba(235,245,255,.6)', 'stroke-width': 4 }, roll);   // film alrededor
  const hL = manoPlana(roll, -1), hR = manoPlana(roll, 1);
  // --- plano M2 (1,6–3,4 s): pintar y sellar el hojaldre con la yema ---
  const m2 = mk('g', { opacity: 0 }, sv), yid = 'yc' + (++uid);
  mk('clipPath', { id: yid }, defs).appendChild(mk('rect', { x: 0, y: 0, width: 0, height: 1920 }));
  const yR = defs.querySelector('#' + yid + ' rect');
  mk('rect', { x: 90, y: 1520, width: 900, height: 120, rx: 30, fill: '#7a4a24', stroke: '#4d2c12', 'stroke-width': 5 }, m2);
  mk('ellipse', { cx: 540, cy: 1510, rx: 440, ry: 26, fill: 'rgba(0,0,0,.35)' }, m2);
  const logP = 'M140,1500 L140,1280 Q150,1060 540,1050 Q930,1060 940,1280 L940,1500 Z';
  mk('path', { d: logP, fill: HOJ.cruda, stroke: '#a88250', 'stroke-width': 5 }, m2);
  mk('path', { d: 'M150,1330 Q540,1350 930,1330', fill: 'none', stroke: '#c9a46a', 'stroke-width': 7, 'stroke-dasharray': '18 12' }, m2);   // la unión que se sella
  for (let k = 0; k < 16; k++) mk('path', { d: `M${170 + k * 50},1500 l12,-26`, stroke: '#c9a46a', 'stroke-width': 5, 'stroke-linecap': 'round' }, m2);   // borde pellizcado
  mk('path', { d: 'M150,1290 Q170,1120 330,1085', fill: 'none', stroke: '#fff6dc', 'stroke-width': 12, 'stroke-linecap': 'round', opacity: .5 }, m2);
  const yolk = mk('g', { 'clip-path': `url(#${yid})` }, m2);
  mk('path', { d: logP, fill: '#f2c040', opacity: .82 }, yolk);
  mk('path', { d: 'M190,1150 Q240,1100 330,1096 L760,1096', fill: 'none', stroke: '#fff7d0', 'stroke-width': 16, 'stroke-linecap': 'round', opacity: .7 }, yolk);
  for (let k = 0; k < 6; k++) mk('ellipse', { cx: 230 + k * 120, cy: 1200 + (k % 2) * 60, rx: 34, ry: 8, fill: '#fff', opacity: .45 }, yolk);
  const cuenco = mk('g', { transform: 'translate(880,1700)' }, m2);
  mk('ellipse', { rx: 120, ry: 40, fill: '#e8e2d6', stroke: '#9a948a', 'stroke-width': 4 }, cuenco);
  mk('ellipse', { cy: -4, rx: 96, ry: 26, fill: '#f2b62a' }, cuenco);
  const br = manoBrocha(m2);
  const plato = platoWL(sv);
  seed = seed0;
  return (lt, D, t) => {
    const in1 = lt < WL2.cutM, in2 = lt >= WL2.cutM && lt < WL2.plato;
    m1.setAttribute('opacity', in1 ? 1 : 0); m2.setAttribute('opacity', in2 ? 1 : 0);
    if (in1) {
      const k = p(lt, 0, WL2.cutM), e = eInOut(k);
      m1.setAttribute('transform', `translate(540,1250) scale(${lerp(1.0, 1.06, k).toFixed(4)}) rotate(${lerp(-1.5, .5, k).toFixed(2)}) translate(-540,-1250)`);
      const y = lerp(1530, 1180, e);
      roll.setAttribute('transform', `translate(540,${f2(y)})`);
      clipR.setAttribute('height', f2(y - 40));
      fat.setAttribute('transform', `translate(${f2(-(e * 160) % 160)},0)`);
      tf2(hL, -200, -30 + Math.sin(lt * 9) * 6, -6); tf2(hR, 210, -30 + Math.sin(lt * 9 + 1) * 6, 6);
    }
    if (in2) {
      const k = p(lt, WL2.cutM, WL2.plato - WL2.cutM), e = eInOut(k);
      m2.setAttribute('transform', `translate(540,1300) scale(${lerp(1.02, 1.07, k).toFixed(4)}) translate(-540,-1300)`);
      const bx = lerp(190, 640, e), by = 1110 + Math.sin(k * 6.283 * 2) * 120 + 120;
      yR.setAttribute('width', f2(bx + 50));
      br.setAttribute('transform', `translate(${f2(bx)},${f2(by)}) rotate(${f2(6 + Math.sin(k * 25) * 6)}) scale(1.45)`);
    }
    plato(lt, t, lt >= WL2.plato, 1);
  };
};
function tf2(g, x, y, r) { g.setAttribute('transform', `translate(${f2(x)},${f2(y)}) rotate(${f2(r)})`) }
