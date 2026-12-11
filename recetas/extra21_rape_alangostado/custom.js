// Extra 21 · Rape alangostado — ilustraciones, escenas y fondo propios.
// Se ejecuta dentro de engine.html (helpers: mk, div, pop, p, lerp, eBack, eOut, eInOut, clamp, rnd, hexMix, steamD, md, chipHTML, ILL, SCENES…).
// Todo se dibuja en coordenadas de página (1080×1920). En los pasos, las ilustraciones quedan entre y≈720
// (debajo de títulos y chips) e y≈1410 (encima de los subtítulos). Nada animado cruza un texto.

const f1 = n => (+n).toFixed(1);
const page = (box, defs = '') => {
  box.innerHTML = `<svg viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:visible"><defs>${defs}</defs></svg>`;
  return box.firstChild;
};
const G = (parent, attrs = {}) => mk('g', attrs, parent);
// aparición de la ilustración de un paso (o instantánea)
const appear = (g, lt, instant) => {
  if (instant) { g.setAttribute('opacity', 1); return; }
  g.setAttribute('opacity', f1(clamp(p(lt, 0, .25))));
  g.setAttribute('transform', `translate(0,${f1((1 - eBack(p(lt, 0, .55))) * 70)})`);
};

// ---- colores ----
const K = { raw: '#F3E9E1', rawEdge: '#d9c6b8', meat: '#FBF6EE', pap: '#D9472A', papDark: '#9E2A14', papLight: '#F07A4E',
  rosa: '#F2A08C', rosaDark: '#d9765f', foil: '#cfd6dc', foilDark: '#8f9aa4', wood: '#B98551', woodDark: '#6d4522', leaf: '#7cbf4a', leafDark: '#4f8f2c' };
const DEFS = `
<linearGradient id="gPap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${K.papLight}"/><stop offset=".55" stop-color="${K.pap}"/><stop offset="1" stop-color="${K.papDark}"/></linearGradient>
<linearGradient id="gRaw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffaf5"/><stop offset=".6" stop-color="${K.raw}"/><stop offset="1" stop-color="#e2cfc1"/></linearGradient>
<radialGradient id="gMed" cx=".45" cy=".4" r=".65"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="${K.meat}"/><stop offset="1" stop-color="#eadfcf"/></radialGradient>
<linearGradient id="gFoil" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eef2f5"/><stop offset=".35" stop-color="#bfc8d0"/><stop offset=".6" stop-color="#f4f7f9"/><stop offset="1" stop-color="#a7b1ba"/></linearGradient>
<linearGradient id="gSteel" x1="0" x2="1"><stop offset="0" stop-color="#6f767d"/><stop offset=".2" stop-color="#c9cfd5"/><stop offset=".38" stop-color="#eef1f4"/><stop offset=".6" stop-color="#9aa2aa"/><stop offset=".82" stop-color="#d7dce1"/><stop offset="1" stop-color="#737a82"/></linearGradient>
<linearGradient id="gWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cf9a62"/><stop offset="1" stop-color="${K.wood}"/></linearGradient>
<radialGradient id="gWater" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#bfe3ee"/><stop offset="1" stop-color="#6fa9bd"/></radialGradient>`;

// ---- fondo: burbujas lentas detrás de todo ----
(() => {
  const DECO = document.getElementById('deco');
  const bb = [...Array(22)].map(() => { const r = 6 + rnd() * 22; return { d: div('burb', null, `width:${r * 2}px;height:${r * 2}px`, DECO), x: rnd() * 1080, y: rnd() * 1920, r, v: 18 + rnd() * 30, ph: rnd() * 6.28 }; });
  window.ON_RENDER = t => {
    for (const b of bb) {
      const y = 1960 - ((1960 - b.y + t * b.v) % 2000);
      b.d.style.transform = `translate(${f1(b.x - b.r + Math.sin(t * .7 + b.ph) * 18)}px,${f1(y - b.r)}px)`;
      b.d.style.opacity = f1(.35 + .25 * Math.sin(t + b.ph));
    }
  };
})();

// ---- escenas propias ----
SCENES.gancho = ({ s, add }) => {
  add(s.badge, 'rn', '', { instant: true });
  add(md(s.title), 'c title hk', 'top:300px;padding:0 30px', { instant: true });
  add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1530px', { instant: true });
};
SCENES.cierre = ({ s, add, anims }) => {
  add(md(s.title), 'c title', 'top:262px;padding:0 50px;font-size:112px', { at: .05, dy: 60 });
  const cw = add('', 'chips', 'left:50px;right:50px;top:516px', { at: 0, raw: true });
  const ch = div('chip cta', chipHTML(s.chip), null, cw); anims.push([ch, { at: .3, scale: .6, dy: 20 }]);
  add(md(s.sub), 'c sub', 'top:632px;padding:0 70px', { at: .5 });
};

