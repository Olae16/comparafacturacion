// Mejillones a la marinera (prueba libre) — ilustraciones, escenas y fondo propios.
// Se ejecuta dentro de engine.html (helpers: mk, div, p, lerp, eBack, eOut, eInOut, clamp, rnd, hexMix, steamD, md, chipHTML, ILL, SCENES, uid…).
// Todo se dibuja en coordenadas de página (1080×1920). En los pasos, las ilustraciones quedan entre y≈700
// (debajo de títulos y chips) e y≈1420 (encima de los subtítulos). Nada animado cruza un texto, y lo que no se
// usa se oculta con opacidad 0 dentro del cuadro: nunca se aparca nada fuera de él.
// Distinto de las almejas (extra 23): aquí no hay cazuela de barro ni almeja; el recipiente es una cacerola esmaltada
// crema con filete azul, y el mejillón es alargado, negro azulado con borde violeta, nácar y carne naranja.

const f1 = n => (+n).toFixed(1);
const f2 = n => (+n).toFixed(3);
const page = (box, defs = '') => {
  box.innerHTML = `<svg viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden"><defs>${defs}</defs></svg>`;
  return box.firstChild;
};
const G = (parent, attrs = {}) => mk('g', attrs, parent);
const appear = (g, lt, instant) => {
  if (instant) { g.setAttribute('opacity', 1); return; }
  g.setAttribute('opacity', f1(clamp(p(lt, 0, .25))));
  g.setAttribute('transform', `translate(0,${f1((1 - eBack(p(lt, 0, .55))) * 70)})`);
};
const vis = (el, on) => el.setAttribute('opacity', on > 0 ? f2(Math.min(1, on)) : 0);

// ---- colores ----
const K = {
  shell: '#141826', rim: '#4B4F9A', meat: '#F7863F', meatDk: '#C85A22', frill: '#9E4419', meatDry: '#9A5A35',
  sauce: '#C93A20', sauceDk: '#8F2414', enamel: '#F4EDE1', enamelDk: '#CFC3AE', navy: '#1E3A66',
  leaf: '#5FA83A', leafDark: '#3E7F24', onion: '#F3EEDD', onionCk: '#E8C27A', cream: '#FFF5EA', red: '#D63A22', steel: '#c9cfd5'
};
const DEFS = `
<radialGradient id="mShell" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#3a4060"/><stop offset=".45" stop-color="#151a2a"/><stop offset="1" stop-color="#06070c"/></radialGradient>
<linearGradient id="mNacre" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#D5DDEE"/><stop offset=".45" stop-color="#9EA8CC"/><stop offset="1" stop-color="#5E5794"/></linearGradient>
<radialGradient id="mMeat" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#FFB271"/><stop offset=".55" stop-color="#F7863F"/><stop offset="1" stop-color="#D2642A"/></radialGradient>
<radialGradient id="mSauce" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#E5532F"/><stop offset=".6" stop-color="#C93A20"/><stop offset="1" stop-color="#94261A"/></radialGradient>
<radialGradient id="mPool" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#D9482A"/><stop offset=".75" stop-color="#B8321C"/><stop offset="1" stop-color="#7E1F12"/></radialGradient>
<linearGradient id="mEnamel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".5" stop-color="#F4EDE1"/><stop offset="1" stop-color="#C9BBA4"/></linearGradient>
<linearGradient id="mWall" x1="0" x2="1"><stop offset="0" stop-color="#BFB29C"/><stop offset=".35" stop-color="#F7F1E6"/><stop offset=".7" stop-color="#E9E0D0"/><stop offset="1" stop-color="#A89A82"/></linearGradient>
<linearGradient id="mSteel" x1="0" x2="1"><stop offset="0" stop-color="#5f666d"/><stop offset=".3" stop-color="#c9cfd5"/><stop offset=".55" stop-color="#eef1f3"/><stop offset="1" stop-color="#6d747b"/></linearGradient>
<linearGradient id="mWood" x1="0" x2="1"><stop offset="0" stop-color="#9A6A38"/><stop offset=".5" stop-color="#D4A468"/><stop offset="1" stop-color="#8A5C2E"/></linearGradient>
<radialGradient id="mFlame" cx=".5" cy=".8" r=".8"><stop offset="0" stop-color="#C8E6FF"/><stop offset=".5" stop-color="#3E8BFF"/><stop offset="1" stop-color="#1C3FA8" stop-opacity="0"/></radialGradient>`;

