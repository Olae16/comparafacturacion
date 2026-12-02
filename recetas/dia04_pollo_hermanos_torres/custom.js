// Día 4 · Pollo de los Hermanos Torres (cocido en leche + grill) — ilustraciones y fondo propios.
// Corre dentro de engine.html con acceso a sus helpers (mk, div, pop, p, lerp, eBack, eOut, eInOut, clamp, rnd, hexMix, ILL, POT, potSurf, NS, uid…)

// ---- fondo: brillos cálidos suaves ----
const glows = [];
for (let i = 0; i < 7; i++) {
  const r = 120 + rnd() * 160;
  glows.push({ d: div('glow', null, `width:${r * 2}px;height:${r * 2}px;background:${['#ffe2b8', '#ffd6a8', '#fff1d6'][i % 3]};opacity:.55`, document.getElementById('deco')), x: rnd() * 1080, y: rnd() * 1920, r, ph: rnd() * 6 });
}
window.ON_RENDER = t => { for (const g of glows) g.d.style.transform = `translate(${g.x - g.r + Math.sin(t * .25 + g.ph) * 40}px,${g.y - g.r + Math.cos(t * .2 + g.ph) * 30}px)`; };

// ---- muslo de pollo (roast 0 = cocido en leche, pálido · 1 = piel dorada y crujiente) ----
function thigh(g, roast, size = 1) {
  g.innerHTML = '';
  const base = roast < .5 ? hexMix('#f3dfc8', '#e7b77e', roast * 2) : hexMix('#e7b77e', '#b9652a', (roast - .5) * 2);
  const edge = hexMix(base, '#5a2c10', .35), hi = hexMix(base, '#ffffff', .45);
  const s = size;
  // hueso + cabeza del hueso
  mk('rect', { x: 120 * s, y: -58 * s, width: 70 * s, height: 22 * s, rx: 11 * s, fill: '#f6efe4', stroke: '#d8cbb6', 'stroke-width': 3 * s, transform: `rotate(-18 ${120 * s} ${-47 * s})` }, g);
  mk('circle', { cx: 190 * s, cy: -70 * s, r: 16 * s, fill: '#f6efe4', stroke: '#d8cbb6', 'stroke-width': 3 * s }, g);
  mk('circle', { cx: 196 * s, cy: -52 * s, r: 13 * s, fill: '#f6efe4', stroke: '#d8cbb6', 'stroke-width': 3 * s }, g);
  // contramuslo + jamoncito en una pieza
  mk('path', {
    d: `M${-95 * s},${10 * s} C${-100 * s},${-60 * s} ${-20 * s},${-85 * s} ${40 * s},${-60 * s} C${80 * s},${-48 * s} ${110 * s},${-60 * s} ${135 * s},${-62 * s} C${148 * s},${-40 * s} ${140 * s},${-26 * s} ${120 * s},${-20 * s} C${90 * s},${-8 * s} ${80 * s},${40 * s} ${30 * s},${62 * s} C${-30 * s},${88 * s} ${-92 * s},${70 * s} ${-95 * s},${10 * s} Z`,
    fill: base, stroke: edge, 'stroke-width': 4 * s
  }, g);
  // brillo
  mk('path', { d: `M${-60 * s},${-30 * s} C${-30 * s},${-55 * s} ${20 * s},${-55 * s} ${50 * s},${-42 * s}`, fill: 'none', stroke: hi, 'stroke-width': 9 * s, 'stroke-linecap': 'round', opacity: .7 }, g);
  // piel crujiente: burbujitas y manchas tostadas
  if (roast > .55) {
    const k = (roast - .55) / .45;
    for (let i = 0; i < 26; i++) {
      const a = (i * 2.39) % 6.28, rr = ((i * 37) % 60) / 60;
      mk('circle', { cx: (-30 + Math.cos(a) * rr * 70) * s, cy: (5 + Math.sin(a) * rr * 40) * s, r: (3 + (i % 4)) * s, fill: hexMix(base, '#7a3a12', .45), opacity: .75 * k }, g);
    }
  }
}
function thighSVG(parent, style) {
  const sv = document.createElementNS(NS, 'svg');
  sv.setAttribute('viewBox', '-120 -110 340 200'); sv.setAttribute('class', 'a');
  sv.style.cssText = style + ';overflow:visible'; const g = mk('g', {}, sv); parent.appendChild(sv); return { sv, g };
}
// pequeños ingredientes dibujados
function item(type, parent) {
  const sv = document.createElementNS(NS, 'svg'); sv.setAttribute('viewBox', '-60 -60 120 120'); sv.setAttribute('class', 'a');
  sv.style.cssText = 'width:120px;height:120px;overflow:visible;opacity:0'; const g = mk('g', {}, sv);
  if (type === 'potato') { mk('ellipse', { rx: 46, ry: 34, fill: '#e9cf8f', stroke: '#b99556', 'stroke-width': 4 }, g); for (let i = 0; i < 4; i++) mk('circle', { cx: -20 + i * 14, cy: -8 + (i % 2) * 14, r: 3, fill: '#b99556' }, g); }
  if (type === 'cinnamon') { mk('rect', { x: -50, y: -12, width: 100, height: 24, rx: 12, fill: '#9b5a2e', stroke: '#6e3b1a', 'stroke-width': 4 }, g); mk('path', { d: 'M-50,0 a12,12 0 1 0 0,1', fill: '#c07a45' }, g); }
  if (type === 'anise') { for (let k = 0; k < 8; k++) { const a = k / 8 * 6.28; mk('ellipse', { cx: Math.cos(a) * 24, cy: Math.sin(a) * 24, rx: 18, ry: 9, fill: '#7a3d1d', stroke: '#4d2410', 'stroke-width': 3, transform: `rotate(${a * 180 / Math.PI} ${Math.cos(a) * 24} ${Math.sin(a) * 24})` }, g); mk('circle', { cx: Math.cos(a) * 26, cy: Math.sin(a) * 26, r: 5, fill: '#c28a4a' }, g); } }
  if (type === 'chili') { mk('path', { d: 'M-45,10 C-20,-30 30,-25 48,-8 C30,0 0,20 -45,10 Z', fill: '#d6302a', stroke: '#8e1a16', 'stroke-width': 4 }, g); mk('path', { d: 'M48,-8 l14,-10', stroke: '#3d7a2a', 'stroke-width': 6, 'stroke-linecap': 'round' }, g); }
  if (type === 'garlic') { mk('path', { d: 'M0,-44 C30,-30 42,10 30,30 C15,46 -15,46 -30,30 C-42,10 -30,-30 0,-44 Z', fill: '#f6f0e4', stroke: '#c9bba3', 'stroke-width': 4 }, g); mk('path', { d: 'M0,-40 C-8,-5 -8,25 0,42 M-16,-30 C-28,0 -24,25 -14,38 M16,-30 C28,0 24,25 14,38', fill: 'none', stroke: '#d9ccb4', 'stroke-width': 3 }, g); }
  if (type === 'herb') { mk('path', { d: 'M-40,40 C-10,0 10,-20 40,-45', fill: 'none', stroke: '#4f7a2e', 'stroke-width': 5 }, g); for (let i = 0; i < 6; i++) mk('ellipse', { cx: -30 + i * 13, cy: 30 - i * 14, rx: 14, ry: 6, fill: '#6b9a3c', transform: `rotate(${-40 + (i % 2) * 70} ${-30 + i * 13} ${30 - i * 14})` }, g); }
  if (type === 'olive') { mk('ellipse', { rx: 26, ry: 20, fill: '#7d9a3a', stroke: '#4f6a1f', 'stroke-width': 4 }, g); mk('circle', { cx: 8, cy: -2, r: 7, fill: '#c9452e' }, g); }
  parent.appendChild(sv); return { sv, g };
}

