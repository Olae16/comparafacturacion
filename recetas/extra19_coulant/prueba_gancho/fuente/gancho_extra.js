
// ==== Prueba de gancho (reels de prueba): se añade DETRÁS del custom.js del coulant, solo para las variantes A–C ====
// Cada variante tiene su propio plano y movimiento de arranque; desde la escena 2 todo es el vídeo del feed.
// Los tres arranques enseñan el coulant ABIERTO en tres cuartos (vista desde arriba, no de frente como el feed), con
// una cuña cortada que deja ver la miga y el centro líquido, el chocolate saliendo al plato y brillo.
// Zona libre: entre la píldora (acaba hacia y = 660) y la franja de abajo (y = 1840); nada se acerca a menos de ~60 px
// de los lados, ni con el zum de la cámara.

const r1 = n => (+n).toFixed(1);
SCENES.gancho = ({ s, add }) => {
  add(s.badge, 'rn', '', { instant: true });
  add(md(s.title), 'c title hk', `top:${s.titleTop || 292}px;padding:0 30px${s.titleSize ? ';font-size:' + s.titleSize + 'px' : ''}`, { instant: true });
  add(`<span>${s.sub}</span>`, 'c sub hk', 'top:590px', { instant: true });
};

const KFULL = (inner, defs = '') => `<svg viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden"><defs>${defs}</defs><g class="cam">${inner}</g></svg>`;
const kCam = (cam, cx, cy, s, r = 0, dx = 0, dy = 0) => cam.setAttribute('transform', `translate(${r1(cx + dx)},${r1(cy + dy)}) rotate(${r1(r)}) scale(${(+s).toFixed(4)}) translate(${-cx},${-cy})`);
const kDefs = id => `
  <linearGradient id="kb${id}" x1="0" x2="1"><stop offset="0" stop-color="#1c0c06"/><stop offset=".26" stop-color="#4f2817"/><stop offset=".46" stop-color="#6a3620"/><stop offset=".72" stop-color="#341a0e"/><stop offset="1" stop-color="#140804"/></linearGradient>
  <radialGradient id="kt${id}" cx=".42" cy=".38" r=".75"><stop offset="0" stop-color="#6e3a22"/><stop offset="1" stop-color="#2e160b"/></radialGradient>
  <linearGradient id="km${id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#a8683e"/><stop offset=".6" stop-color="#8a4e2c"/><stop offset="1" stop-color="#6a361c"/></linearGradient>
  <linearGradient id="kl${id}" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#7c3a18"/><stop offset=".35" stop-color="#4e200b"/><stop offset=".7" stop-color="#341305"/><stop offset="1" stop-color="#220b03"/></linearGradient>
  <linearGradient id="kw${id}" x1="0" x2="1"><stop offset="0" stop-color="#2a0e04"/><stop offset=".3" stop-color="#6a2e12"/><stop offset=".45" stop-color="#8c4520"/><stop offset=".62" stop-color="#4a1c08"/><stop offset="1" stop-color="#220a02"/></linearGradient>
  <radialGradient id="kp${id}" cx=".5" cy=".42" r=".62"><stop offset="0" stop-color="#ffffff"/><stop offset=".8" stop-color="#f6f1ea"/><stop offset="1" stop-color="#e0d6c8"/></radialGradient>
  <radialGradient id="kc${id}" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#fffdf5"/><stop offset="1" stop-color="#efe1c0"/></radialGradient>`;
// contorno suave cerrado que pasa cerca de los puntos dados
const kSmooth = pts => { const n = pts.length, m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  let d = `M${r1(m(pts[n - 1], pts[0])[0])},${r1(m(pts[n - 1], pts[0])[1])}`;
  for (let i = 0; i < n; i++) { const c = pts[i], e = m(pts[i], pts[(i + 1) % n]); d += ` Q${r1(c[0])},${r1(c[1])} ${r1(e[0])},${r1(e[1])}`; }
  return d + 'Z'; };
