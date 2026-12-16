
// ======================= PRUEBA DE GANCHO (reels de prueba) =======================
// Cuatro arranques nuevos; en todos, el rape alangostado TERMINADO en tres cuartos: medallones gruesos con la costra
// roja de pimentón en el canto y la cara blanca y nacarada a la vista, con brillo. Nada cruza el título (y<600) ni la
// píldora (y>1500); nada toca los bordes.
const GDEFS = DEFS + `
<radialGradient id="gNac" cx=".42" cy=".38" r=".72"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#fdf8f2"/><stop offset=".8" stop-color="#f4e7dc"/><stop offset="1" stop-color="#f2c9b6"/></radialGradient>
<linearGradient id="gSheen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9ecff" stop-opacity=".0"/><stop offset=".35" stop-color="#e6f2ff" stop-opacity=".55"/><stop offset=".5" stop-color="#ffe3ef" stop-opacity=".45"/><stop offset=".7" stop-color="#ffffff" stop-opacity="0"/></linearGradient>
<linearGradient id="gSide" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8f2410"/><stop offset=".3" stop-color="#E0532F"/><stop offset=".45" stop-color="#F47E52"/><stop offset=".7" stop-color="#C93B1E"/><stop offset="1" stop-color="#7a1d0c"/></linearGradient>
<linearGradient id="gLog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F47E52"/><stop offset=".3" stop-color="#E0532F"/><stop offset=".75" stop-color="#B8361B"/><stop offset="1" stop-color="#7a1d0c"/></linearGradient>
<linearGradient id="gSlate" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b4750"/><stop offset="1" stop-color="#1f282e"/></linearGradient>`;

