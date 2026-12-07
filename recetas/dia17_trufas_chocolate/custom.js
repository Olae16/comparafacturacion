// Día 17 · Trufas de chocolate — ilustraciones, escenas y fondo propios.
// Se ejecuta dentro de engine.html con acceso a sus helpers (mk, div, pop, p, lerp, eBack, eOut, eInOut, rnd, hexMix, steamD, md, chipHTML, ILL, SCENES…)

// ---- fondo: polvo de cacao que cae despacio y luces doradas ----
const DECO = document.getElementById('deco');
const luces = [...Array(6)].map((_, i) => { const r = 90 + rnd() * 120; return { d: div('luz', null, `width:${r * 2}px;height:${r * 2}px`, DECO), x: rnd() * 1080, y: 200 + rnd() * 1500, ph: rnd() * 6.28 } });
const motas = [...Array(34)].map(() => { const s = 3 + rnd() * 6; return { d: div('mota', null, `width:${s}px;height:${s}px`, DECO), x: rnd() * 1080, y: rnd() * 1920, v: 30 + rnd() * 60, ph: rnd() * 6.28 } });
window.ON_RENDER = t => {
  for (const m of motas) {
    const y = (m.y + t * m.v) % 1980 - 30;
    m.d.style.transform = `translate(${m.x + Math.sin(t * .9 + m.ph) * 22}px,${y}px)`;
    m.d.style.opacity = .16 + .3 * Math.abs(Math.sin(t * 1.3 + m.ph));
  }
  for (const l of luces) {
    l.d.style.transform = `translate(${l.x - 150 + Math.sin(t * .3 + l.ph) * 40}px,${l.y - 150 + Math.cos(t * .25 + l.ph) * 30}px)`;
    l.d.style.opacity = .05 + .05 * Math.sin(t * .8 + l.ph);
  }
};

// ---- escenas propias ----
// gancho: trufas grandes, título corto y distintivo "Día 17" pequeño en la esquina; todo visible en t=0
SCENES.gancho = ({ s, add }) => {
  add(s.badge, 'dia', '', { instant: true });
  add(md(s.title), 'c title hk', 'top:306px;padding:0 30px', { instant: true });
  add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1500px', { instant: true });
};
// cierre: el resultado otra vez + guardar / compartir en texto
SCENES.cierre = ({ s, add, anims }) => {
  add(md(s.title), 'c title', 'top:270px;padding:0 50px;font-size:106px', { at: .05, dy: 60 });
  const cw = add('', 'chips', 'left:50px;right:50px;top:530px', { at: 0, raw: true });
  const ch = div('chip cta', chipHTML(s.chip), null, cw); anims.push([ch, { at: .3, scale: .6, dy: 20 }]);
  add(md(s.sub), 'c sub', 'top:650px;padding:0 70px', { at: .5 });
};

