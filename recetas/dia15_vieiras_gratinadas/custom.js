// Día 15 · Vieiras gratinadas — ilustraciones, escenas y fondo propios.
// Se ejecuta dentro de engine.html con acceso a sus helpers (mk, div, pop, p, lerp, eBack, eOut, eInOut, rnd, hexMix, steamD, md, chipHTML, ILL, SCENES…)

// ---- fondo: luces doradas que flotan despacio ----
const DECO = document.getElementById('deco');
const luces = [...Array(26)].map(() => { const s = 6 + rnd() * 12; return { d: div('luz15', null, `width:${s}px;height:${s}px`, DECO), x: rnd() * 1080, y: rnd() * 1920, v: 14 + rnd() * 30, ph: rnd() * 6.28 } });
window.ON_RENDER = t => {
  for (const b of luces) {
    const y = ((b.y - t * b.v) % 1960 + 1960) % 1960 - 20;
    b.d.style.transform = `translate(${b.x + Math.sin(t * .6 + b.ph) * 30}px,${y}px)`;
    b.d.style.opacity = .1 + .28 * Math.abs(Math.sin(t * 1.1 + b.ph));
  }
};

// ---- escenas propias ----
SCENES.gancho = ({ s, add }) => {
  add(s.badge, 'dia', '', { instant: true });
  add(md(s.title), 'c title hk', 'top:300px;padding:0 40px', { instant: true });
  add(`<span>${s.sub}</span>`, 'c sub hk', 'top:578px', { instant: true });
};
SCENES.cierre = ({ s, add, anims }) => {
  add(md(s.title), 'c title', 'top:270px;padding:0 50px;font-size:104px', { at: .05, dy: 60 });
  const cw = add('', 'chips', 'left:50px;right:50px;top:530px', { at: 0, raw: true });
  const ch = div('chip cta', chipHTML(s.chip), null, cw); anims.push([ch, { at: .3, scale: .6, dy: 20 }]);
  add(md(s.sub), 'c sub', 'top:650px;padding:0 70px', { at: .5 });
};

// ---- geometría de la concha (coordenadas locales 600 x 580) ----
const f2 = P => P[0].toFixed(1) + ',' + P[1].toFixed(1);
const SCX = 300, SCY = 290, SRX = 280, SRY = 262, NR = 13, A0 = 235 * Math.PI / 180, A1 = -55 * Math.PI / 180;
const spt = (a, k = 1) => [SCX + SRX * k * Math.cos(a), SCY - SRY * k * Math.sin(a)];
let SHELL = `M190,548 L${f2(spt(A0))}`, RIBS = '';
for (let i = 0; i < NR; i++) {
  const a = A0 + (A1 - A0) * i / NR, b = A0 + (A1 - A0) * (i + 1) / NR;
  SHELL += ` Q${f2(spt((a + b) / 2, 1.085))} ${f2(spt(b))}`;
  if (i) RIBS += `M300,560 L${f2(spt(a, .98))} `;
}
SHELL += ' L410,548Z';
const BP = [...Array(16)].map((_, i) => { const a = i / 16 * 6.283, r = 1 + .06 * Math.sin(i * 2.4) + .04 * Math.cos(i * 5.1); return [300 + 190 * r * Math.cos(a), 272 + 158 * r * Math.sin(a)] });
let BLOB = '';
BP.forEach((A, i) => { const B = BP[(i + 1) % 16], Z = BP[(i + 15) % 16]; if (!i) BLOB = `M${f2([(Z[0] + A[0]) / 2, (Z[1] + A[1]) / 2])}`; BLOB += ` Q${f2(A)} ${f2([(A[0] + B[0]) / 2, (A[1] + B[1]) / 2])}` });
BLOB += 'Z';
const inBlob = (k = .88) => { const a = rnd() * 6.283, r = Math.sqrt(rnd()) * k; return [300 + 190 * r * Math.cos(a), 272 + 158 * r * Math.sin(a)] };