// medallón en tres cuartos: cara (elipse rx, ry) + canto extruido según (vx, vy). Se actualiza con set().
function med3(parent, o = {}) {
  const g = G(parent), side = G(g);
  const back = mk('ellipse', { fill: 'url(#gSide)' }, side), quad = mk('path', { fill: 'url(#gSide)' }, side);
  const specks = [...Array(14)].map(() => ({ c: mk('circle', { r: f1(2 + rnd() * 3), fill: K.papDark, opacity: .55 }, side), a: rnd(), b: .2 + rnd() * .7 }));
  const face = G(g);
  const rim = mk('ellipse', { fill: K.pap }, face), rimIn = mk('ellipse', { fill: '#ef8a66' }, face), nac = mk('ellipse', { fill: 'url(#gNac)' }, face);
  const sheen = mk('ellipse', { fill: 'url(#gSheen)' }, face);
  const fib = mk('path', { fill: 'none', stroke: '#e9d8c8', 'stroke-width': 4, 'stroke-linecap': 'round', opacity: .9 }, face);
  const hi = mk('ellipse', { fill: '#fff', opacity: .9 }, face), hi2 = mk('circle', { fill: '#fff', opacity: .95 }, face);
  const S = { g, set(rx, ry, vx, vy) {
    // tangentes de la elipse perpendiculares a v
    const L = Math.hypot(vx, vy) || 1, nx = -vy / L, ny = vx / L, t1 = Math.atan2(ry * ny, rx * nx), t2 = t1 + Math.PI;
    const P = t => [rx * Math.cos(t), ry * Math.sin(t)], a = P(t1), b = P(t2);
    back.setAttribute('cx', f1(vx)); back.setAttribute('cy', f1(vy)); back.setAttribute('rx', f1(rx)); back.setAttribute('ry', f1(ry));
    quad.setAttribute('d', `M${f1(a[0])},${f1(a[1])} L${f1(a[0] + vx)},${f1(a[1] + vy)} L${f1(b[0] + vx)},${f1(b[1] + vy)} L${f1(b[0])},${f1(b[1])}Z`);
    specks.forEach(s => { const t = Math.PI * (.05 + .9 * s.a); s.c.setAttribute('cx', f1(rx * Math.cos(t) + vx * s.b)); s.c.setAttribute('cy', f1(ry * Math.sin(t) + vy * s.b)); });
    rim.setAttribute('rx', f1(rx)); rim.setAttribute('ry', f1(ry));
    rimIn.setAttribute('rx', f1(rx * .93)); rimIn.setAttribute('ry', f1(ry * .93));
    nac.setAttribute('rx', f1(rx * .87)); nac.setAttribute('ry', f1(ry * .87));
    sheen.setAttribute('rx', f1(rx * .84)); sheen.setAttribute('ry', f1(ry * .84));
    fib.setAttribute('d', `M${f1(-rx * .55)},${f1(-ry * .05)} Q0,${f1(-ry * .5)} ${f1(rx * .55)},${f1(-ry * .05)} M${f1(-rx * .4)},${f1(ry * .3)} Q0,${f1(ry * .02)} ${f1(rx * .4)},${f1(ry * .3)} M${f1(-rx * .15)},${f1(-ry * .2)} Q0,${f1(-ry * .3)} ${f1(rx * .15)},${f1(-ry * .2)}`);
    hi.setAttribute('cx', f1(-rx * .32)); hi.setAttribute('cy', f1(-ry * .4)); hi.setAttribute('rx', f1(rx * .24)); hi.setAttribute('ry', f1(ry * .09 + 2));
    hi2.setAttribute('cx', f1(rx * .38)); hi2.setAttribute('cy', f1(-ry * .3)); hi2.setAttribute('r', f1(Math.max(3, Math.min(rx, ry) * .05)));
  } };
  S.set(o.rx ?? 150, o.ry ?? 80, o.vx ?? 0, o.vy ?? 50);
  return S;
}
// lechuga en juliana dentro de una elipse
function lechuga(parent, cx, cy, rx, ry, n = 110) {
  const g = G(parent);
  for (let i = 0; i < n; i++) {
    const a = rnd() * 6.283, rr = Math.sqrt(rnd()), x = cx + Math.cos(a) * rr * rx, y = cy + Math.sin(a) * rr * ry, l = 30 + rnd() * 44, an = rnd() * 3.14;
    mk('path', { d: `M${f1(x)},${f1(y)} q${f1(Math.cos(an) * l / 2)},${f1(-9)} ${f1(Math.cos(an) * l)},${f1(Math.sin(an) * l * .4)}`, fill: 'none', stroke: rnd() < .5 ? K.leaf : K.leafDark, 'stroke-width': 8, 'stroke-linecap': 'round' }, g);
  }
  return g;
}
const destellos = (parent, pts) => pts.map(([x, y], i) => ({ g: mk('path', { d: estrella, fill: '#FFF6EA' }, G(parent)), x, y, i }));
const brilla = (spk, t, k = 1) => spk.forEach(s => { const q = .5 + .5 * Math.sin(t * 3.2 + s.i * 1.9); s.g.setAttribute('transform', `translate(${s.x},${s.y}) scale(${f1((.45 + q * .9) * k)}) rotate(${f1(t * 50)})`); s.g.setAttribute('opacity', f1(q * k)); });
const camara = (g, cx, cy, s, r = 0, dx = 0, dy = 0) => g.setAttribute('transform', `translate(${f1(cx + dx)},${f1(cy + dy)}) rotate(${f1(r)}) scale(${f1(s * 1000) / 1000}) translate(${-cx},${-cy})`);
const tenedor = parent => { const g = G(parent); g.innerHTML = `<path d="M-40,0 L40,0 L40,34 Q40,60 12,64 L8,230 Q0,240 -8,230 L-12,64 Q-40,60 -40,34Z" fill="#e4eaef" stroke="#6b7884" stroke-width="5"/>${[-30, -10, 10, 30].map(x => `<rect x="${x - 5}" y="-80" width="10" height="86" rx="5" fill="#e4eaef" stroke="#6b7884" stroke-width="3"/>`).join('')}<path d="M-26,20 L-26,50" stroke="#fff" stroke-width="5" opacity=".7"/>`; return g; };

