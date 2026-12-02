// Día 10 · Pato Pekín casero — tema "D10" (laca): ilustraciones y fondo propios.
// Corre dentro de engine.html con sus helpers (mk, div, pop, p, lerp, eOut, eBack, eInOut, clamp, rnd, hexMix, steamD, NS, uid…).

// ---------- fondo: destello de laca que barre la pantalla ----------
const sheenBg = div('d10-sheen', null, null, document.getElementById('deco'));
div('d10-frame', null, null, document.getElementById('deco'));
window.ON_RENDER = t => {
  const c = (t % 6.5) / 6.5;
  sheenBg.style.transform = `translateX(${lerp(-700, 1500, eInOut(c))}px) rotate(16deg)`;
};

// ---------- utilidades ----------
// niveles de piel: 0 cruda · 1 lacada (miel húmeda) · 2 asada (caoba)
const LV = [['#f6e2cf', '#dcb698'], ['#e39a52', '#a9521f'], ['#b4501d', '#521a06']];
const lvCol = (l, i) => { l = clamp(l, 0, 2); const a = Math.min(1, Math.floor(l)), f = l - a; return hexMix(LV[a][i], LV[a + 1][i], f); };
function bigSVG(box, T, h = 700, sc = 1) {
  const sv = document.createElementNS(NS, 'svg');
  sv.setAttribute('viewBox', `0 0 1080 ${h}`); sv.setAttribute('class', 'a');
  sv.style.cssText = `left:${(1080 - 1080 * sc) / 2}px;top:${T}px;width:${1080 * sc}px;height:${h * sc}px;overflow:visible;opacity:0`;
  box.appendChild(sv); return sv;
}
const enter = (sv, lt, o) => {
  if (o.instant) { sv.style.opacity = 1; sv.style.transform = `scale(${lerp(1.04, 1, eOut(p(lt, 0, .5)))})`; return; }
  pop(sv, lt, .15, { scale: .92, dy: 60 });
};

// ---------- el pato (vista lateral, pechuga arriba) ----------
const BODY = 'M-255,25 C-262,-95 -110,-150 40,-146 C190,-142 272,-70 262,18 C252,96 130,128 10,128 C-140,128 -250,112 -255,25 Z';
const WING = 'M-175,-5 C-95,-72 70,-66 150,-12 C95,22 -55,40 -175,-5 Z';
const NECK = 'M-238,-40 C-275,-55 -300,-20 -290,10 C-282,35 -255,40 -240,30 Z';
const THIGH = 'M95,70 C70,10 140,-30 200,-20 C240,-60 262,-82 282,-96 C300,-108 318,-92 306,-76 C292,-58 268,-36 245,15 C240,70 190,110 140,105 C115,102 102,88 95,70 Z';
const topY = x => { const u = clamp((x - 3) / 262, -1, 1); return 2 - 146 * Math.sqrt(1 - u * u); };
function buildDuck(g, rack = true) {
  const id = ++uid, defs = mk('defs', {}, g);
  const grad = n => { const gr = mk('linearGradient', { id: n + id, x1: 0, y1: 0, x2: 0, y2: 1 }, defs); return [mk('stop', { offset: 0 }, gr), mk('stop', { offset: 1 }, gr)]; };
  const gA = grad('da'), gB = grad('db');
  const cp = mk('clipPath', { id: 'dc' + id }, defs); mk('path', { d: BODY }, cp);
  const pc = mk('clipPath', { id: 'dp' + id }, defs); const prect = mk('rect', { x: -330, y: -230, width: 0, height: 460 }, pc);
  mk('ellipse', { cx: 10, cy: 158, rx: 300, ry: 24, fill: 'rgba(0,0,0,.35)' }, g);
  if (rack) {
    const rk = mk('g', { stroke: '#b9bec4', 'stroke-width': 7, 'stroke-linecap': 'round' }, g);
    mk('line', { x1: -300, y1: 132, x2: 300, y2: 132 }, rk);
    for (let x = -260; x <= 260; x += 65) mk('line', { x1: x, y1: 132, x2: x, y2: 148, 'stroke-width': 5 }, rk);
  }
  const parts = (fill, parent) => {
    const st = 'rgba(70,22,6,.45)';
    mk('path', { d: NECK, fill, stroke: st, 'stroke-width': 3 }, parent);
    mk('path', { d: BODY, fill, stroke: st, 'stroke-width': 4 }, parent);
    mk('path', { d: WING, fill, stroke: st, 'stroke-width': 3 }, parent);
    mk('path', { d: 'M-150,-2 C-80,-40 60,-38 120,-8', fill: 'none', stroke: st, 'stroke-width': 3, opacity: .6 }, parent);
    mk('path', { d: THIGH, fill, stroke: st, 'stroke-width': 3 }, parent);
  };
  const base = mk('g', {}, g); parts(`url(#da${id})`, base);
  const over = mk('g', { 'clip-path': `url(#dp${id})` }, g); parts(`url(#db${id})`, over);
  // arrugas de piel cruda
  const wr = mk('g', { fill: 'none', stroke: '#c79c7e', 'stroke-width': 3, 'stroke-linecap': 'round' }, g);
  for (let i = 0; i < 8; i++) { const x = -200 + i * 52, y = -70 + (i % 3) * 34; mk('path', { d: `M${x},${y} q13,-10 26,0 t26,0` }, wr); }
  // poros secos (textura de papel)
  const pores = mk('g', { 'clip-path': `url(#dc${id})`, fill: 'rgba(60,20,5,.35)' }, g);
  for (let i = 0; i < 70; i++) mk('circle', { cx: -240 + rnd() * 500, cy: -130 + rnd() * 240, r: 1.6 + rnd() * 1.6 }, pores);
  // brillos
  const gl = mk('g', { 'clip-path': `url(#dc${id})` }, g);
  const hi = mk('ellipse', { cx: -30, cy: -114, rx: 170, ry: 15, fill: '#fff' }, gl);
  const hi2 = mk('ellipse', { cx: 160, cy: -78, rx: 54, ry: 9, fill: '#fff', transform: 'rotate(28 160 -78)' }, gl);
  const band = mk('rect', { x: -600, y: -260, width: 54, height: 520, fill: '#fff', transform: 'rotate(18)' }, gl);
  const hi3 = mk('ellipse', { cx: 250, cy: -90, rx: 14, ry: 6, fill: '#fff', transform: 'rotate(-50 250 -90)' }, g);
  // papel de aluminio en punta del ala y de la pata
  const foil = [mk('path', { d: 'M266,-118 l42,-10 l26,30 l-14,30 l-42,4 z', fill: '#dfe3e8', stroke: '#9aa3ab', 'stroke-width': 3, opacity: 0 }, g),
    mk('path', { d: 'M98,-36 l58,4 l20,28 l-36,20 l-46,-12 z', fill: '#dfe3e8', stroke: '#9aa3ab', 'stroke-width': 3, opacity: 0 }, g)];
  return {
    g, set(s) {
      const a = s.base ?? 0, b = s.over ?? a;
      gA[0].setAttribute('stop-color', lvCol(a, 0)); gA[1].setAttribute('stop-color', lvCol(a, 1));
      gB[0].setAttribute('stop-color', lvCol(b, 0)); gB[1].setAttribute('stop-color', lvCol(b, 1));
      prect.setAttribute('width', 660 * (s.paint ?? 0));
      wr.setAttribute('opacity', s.wrink ?? 0);
      pores.setAttribute('opacity', s.pores ?? 0);
      const gs = s.gloss ?? .5;
      hi.setAttribute('opacity', gs * .6); hi2.setAttribute('opacity', gs * .5); hi3.setAttribute('opacity', gs * .7);
      band.setAttribute('x', s.sheenX ?? -900); band.setAttribute('opacity', gs * .4);
      foil.forEach((f, i) => { const k = s.foil?.[i] ?? 0; f.setAttribute('opacity', clamp(k * 2)); f.setAttribute('transform', `translate(${i ? 135 : 290},${i ? -12 : -100}) scale(${lerp(.4, 1, eBack(k))}) translate(${i ? -135 : -290},${i ? 12 : 100})`); });
    }
  };
}
const sheenAt = (t, per = 2.6) => lerp(-700, 700, ((t % per) / per));

