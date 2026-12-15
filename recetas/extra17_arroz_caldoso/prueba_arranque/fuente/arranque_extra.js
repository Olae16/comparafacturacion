// ==== Prueba de arranque (reels de prueba): se añade DETRÁS del custom.js del extra 17, solo para P y M ====
// Variable: el arranque visual de la escena 1. Rótulo, subtítulo del rótulo, voz y todo lo demás, iguales en P y M.
//   P: el plato terminado en el fotograma 0. Plano nuevo, distinto del cuenco del feed: cazuela de barro en tres cuartos, con un
//      cazo que saca arroz con caldo (el interior a la vista), gotas de caldo y vapor.
//   M: una mano aplasta con la cuchara las cabezas tostadas en el aceite rojo (el gesto clave). A los 3,2 s, corte al plato.
// Desde 3,2 s, P y M muestran exactamente el mismo plano (función platoAC(lt)); a los 3,9 s entra la cabeza con «¡el secreto!»,
// cuando la voz dice «No tires las cabezas de los langostinos».
// Zona libre: entre el subtítulo del rótulo (acaba hacia y = 650) y y = 1800. Nada toca los bordes (manga que se desvanece).

const f1 = n => (+n).toFixed(1);
const ARC = { cut: 3.2, head: 3.9 };

// cazo de servir (origen = centro de la boca del cazo)
function cazo(sv) {
  const g = G(sv, { filter: sv._sh });
  mk('path', { d: 'M96,-18 C150,-90 210,-200 250,-300 Q262,-330 292,-322 Q318,-312 306,-282 C266,-180 196,-70 126,6 Z', fill: '#C7CED4', stroke: INK, 'stroke-width': 5, 'stroke-linejoin': 'round' }, g);
  line(g, 'M150,-70 C195,-150 230,-230 262,-300', '#fff', 6, { opacity: .5 });
  mk('path', { d: 'M-130,0 C-130,110 130,110 130,0 Z', fill: '#B5BDC4', stroke: INK, 'stroke-width': SW, 'stroke-linejoin': 'round' }, g);
  line(g, 'M-104,30 C-90,64 -50,80 -10,84', '#fff', 8, { opacity: .45 });
  mk('ellipse', { cx: 0, cy: 0, rx: 130, ry: 46, fill: '#DDE2E6', stroke: INK, 'stroke-width': SW }, g);
  const sp = mk('ellipse', { cx: 0, cy: 4, rx: 116, ry: 38, fill: SAF, stroke: INK, 'stroke-width': 3 }, g);
  const top = G(g);
  const gs = grains(top, 0, 2, 112, 34, 26);
  const tl = tail(top); tf(tl, 30, -14, -30, .5);
  mk('ellipse', { cx: -50, cy: -12, rx: 36, ry: 7, fill: '#fff', opacity: .45 }, top);
  return { g, gs };
}

