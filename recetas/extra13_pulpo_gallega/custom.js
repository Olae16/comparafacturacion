// Extra 13 · Pulpo a la gallega tierno — ilustraciones y fondo propios.
// Mismo formato que los días 7–10: escenas estándar del motor (hook, ingredients, step, timeline, outro).
// Regla de esta pieza: ninguna animación (vapor, burbujas, pimentón, aceite, tijeras) pasa por encima de un texto:
// todo nace y muere dentro de la caja de la ilustración, por debajo de títulos y chips.
// Se ejecuta dentro de engine.html con acceso a sus helpers (mk, div, pop, p, lerp, eBack, eOut, eInOut, rnd, hexMix, steamD…)

const INK = '#16324A', RED = '#C8321E', CREMA = '#FFFDF8';
const P_RAW = '#8f6283', P_RAW_D = '#5e3a55', P_ICE = '#8fb0c8', P_ICE_D = '#5b7f9b', P_COC = '#a8355f', P_COC_D = '#6d1f3d', CARNE = '#fff3ee';

// ---- fondo: manchas suaves de pimentón, mar y aceite ----
const DECO = document.getElementById('deco');
const manchas = [...Array(9)].map((_, i) => { const s = 240 + rnd() * 260, c = ['#C8321E', '#1f6f8b', '#e8b830'][i % 3];
  return { d: div('manchaPG', null, `width:${s}px;height:${s}px;background:${c}`, DECO), x: rnd() * 1080, y: rnd() * 1920, s, ph: rnd() * 6.28 } });
window.ON_RENDER = t => { for (const l of manchas) {
  l.d.style.transform = `translate(${l.x - l.s / 2 + Math.sin(t * .25 + l.ph) * 40}px,${l.y - l.s / 2 + Math.cos(t * .2 + l.ph) * 30}px)`;
  l.d.style.opacity = .075 + .03 * Math.sin(t * .8 + l.ph) } };

