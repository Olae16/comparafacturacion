// Día 22 · Salsa rosa y cóctel de gambas — ilustraciones, escenas y fondo propios.
// Se ejecuta dentro de engine.html (helpers: mk, div, pop, p, lerp, eBack, eOut, eInOut, clamp, rnd, hexMix, steamD, md, chipHTML, ILL, SCENES…).
// Todo se dibuja en coordenadas de página (1080×1920). En los pasos, las ilustraciones quedan entre y≈700
// (debajo de títulos y chips) e y≈1410 (encima de los subtítulos). Nada animado cruza un texto.

const f1 = n => (+n).toFixed(1);
const page = (box, defs = '') => {
  box.innerHTML = `<svg viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:visible"><defs>${defs}</defs></svg>`;
  return box.firstChild;
};
const G = (parent, attrs = {}) => mk('g', attrs, parent);
const appear = (g, lt, instant) => {
  if (instant) { g.setAttribute('opacity', 1); return; }
  g.setAttribute('opacity', f1(clamp(p(lt, 0, .25))));
  g.setAttribute('transform', `translate(0,${f1((1 - eBack(p(lt, 0, .55))) * 70)})`);
};
const zoomAt = (g, cx, cy, s) => g.setAttribute('transform', `translate(${cx},${cy}) scale(${f1(s * 1000) / 1000}) translate(${-cx},${-cy})`);

// ---- colores ----
const K = { mayo: '#FFF1C9', rosa: '#F6A58E', rosaDark: '#D9785F', ket: '#C42A1E', ketDark: '#8E1A12', rojo: '#DD4A2C',
  nar: '#F59A23', narDark: '#C66A0C', brandy: '#B5641A', inglesa: '#3B1E12', leaf: '#86C454', leafDark: '#4F8F2C', leafPale: '#C9E7A1',
  gam: '#F7875A', gamDark: '#D25A33', gamLight: '#FFD2BC', glass: '#DDEFF0', bowl: '#FBF6EE', band: '#2E7A6A' };
const DEFS = `
<linearGradient id="gGlass" x1="0" x2="1"><stop offset="0" stop-color="#bcd9da" stop-opacity=".55"/><stop offset=".3" stop-color="#ffffff" stop-opacity=".35"/><stop offset=".7" stop-color="#d4eaea" stop-opacity=".25"/><stop offset="1" stop-color="#9fc4c6" stop-opacity=".55"/></linearGradient>
<linearGradient id="gBowl" x1="0" x2="1"><stop offset="0" stop-color="#d9d0c2"/><stop offset=".35" stop-color="#ffffff"/><stop offset="1" stop-color="#cdc3b4"/></linearGradient>
<linearGradient id="gSteel" x1="0" x2="1"><stop offset="0" stop-color="#7d858c"/><stop offset=".3" stop-color="#eef1f4"/><stop offset=".6" stop-color="#a9b1b8"/><stop offset="1" stop-color="#d7dce1"/></linearGradient>
<radialGradient id="gNar" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFD27A"/><stop offset=".8" stop-color="#F7A531"/><stop offset="1" stop-color="#E8850F"/></radialGradient>`;

// ---- fondo: burbujitas de cava, lentas, detrás de todo ----
(() => {
  const DECO = document.getElementById('deco');
  const bb = [...Array(26)].map(() => { const r = 4 + rnd() * 14; return { d: div('burb', null, `width:${r * 2}px;height:${r * 2}px`, DECO), x: rnd() * 1080, y: rnd() * 1920, r, v: 24 + rnd() * 40, ph: rnd() * 6.28 }; });
  window.ON_RENDER = t => {
    for (const b of bb) {
      const y = 1960 - ((1960 - b.y + t * b.v) % 2000);
      b.d.style.transform = `translate(${f1(b.x - b.r + Math.sin(t * .9 + b.ph) * 14)}px,${f1(y - b.r)}px)`;
      b.d.style.opacity = f1(.45 + .3 * Math.sin(t + b.ph));
    }
  };
})();

// ---- escenas propias ----
SCENES.gancho = ({ s, add }) => {
  add(s.badge, 'dia', '', { instant: true });
  add(md(s.title), 'c title hk', 'top:292px;padding:0 30px', { instant: true });
  add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1572px', { instant: true });
};
SCENES.cierre = ({ s, add, anims }) => {
  add(md(s.title), 'c title', 'top:262px;padding:0 50px;font-size:112px', { at: .05, dy: 60 });
  const cw = add('', 'chips', 'left:50px;right:50px;top:530px', { at: 0, raw: true });
  const ch = div('chip cta', chipHTML(s.chip), null, cw); anims.push([ch, { at: .3, scale: .6, dy: 20 }]);
  add(md(s.sub), 'c sub', 'top:646px;padding:0 70px', { at: .5 });
};

