// Croquetas de Martín Berasategui con el jamón que sobra — ilustraciones, escenas y fondo propios (SVG dibujado aquí).
// Se ejecuta dentro de engine.html (helpers: mk, div, pop, p, lerp, eBack, eOut, eInOut, clamp, rnd, steamD, md, chipHTML, ILL, SCENES…).
// Todo va en coordenadas de página (1080×1920) y cada ilustración se recorta en su «ventana» (rectángulo redondeado
// por debajo de títulos y chips y por encima de los subtítulos), así nada animado cruza un texto ni toca los bordes.

const f1 = n => (+n).toFixed(1);
let WID = 0;
const G = (parent, attrs = {}) => mk('g', attrs, parent);
const tr = (el, x, y, s = 1, r = 0) => el.setAttribute('transform', `translate(${f1(x)},${f1(y)}) rotate(${f1(r)}) scale(${(+s).toFixed(3)})`);
const vis = (el, on) => el.setAttribute('opacity', on > 0 ? f1(Math.min(1, on)) : 0);
const cam = (g, fx, fy, s, tx = 540, ty = fy) => g.setAttribute('transform', `translate(${f1(tx)},${f1(ty)}) scale(${(+s).toFixed(4)}) translate(${f1(-fx)},${f1(-fy)})`);
const appear = (g, lt) => { g.setAttribute('opacity', f1(clamp(p(lt, 0, .25)))); g.setAttribute('transform', `translate(0,${f1((1 - eBack(p(lt, 0, .55))) * 60)})`); };

const K = {
  crust: ['#FBD27A', '#E9A23A', '#C46D22', '#8A4012', '#5E2A0A'], bech: '#FFF3D6', bech2: '#F3D9A4', bechSh: '#D9B171',
  ham: '#C94F5C', ham2: '#9E3443', fat: '#F6D9D2', yolk: '#FFD23A', white: '#FFFFFF', cebo: '#B9D98A', cebo2: '#EEF5D8',
  plate: '#2C5F73', plateRim: '#4F8EA5', plateDark: '#173A48', cream: '#FFF4E0', oil: '#E8B53A', red: '#E2463A', green: '#8CC63F'
};
const DEFS = `
<linearGradient id="cqCrust" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F9C969"/><stop offset=".3" stop-color="#E59A34"/><stop offset=".7" stop-color="#B8611C"/><stop offset="1" stop-color="#6E310D"/></linearGradient>
<linearGradient id="cqRaw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6E1B0"/><stop offset=".5" stop-color="#E4C27E"/><stop offset="1" stop-color="#B8925A"/></linearGradient>
<radialGradient id="cqBech" cx=".42" cy=".38" r=".75"><stop offset="0" stop-color="#FFFBEF"/><stop offset=".55" stop-color="#FCEBC4"/><stop offset="1" stop-color="#E7C584"/></radialGradient>
<radialGradient id="cqBall" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#FFF8E6"/><stop offset=".6" stop-color="#F6DFAE"/><stop offset="1" stop-color="#CFAA6A"/></radialGradient>
<radialGradient id="cqPlate" cx=".5" cy=".45" r=".62"><stop offset="0" stop-color="#3B7890"/><stop offset=".8" stop-color="#2C5F73"/><stop offset="1" stop-color="#244E60"/></radialGradient>
<linearGradient id="cqSteel" x1="0" x2="1"><stop offset="0" stop-color="#4f565d"/><stop offset=".25" stop-color="#a9b1b8"/><stop offset=".45" stop-color="#eef1f3"/><stop offset=".7" stop-color="#8a929a"/><stop offset="1" stop-color="#3c4248"/></linearGradient>
<radialGradient id="cqPan" cx=".5" cy=".5" r=".55"><stop offset="0" stop-color="#2d2a28"/><stop offset=".85" stop-color="#1a1817"/><stop offset="1" stop-color="#3b3735"/></radialGradient>
<radialGradient id="cqOil" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#F6D56A" stop-opacity=".95"/><stop offset="1" stop-color="#C98C1E" stop-opacity=".95"/></radialGradient>
<radialGradient id="cqMilk" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".7" stop-color="#F7F2E6"/><stop offset="1" stop-color="#E4DCCB"/></radialGradient>
<radialGradient id="cqButter" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#FBE38A"/><stop offset="1" stop-color="#E4B33E"/></radialGradient>
<radialGradient id="cqRoux" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#F3DDA0"/><stop offset="1" stop-color="#CFA75A"/></radialGradient>
<linearGradient id="cqDish" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3EDE2"/><stop offset="1" stop-color="#BDB3A2"/></linearGradient>
<linearGradient id="cqFilm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".10"/><stop offset=".45" stop-color="#FFFFFF" stop-opacity=".42"/><stop offset=".55" stop-color="#FFFFFF" stop-opacity=".12"/><stop offset="1" stop-color="#FFFFFF" stop-opacity=".30"/></linearGradient>
<radialGradient id="cqEgg" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#FFE071"/><stop offset="1" stop-color="#E9A51C"/></radialGradient>
<radialGradient id="cqFlour" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E3DDD2"/></radialGradient>
<radialGradient id="cqCrumb" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#F0C37A"/><stop offset="1" stop-color="#B9823C"/></radialGradient>
<linearGradient id="cqBowl" x1="0" x2="1"><stop offset="0" stop-color="#7B2E2A"/><stop offset=".4" stop-color="#B8463C"/><stop offset="1" stop-color="#5E211E"/></linearGradient>
<linearGradient id="cqGlass" x1="0" x2="1"><stop offset="0" stop-color="#E6F2F5" stop-opacity=".35"/><stop offset=".4" stop-color="#FFFFFF" stop-opacity=".12"/><stop offset="1" stop-color="#D3E6EC" stop-opacity=".35"/></linearGradient>`;

// lienzo de página con ventana recortada [x, y, ancho, alto]
const page = (box, win = [50, 664, 980, 736]) => {
  const id = 'cqw' + (++WID);
  box.innerHTML = `<svg viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden"><defs>${DEFS}<clipPath id="${id}"><rect x="${win[0]}" y="${win[1]}" width="${win[2]}" height="${win[3]}" rx="38"/></clipPath></defs><g clip-path="url(#${id})"></g></svg>`;
  const svg = box.firstChild; return { svg, root: svg.lastChild, defs: svg.querySelector('defs') };
};

