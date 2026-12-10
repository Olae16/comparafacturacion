// Extra 17 · Arroz caldoso de marisco — basado en dia09_crema_marisco/custom.js (misma familia "Bisque"): ilustración editorial plana,
// trazo de tinta grueso, colores planos y sombra dura desplazada. Todo en coordenadas de página (1080x1920).
// Se ejecuta dentro de engine.html (mk, div, pop, p, lerp, eBack, eOut, eInOut, rnd, hexMix, clamp, steamD, NS, uid…)

const INK = '#3A160A', COR = '#E2572B', CREAM = '#FFF4EA', BISQ = '#E8844A', RAWC = '#9EAAB0', OILC = '#E9C46A', JUICE = '#A63A15';
const SW = 6;

// ---------- utilidades ----------
function page(box, shadow = true) {
  const s = document.createElementNS(NS, 'svg');
  s.setAttribute('viewBox', '0 0 1080 1920');
  s.style.cssText = 'position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:visible';
  const id = 'hs' + (++uid);
  s.innerHTML = `<defs><filter id="${id}" x="-20%" y="-20%" width="150%" height="150%"><feOffset dx="9" dy="11" in="SourceAlpha" result="o"/>
    <feFlood flood-color="${COR}" flood-opacity=".95"/><feComposite in2="o" operator="in" result="sh"/>
    <feMerge><feMergeNode in="sh"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`;
  s._sh = `url(#${id})`;
  box.appendChild(s);
  return s;
}
const G = (par, attrs = {}) => mk('g', attrs, par);
const tf = (g, x, y, r = 0, s = 1) => g.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${r.toFixed(1)}) scale(${s.toFixed(3)})`);
const line = (par, d, col = INK, w = 5, extra = {}) => mk('path', { d, fill: 'none', stroke: col, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra }, par);
const fillOf = (g, col) => g.querySelectorAll('.cf').forEach(e => e.setAttribute('fill', col));
// entrada "sticker": sube con rebote; instant = completo desde t=0
function enter(g, lt, at, ox, oy, { instant = false, s0 = .7 } = {}) {
  if (instant) { g.setAttribute('opacity', 1); g.setAttribute('transform', `translate(${ox},${oy}) scale(1)`); return 1 }
  const k = p(lt, at, .55), e = eBack(k);
  g.setAttribute('opacity', clamp(k * 2));
  g.setAttribute('transform', `translate(${ox},${oy + (1 - e) * 60}) scale(${lerp(s0, 1, e)}) translate(${-ox},${-oy})`);
  return k;
}

// ---------- cabeza de langostino (mira a la izquierda; ~ 470 px de ancho con antenas) ----------
function head(par, col = COR) {
  const g = G(par);
  line(g, 'M-118,-8 C-190,-70 -250,-100 -330,-160', INK, 4);
  line(g, 'M-118,0 C-200,-14 -280,8 -350,-36', INK, 4);
  for (let i = 0; i < 4; i++) { const x = -56 + i * 36; line(g, `M${x},46 q-6,${30 + i * 4} -26,${50 + i * 6}`, INK, 5) }
  mk('path', { class: 'cf', d: 'M-104,-14 L-210,-44 L-190,-30 L-206,-25 L-184,-15 L-196,-8 L-104,8 Z', fill: col, stroke: INK, 'stroke-width': 5, 'stroke-linejoin': 'round' }, g);
  mk('path', { class: 'cf', d: 'M-112,6 C-106,-56 12,-82 98,-46 C128,-30 132,22 108,46 C52,74 -72,66 -112,6 Z', fill: col, stroke: INK, 'stroke-width': SW, 'stroke-linejoin': 'round' }, g);
  line(g, 'M-62,-26 C-12,-8 42,-10 92,-34', INK, 4, { opacity: .5 });
  line(g, 'M-70,-46 C-22,-64 40,-64 80,-50', '#fff', 8, { opacity: .45 });
  mk('ellipse', { class: 'juice', cx: 110, cy: 6, rx: 15, ry: 34, fill: JUICE, stroke: INK, 'stroke-width': 4 }, g);
  mk('circle', { cx: -114, cy: -24, r: 14, fill: INK }, g); mk('circle', { cx: -118, cy: -28, r: 4.5, fill: '#fff' }, g);
  return g;
}
// ---------- cola pelada en C ----------
function tail(par, col = '#F39A6B') {
  const g = G(par);
  const arc = 'M26,44 A50,50 0 1 1 26,-44';
  mk('path', { d: arc, fill: 'none', stroke: INK, 'stroke-width': 58, 'stroke-linecap': 'round' }, g);
  mk('path', { class: 'cs', d: arc, fill: 'none', stroke: col, 'stroke-width': 45, 'stroke-linecap': 'round' }, g);
  for (let a = 95; a <= 285; a += 32) { const r = a * Math.PI / 180; line(g, `M${(30 * Math.cos(r)).toFixed(1)},${(30 * Math.sin(r)).toFixed(1)} L${(70 * Math.cos(r)).toFixed(1)},${(70 * Math.sin(r)).toFixed(1)}`, INK, 3.5, { opacity: .7 }) }
  line(g, 'M-20,-40 A40,40 0 0 0 -32,24', '#fff', 6, { opacity: .5 });
  for (const k of [-1, 0, 1]) mk('ellipse', { class: 'cf', cx: 52 + k * 4, cy: -62 - Math.abs(k) * 2, rx: 24, ry: 11, fill: hexMix(col, '#ffffff', .2), stroke: INK, 'stroke-width': 4, transform: `rotate(${-60 + k * 28} 40 -50)` }, g);
  return g;
}
function setTail(g, col) { g.querySelector('.cs').setAttribute('stroke', col); fillOf(g, hexMix(col, '#ffffff', .2)) }
// ---------- trocito de cáscara ----------
function shellBit(par, col = COR) {
  const g = G(par);
  mk('path', { class: 'cf', d: 'M-30,10 C-26,-18 22,-22 30,4 C18,-4 -16,-2 -30,10 Z', fill: col, stroke: INK, 'stroke-width': 4, 'stroke-linejoin': 'round' }, g);
  return g;
}

// ---------- cuenco con crema (vista 3/4) ----------
function bowl(par, cx, cy, w, shadowF) {
  const g = G(par, shadowF ? { filter: shadowF } : {}), rx = w / 2, ry = w * .17;
  mk('path', { d: `M${cx - rx},${cy} C${cx - rx * .96},${cy + w * .44} ${cx - rx * .42},${cy + w * .52} ${cx},${cy + w * .52} C${cx + rx * .42},${cy + w * .52} ${cx + rx * .96},${cy + w * .44} ${cx + rx},${cy} A${rx},${ry} 0 0 1 ${cx - rx},${cy} Z`, fill: CREAM, stroke: INK, 'stroke-width': SW, 'stroke-linejoin': 'round' }, g);
  line(g, `M${cx - rx * .9},${cy + w * .16} Q${cx},${cy + w * .38} ${cx + rx * .9},${cy + w * .16}`, COR, 16);
  mk('ellipse', { cx, cy, rx, ry, fill: CREAM, stroke: INK, 'stroke-width': SW }, g);
  const srx = rx * .88, sry = ry * .78, sy = cy + ry * .08;
  const soup = mk('ellipse', { cx, cy: sy, rx: srx, ry: sry, fill: BISQ, stroke: INK, 'stroke-width': 4 }, g);
  mk('ellipse', { cx: cx - srx * .35, cy: sy - sry * .45, rx: srx * .3, ry: sry * .14, fill: '#fff', opacity: .22 }, g);
  const top = G(g);
  return { g, top, soup, cx, sy, srx, sry };
}
function spiralD(cx, cy, rx, ry, turns = 2.4, r0 = .06, r1 = .78) {
  let d = '';
  for (let a = 0; a <= turns * 6.283; a += .12) { const r = lerp(r0, r1, a / (turns * 6.283)); d += (d ? ' L' : 'M') + (cx + Math.cos(a) * r * rx).toFixed(1) + ',' + (cy + Math.sin(a) * r * ry).toFixed(1) }
  return d;
}

// ---------- reloj propio (cifra en Inter 800; `fin` = rótulo final opcional, p. ej. "16–18'") ----------
function timer(box, x, y, to, unit = "'", fin = null) {
  const d = div('a', `<svg viewBox="0 0 200 200" style="width:190px;height:190px;overflow:visible">
    <circle cx="100" cy="100" r="84" fill="${CREAM}" stroke="${INK}" stroke-width="8"/>
    <circle class="arc" cx="100" cy="100" r="70" fill="none" stroke="${COR}" stroke-width="16" stroke-linecap="round" transform="rotate(-90 100 100)" stroke-dasharray="440" stroke-dashoffset="440"/>
    <text x="100" y="118" text-anchor="middle" font-family="Inter" font-weight="800" font-size="54" letter-spacing="-1" fill="${INK}">0</text></svg>`,
    `left:${x}px;top:${y}px;opacity:0;filter:drop-shadow(8px 10px 0 ${INK})`, box);
  const tx = d.querySelector('text');
  return (lt, D) => {
    pop(d, lt, .3, { scale: .6 }); const k = eInOut(p(lt, .5, D * .62)); d.querySelector('.arc').setAttribute('stroke-dashoffset', 440 * (1 - k));
    if (fin && k >= 1) { tx.textContent = fin; tx.setAttribute('font-size', fin.length > 4 ? 42 : 54) } else { tx.textContent = Math.round(k * to) + unit; tx.setAttribute('font-size', 54) }
  };
}

// ---------- fondo: espiral de nata y gotas de aceite rojo ----------
(() => {
  const deco = document.getElementById('deco');
  const sv = document.createElementNS(NS, 'svg');
  sv.setAttribute('viewBox', '-600 -600 1200 1200');
  sv.style.cssText = 'position:absolute;left:-60px;top:720px;width:1200px;height:1200px;opacity:.10';
  mk('path', { d: spiralD(0, 0, 590, 590, 4.2, .02, 1), fill: 'none', stroke: COR, 'stroke-width': 26, 'stroke-linecap': 'round' }, sv);
  deco.appendChild(sv);
  const drops = [...Array(11)].map(() => {
    const r = 10 + rnd() * 34;
    const d = div('', null, `position:absolute;width:${r * 2}px;height:${r * 1.6}px;border-radius:50%;background:radial-gradient(circle at 35% 30%,rgba(255,255,255,.55),rgba(226,87,43,.35) 45%,rgba(226,87,43,.18));border:2px solid rgba(166,58,21,.25);opacity:.55`, deco);
    return { d, x: rnd() < .5 ? rnd() * 70 - 20 : 990 + rnd() * 70, y: rnd() * 1920, r, v: 8 + rnd() * 16, ph: rnd() * 6.28 };
  });
  let numsDone = false;
  window.ON_RENDER = t => {
    if (!numsDone) { numsDone = true; document.querySelectorAll('.badge').forEach(b => { b.innerHTML = b.innerHTML.replace(/(\d+)/g, '<span class="num">$1</span>') }) }
    sv.style.transform = `rotate(${t * 4}deg)`;
    for (const b of drops) { const y = ((b.y - t * b.v) % 2000 + 2000) % 2000 - 60; b.d.style.transform = `translate(${b.x + Math.sin(t * .6 + b.ph) * 8}px,${y}px)` }
  };
})();

// ================= ilustraciones =================

// 2 · PELAR: langostino → cabeza + cáscaras (caldo) / cola (nevera)
ILL.peel = (box, o) => {
  const sv = page(box), T = o.top ?? 800;
  const hg = G(sv, { filter: sv._sh }), h = head(hg, '#F07B4C');
  const tg = G(sv, { filter: sv._sh }), tl = tail(tg, '#F7B58F');
  const bits = [...Array(5)].map((_, i) => ({ g: shellBit(sv, '#F07B4C'), i }));
  const l1 = div('d9tag', '→ al caldo', `left:120px;top:${T + 400}px;opacity:0`, box);
  const l2 = div('d9tag', '→ a la nevera', `left:640px;top:${T + 400}px;opacity:0`, box);
  return (lt, D, t) => {
    const s = eInOut(p(lt, D * .18, D * .3));   // separación
    sv.setAttribute('opacity', clamp(p(lt, 0, .3)));
    tf(h, lerp(470, 330, s), T + 180 + Math.sin(t * 2) * 4, lerp(0, -10, s), .72);
    tf(tl, lerp(600, 790, s), T + 200 + Math.sin(t * 2 + 1) * 4, lerp(-90, 0, s), lerp(.9, 1.15, s));
    bits.forEach(b => { const k = eOut(p(lt, D * .3 + b.i * .12, .5)); tf(b.g, lerp(520, 150 + b.i * 70, k), lerp(T + 200, T + 330 + (b.i % 2) * 22, k), b.i * 50 + k * 90, .9); b.g.setAttribute('opacity', k > 0 ? 1 : 0) });
    pop(l1, lt, D * .5); pop(l2, lt, D * .58);
  };
};

// cazuela baja (vista 3/4) — base para tostar, brandy y sofrito
function cazuela(sv, cx, cy, w, handle = false) {
  const g = G(sv, { filter: sv._sh }), rx = w / 2, ry = w * .2;
  if (handle) mk('rect', { x: cx + rx - 10, y: cy - 4, width: 300, height: 44, rx: 22, fill: INK, transform: `rotate(-8 ${cx + rx} ${cy})` }, g);
  else { mk('rect', { x: cx - rx - 46, y: cy - 6, width: 70, height: 34, rx: 17, fill: INK }, g); mk('rect', { x: cx + rx - 24, y: cy - 6, width: 70, height: 34, rx: 17, fill: INK }, g) }
  mk('path', { d: `M${cx - rx},${cy} L${cx - rx * .94},${cy + 110} A${rx * .94},${ry * .9} 0 0 0 ${cx + rx * .94},${cy + 110} L${cx + rx},${cy} Z`, fill: '#2E2622', stroke: INK, 'stroke-width': SW, 'stroke-linejoin': 'round' }, g);
  mk('ellipse', { cx, cy, rx, ry, fill: '#4A3F39', stroke: INK, 'stroke-width': SW }, g);
  const surf = mk('ellipse', { cx, cy: cy + 6, rx: rx * .9, ry: ry * .8, fill: OILC, stroke: INK, 'stroke-width': 3 }, g);
  line(g, `M${cx - rx * .75},${cy + 60} L${cx - rx * .73},${cy + 120}`, '#fff', 12, { opacity: .18 });
  return { g, surf, cx, cy: cy + 6, rx: rx * .9, ry: ry * .8 };
}

// 3 · EL SECRETO: tostar y aplastar cabezas (gris → rojo, aceite que se tiñe, jugo)
ILL.toast = (box, o) => {
  const sv = page(box), T = o.top ?? 840;
  const cz = cazuela(sv, 540, T + 200, 820);
  const pos = [[-250, -30, -20], [-80, -55, 10], [100, -40, -8], [270, -20, 18], [-170, 45, 6], [20, 50, -14], [200, 45, 12]];
  const heads = pos.map(([x, y, r], i) => { const g = head(sv, RAWC); return { g, x: cz.cx + x, y: cz.cy + y, r, i } });
  const bits = [...Array(10)].map((_, i) => ({ g: shellBit(sv, RAWC), x: cz.cx - 300 + rnd() * 600, y: cz.cy - 50 + rnd() * 100, r: rnd() * 360 }));
  // cuchara de madera
  const sp = G(sv, { filter: sv._sh });
  mk('rect', { x: -14, y: -250, width: 28, height: 230, rx: 14, fill: '#C9935A', stroke: INK, 'stroke-width': 5 }, sp);
  mk('ellipse', { cx: 0, cy: 0, rx: 52, ry: 34, fill: '#D9A66B', stroke: INK, 'stroke-width': 5 }, sp);
  const drops = [...Array(14)].map(() => ({ c: mk('circle', { r: 7 + rnd() * 6, fill: JUICE, stroke: INK, 'stroke-width': 2.5, opacity: 0 }, sv), a: rnd() * 6.28, v: 60 + rnd() * 90, ph: rnd() }));
  const sm = [...Array(3)].map(() => line(sv, '', '#ffffff', 22, { opacity: 0 }));
  const tm = o.timer ? timer(box, 850, T - 150, 5) : null;
  return (lt, D, t) => {
    enter(cz.g, lt, 0, 540, T + 200);
    const cook = eInOut(p(lt, D * .12, D * .45));
    const col = hexMix(RAWC, COR, cook);
    cz.surf.setAttribute('fill', hexMix(OILC, '#D9441A', eInOut(p(lt, D * .3, D * .5))));
    heads.forEach(hd => { const k = p(lt, .2 + hd.i * .08, .4); fillOf(hd.g, col); hd.g.setAttribute('opacity', k > 0 ? 1 : 0); tf(hd.g, hd.x, hd.y - (1 - eOut(k)) * 120 + Math.sin(t * 6 + hd.i) * 2, hd.r, .36) });
    bits.forEach((b, i) => { fillOf(b.g, col); b.g.setAttribute('opacity', clamp(p(lt, .4 + i * .05, .3))); tf(b.g, b.x, b.y, b.r, .8) });
    // la cuchara aplasta cada ~0.9 s a partir del 35 %
    const on = lt > D * .33, ph = (lt * 1.1) % 1, press = on ? Math.max(0, Math.sin(ph * Math.PI)) : 0;
    const tgt = heads[Math.floor(lt * 1.1) % heads.length];
    sp.setAttribute('opacity', clamp(p(lt, D * .28, .3)));
    tf(sp, tgt.x + 20, tgt.y - 40 - (1 - press) * 70, 18, 1);
    drops.forEach(d => { const k = (ph + d.ph * .3) % 1; const show = on && press > .6; d.c.setAttribute('opacity', show ? .95 : 0); d.c.setAttribute('cx', tgt.x + Math.cos(d.a) * d.v * k); d.c.setAttribute('cy', tgt.y - 10 + Math.sin(d.a) * d.v * .4 * k) });
    sm.forEach((pp, i) => { pp.setAttribute('d', steamD(380 + i * 150, T + 140, i, t * 1.5, 260)); pp.setAttribute('opacity', (.14 + .08 * Math.sin(t * 2 + i)) * clamp(p(lt, D * .2, 1))) });
    if (tm) tm(lt, D);
  };
};

// olla alta (vista 3/4)
function olla(sv, cx, cy, w, broth) {
  const g = G(sv, { filter: sv._sh }), rx = w / 2, ry = w * .17, h = w * .62;
  mk('rect', { x: cx - rx - 50, y: cy + 20, width: 80, height: 36, rx: 18, fill: INK }, g);
  mk('rect', { x: cx + rx - 30, y: cy + 20, width: 80, height: 36, rx: 18, fill: INK }, g);
  mk('path', { d: `M${cx - rx},${cy} L${cx - rx},${cy + h} Q${cx - rx},${cy + h + 40} ${cx - rx + 50},${cy + h + 40} L${cx + rx - 50},${cy + h + 40} Q${cx + rx},${cy + h + 40} ${cx + rx},${cy + h} L${cx + rx},${cy} Z`, fill: '#8C949B', stroke: INK, 'stroke-width': SW, 'stroke-linejoin': 'round' }, g);
  mk('rect', { x: cx - rx + 40, y: cy + 60, width: 26, height: h - 80, rx: 13, fill: '#fff', opacity: .3 }, g);
  mk('rect', { x: cx + rx - 90, y: cy + 60, width: 14, height: h - 80, rx: 7, fill: INK, opacity: .18 }, g);
  mk('ellipse', { cx, cy, rx, ry, fill: '#5E666D', stroke: INK, 'stroke-width': SW }, g);
  const surf = mk('ellipse', { cx, cy: cy + 8, rx: rx * .92, ry: ry * .8, fill: broth, stroke: INK, 'stroke-width': 3 }, g);
  const cid = 'oc' + (++uid);
  const cp = mk('clipPath', { id: cid }, sv.querySelector('defs')); mk('ellipse', { cx, cy: cy + 8, rx: rx * .92, ry: ry * .8 }, cp);
  const inner = G(g, { 'clip-path': `url(#${cid})` });
  return { g, surf, inner, cx, cy: cy + 8, rx: rx * .92, ry: ry * .8 };
}
function bubbles(par, ol, n = 22) {
  return [...Array(n)].map(() => { const a = rnd() * 6.28, r = Math.sqrt(rnd()); return { c: mk('circle', { fill: 'none', stroke: '#FFF4EA', 'stroke-width': 3.5 }, par), x: ol.cx + Math.cos(a) * r * ol.rx * .9, y: ol.cy + Math.sin(a) * r * ol.ry * .8, ph: rnd(), sp: .5 + rnd() * .6 } });
}
const tickBub = (bs, t, amt) => bs.forEach(b => { const ph = (t * b.sp + b.ph) % 1, on = ph < amt; b.c.setAttribute('cx', b.x); b.c.setAttribute('cy', b.y); b.c.setAttribute('r', on ? 3 + ph * 10 : 0); b.c.setAttribute('opacity', on ? (1 - ph / Math.max(amt, .01)) * .9 : 0) });