// ---- piezas comunes ----
const f1 = n => (+n).toFixed(1);
const DEFS = id => `<defs>
<radialGradient id="co${id}" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#a56a3d"/><stop offset=".55" stop-color="#6a3b20"/><stop offset="1" stop-color="#33190d"/></radialGradient>
<radialGradient id="ga${id}" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#7d4526"/><stop offset=".5" stop-color="#40200f"/><stop offset="1" stop-color="#1b0c05"/></radialGradient>
<radialGradient id="in${id}" cx=".4" cy=".32" r=".8"><stop offset="0" stop-color="#c98a54"/><stop offset=".6" stop-color="#8a4d26"/><stop offset="1" stop-color="#5a2c13"/></radialGradient>
<linearGradient id="cm${id}" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#e6d0aa"/></linearGradient>
<linearGradient id="ce${id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#f6e7cc"/><stop offset="1" stop-color="#c3a376"/></linearGradient>
<linearGradient id="st${id}" x1="0" x2="1"><stop offset="0" stop-color="#8d96a0"/><stop offset=".4" stop-color="#e9edf1"/><stop offset="1" stop-color="#6c747d"/></linearGradient>
</defs>`;
// trufa: 'co' rebozada en cacao (mate, con motas), 'ga' ganache recién boleada (brillante)
function trufaS(id, x, y, r, kind, sd, noShadow) {
  let h = `<g transform="translate(${x},${y})">` + (noShadow ? '' : `<ellipse cy="${f1(r * .93)}" rx="${f1(r * .92)}" ry="${f1(r * .2)}" fill="rgba(0,0,0,.38)"/>`) +
    `<circle r="${r}" fill="url(#${kind}${id})" stroke="${kind === 'co' ? '#2a140a' : '#120703'}" stroke-width="${f1(Math.max(3, r * .04))}"/>`;
  if (kind === 'co') {
    const n = Math.round(r * .55);
    for (let i = 0; i < n; i++) { const a = i * 2.399 + (sd || 0), d = Math.sqrt((i + .5) / n) * r * .9; h += `<circle cx="${f1(Math.cos(a) * d)}" cy="${f1(Math.sin(a) * d)}" r="${f1(1.6 + (i % 3) * r * .013)}" fill="${i % 3 ? '#c58d5c' : '#2b150b'}" opacity="${i % 3 ? .5 : .4}"/>` }
    h += `<ellipse cx="${f1(-r * .3)}" cy="${f1(-r * .44)}" rx="${f1(r * .36)}" ry="${f1(r * .15)}" fill="#e2b282" opacity=".3" transform="rotate(-28 ${f1(-r * .3)} ${f1(-r * .44)})"/>`;
  } else h += `<ellipse cx="${f1(-r * .3)}" cy="${f1(-r * .46)}" rx="${f1(r * .34)}" ry="${f1(r * .13)}" fill="#fff" opacity=".6" transform="rotate(-28 ${f1(-r * .3)} ${f1(-r * .46)})"/><circle cx="${f1(-r * .6)}" cy="${f1(-r * .08)}" r="${f1(r * .06)}" fill="#fff" opacity=".5"/>`;
  return h + '</g>';
}
// reloj con arco: unit 'h' (0:00 → 2 h), 'm1' (segundos → 1 min) o texto (' min')
const relojS = `<g class="tim" opacity="0"><circle r="100" fill="rgba(20,9,6,.95)" stroke="rgba(255,241,220,.25)" stroke-width="14"/><circle class="arc" r="100" fill="none" stroke="#E8B96A" stroke-width="14" stroke-linecap="round" transform="rotate(-90)" stroke-dasharray="628.3" stroke-dashoffset="628.3"/><text y="19" text-anchor="middle" font-family="Inter" font-weight="800" font-size="54" fill="#FFF1DC">0</text></g>`;
function relojU(g, lt, a0, dur, x, y, to, unit) {
  const k0 = eBack(p(lt, a0, .4)), k = eInOut(p(lt, a0 + .15, dur)), v = k * to, tx = g.querySelector('text');
  g.setAttribute('opacity', clamp(p(lt, a0, .2))); g.setAttribute('transform', `translate(${x},${y}) scale(${lerp(.5, 1, k0)})`);
  g.querySelector('.arc').setAttribute('stroke-dashoffset', 628.3 * (1 - k));
  const s = unit === 'h' ? (k >= 1 ? to + ' h' : Math.floor(v) + ':' + String(Math.floor((v % 1) * 60)).padStart(2, '0')) : unit === 'm1' ? (k >= 1 ? '1 min' : Math.round(v * 60) + ' s') : Math.round(v) + unit;
  tx.textContent = s; tx.setAttribute('font-size', s.length > 4 ? 44 : 54); return k;
}