const tagPG = (box, emo, txt, style) => div('tagpg', `<span class="emo">${emo}</span>${txt}`, style, box);
const P2 = a => a.map(q => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join(' L');

// ---- PULPO: cabeza + 8 patas que se afinan, con ventosas. fan = apertura (0.45 colgando, 1.35 sentado); curl = cuánto se rizan ----
function pulpo(parent, o = {}) {
  const g = mk('g', {}, parent), sc = o.s || 1, fan = o.fan ?? .45, LEN = o.len || 250;
  const legs = [0, 7, 1, 6, 2, 5, 3, 4].map(i => ({ i, u: (i - 3.5) / 3.5,
    body: mk('path', { 'stroke-width': 4, 'stroke-linejoin': 'round' }, g),
    dots: mk('path', { fill: 'none', stroke: '#f7d3df', 'stroke-linecap': 'round', 'stroke-dasharray': '0.1 ' + (20 * sc).toFixed(1), 'stroke-width': 7 * sc }, g) }));
  const head = mk('ellipse', { cx: 0, cy: 0, rx: 78 * sc, ry: 92 * sc, 'stroke-width': 5 }, g);
  mk('ellipse', { cx: -30 * sc, cy: -40 * sc, rx: 14 * sc, ry: 26 * sc, fill: '#fff', opacity: .25, transform: 'rotate(-18)' }, g);
  const eyes = mk('g', {}, g);
  [-1, 1].forEach(s => { mk('circle', { cx: s * 30 * sc, cy: 40 * sc, r: 15 * sc, fill: '#fff', stroke: INK, 'stroke-width': 3 }, eyes); mk('circle', { cx: s * 30 * sc + 2, cy: 43 * sc, r: 7 * sc, fill: INK }, eyes) });
  return (x, y, curl, t, col = P_COC, dark = P_COC_D, rot = 0) => {
    g.setAttribute('transform', `translate(${x},${y}) rotate(${rot})`);
    head.setAttribute('fill', col); head.setAttribute('stroke', dark);
    legs.forEach(L => {
      const sg = L.u < 0 ? -1 : 1, Lg = LEN * sc * (1 - .12 * Math.abs(L.u)), N = 22; let px = L.u * 50 * sc, py = 62 * sc; const C = [], A = [], B = [];
      for (let k = 0; k <= N; k++) { const s = k / N, a = L.u * fan + sg * (curl * 4.6 * Math.pow(s, 2.1) + .16 * Math.sin(t * 1.6 + L.i * 1.3) * s), dx = Math.sin(a), dy = Math.cos(a);
        if (k) { px += dx * Lg / N; py += dy * Lg / N } const w = lerp(21, 4, Math.pow(s, .8)) * sc;
        C.push([px, py]); A.push([px + dy * w, py - dx * w]); B.push([px - dy * w, py + dx * w]) }
      L.body.setAttribute('d', 'M' + P2(A) + ' L' + P2(B.reverse()) + 'Z'); L.body.setAttribute('fill', col); L.body.setAttribute('stroke', dark);
      L.dots.setAttribute('d', 'M' + P2(C));
    });
  };
}

// ---- reloj con la cifra en Inter 800 ----
function dial(g, x, y, big, small) {
  const G = mk('g', {}, g);
  mk('circle', { r: 96, fill: CREMA, stroke: INK, 'stroke-width': 7 }, G);
  mk('circle', { r: 78, fill: 'none', stroke: 'rgba(22,50,74,.12)', 'stroke-width': 12 }, G);
  const arc = mk('circle', { r: 78, fill: 'none', stroke: RED, 'stroke-width': 12, 'stroke-linecap': 'round', transform: 'rotate(-90)' }, G);
  const tb = mk('text', { y: small ? 6 : 20, 'text-anchor': 'middle', style: `font:800 ${big.length > 3 ? 48 : 62}px Inter;fill:${INK};letter-spacing:-1px` }, G); tb.textContent = big;
  if (small) { const ts = mk('text', { y: 44, 'text-anchor': 'middle', style: `font:800 27px Inter;fill:${RED}` }, G); ts.textContent = small }
  return (k, sc) => { arc.setAttribute('stroke-dasharray', `${(490 * clamp(k)).toFixed(1)} 490`); G.setAttribute('transform', `translate(${x},${y}) scale(${sc})`); G.setAttribute('opacity', clamp(sc * 2)) };
}
const okSVG = `<g class="ok" opacity="0"><circle r="62" fill="#2f9a55" stroke="${CREMA}" stroke-width="8"/><path d="M-27,2 L-7,24 L31,-22" fill="none" stroke="#fff" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/></g>`;

// ---- OLLA de cobre (la de la tradición; en casa vale cualquiera grande). Modos:
//  hervir (agua sin sal) · asusta (meter y sacar 3 veces) · cuece (hervor suave) · brocheta · reposo (fuego apagado) · cachelos ----
ILL.olla = (box, o) => {
  const id = ++uid, T = o.top || 780, mode = o.mode || 'hervir';
  box.innerHTML = `<svg viewBox="0 0 900 640" style="position:absolute;left:90px;top:${T}px;width:900px;height:640px;overflow:visible">
  <defs><linearGradient id="cu${id}" x1="0" x2="1"><stop offset="0" stop-color="#a85a2a"/><stop offset=".3" stop-color="#e6a06a"/><stop offset=".55" stop-color="#c9743c"/><stop offset="1" stop-color="#8f4a22"/></linearGradient>
  <clipPath id="wc${id}"><ellipse cx="450" cy="306" rx="240" ry="38"/></clipPath></defs>
  <ellipse cx="450" cy="626" rx="330" ry="14" fill="rgba(22,50,74,.16)"/>
  <rect x="230" y="606" width="440" height="16" rx="8" fill="${INK}"/>
  <g class="fl"></g>
  <path d="M192,372 q-70,0 -70,40 q0,40 70,40" fill="none" stroke="#8f4a22" stroke-width="20" stroke-linecap="round"/>
  <path d="M708,372 q70,0 70,40 q0,40 -70,40" fill="none" stroke="#8f4a22" stroke-width="20" stroke-linecap="round"/>
  <ellipse cx="450" cy="300" rx="262" ry="48" fill="#6e3616"/>
  <ellipse class="wat" cx="450" cy="306" rx="240" ry="38"/>
  <g clip-path="url(#wc${id})"><g class="bub"></g></g>
  <g class="steam" fill="none" stroke="#8fb0c0" stroke-linecap="round"></g>
  <g class="in"></g>
  <path d="M188,300 A262,48 0 0 0 712,300 L712,516 Q712,572 652,572 L248,572 Q188,572 188,516Z" fill="url(#cu${id})" stroke="#6e3616" stroke-width="6" stroke-linejoin="round"/>
  <path d="M190,300 A260,48 0 0 0 710,300" fill="none" stroke="#f3c296" stroke-width="9" stroke-linecap="round"/>
  <rect x="236" y="362" width="24" height="170" rx="12" fill="#fff" opacity=".24"/>
  <g class="over"></g>${okSVG}</svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s), IN = q('.in'), OV = q('.over');
  const flames = [...Array(7)].map((_, i) => ({ a: mk('path', { fill: '#ff8f2e' }, q('.fl')), b: mk('path', { fill: '#ffd36b' }, q('.fl')), x: 262 + i * 63, ph: rnd() * 6 }));
  const bubs = [...Array(16)].map(() => ({ c: mk('circle', { fill: '#fff', stroke: 'rgba(255,255,255,.9)', 'stroke-width': 3, 'fill-opacity': .35 }, q('.bub')), x: 240 + rnd() * 420, y: 284 + rnd() * 44, r: 8 + rnd() * 12, v: .8 + rnd() * .9, ph: rnd() }));
  const steam = [...Array(3)].map(() => mk('path', {}, q('.steam')));
  const hasP = mode === 'asusta' || mode === 'cuece' || mode === 'brocheta' || mode === 'reposo';
  const pu = hasP ? pulpo(IN, { s: .86, fan: .42, len: 246 }) : null;
  let dl = null, cnt = null, salt = null, spuds = [], skew = null;
  if (mode === 'cuece') dl = dial(OV, 782, 130, '18–20', 'min / kg');
  if (mode === 'reposo') dl = dial(OV, 782, 130, '15', 'min');
  if (mode === 'cachelos') { dl = dial(OV, 782, 130, '15–20', 'min');
    spuds = [...Array(7)].map((_, i) => { const g = mk('g', {}, IN), r = 30 + (i * 7) % 12;
      mk('path', { d: `M${-r},0 Q${-r},${-r * .8} 0,${-r * .78} Q${r},${-r * .8} ${r},0 Q${r},${r * .8} 0,${r * .78} Q${-r},${r * .8} ${-r},0Z`, fill: '#f3dc8f', stroke: '#c9a646', 'stroke-width': 5 }, g);
      mk('ellipse', { cx: -r * .3, cy: -r * .3, rx: r * .3, ry: r * .18, fill: '#fff', opacity: .5 }, g);
      return { g, x: 330 + (i * 97) % 250, rot: i * 50 } }) }
  if (mode === 'asusta') { cnt = mk('g', {}, OV); mk('circle', { r: 92, fill: RED, stroke: INK, 'stroke-width': 7 }, cnt);
    cnt.n = mk('text', { y: 22, 'text-anchor': 'middle', style: 'font:800 104px Inter;fill:#fff' }, cnt);
    cnt.s = mk('text', { y: 62, 'text-anchor': 'middle', style: 'font:800 26px Inter;fill:#fff' }, cnt); cnt.s.textContent = 'de 3'; }
  if (mode === 'hervir') { salt = mk('g', {}, OV);
    salt.innerHTML = `<circle r="92" fill="${CREMA}" stroke="${INK}" stroke-width="7"/><path d="M-30,-18 L30,-18 L36,52 Q36,62 26,62 L-26,62 Q-36,62 -36,52Z" fill="#e9f1f5" stroke="${INK}" stroke-width="5"/><path d="M-30,-18 Q-30,-56 0,-56 Q30,-56 30,-18Z" fill="#9aa8b3" stroke="${INK}" stroke-width="5"/><circle cx="-10" cy="-36" r="3.5" fill="${INK}"/><circle cx="10" cy="-36" r="3.5" fill="${INK}"/><circle cx="0" cy="-46" r="3.5" fill="${INK}"/><path d="M-62,-62 L62,62" stroke="${RED}" stroke-width="16" stroke-linecap="round"/>` }
  if (mode === 'brocheta') { skew = mk('g', {}, OV); skew.innerHTML = `<line x1="0" y1="0" x2="280" y2="-127" stroke="#c9a26b" stroke-width="9" stroke-linecap="round"/><line x1="0" y1="0" x2="44" y2="-20" stroke="#8a6a3c" stroke-width="9" stroke-linecap="round"/><circle cx="286" cy="-130" r="15" fill="${RED}" stroke="${INK}" stroke-width="4"/>` }
  const DIPS = o.dips || [.16, .32, .48];
  return (lt, D, t) => {
    svg.style.opacity = clamp(p(lt, 0, .2)); svg.style.transform = `translateY(${(1 - eBack(p(lt, 0, .5))) * 70}px)`;
    let fire = 1, boil = .5, st = .3, wcol = '#bfe3ee';
    if (mode === 'hervir') { boil = .15 + .85 * p(lt, D * .1, D * .45); st = boil * .4 }
    if (mode === 'asusta') { boil = 1; st = .4 }
    if (mode === 'cuece') { boil = .32; fire = .5; st = .3; wcol = '#dcc3d2' }
    if (mode === 'brocheta') { boil = .3; fire = .5; wcol = '#dcc3d2' }
    if (mode === 'reposo') { fire = 1 - p(lt, D * .08, .5); boil = .3 * fire; st = .22; wcol = '#dcc3d2' }
    if (mode === 'cachelos') { boil = .8; st = .35; wcol = '#dcc3d2' }
    q('.wat').setAttribute('fill', wcol);
    flames.forEach(f => { const h = (46 + 16 * Math.sin(t * 9 + f.ph) + 8 * Math.sin(t * 17 + f.ph * 2)) * fire, x = f.x, y = 608;
      f.a.setAttribute('d', `M${x - 24},${y} Q${x - 28},${y - h * .5} ${x},${y - h} Q${x + 28},${y - h * .5} ${x + 24},${y}Z`);
      f.b.setAttribute('d', `M${x - 11},${y} Q${x - 13},${y - h * .3} ${x},${y - h * .55} Q${x + 13},${y - h * .3} ${x + 11},${y}Z`);
      f.a.setAttribute('opacity', fire > .03 ? 1 : 0); f.b.setAttribute('opacity', fire > .03 ? 1 : 0) });
    bubs.forEach((b, i) => { const ph = (t * b.v + b.ph) % 1, on = i / bubs.length < boil ? 1 : 0;
      b.c.setAttribute('cx', b.x); b.c.setAttribute('cy', b.y); b.c.setAttribute('r', b.r * (.3 + .7 * ph) * (.6 + .4 * boil)); b.c.setAttribute('opacity', on * clamp((1 - ph) * 3) * .95) });
    steam.forEach((pp, i) => { pp.setAttribute('d', steamD(360 + i * 90, 262, i, t * 1.1, 120)); pp.setAttribute('opacity', (.32 + .1 * Math.sin(t * 1.3 + i)) * st * 2 * clamp(p(lt, .3, .6)) * (mode === 'asusta' ? 0 : 1)); pp.setAttribute('stroke-width', 14 + i * 3) });
    if (mode === 'asusta') {
      // tres baños: baja, aguanta y sube; las patas se rizan un poco más en cada uno
      let y = -12, n = 0, curl = .1;
      DIPS.forEach((d, i) => { const a = D * d, dur = Math.min(D * .13, 1.5), k = lt < a ? 0 : lt < a + dur * .3 ? eInOut((lt - a) / (dur * .3)) : lt < a + dur * .62 ? 1 : lt < a + dur ? 1 - eInOut((lt - a - dur * .62) / (dur * .38)) : 0;
        if (k > 0) y = lerp(-12, 232, k); if (lt >= a + dur * .3) { n = i + 1; curl = .1 + .27 * (i + (lt >= a + dur * .62 ? 1 : .5)) } });
      pu(450, y + Math.sin(t * 2.2) * 3, curl, t, hexMix(P_RAW, P_COC, clamp(n / 3)), hexMix(P_RAW_D, P_COC_D, clamp(n / 3)), Math.sin(t * 1.5) * 2);
      cnt.n.textContent = Math.max(1, n); const last = DIPS.reduce((m, d) => lt >= D * d + Math.min(D * .13, 1.5) * .3 ? D * d + Math.min(D * .13, 1.5) * .3 : m, -9), kc = n ? eBack(p(lt, last, .3)) : 0;
      cnt.setAttribute('transform', `translate(782,130) scale(${n ? lerp(.7, 1, kc) : 0})`); cnt.setAttribute('opacity', n ? 1 : 0);
    }
    if (mode === 'cuece' || mode === 'reposo') { pu(450, 236 + Math.sin(t * (mode === 'cuece' ? 2.4 : 1.2)) * (mode === 'cuece' ? 6 : 3), .9, t, P_COC, P_COC_D, Math.sin(t * 1.3) * 3) }
    if (mode === 'brocheta') {
      const up = eInOut(p(lt, D * .04, D * .16)); pu(450, lerp(236, 128, up), .82, t * .5, P_COC, P_COC_D, 0);
      // la brocheta entra y sale de la parte más gruesa de una pata (junto a la cabeza)
      const c = (lt - D * .26) / (D * .2), ph = c < 0 ? 0 : c < 2 ? (.5 - .5 * Math.cos(c * 6.283)) : 1, tip = lerp(70, -26, eInOut(ph));
      skew.setAttribute('transform', `translate(${496 + tip * .91},${lerp(236, 128, up) + 78 - tip * .41})`); skew.setAttribute('opacity', clamp(p(lt, D * .2, .25)));
      const kc = eBack(p(lt, D * .7, .35)); q('.ok').setAttribute('opacity', clamp(kc * 2)); q('.ok').setAttribute('transform', `translate(196,150) scale(${kc})`);
    }
    if (dl) dl(mode === 'reposo' ? p(lt, D * .15, D * .8) : p(lt, D * .2, D * .75), eBack(p(lt, D * (mode === 'cuece' ? .34 : .18), .4)));
    spuds.forEach((s, i) => { const a = D * (.14 + i * .07), k = p(lt, a, .55), y = lerp(40, 318, k * k); s.g.setAttribute('transform', `translate(${s.x},${y}) rotate(${s.rot + k * 80})`); s.g.setAttribute('opacity', clamp(k * 6) * (1 - p(lt, a + .5, .2) * .0)) });
    if (salt) { const k = eBack(p(lt, D * .5, .35)); salt.setAttribute('transform', `translate(782,130) scale(${k})`); salt.setAttribute('opacity', clamp(k * 2)) }
  };
};

// ---- CONGELADOR: el pulpo dentro de un bloque de hielo + lupa de «fibras» que el hielo va rompiendo ----
ILL.congela = (box, o) => {
  const T = o.top || 760;
  box.innerHTML = `<svg viewBox="0 0 900 520" style="position:absolute;left:90px;top:${T}px;width:900px;height:520px;overflow:visible">
  <ellipse cx="250" cy="486" rx="210" ry="16" fill="rgba(22,50,74,.15)"/>
  <g class="pu"></g>
  <rect class="ice" x="56" y="96" width="388" height="380" rx="40" fill="#bfe6f7" stroke="#5aa9cf" stroke-width="7"/>
  <path class="hl" d="M96,150 L150,120 M96,200 L196,140" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".8"/>
  <g class="cry"></g>
  <path class="arr" d="M462,290 L500,290 M486,274 L504,290 L486,306" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
  <g class="pan"><rect x="522" y="96" width="340" height="380" rx="30" fill="${CREMA}" stroke="${INK}" stroke-width="7"/>
  <text x="692" y="158" text-anchor="middle" style="font:700 54px Caveat;fill:${INK}">sus fibras</text><g class="fib"></g><g class="cut"></g></g></svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s), pu = pulpo(q('.pu'), { s: .66, fan: 1.3, len: 250 });
  const star = (g, x, y, r, col) => { const G = mk('g', {}, g); for (let k = 0; k < 3; k++) mk('line', { x1: -r, y1: 0, x2: r, y2: 0, stroke: col, 'stroke-width': r > 16 ? 6 : 5, 'stroke-linecap': 'round', transform: `rotate(${k * 60})` }, G); G._x = x; G._y = y; return G };
  const crys = [[100, 420], [400, 140], [396, 430], [250, 128], [86, 300], [330, 440]].map(([x, y], i) => star(q('.cry'), x, y, 18 + (i % 3) * 5, '#fff'));
  const fibs = [...Array(5)].map((_, i) => { const y = 212 + i * 54; mk('line', { x1: 562, y1: y, x2: 822, y2: y, stroke: P_RAW, 'stroke-width': 26, 'stroke-linecap': 'round' }, q('.fib')); return y });
  const cuts = [[0, 640], [1, 760], [2, 610], [3, 720], [4, 660], [1, 610], [3, 600], [0, 770], [2, 760], [4, 780]].map(([f, x], i) => ({ gap: mk('line', { x1: x, y1: fibs[f] - 17, x2: x + 8, y2: fibs[f] + 17, stroke: CREMA, 'stroke-width': 0, 'stroke-linecap': 'round' }, q('.cut')), s: star(q('.cut'), x + 4, fibs[f], 17, '#3f9fd0'), i }));
  const tA = tagPG(box, '❄️', 'el hielo las rompe: más tierno', `left:0;right:0;margin:0 auto;width:max-content;top:${T + 512}px`);
  return (lt, D, t) => {
    svg.style.opacity = clamp(p(lt, 0, .2)); svg.style.transform = `translateY(${(1 - eBack(p(lt, 0, .5))) * 70}px)`;
    const fr = eInOut(p(lt, D * .06, D * .22));
    pu(250, 232, .5, t * (1 - fr), hexMix(P_RAW, P_ICE, fr), hexMix(P_RAW_D, P_ICE_D, fr));
    q('.ice').setAttribute('opacity', fr * .62); q('.hl').setAttribute('opacity', fr * .8);
    crys.forEach((c, i) => { const k = eBack(p(lt, D * .1 + i * .28, .35)); c.setAttribute('transform', `translate(${c._x},${c._y}) scale(${k}) rotate(${t * 14 + i * 20})`); c.setAttribute('opacity', clamp(k * 2) * (.75 + .25 * Math.sin(t * 3 + i))) });
    const pk = eBack(p(lt, D * .3, .45)); q('.pan').setAttribute('transform', `translate(692,286) scale(${lerp(.7, 1, pk)}) translate(-692,-286)`); q('.pan').setAttribute('opacity', clamp(pk * 2)); q('.arr').setAttribute('opacity', clamp(pk * 2));
    cuts.forEach(c => { const k = p(lt, D * .44 + c.i * D * .035, .3); c.gap.setAttribute('stroke-width', 15 * eOut(k)); c.s.setAttribute('transform', `translate(${c.s._x},${c.s._y}) scale(${eBack(k)}) rotate(${c.i * 17})`); c.s.setAttribute('opacity', clamp(k * 2)) });
    pop(tA, lt, D * .5, { scale: .6, dy: 20 });
  };
};

