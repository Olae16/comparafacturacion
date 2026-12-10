// Día 18 · Patatas Hasselback — ilustraciones, escenas y fondo propios.
// Se ejecuta dentro de engine.html con acceso a sus helpers (mk, div, pop, p, lerp, eBack, eOut, eInOut, rnd, hexMix, steamD, md, chipHTML, ILL, SCENES…)

// ---- fondo: escamas de sal que caen despacio y luces de mantequilla ----
const DECO = document.getElementById('deco');
const luces = [...Array(6)].map(() => { const r = 90 + rnd() * 120; return { d: div('luz', null, `width:${r * 2}px;height:${r * 2}px`, DECO), x: rnd() * 1080, y: 200 + rnd() * 1500, ph: rnd() * 6.28 } });
const sales = [...Array(30)].map(() => { const s = 3 + rnd() * 6; return { d: div('sal', null, `width:${s}px;height:${s}px`, DECO), x: rnd() * 1080, y: rnd() * 1920, v: 26 + rnd() * 50, ph: rnd() * 6.28 } });
window.ON_RENDER = t => {
  for (const m of sales) {
    const y = (m.y + t * m.v) % 1980 - 30;
    m.d.style.transform = `translate(${m.x + Math.sin(t * .8 + m.ph) * 20}px,${y}px) rotate(${(t * 40 + m.ph * 60) % 360}deg)`;
    m.d.style.opacity = .1 + .25 * Math.abs(Math.sin(t * 1.2 + m.ph));
  }
  for (const l of luces) {
    l.d.style.transform = `translate(${l.x - 150 + Math.sin(t * .3 + l.ph) * 40}px,${l.y - 150 + Math.cos(t * .25 + l.ph) * 30}px)`;
    l.d.style.opacity = .05 + .05 * Math.sin(t * .8 + l.ph);
  }
};

// ---- escenas propias ----
// gancho: la fuente de patatas grande, título corto y distintivo "Día 18" pequeño en la esquina; todo visible en t=0
SCENES.gancho = ({ s, add }) => {
  add(s.badge, 'dia', '', { instant: true });
  add(md(s.title), 'c title hk', 'top:300px;padding:0 40px', { instant: true });
  add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1500px', { instant: true });
};
// cierre: el resultado otra vez + guardar / seguir en texto
SCENES.cierre = ({ s, add, anims }) => {
  add(md(s.title), 'c title', 'top:270px;padding:0 50px;font-size:104px', { at: .05, dy: 60 });
  const cw = add('', 'chips', 'left:50px;right:50px;top:530px', { at: 0, raw: true });
  const ch = div('chip cta', chipHTML(s.chip), null, cw); anims.push([ch, { at: .3, scale: .6, dy: 20 }]);
  add(md(s.sub), 'c sub', 'top:650px;padding:0 70px', { at: .5 });
};

// ---- piezas comunes ----
const f1 = n => (+n).toFixed(1);
const C = { rawFace: '#f7e9bd', rawEdge: '#e0c27c', rawSkin: '#b98d58', roFace: '#f6cd5f', roEdge: '#a65318', roSkin: '#7a461d', butter: '#ffd95a' };
const svgBox = (box, T, Wd, vh, inner, X) => {
  box.innerHTML = `<svg viewBox="0 0 900 ${vh}" style="position:absolute;left:${X ?? (1080 - Wd) / 2}px;top:${T}px;width:${Wd}px;height:${f1(Wd * vh / 900)}px;overflow:visible;transform-origin:50% 70%">${inner}</svg>`;
  const svg = box.firstChild; return [svg, s => svg.querySelector(s)];
};
// aparición de la ilustración (o instantánea en el gancho)
const appear = (svg, lt, o, zoom) => {
  if (o.instant) { svg.style.opacity = 1; return }
  svg.style.opacity = clamp(p(lt, 0, .2));
  svg.style.transform = `translateY(${f1((1 - eBack(p(lt, 0, .5))) * 80)}px) scale(${f1(lerp(1, zoom || 1.04, p(lt, 0, 4)) * 1000) / 1000})`;
};
const tabla = `<rect x="40" y="470" width="820" height="64" rx="22" fill="#b07a45" stroke="#5e3a1a" stroke-width="6"/><rect x="60" y="482" width="780" height="10" rx="5" fill="#d6a46c" opacity=".55"/><ellipse cx="450" cy="560" rx="420" ry="22" fill="rgba(0,0,0,.35)"/>`;
const bandeja = `<ellipse cx="450" cy="548" rx="420" ry="26" fill="rgba(0,0,0,.4)"/><rect x="50" y="474" width="800" height="56" rx="16" fill="#3c4a57" stroke="#1d2731" stroke-width="6"/><rect x="70" y="482" width="760" height="8" rx="4" fill="#8fa3b5" opacity=".5"/>`;
const plato = (cx, cy, rx, ry) => `<ellipse cx="${cx}" cy="${cy + ry * .5}" rx="${rx + 10}" ry="${ry * .6}" fill="rgba(0,0,0,.45)"/><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#f4efe4" stroke="#2f6d9a" stroke-width="10"/><ellipse cx="${cx}" cy="${cy - 4}" rx="${f1(rx * .82)}" ry="${f1(ry * .72)}" fill="#e4d9c5"/><ellipse cx="${cx}" cy="${cy}" rx="${f1(rx * .93)}" ry="${f1(ry * .88)}" fill="none" stroke="#2f6d9a" stroke-width="3" stroke-dasharray="14 10" opacity=".55"/>`;
const romero = (x, y, rot, s) => { let h = `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><path d="M0,0 L170,0" stroke="#4d6b2f" stroke-width="7" stroke-linecap="round"/>`; for (let i = 0; i < 9; i++) { const xx = 14 + i * 18; h += `<ellipse cx="${xx}" cy="-14" rx="6" ry="19" fill="#5f8a3a" transform="rotate(${-30 + i * 2} ${xx} -14)"/><ellipse cx="${xx + 8}" cy="14" rx="6" ry="19" fill="#6f9c45" transform="rotate(${30 - i * 2} ${xx + 8} 14)"/>` } return h + '</g>' };
const estrella = 'M0,-24 L6,-6 L24,0 L6,6 L0,24 L-6,6 L-24,0 L-6,-6Z';

