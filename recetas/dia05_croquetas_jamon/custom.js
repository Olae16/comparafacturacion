// Día 5 · Croquetas que no revientan — estilo "azulejo": ilustración plana con trazo de tinta cobalto.
// Corre dentro de engine.html (helpers: mk, div, pop, p, lerp, eBack, eOut, eInOut, rnd, hexMix, clamp, steamD, NS, uid…)
const INK = '#1B3A8C', INK2 = '#2E57C2', ORA = '#E8811E', CREAM = '#FFF6DD', HAM = '#E0707E';
const SW = 5;   // grosor del trazo

// ---------- fondo: florecitas de azulejo que giran despacio en los márgenes ----------
const flw = [];
for (let i = 0; i < 10; i++) {
  const d = div('a', `<svg viewBox="-20 -20 40 40" width="60" height="60"><g fill="${i % 2 ? INK2 : ORA}" opacity=".16">${[0, 1, 2, 3].map(k => `<ellipse cx="0" cy="-9" rx="5" ry="9" transform="rotate(${k * 90})"/>`).join('')}<circle r="4"/></g></svg>`, '', document.getElementById('deco'));
  flw.push({ d, x: i % 2 ? 990 + rnd() * 30 : 20 + rnd() * 30, y: 230 + i * 150 + rnd() * 40, ph: rnd() * 6 });
}
window.ON_RENDER = t => flw.forEach(f => f.d.style.transform = `translate(${f.x}px,${f.y + Math.sin(t * .8 + f.ph) * 8}px) rotate(${t * 20 + f.ph * 50}deg)`);

function svgAt(parent, vb, style) {
  const sv = document.createElementNS(NS, 'svg'); sv.setAttribute('viewBox', vb); sv.setAttribute('class', 'a');
  sv.style.cssText = style + ';overflow:visible'; parent.appendChild(sv); return sv;
}
function rr(seed) { let s = seed; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646 } }

// ---------- croqueta ----------
// fill: color de la costra; holes: 0..1 huecos sin cubrir; crumbs: densidad de miga; burst: 0..1 grieta con bechamel
function croq(g, L, r, { fill = '#E39A3A', holes = 0, crumbs = 1, burst = 0, seed = 1 } = {}) {
  g.innerHTML = '';
  const R = rr(seed * 97 + 13);
  mk('ellipse', { cx: 6, cy: r + 6, rx: L * .48, ry: 12, fill: 'rgba(27,58,140,.18)' }, g);
  mk('rect', { x: -L / 2, y: -r, width: L, height: 2 * r, rx: r, fill, stroke: INK, 'stroke-width': SW }, g);
  // huecos: manchas de bechamel sin cubrir
  for (let i = 0; i < Math.round(6 * holes); i++) mk('ellipse', { cx: -L / 2 + r * .6 + R() * (L - r * 1.2), cy: -r * .5 + R() * r, rx: 12 + R() * 12, ry: 8 + R() * 8, fill: CREAM, stroke: hexMix(fill, INK, .3), 'stroke-width': 2 }, g);
  for (let i = 0; i < 46 * crumbs; i++) mk('circle', { cx: -L / 2 + r * .35 + R() * (L - r * .7), cy: -r * .75 + R() * r * 1.5, r: 2 + R() * 3.5, fill: R() < .5 ? hexMix(fill, '#fff', .35) : hexMix(fill, '#5a2a05', .35) }, g);
  mk('path', { d: `M${-L / 2 + r * .7},${-r * .55} L${L / 2 - r * .9},${-r * .55}`, stroke: '#fff', 'stroke-width': 7, 'stroke-linecap': 'round', opacity: .45 }, g);
  if (burst > 0) {   // grieta y bechamel que se escapa
    const k = burst;
    mk('path', { d: `M-10,${-r} l14,${r * .35} l-16,${r * .25} l18,${r * .3}`, fill: 'none', stroke: INK, 'stroke-width': 4 }, g);
    mk('path', { d: `M-8,${-r + 4} q${30 * k},${-40 * k} ${60 * k},${-20 * k} q${30 * k},${15 * k} ${10 * k},${50 * k} q-20,10 -40,-6 z`, fill: CREAM, stroke: INK, 'stroke-width': 4 }, g);
    for (let i = 0; i < 3; i++) mk('circle', { cx: 40 + i * 26, cy: -r - 30 - i * 18 * k, r: 6 - i, fill: ORA, opacity: .8 * k }, g);
  }
}
function croqCut(g, L, r, gap, seed = 3) {   // dos mitades abiertas, interior cremoso con jamón
  g.innerHTML = '';
  const R = rr(seed);
  mk('ellipse', { cx: 6, cy: r + 6, rx: L * .55, ry: 12, fill: 'rgba(27,58,140,.18)' }, g);
  [-1, 1].forEach(s => {
    const x0 = s * (gap / 2), xe = s * (gap / 2 + L / 2);
    const h = mk('g', {}, g);
    mk('path', { d: `M${x0},${-r} L${xe - s * r},${-r} A${r},${r} 0 0 ${s > 0 ? 1 : 0} ${xe - s * r},${r} L${x0},${r} Z`, fill: '#E39A3A', stroke: INK, 'stroke-width': SW }, h);
    for (let i = 0; i < 22; i++) mk('circle', { cx: x0 + s * (12 + R() * (L / 2 - 30)), cy: -r * .7 + R() * r * 1.4, r: 2 + R() * 3, fill: R() < .5 ? '#F6C37A' : '#9a5414' }, h);
    mk('ellipse', { cx: x0, cy: 0, rx: r * .45, ry: r, fill: '#B8681D', stroke: INK, 'stroke-width': SW }, h);
    mk('ellipse', { cx: x0, cy: 0, rx: r * .36, ry: r * .84, fill: CREAM }, h);
    for (let i = 0; i < 6; i++) mk('rect', { x: x0 - 8 + (R() - .5) * r * .4, y: -r * .6 + R() * r * 1.1, width: 13, height: 9, rx: 3, fill: HAM }, h);
  });
  // hilo cremoso entre las mitades
  mk('path', { d: `M${-gap / 2},${r * .2} Q0,${r * .9} ${gap / 2},${r * .2}`, fill: 'none', stroke: CREAM, 'stroke-width': 16, 'stroke-linecap': 'round' }, g);
}

