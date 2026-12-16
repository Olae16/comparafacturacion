// ==== Prueba de arranque (reels de prueba): se añade DETRÁS del custom.js del día 17, solo para P y M ====
// Variable: el arranque visual de la escena 1. Rótulo, píldora, voz y todo lo que viene después, iguales en P y M.
//   P: el plato terminado en el fotograma 0 (plano nuevo: tres cuartos, media trufa con el corte de ganache a la vista).
//   M: las manos boleando la ganache en el fotograma 0; el plato terminado entra a los 3,05 s.
// Cortes dentro de la escena 1 (iguales en P y M): 0,95 s · 1,95 s · 3,05 s. Desde 3,05 s, P y M muestran el mismo plano.
// SVG a pantalla completa (coordenadas = píxeles). Zona libre: entre el título (acaba hacia y = 540) y la píldora (y = 1500).
// Nada toca los bordes: los antebrazos acaban en un puño de jersey que se desvanece.

const AR = { c1: .95, c2: 1.95, c3: 3.05 };
const ADEFS = id => `<linearGradient id="sk${id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#f7d6b6"/><stop offset="1" stop-color="#d79b72"/></linearGradient>
  <linearGradient id="sl${id}" x1="1" x2="0"><stop offset="0" stop-color="#b8432f"/><stop offset=".3" stop-color="#b8432f"/><stop offset=".85" stop-color="#b8432f" stop-opacity="0"/></linearGradient>
  <radialGradient id="gz${id}" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#a8653a"/><stop offset=".55" stop-color="#6a361a"/><stop offset="1" stop-color="#3e1c0b"/></radialGradient>
  <radialGradient id="cc${id}" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#8a5332"/><stop offset="1" stop-color="#4e2a16"/></radialGradient>`;
const FULLT = (id, inner) => `<svg viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden">${DEFS(id).replace('</defs>', ADEFS(id) + '</defs>')}${inner}</svg>`;
const camT = (g, cx, cy, s, r = 0, dx = 0, dy = 0) => g.setAttribute('transform', `translate(${f1(cx + dx)},${f1(cy + dy)}) rotate(${f1(r)}) scale(${s.toFixed(4)}) translate(${-cx},${-cy})`);

