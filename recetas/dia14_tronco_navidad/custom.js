// Día 14 · Tronco de Navidad que no se rompe al enrollar — ilustraciones, escenas y fondo propios.
// Se ejecuta dentro de engine.html con acceso a sus helpers (mk, div, pop, p, lerp, eBack, eOut, eInOut, rnd, hexMix, steamD, md, chipHTML, ILL, SCENES…)

// ---- fondo: luces de guirnalda desenfocadas ----
const DECO = document.getElementById('deco');
const luces = [...Array(16)].map((_, i) => { const s = 70 + rnd() * 130, c = ['#FFD27A', '#E5484D', '#7fd6a0', '#fff3d6'][i % 4];
  return { d: div('luz14', null, `width:${s}px;height:${s}px;background:${c}`, DECO), x: rnd() * 1080, y: rnd() * 1920, s, ph: rnd() * 6.28 } });
window.ON_RENDER = t => {
  for (const l of luces) {
    l.d.style.transform = `translate(${l.x - l.s / 2 + Math.sin(t * .4 + l.ph) * 22}px,${l.y - l.s / 2 + Math.cos(t * .3 + l.ph) * 16}px)`;
    l.d.style.opacity = .1 + .09 * Math.sin(t * 1.6 + l.ph);
  }
};

// ---- escenas propias ----
// gancho: tronco grande, título corto y distintivo "Día 14" pequeño en la esquina; todo visible en t=0
SCENES.gancho = ({ s, add }) => {
  add(s.badge, 'dia', '', { instant: true });
  add(md(s.title), 'c title hk', 'top:300px;padding:0 40px', { instant: true });
  add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1500px', { instant: true });
};
// cierre: el resultado otra vez + guardar / seguir en texto
SCENES.cierre = ({ s, add, anims }) => {
  add(md(s.title), 'c title', 'top:270px;padding:0 50px;font-size:108px', { at: .05, dy: 60 });
  const cw = add('', 'chips', 'left:50px;right:50px;top:540px', { at: 0, raw: true });
  const ch = div('chip cta', chipHTML(s.chip), null, cw); anims.push([ch, { at: .3, scale: .6, dy: 20 }]);
  add(md(s.sub), 'c sub', 'top:660px;padding:0 70px', { at: .5 });
};

