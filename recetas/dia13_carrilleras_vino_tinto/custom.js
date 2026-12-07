// Día 13 · Carrilleras al vino tinto — ilustraciones, escenas y fondo propios.
// Se ejecuta dentro de engine.html con acceso a sus helpers (mk, div, pop, p, lerp, eBack, eOut, eInOut, rnd, hexMix, steamD, md, chipHTML, ILL, SCENES…)

// ---- fondo: burbujas de vino que suben despacio ----
const DECO = document.getElementById('deco');
const burbs = [...Array(24)].map(() => { const s = 14 + rnd() * 46; return { d: div('burb', null, `width:${s}px;height:${s}px`, DECO), x: rnd() * 1080, y: rnd() * 1920, v: 30 + rnd() * 60, ph: rnd() * 6.28 } });
window.ON_RENDER = t => {
  for (const b of burbs) {
    const y = ((b.y - t * b.v) % 2000 + 2000) % 2000 - 60;
    b.d.style.transform = `translate(${b.x + Math.sin(t * .9 + b.ph) * 30}px,${y}px)`;
    b.d.style.opacity = (.25 + .3 * Math.abs(Math.sin(t * 1.3 + b.ph))) * Math.min(1, y / 500);
  }
};

// ---- escenas propias ----
SCENES.gancho = ({ s, add }) => {
  add(s.badge, 'dia', '', { instant: true });
  add(md(s.title), 'c title hk', 'top:310px;padding:0 40px', { instant: true });
  add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1505px', { instant: true });
};
SCENES.cierre = ({ s, add, anims }) => {
  add(md(s.title), 'c title', 'top:270px;padding:0 50px;font-size:108px', { at: .05, dy: 60 });
  const cw = add('', 'chips', 'left:50px;right:50px;top:530px', { at: 0, raw: true });
  const ch = div('chip cta', chipHTML(s.chip), null, cw); anims.push([ch, { at: .3, scale: .6, dy: 20 }]);
  add(md(s.sub), 'c sub', 'top:650px;padding:0 70px', { at: .5 });
};

// ---- carrilleras ----
const CH = {
  raw: { a: '#eaa39c', b: '#b6525e', e: '#8a3742', hi: '#fff1ee' },
  sear: { a: '#c27a3c', b: '#6f3614', e: '#45200c', hi: '#f6c98a' },
  done: { a: '#9a4524', b: '#43150c', e: '#280b07', hi: '#ffd2a0' },
  dry: { a: '#75594a', b: '#3f2d25', e: '#231812', hi: '#9c8272' }
};
const LIQ = { wine: ['#8a1a3f', '#5a0d27'], stew: ['#6e2414', '#3c110a'], caldo: ['#c98a2e', '#9a6418'] };
const BLOB = 'M-88,4 C-92,-34 -44,-54 4,-50 C52,-48 92,-30 88,8 C84,40 40,54 -6,52 C-50,50 -84,36 -88,4Z';
const SPOTS = [[300, 208, -8, 1], [478, 188, 6, .96], [618, 232, -14, .94], [366, 282, 10, 1.04], [548, 290, -4, 1.08]];
function cheekSVG(id, st, i) {
  const P = CH[st]; let h = `<path d="${BLOB}" fill="url(#ck${id}${st})" stroke="${P.e}" stroke-width="6" stroke-linejoin="round"/>`;
  h += `<path d="M-60,-8 q40,-22 110,-8" fill="none" stroke="${P.e}" stroke-width="4" opacity=".35" stroke-linecap="round"/><path d="M-50,22 q50,14 104,-4" fill="none" stroke="${P.e}" stroke-width="4" opacity=".3" stroke-linecap="round"/>`;
  h += `<ellipse cx="-22" cy="-28" rx="40" ry="9" fill="${P.hi}" opacity="${st === 'done' ? .75 : .5}" transform="rotate(-8)"/>`;
  if (st === 'done') h += `<ellipse cx="38" cy="-14" rx="16" ry="5" fill="${P.hi}" opacity=".6"/><ellipse cx="-50" cy="6" rx="9" ry="4" fill="${P.hi}" opacity=".5"/>`;
  if (st === 'raw') { h += `<path d="M-70,-4 q60,-30 140,-6" fill="none" stroke="#fbe6e0" stroke-width="7" opacity=".7" stroke-linecap="round"/>`; }
  if (st === 'dry') for (let k = 0; k < 4; k++) h += `<path d="M${-56 + k * 36},${-30 + (k * 13) % 16} l10,22 l-12,18 l12,20" fill="none" stroke="#140c08" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" opacity=".85"/>`;
  return h;
}

