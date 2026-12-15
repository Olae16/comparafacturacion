
// ==== Prueba de gancho (reels de prueba): se añade DETRÁS del custom.js del día 18, solo para las variantes A–C ====
// Cada variante tiene su propio plano y movimiento de arranque; desde la escena 2 todo es el vídeo del feed.
// Las ilustraciones nuevas usan un SVG a pantalla completa (coordenadas = píxeles) con una «cámara» (<g class="cam">).
// Zona libre: entre el título (acaba hacia y = 540) y la píldora (empieza en y = 1500); nada pasa por encima de un texto
// y nada se acerca a menos de ~40 px de los bordes, ni con el zum de la cámara.

// gancho: distintivo, título (tamaño configurable) y píldora con el nombre del plato
SCENES.gancho = ({ s, add }) => {
  add(s.badge, 'dia', '', { instant: true });
  add(md(s.title), 'c title hk', `top:${s.titleTop || 300}px;padding:0 40px${s.titleSize ? ';font-size:' + s.titleSize + 'px' : ''}`, { instant: true });
  add(`<span>${s.sub}</span>`, 'c sub hk', `top:${s.subTop || 1500}px`, { instant: true });
};

const GFULL = (inner, defs = '') => `<svg viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden"><defs>${defs}</defs><g class="cam">${inner}</g></svg>`;
const gCam = (cam, cx, cy, s, r = 0, dx = 0, dy = 0) => cam.setAttribute('transform', `translate(${f1(cx + dx)},${f1(cy + dy)}) rotate(${f1(r)}) scale(${(+s).toFixed(4)}) translate(${-cx},${-cy})`);
// cara interior de la patata (miga tierna, cremosa, con el borde tostado)
const caraDefs = id => `<radialGradient id="mi${id}" cx=".45" cy=".42" r=".65"><stop offset="0" stop-color="#fffbe6"/><stop offset=".55" stop-color="#fbe8b0"/><stop offset="1" stop-color="#f0cf78"/></radialGradient>`;

