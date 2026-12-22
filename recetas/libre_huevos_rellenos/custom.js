// Huevos rellenos (prueba libre) — ilustraciones, escenas y fondo propios.
// Se ejecuta dentro de engine.html (helpers: mk, div, pop, p, lerp, eBack, eOut, eInOut, clamp, rnd, hexMix, steamD, md, chipHTML, ILL, SCENES…).
// Todo se dibuja en coordenadas de página (1080×1920). En los pasos, las ilustraciones quedan entre y≈700
// (debajo de títulos y chips) e y≈1400 (encima de los subtítulos). Nada animado cruza un texto, y lo que no se
// usa se oculta con opacidad 0 dentro del cuadro: nunca se aparca nada fuera de él.

const f1 = n => (+n).toFixed(1);
const page = (box, defs = '') => {
  box.innerHTML = `<svg viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden"><defs>${defs}</defs></svg>`;
  return box.firstChild;
};
const G = (parent, attrs = {}) => mk('g', attrs, parent);
const appear = (g, lt) => {
  g.setAttribute('opacity', f1(clamp(p(lt, 0, .25))));
  g.setAttribute('transform', `translate(0,${f1((1 - eBack(p(lt, 0, .55))) * 70)})`);
};
const vis = (el, on) => el.setAttribute('opacity', on > 0 ? f1(Math.min(1, on)) : 0);
const tr = (el, x, y, s = 1, r = 0) => el.setAttribute('transform', `translate(${f1(x)},${f1(y)}) rotate(${f1(r)}) scale(${(+s).toFixed(3)})`);

// ---- colores ----
const K = {
  white: '#FFFFFF', whiteSh: '#C9D3DA', yolk: '#FFD23A', yolkEdge: '#F2A814', green: '#5E6B2A',
  fill: '#F6D774', fillDeep: '#DDAA45', tuna: '#B4875A', mayo: '#FFF7E2', pim: '#C8321E', pim2: '#E0522F',
  leaf: '#5FA83A', leafDark: '#3E7F24', shell: '#E7C39A', shellDark: '#B88A5A', cream: '#FFF8EC',
  plate: '#6E9C86', plateRim: '#9CC3AE', plateDark: '#3F6656', steel: '#c9cfd5'
};
const DEFS = `
<linearGradient id="hBody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".55" stop-color="#F1F4F6"/><stop offset="1" stop-color="${K.whiteSh}"/></linearGradient>
<radialGradient id="hFace" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".8" stop-color="#FAF8F3"/><stop offset="1" stop-color="#E9E6DE"/></radialGradient>
<radialGradient id="hYolk" cx=".42" cy=".38" r=".7"><stop offset="0" stop-color="#FFE57A"/><stop offset=".55" stop-color="${K.yolk}"/><stop offset="1" stop-color="${K.yolkEdge}"/></radialGradient>
<radialGradient id="hHole" cx=".5" cy=".7" r=".7"><stop offset="0" stop-color="#F7F3EA"/><stop offset="1" stop-color="#D9D3C4"/></radialGradient>
<linearGradient id="hFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FBE59A"/><stop offset=".5" stop-color="${K.fill}"/><stop offset="1" stop-color="${K.fillDeep}"/></linearGradient>
<radialGradient id="hMayo" cx=".4" cy=".3" r=".75"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".6" stop-color="${K.mayo}"/><stop offset="1" stop-color="#EBDDB8"/></radialGradient>
<radialGradient id="hShell" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#F7DDBA"/><stop offset=".6" stop-color="${K.shell}"/><stop offset="1" stop-color="${K.shellDark}"/></radialGradient>
<radialGradient id="hPeeled" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".7" stop-color="#F3F5F6"/><stop offset="1" stop-color="#C8D1D8"/></radialGradient>
<radialGradient id="hPlate" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#7FAE97"/><stop offset=".8" stop-color="${K.plate}"/><stop offset="1" stop-color="#5A8672"/></radialGradient>
<linearGradient id="hSteel" x1="0" x2="1"><stop offset="0" stop-color="#5f666d"/><stop offset=".3" stop-color="#c9cfd5"/><stop offset=".55" stop-color="#eef1f3"/><stop offset="1" stop-color="#6d747b"/></linearGradient>
<linearGradient id="hPot" x1="0" x2="1"><stop offset="0" stop-color="#3d4349"/><stop offset=".25" stop-color="#9aa2aa"/><stop offset=".45" stop-color="#dde2e6"/><stop offset=".7" stop-color="#8a929a"/><stop offset="1" stop-color="#3a4046"/></linearGradient>
<radialGradient id="hWater" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#9FD3E6" stop-opacity=".75"/><stop offset="1" stop-color="#5D9DB8" stop-opacity=".8"/></radialGradient>
<linearGradient id="hGlass" x1="0" x2="1"><stop offset="0" stop-color="#BFE6F2" stop-opacity=".55"/><stop offset=".35" stop-color="#E9F8FC" stop-opacity=".25"/><stop offset="1" stop-color="#9CCFE0" stop-opacity=".5"/></linearGradient>
<linearGradient id="hBowl" x1="0" x2="1"><stop offset="0" stop-color="#1F5D86"/><stop offset=".4" stop-color="#3D86B5"/><stop offset="1" stop-color="#173F5E"/></linearGradient>
<linearGradient id="hTin" x1="0" x2="1"><stop offset="0" stop-color="#8b939b"/><stop offset=".4" stop-color="#e6eaee"/><stop offset="1" stop-color="#7a828a"/></linearGradient>`;

// ---- fondo: motas de luz muy tenues que flotan, siempre dentro del cuadro y detrás de todo ----
(() => {
  const DECO = document.getElementById('deco');
  const vv = [...Array(9)].map(() => { const r = 80 + rnd() * 110; return { d: div('mota', null, `width:${r * 2}px;height:${r * 2}px`, DECO), x: 260 + rnd() * 560, r, v: 16 + rnd() * 16, ph: rnd() * 2000 }; });
  window.ON_RENDER = t => {
    for (const b of vv) {
      const k = ((t * b.v + b.ph) % 1200) / 1200, y = lerp(1500, 320, k);
      b.d.style.transform = `translate(${f1(b.x - b.r + Math.sin(t * .4 + b.ph) * 30)}px,${f1(y - b.r)}px)`;
      b.d.style.opacity = f1(Math.sin(Math.PI * k));
    }
  };
})();

