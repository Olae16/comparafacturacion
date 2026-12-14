
// ==== Prueba de gancho (reels de prueba): se añade DETRÁS del custom.js del día 15, solo para las variantes A y B ====
// Gancho con tamaño de título configurable (el del feed queda igual si no se indica).
SCENES.gancho = ({ s, add }) => {
  add(s.badge, 'dia', '', { instant: true });
  add(md(s.title), 'c title hk', `top:300px;padding:0 40px${s.titleSize ? ';font-size:' + s.titleSize + 'px' : ''}`, { instant: true });
  add(`<span>${s.sub}</span>`, 'c sub hk', `top:${s.subTop || 578}px`, { instant: true });
};

// --- vapor propio, contenido (no sube hasta los textos) ---
const vapor = (g, n, x0, dx, base, h) => [...Array(n)].map(() => mk('path', {}, g)).map((pp, i) => t => {
  pp.setAttribute('d', steamD(x0 + i * dx, base, i, t * 1.3, h)); pp.setAttribute('stroke-width', 14 + i * 4);
});

// ---- A · MACRO: una sola vieira gratinada, enorme; la cuchara entra, rompe el gratinado y saca un bocado tierno ----
ILL.macro = (box, o) => {
  const id = ++uid, T = o.top || 730, Wd = o.w || 880, X = (1080 - Wd) / 2;
  box.innerHTML = `<svg viewBox="0 0 600 580" style="position:absolute;left:${X}px;top:${T}px;width:${Wd}px;height:${Wd * 580 / 600}px;overflow:visible;transform-origin:50% 60%">
  <defs>${shellDefs(id)}<radialGradient id="ju${id}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe9a6"/><stop offset="1" stop-color="#e39a2c"/></radialGradient></defs>
  ${shellBase(id)}${LY.gold(id)}
  <g class="hole" opacity="0"><ellipse cx="372" cy="318" rx="86" ry="58" fill="#f6dcae" stroke="#9c5514" stroke-width="6" transform="rotate(14 372 318)"/>
    <ellipse cx="368" cy="316" rx="62" ry="38" fill="#fffaf0" stroke="#ecd6bb" stroke-width="4" transform="rotate(14 368 316)"/>
    <ellipse cx="350" cy="306" rx="26" ry="9" fill="#fff" opacity=".9" transform="rotate(14 350 306)"/>
    <g class="jugo">${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${318 + i * 21}" cy="${300 + (i * 13) % 34}" r="0" fill="url(#ju${id})" stroke="#b9661a" stroke-width="2"/>`).join('')}</g></g>
  <g class="steam" fill="none" stroke="#fff" stroke-linecap="round"></g>
  <g class="drops">${[0, 1, 2].map(() => `<path d="M0,-14 C9,-2 9,8 0,8 C-9,8 -9,-2 0,-14Z" fill="#f2b546" stroke="#a8601a" stroke-width="2" opacity="0"/>`).join('')}</g>
  <g class="spoon">
    <path d="M24,-16 L190,-200" stroke="url(#sp${id})" stroke-width="30" stroke-linecap="round" fill="none"/>
    <path d="M24,-16 L190,-200" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none" opacity=".5" transform="translate(-6,-4)"/>
    <ellipse cx="0" cy="0" rx="100" ry="66" fill="url(#sp${id})" stroke="#7d8690" stroke-width="5" transform="rotate(-18)"/>
    <ellipse cx="-2" cy="-4" rx="78" ry="46" fill="#e9eef2" stroke="#b5bdc4" stroke-width="3" transform="rotate(-18)"/>
    <g class="bite" opacity="0"><ellipse cx="-4" cy="-6" rx="76" ry="46" fill="#fffaf0" stroke="#ecd6bb" stroke-width="4" transform="rotate(-18)"/>
      <path d="M-74,8 C-60,-44 40,-70 74,-36 C40,-48 -30,-36 -74,8Z" fill="url(#gd${id})" stroke="#8a4a12" stroke-width="4"/>
      ${[...Array(10)].map((_, i) => `<circle cx="${-50 + (i * 13) % 100}" cy="${-30 - (i * 7) % 22}" r="${3 + i % 3}" fill="${i % 2 ? '#ffe9a6' : '#e39a2c'}"/>`).join('')}
      <rect x="-20" y="-40" width="14" height="7" rx="3" fill="#3f8a2a"/><rect x="18" y="-30" width="14" height="7" rx="3" fill="#3f8a2a" transform="rotate(40 25 -27)"/>
      <ellipse cx="-30" cy="4" rx="22" ry="8" fill="#fff" opacity=".9" transform="rotate(-18 -30 4)"/></g>
  </g></svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s), bub = animBubbles(svg), gl = q('.gl');
  const st = vapor(q('.steam'), 3, 300, 70, 280, 170);
  const sp = q('.spoon'), hole = q('.hole'), bite = q('.bite'), jugo = [...q('.jugo').children], drops = [...q('.drops').children];
  return (lt, D, t) => {
    // cámara: acercamiento continuo y leve giro (el plano no está nunca quieto)
    svg.style.transform = `translate(${lerp(-14, 14, p(lt, 0, 2.6))}px,${lerp(0, 22, p(lt, 0, 2.6))}px) scale(${lerp(1, 1.1, eInOut(p(lt, 0, 2.6)))}) rotate(${lerp(-2.5, 1.5, p(lt, 0, 2.6))}deg)`;
    bub(t, 1.6);
    if (gl) { const g = ((lt + .5) % 1.6) / 1.1; gl.setAttribute('x', lerp(-160, 620, clamp(g))); gl.setAttribute('opacity', g < 1 ? .3 : 0) }
    // 0–0,8 s: la cuchara baja y se hunde; 0,8–1,9 s: sube con el bocado
    const dn = eInOut(p(lt, 0, .8)), up = eInOut(p(lt, .85, 1.05));
    const x = lerp(lerp(430, 372, dn), 410, up), y = lerp(lerp(190, 322, dn), 175, up), r = lerp(lerp(-6, 4, dn), -10, up);
    sp.setAttribute('transform', `translate(${x},${y + Math.sin(t * 3) * 3}) rotate(${r})`);
    const crack = clamp(p(lt, .62, .2));
    hole.setAttribute('opacity', crack); bite.setAttribute('opacity', crack);
    jugo.forEach((c, i) => { const ph = ((lt - .7) * 1.6 + i * .17) % 1; c.setAttribute('r', lt > .7 ? 4 + 10 * Math.sqrt(ph) : 0); c.setAttribute('opacity', lt > .7 ? 1 - ph : 0) });
    // gotas de jugo que caen de la cuchara al subir
    drops.forEach((d, i) => { const ph = (lt - 1.05 - i * .32) / .55; const ok = ph > 0 && ph < 1;
      d.setAttribute('opacity', ok ? 1 - ph * .6 : 0); d.setAttribute('transform', `translate(${x - 30 + i * 22},${y + 50 + ph * ph * 160})`) });
    // vapor que sale del hueco
    st.forEach(f => f(t)); q('.steam').setAttribute('opacity', .1 + .32 * crack);
  };
};