// ---- A · ABIERTA: macro de una sola patata dorada; el cuchillo la parte por la mitad (cruje) y se abre:
//      corteza tostada en abanico por fuera, miga tierna y humeante por dentro; cae una nuez de mantequilla ----
ILL.abierta = (box, o) => {
  const id = ++uid, CX = 540, Y = 1300, S = 1.12;
  box.innerHTML = GFULL(`
  ${plato(CX, Y + 10, 420, 112)}
  ${romero(150, Y + 40, -14, 1.0)}${romero(905, Y + 58, -168, .85)}
  <g class="crumbs"></g>
  <g class="hl"><g clip-path="url(#cl${id})"><g class="pl"></g></g><ellipse class="fl" fill="url(#mi${id})" stroke="#b8661e" stroke-width="9"/><g class="tl"></g></g>
  <g class="hr"><g clip-path="url(#cr${id})"><g class="pr"></g></g><ellipse class="fr" fill="url(#mi${id})" stroke="#b8661e" stroke-width="9"/><g class="tr"></g></g>
  <g class="bt"><rect x="-46" y="-30" width="92" height="60" rx="14" fill="#ffe27a" stroke="#d9a72c" stroke-width="4"/><rect x="-34" y="-22" width="40" height="10" rx="5" fill="#fff6c8" opacity=".8"/></g>
  <g class="drp"></g>
  <g class="steam" fill="none" stroke="#fff" stroke-linecap="round"></g>
  <g class="kn" transform="translate(${CX},800)"><g transform="scale(1.7)">${cuchilloS}</g></g>
  <g class="spk"></g>`,
    caraDefs(id) + `<clipPath id="cl${id}"><rect x="0" y="0" width="${CX}" height="1920"/></clipPath><clipPath id="cr${id}"><rect x="${CX}" y="0" width="${1080 - CX}" height="1920"/></clipPath>`);
  const svg = box.firstChild, q = s => svg.querySelector(s), cam = q('.cam');
  const PL = papa(q('.pl'), { x: CX, y: Y, s: S, N: 17 }), PR = papa(q('.pr'), { x: CX, y: Y, s: S, N: 17 });
  const H = 2 * 125 * S, fy = Y - H * .5;
  // textura de la miga: puntitos y un brillo de mantequilla, igual en las dos caras
  const tex = (g, sg) => { for (let i = 0; i < 9; i++) mk('circle', { cx: sg * (6 + (i * 13) % 26), cy: fy - 90 + i * 22, r: 3 + (i % 3), fill: '#e9c56a', opacity: .55 }, g);
    mk('ellipse', { cx: sg * 10, cy: fy - 60, rx: 9, ry: 30, fill: '#fff', opacity: .55 }, g) };
  tex(q('.tl'), -1); tex(q('.tr'), 1);
  const crumbs = [...Array(14)].map((_, i) => ({ c: mk('path', { d: 'M-7,-4 L6,-6 L8,4 L-5,6Z', fill: i % 3 ? '#d98a2a' : '#f3c25a', stroke: '#8a4a14', 'stroke-width': 1.5 }, q('.crumbs')), x: CX + (i % 2 ? 1 : -1) * (14 + (i * 17) % 60), d: (i * .037) % .3, r: i * 47 }));
  const drops = [...Array(5)].map((_, i) => mk('ellipse', { rx: 8, ry: 13, fill: '#ffd95a', opacity: 0 }, q('.drp')));
  const steam = [...Array(3)].map(() => mk('path', {}, q('.steam')));
  const spk = [[250, 820], [840, 880], [180, 1080], [905, 1120]].map(([x, y], i) => ({ g: mk('path', { d: estrella, fill: '#FFE7A0' }, q('.spk')), x, y, i }));
  return (lt, D, t) => {
    // cámara: se acerca de forma continua a la miga, con un leve barrido lateral y un giro mínimo
    const cp = p(lt, 0, 2.8);
    gCam(cam, CX, 1120, lerp(1, 1.12, eInOut(cp)), lerp(-1, 1, cp), lerp(12, -8, cp), lerp(30, -20, cp));
    // cuchillo: baja 0–0,42 s (cruje), sube y se va 0,5–0,95 s
    const dn = eInOut(p(lt, 0, .42)), up = eInOut(p(lt, .5, .45));
    q('.kn').setAttribute('transform', `translate(${f1(CX + up * 260)},${f1(lerp(lerp(930, Y - 8, dn), 640, up))}) rotate(${f1(up * 20)})`);
    q('.kn').setAttribute('opacity', f1(1 - p(lt, .75, .2)));
    // las dos mitades se separan y giran un poco: 0,45–1,3 s; luego respiran
    const d = eInOut(p(lt, .45, .6)), d2 = eInOut(p(lt, 1.2, 1.0)), gap = 46 * d + 26 * d2, rot = 4 * d + 4 * d2;
    q('.hl').setAttribute('transform', `translate(${f1(-gap)},${f1(4 * d)}) rotate(${f1(-rot)} ${CX - 330} ${Y})`);
    q('.hr').setAttribute('transform', `translate(${f1(gap)},${f1(4 * d)}) rotate(${f1(rot)} ${CX + 330} ${Y})`);
    PL.upd({ open: .95, roast: 1, gloss: s => .55 + .35 * Math.sin(t * 2.5 + s.i) });
    PR.upd({ open: .95, roast: 1, gloss: s => .55 + .35 * Math.sin(t * 2.5 + s.i + 1) });
    // caras de la miga: aparecen al abrirse (se «giran» hacia la cámara)
    const frx = 4 + 52 * d;
    [['.fl', -1], ['.fr', 1]].forEach(([c, sg]) => { const e = q(c); e.setAttribute('cx', f1(CX + sg * frx * .35)); e.setAttribute('cy', f1(fy)); e.setAttribute('rx', f1(frx)); e.setAttribute('ry', f1(H * .47)); e.setAttribute('opacity', f1(clamp(d * 3))) });
    q('.tl').setAttribute('opacity', f1(d)); q('.tr').setAttribute('opacity', f1(d));
    q('.tl').setAttribute('transform', `translate(${f1(CX - frx * .35)},0)`); q('.tr').setAttribute('transform', `translate(${f1(CX + frx * .35)},0)`);
    // migas crujientes que saltan en el corte
    crumbs.forEach(c => { const k = p(lt, .4 + c.d, .7), x = c.x + (c.x - CX) * 1.6 * k, y = lerp(Y - H * .9, Y - 4, k * k) - Math.sin(k * 3.14) * 60;
      c.c.setAttribute('transform', `translate(${f1(x)},${f1(y)}) rotate(${f1(c.r + k * 300)})`); c.c.setAttribute('opacity', f1(k > 0 ? 1 : 0)) });
    // nuez de mantequilla: cae en la abertura 1,05–1,45 s y se funde; gotas por la miga
    const bk = eInOut(p(lt, 1.05, .4)), melt = p(lt, 1.45, .9);
    q('.bt').setAttribute('transform', `translate(${CX},${f1(lerp(700, fy - 40, bk))}) scale(${f1(lerp(1, .45, melt))},${f1(lerp(1, .3, melt))})`);
    q('.bt').setAttribute('opacity', f1(clamp(p(lt, 1.0, .1)) * (1 - p(lt, 2.2, .3))));
    drops.forEach((dd, i) => { const k = p(lt, 1.5 + i * .14, .7); dd.setAttribute('cx', f1(CX + (i - 2) * 16)); dd.setAttribute('cy', f1(lerp(fy - 20, Y - 30, k))); dd.setAttribute('opacity', f1(k > 0 && k < 1 ? .95 : 0)) });
    // vapor que sale de la miga
    steam.forEach((pp, i) => { pp.setAttribute('d', steamD(CX - 60 + i * 60, fy - 120, i, t * 1.3, 300)); pp.setAttribute('opacity', f1((.08 + .32 * d) + .05 * Math.sin(t * 1.4 + i))); pp.setAttribute('stroke-width', 14 + i * 4) });
    spk.forEach(s => { const sc = Math.abs(Math.sin(t * 2.2 + s.i * 1.7)); s.g.setAttribute('transform', `translate(${s.x},${s.y}) scale(${f1(.3 + sc)}) rotate(${f1(t * 40)})`); s.g.setAttribute('opacity', f1(.2 + .7 * sc)) });
  };
};