// ---- MEJILLÓN (vista desde arriba; el pico/umbo a la izquierda, x<0). ----
// kind: 'half' (media concha con carne), 'closed' (cerrado), 'open' (dos valvas: set(k) 0 cerrado -> 1 abierto)
const OUT = 'M-104,4 C-98,-14 -60,-44 0,-52 C56,-58 100,-36 106,-6 C110,24 86,50 36,52 C-20,54 -72,32 -104,4Z';
const MEAT = 'M-80,4 C-70,-14 -36,-36 6,-40 C50,-44 84,-24 86,-2 C88,22 66,40 30,40 C-14,42 -58,28 -80,4Z';
const frillD = (() => { let d = 'M-74,12'; for (let i = 0; i < 12; i++) { const x0 = -74 + i * 13; d += ` Q${x0 + 6.5},${f1(30 + (i % 2) * 6 - Math.abs(i - 5.5) * 1.6)} ${x0 + 13},${f1(14 + Math.sin(i) * 2)}`; } return d; })();
function mej(parent, x, y, opt = {}) {
  const s = opt.s || 1, sq = opt.sq ?? .8, kind = opt.kind || 'half';
  const g = G(parent), body = G(g);
  const place = (xx, yy, rr = opt.rot || 0, ss = s) => g.setAttribute('transform', `translate(${f1(xx)},${f1(yy)}) scale(${f2(ss)},${f2(ss * sq)}) rotate(${f1(rr)})`);
  place(x, y);
  // sombra
  mk('ellipse', { cx: 6, cy: 22, rx: 112, ry: 52, fill: 'rgba(0,0,0,.32)' }, body);
  const A = { g, x, y, s, rot: opt.rot || 0, place };
  // valva de abajo / media concha: grosor, concha negra con borde violeta, nácar, carne
  const lower = G(body);
  mk('path', { d: OUT, transform: 'translate(0,9)', fill: '#04050a' }, lower);
  mk('path', { d: OUT, fill: 'url(#mShell)', stroke: K.rim, 'stroke-width': 5 }, lower);
  const nac = mk('path', { d: OUT, transform: 'translate(4,1) scale(.79)', fill: 'url(#mNacre)' }, lower);
  const meatG = G(lower, { transform: 'translate(4,1) scale(.84)' }), meatInner = G(meatG);
  const meat = mk('path', { d: MEAT, fill: 'url(#mMeat)' }, meatInner);
  const frill = mk('path', { d: frillD, fill: 'none', stroke: K.frill, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: .85 }, meatInner);
  mk('path', { d: 'M-62,2 C-24,-10 30,-12 72,-4', fill: 'none', stroke: K.meatDk, 'stroke-width': 4, opacity: .45, 'stroke-linecap': 'round' }, meatInner);
  const wr = G(meatInner, { opacity: 0 });
  wr.innerHTML = [-40, -10, 22, 50].map(xx => `<path d="M${xx},-26 q6,10 -2,20 q8,10 0,20" fill="none" stroke="#6b3418" stroke-width="5" stroke-linecap="round"/>`).join('');
  const meatHi = mk('ellipse', { cx: -6, cy: -22, rx: 40, ry: 9, fill: '#fff', opacity: .55 }, meatInner);
  mk('circle', { cx: 30, cy: -26, r: 5, fill: '#fff', opacity: .8 }, meatInner);
  // brillo del borde de la concha
  mk('path', { d: 'M-92,-8 C-72,-30 -32,-46 10,-49', fill: 'none', stroke: '#fff', 'stroke-width': 4, 'stroke-linecap': 'round', opacity: .6 }, lower);
  // salsa por encima de la carne (y una gota que cae por el borde)
  const sauce = G(lower, { opacity: 0, transform: opt.sauceT || '' });
  sauce.innerHTML = `<path d="M-46,-12 C-28,-34 28,-36 52,-18 C70,-4 52,24 18,22 C-8,26 -20,18 -26,30 C-32,40 -44,38 -42,24 C-56,16 -58,2 -46,-12Z" fill="url(#mSauce)"/><ellipse cx="-4" cy="-18" rx="22" ry="6" fill="#fff" opacity=".55"/><circle cx="30" cy="-10" r="4" fill="#fff" opacity=".7"/>` +
    [[-20, 2], [10, 8], [36, -4], [-34, -4]].map(([a, b], i) => `<rect x="${a}" y="${b}" width="9" height="6" rx="2" fill="${i % 2 ? K.leaf : K.leafDark}" transform="rotate(${i * 37} ${a} ${b})"/>`).join('');
  // valva de arriba (cerrado / abriéndose): gira sobre el borde de arriba (la charnela)
  let upper = null, upIn = null, upOut = null, beard = null, barn = null;
  if (kind !== 'half') {
    upper = G(body);
    upOut = G(upper);
    upOut.innerHTML = `<path d="${OUT}" transform="translate(0,9)" fill="#04050a"/><path d="${OUT}" fill="url(#mShell)" stroke="${K.rim}" stroke-width="5"/>` +
      [.8, .62, .44].map(k => `<path d="${OUT}" transform="translate(${f1(-60 * (1 - k))},0) scale(${k})" fill="none" stroke="#2a2f48" stroke-width="${f1(3 / k)}" opacity=".7"/>`).join('') +
      `<path d="M-104,4 C-98,-10 -84,-22 -70,-26 C-74,-10 -80,0 -104,4Z" fill="#6b5a4a" opacity=".55"/><path d="M-80,-22 C-40,-46 30,-54 80,-36" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".45"/><path d="M-60,30 C-20,44 40,46 80,30" fill="none" stroke="#8fa0d8" stroke-width="3" stroke-linecap="round" opacity=".35"/>`;
    upIn = mk('path', { d: OUT, fill: 'url(#mNacre)', stroke: K.rim, 'stroke-width': 5, opacity: 0 }, upper);
    if (opt.beard) {
      beard = G(g);
      beard.innerHTML = [...Array(11)].map((_, i) => `<path d="M${-14 + i * 3},48 C${-20 + i * 5},${70 + i * 2} ${-30 + i * 8},${86 + (i % 3) * 8} ${-36 + i * 9},${102 + (i % 4) * 6}" fill="none" stroke="${i % 2 ? '#7A5E34' : '#A08050'}" stroke-width="3.2" stroke-linecap="round"/>`).join('');
    }
    if (opt.barn) {
      barn = G(g);
      barn.innerHTML = [[-40, -20, 9], [10, -34, 7], [52, -8, 10], [20, 20, 6], [-20, 18, 8], [70, 22, 6], [-62, 0, 6]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}" fill="#d9d3c4" stroke="#9d9686" stroke-width="2"/><circle cx="${a - r * .2}" cy="${b - r * .2}" r="${f1(r * .35)}" fill="#8e8778"/>`).join('');
    }
  }
  A.set = k => {           // abrir: 0 cerrado -> 1 abierto
    if (!upper) return;
    const sy = 1 - 1.62 * k;
    upper.setAttribute('transform', `translate(0,-46) scale(1,${f2(sy)}) translate(0,46)`);
    vis(upOut, sy > 0 ? 1 : 0); vis(upIn, sy <= 0 ? 1 : 0);
  };
  A.sauce = k => vis(sauce, k);
  A.dry = k => {           // pasado: la carne encoge, se oscurece y se arruga
    meatInner.setAttribute('transform', `translate(${f1(-6 * k)},0) scale(${f2(1 - .4 * k)})`);
    meat.setAttribute('fill', k > .02 ? hexMix(K.meat, K.meatDry, k) : 'url(#mMeat)');
    frill.setAttribute('stroke', hexMix(K.frill, '#5a2a12', k)); vis(wr, clamp(k * 1.6 - .4)); meatHi.setAttribute('opacity', f2(.55 * (1 - k)));
  };
  A.clean = k => { if (barn) vis(barn, 1 - k); };
  A.beard = beard;
  A.set(kind === 'closed' ? 0 : kind === 'open' ? (opt.open ?? 0) : 1);
  if (kind === 'half') A.set(1);
  A.sauce(opt.sauce ?? 0);
  return A;
}
const estrella = 'M0,-22 L5,-5 L22,0 L5,5 L0,22 L-5,5 L-22,0 L-5,-5Z';
// temporizador redondo con cifra en Inter 800 (unidad debajo)
const timer = (parent, x, y, r, unit) => {
  const g = G(parent, { transform: `translate(${x},${y})` }), C = 2 * Math.PI * r;
  g.innerHTML = `<circle r="${r}" fill="rgba(6,12,23,.92)" stroke="rgba(255,245,234,.22)" stroke-width="14"/><circle class="arc" r="${r}" fill="none" stroke="#FF8466" stroke-width="14" stroke-linecap="round" transform="rotate(-90)" stroke-dasharray="${f1(C)}" stroke-dashoffset="${f1(C)}"/><text class="num" x="0" y="${f1(r * .2)}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="${f1(r * .86)}" letter-spacing="-3" fill="${K.cream}">0</text><text x="0" y="${f1(r * .62)}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="${f1(r * .32)}" fill="#FF8466">${unit}</text>`;
  const arc = g.querySelector('.arc'), num = g.querySelector('.num');
  return { g, set: (k, max) => { arc.setAttribute('stroke-dashoffset', f1(C * (1 - k))); num.textContent = String(Math.min(max, Math.floor(k * max + 1e-6))); } };
};
// rebanada de pan de hogaza (miga a la vista), centro en (0,0); soak = zona empapada de salsa
const hogaza = parent => {
  const g = G(parent);
  g.innerHTML = `<path d="M-110,-70 Q-118,-130 -40,-146 Q60,-162 112,-104 Q140,-60 118,40 Q100,110 10,120 Q-90,126 -112,60Z" fill="#9C5A22" stroke="#5e3410" stroke-width="5"/><path d="M-94,-62 Q-98,-116 -36,-128 Q52,-142 96,-94 Q120,-56 102,34 Q86,96 8,104 Q-78,108 -96,54Z" fill="#F0D7A6"/>` +
    [...Array(18)].map(() => `<ellipse cx="${f1(-70 + rnd() * 150)}" cy="${f1(-100 + rnd() * 180)}" rx="${f1(3 + rnd() * 6)}" ry="${f1(2 + rnd() * 4)}" fill="#d6b67c"/>`).join('');
  const soak = mk('path', { d: 'M-96,30 Q-40,52 20,40 Q70,30 104,10 Q92,96 8,104 Q-78,108 -96,54Z', fill: K.sauce, opacity: 0 }, g);
  const soakHi = mk('ellipse', { cx: -10, cy: 62, rx: 40, ry: 8, fill: '#fff', opacity: 0 }, g);
  return { g, soak, soakHi };
};
// cuchara de madera: punta (cazo) en (0,0), mango hacia arriba a la derecha
const cuchara = parent => {
  const g = G(parent);
  g.innerHTML = `<path d="M26,-30 L210,-250" stroke="#6d4522" stroke-width="26" stroke-linecap="round"/><path d="M26,-30 L210,-250" stroke="url(#mWood)" stroke-width="18" stroke-linecap="round"/><ellipse cx="0" cy="0" rx="46" ry="30" transform="rotate(-50)" fill="url(#mWood)" stroke="#6d4522" stroke-width="5"/><ellipse cx="-4" cy="4" rx="30" ry="18" transform="rotate(-50)" fill="#B98551" opacity=".6"/>`;
  return g;
};

