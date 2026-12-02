// Día 3 · Langostinos cocidos en su punto — ilustraciones y fondo propios.
// Se ejecuta dentro de engine.html con acceso a sus helpers (mk, div, pop, p, lerp, eBack, eOut, eInOut, rnd, hexMix, ILL, POT, potSurf…)

const RAW = '#7f9093', COOKED = '#ff7b4a';

// ---- fondo: burbujas que suben ----
const bubs = [];
for (let i = 0; i < 26; i++) {
  const s = 8 + rnd() * 34;
  bubs.push({ d: div('bub', null, `width:${s}px;height:${s}px`, document.getElementById('deco')), x: rnd() * 1080, y: rnd() * 1920, s, v: 30 + rnd() * 60, ph: rnd() * 6.28 });
}
window.ON_RENDER = t => {
  for (const b of bubs) {
    const y = ((b.y - t * b.v) % 2000 + 2000) % 2000 - 40;
    b.d.style.transform = `translate(${b.x + Math.sin(t * 1.2 + b.ph) * 18}px,${y}px)`;
    b.d.style.opacity = .55;
  }
};

// ---- dibujo del langostino (curl 0 = abierto · ~.4 = C · 1 = O) ----
function shrimp(g, curl, col, size = 1) {
  g.innerHTML = '';
  const R = 62 * size, sweep = (150 + 190 * curl) * Math.PI / 180, start = Math.PI * .5 - sweep / 2;
  const dark = hexMix(col, '#3a1a10', .35), light = hexMix(col, '#ffffff', .35), n = 8;
  const pts = [];
  for (let i = 0; i <= n; i++) { const a = start + sweep * (i / n); pts.push([R * Math.cos(a), R * Math.sin(a), a]); }
  // antenas + rostro (cabeza = i=0)
  const [hx, hy, ha] = pts[0];
  mk('path', { d: `M${hx},${hy} q${-60 * size},${-40 * size} ${-150 * size},${-10 * size}`, fill: 'none', stroke: dark, 'stroke-width': 3 * size, 'stroke-linecap': 'round' }, g);
  mk('path', { d: `M${hx},${hy} q${-40 * size},${-70 * size} ${-120 * size},${-70 * size}`, fill: 'none', stroke: dark, 'stroke-width': 3 * size, 'stroke-linecap': 'round' }, g);
  // patas
  for (let i = 1; i < 6; i++) {
    const [x, y, a] = pts[i];
    mk('line', { x1: x, y1: y, x2: x * .62, y2: y * .62, stroke: dark, 'stroke-width': 3 * size, 'stroke-linecap': 'round' }, g);
  }
  // cola en abanico
  const [tx, ty, ta] = pts[n];
  for (let k = -1; k <= 1; k++) {
    const aa = ta + Math.PI / 2 + k * .45;
    mk('ellipse', { cx: tx + Math.cos(aa) * 20 * size, cy: ty + Math.sin(aa) * 20 * size, rx: 20 * size, ry: 9 * size, fill: hexMix(col, '#ffffff', .15), stroke: dark, 'stroke-width': 2, transform: `rotate(${aa * 180 / Math.PI} ${tx + Math.cos(aa) * 20 * size} ${ty + Math.sin(aa) * 20 * size})` }, g);
  }
  // segmentos del cuerpo (de la cola a la cabeza para que la cabeza quede encima)
  for (let i = n; i >= 0; i--) {
    const [x, y, a] = pts[i], w = (30 - i * 2.4) * size;
    mk('ellipse', { cx: x, cy: y, rx: w * 1.05, ry: w * .95, fill: col, stroke: dark, 'stroke-width': 2.5 * size, transform: `rotate(${a * 180 / Math.PI + 90} ${x} ${y})` }, g);
    mk('ellipse', { cx: x + Math.cos(a) * w * .35, cy: y + Math.sin(a) * w * .35, rx: w * .55, ry: w * .18, fill: light, opacity: .7, transform: `rotate(${a * 180 / Math.PI + 90} ${x + Math.cos(a) * w * .35} ${y + Math.sin(a) * w * .35})` }, g);
  }
  // ojo
  mk('circle', { cx: hx - 10 * size, cy: hy - 14 * size, r: 6 * size, fill: '#1a0f0a' }, g);
}
function shrimpSVG(parent, style) {
  const sv = document.createElementNS(NS, 'svg');
  sv.setAttribute('viewBox', '-200 -170 360 340'); sv.setAttribute('class', 'a');
  sv.style.cssText = style + ';overflow:visible';
  const g = mk('g', {}, sv); parent.appendChild(sv); return { sv, g };
}

