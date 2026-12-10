// Extra 14 · Corona de hojaldre salada — ilustraciones, escenas y fondo propios.
// Se ejecuta dentro de engine.html (helpers: mk, div, pop, p, lerp, eBack, eOut, eInOut, clamp, rnd, hexMix, steamD, md, chipHTML, ILL, SCENES…).
// Todo se dibuja en coordenadas de página (1080×1920). En los pasos, las ilustraciones quedan entre y≈720
// (debajo de títulos y chips) e y≈1410 (encima de los subtítulos). Nada animado cruza un texto.

// ---- fondo: franja de mantel de cuadros arriba y abajo, fija ----
const DECO = document.getElementById('deco');
div('ch14band', null, 'top:0', DECO);
div('ch14band', null, 'bottom:0', DECO);

// ---- escenas propias ----
SCENES.gancho = ({ s, add }) => {
  add(s.badge, 'rn', '', { instant: true });
  add(md(s.title), 'c title hk', 'top:292px;padding:0 30px', { instant: true });
  add(`<span>${s.sub}</span>`, 'c sub hk', 'top:606px', { instant: true });
};
SCENES.cierre = ({ s, add, anims }) => {
  add(md(s.title), 'c title', 'top:262px;padding:0 50px;font-size:110px', { at: .05, dy: 60 });
  const cw = add('', 'chips', 'left:50px;right:50px;top:516px', { at: 0, raw: true });
  const ch = div('chip cta', chipHTML(s.chip), null, cw); anims.push([ch, { at: .3, scale: .6, dy: 20 }]);
  add(md(s.sub), 'c sub', 'top:632px;padding:0 70px', { at: .5 });
};
// Cantidades: tres tarjetas que entran cuando la voz nombra cada ingrediente; en ese momento cae a la corona.
SCENES.cantidades = ({ s, add, anims, stepLabel }) => {
  add(`<span class="badge">${stepLabel()}</span>`, 'c', 'top:250px', { at: .05 });
  const norm = w => w.toLowerCase().replace(/[^a-záéíóúñ]/g, '');
  const D = s.end - s.start, words = s.words || [];
  const find = (key, fb) => { const w = words.find(w => norm(w.w) === norm(key)); return w ? Math.max(.05, w.start - s.start - .15) : fb; };
  const at = s.items.map((it, i) => find(it[2], .2 + i * D * .22));
  s.items.forEach((it, i) => add(`<b>${it[0]}</b><span>${it[1]}</span>`, 'qty', `left:${48 + i * 336}px`, { at: at[i], scale: .6, dy: 30 }));
  const cw = add('', 'chips', 'left:40px;right:40px;top:572px', { at: 0, raw: true });
  const ch = div('chip', chipHTML(s.chip), null, cw); anims.push([ch, { at: find(s.chipWord, D * .75), scale: .6, dy: 20 }]);
  s.illus.dropAt = at;
};

// ---- piezas comunes ----
const page = (box, defs = '') => {
  box.innerHTML = `<svg viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:visible"><defs>${defs}</defs></svg>`;
  return box.firstChild;
};
const RAD = Math.PI / 180, SQ = .62;          // SQ: aplastamiento de la vista en perspectiva
const RR = 400, R0 = 138;                      // radio exterior de la corona y del hueco central
const RAW = { top: '#f3dcab', edge: '#d7b06c', base: '#eed39d', side: ['#e2c088', '#f4e2b8'] };
const GOLD = { top: '#dc9842', edge: '#9a5517', base: '#c9832f', side: ['#a8641f', '#e7b062'] };
const annulus = (r1, r2) => `M${r1},0 A${r1},${r1} 0 1 0 ${-r1},0 A${r1},${r1} 0 1 0 ${r1},0 Z M${r2},0 A${r2},${r2} 0 1 1 ${-r2},0 A${r2},${r2} 0 1 1 ${r2},0 Z`;
const pol = (r, a) => [r * Math.cos(a * RAD), r * Math.sin(a * RAD)];
const sector = (a, h, r) => { const [x1, y1] = pol(r, a - h), [x2, y2] = pol(r, a + h); return `M0,0 L${x1},${y1} A${r},${r} 0 0 1 ${x2},${y2} Z`; };

