// Día 14 (versión larga) · Tronco de Navidad que no se rompe al enrollar — ilustraciones y fondo propios.
// Mismo formato que los días 7–10: escenas estándar del motor (hook, ingredients, step, timeline, outro).
// Regla de esta pieza: ninguna animación (azúcar, huevos, chorros, vapor, utensilios) pasa por encima de un texto.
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
  const FT = o.fallTop ?? -230;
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
    fall.forEach(f => { const ph = (t * f.v + f.ph) % 1; f.c.setAttribute('cx', f.x + Math.sin(t * 2 + f.ph * 9) * 10); f.c.setAttribute('cy', FT + ph * (250 - FT)); f.c.setAttribute('opacity', o.sugar ? fo * .9 * clamp(ph * 8) * clamp((1 - ph) * 6) : 0) });
    if (slice) { const k = ins ? .1 + .9 * eInOut(p(lt, .15, 1.3)) : eInOut(p(lt, .35, 1.3)); slice.setAttribute('transform', `translate(${k * 96},${k * 26}) rotate(${k * 12} 700 480)`) }
  };
};

// ---- ROLLO visto de perfil: la plancha de bizcocho que se enrolla (en frío se agrieta; en caliente, con su papel, no) ----
ILL.rollo = (box, o) => {
  const T = o.top || 780, mode = o.mode || 'hot', G = 430, A = 70, B = 830, L = B - A, r0 = 28, b = 9.5;
  const paper = mode === 'hot' || mode === 'memory';
  const TAGPOS = `left:0;right:0;margin:0 auto;width:max-content;top:${T + 540}px`;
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
  if (mode === 'crack') tA = tag14(box, '❄️', 'en frío', `${TAGPOS};background:#cfe8ff;color:#0b2a1f`);
  if (mode === 'hot') tA = tag14(box, '🔥', 'recién horneado', `${TAGPOS};background:#FFD27A;color:#0b2a1f`);
  if (mode === 'memory') { tA = tag14(box, '🔥', 'caliente: flexible', `${TAGPOS};background:#FFD27A;color:#0b2a1f`); tB = tag14(box, '❄️', 'frío: ya tiene la curva', `${TAGPOS};background:#cfe8ff;color:#0b2a1f`) }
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

// ---- BOL de cristal: 'whip' (huevos y azúcar que triplican), 'fold' (harina y cacao tamizados),
//      'ganache' (nata caliente sobre el chocolate troceado) y 'nata' (nata fría que se monta con el azúcar glas) ----
ILL.bol = (box, o) => {
  const id = ++uid, T = o.top || 720, mode = o.mode || 'whip', whip = mode === 'whip', fold = mode === 'fold', gan = mode === 'ganache', nata = mode === 'nata';
  const BOWL = 'M184,170 Q196,512 450,512 Q704,512 716,170Z', DF = o.dropFrom ?? -90;
  box.innerHTML = `<svg viewBox="0 0 900 600" style="position:absolute;left:90px;top:${T}px;width:900px;height:600px;overflow:visible">
  <defs><clipPath id="bw${id}"><path d="${BOWL}"/></clipPath><linearGradient id="sv${id}" x1="0" x2="1"><stop offset="0" stop-color="#aab2ba"/><stop offset=".45" stop-color="#f4f6f8"/><stop offset="1" stop-color="#9099a2"/></linearGradient></defs>
  <ellipse cx="450" cy="540" rx="330" ry="34" fill="rgba(0,0,0,.4)"/>
  <ellipse cx="450" cy="170" rx="266" ry="34" fill="rgba(255,255,255,.08)" stroke="rgba(255,255,255,.5)" stroke-width="5"/>
  <g class="steam" fill="none" stroke="#fff" stroke-linecap="round"></g>
  <rect class="stream" x="548" y="160" width="18" height="0" rx="9" fill="#fff6e6" opacity="0"/>
  <g clip-path="url(#bw${id})"><rect class="bat" x="150" y="430" width="600" height="400"/><g class="peaks"></g><ellipse class="surf" cx="450" cy="430" rx="300" ry="20" fill="#fff" opacity=".28"/><g class="bub"></g><g class="chunks"></g></g>
  <g class="tool"></g>
  <g class="eggs"></g><g class="part"></g>
  <path d="${BOWL}" fill="rgba(255,255,255,.09)" stroke="rgba(255,255,255,.85)" stroke-width="7" stroke-linejoin="round"/>
  <path d="M236,220 Q244,400 330,470" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" opacity=".3"/>
  <ellipse cx="450" cy="170" rx="266" ry="34" fill="none" stroke="rgba(255,255,255,.9)" stroke-width="6" stroke-dasharray="836 836" stroke-dashoffset="0"/>
  <g class="jug" opacity="0"><path d="M150,-66 q64,0 64,44 q0,44 -64,44" fill="none" stroke="#7d8690" stroke-width="16" stroke-linecap="round"/>
    <path d="M0,0 L26,-96 L150,-96 L150,34 Q150,54 130,54 L46,54 Q30,54 26,40Z" fill="#dfe4e8" stroke="#7d8690" stroke-width="6" stroke-linejoin="round"/>
    <path d="M44,-76 L132,-76 L132,30 L52,30Z" fill="#fff6e6" opacity=".9"/><path d="M48,-84 L48,30" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".7"/></g>
  <g class="sieve" opacity="0"><rect x="590" y="44" width="230" height="22" rx="11" fill="#5b3a25" stroke="#2a130a" stroke-width="4"/><path d="M300,56 A150,84 0 0 0 600,56Z" fill="rgba(255,255,255,.16)" stroke="url(#sv${id})" stroke-width="7"/>
    <path d="M330,56 Q340,118 400,134 M380,56 Q386,126 450,140 M450,56 L450,140 M520,56 Q514,126 450,140 M570,56 Q560,118 500,134 M316,90 L584,90 M352,118 L548,118" fill="none" stroke="#e8edf0" stroke-width="3" opacity=".7"/>
    <rect x="292" y="44" width="316" height="20" rx="10" fill="url(#sv${id})" stroke="#7d8690" stroke-width="4"/></g></svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s), tool = q('.tool');
  const WHISK = `<rect x="-13" y="-400" width="26" height="210" rx="13" fill="#C8352B" stroke="#7d1b15" stroke-width="4"/>${[50, 34, 16].map(rx => `<ellipse cx="0" cy="-95" rx="${rx}" ry="100" fill="none" stroke="url(#sv${id})" stroke-width="7"/>`).join('')}<line x1="0" y1="-195" x2="0" y2="5" stroke="url(#sv${id})" stroke-width="7"/>`;
  const SPAT = `<rect x="-11" y="-420" width="22" height="270" rx="11" fill="#c9a26b" stroke="#8a6a3c" stroke-width="4"/><path d="M-42,-160 L42,-160 L46,-20 Q46,10 14,10 L-28,10 Q-46,10 -46,-20Z" fill="#E5484D" stroke="#9c1f24" stroke-width="5" stroke-linejoin="round"/>`;
  tool.innerHTML = whip || nata ? WHISK : SPAT; tool.setAttribute('opacity', 0);
  const eggs = whip ? [...Array(4)].map(() => mk('ellipse', { rx: 36, ry: 46, fill: '#fff3df', stroke: '#d9c3a0', 'stroke-width': 5 }, q('.eggs'))) : [];
  const part = gan ? [] : [...Array(fold ? 90 : 40)].map(() => ({ c: mk('circle', { r: 3 + rnd() * 4 }, q('.part')), x: 330 + rnd() * 240, d: rnd() }));
  const bub = [...Array(18)].map(() => ({ c: mk('circle', { fill: 'none', stroke: '#fff', 'stroke-width': 3 }, q('.bub')), x: 250 + rnd() * 400, y: rnd() * 60, ph: rnd() }));
  const chunks = gan ? [...Array(18)].map((_, i) => ({ c: mk('rect', { width: 54, height: 36, rx: 7, fill: i % 3 ? '#3b1d0f' : '#4d2814', stroke: '#1f0e06', 'stroke-width': 4 }, q('.chunks')), x: 290 + (i % 6) * 54 + rnd() * 16, y: 462 - Math.floor(i / 6) * 34 + rnd() * 8, r: rnd() * 50 - 25, d: i / 18 })) : [];
  const steam = gan ? [...Array(3)].map(() => mk('path', {}, q('.steam'))) : [];
  const peaks = nata ? [...Array(7)].map((_, i) => mk('circle', { cx: 230 + i * 74, r: 44, fill: '#fffdf8' }, q('.peaks'))) : [];
  // marca «×3» a la derecha del bol, fuera del recorrido de las varillas
  const tg = whip ? tag14(box, '⏫', '×3', `left:850px;top:${T + 215}px;background:#FFD27A;color:#0b2a1f`) : null;
  return (lt, D, t) => {
    svg.style.opacity = clamp(p(lt, 0, .2)); svg.style.transform = `translateY(${(1 - eBack(p(lt, 0, .5))) * 80}px)`;
    let lv, col, bubOn = 0;
    if (whip) { const k = eInOut(p(lt, D * .28, D * .5)); lv = lerp(432, 262, k); col = hexMix('#f0a93a', '#fbe6b0', k); bubOn = .5 * clamp(p(lt, 1, .5));
      eggs.forEach((e, i) => { const at = .12 + i * .2, kk = p(lt, at, .38); e.setAttribute('cx', 330 + i * 80); e.setAttribute('cy', lerp(DF, 430, kk * kk)); e.setAttribute('opacity', kk > 0 && kk < 1 ? 1 : 0) });
      part.forEach(f => { const at = 1 + f.d * .6, kk = p(lt, at, .4); f.c.setAttribute('fill', '#fff'); f.c.setAttribute('cx', f.x); f.c.setAttribute('cy', lerp(Math.max(DF, -40), lv, kk * kk)); f.c.setAttribute('opacity', kk > 0 && kk < 1 ? .95 : 0) });
      const on = clamp(p(lt, 1.3, .4)); tool.setAttribute('opacity', on); tool.setAttribute('transform', `translate(${450 + Math.cos(t * 11) * 120},${lv + 150 + Math.sin(t * 22) * 10}) rotate(${Math.cos(t * 11) * -14})`);
      pop(tg, lt, D * .62, { scale: .6, dy: 20 });
    } else if (fold) { const k = eInOut(p(lt, D * .4, D * .45)); lv = 262; col = hexMix('#fbe6b0', '#74452a', k);
      const sv = q('.sieve'), sk = clamp(p(lt, .15, .25)) * (1 - p(lt, D * .5, .3)); sv.setAttribute('opacity', sk); sv.setAttribute('transform', `translate(${Math.sin(t * 20) * 9},${-30 + Math.abs(Math.sin(t * 20)) * 6})`);
      part.forEach(f => { const at = D * .08 + f.d * D * .4, kk = p(lt, at, .5); f.c.setAttribute('fill', f.d < .55 ? '#fffaf0' : '#5a3018'); f.c.setAttribute('cx', f.x + Math.sin(t * 20) * 6); f.c.setAttribute('cy', lerp(110, lv, kk * kk)); f.c.setAttribute('opacity', kk > 0 && kk < 1 ? 1 : 0) });
      const on = clamp(p(lt, D * .55, .3)); tool.setAttribute('opacity', on); tool.setAttribute('transform', `translate(${450 + Math.cos(t * 3.2) * 130},${lv + 120 + Math.sin(t * 3.2) * 30}) rotate(${Math.cos(t * 3.2) * -22})`);
    } else if (gan) { const pk = eInOut(p(lt, D * .44, D * .2)), mx = eInOut(p(lt, D * .8, D * .16)); lv = lerp(516, 366, pk); col = hexMix('#fff1dc', '#4a2413', mx);
      chunks.forEach(c => { const kk = p(lt, .15 + c.d * 1.1, .4), melt = p(lt, D * .68, D * .1); c.c.setAttribute('transform', `translate(${c.x},${lerp(40, c.y, kk * kk) + melt * 16}) rotate(${c.r * kk})`); c.c.setAttribute('opacity', kk > 0 ? 1 - melt : 0) });
      const jug = q('.jug'), ja = clamp(p(lt, D * .22, .3)) * (1 - p(lt, D * .66, .3)), tilt = eInOut(p(lt, D * .36, D * .08)) * (1 - eInOut(p(lt, D * .62, D * .05)));
      jug.setAttribute('opacity', ja); jug.setAttribute('transform', `translate(557,160) rotate(${-8 - tilt * 44})`);
      const pouring = lt > D * .42 && lt < D * .64; q('.stream').setAttribute('opacity', pouring ? 1 : 0); q('.stream').setAttribute('height', Math.max(0, lv - 148)); q('.stream').setAttribute('x', 548 + Math.sin(t * 30) * 1.5);
      steam.forEach((pp, i) => { pp.setAttribute('d', steamD(330 + i * 110, lv - 20, i, t * 1.2, 180)); pp.setAttribute('opacity', (.2 + .07 * Math.sin(t * 1.4 + i)) * pk * (1 - mx * .6)); pp.setAttribute('stroke-width', 14 + i * 4) });
      const on = clamp(p(lt, D * .79, .3)); tool.setAttribute('opacity', on); tool.setAttribute('transform', `translate(${450 + Math.cos(t * 3.4) * 120},${lv + 110 + Math.sin(t * 3.4) * 24}) rotate(${Math.cos(t * 3.4) * -20})`);
    } else { const k = eInOut(p(lt, D * .3, D * .5)); lv = lerp(440, 300, k); col = hexMix('#f3e7d2', '#fffdf8', k); bubOn = .35 * clamp(p(lt, .8, .4)) * (1 - k);
      part.forEach(f => { const at = .25 + f.d * .9, kk = p(lt, at, .4); f.c.setAttribute('fill', '#fff'); f.c.setAttribute('cx', f.x); f.c.setAttribute('cy', lerp(-40, lv, kk * kk)); f.c.setAttribute('opacity', kk > 0 && kk < 1 ? .95 : 0) });
      peaks.forEach((c, i) => { c.setAttribute('cy', lv + 30 - k * (22 + (i % 2) * 14) + Math.sin(t * 9 + i) * 3 * (1 - k)); c.setAttribute('opacity', k) });
      const on = clamp(p(lt, .7, .4)); tool.setAttribute('opacity', on); tool.setAttribute('transform', `translate(${450 + Math.cos(t * 11) * 120},${lv + 150 + Math.sin(t * 22) * 10}) rotate(${Math.cos(t * 11) * -14})`);
    }
    q('.bat').setAttribute('y', lv); q('.bat').setAttribute('fill', col); q('.surf').setAttribute('cy', lv); q('.surf').setAttribute('opacity', nata ? 0 : .28);
    bub.forEach(bb => { const ph = (t * .9 + bb.ph) % 1; bb.c.setAttribute('cx', bb.x); bb.c.setAttribute('cy', lv + 30 + bb.y); bb.c.setAttribute('r', 3 + ph * 8); bb.c.setAttribute('opacity', (1 - ph) * bubOn) });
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

// ---- BANDEJA vista desde arriba: la masa se extiende sobre el papel con la espátula; medidas en Inter ----
ILL.bandeja = (box, o) => {
  const id = ++uid, T = o.top || 700;
  box.innerHTML = `<svg viewBox="0 0 900 640" style="position:absolute;left:90px;top:${T}px;width:900px;height:640px;overflow:visible">
  <defs><clipPath id="bj${id}"><rect x="156" y="76" width="588" height="428" rx="14"/></clipPath><linearGradient id="bs${id}" x1="0" x2="1"><stop offset="0" stop-color="#aab2ba"/><stop offset=".45" stop-color="#f4f6f8"/><stop offset="1" stop-color="#9099a2"/></linearGradient></defs>
  <rect x="132" y="58" width="660" height="500" rx="36" fill="rgba(0,0,0,.4)"/>
  <rect x="120" y="40" width="660" height="500" rx="36" fill="#6a727c" stroke="#2c3037" stroke-width="6"/>
  <rect x="138" y="58" width="624" height="464" rx="24" fill="#3b4047"/>
  <rect x="148" y="68" width="604" height="444" rx="16" fill="#f6efe0" stroke="#d9cdb4" stroke-width="4"/>
  <g clip-path="url(#bj${id})"><ellipse class="mas" cx="450" cy="290" rx="0" ry="0" fill="#7d4c2e"/><g class="ras" fill="none" stroke="#96603a" stroke-width="7" stroke-linecap="round" opacity=".7"><path d="M190,150 H710 M190,220 H710 M190,290 H710 M190,360 H710 M190,430 H710"/></g>
    <ellipse class="bri" cx="360" cy="170" rx="170" ry="26" fill="#fff" opacity="0"/></g>
  <g fill="none" stroke="#FFD27A" stroke-width="5" stroke-linecap="round"><path d="M120,592 H780 M120,576 V608 M780,576 V608"/><path d="M826,40 V540 M810,40 H842 M810,540 H842"/></g>
  <g class="esp" opacity="0"><rect x="-12" y="-330" width="24" height="200" rx="12" fill="#c9a26b" stroke="#8a6a3c" stroke-width="4"/><path d="M-10,-140 L10,-140 L10,-100 L-10,-100Z" fill="#7d8690"/>
    <rect x="-30" y="-104" width="60" height="190" rx="12" fill="url(#bs${id})" stroke="#7d8690" stroke-width="4"/></g></svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s);
  const t40 = tag14(box, '', '40 cm', `left:${90 + 450 - 78}px;top:${T + 566}px;background:#FFD27A;color:#0b2a1f`);
  const t30 = tag14(box, '', '30 cm', `left:${90 + 826 - 78}px;top:${T + 262}px;background:#FFD27A;color:#0b2a1f`);
  const t1 = tag14(box, '📏', '1 cm de grosor', `left:0;right:0;margin:0 auto;width:max-content;top:${T + 262}px;background:#fff6e6;color:#0b2a1f`);
  return (lt, D, t) => {
    svg.style.opacity = clamp(p(lt, 0, .2)); svg.style.transform = `translateY(${(1 - eBack(p(lt, 0, .5))) * 80}px)`;
    const k = eInOut(p(lt, .35, D * .45)), out = p(lt, D * .58, .3);
    q('.mas').setAttribute('rx', 40 + k * 440); q('.mas').setAttribute('ry', 30 + k * 320); q('.mas').setAttribute('opacity', clamp(p(lt, .3, .2)));
    q('.ras').setAttribute('opacity', .7 * eInOut(p(lt, D * .5, D * .12))); q('.bri').setAttribute('opacity', .1 * k);
    const e = q('.esp'); e.setAttribute('opacity', clamp(p(lt, .35, .25)) * (1 - out));
    e.setAttribute('transform', `translate(${450 + Math.sin(lt * 3.4) * 210 * k},${330 + Math.cos(lt * 1.7) * 70 * k}) rotate(${Math.sin(lt * 3.4) * 14})`);
    pop(t40, lt, .5, { scale: .6, dy: 20 }); pop(t30, lt, .7, { scale: .6, dy: 20 }); pop(t1, lt, D * .66, { scale: .6, dy: 20 });
  };
};

// ---- SECUENCIA: varias ilustraciones seguidas dentro de una misma escena (from/to = fracción de la escena) ----
ILL.seq = (box, o) => {
  const parts = o.parts.map(pt => { const b = div('layer', null, null, box); return { b, f: ILL[pt.type](b, { top: o.top, ...pt }), from: pt.from, to: pt.to } });
  return (lt, D, t) => parts.forEach((pt, i) => {
    const a = pt.from * D, e = pt.to * D, on = lt >= a && (lt < e || i === parts.length - 1);
    pt.b.style.opacity = on ? (i === parts.length - 1 ? 1 : 1 - p(lt, e - .2, .2)) : 0;
    if (on) pt.f(lt - a, e - a, t);
  });
};