// ---- escenas propias ----
SCENES.gancho = ({ s, add }) => {
  add(s.badge, 'rn', '', { instant: true });
  add(md(s.title), 'c title hk', 'top:296px;padding:0 30px', { instant: true });
  add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1560px', { instant: true });
};
SCENES.cierre = ({ s, add, anims }) => {
  add(md(s.title), 'c title', 'top:262px;padding:0 50px;font-size:108px', { at: .05, dy: 60 });
  const cw = add('', 'chips', 'left:50px;right:50px;top:516px', { at: 0, raw: true });
  const ch = div('chip cta', chipHTML(s.chip), null, cw); anims.push([ch, { at: .3, scale: .6, dy: 20 }]);
  add(md(s.sub), 'c sub', 'top:632px;padding:0 70px', { at: .5 });
};

// ---- MEDIO HUEVO cocido, tumbado con el corte hacia arriba, visto en tres cuartos ----
// (0,0) = centro de la cara del corte; radio base 100 (ancho ≈ 200·s).
// set({yolk, green, fill, mayo, pim, per}): yolk 1 yema a la vista / 0 hueco; green 0..1 cerco verde;
// fill 0..1 relleno que crece en relieve; mayo 0..1 capa de mayonesa; pim / per 0..1 pimentón / perejil por encima.
function huevo(parent, x, y, s = 1, rot = 0) {
  const g = G(parent); tr(g, x, y, s, rot);
  mk('ellipse', { cx: 6, cy: 72, rx: 112, ry: 24, fill: 'rgba(0,0,0,.30)' }, g);
  // la clara por debajo (curva del huevo) con brillo
  mk('path', { d: 'M-102,0 C-104,52 -58,92 -4,92 C52,92 98,54 96,0 Z', fill: 'url(#hBody)', stroke: '#B9C4CC', 'stroke-width': 2 }, g);
  mk('path', { d: 'M-86,26 C-74,58 -46,76 -14,80', fill: 'none', stroke: '#fff', 'stroke-width': 9, 'stroke-linecap': 'round', opacity: .95 }, g);
  mk('path', { d: 'M40,70 C62,62 80,44 88,24', fill: 'none', stroke: '#AEB9C2', 'stroke-width': 6, 'stroke-linecap': 'round', opacity: .6 }, g);
  // cara del corte
  mk('ellipse', { cx: -3, cy: 0, rx: 99, ry: 44, fill: 'url(#hFace)', stroke: '#D9DEE2', 'stroke-width': 2.5 }, g);
  mk('path', { d: 'M-80,-18 C-60,-34 -20,-40 16,-38', fill: 'none', stroke: '#fff', 'stroke-width': 5, 'stroke-linecap': 'round', opacity: .9 }, g);
  // hueco (sin yema) y yema
  const hole = mk('ellipse', { cx: -4, cy: 3, rx: 52, ry: 25, fill: 'url(#hHole)' }, g);
  const yolkG = G(g);
  mk('ellipse', { cx: -4, cy: 3, rx: 52, ry: 25, fill: 'url(#hYolk)' }, yolkG);
  const pale = mk('ellipse', { cx: -4, cy: 3, rx: 52, ry: 25, fill: '#CFC27E', opacity: 0 }, yolkG);
  const ring = mk('ellipse', { cx: -4, cy: 3, rx: 47, ry: 21.5, fill: 'none', stroke: '#56633A', 'stroke-width': 12, opacity: 0 }, yolkG);
  const ring2 = mk('ellipse', { cx: -4, cy: 3, rx: 39, ry: 17, fill: 'none', stroke: '#7E8556', 'stroke-width': 6, opacity: 0 }, yolkG);
  mk('ellipse', { cx: -20, cy: -6, rx: 15, ry: 5, fill: '#fff', opacity: .55 }, yolkG);
  // relleno en relieve (se reconstruye según su altura)
  const fillG = G(g);
  const mound = mk('path', { fill: 'url(#hFill)', stroke: '#C99536', 'stroke-width': 2 }, fillG);
  const ridges = [0, 1, 2].map(() => mk('path', { fill: 'none', stroke: '#D19B3B', 'stroke-width': 4, 'stroke-linecap': 'round', opacity: .55 }, fillG));
  const flecks = [...Array(11)].map((_, i) => ({ e: mk('rect', { width: f1(7 + rnd() * 5), height: f1(4 + rnd() * 3), rx: 2, fill: i % 2 ? K.tuna : '#C99B6A' }, fillG), u: rnd() * 2 - 1, v: rnd(), r: rnd() * 90 }));
  const shine = mk('ellipse', { rx: 18, ry: 8, fill: '#fff', opacity: .5 }, fillG);
  // mayonesa por encima
  const mayoG = G(g);
  const mayoP = mk('path', { fill: 'url(#hMayo)', stroke: '#E2D2A8', 'stroke-width': 2 }, mayoG);
  const mayoHi = mk('ellipse', { rx: 14, ry: 6, fill: '#fff', opacity: .95 }, mayoG);
  const mayoHi2 = mk('circle', { r: 4, fill: '#fff', opacity: .95 }, mayoG);
  // pimentón y perejil
  const pimG = G(g), perG = G(g);
  const haze = mk('ellipse', { fill: K.pim, opacity: 0 }, pimG);
  const pims = [...Array(40)].map(() => ({ e: mk('circle', { r: f1(1.3 + rnd() * 1.9), fill: rnd() < .5 ? K.pim : K.pim2 }, pimG), u: rnd() * 2 - 1, v: rnd() }));
  const pers = [...Array(9)].map(() => ({ e: mk('rect', { width: f1(8 + rnd() * 6), height: f1(5 + rnd() * 3), rx: 2, fill: rnd() < .5 ? K.leaf : K.leafDark }, perG), u: rnd() * 2 - 1, v: rnd(), r: rnd() * 90 }));
  const H = { g, x, y, s, rot };
  H.set = (o = {}) => {
    const yk = o.yolk ?? 1, gr = o.green || 0, fl = o.fill || 0, my = o.mayo || 0, pm = o.pim || 0, pr = o.per || 0;
    vis(yolkG, yk); vis(hole, 1 - yk > 0 ? 1 : 0); vis(pale, gr * .85); vis(ring, gr); vis(ring2, gr * .7);
    // relieve: base algo más ancha que el hueco y cúpula de altura h
    const h = 54 * fl, w = 52 + 26 * fl, top = 3 - h;
    vis(fillG, fl > .02 ? 1 : 0);
    mound.setAttribute('d', `M${f1(-4 - w)},4 C${f1(-4 - w - 4)},${f1(4 - h * .9)} ${f1(-4 - w * .5)},${f1(top - 6)} -4,${f1(top - 6)} C${f1(-4 + w * .5)},${f1(top - 6)} ${f1(-4 + w + 4)},${f1(4 - h * .9)} ${f1(-4 + w)},4 A${f1(w)},${f1(w * .42)} 0 0 1 ${f1(-4 - w)},4Z`);
    ridges.forEach((rp, i) => { const yy = 4 - h * (.25 + i * .25); rp.setAttribute('d', `M${f1(-4 - w * (.8 - i * .18))},${f1(yy + 6)} Q-4,${f1(yy + 16 - i * 3)} ${f1(-4 + w * (.8 - i * .18))},${f1(yy + 2)}`); vis(rp, fl > .3 ? .55 : 0); });
    flecks.forEach(f => { const fx = -4 + f.u * w * .75, fy = 4 - h * (.15 + f.v * .7); f.e.setAttribute('x', f1(fx)); f.e.setAttribute('y', f1(fy)); f.e.setAttribute('transform', `rotate(${f1(f.r)} ${f1(fx)} ${f1(fy)})`); vis(f.e, fl > .3 ? 1 : 0); });
    shine.setAttribute('cx', f1(-4 - w * .35)); shine.setAttribute('cy', f1(4 - h * .72)); vis(shine, fl > .3 ? .5 : 0);
    // mayonesa: una capa brillante que corona el relieve
    const mw = 64 * my, mh = 26 * my, my0 = top + 12;
    vis(mayoG, my > .02 ? 1 : 0);
    mayoP.setAttribute('d', `M${f1(-4 - mw)},${f1(my0)} C${f1(-4 - mw)},${f1(my0 - mh)} ${f1(-4 - mw * .4)},${f1(my0 - mh * 1.3)} -4,${f1(my0 - mh * 1.25)} C${f1(-4 + mw * .5)},${f1(my0 - mh * 1.3)} ${f1(-4 + mw)},${f1(my0 - mh)} ${f1(-4 + mw)},${f1(my0)} C${f1(-4 + mw * .6)},${f1(my0 + mh * .45)} ${f1(-4 - mw * .6)},${f1(my0 + mh * .45)} ${f1(-4 - mw)},${f1(my0)}Z`);
    mayoHi.setAttribute('cx', f1(-4 - mw * .3)); mayoHi.setAttribute('cy', f1(my0 - mh * .85)); mayoHi2.setAttribute('cx', f1(-4 + mw * .35)); mayoHi2.setAttribute('cy', f1(my0 - mh * .6));
    pims.forEach((q, i) => { q.e.setAttribute('cx', f1(-4 + q.u * mw * .85)); q.e.setAttribute('cy', f1(my0 - mh * (.1 + q.v * 1.0))); vis(q.e, clamp(pm * 40 - i)); });
    haze.setAttribute('cx', -4); haze.setAttribute('cy', f1(my0 - mh * .7)); haze.setAttribute('rx', f1(mw * .7)); haze.setAttribute('ry', f1(mh * .45)); haze.setAttribute('opacity', f1(.22 * pm));
    pers.forEach((q, i) => { const px = -4 + q.u * mw * .8, py = my0 - mh * (.2 + q.v * .9); q.e.setAttribute('x', f1(px)); q.e.setAttribute('y', f1(py)); q.e.setAttribute('transform', `rotate(${f1(q.r)} ${f1(px)} ${f1(py)})`); vis(q.e, clamp(pr * 9 - i)); });
  };
  H.set();
  return H;
}
// huevo entero: con cáscara (marrón) o pelado (blanco brillante)
function huevoEntero(parent, x, y, s = 1, rot = 0) {
  const g = G(parent); tr(g, x, y, s, rot);
  const sh = mk('ellipse', { cx: 4, cy: 62, rx: 40, ry: 10, fill: 'rgba(0,0,0,.25)' }, g);
  const peeled = mk('path', { d: 'M0,-64 C30,-64 46,-24 46,8 C46,40 26,62 0,62 C-26,62 -46,40 -46,8 C-46,-24 -30,-64 0,-64Z', fill: 'url(#hPeeled)', stroke: '#B9C4CC', 'stroke-width': 2 }, g);
  const shell = mk('path', { d: 'M0,-64 C30,-64 46,-24 46,8 C46,40 26,62 0,62 C-26,62 -46,40 -46,8 C-46,-24 -30,-64 0,-64Z', fill: 'url(#hShell)', stroke: '#9C7146', 'stroke-width': 2 }, g);
  const hi = mk('ellipse', { cx: -16, cy: -28, rx: 10, ry: 18, fill: '#fff', opacity: .55, transform: 'rotate(18 -16 -28)' }, g);
  return { g, sh, shell, peeled, hi };
}
const estrella = 'M0,-22 L5,-5 L22,0 L5,5 L0,22 L-5,5 L-22,0 L-5,-5Z';
// temporizador redondo con cifra en Inter 800 (unidad debajo)
const timer = (parent, x, y, r, unit) => {
  const g = G(parent, { transform: `translate(${x},${y})` }), C = 2 * Math.PI * r;
  g.innerHTML = `<circle r="${r}" fill="rgba(7,19,26,.92)" stroke="rgba(255,248,236,.22)" stroke-width="14"/><circle class="arc" r="${r}" fill="none" stroke="#FFC93C" stroke-width="14" stroke-linecap="round" transform="rotate(-90)" stroke-dasharray="${f1(C)}" stroke-dashoffset="${f1(C)}"/><text class="num" x="0" y="${f1(r * .2)}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="${f1(r * .86)}" letter-spacing="-3" fill="${K.cream}">0</text><text x="0" y="${f1(r * .62)}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="${f1(r * .32)}" fill="#FFC93C">${unit}</text>`;
  const arc = g.querySelector('.arc'), num = g.querySelector('.num');
  return { g, arc, set: (k, max, col) => { arc.setAttribute('stroke-dashoffset', f1(C * (1 - clamp(k)))); if (col) arc.setAttribute('stroke', col); num.textContent = String(Math.floor(k * max + 1e-6)); } };
};
const cuchara = parent => {
  const g = G(parent);
  g.innerHTML = `<path d="M10,-10 L170,-200" stroke="#5f666d" stroke-width="20" stroke-linecap="round"/><path d="M10,-10 L170,-200" stroke="url(#hSteel)" stroke-width="14" stroke-linecap="round"/><ellipse cx="0" cy="0" rx="44" ry="26" fill="url(#hSteel)" stroke="#6d747b" stroke-width="3" transform="rotate(-50)"/><ellipse class="load" cx="-2" cy="-4" rx="32" ry="17" fill="${K.fill}" transform="rotate(-50)" opacity="0"/>`;
  return { g, load: g.querySelector('.load') };
};
const tenedor = parent => {
  const g = G(parent);
  g.innerHTML = `<path d="M0,0 L190,-230" stroke="#5f666d" stroke-width="20" stroke-linecap="round"/><path d="M0,0 L190,-230" stroke="url(#hSteel)" stroke-width="14" stroke-linecap="round"/>${[-20, -7, 6, 19].map(dx => `<path d="M${dx},4 L${dx - 34},52" stroke="#d5dadf" stroke-width="7" stroke-linecap="round"/>`).join('')}`;
  return { g };
};

