// ===== COMÚN 2 · escenas: qué se ve, dónde y cuándo (idéntico en A y en B) =====
const CIF = [[['cuatro', 'patatas'], '4 patatas'], [['kilo', 'y', 'medio'], '1,5 kg'], [['ochenta', 'minutos'], '80 minutos'], [['doscientos', 'grados'], '200 °C'], [['diez', 'minutos'], '10 minutos']];
R.scenes.forEach(s => { s.vw = s.words || []; const o = [], lim = w => w.toLowerCase().replace(/[.,:;]/g, ''); for (let i = 0; i < s.vw.length;) { const c = CIF.find(([k]) => k.every((x, j) => s.vw[i + j] && lim(s.vw[i + j].w) === x)); if (c) { const f = s.vw[i + c[0].length - 1], pu = (f.w.match(/[.,:;]$/) || [''])[0]; o.push({ w: c[1].replace(' ', '\u00a0') + pu, start: s.vw[i].start, end: f.end }); i += c[0].length; } else o.push(s.vw[i++]); } s.words = o; if (s.illus) s.illus.scene = s; });
const at = (s, re, n = 0) => { const w = s.vw.filter(w => re.test(w.w))[n]; return w ? w.start - s.start : 1e9; };
const lienzo = box => { box.parentNode.insertBefore(box, box.parentNode.firstChild); const x = cv(); x.canvas.style.cssText = 'position:absolute;left:0;top:0'; box.appendChild(x.canvas); return x; };
const limpia = x => { x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.clearRect(0, 0, 1080, 1920); };
const marco = (x, k, cx, cy, X, Y, fn) => con(x, () => { x.translate(X, Y); x.scale(k, k); x.translate(-cx, -cy); fn(); });   // encuadre fijo: el punto (cx, cy) del plato va a (X, Y)
const osc = (lt, a = 1) => Math.sin(lt * 2.1) * a;

// plato montado: fuente, patatas, pollo. o: { corte, estado, k: mezcla crudo→asado }
function plato(x, o = {}) { const k = o.k ?? 1, py = o.py || 0;
  mezcla(x, E.fuente(0), E.fuente(1), k); PAT.forEach((q, i) => q[5] || E.pat(x, i, k));
  if (o.py != null || k < 1) con(x, () => { x.globalAlpha = o.ap ?? 1; mezcla(x, E.pollo('cruda', 0), E.pollo('asada', 0), k, 0, py); }); else pon(x, E.pollo('asada', o.corte ? 1 : 0));
  if (o.antes) o.antes();
  PAT.forEach((q, i) => q[5] && E.pat(x, i, k)); if (k > .5) { const g = x.globalAlpha; x.globalAlpha = g * clamp(k * 2 - 1); ROM.forEach(q => E.romero(x, ...q)); x.globalAlpha = g; }
}
// loncha que se abre: k = 0 pegada al pollo … 1 tumbada sobre las patatas
const loncha = (x, k, dx = 0, dy = 0) => { const c = G.corte, e = k; con(x, () => { x.translate(lerp(c.x - 20, c.x - 120, e) + dx, lerp(c.y, c.y + 70, e) + dy); x.rotate(lerp(rad(2), rad(-24), e)); x.scale(lerp(1, 1.12, e), lerp(1, .98, e)); E.loncha(x); }); };
const cae = u => { u = clamp(u); return u < .7 ? (u / .7) ** 2 * 1.0 : 1 - Math.sin((u - .7) / .3 * PI) * .05; };
// cuchillo cortando: k = 0 arriba … 1 abajo del todo; serrucho
const filo = (x, k, t, sale = 0) => con(x, () => { x.translate(272 + sale * 1000, lerp(1040, 1176, k) - sale * 210); x.rotate(rad(41) + Math.sin(t * 17) * .012 * (1 - sale)); x.translate(0, Math.sin(t * 17) * 7 * (1 - sale)); E.cuchillo(x); });

const saca = (x, lt, t, k0, k1, s, sale, ju) => plato(x, { corte: 1, antes: () => { filo(x, lerp(k0, 1, k1), t, sale); loncha(x, cae(s)); E.jugo(x, lt - ju); } });
ILL.gancho = (box, o) => { const x = lienzo(box), c1 = 1.62, c2 = 3.02;
  return (lt, D, t) => { limpia(x);
    if (lt < c1) { saca(x, lt, t, .3, p(lt, 0, .5), clamp(.36 + .64 * p(lt, .1, .6)), ss(p(lt, .74, .5)), 0); E.vapor(x, [420, 560, 700], 850, 560, t, 1); }
    else if (lt < c2) { marco(x, 1.5, 330, 1060, 500, 1010, () => plato(x, { corte: 1, antes: () => { loncha(x, 1); E.jugo(x, lt); } })); E.vapor(x, [520, 760], 760, 540, t, 1); }
    else dentro(x, t, clamp(.55 + .45 * p(lt, c2, 1.6)), 1); }; };
