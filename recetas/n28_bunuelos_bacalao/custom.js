// Buñuelos de bacalao (n28, variación 3 «así no, así sí») — ilustraciones, escenas y fondo propios.
// Se ejecuta dentro de engine.html (helpers: mk, div, p, lerp, eBack, eOut, eInOut, clamp, rnd, hexMix, md, chipHTML, ILL, SCENES…).
// Todo se dibuja en coordenadas de página (1080×1920). En los pasos, las ilustraciones quedan entre y≈680 (debajo de títulos
// y chips) e y≈1420 (encima de los subtítulos). Nada animado cruza un texto. Ningún dibujo sale de otra carpeta: buñuelos,
// plato, sartén, cazo, cucharillas y termómetro son nuevos.

const f1 = n => (+n).toFixed(1);
const page = (box, defs = '') => {
  box.innerHTML = `<svg viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden"><defs>${defs}</defs></svg>`;
  return box.firstChild;
};
const G = (parent, attrs = {}) => mk('g', attrs, parent);
const appear = (g, lt) => {
  g.setAttribute('opacity', f1(clamp(p(lt, 0, .25))));
  g.setAttribute('transform', `translate(0,${f1((1 - eBack(p(lt, 0, .55))) * 70)})`);
};
const vis = (el, on) => el.setAttribute('opacity', on > 0 ? f1(Math.min(1, on)) : 0);
const zoomT = (g, cx, cy, s) => g.setAttribute('transform', `translate(${cx},${cy}) scale(${(Math.round(s * 1000) / 1000)}) translate(${-cx},${-cy})`);
const tr = (g, x, y, r = 0, s = 1) => g.setAttribute('transform', `translate(${f1(x)},${f1(y)}) rotate(${f1(r)}) scale(${(Math.round(s * 1000) / 1000)})`);
const clip = (svg, build) => { const id = 'cp' + (++uid), c = mk('clipPath', { id }, svg.querySelector('defs')); build(c); return `url(#${id})`; };
// generador propio con semilla, para que cada buñuelo salga siempre igual
const RNG = s => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };

// ---- colores ----
const K = {
  gold: '#E7A23C', goldLt: '#FFD488', goldDk: '#A65E18', crust: '#8A4410', crumb: '#F8ECCF', crumbDk: '#E3C98E',
  cod: '#FFFFFF', codLn: '#D9D2C4', parsley: '#3F8F3A', parsleyDk: '#22601F', plate: '#FBF8F2', plateEdge: '#D8D2C6',
  lemon: '#F7D23E', lemonLt: '#FFF1A0', pale: '#D9B977', paleDk: '#9C7A3A', oil: '#E9C040', ink: '#FFF8EC',
  steel: '#C9D0D6', wood: '#C99257', woodDk: '#8F5C2C', alioli: '#FFF6D8'
};
const DEFS = `
<radialGradient id="gBun" cx=".38" cy=".3" r=".78"><stop offset="0" stop-color="#FFD98E"/><stop offset=".38" stop-color="#EFAE4A"/><stop offset=".75" stop-color="#C97A24"/><stop offset="1" stop-color="#8A4410"/></radialGradient>
<radialGradient id="gShade" cx=".5" cy=".5" r=".5"><stop offset=".62" stop-color="#6A3208" stop-opacity="0"/><stop offset=".9" stop-color="#6A3208" stop-opacity=".45"/></radialGradient>
<filter id="fBlur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7"/></filter>
<linearGradient id="gCod" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".7" stop-color="#F6F2EA"/><stop offset="1" stop-color="#E4DCCD"/></linearGradient>
<radialGradient id="gBump" cx=".4" cy=".3" r=".7"><stop offset="0" stop-color="#FFE3A6" stop-opacity=".95"/><stop offset=".6" stop-color="#F0B250" stop-opacity=".55"/><stop offset="1" stop-color="#C97A24" stop-opacity="0"/></radialGradient>
<radialGradient id="gPale" cx=".42" cy=".35" r=".75"><stop offset="0" stop-color="#E8CD8C"/><stop offset=".7" stop-color="#CFA75E"/><stop offset="1" stop-color="#9C7A3A"/></radialGradient>
<radialGradient id="gCrumb" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#FFF8E6"/><stop offset=".7" stop-color="#F6E6C0"/><stop offset="1" stop-color="#E2C487"/></radialGradient>
<radialGradient id="gHole" cx=".5" cy=".35" r=".7"><stop offset="0" stop-color="#D8B776"/><stop offset="1" stop-color="#B98F48"/></radialGradient>
<radialGradient id="gPlate" cx=".5" cy=".42" r=".6"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".8" stop-color="#F5F1EA"/><stop offset="1" stop-color="#E2DBCF"/></radialGradient>
<linearGradient id="gPlateSide" x1="0" x2="1"><stop offset="0" stop-color="#9FA6AE"/><stop offset=".3" stop-color="#E9ECEF"/><stop offset=".6" stop-color="#FFFFFF"/><stop offset="1" stop-color="#8E959D"/></linearGradient>
<radialGradient id="gGloss" cx=".35" cy=".3" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<radialGradient id="gOilPool" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#F2C94C" stop-opacity=".75"/><stop offset=".7" stop-color="#D9A92E" stop-opacity=".45"/><stop offset="1" stop-color="#C08A1E" stop-opacity="0"/></radialGradient>
<linearGradient id="gPaper" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E9D7B4"/><stop offset="1" stop-color="#CDB48A"/></linearGradient>
<linearGradient id="gSteel" x1="0" x2="1"><stop offset="0" stop-color="#6f767d"/><stop offset=".3" stop-color="#c9cfd5"/><stop offset=".55" stop-color="#f2f4f6"/><stop offset="1" stop-color="#7d848b"/></linearGradient>
<radialGradient id="gFryOil" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#F6CF5A"/><stop offset=".7" stop-color="#D7A230"/><stop offset="1" stop-color="#9C6D14"/></radialGradient>
<radialGradient id="gColdOil" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#E9D78A"/><stop offset=".7" stop-color="#CDB55A"/><stop offset="1" stop-color="#8E7A2C"/></radialGradient>
<linearGradient id="gPan" x1="0" x2="1"><stop offset="0" stop-color="#1c1f22"/><stop offset=".35" stop-color="#4a5056"/><stop offset=".6" stop-color="#2c3136"/><stop offset="1" stop-color="#121417"/></linearGradient>
<radialGradient id="gLemon" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#FFF3A8"/><stop offset=".7" stop-color="#F7D23E"/><stop offset="1" stop-color="#D9A81C"/></radialGradient>
<linearGradient id="gWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D9A469"/><stop offset="1" stop-color="#A8723A"/></linearGradient>
<radialGradient id="gDough" cx=".45" cy=".35" r=".75"><stop offset="0" stop-color="#FFF6DD"/><stop offset=".7" stop-color="#F3DFAE"/><stop offset="1" stop-color="#D9BC7A"/></radialGradient>`;

// ---- fondo: motas cálidas muy tenues que suben, dentro del cuadro y detrás de todo ----
(() => {
  const DECO = document.getElementById('deco');
  const vv = [...Array(9)].map(() => { const r = 30 + rnd() * 50; return { d: div('mota', null, `width:${r * 2}px;height:${r * 2}px`, DECO), x: 160 + rnd() * 760, r, v: 22 + rnd() * 18, ph: rnd() * 2000 }; });
  window.ON_RENDER = t => {
    for (const b of vv) {
      const k = ((t * b.v + b.ph) % 1200) / 1200, y = lerp(1560, 320, k);
      b.d.style.transform = `translate(${f1(b.x - b.r + Math.sin(t * .5 + b.ph) * 30)}px,${f1(y - b.r)}px)`;
      b.d.style.opacity = f1(Math.sin(Math.PI * k));
    }
  };
})();