// plano común del plato terminado (P desde 0 s; P y M desde 3,2 s)
function platoAC(box, sv) {
  seed = 4242;   // semilla fija: el plano común sale idéntico en P y M
  const pg = G(sv);
  const cz = cazuelaB(pg, 540, 1250, 860);
  cz.surf.setAttribute('fill', SAF);
  const gs = grains(cz.inner, cz.cx, cz.cy, cz.rx, cz.ry, 120);
  const tails = [[300, -30, -30], [430, 40, 20], [640, 50, -50], [770, -30, 30], [520, -60, 70]].map(([x, dy, r]) => { const g = tail(cz.inner); tf(g, x, cz.cy + dy, r, .62); return g });
  for (let i = 0; i < 14; i++) mk('ellipse', { cx: 260 + (i * 157) % 560, cy: cz.cy - 90 + (i * 61) % 170, rx: 8, ry: 5, fill: '#5E8C3A', stroke: INK, 'stroke-width': 2 }, cz.inner);
  const shine = [[-150, -50, 90], [120, -70, 60], [200, 60, 50]].map(([x, y, w]) => mk('ellipse', { cx: cz.cx + x, cy: cz.cy + y, rx: w, ry: 9, fill: '#fff', opacity: .35 }, cz.inner));
  const lad = cazo(pg);
  const drips = [...Array(7)].map(() => ({ c: mk('ellipse', { rx: 9, ry: 13, fill: SAF2, stroke: INK, 'stroke-width': 2.5 }, pg), dx: -80 + rnd() * 160, ph: rnd(), v: .9 + rnd() * .6 }));
  const st = [...Array(4)].map(() => line(pg, '', '#ffffff', 20, { opacity: .3 }));
  // cabeza tostada con «¡el secreto!» (entra a los 3,9 s, igual en P y M)
  const hg = G(pg, { filter: sv._sh, opacity: 0 }); const hd = head(hg);
  const lbl = div('d9lbl', '¡el secreto!', `left:100px;top:1010px;opacity:0;transform:rotate(-6deg);font-size:70px`, box);
  return (lt, t, on) => {
    pg.setAttribute('opacity', on ? 1 : 0); lbl.style.visibility = on ? 'visible' : 'hidden'; if (!on) return;
    // cámara: acercamiento lento y continuo (función de lt: P y M coinciden desde el corte)
    const k = p(lt, 0, 8);
    pg.setAttribute('transform', `translate(540,1150) scale(${lerp(1.0, 1.06, eInOut(k)).toFixed(4)}) rotate(${lerp(-1.2, 1.2, k).toFixed(2)}) translate(-540,-1150)`);
    // el cazo sube del caldo (0–1,6 s) y se queda arriba balanceándose
    const up = .3 + .7 * eOut(p(lt, 0, 1.6)), lx = 600, ly = lerp(1150, 1010, up) + Math.sin(t * 1.8) * 6;
    tf(lad.g, lx, ly, lerp(4, -6, up) + Math.sin(t * 1.3) * 2, 1);
    drips.forEach(d => { const ph = (t * d.v + d.ph) % 1; d.c.setAttribute('cx', f1(lx + d.dx)); d.c.setAttribute('cy', f1(ly + 70 + ph * (1240 - ly - 40))); d.c.setAttribute('opacity', f1((1 - ph) * .95 * up)) });
    gs.forEach(g => g.c.setAttribute('transform', `translate(${(Math.sin(t * 1.4 + g.ph) * 3).toFixed(1)},${(Math.cos(t * 1.1 + g.ph) * 2).toFixed(1)}) rotate(${(g.ph * 30).toFixed(0)} ${g.x.toFixed(1)} ${g.y.toFixed(1)})`));
    shine.forEach((s, i) => s.setAttribute('opacity', (.25 + .15 * Math.sin(t * 2 + i * 2)).toFixed(2)));
    st.forEach((pp, i) => { pp.setAttribute('d', steamD(330 + i * 130, 1080, i, t, 300)); pp.setAttribute('opacity', (.24 + .1 * Math.sin(t * 1.2 + i)).toFixed(2)) });
    const hk = p(lt, ARC.head, .5), e = eBack(hk);
    hg.setAttribute('opacity', clamp(hk * 2)); tf(hd, 250, 905 + (1 - e) * 60 + Math.sin(t * 2) * 5, -6 + Math.sin(t * 1.3) * 3, .62 * lerp(.7, 1, e));
    lbl.style.opacity = clamp(p(lt, ARC.head + .15, .3)); lbl.style.transform = `rotate(-6deg) scale(${lerp(.7, 1, eBack(p(lt, ARC.head + .15, .45))).toFixed(3)})`;
  };
}

// mano que agarra el mango de la cuchara (origen = puño; el antebrazo sube hacia +x/−y y acaba en una manga que se desvanece)
function manoAC(par) {
  const g = G(par);
  const gid = 'mg' + (++uid);
  mk('linearGradient', { id: gid, x1: 0, x2: 1, y1: 1, y2: 0 }, par.ownerSVGElement ? par.ownerSVGElement.querySelector('defs') : par.querySelector('defs')).innerHTML =
    `<stop offset="0" stop-color="${COR}"/><stop offset=".3" stop-color="${COR}"/><stop offset=".8" stop-color="${COR}" stop-opacity="0"/>`;
  mk('path', { d: 'M40,-40 L190,-190 L270,-110 L120,40 Z', fill: `url(#${gid})` }, g);   // manga
  mk('path', { d: 'M20,-20 L150,-150 L200,-100 L70,30 Z', fill: '#F2C29B', stroke: INK, 'stroke-width': 5, 'stroke-linejoin': 'round' }, g);  // muñeca
  mk('path', { d: 'M118,-150 L208,-60', stroke: COR, 'stroke-width': 26, 'stroke-linecap': 'round' }, g);   // puño de la manga
  mk('rect', { x: -70, y: -60, width: 140, height: 120, rx: 46, fill: '#F2C29B', stroke: INK, 'stroke-width': SW }, g);  // puño
  for (let i = 0; i < 4; i++) mk('rect', { x: -86, y: -52 + i * 28, width: 70, height: 30, rx: 15, fill: '#F6CDA9', stroke: INK, 'stroke-width': 4 }, g);  // dedos
  mk('path', { d: 'M-10,-64 C30,-86 70,-70 66,-38 C60,-20 30,-26 8,-34 Z', fill: '#F6CDA9', stroke: INK, 'stroke-width': 4, 'stroke-linejoin': 'round' }, g);  // pulgar
  line(g, 'M20,-30 C40,-10 40,20 20,40', '#fff', 7, { opacity: .35 });
  return g;
}

// ================= P · el plato terminado en el fotograma 0 =================
ILL.arrP = (box, o) => {
  const seed0 = seed;   // se restaura al final: las escenas siguientes reciben los mismos números aleatorios en P y M
  const sv = page(box);
  const plato = platoAC(box, sv);
  seed = seed0;
  return (lt, D, t) => plato(lt, t, true);
};

