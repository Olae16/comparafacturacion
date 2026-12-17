
// ======================= PRUEBA DE GANCHO (reels de prueba) =======================
// Cuatro arranques con PLANOS DISTINTOS entre sí y del feed (el feed: plato entero de 3/4, medio, lonchas planas y la
// salsera que vierte desde arriba a la derecha). En los cuatro, la salsa brillante y espesa napa la carne asada cortada,
// con grosor (volumen) y el interior rosado a la vista; el plato ocupa buena parte del encuadre.
// A · MACRO: tres lonchas gruesas enormes; la cuchara de madera vierte un hilo espeso sobre la de delante.
// B · CENITAL: el plato visto desde arriba (un círculo) que gira despacio; la salsera dibuja un zigzag de salsa.
// C · LATERAL BAJO: a ras de mesa, lonchas de pie apoyadas unas en otras; la salsa cae por las caras y gotea al plato.
// D · ACCIÓN EN PRIMER PLANO: un tenedor levanta una loncha napada hacia la cámara y la salsa gotea sobre el plato.
// Nada cruza el título ni la píldora: la ilustración se funde a transparente por arriba (y≈620–690) y por abajo (≈1430–1520).
SCENES.gancho = ({ s, add }) => {
  add(s.badge, 'rn', '', { instant: true });
  add(md(s.title), 'c title hk', `top:296px;padding:0 30px${s.titleSize ? ';font-size:' + s.titleSize + 'px' : ''}`, { instant: true });
  add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1540px', { instant: true });
};
const DEFS_G = `
<radialGradient id="gGravyG" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#D0803A"/><stop offset=".35" stop-color="#9A4A1A"/><stop offset="1" stop-color="#4A1C08"/></radialGradient>
<radialGradient id="gCut" cx=".5" cy=".5" r=".55"><stop offset="0" stop-color="#EEA594"/><stop offset=".55" stop-color="#DE8C74"/><stop offset=".82" stop-color="#B9705A"/><stop offset="1" stop-color="#7C3A22"/></radialGradient>
<linearGradient id="gCrustS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8E4422"/><stop offset=".5" stop-color="#6A2C12"/><stop offset="1" stop-color="#3E1607"/></linearGradient>
<linearGradient id="gCrustH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8E4422"/><stop offset=".6" stop-color="#5C2410"/><stop offset="1" stop-color="#3E1607"/></linearGradient>
<linearGradient id="fadeV" gradientUnits="userSpaceOnUse" x1="0" y1="620" x2="0" y2="1520"><stop offset="0" stop-color="#000"/><stop offset=".08" stop-color="#fff"/><stop offset=".9" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>
<linearGradient id="fadeH" gradientUnits="userSpaceOnUse" x1="26" y1="0" x2="1054" y2="0"><stop offset="0" stop-color="#000"/><stop offset=".06" stop-color="#fff"/><stop offset=".94" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>`;
const fundido = (svg, h) => {
  const defs = svg.querySelector('defs'), id = 'fd' + (++uid);
  defs.insertAdjacentHTML('beforeend', DEFS_G + `<mask id="${id}v" maskUnits="userSpaceOnUse" x="0" y="0" width="1080" height="1920"><rect width="1080" height="1920" fill="url(#fadeV)"/></mask>
    <mask id="${id}h" maskUnits="userSpaceOnUse" x="0" y="0" width="1080" height="1920"><rect width="1080" height="1920" fill="url(#fadeH)"/></mask>`);
  const mv = mk('g', { mask: `url(#${id}v)` }, svg);
  return G(mv, h ? { mask: `url(#${id}h)` } : {});
};
// gota que cuelga: arranque en (x,y), largo l
const gotaD = (x, y, l, w) => `M${f1(x - w)},${f1(y)} C${f1(x - w)},${f1(y + l * .4)} ${f1(x - w * .5)},${f1(y + l * .5)} ${f1(x - w * .8)},${f1(y + l * .85)} A${f1(w)},${f1(w)} 0 1 0 ${f1(x + w * .8)},${f1(y + l * .85)} C${f1(x + w * .5)},${f1(y + l * .5)} ${f1(x + w)},${f1(y + l * .4)} ${f1(x + w)},${f1(y)}Z`;
// curva suave por una lista de puntos (cuadráticas por los puntos medios)
const suave = P => { let d = `L${f1(P[0][0])},${f1(P[0][1])}`; for (let i = 1; i < P.length - 1; i++) d += ` Q${f1(P[i][0])},${f1(P[i][1])} ${f1((P[i][0] + P[i + 1][0]) / 2)},${f1((P[i][1] + P[i + 1][1]) / 2)}`; return d + ` L${f1(P[P.length - 1][0])},${f1(P[P.length - 1][1])}`; };
// plato blanco de 3/4
const platoG = (parent, cx, cy, rx, ry) => {
  mk('ellipse', { cx, cy: cy + ry * .16, rx: rx * 1.02, ry: ry * .95, fill: 'rgba(0,0,0,.45)' }, parent);
  mk('ellipse', { cx, cy, rx, ry, fill: K.plateRim, stroke: '#bfae95', 'stroke-width': 5 }, parent);
  mk('ellipse', { cx, cy: cy + ry * .03, rx: rx * .78, ry: ry * .76, fill: K.plate }, parent);
  mk('ellipse', { cx: cx - rx * .4, cy: cy - ry * .6, rx: rx * .28, ry: ry * .08, fill: '#fff', opacity: .55 }, parent);
};
// LONCHA gruesa de asado tumbada, en 3/4: cara de corte (interior rosado) arriba y el canto (costra) con su grosor.
// Devuelve set(k): salsa que napa la cara y cae por el canto en gotas (k 0..1).
const loncha = (parent, rx, ry, th, seedN = 1) => {
  const g = G(parent), defs = parent.ownerSVGElement.querySelector('defs');
  mk('ellipse', { cx: rx * .05, cy: th + ry * .35, rx: rx * 1.04, ry: ry * .8, fill: 'rgba(0,0,0,.32)' }, g);
  mk('path', { d: `M${-rx},0 L${-rx},${th} A${rx},${ry} 0 0 0 ${rx},${th} L${rx},0 A${rx},${ry} 0 0 1 ${-rx},0Z`, fill: 'url(#gCrustS)', stroke: '#3E1607', 'stroke-width': 4 }, g);
  for (let i = 0; i < 7; i++) { const x = -rx * .85 + i * rx * .28; mk('path', { d: `M${f1(x)},${f1(ry * Math.sqrt(Math.max(0, 1 - (x / rx) ** 2)) + 4)} l${f1(4)},${f1(th * .8)}`, stroke: '#2e1005', 'stroke-width': 3, opacity: .45 }, g); }
  mk('ellipse', { cx: 0, cy: 0, rx, ry, fill: 'url(#gCut)', stroke: '#5C2410', 'stroke-width': f1(Math.max(6, rx * .07)) }, g);
  mk('ellipse', { cx: 0, cy: 0, rx: rx * .84, ry: ry * .82, fill: 'none', stroke: '#C27B60', 'stroke-width': f1(rx * .05), opacity: .5 }, g);
  [[-.6, -.15, .5, -.3], [-.55, .2, .55, .05], [-.3, .5, .4, .4]].forEach(([a, b, c, d]) => mk('path', { d: `M${f1(rx * a)},${f1(ry * b)} Q${f1(0)},${f1(ry * (b + d) / 2 - ry * .12)} ${f1(rx * c)},${f1(ry * d)}`, stroke: '#C97A62', 'stroke-width': f1(rx * .02 + 1), fill: 'none', opacity: .6 }, g));
  mk('path', { d: `M${f1(-rx * .2)},${f1(-ry * .1)} q${f1(rx * .15)},${f1(-ry * .08)} ${f1(rx * .3)},0`, stroke: '#F6D3C3', 'stroke-width': f1(rx * .03 + 1), fill: 'none', 'stroke-linecap': 'round', opacity: .55 }, g);
  mk('ellipse', { cx: f1(rx * .25), cy: f1(ry * .25), rx: f1(rx * .14), ry: f1(ry * .06), fill: '#fff', opacity: .25 }, g);
  // salsa: mancha sobre la cara (recortada a la cara) + gotas por el canto
  const cid = 'lc' + (++uid), cp = mk('clipPath', { id: cid }, defs);
  mk('ellipse', { cx: 0, cy: 0, rx: rx + 4, ry: ry + 4 }, cp);
  const sG = G(g, { 'clip-path': `url(#${cid})` }), top = mk('path', { fill: '#8A4016', stroke: '#3A1606', 'stroke-width': 3 }, sG);
  const dG = G(g), tongue = mk('path', { fill: '#8A4016', stroke: '#3A1606', 'stroke-width': 3 }, dG), tx = rx * (seedN % 2 ? .22 : -.18), tw = rx * .3;
  const drips = [[-.35, 1]].map(([dx, l]) => ({ el: mk('path', { fill: '#7A3814', stroke: '#3A1606', 'stroke-width': 3 }, dG), x: tx + dx * tw, l }));
  const gl1 = mk('path', { fill: 'none', stroke: '#fff', 'stroke-linecap': 'round', opacity: .75 }, dG), gl2 = mk('circle', { fill: '#fff', opacity: .9 }, dG);
  const gl3 = mk('path', { fill: 'none', stroke: '#fff', 'stroke-linecap': 'round', opacity: .55 }, dG);
  const sh = mk('path', { fill: 'none', stroke: '#B8622A', 'stroke-linecap': 'round', opacity: .9 }, dG);
  const set = (k, t = 0) => {
    // charco espeso en la mitad de atrás de la cara (deja a la vista el interior rosado de delante) y una lengua que cae por el canto
    const cx0 = -rx * .05, cy0 = -ry * lerp(.42, .3, k), ax = rx * lerp(.45, .82, k), ay = ry * lerp(.35, .55, k);
    let d = ''; for (let i = 0; i <= 36; i++) { const a = i / 36 * 6.283, w = 1 + .07 * Math.sin(a * 5 + seedN) + .05 * Math.sin(a * 8 + seedN * 2 + t * .8); d += `${i ? 'L' : 'M'}${f1(cx0 + Math.cos(a) * ax * w)},${f1(cy0 + Math.sin(a) * ay * w)}`; }
    top.setAttribute('d', d + 'Z'); vis(top, k > .01 ? 1 : 0);
    const yE = ry * Math.sqrt(Math.max(0, 1 - (tx / rx) ** 2)), ty = lerp(cy0 + ay * .5, yE + 6, clamp(k * 1.25)), w2 = tw * lerp(.6, 1, k);
    const lob = [0, .5, .15, .85, .25, .45, 0], P = lob.map((l, j) => [tx + w2 - j * w2 * 2 / 6, ty + l * w2 * .9 * clamp(k * 1.25) - (j === 0 || j === 6 ? w2 * .4 : 0)]);
    tongue.setAttribute('d', `M${f1(tx + w2 * 1.9)},${f1(cy0 + ay * .4)} Q${f1(tx + w2 * 1.05)},${f1(cy0 + ay * .6)} ${f1(P[0][0])},${f1(P[0][1])} ` + suave(P) + ` Q${f1(tx - w2 * 1.05)},${f1(cy0 + ay * .6)} ${f1(tx - w2 * 1.9)},${f1(cy0 + ay * .4)} L${f1(tx)},${f1(cy0)}Z`);
    sh.setAttribute('d', `M${f1(cx0 - ax * .5)},${f1(cy0 + ay * .3)} Q${f1(cx0)},${f1(cy0 + ay * .55)} ${f1(cx0 + ax * .55)},${f1(cy0 + ay * .2)}`); sh.setAttribute('stroke-width', f1(rx * .04 + 2));
    const on = clamp((ty - yE + 4) / 12);
    drips.forEach(q => { const yy = ty + w2 * .6, l = th * .35 * on * (.9 + .1 * Math.sin(t * 2 + q.x)); q.el.setAttribute('d', gotaD(q.x, yy, l, rx * .045 + 5)); vis(q.el, on > .05 ? 1 : 0); });
    gl1.setAttribute('d', `M${f1(cx0 - ax * .6)},${f1(cy0 - ay * .1)} Q${f1(cx0 - ax * .2)},${f1(cy0 - ay * .62)} ${f1(cx0 + ax * .45)},${f1(cy0 - ay * .45)}`); gl1.setAttribute('stroke-width', f1(rx * .05 + 3));
    gl3.setAttribute('d', `M${f1(tx - w2 * .6)},${f1(cy0 + ay * .5)} Q${f1(tx - w2 * .75)},${f1((cy0 + ty) / 2)} ${f1(tx - w2 * .35)},${f1(ty - w2 * .3)}`); gl3.setAttribute('stroke-width', f1(rx * .025 + 2));
    gl2.setAttribute('cx', f1(cx0 + ax * .4)); gl2.setAttribute('cy', f1(cy0 + ay * .15)); gl2.setAttribute('r', f1(rx * .035 + 3));
  };
  return { g, set };
};
// charco de salsa brillante en el plato
const charco = (parent, cx, cy) => {
  const g = G(parent), pool = mk('path', { fill: 'url(#gGravyG)', stroke: '#4E200A', 'stroke-width': 3 }, g), gl = mk('ellipse', { fill: '#fff', opacity: .22 }, g);
  return (rx, ry, t) => {
    let d = ''; for (let i = 0; i <= 32; i++) { const a = i / 32 * 6.283, w = 1 + .06 * Math.sin(a * 4 + 1) + .04 * Math.sin(a * 7 + t); d += `${i ? 'L' : 'M'}${f1(cx + Math.cos(a) * rx * w)},${f1(cy + Math.sin(a) * ry * w)}`; }
    pool.setAttribute('d', d + 'Z'); gl.setAttribute('cx', f1(cx - rx * .3)); gl.setAttribute('cy', f1(cy - ry * .45)); gl.setAttribute('rx', f1(rx * .35)); gl.setAttribute('ry', f1(ry * .12));
  };
};
const romero = (parent, x, y, r, s = 1) => {
  const g = G(parent, { transform: `translate(${x},${y}) rotate(${r}) scale(${s})` });
  g.innerHTML = `<path d="M-80,0 L90,0" stroke="${K.leafDark}" stroke-width="6" stroke-linecap="round"/>` + [...Array(12)].map((_, i) => `<ellipse cx="${-70 + i * 14}" cy="${i % 2 ? -9 : 9}" rx="13" ry="4" transform="rotate(${i % 2 ? -30 : 30} ${-70 + i * 14} ${i % 2 ? -9 : 9})" fill="${K.leaf}"/>`).join('');
  return g;
};