// ---- escenas propias ----
SCENES.gancho = ({ s, add }) => {
  // cortes del gancho, sacados de la voz: «así no» (primer corte) y «así sí» (segundo)
  if (s.words && s.words.length) {
    const ix = s.words.map((w, i) => /^así$/i.test(w.w.replace(/[^\wáéíóúñ]/gi, '')) ? i : -1).filter(i => i >= 0);
    if (ix.length >= 2) s.illus.cuts = [s.words[ix[0]].start - s.start - .05, s.words[ix[1]].start - s.start - .05];
  }
  add(s.badge, 'rn', '', { instant: true });
  add(md(s.title), 'c title hk', 'top:300px;padding:0 30px', { instant: true });
  add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1560px', { instant: true });
};
SCENES.cierre = ({ s, add, anims }) => {
  add(md(s.title), 'c title', 'top:262px;padding:0 40px;font-size:108px', { at: .05, dy: 60 });
  const cw = add('', 'chips', 'left:50px;right:50px;top:545px', { at: 0, raw: true });
  const ch = div('chip cta', chipHTML(s.chip), null, cw); anims.push([ch, { at: .3, scale: .6, dy: 20 }]);
};

// ================= piezas =================
// contorno irregular (masa escaldada que se hincha en bultos): radio con armónicos y aplastado en vertical (tres cuartos)
function bunPts(cx, cy, r, sd, sq = .88, rough = 1) {
  const R = RNG(sd), ph = [R() * 6.3, R() * 6.3, R() * 6.3, R() * 6.3], pts = [];
  for (let i = 0; i < 40; i++) {
    const a = i / 40 * Math.PI * 2;
    const k = 1 + rough * (.065 * Math.sin(3 * a + ph[0]) + .045 * Math.sin(5 * a + ph[1]) + .018 * Math.sin(8 * a + ph[2]) + .006 * Math.sin(13 * a + ph[3]));
    pts.push([cx + Math.cos(a) * r * k, cy + Math.sin(a) * r * k * sq]);
  }
  return pts;
}
const smooth = pts => {
  const n = pts.length; let d = '';
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    if (!i) d += `M${f1(p1[0])},${f1(p1[1])}`;
    d += ` C${f1(p1[0] + (p2[0] - p0[0]) / 6)},${f1(p1[1] + (p2[1] - p0[1]) / 6)} ${f1(p2[0] - (p3[0] - p1[0]) / 6)},${f1(p2[1] - (p3[1] - p1[1]) / 6)} ${f1(p2[0])},${f1(p2[1])}`;
  }
  return d + 'Z';
};

// BUÑUELO entero, dorado, hinchado, con bultos, grietas, burbujitas de fritura, motas de perejil y brillos de aceite caliente
function bunuelo(parent, cx, cy, r, sd = 1, o = {}) {
  const g = G(parent), R = RNG(sd * 7 + 3);
  if (!o.noShadow) mk('ellipse', { cx: cx + r * .08, cy: cy + r * .78, rx: r * 1.02, ry: r * .26, fill: 'rgba(40,20,5,.35)' }, g);
  const body = smooth(bunPts(cx, cy, r, sd));
  mk('path', { d: body, fill: 'url(#gBun)' }, g);
  const id = 'bc' + (++uid);
  const cp = mk('clipPath', { id }, parent.ownerSVGElement.querySelector('defs')); mk('path', { d: body }, cp);
  const inner = G(g, { 'clip-path': `url(#${id})` });
  // bultos de la masa (hinchada): zonas claras arriba y una sombra cálida abajo de cada uno
  const nb = 6;
  for (let i = 0; i < nb; i++) {
    const a = -2.4 + i * 0.85 + R() * .4, d = r * (.25 + R() * .4);
    const bx = cx + Math.cos(a) * d, by = cy + Math.sin(a) * d * .8 - r * .08, br = r * (.32 + R() * .16);
    mk('ellipse', { cx: f1(bx + br * .1), cy: f1(by + br * .35), rx: f1(br * 1.05), ry: f1(br * .75), fill: '#A9561A', opacity: .35 }, inner);
    mk('ellipse', { cx: f1(bx), cy: f1(by), rx: f1(br), ry: f1(br * .82), fill: 'url(#gBump)' }, inner);
  }
  // grietas finas entre bultos
  for (let i = 0; i < 4; i++) {
    const a = R() * 6.3, d0 = r * (.15 + R() * .3), x0 = cx + Math.cos(a) * d0, y0 = cy + Math.sin(a) * d0 * .8;
    const x1 = x0 + (R() - .5) * r * .7, y1 = y0 + (R() - .3) * r * .4;
    mk('path', { d: `M${f1(x0)},${f1(y0)} Q${f1((x0 + x1) / 2 + (R() - .5) * 20)},${f1((y0 + y1) / 2 + 12)} ${f1(x1)},${f1(y1)}`, stroke: '#8A4410', 'stroke-width': f1(r * .035), fill: 'none', 'stroke-linecap': 'round', opacity: .55 }, inner);
  }
  // textura de fritura: burbujitas y poros
  for (let i = 0; i < Math.round(r * .5); i++) {
    const a = R() * 6.3, d = Math.sqrt(R()) * r * .92, x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d * .86, s = r * (.018 + R() * .03);
    mk('circle', { cx: f1(x), cy: f1(y), r: f1(s), fill: R() < .55 ? '#9A5214' : '#FFE0A0', opacity: f1(.35 + R() * .4) }, inner);
  }
  // motas de perejil asomando
  for (let i = 0; i < (o.flecks ?? 4); i++) {
    const a = R() * 6.3, d = R() * r * .75, x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d * .8;
    mk('ellipse', { cx: f1(x), cy: f1(y), rx: f1(r * .045), ry: f1(r * .026), transform: `rotate(${f1(R() * 180)} ${f1(x)} ${f1(y)})`, fill: K.parsleyDk, opacity: .85 }, inner);
  }
  // volumen de bola: sombra abajo a la derecha y luz rebotada en la base
  mk('ellipse', { cx: f1(cx - r * .2), cy: f1(cy - r * .25), rx: f1(r * 1.55), ry: f1(r * 1.35), fill: 'url(#gShade)' }, inner);
  mk('path', { d: `M${f1(cx - r * .7)},${f1(cy + r * .55)} Q${f1(cx)},${f1(cy + r * .95)} ${f1(cx + r * .7)},${f1(cy + r * .55)}`, stroke: '#FFC874', 'stroke-width': f1(r * .05), fill: 'none', opacity: .45, 'stroke-linecap': 'round' }, inner);
  // borde oscuro de la costra (volumen)
  mk('path', { d: body, fill: 'none', stroke: '#7A3A0C', 'stroke-width': f1(r * .04), opacity: .55 }, g);
  // brillos del aceite recién frito
  const glints = [];
  for (let i = 0; i < 3; i++) {
    const x = cx - r * (.42 - i * .26) + R() * 10, y = cy - r * (.5 - i * .1) + R() * 10;
    glints.push(mk('ellipse', { cx: f1(x), cy: f1(y), rx: f1(r * (.13 - i * .03)), ry: f1(r * (.07 - i * .015)), fill: 'url(#gGloss)', transform: `rotate(-25 ${f1(x)} ${f1(y)})` }, g));
  }
  return { g, glint: t => glints.forEach((e, i) => e.setAttribute('opacity', f1(.65 + .35 * Math.sin(t * 2.2 + i * 1.7 + sd)))) };
}