// ---- fondo: burbujas muy tenues que suben, siempre dentro del cuadro y detrás de todo ----
(() => {
  const DECO = document.getElementById('deco');
  const vv = [...Array(10)].map(() => { const r = 26 + rnd() * 50; return { d: div('burb', null, `width:${r * 2}px;height:${r * 2}px`, DECO), x: 200 + rnd() * 680, r, v: 24 + rnd() * 22, ph: rnd() * 2000 }; });
  window.ON_RENDER = t => {
    for (const b of vv) {
      const k = ((t * b.v + b.ph) % 1200) / 1200, y = lerp(1520, 320, k);
      b.d.style.transform = `translate(${f1(b.x - b.r + Math.sin(t * .6 + b.ph) * 26)}px,${f1(y - b.r)}px)`;
      b.d.style.opacity = f2(Math.sin(Math.PI * k));
    }
  };
})();

// ---- escenas propias ----
SCENES.gancho = ({ s, add }) => {
  add(md(s.title), 'c title hk', 'top:300px;padding:0 30px', { instant: true });
  add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1560px', { instant: true });
};
SCENES.cierre = ({ s, add, anims }) => {
  add(md(s.title), 'c title', 'top:262px;padding:0 50px;font-size:104px', { at: .05, dy: 60 });
  const cw = add('', 'chips', 'left:50px;right:50px;top:516px', { at: 0, raw: true });
  const ch = div('chip cta', chipHTML(s.chip), null, cw); anims.push([ch, { at: .3, scale: .6, dy: 20 }]);
  add(md(s.sub), 'c sub', 'top:1500px;padding:0 70px', { at: .5 });
};