// ---------- GANCHO: pato lacado + sello "24 h" ----------
ILL.hero = (box, o) => {
  const T = o.top ?? 700, sv = bigSVG(box, T, 700);
  const plate = mk('g', {}, sv);
  mk('ellipse', { cx: 540, cy: 560, rx: 470, ry: 92, fill: 'rgba(0,0,0,.45)' }, plate);
  mk('ellipse', { cx: 540, cy: 540, rx: 460, ry: 88, fill: '#1a0503', stroke: '#E8B04B', 'stroke-width': 5 }, plate);
  mk('ellipse', { cx: 540, cy: 536, rx: 400, ry: 64, fill: 'none', stroke: 'rgba(232,176,75,.35)', 'stroke-width': 3 }, plate);
  const dg = mk('g', { transform: 'translate(540,380) scale(1.38)' }, sv);
  const duck = buildDuck(dg, false);
  // esquirlas de piel crujiente
  const shards = [...Array(7)].map((_, i) => {
    const g = mk('g', {}, sv); const x = 180 + i * 120, y = 560 + (i % 2) * 14;
    mk('path', { d: `M0,0 l46,-10 l18,14 l-12,18 l-48,4 z`, fill: '#b4501d', stroke: '#f0c070', 'stroke-width': 2 }, g);
    mk('path', { d: `M4,10 l52,-2 l-4,10 l-46,2 z`, fill: '#f3e0bd' }, g);
    return { g, x, y, r: -20 + rnd() * 40 };
  });
  const sp = [...Array(12)].map((_, i) => ({ d: div('a d10-spark', '✦', `left:${120 + rnd() * 840}px;top:${T + 60 + rnd() * 380}px;font-size:${22 + rnd() * 26}px`, box), ph: rnd() * 6.28 }));
  const seal = div('a d10-seal', '<b>24 h</b><span>sin tapar</span>', `left:800px;top:${T - 20}px`, box);
  return (lt, D, t) => {
    enter(sv, lt, o);
    duck.set({ base: 1.75, gloss: 1, sheenX: sheenAt(t) });
    shards.forEach((s, i) => s.g.setAttribute('transform', `translate(${s.x},${s.y + Math.sin(t * 2 + i) * 3}) rotate(${s.r})`));
    sp.forEach(s => s.d.style.opacity = Math.max(0, Math.sin(t * 2.2 + s.ph)) * .9);
    seal.style.opacity = 1; seal.style.transform = `rotate(${-8 + Math.sin(t * 1.5) * 2}deg) scale(${o.instant ? lerp(1.08, 1, eOut(p(lt, 0, .5))) : 1})`;
  };
};

