// Huevo duro que no se rompe al pelarlo (idea I1 · truco) — ilustraciones, escenas y fondo propios.
// Se ejecuta dentro de engine.html (helpers: mk, div, pop, p, lerp, eBack, eOut, eInOut, clamp, rnd, hexMix, steamD, md, chipHTML, ILL, SCENES…).
// Todo se dibuja en coordenadas de página (1080×1920). En las escenas del truco el dibujo queda entre y≈640 (debajo del
// título) e y≈1400 (encima de los subtítulos). Nada animado cruza un texto y lo que no se usa se oculta con opacidad 0.

const f1 = n => (+n).toFixed(1);
const page = (box, defs = '') => {
  box.innerHTML = `<svg viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden"><defs>${defs}</defs></svg>`;
  return box.firstChild;
};
const G = (parent, attrs = {}) => mk('g', attrs, parent);
const vis = (el, on) => el.setAttribute('opacity', on > 0 ? f1(Math.min(1, on)) : 0);
const appear = (g, lt) => {
  g.setAttribute('opacity', f1(clamp(p(lt, 0, .25))));
  g.setAttribute('transform', `translate(0,${f1((1 - eBack(p(lt, 0, .55))) * 70)})`);
};

// ---- colores ----
const K = {
  white: '#FFFDF6', whiteShade: '#E9DFCC', whiteDeep: '#CDBFA6',
  yolk: '#FFC414', yolkIn: '#FFB000', yolkEdge: '#F09A08',
  shell: '#E9C9A2', shellDark: '#C99B6C', shellIn: '#F7EDE0',
  plate: '#FFFFFF', plateShade: '#D9DEE2', rim: '#2E5B7A',
  chive: '#4E9A2E', chiveDark: '#2F6E1A', paprika: '#C2361B', salt: '#FFFFFF',
  ice: '#DDF3FF', water: '#7FC4E8', cream: '#FFF6E6', red: '#D6402A', green: '#3E9A4A'
};
const DEFS = `
<radialGradient id="gWhite" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".45" stop-color="${K.white}"/><stop offset=".8" stop-color="${K.whiteShade}"/><stop offset="1" stop-color="${K.whiteDeep}"/></radialGradient>
<radialGradient id="gDome" cx=".5" cy=".1" r=".95"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".55" stop-color="${K.whiteShade}"/><stop offset="1" stop-color="#B8A88C"/></radialGradient>
<radialGradient id="gFace" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".8" stop-color="#FFFBF1"/><stop offset="1" stop-color="#EFE4CF"/></radialGradient>
<radialGradient id="gYolk" cx=".45" cy=".42" r=".6"><stop offset="0" stop-color="${K.yolkIn}"/><stop offset=".35" stop-color="#FFBE12"/><stop offset=".8" stop-color="${K.yolk}"/><stop offset="1" stop-color="${K.yolkEdge}"/></radialGradient>
<radialGradient id="gShell" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#F6DDBD"/><stop offset=".6" stop-color="${K.shell}"/><stop offset="1" stop-color="${K.shellDark}"/></radialGradient>
<radialGradient id="gPlate" cx=".5" cy=".4" r=".6"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".75" stop-color="#F3F4F2"/><stop offset="1" stop-color="${K.plateShade}"/></radialGradient>
<linearGradient id="gBoard" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C98A4F"/><stop offset="1" stop-color="#8C5428"/></linearGradient>
<linearGradient id="gSteel" x1="0" x2="1"><stop offset="0" stop-color="#6f767d"/><stop offset=".3" stop-color="#c9cfd5"/><stop offset=".55" stop-color="#eef1f3"/><stop offset="1" stop-color="#7d848b"/></linearGradient>
<linearGradient id="gGlass" x1="0" x2="1"><stop offset="0" stop-color="#cfeaf7" stop-opacity=".55"/><stop offset=".25" stop-color="#ffffff" stop-opacity=".25"/><stop offset=".7" stop-color="#bfe2f3" stop-opacity=".2"/><stop offset="1" stop-color="#9fd0ea" stop-opacity=".55"/></linearGradient>
<linearGradient id="gWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A8DDF5" stop-opacity=".75"/><stop offset="1" stop-color="#4E9CC8" stop-opacity=".85"/></linearGradient>
<radialGradient id="gHand" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#F6C9A4"/><stop offset="1" stop-color="#D99B72"/></radialGradient>`;

// silueta de huevo (punta arriba): semiejes a (ancho) y b (alto); la punta, un 12 % más estrecha
const eggPath = (a, b, sx = 1, sy = 1, n = 64) => {
  let d = '';
  for (let i = 0; i <= n; i++) {
    const t = i / n * Math.PI * 2, s = Math.sin(t), x = a * Math.cos(t) * (1 + .13 * s) * sx, y = b * s * sy;
    d += (i ? 'L' : 'M') + f1(x) + ',' + f1(y);
  }
  return d + 'Z';
};

