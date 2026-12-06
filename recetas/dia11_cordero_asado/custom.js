// Día 11 · Cordero asado que se deshace — ilustraciones, escenas y fondo propios.
// Se ejecuta dentro de engine.html con acceso a sus helpers (mk, div, pop, p, lerp, eBack, eOut, eInOut, rnd, hexMix, steamD, md, chipHTML, ILL, SCENES…)

// ---- fondo: brasas que suben ----
const DECO = document.getElementById('deco');
const brasas = [...Array(30)].map(() => { const s = 4 + rnd() * 7; return { d: div('brasa', null, `width:${s}px;height:${s}px`, DECO), x: rnd() * 1080, y: rnd() * 1920, v: 50 + rnd() * 90, ph: rnd() * 6.28 } });
window.ON_RENDER = t => {
  for (const b of brasas) {
    const y = ((b.y - t * b.v) % 2000 + 2000) % 2000 - 40;
    b.d.style.transform = `translate(${b.x + Math.sin(t * 1.1 + b.ph) * 26}px,${y}px)`;
    b.d.style.opacity = (.2 + .4 * Math.abs(Math.sin(t * 1.7 + b.ph))) * Math.min(1, y / 500);
  }
};

// ---- escenas propias ----
// gancho: plato grande, título corto y distintivo "Día 11" pequeño en la esquina; todo visible en t=0
SCENES.gancho = ({ s, add }) => {
  add(s.badge, 'dia', '', { instant: true });
  add(md(s.title), 'c title hk', 'top:300px;padding:0 40px', { instant: true });
  add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1500px', { instant: true });
};
// cierre: el resultado otra vez + guardar / compartir en texto
SCENES.cierre = ({ s, add, anims }) => {
  add(md(s.title), 'c title', 'top:270px;padding:0 50px;font-size:104px', { at: .05, dy: 60 });
  const cw = add('', 'chips', 'left:50px;right:50px;top:530px', { at: 0, raw: true });
  const ch = div('chip cta', chipHTML(s.chip), null, cw); anims.push([ch, { at: .3, scale: .6, dy: 20 }]);
  add(md(s.sub), 'c sub', 'top:650px;padding:0 70px', { at: .5 });
};