// ---------- ESCALDAR: hervidor que recorre la piel ----------
function kettle(parent) {
  const k = mk('g', {}, parent);
  mk('path', { d: 'M-232,-150 C-236,-232 -98,-232 -102,-150', fill: 'none', stroke: '#2a2d31', 'stroke-width': 16, 'stroke-linecap': 'round' }, k);
  mk('path', { d: 'M-95,-62 L-18,-22 L0,0 L-24,-4 L-100,-30 Z', fill: '#aeb5bc', stroke: '#6d747b', 'stroke-width': 3 }, k);
  mk('rect', { x: -260, y: -160, width: 180, height: 160, rx: 44, fill: '#d4d9de', stroke: '#7b838b', 'stroke-width': 4 }, k);
  mk('rect', { x: -238, y: -140, width: 20, height: 110, rx: 10, fill: '#fff', opacity: .5 }, k);
  mk('ellipse', { cx: -170, cy: -160, rx: 70, ry: 14, fill: '#9aa2aa' }, k);
  mk('circle', { cx: -170, cy: -176, r: 12, fill: '#2a2d31' }, k);
  return k;
}
ILL.scald = (box, o) => {
  const T = o.top ?? 760, sv = bigSVG(box, T, 700);
  const steam = mk('g', { fill: 'none', stroke: '#fff', 'stroke-linecap': 'round' }, sv), sp = [...Array(4)].map(() => mk('path', {}, steam));
  const DX = 540, DY = 470, S = 1.2;
  const dg = mk('g', { transform: `translate(${DX},${DY}) scale(${S})` }, sv); const duck = buildDuck(dg);
  const stream = mk('path', { fill: 'none', stroke: 'rgba(225,245,255,.9)', 'stroke-width': 12, 'stroke-linecap': 'round' }, sv);
  const drops = [...Array(10)].map(() => ({ c: mk('circle', { r: 5 + rnd() * 5, fill: 'rgba(225,245,255,.9)' }, sv), a: rnd() * 3.14, v: 60 + rnd() * 80, ph: rnd() }));
  const kg = mk('g', {}, sv); kettle(kg);
  return (lt, D, t) => {
    enter(sv, lt, o);
    const k = eInOut(p(lt, D * .18, D * .62)), on = lt > D * .16 && lt < D * .84;
    const x = lerp(-210, 230, k), sx = DX + x * S, sy = DY + topY(x) * S;
    const tight = eOut(p(lt, D * .2, D * .7));
    duck.set({ base: lerp(0, .12, tight), wrink: 1 - tight, gloss: .15 + .35 * (on ? 1 : tight) });
    dg.setAttribute('transform', `translate(${DX},${DY}) scale(${S},${S * (1 - .03 * tight)})`);
    const kx = sx - 10, ky = Math.max(sy - 160, 225) + Math.sin(lt * 4) * 4;
    const tilt = on ? 28 : lerp(0, 28, p(lt, D * .05, D * .11));
    kg.setAttribute('transform', `translate(${kx},${ky}) rotate(${tilt}) scale(.8)`);
    kg.setAttribute('opacity', clamp(p(lt, D * .02, .3)) * (1 - p(lt, D * .86, .3)));
    stream.setAttribute('d', on ? `M${kx},${ky} Q${kx + 18},${(ky + sy) / 2} ${sx},${sy}` : '');
    drops.forEach(d => { const ph = (t * 1.6 + d.ph) % 1; d.c.setAttribute('cx', sx + Math.cos(d.a) * d.v * ph * 1.2); d.c.setAttribute('cy', sy - Math.sin(d.a) * d.v * ph + 120 * ph * ph); d.c.setAttribute('opacity', on ? (1 - ph) * .9 : 0); });
    sp.forEach((pp, i) => { pp.setAttribute('d', steamD(330 + i * 140, 300, i, t, 260)); pp.setAttribute('opacity', (.10 + .06 * Math.sin(t * 1.4 + i)) * clamp(p(lt, D * .2, 1))); pp.setAttribute('stroke-width', 14 + i * 3); });
  };
};

// ---------- LACA: cuenco con miel + vinagre y brocha ----------
function brush(parent) {
  const b = mk('g', {}, parent);
  mk('rect', { x: -9, y: -230, width: 18, height: 170, rx: 9, fill: '#8a5a2b' }, b);
  mk('rect', { x: -22, y: -70, width: 44, height: 30, rx: 6, fill: '#c9cfd6' }, b);
  mk('path', { d: 'M-24,-42 L24,-42 L20,0 Q0,10 -20,0 Z', fill: '#f2d7a2', stroke: '#c99a4e', 'stroke-width': 3 }, b);
  mk('path', { d: 'M-20,-8 Q0,8 20,-8 L18,2 Q0,12 -18,2 Z', fill: '#d98a3c' }, b);
  return b;
}
ILL.lacquer = (box, o) => {
  const T = o.top ?? 760, sv = bigSVG(box, T, 700);
  const DX = 600, DY = 400, S = 1.12;
  const dg = mk('g', { transform: `translate(${DX},${DY}) scale(${S})` }, sv); const duck = buildDuck(dg);
  // cuenco de laca
  const bowl = mk('g', { transform: 'translate(150,500)' }, sv);
  mk('ellipse', { cx: 0, cy: 46, rx: 120, ry: 18, fill: 'rgba(0,0,0,.35)' }, bowl);
  mk('path', { d: 'M-110,-10 Q-100,60 0,62 Q100,60 110,-10 Z', fill: '#f3ece2', stroke: '#c9bba5', 'stroke-width': 3 }, bowl);
  mk('ellipse', { cx: 0, cy: -10, rx: 110, ry: 26, fill: '#f3ece2' }, bowl);
  mk('ellipse', { cx: 0, cy: -8, rx: 96, ry: 20, fill: '#d98a2c' }, bowl);
  mk('ellipse', { cx: -30, cy: -14, rx: 34, ry: 6, fill: '#ffe2a6', opacity: .7 }, bowl);
  const lab = div('a d10-lbl small', '🍯 miel · vinagre · agua', `left:-50px;top:${T + 575}px;width:400px`, box);
  const layer = div('a d10-tag', 'capa 1', `left:800px;top:${T + 30}px`, box);
  const bg = mk('g', {}, sv); brush(bg);
  return (lt, D, t) => {
    enter(sv, lt, o); pop(lab, lt, .4);
    const p1 = eInOut(p(lt, D * .16, D * .32)), p2 = eInOut(p(lt, D * .56, D * .3));
    const second = lt > D * .52;
    duck.set({ base: second ? .85 : 0, over: second ? 1.15 : .85, paint: second ? p2 : p1, gloss: second ? .6 + .4 * p2 : .2 + .5 * p1, sheenX: sheenAt(t, 3.2) });
    const k = second ? p2 : p1, active = (lt > D * .14 && lt < D * .5) || (lt > D * .54 && lt < D * .88);
    const x = lerp(-260, 280, k), bx = DX + x * S, by = DY + topY(Math.min(x, 255)) * S + 6;
    bg.setAttribute('transform', `translate(${active ? bx : 150},${active ? by + Math.sin(lt * 12) * 5 : 460}) rotate(${active ? 28 + Math.sin(lt * 12) * 8 : 10})`);
    layer.innerHTML = second ? 'capa 2' : 'capa 1';
    pop(layer, lt, second ? D * .54 : D * .14, { scale: .6, dy: 10 });
  };
};