// ---- NEVERA: el pulpo se descongela despacio en una fuente, de la noche a la mañana ----
ILL.nevera = (box, o) => {
  const T = o.top || 770;
  box.innerHTML = `<svg viewBox="0 0 900 600" style="position:absolute;left:90px;top:${T}px;width:900px;height:600px;overflow:visible">
  <rect x="150" y="6" width="600" height="590" rx="44" fill="#cfe2ea" stroke="${INK}" stroke-width="8"/>
  <rect x="186" y="40" width="528" height="522" rx="26" fill="#f3fafc" stroke="#9cc3d3" stroke-width="5"/>
  <rect x="186" y="176" width="528" height="12" fill="#9cc3d3"/><rect x="186" y="470" width="528" height="12" fill="#9cc3d3"/>
  <g class="dn"><text x="290" y="140" text-anchor="middle" style="font:76px 'Noto Color Emoji'">🌙</text>
  <line x1="350" y1="112" x2="550" y2="112" stroke="rgba(22,50,74,.25)" stroke-width="8" stroke-linecap="round" stroke-dasharray="0.1 22"/>
  <line class="pr" x1="350" y1="112" x2="350" y2="112" stroke="${RED}" stroke-width="10" stroke-linecap="round"/>
  <text class="sun" x="610" y="140" text-anchor="middle" style="font:76px 'Noto Color Emoji'">☀️</text></g>
  <g class="pu"></g><g class="cry"></g>
  <path d="M250,404 L650,404 L614,470 L286,470Z" fill="#fff" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
  <path class="wa" d="M268,438 L632,438 L614,470 L286,470Z" fill="#bfe3ee" opacity="0"/>
  </svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s), pu = pulpo(q('.pu'), { s: .62, fan: 1.25, len: 240 });
  const crys = [[330, 250], [570, 270], [450, 222], [380, 360], [540, 372]].map(([x, y], i) => { const G = mk('g', {}, q('.cry')); for (let k = 0; k < 3; k++) mk('line', { x1: -17, y1: 0, x2: 17, y2: 0, stroke: '#3f9fd0', 'stroke-width': 6, 'stroke-linecap': 'round', transform: `rotate(${k * 60})` }, G); G._x = x; G._y = y; return G });
  return (lt, D, t) => {
    svg.style.opacity = clamp(p(lt, 0, .2)); svg.style.transform = `translateY(${(1 - eBack(p(lt, 0, .5))) * 70}px)`;
    const k = eInOut(p(lt, D * .15, D * .6));
    pu(450, 312, .5, t * k, hexMix(P_ICE, P_RAW, k), hexMix(P_ICE_D, P_RAW_D, k));
    crys.forEach((c, i) => { const a = 1 - p(k, i * .17, .3); c.setAttribute('transform', `translate(${c._x},${c._y}) scale(${.5 + .5 * a}) rotate(${i * 25})`); c.setAttribute('opacity', a) });
    q('.wa').setAttribute('opacity', k * .9); q('.pr').setAttribute('x2', 350 + 200 * k);
    const sk = .55 + .45 * eBack(p(lt, D * .72, .35)); q('.sun').setAttribute('transform', `translate(610,112) scale(${sk}) translate(-610,-112)`); q('.sun').setAttribute('opacity', .35 + .65 * p(lt, D * .72, .2));
  };
};

// ---- PLATO de madera visto desde arriba: cachelos, rodajas de pulpo, sal gorda, pimentón y aceite ----
function platoPG(svg, cx, cy, r, id) {
  const f = r / 235, R = {};
  const defs = mk('defs', {}, svg); defs.innerHTML = `<radialGradient id="wd${id}" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#e0aa6e"/><stop offset=".7" stop-color="#c2854a"/><stop offset="1" stop-color="#9c6532"/></radialGradient><clipPath id="pc${id}"><circle cx="${cx}" cy="${cy}" r="${r - 22 * f}"/></clipPath>`;
  mk('ellipse', { cx: cx + 10, cy: cy + 22 * f, rx: r, ry: r, fill: 'rgba(22,50,74,.2)' }, svg);
  mk('circle', { cx, cy, r, fill: `url(#wd${id})`, stroke: '#7d4f25', 'stroke-width': 8 }, svg);
  mk('circle', { cx, cy, r: r - 26 * f, fill: 'none', stroke: '#8a5a2e', 'stroke-width': 4, opacity: .55 }, svg);
  for (let i = 0; i < 5; i++) mk('path', { d: `M${cx - r * .8},${cy - r * .5 + i * r * .25} q${r * .8},${(i % 2 ? 26 : -26) * f} ${r * 1.6},0`, fill: 'none', stroke: '#8a5a2e', 'stroke-width': 3, opacity: .25, 'clip-path': `url(#pc${id})` }, svg);
  const G = n => mk('g', {}, svg);
  R.pot = G(); [[0, 0], ...[...Array(6)].map((_, i) => [Math.cos(i * 1.047 + .3) * r * .56, Math.sin(i * 1.047 + .3) * r * .56])].forEach(([x, y], i) => {
    mk('circle', { cx: cx + x, cy: cy + y, r: r * .29, fill: '#f6e2a0', stroke: '#cfae52', 'stroke-width': 5 }, R.pot); mk('circle', { cx: cx + x, cy: cy + y, r: r * .2, fill: 'none', stroke: '#fff', 'stroke-width': 4, opacity: .45 }, R.pot) });
  R.rg = G(); R.rounds = []; const pts = []; let tries = 0;
  while (pts.length < 17 && tries++ < 900) { const a = rnd() * 6.283, d = Math.sqrt(rnd()) * r * .7, x = Math.cos(a) * d, y = Math.sin(a) * d, rr = (27 + rnd() * 13) * f;
    if (pts.every(q => Math.hypot(q.x - x, q.y - y) > (q.rr + rr) * .86)) pts.push({ x, y, rr }) }
  pts.forEach(q => { const g = mk('g', {}, R.rg);
    mk('circle', { r: q.rr, fill: P_COC, stroke: P_COC_D, 'stroke-width': 3 }, g); mk('circle', { r: q.rr * .76, fill: CARNE }, g); mk('circle', { r: q.rr * .32, fill: '#f6ddd6' }, g);
    for (let k = 0; k < 5; k++) mk('circle', { cx: Math.cos(k * 1.257 + q.x) * q.rr * .9, cy: Math.sin(k * 1.257 + q.x) * q.rr * .9, r: q.rr * .13, fill: '#f7d3df' }, g);
    g.setAttribute('transform', `translate(${cx + q.x},${cy + q.y})`); R.rounds.push({ g, x: cx + q.x, y: cy + q.y }) });
  // dos puntas de pata rizadas: lo que hace reconocible el pulpo
  R.tips = G(); [[-.5, .42, 1, 0], [.5, -.42, -1, 3.1]].forEach(([ux, uy, sg, a0]) => { let d = '', x0 = cx + ux * r, y0 = cy + uy * r;
    for (let i = 0; i <= 40; i++) { const u = i / 40, a = a0 + sg * u * 7.4, rr = (58 - u * 50) * f; d += (i ? ' L' : 'M') + (x0 + Math.cos(a) * rr).toFixed(1) + ',' + (y0 + Math.sin(a) * rr).toFixed(1) }
    mk('path', { d, fill: 'none', stroke: P_COC_D, 'stroke-width': 26 * f, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, R.tips);
    mk('path', { d, fill: 'none', stroke: P_COC, 'stroke-width': 20 * f, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, R.tips);
    mk('path', { d, fill: 'none', stroke: '#f7d3df', 'stroke-width': 6 * f, 'stroke-linecap': 'round', 'stroke-dasharray': '0.1 ' + (15 * f).toFixed(1) }, R.tips) });
  R.sg = G(); R.salt = [...Array(46)].map(() => { const a = rnd() * 6.283, d = Math.sqrt(rnd()) * r * .76; return mk('rect', { x: cx + Math.cos(a) * d, y: cy + Math.sin(a) * d, width: 7 * f, height: 7 * f, rx: 1.5, fill: '#fff', stroke: '#b9c4cc', 'stroke-width': 1.5, transform: `rotate(${rnd() * 90} ${cx} ${cy})` }, R.sg) });
  R.pg = G(); R.pim = [...Array(170)].map(() => { const a = rnd() * 6.283, d = Math.sqrt(rnd()) * r * .8, x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d; return { c: mk('circle', { cx: x, cy: y, r: (2.2 + rnd() * 3.4) * f, fill: rnd() < .5 ? '#c8321e' : '#e2502a' }, R.pg), x, y, d: rnd() } });
  R.og = G(); R.oil = [...Array(7)].map((_, i) => { const a = i * .9 + .4, d = r * (.2 + (i % 3) * .2), x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d;
    const e = mk('ellipse', { cx: x, cy: y, rx: (34 + (i * 13) % 30) * f, ry: (16 + (i * 7) % 12) * f, fill: '#f0b824', opacity: .34, transform: `rotate(${i * 40} ${x} ${y})` }, R.og);
    const s = mk('ellipse', { cx: x - 8 * f, cy: y - 4 * f, rx: 10 * f, ry: 4 * f, fill: '#fff', opacity: .7, transform: `rotate(${i * 40} ${x} ${y})` }, R.og); return { e, s, x } });
  return R;
}

// gancho: el plato terminado, completo desde el fotograma 0; se mueve el plato, brilla el aceite y cae pimentón DENTRO del plato
ILL.plato = (box, o) => {
  const id = ++uid, T = o.top || 720, r = o.r || 300;
  box.innerHTML = `<svg viewBox="0 0 900 680" style="position:absolute;left:90px;top:${T}px;width:900px;height:680px;overflow:visible;transform-origin:50% 50%"></svg>`;
  const svg = box.firstChild, all = mk('g', {}, svg), P = platoPG(all, 450, 340, r, id);
  const extra = [...Array(36)].map(() => { const a = rnd() * 6.283, d = Math.sqrt(rnd()) * r * .74; return { c: mk('circle', { cx: 450 + Math.cos(a) * d, cy: 340 + Math.sin(a) * d, fill: '#d63a1c' }, all), ph: rnd(), r: 3 + rnd() * 3 } });
  return (lt, D, t) => {
    const ins = o.instant; svg.style.opacity = ins ? 1 : clamp(p(lt, 0, .2));
    svg.style.transform = `scale(${lerp(ins ? 1 : .9, 1.07, ins ? p(lt, 0, 4) : eOut(p(lt, 0, .6)) * .6 + p(lt, 0, 5) * .4)})`;
    all.setAttribute('transform', `rotate(${lerp(-5, 5, p(lt, 0, 7))} 450 340)`);
    P.oil.forEach((q, i) => { q.s.setAttribute('opacity', .35 + .6 * Math.abs(Math.sin(t * 2.2 + i * 1.3))); q.e.setAttribute('opacity', .3 + .1 * Math.sin(t * 1.5 + i)) });
    extra.forEach(e => { const ph = (t * .55 + e.ph) % 1, k = clamp(ph * 5); e.c.setAttribute('r', e.r * lerp(2.4, 1, eOut(k))); e.c.setAttribute('opacity', k * clamp((1 - ph) * 2.5) * .95) });
  };
};

// montaje: tijeras que cortan la pata en rodajas sobre las patatas y, por orden, sal gorda, pimentón y aceite
ILL.monta = (box, o) => {
  const id = ++uid, T = o.top || 770, CX = 450, CY = 404, r = 222, A = { sal: .5, pim: .58, oil: .72, cut0: .04, cut1: .34, ...(o.at || {}) };
  box.innerHTML = `<svg viewBox="0 0 900 640" style="position:absolute;left:90px;top:${T}px;width:900px;height:640px;overflow:visible"></svg>`;
  const svg = box.firstChild, P = platoPG(svg, CX, CY, r, id), top = mk('g', {}, svg);
  top.innerHTML = `<defs><clipPath id="lg${id}"><rect class="lgr" x="100" y="20" width="520" height="130"/></clipPath></defs>
  <g class="leg" clip-path="url(#lg${id})"><path d="M120,58 L560,84 Q590,92 560,100 L120,126 Q96,92 120,58Z" fill="${P_COC}" stroke="${P_COC_D}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M136,110 L548,96" fill="none" stroke="#f7d3df" stroke-width="9" stroke-linecap="round" stroke-dasharray="0.1 24"/></g>
  <g class="sc"><g class="b1"><path d="M-6,0 L-14,92 L6,92Z" fill="#dfe6ea" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><circle cx="-12" cy="-44" r="22" fill="none" stroke="${RED}" stroke-width="11"/><path d="M-4,0 L-10,-24" stroke="${RED}" stroke-width="11" stroke-linecap="round"/></g>
  <g class="b2"><path d="M6,0 L14,92 L-6,92Z" fill="#c9d3d9" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><circle cx="12" cy="-44" r="22" fill="none" stroke="${RED}" stroke-width="11"/><path d="M4,0 L10,-24" stroke="${RED}" stroke-width="11" stroke-linecap="round"/></g><circle r="7" fill="${INK}"/></g>
  <g class="tin" opacity="0"><g transform="rotate(-128)"><rect x="-38" y="-52" width="76" height="104" rx="10" fill="${RED}" stroke="${INK}" stroke-width="5"/><rect x="-38" y="-52" width="76" height="20" rx="8" fill="#f3c33c" stroke="${INK}" stroke-width="5"/><rect x="-24" y="-14" width="48" height="40" rx="6" fill="#f3c33c"/></g></g>
  <g class="pf"></g>
  <rect class="str" x="0" y="0" width="12" height="0" rx="6" fill="#e8ad1c" opacity="0"/>
  <g class="ac" opacity="0"><g transform="rotate(118)"><path d="M-30,-70 L30,-70 L40,70 Q40,84 26,84 L-26,84 Q-40,84 -40,70Z" fill="#b9d27a" stroke="${INK}" stroke-width="5" opacity=".95"/><path d="M-28,-20 L28,-20 L36,68 Q36,78 26,78 L-26,78 Q-36,78 -36,68Z" fill="#e8ad1c"/><rect x="-16" y="-104" width="32" height="36" rx="6" fill="#9aa8b3" stroke="${INK}" stroke-width="5"/><path d="M-6,-104 L-2,-134 L6,-134 L8,-104Z" fill="#9aa8b3" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/></g></g>`;
  const q = s => svg.querySelector(s), nR = P.rounds.length;
  const fall = [...Array(26)].map(() => ({ c: mk('circle', { r: 3 + rnd() * 3, fill: '#d63a1c' }, q('.pf')), ph: rnd(), dx: rnd() }));
  return (lt, D, t) => {
    svg.style.opacity = clamp(p(lt, 0, .2)); svg.style.transform = `translateY(${(1 - eBack(p(lt, 0, .5))) * 70}px)`;
    const f = lt / D, kc = clamp((f - A.cut0) / (A.cut1 - A.cut0)), xs = lerp(560, 150, kc), vis = clamp(p(lt, .1, .3)) * (1 - p(f, A.cut1 + .02, .04));
    // tijeras: avanzan por la pata y dan un corte por rodaja
    q('.lgr').setAttribute('width', Math.max(0, xs - 100)); q('.leg').setAttribute('opacity', vis);
    const snip = Math.abs(Math.sin(kc * nR * Math.PI)) * 16 * (kc > 0 && kc < 1 ? 1 : 0);
    q('.sc').setAttribute('transform', `translate(${xs},38)`); q('.sc').setAttribute('opacity', vis); q('.b1').setAttribute('transform', `rotate(${snip})`); q('.b2').setAttribute('transform', `rotate(${-snip})`);
    P.rounds.forEach((R, i) => { const a = (i + .6) / nR, k = clamp((kc - a) * nR * .9 + (kc >= 1 ? 1 : 0)), e = k * k, sx = lerp(560, 150, a);
      R.g.setAttribute('transform', `translate(${lerp(sx, R.x, eOut(k))},${lerp(92, R.y, e)}) scale(${lerp(.75, 1, k)})`); R.g.setAttribute('opacity', kc > a ? 1 : 0) });
    P.tips.setAttribute('opacity', clamp((kc - .9) * 10));
    const ks = clamp((f - A.sal) / .06); P.salt.forEach((s, i) => s.setAttribute('opacity', clamp(ks * 1.6 - i / P.salt.length * .6) ));
    const kp = clamp((f - A.pim) / (A.oil - A.pim - .02)); P.pim.forEach(d => d.c.setAttribute('opacity', clamp((kp - d.d * .85) / .12)));
    const tin = clamp(p(f, A.pim - .01, .025)) * (1 - p(f, A.oil - .02, .02)), tx = lerp(600, 330, kp);
    q('.tin').setAttribute('opacity', tin); q('.tin').setAttribute('transform', `translate(${tx + 60},${78 + Math.sin(t * 16) * 5})`);
    fall.forEach(d => { const ph = (t * 1.5 + d.ph) % 1; d.c.setAttribute('cx', tx - 10 + (d.dx - .5) * 90 * (.3 + ph)); d.c.setAttribute('cy', lerp(120, CY - 60 + d.dx * 120, ph)); d.c.setAttribute('opacity', tin * clamp(ph * 6) * clamp((1 - ph) * 4)) });
    const ko = clamp((f - A.oil) / .16), oo = clamp(p(f, A.oil - .01, .025)) * (1 - p(f, A.oil + .17, .03)), ox = lerp(300, 600, ko) + Math.sin(ko * 12) * 14;
    q('.ac').setAttribute('opacity', oo); q('.ac').setAttribute('transform', `translate(${ox - 122},60)`);
    const st = q('.str'); st.setAttribute('opacity', oo * clamp(ko * 12) * .95); st.setAttribute('x', ox - 6); st.setAttribute('y', 120); st.setAttribute('height', CY - 150 + Math.sin(ko * 12) * 40);
    P.oil.forEach((b, i) => { const on = clamp((ox - b.x + 40) / 60) * clamp(ko * 20); b.e.setAttribute('opacity', .36 * on); b.s.setAttribute('opacity', on * (.35 + .6 * Math.abs(Math.sin(t * 2.2 + i * 1.3)))) });
  };
};
