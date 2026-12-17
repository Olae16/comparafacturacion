
// ======================= PRUEBA DE GANCHO (reels de prueba) =======================
// Dos arranques nuevos; en los dos, la presa TERMINADA y cortada, en tres cuartos: canto dorado de la plancha, interior
// jugoso y rosado con vetas de grasa, brillo, y la salsa de naranja brillante. Coordenadas de página (1080×1920).
// Todo vive dentro de una máscara x 48–1032, y 690–1560: nada cruza el título, el subtítulo ni los bordes.
const gf = n => (+n).toFixed(1);
const gG = (parent, attrs = {}) => mk('g', attrs, parent);
const gPage = box => {
  const id = ++uid;
  box.innerHTML = `<svg viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:visible"><defs>
  <clipPath id="gm${id}"><rect x="48" y="690" width="984" height="870" rx="40"/></clipPath>
  <radialGradient id="gIn${id}" cx=".42" cy=".4" r=".7"><stop offset="0" stop-color="#f7b8ae"/><stop offset=".55" stop-color="#ec9c90"/><stop offset=".85" stop-color="#d98473"/><stop offset="1" stop-color="#c9a08a"/></radialGradient>
  <linearGradient id="gCr${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c06a2c"/><stop offset=".45" stop-color="#8a3f14"/><stop offset="1" stop-color="#4f1f08"/></linearGradient>
  <radialGradient id="gSa${id}" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#ffb04a"/><stop offset=".5" stop-color="${SALSA[0]}"/><stop offset="1" stop-color="${SALSA[1]}"/></radialGradient>
  <linearGradient id="gGl${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc56a" stop-opacity=".95"/><stop offset="1" stop-color="#e0801c" stop-opacity=".85"/></linearGradient>
  <radialGradient id="gPl${id}" cx=".5" cy=".4" r=".62"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e8dfd2"/></radialGradient>
  <linearGradient id="gWd${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c89058"/><stop offset="1" stop-color="#8a5a2c"/></linearGradient>
  <radialGradient id="gLo${id}" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#e9dccb"/><stop offset=".7" stop-color="#d6c3ab"/><stop offset="1" stop-color="#b9a385"/></radialGradient>
  </defs></svg>`;
  const svg = box.firstChild;
  return { svg, id, root: gG(svg, { 'clip-path': `url(#gm${id})` }) };
};
const gStar = 'M0,-16 L4,-4 L16,0 L4,4 L0,16 L-4,4 L-16,0 L-4,-4Z';
const gSparks = (parent, pts) => pts.map(([x, y], i) => ({ g: mk('path', { d: gStar, fill: '#FFF6EA' }, gG(parent)), x, y, i }));
const gTwinkle = (sp, t, k = 1) => sp.forEach(s => { const q = .5 + .5 * Math.sin(t * 3.4 + s.i * 1.9);
  s.g.setAttribute('transform', `translate(${s.x},${s.y}) scale(${gf((.4 + q * .9) * k)}) rotate(${gf(t * 50)})`); s.g.setAttribute('opacity', gf(q * k)) });
const gCam = (g, cx, cy, s, r = 0, dx = 0, dy = 0) => g.setAttribute('transform', `translate(${gf(cx + dx)},${gf(cy + dy)}) rotate(${gf(r)}) scale(${(s).toFixed(3)}) translate(${-cx},${-cy})`);