// ---------- NEVERA 24 h ----------
ILL.fridge = (box, o) => {
  const T = o.top ?? 770, sv = bigSVG(box, T, 680), id = ++uid;
  mk('defs', {}, sv).innerHTML = `<linearGradient id="fr${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4fbff"/><stop offset="1" stop-color="#cfe2ec"/></linearGradient>`;
  mk('rect', { x: 150, y: 10, width: 780, height: 570, rx: 40, fill: '#dfe7ec', stroke: '#9fb2bd', 'stroke-width': 6 }, sv);
  mk('rect', { x: 180, y: 40, width: 720, height: 510, rx: 26, fill: `url(#fr${id})` }, sv);
  mk('rect', { x: 180, y: 200, width: 720, height: 10, fill: 'rgba(150,180,195,.6)' }, sv);
  mk('ellipse', { cx: 540, cy: 52, rx: 200, ry: 10, fill: '#fff', opacity: .9 }, sv);
  // aire frío
  const air = [...Array(4)].map(() => mk('path', { fill: 'none', stroke: '#8fd3f4', 'stroke-width': 5, 'stroke-linecap': 'round', opacity: .5 }, sv));
  const DX = 540, DY = 395, S = .95;
  const dg = mk('g', { transform: `translate(${DX},${DY}) scale(${S})` }, sv); const duck = buildDuck(dg);
  // gotas que se evaporan
  const drops = [...Array(16)].map(() => { const x = -220 + rnd() * 460; return { c: mk('path', { d: 'M0,-12 C6,-2 8,4 0,8 C-8,4 -6,-2 0,-12 Z', fill: '#bfe9ff', stroke: '#6fb6d8', 'stroke-width': 1.5 }, sv), x: DX + x * S, y: DY + (topY(x) + 18 + rnd() * 50) * S, ph: rnd() }; });
  // reloj 0 → 24 h
  const clk = mk('g', { transform: 'translate(800,120)' }, sv);
  mk('circle', { r: 72, fill: '#1c0604', stroke: 'rgba(232,176,75,.35)', 'stroke-width': 12 }, clk);
  const arc = mk('circle', { r: 72, fill: 'none', stroke: '#E8B04B', 'stroke-width': 12, 'stroke-linecap': 'round', transform: 'rotate(-90)', 'stroke-dasharray': 452, 'stroke-dashoffset': 452 }, clk);
  const tx = mk('text', { y: 16, 'text-anchor': 'middle', 'font-family': 'Fraunces', 'font-weight': 800, 'font-size': 50, fill: '#FFF3E3' }, clk);
  // "sin film"
  const film = mk('g', { transform: 'translate(260,120)' }, sv);
  mk('rect', { x: -60, y: -40, width: 120, height: 80, rx: 10, fill: 'rgba(200,230,245,.6)', stroke: '#9fb2bd', 'stroke-width': 3 }, film);
  mk('path', { d: 'M-50,-50 L50,50 M50,-50 L-50,50', stroke: '#d63a2a', 'stroke-width': 12, 'stroke-linecap': 'round' }, film);
  const lab = div('a d10-lbl', '📜 seca como papel', `left:240px;top:${T + 595}px;width:600px`, box);
  return (lt, D, t) => {
    enter(sv, lt, o);
    const k = eInOut(p(lt, D * .12, D * .7));
    duck.set({ base: lerp(1, 1.3, k), gloss: lerp(1, .12, k), pores: k * .9, sheenX: sheenAt(t, 3) });
    arc.setAttribute('stroke-dashoffset', 452 * (1 - k)); tx.textContent = Math.round(24 * k) + ' h';
    drops.forEach(d => { const ph = (t * .5 + d.ph) % 1, live = 1 - k; d.c.setAttribute('transform', `translate(${d.x},${d.y - ph * 90})`); d.c.setAttribute('opacity', live * (1 - ph) * .95); });
    air.forEach((a, i) => { const y = 250 + i * 80, o2 = (t * 80 + i * 200) % 900; let d = ''; for (let x = 0; x <= 300; x += 20) d += (x ? ' L' : 'M') + (180 + ((o2 + x) % 720)) + ',' + (y + Math.sin((x + o2) / 40) * 10); a.setAttribute('d', d); a.setAttribute('opacity', .35); });
    film.setAttribute('opacity', clamp(p(lt, .4, .4)));
    pop(lab, lt, D * .8, { scale: .7 });
  };
};