// ---- PATATA HASSELBACK: láminas que se abren en abanico sobre una base sin cortar (vista lateral) ----
// o: {x, y (apoyo), s, N, rx, ry, base (fracción sin cortar; 0 = cortada hasta abajo)}
function papa(parent, o) {
  const N = o.N || 17, rx = o.rx || 300, ry = o.ry || 125, base = o.base ?? .22, yb = -base * 2 * ry;
  const g = mk('g', { transform: `translate(${o.x},${o.y}) scale(${o.s || 1})` }, parent), gid = 'pg' + (++uid);
  // degradado horizontal: canto en sombra a la izquierda, cara clara a la derecha
  const lg = mk('linearGradient', { id: gid, x1: 0, x2: 1, y1: 0, y2: 0 }, g), s0 = mk('stop', { offset: 0 }, lg), s1 = mk('stop', { offset: .35 }, lg), s2 = mk('stop', { offset: 1 }, lg);
  const back = mk('ellipse', { cx: 0, cy: f1(-ry * .9), rx: f1(rx * .9), ry: f1(ry * .8), fill: '#5a3212' }, g);
  const sl = [], w = 2 * rx * .9 / N, cw = w * 2.6, step = (2 * rx * .94 - cw) / (N - 1);
  for (let i = 0; i < N; i++) {
    const xa = -rx * .94 + i * step, x = xa + w * .5, u = x / rx, hgt = X => ry * Math.sqrt(Math.max(0, 1 - (X / rx) ** 2 * .97));
    const top = -ry - hgt(xa + w * .5), yl = X => Math.min(base ? yb + 10 : 0, -ry + hgt(X) * .98), x0 = xa, x1 = Math.min(x0 + cw, rx * .985), topR = -ry - hgt(x1) * .96, bot = yl(x0), botR = yl(x1), r = Math.min(w * 1.2, (bot - top) * .5);
    const sg = mk('g', {}, g);
    const d = `M${f1(x0)},${f1(bot)} L${f1(x0)},${f1(top + r)} Q${f1(x0)},${f1(top)} ${f1(x0 + r)},${f1(top)} Q${f1((x0 + r + x1) / 2)},${f1(Math.min(top, topR) - 4)} ${f1(x1)},${f1(Math.max(topR, top + 2))} L${f1(x1)},${f1(botR)} Q${f1((x0 + x1) / 2)},${f1(Math.max(bot, botR) + 4)} ${f1(x0)},${f1(bot)}Z`;
    const body = mk('path', { d, fill: `url(#${gid})`, 'stroke-width': 4, 'stroke-linejoin': 'round' }, sg);
    const crust = mk('path', { d: `M${f1(x0)},${f1(top + r + 8)} Q${f1(x0)},${f1(top)} ${f1(x0 + r)},${f1(top)} L${f1(x0 + w * 1.1)},${f1(top)}`, fill: 'none', 'stroke-width': 10, 'stroke-linecap': 'round' }, sg);
    const sk = base ? null : mk('path', { d: `M${f1(x0)},${f1(-3)} L${f1(x1)},${f1(-3)}`, 'stroke-width': 7 }, sg);
    const gl = mk('ellipse', { cx: f1(x0 + w * .55), cy: f1(top + (bot - top) * .35), rx: f1(w * .14), ry: f1((bot - top) * .18), fill: '#fff', opacity: 0 }, sg);
    sl.push({ sg, body, crust, gl, sk, x, x0, top, u, i });
  }
  let baseP = null;
  if (base) {
    const dy = yb + ry, xx = rx * Math.sqrt(Math.max(0, 1 - (dy / ry) ** 2));
    baseP = mk('path', { d: `M${f1(-xx)},${f1(yb)} A${rx},${ry} 0 0 0 ${f1(xx)},${f1(yb)} Z`, 'stroke-width': 6 }, g);
  }
  const P = { g, sl, rx, ry, yb, w, back, baseP };
  // st: {open 0..1, roast 0..1, gloss 0..1 | fn(slice), fall 0..1, wob}
  P.upd = st => {
    const ro = st.roast || 0, face = hexMix(C.rawFace, C.roFace, ro), edge = hexMix(C.rawEdge, C.roEdge, ro), skin = hexMix(C.rawSkin, C.roSkin, ro);
    s0.setAttribute('stop-color', hexMix(face, edge, .7)); s1.setAttribute('stop-color', face); s2.setAttribute('stop-color', hexMix(face, '#fff6d8', .4));
    for (const s of sl) {
      const a = s.u * (st.open || 0) * 14 + (st.wob ? Math.sin(st.wob + s.i * .5) * 1.5 : 0);
      let tr = `rotate(${f1(a)} ${f1(s.x)} ${f1(yb)})`;
      if (st.fall) { const k = st.fall, dir = s.u >= 0 ? 1 : -1; tr = `translate(${f1(s.u * k * 90)},${f1(k * 6)}) rotate(${f1(dir * k * (30 + (s.i % 3) * 14))} ${f1(s.x)} 0)` }
      s.sg.setAttribute('transform', tr);
      s.body.setAttribute('stroke', hexMix('#9a7442', '#5c2c0c', ro)); s.crust.setAttribute('stroke', edge);
      if (s.sk) s.sk.setAttribute('stroke', skin);
      const gv = typeof st.gloss === 'function' ? st.gloss(s) : (st.gloss || 0); s.gl.setAttribute('opacity', f1(gv * .6));
    }
    back.setAttribute('opacity', st.fall ? f1(1 - st.fall) : 1);
    if (baseP) { baseP.setAttribute('fill', hexMix(C.rawSkin, '#a8631f', ro)); baseP.setAttribute('stroke', hexMix('#7a5530', '#5c2c0c', ro)) }
  };
  return P;
}
// cuchillo de perfil (filo abajo, en 0,0)
const cuchilloS = `<g class="kn" transform="scale(.5)"><path d="M-17,0 L17,0 L19,-230 L-19,-230Z" fill="#dfe6ec" stroke="#6b7884" stroke-width="5"/><path d="M-8,-12 L-8,-220" stroke="#fff" stroke-width="5" opacity=".7"/><rect x="-24" y="-370" width="48" height="148" rx="18" fill="#2a2321" stroke="#120e0d" stroke-width="5"/><circle cy="-330" r="6" fill="#c9ced3"/><circle cy="-266" r="6" fill="#c9ced3"/></g>`;
const flashS = `<g class="fl" opacity="0">${[0, 1, 2, 3, 4, 5].map(i => `<path d="M0,0 L0,-34" transform="rotate(${-75 + i * 30})" stroke="#FFE38A" stroke-width="8" stroke-linecap="round"/>`).join('')}</g>`;

