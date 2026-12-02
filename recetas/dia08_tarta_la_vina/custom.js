// Día 8 · Tarta de queso de La Viña — fondo de papel de horno arrugado e ilustraciones propias.
// Corre dentro de engine.html (helpers: mk, div, pop, p, lerp, eBack, eOut, eInOut, clamp, rnd, hexMix, NS, uid…)

const INK = '#2a170c', ACC = '#c4561b', CREAM = '#fbecc6', PAPER = '#efe0c0';
const jit = (i, s = 0) => { const v = Math.sin(i * 12.9898 + s * 78.233) * 43758.5453; return v - Math.floor(v) };

// ================= fondo: papel de horno arrugado con bordes tostados =================
(() => {
  const deco = document.getElementById('deco');
  const sv = document.createElementNS(NS, 'svg'); sv.id = 'paper8'; sv.setAttribute('viewBox', '0 0 1080 1920'); sv.setAttribute('preserveAspectRatio', 'none');
  sv.innerHTML = `<defs><radialGradient id="vg8" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#3a1d0b" stop-opacity="0"/><stop offset=".86" stop-color="#7a4318" stop-opacity=".28"/><stop offset="1" stop-color="#3a1a08" stop-opacity=".7"/></radialGradient></defs><g class="fac"></g><g class="cr"></g><rect width="1080" height="1920" fill="url(#vg8)"/>`;
  deco.appendChild(sv);
  // facetas: rejilla deformada de triángulos con distinta luz
  const cols = 7, rows = 12, P = [];
  for (let r = 0; r <= rows; r++) for (let c = 0; c <= cols; c++) {
    const edge = r === 0 || c === 0 || r === rows || c === cols;
    P.push([c * 1080 / cols + (edge ? 0 : (jit(r * 31 + c) - .5) * 120), r * 1920 / rows + (edge ? 0 : (jit(r * 17 + c * 5) - .5) * 120)]);
  }
  const fac = sv.querySelector('.fac'), cr = sv.querySelector('.cr'), at = (r, c) => P[r * (cols + 1) + c];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const a = at(r, c), b = at(r, c + 1), d = at(r + 1, c), e = at(r + 1, c + 1);
    [[a, b, e], [a, e, d]].forEach((tri, k) => {
      const l = jit(r * 13 + c * 7 + k * 3);
      mk('polygon', { points: tri.map(q => q.join(',')).join(' '), fill: l > .5 ? '#fff8e6' : '#b98d55', opacity: (Math.abs(l - .5) * .34).toFixed(3) }, fac);
    });
    mk('line', { x1: a[0], y1: a[1], x2: e[0], y2: e[1], stroke: '#fffaf0', 'stroke-width': 2, opacity: .35 }, cr);
  }
})();
// migas tostadas y cristales de azúcar que flotan
const crumbs = [...Array(22)].map((_, i) => {
  const s = 5 + rnd() * 9, sugar = i % 3 === 0;
  return { d: div('a', null, `width:${s}px;height:${s * (sugar ? 1 : .7)}px;border-radius:${sugar ? 2 : 50}%;background:${sugar ? '#fffdf5' : '#8a4f22'};opacity:${sugar ? .8 : .35}`, document.getElementById('deco')), x: rnd() * 1080, y: rnd() * 1920, v: 10 + rnd() * 22, ph: rnd() * 6.28 };
});
window.ON_RENDER = t => {
  crumbs.forEach(c => { const y = ((c.y - t * c.v) % 1960 + 1960) % 1960 - 20; c.d.style.transform = `translate(${c.x + Math.sin(t * .6 + c.ph) * 14}px,${y}px) rotate(${t * 20 + c.ph * 40}deg)` });
};