// ---- CAZUELA DE BARRO: dorar, verduras, vino, caldo, tapa, fuego, reloj, cuchara ----
ILL.cazuela = (box, o) => {
  const id = ++uid, T = o.top || 820, Wd = o.w || 900, L = o.left ?? 90, ins = !!o.instant;
  const sts = ['raw', 'sear', 'done', 'dry'];
  box.innerHTML = `<svg viewBox="0 0 900 600" style="position:absolute;left:${L}px;top:${T}px;width:${Wd}px;height:${Wd * 2 / 3}px;overflow:visible">
  <defs>
  <linearGradient id="bo${id}" x1="0" x2="1"><stop offset="0" stop-color="#8e3b1a"/><stop offset=".35" stop-color="#cf6f3c"/><stop offset="1" stop-color="#7a2f14"/></linearGradient>
  <linearGradient id="li${id}" x1="0" x2="1"><stop offset="0" stop-color="#9c4520"/><stop offset=".4" stop-color="#dd8450"/><stop offset="1" stop-color="#8a391a"/></linearGradient>
  <radialGradient id="in${id}" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#6e2f17"/><stop offset="1" stop-color="#3a160a"/></radialGradient>
  ${sts.map(s => `<radialGradient id="ck${id}${s}" cx=".38" cy=".28" r=".85"><stop offset="0" stop-color="${CH[s].a}"/><stop offset="1" stop-color="${CH[s].b}"/></radialGradient>`).join('')}
  <radialGradient id="lq${id}" cx=".45" cy=".35" r=".75"><stop class="l0" offset="0"/><stop class="l1" offset="1"/></radialGradient>
  <linearGradient id="mt${id}" x1="0" x2="1"><stop offset="0" stop-color="#aab2ba"/><stop offset=".5" stop-color="#f4f7f9"/><stop offset="1" stop-color="#9aa3ab"/></linearGradient>
  <clipPath id="cl${id}"><ellipse cx="450" cy="236" rx="352" ry="104"/></clipPath>
  <clipPath id="hl${id}"><rect x="-10" y="-80" width="120" height="160"/></clipPath>
  <clipPath id="hr${id}"><rect x="-120" y="-80" width="112" height="160"/></clipPath>
  </defs>
  <g class="steam" fill="none" stroke="#fff" stroke-linecap="round" stroke-width="18"></g>
  <g class="pot">
    <ellipse cx="450" cy="566" rx="330" ry="26" fill="rgba(0,0,0,.4)"/>
    <rect x="230" y="552" width="440" height="20" rx="10" fill="#1a1012"/>
    <g class="fl"></g>
    <ellipse cx="50" cy="238" rx="50" ry="27" fill="#7a2f14" stroke="#4f1c0b" stroke-width="6"/><ellipse cx="850" cy="238" rx="50" ry="27" fill="#7a2f14" stroke="#4f1c0b" stroke-width="6"/>
    <path d="M60,230 C68,392 176,470 300,478 L600,478 C724,470 832,392 840,230Z" fill="url(#bo${id})" stroke="#4f1c0b" stroke-width="7"/>
    <path d="M130,380 C210,452 330,462 450,462 C570,462 690,452 770,380" fill="none" stroke="#4f1c0b" stroke-width="5" opacity=".35"/>
    <ellipse cx="450" cy="230" rx="390" ry="125" fill="#d87a46" stroke="#4f1c0b" stroke-width="7"/>
    <ellipse cx="450" cy="236" rx="352" ry="104" fill="url(#in${id})"/>
    <g clip-path="url(#cl${id})">
      <ellipse class="oil" cx="450" cy="262" rx="270" ry="66" fill="#e2a23c" opacity="0"/>
      <ellipse class="liq" cx="450" cy="236" rx="352" ry="104" fill="url(#lq${id})"/>
      <ellipse class="lhi" cx="330" cy="190" rx="150" ry="20" fill="#fff" opacity=".12"/>
      <g class="veg"></g><g class="bub"></g><g class="chk"></g><g class="bub2"></g><g class="salt"></g>
    </g>
    <path class="strm" fill="none" stroke-linecap="round" stroke-width="34" opacity="0"/>
    <g class="ves" opacity="0"></g>
    <g class="lid" opacity="0">
      <ellipse cx="450" cy="226" rx="376" ry="116" fill="#b85a2c" stroke="#4f1c0b" stroke-width="7"/>
      <path d="M96,212 C150,92 750,92 804,212 C720,262 180,262 96,212Z" fill="url(#li${id})" stroke="#4f1c0b" stroke-width="6"/>
      <path d="M190,170 C300,118 600,118 710,170" fill="none" stroke="#f3b184" stroke-width="8" opacity=".5" stroke-linecap="round"/>
      <ellipse cx="450" cy="112" rx="52" ry="24" fill="#8a391a" stroke="#4f1c0b" stroke-width="6"/><ellipse cx="450" cy="100" rx="60" ry="26" fill="#cf6f3c" stroke="#4f1c0b" stroke-width="6"/>
    </g>
    <g class="sp" opacity="0"></g>
    <g class="cross" opacity="0"><path d="M300,120 L600,360 M600,120 L300,360" stroke="#ff5a47" stroke-width="44" stroke-linecap="round"/></g>
    <g class="tim" opacity="0"><circle r="96" fill="rgba(20,4,11,.9)" stroke="rgba(251,235,221,.3)" stroke-width="10"/><circle class="arc" r="96" fill="none" stroke="#F6B94B" stroke-width="10" stroke-dasharray="603" stroke-dashoffset="603" transform="rotate(-90)" stroke-linecap="round"/><text y="22" text-anchor="middle" font-family="Inter" font-weight="800" font-size="62" fill="#FBEBDD">0</text></g>
  </g></svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s), pot = q('.pot');
  // llamas
  const flames = [...Array(9)].map((_, i) => ({ a: mk('path', { fill: '#ff8a1e' }, q('.fl')), b: mk('path', { fill: '#ffe07a' }, q('.fl')), x: 270 + i * 45, ph: rnd() * 6.28 }));
  // vapor
  const st = [...Array(4)].map(() => mk('path', {}, q('.steam')));
  // verduras
  const vegs = [...Array(26)].map((_, i) => { const a = rnd() * 6.28, r = Math.sqrt(rnd()), x = 450 + Math.cos(a) * r * 285, y = 246 + Math.sin(a) * r * 72, k = i % 3;
    const g = mk('g', { transform: `translate(${x},${y}) rotate(${rnd() * 180})`, opacity: 0 }, q('.veg'));
    if (k === 0) { mk('ellipse', { rx: 17, ry: 12, fill: '#f08a24', stroke: '#b55d0e', 'stroke-width': 3 }, g); mk('ellipse', { rx: 7, ry: 5, fill: '#f7ae5a' }, g) }
    else if (k === 1) mk('path', { d: 'M-22,0 q22,-18 44,0', fill: 'none', stroke: '#f6ead2', 'stroke-width': 9, 'stroke-linecap': 'round' }, g);
    else mk('ellipse', { rx: 11, ry: 8, fill: '#f3e3b4', stroke: '#c9b071', 'stroke-width': 3 }, g);
    return { g, d: rnd() } });
  const vdrop = o.veg === 'drop' ? ['🧅', '🥕', '🧄'].map((e, i) => ({ d: div('a emo', e, 'font-size:130px;opacity:0', box), x: L + (280 + i * 170) * Wd / 900 })) : [];
  // carrilleras: dos capas (estado inicial y final) para fundir
  const showCh = o.cheeks !== false, s0 = o.state || 'done', s1 = o.stateTo;
  const cheeks = showCh ? SPOTS.map((sp, i) => { const g = mk('g', {}, q('.chk'));
    mk('ellipse', { cx: sp[0] + 6, cy: sp[1] + 34, rx: 92 * sp[3], ry: 30, fill: '#1a0705', opacity: .45 }, g);
    const inner = mk('g', {}, g); const A = mk('g', {}, inner); A.innerHTML = cheekSVG(id, s0, i);
    let B = null; if (s1) { B = mk('g', { opacity: 0 }, inner); B.innerHTML = cheekSVG(id, s1, i) }
    return { g, inner, A, B, sp } }) : [];
  // burbujas
  const mkB = par => [...Array(9)].map(() => { const a = rnd() * 6.28, r = .25 + .75 * Math.sqrt(rnd()); return { c: mk('circle', { fill: 'rgba(255,220,190,.18)', stroke: 'rgba(255,225,200,.75)', 'stroke-width': 4 }, par), x: 450 + Math.cos(a) * r * 300, y: 240 + Math.sin(a) * r * 78, ph: rnd(), sp: .7 + rnd() * .8 } });
  const bubs = [...mkB(q('.bub')), ...mkB(q('.bub2'))];
  // sal
  const salt = o.salt ? [...Array(46)].map(() => { const sp = SPOTS[Math.floor(rnd() * 5)]; return { c: mk('circle', { r: 3.2, fill: '#fff' }, q('.salt')), x: sp[0] + (rnd() - .5) * 130, y: sp[1] + (rnd() - .5) * 60, d: rnd() } }) : [];
  // cuchara que parte una carrillera (gancho y cierre)
  let spoon = null;
  if (o.spoon && showCh) {
    const c = cheeks[4], [cx, cy, rot, sc] = c.sp; c.inner.remove();
    const base = mk('g', { transform: `translate(${cx},${cy}) rotate(${rot}) scale(${sc})` }, c.g);
    const lft = mk('g', { 'clip-path': `url(#hr${id})` }, base); lft.innerHTML = cheekSVG(id, 'done', 4);
    // interior de la carne que se abre
    const cut = mk('g', {}, base); cut.innerHTML = `<path d="M-8,-50 q-14,24 0,50 q14,26 -2,52" fill="none" stroke="#c98a5e" stroke-width="12" stroke-linecap="round"/>`;
    const sg = q('.sp'); sg.setAttribute('opacity', 1);
    const strands = [...Array(6)].map((_, i) => mk('path', { fill: 'none', stroke: i % 2 ? '#b0683c' : '#e0a676', 'stroke-linecap': 'round' }, sg));
    const drips = [...Array(5)].map((_, i) => mk('ellipse', { rx: 7, ry: 11, fill: '#5a1c12' }, sg));
    const mov = mk('g', {}, sg);
    mov.innerHTML = `<path d="M70,30 L470,-330" stroke="url(#mt${id})" stroke-width="26" stroke-linecap="round"/><ellipse cx="40" cy="34" rx="98" ry="46" fill="url(#mt${id})" stroke="#7d868e" stroke-width="5" transform="rotate(-12 40 34)"/>
      <g transform="rotate(${rot}) scale(${sc})"><g clip-path="url(#hl${id})">${cheekSVG(id, 'done', 4)}</g><path d="M-6,-50 q-14,24 0,50 q14,26 -2,52" fill="none" stroke="#d79a6c" stroke-width="12" stroke-linecap="round"/></g>
      <path d="M-20,58 q40,22 110,-6" fill="none" stroke="#5a1c12" stroke-width="12" stroke-linecap="round" opacity=".9"/>`;
    spoon = { mov, strands, drips, cx, cy };
  }
  // lluvia de estrellas y luna → sol (víspera)
  let night = null;
  if (o.night) {
    const cxp = L + 450 * Wd / 900;
    night = { moon: div('a emo', '🌙', 'font-size:150px;opacity:0', box), sun: div('a emo', '☀️', 'font-size:170px;opacity:0', box), cxp,
      t1: div('tag13', 'hoy', `left:${cxp - 330}px;top:${T + 30}px;background:#FBEBDD;color:#35091a;opacity:0`, box), t2: div('tag13', 'mañana', `left:${cxp + 150}px;top:${T + 30}px;background:#F6B94B;color:#35091a;opacity:0`, box) };
  }
  const lid = q('.lid'), tim = q('.tim'), liq = q('.liq'), strm = q('.strm');
  // recipiente del que nace el chorro (siempre por debajo de los chips): botella para el vino, cazo para el caldo
  const ves = q('.ves');
  if (o.pour === 'wine') ves.innerHTML = `<path d="M0,-13 L74,-13 C96,-13 100,-40 124,-40 L330,-40 Q344,-40 344,-26 L344,26 Q344,40 330,40 L124,40 C100,40 96,13 74,13 L0,13Z" fill="#1f4d2e" stroke="#0e2a18" stroke-width="6" stroke-linejoin="round"/><rect x="-4" y="-17" width="20" height="34" rx="5" fill="#16351f" stroke="#0e2a18" stroke-width="4"/><rect x="170" y="-34" width="120" height="68" rx="6" fill="#FBEBDD"/><rect x="186" y="-10" width="88" height="8" rx="4" fill="#8a1a3f"/><rect x="186" y="6" width="60" height="6" rx="3" fill="#c9b9a6"/><path d="M130,-28 L320,-28" stroke="#fff" stroke-width="6" opacity=".25" stroke-linecap="round"/>`;
  else if (o.pour) ves.innerHTML = `<path d="M60,0 L360,30" stroke="url(#mt${id})" stroke-width="24" stroke-linecap="round"/><path d="M-78,-8 C-70,62 96,62 104,-8Z" fill="url(#mt${id})" stroke="#7d868e" stroke-width="5"/><ellipse cx="13" cy="-8" rx="91" ry="26" fill="#e9eef1" stroke="#7d868e" stroke-width="5"/><ellipse cx="13" cy="-6" rx="76" ry="18" fill="#d79a34"/>`;
  const l0 = q('.l0'), l1 = q('.l1');
  return (lt, D, t) => {
    const k0 = eBack(p(lt, 0, .5));
    if (ins) { svg.style.opacity = 1; svg.style.transform = `scale(${lerp(1.07, 1, eOut(p(lt, 0, 2.2)))})`; svg.style.transformOrigin = '50% 40%' }
    else { svg.style.opacity = clamp(p(lt, 0, .2)); svg.style.transform = `translateY(${(1 - k0) * 90}px)` }
    const prog = eInOut(p(lt, D * .3, D * .45));
    // tapa
    let lidK = 0; const lidAt = D * (o.lidAt ?? .4);
    if (o.lid === 'on') lidK = 1; else if (o.lid === 'drop') lidK = p(lt, lidAt, .45);
    const fl = o.flameTo != null ? lerp(o.flame ?? 0, o.flameTo, eInOut(p(lt, o.lid === 'drop' ? lidAt + .2 : D * .3, .6))) : (o.flame ?? 0);
    const boil = (o.boil ?? 0) * (o.pour ? p(lt, D * .4, .6) : 1);
    if (o.shake) pot.setAttribute('transform', `translate(${Math.sin(t * 38) * 5 * boil},${Math.cos(t * 31) * 3 * boil})`);
    // llamas
    flames.forEach((f, i) => { const edge = 1 - Math.abs(i - 4) / 7, h = fl <= 0 ? 0 : (22 + 96 * fl) * edge * (.78 + .22 * Math.sin(t * 13 + f.ph) + .1 * Math.sin(t * 23 + f.ph * 2)), w = 15 + 13 * fl, y = 556;
      const d = (hh, ww) => `M${f.x - ww},${y} C${f.x - ww},${y - hh * .55} ${f.x - 3},${y - hh * .7} ${f.x + Math.sin(t * 9 + f.ph) * 5},${y - hh} C${f.x + 3},${y - hh * .7} ${f.x + ww},${y - hh * .55} ${f.x + ww},${y}Z`;
      f.a.setAttribute('d', d(h, w)); f.b.setAttribute('d', d(h * .55, w * .55)); f.a.setAttribute('fill', fl < .3 ? '#5aa9ff' : '#ff8a1e'); f.b.setAttribute('fill', fl < .3 ? '#cfe6ff' : '#ffe07a'); f.a.setAttribute('opacity', h > 0 ? .95 : 0); f.b.setAttribute('opacity', h > 0 ? .95 : 0) });
    // líquido: color y nivel
    const none = o.liquid === 'none' || !o.liquid;
    let lev = o.level ?? 1, colK = 0;
    if (o.levelMid != null) { const a = eInOut(p(lt, D * .1, D * .28)); lev = lerp(o.level ?? 0, o.levelMid, a); colK = a; if (o.levelTo != null) lev = lerp(lev, o.levelTo, eInOut(p(lt, D * .45, D * .5))) }
    else if (o.levelTo != null) lev = lerp(o.level ?? 1, o.levelTo, eInOut(p(lt, D * .2, D * .7)));
    if (!none) { const A = LIQ[o.liquid], B = LIQ[o.liquidTo || o.liquid]; l0.setAttribute('stop-color', hexMix(A[0], B[0], colK)); l1.setAttribute('stop-color', hexMix(A[1], B[1], colK));
      const s = .58 + .42 * lev; liq.setAttribute('rx', 352 * s); liq.setAttribute('ry', 104 * s); liq.setAttribute('cy', 236 + (1 - lev) * 34); liq.setAttribute('opacity', clamp(lev * 6)); q('.lhi').setAttribute('opacity', .12 * clamp(lev * 6)) }
    else { liq.setAttribute('opacity', 0); q('.lhi').setAttribute('opacity', 0); q('.oil').setAttribute('opacity', .28 + .05 * Math.sin(t * 5)) }
    // chorro (vino o caldo)
    if (o.pour) { const a0 = D * .08, a1 = D * .4, on = lt > a0 && lt < a1, kk = p(lt, a0, .25), out = p(lt, a1 - .2, .2);
      strm.setAttribute('stroke', o.pour === 'wine' ? '#8a1a3f' : '#d79a34'); strm.setAttribute('opacity', on ? 1 : 0);
      const YS = -84, y1 = lerp(YS, 240, kk), y0 = lerp(YS, 240, out), wob = Math.sin(t * 16) * 5;
      const vin = eOut(p(lt, a0 - .3, .3)), vout = p(lt, a1, .3), tilt = eInOut(p(lt, a0 - .15, .25)) * (1 - vout);
      ves.setAttribute('opacity', clamp(p(lt, .12, .15)) * (1 - vout)); ves.setAttribute('transform', o.pour === 'wine' ? `translate(${470 + (1 - vin) * 260 + vout * 200},${YS - 8}) rotate(${lerp(-22, 4, tilt)})` : `translate(${548 + (1 - vin) * 260 + vout * 200},${YS - 14}) rotate(${lerp(6, -8, tilt)} -78 0)`);
      strm.setAttribute('d', `M${470 + wob * .3},${y0} Q${462 + wob},${(y0 + y1) / 2} ${452},${y1}`) }
    // burbujas
    bubs.forEach((b, i) => { const ph = (t * b.sp * (.5 + boil * 1.1) + b.ph) % 1, R = (6 + 26 * boil) * (.5 + .5 * b.sp / 1.5), live = !none && lev > .3 && boil > 0 && lidK < .6 ? 1 : 0;
      b.c.setAttribute('cx', 450 + (b.x - 450) * (.58 + .42 * lev)); b.c.setAttribute('cy', b.y); b.c.setAttribute('r', R * (ph < .8 ? ph / .8 : 1 + (ph - .8) * 1.5)); b.c.setAttribute('opacity', live * (ph < .8 ? .9 : (1 - ph) * 4.5) * clamp(boil * 3)) });
    // verduras
    vegs.forEach(v => { const kk = o.veg === 'drop' ? p(lt, D * .22 + v.d * D * .35, .3) : (o.veg ? 1 : 0); v.g.setAttribute('opacity', kk * (none ? 1 : .55)) });
    vdrop.forEach((v, i) => { const at = D * .12 + i * D * .13, kk = p(lt, at, .5); if (lt < at || kk >= 1) { v.d.style.opacity = 0; return }
      v.d.style.opacity = 1 - p(kk, .8, .2); v.d.style.left = (v.x - 80) + 'px'; v.d.style.top = (lerp(T - 260, T + 150 * Wd / 900, kk * kk) - 80) + 'px'; v.d.style.transform = `rotate(${(i - 1) * 30 * kk}deg) scale(${1 - kk * .35})` });
    // carrilleras
    cheeks.forEach((c, i) => { const [x, y, rot, sc] = c.sp;
      let fx = 1, lift = 0;
      if (s0 === 'raw' && s1 === 'sear') { const at = D * (.3 + i * .09), kk = p(lt, at, .45); fx = Math.cos(kk * Math.PI); lift = Math.sin(kk * Math.PI) * 70; c.A.setAttribute('opacity', kk < .5 ? 1 : 0); c.B.setAttribute('opacity', kk < .5 ? 0 : 1) }
      else if (c.B) { c.A.setAttribute('opacity', 1 - prog); c.B.setAttribute('opacity', prog) }
      const bob = Math.sin(t * 2.2 + i * 1.7) * 3 * clamp(boil * 2 + .3) * (none ? 0 : 1), inK = ins ? 1 : eBack(p(lt, .05 + i * .05, .4));
      const shr = s1 === 'dry' ? lerp(1, .82, prog) : 1;
      if (c.inner.parentNode) c.inner.setAttribute('transform', `translate(${x},${y + bob - lift - (1 - inK) * 160}) rotate(${rot}) scale(${sc * shr},${sc * shr * (Math.abs(fx) < .08 ? .08 : fx)})`);
      c.g.setAttribute('opacity', ins ? 1 : clamp(p(lt, .05 + i * .05, .2))) });
    salt.forEach(s => { const kk = p(lt, .15 + s.d * D * .16, .35); s.c.setAttribute('cx', s.x); s.c.setAttribute('cy', lerp(s.y - 240, s.y, kk * kk)); s.c.setAttribute('opacity', kk <= 0 ? 0 : (1 - p(lt, D * .3, .2))) });
    // tapa
    if (o.lid) { const e = eBack(lidK); lid.setAttribute('opacity', clamp(lidK * 3)); lid.setAttribute('transform', `translate(0,${(1 - e) * -420}) rotate(${(1 - e) * -10} 450 220)`) }
    // vapor
    st.forEach((pp, i) => { const sx = lidK > .6 ? 760 + i * 6 : 250 + i * 135, sy = lidK > .6 ? 190 : 150; pp.setAttribute('d', steamD(sx, sy, i, t * 1.3, lidK > .6 ? 170 : 260)); pp.setAttribute('opacity', (.1 + .06 * Math.sin(t * 2 + i)) * (o.steam ?? 0) * (ins ? 1 : clamp(p(lt, .2, .6))) * (lidK > .6 && i > 1 ? 0 : 1)) });
    // cruz
    if (o.cross) { const kk = p(lt, D * .55, .3); q('.cross').setAttribute('opacity', clamp(kk * 2)); q('.cross').setAttribute('transform', `translate(450,240) scale(${lerp(1.6, 1, eOut(kk))}) translate(-450,-240)`) }
    // reloj
    if (o.timer) { const a = lidAt + .35, kb = eBack(p(lt, a, .4)), kk = eInOut(p(lt, a + .15, Math.max(.6, D - a - .7))); tim.setAttribute('opacity', clamp(p(lt, a, .2))); tim.setAttribute('transform', `translate(760,20) scale(${lerp(.5, 1, kb)})`);
      tim.querySelector('.arc').setAttribute('stroke-dashoffset', 603 * (1 - kk)); const v = kk * o.timer.to;
      tim.querySelector('text').textContent = kk >= 1 ? o.timer.to + ' ' + o.timer.unit : Math.floor(v) + ':' + String(Math.floor((v % 1) * 60)).padStart(2, '0') }
    // cuchara
    if (spoon) { const k = ins ? .25 + .75 * eInOut(p(lt, 0, 1.4)) : eInOut(p(lt, .3, 1.4)), w = Math.sin(t * 3) * 5 * k;
      const dx = 70 * k, dy = -150 * k + w, X = spoon.cx + dx, Y = spoon.cy + dy;
      spoon.mov.setAttribute('transform', `translate(${X},${Y}) rotate(${-8 * k})`);
      spoon.strands.forEach((s, j) => { const y0 = spoon.cy - 36 + j * 15, snap = j % 3 === 1 ? 0 : p(k, .6 + j * .06, .2);
        s.setAttribute('d', `M${spoon.cx - 10},${y0} Q${(spoon.cx + X) / 2 - 20},${(y0 + Y) / 2 + 40 * k + j * 4} ${X - 8},${Y - 36 + j * 15}`); s.setAttribute('stroke-width', lerp(13, 4, k)); s.setAttribute('opacity', k < .04 ? 0 : 1 - snap) });
      spoon.drips.forEach((d, j) => { const ph = (t * 1.05 + j * .23) % 1; d.setAttribute('cx', X - 30 + j * 30); d.setAttribute('cy', Y + 62 + ph * ph * 150 * k); d.setAttribute('opacity', (1 - ph) * clamp(k * 2 - .3)) }) }
    // víspera: la luna cruza y sale el sol
    if (night) { const n = night, k1 = p(lt, .15, D * .5), k2 = p(lt, D * .52, .6), yb = T - 30;
      n.moon.style.left = (n.cxp - 75 + lerp(-330, 60, eInOut(k1))) + 'px'; n.moon.style.top = (yb - Math.sin(k1 * Math.PI) * 70 - 60) + 'px'; n.moon.style.opacity = clamp(k1 * 6) * (1 - p(lt, D * .5, .3));
      n.sun.style.left = (n.cxp + 150) + 'px'; n.sun.style.top = (yb - 150) + 'px'; n.sun.style.opacity = clamp(k2 * 2); n.sun.style.transform = `scale(${lerp(.4, 1, eBack(k2))}) rotate(${t * 20}deg)`;
      pop(n.t1, lt, .2, { scale: .6, dy: 20 }); n.t1.style.opacity = clamp(p(lt, .2, .2)) * (1 - .7 * clamp(k2 * 2));
      pop(n.t2, lt, D * .52 + .1, { scale: .6, dy: 20 }) }
  };
};