// ---- TRUFAS: pirámide en el plato y una grande que se abre (interior cremoso), con lluvia de cacao ----
ILL.trufas = (box, o) => {
  const id = ++uid, T = o.top || 800, Wd = o.w || 900, X = o.left ?? (1080 - Wd) / 2, R = o.solo ? 205 : 168, CX = o.solo ? 400 : 450, CY = o.solo ? 330 : 470;
  let h = `<svg viewBox="0 0 900 700" style="position:absolute;left:${X}px;top:${T}px;width:${Wd}px;height:${Wd * 7 / 9}px;overflow:visible;transform-origin:50% 60%">${DEFS(id)}
  <clipPath id="hl${id}"><rect x="${-R - 14}" y="${-R - 14}" width="${R + 14}" height="${2 * R + 28}"/></clipPath><clipPath id="hr${id}"><rect x="0" y="${-R - 14}" width="${R + 14}" height="${2 * R + 28}"/></clipPath>`;
  if (!o.solo) {
    h += `<ellipse cx="450" cy="640" rx="430" ry="52" fill="rgba(0,0,0,.45)"/><ellipse cx="450" cy="590" rx="424" ry="96" fill="url(#cm${id})" stroke="#E8B96A" stroke-width="7"/><ellipse cx="450" cy="584" rx="330" ry="66" fill="#e9d6b4"/><ellipse cx="450" cy="590" rx="300" ry="50" fill="#5c3a22" opacity=".35"/>`;
    h += trufaS(id, 205, 430, 100, 'co', 1) + trufaS(id, 695, 430, 100, 'co', 2) + trufaS(id, 450, 400, 100, 'co', 3) + trufaS(id, 328, 268, 96, 'co', 4) + trufaS(id, 572, 268, 96, 'co', 5) + trufaS(id, 450, 118, 92, 'co', 6);
  }
  const cara = `<g class="face"><ellipse rx="${f1(R * .44)}" ry="${R}" fill="#2a140a"/><ellipse rx="${f1(R * .39)}" ry="${f1(R * .93)}" fill="url(#in${id})"/><ellipse cx="${f1(-R * .08)}" cy="${f1(-R * .42)}" rx="${f1(R * .09)}" ry="${f1(R * .3)}" fill="#fff" opacity=".5"/><ellipse cx="${f1(R * .1)}" cy="${f1(R * .35)}" rx="${f1(R * .06)}" ry="${f1(R * .2)}" fill="#fff" opacity=".16"/></g>`;
  h += `<ellipse class="sh" cx="${CX}" cy="${f1(CY + R * .96)}" rx="${f1(R * 1.2)}" ry="${f1(R * .2)}" fill="rgba(0,0,0,.42)"/>
  <g class="crumbs"></g>
  <g class="hR"><g clip-path="url(#hr${id})">${trufaS(id, 0, 0, R, 'co', 7, true)}</g>${cara}</g>
  <g class="hL"><g clip-path="url(#hl${id})">${trufaS(id, 0, 0, R, 'co', 8, true)}</g>${cara}</g>
  <g class="dust"></g><g class="spk"></g>${o.timer ? relojS : ''}</svg>`;
  box.innerHTML = h;
  const svg = box.firstChild, q = s => svg.querySelector(s), hL = q('.hL'), hR = q('.hR'), fL = hL.querySelector('.face'), fR = hR.querySelector('.face');
  const dust = [...Array(o.solo ? 18 : 34)].map(() => ({ c: mk('circle', { r: f1(2.5 + rnd() * 4.5), fill: rnd() > .3 ? '#c58d5c' : '#7a4a2a' }, q('.dust')), x: 120 + rnd() * 660, v: .35 + rnd() * .4, ph: rnd(), sw: rnd() * 6.28 }));
  const crumbs = [...Array(7)].map((_, i) => ({ c: mk('circle', { r: f1(4 + rnd() * 6), fill: i % 2 ? '#6a3b20' : '#93552f' }, q('.crumbs')), dx: (rnd() - .5) * 150, ph: rnd(), v: .7 + rnd() * .5 }));
  const spk = [[120, 150], [790, 90], [830, 380], [70, 360]].map(([x, y], i) => ({ g: mk('path', { d: 'M0,-26 L6,-6 L26,0 L6,6 L0,26 L-6,6 L-26,0 L-6,-6Z', fill: '#FFE3A6' }, q('.spk')), x, y, i }));
  return (lt, D, t) => {
    const ins = o.instant;
    svg.style.opacity = ins ? 1 : clamp(p(lt, 0, .2));
    svg.style.transform = ins ? `scale(${lerp(1, 1.08, p(lt, 0, 3))})` : `translateY(${(1 - eBack(p(lt, 0, .5))) * 90}px) scale(${lerp(1, 1.05, p(lt, 0, 4))})`;
    const k = ins ? .22 + .78 * eInOut(p(lt, 0, 1.3)) : eInOut(p(lt, .25, 1.3)), w = Math.sin(t * 3) * 4 * k;
    const d = 6 + (o.solo ? 120 : 104) * k, a = 3 + 15 * k, fx = .16 + .84 * k;
    hL.setAttribute('transform', `translate(${f1(CX - d)},${f1(CY + w)}) rotate(${f1(-a)})`);
    hR.setAttribute('transform', `translate(${f1(CX + d)},${f1(CY - w)}) rotate(${f1(a)})`);
    fL.setAttribute('transform', `scale(${f1(fx * 10) / 10},1)`); fR.setAttribute('transform', `scale(${f1(fx * 10) / 10},1)`);
    q('.sh').setAttribute('rx', f1(R * 1.2 + d * .8));
    crumbs.forEach(c => { const ph = (t * c.v + c.ph) % 1; c.c.setAttribute('cx', f1(CX + c.dx * ph)); c.c.setAttribute('cy', f1(CY - 40 + ph * ph * (R + 60))); c.c.setAttribute('opacity', f1((1 - ph) * clamp(k * 2 - .3))) });
    dust.forEach(g => { const ph = (t * g.v + g.ph) % 1; g.c.setAttribute('cx', f1(g.x + Math.sin(t * 2 + g.sw) * 14)); g.c.setAttribute('cy', f1(-80 + ph * 720)); g.c.setAttribute('opacity', f1(Math.sin(ph * 3.14) * .85)) });
    spk.forEach(s => { const sc = Math.abs(Math.sin(t * 2.2 + s.i * 1.7)); s.g.setAttribute('transform', `translate(${s.x},${s.y}) scale(${f1(.3 + sc)}) rotate(${f1(t * 40)})`); s.g.setAttribute('opacity', f1(.25 + .7 * sc)) });
    if (o.timer) relojU(q('.tim'), lt, .25, D * .55, 790, 40, o.timer.to, o.timer.unit);
  };
};