// ---------- gancho / cierre: revienta vs. perfecta ----------
ILL.vs = (box, o) => {
  const T = o.top || 730;
  const sv = svgAt(box, '0 0 960 560', `left:60px;top:${T}px;width:960px;height:560px`);
  // plato-azulejo de fondo
  [240, 720].forEach((cx, i) => {
    if (o.outro && i === 0) return;
    mk('circle', { cx: o.outro ? 480 : cx, cy: 300, r: 215, fill: '#fff', stroke: INK, 'stroke-width': SW }, sv);
    mk('circle', { cx: o.outro ? 480 : cx, cy: 300, r: 180, fill: 'none', stroke: INK2, 'stroke-width': 3, 'stroke-dasharray': '14 12' }, sv);
  });
  const bad = mk('g', {}, sv), good = mk('g', {}, sv);
  const steam = mk('g', { fill: 'none', stroke: INK2, 'stroke-linecap': 'round', opacity: .5 }, sv), st = [0, 1, 2].map(() => mk('path', {}, steam));
  if (!o.outro) croq(bad, 300, 72, { burst: 1, seed: 2, fill: '#C97A2A' });
  const lab = o.outro ? [] : [div('lb5 ko', '✗ revienta', `left:130px;top:${T + 450}px`, box), div('lb5 ok', '✓ cremosa y entera', `left:520px;top:${T + 450}px`, box)];
  if (o.instant) { const row = div('a c', '', `top:${T + 590}px`, box); row.innerHTML = `<div style="font:italic 500 46px Fraunces;color:${INK2};margin-bottom:18px">evitando 3 errores:</div><div style="display:flex;gap:14px;justify-content:center">${['❄️ masa fría', '🥚 doble capa', '🌡️ 180 °C'].map(x => `<span class="lb5" style="position:static;font-size:36px">${x}</span>`).join('')}</div>`; lab.push(row) }
  return (lt, D, t) => {
    const k = o.instant ? eOut(p(lt, 0, .5)) : eBack(p(lt, .2, .7));
    sv.style.opacity = o.instant ? 1 : clamp(p(lt, .2, .3));
    sv.style.transform = `scale(${lerp(o.instant ? 1.04 : .85, 1, k)})`;
    const cx = o.outro ? 480 : 720, gap = o.instant ? 50 : 50 * eInOut(p(lt, .5, .8));
    croqCut(good, 300, 70, gap + 4);
    good.setAttribute('transform', `translate(${cx},${290 + Math.sin(t * 2) * 4})`);
    bad.setAttribute('transform', `translate(240,${300 + Math.sin(t * 2 + 1) * 4}) rotate(-6)`);
    st.forEach((pp, i) => { pp.setAttribute('d', steamD(cx - 30 + i * 30, 200, i, t, o.outro ? 70 : 150)); pp.setAttribute('stroke-width', 8 + i * 2) });
    lab.forEach((l, i) => { l.style.opacity = 1; l.style.transform = `rotate(${i ? 2 : -3}deg)` });
  };
};