// ---- fondo: chispas de luz muy tenues que suben (como el calor de la sartén), detrás de todo ----
(() => {
  const DECO = document.getElementById('deco');
  const vv = [...Array(9)].map(() => { const r = 80 + rnd() * 110; return { d: div('chispa', null, `width:${r * 2}px;height:${r * 2}px`, DECO), x: 250 + rnd() * 580, r, v: 16 + rnd() * 16, ph: rnd() * 2000 }; });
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
  add(md(s.title), 'c title hk', 'top:282px;padding:0 30px', { instant: true });
  add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1568px', { instant: true });
};
SCENES.cierre = ({ s, add, anims }) => {
  add(md(s.title), 'c title', 'top:262px;padding:0 50px;font-size:104px', { at: .05, dy: 60 });
  const cw = add('', 'chips', 'left:50px;right:50px;top:500px', { at: 0, raw: true });
  const ch = div('chip cta', chipHTML(s.chip), null, cw); anims.push([ch, { at: .35, scale: .6, dy: 20 }]);
};
SCENES.respuesta = ({ s, add }) => {
  add(`<span class="badge">${s.badge}</span>`, 'c', 'top:250px', { at: .05 });
  add(md(s.title), 'c title', 'top:310px;font-size:104px', { at: .1, dy: 60 });
  const card = add('', 'card', 'left:60px;right:60px;top:470px;padding:14px 34px', { at: .15 });
  s.rows.forEach((r, i) => { const row = div('rr', `<span class="x"><span class="emo">❌</span>${r[0]}</span><span class="ok"><span class="emo">✅</span>${r[1]}</span>`, null, card); row.dataset.i = i; });
  card._rows = [...card.querySelectorAll('.rr')];
};

// ======================= CROQUETAS =======================
// textura de costra: miguitas de pan rallado dentro del contorno (recortadas), brillos de aceite arriba
function crumbs(g, defs, d, bx, by, bw, bh, n, cols = K.crust) {
  const id = 'cqc' + (++WID); const cp = mk('clipPath', { id }, defs); mk('path', { d }, cp);
  const cg = G(g, { 'clip-path': `url(#${id})` });
  for (let i = 0; i < n; i++) {
    const x = bx + rnd() * bw, y = by + rnd() * bh, s = 2.5 + rnd() * 5, k = 3 + Math.floor(rnd() * 3);
    let pts = ''; for (let j = 0; j < k; j++) { const a = j / k * 6.28 + rnd(), rr = s * (.6 + rnd() * .6); pts += `${f1(x + Math.cos(a) * rr)},${f1(y + Math.sin(a) * rr)} `; }
    const yy = (y - by) / bh, c = yy < .3 ? (rnd() < .6 ? cols[0] : cols[1]) : yy < .7 ? (rnd() < .5 ? cols[1] : cols[2]) : (rnd() < .5 ? cols[3] : cols[4]);
    mk('polygon', { points: pts, fill: c, opacity: f1(.7 + rnd() * .3) }, cg);
  }
  return cg;
}
// croqueta entera tumbada, vista en tres cuartos (eje a lo largo de x). L = largo del cuerpo recto, r = radio
function entera(parent, defs, x, y, L, r, rot = 0, raw = false) {
  const g = G(parent); tr(g, x, y, 1, rot); const h = L / 2, e = r * .62;
  mk('ellipse', { cx: 0, cy: f1(r * .9), rx: f1(h + e * 1.1), ry: f1(r * .32), fill: 'rgba(0,0,0,.38)' }, g);
  const d = `M${f1(-h)},${f1(-r)} L${f1(h)},${f1(-r)} A${f1(e)},${f1(r)} 0 0 1 ${f1(h)},${f1(r)} L${f1(-h)},${f1(r)} A${f1(e)},${f1(r)} 0 0 1 ${f1(-h)},${f1(-r)}Z`;
  const body = mk('path', { d, fill: raw ? 'url(#cqRaw)' : 'url(#cqCrust)' }, g);
  const cr = crumbs(g, defs, d, -h - e, -r, L + 2 * e, 2 * r, Math.round((L + 2 * e) * r / 140), raw ? ['#FFF1CC', '#F0D79E', '#DDBB78', '#C9A262', '#A98446'] : K.crust);
  mk('path', { d: `M${f1(-h + 8)},${f1(-r * .62)} L${f1(h - 8)},${f1(-r * .62)}`, stroke: '#FFF6D8', 'stroke-width': f1(r * .16), 'stroke-linecap': 'round', opacity: .28 }, g);
  for (let i = 0; i < 9; i++) mk('circle', { cx: f1(-h + rnd() * L), cy: f1(-r * (.45 + rnd() * .35)), r: f1(1.6 + rnd() * 2.6), fill: '#FFFDF3', opacity: f1(.55 + rnd() * .4) }, g);
  mk('path', { d, fill: 'none', stroke: '#4a1f06', 'stroke-width': 3, opacity: .45 }, g);
  return { g, body, cr, x, y, rot };
}
// media croqueta abierta: side = +1 si el corte mira a la derecha, −1 a la izquierda. L = largo del trozo.
// set({ooze, drip}): bechamel que asoma por el corte y gota que cuelga
function mitad(parent, defs, x, y, L, r, rot, side) {
  const g = G(parent); tr(g, x, y, 1, rot); const e = r * .62, fr = r * .86;
  mk('ellipse', { cx: f1(-side * L * .45), cy: f1(r * .92), rx: f1(L * .62), ry: f1(r * .32), fill: 'rgba(0,0,0,.4)' }, g);
  const sx = -side * L;
  const d = `M0,${f1(-r)} L${f1(sx)},${f1(-r)} A${f1(e)},${f1(r)} 0 0 ${side > 0 ? 0 : 1} ${f1(sx)},${f1(r)} L0,${f1(r)}Z`;
  mk('path', { d, fill: 'url(#cqCrust)' }, g);
  crumbs(g, defs, d, Math.min(sx - e, 0), -r, L + e, 2 * r, Math.round((L + e) * r / 130));
  mk('path', { d: `M${f1(sx * .92)},${f1(-r * .62)} L${f1(-side * 14)},${f1(-r * .62)}`, stroke: '#FFF6D8', 'stroke-width': f1(r * .15), 'stroke-linecap': 'round', opacity: .28 }, g);
  for (let i = 0; i < 7; i++) mk('circle', { cx: f1(sx * rnd()), cy: f1(-r * (.45 + rnd() * .35)), r: f1(1.6 + rnd() * 2.6), fill: '#FFFDF3', opacity: f1(.55 + rnd() * .4) }, g);
  mk('path', { d, fill: 'none', stroke: '#4a1f06', 'stroke-width': 3, opacity: .45 }, g);
  // cara del corte: anillo de costra irregular, bechamel con jamón y huevo, brillo
  let ring = '', inner = '';
  for (let j = 0; j <= 28; j++) { const a = j / 28 * 6.283, k = 1 + (rnd() - .5) * .09; ring += (j ? 'L' : 'M') + f1(Math.cos(a) * fr * k) + ',' + f1(Math.sin(a) * r * k); }
  for (let j = 0; j <= 28; j++) { const a = j / 28 * 6.283, k = .86 + (rnd() - .5) * .06; inner += (j ? 'L' : 'M') + f1(Math.cos(a) * fr * k) + ',' + f1(Math.sin(a) * r * k); }
  mk('path', { d: ring + 'Z', fill: '#B5621F', stroke: '#6B300C', 'stroke-width': 2 }, g);
  mk('path', { d: inner + 'Z', fill: 'url(#cqBech)' }, g);
  const id = 'cqf' + (++WID); const cp = mk('clipPath', { id }, defs); mk('path', { d: inner + 'Z' }, cp);
  const bits = G(g, { 'clip-path': `url(#${id})` });
  for (let i = 0; i < 16; i++) {
    const a = rnd() * 6.28, rr = Math.sqrt(rnd()) * .82, bx = Math.cos(a) * rr * fr, by = Math.sin(a) * rr * r, w = r * (.1 + rnd() * .09), hh = r * (.07 + rnd() * .06);
    const b = G(bits, { transform: `translate(${f1(bx)},${f1(by)}) rotate(${f1(rnd() * 180)})` });
    mk('rect', { x: f1(-w / 2), y: f1(-hh / 2), width: f1(w), height: f1(hh), rx: f1(hh * .4), fill: i % 3 ? K.ham : K.ham2 }, b);
    if (i % 4 === 0) mk('rect', { x: f1(-w / 2), y: f1(-hh / 2), width: f1(w * .35), height: f1(hh), rx: f1(hh * .3), fill: K.fat }, b);
  }
  for (let i = 0; i < 6; i++) { const a = rnd() * 6.28, rr = Math.sqrt(rnd()) * .75; mk('ellipse', { cx: f1(Math.cos(a) * rr * fr), cy: f1(Math.sin(a) * rr * r), rx: f1(r * .07), ry: f1(r * .05), fill: i % 3 ? K.white : K.yolk, opacity: .95 }, bits); }
  mk('ellipse', { cx: f1(-fr * .2), cy: f1(-r * .38), rx: f1(fr * .38), ry: f1(r * .16), fill: '#FFFFFF', opacity: .5 }, g);
  // bechamel que asoma (crece con ooze) y gota que cuelga (drip)
  const oz = mk('path', { fill: 'url(#cqBech)', stroke: '#E2BE7E', 'stroke-width': 2 }, g);
  const ozHi = mk('ellipse', { fill: '#FFFFFF', opacity: .55 }, g);
  const dr = mk('path', { fill: 'url(#cqBech)' }, g);
  const set = ({ ooze = 0, drip = 0 }) => {
    const o = Math.min(ooze, .6) * r * .4, sd = side;
    oz.setAttribute('d', `M${f1(sd * fr * .05)},${f1(r * .18)} C${f1(sd * (fr * .55 + o))},${f1(r * .2)} ${f1(sd * (fr * .75 + o * 1.1))},${f1(r * .62)} ${f1(sd * (fr * .4 + o * .6))},${f1(r * .8)} C${f1(sd * fr * .15)},${f1(r * .92)} ${f1(-sd * fr * .2)},${f1(r * .7)} ${f1(sd * fr * .05)},${f1(r * .18)}Z`);
    oz.setAttribute('opacity', ooze > 0 ? 1 : 0);
    ozHi.setAttribute('cx', f1(sd * (fr * .45 + o * .6))); ozHi.setAttribute('cy', f1(r * .4)); ozHi.setAttribute('rx', f1(r * .08 + o * .1)); ozHi.setAttribute('ry', f1(r * .06)); ozHi.setAttribute('opacity', ooze > 0 ? .6 : 0);
    const dx = sd * (fr * .4 + o * .55), dy0 = r * .78, dl = drip * r * 1.1, w = r * .1 * (1 - drip * .3);
    dr.setAttribute('d', `M${f1(dx - w)},${f1(dy0)} Q${f1(dx - w * .6)},${f1(dy0 + dl * .7)} ${f1(dx - w * 1.4)},${f1(dy0 + dl)} A${f1(w * 1.4)},${f1(w * 1.4)} 0 1 0 ${f1(dx + w * 1.4)},${f1(dy0 + dl)} Q${f1(dx + w * .6)},${f1(dy0 + dl * .7)} ${f1(dx + w)},${f1(dy0)}Z`);
    dr.setAttribute('opacity', drip > 0 ? 1 : 0);
  };
  set({ ooze: .4 });
  return { g, set, x, y, rot, fr, r, side };
}
// hilo de bechamel entre las dos mitades (puntos en coordenadas de página)
function hilo(parent) {
  const pth = mk('path', { fill: 'url(#cqBech)', stroke: '#E2BE7E', 'stroke-width': 2 }, parent);
  const hi = mk('path', { fill: 'none', stroke: '#FFFFFF', 'stroke-width': 4, 'stroke-linecap': 'round', opacity: .5 }, parent);
  return (ax, ay, bx, by, w0, w1, sag) => {
    const mx = (ax + bx) / 2, my = (ay + by) / 2 + sag;
    pth.setAttribute('d', `M${f1(ax)},${f1(ay - w0)} Q${f1(mx)},${f1(my - w1)} ${f1(bx)},${f1(by - w0)} L${f1(bx)},${f1(by + w0)} Q${f1(mx)},${f1(my + w1)} ${f1(ax)},${f1(ay + w0)}Z`);
    hi.setAttribute('d', ''); if (0) hi.setAttribute('d', `M${f1(lerp(ax, mx, .3))},${f1(lerp(ay - w0 * .5, my - w1 * .5, .3))} Q${f1(mx)},${f1(my - w1 * .5)} ${f1(lerp(bx, mx, .3))},${f1(lerp(by - w0 * .5, my - w1 * .5, .3))}`);
  };
}
function plato(parent, cx, cy, RX, RY) {
  const g = G(parent);
  mk('ellipse', { cx, cy: cy + RY * .3, rx: RX + 14, ry: RY * .9, fill: 'rgba(0,0,0,.45)' }, g);
  mk('path', { d: `M${cx - RX},${cy} A${RX},${RY} 0 0 0 ${cx + RX},${cy} L${cx + RX - 18},${cy + 34} A${RX - 18},${RY - 6} 0 0 1 ${cx - RX + 18},${cy + 34}Z`, fill: K.plateDark }, g);
  mk('ellipse', { cx, cy, rx: RX, ry: RY, fill: K.plateRim, stroke: '#1E4757', 'stroke-width': 4 }, g);
  mk('ellipse', { cx, cy: cy + 8, rx: RX - 52, ry: RY - 40, fill: 'url(#cqPlate)' }, g);
  mk('path', { d: `M${cx - RX + 40},${cy - 46} A${RX - 30},${RY - 24} 0 0 1 ${cx - 140},${cy - RY + 14}`, fill: 'none', stroke: '#fff', 'stroke-width': 8, 'stroke-linecap': 'round', opacity: .35 }, g);
  return g;
}
const estrella = 'M0,-22 L5,-5 L22,0 L5,5 L0,22 L-5,5 L-22,0 L-5,-5Z';
const tenedor = parent => {
  const g = G(parent);
  g.innerHTML = `<path d="M0,0 L120,-260" stroke="#3c4248" stroke-width="22" stroke-linecap="round"/><path d="M0,0 L120,-260" stroke="url(#cqSteel)" stroke-width="15" stroke-linecap="round"/>${[-22, -8, 6, 20].map(dx => `<path d="M${dx},6 L${dx - 14},60" stroke="#d5dadf" stroke-width="7" stroke-linecap="round"/>`).join('')}`;
  return g;
};

// ---- PLATO DE CROQUETAS (gancho, cierre y «entera» en la respuesta) ----
ILL.croqueta = (box, o) => {
  const m = o.mode, hook = m === 'hook', fin = m === 'fin', ent = m === 'entera';
  const { svg, root, defs } = page(box, hook ? [44, 590, 992, 950] : fin ? [44, 670, 992, 850] : [60, 990, 960, 420]);
  const world = G(root);
  const cx = 540, cy = ent ? 1260 : 1210;
  let L, R, back = [], st = [];
  if (ent) {
    plato(world, cx, cy + 40, 400, 130);
    const c = entera(world, defs, cx, cy - 20, 360, 112, -4);
    const spk = [[180, 1080], [900, 1100], [860, 1330]].map(([x, y], i) => ({ g: mk('path', { d: estrella, fill: '#FFF1C9' }, world), x, y, i }));
    st = [...Array(3)].map(() => mk('path', { fill: 'none', stroke: '#fff', 'stroke-linecap': 'round' }, world));
    return (lt, D, t) => {
      appear(world, lt);
      tr(c.g, cx, cy - 20 + Math.sin(t * 1.6) * 5, 1 + .02 * Math.sin(t * 1.1), -4 + Math.sin(t * 1.2) * 2.5);
      st.forEach((pp, i) => { pp.setAttribute('d', steamD(420 + i * 120, cy - 140, i, t, 150)); pp.setAttribute('opacity', f1(.12 + .06 * Math.sin(t * 1.3 + i))); pp.setAttribute('stroke-width', 12 + i * 3); });
      spk.forEach(s => { const k = (Math.sin(t * 2.2 + s.i * 1.7) + 1) / 2; s.g.setAttribute('transform', `translate(${s.x},${s.y}) scale(${f1(.4 + k * .7)})`); s.g.setAttribute('opacity', f1(.25 + .6 * k)); });
    };
  }
  plato(world, cx, cy, 470, 205);
  // fila de atrás: croquetas enteras, doradas (dos encima, formando montón)
  [[-135, -185, -7], [125, -192, 8]].forEach(([dx, dy, r]) => back.push(entera(world, defs, cx + dx, cy + dy, 160, 60, r)));
  [[-250, -95, -8], [10, -120, 4], [262, -92, 10], [-120, -40, -3], [150, -48, 6]].forEach(([dx, dy, r], i) => back.push(entera(world, defs, cx + dx, cy + dy, i > 2 ? 170 : 150, i > 2 ? 64 : 58, r)));
  // perejil picado sobre el plato
  [[-400, 30], [395, 40], [-60, 165], [210, 150]].forEach(([dx, dy]) => { for (let k = 0; k < 4; k++) mk('ellipse', { cx: f1(cx + dx + (k - 1.5) * 13), cy: f1(cy + dy + Math.sin(k) * 7), rx: 10, ry: 6, fill: k % 2 ? '#6FB043' : '#3F7F24', transform: `rotate(${k * 40 - 30} ${f1(cx + dx + (k - 1.5) * 13)} ${f1(cy + dy)})` }, world); });
  // delante, la protagonista abierta en dos
  const fy = cy + 62, hr = 112;
  const thread = G(world);
  L = mitad(world, defs, cx - 40, fy, 290, hr, -6, 1);
  R = mitad(world, defs, cx + 40, fy, 250, hr, 8, -1);
  world.appendChild(thread);   // el hilo va por delante de las caras
  const hl = hilo(thread);
  const fork = tenedor(R.g); tr(fork, 60, -hr * .55, 1, 0); fork.setAttribute('opacity', 0);
  R.g.insertBefore(fork, R.g.firstChild);
  st = [...Array(4)].map(() => mk('path', { fill: 'none', stroke: '#fff', 'stroke-linecap': 'round' }, world));
  const spk = [[130, cy - 250], [950, cy - 260], [970, cy + 70], [110, cy + 110]].map(([x, y], i) => ({ g: mk('path', { d: estrella, fill: '#FFF1C9' }, root), x, y, i }));

  return (lt, D, t) => {
    let gap, lift = 0, s = 1, fxp = cx, fyp = cy, ty = cy, oz, drip, forkOn = 0;
    if (hook) {
      // A (0–0,9 s) plano general: se separan las mitades · B (0,9–1,8) primer plano del interior · C (1,8–3,0) el tenedor
      // levanta la mitad derecha y el hilo se estira · D (3,0–fin) plano general de nuevo, alejándose
      if (lt < .9) { const k = eInOut(p(lt, 0, .9)); gap = lerp(55, 100, k); s = lerp(1.3, 1.37, k); fyp = cy - 10; ty = 1040; oz = .45 + .35 * k; drip = .25 * k; }
      else if (lt < 1.8) { const k = p(lt, .9, .9); gap = 100 + 10 * k; s = lerp(2.1, 2.25, k); fxp = cx - 10; fyp = fy + 5; ty = 1060; oz = .8 + .2 * k; drip = .3 + .6 * eInOut(k); }
      else if (lt < 3.0) { const k = eInOut(p(lt, 1.8, 1.0)); gap = 110; lift = k; s = lerp(1.6, 1.68, p(lt, 1.8, 1.2)); fxp = cx + 40; fyp = fy - 60; ty = 1060; oz = 1; drip = .9; forkOn = 1; }
      else { const k = eOut(p(lt, 3.0, 1.4)); gap = 110; lift = 1 - .7 * k; s = lerp(1.45, 1.3, k); fyp = cy - 10; ty = 1040; oz = 1; drip = .9 + .1 * k; forkOn = 1; }
    } else {
      appear(root, lt);
      const k = eInOut(p(lt, .2, 1.6)); gap = lerp(55, 110, k); s = lerp(1.2, 1.26, p(lt, 0, D)); fyp = cy - 10; ty = 1100; oz = .5 + .5 * k; drip = .7 * k;
    }
    cam(world, fxp, fyp, s, 540, ty);
    const wob = Math.sin(t * 2.1) * 2;
    tr(L.g, cx - 30 - gap / 2, fy + wob * .5, 1, -6 - 2 * lift);
    tr(R.g, cx + 30 + gap / 2 + 20 * lift, fy - 120 * lift + wob * .5, 1, 8 - 16 * lift);
    vis(fork, forkOn);
    L.set({ ooze: oz, drip }); R.set({ ooze: oz * .8, drip: 0 });
    // hilo entre las caras (aprox. en coordenadas del mundo)
    const ax = cx - 30 - gap / 2 + L.fr * .55, ay = fy + 30, bx = cx + 30 + gap / 2 + 20 * lift - R.fr * .55, by = fy - 120 * lift + 30;
    const len = Math.hypot(bx - ax, by - ay);
    hl(ax, ay, bx, by, hr * .11, Math.max(3, hr * .11 - len * .04), 18 + len * .12);
    st.forEach((pp, i) => { pp.setAttribute('d', steamD(cx - 70 + i * 50, fy - 90 - 40 * lift * (i > 1), i, t, 230)); pp.setAttribute('opacity', f1(.13 + .07 * Math.sin(t * 1.4 + i))); pp.setAttribute('stroke-width', 11 + i * 3); });
    spk.forEach(sp => { const k = (Math.sin(t * 2.2 + sp.i * 1.7) + 1) / 2; sp.g.setAttribute('transform', `translate(${sp.x},${sp.y}) scale(${f1(.35 + k * .7)})`); sp.g.setAttribute('opacity', f1((.2 + .55 * k) * (hook && lt > .9 && lt < 3 ? 0 : 1))); });
  };
};

// ---- EL ERROR: croqueta recién boleada en el aceite; se agrieta y la bechamel se escapa ----
ILL.revienta = (box, o) => {
  const { root, defs } = page(box); const cx = 540, cy = 1060;
  const g = G(root);
  mk('ellipse', { cx, cy: cy + 40, rx: 450, ry: 250, fill: 'rgba(0,0,0,.4)' }, g);
  mk('rect', { x: 880, y: cy - 40, width: 200, height: 54, rx: 27, fill: '#141210', transform: `rotate(-8 880 ${cy})` }, g);
  mk('ellipse', { cx, cy, rx: 430, ry: 235, fill: '#0e0d0c' }, g);
  mk('ellipse', { cx, cy: cy - 6, rx: 405, ry: 215, fill: 'url(#cqPan)' }, g);
  mk('ellipse', { cx, cy: cy + 4, rx: 380, ry: 195, fill: 'url(#cqOil)', opacity: .9 }, g);
  const bub = G(g), blob = G(g);
  const bubbles = [...Array(40)].map(() => { const a = rnd() * 6.28, rr = Math.sqrt(rnd()); return { c: mk('circle', { fill: 'none', stroke: '#FFF3C4', 'stroke-width': 3 }, bub), x: cx + Math.cos(a) * rr * 340, y: cy + Math.sin(a) * rr * 170, ph: rnd(), sp: .8 + rnd() }; });
  // charco de bechamel que se escapa al aceite
  const spill = mk('path', { fill: 'url(#cqBech)', stroke: '#E2BE7E', 'stroke-width': 2 }, blob);
  const c = entera(g, defs, cx - 10, cy - 10, 300, 98, -5, true);
  const crack = mk('path', { fill: '#FCEBC4', stroke: '#8A6A3A', 'stroke-width': 3 }, c.g);
  const ooze = mk('path', { fill: 'url(#cqBech)', stroke: '#E2BE7E', 'stroke-width': 2 }, c.g);
  const xb = G(root); xb.innerHTML = `<circle r="58" fill="${K.red}"/><path d="M-22,-22 L22,22 M22,-22 L-22,22" stroke="#fff" stroke-width="13" stroke-linecap="round"/>`;
  return (lt, D, t) => {
    appear(g, lt);
    const k = eInOut(p(lt, D * .2, D * .45)), k2 = eOut(p(lt, D * .35, D * .5));
    tr(c.g, cx - 10 + Math.sin(t * 9) * 3 * k, cy - 10, 1, -5 + Math.sin(t * 7) * 1.5 * k);
    // grieta en la parte de arriba que se abre
    const w = 16 * k, x0 = -70, x1 = 90;
    crack.setAttribute('d', `M${x0},-60 L-30,${f1(-62 - w * .6)} L5,${f1(-58 + w)} L40,${f1(-66 - w * .5)} L${x1},-58 L40,${f1(-50 + w * .8)} L5,${f1(-46 + w * 1.3)} L-30,${f1(-52 + w)}Z`);
    vis(crack, k);
    const oh = 70 * k2;
    ooze.setAttribute('d', `M-40,-58 C-60,${f1(-58 - oh)} 70,${f1(-58 - oh * 1.1)} 60,-56 C80,-20 ${f1(110 + oh)},${f1(10 + oh * .6)} ${f1(80 + oh * .8)},${f1(60 + oh * .4)} C40,40 30,-40 -40,-58Z`);
    vis(ooze, k2);
    const sp = eOut(p(lt, D * .5, D * .45));
    spill.setAttribute('d', `M${cx + 60},${cy + 30} C${f1(cx + 120 + 140 * sp)},${f1(cy - 10 - 30 * sp)} ${f1(cx + 220 + 120 * sp)},${f1(cy + 70 + 40 * sp)} ${f1(cx + 90 + 60 * sp)},${f1(cy + 110 + 40 * sp)} C${f1(cx + 20)},${f1(cy + 120 + 30 * sp)} ${cx},${cy + 60} ${cx + 60},${cy + 30}Z`);
    vis(spill, sp);
    const heat = .6 + .4 * k;
    bubbles.forEach(b => { const ph = (t * b.sp * 1.6 + b.ph) % 1; b.c.setAttribute('cx', f1(b.x)); b.c.setAttribute('cy', f1(b.y)); b.c.setAttribute('r', f1(2 + ph * 9 * heat)); b.c.setAttribute('opacity', f1((1 - ph) * .75)); });
    const xk = eBack(p(lt, D * .55, .45)); tr(xb, 880, 780, Math.max(.01, xk)); vis(xb, xk > 0 ? 1 : 0);
  };
};

// ---- OLLA de leche que reduce a fuego muy lento (3 L → 2 L) ----
ILL.leche = (box, o) => {
  const { root } = page(box); const g = G(root); const cx = 470, top = 830, RX = 290, RY = 72, H = 420;
  // fuego bajo: llamas azules pequeñas
  const fl = G(g); const flames = [...Array(9)].map((_, i) => mk('path', { fill: i % 2 ? '#3D7BFF' : '#78A8FF', opacity: .85 }, fl));
  mk('ellipse', { cx, cy: top + H + 40, rx: RX + 30, ry: 40, fill: 'rgba(0,0,0,.45)' }, g);
  mk('ellipse', { cx, cy: top, rx: RX, ry: RY, fill: '#2b3035' }, g);                  // interior
  const wallMark = mk('ellipse', { cx, cy: top + 4, rx: RX - 14, ry: RY - 10, fill: 'none', stroke: '#EDE6D6', 'stroke-width': 5, opacity: 0 }, g);
  const milk = mk('ellipse', { fill: 'url(#cqMilk)' }, g);
  const sheen = mk('ellipse', { fill: '#fff', opacity: .5 }, g);
  mk('path', { d: `M${cx - RX},${top} A${RX},${RY} 0 0 0 ${cx + RX},${top} L${cx + RX},${top + H - 40} Q${cx + RX},${top + H} ${cx + RX - 40},${top + H} L${cx - RX + 40},${top + H} Q${cx - RX},${top + H} ${cx - RX},${top + H - 40}Z`, fill: 'url(#cqSteel)' }, g);
  mk('path', { d: `M${cx - RX},${top} A${RX},${RY} 0 0 0 ${cx + RX},${top}`, fill: 'none', stroke: '#f6f8fa', 'stroke-width': 7 }, g);
  mk('rect', { x: cx - RX - 66, y: top + 30, width: 70, height: 30, rx: 15, fill: '#4b5258' }, g); mk('rect', { x: cx + RX - 4, y: top + 30, width: 70, height: 30, rx: 15, fill: '#4b5258' }, g);
  const st = [...Array(3)].map(() => mk('path', { fill: 'none', stroke: '#fff', 'stroke-linecap': 'round' }, g));
  // medidor a la derecha: barra que baja de 3 L a 2 L (las cifras quedan fuera de la barra, quietas)
  const gx = 880, gy0 = 820, gy1 = 1220; const gm = G(root);
  mk('rect', { x: gx - 22, y: gy0, width: 44, height: gy1 - gy0, rx: 22, fill: 'rgba(255,244,224,.12)', stroke: 'rgba(255,244,224,.35)', 'stroke-width': 3 }, gm);
  const bar = mk('rect', { x: gx - 16, width: 32, rx: 16, fill: '#FFF4E0' }, gm);
  const yL = l => gy1 - (gy1 - gy0) * (l / 3.2);
  [[3, '3 L'], [2, '2 L']].forEach(([l, s]) => { mk('line', { x1: gx - 34, x2: gx + 34, y1: yL(l), y2: yL(l), stroke: '#F4B13E', 'stroke-width': 5 }, gm); const tx = mk('text', { x: gx + 44, y: yL(l) + 15, 'font-family': 'Inter', 'font-weight': 800, 'font-size': 44, fill: '#FFF4E0' }, gm); tx.textContent = s; });
  return (lt, D, t) => {
    appear(g, lt); appear(gm, lt - .15);
    const k = eInOut(p(lt, .4, D * .75)), lvl = lerp(3, 2, k);
    const my = top + 4 + (3 - lvl) * 40, rx = RX - 14 - (3 - lvl) * 8;
    milk.setAttribute('cx', cx); milk.setAttribute('cy', f1(my)); milk.setAttribute('rx', f1(rx)); milk.setAttribute('ry', f1(RY - 10 - (3 - lvl) * 6));
    sheen.setAttribute('cx', f1(cx - 80)); sheen.setAttribute('cy', f1(my - 18)); sheen.setAttribute('rx', 90); sheen.setAttribute('ry', 12);
    vis(wallMark, k > .05 ? .55 : 0);
    bar.setAttribute('y', f1(yL(lvl))); bar.setAttribute('height', f1(gy1 - yL(lvl) - 6));
    st.forEach((pp, i) => { pp.setAttribute('d', steamD(cx - 110 + i * 110, my - 30, i, t, 170)); pp.setAttribute('opacity', f1(.1 + .05 * Math.sin(t * 1.2 + i))); pp.setAttribute('stroke-width', 12 + i * 3); });
    flames.forEach((f, i) => { const x = cx - 220 + i * 55, h = 26 + 10 * Math.sin(t * 9 + i * 1.7); f.setAttribute('d', `M${x - 13},${top + H + 30} Q${x - 8},${f1(top + H + 30 - h * .6)} ${x},${f1(top + H + 30 - h)} Q${x + 8},${f1(top + H + 30 - h * .6)} ${x + 13},${top + H + 30}Z`); });
  };
};

// cazuela ancha vista desde arriba en tres cuartos (para el sofrito, el roux y la bechamel)
function cazuela(parent, cx, cy, RX, RY) {
  const g = G(parent);
  mk('ellipse', { cx, cy: cy + 60, rx: RX + 20, ry: RY * .6, fill: 'rgba(0,0,0,.45)' }, g);
  mk('rect', { x: cx + RX - 10, y: cy - 30, width: 150, height: 46, rx: 23, fill: '#1c1a19', transform: `rotate(-10 ${cx + RX} ${cy})` }, g);
  mk('rect', { x: cx - RX - 140, y: cy - 30, width: 150, height: 46, rx: 23, fill: '#1c1a19', transform: `rotate(10 ${cx - RX} ${cy})` }, g);
  mk('path', { d: `M${cx - RX},${cy} A${RX},${RY} 0 0 0 ${cx + RX},${cy} L${cx + RX - 14},${cy + 70} A${RX - 14},${RY - 8} 0 0 1 ${cx - RX + 14},${cy + 70}Z`, fill: '#262322' }, g);
  mk('ellipse', { cx, cy, rx: RX, ry: RY, fill: '#100f0e' }, g);
  mk('ellipse', { cx, cy: cy - 4, rx: RX - 22, ry: RY - 16, fill: 'url(#cqPan)' }, g);
  return g;
}
// temporizador redondo con cifra en Inter 800
const timer = (parent, x, y, r, unit) => {
  const g = G(parent, { transform: `translate(${x},${y})` }), C = 2 * Math.PI * r;
  g.innerHTML = `<circle r="${r}" fill="rgba(17,7,4,.92)" stroke="rgba(255,244,224,.22)" stroke-width="13"/><circle class="arc" r="${r}" fill="none" stroke="#F4B13E" stroke-width="13" stroke-linecap="round" transform="rotate(-90)" stroke-dasharray="${f1(C)}" stroke-dashoffset="${f1(C)}"/><text class="num" x="0" y="${f1(r * .2)}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="${f1(r * .8)}" letter-spacing="-3" fill="${K.cream}">0</text><text x="0" y="${f1(r * .62)}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="${f1(r * .3)}" fill="#F4B13E">${unit}</text>`;
  const arc = g.querySelector('.arc'), num = g.querySelector('.num');
  return { g, set: (k, max, txt) => { arc.setAttribute('stroke-dashoffset', f1(C * (1 - clamp(k)))); num.textContent = txt || String(Math.floor(k * max + 1e-6)); } };
};

// ---- SOFRITO (mantequilla, aceite y cebolleta) + HARINA tamizada que cae del colador ----
ILL.roux = (box, o) => {
  const { root } = page(box); const g = G(root); const cx = 560, cy = 1130, RX = 360, RY = 175;
  cazuela(g, cx, cy, RX, RY);
  const pool = mk('ellipse', { cx, cy: cy + 4, rx: RX - 60, ry: RY - 46, fill: 'url(#cqButter)' }, g);
  const paste = mk('ellipse', { cx, cy: cy + 4, rx: RX - 56, ry: RY - 44, fill: 'url(#cqRoux)', opacity: 0 }, g);
  const tex = G(g); for (let i = 0; i < 34; i++) { const a = rnd() * 6.28, rr = Math.sqrt(rnd()) * .85; mk('ellipse', { cx: f1(cx + Math.cos(a) * rr * (RX - 70)), cy: f1(cy + Math.sin(a) * rr * (RY - 55)), rx: 16 + rnd() * 18, ry: 6 + rnd() * 6, fill: '#E9C98A', opacity: .7 }, tex); }
  const cebo = G(g); for (let i = 0; i < 46; i++) { const a = rnd() * 6.28, rr = Math.sqrt(rnd()) * .85, x = cx + Math.cos(a) * rr * (RX - 80), y = cy + Math.sin(a) * rr * (RY - 60); mk('rect', { x: f1(x), y: f1(y), width: 13, height: 9, rx: 3, fill: i % 3 ? K.cebo2 : K.cebo, transform: `rotate(${f1(rnd() * 180)} ${f1(x)} ${f1(y)})` }, cebo); }
  const bub = G(g); const bubbles = [...Array(22)].map(() => { const a = rnd() * 6.28, rr = Math.sqrt(rnd()) * .8; return { c: mk('circle', { fill: 'none', stroke: '#FFF6D0', 'stroke-width': 2.5 }, bub), x: cx + Math.cos(a) * rr * (RX - 80), y: cy + Math.sin(a) * rr * (RY - 60), ph: rnd(), sp: 1 + rnd() }; });
  // colador con harina
  const sv = G(root); sv.innerHTML = `<rect x="120" y="-14" width="200" height="22" rx="11" fill="#4b5258"/><path d="M-110,0 A110,70 0 0 0 110,0Z" fill="#c9cfd5" stroke="#7a828a" stroke-width="4"/><ellipse cx="0" cy="0" rx="110" ry="24" fill="#F4F1EA" stroke="#7a828a" stroke-width="4"/>`;
  const dust = [...Array(60)].map(() => ({ c: mk('circle', { r: f1(2 + rnd() * 3), fill: '#FFFFFF' }, root), x: (rnd() - .5) * 170, d: rnd() }));
  const tm = timer(root, 175, 830, 82, 'min');
  return (lt, D, t) => {
    appear(g, lt);
    const fk = p(lt, D * .3, D * .35), mix = eInOut(p(lt, D * .4, D * .35));
    vis(cebo, 1 - mix * .85); vis(paste, mix); vis(tex, mix);
    bubbles.forEach(b => { const ph = (t * b.sp + b.ph) % 1; b.c.setAttribute('cx', f1(b.x)); b.c.setAttribute('cy', f1(b.y)); b.c.setAttribute('r', f1(2 + ph * 7)); b.c.setAttribute('opacity', f1((1 - ph) * .7 * (1 - mix * .5))); });
    const sx = 610 + Math.sin(t * 22) * 6 * (fk > 0 && fk < 1), sy = 800;
    sv.setAttribute('transform', `translate(${f1(sx)},${sy}) rotate(-8)`); vis(sv, clamp(p(lt, D * .22, .3)) * (1 - p(lt, D * .72, .3)));
    dust.forEach(d => { const k = ((lt * 1.2 + d.d) % 1); const on = fk > 0 && fk < 1; d.c.setAttribute('cx', f1(sx + d.x)); d.c.setAttribute('cy', f1(sy + 30 + k * (cy - sy - 40))); vis(d.c, on ? .9 : 0); });
    const tk = p(lt, D * .45, D * .45); tm.set(tk, 5, tk >= 1 ? '5' : String(Math.floor(tk * 5)));
    tm.g.setAttribute('opacity', f1(clamp(p(lt, D * .4, .3))));
  };
};

// ---- ROUX FRÍO + LECHE CALIENTE a cazos, con varillas: los grumos desaparecen ----
ILL.cazos = (box, o) => {
  const { root } = page(box); const g = G(root); const cx = 540, cy = 1140, RX = 360, RY = 175;
  cazuela(g, cx, cy, RX, RY);
  const paste = mk('ellipse', { cx, cy: cy + 4, rx: RX - 56, ry: RY - 44, fill: 'url(#cqRoux)' }, g);
  const cream = mk('ellipse', { cx, cy: cy + 4, rx: RX - 54, ry: RY - 42, fill: 'url(#cqBech)', opacity: 0 }, g);
  const lumps = G(g); for (let i = 0; i < 26; i++) { const a = rnd() * 6.28, rr = Math.sqrt(rnd()) * .8; mk('circle', { cx: f1(cx + Math.cos(a) * rr * (RX - 80)), cy: f1(cy + Math.sin(a) * rr * (RY - 60)), r: f1(7 + rnd() * 7), fill: '#D9B06A', stroke: '#B68A45', 'stroke-width': 2 }, lumps); }
  const sw = mk('path', { fill: 'none', stroke: 'rgba(255,255,255,.35)', 'stroke-width': 8, 'stroke-linecap': 'round' }, g);
  // varillas
  const wh = G(root); wh.innerHTML = `<path d="M0,-330 L0,-150" stroke="#3c4248" stroke-width="26" stroke-linecap="round"/><path d="M0,-330 L0,-150" stroke="url(#cqSteel)" stroke-width="18" stroke-linecap="round"/>${[-38, -18, 0, 18, 38].map(dx => `<path d="M0,-150 C${dx * 1.4},-110 ${dx * 1.5},-20 0,0 C${-dx * .2},-20 ${dx * .6},-110 0,-150" fill="none" stroke="#dfe3e7" stroke-width="4"/>`).join('')}`;
  // cazo de leche (vierte desde la derecha)
  const lad = G(root); lad.innerHTML = `<path d="M60,-20 L300,-150" stroke="#3c4248" stroke-width="22" stroke-linecap="round"/><path d="M60,-20 L300,-150" stroke="url(#cqSteel)" stroke-width="14" stroke-linecap="round"/><path d="M-70,-10 A70,40 0 0 0 70,-10 L60,30 Q0,70 -60,30Z" fill="url(#cqSteel)"/><ellipse cx="0" cy="-10" rx="70" ry="22" fill="#FFFFFF"/>`;
  const stream = mk('path', { fill: '#FFFFFF', opacity: 0 }, root);
  const st = [...Array(2)].map(() => mk('path', { fill: 'none', stroke: '#fff', 'stroke-linecap': 'round' }, root));
  const pours = [.18, .42, .66];
  return (lt, D, t) => {
    appear(g, lt);
    let pk = 0, act = -1; pours.forEach((a, i) => { const k = p(lt, D * a, D * .2); if (k > 0 && k < 1) { pk = k; act = i; } });
    const prog = clamp((lt - D * .18) / (D * .65));
    vis(cream, eInOut(prog)); vis(lumps, 1 - eInOut(clamp(prog * 1.3)));
    const tilt = act >= 0 ? Math.sin(Math.PI * pk) : 0;
    const lx = 790, ly = 820;
    lad.setAttribute('transform', `translate(${lx},${f1(ly + 10 * tilt)}) rotate(${f1(-38 * tilt)})`); vis(lad, act >= 0 ? clamp(Math.sin(Math.PI * pk) * 3) : 0);
    const sOn = tilt > .55; const px = lx - 66, py = ly + 18;
    stream.setAttribute('d', `M${px - 9},${py} Q${px - 30},${py + 120} ${cx + 120},${cy - 10} L${cx + 140},${cy - 10} Q${px - 8},${py + 120} ${px + 9},${py}Z`); vis(stream, sOn ? .95 : 0);
    st.forEach((pp, i) => { pp.setAttribute('d', steamD(lx - 30 + i * 50, ly - 30, i, t, 120)); pp.setAttribute('opacity', f1(act >= 0 ? .16 : 0)); pp.setAttribute('stroke-width', 10); });
    const a = t * 7, wx = cx - 40 + Math.cos(a) * 120, wy = cy + Math.sin(a) * 50;
    wh.setAttribute('transform', `translate(${f1(wx)},${f1(wy)}) rotate(${f1(Math.cos(a) * 12)})`); vis(wh, clamp(p(lt, .3, .3)));
    let d = ''; for (let q = 0; q < 5 * 6.28; q += .3) { const r = 10 + q * 7; d += (q ? ' L' : 'M') + f1(cx - 40 + Math.cos(q + a) * r * 1.0) + ',' + f1(cy + Math.sin(q + a) * r * .42); }
    sw.setAttribute('d', d); vis(sw, clamp(p(lt, .3, .3)) * .9);
  };
};

// ---- TÚRMIX a la cebolleta, 12 minutos y, al final, jamón y huevo picados ----
ILL.turmix = (box, o) => {
  const { root } = page(box); const g = G(root); const cx = 560, cy = 1150, RX = 350, RY = 170;
  cazuela(g, cx, cy, RX, RY);
  mk('ellipse', { cx, cy: cy + 4, rx: RX - 54, ry: RY - 42, fill: 'url(#cqBech)' }, g);
  const cebo = G(g); for (let i = 0; i < 40; i++) { const a = rnd() * 6.28, rr = Math.sqrt(rnd()) * .85, x = cx + Math.cos(a) * rr * (RX - 80), y = cy + Math.sin(a) * rr * (RY - 60); mk('rect', { x: f1(x), y: f1(y), width: 12, height: 8, rx: 3, fill: i % 2 ? K.cebo : '#9CC56A', transform: `rotate(${f1(rnd() * 180)} ${f1(x)} ${f1(y)})` }, cebo); }
  const bits = G(g); const pieces = [...Array(34)].map((_, i) => {
    const a = rnd() * 6.28, rr = Math.sqrt(rnd()) * .82, x = cx + Math.cos(a) * rr * (RX - 80), y = cy + Math.sin(a) * rr * (RY - 60);
    const b = G(bits); const egg = i % 4 === 3;
    if (egg) mk('ellipse', { rx: 10, ry: 7, fill: i % 8 === 3 ? K.yolk : K.white, stroke: '#E8DCC0', 'stroke-width': 1.5 }, b);
    else { mk('rect', { x: -10, y: -7, width: 20, height: 14, rx: 4, fill: i % 3 ? K.ham : K.ham2 }, b); mk('rect', { x: -10, y: -7, width: 6, height: 14, rx: 3, fill: K.fat }, b); }
    return { b, x, y, d: rnd(), r: rnd() * 180 };
  });
  const sw = mk('path', { fill: 'none', stroke: 'rgba(255,255,255,.35)', 'stroke-width': 8, 'stroke-linecap': 'round' }, g);
  const bl = G(root); bl.innerHTML = `<rect x="-58" y="-470" width="116" height="200" rx="40" fill="#E9E4DA"/><rect x="-58" y="-470" width="34" height="200" rx="17" fill="#FFFFFF" opacity=".6"/><rect x="-20" y="-430" width="40" height="64" rx="12" fill="#B8323A"/><path d="M0,-270 L0,-60" stroke="#3c4248" stroke-width="40"/><path d="M0,-270 L0,-60" stroke="url(#cqSteel)" stroke-width="32"/><path d="M-62,-20 Q-60,-70 0,-74 Q60,-70 62,-20Z" fill="url(#cqSteel)" stroke="#5f666d" stroke-width="3"/>`;
  const tm = timer(root, 170, 830, 82, 'min');
  return (lt, D, t) => {
    appear(g, lt);
    const bin = eInOut(p(lt, .2, .6)), bout = eInOut(p(lt, D * .38, .5)), on = bin * (1 - bout);
    const vib = (lt > .8 && lt < D * .38) ? Math.sin(t * 60) * 4 : 0;
    bl.setAttribute('transform', `translate(${f1(cx + vib)},${f1(lerp(cy - 160, cy + 10, bin) - bout * 200)})`); vis(bl, clamp(p(lt, .1, .25)) * (1 - bout));
    vis(cebo, 1 - eInOut(p(lt, .9, D * .25)));
    const a = t * 3;
    let d = ''; for (let q = 0; q < 5 * 6.28; q += .3) { const r = 10 + q * 7; d += (q ? ' L' : 'M') + f1(cx + Math.cos(q + a) * r) + ',' + f1(cy + Math.sin(q + a) * r * .42); }
    sw.setAttribute('d', d); vis(sw, clamp(p(lt, .9, .4)) * .8);
    const tk = p(lt, D * .3, D * .3); tm.set(tk, 12); tm.g.setAttribute('opacity', f1(clamp(p(lt, D * .26, .3))));
    pieces.forEach(pc => { const at = D * .6 + pc.d * D * .22, k = p(lt, at, .45); tr(pc.b, pc.x, lerp(pc.y - 300, pc.y, eOut(k)), 1, pc.r + 90 * k); vis(pc.b, k > 0 ? 1 : 0); });
  };
};

// ---- A LA FUENTE: masa extendida, film pegado y a la nevera toda la noche ----
ILL.fuente = (box, o) => {
  const { root } = page(box); const g = G(root);
  // fuente rectangular en tres cuartos (trapecio)
  const P = { tl: [230, 880], tr: [850, 880], br: [960, 1250], bl: [120, 1250] };
  const poly = (a, b, c, d) => `M${a[0]},${a[1]} L${b[0]},${b[1]} L${c[0]},${c[1]} L${d[0]},${d[1]}Z`;
  mk('ellipse', { cx: 540, cy: 1310, rx: 470, ry: 60, fill: 'rgba(0,0,0,.45)' }, g);
  mk('path', { d: poly([120, 1250], [960, 1250], [940, 1310], [140, 1310]), fill: '#A79C8A' }, g);
  mk('path', { d: poly(P.tl, P.tr, P.br, P.bl), fill: 'url(#cqDish)', stroke: '#8E8472', 'stroke-width': 4 }, g);
  const I = { tl: [262, 905], tr: [818, 905], br: [915, 1225], bl: [165, 1225] };
  mk('path', { d: poly(I.tl, I.tr, I.br, I.bl), fill: '#F7F3EC' }, g);
  const masa = poly([270, 915], [810, 915], [903, 1215], [177, 1215]);
  mk('path', { d: masa, fill: 'url(#cqBech)' }, g);
  const sp = G(g); for (let i = 0; i < 70; i++) { const v = rnd(), u = rnd(), y = 925 + v * 280, xl = lerp(275, 185, v), xr = lerp(805, 895, v), x = lerp(xl, xr, u); mk('rect', { x: f1(x), y: f1(y), width: 12, height: 8, rx: 3, fill: i % 5 === 0 ? K.white : i % 2 ? K.ham : K.ham2, transform: `rotate(${f1(rnd() * 180)} ${f1(x)} ${f1(y)})` }, sp); }
  // film: lámina que se extiende de izquierda a derecha, con brillos
  const fid = 'cqfm' + (++WID); const cp = mk('clipPath', { id: fid }, root.ownerSVGElement.querySelector('defs')); const cr = mk('rect', { x: 100, y: 860, width: 0, height: 480 }, cp);
  const film = G(g, { 'clip-path': `url(#${fid})` });
  mk('path', { d: poly([255, 900], [825, 900], [922, 1232], [158, 1232]), fill: 'url(#cqFilm)', stroke: 'rgba(255,255,255,.6)', 'stroke-width': 3 }, film);
  [[330, 960, 520, 1180], [560, 930, 700, 1120], [700, 1000, 820, 1200]].forEach(([a, b, c, d]) => mk('path', { d: `M${a},${b} L${c},${d}`, stroke: '#FFFFFF', 'stroke-width': 7, opacity: .35, 'stroke-linecap': 'round' }, film));
  // luna (toda la noche)
  const moon = G(root); moon.innerHTML = `<circle r="70" fill="rgba(17,7,4,.9)" stroke="rgba(255,244,224,.3)" stroke-width="6"/><path d="M14,-44 A46,46 0 1 0 14,44 A34,34 0 1 1 14,-44Z" fill="#FFE7A6"/>`;
  const stars = [[-120, 20], [-90, -60], [-150, -20]].map(([x, y]) => mk('path', { d: estrella, fill: '#FFF1C9' }, moon));
  return (lt, D, t) => {
    appear(g, lt);
    cr.setAttribute('width', f1(900 * eInOut(p(lt, D * .2, D * .35))));
    const mk2 = eBack(p(lt, D * .62, .5)); tr(moon, 900, 790, Math.max(.01, mk2)); vis(moon, mk2 > 0 ? 1 : 0);
    stars.forEach((s, i) => { const k = (Math.sin(t * 3 + i * 2) + 1) / 2; s.setAttribute('transform', `translate(${[-120, -100, -150][i]},${[30, -60, -10][i]}) scale(${f1(.3 + .4 * k)})`); });
  };
};

// ---- LO QUE LO CAMBIA TODO: bolear con las manos aceitadas y otra vez a la nevera 2–3 h ----
ILL.bolea = (box, o) => {
  const { root } = page(box); const g = G(root);
  // cuenco de cristal con aceite (izquierda)
  const cup = G(g); cup.innerHTML = `<ellipse cx="0" cy="70" rx="110" ry="24" fill="rgba(0,0,0,.4)"/><path d="M-100,-40 Q-96,60 0,64 Q96,60 100,-40Z" fill="url(#cqGlass)" stroke="rgba(255,255,255,.55)" stroke-width="4"/><path d="M-88,0 Q-80,52 0,56 Q80,52 88,0Z" fill="url(#cqOil)" opacity=".85"/><ellipse cx="0" cy="0" rx="88" ry="20" fill="#F6D56A"/><ellipse cx="0" cy="-40" rx="100" ry="24" fill="none" stroke="rgba(255,255,255,.7)" stroke-width="4"/><ellipse cx="-30" cy="-4" rx="30" ry="6" fill="#fff" opacity=".5"/>`;
  tr(cup, 190, 900);
  // bandeja con bolitas
  const tray = G(g); const T = { x0: 330, x1: 980, y0: 870, y1: 1290 };
  mk('ellipse', { cx: 655, cy: 1320, rx: 360, ry: 40, fill: 'rgba(0,0,0,.4)' }, tray);
  mk('path', { d: `M370,870 L940,870 L990,1290 L320,1290Z`, fill: '#9AA2AA' }, tray);
  mk('path', { d: `M385,885 L925,885 L970,1275 L340,1275Z`, fill: 'url(#cqSteel)', opacity: .9 }, tray);
  const balls = []; const rows = 3, cols = 4;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const v = (r + .5) / rows, u = (c + .5) / cols, y = lerp(950, 1210, v), x = lerp(lerp(415, 365, v), lerp(895, 945, v), u), s = lerp(.85, 1.05, v);
    const b = G(tray); b.innerHTML = `<ellipse cx="0" cy="38" rx="56" ry="14" fill="rgba(0,0,0,.35)"/><ellipse cx="0" cy="0" rx="62" ry="44" fill="url(#cqBall)"/><ellipse cx="-20" cy="-16" rx="18" ry="9" fill="#fff" opacity=".75"/>` +
      [...Array(5)].map(() => `<rect x="${f1((rnd() - .5) * 70)}" y="${f1((rnd() - .5) * 46)}" width="10" height="7" rx="2" fill="${K.ham}" opacity=".85"/>`).join('');
    balls.push({ b, x, y, s, i: r * cols + c });
  }
  const frost = mk('path', { d: `M385,885 L925,885 L970,1275 L340,1275Z`, fill: '#BFE6FF', opacity: 0 }, tray);
  const flakes = [...Array(26)].map(() => ({ c: mk('path', { d: 'M0,-12 L0,12 M-10,-6 L10,6 M-10,6 L10,-6', stroke: '#E8F7FF', 'stroke-width': 3, 'stroke-linecap': 'round' }, root), x: 360 + rnd() * 600, ph: rnd(), v: .2 + rnd() * .2 }));
  const tm = timer(root, 190, 1150, 86, 'h');
  return (lt, D, t) => {
    appear(g, lt);
    const n = balls.length, a0 = D * .14, span = D * .34;
    balls.forEach(bb => { const k = eBack(p(lt, a0 + bb.i * span / n, .35)); tr(bb.b, bb.x, bb.y - (1 - k) * 50, Math.max(.01, bb.s * (.6 + .4 * k))); vis(bb.b, k > 0 ? 1 : 0); });
    const cold = eInOut(p(lt, D * .58, D * .2));
    frost.setAttribute('opacity', f1(cold * .28));
    flakes.forEach(f => { const k = (lt * f.v + f.ph) % 1; f.c.setAttribute('transform', `translate(${f1(f.x + Math.sin(t + f.ph * 6) * 20)},${f1(lerp(700, 1380, k))}) rotate(${f1(t * 40)})`); vis(f.c, cold * .8); });
    const tk = p(lt, D * .6, D * .32); tm.set(tk, 3, tk < .67 ? String(Math.floor(tk * 3)) : (tk < 1 ? '2' : '2–3'));
    tm.g.setAttribute('opacity', f1(clamp(p(lt, D * .56, .3))));
    vis(cup, 1 - cold * .6);
  };
};

