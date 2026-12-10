// Día 12 (versión larga) · Tortilla de patatas chips — ilustraciones y fondo propios (parten de las de la versión corta).
// Escenas: las estándar del formato largo (hook, ingredients, step, timeline, outro).
// Se ejecuta dentro de engine.html con acceso a sus helpers (mk, div, pop, p, lerp, eBack, eOut, eInOut, rnd, hexMix, steamD, md, chipHTML, ILL, SCENES…)

// ---- una patata chip ----
function chipG(parent, x, y, s, rot) {
  const outer = mk('g', {}, parent), g = mk('g', { transform: `translate(${x},${y}) rotate(${rot}) scale(${s})` }, outer);
  mk('ellipse', { cx: 0, cy: 0, rx: 46, ry: 33, fill: '#f7d66e', stroke: '#cf962a', 'stroke-width': 4 }, g);
  mk('path', { d: 'M-30,-8 Q0,-26 30,-8', fill: 'none', stroke: '#fff4c8', 'stroke-width': 6, 'stroke-linecap': 'round', opacity: .85 }, g);
  mk('path', { d: 'M-28,12 Q0,26 28,12', fill: 'none', stroke: '#dba63a', 'stroke-width': 5, 'stroke-linecap': 'round', opacity: .8 }, g);
  return outer;
}
const CHIP_HTML = '<svg viewBox="-60 -45 120 90" width="120" height="90"><ellipse rx="46" ry="33" fill="#f7d66e" stroke="#cf962a" stroke-width="4"/><path d="M-30,-8 Q0,-26 30,-8" fill="none" stroke="#fff4c8" stroke-width="6" stroke-linecap="round"/></svg>';

// ---- fondo: chips que flotan despacio ----
const DECO = document.getElementById('deco');
const bgChips = [...Array(16)].map(() => ({ d: div('chipbg', CHIP_HTML, null, DECO), x: rnd() * 1080, y: rnd() * 1920, v: 26 + rnd() * 40, ph: rnd() * 6.28, sp: (rnd() - .5) * 50, s: .6 + rnd() * .9 }));
window.ON_RENDER = t => {
  for (const b of bgChips) {
    const y = ((b.y - t * b.v) % 2100 + 2100) % 2100 - 100;
    b.d.style.transform = `translate(${b.x + Math.sin(t * .7 + b.ph) * 30 - 60}px,${y}px) rotate(${b.ph * 57 + t * b.sp}deg) scale(${b.s})`;
  }
};

// ---- esfera con cifra (Inter 800) ----
function dial(svg, x, y, col, label, arc) {
  const g = mk('g', { opacity: 0 }, svg);
  mk('circle', { r: 104, fill: 'rgba(4,22,29,.95)', stroke: arc ? 'rgba(255,247,224,.28)' : col, 'stroke-width': arc ? 15 : 12 }, g);
  const a = arc ? mk('circle', { r: 104, fill: 'none', stroke: col, 'stroke-width': 15, 'stroke-linecap': 'round', transform: 'rotate(-90)', 'stroke-dasharray': 654, 'stroke-dashoffset': 654 }, g) : null;
  const tx = mk('text', { y: 14, 'text-anchor': 'middle', 'font-family': 'Inter', 'font-weight': 800, 'font-size': 60, fill: col }, g);
  const lb = mk('text', { y: 54, 'text-anchor': 'middle', 'font-family': 'Inter', 'font-weight': 800, 'font-size': 23, fill: '#FFF7E0', 'letter-spacing': 2 }, g); lb.textContent = label;
  return { g, a, tx, lb, show(lt, at) { const k = eBack(p(lt, at, .4)); g.setAttribute('opacity', clamp(p(lt, at, .2))); g.setAttribute('transform', `translate(${x},${y}) scale(${lerp(.5, 1, k)})`) },
    lap(k) { a.setAttribute('stroke-dashoffset', 654 * (1 - k)); tx.textContent = k >= 1 ? '1 min' : '0:' + String(Math.floor(k * 60)).padStart(2, '0') } };
}