// plato crema en tres cuartos, con polvo de cacao
function platoS(id, cx, cy, rx, ry) {
  let h = `<ellipse cx="${cx}" cy="${f1(cy + ry * .32)}" rx="${f1(rx * 1.01)}" ry="${f1(ry * 1.02)}" fill="rgba(0,0,0,.45)"/>
  <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#cm${id})" stroke="#E8B96A" stroke-width="7"/>
  <ellipse cx="${cx}" cy="${f1(cy + ry * .04)}" rx="${f1(rx * .76)}" ry="${f1(ry * .7)}" fill="#e9d6b4"/>`;
  for (let i = 0; i < 46; i++) { const a = i * 2.399, d = Math.sqrt((i + .5) / 46); h += `<circle cx="${f1(cx + Math.cos(a) * d * rx * .74)}" cy="${f1(cy + Math.sin(a) * d * ry * .66)}" r="${f1(2 + (i % 3) * 1.4)}" fill="#7a4a2a" opacity=".55"/>` }
  return h;
}
// media trufa con el corte hacia arriba (vista 3/4): cúpula rebozada en cacao + cara de ganache brillante.
// Origen = centro de la cara. Clases: .gl (brillo móvil), .drip (gota de ganache que cae por la cúpula)
function mediaS(id, R, sd) {
  const ry = R * .6; let h = `<g transform="rotate(-6)"><ellipse cy="${f1(R * .96)}" rx="${f1(R * 1.02)}" ry="${f1(R * .2)}" fill="rgba(0,0,0,.42)"/>
  <path d="M${-R},0 A${R},${R} 0 0 0 ${R},0 Z" fill="url(#co${id})" stroke="#2a140a" stroke-width="${f1(R * .025)}"/>`;
  for (let i = 0; i < 46; i++) { const a = .15 + (i * 2.399 + sd) % 2.85, d = .25 + Math.sqrt((i + .5) / 46) * .68; h += `<circle cx="${f1(Math.cos(a) * d * R)}" cy="${f1(Math.sin(a) * d * R)}" r="${f1(R * (.012 + (i % 3) * .007))}" fill="${i % 3 ? '#c58d5c' : '#2b150b'}" opacity="${i % 3 ? .55 : .4}"/>` }
  h += `<path d="M${f1(-R * .78)},${f1(R * .4)} A${R},${R} 0 0 0 ${f1(-R * .25)},${f1(R * .93)}" fill="none" stroke="#e2b282" stroke-width="${f1(R * .05)}" opacity=".25" stroke-linecap="round"/>
  <ellipse rx="${R}" ry="${f1(ry)}" fill="#7a4a2a" stroke="#2a140a" stroke-width="${f1(R * .025)}"/>
  <ellipse rx="${f1(R * .97)}" ry="${f1(ry * .95)}" fill="none" stroke="#c58d5c" stroke-width="${f1(R * .035)}" stroke-dasharray="${f1(R * .02)} ${f1(R * .05)}" opacity=".8"/>
  <ellipse rx="${f1(R * .86)}" ry="${f1(ry * .83)}" fill="#2e1408"/>
  <ellipse rx="${f1(R * .83)}" ry="${f1(ry * .8)}" fill="url(#gz${id})"/>
  <path d="M${f1(-R * .55)},${f1(-ry * .1)} C${f1(-R * .25)},${f1(-ry * .45)} ${f1(R * .1)},${f1(ry * .3)} ${f1(R * .5)},${f1(-ry * .15)}" fill="none" stroke="#5a2c13" stroke-width="${f1(R * .05)}" opacity=".35" stroke-linecap="round"/>
  <path d="M${f1(-R * .4)},${f1(ry * .35)} C${f1(-R * .1)},${f1(ry * .1)} ${f1(R * .2)},${f1(ry * .6)} ${f1(R * .45)},${f1(ry * .3)}" fill="none" stroke="#e0a870" stroke-width="${f1(R * .035)}" opacity=".35" stroke-linecap="round"/>
  <path class="drip" fill="#6a3517" stroke="#2e1408" stroke-width="${f1(R * .015)}"/>
  <ellipse class="gl" rx="${f1(R * .3)}" ry="${f1(ry * .13)}" fill="#fff" opacity=".6"/>
  <ellipse cx="${f1(R * .36)}" cy="${f1(ry * .4)}" rx="${f1(R * .12)}" ry="${f1(ry * .07)}" fill="#fff" opacity=".25"/></g>`;
  return h;
}
function mediaTick(g, R, lt, t, dripK) {
  const ry = R * .6, gl = g.querySelector('.gl'), dr = g.querySelector('.drip');
  const x = Math.sin(t * 1.6) * R * .28 - R * .2;
  gl.setAttribute('transform', `translate(${f1(x)},${f1(-ry * .38)}) rotate(-8)`);
  const L = R * (.1 + .32 * dripK), w = R * .07, y0 = ry * .82;
  dr.setAttribute('d', `M${f1(-w * 1.6)},${f1(y0 - 4)} Q${f1(-w)},${f1(y0 + L * .6)} ${f1(-w * .7)},${f1(y0 + L)} A${f1(w * .9)},${f1(w * .9)} 0 0 0 ${f1(w * .9)},${f1(y0 + L)} Q${f1(w)},${f1(y0 + L * .5)} ${f1(w * 1.8)},${f1(y0 - 4)} Z`);
}
// mano de perfil, dorso arriba, dedos hacia +x; muñeca en (0,0). Puño de jersey que se desvanece hacia -x.
function manoS(id, choc = 0) {
  let h = `<g><rect x="-170" y="-70" width="190" height="140" rx="40" fill="url(#sl${id})"/>
  <path d="M12,-62 L12,62" stroke="#8e2f20" stroke-width="10" stroke-linecap="round" opacity=".7"/>
  <path d="M10,-54 C95,-62 185,-58 255,-40 C305,-30 352,-26 392,-15 Q425,-4 407,15 C362,22 302,22 252,26 C205,32 152,46 102,50 L10,54 Z" fill="url(#sk${id})" stroke="#6b3a1e" stroke-width="5" stroke-linejoin="round"/>
  <path d="M262,-30 C310,-22 350,-18 392,-8" fill="none" stroke="#b77a55" stroke-width="4" stroke-linecap="round" opacity=".7"/>
  <path d="M258,-6 C305,0 345,4 386,6" fill="none" stroke="#b77a55" stroke-width="4" stroke-linecap="round" opacity=".55"/>
  <path d="M84,40 C150,62 214,74 262,62 Q284,52 264,38 C216,36 152,28 108,20 Z" fill="url(#sk${id})" stroke="#6b3a1e" stroke-width="5" stroke-linejoin="round"/>
  <path d="M60,-36 C120,-44 170,-42 220,-30" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".28"/>`;
  if (choc) [[380, 8, 12], [396, -2, 8], [350, 18, 9], [255, 58, 10], [240, 46, 7]].forEach(([x, y, r]) => h += `<circle cx="${x}" cy="${y}" r="${r}" fill="#5a2e17" opacity=".85"/>`);
  return h + '</g>';
}
// bol de cacao en tres cuartos (origen = centro de la boca)
function bolCacaoS(id, rx, ry) {
  let h = `<ellipse cy="${f1(ry * 2.05)}" rx="${f1(rx * .85)}" ry="${f1(ry * .35)}" fill="rgba(0,0,0,.42)"/>
  <path d="M${-rx},0 C${-rx},${f1(ry * 2.6)} ${rx},${f1(ry * 2.6)} ${rx},0 Z" fill="url(#ce${id})" stroke="#2a140a" stroke-width="5"/>
  <path d="M${f1(-rx * .8)},${f1(ry * .7)} C${f1(-rx * .7)},${f1(ry * 1.6)} ${f1(-rx * .4)},${f1(ry * 1.9)} ${f1(-rx * .2)},${f1(ry * 2)}" fill="none" stroke="#fff" stroke-width="12" opacity=".35" stroke-linecap="round"/>
  <ellipse rx="${rx}" ry="${ry}" fill="url(#cm${id})" stroke="#E8B96A" stroke-width="6"/>
  <ellipse rx="${f1(rx * .9)}" ry="${f1(ry * .8)}" cy="4" fill="url(#cc${id})"/>`;
  for (let i = 0; i < 60; i++) { const a = rnd() * 6.28, d = Math.sqrt(rnd()) * .85; h += `<circle cx="${f1(Math.cos(a) * d * rx * .9)}" cy="${f1(4 + Math.sin(a) * d * ry * .8)}" r="${f1(2 + rnd() * 4)}" fill="${i % 2 ? '#a56a3d' : '#3a1d0f'}" opacity=".7"/>` }
  return h;
}
// bola de ganache que se reboza (coat 0 → 1)
const bolaS = (id, r, sd) => `<g><g class="bga">${trufaS(id, 0, 0, r, 'ga', 0, true)}</g><g class="bco" opacity="0">${trufaS(id, 0, 0, r, 'co', sd, true)}</g></g>`;
const bolaSet = (g, x, y, rot, coat) => { g.setAttribute('transform', `translate(${f1(x)},${f1(y)}) rotate(${f1(rot)})`); g.querySelector('.bco').setAttribute('opacity', f1(coat)); };

