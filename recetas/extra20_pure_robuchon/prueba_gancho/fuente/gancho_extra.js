
// ==== Prueba de gancho (reels de prueba): se añade DETRÁS del custom.js del puré de Robuchon, solo para las variantes A–D ====
// Cada variante tiene su propio plano y movimiento de arranque; desde la escena 2 las cuatro son iguales.
// Las ilustraciones del gancho usan un SVG a pantalla completa (coordenadas = píxeles) con una «cámara» (<g class="cam">).
// Zona libre: debajo de la píldora (acaba hacia y = 640) y por encima de y ≈ 1820; nada pasa por encima de un texto
// y nada se acerca a menos de ~40 px de los bordes, ni con el zum de la cámara.
// Sin logotipos, flores, muñecos ni estrellas dibujadas.

const f1 = n => (+n).toFixed(1);
// gancho: distintivo, título (tamaño configurable) y píldora (posición configurable)
SCENES.gancho = ({ s, add }) => {
  add(s.badge, 'rn', '', { instant: true });
  add(md(s.title), 'c title hk', `top:286px;padding:0 30px${s.titleSize ? ';font-size:' + s.titleSize + 'px' : ''}`, { instant: true });
  add(`<span>${s.sub}</span>`, 'c sub hk', `top:${s.subTop || 654}px`, { instant: true });
};
const GFULL = (inner, defs = '') => `<svg viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden"><defs>${defs}</defs><g class="cam">${inner}</g></svg>`;
const gCam = (cam, cx, cy, s, r = 0, dx = 0, dy = 0) => cam.setAttribute('transform', `translate(${f1(cx + dx)},${f1(cy + dy)}) rotate(${f1(r)}) scale(${(+s).toFixed(4)}) translate(${-cx},${-cy})`);

// ---------- puré en volumen (vista en tres cuartos) ----------
const pureDefs = id => `
  <radialGradient id="pd${id}" cx=".36" cy=".28" r=".85"><stop offset="0" stop-color="#fffcee"/><stop offset=".45" stop-color="#fbeec4"/><stop offset="1" stop-color="#e6c877"/></radialGradient>
  <linearGradient id="ps${id}" x1="0" x2="1"><stop offset="0" stop-color="#7a5410" stop-opacity="0"/><stop offset=".55" stop-color="#7a5410" stop-opacity="0"/><stop offset="1" stop-color="#7a5410" stop-opacity=".3"/></linearGradient>
  <radialGradient id="pb${id}" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#fff3a6"/><stop offset="1" stop-color="#efbf33"/></radialGradient>
  <linearGradient id="pr${id}" x1="0" x2="1"><stop offset="0" stop-color="#fffbea"/><stop offset=".55" stop-color="#f8e7b4"/><stop offset="1" stop-color="#e2c271"/></linearGradient>`;