ILL.cierre = (box, o) => { const x = lienzo(box);
  return (lt, D, t) => { limpia(x); saca(x, lt, t, .05, ss(p(lt, .45, .75)), p(lt, .85, .7), ss(p(lt, 1.9, .5)), .75); E.vapor(x, [420, 560, 700], 850, 560, t, 1); }; };

// interior del horno: fuente con el pollo dorándose. k = tostado, f = fuerza de la resistencia
function dentro(x, t, k, f) { pon(x, E.interior()); E.resistencia(x, f * (.86 + .14 * Math.sin(t * 7))); con(x, () => { rr(x, 74, 574, 932, 812, 40); x.clip(); marco(x, .82, 540, 1230, 540, 1214, () => plato(x, { k })); E.calor(x, t, f); E.vapor(x, [380, 540, 700], 880, 660, t, .7); }); pon(x, E.cristal()); }

ILL.secar = (box, o) => { const x = lienzo(box), a = 1.5, dur = 3.6, px = lt => { const u = p(lt, a, dur); return [lerp(250, 900, u) + Math.sin(u * 22) * 34, lerp(1010, 1020, u) + Math.cos(u * 22) * 62 - Math.sin(u * PI) * 40]; };
  return (lt, D, t) => { limpia(x); pon(x, E.tabla()); pon(x, E.pollo('cruda', 0)); const [X, Y] = px(lt), ent = ss(p(lt, .75, .75));
    AGUA.forEach(([a, b, r]) => { const seco = lt > 1.5 ? clamp((X - a + 10) / 40) : 0; if (seco < 1) { x.globalAlpha = 1 - seco; E.agua(x, a, b + ((t * 5 + a) % 9) * .7, r); x.globalAlpha = 1; } });
    if (ent > 0) con(x, () => { x.translate(lerp(-260, X, ent), lerp(760, Y, ent)); x.rotate(Math.sin(lt * 5) * .09); E.papel(x); }); }; };
ILL.alinar = (box, o) => { const x = lienzo(box), c = 1.74, R = RNG(5), GR = [...Array(90)].map(() => [(R() - .5) * 150, R(), 2 + R() * 2.6, R()]), SAL = [...Array(90)].map(() => [330 + R() * 440, 880 + R() * 210, 1.8 + R() * 2]);
  return (lt, D, t) => { limpia(x); pon(x, E.tabla()); pon(x, E.pollo('cruda', 0)); const oil = clamp(p(lt, c + .35, 1.2)); if (oil > 0) { x.globalAlpha = oil; pon(x, E.untado()); x.globalAlpha = 1; }
    const sx = lerp(330, 760, .5 - .5 * Math.cos(Math.min(lt, c) * 3.4)), fin = ss(p(lt, c - .15, .35));
    GR.forEach(([a, u, r, g]) => { const v = (lt * 1.7 + u) % 1; if (lt > .1 && lt < c + .2) E.grano(x, sx + a * (.3 + v * .7), lerp(752, 900 + g * 170, v * v), r); }); SAL.forEach(([a, b, r], i) => { if (lt > .4 + i * .014) E.grano(x, a, b, r); });
    if (fin < 1) con(x, () => { x.translate(sx, 716 - fin * 480); x.rotate(rad(160) + Math.sin(lt * 16) * .1); E.salero(x); });
    const e2 = ss(p(lt, c, .35)); if (e2 > 0) { const ox = lerp(420, 640, ss(p(lt, c + .3, 1.3))); if (lt > c + .3) E.chorro(x, ox - 4, 712, ox - 8, 892 + (ox > 600 ? 14 : 0), 11 + Math.sin(t * 20)); con(x, () => { x.translate(lerp(1500, ox, e2), 706); x.rotate(rad(-103) + Math.sin(lt * 3) * .03); E.aceitera(x); }); } }; };
ILL.cama = (box, o) => { const x = lienzo(box), c = at(o.scene, /^recogen/i) - .08;
  return (lt, D, t) => { limpia(x);
    if (lt < c) { pon(x, E.fuente(0)); PAT.forEach((q, i) => { const u = p(lt, .06 + i * .115, .3); if (u > 0) { const b = lt - .36 - i * .115, reb = b > 0 ? -Math.abs(Math.sin(b * 16)) * 16 * Math.exp(-b * 9) : 0; E.pat(x, i, 0, 0, -(1 - u * u) * 560 + reb); } }); }
    else marco(x, 1.3, 600, 1080, 540, 975, () => { plato(x, {}); const v = lt - c; [[648, 1240, 0], [566, 1246, .33], [764, 1226, .62]].forEach(([a, b, f]) => { const u = ((v * 1.15 + f) % 1); E.gota(x, a, b - 22 + u * u * 66, 9 * Math.min(1, u * 5)); if (u > .86) E.onda(x, a, b + 46, (u - .86) / .14); }); }); }; };