// ---- piezas ----
// lomo de rape de perfil: extremo grueso y romo a la izquierda, fino a la derecha. (x0,y) = extremo izquierdo, eje.
const lomoH = (u, R) => R * (1 - .45 * u) * Math.sqrt(Math.max(0, Math.sin(Math.PI * (.16 + .84 * u))));
function lomoD(x0, y, L, R) {
  let top = '', bot = '';
  for (let i = 0; i <= 40; i++) { const u = i / 40, h = lomoH(u, R), x = x0 + u * L; top += `${i ? ' L' : 'M'}${f1(x)},${f1(y - h)}`; bot = ` L${f1(x)},${f1(y + h * .82)}` + bot; }
  const h0 = lomoH(0, R);
  return top + bot + ` Q${f1(x0 - h0 * .7)},${f1(y)} ${f1(x0)},${f1(y - h0)} Z`;
}
// dibuja un lomo; devuelve {g, coat(k), rings(k)}
function lomo(parent, x0, y, L, R, opt = {}) {
  const g = G(parent), d = lomoD(x0, y, L, R);
  mk('ellipse', { cx: f1(x0 + L * .45), cy: f1(y + R * .95), rx: f1(L * .5), ry: 16, fill: 'rgba(0,0,0,.28)' }, g);
  mk('path', { d, fill: 'url(#gRaw)', stroke: K.rawEdge, 'stroke-width': 4 }, g);
  const cg = G(g); mk('path', { d, fill: 'url(#gPap)', stroke: K.papDark, 'stroke-width': 4 }, cg);
  for (let i = 0; i < 40; i++) { const u = rnd() * .9, h = lomoH(u, R); mk('circle', { cx: f1(x0 + u * L), cy: f1(y + (rnd() - .6) * h * 1.4), r: f1(2 + rnd() * 3), fill: K.papDark, opacity: .5 }, cg); }
  mk('path', { d: `M${f1(x0 + L * .08)},${f1(y - R * .55)} Q${f1(x0 + L * .4)},${f1(y - R * .85)} ${f1(x0 + L * .75)},${f1(y - R * .35)}`, fill: 'none', stroke: '#fff', 'stroke-width': 9, 'stroke-linecap': 'round', opacity: .35 }, g);
  const rg = G(g);
  for (let i = 1; i <= 6; i++) { const u = i / 7.2, h = lomoH(u, R), x = x0 + u * L; mk('path', { d: `M${f1(x - 6)},${f1(y - h + 3)} Q${f1(x + 14)},${f1(y)} ${f1(x - 6)},${f1(y + h * .8 - 3)}`, fill: 'none', stroke: K.papDark, 'stroke-width': 6, 'stroke-linecap': 'round' }, rg); }
  const P = { g, coat: k => cg.setAttribute('opacity', f1(k)), rings: k => rg.setAttribute('opacity', f1(k * .75)) };
  P.coat(opt.coat ?? 0); P.rings(opt.rings ?? 0);
  return P;
}
// rodaja vista desde arriba: blanca por dentro, borde de pimentón
function med(parent, cx, cy, r, opt = {}) {
  const g = G(parent, { transform: `translate(${f1(cx)},${f1(cy)})` });
  mk('ellipse', { cx: 0, cy: f1(r * .16), rx: f1(r * 1.02), ry: f1(r * .8), fill: K.papDark }, g);
  mk('ellipse', { cx: 0, cy: 0, rx: f1(r), ry: f1(r * .78), fill: 'url(#gMed)', stroke: K.pap, 'stroke-width': f1(r * .15) }, g);
  mk('path', { d: `M${f1(-r * .5)},${f1(-r * .1)} Q0,${f1(-r * .45)} ${f1(r * .5)},${f1(-r * .1)} M${f1(-r * .35)},${f1(r * .22)} Q0,${f1(-r * .05)} ${f1(r * .35)},${f1(r * .22)}`, fill: 'none', stroke: '#e6d8c6', 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
  mk('ellipse', { cx: f1(-r * .3), cy: f1(-r * .32), rx: f1(r * .22), ry: f1(r * .08), fill: '#fff', opacity: .8 }, g);
  return g;
}
const estrella = 'M0,-22 L5,-5 L22,0 L5,5 L0,22 L-5,5 L-22,0 L-5,-5Z';
// cuchillo de perfil, filo abajo en (0,0)
const cuchillo = parent => {
  const g = G(parent);
  g.innerHTML = `<path d="M-6,0 L-6,-250 Q30,-250 34,-210 L34,-30 Q30,0 -6,0Z" fill="#e3e9ee" stroke="#6b7884" stroke-width="5"/><path d="M4,-20 L4,-236" stroke="#fff" stroke-width="5" opacity=".7"/>
  <rect x="-10" y="-420" width="44" height="176" rx="16" fill="#2a2321" stroke="#120e0d" stroke-width="5"/><circle cx="12" cy="-380" r="6" fill="#c9ced3"/><circle cx="12" cy="-300" r="6" fill="#c9ced3"/>`;
  return g;
};
const tabla = (parent, x, y, w, h) => {
  const g = G(parent);
  mk('ellipse', { cx: f1(x + w / 2), cy: f1(y + h + 14), rx: f1(w * .52), ry: 22, fill: 'rgba(0,0,0,.35)' }, g);
  mk('rect', { x, y: y + 16, width: w, height: h, rx: 30, fill: K.woodDark }, g);
  mk('rect', { x, y, width: w, height: h, rx: 30, fill: 'url(#gWood)', stroke: K.woodDark, 'stroke-width': 6 }, g);
  for (let i = 0; i < 5; i++) mk('path', { d: `M${x + 40},${f1(y + 30 + i * (h - 60) / 4)} Q${x + w / 2},${f1(y + 22 + i * (h - 60) / 4 + (i % 2 ? 10 : -8))} ${x + w - 40},${f1(y + 30 + i * (h - 60) / 4)}`, fill: 'none', stroke: '#a8743f', 'stroke-width': 4, opacity: .55 }, g);
  return g;
};

// ---- FUENTE: bandeja con lechuga y rodajas; en el gancho, salsa rosa que cae y un tenedor que levanta una ----
ILL.fuente = (box, o) => {
  const hook = o.mode === 'hook', svg = page(box, DEFS);
  const cx = 540, cy = hook ? 1080 : 1110, root = G(svg), zoom = G(root);
  const sc = G(zoom);
  mk('ellipse', { cx, cy: cy + 40, rx: 500, ry: 235, fill: 'rgba(0,0,0,.4)' }, sc);
  mk('ellipse', { cx, cy, rx: 490, ry: 225, fill: '#f6f2ea', stroke: '#2b6f8a', 'stroke-width': 12 }, sc);
  mk('ellipse', { cx, cy, rx: 450, ry: 196, fill: 'none', stroke: '#2b6f8a', 'stroke-width': 3, 'stroke-dasharray': '16 12', opacity: .5 }, sc);
  mk('ellipse', { cx, cy: cy - 4, rx: 410, ry: 170, fill: '#e9e2d4' }, sc);
  // lechuga en juliana
  const lg = G(sc);
  for (let i = 0; i < 120; i++) {
    const a = rnd() * 6.283, rr = Math.sqrt(rnd()), x = cx + Math.cos(a) * rr * 380, y = cy + Math.sin(a) * rr * 150, l = 30 + rnd() * 40, an = rnd() * 3.14;
    mk('path', { d: `M${f1(x)},${f1(y)} q${f1(Math.cos(an) * l / 2)},${f1(-8)} ${f1(Math.cos(an) * l)},${f1(Math.sin(an) * l * .4)}`, fill: 'none', stroke: rnd() < .5 ? K.leaf : K.leafDark, 'stroke-width': 7, 'stroke-linecap': 'round' }, lg);
  }
  // rodajas: fila de atrás y fila de delante, solapadas
  const meds = [];
  [[-270, -70], [-90, -78], [90, -78], [270, -70]].forEach(([dx, dy]) => meds.push(med(sc, cx + dx, cy + dy, 92)));
  [[-330, 40], [-165, 56], [0, 62], [165, 56], [330, 40]].forEach(([dx, dy]) => meds.push(med(sc, cx + dx, cy + dy, 98)));
  // salsa rosa: cuenco y charco sobre la rodaja central
  const bowl = G(sc, { transform: `translate(${hook ? 880 : 900},${cy + 150})` });
  bowl.innerHTML = `<ellipse cx="0" cy="40" rx="118" ry="30" fill="rgba(0,0,0,.35)"/><path d="M-110,0 A110,34 0 0 0 110,0 Q100,70 50,82 L-50,82 Q-100,70 -110,0Z" fill="#f4f7f9" stroke="#9aa5af" stroke-width="5"/><ellipse cx="0" cy="0" rx="110" ry="34" fill="#f4f7f9" stroke="#9aa5af" stroke-width="5"/><ellipse cx="0" cy="2" rx="94" ry="26" fill="${K.rosa}"/><path d="M-50,-4 Q0,-16 50,-4" stroke="#fff" stroke-width="6" fill="none" opacity=".5" stroke-linecap="round"/>`;
  const pool = mk('path', { fill: K.rosa, stroke: K.rosaDark, 'stroke-width': 3 }, meds[6]);
  // cuchara que vierte (solo gancho)
  const spoon = G(zoom), stream = mk('path', { fill: 'none', stroke: K.rosa, 'stroke-width': 16, 'stroke-linecap': 'round' }, spoon);
  const sp = G(spoon); sp.innerHTML = `<ellipse rx="62" ry="30" fill="#c9d1d8" stroke="#6b7884" stroke-width="5"/><ellipse rx="48" ry="19" fill="${K.rosa}"/><path d="M52,-12 L230,-90" stroke="#9aa5af" stroke-width="16" stroke-linecap="round"/>`;
  // tenedor que levanta una rodaja
  const fork = G(zoom); fork.innerHTML = `<path d="M-40,0 L40,0 L40,34 Q40,60 12,64 L8,190 L-8,190 L-12,64 Q-40,60 -40,34Z" fill="#dfe6ec" stroke="#6b7884" stroke-width="5"/>${[-30, -10, 10, 30].map(x => `<rect x="${x - 5}" y="-70" width="10" height="76" rx="5" fill="#dfe6ec" stroke="#6b7884" stroke-width="3"/>`).join('')}`;
  const lifted = meds[4], liftBase = [cx - 330, cy + 40];
  // perejil que cae y destellos
  const flecks = [...Array(18)].map(() => ({ c: mk('rect', { width: 12, height: 7, rx: 3, fill: K.leafDark }, G(zoom)), x: cx - 300 + rnd() * 600, y0: 700 + rnd() * 120, d: rnd() * .6, r: rnd() * 180 }));
  const spk = [[120, cy - 260], [960, cy - 230], [980, cy + 40], [90, cy + 120]].map(([x, y], i) => ({ g: mk('path', { d: estrella, fill: '#FFE7C9' }, G(sc)), x, y, i }));
  return (lt, D, t) => {
    if (hook) { root.setAttribute('opacity', 1); zoom.setAttribute('transform', `translate(${cx},${cy}) scale(${f1(lerp(1, 1.12, eInOut(p(lt, 0, 2.8))) * 1000) / 1000}) translate(${-cx},${-cy})`); }
    else { appear(root, lt, false); zoom.setAttribute('transform', `translate(${cx},${cy}) scale(${f1(lerp(1, 1.05, p(lt, 0, D)) * 1000) / 1000}) translate(${-cx},${-cy})`); }
    // salsa: charco que crece sobre la rodaja central
    const sk = hook ? .35 + .65 * eOut(p(lt, 0, 1.5)) : eOut(p(lt, .5, 1.4));
    const pr = 20 + 52 * sk; let d = '';
    for (let i = 0; i <= 24; i++) { const a = i / 24 * 6.283, w = 1 + .1 * Math.sin(a * 3 + 1) + .06 * Math.sin(a * 5); d += `${i ? ' L' : 'M'}${f1(Math.cos(a) * pr * w)},${f1(-8 + Math.sin(a) * pr * .62 * w)}`; }
    pool.setAttribute('d', d + 'Z'); pool.setAttribute('opacity', sk > 0 ? 1 : 0);
    // cuchara vertiendo
    const pourOn = hook ? 1 - p(lt, 1.2, .5) : clamp(p(lt, .3, .3)) * (1 - p(lt, 2.0, .5));
    const sx = cx + 40 + (hook ? lerp(0, 30, p(lt, 0, 1.6)) : 0), sy = cy - 330 + Math.sin(t * 3) * 6;
    sp.setAttribute('transform', `translate(${f1(sx)},${f1(sy)}) rotate(${f1(-18 + 10 * Math.sin(t * 2))})`);
    const fl = pourOn > 0 ? 1 : 0, ty = cy + 54;
    stream.setAttribute('d', `M${f1(sx - 50)},${f1(sy + 10)} Q${f1(sx - 60)},${f1((sy + ty) / 2)} ${f1(cx + 4)},${f1(ty)}`);
    stream.setAttribute('stroke-width', f1(4 + 12 * pourOn));
    spoon.setAttribute('opacity', f1(pourOn)); stream.setAttribute('opacity', f1(fl * pourOn));
    // tenedor que levanta la rodaja de la izquierda
    const fk = hook ? eInOut(p(lt, 1.1, 1.2)) : eInOut(p(lt, D * .55, 1.1));
    const fin = hook ? clamp(p(lt, .9, .3)) : clamp(p(lt, D * .5, .3));
    const lx = liftBase[0] + 40 * fk, ly = liftBase[1] - 210 * fk;
    lifted.setAttribute('transform', `translate(${f1(lx)},${f1(ly)}) rotate(${f1(-12 * fk)})`);
    fork.setAttribute('transform', `translate(${f1(lx + 10)},${f1(ly + 50 + (1 - fin) * 260)}) rotate(${f1(-12 * fk + 8)})`);
    fork.setAttribute('opacity', f1(fin));
    flecks.forEach(f => { const k = p(lt, (hook ? 0 : .6) + f.d, 1.4), y = lerp(f.y0, cy - 40 + (f.x % 60), eOut(k)); f.c.setAttribute('x', f1(f.x)); f.c.setAttribute('y', f1(y)); f.c.setAttribute('transform', `rotate(${f1(f.r + k * 200)} ${f1(f.x)} ${f1(y)})`); f.c.setAttribute('opacity', k > 0 ? 1 : 0); });
    spk.forEach(s => { const k = .5 + .5 * Math.sin(t * 3 + s.i * 1.7); s.g.setAttribute('transform', `translate(${s.x},${s.y}) scale(${f1(.4 + k * .8)}) rotate(${f1(t * 40)})`); s.g.setAttribute('opacity', f1(k)); });
  };
};

// ---- CORTE: el lomo cocido y rojo se corta en rodajas (intro) o se desenvuelve y se corta fino (rodajas) ----
ILL.corte = (box, o) => {
  const thin = o.mode === 'rodajas', svg = page(box, DEFS), root = G(svg);
  tabla(root, 70, 1150, 940, 250);
  // papel de aluminio abierto bajo el lomo (solo en "rodajas")
  const foil = G(root);
  if (thin) { const fp = mk('path', { d: '', fill: 'url(#gFoil)', stroke: K.foilDark, 'stroke-width': 4 }, foil); foil._p = fp; }
  const clipId = 'cl' + (++uid), cp = mk('clipPath', { id: clipId }, svg.querySelector('defs')), cr = mk('rect', { x: 0, y: 700, width: 1080, height: 800 }, cp);
  const X0 = 130, Y = 1190, L = 640, R = 96;
  const lg = G(root, { 'clip-path': `url(#${clipId})` }), L1 = lomo(lg, X0, Y, L, R, { coat: 1, rings: thin ? 0 : 1 });
  // cara del corte (blanca con borde rojo) en el extremo
  const face = G(root), fe = mk('ellipse', { fill: 'url(#gMed)', stroke: K.pap, 'stroke-width': 12 }, face);
  // rodajas cortadas, tumbadas en fila delante
  const N = thin ? 7 : 5, cuts = [...Array(N)].map((_, i) => X0 + L * (thin ? .74 - i * .055 : .78 - i * .1));
  const slices = cuts.map((x, i) => { const u = (x - X0) / L, r = lomoH(u, R) * .95; return { g: med(G(root), 0, 0, r), r, i, x }; });
  const kn = cuchillo(G(root));
  const sparks = G(root), spk = [0, 1, 2].map(i => mk('path', { d: estrella, fill: '#FFE7C9' }, sparks));
  return (lt, D, t) => {
    appear(root, lt, false);
    const t0 = thin ? D * .32 : D * .18, seg = (D * (thin ? .6 : .72)) / N;
    if (thin) { const k = eInOut(p(lt, .1, D * .25)); foil._p.setAttribute('d', `M${f1(110 - 30 * k)},${f1(1100 + 60 * (1 - k))} L${f1(860 + 60 * k)},${f1(1090 + 60 * (1 - k))} L${f1(900 + 40 * k)},${f1(1300 - 40 * (1 - k))} L${f1(90 - 20 * k)},${f1(1310 - 40 * (1 - k))}Z`);
      L1.g.setAttribute('opacity', f1(clamp(p(lt, .1, D * .2)))); }
    let idx = Math.floor((lt - t0) / seg), loc = ((lt - t0) / seg) - idx;
    const done = lt < t0 ? 0 : Math.min(N, idx + (loc > .55 ? 1 : 0));
    const xc = done ? cuts[done - 1] : X0 + L + 20;
    cr.setAttribute('width', f1(xc));
    const u = (xc - X0) / L, h = lomoH(Math.min(u, 1), R);
    fe.setAttribute('cx', f1(xc)); fe.setAttribute('cy', f1(Y - h * .09)); fe.setAttribute('rx', f1(h * .32)); fe.setAttribute('ry', f1(h * .9)); face.setAttribute('opacity', done ? 1 : 0);
    slices.forEach((s, i) => {
      const k = i < done ? eBack(p(lt, t0 + i * seg + seg * .55, .35)) : 0;
      const tx = 700 + i * (thin ? 42 : 62) - (thin ? 60 : 30), ty = 1330 - i * 6;
      s.g.setAttribute('transform', `translate(${f1(lerp(s.x, tx, k))},${f1(lerp(Y, ty, k))}) scale(${f1(lerp(.3, 1, k))},${f1(lerp(.3, 1, k))})`);
      s.g.setAttribute('opacity', k > 0 ? 1 : 0);
    });
    // cuchillo: baja en el siguiente corte
    const ci = Math.min(N - 1, Math.max(0, idx)), kx = cuts[ci], down = lt < t0 ? 0 : (idx >= N ? 0 : Math.sin(Math.PI * clamp(loc / .8)));
    const kOn = clamp(p(lt, t0 - .4, .3)) * (1 - p(lt, t0 + N * seg, .3));
    kn.setAttribute('transform', `translate(${f1(kx - 2)},${f1(lerp(Y - lomoH((kx - X0) / L, R) - 40, Y + R * .8, down))})`);
    kn.setAttribute('opacity', f1(kOn));
    spk.forEach((g, i) => { const k = .5 + .5 * Math.sin(t * 3 + i * 2); g.setAttribute('transform', `translate(${[180, 930, 980][i]},${[1050, 1000, 1180][i]}) scale(${f1(.3 + k * .7)})`); g.setAttribute('opacity', f1(k * clamp(p(lt, D * .5, .5)))); });
  };
};

// ---- PAPEL: el lomo se pasa por el pimentón extendido en el papel (rueda) o se envuelve (envuelve) ----
ILL.papel = (box, o) => {
  const wrap = o.mode === 'envuelve', svg = page(box, DEFS), root = G(svg);
  const fx0 = 90, fx1 = 990, fy0 = 1020, fy1 = 1360;
  mk('ellipse', { cx: 540, cy: fy1 + 24, rx: 470, ry: 26, fill: 'rgba(0,0,0,.35)' }, root);
  const sheet = mk('path', { d: `M${fx0 + 30},${fy0} L${fx1 - 30},${fy0 + 10} L${fx1},${fy1} L${fx0},${fy1 - 6}Z`, fill: 'url(#gFoil)', stroke: K.foilDark, 'stroke-width': 4 }, root);
  const crinkle = G(root, { opacity: .45 });
  for (let i = 0; i < 16; i++) { const x = fx0 + 60 + rnd() * 780, y = fy0 + 30 + rnd() * 280; mk('path', { d: `M${f1(x)},${f1(y)} l${f1(20 + rnd() * 40)},${f1(rnd() * 20 - 10)} l${f1(10 + rnd() * 30)},${f1(rnd() * 20 - 10)}`, fill: 'none', stroke: '#fff', 'stroke-width': 4 }, crinkle); }
  // capa de pimentón (rueda)
  const powder = G(root), grains = [];
  if (!wrap) {
    mk('path', { d: `M220,1140 Q540,1110 880,1150 L900,1290 Q540,1320 200,1280Z`, fill: K.pap, opacity: .9 }, powder);
    for (let i = 0; i < 90; i++) grains.push(mk('circle', { cx: f1(220 + rnd() * 680), cy: f1(1140 + rnd() * 150), r: f1(3 + rnd() * 4), fill: rnd() < .5 ? K.papDark : K.papLight }, powder));
  }
  const pg = G(root), L = 520, R = 88, P = lomo(pg, 0, 0, L, R, { coat: wrap ? 1 : 0, rings: 0 });
  // tarro de pimentón que espolvorea (rueda)
  const jar = G(root), fall = [];
  if (!wrap) {
    jar.innerHTML = `<rect x="-60" y="-90" width="120" height="150" rx="22" fill="${K.pap}" stroke="${K.papDark}" stroke-width="6"/><rect x="-66" y="-118" width="132" height="40" rx="12" fill="#e8e1d6" stroke="#9aa5af" stroke-width="5"/><rect x="-40" y="-40" width="80" height="54" rx="8" fill="#FFF3E8"/><circle cx="0" cy="-13" r="14" fill="${K.pap}"/>`;
    for (let i = 0; i < 30; i++) fall.push({ c: mk('circle', { r: f1(3 + rnd() * 3), fill: K.pap }, root), x: rnd() * 120 - 60, d: rnd() });
  }
  // solapas del papel (envuelve)
  const flapT = mk('path', { fill: 'url(#gFoil)', stroke: K.foilDark, 'stroke-width': 4 }, root), flapB = mk('path', { fill: 'url(#gFoil)', stroke: K.foilDark, 'stroke-width': 4 }, root);
  const ends = G(root), sparks = G(root), spk = [0, 1].map(() => mk('path', { d: estrella, fill: '#ffffff' }, sparks));
  if (!wrap) sparks.setAttribute('display', 'none');   // las estrellas solo se usan al envolver; en «rueda» quedaban en (0,0)
  return (lt, D, t) => {
    appear(root, lt, false);
    if (!wrap) {
      // 1) espolvorear (0–30 %), 2) pasar el lomo de izquierda a derecha (30–90 %)
      const sk = p(lt, .2, D * .28);
      powder.setAttribute('opacity', f1(clamp(sk * 1.6)));
      const jx = lerp(260, 820, eInOut(sk)), jOn = clamp(p(lt, .1, .2)) * (1 - p(lt, D * .3, .3));
      jar.setAttribute('transform', `translate(${f1(jx)},${f1(880 + Math.sin(t * 18) * 8)}) rotate(${f1(160 + Math.sin(t * 18) * 6)})`); jar.setAttribute('opacity', f1(jOn));
      fall.forEach(f => { const ph = (t * 1.6 + f.d) % 1; f.c.setAttribute('cx', f1(jx + f.x * .6)); f.c.setAttribute('cy', f1(960 + ph * 200)); f.c.setAttribute('opacity', f1(jOn * (1 - ph))); });
      const rk = eInOut(p(lt, D * .3, D * .58)), x = lerp(-430, 420, rk);
      pg.setAttribute('transform', `translate(${f1(x)},${f1(1205 - Math.abs(Math.sin(rk * 18)) * 8)})`);
      P.coat(clamp(rk * 1.15)); P.rings(0);
      pg.setAttribute('opacity', f1(clamp(p(lt, D * .28, .25))));
      // el pimentón se gasta por donde pasa el lomo
      grains.forEach(g => { const gx = +g.getAttribute('cx'); g.setAttribute('opacity', gx < x + L * .9 && rk > 0 ? .25 : 1); });
    } else {
      pg.setAttribute('transform', 'translate(280,1200)');
      // la solapa de arriba baja, la de abajo sube, luego se pliegan los extremos
      const a = eInOut(p(lt, D * .12, D * .3)), b = eInOut(p(lt, D * .38, D * .3)), c = eInOut(p(lt, D * .66, D * .22));
      const topY = lerp(880, 1150, a), botY = lerp(1500, 1250, b);
      flapT.setAttribute('d', `M${fx0 + 30},${fy0} L${fx1 - 30},${fy0 + 10} L${f1(lerp(fx1 - 30, 880 - 60 * c, a))},${f1(topY)} L${f1(lerp(fx0 + 30, 220 + 60 * c, a))},${f1(topY - 6)}Z`);
      flapT.setAttribute('opacity', a > 0 ? 1 : 0);
      flapB.setAttribute('d', `M${fx0},${fy1 - 6} L${fx1},${fy1} L${f1(lerp(fx1, 880 - 60 * c, b))},${f1(botY)} L${f1(lerp(fx0, 220 + 60 * c, b))},${f1(botY + 4)}Z`);
      flapB.setAttribute('opacity', b > 0 ? 1 : 0);
      sheet.setAttribute('d', `M${f1(fx0 + 30 + 160 * c)},${f1(fy0 + 90 * c)} L${f1(fx1 - 30 - 160 * c)},${f1(fy0 + 10 + 90 * c)} L${f1(fx1 - 160 * c)},${f1(fy1 - 70 * c)} L${f1(fx0 + 160 * c)},${f1(fy1 - 6 - 70 * c)}Z`);
      crinkle.setAttribute('opacity', f1(.45 * (1 - c)));
      ends.innerHTML = c > 0 ? [[220, -1], [880, 1]].map(([x, s]) => `<path d="M${x},1150 l${s * 70 * c},-30 l${s * 10},${f1(80 * c)} l${-s * 10},${f1(80 * c)} l${-s * 70 * c},-30Z" fill="url(#gFoil)" stroke="${K.foilDark}" stroke-width="4"/>`).join('') : '';
      pg.setAttribute('opacity', f1(1 - b));
      spk.forEach((g, i) => { const k = clamp(p(lt, D * .85 + i * .15, .3)) * (1 - p(lt, D * .85 + i * .15 + .5, .3)); g.setAttribute('transform', `translate(${i ? 830 : 270},${i ? 1100 : 1240}) scale(${f1(.4 + k)})`); g.setAttribute('opacity', f1(k)); });
    }
  };
};

// ---- OLLA: paquete en agua hirviendo con temporizador 0 → 6 min ----
ILL.olla = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const X = 140, Y = 980, Wp = 620;   // boca de la olla
  const steam = G(root), st = [0, 1, 2].map(() => mk('path', { fill: 'none', stroke: '#fff', 'stroke-linecap': 'round', 'stroke-width': 16 }, steam));
  mk('ellipse', { cx: X + Wp / 2, cy: Y, rx: Wp / 2 + 18, ry: 62, fill: '#3c4147' }, root);
  mk('ellipse', { cx: X + Wp / 2, cy: Y + 14, rx: Wp / 2, ry: 52, fill: 'url(#gWater)' }, root);
  const surf = G(root);
  const parcel = G(surf);
  parcel.innerHTML = `<path d="M-200,-10 Q-210,-40 -180,-40 L180,-40 Q210,-40 200,-10 L240,-30 L236,10 L200,0 Q190,20 160,22 L-160,22 Q-190,20 -200,0 L-236,10 L-240,-30Z" fill="url(#gFoil)" stroke="${K.foilDark}" stroke-width="5"/><path d="M-150,-24 L150,-24" stroke="#fff" stroke-width="5" opacity=".6"/>`;
  const bub = [...Array(22)].map(() => { const a = rnd() * 6.283, rr = Math.sqrt(rnd()); return { c: mk('circle', { fill: 'none', stroke: '#eefaff', 'stroke-width': 3 }, surf), x: X + Wp / 2 + Math.cos(a) * rr * 270, y: Y + 14 + Math.sin(a) * rr * 40, ph: rnd(), sp: .5 + rnd() * .6 }; });
  const salt = [...Array(14)].map(() => ({ c: mk('rect', { width: 9, height: 9, rx: 2, fill: '#fff' }, root), x: X + 200 + rnd() * 200, d: rnd() * .4 }));
  mk('rect', { x: X - 70, y: Y + 40, width: 80, height: 34, rx: 17, fill: '#5d646b' }, root);
  mk('rect', { x: X + Wp - 10, y: Y + 40, width: 80, height: 34, rx: 17, fill: '#5d646b' }, root);
  mk('path', { d: `M${X},${Y} A${Wp / 2},52 0 0 0 ${X + Wp},${Y} L${X + Wp},${Y + 330} Q${X + Wp},${Y + 400} ${X + Wp - 70},${Y + 400} L${X + 70},${Y + 400} Q${X},${Y + 400} ${X},${Y + 330}Z`, fill: 'url(#gSteel)' }, root);
  mk('path', { d: `M${X},${Y} A${Wp / 2},52 0 0 0 ${X + Wp},${Y}`, fill: 'none', stroke: '#f7f9fb', 'stroke-width': 7 }, root);
  // llama baja
  const fl = G(root); const flames = [0, 1, 2, 3, 4].map(i => mk('path', { fill: '#5aa9ff', opacity: .85 }, fl));
  // temporizador
  const tm = G(root, { transform: 'translate(880,860)' });
  tm.innerHTML = `<circle r="118" fill="rgba(7,26,36,.85)" stroke="rgba(255,243,232,.25)" stroke-width="16"/><circle class="arc" r="118" fill="none" stroke="${K.papLight}" stroke-width="16" stroke-linecap="round" transform="rotate(-90)" stroke-dasharray="741.4" stroke-dashoffset="741.4"/><text class="num" x="0" y="22" text-anchor="middle" font-family="Inter" font-weight="800" font-size="104" letter-spacing="-3" fill="#FFF3E8">0</text><text x="0" y="74" text-anchor="middle" font-family="Inter" font-weight="800" font-size="38" fill="${K.papLight}">min</text>`;
  const arc = tm.querySelector('.arc'), num = tm.querySelector('.num');
  return (lt, D, t) => {
    appear(root, lt, false);
    const drop = eOut(p(lt, D * .05, .6));
    parcel.setAttribute('transform', `translate(${X + Wp / 2},${f1(lerp(Y - 260, Y + 18, drop) + Math.sin(t * 4) * 4 * drop)})`);
    bub.forEach(b => { const ph = (t * b.sp + b.ph) % 1; b.c.setAttribute('cx', f1(b.x)); b.c.setAttribute('cy', f1(b.y)); b.c.setAttribute('r', f1(3 + ph * 8)); b.c.setAttribute('opacity', f1((1 - ph) * .8)); });
    st.forEach((pp, i) => { pp.setAttribute('d', steamD(X + 180 + i * 130, Y - 40, i, t, 200)); pp.setAttribute('opacity', f1(.12 + .06 * Math.sin(t * 1.3 + i))); });
    salt.forEach(s => { const k = p(lt, D * .02 + s.d, .6); s.c.setAttribute('x', f1(s.x)); s.c.setAttribute('y', f1(lerp(Y - 200, Y + 10, k))); s.c.setAttribute('opacity', k > 0 && k < 1 ? 1 : 0); });
    flames.forEach((f, i) => { const x = X + 170 + i * 70, h = 26 + 8 * Math.sin(t * 9 + i * 1.7); f.setAttribute('d', `M${x - 18},${Y + 440} Q${x},${f1(Y + 440 - h * 2)} ${x + 18},${Y + 440}Z`); });
    const k = eInOut(p(lt, D * .2, D * .62));
    arc.setAttribute('stroke-dashoffset', f1(741.4 * (1 - k)));
    num.textContent = String(Math.min(6, Math.floor(k * 6 + 1e-6)));
    tm.setAttribute('transform', `translate(880,860) scale(${f1(1 + .08 * Math.sin(Math.PI * p(lt, D * .82, .4)))})`);
  };
};

// ---- DURO (el error): la rodaja jugosa se encoge, se agrieta y se reseca; reloj que corre ----
ILL.duro = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const cx = 540, cy = 1130;
  mk('ellipse', { cx, cy: cy + 120, rx: 330, ry: 60, fill: 'rgba(0,0,0,.35)' }, root);
  mk('ellipse', { cx, cy: cy + 40, rx: 340, ry: 140, fill: '#f6f2ea', stroke: '#2b6f8a', 'stroke-width': 10 }, root);
  const mg = G(root), m = med(mg, 0, 0, 190);
  const dry = G(mg, { opacity: 0 });
  dry.innerHTML = `<ellipse rx="190" ry="148" fill="#d8ccb9"/><path d="M-120,-30 L-60,-10 L-20,-50 L40,-20 L110,-60 M-90,60 L-30,30 L30,70 L100,40 M-10,-110 L0,-60 L-20,-20" fill="none" stroke="#9b8a72" stroke-width="7" stroke-linecap="round"/>`;
  const drip = G(root), drops = [0, 1, 2].map(() => mk('ellipse', { rx: 8, ry: 12, fill: '#cfe8f2' }, drip));
  // reloj que corre deprisa (sin cifras)
  const ck = G(root, { transform: 'translate(880,860)' });
  ck.innerHTML = `<circle r="96" fill="#FFF3E8" stroke="${K.pap}" stroke-width="14"/>${[...Array(12)].map((_, i) => `<rect x="-4" y="-84" width="8" height="18" rx="4" fill="#40525c" transform="rotate(${i * 30})"/>`).join('')}<rect class="h1" x="-6" y="-64" width="12" height="70" rx="6" fill="#071a24"/><rect class="h2" x="-4" y="-44" width="8" height="50" rx="4" fill="${K.papDark}"/><circle r="10" fill="#071a24"/>`;
  const h1 = ck.querySelector('.h1'), h2 = ck.querySelector('.h2');
  const x = G(root, { transform: `translate(${cx + 250},${cy + 80})` });
  x.innerHTML = `<circle r="62" fill="${K.pap}" stroke="#FFF3E8" stroke-width="8"/><path d="M-26,-26 L26,26 M26,-26 L-26,26" stroke="#FFF3E8" stroke-width="14" stroke-linecap="round"/>`;
  return (lt, D, t) => {
    appear(root, lt, false);
    const k = eInOut(p(lt, D * .2, D * .5));
    mg.setAttribute('transform', `translate(${cx},${cy}) scale(${f1(lerp(1, .82, k) * 100) / 100},${f1(lerp(1, .78, k) * 100) / 100}) rotate(${f1(Math.sin(lt * 25) * 1.5 * k * (1 - k) * 4)})`);
    dry.setAttribute('opacity', f1(k * .9));
    drops.forEach((d, i) => { const ph = (lt * .9 + i * .33) % 1, on = k > .05 && k < .98; d.setAttribute('cx', f1(cx - 120 + i * 120)); d.setAttribute('cy', f1(cy + 80 + ph * 70)); d.setAttribute('opacity', on ? f1(1 - ph) : 0); });
    h1.setAttribute('transform', `rotate(${f1(lt * 90)})`); h2.setAttribute('transform', `rotate(${f1(lt * 720)})`);
    const xk = eBack(p(lt, D * .68, .4)); x.setAttribute('transform', `translate(${cx + 250},${cy + 80}) scale(${f1(xk)})`); x.setAttribute('opacity', xk > 0 ? 1 : 0);
  };
};