// ---- PROPORCIÓN: tabletas de chocolate frente a jarra de nata, y la bola que sale (firme o blanda) ----
function tableta(parent, x, y, rot) {
  const o = mk('g', {}, parent), g = mk('g', { transform: `translate(${x},${y}) rotate(${rot})` }, o);
  mk('rect', { x: -84, y: -116, width: 168, height: 232, rx: 16, fill: '#4a2412', stroke: '#1f0e06', 'stroke-width': 6 }, g);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) { mk('rect', { x: -70 + c * 72, y: -102 + r * 70, width: 68, height: 64, rx: 9, fill: '#6a3920', stroke: '#2e160a', 'stroke-width': 3 }, g); mk('rect', { x: -62 + c * 72, y: -95 + r * 70, width: 40, height: 8, rx: 4, fill: '#fff', opacity: .22 }, g) }
  return o;
}
function jarraS(id) {
  return `<path d="M-62,-104 L-86,-122 L-56,-126 L60,-126 L50,96 Q0,112 -50,96Z" fill="rgba(255,255,255,.16)" stroke="#fff" stroke-width="6" stroke-linejoin="round"/>
  <path class="jl" d="M-58,-58 L57,-58 L50,96 Q0,112 -50,96Z" fill="url(#cm${id})"/><path d="M58,-80 C128,-80 128,36 54,36" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round"/><rect x="-40" y="-40" width="12" height="110" rx="6" fill="#fff" opacity=".7"/>`;
}
ILL.ratio = (box, o) => {
  const id = ++uid, T = o.top || 800, bad = !!o.bad, col = bad ? '#ff6a5a' : '#E8B96A';
  const tag = (cls, x, s) => `<g class="${cls}"><circle r="56" fill="${cls === 'n1' ? '#E8B96A' : '#FFF1DC'}" stroke="#2c160d" stroke-width="6"/><text y="20" text-anchor="middle" font-family="Inter" font-weight="800" font-size="56" fill="#2c160d">${s}</text></g>`;
  box.innerHTML = `<svg viewBox="0 0 900 600" style="position:absolute;left:20px;top:${T}px;width:1040px;height:693px;overflow:visible">${DEFS(id)}
  <g class="bars"></g><text class="plus" x="470" y="200" text-anchor="middle" font-family="Inter" font-weight="800" font-size="110" fill="#FFF1DC">+</text>
  <g class="jar" transform="translate(690,170)">${jarraS(id)}</g>${tag('n1', 0, bad ? '×1' : '×2')}${tag('n2', 0, '×1')}
  <path class="arr" d="M450,318 L450,362 M426,342 L450,368 L474,342" fill="none" stroke="#FFF1DC" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
  <ellipse class="pud" cx="450" cy="566" rx="130" ry="26" fill="rgba(0,0,0,.4)"/>
  <g class="ball">${trufaS(id, 0, -84, 84, 'ga', 0, true)}</g>
  <g class="res"><rect x="-150" y="-36" width="300" height="72" rx="36" fill="${col}"/><text y="15" text-anchor="middle" font-family="Inter" font-weight="800" font-size="42" fill="#2c160d">${bad ? 'blanda' : 'firme'}</text></g>
  <g class="cross" opacity="0"><path d="M-70,-50 L70,50 M70,-50 L-70,50" fill="none" stroke="#ff4a3d" stroke-width="30" stroke-linecap="round"/></g></svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s);
  const bars = bad ? [tableta(q('.bars'), 230, 170, -6)] : [tableta(q('.bars'), 150, 178, -9), tableta(q('.bars'), 300, 166, 7)];
  const popS = (el, lt, at, x, y) => { const k = p(lt, at, .4), e = eBack(k); el.setAttribute('opacity', clamp(k * 2)); el.setAttribute('transform', `translate(${x},${f1(y + (1 - e) * 40)}) scale(${f1(lerp(.5, 1, e) * 100) / 100})`) };
  return (lt, D, t) => {
    svg.style.opacity = clamp(p(lt, 0, .15));
    bars.forEach((b, i) => { const k = p(lt, .1 + i * .28, .4); b.setAttribute('opacity', clamp(k * 2)); b.setAttribute('transform', `translate(0,${f1((1 - eBack(k)) * -120)})`) });
    const jk = p(lt, bad ? .4 : .75, .4); q('.jar').setAttribute('opacity', clamp(jk * 2)); q('.jar').setAttribute('transform', `translate(690,${f1(170 + (1 - eBack(jk)) * -120)})`);
    q('.plus').setAttribute('opacity', clamp(p(lt, bad ? .3 : .6, .2)));
    popS(q('.n1'), lt, bad ? .5 : .95, bad ? 330 : 400, 60); popS(q('.n2'), lt, bad ? .65 : 1.15, 800, 60);
    const a0 = bad ? 1.0 : 1.5; q('.arr').setAttribute('opacity', clamp(p(lt, a0, .2)));
    const bk = p(lt, a0 + .15, .45), ball = q('.ball'); ball.setAttribute('opacity', clamp(bk * 2));
    let sx = lerp(.4, 1, eBack(bk)), sy = sx;
    if (bad) { const m = eInOut(p(lt, a0 + .7, .9)); sx *= lerp(1, 2.1, m); sy *= lerp(1, .3, m) + Math.sin(t * 5) * .012 * m; q('.pud').setAttribute('rx', f1(130 + 110 * m)) }
    else { sy *= 1 + Math.sin(t * 4) * .012 }
    q('.pud').setAttribute('opacity', clamp(bk * 2));
    ball.setAttribute('transform', `translate(450,566) scale(${sx.toFixed(3)},${sy.toFixed(3)})`);
    popS(q('.res'), lt, a0 + (bad ? 1.3 : .6), 730, 480);
    if (bad) { const k = p(lt, a0 + 1.45, .3); q('.cross').setAttribute('opacity', clamp(k * 2)); q('.cross').setAttribute('transform', `translate(200,490) scale(${f1(lerp(1.7, 1, eOut(k)) * 10) / 10})`) }
  };
};

// ---- BOL: chocolate picado, nata que cae, 1 minuto quieta y remover hasta que brilla ----
ILL.bol = (box, o) => {
  const id = ++uid, T = o.top || 830, BX = 380, BY = 300;
  box.innerHTML = `<svg viewBox="0 0 900 600" style="position:absolute;left:20px;top:${T}px;width:1040px;height:693px;overflow:visible">${DEFS(id)}
  <clipPath id="bc${id}"><ellipse cx="${BX}" cy="${BY + 8}" rx="282" ry="128"/></clipPath>
  <ellipse cx="${BX}" cy="566" rx="250" ry="30" fill="rgba(0,0,0,.45)"/>
  <path d="M${BX - 310},${BY} C${BX - 300},470 ${BX - 150},562 ${BX},562 C${BX + 150},562 ${BX + 300},470 ${BX + 310},${BY}Z" fill="url(#ce${id})" stroke="#8d7146" stroke-width="6"/>
  <ellipse cx="${BX}" cy="${BY}" rx="310" ry="146" fill="#f6e7cc" stroke="#8d7146" stroke-width="6"/><ellipse cx="${BX}" cy="${BY + 8}" rx="282" ry="128" fill="#a88a5e"/>
  <g clip-path="url(#bc${id})"><ellipse cx="${BX}" cy="${BY + 60}" rx="290" ry="110" fill="#8a6c44"/><g class="chk"></g>
  <ellipse class="crm" cx="${BX}" cy="${BY + 22}" rx="290" ry="120" fill="url(#cm${id})" opacity="0"/>
  <g class="mix" opacity="0"><ellipse cx="${BX}" cy="${BY + 22}" rx="290" ry="120" fill="url(#ga${id})"/><g class="swl" fill="none" stroke-linecap="round"></g><ellipse cx="${BX - 90}" cy="${BY - 30}" rx="120" ry="20" fill="#fff" opacity=".3" transform="rotate(-8 ${BX - 90} ${BY - 30})"/></g></g>
  <path class="strm" fill="none" stroke="url(#cm${id})" stroke-width="22" stroke-linecap="round" opacity="0"/>
  <g class="spn" opacity="0"><path d="M0,0 L120,-300" stroke="#c9a57a" stroke-width="26" stroke-linecap="round"/><path d="M0,0 L120,-300" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".35" transform="translate(-6,-2)"/></g>
  <g class="jar" opacity="0">${jarraS(id)}</g>${relojS}</svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s);
  const chk = [...Array(46)].map((_, i) => { const a = rnd() * 6.28, d = Math.sqrt(rnd()), x = BX + Math.cos(a) * d * 245, y = BY + 22 + Math.sin(a) * d * 96, s = 22 + rnd() * 20, r = rnd() * 360;
    const g = mk('g', {}, q('.chk')), g2 = mk('g', { transform: `translate(${f1(x)},${f1(y)}) rotate(${f1(r)})` }, g);
    mk('path', { d: `M${f1(-s)},${f1(-s * .6)} L${f1(s * .7)},${f1(-s * .8)} L${f1(s)},${f1(s * .5)} L${f1(-s * .5)},${f1(s * .8)}Z`, fill: ['#4a2412', '#5e3019', '#3a1b0c'][i % 3], stroke: '#1f0e06', 'stroke-width': 3, 'stroke-linejoin': 'round' }, g2);
    mk('path', { d: `M${f1(-s * .6)},${f1(-s * .35)} L${f1(s * .4)},${f1(-s * .5)}`, stroke: '#fff', 'stroke-width': 4, opacity: .22, 'stroke-linecap': 'round' }, g2); return { g, d: rnd() } });
  const swl = [...Array(3)].map((_, i) => mk('path', { stroke: '#fff3df', 'stroke-width': 16 - i * 3 }, q('.swl')));
  return (lt, D, t) => {
    svg.style.opacity = clamp(p(lt, 0, .2)); svg.style.transform = `translateY(${(1 - eBack(p(lt, 0, .5))) * 80}px)`;
    if (o.chunks === 'drop') chk.forEach(c => { const k = p(lt, .15 + c.d * D * .4, .3); c.g.setAttribute('opacity', k > 0 ? 1 : 0); c.g.setAttribute('transform', `translate(0,${f1((1 - eOut(k)) * -420)})`) });
    const jar = q('.jar');
    if (o.pour) {
      const a0 = D * .05, pk = eInOut(p(lt, a0, .35)), back = eInOut(p(lt, D * .34, .35)), tk = pk * (1 - back), pouring = p(lt, a0 + .3, D * .26);
      jar.setAttribute('opacity', 1 - p(lt, D * .42, .25)); jar.setAttribute('transform', `translate(${f1(lerp(800, 730, tk))},${f1(lerp(330, 100, tk))}) rotate(${f1(-72 * tk)})`);
      const on = pouring > 0 && pouring < 1 && tk > .9; q('.strm').setAttribute('opacity', on ? 1 : 0);
      q('.strm').setAttribute('d', `M622,128 Q${f1(560 + Math.sin(t * 9) * 4)},150 ${f1(470)},${f1(lerp(160, 318, clamp(pouring * 6)))}`);
      svg.querySelector('.jl').setAttribute('transform', `scale(1,${f1(1 - pouring * .85)})`);
      q('.crm').setAttribute('opacity', f1(eOut(pouring)));
    } else if (o.jug) { const k = p(lt, D * .5, .4); jar.setAttribute('opacity', clamp(k * 2)); jar.setAttribute('transform', `translate(800,${f1(330 + (1 - eBack(k)) * 60)}) scale(${f1(lerp(.6, 1, eBack(k)) * 100) / 100})`) }
    if (o.timer) { const g = q('.tim'), a0 = D * .3; relojU(g, lt, a0, D * .22, 120, 120, 1, 'm1'); if (lt > D * .6) g.setAttribute('opacity', 1 - p(lt, D * .6, .25)) }
    if (o.stir) {
      const a0 = D * .57, k = p(lt, a0, D * .36), ang = (lt - a0) * 7, rr = lerp(30, 170, k);
      q('.mix').setAttribute('opacity', f1(eInOut(clamp(k * 1.5))));
      swl.forEach((s, i) => { let d = ''; for (let j = 0; j <= 26; j++) { const aa = ang + i * 2.1 - j * .2, r = rr * (1 - j / 34) * (1 + i * .25); d += (j ? ' L' : 'M') + f1(BX + Math.cos(aa) * r * 1.5) + ',' + f1(BY + 22 + Math.sin(aa) * r * .62) } s.setAttribute('d', d); s.setAttribute('opacity', f1((1 - k) * .9 * clamp(k * 8))) });
      const sp = q('.spn'); sp.setAttribute('opacity', clamp(p(lt, a0 - .1, .2))); sp.setAttribute('transform', `translate(${f1(BX + Math.cos(ang) * rr * 1.2)},${f1(BY + 22 + Math.sin(ang) * rr * .5)})`);
    }
  };
};