// ---- HUEVO ENTERO PELADO, liso y brillante (o roto: cráteres y trozos de cáscara pegados) ----
function eggWhole(parent, x, y, opt = {}) {
  const a = opt.a || 100, b = a * 1.3, g = G(parent, { transform: `translate(${f1(x)},${f1(y)}) rotate(${f1(opt.rot || 0)})` });
  mk('ellipse', { cx: a * .12, cy: b * .95, rx: a * 1.05, ry: a * .2, fill: 'rgba(0,0,0,.28)' }, g);
  const body = mk('path', { d: eggPath(a, b), fill: 'url(#gWhite)', stroke: 'rgba(150,130,100,.45)', 'stroke-width': 3 }, g);
  // reflejo cálido de abajo y brillos (huevo recién pelado, húmedo)
  mk('path', { d: eggPath(a * .96, b * .96), fill: 'none', stroke: 'rgba(255,220,170,.35)', 'stroke-width': a * .05, 'stroke-dasharray': `0 ${f1(a * 3.4)} ${f1(a * 2.2)} 99999` }, g);
  // gotitas de agua (recién pelado bajo el agua fría)
  const drops = G(g); if (!opt.broken) [[.35, -.35, .05], [.55, .05, .04], [-.15, .25, .045], [.2, .55, .035], [-.55, -.05, .03]].forEach(([dx, dy, r]) => { mk('ellipse', { cx: f1(dx * a), cy: f1(dy * b), rx: f1(r * a), ry: f1(r * a * 1.25), fill: 'rgba(190,215,235,.5)', stroke: 'rgba(120,150,170,.45)', 'stroke-width': 1.5 }, drops); mk('circle', { cx: f1(dx * a - r * a * .35), cy: f1(dy * b - r * a * .4), r: f1(r * a * .35), fill: '#fff' }, drops); });
  const gloss = G(g);
  mk('ellipse', { cx: -a * .38, cy: -b * .42, rx: a * .2, ry: b * .3, fill: '#fff', opacity: .9, transform: `rotate(24 ${f1(-a * .38)} ${f1(-b * .42)})` }, gloss);
  mk('circle', { cx: -a * .14, cy: -b * .7, r: a * .07, fill: '#fff', opacity: .95 }, gloss);
  mk('ellipse', { cx: a * .5, cy: b * .2, rx: a * .07, ry: b * .2, fill: '#fff', opacity: .35, transform: `rotate(-14 ${f1(a * .5)} ${f1(b * .2)})` }, gloss);
  // versión rota: cráteres arrancados y trozos de cáscara pegados
  const broken = G(g);
  if (opt.broken) {
    [[-.35, .1, .3, .2], [.3, -.25, .24, .17], [.1, .5, .26, .16], [-.1, -.6, .17, .12]].forEach(([cx, cy, rx, ry]) => {
      mk('path', { d: `M${f1(cx * a - rx * a)},${f1(cy * b)} q${f1(rx * a * .3)},${f1(-ry * a * 1.4)} ${f1(rx * a)},${f1(-ry * a * .8)} q${f1(rx * a * .8)},${f1(ry * a * .2)} ${f1(rx * a)},${f1(ry * a * .9)} q${f1(-rx * a * .4)},${f1(ry * a * 1.3)} ${f1(-rx * a * 1.1)},${f1(ry * a)} q${f1(-rx * a * .6)},${f1(-ry * a * .4)} ${f1(-rx * a * .9)},${f1(-ry * a * 1.1)}Z`, fill: '#CDB894', stroke: '#8E7854', 'stroke-width': 4 }, broken);
      mk('ellipse', { cx: f1(cx * a + rx * a * .15), cy: f1(cy * b + ry * a * .2), rx: f1(rx * a * .5), ry: f1(ry * a * .45), fill: '#A89068' }, broken);
    });
    [[.42, .35, 20], [-.5, -.3, -30], [.05, -.15, 50], [-.2, .75, 10]].forEach(([cx, cy, r]) => {
      mk('path', { d: `M0,0 l${f1(a * .2)},${f1(-a * .06)} l${f1(a * .05)},${f1(a * .14)} l${f1(-a * .17)},${f1(a * .08)}Z`, fill: 'url(#gShell)', stroke: K.shellDark, 'stroke-width': 3, transform: `translate(${f1(cx * a)},${f1(cy * b)}) rotate(${r})` }, broken);
    });
    gloss.setAttribute('opacity', .35);
  }
  return { g, a, b, gloss, body };
}

// ---- MEDIO HUEVO tumbado, corte hacia arriba (vista en tres cuartos): yema cuajada brillante en el centro ----
function eggHalf(parent, x, y, opt = {}) {
  const a = opt.a || 100, b = a * 1.3, g = G(parent, { transform: `translate(${f1(x)},${f1(y)}) rotate(${f1(opt.rot || 0)})` });
  const tilt = opt.tilt ?? .5;               // aplastamiento de la cara de corte por la perspectiva
  const R = G(g, { transform: 'rotate(90)' }); // el huevo tumbado: la punta mira a la derecha
  mk('ellipse', { cx: 0, cy: 0, rx: a * tilt * 1.1, ry: b * 1.05, fill: 'rgba(0,0,0,.28)', transform: `translate(${f1(a * tilt * .75)},${f1(-a * .08)})` }, R);
  // lomo (la clara por fuera), asoma por debajo de la cara
  mk('path', { d: eggPath(a, b), fill: 'url(#gDome)', stroke: 'rgba(140,120,90,.5)', 'stroke-width': 3 / tilt, transform: `translate(${f1(a * tilt * .42)},0) scale(${f1(tilt * 1.04)},1.0)` }, R);
  // cara de corte
  const face = G(R, { transform: `scale(${f1(tilt)},1)` });
  mk('path', { d: eggPath(a * .98, b * .98), fill: 'url(#gFace)', stroke: 'rgba(170,150,120,.55)', 'stroke-width': 3 / tilt }, face);
  // yema, un poco hacia el lado ancho, con relieve: borde más claro y centro cremoso y brillante
  const yb = b * .56, ya = a * .72;
  mk('ellipse', { cx: 0, cy: f1(b * .1), rx: f1(ya * 1.06), ry: f1(yb * 1.06), fill: 'rgba(230,180,60,.35)' }, face);
  mk('ellipse', { cx: 0, cy: f1(b * .1), rx: f1(ya), ry: f1(yb), fill: 'url(#gYolk)' }, face);
  for (let i = 0; i < 18; i++) { const t = rnd() * 6.283, r = Math.sqrt(rnd()) * .8; mk('circle', { cx: f1(Math.cos(t) * r * ya), cy: f1(b * .1 + Math.sin(t) * r * yb), r: f1(a * (.025 + rnd() * .03)), fill: rnd() < .5 ? '#FFD447' : '#F5A90A', opacity: .8 }, face); }
  mk('ellipse', { cx: f1(-ya * .35), cy: f1(b * .1 - yb * .35), rx: f1(ya * .32), ry: f1(yb * .2), fill: '#FFF3B8', opacity: .75 }, face);
  // brillo húmedo de la clara cortada
  mk('ellipse', { cx: f1(-a * .55), cy: f1(-b * .55), rx: f1(a * .12), ry: f1(b * .22), fill: '#fff', opacity: .9, transform: `rotate(20 ${f1(-a * .55)} ${f1(-b * .55)})` }, face);
  return { g, a, b };
}