// ---- CACEROLA esmaltada crema con filete azul, vista de 3/4. Modos: hook, sofrito, harina, salsa, junta, fin ----
ILL.cacerola = (box, o) => {
  const m = o.mode, hook = m === 'hook', fin = m === 'fin', svg = page(box, DEFS), defs = svg.querySelector('defs');
  const big = hook || fin;
  const cx = 540, cy = hook ? 1050 : fin ? 1000 : 1130, RX = big ? 452 : 420, RY = big ? 282 : 186, IRX = RX - 34, IRY = RY - 28, WH = big ? 118 : 100;
  const root = G(svg), zoom = G(root);
  const steam = G(zoom), st = [0, 1, 2, 3].map(() => mk('path', { fill: 'none', stroke: '#fff', 'stroke-linecap': 'round', 'stroke-width': 16 }, steam));
  // sombra, asas, pared, borde de atrás
  mk('ellipse', { cx, cy: cy + WH + 30, rx: RX + 10, ry: RY * .42, fill: 'rgba(0,0,0,.5)' }, zoom);
  [-1, 1].forEach(sg => mk('path', { d: `M${cx + sg * (RX - 8)},${cy + 10} q${sg * 34},-12 ${sg * 40},12 q${sg * 2},24 ${sg * -32},32Z`, fill: K.navy, stroke: '#0c1a33', 'stroke-width': 5 }, zoom));
  mk('path', { d: `M${cx - RX},${cy} L${cx - RX + 10},${cy + WH} A${RX - 10},${RY - 4} 0 0 0 ${cx + RX - 10},${cy + WH} L${cx + RX},${cy}Z`, fill: 'url(#mWall)', stroke: '#9c8f78', 'stroke-width': 4 }, zoom);
  mk('path', { d: `M${cx - RX + 6},${cy + WH * .55} A${RX - 6},${RY - 2} 0 0 0 ${cx + RX - 6},${cy + WH * .55}`, fill: 'none', stroke: K.navy, 'stroke-width': 10, opacity: .9 }, zoom);
  mk('ellipse', { cx, cy, rx: RX, ry: RY, fill: 'url(#mEnamel)', stroke: '#9c8f78', 'stroke-width': 4 }, zoom);
  mk('ellipse', { cx, cy, rx: RX, ry: RY, fill: 'none', stroke: K.navy, 'stroke-width': 7 }, zoom);
  mk('ellipse', { cx, cy: cy + 4, rx: IRX, ry: IRY, fill: '#E3D9C8' }, zoom);
  const cid = 'cc' + (++uid), cp = mk('clipPath', { id: cid }, defs);
  mk('ellipse', { cx, cy: cy + 4, rx: IRX - 2, ry: IRY - 2 }, cp);
  const inside = G(zoom, { 'clip-path': `url(#${cid})` });
  // fondo del guiso: aceite dorado -> sofrito -> harina -> salsa roja
  const pool = mk('ellipse', { cx, cy: cy + 8, rx: IRX, ry: IRY, fill: 'url(#mPool)' }, inside);
  const base = mk('ellipse', { cx, cy: cy + 8, rx: IRX, ry: IRY, fill: '#E2B54A' }, inside);
  const sheen = mk('ellipse', { cx: cx - 110, cy: cy - IRY * .45, rx: IRX * .35, ry: IRY * .14, fill: '#fff', opacity: .14 }, inside);
  // dados de cebolla y láminas de ajo
  const dice = [...Array(90)].map((_, i) => { const a = rnd() * 6.283, rr = Math.sqrt(rnd()), sz = 12 + rnd() * 9, xx = cx + Math.cos(a) * rr * (IRX - 30), yy = cy + 8 + Math.sin(a) * rr * (IRY - 22); return { e: mk('rect', { x: f1(xx - sz / 2), y: f1(yy - sz / 2), width: f1(sz), height: f1(sz * .8), rx: 3, transform: `rotate(${f1(rnd() * 90)} ${f1(xx)} ${f1(yy)})` }, inside), garlic: i % 6 === 0, d: rnd() }; });
  // harina (polvo blanco) y pimentón (polvo rojo)
  const dust = [...Array(60)].map(() => { const a = rnd() * 6.283, rr = Math.sqrt(rnd()), xx = cx + Math.cos(a) * rr * (IRX - 40), yy = cy + 8 + Math.sin(a) * rr * (IRY - 30); return mk('circle', { cx: f1(xx), cy: f1(yy), r: f1(3 + rnd() * 4) }, inside); });
  // perejil y burbujas
  const flecks = [...Array(46)].map(() => { const a = rnd() * 6.283, rr = Math.sqrt(rnd()), xx = cx + Math.cos(a) * rr * (IRX - 30), yy = cy + 8 + Math.sin(a) * rr * (IRY - 24); return mk('rect', { x: f1(xx), y: f1(yy), width: f1(8 + rnd() * 6), height: f1(5 + rnd() * 3), rx: 2, fill: rnd() < .5 ? K.leaf : K.leafDark, transform: `rotate(${f1(rnd() * 90)} ${f1(xx)} ${f1(yy)})` }, inside); });
  const bubbles = [...Array(22)].map(() => { const a = rnd() * 6.283, rr = Math.sqrt(rnd()); return { c: mk('circle', { fill: 'none', stroke: 'rgba(255,225,200,.8)', 'stroke-width': 3 }, inside), x: cx + Math.cos(a) * rr * (IRX - 40), y: cy + 8 + Math.sin(a) * rr * (IRY - 30), ph: rnd(), sp: .8 + rnd() * .9 }; });
  // tomate (cucharadas que caen) para el modo salsa
  const toms = [[-120, -20], [60, 30], [170, -40]].map(([dx, dy]) => ({ e: mk('ellipse', { rx: 46, ry: 22, fill: '#B8261A', opacity: 0 }, inside), x: cx + dx, y: cy + dy }));
  // mejillones en roseta, con el pico hacia el centro (de atrás hacia delante)
  const mus = [], ringG = G(zoom), sq = .74;
  const rings = big ? [[10, .72, .64, .98], [5, .34, .3, .92]] : [[10, .7, .62, .8], [5, .33, .3, .76]];
  const spots = [];
  rings.forEach(([n, ka, kb, ss], ri) => { for (let i = 0; i < n; i++) { const a = (i / n) * 6.283 + ri * .3 + .15; spots.push({ x: cx + Math.cos(a) * IRX * ka, y: cy + 6 + Math.sin(a) * IRY * kb, s: ss }); } });
  spots.push({ x: cx + 4, y: cy - 4, s: big ? .86 : .72, c: true });
  spots.sort((a, b) => a.y - b.y);
  spots.forEach((sp, i) => {
    const dx = cx - sp.x, dy = cy - sp.y, rot = sp.c ? -100 : Math.atan2(-dy / sq, -dx) * 57.3;
    const M = mej(ringG, sp.x, sp.y, { s: sp.s, sq, rot, kind: 'half', sauce: 1, sauceT: 'translate(-30,-2) scale(.6)' });
    M.i = i; M.sx = sp.x; M.sy = sp.y; M.rot = rot; M.d = rnd(); mus.push(M);
  });
  // borde delantero de la cacerola por encima del contenido
  mk('path', { d: `M${cx - RX},${cy} A${RX},${RY} 0 0 0 ${cx + RX},${cy} L${cx + IRX},${cy + 4} A${IRX},${IRY} 0 0 1 ${cx - IRX},${cy + 4}Z`, fill: 'url(#mEnamel)', stroke: '#9c8f78', 'stroke-width': 3 }, zoom);
  mk('path', { d: `M${cx - RX + 3},${cy + 2} A${RX - 3},${RY - 2} 0 0 0 ${cx + RX - 3},${cy + 2}`, fill: 'none', stroke: K.navy, 'stroke-width': 7 }, zoom);
  mk('path', { d: `M${cx - RX * .55},${cy + RY * .83} A${RX},${RY} 0 0 0 ${cx + RX * .1},${cy + RY + 1}`, fill: 'none', stroke: '#fff', 'stroke-width': 8, 'stroke-linecap': 'round', opacity: .7 }, zoom);
  // el mejillón protagonista, delante (gancho y cierre)
  const hero = big ? mej(G(zoom), cx - 60, cy + 250, { s: 1.95, sq: .78, rot: -14, kind: 'half', sauce: 1, sauceT: 'translate(-34,-6) scale(.62)' }) : null;
  const heroDrops = [0, 1].map(() => mk('ellipse', { rx: 9, ry: 13, fill: K.sauce }, zoom));
  // pan (gancho, cierre)
  const bread = big ? hogaza(G(zoom)) : null;
  const drops = [0, 1, 2].map(() => mk('ellipse', { rx: 9, ry: 13, fill: K.sauce }, zoom));
  // cuchara de madera (sofrito, harina)
  const spoon = (m === 'sofrito' || m === 'harina') ? cuchara(G(root)) : null;
  // botella de vino (salsa)
  const bottle = m === 'salsa' ? G(root) : null, wine = m === 'salsa' ? mk('path', { fill: 'none', stroke: '#F1E3A0', 'stroke-linecap': 'round' }, root) : null;
  if (bottle) bottle.innerHTML = `<path d="M-46,-120 L-46,90 Q-46,112 -24,112 L24,112 Q46,112 46,90 L46,-120 Q46,-160 14,-176 L14,-250 L-14,-250 L-14,-176 Q-46,-160 -46,-120Z" fill="#7FA06A" opacity=".9" stroke="#3E5A30" stroke-width="5"/><rect x="-40" y="-60" width="80" height="90" rx="6" fill="${K.cream}"/><rect x="-28" y="-36" width="56" height="8" rx="3" fill="${K.navy}"/><rect x="-28" y="-18" width="40" height="6" rx="3" fill="#9c8f78"/><path d="M-30,-140 L-30,80" stroke="#fff" stroke-width="8" opacity=".3" stroke-linecap="round"/>`;
  // harina que cae de una cuchara / pimentón que cae
  const fall = (m === 'harina' || m === 'salsa') ? [...Array(34)].map(() => ({ c: mk('circle', { r: f1(3 + rnd() * 4) }, root), x: cx - 160 + rnd() * 320, d: rnd() })) : [];
  const tm = m === 'salsa' ? timer(root, 905, 815, 86, 'min') : m === 'junta' ? timer(root, 905, 815, 86, 'min') : null;
  const spk = big ? [[120, cy - 270], [950, cy - 300], [985, cy + 80], [100, cy + 150]].map(([x, y], i) => ({ g: mk('path', { d: estrella, fill: '#FFE9D9' }, G(root)), x, y, i })) : [];

  return (lt, D, t) => {
    if (hook) { root.setAttribute('opacity', 1); zoom.setAttribute('transform', `translate(${cx},${cy}) scale(${f2(lerp(0.97, 1.02, eInOut(p(lt, 0, 2.8))))}) translate(${-cx},${-cy})`); }
    else { appear(root, lt, false); zoom.setAttribute('transform', `translate(${cx},${cy}) scale(${f2(lerp(1, 1.035, p(lt, 0, D)))}) translate(${-cx},${-cy})`); }
    // estado del guiso por modo
    let onion = 0, onionCk = 0, flour = 0, red = 1, musOn = 1, pap = 0, heat = 1;
    if (m === 'sofrito') { onion = 1; onionCk = eInOut(p(lt, D * .25, D * .6)); red = 0; musOn = 0; heat = .5; }
    if (m === 'harina') { onion = 1; onionCk = 1; flour = eInOut(p(lt, D * .2, D * .45)); red = 0; musOn = 0; heat = .5; }
    if (m === 'salsa') { onion = 1 - eInOut(p(lt, D * .3, D * .4)) * .75; onionCk = 1; flour = 1; red = eInOut(p(lt, D * .3, D * .45)); pap = eInOut(p(lt, D * .45, D * .2)); musOn = 0; }
    if (m === 'junta') { onion = .2; onionCk = 1; musOn = 0; }
    base.setAttribute('fill', hexMix('#E2B54A', '#D9B98A', flour)); vis(base, 1 - red);
    dice.forEach((d, i) => { const k = m === 'sofrito' ? clamp(p(lt, D * .05 + d.d * D * .25, .35)) : 1; d.e.setAttribute('fill', d.garlic ? hexMix('#FBF6E4', '#F1D38A', onionCk) : hexMix(K.onion, K.onionCk, onionCk)); vis(d.e, onion * k * (red > .5 ? .55 : 1)); });
    dust.forEach((e, i) => { if (m === 'harina') { e.setAttribute('fill', '#FBF7EE'); vis(e, clamp(flour * 60 - i) * (1 - .6 * clamp(p(lt, D * .7, D * .2)))); } else if (m === 'salsa') { e.setAttribute('fill', '#B7281A'); vis(e, clamp(pap * 60 - i) * (1 - clamp(p(lt, D * .75, D * .2)))); } else vis(e, 0); });
    flecks.forEach((e, i) => vis(e, (m === 'sofrito' || m === 'harina' || m === 'salsa') ? 0 : 1));
    st.forEach((pp, i) => { pp.setAttribute('d', steamD(cx - 210 + i * 140, cy - 70, i, t, 200)); pp.setAttribute('opacity', f2((.08 + .06 * Math.sin(t * 1.3 + i)) * heat)); });
    bubbles.forEach(b => { const ph = (t * b.sp + b.ph) % 1; b.c.setAttribute('cx', f1(b.x)); b.c.setAttribute('cy', f1(b.y)); b.c.setAttribute('r', f1(2 + ph * 8)); b.c.setAttribute('opacity', f2((1 - ph) * .7 * red)); });
    sheen.setAttribute('opacity', f2(.1 + .08 * red));
    toms.forEach((tt, i) => { if (m !== 'salsa') { vis(tt.e, 0); return; } const k = eOut(p(lt, D * .22 + i * .25, .4)); tt.e.setAttribute('cx', f1(tt.x)); tt.e.setAttribute('cy', f1(tt.y)); tt.e.setAttribute('rx', f1(30 + 20 * k)); vis(tt.e, (k > 0 ? .9 : 0) * (1 - clamp(p(lt, D * .55, D * .2)))); });
    // mejillones: en junta entran uno a uno y la salsa los va cubriendo
    mus.forEach((M, i) => {
      if (m === 'junta') {
        const k = eOut(p(lt, D * .1 + i * (D * .4 / mus.length), .45));
        M.place(M.sx, M.sy - (1 - k) * 120); vis(M.g, k > 0 ? 1 : 0); M.sauce(clamp(p(lt, D * .55 + M.d * D * .15, .5)));
      } else { vis(M.g, musOn); M.place(M.sx, M.sy); }
    });
    // gancho / cierre: el protagonista late un poco y gotea salsa
    drops.forEach(d => vis(d, 0)); heroDrops.forEach(d => vis(d, 0));
    if (hero) {
      const by = Math.sin(t * 2.2) * 5;
      hero.place(cx - 60, cy + 250 + by, -14 + Math.sin(t * 1.4) * 2, 1.95);
      heroDrops.forEach((d, i) => { const ph = (t * .9 + i * .5) % 1; d.setAttribute('cx', f1(cx - 40 + i * 70)); d.setAttribute('cy', f1(cy + 312 + ph * 60 + by)); vis(d, (1 - ph) * .9); });
    }
    if (bread) {
      // 0 s: en alto a la derecha · 1 s: mojando en la salsa · 2 s: sube empapado y gotea
      let dip, lift;
      if (hook) { dip = eInOut(p(lt, .05, .85)); lift = eInOut(p(lt, 1.15, .8)); }
      else { dip = eInOut(p(lt, D * .3, .9)); lift = eInOut(p(lt, D * .3 + 1.1, .9)); }
      const bx = lerp(lerp(840, 720, dip), 820, lift), by = lerp(lerp(cy - 230, cy - 40, dip), cy - 250, lift), br = lerp(lerp(28, 8, dip), 22, lift);
      bread.g.setAttribute('transform', `translate(${f1(bx)},${f1(by)}) rotate(${f1(br)}) scale(${big ? .92 : .8})`);
      vis(bread.g, hook ? 1 : clamp(p(lt, D * .2, .3)));
      const soaked = clamp(dip * 1.3); bread.soak.setAttribute('opacity', f2(soaked * .95)); bread.soakHi.setAttribute('opacity', f2(soaked * .5));
      drops.forEach((d, i) => { const ph = (lt * 1.3 + i * .33) % 1; d.setAttribute('cx', f1(bx - 20 + i * 26)); d.setAttribute('cy', f1(by + 120 + ph * 150)); vis(d, lift > .25 ? (1 - ph) : 0); });
    }
    if (spoon) {
      const on = clamp(p(lt, D * .3, .3)) * (1 - p(lt, D * .85, .2)), a = t * 3;
      spoon.setAttribute('transform', `translate(${f1(cx + Math.cos(a) * 170)},${f1(cy + 10 + Math.sin(a) * 70)}) rotate(${f1(Math.sin(a) * 8)})`); vis(spoon, on);
    }
    if (bottle) {
      const on = clamp(p(lt, D * .02, .25)) * (1 - p(lt, D * .3, .15)), tilt = eInOut(p(lt, D * .02, .6));
      const bx = 300, by = 870, ang = lerp(20, 112, tilt), ar = ang * Math.PI / 180;
      bottle.setAttribute('transform', `translate(${bx},${by}) rotate(${f1(ang)}) scale(.8)`); vis(bottle, on);
      const mx = bx + .8 * 250 * Math.sin(ar), my = by - .8 * 250 * Math.cos(ar), pk = clamp(p(lt, D * .08, .2)) * (1 - p(lt, D * .28, .1));
      wine.setAttribute('d', `M${f1(mx)},${f1(my)} Q${f1(mx + 20)},${f1((my + cy) / 2)} ${f1(mx + 30)},${f1(cy)}`); wine.setAttribute('stroke-width', f1(3 + 10 * pk)); vis(wine, pk > .02 ? .95 : 0);
    }
    fall.forEach(f => {
      const t0 = m === 'harina' ? D * .15 : D * .42, on = clamp(p(lt, t0, .2)) * (1 - p(lt, t0 + D * .3, .15)), ph = (t * 1.2 + f.d) % 1;
      f.c.setAttribute('cx', f1(f.x + Math.sin(ph * 6 + f.d * 9) * 8)); f.c.setAttribute('cy', f1(lerp(760, cy - 20, ph))); f.c.setAttribute('fill', m === 'harina' ? '#FBF7EE' : '#C42A1A'); vis(f.c, on * (1 - ph * .3));
    });
    if (tm) {
      const k = m === 'salsa' ? eInOut(p(lt, D * .45, D * .42)) : eInOut(p(lt, D * .5, D * .38));
      tm.set(k, m === 'salsa' ? 5 : 2); vis(tm.g, clamp(p(lt, D * (m === 'salsa' ? .4 : .45), .3)));
      tm.g.setAttribute('transform', `translate(905,815) scale(${f2(1 + .08 * Math.sin(Math.PI * p(lt, D * .88, .4)))})`);
    }
    spk.forEach(s => { const k = .5 + .5 * Math.sin(t * 3 + s.i * 1.7); s.g.setAttribute('transform', `translate(${s.x},${s.y}) scale(${f2(.4 + k * .8)}) rotate(${f1(t * 40)})`); s.g.setAttribute('opacity', f2(k * .9)); });
  };
};

