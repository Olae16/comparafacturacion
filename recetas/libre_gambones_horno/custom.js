// Gambones al horno (prueba libre) — ilustraciones, escenas y fondo propios.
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
const appear = (g, lt, instant) => {
  if (instant) { g.setAttribute('opacity', 1); return; }
  g.setAttribute('opacity', f1(clamp(p(lt, 0, .25))));
  g.setAttribute('transform', `translate(0,${f1((1 - eBack(p(lt, 0, .55))) * 70)})`);
};
const vis = (el, on) => el.setAttribute('opacity', on > 0 ? f1(Math.min(1, on)) : 0);

// ---- colores ----
const K = {
  raw: '#8F9DA6', rawBand: '#66737C', rawHead: '#7E8C95',
  ck: '#F47A3C', ckBand: '#D2401F', ckHead: '#E35A2B',
  dry: '#B56A40', dryBand: '#7E3A1E', dryHead: '#9E5230',
  meat: '#FFF3EA', meatStripe: '#F39A72', meatRaw: '#B9BDC0', meatRawStripe: '#9BA1A6',
  glaze: '#F4ECDF', glazeIn: '#E9DDCA', blue: '#2F5E8C', juice: '#D9A441',
  leaf: '#5FA83A', leafDark: '#3E7F24', garlic: '#F7F1E1', red: '#D63A22', cream: '#FFF4E8', steel: '#c9cfd5'
};
const DEFS = `
<radialGradient id="gShade" cx=".38" cy=".3" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset=".8" stop-color="#000" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".32"/></radialGradient>
<radialGradient id="gJuice" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#E9B85A" stop-opacity=".95"/><stop offset=".7" stop-color="#C98F2E" stop-opacity=".85"/><stop offset="1" stop-color="#A9731F" stop-opacity=".0"/></radialGradient>
<linearGradient id="gRim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".5" stop-color="${K.glaze}"/><stop offset="1" stop-color="#C9BBA4"/></linearGradient>
<linearGradient id="gSteel" x1="0" x2="1"><stop offset="0" stop-color="#6f767d"/><stop offset=".3" stop-color="#c9cfd5"/><stop offset=".55" stop-color="#eef1f3"/><stop offset="1" stop-color="#7d848b"/></linearGradient>
<linearGradient id="gOven" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4f54"/><stop offset="1" stop-color="#25292c"/></linearGradient>
<radialGradient id="gGlow" cx=".5" cy=".6" r=".7"><stop offset="0" stop-color="#FFB25C"/><stop offset=".6" stop-color="#E0642A"/><stop offset="1" stop-color="#5a2210"/></radialGradient>
<linearGradient id="gStone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B9B2A3"/><stop offset="1" stop-color="#6f685c"/></linearGradient>`;

// ---- fondo: chispas de calor muy tenues que suben, siempre dentro del cuadro y detrás de todo ----
(() => {
  const DECO = document.getElementById('deco');
  const vv = [...Array(9)].map(() => { const r = 80 + rnd() * 100; return { d: div('chis', null, `width:${r * 2}px;height:${r * 2}px`, DECO), x: 270 + rnd() * 540, r, v: 22 + rnd() * 20, ph: rnd() * 2000 }; });
  window.ON_RENDER = t => {
    for (const b of vv) {
      const k = ((t * b.v + b.ph) % 1200) / 1200, y = lerp(1500, 300, k);
      b.d.style.transform = `translate(${f1(b.x - b.r + Math.sin(t * .5 + b.ph) * 30)}px,${f1(y - b.r)}px)`;
      b.d.style.opacity = f1(Math.sin(Math.PI * k));
    }
  };
})();

// ---- escenas propias ----
SCENES.gancho = ({ s, add }) => {
  add(s.badge, 'rn', '', { instant: true });
  add(md(s.title), 'c title hk', 'top:296px;padding:0 30px', { instant: true });
  add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1540px', { instant: true });
};
SCENES.cierre = ({ s, add, anims }) => {
  add(md(s.title), 'c title', 'top:262px;padding:0 50px;font-size:108px', { at: .05, dy: 60 });
  const cw = add('', 'chips', 'left:50px;right:50px;top:516px', { at: 0, raw: true });
  const ch = div('chip cta', chipHTML(s.chip), null, cw); anims.push([ch, { at: .3, scale: .6, dy: 20 }]);
  add(md(s.sub), 'c sub', 'top:632px;padding:0 70px', { at: .5 });
};