const kL = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
const kBerry = (g, x, y, s) => { const b = mk('g', { transform: `translate(${x},${y}) scale(${s})` }, g);
  mk('circle', { cx: 0, cy: 0, r: 26, fill: '#b3214a' }, b);
  for (let i = 0; i < 9; i++) mk('circle', { cx: Math.cos(i * .7) * 14, cy: Math.sin(i * 1.3) * 12 - 2, r: 8, fill: '#d23a62', opacity: .8 }, b);
  mk('circle', { cx: -8, cy: -10, r: 5, fill: '#ff9db5', opacity: .85 }, b); return b; };
const kLeaf = (g, x, y, r, s) => mk('path', { d: 'M0,0 Q30,-30 68,10 Q30,30 0,0 Z M0,0 Q30,2 68,10', fill: '#3e8a4a', stroke: '#2a6334', 'stroke-width': 3, transform: `translate(${x},${y}) rotate(${r}) scale(${s})` }, g);

// Coulant en tres cuartos con una cuña delantera cortada (de th1 a th2, en grados; 90 = el punto más cercano).
// Coordenadas locales: (0,0) = centro de la base sobre el plato. k = inclinación de la vista (ry/rx de las elipses).
function coulant3q(G, id, o) {
  const k = o.k, H = o.H || 240, rt = o.rt || 150, rb = o.rb || 182, PR = o.PR || 300;
  const E = (r, y0, th) => [r * Math.cos(th), y0 + r * k * Math.sin(th)];
  const PK = k * 1.3, PY = 18;
  mk('ellipse', { cx: 0, cy: PY + 26, rx: PR + 10, ry: (PR + 10) * PK + 6, fill: 'rgba(60,30,10,.18)', style: 'filter:blur(12px)' }, G);
  mk('ellipse', { cx: 0, cy: PY + 14, rx: PR, ry: PR * PK, fill: '#e3d9cc' }, G);
  mk('ellipse', { cx: 0, cy: PY, rx: PR, ry: PR * PK, fill: `url(#kp${id})`, stroke: '#d8ccbc', 'stroke-width': 3 }, G);
  mk('ellipse', { cx: 0, cy: PY + 4, rx: PR * .74, ry: PR * .74 * PK, fill: 'none', stroke: 'rgba(160,140,120,.25)', 'stroke-width': 4 }, G);
  const back = mk('g', {}, G);
  mk('path', { d: `M${-rb},0 L${-rt},${-H} A${rt},${r1(rt * k)} 0 0 1 ${rt},${-H} L${rb},0 A${rb},${r1(rb * k)} 0 0 1 ${-rb},0 Z`, fill: `url(#kb${id})` }, G);
  mk('path', { d: `M${-rt * .8},${-H + 40} Q${-rt * .86},${-H * .45} ${-rb * .86},${-16}`, stroke: 'rgba(255,220,200,.16)', 'stroke-width': 12, fill: 'none', 'stroke-linecap': 'round' }, G);
  const top = mk('path', { fill: `url(#kt${id})` }, G);
  const sugar = mk('g', {}, G);
  seed = 23; const sp = [...Array(80)].map(() => { const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * .92;
    return { a, c: mk('circle', { cx: r1(Math.cos(a) * rt * r), cy: r1(-H + Math.sin(a) * rt * k * r), r: r1(2.5 + rnd() * 4), fill: '#fffaf2', opacity: r1(.55 + rnd() * .4) }, sugar) }; });
  const floor = mk('path', { fill: `url(#kl${id})` }, G);
  const faces = [0, 1].map(() => { const g = mk('g', {}, G);
    return { g, crumb: mk('path', { fill: `url(#km${id})`, stroke: '#2e160b', 'stroke-width': 3, 'stroke-linejoin': 'round' }, g),
      dots: [...Array(12)].map(() => mk('circle', { r: r1(2.5 + rnd() * 4), fill: '#3a1d10', opacity: .5 }, g)),
      lava: mk('path', { fill: `url(#kl${id})` }, g),
      hi: mk('path', { fill: 'none', stroke: 'rgba(255,228,210,.85)', 'stroke-width': 10, 'stroke-linecap': 'round' }, g) }; });
  const pool = mk('path', { fill: `url(#kl${id})` }, G);
  const fall = mk('path', { fill: `url(#kw${id})` }, G);
  const fallHi = [0, 1].map(() => mk('path', { fill: 'none', stroke: 'rgba(255,230,212,.8)', 'stroke-width': 6, 'stroke-linecap': 'round' }, G));
  const poolHi = mk('path', { fill: 'rgba(255,220,200,.26)' }, G);
  const poolHi2 = mk('path', { fill: 'none', stroke: 'rgba(255,240,225,.75)', 'stroke-width': 6, 'stroke-linecap': 'round' }, G);
  const topHi = mk('path', { fill: 'none', stroke: 'rgba(255,230,210,.35)', 'stroke-width': 8, 'stroke-linecap': 'round' }, G);
  const steam = [0, 1, 2].map(() => mk('path', { fill: 'none', stroke: 'rgba(255,255,255,.85)', 'stroke-width': 10, 'stroke-linecap': 'round' }, G));
  const front = mk('g', {}, G);
  return { back, front, H, rt, rb, PR, k, E,
    upd(th1d, th2d, flow, t, pdx = 0) {
      const a1 = th1d * Math.PI / 180, a2 = th2d * Math.PI / 180, A = [0, -H], D0 = [0, 0];
      const T1 = E(rt, -H, a1), T2 = E(rt, -H, a2), B1 = E(rb, 0, a1), B2 = E(rb, 0, a2);
      top.setAttribute('d', `M0,${-H} L${r1(T1[0])},${r1(T1[1])} A${rt},${r1(rt * k)} 0 1 0 ${r1(T2[0])},${r1(T2[1])} Z`);
      sp.forEach(s => { let a = (s.a * 180 / Math.PI) % 360; s.c.setAttribute('visibility', a > th1d - 4 && a < th2d + 4 ? 'hidden' : 'visible'); });
      floor.setAttribute('d', `M0,0 L${r1(B1[0])},${r1(B1[1])} A${rb},${r1(rb * k)} 0 0 1 ${r1(B2[0])},${r1(B2[1])} Z`);
      // las dos caras del corte: miga (bizcocho) por fuera y el centro líquido y brillante junto al eje
      [[T1, B1, 1], [T2, B2, -1]].forEach(([Tt, Bb, sg], j) => { const f = faces[j];
        f.crumb.setAttribute('d', `M0,${-H} L${r1(Tt[0])},${r1(Tt[1])} L${r1(Bb[0])},${r1(Bb[1])} L0,0 Z`);
        seed = 40 + j * 9; f.dots.forEach(c => { const u = .15 + rnd() * .8, v = .1 + rnd() * .85, q = kL(kL(A, Tt, u), kL(D0, Bb, u), v);
          c.setAttribute('cx', r1(q[0])); c.setAttribute('cy', r1(q[1])); });
        // el centro líquido ocupa casi toda la cara (deja un borde de miga) y por abajo rebosa hacia el plato
        const q1 = kL(A, D0, .1), q2 = kL(A, Tt, .46), q3 = kL(D0, Bb, .5), q4 = kL(A, D0, 1.0);
        q2[1] += 40; q3[1] -= 6;
        f.lava.setAttribute('d', kSmooth([q1, kL(q1, q2, .5).map((v, i) => v + (i ? -8 : sg * 6)), q2, kL(q2, q3, .5).map((v, i) => i ? v : v + sg * 14), q3, [q3[0] * .5, q3[1] + 16], [q4[0], q4[1] + 14]]));
        const h1 = kL(q1, q2, .3), h2 = kL(q4, q3, .35);
        f.hi.setAttribute('d', `M${r1(h1[0])},${r1(h1[1] + 20)} Q${r1((h1[0] + h2[0]) / 2 + sg * 6)},${r1((h1[1] + h2[1]) / 2)} ${r1(h2[0])},${r1(h2[1] - 30)}`);
        f.hi.setAttribute('opacity', r1(.65 + .3 * Math.sin(t * 2.6 + j * 2)));
      });
      // charco en el plato, delante de la cuña
      const fl = clamp(flow), front0 = rb * k * .7, room = PY + PR * PK - front0;
      const pcy = front0 + room * (.2 + .22 * fl), pry = room * (.22 + .4 * fl), prx = Math.min(PR * .82, 90 + fl * PR * .7);
      // cascada: el centro líquido sale por el eje del corte, baja y se abre sobre el plato
      const w1 = 26 + 14 * fl, w2 = 52 + 30 * fl, y0 = -H * .72, wob = 4 * Math.sin(t * 3);
      fall.setAttribute('d', `M${r1(-w1)},${r1(y0)} Q0,${r1(y0 - 14)} ${r1(w1)},${r1(y0)} C${r1(w1 + 6 + wob)},${r1(y0 * .5)} ${r1(w2 * .8)},${r1(-30)} ${r1(w2 + 20 * fl)},${r1(front0 + 6)} Q0,${r1(front0 + 30)} ${r1(-w2 - 20 * fl)},${r1(front0 + 6)} C${r1(-w2 * .8)},${r1(-30)} ${r1(-w1 - 6 - wob)},${r1(y0 * .5)} ${r1(-w1)},${r1(y0)} Z`);
      fallHi.forEach((h, i) => { const sx = (i ? 1 : -1) * (w1 * .45), ph = (t * .8 + i * .5) % 1;
        h.setAttribute('d', `M${r1(sx)},${r1(y0 + 24)} Q${r1(sx * 1.4)},${r1(y0 * .45)} ${r1(sx * 1.9)},${r1(-20)}`);
        h.setAttribute('opacity', r1(.45 + .4 * Math.abs(Math.sin(t * 2.2 + i * 1.3)))); });
      pool.setAttribute('d', blob(pdx * fl, pcy, prx, pry, t, .09));
      poolHi.setAttribute('d', blob(pdx * fl - prx * .2, pcy - pry * .3, prx * .42, pry * .2, t, .14, 20, 2));
      const gx = pdx * fl + prx * (.1 + .25 * Math.sin(t * .9)), gy = pcy - pry * .15;
      poolHi2.setAttribute('d', `M${r1(gx - prx * .22)},${r1(gy)} Q${r1(gx)},${r1(gy - pry * .25)} ${r1(gx + prx * .2)},${r1(gy - 2)}`);
      poolHi2.setAttribute('opacity', fl > .05 ? .8 : 0);
      topHi.setAttribute('d', `M${r1(-rt * .55)},${r1(-H - rt * k * .55)} Q${r1(-rt * .1)},${r1(-H - rt * k * .85)} ${r1(rt * .4)},${r1(-H - rt * k * .7)}`);
      steam.forEach((s, i) => { s.setAttribute('d', steamD(-70 + i * 70, -H - rt * k - 10, i, t + i * .4, 210)); s.setAttribute('opacity', r1(.3 + .22 * Math.sin(t * 2 + i * 2))); });
    } };
}