// ================= M · la mano aplasta las cabezas en el fotograma 0; el plato entra a los 3,2 s =================
ILL.arrM = (box, o) => {
  const seed0 = seed;   // se restaura al final: las escenas siguientes reciben los mismos números aleatorios en P y M
  const sv = page(box);
  const mg = G(sv);
  const cz = cazuela(mg, 540, 1180, 840);
  cz.surf.setAttribute('fill', '#E87A30');
  const oilSh = [[-160, -30, 80], [90, -50, 60], [180, 50, 40]].map(([x, y, w]) => mk('ellipse', { cx: cz.cx + x, cy: cz.cy + y, rx: w, ry: 8, fill: '#FFD7A8', opacity: .45 }, mg));
  const pos = [[-250, -20, -20], [-90, -55, 10], [110, -50, -8], [270, -15, 18], [-170, 50, 6], [180, 55, 12]];
  const heads = pos.map(([x, y, r], i) => { const g = head(mg, COR); return { g, x: cz.cx + x, y: cz.cy + y, r, i } });
  const tgt = { x: cz.cx + 10, y: cz.cy + 40 };
  const main = head(mg, COR);   // la que se aplasta, delante y en el centro
  const bits = [...Array(9)].map(() => ({ g: shellBit(mg, COR), x: cz.cx - 290 + rnd() * 580, y: cz.cy - 40 + rnd() * 90, r: rnd() * 360 }));
  const drops = [...Array(16)].map(() => ({ c: mk('circle', { r: 7 + rnd() * 7, fill: JUICE, stroke: INK, 'stroke-width': 2.5, opacity: 0 }, mg), a: Math.PI + rnd() * Math.PI, v: 80 + rnd() * 120, ph: rnd() }));
  const ring = mk('ellipse', { fill: 'none', stroke: '#FFB06A', 'stroke-width': 6, opacity: 0 }, mg);
  const sp = G(mg, { filter: sv._sh });
  mk('rect', { x: -14, y: -330, width: 28, height: 310, rx: 14, fill: '#C9935A', stroke: INK, 'stroke-width': 5 }, sp);
  mk('ellipse', { cx: 0, cy: 0, rx: 60, ry: 38, fill: '#D9A66B', stroke: INK, 'stroke-width': 5 }, sp);
  const hand = manoAC(sp); tf(hand, 0, -250, 0, 1);
  const sm = [...Array(4)].map(() => line(mg, '', '#ffffff', 22, { opacity: 0 }));
  const plato = platoAC(box, sv);
  seed = seed0;
  return (lt, D, t) => {
    const on = lt < ARC.cut;
    mg.setAttribute('opacity', on ? 1 : 0);
    if (on) {
      // cámara: se acerca a la cuchara; pequeño golpe en cada presión
      const per = .8, ph = ((lt + .3) / per) % 1, press = Math.max(0, Math.sin(ph * Math.PI)), hit = press > .75 ? (press - .75) * 4 : 0;
      mg.setAttribute('transform', `translate(540,1180) scale(${lerp(1.0, 1.1, eInOut(p(lt, 0, ARC.cut))).toFixed(4)}) translate(${(-540 + Math.sin(t * 40) * hit * 3).toFixed(1)},${(-1180 + hit * 4).toFixed(1)})`);
      heads.forEach(hd => tf(hd.g, hd.x, hd.y + Math.sin(t * 6 + hd.i) * 2, hd.r, .4));
      tf(main, tgt.x, tgt.y, -4, .46 * (1 - .07 * press)); main.setAttribute('transform', main.getAttribute('transform') + ` scale(1,${(1 - .22 * press).toFixed(3)})`);
      bits.forEach(b => tf(b.g, b.x, b.y + Math.sin(t * 5 + b.r) * 2, b.r, .8));
      oilSh.forEach((s, i) => s.setAttribute('opacity', (.3 + .2 * Math.sin(t * 3 + i * 2)).toFixed(2)));
      tf(sp, tgt.x + 30, tgt.y - 30 - (1 - press) * 80, 22, 1);
      drops.forEach(d => { const k = (ph + d.ph * .25) % 1; d.c.setAttribute('opacity', press > .5 ? .95 : 0); d.c.setAttribute('cx', f1(tgt.x + Math.cos(d.a) * d.v * k)); d.c.setAttribute('cy', f1(tgt.y + 10 + Math.sin(d.a) * d.v * .55 * k)) });
      ring.setAttribute('cx', tgt.x); ring.setAttribute('cy', tgt.y + 30); ring.setAttribute('rx', 60 + 140 * hit); ring.setAttribute('ry', 18 + 40 * hit); ring.setAttribute('opacity', (hit * .8).toFixed(2));
      sm.forEach((pp, i) => { pp.setAttribute('d', steamD(330 + i * 130, 1050, i, t * 1.5, 280)); pp.setAttribute('opacity', (.2 + .08 * Math.sin(t * 2 + i)).toFixed(2)) });
    }
    plato(lt, t, !on);
  };
};

// ---- arreglo de borde, igual en P y M (defecto que ya tenía el feed): en «Arroz y el caldo» el mango del cazo tocaba el
// borde derecho (1,1 % de la banda de 24 px). El mango se acorta de 260 a 200 unidades; el cazo y el chorro no cambian.
{
  const _rice = ILL.riceAC;
  ILL.riceAC = (box, o) => { const f = _rice(box, o); box.querySelectorAll('rect[width="260"]').forEach(r => r.setAttribute('width', 200)); return f; };
}