// Capa superior de la corona (coordenadas planas, vista cenital): base, relleno, 8 triángulos, plato y cortes.
function coronaTop(g, o) {
  const base = mk('path', { d: annulus(RR, R0), 'fill-rule': 'evenodd', stroke: '#b98a45', 'stroke-width': 4 }, g);
  // relleno: jamón (lonchas onduladas) y brie (cuñas con corteza blanca), en anillo
  const fill = mk('g', {}, g), pieces = [];
  for (let i = 0; i < 12; i++) {
    const a = i * 30 + 8, r = R0 + 70 + (i % 2) * 110, e = mk('g', {}, fill);
    mk('path', { d: 'M-62,-20 Q-30,-46 0,-22 Q30,-46 62,-18 Q70,14 40,26 Q8,44 -20,26 Q-58,34 -66,6 Z', fill: '#c9505a', stroke: '#9c2f3a', 'stroke-width': 4 }, e);
    mk('path', { d: 'M-44,-6 Q-6,-20 40,-2', fill: 'none', stroke: '#f6d6cf', 'stroke-width': 7, 'stroke-linecap': 'round' }, e);
    pieces.push({ e, a, r, rot: a + 70 + (i % 3) * 25, kind: 0, d: i / 12 });
  }
  for (let i = 0; i < 9; i++) {
    const a = i * 40 + 24, r = R0 + 120 + (i % 2 ? -36 : 40), e = mk('g', {}, fill);
    mk('rect', { x: -46, y: -30, width: 92, height: 60, rx: 14, fill: '#fffaf0', stroke: '#e6d2a0', 'stroke-width': 5 }, e);
    mk('rect', { x: -32, y: -18, width: 64, height: 36, rx: 8, fill: '#f6e3a8' }, e);
    pieces.push({ e, a, r, rot: a + 90, kind: 1, d: i / 9 });
  }
  // brie fundido que asoma entre los triángulos
  const melt = mk('g', { opacity: 0 }, g);
  for (let k = 0; k < 8; k++) { const a = k * 45 + 22.5, [x, y] = pol(RR - 70, a); mk('ellipse', { cx: x, cy: y, rx: 34, ry: 22, fill: '#fff4d2', transform: `rotate(${a} ${x} ${y})` }, melt); }
  // triángulos (se recalculan en cada fotograma)
  const tris = [...Array(8)].map((_, k) => {
    const tg = mk('g', {}, g);
    return { a: k * 45, body: mk('path', { 'stroke-width': 12, 'stroke-linejoin': 'round' }, tg),
      lines: [0, 1].map(() => mk('path', { fill: 'none', 'stroke-width': 5, 'stroke-linecap': 'round', opacity: .55 }, tg)),
      gloss: mk('path', { fill: '#fff', opacity: 0 }, tg),
      seeds: [...Array(7)].map((_, j) => ({ e: mk('ellipse', { rx: 7, ry: 3.6, fill: j % 3 ? '#fff6e0' : '#2b1a10', opacity: 0 }, tg), u: .18 + ((j * 37) % 70) / 100, v: (((j * 53) % 100) / 100 - .5) * .7, r: (j * 61) % 180 })) };
  });
  const cuts = [...Array(8)].map((_, k) => mk('line', { x1: 0, y1: 0, x2: 0, y2: 0, stroke: '#8a5a22', 'stroke-width': 6, 'stroke-linecap': 'round', opacity: 0 }, g));
  const plate = mk('g', { opacity: 0 }, g);
  mk('circle', { r: R0 + 14, fill: '#ffffff', stroke: '#d9cdb8', 'stroke-width': 8 }, plate);
  mk('circle', { r: R0 - 28, fill: 'none', stroke: '#eae2d4', 'stroke-width': 5 }, plate);
  // pintura de huevo: gota que cae por un corte (paso del huevo)
  return st => {
    base.setAttribute('fill', hexMix(RAW.base, GOLD.base, st.gold));
    pieces.forEach(pc => {
      const k = st.fillK ? st.fillK(pc) : 1, [x, y] = pol(pc.r, pc.a);
      pc.e.setAttribute('opacity', k > 0 ? 1 : 0);
      pc.e.setAttribute('transform', `translate(${x},${y - (1 - k) * 260}) rotate(${pc.rot}) scale(${lerp(1.5, 1, k)})`);
    });
    melt.setAttribute('opacity', st.melt || 0);
    const top = hexMix(RAW.top, GOLD.top, st.gold), edge = hexMix(RAW.edge, GOLD.edge, st.gold);
    tris.forEach((tr, k) => {
      const f = st.foldK ? st.foldK(k) : 1, rt = lerp(0, RR - 14, eInOut(f)), h = 22.5;
      const [x1, y1] = pol(R0, tr.a - h), [x2, y2] = pol(R0, tr.a + h), [xt, yt] = pol(rt, tr.a);
      // mientras se dobla, la punta pasa por el borde: se ve la cara de abajo, algo más pálida
      const flip = f > 0 && f < 1 ? Math.sin(f * Math.PI) * .5 : 0;
      tr.body.setAttribute('d', `M${x1},${y1} L${xt},${yt} L${x2},${y2} Z`);
      tr.body.setAttribute('fill', hexMix(top, '#fbefd2', flip));
      tr.body.setAttribute('stroke', f > 0 || st.seams ? edge : hexMix(top, '#fbefd2', flip));
      // líneas de capas (hojaldre) paralelas a los lados
      tr.lines.forEach((ln, j) => { const s1 = j ? .72 : .86, [a1, b1] = [lerp(xt, x1, .15), lerp(yt, y1, .15)], [a2, b2] = [lerp(xt, x1, s1), lerp(yt, y1, s1)], [c1, d1] = [lerp(xt, x2, .15), lerp(yt, y2, .15)], [c2, d2] = [lerp(xt, x2, s1), lerp(yt, y2, s1)];
        ln.setAttribute('d', `M${a2},${b2} L${a1},${b1} M${c1},${d1} L${c2},${d2}`); ln.setAttribute('stroke', edge); ln.setAttribute('opacity', f >= 1 ? .5 : 0); });
      const gk = st.glossK ? st.glossK(k) : (st.gloss || 0), mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
      tr.gloss.setAttribute('d', `M${lerp(mx, x1, .55) + (xt - mx) * .12},${lerp(my, y1, .55) + (yt - my) * .12} L${lerp(mx, xt, .78)},${lerp(my, yt, .78)} L${lerp(mx, x2, .2) + (xt - mx) * .12},${lerp(my, y2, .2) + (yt - my) * .12} Z`);
      tr.gloss.setAttribute('opacity', gk * .28);
      tr.seeds.forEach(sd => { const bx = lerp(mx, xt, sd.u), by = lerp(my, yt, sd.u), w = (1 - sd.u) * sd.v; const x = bx + (x2 - x1) * w, y = by + (y2 - y1) * w;
        sd.e.setAttribute('transform', `translate(${x},${y}) rotate(${sd.r})`); sd.e.setAttribute('opacity', (st.seeds || 0) * (f >= 1 ? 1 : 0)); });
    });
    cuts.forEach((c, k) => { const ck = st.cutK ? st.cutK(k) : 0, [x, y] = pol(R0 * ck, k * 45 + 22.5); c.setAttribute('x2', x); c.setAttribute('y2', y); c.setAttribute('opacity', ck > 0 && ck < 1.01 && st.showCuts ? 1 : 0); });
    plate.setAttribute('opacity', st.plate || 0);
    plate.setAttribute('transform', `translate(0,${-(st.plateUp || 0)})`);
  };
}
// ---- CORONA: gancho (se corta y se saca una porción mientras gira), relleno, cortes, huevo, horno y cierre ----
ILL.corona = (box, o) => {
  const id = ++uid, mode = o.mode || 'done', cx = o.cx ?? 540, cy0 = o.cy ?? 1150, sc0 = o.sc ?? 1, SL = 45; // porción que se saca
  const defs = `<clipPath id="cs${id}"><path d="${sector(SL, 22.5, RR + 30)}"/></clipPath>
    <clipPath id="cm${id}"><path clip-rule="evenodd" d="M-600,-600 H600 V600 H-600 Z ${sector(SL, 22.5, RR + 30)}"/></clipPath>
    <radialGradient id="ov${id}" cx=".5" cy=".55" r=".6"><stop offset="0" stop-color="#ffb347"/><stop offset=".7" stop-color="#e2622a"/><stop offset="1" stop-color="#7a2a14"/></radialGradient>`;
  const svg = page(box, defs);
  // horno (solo en el paso de hornear): ventana con resplandor detrás de la corona
  let oven = null;
  if (mode === 'bake') {
    oven = mk('g', { opacity: 0 }, svg);
    mk('rect', { x: 70, y: 742, width: 940, height: 660, rx: 46, fill: '#3a2a22' }, oven);
    oven.glow = mk('rect', { x: 110, y: 782, width: 860, height: 580, rx: 30, fill: `url(#ov${id})` }, oven);
    oven.bars = [0, 1, 2].map(i => mk('path', { d: `M160,${812 + i * 0} Q540,${812} 920,812`, stroke: '#ffdd8a', 'stroke-width': 10, fill: 'none', 'stroke-linecap': 'round', opacity: 0 }, oven));
    mk('rect', { x: 110, y: 782, width: 860, height: 580, rx: 30, fill: 'none', stroke: 'rgba(255,255,255,.25)', 'stroke-width': 6 }, oven);
  }
  const shadow = mk('ellipse', { cx, cy: cy0 + 70, rx: 430, ry: 120, fill: 'rgba(90,50,10,.22)', style: 'filter:blur(14px)' }, svg);
  const G = mk('g', {}, svg), SQG = mk('g', {}, G);
  const parts = (o.hook ? [['m', `url(#cm${id})`], ['s', `url(#cs${id})`]] : [['m', null]]).map(([n, clip]) => {
    const P = mk('g', {}, SQG);
    const sides = [...Array(5)].map((_, i) => { const w = mk('g', {}, P); const r = mk('g', clip ? { 'clip-path': clip } : {}, w); return { w, r }; });
    const sideUpd = sides.map(sd => { const L = mk('path', { d: annulus(RR, R0), 'fill-rule': 'evenodd' }, sd.r); return L; });
    const tw = mk('g', {}, P), tr = mk('g', clip ? { 'clip-path': clip } : {}, tw), upd = coronaTop(tr, o);
    return { n, P, sides, sideUpd, tw, tr, upd };
  });
  // vapor, hilos de queso y migas (en coordenadas de pantalla)
  const steam = [...Array(4)].map(() => mk('path', { fill: 'none', stroke: '#fff', 'stroke-width': 16, 'stroke-linecap': 'round', opacity: 0 }, svg));
  const strings = o.hook ? [...Array(3)].map(() => mk('path', { fill: '#fff4d2', stroke: '#f1dca6', 'stroke-width': 2 }, svg)) : [];
  const crumbs = o.hook ? [...Array(14)].map((_, i) => ({ e: mk('path', { d: 'M-9,-5 L8,-7 L10,5 L-7,7 Z', fill: i % 2 ? '#e2a24c' : '#f3d08e' }, svg), ph: i / 14, vx: (i % 2 ? 1 : -1) * (40 + (i * 37) % 90), vy: 160 + (i * 53) % 120 })) : [];
  // pincel y gota de huevo (paso del huevo)
  let brush = null, drop = null;
  if (mode === 'egg') {
    brush = mk('g', { opacity: 0 }, svg);
    mk('rect', { x: -14, y: -250, width: 28, height: 200, rx: 12, fill: '#b9894f' }, brush);
    mk('rect', { x: -40, y: -60, width: 80, height: 30, rx: 6, fill: '#c9ced4' }, brush);
    mk('path', { d: 'M-40,-32 L40,-32 L34,30 Q0,40 -34,30 Z', fill: '#f2c94c', stroke: '#d9a92e', 'stroke-width': 3 }, brush);
    drop = mk('g', { opacity: 0 }, svg);
    drop.ring = mk('circle', { r: 64, fill: 'none', stroke: '#c0262f', 'stroke-width': 10 }, drop);
    mk('path', { d: 'M0,-30 Q22,0 14,18 Q0,32 -14,18 Q-22,0 0,-30 Z', fill: '#f5c13a', stroke: '#d79a1a', 'stroke-width': 3 }, drop);
    drop.x = mk('path', { d: 'M40,-52 L70,-22 M70,-52 L40,-22', stroke: '#c0262f', 'stroke-width': 10, 'stroke-linecap': 'round' }, drop);
  }
  // regla de los 3 cm (paso de cantidades)
  let ruler = null;
  if (mode === 'fill') { ruler = mk('g', { opacity: 0 }, svg); ruler.l = mk('path', { stroke: '#c0262f', 'stroke-width': 7, fill: 'none', 'stroke-linecap': 'round' }, ruler); }
  // reloj (horno)
  let dial = null;
  if (o.dial) {
    dial = mk('g', { opacity: 0 }, svg);
    mk('circle', { r: 100, fill: '#fffdf7', stroke: '#e2b765', 'stroke-width': 12 }, dial);
    dial.arc = mk('circle', { r: 100, fill: 'none', stroke: '#c0262f', 'stroke-width': 12, 'stroke-linecap': 'round', transform: 'rotate(-90)', 'stroke-dasharray': 629, 'stroke-dashoffset': 629 }, dial);
    const tx = mk('text', { y: 12, 'text-anchor': 'middle', 'font-family': 'Inter', 'font-weight': 800, 'font-size': 60, 'letter-spacing': -2, fill: '#2b1a10' }, dial); tx.textContent = o.dial.label;
    const u = mk('text', { y: 56, 'text-anchor': 'middle', 'font-family': 'Inter', 'font-weight': 800, 'font-size': 32, fill: '#c0262f' }, dial); u.textContent = 'min';
  }
  // de coordenadas planas a pantalla
  const toScreen = (x, y, th, sc, cy, lift = 0) => { const c = Math.cos(th * RAD), s = Math.sin(th * RAD); const X = x * c - y * s, Y = x * s + y * c; return [cx + X * sc, cy + Y * SQ * sc - lift * sc]; };

  return (lt, D, t) => {
    let th = 0, sc = sc0, cy = cy0, thick = 44;
    const st = { gold: 1, seeds: 1, gloss: .5, melt: .9 };
    if (mode === 'done') { const e = o.hook ? 1 : eBack(p(lt, 0, .6)); th = t * (o.hook ? 24 : 16); sc = sc0 * (o.hook ? lerp(.97, 1.06, eOut(p(lt, 0, 2.6))) : lerp(.7, 1, e)); cy = cy0 + (1 - e) * 60; }
    if (o.hook) { th = 8 + lt * 24; sc = sc0 * lerp(.97, 1.06, eOut(p(lt, 0, 2.6))); }
    if (mode === 'fill') {
      const e = eBack(p(lt, 0, .5)); th = -10 + lt * 6; sc = sc0 * lerp(.8, 1, e); thick = 12;
      Object.assign(st, { gold: 0, seeds: 0, gloss: 0, melt: 0, plate: 1, foldK: () => 0 });
      const at = o.dropAt || [.3, 1.2, 2.2];
      st.fillK = pc => eOut(p(lt, at[pc.kind] + .1 + pc.d * .5, .35));
    }
    if (mode === 'fold') {
      th = -10 + lt * 5; thick = 12;
      Object.assign(st, { gold: 0, seeds: 0, gloss: 0, melt: 0, showCuts: true });
      st.plate = 1 - p(lt, D * .04, .35); st.plateUp = eInOut(p(lt, D * .04, .4)) * 260;
      st.cutK = k => eOut(p(lt, D * .14 + k * D * .035, .22));
      st.foldK = k => p(lt, D * .45 + k * D * .045, .45);
    }
    if (mode === 'egg') {
      th = -6 + lt * 4; thick = 12;
      Object.assign(st, { gold: 0, seeds: 0, melt: 0 });
      st.glossK = k => eOut(p(lt, D * .1 + k * D * .06, .35));
    }
    if (mode === 'bake') {
      th = lt * 10; const g = eInOut(p(lt, D * .12, D * .62)); thick = lerp(12, 50, g);
      Object.assign(st, { gold: g, seeds: 1, gloss: .2 + g * .4, melt: g * .9 });
      oven.setAttribute('opacity', clamp(p(lt, 0, .3)));
      oven.glow.setAttribute('opacity', .55 + .35 * g + .06 * Math.sin(t * 7));
      oven.bars.forEach((b, i) => b.setAttribute('opacity', .4 + .4 * Math.abs(Math.sin(t * 3 + i))));
      cy = cy0 - (thick - 12) * .5 * sc;
    }
    // lift/offset de la porción (gancho)
    const off = o.hook ? lerp(26, 175, eInOut(p(lt, .05, 2.3))) : 0, lift = o.hook ? lerp(4, 80, eInOut(p(lt, .3, 2.1))) : 0;
    const [ox, oy] = pol(off, SL);
    G.setAttribute('transform', `translate(${cx},${cy}) scale(${sc})`);
    SQG.setAttribute('transform', `scale(1,${SQ})`);
    shadow.setAttribute('cy', cy + thick * sc + 40 * sc); shadow.setAttribute('rx', 430 * sc); shadow.setAttribute('ry', 120 * sc);
    parts.forEach(pt => {
      const isS = pt.n === 's', o2 = isS ? `translate(${ox},${oy})` : '';
      pt.P.setAttribute('transform', isS ? `translate(0,${-lift / SQ})` : '');
      pt.sides.forEach((sd, i) => { const dk = thick * (1 - i / 5); sd.w.setAttribute('transform', `translate(0,${dk / SQ})`); sd.r.setAttribute('transform', `rotate(${th}) ${o2}`); pt.sideUpd[i].setAttribute('fill', hexMix(RAW.side[i % 2], GOLD.side[i % 2], st.gold)); });
      pt.tr.setAttribute('transform', `rotate(${th}) ${o2}`);
      pt.upd(st);
    });
    // vapor: en el gancho, el cierre y al final del horno
    const sOn = mode === 'done' ? 1 : mode === 'bake' ? p(lt, D * .6, .6) : 0;
    steam.forEach((sp, i) => { sp.setAttribute('d', steamD(cx - 210 + i * 140, cy - 40 * sc, i, t * 1.2, 190 * sc)); sp.setAttribute('opacity', sOn * (.22 + .1 * Math.sin(t * 1.6 + i))); });
    if (o.hook) {
      // hilos de queso entre la corona y la porción que se separa
      [R0 + 60, (R0 + RR) / 2, RR - 70].forEach((r, i) => {
        const [x, y] = pol(r, SL - 22.5 + 3), a = toScreen(x, y, th, sc, cy), b = toScreen(x + ox, y + oy, th, sc, cy, lift);
        const len = Math.hypot(b[0] - a[0], b[1] - a[1]), w = Math.max(0, 16 - len * .07) * (i === 1 ? 1.3 : 1);
        const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2 + len * .18;
        strings[i].setAttribute('d', `M${a[0] - w},${a[1]} Q${mx},${my} ${b[0] - w},${b[1]} L${b[0] + w},${b[1]} Q${mx},${my + w * .6} ${a[0] + w},${a[1]} Z`);
        strings[i].setAttribute('opacity', len > 230 ? 0 : 1);
      });
      const [px0, py0] = pol((R0 + RR) / 2, SL), [cxp, cyp] = toScreen(px0 + ox, py0 + oy, th, sc, cy, lift);
      crumbs.forEach(c => { const k = (lt * 1.1 + c.ph) % 1; c.e.setAttribute('transform', `translate(${cxp + c.vx * k},${cyp - c.vy * k + 260 * k * k}) rotate(${k * 300 * (c.vx > 0 ? 1 : -1)})`); c.e.setAttribute('opacity', k > .85 ? (1 - k) * 6 : 1); });
    }
    if (brush) {
      const k = clamp(p(lt, D * .1, D * .55)), a = lerp(-40, 330, k) + th, [x, y] = toScreen(...pol(RR * .62, a - th), th, sc, cy);
      brush.setAttribute('opacity', clamp(p(lt, D * .05, .2)) * (1 - p(lt, D * .66, .2)));
      brush.setAttribute('transform', `translate(${x},${y - 30}) rotate(${Math.sin(lt * 9) * 14})`);
      // la gota: en un corte del frente (entre dos triángulos), con aviso
      const gk = p(lt, D * .62, .3), [gx, gy] = toScreen(...pol(RR - 90, 112.5), th, sc, cy);
      drop.setAttribute('opacity', gk);
      drop.setAttribute('transform', `translate(${gx},${gy + eOut(p(lt, D * .66, .6)) * 40}) scale(${lerp(.5, 1, eBack(gk))})`);
      drop.ring.setAttribute('r', 62 + 6 * Math.sin(t * 8));
    }
    if (ruler) {
      const k = p(lt, (o.dropAt || [0, 0, 2.4])[2], .4), a = 90 - th;
      const [x1, y1] = toScreen(...pol(RR - 54, a), th, sc, cy), [x2, y2] = toScreen(...pol(RR, a), th, sc, cy);
      ruler.setAttribute('opacity', clamp(k * 2));
      ruler.l.setAttribute('d', `M${x1 - 30},${y1} L${x1 + 30},${y1} M${x1},${y1} L${x2},${y2 + 4} M${x2 - 30},${y2 + 4} L${x2 + 30},${y2 + 4}`);
    }
    if (dial) { const k0 = eBack(p(lt, .25, .4)), k = eInOut(p(lt, .4, D * .55)); dial.setAttribute('opacity', clamp(p(lt, .25, .2))); dial.setAttribute('transform', `translate(212,880) scale(${lerp(.5, 1, k0)})`); dial.arc.setAttribute('stroke-dashoffset', 629 * (1 - k)); }
  };
};

