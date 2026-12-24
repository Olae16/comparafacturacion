// Sorbete de limón al cava (n29, variación 5 «cifra en el título» + petición COMENTAR) — ilustraciones, escenas y fondo propios.
// Se ejecuta dentro de engine.html (helpers: mk, div, p, lerp, eBack, eOut, eInOut, clamp, rnd, hexMix, md, chipHTML, ILL, SCENES…).
// Todo se dibuja en coordenadas de página (1080×1920). Ningún dibujo sale de otra carpeta: copa, sorbete, botella, chorro,
// limones, batidora y tarrina son nuevos.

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
const sc3 = s => Math.round(s * 1000) / 1000;
const tr = (g, x, y, r = 0, s = 1) => g.setAttribute('transform', `translate(${f1(x)},${f1(y)}) rotate(${f1(r)}) scale(${sc3(s)})`);
const zoomT = (g, cx, cy, s) => g.setAttribute('transform', `translate(${cx},${cy}) scale(${sc3(s)}) translate(${-cx},${-cy})`);
const clip = (svg, build) => { const id = 'cp' + (++uid), c = mk('clipPath', { id }, svg.querySelector('defs')); build(c); return `url(#${id})`; };
const RNG = s => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
const svgText = (parent, x, y, txt, size, o = {}) => { const e = mk('text', { x, y, 'text-anchor': o.anchor || 'middle', 'font-family': 'Inter', 'font-weight': o.w || 800, 'font-size': size, fill: o.fill || '#FFF9EA', 'letter-spacing': o.ls ?? -1 }, parent); e.textContent = txt; return e; };

// ---- colores ----
const K = {
  sorb: '#F3DE7E', sorbLt: '#FFF4C4', sorbDk: '#D7B748', foam: '#FFFBEA', zest: '#F6C915', zestDk: '#B88A06', lemon: '#F7D23E',
  peel: '#F2C21A', pith: '#FFF6D6', cava: '#F4E2A0', bottle: '#0E3A27', foil: '#D9B44A', ink: '#FFF9EA', glass: 'rgba(255,255,255,.55)'
};
const DEFS = `
<linearGradient id="gSorb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF7D6"/><stop offset=".18" stop-color="#FBEDB0"/><stop offset=".6" stop-color="#F1DA7A"/><stop offset="1" stop-color="#D9B84C"/></linearGradient>
<linearGradient id="gCyl" x1="0" x2="1"><stop offset="0" stop-color="#6B4E0E" stop-opacity=".42"/><stop offset=".22" stop-color="#6B4E0E" stop-opacity="0"/><stop offset=".7" stop-color="#6B4E0E" stop-opacity="0"/><stop offset="1" stop-color="#4A3508" stop-opacity=".5"/></linearGradient>
<radialGradient id="gFoam" cx=".42" cy=".25" r=".8"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".45" stop-color="#FFF8DE"/><stop offset=".85" stop-color="#F6E7AE"/><stop offset="1" stop-color="#E6D08A"/></radialGradient>
<radialGradient id="gPuff" cx=".4" cy=".3" r=".7"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".95"/><stop offset=".65" stop-color="#FFF6D6" stop-opacity=".6"/><stop offset="1" stop-color="#EFDDA0" stop-opacity="0"/></radialGradient>
<linearGradient id="gGlassV" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".12" stop-color="#fff" stop-opacity=".12"/><stop offset=".5" stop-color="#fff" stop-opacity=".04"/><stop offset=".88" stop-color="#fff" stop-opacity=".1"/><stop offset="1" stop-color="#fff" stop-opacity=".38"/></linearGradient>
<linearGradient id="gStem" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset=".35" stop-color="#fff" stop-opacity=".75"/><stop offset=".6" stop-color="#cfe0f0" stop-opacity=".25"/><stop offset="1" stop-color="#fff" stop-opacity=".45"/></linearGradient>
<filter id="fFrost" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1.6 -.75"/></filter>
<filter id="fIce" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".035 .06" numOctaves="3" seed="9"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 .98  0 0 0 0 .9  0 0 0 2.4 -1.1"/></filter>
<filter id="fSoft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>
<filter id="fSoft2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.2"/></filter>
<linearGradient id="gCava" x1="0" x2="1"><stop offset="0" stop-color="#FFF4C8" stop-opacity=".95"/><stop offset=".5" stop-color="#F1D27A" stop-opacity=".9"/><stop offset="1" stop-color="#D9B04A" stop-opacity=".9"/></linearGradient>
<linearGradient id="gBottle" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2E6B4C"/><stop offset=".3" stop-color="#14503A"/><stop offset=".7" stop-color="#0A2E1F"/><stop offset="1" stop-color="#041A11"/></linearGradient>
<linearGradient id="gFoil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE9A0"/><stop offset=".45" stop-color="#D9B44A"/><stop offset="1" stop-color="#8E6A16"/></linearGradient>
<radialGradient id="gLemonCut" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF6C8"/><stop offset=".75" stop-color="#FBE479"/><stop offset=".9" stop-color="#FFF4D0"/><stop offset="1" stop-color="#F2C21A"/></radialGradient>
<radialGradient id="gLemonSkin" cx=".38" cy=".3" r=".75"><stop offset="0" stop-color="#FFF19A"/><stop offset=".55" stop-color="#F7D23E"/><stop offset="1" stop-color="#C99A0C"/></radialGradient>
<radialGradient id="gTable" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#2A3A66" stop-opacity=".9"/><stop offset="1" stop-color="#0A1226" stop-opacity="0"/></radialGradient>
<linearGradient id="gSteelB" x1="0" x2="1"><stop offset="0" stop-color="#6f7a88"/><stop offset=".3" stop-color="#d3dbe4"/><stop offset=".55" stop-color="#f4f7fa"/><stop offset="1" stop-color="#7d8896"/></linearGradient>
<linearGradient id="gEdgeR" gradientUnits="userSpaceOnUse" x1="975" y1="0" x2="1040" y2="0"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient><mask id="mEdgeR" maskUnits="userSpaceOnUse" x="0" y="0" width="1080" height="1920"><rect x="0" y="0" width="1080" height="1920" fill="url(#gEdgeR)"/></mask>
<linearGradient id="gEdgeL" x1="1" x2="0"><stop offset="0" stop-color="#0b1430" stop-opacity="0"/><stop offset=".75" stop-color="#0b1430" stop-opacity=".97"/><stop offset="1" stop-color="#0a1229"/></linearGradient>
<radialGradient id="gGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFE7A0" stop-opacity=".35"/><stop offset="1" stop-color="#FFE7A0" stop-opacity="0"/></radialGradient>`;

// ---- fondo: luces doradas desenfocadas que suben despacio ----
(() => {
  const DECO = document.getElementById('deco');
  const vv = [...Array(11)].map(() => { const r = 50 + rnd() * 80; return { d: div('luz', null, `width:${r * 2}px;height:${r * 2}px`, DECO), x: 80 + rnd() * 920, r, v: 14 + rnd() * 12, ph: rnd() * 2000 }; });
  window.ON_RENDER = t => {
    for (const b of vv) {
      const k = ((t * b.v + b.ph) % 1500) / 1500, y = lerp(1700, 200, k);
      b.d.style.transform = `translate(${f1(b.x - b.r + Math.sin(t * .4 + b.ph) * 24)}px,${f1(y - b.r)}px)`;
      b.d.style.opacity = f1(Math.sin(Math.PI * k));
    }
  };
})();