// ---- plano común del plato terminado (el que ven P y M desde 3,05 s; P también entre 1,95 y 3,05 s) ----
function platoFinal(id, par) {
  seed = 4242;   // semilla fija: el plano común sale idéntico en P y M
  const g = mk('g', {}, par);
  g.innerHTML = platoS(id, 540, 1268, 470, 140) +
    trufaS(id, 330, 1120, 112, 'co', 1) + trufaS(id, 750, 1120, 112, 'co', 2) + trufaS(id, 540, 1098, 112, 'co', 3) +
    trufaS(id, 435, 975, 104, 'co', 4) + trufaS(id, 645, 975, 104, 'co', 5) + trufaS(id, 540, 850, 98, 'co', 6) +
    trufaS(id, 240, 1270, 104, 'co', 7) + trufaS(id, 842, 1270, 104, 'co', 8) +
    `<g class="half" transform="translate(540,1262)">${mediaS(id, 160, 3)}</g><g class="dustF"></g>`;
  const half = g.querySelector('.half > g');
  const dust = [...Array(26)].map(() => ({ c: mk('circle', { r: f1(2.5 + rnd() * 4), fill: rnd() > .3 ? '#c58d5c' : '#7a4a2a' }, g.querySelector('.dustF')), x: 140 + rnd() * 800, v: .35 + rnd() * .4, ph: rnd(), sw: rnd() * 6.28 }));
  return (lt, t, on) => {
    g.setAttribute('opacity', on ? 1 : 0); if (!on) return;
    camT(g, 540, 1150, lerp(1.05, 1.0, eOut(p(lt, AR.c3 - .3, .9))), 0, Math.sin(t * .7) * 6, 0);
    mediaTick(half, 160, lt, t, .7 + .3 * Math.sin(t * 1.3) ** 2);
    dust.forEach(d => { const ph = (t * d.v + d.ph) % 1; d.c.setAttribute('cx', f1(d.x + Math.sin(t * 2 + d.sw) * 14)); d.c.setAttribute('cy', f1(640 + ph * 760)); d.c.setAttribute('opacity', f1(Math.sin(ph * 3.14) * .8)) });
  };
}