// ---- FUENTE con seis medios huevos rellenos (gancho y cierre) ----
ILL.fuente = (box, o) => {
  const m = o.mode, hook = m === 'hook', svg = page(box, DEFS);
  const cx = 540, cy = hook ? 1050 : 1110, RX = hook ? 480 : 455, RY = hook ? 240 : 205;
  const root = G(svg), zoom = G(root);
  // fuente de cerámica verde salvia: sombra, pared, borde, fondo
  mk('ellipse', { cx, cy: cy + 66, rx: RX + 16, ry: RY * .5, fill: 'rgba(0,0,0,.45)' }, zoom);
  mk('path', { d: `M${cx - RX},${cy} A${RX},${RY} 0 0 0 ${cx + RX},${cy} L${cx + RX - 16},${cy + 40} A${RX - 16},${RY - 6} 0 0 1 ${cx - RX + 16},${cy + 40}Z`, fill: K.plateDark }, zoom);
  mk('ellipse', { cx, cy, rx: RX, ry: RY, fill: K.plateRim, stroke: '#4E7766', 'stroke-width': 4 }, zoom);
  mk('ellipse', { cx, cy: cy + 8, rx: RX - 46, ry: RY - 38, fill: 'url(#hPlate)' }, zoom);
  mk('path', { d: `M${cx - RX + 40},${cy - 60} A${RX - 30},${RY - 24} 0 0 1 ${cx - 120},${cy - RY + 14}`, fill: 'none', stroke: '#fff', 'stroke-width': 8, 'stroke-linecap': 'round', opacity: .45 }, zoom);
  // seis medios huevos en dos filas (atrás pequeños, delante más grandes)
  const eggs = [];
  const back = [[-290, -95, .98, -6], [-10, -118, .98, 4], [270, -95, .98, -4]];
  const front = hook ? [[-275, 50, 1.25, 5], [275, 52, 1.25, -5]] : [[-300, 55, 1.15, 5], [0, 70, 1.25, -2], [300, 55, 1.15, -5]];
  [...back, ...front].forEach(([dx, dy, s, r]) => { const h = huevo(zoom, cx + dx, cy + dy, s, r); h.set({ yolk: 0, fill: 1, mayo: 1, pim: 1 }); eggs.push(h); });
  eggs.forEach((h, i) => { if (i % 2) h.set({ yolk: 0, fill: 1, mayo: 1, pim: .5, per: 1 }); });
  // perejil suelto sobre la fuente
  const sprig = G(zoom);
  [[-410, 20], [400, 30], [-130, 150], [150, 160]].forEach(([dx, dy]) => { for (let k = 0; k < 4; k++) mk('ellipse', { cx: f1(cx + dx + (k - 1.5) * 14), cy: f1(cy + dy + Math.sin(k) * 8), rx: 12, ry: 7, fill: k % 2 ? K.leaf : K.leafDark, transform: `rotate(${k * 40 - 30} ${f1(cx + dx + (k - 1.5) * 14)} ${f1(cy + dy)})` }, sprig); });
  // gancho: delante, medio huevo con la yema amarilla a la vista y el protagonista relleno, grandes
  let heroY = null, heroF = null, dust = [];
  if (hook) {
    heroY = huevo(zoom, cx - 160, cy + 175, 1.75, 6); heroY.set({ yolk: 1 });
    heroF = huevo(zoom, cx + 150, cy + 150, 2.15, -6); heroF.set({ yolk: 0, fill: 1, mayo: 1, pim: .25, per: .4 });
    // pimentón que cae entre 1 y 2 s (siempre por debajo de y = 820, lejos del título)
    dust = [...Array(26)].map(() => ({ c: mk('circle', { r: f1(3 + rnd() * 3), fill: rnd() < .5 ? K.pim : K.pim2 }, root), x: cx + 150 + (rnd() - .5) * 150, d: rnd() * .5 }));
  }
  const spk = [[150, cy - 230], [935, cy - 240], [960, cy + 90], [120, cy + 120]].map(([x, y], i) => ({ g: mk('path', { d: estrella, fill: '#FFF1C9' }, G(root)), x, y, i }));

  return (lt, D, t) => {
    if (hook) {
      root.setAttribute('opacity', 1);
      zoom.setAttribute('transform', `translate(${cx},${cy}) scale(${f1(lerp(0.94, 1.03, eInOut(p(lt, 0, 2.6))) * 1000) / 1000}) translate(${-cx},${-cy})`);
      // 0–1 s: el relleno sube y gira hacia la cámara; la yema entra desde la izquierda
      const up = eInOut(p(lt, 0, 1.0)), turn = eInOut(p(lt, 1.0, 1.0));
      tr(heroF.g, cx + 150 + 40 * turn, cy + 150 - 70 * up + 25 * turn + Math.sin(t * 2.4) * 4, 2.15 + .2 * up + .1 * turn, lerp(-6, 4, up) - 14 * turn);
      tr(heroY.g, lerp(cx - 230, cx - 175, up) - 30 * turn, cy + 180 - 20 * up - 40 * turn, 1.75 + .1 * up + .12 * turn, lerp(12, 4, up) - 10 * turn);
      // 1–2 s: lluvia de pimentón sobre la mayonesa
      const sp = p(lt, 0.95, 1.0);
      heroF.set({ yolk: 0, fill: 1, mayo: 1, pim: .25 + .75 * eOut(sp), per: .4 });
      const fy0 = cy + 150 - 70 * up - 210;
      dust.forEach(d => { const k = clamp((sp - d.d) / .5); d.c.setAttribute('cx', f1(d.x)); d.c.setAttribute('cy', f1(Math.max(830, fy0 - 120 + k * 150))); vis(d.c, k > 0 && k < 1 ? 1 : 0); });
    } else {
      appear(root, lt);
      zoom.setAttribute('transform', `translate(${cx},${cy}) scale(${f1(lerp(1, 1.03, p(lt, 0, D)) * 1000) / 1000}) translate(${-cx},${-cy})`);
      eggs.forEach((h, i) => { const k = eBack(p(lt, .1 + i * .08, .35)); tr(h.g, h.x, h.y - (1 - k) * 40, h.s, h.rot); vis(h.g, k > 0 ? 1 : 0); });
    }
    spk.forEach(s => { const k = (Math.sin(t * 2.2 + s.i * 1.7) + 1) / 2; s.g.setAttribute('transform', `translate(${s.x},${s.y}) scale(${f1(.4 + k * .8)})`); s.g.setAttribute('opacity', f1(.25 + .6 * k)); });
  };
};