// ---- PASADO (el error): media concha grande; la carne encoge, se oscurece y se arruga; reloj que no para; cruz ----
ILL.pasado = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const cx = 520, cy = 1120;
  const A = mej(G(root), cx, cy, { s: 2.6, sq: .82, rot: -8, kind: 'half' });
  const steam = G(root), st = [0, 1, 2].map(() => mk('path', { fill: 'none', stroke: '#fff', 'stroke-linecap': 'round', 'stroke-width': 14 }, steam));
  const clk = G(root, { transform: 'translate(890,815)' });
  clk.innerHTML = `<circle r="84" fill="rgba(6,12,23,.92)" stroke="rgba(255,245,234,.3)" stroke-width="12"/>${[...Array(12)].map((_, i) => `<path d="M0,-66 L0,-56" stroke="#FFF5EA" stroke-width="6" stroke-linecap="round" transform="rotate(${i * 30})"/>`).join('')}`;
  const ring = mk('circle', { r: 84, fill: 'none', stroke: K.red, 'stroke-width': 12, opacity: 0 }, clk);
  const hand = mk('path', { d: 'M0,10 L0,-60', stroke: '#FF8466', 'stroke-width': 9, 'stroke-linecap': 'round' }, clk);
  mk('circle', { r: 10, fill: '#FF8466' }, clk);
  const x = G(root);
  x.innerHTML = `<circle r="62" fill="${K.red}" stroke="${K.cream}" stroke-width="8"/><path d="M-26,-26 L26,26 M26,-26 L-26,26" stroke="${K.cream}" stroke-width="14" stroke-linecap="round"/>`;
  return (lt, D, t) => {
    appear(root, lt, false);
    const dk = eInOut(p(lt, D * .18, D * .5));
    A.dry(dk);
    A.place(cx, cy + Math.sin(t * 1.4) * 4, -8 - dk * 4, 2.6);
    st.forEach((pp, i) => { pp.setAttribute('d', steamD(cx - 150 + i * 150, cy - 150, i, t, 150)); pp.setAttribute('opacity', f2(.09 + .05 * Math.sin(t * 1.3 + i))); });
    hand.setAttribute('transform', `rotate(${f1(lt * 260)})`);
    ring.setAttribute('opacity', f2(clamp(p(lt, D * .45, .4)) * (.6 + .4 * Math.sin(t * 8))));
    const xk = eBack(p(lt, D * .68, .4)); x.setAttribute('transform', `translate(210,830) scale(${f2(xk)})`); vis(x, xk > 0 ? 1 : 0);
  };
};