// BUÑUELO ABIERTO: media cáscara dorada detrás y la cara del corte hacia delante: miga esponjosa con alvéolos,
// lascas blancas de bacalao y perejil. ang: inclinación de la cara.
function abierto(parent, cx, cy, r, sd = 5, o = {}) {
  const g = G(parent), R = RNG(sd * 13 + 1);
  if (!o.noShadow) mk('ellipse', { cx: cx, cy: cy + r * .72, rx: r * 1.08, ry: r * .26, fill: 'rgba(40,20,5,.35)' }, g);
  // cáscara (la mitad de atrás, abombada): la misma costra con bultos y poros que los enteros
  const SH = bunuelo(g, cx, cy - r * .12, r, sd, { noShadow: true, flecks: 3 });
  // cara del corte: elipse irregular, inclinada hacia la cámara
  const fr = r * .86, fcy = cy + r * .06;
  const facePts = bunPts(cx, fcy, fr, sd + 9, .62, .55);
  const face = smooth(facePts);
  // canto de la costra alrededor del corte
  mk('path', { d: smooth(bunPts(cx, fcy + 6, fr * 1.06, sd + 9, .66, .55)), fill: '#B9681E' }, g);
  mk('path', { d: face, fill: 'url(#gCrumb)' }, g);
  const id = 'fc' + (++uid); const cp = mk('clipPath', { id }, parent.ownerSVGElement.querySelector('defs')); mk('path', { d: face }, cp);
  const inn = G(g, { 'clip-path': `url(#${id})` });
  // huecos de aire irregulares (la masa se ha inflado): pared en sombra arriba, canto claro abajo
  const cav = [[.1, -.08, .3], [-.42, .12, .2], [.48, .22, .18], [-.12, .4, .16], [-.5, -.28, .13], [.4, -.36, .12]];
  cav.forEach(([ux, uy, ur], i) => {
    const x = cx + ux * fr, y = fcy + uy * fr * .6, hr = ur * fr;
    mk('path', { d: smooth(bunPts(x, y, hr, sd + 30 + i, .62, 1.8)), fill: '#CFA45C' }, inn);
    mk('path', { d: smooth(bunPts(x + hr * .05, y + hr * .2, hr * .86, sd + 30 + i, .5, 1.8)), fill: '#E6C88C' }, inn);
    mk('path', { d: `M${f1(x - hr * .8)},${f1(y + hr * .3)} Q${f1(x)},${f1(y + hr * .78)} ${f1(x + hr * .8)},${f1(y + hr * .3)}`, stroke: '#FFF6DE', 'stroke-width': f1(Math.max(2.5, hr * .12)), fill: 'none', 'stroke-linecap': 'round' }, inn);
  });
  // poros pequeños
  for (let i = 0; i < (o.holes ?? 16); i++) {
    const a = R() * 6.3, d = Math.sqrt(R()) * fr * .9, x = cx + Math.cos(a) * d, y = fcy + Math.sin(a) * d * .58, hr = fr * (.015 + R() * .025);
    mk('ellipse', { cx: f1(x), cy: f1(y), rx: f1(hr), ry: f1(hr * .7), fill: '#D9B575' }, inn);
  }
  // bacalao desmigado: trozos irregulares blanco nacarado, con sombra suave y brillo (sin rayas)
  const flakes = (o.flakes ?? 7) + 3;
  const spots = [[-.62, -.05], [.66, .02], [-.3, .5], [.3, .55], [-.72, .38], [.72, .42], [-.08, -.55], [-.38, -.5], [.32, -.18], [.05, .2], [-.2, -.2], [.55, -.5]];
  for (let i = 0; i < flakes; i++) {
    const [ux, uy] = spots[i % spots.length], x = cx + ux * fr * .95 + (R() - .5) * 8, y = fcy + uy * fr * .55 + (R() - .5) * 6, w = fr * (.1 + R() * .07);
    mk('path', { d: smooth(bunPts(x + 2, y + w * .25, w, sd + 50 + i, .62, 2.2)), fill: '#CDBFA6', opacity: .8 }, inn);
    mk('path', { d: smooth(bunPts(x, y, w, sd + 50 + i, .6, 2.2)), fill: 'url(#gCod)' }, inn);
    mk('ellipse', { cx: f1(x - w * .3), cy: f1(y - w * .2), rx: f1(w * .32), ry: f1(w * .14), fill: '#fff' }, inn);
  }
  // perejil picado
  for (let i = 0; i < (o.parsley ?? 10); i++) {
    const a = R() * 6.3, d = Math.sqrt(R()) * fr * .85, x = cx + Math.cos(a) * d, y = fcy + Math.sin(a) * d * .56;
    mk('ellipse', { cx: f1(x), cy: f1(y), rx: f1(fr * .035), ry: f1(fr * .02), transform: `rotate(${f1(R() * 180)} ${f1(x)} ${f1(y)})`, fill: R() < .5 ? K.parsley : K.parsleyDk }, inn);
  }
  // borde de la miga más oscuro (lo que toca la costra)
  mk('path', { d: face, fill: 'none', stroke: '#D9B06A', 'stroke-width': f1(r * .05) }, g);
  const gl = mk('ellipse', { cx: f1(cx - r * .45), cy: f1(cy - r * .62), rx: f1(r * .14), ry: f1(r * .07), fill: 'url(#gGloss)', transform: `rotate(-25 ${f1(cx - r * .45)} ${f1(cy - r * .62)})` }, g);
  return { g, faceY: fcy, glint: t => { SH.glint(t); gl.setAttribute('opacity', f1(.7 + .3 * Math.sin(t * 2.4 + sd))); } };
}

// BUÑUELO MALO: plano, pálido, apelmazado, con manchas de aceite y una gota que cae; charco de aceite debajo en el papel
function malo(parent, cx, cy, r, sd = 3) {
  const g = G(parent), R = RNG(sd * 5 + 2);
  const pool = mk('ellipse', { cx, cy: cy + r * .3, rx: r * 1.35, ry: r * .45, fill: 'url(#gOilPool)' }, g);
  const pts = bunPts(cx, cy, r * 1.1, sd, .42, .6);
  const body = smooth(pts);
  mk('path', { d: smooth(bunPts(cx, cy + r * .12, r * 1.08, sd, .4, .6)), fill: '#7E5E24' }, g);
  mk('path', { d: body, fill: 'url(#gPale)' }, g);
  for (let i = 0; i < 9; i++) { const a = R() * 6.3, d = Math.sqrt(R()) * r * .9; mk('ellipse', { cx: f1(cx + Math.cos(a) * d), cy: f1(cy + Math.sin(a) * d * .35), rx: f1(r * (.08 + R() * .1)), ry: f1(r * (.03 + R() * .04)), fill: '#A88A45', opacity: .7 }, g); }
  // película de aceite: brillo amarillo grande y húmedo
  mk('ellipse', { cx: cx - r * .2, cy: cy - r * .12, rx: r * .55, ry: r * .1, fill: '#F6DC72', opacity: .7 }, g);
  mk('ellipse', { cx: cx - r * .3, cy: cy - r * .15, rx: r * .22, ry: r * .04, fill: '#fff', opacity: .7 }, g);
  const drop = mk('path', { fill: '#EBC24A', stroke: '#C7981E', 'stroke-width': 2 }, g);
  return {
    g, live: t => {
      const k = (t * .7) % 1, x = cx + r * .85, y = cy + r * .15 + k * k * r * .6;
      drop.setAttribute('d', `M${f1(x)},${f1(y - 16)} Q${f1(x + 9)},${f1(y)} ${f1(x)},${f1(y + 7)} Q${f1(x - 9)},${f1(y)} ${f1(x)},${f1(y - 16)}Z`);
      drop.setAttribute('opacity', f1(1 - k * .6)); pool.setAttribute('rx', f1(r * (1.3 + .06 * Math.sin(t * 1.5))));
    }
  };
}

// PLATO blanco en tres cuartos con borde y canto
function plato(parent, cx, cy, RX, RY) {
  const g = G(parent);
  mk('ellipse', { cx, cy: cy + RY * .2, rx: RX * 1.02, ry: RY * 1.0, fill: 'rgba(0,0,0,.38)' }, g);
  mk('ellipse', { cx, cy: cy + 16, rx: RX, ry: RY, fill: 'url(#gPlateSide)' }, g);
  mk('ellipse', { cx, cy, rx: RX, ry: RY, fill: K.plate, stroke: K.plateEdge, 'stroke-width': 3 }, g);
  mk('ellipse', { cx, cy: cy + RY * .05, rx: RX * .74, ry: RY * .7, fill: 'url(#gPlate)', stroke: '#E4DED3', 'stroke-width': 4 }, g);
  mk('path', { d: `M${cx - RX * .82},${cy - RY * .35} Q${cx - RX * .55},${cy - RY * .92} ${cx},${cy - RY * .96}`, stroke: '#fff', 'stroke-width': 10, fill: 'none', 'stroke-linecap': 'round', opacity: .9 }, g);
  return g;
}