// ---- EL ERROR: a la izquierda, bien cocido (yema amarilla); a la derecha, cocido de más (yema apagada con cerco gris verdoso) ----
ILL.error = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const L = huevo(root, 290, 1020, 2.0, 3), Rr = huevo(root, 800, 1020, 2.0, -3);
  // azufre (de la clara) que viaja hacia la yema del huevo de la derecha
  const parts = [...Array(14)].map((_, i) => ({ c: mk('circle', { r: 7, fill: '#E9E27A', stroke: '#8a8a2a', 'stroke-width': 2 }, root), a: i / 14 * 6.283, ph: rnd() }));
  const labels = G(root);
  const lab = (x, txt, col, ok) => {
    const g = G(labels);
    g.innerHTML = `<circle cx="${x - 120}" cy="1292" r="30" fill="${col}"/>` + (ok ? `<path d="M${x - 134},1292 L${x - 124},1304 L${x - 104},1278" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>` : `<path d="M${x - 132},1280 L${x - 108},1304 M${x - 108},1280 L${x - 132},1304" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`) + `<text x="${x - 76}" y="1308" font-family="Inter" font-weight="800" font-size="46" fill="${K.cream}">${txt}</text>`;
    return g;
  };
  const okL = lab(290, 'en su punto', '#3E9A4A', true), koR = lab(800, 'de más', '#C8321E', false);
  // flecha que señala el cerco (fuera del texto: entre el rótulo de arriba y el huevo)
  const arrow = G(root);
  arrow.innerHTML = `<path d="M905,760 C915,820 895,870 860,905" fill="none" stroke="#FFC93C" stroke-width="10" stroke-linecap="round"/><path d="M842,880 L856,912 L890,900" fill="none" stroke="#FFC93C" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`;
  return (lt, D, t) => {
    appear(root, lt);
    L.set({ yolk: 1, green: 0 });
    // el cerco ya se ve al entrar y se oscurece un poco más con el tiempo
    Rr.set({ yolk: 1, green: .8 + .2 * clamp(lt / (D * .6)) });
    tr(Rr.g, Rr.x, Rr.y + Math.sin(t * 2) * 4, Rr.s, Rr.rot);
    vis(okL, clamp((lt - .2) / .3)); vis(koR, clamp((lt - .35) / .3));
    vis(arrow, clamp((lt - .5) / .3) * (.75 + .25 * Math.sin(t * 5)));
    parts.forEach(q => {
      const ph = ((lt * .55 + q.ph) % 1), rad = lerp(1.0, .52, ph);
      q.c.setAttribute('cx', f1(800 - 8 + Math.cos(q.a) * 99 * 2.0 * rad)); q.c.setAttribute('cy', f1(1020 + 6 + Math.sin(q.a) * 44 * 2.0 * rad));
      vis(q.c, lt > D * .3 ? Math.sin(Math.PI * ph) * clamp((lt - D * .3) / .4) * .9 : 0);
    });
  };
};