const domW = f => Math.pow(Math.max(0, 1 - Math.pow(clamp(f), 2.2)), .5);
// montículo de puré: silueta irregular, sombreado, surcos de cuchara ondulados con sombra y brillo, copete en la cima,
// brillo especular grande; charco de mantequilla y regueros opcionales
function domo(g, id, cx, cy, rx, h, o = {}) {
  const P = o.persp || .3, N = 36, K = o.ridges || 6;
  const lump = (f, sg) => 1 + .025 * Math.sin(f * 17 + sg * 2) + .015 * Math.sin(f * 41 + sg);
  let d = `M${cx - rx},${cy}`;
  for (let i = 1; i <= N; i++) { const f = i / N * .97; d += ` L${f1(cx - rx * domW(f) * lump(f, -1))},${f1(cy - h * f)}`; }
  for (let i = N; i >= 0; i--) { const f = i / N * .97; d += ` L${f1(cx + rx * domW(f) * lump(f, 1))},${f1(cy - h * f)}`; }
  d += ` A${rx},${f1(rx * P)} 0 0 1 ${cx - rx},${cy} Z`;
  const body = mk('path', { d, fill: `url(#pd${id})` }, g);
  mk('path', { d, fill: `url(#ps${id})` }, g);
  const spec = mk('ellipse', { cx: cx - rx * .38, cy: cy - h * .52, rx: rx * .22, ry: h * .2, fill: '#fff', opacity: .32, style: 'filter:blur(14px)', transform: `rotate(-25 ${f1(cx - rx * .38)} ${f1(cy - h * .52)})` }, g);
  const rid = [...Array(K)].map(() => [mk('path', { fill: 'none', stroke: '#c9a24e', 'stroke-width': (o.rw || 14) * 1.3, 'stroke-linecap': 'round', opacity: .32 }, g),
    mk('path', { fill: 'none', stroke: '#fbeec6', 'stroke-width': o.rw || 14, 'stroke-linecap': 'round' }, g),
    mk('path', { fill: 'none', stroke: '#ffffff', 'stroke-width': (o.rw || 14) * .38, 'stroke-linecap': 'round', opacity: .95 }, g)]);
  const curl = mk('path', { fill: `url(#pd${id})`, stroke: '#dcc07a', 'stroke-width': 3 }, g);
  const curlHi = mk('path', { fill: 'none', stroke: '#fff', 'stroke-width': 6, 'stroke-linecap': 'round', opacity: .9 }, g);
  const glints = [...Array(7)].map(() => mk('ellipse', { fill: '#fff' }, g));
  const pool = o.pool ? mk('path', { fill: `url(#pb${id})` }, g) : null;
  const poolHi = o.pool ? mk('path', { fill: 'rgba(255,255,255,.65)' }, g) : null;
  const rivs = o.pool ? [...Array(o.rivers || 3)].map(() => [mk('path', { fill: 'none', stroke: '#f5d257', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g),
    mk('path', { fill: 'none', stroke: '#fff3b0', 'stroke-width': 4, 'stroke-linecap': 'round', opacity: .9 }, g), mk('ellipse', { fill: '#f5d257' }, g)]) : [];
  const pt = (f, a, rm = 1) => { const w = rx * domW(f) * .96 * rm; return [cx + w * Math.cos(a), cy - h * f + w * P * Math.sin(a)]; };
  const ridgeD = (j, rot, dy) => {
    const f0 = .08 + j * (.8 / K), a0 = -.05 * Math.PI + j * .5, a1 = 1.05 * Math.PI + (j % 2 ? .2 : -.1);
    let s = '';
    for (let i = 0; i <= 40; i++) {
      const a = lerp(a0, a1, i / 40), wav = Math.sin(a * 3 + rot + j * 1.7), f = f0 + .025 * Math.sin(a * 2 + rot * .7 + j);
      const [x, y] = pt(f, a, 1 + .035 * wav); s += (i ? ' L' : 'M') + f1(x) + ',' + f1(y + dy - h * .012 * wav);
    }
    return s;
  };
  const top = [cx, cy - h * .97];
  return {
    top, pt,
    upd(t, { rot = 0, melt = 0, matte = 0 } = {}) {
      rid.forEach(([sh, b, hi], j) => { sh.setAttribute('d', ridgeD(j, rot, 9)); b.setAttribute('d', ridgeD(j, rot, 0)); hi.setAttribute('d', ridgeD(j, rot, -5));
        hi.setAttribute('opacity', f1(.95 * (1 - matte))); b.setAttribute('stroke', matte > .02 ? hexMix('#fbeec6', '#d2c7a8', matte) : '#fbeec6'); });
      body.setAttribute('fill', matte > .02 ? hexMix('#f6e7bd', '#cbc0a2', matte) : `url(#pd${id})`);
      curl.setAttribute('fill', matte > .02 ? hexMix('#f6e7bd', '#cbc0a2', matte) : `url(#pd${id})`);
      spec.setAttribute('opacity', f1((.3 + .08 * Math.sin(t * 1.7)) * (1 - matte)));
      // copete: una ola que se enrosca en la cima
      const [tx, ty] = top, cw = rx * .2, ch = h * .16, sw = Math.sin(rot * .5) * 6;
      curl.setAttribute('d', `M${f1(tx - cw)},${f1(ty + ch * .35)} Q${f1(tx - cw * .7)},${f1(ty - ch * .9)} ${f1(tx + cw * .15 + sw)},${f1(ty - ch)} Q${f1(tx + cw * .75 + sw)},${f1(ty - ch * .95)} ${f1(tx + cw * .5 + sw)},${f1(ty - ch * .45)} Q${f1(tx + cw * .2)},${f1(ty - ch * .55)} ${f1(tx + cw * .1)},${f1(ty - ch * .2)} Q${f1(tx + cw * .6)},${f1(ty + ch * .1)} ${f1(tx + cw)},${f1(ty + ch * .35)} Z`);
      curlHi.setAttribute('d', `M${f1(tx - cw * .6)},${f1(ty - ch * .2)} Q${f1(tx - cw * .3)},${f1(ty - ch * .85)} ${f1(tx + cw * .2 + sw)},${f1(ty - ch * .88)}`);
      curlHi.setAttribute('opacity', f1(.9 * (1 - matte)));
      glints.forEach((e, i) => { const j = i % K, a = .4 + i * .37 + rot * .3, [x, y] = pt(.1 + j * (.8 / K), a);
        const k = Math.max(0, Math.sin(t * 2.3 + i * 1.9)); e.setAttribute('cx', f1(x)); e.setAttribute('cy', f1(y - 6));
        e.setAttribute('rx', f1(4 + 7 * k)); e.setAttribute('ry', f1(2 + 2.5 * k)); e.setAttribute('opacity', f1((.3 + .7 * k) * (1 - matte))); });
      if (pool) {
        const pr = rx * (.12 + .14 * melt), tx = top[0] + rx * .02, ty = top[1] + h * .07;
        pool.setAttribute('d', blob(tx, ty, pr, pr * .36, t, .1));
        poolHi.setAttribute('d', blob(tx - pr * .3, ty - pr * .08, pr * .34, pr * .08, t, .12, 18, 2));
        pool.setAttribute('opacity', f1(1 - matte)); poolHi.setAttribute('opacity', f1(1 - matte));
        rivs.forEach(([r, hi, dr], i) => {
          const a = Math.PI * (.32 + .36 * i / Math.max(1, rivs.length - 1)), len = clamp(melt * (1.05 - i * .14)) * .26 * (1 - matte);
          let s = '', last = [0, 0];
          for (let k = 0; k <= 14; k++) { const f = .9 - len * k / 14, [x, y] = pt(f, a, 1.005); last = [x + Math.sin(k * .8 + i) * 3, y]; s += (k ? ' L' : 'M') + f1(last[0]) + ',' + f1(y); }
          r.setAttribute('d', s); hi.setAttribute('d', s); r.setAttribute('stroke-width', f1(lerp(26, 18, i / 3)));
          dr.setAttribute('cx', f1(last[0])); dr.setAttribute('cy', f1(last[1] + 6)); dr.setAttribute('rx', f1(lerp(14, 9, i / 3))); dr.setAttribute('ry', f1(lerp(17, 11, i / 3)));
          [r, hi, dr].forEach(e => e.setAttribute('opacity', len > .03 ? .95 : 0));
        });
      }
    }
  };
}
const cucharaG = (g, s = 1) => {   // cuchara grande de plata; origen en el centro del cuenco, mango hacia +x
  const c = mk('g', {}, g);
  mk('rect', { x: 50 * s, y: -13 * s, width: 300 * s, height: 26 * s, rx: 13 * s, fill: '#c9d0d6', stroke: '#8f979e', 'stroke-width': 3 }, c);
  mk('rect', { x: 60 * s, y: -9 * s, width: 280 * s, height: 7 * s, rx: 4 * s, fill: '#f4f7f9', opacity: .8 }, c);
  mk('ellipse', { cx: 0, cy: 0, rx: 86 * s, ry: 54 * s, fill: '#dfe4e8', stroke: '#8f979e', 'stroke-width': 4 }, c);
  mk('ellipse', { cx: -18 * s, cy: -14 * s, rx: 40 * s, ry: 16 * s, fill: '#fff', opacity: .7 }, c);
  return c;
};
const aspa = (g, x, y, s = 1) => { const c = mk('g', { transform: `translate(${x},${y})` }, g);
  mk('circle', { r: 64 * s, fill: 'rgba(8,20,15,.75)', stroke: '#e0473a', 'stroke-width': 8 }, c);
  mk('path', { d: `M${-28 * s},${-28 * s} L${28 * s},${28 * s} M${28 * s},${-28 * s} L${-28 * s},${28 * s}`, stroke: '#e0473a', 'stroke-width': 16, 'stroke-linecap': 'round' }, c);
  return c; };

// ---- A · CINTA: cuenco blanco en tres cuartos bajos, lleno de puré en montículo; la cuchara grande sube
//      y tira de una cinta espesa y brillante que cae y se pliega sobre sí misma; vapor; la cámara se acerca ----
ILL.cinta = (box, o) => {
  const id = ++uid, CX = 540, RIM = 1330, RX = 430;
  box.innerHTML = GFULL(`
  <ellipse cx="${CX}" cy="1660" rx="360" ry="46" fill="rgba(0,0,0,.4)" style="filter:blur(14px)"/>
  <path d="M${CX - RX},${RIM} C${CX - RX + 10},${RIM + 220} ${CX - 240},${RIM + 330} ${CX},${RIM + 330} C${CX + 240},${RIM + 330} ${CX + RX - 10},${RIM + 220} ${CX + RX},${RIM} Z" fill="url(#bw${id})"/>
  <ellipse cx="${CX}" cy="${RIM}" rx="${RX}" ry="${RX * .27}" fill="#e7e1d4"/>
  <g class="pure"></g>
  <path d="M${CX - RX},${RIM} A${RX},${RX * .27} 0 0 0 ${CX + RX},${RIM}" fill="none" stroke="#fbfaf6" stroke-width="16"/>
  <path d="M${CX - RX + 30},${RIM + 40} A${RX},${RX * .27} 0 0 0 ${CX - 120},${RIM + RX * .27 + 6}" fill="none" stroke="#fff" stroke-width="8" opacity=".8"/>
  <g class="folds"></g>
  <path class="rib" fill="url(#pr${id})"/><path class="ribh" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".85"/>
  <g class="sp"></g>
  <g class="steam" fill="none" stroke="#fff" stroke-linecap="round"></g>`,
    pureDefs(id) + `<linearGradient id="bw${id}" x1="0" x2="1"><stop offset="0" stop-color="#d9d4ca"/><stop offset=".35" stop-color="#ffffff"/><stop offset=".8" stop-color="#ece7dd"/><stop offset="1" stop-color="#c9c2b5"/></linearGradient>`);
  const svg = box.firstChild, q = s => svg.querySelector(s), cam = q('.cam');
  const D = domo(q('.pure'), id, CX, RIM + 8, RX - 26, 300, { persp: .27, pool: true, rivers: 3, ridges: 5, rw: 16 });
  const sp = cucharaG(q('.sp'), .88);
  const dollop = mk('path', { fill: `url(#pr${id})` }, sp);
  sp.querySelector('rect').parentNode.insertBefore(dollop, null);
  const folds = [...Array(5)].map(() => [mk('path', { fill: `url(#pr${id})`, stroke: '#e1c172', 'stroke-width': 3 }, q('.folds')), mk('path', { fill: 'none', stroke: '#fff', 'stroke-width': 6, 'stroke-linecap': 'round', opacity: .85 }, q('.folds'))]);
  const steam = [...Array(3)].map(() => mk('path', {}, q('.steam')));
  const [TX, TY] = D.top;
  return (lt, Dur, t) => {
    gCam(cam, CX, 1150, lerp(1, 1.1, eInOut(p(lt, 0, 2.8))), lerp(-1.2, 1, p(lt, 0, 2.8)), lerp(10, -10, p(lt, 0, 2.8)), lerp(10, -20, p(lt, 0, 2.8)));
    D.upd(t, { rot: .4 + lt * .25, melt: .35 + .5 * p(lt, 0, 2.6) });
    // cuchara: sube de la cima hacia arriba a la derecha (0–1,7 s) y se queda arriba balanceándose
    const up = eInOut(p(lt, 0, 1.7));
    const up0 = .25 + .75 * up, SX = lerp(TX + 40, 640, up0) + Math.sin(lt * 2) * 6, SY = lerp(TY - 60, 800, up0) + Math.sin(lt * 2.6) * 4;
    sp.setAttribute('transform', `translate(${f1(SX)},${f1(SY)}) rotate(${f1(lerp(-12, -26, up))})`);
    dollop.setAttribute('d', blob(-4, -14, 74, 30, t, .08));
    // cinta: del borde de la cuchara a la cima; se estira y adelgaza; la parte de abajo se pliega en la cima
    const ax = SX - 52, ay = SY + 26, bx = TX + 6, by = TY - 18 - 10 * clamp(lt / 2.5);
    const sag = -40 - 30 * up, L = [], Rr = [], C = [];
    for (let i = 0; i <= 20; i++) {
      const u = i / 20, x = lerp(ax, bx, u) + sag * Math.sin(Math.PI * u) + Math.sin(t * 3 + u * 6) * 4, y = lerp(ay, by, u);
      const w = lerp(lerp(64, 40, up), lerp(104, 86, up), Math.pow(u, 1.4)) / 2;
      L.push([x - w, y]); Rr.push([x + w, y]); C.push([x - w * .4, y]);
    }
    q('.rib').setAttribute('d', 'M' + L.map(v => v.map(f1).join(',')).join(' L') + ' L' + Rr.reverse().map(v => v.map(f1).join(',')).join(' L') + ' Z');
    q('.ribh').setAttribute('d', 'M' + C.slice(1, 17).map(v => v.map(f1).join(',')).join(' L'));
    // pliegues: se van amontonando en la cima a partir de 0,4 s
    folds.forEach(([f, hl], i) => {
      const k = eOut(p(lt, .4 + i * .32, .35)), w = 96 - i * 9, y = by + 8 - i * 20 * k, x = bx + (i % 2 ? 1 : -1) * 16;
      f.setAttribute('d', k > 0 ? `M${f1(x - w)},${f1(y)} Q${f1(x - w - 14)},${f1(y - 34)} ${f1(x)},${f1(y - 36)} Q${f1(x + w + 14)},${f1(y - 34)} ${f1(x + w)},${f1(y)} Q${f1(x)},${f1(y + 22)} ${f1(x - w)},${f1(y)} Z` : '');
      f.setAttribute('opacity', f1(clamp(k * 3)));
      hl.setAttribute('d', k > 0 ? `M${f1(x - w * .6)},${f1(y - 22)} Q${f1(x)},${f1(y - 36)} ${f1(x + w * .4)},${f1(y - 26)}` : '');
    });
    steam.forEach((pp, i) => { pp.setAttribute('d', steamD(TX - 120 + i * 120, TY - 30, i, t * 1.2, 230)); pp.setAttribute('opacity', f1(.28 + .12 * Math.sin(t * 1.5 + i))); pp.setAttribute('stroke-width', 13 + i * 3) });
  };
};

// ---- B · BATIDORA: cazo de cobre visto desde más arriba, con el puré en montículo, brillante; la batidora entra
//      desde la derecha, tritura, y al sacarla el puré se estira en hebras pegajosas y pierde el brillo; ✗ roja ----
ILL.batidora = (box, o) => {
  const id = ++uid, CX = 540, RIM = 1180, RX = 400, RY = 165;
  box.innerHTML = GFULL(`
  <ellipse cx="${CX}" cy="1560" rx="420" ry="60" fill="rgba(0,0,0,.42)" style="filter:blur(16px)"/>
  <path d="M${CX - RX - 14},${RIM + 20} q-26,8 -22,36 q4,24 30,18 Z" fill="#9c5a2c"/><path d="M${CX + RX + 14},${RIM + 20} q26,8 22,36 q-4,24 -30,18 Z" fill="#9c5a2c"/>
  <path d="M${CX - RX},${RIM} L${CX - RX + 18},${RIM + 250} A${RX - 18},${RY} 0 0 0 ${CX + RX - 18},${RIM + 250} L${CX + RX},${RIM} Z" fill="url(#cu${id})"/>
  <ellipse cx="${CX}" cy="${RIM}" rx="${RX}" ry="${RY}" fill="#5e2f16"/>
  <ellipse cx="${CX}" cy="${RIM + 8}" rx="${RX - 22}" ry="${RY - 14}" fill="#e2c97f"/>
  <g class="pure"></g>
  <path d="M${CX - RX},${RIM} A${RX},${RY} 0 0 0 ${CX + RX},${RIM}" fill="none" stroke="url(#cr${id})" stroke-width="22"/>
  <g class="spl"></g>
  <g class="str"></g>
  <g class="bl"></g>
  <g class="x" opacity="0"></g>`,
    pureDefs(id) + `<linearGradient id="cu${id}" x1="0" x2="1"><stop offset="0" stop-color="#7a3a17"/><stop offset=".3" stop-color="#d98a4e"/><stop offset=".45" stop-color="#f3b27a"/><stop offset=".7" stop-color="#b8642f"/><stop offset="1" stop-color="#6e3214"/></linearGradient>
    <linearGradient id="cr${id}" x1="0" x2="1"><stop offset="0" stop-color="#a65a2a"/><stop offset=".4" stop-color="#f6c08c"/><stop offset="1" stop-color="#8e4a20"/></linearGradient>
    <linearGradient id="bb${id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#f7f9fb"/><stop offset=".5" stop-color="#dfe4e9"/><stop offset="1" stop-color="#aab3bb"/></linearGradient>`);
  const svg = box.firstChild, q = s => svg.querySelector(s), cam = q('.cam');
  const Dm = domo(q('.pure'), id, CX, RIM + 40, RX - 60, 200, { persp: .4, pool: true, rivers: 2, ridges: 4, rw: 16 });
  // batidora: cuerpo hacia arriba a la derecha (~60°); origen en el centro de la campana
  const bl = q('.bl'), A = 58 * Math.PI / 180;
  const bg = mk('g', {}, bl), inner = mk('g', { transform: 'rotate(64) scale(1.2)' }, bg);
  mk('rect', { x: -18, y: -150, width: 36, height: 120, fill: '#c3cad1', stroke: '#8a939b', 'stroke-width': 3 }, inner);
  mk('rect', { x: -52, y: -330, width: 104, height: 190, rx: 40, fill: `url(#bb${id})`, stroke: '#8a939b', 'stroke-width': 3 }, inner);
  mk('rect', { x: -14, y: -300, width: 28, height: 46, rx: 12, fill: '#3a4148' }, inner);
  mk('path', { d: 'M-62,-30 Q-62,-62 0,-62 Q62,-62 62,-30 L50,8 L-50,8 Z', fill: '#d7dde2', stroke: '#8a939b', 'stroke-width': 4 }, inner);
  mk('rect', { x: -50, y: 0, width: 100, height: 10, rx: 4, fill: '#6b737b' }, inner);
  const web = mk('path', { fill: '#d6c9a3', stroke: '#a8976b', 'stroke-width': 4 }, q('.str'));
  const strOut = [...Array(5)].map(() => mk('path', { fill: 'none', stroke: '#a8976b', 'stroke-linecap': 'round' }, q('.str')));
  const strands = [...Array(5)].map(() => mk('path', { fill: 'none', stroke: '#d8cba6', 'stroke-linecap': 'round' }, q('.str')));
  const strHi = strands.map(() => mk('path', { fill: 'none', stroke: '#efe6cc', 'stroke-linecap': 'round', 'stroke-width': 3, opacity: .7 }, q('.str')));
  seed = 7;
  const drops = [...Array(12)].map(() => ({ e: mk('ellipse', { rx: 9, ry: 7, fill: '#efdfae' }, q('.spl')), a: rnd() * 6.28, v: 120 + rnd() * 160, d: rnd() * .3 }));
  const X = aspa(q('.x'), 0, 0, 1);
  const [TX, TY] = Dm.top;
  return (lt, Dur, t) => {
    gCam(cam, CX, 1200, lerp(1, 1.07, eInOut(p(lt, 0, 2.6))), lerp(1, -1, p(lt, 0, 2.6)), 0, lerp(0, -10, p(lt, 0, 2.6)));
    const inn = eInOut(p(lt, .1, .4)), out = eInOut(p(lt, 1.05, .9)), buzz = lt > .5 && lt < 1.1 ? Math.sin(lt * 90) * 4 : 0;
    const gx = lerp(lerp(600, CX + 30, inn), 610, out) + buzz, gy = lerp(lerp(880, TY + 70, inn), 870, out) + buzz * .5;
    bg.setAttribute('transform', `translate(${f1(gx)},${f1(gy)})`);
    const matte = eInOut(p(lt, .55, .7));
    Dm.upd(t, { rot: lt < .5 ? .3 : .3 + (lt - .5) * (lt < 1.1 ? 9 : 0) + (lt >= 1.1 ? 5.4 : 0), melt: .5 * (1 - matte), matte });
    // salpicaduras mientras tritura
    drops.forEach(d => { const k = p(lt, .5 + d.d, .45), x = CX + 30 + Math.cos(d.a) * d.v * k, y = TY + 60 - Math.sin(d.a) * .5 * d.v * k - Math.sin(k * 3.14) * 90;
      d.e.setAttribute('cx', f1(x)); d.e.setAttribute('cy', f1(y)); d.e.setAttribute('opacity', k > 0 && k < 1 ? .95 : 0); });
    // hebras pegajosas entre la campana y el puré al sacarla
    strands.forEach((s, i) => {
      const k = p(lt, 1.05, 1.2), sx = gx - 40 + i * 20, sy = gy + 14, ex = CX - 70 + i * 40, ey = TY + 70 + Math.abs(i - 2) * 6;
      const st = clamp((TY + 70 - gy) / 220), thin = lerp(34, 17, st) * (1 - .3 * Math.abs(i - 2) / 2);
      const dd = `M${f1(sx)},${f1(sy)} Q${f1((sx + ex) / 2 - 20 + i * 6)},${f1((sy + ey) / 2 + 30 + 60 * st)} ${f1(ex)},${f1(ey)}`;
      strOut[i].setAttribute('d', dd); strOut[i].setAttribute('stroke-width', f1(thin + 5)); strOut[i].setAttribute('opacity', k > 0 ? 1 : 0);
      s.setAttribute('d', dd); s.setAttribute('stroke-width', f1(thin)); s.setAttribute('opacity', k > 0 ? 1 : 0);
      strHi[i].setAttribute('d', dd); strHi[i].setAttribute('opacity', k > 0 ? .7 : 0);
    });
    { const k = p(lt, 1.05, 1.2), st = clamp((TY + 70 - gy) / 220), lx = gx - 50, rx2 = gx + 50, sy = gy + 12, ly = TY + 72;
      web.setAttribute('d', `M${f1(lx)},${f1(sy)} L${f1(rx2)},${f1(sy)} Q${f1(rx2 - 30 * st)},${f1((sy + ly) / 2)} ${f1(CX + 90)},${f1(ly)} L${f1(CX - 90)},${f1(ly)} Q${f1(lx + 30 * st)},${f1((sy + ly) / 2)} ${f1(lx)},${f1(sy)} Z`);
      web.setAttribute('opacity', k > 0 ? f1(.92) : 0); }
    const xk = eBack(p(lt, 1.45, .35));
    q('.x').setAttribute('transform', `translate(905,1600) scale(${f1(Math.max(xk, .001))})`); q('.x').setAttribute('opacity', xk > 0 ? 1 : 0);
  };
};

// ---- C · CASCADA: montículo alto de puré sobre una pizarra, plano lateral bajo; un bloque de mantequilla en la cima
//      se funde y baja en regueros por delante, y caen tres dados más que se hunden; la cámara se abre y sube ----
ILL.cascada = (box, o) => {
  const id = ++uid, CX = 540, BASE = 1500;
  box.innerHTML = GFULL(`
  <ellipse cx="${CX}" cy="${BASE + 60}" rx="420" ry="56" fill="rgba(0,0,0,.45)" style="filter:blur(14px)"/>
  <ellipse cx="${CX}" cy="${BASE + 24}" rx="430" ry="112" fill="#1d2326"/>
  <ellipse cx="${CX}" cy="${BASE + 10}" rx="430" ry="112" fill="url(#sl${id})"/>
  <ellipse cx="${CX}" cy="${BASE + 10}" rx="430" ry="112" fill="none" stroke="#5b666c" stroke-width="4" opacity=".6"/>
  <ellipse cx="${CX}" cy="${BASE + 18}" rx="390" ry="70" fill="rgba(0,0,0,.35)" style="filter:blur(6px)"/>
  <g class="pure"></g>
  <g class="cb"></g>
  <g class="dice"></g>
  <g class="rings" fill="none" stroke="#fff6c8" stroke-width="5"></g>
  <g class="steam" fill="none" stroke="#fff" stroke-linecap="round"></g>`,
    pureDefs(id) + `<radialGradient id="sl${id}" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#4a555b"/><stop offset="1" stop-color="#2a3236"/></radialGradient>`);
  const svg = box.firstChild, q = s => svg.querySelector(s), cam = q('.cam');
  const Dm = domo(q('.pure'), id, CX, BASE, 360, 480, { persp: .28, pool: true, rivers: 4, ridges: 7, rw: 15 });
  const [TX, TY] = Dm.top;
  const cbG = mk('g', {}, q('.cb')); cube(cbG, 120);
  const dice = [0, 1, 2].map(i => { const g = mk('g', {}, q('.dice')); cube(g, 62); return { g, t0: .25 + i * .5, x: TX + [-70, 60, -10][i] }; });
  const rings = dice.map(() => mk('ellipse', {}, q('.rings')));
  const steam = [...Array(3)].map(() => mk('path', {}, q('.steam')));
  return (lt, Dur, t) => {
    const k = eInOut(p(lt, 0, 2.8));
    gCam(cam, CX, 1250, lerp(1.08, 1.0, k), lerp(1.5, -1, k), lerp(-10, 10, k), lerp(60, 0, k));
    const melt = .25 + .75 * eOut(p(lt, 0, 2.6));
    Dm.upd(t, { rot: .2 + lt * .18, melt });
    const cs = 1 - .7 * eInOut(p(lt, 0, 2.8));
    cbG.setAttribute('transform', `translate(${f1(TX + 6)},${f1(TY - 20 + (1 - cs) * 30)}) rotate(${f1(-6 + lt * 2)}) scale(${f1(cs)},${f1(cs * lerp(1, .7, 1 - cs))})`);
    dice.forEach((d, i) => {
      const fall = p(lt, d.t0, .38), sink = p(lt, d.t0 + .38, .55);
      const y = lerp(760, TY + 40 + (i - 1) * 10, fall * fall), s = Math.max(.001, 1 - sink);
      d.g.setAttribute('transform', `translate(${f1(d.x)},${f1(y)}) rotate(${f1(20 - i * 15 + fall * 40)}) scale(${f1(s)})`);
      d.g.setAttribute('opacity', fall > 0 && sink < 1 ? 1 : 0);
      const r = rings[i], rk = p(lt, d.t0 + .36, .6);
      r.setAttribute('cx', f1(d.x)); r.setAttribute('cy', f1(TY + 50 + (i - 1) * 10)); r.setAttribute('rx', f1(20 + 70 * rk)); r.setAttribute('ry', f1((20 + 70 * rk) * .3));
      r.setAttribute('opacity', rk > 0 && rk < 1 ? f1(.9 * (1 - rk)) : 0);
    });
    steam.forEach((pp, i) => { pp.setAttribute('d', steamD(TX - 110 + i * 110, TY - 60, i, t * 1.2, 200)); pp.setAttribute('opacity', f1(.25 + .1 * Math.sin(t * 1.5 + i))); pp.setAttribute('stroke-width', 12 + i * 3) });
  };
};

// ---- D · QUENELLE: plato hondo de alta cocina (ala ancha), muy cerca; una quenelle grande y brillante en la cuchara,
//      la segunda cuchara la redondea, la deja en el centro del plato y salen las dos; gotas de mantequilla y cebollino ----
ILL.quenelle = (box, o) => {
  const id = ++uid, CX = 540, PY = 1310;
  box.innerHTML = GFULL(`
  <ellipse cx="${CX}" cy="${PY + 70}" rx="430" ry="74" fill="rgba(0,0,0,.45)" style="filter:blur(16px)"/>
  <ellipse cx="${CX}" cy="${PY + 18}" rx="440" ry="165" fill="#cfc8bb"/>
  <ellipse cx="${CX}" cy="${PY}" rx="440" ry="165" fill="url(#dp${id})"/>
  <ellipse cx="${CX}" cy="${PY + 10}" rx="290" ry="104" fill="#ebe5da"/>
  <ellipse cx="${CX}" cy="${PY + 4}" rx="290" ry="104" fill="none" stroke="#d8d0c2" stroke-width="5"/>
  <ellipse cx="${CX}" cy="${PY}" rx="440" ry="165" fill="none" stroke="#1f3a2e" stroke-width="4" opacity=".45"/>
  <path class="bpool" fill="url(#bp${id})"/><path class="bpoolh" fill="rgba(255,255,255,.55)"/>
  <g class="dots"></g>
  <ellipse class="qsh" fill="rgba(90,70,30,.25)" style="filter:blur(6px)"/>
  <g class="spB"></g>
  <g class="spA"></g>
  <g class="q"></g>`,
    pureDefs(id) + `<radialGradient id="dp${id}" cx=".45" cy=".4" r=".65"><stop offset="0" stop-color="#ffffff"/><stop offset=".8" stop-color="#f3efe8"/><stop offset="1" stop-color="#ddd5c8"/></radialGradient>
    <radialGradient id="bp${id}" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#fbe9a4"/><stop offset="1" stop-color="#ecc75a"/></radialGradient>
    <radialGradient id="qg${id}" cx=".35" cy=".25" r=".9"><stop offset="0" stop-color="#fffdf2"/><stop offset=".5" stop-color="#f9ebbd"/><stop offset="1" stop-color="#dcbb66"/></radialGradient>`);
  const svg = box.firstChild, q = s => svg.querySelector(s), cam = q('.cam');
  const spA = cucharaG(q('.spA'), 1.25), spB = cucharaG(q('.spB'), 1.05);
  // quenelle (huevo de tres caras): origen en su centro
  const Q = q('.q');
  // quenelle de tres caras: silueta de balón y dos aristas que se juntan en las puntas
  const QS = 'M-250,14 C-236,-80 -110,-128 10,-128 C150,-128 244,-74 254,4 C236,80 130,104 0,104 C-130,104 -236,86 -250,14 Z';
  mk('path', { d: QS, fill: `url(#qg${id})`, stroke: '#cfae5c', 'stroke-width': 3 }, Q);
  mk('path', { d: 'M-250,14 C-130,-92 120,-100 254,4 C120,30 -120,34 -250,14 Z', fill: '#fff8de', opacity: .75 }, Q);
  mk('path', { d: 'M-250,14 C-120,34 120,30 254,4 C230,76 130,100 0,100 C-130,100 -230,84 -250,14 Z', fill: '#d9b865', opacity: .45 }, Q);
  mk('path', { d: 'M-246,12 C-130,-90 120,-98 250,4', fill: 'none', stroke: '#ffffff', 'stroke-width': 6, 'stroke-linecap': 'round' }, Q);
  mk('path', { d: 'M-246,14 C-120,36 120,32 250,4', fill: 'none', stroke: '#fffdf2', 'stroke-width': 4, 'stroke-linecap': 'round', opacity: .9 }, Q);
  mk('path', { d: 'M-246,20 C-120,42 120,38 250,10', fill: 'none', stroke: '#c9a352', 'stroke-width': 5, 'stroke-linecap': 'round', opacity: .35 }, Q);
  [[-120, -60, 20], [-10, -70, -30], [90, -52, 60], [40, -40, 10]].forEach(([x, y, r]) => mk('rect', { x: x - 10, y: y - 4, width: 20, height: 8, rx: 3, fill: '#4c8a3a', transform: `rotate(${r} ${x} ${y})` }, Q));
  const gl = mk('ellipse', { cx: -70, cy: -66, rx: 80, ry: 13, fill: '#fff', transform: 'rotate(-8 -70 -66)' }, Q);
  const gl2 = mk('ellipse', { cx: 130, cy: 40, rx: 46, ry: 9, fill: '#fff', opacity: .5 }, Q);
  seed = 21;
  const dots = [...Array(9)].map((_, i) => { const a = (i / 9) * 6.28 + .3, r = .78 + rnd() * .1;
    return { e: mk('ellipse', { cx: CX + Math.cos(a) * 290 * r, cy: PY + 8 + Math.sin(a) * 104 * r, rx: 0, ry: 0, fill: '#f2c53d', stroke: '#d79f1d', 'stroke-width': 2 }, q('.dots')), r: 9 + (i % 3) * 4, d: i * .08 }; });
  const chives = [...Array(7)].map((_, i) => { const a = (i / 7) * 6.28 + 1, x = CX + Math.cos(a) * 250, y = PY + 8 + Math.sin(a) * 82;
    return mk('rect', { x: -9, y: -4, width: 18, height: 8, rx: 3, fill: '#4c8a3a', transform: `translate(${f1(x)},${f1(y)}) rotate(${i * 50})`, opacity: 0 }, q('.dots')); });
  return (lt, Dur, t) => {
    const k = p(lt, 0, 2.8);
    gCam(cam, CX, 1280, lerp(1.0, 1.14, eInOut(k)), lerp(-1.5, 1.2, k), 0, lerp(0, -30, eInOut(k)));
    // la cuchara A baja con la quenelle y la deja en el plato (0,35–1,05 s); la B la redondea antes (0–0,6 s)
    // la cuchara baja la quenelle al plato (0,1–0,55 s) y sale por la derecha (0,45–1,1 s); la mantequilla se extiende
    const dn = eInOut(p(lt, .1, .45)), ex = eInOut(p(lt, .45, .65)), qx = CX + 20 * (1 - dn), qy = PY - 44 - 90 * (1 - dn);
    const sq = 1 + .07 * Math.sin(p(lt, .55, .45) * Math.PI);
    Q.setAttribute('transform', `translate(${f1(qx)},${f1(qy)}) rotate(${f1(-4 - 4 * (1 - dn))}) scale(${(1.12 * Math.sqrt(sq)).toFixed(3)},${(1.12 / sq).toFixed(3)})`);
    gl.setAttribute('opacity', f1(.55 + .3 * Math.sin(t * 2.4))); gl2.setAttribute('opacity', f1(.3 + .25 * Math.sin(t * 2 + 1)));
    const sh = q('.qsh'); sh.setAttribute('cx', CX); sh.setAttribute('cy', PY + 40); sh.setAttribute('rx', f1(lerp(170, 250, dn))); sh.setAttribute('ry', f1(lerp(34, 54, dn))); sh.setAttribute('opacity', f1(dn));
    spA.setAttribute('transform', `translate(${f1(lerp(qx + 30, 700, ex))},${f1(lerp(qy + 84, 1120, ex))}) rotate(${f1(lerp(-8, -22, ex))})`);
    spA.setAttribute('opacity', f1(1 - p(lt, .6, .35)));
    spB.setAttribute('opacity', 0);
    const bk = eOut(p(lt, .5, 1.5)), br = lerp(170, 300, bk);
    q('.bpool').setAttribute('d', blob(CX, PY + 14, br, br * .33, t, .05)); q('.bpool').setAttribute('opacity', f1(.9 * clamp(bk * 3)));
    q('.bpoolh').setAttribute('d', blob(CX - br * .5, PY + 6 - br * .06, br * .22, br * .045, t, .1, 18, 2)); q('.bpoolh').setAttribute('opacity', f1(clamp(bk * 3)));
    dots.forEach(d => { const kk = eBack(p(lt, 1.2 + d.d, .3)); d.e.setAttribute('rx', f1(d.r * kk)); d.e.setAttribute('ry', f1(d.r * .55 * kk)); });
    chives.forEach((c, i) => { const k = p(lt, 1.15 + i * .07, .35); c.setAttribute('opacity', f1(clamp(k * 4))); c.style.transform = `translateY(${f1(-120 * (1 - eOut(k)))}px)`; });
  };
};

// ---- escena 2 (común a las cuatro, neutra): los cuatro ingredientes aparecen al nombrarlos ----
ILL.cuatro = (box, o) => {
  const id = ++uid, Y = 1240;
  box.innerHTML = `<svg viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:visible"><defs>
    <radialGradient id="pt${id}" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#f0cf86"/><stop offset="1" stop-color="#b98638"/></radialGradient>
    <linearGradient id="mb${id}" x1="0" x2="1"><stop offset="0" stop-color="#dcdfe2"/><stop offset=".35" stop-color="#ffffff"/><stop offset="1" stop-color="#cfd4d8"/></linearGradient></defs></svg>`;
  const svg = box.firstChild;
  const sc = R.scenes.find(s => s.illus === o);
  const wd = sc && sc.words && sc.words.length >= 5 ? [0, 1, 2, 4].map(i => sc.words[i].start - sc.start - .05) : [.1, .55, 1.05, 1.45];
  const items = [205, 430, 660, 880].map(x => { const g = mk('g', {}, svg); mk('ellipse', { cx: 0, cy: 20, rx: 100, ry: 22, fill: 'rgba(0,0,0,.3)', style: 'filter:blur(8px)' }, g); return { g, x }; });
  // patatas
  [[-50, -10, 62, 46, 12], [48, -4, 58, 44, -10], [0, -62, 60, 45, 4]].forEach(([x, y, rx, ry, r]) => {
    mk('ellipse', { cx: x, cy: y, rx, ry, fill: `url(#pt${id})`, stroke: '#8a5d22', 'stroke-width': 3, transform: `rotate(${r} ${x} ${y})` }, items[0].g);
    mk('circle', { cx: x - 14, cy: y - 8, r: 3.5, fill: '#7a5020' }, items[0].g); mk('circle', { cx: x + 18, cy: y + 10, r: 3, fill: '#7a5020' }, items[0].g); });
  // mantequilla
  const bt = mk('g', { transform: 'translate(-10,-40)' }, items[1].g); cube(bt, 150);
  // leche
  const m = items[2].g;
  mk('path', { d: 'M-48,10 L-48,-120 Q-48,-150 -24,-168 L-24,-200 L24,-200 L24,-168 Q48,-150 48,-120 L48,10 Q48,22 36,22 L-36,22 Q-48,22 -48,10 Z', fill: `url(#mb${id})`, stroke: '#a9b1b8', 'stroke-width': 3 }, m);
  mk('rect', { x: -28, y: -222, width: 56, height: 26, rx: 6, fill: '#3b78c2' }, m);
  mk('rect', { x: -30, y: -40, width: 14, height: 54, rx: 7, fill: '#fff', opacity: .8 }, m);
  // sal
  const s = items[3].g;
  mk('ellipse', { cx: 0, cy: -40, rx: 70, ry: 26, fill: '#fbfbf7' }, s);
  seed = 5; for (let i = 0; i < 16; i++) mk('rect', { x: -50 + rnd() * 100, y: -62 + rnd() * 26, width: 9, height: 9, fill: '#ffffff', stroke: '#d9dde0', 'stroke-width': 1.5, transform: `rotate(${rnd() * 90})` }, s);
  mk('path', { d: 'M-80,-40 Q-74,16 0,18 Q74,16 80,-40 Z', fill: '#2f3b45' }, s);
  mk('ellipse', { cx: 0, cy: -40, rx: 80, ry: 22, fill: 'none', stroke: '#4c5b66', 'stroke-width': 6 }, s);
  return (lt, D, t) => {
    svg.style.opacity = clamp(p(lt, 0, .2));
    items.forEach((it, i) => { const k = eBack(p(lt, wd[i], .35)); it.g.setAttribute('transform', `translate(${it.x},${Y + (1 - k) * 60 + Math.sin(t * 2 + i) * 4}) scale(${f1(Math.max(.001, k))})`); it.g.setAttribute('opacity', p(lt, wd[i], .12)); });
  };
};

// ---- cierre: en el feed el plato terminado tocaba los bordes laterales (≈2,7 % de la banda a 40,5 s); aquí se reduce al 88 % ----
const _platoFeed = ILL.plato;
ILL.plato = (box, o) => {
  const f = _platoFeed(box, o);
  if (o.mode === 'done') { const s = box.firstChild; s.style.transformOrigin = '540px 1210px'; s.style.transform = 'scale(.88)'; }
  return f;
};