function shellDefs(id) {
  return `<radialGradient id="sh${id}" cx=".5" cy=".9" r="1"><stop offset="0" stop-color="#fbe9d6"/><stop offset=".55" stop-color="#f0c7a4"/><stop offset="1" stop-color="#d59873"/></radialGradient>
  <radialGradient id="in${id}" cx=".5" cy=".45" r=".7"><stop offset="0" stop-color="#fffaf2"/><stop offset="1" stop-color="#f3dcc6"/></radialGradient>
  <radialGradient id="gd${id}" cx=".42" cy=".36" r=".8"><stop offset="0" stop-color="#ffd568"/><stop offset=".6" stop-color="#eda033"/><stop offset="1" stop-color="#bd6a1a"/></radialGradient>
  <radialGradient id="mt${id}" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#f0dcc8"/></radialGradient>
  <linearGradient id="sp${id}" x1="0" x2="1"><stop offset="0" stop-color="#aab2ba"/><stop offset=".45" stop-color="#f4f6f8"/><stop offset="1" stop-color="#9099a2"/></linearGradient>
  <clipPath id="bl${id}"><path d="${BLOB}"/></clipPath><clipPath id="sc${id}"><path d="${SHELL}"/></clipPath>`;
}
function shellBase(id) {
  return `<ellipse cx="300" cy="545" rx="270" ry="34" fill="rgba(0,0,0,.4)"/>
  <rect x="172" y="498" width="256" height="62" rx="16" fill="#e2b08c" stroke="#a8755a" stroke-width="6"/>
  <path d="${SHELL}" fill="url(#sh${id})" stroke="#a8755a" stroke-width="7" stroke-linejoin="round"/>
  <g clip-path="url(#sc${id})"><path d="${RIBS}" fill="none" stroke="#b9805f" stroke-width="5" opacity=".5"/><path d="${RIBS}" fill="none" stroke="#fff" stroke-width="3" opacity=".35" transform="translate(7,0)"/></g>
  <path d="${SHELL}" fill="url(#in${id})" opacity=".8" transform="translate(300,300) scale(.87) translate(-300,-300)"/>`;
}
const LY = {
  raw: id => `<circle cx="300" cy="278" r="112" fill="url(#mt${id})" stroke="#dcc3a8" stroke-width="5"/>
    <g fill="none" stroke="#e6d0b8" stroke-width="3" opacity=".8"><circle cx="300" cy="278" r="84"/><circle cx="300" cy="278" r="54"/><circle cx="300" cy="278" r="24"/></g>
    <path d="M196,330 C150,300 150,220 200,196 C176,250 180,290 214,340Z" fill="#f58a4a" stroke="#c9602a" stroke-width="4" stroke-linejoin="round"/>
    <ellipse cx="262" cy="232" rx="46" ry="14" fill="#fff" opacity=".8" transform="rotate(-24 262 232)"/>`,
  sofrito: id => { let h = `<path d="${BLOB}" fill="#dc9b42" stroke="#a5651c" stroke-width="5"/><g clip-path="url(#bl${id})"><ellipse cx="290" cy="240" rx="120" ry="80" fill="#f1bf6a" opacity=".6"/>`;
    for (let i = 0; i < 46; i++) { const [x, y] = inBlob(); h += `<rect x="${x - 9}" y="${y - 8}" width="18" height="16" rx="5" fill="${i % 3 ? '#f8e2a8' : '#f1c873'}" stroke="#c98f3a" stroke-width="1.5" transform="rotate(${rnd() * 90} ${x} ${y})"/>` }
    for (let i = 0; i < 18; i++) { const [x, y] = inBlob(); h += `<rect x="${x - 11}" y="${y - 6}" width="22" height="12" rx="4" fill="#bf4338" stroke="#8a2a22" stroke-width="1.5" transform="rotate(${rnd() * 180} ${x} ${y})"/>` }
    return h + `<ellipse cx="250" cy="200" rx="80" ry="14" fill="#fff" opacity=".4" transform="rotate(-16 250 200)"/></g>` },
  crumb: id => { let h = `<path d="${BLOB}" fill="#f0deb2" stroke="#c9a868" stroke-width="5"/><g clip-path="url(#bl${id})">`;
    for (let i = 0; i < 150; i++) { const [x, y] = inBlob(1); h += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(3 + rnd() * 5).toFixed(1)}" fill="${['#fff6d8', '#dcc184', '#e9d29c'][i % 3]}"/>` }
    for (let i = 0; i < 5; i++) { const [x, y] = inBlob(.8); h += `<rect x="${x - 9}" y="${y - 5}" width="18" height="10" rx="4" fill="#bf4338" opacity=".8" transform="rotate(${rnd() * 180} ${x} ${y})"/>` }
    return h + '</g>' },
  gold: id => { let h = `<path d="${BLOB}" fill="url(#gd${id})" stroke="#8a4a12" stroke-width="6"/><g clip-path="url(#bl${id})">`;
    for (let i = 0; i < 9; i++) { const [x, y] = inBlob(.95); h += `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${(26 + rnd() * 34).toFixed(0)}" ry="${(14 + rnd() * 16).toFixed(0)}" fill="#9c4f10" opacity=".34" transform="rotate(${(rnd() * 180).toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})"/>` }
    for (let i = 0; i < 90; i++) { const [x, y] = inBlob(1); h += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(3 + rnd() * 5).toFixed(1)}" fill="${['#ffe9a6', '#e39a2c', '#fff3c8'][i % 3]}" opacity=".85"/>` }
    for (let i = 0; i < 6; i++) { const [x, y] = inBlob(.8); h += `<rect x="${x - 10}" y="${y - 5}" width="20" height="11" rx="4" fill="#b23a2c" transform="rotate(${rnd() * 180} ${x} ${y})"/>` }
    for (let i = 0; i < 14; i++) { const [x, y] = inBlob(.85); h += `<rect x="${x - 7}" y="${y - 3}" width="14" height="7" rx="3" fill="#3f8a2a" transform="rotate(${rnd() * 180} ${x} ${y})"/>` }
    h += `<ellipse cx="236" cy="192" rx="96" ry="15" fill="#fff" opacity=".42" transform="rotate(-16 236 192)"/><rect class="gl" x="-160" y="60" width="90" height="460" fill="#fff" opacity="0" transform="rotate(18 300 290)"/></g><g class="bbs">`;
    BP.forEach((P, i) => { h += `<circle class="bb" cx="${(300 + (P[0] - 300) * .97).toFixed(0)}" cy="${(272 + (P[1] - 272) * .97).toFixed(0)}" r="0" fill="#ffe9a6" stroke="#b9661a" stroke-width="3" data-r="${9 + (i * 7) % 8}" data-p="${((i * .37) % 1).toFixed(2)}"/>` });
    return h + '</g>' },
  dry: id => { let h = `<g transform="translate(300,280) scale(.74) translate(-300,-272)"><path d="${BLOB}" fill="#5f3f26" stroke="#2c1a0e" stroke-width="8"/><g clip-path="url(#bl${id})">`;
    for (let i = 0; i < 40; i++) { const [x, y] = inBlob(1); h += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(4 + rnd() * 6).toFixed(1)}" fill="${i % 2 ? '#3a2414' : '#7d5636'}"/>` }
    for (let i = 0; i < 7; i++) { const x = 170 + i * 44, y = 180 + (i * 53) % 90; h += `<path d="M${x},${y} l14,34 l-16,26 l18,34 l-10,30" fill="none" stroke="#1a0e06" stroke-width="7" stroke-linejoin="round" stroke-linecap="round" opacity=".85"/>` }
    return h + '</g></g>' }
};
function animBubbles(svg) {
  const bb = [...svg.querySelectorAll('.bb')].map(c => ({ c, r: +c.dataset.r, ph: +c.dataset.p }));
  return (t, k = 1) => bb.forEach((b, i) => { const ph = (t * (1.1 + (i % 3) * .35) + b.ph) % 1; b.c.setAttribute('r', b.r * Math.sqrt(ph) * Math.min(1.5, .7 + k * .4)); b.c.setAttribute('opacity', (1 - ph) * Math.min(1, k)) });
}
const dial = (cls, col) => `<g class="${cls}" opacity="0"><circle r="96" fill="rgba(5,24,32,.94)" stroke="${col}" stroke-width="12"/>`;