// pizca de aderezo: cebollino, pimentón y escamas de sal sobre las yemas
function dress(parent, pts, a) {
  const d = G(parent);
  pts.forEach(([x, y]) => {
    for (let i = 0; i < 9; i++) { const t = rnd() * 6.283, r = rnd() * a * .32; mk('circle', { cx: f1(x + Math.cos(t) * r), cy: f1(y + Math.sin(t) * r * .6), r: f1(a * (.025 + rnd() * .02)), fill: K.paprika, opacity: .85 }, d); }
    for (let i = 0; i < 3; i++) { const xx = x + (rnd() - .5) * a * .6, yy = y + (rnd() - .5) * a * .3; mk('rect', { x: f1(xx), y: f1(yy), width: f1(a * .14), height: f1(a * .05), rx: 3, fill: rnd() < .5 ? K.chive : K.chiveDark, transform: `rotate(${f1(rnd() * 180)} ${f1(xx)} ${f1(yy)})` }, d); }
    for (let i = 0; i < 4; i++) { const xx = x + (rnd() - .5) * a * .6, yy = y + (rnd() - .5) * a * .35; mk('path', { d: `M${f1(xx)},${f1(yy)} l${f1(a * .07)},-${f1(a * .03)} l${f1(a * .03)},${f1(a * .06)} l-${f1(a * .08)},${f1(a * .02)}Z`, fill: K.salt, stroke: 'rgba(160,170,180,.6)', 'stroke-width': 1.5 }, d); }
  });
  return d;
}

const estrella = 'M0,-22 L5,-5 L22,0 L5,5 L0,22 L-5,5 L-22,0 L-5,-5Z';

// ---- EL PLATO terminado. variante 'a': plato blanco con 4 mitades en abanico y un huevo entero detrás.
//      variante 'b': tabla de madera, un huevo entero grande de pie y una mitad delante, con la cáscara entera al lado.
function plato(parent, cx, cy, v = 'a') {
  const g = G(parent), parts = {};
  if (v === 'a') {
    const RX = 440, RY = 225;
    mk('ellipse', { cx, cy: cy + 46, rx: RX + 16, ry: RY * .9, fill: 'rgba(0,0,0,.45)' }, g);
    mk('ellipse', { cx, cy: cy + 22, rx: RX, ry: RY, fill: '#C9CED2' }, g);
    mk('ellipse', { cx, cy, rx: RX, ry: RY, fill: 'url(#gPlate)', stroke: '#B9C0C6', 'stroke-width': 3 }, g);
    mk('ellipse', { cx, cy, rx: RX - 16, ry: RY - 10, fill: 'none', stroke: K.rim, 'stroke-width': 7 }, g);
    mk('ellipse', { cx, cy: cy + 8, rx: RX - 92, ry: RY - 56, fill: 'rgba(200,206,212,.45)' }, g);
    parts.whole = eggWhole(g, cx + 6, cy - 128, { a: 128, rot: 6 });
    const halves = [[-262, -6, -12], [262, -4, 12], [-128, 104, -5], [138, 106, 6]];
    parts.halves = halves.map(([dx, dy, r]) => eggHalf(g, cx + dx, cy + dy, { a: 108, rot: r, tilt: .55 }));
    parts.dress = dress(g, halves.map(([dx, dy]) => [cx + dx + 8, cy + dy + 4]), 108);
  } else {
    // tabla de madera en tres cuartos
    mk('ellipse', { cx, cy: cy + 120, rx: 470, ry: 70, fill: 'rgba(0,0,0,.45)' }, g);
    mk('path', { d: `M${cx - 450},${cy - 40} L${cx + 450},${cy - 40} L${cx + 480},${cy + 120} L${cx - 480},${cy + 120}Z`, fill: 'url(#gBoard)', stroke: '#5e3415', 'stroke-width': 4 }, g);
    mk('path', { d: `M${cx - 480},${cy + 120} L${cx + 480},${cy + 120} L${cx + 480},${cy + 150} L${cx - 480},${cy + 150}Z`, fill: '#6B3E1C' }, g);
    for (let i = 0; i < 7; i++) mk('path', { d: `M${cx - 440 + i * 20},${cy - 20 + i * 20} Q${cx},${cy - 30 + i * 22} ${cx + 440 - i * 10},${cy - 16 + i * 20}`, fill: 'none', stroke: 'rgba(90,50,20,.25)', 'stroke-width': 3 }, g);
    // cáscara entera a un lado (salió de una pieza)
    const sh = G(g, { transform: `translate(${cx - 300},${cy + 10}) rotate(-24)` });
    mk('path', { d: 'M-90,0 C-90,-70 -30,-110 20,-100 L0,-60 L30,-40 L-10,-10 L40,10 L10,40 C-40,60 -90,40 -90,0Z', fill: 'url(#gShell)', stroke: K.shellDark, 'stroke-width': 4 }, sh);
    mk('path', { d: 'M-70,0 C-70,-50 -30,-82 8,-80', fill: 'none', stroke: K.shellIn, 'stroke-width': 10, 'stroke-linecap': 'round', opacity: .8 }, sh);
    parts.whole = eggWhole(g, cx + 90, cy - 200, { a: 150, rot: 8 });
    parts.halves = [eggHalf(g, cx - 40, cy + 60, { a: 125, rot: -8, tilt: .55 })];
    parts.dress = dress(g, [[cx - 40, cy + 66]], 125);
  }
  return Object.assign(parts, { g });
}

