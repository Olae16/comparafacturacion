// Día 21 · Cochinillo asado — ilustraciones y fondo propios. Formato largo de los días 7–10: escenas estándar del motor.
// Regla de esta pieza: ninguna animación pasa por encima de un texto; todo vive en la caja de la ilustración.
// Los momentos clave se leen de las marcas de tiempo de la voz: cue(o, 'palabra') = segundo de la escena en que se dice.
const TINTA = '#2E1A12', CREMA = '#FFF6E6', GRANA = '#9B2A22';
const cue = (o, w, def = 1) => { const s = R.scenes[o.sc]; const x = (s.words || []).find(k => k.w.toLowerCase().startsWith(w)); return x ? x.start - s.start : def };

// ---- fondo: el acueducto, en piedra, al pie de la pantalla ----
(() => {
  const DECO = document.getElementById('deco');
  let d = 'M0,0H1080V440H0Z', sill = '';
  for (let i = -1; i < 9; i++) { const x = i * 135 + 14;
    d += `M${x + 22},150V92a45,45 0 0 1 90,0V150Z`; d += `M${x + 18},440V236a49,49 0 0 1 98,0V440Z`;
    sill += `<rect x="${x - 26}" y="236" width="48" height="10"/><rect x="${x - 26}" y="330" width="48" height="8"/>` }
  DECO.innerHTML = `<svg viewBox="0 0 1080 440" style="position:absolute;left:0;top:1480px;width:1080px;height:440px"><path d="${d}" fill="#DDBB83" fill-rule="evenodd"/>
  <g fill="#C9A268">${sill}<rect y="0" width="1080" height="14"/><rect y="150" width="1080" height="12"/></g></svg>`;
})();
const sol = div('', null, 'position:absolute;width:900px;height:900px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.85),rgba(255,255,255,0) 68%)', document.getElementById('deco'));
window.ON_RENDER = t => { sol.style.transform = `translate(${90 + Math.sin(t * .15) * 60}px,${620 + Math.cos(t * .12) * 40}px)` };

const base = (box, T, h = 640) => { box.innerHTML = `<svg viewBox="0 0 900 ${h}" style="position:absolute;left:90px;top:${T}px;width:900px;height:${h}px;overflow:visible"></svg>`; return box.firstChild };
const enter = (svg, lt) => { svg.style.opacity = clamp(p(lt, 0, .2)); svg.style.transform = `translateY(${(1 - eBack(p(lt, 0, .5))) * 60}px)` };
const vapor = (parent, n) => [...Array(n)].map(() => mk('path', { fill: 'none', stroke: '#fff', 'stroke-linecap': 'round' }, parent));
const vaporAnim = (st, t, x0, dx, y, h, k = 1) => st.forEach((e, i) => { e.setAttribute('d', steamD(x0 + i * dx, y, i, t, h)); e.setAttribute('opacity', (.7 + .2 * Math.sin(t * 1.3 + i)) * k); e.setAttribute('stroke-width', 13 + i * 2) });