// ---- VIEIRA en su concha: cruda, con sofrito, con pan rallado, gratinada o pasada ----
ILL.vieira = (box, o) => {
  const id = ++uid, T = o.top || 740, Wd = o.w || 640, X = o.left ?? (1080 - Wd) / 2;
  const sts = [o.state || 'gold', o.stateTo, o.stateTo2].filter(Boolean);
  box.innerHTML = `<svg viewBox="0 0 600 580" style="position:absolute;left:${X}px;top:${T}px;width:${Wd}px;height:${Wd * 580 / 600}px;overflow:visible;transform-origin:50% 55%">
  <defs>${shellDefs(id)}</defs>
  <g class="grill" opacity="0"><ellipse cx="300" cy="150" rx="330" ry="210" fill="#ff5a1f" opacity=".22"/>${[0, 1, 2, 3].map(i => `<rect x="${40 + i * 6}" y="${-64 + i * 22}" width="${520 - i * 12}" height="11" rx="5.5" fill="#ff7a2a"/>`).join('')}</g>
  ${shellBase(id)}
  <g class="wet" opacity="0"><ellipse cx="300" cy="330" rx="200" ry="120" fill="#7fd0f0" opacity=".45"/>${[[150, 250], [430, 220], [460, 330], [180, 390], [300, 425], [400, 410], [130, 320]].map(([x, y]) => `<path d="M${x},${y - 20} C${x + 16},${y} ${x + 14},${y + 16} ${x},${y + 16} C${x - 14},${y + 16} ${x - 16},${y} ${x},${y - 20}Z" fill="#a8e2f8" stroke="#4aa6cc" stroke-width="3"/>`).join('')}</g>
  ${sts.map((s, i) => `<g class="ly l${i}" style="transform-origin:300px 275px">${LY[s](id)}</g>`).join('')}
  <g class="spk"></g>
  <g class="paper" opacity="0"><rect x="-190" y="-150" width="380" height="300" rx="26" fill="#fdfdfb" stroke="#cfd6da" stroke-width="5"/>${[...Array(35)].map((_, i) => `<circle cx="${-150 + (i % 7) * 50}" cy="${-110 + Math.floor(i / 7) * 55}" r="7" fill="#e3e9ec"/>`).join('')}</g>
  <g class="cross" opacity="0"><path d="M130,120 L470,440 M470,120 L130,440" fill="none" stroke="#ff4a3d" stroke-width="34" stroke-linecap="round"/></g>
  <g class="steam" fill="none" stroke="#fff" stroke-linecap="round"></g>
  ${dial('tmp', '#FF8A5C')}<text y="14" text-anchor="middle" font-family="Inter" font-weight="800" font-size="62" fill="#FF8A5C">0</text><text y="54" text-anchor="middle" font-family="Inter" font-weight="800" font-size="24" fill="#FFF6E6" letter-spacing="2">HORNO</text></g>
  ${dial('tim', 'rgba(255,246,230,.28)')}<circle class="arc" r="96" fill="none" stroke="#FFC94D" stroke-width="14" stroke-linecap="round" transform="rotate(-90)" stroke-dasharray="603" stroke-dashoffset="603"/><text y="18" text-anchor="middle" font-family="Inter" font-weight="800" font-size="50" fill="#FFF6E6">0</text></g>
  </svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s);
  const ly = sts.map((_, i) => q('.l' + i)), bub = animBubbles(svg), goldI = sts.indexOf('gold');
  const steam = [...Array(3)].map(() => mk('path', {}, q('.steam')));
  const spk = o.sprinkle ? [...Array(26)].map((_, i) => { const [x, y] = inBlob(.8); return { c: mk('circle', { r: 5 + rnd() * 4, fill: i % 2 ? '#fff6d8' : '#dcc184' }, q('.spk')), x, y, d: rnd() } }) : [];
  const tmp = q('.tmp'), tim = q('.tim'), gl = q('.gl');
  return (lt, D, t) => {
    const ent = eBack(p(lt, 0, .5));
    svg.style.opacity = clamp(p(lt, 0, .2));
    svg.style.transform = `translateY(${(1 - ent) * 90}px) scale(${o.zoom ? lerp(1, 1.1, p(lt, 0, D)) : 1})`;
    // cambios de estado
    const k1 = o.stateTo ? eInOut(p(lt, D * (o.stateTo2 ? .2 : .32), D * .16)) : 0, k2 = o.stateTo2 ? eInOut(p(lt, D * .6, D * .18)) : 0;
    if (ly[1]) { ly[1].style.opacity = k1; if (o.stateTo === 'sofrito') ly[1].style.transform = `scale(${lerp(.3, 1, eBack(p(lt, D * .2, .45)))})` }
    if (ly[2]) ly[2].style.opacity = k2;
    if (o.stateTo === 'dry') ly[0].style.opacity = 1 - k1;
    const gk = goldI < 0 ? 0 : goldI === 0 ? (o.stateTo === 'dry' ? 1 - k1 : 1) : k1;
    bub(t, gk * (o.bubbles || 1));
    if (gl) { const g = o.glint ? (lt % 1.6) / 1.1 : 2; gl.setAttribute('x', lerp(-160, 620, clamp(g))); gl.setAttribute('opacity', g < 1 ? .3 : 0) }
    // vapor
    const sv = (o.steam ?? 0) * (o.stateTo === 'gold' ? .3 + .7 * k1 : 1);
    steam.forEach((pp, i) => { pp.setAttribute('d', steamD(180 + i * 120, 150, i, t * 1.2, 250)); pp.setAttribute('opacity', (.16 + .08 * Math.sin(t * 1.4 + i)) * sv); pp.setAttribute('stroke-width', 16 + i * 4) });
    // grill
    if (o.grill) q('.grill').setAttribute('opacity', (.75 + .25 * Math.sin(t * 6)) * clamp(p(lt, .15, .4)));
    // pan rallado que cae
    spk.forEach(s => { const at = D * .56 + s.d * D * .2, k = p(lt, at, .35); s.c.setAttribute('cx', s.x); s.c.setAttribute('cy', s.y - (1 - k * k) * 330); s.c.setAttribute('opacity', k > 0 && k2 < .98 ? 1 : 0) });
    // secar: gotas y papel de cocina
    if (o.dry) { const dn = eInOut(p(lt, D * .3, D * .14)), up = eInOut(p(lt, D * .62, D * .14)), pat = Math.sin(lt * 14) * 8 * dn * (1 - up);
      q('.wet').setAttribute('opacity', clamp(p(lt, .1, .3)) * (1 - p(lt, D * .42, D * .12)));
      q('.paper').setAttribute('opacity', clamp(p(lt, D * .28, .15)) * (1 - p(lt, D * .72, .2)));
      q('.paper').setAttribute('transform', `translate(${300 + up * 800},${lerp(-260, 285, dn) + pat}) rotate(${lerp(-10, 4, dn)})`) }
    // cruz del error
    if (o.cross) { const k = p(lt, D * .52, .3); q('.cross').setAttribute('opacity', clamp(k * 2)); q('.cross').setAttribute('transform', `translate(300,280) scale(${lerp(1.6, 1, eOut(k))}) translate(-300,-280)`) }
    // temperatura
    if (o.temp) { const k = eBack(p(lt, .12, .4)), n = eOut(p(lt, .15, .8)); tmp.setAttribute('opacity', clamp(p(lt, .12, .2))); tmp.setAttribute('transform', `translate(40,110) scale(${lerp(.5, 1, k)})`);
      tmp.querySelector('text').textContent = Math.round(lerp(20, o.temp.to, n)) + '°' }
    // reloj
    if (o.timer) { const k0 = eBack(p(lt, .2, .4)), k = eInOut(p(lt, .35, D * .6)); tim.setAttribute('opacity', clamp(p(lt, .2, .2))); tim.setAttribute('transform', `translate(560,110) scale(${lerp(.5, 1, k0)})`);
      tim.querySelector('.arc').setAttribute('stroke-dashoffset', 603 * (1 - k)); tim.querySelector('text').textContent = Math.round(k * o.timer.to) + ' min' }
  };
};

// ---- PLATO: tres vieiras gratinadas sobre pizarra con sal gorda; una cuchara rompe el gratinado ----
ILL.plato = (box, o) => {
  const id = ++uid, T = o.top || 640, Wd = o.w || 1000, X = o.left ?? (1080 - Wd) / 2;
  let salt = ''; for (let i = 0; i < 150; i++) { const a = rnd() * 6.283, r = Math.sqrt(rnd()) * 400; salt += `<rect x="${(500 + r * Math.cos(a)).toFixed(0)}" y="${(450 + r * Math.sin(a)).toFixed(0)}" width="${(7 + rnd() * 7).toFixed(0)}" height="${(7 + rnd() * 6).toFixed(0)}" rx="2" fill="#fff" opacity="${(.35 + rnd() * .5).toFixed(2)}" transform="rotate(${(rnd() * 90).toFixed(0)} ${(500 + r * Math.cos(a)).toFixed(0)} ${(450 + r * Math.sin(a)).toFixed(0)})"/>` }
  const one = (tr, extra = '') => `<g transform="${tr}">${shellBase(id)}${LY.gold(id)}${extra}</g>`;
  const spoon = o.spoon ? `<ellipse class="hole" cx="392" cy="356" rx="92" ry="64" fill="#fbeed6" stroke="#9c5514" stroke-width="6" opacity="0" transform="rotate(16 392 356)"/><ellipse class="hole2" cx="386" cy="352" rx="56" ry="36" fill="#fff" stroke="#e6d0b8" stroke-width="4" opacity="0" transform="rotate(16 386 352)"/>
    <g class="spoon"><path d="M440,400 L760,640" stroke="url(#sp${id})" stroke-width="32" stroke-linecap="round" fill="none"/><path d="M440,400 L760,640" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none" opacity=".5" transform="translate(5,-8)"/>
    <ellipse cx="396" cy="366" rx="108" ry="72" fill="url(#sp${id})" stroke="#7d8690" stroke-width="5" transform="rotate(24 396 366)"/>
    <ellipse cx="392" cy="356" rx="80" ry="50" fill="#fff8ec" stroke="#e6d0b8" stroke-width="4" transform="rotate(16 392 356)"/>
    <ellipse cx="388" cy="340" rx="84" ry="50" fill="url(#gd${id})" stroke="#8a4a12" stroke-width="5" transform="rotate(16 388 340)"/>
    ${[...Array(16)].map((_, i) => `<circle cx="${330 + (i * 37) % 120}" cy="${312 + (i * 23) % 56}" r="${4 + i % 4}" fill="${i % 2 ? '#ffe9a6' : '#e39a2c'}"/>`).join('')}<rect x="372" y="330" width="14" height="7" rx="3" fill="#3f8a2a"/><rect x="420" y="352" width="14" height="7" rx="3" fill="#3f8a2a" transform="rotate(40 427 355)"/></g>` : '';
  box.innerHTML = `<svg viewBox="0 0 1000 900" style="position:absolute;left:${X}px;top:${T}px;width:${Wd}px;height:${Wd * .9}px;overflow:visible;transform-origin:50% 55%">
  <defs>${shellDefs(id)}<radialGradient id="pz${id}" cx=".4" cy=".3" r=".9"><stop offset="0" stop-color="#46545e"/><stop offset=".6" stop-color="#27323a"/><stop offset="1" stop-color="#141b20"/></radialGradient></defs>
  <ellipse cx="500" cy="500" rx="480" ry="440" fill="rgba(0,0,0,.45)"/>
  <ellipse cx="500" cy="460" rx="470" ry="430" fill="url(#pz${id})" stroke="#5c6b76" stroke-width="6"/><ellipse cx="500" cy="460" rx="440" ry="402" fill="none" stroke="#fff" stroke-width="3" opacity=".12"/>
  ${salt}
  ${one('translate(585,45) rotate(12 180 180) scale(.6)')}${one('translate(665,420) rotate(-10 180 180) scale(.5)')}
  <g class="big">${one('translate(35,235) scale(1.12)', spoon)}</g>
  <g class="pars"></g>
  <g class="steam" fill="none" stroke="#fff" stroke-linecap="round"></g></svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s), bub = animBubbles(svg), gls = [...svg.querySelectorAll('.gl')];
  const steam = [...Array(5)].map(() => mk('path', {}, q('.steam')));
  const pars = [...Array(22)].map((_, i) => { const a = rnd() * 6.283, r = Math.sqrt(rnd()); return { c: mk('rect', { width: 16, height: 8, rx: 3, fill: i % 3 ? '#4f9a33' : '#7fc24e' }, q('.pars')), x: 500 + r * 330 * Math.cos(a), y: 480 + r * 300 * Math.sin(a), d: i / 22, rot: rnd() * 360 } });
  const sp = q('.spoon'), ho = q('.hole'), ho2 = q('.hole2');
  return (lt, D, t) => {
    const ins = o.instant, ent = eBack(p(lt, 0, .5));
    svg.style.opacity = ins ? 1 : clamp(p(lt, 0, .2));
    svg.style.transform = ins ? `scale(${lerp(1, 1.08, p(lt, 0, 3))})` : `translateY(${(1 - ent) * 90}px) scale(${lerp(1, 1.05, p(lt, 0, 4))})`;
    bub(t, 1.6);
    gls.forEach((g, i) => { const k = ((lt + i * .5) % 1.8) / 1.1; g.setAttribute('x', lerp(-160, 620, clamp(k))); g.setAttribute('opacity', k < 1 ? .28 : 0) });
    steam.forEach((pp, i) => { pp.setAttribute('d', steamD(160 + i * 130, 300 + (i % 2) * 60, i, t * 1.3, 300)); pp.setAttribute('opacity', .2 + .08 * Math.sin(t * 1.4 + i)); pp.setAttribute('stroke-width', 18 + i * 4) });
    // perejil que cae (parte ya está en el plato en t=0)
    pars.forEach(s => { const at = ins ? -.5 + s.d * 2.2 : .2 + s.d * 1.6, k = p(lt, at, .5); s.c.setAttribute('opacity', k > 0 ? 1 : 0); s.c.setAttribute('transform', `translate(${s.x + (1 - k) * 30},${s.y - (1 - k * k) * 620}) rotate(${s.rot + (1 - k) * 260})`) });
    // la cuchara rompe el gratinado y levanta el bocado
    if (sp) { const k = ins ? .12 + .88 * eInOut(p(lt, .1, 1.3)) : eInOut(p(lt, .4, 1.4)), w = Math.sin(t * 3) * 5 * k;
      sp.setAttribute('transform', `translate(${95 * k},${-150 * k + w}) rotate(${-13 * k} 440 400)`); ho.setAttribute('opacity', clamp(k * 3)); ho2.setAttribute('opacity', clamp(k * 3)) }
  };
};