// ---- paletilla ----
const PAL = {
  raw: { a: '#e8a3a0', b: '#b9545e', e: '#8a3742', hi: '#fff0ec', fat: '#f9ece2' },
  pale: { a: '#d2aa82', b: '#9c7048', e: '#6f4d30', hi: '#f5e1c8', fat: '#ecd6b6' },
  gold: { a: '#e89a34', b: '#8a3f12', e: '#57260a', hi: '#ffe09c', fat: '#f3b95c' },
  dry: { a: '#7a5642', b: '#463024', e: '#2b1c14', hi: '#9a7a66', fat: '#6b5040' }
};
const BODY = 'M170,360 C150,270 250,215 370,225 C470,230 540,262 610,300 C650,318 668,335 660,352 C650,378 600,392 540,418 C450,458 300,478 220,440 C185,422 172,395 170,360Z';
const CUTL = 'M0,0 L330,0 L315,260 L345,300 L318,340 L350,390 L322,430 L340,600 L0,600Z';
const CUTR = 'M330,0 L900,0 L900,600 L340,600 L322,430 L350,390 L318,340 L345,300 L315,260Z';
function crust(id, st) {
  const P = PAL[st]; let h = `<g><defs><radialGradient id="cr${id}${st}" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="${P.a}"/><stop offset="1" stop-color="${P.b}"/></radialGradient></defs>
  <path d="${BODY}" fill="url(#cr${id}${st})" stroke="${P.e}" stroke-width="7" stroke-linejoin="round"/><g clip-path="url(#bd${id})">
  <ellipse cx="400" cy="452" rx="250" ry="42" fill="${P.e}" opacity=".4"/>
  <ellipse cx="262" cy="292" rx="72" ry="24" fill="${P.fat}" opacity=".55" transform="rotate(-16 262 292)"/>
  <ellipse cx="452" cy="282" rx="62" ry="19" fill="${P.fat}" opacity=".5" transform="rotate(8 452 282)"/>
  <ellipse cx="540" cy="360" rx="50" ry="16" fill="${P.fat}" opacity=".45" transform="rotate(14 540 360)"/>`;
  for (let i = 0; i < 5; i++) h += `<path d="M${232 + i * 78},246 q22,84 -12,178" fill="none" stroke="${P.e}" stroke-width="5" opacity=".32" stroke-linecap="round"/>`;
  h += `<ellipse cx="300" cy="262" rx="92" ry="14" fill="${P.hi}" opacity=".55" transform="rotate(-12 300 262)"/><ellipse cx="480" cy="258" rx="48" ry="9" fill="${P.hi}" opacity=".5" transform="rotate(10 480 258)"/>`;
  if (st === 'gold') for (let i = 0; i < 16; i++) h += `<circle cx="${200 + (i * 97) % 420}" cy="${262 + (i * 53) % 150}" r="${3 + i % 4}" fill="#ffe7ae" opacity=".55"/>`;
  if (st === 'dry') for (let i = 0; i < 7; i++) { const x = 215 + i * 62, y = 262 + (i * 37) % 60; h += `<path d="M${x},${y} l14,34 l-16,26 l18,34 l-10,30" fill="none" stroke="#170d08" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" opacity=".85"/>` }
  if (st === 'raw') for (let i = 0; i < 26; i++) h += `<circle cx="${190 + (i * 89) % 440}" cy="${250 + (i * 61) % 170}" r="2.5" fill="#fff" opacity=".8"/>`; // sal
  return h + '</g></g>';
}
function interior(id) {
  let h = `<g><path d="${BODY}" fill="#cf9468" stroke="#8d5a3a" stroke-width="7"/><g clip-path="url(#bd${id})">`;
  for (let j = 0; j < 12; j++) h += `<path d="M150,${238 + j * 20} q130,${j % 2 ? -16 : 14} 260,0 t260,0" fill="none" stroke="${j % 2 ? '#a9683f' : '#ecc09a'}" stroke-width="6" opacity=".8"/>`;
  return h + '</g></g>';
}
function ajoG(parent, x, y, rot, cooked) {
  const outer = mk('g', {}, parent), g = mk('g', { transform: `translate(${x},${y}) rotate(${rot})` }, outer), c = cooked ? '#e9c27c' : '#f7efd9', d = cooked ? '#a9762c' : '#cdbf9f';
  mk('path', { d: 'M0,-30 C26,-24 30,14 0,30 C-30,14 -26,-24 0,-30Z', fill: c, stroke: d, 'stroke-width': 4 }, g);
  mk('path', { d: 'M0,-18 Q7,0 0,18', fill: 'none', stroke: d, 'stroke-width': 3, opacity: .7, 'stroke-linecap': 'round' }, g); return outer;
}
function romeroG(parent, x, y, rot, cooked) {
  const outer = mk('g', {}, parent), g = mk('g', { transform: `translate(${x},${y}) rotate(${rot})` }, outer), c = cooked ? '#55742c' : '#5f9a3e', d = cooked ? '#34491a' : '#3c6a26';
  mk('path', { d: 'M-70,0 Q0,-10 70,0', fill: 'none', stroke: d, 'stroke-width': 6, 'stroke-linecap': 'round' }, g);
  for (let i = 0; i < 9; i++) { const xx = -62 + i * 15, yy = -Math.sin((i + .5) / 9 * 3.14) * 5;
    mk('path', { d: `M${xx},${yy} l12,-24 M${xx},${yy} l12,22`, fill: 'none', stroke: c, 'stroke-width': 6, 'stroke-linecap': 'round' }, g) }
  return outer;
}