// ---- LIMPIA: mejillón cerrado grande con barbas y adherencias; tijeras cortan las barbas; estropajo frota; uno roto, fuera ----
ILL.limpia = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const cx = 520, cy = 1040;
  const A = mej(G(root), cx, cy, { s: 2.5, sq: .85, rot: -6, kind: 'closed', beard: true, barn: true });
  // tijeras (dos hojas que se cierran)
  const sc = G(root), bl1 = G(sc), bl2 = G(sc);
  const blade = `<path d="M0,0 L200,-14 L200,6 Z" fill="url(#mSteel)" stroke="#5f666d" stroke-width="3"/><ellipse cx="250" cy="-4" rx="46" ry="30" fill="none" stroke="#D63A22" stroke-width="14"/>`;
  bl1.innerHTML = blade; bl2.innerHTML = blade;
  mk('circle', { r: 9, fill: '#3a3f45' }, sc);
  // estropajo de alambre (nanas)
  const wool = G(root);
  wool.innerHTML = `<ellipse rx="96" ry="62" fill="#9aa1a8"/>` + [...Array(26)].map(() => { const a = rnd() * 6.283, r = 20 + rnd() * 60; return `<ellipse cx="${f1(Math.cos(a) * r * .9)}" cy="${f1(Math.sin(a) * r * .55)}" rx="${f1(14 + rnd() * 16)}" ry="${f1(6 + rnd() * 8)}" fill="none" stroke="${rnd() < .5 ? '#e1e5e8' : '#6d747b'}" stroke-width="3" transform="rotate(${f1(rnd() * 180)} ${f1(Math.cos(a) * r * .9)} ${f1(Math.sin(a) * r * .55)})"/>`; }).join('');
  const shine = mk('path', { d: `M${cx - 170},${cy - 60} C${cx - 90},${cy - 120} ${cx + 60},${cy - 130} ${cx + 180},${cy - 80}`, fill: 'none', stroke: '#fff', 'stroke-width': 12, 'stroke-linecap': 'round', opacity: 0 }, root);
  // el roto: abajo a la izquierda, con grieta y cruz
  const rotoG = G(root), roto = mej(rotoG, 210, 1330, { s: .95, sq: .85, rot: 20, kind: 'closed' });
  const crack = mk('path', { d: 'M196,1290 l16,18 l-12,14 l18,20 l-10,14', fill: 'none', stroke: '#E9E2D2', 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, rotoG);
  const x = G(root);
  x.innerHTML = `<circle r="46" fill="${K.red}" stroke="${K.cream}" stroke-width="7"/><path d="M-19,-19 L19,19 M19,-19 L-19,19" stroke="${K.cream}" stroke-width="11" stroke-linecap="round"/>`;
  return (lt, D, t) => {
    appear(root, lt, false);
    // tijeras: entran, cortan, salen
    const sOn = clamp(p(lt, D * .08, .25)) * (1 - p(lt, D * .45, .15)), snip = Math.abs(Math.sin(Math.PI * clamp(p(lt, D * .2, D * .16)) * 2));
    sc.setAttribute('transform', `translate(${f1(lerp(700, 560, eOut(p(lt, D * .08, .4))))},${f1(cy + 140)}) rotate(160)`); vis(sc, sOn);
    bl1.setAttribute('transform', `rotate(${f1(-6 - 16 * (1 - snip))})`); bl2.setAttribute('transform', `rotate(${f1(6 + 16 * (1 - snip))}) scale(1,-1)`);
    // barbas: tras el corte caen y desaparecen
    const cut = clamp(p(lt, D * .3, .5));
    if (A.beard) { A.beard.setAttribute('transform', `translate(0,${f1(cut * 60)})`); vis(A.beard, 1 - cut); }
    // estropajo: frota y limpia
    const wOn = clamp(p(lt, D * .45, .25)) * (1 - p(lt, D * .8, .15)), a = t * 9;
    wool.setAttribute('transform', `translate(${f1(cx + Math.cos(a) * 120)},${f1(cy - 30 + Math.sin(a * .5) * 30)}) rotate(${f1(Math.sin(a) * 12)})`); vis(wool, wOn);
    const cl = clamp(p(lt, D * .5, D * .3)); A.clean(cl); shine.setAttribute('opacity', f2(cl * .35 * (.7 + .3 * Math.sin(t * 3))));
    // el roto
    const rk = clamp(p(lt, D * .72, .3)); vis(rotoG, rk * (1 - clamp(p(lt, D * .92, .2)) * .5));
    const xk = eBack(p(lt, D * .78, .35)); x.setAttribute('transform', `translate(300,1260) scale(${f2(xk)})`); vis(x, xk > 0 ? 1 : 0);
  };
};