// ---- plato del gancho: muslo dorado + puré + aceitunas ----
ILL.plate4 = (box, o) => {
  const T = o.top || 880;
  const plate = document.createElementNS(NS, 'svg'); plate.setAttribute('viewBox', '0 0 800 520'); plate.setAttribute('class', 'a');
  plate.style.cssText = `left:140px;top:${T}px;width:800px;height:520px;overflow:visible`;
  plate.innerHTML = `<ellipse cx="400" cy="318" rx="392" ry="186" fill="rgba(80,50,20,.18)"/><ellipse cx="400" cy="290" rx="380" ry="180" fill="#ffffff" stroke="#e3d3b8" stroke-width="5"/><ellipse cx="400" cy="290" rx="300" ry="138" fill="#faf6ef"/>
    <g class="pu"><path d="M150,300 C150,220 330,210 360,280 C380,330 300,370 220,360 C170,352 150,330 150,300 Z" fill="#f3e2b4" stroke="#d9c08a" stroke-width="4"/>
    <path d="M190,290 q40,-30 80,0 M210,320 q40,-24 90,4" fill="none" stroke="#e2cd95" stroke-width="5"/></g>
    <g class="st" fill="none" stroke="#c9b8a0" stroke-linecap="round" stroke-width="12"></g>`;
  box.appendChild(plate);
  const st = [...Array(3)].map(() => mk('path', {}, plate.querySelector('.st')));
  const T1 = thighSVG(box, `left:380px;top:${T + 120}px;width:500px;height:300px`); thigh(T1.g, 1, 1.05);
  const ol = [[260, 300], [330, 330], [240, 360]].map(([x, y]) => { const it = item('olive', box); it.sv.style.left = (140 + x - 60) + 'px'; it.sv.style.top = (T + y - 60) + 'px'; it.sv.style.width = '90px'; it.sv.style.height = '90px'; return it; });
  const hb = item('herb', box); hb.sv.style.left = '330px'; hb.sv.style.top = (T + 150) + 'px';
  return (lt, D, t) => {
    const k = eOut(p(lt, 0, .5)), sc = lerp(o.instant ? 1.05 : .8, 1, k);
    [plate, T1.sv, hb.sv, ...ol.map(x => x.sv)].forEach(e => { e.style.opacity = o.instant ? 1 : k; e.style.transform = `scale(${sc})` });
    st.forEach((pp, i) => { pp.setAttribute('d', steamD(330 + i * 110, 200, i, t, 260)); pp.setAttribute('opacity', .22 + .1 * Math.sin(t * 1.2 + i)) });
  };
};