// ================= helpers de dibujo =================
function fullSVG(box, defs = '') {
  const sv = document.createElementNS(NS, 'svg'); sv.setAttribute('viewBox', '0 0 1080 1920'); sv.setAttribute('class', 'a');
  sv.style.cssText = 'left:0;top:0;width:1080px;height:1920px;overflow:visible'; sv.innerHTML = `<defs>${defs}</defs>`; box.appendChild(sv); return sv;
}
function gradDefs(id) {
  return `<linearGradient id="pp${id}" x1="0" x2="1"><stop offset="0" stop-color="#cdb487"/><stop offset=".35" stop-color="#f8eed6"/><stop offset=".7" stop-color="#e6d2a9"/><stop offset="1" stop-color="#c4a676"/></linearGradient>
  <linearGradient id="pb${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d7c095"/><stop offset="1" stop-color="#b99a6a"/></linearGradient>
  <linearGradient id="mt${id}" x1="0" x2="1"><stop offset="0" stop-color="#6d737a"/><stop offset=".3" stop-color="#e9edf0"/><stop offset=".55" stop-color="#a3aab1"/><stop offset=".8" stop-color="#dde1e5"/><stop offset="1" stop-color="#70777e"/></linearGradient>
  <linearGradient id="fc${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dcae66"/><stop offset=".18" stop-color="#f3d79c"/><stop offset=".55" stop-color="#fff2cf"/><stop offset="1" stop-color="#f6dca2"/></linearGradient>`;
}
// borde dentado de papel a lo largo de un arco de elipse (a0→a1)
function jag(x, y, R, ry, a0, a1, rise, seed, n = 16) {
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const a = a0 + (a1 - a0) * i / n, up = rise * (.45 + .75 * jit(i, seed)) * (i % 2 ? 1 : .55);
    pts.push([x + Math.cos(a) * R, y + Math.sin(a) * ry - up]);
  }
  return pts;
}
const pstr = pts => pts.map(q => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join(' L');

// Tarta vista de 3/4 dentro de su papel. o: {x, y (base), R, H, burn, sink, wob, rise, seed, paperBurn}
function cakeDraw(g, id, o) {
  g.innerHTML = '';
  const { x, y, R, H } = o, ry = R * .27, burn = o.burn ?? 1, sink = o.sink ?? 0, wob = o.wob ?? 0, rise = o.rise ?? R * .26, seed = o.seed ?? 1;
  const topY = y - H, PR = R + 7;
  mk('ellipse', { cx: x, cy: y + ry * .55, rx: R * 1.15, ry: ry * .75, fill: 'rgba(42,23,12,.25)' }, g);
  // papel por detrás
  const back = jag(x, topY, PR, ry, Math.PI, 2 * Math.PI, rise, seed);
  mk('path', { d: `M${x - PR},${topY + 4} L${pstr(back)} L${x + PR},${topY + 4} Z`, fill: `url(#pb${id})`, stroke: hexMix('#b39062', '#4a250c', o.paperBurn ?? burn), 'stroke-width': 5, 'stroke-linejoin': 'round' }, g);
  // superficie
  const eK = clamp(burn * 1.35), cK = burn;
  const tg = mk('radialGradient', { id: `tp${id}_${seed}`, cx: .45, cy: .45, r: .6 }, g);
  mk('stop', { offset: 0, 'stop-color': hexMix('#f6e3b4', '#4b2511', cK) }, tg);
  mk('stop', { offset: .7, 'stop-color': hexMix('#eed39a', '#2f170a', eK) }, tg);
  mk('stop', { offset: 1, 'stop-color': hexMix('#e2bd76', '#1a0c05', eK) }, tg);
  mk('ellipse', { cx: x, cy: topY, rx: R, ry, fill: `url(#tp${id}_${seed})` }, g);
  if (sink > 0) mk('ellipse', { cx: x, cy: topY + sink * ry * .28, rx: R * .62, ry: ry * .58, fill: 'rgba(10,4,1,.28)' }, g);
  for (let i = 0; i < 18; i++) {   // ampollas caramelizadas
    const a = jit(i, seed + 3) * 6.28, r = Math.sqrt(jit(i, seed + 4)) * .85;
    mk('ellipse', { cx: x + Math.cos(a) * r * R, cy: topY + Math.sin(a) * r * ry + sink * ry * .2 * (1 - r), rx: 8 + jit(i, 9) * 16, ry: 3 + jit(i, 8) * 5, fill: i % 3 ? hexMix('#e9c98d', '#0f0603', burn) : hexMix('#fff1cc', '#6b3a16', burn), opacity: .55 * (.3 + burn) }, g);
  }
  if (wob > 0) for (let k = 0; k < 3; k++) {  // ondas del centro que tiembla
    const s = (.18 + k * .14) * (1 + .08 * Math.sin(o.t * 22 - k * 1.3) * wob);
    mk('ellipse', { cx: x, cy: topY + 4, rx: R * s, ry: ry * s, fill: 'none', stroke: '#ffcf8a', 'stroke-width': 3.5, opacity: wob * (.6 - k * .15) }, g);
  }
  // papel por delante (lateral) con borde dentado
  const front = jag(x, topY, PR, ry, 0, Math.PI, rise * .3, seed + 7);
  mk('path', { d: `M${x + PR},${topY} L${x + PR},${y} A${PR},${ry} 0 0 1 ${x - PR},${y} L${x - PR},${topY} L${pstr(front.slice().reverse())} Z`, fill: `url(#pp${id})`, stroke: hexMix('#b39062', '#4a250c', (o.paperBurn ?? burn) * .8), 'stroke-width': 4, 'stroke-linejoin': 'round' }, g);
  for (let i = 0; i < 9; i++) {   // pliegues
    const fx = x - PR + (i + .5 + (jit(i, seed) - .5) * .6) * 2 * PR / 9, cy0 = topY + ry * Math.sqrt(Math.max(0, 1 - ((fx - x) / PR) ** 2));
    mk('path', { d: `M${fx},${cy0 + 6} q${(jit(i, 2) - .5) * 30},${H * .45} ${(jit(i, 5) - .5) * 20},${H * .9}`, fill: 'none', stroke: i % 2 ? 'rgba(255,255,255,.55)' : 'rgba(120,80,40,.28)', 'stroke-width': 3 }, g);
  }
}

// Porción en su plato con el interior cremoso que se derrama. o: {x, y (centro plato), s, ooze, t}
function sliceDraw(g, id, o) {
  g.innerHTML = '';
  const s = o.s ?? 1, X = v => o.x + v * s, Y = v => o.y + v * s, oz = o.ooze ?? 1, t = o.t || 0;
  mk('ellipse', { cx: X(0), cy: Y(14), rx: 230 * s, ry: 66 * s, fill: 'rgba(42,23,12,.22)' }, g);
  mk('ellipse', { cx: X(0), cy: Y(0), rx: 225 * s, ry: 64 * s, fill: '#fffaf0', stroke: '#d9c8a5', 'stroke-width': 4 }, g);
  mk('ellipse', { cx: X(0), cy: Y(-2), rx: 165 * s, ry: 44 * s, fill: '#f3e8d2' }, g);
  const b = -16;
  // charco cremoso
  mk('ellipse', { cx: X(-20), cy: Y(b + 12), rx: (40 + 70 * oz + Math.sin(t * 2) * 3) * s, ry: (10 + 12 * oz) * s, fill: '#f9e2a6', stroke: '#e9c57c', 'stroke-width': 2 }, g);
  // parte superior quemada que se aleja (cuña)
  mk('path', { d: `M${X(-150)},${Y(b - 140)} L${X(110)},${Y(b - 152)} L${X(150)},${Y(b - 170)} L${X(-112)},${Y(b - 186)} Z`, fill: '#24110a', stroke: '#140803', 'stroke-width': 3 }, g);
  // cara del corte
  mk('path', { d: `M${X(-150)},${Y(b)} L${X(110)},${Y(b)} L${X(110)},${Y(b - 152)} L${X(-150)},${Y(b - 140)} Z`, fill: `url(#fc${id})` }, g);
  mk('path', { d: `M${X(-150)},${Y(b - 140)} L${X(110)},${Y(b - 152)} L${X(110)},${Y(b - 138)} Q${X(-20)},${Y(b - 120)} ${X(-150)},${Y(b - 126)} Z`, fill: '#2b1408' }, g);
  mk('rect', { x: X(-150), y: Y(b - 140), width: 16 * s, height: 140 * s, fill: '#8a4f22' }, g);
  mk('rect', { x: X(-150), y: Y(b - 6), width: 260 * s, height: 6 * s, fill: '#c98b45' }, g);
  // brillo y bulto que se derrama
  mk('ellipse', { cx: X(-25), cy: Y(b - 55), rx: 70 * s, ry: 26 * s, fill: 'rgba(255,255,255,.35)' }, g);
  mk('path', { d: `M${X(-95)},${Y(b - 40)} Q${X(-110)},${Y(b + 6)} ${X(-70 - 20 * oz)},${Y(b + 14)} Q${X(-20)},${Y(b + 24 + 6 * oz + Math.sin(t * 2.4) * 2)} ${X(45 + 15 * oz)},${Y(b + 12)} Q${X(70)},${Y(b - 2)} ${X(60)},${Y(b - 40)} Z`, fill: '#fae6ae', opacity: .92 }, g);
  mk('ellipse', { cx: X(-10), cy: Y(b - 10), rx: 38 * s, ry: 9 * s, fill: 'rgba(255,255,255,.5)' }, g);
}
const label = (box, html, style, cls = '') => div('lbl8 ' + cls, html, style + ';opacity:0', box);

// ================= ESCENA PROPIA: origen =================
SCENES.origin = ({ s, add }) => {
  add(`<span class="badge">${s.badge}</span>`, 'c', 'top:250px', { at: .05 });
  add(md(s.title), 'c title', `top:318px;font-size:${s.titleSize || 96}px`, { at: .12, dy: 60 });
  add(md(s.sub), 'c sub', 'top:432px', { at: .3 });
  add(s.note, 'c note', 'top:1190px;padding:0 90px', { at: .5, dy: 30 });
};

// ================= ILL: la tarta (gancho y cierre) =================
ILL.cake = (box, o) => {
  const id = ++uid, sv = fullSVG(box, gradDefs(id)), sm = !!o.small, T = o.top || 690;
  const cg = mk('g', {}, sv), sg = mk('g', {}, sv);
  const C = sm ? { x: 620, y: T + 250, R: 165, H: 108 } : { x: 650, y: T + 560, R: 272, H: 185 };
  const S = sm ? { x: 380, y: T + 300, s: .62 } : { x: 330, y: T + 650, s: 1 };
  const l1 = !sm && label(box, 'quemada<br>por fuera ↙', `left:${C.x + 150}px;top:${T + 120}px;text-align:right`, 'hot');
  const l2 = !sm && label(box, 'cremosa<br>por dentro ↓', `left:70px;top:${T + 330}px`);
  return (lt, D, t) => {
    const k = o.instant ? 1 : eBack(p(lt, .1, .7));
    sv.style.opacity = o.instant ? 1 : clamp(p(lt, .1, .3));
    sv.style.transform = o.instant ? `scale(${lerp(1.04, 1, eOut(p(lt, 0, .6)))})` : `translateY(${(1 - k) * 80}px)`;
    sv.style.transformOrigin = '540px 1100px';
    cakeDraw(cg, id, { ...C, burn: 1, seed: 3, wob: .5, t });
    sliceDraw(sg, id, { ...S, ooze: .75 + .25 * Math.sin(t * 1.3), t });
    [l1, l2].forEach(l => { if (l) { l.style.opacity = 1; l.style.transform = `rotate(-4deg) translateY(${Math.sin(t * 2) * 4}px)` } });
  };
};

// ================= ILL: barra de pintxos (origen) =================
ILL.bar = (box, o) => {
  const id = ++uid, sv = fullSVG(box, gradDefs(id));
  sv.insertAdjacentHTML('beforeend', `
   <g class="sign"><line x1="380" y1="520" x2="400" y2="600" stroke="${INK}" stroke-width="5"/><line x1="700" y1="520" x2="680" y2="600" stroke="${INK}" stroke-width="5"/>
   <rect x="300" y="590" width="480" height="200" rx="18" fill="#2b2a24" stroke="#8a5a2b" stroke-width="12"/>
   <text x="540" y="672" text-anchor="middle" font-family="Caveat" font-weight="700" font-size="70" fill="#fdf6e6">Donostia</text>
   <text x="540" y="745" text-anchor="middle" font-family="Caveat" font-weight="700" font-size="50" fill="#f0a23b">pintxos · tarta de queso</text></g>
   <rect x="70" y="962" width="940" height="30" rx="8" fill="#4a2a14"/><rect x="95" y="990" width="890" height="150" fill="#7a4a26"/>
   <g stroke="#5e3519" stroke-width="4">${[...Array(8)].map((_, i) => `<line x1="${150 + i * 110}" y1="995" x2="${150 + i * 110}" y2="1135"/>`).join('')}</g>`);
  const cakes = [250, 540, 830].map((x, i) => ({ g: mk('g', {}, sv), x, i }));
  const sign = sv.querySelector('.sign');
  return (lt, D, t) => {
    sv.style.opacity = clamp(p(lt, 0, .3));
    sign.setAttribute('transform', `rotate(${Math.sin(t * 1.4) * 1.5} 540 520)`);
    cakes.forEach(c => {
      const k = eBack(p(lt, .25 + c.i * .2, .5));
      cakeDraw(c.g, id, { x: c.x, y: 962 - 10, R: 118, H: 78, burn: 1, seed: 11 + c.i });
      c.g.setAttribute('opacity', clamp(k * 1.5)); c.g.setAttribute('transform', `translate(0,${(1 - k) * 60})`);
    });
  };
};

// ================= ILL: molde con papel mojado y arrugado =================
ILL.mold = (box, o) => {
  const id = ++uid, sv = fullSVG(box, gradDefs(id)), x = 540, y = 1270, R = 270, H = 165, ry = R * .27, topY = y - H;
  const back = mk('g', {}, sv), ring = mk('g', {}, sv), front = mk('g', {}, sv), sheet = mk('g', {}, sv), dropsG = mk('g', {}, sv);
  // aro del molde desmontable
  mk('ellipse', { cx: x, cy: y + 16, rx: R + 40, ry: ry + 14, fill: 'rgba(42,23,12,.25)' }, ring);
  mk('ellipse', { cx: x, cy: topY, rx: R, ry, fill: '#5b6168' }, ring);
  const floor = mk('ellipse', { cx: x, cy: y - 10, rx: R - 10, ry: ry - 6, fill: '#e9dcbc', opacity: 0 }, ring);
  const wall = mk('path', { d: `M${x - R},${topY} L${x - R},${y} A${R},${ry} 0 0 0 ${x + R},${y} L${x + R},${topY} A${R},${ry} 0 0 1 ${x - R},${topY} Z`, fill: `url(#mt${id})` }, sv);
  mk('rect', { x: x + R - 18, y: topY + 40, width: 46, height: 26, rx: 8, fill: '#3e444a' }, sv);
  mk('path', { d: `M${x - R},${topY} A${R},${ry} 0 0 0 ${x + R},${topY}`, fill: 'none', stroke: '#f4f6f8', 'stroke-width': 6 }, sv);
  sv.appendChild(front); sv.appendChild(sheet); sv.appendChild(dropsG);
  const drops = [...Array(16)].map((_, i) => ({ c: mk('ellipse', { rx: 7, ry: 11, fill: '#7cc3e8', opacity: 0 }, dropsG), x: 300 + jit(i, 2) * 480, d: jit(i, 5) }));
  const l1 = label(box, 'que sobresalga ↑', 'left:640px;top:860px', 'hot');
  const N = 24;
  return (lt, D, t) => {
    sv.style.opacity = clamp(p(lt, 0, .3));
    const kc = eInOut(p(lt, D * .28, D * .2)), kd = eInOut(p(lt, D * .5, D * .22)), kl = eOut(p(lt, D * .6, D * .25));
    // hoja: plana -> bola arrugada -> cae al molde
    const cx = x, cy = lerp(lerp(860, 850, kc), topY - 10, kd), r0 = 230 * lerp(1, .38, kc);
    let pts = [];
    for (let i = 0; i < N; i++) {
      const a = i / N * 6.28 + .2, sq = 1 / Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a)));
      const rr = r0 * lerp(sq, 1 + (jit(i, 4) - .5) * .55, kc);
      pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * lerp(.42, .9, kc)]);
    }
    sheet.innerHTML = '';
    if (kd < 1) {
      mk('path', { d: 'M' + pstr(pts) + ' Z', fill: hexMix('#f7ecd2', '#e8d6ad', kc), stroke: '#b9996a', 'stroke-width': 4, 'stroke-linejoin': 'round' }, sheet);
      for (let i = 0; i < 7; i++) { const a = pts[(i * 5) % N], b = pts[(i * 5 + 11) % N]; mk('line', { x1: lerp(a[0], cx, .3), y1: lerp(a[1], cy, .3), x2: lerp(b[0], cx, .35), y2: lerp(b[1], cy, .35), stroke: 'rgba(140,100,55,.4)', 'stroke-width': 3, opacity: kc }, sheet) }
      mk('ellipse', { cx: cx - 60, cy: cy - 20, rx: 90 * (1 - kc * .6), ry: 18, fill: 'rgba(255,255,255,.55)', opacity: clamp(p(lt, D * .15, .4)) * (1 - kc) }, sheet);
      sheet.setAttribute('opacity', 1 - clamp(p(lt, D * .62, .3)));
    } else sheet.setAttribute('opacity', 0);
    drops.forEach(dd => { const a0 = D * .04 + dd.d * D * .18, k = p(lt, a0, .45); dd.c.setAttribute('opacity', k > 0 && k < 1 ? .9 : 0); dd.c.setAttribute('cx', dd.x); dd.c.setAttribute('cy', lerp(600, 830 + (dd.x % 40), k * k)) });
    // forro dentro del molde
    back.innerHTML = ''; front.innerHTML = '';
    if (kl > 0) {
      floor.setAttribute('opacity', kl);
      const bk = jag(x, topY, R + 4, ry, Math.PI, 2 * Math.PI, 95 * kl, 21);
      mk('path', { d: `M${x - R - 4},${topY + 4} L${pstr(bk)} L${x + R + 4},${topY + 4} Z`, fill: `url(#pb${id})`, stroke: '#a88456', 'stroke-width': 4 }, back);
      const fr = jag(x, topY, R + 6, ry, 0, Math.PI, 60 * kl, 29);
      mk('path', { d: `M${x + R + 6},${topY + 8} A${R + 6},${ry} 0 0 1 ${x - R - 6},${topY + 8} L${pstr(fr.slice().reverse())} Z`, fill: `url(#pp${id})`, stroke: '#a88456', 'stroke-width': 4, 'stroke-linejoin': 'round' }, front);
    } else floor.setAttribute('opacity', 0);
    ring.insertBefore(back, floor.nextSibling);
    l1.style.opacity = clamp(p(lt, D * .75, .4)); l1.style.transform = `rotate(-5deg) translateY(${Math.sin(t * 2.5) * 5}px)`;
  };
};