// ---- OLLA: olla de acero tapada sobre llama azul; la tapa baila y sale; los mejillones se abren; los abiertos, al plato ----
ILL.olla = (box, o) => {
  const svg = page(box, DEFS), defs = svg.querySelector('defs'), root = G(svg);
  const cx = 470, top = 980, RX = 300, RY = 96, H = 280;
  // llama
  mk('ellipse', { cx, cy: top + H + 40, rx: RX - 20, ry: 30, fill: '#1a1d20' }, root);
  const flames = [...Array(9)].map((_, i) => mk('path', { fill: 'url(#mFlame)' }, root));
  // cuerpo de la olla
  mk('path', { d: `M${cx - RX},${top} L${cx - RX + 12},${top + H} A${RX - 12},${RY * .7} 0 0 0 ${cx + RX - 12},${top + H} L${cx + RX},${top}Z`, fill: 'url(#mSteel)', stroke: '#4d545a', 'stroke-width': 5 }, root);
  [-1, 1].forEach(sg => mk('rect', { x: sg < 0 ? cx - RX - 62 : cx + RX + 4, y: top + 40, width: 58, height: 26, rx: 13, fill: '#2b2f33' }, root));
  mk('ellipse', { cx, cy: top, rx: RX, ry: RY, fill: '#8d949a', stroke: '#4d545a', 'stroke-width': 5 }, root);
  mk('ellipse', { cx, cy: top + 6, rx: RX - 18, ry: RY - 14, fill: '#2e3236' }, root);
  const cid = 'ol' + (++uid), cp = mk('clipPath', { id: cid }, defs); mk('ellipse', { cx, cy: top + 6, rx: RX - 20, ry: RY - 16 }, cp);
  // mejillones dentro (asoman por la boca): se abren uno a uno
  const inG = G(root), mus = [];
  [[-180, -10], [-60, -26], [60, -24], [180, -8], [-120, 30], [0, 26], [120, 30]].forEach(([dx, dy], i) => {
    const M = mej(inG, cx + dx, top + dy - 6, { s: .62, sq: .7, rot: (i * 47) % 360 - 150, kind: 'open', open: 0 }); M.d = i; M.sx = cx + dx; M.sy = top + dy - 6; mus.push(M);
  });
  // labio delantero por encima
  mk('path', { d: `M${cx - RX},${top} A${RX},${RY} 0 0 0 ${cx + RX},${top} L${cx + RX - 18},${top + 6} A${RX - 18},${RY - 14} 0 0 1 ${cx - RX + 18},${top + 6}Z`, fill: '#a9b0b6', stroke: '#4d545a', 'stroke-width': 3 }, root);
  const steam = G(root), st = [0, 1, 2, 3].map(() => mk('path', { fill: 'none', stroke: '#fff', 'stroke-linecap': 'round', 'stroke-width': 16 }, steam));
  // tapa
  const lid = G(root);
  lid.innerHTML = `<ellipse cx="0" cy="0" rx="${RX + 8}" ry="${RY + 4}" fill="#b3bac0" stroke="#4d545a" stroke-width="5"/><ellipse cx="0" cy="-10" rx="${RX - 30}" ry="${RY - 26}" fill="#c9cfd5"/><path d="M${-RX * .6},-30 C${-RX * .3},-60 ${RX * .2},-62 ${RX * .5},-44" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".6"/><rect x="-46" y="-52" width="92" height="30" rx="15" fill="#2b2f33"/>`;
  // plato blanco a la derecha donde van los abiertos
  const PX = 860, PY = 1335;
  const plate = G(root, { transform: `translate(${PX},${PY})` });
  plate.innerHTML = `<ellipse cx="0" cy="14" rx="150" ry="44" fill="rgba(0,0,0,.4)"/><ellipse cx="0" cy="0" rx="150" ry="50" fill="${K.enamel}" stroke="#9c8f78" stroke-width="4"/><ellipse cx="0" cy="2" rx="106" ry="32" fill="#E3D9C8"/>`;
  const out = [0, 1, 2].map(i => mej(G(root), PX, PY, { s: .55, sq: .7, rot: -20 + i * 30, kind: 'half' }));
  return (lt, D, t) => {
    appear(root, lt, false);
    flames.forEach((f, i) => { const fx = cx - 220 + i * 55, h = 46 + 16 * Math.sin(t * 9 + i * 1.7); f.setAttribute('d', `M${fx - 20},${top + H + 36} Q${fx},${f1(top + H + 36 - h * 1.6)} ${fx + 20},${top + H + 36}Z`); f.setAttribute('opacity', '.95'); });
    const lidOff = eInOut(p(lt, D * .36, D * .16)), rattle = (1 - lidOff) * clamp(p(lt, D * .08, .3));
    lid.setAttribute('transform', `translate(${f1(cx + lidOff * 330)},${f1(top - 8 - Math.abs(Math.sin(t * 18)) * 10 * rattle - lidOff * 230)}) rotate(${f1(Math.sin(t * 15) * 2 * rattle + lidOff * 18)}) scale(${f2(1 - lidOff * .45)})`);
    vis(lid, 1 - clamp(p(lt, D * .44, .15)));
    st.forEach((pp, i) => { pp.setAttribute('d', steamD(cx - 200 + i * 130, top - 20, i, t, 220)); pp.setAttribute('opacity', f2((.06 + .05 * Math.sin(t * 1.3 + i)) * (rattle * .6 + lidOff * 1.4))); });
    mus.forEach((M, i) => {
      const k = eOut(p(lt, D * .45 + i * D * .045, .4)); M.set(k);
      const gone = i < 3 ? eInOut(p(lt, D * .78 + i * .12, .3)) : 0; vis(M.g, 1 - gone);
    });
    vis(plate, clamp(p(lt, D * .7, .25)));
    out.forEach((M, i) => { const k = eOut(p(lt, D * .78 + i * .12, .4)); M.place(PX - 60 + i * 60, PY - 10 - (1 - k) * 90 - (i === 1 ? 10 : 0), -20 + i * 30, .55); vis(M.g, k > 0 ? 1 : 0); });
  };
};