// ---- PASO 1: olla con agua hirviendo; los huevos entran con cuchara; temporizador 0 → 10 ----
ILL.olla = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const cx = 470, top = 930, RX = 330, RY = 78, bot = 1330;
  mk('ellipse', { cx, cy: bot + 10, rx: RX + 30, ry: 30, fill: 'rgba(0,0,0,.4)' }, root);
  // asas
  mk('path', { d: `M${cx - RX - 2},${top + 70} q-60,0 -60,40 q0,30 60,30`, fill: 'none', stroke: '#2f353a', 'stroke-width': 22, 'stroke-linecap': 'round' }, root);
  mk('path', { d: `M${cx + RX + 2},${top + 70} q60,0 60,40 q0,30 -60,30`, fill: 'none', stroke: '#2f353a', 'stroke-width': 22, 'stroke-linecap': 'round' }, root);
  // cuerpo
  mk('path', { d: `M${cx - RX},${top} L${cx - RX + 10},${bot - 30} A${RX - 10},${RY * .7} 0 0 0 ${cx + RX - 10},${bot - 30} L${cx + RX},${top}Z`, fill: 'url(#hPot)' }, root);
  // borde y agua
  mk('ellipse', { cx, cy: top, rx: RX, ry: RY, fill: '#2b3136', stroke: '#e6eaee', 'stroke-width': 10 }, root);
  const water = mk('ellipse', { cx, cy: top + 14, rx: RX - 16, ry: RY - 16, fill: 'url(#hWater)' }, root);
  const eggsG = G(root), eggs = [...Array(6)].map((_, i) => {
    const e = huevoEntero(eggsG, cx - 200 + (i % 3) * 200 + (i > 2 ? 50 : 0), top + (i > 2 ? 30 : 6), .8, 70 + i * 13); return { ...e, x: cx - 200 + (i % 3) * 200 + (i > 2 ? 50 : 0) - 20, y: top + (i > 2 ? 30 : 6), r: 70 + i * 13 };
  });
  // capa de agua por encima de los huevos (para que se vean sumergidos)
  const veil = mk('ellipse', { cx, cy: top + 14, rx: RX - 16, ry: RY - 16, fill: '#7CC0D8', opacity: .35 }, root);
  const bub = [...Array(22)].map(() => ({ c: mk('circle', { fill: 'none', stroke: '#E8F7FC', 'stroke-width': 3 }, root), x: cx + (rnd() - .5) * (RX - 60) * 2, y: top + 14 + (rnd() - .5) * (RY - 30) * 2 * .8, ph: rnd(), sp: 1 + rnd() }));
  const steam = G(root), st = [0, 1, 2].map(() => mk('path', { fill: 'none', stroke: '#fff', 'stroke-linecap': 'round', 'stroke-width': 16 }, steam));
  const sp = cuchara(root);
  const tm = timer(root, 905, 800, 92, 'min');
  return (lt, D, t) => {
    appear(root, lt);
    eggs.forEach((e, i) => {
      const k = eOut(p(lt, .15 + i * .22, .35));
      tr(e.g, e.x, lerp(e.y - 170, e.y, k), .8, e.r + Math.sin(t * 3 + i) * 4); vis(e.g, k > 0 ? 1 : 0);
      vis(e.sh, 0); vis(e.peeled, 0);
    });
    // cuchara que baja cada huevo
    const ci = Math.min(5, Math.floor(clamp((lt - .15) / .22) * 6 / 6 * 6)), ck = p(lt, .15, 1.45);
    sp.g.setAttribute('transform', `translate(${f1(eggs[Math.min(5, Math.max(0, Math.floor((lt - .15) / .22)))].x - 10)},${f1(top - 60 + Math.sin(lt * 14) * 20)}) scale(-1,1)`); vis(sp.g, ck > 0 && ck < 1 ? 1 : 0);
    bub.forEach(b => { const ph = (t * b.sp + b.ph) % 1; b.c.setAttribute('cx', f1(b.x)); b.c.setAttribute('cy', f1(b.y)); b.c.setAttribute('r', f1(3 + ph * 9)); b.c.setAttribute('opacity', f1((1 - ph) * .8)); });
    st.forEach((pp, i) => { pp.setAttribute('d', steamD(cx - 160 + i * 160, top - 40, i, t, 130)); pp.setAttribute('opacity', f1(.08 + .05 * Math.sin(t * 1.3 + i))); });
    const k = eInOut(p(lt, D * .3, D * .55));
    tm.set(k, 10);
  };
};