// gajo de limón y ramita de perejil
function limon(parent, x, y, s = 1, rot = 0) {
  // gajo de limón de lado: corteza gruesa, pulpa con sus segmentos y brillo
  const g = G(parent, { transform: `translate(${x},${y}) rotate(${rot}) scale(${s})` });
  mk('ellipse', { cx: 0, cy: 18, rx: 92, ry: 16, fill: 'rgba(0,0,0,.25)' }, g);
  mk('path', { d: 'M-90,10 Q0,-92 90,10 Q0,34 -90,10Z', fill: '#E3B11C' }, g);
  mk('path', { d: 'M-82,6 Q0,-80 82,6 Q0,16 -82,6Z', fill: '#FFF6C8' }, g);
  mk('path', { d: 'M-74,4 Q0,-70 74,4 Q0,12 -74,4Z', fill: 'url(#gLemon)' }, g);
  for (let i = -3; i <= 3; i++) mk('path', { d: `M0,8 L${f1(i * 22)},${f1(-58 + Math.abs(i) * 9)}`, stroke: '#FFF3B0', 'stroke-width': 4 }, g);
  mk('ellipse', { cx: -26, cy: -34, rx: 18, ry: 6, fill: '#fff', opacity: .8 }, g);
  return g;
}
function perejil(parent, x, y, s = 1, rot = 0) {
  // perejil rizado: tallo y un ramillete de bolitas verdes con luz y sombra
  const g = G(parent, { transform: `translate(${x},${y}) rotate(${rot}) scale(${s})` }), R = RNG(Math.round(x + y));
  mk('path', { d: 'M0,0 Q6,-30 4,-56', stroke: K.parsleyDk, 'stroke-width': 6, fill: 'none', 'stroke-linecap': 'round' }, g);
  const pts = [...Array(14)].map((_, i) => { const a = i / 14 * 6.3, d = 14 + R() * 22; return [Math.cos(a) * d, -78 + Math.sin(a) * d * .8, 13 + R() * 7]; });
  pts.forEach(([px, py, pr]) => mk('circle', { cx: f1(px), cy: f1(py + 3), r: f1(pr), fill: K.parsleyDk }, g));
  pts.forEach(([px, py, pr]) => mk('circle', { cx: f1(px), cy: f1(py), r: f1(pr * .88), fill: K.parsley }, g));
  pts.forEach(([px, py, pr]) => mk('circle', { cx: f1(px - pr * .3), cy: f1(py - pr * .3), r: f1(pr * .35), fill: '#7CC86A', opacity: .8 }, g));
  return g;
}
// cuenco de alioli
function alioli(parent, x, y, s = 1) {
  const g = G(parent, { transform: `translate(${x},${y}) scale(${s})` });
  mk('ellipse', { cx: 0, cy: 34, rx: 82, ry: 18, fill: 'rgba(0,0,0,.25)' }, g);
  mk('path', { d: 'M-78,0 Q-70,52 0,56 Q70,52 78,0Z', fill: '#2F6E7A' }, g);
  mk('ellipse', { cx: 0, cy: 0, rx: 78, ry: 24, fill: '#3E8996' }, g);
  mk('ellipse', { cx: 0, cy: 2, rx: 66, ry: 18, fill: K.alioli }, g);
  mk('path', { d: 'M-30,-2 Q0,-22 26,-4 Q4,-10 -30,-2Z', fill: '#fff', opacity: .9 }, g);
  return g;
}
const marca = (parent, ok) => {
  const g = G(parent);
  mk('circle', { cx: 0, cy: 0, r: 52, fill: ok ? '#2E8B57' : '#C8372B', stroke: '#FFF8EC', 'stroke-width': 8 }, g);
  mk('path', { d: ok ? 'M-22,2 L-6,18 L24,-14' : 'M-18,-18 L18,18 M18,-18 L-18,18', stroke: '#fff', 'stroke-width': 13, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', fill: 'none' }, g);
  return g;
};
const showMarca = (m, x, y, lt, at) => { const k = eBack(p(lt, at, .45)); vis(m, p(lt, at, .15)); m.setAttribute('transform', `translate(${x},${y}) scale(${f1(Math.max(.01, k))})`); };
const vapor = (parent, n = 3, w = 24) => { const gg = G(parent, { filter: 'url(#fBlur)' }); return [...Array(n)].map(() => mk('path', { fill: 'none', stroke: 'rgba(255,255,255,.5)', 'stroke-width': w, 'stroke-linecap': 'round' }, gg)); };
const moverVapor = (paths, xs, base, t, h = 230) => paths.forEach((e, i) => { e.setAttribute('d', steamD(xs[i], base, i, t, h)); e.setAttribute('opacity', f1(.45 + .4 * Math.sin(t * 1.3 + i))); });
const svgText = (parent, x, y, txt, size, o = {}) => { const e = mk('text', { x, y, 'text-anchor': o.anchor || 'middle', 'font-family': 'Inter', 'font-weight': o.w || 800, 'font-size': size, fill: o.fill || K.ink, 'letter-spacing': o.ls ?? -1 }, parent); e.textContent = txt; return e; };

// MONTÓN DE BUÑUELOS en el plato (propuesta A): pirámide de 7 enteros y uno abierto delante
function monton(parent, cx, cy, s = 1) {
  const g = G(parent), B = [];
  const lay = [[-150, -175, 92, 11], [0, -205, 96, 12], [150, -170, 90, 13], [-230, -60, 100, 14], [230, -55, 98, 15], [-90, -95, 108, 16], [95, -100, 106, 17]];
  lay.forEach(([x, y, r, sd]) => B.push(bunuelo(g, cx + x * s, cy + y * s, r * s, sd)));
  const A = abierto(g, cx + 5 * s, cy + 45 * s, 168 * s, 21, { holes: 18, flakes: 7 });
  return { g, B, A, glint: t => { B.forEach(b => b.glint(t)); A.glint(t); } };
}

// TABLA con papel de estraza (propuesta B): buñuelos sueltos y uno partido en dos delante
function tabla(parent, cx, cy, s = 1) {
  const g = G(parent), B = [];
  mk('path', { d: `M${cx - 470},${cy - 150} L${cx + 430},${cy - 230} L${cx + 480},${cy + 250} L${cx - 430},${cy + 330}Z`, fill: 'rgba(0,0,0,.35)', transform: 'translate(10,24)' }, g);
  mk('path', { d: `M${cx - 470},${cy - 150} L${cx + 430},${cy - 230} L${cx + 480},${cy + 250} L${cx - 430},${cy + 330}Z`, fill: 'url(#gWood)' }, g);
  mk('path', { d: `M${cx - 430},${cy + 330} L${cx + 480},${cy + 250} L${cx + 480},${cy + 280} L${cx - 430},${cy + 362}Z`, fill: K.woodDk }, g);
  for (let i = 0; i < 7; i++) mk('path', { d: `M${cx - 460 + i * 6},${cy - 120 + i * 62} Q${cx},${cy - 150 + i * 60} ${cx + 440},${cy - 200 + i * 62}`, stroke: '#B07A40', 'stroke-width': 3, fill: 'none', opacity: .6 }, g);
  mk('path', { d: `M${cx - 380},${cy - 120} L${cx + 330},${cy - 190} L${cx + 380},${cy + 200} L${cx - 330},${cy + 260}Z`, fill: 'url(#gPaper)' }, g);
  mk('path', { d: `M${cx - 380},${cy - 120} L${cx + 330},${cy - 190}`, stroke: '#F4E7CC', 'stroke-width': 6 }, g);
  const lay = [[-230, -110, 92, 31], [-40, -150, 96, 32], [170, -150, 90, 33], [-300, 40, 100, 34], [280, -10, 98, 35]];
  lay.forEach(([x, y, r, sd]) => B.push(bunuelo(g, cx + x * s, cy + y * s, r * s, sd)));
  const A1 = abierto(g, cx - 60 * s, cy + 90 * s, 150 * s, 41, { holes: 18, flakes: 8 });
  const A2 = abierto(g, cx + 170 * s, cy + 130 * s, 120 * s, 42, { holes: 12, flakes: 6 });
  return { g, B, A: A1, glint: t => { B.forEach(b => b.glint(t)); A1.glint(t); A2.glint(t); } };
}

// ================= ILUSTRACIONES =================
// PLATO de prueba (control/plato_a.png y plato_b.png): solo el plato, sin texto
ILL.prueba = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  let M, steamX;
  if (o.v === 'a') {
    plato(root, 540, 1180, 460, 210);
    limon(root, 250, 1290, 1.05, -12); perejil(root, 760, 1300, 1.1, 30); perejil(root, 300, 1300, .9, -40);
    alioli(root, 860, 1080, .9);
    M = monton(root, 520, 1180, 1); steamX = [420, 540, 660];
  } else {
    M = tabla(root, 540, 1130, 1);
    alioli(root, 850, 950, .9); limon(root, 230, 1370, 1, -8); perejil(root, 700, 1380, 1, 20);
    steamX = [380, 500, 660];
  }
  const st = vapor(G(root), 3);
  return (lt, D, t) => { M.glint(t); moverVapor(st, steamX, 1060, t, 260); };
};

// PLATO: gancho (plato entero con acercamiento y, arriba a la izquierda, la viñeta «así no»; corte al primer plano del
// buñuelo plano y aceitoso cuando la voz dice «así no»; corte al primer plano del buñuelo abierto cuando dice «así sí») y cierre
ILL.plato = (box, o) => {
  const hook = o.mode === 'hook', svg = page(box, DEFS);
  const cuts = o.cuts || [1.4, 2.9];
  const root = G(svg), zoom = G(root);
  const cx = 540, cy = hook ? 1190 : 1120;
  plato(zoom, cx, cy, 450, 206);
  limon(zoom, cx - 300, cy + 120, 1.05, -12); perejil(zoom, cx + 230, cy + 150, 1.15, 25); perejil(zoom, cx - 250, cy + 130, .95, -30);
  alioli(zoom, cx + 320, cy - 100, .9);
  const M = monton(zoom, cx - 20, cy, 1);
  const steam = vapor(G(zoom), 3);
  let ins = null, bad = null, close = null, frame = null, cpUrl = null, mNo = null, mSi = null, steamC = null, Mc = null, tagNo = null;
  if (hook) {
    // viñeta «así no» (fuera del acercamiento): buñuelo plano en su charco de aceite
    ins = G(svg);
    mk('rect', { x: 70, y: 590, width: 330, height: 250, rx: 34, fill: '#0B2229', stroke: '#C8372B', 'stroke-width': 6 }, ins);
    const insClip = clip(svg, c => mk('rect', { x: 70, y: 590, width: 330, height: 250, rx: 34 }, c));
    const insIn = G(ins, { 'clip-path': insClip });
    mk('rect', { x: 70, y: 590, width: 330, height: 250, fill: 'url(#gPaper)' }, insIn);
    const small = malo(insIn, 235, 745, 100, 4);
    tagNo = G(ins); mk('rect', { x: 90, y: 604, width: 150, height: 50, rx: 25, fill: '#C8372B' }, tagNo); svgText(tagNo, 165, 640, 'ASÍ NO', 30, { ls: 1 });
    ins._live = small.live;
    // primer plano malo
    cpUrl = clip(svg, c => mk('rect', { x: 60, y: 600, width: 960, height: 900, rx: 48 }, c));
    bad = G(svg, { 'clip-path': cpUrl });
    mk('rect', { x: 60, y: 600, width: 960, height: 900, fill: '#0B2229' }, bad);
    mk('rect', { x: 60, y: 600, width: 960, height: 900, fill: 'url(#gPaper)' }, bad);
    [[200, 760, 60], [860, 1380, 80], [180, 1360, 50]].forEach(([x, y, r]) => mk('ellipse', { cx: x, cy: y, rx: r, ry: r * .6, fill: 'url(#gOilPool)' }, bad));
    const big = malo(bad, 540, 1150, 330, 4);
    bad._live = big.live; bad._big = big.g; mNo = marca(bad, false);
    // primer plano bueno: el mismo plato, muy cerca del buñuelo abierto
    close = G(svg, { 'clip-path': cpUrl });
    mk('rect', { x: 60, y: 600, width: 960, height: 900, fill: '#10303a' }, close);
    const cz = G(close);
    plato(cz, cx, cy, 460, 210); Mc = monton(cz, cx - 20, cy, 1);
    perejil(cz, cx + 230, cy + 150, 1.15, 25); limon(cz, cx - 300, cy + 120, 1.05, -12);
    close._z = cz; steamC = vapor(G(close), 3, 34); mSi = marca(close, true);
    frame = mk('rect', { x: 60, y: 600, width: 960, height: 900, rx: 48, fill: 'none', stroke: 'rgba(255,248,236,.85)', 'stroke-width': 6 }, svg);
  }
  return (lt, D, t) => {
    M.glint(t);
    if (hook) {
      const ph = lt < cuts[0] ? 0 : lt < cuts[1] ? 1 : 2;
      vis(root, ph === 0 ? 1 : 0); vis(ins, ph === 0 ? 1 : 0); vis(bad, ph === 1 ? 1 : 0); vis(close, ph === 2 ? 1 : 0); vis(frame, ph ? 1 : 0);
      // acercamiento al plato en los primeros segundos
      zoomT(zoom, cx, cy - 60, lerp(.97, 1.06, eOut(p(lt, 0, cuts[0]))));
      moverVapor(steam, [cx - 110, cx, cx + 110], cy - 160, t, 260);
      ins._live(t); tagNo.setAttribute('transform', `translate(0,${f1(Math.sin(t * 3) * 3)})`);
      if (ph === 1) {
        bad._live(t);
        const k = p(lt, cuts[0], cuts[1] - cuts[0]);
        showMarca(mNo, 880, 720, lt, cuts[0] + .25);
        bad._big.setAttribute('transform', `translate(540,1150) scale(${f1(lerp(1, 1.08, k) * 100) / 100}) translate(-540,-1150)`);
      }
      if (ph === 2) {
        Mc.glint(t);
        const k = p(lt, cuts[1], D - cuts[1]);
        // el buñuelo abierto llena el marco: 2,1× sobre su cara, con un acercamiento lento
        const A = Mc.A, s = lerp(2.0, 2.15, k);
        close._z.setAttribute('transform', `translate(540,1080) scale(${f1(s * 100) / 100}) translate(${f1(-(cx - 15))},${f1(-(cy + 50))})`);
        moverVapor(steamC, [420, 560, 690], 960, t, 330);
        showMarca(mSi, 880, 720, lt, cuts[1] + .25);
      }
    } else {
      appear(root, lt); zoomT(zoom, cx, cy - 60, lerp(1.0, 1.05, p(lt, 0, D)));
      moverVapor(steam, [cx - 110, cx, cx + 110], cy - 160, t, 260);
    }
  };
};

// ---- freidora en corte (vista de lado): para ver si el buñuelo se hunde o flota ----
function freidora(parent, o = {}) {
  const g = G(parent), X0 = 190, X1 = 830, T = 860, B = 1340, L = o.level ?? 960;
  mk('ellipse', { cx: 510, cy: B + 22, rx: 360, ry: 30, fill: 'rgba(0,0,0,.35)' }, g);
  const body = `M${X0},${T} L${X0 + 10},${B - 40} Q${X0 + 14},${B} ${X0 + 60},${B} L${X1 - 60},${B} Q${X1 - 14},${B} ${X1 - 10},${B - 40} L${X1},${T}`;
  mk('path', { d: body + 'Z', fill: '#1a1d20' }, g);
  const id = 'fr' + (++uid); const cp = mk('clipPath', { id }, parent.ownerSVGElement.querySelector('defs'));
  mk('path', { d: `M${X0 + 18},${T} L${X0 + 28},${B - 44} Q${X0 + 32},${B - 18} ${X0 + 70},${B - 18} L${X1 - 70},${B - 18} Q${X1 - 32},${B - 18} ${X1 - 28},${B - 44} L${X1 - 18},${T}Z` }, cp);
  const inside = G(g, { 'clip-path': `url(#${id})` });
  mk('rect', { x: X0, y: T, width: X1 - X0, height: B - T, fill: '#2a2f34' }, inside);
  const oil = mk('rect', { x: X0, y: L, width: X1 - X0, height: B - L, fill: o.cold ? 'url(#gColdOil)' : 'url(#gFryOil)' }, inside);
  const oilHot = mk('rect', { x: X0, y: L, width: X1 - X0, height: B - L, fill: 'url(#gFryOil)', opacity: 0 }, inside);
  mk('rect', { x: X0, y: L - 3, width: X1 - X0, height: 8, fill: '#FFF0B0', opacity: .7 }, inside);
  const content = G(inside);
  // paredes de acero y asas
  mk('path', { d: body, fill: 'none', stroke: 'url(#gSteel)', 'stroke-width': 20, 'stroke-linejoin': 'round' }, g);
  mk('rect', { x: X0 - 70, y: T + 30, width: 70, height: 22, rx: 11, fill: '#30353a' }, g);
  mk('rect', { x: X1, y: T + 30, width: 70, height: 22, rx: 11, fill: '#30353a' }, g);
  mk('rect', { x: X0 - 14, y: T - 12, width: X1 - X0 + 28, height: 20, rx: 10, fill: 'url(#gSteel)' }, g);
  const front = G(g);
  return { g, inside, content, front, oil, oilHot, X0, X1, T, B, L };
}
// burbujas que suben en el aceite (más y más vivas cuanto más caliente)
function burbujas(parent, n, x0, x1, top, bot) {
  const bs = [...Array(n)].map((_, i) => ({ e: mk('circle', { fill: 'none', stroke: '#FFF6C8', 'stroke-width': 3 }, parent), x: x0 + (x1 - x0) * ((i * 37 % n) / n), ph: i * .37, v: .6 + (i % 5) * .15 }));
  return (t, heat = 1, around = null) => bs.forEach((b, i) => {
    const k = ((t * b.v * (.4 + heat) + b.ph) % 1);
    let x = b.x, y = lerp(bot, top, k);
    if (around) { const a = around[i % around.length]; x = a[0] + Math.sin(i * 2.1) * a[2] * .9; y = lerp(a[1] + a[2] * .6, top, k); }
    b.e.setAttribute('cx', f1(x + Math.sin(t * 4 + i) * 4)); b.e.setAttribute('cy', f1(y)); b.e.setAttribute('r', f1(3 + (i % 4) * 2));
    b.e.setAttribute('opacity', f1(heat * (1 - k * .5)));
  });
}
// termómetro de esfera pinzado a la olla: zona azul (frío) y verde (en su punto); el número solo cuando lo dice la voz
function termo(parent, x, y, o = {}) {
  const g = G(parent, { transform: `translate(${x},${y})` });
  mk('rect', { x: -10, y: 40, width: 20, height: 210, rx: 10, fill: 'url(#gSteel)' }, g);
  mk('circle', { cx: 0, cy: 0, r: 96, fill: '#E9ECEF', stroke: '#8E959D', 'stroke-width': 10 }, g);
  mk('path', { d: 'M-66,40 A78,78 0 0 1 -60,-50', stroke: '#3D7FD1', 'stroke-width': 18, fill: 'none' }, g);
  mk('path', { d: 'M38,-68 A78,78 0 0 1 72,30', stroke: '#2E8B57', 'stroke-width': 18, fill: 'none' }, g);
  const nd = mk('path', { d: 'M0,10 L-7,0 L0,-70 L7,0Z', fill: '#C8372B' }, g);
  mk('circle', { cx: 0, cy: 0, r: 12, fill: '#30353a' }, g);
  let num = null;
  if (o.label) { num = svgText(g, 0, 62, o.label, 40, { fill: '#10303a' }); }
  return { g, set: a => nd.setAttribute('transform', `rotate(${f1(a)})`) };
}
// bola de masa en el aceite: r crece al inflarse; col 0 = pálida, 1 = dorada
function bola(parent, sd) {
  const g = G(parent), pale = G(g), gold = G(g);
  bunuelo(pale, 0, 0, 100, sd, { noShadow: true, flecks: 3 });
  const pl = mk('path', { d: smooth(bunPts(0, 0, 100, sd)), fill: '#EBD39A', opacity: .82 }, pale);
  bunuelo(gold, 0, 0, 100, sd, { noShadow: true, flecks: 3 });
  return { g, set: (x, y, r, col, sq = 1) => { g.setAttribute('transform', `translate(${f1(x)},${f1(y)}) scale(${f1(r / 100 * 1000) / 1000},${f1(r / 100 * sq * 1000) / 1000})`); vis(gold, col); vis(pale, 1); vis(pl, 1); } };
}
// cucharilla que deja caer la masa
function cucharilla(parent) {
  const g = G(parent);
  mk('path', { d: 'M0,0 L190,-150', stroke: 'url(#gSteel)', 'stroke-width': 14, 'stroke-linecap': 'round' }, g);
  mk('ellipse', { cx: -10, cy: 8, rx: 46, ry: 26, fill: 'url(#gSteel)', transform: 'rotate(-38 -10 8)' }, g);
  g._blob = mk('path', { d: smooth(bunPts(-12, 0, 36, 7, .7, 1.4)), fill: 'url(#gDough)' }, g);
  return g;
}

// ASÍ NO 1: aceite frío. La masa cae, se va al fondo, se aplasta y se empapa (manchas de aceite); la aguja, en azul
ILL.frio = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const F = freidora(root, { cold: true });
  const b = bola(F.content, 61); const spoon = cucharilla(root); vis(spoon._blob, 0);
  const stains = G(F.content), drops = [...Array(6)].map((_, i) => mk('ellipse', { fill: '#E9C55A', opacity: 0 }, stains));
  const bub = burbujas(F.content, 5, 260, 760, F.L, F.B - 40);
  const T = termo(root, 900, 740); const m = marca(root, false);
  return (lt, D, t) => {
    appear(root, lt);
    T.set(-118 + Math.sin(t * 2) * 2);
    // cae (0,3 → 0,9 s), se hunde despacio hasta el fondo (→ 2,2 s) y se aplasta
    const k1 = p(lt, .3, .6), k2 = eInOut(p(lt, .9, 1.4)), sq = lerp(1, .55, eOut(p(lt, 2.0, .8)));
    const x = 470, r = 78 + 10 * p(lt, 2.0, .8);
    const y = lt < .9 ? lerp(800, F.L + 10, k1 * k1) : lerp(F.L + 10, F.B - 40 - r * sq * .85, k2);
    b.set(x, y, r, 0, sq);
    spoon.setAttribute('transform', `translate(${f1(x + 60)},${f1(lerp(760, 790, p(lt, 0, .3)) - 60 * p(lt, .35, .4))})`); vis(spoon, 1 - p(lt, .7, .3));
    // se empapa: manchas de aceite que aparecen sobre la masa
    drops.forEach((d, i) => { const a = i * 1.05; d.setAttribute('cx', f1(x + Math.cos(a) * r * .55)); d.setAttribute('cy', f1(y + Math.sin(a) * r * .3 * sq)); d.setAttribute('rx', f1(r * .2)); d.setAttribute('ry', f1(r * .1)); vis(d, p(lt, 2.2 + i * .15, .4) * .8); });
    bub(t, .25);
    showMarca(m, 820, 1180, lt, D * .72);
  };
};