// ---- olla con leche: ingredientes que caen, chorro de leche, tapa ----
ILL.milkpot = (box, o) => {
  const base = ILL.pot(box, { broth: o.milk ? ['#fffdf8', '#eadfcb'] : ['#9aa3aa', '#6f777e'], bubbles: o.bubbles ?? .25, heat: o.heat ?? .5, timer: o.timer });
  const items = (o.items || []).map((tp, i) => {
    const it = tp === 'thigh' ? thighSVG(box, 'width:240px;height:141px;opacity:0') : item(tp, box);
    if (tp === 'thigh') thigh(it.g, 0, .7);
    return { ...it, tp, i, x: potSurf.x - 170 + ((i * 97) % 340), rot: (i % 2 ? 1 : -1) * (20 + (i * 13) % 40) };
  });
  let stream = null; if (o.pour) stream = div('a', null, 'width:46px;border-radius:23px;background:linear-gradient(90deg,#f1ebe0,#ffffff 40%,#efe6d6);opacity:0;box-shadow:0 0 18px rgba(255,255,255,.6)', box);
  let lid = null; if (o.lid) { lid = document.createElementNS(NS, 'svg'); lid.setAttribute('viewBox', '0 0 700 140'); lid.setAttribute('class', 'a'); lid.style.cssText = `width:${700 * POT.s}px;height:${140 * POT.s}px;left:${POT.x}px;opacity:0;overflow:visible`; lid.innerHTML = '<ellipse cx="350" cy="90" rx="315" ry="62" fill="#cfd5db" stroke="#8d959c" stroke-width="6"/><ellipse cx="350" cy="80" rx="260" ry="46" fill="#e4e8ec"/><rect x="310" y="20" width="80" height="34" rx="14" fill="#3b3f44"/>'; box.appendChild(lid); }
  return (lt, D, t) => {
    base(lt, D, t);
    items.forEach(it => {
      const at = D * .12 + it.i * (D * .5 / Math.max(1, items.length)), k = p(lt, at, .6);
      if (lt < at) { it.sv.style.opacity = 0; return }
      const sink = p(lt, at + .6, .4), w = it.tp === 'thigh' ? 120 : 60, h = it.tp === 'thigh' ? 70 : 60;
      it.sv.style.opacity = 1 - sink * .85; it.sv.style.left = (it.x - w) + 'px'; it.sv.style.top = (lerp(POT.y - 55, potSurf.y - 20, k * k) - h) + 'px';
      it.sv.style.transform = `rotate(${it.rot * k}deg) scale(${1 - sink * .3})`;
    });
    if (stream) {
      const a = D * .12, b = D * .7, on = lt > a && lt < b;
      const len = on ? clamp((lt - a) / .4) * (potSurf.y - (POT.y - 55)) : 0;
      stream.style.opacity = on ? 1 : 0; stream.style.left = (potSurf.x - 23 + Math.sin(t * 9) * 2) + 'px'; stream.style.top = (POT.y - 55) + 'px'; stream.style.height = len + 'px';
    }
    if (lid) { const k = eBack(p(lt, D * .72, .5)); lid.style.opacity = clamp(p(lt, D * .72, .2)); lid.style.top = lerp(POT.y - 260, POT.y + 2, k) + 'px'; }
  };
};