// ---- GAMBÓN de perfil en tres cuartos: cabeza a la izquierda, cola a la derecha, lomo arriba ----
// opt: s (escala), curl (curvatura), peel (nº de anillos pelados desde la cola: carne a la vista), flip
// set(cook, dry, meatCook): cook 0 crudo (gris) -> 1 hecho (naranja); dry 0..1 reseco; meatCook 0 translúcida -> 1 blanca
function gambon(parent, x, y, opt = {}) {
  const s = opt.s || 1, N = 6, L = 40, curl = opt.curl ?? .55, peel = opt.peel || 0;
  const g = G(parent, { transform: `translate(${f1(x)},${f1(y)}) rotate(${f1(opt.rot || 0)}) scale(${f1((opt.flip ? -1 : 1) * s * 100) / 100},${f1(s * 100) / 100})` });
  const body = G(g);
  // columna: segmentos que van girando hacia abajo
  const segs = []; let px = -8, py = 0, a = -.5;
  for (let i = 0; i < N; i++) { const w = 98 * (1 - i * .1); px += Math.cos(a) * 34; py += Math.sin(a) * 34; segs.push({ x: px, y: py, a, w }); a += curl * .55; }
  const end = segs[N - 1];
  // sombra en el plato
  mk('ellipse', { cx: 40, cy: 52, rx: 200, ry: 26, fill: 'rgba(0,0,0,.28)' }, body);
  // antenas y patas (detrás)
  const ant = G(body);
  ant.innerHTML = `<path d="M-150,-20 C-200,-80 -240,-96 -270,-88" fill="none" stroke="#b5461f" stroke-width="4" stroke-linecap="round"/><path d="M-148,-14 C-210,-56 -250,-40 -275,-14" fill="none" stroke="#b5461f" stroke-width="3" stroke-linecap="round"/>`;
  const legs = G(body);
  for (let i = 0; i < 5; i++) mk('path', { d: `M${-40 - i * 18},22 q-6,30 -22,40`, stroke: '#c2522a', 'stroke-width': 5, 'stroke-linecap': 'round', fill: 'none' }, legs);
  for (let i = 0; i < 4; i++) { const sg = segs[i]; mk('path', { d: `M${f1(sg.x)},${f1(sg.y + sg.w * .4)} q4,22 -6,30`, stroke: '#c2522a', 'stroke-width': 5, 'stroke-linecap': 'round', fill: 'none' }, legs); }
  // cola en abanico
  const tail = G(body, { transform: `translate(${f1(end.x + Math.cos(end.a) * 26)},${f1(end.y + Math.sin(end.a) * 26)}) rotate(${f1(end.a * 57.3)})` });
  const tailEls = [-28, 0, 28].map(r => mk('path', { d: 'M0,0 C14,-14 44,-20 58,-4 C46,6 20,12 0,0Z', transform: `rotate(${r})`, stroke: 'rgba(90,30,10,.5)', 'stroke-width': 3 }, tail));
  // cuerpo continuo bajo los anillos (para que no parezcan cuentas sueltas)
  const spine = mk('path', { d: 'M-10,0 ' + segs.slice(0, Math.max(1, N - peel - 1)).map(sg => `L${f1(sg.x)},${f1(sg.y)}`).join(' '), fill: 'none', 'stroke-width': 56, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, body);
  // anillos (de la cola hacia la cabeza, para que se solapen bien)
  const rings = [];
  for (let i = N - 1; i >= 0; i--) {
    const sg = segs[i], rg = G(body, { transform: `translate(${f1(sg.x)},${f1(sg.y)}) rotate(${f1(sg.a * 57.3)})` }), pe = i >= N - peel;
    const band = mk('ellipse', { cx: 7, cy: 0, rx: 26, ry: f1(sg.w * .52) }, rg);
    const main = mk('ellipse', { cx: -1, cy: 0, rx: 24, ry: f1(sg.w * .48) }, rg);
    mk('ellipse', { cx: -1, cy: 0, rx: 24, ry: f1(sg.w * .48), fill: 'url(#gShade)' }, rg);
    const hi = mk('ellipse', { cx: -6, cy: f1(-sg.w * .3), rx: 13, ry: 5, fill: '#fff', opacity: pe ? .8 : .55 }, rg);
    rings.push({ band, main, pe, hi });
  }
  // cabeza (caparazón) con rostro, ojo y brillo
  const head = mk('path', { d: 'M8,-40 C-40,-58 -120,-46 -158,-22 L-200,-34 L-166,-8 C-150,22 -90,44 -20,42 C10,40 22,0 8,-40Z', stroke: 'rgba(90,30,10,.55)', 'stroke-width': 4 }, body);
  mk('path', { d: 'M8,-40 C-40,-58 -120,-46 -158,-22 L-200,-34 L-166,-8 C-150,22 -90,44 -20,42 C10,40 22,0 8,-40Z', fill: 'url(#gShade)' }, body);
  mk('path', { d: 'M-20,-36 C-60,-44 -110,-36 -140,-20', fill: 'none', stroke: '#fff', 'stroke-width': 7, 'stroke-linecap': 'round', opacity: .5 }, body);
  mk('circle', { cx: -150, cy: -10, r: 9, fill: '#1a0f0a' }, body); mk('circle', { cx: -153, cy: -13, r: 3, fill: '#fff' }, body);
  // perejil y sal gruesa encima (opcional, se muestran con dress)
  const dressG = G(body), herbs = [], salt = [];
  for (let i = 0; i < 12; i++) { const sg = segs[i % N], hx = i < 8 ? sg.x + (rnd() - .5) * 20 : -40 - rnd() * 90, hy = (i < 8 ? sg.y - sg.w * .35 : -38) + (rnd() - .5) * 14; herbs.push(mk('rect', { x: f1(hx), y: f1(hy), width: f1(9 + rnd() * 6), height: f1(6 + rnd() * 3), rx: 2, fill: rnd() < .5 ? K.leaf : K.leafDark, transform: `rotate(${f1(rnd() * 90)} ${f1(hx)} ${f1(hy)})` }, dressG)); }
  for (let i = 0; i < 9; i++) { const sg = segs[i % N], hx = i < 6 ? sg.x + (rnd() - .5) * 18 : -30 - rnd() * 100, hy = (i < 6 ? sg.y - sg.w * .3 : -42) + (rnd() - .5) * 12; salt.push(mk('rect', { x: f1(hx), y: f1(hy), width: 8, height: 8, rx: 1.5, fill: '#fff', transform: `rotate(${f1(rnd() * 90)} ${f1(hx)} ${f1(hy)})` }, dressG)); }
  const A = {
    g, x, y, rot: opt.rot || 0, s,
    set(cook, dry = 0, mc = cook) {
      const sh = hexMix(hexMix(K.raw, K.ck, cook), K.dry, dry), bd = hexMix(hexMix(K.rawBand, K.ckBand, cook), K.dryBand, dry), hd = hexMix(hexMix(K.rawHead, K.ckHead, cook), K.dryHead, dry);
      const mt = hexMix(K.meatRaw, K.meat, mc), ms = hexMix(K.meatRawStripe, K.meatStripe, mc);
      spine.setAttribute('stroke', bd);
      rings.forEach(r => { r.main.setAttribute('fill', r.pe ? mt : sh); r.band.setAttribute('fill', r.pe ? ms : bd); r.hi.setAttribute('opacity', f1((r.pe ? .85 : .55) * (1 - dry * .8))); });
      head.setAttribute('fill', hd); tailEls.forEach(e => e.setAttribute('fill', bd));
    },
    dress(h, sl) { herbs.forEach((e, i) => vis(e, clamp(h * 12 - i))); salt.forEach((e, i) => vis(e, clamp(sl * 9 - i))); }
  };
  A.set(opt.cook ?? 1); A.dress(opt.herbs ?? 0, opt.salt ?? 0);
  return A;
}
const estrella = 'M0,-22 L5,-5 L22,0 L5,5 L0,22 L-5,5 L-22,0 L-5,-5Z';
// temporizador redondo con cifra en Inter 800 (unidad debajo)
const timer = (parent, x, y, r, unit) => {
  const g = G(parent, { transform: `translate(${x},${y})` }), C = 2 * Math.PI * r;
  g.innerHTML = `<circle r="${r}" fill="rgba(10,14,12,.9)" stroke="rgba(255,244,232,.22)" stroke-width="14"/><circle class="arc" r="${r}" fill="none" stroke="#FF9A5C" stroke-width="14" stroke-linecap="round" transform="rotate(-90)" stroke-dasharray="${f1(C)}" stroke-dashoffset="${f1(C)}"/><text class="num" x="0" y="${f1(r * .2)}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="${f1(r * .86)}" letter-spacing="-3" fill="${K.cream}">0</text><text x="0" y="${f1(r * .62)}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="${f1(r * .32)}" fill="#FF9A5C">${unit}</text>`;
  const arc = g.querySelector('.arc'), num = g.querySelector('.num');
  return { g, set: (k, max) => { arc.setAttribute('stroke-dasharray', f1(C)); arc.setAttribute('stroke-dashoffset', f1(C * (1 - k))); num.textContent = String(Math.min(max, Math.floor(k * max + 1e-6))); } };
};
// brocha de cocina: punta en (0,0), mango hacia arriba a la derecha
const brocha = parent => {
  const g = G(parent);
  g.innerHTML = `<path d="M30,-40 L190,-230" stroke="#6d4522" stroke-width="24" stroke-linecap="round"/><path d="M30,-40 L190,-230" stroke="#B98551" stroke-width="16" stroke-linecap="round"/><path d="M14,-22 L44,-56 L36,-64 L4,-30Z" fill="url(#gSteel)"/><path d="M-26,24 L12,-26 L30,-12 L-6,36 Q-22,40 -26,24Z" fill="#E9C77F" stroke="#a7843f" stroke-width="3"/><path class="tip" d="M-26,24 L-14,8 L4,22 L-6,36 Q-22,40 -26,24Z" fill="#7FAF4A" opacity="0"/>`;
  return { g, tip: g.querySelector('.tip') };
};
// rebanada de pan (vista de canto)
const pan = parent => {
  const g = G(parent);
  g.innerHTML = `<path d="M-70,-120 Q-92,-150 -60,-168 Q0,-196 60,-168 Q92,-150 70,-120 L66,120 Q0,134 -66,120Z" fill="#B87532" stroke="#7a4a1c" stroke-width="5"/><path d="M-56,-112 Q-70,-138 -46,-150 Q0,-172 46,-150 Q70,-138 56,-112 L54,110 Q0,120 -54,110Z" fill="#EBCB92"/>${[...Array(14)].map(() => `<circle cx="${f1(-40 + rnd() * 80)}" cy="${f1(-130 + rnd() * 230)}" r="${f1(3 + rnd() * 4)}" fill="#d4ad6c"/>`).join('')}`;
  const soak = mk('path', { d: 'M-60,40 Q0,60 60,40 L56,112 Q0,124 -56,112Z', fill: K.juice, opacity: 0 }, g);
  return { g, soak };
};

// ---- FUENTE de cerámica ovalada, vista de 3/4. Modos: hook, entra, cuece, jugo, fin ----
ILL.fuente = (box, o) => {
  const m = o.mode, hook = m === 'hook', svg = page(box, DEFS), defs = svg.querySelector('defs');
  const cx = 540, cy = hook ? 1060 : 1130, RX = hook ? 460 : 440, RY = hook ? 245 : 190, IRX = RX - 44, IRY = RY - 36;
  const root = G(svg), zoom = G(root);
  const steam = G(zoom), st = [0, 1, 2, 3].map(() => mk('path', { fill: 'none', stroke: '#fff', 'stroke-linecap': 'round', 'stroke-width': 16 }, steam));
  // fuente: sombra, pared, borde con filete azul, fondo
  mk('ellipse', { cx, cy: cy + 70, rx: RX + 20, ry: RY * .55, fill: 'rgba(0,0,0,.45)' }, zoom);
  mk('path', { d: `M${cx - RX},${cy} A${RX},${RY} 0 0 0 ${cx + RX},${cy} L${cx + RX - 14},${cy + 44} A${RX - 14},${RY - 6} 0 0 1 ${cx - RX + 14},${cy + 44}Z`, fill: '#D9CDB8', stroke: '#9c8f78', 'stroke-width': 4 }, zoom);
  mk('ellipse', { cx, cy, rx: RX, ry: RY, fill: 'url(#gRim)', stroke: '#9c8f78', 'stroke-width': 4 }, zoom);
  mk('ellipse', { cx, cy, rx: RX - 18, ry: RY - 14, fill: 'none', stroke: K.blue, 'stroke-width': 6, opacity: .85 }, zoom);
  mk('ellipse', { cx, cy: cy + 6, rx: IRX, ry: IRY, fill: K.glazeIn }, zoom);
  const cid = 'fu' + (++uid), cp = mk('clipPath', { id: cid }, defs);
  mk('ellipse', { cx, cy: cy + 6, rx: IRX + 30, ry: IRY + 40 }, cp);
  const inside = G(zoom);
  // jugo: aceite dorado con perejil
  const juice = mk('ellipse', { cx, cy: cy + 20, rx: IRX - 10, ry: IRY - 14, fill: 'url(#gJuice)' }, inside);
  const flecks = [...Array(70)].map(() => { const a = rnd() * 6.283, rr = Math.sqrt(rnd()), xx = cx + Math.cos(a) * rr * (IRX - 30), yy = cy + 20 + Math.sin(a) * rr * (IRY - 24); return mk('rect', { x: f1(xx), y: f1(yy), width: f1(7 + rnd() * 6), height: f1(5 + rnd() * 3), rx: 2, fill: rnd() < .5 ? K.leaf : K.leafDark, transform: `rotate(${f1(rnd() * 90)} ${f1(xx)} ${f1(yy)})` }, inside); });
  const bubbles = [...Array(16)].map(() => { const a = rnd() * 6.283, rr = Math.sqrt(rnd()); return { c: mk('circle', { fill: 'none', stroke: 'rgba(255,240,200,.75)', 'stroke-width': 3 }, inside), x: cx + Math.cos(a) * rr * (IRX - 40), y: cy + 20 + Math.sin(a) * rr * (IRY - 30), ph: rnd(), sp: .7 + rnd() * .8 }; });
  // gambones: dos filas en diagonal (de atrás hacia delante)
  const gG = G(inside), gams = [];
  const sc = hook ? .92 : .74;
  const spots = hook
    ? [[-225, -125, -8], [-15, -140, -6], [190, -118, -10], [-250, -5, -4], [-25, -20, -6], [200, -5, -8]]
    : [[-220, -85, -8], [10, -95, -6], [235, -80, -10], [-255, 20, -4], [-15, 15, -6], [225, 25, -8]];
  spots.forEach(([dx, dy, r], i) => gams.push(gambon(gG, cx + dx + 40 * sc, cy + dy, { s: sc, rot: r, curl: .55, cook: 1, herbs: 1, salt: 1, flip: false })));
  // el gambón de delante: cola pelada, carne a la vista
  const front = hook || m === 'fin' || m === 'jugo' ? gambon(G(zoom), cx + 20, cy + 115, { s: hook ? 1.3 : .92, rot: -4, peel: 4, cook: 1, herbs: 1, salt: .4 }) : null;
  // tenedor del gancho (levanta el gambón de delante)
  const forkG = G(zoom), fork = G(forkG);
  if (hook) fork.innerHTML = `<path d="M0,0 L250,-330" stroke="#7d848b" stroke-width="22" stroke-linecap="round"/><path d="M0,0 L250,-330" stroke="url(#gSteel)" stroke-width="16" stroke-linecap="round"/>${[-18, -6, 6, 18].map(dx => `<path d="M${dx},0 L${dx - 30},48" stroke="#c9cfd5" stroke-width="7" stroke-linecap="round"/>`).join('')}`;
  // brocha (entra, jugo) y pan (jugo, fin)
  const br = (m === 'entra' || m === 'jugo') ? brocha(G(root)) : null;
  const bread = (m === 'jugo') ? pan(G(root)) : null;
  const drops = [0, 1, 2].map(() => mk('ellipse', { rx: 8, ry: 12, fill: K.juice }, root));
  // sal gruesa que cae (entra)
  const saltFall = m === 'entra' ? [...Array(30)].map(() => ({ c: mk('rect', { width: 10, height: 10, rx: 2, fill: '#fff' }, root), x: cx - 300 + rnd() * 600, d: rnd() })) : [];
  const tm = m === 'cuece' ? timer(root, 905, 800, 88, 'min') : null;
  const spk = (hook || m === 'fin' || m === 'jugo') ? [[140, cy - 250], [940, cy - 260], [970, cy + 70], [110, cy + 120]].map(([x, y], i) => ({ g: mk('path', { d: estrella, fill: '#FFE9C9' }, G(root)), x, y, i })) : [];

  return (lt, D, t) => {
    if (hook) { root.setAttribute('opacity', 1); zoom.setAttribute('transform', `translate(${cx},${cy}) scale(${f1(lerp(0.95, 1.05, eInOut(p(lt, 0, 2.6))) * 1000) / 1000}) translate(${-cx},${-cy})`); }
    else { appear(root, lt, false); zoom.setAttribute('transform', `translate(${cx},${cy}) scale(${f1(lerp(1, 1.04, p(lt, 0, D)) * 1000) / 1000}) translate(${-cx},${-cy})`); }
    drops.forEach(d => vis(d, 0));
    let cook = 1, herbs = 1, salt = 1;
    if (m === 'entra') { cook = 0; herbs = eInOut(p(lt, D * .45, D * .3)); salt = eInOut(p(lt, D * .72, D * .2)); }
    if (m === 'cuece') cook = eInOut(p(lt, D * .2, D * .6));
    const heat = m === 'entra' ? 0 : m === 'cuece' ? cook : 1;
    st.forEach((pp, i) => { pp.setAttribute('d', steamD(cx - 210 + i * 140, cy - 80, i, t, 190)); pp.setAttribute('opacity', f1((.07 + .06 * Math.sin(t * 1.3 + i)) * heat)); });
    bubbles.forEach(b => { const ph = (t * b.sp + b.ph) % 1; b.c.setAttribute('cx', f1(b.x)); b.c.setAttribute('cy', f1(b.y)); b.c.setAttribute('r', f1(2 + ph * 7)); b.c.setAttribute('opacity', f1((1 - ph) * .7 * heat)); });
    juice.setAttribute('opacity', f1(m === 'entra' ? .35 + .45 * herbs : 1));
    flecks.forEach((e, i) => vis(e, m === 'entra' ? clamp(herbs * 70 - i) : 1));
    gams.forEach((gm, i) => {
      if (m === 'entra') {
        const k = eOut(p(lt, .1 + i * .22, .45));
        gm.g.setAttribute('transform', `translate(${f1(gm.x)},${f1(gm.y - (1 - k) * 160)}) rotate(${f1(gm.rot)}) scale(${gm.s})`); vis(gm.g, k > 0 ? 1 : 0);
      }
      gm.set(m === 'cuece' ? clamp(cook * 1.25 - (i % 3) * .1) : cook); gm.dress(herbs, salt);
    });
    // gancho: el tenedor levanta el gambón pelado hacia la cámara; en 1–2 s gira y gotea
    if (front) {
      if (hook) {
        const up = eInOut(p(lt, 0, 1.0)), turn = eInOut(p(lt, 1.0, 1.1));
        const fx = lerp(cx + 20, cx + 40, up), fy = lerp(cy + 115, cy - 140, up) + Math.sin(t * 3) * 6 * up, fs = lerp(1.3, 1.45, up) + .06 * turn, fr = lerp(-4, -16, up) + lerp(0, 22, turn);
        front.g.setAttribute('transform', `translate(${f1(fx)},${f1(fy)}) rotate(${f1(fr)}) scale(${f1(fs * 100) / 100})`);
        fork.setAttribute('transform', `translate(${f1(fx + 60)},${f1(fy + 10)}) rotate(${f1(fr * .5)})`); vis(forkG, clamp(up * 3));
        drops.forEach((d, i) => { const ph = (lt * 1.2 + i * .33) % 1; d.setAttribute('cx', f1(fx + 40 - i * 40)); d.setAttribute('cy', f1(fy + 70 + ph * 170)); vis(d, up > .5 ? 1 - ph : 0); });
      } else { front.set(1); front.dress(1, .4); }
    }
    // brocha: en "entra" pinta el majado; en "jugo" moja en el fondo y pinta
    if (br) {
      const on = clamp(p(lt, D * (m === 'entra' ? .4 : .08), .3)) * (1 - p(lt, D * (m === 'entra' ? .72 : .6), .25));
      const sw = Math.sin(t * 5), bx = cx - 150 + 260 * (.5 + .5 * Math.sin(t * 1.6)), by = cy - 60 + sw * 18;
      br.g.setAttribute('transform', `translate(${f1(bx)},${f1(by)}) rotate(${f1(sw * 8)})`); vis(br.g, on);
      br.tip.setAttribute('fill', m === 'entra' ? '#7FAF4A' : K.juice); br.tip.setAttribute('opacity', f1(on * .9));
    }
    if (m === 'jugo') gams.forEach((gm, i) => gm.g.querySelectorAll('ellipse[fill="#fff"]').forEach(h => h.setAttribute('opacity', f1(.55 + .35 * clamp(p(lt, D * .15 + i * .12, .4))))));
    if (bread) {
      const dip = eInOut(p(lt, D * .55, .9)), lift = eInOut(p(lt, D * .55 + 1.1, .9));
      const bx = lerp(lerp(860, 760, dip), 880, lift), by = lerp(lerp(930, 1050, dip), 940, lift);
      bread.g.setAttribute('transform', `translate(${f1(bx)},${f1(by)}) rotate(${f1(lerp(lerp(-30, -10, dip), -24, lift))})`);
      vis(bread.g, clamp(p(lt, D * .5, .3))); bread.soak.setAttribute('opacity', f1(clamp(dip * 1.4) * .85));
      drops.forEach((d, i) => { const ph = (lt * 1.1 + i * .33) % 1; d.setAttribute('cx', f1(bx + 10 - i * 18)); d.setAttribute('cy', f1(by + 110 + ph * 150)); vis(d, lift > .3 ? 1 - ph : 0); });
    }
    saltFall.forEach(f => { const on = clamp(p(lt, D * .7, .2)) * (1 - p(lt, D * .95, .1)), ph = (t * 1.3 + f.d) % 1; f.c.setAttribute('x', f1(f.x)); f.c.setAttribute('y', f1(lerp(760, cy - 40, ph))); vis(f.c, on * (1 - ph * .3)); });
    if (tm) { tm.set(eInOut(p(lt, D * .2, D * .6)), 8); vis(tm.g, clamp(p(lt, D * .12, .3))); tm.g.setAttribute('transform', `translate(905,800) scale(${f1(1 + .08 * Math.sin(Math.PI * p(lt, D * .8, .4)))})`); }
    spk.forEach(s => { const k = .5 + .5 * Math.sin(t * 3 + s.i * 1.7); s.g.setAttribute('transform', `translate(${s.x},${s.y}) scale(${f1(.4 + k * .8)}) rotate(${f1(t * 40)})`); s.g.setAttribute('opacity', f1(k * .9)); });
  };
};

// ---- SECO (el error): reloj que no para; el gambón se encoge, se apaga y se agrieta; cruz roja ----
ILL.seco = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const cx = 520, cy = 1150;
  mk('ellipse', { cx, cy: cy + 70, rx: 360, ry: 70, fill: 'rgba(0,0,0,.4)' }, root);
  mk('ellipse', { cx, cy: cy + 50, rx: 350, ry: 110, fill: '#e9e4da', stroke: '#9a9488', 'stroke-width': 5 }, root);
  mk('ellipse', { cx, cy: cy + 50, rx: 270, ry: 78, fill: '#d8d1c3' }, root);
  const gw = G(root), A = gambon(gw, 0, 0, { s: 1.25, peel: 2, curl: .55, cook: 1 });
  const cracks = G(root);
  cracks.innerHTML = [[-40, -20], [30, -36], [100, -10], [150, 30]].map(([x, y]) => `<path d="M${x},${y} l10,14 l-8,10 l12,14" fill="none" stroke="#5a2a12" stroke-width="4" stroke-linecap="round"/>`).join('');
  // reloj sin cifras, aguja que corre
  const clk = G(root, { transform: 'translate(880,820)' });
  clk.innerHTML = `<circle r="84" fill="rgba(10,14,12,.9)" stroke="rgba(255,244,232,.3)" stroke-width="12"/>${[...Array(12)].map((_, i) => `<path d="M0,-66 L0,-56" stroke="#FFF4E8" stroke-width="6" stroke-linecap="round" transform="rotate(${i * 30})"/>`).join('')}`;
  const ring = mk('circle', { r: 84, fill: 'none', stroke: K.red, 'stroke-width': 12, opacity: 0 }, clk);
  const hand = mk('path', { d: 'M0,10 L0,-60', stroke: '#FF9A5C', 'stroke-width': 9, 'stroke-linecap': 'round' }, clk);
  mk('circle', { r: 10, fill: '#FF9A5C' }, clk);
  const x = G(root);
  x.innerHTML = `<circle r="62" fill="${K.red}" stroke="${K.cream}" stroke-width="8"/><path d="M-26,-26 L26,26 M26,-26 L-26,26" stroke="${K.cream}" stroke-width="14" stroke-linecap="round"/>`;
  return (lt, D, t) => {
    appear(root, lt, false);
    const dk = eInOut(p(lt, D * .2, D * .5));
    A.set(1, dk, 1 - dk * .3);
    gw.setAttribute('transform', `translate(${f1(cx + 20)},${f1(cy + 10)}) scale(${f1(lerp(1, .82, dk) * 100) / 100}) rotate(${f1(lerp(0, -6, dk))})`);
    vis(cracks, clamp(dk * 2 - 1)); cracks.setAttribute('transform', `translate(${f1(cx + 20)},${f1(cy + 10)}) scale(${f1(lerp(1, .82, dk) * 100) / 100})`);
    hand.setAttribute('transform', `rotate(${f1(lt * 260)})`);
    ring.setAttribute('opacity', f1(clamp(p(lt, D * .45, .4)) * (.6 + .4 * Math.sin(t * 8))));
    const xk = eBack(p(lt, D * .7, .4)); x.setAttribute('transform', `translate(230,860) scale(${f1(xk)})`); vis(x, xk > 0 ? 1 : 0);
  };
};

