
// ==== Prueba de duración (reels de prueba): se añade DETRÁS del custom.js del besugo, solo para las versiones 30/60/90 ====
// Arranque nuevo, igual en las tres: plano de tres cuartos, muy cerca, de la fuente terminada (patatas panadera doradas y
// el besugo abierto, con la carne blanca a la vista) mientras un cazo la riega con el refrito de ajo y guindilla,
// que chisporrotea al caer. El feed arrancaba con la fuente entera vista desde arriba, quieta, con el refrito ya puesto.
// SVG a pantalla completa (coordenadas = píxeles) con una «cámara». Todo vive por debajo del subtítulo (y > 680) y a más
// de ~60 px de los bordes, también con el zum.
const GFULL = (inner, defs = '') => `<svg viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden"><defs>${defs}</defs><g class="cam">${inner}</g></svg>`;
const gCam = (cam, cx, cy, s, r = 0, dx = 0, dy = 0) => cam.setAttribute('transform', `translate(${(cx + dx).toFixed(1)},${(cy + dy).toFixed(1)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)}) translate(${-cx},${-cy})`);

ILL.riegaMacro = (box, o) => {
  const SX = 1.06, SY = .8, CY = 1250, OX = 540 - 450 * SX, OY = CY - 380 * SY;
  box.innerHTML = GFULL(`
  <ellipse cx="540" cy="${CY + 228}" rx="470" ry="40" fill="rgba(0,0,0,.4)"/>
  <ellipse cx="540" cy="${CY + 26}" rx="${447 * SX}" ry="${240 * SY}" fill="#1d4a6e"/>
  <g class="fu" transform="translate(${OX},${OY}) scale(${SX},${SY})"></g>
  <g class="spl"></g>
  <g class="st" fill="none" stroke="#ffe9cf" stroke-linecap="round"></g>
  <path class="ch" fill="none" stroke="#f2c04a" stroke-width="20" stroke-linecap="round"/>
  <path class="ch2" fill="none" stroke="#fff3c0" stroke-width="5" stroke-linecap="round" opacity=".8"/>
  <g class="fall"></g>
  <g class="cz"><rect x="-330" y="-20" width="250" height="40" rx="20" fill="#1f2328" transform="rotate(-12)"/>
    <ellipse cx="0" cy="12" rx="104" ry="70" fill="#7d868e"/><ellipse rx="104" ry="58" fill="#aab2ba" stroke="#5d646b" stroke-width="5"/>
    <ellipse rx="86" ry="44" fill="#d9a83f"/><ellipse cx="-24" cy="-10" rx="34" ry="9" fill="#fff3c0" opacity=".6"/><g class="czb"></g></g>`);
  const svg = box.firstChild, q = s => svg.querySelector(s), cam = q('.cam');
  const F = fuenteBH(q('.fu'), { cx: 450, cy: 380 });
  const G = (x, y) => [OX + x * SX, OY + y * SY];   // de coordenadas de la fuente a píxeles
  // trocitos dentro del cazo (ajo dorado y guindilla)
  for (let i = 0; i < 7; i++) { const A = ajo(q('.czb'), -60 + i * 20, (i % 2 ? 10 : -12), .9, i * 40); A.set(.85) }
  guindilla(q('.czb'), 30, 14, .9); guindilla(q('.czb'), -30, 18, .9);
  // ajo y guindilla que caen por el chorro
  const fall = [...Array(8)].map((_, i) => { const g = mk('g', {}, q('.fall')); if (i % 3 === 2) guindilla(g, 0, 0, 1.1); else ajo(g, 0, 0, 1.1, i * 50).set(.85); return { g, ph: i / 8 } });
  const spl = [...Array(16)].map(() => ({ c: mk('circle', { fill: '#ffe7a0' }, q('.spl')), a: -Math.PI / 2 + (rnd() - .5) * 2.6, v: 60 + rnd() * 90, ph: rnd() }));
  const st = [...Array(3)].map(() => mk('path', {}, q('.st')));
  const bits = F.bits.map(b => ({ ...b, gx: G(b.x, b.y)[0] }));
  return (lt, D, t) => {
    // el chorro recorre el besugo de izquierda a derecha (0–2,4 s); el cazo lo acompaña
    const k = eInOut(p(lt, 0, 2.4)), px = lerp(330, 790, k), py = G(0, 360)[1] - 6;
    const cx = px + 95, cy = 905 + Math.sin(t * 3) * 4;
    gCam(cam, 540, 1180, lerp(1, 1.07, eInOut(p(lt, 0, 2.6))), lerp(-1, 1, k), lerp(20, -20, k), lerp(0, -18, k));
    q('.cz').setAttribute('transform', `translate(${cx.toFixed(1)},${cy.toFixed(1)}) rotate(${(-28 + Math.sin(t * 4) * 2).toFixed(1)})`);
    const lip = [cx - 82, cy + 40];
    const d = `M${lip[0].toFixed(1)},${lip[1].toFixed(1)} Q${(lip[0] - 22).toFixed(1)},${(lip[1] + 90).toFixed(1)} ${px.toFixed(1)},${py.toFixed(1)}`;
    q('.ch').setAttribute('d', d); q('.ch2').setAttribute('d', d);
    fall.forEach(f => { const u = (t * 1.6 + f.ph) % 1, x = lerp(lip[0], px, u * u) - 8 * Math.sin(u * 3), y = lerp(lip[1], py, u);
      f.g.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${(u * 260).toFixed(0)})`); f.g.setAttribute('opacity', u < .92 ? 1 : 0) });
    // el refrito se queda donde ya ha pasado el chorro (al principio ya hay un poco a la izquierda)
    bits.forEach(b => { const on = clamp((px - b.gx + 20) / 40); b.g.setAttribute('opacity', on.toFixed(2)); b.g.setAttribute('transform', `translate(${b.x},${(b.y + Math.sin(t * 7 + b.x) * 1.5 * on).toFixed(1)})`) });
    F.aceite.setAttribute('opacity', (.25 + .75 * k).toFixed(2));
    F.glints.forEach((g, i) => g.setAttribute('opacity', (.25 + .6 * Math.abs(Math.sin(t * 2.2 + i * 1.4))).toFixed(2)));
    // chisporroteo donde cae: gotitas que saltan y caen
    spl.forEach(s => { const u = (t * 2.2 + s.ph) % 1, r = s.v * u; s.c.setAttribute('cx', (px + Math.cos(s.a) * r).toFixed(1)); s.c.setAttribute('cy', (py + Math.sin(s.a) * r + 180 * u * u).toFixed(1)); s.c.setAttribute('r', (5 - 3 * u).toFixed(1)); s.c.setAttribute('opacity', ((1 - u) * .9).toFixed(2)) });
    st.forEach((pp, i) => { pp.setAttribute('d', steamD(px - 120 + i * 120, py - 30, i, t * 1.3, 170)); pp.setAttribute('opacity', (.18 + .08 * Math.sin(t * 1.3 + i)).toFixed(2)); pp.setAttribute('stroke-width', 13 + i * 3) });
  };
};