// ---- PLATO: puré, carrilleras y la salsa triturada cayendo por encima ----
ILL.plato = (box, o) => {
  const id = ++uid, T = o.top || 780;
  box.innerHTML = `<svg viewBox="0 0 900 600" style="position:absolute;left:90px;top:${T}px;width:900px;height:600px;overflow:visible">
  <defs>${['done'].map(s => `<radialGradient id="ck${id}${s}" cx=".38" cy=".28" r=".85"><stop offset="0" stop-color="${CH[s].a}"/><stop offset="1" stop-color="${CH[s].b}"/></radialGradient>`).join('')}
  <radialGradient id="pl${id}" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#ded5c8"/></radialGradient>
  <radialGradient id="sa${id}" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#8a3018"/><stop offset="1" stop-color="#4a150b"/></radialGradient>
  <linearGradient id="mt${id}" x1="0" x2="1"><stop offset="0" stop-color="#aab2ba"/><stop offset=".5" stop-color="#f4f7f9"/><stop offset="1" stop-color="#9aa3ab"/></linearGradient></defs>
  <g class="steam" fill="none" stroke="#fff" stroke-linecap="round" stroke-width="18"></g>
  <ellipse cx="450" cy="520" rx="400" ry="40" fill="rgba(0,0,0,.4)"/>
  <ellipse cx="450" cy="400" rx="430" ry="160" fill="url(#pl${id})" stroke="#b9ad9c" stroke-width="6"/>
  <ellipse cx="450" cy="408" rx="320" ry="112" fill="#f1ebe1" stroke="#d9cfc0" stroke-width="5"/>
  <ellipse class="pool" cx="450" cy="420" rx="0" ry="0" fill="url(#sa${id})"/>
  <path d="M250,400 C240,330 340,300 450,300 C560,300 660,330 650,400 C640,450 540,470 450,470 C360,470 260,450 250,400Z" fill="#f3dfa6" stroke="#cfb46c" stroke-width="6"/>
  <path d="M300,380 q70,-50 150,-30 t150,20" fill="none" stroke="#fff3cf" stroke-width="12" stroke-linecap="round" opacity=".8"/>
  <g class="chk"></g>
  <g class="glz" fill="none" stroke="url(#sa${id})" stroke-linecap="round"></g>
  <path class="strm" fill="none" stroke="#6e2414" stroke-width="30" stroke-linecap="round" opacity="0"/>
  <g class="ladle"><path d="M40,10 L360,-300" stroke="url(#mt${id})" stroke-width="26" stroke-linecap="round"/><ellipse cx="0" cy="0" rx="110" ry="54" fill="url(#mt${id})" stroke="#7d868e" stroke-width="5"/><ellipse cx="0" cy="-4" rx="88" ry="38" fill="#5a1c12"/></g></svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s);
  [[370, 318, -8, 1.15], [540, 336, 8, 1.1]].forEach(([x, y, r, s]) => { const g = mk('g', { transform: `translate(${x},${y}) rotate(${r}) scale(${s})` }, q('.chk')); g.innerHTML = cheekSVG(id, 'done', 0) });
  const glz = [[300, 300, 'q-10,60 -20,110'], [400, 268, 'q6,70 -4,150'], [470, 300, 'q10,60 0,140'], [570, 286, 'q-6,70 10,150'], [630, 330, 'q14,40 20,90']].map(([x, y, d]) => mk('path', { d: `M${x},${y} ${d}`, 'stroke-width': 26, 'stroke-dasharray': 200, 'stroke-dashoffset': 200 }, q('.glz')));
  const cap = mk('path', { d: 'M290,300 C330,240 600,240 640,318 C600,300 340,290 290,300Z', fill: `url(#sa${id})`, opacity: 0 }, q('.glz'));
  const st = [...Array(3)].map(() => mk('path', {}, q('.steam')));
  return (lt, D, t) => {
    svg.style.opacity = clamp(p(lt, 0, .2)); svg.style.transform = `translateY(${(1 - eBack(p(lt, 0, .5))) * 90}px)`;
    const a0 = D * .18, tip = eInOut(p(lt, a0 - .1, .35)), k = eInOut(p(lt, a0 + .15, D * .5)), out = p(lt, a0 + .2 + D * .5, .25);
    q('.ladle').setAttribute('transform', `translate(${lerp(640, 500, eOut(p(lt, 0, .5)))},${lerp(40, 90, tip) + Math.sin(t * 3) * 4}) rotate(${-24 * tip})`);
    const strm = q('.strm'); strm.setAttribute('opacity', lt > a0 + .1 && out < 1 ? 1 : 0);
    const y1 = lerp(120, 290, p(lt, a0 + .1, .15)), y0 = lerp(120, 290, out);
    strm.setAttribute('d', `M${428 + Math.sin(t * 15) * 3},${y0} L${440},${y1}`);
    cap.setAttribute('opacity', clamp(k * 3));
    glz.forEach((g, i) => g.setAttribute('stroke-dashoffset', 200 * (1 - p(k, .1 + i * .08, .5))));
    q('.pool').setAttribute('rx', 300 * k); q('.pool').setAttribute('ry', 96 * k);
    st.forEach((pp, i) => { pp.setAttribute('d', steamD(240 + i * 90, 250, i, t * 1.3, 240)); pp.setAttribute('opacity', (.1 + .05 * Math.sin(t * 2 + i)) * clamp(p(lt, .3, .6))) });
  };
};