// ASÍ NO 2: demasiados a la vez. Caen uno tras otro hasta llenar la olla; la aguja baja al azul y las burbujas se paran
ILL.muchos = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const F = freidora(root);
  const N = 11, pos = [...Array(N)].map((_, i) => [270 + (i % 6) * 95 + (i >= 6 ? 45 : 0), F.L + 20 + (i >= 6 ? 70 : 0) + (i % 2) * 18]);
  const bs = pos.map((_, i) => bola(F.content, 70 + i));
  const bub = burbujas(F.content, 14, 240, 780, F.L, F.B - 40);
  const T = termo(root, 900, 740); const m = marca(root, false);
  return (lt, D, t) => {
    appear(root, lt);
    const fall = i => .3 + i * .16;
    const nIn = bs.reduce((a, _, i) => a + (lt > fall(i) + .3 ? 1 : 0), 0);
    const heat = clamp(1 - nIn / N * .9);
    vis(F.oilHot, 0);
    T.set(lerp(60, -118, eInOut(clamp(nIn / N))));
    bs.forEach((b, i) => {
      const k = p(lt, fall(i), .3), [x, y] = pos[i];
      const yy = k < 1 ? lerp(780, y, k * k) : y + Math.sin(t * 2 + i) * 3;
      b.set(x, yy, 58, lerp(.35, 0, clamp(nIn / N)), 1); vis(b.g, lt > fall(i) ? 1 : 0);
    });
    bub(t, heat);
    showMarca(m, 820, 1210, lt, D * .74);
  };
};