// ================= ILL: bol de mezcla =================
ILL.mix = (box, o) => {
  const id = ++uid, sv = fullSVG(box, `<linearGradient id="bw${id}" x1="0" x2="1"><stop offset="0" stop-color="#d9cdb8"/><stop offset=".4" stop-color="#fffdf7"/><stop offset="1" stop-color="#cbbda4"/></linearGradient><clipPath id="bc${id}"><ellipse cx="540" cy="950" rx="335" ry="80"/></clipPath>`);
  const eggs = o.stage === 'eggs', x = 540, sy = 950;
  mk('ellipse', { cx: x, cy: 1290, rx: 330, ry: 40, fill: 'rgba(42,23,12,.22)' }, sv);
  mk('ellipse', { cx: x, cy: sy - 8, rx: 365, ry: 92, fill: '#f6efe2', stroke: '#d8ccb5', 'stroke-width': 4 }, sv);
  const surf = mk('ellipse', { cx: x, cy: sy, rx: 335, ry: 80, fill: '#fbf3dc' }, sv);
  const inside = mk('g', { 'clip-path': `url(#bc${id})` }, sv);
  const swirl = mk('path', { fill: 'none', stroke: 'rgba(200,160,90,.45)', 'stroke-width': 9, 'stroke-linecap': 'round' }, inside);
  const lumps = [...Array(14)].map((_, i) => ({ c: mk('ellipse', { rx: 18 + jit(i, 1) * 14, ry: 9 + jit(i, 2) * 6, fill: '#fffaf0', stroke: '#e4d4b0', 'stroke-width': 3 }, inside), x: x - 250 + jit(i, 3) * 500, y: sy - 50 + jit(i, 4) * 100 }));
  const yolks = [...Array(7)].map((_, i) => ({ c: mk('circle', { r: 26, fill: '#f6b928', stroke: '#e39a12', 'stroke-width': 3, opacity: 0 }, inside), x: x - 200 + (i * 67) % 400 + 20, y: sy - 30 + (i * 23) % 60, i }));
  const cream = mk('ellipse', { cx: x + 60, cy: sy, rx: 0, ry: 0, fill: '#fffef9', opacity: .95 }, inside);
  const flourG = mk('g', {}, inside);
  mk('path', { d: `M${x - 365},${sy - 8} A365,92 0 0 0 ${x + 365},${sy - 8} Q${x + 345},${sy + 250} ${x + 150},${sy + 320} L${x - 150},${sy + 320} Q${x - 345},${sy + 250} ${x - 365},${sy - 8} Z`, fill: `url(#bw${id})` }, sv);
  mk('path', { d: `M${x - 365},${sy - 8} A365,92 0 0 0 ${x + 365},${sy - 8}`, fill: 'none', stroke: '#fff', 'stroke-width': 7 }, sv);
  mk('path', { d: `M${x - 280},${sy + 60} Q${x - 260},${sy + 200} ${x - 160},${sy + 270}`, fill: 'none', stroke: '#fff', 'stroke-width': 16, 'stroke-linecap': 'round', opacity: .7 }, sv);
  // elementos que caen
  const fall = mk('g', {}, sv);
  const blocks = eggs ? [] : [0, 1].map(i => { const g = mk('g', {}, fall); mk('rect', { x: -95, y: -55, width: 190, height: 110, rx: 18, fill: '#fffaf0', stroke: '#dcc9a3', 'stroke-width': 5 }, g); mk('rect', { x: -80, y: -42, width: 90, height: 14, rx: 7, fill: '#fff', opacity: .8 }, g); return { g, i } });
  const sugar = eggs ? [] : [...Array(80)].map((_, i) => ({ c: mk('rect', { width: 7, height: 7, rx: 1.5, fill: '#fff', stroke: '#d8cfc0', 'stroke-width': 1, opacity: 0 }, fall), x: x - 120 + jit(i, 7) * 240, d: jit(i, 8) }));
  const eggEls = eggs ? [...Array(7)].map((_, i) => { const g = mk('g', { opacity: 0 }, fall); mk('ellipse', { cx: 0, cy: 0, rx: 46, ry: 60, fill: '#f3dcc0', stroke: '#c9a27a', 'stroke-width': 4 }, g); mk('ellipse', { cx: -14, cy: -20, rx: 12, ry: 18, fill: '#fff', opacity: .6 }, g); return { g, i } }) : [];
  const stream = eggs ? mk('rect', { x: x + 45, width: 30, rx: 15, fill: '#fffef9', stroke: '#e9e2d0', 'stroke-width': 3, opacity: 0 }, fall) : null;
  const jug = eggs ? div('a emo', '🥛', 'font-size:120px;opacity:0', box) : null;
  const sieve = eggs ? mk('g', { opacity: 0 }, fall) : null;
  if (sieve) { mk('ellipse', { cx: x - 60, cy: 720, rx: 120, ry: 34, fill: 'rgba(255,255,255,.35)', stroke: '#8b9198', 'stroke-width': 8 }, sieve); mk('rect', { x: x + 55, y: 712, width: 170, height: 16, rx: 8, fill: '#8b9198' }, sieve) }
  const flour = eggs ? [...Array(90)].map((_, i) => ({ c: mk('circle', { r: 3 + jit(i, 3) * 3, fill: '#fff', opacity: 0 }, flourG), x: x - 160 + jit(i, 4) * 200, d: jit(i, 6) })) : [];
  const flourS = eggs ? [...Array(40)].map((_, i) => ({ c: mk('circle', { r: 3, fill: '#fff', opacity: 0 }, fall), x: x - 160 + jit(i, 9) * 200, d: jit(i, 10) })) : [];
  const tag = div('tag8', eggs ? '🥚 1/7' : '✓ sin grumos', `left:${eggs ? 800 : 740}px;top:${eggs ? 760 : 820}px;opacity:0`, box);
  return (lt, D, t) => {
    const ent = eBack(p(lt, 0, .6)); sv.style.opacity = clamp(p(lt, 0, .25)); sv.style.transform = `translateY(${(1 - ent) * 80}px)`;
    const mixK = eggs ? 1 : eInOut(p(lt, D * .4, D * .4));
    let d = ''; const rot = t * 1.6;
    for (let a = 0; a < 5 * 6.28; a += .25) { const r = 8 + a * 9; d += (a ? ' L' : 'M') + (x + Math.cos(a + rot) * r).toFixed(1) + ',' + (sy + Math.sin(a + rot) * r * .24).toFixed(1) }
    swirl.setAttribute('d', d); swirl.setAttribute('opacity', eggs ? .8 : mixK);
    // queso + azúcar
    blocks.forEach(b => { const at = D * .06 + b.i * .35, k = p(lt, at, .55), melt = p(lt, at + .5, D * .3);
      b.g.setAttribute('opacity', k > 0 ? 1 - melt : 0); b.g.setAttribute('transform', `translate(${x - 110 + b.i * 220},${lerp(620, sy - 10, k * k)}) rotate(${(b.i ? 1 : -1) * (12 - 12 * k)}) scale(${1 - melt * .4})`) });
    sugar.forEach(s => { const at = D * .22 + s.d * D * .2, k = p(lt, at, .45); s.c.setAttribute('opacity', k > 0 && k < 1 ? 1 : 0); s.c.setAttribute('x', s.x + Math.sin(s.d * 30) * 30 * k); s.c.setAttribute('y', lerp(640, sy - 20 + s.d * 40, k * k)) });
    lumps.forEach((l, i) => { const show = eggs ? 0 : clamp(p(lt, D * .15, .4)) * (1 - clamp(p(lt, D * .45 + i * .08, D * .25)));
      l.c.setAttribute('cx', l.x + Math.cos(t * 1.6 + i) * 10); l.c.setAttribute('cy', l.y); l.c.setAttribute('opacity', show) });
    // huevos de uno en uno
    let n = 0;
    eggEls.forEach(e => { const at = D * .05 + e.i * D * .055, k = p(lt, at, .4); if (k >= 1) n = e.i + 1;
      e.g.setAttribute('opacity', k > 0 && k < 1 ? 1 : 0); e.g.setAttribute('transform', `translate(${yolks[e.i].x},${lerp(600, sy - 30, k * k)}) rotate(${k * 60})`) });
    yolks.forEach(y => { const at = D * .05 + y.i * D * .055 + .4, k = p(lt, at, .2), fade = p(lt, at + .5, D * .3);
      y.c.setAttribute('cx', y.x + Math.sin(t + y.i) * 6); y.c.setAttribute('cy', y.y); y.c.setAttribute('opacity', eggs ? k * (1 - fade * .85) : 0) });
    if (eggs) {
      surf.setAttribute('fill', hexMix('#fbf3dc', '#f8e3a8', clamp(p(lt, D * .1, D * .4))));
      tag.innerHTML = `🥚 ${Math.max(1, n)}/7`; tag.style.opacity = clamp(p(lt, D * .05, .3)) * (1 - clamp(p(lt, D * .46, .3)));
      // nata
      const kc = p(lt, D * .47, D * .22), on = kc > 0 && kc < 1;
      jug.style.opacity = on ? 1 : clamp(p(lt, D * .44, .25)) * (1 - p(lt, D * .69, .25)); jug.style.left = (x + 50) + 'px'; jug.style.top = '470px'; jug.style.transform = `rotate(${-60 * clamp(p(lt, D * .44, .3))}deg)`;
      stream.setAttribute('y', 600); stream.setAttribute('height', on ? sy - 600 : 0); stream.setAttribute('opacity', on ? .95 : 0);
      cream.setAttribute('rx', 170 * eOut(kc)); cream.setAttribute('ry', 40 * eOut(kc)); cream.setAttribute('opacity', .95 * (1 - p(lt, D * .72, D * .2)));
      // harina tamizada
      const ks = clamp(p(lt, D * .7, .3)) * (1 - p(lt, D * .95, .3)); sieve.setAttribute('opacity', ks); sieve.setAttribute('transform', `translate(${Math.sin(t * 18) * 8 * ks},0)`);
      flourS.forEach(f => { const at = D * .72 + f.d * D * .2, k = p(lt, (at + (t * 3 % 1) * 0), .5); f.c.setAttribute('opacity', k > 0 && k < 1 ? .95 : 0); f.c.setAttribute('cx', f.x + 20); f.c.setAttribute('cy', lerp(730, sy - 20, k)) });
      flour.forEach(f => { const at = D * .74 + f.d * D * .2, k = p(lt, at, .3); f.c.setAttribute('cx', f.x + 20); f.c.setAttribute('cy', sy - 40 + f.d * 70); f.c.setAttribute('opacity', k * (1 - p(lt, D * .93, D * .1)) * .9) });
    } else { tag.style.opacity = clamp(p(lt, D * .8, .3)); tag.style.transform = `rotate(-4deg) scale(${lerp(.6, 1, eBack(p(lt, D * .8, .4)))})` }
  };
};