// ---------- HORNO: 220 → 180 °C, bandeja con agua ----------
ILL.oven = (box, o) => {
  const T = o.top ?? 760, sv = bigSVG(box, T, 680), id = ++uid;
  mk('defs', {}, sv).innerHTML = `<radialGradient id="ov${id}" cx=".5" cy=".55" r=".7"><stop offset="0" class="o1" stop-color="#ff9a3c"/><stop offset="1" class="o2" stop-color="#3a1004"/></radialGradient>`;
  mk('rect', { x: 130, y: 0, width: 820, height: 680, rx: 34, fill: '#1b1b1e', stroke: '#45454c', 'stroke-width': 6 }, sv);
  mk('rect', { x: 170, y: 20, width: 740, height: 70, rx: 14, fill: '#0c0c0e' }, sv);
  const temp = mk('text', { x: 230, y: 70, 'font-family': 'Inter', 'font-weight': 800, 'font-size': 44, fill: '#ff8a3c' }, sv);
  const time = mk('text', { x: 850, y: 70, 'text-anchor': 'end', 'font-family': 'Inter', 'font-weight': 700, 'font-size': 38, fill: '#FFF3E3' }, sv);
  mk('rect', { x: 170, y: 110, width: 740, height: 540, rx: 22, fill: `url(#ov${id})` }, sv);
  const el = [130, 630].map(y => { let d = `M210,${y}`; for (let x = 210; x <= 870; x += 30) d += ` L${x + 15},${y + (y < 300 ? 14 : -14)} L${x + 30},${y}`; return mk('path', { d, fill: 'none', 'stroke-width': 7, 'stroke-linejoin': 'round' }, sv); });
  // bandeja con agua
  mk('rect', { x: 280, y: 560, width: 520, height: 46, rx: 10, fill: '#5d646b' }, sv);
  const water = mk('rect', { x: 292, y: 566, width: 496, height: 26, rx: 8, fill: '#7fc3e0', opacity: .9 }, sv);
  const ripples = [...Array(3)].map(() => mk('ellipse', { fill: 'none', stroke: '#e2f5ff', 'stroke-width': 3 }, sv));
  const fat = [...Array(5)].map((_, i) => ({ c: mk('circle', { r: 7, fill: '#f1c75a' }, sv), x: 400 + i * 70, ph: i / 5 }));
  const DX = 540, DY = 380, S = .9;
  const dg = mk('g', { transform: `translate(${DX},${DY}) scale(${S})` }, sv); const duck = buildDuck(dg);
  mk('rect', { x: 200, y: 130, width: 60, height: 500, rx: 30, fill: '#fff', opacity: .06 }, sv);
  const lbl = div('a d10-tag', 'pechuga arriba', `left:640px;top:${T + 140}px`, box);
  return (lt, D, t) => {
    enter(sv, lt, o); pop(lbl, lt, D * .55, { scale: .6, dy: 10 });
    const ph2 = lt > D * .38, heat = ph2 ? .75 : 1;
    temp.textContent = (ph2 ? '180' : '220') + ' °C';
    time.textContent = ph2 ? '1 h aprox.' : '15 min';
    el.forEach(e => e.setAttribute('stroke', hexMix('#4a2a1e', '#ff5a1f', heat * (.8 + .2 * Math.sin(t * 6)))));
    sv.querySelector('.o1').setAttribute('stop-color', hexMix('#ff9a3c', '#ffb560', ph2 ? 0 : .6));
    duck.set({ base: lerp(1.25, 1.85, eInOut(p(lt, D * .1, D * .8))), gloss: .8, sheenX: sheenAt(t, 2.8) });
    fat.forEach(f => { const ph = (t * .7 + f.ph) % 1; f.c.setAttribute('cx', f.x); f.c.setAttribute('cy', lerp(500, 572, ph * ph)); f.c.setAttribute('opacity', ph < .95 ? .9 : 0); });
    ripples.forEach((r, i) => { const ph = (t * .7 + i / 3) % 1; r.setAttribute('cx', 400 + i * 140); r.setAttribute('cy', 576); r.setAttribute('rx', 8 + ph * 50); r.setAttribute('ry', 2 + ph * 7); r.setAttribute('opacity', (1 - ph) * .8); });
  };
};

// ---------- VIGILA: aluminio + termómetro 75 °C ----------
ILL.check = (box, o) => {
  const T = o.top ?? 760, sv = bigSVG(box, T, 700);
  const DX = 500, DY = 400, S = 1.2;
  const dg = mk('g', { transform: `translate(${DX},${DY}) scale(${S})` }, sv); const duck = buildDuck(dg);
  // termómetro de sonda
  const th = mk('g', {}, sv);
  const tipX = DX + 190 * S, tipY = DY + 45 * S;
  mk('line', { x1: tipX, y1: tipY, x2: 860, y2: 150, stroke: '#c9cfd6', 'stroke-width': 8, 'stroke-linecap': 'round' }, th);
  mk('rect', { x: 790, y: 60, width: 200, height: 110, rx: 22, fill: '#1c0604', stroke: '#E8B04B', 'stroke-width': 4 }, th);
  const tv = mk('text', { x: 890, y: 133, 'text-anchor': 'middle', 'font-family': 'Inter', 'font-weight': 800, 'font-size': 52, fill: '#FFF3E3' }, th);
  const ok = div('a d10-lbl', '✅ hecho', `left:730px;top:${T + 190}px;width:320px`, box);
  const l1 = div('a d10-tag', 'aluminio', `left:600px;top:${T + 590}px`, box);
  return (lt, D, t) => {
    enter(sv, lt, o);
    duck.set({ base: 1.95, gloss: .85, sheenX: sheenAt(t), foil: [p(lt, D * .18, .45), p(lt, D * .26, .45)] });
    pop(l1, lt, D * .3, { scale: .6, dy: 10 });
    const ins = eOut(p(lt, D * .42, .5)); th.setAttribute('opacity', clamp(ins * 2)); th.setAttribute('transform', `translate(${(1 - ins) * 60},${(1 - ins) * -40})`);
    const v = Math.round(lerp(20, 75, eInOut(p(lt, D * .5, D * .32))));
    tv.textContent = v + ' °C'; tv.setAttribute('fill', v >= 75 ? '#8fe39b' : '#FFF3E3');
    pop(ok, lt, D * .84, { scale: .6, dy: 10 });
  };
};

