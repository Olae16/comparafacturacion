
// ======================= PRUEBA DE GANCHO (reels de prueba) =======================
// Cuatro arranques nuevos; en todos, el cóctel TERMINADO (la copa del modo 'final' del feed: lechuga, gambas brillantes,
// salsa rosa cremosa y gambas colgadas del borde) con un plano y una acción propios. El feed arranca con la cuchara
// vertiendo salsa y una gamba que cae; aquí: A macro con una gamba que se moja y sale cubierta; B copa inclinada y una
// cuchara que se hunde y saca salsa espesa; C travelling lateral y una gamba que se cuelga del borde; D media naranja que
// gotea sobre la copa y un gajo de naranja en el borde (en vez del limón). Nada cruza el título (y<600).
SCENES.gancho = ({ s, add }) => {
  add(s.badge, 'dia', '', { instant: true });
  add(md(s.title), 'c title hk', `top:292px;padding:0 30px${s.titleSize ? ';font-size:' + s.titleSize + 'px' : ''}`, { instant: true });
  add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1572px', { instant: true });
};
ILL.copaG = (box, o) => {
  const inner = ILL.copa(box, { mode: 'final', rim: 900, s: 1 });
  const sv = seed;   // lo que se dibuja de más no altera el azar de las escenas siguientes (iguales en A–D)
  const svg = box.firstChild, root = svg.querySelector(':scope > g'), zoom = root.firstChild, v = o.v;
  const cx = 540, y0 = 900, scx = 546, scy = 830;
  const lp = zoom.querySelector('path[fill="#FFE45C"]'), lemon = lp && lp.parentNode;
  const X = G(zoom);
  let upd = () => {};
  if (v === 'A') {   // gamba grande que baja, se moja en la salsa y sale cubierta, con una gota
    const gg = G(X), gm = gamba(gg, 0, 0, 1.25, 200);
    const coat = mk('path', { d: 'M-62,6 Q-70,52 -20,66 Q30,74 58,40 Q66,20 60,4 Q30,40 -10,38 Q-44,34 -62,6Z', fill: K.rosa, stroke: K.rosaDark, 'stroke-width': 4 }, gg);
    const cs = mk('path', { d: 'M-40,44 Q-6,60 30,48', fill: 'none', stroke: '#fff', 'stroke-width': 7, 'stroke-linecap': 'round', opacity: .6 }, gg);
    const drip = mk('path', { fill: K.rosa, stroke: K.rosaDark, 'stroke-width': 3 }, X);
    upd = (lt) => {
      const down = eInOut(p(lt, 0, .75)), up = eInOut(p(lt, 1.0, .9));
      const y = scy - 130 + 105 * down - 55 * up, x = scx - 20 + 40 * up;
      gg.setAttribute('transform', `translate(${f1(x)},${f1(y)}) rotate(${f1(-8 + 14 * up)})`);
      const c = clamp(p(lt, .55, .3)); coat.setAttribute('opacity', f1(c)); cs.setAttribute('opacity', f1(c * .6));
      const dk = p(lt, 1.15, .9), dl = 10 + 60 * Math.sin(dk * Math.PI);
      drip.setAttribute('d', `M${f1(x - 6)},${f1(y + 60)} Q${f1(x - 14)},${f1(y + 60 + dl)} ${f1(x - 2)},${f1(y + 66 + dl)} Q${f1(x + 10)},${f1(y + 60 + dl)} ${f1(x + 6)},${f1(y + 60)}Z`);
      drip.setAttribute('opacity', dk > 0 && dk < 1 ? 1 : 0);
      root.setAttribute('transform', `translate(546,880) scale(${f1(lerp(1.1, 1.15, eInOut(p(lt, 0, 2.6))) * 1000) / 1000}) rotate(${f1(lerp(1.5, -1, p(lt, 0, 2.6)))}) translate(-546,-880)`);
    };
  } else if (v === 'B') {   // copa inclinada; la cuchara se hunde en la salsa y saca una cucharada espesa
    const sp = cuchara(X, K.rosa), drop = mk('path', { fill: K.rosa, stroke: K.rosaDark, 'stroke-width': 3 }, X);
    const dent = mk('ellipse', { rx: 44, ry: 14, fill: K.rosaDark, opacity: 0 }, X);
    upd = (lt) => {
      const down = eInOut(p(lt, 0, .8)), up = eInOut(p(lt, 1.05, .9));
      const x = lerp(780, scx + 60, down) + 110 * up, y = lerp(700, scy - 6, down) - 85 * up;
      sp.g.setAttribute('transform', `translate(${f1(x)},${f1(y)}) rotate(${f1(-6 + 18 * down - 22 * up)})`);
      sp.fill.setAttribute('opacity', f1(clamp(p(lt, .75, .3))));
      sp.fill.setAttribute('ry', f1(17 + 12 * clamp(p(lt, .9, .3))));
      dent.setAttribute('cx', scx + 50); dent.setAttribute('cy', scy - 2); dent.setAttribute('opacity', f1(.35 * clamp(p(lt, 1.0, .2)) * (1 - p(lt, 1.6, .6))));
      const dk = p(lt, 1.2, .8), dl = 50 * Math.sin(dk * Math.PI);
      drop.setAttribute('d', `M${f1(x - 30)},${f1(y + 18)} Q${f1(x - 40)},${f1(y + 20 + dl)} ${f1(x - 26)},${f1(y + 28 + dl)} Q${f1(x - 12)},${f1(y + 20 + dl)} ${f1(x - 18)},${f1(y + 18)}Z`);
      drop.setAttribute('opacity', dk > 0 && dk < 1 ? 1 : 0);
      root.setAttribute('transform', `translate(540,1060) rotate(${f1(lerp(-7, -4, p(lt, 0, 2.6)))}) scale(${f1(lerp(1.0, 1.06, eInOut(p(lt, 0, 2.6))) * 1000) / 1000}) translate(-560,-1060)`);
    };
  } else if (v === 'C') {   // travelling lateral y una gamba grande que baja y se cuelga del borde, delante
    const gg = G(X); gamba(gg, 0, 0, 1.2, 95);
    upd = (lt) => {
      const k = p(lt, .15, .85), bounce = Math.sin(clamp((lt - 1.0) / .35) * Math.PI) * 16 * (1 - p(lt, 1.0, .35));
      gg.setAttribute('transform', `translate(${f1(cx - 10)},${f1(lerp(y0 - 260, y0 + 40, eOut(k)) - bounce)}) rotate(${f1(lerp(-40, 0, eOut(k)))})`);
      gg.setAttribute('opacity', 1);
      root.setAttribute('transform', `translate(${f1(lerp(60, -10, eInOut(p(lt, 0, 2.6))))},${f1(lerp(30, 0, p(lt, 0, 2.6)))}) translate(540,1000) scale(${f1(lerp(1.0, 1.07, eInOut(p(lt, 0, 2.6))) * 1000) / 1000}) rotate(${f1(lerp(5, 1, p(lt, 0, 2.6)))}) translate(-540,-1000)`);
    };
  } else {   // D: media naranja que gotea sobre la salsa y se va; gajo de naranja que entra en el borde
    if (lemon) lemon.innerHTML = lemon.innerHTML.replace(/#FFE45C/g, K.nar).replace(/#E2B52A/g, K.narDark).replace(/#FFF3A8/g, '#FFC867').replace(/#F0D04A/g, '#FFE2A0');
    const ng = G(X); naranja(ng);
    const drops = [0, 1, 2, 3, 4].map(i => ({ e: mk('ellipse', { rx: 9, ry: 13, fill: '#FFB43C', stroke: K.narDark, 'stroke-width': 2 }, X), t0: .1 + i * .22 }));
    upd = (lt) => {
      const out = eInOut(p(lt, 1.2, .8)), ox = 700 + 200 * out, oy = 700 - 120 * out;
      ng.setAttribute('transform', `translate(${f1(ox)},${f1(oy)}) rotate(${f1(180 + 10 * Math.sin(lt * 5) * (1 - out))}) scale(.8)`);
      ng.setAttribute('opacity', f1(1 - out));
      drops.forEach(d => { const k = p(lt, d.t0, .45); d.e.setAttribute('cx', f1(ox - 10)); d.e.setAttribute('cy', f1(lerp(oy + 20, scy - 20, k * k))); d.e.setAttribute('opacity', k > 0 && k < 1 ? 1 : 0); });
      if (lemon) { const lk = eBack(p(lt, .9, .7)); lemon.setAttribute('transform', `translate(${f1(cx - 360 * .62 - (1 - lk) * 220)},${f1(y0 - 30)}) rotate(${f1(25 - (1 - lk) * 90)}) scale(-1,1)`); lemon.setAttribute('opacity', f1(clamp(lk * 2))); }
      root.setAttribute('transform', `translate(540,900) scale(${f1(lerp(1.14, 1.04, eInOut(p(lt, 0, 2.6))) * 1000) / 1000},${f1(lerp(1.14, 1.04, eInOut(p(lt, 0, 2.6))) * 1000) / 1000}) rotate(${f1(lerp(-3, 3, eInOut(p(lt, 0, 2.6))))}) translate(-540,-900)`);
    };
  }
  seed = sv;
  return (lt, D, t) => { inner(lt, D, t); root.setAttribute('opacity', 1); upd(lt); };
};