// ---- REBOZADO: harina en las manos (dos palmadas), huevo bien escurrido y pan rallado ----
ILL.reboza = (box, o) => {
  const { root } = page(box); const g = G(root); const Y = 1080;
  const bowls = [[220, 'url(#cqFlour)'], [540, 'url(#cqEgg)'], [860, 'url(#cqCrumb)']];
  bowls.forEach(([x, f], i) => {
    mk('ellipse', { cx: x, cy: Y + 110, rx: 150, ry: 30, fill: 'rgba(0,0,0,.4)' }, g);
    mk('path', { d: `M${x - 150},${Y} Q${x - 140},${Y + 120} ${x},${Y + 125} Q${x + 140},${Y + 120} ${x + 150},${Y}Z`, fill: 'url(#cqBowl)' }, g);
    mk('ellipse', { cx: x, cy: Y, rx: 150, ry: 42, fill: '#E9DDCB' }, g);
    mk('ellipse', { cx: x, cy: Y + 4, rx: 132, ry: 34, fill: f }, g);
    if (i === 2) for (let k = 0; k < 40; k++) mk('circle', { cx: f1(x + (rnd() - .5) * 230), cy: f1(Y + 4 + (rnd() - .5) * 52), r: f1(2 + rnd() * 3), fill: rnd() < .5 ? '#9C6A2C' : '#F6D28E' }, g);
    if (i === 1) mk('ellipse', { cx: x - 40, cy: Y - 6, rx: 40, ry: 8, fill: '#fff', opacity: .55 }, g);
  });
  // rejilla final
  const rack = G(g); for (let k = 0; k < 7; k++) mk('line', { x1: 300 + k * 80, y1: 1290, x2: 280 + k * 80, y2: 1370, stroke: '#b9c0c6', 'stroke-width': 5 }, rack);
  mk('rect', { x: 260, y: 1286, width: 560, height: 8, rx: 4, fill: '#d6dbe0' }, rack);
  // la croqueta (bolita) que pasa por los tres
  const ball = G(root);
  const raw = mk('path', { d: 'M-35.0,-40.0 L35.0,-40.0 A49.6,40.0 0 0 1 35.0,40.0 L-35.0,40.0 A49.6,40.0 0 0 1 -35.0,-40.0Z', fill: 'url(#cqBall)' }, ball);
  const flour = mk('path', { d: 'M-35.0,-42.0 L35.0,-42.0 A52.08,42.0 0 0 1 35.0,42.0 L-35.0,42.0 A52.08,42.0 0 0 1 -35.0,-42.0Z', fill: '#FFFFFF', opacity: 0 }, ball);
  const egg = mk('path', { d: 'M-35.0,-44.0 L35.0,-44.0 A54.56,44.0 0 0 1 35.0,44.0 L-35.0,44.0 A54.56,44.0 0 0 1 -35.0,-44.0Z', fill: '#F6C64A', opacity: 0 }, ball);
  const crumbG = G(ball); for (let k = 0; k < 70; k++) { const a = rnd() * 6.28, rr = Math.sqrt(rnd()); mk('circle', { cx: f1(Math.cos(a) * rr * 80), cy: f1(Math.sin(a) * rr * 38), r: f1(2.5 + rnd() * 3), fill: rnd() < .5 ? '#E3A447' : '#F6D28E' }, crumbG); }
  const hi = mk('ellipse', { cx: -22, cy: -18, rx: 18, ry: 8, fill: '#fff', opacity: .6 }, ball);
  const drips = [...Array(3)].map(() => mk('ellipse', { rx: 7, ry: 10, fill: '#F6C64A' }, root));
  const puffs = [...Array(16)].map(() => ({ c: mk('circle', { r: f1(6 + rnd() * 10), fill: '#FFFFFF' }, root), a: rnd() * 6.28, v: 40 + rnd() * 80 }));
  const stops = [[220, 930], [540, 930], [860, 930], [540, 1238]];
  return (lt, D, t) => {
    appear(g, lt);
    const seg = [D * .06, D * .3, D * .36, D * .56, D * .62, D * .8, D * .86];
    let x, y;
    if (lt < seg[1]) { x = 220; y = 930 + Math.abs(Math.sin(lt * 8)) * -14; }
    else if (lt < seg[2]) { const k = eInOut(p(lt, seg[1], seg[2] - seg[1])); x = lerp(220, 540, k); y = 930 - Math.sin(Math.PI * k) * 90; }
    else if (lt < seg[3]) { const k = p(lt, seg[2], seg[3] - seg[2]); x = 540; y = 930 + Math.sin(Math.PI * Math.min(1, k * 1.6)) * 70; }
    else if (lt < seg[4]) { const k = eInOut(p(lt, seg[3], seg[4] - seg[3])); x = lerp(540, 860, k); y = 930 - Math.sin(Math.PI * k) * 90; }
    else if (lt < seg[5]) { x = 860 + Math.sin(lt * 7) * 14; y = 940; }
    else { const k = eInOut(p(lt, seg[5], seg[6] - seg[5])); x = lerp(860, 540, k); y = lerp(940, 1238, k) - Math.sin(Math.PI * k) * 60; }
    ball.setAttribute('transform', `translate(${f1(x)},${f1(y)}) rotate(${f1(Math.sin(lt * 3) * 12)})`);
    vis(ball, clamp(p(lt, 0, .3)));
    vis(flour, clamp(p(lt, seg[0] + .2, .5)) * .78 * (1 - p(lt, seg[2] + .2, .3)));
    vis(egg, clamp(p(lt, seg[2] + .2, .3)) * .8 * (1 - p(lt, seg[4] + .3, .3)));
    vis(crumbG, clamp(p(lt, seg[4] + .25, (seg[5] - seg[4]) * .7))); vis(raw, 1);
    // dos palmadas: dos nubecitas de harina
    const claps = [seg[0] + .25, seg[0] + .75];
    puffs.forEach((pf, i) => { const at = claps[i % 2], k = p(lt, at, .5); pf.c.setAttribute('cx', f1(220 + Math.cos(pf.a) * pf.v * k)); pf.c.setAttribute('cy', f1(820 + Math.sin(pf.a) * pf.v * k * .6)); vis(pf.c, k > 0 && k < 1 ? (1 - k) * .7 : 0); });
    // huevo escurrido: gotas que caen al cuenco
    drips.forEach((dp, i) => { const k = ((lt - seg[3] + i * .2) % .6) / .6, on = lt > seg[3] && lt < seg[4] + .2; dp.setAttribute('cx', f1(540 + (i - 1) * 22)); dp.setAttribute('cy', f1(980 + k * 90)); vis(dp, on ? 1 - k : 0); });
  };
};