// ================= ILL: horno 200 °C, arriba y abajo, sin ventilador =================
ILL.oven = (box, o) => {
  const id = ++uid, sv = fullSVG(box, gradDefs(id) + `<radialGradient id="ow${id}" cx=".5" cy=".55" r=".7"><stop offset="0" stop-color="#7a3512"/><stop offset="1" stop-color="#2a0f05"/></radialGradient>`);
  sv.insertAdjacentHTML('beforeend', `<rect x="150" y="680" width="780" height="700" rx="46" fill="${INK}"/><rect x="150" y="680" width="780" height="120" rx="46" fill="#3b2416"/>
   <circle cx="250" cy="740" r="38" fill="#f3e6cc"/><line class="nd" x1="250" y1="740" x2="250" y2="710" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
   <text class="dg" x="320" y="758" font-family="Fraunces" font-weight="800" font-size="50" fill="#f3e6cc">0 °C</text>
   <rect x="215" y="845" width="650" height="470" rx="28" fill="url(#ow${id})" stroke="#5a3a26" stroke-width="10"/>
   <path class="h1" d="M260,880 l40,18 l40,-18 l40,18 l40,-18 l40,18 l40,-18 l40,18 l40,-18 l40,18 l40,-18 l40,18 l40,-18 l30,14" fill="none" stroke="#ff7a2e" stroke-width="7" stroke-linejoin="round"/>
   <path class="h2" d="M260,1280 l40,-18 l40,18 l40,-18 l40,18 l40,-18 l40,18 l40,-18 l40,18 l40,-18 l40,18 l40,-18 l40,18 l30,-14" fill="none" stroke="#ff7a2e" stroke-width="7" stroke-linejoin="round"/>`);
  const cg = mk('g', {}, sv);
  sv.insertAdjacentHTML('beforeend', `<path d="M240,870 L420,870 L300,1290 L240,1290 Z" fill="rgba(255,255,255,.07)"/>
   <g class="fan" transform="translate(830,740)"><circle r="40" fill="#f3e6cc"/><g class="bl" fill="${INK}">${[0, 120, 240].map(a => `<ellipse rx="9" ry="24" cy="-16" transform="rotate(${a})"/>`).join('')}</g><line x1="-40" y1="40" x2="40" y2="-40" stroke="${ACC}" stroke-width="10" stroke-linecap="round"/></g>
   <text class="tm" x="690" y="758" text-anchor="end" font-family="Inter" font-weight="800" font-size="44" fill="#f0a23b">0'</text>`);
  const q = s => sv.querySelector(s);
  return (lt, D, t) => {
    const ent = eBack(p(lt, 0, .6)); sv.style.opacity = clamp(p(lt, 0, .25)); sv.style.transform = `translateY(${(1 - ent) * 80}px)`;
    const kT = eInOut(p(lt, .3, D * .3)), kB = eInOut(p(lt, D * .2, D * .7));
    q('.dg').textContent = Math.round(200 * kT) + ' °C'; q('.nd').setAttribute('transform', `rotate(${200 * kT} 250 740)`);
    q('.tm').textContent = Math.round(50 * kB) + "'";
    const glow = .55 + .45 * Math.sin(t * 5); [q('.h1'), q('.h2')].forEach(h => { h.setAttribute('opacity', kT * glow + .15); h.style.filter = `drop-shadow(0 0 ${8 * kT}px #ff7a2e)` });
    cakeDraw(cg, id, { x: 540, y: 1225, R: 205, H: lerp(118, 140, kB), burn: kB, seed: 5, rise: 46, paperBurn: kB * .8 });
  };
};