// ---- bajo el grill: 4 muslos que se doran ----
ILL.grill = (box, o) => {
  const T = o.top || 760;
  const ov = document.createElementNS(NS, 'svg'); ov.setAttribute('viewBox', '0 0 900 620'); ov.setAttribute('class', 'a');
  ov.style.cssText = `left:90px;top:${T}px;width:900px;height:620px;overflow:visible`;
  ov.innerHTML = `<rect x="20" y="20" width="860" height="580" rx="40" fill="#2b2420" stroke="#14100d" stroke-width="10"/>
    <rect x="60" y="60" width="780" height="500" rx="24" fill="#3a302a"/>
    <path class="el" d="M110,110 h680 v30 h-680 v30 h680" fill="none" stroke="#ff6a2b" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
    <rect class="gl" x="60" y="60" width="780" height="300" fill="url(#gg${uid})" opacity=".5"/>
    <g stroke="#9a9a9a" stroke-width="6">${[...Array(9)].map((_, i) => `<line x1="${120 + i * 82}" y1="420" x2="${120 + i * 82}" y2="470"/>`).join('')}<line x1="90" y1="445" x2="810" y2="445"/></g>
    <defs><linearGradient id="gg${uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff8a3d" stop-opacity=".55"/><stop offset="1" stop-color="#ff8a3d" stop-opacity="0"/></linearGradient></defs>`;
  box.appendChild(ov);
  const th = [0, 1, 2, 3].map(i => { const s = thighSVG(box, `left:${120 + (i % 2) * 380}px;top:${T + 210 + Math.floor(i / 2) * 120 - 60}px;width:400px;height:235px`); return { ...s, i }; });
  const sp = [...Array(18)].map(() => ({ d: div('a', '✦', `color:#ffd28a;font-size:${16 + rnd() * 18}px;opacity:0`, box), x: 160 + rnd() * 760, y: T + 260 + rnd() * 200, ph: rnd() * 6 }));
  const tag = div('tag', '230 °C', `left:${90 + 640}px;top:${T - 70}px;opacity:0`, box);
  const tm = div('tag', "0'", `left:${90 + 40}px;top:${T - 70}px;opacity:0`, box);
  return (lt, D, t) => {
    pop(ov, lt, 0, { scale: .9 });
    ov.querySelector('.el').setAttribute('stroke', hexMix('#ff6a2b', '#ffb36b', .5 + .5 * Math.sin(t * 7)));
    const r = eInOut(p(lt, D * .12, D * .65));
    th.forEach(s => { thigh(s.g, lerp(.15, 1, r), .85); pop(s.sv, lt, .15 + s.i * .1, { scale: .7, dy: 30 }); });
    sp.forEach(s => { s.d.style.left = s.x + 'px'; s.d.style.top = (s.y - ((t * 30 + s.ph * 20) % 60)) + 'px'; s.d.style.opacity = r > .3 ? Math.max(0, Math.sin(t * 4 + s.ph)) * .9 : 0 });
    pop(tag, lt, .3, { scale: .6 }); pop(tm, lt, .4, { scale: .6 }); tm.textContent = Math.round(lerp(0, 12, r)) + "'";
  };
};