// ---- FRITURA: cazo alto con mucho aceite; la miga burbujea (ya está) y entran pocas croquetas ----
ILL.fritura = (box, o) => {
  const { root, defs } = page(box); const g = G(root); const cx = 540, top = 930, RX = 330, RY = 92, H = 380;
  mk('ellipse', { cx, cy: top + H + 30, rx: RX + 30, ry: 40, fill: 'rgba(0,0,0,.45)' }, g);
  mk('ellipse', { cx, cy: top, rx: RX, ry: RY, fill: '#26292d' }, g);
  mk('ellipse', { cx, cy: top + 22, rx: RX - 14, ry: RY - 14, fill: 'url(#cqOil)' }, g);
  const bub = G(g), fry = G(g);
  const bubbles = [...Array(30)].map(() => { const a = rnd() * 6.28, rr = Math.sqrt(rnd()) * .9; return { c: mk('circle', { fill: 'none', stroke: '#FFF3C4', 'stroke-width': 3 }, bub), x: cx + Math.cos(a) * rr * (RX - 40), y: top + 22 + Math.sin(a) * rr * (RY - 30), ph: rnd(), sp: 1 + rnd() }; });
  // miga de pan chivato
  const crumb = mk('path', { d: 'M-20,-12 L14,-16 L24,4 L8,16 L-18,12Z', fill: '#E8C27A', stroke: '#B8873C', 'stroke-width': 3 }, g);
  const cb = [...Array(12)].map(() => ({ c: mk('circle', { fill: 'none', stroke: '#FFFBE6', 'stroke-width': 3 }, g), a: rnd() * 6.28, ph: rnd() }));
  // tres croquetas (pocas) flotando: de crudas a doradas
  const cq = [[-160, 26, -8], [20, 10, 6], [190, 30, -4]].map(([dx, dy, r]) => {
    const raw = entera(fry, defs, cx + dx, top + 22 + dy, 120, 46, r, true), gold = entera(fry, defs, cx + dx, top + 22 + dy, 120, 46, r, false);
    return { raw, gold, dx, dy, r };
  });
  // pared delantera del cazo (tapa la parte sumergida) y borde
  mk('path', { d: `M${cx - RX},${top} A${RX},${RY} 0 0 0 ${cx + RX},${top} L${cx + RX},${top + H - 40} Q${cx + RX},${top + H} ${cx + RX - 40},${top + H} L${cx - RX + 40},${top + H} Q${cx - RX},${top + H} ${cx - RX},${top + H - 40}Z`, fill: 'url(#cqSteel)' }, g);
  mk('path', { d: `M${cx - RX},${top} A${RX},${RY} 0 0 0 ${cx + RX},${top}`, fill: 'none', stroke: '#f6f8fa', 'stroke-width': 7 }, g);
  mk('rect', { x: cx + RX - 6, y: top + 40, width: 150, height: 40, rx: 20, fill: '#2c3035' }, g);
  const ok = G(root); ok.innerHTML = `<circle r="56" fill="${K.green}"/><path d="M-24,2 L-6,20 L26,-18" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>`;
  return (lt, D, t) => {
    appear(g, lt);
    const ck = p(lt, D * .08, .5), crX = cx - 20, crY = lerp(760, top + 26, eOut(ck));
    crumb.setAttribute('transform', `translate(${crX},${f1(crY)}) rotate(${f1(ck * 90)})`); vis(crumb, ck > 0 ? 1 - p(lt, D * .42, .3) : 0);
    cb.forEach(b => { const ph = (t * 2.2 + b.ph) % 1, on = lt > D * .08 + .5 && lt < D * .45; b.c.setAttribute('cx', f1(crX + Math.cos(b.a) * (28 + ph * 30))); b.c.setAttribute('cy', f1(top + 26 + Math.sin(b.a) * (10 + ph * 12))); b.c.setAttribute('r', f1(3 + ph * 6)); vis(b.c, on ? (1 - ph) * .9 : 0); });
    const okk = eBack(p(lt, D * .26, .45)); tr(ok, 900, 790, Math.max(.01, okk) * (1 - p(lt, D * .5, .3))); vis(ok, okk > 0 && lt < D * .5 + .3 ? 1 : 0);
    const heat = .5 + .5 * p(lt, D * .5, .5);
    bubbles.forEach(b => { const ph = (t * b.sp * 1.4 + b.ph) % 1, on = lt > D * .5; b.c.setAttribute('cx', f1(b.x)); b.c.setAttribute('cy', f1(b.y)); b.c.setAttribute('r', f1(2 + ph * 8 * heat)); b.c.setAttribute('opacity', f1(on ? (1 - ph) * .8 : (1 - ph) * .25)); });
    cq.forEach((c, i) => {
      const k = p(lt, D * .5 + i * .25, .5), gk = eInOut(p(lt, D * .62 + i * .15, D * .3));
      const y = lerp(top - 220, top + 22 + c.dy, eOut(k)) + Math.sin(t * 3 + i) * 3;
      [c.raw, c.gold].forEach(e => tr(e.g, cx + c.dx, y, 1, c.r + Math.sin(t * 2 + i) * 3));
      vis(c.raw.g, k > 0 ? 1 : 0); vis(c.gold.g, k > 0 ? gk : 0);
    });
  };
};