// ---- C vs O (gancho y comprobación) ----
ILL.co = (box, o) => {
  const L = shrimpSVG(box, `left:50px;top:${(o.top || 820)}px;width:480px;height:460px`);
  const Rr = shrimpSVG(box, `left:550px;top:${(o.top || 820)}px;width:480px;height:460px`);
  shrimp(L.g, .42, COOKED, 1.25); shrimp(Rr.g, 1, hexMix(COOKED, '#c4552c', .4), 1.25);
  const l1 = div('lbl', '✅ <span style="color:#8FD3F4">C</span> · en su punto', `left:60px;top:${(o.top || 820) + 470}px;width:460px`, box);
  const l2 = div('lbl', '❌ <span style="color:#FF8A5B">O</span> · pasado', `left:560px;top:${(o.top || 820) + 470}px;width:460px`, box);
  return (lt, D, t) => {
    const a0 = .3;
    if (o.instant) {   // gancho: todo visible desde el fotograma 0
      const k = eOut(p(lt, 0, .5));
      [L.sv, Rr.sv, l1, l2].forEach(e => { e.style.opacity = 1; e.style.transform = `scale(${lerp(1.06, 1, k)})` });
      L.sv.style.transform += ` translateY(${Math.sin(t * 2) * 6}px)`; Rr.sv.style.transform += ` translateY(${Math.sin(t * 2 + 1) * 6}px)`;
      return;
    }
    pop(L.sv, lt, a0, { scale: .6 }); pop(Rr.sv, lt, a0 + .5, { scale: .6 });
    L.sv.style.transform += ` translateY(${Math.sin(t * 2) * 6}px)`; Rr.sv.style.transform += ` translateY(${Math.sin(t * 2 + 1) * 6}px)`;
    pop(l1, lt, a0 + .3); pop(l2, lt, a0 + .8);
  };
};

// ---- olla de agua salada: sal, langostinos que caen y cambian de color ----
ILL.pot2 = (box, o) => {
  const base = ILL.pot(box, { broth: ['#d8eef6', '#8fc2d6'], bubbles: o.bubbles ?? .9, heat: o.heat ?? 1, timer: o.timer });
  const salt = o.salt ? [...Array(90)].map(() => ({ d: div('a', null, `width:${5 + rnd() * 5}px;height:${5 + rnd() * 5}px;border-radius:2px;background:#fff;opacity:0`, box), x: potSurf.x - 40 + rnd() * 80, d0: rnd() })) : [];
  const sh = [...Array(o.shrimps || 0)].map((_, i) => {
    const s = shrimpSVG(box, `width:250px;height:236px;opacity:0`);
    return { ...s, x: potSurf.x - 170 + i * (340 / Math.max(1, (o.shrimps - 1))), rot: rnd() * 360, i };
  });
  return (lt, D, t) => {
    base(lt, D, t);
    salt.forEach(s => {
      const at = D * .12 + s.d0 * D * .35, k = p(lt, at, .55);
      if (k <= 0 || k >= 1) { s.d.style.opacity = 0; return }
      s.d.style.opacity = .95; s.d.style.left = (s.x + Math.sin(s.d0 * 40) * 30 * k) + 'px'; s.d.style.top = lerp(POT.y - 300, potSurf.y, k * k) + 'px';
    });
    sh.forEach(s => {
      const at = (o.dropAt ?? .15) * D + s.i * .12, k = p(lt, at, .55);
      if (lt < at) { s.sv.style.opacity = 0; return }
      const cook = o.cook ? eInOut(p(lt, D * (o.cookFrom ?? .35), D * .4)) : (o.cooked ? 1 : 0);
      const curl = lerp(.12, .42, cook);
      shrimp(s.g, curl, hexMix(RAW, COOKED, cook), .8);
      const y = lerp(POT.y - 280, potSurf.y - 40 + Math.sin(t * 3 + s.i) * 6, k * k);
      s.sv.style.opacity = 1; s.sv.style.left = (s.x - 125) + 'px'; s.sv.style.top = (y - 118) + 'px';
      s.sv.style.transform = `rotate(${s.rot + lt * 30}deg)`;
    });
  };
};