// ---- piezas ----
const estrella = 'M0,-22 L5,-5 L22,0 L5,5 L0,22 L-5,5 L-22,0 L-5,-5Z';
// gamba cocida en forma de C: segmentos que adelgazan hacia la cola. (x,y) centro del arco
function gamba(parent, x, y, s, rot) {
  const g = G(parent, { transform: `translate(${f1(x)},${f1(y)}) rotate(${f1(rot)}) scale(${f1(s)})` });
  const N = 8, R = 46, pts = [];
  for (let i = 0; i < N; i++) { const a = (-210 + i * 34) * Math.PI / 180; pts.push([Math.cos(a) * R, Math.sin(a) * R, 30 - i * 2.6]); }
  // cola
  const [tx, ty] = pts[N - 1], ta = (-210 + (N - 1) * 34 + 90) * Math.PI / 180;
  mk('path', { d: `M${f1(tx)},${f1(ty)} l${f1(Math.cos(ta - .5) * 46)},${f1(Math.sin(ta - .5) * 46)} l${f1(Math.cos(ta + .5) * 20 - Math.cos(ta - .5) * 20)},${f1(Math.sin(ta + .5) * 20 - Math.sin(ta - .5) * 20)} Z`, fill: K.gamDark, stroke: K.gamDark, 'stroke-width': 6, 'stroke-linejoin': 'round' }, g);
  pts.slice().reverse().forEach(([px, py, r]) => {
    mk('circle', { cx: f1(px), cy: f1(py), r: f1(r), fill: K.gam, stroke: K.gamDark, 'stroke-width': 4 }, g);
    mk('path', { d: `M${f1(px - r * .55)},${f1(py - r * .45)} Q${f1(px)},${f1(py - r * .9)} ${f1(px + r * .55)},${f1(py - r * .45)}`, fill: 'none', stroke: K.gamLight, 'stroke-width': 6, 'stroke-linecap': 'round', opacity: .8 }, g);
  });
  return g;
}
// hebras de lechuga en juliana dentro de una elipse
function lechuga(parent, cx, cy, rx, ry, n) {
  const g = G(parent), hs = [];
  for (let i = 0; i < n; i++) {
    const a = rnd() * 6.283, rr = Math.sqrt(rnd()), x = cx + Math.cos(a) * rr * rx, y = cy + Math.sin(a) * rr * ry, l = 40 + rnd() * 50, an = (rnd() - .5) * 1.6;
    hs.push({ e: mk('path', { d: `M${f1(x)},${f1(y)} q${f1(Math.cos(an) * l / 2)},${f1(-14 - rnd() * 10)} ${f1(Math.cos(an) * l)},${f1(Math.sin(an) * l * .4)}`, fill: 'none', stroke: [K.leaf, K.leafDark, K.leafPale][i % 3], 'stroke-width': 9, 'stroke-linecap': 'round' }, g), x, y, d: rnd() });
  }
  return { g, hs };
}
// cuchara sopera de perfil: cazo en (0,0), mango a la derecha arriba. Devuelve {g, fill}
function cuchara(parent, col) {
  const g = G(parent);
  mk('path', { d: 'M48,-10 L230,-84', stroke: '#9aa5af', 'stroke-width': 16, 'stroke-linecap': 'round' }, g);
  mk('ellipse', { rx: 62, ry: 28, fill: '#d3dae0', stroke: '#6b7884', 'stroke-width': 5 }, g);
  const fill = mk('ellipse', { rx: 48, ry: 17, fill: col }, g);
  return { g, fill };
}
// bol de cerámica, visto 3/4. (cx,cy) = centro del borde. Devuelve {g, surf, swirl, setCol}
function bol(parent, cx, cy, rx) {
  const ry = rx * .28, dp = rx * .78, g = G(parent);
  mk('ellipse', { cx, cy: f1(cy + dp + 6), rx: f1(rx * .75), ry: 26, fill: 'rgba(0,0,0,.35)' }, g);
  mk('ellipse', { cx, cy, rx, ry, fill: '#e6ddd0', stroke: '#c9bfae', 'stroke-width': 4 }, g);
  const surf = mk('ellipse', { cx, cy: f1(cy + ry * .22), rx: f1(rx * .9), ry: f1(ry * .76), fill: K.mayo }, g);
  const swirl = mk('path', { fill: 'none', stroke: 'rgba(255,255,255,.45)', 'stroke-width': 8, 'stroke-linecap': 'round', opacity: 0 }, g);
  mk('path', { d: `M${cx - rx},${cy} A${rx},${ry} 0 0 0 ${cx + rx},${cy} Q${f1(cx + rx * .96)},${f1(cy + dp)} ${f1(cx + rx * .4)},${f1(cy + dp)} L${f1(cx - rx * .4)},${f1(cy + dp)} Q${f1(cx - rx * .96)},${f1(cy + dp)} ${cx - rx},${cy} Z`, fill: 'url(#gBowl)', stroke: '#bfb4a2', 'stroke-width': 4 }, g);
  mk('path', { d: `M${f1(cx - rx * .97)},${f1(cy + dp * .3)} Q${cx},${f1(cy + dp * .3 + ry * 1.3)} ${f1(cx + rx * .97)},${f1(cy + dp * .3)}`, fill: 'none', stroke: K.band, 'stroke-width': 12 }, g);
  mk('path', { d: `M${cx - rx},${cy} A${rx},${ry} 0 0 0 ${cx + rx},${cy}`, fill: 'none', stroke: '#fff', 'stroke-width': 7 }, g);
  mk('path', { d: `M${f1(cx - rx * .7)},${f1(cy + dp * .45)} Q${f1(cx - rx * .68)},${f1(cy + dp * .75)} ${f1(cx - rx * .5)},${f1(cy + dp * .88)}`, fill: 'none', stroke: '#fff', 'stroke-width': 10, 'stroke-linecap': 'round', opacity: .6 }, g);
  const B = { g, surf, swirl, cx, cy, rx, ry, sy: cy + ry * .22 };
  B.setCol = c => surf.setAttribute('fill', c);
  B.spin = (t, k) => { // remolino de varillas en la superficie
    let d = ''; const rot = t * 4;
    for (let a = 0; a < 5 * 6.28; a += .25) { const r = 6 + a * rx * .028; d += (a ? ' L' : 'M') + f1(cx + Math.cos(a + rot) * r) + ',' + f1(B.sy + Math.sin(a + rot) * r * .27); }
    swirl.setAttribute('d', d); swirl.setAttribute('opacity', f1(k));
  };
  return B;
}
// chorro curvo de (x0,y0) a (x1,y1)
const chorro = (el, x0, y0, x1, y1, w, k) => {
  if (k <= .01) { el.setAttribute('opacity', 0); return; }
  const yy = lerp(y0, y1, k);
  el.setAttribute('d', `M${f1(x0)},${f1(y0)} Q${f1(x0 - 20)},${f1((y0 + yy) / 2)} ${f1(lerp(x0, x1, Math.min(1, k * 1.2)))},${f1(yy)}`);
  el.setAttribute('stroke-width', f1(w)); el.setAttribute('opacity', 1);
};
// bote de kétchup (de plástico, boca abajo si inv)
function boteKet(parent) {
  const g = G(parent);
  g.innerHTML = `<rect x="-62" y="-170" width="124" height="230" rx="44" fill="${K.ket}" stroke="${K.ketDark}" stroke-width="6"/>
  <rect x="-40" y="-110" width="80" height="96" rx="14" fill="#FFF4EC"/><path d="M-22,-62 Q0,-96 22,-62 Q0,-30 -22,-62Z" fill="${K.leafDark}"/><circle cx="0" cy="-50" r="16" fill="${K.ket}"/>
  <path d="M-40,-150 Q-46,-60 -40,30" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".35" fill="none"/>
  <rect x="-36" y="56" width="72" height="34" rx="8" fill="#f4efe6" stroke="#bfb4a2" stroke-width="4"/><path d="M-14,90 L0,118 L14,90Z" fill="#f4efe6" stroke="#bfb4a2" stroke-width="4"/>`;
  return g; // boquilla en (0,118)
}
// media naranja (corte hacia abajo)
function naranja(parent) {
  const g = G(parent);
  g.innerHTML = `<path d="M-110,0 A110,110 0 0 1 110,0 Z" fill="${K.nar}" stroke="${K.narDark}" stroke-width="6"/><circle cx="-60" cy="-58" r="5" fill="${K.narDark}" opacity=".5"/><circle cx="30" cy="-80" r="5" fill="${K.narDark}" opacity=".5"/><circle cx="70" cy="-40" r="5" fill="${K.narDark}" opacity=".5"/>
  <ellipse cx="0" cy="2" rx="110" ry="26" fill="url(#gNar)" stroke="${K.narDark}" stroke-width="5"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M0,2 L${f1(Math.cos(i * 1.047) * 96)},${f1(2 + Math.sin(i * 1.047) * 21)}" stroke="#FFE7B0" stroke-width="4"/>`).join('')}`;
  return g;
}
// botella de brandy
function botella(parent, col, label) {
  const g = G(parent);
  g.innerHTML = `<rect x="-22" y="-250" width="44" height="80" rx="8" fill="${col}" stroke="#2a160a" stroke-width="5"/><rect x="-26" y="-270" width="52" height="28" rx="6" fill="#2a160a"/>
  <path d="M-22,-172 Q-70,-150 -70,-90 L-70,60 Q-70,80 -50,80 L50,80 Q70,80 70,60 L70,-90 Q70,-150 22,-172Z" fill="${col}" stroke="#2a160a" stroke-width="5"/>
  <rect x="-54" y="-70" width="108" height="86" rx="8" fill="#F3E2B8"/>${label ? `<rect x="-38" y="-46" width="76" height="10" rx="5" fill="#8a5a2a"/><rect x="-28" y="-24" width="56" height="8" rx="4" fill="#8a5a2a" opacity=".6"/>` : ''}
  <path d="M-52,-110 L-52,50" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".3"/>`;
  return g;
}
// copa de brandy (balón)
function copaBrandy(parent) {
  const g = G(parent);
  g.innerHTML = `<path d="M-80,-60 Q-100,40 -30,70 L-8,74 L-8,140 L-50,150 L50,150 L8,140 L8,74 L30,70 Q100,40 80,-60Z" fill="rgba(220,240,240,.35)" stroke="#e7f3f3" stroke-width="5"/>
  <path d="M-88,10 Q-80,60 -30,68 L30,68 Q80,60 88,10Z" fill="${K.brandy}" opacity=".9"/><path d="M-60,-40 Q-74,10 -54,40" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" opacity=".55"/>`;
  return g;
}
// botellita de salsa inglesa
function inglesa(parent) {
  const g = G(parent);
  g.innerHTML = `<rect x="-14" y="-150" width="28" height="46" rx="6" fill="#d8cfc0" stroke="#2a160a" stroke-width="4"/><path d="M-14,-106 Q-44,-90 -44,-50 L-44,50 Q-44,64 -30,64 L30,64 Q44,64 44,50 L44,-50 Q44,-90 14,-106Z" fill="${K.inglesa}" stroke="#120804" stroke-width="5"/><rect x="-36" y="-30" width="72" height="56" rx="6" fill="#F3E2B8"/><rect x="-24" y="-14" width="48" height="8" rx="4" fill="#8a3a1a"/><path d="M-30,-60 L-30,40" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".3"/>`;
  return g; // boca en (0,-150)
}

