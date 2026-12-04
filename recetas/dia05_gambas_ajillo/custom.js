// Día 5 · Gambas al ajillo exprés — ilustraciones y fondo propios (cazuela de barro, ajo, guindilla, salsa XO).
// Se ejecuta dentro de engine.html con acceso a sus helpers (mk, div, pop, p, lerp, eBack, eOut, eInOut, rnd, hexMix, steamD, ILL…)

// ---- fondo: pavesas que suben y destellos ----
const DECO = document.getElementById('deco');
const embers = [...Array(34)].map(() => { const s = 4 + rnd() * 7; return { d: div('ember', null, `width:${s}px;height:${s}px`, DECO), x: rnd() * 1080, y: rnd() * 1920, v: 40 + rnd() * 90, ph: rnd() * 6.28, s } });
const twk = [...Array(12)].map(() => ({ d: div('tw', '✦', null, DECO), x: 40 + rnd() * 1000, y: 230 + rnd() * 1300, ph: rnd() * 6.28 }));
twk.forEach(s => { s.d.style.left = s.x + 'px'; s.d.style.top = s.y + 'px' });
window.ON_RENDER = t => {
  for (const b of embers) {
    const y = ((b.y - t * b.v) % 2000 + 2000) % 2000 - 40;
    b.d.style.transform = `translate(${b.x + Math.sin(t * 1.1 + b.ph) * 26}px,${y}px)`;
    b.d.style.opacity = (.25 + .45 * Math.abs(Math.sin(t * 1.7 + b.ph))) * Math.min(1, y / 500);
  }
  for (const s of twk) s.d.style.opacity = Math.max(0, Math.sin(t * 1.6 + s.ph)) * .5;
};

// ---- gamba pelada con cola (curl .1 = cruda y estirada · .42 = C · 1 = O; cook 0 gris → 1 rosa) ----
function gamba(g, curl, cook, size = 1) {
  const key = curl.toFixed(2) + cook.toFixed(2) + size; if (g._k === key) return; g._k = key;
  g.innerHTML = '';
  const col = hexMix('#b9c3c6', '#ff9468', cook), dark = hexMix('#7b888c', '#d5502b', cook), light = hexMix('#e6edee', '#ffd9c7', cook);
  const R = 58 * size, sweep = (140 + 200 * curl) * Math.PI / 180, start = Math.PI * .5 - sweep / 2, n = 7, pts = [];
  for (let i = 0; i <= n; i++) { const a = start + sweep * (i / n); pts.push([R * Math.cos(a), R * Math.sin(a), a]) }
  const [tx, ty, ta] = pts[n];
  for (let k = -1; k <= 1; k++) {
    const aa = ta + Math.PI / 2 + k * .5, cx = tx + Math.cos(aa) * 20 * size, cy = ty + Math.sin(aa) * 20 * size;
    mk('ellipse', { cx, cy, rx: 20 * size, ry: 8 * size, fill: hexMix(dark, '#ffffff', .15), stroke: dark, 'stroke-width': 2, transform: `rotate(${aa * 180 / Math.PI} ${cx} ${cy})` }, g);
  }
  for (let i = n; i >= 0; i--) {
    const [x, y, a] = pts[i], w = (31 - i * 2.7) * size, deg = a * 180 / Math.PI + 90;
    mk('ellipse', { cx: x, cy: y, rx: w * 1.08, ry: w * .95, fill: col, stroke: dark, 'stroke-width': 2.5 * size, transform: `rotate(${deg} ${x} ${y})` }, g);
    const hx = x + Math.cos(a) * w * .38, hy = y + Math.sin(a) * w * .38;
    mk('ellipse', { cx: hx, cy: hy, rx: w * .55, ry: w * .17, fill: light, opacity: .75, transform: `rotate(${deg} ${hx} ${hy})` }, g);
  }
}
function gambaSVG(parent, style) {
  const sv = document.createElementNS(NS, 'svg'); sv.setAttribute('viewBox', '-110 -110 220 220'); sv.setAttribute('class', 'a');
  sv.style.cssText = style + ';overflow:visible'; const g = mk('g', {}, sv); parent.appendChild(sv); return { sv, g };
}
// ---- lámina de ajo (gold 0 crudo · 1 dorado claro · 2 marrón quemado) ----
const ajoCol = gold => gold <= 1 ? hexMix('#f7efd9', '#e8b458', gold) : hexMix('#e8b458', '#4a2610', Math.min(1, gold - 1));
function ajo(g, gold, s = 1) {
  g.innerHTML = '';
  const c = ajoCol(gold), d = hexMix(c, '#2a1206', .35);
  mk('path', { d: `M0,${-20 * s} C${17 * s},${-17 * s} ${19 * s},${8 * s} 0,${20 * s} C${-19 * s},${8 * s} ${-17 * s},${-17 * s} 0,${-20 * s}Z`, fill: c, stroke: d, 'stroke-width': Math.max(1.5, 1.6 * s) }, g);
  mk('path', { d: `M0,${-10 * s} Q${4 * s},0 0,${11 * s}`, fill: 'none', stroke: d, 'stroke-width': Math.max(1.2, 1.3 * s), opacity: .6, 'stroke-linecap': 'round' }, g);
}