// ---------- REPOSO sin tapar ----------
ILL.rest = (box, o) => {
  const T = o.top ?? 760, sv = bigSVG(box, T, 700);
  mk('rect', { x: 140, y: 480, width: 800, height: 90, rx: 30, fill: '#7a4a26', stroke: '#4a2a12', 'stroke-width': 5 }, sv);
  mk('rect', { x: 170, y: 492, width: 740, height: 12, rx: 6, fill: '#a26a3c', opacity: .7 }, sv);
  const steam = mk('g', { fill: 'none', stroke: '#fff', 'stroke-linecap': 'round' }, sv), sp = [...Array(4)].map(() => mk('path', {}, steam));
  const dg = mk('g', { transform: 'translate(540,350) scale(1.05)' }, sv); const duck = buildDuck(dg, false);
  // papel de aluminio tachado
  const tent = mk('g', {}, sv);
  mk('path', { d: 'M-110,40 L0,-50 L110,40 Z', fill: '#dfe3e8', stroke: '#9aa3ab', 'stroke-width': 4 }, tent);
  mk('path', { d: 'M-80,-60 L80,60 M80,-60 L-80,60', stroke: '#d63a2a', 'stroke-width': 14, 'stroke-linecap': 'round' }, tent);
  // temporizador
  const tm = mk('g', { transform: 'translate(200,110)' }, sv);
  mk('circle', { r: 74, fill: '#1c0604', stroke: 'rgba(232,176,75,.35)', 'stroke-width': 12 }, tm);
  const arc = mk('circle', { r: 74, fill: 'none', stroke: '#E8B04B', 'stroke-width': 12, 'stroke-linecap': 'round', transform: 'rotate(-90)', 'stroke-dasharray': 465, 'stroke-dashoffset': 465 }, tm);
  const tx = mk('text', { y: 18, 'text-anchor': 'middle', 'font-family': 'Fraunces', 'font-weight': 800, 'font-size': 54, fill: '#FFF3E3' }, tm);
  return (lt, D, t) => {
    enter(sv, lt, o);
    duck.set({ base: 2, gloss: .9, sheenX: sheenAt(t) });
    sp.forEach((pp, i) => { pp.setAttribute('d', steamD(380 + i * 110, 190, i, t, 260)); pp.setAttribute('opacity', .14 + .07 * Math.sin(t * 1.4 + i)); pp.setAttribute('stroke-width', 14 + i * 3); });
    const k = eOut(p(lt, D * .2, .5)); tent.setAttribute('transform', `translate(850,${lerp(40, 110, k)}) scale(${lerp(.5, 1, eBack(k))})`); tent.setAttribute('opacity', clamp(k * 2));
    const kt = eInOut(p(lt, .3, D * .8)); arc.setAttribute('stroke-dashoffset', 465 * (1 - kt)); tx.textContent = Math.round(10 * kt) + "'";
  };
};

// ---------- TORTITAS: bolitas de dos en dos ----------
ILL.pancakes = (box, o) => {
  const T = o.top ?? 760, sv = bigSVG(box, T, 700);
  const pan = mk('g', { opacity: 0 }, sv);
  mk('rect', { x: 760, y: 336, width: 260, height: 46, rx: 23, fill: '#141416' }, pan);
  mk('circle', { cx: 540, cy: 360, r: 260, fill: '#141416' }, pan);
  mk('circle', { cx: 540, cy: 360, r: 235, fill: '#2a2a2e' }, pan);
  const discG = mk('g', {}, sv);
  const discA = mk('ellipse', { fill: '#f7ecd6', stroke: '#dcc79e', 'stroke-width': 4 }, discG);
  const spots = mk('g', { opacity: 0 }, discG);
  for (let i = 0; i < 16; i++) { const a = rnd() * 6.28, r = Math.sqrt(rnd()) * 180; mk('ellipse', { cx: 540 + Math.cos(a) * r, cy: 360 + Math.sin(a) * r, rx: 10 + rnd() * 10, ry: 6 + rnd() * 6, fill: '#c98a45', opacity: .7 }, spots); }
  const ballL = mk('circle', { r: 78, fill: '#f7ecd6', stroke: '#dcc79e', 'stroke-width': 4 }, sv);
  const ballR = mk('circle', { r: 78, fill: '#f7ecd6', stroke: '#dcc79e', 'stroke-width': 4 }, sv);
  const oil = mk('ellipse', { rx: 40, ry: 30, fill: '#d89a2c', opacity: 0 }, sv);
  const pin = mk('g', { opacity: 0 }, sv);
  mk('rect', { x: -260, y: -24, width: 520, height: 48, rx: 24, fill: '#d6a66a', stroke: '#a8743a', 'stroke-width': 4 }, pin);
  mk('rect', { x: -330, y: -14, width: 80, height: 28, rx: 14, fill: '#a8743a' }, pin); mk('rect', { x: 250, y: -14, width: 80, height: 28, rx: 14, fill: '#a8743a' }, pin);
  const top = mk('ellipse', { fill: '#fbf3e2', stroke: '#dcc79e', 'stroke-width': 4, opacity: 0 }, sv);
  const lab = div('a d10-tag', '', `left:0;right:0;margin:auto;width:max-content;top:${T + 585}px`, box);
  return (lt, D, t) => {
    enter(sv, lt, o);
    const a = p(lt, D * .1, D * .12), mrg = eInOut(p(lt, D * .26, D * .1)), fl = eInOut(p(lt, D * .36, D * .14));
    const panK = clamp(p(lt, D * .5, .4)), flip = p(lt, D * .62, .5), sep = eOut(p(lt, D * .78, D * .12));
    // bolitas → aceite → juntas → disco
    const lx = 400, rx = lerp(680, 400, mrg);
    ballL.setAttribute('cx', lx); ballL.setAttribute('cy', 360); ballR.setAttribute('cx', rx); ballR.setAttribute('cy', lerp(360, 330, mrg));
    const bo = 1 - clamp(fl * 3); ballL.setAttribute('opacity', bo); ballR.setAttribute('opacity', bo);
    oil.setAttribute('cx', lx); oil.setAttribute('cy', lerp(150, 350, eOut(a))); oil.setAttribute('opacity', a > 0 && mrg < 1 ? .9 : 0);
    const R = lerp(78, 205, fl), cx = lerp(400, 540, fl);
    discA.setAttribute('cx', cx); discA.setAttribute('cy', 360); discA.setAttribute('rx', R * Math.abs(Math.cos(flip * Math.PI)) + 4); discA.setAttribute('ry', R);
    discA.setAttribute('opacity', fl > 0 ? 1 : 0);
    spots.setAttribute('opacity', p(lt, D * .58, .6) * (Math.cos(flip * Math.PI) < 0 || flip >= 1 ? 1 : .8) * (fl >= 1 ? 1 : 0) * (1 - clamp(sep * 4)));
    pin.setAttribute('opacity', fl > 0 && fl < 1 ? 1 : 0); pin.setAttribute('transform', `translate(${cx},${lerp(160, 560, fl)})`);
    pan.setAttribute('opacity', panK * (1 - sep));
    // se separan en dos
    top.setAttribute('cx', 540 + sep * 140); top.setAttribute('cy', 360 - sep * 120); top.setAttribute('rx', 205); top.setAttribute('ry', 205 * lerp(1, .32, sep));
    top.setAttribute('opacity', sep > 0 ? 1 : 0);
    discA.setAttribute('ry', sep > 0 ? R * lerp(1, .32, sep) : R); discA.setAttribute('cx', sep > 0 ? 540 - sep * 140 : discA.getAttribute('cx')); discA.setAttribute('cy', 360 + sep * 140);
    lab.innerHTML = lt < D * .26 ? '🌰 aceite de sésamo' : lt < D * .5 ? 'estira fino' : lt < D * .78 ? '30 s por lado · sin aceite' : '¡dos tortitas!';
    lab.style.opacity = clamp(p(lt, D * .1, .3)); lab.style.transform = '';
  };
};