// ---- COPA DE CÓCTEL: lechuga, gambas y salsa rosa ----
// o.mode: 'hook' (instantánea, salsa que cae y una gamba que se posa) · 'build' (se monta por capas) · 'final'
ILL.copa = (box, o) => {
  const mode = o.mode || 'final', hook = mode === 'hook', build = mode === 'build';
  const svg = page(box, DEFS), root = G(svg), zoom = G(root);
  const cx = 540, y0 = o.rim || 900, S = o.s || 1, rx = 360 * S, ry = 74 * S, dp = 300 * S;
  const sc = G(zoom);
  // pie y tallo
  mk('ellipse', { cx, cy: f1(y0 + dp + 250 * S), rx: f1(230 * S), ry: f1(40 * S), fill: 'rgba(0,0,0,.35)' }, sc);
  mk('ellipse', { cx, cy: f1(y0 + dp + 236 * S), rx: f1(200 * S), ry: f1(42 * S), fill: 'url(#gGlass)', stroke: '#e9f6f6', 'stroke-width': 5 }, sc);
  mk('path', { d: `M${f1(cx - 14 * S)},${f1(y0 + dp - 10)} L${f1(cx - 12 * S)},${f1(y0 + dp + 226 * S)} L${f1(cx + 12 * S)},${f1(y0 + dp + 226 * S)} L${f1(cx + 14 * S)},${f1(y0 + dp - 10)}Z`, fill: 'rgba(225,245,245,.5)', stroke: '#e9f6f6', 'stroke-width': 4 }, sc);
  // interior de la copa (detrás del cristal): lechuga y salsa al fondo
  const cupD = `M${cx - rx},${y0} A${rx},${ry} 0 0 0 ${cx + rx},${y0} Q${f1(cx + rx * .92)},${f1(y0 + dp)} ${cx},${f1(y0 + dp)} Q${f1(cx - rx * .92)},${f1(y0 + dp)} ${cx - rx},${y0}Z`;
  mk('ellipse', { cx, cy: y0, rx, ry, fill: 'rgba(200,230,230,.18)', stroke: '#e9f6f6', 'stroke-width': 4 }, sc);
  const inside = G(sc);
  const clipId = 'cc' + (++uid); const cp = mk('clipPath', { id: clipId }, svg.querySelector('defs')); mk('path', { d: cupD }, cp);
  const fondo = G(inside, { 'clip-path': `url(#${clipId})` });
  const fondoLet = mk('path', { d: `M${cx - rx},${f1(y0 + 30)} Q${cx},${f1(y0 + 90 * S)} ${cx + rx},${f1(y0 + 30)} L${cx + rx},${f1(y0 + dp)} L${cx - rx},${f1(y0 + dp)}Z`, fill: '#9fd06a' }, fondo);
  const julB = lechuga(fondo, cx, y0 + 130 * S, rx * .8, 110 * S, 70);
  // montón por encima del borde: lechuga, gambas, salsa
  const top = G(sc);
  const julT = lechuga(top, cx, y0 - 10 * S, rx * .82, 46 * S, 46);
  const gIn = [[-160, -40, 1, -20], [10, -66, 1.1, 10], [170, -38, 1, 30], [-70, -20, .95, -60], [90, -18, .95, 60]].map(([dx, dy, s, r]) => gamba(top, cx + dx * S, y0 + dy * S, s * S * .95, r));
  const sauce = mk('path', { fill: K.rosa, stroke: K.rosaDark, 'stroke-width': 4 }, top);
  const shine = mk('path', { fill: 'none', stroke: '#fff', 'stroke-width': 8, 'stroke-linecap': 'round', opacity: .55 }, top);
  // gambas colgadas del borde (delante del cristal)
  const gHang = [[-rx + 30 * S, 6, 1.15, 150], [rx - 30 * S, 6, 1.15, 30]].map(([dx, dy, s, r]) => gamba(sc, cx + dx, y0 + dy * S, s * S, r));
  // cristal por delante
  mk('path', { d: cupD, fill: 'url(#gGlass)', stroke: '#e9f6f6', 'stroke-width': 5 }, sc);
  mk('path', { d: `M${f1(cx - rx * .8)},${f1(y0 + 40 * S)} Q${f1(cx - rx * .72)},${f1(y0 + dp * .7)} ${f1(cx - rx * .3)},${f1(y0 + dp * .92)}`, fill: 'none', stroke: '#fff', 'stroke-width': 12, 'stroke-linecap': 'round', opacity: .55 }, sc);
  mk('path', { d: `M${cx - rx},${y0} A${rx},${ry} 0 0 0 ${cx + rx},${y0}`, fill: 'none', stroke: '#fff', 'stroke-width': 6, opacity: .9 }, sc);
  // gajo de limón en el borde (gancho y final)
  const lemon = G(sc); lemon.innerHTML = `<path d="M-70,0 A70,70 0 0 0 70,0Z" fill="#FFE45C" stroke="#E2B52A" stroke-width="6"/><path d="M-56,4 A56,56 0 0 0 56,4Z" fill="#FFF3A8"/>${[0, 1, 2, 3].map(i => `<path d="M0,4 L${f1(Math.cos(.3 + i * .85) * 52)},${f1(4 + Math.sin(.3 + i * .85) * 52)}" stroke="#F0D04A" stroke-width="4"/>`).join('')}`;
  // cuchara que vierte salsa (gancho y montaje)
  const pourG = G(zoom), stream = mk('path', { fill: 'none', stroke: K.rosa, 'stroke-linecap': 'round' }, pourG), sp = cuchara(pourG, K.rosa);
  // gamba que cae y se posa (gancho)
  const drop = gamba(G(zoom), 0, 0, S * 1.05, 0);
  const spk = [[150, y0 - 160], [930, y0 - 190], [960, y0 + 160], [110, y0 + 200]].map(([x, y], i) => ({ g: mk('path', { d: estrella, fill: '#FFE7C9' }, G(sc)), x, y, i }));
  const scx = cx + 6 * S, scy = y0 - 70 * S; // centro de la salsa
  const sauceD = (r, wob) => {
    let d = ''; for (let i = 0; i <= 28; i++) { const a = i / 28 * 6.283, w = 1 + .09 * Math.sin(a * 4 + wob) + .05 * Math.sin(a * 7); d += `${i ? ' L' : 'M'}${f1(scx + Math.cos(a) * r * w * 1.5)},${f1(scy + Math.sin(a) * r * .55 * w)}`; }
    return d + 'Z';
  };
  return (lt, D, t) => {
    if (hook) { root.setAttribute('opacity', 1); zoomAt(zoom, cx, y0 - 140 * S, lerp(1, 1.08, eInOut(p(lt, 0, 2.8)))); }
    else { appear(root, lt, false); zoomAt(zoom, cx, y0, lerp(1, 1.04, p(lt, 0, D))); }
    // capas en el montaje: lechuga (0–30 %), gambas (30–55 %), salsa (55–90 %)
    const kL = build ? eOut(p(lt, .2, D * .28)) : 1, kG = build ? p(lt, D * .3, D * .25) : 1;
    julB.hs.forEach(h => h.e.setAttribute('opacity', h.d < kL ? 1 : 0));
    fondoLet.setAttribute('opacity', f1(kL));
    julT.hs.forEach(h => { const k = clamp((kL - h.d * .6) * 3); h.e.setAttribute('opacity', f1(k)); h.e.setAttribute('transform', `translate(0,${f1((1 - eOut(k)) * -160)})`); });
    gIn.forEach((g, i) => { g._b = g._b || g.getAttribute('transform'); const k = clamp((kG - i * .15) * 2.5); g.setAttribute('opacity', f1(clamp(k * 3))); g.setAttribute('transform', `translate(0,${f1((1 - eBack(k)) * -120)}) ` + g._b); });
    gHang.forEach((g, i) => g.setAttribute('opacity', build ? f1(clamp((kG - .5 - i * .2) * 4)) : 1));
    // salsa encima
    let sk, pour;
    if (hook) { sk = .45 + .55 * eOut(p(lt, 0, 1.5)); pour = 1 - p(lt, 1.15, .45); }
    else if (build) { sk = eOut(p(lt, D * .58, D * .3)); pour = clamp(p(lt, D * .52, .3)) * (1 - p(lt, D * .9, .3)); }
    else { sk = 1; pour = 0; }
    const r = 30 + 90 * sk * S;
    sauce.setAttribute('d', sauceD(r, t * 1.5)); sauce.setAttribute('opacity', sk > .02 ? 1 : 0);
    shine.setAttribute('d', `M${f1(scx - r * .8)},${f1(scy - r * .18)} Q${f1(scx - r * .2)},${f1(scy - r * .4)} ${f1(scx + r * .3)},${f1(scy - r * .25)}`); shine.setAttribute('opacity', sk > .2 ? .55 : 0);
    const sx = scx + (hook ? 170 : 150) * S + (hook ? 40 * p(lt, 0, 1.4) : 0), sy = y0 - 250 * S + Math.sin(t * 3) * 5;
    sp.g.setAttribute('transform', `translate(${f1(sx)},${f1(sy)}) rotate(${f1((hook ? 4 : -4) + 8 * Math.sin(t * 2))})`);
    chorro(stream, sx - 54, sy + 14, scx + 20, scy - r * .3, 6 + 12 * pour, pour > .02 ? 1 : 0);
    pourG.setAttribute('opacity', f1(pour));
    // limón: en el gancho entra deslizándose (1,3–2,2 s); en el montaje no está
    const lk = hook ? eBack(p(lt, 1.25, .7)) : (build ? 0 : 1);
    lemon.setAttribute('transform', `translate(${f1(cx + rx * .62 + (1 - lk) * 260)},${f1(y0 - 30 * S)}) rotate(${f1(-25 + (1 - lk) * 90)}) scale(${f1(S)})`);
    lemon.setAttribute('opacity', f1(clamp(lk * 2)));
    // gamba que cae sobre la salsa (gancho, 0,6–1,6 s)
    if (hook) {
      const k = p(lt, .55, .9), y = lerp(y0 - 290 * S, scy - 40 * S, eOut(k)), bounce = Math.sin(clamp((lt - 1.45) / .4) * Math.PI) * 14 * (1 - p(lt, 1.45, .4));
      drop.setAttribute('transform', `translate(${f1(scx - 30 * S)},${f1(y - bounce)}) rotate(${f1(lerp(-120, -10, eOut(k)))}) scale(${f1(S * 1.05)})`);
      drop.setAttribute('opacity', f1(clamp(k * 5)));
    } else drop.setAttribute('opacity', build ? f1(clamp(p(lt, D * .88, .3))) : 1), drop.setAttribute('transform', `translate(${f1(scx - 30 * S)},${f1(scy - 40 * S)}) rotate(-10) scale(${f1(S * 1.05)})`);
    spk.forEach(s => { const k = .5 + .5 * Math.sin(t * 3 + s.i * 1.7); s.g.setAttribute('transform', `translate(${s.x},${s.y}) scale(${f1(.4 + k * .8)}) rotate(${f1(t * 40)})`); s.g.setAttribute('opacity', f1(build ? k * p(lt, D * .85, .4) : k)); });
  };
};