// ---------- cazo esmaltado de azulejo: roux / leche / cocer ----------
ILL.olla = (box, o) => {
  const id = ++uid, st = o.stage;
  const sv = svgAt(box, '0 0 860 600', 'left:110px;top:740px;width:860px;height:600px');
  sv.innerHTML = `<defs><clipPath id="oc${id}"><ellipse cx="380" cy="230" rx="265" ry="62"/></clipPath>
    <pattern id="az${id}" width="70" height="70" patternUnits="userSpaceOnUse"><rect width="70" height="70" fill="#fff"/><circle cx="35" cy="35" r="14" fill="none" stroke="${INK2}" stroke-width="5"/><path d="M0,0 L14,0 0,14Z M70,0 L56,0 70,14Z M0,70 L14,70 0,56Z M70,70 L56,70 70,56Z" fill="${INK}"/></pattern></defs>
    <g class="stm" fill="none" stroke="${INK2}" stroke-linecap="round" opacity=".35"></g>
    <rect x="660" y="205" width="200" height="42" rx="21" fill="${INK}"/>
    <ellipse cx="380" cy="560" rx="330" ry="22" fill="rgba(27,58,140,.15)"/>
    <ellipse cx="380" cy="225" rx="295" ry="80" fill="#fff" stroke="${INK}" stroke-width="${SW}"/>
    <ellipse class="cont" cx="380" cy="230" rx="265" ry="62" fill="#F4D77A" stroke="${INK}" stroke-width="3"/>
    <g clip-path="url(#oc${id})"><g class="bits"></g><g class="fl"></g><path class="sw" fill="none" stroke="rgba(27,58,140,.25)" stroke-width="7" stroke-linecap="round"/><g class="blup"></g></g>
    <path d="M85,225 A295,80 0 0 0 675,225 L660,480 Q655,545 590,545 L170,545 Q105,545 100,480 Z" fill="url(#az${id})" stroke="${INK}" stroke-width="${SW}"/>
    <path d="M85,225 A295,80 0 0 0 675,225" fill="none" stroke="${INK}" stroke-width="12"/>`;
  const q = s => sv.querySelector(s), steam = [0, 1, 2].map(() => mk('path', {}, q('.stm')));
  const ham = [...Array(22)].map(() => { const a = rnd() * 6.28, r2 = Math.sqrt(rnd()); return { r: mk('rect', { width: 20, height: 14, rx: 4, fill: HAM, stroke: INK, 'stroke-width': 2 }, q('.bits')), x: 380 + Math.cos(a) * r2 * 225, y: 230 + Math.sin(a) * r2 * 48, rot: rnd() * 90, d: rnd() } });
  const flour = st === 'roux' ? [...Array(90)].map(() => ({ c: mk('circle', { r: 3 + rnd() * 4, fill: '#fff', stroke: '#d8d2c0', 'stroke-width': 1, opacity: 0 }, q('.fl')), x: 290 + rnd() * 180, y: 210 + rnd() * 40, d: rnd() })) : [];
  let carton = null, stream = null;
  if (st === 'leche') {
    stream = mk('path', { fill: '#fff', stroke: INK, 'stroke-width': 3, opacity: 0 }, sv);
    carton = mk('g', {}, sv);
    carton.innerHTML = `<path d="M-60,-110 L60,-110 L60,110 L-60,110 Z" fill="#fff" stroke="${INK}" stroke-width="${SW}"/><path d="M-60,-110 L0,-160 L60,-110" fill="#fff" stroke="${INK}" stroke-width="${SW}"/>
      <rect x="-60" y="-30" width="120" height="70" fill="${INK2}"/><text x="0" y="18" text-anchor="middle" font-family="Inter" font-weight="800" font-size="40" fill="#fff">1 L</text>`;
  }
  const blups = st === 'cocer' ? [...Array(6)].map(() => ({ c: mk('circle', { fill: 'none', stroke: INK2, 'stroke-width': 3 }, q('.blup')), x: 230 + rnd() * 300, y: 215 + rnd() * 35, ph: rnd() })) : [];
  let wall = null;
  if (st === 'cocer') wall = [div('lb5', '← se despega →', 'left:340px;top:1335px;opacity:0;font-size:38px', box)][0];
  const setC = (a, b, k) => q('.cont').setAttribute('fill', hexMix(a, b, k));
  return (lt, D, t) => {
    sv.style.opacity = clamp(p(lt, 0, .25)); sv.style.transform = `translateY(${(1 - eBack(p(lt, 0, .6))) * 80}px)`;
    steam.forEach((pp, i) => { pp.setAttribute('d', steamD(280 + i * 100, 150, i, t, 200)); pp.setAttribute('stroke-width', 10 + i * 3) });
    ham.forEach((h, i) => {
      let y = h.y, op = 1;
      if (st === 'roux') { const at = .2 + h.d * D * .2, k = p(lt, at, .45); if (lt < at) op = 0; y = lerp(h.y - 260, h.y, k * k) }
      h.r.setAttribute('opacity', op); h.r.setAttribute('transform', `translate(${h.x - 10 + Math.sin(t * 1.6 + i) * 3},${y - 7}) rotate(${h.rot + t * 25 * (i % 2 ? 1 : -1)} 10 7)`);
    });
    let swirl = 1;
    if (st === 'roux') {
      setC('#F6DA74', '#E3C58A', eInOut(p(lt, D * .45, D * .35)));
      flour.forEach(f => { const at = D * .35 + f.d * D * .25, k = p(lt, at, .5); f.c.setAttribute('cx', f.x); f.c.setAttribute('cy', lerp(f.y - 300, f.y, eOut(k))); f.c.setAttribute('opacity', k > 0 ? 1 - p(lt, at + .6, .8) : 0) });
      swirl = clamp(p(lt, D * .5, .5));
    }
    if (st === 'leche') {
      const a1 = p(lt, D * .1, D * .3), a2 = p(lt, D * .52, D * .3), pouring = (a1 > 0 && a1 < 1) || (a2 > 0 && a2 < 1);
      const tilt = pouring ? 1 : clamp(Math.max(p(lt, D * .04, .4) - p(lt, D * .4, .3), p(lt, D * .46, .4) - p(lt, D * .82, .3)));
      carton.setAttribute('transform', `translate(170,${-10}) rotate(${-60 * eInOut(tilt)})`);
      // la boca del cartón (0,-160 local) tras rotar ≈ (170-139, -40-80)
      stream.setAttribute('opacity', pouring ? 1 : 0);
      stream.setAttribute('d', `M${22},${-82} C${60},${0} ${120},${90} ${200 + Math.sin(t * 9) * 3},${225} L${222},${225} C${140},${90} ${76},${0} ${44},${-88} Z`);
      setC('#E3C58A', '#FFF8E8', eInOut(Math.min(1, a1 * .55 + a2 * .45)));
    }
    if (st === 'cocer') {
      const k = eInOut(p(lt, .3, D * .6)); setC('#FFF8E8', '#F7E6BC', k);
      q('.cont').setAttribute('rx', 265 - 28 * k); q('.cont').setAttribute('ry', 62 - 8 * k);
      blups.forEach(b => { const ph = (t * .5 + b.ph) % 1; b.c.setAttribute('cx', b.x); b.c.setAttribute('cy', b.y); b.c.setAttribute('r', ph < .7 ? 4 + ph * 20 : 0); b.c.setAttribute('opacity', ph < .7 ? 1 - ph / .7 : 0) });
      pop(wall, lt, D * .45, { scale: .7 });
    }
    if (swirl > 0) {
      let d = ''; for (let a = 0; a < 5 * 6.28; a += .25) { const r = 10 + a * 7; d += (a ? ' L' : 'M') + (380 + Math.cos(a + t * 2.4) * r).toFixed(1) + ',' + (230 + Math.sin(a + t * 2.4) * r * .22).toFixed(1) }
      q('.sw').setAttribute('d', d); q('.sw').setAttribute('opacity', swirl);
    }
  };
};