// ================= piezas =================
// perfil de la copa alta (tulipa): media anchura w(y) en coordenadas locales (borde en y=0, fondo del cáliz en y=H)
const TUL = { R: 200, H: 560 };
const bowlPath = (R = TUL.R, H = TUL.H) => `M${-R},0 C${-R * 1.08},${H * .27} ${-R * 1.07},${H * .58} ${-R * .7},${H * .84} C${-R * .45},${H * .97} ${-R * .2},${H} 0,${H} C${R * .2},${H} ${R * .45},${H * .97} ${R * .7},${H * .84} C${R * 1.07},${H * .58} ${R * 1.08},${H * .27} ${R},0 Z`;
const halfW = (y, R = TUL.R, H = TUL.H) => { const u = y / H; return R * (1 + .07 * Math.sin(Math.PI * Math.min(1, u * 1.4))) * Math.sqrt(Math.max(0, 1 - Math.pow(u, 3.2))); };

// COPA ALTA empañada, llena de sorbete cremoso con espuma que asoma, burbujas, ralladura y rodaja de limón en el borde.
// o: {stem: alto del pie, foot: radio del pie, seed, slice: rodaja en el borde, zest: nº de tiras}
function copa(parent, cx, rimY, s = 1, o = {}) {
  const g = G(parent); tr(g, cx, rimY, 0, s);
  const R = TUL.R, H = TUL.H, rnd2 = RNG(o.seed || 7), defs = parent.ownerSVGElement.querySelector('defs');
  const stem = o.stem ?? 190, foot = o.foot ?? 150, fy = H + stem;
  // sombra y reflejo en la mesa
  if (!o.noShadow) {
    mk('ellipse', { cx: 18, cy: fy + 26, rx: foot * 1.5, ry: 34, fill: 'rgba(0,0,0,.45)', filter: 'url(#fSoft)' }, g);
    mk('ellipse', { cx: 0, cy: fy + 16, rx: foot * 1.1, ry: 26, fill: 'rgba(255,226,120,.16)', filter: 'url(#fSoft)' }, g);
  }
  // pie y tallo de cristal
  mk('ellipse', { cx: 0, cy: fy + 6, rx: foot, ry: 30, fill: 'rgba(210,225,240,.22)', stroke: 'rgba(255,255,255,.55)', 'stroke-width': 3 }, g);
  mk('ellipse', { cx: 0, cy: fy, rx: foot * .96, ry: 26, fill: 'rgba(255,255,255,.14)' }, g);
  mk('path', { d: `M${-foot * .8},${fy + 2} Q0,${fy + 26} ${foot * .8},${fy + 2}`, stroke: 'rgba(255,255,255,.7)', 'stroke-width': 3, fill: 'none' }, g);
  mk('path', { d: `M-11,${H - 6} C-9,${H + stem * .4} -8,${fy - 40} -26,${fy - 4} L26,${fy - 4} C8,${fy - 40} 9,${H + stem * .4} 11,${H - 6} Z`, fill: 'url(#gStem)' }, g);
  mk('ellipse', { cx: 0, cy: H + 14, rx: 20, ry: 14, fill: 'url(#gStem)' }, g);
  // cáliz: sorbete dentro
  const bp = bowlPath(R, H);
  const cid = 'cb' + (++uid), cp = mk('clipPath', { id: cid }, defs); mk('path', { d: bp }, cp);
  const lid = 'cl' + (++uid), lc = mk('clipPath', { id: lid }, defs), lrect = mk('rect', { x: -R * 1.3, y: -40, width: R * 2.6, height: H + 60 }, lc);
  const inner0 = G(g, { 'clip-path': `url(#${cid})` });
  const inner = G(inner0, { 'clip-path': `url(#${lid})` });
  mk('rect', { x: -R * 1.2, y: -10, width: R * 2.4, height: H + 20, fill: 'url(#gSorb)' }, inner);
  // vetas cremosas y algo de aire batido
  for (let i = 0; i < 7; i++) {
    const y = 60 + rnd2() * (H - 160), w = halfW(y, R, H) * (.5 + rnd2() * .4), x = (rnd2() - .5) * w;
    mk('ellipse', { cx: f1(x), cy: f1(y), rx: f1(w * .7), ry: f1(16 + rnd2() * 18), fill: '#FFF8DA', opacity: f1(.25 + rnd2() * .25), filter: 'url(#fSoft)' }, inner);
  }
  // burbujas finas que suben (vivas)
  const bub = [...Array(o.bubbles ?? 16)].map(() => {
    const r = .9 + rnd2() * 1.6;
    const e = mk('circle', { r: f1(r), fill: 'rgba(255,255,255,.45)', stroke: 'rgba(170,130,30,.25)', 'stroke-width': .7 }, inner);
    return { e, x0: (rnd2() - .5) * 1.6, v: 40 + rnd2() * 50, ph: rnd2() * 600, wob: rnd2() * 6 };
  });
  mk('rect', { x: -R * 1.2, y: -10, width: R * 2.4, height: H + 20, filter: 'url(#fIce)', opacity: .85 }, inner);
  // cristalitos de hielo y grumos cremosos del granizado
  for (let i = 0; i < 120; i++) {
    const y = 20 + rnd2() * (H - 60), w = halfW(y, R, H) * .9, x = (rnd2() * 2 - 1) * w;
    if (rnd2() < .55) mk('circle', { cx: f1(x), cy: f1(y), r: f1(1 + rnd2() * 1.8), fill: '#FFFDF2', opacity: f1(.55 + rnd2() * .4) }, inner);
    else mk('ellipse', { cx: f1(x), cy: f1(y), rx: f1(6 + rnd2() * 10), ry: f1(4 + rnd2() * 6), fill: '#FFF6D2', opacity: f1(.3 + rnd2() * .3), filter: 'url(#fSoft2)' }, inner);
  }
  mk('rect', { x: -R * 1.2, y: -10, width: R * 2.4, height: H + 20, fill: 'url(#gCyl)' }, inner);
  // cristal empañado: velo blanco con grano helado (más denso abajo), y vetas limpias donde ha resbalado una gota
  mk('rect', { x: -R * 1.2, y: 8, width: R * 2.4, height: H, fill: '#EAF3FF', opacity: .22 }, inner);
  mk('rect', { x: -R * 1.2, y: 8, width: R * 2.4, height: H, filter: 'url(#fFrost)', opacity: .8 }, inner);
  mk('rect', { x: -R * 1.2, y: 0, width: R * 2.4, height: H + 10, fill: 'url(#gGlassV)' }, inner);
  // gotas de condensación
  for (let i = 0; i < (o.drops ?? 46); i++) {
    const y = 30 + rnd2() * (H - 90), w = halfW(y, R, H) * .9, x = (rnd2() * 2 - 1) * w, r = 2.5 + Math.pow(rnd2(), 2) * 8;
    const dg = G(inner);
    if (r > 7 && rnd2() < .7) mk('path', { d: `M${f1(x)},${f1(y)} L${f1(x + (rnd2() - .5) * 4)},${f1(y + 40 + rnd2() * 70)}`, stroke: 'rgba(255,255,255,.28)', 'stroke-width': f1(r * .7), 'stroke-linecap': 'round' }, dg);
    mk('circle', { cx: f1(x), cy: f1(y), r: f1(r), fill: 'rgba(255,255,255,.18)', stroke: 'rgba(255,255,255,.75)', 'stroke-width': 1 }, dg);
    mk('path', { d: `M${f1(x - r * .7)},${f1(y + r * .35)} A${f1(r)},${f1(r)} 0 0 0 ${f1(x + r * .7)},${f1(y + r * .35)}`, stroke: 'rgba(90,70,20,.35)', 'stroke-width': f1(Math.max(1, r * .25)), fill: 'none' }, dg);
    mk('circle', { cx: f1(x - r * .35), cy: f1(y - r * .35), r: f1(r * .28), fill: '#fff' }, dg);
  }
  // reflejos largos del cristal
  mk('path', { d: `M${-R * .86},${H * .08} C${-R * .98},${H * .3} ${-R * .95},${H * .55} ${-R * .62},${H * .8}`, stroke: 'rgba(255,255,255,.75)', 'stroke-width': 9, fill: 'none', 'stroke-linecap': 'round', filter: 'url(#fSoft2)' }, g);
  mk('path', { d: `M${-R * .7},${H * .12} C${-R * .78},${H * .26} ${-R * .78},${H * .36} ${-R * .72},${H * .44}`, stroke: 'rgba(255,255,255,.55)', 'stroke-width': 4, fill: 'none', 'stroke-linecap': 'round' }, g);
  mk('path', { d: `M${R * .9},${H * .14} C${R},${H * .34} ${R * .96},${H * .52} ${R * .8},${H * .68}`, stroke: 'rgba(255,255,255,.4)', 'stroke-width': 5, fill: 'none', 'stroke-linecap': 'round' }, g);
  mk('path', { d: bp, fill: 'none', stroke: 'rgba(255,255,255,.6)', 'stroke-width': 3 }, g);
  // espuma cremosa que sube por encima del borde: bultos del mismo color que se funden en una nube, con pliegues suaves
  const foamG = G(g);
  const dome = o.dome ?? 100;
  const fid = 'gf' + (++uid);
  const fg = mk('linearGradient', { id: fid, gradientUnits: 'userSpaceOnUse', x1: 0, y1: -dome - 30, x2: 0, y2: 34 }, defs);
  [[0, '#FFFDF2'], [.4, '#FFF6D6'], [.78, '#F6E6A6'], [1, '#E7CF7E']].forEach(([of, c]) => mk('stop', { offset: of, 'stop-color': c }, fg));
  const FF = `url(#${fid})`;
  mk('ellipse', { cx: 0, cy: 0, rx: R, ry: 32, fill: FF }, foamG);
  // fila baja (apoyada en el borde), fila media y copete
  const puffs = [[-168, -4, 44], [-118, -14, 56], [-55, -20, 62], [12, -22, 64], [78, -18, 60], [136, -10, 54], [178, -2, 36],
    [-120, -46, 46], [-62, -62, 56], [4, -70, 60], [68, -60, 54], [118, -42, 44], [-30, -98, 44], [34, -100, 42], [2, -122, 30]];
  const sh = G(foamG), hl = G(foamG);
  puffs.forEach(([x, y0, r]) => {
    const y = y0 * dome / 100;
    mk('ellipse', { cx: x, cy: y, rx: r, ry: r * .78, fill: FF }, foamG);
  });
  foamG.appendChild(sh); foamG.appendChild(hl);
  puffs.forEach(([x, y0, r], i) => {
    const y = y0 * dome / 100;
    if (i < 14) mk('path', { d: `M${f1(x - r * .8)},${f1(y + r * .42)} Q${f1(x)},${f1(y + r * .86)} ${f1(x + r * .8)},${f1(y + r * .42)}`, stroke: 'rgba(196,160,70,.45)', 'stroke-width': 4, fill: 'none', 'stroke-linecap': 'round', filter: 'url(#fSoft2)' }, sh);
    mk('ellipse', { cx: f1(x - r * .25), cy: f1(y - r * .32), rx: f1(r * .42), ry: f1(r * .22), fill: '#fff', opacity: .85, filter: 'url(#fSoft2)' }, hl);
  });
  // una gota de sorbete que resbala por fuera del borde (cremoso)
  mk('path', { d: `M${-R * .78},10 C${-R * .8},40 ${-R * .86},60 ${-R * .84},86 C${-R * .83},104 ${-R * .7},104 ${-R * .69},86 C${-R * .68},60 ${-R * .62},40 ${-R * .58},14 Z`, fill: FF }, foamG);
  mk('ellipse', { cx: -R * .79, cy: 80, rx: 5, ry: 9, fill: '#fff', opacity: .8 }, foamG);
  // poros finos de la espuma
  for (let i = 0; i < 50; i++) {
    const a = rnd2() * Math.PI, d = Math.sqrt(rnd2()), x = -Math.cos(a) * R * .85 * d, y = -Math.sin(a) * dome * .9 * d + 14 * rnd2(), r = 1.2 + rnd2() * 2.6;
    mk('circle', { cx: f1(x), cy: f1(y), r: f1(r), fill: 'none', stroke: 'rgba(190,150,50,.35)', 'stroke-width': 1 }, foamG);
  }
  // burbujas que estallan arriba (vivas)
  const pops = [...Array(7)].map(() => ({ e: mk('circle', { fill: 'none', stroke: 'rgba(255,255,255,.9)', 'stroke-width': 1.6 }, foamG), x: (rnd2() - .5) * R * 1.4, ph: rnd2() * 3, per: 1.1 + rnd2() }));
  // ralladura de limón: hebras finas y cortas, amarillo vivo con borde verdoso
  for (let i = 0; i < (o.zest ?? 70); i++) {
    const a = .15 + rnd2() * (Math.PI - .3), d = Math.sqrt(rnd2()) * .92, x = -Math.cos(a) * R * .8 * d, y = -Math.sin(a) * dome * 1.0 * d + 6;
    const L = 6 + rnd2() * 10, an = rnd2() * 3.14, dx = Math.cos(an) * L / 2, dy = Math.sin(an) * L / 2 * .6, bend = (rnd2() - .5) * 8;
    const d2 = `M${f1(x - dx)},${f1(y - dy)} Q${f1(x + bend)},${f1(y - bend * .5)} ${f1(x + dx)},${f1(y + dy)}`;
    mk('path', { d: d2, stroke: '#A88A10', 'stroke-width': 4.2, fill: 'none', 'stroke-linecap': 'round', opacity: .55 }, foamG);
    mk('path', { d: d2, stroke: rnd2() < .75 ? '#F8D21C' : '#E9E04A', 'stroke-width': 2.8, fill: 'none', 'stroke-linecap': 'round' }, foamG);
  }
  // borde de cristal por delante de la espuma
  mk('path', { d: `M${-R},0 A${R},32 0 0 0 ${R},0`, stroke: 'rgba(255,255,255,.85)', 'stroke-width': 4, fill: 'none' }, g);
  mk('path', { d: `M${-R * .75},20 A${R},32 0 0 0 ${-R * .1},31`, stroke: '#fff', 'stroke-width': 3, fill: 'none', opacity: .9 }, g);
  // rodaja de limón encajada en el borde
  if (o.slice !== false) {
    const lg = G(g, { transform: `translate(${R * .82},${-8}) rotate(-18)` });
    rodaja(lg, 0, 0, 74, true);
  }
  return {
    g, foam: foamG, R, H, fy,
    // nivel de llenado 0..1 (0: copa vacía) y espuma 0..1
    level(k, kf = 1) {
      lrect.setAttribute('y', f1(lerp(H + 4, -40, k)));
      foamG.setAttribute('opacity', f1(clamp(kf * 3)));
      foamG.setAttribute('transform', `translate(0,${f1((1 - kf) * 40)}) scale(${sc3(lerp(.85, 1, kf))},${sc3(Math.max(.05, kf))})`);
    },
    live(t) {
      for (const b of bub) {
        const k = ((t * b.v + b.ph) % (H - 30)), y = H - 40 - k, w = halfW(Math.max(0, y), R, H) * .8;
        b.e.setAttribute('cx', f1(b.x0 * w * .6 + Math.sin(t * 3 + b.ph) * b.wob)); b.e.setAttribute('cy', f1(y));
      }
      for (const q of pops) {
        const k = ((t + q.ph) % q.per) / q.per;
        q.e.setAttribute('cx', f1(q.x)); q.e.setAttribute('cy', f1(-dome * .5 * (1 - Math.abs(q.x) / R) - 6));
        q.e.setAttribute('r', f1(2 + k * 7)); q.e.setAttribute('opacity', f1(k < .7 ? .9 * (1 - k) : 0));
      }
    }
  };
}

