// Día 5 · Croquetas de jamón cremosas — ilustraciones y fondo propios (estilo "taberna").
// Corre dentro de engine.html (helpers: mk, div, pop, p, lerp, eBack, eOut, eInOut, rnd, hexMix, clamp, steamD, NS…)

const CR = { raw: '#F4E4C1', egg: '#F3CF6B', bread: '#E6C084', fried: '#C9792B', deep: '#8E4A17', cream: '#FBF0D6', ham: '#D9707C' };

// ---------- fondo: miga de pan rallado que cae despacio ----------
const crumbs = [];
for (let i = 0; i < 46; i++) {
  const s = 5 + rnd() * 12;
  crumbs.push({ d: div('crumb', null, `width:${s}px;height:${s * (0.6 + rnd() * .5)}px;opacity:${.18 + rnd() * .3};background:${rnd() < .5 ? '#F2B54A' : '#E39A3B'}`, document.getElementById('deco')),
    x: rnd() * 1080, y: rnd() * 1920, v: 18 + s * 3, ph: rnd() * 6.28, r: rnd() * 360 });
}
window.ON_RENDER = t => {
  for (const c of crumbs) {
    const y = ((c.y + t * c.v) % 1980 + 1980) % 1980 - 30;
    c.d.style.transform = `translate(${c.x + Math.sin(t * .7 + c.ph) * 22}px,${y}px) rotate(${c.r + t * 40}deg)`;
  }
};