// ---- TABLA: el lomo crudo en la báscula (1,5 kg) y sal que cae ----
ILL.tabla = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  // báscula
  mk('ellipse', { cx: 540, cy: 1395, rx: 420, ry: 24, fill: 'rgba(0,0,0,.35)' }, root);
  mk('rect', { x: 150, y: 1250, width: 780, height: 140, rx: 36, fill: '#e8edf1', stroke: '#8f9aa4', 'stroke-width': 6 }, root);
  mk('rect', { x: 400, y: 1286, width: 280, height: 80, rx: 14, fill: '#0e2a36' }, root);
  const disp = mk('text', { x: 540, y: 1346, 'text-anchor': 'middle', 'font-family': 'Inter', 'font-weight': 800, 'font-size': 58, fill: '#8ff0c8', 'letter-spacing': -1 }, root);
  mk('rect', { x: 120, y: 1218, width: 840, height: 36, rx: 18, fill: '#cfd6dc', stroke: '#8f9aa4', 'stroke-width': 5 }, root);
  const pg = G(root), P = lomo(pg, 0, 0, 640, 104, { coat: 0, rings: 0 });
  const salt = [...Array(26)].map(() => ({ c: mk('rect', { width: 9, height: 9, rx: 2, fill: '#fff' }, root), x: 300 + rnd() * 460, d: rnd() * .7, r: rnd() * 90 }));
  return (lt, D, t) => {
    appear(root, lt, false);
    const k = eBack(p(lt, .15, .6));
    pg.setAttribute('transform', `translate(210,${f1(lerp(900, 1130, k))})`);
    pg.setAttribute('opacity', f1(clamp(p(lt, .15, .2))));
    const w = eOut(p(lt, .55, .7));
    disp.textContent = (w * 1.5).toFixed(1).replace('.', ',') + ' kg';
    salt.forEach(s => { const kk = p(lt, D * .45 + s.d, .8), y = lerp(760, 1120 - (s.x % 40), kk); s.c.setAttribute('x', f1(s.x)); s.c.setAttribute('y', f1(y)); s.c.setAttribute('transform', `rotate(${f1(s.r + kk * 200)} ${f1(s.x)} ${f1(y)})`); s.c.setAttribute('opacity', kk > 0 ? 1 : 0); });
  };
};

