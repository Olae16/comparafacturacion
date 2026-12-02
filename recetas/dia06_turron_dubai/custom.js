// Día 6 · Turrón de chocolate Dubái — ilustraciones y fondo propios (tema "D6").
// Se ejecuta dentro de engine.html con acceso a sus helpers (mk, div, pop, p, lerp, eBack, eOut, eInOut, rnd, hexMix, NS…)

const D6 = {
  gold: '#E8C46A', pis: '#9DC46A', pisD: '#5F8A35', pisL: '#C2DF8E',
  ch: '#3A1C0E', chL: '#6B3A1E', chH: '#8A5230',
  raw: '#EDE0BD', toast: '#C98B3A', burn: '#5A3014'
};

// ---------- utilidades de dibujo ----------
function d6svg(parent, vb, style) {
  const sv = document.createElementNS(NS, 'svg');
  sv.setAttribute('viewBox', vb); sv.setAttribute('class', 'a');
  sv.style.cssText = 'overflow:visible;' + style; parent.appendChild(sv); return sv;
}
// hilo ondulado (kataifi)
function d6wave(x, y, len, ang, amp, fr, ph) {
  let d = '';
  const c = Math.cos(ang), s = Math.sin(ang);
  for (let i = 0; i <= 12; i++) {
    const u = i / 12 * len, w = Math.sin(u / len * fr * 6.283 + ph) * amp;
    const px = x + c * u - s * w, py = y + s * u + c * w;
    d += (i ? ' L' : 'M') + px.toFixed(1) + ',' + py.toFixed(1);
  }
  return d;
}
function d6grad(defs, id, stops, vertical = true) {
  const g = mk('linearGradient', vertical ? { id, x1: 0, y1: 0, x2: 0, y2: 1 } : { id, x1: 0, y1: 0, x2: 1, y2: 0 }, defs);
  stops.forEach(([o, c]) => mk('stop', { offset: o, 'stop-color': c }, g)); return g;
}
// cara cortada del turrón: cáscara de chocolate + relleno verde con hilos tostados
function d6face(svg, g, x, y, w, h, sh = 16) {
  const id = ++uid, defs = svg.querySelector('defs');
  d6grad(defs, 'fc' + id, [[0, D6.chL], [1, D6.ch]]);
  d6grad(defs, 'fp' + id, [[0, D6.pisL], [.5, D6.pis], [1, D6.pisD]]);
  const cp = mk('clipPath', { id: 'fk' + id }, defs);
  mk('rect', { x: x + sh, y: y + sh, width: w - 2 * sh, height: h - 2 * sh, rx: 6 }, cp);
  mk('rect', { x, y, width: w, height: h, rx: 10, fill: `url(#fc${id})` }, g);
  mk('rect', { x: x + sh, y: y + sh, width: w - 2 * sh, height: h - 2 * sh, rx: 6, fill: `url(#fp${id})` }, g);
  const fg = mk('g', { 'clip-path': `url(#fk${id})` }, g);
  const n = Math.round(w * h / 900);
  for (let i = 0; i < n; i++) {
    const px = x + sh + rnd() * (w - 2 * sh), py = y + sh + rnd() * (h - 2 * sh);
    mk('path', { d: d6wave(px - 18, py, 26 + rnd() * 26, rnd() * 6.28, 3 + rnd() * 3, 1.5, rnd() * 6), fill: 'none', stroke: rnd() < .6 ? D6.toast : '#E2B060', 'stroke-width': 3.2, 'stroke-linecap': 'round' }, fg);
  }
  for (let i = 0; i < n / 3; i++) mk('ellipse', { cx: x + sh + rnd() * (w - 2 * sh), cy: y + sh + rnd() * (h - 2 * sh), rx: 5 + rnd() * 4, ry: 3 + rnd() * 2, fill: rnd() < .5 ? '#4E7A2B' : '#B9D98A', opacity: .9 }, fg);
  mk('rect', { x, y, width: w, height: 6, rx: 3, fill: 'rgba(255,255,255,.18)' }, g);
}

// ---------- fondo: celosía de estrellas de 8 puntas + oro en suspensión ----------
(() => {
  const deco = document.getElementById('deco');
  const bg = d6svg(deco, '0 0 1080 1920', 'left:0;top:0;width:1080px;height:1920px');
  bg.innerHTML = `<defs><pattern id="d6pat" width="160" height="160" patternUnits="userSpaceOnUse">
    <g fill="none" stroke="#E8C46A" stroke-width="2">
      <rect x="45" y="45" width="70" height="70"/><rect x="45" y="45" width="70" height="70" transform="rotate(45 80 80)"/>
      <circle cx="80" cy="80" r="14"/><path d="M0,80 H31 M129,80 H160 M80,0 V31 M80,129 V160"/>
      <path d="M0,0 L20,20 M160,0 L140,20 M0,160 L20,140 M160,160 L140,140"/></g></pattern>
    <radialGradient id="d6vig" cx=".5" cy=".42" r=".75"><stop offset=".45" stop-color="#0a1d17" stop-opacity="0"/><stop offset="1" stop-color="#05110d" stop-opacity=".85"/></radialGradient></defs>
    <rect x="-200" y="-200" width="1480" height="2320" fill="url(#d6pat)" opacity=".085" class="pt"/>
    <rect width="1080" height="1920" fill="url(#d6vig)"/>`;
  const pt = bg.querySelector('.pt');
  const fl = [];
  for (let i = 0; i < 16; i++) {
    const s = d6svg(deco, '-40 -40 80 80', `left:0;top:0;width:${40 + rnd() * 40}px;height:80px;opacity:.28`);
    if (i % 3) mk('path', { d: d6wave(-34, 0, 68, 0, 7, 1.5, rnd() * 6), fill: 'none', stroke: D6.gold, 'stroke-width': 4, 'stroke-linecap': 'round' }, s);
    else mk('ellipse', { cx: 0, cy: 0, rx: 16, ry: 9, fill: D6.pis }, s);
    fl.push({ s, x: rnd() * 1080, y: rnd() * 1920, v: 14 + rnd() * 22, r: rnd() * 360, vr: (rnd() - .5) * 40, ph: rnd() * 6 });
  }
  window.ON_RENDER = t => {
    pt.setAttribute('transform', `translate(${(t * 5) % 160},${(t * 9) % 160})`);
    for (const f of fl) {
      const y = ((f.y - t * f.v) % 2000 + 2000) % 2000 - 40;
      f.s.style.transform = `translate(${f.x + Math.sin(t * .6 + f.ph) * 20}px,${y}px) rotate(${f.r + t * f.vr}deg)`;
    }
  };
})();