// ---- EL SECRETO: dulce, ácido y alcohol caen al bol y la salsa se vuelve rosa ----
ILL.trio = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const items = [[210, 'DULCE', boteKet, K.ket, .78, 960], [540, 'ÁCIDO', naranja, K.nar, .95, 1000], [870, 'ALCOHOL', copaBrandy, K.brandy, .85, 900]];
  const B = bol(root, 540, 1210, 300);
  const drops = [];
  items.forEach(([x, lab, fn, col, s, yy], i) => {
    mk('text', { x, y: 772, 'text-anchor': 'middle', 'font-family': 'Inter', 'font-weight': 800, 'font-size': 40, 'letter-spacing': 3, fill: '#FFF4EC' }, root).textContent = lab;
    mk('rect', { x: x - 60, y: 790, width: 120, height: 8, rx: 4, fill: col }, root);
    const g = G(root, { transform: `translate(${x},${yy}) scale(${s})` }); fn(g);
    for (let k = 0; k < 3; k++) drops.push({ c: mk('ellipse', { rx: 12, ry: 17, fill: col, opacity: 0 }, root), x, i, k });
  });
  const steps = [K.mayo, '#FBC9AE', '#F7B39C', K.rosa];
  return (lt, D, t) => {
    appear(root, lt, false);
    drops.forEach(d => {
      const at = .5 + d.i * (D * .22) + d.k * .18, k = p(lt, at, .55), y0 = 1060, y1 = B.sy;
      const x = lerp(d.x, 540 + (d.i - 1) * 60, eInOut(k));
      d.c.setAttribute('cx', f1(x)); d.c.setAttribute('cy', f1(lerp(y0, y1, k * k))); d.c.setAttribute('opacity', k > 0 && k < 1 ? 1 : 0);
    });
    const st = clamp((lt - .5 - .55) / (D * .22)); // 0..3
    const i = Math.min(2, Math.floor(st)), f = clamp(st - i);
    B.setCol(hexMix(steps[i], steps[i + 1], st >= 3 ? 1 : f));
    B.spin(t, clamp(p(lt, 1, .4)) * .8);
  };
};

