// Día 7 · Salmón marinado casero — estilo "D7" (nórdico de lino) con ilustraciones propias.
// Se ejecuta dentro de engine.html con sus helpers (mk, div, pop, p, lerp, eBack, eOut, eInOut, rnd, hexMix, clamp, NS, ILL, uid…)

const SAL0 = '#FDB596', SAL1 = '#F28A64', CUR0 = '#F47A4A', CUR1 = '#CF4B24';
const INK = '#173A3A', DILL = '#4E8B3A', CRUDO = '#FFFDF9';
const FIL = 'M18,70 C110,14 400,0 548,44 C596,58 612,92 594,122 C548,176 320,226 100,210 C34,204 2,160 6,118 C8,96 10,80 18,70Z'; // 0..610 × 0..226
const SL = 'M0,0 C34,-36 160,-42 222,-8 C230,-2 230,4 222,8 C160,34 40,32 0,0Z';

function svgEl(box, vb, style) {
  const s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', vb); s.setAttribute('class', 'a');
  s.style.cssText = style + ';overflow:visible'; box.appendChild(s); return s;
}
function txt(parent, x, y, str, attrs = {}) {
  const t = mk('text', { x, y, 'text-anchor': 'middle', ...attrs }, parent); t.textContent = str; return t;
}
// lomo de salmón visto desde arriba (k: 0 crudo → 1 curado)
function fillet(parent, { x = 0, y = 0, s = 1, rot = 0, k = 0, skin = false } = {}) {
  const id = ++uid, g = mk('g', { transform: `translate(${x},${y}) rotate(${rot}) scale(${s})` }, parent);
  const defs = mk('defs', {}, g);
  const lg = mk('linearGradient', { id: 'fg' + id, x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
  const s0 = mk('stop', { offset: 0, 'stop-color': SAL0 }, lg), s1 = mk('stop', { offset: 1, 'stop-color': SAL1 }, lg);
  const cp = mk('clipPath', { id: 'fc' + id }, defs); mk('path', { d: FIL }, cp);
  if (skin) mk('path', { d: FIL, fill: '#8E9AA0', transform: 'translate(0,10)' }, g);
  mk('path', { d: FIL, fill: `url(#fg${id})` }, g);
  const cg = mk('g', { 'clip-path': `url(#fc${id})` }, g);
  mk('path', { d: 'M0,170 C150,215 380,200 620,110 L620,240 L0,240Z', fill: 'rgba(255,225,205,.45)' }, cg);
  for (let i = 0; i < 11; i++) { const xx = 40 + i * 52; mk('path', { d: `M${xx},-5 Q${xx - 34},110 ${xx + 6},235`, fill: 'none', stroke: 'rgba(255,242,232,.8)', 'stroke-width': 6 + (i % 3) }, cg) }
  const gl = mk('path', { d: 'M90,60 C220,30 380,28 500,52', fill: 'none', stroke: '#fff', 'stroke-width': 10, 'stroke-linecap': 'round', opacity: .3 }, cg);
  mk('path', { d: FIL, fill: 'none', stroke: 'rgba(160,60,30,.35)', 'stroke-width': 3 }, g);
  const set = k => { s0.setAttribute('stop-color', hexMix(SAL0, CUR0, k)); s1.setAttribute('stop-color', hexMix(SAL1, CUR1, k)); gl.setAttribute('opacity', .22 + .38 * k) };
  set(k); return { g, set, cg };
}
// loncha fina
function slice(parent, x, y, rot, s = 1) {
  const id = ++uid, g = mk('g', { transform: `translate(${x},${y}) rotate(${rot}) scale(${s})` }, parent);
  const defs = mk('defs', {}, g);
  const lg = mk('linearGradient', { id: 'sg' + id, x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
  mk('stop', { offset: 0, 'stop-color': '#F98F5E' }, lg); mk('stop', { offset: 1, 'stop-color': CUR1 }, lg);
  const cp = mk('clipPath', { id: 'sc' + id }, defs); mk('path', { d: SL }, cp);
  mk('path', { d: SL, fill: `url(#sg${id})`, opacity: .96 }, g);
  const cg = mk('g', { 'clip-path': `url(#sc${id})` }, g);
  for (let i = 0; i < 6; i++) { const xx = 20 + i * 38; mk('path', { d: `M${xx},-45 Q${xx - 16},0 ${xx + 4},40`, fill: 'none', stroke: 'rgba(255,240,228,.75)', 'stroke-width': 4 }, cg) }
  mk('path', { d: 'M30,-14 C80,-30 150,-30 200,-10', fill: 'none', stroke: '#fff', 'stroke-width': 5, 'stroke-linecap': 'round', opacity: .45 }, cg);
  mk('path', { d: SL, fill: 'none', stroke: 'rgba(150,50,25,.35)', 'stroke-width': 2.5 }, g);
  return g;
}
function dill(parent, x, y, rot, s = 1, col = DILL) {
  const g = mk('g', { transform: `translate(${x},${y}) rotate(${rot}) scale(${s})`, stroke: col, 'stroke-linecap': 'round', fill: 'none' }, parent);
  mk('path', { d: 'M0,0 Q14,-70 4,-150', 'stroke-width': 4 }, g);
  for (let i = 1; i <= 6; i++) {
    const yy = -i * 22, xx = Math.sin(i * .6) * 8, L = 36 - i * 3;
    for (const sg of [-1, 1]) {
      mk('path', { d: `M${xx},${yy} L${xx + sg * L},${yy - L * .6}`, 'stroke-width': 2.5 }, g);
      for (let j = 1; j <= 3; j++) {
        const px = xx + sg * L * j / 4, py = yy - L * .6 * j / 4;
        mk('path', { d: `M${px},${py} l${sg * 8},-10 M${px},${py} l${sg * 10},2`, 'stroke-width': 1.8 }, g);
      }
    }
  }
  return g;
}
function lemon(parent, x, y, rot, s = 1) {
  const g = mk('g', { transform: `translate(${x},${y}) rotate(${rot}) scale(${s})` }, parent);
  mk('path', { d: 'M-62,0 A62,62 0 0 0 62,0 Z', fill: '#F7D54A', stroke: '#DDB21F', 'stroke-width': 6 }, g);
  mk('path', { d: 'M-50,3 A50,50 0 0 0 50,3 Z', fill: '#FCEB8E' }, g);
  for (let a = 20; a < 180; a += 32) mk('line', { x1: 0, y1: 4, x2: Math.cos(a * Math.PI / 180) * 46, y2: 4 + Math.sin(a * Math.PI / 180) * 46, stroke: '#F3D45C', 'stroke-width': 4 }, g);
  return g;
}
function wood(parent, x, y, w, h, rx = 50) {
  const id = ++uid, defs = mk('defs', {}, parent);
  const lg = mk('linearGradient', { id: 'wd' + id, x1: 0, y1: 0, x2: 1, y2: 1 }, defs);
  mk('stop', { offset: 0, 'stop-color': '#E2C094' }, lg); mk('stop', { offset: 1, 'stop-color': '#C99A66' }, lg);
  mk('rect', { x, y: y + 14, width: w, height: h, rx, fill: '#A87A4A' }, parent);
  const r = mk('rect', { x, y, width: w, height: h, rx, fill: `url(#wd${id})` }, parent);
  for (let i = 0; i < 9; i++) { const yy = y + 30 + i * (h - 60) / 8; mk('path', { d: `M${x + 40},${yy} C${x + w * .3},${yy - 10} ${x + w * .6},${yy + 12} ${x + w - 40},${yy}`, fill: 'none', stroke: 'rgba(150,100,55,.25)', 'stroke-width': 3 }, parent) }
  return r;
}
function dish(parent, x, y, w, h) {
  mk('rect', { x: x - 6, y: y + 18, width: w + 12, height: h, rx: 52, fill: 'rgba(23,58,58,.10)' }, parent);
  mk('rect', { x, y, width: w, height: h, rx: 50, fill: 'rgba(214,232,239,.95)', stroke: '#B4C9D2', 'stroke-width': 6 }, parent);
  mk('rect', { x: x + 30, y: y + 30, width: w - 60, height: h - 60, rx: 36, fill: '#F3F8FA' }, parent);
}
const inOval = (cx, cy, rx, ry) => { const a = rnd() * 6.283, r = Math.sqrt(rnd()); return [cx + Math.cos(a) * r * rx, cy + Math.sin(a) * r * ry] };

// ---------- fondo: cristales de sal que caen despacio + eneldo en las esquinas ----------
const deco = document.getElementById('deco');
const crystals = [...Array(24)].map(() => {
  const s = 6 + rnd() * 12;
  return { d: div('salt', null, `width:${s}px;height:${s * .8}px`, deco), x: rnd() * 1080, y: rnd() * 1920, v: 14 + rnd() * 26, r: rnd() * 360, vr: (rnd() - .5) * 40, ph: rnd() * 6 };
});
const cornerDill = [[60, 1900, 20, 1.6], [1010, 1920, -25, 1.8], [1060, 150, -140, 1.3], [20, 120, 150, 1.2]].map(([x, y, r, s]) => {
  const sv = svgEl(deco, '-120 -260 240 280', `left:${x - 120}px;top:${y - 260}px;width:240px;height:280px;opacity:.55`);
  const g = mk('g', {}, sv); dill(g, 0, 0, 0, s, '#7FA86A'); return { g, r, ph: rnd() * 6 };
});
window.ON_RENDER = t => {
  for (const c of crystals) {
    const y = ((c.y + t * c.v) % 2000 + 2000) % 2000 - 40;
    c.d.style.transform = `translate(${c.x + Math.sin(t * .7 + c.ph) * 16}px,${y}px) rotate(${c.r + t * c.vr}deg)`;
    c.d.style.opacity = .55;
  }
  cornerDill.forEach(d => d.g.setAttribute('transform', `rotate(${d.r + Math.sin(t * 1.1 + d.ph) * 4})`));
};

// ---------- GANCHO: tabla con lomo curado y lonchas en abanico (visible en t=0) ----------
ILL.hero = (box, o) => {
  const T = o.top ?? 650;
  const sv = svgEl(box, '0 0 960 700', `left:60px;top:${T}px;width:960px;height:700px`);
  mk('ellipse', { cx: 480, cy: 640, rx: 440, ry: 38, fill: 'rgba(23,58,58,.12)' }, sv);
  const bd = mk('g', { transform: 'rotate(-2 480 380)' }, sv);
  wood(bd, 40, 150, 880, 460, 56);
  fillet(bd, { x: 90, y: 190, s: .88, rot: -3, k: 1 });
  dill(bd, 110, 560, -70, .9); dill(bd, 70, 330, -15, .7);
  lemon(bd, 780, 300, 18, 1.05);
  for (let i = 0; i < 12; i++) mk('circle', { cx: 690 + rnd() * 190, cy: 380 + rnd() * 70, r: 5 + rnd() * 3, fill: '#2F2A26' }, bd);
  const sl = mk('g', {}, bd);
  for (let i = 0; i < 7; i++) slice(sl, 410, 572, -52 + i * 9, 1.08);
  dill(bd, 690, 250, 40, .75);
  const st = mk('g', {}, sv);
  mk('circle', { cx: 0, cy: 0, r: 94, fill: CRUDO, stroke: '#E2603A', 'stroke-width': 6 }, st);
  mk('circle', { cx: 0, cy: 0, r: 80, fill: 'none', stroke: '#E2603A', 'stroke-width': 2.5, 'stroke-dasharray': '6 7' }, st);
  txt(st, 0, -36, 'el truco', { 'font-family': 'Caveat', 'font-weight': 700, 'font-size': 32, fill: '#E2603A' });
  txt(st, 0, 26, '1 : 1', { 'font-family': 'Fraunces', 'font-weight': 600, 'font-size': 62, fill: INK });
  txt(st, 0, 62, 'sal · azúcar', { 'font-family': 'Caveat', 'font-weight': 700, 'font-size': 32, fill: '#3E6B4F' });
  return (lt, D, t) => {
    const k = eOut(p(lt, 0, .5));
    sv.style.opacity = 1; sv.style.transform = `scale(${lerp(1.04, 1, k)})`;
    sl.setAttribute('transform', `translate(0,${Math.sin(t * 1.6) * 3})`);
    st.setAttribute('transform', `translate(835,105) rotate(${-10 + Math.sin(t * 1.4) * 3})`);
  };
};

// ---------- ¿Por qué casero? barras de €/kg ----------
ILL.price = (box, o) => {
  const sv = svgEl(box, '0 0 900 660', `left:90px;top:${o.top ?? 700}px;width:900px;height:660px`);
  const B = 560, h1 = 180, h2 = 180 * 2.2;
  txt(sv, 110, 110, '€ / kg', { 'font-family': 'Caveat', 'font-weight': 700, 'font-size': 48, fill: '#3E6B4F' });
  const guides = mk('g', { opacity: 0 }, sv);
  [[B - h1, '×1'], [B - 2 * h1, '×2']].forEach(([y, l]) => {
    mk('line', { x1: 130, y1: y, x2: 790, y2: y, stroke: 'rgba(23,58,58,.35)', 'stroke-width': 3, 'stroke-dasharray': '12 10' }, guides);
    txt(guides, 830, y + 14, l, { 'font-family': 'Caveat', 'font-weight': 700, 'font-size': 44, fill: INK });
  });
  const ra = mk('rect', { x: 180, width: 220, rx: 16, fill: '#A9B9BC' }, sv);
  const rb = mk('rect', { x: 500, width: 220, rx: 16, fill: '#E2603A' }, sv);
  mk('line', { x1: 110, y1: B, x2: 810, y2: B, stroke: INK, 'stroke-width': 5, 'stroke-linecap': 'round' }, sv);
  // sobre (paquete con ventana)
  const pk = mk('g', {}, sv);
  mk('rect', { x: -78, y: -118, width: 156, height: 112, rx: 14, fill: '#E3EBED', stroke: '#9FB1B3', 'stroke-width': 4 }, pk);
  mk('rect', { x: -60, y: -100, width: 120, height: 60, rx: 8, fill: '#F47A4A' }, pk);
  for (let i = 0; i < 5; i++) mk('path', { d: `M${-48 + i * 24},-100 q-8,30 2,60`, stroke: 'rgba(255,240,228,.8)', 'stroke-width': 4, fill: 'none' }, pk);
  mk('rect', { x: -40, y: -32, width: 80, height: 12, rx: 6, fill: '#9FB1B3' }, pk);
  const fk = mk('g', {}, sv); fillet(fk, { x: -110, y: -96, s: .36, k: 1 });
  txt(sv, 290, 625, 'en sobre', { 'font-family': 'Caveat', 'font-weight': 700, 'font-size': 58, fill: INK });
  txt(sv, 610, 625, 'casero', { 'font-family': 'Caveat', 'font-weight': 700, 'font-size': 58, fill: '#C9502C' });
  return (lt, D, t) => {
    sv.style.opacity = clamp(p(lt, 0, .3));
    guides.setAttribute('opacity', clamp(p(lt, .4, .4)));
    const hb = h1 * eOut(p(lt, .3, .8)), ha = h2 * eOut(p(lt, D * .2, 1.4));
    rb.setAttribute('y', B - hb); rb.setAttribute('height', hb);
    ra.setAttribute('y', B - ha); ra.setAttribute('height', ha);
    fk.setAttribute('transform', `translate(610,${B - hb - 8})`); fk.setAttribute('opacity', clamp(p(lt, .5, .3)));
    pk.setAttribute('transform', `translate(290,${B - ha - 6}) rotate(${Math.sin(t * 2) * 2})`); pk.setAttribute('opacity', clamp(p(lt, D * .2 + .2, .3)));
  };
};

// ---------- Anisakis: congelador −20 °C y calendario de 5 días ----------
ILL.freezer = (box, o) => {
  const sv = svgEl(box, '0 0 900 680', `left:90px;top:${o.top ?? 700}px;width:900px;height:680px`);
  mk('ellipse', { cx: 350, cy: 650, rx: 260, ry: 22, fill: 'rgba(23,58,58,.12)' }, sv);
  mk('rect', { x: 150, y: 20, width: 400, height: 620, rx: 34, fill: '#F7FAFB', stroke: '#BFD0D7', 'stroke-width': 5 }, sv);
  mk('path', { d: 'M150,130 V54 Q150,20 184,20 H516 Q550,20 550,54 V130 Z', fill: '#E3ECF0' }, sv);
  mk('rect', { x: 300, y: 44, width: 220, height: 66, rx: 12, fill: INK }, sv);
  const tt = txt(sv, 410, 92, '4 °C', { 'font-family': 'Inter', 'font-weight': 800, 'font-size': 42, fill: '#9FE3FF' });
  txt(sv, 228, 92, '★★★', { 'font-size': 36, fill: '#E2603A', 'font-family': 'Inter', 'font-weight': 800 });
  mk('line', { x1: 150, y1: 132, x2: 550, y2: 132, stroke: '#BFD0D7', 'stroke-width': 4 }, sv);
  mk('rect', { x: 505, y: 190, width: 16, height: 190, rx: 8, fill: '#BFD0D7' }, sv);
  mk('rect', { x: 195, y: 180, width: 285, height: 400, rx: 22, fill: '#D8E9F0' }, sv);
  const fz = mk('g', {}, sv); fillet(fz, { x: 290, y: 545, s: .54, rot: -90 });
  const frost = mk('rect', { x: 195, y: 180, width: 285, height: 400, rx: 22, fill: '#fff', opacity: 0 }, sv);
  const flakes = [...Array(16)].map(() => { const [x, y] = [210 + rnd() * 255, 195 + rnd() * 370]; return { e: txt(sv, x, y, '✻', { 'font-size': 18 + rnd() * 22, fill: '#9CCBE0', opacity: 0 }), d: rnd() } });
  // calendario
  const cal = mk('g', {}, sv);
  mk('rect', { x: 0, y: 0, width: 250, height: 300, rx: 22, fill: CRUDO, stroke: '#E4D6C1', 'stroke-width': 4 }, cal);
  mk('path', { d: 'M0,70 V22 Q0,0 22,0 H228 Q250,0 250,22 V70 Z', fill: '#E2603A' }, cal);
  txt(cal, 125, 48, 'DÍA', { 'font-family': 'Inter', 'font-weight': 800, 'font-size': 30, fill: '#fff', 'letter-spacing': 4 });
  [70, 180].forEach(x => mk('rect', { x, y: -16, width: 14, height: 36, rx: 7, fill: INK }, cal));
  const num = txt(cal, 125, 220, '1', { 'font-family': 'Fraunces', 'font-weight': 600, 'font-size': 140, fill: INK });
  const dots = [...Array(5)].map((_, i) => mk('circle', { cx: 45 + i * 40, cy: 265, r: 11, fill: '#E4D6C1' }, cal));
  const note = txt(sv, 735, 530, 'mínimo 5 días', { 'font-family': 'Caveat', 'font-weight': 700, 'font-size': 50, fill: '#C9502C', opacity: 0 });
  return (lt, D, t) => {
    const e = eBack(p(lt, 0, .6)); sv.style.opacity = clamp(p(lt, 0, .3)); sv.style.transform = `translateY(${(1 - e) * 90}px)`;
    const k1 = eInOut(p(lt, D * .06, D * .26)), tc = Math.round(lerp(4, -20, k1));
    tt.textContent = (tc < 0 ? '−' : '') + Math.abs(tc) + ' °C';
    frost.setAttribute('opacity', .5 * k1);
    flakes.forEach(f => f.e.setAttribute('opacity', clamp((k1 - f.d * .6) * 3) * (.6 + .4 * Math.sin(t * 3 + f.d * 9))));
    const ck = eBack(p(lt, D * .3, .5));
    cal.setAttribute('transform', `translate(610,${150 + (1 - ck) * 60})`); cal.setAttribute('opacity', clamp(p(lt, D * .3, .3)));
    const k2 = p(lt, D * .36, D * .42), day = Math.min(5, 1 + Math.floor(k2 * 5));
    num.textContent = day; dots.forEach((d, i) => d.setAttribute('fill', i < day ? '#E2603A' : '#E4D6C1'));
    note.setAttribute('opacity', clamp(p(lt, D * .78, .4)));
  };
};

// ---------- Descongelar en la nevera + quitar espinas ----------
ILL.thaw = (box, o) => {
  const sv = svgEl(box, '0 0 900 660', `left:90px;top:${o.top ?? 700}px;width:900px;height:660px`);
  mk('rect', { x: 50, y: 20, width: 800, height: 600, rx: 44, fill: '#EAF3F6', stroke: '#BFD0D7', 'stroke-width': 5 }, sv);
  mk('rect', { x: 50, y: 500, width: 800, height: 16, fill: '#CFE0E7' }, sv);
  txt(sv, 760, 90, '4 °C', { 'font-family': 'Inter', 'font-weight': 800, 'font-size': 34, fill: '#7FAFC2' });
  mk('rect', { x: 110, y: 190, width: 680, height: 300, rx: 42, fill: '#fff', stroke: '#D5E0E5', 'stroke-width': 5 }, sv);
  const F = fillet(sv, { x: 145, y: 225, s: 1 });
  const frost = mk('path', { d: FIL, fill: '#F4FBFF', opacity: .75 }, F.g);
  const cr = [...Array(18)].map(() => { const [x, y] = inOval(305, 113, 250, 70); return txt(F.g, x, y, '✻', { 'font-size': 22 + rnd() * 18, fill: '#A9D3E6' }) });
  const drops = [...Array(6)].map((_, i) => ({ c: mk('ellipse', { rx: 7, ry: 10, fill: '#9CCBE0', opacity: 0 }, sv), x: 170 + i * 110, d: rnd() }));
  // espinas + pinzas
  const bonesPos = [[400, 300], [480, 305], [560, 312]];
  const bones = bonesPos.map(([x, y]) => { const g = mk('g', { transform: `translate(${x},${y})` }, sv);
    mk('path', { d: 'M0,0 q7,-16 2,-34', stroke: '#8A3A1E', 'stroke-width': 11, 'stroke-linecap': 'round', fill: 'none' }, g);
    mk('path', { d: 'M0,0 q7,-16 2,-34', stroke: '#FFF8E8', 'stroke-width': 6, 'stroke-linecap': 'round', fill: 'none' }, g); return g });
  const tw = mk('g', { opacity: 0 }, sv);
  mk('path', { d: 'M0,0 L30,-230', stroke: '#8E9BA2', 'stroke-width': 11, 'stroke-linecap': 'round' }, tw);
  mk('path', { d: 'M12,2 L54,-226', stroke: '#A9B4BA', 'stroke-width': 11, 'stroke-linecap': 'round' }, tw);
  mk('circle', { cx: 42, cy: -232, r: 14, fill: '#8E9BA2' }, tw);
  return (lt, D, t) => {
    const e = eBack(p(lt, 0, .6)); sv.style.opacity = clamp(p(lt, 0, .3)); sv.style.transform = `translateY(${(1 - e) * 90}px)`;
    const th = eInOut(p(lt, D * .08, D * .36));
    frost.setAttribute('opacity', .75 * (1 - th)); cr.forEach((c, i) => c.setAttribute('opacity', clamp(1 - th * 1.6 + (i % 4) * .08)));
    drops.forEach(d => { const ph = ((lt * .9 + d.d) % 1); const on = th > .1 && th < 1 && lt < D * .5; d.c.setAttribute('cx', d.x); d.c.setAttribute('cy', lerp(490, 600, ph)); d.c.setAttribute('opacity', on ? (1 - ph) * .9 : 0) });
    let tip = [bonesPos[0][0] + 60, bonesPos[0][1] - 40];
    bonesPos.forEach(([x, y], i) => {
      const a = D * (.56 + i * .12), k = p(lt, a, D * .11);
      if (k >= 1) tip = [x, y - 32 - 150];
      const lift = eInOut(clamp((k - .45) / .55));
      bones[i].setAttribute('transform', `translate(${x},${y - lift * 150}) rotate(${lift * 25})`);
      bones[i].setAttribute('opacity', 1 - clamp((k - .85) / .15));
      if (k > 0 && k < 1) tip = [lerp(x + 60, x, eOut(clamp(k / .45))), y - 32 - lift * 150];
    });
    if (lt > D * .5 && lt < D * .96) { const tp = tip; tw.setAttribute('opacity', clamp(p(lt, D * .5, .3)) * (1 - p(lt, D * .9, .25))); tw.setAttribute('transform', `translate(${tp[0]},${tp[1]}) rotate(18)`) }
    else tw.setAttribute('opacity', 0);
  };
};

// ---------- Mezcla 1:1 en un bol ----------
ILL.mix = (box, o) => {
  const T = o.top ?? 690;
  const sv = svgEl(box, '0 0 900 680', `left:90px;top:${T}px;width:900px;height:680px`);
  const CX = 450, CY = 330;
  mk('ellipse', { cx: CX, cy: 640, rx: 330, ry: 30, fill: 'rgba(23,58,58,.12)' }, sv);
  mk('ellipse', { cx: CX, cy: CY - 6, rx: 340, ry: 86, fill: '#F3F7F8' }, sv);
  mk('ellipse', { cx: CX, cy: CY, rx: 306, ry: 70, fill: '#D9E5E9' }, sv);
  const content = mk('ellipse', { cx: CX, cy: CY, rx: 306, ry: 70, fill: '#FBF8F2', opacity: 0 }, sv);
  const grains = mk('g', {}, sv);
  const mkP = (kind, n, x0, at, span) => [...Array(n)].map(() => {
    const [lx, ly] = inOval(CX, CY, 280, 58);
    let e;
    if (kind === 'salt') { const s = 9 + rnd() * 8; e = mk('rect', { x: -s / 2, y: -s / 2, width: s, height: s * .8, rx: 2, fill: '#fff', stroke: '#B9C4C8', 'stroke-width': 1.5 }, grains) }
    else if (kind === 'sugar') e = mk('circle', { r: 3.5 + rnd() * 1.5, fill: '#FFF6E3', stroke: '#E1D3B8', 'stroke-width': 1 }, grains);
    else if (kind === 'zest') e = mk('path', { d: `M0,0 q6,-5 13,-1`, stroke: '#EFC92C', 'stroke-width': 4, fill: 'none', 'stroke-linecap': 'round' }, grains);
    else e = mk('circle', { r: 3.5, fill: '#2F2A26' }, grains);
    return { e, sx: x0 + (rnd() - .5) * 36, lx, ly, at: at + rnd() * span, r: rnd() * 360 };
  });
  const P = [...mkP('salt', 70, 330, .1, .33), ...mkP('sugar', 110, 570, .1, .33), ...mkP('zest', 26, 450, .44, .1), ...mkP('pep', 30, 450, .44, .1)];
  const swirl = mk('path', { fill: 'none', stroke: 'rgba(23,58,58,.14)', 'stroke-width': 7, 'stroke-linecap': 'round' }, sv);
  mk('path', { d: `M${CX - 340},${CY - 6} A340,86 0 0 0 ${CX + 340},${CY - 6} Q${CX + 320},${CY + 230} ${CX + 120},${CY + 290} L${CX - 120},${CY + 290} Q${CX - 320},${CY + 230} ${CX - 340},${CY - 6} Z`, fill: '#3E6B4F' }, sv);
  mk('path', { d: `M${CX - 330},${CY + 60} Q${CX},${CY + 150} ${CX + 330},${CY + 60}`, fill: 'none', stroke: '#F3F7F8', 'stroke-width': 14, opacity: .9 }, sv);
  mk('path', { d: `M${CX - 340},${CY - 6} A340,86 0 0 0 ${CX + 340},${CY - 6}`, fill: 'none', stroke: '#fff', 'stroke-width': 7 }, sv);
  const l1 = div('note', 'sal gruesa', `left:${90 + 330 - 110}px;top:${T - 60}px;width:220px;text-align:center;opacity:0`, box);
  const l2 = div('note o', 'azúcar', `left:${90 + 570 - 110}px;top:${T - 60}px;width:220px;text-align:center;opacity:0`, box);
  const l3 = div('note', '+ limón y pimienta', `left:${90 + 450 - 220}px;top:${T - 60}px;width:440px;text-align:center;opacity:0`, box);
  return (lt, D, t) => {
    const e = eBack(p(lt, 0, .6)); sv.style.opacity = clamp(p(lt, 0, .3)); sv.style.transform = `translateY(${(1 - e) * 90}px)`;
    const mixA = Math.max(0, lt - D * .6) * 1.6;
    P.forEach(q => {
      const k = p(lt, D * q.at, .7);
      if (k <= 0) { q.e.setAttribute('opacity', 0); return }
      q.e.setAttribute('opacity', 1);
      const fall = k < 1;
      const x = fall ? lerp(q.sx, q.lx, k) : q.lx, y = fall ? lerp(20, q.ly, k * k) : q.ly;
      q.e.setAttribute('transform', `translate(${x},${y}) rotate(${q.r + k * 90})`);
    });
    grains.setAttribute('transform', mixA ? `translate(${CX},${CY}) scale(1,.21) rotate(${mixA * 57}) scale(1,${1 / .21}) translate(${-CX},${-CY})` : '');
    content.setAttribute('opacity', clamp(p(lt, D * .2, D * .3)));
    let d = ''; const rot = t * 2.4; for (let a = 0; a < 5 * 6.28; a += .25) { const r = 10 + a * 8; d += (a ? ' L' : 'M') + (CX + Math.cos(a + rot) * r).toFixed(1) + ',' + (CY + Math.sin(a + rot) * r * .21).toFixed(1) }
    swirl.setAttribute('d', d); swirl.setAttribute('opacity', clamp(p(lt, D * .6, .5)));
    const lab = clamp(p(lt, D * .06, .3)) * (1 - p(lt, D * .4, .3));
    l1.style.opacity = lab; l2.style.opacity = lab; l3.style.opacity = clamp(p(lt, D * .42, .3)) * (1 - p(lt, D * .7, .3));
  };
};

// ---------- Cubrir: capa, salmón piel abajo, mezcla, eneldo, film y peso ----------
ILL.cover = (box, o) => {
  const T = o.top ?? 690;
  const sv = svgEl(box, '0 0 900 660', `left:90px;top:${T}px;width:900px;height:660px`);
  dish(sv, 60, 60, 780, 520);
  const mkG = (n, cx, cy, rx, ry, parent) => [...Array(n)].map(() => { const [x, y] = inOval(cx, cy, rx, ry), s = 8 + rnd() * 7; return { e: mk('rect', { x: x - s / 2, y: y - s / 2, width: s, height: s * .8, rx: 2, fill: rnd() < .5 ? '#fff' : '#FFF6E3', stroke: '#C9D2D6', 'stroke-width': 1.2, opacity: 0 }, parent), d: rnd(), x, y } });
  const bottom = mkG(150, 450, 320, 330, 210, sv);
  const fw = mk('g', { opacity: 0 }, sv); fillet(fw, { x: 145, y: 215, s: 1, skin: true });
  const topG = mk('g', {}, sv), top = mkG(170, 450, 322, 270, 85, topG);
  const dl = mk('g', {}, sv), bits = [...Array(46)].map(() => { const [x, y] = inOval(450, 322, 270, 85); return { e: mk('path', { d: `M${x},${y} l${8 - rnd() * 16},${-6 - rnd() * 6}`, stroke: DILL, 'stroke-width': 3.2, 'stroke-linecap': 'round', opacity: 0 }, dl), d: rnd() } });
  const sp = [dill(dl, 320, 380, 70, .75), dill(dl, 600, 300, -100, .7)]; sp.forEach(s => s.setAttribute('opacity', 0));
  const id = ++uid, defs = mk('defs', {}, sv), cp = mk('clipPath', { id: 'fl' + id }, defs), cr = mk('rect', { x: 30, y: 0, width: 0, height: 700 }, cp);
  const film = mk('g', { 'clip-path': `url(#fl${id})` }, sv);
  mk('rect', { x: 44, y: 44, width: 812, height: 552, rx: 52, fill: 'rgba(255,255,255,.38)', stroke: 'rgba(255,255,255,.95)', 'stroke-width': 4 }, film);
  for (let i = 0; i < 5; i++) mk('path', { d: `M${120 + i * 160},70 l-90,500`, stroke: 'rgba(255,255,255,.7)', 'stroke-width': 10 + (i % 2) * 8, 'stroke-linecap': 'round' }, film);
  const wt = mk('g', { opacity: 0 }, sv);
  mk('rect', { x: 170, y: 190, width: 560, height: 280, rx: 28, fill: 'rgba(23,58,58,.18)', transform: 'translate(10,16)' }, wt);
  wood(wt, 170, 180, 560, 280, 28);
  [330, 570].forEach(cx => { mk('circle', { cx, cy: 320, r: 96, fill: '#C9D1D5', stroke: '#97A4AA', 'stroke-width': 8 }, wt); mk('circle', { cx, cy: 320, r: 72, fill: 'none', stroke: '#AEB9BE', 'stroke-width': 4 }, wt); mk('rect', { x: cx - 26, y: 296, width: 52, height: 20, rx: 10, fill: '#97A4AA' }, wt) });
  const n1 = div('note', '↑ piel abajo', `left:${90 + 560}px;top:${T + 590}px;opacity:0`, box);
  return (lt, D, t) => {
    const e = eBack(p(lt, 0, .6)); sv.style.opacity = clamp(p(lt, 0, .3)); sv.style.transform = `translateY(${(1 - e) * 90}px)`;
    bottom.forEach(g => g.e.setAttribute('opacity', clamp(p(lt, D * (.03 + g.d * .14), .2))));
    const fk = p(lt, D * .2, .6), fe = eBack(fk);
    fw.setAttribute('opacity', clamp(fk * 2)); fw.setAttribute('transform', `translate(450,328) scale(${lerp(1.18, 1, fe)}) translate(-450,${-328 - (1 - fe) * 60})`);
    n1.style.opacity = clamp(p(lt, D * .24, .3)) * (1 - p(lt, D * .5, .3));
    top.forEach(g => { const k = p(lt, D * (.36 + g.d * .2), .35); g.e.setAttribute('opacity', k > 0 ? 1 : 0); g.e.setAttribute('transform', `translate(0,${-(1 - k) * (1 - k) * 160})`) });
    bits.forEach(b => b.e.setAttribute('opacity', clamp(p(lt, D * (.5 + b.d * .12), .2))));
    sp.forEach((s, i) => s.setAttribute('opacity', clamp(p(lt, D * (.56 + i * .04), .25))));
    cr.setAttribute('width', 900 * eInOut(p(lt, D * .64, D * .12)));
    const wk = p(lt, D * .78, .55), we = eOut(wk);
    wt.setAttribute('opacity', clamp(wk * 2.5)); wt.setAttribute('transform', `translate(450,330) scale(${lerp(1.3, 1, we)}) translate(-450,-330)`);
  };
};

// ---------- El truco: tiempo según el grosor ----------
ILL.dial = (box, o) => {
  const sv = svgEl(box, '0 0 900 690', `left:90px;top:${o.top ?? 700}px;width:900px;height:690px`);
  const CX = 450, CY = 260, R = 190, C = 2 * Math.PI * R;
  mk('circle', { cx: CX, cy: CY + 10, r: R + 30, fill: 'rgba(23,58,58,.08)' }, sv);
  mk('circle', { cx: CX, cy: CY, r: R, fill: CRUDO, stroke: '#E4D6C1', 'stroke-width': 30 }, sv);
  const zone = mk('circle', { cx: CX, cy: CY, r: R, fill: 'none', stroke: 'rgba(226,96,58,.22)', 'stroke-width': 30, 'stroke-dasharray': `${C / 3} ${C}`, 'stroke-dashoffset': -2 * C / 3, transform: `rotate(-90 ${CX} ${CY})`, opacity: 0 }, sv);
  const arc = mk('circle', { cx: CX, cy: CY, r: R, fill: 'none', stroke: '#E2603A', 'stroke-width': 30, 'stroke-linecap': 'round', 'stroke-dasharray': C, 'stroke-dashoffset': C, transform: `rotate(-90 ${CX} ${CY})` }, sv);
  for (let h = 0; h < 36; h += 3) { const a = (h / 36 * 360 - 90) * Math.PI / 180; mk('line', { x1: CX + Math.cos(a) * (R - 34), y1: CY + Math.sin(a) * (R - 34), x2: CX + Math.cos(a) * (R - 48), y2: CY + Math.sin(a) * (R - 48), stroke: 'rgba(23,58,58,.3)', 'stroke-width': 4, 'stroke-linecap': 'round' }, sv) }
  const marks = [12, 24, 36].map(h => {
    const a = (h / 36 * 360 - 90) * Math.PI / 180, g = mk('g', {}, sv);
    mk('circle', { cx: CX + Math.cos(a) * R, cy: CY + Math.sin(a) * R, r: 13, fill: INK }, g);
    const lx = CX + Math.cos(a) * (R + 62), ly = CY + Math.sin(a) * (R + 62) + 14;
    txt(g, lx, ly, h + ' h', { 'font-family': 'Fraunces', 'font-weight': 600, 'font-size': 40, fill: INK });
    return g;
  });
  const hr = txt(sv, CX, CY + 30, '0 h', { 'font-family': 'Fraunces', 'font-weight': 600, 'font-size': 104, fill: INK });
  txt(sv, CX, CY + 82, 'en la nevera', { 'font-family': 'Caveat', 'font-weight': 700, 'font-size': 42, fill: '#3E6B4F' });
  const zl = txt(sv, 120, 90, 'más firme', { 'font-family': 'Caveat', 'font-weight': 700, 'font-size': 44, fill: '#C9502C', opacity: 0 });
  const zl2 = txt(sv, 120, 134, 'y más salado', { 'font-family': 'Caveat', 'font-weight': 700, 'font-size': 44, fill: '#C9502C', opacity: 0 });
  // cortes de perfil: fino (2 cm) y lomo (3 cm)
  const block = (x, w, h, label) => {
    const g = mk('g', {}, sv), y = 600 - h, id = ++uid;
    const cp = mk('clipPath', { id: 'bk' + id }, mk('defs', {}, g)); mk('rect', { x, y, width: w, height: h, rx: 14 }, cp);
    mk('rect', { x, y, width: w, height: h, rx: 14, fill: '#F27D4E' }, g);
    const cg = mk('g', { 'clip-path': `url(#bk${id})` }, g);
    for (let i = 0; i < 9; i++) mk('path', { d: `M${x + i * 44},${y - 5} l30,${h + 10}`, stroke: 'rgba(255,240,228,.75)', 'stroke-width': 6 }, cg);
    mk('rect', { x, y: 600 - 10, width: w, height: 10, fill: '#8E9AA0' }, cg);
    mk('path', { d: `M${x + w + 22},${y} V600 M${x + w + 12},${y} H${x + w + 32} M${x + w + 12},600 H${x + w + 32}`, stroke: INK, 'stroke-width': 3 }, g);
    txt(g, x + w / 2, 660, label, { 'font-family': 'Caveat', 'font-weight': 700, 'font-size': 46, fill: INK });
    return g;
  };
  const bThin = block(90, 300, 54, 'fino ≈ 2 cm · 12 h'), bThick = block(500, 300, 81, 'lomo ≈ 3 cm · 24 h');
  return (lt, D, t) => {
    const e = eBack(p(lt, 0, .6)); sv.style.opacity = clamp(p(lt, 0, .3)); sv.style.transform = `translateY(${(1 - e) * 90}px)`;
    const h = 24 * eInOut(p(lt, D * .12, D * .36));
    arc.setAttribute('stroke-dashoffset', C * (1 - h / 36)); hr.textContent = Math.round(h) + ' h';
    const pulse = (g, a) => { const k = p(lt, a, .8), s = 1 + Math.sin(k * Math.PI) * .12; return s };
    const s24 = pulse(null, D * .48), s12 = pulse(null, D * .62);
    bThick.setAttribute('transform', `translate(650,600) scale(${s24}) translate(-650,-600)`);
    bThin.setAttribute('transform', `translate(240,600) scale(${s12}) translate(-240,-600)`);
    bThick.setAttribute('opacity', lt > D * .1 ? 1 : 0); bThin.setAttribute('opacity', lt > D * .1 ? (lt > D * .5 ? 1 : .45) : 0);
    marks[1].setAttribute('opacity', lt > D * .46 ? 1 : .45); marks[0].setAttribute('opacity', lt > D * .6 ? 1 : .45);
    const zk = clamp(p(lt, D * .76, .5)); zone.setAttribute('opacity', zk); zl.setAttribute('opacity', zk); zl2.setAttribute('opacity', zk); marks[2].setAttribute('opacity', .45 + .55 * zk);
  };
};

// ---------- ¿Está listo? color, líquido y firmeza ----------
ILL.check = (box, o) => {
  const T = o.top ?? 700;
  const sv = svgEl(box, '0 0 900 600', `left:90px;top:${T}px;width:900px;height:600px`);
  dish(sv, 60, 50, 780, 500);
  const liq = mk('rect', { x: 92, y: 82, width: 716, height: 436, rx: 34, fill: '#F2A07E', opacity: 0 }, sv);
  const shine = [...Array(4)].map((_, i) => mk('path', { d: `M${150 + i * 170},${470 + (i % 2) * 20} q40,-8 80,0`, stroke: 'rgba(255,255,255,.8)', 'stroke-width': 5, fill: 'none', 'stroke-linecap': 'round', opacity: 0 }, sv));
  const F = fillet(sv, { x: 145, y: 185, s: 1 });
  const ring = mk('ellipse', { cx: 345, cy: 290, rx: 10, ry: 5, fill: 'none', stroke: '#fff', 'stroke-width': 5, opacity: 0 }, sv);
  const fing = div('a emo', '👇', 'font-size:130px;opacity:0', box);
  const notes = [['firme ✓', 140], ['líquido ✓', 410], ['color intenso ✓', 650]].map(([s, x]) => div('note', s, `left:${x}px;top:${T + 590}px;opacity:0`, box));
  return (lt, D, t) => {
    const e = eBack(p(lt, 0, .6)); sv.style.opacity = clamp(p(lt, 0, .3)); sv.style.transform = `translateY(${(1 - e) * 90}px)`;
    F.set(eInOut(p(lt, D * .05, D * .45)));
    const lk = clamp(p(lt, D * .1, D * .35)); liq.setAttribute('opacity', .42 * lk); shine.forEach((s, i) => s.setAttribute('opacity', lk * (.5 + .5 * Math.sin(t * 2 + i))));
    const a = D * .3, fk = p(lt, a, D * .3);
    const press = Math.sin(clamp((fk - .3) / .4) * Math.PI);
    fing.style.opacity = clamp(fk * 4) * (1 - clamp((fk - .85) / .15));
    fing.style.left = (90 + 345 - 66) + 'px'; fing.style.top = (T + lerp(60, 155, eOut(clamp(fk / .3))) + press * 22) + 'px';
    const rk = clamp((fk - .45) / .5); ring.setAttribute('rx', 10 + rk * 110); ring.setAttribute('ry', 5 + rk * 40); ring.setAttribute('opacity', rk > 0 && rk < 1 ? (1 - rk) * .9 : 0);
    notes.forEach((n, i) => pop(n, lt, D * (.48 + i * .14), { scale: .6, dy: 20 }));
  };
};

// ---------- Lavar con agua fría y secar ----------
ILL.rinse = (box, o) => {
  const T = o.top ?? 690;
  const sv = svgEl(box, '0 0 900 680', `left:90px;top:${T}px;width:900px;height:680px`);
  mk('rect', { x: 60, y: 250, width: 780, height: 330, rx: 44, fill: '#DCE6EA', stroke: '#B4C9D2', 'stroke-width': 6 }, sv);
  mk('rect', { x: 90, y: 280, width: 720, height: 270, rx: 32, fill: '#EDF3F5' }, sv);
  const F = fillet(sv, { x: 145, y: 302, s: 1, k: 1 });
  const grains = [...Array(90)].map(() => { const [x, y] = inOval(450, 410, 260, 75), s = 7 + rnd() * 6; return { e: mk('rect', { x: -s / 2, y: -s / 2, width: s, height: s * .8, rx: 2, fill: '#fff', stroke: '#C9D2D6', 'stroke-width': 1.2 }, sv), x, y, d: rnd() } });
  // grifo
  mk('path', { d: 'M180,30 H390 Q440,30 440,80 V122 H400 V88 Q400,72 384,72 H180 Z', fill: '#C4CED3', stroke: '#97A4AA', 'stroke-width': 4 }, sv);
  mk('rect', { x: 250, y: 0, width: 60, height: 30, rx: 10, fill: '#97A4AA' }, sv);
  const water = mk('rect', { x: 405, y: 122, width: 30, height: 230, rx: 14, fill: 'rgba(140,200,230,.75)', opacity: 0 }, sv);
  const wl = mk('path', { d: 'M412,130 V350 M428,130 V350', stroke: 'rgba(255,255,255,.85)', 'stroke-width': 4, 'stroke-dasharray': '22 18', opacity: 0 }, sv);
  const spl = [...Array(10)].map((_, i) => ({ c: mk('circle', { r: 6, fill: 'rgba(140,200,230,.9)', opacity: 0 }, sv), a: -Math.PI * (i / 9), ph: rnd() }));
  // papel de cocina
  const id = ++uid, defs = mk('defs', {}, sv), pt = mk('pattern', { id: 'pp' + id, width: 24, height: 24, patternUnits: 'userSpaceOnUse' }, defs);
  mk('circle', { cx: 12, cy: 12, r: 3, fill: '#E7E2DA' }, pt);
  const paper = mk('g', { opacity: 0 }, sv);
  mk('rect', { x: 170, y: 270, width: 560, height: 270, rx: 10, fill: '#fff', stroke: '#E2DDD4', 'stroke-width': 3 }, paper);
  mk('rect', { x: 170, y: 270, width: 560, height: 270, rx: 10, fill: `url(#pp${id})` }, paper);
  const wet = mk('ellipse', { cx: 450, cy: 405, rx: 230, ry: 80, fill: '#F4A27F', opacity: 0 }, paper);
  return (lt, D, t) => {
    const e = eBack(p(lt, 0, .6)); sv.style.opacity = clamp(p(lt, 0, .3)); sv.style.transform = `translateY(${(1 - e) * 90}px)`;
    const won = clamp(p(lt, D * .05, .3)) * (1 - p(lt, D * .5, .3));
    water.setAttribute('opacity', won); wl.setAttribute('opacity', won); wl.setAttribute('stroke-dashoffset', -t * 220);
    spl.forEach(s => { const ph = (t * 2.2 + s.ph) % 1; s.c.setAttribute('cx', 420 + Math.cos(s.a) * ph * 90); s.c.setAttribute('cy', 352 + Math.sin(s.a) * ph * 60 + ph * ph * 60); s.c.setAttribute('opacity', won * (1 - ph)) });
    grains.forEach(g => { const k = p(lt, D * (.1 + g.d * .34), .5); g.e.setAttribute('opacity', 1 - k); g.e.setAttribute('transform', `translate(${g.x + k * (g.x - 420) * .6},${g.y + k * 50})`) });
    const pk = p(lt, D * .54, .5), up = p(lt, D * .86, .45);
    const pat = Math.abs(Math.sin(clamp((lt - D * .62) / (D * .2)) * Math.PI * 2)) * .03;
    paper.setAttribute('opacity', clamp(pk * 3) * (1 - up));
    paper.setAttribute('transform', `translate(450,405) scale(${1 - pat}) translate(-450,${-405 - (1 - eOut(pk)) * 300 - up * 200})`);
    wet.setAttribute('opacity', .35 * clamp(p(lt, D * .62, D * .2)));
  };
};

// ---------- Lonchas finas en diagonal ----------
ILL.slice = (box, o) => {
  const T = o.top ?? 690;
  const sv = svgEl(box, '0 0 900 690', `left:90px;top:${T}px;width:900px;height:690px`);
  wood(sv, 40, 110, 820, 500, 46);
  const id = ++uid, cp = mk('clipPath', { id: 'cut' + id }, mk('defs', {}, sv)), cr = mk('rect', { x: 0, y: 0, width: 700, height: 700 }, cp);
  const fg = mk('g', { 'clip-path': `url(#cut${id})` }, sv); fillet(fg, { x: 90, y: 150, s: .92, k: 1 });
  const N = 6, slices = [...Array(N)].map((_, i) => { const g = mk('g', { opacity: 0 }, sv); slice(g, 0, 0, 0, .95); return { g, x: 130, y: 590, r: -40 + i * 7 } });
  const kn = mk('g', { opacity: 0 }, sv);
  mk('path', { d: 'M0,-12 L330,-20 Q368,-6 330,10 L0,14 Z', fill: '#E6EBED', stroke: '#97A4AA', 'stroke-width': 3 }, kn);
  mk('path', { d: 'M10,-6 L320,-12', stroke: '#fff', 'stroke-width': 3, opacity: .8 }, kn);
  mk('rect', { x: -150, y: -14, width: 150, height: 30, rx: 12, fill: '#2E2A28' }, kn);
  [-110, -60].forEach(x => mk('circle', { cx: x, cy: 1, r: 4, fill: '#C9C2B8' }, kn));
  const A = .16, B = .7;
  return (lt, D, t) => {
    const e = eBack(p(lt, 0, .6)); sv.style.opacity = clamp(p(lt, 0, .3)); sv.style.transform = `translateY(${(1 - e) * 90}px)`;
    const seg = (B - A) * D / N, idx = Math.floor((lt - A * D) / seg), loc = ((lt - A * D) % seg) / seg;
    const done = clamp(idx, 0, N) + (lt > A * D && idx < N ? eInOut(clamp(loc)) : 0);
    cr.setAttribute('width', 660 - done * 34);
    slices.forEach((s, i) => { const k = p(lt, A * D + (i + 1) * seg - .15, .45), eb = eBack(k); s.g.setAttribute('opacity', clamp(k * 3)); s.g.setAttribute('transform', `translate(${lerp(640, s.x, eb)},${lerp(260, s.y, eb)}) rotate(${lerp(-60, s.r, eb)})`) });
    const on = lt > A * D - .2 && lt < B * D + .2;
    kn.setAttribute('opacity', on ? 1 : 0);
    const cx = 90 + 660 - done * 34, saw = Math.sin(loc * Math.PI * 4) * 50;
    kn.setAttribute('transform', `translate(${cx - 60 + saw * .9},${250 + saw * -.5}) rotate(-28)`);
  };
};

// ---------- Cierre: tostas ----------
ILL.toasts = (box, o) => {
  const T = o.top ?? 880;
  const sv = svgEl(box, '0 0 900 280', `left:90px;top:${T}px;width:900px;height:280px`);
  const ts = [150, 450, 750].map((cx, i) => {
    const g = mk('g', { opacity: 0 }, sv);
    mk('ellipse', { cx, cy: 238, rx: 128, ry: 18, fill: 'rgba(23,58,58,.12)' }, g);
    mk('rect', { x: cx - 125, y: 90, width: 250, height: 140, rx: 56, fill: '#D59A4E', stroke: '#A8702F', 'stroke-width': 6 }, g);
    mk('rect', { x: cx - 108, y: 104, width: 216, height: 112, rx: 46, fill: '#EDC27E' }, g);
    slice(g, cx - 110, 150, -8, .98); slice(g, cx - 96, 175, 6, .88);
    dill(g, cx + 70, 170, 50, .45);
    for (let k = 0; k < 4; k++) mk('circle', { cx: cx - 60 + rnd() * 120, cy: 120 + rnd() * 80, r: 4, fill: '#2F2A26' }, g);
    return g;
  });
  return (lt, D, t) => {
    ts.forEach((g, i) => { const k = p(lt, .35 + i * .15, .5), eb = eBack(k); g.setAttribute('opacity', clamp(k * 2.5)); g.setAttribute('transform', `translate(0,${(1 - eb) * 60 + Math.sin(t * 2 + i) * 4})`) });
  };
};