// ---------- error 1: bandeja con film a la nevera ----------
ILL.nevera = (box, o) => {
  const sv = svgAt(box, '0 0 900 620', 'left:90px;top:720px;width:900px;height:620px');
  sv.innerHTML = `<ellipse cx="620" cy="600" rx="240" ry="18" fill="rgba(27,58,140,.15)"/>
    <rect x="420" y="20" width="400" height="570" rx="30" fill="#fff" stroke="${INK}" stroke-width="${SW}"/>
    <rect x="445" y="45" width="350" height="520" rx="16" fill="#E7EEFF" stroke="${INK2}" stroke-width="3"/>
    <line x1="445" y1="230" x2="795" y2="230" stroke="${INK2}" stroke-width="4"/><line x1="445" y1="400" x2="795" y2="400" stroke="${INK2}" stroke-width="4"/>
    <g class="tray"></g>
    <g class="door"><rect x="420" y="20" width="400" height="570" rx="30" fill="#fff" stroke="${INK}" stroke-width="${SW}"/>
      <rect x="455" y="200" width="22" height="190" rx="11" fill="${INK}"/>
      <g fill="${INK2}" opacity=".35"><circle cx="620" cy="120" r="10"/><circle cx="700" cy="480" r="10"/><circle cx="560" cy="300" r="10"/></g></g>`;
  const tray = sv.querySelector('.tray'), door = sv.querySelector('.door');
  mk('path', { d: 'M-150,-40 L150,-40 L170,40 L-170,40 Z', fill: '#fff', stroke: INK, 'stroke-width': SW }, tray);
  mk('path', { d: 'M-132,-28 L132,-28 L148,28 L-148,28 Z', fill: CREAM }, tray);
  for (let i = 0; i < 16; i++) mk('rect', { x: -120 + rnd() * 240, y: -20 + rnd() * 36, width: 11, height: 7, rx: 2, fill: HAM }, tray);
  const film = mk('path', { d: 'M-150,-40 L150,-40 L170,40 L-170,40 Z', fill: 'rgba(46,87,194,.18)', stroke: INK2, 'stroke-width': 3, 'stroke-dasharray': '10 6' }, tray);
  const clock = div('lb5 ok', '🌙 12 h', 'left:110px;top:1080px;opacity:0;font-size:54px', box);
  const tmp = div('lb5', '❄️ firme', 'left:120px;top:1200px;opacity:0', box);
  return (lt, D, t) => {
    sv.style.opacity = clamp(p(lt, 0, .25)); sv.style.transform = `translateY(${(1 - eBack(p(lt, 0, .6))) * 80}px)`;
    const f = eInOut(p(lt, D * .1, D * .15));                     // el film se posa
    film.setAttribute('transform', `translate(0,${(1 - f) * -120})`); film.setAttribute('opacity', clamp(p(lt, D * .08, .3)));
    const open = eInOut(p(lt, D * .2, .5)) * (1 - eInOut(p(lt, D * .52, .5)));   // la puerta se abre y se cierra
    door.setAttribute('transform', `translate(420,0) scale(${1 - .92 * open},1) translate(-420,0)`);
    const mv = eInOut(p(lt, D * .3, D * .18));                    // la bandeja entra en la balda
    tray.setAttribute('transform', `translate(${lerp(220, 620, mv)},${lerp(360, 340, mv)}) scale(${lerp(1, .95, mv)})`);
    tray.setAttribute('opacity', 1);
    pop(clock, lt, D * .6, { scale: .6 }); pop(tmp, lt, D * .75, { scale: .6 });
  };
};