// ---- baño de agua con hielo ----
ILL.icebath = (box, o) => {
  const id = ++uid, T = o.top || 860;
  box.innerHTML = `<svg viewBox="0 0 800 560" style="position:absolute;left:150px;top:${T}px;width:780px;height:546px;overflow:visible">
  <defs><radialGradient id="iw${id}" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#d7f1fb"/><stop offset="1" stop-color="#7fb8d0"/></radialGradient>
  <linearGradient id="ig${id}" x1="0" x2="1"><stop offset="0" stop-color="rgba(200,230,245,.55)"/><stop offset=".4" stop-color="rgba(255,255,255,.75)"/><stop offset="1" stop-color="rgba(190,220,240,.55)"/></linearGradient>
  <clipPath id="ic${id}"><ellipse cx="400" cy="150" rx="330" ry="78"/></clipPath></defs>
  <ellipse cx="400" cy="470" rx="380" ry="50" fill="rgba(0,0,0,.25)"/>
  <ellipse cx="400" cy="140" rx="360" ry="92" fill="rgba(235,248,255,.9)"/><ellipse cx="400" cy="150" rx="330" ry="78" fill="url(#iw${id})"/>
  <g clip-path="url(#ic${id})" class="ice"></g>
  <path d="M40,140 A360,92 0 0 0 760,140 Q740,380 520,440 L280,440 Q60,380 40,140 Z" fill="url(#ig${id})"/>
  <path d="M40,140 A360,92 0 0 0 760,140" fill="none" stroke="#fff" stroke-width="8"/></svg>`;
  const svg = box.firstChild, ice = svg.querySelector('.ice');
  const cubes = [...Array(11)].map((_, i) => {
    const x = 120 + (i * 53) % 560, y = 110 + (i * 37) % 80, s = 46 + rnd() * 20;
    const r = mk('rect', { x: -s / 2, y: -s / 2, width: s, height: s * .8, rx: 10, fill: 'rgba(255,255,255,.85)', stroke: '#bfe3f2', 'stroke-width': 3 }, ice);
    return { r, x, y, rot: rnd() * 40 - 20, ph: rnd() * 6 };
  });
  const sh = [...Array(o.shrimps ?? 4)].map((_, i) => ({ ...shrimpSVG(box, 'width:230px;height:217px;opacity:0'), i, x: 330 + i * 140 }));
  const sparks = [...Array(14)].map(() => ({ d: div('a', '✦', `color:#e8fbff;font-size:${18 + rnd() * 20}px;opacity:0`, box), x: 160 + rnd() * 760, y: T - 60 + rnd() * 160, ph: rnd() * 6 }));
  return (lt, D, t) => {
    const k = eBack(p(lt, 0, .6)); svg.style.opacity = clamp(p(lt, 0, .3)); svg.style.transform = `translateY(${(1 - k) * 110}px)`;
    cubes.forEach(c => c.r.setAttribute('transform', `translate(${c.x},${c.y + Math.sin(t * 2 + c.ph) * 4}) rotate(${c.rot + Math.sin(t + c.ph) * 4})`));
    sh.forEach(s => {
      const at = D * .18 + s.i * .25, kk = p(lt, at, .5);
      if (lt < at) { s.sv.style.opacity = 0; return }
      shrimp(s.g, .42, COOKED, .6);
      s.sv.style.opacity = 1; s.sv.style.left = (s.x - 115) + 'px'; s.sv.style.top = (lerp(T - 40, T + 40, kk * kk) - 108) + 'px';
      s.sv.style.transform = `rotate(${s.i * 70 + lt * 10}deg)`;
    });
    sparks.forEach(s => { s.d.style.left = s.x + 'px'; s.d.style.top = s.y + 'px'; s.d.style.opacity = Math.max(0, Math.sin(t * 2.5 + s.ph)) * clamp(p(lt, .4, .5)) });
  };
};

// ---- fuente servida ----
ILL.platter = (box, o) => {
  const T = o.top || 860;
  const plate = document.createElementNS(NS, 'svg'); plate.setAttribute('viewBox', '0 0 800 520'); plate.setAttribute('class', 'a');
  plate.style.cssText = `left:140px;top:${T}px;width:800px;height:520px;overflow:visible`;
  plate.innerHTML = `<ellipse cx="400" cy="300" rx="390" ry="200" fill="rgba(0,0,0,.25)"/><ellipse cx="400" cy="270" rx="380" ry="200" fill="#f4f8fa"/><ellipse cx="400" cy="270" rx="320" ry="160" fill="#e7eef2"/>
    <path d="M610,300 a70,40 0 0 1 120,-10 z" fill="#f7d23a" stroke="#d9b21c" stroke-width="5"/><g fill="#3f7d32"><ellipse cx="230" cy="190" rx="14" ry="7"/><ellipse cx="250" cy="200" rx="12" ry="6"/><ellipse cx="560" cy="350" rx="14" ry="7"/></g>`;
  box.appendChild(plate);
  const sh = [...Array(7)].map((_, i) => {
    const a = i / 7 * 6.28, s = shrimpSVG(box, 'width:250px;height:236px;opacity:0');
    return { ...s, x: 540 + Math.cos(a) * 230, y: T + 270 + Math.sin(a) * 105, rot: a * 180 / Math.PI + 90, i };
  });
  sh.forEach(s => shrimp(s.g, .42, COOKED, .7));
  return (lt, D, t) => {
    pop(plate, lt, .1, { scale: .8 });
    sh.forEach(s => { pop(s.sv, lt, .35 + s.i * .1, { scale: .4, dy: 0 }); s.sv.style.left = (s.x - 125) + 'px'; s.sv.style.top = (s.y - 118) + 'px'; s.sv.style.transform += ` rotate(${s.rot}deg)` });
  };
};