// ---- PASO 2: bol de cristal con agua y hielo; los huevos caen; uno se pela solo ----
ILL.hielo = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const cx = 400, cy = 1110, RX = 300, RY = 86;
  mk('ellipse', { cx, cy: cy + 210, rx: RX - 30, ry: 30, fill: 'rgba(0,0,0,.35)' }, root);
  // bol: parte trasera, agua, hielo, huevos, parte delantera de cristal
  mk('ellipse', { cx, cy, rx: RX, ry: RY, fill: '#9CCFE0', opacity: .35, stroke: '#E4F6FB', 'stroke-width': 6 }, root);
  const inside = G(root);
  mk('path', { d: `M${cx - RX + 18},${cy + 20} A${RX - 18},${RY - 10} 0 0 0 ${cx + RX - 18},${cy + 20} C${cx + RX - 40},${cy + 170} ${cx + 160},${cy + 215} ${cx},${cy + 215} C${cx - 160},${cy + 215} ${cx - RX + 40},${cy + 170} ${cx - RX + 18},${cy + 20}Z`, fill: '#5FA4C2', opacity: .55 }, inside);
  const eggs = [0, 1, 2].map(i => { const e = huevoEntero(inside, cx - 150 + i * 150, cy + 40 + (i % 2) * 30, .95, 80 + i * 20); return { ...e, x: cx - 150 + i * 150, y: cy + 40 + (i % 2) * 30, r: 80 + i * 20 }; });
  const ice = [...Array(7)].map((_, i) => { const x = cx - 250 + i * 80 + (rnd() - .5) * 20, y = cy + (i % 2 ? 10 : -14), g = G(inside); g.innerHTML = `<rect x="-30" y="-30" width="60" height="60" rx="12" fill="#E8F8FD" opacity=".85" stroke="#fff" stroke-width="4"/><path d="M-18,-16 L8,-20" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`; return { g, x, y, r: rnd() * 40 - 20, ph: rnd() * 6 }; });
  mk('ellipse', { cx, cy: cy + 18, rx: RX - 18, ry: RY - 12, fill: '#BEE6F2', opacity: .35 }, root);
  mk('path', { d: `M${cx - RX},${cy} C${cx - RX + 10},${cy + 160} ${cx - 160},${cy + 225} ${cx},${cy + 225} C${cx + 160},${cy + 225} ${cx + RX - 10},${cy + 160} ${cx + RX},${cy}`, fill: 'url(#hGlass)', stroke: '#E4F6FB', 'stroke-width': 6 }, root);
  mk('path', { d: `M${cx - RX + 40},${cy + 40} C${cx - RX + 60},${cy + 130} ${cx - 200},${cy + 180} ${cx - 140},${cy + 195}`, fill: 'none', stroke: '#fff', 'stroke-width': 10, 'stroke-linecap': 'round', opacity: .6 }, root);
  const drops = [...Array(10)].map(() => ({ c: mk('circle', { r: f1(5 + rnd() * 6), fill: '#CFEFFA' }, root), a: -Math.PI * (.15 + rnd() * .7), v: 160 + rnd() * 120 }));
  // a la derecha: un huevo que se pela (la cáscara se suelta en trozos)
  const px = 845, py = 1010;
  const pe = huevoEntero(root, px, py, 1.65, 8);
  vis(pe.shell, 0);
  const shards = [...Array(9)].map((_, i) => { const a = i / 9 * 6.283, x = Math.cos(a) * 52, y = Math.sin(a) * 70 + 4; const g = G(root); g.innerHTML = `<path d="M-22,-18 L18,-24 L26,14 L-8,26 Z" fill="url(#hShell)" stroke="#9C7146" stroke-width="2"/>`; return { g, a, x, y, vx: Math.cos(a) * 45, d: i * .05 }; });
  return (lt, D, t) => {
    appear(root, lt);
    eggs.forEach((e, i) => { const k = eOut(p(lt, .1 + i * .12, .3)); tr(e.g, e.x, lerp(e.y - 240, e.y, k) + Math.sin(t * 2 + i) * 4, .95, e.r); vis(e.g, k > 0 ? 1 : 0); vis(e.peeled, 0); });
    ice.forEach(c => tr(c.g, c.x, c.y + Math.sin(t * 2 + c.ph) * 5, 1, c.r + Math.sin(t + c.ph) * 4));
    const sk = p(lt, .2, .6);
    drops.forEach(d => { d.c.setAttribute('cx', f1(cx + Math.cos(d.a) * d.v * sk * 1.4)); d.c.setAttribute('cy', f1(cy - 20 + Math.sin(d.a) * d.v * sk + sk * sk * 260)); vis(d.c, sk > 0 && sk < 1 ? 1 - sk : 0); });
    // pelado: 45–85 % de la escena
    const pk = p(lt, D * .42, D * .4);
    tr(pe.g, px, py + Math.sin(t * 1.6) * 6, 1.65, 8);
    shards.forEach(s => { const k = clamp((pk - s.d) / .55), e = eOut(k); tr(s.g, px + s.x * 1.65 + s.vx * e * .8, py + (s.y * 1.65) + k * k * 200, 1, k * 90 * (s.vx > 0 ? 1 : -1)); s.g.setAttribute('transform', s.g.getAttribute('transform')); vis(s.g, k < 1 ? 1 - k * k : 0); });
    vis(pe.hi, .55 + .3 * pk);
  };
};