// 5 · AGUA FRÍA + 25 MIN A FUEGO SUAVE
ILL.simmer = (box, o) => {
  const sv = page(box), T = o.top ?? 860;
  const ol = olla(sv, 520, T + 60, 640, '#E9A06A');
  const fl = [...Array(7)].map((_, i) => { const g = head(ol.inner, COR); return { g, x: ol.cx - 220 + i * 72, y: ol.cy - 20 + (i % 2) * 40, r: i * 40, i } });
  const bs = bubbles(ol.inner, ol, 18);
  const stream = line(sv, '', '#9CD3EA', 22, { opacity: 0 });
  const st = [...Array(3)].map(() => line(sv, '', '#ffffff', 18, { opacity: 0 }));
  const tm = timer(box, 830, T - 130, o.minutes ?? 25);
  return (lt, D, t) => {
    enter(ol.g, lt, 0, 520, T + 260);
    const fillK = eInOut(p(lt, .3, D * .3));
    ol.surf.setAttribute('fill', hexMix('#D9441A', '#E9A06A', fillK));
    stream.setAttribute('opacity', (lt > .3 && lt < .3 + D * .3) ? .9 : 0);
    stream.setAttribute('d', `M${330},${T - 170} C330,${T - 100} ${340 + Math.sin(t * 8) * 5},${T - 20} 350,${T + 60}`);
    fl.forEach(f => tf(f.g, f.x + Math.sin(t * .8 + f.i) * 10, f.y + Math.sin(t * 1.6 + f.i) * 5, f.r + Math.sin(t + f.i) * 6, .26));
    tickBub(bs, t, .35 * clamp(p(lt, D * .35, 1)));
    st.forEach((pp, i) => { pp.setAttribute('d', steamD(400 + i * 120, T, i, t, 240)); pp.setAttribute('opacity', (.14 + .07 * Math.sin(t * 1.3 + i)) * clamp(p(lt, D * .35, 1))) });
    tm(lt, D);
  };
};