// ---------- TRINCHAR: piel primero ----------
function slice(parent, kind) {
  const g = mk('g', {}, parent);
  if (kind === 'skin') { mk('path', { d: 'M-46,-10 Q0,-22 46,-10 L44,6 Q0,-4 -44,6 Z', fill: '#a9461a', stroke: '#f0c070', 'stroke-width': 2 }, g); mk('path', { d: 'M-44,6 Q0,-4 44,6 L42,14 Q0,6 -42,14 Z', fill: '#f3e0bd' }, g); }
  else { mk('rect', { x: -50, y: -12, width: 100, height: 24, rx: 10, fill: '#8a4430' }, g); mk('rect', { x: -50, y: -12, width: 100, height: 7, rx: 4, fill: '#a9461a' }, g); }
  return g;
}
ILL.carve = (box, o) => {
  const T = o.top ?? 760, sv = bigSVG(box, T, 700);
  mk('rect', { x: 20, y: 470, width: 640, height: 80, rx: 26, fill: '#7a4a26', stroke: '#4a2a12', 'stroke-width': 5 }, sv);
  const plate = mk('g', {}, sv);
  mk('ellipse', { cx: 820, cy: 470, rx: 196, ry: 92, fill: '#f3ece2', stroke: '#E8B04B', 'stroke-width': 5 }, plate);
  mk('ellipse', { cx: 820, cy: 466, rx: 150, ry: 62, fill: '#e7ddcd' }, plate);
  const dg = mk('g', { transform: 'translate(340,370) scale(.95)' }, sv); const duck = buildDuck(dg, false);
  const skins = [...Array(7)].map((_, i) => ({ g: slice(sv, 'skin'), i, tx: 710 + (i % 4) * 72, ty: 420 + Math.floor(i / 4) * 40 + (i % 2) * 8, r: -12 + (i % 3) * 10 }));
  const meats = [...Array(5)].map((_, i) => ({ g: slice(sv, 'meat'), i, tx: 740 + (i % 3) * 78, ty: 505 + Math.floor(i / 3) * 26, r: -6 + i * 4 }));
  const knife = mk('g', {}, sv);
  mk('path', { d: 'M0,0 L220,-14 Q250,-10 248,6 L0,18 Z', fill: '#e3e7ec', stroke: '#8c949c', 'stroke-width': 3 }, knife);
  mk('rect', { x: -120, y: -4, width: 124, height: 26, rx: 10, fill: '#2a1a12' }, knife);
  const l1 = div('a d10-tag', '1 · piel', `left:710px;top:${T + 260}px`, box), l2 = div('a d10-tag', '2 · carne', `left:820px;top:${T + 590}px`, box);
  const fly = (s, at) => { const k = eInOut(p(s.lt, at, .55)); if (s.lt < at) { s.g.setAttribute('opacity', 0); return; }
    const sx = 340 + (-40 + s.i * 22) * .95, sy = 370 - 130 * .95;
    const x = lerp(sx, s.tx, k), y = lerp(sy, s.ty, k) - Math.sin(k * Math.PI) * 120;
    s.g.setAttribute('opacity', 1); s.g.setAttribute('transform', `translate(${x},${y}) rotate(${lerp(0, s.r, k) + Math.sin(k * Math.PI) * 30})`); };
  return (lt, D, t) => {
    enter(sv, lt, o);
    const skinPhase = lt < D * .58;
    duck.set({ base: 2, gloss: .9, sheenX: sheenAt(t), paint: 0 });
    skins.forEach(s => { s.lt = lt; fly(s, D * .12 + s.i * (D * .36 / 7)); });
    meats.forEach(s => { s.lt = lt; fly(s, D * .6 + s.i * (D * .25 / 5)); });
    const saw = Math.sin(lt * 14) * 30, kx = skinPhase ? 280 : 360, ky = skinPhase ? 220 : 300;
    knife.setAttribute('transform', `translate(${kx + saw},${ky}) rotate(${skinPhase ? 8 : 20})`);
    knife.setAttribute('opacity', clamp(p(lt, D * .08, .3)) * (1 - p(lt, D * .9, .3)));
    pop(l1, lt, D * .2, { scale: .6, dy: 10 }); pop(l2, lt, D * .66, { scale: .6, dy: 10 });
  };
};