// ---- A · sensorial: macro de tres medallones sobre lechuga; el tenedor entra en el de delante y lo abre en dos ----
ILL.rapeTierno = (box, o) => {
  const svg = page(box, GDEFS), root = G(svg), cam = G(root), cx = 540, cy = 1130;
  mk('ellipse', { cx, cy: cy + 150, rx: 440, ry: 120, fill: 'rgba(0,0,0,.4)' }, cam);
  mk('ellipse', { cx, cy: cy + 110, rx: 450, ry: 196, fill: '#f6f2ea', stroke: '#2b6f8a', 'stroke-width': 12 }, cam);
  mk('ellipse', { cx, cy: cy + 104, rx: 400, ry: 150, fill: '#e9e2d4' }, cam);
  lechuga(cam, cx, cy + 100, 360, 120);
  const mb1 = med3(G(cam, { transform: `translate(300,${cy - 40})` }), { rx: 190, ry: 106, vx: -6, vy: 76 });
  const mb2 = med3(G(cam, { transform: `translate(790,${cy - 50})` }), { rx: 185, ry: 103, vx: 6, vy: 76 });
  // el de delante, en dos mitades (recortes) que se separan
  const front = G(cam), halves = ['L', 'R'].map(side => {
    const id = 'hf' + side + (++uid), cp = mk('clipPath', { id }, svg.querySelector('defs'));
    mk('rect', side === 'L' ? { x: -400, y: -400, width: 400, height: 800 } : { x: 0, y: -400, width: 400, height: 800 }, cp);
    const hg = G(front), inner = G(hg, { 'clip-path': `url(#${id})` }), m = med3(inner, { rx: 262, ry: 146, vx: 0, vy: 98 });
    return { hg, m, s: side === 'L' ? -1 : 1 };
  });
  const crack = mk('path', { d: '', fill: 'none', stroke: '#e8d5c3', 'stroke-width': 6, 'stroke-linecap': 'round' }, front);
  const fork = tenedor(cam);
  const spk = destellos(cam, [[180, cy - 160], [930, cy - 140], [620, cy - 120], [420, cy + 40]]);
  return (lt, D, t) => {
    camara(cam, cx, cy, lerp(1.04, 1.12, eInOut(p(lt, 0, 2.6))), lerp(-1.5, 1.5, eInOut(p(lt, 0, 2.6))), lerp(-10, 10, eInOut(p(lt, 0, 2.6))));
    // tenedor: arriba (0 s), baja y se clava (0,2–0,8 s), abre (0,8–1,5 s) y sale (1,6–2,2 s)
    const dn = eInOut(p(lt, .15, .65)), up = eInOut(p(lt, 1.55, .6)), sp = eBack(p(lt, .8, .75));
    fork.setAttribute('transform', `translate(${f1(560 + 10 * sp)},${f1(cy - 330 + 210 * dn - 340 * up)}) rotate(${f1(8 - 8 * dn + 14 * up)})`);
    fork.setAttribute('opacity', f1(1 - clamp(p(lt, 1.9, .3))));
    halves.forEach(h => h.hg.setAttribute('transform', `translate(${f1(cx + h.s * 46 * sp)},${f1(cy + 70 + 8 * sp)}) rotate(${f1(h.s * 7 * sp)})`));
    crack.setAttribute('d', `M${cx},${f1(cy - 62)} L${cx + 10},${f1(cy + 10)} L${cx - 6},${f1(cy + 90)} L${cx + 4},${f1(cy + 200)}`);
    crack.setAttribute('opacity', f1(clamp(p(lt, .55, .2)) * (1 - clamp(p(lt, .85, .2)))));
    brilla(spk, t, .6 + .4 * clamp(p(lt, .8, .5)));
  };
};