// RODAJA / PIEZA en tres cuartos: cara del corte (elipse rx, ry: canto dorado, anillo cocido, interior rosado con vetas
// de grasa y brillo) + canto extruido según (vx, vy) con la costra de la plancha. P.id = ids de los degradados.
function gCorte(parent, P, o = {}) {
  const g = gG(parent), side = gG(g), face = gG(g);
  const back = mk('ellipse', { fill: `url(#gCr${P.id})` }, side), quad = mk('path', { fill: `url(#gCr${P.id})` }, side);
  const marks = [...Array(o.marks ?? 3)].map(() => mk('path', { stroke: '#3a1606', 'stroke-width': 9, 'stroke-linecap': 'round', fill: 'none', opacity: .7 }, side));
  const sideHi = mk('path', { stroke: '#e39a5a', 'stroke-width': 6, 'stroke-linecap': 'round', fill: 'none', opacity: .6 }, side);
  const rim = mk('ellipse', { fill: '#7a3612' }, face), ring = mk('ellipse', { fill: '#cfa58c' }, face), inn = mk('ellipse', { fill: `url(#gIn${P.id})` }, face);
  const veins = mk('path', { fill: 'none', stroke: '#fff1e6', 'stroke-linecap': 'round', 'stroke-width': 5, opacity: .85 }, face);
  const veins2 = mk('path', { fill: 'none', stroke: '#ffe4d6', 'stroke-linecap': 'round', 'stroke-width': 3, opacity: .7 }, face);
  const juice = mk('ellipse', { fill: '#ffd0c4', opacity: .55 }, face);
  const hi = mk('ellipse', { fill: '#fff', opacity: .75 }, face), hi2 = mk('circle', { fill: '#fff', opacity: .9 }, face);
  const glaze = mk('path', { fill: 'none', stroke: `url(#gGl${P.id})`, 'stroke-linecap': 'round', opacity: 0 }, g), glazeHi = mk('path', { fill: 'none', stroke: '#fff3d6', 'stroke-width': 5, 'stroke-linecap': 'round', opacity: 0 }, g);
  const drip = mk('ellipse', { fill: '#f39a2e', opacity: 0 }, g);
  const S = { g, rx: 0, ry: 0, set(rx, ry, vx, vy) {
    S.rx = rx; S.ry = ry;
    const L = Math.hypot(vx, vy) || 1, nx = -vy / L, ny = vx / L, t1 = Math.atan2(ry * ny, rx * nx), t2 = t1 + Math.PI;
    const Pt = t => [rx * Math.cos(t), ry * Math.sin(t)], a = Pt(t1), b = Pt(t2);
    back.setAttribute('cx', gf(vx)); back.setAttribute('cy', gf(vy)); back.setAttribute('rx', gf(rx)); back.setAttribute('ry', gf(ry));
    quad.setAttribute('d', `M${gf(a[0])},${gf(a[1])} L${gf(a[0] + vx)},${gf(a[1] + vy)} L${gf(b[0] + vx)},${gf(b[1] + vy)} L${gf(b[0])},${gf(b[1])}Z`);
    marks.forEach((m, k) => { const f = (k + 1) / (marks.length + 1); m.setAttribute('d', `M${gf(vx * f + rx * .2)},${gf(vy * f - ry * .95)} l${gf(-rx * .35)},${gf(ry * 1.2)}`); });
    sideHi.setAttribute('d', `M${gf(vx * .15)},${gf(vy * .15 - ry * .92)} L${gf(vx * .85)},${gf(vy * .85 - ry * .92)}`);
    rim.setAttribute('rx', gf(rx)); rim.setAttribute('ry', gf(ry));
    ring.setAttribute('rx', gf(rx * .93)); ring.setAttribute('ry', gf(ry * .93));
    inn.setAttribute('rx', gf(rx * .86)); inn.setAttribute('ry', gf(ry * .86));
    veins.setAttribute('d', `M${gf(-rx * .6)},${gf(-ry * .1)} q${gf(rx * .25)},${gf(-ry * .3)} ${gf(rx * .5)},${gf(-ry * .12)} t${gf(rx * .55)},${gf(ry * .05)} M${gf(-rx * .35)},${gf(ry * .38)} q${gf(rx * .3)},${gf(-ry * .22)} ${gf(rx * .62)},${gf(-ry * .02)}`);
    veins2.setAttribute('d', `M${gf(-rx * .2)},${gf(-ry * .55)} q${gf(rx * .2)},${gf(ry * .15)} ${gf(rx * .45)},${gf(-ry * .05)} M${gf(rx * .15)},${gf(ry * .2)} q${gf(rx * .12)},${gf(ry * .12)} ${gf(rx * .3)},${gf(ry * .02)} M${gf(-rx * .62)},${gf(ry * .18)} q${gf(rx * .1)},${gf(-ry * .1)} ${gf(rx * .2)},${gf(ry * .04)}`);
    juice.setAttribute('cx', gf(rx * .1)); juice.setAttribute('cy', gf(ry * .05)); juice.setAttribute('rx', gf(rx * .3)); juice.setAttribute('ry', gf(ry * .22));
    hi.setAttribute('cx', gf(-rx * .3)); hi.setAttribute('cy', gf(-ry * .42)); hi.setAttribute('rx', gf(rx * .26)); hi.setAttribute('ry', gf(ry * .08 + 2));
    hi2.setAttribute('cx', gf(rx * .42)); hi2.setAttribute('cy', gf(-ry * .32)); hi2.setAttribute('r', gf(Math.max(3, Math.min(rx, ry) * .06)));
    // salsa: un cordón brillante sobre el borde de arriba de la cara y una gota que cae por la cara
    const sw = Math.max(10, ry * .17);
    glaze.setAttribute('stroke-width', gf(sw));
    glaze.setAttribute('d', `M${gf(-rx * .8)},${gf(-ry * .55)} A${gf(rx * .97)},${gf(ry * .97)} 0 0 1 ${gf(rx * .8)},${gf(-ry * .55)}`);
    glazeHi.setAttribute('d', `M${gf(-rx * .45)},${gf(-ry * .86)} A${gf(rx * .95)},${gf(ry * .95)} 0 0 1 ${gf(rx * .15)},${gf(-ry * .95)}`);
    drip.setAttribute('cx', gf(rx * .32)); drip.setAttribute('cy', gf(-ry * .66)); drip.setAttribute('rx', gf(sw * .55)); drip.setAttribute('ry', gf(sw * 1.1));
  }, glaze(k) { glaze.setAttribute('opacity', gf(.95 * k)); glazeHi.setAttribute('opacity', gf(.8 * k)); drip.setAttribute('opacity', gf(.95 * clamp(k * 1.5 - .5))); } };
  S.set(o.rx ?? 150, o.ry ?? 110, o.vx ?? 0, o.vy ?? 40);
  return S;
}
// charco de salsa brillante
const gSalsa = (parent, P, d) => { const g = gG(parent); mk('path', { d, fill: `url(#gSa${P.id})` }, g);
  return g; };