// ---- CAZUELA de barro: aceite, ajo, guindilla, gambas, XO, perejil, limón, pan, fuego y reloj ----
ILL.cazuela = (box, o) => {
  const id = ++uid, T = o.top || 820, X = 140;
  box.innerHTML = `<svg viewBox="0 0 800 560" style="position:absolute;left:${X}px;top:${T}px;width:800px;height:560px;overflow:visible">
  <defs><linearGradient id="cz${id}" x1="0" x2="1"><stop offset="0" stop-color="#7c3216"/><stop offset=".3" stop-color="#c2603a"/><stop offset=".6" stop-color="#a64a25"/><stop offset="1" stop-color="#6d2a12"/></linearGradient>
  <radialGradient id="ol${id}" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#f7cf5c"/><stop offset="1" stop-color="#c8881c"/></radialGradient></defs>
  <g class="steam" fill="none" stroke="#fff" stroke-linecap="round"></g>
  <ellipse cx="400" cy="492" rx="370" ry="42" fill="rgba(0,0,0,.4)"/>
  <ellipse cx="400" cy="476" rx="250" ry="24" fill="#19191b"/>
  <ellipse cx="36" cy="224" rx="54" ry="30" fill="#8a3a1b"/><ellipse cx="764" cy="224" rx="54" ry="30" fill="#8a3a1b"/>
  <path d="M40,200 A360,160 0 0 0 760,200 Q745,410 570,460 L230,460 Q55,410 40,200Z" fill="url(#cz${id})"/>
  <g class="fire"></g>
  <ellipse cx="400" cy="200" rx="360" ry="160" fill="#cf6b40"/>
  <path d="M62,160 A345,140 0 0 1 738,160" fill="none" stroke="#eda27c" stroke-width="6" opacity=".7" stroke-linecap="round"/>
  <ellipse cx="400" cy="208" rx="328" ry="140" fill="#6a2a12"/>
  <ellipse cx="400" cy="222" rx="304" ry="122" fill="url(#ol${id})"/>
  <ellipse cx="320" cy="170" rx="120" ry="20" fill="rgba(255,255,255,.22)"/>
  <g class="bub"></g><g class="xo"></g><g class="gar"></g><g class="chi"></g><g class="shr"></g><g class="par"></g></svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s);
  const pos = (a, r) => [400 + Math.cos(a) * r * 258, 222 + Math.sin(a) * r * 92];
  const steam = [...Array(3)].map(() => mk('path', {}, q('.steam')));
  const flames = [...Array(9)].map((_, i) => ({ a: mk('path', { fill: '#ff7a1a' }, q('.fire')), b: mk('path', { fill: '#ffd54a' }, q('.fire')), x: 215 + i * 46, ph: rnd() * 6.28 }));
  const bubs = [...Array(34)].map(() => { const [x, y] = pos(rnd() * 6.28, Math.sqrt(rnd())); return { c: mk('circle', { fill: 'none', stroke: '#fff3c4', 'stroke-width': 2.5 }, q('.bub')), x, y, ph: rnd(), sp: 1.6 + rnd() * 2 } });
  const hasGar = o.garlic != null || o.garlicDrop;
  const gar = hasGar ? [...Array(15)].map((_, i) => { const [x, y] = pos(i * 2.4 + rnd(), .25 + .72 * Math.sqrt((i + .5) / 15)); const g = mk('g', {}, q('.gar')); return { g, x, y, rot: rnd() * 360, i, last: -1 } }) : [];
  const chi = (o.chili ? [[-.55, .1, 25], [.5, .35, -40]] : []).map(([dx, dy, rot], i) => {
    const g = mk('g', {}, q('.chi'));
    mk('path', { d: 'M-44,0 Q-10,-20 40,-6 Q46,0 40,6 Q-10,14 -44,0Z', fill: '#c9261b', stroke: '#7d120c', 'stroke-width': 2.5 }, g);
    mk('path', { d: 'M38,-6 q16,-8 22,-18', fill: 'none', stroke: '#4d7a2c', 'stroke-width': 6, 'stroke-linecap': 'round' }, g);
    mk('path', { d: 'M-30,-3 Q-5,-11 26,-5', fill: 'none', stroke: '#ff8a70', 'stroke-width': 3, opacity: .7, 'stroke-linecap': 'round' }, g);
    return { g, x: 400 + dx * 262, y: 222 + dy * 92, rot, i };
  });
  const N = o.shrimps || 0;
  const shr = [...Array(N)].map((_, i) => { const inner = i >= N - 2, [x, y] = inner ? pos(i * 3.14 + .2, .2) : pos(i / Math.max(1, N - 2) * 6.28 + .3, .74); return { g: mk('g', {}, q('.shr')), in: mk('g', {}, null), x, y, rot: rnd() * 360, i } });
  shr.forEach(s => s.g.appendChild(s.in));
  const xo = o.xo ? [...Array(12)].map((_, i) => { const [x, y] = pos(i * 1.9 + .4, .2 + .7 * rnd()); const g = mk('g', { opacity: 0 }, q('.xo'));
    mk('ellipse', { cx: x, cy: y, rx: 20 + rnd() * 12, ry: 9 + rnd() * 5, fill: '#7c1f10' }, g);
    for (let k = 0; k < 4; k++) mk('circle', { cx: x - 14 + rnd() * 28, cy: y - 5 + rnd() * 10, r: 3 + rnd() * 2.5, fill: k % 2 ? '#d8582f' : '#e9c08a' }, g); return { g, i } }) : [];
  const par = o.parsley ? [...Array(46)].map(() => { const [x, y] = pos(rnd() * 6.28, Math.sqrt(rnd()) * .95); return { c: mk('ellipse', { rx: 7, ry: 4, fill: rnd() < .5 ? '#3f8a2f' : '#5dab3c', opacity: 0 }, q('.par')), x, y, d: rnd(), r: rnd() * 180 } }) : [];
  // tarro y cuchara de XO
  let jar = null, spoon = null;
  if (o.xo === 'drop') {
    jar = document.createElementNS(NS, 'svg'); jar.setAttribute('viewBox', '0 0 160 200'); jar.setAttribute('class', 'a');
    jar.style.cssText = `left:${X - 60}px;top:${T - 120}px;width:176px;height:220px;opacity:0;overflow:visible`;
    jar.innerHTML = '<rect x="30" y="0" width="100" height="34" rx="8" fill="#e9c46a" stroke="#a9812c" stroke-width="4"/><rect x="14" y="30" width="132" height="166" rx="22" fill="#6f1a0e" stroke="#3d0c06" stroke-width="5"/><rect x="26" y="78" width="108" height="76" rx="8" fill="#FFF1DC"/><text x="80" y="136" text-anchor="middle" font-family="Fraunces" font-weight="800" font-size="56" fill="#b3201a">XO</text><rect x="26" y="44" width="14" height="140" rx="7" fill="#fff" opacity=".18"/>';
    box.appendChild(jar);
    spoon = document.createElementNS(NS, 'svg'); spoon.setAttribute('viewBox', '0 0 300 120'); spoon.setAttribute('class', 'a');
    spoon.style.cssText = 'width:300px;height:120px;opacity:0;overflow:visible';
    spoon.innerHTML = '<rect x="110" y="48" width="190" height="18" rx="9" fill="#cfd4d9"/><ellipse cx="66" cy="58" rx="66" ry="40" fill="#dfe3e7" stroke="#aab1b8" stroke-width="5"/><ellipse class="load" cx="66" cy="54" rx="50" ry="27" fill="#7c1f10"/><circle class="load" cx="50" cy="48" r="6" fill="#d8582f"/><circle class="load" cx="80" cy="60" r="5" fill="#e9c08a"/>';
    box.appendChild(spoon);
  }
  // limón
  let lemon = null, ldrops = [];
  if (o.lemon) {
    lemon = document.createElementNS(NS, 'svg'); lemon.setAttribute('viewBox', '0 0 200 130'); lemon.setAttribute('class', 'a');
    lemon.style.cssText = `left:${X + 560}px;top:${T - 70}px;width:200px;height:130px;opacity:0;overflow:visible`;
    lemon.innerHTML = '<path d="M10,20 A90,90 0 0 0 190,20 Z" fill="#f6d93a" stroke="#d1ae14" stroke-width="6"/><path d="M26,24 A74,74 0 0 0 174,24 Z" fill="#fbf0a0"/><g stroke="#e8cf4a" stroke-width="4"><line x1="100" y1="24" x2="100" y2="96"/><line x1="100" y1="24" x2="52" y2="80"/><line x1="100" y1="24" x2="148" y2="80"/></g>';
    box.appendChild(lemon);
    ldrops = [...Array(5)].map((_, i) => ({ d: div('a', null, 'width:14px;height:20px;border-radius:50% 50% 50% 50%/40% 40% 60% 60%;background:#f8e98a;opacity:0', box), i }));
  }
  // pan
  const bread = o.bread ? [[X - 80, T + 350, -14], [X + 650, T + 370, 12]].map(([l, tp, rot], i) => {
    const b = document.createElementNS(NS, 'svg'); b.setAttribute('viewBox', '0 0 240 150'); b.setAttribute('class', 'a');
    b.style.cssText = `left:${l}px;top:${tp}px;width:240px;height:150px;opacity:0;overflow:visible`;
    b.innerHTML = '<ellipse cx="120" cy="78" rx="116" ry="68" fill="#b97a34"/><ellipse cx="120" cy="72" rx="100" ry="56" fill="#f4dfb4"/><g fill="#e2c58d"><circle cx="80" cy="60" r="8"/><circle cx="130" cy="90" r="10"/><circle cx="160" cy="58" r="7"/><circle cx="105" cy="96" r="5"/><circle cx="60" cy="88" r="6"/></g>';
    box.appendChild(b); return { b, rot, i };
  }) : [];
  // reloj
  let tm = null;
  if (o.timer) {
    tm = document.createElementNS(NS, 'svg'); tm.setAttribute('viewBox', '0 0 200 200'); tm.setAttribute('class', 'a');
    tm.style.cssText = `left:${X + 620}px;top:${T + 310}px;width:190px;height:190px;opacity:0`;
    tm.innerHTML = '<circle cx="100" cy="100" r="84" fill="rgba(20,8,6,.85)" stroke="rgba(255,241,220,.3)" stroke-width="14"/><circle class="arc" cx="100" cy="100" r="84" fill="none" stroke="#FFB830" stroke-width="14" stroke-linecap="round" transform="rotate(-90 100 100)" stroke-dasharray="528" stroke-dashoffset="528"/><text x="100" y="118" text-anchor="middle" font-family="Fraunces" font-weight="800" font-size="50" fill="#FFF1DC">0</text>';
    box.appendChild(tm);
  }
  return (lt, D, t) => {
    const ins = o.instant, ent = eBack(p(lt, 0, .6));
    svg.style.opacity = ins ? 1 : clamp(p(lt, 0, .25));
    svg.style.transform = ins ? `scale(${lerp(1.05, 1, eOut(p(lt, 0, .5)))})` : `translateY(${(1 - ent) * 100}px)`;
    // fuego
    const fire = o.fireTo != null ? lerp(o.fire ?? 0, o.fireTo, eInOut(p(lt, D * .08, .6))) : (o.fire ?? 0);
    flames.forEach((f, i) => { const h = (34 + 16 * Math.sin(t * 9 + f.ph) + 8 * Math.sin(t * 17 + i)) * fire * 1.7, w = 20;
      f.a.setAttribute('d', `M${f.x - w},478 Q${f.x - w * 1.1},${478 - h * .5} ${f.x},${478 - h} Q${f.x + w * 1.1},${478 - h * .5} ${f.x + w},478Z`);
      f.b.setAttribute('d', `M${f.x - w * .5},478 Q${f.x - w * .6},${478 - h * .3} ${f.x},${478 - h * .55} Q${f.x + w * .6},${478 - h * .3} ${f.x + w * .5},478Z`);
      f.a.setAttribute('opacity', fire > .02 ? .95 : 0); f.b.setAttribute('opacity', fire > .02 ? .95 : 0) });
    const st = o.steam ?? 0;
    steam.forEach((pp, i) => { pp.setAttribute('d', steamD(280 + i * 120, 120, i, t, 240)); pp.setAttribute('opacity', (.12 + .07 * Math.sin(t * 1.3 + i)) * st); pp.setAttribute('stroke-width', 14 + i * 4) });
    const sz = o.sizzle ?? 0;
    bubs.forEach(b => { const ph = (t * b.sp + b.ph) % 1, on = ph < sz; b.c.setAttribute('cx', b.x); b.c.setAttribute('cy', b.y); b.c.setAttribute('r', on ? 2 + ph * 8 : 0); b.c.setAttribute('opacity', on ? (1 - ph / Math.max(sz, .01)) * .85 : 0) });
    // ajo
    const gold = o.garlicTo != null ? lerp(o.garlic ?? 0, o.garlicTo, eInOut(p(lt, D * .3, D * .55))) : (o.garlic ?? 0);
    gar.forEach(a => { const at = o.garlicDrop ? D * .1 + a.i * .07 : -1, k = o.garlicDrop ? p(lt, at, .4) : 1;
      const gq = Math.round(gold * 20) / 20; if (a.last !== gq) { ajo(a.g, gq, 1.05); a.last = gq }
      a.g.setAttribute('opacity', clamp(k * 2)); a.g.setAttribute('transform', `translate(${a.x + Math.sin(t * 2.3 + a.i) * 2 * sz},${lerp(a.y - 190, a.y, k * k)}) scale(1,.78) rotate(${a.rot})`) });
    chi.forEach(c => { const at = o.garlicDrop ? D * .1 + 1.1 + c.i * .25 : -1, k = o.garlicDrop ? p(lt, at, .4) : 1;
      c.g.setAttribute('opacity', clamp(k * 2)); c.g.setAttribute('transform', `translate(${c.x},${lerp(c.y - 190, c.y, k * k)}) scale(1,.75) rotate(${c.rot})`) });
    // gambas
    const cook = o.cook ? eInOut(p(lt, D * .3, D * .45)) : (o.cooked ? 1 : 0);
    shr.forEach(s => { const at = o.shrimpDrop ? D * .1 + s.i * .08 : -1, k = o.shrimpDrop ? p(lt, at, .4) : 1;
      gamba(s.in, lerp(.1, .42, cook), cook, .7);
      let fl = 1; if (o.cook) { const fk = p(lt, D * .52 + s.i * .05, .4); fl = Math.abs(Math.cos(Math.PI * fk)) * .85 + .15 }
      s.g.setAttribute('opacity', clamp(k * 2));
      s.g.setAttribute('transform', `translate(${s.x + Math.sin(t * 3 + s.i) * 2.5 * sz},${lerp(s.y - 220, s.y, k * k)}) scale(1,${.8 * fl}) rotate(${s.rot})`) });
    // XO
    const xoAt = D * .3;
    xo.forEach(x => x.g.setAttribute('opacity', o.xo === 'drop' ? clamp(p(lt, xoAt + .35 + x.i * .06, .3)) : 1));
    if (jar) { pop(jar, lt, .25, { scale: .6 });
      const k = eInOut(p(lt, xoAt - .7, .9)), sx = lerp(X - 10, X + 330, k), sy = lerp(T - 60, T + 110, k) - Math.sin(k * Math.PI) * 90;
      spoon.style.left = sx + 'px'; spoon.style.top = sy + 'px'; spoon.style.opacity = clamp(p(lt, xoAt - .8, .2)) * (1 - p(lt, xoAt + 1.1, .3));
      const tip = eInOut(p(lt, xoAt + .1, .4)); spoon.style.transform = `rotate(${lerp(8, -50, tip)}deg)`;
      spoon.querySelectorAll('.load').forEach(e => e.setAttribute('opacity', 1 - p(lt, xoAt + .25, .3))) }
    // perejil
    par.forEach(f => { f.c.setAttribute('transform', `rotate(${f.r} ${f.x} ${f.y})`); if (o.parsley !== 'drop') { f.c.setAttribute('opacity', 1); f.c.setAttribute('cx', f.x); f.c.setAttribute('cy', f.y); return }
      const at = D * .55 + f.d * .9, k = p(lt, at, .45); f.c.setAttribute('cx', f.x); const yy = lerp(f.y - 240, f.y, eOut(k)); f.c.setAttribute('cy', yy); f.c.setAttribute('transform', `rotate(${f.r} ${f.x} ${yy})`); f.c.setAttribute('opacity', k > 0 ? 1 : 0) });
    // limón
    if (lemon) { const la = D * .74; pop(lemon, lt, la, { scale: .5 }); lemon.style.transform += ` rotate(${lerp(0, 160, eInOut(p(lt, la + .3, .5)))}deg)`;
      ldrops.forEach(d => { const k = p(lt, la + .7 + d.i * .14, .45); d.d.style.left = (X + 640 + d.i * 9) + 'px'; d.d.style.top = lerp(T + 20, T + 170, k * k) + 'px'; d.d.style.opacity = k > 0 && k < 1 ? 1 : 0 }) }
    bread.forEach(b => { pop(b.b, lt, .6 + b.i * .25, { scale: .5 }); b.b.style.transform += ` rotate(${b.rot}deg)` });
    if (tm) { pop(tm, lt, .3, { scale: .6 }); const k = eInOut(p(lt, D * (o.timer.from ?? .12), D * (o.timer.span ?? .7))); tm.querySelector('.arc').setAttribute('stroke-dashoffset', 528 * (1 - k));
      tm.querySelector('text').textContent = Math.round(k * o.timer.to) + (o.timer.unit || '') }
  };
};

// ---- papel de cocina: gambas crudas, gotas que desaparecen y sal ----
ILL.papel = (box, o) => {
  const T = o.top || 800;
  const paper = div('a papel', null, `left:150px;top:${T}px;width:780px;height:470px;opacity:0`, box);
  const sh = [...Array(6)].map((_, i) => { const s = gambaSVG(box, 'width:230px;height:230px;opacity:0'); gamba(s.g, .1, 0, .95); return { ...s, x: 300 + (i % 3) * 240, y: T + 135 + Math.floor(i / 3) * 200, rot: -30 + rnd() * 60 + (i % 2 ? 180 : 0), i } });
  const drops = [...Array(22)].map(() => ({ d: div('a', null, 'width:22px;height:28px;border-radius:50% 50% 50% 50%/62% 62% 38% 38%;background:linear-gradient(#bfe6fb,#6fb9e6);opacity:0', box), x: 200 + rnd() * 680, y: T + 40 + rnd() * 390, d0: rnd() }));
  const salt = [...Array(60)].map(() => ({ d: div('a', null, `width:${5 + rnd() * 5}px;height:${5 + rnd() * 5}px;border-radius:2px;background:#fff;box-shadow:0 0 0 1.5px #cfc8ba;opacity:0`, box), x: 230 + rnd() * 620, y: T + 60 + rnd() * 350, d0: rnd() }));
  return (lt, D, t) => {
    pop(paper, lt, .05, { dy: 80 }); paper.style.transform += ' rotate(-3deg)';
    sh.forEach(s => { pop(s.sv, lt, .25 + s.i * .08, { scale: .5, dy: 0 }); s.sv.style.left = (s.x - 115) + 'px'; s.sv.style.top = (s.y - 115) + 'px'; s.sv.style.transform += ` rotate(${s.rot}deg)` });
    drops.forEach(d => { const on = clamp(p(lt, .5 + d.d0 * .3, .25)), off = p(lt, D * .22 + d.d0 * D * .3, .5); d.d.style.left = d.x + 'px'; d.d.style.top = d.y + 'px'; d.d.style.opacity = on * (1 - off) * .95; d.d.style.transform = `scale(${1 - off * .6})` });
    salt.forEach(s => { const at = D * .62 + s.d0 * D * .2, k = p(lt, at, .4); s.d.style.left = s.x + 'px'; s.d.style.top = lerp(s.y - 260, s.y, k * k) + 'px'; s.d.style.opacity = k > 0 ? .95 : 0 });
  };
};