// ---- B · error: el lomo rojo entero sobre la tabla, ya empezado; el cuchillo corta otro medallón y cae hacia delante ----
ILL.rapeCorte = (box, o) => {
  const svg = page(box, GDEFS), root = G(svg), cam = G(root), cx = 540, cy = 1120;
  // tabla de madera en tres cuartos
  mk('path', { d: `M140,${cy - 40} L950,${cy - 80} L975,${cy + 300} L110,${cy + 340}Z`, fill: K.woodDark }, cam);
  mk('path', { d: `M140,${cy - 70} L950,${cy - 110} L975,${cy + 270} L110,${cy + 310}Z`, fill: 'url(#gWood)', stroke: K.woodDark, 'stroke-width': 6 }, cam);
  for (let i = 0; i < 5; i++) mk('path', { d: `M${150 + i * 8},${f1(cy - 40 + i * 70)} Q540,${f1(cy - 60 + i * 72)} ${930 + i * 8},${f1(cy - 80 + i * 70)}`, fill: 'none', stroke: '#a8743f', 'stroke-width': 4, opacity: .5 }, cam);
  // lomo: cilindro que se estrecha hacia el fondo-izquierda; la cara del corte mira a cámara (derecha-delante)
  const lg = G(cam), Rf = 150, x0 = 150, y0 = cy - 30;
  const logP = mk('path', { fill: 'url(#gLog)', stroke: K.papDark, 'stroke-width': 5 }, lg);
  const rings = G(lg), sp = G(lg);
  for (let i = 0; i < 40; i++) mk('circle', { cx: f1(180 + rnd() * 420), cy: f1(y0 - 60 + rnd() * 150), r: f1(2 + rnd() * 3), fill: K.papDark, opacity: .5 }, sp);
  mk('path', { d: `M190,${y0 - 70} Q400,${y0 - 150} 600,${y0 - 120}`, fill: 'none', stroke: '#fff', 'stroke-width': 12, 'stroke-linecap': 'round', opacity: .35 }, lg);
  const endFace = med3(G(lg), { rx: 80, ry: Rf, vx: 0, vy: 0 });
  // medallones ya cortados, tumbados delante
  const lying = [[330, cy + 170, 140, 78], [560, cy + 200, 150, 84]].map(([x, y, rx, ry]) => { const g = G(cam, { transform: `translate(${x},${y})` }); med3(g, { rx, ry, vx: 0, vy: 52 }); return g; });
  // el que se corta ahora: de pie junto a la cara y cae hacia delante
  const fallG = G(cam), fall = med3(fallG, { rx: 70, ry: Rf, vx: -40, vy: 0 });
  const kn = cuchillo(G(cam));
  const spk = destellos(cam, [[880, cy - 210], [770, cy + 250], [200, cy + 230]]);
  return (lt, D, t) => {
    const z = eInOut(p(lt, 0, 2.6));
    camara(cam, cx, cy, lerp(1.06, 1.14, z), lerp(1.2, -1, z), lerp(0, -8, z), lerp(0, -10, z));
    // corte: el cuchillo baja 0,1–0,7 s; el medallón se separa y cae 0,7–1,45 s; el cuchillo se va 1,2–1,9 s
    const dn = eInOut(p(lt, .1, .6)), fl = eInOut(p(lt, .7, .75)), out = eInOut(p(lt, 1.2, .7));
    const faceX = 700 - 70 * Math.min(1, dn * 1.2 + fl);   // el lomo «acorta» cuando se separa la rodaja
    logP.setAttribute('d', `M170,${y0 - 92} Q400,${y0 - 128} ${f1(faceX)},${y0 - Rf} L${f1(faceX)},${y0 + Rf} Q400,${y0 + 112} 170,${y0 + 72} Q118,${y0 - 10} 170,${y0 - 92}Z`);
    endFace.g.setAttribute('transform', `translate(${f1(faceX)},${y0})`);
    // medallón que cae: de pie (rx 70, ry 150) a tumbado (rx 150, ry 84) y hacia delante
    const fx = lerp(faceX + 66, 800, fl), fy = lerp(y0, cy + 175, eOut(fl));
    fall.set(lerp(70, 150, fl), lerp(Rf, 84, fl), lerp(-44, 0, fl), lerp(0, 52, fl));
    fallG.setAttribute('transform', `translate(${f1(fx)},${f1(fy)}) rotate(${f1(-8 * Math.sin(Math.PI * fl))})`);
    fallG.setAttribute('opacity', dn > .55 ? 1 : 0);
    kn.setAttribute('transform', `translate(${f1(faceX + 40 + 120 * out)},${f1(lerp(y0 - Rf - 60, y0 + Rf - 30, dn) - 420 * out)}) rotate(${f1(4 + 20 * out)}) scale(.8)`);
    kn.setAttribute('opacity', f1(1 - clamp(p(lt, 1.6, .35))));
    brilla(spk, t);
  };
};