// ---- FUENTE de asar con la paletilla: estados, aluminio, cuchara que la deshace, hueso, reloj y temperatura ----
ILL.fuente = (box, o) => {
  const id = ++uid, T = o.top || 800, Wd = o.w || 900, X = o.left ?? (1080 - Wd) / 2, st0 = o.state || 'gold', cooked = st0 !== 'raw';
  const wineJ = st0 === 'raw';
  box.innerHTML = `<svg viewBox="0 0 900 600" style="position:absolute;left:${X}px;top:${T}px;width:${Wd}px;height:${Wd * 2 / 3}px;overflow:visible;transform-origin:50% 55%">
  <defs><linearGradient id="tr${id}" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#4a5059"/><stop offset=".5" stop-color="#2a2e35"/><stop offset="1" stop-color="#16181c"/></linearGradient>
  <radialGradient id="ju${id}" cx=".45" cy=".4" r=".75"><stop offset="0" stop-color="${wineJ ? '#efe19a' : '#c9792a'}"/><stop offset="1" stop-color="${wineJ ? '#b9a04a' : '#6a310e'}"/></radialGradient>
  <linearGradient id="fo${id}" x1="0" x2="1" y1="0" y2=".6"><stop offset="0" stop-color="#9aa3ad"/><stop offset=".22" stop-color="#eef2f5"/><stop offset=".45" stop-color="#a7b0ba"/><stop offset=".7" stop-color="#e3e8ed"/><stop offset="1" stop-color="#858e98"/></linearGradient>
  <linearGradient id="sp${id}" x1="0" x2="1"><stop offset="0" stop-color="#aab2ba"/><stop offset=".45" stop-color="#f4f6f8"/><stop offset="1" stop-color="#9099a2"/></linearGradient>
  <clipPath id="bd${id}"><path d="${BODY}"/></clipPath><clipPath id="cl${id}"><path d="${CUTL}"/></clipPath><clipPath id="cr_${id}"><path d="${CUTR}"/></clipPath>
  <clipPath id="fc${id}"><rect class="fr" x="0" y="100" width="900" height="520"/></clipPath></defs>
  <ellipse cx="450" cy="566" rx="440" ry="44" fill="rgba(0,0,0,.5)"/>
  <ellipse class="glow" cx="450" cy="560" rx="470" ry="70" fill="#ff7a1a" opacity="0"/>
  <rect x="-14" y="322" width="80" height="78" rx="22" fill="#1d2026"/><rect x="834" y="322" width="80" height="78" rx="22" fill="#1d2026"/>
  <rect x="30" y="170" width="840" height="390" rx="110" fill="url(#tr${id})" stroke="#5b626c" stroke-width="6"/>
  <rect x="72" y="204" width="756" height="318" rx="84" fill="#111316"/>
  <rect class="juice" x="84" y="216" width="732" height="294" rx="74" fill="url(#ju${id})"/>
  <ellipse class="jh" cx="330" cy="246" rx="170" ry="12" fill="#fff" opacity=".16"/>
  <g class="aro"></g>
  <g class="bone"><g transform="rotate(-5 600 337)"><rect x="470" y="322" width="322" height="30" rx="15" fill="#f3ead8" stroke="#cdbf9f" stroke-width="4"/><circle cx="796" cy="322" r="22" fill="#f3ead8" stroke="#cdbf9f" stroke-width="4"/><circle cx="796" cy="350" r="20" fill="#f3ead8" stroke="#cdbf9f" stroke-width="4"/><rect x="760" y="326" width="40" height="22" fill="#f3ead8"/><rect x="490" y="328" width="270" height="7" rx="3" fill="#fff" opacity=".6"/></g></g>
  <g class="meat"></g><g class="top"></g>
  <g class="cross" opacity="0"><path d="M250,236 L640,470 M640,236 L250,470" fill="none" stroke="#ff4a3d" stroke-width="34" stroke-linecap="round"/></g>
  <g class="wine" opacity="0"><path class="ws" fill="none" stroke="#f3e08a" stroke-width="16" stroke-linecap="round"/><g transform="translate(760,70) rotate(-62)"><path d="M-46,-70 L46,-70 L36,60 L-36,60Z" fill="rgba(255,255,255,.22)" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><path class="wl" d="M-42,-20 L42,-20 L36,60 L-36,60Z" fill="#f3e08a" opacity=".9"/></g></g>
  <g class="foil" clip-path="url(#fc${id})"><rect x="20" y="150" width="860" height="426" rx="76" fill="url(#fo${id})" stroke="#f6f8fa" stroke-width="5"/><g class="crk"></g><ellipse cx="380" cy="300" rx="260" ry="70" fill="#fff" opacity=".22" transform="rotate(-8 380 300)"/><rect x="38" y="168" width="824" height="390" rx="62" fill="none" stroke="#7d8690" stroke-width="5" stroke-dasharray="16 10" opacity=".7"/></g>
  <g class="steam" fill="none" stroke="#fff" stroke-linecap="round"></g>
  <g class="tmp" opacity="0"><circle r="96" fill="rgba(18,8,6,.92)" stroke="${o.temp?.color || '#FFC857'}" stroke-width="12"/><text y="14" text-anchor="middle" font-family="Fraunces" font-weight="800" font-size="66" fill="${o.temp?.color || '#FFC857'}">0</text><text y="54" text-anchor="middle" font-family="Inter" font-weight="800" font-size="24" fill="#FFF3E0" letter-spacing="2">HORNO</text></g>
  <g class="tim" opacity="0"><circle r="96" fill="rgba(18,8,6,.92)" stroke="rgba(255,243,224,.28)" stroke-width="14"/><circle class="arc" r="96" fill="none" stroke="#FFC857" stroke-width="14" stroke-linecap="round" transform="rotate(-90)" stroke-dasharray="603" stroke-dashoffset="603"/><text y="22" text-anchor="middle" font-family="Fraunces" font-weight="800" font-size="62" fill="#FFF3E0">0</text></g>
  </svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s);
  // aromáticos
  const aro = [];
  if (o.aromatics) {
    [[132, 300, 20], [150, 430, -30], [310, 492, 80], [735, 425, 40], [700, 248, -15]].forEach(([x, y, r]) => aro.push(ajoG(q('.aro'), x, y, r, cooked)));
    aro.push(romeroG(q('.aro'), 560, 482, -8, cooked)); aro.push(romeroG(q('.top'), 470, 318, 14, cooked));
  }
  // carne
  const meat = q('.meat'); let chunk = null, spoon = null, strands = [], hole = null, drips = [], over = null;
  if (o.shred) {
    meat.innerHTML = interior(id) + `<ellipse class="hole" cx="252" cy="350" rx="74" ry="96" fill="#7c4a2c" opacity="0"/><g clip-path="url(#cr_${id})">${crust(id, st0)}</g><g class="str" fill="none" stroke-linecap="round"></g>
    <g class="spoon"><path d="M150,372 L-190,150" stroke="url(#sp${id})" stroke-width="34" stroke-linecap="round" fill="none"/><path d="M150,372 L-190,150" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none" opacity=".5" transform="translate(4,-9)"/>
    <ellipse cx="244" cy="392" rx="128" ry="70" fill="url(#sp${id})" stroke="#7d8690" stroke-width="5" transform="rotate(14 244 392)"/></g>
    <g class="chunk"><g clip-path="url(#cl${id})">${interior(id)}</g><g clip-path="url(#cl${id})" transform="translate(-9,-7)">${crust(id, st0)}</g></g><g class="drp"></g>`;
    chunk = q('.chunk'); spoon = q('.spoon'); hole = q('.hole');
    strands = [...Array(6)].map((_, j) => ({ pth: mk('path', { stroke: j % 2 ? '#b87446' : '#e2ac7c' }, q('.str')), y: 262 + j * 31, x: [318, 342, 322, 346, 326, 336][j] }));
    drips = [...Array(4)].map((_, i) => ({ c: mk('ellipse', { rx: 7, ry: 10, fill: '#f0b04e' }, q('.drp')), i }));
  } else {
    meat.innerHTML = (o.stateTo ? crust(id, o.stateTo) : '') + `<g class="over">${crust(id, st0)}</g>`; over = q('.over');
  }
  // aluminio: arrugas
  const crk = q('.crk');
  for (let i = 0; i < 46; i++) { const x = 60 + rnd() * 780, y = 180 + rnd() * 360; let d = `M${x.toFixed(0)},${y.toFixed(0)}`; for (let k = 0; k < 3; k++) d += ` l${(rnd() * 90 - 45).toFixed(0)},${(rnd() * 60 - 30).toFixed(0)}`;
    mk('path', { d, fill: 'none', stroke: i % 2 ? '#fff' : '#5f6871', 'stroke-width': 3, opacity: i % 2 ? .6 : .35, 'stroke-linejoin': 'round' }, crk) }
  if (!o.foil) q('.foil').setAttribute('opacity', 0);
  const steam = [...Array(4)].map(() => mk('path', {}, q('.steam')));
  const tmp = q('.tmp'), tim = q('.tim');
  const tf = (x, y, k) => { const a = -16 * k * Math.PI / 180, cx = 250, cy = 350, dx = x - cx, dy = y - cy; return [cx + dx * Math.cos(a) - dy * Math.sin(a) - 66 * k, cy + dx * Math.sin(a) + dy * Math.cos(a) - 128 * k] };
  return (lt, D, t) => {
    const ins = o.instant, ent = eBack(p(lt, 0, .5));
    svg.style.opacity = ins ? 1 : clamp(p(lt, 0, .2));
    svg.style.transform = ins ? `scale(${lerp(1, 1.07, p(lt, 0, 3.2))})` : `translateY(${(1 - ent) * 90}px) scale(${o.shred ? lerp(1, 1.05, p(lt, 0, 4)) : 1})`;
    // aluminio
    let fk = 0;
    if (o.foil === 'on') fk = 1; else if (o.foil === 'cover') fk = eInOut(p(lt, D * .22, D * .4)); else if (o.foil === 'off') fk = 1 - eInOut(p(lt, D * .1, D * .28));
    if (o.foil) q('.fr').setAttribute('width', 900 * fk);
    // vapor
    const sv = (o.steam ?? 0) * (1 - fk * .8);
    steam.forEach((pp, i) => { pp.setAttribute('d', steamD(230 + i * 140, 250, i, t * 1.2, 250)); pp.setAttribute('opacity', (.16 + .08 * Math.sin(t * 1.4 + i)) * sv); pp.setAttribute('stroke-width', 18 + i * 4) });
    if (o.glow) q('.glow').setAttribute('opacity', (.3 + .12 * Math.sin(t * 5)) * clamp(p(lt, .2, .6)));
    // cambio de estado (dorar / secar)
    if (over && o.stateTo) over.setAttribute('opacity', 1 - eInOut(p(lt, D * .3, D * .45)));
    // aromáticos que caen
    aro.forEach((g, i) => { if (o.aromatics !== 'drop') return; const at = D * .22 + i * .1, k = p(lt, at, .35); g.setAttribute('opacity', k > 0 ? 1 : 0); g.setAttribute('transform', `translate(0,${(1 - eOut(k)) * -300})`) });
    // vino
    if (o.wine) { const a0 = D * .45, k = p(lt, a0, D * .3), on = lt > a0 && k < 1; q('.wine').setAttribute('opacity', clamp(p(lt, a0 - .3, .25)) * (1 - p(lt, D * .9, .2)));
      q('.ws').setAttribute('d', `M706,96 Q${660 + Math.sin(t * 9) * 4},180 652,${lerp(120, 330, clamp(k * 5))}`); q('.ws').setAttribute('opacity', on ? 1 : 0);
      q('.wl').setAttribute('transform', `scale(1,${1 - k * .8})`); q('.juice').setAttribute('opacity', eOut(p(lt, a0 + .15, D * .3))); q('.jh').setAttribute('opacity', .16 * eOut(p(lt, a0 + .15, D * .3))) }
    // hueso que sale limpio
    if (o.bone === 'pull') { const k = eBack(p(lt, D * .32, .8)); q('.bone').setAttribute('transform', `translate(${k * 175},${-k * 26}) rotate(${-k * 5} 640 340)`) }
    // cruz del error
    if (o.cross) { const k = p(lt, D * .52, .3); q('.cross').setAttribute('opacity', clamp(k * 2)); q('.cross').setAttribute('transform', `translate(445,353) scale(${lerp(1.6, 1, eOut(k))}) translate(-445,-353)`) }
    // temperatura
    if (o.temp) { const k = eBack(p(lt, .12, .4)), n = eOut(p(lt, .15, .8)); tmp.setAttribute('opacity', clamp(p(lt, .12, .2))); tmp.setAttribute('transform', `translate(160,160) scale(${lerp(.5, 1, k)})`);
      tmp.querySelector('text').textContent = Math.round(lerp(20, o.temp.to, n)) + '°' }
    // reloj
    if (o.timer) { const k0 = eBack(p(lt, .2, .4)), k = eInOut(p(lt, .35, D * .6)); tim.setAttribute('opacity', clamp(p(lt, .2, .2))); tim.setAttribute('transform', `translate(748,160) scale(${lerp(.5, 1, k0)})`);
      tim.querySelector('.arc').setAttribute('stroke-dashoffset', 603 * (1 - k)); const v = k * o.timer.to;
      tim.querySelector('text').textContent = o.timer.unit === 'h' ? (k >= 1 ? o.timer.to + ' h' : Math.floor(v) + ':' + String(Math.floor((v % 1) * 60)).padStart(2, '0')) : Math.round(v) + o.timer.unit }
    // cuchara que deshace la carne
    if (o.shred) {
      const k = ins ? .2 + .8 * eInOut(p(lt, 0, 1.5)) : eInOut(p(lt, .3, 1.5)), w = Math.sin(t * 3.2) * 5 * k;
      const trf = `translate(${-66 * k},${-128 * k + w}) rotate(${-16 * k} 250 350)`;
      chunk.setAttribute('transform', trf); spoon.setAttribute('transform', trf); hole.setAttribute('opacity', .5 * k);
      strands.forEach((s, j) => { const [bx, by] = tf(s.x - 6, s.y, k), snap = j % 3 === 1 ? 0 : p(k, .55 + j * .06, .2);
        s.pth.setAttribute('d', `M${s.x + 6},${s.y} Q${(s.x + bx) / 2 + 10},${(s.y + by + w) / 2 + 26 * k} ${bx},${by + w}`);
        s.pth.setAttribute('stroke-width', lerp(13, 4, k)); s.pth.setAttribute('opacity', k < .04 ? 0 : 1 - snap) });
      drips.forEach(d => { const ph = (t * 1.1 + d.i * .27) % 1, [x, y] = tf(215 + d.i * 34, 446, k); d.c.setAttribute('cx', x); d.c.setAttribute('cy', y + w + ph * ph * 130 * k); d.c.setAttribute('opacity', (1 - ph) * clamp(k * 2 - .3)) });
    }
  };
};

// ---- COLÁGENO → GELATINA: las fibras de la carne, atadas por bandas blancas que se funden ----
ILL.colageno = (box, o) => {
  const T = o.top || 660;
  box.innerHTML = `<svg viewBox="0 0 900 560" style="position:absolute;left:90px;top:${T}px;width:900px;height:560px;overflow:visible"><g class="fib"></g><g class="col"></g><g class="gel"></g></svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s);
  const fib = [...Array(5)].map((_, i) => { const g = mk('g', {}, q('.fib'));
    mk('rect', { x: 90, y: -27, width: 720, height: 54, rx: 27, fill: i % 2 ? '#b9523f' : '#c9634a', stroke: '#7a2f22', 'stroke-width': 4 }, g);
    mk('rect', { x: 120, y: -15, width: 660, height: 8, rx: 4, fill: '#fff', opacity: .25 }, g); return g });
  const bands = [200, 370, 540, 710].map(x => mk('path', { fill: 'none', stroke: '#fff6e6', 'stroke-width': 26, 'stroke-linecap': 'round' }, q('.col')));
  const gel = [...Array(22)].map((_, i) => ({ c: mk('ellipse', { rx: 9 + (i % 3) * 3, ry: 12 + (i % 3) * 4, fill: '#FFC857', stroke: '#c88a1e', 'stroke-width': 2 }, q('.gel')), x: [200, 370, 540, 710][i % 4] + rnd() * 50 - 25, y0: 150 + rnd() * 260, d: rnd() }));
  const t1 = div('tag11', 'colágeno', `left:230px;top:${T + 30}px;background:#fff6e6;color:#2a120a`, box), t2 = div('tag11', 'gelatina', `left:610px;top:${T + 30}px;background:#FFC857;color:#2a120a`, box);
  return (lt, D, t) => {
    svg.style.opacity = clamp(p(lt, 0, .2)); svg.style.transform = `translateY(${(1 - eBack(p(lt, 0, .5))) * 80}px)`;
    const k = eInOut(p(lt, D * .28, D * .4)), gap = lerp(60, 82, k), y0 = 300 - gap * 2;
    fib.forEach((g, i) => g.setAttribute('transform', `translate(${Math.sin(t * 2 + i) * 10 * k},${y0 + i * gap + Math.sin(t * 2.6 + i * 1.3) * 7 * k})`));
    bands.forEach((b, i) => { const x = [200, 370, 540, 710][i]; b.setAttribute('d', `M${x},${y0 - 44} q16,${gap} 0,${gap * 2} t0,${gap * 2 + 88 - gap * 0}`); b.setAttribute('opacity', 1 - p(k, .05 + i * .12, .5)); b.setAttribute('stroke', hexMix('#fff6e6', '#FFC857', clamp(k * 1.5))) });
    gel.forEach(g => { const kk = p(k, .15 + g.d * .5, .3), fall = (t * .5 + g.d) % 1; g.c.setAttribute('cx', g.x); g.c.setAttribute('cy', g.y0 + fall * 70 * kk); g.c.setAttribute('opacity', kk * (1 - fall * .6)) });
    pop(t1, lt, .25, { scale: .6, dy: 20 }); t1.style.opacity = clamp(p(lt, .25, .2)) * (1 - k * .75);
    pop(t2, lt, D * .45, { scale: .6, dy: 20 });
  };
};