// ---- B · DESARMA: la patata dorada en la bandeja, vista de cerca; la espátula la levanta y, como estaba cortada hasta
//      abajo, las láminas se sueltan y caen en rodajas sobre la bandeja. Aparece una ✗ (sin texto) ----
ILL.desarma = (box, o) => {
  const CX = 540, Y = 1290, S = 1.25, LIFT = 190;
  box.innerHTML = GFULL(`
  <ellipse cx="${CX}" cy="${Y + 84}" rx="450" ry="30" fill="rgba(0,0,0,.45)"/>
  <rect x="100" y="${Y}" width="880" height="62" rx="18" fill="#3c4a57" stroke="#1d2731" stroke-width="6"/>
  <rect x="122" y="${Y + 10}" width="836" height="9" rx="4" fill="#8fa3b5" opacity=".5"/>
  <g class="oil"></g>
  <g class="fallen"></g>
  <g class="w"><g class="pp"></g><g class="spa"><path d="M-170,0 L170,0 L176,16 L-176,16Z" fill="#c9d1d8" stroke="#6b7884" stroke-width="5"/><path d="M-150,6 L150,6" stroke="#fff" stroke-width="3" opacity=".6"/><path d="M170,8 L330,-110" stroke="#6b7884" stroke-width="22" stroke-linecap="round"/><path d="M300,-88 L385,-150" stroke="#2a2321" stroke-width="34" stroke-linecap="round"/></g></g>
  <g class="steam" fill="none" stroke="#fff" stroke-linecap="round"></g>
  <g class="cross" opacity="0"><circle r="74" fill="rgba(10,21,32,.85)" stroke="#ff5a4a" stroke-width="8"/><path d="M-34,-34 L34,34 M34,-34 L-34,34" fill="none" stroke="#ff5a4a" stroke-width="18" stroke-linecap="round"/></g>`);
  const svg = box.firstChild, q = s => svg.querySelector(s), cam = q('.cam');
  const P = papa(q('.pp'), { x: CX, y: Y, s: S, N: 15, base: 0 });
  for (let i = 0; i < 7; i++) mk('ellipse', { cx: 200 + i * 115, cy: Y + 4, rx: 30, ry: 5, fill: '#ffd95a', opacity: .55 }, q('.oil'));
  const steam = [...Array(3)].map(() => mk('path', {}, q('.steam')));
  // cada lámina: cuándo se suelta, hacia dónde cae y cuánto gira
  const fall = P.sl.map((s, i) => ({ s, at: .95 + (1 - (s.u + 1) / 2) * .3 + (i % 3) * .03, dx: -120 + s.u * 30, rot: 70 + (i % 3) * 5 }));   // caen como fichas de dominó, hacia la derecha
  return (lt, D, t) => {
    const cp = p(lt, 0, 2.6);
    gCam(cam, CX, 1150, lerp(1, 1.08, eInOut(cp)), lerp(1, -1, cp), 0, lerp(10, -30, eInOut(cp)));
    // espátula: entra por la derecha 0–0,45 s; levanta 0,45–0,95 s; se aparta 1,25–1,7 s
    const inn = eInOut(p(lt, 0, .45)), lift = eInOut(p(lt, .45, .5)), away = eInOut(p(lt, 1.25, .45));
    const ly = -LIFT * lift;
    q('.w').setAttribute('transform', `translate(0,${f1(ly)}) rotate(${f1(-4 * lift)} ${CX} ${Y})`);
    q('.spa').setAttribute('transform', `translate(${f1(lerp(860, CX + 20, inn) + away * 200)},${f1(Y + 2 + away * -80)})`);
    q('.spa').setAttribute('opacity', f1(clamp(p(lt, 0, .12)) * (1 - away)));
    P.upd({ open: .55, roast: 1, gloss: .7, wob: lift > .9 ? t * 9 : 0 });
    // las láminas se sueltan y caen a la bandeja (con gravedad), en rodajas
    let gone = 0;
    fall.forEach(f => { const k = p(lt, f.at, .42), kk = k * k; if (k > 0) gone++;
      if (k <= 0) return;
      const dy = (LIFT * lift) / S * kk + 2 * kk, a = f.rot * eOut(k);
      f.s.sg.setAttribute('transform', `translate(${f1(f.dx / S * eOut(k))},${f1(dy)}) rotate(${f1(a)} ${f1(f.s.x)} 0)`) });
    P.back.setAttribute('opacity', f1(1 - gone / fall.length));
    steam.forEach((pp, i) => { pp.setAttribute('d', steamD(CX - 120 + i * 120, Y - 300 + ly, i, t * 1.2, 200)); pp.setAttribute('opacity', f1(.25 + .08 * Math.sin(t * 1.4 + i))); pp.setAttribute('stroke-width', 13 + i * 3) });
    const ck = p(lt, 1.5, .3); q('.cross').setAttribute('opacity', f1(clamp(ck * 2))); q('.cross').setAttribute('transform', `translate(870,800) scale(${f1(lerp(.4, 1, eBack(ck)))})`);
  };
};