// ---- MEDIO COCHINILLO tumbado, con la cabeza a la izquierda. Ocupa x −305…300, y −125…168 ----
const PIG = 'M-303,8 C-292,-18 -262,-30 -240,-52 C-216,-84 -178,-98 -138,-98 C-60,-122 90,-128 172,-98 C226,-76 250,-36 246,10 C244,40 238,58 236,76 C250,98 272,118 304,130 Q308,150 292,162 C244,164 190,150 150,122 C100,108 -20,114 -66,110 C-92,136 -132,160 -180,168 Q-194,158 -188,142 C-162,128 -146,106 -142,84 C-176,86 -206,78 -228,62 C-256,66 -288,62 -302,48 Q-312,28 -303,8Z';
const PIEL = [['#fbe3d3', '#eebfa6'], ['#f7dcb4', '#e2ab74'], ['#eeb055', '#c06f22'], ['#dc8a2c', '#97460f']];
function cochi(parent, x, y, s = 1) {
  const id = ++uid, g = mk('g', { transform: `translate(${x},${y}) scale(${s})` }, parent);
  g.innerHTML = `<defs><linearGradient id="pg${id}" x1="0" y1="0" x2="0" y2="1"><stop class="a" offset="0"/><stop class="b" offset="1"/></linearGradient><clipPath id="pc${id}"><path d="${PIG}"/></clipPath></defs>
  <path class="tail" d="M240,-26 q36,-22 44,4 q4,22 -18,18 q-16,-6 -2,-20" fill="none" stroke-width="11" stroke-linecap="round"/>
  <path class="body" d="${PIG}" fill="url(#pg${id})" stroke-width="6" stroke-linejoin="round"/>
  <g clip-path="url(#pc${id})"><path d="M-240,-30 C-160,-84 60,-104 190,-66" fill="none" stroke="#fff" stroke-width="26" stroke-linecap="round" opacity=".28"/>
  <path class="sh" d="M-300,70 C-150,110 60,96 150,98 C200,130 260,150 310,150 L310,190 L-300,190Z" opacity=".22"/><g class="tex"></g><g class="gloss"></g></g>
  <g class="ln" fill="none" stroke-width="5" stroke-linecap="round"><path d="M112,-40 C150,-20 158,50 146,112"/><path d="M-134,-6 C-104,20 -92,64 -84,104"/><path d="M-282,40 q18,8 34,0"/><path d="M-216,-10 q12,9 25,1"/></g>
  <circle class="nz" cx="-291" cy="16" r="5"/>
  <path class="ear" d="M-196,-70 C-172,-104 -120,-102 -106,-70 C-100,-30 -120,6 -146,24 C-166,2 -196,-30 -196,-70Z" stroke-width="5"/><g class="top"></g>`;
  const q = c => g.querySelector(c), rn = [...Array(70)].map(() => [rnd() * 520 - 250, rnd() * 200 - 100, 2 + rnd() * 5]);
  rn.forEach(([a, b, r]) => mk('ellipse', { cx: a, cy: b, rx: r * 1.5, ry: r, opacity: .5 }, q('.tex')));
  mk('path', { d: 'M-90,-78 C0,-100 100,-98 180,-62', fill: 'none', stroke: '#fff7dc', 'stroke-width': 13, 'stroke-linecap': 'round', opacity: .85 }, q('.gloss'));
  mk('path', { d: 'M-60,-46 C0,-60 40,-60 84,-52', fill: 'none', stroke: '#fff7dc', 'stroke-width': 8, 'stroke-linecap': 'round', opacity: .6 }, q('.gloss'));
  const P = { g, q, gloss: q('.gloss'), top: q('.top'), set(v) { const i = Math.min(2, Math.floor(v)), k = v - i, a = hexMix(PIEL[i][0], PIEL[i + 1][0], k), b = hexMix(PIEL[i][1], PIEL[i + 1][1], k), st = hexMix(b, '#3a1505', .38);
    q('.a').setAttribute('stop-color', a); q('.b').setAttribute('stop-color', b); q('.body').setAttribute('stroke', st); q('.tail').setAttribute('stroke', b); q('.ln').setAttribute('stroke', st); q('.nz').setAttribute('fill', st);
    q('.ear').setAttribute('fill', hexMix(a, b, .55)); q('.ear').setAttribute('stroke', st); q('.sh').setAttribute('fill', st); q('.tex').setAttribute('fill', hexMix(b, '#5a2206', .35)); q('.tex').setAttribute('opacity', clamp(v - 1) * .5) } };
  P.set(0); P.gloss.setAttribute('opacity', 0); return P;
}
// la misma pieza por el lado de la carne: borde de piel, costillas y espinazo. set(0 cruda … 1 blanca)
function carne(parent, x, y, s = 1) {
  const id = ++uid, g = mk('g', { transform: `translate(${x},${y}) scale(${s})` }, parent);
  let rib = '', ver = '';
  for (let i = 0; i < 9; i++) rib += `<path d="M${-92 + i * 24},-72 q${-14 - i},60 ${8},${112 - Math.abs(i - 4) * 7}"/>`;
  for (let i = 0; i < 17; i++) { const u = i / 16, X = lerp(-190, 214, u); ver += `<ellipse cx="${X}" cy="${-62 - Math.sin(u * Math.PI) * 28}" rx="10" ry="8"/>` }
  g.innerHTML = `<defs><clipPath id="fc${id}"><path d="${PIG}"/></clipPath></defs><path d="${PIG}" class="f" stroke="#e3b48f" stroke-width="16" stroke-linejoin="round"/><path d="${PIG}" fill="none" stroke="#a8693f" stroke-width="3" stroke-linejoin="round" transform="scale(1.025,1.05)"/>
  <g clip-path="url(#fc${id})"><path class="cav" d="M-112,-64 C-20,-96 90,-92 128,-58 C140,0 120,60 60,78 C0,86 -80,82 -104,50 C-122,10 -122,-30 -112,-64Z"/><path class="ham" d="M150,-50 C210,-50 232,0 216,50 C190,86 150,70 138,30 C130,0 134,-34 150,-50Z"/><path class="ham" d="M-196,-34 C-160,-52 -132,-30 -130,10 C-136,46 -180,54 -204,30Z"/></g>
  <g class="rib" fill="none" stroke-width="8" stroke-linecap="round">${rib}</g><g class="ver" stroke-width="3">${ver}</g><g class="over"></g>`;
  const q = c => g.querySelector(c), C = { g, over: q('.over'), set(k) { const m = (a, b) => hexMix(a, b, k);
    q('.f').setAttribute('fill', m('#ee9f94', '#f8ead8')); q('.cav').setAttribute('fill', m('#d97a72', '#ecd3b8')); g.querySelectorAll('.ham').forEach(h => h.setAttribute('fill', m('#e58a80', '#fdf4e6')));
    q('.rib').setAttribute('stroke', m('#fbdcd2', '#fffaf0')); q('.ver').setAttribute('fill', m('#fde6de', '#fffdf6')); q('.ver').setAttribute('stroke', m('#c9756c', '#cfb08c')) } };
  C.set(0); return C;
}
// ---- FUENTE DE BARRO ovalada en tres cuartos, con agua y rejilla opcionales ----
function fuente(parent, cx, cy, rx = 400, ry = 215, { agua = 0, rejilla = 0 } = {}) {
  const id = ++uid, g = mk('g', { transform: `translate(${cx},${cy})` }, parent);
  g.innerHTML = `<defs><linearGradient id="fg${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d07a45"/><stop offset="1" stop-color="#96451f"/></linearGradient><clipPath id="fi${id}"><ellipse rx="${rx - 34}" ry="${ry - 30}"/></clipPath></defs>
  <ellipse cy="62" rx="${rx + 10}" ry="${ry}" fill="rgba(90,45,10,.22)"/><ellipse cy="38" rx="${rx}" ry="${ry}" fill="#74320f"/><ellipse rx="${rx}" ry="${ry}" fill="url(#fg${id})"/>
  <ellipse rx="${rx - 32}" ry="${ry - 28}" fill="#5f2a10"/><ellipse class="w" rx="${rx - 34}" ry="${ry - 30}" fill="#a9d3dc" opacity="${agua}"/><g class="r" clip-path="url(#fi${id})" stroke="#c4c9cc" stroke-width="7" opacity="${rejilla}"></g>
  <ellipse rx="${rx - 14}" ry="${ry - 12}" fill="none" stroke="#f0a876" stroke-width="4" opacity=".6"/>`;
  const r = g.querySelector('.r'); for (let x = -rx; x < rx; x += 44) mk('line', { x1: x, x2: x, y1: -ry, y2: ry }, r); [-90, 0, 90].forEach(y => mk('line', { x1: -rx, x2: rx, y1: y, y2: y }, r));
  return g;
}
const hoja = (parent, x, y, rot, s = 1) => { const g = mk('g', { transform: `translate(${x},${y}) rotate(${rot}) scale(${s})` }, parent);
  mk('path', { d: 'M-46,0 Q0,-30 50,0 Q0,30 -46,0Z', fill: '#6f8a45', stroke: '#46602a', 'stroke-width': 3 }, g); mk('path', { d: 'M-60,0 L42,0', stroke: '#46602a', 'stroke-width': 3 }, g); return g };