// ---- ajo dorado vs marrón ----
ILL.ajos = (box, o) => {
  const T = o.top || 760;
  const mkA = (left, gold) => { const sv = document.createElementNS(NS, 'svg'); sv.setAttribute('viewBox', '-120 -130 240 260'); sv.setAttribute('class', 'a'); sv.style.cssText = `left:${left}px;top:${T}px;width:400px;height:430px;opacity:0;overflow:visible`;
    mk('ellipse', { cx: 0, cy: 118, rx: 90, ry: 14, fill: 'rgba(0,0,0,.35)' }, sv); const g = mk('g', {}, sv); ajo(g, gold, 5.2); box.appendChild(sv); return sv };
  const A = mkA(90, 1), B = mkA(590, 2);
  const l1 = div('lbl5', '✅ dorado claro', `left:60px;top:${T + 450}px;width:460px;opacity:0`, box);
  const l2 = div('lbl5', '❌ marrón: <span style="color:#FF8A5B">amarga</span>', `left:560px;top:${T + 450}px;width:460px;opacity:0`, box);
  const sm = [...Array(2)].map((_, i) => { const d = document.createElementNS(NS, 'svg'); d.setAttribute('class', 'a'); d.setAttribute('viewBox', '0 0 200 260'); d.style.cssText = `left:${690 + i * 90}px;top:${T - 130}px;width:200px;height:260px;overflow:visible`; const pp = mk('path', { fill: 'none', stroke: '#9a8f88', 'stroke-width': 14, 'stroke-linecap': 'round' }, d); box.appendChild(d); return { d, pp, i } });
  return (lt, D, t) => {
    pop(A, lt, .3, { scale: .6 }); pop(l1, lt, .55); pop(B, lt, .3 + D * .28, { scale: .6 }); pop(l2, lt, .55 + D * .28);
    A.style.transform += ` rotate(${Math.sin(t * 1.6) * 3}deg)`; B.style.transform += ` rotate(${Math.sin(t * 1.6 + 1) * 3}deg)`;
    sm.forEach(s => { s.pp.setAttribute('d', steamD(60, 250, s.i, t * 1.4, 220)); s.d.style.opacity = clamp(p(lt, .6 + D * .28, .5)) * (.3 + .1 * Math.sin(t * 2 + s.i)) });
  };
};