// ---------- croqueta (cápsula) ----------
// st: 0 masa cruda · 1 huevo · 2 pan · 3 frita (valores intermedios mezclan)
function croqColor(st) {
  const k = [CR.raw, CR.egg, CR.bread, CR.fried];
  const i = Math.min(2, Math.floor(st)), f = st - i;
  return hexMix(k[i], k[i + 1], clamp(f));
}
function croq(g, L, r, st, seedOff = 0, crumbAmt = null) {
  g.innerHTML = '';
  const col = croqColor(st), dark = hexMix(col, '#3a1a08', .45);
  const id = 'cg' + (++uid);
  const defs = mk('defs', {}, g);
  const lg = mk('linearGradient', { id, x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
  mk('stop', { offset: 0, 'stop-color': hexMix(col, '#ffffff', .28) }, lg);
  mk('stop', { offset: .55, 'stop-color': col }, lg);
  mk('stop', { offset: 1, 'stop-color': hexMix(col, '#2a1206', .35) }, lg);
  mk('ellipse', { cx: 0, cy: r * .95, rx: L * .5, ry: r * .22, fill: 'rgba(0,0,0,.22)' }, g);
  mk('rect', { x: -L / 2, y: -r, width: L, height: 2 * r, rx: r, fill: `url(#${id})`, stroke: dark, 'stroke-width': 3 }, g);
  const amt = crumbAmt ?? clamp(st - 1.2);
  if (amt > 0) {
    let s = 77 + seedOff * 13;
    const rr = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646 };
    for (let i = 0; i < 70 * amt; i++) {
      const x = -L / 2 + r * .3 + rr() * (L - r * .6), y = -r * .8 + rr() * r * 1.6;
      mk('circle', { cx: x, cy: y, r: 2.5 + rr() * 4, fill: rr() < .5 ? hexMix(col, '#fff3d0', .35) : hexMix(col, '#3a1a08', .3), opacity: .85 }, g);
    }
  }
  if (st > .6 && st < 1.6) mk('ellipse', { cx: -L * .12, cy: -r * .55, rx: L * .28, ry: r * .14, fill: '#fff', opacity: .45 * (1 - Math.abs(st - 1) * 1.6) }, g);
  mk('ellipse', { cx: -L * .1, cy: -r * .58, rx: L * .3, ry: r * .12, fill: '#fff', opacity: .18 }, g);
}
// media croqueta abierta: dir -1 = cara a la derecha, +1 = cara a la izquierda
function croqHalf(g, L, r, dir) {
  g.innerHTML = '';
  const col = CR.fried, dark = CR.deep, id = 'ch' + (++uid);
  const defs = mk('defs', {}, g);
  const lg = mk('linearGradient', { id, x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
  mk('stop', { offset: 0, 'stop-color': hexMix(col, '#ffffff', .25) }, lg); mk('stop', { offset: .6, 'stop-color': col }, lg); mk('stop', { offset: 1, 'stop-color': dark }, lg);
  const rg = mk('radialGradient', { id: id + 'i', cx: .45, cy: .4, r: .7 }, defs);
  mk('stop', { offset: 0, 'stop-color': '#FFF8E6' }, rg); mk('stop', { offset: 1, 'stop-color': '#EED8A8' }, rg);
  const h = L / 2;
  mk('ellipse', { cx: 0, cy: r * .95, rx: h * .55, ry: r * .2, fill: 'rgba(0,0,0,.22)' }, g);
  const x0 = dir < 0 ? -h / 2 : h / 2, xf = dir < 0 ? h / 2 : -h / 2;   // extremo redondo, cara
  const sweep = dir < 0 ? 0 : 1;
  mk('path', { d: `M${xf},${-r} L${x0 + (dir < 0 ? r : -r)},${-r} A${r},${r} 0 0 ${sweep} ${x0 + (dir < 0 ? r : -r)},${r} L${xf},${r} Z`, fill: `url(#${id})`, stroke: dark, 'stroke-width': 3 }, g);
  let s = 31 + dir * 7; const rr = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646 };
  for (let i = 0; i < 40; i++) mk('circle', { cx: x0 + (xf - x0) * rr() * .85, cy: -r * .8 + rr() * r * 1.6, r: 2.5 + rr() * 4, fill: rr() < .5 ? '#F2C27A' : '#7a3a10', opacity: .8 }, g);
  // cara: costra + interior cremoso con jamón
  mk('ellipse', { cx: xf, cy: 0, rx: r * .5, ry: r, fill: CR.deep }, g);
  mk('ellipse', { cx: xf, cy: 0, rx: r * .42, ry: r * .86, fill: `url(#${id}i)` }, g);
  for (let i = 0; i < 9; i++) {
    const a = rr() * 6.28, q = Math.sqrt(rr()) * .75;
    mk('rect', { x: xf + Math.cos(a) * q * r * .38 - 6, y: Math.sin(a) * q * r * .8 - 4, width: 12, height: 8, rx: 3, fill: CR.ham, transform: `rotate(${rr() * 90} ${xf + Math.cos(a) * q * r * .38} ${Math.sin(a) * q * r * .8})` }, g);
  }
  // gota cremosa que asoma
  mk('path', { d: `M${xf - r * .18},${r * .55} q${r * .2 * -dir},${r * .5} ${r * .1 * -dir},${r * .62} q${r * .2 * -dir},${-r * .02} ${r * .25 * -dir},${-r * .6} z`, fill: '#FFF4DC' }, g);
}
function svgAt(parent, vb, style) {
  const sv = document.createElementNS(NS, 'svg'); sv.setAttribute('viewBox', vb); sv.setAttribute('class', 'a');
  sv.style.cssText = style + ';overflow:visible'; parent.appendChild(sv); return sv;
}

// ---------- gancho / cierre: croqueta entera + croqueta abierta ----------
ILL.croq = (box, o) => {
  const T = o.top || 800;
  const sv = svgAt(box, '0 0 900 520', `left:90px;top:${T}px;width:900px;height:520px`);
  // tabla de madera
  mk('ellipse', { cx: 450, cy: 470, rx: 430, ry: 46, fill: 'rgba(0,0,0,.28)' }, sv);
  mk('rect', { x: 40, y: 330, width: 820, height: 130, rx: 40, fill: '#8b5a2b' }, sv);
  mk('rect', { x: 40, y: 330, width: 820, height: 40, rx: 20, fill: '#a8733f' }, sv);
  for (let i = 0; i < 5; i++) mk('path', { d: `M${90 + i * 160},385 q60,${i % 2 ? 14 : -10} 140,0`, stroke: '#74491f', 'stroke-width': 4, fill: 'none', opacity: .6 }, sv);
  const st = mk('g', { fill: 'none', stroke: '#FFF3DF', 'stroke-linecap': 'round' }, sv);
  const steam = [0, 1, 2].map(() => mk('path', {}, st));
  const whole = mk('g', { transform: 'translate(250,250) rotate(-8)' }, sv); croq(whole, 300, 82, 3, 1);
  const hL = mk('g', {}, sv), hR = mk('g', {}, sv);
  croqHalf(hL, 300, 78, -1); croqHalf(hR, 300, 78, 1);
  const lab = o.outro ? null : [div('lbl5', '✓ cremosa', `left:560px;top:${T - 40}px`, box), div('lbl5', '✓ sin grietas', `left:110px;top:${T - 10}px`, box)];
  return (lt, D, t) => {
    const k = o.instant ? eOut(p(lt, 0, .6)) : eBack(p(lt, .2, .7));
    sv.style.opacity = o.instant ? 1 : clamp(p(lt, .2, .3));
    sv.style.transform = `translateY(${(1 - k) * (o.instant ? 20 : 100)}px) scale(${lerp(o.instant ? 1.04 : .9, 1, k)})`;
    const open = o.instant ? 1 : eInOut(p(lt, .6, .8));
    hL.setAttribute('transform', `translate(${600 - 40 * open},${300 + Math.sin(t * 2) * 3})`);
    hR.setAttribute('transform', `translate(${700 + 40 * open},${300 + Math.sin(t * 2 + 1) * 3})`);
    steam.forEach((pp, i) => { pp.setAttribute('d', steamD(620 + i * 40, 230, i, t, 200)); pp.setAttribute('opacity', (.22 + .1 * Math.sin(t * 1.4 + i)) * open); pp.setAttribute('stroke-width', 12 + i * 4) });
    if (lab) lab.forEach((l, i) => { l.style.opacity = 1; l.style.transform = `rotate(${i ? -4 : 4}deg) translateY(${Math.sin(t * 1.6 + i) * 5}px)` });
  };
};

// ---------- cazo de cobre: jamón / harina / leche / cocer ----------
function timer5(box, x, y, to) {
  const d = div('tmr5', `<svg viewBox="0 0 200 200" width="190" height="190"><circle cx="100" cy="100" r="84" fill="#FFF3DF" stroke="#4f0f1b" stroke-width="6"/>
  <circle class="arc" cx="100" cy="100" r="70" fill="none" stroke="#F2B54A" stroke-width="22" transform="rotate(-90 100 100)" stroke-dasharray="440" stroke-dashoffset="440"/>
  <rect x="88" y="2" width="24" height="16" rx="5" fill="#4f0f1b"/>
  <text x="100" y="114" text-anchor="middle" font-family="Fraunces" font-style="italic" font-weight="500" font-size="54" fill="#4f0f1b">0'</text></svg>`, `left:${x}px;top:${y}px;opacity:0`, box);
  return (lt, D) => { pop(d, lt, .3, { scale: .5 }); const k = eInOut(p(lt, .5, D * .65)); d.querySelector('.arc').setAttribute('stroke-dashoffset', 440 * (1 - k)); d.querySelector('text').textContent = Math.round(k * to) + "'" };
}
ILL.cazo = (box, o) => {
  const id = ++uid, X = 130, Y = 760, S = 1.0;
  const sv = svgAt(box, '0 0 820 560', `left:${X}px;top:${Y}px;width:820px;height:560px`);
  sv.innerHTML = `<defs>
    <linearGradient id="cu${id}" x1="0" x2="1"><stop offset="0" stop-color="#7a3416"/><stop offset=".25" stop-color="#d9824a"/><stop offset=".45" stop-color="#f3b07a"/><stop offset=".7" stop-color="#b8602e"/><stop offset="1" stop-color="#6b2c12"/></linearGradient>
    <radialGradient id="ct${id}" cx=".45" cy=".4" r=".7"><stop offset="0" class="c1" stop-color="#F6D36B"/><stop offset="1" class="c2" stop-color="#D9A93A"/></radialGradient>
    <clipPath id="cc${id}"><ellipse cx="360" cy="190" rx="262" ry="62"/></clipPath></defs>
    <g class="steam" fill="none" stroke="#FFF3DF" stroke-linecap="round"></g>
    <rect x="600" y="150" width="230" height="40" rx="20" fill="#3a1a0e" transform="rotate(-6 600 170)"/>
    <ellipse cx="360" cy="520" rx="320" ry="34" fill="rgba(0,0,0,.3)"/>
    <ellipse cx="360" cy="180" rx="290" ry="78" fill="#5a2410"/>
    <ellipse class="cont" cx="360" cy="190" rx="262" ry="62" fill="url(#ct${id})"/>
    <g clip-path="url(#cc${id})"><g class="bits"></g><g class="flour"></g><path class="swirl" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="8" stroke-linecap="round"/><g class="blup"></g></g>
    <path d="M70,180 A290,78 0 0 0 650,180 L640,440 Q636,500 570,500 L150,500 Q84,500 80,440 Z" fill="url(#cu${id})"/>
    <path d="M70,180 A290,78 0 0 0 650,180" fill="none" stroke="#ffd2a8" stroke-width="7"/>
    <rect x="130" y="250" width="20" height="200" rx="10" fill="#fff" opacity=".22"/>`;
  const q = s => sv.querySelector(s);
  const steam = [0, 1, 2].map(() => mk('path', {}, q('.steam')));
  const stage = o.stage;
  // jamón en dados
  const ham = [...Array(26)].map((_, i) => {
    const a = rnd() * 6.28, rr = Math.sqrt(rnd());
    return { r: mk('rect', { width: 22, height: 16, rx: 4, fill: CR.ham, stroke: '#a84a55', 'stroke-width': 2 }, q('.bits')), x: 360 + Math.cos(a) * rr * 225, y: 190 + Math.sin(a) * rr * 48, rot: rnd() * 90, d: rnd() };
  });
  // harina
  const flour = stage === 'harina' ? [...Array(120)].map(() => ({ c: mk('circle', { r: 3 + rnd() * 4, fill: '#fffaf0', opacity: 0 }, q('.flour')), x: 260 + rnd() * 200, y: 170 + rnd() * 40, d: rnd() })) : [];
  // mantequilla
  let butter = null;
  if (stage === 'jamon') butter = mk('rect', { x: 290, y: 160, width: 140, height: 60, rx: 10, fill: '#FBE38C', stroke: '#e0bf55', 'stroke-width': 3 }, q('.bits'));
  // jarra de leche
  let jug = null, stream = null;
  if (stage === 'leche') {
    stream = mk('path', { fill: '#FFFDF6', opacity: 0 }, sv);
    jug = document.createElementNS(NS, 'g'); sv.appendChild(jug);
    jug.innerHTML = `<path d="M-70,-90 L70,-90 L60,90 Q58,110 38,110 L-38,110 Q-58,110 -60,90 Z" fill="rgba(255,255,255,.55)" stroke="#fff" stroke-width="5"/>
      <path d="M-66,-20 L66,-20 L60,90 Q58,110 38,110 L-38,110 Q-58,110 -60,90 Z" fill="#FFFDF6"/>
      <path d="M70,-70 q60,0 50,60 q-6,40 -54,40" fill="none" stroke="#fff" stroke-width="12"/><path d="M-70,-90 l-30,-14 l8,22 z" fill="#fff"/>
      <text x="0" y="50" text-anchor="middle" font-family="Inter" font-weight="800" font-size="40" fill="#A3242F">1 L</text>`;
  }
  // burbujas lentas de bechamel espesa
  const blups = stage === 'cocer' ? [...Array(7)].map(() => ({ c: mk('circle', { fill: 'none', stroke: '#fff8e6', 'stroke-width': 4 }, q('.blup')), x: 200 + rnd() * 320, y: 170 + rnd() * 40, ph: rnd() })) : [];
  const tm = o.timer ? timer5(box, 830, 700, o.timer) : null;
  // colores del contenido por etapa
  const C = { butter: ['#F6D36B', '#D9A93A'], roux: ['#EFD9A6', '#CFAE6E'], toast: ['#E9C78A', '#C79A55'], milk: ['#FFFBF0', '#F1E6CC'], bech: ['#FBF0D6', '#E8D3A4'] };
  const setC = (a, b, k) => { q('.c1').setAttribute('stop-color', hexMix(a[0], b[0], k)); q('.c2').setAttribute('stop-color', hexMix(a[1], b[1], k)) };
  return (lt, D, t) => {
    const ent = eBack(p(lt, 0, .6)); sv.style.opacity = clamp(p(lt, 0, .25)); sv.style.transform = `translateY(${(1 - ent) * 90}px)`;
    steam.forEach((pp, i) => { pp.setAttribute('d', steamD(260 + i * 100, 110, i, t, 220)); pp.setAttribute('opacity', .12 + .07 * Math.sin(t * 1.3 + i)); pp.setAttribute('stroke-width', 14 + i * 4) });
    let swirl = 0, cont = 1;
    if (stage === 'jamon') {
      const m = eInOut(p(lt, .2, D * .45));
      butter.setAttribute('opacity', 1 - m); butter.setAttribute('transform', `translate(${360 - 70},${190 - 30}) scale(${1 - m * .6}) translate(${-290},${-160}) `);
      butter.setAttribute('x', 290); setC(['#F3E5B5', '#d8c48a'], C.butter, m);
      ham.forEach((h, i) => {
        const at = D * .3 + h.d * D * .35, k = p(lt, at, .45);
        if (lt < at) { h.r.setAttribute('opacity', 0); return }
        const y = lerp(h.y - 260, h.y + Math.sin(t * 9 + i) * 2, k * k);
        h.r.setAttribute('opacity', 1); h.r.setAttribute('transform', `translate(${h.x - 11},${y - 8}) rotate(${h.rot + (1 - k) * 200} 11 8)`);
      });
      swirl = 0;
    } else {
      ham.forEach((h, i) => { h.r.setAttribute('opacity', stage === 'harina' ? 1 : .9); h.r.setAttribute('transform', `translate(${h.x - 11 + Math.sin(t * 1.5 + i) * 3},${h.y - 8}) rotate(${h.rot + t * 20 * (i % 2 ? 1 : -1)} 11 8)`); h.r.setAttribute('width', stage === 'harina' ? 22 : 16); h.r.setAttribute('height', stage === 'harina' ? 16 : 11) });
    }
    if (stage === 'harina') {
      flour.forEach(f => { const at = D * .08 + f.d * D * .3, k = p(lt, at, .5); f.c.setAttribute('cx', f.x + Math.sin(f.d * 30) * 20 * k); f.c.setAttribute('cy', lerp(f.y - 280, f.y, eOut(k))); f.c.setAttribute('opacity', k > 0 ? (1 - p(lt, D * .45 + f.d, .8)) : 0) });
      const k1 = eInOut(p(lt, D * .2, D * .3)), k2 = eInOut(p(lt, D * .5, D * .4));
      setC(k2 > 0 ? C.roux : C.butter, k2 > 0 ? C.toast : C.roux, k2 > 0 ? k2 : k1);
      swirl = clamp(p(lt, D * .3, .5));
    }
    if (stage === 'leche') {
      // dos tandas de leche: poco a poco
      const pour1 = p(lt, D * .1, D * .3), pour2 = p(lt, D * .5, D * .3);
      const pouring = (pour1 > 0 && pour1 < 1) || (pour2 > 0 && pour2 < 1);
      const tilt = pouring ? 1 : clamp(Math.max(p(lt, D * .04, .4) - p(lt, D * .4, .3), p(lt, D * .44, .4) - p(lt, D * .8, .3)));
      jug.setAttribute('transform', `translate(${230},${-40}) rotate(${-48 * eInOut(tilt)})`);
      stream.setAttribute('opacity', pouring ? .95 : 0);
      stream.setAttribute('d', `M${76},${-34} C${110},20 ${150},100 ${170 + Math.sin(t * 8) * 4},190 L${188},190 C${172},100 ${128},20 ${94},-38 Z`);
      setC(C.toast, C.milk, eInOut(Math.min(1, pour1 * .55 + pour2 * .45)));
      swirl = 1;
    }
    if (stage === 'cocer') {
      const thick = eInOut(p(lt, .3, D * .7));
      setC(C.milk, C.bech, thick);
      // se despega: el contenido se separa de la pared
      q('.cont').setAttribute('rx', 262 - 26 * thick); q('.cont').setAttribute('ry', 62 - 7 * thick);
      blups.forEach(b => { const ph = (t * .55 + b.ph) % 1; b.c.setAttribute('cx', b.x); b.c.setAttribute('cy', b.y); b.c.setAttribute('r', ph < .7 ? 4 + ph * 22 : 0); b.c.setAttribute('opacity', ph < .7 ? .7 * (1 - ph / .7) : 0) });
      swirl = 1;
    }
    // remolino de la cuchara
    if (swirl > 0) {
      let d = ''; const rot = t * 2.4;
      for (let a = 0; a < 5 * 6.28; a += .25) { const r = 10 + a * 7; d += (a ? ' L' : 'M') + (360 + Math.cos(a + rot) * r).toFixed(1) + ',' + (190 + Math.sin(a + rot) * r * .22).toFixed(1) }
      q('.swirl').setAttribute('d', d); q('.swirl').setAttribute('opacity', swirl * .9);
    }
    if (tm) tm(lt, D);
  };
};

// ---------- fuente con film y nevera ----------
ILL.fuente = (box, o) => {
  const id = ++uid;
  const sv = svgAt(box, '0 0 880 560', `left:100px;top:760px;width:880px;height:560px`);
  sv.innerHTML = `<defs><linearGradient id="fb${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF8E6"/><stop offset="1" stop-color="#EBD5A6"/></linearGradient>
    <linearGradient id="fr${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="rgba(170,220,255,.0)"/><stop offset="1" stop-color="rgba(170,220,255,.55)"/></linearGradient></defs>
    <ellipse cx="440" cy="500" rx="420" ry="40" fill="rgba(0,0,0,.3)"/>
    <path d="M110,170 L770,170 L830,450 L50,450 Z" fill="rgba(255,255,255,.35)" stroke="#fff" stroke-width="8" stroke-linejoin="round"/>
    <path d="M140,200 L740,200 L790,420 L90,420 Z" fill="url(#fb${id})"/>
    <g class="hb"></g>
    <path class="film" d="M140,200 L740,200 L790,420 L90,420 Z" fill="rgba(220,240,255,.35)" stroke="rgba(255,255,255,.9)" stroke-width="4"/>
    <g class="wr" stroke="rgba(255,255,255,.8)" stroke-width="3" fill="none"></g>
    <path class="frost" d="M110,170 L770,170 L830,450 L50,450 Z" fill="url(#fr${id})" opacity="0"/>`;
  const q = s => sv.querySelector(s);
  for (let i = 0; i < 34; i++) { const x = 160 + rnd() * 580, y = 220 + rnd() * 180; mk('rect', { x, y, width: 14, height: 9, rx: 3, fill: CR.ham, opacity: .85, transform: `rotate(${rnd() * 90} ${x} ${y})` }, q('.hb')) }
  const wr = [...Array(6)].map((_, i) => mk('path', { d: `M${200 + i * 95},230 q20,40 -5,80 q-20,40 10,70` }, q('.wr')));
  const moon = div('lbl5', '🌙 <span style="font-family:Fraunces;font-style:italic;font-weight:500">4 h → 12 h</span>', 'left:340px;top:1250px;opacity:0;font-size:46px', box);
  const flakes = [...Array(16)].map(() => ({ d: div('a', '❄', `color:#d8f0ff;font-size:${26 + rnd() * 26}px;opacity:0`, box), x: 140 + rnd() * 800, y: 740 + rnd() * 500, ph: rnd() * 6 }));
  return (lt, D, t) => {
    const ent = eBack(p(lt, 0, .6)); sv.style.opacity = clamp(p(lt, 0, .25)); sv.style.transform = `translateY(${(1 - ent) * 90}px)`;
    // el film baja y se pega a la masa
    const f = eInOut(p(lt, D * .12, D * .22));
    q('.film').setAttribute('transform', `translate(0,${(1 - f) * -260})`); q('.film').setAttribute('opacity', clamp(p(lt, D * .1, .3)));
    wr.forEach((w, i) => w.setAttribute('opacity', clamp(p(lt, D * .34 + i * .08, .3)) * (.6 + .3 * Math.sin(t * 2 + i))));
    const fr = eInOut(p(lt, D * .45, D * .35));
    q('.frost').setAttribute('opacity', fr);
    pop(moon, lt, D * .5, { scale: .6 });
    flakes.forEach(s => { s.d.style.left = s.x + 'px'; s.d.style.top = (s.y + Math.sin(t + s.ph) * 10) + 'px'; s.d.style.opacity = fr * Math.max(0, Math.sin(t * 1.8 + s.ph)) });
  };
};

// ---------- doble empanado: huevo → pan → huevo → pan ----------
ILL.empanar = (box, o) => {
  const sv = svgAt(box, '0 0 900 560', 'left:90px;top:740px;width:900px;height:560px');
  const bowl = (cx, fill, label) => {
    mk('ellipse', { cx, cy: 500, rx: 190, ry: 28, fill: 'rgba(0,0,0,.28)' }, sv);
    mk('path', { d: `M${cx - 180},360 A180,46 0 0 0 ${cx + 180},360 Q${cx + 170},480 ${cx + 60},496 L${cx - 60},496 Q${cx - 170},480 ${cx - 180},360 Z`, fill: '#FFF3DF' }, sv);
    mk('ellipse', { cx, cy: 360, rx: 180, ry: 46, fill: '#f3e3c4' }, sv);
    mk('ellipse', { cx, cy: 366, rx: 160, ry: 36, fill }, sv);
    const tx = mk('text', { x: cx, y: 455, 'text-anchor': 'middle', 'font-family': 'Inter', 'font-weight': 800, 'font-size': 34, fill: '#A3242F' }, sv); tx.textContent = label;
  };
  bowl(220, '#F3C94E', 'HUEVO'); bowl(680, '#E2B877', 'PAN');
  const pc = mk('g', {}, sv);
  for (let i = 0; i < 60; i++) mk('circle', { cx: 680 - 150 + rnd() * 300, cy: 366 - 30 + rnd() * 60, r: 3 + rnd() * 3, fill: rnd() < .5 ? '#c8955a' : '#f2d7a0' }, pc);
  pc.setAttribute('clip-path', 'ellipse(160px 36px at 680px 366px)');
  const cg = mk('g', {}, sv);
  const cnt = div('lbl5', '×1', 'left:420px;top:760px;opacity:0;font-size:52px', box);
  // 4 baños: (bowl x, estado final)
  const legs = [[220, 1], [680, 2], [220, 2.4], [680, 2.9]];
  return (lt, D, t) => {
    sv.style.opacity = clamp(p(lt, 0, .25)); sv.style.transform = `translateY(${(1 - eBack(p(lt, 0, .6))) * 80}px)`;
    const T0 = D * .1, seg = D * .2;
    let x = 450, y = 180, st = 0, crumbAmt = 0;
    const idx = Math.floor((lt - T0) / seg);
    if (lt < T0) { x = 450; y = 170 + Math.sin(t * 2) * 6 }
    else if (idx >= 4) { x = 450; y = 170 + Math.sin(t * 2) * 6; st = 2.9 }
    else {
      const k = (lt - T0 - idx * seg) / seg, [bx, sEnd] = legs[idx], px = idx ? legs[idx - 1][0] : 450, sPrev = idx ? legs[idx - 1][1] : 0;
      const mv = eInOut(clamp(k / .45)), dip = Math.sin(clamp((k - .4) / .45) * Math.PI);
      x = lerp(px, bx, mv); y = lerp(170, 170, mv) - Math.sin(mv * Math.PI) * 60 + dip * 170;
      st = lerp(sPrev, sEnd, clamp((k - .55) / .2));
    }
    crumbAmt = st <= 1 ? 0 : st < 2 ? (st - 1) : st < 2.5 ? .9 : 1.4;
    const col = st <= 2 ? st : (st < 2.5 ? 2 - (st - 2) * 1.5 + .7 : 2);  // segundo huevo vuelve a brillar
    croq(cg, 250, 62, Math.min(col, 2), 3, crumbAmt);
    cg.setAttribute('transform', `translate(${x},${y}) rotate(${Math.sin(t * 2.2) * 5})`);
    const pass = lt > T0 + seg * 2.6 ? 2 : lt > T0 + seg * .6 ? 1 : 0;
    cnt.textContent = pass === 2 ? '×2 · costra sin huecos' : '×1';
    cnt.style.opacity = pass ? 1 : 0; cnt.style.left = (pass === 2 ? 290 : 480) + 'px'; cnt.style.top = '1265px';
  };
};

// ---------- freír: corte de la sartén, termómetro y pocas croquetas ----------
ILL.freir = (box, o) => {
  const id = ++uid;
  const sv = svgAt(box, '0 0 900 600', 'left:90px;top:720px;width:900px;height:600px');
  sv.innerHTML = `<defs><linearGradient id="oil${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6c44a" stop-opacity=".85"/><stop offset="1" stop-color="#b9761c" stop-opacity=".95"/></linearGradient>
    <linearGradient id="ms${id}" x1="0" x2="1"><stop offset="0" stop-color="#2b2b30"/><stop offset=".5" stop-color="#55555c"/><stop offset="1" stop-color="#1f1f23"/></linearGradient></defs>
    <ellipse cx="400" cy="560" rx="380" ry="30" fill="rgba(0,0,0,.3)"/>
    <path d="M60,120 L60,470 Q60,540 130,540 L670,540 Q740,540 740,470 L740,120" fill="none" stroke="url(#ms${id})" stroke-width="34" stroke-linecap="round"/>
    <rect x="77" y="200" width="646" height="323" rx="30" fill="url(#oil${id})"/>
    <path class="surf" fill="#ffe38a" opacity=".7"/>
    <g class="cq"></g><g class="bb"></g>
    <path d="M740,150 L880,120" stroke="#1f1f23" stroke-width="40" stroke-linecap="round"/>`;
  const q = s => sv.querySelector(s);
  const cq = [0, 1, 2].map(i => ({ g: mk('g', {}, q('.cq')), x: 200 + i * 200, y: 400 + (i % 2) * 40 }));
  const bub = [...Array(36)].map(() => ({ c: mk('circle', { fill: 'rgba(255,255,255,.75)' }, q('.bb')), i: Math.floor(rnd() * 3), dx: rnd() * 220 - 110, ph: rnd(), sp: .8 + rnd() * .8 }));
  // termómetro de cocina (esfera)
  const th = div('a', `<svg viewBox="0 0 220 220" width="210" height="210"><circle cx="110" cy="110" r="100" fill="#FFF3DF" stroke="#4f0f1b" stroke-width="8"/>
    <path d="M40,160 A80,80 0 1 1 180,160" fill="none" stroke="#e9d6b8" stroke-width="16" stroke-linecap="round"/>
    <path class="ok" d="M157,62 A80,80 0 0 1 186,118" fill="none" stroke="#5aa155" stroke-width="16"/>
    <line class="nd" x1="110" y1="110" x2="110" y2="42" stroke="#A3242F" stroke-width="8" stroke-linecap="round"/><circle cx="110" cy="110" r="12" fill="#4f0f1b"/>
    <text class="tv" x="110" y="175" text-anchor="middle" font-family="Inter" font-weight="800" font-size="40" fill="#4f0f1b">20°</text></svg>`, 'left:830px;top:600px;width:210px;height:210px;opacity:0', box);
  const bad = div('lbl5', '❌ aceite frío = revientan', 'left:240px;top:1330px;opacity:0;font-size:38px;background:#2c070e;color:#FFD9C2;box-shadow:none;outline:2px solid #FFD9C2', box);
  return (lt, D, t) => {
    sv.style.opacity = clamp(p(lt, 0, .25)); sv.style.transform = `translateY(${(1 - eBack(p(lt, 0, .6))) * 80}px)`;
    // superficie ondulante
    let d = 'M77,206'; for (let x = 77; x <= 723; x += 20) d += ` L${x},${200 + Math.sin(x / 30 + t * 4) * 4}`; d += ' L723,220 L77,220 Z';
    q('.surf').setAttribute('d', d);
    // termómetro sube a 180
    pop(th, lt, .2, { scale: .5 });
    const tk = eInOut(p(lt, .3, D * .3)), temp = Math.round(lerp(20, 180, tk)), ang = lerp(-125, 72, tk);
    th.querySelector('.nd').setAttribute('transform', `rotate(${ang} 110 110)`); th.querySelector('.tv').textContent = temp + '°';
    // croquetas entran una a una y se doran
    cq.forEach((c, i) => {
      const at = D * .32 + i * .35, k = p(lt, at, .5);
      if (lt < at) { c.g.setAttribute('opacity', 0); return }
      const brown = eInOut(p(lt, at + .4, D * .38));
      croq(c.g, 170, 46, 2 + brown, i + 5, 1.2);
      c.g.setAttribute('opacity', 1);
      c.g.setAttribute('transform', `translate(${c.x},${lerp(40, c.y, eOut(k)) + Math.sin(t * 6 + i) * 3}) rotate(${(i - 1) * 8})`);
    });
    bub.forEach(b => {
      const c = cq[b.i], at = D * .32 + b.i * .35;
      if (lt < at + .2) { b.c.setAttribute('r', 0); return }
      const ph = (t * b.sp + b.ph) % 1;
      b.c.setAttribute('cx', c.x + b.dx * (.6 + ph * .4)); b.c.setAttribute('cy', lerp(c.y - 10, 205, ph)); b.c.setAttribute('r', 3 + ph * 6); b.c.setAttribute('opacity', .8 - ph * .5);
    });
    pop(bad, lt, D * .72, { scale: .7 });
  };
};

// ---------- plato servido con una abierta ----------
ILL.plato = (box, o) => {
  const sv = svgAt(box, '0 0 900 560', 'left:90px;top:760px;width:900px;height:560px');
  mk('ellipse', { cx: 450, cy: 330, rx: 430, ry: 200, fill: 'rgba(0,0,0,.28)' }, sv);
  mk('ellipse', { cx: 450, cy: 300, rx: 420, ry: 196, fill: '#FFF8EC' }, sv);
  mk('ellipse', { cx: 450, cy: 300, rx: 340, ry: 150, fill: '#F3E8D2' }, sv);
  const napkin = mk('path', { d: 'M130,250 L330,180 L380,320 L190,390 Z', fill: '#fff', opacity: .9 }, sv);
  const pos = [[300, 230, -12], [470, 200, 6], [630, 240, 14], [250, 330, 8], [430, 300, -4]];
  const gs = pos.map((q, i) => { const g = mk('g', { opacity: 0 }, sv); croq(g, 190, 52, 3, 9 + i); return { g, q, i } });
  const hL = mk('g', { opacity: 0 }, sv), hR = mk('g', { opacity: 0 }, sv); croqHalf(hL, 200, 54, -1); croqHalf(hR, 200, 54, 1);
  const st = mk('g', { fill: 'none', stroke: '#FFF3DF', 'stroke-linecap': 'round' }, sv), steam = [0, 1].map(() => mk('path', {}, st));
  return (lt, D, t) => {
    sv.style.opacity = clamp(p(lt, 0, .25)); sv.style.transform = `translateY(${(1 - eBack(p(lt, 0, .6))) * 80}px)`;
    gs.forEach(({ g, q, i }) => { const k = eBack(p(lt, .25 + i * .12, .45)); g.setAttribute('opacity', clamp(k * 2)); g.setAttribute('transform', `translate(${q[0]},${q[1] - (1 - k) * 80}) rotate(${q[2]})`) });
    const k = eBack(p(lt, D * .45, .5)), open = eInOut(p(lt, D * .5, .6));
    [hL, hR].forEach(h => h.setAttribute('opacity', clamp(k * 2)));
    hL.setAttribute('transform', `translate(${640 - 30 * open},${380 - (1 - k) * 80})`); hR.setAttribute('transform', `translate(${710 + 30 * open},${380 - (1 - k) * 80})`);
    steam.forEach((pp, i) => { pp.setAttribute('d', steamD(660 + i * 40, 330, i, t, 180)); pp.setAttribute('opacity', (.25 + .1 * Math.sin(t * 1.4 + i)) * open); pp.setAttribute('stroke-width', 10 + i * 4) });
  };
};