// ---- B · EN EL HORNO: la vieira gratinándose bajo el grill; la bandeja sale hacia la cámara, justo a tiempo ----
ILL.horno = (box, o) => {
  const id = ++uid;
  let rack = ''; for (let i = 0; i < 8; i++) rack += `<path d="M${70 + i * 97},0 L${40 + i * 106},116" stroke="#9aa4ab" stroke-width="7" stroke-linecap="round"/>`;
  box.innerHTML = `<svg viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px">
  <defs>${shellDefs(id)}
    <linearGradient id="ov${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a1a0c"/><stop offset=".45" stop-color="#1a1210"/><stop offset="1" stop-color="#0b0a0a"/></linearGradient>
    <radialGradient id="gw${id}" cx=".5" cy="0" r=".9"><stop offset="0" stop-color="#ff6a1f" stop-opacity=".75"/><stop offset="1" stop-color="#ff6a1f" stop-opacity="0"/></radialGradient></defs>
  <rect x="70" y="700" width="940" height="860" rx="44" fill="#2a3640" stroke="#6b7a85" stroke-width="8"/>
  <rect x="110" y="740" width="860" height="780" rx="26" fill="url(#ov${id})"/>
  <rect class="glow" x="110" y="740" width="860" height="780" rx="26" fill="url(#gw${id})"/>
  <g class="bars">${[0, 1, 2].map(i => `<rect x="${170 + i * 8}" y="${774 + i * 22}" width="${740 - i * 16}" height="12" rx="6" fill="#ff7a2a"/>`).join('')}</g>
  <g class="tray"><g class="rack" transform="translate(130,1330)">${rack}<path d="M30,6 L790,6 M10,116 L810,116" stroke="#b9c2c8" stroke-width="9" stroke-linecap="round"/></g>
    <g class="sh" style="transform-origin:540px 1250px"><g transform="translate(205,820) scale(1.12)">${shellBase(id)}${LY.gold(id)}<g class="steam" fill="none" stroke="#fff" stroke-linecap="round"></g></g></g></g>
  </svg>`;
  const svg = box.firstChild, q = s => svg.querySelector(s), bub = animBubbles(svg), gl = q('.gl');
  const st = vapor(q('.steam'), 3, 190, 110, 170, 150);
  const bars = q('.bars'), glow = q('.glow'), sh = q('.sh'), rk = q('.rack');
  return (lt, D, t) => {
    // 0–0,9 s grill a tope; luego se apaga y la bandeja sale hacia nosotros (crece y baja)
    const out = p(lt, 0, 2.3), heat = 1 - .85 * clamp(p(lt, .9, .7));
    bars.setAttribute('opacity', heat * (.8 + .2 * Math.sin(t * 9)));
    glow.setAttribute('opacity', heat * (.75 + .25 * Math.sin(t * 7)));
    sh.style.transform = `translate(${lerp(-10, 0, out)}px,${lerp(-40, 70, out)}px) scale(${lerp(.86, 1.08, out)})`;
    rk.setAttribute('transform', `translate(130,${lerp(1290, 1420, out)}) scale(1,${lerp(.8, 1.15, out)})`);
    bub(t, 2.2 - out * .6);
    if (gl) { const g = (lt % 1.6) / 1.1; gl.setAttribute('x', lerp(-160, 620, clamp(g))); gl.setAttribute('opacity', g < 1 ? .3 : 0) }
    st.forEach(f => f(t)); q('.steam').setAttribute('opacity', .12 + .3 * out);
  };
};