// ---- FUENTE: la fuente con 3 patatas doradas; en el gancho, mantequilla que cae, vapor y sal ----
ILL.fuente = (box, o) => {
  const id = ++uid, Wd = o.w || 1040;
  const [svg, q] = svgBox(box, o.top || 640, Wd, 700, `${plato(450, 560, 430, 120)}
  <g class="pots"></g>${romero(70, 610, -18, .9)}${romero(700, 640, -160, .75)}
  <g class="steam" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".35"><path/><path/><path/></g>
  <g class="spoon"><path class="str" d="" fill="none" stroke="${C.butter}" stroke-width="13" stroke-linecap="round"/><g class="sp"><ellipse rx="58" ry="30" fill="#c9d1d8" stroke="#6b7884" stroke-width="5"/><ellipse rx="46" ry="20" fill="${C.butter}"/><path d="M50,-14 L210,-70" stroke="#9aa5af" stroke-width="16" stroke-linecap="round"/></g></g>
  <g class="drops"></g><g class="salt"></g><g class="spk"></g>`);
  const pots = q('.pots');
  const bl = papa(pots, { x: 225, y: 525, s: .76 }), br = papa(pots, { x: 675, y: 525, s: .76 }), hero = papa(pots, { x: 450, y: 610, s: 1.08 });
  const drops = [...Array(6)].map((_, i) => ({ c: mk('ellipse', { rx: 7, ry: 11, fill: C.butter }, q('.drops')), sl: hero.sl[2 + i * 2], ph: i * .17 }));
  const salt = [...Array(16)].map(() => ({ c: mk('rect', { width: 9, height: 9, rx: 2, fill: '#fff' }, q('.salt')), x: 260 + rnd() * 380, d: rnd() * .5, r: rnd() * 90 }));
  const spk = [[150, 260], [770, 230], [820, 470], [90, 420]].map(([x, y], i) => ({ g: mk('path', { d: estrella, fill: '#FFE7A0' }, q('.spk')), x, y, i }));
  const stP = [...q('.steam').children], pour = !!o.instant;
  if (!pour) ['.spoon', '.drops', '.salt'].forEach(c => q(c).style.display = 'none');
  return (lt, D, t) => {
    appear(svg, lt, o, 1.05);
    if (o.instant) svg.style.transform = `scale(${f1(lerp(1, 1.1, eInOut(p(lt, 0, 2.6))) * 1000) / 1000})`;
    const op = pour ? lerp(.8, 1, eInOut(p(lt, 0, 2))) : 1;
    hero.upd({ open: op, roast: 1, gloss: pour ? s => clamp(p(lt, .4 + (s.i % 7) * .08, .4)) : .8 });
    bl.upd({ open: .95, roast: 1, gloss: .6 }); br.upd({ open: .95, roast: 1, gloss: .6 });
    stP.forEach((pth, i) => { pth.setAttribute('d', steamD(330 + i * 120, 330, i, t, 190)); pth.setAttribute('opacity', f1(.5 + .5 * Math.sin(t * 2 + i))) });
    if (pour) {
      // cuchara: vierte de 0,15 a 1,5 s y se va; sal de 1,3 a 2,5 s
      const away = eInOut(p(lt, 1.5, .6)), tilt = lerp(0, 32, eOut(p(lt, 0, .3)));
      const sx = 610 + away * 260, sy = 150 - away * 200;
      q('.sp').setAttribute('transform', `translate(${f1(sx)},${f1(sy)}) rotate(${f1(-tilt)})`);
      const sk = p(lt, .1, .35) * (1 - p(lt, 1.4, .25));
      const tx = 470, ty = 330, x0 = sx - 50, y0 = sy + 10, yy = lerp(y0, ty, sk);
      q('.str').setAttribute('d', sk > .01 ? `M${f1(x0)},${f1(y0)} Q${f1(x0 - 40)},${f1(y0 + 40)} ${f1(lerp(x0 - 40, tx, sk))},${f1(yy)}` : '');
      q('.str').setAttribute('opacity', f1(clamp(sk * 4)));
      drops.forEach(d => { const k = p(lt, .5 + d.ph, 1.1), s = d.sl; const r = s.sg.getAttribute('transform'); d.c.setAttribute('transform', `translate(450,610) scale(1.08) ${r}`); d.c.setAttribute('cx', f1(s.x + s.u * 4)); d.c.setAttribute('cy', f1(lerp(s.top + 10, hero.yb - 10, eInOut(k)))); d.c.setAttribute('opacity', f1(k > 0 && k < 1 ? 1 : 0)) });
      salt.forEach(s => { const k = p(lt, 1.3 + s.d, .7); s.c.setAttribute('x', f1(s.x)); s.c.setAttribute('y', f1(lerp(80, 360, k))); s.c.setAttribute('transform', `rotate(${f1(s.r + k * 180)} ${f1(s.x)} ${f1(lerp(80, 360, k))})`); s.c.setAttribute('opacity', f1(k > 0 && k < 1 ? .95 : 0)) });
    }
    spk.forEach(s => { const sc = Math.abs(Math.sin(t * 2.2 + s.i * 1.7)); s.g.setAttribute('transform', `translate(${s.x},${s.y}) scale(${f1(.3 + sc)}) rotate(${f1(t * 40)})`); s.g.setAttribute('opacity', f1(.25 + .7 * sc)) });
  };
};