// ---- EL ERROR: el kétchup no para de caer y la salsa se pone roja ----
ILL.error = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const B = bol(root, 500, 1180, 310);
  const str = mk('path', { fill: 'none', stroke: K.ket, 'stroke-linecap': 'round' }, root);
  const bote = G(root); boteKet(bote);
  const cruz = G(root, { opacity: 0 }); cruz.innerHTML = `<circle r="74" fill="#C42A1E" stroke="#FFF4EC" stroke-width="8"/><path d="M-32,-32 L32,32 M32,-32 L-32,32" stroke="#FFF4EC" stroke-width="16" stroke-linecap="round"/>`;
  return (lt, D, t) => {
    appear(root, lt, false);
    const sq = clamp(p(lt, .4, .3)), squeeze = 1 + .06 * Math.sin(t * 9) * sq;
    const bx = 700, by = 800;
    bote.setAttribute('transform', `translate(${bx},${by}) rotate(160) scale(${f1(.8 * squeeze * 1000) / 1000},${f1(.8 / squeeze * 1000) / 1000})`);
    // boquilla (0,118) girada 160° y escalada .8 → punto de salida
    const a = 160 * Math.PI / 180, nx = bx + (-Math.sin(a) * 118 * .8), ny = by + Math.cos(a) * 118 * .8;
    chorro(str, nx, ny, 520, B.sy, 22, sq * (1 - p(lt, D - .6, .4)) > 0 ? sq : 0);
    B.setCol(hexMix(K.rosa, K.rojo, eInOut(p(lt, .6, D * .55))));
    B.spin(t, .5 * sq);
    const ck = eBack(p(lt, D * .55, .45));
    cruz.setAttribute('transform', `translate(180,960) scale(${f1(ck)}) rotate(${f1((1 - ck) * -40)})`); cruz.setAttribute('opacity', f1(clamp(ck * 2)));
  };
};