// ---- CAPAS: corte del hojaldre visto de lado. «warm»: la mantequilla se funde y no sube. «cold»: el vapor separa las láminas ----
ILL.capas = (box, o) => {
  const svg = page(box), warm = o.mode === 'warm', N = 7, X0 = 170, X1 = 910, BASE = 1330, DH = 34, BH = 14;
  mk('rect', { x: 130, y: BASE + 4, width: 820, height: 26, rx: 13, fill: '#8f949a' }, svg);           // bandeja
  const heat = [...Array(5)].map((_, i) => mk('path', { fill: 'none', stroke: '#ff7a3a', 'stroke-width': 10, 'stroke-linecap': 'round', opacity: 0 }, svg));
  const dough = [], butter = [], vap = [];
  for (let i = 0; i < N; i++) {
    dough.push(mk('rect', { x: X0, width: X1 - X0, height: DH, rx: 12 }, svg));
    if (i < N - 1) butter.push(mk('rect', { x: X0 + 14, width: X1 - X0 - 28, height: BH, rx: 5, fill: '#f7cf3f' }, svg));
    if (i < N - 1) vap.push([...Array(7)].map((_, j) => ({ c: mk('circle', { fill: '#fff', opacity: 0 }, svg), x: X0 + 70 + j * 92 + (i % 2) * 40, ph: (i * 7 + j * 3) % 10 / 10 })));
  }
  const drips = warm ? [...Array(4)].map((_, i) => mk('path', { fill: '#f7cf3f', opacity: 0 }, svg)) : [];
  // termómetro (warm) o copo de nieve (cold), a la derecha del bloque, debajo de los chips
  const icon = div('a emo', warm ? '🌡️' : '❄️', `left:60px;top:730px;font-size:120px;opacity:0`, box);
  const verdict = mk('g', { opacity: 0 }, svg);
  mk('circle', { r: 66, fill: warm ? '#c0262f' : '#2f8a4c' }, verdict);
  mk('path', { d: warm ? 'M-26,-26 L26,26 M26,-26 L-26,26' : 'M-30,2 L-8,24 L30,-22', stroke: '#fff', 'stroke-width': 16, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, verdict);
  return (lt, D, t) => {
    const ent = eOut(p(lt, 0, .45));
    pop(icon, lt, .2, { scale: .5 }); icon.style.transform += ` rotate(${Math.sin(t * 3) * 8}deg)`;
    // warm: 0–45 % se funde la mantequilla; 50–90 % horno: apenas sube. cold: 25–85 % el vapor separa las láminas
    const melt = warm ? eInOut(p(lt, D * .08, D * .4)) : 0, bake = eInOut(p(lt, warm ? D * .5 : D * .22, warm ? D * .35 : D * .55));
    const gap = warm ? lerp(BH, 3, melt) + bake * 5 : lerp(BH, 52, bake);
    const gold = bake;
    let y = BASE;
    for (let i = 0; i < N; i++) {
      y -= DH;
      const wob = warm ? Math.sin(t * 4 + i) * 3 * melt : 0;
      dough[i].setAttribute('y', y + (1 - ent) * 40 * (i + 1) / N + wob);
      dough[i].setAttribute('fill', hexMix(hexMix('#f4e0b4', '#e9c983', melt * .7), warm ? '#c99a52' : '#dc9842', gold * (warm ? .7 : 1)));
      dough[i].setAttribute('opacity', ent);
      if (i < N - 1) {
        y -= gap;
        const b = butter[i];
        b.setAttribute('y', y + (gap - BH) / 2 + (1 - ent) * 40 * (i + 1) / N);
        b.setAttribute('opacity', ent * (warm ? 1 - melt * .85 : 1 - bake));
        b.setAttribute('height', warm ? lerp(BH, 3, melt) : BH);
        vap[i].forEach(v => { const k = (t * 1.3 + v.ph) % 1, on = !warm && bake > .05; v.c.setAttribute('cx', v.x + Math.sin(t * 3 + v.ph * 9) * 6); v.c.setAttribute('cy', y + gap / 2); v.c.setAttribute('r', on ? (4 + Math.min(gap * .4, 18) * Math.sin(k * Math.PI)) : 0); v.c.setAttribute('opacity', on ? .9 * Math.sin(k * Math.PI) : 0); });
      }
    }
    drips.forEach((d, i) => { const k = p(lt, D * (.18 + i * .07), D * .3), side = i % 2 ? X1 - 6 : X0 + 6, yy = BASE - 40 - i * 30; d.setAttribute('d', `M${side - 12},${yy} Q${side},${yy - 10} ${side + 12},${yy} L${side + 6},${yy + 60 * k} Q${side},${yy + 76 * k} ${side - 6},${yy + 60 * k} Z`); d.setAttribute('opacity', k > 0 ? .95 : 0); });
    heat.forEach((h, i) => { const on = warm ? p(lt, D * .5, .3) : p(lt, D * .2, .3); h.setAttribute('d', `M${220 + i * 160},${BASE + 52} q20,-10 40,0 t40,0 t40,0`); h.setAttribute('opacity', on * (.5 + .4 * Math.sin(t * 6 + i))); });
    const vk = eBack(p(lt, D * .8, .35));
    verdict.setAttribute('opacity', clamp(p(lt, D * .8, .15))); verdict.setAttribute('transform', `translate(${X1 + 10},${y - 60}) scale(${lerp(.4, 1, vk)})`);
  };
};

// ---- HORNO: se enciende y sube a 200 °C; al final llega la lámina recién sacada de la nevera ----
ILL.horno = (box, o) => {
  const id = ++uid, svg = page(box, `<radialGradient id="hg${id}" cx=".5" cy=".55" r=".65"><stop offset="0" stop-color="#ffc061"/><stop offset=".7" stop-color="#e8692b"/><stop offset="1" stop-color="#7d2c15"/></radialGradient>`);
  const G = mk('g', {}, svg);
  mk('rect', { x: 150, y: 730, width: 780, height: 640, rx: 44, fill: '#3a2a22' }, G);
  mk('rect', { x: 150, y: 730, width: 780, height: 90, rx: 44, fill: '#2a1d17' }, G);
  [0, 1, 2].forEach(i => mk('circle', { cx: 640 + i * 90, cy: 775, r: 26, fill: '#c9ced4', stroke: '#8f949a', 'stroke-width': 5 }, G));
  const knob = mk('line', { x1: 0, y1: 0, x2: 0, y2: -20, stroke: '#2a1d17', 'stroke-width': 7, 'stroke-linecap': 'round' }, G);
  mk('rect', { x: 200, y: 860, width: 680, height: 450, rx: 28, fill: '#1c1411' }, G);
  const glow = mk('rect', { x: 200, y: 860, width: 680, height: 450, rx: 28, fill: `url(#hg${id})`, opacity: 0 }, G);
  const bars = [0, 1].map(i => mk('path', { d: `M250,${890 + i * 390} L830,${890 + i * 390}`, stroke: '#ffd27a', 'stroke-width': 12, 'stroke-linecap': 'round', opacity: 0 }, G));
  const num = mk('text', { x: 540, y: 1120, 'text-anchor': 'middle', 'font-family': 'Inter', 'font-weight': 800, 'font-size': 190, 'letter-spacing': -8, fill: '#fff8ec' }, G); num.textContent = '0';
  const unit = mk('text', { x: 540, y: 1200, 'text-anchor': 'middle', 'font-family': 'Inter', 'font-weight': 800, 'font-size': 60, fill: '#ffd27a' }, G); unit.textContent = '°C';
  mk('rect', { x: 200, y: 860, width: 680, height: 450, rx: 28, fill: 'none', stroke: 'rgba(255,255,255,.22)', 'stroke-width': 6 }, G);
  // la lámina enrollada, con escarcha, entra desde la derecha por delante del horno
  const roll = mk('g', { opacity: 0 }, svg);
  mk('rect', { x: -170, y: -46, width: 340, height: 92, rx: 46, fill: '#f4e0b4', stroke: '#d7b06c', 'stroke-width': 5 }, roll);
  mk('rect', { x: -170, y: -46, width: 340, height: 92, rx: 46, fill: 'none', stroke: '#fff', 'stroke-width': 4, 'stroke-dasharray': '6 18', opacity: .6 }, roll);
  mk('ellipse', { cx: 150, cy: 0, rx: 24, ry: 44, fill: '#ecd29c', stroke: '#d7b06c', 'stroke-width': 4 }, roll);
  mk('path', { d: 'M150,-30 Q140,0 150,30 M150,-16 Q144,0 150,16', fill: 'none', stroke: '#c99a52', 'stroke-width': 3 }, roll);
  const frost = [...Array(6)].map((_, i) => mk('path', { d: 'M0,-14 L0,14 M-12,-7 L12,7 M-12,7 L12,-7', stroke: '#9fd3f5', 'stroke-width': 4, 'stroke-linecap': 'round' }, roll));
  return (lt, D, t) => {
    const ent = eBack(p(lt, 0, .5)), k = eInOut(p(lt, .3, D * .45));
    G.setAttribute('transform', `translate(0,${(1 - ent) * 80})`); G.setAttribute('opacity', clamp(p(lt, 0, .25)));
    num.textContent = Math.round(k * (o.to || 200));
    glow.setAttribute('opacity', k * (.85 + .1 * Math.sin(t * 6)));
    bars.forEach((b, i) => b.setAttribute('opacity', k * (.6 + .4 * Math.sin(t * 5 + i))));
    knob.setAttribute('transform', `translate(640,775) rotate(${k * 220 - 110})`);
    const r = eOut(p(lt, D * .6, .6));
    roll.setAttribute('opacity', clamp(p(lt, D * .6, .15)));
    roll.setAttribute('transform', `translate(${lerp(1300, 720, r)},${1340 + Math.sin(t * 3) * 4}) rotate(${(1 - r) * -40})`);
    frost.forEach((f, i) => f.setAttribute('transform', `translate(${-140 + i * 56},${-62 - (i % 2) * 18}) scale(${.7 + .3 * Math.abs(Math.sin(t * 3 + i))})`));
  };
};