// ---- PASO 3: se parte un huevo, la yema cae al bol; atún de dos latas y tres cucharadas de mayonesa; el tenedor mezcla ----
ILL.bol = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const cx = 470, cy = 1110, RX = 300, RY = 84;
  mk('ellipse', { cx, cy: cy + 220, rx: RX - 20, ry: 30, fill: 'rgba(0,0,0,.4)' }, root);
  mk('ellipse', { cx, cy, rx: RX, ry: RY, fill: '#12324A', stroke: '#7FB3D6', 'stroke-width': 8 }, root);
  const mix = G(root);
  const base = mk('ellipse', { cx, cy: cy + 12, rx: RX - 40, ry: RY - 26, fill: K.fill }, mix);
  const yolks = [...Array(6)].map((_, i) => mk('ellipse', { cx: cx - 170 + i * 68, cy: cy + 8 + (i % 2) * 18, rx: 36, ry: 20, fill: 'url(#hYolk)' }, mix));
  const tuna = [...Array(26)].map(() => { const a = rnd() * 6.283, r = Math.sqrt(rnd()); return mk('rect', { x: f1(cx + Math.cos(a) * r * (RX - 80)), y: f1(cy + 8 + Math.sin(a) * r * (RY - 40)), width: f1(16 + rnd() * 14), height: f1(9 + rnd() * 6), rx: 4, fill: rnd() < .5 ? K.tuna : '#C9A178' }, mix); });
  const mayos = [-110, 0, 110].map((dx, i) => { const g = G(mix); g.innerHTML = `<ellipse cx="${cx + dx}" cy="${cy + 2}" rx="40" ry="20" fill="url(#hMayo)"/><ellipse cx="${cx + dx - 12}" cy="${cy - 6}" rx="12" ry="5" fill="#fff"/>`; return g; });
  const swirl = [0, 1, 2].map(() => mk('path', { fill: 'none', stroke: '#D9A644', 'stroke-width': 6, 'stroke-linecap': 'round' }, mix));
  mk('path', { d: `M${cx - RX},${cy} C${cx - RX + 10},${cy + 160} ${cx - 160},${cy + 215} ${cx},${cy + 215} C${cx + 160},${cy + 215} ${cx + RX - 10},${cy + 160} ${cx + RX},${cy} A${RX},${RY} 0 0 1 ${cx - RX},${cy}Z`, fill: 'url(#hBowl)', stroke: '#7FB3D6', 'stroke-width': 4 }, root);
  mk('path', { d: `M${cx - RX + 36},${cy + 40} C${cx - RX + 56},${cy + 120} ${cx - 210},${cy + 170} ${cx - 150},${cy + 185}`, fill: 'none', stroke: '#fff', 'stroke-width': 9, 'stroke-linecap': 'round', opacity: .35 }, root);
  // dos latas de atún (abiertas) a la derecha, y la cuchara de mayonesa
  const tins = [0, 1].map(i => { const g = G(root); g.innerHTML = `<rect x="-70" y="-26" width="140" height="52" rx="10" fill="url(#hTin)"/><ellipse cx="0" cy="-26" rx="70" ry="22" fill="#d9dee3" stroke="#8b939b" stroke-width="4"/><ellipse cx="0" cy="-24" rx="58" ry="16" fill="${K.tuna}"/><rect x="-70" y="-6" width="140" height="22" fill="#D8412F"/>`; return { g, x: 880, y: 860 + i * 150 }; });
  const fork = tenedor(root);
  const sp = cuchara(root);
  return (lt, D, t) => {
    appear(root, lt);
    const yk = clamp(p(lt, .1, .5));
    yolks.forEach((y, i) => vis(y, clamp(yk * 6 - i)));
    const tk = p(lt, D * .22, D * .25);
    tuna.forEach((e, i) => vis(e, clamp(tk * 26 - i)));
    tins.forEach((tn, i) => { const k = clamp(tk * 2 - i); tr(tn.g, tn.x - 60 * Math.sin(Math.PI * k), tn.y, 1, -35 * Math.sin(Math.PI * k)); vis(tn.g, 1 - clamp((lt - D * .52) / .3)); });
    const mk3 = p(lt, D * .45, D * .24);
    mayos.forEach((g, i) => vis(g, clamp(mk3 * 3 - i) * (1 - clamp((lt - D * .78) / .4))));
    tr(sp.g, cx - 110 + Math.min(2, Math.floor(mk3 * 3)) * 110 + 20, cy - 110 + Math.sin(lt * 10) * 10, 1, 0); vis(sp.g, mk3 > 0 && mk3 < 1 ? 1 : 0); vis(sp.load, 1);
    // mezcla con el tenedor: todo se vuelve una crema
    const xk = eInOut(p(lt, D * .68, D * .26));
    yolks.forEach(y => y.setAttribute('opacity', f1(clamp(yk * 6) * (1 - xk))));
    tuna.forEach((e, i) => e.setAttribute('opacity', f1(clamp(tk * 26 - i) * (1 - xk * .55))));
    base.setAttribute('fill', hexMix('#E9C47A', K.fill, xk));
    swirl.forEach((sw, i) => { const r = 60 + i * 60, a0 = t * 2 + i; sw.setAttribute('d', `M${f1(cx + Math.cos(a0) * r)},${f1(cy + 12 + Math.sin(a0) * r * .3)} A${r},${f1(r * .3)} 0 0 1 ${f1(cx + Math.cos(a0 + 2) * r)},${f1(cy + 12 + Math.sin(a0 + 2) * r * .3)}`); vis(sw, xk * .7); });
    const fa = lt * 5;
    tr(fork.g, cx + Math.cos(fa) * 120, cy - 30 + Math.sin(fa) * 26, 1, 0); vis(fork.g, xk > 0 ? clamp(xk * 4) : 0);
  };
};