// ---- A · MACRO: el coulant abierto, muy de cerca y algo desde arriba; el chocolate sale de la cuña y se extiende por el
//      plato; a 1,25 s cae una frambuesa en el chocolate (salpica). Sin utensilios ----
ILL.coulantMacro = (box, o) => {
  const id = ++uid, X = 540, Y = 1420, S = 1.75;
  box.innerHTML = KFULL(`<g class="w" transform="translate(${X},${Y}) scale(${S})"></g><g class="spl"></g>`, kDefs(id));
  const svg = box.firstChild, q = s => svg.querySelector(s), cam = q('.cam');
  const C = coulant3q(q('.w'), id, { k: .36, PR: 250 });
  kBerry(C.back, -205, -30, .8); kBerry(C.back, -222, 0, .7); kLeaf(C.back, -238, -4, -20, .75);
  kBerry(C.back, 210, -24, .75); kLeaf(C.back, 232, -8, 200, .7);
  const fb = kBerry(C.front, 0, 0, 1.15);
  const ripple = mk('ellipse', { fill: 'none', stroke: 'rgba(255,225,205,.7)', 'stroke-width': 5 }, C.front);
  const drops = [...Array(6)].map(() => mk('circle', { r: 7, fill: '#3b1a0c' }, C.front));
  return (lt, D, t) => {
    const cp = p(lt, 0, 2.8);
    kCam(cam, 540, 1260, lerp(1, 1.06, eInOut(cp)), lerp(-1.2, 1.2, cp), lerp(8, -8, cp), lerp(10, -10, cp));
    const fl = .3 + .7 * eOut(p(lt, 0, 2.4));
    C.upd(32, 148, fl, t, 10);
    // frambuesa: cae 0,9–1,3 s sobre el chocolate y se hunde un poco
    const fk = p(lt, .95, .35), land = C.rb * C.k * .7 + (18 + C.PR * C.k * 1.3 - C.rb * C.k * .7) * .45;
    fb.setAttribute('transform', `translate(70,${r1(lerp(-300, land - 10, fk * fk) + p(lt, 1.3, .6) * 6)}) rotate(${r1(fk * 50)}) scale(1.15)`);
    fb.setAttribute('opacity', r1(clamp((lt - .95) * 12)));
    const rk = p(lt, 1.3, .9);
    ripple.setAttribute('cx', 70); ripple.setAttribute('cy', r1(land + 4)); ripple.setAttribute('rx', r1(20 + 110 * eOut(rk))); ripple.setAttribute('ry', r1((20 + 110 * eOut(rk)) * C.k)); ripple.setAttribute('opacity', r1(rk > 0 ? .8 * (1 - rk) : 0));
    drops.forEach((d, i) => { const k2 = p(lt, 1.3 + i * .02, .45), a = -Math.PI * (.15 + i * .14);
      d.setAttribute('cx', r1(70 + Math.cos(a) * 90 * k2)); d.setAttribute('cy', r1(land + Math.sin(a) * 120 * Math.sin(k2 * Math.PI) - 4));
      d.setAttribute('opacity', k2 > 0 && k2 < 1 ? 1 : 0); });
  };
};