// ASÍ SÍ 1: masa escaldada. Agua y mantequilla hierven en el cazo, cae la harina de golpe y la cuchara la vuelve una bola
ILL.masa = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const cx = 540, cy = 1080;
  // cazo en tres cuartos
  mk('ellipse', { cx, cy: cy + 250, rx: 330, ry: 40, fill: 'rgba(0,0,0,.35)' }, root);
  mk('path', { d: `M${cx - 320},${cy} L${cx - 300},${cy + 230} Q${cx},${cy + 290} ${cx + 300},${cy + 230} L${cx + 320},${cy}Z`, fill: 'url(#gSteel)' }, root);
  mk('rect', { x: cx + 316, y: cy + 10, width: 140, height: 34, rx: 17, fill: '#30353a', transform: `rotate(-14 ${cx + 316} ${cy + 20})` }, root);
  mk('ellipse', { cx, cy, rx: 320, ry: 110, fill: '#5d646b' }, root);
  const water = mk('ellipse', { cx, cy: cy + 12, rx: 296, ry: 96, fill: '#BFD8DE' }, root);
  const id = 'ms' + (++uid); const cp = mk('clipPath', { id }, svg.querySelector('defs')); mk('ellipse', { cx, cy: cy + 12, rx: 296, ry: 96 }, cp);
  const inn = G(root, { 'clip-path': `url(#${id})` });
  const butter = G(inn); mk('path', { d: 'M-60,-20 L40,-40 L70,10 L-30,30Z', fill: '#FFE27A', stroke: '#E0B83A', 'stroke-width': 3 }, butter); mk('path', { d: 'M-60,-20 L40,-40 L44,-24 L-56,-4Z', fill: '#FFF0B0' }, butter);
  const fat = [...Array(7)].map((_, i) => mk('ellipse', { fill: '#FFE27A', opacity: 0 }, inn));
  const bubs = [...Array(12)].map(() => mk('circle', { fill: 'none', stroke: '#fff', 'stroke-width': 3 }, inn));
  const flourPile = mk('ellipse', { cx, cy: cy + 10, rx: 0, ry: 0, fill: '#FBF6EA' }, inn);
  const dough = mk('path', { d: smooth(bunPts(cx, cy + 4, 190, 77, .5, .6)), fill: 'url(#gDough)', opacity: 0 }, inn);
  const doughHi = mk('ellipse', { cx: cx - 60, cy: cy - 30, rx: 60, ry: 16, fill: '#fff', opacity: 0 }, inn);
  // bol de harina que vuelca de golpe
  const bowl = G(root);
  mk('path', { d: 'M-120,0 Q-110,90 0,96 Q110,90 120,0Z', fill: '#C9603A' }, bowl); mk('ellipse', { cx: 0, cy: 0, rx: 120, ry: 34, fill: '#E07A50' }, bowl); mk('ellipse', { cx: 0, cy: 2, rx: 104, ry: 26, fill: '#FBF6EA' }, bowl);
  const stream = mk('path', { fill: '#FBF6EA' }, root);
  const spoon = G(root); mk('path', { d: 'M0,0 L120,-330', stroke: K.wood, 'stroke-width': 22, 'stroke-linecap': 'round' }, spoon); mk('ellipse', { cx: -6, cy: 14, rx: 34, ry: 52, fill: K.wood, transform: 'rotate(20 -6 14)' }, spoon);
  const st = vapor(G(root), 3);
  return (lt, D, t) => {
    appear(root, lt);
    const melt = p(lt, 1.0, 3.0), boil = p(lt, .6, .6), pour = p(lt, D * .63, .6), mix = p(lt, D * .72, D * .2);
    butter.setAttribute('transform', `translate(${cx + 40},${cy + 6}) scale(${f1(Math.max(.01, 1 - melt))})`);
    fat.forEach((e, i) => { e.setAttribute('cx', f1(cx + 40 + Math.cos(i * .9) * (40 + melt * 150))); e.setAttribute('cy', f1(cy + 6 + Math.sin(i * .9) * (16 + melt * 50))); e.setAttribute('rx', f1(14 + melt * 10)); e.setAttribute('ry', f1(6 + melt * 3)); vis(e, melt * (1 - mix) * .9); });
    bubs.forEach((b, i) => { const k = (t * 1.6 + i / 12) % 1; b.setAttribute('cx', f1(cx - 250 + (i * 47 % 500))); b.setAttribute('cy', f1(cy + 60 - k * 70)); b.setAttribute('r', f1(4 + k * 8)); vis(b, boil * (1 - k) * (1 - mix)); });
    // bol: entra, vuelca de golpe y se va
    const bIn = eOut(p(lt, D * .5, .5)), bOut = p(lt, D * .63 + .65, .4);
    tr(bowl, lerp(1200, cx - 130, bIn) - bOut * 700, cy - 250 - bOut * 100, lerp(0, -110, eInOut(p(lt, D * .61, .25))));
    if (pour > 0 && pour < 1) { const w = 70 * Math.sin(Math.PI * pour); stream.setAttribute('d', `M${cx - 160},${cy - 230} Q${cx - 100},${cy - 120} ${cx - 20 - w / 2},${cy} L${cx - 20 + w / 2},${cy} Q${cx - 80},${cy - 120} ${cx - 120},${cy - 250}Z`); vis(stream, 1); } else vis(stream, 0);
    flourPile.setAttribute('rx', f1(200 * eOut(pour) * (1 - mix * .3))); flourPile.setAttribute('ry', f1(60 * eOut(pour))); vis(flourPile, pour > 0 ? 1 - mix : 0);
    vis(dough, mix); vis(doughHi, mix * .8);
    dough.setAttribute('transform', `translate(${cx},${cy + 4}) scale(${f1(lerp(1.05, .82, mix))}) translate(${-cx},${-cy - 4})`);
    const sa = t * 5, sx = cx + Math.cos(sa) * 90 * (mix > 0 && mix < 1 ? 1 : .3), sy = cy + Math.sin(sa) * 26;
    tr(spoon, sx, sy - 10, 10); vis(spoon, mix > 0 ? 1 : 0);
    moverVapor(st, [cx - 160, cx, cx + 160], cy - 70, t, 220);
  };
};