// rodaja de limón (corte en perspectiva). half: con una muesca, como encajada en el borde
function rodaja(parent, x, y, r, half = false) {
  const g = G(parent, { transform: `translate(${x},${y})` });
  mk('ellipse', { cx: 0, cy: 6, rx: r, ry: r * .98, fill: '#C9970E' }, g);
  mk('ellipse', { cx: 0, cy: 0, rx: r, ry: r * .98, fill: K.peel }, g);
  mk('ellipse', { cx: 0, cy: 0, rx: r * .9, ry: r * .88, fill: K.pith }, g);
  mk('ellipse', { cx: 0, cy: 0, rx: r * .84, ry: r * .82, fill: 'url(#gLemonCut)' }, g);
  for (let i = 0; i < 9; i++) {
    const a0 = i / 9 * Math.PI * 2 + .12, a1 = (i + 1) / 9 * Math.PI * 2 - .12, rr = r * .78;
    mk('path', { d: `M${f1(Math.cos(a0) * r * .12)},${f1(Math.sin(a0) * r * .12)} L${f1(Math.cos(a0) * rr)},${f1(Math.sin(a0) * rr)} A${rr},${rr} 0 0 1 ${f1(Math.cos(a1) * rr)},${f1(Math.sin(a1) * rr)} Z`, fill: '#FBE06A', stroke: '#FFF3C0', 'stroke-width': 2 }, g);
    mk('ellipse', { cx: f1(Math.cos((a0 + a1) / 2) * rr * .55), cy: f1(Math.sin((a0 + a1) / 2) * rr * .55), rx: 5, ry: 10, transform: `rotate(${f1((a0 + a1) / 2 * 57.3 + 90)} ${f1(Math.cos((a0 + a1) / 2) * rr * .55)} ${f1(Math.sin((a0 + a1) / 2) * rr * .55)})`, fill: '#FFF6C0', opacity: .8 }, g);
  }
  mk('circle', { cx: 0, cy: 0, r: r * .1, fill: '#FFF6D6' }, g);
  mk('ellipse', { cx: -r * .35, cy: -r * .4, rx: r * .3, ry: r * .12, fill: '#fff', opacity: .55, transform: `rotate(-30 ${-r * .35} ${-r * .4})` }, g);
  return g;
}
// medio limón cortado y limón entero sobre la mesa
function limonMitad(parent, x, y, r, rot = 0) {
  const g = G(parent, { transform: `translate(${x},${y}) rotate(${rot})` });
  mk('ellipse', { cx: 10, cy: r * .9, rx: r * 1.25, ry: r * .25, fill: 'rgba(0,0,0,.4)', filter: 'url(#fSoft)' }, g);
  mk('path', { d: `M${-r},0 C${-r},${r * 1.1} ${r},${r * 1.1} ${r},0 Z`, fill: 'url(#gLemonSkin)' }, g);
  mk('ellipse', { cx: 0, cy: 0, rx: r, ry: r * .45, fill: K.peel }, g);
  mk('ellipse', { cx: 0, cy: 0, rx: r * .9, ry: r * .4, fill: K.pith }, g);
  mk('ellipse', { cx: 0, cy: 0, rx: r * .84, ry: r * .37, fill: 'url(#gLemonCut)' }, g);
  for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; mk('path', { d: `M0,0 L${f1(Math.cos(a) * r * .8)},${f1(Math.sin(a) * r * .36)}`, stroke: '#FFF3C0', 'stroke-width': 3 }, g); }
  mk('ellipse', { cx: -r * .3, cy: -r * .1, rx: r * .25, ry: r * .06, fill: '#fff', opacity: .7 }, g);
  return g;
}
function limonEntero(parent, x, y, r, rot = 0) {
  const g = G(parent, { transform: `translate(${x},${y}) rotate(${rot})` });
  mk('ellipse', { cx: 10, cy: r * .7, rx: r * 1.3, ry: r * .22, fill: 'rgba(0,0,0,.4)', filter: 'url(#fSoft)' }, g);
  mk('path', { d: `M${-r * 1.28},0 C${-r * 1.15},${-r * .75} ${r * 1.15},${-r * .75} ${r * 1.28},0 C${r * 1.15},${r * .75} ${-r * 1.15},${r * .75} ${-r * 1.28},0 Z`, fill: 'url(#gLemonSkin)' }, g);
  mk('ellipse', { cx: r * 1.3, cy: 0, rx: 9, ry: 7, fill: '#D9AE18' }, g);
  for (let i = 0; i < 26; i++) mk('circle', { cx: f1((rnd() - .5) * r * 1.9), cy: f1((rnd() - .5) * r * .9), r: 1.6, fill: '#E0B415', opacity: .7 }, g);
  mk('ellipse', { cx: -r * .35, cy: -r * .32, rx: r * .38, ry: r * .12, fill: '#fff', opacity: .55, transform: `rotate(-12 ${-r * .35} ${-r * .32})` }, g);
  return g;
}
// botella de cava inclinada: boca en (0,0), el cuerpo hacia +x
function botella(parent, len = 1200) {
  const g = G(parent);
  const E = len;
  // vidrio verde oscuro: cuello corto, hombro y cuerpo que sale del cuadro
  mk('path', { d: `M-2,-19 L150,-24 C215,-27 250,-60 300,-82 C330,-94 370,-98 420,-98 L${E},-98 Q${E + 14},-98 ${E + 14},-84 L${E + 14},84 Q${E + 14},98 ${E},98 L420,98 C370,98 330,94 300,82 C250,60 215,27 150,24 L-2,19 Z`, fill: 'url(#gBottle)' }, g);
  // cápsula dorada solo en el cuello
  mk('path', { d: 'M-2,-19 L150,-24 C185,-25 205,-34 222,-44 L222,44 C205,34 185,25 150,24 L-2,19 Z', fill: 'url(#gFoil)' }, g);
  mk('path', { d: 'M60,-21 L60,21 M120,-23 L120,23', stroke: 'rgba(120,85,10,.5)', 'stroke-width': 3 }, g);
  mk('rect', { x: -10, y: -21, width: 20, height: 42, rx: 7, fill: '#C9A13A' }, g);
  mk('rect', { x: 470, y: -92, width: 300, height: 184, fill: '#F4ECD6' }, g);
  mk('rect', { x: 490, y: -72, width: 260, height: 144, fill: 'none', stroke: '#C9A54A', 'stroke-width': 3 }, g);
  mk('path', { d: 'M14,-13 L150,-17 C215,-21 250,-54 300,-74 C330,-86 370,-88 420,-88 L' + (E - 20) + ',-88', stroke: 'rgba(255,255,255,.5)', 'stroke-width': 6, fill: 'none' }, g);
  return g;
}
// chorro de cava de la boca (x0,y0) al punto (x1,y1); devuelve live(t)
function chorro(parent, x0, y0, x1, y1, w = 16, dir = null) {
  const g = G(parent);
  const body = mk('path', { fill: 'url(#gCava)' }, g);
  const hi = mk('path', { stroke: 'rgba(255,255,255,.8)', 'stroke-width': 3, fill: 'none', 'stroke-linecap': 'round' }, g);
  const bb = [...Array(10)].map(() => mk('circle', { r: f1(1.5 + rnd() * 2.5), fill: 'rgba(255,255,255,.85)' }, g));
  const spl = [...Array(9)].map(() => ({ e: mk('circle', { fill: '#FFF6D0' }, g), a: -Math.PI * (.15 + rnd() * .7), v: 60 + rnd() * 80, ph: rnd() }));
  const pt = (k, t) => {
    const cx = dir ? x0 + dir[0] * 70 : lerp(x0, x1, .15) + 30, cy = dir ? y0 + dir[1] * 70 : y0 - 10;
    const u = 1 - k, x = u * u * x0 + 2 * u * k * cx + k * k * x1, y = u * u * y0 + 2 * u * k * cy + k * k * y1;
    return [x + Math.sin(t * 9 + k * 7) * 2.2 * k, y];
  };
  return t => {
    let L = '', Rr = '';
    const N = 18;
    for (let i = 0; i <= N; i++) {
      const k = i / N, [x, y] = pt(k, t), [x2, y2] = pt(Math.min(1, k + .01), t), dx = x2 - x, dy = y2 - y, l = Math.hypot(dx, dy) || 1;
      const ww = w * (1 - .45 * k) * (1 + .08 * Math.sin(t * 13 + k * 11)), nx = -dy / l * ww / 2, ny = dx / l * ww / 2;
      L += `${i ? 'L' : 'M'}${f1(x + nx)},${f1(y + ny)} `; Rr = `L${f1(x - nx)},${f1(y - ny)} ` + Rr;
    }
    body.setAttribute('d', L + Rr + 'Z');
    let h = ''; for (let i = 1; i < N - 1; i++) { const [x, y] = pt(i / N, t); h += `${i > 1 ? 'L' : 'M'}${f1(x - w * .18 * (1 - i / N))},${f1(y)} `; }
    hi.setAttribute('d', h);
    bb.forEach((e, i) => { const k = ((t * .9 + i / bb.length) % 1); const [x, y] = pt(k, t); e.setAttribute('cx', f1(x)); e.setAttribute('cy', f1(y)); });
    spl.forEach(s => { const k = ((t * 1.6 + s.ph) % 1); s.e.setAttribute('cx', f1(x1 + Math.cos(s.a) * s.v * k)); s.e.setAttribute('cy', f1(y1 + Math.sin(s.a) * s.v * k + 140 * k * k)); s.e.setAttribute('r', f1(3.2 * (1 - k))); s.e.setAttribute('opacity', f1(1 - k)); });
  };
}
// mesa oscura con brillo
function mesa(parent, y) {
  mk('rect', { x: 0, y, width: 1080, height: 1920 - y, fill: 'url(#gTable)' }, parent);
  mk('path', { d: `M0,${y} L1080,${y}`, stroke: 'rgba(255,230,160,.18)', 'stroke-width': 2 }, parent);
}