// plato visto casi de canto: el cuchillo de esta receta
function platoCanto(parent) { const g = mk('g', {}, parent);
  g.innerHTML = `<ellipse cx="9" rx="60" ry="138" fill="#b9b2a6"/><ellipse rx="60" ry="138" fill="#fffdf8" stroke="#8f877b" stroke-width="4"/><ellipse rx="51" ry="122" fill="none" stroke="${GRANA}" stroke-width="5"/><ellipse cx="-3" rx="35" ry="86" fill="#f1ebe0" stroke="#d6cdbf" stroke-width="3"/>`; return g }
// esfera con cifra (Inter 800)
function dial(g, x, y, big, small) {
  const G = mk('g', {}, g); mk('circle', { r: 98, fill: '#FFFDF8', stroke: TINTA, 'stroke-width': 7 }, G); mk('circle', { r: 80, fill: 'none', stroke: 'rgba(46,26,18,.12)', 'stroke-width': 11 }, G);
  const arc = mk('circle', { r: 80, fill: 'none', stroke: GRANA, 'stroke-width': 11, 'stroke-linecap': 'round', transform: 'rotate(-90)' }, G);
  const a = mk('text', { y: 14, 'text-anchor': 'middle', style: `font:800 68px Inter;fill:${TINTA};letter-spacing:-2px` }, G); a.textContent = big;
  const b = mk('text', { y: 52, 'text-anchor': 'middle', style: `font:800 38px Inter;fill:${GRANA}` }, G); b.textContent = small;
  return (k, sc) => { arc.setAttribute('stroke-dasharray', `${(503 * clamp(k)).toFixed(1)} 503`); G.setAttribute('transform', `translate(${x},${y}) scale(${Math.max(sc, .001)})`); G.setAttribute('opacity', clamp(sc * 2)) };
}
const popK = (lt, at) => lt < at ? 0 : eBack(p(lt, at, .4));