// 6 · COLAR APRETANDO LAS CABEZAS
ILL.strain = (box, o) => {
  const sv = page(box), T = o.top ?? 820;
  const ol = olla(sv, 540, T + 330, 560, '#E9A06A');
  const sg = G(sv, { filter: sv._sh });
  const pid = 'mesh' + (++uid);
  const pat = mk('pattern', { id: pid, width: 18, height: 18, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, sv.querySelector('defs'));
  mk('path', { d: 'M0 0H18M0 0V18', stroke: INK, 'stroke-width': 2.5, opacity: .55 }, pat);
  mk('rect', { x: 760, y: T + 72, width: 260, height: 30, rx: 15, fill: INK }, sg);
  mk('path', { d: `M300,${T + 80} Q310,${T + 300} 540,${T + 320} Q770,${T + 300} 780,${T + 80} Z`, fill: '#C9CED3', stroke: INK, 'stroke-width': SW }, sg);
  const hs = [[-150, 40], [-40, 20], [80, 42], [170, 30], [-90, 90], [40, 95]].map(([x, y], i) => { const g = head(sg, COR); tf(g, 540 + x, T + 70 + y, i * 30 - 40, .3); return g });
  mk('path', { d: `M300,${T + 80} Q310,${T + 300} 540,${T + 320} Q770,${T + 300} 780,${T + 80} Z`, fill: `url(#${pid})` }, sg);
  mk('ellipse', { cx: 540, cy: T + 80, rx: 240, ry: 40, fill: 'none', stroke: INK, 'stroke-width': SW }, sg);
  const sp = G(sv, { filter: sv._sh });
  mk('rect', { x: -14, y: -230, width: 28, height: 210, rx: 14, fill: '#C9935A', stroke: INK, 'stroke-width': 5 }, sp);
  mk('ellipse', { cx: 0, cy: 0, rx: 60, ry: 38, fill: '#D9A66B', stroke: INK, 'stroke-width': 5 }, sp);
  const drips = [...Array(9)].map((_, i) => ({ c: mk('ellipse', { rx: 8, ry: 12, fill: '#D9612A', stroke: INK, 'stroke-width': 2.5 }, sv), x: 470 + i * 18, ph: i / 9 }));
  return (lt, D, t) => {
    enter(ol.g, lt, 0, 540, T + 500);
    enter(sg, lt, .15, 540, T + 200);
    const press = Math.max(0, Math.sin(lt * 3.2)) * clamp(p(lt, D * .2, .4));
    sp.setAttribute('opacity', clamp(p(lt, D * .15, .3)));
    tf(sp, 560 + Math.sin(lt * 1.6) * 60, T + 120 + press * 70, 12, 1);
    hs.forEach((g, i) => g.setAttribute('opacity', 1));
    const flow = .4 + press;
    drips.forEach(d => { const k = (t * 1.3 * flow + d.ph) % 1; d.c.setAttribute('cx', d.x + Math.sin(d.ph * 20) * 8); d.c.setAttribute('cy', lerp(T + 320, T + 370, k)); d.c.setAttribute('opacity', lt > .5 ? 1 - k * .6 : 0) });
  };
};

// ================= ilustraciones propias del arroz caldoso =================
const SAF = '#E9953F', SAF2 = '#F2B35A', RICE = '#FFFDF4';
// granos de arroz dentro de una elipse (cx, cy, rx, ry)
function grains(par, cx, cy, rx, ry, n, op = 1) {
  return [...Array(n)].map(() => { const a = rnd() * 6.28, r = Math.sqrt(rnd()) * .86; const x = cx + Math.cos(a) * r * rx, y = cy + Math.sin(a) * r * ry;
    return { c: mk('ellipse', { cx: x, cy: y, rx: 10, ry: 4.6, fill: RICE, stroke: INK, 'stroke-width': 2.2, opacity: op, transform: `rotate(${(rnd() * 180).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})` }, par), x, y, ph: rnd() * 6.28 } });
}
// cazuela ancha de barro (vista 3/4), con asas; superficie recortable
function cazuelaB(sv, cx, cy, w) {
  const g = G(sv, { filter: sv._sh }), rx = w / 2, ry = w * .19;
  mk('rect', { x: cx - rx - 52, y: cy - 4, width: 80, height: 36, rx: 18, fill: '#A84A22', stroke: INK, 'stroke-width': 5 }, g);
  mk('rect', { x: cx + rx - 28, y: cy - 4, width: 80, height: 36, rx: 18, fill: '#A84A22', stroke: INK, 'stroke-width': 5 }, g);
  mk('path', { d: `M${cx - rx},${cy} L${cx - rx * .9},${cy + 120} A${rx * .9},${ry * .9} 0 0 0 ${cx + rx * .9},${cy + 120} L${cx + rx},${cy} Z`, fill: '#B9562A', stroke: INK, 'stroke-width': SW, 'stroke-linejoin': 'round' }, g);
  line(g, `M${cx - rx * .8},${cy + 50} L${cx - rx * .77},${cy + 120}`, '#fff', 12, { opacity: .2 });
  mk('ellipse', { cx, cy, rx, ry, fill: '#8E3D1C', stroke: INK, 'stroke-width': SW }, g);
  const surf = mk('ellipse', { cx, cy: cy + 6, rx: rx * .9, ry: ry * .8, fill: SAF, stroke: INK, 'stroke-width': 3 }, g);
  const cid = 'cb' + (++uid); const cp = mk('clipPath', { id: cid }, sv.querySelector('defs')); mk('ellipse', { cx, cy: cy + 6, rx: rx * .9, ry: ry * .8 }, cp);
  const inner = G(g, { 'clip-path': `url(#${cid})` });
  return { g, surf, inner, cx, cy: cy + 6, rx: rx * .9, ry: ry * .8 };
}
// fuego bajo la cazuela: k = 1 fuerte, ~.4 medio
function flames(sv, cx, y) {
  const fs = [...Array(7)].map((_, i) => mk('path', { fill: i % 2 ? '#F2B35A' : COR, stroke: INK, 'stroke-width': 4, 'stroke-linejoin': 'round' }, sv));
  return (t, k) => fs.forEach((f, i) => { const x = cx - 180 + i * 60, h = (40 + 50 * k) * (1 + .15 * Math.sin(t * 9 + i * 1.7)), w = 26;
    f.setAttribute('d', `M${x - w},${y} Q${x - w},${y - h * .5} ${x},${y - h} Q${x + w},${y - h * .5} ${x + w},${y} Z`) });
}

// 1 · GANCHO: cabeza → plato hondo de arroz caldoso (todo visible en t=0)
ILL.hookAC = (box, o) => {
  const sv = page(box), T = o.top ?? 730;
  const b = bowl(sv, 440, T + 360, 700, sv._sh);
  b.soup.setAttribute('fill', SAF);
  const gs = grains(b.top, b.cx, b.sy, b.srx, b.sry, 60);
  [[330, -14, -20], [470, 8, 25], [590, -10, -60]].forEach(([x, dy, r]) => { const g = tail(b.top); tf(g, x, b.sy + dy, r, .62) });
  const hg = G(sv, { filter: sv._sh }); const h = head(hg);
  const arrow = line(sv, `M830,${T + 210} C845,${T + 270} 800,${T + 300} 740,${T + 320}`, INK, 7, { 'stroke-dasharray': '4 18' });
  line(sv, `M758,${T + 292} L732,${T + 324} L772,${T + 338}`, INK, 7);
  const lbl = div('d9lbl', '¡el secreto!', `left:810px;top:${T + 300}px;transform:rotate(-6deg);font-size:58px`, box);
  const st = [...Array(3)].map(() => line(sv, '', '#ffffff', 16, { opacity: .3 }));
  return (lt, D, t) => {
    const k = eOut(p(lt, 0, .5));
    sv.style.transform = `scale(${lerp(1.04, 1, k)})`; sv.style.transformOrigin = '540px 1100px';
    tf(h, 830, T + 120 + Math.sin(t * 2) * 6, -4 + Math.sin(t * 1.3) * 3, .78);
    arrow.setAttribute('stroke-dashoffset', -t * 30);
    gs.forEach((g, i) => g.c.setAttribute('transform', `translate(${(Math.sin(t * 1.4 + g.ph) * 3).toFixed(1)},${(Math.cos(t * 1.1 + g.ph) * 2).toFixed(1)}) rotate(${(g.ph * 30).toFixed(0)} ${g.x.toFixed(1)} ${g.y.toFixed(1)})`));
    st.forEach((pp, i) => { pp.setAttribute('d', steamD(350 + i * 100, T + 290, i, t, 240)); pp.setAttribute('opacity', .22 + .1 * Math.sin(t * 1.2 + i)) });
    lbl.style.opacity = 1;
  };
};

// 5 · SOFRITO: cebolla, pimiento verde y ajo → tiernos; luego tomate y pimentón
ILL.sofritoAC = (box, o) => {
  const sv = page(box), T = o.top ?? 860;
  const cz = cazuelaB(sv, 520, T + 230, 760);
  cz.surf.setAttribute('fill', '#C9883A');
  const items = [];
  const add = (fn, n) => { for (let i = 0; i < n; i++) { const a = rnd() * 6.28, r = Math.sqrt(rnd()) * .82; items.push({ g: fn(), x: cz.cx + Math.cos(a) * r * cz.rx, y: cz.cy + Math.sin(a) * r * cz.ry, r: rnd() * 90, d: rnd() }) } };
  add(() => { const g = G(sv); mk('rect', { class: 'cf', x: -16, y: -13, width: 32, height: 26, rx: 5, fill: '#FBF3E0', stroke: INK, 'stroke-width': 3.5 }, g); return g }, 22);
  add(() => { const g = G(sv); mk('rect', { x: -15, y: -11, width: 30, height: 22, rx: 5, fill: '#6FAE3E', stroke: INK, 'stroke-width': 3.5 }, g); mk('rect', { x: -9, y: -6, width: 12, height: 5, rx: 2, fill: '#B8DE8C' }, g); return g }, 16);
  add(() => { const g = G(sv); mk('ellipse', { class: 'cf', cx: 0, cy: 0, rx: 12, ry: 8, fill: '#FFF8E6', stroke: INK, 'stroke-width': 3 }, g); return g }, 7);
  const tom = mk('ellipse', { cx: cz.cx, cy: cz.cy, rx: 0, ry: 0, fill: '#D8361F', stroke: INK, 'stroke-width': 3, opacity: .92 }, sv);
  const pim = [...Array(30)].map(() => { const a = rnd() * 6.28, r = Math.sqrt(rnd()) * .6; return mk('circle', { cx: cz.cx + Math.cos(a) * r * cz.rx, cy: cz.cy + Math.sin(a) * r * cz.ry, r: 4, fill: '#9E1F0E', opacity: 0 }, sv) });
  const sm = [...Array(3)].map(() => line(sv, '', '#ffffff', 18, { opacity: 0 }));
  const tm = timer(box, 840, T - 150, o.minutes ?? 10);
  const tt = div('d9tag', '+ tomate rallado · <b>15 min</b>', `left:80px;top:${T - 100}px;opacity:0`, box);
  return (lt, D, t) => {
    enter(cz.g, lt, 0, 520, T + 230);
    const soft = eInOut(p(lt, D * .15, D * .45));
    items.forEach((it, i) => { const k = p(lt, .2 + it.d * 1.2, .35); it.g.setAttribute('opacity', k > 0 ? 1 : 0); fillOf(it.g, hexMix('#FBF3E0', '#EFC77E', soft)); tf(it.g, it.x + Math.sin(t * 3 + i) * 2, it.y - (1 - eOut(k)) * 140, it.r + lt * 8 * (i % 2 ? 1 : -1), lerp(1, .85, soft)) });
    const k = eOut(p(lt, D * .5, D * .3)); tom.setAttribute('rx', cz.rx * .72 * k); tom.setAttribute('ry', cz.ry * .64 * k); pop(tt, lt, D * .5);
    const kp = p(lt, D * .78, .6); pim.forEach(c => c.setAttribute('opacity', kp * .85));
    sm.forEach((pp, i) => { pp.setAttribute('d', steamD(370 + i * 130, T + 160, i, t * 1.4, 240)); pp.setAttribute('opacity', (.14 + .07 * Math.sin(t * 2 + i)) * clamp(p(lt, D * .2, 1))) });
    tm(lt, D);
  };
};

// 6 · ARROZ + CALDO CALIENTE (4–5 veces su volumen)
ILL.riceAC = (box, o) => {
  const sv = page(box), T = o.top ?? 860;
  const cz = cazuelaB(sv, 540, T + 300, 780);
  const sofr = mk('ellipse', { cx: cz.cx, cy: cz.cy, rx: cz.rx, ry: cz.ry, fill: '#C2441F' }, cz.inner);
  const broth = mk('ellipse', { cx: cz.cx, cy: cz.cy, rx: 0, ry: 0, fill: SAF }, cz.inner);
  const fall = [...Array(50)].map(() => ({ c: mk('ellipse', { rx: 10, ry: 4.6, fill: RICE, stroke: INK, 'stroke-width': 2.2, opacity: 0 }, sv), x: cz.cx - 200 + rnd() * 400, ty: cz.cy - cz.ry * .6 + rnd() * cz.ry * 1.2, d: rnd(), r: rnd() * 180 }));
  const sett = grains(cz.inner, cz.cx, cz.cy, cz.rx, cz.ry, 70, 0);
  // cazo con caldo
  const lad = G(sv, { filter: sv._sh });
  mk('rect', { x: 60, y: -18, width: 260, height: 30, rx: 15, fill: INK }, lad);
  mk('path', { d: 'M-110,-40 L-96,60 Q-90,90 -60,90 L60,90 Q90,90 96,60 L110,-40 Z', fill: '#8C949B', stroke: INK, 'stroke-width': SW, 'stroke-linejoin': 'round' }, lad);
  mk('ellipse', { cx: 0, cy: -40, rx: 110, ry: 26, fill: SAF, stroke: INK, 'stroke-width': 5 }, lad);
  const stream = line(sv, '', SAF2, 20, { opacity: 0 });
  const tag = div('d9tag', 'caldo: <b>4–5 ×</b> el volumen del arroz', `left:70px;top:${T - 120}px;opacity:0`, box);
  const st = [...Array(3)].map(() => line(sv, '', '#ffffff', 18, { opacity: 0 }));
  return (lt, D, t) => {
    enter(cz.g, lt, 0, 540, T + 300);
    fall.forEach(g => { const at = .3 + g.d * D * .22, k = p(lt, at, .45); const y = lerp(T - 30, g.ty, k * k); g.c.setAttribute('opacity', k > 0 && k < 1 ? 1 : 0); g.c.setAttribute('cx', g.x); g.c.setAttribute('cy', y); g.c.setAttribute('transform', `rotate(${(g.r + k * 140).toFixed(0)} ${g.x.toFixed(1)} ${y.toFixed(1)})`) });
    sett.forEach((g, i) => g.c.setAttribute('opacity', clamp(p(lt, .5 + (i / 70) * D * .25, .3))));
    const tilt = eInOut(p(lt, D * .42, .5)) * (1 - eInOut(p(lt, D * .85, .4)));
    lad.setAttribute('opacity', clamp(p(lt, D * .38, .3)) * (1 - p(lt, D * .88, .3)));
    tf(lad, 780, T - 10, lerp(0, -38, tilt), .9);
    const pour = tilt > .85, fk = eInOut(p(lt, D * .5, D * .35));
    stream.setAttribute('opacity', pour ? .95 : 0);
    stream.setAttribute('d', `M690,${T + 30} C${680 + Math.sin(t * 9) * 5},${T + 110} 660,${T + 180} 640,${T + 290}`);
    broth.setAttribute('rx', cz.rx * 1.05 * fk); broth.setAttribute('ry', cz.ry * 1.05 * fk);
    sofr.setAttribute('opacity', 1);
    pop(tag, lt, D * .62);
    st.forEach((pp, i) => { pp.setAttribute('d', steamD(400 + i * 130, T + 230, i, t * 1.3, 240)); pp.setAttribute('opacity', (.14 + .07 * Math.sin(t * 2 + i)) * clamp(p(lt, D * .6, 1))) });
  };
};

// 7 · CUECE 16–18 MIN: fuego fuerte → medio, prueba de sal
ILL.cookAC = (box, o) => {
  const sv = page(box), T = o.top ?? 860;
  const fl = flames(sv, 520, T + 470);
  const cz = cazuelaB(sv, 520, T + 230, 780);
  const gs = grains(cz.inner, cz.cx, cz.cy, cz.rx, cz.ry, 80);
  const bs = bubbles(cz.inner, cz, 20);
  const tm = timer(box, 840, T - 150, 16, "'", "16–18'");
  const fz = div('d9lbl', 'fuego fuerte', `left:90px;top:${T - 110}px;opacity:0;font-size:60px`, box);
  const md = div('d9lbl', '→ luego medio', `left:90px;top:${T - 110}px;opacity:0;font-size:60px`, box);
  // cuchara de probar
  const sp = G(sv, { filter: sv._sh });
  mk('rect', { x: -12, y: -240, width: 24, height: 220, rx: 12, fill: '#C9935A', stroke: INK, 'stroke-width': 5 }, sp);
  mk('ellipse', { cx: 0, cy: 0, rx: 46, ry: 30, fill: '#D9A66B', stroke: INK, 'stroke-width': 5 }, sp);
  mk('ellipse', { cx: 0, cy: -2, rx: 32, ry: 18, fill: SAF, stroke: INK, 'stroke-width': 3 }, sp);
  const st = [...Array(3)].map(() => line(sv, '', '#ffffff', 18, { opacity: 0 }));
  return (lt, D, t) => {
    enter(cz.g, lt, 0, 520, T + 230);
    const heat = 1 - .6 * eInOut(p(lt, D * .42, 1.2));
    fl(t, heat * clamp(p(lt, 0, .4)));
    gs.forEach(g => g.c.setAttribute('transform', `translate(${(Math.sin(t * 3 * heat + g.ph) * 4 * heat).toFixed(1)},${(Math.cos(t * 2.6 * heat + g.ph) * 3 * heat).toFixed(1)}) rotate(${(g.ph * 30).toFixed(0)} ${g.x.toFixed(1)} ${g.y.toFixed(1)})`));
    tickBub(bs, t * (0.6 + heat), .45 * heat);
    fz.style.opacity = lt < D * .41 ? clamp(p(lt, .2, .3)) : 0; md.style.opacity = lt >= D * .41 ? 1 : 0;
    const ks = eOut(p(lt, D * .55, .5)) * (1 - p(lt, D * .9, .3));
    sp.setAttribute('opacity', ks); tf(sp, 700, T + 120 - Math.sin(clamp(p(lt, D * .6, .8)) * Math.PI) * 60, -25, 1);
    st.forEach((pp, i) => { pp.setAttribute('d', steamD(370 + i * 130, T + 150, i, t * 1.4, 250)); pp.setAttribute('opacity', (.12 + .08 * Math.sin(t * 2 + i))) });
    tm(lt, D);
  };
};

// 8 · LAS COLAS a falta de 5 min: caen grises y se ponen rosadas
ILL.tailsAC = (box, o) => {
  const sv = page(box), T = o.top ?? 860;
  const cz = cazuelaB(sv, 540, T + 280, 780);
  const gs = grains(cz.inner, cz.cx, cz.cy, cz.rx, cz.ry, 70);
  const bs = bubbles(cz.inner, cz, 12);
  const tails = [[-230, -10, -20], [-90, -40, 30], [60, -20, -50], [200, -30, 10], [-160, 40, 60], [10, 45, -10], [170, 40, 40]].map(([x, y, r], i) => ({ g: tail(sv, '#C9C2C0'), x: cz.cx + x, y: cz.cy + y, r, i }));
  const tm = timer(box, 840, T - 150, 5);
  const st = [...Array(3)].map(() => line(sv, '', '#ffffff', 18, { opacity: 0 }));
  return (lt, D, t) => {
    enter(cz.g, lt, 0, 540, T + 280);
    tickBub(bs, t, .3);
    tails.forEach(tl => { const at = .4 + tl.i * .22, k = p(lt, at, .5); tl.g.setAttribute('opacity', k > 0 ? 1 : 0); setTail(tl.g, hexMix('#C9C2C0', '#F39A6B', eInOut(p(lt, D * .45, D * .35)))); tf(tl.g, tl.x, lerp(T - 160, tl.y, eOut(k)) + Math.sin(t * 2 + tl.i) * 2, tl.r, .48) });
    st.forEach((pp, i) => { pp.setAttribute('d', steamD(400 + i * 130, T + 200, i, t * 1.4, 250)); pp.setAttribute('opacity', (.12 + .08 * Math.sin(t * 2 + i))) });
    tm(lt, D);
  };
};

// 9 · REPOSO CORTO Y A LA MESA: el cazo sirve en el plato, vapor
ILL.serveAC = (box, o) => {
  const sv = page(box), T = o.top ?? 860;
  const b = bowl(sv, 540, T + 260, 700, sv._sh);
  b.soup.setAttribute('fill', SAF);
  const gs = grains(b.top, b.cx, b.sy, b.srx, b.sry, 60, 0);
  const tails = [[420, -10, -20], [560, 12, 30], [680, -14, -60]].map(([x, dy, r]) => { const g = tail(b.top); tf(g, x, b.sy + dy, r, .62); g.setAttribute('opacity', 0); return g });
  const tm = timer(box, 840, T - 150, 2, "'", "1–3'");
  const lbl = div('d9lbl', '¡a la mesa!', `left:60px;top:${T - 90}px;opacity:0;transform:rotate(-5deg);font-size:62px`, box);
  const st = [...Array(4)].map(() => line(sv, '', '#ffffff', 18, { opacity: 0 }));
  return (lt, D, t) => {
    enter(b.g, lt, 0, 540, T + 420);
    const f = clamp(p(lt, .4, D * .35));
    gs.forEach((g, i) => g.c.setAttribute('opacity', f > i / 60 ? 1 : 0));
    tails.forEach((g, i) => g.setAttribute('opacity', clamp(p(lt, D * .35 + i * .2, .3))));
    st.forEach((pp, i) => { pp.setAttribute('d', steamD(450 + i * 90, T + 190, i, t, 280)); pp.setAttribute('opacity', (.2 + .1 * Math.sin(t * 1.2 + i)) * clamp(p(lt, D * .3, .8))) });
    pop(lbl, lt, D * .55);
    tm(lt, D);
  };
};