// ================= ILUSTRACIONES =================
// PROPUESTAS del plato (control/plato_a.png y plato_b.png): solo el bodegón, sin texto
ILL.prueba = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const lives = [];
  if (o.v === 'a') {
    // A · copa alta entera en tres cuartos, botella que vierte desde la derecha, limones en la mesa
    mesa(root, 1420);
    mk('ellipse', { cx: 520, cy: 1060, rx: 420, ry: 520, fill: 'url(#gGlow)' }, root);
    limonEntero(root, 190, 1500, 88, -10); limonMitad(root, 885, 1520, 104, 6);
    const C = copa(root, 520, 880, 1.1, { stem: 160, foot: 150 }); lives.push(C.live);
    const bg = G(root); tr(bg, 770, 560, -28); botella(bg);
    const ch = chorro(root, 772, 572, 610, 800, 34); lives.push(ch);
  } else {
    // B · plano corto: la parte alta de la copa muy cerca, la espuma ocupa el ancho y el chorro cae por la izquierda
    mk('ellipse', { cx: 540, cy: 1000, rx: 520, ry: 600, fill: 'url(#gGlow)' }, root);
    const C = copa(root, 560, 930, 2.05, { stem: 170, foot: 150, drops: 70, noShadow: true }); lives.push(C.live);
    const bg = G(root); tr(bg, 300, 560, -150); mk('g', {}, bg); botella(bg);
    const ch = chorro(root, 296, 572, 480, 800, 40); lives.push(ch);
  }
  return (lt, D, t) => lives.forEach(f => f(t));
};
// escena vacía: solo para renderizar las propuestas del plato (control/plato_a.png y plato_b.png)
SCENES.vacio = () => {};