// ---------- MONTAR el rollito ----------
ILL.wrap = (box, o) => {
  const T = o.top ?? 740, sc = o.scale ?? 1, sv = bigSVG(box, T, 700, sc);
  const flat = mk('g', {}, sv);
  mk('ellipse', { cx: 540, cy: 380, rx: 300, ry: 230, fill: 'rgba(0,0,0,.3)' }, flat);
  mk('ellipse', { cx: 540, cy: 360, rx: 300, ry: 230, fill: '#f7ecd6', stroke: '#dcc79e', 'stroke-width': 5 }, flat);
  for (let i = 0; i < 14; i++) { const a = rnd() * 6.28, r = Math.sqrt(rnd()); mk('ellipse', { cx: 540 + Math.cos(a) * r * 250, cy: 360 + Math.sin(a) * r * 190, rx: 9 + rnd() * 9, ry: 5 + rnd() * 5, fill: '#d9a868', opacity: .55 }, flat); }
  const hoisin = mk('path', { d: 'M400,300 Q520,270 640,300 Q680,320 640,340 Q520,330 420,350', fill: 'none', stroke: '#4a1a0c', 'stroke-width': 30, 'stroke-linecap': 'round', 'stroke-dasharray': 700, 'stroke-dashoffset': 700 }, flat);
  const items = [];
  const cuc = (x, y, r) => { const g = mk('g', {}, flat); mk('rect', { x: -110, y: -14, width: 220, height: 28, rx: 8, fill: '#3f7d32' }, g); mk('rect', { x: -104, y: -8, width: 208, height: 14, rx: 6, fill: '#cfe8a6' }, g); items.push({ g, x, y, r, at: .3 }); };
  const oni = (x, y, r) => { const g = mk('g', {}, flat); mk('rect', { x: -120, y: -7, width: 240, height: 14, rx: 7, fill: '#f4f7ea' }, g); mk('rect', { x: 40, y: -7, width: 80, height: 14, rx: 7, fill: '#7fbf4a' }, g); items.push({ g, x, y, r, at: .45 }); };
  const dk = (x, y, r) => { const g = slice(flat, 'skin'); g.setAttribute('data-s', 1); items.push({ g, x, y, r, at: .6, s: 1.7 }); };
  cuc(520, 330, -6); cuc(560, 360, -3); oni(540, 345, 4); oni(520, 380, -2); dk(470, 320, -4); dk(560, 330, 6); dk(620, 365, -2);
  // rollito terminado
  const rolled = mk('g', { opacity: 0 }, sv);
  const roll = (x, y, r) => { const g = mk('g', { transform: `translate(${x},${y}) rotate(${r})` }, rolled);
    mk('ellipse', { cx: 0, cy: 70, rx: 230, ry: 26, fill: 'rgba(0,0,0,.3)' }, g);
    mk('rect', { x: -220, y: -60, width: 440, height: 120, rx: 60, fill: '#f7ecd6', stroke: '#dcc79e', 'stroke-width': 5 }, g);
    mk('path', { d: 'M-140,-56 Q-40,-20 60,-56', fill: 'none', stroke: '#dcc79e', 'stroke-width': 4 }, g);
    mk('ellipse', { cx: 200, cy: 0, rx: 36, ry: 58, fill: '#f0e2c4', stroke: '#dcc79e', 'stroke-width': 4 }, g);
    mk('rect', { x: 196, y: -34, width: 70, height: 14, rx: 7, fill: '#3f7d32' }, g); mk('rect', { x: 196, y: -8, width: 82, height: 12, rx: 6, fill: '#7fbf4a' }, g);
    mk('path', { d: 'M196,14 l60,-6 l6,16 l-60,8 z', fill: '#a9461a' }, g);
    return g; };
  roll(520, 320, -6); if (o.done) roll(560, 470, 4);
  return (lt, D, t) => {
    enter(sv, lt, o);
    if (o.done) { flat.setAttribute('opacity', 0); rolled.setAttribute('opacity', 1); rolled.setAttribute('transform', `translate(0,${Math.sin(t * 2) * 6})`); return; }
    hoisin.setAttribute('stroke-dashoffset', 700 * (1 - eInOut(p(lt, D * .12, D * .15))));
    items.forEach(it => { const k = eOut(p(lt, D * it.at + (it.x % 3) * .08, .45)); it.g.setAttribute('opacity', k > 0 ? 1 : 0); it.g.setAttribute('transform', `translate(${it.x},${lerp(it.y - 220, it.y, k)}) rotate(${it.r}) scale(${it.s || 1})`); });
    const fold = eInOut(p(lt, D * .76, D * .14));
    flat.setAttribute('opacity', 1 - fold); flat.setAttribute('transform', `translate(540,360) scale(${lerp(1, .7, fold)},${lerp(1, .4, fold)}) translate(-540,-360)`);
    rolled.setAttribute('opacity', fold); rolled.setAttribute('transform', `translate(540,320) scale(${lerp(.7, 1, eBack(fold))}) translate(-540,-320)`);
  };
};