// ---- CERRADO (ojo): fuente de mejillones abiertos; uno sigue cerrado: tiembla, cruz roja y se va ----
ILL.cerrado = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const cx = 540, cy = 1110;
  root.innerHTML = '';
  const tray = G(root);
  tray.innerHTML = `<ellipse cx="${cx}" cy="${cy + 40}" rx="430" ry="190" fill="rgba(0,0,0,.45)"/><ellipse cx="${cx}" cy="${cy + 20}" rx="430" ry="190" fill="#F4EDE1" stroke="#9c8f78" stroke-width="5"/><ellipse cx="${cx}" cy="${cy + 20}" rx="404" ry="168" fill="none" stroke="${K.navy}" stroke-width="7"/><ellipse cx="${cx}" cy="${cy + 26}" rx="360" ry="140" fill="#E3D9C8"/>`;
  const mus = [];
  [[-260, -50], [-90, -70], [90, -70], [260, -50], [-250, 80], [250, 80]].forEach(([dx, dy], i) => mus.push(mej(G(root), cx + dx, cy + dy, { s: .82, sq: .74, rot: -20 + i * 13, kind: 'open', open: 1 })));
  const badG = G(root), bad = mej(badG, cx, cy + 70, { s: 1.0, sq: .78, rot: 8, kind: 'closed' });
  const halo = mk('ellipse', { cx, cy: cy + 70, rx: 150, ry: 92, fill: 'none', stroke: '#FFD166', 'stroke-width': 8, opacity: 0 }, root);
  const x = G(root);
  x.innerHTML = `<circle r="58" fill="${K.red}" stroke="${K.cream}" stroke-width="8"/><path d="M-24,-24 L24,24 M24,-24 L-24,24" stroke="${K.cream}" stroke-width="13" stroke-linecap="round"/>`;
  const chk = G(root);
  chk.innerHTML = `<circle r="56" fill="#3E9A4A" stroke="${K.cream}" stroke-width="8"/><path d="M-24,2 L-6,20 L26,-18" fill="none" stroke="${K.cream}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>`;
  return (lt, D, t) => {
    appear(root, lt, false);
    const shake = clamp(p(lt, D * .15, .3)) * (1 - clamp(p(lt, D * .5, .1)));
    const gone = eInOut(p(lt, D * .62, .5));
    bad.place(cx + Math.sin(t * 30) * 7 * shake, cy + 70 + gone * 60, 8 + Math.sin(t * 26) * 4 * shake, 1.0 * (1 - gone * .5));
    vis(badG, 1 - gone);
    halo.setAttribute('opacity', f2(clamp(p(lt, D * .12, .3)) * (1 - gone) * (.5 + .5 * Math.sin(t * 6))));
    const xk = eBack(p(lt, D * .4, .35)); x.setAttribute("transform", `translate(${cx + 120},${cy + 20}) scale(${f2(xk * (1 - gone))})`); vis(x, xk > 0 && gone < 1 ? 1 : 0);
    const ck = eBack(p(lt, D * .78, .35)); chk.setAttribute('transform', `translate(905,820) scale(${f2(ck)})`); vis(chk, ck > 0 ? 1 : 0);
  };
};