// ================= escenas propias =================
SCENES.gancho = ({ s, add }) => {
  // cortes del gancho, sacados de la voz: «al» (≈1 s, primer plano del chorro), «con» (copa desde abajo) y «cremoso» (ralladura)
  if (s.words && s.words.length) {
    const w = s.words.map(x => x.w.toLowerCase().replace(/[^a-záéíóúñ]/g, ''));
    const z = w.indexOf('al'), a = w.indexOf('con'), b = w.indexOf('cremoso');
    if (z > 0 && a > z && b > a) s.illus.cuts = [Math.min(.85, s.words[z].start - s.start - .05), s.words[a].start - s.start - .05, s.words[b].start - s.start - .05];
  }
  add(s.badge, 'rn', '', { instant: true });
  add(md(s.title), 'c title hk', 'top:300px;padding:0 30px', { instant: true });
  add(`<span>${s.sub}</span>`, 'c sub hk', 'top:540px', { instant: true });
};
SCENES.cierre = ({ s, add, anims }) => {
  add(md(s.title), 'c title', 'top:205px;padding:0 40px;font-size:104px', { at: .05, dy: 60 });
  const cw = add('', 'chips', 'left:50px;right:50px;top:445px', { at: 0, raw: true });
  const ch = div('chip cta', chipHTML(s.chip), null, cw); anims.push([ch, { at: .3, scale: .6, dy: 20 }]);
};