// ASÍ SÍ 2: tres huevos de uno en uno (contador 1-2-3) y después el bacalao desmigado con perejil
ILL.huevos = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const cx = 540, cy = 1110;
  mk('ellipse', { cx, cy: cy + 220, rx: 360, ry: 40, fill: 'rgba(0,0,0,.35)' }, root);
  mk('path', { d: `M${cx - 360},${cy - 40} Q${cx - 340},${cy + 230} ${cx},${cy + 240} Q${cx + 340},${cy + 230} ${cx + 360},${cy - 40}Z`, fill: '#E8E2D6' }, root);
  mk('path', { d: `M${cx - 300},${cy + 100} Q${cx},${cy + 230} ${cx + 300},${cy + 100}`, stroke: '#2F6E7A', 'stroke-width': 18, fill: 'none' }, root);
  mk('ellipse', { cx, cy: cy - 40, rx: 360, ry: 110, fill: '#F7F3EB', stroke: '#D8D2C6', 'stroke-width': 4 }, root);
  const id = 'hv' + (++uid); const cp = mk('clipPath', { id }, svg.querySelector('defs')); mk('ellipse', { cx, cy: cy - 30, rx: 330, ry: 92 }, cp);
  const inn = G(root, { 'clip-path': `url(#${id})` });
  const dough = mk('path', { d: smooth(bunPts(cx, cy - 10, 280, 88, .34, .5)), fill: 'url(#gDough)' }, inn);
  const yolks = [0, 1, 2].map(i => { const g = G(inn); mk('ellipse', { cx: 0, cy: 0, rx: 70, ry: 24, fill: '#FFFBEF', opacity: .85 }, g); mk('ellipse', { cx: 0, cy: -4, rx: 30, ry: 14, fill: '#F7A823' }, g); mk('ellipse', { cx: -8, cy: -9, rx: 9, ry: 4, fill: '#FFE3A0' }, g); return g; });
  const cod = G(inn);
  for (let i = 0; i < 14; i++) { const R = RNG(300 + i), x = cx - 240 + R() * 480, y = cy - 60 + R() * 80, w = 22 + R() * 18; mk('path', { d: smooth(bunPts(x + 2, y + 5, w, 400 + i, .6, 2.2)), fill: '#CDBFA6' }, cod); mk('path', { d: smooth(bunPts(x, y, w, 400 + i, .6, 2.2)), fill: 'url(#gCod)' }, cod); }
  for (let i = 0; i < 16; i++) { const R = RNG(500 + i), x = cx - 250 + R() * 500, y = cy - 70 + R() * 90; mk('ellipse', { cx: f1(x), cy: f1(y), rx: 9, ry: 5, transform: `rotate(${f1(R() * 180)} ${f1(x)} ${f1(y)})`, fill: R() < .5 ? K.parsley : K.parsleyDk }, cod); }
  const egg = G(root); mk('ellipse', { cx: 0, cy: 0, rx: 52, ry: 66, fill: '#F3E3C8', stroke: '#D2BC96', 'stroke-width': 3 }, egg); mk('ellipse', { cx: -16, cy: -22, rx: 12, ry: 18, fill: '#fff', opacity: .7 }, egg);
  const cnt = G(root); mk('circle', { cx: 0, cy: 0, r: 64, fill: '#2E8B57', stroke: '#FFF8EC', 'stroke-width': 6 }, cnt);
  const nums = ['1', '2', '3'].map(n => svgText(cnt, 0, 26, n, 76));
  const m = marca(root, true);
  return (lt, D, t) => {
    appear(root, lt);
    const ti = [2.0, 2.65, 3.3], dur = .5;
    let shown = 0;
    ti.forEach((a, i) => { const k = p(lt, a, dur); if (lt >= a + dur) shown = i + 1; yolks[i].setAttribute('transform', `translate(${cx - 140 + i * 140},${cy - 20}) scale(${f1(Math.max(.01, eBack(p(lt, a + dur, .35))))})`); });
    const cur = ti.findIndex(a => lt >= a && lt < a + dur);
    if (cur >= 0) { const k = p(lt, ti[cur], dur); tr(egg, cx - 140 + cur * 140, lerp(760, cy - 40, k * k), k * 30); vis(egg, 1 - k * .2); } else vis(egg, 0);
    nums.forEach((n, i) => vis(n, shown === i + 1 ? 1 : 0)); vis(cnt, shown > 0 && lt < 4.7 ? 1 : 0); tr(cnt, 860, 760, 0, eBack(p(lt, ti[0] + dur, .3)));
    // el bacalao cae y se mezcla, las yemas desaparecen en la masa
    const ck = p(lt, 4.6, .8);
    vis(cod, ck); cod.setAttribute('transform', `translate(0,${f1((1 - eOut(ck)) * -160)})`);
    yolks.forEach(y => vis(y, 1 - p(lt, 4.5, .6)));
    showMarca(m, 860, 1290, lt, D * .86);
  };
};