// ---- C · HORNO Y PALILLOS: 0–1,15 s dentro del horno, la bandeja con tres patatas doradas sale hacia la cámara;
//      barrido; 1,2 s en adelante, la patata cruda entre dos palillos y el cuchillo que corta y se para en el tope ----
ILL.hornoPalillos = (box, o) => {
  const id = ++uid, CX = 540;
  box.innerHTML = GFULL(`
  <g class="ph1">
    <rect x="96" y="640" width="888" height="800" rx="44" fill="#2c3b49" stroke="#0f1923" stroke-width="10"/>
    <rect x="128" y="672" width="824" height="736" rx="30" fill="#120c08"/>
    <rect class="glw" x="128" y="672" width="824" height="736" rx="30" fill="url(#hg${id})"/>
    <path class="res" d="M180,730 L900,730" stroke="#ff7a2a" stroke-width="14" stroke-linecap="round" fill="none"/>
    <g class="tray"><rect x="170" y="1150" width="740" height="40" rx="12" fill="#3c4a57" stroke="#1d2731" stroke-width="5"/><g class="pots"></g></g>
    <line x1="150" x2="930" y1="1230" y2="1230" stroke="#8a96a1" stroke-width="9" opacity=".8"/>
    <g class="heat" fill="none" stroke="#ffd9a0" stroke-width="6" stroke-linecap="round"></g>
    <g class="st1" fill="none" stroke="#fff" stroke-linecap="round"></g>
    <rect x="128" y="672" width="824" height="90" rx="30" fill="#fff" opacity=".06"/>
  </g>
  <g class="ph2" opacity="0">
    <rect x="140" y="1250" width="800" height="80" rx="26" fill="#b07a45" stroke="#5e3a1a" stroke-width="7"/><rect x="164" y="1264" width="752" height="12" rx="6" fill="#d6a46c" opacity=".55"/>
    <ellipse cx="${CX}" cy="1356" rx="410" ry="24" fill="rgba(0,0,0,.35)"/>
    <g class="pal2"><rect x="170" y="1150" width="740" height="40" rx="20" fill="#a8763f" stroke="#5e3a1a" stroke-width="5"/><ellipse cx="190" cy="1170" rx="12" ry="19" fill="#e8c08a" stroke="#5e3a1a" stroke-width="4"/></g>
    <g class="raw"><ellipse cx="${CX}" cy="1100" rx="360" ry="150" fill="${C.rawFace}" stroke="${C.rawSkin}" stroke-width="14"/><ellipse cx="440" cy="1010" rx="110" ry="26" fill="#fff" opacity=".35"/><g class="cuts" stroke="#7a5530" stroke-width="6" stroke-linecap="round"></g></g>
    <rect x="150" y="1184" width="780" height="58" rx="29" fill="#d9a766" stroke="#7a4f22" stroke-width="7"/><rect x="176" y="1193" width="728" height="11" rx="5" fill="#f3cf98" opacity=".7"/><ellipse cx="904" cy="1213" rx="18" ry="27" fill="#f3d4a2" stroke="#7a4f22" stroke-width="5"/><ellipse cx="904" cy="1213" rx="7" ry="11" fill="none" stroke="#b5874c" stroke-width="3"/>
    <g class="kw"><g transform="scale(1.5)">${cuchilloS}</g></g>${flashS}
  </g>`,
    `<radialGradient id="hg${id}" cx=".5" cy=".55" r=".7"><stop offset="0" stop-color="#ffb347"/><stop offset=".6" stop-color="#d9641c"/><stop offset="1" stop-color="#5a2208"/></radialGradient>`);
  const svg = box.firstChild, q = s => svg.querySelector(s), cam = q('.cam');
  const pots = [[292, 1150], [540, 1150], [788, 1150]].map(([x, y]) => papa(q('.pots'), { x, y, s: .58, N: 13 }));
  const heat = [...Array(4)].map(() => mk('path', {}, q('.heat'))), st1 = [...Array(3)].map(() => mk('path', {}, q('.st1')));
  // fase 2: cortes de derecha a izquierda; el filo se para en el palillo (y = 1184)
  const N = 5, xs = [...Array(N)].map((_, i) => 800 - i * 120), STOP = 1184;
  const topY = x => 1100 - 150 * Math.sqrt(Math.max(0, 1 - ((x - CX) / 360) ** 2));
  const cuts = xs.map(x => mk('line', { x1: x, x2: x, y1: f1(topY(x) + 8), y2: f1(topY(x) + 8) }, q('.cuts')));
  const T0 = 1.28, PER = .2;
  return (lt, D, t) => {
    // barrido entre fases (1,1–1,3 s)
    const sw = eInOut(p(lt, 1.1, .2));
    q('.ph1').setAttribute('opacity', f1(1 - sw)); q('.ph2').setAttribute('opacity', f1(sw));
    q('.ph1').setAttribute('transform', `translate(${f1(-260 * sw)},0)`); q('.ph2').setAttribute('transform', `translate(${f1(260 * (1 - sw))},0)`);
    if (lt < 1.3) {
      // fase 1: la bandeja sale hacia la cámara y la cámara se acerca
      const out = eInOut(p(lt, 0, 1.15));
      gCam(cam, CX, 1050, lerp(1, 1.06, out), 0, 0, 0);
      q('.tray').setAttribute('transform', `translate(${CX},1170) scale(${f1(lerp(1, 1.12, out))}) translate(${-CX},${f1(-1170 + lerp(-40, 70, out))})`);
      q('.glw').setAttribute('opacity', f1(.62 + .12 * Math.sin(t * 5)));
      q('.res').setAttribute('stroke', hexMix('#ff7a2a', '#ffd27a', .5 + .5 * Math.sin(t * 7)));
      pots.forEach((P, i) => P.upd({ open: .9, roast: 1, gloss: s => .5 + .4 * Math.sin(t * 3 + s.i + i) }));
      heat.forEach((pth, i) => { const ph = (t * .7 + i / 4) % 1, x0 = 250 + i * 190; let d = `M${x0},${f1(1080 - ph * 200)}`; for (let y = 0; y < 70; y += 10) d += ` L${f1(x0 + Math.sin((y + t * 200) / 14) * 9)},${f1(1080 - ph * 200 - y)}`; pth.setAttribute('d', d); pth.setAttribute('opacity', f1(Math.sin(ph * 3.14) * .7)) });
      st1.forEach((pp, i) => { pp.setAttribute('d', steamD(380 + i * 160, 1040 + 60 * out, i, t * 1.3, 190)); pp.setAttribute('opacity', f1(.12 + .3 * out)); pp.setAttribute('stroke-width', 12 + i * 3) });
    } else {
      // fase 2: el cuchillo corta y se para en el palillo; la cámara acompaña hacia la izquierda
      const cp = p(lt, 1.3, 1.3);
      gCam(cam, CX, 1150, lerp(1.04, 1.1, cp), 0, lerp(30, -30, cp), 0);
    }
    const kk = (lt - T0) / PER, idx = clamp(Math.floor(kk), 0, N - 1), ph = clamp(kk - idx, 0, 1);
    const x = xs[idx], down = kk < 0 ? 0 : ph < .5 ? eInOut(ph * 2) : 1 - eInOut((ph - .5) * 2);
    q('.kw').setAttribute('transform', `translate(${x},${f1(lerp(topY(x) - 60, STOP, down))})`);
    cuts.forEach((c, i) => { const r = clamp((kk - i) * 2); c.setAttribute('y2', f1(lerp(topY(xs[i]) + 8, STOP - 4, r))) });
    const hit = kk >= 0 && Math.abs(ph - .5) < .14; q('.fl').setAttribute('opacity', hit ? 1 : 0); q('.fl').setAttribute('transform', `translate(${x},${STOP}) scale(1.5)`);
  };
};

// ---- arreglo de borde (ya pasaba en el feed): en «Láminas finas, con piel» la etiqueta PIEL tocaba el borde derecho.
//      Se desplaza 60 px a la izquierda; nada más cambia ----
const _bisagra = ILL.bisagra;
ILL.bisagra = (box, o) => { const f = _bisagra(box, o); box.querySelector('.lab').setAttribute('transform', 'translate(-60,0)'); return f };