// ================= P · el plato terminado en el fotograma 0 =================
ILL.arrP = (box, o) => {
  const seed0 = seed;   // se restaura al final: las escenas siguientes reciben los mismos números aleatorios en P y M
  const id = ++uid;
  box.innerHTML = FULLT(id, `<g class="s1"></g><g class="s2"></g><g class="s3"></g>`);
  const svg = box.firstChild, q = s => svg.querySelector(s);
  // S1 (0–0,95 s): plano cercano en tres cuartos: media trufa grande con la ganache a la vista, dos trufas detrás
  const s1 = q('.s1');
  s1.innerHTML = platoS(id, 540, 1320, 440, 140) + trufaS(id, 300, 1010, 150, 'co', 2) + trufaS(id, 790, 1000, 150, 'co', 5) + trufaS(id, 545, 900, 128, 'co', 4) +
    `<g class="h1" transform="translate(540,1200)">${mediaS(id, 236, 1)}</g><g class="d1"></g>`;
  // S2 (0,95–1,95 s): macro de la cara de ganache; la gota cae por la cúpula y el brillo se desliza
  const s2 = q('.s2');
  s2.innerHTML = trufaS(id, 260, 760, 140, 'co', 6) + trufaS(id, 840, 790, 120, 'co', 7) + `<g class="h2" transform="translate(540,1070)">${mediaS(id, 340, 5)}</g><g class="d2"></g>`;
  const plato = platoFinal(id, q('.s3'));
  const h1 = q('.h1 > g'), h2 = q('.h2 > g');
  const dust = (par, n, y0, y1) => [...Array(n)].map(() => ({ c: mk('circle', { r: f1(3 + rnd() * 5), fill: rnd() > .3 ? '#c58d5c' : '#7a4a2a' }, par), x: 120 + rnd() * 840, v: .45 + rnd() * .4, ph: rnd(), sw: rnd() * 6.28, y0, y1 }));
  const D1 = dust(q('.d1'), 30, 600, 1400), D2 = dust(q('.d2'), 26, 600, 1420);
  const tickD = (L, t) => L.forEach(d => { const ph = (t * d.v + d.ph) % 1; d.c.setAttribute('cx', f1(d.x + Math.sin(t * 2 + d.sw) * 16)); d.c.setAttribute('cy', f1(lerp(d.y0, d.y1, ph))); d.c.setAttribute('opacity', f1(Math.sin(ph * 3.14) * .85)) });
  seed = seed0;
  return (lt, D, t) => {
    const a = lt < AR.c1, b = lt >= AR.c1 && lt < AR.c2, c = lt >= AR.c2;
    s1.setAttribute('opacity', a ? 1 : 0); s2.setAttribute('opacity', b ? 1 : 0);
    if (a) { const k = p(lt, 0, AR.c1); camT(s1, 540, 1150, lerp(1, 1.07, k), lerp(-1.5, 0, k), lerp(-26, 10, k), lerp(14, -8, k)); mediaTick(h1, 236, lt, t, .45 + .2 * k); tickD(D1, t) }
    if (b) { const k = p(lt, AR.c1, AR.c2 - AR.c1); camT(s2, 540, 1070, lerp(1.0, 1.1, eInOut(k)), lerp(2, -1, k), lerp(30, -30, k), 0); mediaTick(h2, 340, lt, t, eInOut(k)); tickD(D2, t) }
    plato(lt, t, c);
  };
};