// ---- PASOS en el bol ----
// o.mode: 'mayo' (báscula a 200 g) · 'ketchup' (2 cucharadas) · 'brandy' (1 cucharada) · 'naranja' (zumo + gotas) · 'prueba' (varillas y cuchara)
ILL.bol = (box, o) => {
  const m = o.mode, svg = page(box, DEFS), root = G(svg);
  const cx = 540, cy = 1130, B = bol(root, cx, cy, 300);
  const colIn = { mayo: K.mayo, ketchup: K.mayo, brandy: '#F7B39C', naranja: '#F7B39C', prueba: K.rosa }[m];
  const colOut = { mayo: K.mayo, ketchup: '#F7AE96', brandy: '#F5A88F', naranja: K.rosa, prueba: K.rosa }[m];
  B.setCol(colIn);
  let upd = () => { };
  const fill = G(root); // líquidos por delante del bol
  if (m === 'mayo') {
    // báscula debajo del bol
    const bs = G(root); root.insertBefore(bs, root.firstChild);
    bs.innerHTML = `<rect x="200" y="1352" width="680" height="54" rx="20" fill="url(#gSteel)" stroke="#5f6870" stroke-width="5"/><rect x="250" y="1372" width="580" height="10" rx="5" fill="#fff" opacity=".35"/>`;
    const disp = G(root); disp.innerHTML = `<rect x="740" y="1196" width="250" height="110" rx="22" fill="#0e1d1a" stroke="#cfd6dc" stroke-width="6"/>`;
    const num = mk('text', { x: 865, y: 1276, 'text-anchor': 'middle', 'font-family': 'Inter', 'font-weight': 800, 'font-size': 64, fill: '#9BF0C8' }, disp);
    const blobs = [...Array(5)].map((_, i) => ({ c: mk('path', { d: 'M-40,0 Q-44,-40 -10,-46 Q0,-80 20,-50 Q46,-44 40,0 Q0,16 -40,0Z', fill: K.mayo, stroke: '#E8D49A', 'stroke-width': 4, opacity: 0 }, fill), i }));
    const sp = cuchara(fill, K.mayo);
    upd = (lt, D, t) => {
      const k = eInOut(p(lt, .4, D * .6));
      num.textContent = Math.round(k * 200) + ' g';
      blobs.forEach(b => { const kk = p(lt, .4 + b.i * D * .12, .45); b.c.setAttribute('transform', `translate(${cx - 120 + b.i * 60},${f1(lerp(860, B.sy + 4, kk * kk))}) scale(${f1(lerp(1, .7, kk))})`); b.c.setAttribute('opacity', kk > 0 && kk < 1 ? 1 : 0); });
      sp.g.setAttribute('transform', `translate(${cx + 30 + Math.sin(t * 2) * 30},${830}) rotate(${f1(-30 + 10 * Math.sin(t * 4))})`);
      sp.g.setAttribute('opacity', f1(clamp(p(lt, .3, .3)) * (1 - p(lt, D * .75, .3))));
      B.surf.setAttribute('ry', f1(B.ry * .76 * (.6 + .4 * k)));
    };
  } else if (m === 'ketchup' || m === 'brandy') {
    const n = m === 'ketchup' ? 2 : 1, col = m === 'ketchup' ? K.ket : K.brandy;
    if (m === 'brandy') { const bt = G(root, { transform: 'translate(890,1060) scale(.85)' }); botella(bt, '#7A3E12', true); }
    const marks = [...Array(n)].map((_, i) => { const g = G(root, { opacity: 0 }); g.innerHTML = `<circle r="46" fill="#FFF4EC"/><text y="18" text-anchor="middle" font-family="Inter" font-weight="800" font-size="52" fill="#08201b">${i + 1}</text>`; return g; });
    const str = mk('path', { fill: 'none', stroke: col, 'stroke-linecap': 'round' }, fill);
    const sp = cuchara(fill, col);
    upd = (lt, D, t) => {
      const seg = (D - .8) / n, idx = Math.min(n - 1, Math.floor(Math.max(0, lt - .4) / seg)), loc = (lt - .4 - idx * seg) / seg;
      const tilt = eInOut(clamp((loc - .25) / .25)) * (1 - eInOut(clamp((loc - .7) / .2)));
      const sx = cx + 120, sy = 820 + (1 - clamp(loc * 4)) * -80;
      sp.g.setAttribute('transform', `translate(${sx},${f1(sy)}) rotate(${f1(-10 - 40 * tilt)})`);
      sp.fill.setAttribute('opacity', f1(1 - clamp((loc - .45) / .3)));
      sp.g.setAttribute('opacity', f1(clamp(p(lt, .3, .3)) * (lt > D - .3 ? 0 : 1)));
      chorro(str, sx - 56, sy + 18, cx + 30, B.sy, 14 * tilt, tilt > .3 ? 1 : 0);
      marks.forEach((g, i) => { const k = eBack(p(lt, .4 + i * seg + seg * .6, .4)); g.setAttribute('transform', `translate(${f1(150)},${f1(890 + i * 120)}) scale(${f1(k)})`); g.setAttribute('opacity', f1(clamp(k * 2))); });
      B.setCol(hexMix(colIn, colOut, eInOut(p(lt, .4 + seg * .5, (D - .8) * .8))));
    };
  } else if (m === 'naranja') {
    const nar = G(root), dr = [...Array(8)].map((_, i) => ({ c: mk('ellipse', { rx: 9, ry: 14, fill: K.nar, opacity: 0 }, fill), i }));
    naranja(nar);
    const ing = G(root); inglesa(ing);
    const gotas = [...Array(3)].map((_, i) => ({ c: mk('ellipse', { rx: 10, ry: 15, fill: K.inglesa, opacity: 0 }, fill), i }));
    upd = (lt, D, t) => {
      const sq = Math.sin(t * 10) * 6 * clamp(p(lt, .5, .2)) * (1 - p(lt, D * .5, .2));
      nar.setAttribute('transform', `translate(${cx - 70},${f1(830 + sq)}) rotate(180) scale(${f1(.9 + sq * .004)},.9)`);
      nar.setAttribute('opacity', f1(1 - p(lt, D * .55, .3)));
      dr.forEach(d => { const k = (lt * 1.6 + d.i / 8) % 1, on = lt > .5 && lt < D * .5; d.c.setAttribute('cx', f1(cx - 120 + d.i * 14)); d.c.setAttribute('cy', f1(lerp(860, B.sy, k * k))); d.c.setAttribute('opacity', on ? 1 : 0); });
      const ik = eInOut(p(lt, D * .5, .4)), shake = Math.sin(t * 14) * 10 * clamp(p(lt, D * .58, .2));
      ing.setAttribute('transform', `translate(${f1(lerp(1000, cx + 160, ik))},${f1(860 + shake)}) rotate(${f1(lerp(0, 150, ik))})`);
      ing.setAttribute('opacity', f1(clamp(ik * 2)));
      gotas.forEach(g => { const k = p(lt, D * .62 + g.i * .35, .45); g.c.setAttribute('cx', f1(cx + 100)); g.c.setAttribute('cy', f1(lerp(1000, B.sy, k * k))); g.c.setAttribute('opacity', k > 0 && k < 1 ? 1 : 0); });
      B.setCol(hexMix(colIn, colOut, eInOut(p(lt, .6, D * .6))));
    };
  } else if (m === 'prueba') {
    const wh = G(root); wh.innerHTML = `<rect x="-12" y="-330" width="24" height="170" rx="12" fill="#3a3f45"/>${[-50, -26, 0, 26, 50].map(x => `<path d="M0,-170 Q${x * 1.6},-60 ${x * .3},0" fill="none" stroke="#cfd6dc" stroke-width="7"/>`).join('')}`;
    const sp = cuchara(fill, K.rosa);
    const ok = G(root, { opacity: 0 }); ok.innerHTML = `<circle r="64" fill="#3FB37F" stroke="#FFF4EC" stroke-width="8"/><path d="M-28,2 L-6,24 L30,-22" fill="none" stroke="#FFF4EC" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>`;
    upd = (lt, D, t) => {
      const wk = clamp(p(lt, .2, .3)) * (1 - p(lt, D * .5, .3));
      wh.setAttribute('transform', `translate(${f1(cx + Math.cos(t * 6) * 90)},${f1(B.sy + 10 + Math.sin(t * 6) * 18)}) rotate(${f1(Math.cos(t * 6) * 12)})`);
      wh.setAttribute('opacity', f1(wk));
      B.spin(t, wk);
      const sk = eInOut(p(lt, D * .52, .7));
      sp.g.setAttribute('transform', `translate(${f1(cx - 20)},${f1(lerp(B.sy, 860, sk))}) rotate(-15)`);
      sp.g.setAttribute('opacity', f1(clamp(p(lt, D * .5, .2))));
      const ck = eBack(p(lt, D * .7, .45));
      ok.setAttribute('transform', `translate(190,900) scale(${f1(ck)})`); ok.setAttribute('opacity', f1(clamp(ck * 2)));
    };
  }
  return (lt, D, t) => { appear(root, lt, false); upd(lt, D, t); };
};