// ---- C · cifra: fila de medallones de pie sobre una fuente larga; caen uno tras otro en abanico, como fichas ----
ILL.rapeAbanico = (box, o) => {
  const svg = page(box, GDEFS), root = G(svg), cam = G(root), cx = 540, cy = 1100;
  mk('ellipse', { cx, cy: cy + 170, rx: 500, ry: 120, fill: 'rgba(0,0,0,.42)' }, cam);
  mk('path', { d: `M110,${cy + 10} Q540,${cy - 150} 965,${cy - 70} L975,${cy + 90} Q540,${cy + 300} 100,${cy + 190}Z`, fill: 'url(#gSlate)', stroke: '#11181c', 'stroke-width': 8 }, cam);
  lechuga(cam, 540, cy + 60, 380, 90, 70);
  // 6 medallones en diagonal (detrás-izquierda pequeños, delante-derecha grandes)
  const N = 6, M = [...Array(N)].map((_, i) => {
    const u = i / (N - 1), g = G(cam), m = med3(g, {});
    return { g, m, u, x: lerp(235, 790, u), y: lerp(cy - 10, cy + 70, u), r: lerp(132, 176, u) };
  });
  const spk = destellos(cam, [[150, cy - 190], [960, cy - 210], [900, cy + 200]]);
  const ramita = G(cam, { transform: `translate(150,${cy + 120}) rotate(-20)` });
  ramita.innerHTML = `<path d="M0,0 Q40,-20 90,-8" stroke="${K.leafDark}" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cx="40" cy="-26" rx="22" ry="12" fill="${K.leaf}"/><ellipse cx="74" cy="-26" rx="20" ry="11" fill="${K.leafDark}"/><ellipse cx="28" cy="6" rx="18" ry="10" fill="${K.leaf}"/>`;
  return (lt, D, t) => {
    const z = eInOut(p(lt, 0, 2.6));
    camara(cam, cx, cy, lerp(1.04, 1.11, z), lerp(-2, 1, z), lerp(18, -18, z), 0);
    // caen de delante hacia atrás: el primero ya medio tumbado en el fotograma 0
    M.forEach((q, i) => {
      const k = eInOut(clamp(p(lt, -0.25 + (N - 1 - i) * .3, .55)));
      q.m.set(lerp(q.r * .5, q.r, k), lerp(q.r, q.r * .56, k), lerp(-q.r * .32, 0, k), lerp(0, q.r * .34, k));
      q.g.setAttribute('transform', `translate(${f1(q.x + 40 * k)},${f1(q.y - lerp(60, 0, k))}) rotate(${f1(lerp(-4, -10, k))})`);
    });
    brilla(spk, t);
  };
};