const SPONGE = '#9a643c', SP_D = '#6e4226', CREAM = '#fff6e6', GAN_A = '#8a5431', GAN_B = '#371b0d', BG14 = '#0c2e22';
const tag14 = (box, emo, txt, style) => div('tag14', `<span class="emo">${emo}</span>${txt}`, style, box);
function espiral(cx, cy, rx, ry, turns, w) {
  let d = ''; for (let i = 0; i <= 60; i++) { const u = i / 60, a = u * turns * 6.283 + 1.2, r = .14 + u * .7; d += (i ? ' L' : 'M') + (cx + Math.cos(a) * r * rx).toFixed(1) + ',' + (cy + Math.sin(a) * r * ry).toFixed(1) }
  return `<path d="${d}" fill="none" stroke="${CREAM}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
}
const cara = (cx, cy, rx, ry, w, ring = GAN_B) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${SPONGE}" stroke="${ring}" stroke-width="12"/>${espiral(cx, cy, rx, ry, 2.3, w)}`;

// ---- TRONCO terminado: corteza de ganache rayada, cara con la espiral de nata, rama, acebo, azúcar glas y una rebanada que se separa ----
ILL.tronco = (box, o) => {
  const id = ++uid, T = o.top || 800, Wd = o.w || 900, X = o.left ?? (1080 - Wd) / 2, XE = o.slice ? 632 : 700, cover = o.mode === 'cover';
  const bodyD = `M150,240 L${XE},240 A62,120 0 0 1 ${XE},480 L150,480 A56,120 0 0 1 150,240Z`;
  const sliceD = 'M632,240 L700,240 A62,120 0 0 1 700,480 L632,480 A62,120 0 0 1 632,240Z';
  let lines = '';
  for (let j = 0; j < 9; j++) { const y = 256 + j * 26; let d = `M90,${y}`; for (let x = 90, i = 0; x < 780; x += 80, i++) d += ` q40,${(i + j) % 2 ? 9 : -9} 80,0`;
    lines += `<path d="${d}" fill="none" stroke="#2a130a" stroke-width="6" stroke-linecap="round" opacity=".8"/><path d="${d}" fill="none" stroke="#b9774a" stroke-width="3" stroke-linecap="round" opacity=".55" transform="translate(0,-6)"/>` }
  const LEAF = 'M0,0 C18,-30 46,-30 64,-9 C82,-30 108,-24 122,0 C108,24 82,30 64,9 C46,30 18,30 0,0Z';
  box.innerHTML = `<svg viewBox="0 0 900 600" style="position:absolute;left:${X}px;top:${T}px;width:${Wd}px;height:${Wd * 2 / 3}px;overflow:visible;transform-origin:50% 60%">
  <defs><linearGradient id="g${id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${GAN_A}"/><stop offset=".5" stop-color="#5c3119"/><stop offset="1" stop-color="${GAN_B}"/></linearGradient>
  <linearGradient id="b${id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#bd8454"/><stop offset="1" stop-color="#7d4f2e"/></linearGradient>
  <clipPath id="bd${id}"><path d="${bodyD}"/></clipPath><clipPath id="sl${id}"><path d="${sliceD}"/></clipPath>
  <clipPath id="wp${id}"><rect class="wp" x="60" y="100" width="800" height="430"/></clipPath><clipPath id="ln${id}"><rect class="lnr" x="60" y="100" width="800" height="430"/></clipPath></defs>
  <ellipse cx="450" cy="528" rx="446" ry="56" fill="rgba(0,0,0,.4)"/>
  <ellipse cx="450" cy="500" rx="436" ry="64" fill="#f4ecdc" stroke="#d2c19c" stroke-width="6"/><ellipse cx="450" cy="494" rx="368" ry="44" fill="#e7dcc4"/>
  <g class="stub"><g transform="rotate(-24 330 262)"><path d="M272,270 L272,150 A58,22 0 0 1 388,150 L388,270Z" fill="url(#g${id})" stroke="#241008" stroke-width="6"/>
    <path d="M296,170 q8,40 0,84 M330,176 q-8,40 0,80 M364,170 q8,40 0,84" fill="none" stroke="#2a130a" stroke-width="5" stroke-linecap="round" opacity=".7"/>
    <ellipse cx="330" cy="150" rx="58" ry="22" fill="${SPONGE}" stroke="${GAN_B}" stroke-width="9"/>${espiral(330, 150, 58, 22, 1.6, 6)}</g></g>
  <path d="${bodyD}" fill="url(#b${id})" stroke="${SP_D}" stroke-width="6"/>
  <g clip-path="url(#wp${id})"><path d="${bodyD}" fill="url(#g${id})" stroke="#241008" stroke-width="6"/>
    <g clip-path="url(#bd${id})"><g clip-path="url(#ln${id})">${lines}</g><ellipse cx="390" cy="262" rx="230" ry="11" fill="#fff" opacity=".13"/></g></g>
  ${cara(XE, 360, 62, 120, 12, SP_D)}<ellipse class="ring" cx="${XE}" cy="360" rx="62" ry="120" fill="none" stroke="${GAN_B}" stroke-width="12"/>
  <g class="sug" clip-path="url(#bd${id})"></g>
  ${o.slice ? `<g class="slice"><path d="${sliceD}" fill="url(#g${id})" stroke="#241008" stroke-width="6"/><g clip-path="url(#sl${id})">${lines}</g>${cara(700, 360, 62, 120, 12)}</g>` : ''}
  <g class="holly"><g transform="translate(478,246)"><path d="${LEAF}" fill="#2f9a55" stroke="#17613a" stroke-width="5" transform="rotate(-30)"/><path d="${LEAF}" fill="#3aa862" stroke="#17613a" stroke-width="5" transform="rotate(205)"/>
    <path d="M10,-6 L104,-58 M-10,4 L-108,48" stroke="#17613a" stroke-width="4" stroke-linecap="round" opacity=".7"/>
    <circle cx="0" cy="2" r="19" fill="#E5484D" stroke="#9c1f24" stroke-width="4"/><circle cx="30" cy="20" r="17" fill="#E5484D" stroke="#9c1f24" stroke-width="4"/><circle cx="2" cy="34" r="16" fill="#d93a40" stroke="#9c1f24" stroke-width="4"/>
    <circle cx="-6" cy="-5" r="5" fill="#fff" opacity=".7"/><circle cx="25" cy="13" r="4" fill="#fff" opacity=".7"/></g></g>
  <g class="fork" opacity="0"><g transform="rotate(22)"><rect x="-13" y="-330" width="26" height="250" rx="13" fill="#c9d0d6" stroke="#7d8690" stroke-width="4"/><path d="M-30,-40 Q-30,-96 0,-100 Q30,-96 30,-40Z" fill="#dfe4e8" stroke="#7d8690" stroke-width="4"/>
    ${[-24, -8, 8, 24].map(x => `<rect x="${x - 4}" y="-44" width="8" height="52" rx="4" fill="#dfe4e8" stroke="#7d8690" stroke-width="3"/>`).join('')}</g></g>
  <g class="fall"></g></svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s);
  const dust = [...Array(110)].map(() => ({ c: mk('circle', { cx: 160 + rnd() * (XE - 150), cy: 244 + rnd() * rnd() * 70, r: 3 + rnd() * 5, fill: '#fff' }, q('.sug')), d: rnd() }));
  const fall = [...Array(34)].map(() => ({ c: mk('circle', { r: 3 + rnd() * 4, fill: '#fff' }, q('.fall')), x: 130 + rnd() * 600, v: .35 + rnd() * .35, ph: rnd() }));
  const slice = q('.slice');
  return (lt, D, t) => {
    const ins = o.instant, ent = eBack(p(lt, 0, .5));
    svg.style.opacity = ins ? 1 : clamp(p(lt, 0, .2));
    svg.style.transform = ins ? `scale(${lerp(1, 1.07, p(lt, 0, 3.2))})` : `translateY(${(1 - ent) * 90}px) scale(${lerp(1, 1.04, p(lt, 0, 4))})`;
    let kw = 1, kl = 1, kd = 1, sp = clamp((ins ? .6 : .35) + lt * .22), fo = 1;
    if (cover) { kw = eInOut(p(lt, D * .08, D * .3)); kl = eInOut(p(lt, D * .42, D * .3)); kd = eBack(p(lt, D * .78, .4)); sp = p(lt, D * .82, D * .18); fo = clamp(p(lt, D * .78, .3)) }
    q('.wp').setAttribute('width', 800 * kw); q('.lnr').setAttribute('width', 800 * kl); q('.ring').setAttribute('opacity', kw > .9 ? 1 : 0);
    const fk = q('.fork'); fk.setAttribute('opacity', cover && kl > 0 && kl < 1 ? 1 : 0); fk.setAttribute('transform', `translate(${60 + 800 * kl},${300 + Math.sin(t * 14) * 8})`);
    q('.holly').setAttribute('transform', `translate(478,246) scale(${kd}) rotate(${Math.sin(t * 1.6) * 2.5}) translate(-478,-246)`);
    q('.stub').setAttribute('transform', `translate(330,262) scale(${cover ? clamp(kd) : 1}) translate(-330,-262)`);
    dust.forEach(d => d.c.setAttribute('opacity', .92 * clamp((sp - d.d * .85) / .12)));
    fall.forEach(f => { const ph = (t * f.v + f.ph) % 1; f.c.setAttribute('cx', f.x + Math.sin(t * 2 + f.ph * 9) * 10); f.c.setAttribute('cy', -230 + ph * 480); f.c.setAttribute('opacity', o.sugar ? fo * .9 * clamp(ph * 8) * clamp((1 - ph) * 6) : 0) });
    if (slice) { const k = ins ? .1 + .9 * eInOut(p(lt, .15, 1.3)) : eInOut(p(lt, .35, 1.3)); slice.setAttribute('transform', `translate(${k * 96},${k * 26}) rotate(${k * 12} 700 480)`) }
  };
};

// ---- ROLLO visto de perfil: la plancha de bizcocho que se enrolla (en frío se agrieta; en caliente, con su papel, no) ----
ILL.rollo = (box, o) => {
  const T = o.top || 780, mode = o.mode || 'hot', G = 430, A = 70, B = 830, L = B - A, r0 = 28, b = 9.5;
  const paper = mode === 'hot' || mode === 'memory';
  box.innerHTML = `<svg viewBox="0 0 900 560" style="position:absolute;left:90px;top:${T}px;width:900px;height:560px;overflow:visible">
  <ellipse cx="450" cy="508" rx="440" ry="26" fill="rgba(0,0,0,.4)"/>
  <rect x="24" y="${G + 24}" width="852" height="38" rx="14" fill="#c9a26b" stroke="#8a6a3c" stroke-width="5"/><rect x="50" y="${G + 32}" width="800" height="6" rx="3" fill="#fff" opacity=".25"/>
  <g class="mv"><g class="steam" fill="none" stroke="#fff" stroke-linecap="round"></g>
  <path class="pap" fill="none" stroke="#fbf7ee" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
  <path class="spo" fill="none" stroke="#8f5a36" stroke-width="42" stroke-linecap="round" stroke-linejoin="round"/>
  <path class="hi" fill="none" stroke="#b47a4e" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" opacity=".75"/>
  <path class="cre" fill="none" stroke="${CREAM}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>
  <g class="crk"></g>
  <g class="cross" opacity="0"><path d="M-110,-110 L110,110 M110,-110 L-110,110" fill="none" stroke="#ff4a3d" stroke-width="34" stroke-linecap="round"/></g>
  <g class="ok" opacity="0"><circle r="70" fill="#2f9a55" stroke="#fff6e6" stroke-width="8"/><path d="M-30,2 L-8,26 L34,-24" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/></g></g></svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s);
  const th = s => (-r0 + Math.sqrt(r0 * r0 + 2 * b * s)) / b;
  // camino de la plancha: tramo plano (A → punto de contacto) + espiral; off desplaza hacia fuera (papel) o hacia dentro (nata)
  const build = (k, off, flatTo = 1, spiral = true) => {
    const s = k * L, tm = th(s), cx = B - s, R = r0 + b * tm, cy = G - R; let d = '';
    if (cx > A + 1) d = `M${A},${G + off} L${(A + (cx - A) * flatTo).toFixed(1)},${G + off}`;
    if (spiral) { const N = Math.ceil(tm * 9) + 2; for (let i = 0; i <= N; i++) { const qq = tm * (1 - i / N), r = Math.max(2, r0 + b * qq + off), ph = Math.PI / 2 - (tm - qq);
      d += (d ? ' L' : 'M') + (cx + Math.cos(ph) * r).toFixed(1) + ',' + (cy + Math.sin(ph) * r).toFixed(1) } }
    return { d, cx, cy, R, tm, s };
  };
  const cracks = mode === 'crack' ? [210, 300, 385, 470, 560, 650, 720].map((u, i) => ({ u, g: mk('path', { fill: BG14, stroke: '#3b1e10', 'stroke-width': 3, 'stroke-linejoin': 'round' }, q('.crk')), w: 9 + (i * 5) % 7 })) : [];
  const steam = [...Array(4)].map(() => mk('path', {}, q('.steam')));
  let tA = null, tB = null;
  if (mode === 'crack') tA = tag14(box, '❄️', 'en frío', `left:120px;top:${T + 60}px;background:#cfe8ff;color:#0b2a1f`);
  if (mode === 'hot') tA = tag14(box, '🔥', 'recién horneado', `left:120px;top:${T + 60}px;background:#FFD27A;color:#0b2a1f`);
  if (mode === 'memory') { tA = tag14(box, '🔥', 'caliente: flexible', `left:120px;top:${T + 40}px;background:#FFD27A;color:#0b2a1f`); tB = tag14(box, '❄️', 'frío: ya tiene la curva', `left:120px;top:${T + 40}px;background:#cfe8ff;color:#0b2a1f`) }
  return (lt, D, t) => {
    svg.style.opacity = clamp(p(lt, 0, .2)); svg.style.transform = `translateY(${(1 - eBack(p(lt, 0, .5))) * 80}px)`;
    let k = 1, heat = 0, pk = paper ? 1 : 0, cf = 0, cs = false;
    if (mode === 'crack') k = eInOut(p(lt, D * .18, D * .42));
    if (mode === 'hot') { k = eInOut(p(lt, D * .22, D * .45)); heat = 1 }
    if (mode === 'memory') { k = lerp(1, .4, eInOut(p(lt, D * .45, D * .32))); heat = 1 - p(lt, D * .12, D * .25); pk = 1 - p(lt, D * .34, D * .1) }
    if (mode === 'fill') { const k1 = eInOut(p(lt, D * .04, D * .24)), k2 = eInOut(p(lt, D * .56, D * .32)); k = lerp(lerp(1, .02, k1), 1, k2); cf = eInOut(p(lt, D * .3, D * .22)); cs = k2 > 0 }
    k = Math.max(k, .004);
    const m = build(k, 0); q('.mv').setAttribute('transform', `translate(${k * 300},0)`); q('.spo').setAttribute('d', m.d); q('.hi').setAttribute('d', build(k, -7).d);
    q('.pap').setAttribute('d', build(k, 26).d); q('.pap').setAttribute('opacity', pk);
    q('.cre').setAttribute('d', cf > 0 ? build(k, -27, cs ? 1 : cf, cs).d : ''); q('.cre').setAttribute('opacity', cf > 0 ? 1 : 0);
    cracks.forEach(c => { const on = p(m.s, c.u + 30, 60); if (on <= 0) { c.g.setAttribute('opacity', 0); return }
      const qq = th(c.u), r = r0 + b * qq, ph = Math.PI / 2 - (m.tm - qq), w = c.w * 1.3 * eOut(on) / r, P = (rr, a) => (m.cx + Math.cos(a) * rr).toFixed(1) + ',' + (m.cy + Math.sin(a) * rr).toFixed(1);
      c.g.setAttribute('opacity', 1); c.g.setAttribute('d', `M${P(r + 23, ph - w)} L${P(r + 3, ph - w * .2)} L${P(r - 12, ph + w * .1)} L${P(r + 5, ph + w * .3)} L${P(r + 23, ph + w)}Z`) });
    steam.forEach((pp, i) => { const x = lerp(A + 90 + i * 150, m.cx - 60 + i * 40, k); pp.setAttribute('d', steamD(x, G - 30 - m.R * 1.6 * k, i, t * 1.2, 190)); pp.setAttribute('opacity', (.2 + .08 * Math.sin(t * 1.4 + i)) * heat); pp.setAttribute('stroke-width', 16 + i * 4) });
    if (mode === 'crack') { const kc = p(lt, D * .64, .3); q('.cross').setAttribute('opacity', clamp(kc * 2)); q('.cross').setAttribute('transform', `translate(${m.cx + 230},${m.cy - 70}) scale(${lerp(1.1, .6, eOut(kc))})`) }
    if (mode === 'hot' || mode === 'fill') { const kc = eBack(p(lt, D * (mode === 'hot' ? .7 : .9), .35)); q('.ok').setAttribute('opacity', clamp(kc * 2)); q('.ok').setAttribute('transform', `translate(${m.cx + 150},${m.cy - 80}) scale(${kc})`) }
    if (tA) pop(tA, lt, .25, { scale: .6, dy: 20 });
    if (tB) { tA.style.opacity = clamp(p(lt, .25, .2)) * (1 - p(lt, D * .38, .2)); pop(tB, lt, D * .42, { scale: .6, dy: 20 }) }
  };
};