// ---- B · CUCHILLO: el momento del corte, desde más abajo y con el coulant a la izquierda: el cuchillo está dentro,
//      sale hacia arriba y a la derecha manchado de chocolate, la cuña se abre y el chocolate sale a borbotones ----
ILL.coulantCuchillo = (box, o) => {
  const id = ++uid, X = 520, Y = 1440, S = 1.6;
  box.innerHTML = KFULL(`<g class="w" transform="translate(${X},${Y}) scale(${S})"></g>`, kDefs(id));
  const svg = box.firstChild, q = s => svg.querySelector(s), cam = q('.cam');
  const C = coulant3q(q('.w'), id, { k: .24, PR: 255 });
  kBerry(C.back, 212, -24, .75); kBerry(C.back, 230, 0, .68); kLeaf(C.back, 196, -6, 190, .75);
  const kn = mk('g', {}, C.front);
  mk('path', { d: 'M-16,-300 L16,-300 L13,-20 Q0,22 -16,-20 Z', fill: '#e3e7ec', stroke: '#9ba1a8', 'stroke-width': 4 }, kn);
  const smear = mk('path', { d: 'M-15,-150 Q0,-140 14,-160 L13,-20 Q0,22 -15,-20 Z', fill: '#3b1a0c' }, kn);
  mk('path', { d: 'M-6,-290 L-6,-170', stroke: '#fff', 'stroke-width': 4, opacity: .7 }, kn);
  mk('rect', { x: -20, y: -440, width: 40, height: 146, rx: 15, fill: '#2b2b2b' }, kn);
  mk('circle', { cx: 0, cy: -414, r: 5, fill: '#bbb' }, kn); mk('circle', { cx: 0, cy: -336, r: 5, fill: '#bbb' }, kn);
  const gush = mk('path', { fill: `url(#kl${id})` }, C.front);
  return (lt, D, t) => {
    const cp = p(lt, 0, 2.6);
    kCam(cam, 520, 1250, lerp(1.0, 1.06, eInOut(cp)), lerp(1.5, -1, cp), lerp(-10, 20, cp), lerp(0, -20, cp));
    // la cuña: de 34° a 104° de abertura entre 0,25 y 1,1 s
    const op = eInOut(p(lt, .25, .85)), half = lerp(22, 60, op);
    const fl = .12 + .88 * eOut(p(lt, .3, 2.0));
    C.upd(90 - half, 90 + half, fl, t, -20);
    // el cuchillo: dentro del corte en el fotograma 0; sale hacia arriba y a la derecha (0–0,6 s) y se va
    const up = eInOut(p(lt, 0, .6));
    kn.setAttribute('transform', `translate(${r1(lerp(0, 120, up))},${r1(lerp(-6, -90, up))}) rotate(${r1(lerp(0, 20, up))})`);
    kn.setAttribute('opacity', r1(1 - p(lt, .4, .25)));
    smear.setAttribute('opacity', r1(.85));
    // borbotón: una lengua de chocolate que sale del corte al plato
    const g = eOut(p(lt, .2, .9)), yb = C.rb * C.k * .8, w0 = 40 + 50 * op;
    gush.setAttribute('d', `M${r1(-w0)},-60 Q0,-80 ${r1(w0)},-60 L${r1(w0 * .9)},${r1(yb + 20 * g)} Q0,${r1(yb + 50 * g + 8 * Math.sin(t * 3))} ${r1(-w0 * .9)},${r1(yb + 20 * g)} Z`);
    gush.setAttribute('opacity', 0);
  };
};