// ---- D · pregunta: los medallones montados como una cola de langosta sobre lechuga; un hilo de salsa rosa la recorre ----
ILL.rapeCola = (box, o) => {
  const svg = page(box, GDEFS), root = G(svg), cam = G(root), cx = 540, cy = 1090;
  mk('ellipse', { cx, cy: cy + 200, rx: 440, ry: 160, fill: 'rgba(0,0,0,.42)' }, cam);
  mk('ellipse', { cx, cy: cy + 60, rx: 450, ry: 290, fill: '#f6f2ea', stroke: '#2b6f8a', 'stroke-width': 12 }, cam);
  mk('ellipse', { cx, cy: cy + 54, rx: 392, ry: 244, fill: '#e9e2d4' }, cam);
  lechuga(cam, cx, cy + 50, 360, 220, 150);
  // abanico de la cola (hojas de lechuga en punta) al fondo
  const fan = G(cam);
  // segmentos: de detrás (pequeño) a delante (grande), solapados
  const segs = [...Array(6)].map((_, i) => { const u = i / 5, g = G(cam, { transform: `translate(${f1(cx + 40 * Math.sin(u * 3.1))},${f1(lerp(cy - 150, cy + 225, u))})` }); med3(g, { rx: lerp(120, 225, u), ry: lerp(64, 118, u), vx: 0, vy: lerp(42, 72, u) }); return g; });
  const sauce = mk('path', { d: '', fill: 'none', stroke: K.rosa, 'stroke-width': 15, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cam);
  const sauceHi = mk('path', { d: '', fill: 'none', stroke: '#ffd9cf', 'stroke-width': 4, 'stroke-linecap': 'round', opacity: .8 }, cam);
  let zz = ''; const pts = [];
  for (let i = 0; i <= 12; i++) { const u = i / 12, y = lerp(cy - 160, cy + 225, u), w = lerp(80, 160, u) * (i % 2 ? 1 : -1); pts.push([cx + 40 * Math.sin(u * 3.1) + w, y]); }
  const total = pts.reduce((a, q, i) => a + (i ? Math.hypot(q[0] - pts[i - 1][0], q[1] - pts[i - 1][1]) : 0), 0);
  pts.forEach((q, i) => zz += `${i ? ' L' : 'M'}${f1(q[0])},${f1(q[1])}`);
  [sauce, sauceHi].forEach(s => { s.setAttribute('d', zz); s.setAttribute('stroke-dasharray', `${f1(total)} ${f1(total)}`); });
  const spk = destellos(cam, [[220, cy - 120], [860, cy - 100], [890, cy + 300], [190, cy + 290]]);
  return (lt, D, t) => {
    const z = eInOut(p(lt, 0, 2.6));
    camara(cam, cx, cy, lerp(1.0, 1.08, z), lerp(2.5, -2.5, z), 0, lerp(0, -20, z));
    const k = eInOut(p(lt, .2, 1.5));
    [sauce, sauceHi].forEach(s => s.setAttribute('stroke-dashoffset', f1(total * (1 - k))));
    sauce.setAttribute('opacity', k > 0 ? 1 : 0); sauceHi.setAttribute('opacity', k > 0 ? .8 : 0);
    segs.forEach((g, i) => { const b = Math.sin(Math.PI * clamp(p(lt, .25 + (5 - i) * .14, .35))); g.firstChild.setAttribute('transform', `translate(0,${f1(-10 * b)})`); });
    fan.setAttribute('transform', `translate(${cx},${cy - 50}) scale(${f1(1 + .06 * Math.sin(t * 2.5))}) translate(${-cx},${-(cy - 50)})`);
    brilla(spk, t);
  };
};

// ---- Bordes limpios (escena 3, «el truco»): en el feed el lomo entra desde fuera del encuadre por la izquierda.
// Aquí se desvanece entre x=24 y x=100 (el papel empieza en x=90–120, así que no se toca). Solo en las variantes.
{
  const _papel = ILL.papel;
  ILL.papel = (box, o) => {
    const f = _papel(box, o);
    if (o.mode === 'envuelve') return f;
    const svg = box.firstChild, defs = svg.querySelector('defs'), root = svg.querySelector(':scope > g'), id = 'mb' + (++uid);
    const lg = mk('linearGradient', { id: id + 'g', gradientUnits: 'userSpaceOnUse', x1: 24, y1: 0, x2: 100, y2: 0 }, defs);
    mk('stop', { offset: 0, 'stop-color': '#000' }, lg); mk('stop', { offset: 1, 'stop-color': '#fff' }, lg);
    const m = mk('mask', { id, maskUnits: 'userSpaceOnUse', x: -200, y: -200, width: 1480, height: 2320 }, defs);
    mk('rect', { x: -200, y: -200, width: 1480, height: 2320, fill: `url(#${id}g)` }, m);
    root.setAttribute('mask', `url(#${id})`);
    return f;
  };
}

// ---- Bordes limpios (cierre): la fuente se acerca ×1,05 y su borde azul llegaba a x≈20 al final. Aquí, al 95 %.
{
  const _fuente = ILL.fuente;
  ILL.fuente = (box, o) => {
    const f = _fuente(box, o);
    if (o.mode === 'fin') { const svg = box.firstChild; svg.style.transformOrigin = '540px 1110px'; svg.style.transform = 'scale(.95)'; }
    return f;
  };
}