// ---- BOL de cristal: huevos y azúcar que triplican al batir ('whip') o harina y cacao tamizados ('fold') ----
ILL.bol = (box, o) => {
  const id = ++uid, T = o.top || 720, whip = o.mode !== 'fold', BOWL = 'M184,170 Q196,512 450,512 Q704,512 716,170Z';
  box.innerHTML = `<svg viewBox="0 0 900 600" style="position:absolute;left:90px;top:${T}px;width:900px;height:600px;overflow:visible">
  <defs><clipPath id="bw${id}"><path d="${BOWL}"/></clipPath><linearGradient id="sv${id}" x1="0" x2="1"><stop offset="0" stop-color="#aab2ba"/><stop offset=".45" stop-color="#f4f6f8"/><stop offset="1" stop-color="#9099a2"/></linearGradient></defs>
  <ellipse cx="450" cy="540" rx="330" ry="34" fill="rgba(0,0,0,.4)"/>
  <ellipse cx="450" cy="170" rx="266" ry="34" fill="rgba(255,255,255,.08)" stroke="rgba(255,255,255,.5)" stroke-width="5"/>
  <g clip-path="url(#bw${id})"><rect class="bat" x="150" y="430" width="600" height="400"/><ellipse class="surf" cx="450" cy="430" rx="300" ry="20" fill="#fff" opacity=".28"/><g class="bub"></g></g>
  <g class="tool"></g>
  <g class="eggs"></g><g class="part"></g>
  <path d="${BOWL}" fill="rgba(255,255,255,.09)" stroke="rgba(255,255,255,.85)" stroke-width="7" stroke-linejoin="round"/>
  <path d="M236,220 Q244,400 330,470" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" opacity=".3"/>
  <ellipse cx="450" cy="170" rx="266" ry="34" fill="none" stroke="rgba(255,255,255,.9)" stroke-width="6" stroke-dasharray="836 836" stroke-dashoffset="0"/>
  <g class="sieve" opacity="0"><rect x="590" y="44" width="230" height="22" rx="11" fill="#5b3a25" stroke="#2a130a" stroke-width="4"/><path d="M300,56 A150,84 0 0 0 600,56Z" fill="rgba(255,255,255,.16)" stroke="url(#sv${id})" stroke-width="7"/>
    <path d="M330,56 Q340,118 400,134 M380,56 Q386,126 450,140 M450,56 L450,140 M520,56 Q514,126 450,140 M570,56 Q560,118 500,134 M316,90 L584,90 M352,118 L548,118" fill="none" stroke="#e8edf0" stroke-width="3" opacity=".7"/>
    <rect x="292" y="44" width="316" height="20" rx="10" fill="url(#sv${id})" stroke="#7d8690" stroke-width="4"/></g></svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s), tool = q('.tool');
  if (whip) tool.innerHTML = `<rect x="-13" y="-400" width="26" height="210" rx="13" fill="#C8352B" stroke="#7d1b15" stroke-width="4"/>${[50, 34, 16].map(rx => `<ellipse cx="0" cy="-95" rx="${rx}" ry="100" fill="none" stroke="url(#sv${id})" stroke-width="7"/>`).join('')}<line x1="0" y1="-195" x2="0" y2="5" stroke="url(#sv${id})" stroke-width="7"/>`;
  else tool.innerHTML = `<rect x="-11" y="-420" width="22" height="270" rx="11" fill="#c9a26b" stroke="#8a6a3c" stroke-width="4"/><path d="M-42,-160 L42,-160 L46,-20 Q46,10 14,10 L-28,10 Q-46,10 -46,-20Z" fill="#E5484D" stroke="#9c1f24" stroke-width="5" stroke-linejoin="round"/>`;
  const eggs = whip ? [...Array(4)].map((_, i) => mk('ellipse', { rx: 36, ry: 46, fill: '#fff3df', stroke: '#d9c3a0', 'stroke-width': 5 }, q('.eggs'))) : [];
  const part = [...Array(whip ? 40 : 90)].map(() => ({ c: mk('circle', { r: 3 + rnd() * 4 }, q('.part')), x: 330 + rnd() * 240, d: rnd() }));
  const bub = [...Array(18)].map(() => ({ c: mk('circle', { fill: 'none', stroke: '#fff', 'stroke-width': 3 }, q('.bub')), x: 250 + rnd() * 400, y: rnd() * 60, ph: rnd() }));
  const tg = whip ? tag14(box, '⏫', 'volumen ×3', `left:620px;top:${T + 40}px;background:#FFD27A;color:#0b2a1f`) : null;
  return (lt, D, t) => {
    svg.style.opacity = clamp(p(lt, 0, .2)); svg.style.transform = `translateY(${(1 - eBack(p(lt, 0, .5))) * 80}px)`;
    let lv, col;
    if (whip) { const k = eInOut(p(lt, D * .28, D * .5)); lv = lerp(432, 262, k); col = hexMix('#f0a93a', '#fbe6b0', k);
      eggs.forEach((e, i) => { const at = .12 + i * .13, kk = p(lt, at, .38); e.setAttribute('cx', 330 + i * 80); e.setAttribute('cy', lerp(-90, 430, kk * kk)); e.setAttribute('opacity', kk > 0 && kk < 1 ? 1 : 0) });
      part.forEach(f => { const at = .7 + f.d * .5, kk = p(lt, at, .4); f.c.setAttribute('fill', '#fff'); f.c.setAttribute('cx', f.x); f.c.setAttribute('cy', lerp(-40, lv, kk * kk)); f.c.setAttribute('opacity', kk > 0 && kk < 1 ? .95 : 0) });
      const on = clamp(p(lt, .9, .4)); tool.setAttribute('opacity', on); tool.setAttribute('transform', `translate(${450 + Math.cos(t * 11) * 120},${lv + 150 + Math.sin(t * 22) * 10}) rotate(${Math.cos(t * 11) * -14})`);
      pop(tg, lt, D * .66, { scale: .6, dy: 20 });
    } else { const k = eInOut(p(lt, D * .4, D * .45)); lv = 262; col = hexMix('#fbe6b0', '#74452a', k);
      const sv = q('.sieve'), sk = clamp(p(lt, .15, .25)) * (1 - p(lt, D * .62, .3)); sv.setAttribute('opacity', sk); sv.setAttribute('transform', `translate(${Math.sin(t * 20) * 9},${-30 + Math.abs(Math.sin(t * 20)) * 6})`);
      part.forEach(f => { const at = D * .1 + f.d * D * .48, kk = p(lt, at, .5); f.c.setAttribute('fill', f.d < .55 ? '#fffaf0' : '#5a3018'); f.c.setAttribute('cx', f.x + Math.sin(t * 20) * 6); f.c.setAttribute('cy', lerp(110, lv, kk * kk)); f.c.setAttribute('opacity', kk > 0 && kk < 1 ? 1 : 0) });
      const on = clamp(p(lt, D * .55, .3)); tool.setAttribute('opacity', on); tool.setAttribute('transform', `translate(${450 + Math.cos(t * 3.2) * 130},${lv + 120 + Math.sin(t * 3.2) * 30}) rotate(${Math.cos(t * 3.2) * -22})`);
    }
    q('.bat').setAttribute('y', lv); q('.bat').setAttribute('fill', col); q('.surf').setAttribute('cy', lv);
    bub.forEach(bb => { const ph = (t * .9 + bb.ph) % 1; bb.c.setAttribute('cx', bb.x); bb.c.setAttribute('cy', lv + 30 + bb.y); bb.c.setAttribute('r', 3 + ph * 8); bb.c.setAttribute('opacity', whip ? (1 - ph) * .5 * clamp(p(lt, 1, .5)) : 0) });
  };
};