// ---------- error 2: una capa (huecos) vs. dos capas ----------
ILL.capas = (box, o) => {
  const sv = svgAt(box, '0 0 900 600', 'left:90px;top:730px;width:900px;height:600px');
  const a = mk('g', {}, sv), b = mk('g', {}, sv);
  const la = div('lb5 ko', '1 capa: huecos', 'left:150px;top:1060px;opacity:0;font-size:36px', box);
  const lb = div('lb5 ok', '2 capas: sellada', 'left:590px;top:1060px;opacity:0;font-size:36px', box);
  const zoom = mk('g', {}, sv);
  return (lt, D, t) => {
    sv.style.opacity = clamp(p(lt, 0, .25));
    const k1 = eInOut(p(lt, D * .15, D * .25)), k2 = eInOut(p(lt, D * .45, D * .3));
    // izquierda: masa → huevo → pan con huecos
    croq(a, 300, 70, { fill: hexMix('#FFF1CF', '#E9B66A', k1), holes: k1 > .5 ? 1 : 0, crumbs: k1 * .7, seed: 4 });
    a.setAttribute('transform', `translate(230,${190 + Math.sin(t * 2) * 4})`);
    // derecha: igual + segunda capa que tapa los huecos
    croq(b, 300, 74, { fill: hexMix(hexMix('#FFF1CF', '#E9B66A', k1), '#E39A3A', k2), holes: k1 > .5 ? 1 - k2 : 0, crumbs: k1 * .7 + k2 * .8, seed: 4 });
    b.setAttribute('transform', `translate(670,${190 + Math.sin(t * 2 + 1) * 4})`);
    pop(la, lt, D * .4, { scale: .6 }); pop(lb, lt, D * .7, { scale: .6 });
    // en la sartén: la de una capa suelta bechamel
    const z = p(lt, D * .78, .6);
    zoom.innerHTML = '';
    if (z > 0) { const g = mk('g', { transform: `translate(230,470) scale(.75)`, opacity: eOut(z) }, zoom); croq(g, 300, 70, { fill: '#C97A2A', holes: 1, burst: eOut(z), seed: 4 }) ;
      const g2 = mk('g', { transform: `translate(670,470) scale(.75)`, opacity: eOut(z) }, zoom); croq(g2, 300, 74, { fill: '#C97A2A', crumbs: 1.4, seed: 5 }) }
  };
};