// ---- TORTILLA terminada en su plato: cuña que sale, interior jugoso, vapor ----
const TC = { x: 450, y: 300, rx: 330, ry: 122, h: 74 };
const ept = (a, dy = 0) => [TC.x + TC.rx * Math.cos(a), TC.y + TC.ry * Math.sin(a) + dy];
const arcP = (a0, a1, dy = 0, n = 48) => [...Array(n + 1)].map((_, i) => ept(lerp(a0, a1, i / n), dy));
const poly = pts => 'M' + pts.map(q => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join(' L') + 'Z';
ILL.tortilla = (box, o) => {
  const id = ++uid, T = o.top || 800, Wd = o.w || 900, X = o.left ?? (1080 - Wd) / 2, h = TC.h, PI = Math.PI;
  const a1 = .92, a2 = 1.72, am = (a1 + a2) / 2, cut = !!o.cut;
  const C = [TC.x, TC.y], C2 = [TC.x, TC.y + h], A = ept(a1), A2 = ept(a1, h), B = ept(a2), B2 = ept(a2, h);
  const topMain = cut ? poly([C, ...arcP(a2, a1 + 2 * PI, 0, 120)]) : poly(arcP(0, 2 * PI, 0, 120));
  const strip = (x0, x1) => poly([...arcP(x0, x1), ...arcP(x0, x1, h).reverse()]);
  const sideMain = cut ? strip(0, a1) + ' ' + strip(a2, PI) : strip(0, PI);
  const topW = poly([C, ...arcP(a1, a2)]), sideW = strip(a1, a2);
  // textura del dorado (la misma para la tortilla y la cuña, para que casen)
  let tex = '';
  for (let i = 0; i < 26; i++) { const a = rnd() * 6.28, r = Math.sqrt(rnd()) * .92, x = TC.x + Math.cos(a) * r * TC.rx, y = TC.y + Math.sin(a) * r * TC.ry;
    tex += `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${(26 + rnd() * 46).toFixed(0)}" ry="${(9 + rnd() * 15).toFixed(0)}" fill="${i % 3 ? '#c57a1c' : '#a85f12'}" opacity="${(.22 + rnd() * .28).toFixed(2)}" transform="rotate(${(rnd() * 50 - 25).toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})"/>` }
  for (let i = 0; i < 16; i++) { const a = rnd() * 6.28, r = Math.sqrt(rnd()) * .85, x = TC.x + Math.cos(a) * r * TC.rx, y = TC.y + Math.sin(a) * r * TC.ry;
    tex += `<path d="M${(x - 26).toFixed(0)},${y.toFixed(0)} q26,${i % 2 ? -16 : 14} 52,0" fill="none" stroke="#ffe9a0" stroke-width="7" stroke-linecap="round" opacity=".6"/>` }
  tex += `<ellipse cx="350" cy="232" rx="170" ry="26" fill="#fff" opacity=".2" transform="rotate(-6 350 232)"/>`;
  const wallLines = (P, P2) => [1, 2, 3, 4].map(j => `<path d="M${C[0]},${C[1] + h * j / 5} L${P[0].toFixed(1)},${(P[1] + h * j / 5).toFixed(1)}" stroke="#e2a530" stroke-width="5" opacity=".55" stroke-linecap="round"/>`).join('');
  const mdx = Math.cos(am) * TC.rx, mdy = Math.sin(am) * TC.ry, ml = Math.hypot(mdx, mdy), ux = mdx / ml, uy = mdy / ml;
  const F = ept(am, h);
  box.innerHTML = `<svg viewBox="0 0 900 600" style="position:absolute;left:${X}px;top:${T}px;width:${Wd}px;height:${Wd * 2 / 3}px;overflow:visible;transform-origin:50% 55%">
  <defs><radialGradient id="tt${id}" cx=".42" cy=".36" r=".75"><stop offset="0" stop-color="#ffd564"/><stop offset=".6" stop-color="#f0ac34"/><stop offset="1" stop-color="#d48820"/></radialGradient>
  <linearGradient id="ts${id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#eeb244"/><stop offset="1" stop-color="#b9761c"/></linearGradient>
  <linearGradient id="tw${id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff3b8"/><stop offset="1" stop-color="#ffd257"/></linearGradient>
  <linearGradient id="tk${id}" x1="0" x2="1"><stop offset="0" stop-color="#aab2ba"/><stop offset=".45" stop-color="#f4f6f8"/><stop offset="1" stop-color="#9099a2"/></linearGradient>
  <clipPath id="tm${id}"><path d="${topMain}"/></clipPath><clipPath id="tq${id}"><path d="${topW}"/></clipPath></defs>
  <ellipse cx="450" cy="486" rx="450" ry="150" fill="rgba(0,0,0,.4)"/>
  <ellipse cx="450" cy="392" rx="444" ry="172" fill="#f6f1e8" stroke="#cfc6b6" stroke-width="5"/>
  <ellipse cx="450" cy="386" rx="396" ry="148" fill="none" stroke="#1d6076" stroke-width="7" opacity=".55"/>
  <ellipse cx="450" cy="${TC.y + h + 10}" rx="346" ry="132" fill="rgba(0,0,0,.2)"/>
  <path d="${sideMain}" fill="url(#ts${id})" stroke="#9a5f14" stroke-width="5" stroke-linejoin="round"/>
  ${cut ? `<path d="${poly([C2, A2, ...arcP(a1, a2, h), B2])}" fill="rgba(60,40,10,.22)"/>
  <path d="${poly([C, A, A2, C2])}" fill="url(#tw${id})" stroke="#c98a22" stroke-width="4" stroke-linejoin="round"/>${wallLines(A, A2)}
  <path d="${poly([C, B, B2, C2])}" fill="#ffe593" stroke="#c98a22" stroke-width="4" stroke-linejoin="round"/>${wallLines(B, B2)}
  <g class="ooze" opacity="0"><path class="oz" fill="#ffc933" stroke="#e09a1c" stroke-width="3"/><ellipse class="ozh" rx="16" ry="5" fill="#fff" opacity=".6"/></g>` : ''}
  <path d="${topMain}" fill="url(#tt${id})" stroke="#9a5f14" stroke-width="5" stroke-linejoin="round"/><g clip-path="url(#tm${id})">${tex}</g>
  ${cut ? `<g class="wedge"><path d="${poly([[C2[0] - ux * 30, C2[1] - uy * 30 + 8], [A2[0] + 34, A2[1] + 16], [F[0] + ux * 70, F[1] + uy * 70 + 8], [B2[0] - 30, B2[1] + 22]])}" fill="url(#tk${id})" stroke="#7d8690" stroke-width="4" stroke-linejoin="round"/>
  <path d="M${(F[0] + ux * 50).toFixed(0)},${(F[1] + uy * 50 + 8).toFixed(0)} l150,70" stroke="#16323c" stroke-width="34" stroke-linecap="round"/><path d="M${(F[0] + ux * 50).toFixed(0)},${(F[1] + uy * 50 + 8).toFixed(0)} l44,21" stroke="url(#tk${id})" stroke-width="22" stroke-linecap="round"/>
  <path d="${sideW}" fill="url(#ts${id})" stroke="#9a5f14" stroke-width="5" stroke-linejoin="round"/>
  <path d="${topW}" fill="url(#tt${id})" stroke="#9a5f14" stroke-width="5" stroke-linejoin="round"/><g clip-path="url(#tq${id})">${tex}</g></g>` : ''}
  <g class="steam" fill="none" stroke="#fff" stroke-linecap="round"></g></svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s), wedge = q('.wedge'), ooze = q('.ooze');
  const steam = [...Array(4)].map(() => mk('path', {}, q('.steam')));
  const O1 = [lerp(C2[0], A2[0], .45), lerp(C2[1], A2[1], .45)];
  return (lt, D, t) => {
    const ins = o.instant, ent = eBack(p(lt, 0, .5));
    svg.style.opacity = ins ? 1 : clamp(p(lt, 0, .2));
    svg.style.transform = ins ? `scale(${lerp(1, 1.08, p(lt, 0, 2.6))})` : `translateY(${(1 - ent) * 90}px) scale(${lerp(1, o.zoom ? 1.08 : 1.04, p(lt, 0, D))})`;
    steam.forEach((pp, i) => { pp.setAttribute('d', steamD(250 + i * 130, 200, i, t * 1.3, 230)); pp.setAttribute('opacity', (.2 + .09 * Math.sin(t * 1.5 + i)) * (o.steam ?? 0)); pp.setAttribute('stroke-width', 18 + i * 4) });
    if (!cut) return;
    const k = o.cut === 'out' ? 1 : ins ? .14 + .86 * eInOut(p(lt, .05, 1.2)) : eInOut(p(lt, .35, 1.1));
    const w = Math.sin(t * 3) * 4 * k;
    wedge.setAttribute('transform', `translate(${(ux * 150 * k + 14 * k).toFixed(1)},${(uy * 150 * k + w).toFixed(1)}) rotate(${(-5 * k).toFixed(2)} ${F[0].toFixed(0)} ${F[1].toFixed(0)})`);
    // el huevo jugoso que asoma por el corte
    const z = o.ooze ? eOut(p(k, .7, .3)) * (.75 + .25 * eInOut(p(lt, .8, 2.5))) : ins ? .5 * p(k, .8, .2) : 0;
    ooze.setAttribute('opacity', z > 0 ? 1 : 0);
    const ow = 46 + 44 * z, od = 14 + 44 * z;
    q('.oz').setAttribute('d', `M${O1[0] - ow},${O1[1] - 12} Q${O1[0] - ow * .7},${O1[1] + od * .7} ${O1[0] - 6},${O1[1] + od} Q${O1[0] + ow * .9},${O1[1] + od * .9} ${O1[0] + ow},${O1[1] + 6 + 20 * z} L${O1[0] + ow},${O1[1] - 4}Z`);
    q('.ozh').setAttribute('cx', O1[0] + 4); q('.ozh').setAttribute('cy', O1[1] + od * .55); q('.ozh').setAttribute('opacity', .6 * z);
  };
};

// ---- BOLSA de patatas chips (sin marca) de la que saltan las chips ----
ILL.bolsa = (box, o) => {
  const id = ++uid, T = o.top || 720;
  box.innerHTML = `<svg viewBox="0 0 900 700" style="position:absolute;left:90px;top:${T}px;width:900px;height:700px;overflow:visible">
  <defs><linearGradient id="bg${id}" x1="0" x2="1"><stop offset="0" stop-color="#a8141c"/><stop offset=".3" stop-color="#f25a5a"/><stop offset=".62" stop-color="#d62828"/><stop offset="1" stop-color="#96101a"/></linearGradient></defs>
  <ellipse cx="450" cy="652" rx="400" ry="40" fill="rgba(0,0,0,.4)"/><g class="back"></g>
  <g class="bag"><ellipse cx="0" cy="-212" rx="156" ry="30" fill="#5c0b10"/><g class="peek"></g>
  <path d="M-160,-212 Q-190,0 -168,216 L168,216 Q190,0 160,-212 Q0,-172 -160,-212Z" fill="url(#bg${id})" stroke="#7c0c13" stroke-width="5" stroke-linejoin="round"/>
  <rect x="-170" y="206" width="340" height="36" rx="6" fill="#96101a" stroke="#7c0c13" stroke-width="4"/><g class="crimp"></g>
  <rect x="-128" y="-150" width="24" height="330" rx="12" fill="#fff" opacity=".2"/>
  <ellipse cx="6" cy="14" rx="124" ry="88" fill="#FFD23F" stroke="#fff7e0" stroke-width="7"/>
  <text x="6" y="34" text-anchor="middle" font-family="Inter" font-weight="800" font-size="62" fill="#a8141c" letter-spacing="1">CHIPS</text>
  <text x="6" y="150" text-anchor="middle" font-family="Inter" font-weight="800" font-size="26" fill="#fff7e0" letter-spacing="3">LISAS · FINAS</text></g>
  <g class="front"></g></svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s), bag = q('.bag');
  for (let i = 0; i < 16; i++) mk('path', { d: `M${-160 + i * 21},210 v28`, stroke: '#7c0c13', 'stroke-width': 3, opacity: .6 }, q('.crimp'));
  [[-80, -238, -20], [0, -250, 10], [78, -236, 30], [-30, -226, 60]].forEach(([x, y, r]) => chipG(q('.peek'), x, y, 1, r));
  const fly = [...Array(18)].map((_, i) => { const side = i % 2 ? 1 : -1, ex = 450 + side * (120 + rnd() * 300), front = i % 3 !== 0;
    return { g: chipG(front ? q('.front') : q('.back'), 0, 0, .95 + rnd() * .5, 0), sx: 450 + (rnd() - .5) * 180, sy: 195, ex, ey: (front ? 612 : 580) + rnd() * 44, hgt: (150 + rnd() * 130) * (o.hk ?? 1), at: .28 + i * .07, r0: rnd() * 360, spin: side * (200 + rnd() * 300) } });
  return (lt, D, t) => {
    svg.style.opacity = clamp(p(lt, 0, .2));
    const ent = eBack(p(lt, 0, .5)), shake = Math.sin(lt * 26) * 4 * (1 - p(lt, .2, 1.5)), sq = 1 + .05 * Math.sin(lt * 26) * (1 - p(lt, .2, 1.5));
    bag.setAttribute('transform', `translate(450,${400 + (1 - ent) * 120}) rotate(${shake.toFixed(2)}) scale(${sq.toFixed(3)},${(2 - sq).toFixed(3)})`);
    fly.forEach(f => { const k = p(lt, f.at, .75); f.g.setAttribute('opacity', k > 0 ? 1 : 0);
      const x = lerp(f.sx, f.ex, k), y = lerp(f.sy, f.ey, k * k) - Math.sin(k * Math.PI) * f.hgt * (1 - k * .35);
      f.g.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${(f.r0 + f.spin * eOut(k)).toFixed(1)})`) });
  };
};

// ---- BOL: huevos que caen (6) y chips (80 g) · batir en horizontal · chips que se empapan 1 min ----
ILL.bol = (box, o) => {
  const id = ++uid, T = o.top || 800, mode = o.mode;
  const BODY = 'M110,180 A340,88 0 0 0 790,180 Q770,410 560,462 L340,462 Q130,410 110,180Z';
  box.innerHTML = `<svg viewBox="0 0 900 600" style="position:absolute;left:90px;top:${T}px;width:900px;height:600px;overflow:visible">
  <defs><linearGradient id="bw${id}" x1="0" x2="1"><stop offset="0" stop-color="#d6cfc2"/><stop offset=".38" stop-color="#ffffff"/><stop offset="1" stop-color="#cbc3b4"/></linearGradient>
  <radialGradient id="be${id}" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="${mode === 'eggs' ? '#fffbe9' : '#ffdc62'}"/><stop offset="1" stop-color="${mode === 'eggs' ? '#f1e3b4' : '#eaa92c'}"/></radialGradient>
  <radialGradient id="by${id}" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#ffc247"/><stop offset="1" stop-color="#ee8400"/></radialGradient>
  <clipPath id="bc${id}"><ellipse cx="450" cy="190" rx="312" ry="72"/></clipPath><clipPath id="bb${id}"><path d="${BODY}"/></clipPath></defs>
  <ellipse cx="450" cy="476" rx="360" ry="42" fill="rgba(0,0,0,.4)"/>
  <ellipse cx="450" cy="180" rx="340" ry="88" fill="#efeae0" stroke="#cfc6b6" stroke-width="4"/>
  <ellipse cx="450" cy="190" rx="312" ry="72" fill="url(#be${id})"/>
  <g clip-path="url(#bc${id})"><g class="strk"></g><ellipse cx="350" cy="150" rx="130" ry="12" fill="#fff" opacity=".3"/></g>
  <g class="in"></g><g clip-path="url(#bc${id})"><ellipse class="soakv" cx="450" cy="190" rx="312" ry="72" fill="#f4bd36" opacity="0"/></g>
  <g class="fork"></g>
  <path d="${BODY}" fill="url(#bw${id})"/><g clip-path="url(#bb${id})"><path d="M100,262 Q450,392 800,262" fill="none" stroke="#1d6076" stroke-width="16"/><path d="M100,292 Q450,420 800,292" fill="none" stroke="#E63946" stroke-width="7"/></g>
  <path d="M110,180 A340,88 0 0 0 790,180" fill="none" stroke="#fff" stroke-width="8"/>
  <g class="arr" opacity="0"><path d="M250,548 H650" stroke="#FFD23F" stroke-width="20" stroke-linecap="round"/><path d="M196,548 l72,-44 v88Z M704,548 l-72,-44 v88Z" fill="#FFD23F"/></g></svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s), inn = q('.in');
  let yolks = [], d1 = null, d2 = null, tagChips = [], strk = [], chips = [], fork = null;
  if (mode === 'eggs') {
    yolks = [[300, 178], [402, 158], [506, 164], [604, 186], [352, 222], [486, 226]].map(([x, y], i) => { const g = mk('g', { opacity: 0 }, inn);
      mk('ellipse', { rx: 62, ry: 40, fill: '#fffdf2', opacity: .9 }, g); mk('ellipse', { rx: 46, ry: 30, fill: `url(#by${id})`, stroke: '#d97800', 'stroke-width': 3 }, g); mk('ellipse', { cx: -14, cy: -10, rx: 14, ry: 6, fill: '#fff', opacity: .7 }, g); return { g, x, y, i } });
    d1 = dial(svg, 128, 0, '#FFD23F', 'HUEVOS');
    if (!o.solo) { d2 = dial(svg, 772, 0, '#FFD23F', 'CHIPS'); tagChips = [[668, 86, -20], [868, 70, 30], [846, -84, 70]].map(([x, y, r]) => chipG(svg, x, y, .9, r)); }
  }
  if (mode === 'beat') {
    strk = [...Array(7)].map((_, i) => ({ e: mk('ellipse', { rx: 60 + rnd() * 50, ry: 6, fill: '#fff0a6', opacity: .55 }, q('.strk')), x: 300 + rnd() * 300, y: 140 + i * 16, ph: rnd() * 2 }));
    fork = q('.fork');
    fork.innerHTML = `<path d="M0,150 Q30,100 70,50 L196,-118" fill="none" stroke="#8d96a0" stroke-width="30" stroke-linecap="round"/><path d="M0,150 Q30,100 70,50 L196,-118" fill="none" stroke="#eef1f4" stroke-width="18" stroke-linecap="round"/>
    <path d="M-34,150 H34 L28,172 H-28Z" fill="#dfe4e9" stroke="#8d96a0" stroke-width="4"/>` + [-27, -9, 9, 27].map(x => `<path d="M${x},170 V232" stroke="#8d96a0" stroke-width="13" stroke-linecap="round"/><path d="M${x},170 V232" stroke="#eef1f4" stroke-width="7" stroke-linecap="round"/>`).join('');
  }
  if (mode === 'soak') {
    chips = [...Array(13)].map((_, i) => { const a = i / 13 * 6.28 + .3, r = .25 + ((i * 37) % 60) / 100; return { g: chipG(inn, 0, 0, 1.05, 0), x: 450 + Math.cos(a) * r * 300, y: 186 + Math.sin(a) * r * 62, r0: rnd() * 360, i } });
    d2 = o.grams ? dial(svg, 772, 0, '#FFD23F', 'CHIPS') : dial(svg, 772, 0, '#FFD23F', 'REPOSO', true);
  }
  return (lt, D, t) => {
    svg.style.opacity = clamp(p(lt, 0, .2)); svg.style.transform = `translateY(${(1 - eBack(p(lt, 0, .5))) * 90}px)`;
    if (mode === 'eggs') {
      let n = 0;
      yolks.forEach(yk => { const at = D * .1 + yk.i * D * .06, k = p(lt, at, .32), land = p(lt, at + .32, .18); if (k >= 1) n++;
        yk.g.setAttribute('opacity', clamp(k * 4));
        yk.g.setAttribute('transform', `translate(${yk.x},${lerp(yk.y - 250, yk.y, k * k).toFixed(1)}) scale(${(1 + .18 * Math.sin(land * Math.PI)).toFixed(3)},${(k < 1 ? 1.25 : 1 - .2 * Math.sin(land * Math.PI)).toFixed(3)})`) });
      d1.show(lt, .15); d1.tx.textContent = n;
      const a2 = D * .56; if (d2) d2.show(lt, a2); if (d2) d2.tx.textContent = Math.round(80 * eOut(p(lt, a2 + .05, .6))) + ' g';
      tagChips.forEach((g, i) => { const k = p(lt, a2 + .15 + i * .1, .3); g.setAttribute('opacity', clamp(k * 2)); g.setAttribute('transform', `translate(0,${((1 - eBack(k)) * -60).toFixed(1)})`) });
    }
    if (mode === 'beat') {
      const on = clamp(p(lt, .25, .3)), sw = Math.sin(lt * 7.5), fx = 450 + sw * 175 * on;
      fork.setAttribute('transform', `translate(${fx.toFixed(1)},${(-18 + Math.abs(sw) * 6).toFixed(1)}) rotate(${(sw * 3).toFixed(2)} 0 190)`);
      strk.forEach(s => s.e.setAttribute('transform', `translate(${(s.x + Math.sin(lt * 7.5 - .5 - s.ph * .3) * 70 * on).toFixed(1)},${s.y})`));
      const ak = clamp(p(lt, .35, .25)); q('.arr').setAttribute('opacity', ak);
      q('.arr').setAttribute('transform', `translate(450,548) scale(${(1 + .07 * Math.sin(lt * 7.5)).toFixed(3)},1) translate(-450,-548)`);
    }
    if (mode === 'soak') {
      const sk = o.grams ? 0 : eInOut(p(lt, D * .3, D * .5));
      chips.forEach(c => { const at = o.pre ? -2 : D * .08 + c.i * D * .04, k = p(lt, at, .4), land = p(lt, at + .4, .2);
        c.g.setAttribute('opacity', clamp(k * 4) * (1 - sk * .12));
        c.g.setAttribute('transform', `translate(${c.x.toFixed(1)},${(lerp(c.y - 250, c.y, k * k) + sk * 9 + Math.sin(t * 2 + c.i) * 2 * sk).toFixed(1)}) rotate(${(c.r0 + (1 - k) * 200).toFixed(1)}) scale(${(1 + .12 * Math.sin(land * Math.PI) - sk * .1).toFixed(3)},${(1 - sk * .3).toFixed(3)})`) });
      q('.soakv').setAttribute('opacity', sk * .5);
      d2.show(lt, .3);
      if (o.grams) d2.tx.textContent = Math.round(80 * eOut(p(lt, D * .1, D * .5))) + ' g'; else d2.lap(eInOut(p(lt, .5, D * .82 - .5)));
    }
  };
};

// ---- SARTÉN: la tortilla se cuaja 1 min, vuelta, 1 min ----
ILL.sarten = (box, o) => {
  const id = ++uid, T = o.top || 760, mode = o.mode || 'full';
  let blot = '';
  for (let i = 0; i < 16; i++) { const a = rnd() * 6.28, r = Math.sqrt(rnd()) * .85, x = Math.cos(a) * r * 250, y = Math.sin(a) * r * 162;
    blot += `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${(26 + rnd() * 40).toFixed(0)}" ry="${(12 + rnd() * 16).toFixed(0)}" fill="${i % 3 ? '#c57a1c' : '#a85f12'}" opacity="${(.25 + rnd() * .3).toFixed(2)}" transform="rotate(${(rnd() * 60 - 30).toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})"/>` }
  box.innerHTML = `<svg viewBox="0 0 900 620" style="position:absolute;left:90px;top:${T}px;width:900px;height:620px;overflow:visible">
  <defs><radialGradient id="pg${id}" cx=".5" cy=".5" r=".55"><stop offset="0" stop-color="#34363b"/><stop offset=".85" stop-color="#1d1e21"/><stop offset="1" stop-color="#45474d"/></radialGradient>
  <radialGradient id="tg${id}" cx=".42" cy=".36" r=".75"><stop offset="0" stop-color="#ffd564"/><stop offset=".6" stop-color="#f0ac34"/><stop offset="1" stop-color="#d48820"/></radialGradient>
  <clipPath id="tc${id}"><ellipse rx="262" ry="172"/></clipPath></defs>
  <ellipse class="fl" cx="400" cy="548" rx="330" ry="56" fill="#ff7a1a" opacity="0"/><ellipse class="fl2" cx="400" cy="552" rx="210" ry="34" fill="#ffd23f" opacity="0"/>
  <rect x="690" y="286" width="290" height="56" rx="28" fill="#0c0d0f" stroke="#33363b" stroke-width="4" transform="rotate(-7 690 314)"/>
  <ellipse cx="400" cy="330" rx="346" ry="236" fill="#0c0d0f"/><ellipse cx="400" cy="318" rx="318" ry="212" fill="url(#pg${id})"/>
  <ellipse cx="320" cy="210" rx="170" ry="30" fill="#fff" opacity=".06"/>
  <g class="oil" opacity="0"><ellipse cx="400" cy="318" rx="150" ry="92" fill="#ffd23f" opacity=".4"/><ellipse cx="350" cy="288" rx="62" ry="13" fill="#fff" opacity=".55"/></g>
  <g class="tor"><ellipse cy="24" rx="262" ry="172" fill="#b9761c"/>
  <g class="raw"><ellipse rx="262" ry="172" fill="#fbe07a" stroke="#d9a63a" stroke-width="5"/><g clip-path="url(#tc${id})" class="rc"></g><ellipse cx="-70" cy="-80" rx="120" ry="20" fill="#fff" opacity=".35"/></g>
  <g class="gold" opacity="0"><ellipse rx="262" ry="172" fill="url(#tg${id})" stroke="#9a5f14" stroke-width="5"/><g clip-path="url(#tc${id})">${blot}</g><ellipse cx="-70" cy="-80" rx="120" ry="18" fill="#fff" opacity=".2"/></g></g>
  <g class="steam" fill="none" stroke="#fff" stroke-linecap="round"></g></svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s);
  for (let i = 0; i < 11; i++) { const a = i / 11 * 6.28, r = .3 + ((i * 41) % 55) / 100; const g = chipG(q('.rc'), Math.cos(a) * r * 240, Math.sin(a) * r * 150, 1.1, rnd() * 360); g.setAttribute('opacity', .75) }
  const steam = [...Array(3)].map(() => mk('path', {}, q('.steam')));
  const dl = dial(svg, 110, 20, '#FFD23F', 'LADO 1', true), tor = q('.tor');
  return (lt, D, t) => {
    svg.style.opacity = clamp(p(lt, 0, .2)); svg.style.transform = `translateY(${(1 - eBack(p(lt, 0, .5))) * 90}px)`;
    const f = .28 + .1 * Math.sin(t * 9) + .05 * Math.sin(t * 23); q('.fl').setAttribute('opacity', f); q('.fl2').setAttribute('opacity', f * .9);
    const fa = mode === 'one' || mode === 'heat' ? 1e9 : mode === 'flip' ? Math.min(1.3, D * .22) : D * .45, fk = p(lt, fa, .7), sy = Math.abs(Math.cos(fk * Math.PI)), lift = Math.sin(fk * Math.PI) * 110;
    const gr = mode === 'one' ? eOut(p(lt, .3, .7)) : 1, ok = mode === 'heat' ? eOut(p(lt, D * .4, .8)) : mode === 'one' ? 1 : 0;
    tor.setAttribute('opacity', mode === 'heat' || gr <= 0 ? 0 : 1);
    q('.oil').setAttribute('opacity', ok > 0 ? 1 : 0); q('.oil').setAttribute('transform', `translate(400,318) scale(${(.25 + 1.05 * ok + .03 * Math.sin(t * 4)).toFixed(3)}) translate(-400,-318)`);
    tor.setAttribute('transform', `translate(400,${(300 - lift).toFixed(1)}) scale(${((1 + .04 * Math.sin(fk * Math.PI)) * Math.max(.02, gr)).toFixed(3)},${(Math.max(.05, sy) * Math.max(.02, gr)).toFixed(3)})`);
    q('.gold').setAttribute('opacity', fk > .5 ? 1 : 0);
    steam.forEach((pp, i) => { pp.setAttribute('d', steamD(260 + i * 140, 170, i, t * 1.5, 260)); pp.setAttribute('opacity', (.16 + .07 * Math.sin(t * 2 + i)) * clamp(p(lt, .3, .6))); pp.setAttribute('stroke-width', 18 + i * 4) });
    if (mode === 'heat') return;
    dl.show(lt, .2);
    if (fk < .5) { dl.lap(mode === 'flip' ? 1 : mode === 'one' ? eInOut(p(lt, 1, D * .93 - 1)) : eInOut(p(lt, .35, fa - .4))); dl.lb.textContent = 'LADO 1' }
    else { dl.lap(eInOut(p(lt, fa + .7, D * .93 - fa - .7))); dl.lb.textContent = 'LADO 2' }
  };
};