// ---- A · sensorial: plato blanco en tres cuartos, la pieza empezada detrás y cuatro rodajas gruesas en escalera; una
// cuchara vierte la salsa brillante (0,15–1,05 s). Corte a 1,10 s: macro de las rodajas glaseadas; la de delante se
// levanta un poco (tenedor) y enseña el interior jugoso; destellos y una gota que resbala. ----
ILL.presaJugosa = (box, o) => {
  const P = gPage(box), cam = gG(P.root), cx = 540, cy = 1170;
  mk('ellipse', { cx, cy: cy + 120, rx: 480, ry: 150, fill: 'rgba(0,0,0,.38)' }, cam);
  mk('ellipse', { cx, cy: cy + 80, rx: 478, ry: 236, fill: '#1f5a44' }, cam);
  mk('ellipse', { cx, cy: cy + 74, rx: 450, ry: 214, fill: `url(#gPl${P.id})` }, cam);
  const pool = gSalsa(cam, P, `M150,${cy + 120} Q260,${cy - 10} 520,${cy + 10} Q800,${cy + 20} 900,${cy + 110} Q840,${cy + 230} 540,${cy + 240} Q230,${cy + 236} 150,${cy + 120}Z`);
  const poolHi = mk('path', { d: `M230,${cy + 110} Q420,${cy + 60} 640,${cy + 80}`, stroke: '#ffd08a', 'stroke-width': 10, fill: 'none', 'stroke-linecap': 'round', opacity: .7 }, cam);
  tomillo(cam, 230, cy - 60, 1.2, -20); mediaNaranja(cam, 900, cy - 20, 58);
  // pieza empezada, detrás a la derecha: cara del corte hacia la cámara, cuerpo hacia el fondo
  const pieza = gCorte(gG(cam, { transform: `translate(700,${cy - 20})` }), P, { rx: 150, ry: 128, vx: 120, vy: -70, marks: 4 });
  // rodajas en escalera (de atrás a delante)
  const R = [[560, cy + 20, 128, 108], [450, cy + 60, 132, 112], [340, cy + 100, 136, 116]].map(([x, y, rx, ry], i) => {
    const h = gG(cam); const c = gCorte(h, P, { rx, ry, vx: 30, vy: -34, marks: 0 }); return { h, c, x, y, i }; });
  const front = gG(cam), fc = gCorte(front, P, { rx: 150, ry: 124, vx: 34, vy: -38, marks: 0 });
  [[500, cy + 160, 1.25, -12], [250, cy + 190, 1.1, 14]].forEach(([x, y, s, r]) => gajo(cam, x, y, s, r));
  // cuchara con salsa
  const spoon = gG(cam); spoon.innerHTML = `<ellipse rx="96" ry="58" fill="#b9c0c6" stroke="#5d646a" stroke-width="6"/><ellipse rx="80" ry="44" fill="${SALSA[0]}"/><ellipse cx="-20" cy="-14" rx="30" ry="8" fill="#ffd08a" opacity=".8"/><rect x="88" y="-14" width="230" height="28" rx="14" fill="#8d959b" stroke="#5d646a" stroke-width="4"/>`;
  const stream = mk('path', { fill: 'none', stroke: `url(#gGl${P.id})`, 'stroke-width': 22, 'stroke-linecap': 'round' }, cam);
  const drop = mk('ellipse', { rx: 10, ry: 15, fill: '#ffc56a', opacity: 0 }, cam);
  const sp = gSparks(cam, [[300, cy - 20], [470, cy - 40], [600, cy - 120], [760, cy - 120], [420, cy + 120]]);
  return (lt, D, t) => {
    const cut = lt >= 1.1;
    // salsa: cae de 0,15 a 1,05 s y cubre las rodajas de detrás hacia delante
    const pour = clamp(p(lt, .15, .9));
    spoon.setAttribute('transform', `translate(${gf(lerp(430, 520, pour))},${gf(cy - 300 + 30 * Math.sin(pour * 3.14))}) rotate(${gf(-8 - 38 * eInOut(clamp(pour * 3)) + 30 * clamp((pour - .85) / .15))})`);
    const sx = lerp(400, 300, pour), sy = cy - 270;
    stream.setAttribute('d', `M${gf(sx)},${gf(sy)} Q${gf(sx - 10)},${gf(sy + 120)} ${gf(sx - 20 * pour)},${gf(cy - 30 + 70 * pour)}`);
    stream.setAttribute('opacity', pour > 0 && pour < 1 && !cut ? .95 : 0);
    R.forEach(r => r.c.glaze(clamp((pour - .15 - r.i * .15) / .3) || (cut ? 1 : 0)));
    fc.glaze(cut ? 1 : clamp((pour - .7) / .3));
    pieza.glaze(cut ? 1 : clamp((pour - .1) / .4) * .8);
    R.forEach(r => r.h.setAttribute('transform', `translate(${r.x},${r.y})`));
    // la de delante: en el macro, el tenedor la levanta un poco (gira hacia la cámara) y enseña más la cara
    const lift = cut ? eInOut(p(lt, 1.35, .8)) : 0;
    fc.set(150, 124 + 26 * lift, 34 - 20 * lift, -38 + 18 * lift);
    front.setAttribute('transform', `translate(${gf(230 - 10 * lift)},${gf(cy + 120 - 40 * lift)}) rotate(${gf(-6 * lift)})`);
    // gota de jugo que resbala por la cara en el macro
    const dk = cut ? clamp(p(lt, 1.6, 1.2)) : 0;
    drop.setAttribute('cx', gf(230 + 40)); drop.setAttribute('cy', gf(cy + 110 - 40 * lift + 70 * dk)); drop.setAttribute('opacity', gf(cut ? .9 * (1 - clamp((dk - .85) / .15)) : 0));
    if (!cut) gCam(cam, cx, cy, lerp(1.0, 1.06, eInOut(p(lt, 0, 1.1))), lerp(-1.2, 0, p(lt, 0, 1.1)), 0, -40);
    else gCam(cam, 330, cy + 60, lerp(1.85, 2.0, eOut(p(lt, 1.1, 2.6))), lerp(2, -1, p(lt, 1.1, 2.6)), 210, -10);
    gTwinkle(sp, t, cut ? .8 : .55);
    poolHi.setAttribute('opacity', gf(.45 + .3 * Math.sin(t * 2)));
  };
};