// ---------- TURRÓN DUBÁI: barra + porciones cortadas (gancho / corte / cierre) ----------
ILL.dbar = (box, o) => {
  const T = o.top ?? 780, S = o.scale ?? 1, L = o.left ?? 40;
  const svg = d6svg(box, '0 0 1000 520', `left:${L}px;top:${T}px;width:${1000 * S}px;height:${520 * S}px`);
  svg.innerHTML = '<defs></defs>';
  const id = ++uid, defs = svg.querySelector('defs');
  d6grad(defs, 'bf' + id, [[0, D6.chH], [.5, D6.chL], [1, D6.ch]]);
  d6grad(defs, 'bt' + id, [[0, '#9A6038'], [1, '#70401F']]);
  mk('ellipse', { cx: 500, cy: 440, rx: 480, ry: 40, fill: 'rgba(0,0,0,.32)' }, svg);
  // bloque entero (frente, tapa y cara cortada en perspectiva)
  const blk = mk('g', {}, svg);
  mk('path', { d: 'M40,190 L470,190 L520,140 L90,140 Z', fill: `url(#bt${id})` }, blk);
  mk('rect', { x: 40, y: 190, width: 430, height: 220, rx: 8, fill: `url(#bf${id})` }, blk);
  for (let k = 0; k < 4; k++) mk('rect', { x: 52 + k * 104, y: 204, width: 92, height: 192, rx: 10, fill: 'none', stroke: 'rgba(255,255,255,.07)', 'stroke-width': 4 }, blk);
  mk('path', { d: 'M470,190 L520,140 L520,360 L470,410 Z', fill: D6.ch }, blk);
  mk('path', { d: 'M482,192 L508,166 L508,352 L482,380 Z', fill: D6.pis }, blk);
  // decoración de la tapa: hilo de pistacho y pistacho picado
  mk('path', { d: d6wave(100, 166, 380, 0, 9, 7, 0), fill: 'none', stroke: D6.pisL, 'stroke-width': 6, 'stroke-linecap': 'round', opacity: .95 }, blk);
  for (let i = 0; i < 16; i++) mk('ellipse', { cx: 110 + rnd() * 380, cy: 150 + rnd() * 34, rx: 7, ry: 4, fill: rnd() < .5 ? '#6E9A3E' : '#C2DF8E' }, blk);
  // porciones
  const sl = [{ x: 590, rot: -5 }, { x: 790, rot: 6 }].map((c, i) => {
    const g = mk('g', {}, svg); const gi = mk('g', {}, g);
    d6face(svg, gi, c.x, 170, 180, 240, 15);
    return { g, ...c, i };
  });
  // migas
  const crumbs = mk('g', {}, svg);
  for (let i = 0; i < 9; i++) {
    const x = 560 + rnd() * 420, y = 430 + rnd() * 30;
    if (i % 2) mk('path', { d: d6wave(x, y, 24, rnd() * 3, 3, 1.5, 0), fill: 'none', stroke: D6.toast, 'stroke-width': 4, 'stroke-linecap': 'round' }, crumbs);
    else mk('ellipse', { cx: x, cy: y, rx: 8, ry: 5, fill: D6.pis }, crumbs);
  }
  // cuchillo (solo en modo corte)
  const knife = o.cut === 'anim' ? div('a emo', '🔪', 'font-size:150px;opacity:0', box) : null;
  const sparks = o.cut === 'anim' ? [...Array(8)].map((_, i) => div('a', '✦', `color:${i % 2 ? D6.gold : D6.pisL};font-size:${30 + (i * 7) % 26}px;opacity:0`, box)) : [];
  // etiquetas
  const lbls = (o.labels || []).map(l => div('d6lbl' + (l.g ? ' g' : ''), l.t, `left:${l.x}px;top:${l.y}px;opacity:0${l.s ? ';font-size:' + l.s + 'px' : ''}`, box));
  const arrows = (o.labels || []).map(l => {
    const a = d6svg(box, '0 0 200 200', `left:${l.ax}px;top:${l.ay}px;width:200px;height:200px;opacity:0`);
    mk('path', { d: l.d, fill: 'none', stroke: l.g ? D6.pisL : D6.gold, 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, a);
    return a;
  });
  return (lt, D, t) => {
    if (o.instant) { const k = eOut(p(lt, 0, .5)); svg.style.opacity = 1; svg.style.transform = `scale(${lerp(1.05, 1, k)})`; }
    else { const k = eBack(p(lt, 0, .6)); svg.style.opacity = clamp(p(lt, 0, .3)); svg.style.transform = `translateY(${(1 - k) * 110}px)`; }
    let slideK = 1;
    if (o.cut === 'anim') {
      const a0 = D * .18, a1 = D * .42;
      const kk = eInOut(p(lt, a0, a1 - a0));
      const kx = 40 + 555 * S + L - 60;
      knife.style.left = kx + 'px'; knife.style.top = (T + lerp(-120, 230, kk) * S - 40) + 'px';
      knife.style.opacity = (lt > a0 - .3 && lt < a1 + .4) ? 1 : 0; knife.style.transform = 'rotate(-40deg)';
      slideK = eBack(p(lt, a1, .6));
      sparks.forEach((s, i) => {
        const k2 = p(lt, a1 - .05, .7), ang = i / 8 * 6.28;
        s.style.left = (L + 560 * S + Math.cos(ang) * 120 * eOut(k2)) + 'px'; s.style.top = (T + 300 * S + Math.sin(ang) * 120 * eOut(k2)) + 'px';
        s.style.opacity = k2 > 0 && k2 < 1 ? 1 - k2 : 0;
      });
      crumbs.setAttribute('opacity', slideK);
    }
    sl.forEach(s => {
      const off = lerp(-(s.x - 470) + (s.i ? 180 : 0), 0, slideK);
      if (o.cut === 'anim') s.g.setAttribute('opacity', clamp(slideK * 1.5));
      s.g.setAttribute('transform', `translate(${off + Math.sin(t * 1.4 + s.i) * 3},${Math.sin(t * 1.8 + s.i) * 4 * slideK}) rotate(${s.rot * slideK} ${s.x + 90} 290)`);
    });
    lbls.forEach((l, i) => { if (o.instant) { l.style.opacity = 1; l.style.transform = ''; } else pop(l, lt, (o.labelsAt ?? .8) + i * .3); });
    arrows.forEach((a, i) => { a.style.opacity = o.instant ? 1 : clamp(p(lt, (o.labelsAt ?? .8) + i * .3, .3)); });
  };
};

// ---------- KATAIFI: nido + plan B con filo ----------
ILL.nest = (box, o) => {
  const T = o.top ?? 880;
  const svg = d6svg(box, '0 0 1000 520', `left:40px;top:${T}px;width:1000px;height:520px`);
  mk('ellipse', { cx: 260, cy: 440, rx: 220, ry: 30, fill: 'rgba(0,0,0,.3)' }, svg);
  const nest = mk('g', {}, svg);
  for (let i = 0; i < 110; i++) {
    const r0 = 40 + rnd() * 150, a0 = rnd() * 6.28, span = 1 + rnd() * 2;
    let d = '';
    for (let k = 0; k <= 16; k++) {
      const a = a0 + span * k / 16, r = r0 + Math.sin(k * 1.7 + i) * 9;
      d += (k ? ' L' : 'M') + (260 + Math.cos(a) * r).toFixed(1) + ',' + (250 + Math.sin(a) * r * .72).toFixed(1);
    }
    mk('path', { d, fill: 'none', stroke: i % 4 ? D6.raw : '#D8C89E', 'stroke-width': 3, 'stroke-linecap': 'round', opacity: .95 }, nest);
  }
  // filo
  const filo = mk('g', {}, svg);
  mk('ellipse', { cx: 760, cy: 440, rx: 200, ry: 26, fill: 'rgba(0,0,0,.3)' }, filo);
  for (let k = 3; k >= 0; k--) mk('rect', { x: 600 + k * 6, y: 150 + k * 8, width: 300, height: 260, rx: 6, fill: k ? '#E4D6B2' : '#F3E8CC', stroke: '#D2C092', 'stroke-width': 2 }, filo);
  const cuts = mk('g', { stroke: '#B9A472', 'stroke-width': 3 }, filo);
  const lines = [...Array(16)].map((_, i) => mk('line', { x1: 615 + i * 18, y1: 150, x2: 615 + i * 18, y2: 150, opacity: 0 }, cuts));
  const knife = div('a emo', '🔪', 'font-size:110px;opacity:0', box);
  const l1 = div('d6lbl', 'kataifi', `left:200px;top:${T + 470}px;opacity:0`, box);
  const l2 = div('d6lbl g', 'plan B: filo en tiras', `left:610px;top:${T + 470}px;opacity:0`, box);
  return (lt, D, t) => {
    pop(svg, lt, 0, { dy: 90 });
    nest.setAttribute('transform', `rotate(${Math.sin(t * .8) * 2} 260 250)`);
    filo.setAttribute('opacity', clamp(p(lt, D * .45, .4)));
    const k = p(lt, D * .55, D * .3);
    lines.forEach((ln, i) => { const on = k * 16 > i; ln.setAttribute('opacity', on ? 1 : 0); ln.setAttribute('y2', on ? 410 : 150) });
    knife.style.opacity = k > 0 && k < 1 ? 1 : 0;
    knife.style.left = (40 + 615 + k * 288 - 30) + 'px'; knife.style.top = (T + 160 + Math.abs(Math.sin(lt * 9)) * 140) + 'px'; knife.style.transform = 'rotate(-60deg)';
    pop(l1, lt, .5); pop(l2, lt, D * .5);
  };
};

// ---------- CORTAR el kataifi con tijeras ----------
ILL.snip = (box, o) => {
  const T = o.top ?? 820, N = 8, X0 = 90, SEG = 100;
  const svg = d6svg(box, '0 0 1000 600', `left:40px;top:${T}px;width:1000px;height:600px`);
  mk('ellipse', { cx: 500, cy: 520, rx: 420, ry: 34, fill: 'rgba(0,0,0,.3)' }, svg);
  const segs = [...Array(N)].map((_, k) => {
    const g = mk('g', {}, svg);
    for (let i = 0; i < 24; i++) mk('path', { d: d6wave(X0 + k * SEG + 2, 120 + i * 7 + rnd() * 6, SEG - 4, 0, 3 + rnd() * 2, 1 + rnd(), rnd() * 6), fill: 'none', stroke: i % 3 ? D6.raw : '#D8C89E', 'stroke-width': 3, 'stroke-linecap': 'round' }, g);
    return { g, k, rot: (rnd() - .5) * 70, px: 260 + (k % 4) * 120 + rnd() * 40, py: 400 + Math.floor(k / 4) * 40 };
  });
  // regla 1–2 cm
  const rule = mk('g', { opacity: 0 }, svg);
  mk('path', { d: `M${X0 + SEG * 2},120 V100 H${X0 + SEG * 3} V120`, fill: 'none', stroke: D6.gold, 'stroke-width': 5, 'stroke-linejoin': 'round' }, rule);
  const sc = div('a emo', '✂️', 'font-size:120px;opacity:0', box);
  const lbl = div('d6lbl', '1–2 cm', `left:${40 + X0 + SEG * 2 + 8}px;top:${T + 30}px;opacity:0`, box);
  return (lt, D, t) => {
    pop(svg, lt, 0, { dy: 90 });
    const a0 = D * .14, span = D * .5;
    const kk = p(lt, a0, span), pos = kk * (N - 1);
    sc.style.opacity = kk > 0 && kk < 1 ? 1 : 0;
    sc.style.left = (40 + X0 + (pos + 1) * SEG - 60) + 'px'; sc.style.top = (T + 130) + 'px';
    sc.style.transform = `rotate(${90 + Math.sin(lt * 14) * 10}deg)`;
    segs.forEach(s => {
      const cutAt = a0 + (s.k + .6) / (N - 1) * span;
      if (s.k === N - 1) { const f = p(lt, a0 + span, .6); s.g.setAttribute('transform', `translate(${(s.px - X0 - s.k * SEG - 40) * eOut(f)},${(s.py - 190) * f * f}) rotate(${s.rot * f} ${X0 + s.k * SEG + 50} 190)`); return; }
      const f = p(lt, cutAt + .1, .6);
      s.g.setAttribute('transform', `translate(${(s.px - X0 - s.k * SEG - 40) * eOut(f)},${(s.py - 190) * f * f}) rotate(${s.rot * f} ${X0 + s.k * SEG + 50} 190)`);
    });
    rule.setAttribute('opacity', clamp(p(lt, .3, .4)) * (1 - p(lt, a0 + span * .3, .3)));
    lbl.style.opacity = rule.getAttribute('opacity');
  };
};

// ---------- EL TRUCO: tostar en sartén hasta dorado avellana ----------
ILL.toast = (box, o) => {
  const T = o.top ?? 720, id = ++uid;
  const svg = d6svg(box, '0 0 1000 560', `left:40px;top:${T}px;width:1000px;height:560px`);
  svg.innerHTML = `<defs><radialGradient id="pp${id}" cx=".5" cy=".5" r=".55"><stop offset="0" stop-color="#2e2e31"/><stop offset=".85" stop-color="#1b1b1d"/><stop offset="1" stop-color="#3b3b40"/></radialGradient>
    <clipPath id="pc${id}"><circle cx="440" cy="290" r="222"/></clipPath></defs>
    <g class="st" fill="none" stroke="#fff" stroke-linecap="round"></g>
    <rect x="660" y="262" width="330" height="58" rx="29" fill="#141416" transform="rotate(-6 660 290)"/>
    <circle cx="440" cy="290" r="258" fill="#0f0f11"/><circle cx="440" cy="290" r="238" fill="url(#pp${id})"/>
    <g clip-path="url(#pc${id})"><ellipse class="bt" cx="440" cy="290" rx="120" ry="90" fill="#F6D774" opacity="0"/><g class="kt"></g></g>
    <rect class="cube" x="400" y="250" width="80" height="64" rx="12" fill="#F8E08A" stroke="#E5C35A" stroke-width="4"/>
    <g class="spat"><rect x="-14" y="-270" width="28" height="190" rx="12" fill="#B7834E"/><rect x="-46" y="-90" width="92" height="100" rx="26" fill="#C89460"/></g>`;
  const q = s => svg.querySelector(s);
  const bits = [...Array(150)].map(() => {
    const a = rnd() * 6.28, r = Math.sqrt(rnd()) * 205, x = 440 + Math.cos(a) * r, y = 290 + Math.sin(a) * r;
    return { e: mk('path', { d: d6wave(x - 20, y, 30 + rnd() * 30, rnd() * 6.28, 4, 1.3, rnd() * 6), fill: 'none', 'stroke-width': 4, 'stroke-linecap': 'round' }, q('.kt')), v: (rnd() - .5) * .25, x, y, ph: rnd() * 6 };
  });
  const st = [...Array(3)].map(() => mk('path', {}, q('.st')));
  // escala de color
  const SW = [['pálido', D6.raw, '❌'], ['avellana', D6.toast, '✅'], ['quemado', D6.burn, '❌']];
  const sws = SW.map(([n, c, m], i) => div('d6sw', `<i style="background:${c}"></i>${m} ${n}`, `left:${100 + i * 300}px;top:${T + 590}px;width:280px;opacity:0`, box));
  const mark = div('a', '▼', `font-size:44px;color:${D6.gold};top:${T + 540}px;opacity:0`, box);
  const tm = d6svg(box, '0 0 200 200', `left:60px;top:${T - 10}px;width:170px;height:170px;opacity:0`);
  tm.innerHTML = `<circle cx="100" cy="100" r="84" fill="rgba(10,29,23,.85)" stroke="rgba(232,196,106,.3)" stroke-width="14"/><circle class="arc" cx="100" cy="100" r="84" fill="none" stroke="${D6.gold}" stroke-width="14" stroke-linecap="round" transform="rotate(-90 100 100)" stroke-dasharray="528" stroke-dashoffset="528"/><text x="100" y="120" text-anchor="middle" font-family="Fraunces" font-weight="600" font-size="58" fill="#FFF6E3">0′</text>`;
  return (lt, D, t) => {
    pop(svg, lt, 0, { dy: 90 });
    // mantequilla que se funde
    const m = p(lt, D * .04, D * .16);
    q('.cube').setAttribute('opacity', 1 - m); q('.cube').setAttribute('transform', `translate(${440 * m * .3},${290 * m * .3}) scale(${1 - m * .3})`);
    q('.bt').setAttribute('opacity', Math.min(m, 1 - p(lt, D * .5, D * .3)) * .55);
    // color de los hilos: pálido -> avellana (se queda en avellana)
    const k = eInOut(p(lt, D * .2, D * .55));
    bits.forEach((b, i) => {
      const c = hexMix(D6.raw, D6.toast, clamp(k * (1 + b.v)));
      b.e.setAttribute('stroke', c);
      const st2 = k > 0 && k < 1 ? 1 : .3;
      b.e.setAttribute('transform', `rotate(${Math.sin(t * 2.5 + b.ph) * 6 * st2} ${b.x} ${b.y})`);
    });
    // espátula removiendo
    const ang = lt * 140, sp = q('.spat');
    sp.setAttribute('transform', `translate(${440 + Math.cos(lt * 2.4) * 90},${290 + Math.sin(lt * 2.4) * 60}) rotate(${-20 + Math.sin(lt * 2.4) * 25})`);
    sp.setAttribute('opacity', clamp(p(lt, D * .15, .4)));
    st.forEach((pp, i) => { pp.setAttribute('d', steamD(360 + i * 90, 120, i, t * 1.3, 200)); pp.setAttribute('opacity', (.08 + .05 * Math.sin(t * 2 + i))); pp.setAttribute('stroke-width', 14 + i * 4) });
    // escala + marcador
    sws.forEach((s, i) => pop(s, lt, D * .1 + i * .15));
    mark.style.opacity = clamp(p(lt, D * .2, .3));
    mark.style.left = (40 + 100 + 140 - 18 + k * 300) + 'px';
    // temporizador 0 -> 10′
    pop(tm, lt, .2, { scale: .6 });
    const kt = eInOut(p(lt, D * .2, D * .55));
    tm.querySelector('.arc').setAttribute('stroke-dashoffset', 528 * (1 - kt));
    tm.querySelector('text').textContent = Math.round(kt * 10) + '′';
  };
};

// ---------- MEZCLA: kataifi frío + crema de pistacho + tahini + sal ----------
ILL.mix = (box, o) => {
  const T = o.top ?? 800, id = ++uid;
  const svg = d6svg(box, '0 0 800 560', `left:140px;top:${T}px;width:800px;height:560px`);
  svg.innerHTML = `<defs><radialGradient id="mc${id}" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="${D6.pisL}"/><stop offset="1" stop-color="${D6.pisD}"/></radialGradient>
    <linearGradient id="mb${id}" x1="0" x2="1"><stop offset="0" stop-color="#d8cdb8"/><stop offset=".4" stop-color="#fbf6ec"/><stop offset="1" stop-color="#cbbfa8"/></linearGradient>
    <clipPath id="mk${id}"><ellipse cx="400" cy="150" rx="330" ry="78"/></clipPath></defs>
    <ellipse cx="400" cy="470" rx="380" ry="48" fill="rgba(0,0,0,.3)"/>
    <ellipse cx="400" cy="140" rx="360" ry="92" fill="#efe7d8"/><ellipse cx="400" cy="150" rx="330" ry="78" fill="url(#mc${id})"/>
    <g clip-path="url(#mk${id})"><g class="fl"></g><path class="th" fill="none" stroke="#D9B98A" stroke-width="12" stroke-linecap="round" opacity="0"/><path class="sw" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="9" stroke-linecap="round"/></g>
    <path d="M40,140 A360,92 0 0 0 760,140 Q740,380 520,440 L280,440 Q60,380 40,140 Z" fill="url(#mb${id})"/>
    <path d="M40,140 A360,92 0 0 0 760,140" fill="none" stroke="${D6.gold}" stroke-width="10"/>
    <path d="M90,250 Q400,330 710,250" fill="none" stroke="${D6.gold}" stroke-width="5" opacity=".6"/>`;
  const q = s => svg.querySelector(s);
  const flecks = [...Array(90)].map(() => {
    const a = rnd() * 6.28, r = Math.sqrt(rnd()), x = 400 + Math.cos(a) * r * 300, y = 150 + Math.sin(a) * r * 68;
    return { e: mk('path', { d: d6wave(x - 14, y, 28, rnd() * 6.28, 3, 1.4, rnd() * 6), fill: 'none', stroke: rnd() < .6 ? D6.toast : '#E2B060', 'stroke-width': 4, 'stroke-linecap': 'round', opacity: 0 }, q('.fl')), x, y, d: rnd() };
  });
  // trozos que caen
  const drops = [...Array(12)].map((_, i) => {
    const s = d6svg(box, '-40 -20 80 40', 'width:90px;height:45px;opacity:0');
    for (let k = 0; k < 4; k++) mk('path', { d: d6wave(-34, -8 + k * 5, 68, 0, 4, 1.3, k), fill: 'none', stroke: D6.toast, 'stroke-width': 4, 'stroke-linecap': 'round' }, s);
    return { s, i, x: 140 + 400 - 220 + (i * 41) % 440, r: rnd() * 360 };
  });
  const jar = div('a emo', '🫙', 'font-size:110px;opacity:0', box);
  const lab = div('d6tag', '🫙 tahini · como el original', `left:300px;top:${T - 120}px;opacity:0`, box);
  const salt = [...Array(40)].map(() => ({ d: div('a', null, `width:7px;height:7px;border-radius:2px;background:#fff;opacity:0`, box), x: 600 + rnd() * 80, d0: rnd() }));
  return (lt, D, t) => {
    pop(svg, lt, 0, { dy: 90 });
    const sy = T + 150;
    drops.forEach(d => {
      const at = D * .08 + d.i * (D * .3 / 12), k = p(lt, at, .6);
      if (k <= 0 || k >= 1) { d.s.style.opacity = 0; return }
      d.s.style.opacity = 1; d.s.style.left = (d.x - 45) + 'px'; d.s.style.top = (lerp(T - 90, sy - 10, k * k) - 22) + 'px'; d.s.style.transform = `rotate(${d.r + k * 120}deg)`;
    });
    flecks.forEach(f => f.e.setAttribute('opacity', clamp(p(lt, D * .12 + f.d * D * .35, .3))));
    // tahini
    const tk = p(lt, D * .45, D * .15);
    jar.style.opacity = clamp(p(lt, D * .4, .3)) * (1 - p(lt, D * .68, .3));
    jar.style.left = '170px'; jar.style.top = (T - 150) + 'px'; jar.style.transform = `rotate(${lerp(0, 60, eOut(p(lt, D * .42, .4)))}deg)`;
    let d = ''; for (let i = 0; i <= 30 * tk; i++) { const u = i / 30; d += (i ? ' L' : 'M') + (230 + u * 300).toFixed(1) + ',' + (150 + Math.sin(u * 14) * 30 * (1 - u * .4)).toFixed(1) }
    q('.th').setAttribute('d', d || 'M0,0'); q('.th').setAttribute('opacity', tk > 0 ? .95 * (1 - p(lt, D * .85, D * .12)) : 0);
    lab.style.opacity = clamp(p(lt, D * .45, .3)) * (1 - p(lt, D * .8, .3));
    salt.forEach(s => {
      const at = D * .62 + s.d0 * D * .1, k = p(lt, at, .5);
      if (k <= 0 || k >= 1) { s.d.style.opacity = 0; return }
      s.d.style.opacity = .95; s.d.style.left = (140 + s.x) + 'px'; s.d.style.top = lerp(T - 120, sy, k * k) + 'px';
    });
    // remover
    let sw = ''; const rot = t * 2.4;
    for (let a = 0; a < 5 * 6.28; a += .25) { const r = 8 + a * 8.5; sw += (a ? ' L' : 'M') + (400 + Math.cos(a + rot) * r).toFixed(1) + ',' + (150 + Math.sin(a + rot) * r * .23).toFixed(1) }
    q('.sw').setAttribute('d', sw); q('.sw').setAttribute('opacity', clamp(p(lt, D * .6, .5)));
  };
};

// ---------- MOLDE en sección: cáscara / relleno / tapa ----------
ILL.mold = (box, o) => {
  const T = o.top ?? 760, id = ++uid, ph = o.phase || 'shell';
  const X1 = 228, X2 = 852, Y1 = 150, Y2 = 452, SH = 22, GAP = 46, CX = 540, CY = 300;
  const svg = d6svg(box, '0 0 1080 640', `left:0;top:${T}px;width:1080px;height:640px`);
  svg.innerHTML = `<defs><linearGradient id="ms${id}" x1="0" x2="1"><stop offset="0" stop-color="#8E2F2A"/><stop offset=".3" stop-color="#C2483F"/><stop offset="1" stop-color="#8E2F2A"/></linearGradient>
    <linearGradient id="mcg${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${D6.chH}"/><stop offset="1" stop-color="${D6.ch}"/></linearGradient>
    <linearGradient id="mfg${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${D6.pisL}"/><stop offset="1" stop-color="${D6.pisD}"/></linearGradient>
    <clipPath id="mv${id}"><rect x="${X1}" y="${Y1 - 40}" width="${X2 - X1}" height="${Y2 - Y1 + 40}"/></clipPath>
    <clipPath id="mf${id}"><rect class="fr" x="${X1 + SH}" y="${Y2}" width="${X2 - X1 - 2 * SH}" height="0"/></clipPath>
    <clipPath id="mt${id}"><rect class="cr" x="${X1}" y="${Y1 - 30}" width="0" height="80"/></clipPath></defs>
    <ellipse cx="540" cy="${Y2 + 70}" rx="430" ry="34" fill="rgba(0,0,0,.3)"/>
    <g class="all">
      <path d="M${X1 - 34},${Y1 - 10} H${X1} V${Y2} H${X2} V${Y1 - 10} H${X2 + 34} V${Y2 + 20} Q${X2 + 34},${Y2 + 40} ${X2 + 14},${Y2 + 40} H${X1 - 14} Q${X1 - 34},${Y2 + 40} ${X1 - 34},${Y2 + 20} Z" fill="url(#ms${id})"/>
      <rect x="${X1}" y="${Y1 - 10}" width="${X2 - X1}" height="${Y2 - Y1 + 10}" fill="#4a1714"/>
      <g clip-path="url(#mv${id})">
        <rect class="pool" x="${X1}" y="${Y2}" width="${X2 - X1}" height="0" fill="url(#mcg${id})"/>
        <path class="lin" fill-rule="evenodd" fill="#8A5230" stroke="#A86A3C" stroke-width="3" opacity="0" d="M${X1},${Y1} H${X2} V${Y2} H${X1} Z M${X1 + SH},${Y1} V${Y2 - SH} H${X2 - SH} V${Y1} Z"/>
        <g clip-path="url(#mf${id})"><rect x="${X1 + SH}" y="${Y1}" width="${X2 - X1 - 2 * SH}" height="${Y2 - Y1 - SH}" fill="url(#mfg${id})"/><g class="fk"></g></g>
        <g clip-path="url(#mt${id})"><g class="cap" opacity="0"><rect x="${X1}" y="${Y1 - 12}" width="${X2 - X1}" height="${12 + GAP}" fill="#8A5230"/><rect x="${X1 + 10}" y="${Y1 - 8}" width="${X2 - X1 - 20}" height="6" rx="3" fill="rgba(255,255,255,.22)"/></g></g>
      </g>
      <rect x="${X1 - 34}" y="${Y1 - 22}" width="${X2 - X1 + 68}" height="14" rx="7" fill="#D65A50"/>
    </g>
    <path class="stream" fill="none" stroke="${D6.chL}" stroke-width="26" stroke-linecap="round" opacity="0"/>
    <g class="drips"></g>
    <g class="half" opacity="0"><path d="M${X2 + 60},${Y1} V${Y1 + GAP}" stroke="${D6.gold}" stroke-width="5"/><path d="M${X1},${Y1 + GAP} H${X2}" stroke="${D6.gold}" stroke-width="4" stroke-dasharray="14 10"/></g>`;
  const q = s => svg.querySelector(s);
  // textura del relleno (hilos dorados + pistacho)
  for (let i = 0; i < 170; i++) {
    const x = X1 + SH + rnd() * (X2 - X1 - 2 * SH), y = Y1 + GAP + rnd() * (Y2 - Y1 - SH - GAP);
    if (i % 4) mk('path', { d: d6wave(x - 16, y, 26 + rnd() * 20, rnd() * 6.28, 3, 1.4, rnd() * 6), fill: 'none', stroke: rnd() < .6 ? D6.toast : '#E2B060', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, q('.fk'));
    else mk('ellipse', { cx: x, cy: y, rx: 6, ry: 4, fill: '#4E7A2B' }, q('.fk'));
  }
  const drips = [...Array(8)].map((_, i) => mk('circle', { r: 10 + (i % 3) * 4, fill: D6.chL, opacity: 0 }, q('.drips')));
  // stickers
  const tags = (o.tags || []).map(tg => div('d6tag', tg.t, `left:${tg.x}px;top:${T + tg.y}px;opacity:0`, box));
  const halfL = div('d6lbl', '½ cm', `left:${X2 + 74}px;top:${T + Y1 - 10}px;opacity:0`, box);
  // cuchara (relleno) y espátula (tapa)
  const spoon = d6svg(box, '0 0 120 260', 'width:120px;height:260px;opacity:0');
  spoon.innerHTML = '<rect x="50" y="0" width="20" height="160" rx="10" fill="#cfd5da"/><ellipse cx="60" cy="195" rx="52" ry="34" fill="#e3e7ea" stroke="#aab1b8" stroke-width="4"/>';
  const spat = d6svg(box, '0 0 140 210', 'width:140px;height:210px;opacity:0');
  spat.innerHTML = '<rect x="55" y="0" width="30" height="90" rx="12" fill="#2B160C"/><rect x="20" y="80" width="100" height="130" rx="10" fill="#cfd5da" stroke="#9aa2a9" stroke-width="4"/>';
  return (lt, D, t) => {
    pop(svg, lt, 0, { dy: 80 });
    const all = q('.all'), pool = q('.pool'), lin = q('.lin'), stream = q('.stream');
    const setPool = lvl => { pool.setAttribute('y', Y2 - lvl); pool.setAttribute('height', lvl) };
    let rot = 0;
    if (ph === 'shell') {
      // vierte
      const pk = p(lt, D * .06, D * .26);
      stream.setAttribute('d', `M${CX},-10 V${lerp(-10, Y2 - (Y2 - Y1) * .8 * pk, clamp(pk * 4))}`);
      stream.setAttribute('opacity', pk > 0 && pk < 1 ? 1 : 0);
      // da la vuelta y escurre
      const f1 = eInOut(p(lt, D * .36, D * .12)), f2 = eInOut(p(lt, D * .62, D * .12));
      rot = 180 * f1 - 180 * f2;
      const drain = p(lt, D * .44, D * .2);
      setPool((Y2 - Y1) * .8 * eOut(pk) * (1 - drain));
      lin.setAttribute('opacity', clamp(p(lt, D * .4, D * .1)));
      drips.forEach((dp, i) => {
        const at = D * .46 + i * D * .02, k = p(lt, at, .7);
        dp.setAttribute('cx', X1 + 80 + (i * 83) % (X2 - X1 - 160)); dp.setAttribute('cy', 470 + k * 160);
        dp.setAttribute('opacity', k > 0 && k < 1 ? (1 - k) : 0);
      });
      // en la vuelta, el molde queda boca abajo: los goterones caen por debajo
    } else {
      lin.setAttribute('opacity', 1);
    }
    if (ph === 'fill' || ph === 'cap') {
      const fk = ph === 'fill' ? eInOut(p(lt, D * .1, D * .5)) : 1;
      const top = lerp(Y2 - SH, Y1 + GAP, fk);
      q('.fr').setAttribute('y', top); q('.fr').setAttribute('height', Y2 - top);
      if (ph === 'fill') {
        spoon.style.opacity = clamp(p(lt, D * .12, .3)) * (1 - p(lt, D * .85, .3));
        const sx = 300 + ((Math.sin(lt * 1.6) + 1) / 2) * 420, press = Math.abs(Math.sin(lt * 5)) * 26;
        spoon.style.left = (sx - 60) + 'px'; spoon.style.top = (T + top - 235 + press) + 'px';
        const hk = clamp(p(lt, D * .6, .4));
        q('.half').setAttribute('opacity', hk); halfL.style.opacity = hk;
      }
    }
    if (ph === 'cap') {
      const pk = p(lt, D * .06, D * .2);
      stream.setAttribute('d', `M${CX - 200 + pk * 400},-10 V${lerp(-10, Y1, clamp(pk * 4))}`);
      stream.setAttribute('opacity', pk > 0 && pk < 1 ? 1 : 0);
      q('.cap').setAttribute('opacity', 1);
      const ck = eInOut(p(lt, D * .08, D * .45));
      q('.cr').setAttribute('width', (X2 - X1) * ck);
      spat.style.opacity = clamp(p(lt, D * .2, .3)) * (1 - p(lt, D * .62, .3));
      spat.style.left = (lerp(X1 - 40, X2 - 80, eInOut(p(lt, D * .22, D * .38)))) + 'px'; spat.style.top = (T + Y1 - 190) + 'px';
      spat.style.transform = 'rotate(-18deg)';
    }
    all.setAttribute('transform', `rotate(${rot} ${CX} ${CY})`);
    tags.forEach((tg, i) => pop(tg, lt, D * ((o.tags[i].at) ?? .3), { scale: .6, dy: 20 }));
  };
};

// ---------- GUARDAR: táper hermético ----------
ILL.store = (box, o) => {
  const T = o.top ?? 800;
  const svg = d6svg(box, '0 0 1000 560', `left:40px;top:${T}px;width:1000px;height:560px`);
  svg.innerHTML = '<defs></defs>';
  mk('ellipse', { cx: 500, cy: 500, rx: 420, ry: 34, fill: 'rgba(0,0,0,.3)' }, svg);
  mk('rect', { x: 170, y: 220, width: 660, height: 270, rx: 34, fill: 'rgba(255,255,255,.10)', stroke: 'rgba(255,255,255,.55)', 'stroke-width': 6 }, svg);
  const g = mk('g', {}, svg);
  for (let i = 0; i < 5; i++) d6face(svg, g, 205 + i * 122, 290, 110, 170, 11);
  mk('rect', { x: 170, y: 220, width: 660, height: 270, rx: 34, fill: 'rgba(255,255,255,.06)' }, svg);
  const lid = mk('g', {}, svg);
  mk('rect', { x: 150, y: 180, width: 700, height: 50, rx: 18, fill: '#B5D97A', opacity: .92 }, lid);
  mk('rect', { x: 130, y: 196, width: 50, height: 22, rx: 8, fill: '#8DB85A' }, lid); mk('rect', { x: 820, y: 196, width: 50, height: 22, rx: 8, fill: '#8DB85A' }, lid);
  const sand = div('a emo', '⏳', `font-size:120px;left:830px;top:${T - 40}px;opacity:0`, box);
  return (lt, D, t) => {
    pop(svg, lt, 0, { dy: 90 });
    const k = eBack(p(lt, D * .15, .6));
    lid.setAttribute('transform', `translate(0,${(1 - k) * -220})`); lid.setAttribute('opacity', clamp(p(lt, D * .12, .2)));
    pop(sand, lt, D * .45, { scale: .5 });
    sand.style.transform += ` rotate(${Math.floor(Math.max(0, lt - D * .5) / 1.4) * 180 + eInOut(((Math.max(0, lt - D * .5)) % 1.4) / .5 > 1 ? 1 : ((Math.max(0, lt - D * .5)) % 1.4) / .5) * 180}deg)`;
  };
};