ILL.asadoG = (box, o) => {
  const sv = seed, v = o.v;   // lo que se dibuja aquí no altera el azar de las escenas siguientes (iguales en A–D)
  const svg = page(box, DEFS), defs = svg.querySelector('defs');
  let draw;
  if (v === 'A') {   // MACRO: tres lonchas gruesas enormes; la cuchara vierte un hilo espeso sobre la de delante
    const W0 = fundido(svg, true), root = G(W0), zoom = G(root);
    platoG(zoom, 540, 1180, 660, 340);
    const pool = charco(zoom, 560, 1270);
    const back = [[285, 965, 235, 132, 58, -12, 2], [800, 985, 235, 132, 58, 13, 3]].map(([x, y, rx, ry, th, r, n]) => { const L = loncha(G(zoom, { transform: `translate(${x},${y}) rotate(${r})` }), rx, ry, th, n); return L; });
    const front = loncha(G(zoom, { transform: 'translate(540,1175) rotate(-4)' }), 345, 196, 84, 5);
    romero(zoom, 880, 1340, -24, 1.4);
    const spG = G(root), sp = cucharaMadera(spG);
    const stream = mk('path', { fill: 'none', stroke: K.gravy, 'stroke-linecap': 'round' }, root);
    const streamHi = mk('path', { fill: 'none', stroke: '#D08A48', 'stroke-linecap': 'round', opacity: .6 }, root);
    const spk = sparkles(root, [[170, 1120], [930, 1150], [420, 1000], [700, 1070]]);
    draw = (lt, D, t) => {
      zoomAt(zoom, 540, 1150, lerp(1.0, 1.07, eInOut(p(lt, 0, 2.6))));
      back.forEach((L, i) => L.set(.8, t + i));
      front.set(lerp(.3, .95, eOut(p(lt, 0, 1.8))), t);
      pool(lerp(330, 470, eOut(p(lt, 0, 2.2))), lerp(120, 165, eOut(p(lt, 0, 2.2))), t);
      const away = eInOut(p(lt, 1.45, .8)), hx = 640 + 220 * away, hy = 830 - 150 * away;
      sp.setAttribute('transform', `translate(${f1(hx)},${f1(hy)}) rotate(${f1(28 + 10 * Math.sin(t * 2) - 25 * away)}) scale(1.7)`);
      const pour = 1 - clamp(p(lt, 1.25, .35));
      const sx = hx - 60, sy = hy + 30;
      stream.setAttribute('d', streamD(sx, sy, 545, 1110, t, 6)); stream.setAttribute('stroke-width', f1(30 * pour)); vis(stream, pour > .03 ? 1 : 0);
      streamHi.setAttribute('d', streamD(sx - 6, sy, 539, 1110, t, 6)); streamHi.setAttribute('stroke-width', f1(9 * pour)); vis(streamHi, pour > .03 ? .6 : 0);
      twinkle(spk, t);
    };
  } else if (v === 'B') {   // CENITAL: el plato desde arriba gira; la salsera dibuja un zigzag de salsa sobre las lonchas
    const W0 = fundido(svg, false), root = G(W0);
    const cx = 540, cy = 1075, R = 405;
    const rot = G(root);
    mk('circle', { cx: cx + 16, cy: cy + 22, r: R + 6, fill: 'rgba(0,0,0,.45)' }, rot);
    mk('circle', { cx, cy, r: R, fill: K.plateRim, stroke: '#bfae95', 'stroke-width': 6 }, rot);
    mk('circle', { cx, cy, r: R * .8, fill: K.plate }, rot);
    mk('path', { d: `M${cx - R * .7},${cy - R * .45} A${R * .84},${R * .84} 0 0 1 ${cx - R * .1},${cy - R * .83}`, stroke: '#fff', 'stroke-width': 14, fill: 'none', 'stroke-linecap': 'round', opacity: .6 }, rot);
    const pool = charco(rot, cx, cy + 20);
    // cinco lonchas casi de frente (vistas desde arriba: la cara de corte llena, poco canto)
    const Ls = [[-150, -150, -30], [110, -170, 20], [-190, 60, 70], [170, 50, -60], [-10, 170, 10]].map(([dx, dy, r], i) => loncha(G(rot, { transform: `translate(${cx + dx},${cy + dy}) rotate(${r})` }), 150, 118, 16, i + 1));
    const Lc = loncha(G(rot, { transform: `translate(${cx - 10},${cy - 10}) rotate(-15)` }), 165, 128, 18, 7);
    romero(rot, cx + 250, cy + 240, -50, 1.2);
    // zigzag de salsa: curva muestreada en JS; se dibuja hasta la longitud k
    const ctrl = []; for (let i = 0; i <= 4; i++) ctrl.push([cx - 200 + i * 100, cy - 170 + (i % 2) * 110 + i * 50]);
    const ZP = []; for (let i = 1; i < ctrl.length; i++) { const [x0, y0] = ctrl[i - 1], [x1, y1] = ctrl[i], qx = (x0 + x1) / 2 + (i % 2 ? 90 : -90), qy = (y0 + y1) / 2; for (let j = (i > 1 ? 1 : 0); j <= 12; j++) { const u = j / 12; ZP.push([(1 - u) * (1 - u) * x0 + 2 * u * (1 - u) * qx + u * u * x1, (1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * qy + u * u * y1]); } }
    const CUM = [0]; for (let i = 1; i < ZP.length; i++) CUM.push(CUM[i - 1] + Math.hypot(ZP[i][0] - ZP[i - 1][0], ZP[i][1] - ZP[i - 1][1]));
    const LEN = CUM[CUM.length - 1];
    const upTo = len => { let d = `M${f1(ZP[0][0])},${f1(ZP[0][1])}`, last = ZP[0]; for (let i = 1; i < ZP.length; i++) { if (CUM[i] <= len) { d += ` L${f1(ZP[i][0])},${f1(ZP[i][1])}`; last = ZP[i]; } else { const u = (len - CUM[i - 1]) / (CUM[i] - CUM[i - 1]); last = [lerp(ZP[i - 1][0], ZP[i][0], u), lerp(ZP[i - 1][1], ZP[i][1], u)]; d += ` L${f1(last[0])},${f1(last[1])}`; break; } } return { d, last }; };
    const zzS = mk('path', { fill: 'none', stroke: '#4A1C08', 'stroke-width': 66, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: .3 }, rot);
    const zz = mk('path', { fill: 'none', stroke: '#8A4016', 'stroke-width': 60, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, rot);
    const zzH = mk('path', { fill: 'none', stroke: '#E9A867', 'stroke-width': 14, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: .7, transform: 'translate(-9,-11)' }, rot);
    // salsera vista desde arriba (sigue la cabeza del zigzag, fuera del plato giratorio)
    const boat = G(root);
    boat.innerHTML = `<ellipse cx="10" cy="14" rx="150" ry="92" fill="rgba(0,0,0,.35)"/><path d="M-150,0 Q-150,-88 0,-90 Q150,-88 150,0 Q150,88 0,90 Q-150,88 -150,0Z" fill="${K.plate}" stroke="#bfae95" stroke-width="6"/><path d="M-150,-20 L-215,0 L-150,20Z" fill="${K.plate}" stroke="#bfae95" stroke-width="6" stroke-linejoin="round"/><ellipse cx="0" cy="0" rx="118" ry="64" fill="url(#gGravyG)"/><ellipse cx="-30" cy="-26" rx="50" ry="10" fill="#fff" opacity=".3"/><path d="M150,-30 Q205,-30 205,0 Q205,30 150,30" fill="none" stroke="${K.plate}" stroke-width="18"/>`;
    const head = mk('circle', { r: 20, fill: K.gravy, stroke: '#4E200A', 'stroke-width': 3 }, root);
    draw = (lt, D, t) => {
      const a = lerp(-7, 7, eInOut(p(lt, 0, 2.6)));
      rot.setAttribute('transform', `rotate(${f1(a)} ${cx} ${cy})`);
      Ls.forEach((L, i) => L.set(.55, t + i)); Lc.set(lerp(.35, .8, eOut(p(lt, 0, 1.6))), t);
      pool(lerp(300, 345, eOut(p(lt, 0, 2))), lerp(300, 345, eOut(p(lt, 0, 2))), t);
      const k = lerp(.28, 1, eInOut(p(lt, 0, 1.6)));
      const U = upTo(LEN * k); [zz, zzS, zzH].forEach(z => z.setAttribute('d', U.d));
      const hp = { x: U.last[0], y: U.last[1] }, ar = a * Math.PI / 180;
      const hx = cx + (hp.x - cx) * Math.cos(ar) - (hp.y - cy) * Math.sin(ar), hy = cy + (hp.x - cx) * Math.sin(ar) + (hp.y - cy) * Math.cos(ar);
      const away = eInOut(p(lt, 1.6, .7));
      head.setAttribute('cx', f1(hx)); head.setAttribute('cy', f1(hy)); vis(head, 1 - away);
      boat.setAttribute('transform', `translate(${f1(Math.min(hx + 205, 800) + 40 * away)},${f1(hy - 10 + 60 * away)}) rotate(${f1(-8 + 4 * Math.sin(t * 3))}) scale(.95)`); vis(boat, 1 - away);
    };
  } else if (v === 'C') {   // LATERAL BAJO: lonchas de pie apoyadas; la salsa cae por las caras y gotea al plato
    const W0 = fundido(svg, true), root = G(W0), pan = G(root);
    const py = 1330;
    // plato a ras de mesa: elipse muy plana con canto
    mk('ellipse', { cx: 540, cy: py + 34, rx: 520, ry: 64, fill: 'rgba(0,0,0,.5)' }, pan);
    mk('path', { d: `M20,${py} L40,${py + 26} Q540,${py + 96} 1040,${py + 26} L1060,${py}Z`, fill: '#d9ccb6', stroke: '#bfae95', 'stroke-width': 4 }, pan);
    mk('ellipse', { cx: 540, cy: py, rx: 520, ry: 70, fill: K.plateRim, stroke: '#bfae95', 'stroke-width': 5 }, pan);
    mk('ellipse', { cx: 540, cy: py + 4, rx: 400, ry: 50, fill: K.plate }, pan);
    const pool = charco(pan, 560, py + 6);
    // vapor
    const st = [0, 1, 2, 3].map(() => mk('path', { fill: 'none', stroke: '#fff', 'stroke-linecap': 'round', 'stroke-width': 18 }, pan));
    // lonchas de pie (de izquierda a derecha, la de la izquierda delante)
    const S = [];
    const conf = [[790, -14, 136, 160], [650, -10, 144, 170], [505, -6, 152, 180], [355, -2, 162, 190]];
    conf.forEach(([x, r, rx, ry], i) => {
      const yb = py - 10, y = yb - ry * .92, g = G(pan, { transform: `translate(${x},${f1(y)}) rotate(${r})` });
      mk('path', { d: `M0,${-ry} A${rx},${ry} 0 0 1 0,${ry} L${f1(rx * .26)},${ry - 4} A${rx},${ry} 0 0 0 ${f1(rx * .26)},${-ry + 4}Z`, fill: 'url(#gCrustH)', stroke: '#3E1607', 'stroke-width': 4, transform: `translate(${f1(rx * .02)},0)` }, g);
      mk('path', { d: `M${f1(rx * .1)},${-ry} A${rx},${ry} 0 0 1 ${f1(rx * .1)},${ry} L${f1(rx * .32)},${ry - 4} A${rx},${ry} 0 0 0 ${f1(rx * .32)},${-ry + 4}Z`, fill: 'url(#gCrustH)', stroke: '#3E1607', 'stroke-width': 4 }, g);
      mk('ellipse', { cx: 0, cy: 0, rx, ry, fill: 'url(#gCut)', stroke: '#4A1C08', 'stroke-width': 14 }, g);
      mk('ellipse', { cx: 0, cy: 0, rx: rx * .84, ry: ry * .85, fill: 'none', stroke: '#C27B60', 'stroke-width': 7, opacity: .5 }, g);
      [[-.5, -.3, .5, -.45], [-.6, .15, .55, .05], [-.4, .55, .45, .5]].forEach(([a, b, c, d]) => mk('path', { d: `M${f1(rx * a)},${f1(ry * b)} Q0,${f1(ry * (b + d) / 2 - 14)} ${f1(rx * c)},${f1(ry * d)}`, stroke: '#C97A62', 'stroke-width': 4, fill: 'none', opacity: .6 }, g));
      mk('ellipse', { cx: f1(-rx * .3), cy: f1(ry * .3), rx: f1(rx * .14), ry: f1(ry * .05), fill: '#fff', opacity: .25 }, g);
      const cid = 'cC' + (++uid), cp = mk('clipPath', { id: cid }, defs); mk('ellipse', { cx: 0, cy: 0, rx: rx + 3, ry: ry + 3 }, cp);
      const sauce = mk('path', { fill: '#8A4016', stroke: '#3A1606', 'stroke-width': 3, 'clip-path': `url(#${cid})` }, g);
      const gl = mk('path', { fill: 'none', stroke: '#fff', 'stroke-width': 9, 'stroke-linecap': 'round', opacity: .6, 'clip-path': `url(#${cid})` }, g);
      S.push({ g, sauce, gl, rx, ry, x, y, r, i });
    });
    S.reverse().forEach(s => pan.appendChild(s.g));   // la de la izquierda (más grande) delante
    const drops = [0, 1, 2, 3, 4].map(() => mk('path', { fill: K.gravy, stroke: '#4E200A', 'stroke-width': 3 }, pan));
    const rings = [0, 1].map(() => mk('ellipse', { fill: 'none', stroke: '#E0A060', 'stroke-width': 4 }, pan));
    // salsera (lateral, arriba a la izquierda) que vierte sobre la loncha central
    const boat = G(root);
    boat.innerHTML = `<path d="M-150,-10 Q-150,70 -40,80 L60,80 Q150,70 150,-10 Q60,-40 -60,-36 Q-120,-32 -150,-10Z" fill="${K.plate}" stroke="#bfae95" stroke-width="6"/><path d="M150,-10 Q200,-34 226,-56 Q196,-20 150,10Z" fill="${K.plate}" stroke="#bfae95" stroke-width="6"/><path d="M-150,-6 Q-214,-20 -206,30 Q-198,64 -140,54" fill="none" stroke="${K.plate}" stroke-width="18" stroke-linecap="round"/><ellipse cx="0" cy="-14" rx="140" ry="22" fill="${K.gravy}"/>`;
    const stream = mk('path', { fill: 'none', stroke: K.gravy, 'stroke-linecap': 'round' }, root);
    draw = (lt, D, t) => {
      pan.setAttribute('transform', `translate(${f1(lerp(-12, 12, eInOut(p(lt, 0, 2.6))))},${f1(lerp(8, -6, eInOut(p(lt, 0, 2.6))))})`);
      const k0 = eOut(p(lt, 0, 1.9));
      S.forEach(s => {
        const k = clamp(lerp(.32, .72, k0) - (3 - s.i) * .04 + (s.i === 2 ? .06 : 0)), edge = -s.ry + k * s.ry * 1.25, rx = s.rx;
        const P = []; for (let j = 0; j <= 10; j++) { const x = rx + 10 - j * (2 * rx + 20) / 10, dr = (j % 4 === 1 ? 1 : 0) * k * 70 + (j % 5 === 3 ? 1 : 0) * k * 40; P.push([x, edge + 12 * Math.sin(j * 1.7 + s.i) + dr]); }
        s.sauce.setAttribute('d', `M${-rx - 10},${-s.ry - 10} L${rx + 10},${-s.ry - 10} ` + suave(P) + 'Z');
        s.gl.setAttribute('d', `M${f1(-rx * .55)},${f1(-s.ry * .78)} Q${f1(-rx * .1)},${f1(-s.ry * .95)} ${f1(rx * .35)},${f1(-s.ry * .8)}`);
      });
      pool(lerp(250, 360, k0), lerp(30, 44, k0), t);
      const bx = lerp(250, 300, eInOut(p(lt, 0, 1.5))), by = 760, ang = 22;
      const away = eInOut(p(lt, 1.5, .7));
      boat.setAttribute('transform', `translate(${f1(bx - 120 * away)},${f1(by - 60 * away)}) rotate(${ang})`);
      const pour = 1 - clamp(p(lt, 1.3, .35));
      const lx = bx + 226 * Math.cos(ang * Math.PI / 180) + 56 * Math.sin(ang * Math.PI / 180) - 120 * away, ly = by + 226 * Math.sin(ang * Math.PI / 180) - 56 * Math.cos(ang * Math.PI / 180);
      stream.setAttribute('d', streamD(lx, ly, 520, 950, t, 5)); stream.setAttribute('stroke-width', f1(24 * pour)); vis(stream, pour > .03 ? 1 : 0);
      drops.forEach((dp, i) => { const ph = (lt * 1.3 + i * .21) % 1, x = 320 + i * 120, y0 = py - 120 - (i % 2) * 40; dp.setAttribute('d', gotaD(x, lerp(y0, py - 10, ph * ph), 14 + 10 * ph, 9)); vis(dp, ph < .95 ? 1 : 0); });
      rings.forEach((r, i) => { const ph = (lt * 1.3 + i * .42 + .1) % 1; r.setAttribute('cx', 400 + i * 240); r.setAttribute('cy', py + 8); r.setAttribute('rx', f1(10 + ph * 50)); r.setAttribute('ry', f1(3 + ph * 10)); r.setAttribute('opacity', f1((1 - ph) * .7)); });
      st.forEach((pp, i) => { pp.setAttribute('d', steamD(330 + i * 140, 800, i, t, 200)); pp.setAttribute('opacity', f1(.12 + .05 * Math.sin(t * 1.4 + i))); });
    };
  } else {   // D: ACCIÓN EN PRIMER PLANO: el tenedor levanta una loncha napada hacia la cámara
    const W0 = fundido(svg, true), root = G(W0), back = G(root);
    platoG(back, 540, 1330, 600, 210);
    const pool = charco(back, 540, 1350);
    const Ls = [[300, 1300, 170, 92, 40, -10, 1], [770, 1310, 170, 92, 40, 12, 2], [540, 1390, 190, 100, 44, 3, 3]].map(([x, y, rx, ry, th, r, n]) => loncha(G(back, { transform: `translate(${x},${y}) rotate(${r})` }), rx, ry, th, n));
    romero(back, 860, 1420, -20, 1.1);
    const rings = [0, 1].map(() => mk('ellipse', { fill: 'none', stroke: '#E0A060', 'stroke-width': 4 }, back));
    // tenedor (mango hacia abajo a la derecha) y la loncha pinchada
    const lift = G(root);
    const fork = G(lift);
    fork.innerHTML = `<path d="M40,40 L420,520" stroke="rgba(0,0,0,.3)" stroke-width="40" stroke-linecap="round" transform="translate(12,16)"/><path d="M40,40 L420,520" stroke="url(#gSteel)" stroke-width="36" stroke-linecap="round"/><path d="M40,40 L420,520" stroke="#e6eaee" stroke-width="8" stroke-linecap="round" opacity=".6"/>`;
    const L = loncha(G(lift), 280, 160, 70, 9);
    const drops = [0, 1, 2].map(() => mk('path', { fill: K.gravy, stroke: '#4E200A', 'stroke-width': 3 }, root));
    const spk = sparkles(root, [[150, 980], [930, 900], [880, 1180]]);
    draw = (lt, D, t) => {
      Ls.forEach((l, i) => l.set(.7, t + i)); L.set(lerp(.55, .9, eOut(p(lt, 0, 1.4))), t);
      pool(lerp(330, 400, eOut(p(lt, 0, 1.6))), lerp(100, 120, eOut(p(lt, 0, 1.6))), t);
      const up = eInOut(p(lt, 0, 1.4));
      const x = lerp(560, 520, up), y = lerp(1180, 1000, up), s = lerp(1.0, 1.32, up);
      lift.setAttribute('transform', `translate(${f1(x)},${f1(y)}) rotate(${f1(lerp(6, -4, up))}) scale(${f1(s * 100) / 100})`);
      drops.forEach((dp, i) => { const ph = (lt * 1.5 + i * .33) % 1, dx = x + (-150 + i * 140) * s, y0 = y + (150 + (i === 1 ? 50 : 0)) * s; dp.setAttribute('d', gotaD(dx, lerp(y0, 1330, ph * ph), 16 + 12 * ph, 10)); vis(dp, ph < .93 ? 1 : 0); });
      rings.forEach((r, i) => { const ph = (lt * 1.5 + i * .5 + .2) % 1; r.setAttribute('cx', f1(x - 120 + i * 260)); r.setAttribute('cy', 1345); r.setAttribute('rx', f1(10 + ph * 46)); r.setAttribute('ry', f1(3 + ph * 14)); r.setAttribute('opacity', f1((1 - ph) * .7)); });
      root.setAttribute('transform', `translate(540,1150) scale(${f1(lerp(1.0, 1.04, eInOut(p(lt, 0, 2.6))) * 1000) / 1000}) translate(-540,-1150)`);
      twinkle(spk, t);
    };
  }
  seed = sv;
  return (lt, D, t) => { svg.setAttribute('opacity', 1); draw(lt, D, t); };
};