// ---- el corte con el plato: pieza dorada en tres trozos que se separan (cortes en x = −30 y 112) ----
const CORTES = [-30, 112];
function troceado(parent, x, y, s) {
  const id = ++uid, g = mk('g', { transform: `translate(${x},${y}) scale(${s})` }, parent), X = [-420, ...CORTES, 420];
  const defs = mk('defs', {}, g), par = [2, 1, 0].map(i => { const cp = mk('clipPath', { id: `tz${id}_${i}` }, defs); mk('rect', { x: X[i], y: -220, width: X[i + 1] - X[i], height: 460 }, cp);
    const m = mk('g', {}, g);
    if (i) { const c = mk('path', { d: `M${X[i]},-112 C${X[i] - 26},-60 ${X[i] - 26},60 ${X[i]},108Z`, fill: '#fdf1dd', stroke: '#c98a55', 'stroke-width': 4 }, m);
      for (let k = 0; k < 5; k++) mk('path', { d: `M${X[i] - 4},${-70 + k * 34} q-8,8 -10,18`, stroke: '#e3b98d', 'stroke-width': 4, fill: 'none' }, m) }
    const h = mk('g', { 'clip-path': `url(#tz${id}_${i})` }, m), st = seed; seed = 777; const P = cochi(h, 0, 0, 1); seed = st; P.set(2.5); P.gloss.setAttribute('opacity', 1); return { m, P } }).reverse();
  const crumbs = CORTES.map(cx => [...Array(16)].map(() => ({ e: mk('path', { d: 'M-7,-4 L6,-6 L8,4 L-4,6Z', fill: rnd() < .5 ? '#e29a3c' : '#b9641c', opacity: 0 }, g), x: cx, vx: (rnd() - .5) * 420, vy: -180 - rnd() * 260, r: rnd() * 360 })));
  return { g, par, upd(k1, k2, dt1, dt2) { const a = 26 * k1, b = 26 * k2; par[0].m.setAttribute('transform', `translate(${-a - b * .4},0)`); par[1].m.setAttribute('transform', `translate(${a * .4 - b * .4},0)`); par[2].m.setAttribute('transform', `translate(${a * .4 + b},0)`);
      [dt1, dt2].forEach((dt, j) => crumbs[j].forEach(c => { const on = dt > 0 && dt < .75; c.e.setAttribute('opacity', on ? 1 - p(dt, .45, .3) : 0); if (on) c.e.setAttribute('transform', `translate(${c.x + c.vx * dt},${-90 + c.vy * dt + 700 * dt * dt}) rotate(${c.r + dt * 400})`) })) } };
}

// gancho: el cochinillo dorado y el plato que lo corta. Completo en el fotograma 0; el segundo corte llega antes del segundo 1
ILL.plato = (box, o) => {
  const svg = base(box, o.top || 740, 660); svg.style.transformOrigin = '50% 60%';
  const st = vapor(mk('g', {}, svg), 4); fuente(svg, 450, 415, 445, 225);
  [[110, 520, 30], [800, 500, -40], [735, 560, 10]].forEach(([x, y, r]) => hoja(svg, x, y, r, .9));
  const T = troceado(svg, 450, 400, 1.12), pl = platoCanto(svg), Y = 400 - 125 * 1.12;
  return (lt, D, t) => { const hit = 1.0, dn = eInOut(p(lt, .55, .45)), up = eInOut(p(lt, 1.5, .6));
    svg.style.opacity = 1; svg.style.transform = `scale(${lerp(1, 1.05, p(lt, 0, 7))})`;
    T.upd(1, eOut(p(lt, hit, .3)), 0, lt - hit); vaporAnim(st, t, 170, 80, 230, 170, .9);
    const y = lerp(lerp(Y - 95, Y + 40, dn), Y - 95, up); pl.setAttribute('transform', `translate(${450 + CORTES[1] * 1.12 + 10},${y}) rotate(${8 + Math.sin(t * 2) * 1.5})`) };
};