// ---- HORNO: la pantalla sube a 200, el cristal se enciende y suben ondas de calor ----
ILL.horno = (box, o) => {
  const svg = page(box, DEFS), defs = svg.querySelector('defs'), root = G(svg);
  const X0 = 210, Y0 = 760, W = 660, H = 600;
  mk('ellipse', { cx: 540, cy: Y0 + H + 18, rx: 360, ry: 30, fill: 'rgba(0,0,0,.45)' }, root);
  mk('rect', { x: X0, y: Y0, width: W, height: H, rx: 34, fill: 'url(#gOven)', stroke: '#15181a', 'stroke-width': 6 }, root);
  // panel con pantalla y mandos
  mk('rect', { x: X0 + 20, y: Y0 + 20, width: W - 40, height: 120, rx: 20, fill: '#1a1d1f' }, root);
  mk('rect', { x: X0 + 200, y: Y0 + 38, width: 260, height: 84, rx: 12, fill: '#0b0c0d', stroke: '#333', 'stroke-width': 3 }, root);
  const num = mk('text', { x: X0 + 400, y: Y0 + 106, 'text-anchor': 'end', 'font-family': 'Inter', 'font-weight': 800, 'font-size': 70, 'letter-spacing': -3, fill: '#FF8A3D' }, root);
  mk('text', { x: X0 + 408, y: Y0 + 106, 'font-family': 'Inter', 'font-weight': 800, 'font-size': 40, fill: '#FF8A3D' }, root).textContent = '°C';
  [X0 + 100, X0 + W - 100].forEach(kx => { mk('circle', { cx: kx, cy: Y0 + 80, r: 38, fill: 'url(#gSteel)', stroke: '#555', 'stroke-width': 4 }, root); mk('path', { d: `M${kx},${Y0 + 52} L${kx},${Y0 + 80}`, stroke: '#333', 'stroke-width': 7, 'stroke-linecap': 'round' }, root); });
  // tirador
  mk('rect', { x: X0 + 80, y: Y0 + 168, width: W - 160, height: 22, rx: 11, fill: 'url(#gSteel)' }, root);
  // cristal
  const wx = X0 + 70, wy = Y0 + 220, ww = W - 140, wh = H - 290;
  mk('rect', { x: wx, y: wy, width: ww, height: wh, rx: 24, fill: '#140c08', stroke: '#0b0c0d', 'stroke-width': 8 }, root);
  const glow = mk('rect', { x: wx, y: wy, width: ww, height: wh, rx: 24, fill: 'url(#gGlow)', opacity: 0 }, root);
  const cid = 'hw' + (++uid), cp = mk('clipPath', { id: cid }, defs); mk('rect', { x: wx, y: wy, width: ww, height: wh, rx: 24 }, cp);
  const inner = G(root, { 'clip-path': `url(#${cid})` });
  const coils = mk('path', { d: `M${wx + 30},${wy + 26} ${[...Array(9)].map((_, i) => `q${f1(ww / 18 - 3)},18 ${f1(ww / 9 - 6)},0`).join(' ')}`, fill: 'none', stroke: '#5a2210', 'stroke-width': 8, 'stroke-linecap': 'round' }, inner);
  mk('path', { d: `M${wx + 20},${wy + wh - 70} L${wx + ww - 20},${wy + wh - 70}`, stroke: '#3a3d40', 'stroke-width': 8 }, inner);
  const waves = [0, 1, 2, 3].map(() => mk('path', { fill: 'none', stroke: '#FFD9A0', 'stroke-width': 7, 'stroke-linecap': 'round' }, inner));
  mk('rect', { x: wx + 20, y: wy + 14, width: 26, height: wh - 28, rx: 13, fill: '#fff', opacity: .1 }, root);
  return (lt, D, t) => {
    appear(root, lt, false);
    const k = eInOut(p(lt, D * .1, D * .55));
    num.textContent = String(Math.round(k * 20) * 10);
    glow.setAttribute('opacity', f1(k * .95));
    coils.setAttribute('stroke', hexMix('#5a2210', '#FF6A2A', k));
    waves.forEach((w, i) => { const xx = wx + 90 + i * (ww - 180) / 3; w.setAttribute('d', steamD(xx, wy + wh - 80, i, t * 1.6, wh - 130)); w.setAttribute('opacity', f1(k * (.35 + .15 * Math.sin(t * 2 + i)))); });
  };
};