// ---- SARTÉN vista desde arriba: cebolla y jamón que se sofríen; vino que cae y reduce ----
ILL.sarten = (box, o) => {
  const id = ++uid, T = o.top || 770, PX = 400, PY = 320;
  box.innerHTML = `<svg viewBox="0 0 900 620" style="position:absolute;left:90px;top:${T}px;width:900px;height:620px;overflow:visible">
  <defs><radialGradient id="pn${id}" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#3a444c"/><stop offset=".8" stop-color="#1c2328"/><stop offset="1" stop-color="#39444c"/></radialGradient></defs>
  <ellipse cx="${PX}" cy="${PY + 40}" rx="300" ry="270" fill="rgba(0,0,0,.4)"/>
  <rect x="640" y="286" width="300" height="60" rx="30" fill="#11161a" stroke="#39444c" stroke-width="4" transform="rotate(-6 640 316)"/>
  <circle cx="${PX}" cy="${PY}" r="282" fill="#0d1215" stroke="#56646e" stroke-width="6"/><circle cx="${PX}" cy="${PY}" r="256" fill="url(#pn${id})"/>
  <circle class="oil" cx="${PX}" cy="${PY}" r="238" fill="#f2d470" opacity=".16"/>
  <circle class="liq" cx="${PX}" cy="${PY}" r="240" fill="#f3e08a" opacity="0"/>
  <g class="bits"></g>
  <g class="spat"><rect x="-40" y="-64" width="80" height="128" rx="26" fill="#d9a56a" stroke="#99683a" stroke-width="5"/><rect x="-15" y="-520" width="30" height="470" rx="15" fill="#c98f52" stroke="#99683a" stroke-width="5"/></g>
  <g class="wine" opacity="0"><path class="ws" fill="none" stroke="#f3e08a" stroke-width="16" stroke-linecap="round"/><g transform="translate(700,60) rotate(-62)"><path d="M-46,-70 L46,-70 L36,60 L-36,60Z" fill="rgba(255,255,255,.22)" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><path class="wl" d="M-42,-20 L42,-20 L36,60 L-36,60Z" fill="#f3e08a" opacity=".9"/></g></g>
  <g class="steam" fill="none" stroke="#fff" stroke-linecap="round"></g>
  ${dial('tim', 'rgba(255,246,230,.28)')}<circle class="arc" r="96" fill="none" stroke="#FFC94D" stroke-width="14" stroke-linecap="round" transform="rotate(-90)" stroke-dasharray="603" stroke-dashoffset="603"/><text y="18" text-anchor="middle" font-family="Inter" font-weight="800" font-size="50" fill="#FFF6E6">0</text></g>
  </svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s), bg = q('.bits');
  const bits = [...Array(120)].map((_, i) => { const a = rnd() * 6.283, r = Math.sqrt(rnd()) * 212, ham = i % 5 === 0, x = PX + r * Math.cos(a), y = PY + r * Math.sin(a), rot = rnd() * 180;
    const g = mk('g', {}, bg), e = mk('rect', ham ? { x: -13, y: -7, width: 26, height: 14, rx: 4, 'stroke-width': 2, stroke: '#7d241d' } : { x: -10, y: -9, width: 20, height: 18, rx: 6, 'stroke-width': 2, stroke: '#b98f4a' }, g); return { g, e, ham, x, y, rot, ph: rnd() * 6.28 } });
  const steam = [...Array(4)].map(() => mk('path', {}, q('.steam'))), tim = q('.tim');
  return (lt, D, t) => {
    svg.style.opacity = clamp(p(lt, 0, .2)); svg.style.transform = `translateY(${(1 - eBack(p(lt, 0, .5))) * 90}px)`;
    const ck = o.cooked ? 1 : eInOut(p(lt, D * .15, D * .65));
    bits.forEach(b => { b.g.setAttribute('transform', `translate(${b.x + Math.sin(t * 9 + b.ph) * 2.5},${b.y + Math.cos(t * 11 + b.ph) * 2.5}) rotate(${b.rot})`); b.e.setAttribute('fill', b.ham ? hexMix('#e2756c', '#b23a2c', ck) : hexMix('#fdf8e6', '#ecb650', ck)) });
    // espátula que remueve
    const sx = PX + 120 * Math.cos(t * 2.6), sy = PY + 70 * Math.sin(t * 2.6);
    q('.spat').setAttribute('transform', `translate(${sx},${sy}) rotate(${-52 + 8 * Math.sin(t * 2.6)})`); q('.spat').setAttribute('opacity', o.wine ? 0 : clamp(p(lt, .2, .3)));
    let sv = .5 + .4 * ck;
    if (o.wine) { const a0 = D * .2, k = p(lt, a0, D * .28), on = lt > a0 && k < 1; q('.wine').setAttribute('opacity', clamp(p(lt, a0 - .3, .25)) * (1 - p(lt, a0 + D * .3, .25)));
      q('.ws').setAttribute('d', `M646,86 Q${590 + Math.sin(t * 9) * 4},170 560,${lerp(110, 300, clamp(k * 5))}`); q('.ws').setAttribute('opacity', on ? 1 : 0);
      q('.wl').setAttribute('transform', `scale(1,${1 - k * .8})`);
      q('.liq').setAttribute('opacity', .6 * eOut(p(lt, a0 + .1, D * .25)) * (1 - .7 * eInOut(p(lt, D * .55, D * .4)))); sv = .4 + 1.1 * clamp(p(lt, a0 + .2, .4)) }
    steam.forEach((pp, i) => { pp.setAttribute('d', steamD(220 + i * 120, 220, i, t * 1.4, 260)); pp.setAttribute('opacity', (.14 + .07 * Math.sin(t * 1.4 + i)) * sv); pp.setAttribute('stroke-width', 18 + i * 4) });
    if (o.timer) { const k0 = eBack(p(lt, .2, .4)), k = eInOut(p(lt, .35, D * .6)); tim.setAttribute('opacity', clamp(p(lt, .2, .2))); tim.setAttribute('transform', `translate(96,96) scale(${lerp(.5, 1, k0)})`);
      tim.querySelector('.arc').setAttribute('stroke-dashoffset', 603 * (1 - k)); tim.querySelector('text').textContent = Math.round(k * o.timer.to) + ' min' }
  };
};