// ---- Bordes y textos: en «Sécalas bien» la servilleta entraba bajando por encima del título y salía por el borde
// derecho. En las variantes aparece y se retira desvaneciéndose junto a la concha, dentro del encuadre (mismos
// momentos y duración). Nada más cambia en esa escena.
{ const base = ILL.vieira;
  ILL.vieira = (box, o) => { const f = base(box, o); if (!o.dry) return f; const pa = box.querySelector('.paper');
    return (lt, D, t) => { f(lt, D, t);
      const dn = eInOut(p(lt, D * .3, D * .14)), up = eInOut(p(lt, D * .62, D * .14)), pat = Math.sin(lt * 14) * 8 * dn * (1 - up);
      pa.setAttribute('transform', `translate(${300 + (1 - dn) * 140 + up * 140},${285 + pat - (1 - dn) * 60 - up * 60}) rotate(${lerp(-6, 4, dn) + up * 8})`);
      pa.setAttribute('opacity', dn * (1 - up));
    } } }

// ---- Bordes: en el sofrito, el mango de la espátula de madera tocaba el borde izquierdo. Se acorta (520 → 380).
{ const base = ILL.sarten;
  ILL.sarten = (box, o) => { const f = base(box, o); const h = box.querySelector('.spat rect:nth-of-type(2)');
    if (h) { h.setAttribute('y', '-380'); h.setAttribute('height', '330') } return f } }