// ---- puré con la leche de la cocción y aceitunas ----
ILL.puree = (box, o) => {
  const T = o.top || 880, id = ++uid;
  box.innerHTML = `<svg viewBox="0 0 800 560" style="position:absolute;left:150px;top:${T}px;width:780px;height:546px;overflow:visible">
   <defs><clipPath id="pc${id}"><ellipse cx="400" cy="150" rx="330" ry="78"/></clipPath><linearGradient id="pb${id}" x1="0" x2="1"><stop offset="0" stop-color="#d7cdbd"/><stop offset=".4" stop-color="#fffdf8"/><stop offset="1" stop-color="#d2c6b3"/></linearGradient></defs>
   <ellipse cx="400" cy="470" rx="380" ry="50" fill="rgba(80,50,20,.18)"/>
   <ellipse cx="400" cy="140" rx="360" ry="92" fill="#f1e8d8"/><ellipse cx="400" cy="150" rx="330" ry="78" fill="#f6e7bd"/>
   <g clip-path="url(#pc${id})"><path class="sw" fill="none" stroke="#e8d197" stroke-width="10" stroke-linecap="round"/><g class="ol"></g></g>
   <path d="M40,140 A360,92 0 0 0 760,140 Q740,380 520,440 L280,440 Q60,380 40,140 Z" fill="url(#pb${id})"/>
   <path d="M40,140 A360,92 0 0 0 760,140" fill="none" stroke="#fff" stroke-width="8"/></svg>`;
  const svg = box.firstChild, olg = svg.querySelector('.ol');
  const ols = [...Array(12)].map((_, i) => { const a = rnd() * 6.28, rr = Math.sqrt(rnd()); const g = mk('g', { opacity: 0 }, olg); mk('ellipse', { rx: 16, ry: 11, fill: '#7d9a3a', stroke: '#4f6a1f', 'stroke-width': 3 }, g); mk('circle', { r: 4, fill: '#c9452e' }, g); return { g, x: 400 + Math.cos(a) * rr * 280, y: 150 + Math.sin(a) * rr * 60, d: i / 12 }; });
  return (lt, D, t) => {
    const k = eBack(p(lt, 0, .6)); svg.style.opacity = clamp(p(lt, 0, .3)); svg.style.transform = `translateY(${(1 - k) * 110}px)`;
    let d = ''; const rot = t * 1.6; for (let a = 0; a < 5 * 6.28; a += .25) { const r = 10 + a * 8; d += (a ? ' L' : 'M') + (400 + Math.cos(a + rot) * r).toFixed(1) + ',' + (150 + Math.sin(a + rot) * r * .24).toFixed(1); }
    svg.querySelector('.sw').setAttribute('d', d);
    ols.forEach(o2 => { const at = D * .35 + o2.d * D * .3, kk = p(lt, at, .4); o2.g.setAttribute('opacity', kk > 0 ? 1 : 0); o2.g.setAttribute('transform', `translate(${o2.x},${lerp(o2.y - 160, o2.y, eOut(kk))})`); });
  };
};

// ---- muslo jugoso (el porqué) ----
ILL.juicy = (box, o) => {
  const T = o.top || 860;
  const s = thighSVG(box, `left:150px;top:${T}px;width:780px;height:460px`); thigh(s.g, .2, 1.1);
  const drops = [...Array(10)].map((_, i) => ({ d: div('a', '💧', `font-size:${34 + (i % 3) * 10}px;opacity:0`, box), x: 330 + (i * 61) % 380, y: T + 120 + (i * 37) % 160, ph: i }));
  return (lt, D, t) => {
    pop(s.sv, lt, .1, { scale: .8 }); s.sv.style.transform += ` rotate(${Math.sin(t) * 2}deg)`;
    drops.forEach(dr => { const kk = p(lt, D * .2 + dr.ph * .15, .5); dr.d.style.left = dr.x + 'px'; dr.d.style.top = (dr.y + Math.sin(t * 2 + dr.ph) * 8) + 'px'; dr.d.style.opacity = kk * (.55 + .45 * Math.sin(t * 3 + dr.ph)); });
  };
};