// el truco: las dos posturas, una después de otra
ILL.truco = (box, o) => {
  const T0 = o.top || 740, svg = base(box, T0);
  fuente(svg, 215, 300, 222, 150, { agua: .9, rejilla: 1 }); fuente(svg, 685, 300, 222, 150, { agua: .9, rejilla: 1 });
  const c = carne(svg, 215, 290, .62), P = cochi(svg, 685, 290, .62);
  const fl = mk('g', { fill: 'none', stroke: GRANA, 'stroke-width': 14, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, svg);
  const arc = mk('path', { d: 'M250,110 C330,10 570,10 640,96', 'stroke-dasharray': '480 480' }, fl), hd = mk('path', { d: 'M596,92 L644,102 L654,52' }, fl);
  const tag = (x, a) => { const g = mk('g', {}, svg); g.innerHTML = `<rect x="-195" y="-42" width="390" height="84" rx="42" fill="${GRANA}"/><text y="16" text-anchor="middle" style="font:800 44px Inter;fill:${CREMA}">${a}</text>`; return k => { g.setAttribute('transform', `translate(${x},540) scale(${Math.max(k, .001)})`); g.setAttribute('opacity', clamp(k * 2)) } };
  const t1 = tag(215, '1.º Piel abajo'), t2 = tag(685, '2.º Piel arriba'), a1 = cue(o, 'abajo'), a2 = cue(o, 'termina'), c1 = cue(o, 'carne'), c2 = cue(o, 'tuesta');
  return lt => { enter(svg, lt); t1(popK(lt, a1)); t2(popK(lt, a2 + .2)); const k = eInOut(p(lt, a2 - .1, .6)); arc.setAttribute('stroke-dashoffset', 480 * (1 - k)); arc.setAttribute('opacity', k > 0 ? 1 : 0); hd.setAttribute('opacity', p(lt, a2 + .4, .15));
    c.set(eInOut(p(lt, c1, 1))); P.set(1 + 1.6 * eInOut(p(lt, c2, 1.1))); P.gloss.setAttribute('opacity', p(lt, c2 + .5, .6)) };
};

// paso 1: sal gorda sobre la carne y horno a 180 °C
ILL.sal = (box, o) => {
  const svg = base(box, o.top || 740);
  mk('rect', { x: 40, y: 215, width: 820, height: 380, rx: 40, fill: '#a9713d' }, svg); mk('rect', { x: 40, y: 200, width: 820, height: 380, rx: 40, fill: '#cf9a5f' }, svg);
  for (let i = 0; i < 5; i++) mk('path', { d: `M70,${250 + i * 68} q380,${i % 2 ? 18 : -18} 760,0`, stroke: '#b9834a', 'stroke-width': 4, fill: 'none', opacity: .7 }, svg);
  const c = carne(svg, 450, 375, 1.12), a = cue(o, 'sala'), b = cue(o, 'dentro');
  const sal = [...Array(80)].map(() => ({ e: mk('rect', { width: 9, height: 9, rx: 2, fill: '#fff', stroke: '#cdbfae', 'stroke-width': 1.5, opacity: 0 }, svg), x: 190 + rnd() * 500, y: 285 + rnd() * 180, d: rnd(), r: rnd() * 90 }));
  const d1 = dial(svg, 450, 90, '180', '°C'), h = cue(o, 'ciento');
  return lt => { enter(svg, lt); d1(p(lt, h, 1.2), popK(lt, h - .2) );
    sal.forEach(s => { const k = p(lt, a + .2 + s.d * (b - a + .8), .4); s.e.setAttribute('opacity', k > 0 ? clamp(k * 3) : 0); s.e.setAttribute('transform', `translate(${s.x},${lerp(s.y - 90, s.y, k * k)}) rotate(${s.r})`) }) };
};

// paso 2: la fuente en sección, para ver el dedo de agua, el hueco y la rejilla
ILL.agua = (box, o) => {
  const svg = base(box, o.top || 740), a = cue(o, 'dedo'), v = cue(o, 'vapor'), r = cue(o, 'encima'), q = cue(o, 'toca');
  const st = vapor(mk('g', {}, svg), 5);
  const w = mk('path', { fill: '#8cc7d6' }, svg), w2 = mk('path', { fill: 'none', stroke: '#fff', 'stroke-width': 6, opacity: .8 }, svg);
  mk('path', { d: 'M60,300 L100,300 L136,540 L764,540 L800,300 L840,300 L800,560 Q794,588 764,588 L136,588 Q106,588 100,560Z', fill: '#b85f2f', stroke: '#74320f', 'stroke-width': 6, 'stroke-linejoin': 'round' }, svg);
  const rj = mk('g', {}, svg); mk('rect', { x: 40, y: 286, width: 820, height: 16, rx: 8, fill: '#8c949a' }, rj); for (let x = 130; x < 800; x += 46) mk('circle', { cx: x, cy: 294, r: 13, fill: '#c4c9cc', stroke: '#6c747a', 'stroke-width': 4 }, rj);
  const pg = mk('g', {}, svg), c = carne(pg, 0, 0, 1); c.g.setAttribute('transform', 'translate(450,196) scale(1.12,.56)');
  const mb = mk('g', {}, svg); mb.innerHTML = `<path d="M640,478 V538 M622,478 H658 M622,538 H658" stroke="${TINTA}" stroke-width="7" stroke-linecap="round" fill="none"/><rect x="396" y="446" width="208" height="76" rx="38" fill="${GRANA}"/><text x="500" y="500" text-anchor="middle" style="font:800 46px Inter;fill:${CREMA}">1 dedo</text>`;
  const ok = mk('g', {}, svg); ok.innerHTML = `<circle r="44" fill="#3f7d3a" stroke="${CREMA}" stroke-width="7"/><path d="M-19,2 L-5,17 L22,-16" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>`;
  return (lt, D, t) => { enter(svg, lt); const k = eInOut(p(lt, a - .5, 1)), y = 538 - 60 * k; const wv = Math.sin(t * 3) * 3 * k;
    w.setAttribute('d', `M${136 - 9 * k},${y} Q300,${y + wv * 2} 450,${y} T${764 + 9 * k},${y} L764,540 L136,540Z`); w2.setAttribute('d', `M${140 - 9 * k},${y} Q300,${y + wv * 2} 450,${y} T${760 + 9 * k},${y}`); w2.setAttribute('opacity', k * .8);
    const m = popK(lt, a + .3); mb.setAttribute('opacity', clamp(m * 2)); mb.setAttribute('transform', `translate(500,500) scale(${Math.max(m, .001)}) translate(-500,-500)`);
    const j = eOut(p(lt, r, .45)); rj.setAttribute('opacity', j); rj.setAttribute('transform', `translate(0,${-120 * (1 - j)})`);
    const g = eOut(p(lt, r + .55, .5)); pg.setAttribute('opacity', g); pg.setAttribute('transform', `translate(0,${-90 * (1 - g)})`);
    vaporAnim(st, t, 180, 135, 455, 130, p(lt, v, .6)); const kk = popK(lt, q); ok.setAttribute('opacity', clamp(kk * 2)); ok.setAttribute('transform', `translate(220,385) scale(${Math.max(kk, .001)})`) };
};

// ---- horno de casa: panel con temperatura y tiempo (Inter 800) y la fuente dentro ----
function horno(svg) {
  const id = ++uid, g = mk('g', {}, svg);
  g.innerHTML = `<defs><radialGradient id="hg${id}" cx=".5" cy=".6" r=".75"><stop offset="0" class="h" stop-color="#ffb347"/><stop offset="1" stop-color="#5a2410"/></radialGradient><clipPath id="hc${id}"><rect x="72" y="166" width="756" height="420" rx="26"/></clipPath></defs>
  <rect x="20" y="0" width="860" height="630" rx="40" fill="#4a4f55"/><rect x="20" y="0" width="860" height="136" rx="40" fill="#2f3338"/><rect x="20" y="90" width="860" height="46" fill="#2f3338"/>
  <rect x="58" y="152" width="784" height="448" rx="36" fill="#23262a"/><rect x="72" y="166" width="756" height="420" rx="26" fill="url(#hg${id})"/>
  <g stroke-width="10" stroke-linecap="round" class="el"><path d="M120,186 H780"/><path d="M120,568 H780"/></g><g class="in" clip-path="url(#hc${id})"></g>
  <path d="M110,190 L250,190 L150,560 L90,560Z" fill="#fff" opacity=".07"/>
  <rect x="80" y="24" width="330" height="92" rx="20" fill="#14171a"/><rect x="490" y="24" width="330" height="92" rx="20" fill="#14171a"/>
  <text class="T" x="245" y="95" text-anchor="middle" style="font:800 70px Inter;fill:#ffb347"></text><text class="M" x="655" y="95" text-anchor="middle" style="font:800 70px Inter;fill:#fff6e6"></text>`;
  const q = c => g.querySelector(c); return { inn: q('.in'), set(T, M, glow, t) { q('.T').textContent = T + ' °C'; q('.M').textContent = M; q('.el').setAttribute('stroke', hexMix('#b8431c', '#ff7a2e', glow * (.8 + .2 * Math.sin(t * 5)))); q('.h').setAttribute('stop-color', hexMix('#d98436', '#ffbe55', glow)) } };
}
// paso 3: piel abajo, 1 hora a 180 °C; la carne pasa de rosada a blanca
ILL.horno1 = (box, o) => {
  const svg = base(box, o.top || 740), H = horno(svg), a = cue(o, 'una'), b = cue(o, 'hasta');
  fuente(H.inn, 450, 420, 360, 150, { agua: .9, rejilla: 1 }); const c = carne(H.inn, 0, 0); c.g.setAttribute('transform', 'translate(450,395) scale(1.02,.82)');
  const st = vapor(H.inn, 4);
  return (lt, D, t) => { enter(svg, lt); const k = eInOut(p(lt, a, 1.4)), m = Math.round(k * 60); H.set(180, m >= 60 ? '1 hora' : m + ' min', .4, t); c.set(eInOut(p(lt, a, b - a + 1.4))); vaporAnim(st, t, 260, 125, 290, 100, .35) };
};
// paso 4: la vuelta: gira sobre sí misma y queda la piel arriba; más agua si falta
ILL.vuelta = (box, o) => {
  const svg = base(box, o.top || 740), a = cue(o, 'dale'), b = cue(o, 'añade');
  fuente(svg, 450, 360, 430, 225, { agua: .9, rejilla: 1 }); const h = mk('g', {}, svg), c = carne(h, 0, 0, 1.1), P = cochi(h, 0, 0, 1.1); c.set(1); P.set(1);
  const ch = mk('path', { fill: 'none', stroke: '#8cc7d6', 'stroke-width': 13, 'stroke-linecap': 'round', opacity: 0 }, svg), j = mk('g', {}, svg);
  j.innerHTML = `<path d="M-56,-80 L56,-80 L46,70 Q44,82 32,82 L-32,82 Q-44,82 -46,70Z" fill="#e6f3f5" stroke="#7fa9b3" stroke-width="6"/><path d="M-51,-20 L51,-20 L46,70 Q44,82 32,82 L-32,82 Q-44,82 -46,70Z" fill="#8cc7d6"/><path d="M56,-54 q42,8 36,48 q-6,32 -40,34" fill="none" stroke="#7fa9b3" stroke-width="10"/>`;
  return lt => { enter(svg, lt); const k = eInOut(p(lt, a, 1.1)), s = Math.cos(k * Math.PI), up = Math.sin(k * Math.PI) * 110;
    h.setAttribute('transform', `translate(450,${345 - up}) scale(1,${Math.max(Math.abs(s), .04).toFixed(3)})`); c.g.setAttribute('opacity', s > 0 ? 1 : 0); P.g.setAttribute('opacity', s > 0 ? 0 : 1);
    const q = eOut(p(lt, b - 1.1, .4)), tl = eInOut(p(lt, b - .5, .4)); j.setAttribute('opacity', q); j.setAttribute('transform', `translate(${lerp(850, 800, q)},90) rotate(${-62 * tl})`);
    const on = p(lt, b - .15, .2) * (1 - p(lt, b + 1.1, .2)); ch.setAttribute('opacity', on); ch.setAttribute('d', 'M708,92 Q694,150 700,232') };
};
// paso 5: el tenedor pincha por varios sitios
ILL.pincha = (box, o) => {
  const svg = base(box, o.top || 740); fuente(svg, 450, 380, 430, 220, { agua: .9, rejilla: 1 }); const P = cochi(svg, 450, 365, 1.1); P.set(1.05);
  const pts = [[-60, -50], [30, -66], [120, -40], [190, 0], [60, 20], [-30, 30]], a = cue(o, 'pincha', 0) + .35, dt = .62;
  const dots = pts.map(([x, y]) => { const g = mk('g', { opacity: 0 }, P.top); [-15, -5, 5, 15].forEach(k => mk('circle', { cx: x + k, cy: y, r: 3.6, fill: '#7a3a18' }, g)); return g });
  const f = mk('g', {}, svg); f.innerHTML = `<g fill="#dfe3e6" stroke="#6c747a" stroke-width="4" stroke-linejoin="round"><path d="M-20,0 L-20,-70 Q-20,-104 -7,-110 L-7,-250 Q0,-262 7,-250 L7,-110 Q20,-104 20,-70 L20,0 L14,0 L14,-62 L8,-62 L8,0 L3,0 L3,-62 L-3,-62 L-3,0 L-8,0 L-8,-62 L-14,-62 L-14,0Z"/></g>`;
  return lt => { enter(svg, lt); const n = pts.length, u = (lt - a) / dt, i = Math.max(0, Math.min(n - 1, Math.floor(u))), loc = clamp(u - i), end = p(lt, a + n * dt, .4);
    const A = pts[Math.max(0, i - 1)], B = pts[i], mv = eInOut(clamp(loc / .5)), x = 450 + 1.1 * lerp(A[0], B[0], mv), y = 365 + 1.1 * lerp(A[1], B[1], mv), lift = loc < .5 ? 46 : 46 * Math.abs(1 - 2 * clamp((loc - .5) / .5));
    f.setAttribute('transform', `translate(${x},${y - lift})`); f.setAttribute('opacity', 1 - end); dots.forEach((d, j) => d.setAttribute('opacity', lt > a + (j + .75) * dt ? 1 : 0)) };
};
// papel de aluminio en la oreja y el rabo (pasos 6 y 7)
function aluminio(P) {
  const foil = d => { const g = mk('g', {}, P.top); mk('path', { d, fill: '#d5dadd', stroke: '#8b9398', 'stroke-width': 5, 'stroke-linejoin': 'round' }, g); return g };
  const f1 = foil('M-210,-72 L-186,-106 L-150,-98 L-122,-110 L-92,-80 L-96,-40 L-112,-14 L-130,20 L-150,40 L-170,18 L-196,-16Z'), f2 = foil('M228,-30 L242,-60 L268,-52 L296,-58 L300,-26 L290,4 L262,10 L234,2Z');
  mk('path', { d: 'M-180,-80 L-150,-52 L-166,-20 M-150,-52 L-112,-66 M-150,-20 L-122,-30', fill: 'none', stroke: '#fff', 'stroke-width': 5 }, f1); mk('path', { d: 'M246,-44 L264,-24 L252,-6 M264,-24 L288,-38', fill: 'none', stroke: '#fff', 'stroke-width': 5 }, f2);
  return [f1, f2];
}
// paso 6: brocha con manteca, papel de aluminio en oreja y rabo, y 45 min a 180 °C
ILL.manteca = (box, o) => {
  const svg = base(box, o.top || 740); fuente(svg, 450, 410, 430, 215, { agua: .9, rejilla: 1 }); const P = cochi(svg, 450, 395, 1.08); P.set(1.05);
  const id = ++uid, cp = mk('clipPath', { id: 'mt' + id }, svg), cr = mk('rect', { x: -330, y: -200, width: 0, height: 400 }, cp); P.gloss.setAttribute('clip-path', `url(#mt${id})`); P.gloss.setAttribute('opacity', 1);
  const [f1, f2] = aluminio(P);
  const br = mk('g', {}, svg); br.innerHTML = `<rect x="-13" y="-190" width="26" height="130" rx="13" fill="#b9793f" stroke="#74451d" stroke-width="4"/><rect x="-26" y="-66" width="52" height="26" fill="#9aa2a8" stroke="#6c747a" stroke-width="4"/><path d="M-25,-40 L25,-40 L30,0 Q0,16 -30,0Z" fill="#fff3d0" stroke="#d6b878" stroke-width="4"/>`;
  const e = cue(o, 'oreja'), r = cue(o, 'rabo'), m = cue(o, 'cuarenta'), h = cue(o, 'ciento'), d1 = dial(svg, 330, 90, '45', 'min'), d2 = dial(svg, 570, 90, '180', '°C');
  return lt => { enter(svg, lt); const k = eInOut(p(lt, .15, 1.3)); cr.setAttribute('width', 640 * k); br.setAttribute('transform', `translate(${450 + 1.08 * lerp(-110, 190, k)},${395 - 78 + Math.sin(k * 18) * 16}) rotate(14)`); br.setAttribute('opacity', 1 - p(lt, 1.5, .25));
    const a = popK(lt, e), b = popK(lt, r); f1.setAttribute('opacity', clamp(a * 2)); f1.setAttribute('transform', `translate(-150,-40) scale(${Math.max(a, .001)}) translate(150,40)`); f2.setAttribute('opacity', clamp(b * 2)); f2.setAttribute('transform', `translate(264,-24) scale(${Math.max(b, .001)}) translate(-264,24)`);
    P.set(1.05 + .75 * eInOut(p(lt, m, 2.6))); d1(p(lt, m, 1.6), popK(lt, m)); d2(1, popK(lt, h - .1)) };
};
// paso 7: de 180 a 200 °C, 15 min: la piel se dora
ILL.horno2 = (box, o) => {
  const svg = base(box, o.top || 740), H = horno(svg), a = cue(o, 'sube'), b = cue(o, 'quince');
  fuente(H.inn, 450, 430, 360, 150, { agua: .9, rejilla: 1 }); const P = cochi(H.inn, 0, 0); P.g.setAttribute('transform', 'translate(450,392) scale(1.04,.92)'); P.gloss.setAttribute('opacity', 1); aluminio(P); const st = vapor(H.inn, 4);
  return (lt, D, t) => { enter(svg, lt); const k = eInOut(p(lt, a + .3, .9)); H.set(Math.round(lerp(180, 200, k)), Math.round(15 * eInOut(p(lt, b - .2, 1.2))) + ' min', .3 + .7 * k, t); P.set(1.8 + .75 * eInOut(p(lt, a + .5, 4))); vaporAnim(st, t, 260, 125, 270, 90, .3) };
};
// paso 8: el plato corta y la salsera llega aparte
ILL.corte = (box, o) => {
  const svg = base(box, o.top || 740, 660); fuente(svg, 450, 425, 440, 215); hoja(svg, 110, 520, 30, .9); hoja(svg, 800, 515, -40, .9);
  const T = troceado(svg, 450, 410, 1.1), pl = platoCanto(svg), Y = 410 - 125 * 1.1, a = cue(o, 'borde') + .35, b = cue(o, 'tradición') + .3, c = cue(o, 'jugo');
  const s = mk('g', {}, svg); s.innerHTML = `<path d="M-120,-44 Q-150,-60 -160,-44 Q-120,60 -40,66 L46,66 Q110,56 118,-44Z" fill="#fffdf8" stroke="#8f877b" stroke-width="5"/><ellipse cx="-2" cy="-44" rx="120" ry="24" fill="#a45a1e" stroke="#8f877b" stroke-width="5"/><path d="M116,-30 q56,-6 46,34 q-12,34 -72,30" fill="none" stroke="#8f877b" stroke-width="13"/><path d="M116,-30 q56,-6 46,34 q-12,34 -72,30" fill="none" stroke="#fffdf8" stroke-width="6"/><ellipse cy="76" rx="96" ry="16" fill="#fffdf8" stroke="#8f877b" stroke-width="5"/>`;
  return (lt, D, t) => { enter(svg, lt); T.upd(eOut(p(lt, a, .3)), eOut(p(lt, b, .3)), lt - a, lt - b);
    const hit = q => eInOut(p(lt, q - .35, .35)) * (1 - eInOut(p(lt, q + .22, .35))), mv = eInOut(p(lt, a + .55, .45)), x = lerp(CORTES[0], CORTES[1], mv);
    pl.setAttribute('transform', `translate(${450 + x * 1.1},${Y - 75 + 115 * Math.max(hit(a), hit(b))}) rotate(6)`); pl.setAttribute('opacity', 1 - p(lt, b + .8, .3));
    const k = popK(lt, Math.max(c, b + 1.05)); s.setAttribute('opacity', clamp(k * 2)); s.setAttribute('transform', `translate(690,120) scale(${Math.max(k, .001)})`) };
};
// cierre
ILL.cierre = (box, o) => {
  const svg = base(box, o.top || 250, 600); svg.style.transformOrigin = '50% 0'; const st = vapor(mk('g', {}, svg), 4); fuente(svg, 450, 340, 430, 205); hoja(svg, 120, 430, 30, .9); hoja(svg, 790, 430, -40, .9);
  const T = troceado(svg, 450, 325, 1.08); T.upd(1, 1, 0, 0);
  return (lt, D, t) => { svg.style.opacity = clamp(p(lt, 0, .2)); svg.style.transform = `scale(${lerp(.74, .78, p(lt, 0, 6))})`; vaporAnim(st, t, 270, 115, 180, 130, .9) };
};