// ================= M · las manos boleando en el fotograma 0; el plato entra a los 3,05 s =================
ILL.arrM = (box, o) => {
  const seed0 = seed;   // se restaura al final: las escenas siguientes reciben los mismos números aleatorios en P y M
  const id = ++uid;
  box.innerHTML = FULLT(id, `<g class="s1"></g><g class="s2"></g><g class="s3"></g><g class="s4"></g>`);
  const svg = box.firstChild, q = s => svg.querySelector(s);
  // S1 (0–0,95 s): dos manos de perfil hacen rodar la bola de ganache entre las palmas
  const s1 = q('.s1');
  s1.innerHTML = `<ellipse cx="540" cy="1330" rx="330" ry="40" fill="rgba(0,0,0,.35)"/><g class="hb">${manoS(id, 1)}</g><g class="b1">${bolaS(id, 112, 1)}</g><g class="ht">${manoS(id, 1)}</g><g class="cr1"></g>`;
  // S2 (0,95–1,95 s): la mano suelta la bola en el bol de cacao (nube de cacao) y empieza a rebozarla
  const s2 = q('.s2');
  s2.innerHTML = `<g transform="translate(540,1150)">${bolCacaoS(id, 400, 120)}</g><g class="b2">${bolaS(id, 92, 2)}</g><g class="pf2"></g><g class="h2">${manoS(id, 1)}</g>`;
  // S3 (1,95–3,05 s): macro: las yemas hacen rodar la bola en el cacao y se va cubriendo
  const s3 = q('.s3');
  s3.innerHTML = `<g transform="translate(540,1070)">${bolCacaoS(id, 460, 160)}</g><g class="b3">${bolaS(id, 150, 3)}</g><g class="pf3"></g><g class="h3">${manoS(id, 1)}</g>`;
  const plato = platoFinal(id, q('.s4'));
  const ht = q('.ht'), hb = q('.hb'), b1 = q('.b1 > g'), b2 = q('.b2 > g'), b3 = q('.b3 > g'), h2 = q('.h2'), h3 = q('.h3');
  const puff = (par, n) => [...Array(n)].map((_, i) => ({ c: mk('circle', { r: f1(6 + rnd() * 10), fill: i % 2 ? '#a56a3d' : '#7a4a2a' }, par), a: rnd() * 3.14 + 3.14, v: .6 + rnd() * .6 }));
  const P2 = puff(q('.pf2'), 16), P3 = puff(q('.pf3'), 20);
  const crumbs = [...Array(8)].map(() => ({ c: mk('circle', { r: f1(3 + rnd() * 4), fill: '#4a2412' }, q('.cr1')), dx: (rnd() - .5) * 260, ph: rnd(), v: .8 + rnd() * .6 }));
  const tickPuff = (L, cx, cy, k, sc) => L.forEach(pf => { const d = (60 + 160 * k * pf.v) * sc; pf.c.setAttribute('cx', f1(cx + Math.cos(pf.a) * d)); pf.c.setAttribute('cy', f1(cy + Math.sin(pf.a) * d * .55)); pf.c.setAttribute('opacity', f1((1 - k) * .85)) });
  seed = seed0;
  return (lt, D, t) => {
    const s = [lt < AR.c1, lt >= AR.c1 && lt < AR.c2, lt >= AR.c2 && lt < AR.c3];
    [s1, s2, s3].forEach((g, i) => g.setAttribute('opacity', s[i] ? 1 : 0));
    if (s[0]) {
      const k = p(lt, 0, AR.c1), ang = lt * 9.5, ox = Math.cos(ang) * 34, oy = Math.sin(ang) * 10;
      camT(s1, 540, 1060, lerp(1, 1.08, k), lerp(-2, 1, k), 0, 0);
      // mano de abajo: palma arriba, dedos hacia la izquierda; mano de arriba: dorso arriba, dedos hacia la derecha
      hb.setAttribute('transform', `translate(850,1190) rotate(${f1(180 + Math.sin(ang) * 1.5)}) scale(.88)`);
      ht.setAttribute('transform', `translate(${f1(240 + ox)},${f1(915 + oy)}) rotate(${f1(8 + Math.sin(ang) * 2)}) scale(.88)`);
      bolaSet(b1, 560 + ox * .5, 1060, -ang * 40, 0);
      crumbs.forEach(c => { const ph = (t * c.v + c.ph) % 1; c.c.setAttribute('cx', f1(560 + c.dx * ph)); c.c.setAttribute('cy', f1(1140 + ph * ph * 200)); c.c.setAttribute('opacity', f1((1 - ph) * .9)) });
    }
    if (s[1]) {
      const l = lt - AR.c1, k = p(l, 0, AR.c2 - AR.c1), fall = eInOut(p(l, .05, .3)), land = p(l, .35, .6);
      camT(s2, 540, 1150, lerp(1.0, 1.06, k), lerp(1, -1, k), 0, 0);
      h2.setAttribute('transform', `translate(${f1(900 - fall * 30)},${f1(760 - fall * 30)}) rotate(128) scale(.85)`);
      const roll = Math.max(0, l - .35), x = 540 + Math.sin(roll * 9) * 110 * clamp(roll * 3);
      bolaSet(b2, fall < 1 ? 690 - fall * 150 : x, lerp(990, 1140, fall), roll * 520, clamp(roll * 1.1));
      tickPuff(P2, 540, 1120, land, 1.2);
    }
    if (s[2]) {
      const l = lt - AR.c2, k = p(l, 0, AR.c3 - AR.c2), x = 540 + Math.sin(l * 7) * 120;
      camT(s3, 540, 1150, lerp(1.0, 1.05, k), lerp(-1, 1, k), 0, 0);
      bolaSet(b3, x, 1030, l * 380, lerp(.45, 1, eInOut(k)));
      h3.setAttribute('transform', `translate(${f1(Math.min(x + 300, 860))},${f1(720)}) rotate(130) scale(.9)`);
      tickPuff(P3, x, 1070, (l * 1.6) % 1, 1.1);
    }
    plato(lt, t, lt >= AR.c3);
  };
};