// ---- HORNO: la plancha fina dentro, temperatura y reloj con cifras en Inter ----
ILL.horno = (box, o) => {
  const id = ++uid, T = o.top || 680;
  box.innerHTML = `<svg viewBox="0 0 900 640" style="position:absolute;left:90px;top:${T}px;width:900px;height:640px;overflow:visible">
  <defs><radialGradient id="hg${id}" cx=".5" cy=".65" r=".7"><stop offset="0" stop-color="#ff9a3c"/><stop offset=".6" stop-color="#b3410f"/><stop offset="1" stop-color="#3a1206"/></radialGradient>
  <linearGradient id="hb${id}" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#4a5059"/><stop offset=".5" stop-color="#2c3037"/><stop offset="1" stop-color="#191b1f"/></linearGradient></defs>
  <ellipse cx="450" cy="632" rx="420" ry="26" fill="rgba(0,0,0,.4)"/>
  <rect x="70" y="150" width="760" height="470" rx="44" fill="url(#hb${id})" stroke="#69717b" stroke-width="6"/>
  <rect x="130" y="210" width="640" height="330" rx="28" fill="#140a06" stroke="#0c0d0f" stroke-width="10"/>
  <rect class="glow" x="136" y="216" width="628" height="318" rx="24" fill="url(#hg${id})"/>
  <path class="res" d="M190,250 H710" stroke="#ffb347" stroke-width="10" stroke-linecap="round"/><path class="res" d="M190,510 H710" stroke="#ffb347" stroke-width="10" stroke-linecap="round"/>
  <path d="M136,420 H764" stroke="#8a929b" stroke-width="5"/><path d="M136,432 H764" stroke="#3b4047" stroke-width="3"/>
  <rect x="214" y="398" width="472" height="22" rx="7" fill="#7b838c" stroke="#3b4047" stroke-width="4"/>
  <rect class="spo" x="228" y="378" width="444" height="22" rx="9" stroke="#3b1e10" stroke-width="4"/>
  <rect class="spoh" x="244" y="382" width="412" height="6" rx="3" fill="#fff" opacity=".2"/>
  <path d="M170,222 L330,222 L230,530 L150,530Z" fill="#fff" opacity=".06"/>
  <rect x="250" y="566" width="400" height="20" rx="10" fill="#aab2ba" stroke="#5f6871" stroke-width="4"/>
  <g class="tmp" opacity="0"><circle r="118" fill="rgba(6,26,19,.95)" stroke="#FFD27A" stroke-width="12"/><text y="20" text-anchor="middle" font-family="Inter" font-weight="800" font-size="76" fill="#FFD27A">0</text><text y="64" text-anchor="middle" font-family="Inter" font-weight="800" font-size="26" fill="#FFF6E6" letter-spacing="2">HORNO</text></g>
  <g class="tim" opacity="0"><circle r="118" fill="rgba(6,26,19,.95)" stroke="rgba(255,246,230,.28)" stroke-width="14"/><circle class="arc" r="118" fill="none" stroke="#FFD27A" stroke-width="14" stroke-linecap="round" transform="rotate(-90)" stroke-dasharray="742" stroke-dashoffset="742"/><text y="20" text-anchor="middle" font-family="Inter" font-weight="800" font-size="76" fill="#FFF6E6">0</text><text y="64" text-anchor="middle" font-family="Inter" font-weight="800" font-size="26" fill="#FFD27A" letter-spacing="2">MIN</text></g></svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s), tmp = q('.tmp'), tim = q('.tim');
  return (lt, D, t) => {
    svg.style.opacity = clamp(p(lt, 0, .2)); svg.style.transform = `translateY(${(1 - eBack(p(lt, 0, .5))) * 80}px)`;
    const k = eInOut(p(lt, .4, D * .6)), h = lerp(20, 34, k);
    q('.glow').setAttribute('opacity', (.75 + .12 * Math.sin(t * 5)) * clamp(p(lt, .1, .5)));
    svg.querySelectorAll('.res').forEach(r => r.setAttribute('opacity', .7 + .3 * Math.sin(t * 6)));
    q('.spo').setAttribute('y', 398 - h); q('.spo').setAttribute('height', h + 2); q('.spo').setAttribute('fill', hexMix('#5a3520', '#96603a', k)); q('.spoh').setAttribute('y', 402 - h);
    const k0 = eBack(p(lt, .12, .4)), n = eOut(p(lt, .15, .7)); tmp.setAttribute('opacity', clamp(p(lt, .12, .2))); tmp.setAttribute('transform', `translate(200,110) scale(${lerp(.5, 1, k0)})`);
    tmp.querySelector('text').textContent = Math.round(lerp(20, o.temp || 180, n)) + '°';
    const k1 = eBack(p(lt, .3, .4)); tim.setAttribute('opacity', clamp(p(lt, .3, .2))); tim.setAttribute('transform', `translate(700,110) scale(${lerp(.5, 1, k1)})`);
    tim.querySelector('.arc').setAttribute('stroke-dashoffset', 742 * (1 - k)); tim.querySelector('text').textContent = Math.round(k * (o.timer || 10));
  };
};