// ---- piezas de los pasos ----
const marca = (parent, ok) => {
  const g = G(parent, { opacity: 0 });
  mk('circle', { cx: 0, cy: 0, r: 58, fill: ok ? '#2E9E5B' : '#C8372B', stroke: '#FFF9EA', 'stroke-width': 6 }, g);
  mk('path', { d: ok ? 'M-26,2 L-8,22 L28,-20' : 'M-22,-22 L22,22 M22,-22 L-22,22', stroke: '#FFF9EA', 'stroke-width': 13, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
  return g;
};
const showMarca = (m, x, y, lt, at) => { const k = eBack(p(lt, at, .45)); vis(m, p(lt, at, .15)); m.setAttribute('transform', `translate(${x},${y}) scale(${f1(Math.max(.01, k))})`); };
const vaho = (parent, n = 3, w = 26) => { const gg = G(parent, { filter: 'url(#fSoft)' }); return [...Array(n)].map(() => mk('path', { fill: 'none', stroke: 'rgba(225,240,255,.45)', 'stroke-width': w, 'stroke-linecap': 'round' }, gg)); };
// vaho frío: cae y se extiende hacia abajo (el frío baja)
const moverVaho = (paths, xs, base, t, h = 160) => paths.forEach((e, i) => {
  const o = t * 40 + i * 70; let d = `M${xs[i]},${base}`;
  for (let y = 0; y < h; y += 16) d += ` L${f1(xs[i] + Math.sin((y + o) / 40 + i) * 22 * (y / h) + (i - 1) * y * .5)},${f1(base + y)}`;
  e.setAttribute('d', d); e.setAttribute('opacity', f1(.5 + .35 * Math.sin(t * 1.2 + i)));
});
// tarrina de helado de limón, abierta, con escarcha
function tarrina(parent, x, y, s = 1) {
  const g = G(parent); tr(g, x, y, 0, s);
  mk('ellipse', { cx: 8, cy: 230, rx: 170, ry: 30, fill: 'rgba(0,0,0,.4)', filter: 'url(#fSoft)' }, g);
  mk('path', { d: 'M-160,0 L-135,220 A135,28 0 0 0 135,220 L160,0 Z', fill: '#F7F3EA' }, g);
  mk('path', { d: 'M-152,70 L-142,160 A142,28 0 0 0 142,160 L152,70 A152,30 0 0 1 -152,70 Z', fill: '#F2C21A' }, g);
  svgText(g, 0, 112, 'HELADO', 30, { fill: '#5A4300', ls: 1 }); svgText(g, 0, 146, 'DE LIMÓN', 26, { fill: '#5A4300', ls: 1 });
  mk('path', { d: 'M-160,0 L-135,220', stroke: 'rgba(255,255,255,.9)', 'stroke-width': 8 }, g);
  mk('ellipse', { cx: 0, cy: 0, rx: 160, ry: 36, fill: '#EDE6D6' }, g);
  mk('ellipse', { cx: 0, cy: 4, rx: 146, ry: 30, fill: 'url(#gSorb)' }, g);
  // marcas de cuchara en el helado (bolas sacadas) y cristales
  [[-60, 0, 50], [40, 6, 56], [-5, -8, 40]].forEach(([a, b, r]) => {
    mk('path', { d: `M${a - r},${b} A${r},${r * .45} 0 0 0 ${a + r},${b}`, stroke: '#D9B84C', 'stroke-width': 5, fill: 'none', opacity: .7 }, g);
    mk('path', { d: `M${a - r * .7},${b - 6} A${r * .7},${r * .3} 0 0 0 ${a + r * .6},${b - 6}`, stroke: '#FFF8DC', 'stroke-width': 4, fill: 'none' }, g);
  });
  for (let i = 0; i < 18; i++) mk('circle', { cx: f1((rnd() - .5) * 250), cy: f1((rnd() - .5) * 40), r: 2, fill: '#fff', opacity: .9 }, g);
  // escarcha en el borde
  mk('ellipse', { cx: 0, cy: 0, rx: 160, ry: 36, fill: 'none', stroke: 'rgba(255,255,255,.9)', 'stroke-width': 5, 'stroke-dasharray': '3 9' }, g);
  return g;
}
// botella de pie (boca arriba), con escarcha y gotas si fría
function botellaPie(parent, x, y, s = 1, frost = true) {
  const g = G(parent); tr(g, x, y, 0, s);
  const b = G(g, { transform: 'rotate(90)' }); botella(b, 680);
  if (frost) for (let i = 0; i < 30; i++) {
    const yy = 320 + rnd() * 360, xx = (rnd() * 2 - 1) * 85, r = 2 + rnd() * 5;
    mk('circle', { cx: f1(xx), cy: f1(yy), r: f1(r), fill: 'rgba(255,255,255,.25)', stroke: 'rgba(255,255,255,.8)', 'stroke-width': 1 }, g);
  }
  return g;
}
// cubitero con hielo
function cubitero(parent, x, y, s = 1) {
  const g = G(parent); tr(g, x, y, 0, s);
  const back = G(g), front = G(g); tr(front, x, y, 0, s); parent.appendChild(front);
  mk('path', { d: 'M-170,0 L-140,260 A140,30 0 0 0 140,260 L170,0 Z', fill: 'url(#gSteelB)' }, front);
  mk('ellipse', { cx: 0, cy: 0, rx: 170, ry: 36, fill: '#5d6a7a' }, back);
  mk('ellipse', { cx: 0, cy: 0, rx: 170, ry: 36, fill: 'none', stroke: '#E8EEF4', 'stroke-width': 6 }, front);
  // cubitos
  const cubes = G(back);
  [[-110, -6], [-50, -18], [20, -14], [90, -8], [-80, 12], [60, 14], [130, 6]].forEach(([a, b], i) => {
    const cg = G(cubes, { transform: `translate(${a},${b}) rotate(${i * 23})` });
    mk('rect', { x: -26, y: -22, width: 52, height: 44, rx: 9, fill: 'rgba(220,240,255,.85)', stroke: '#fff', 'stroke-width': 2 }, cg);
    mk('path', { d: 'M-16,-12 L8,-14', stroke: '#fff', 'stroke-width': 4, 'stroke-linecap': 'round' }, cg);
  });
  for (let i = 0; i < 20; i++) mk('circle', { cx: f1((rnd() * 2 - 1) * 140), cy: f1(40 + rnd() * 200), r: f1(2 + rnd() * 4), fill: 'rgba(255,255,255,.3)', stroke: 'rgba(255,255,255,.8)', 'stroke-width': 1 }, front);
  return { g, back, front };
}
// batidora de vaso: jarra de cristal con mezcla, cuchillas y motor
function batidora(parent, x, y, s = 1, noBase = false) {
  const g = G(parent); tr(g, x, y, 0, s);
  const defs = parent.ownerSVGElement.querySelector('defs');
  if (!noBase) mk('ellipse', { cx: 10, cy: 470, rx: 210, ry: 32, fill: 'rgba(0,0,0,.45)', filter: 'url(#fSoft)' }, g);
  if (!noBase) {
    mk('path', { d: 'M-170,330 L170,330 L190,470 L-190,470 Z', fill: '#2B2F38' }, g);
    mk('path', { d: 'M-150,350 L150,350', stroke: '#596070', 'stroke-width': 6 }, g);
    mk('circle', { cx: 0, cy: 410, r: 24, fill: '#C8372B', stroke: '#fff', 'stroke-width': 3 }, g);
  }
  const jar = 'M-170,-180 L170,-180 L130,320 L-130,320 Z';
  const id = 'jr' + (++uid), c = mk('clipPath', { id }, defs); mk('path', { d: jar }, c);
  const mix = G(g, { 'clip-path': `url(#${id})` });
  const lvl = mk('rect', { x: -200, y: 20, width: 400, height: 320, fill: 'url(#gSorb)' }, mix);
  const top = mk('ellipse', { cx: 0, cy: 20, rx: 160, ry: 22, fill: '#FFF6D6' }, mix);
  const swirl = G(mix);
  const sw = [...Array(6)].map((_, i) => mk('path', { stroke: 'rgba(255,250,230,.75)', 'stroke-width': 7, fill: 'none', 'stroke-linecap': 'round' }, swirl));
  const ice = G(mix, { filter: 'url(#fIce)', opacity: .5 }); mk('rect', { x: -200, y: -200, width: 400, height: 540 }, ice);
  // cuchillas
  const bl = G(g); mk('rect', { x: -6, y: 270, width: 12, height: 50, fill: '#9aa3ad' }, g);
  mk('path', { d: 'M-70,0 L70,0 M0,-16 L0,16', stroke: '#DDE3E8', 'stroke-width': 10, 'stroke-linecap': 'round' }, bl);
  mk('path', { d: jar, fill: 'rgba(255,255,255,.08)', stroke: 'rgba(255,255,255,.75)', 'stroke-width': 5 }, g);
  mk('path', { d: 'M-150,-160 L-116,290', stroke: 'rgba(255,255,255,.55)', 'stroke-width': 12, 'stroke-linecap': 'round' }, g);
  mk('path', { d: 'M170,-120 C260,-110 270,160 150,200', stroke: 'rgba(255,255,255,.75)', 'stroke-width': 22, fill: 'none' }, g);
  mk('rect', { x: -180, y: -210, width: 360, height: 40, rx: 14, fill: '#2B2F38' }, g);
  return {
    g, set(t, spin, fill = 1) {
      const yTop = lerp(300, 10, fill);
      lvl.setAttribute('y', f1(yTop)); top.setAttribute('cy', f1(yTop)); top.setAttribute('opacity', fill > .05 ? 1 : 0);
      bl.setAttribute('transform', `translate(0,295) scale(${sc3(Math.cos(t * 40 * spin) * .9 + (spin ? 0 : 1) * .1)},1)`);
      sw.forEach((e, i) => {
        const yy = yTop + 40 + i * 45, a = t * 9 * spin + i * 1.3, r = 110 - i * 6;
        e.setAttribute('d', `M${f1(Math.cos(a) * r)},${f1(yy + Math.sin(a) * 10)} Q0,${f1(yy + 24 * Math.sin(a + 1))} ${f1(-Math.cos(a) * r)},${f1(yy - Math.sin(a) * 10)}`);
        e.setAttribute('opacity', spin ? .8 : .25);
      });
      g.setAttribute('transform', `translate(${f1(x + (spin ? Math.sin(t * 60) * 2.5 : 0))},${f1(y)}) scale(${sc3(s)})`);
    }
  };
}

// ================= ILUSTRACIONES DE LA HISTORIA =================
// GANCHO y CIERRE: la copa A. Gancho: plano general con el chorro (0 s), corte al primer plano de la espuma con la ralladura cayendo
// (primer corte) y corte a la copa sola, más cerca y desde un poco más abajo (segundo corte). Sin acercamientos de cámara.
ILL.copa = (box, o) => {
  const hook = o.mode === 'hook', svg = page(box, DEFS);
  const cuts = o.cuts || [1.0, 1.7, 3.3];
  const lives = [];
  // plano 1: general
  const P1 = G(svg);
  const rim = hook ? 950 : 930;
  mesa(P1, rim + 540);
  mk('ellipse', { cx: 520, cy: rim + 180, rx: 420, ry: 520, fill: 'url(#gGlow)' }, P1);
  limonEntero(P1, 190, rim + 620, 88, -10); limonMitad(P1, 885, rim + 640, 104, 6);
  const C1 = copa(P1, 520, rim, hook ? 1.0 : 1.06, { stem: 150, foot: 150 });
  // el chorro sale por la boca, en la dirección del cuello, y la boca de la botella lo tapa por encima
  const ch1 = chorro(P1, 728, rim - 221, 602, rim - 80, 30, [-.91, .41]);
  const bgm = G(P1, { mask: 'url(#mEdgeR)' }), bg = G(bgm); tr(bg, 735, rim - 225, -24); botella(bg);
  let frameR = null, P2 = null, P3 = null, P4 = null, C2, C3, C4, ch2, ch4, zest = [];
  if (hook) {
    // plano 1b: primer plano del chorro cayendo en la espuma (la propuesta B)
    const card = clip(svg, c => mk('rect', { x: 60, y: 620, width: 960, height: 960, rx: 48 }, c));
    P4 = G(svg, { 'clip-path': card });
    mk('rect', { x: 60, y: 620, width: 960, height: 960, fill: '#101c3c' }, P4);
    mk('ellipse', { cx: 540, cy: 1000, rx: 520, ry: 600, fill: 'url(#gGlow)' }, P4);
    C4 = copa(P4, 560, 1010, 2.05, { stem: 170, foot: 150, drops: 70, noShadow: true, seed: 3 });
    ch4 = chorro(P4, 337, 804, 490, 900, 34, [.87, .5]);
    const bg4 = G(P4); tr(bg4, 330, 800, -150); botella(bg4);
    // plano 2: primer plano de la espuma, la ralladura cae
    P2 = G(svg, { 'clip-path': card });
    mk('rect', { x: 60, y: 620, width: 960, height: 960, fill: '#101c3c' }, P2);
    mk('ellipse', { cx: 540, cy: 1050, rx: 520, ry: 600, fill: 'url(#gGlow)' }, P2);
    C2 = copa(P2, 560, 1070, 2.0, { stem: 170, foot: 150, drops: 70, noShadow: true, zest: 90 });
    zest = [...Array(36)].map(() => ({ e: mk('path', { stroke: '#F8D21C', 'stroke-width': 5, 'stroke-linecap': 'round', fill: 'none' }, P2), x: 330 + rnd() * 420, ph: rnd(), v: .7 + rnd() * .5, r: rnd() * 6 }));
    frameR = mk('rect', { x: 60, y: 620, width: 960, height: 960, rx: 48, fill: 'none', stroke: 'rgba(255,249,234,.85)', 'stroke-width': 6 }, svg);
    // plano 3: la copa sola, más cerca y desde abajo, con vaho frío
    P3 = G(svg);
    mesa(P3, 1710);
    mk('ellipse', { cx: 540, cy: 1150, rx: 470, ry: 560, fill: 'url(#gGlow)' }, P3);
    C3 = copa(P3, 540, 900, 1.15, { stem: 120, foot: 150, seed: 11 });
    ch2 = vaho(P3, 3, 30);
  }
  return (lt, D, t) => {
    // planos: 0 general · 1 chorro de cerca · 2 copa desde abajo · 3 ralladura de cerca
    const ph = !hook ? 0 : lt < cuts[0] ? 0 : lt < cuts[1] ? 1 : lt < cuts[2] ? 2 : 3;
    vis(P1, ph === 0 ? 1 : 0);
    if (ph === 0) { C1.live(t); ch1(t); if (!hook) appear(P1, lt); }
    if (hook) {
      vis(P4, ph === 1 ? 1 : 0); vis(P3, ph === 2 ? 1 : 0); vis(P2, ph === 3 ? 1 : 0); vis(frameR, ph === 1 || ph === 3 ? 1 : 0);
      if (ph === 1) { C4.live(t); ch4(t); }
      if (ph === 3) {
        C2.live(t);
        zest.forEach(z => { const k = (t * z.v + z.ph) % 1, y = lerp(630, 1020, k), x = z.x + Math.sin(t * 2 + z.ph * 9) * 14; z.e.setAttribute('d', `M${f1(x)},${f1(y)} q6,-4 12,${f1(z.r - 3)}`); z.e.setAttribute('opacity', f1(k < .85 ? 1 : (1 - k) * 6)); });
      }
      if (ph === 2) { C3.live(t); moverVaho(ch2, [390, 540, 690], 1660, t, 150); }
    }
  };
};

// PASO 1 · los 3 ingredientes: tarrina de helado, botella de cava y limón con su ralladura
ILL.ingred = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  mesa(root, 1300);
  const a = G(root), b = G(root), c = G(root);
  tarrina(a, 250, 1080, .95);
  botellaPie(b, 560, 755, .76, false);
  limonEntero(c, 830, 1230, 92, -8); rodaja(c, 860, 1110, 58);
  const its = [[a, .12], [b, .38], [c, .72]];
  return (lt, D, t) => {
    its.forEach(([g, at]) => { const k = p(lt, D * at - .3, .5); g.setAttribute('opacity', f1(clamp(k * 3))); g.setAttribute('transform', `translate(0,${f1((1 - eBack(k)) * 80)})`); });
  };
};
// PASO 2 · todo muy frío: la botella en el cubitero con hielo y la tarrina recién sacada del congelador, con vaho frío
ILL.frio = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  mesa(root, 1330);
  const cu = cubitero(root, 330, 1080, .95);
  const bot = G(root); botellaPie(bot, 330, 780, .62, true); root.appendChild(cu.front);
  const ta = tarrina(root, 780, 1110, .82);
  const v1 = vaho(root, 3, 24), v2 = vaho(root, 3, 24);
  const m = marca(root, true);
  // viñeta: con el cava templado, el helado se deshace (copa aguada, sin espuma)
  const ins = G(root);
  mk('rect', { x: 730, y: 700, width: 260, height: 300, rx: 30, fill: '#0B1530', stroke: '#C8372B', 'stroke-width': 6 }, ins);
  const C = copa(ins, 860, 790, .27, { stem: 140, foot: 140, slice: false, zest: 0, drops: 0, bubbles: 0, dome: 0, noShadow: true });
  C.level(.55, 0.001);
  const mNo = marca(ins, false);
  return (lt, D, t) => {
    appear(root, lt);
    moverVaho(v1, [700, 780, 860], 1100, t, 150); moverVaho(v2, [250, 330, 410], 1090, t, 150);
    showMarca(m, 560, 880, lt, D * .25);
    vis(ins, p(lt, D * .55, .35)); showMarca(mNo, 965, 725, lt, D * .62);
  };
};
// PASO 3 · bate lo justo: la batidora gira unos segundos y para; viñeta «si te pasas» con un sorbete aguado
ILL.bate = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  mesa(root, 1420);
  const B = batidora(root, 470, 900, .95);
  // viñeta: si te pasas, queda líquido
  const ins = G(root);
  mk('rect', { x: 740, y: 760, width: 280, height: 330, rx: 30, fill: '#0B1530', stroke: '#C8372B', 'stroke-width': 6 }, ins);
  const C = copa(ins, 880, 900, .3, { stem: 140, foot: 140, slice: false, zest: 0, drops: 0, bubbles: 0, dome: 0, noShadow: true });
  C.level(.62, 0.001);
  const mNo = marca(ins, false);
  return (lt, D, t) => {
    appear(root, lt);
    const spin = lt > D * .2 && lt < D * .55 ? 1 : 0;
    B.set(t, spin, 1);
    const k = p(lt, D * .6, .4); vis(ins, k); showMarca(mNo, 972, 795, lt, D * .7);
  };
};
// PASO 4 · sírvelo al momento: la jarra llena la copa, sube la espuma y cae la ralladura
ILL.sirve = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  mesa(root, 1330);
  const C = copa(root, 640, 800, .72, { stem: 130, foot: 140, seed: 5 });
  const jg = G(root); const J = batidora(G(jg), 0, 0, .42, true);
  const pour = mk('path', { fill: 'url(#gSorb)' }, root);
  const zest = [...Array(26)].map(() => ({ e: mk('path', { stroke: '#F8D21C', 'stroke-width': 4.5, 'stroke-linecap': 'round', fill: 'none' }, root), x: 560 + rnd() * 160, ph: rnd(), v: .8 + rnd() * .4 }));
  const m = marca(root, true);
  return (lt, D, t) => {
    appear(root, lt);
    const k = eInOut(p(lt, .3, D * .5)), f = p(lt, D * .5, D * .2);
    C.level(k, f); C.live(t);
    J.set(t, 0, .75 - k * .55);
    // la jarra (sin el motor) entra inclinada por la izquierda y vierte; luego se va
    const out = p(lt, D * .55, .5), jx = 400 - out * 120, jy = 720 - out * 40, th = 62 - out * 30;
    jg.setAttribute('transform', `translate(${f1(jx)},${f1(jy)}) rotate(${f1(th)})`); vis(jg, 1 - out * 1.4);
    const a = th * Math.PI / 180, sx = jx + 71 * Math.cos(a) + 76 * Math.sin(a), sy = jy + 71 * Math.sin(a) - 76 * Math.cos(a);
    const on = k > 0 && k < .98 && !out, ly = 800 + 520 * .72 * (1 - k);
    pour.setAttribute('d', on ? `M${f1(sx - 2)},${f1(sy - 12)} C${f1(sx + 50)},${f1(sy - 14)} 636,${f1(sy + 10)} 632,${f1(sy + 90)} L630,${f1(ly)} L650,${f1(ly)} L650,${f1(sy + 90)} C652,${f1(sy - 10)} ${f1(sx + 40)},${f1(sy + 12)} ${f1(sx + 2)},${f1(sy + 10)} Z` : '');
    zest.forEach(z => { const kk = (t * z.v + z.ph) % 1, y = lerp(660, 740, kk); vis(z.e, f > .6 ? (kk < .85 ? 1 : (1 - kk) * 6) : 0); z.e.setAttribute('d', `M${f1(z.x)},${f1(y)} q5,-3 10,2`); });
    showMarca(m, 900, 1100, lt, D * .8);
  };
};