// ---- CORTE (vista lateral): patata cruda entre palillos; el cuchillo baja hasta el palillo y para. bad: sin palillos, corta hasta abajo y se desarma ----
ILL.corte = (box, o) => {
  const bad = !!o.bad, N = 13, rx = 300, ry = 125, base = .22, yb = -base * 2 * ry;
  const [svg, q] = svgBox(box, o.top || 700, 1000, 620, `${tabla}
  <g class="whole"><ellipse cx="450" cy="${470 - ry}" rx="${rx}" ry="${ry}" fill="${C.rawFace}" stroke="${C.rawSkin}" stroke-width="12"/><ellipse cx="370" cy="${470 - ry * 1.55}" rx="90" ry="22" fill="#fff" opacity=".35"/><g class="cuts" stroke="#7a5530" stroke-width="5" stroke-linecap="round"></g></g>
  <g class="parts"></g>
  ${bad ? '' : `<g class="sticks"><rect x="70" y="${470 + yb}" width="760" height="${-yb}" rx="${-yb / 2}" fill="#d9a766" stroke="#7a4f22" stroke-width="6"/><rect x="90" y="${474 + yb}" width="720" height="10" rx="5" fill="#f3cf98" opacity=".7"/></g>
  <g class="tag" opacity="0"><path d="M790,${470 + yb - 6} L790,${470 + yb - 70}" stroke="${C.butter}" stroke-width="6"/><rect x="700" y="${470 + yb - 128}" width="180" height="62" rx="31" fill="${C.butter}"/><text x="790" y="${470 + yb - 84}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="36" fill="#15283a">TOPE</text></g>`}
  <g class="kw">${cuchilloS}</g>${flashS}
  <g class="cross" opacity="0" transform="translate(450,250)"><path d="M-80,-60 L80,60 M80,-60 L-80,60" fill="none" stroke="#ff5a4a" stroke-width="30" stroke-linecap="round"/></g>`);
  const xs = [...Array(N)].map((_, i) => 450 + ((i + .5) / N * 2 - 1) * rx * .94 + (i - N / 2 + .5) * 0);
  const tops = xs.map(x => { const u = (x - 450) / rx; return 470 - ry - ry * Math.sqrt(Math.max(0, 1 - u * u)) }), stop = bad ? 470 : 470 + yb;
  const cuts = xs.map((x, i) => mk('line', { x1: f1(x), x2: f1(x), y1: f1(tops[i] + 6), y2: f1(tops[i] + 6) }, q('.cuts')));
  const parts = bad ? papa(q('.parts'), { x: 450, y: 470, N, base: 0 }) : null;
  if (parts) q('.parts').style.opacity = 0;
  const order = [...Array(N).keys()].reverse(), a0 = .3, per = Math.min(.24, (bad ? 1.3 : 2.4) / N);
  return (lt, D, t) => {
    appear(svg, lt, o);
    // cuchillo: un corte cada "per" segundos, de derecha a izquierda
    const kk = (lt - a0) / per, idx = clamp(Math.floor(kk), 0, N - 1), ph = clamp(kk - idx, 0, 1), done = kk >= N;
    const x = xs[order[idx]], down = ph < .5 ? eInOut(ph * 2) : 1 - eInOut((ph - .5) * 2);
    let ky = lerp(tops[order[idx]] - 50, stop, down);
    if (kk < 0) ky = tops[order[0]] - 50 - (1 - p(lt, 0, a0)) * 60;
    if (done) ky = lerp(stop, 200, eInOut(p(kk, N, 1.5)));
    q('.kw').setAttribute('transform', `translate(${f1(done ? xs[order[N - 1]] : x)},${f1(ky)})`);
    q('.kw').setAttribute('opacity', f1(1 - p(lt, a0 + N * per + .2, .3)));
    cuts.forEach((c, i) => { const j = order.indexOf(i), r = clamp((kk - j) * 2); c.setAttribute('y2', f1(lerp(tops[i] + 6, stop - 4, r))) });
    const fl = q('.fl'); const hit = !done && kk >= 0 && Math.abs(ph - .5) < .12; fl.setAttribute('opacity', hit ? 1 : 0); fl.setAttribute('transform', `translate(${f1(x)},${f1(stop)}) scale(${f1(1 - Math.abs(ph - .5) * 4)})`);
    if (bad) {
      const a1 = a0 + N * per + .1, k = eOut(p(lt, a1, .7));
      q('.whole').style.opacity = lt >= a1 ? 0 : 1; q('.parts').style.opacity = lt >= a1 ? 1 : 0;
      parts.upd({ open: 0, roast: 0, fall: k });
      const ck = p(lt, a1 + .5, .35); q('.cross').setAttribute('opacity', f1(clamp(ck * 2))); q('.cross').setAttribute('transform', `translate(450,240) scale(${f1(lerp(.4, 1, eBack(ck)))})`);
    } else {
      const tk = p(lt, a0 + 2 * per, .35); q('.tag').setAttribute('opacity', f1(tk));
    }
  };
};

// ---- SECCIÓN (vista de frente): la patata entre los dos palillos, el filo para en la línea de tope ----
ILL.seccion = (box, o) => {
  const cy = 330, R = 165, Rv = 150, ys = 470 - 34, base = 470 - 68;
  const [svg, q] = svgBox(box, o.top || 720, 1000, 620, `${tabla}
  <clipPath id="sb${uid}"><rect x="0" y="${base}" width="900" height="200"/></clipPath>
  <ellipse cx="450" cy="${470 - Rv}" rx="${R}" ry="${Rv}" fill="${C.rawFace}" stroke="${C.rawSkin}" stroke-width="14"/>
  <ellipse cx="450" cy="${470 - Rv}" rx="${R - 7}" ry="${Rv - 7}" fill="${C.butter}" class="glow" opacity="0" clip-path="url(#sb${uid})"/>
  <line class="slit" x1="450" x2="450" y1="${470 - 2 * Rv + 8}" y2="${470 - 2 * Rv + 8}" stroke="#7a5530" stroke-width="7" stroke-linecap="round"/>
  <g class="st"><circle cx="${450 - 210}" cy="${ys}" r="34" fill="#d9a766" stroke="#7a4f22" stroke-width="6"/><circle cx="${450 - 210}" cy="${ys}" r="14" fill="none" stroke="#a8763f" stroke-width="4"/><circle cx="${450 + 210}" cy="${ys}" r="34" fill="#d9a766" stroke="#7a4f22" stroke-width="6"/><circle cx="${450 + 210}" cy="${ys}" r="14" fill="none" stroke="#a8763f" stroke-width="4"/></g>
  <line class="ln" x1="150" x2="750" y1="${base}" y2="${base}" stroke="${C.butter}" stroke-width="6" stroke-dasharray="18 14" opacity="0"/>
  <g class="lab" opacity="0"><rect x="700" y="${base - 96}" width="180" height="62" rx="31" fill="${C.butter}"/><text x="790" y="${base - 52}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="36" fill="#15283a">TOPE</text></g>
  <g class="kw"><g transform="scale(.42)"><path d="M-11,0 L11,0 L13,-260 L-13,-260Z" fill="#dfe6ec" stroke="#6b7884" stroke-width="5"/><rect x="-22" y="-400" width="44" height="150" rx="16" fill="#2a2321" stroke="#120e0d" stroke-width="5"/></g></g>${flashS}`);
  const top = 470 - 2 * Rv;
  return (lt, D, t) => {
    appear(svg, lt, o);
    const n = clamp(p(lt, .25, .3) * 2); q('.ln').setAttribute('opacity', f1(n)); q('.lab').setAttribute('opacity', f1(clamp(p(lt, .4, .3))));
    // dos cortes: baja, para en el tope, sube
    const c1 = p(lt, .5, 1.1), c2 = p(lt, 1.8, 1.1), c = lt < 1.8 ? c1 : c2;
    const down = c < .5 ? eInOut(c * 2) : 1 - eInOut((c - .5) * 2);
    const y = lerp(top, base, down);
    q('.kw').setAttribute('transform', `translate(450,${f1(y)})`);
    q('.slit').setAttribute('y2', f1(Math.max(top + 8, lerp(top + 8, base - 4, clamp(c1 * 2)))));
    const hit = Math.abs(c - .5) < .1 && lt > .5; q('.fl').setAttribute('opacity', hit ? 1 : 0); q('.fl').setAttribute('transform', `translate(450,${base}) scale(1.3)`);
    q('.glow').setAttribute('opacity', f1(clamp(p(lt, 1.0, .4)) * (.35 + .25 * Math.sin(t * 5))));
    q('.st').setAttribute('transform', `translate(0,${f1(Math.sin(t * 3) * 0)})`);
  };
};

// ---- BISAGRA: láminas finas que se mueven y no se separan; la piel de abajo las une ----
ILL.bisagra = (box, o) => {
  const [svg, q] = svgBox(box, o.top || 720, 1000, 620, `${tabla}<g class="pp"></g>
  <g class="lab" opacity="0"><path d="M712,446 Q800,420 800,250" fill="none" stroke="${C.butter}" stroke-width="6"/><rect x="700" y="190" width="200" height="58" rx="29" fill="${C.butter}"/><text x="800" y="231" text-anchor="middle" font-family="Inter" font-weight="800" font-size="34" fill="#15283a">PIEL</text></g>`);
  const P = papa(q('.pp'), { x: 450, y: 470, N: 17, base: .22 });
  return (lt, D, t) => {
    appear(svg, lt, o);
    const k = p(lt, .2, .6);
    P.upd({ open: k * (.25 + .2 * Math.sin(t * 3.2)), roast: 0, wob: t * 3 });
    P.baseP.setAttribute('stroke', hexMix('#7a5530', '#ffd95a', clamp(p(lt, .8, .4)) * (.6 + .4 * Math.sin(t * 6))));
    P.baseP.setAttribute('stroke-width', f1(6 + 6 * clamp(p(lt, .8, .4))));
    q('.lab').setAttribute('opacity', f1(clamp(p(lt, .9, .3))));
  };
};

// ---- PINCEL: bol de mantequilla + aceite y la brocha que pinta; second: segunda pasada a media cocción, las láminas se abren ----
ILL.pincel = (box, o) => {
  const sec = !!o.second;
  const [svg, q] = svgBox(box, o.top || 720, 1000, 620, `${sec ? bandeja : tabla}
  <g transform="translate(110,430)"><ellipse cy="40" rx="80" ry="16" fill="rgba(0,0,0,.35)"/><path d="M-78,-10 Q-70,40 0,42 Q70,40 78,-10Z" fill="#2f6d9a" stroke="#1b4566" stroke-width="5"/><ellipse cy="-10" rx="78" ry="20" fill="${C.butter}" stroke="#1b4566" stroke-width="5"/><ellipse cx="-20" cy="-14" rx="24" ry="6" fill="#fff" opacity=".5"/></g>
  <g class="pp"></g><g class="steam" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".3"><path/><path/></g><g class="drops"></g>
  <g class="br"><rect x="-14" y="-250" width="28" height="190" rx="12" fill="#b07a45" stroke="#5e3a1a" stroke-width="5"/><rect x="-24" y="-70" width="48" height="26" rx="6" fill="#c9d1d8" stroke="#6b7884" stroke-width="4"/><path d="M-26,-46 L26,-46 L22,0 Q0,8 -22,0Z" fill="#f1d58a" stroke="#a5813a" stroke-width="4"/><path d="M-20,-4 L20,-4" stroke="${C.butter}" stroke-width="8" stroke-linecap="round"/></g>`);
  const P = papa(q('.pp'), { x: 500, y: 470, s: .9, N: 15, base: .22 });
  const drops = [...Array(5)].map((_, i) => ({ c: mk('ellipse', { rx: 6, ry: 10, fill: C.butter }, q('.drops')), s: P.sl[2 + i * 2 + (i > 2 ? 1 : 0)], ph: .35 + i * .22 }));
  const stP = [...q('.steam').children];
  // la brocha recorre la parte de arriba: ida y vuelta
  const sx = s => 500 + s.x * .9, sy = s => 470 + s.top * .9;
  return (lt, D, t) => {
    appear(svg, lt, o);
    const k = p(lt, .3, Math.max(1, D - .9)), sweep = k < .5 ? eInOut(k * 2) : 1 - eInOut((k - .5) * 2);
    const bx = lerp(800, 210, sweep), u = (bx - 500) / (300 * .9), by = 470 - 125 * .9 - 125 * .9 * Math.sqrt(Math.max(0, 1 - u * u * .9)) + 6;
    q('.br').setAttribute('transform', `translate(${f1(bx)},${f1(by - (1 - p(lt, 0, .3)) * 120)}) rotate(${f1(-18 + Math.sin(t * 9) * 4)})`);
    q('.br').setAttribute('opacity', f1(clamp(p(lt, 0, .2)) * (1 - p(lt, D - .5, .3))));
    const open = sec ? lerp(.3, .9, eInOut(p(lt, .4, D * .8))) : .12;
    // brillo: cada lámina se ilumina cuando pasa la brocha
    const passT = s => { const ux = 500 + s.x * .9; const f = (800 - ux) / 590; return .3 + (k < .5 ? f * .5 : .5) * Math.max(1, D - .9) };
    P.upd({ open, roast: sec ? lerp(.45, .7, p(lt, 0, D)) : 0, gloss: s => clamp(p(lt, passT(s), .3)), wob: sec ? 0 : t * 2 });
    drops.forEach(d => { const kk = p(lt, d.ph + .4, .8); const r = d.s.sg.getAttribute('transform'); d.c.setAttribute('transform', `translate(500,470) scale(.9) ${r}`); d.c.setAttribute('cx', f1(d.s.x + 24)); d.c.setAttribute('cy', f1(lerp(d.s.top + 30, P.yb - 8, eInOut(kk)))); d.c.setAttribute('opacity', kk > 0 && kk < 1 ? 1 : 0) });
    stP.forEach((pth, i) => { pth.setAttribute('d', sec ? steamD(390 + i * 220, 280, i, t, 160) : ''); });
  };
};

// ---- HORNO: frontal con pantalla 200 °C, ventana con resplandor y la patata dorándose ----
ILL.horno = (box, o) => {
  const id = ++uid;
  const [svg, q] = svgBox(box, o.top || 680, 960, 640, `<defs><radialGradient id="hg${id}" cx=".5" cy=".55" r=".7"><stop offset="0" stop-color="#ffb347"/><stop offset=".6" stop-color="#d9641c"/><stop offset="1" stop-color="#5a2208"/></radialGradient></defs>
  <ellipse cx="450" cy="600" rx="390" ry="24" fill="rgba(0,0,0,.4)"/>
  <rect x="110" y="20" width="680" height="570" rx="36" fill="#2c3b49" stroke="#0f1923" stroke-width="8"/>
  <rect x="130" y="40" width="640" height="96" rx="20" fill="#1c2733"/>
  <g class="knob" transform="translate(220,88)"><circle r="36" fill="#c9d1d8" stroke="#6b7884" stroke-width="5"/><rect x="-5" y="-30" width="10" height="26" rx="4" fill="#2c3b49"/></g>
  <circle cx="320" cy="88" r="12" class="led" fill="#ff7a2a"/>
  <rect x="470" y="54" width="270" height="68" rx="12" fill="#0a1015" stroke="#3d4e5e" stroke-width="4"/>
  <text x="605" y="108" text-anchor="middle" font-family="Inter" font-weight="800" font-size="52" fill="#ffb347">200 °C</text>
  <rect x="190" y="156" width="520" height="22" rx="11" fill="#c9d1d8" stroke="#6b7884" stroke-width="4"/>
  <rect x="160" y="200" width="580" height="350" rx="26" fill="#120c08" stroke="#4d5d6c" stroke-width="10"/>
  <rect class="glw" x="172" y="212" width="556" height="326" rx="20" fill="url(#hg${id})" opacity=".5"/>
  <g class="pp"></g><line x1="200" x2="700" y1="470" y2="470" stroke="#8a96a1" stroke-width="8"/>
  <g class="heat" fill="none" stroke="#ffd9a0" stroke-width="5" stroke-linecap="round" opacity=".45"><path/><path/><path/></g>
  <rect x="172" y="212" width="556" height="60" rx="20" fill="#fff" opacity=".07"/>`);
  const P = papa(q('.pp'), { x: 450, y: 466, s: .62, N: 15, base: .22 });
  const hp = [...q('.heat').children];
  return (lt, D, t) => {
    appear(svg, lt, o, 1.05);
    q('.knob').setAttribute('transform', `translate(220,88) rotate(${f1(lerp(-120, 60, eInOut(p(lt, .2, .6))))})`);
    q('.led').setAttribute('opacity', f1(.5 + .5 * Math.sin(t * 6)));
    q('.glw').setAttribute('opacity', f1(clamp(p(lt, .3, .6)) * (.55 + .15 * Math.sin(t * 4))));
    P.upd({ open: lerp(.15, .55, p(lt, .4, D)), roast: lerp(.1, .6, p(lt, .4, D)), gloss: .5 });
    hp.forEach((pth, i) => { const ph = (t * .6 + i / 3) % 1; let d = `M${260 + i * 190},${f1(440 - ph * 180)}`; for (let y = 0; y < 60; y += 10) d += ` L${f1(260 + i * 190 + Math.sin((y + t * 200) / 14) * 8)},${f1(440 - ph * 180 - y)}`; pth.setAttribute('d', d); pth.setAttribute('opacity', f1(Math.sin(ph * 3.14) * .8)) });
  };
};

// ---- LISTAS: la patata dorada y abierta en el plato, el cuchillo que entra solo y el reloj que se completa ----
ILL.listas = (box, o) => {
  const [svg, q] = svgBox(box, o.top || 720, 1000, 620, `${plato(430, 500, 400, 92)}<g class="pp"></g>
  <g class="steam" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".35"><path/><path/><path/></g>
  <g class="kw">${cuchilloS}</g><g class="spk"></g>
  <g class="tim" transform="translate(800,90)"><circle r="70" fill="rgba(10,21,32,.95)" stroke="rgba(255,246,227,.25)" stroke-width="12"/><circle class="arc" r="70" fill="none" stroke="${C.butter}" stroke-width="12" stroke-linecap="round" transform="rotate(-90)" stroke-dasharray="439.8" stroke-dashoffset="439.8"/><path class="ok" d="M-26,2 L-6,22 L28,-18" fill="none" stroke="${C.butter}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" opacity="0"/></g>`);
  const P = papa(q('.pp'), { x: 430, y: 520, s: .95, N: 15, base: .22 });
  const stP = [...q('.steam').children];
  const spk = [[200, 260], [640, 230], [330, 180], [560, 300]].map(([x, y], i) => ({ g: mk('path', { d: estrella, fill: '#FFE7A0' }, q('.spk')), x, y, i }));
  return (lt, D, t) => {
    appear(svg, lt, o);
    P.upd({ open: 1, roast: 1, gloss: .8 });
    stP.forEach((pth, i) => pth.setAttribute('d', steamD(330 + i * 100, 250, i, t, 150)));
    const ak = eInOut(p(lt, .2, 1.1)); q('.arc').setAttribute('stroke-dashoffset', f1(439.8 * (1 - ak))); q('.ok').setAttribute('opacity', f1(clamp(p(lt, 1.3, .2))));
    const kk = eInOut(p(lt, 1.2, .9)); q('.kw').setAttribute('transform', `translate(470,${f1(lerp(40, 420, kk))})`); q('.kw').setAttribute('opacity', f1(clamp(p(lt, 1.0, .2)) * (1 - p(lt, D - .4, .3))));
    spk.forEach(s => { const sc = Math.abs(Math.sin(t * 2.4 + s.i * 1.7)); s.g.setAttribute('transform', `translate(${s.x},${s.y}) scale(${f1(.3 + sc * .9)}) rotate(${f1(t * 50)})`); s.g.setAttribute('opacity', f1((.25 + .7 * sc) * clamp(p(lt, 1.6, .3)))) });
  };
};