// ---------- error 3: sartén, termómetro y pocas a la vez ----------
ILL.fritura = (box, o) => {
  const id = ++uid;
  const sv = svgAt(box, '0 0 900 620', 'left:90px;top:720px;width:900px;height:620px');
  sv.innerHTML = `<ellipse cx="400" cy="590" rx="360" ry="20" fill="rgba(27,58,140,.15)"/>
    <path d="M70,150 L70,490 Q70,560 140,560 L660,560 Q730,560 730,490 L730,150" fill="#fff" stroke="${INK}" stroke-width="${SW * 2}"/>
    <rect x="80" y="240" width="640" height="312" rx="40" fill="#F6C760" stroke="${INK}" stroke-width="3"/>
    <path class="surf" fill="#FBDD8F"/><g class="cq"></g><g class="bb"></g>
    <rect x="-90" y="160" width="160" height="40" rx="20" fill="${INK}"/>
    <g class="th"><rect x="800" y="250" width="44" height="300" rx="22" fill="#fff" stroke="${INK}" stroke-width="${SW}"/><circle cx="822" cy="560" r="36" fill="#C8321E" stroke="${INK}" stroke-width="${SW}"/>
      <rect class="hg" x="812" y="300" width="20" height="250" rx="10" fill="#C8321E"/><text class="tv" x="822" y="225" text-anchor="middle" font-family="Inter" font-weight="800" font-size="44" fill="${INK}">20°</text></g>`;
  const q = s => sv.querySelector(s);
  const cq = [0, 1, 2].map(i => ({ g: mk('g', {}, q('.cq')), x: 220 + i * 180, y: 420 + (i % 2) * 40 }));
  const bub = [...Array(30)].map(() => ({ c: mk('circle', { fill: '#fff', stroke: INK2, 'stroke-width': 2 }, q('.bb')), i: Math.floor(rnd() * 3), dx: rnd() * 160 - 80, ph: rnd(), sp: .8 + rnd() * .8 }));
  const max = div('lb5 ok', 'máx. 3–4 a la vez', 'left:120px;top:780px;opacity:0;font-size:36px', box);
  const bad = div('lb5 ko', '✗ aceite frío = revientan', 'left:220px;top:1330px;opacity:0;font-size:36px', box);
  return (lt, D, t) => {
    sv.style.opacity = clamp(p(lt, 0, .25)); sv.style.transform = `translateY(${(1 - eBack(p(lt, 0, .6))) * 80}px)`;
    let d = 'M80,246'; for (let x = 80; x <= 720; x += 20) d += ` L${x},${240 + Math.sin(x / 30 + t * 4) * 5}`; d += ' L720,262 L80,262 Z'; q('.surf').setAttribute('d', d);
    const tk = eInOut(p(lt, .3, D * .3)), temp = Math.round(lerp(20, 180, tk));
    q('.hg').setAttribute('y', lerp(520, 270, tk)); q('.hg').setAttribute('height', lerp(30, 280, tk)); q('.tv').textContent = temp + '°';
    cq.forEach((c, i) => {
      const at = D * .3 + i * .35, k = p(lt, at, .5);
      if (lt < at) { c.g.setAttribute('opacity', 0); return }
      const br = eInOut(p(lt, at + .4, D * .35));
      croq(c.g, 160, 42, { fill: hexMix('#EBC27E', '#C9771F', br), crumbs: 1.2, seed: i + 7 });
      c.g.setAttribute('opacity', 1); c.g.setAttribute('transform', `translate(${c.x},${lerp(60, c.y, eOut(k)) + Math.sin(t * 6 + i) * 3}) rotate(${(i - 1) * 8})`);
    });
    bub.forEach(b => { const c = cq[b.i]; if (lt < D * .3 + b.i * .35 + .2) { b.c.setAttribute('r', 0); return } const ph = (t * b.sp + b.ph) % 1;
      b.c.setAttribute('cx', c.x + b.dx); b.c.setAttribute('cy', lerp(c.y - 20, 248, ph)); b.c.setAttribute('r', 3 + ph * 6); b.c.setAttribute('opacity', 1 - ph * .6) });
    pop(max, lt, D * .4, { scale: .6 }); pop(bad, lt, D * .72, { scale: .6 });
  };
};