// ---- MORTERO: caen ajos y perejil, la mano del mortero maja, cae el aceite y queda un majado verde ----
ILL.mortero = (box, o) => {
  const svg = page(box, DEFS), defs = svg.querySelector('defs'), root = G(svg);
  const cx = 500, cy = 1090, RX = 230, RY = 70;
  mk('ellipse', { cx, cy: cy + 270, rx: 260, ry: 34, fill: 'rgba(0,0,0,.45)' }, root);
  // pestillo detrás
  const pestle = G(root);
  pestle.innerHTML = `<path d="M-30,0 L-46,-250 Q-40,-290 0,-290 Q40,-290 46,-250 L30,0 Q0,30 -30,0Z" fill="url(#gStone)" stroke="#4d473e" stroke-width="5"/><path d="M-30,-240 L-24,-30" stroke="#fff" stroke-width="8" opacity=".25" stroke-linecap="round"/>`;
  // cuerpo
  mk('path', { d: `M${cx - RX},${cy} Q${cx - RX + 10},${cy + 240} ${cx},${cy + 260} Q${cx + RX - 10},${cy + 240} ${cx + RX},${cy}Z`, fill: 'url(#gStone)', stroke: '#4d473e', 'stroke-width': 5 }, root);
  mk('rect', { x: cx - 120, y: cy + 238, width: 240, height: 34, rx: 12, fill: '#7d7668', stroke: '#4d473e', 'stroke-width': 5 }, root);
  mk('ellipse', { cx, cy, rx: RX, ry: RY, fill: '#8f887a', stroke: '#4d473e', 'stroke-width': 5 }, root);
  mk('ellipse', { cx, cy: cy + 6, rx: RX - 26, ry: RY - 18, fill: '#3e3a33' }, root);
  const cid = 'mo' + (++uid), cp = mk('clipPath', { id: cid }, defs); mk('ellipse', { cx, cy: cy + 6, rx: RX - 28, ry: RY - 20 }, cp);
  const ins = G(root, { 'clip-path': `url(#${cid})` });
  const paste = mk('ellipse', { cx, cy: cy + 18, rx: RX - 40, ry: RY - 26, fill: '#6FA342', opacity: 0 }, ins);
  const oil = mk('ellipse', { cx: cx + 20, cy: cy + 10, rx: 90, ry: 20, fill: '#E9C24A', opacity: 0 }, ins);
  // ajos y hojas de perejil que caen
  const items = [];
  for (let i = 0; i < 3; i++) { const gg = G(root); gg.innerHTML = `<path d="M0,-34 C22,-20 26,14 0,26 C-26,14 -22,-20 0,-34Z" fill="${K.garlic}" stroke="#cbbf9d" stroke-width="4"/><path d="M0,-30 L0,20" stroke="#e2d8bc" stroke-width="3"/>`; items.push({ g: gg, x: cx - 90 + i * 90, d: i * .22, rot: (i - 1) * 25 }); }
  for (let i = 0; i < 4; i++) { const gg = G(root); gg.innerHTML = `<path d="M0,0 C-30,-20 -36,-56 -10,-70 C0,-50 22,-40 30,-20 C20,-8 10,0 0,0Z" fill="${K.leaf}" stroke="${K.leafDark}" stroke-width="4"/><path d="M0,0 L-12,-58" stroke="${K.leafDark}" stroke-width="3"/>`; items.push({ g: gg, x: cx - 140 + i * 95, d: .5 + i * .15, rot: i * 40 - 60 }); }
  // aceitera
  const cruet = G(root), stream = mk('path', { fill: 'none', stroke: '#E9C24A', 'stroke-linecap': 'round' }, root);
  cruet.innerHTML = `<path d="M-50,-110 Q-60,60 0,70 Q60,60 50,-110 Q40,-140 20,-150 L14,-210 L-14,-210 L-20,-150 Q-40,-140 -50,-110Z" fill="rgba(220,235,225,.35)" stroke="rgba(230,248,240,.8)" stroke-width="5"/><path d="M-44,-60 Q-50,56 0,62 Q50,56 44,-60Z" fill="#D9B13A" opacity=".85"/><path d="M14,-206 L60,-236" stroke="rgba(230,248,240,.8)" stroke-width="10" stroke-linecap="round"/>`;
  return (lt, D, t) => {
    appear(root, lt, false);
    items.forEach(it => { const k = eOut(p(lt, D * .08 + it.d, .5)), y = lerp(760, cy + 4, k); it.g.setAttribute('transform', `translate(${f1(it.x)},${f1(y)}) rotate(${f1(it.rot + k * 40)}) scale(${f1(1 - .5 * clamp(p(lt, D * .4, D * .25)))})`); vis(it.g, k > 0 ? 1 - clamp(p(lt, D * .45, D * .2)) : 0); });
    const grind = clamp(p(lt, D * .3, D * .4)), gon = clamp(p(lt, D * .25, .3)) * (1 - p(lt, D * .68, .25));
    const a = t * 7;
    pestle.setAttribute('transform', `translate(${f1(cx + 40 + Math.cos(a) * 60 * gon)},${f1(cy + 20 - Math.abs(Math.sin(a)) * 40 * gon - (1 - gon) * 140)}) rotate(${f1(18 + Math.sin(a) * 10)})`); vis(pestle, gon);
    paste.setAttribute('opacity', f1(clamp(grind * 1.4)));
    paste.setAttribute('fill', hexMix('#D8D2B4', '#6FA342', grind));
    const pon = clamp(p(lt, D * .68, .25)) * (1 - p(lt, D * .95, .15)), tilt = eInOut(p(lt, D * .68, .5));
    const bx = 790, by = 900, ang = lerp(-20, -70, tilt), ar = ang * Math.PI / 180;
    cruet.setAttribute('transform', `translate(${bx},${by}) rotate(${f1(ang)})`); vis(cruet, pon);
    const mx = bx + 60 * Math.cos(ar) + 236 * Math.sin(ar), my = by + 60 * Math.sin(ar) - 236 * Math.cos(ar);
    const pk = clamp(p(lt, D * .72, .2)) * (1 - p(lt, D * .92, .15));
    stream.setAttribute('d', `M${f1(mx)},${f1(my)} Q${f1(mx - 20)},${f1((my + cy) / 2)} ${f1(cx + 40)},${f1(cy + 10)}`); stream.setAttribute('stroke-width', f1(3 + 9 * pk)); vis(stream, pk > .02 ? 1 : 0);
    oil.setAttribute('opacity', f1(clamp(p(lt, D * .78, .4)) * .8));
  };
};