// ---- el punto: rosa, opaca y en C ----
ILL.punto = (box, o) => {
  const T = o.top || 760;
  const big = gambaSVG(box, `left:20px;top:${T + 20}px;width:520px;height:520px;opacity:0`); gamba(big.g, .42, 1, 1.45);
  const tags = ['rosa', 'opaca', 'en C ✅'].map((tx, i) => div('tag5', tx, `left:${690 + i * 14}px;top:${T + 10 + i * 96}px;opacity:0`, box));
  const sm = gambaSVG(box, `left:660px;top:${T + 290}px;width:250px;height:250px;opacity:0`); gamba(sm.g, 1, 1, .9);
  const bad = div('lbl5', '❌ en O: <span style="color:#FF8A5B">pasada</span>', `left:560px;top:${T + 520}px;width:460px;font-size:40px;opacity:0`, box);
  return (lt, D, t) => {
    pop(big.sv, lt, .25, { scale: .6 }); big.sv.style.transform += ` rotate(${Math.sin(t * 1.5) * 3}deg)`;
    tags.forEach((d, i) => pop(d, lt, .2 + D * (.12 + i * .1), { scale: .6, dy: 20 }));
    pop(sm.sv, lt, D * .68, { scale: .5 }); pop(bad, lt, D * .68 + .25);
  };
};