// ---------- fuente servida ----------
ILL.fuente = (box, o) => {
  const sv = svgAt(box, '0 0 900 560', 'left:90px;top:760px;width:900px;height:560px');
  sv.innerHTML = `<ellipse cx="450" cy="320" rx="420" ry="190" fill="#fff" stroke="${INK}" stroke-width="${SW}"/>
    <ellipse cx="450" cy="320" rx="350" ry="150" fill="none" stroke="${INK2}" stroke-width="3" stroke-dasharray="16 12"/>
    <path d="M150,250 L380,190 L420,330 L200,390 Z" fill="#fff" stroke="${INK2}" stroke-width="3"/>`;
  const pos = [[310, 260, -10], [480, 230, 6], [640, 270, 12], [270, 360, 6], [450, 340, -4]];
  const gs = pos.map((q, i) => { const g = mk('g', { opacity: 0 }, sv); croq(g, 180, 46, { seed: 20 + i }); return { g, q, i } });
  const cut = mk('g', { opacity: 0 }, sv);
  return (lt, D, t) => {
    sv.style.opacity = clamp(p(lt, 0, .25));
    gs.forEach(({ g, q, i }) => { const k = eBack(p(lt, .2 + i * .12, .45)); g.setAttribute('opacity', clamp(k * 2)); g.setAttribute('transform', `translate(${q[0]},${q[1] - (1 - k) * 80}) rotate(${q[2]})`) });
    const k = eBack(p(lt, D * .45, .5)); croqCut(cut, 180, 46, 30 * eInOut(p(lt, D * .5, .6)) + 4, 9);
    cut.setAttribute('opacity', clamp(k * 2)); cut.setAttribute('transform', `translate(660,${380 - (1 - k) * 80})`);
  };
};