// cierre sin fecha: solo cambia el título (en variantes.json); la voz es la del feed

// ---- arreglo de borde, igual en P y M (defecto que ya tenía el feed): en el paso 1 («Chocolate 300 g · Nata 150 g»)
// el asa de la jarra de nata tocaba el borde derecho (3,3 % de la banda de 24 px). La jarra se desplaza 70 unidades a la izquierda.
{
  const _bol = ILL.bol;
  ILL.bol = (box, o) => {
    const f = _bol(box, o), jar = box.querySelector('.jar');
    return (lt, D, t) => {
      f(lt, D, t);
      const tr = jar && jar.getAttribute('transform');
      if (tr && tr.startsWith('translate(800,')) jar.setAttribute('transform', tr.replace('translate(800,', 'translate(730,'));
    };
  };
}

// ---- arreglo de borde, igual en P y M (defecto que ya tenía el feed): en «Bolitas y cacao puro» el plato de cacao tocaba el
// borde izquierdo (0,5 % de la banda). El plato y su sombra pasan de 270 a 250 unidades de radio horizontal.
{
  const _bolear = ILL.bolear;
  ILL.bolear = (box, o) => { const f = _bolear(box, o); box.querySelectorAll('ellipse[rx="270"]').forEach(e => e.setAttribute('rx', 250)); return f; };
}