// huevo con cáscara (moreno), con grietas que van saliendo (crack 0..1)
function eggShell(parent, x, y, opt = {}) {
  const a = opt.a || 100, b = a * 1.3, g = G(parent, { transform: `translate(${f1(x)},${f1(y)})` });
  const sh = mk('ellipse', { cx: a * .12, cy: b * .95, rx: a * 1.05, ry: a * .2, fill: 'rgba(0,0,0,.28)' }, g);
  const body = G(g);
  mk('path', { d: eggPath(a, b), fill: 'url(#gShell)', stroke: K.shellDark, 'stroke-width': 4 }, body);
  for (let i = 0; i < 14; i++) mk('circle', { cx: f1((rnd() - .5) * a * 1.3), cy: f1((rnd() - .5) * b * 1.4), r: f1(a * (.015 + rnd() * .02)), fill: '#C99B6C', opacity: .5 }, body);
  mk('ellipse', { cx: -a * .38, cy: -b * .42, rx: a * .16, ry: b * .26, fill: '#fff', opacity: .55, transform: `rotate(24 ${f1(-a * .38)} ${f1(-b * .42)})` }, body);
  const cracks = [], cg = G(body);
  const lines = ['M-60,-90 l18,22 l-10,18 l22,16 l-6,24', 'M40,-70 l-14,26 l16,14 l-18,22', 'M-80,10 l26,8 l6,24 l24,4 l10,24', 'M70,0 l-22,18 l8,22 l-20,20', 'M-20,40 l18,16 l-8,22 l22,12', 'M10,-110 l8,26 l-16,16 l10,20', 'M-90,-30 l24,-6 l12,20', 'M60,70 l-18,-6 l-14,18'];
  lines.forEach((d, i) => { const e = mk('path', { d, fill: 'none', stroke: '#6b4526', 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', transform: `scale(${f1(a / 100)})`, opacity: 0 }, cg); cracks.push(e); });
  return { g, a, b, body, sh, crack(k) { cracks.forEach((e, i) => vis(e, clamp(k * cracks.length - i))); } };
}
const cubo = (parent, s = 1) => {
  const g = G(parent);
  g.innerHTML = `<rect x="-40" y="-40" width="80" height="80" rx="16" fill="rgba(220,243,255,.85)" stroke="rgba(255,255,255,.9)" stroke-width="4" transform="scale(${s})"/><rect x="-26" y="-28" width="30" height="14" rx="7" fill="#fff" opacity=".8" transform="scale(${s})"/><rect x="-30" y="-6" width="58" height="34" rx="10" fill="rgba(160,210,235,.35)" transform="scale(${s})"/>`;
  return g;
};
const copo = (parent, r = 30) => { const g = G(parent); g.innerHTML = [0, 60, 120].map(a => `<path d="M0,${-r} L0,${r} M-7,${-r + 10} L0,${-r + 2} L7,${-r + 10} M-7,${r - 10} L0,${r - 2} L7,${r - 10}" transform="rotate(${a})" stroke="#CFEFFF" stroke-width="6" stroke-linecap="round" fill="none"/>`).join(''); return g; };
const cruz = parent => { const g = G(parent); g.innerHTML = `<circle r="58" fill="${K.red}" stroke="${K.cream}" stroke-width="8"/><path d="M-24,-24 L24,24 M24,-24 L-24,24" stroke="${K.cream}" stroke-width="13" stroke-linecap="round"/>`; return g; };
const check = parent => { const g = G(parent); g.innerHTML = `<circle r="58" fill="${K.green}" stroke="${K.cream}" stroke-width="8"/><path d="M-24,2 L-6,20 L26,-18" fill="none" stroke="${K.cream}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>`; return g; };

// ---- fondo: burbujas frías muy tenues que suben, dentro del cuadro y detrás de todo ----
(() => {
  const DECO = document.getElementById('deco');
  const vv = [...Array(8)].map(() => { const r = 70 + rnd() * 90; return { d: div('burb', null, `width:${r * 2}px;height:${r * 2}px`, DECO), x: 260 + rnd() * 560, r, v: 18 + rnd() * 18, ph: rnd() * 2000 }; });
  window.ON_RENDER = t => {
    for (const b of vv) {
      const k = ((t * b.v + b.ph) % 1200) / 1200, y = lerp(1500, 300, k);
      b.d.style.transform = `translate(${f1(b.x - b.r + Math.sin(t * .5 + b.ph) * 30)}px,${f1(y - b.r)}px)`;
      b.d.style.opacity = f1(Math.sin(Math.PI * k));
    }
  };
})();

// ---- escenas propias: gancho, truco (distintivo + título) y cierre; sin pasos numerados ----
SCENES.gancho = ({ s, add }) => {
  add(md(s.title), 'c title hk', 'top:300px;padding:0 30px', { instant: true });
  add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1560px', { instant: true });
};
SCENES.truco = ({ s, add }) => {
  add(`<span class="badge${s.mal ? ' mal' : ''}">${s.badge}</span>`, 'c', 'top:250px', { at: .03 });
  add(md(s.title), 'c title', `top:320px;padding:0 50px;font-size:${s.titleSize || 100}px`, { at: .08, dy: 60 });
};
SCENES.cierre = ({ s, add }) => {
  add(md(s.title), 'c title', `top:300px;padding:0 50px;font-size:${s.titleSize || 108}px`, { at: .05, dy: 60 });
};

// ---- GANCHO: 0–1,3 s el plato perfecto con el huevo roto delante (fallo al lado del resultado);
//      a 1,3 s corte a un primerísimo plano de medio huevo con la yema ----
ILL.gancho = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const cx = 540, cy = 1080;
  const w1 = G(root), z1 = G(w1);
  const P = plato(z1, cx, cy, 'a');
  const bad = G(w1), B = eggWhole(bad, 0, 0, { a: 104, broken: true, rot: -10 });
  const chip = G(bad); chip.innerHTML = `<path d="M0,0 q14,-10 28,-2 q6,12 -4,22 q-16,6 -24,-6Z" fill="#E3D6BF" stroke="#B9A684" stroke-width="3"/><path d="M4,-2 l16,-6 l4,10 l-14,6Z" fill="url(#gShell)" stroke="${K.shellDark}" stroke-width="2"/>`;
  const X = cruz(w1), V = check(w1);
  const spk = [[150, 830], [930, 840], [960, 1240], [800, 760]].map(([x, y], i) => ({ g: mk('path', { d: estrella, fill: '#FFF3C8' }, root), x, y, i }));
  const w2 = G(root), z2 = G(w2);
  mk('ellipse', { cx, cy: cy + 150, rx: 440, ry: 140, fill: 'url(#gPlate)' }, z2);
  mk('ellipse', { cx, cy: cy + 150, rx: 425, ry: 130, fill: 'none', stroke: K.rim, 'stroke-width': 9 }, z2);
  eggHalf(z2, cx - 10, cy + 40, { a: 235, rot: -6, tilt: .56 });
  dress(z2, [[cx + 10, cy + 50]], 235);
  const sweep = mk('ellipse', { cx: 0, cy: 0, rx: 40, ry: 150, fill: '#fff', opacity: 0, transform: 'rotate(20)' }, w2);
  // plano intermedio: el huevo que se destroza al pelarlo, de cerca; un trozo de clara se va con la cáscara
  const w3 = G(root), z3 = G(w3);
  eggWhole(z3, cx - 40, cy + 20, { a: 215, broken: true, rot: -8 });
  const chunk = G(z3); chunk.innerHTML = `<path d="M-70,-10 q20,-60 80,-56 q60,8 64,60 q-6,52 -70,58 q-60,-4 -74,-62Z" fill="#E8DCC4" stroke="#8E7854" stroke-width="5"/><path d="M-60,-20 q30,-40 80,-36 l10,30 l-30,20 l20,26 l-60,10Z" fill="url(#gShell)" stroke="${K.shellDark}" stroke-width="4"/>`;
  const crumbs = [...Array(8)].map((_, i) => ({ c: mk('path', { d: 'M0,0 l16,-5 l4,12 l-14,6Z', fill: i % 2 ? 'url(#gShell)' : '#E3D6BF', stroke: '#8E7854', 'stroke-width': 2 }, z3), x: cx - 160 + i * 40, v: .7 + (i % 3) * .2 }));
  const X3 = cruz(w3);
  return (lt, D, t) => {
    const cut = 1.65, c1 = .85, ph2 = lt >= cut, ph3 = lt >= c1 && !ph2;
    vis(w1, lt < c1 ? 1 : 0); vis(w2, ph2 ? 1 : 0); vis(w3, ph3 ? 1 : 0);
    if (ph3) {
      const k = eOut(p(lt, c1, cut - c1));
      z3.setAttribute('transform', `translate(${cx},${cy}) scale(${f1(lerp(1, 1.05, k) * 1000) / 1000}) translate(${-cx},${-cy})`);
      chunk.setAttribute('transform', `translate(${f1(cx + 150 + k * 150)},${f1(cy - 90 - k * 110)}) rotate(${f1(k * 40)})`);
      crumbs.forEach(c => { const f = p(lt, c1, .8) * c.v; c.c.setAttribute('transform', `translate(${f1(c.x)},${f1(cy + 120 + f * 260)}) rotate(${f1(f * 200)})`); vis(c.c, 1 - p(lt, c1 + .5, .3)); });
      X3.setAttribute('transform', `translate(190,840) scale(${f1(eBack(p(lt, c1, .3)))})`);
    }
    const z = lerp(1, 1.06, eInOut(p(lt, 0, c1)));
    z1.setAttribute('transform', `translate(${cx},${cy}) scale(${f1(z * 1000) / 1000}) translate(${-cx},${-cy})`);
    const wob = Math.sin(lt * 12) * 5;
    bad.setAttribute('transform', `translate(${f1(190 + wob)},1268) rotate(${f1(wob)})`);
    const fall = eOut(p(lt, .1, .7));
    chip.setAttribute('transform', `translate(${f1(40 + fall * 30)},${f1(10 + fall * 120)}) rotate(${f1(fall * 90)})`); vis(chip, 1 - p(lt, .9, .3));
    X.setAttribute('transform', `translate(330,1150) scale(${f1(1 + .08 * Math.sin(lt * 8))})`);
    V.setAttribute('transform', `translate(905,880) scale(${f1(1 + .06 * Math.sin(lt * 6 + 1))})`);
    const z2k = lerp(1, 1.08, eOut(p(lt, cut, D - cut)));
    z2.setAttribute('transform', `translate(${cx},${cy}) scale(${f1(z2k * 1000) / 1000}) translate(${-cx},${-cy - 20 * p(lt, cut, D - cut)})`);
    const sw = p(lt, cut + .2, .9); sweep.setAttribute('transform', `translate(${f1(lerp(260, 820, sw))},${cy + 30}) rotate(20)`); sweep.setAttribute('opacity', f1(Math.sin(Math.PI * sw) * .35));
    spk.forEach(s => { const k = .5 + .5 * Math.sin(t * 3 + s.i * 1.7); s.g.setAttribute('transform', `translate(${s.x},${s.y}) scale(${f1(.4 + k * .8)}) rotate(${f1(t * 40)})`); s.g.setAttribute('opacity', f1(k * .9)); });
  };
};

// ---- TRUCO: la espumadera saca el huevo humeante y lo mete en un bol de agua con hielo; salpica; el vapor se apaga ----
ILL.hielo = (box, o) => {
  const svg = page(box, DEFS), defs = svg.querySelector('defs'), root = G(svg);
  const cx = 540, cy = 1040, RX = 330, RY = 92;
  mk('ellipse', { cx, cy: cy + 270, rx: 330, ry: 40, fill: 'rgba(0,0,0,.45)' }, root);
  // bol de cristal: pared trasera, agua, hielo, huevo, pared delantera
  const back = `M${cx - RX},${cy} Q${cx - RX + 20},${cy + 260} ${cx},${cy + 270} Q${cx + RX - 20},${cy + 260} ${cx + RX},${cy}`;
  mk('path', { d: back + 'Z', fill: 'url(#gWater)' }, root);
  mk('ellipse', { cx, cy: cy + 30, rx: RX - 12, ry: RY - 18, fill: '#9FD6F0', opacity: .85 }, root);
  const water = G(root);
  const cubes = [[-200, 22, .9, 10], [170, 14, 1, -14], [-40, -8, .8, 24], [60, 44, .85, -6], [250, 46, .7, 30], [-260, 50, .7, -20]].map(([dx, dy, s, r], i) => ({ g: cubo(water, s), dx, dy, r, i }));
  const egg = eggShell(water, 0, 0, { a: 62 });
  const ring = mk('ellipse', { cx, cy: cy + 30, rx: 10, ry: 4, fill: 'none', stroke: '#fff', 'stroke-width': 5, opacity: 0 }, root);
  const drops = [...Array(10)].map((_, i) => ({ c: mk('ellipse', { rx: 9, ry: 12, fill: '#CFEFFF' }, root), a: -Math.PI / 2 + (i - 4.5) * .28, v: 260 + (i % 3) * 70 }));
  mk('path', { d: back, fill: 'none', stroke: 'rgba(230,248,255,.85)', 'stroke-width': 6 }, root);
  mk('path', { d: back + 'Z', fill: 'url(#gGlass)' }, root);
  mk('ellipse', { cx, cy, rx: RX, ry: RY, fill: 'none', stroke: 'rgba(235,250,255,.95)', 'stroke-width': 7 }, root);
  mk('path', { d: `M${cx - RX + 40},${cy + 40} Q${cx - RX + 50},${cy + 180} ${cx - 160},${cy + 235}`, fill: 'none', stroke: '#fff', 'stroke-width': 12, 'stroke-linecap': 'round', opacity: .45 }, root);
  // espumadera
  const sp = G(root);
  sp.innerHTML = `<path d="M60,-30 L270,-170" stroke="#7d848b" stroke-width="22" stroke-linecap="round"/><path d="M60,-30 L270,-170" stroke="url(#gSteel)" stroke-width="15" stroke-linecap="round"/><ellipse cx="0" cy="0" rx="92" ry="30" fill="url(#gSteel)" stroke="#5f666c" stroke-width="4"/>${[-50, -20, 10, 40].map(x => `<ellipse cx="${x}" cy="4" rx="7" ry="4" fill="#4a5056"/>`).join('')}`;
  const steam = [0, 1, 2].map(() => mk('path', { fill: 'none', stroke: '#fff', 'stroke-linecap': 'round', 'stroke-width': 12 }, root));
  const C = copo(root, 34);
  return (lt, D, t) => {
    appear(root, lt);
    const drop = .38 * D, k1 = eInOut(p(lt, 0, drop)), fallK = p(lt, drop, .35), inW = lt > drop + .35;
    // espumadera y huevo bajan en diagonal; el huevo cae al agua
    const sx = lerp(720, 600, k1), sy = lerp(790, 850, k1);
    sp.setAttribute('transform', `translate(${f1(sx + (lt > drop ? (lt - drop) * 120 : 0))},${f1(sy - (lt > drop ? eOut(p(lt, drop, .5)) * 60 : 0))}) rotate(${f1(lerp(0, -12, k1) + (lt > drop ? 18 * eOut(p(lt, drop, .4)) : 0))})`);
    vis(sp, 1 - p(lt, drop + .4, .3));
    let ex = sx, ey = sy - 62;
    if (lt > drop) { ex = lerp(sx, cx + 20, eInOut(fallK)); ey = lerp(sy - 62, cy + 40, fallK * fallK); }
    if (inW) { ex = cx + 20 + Math.sin(t * 2) * 6; ey = cy + 40 + Math.sin(t * 2.6) * 5; }
    egg.g.setAttribute('transform', `translate(${f1(ex)},${f1(ey)}) rotate(${f1(lt > drop ? lerp(0, 70, eOut(fallK)) : 0)})`);
    vis(egg.sh, inW ? 0 : 1);
    // vapor del huevo caliente, que se apaga al entrar en el agua fría
    const hot = 1 - p(lt, drop + .3, .4);
    steam.forEach((pp, i) => { pp.setAttribute('d', steamD(ex - 40 + i * 40, ey - 90, i, t, 140)); pp.setAttribute('opacity', f1((.22 + .08 * Math.sin(t * 2 + i)) * hot)); });
    // el hielo flota y se mece; con el golpe se separa un poco
    const bump = Math.exp(-Math.max(0, lt - drop - .3) * 3) * (lt > drop + .3 ? 1 : 0);
    cubes.forEach(c => c.g.setAttribute('transform', `translate(${f1(cx + c.dx * (1 + .12 * bump))},${f1(cy + 30 + c.dy + Math.sin(t * 2 + c.i) * 5)}) rotate(${f1(c.r + Math.sin(t * 1.4 + c.i) * 6)})`));
    const sk = p(lt, drop + .3, .7);
    ring.setAttribute('rx', f1(30 + sk * 260)); ring.setAttribute('ry', f1(10 + sk * 70)); ring.setAttribute('opacity', f1((1 - sk) * .8 * (sk > 0 ? 1 : 0)));
    drops.forEach(d => { const k = p(lt, drop + .3, .6), x = cx + 20 + Math.cos(d.a) * d.v * k, y = cy + 30 + Math.sin(d.a) * d.v * k + 600 * k * k; d.c.setAttribute('cx', f1(x)); d.c.setAttribute('cy', f1(Math.min(y, cy + 40))); vis(d.c, k > 0 && k < 1 ? 1 - k : 0); });
    const ck = eBack(p(lt, drop + .6, .4)); C.setAttribute('transform', `translate(880,${f1(870 + Math.sin(t * 2) * 6)}) rotate(${f1(t * 30)}) scale(${f1(ck)})`); vis(C, ck > 0 ? 1 : 0);
  };
};

// ---- POR QUÉ: corte de un huevo con cáscara; con el frío la clara se encoge y queda un hueco entre clara y cáscara ----
ILL.encoge = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const cx = 540, cy = 1060, a = 230, b = a * 1.3;
  const g = G(root, { transform: `translate(${cx},${cy})` });
  mk('ellipse', { cx: 20, cy: b * .98, rx: a * 1.05, ry: 36, fill: 'rgba(0,0,0,.35)' }, g);
  mk('path', { d: eggPath(a, b), fill: 'url(#gShell)', stroke: K.shellDark, 'stroke-width': 6 }, g);
  mk('path', { d: eggPath(a - 14, b - 14), fill: '#16303f' }, g);                 // el hueco que aparece (aire)
  const inner = G(g);
  mk('path', { d: eggPath(a - 16, b - 16), fill: 'url(#gFace)' }, inner);
  mk('ellipse', { cx: 0, cy: b * .1, rx: a * .5, ry: a * .5, fill: 'url(#gYolk)' }, inner);
  mk('ellipse', { cx: -a * .18, cy: b * .1 - a * .2, rx: a * .14, ry: a * .08, fill: '#FFF3B8', opacity: .7 }, inner);
  const tint = mk('path', { d: eggPath(a - 16, b - 16), fill: '#9FD6F0', opacity: 0 }, inner);
  const arrows = G(g), ar = [[0, -1], [1, 0], [-1, 0], [.7, .7], [-.7, .7], [.7, -.7], [-.7, -.7], [0, 1]].map(([dx, dy]) => { const e = mk('path', { d: 'M0,-22 L0,22 M-14,8 L0,22 L14,8', stroke: '#CFEFFF', 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' }, arrows); return { e, dx, dy }; });
  const lbl = G(g); lbl.innerHTML = `<path d="M${a * .98},${-b * .2} L${a * 1.25},${-b * .42}" stroke="#FFC93A" stroke-width="6" stroke-linecap="round"/><circle cx="${a * .98}" cy="${-b * .2}" r="10" fill="#FFC93A"/>`;
  const C1 = copo(root, 30), C2 = copo(root, 24);
  return (lt, D, t) => {
    appear(root, lt);
    const k = eInOut(p(lt, D * .2, D * .5));
    inner.setAttribute('transform', `scale(${f1((1 - .08 * k) * 1000) / 1000})`);
    tint.setAttribute('opacity', f1(.25 * k * (.7 + .3 * Math.sin(t * 4))));
    ar.forEach(({ e, dx, dy }) => { const r = a * 1.22 + 14 * Math.sin(t * 5) - 30 * k, ang = Math.atan2(dy, dx) * 57.3 - 90; e.setAttribute('transform', `translate(${f1(dx * r)},${f1(dy * r * 1.25)}) rotate(${f1(ang + 180)})`); vis(e, clamp(p(lt, D * .15, .3)) * (1 - p(lt, D * .8, .3))); });
    vis(lbl, 0);
    C1.setAttribute('transform', `translate(160,${f1(760 + Math.sin(t * 2) * 8)}) rotate(${f1(t * 25)})`); C2.setAttribute('transform', `translate(925,${f1(1300 + Math.sin(t * 2 + 1) * 8)}) rotate(${f1(-t * 25)})`);
  };
};

// ---- PARA PELARLO: golpecitos contra la encimera y la palma lo hace rodar; la cáscara se llena de grietas ----
ILL.rodar = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const top = 1150;
  // encimera de mármol en perspectiva
  mk('ellipse', { cx: 540, cy: top + 300, rx: 470, ry: 26, fill: 'rgba(0,0,0,.4)' }, root);
  mk('path', { d: `M130,${top} L950,${top} L1000,${top + 180} L80,${top + 180}Z`, fill: '#E7E4DE' }, root);
  mk('path', { d: `M80,${top + 180} L1000,${top + 180} L1000,${top + 215} L80,${top + 215}Z`, fill: '#B9B4AA' }, root);
  [[170, 30, 520, 110], [600, 20, 940, 150], [220, 120, 700, 170]].forEach(([x1, y1, x2, y2]) => mk('path', { d: `M${x1},${top + y1} Q${(x1 + x2) / 2},${top + y1 - 30} ${x2},${top + y2}`, fill: 'none', stroke: 'rgba(150,150,160,.35)', 'stroke-width': 4 }, root));
  const E = eggShell(root, 0, 0, { a: 120 });
  const hand = G(root);
  hand.innerHTML = `<path d="M330,-70 L130,-74 Q60,-78 0,-64 L-150,-50 Q-196,-44 -196,-22 Q-196,-2 -150,-2 L-10,0 Q60,8 130,4 L330,10Z" fill="url(#gHand)" stroke="#B9785A" stroke-width="5"/><path d="M-150,-26 L-20,-30 M-140,-12 L-30,-14" stroke="#C88866" stroke-width="4" fill="none" opacity=".55" stroke-linecap="round"/><path d="M90,-74 Q40,-120 -40,-104 Q-70,-96 -60,-80 Q-20,-84 30,-70Z" fill="url(#gHand)" stroke="#B9785A" stroke-width="5"/><path d="M330,-76 L330,16" stroke="#2E5B7A" stroke-width="40"/>`;
  return (lt, D, t) => {
    appear(root, lt);
    const tapEnd = D * .42;
    let ex = 540, ey = top + 40 - 156, rot = 0, crack = 0;
    if (lt < tapEnd) {                         // golpecitos: sube y baja tres veces
      const ph = p(lt, D * .05, tapEnd - D * .05) * 3, f = ph % 1;
      ey -= Math.sin(Math.PI * f) * 70 * (ph < 3 ? 1 : 0); rot = 20 * Math.sin(ph * 2.1);
      crack = clamp(Math.floor(ph) / 3 * .5);
    } else {                                   // a rodar con la palma
      const r = eInOut(p(lt, tapEnd, D - tapEnd - .3));
      ex = lerp(540, 440, r) + Math.sin(r * Math.PI * 2) * 130; rot = lerp(0, 90, eInOut(p(lt, tapEnd, .4))) + (ex - 540) * .9; crack = .5 + .5 * r;
      ey = top + 40 - lerp(156, 122, eInOut(p(lt, tapEnd, .4)));
    }
    E.g.setAttribute('transform', `translate(${f1(ex)},${f1(ey)})`);
    E.body.setAttribute('transform', `rotate(${f1(rot)})`); E.sh.setAttribute('transform', `translate(0,${f1(top + 40 - ey - 156)})`);
    E.crack(crack);
    const hk = clamp(p(lt, tapEnd - .2, .3));
    hand.setAttribute('transform', `translate(${f1(ex + 10)},${f1(ey - 120 - (lt < tapEnd ? 60 : 0) * (1 - hk))})`); vis(hand, hk);
  };
};

// ---- RESULTADO: la cáscara agrietada se suelta en trozos grandes y aparece el huevo liso y brillante ----
ILL.pela = (box, o) => {
  const svg = page(box, DEFS), defs = svg.querySelector('defs'), root = G(svg);
  const cx = 540, cy = 1060, a = 200, b = a * 1.3;
  mk('ellipse', { cx: cx + 20, cy: cy + b * .98, rx: a * 1.1, ry: 34, fill: 'rgba(0,0,0,.35)' }, root);
  const W = eggWhole(root, cx, cy, { a });
  const pieces = [];
  const polys = [`M${-a * 1.3},${-b * 1.2} L${a * .1},${-b * 1.2} L${-a * .05},${-b * .5} L${a * .15},${-b * .1} L${-a * .2},${b * .3} L${-a * 1.3},${b * .2}Z`,
    `M${a * .1},${-b * 1.2} L${a * 1.3},${-b * 1.2} L${a * 1.3},${b * .1} L${a * .2},${b * .2} L${a * .15},${-b * .1} L${-a * .05},${-b * .5}Z`,
    `M${-a * 1.3},${b * .2} L${-a * .2},${b * .3} L${a * .15},${-b * .1} L${a * .2},${b * .2} L${a * 1.3},${b * .1} L${a * 1.3},${b * 1.2} L${-a * 1.3},${b * 1.2}Z`];
  const dirs = [[-1, -.35, -30], [1, -.45, 28], [-.2, .35, 14]];
  polys.forEach((d, i) => {
    const id = 'pc' + (++uid), cp = mk('clipPath', { id }, defs); mk('path', { d }, cp);
    const pg = G(root), inn = G(pg, { 'clip-path': `url(#${id})` });
    mk('path', { d: eggPath(a + 6, b + 6), fill: 'url(#gShell)', stroke: K.shellDark, 'stroke-width': 5 }, inn);
    pieces.push({ g: pg, d: dirs[i] });
  });
  const spk = [[200, 820], [880, 800], [900, 1260], [170, 1220]].map(([x, y], i) => ({ g: mk('path', { d: estrella, fill: '#FFF3C8' }, root), x, y, i }));
  return (lt, D, t) => {
    appear(root, lt);
    W.g.setAttribute('transform', `translate(${cx},${f1(cy + Math.sin(t * 1.5) * 5)}) scale(${f1(1 + .03 * eOut(p(lt, D * .5, .6)))})`);
    pieces.forEach((pc, i) => { const k = eInOut(p(lt, D * (.12 + i * .1), D * .35)); pc.g.setAttribute('transform', `translate(${f1(cx + pc.d[0] * 300 * k)},${f1(cy + pc.d[1] * 220 * k)}) rotate(${f1(pc.d[2] * k)})`); vis(pc.g, 1 - p(lt, D * (.42 + i * .08), D * .1)); });
    const on = clamp(p(lt, D * .55, .3));
    spk.forEach(s => { const k = .5 + .5 * Math.sin(t * 3 + s.i * 1.7); s.g.setAttribute('transform', `translate(${s.x},${s.y}) scale(${f1(.4 + k * .8)}) rotate(${f1(t * 40)})`); s.g.setAttribute('opacity', f1(k * .9 * on)); });
  };
};

// ---- CIERRE: el mismo plato del arranque, un poco más cerca; destellos y brillo que pasa ----
ILL.final = (box, o) => {
  const svg = page(box, DEFS), root = G(svg), cx = 540, cy = 1060;
  const z = G(root); plato(z, cx, cy, 'a');
  const sweep = mk('ellipse', { rx: 34, ry: 190, fill: '#fff', opacity: 0 }, root);
  const spk = [[150, 830], [930, 840], [960, 1240], [800, 760], [120, 1200]].map(([x, y], i) => ({ g: mk('path', { d: estrella, fill: '#FFF3C8' }, root), x, y, i }));
  return (lt, D, t) => {
    appear(root, lt);
    const zk = lerp(1, 1.06, eInOut(p(lt, 0, D)));
    z.setAttribute('transform', `translate(${cx},${cy}) scale(${f1(zk * 1000) / 1000}) translate(${-cx},${-cy})`);
    const sw = p(lt, .5, 1.1); sweep.setAttribute('transform', `translate(${f1(lerp(150, 930, sw))},${cy}) rotate(22)`); sweep.setAttribute('opacity', f1(Math.sin(Math.PI * sw) * .3));
    spk.forEach(s => { const k = .5 + .5 * Math.sin(t * 3 + s.i * 1.7); s.g.setAttribute('transform', `translate(${s.x},${s.y}) scale(${f1(.4 + k * .8)}) rotate(${f1(t * 40)})`); s.g.setAttribute('opacity', f1(k * .9)); });
  };
};

// ---- ilustración del plato (propuestas y arranque) ----
ILL.plato = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const P = plato(root, 540, o.cy || 1060, o.v || 'a');
  return (lt, D, t) => {};
};