// ---- PUNTO (cómo saber): un gambón grande y pelado; la cáscara pasa a naranja y la carne de translúcida a blanca ----
ILL.punto = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const cx = 560, cy = 1110;
  const A = gambon(G(root), cx, cy, { s: 1.7, peel: 4, curl: .5, cook: 0 });
  const chk = G(root);
  chk.innerHTML = `<circle r="62" fill="#3E9A4A" stroke="${K.cream}" stroke-width="8"/><path d="M-26,2 L-6,22 L28,-20" fill="none" stroke="${K.cream}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>`;
  const steam = G(root), st = [0, 1, 2].map(() => mk('path', { fill: 'none', stroke: '#fff', 'stroke-linecap': 'round', 'stroke-width': 14 }, steam));
  return (lt, D, t) => {
    appear(root, lt, false);
    const shell = eInOut(p(lt, D * .12, D * .35)), meat = eInOut(p(lt, D * .45, D * .3));
    A.set(shell, 0, meat);
    A.g.setAttribute('transform', `translate(${cx},${f1(cy + Math.sin(t * 1.5) * 6)}) rotate(-4) scale(1.7)`);
    st.forEach((pp, i) => { pp.setAttribute('d', steamD(cx - 160 + i * 150, cy - 110, i, t, 160)); pp.setAttribute('opacity', f1((.08 + .05 * Math.sin(t * 1.3 + i)) * shell)); });
    const ck = eBack(p(lt, D * .78, .4)); chk.setAttribute('transform', `translate(880,820) scale(${f1(ck)})`); vis(chk, ck > 0 ? 1 : 0);
  };
};