// ---- C · CUCHARA: vista más alta; la cuchara sale de la cuña cargada de chocolate y se acerca a la cámara con un hilo
//      que gotea hasta romperse; el coulant queda abierto detrás, con el chocolate en el plato ----
ILL.coulantCuchara = (box, o) => {
  const id = ++uid, X = 540, Y = 1330, S = 1.45;
  box.innerHTML = KFULL(`<g class="w" transform="translate(${X},${Y}) scale(${S})"></g><g class="sp"></g>`, kDefs(id));
  const svg = box.firstChild, q = s => svg.querySelector(s), cam = q('.cam');
  const C = coulant3q(q('.w'), id, { k: .62, PR: 255 });
  kBerry(C.back, -200, -50, .75); kBerry(C.back, -218, -14, .68); kLeaf(C.back, -180, -26, -30, .75);
  // bola de helado detrás a la derecha
  const ice = mk('g', { transform: 'translate(186,-96) scale(.62)' }, C.back);
  mk('path', { d: 'M-78,20 Q-85,-70 0,-82 Q85,-70 78,20 Q60,36 40,26 Q22,40 0,28 Q-20,42 -38,28 Q-60,36 -78,20 Z', fill: `url(#kc${id})` }, ice);
  for (let i = 0; i < 7; i++) mk('circle', { cx: -38 + i * 13, cy: -30 + (i % 3) * 14, r: 2.6, fill: '#3a2414', opacity: .7 }, ice);
  const thread = mk('path', { fill: '#3b1a0c' }, q('.sp'));
  const drop = mk('ellipse', { rx: 9, ry: 13, fill: '#3b1a0c', opacity: 0 }, q('.sp'));
  const sp = mk('g', {}, q('.sp'));
  mk('path', { d: 'M20,-8 L300,-150 Q312,-156 318,-144 Q322,-134 310,-128 L34,14 Z', fill: '#c9ced4', stroke: '#8f969d', 'stroke-width': 3 }, sp);
  mk('ellipse', { cx: 0, cy: 0, rx: 92, ry: 58, fill: '#dfe3e7', stroke: '#9ba1a8', 'stroke-width': 4 }, sp);
  mk('path', { d: 'M-70,-14 Q-60,-44 -10,-52', stroke: '#fff', 'stroke-width': 6, fill: 'none', opacity: .7, 'stroke-linecap': 'round' }, sp);
  mk('path', { d: kSmooth([[-74, 4], [-50, -40], [10, -46], [70, -18], [72, 20], [20, 46], [-46, 40]]), fill: `url(#km${id})` }, sp);
  mk('path', { d: kSmooth([[-56, 6], [-30, -26], [26, -26], [58, 2], [40, 30], [-20, 34]]), fill: `url(#kl${id})` }, sp);
  const spHi = mk('path', { d: 'M-30,-6 Q0,-22 30,-10', stroke: 'rgba(255,225,205,.8)', 'stroke-width': 6, fill: 'none', 'stroke-linecap': 'round' }, sp);
  const P0 = [X, Y - 40 * S], P1 = [575, 1640];
  return (lt, D, t) => {
    const cp = p(lt, 0, 2.6);
    kCam(cam, 540, 1300, lerp(1.0, 1.08, eInOut(cp)), lerp(-1, 1, cp), 0, lerp(-10, -30, eInOut(cp)));
    C.upd(34, 146, .45 + .55 * eOut(p(lt, 0, 2.4)), t, 0);
    // cuchara: sale de la cuña (0–1,5 s) hacia delante y abajo, crece (se acerca) y gira un poco
    const m = eInOut(p(lt, 0, 1.5)), sc = lerp(.95, 1.3, m);
    const bx = lerp(P0[0], P1[0], m), by = lerp(P0[1], P1[1], m) - Math.sin(m * Math.PI) * 90;
    sp.setAttribute('transform', `translate(${r1(bx)},${r1(by)}) rotate(${r1(lerp(4, -6, m))}) scale(${r1(sc)})`);
    spHi.setAttribute('opacity', r1(.5 + .4 * Math.sin(t * 3)));
    // hilo de chocolate entre la cuchara y el coulant: se estira y se rompe a 1,6 s; cae una gota
    const br = lt > 1.6, w = lerp(26, 6, m);
    if (!br) {
      const x0 = bx, y0 = by + 40 * sc, x1 = P0[0], y1 = P0[1] + 30;
      thread.setAttribute('d', `M${r1(x0 - w)},${r1(y0)} Q${r1((x0 + x1) / 2)},${r1(Math.max(y0, y1) + 50)} ${r1(x1 - w)},${r1(y1)} L${r1(x1 + w)},${r1(y1)} Q${r1((x0 + x1) / 2 + w)},${r1(Math.max(y0, y1) + 50 + w)} ${r1(x0 + w)},${r1(y0)} Z`);
    } else {
      const k2 = p(lt, 1.6, .35);
      thread.setAttribute('d', `M${r1(bx - 8)},${r1(by + 40 * sc)} Q${r1(bx)},${r1(by + 40 * sc + 70 * (1 - k2))} ${r1(bx + 8)},${r1(by + 40 * sc)} Z`);
      drop.setAttribute('cx', r1(bx)); drop.setAttribute('cy', r1(by + 60 * sc + 120 * k2 * k2)); drop.setAttribute('opacity', k2 < 1 ? 1 : 0);
    }
  };
};