// ---- NEVERA: rodajas en un recipiente hermético; la tapa baja y cierra; frío ----
ILL.nevera = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  // interior de nevera (marco)
  mk('rect', { x: 110, y: 780, width: 860, height: 620, rx: 40, fill: '#dfeef3', stroke: '#9fc0cc', 'stroke-width': 8 }, root);
  mk('rect', { x: 130, y: 1240, width: 820, height: 16, rx: 8, fill: '#b9d4de' }, root);
  const cg = G(root);
  mk('rect', { x: 250, y: 1080, width: 580, height: 160, rx: 26, fill: 'rgba(255,255,255,.55)', stroke: '#8fb3c2', 'stroke-width': 6 }, cg);
  const ms = G(cg);
  [0, 1, 2, 3, 4].forEach(i => med(ms, 330 + i * 105, 1150 - (i % 2) * 10, 62));
  mk('rect', { x: 250, y: 1080, width: 580, height: 160, rx: 26, fill: 'rgba(220,240,248,.35)' }, cg);
  const lid = G(root);
  lid.innerHTML = `<rect x="236" y="-30" width="608" height="44" rx="18" fill="#3a8fb0" stroke="#1d5f78" stroke-width="5"/><rect x="214" y="-14" width="36" height="60" rx="10" fill="#1d5f78"/><rect x="830" y="-14" width="36" height="60" rx="10" fill="#1d5f78"/>`;
  const copo = 'M0,-16 L0,16 M-14,-8 L14,8 M-14,8 L14,-8';
  const snow = [...Array(16)].map(() => ({ c: mk('path', { d: copo, stroke: '#ffffff', 'stroke-width': 4, 'stroke-linecap': 'round', fill: 'none' }, root), x: 160 + rnd() * 760, y: 820 + rnd() * 380, ph: rnd() * 6.28 }));
  return (lt, D, t) => {
    appear(root, lt, false);
    const k = eBack(p(lt, D * .3, .5));
    lid.setAttribute('transform', `translate(0,${f1(lerp(820, 1080, k))})`);
    const fr = clamp(p(lt, D * .45, .6));
    snow.forEach(s => { s.c.setAttribute('transform', `translate(${f1(s.x + Math.sin(t + s.ph) * 14)},${f1(s.y + ((t * 20 + s.ph * 30) % 60))})`); s.c.setAttribute('opacity', f1(fr * (.35 + .35 * Math.sin(t * 2 + s.ph)))); });
  };
};