// ================= ILL: el porqué (corte transversal) =================
ILL.why = (box, o) => {
  const id = ++uid;
  const sv = fullSVG(box, `<radialGradient id="in${id}" cx=".5" cy=".6" r=".6"><stop offset="0" stop-color="#fff4d2"/><stop offset=".55" stop-color="#fbe4a8"/><stop offset="1" stop-color="#e8bf72"/></radialGradient>
    <linearGradient id="cr${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#120702"/><stop offset="1" stop-color="#5a2a0e"/></linearGradient>`);
  const L = 170, Rr = 910, T = 800, B = 1220;
  sv.insertAdjacentHTML('beforeend', `<ellipse cx="540" cy="${B + 30}" rx="420" ry="34" fill="rgba(42,23,12,.22)"/>
   <path d="M${L - 14},${B + 8} L${L - 14},${T - 70} l14,30 l10,-24 l8,20 L${L + 4},${B} Z" fill="#e6d2a9" stroke="#8a5a2b" stroke-width="4"/>
   <path d="M${Rr + 14},${B + 8} L${Rr + 14},${T - 66} l-12,26 l-10,-22 l-8,22 L${Rr - 4},${B} Z" fill="#e6d2a9" stroke="#8a5a2b" stroke-width="4"/>
   <rect x="${L}" y="${T}" width="${Rr - L}" height="${B - T}" fill="url(#in${id})"/>
   <rect x="${L}" y="${T}" width="16" height="${B - T}" fill="#9a5a26"/><rect x="${Rr - 16}" y="${T}" width="16" height="${B - T}" fill="#9a5a26"/><rect x="${L}" y="${B - 12}" width="${Rr - L}" height="12" fill="#b8732f"/>`);
  const crust = mk('path', { fill: `url(#cr${id})` }, sv), shine = mk('ellipse', { cx: 540, cy: 1060, rx: 170, ry: 60, fill: 'rgba(255,255,255,.3)' }, sv);
  const arrows = [...Array(6)].map((_, i) => mk('path', { fill: 'none', stroke: '#e0541c', 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, sv));
  const l1 = label(box, 'horno fuerte', 'left:410px;top:570px;width:260px;text-align:center', 'hot');
  const l2 = label(box, 'costra: azúcar<br>caramelizado ↑', 'left:120px;top:1250px');
  const l3 = div('tag8', 'centro: aún sin cuajar', 'left:355px;top:1000px;opacity:0', box);
  return (lt, D, t) => {
    sv.style.opacity = clamp(p(lt, 0, .3));
    const kc = eInOut(p(lt, D * .15, D * .5)), th = 8 + 34 * kc;
    let d = `M${L},${T} L${Rr},${T} L${Rr},${T + th}`;
    for (let i = 20; i >= 0; i--) { const xx = L + (Rr - L) * i / 20; d += ` L${xx.toFixed(1)},${(T + th + Math.sin(i * 1.7) * 5 * kc).toFixed(1)}` }
    crust.setAttribute('d', d + ' Z');
    arrows.forEach((a, i) => { const ax = 230 + i * 125, ph = (t * .9 + i * .17) % 1, y0 = 640 + ph * 90;
      let dd = `M${ax},${y0}`; for (let k = 1; k <= 6; k++) dd += ` L${ax + Math.sin(k * 1.4 + t * 4) * 9},${y0 + k * 10}`;
      dd += ` M${ax - 14},${y0 + 46} L${ax},${y0 + 62} L${ax + 14},${y0 + 46}`;
      a.setAttribute('d', dd); a.setAttribute('opacity', clamp(p(lt, .2, .4)) * Math.sin(ph * Math.PI)) });
    shine.setAttribute('rx', 170 + Math.sin(t * 3) * 10);
    l1.style.opacity = clamp(p(lt, .3, .4)); l2.style.opacity = clamp(p(lt, D * .45, .4)); pop(l3, lt, D * .62, { scale: .7, dy: 20 });
  };
};

// ================= ILL: el temblor =================
ILL.wobble = (box, o) => {
  const id = ++uid, sv = fullSVG(box, gradDefs(id)), cg = mk('g', {}, sv);
  const l1 = label(box, 'firme ↘', 'left:120px;top:900px'), l2 = label(box, '↙ firme', 'left:800px;top:900px');
  const l3 = label(box, 'tiembla ↓', 'left:450px;top:850px', 'hot');
  const st = div('tag8', '✓ ¡fuera del horno!', 'left:390px;top:700px;opacity:0;background:#c4561b', box);
  return (lt, D, t) => {
    sv.style.opacity = clamp(p(lt, 0, .3));
    const env = clamp(p(lt, D * .18, .3)) * (1 - clamp(p(lt, D * .5, .4)));
    const wob = clamp(p(lt, D * .18, .3)) * (1 - .6 * clamp(p(lt, D * .7, D * .3)));
    const dx = Math.sin(t * 26) * 14 * env;
    cakeDraw(cg, id, { x: 540 + dx, y: 1260, R: 285, H: 175, burn: 1, seed: 8, wob, t });
    [l1, l2].forEach(l => { l.style.opacity = clamp(p(lt, D * .3, .4)) });
    l3.style.opacity = clamp(p(lt, D * .22, .3)); l3.style.transform = `translateX(${Math.sin(t * 26) * 5 * env}px)`;
    pop(st, lt, D * .55, { scale: .5, dy: 20 }); st.style.transform += ' rotate(-4deg)';
  };
};

// ================= ILL: reposo (se hunde) =================
ILL.rest = (box, o) => {
  const id = ++uid, sv = fullSVG(box, gradDefs(id)), cg = mk('g', {}, sv);
  const lb = label(box, 'se hunde un poco ↓', 'left:330px;top:760px', 'hot');
  const c1 = div('a emo', '⏲️', 'left:150px;top:1250px;font-size:100px;opacity:0', box), t1 = label(box, '2 h fuera', 'left:270px;top:1275px');
  const c2 = div('a emo', '❄️', 'left:590px;top:1250px;font-size:100px;opacity:0', box), t2 = label(box, '4 h nevera', 'left:705px;top:1275px');
  return (lt, D, t) => {
    sv.style.opacity = clamp(p(lt, 0, .3));
    const ks = eInOut(p(lt, D * .1, D * .35));
    cakeDraw(cg, id, { x: 540, y: 1150, R: 280, H: lerp(190, 165, ks), burn: 1, seed: 4, sink: ks });
    lb.style.opacity = clamp(p(lt, D * .2, .4));
    pop(c1, lt, D * .45, { scale: .5 }); pop(t1, lt, D * .5); pop(c2, lt, D * .62, { scale: .5 }); pop(t2, lt, D * .67);
  };
};

// ================= ILL: servir =================
ILL.serve = (box, o) => {
  const id = ++uid, sv = fullSVG(box, gradDefs(id)), sg = mk('g', {}, sv);
  const lb = label(box, '30 min fuera = cremosa ✓', 'left:250px;top:1340px', 'hot');
  return (lt, D, t) => {
    const k = eBack(p(lt, .1, .6)); sv.style.opacity = clamp(p(lt, .1, .3)); sv.style.transform = `translateY(${(1 - k) * 80}px)`;
    sliceDraw(sg, id, { x: 560, y: 1190, s: 1.55, ooze: .2 + .8 * eInOut(p(lt, D * .3, D * .5)), t });
    lb.style.opacity = clamp(p(lt, D * .55, .4));
  };
};