// ---- CAZO: la nata rompe a hervir por el borde ----
ILL.cazo = (box, o) => {
  const id = ++uid, T = o.top || 780;
  box.innerHTML = `<svg viewBox="0 0 900 600" style="position:absolute;left:20px;top:${T}px;width:1040px;height:693px;overflow:visible">${DEFS(id)}
  <g class="fl"></g><rect x="150" y="540" width="460" height="22" rx="11" fill="#1a1a1e"/>
  <g transform="rotate(-7 660 300)"><rect x="640" y="282" width="236" height="40" rx="20" fill="#1d1f24" stroke="#3b3f47" stroke-width="5"/></g>
  <path d="M100,250 L128,470 Q380,560 632,470 L660,250Z" fill="url(#st${id})" stroke="#4d545c" stroke-width="6" stroke-linejoin="round"/>
  <ellipse cx="380" cy="250" rx="280" ry="112" fill="#dfe4e9" stroke="#4d545c" stroke-width="6"/><ellipse cx="380" cy="258" rx="256" ry="96" fill="#5d646c"/>
  <ellipse cx="380" cy="270" rx="250" ry="88" fill="url(#cm${id})"/><ellipse cx="300" cy="244" rx="120" ry="16" fill="#fff" opacity=".7"/>
  <g class="bub"></g><g class="steam" fill="none" stroke="#fff" stroke-linecap="round"></g></svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s);
  const bub = [...Array(22)].map((_, i) => { const a = i / 22 * 6.28 + rnd() * .2, rr = .82 + rnd() * .12; return { c: mk('circle', { fill: '#fffdf6', stroke: '#c9b48c', 'stroke-width': 3 }, q('.bub')), x: 380 + Math.cos(a) * 250 * rr, y: 270 + Math.sin(a) * 88 * rr, d: rnd(), ph: rnd() * 6.28, s: 9 + rnd() * 9 } });
  const fl = [...Array(6)].map((_, i) => mk('path', { fill: i % 2 ? '#ffb347' : '#ff7a2e' }, q('.fl')));
  const steam = [...Array(3)].map(() => mk('path', {}, q('.steam')));
  return (lt, D, t) => {
    svg.style.opacity = clamp(p(lt, 0, .2)); svg.style.transform = `translateY(${(1 - eBack(p(lt, 0, .5))) * 80}px)`;
    const k = p(lt, D * .2, D * .55), off = p(lt, D * .86, .2);
    fl.forEach((f, i) => { const x = 200 + i * 72, hh = (48 + Math.sin(t * 13 + i * 2) * 14) * (1 - off); f.setAttribute('d', `M${x - 24},540 Q${x - 26},${f1(540 - hh * .5)} ${x},${f1(540 - hh)} Q${x + 26},${f1(540 - hh * .5)} ${x + 24},540Z`); f.setAttribute('opacity', 1 - off) });
    bub.forEach(b => { const on = clamp((k - b.d * .8) * 6), pu = .55 + .45 * Math.abs(Math.sin(t * 6 + b.ph)); b.c.setAttribute('cx', f1(b.x)); b.c.setAttribute('cy', f1(b.y)); b.c.setAttribute('r', f1(b.s * on * pu)); b.c.setAttribute('opacity', on) });
    steam.forEach((s, i) => { s.setAttribute('d', steamD(260 + i * 120, 230, i, t * 1.2, 240)); s.setAttribute('opacity', f1((.1 + .08 * Math.sin(t * 1.4 + i)) * (.3 + k))); s.setAttribute('stroke-width', 18 + i * 4) });
  };
};

// ---- NEVERA: la ganache en una fuente baja pasa de brillante a firme; frío y reloj de 2 h ----
ILL.nevera = (box, o) => {
  const id = ++uid, T = o.top || 800;
  box.innerHTML = `<svg viewBox="0 0 900 600" style="position:absolute;left:20px;top:${T}px;width:1040px;height:693px;overflow:visible">${DEFS(id)}
  <ellipse class="cold" cx="450" cy="400" rx="470" ry="230" fill="#7fc4ff" opacity="0"/>
  <ellipse cx="450" cy="560" rx="380" ry="30" fill="rgba(0,0,0,.45)"/>
  <path d="M120,300 L780,300 L720,540 Q450,566 180,540Z" fill="url(#ce${id})" stroke="#8d7146" stroke-width="6" stroke-linejoin="round"/>
  <rect x="90" y="240" width="720" height="120" rx="60" fill="#f6e7cc" stroke="#8d7146" stroke-width="6"/>
  <rect x="118" y="258" width="664" height="84" rx="42" fill="url(#ga${id})"/><rect class="mat" x="118" y="258" width="664" height="84" rx="42" fill="#55301b" opacity="0"/>
  <rect class="hi" x="170" y="272" width="330" height="14" rx="7" fill="#fff" opacity=".5"/>
  <g class="fro" stroke="#eaf6ff" stroke-width="5" stroke-linecap="round" fill="none"></g>
  <g class="snow" stroke="#d8eeff" stroke-width="5" stroke-linecap="round"></g>${relojS}
  <g class="ok" opacity="0"><circle r="50" fill="#E8B96A" stroke="#2c160d" stroke-width="6"/><path d="M-22,2 L-6,18 L24,-16" fill="none" stroke="#2c160d" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/></g></svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s);
  const star = (parent, s) => { const g = mk('g', {}, parent); for (let i = 0; i < 3; i++) mk('path', { d: `M${-s},0 L${s},0 M${-s * .6},${-s * .3} L${-s * .75},0 L${-s * .6},${s * .3} M${s * .6},${-s * .3} L${s * .75},0 L${s * .6},${s * .3}`, transform: `rotate(${i * 60})`, fill: 'none' }, g); return g };
  const snow = [...Array(11)].map((_, i) => ({ g: star(q('.snow'), 16 + rnd() * 16), x: 40 + rnd() * 820, y: rnd() * 560, v: 30 + rnd() * 40, ph: rnd() * 6.28 }));
  return (lt, D, t) => {
    svg.style.opacity = clamp(p(lt, 0, .2)); svg.style.transform = `translateY(${(1 - eBack(p(lt, 0, .5))) * 80}px)`;
    const k = relojU(q('.tim'), lt, .2, D * .55, 740, 110, 2, 'h');
    q('.cold').setAttribute('opacity', f1((.1 + .04 * Math.sin(t * 2)) * clamp(p(lt, .1, .5)) * 10) / 10);
    q('.mat').setAttribute('opacity', f1(k * .75)); q('.hi').setAttribute('opacity', f1(.5 * (1 - k * .8)));
    snow.forEach(s => { const y = (s.y + t * s.v) % 600 - 20; s.g.setAttribute('transform', `translate(${f1(s.x + Math.sin(t + s.ph) * 20)},${f1(y)}) rotate(${f1(t * 30 + s.ph * 50)})`); s.g.setAttribute('opacity', f1(Math.sin(clamp(y / 580) * 3.14) * .8 * clamp(p(lt, .1, .4)))) });
    const ok = p(lt, .35 + D * .55 + .1, .35); q('.ok').setAttribute('opacity', clamp(ok * 2)); q('.ok').setAttribute('transform', `translate(450,300) scale(${f1(lerp(.4, 1.5, eBack(ok)) * 10) / 10})`);
  };
};