ILL.horno = (box, o) => { const x = lienzo(box), c = at(o.scene, /^si$/i) - .1;
  return (lt, D, t) => { limpia(x);
    if (lt < c) { const u = p(lt, .12, .5), b = lt - .62, reb = b > 0 ? -Math.abs(Math.sin(b * 13)) * 22 * Math.exp(-b * 7) : 0; plato(x, { k: 0, py: -(1 - u * u) * 130 + reb, ap: p(lt, .1, .22) }); }
    else { const u = (lt - c) / (D - c); E.horno(x, t, () => marco(x, .6, 540, 1230, 540, 1186, () => plato(x, { k: .05 + .6 * u })), '200 °C', '80 min'); E.vapor(x, [330, 750], 700, 640, t, .25); } }; };
ILL.fuerte = (box, o) => { const x = lienzo(box), a = at(o.scene, /^sube/i);
  return (lt, D, t) => { limpia(x); dentro(x, t, clamp(.55 + .45 * p(lt, a, 2.6)), lerp(.35, 1, ss(p(lt, a, .7)))); }; };
ILL.punto = (box, o) => { const x = lienzo(box), a = at(o.scene, /^pincha/i), j = at(o.scene, /^jugo/i) - .1, n = at(o.scene, /^nada/i) - .1;
  return (lt, D, t) => { limpia(x); marco(x, 1.3, 640, 1080, 560, 975, () => { plato(x, {}); const T = TAJO, en = ss(p(lt, a, .4)) * (1 - ss(p(lt, j - .1, .4))), ab = ss(p(lt, n, .5));
      if (lt > a + .3) E.tajo(x, ab); if (lt > j) [[-8, 14, 74, 12, 0], [22, 8, 52, 9, .35]].forEach(([u, v, l, w, d]) => { const k = ss(p(lt, j + d, .8)); if (k > 0) E.reguero(x, T.x + u, T.y + v + ab * 14, l * k, w, 1); });
      if (en > 0 || lt < a + .5) con(x, () => { x.translate(lerp(900, T.x + 4, en), lerp(640, T.y, en)); x.rotate(rad(36)); E.pincho(x, en); }); }); E.vapor(x, [330, 520], 800, 560, t, 1); }; };
ILL.reposo = (box, o) => { const x = lienzo(box);
  return (lt, D, t) => { limpia(x); plato(x, {}); E.vapor(x, [330, 470, 610], 850, 560, t, 1); E.reloj(x, 884, 650, 108, p(lt, .3, D - 1.2), '10', 'min'); }; };

E.jugo = (x, lt) => { const c = G.corte, r = (L, u) => L.forEach(([a, b, l, w, d]) => { const k = ss(p(u, d * .5, .6)); if (k > 0) E.reguero(x, c.x + a, c.y + b, l * k, w); });
  r([[-172, 74, 84, 13, 0], [-104, 112, 70, 12, .35]], p(lt, .6, 1.3)); r([[14, 24, 70, 11, .2]], p(lt, .8, 1.5));
  if (lt > 1) [[-140, 214, 0], [-86, 226, .5]].forEach(([a, b, f]) => { const g = (lt * .95 + f) % 1; E.gota(x, c.x + a, c.y + b + g * g * 46, 9 * Math.min(1, g * 4) * (1 - ss(clamp(g * 5 - 4)))); }); };
// ---- fondo: azul petróleo con luz arriba a la izquierda, mesa en sombra y motas de luz que suben despacio ----
(() => { const x = cv(); x.fillStyle = LG(x, 0, 0, 0, 1920, [[0, '#0B2F3F'], [.42, '#134A60'], [.68, '#0D3344'], [1, '#061A23']]); x.fillRect(0, 0, 1080, 1920); x.fillStyle = RG(x, 420, 760, 900, [[0, 'rgba(80,170,196,.36)'], [1, 'rgba(80,170,196,0)']]); x.fillRect(0, 0, 1080, 1920); x.fillStyle = RG(x, 980, 1600, 620, [[0, 'rgba(255,180,80,.12)'], [1, 'rgba(255,180,80,0)']]); x.fillRect(0, 0, 1080, 1920); x.canvas.style.cssText = 'position:absolute;left:0;top:0'; document.getElementById('deco').appendChild(x.canvas);
  const m = cv(); m.canvas.style.cssText = 'position:absolute;left:0;top:0'; document.getElementById('deco').appendChild(m.canvas); const R = RNG(77), P = [...Array(26)].map(() => [R() * 1080, R() * 1920, 2 + R() * 4, 18 + R() * 30, R() * TAU]);
  window.ON_RENDER = t => { m.clearRect(0, 0, 1080, 1920); P.forEach(([a, b, r, v, f]) => { m.globalAlpha = .1 + .22 * Math.abs(Math.sin(t * .9 + f)); m.fillStyle = '#FFD98A'; elip(m, a + Math.sin(t * .5 + f) * 24, (b - t * v + 5760) % 1960 - 20, r, r); m.fill(); }); }; })();
SCENES.gancho = ({ s, add }) => { add(md(s.title), 'c title hk', 'top:262px;padding:0 30px', { instant: true }); add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1560px', { instant: true }); };
SCENES.cierre = ({ s, add }) => { add(md(s.title), 'c title hk', 'top:262px;padding:0 30px', { at: .02, dy: 50 }); add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1560px', { at: .3, scale: .7, dy: 20 }); };