// ---- PASO 4: tres claras vacías; la cuchara las rellena; mayonesa por encima; pimentón o perejil ----
ILL.rellena = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const xs = [205, 540, 875], yy = 1140;
  mk('ellipse', { cx: 540, cy: yy + 80, rx: 500, ry: 70, fill: 'rgba(0,0,0,.25)' }, root);
  const eggs = xs.map((x, i) => huevo(root, x, yy + (i === 1 ? 20 : 0), 1.45, i === 1 ? 0 : (i ? -4 : 4)));
  const sp = cuchara(root);
  const dust = [...Array(30)].map((_, i) => ({ c: mk(i % 3 === 1 ? 'rect' : 'circle', i % 3 === 1 ? { width: 9, height: 6, rx: 2, fill: K.leaf } : { r: f1(3 + rnd() * 2), fill: rnd() < .5 ? K.pim : K.pim2 }, root), e: i % 3, x: (rnd() - .5) * 110, d: rnd() * .4 }));
  return (lt, D, t) => {
    appear(root, lt);
    const sp0 = .25, span = D * .5;
    let cur = -1;
    eggs.forEach((h, i) => {
      const fk = eOut(p(lt, sp0 + i * span / 3, span / 3 * .9));
      const mk1 = eOut(p(lt, D * .62 + i * .25, .5));
      const top = eOut(p(lt, D * .78 + i * .2, .6));
      h.set({ yolk: 0, fill: fk, mayo: mk1, pim: i === 1 ? 0 : top, per: i === 1 ? top : 0 });
      if (lt >= sp0 + i * span / 3) cur = i;
    });
    const fillPhase = lt < sp0 + span;
    const ci = Math.max(0, cur);
    tr(sp.g, xs[ci] + 20, yy - 130 + (fillPhase ? Math.abs(Math.sin(lt * 6)) * -30 : 0), 1, -40);
    vis(sp.g, lt > sp0 - .1 && fillPhase ? 1 : 0); vis(sp.load, 1);
    dust.forEach(d => { const i = d.e, k = clamp((p(lt, D * .78 + i * .2, .6) - d.d) / .5); d.c.setAttribute(d.c.tagName === 'rect' ? 'x' : 'cx', f1(xs[i] + d.x * .6)); d.c.setAttribute(d.c.tagName === 'rect' ? 'y' : 'cy', f1(Math.max(840, yy - 230 + k * 130))); vis(d.c, k > 0 && k < 1 ? 1 : 0); });
  };
};