// ---- B · error: tabla de madera en tres cuartos con la presa empezada (cara del corte rosada hacia la cámara) y tres
// rodajas tumbadas; el cuchillo corta otra (0,1–0,75 s) y cae hacia delante (0,75–1,05 s). Corte a 1,12 s: dos rodajas
// lado a lado, LOMO (claro, prieto, seco, con grietas) y PRESA (rosada, vetas, brillo, una gota); ✗ al lomo (1,45 s) y
// ✓ a la presa (1,9 s). ----
ILL.presaLomo = (box, o) => {
  const P = gPage(box), root = P.root, cx = 540, cy = 1150;
  // plano 1
  const s1 = gG(root);
  mk('path', { d: `M70,${cy + 40} L250,${cy - 190} L1010,${cy - 150} L990,${cy + 250} L120,${cy + 290}Z`, fill: 'rgba(0,0,0,.35)', transform: 'translate(10,24)' }, s1);
  mk('path', { d: `M70,${cy + 40} L250,${cy - 190} L1010,${cy - 150} L990,${cy + 250} L120,${cy + 290}Z`, fill: `url(#gWd${P.id})`, stroke: '#5e3a18', 'stroke-width': 6 }, s1);
  mk('path', { d: `M120,${cy + 290} L990,${cy + 250} L992,${cy + 280} L124,${cy + 322}Z`, fill: '#6d4522' }, s1);
  for (let k = 0; k < 6; k++) mk('path', { d: `M${200 + k * 20},${cy - 120 + k * 70} Q560,${cy - 140 + k * 70} 980,${cy - 120 + k * 66}`, stroke: '#b07a44', 'stroke-width': 4, fill: 'none', opacity: .5 }, s1);
  gSalsa(s1, P, `M640,${cy + 150} Q760,${cy + 90} 900,${cy + 140} Q940,${cy + 210} 800,${cy + 230} Q660,${cy + 230} 640,${cy + 150}Z`);
  const roast = gCorte(gG(s1, { transform: `translate(560,${cy - 10})` }), P, { rx: 150, ry: 132, vx: -330, vy: -90, marks: 5 });
  const lying = [[420, cy + 170, 118, 64], [600, cy + 200, 118, 64], [780, cy + 180, 112, 60]].map(([x, y, rx, ry]) => {
    const h = gG(s1, { transform: `translate(${x},${y})` }); const c = gCorte(h, P, { rx, ry, vx: 0, vy: 26, marks: 0 }); c.glaze(.0); return c; });
  const fall = gG(s1), fs = gCorte(fall, P, { rx: 150, ry: 132, vx: -30, vy: -8, marks: 0 });
  const knife = gG(s1); knife.innerHTML = `<path d="M-14,-250 L14,-250 L18,40 Q0,70 -18,40Z" fill="#dfe5ea" stroke="#6b7884" stroke-width="4"/><path d="M-6,-240 L-6,30" stroke="#fff" stroke-width="5" opacity=".7"/><rect x="-22" y="-400" width="44" height="160" rx="16" fill="#2b2b30"/>`;
  const sp1 = gSparks(s1, [[560, cy - 60], [470, cy + 140], [650, cy + 170]]);
  // plano 2: comparación
  const s2 = gG(root, { opacity: 0 });
  mk('path', { d: `M48,${cy - 300} L1032,${cy - 300} L1032,${cy + 420} L48,${cy + 420}Z`, fill: `url(#gWd${P.id})` }, s2);
  for (let k = 0; k < 7; k++) mk('path', { d: `M48,${cy - 250 + k * 100} Q540,${cy - 280 + k * 100} 1032,${cy - 250 + k * 96}`, stroke: '#b07a44', 'stroke-width': 5, fill: 'none', opacity: .45 }, s2);
  // lomo: rodaja clara y prieta, sin vetas, mate, con grietas
  const lo = gG(s2, { transform: `translate(300,${cy + 40})` });
  mk('ellipse', { cx: 8, cy: 40, rx: 200, ry: 130, fill: 'rgba(0,0,0,.3)' }, lo);
  mk('ellipse', { cx: 0, cy: 26, rx: 200, ry: 132, fill: '#9c7a56' }, lo);
  mk('ellipse', { rx: 200, ry: 132, fill: '#b9a084' }, lo); mk('ellipse', { rx: 182, ry: 118, fill: `url(#gLo${P.id})` }, lo);
  const cracks = mk('path', { d: 'M-120,-30 l40,10 l20,-18 l36,14 M30,40 l30,-14 l26,20 l40,-8 M-60,70 l24,-16 l30,10', stroke: '#a88d6c', 'stroke-width': 5, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, lo);
  // presa: rodaja rosada, con vetas y brillo
  const pr = gG(s2, { transform: `translate(780,${cy + 40})` });
  mk('ellipse', { cx: 8, cy: 40, rx: 200, ry: 130, fill: 'rgba(0,0,0,.3)' }, pr);
  const prc = gCorte(pr, P, { rx: 200, ry: 132, vx: 0, vy: 26, marks: 0 });
  const prDrop = mk('ellipse', { rx: 12, ry: 17, fill: '#ffd0c4', opacity: .9 }, pr);
  const sp2 = gSparks(pr, [[-90, -60], [70, -40], [20, 50]]);
  const tag = (g, x, y, txt, on) => { const t = gG(g, { transform: `translate(${x},${y})` });
    mk('rect', { x: -110, y: -36, width: 220, height: 72, rx: 36, fill: on ? NAR : 'rgba(255,246,230,.9)' }, t);
    const tx = mk('text', { y: 14, 'text-anchor': 'middle', style: `font:800 40px Inter;fill:${TINTA}` }, t); tx.textContent = txt; return t; };
  tag(lo, 0, 230, 'lomo', false); tag(pr, 0, 230, 'presa', true);
  const no = gG(lo); no.innerHTML = `<circle r="62" fill="#c8372d" stroke="${CREMA}" stroke-width="8"/><path d="M-24,-24 L24,24 M24,-24 L-24,24" stroke="#fff" stroke-width="15" stroke-linecap="round"/>`;
  const ok = gG(pr); ok.innerHTML = okSVG.replace('opacity="0"', '');
  return (lt, D, t) => {
    const cut = lt >= 1.12;
    s1.setAttribute('opacity', cut ? 0 : 1); s2.setAttribute('opacity', cut ? 1 : 0);
    if (!cut) {
      gCam(s1, cx, cy, lerp(1.0, 1.07, eInOut(p(lt, 0, 1.12))), lerp(-1.5, 0, p(lt, 0, 1.12)), lerp(0, -16, p(lt, 0, 1.12)), -30);
      const dn = eInOut(p(lt, .1, .6)), up = eInOut(p(lt, .8, .3));
      knife.setAttribute('transform', `translate(${gf(520 - 40 * up)},${gf(cy - 330 + 270 * dn - 300 * up)}) rotate(${gf(6 - 6 * dn - 10 * up)})`);
      knife.setAttribute('opacity', gf(1 - clamp(p(lt, .95, .15))));
      // rodaja que se separa y cae hacia delante (de pie -> tumbada)
      const fk = eBack(p(lt, .72, .35));
      fs.set(150 - 32 * fk, 132 - 68 * fk, -30 + 30 * fk, -8 + 34 * fk);
      fall.setAttribute('transform', `translate(${gf(560 + 30 * fk)},${gf(cy - 10 + 190 * fk)})`);
      gTwinkle(sp1, t, .6);
    } else {
      const k = lt - 1.12;
      gCam(s2, cx, cy + 40, lerp(1.0, 1.06, eOut(clamp(k / 2.6))));
      cracks.setAttribute('opacity', gf(.5 + .5 * clamp(k / .6)));
      const a = eBack(p(lt, 1.45, .35)), b = eBack(p(lt, 1.9, .35));
      no.setAttribute('transform', `translate(150,-110) scale(${gf(Math.max(.01, a))})`); no.setAttribute('opacity', gf(clamp(a * 2)));
      ok.setAttribute('transform', `translate(150,-110) scale(${gf(Math.max(.01, b))})`); ok.setAttribute('opacity', gf(clamp(b * 2)));
      prc.glaze(.0);
      prDrop.setAttribute('cx', 40); prDrop.setAttribute('cy', gf(10 + 60 * clamp(p(lt, 1.4, 1.6))));
      gTwinkle(sp2, t, .9);
    }
  };
};