// ASÍ SÍ 3: aceite a 180 °C, dos cucharillas y pocos a la vez: cuatro bolas separadas que flotan con burbujas vivas
ILL.tandas = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const F = freidora(root);
  const pos = [[300, F.L + 14], [440, F.L + 22], [580, F.L + 16], [715, F.L + 24]];
  const bs = pos.map((_, i) => bola(F.content, 90 + i));
  const bub = burbujas(F.content, 22, 240, 780, F.L, F.B - 40);
  const T = termo(root, 905, 740, { label: '180 °C' });
  const sp1 = cucharilla(root), sp2 = cucharilla(root);
  const m = marca(root, true);
  return (lt, D, t) => {
    appear(root, lt);
    T.set(lerp(20, 52, eOut(p(lt, 0, .8))) + Math.sin(t * 3) * 1.5);
    const fall = i => .5 + i * .55;
    const around = [];
    bs.forEach((b, i) => {
      const k = p(lt, fall(i), .35), [x, y] = pos[i];
      const age = clamp((lt - fall(i) - .35) / 2.2), r = lerp(44, 60, eOut(age));
      const yy = k < 1 ? lerp(800, y, k * k) : y - r * .25 + Math.sin(t * 2.4 + i) * 4;
      b.set(x, yy, r, lerp(.15, 1, age), 1); vis(b.g, lt > fall(i) ? 1 : 0);
      if (lt > fall(i) + .35) around.push([x, yy, r]);
    });
    // las dos cucharillas: una coge, la otra empuja la masa
    const cur = Math.min(3, Math.floor(Math.max(0, lt - .2) / .55)), xs = pos[cur][0];
    const on = lt < fall(3) + .4 ? 1 : 0;
    vis(sp1._blob, (lt - .2) % .55 < .3 ? 1 : 0); vis(sp2._blob, 0); 
    tr(sp1, xs + 40, 850 + Math.sin(t * 8) * 6, 0, .8); tr(sp2, xs + 75, 825 - Math.sin(t * 8) * 6, -10, .8); vis(sp1, on); vis(sp2, on);
    bub(t, 1, around.length ? around : null);
    showMarca(m, 820, 1240, lt, D * .78);
  };
};

// ASÍ SÍ 4: la levadura lo infla. Una bola crece y se dora flotando; la espumadera la saca a papel de cocina
ILL.infla = (box, o) => {
  const svg = page(box, DEFS), root = G(svg);
  const F = freidora(root);
  const b = bola(F.content, 111);
  const bub = burbujas(F.content, 18, 240, 780, F.L, F.B - 40);
  // espumadera (araña) de alambre
  const sk = G(root);
  mk('path', { d: 'M0,0 L300,-110', stroke: K.wood, 'stroke-width': 18, 'stroke-linecap': 'round' }, sk);
  mk('ellipse', { cx: 0, cy: 0, rx: 120, ry: 40, fill: 'none', stroke: '#B9C0C7', 'stroke-width': 7 }, sk);
  for (let i = -3; i <= 3; i++) mk('path', { d: `M${i * 30},-${Math.sqrt(1 - (i * 30 / 120) ** 2) * 38} L${i * 30},${Math.sqrt(1 - (i * 30 / 120) ** 2) * 38}`, stroke: '#B9C0C7', 'stroke-width': 3 }, sk);
  const lift = G(root); const bl = bunuelo(lift, 0, 0, 100, 111, { noShadow: true });
  const m = marca(root, true);
  return (lt, D, t) => {
    appear(root, lt); bl.glint(t);
    const grow = eOut(p(lt, .2, D * .5)), r = lerp(48, 92, grow), x = 510;
    const up = eInOut(p(lt, D * .62, .7));
    b.set(x, F.L - r * .28 + Math.sin(t * 2.4) * 4, r, grow, 1); vis(b.g, up > 0 ? 0 : 1);
    bub(t, 1, up > 0 ? null : [[x, F.L, r], [x - r * .6, F.L, r * .6], [x + r * .6, F.L, r * .6]]);
    // la espumadera entra por debajo y la levanta
    const inK = eOut(p(lt, D * .5, .5));
    const sx = lerp(760, x, inK), sy = lerp(820, F.L + r * .6, inK) - up * 190;
    tr(sk, sx, sy, -6); vis(sk, inK);
    tr(lift, sx, sy - r * .62, 0, r / 100); vis(lift, up > 0 ? 1 : 0);
    showMarca(m, 840, 1240, lt, D * .8);
  };
};