// ---- BOLEAR Y REBOZAR: la bola brillante cae al cacao, rueda, sale mate y se va al montón ----
ILL.bolear = (box, o) => {
  const id = ++uid, T = o.top || 830, R = 66, SL = [[620, 486], [770, 486], [695, 372], [545, 372]];
  let h = `<svg viewBox="0 0 900 600" style="position:absolute;left:20px;top:${T}px;width:1040px;height:693px;overflow:visible">${DEFS(id)}
  <ellipse cx="270" cy="556" rx="270" ry="30" fill="rgba(0,0,0,.45)"/>
  <ellipse cx="270" cy="490" rx="270" ry="84" fill="url(#cm${id})" stroke="#E8B96A" stroke-width="6"/><ellipse cx="270" cy="484" rx="216" ry="58" fill="#6a3b20" stroke="#3a1d0f" stroke-width="5"/><g class="spk2"></g>
  <g class="puff"></g>`;
  for (let i = 0; i < 4; i++) h += `<g class="b b${i}" opacity="0"><g class="ga">${trufaS(id, 0, 0, R, 'ga', 0, true)}</g><g class="co">${trufaS(id, 0, 0, R, 'co', i + 1, true)}</g></g>`;
  box.innerHTML = h + '</svg>';
  const svg = box.firstChild, q = s => svg.querySelector(s);
  for (let i = 0; i < 40; i++) { const a = rnd() * 6.28, d = Math.sqrt(rnd()); mk('circle', { cx: f1(270 + Math.cos(a) * d * 200), cy: f1(484 + Math.sin(a) * d * 50), r: f1(2 + rnd() * 4), fill: i % 2 ? '#a56a3d' : '#3a1d0f', opacity: .7 }, q('.spk2')) }
  const balls = [...Array(4)].map((_, i) => ({ g: q('.b' + i), ga: q('.b' + i + ' .ga'), co: q('.b' + i + ' .co') }));
  const puff = [...Array(10)].map((_, i) => ({ c: mk('circle', { r: 7, fill: '#a56a3d' }, q('.puff')), a: i / 10 * 6.28 }));
  return (lt, D, t) => {
    svg.style.opacity = clamp(p(lt, 0, .2)); svg.style.transform = `translateY(${(1 - eBack(p(lt, 0, .5))) * 80}px)`;
    const P = Math.max(.8, (D - .5) / 4.3); let pf = 0;
    balls.forEach((b, i) => {
      const u = (lt - .25 - i * P) / P; if (u <= 0) { b.g.setAttribute('opacity', 0); return }
      const [sx, sy] = SL[i]; let x = 270, y, sc = 1, coat = 0, rot = 0;
      if (u < .22) { const k = u / .22; y = 150; sc = lerp(.3, 1, eBack(k)); rot = t * 300 }
      else if (u < .4) { const k = (u - .22) / .18; y = lerp(150, 440, k * k) }
      else if (u < .72) { const k = (u - .4) / .32; x = 270 + Math.sin(k * 6.28) * 90; y = 440; rot = Math.sin(k * 6.28) * 120; coat = clamp(k * 1.6); if (k < .3) pf = Math.max(pf, 1 - k / .3) }
      else { const k = eInOut(clamp((u - .72) / .28)); x = lerp(270, sx, k); y = lerp(440, sy, k) - Math.sin(k * 3.14) * 190; coat = 1; rot = k * 360 }
      b.g.setAttribute('opacity', 1); b.g.setAttribute('transform', `translate(${f1(x)},${f1(y)}) scale(${sc.toFixed(2)}) rotate(${f1(rot)})`);
      b.co.setAttribute('opacity', f1(coat)); b.ga.setAttribute('opacity', coat >= 1 ? 0 : 1);
    });
    puff.forEach(c => { c.c.setAttribute('cx', f1(270 + Math.cos(c.a) * (60 + (1 - pf) * 90))); c.c.setAttribute('cy', f1(470 + Math.sin(c.a) * 20 - (1 - pf) * 50)); c.c.setAttribute('opacity', f1(pf * .8)) });
  };
};
