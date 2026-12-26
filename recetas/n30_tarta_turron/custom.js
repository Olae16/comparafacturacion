// Tarta de turrón (n30, variación 6 «lista para capturar») — montaje de las secuencias 3D propias (3d/*.py → build/clips/<sec>/NNNN.jpg, 30 fps)
// con los rótulos de siempre y unos pocos dibujos 2D encima: vapor, etiquetas de los vasos y reloj de 4 h. Corre dentro de engine.html.
const f1 = n => (+n).toFixed(1), f3 = n => (+n).toFixed(3);
// en los subtítulos, las cifras van con número y unidad, igual que en los títulos y píldoras
const CIF = [[['ciento', 'cincuenta', 'gramos'], '150 g'], [['setenta', 'y', 'cinco', 'gramos'], '75 g'], [['doscientos', 'cincuenta', 'gramos'], '250 g'], [['trescientos', 'mililitros'], '300 ml'], [['doscientos', 'mililitros'], '200 ml'], [['cuatro', 'horas'], '4 horas'], [['un', 'sobre'], '1 sobre']];
R.scenes.forEach(s => { s.vw = s.words || []; const o = []; for (let i = 0; i < s.vw.length;) { const c = CIF.find(([k]) => k.every((x, j) => s.vw[i + j] && s.vw[i + j].w.toLowerCase() === x)); if (c) { o.push({ w: c[1].replace(' ', '\u00a0'), start: s.vw[i].start, end: s.vw[i + c[0].length - 1].end }); i += c[0].length; } else o.push(s.vw[i++]); } s.words = o; if (s.illus) s.illus.scene = s; });
const at = (s, re, n = 0) => { const w = s.vw.filter(w => re.test(w.w))[n]; return w ? w.start - s.start : 1e9; };
const DIR = '../n30_tarta_turron/build/clips/', SEQ = /*SEQ*/{"aplastar": 63, "aterriza": 106, "base": 157, "cazo": 247, "cierre": 99, "cortar": 31, "cuajada": 153, "hervir": 133, "lluvia": 53, "molde_v": 69, "nevera": 1, "porcion": 49, "truco": 201}/*SEQ*/, IM = {};
Object.keys(SEQ).forEach(n => { IM[n] = [...Array(SEQ[n])].map((_, i) => { const im = new Image(); im.src = DIR + n + '/' + String(i + 1).padStart(4, '0') + '.jpg'; return im; }); });
function video(box) {
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1920; c.className = 'v'; box.appendChild(c); const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; let last = '';
  return (n, t, z = 1, dy = 0) => { const S = IM[n]; if (!S || !S.length) return; const i = clamp(Math.floor(t * 30 + 1e-3), 0, S.length - 1), k = n + i + '|' + z + dy; if (k === last || !S[i].naturalWidth) return; last = k; x.setTransform(z, 0, 0, z, 540 * (1 - z), 1400 * (1 - z) - dy); x.drawImage(S[i], 0, 0, 1080, 1920); if (dy) x.drawImage(S[i], 0, S[i].naturalHeight - 3, 1080, 2, 0, 1918, 1080, dy + 3); };
}
const over = box => { const d = div(null, '<svg viewBox="0 0 1080 1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:hidden"><defs><filter id="fb" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="12"/></filter></defs></svg>', 'position:absolute;inset:0', box); return d.firstChild; };
const vapor = (g, xs, y, h) => { const q = mk('g', { filter: 'url(#fb)' }, g), P = xs.map(() => mk('path', { fill: 'none', stroke: '#fff', 'stroke-width': 26, 'stroke-linecap': 'round' }, q)); return (t, k = 1) => P.forEach((e, i) => { e.setAttribute('d', steamD(xs[i], y, i, t, h)); e.setAttribute('opacity', f3(k * (.13 + .07 * Math.sin(t * 1.5 + i * 2)))); }); };
// la imagen va detrás de los textos de su escena
const under = box => box.parentNode.insertBefore(box, box.parentNode.firstChild);
const lento = (lt, D) => 1 + .02 * lt / D;      // en los pasos la imagen nunca se queda del todo quieta
const simple = (...tr) => (box, o) => { under(box); const v = video(box), s = o.scene; return (lt, D, t) => { let n = tr[0][0], t0 = 0; tr.forEach(([m, f]) => { const c = f ? f(s) : 0; if (lt >= c) { n = m; t0 = c; } }); v(n, lt - t0, lento(lt, D)); }; };
ILL.gancho = box => { under(box); const v = video(box); return lt => lt < .92 ? v('porcion', lt * 1.6) : lt < 1.95 ? v('aterriza', lt - .92 + .2) : lt < 3.2 ? v('lluvia', lt - 1.95 + .25) : v('cierre', lt - 3.2 + 1.2); };   // sin acercamiento de cámara
ILL.base = simple(['base'], ['aplastar', s => at(s, /^aplasta/i) - .08]);
ILL.cuajada = simple(['cuajada']);
ILL.almendra = simple(['lluvia'], ['cortar', s => at(s, /^cortar/i) - .3]);
ILL.cierre = box => { under(box); const v = video(box); return lt => v('cierre', lt); };
ILL.truco = box => { under(box); const v = video(box), u = vapor(over(box), [330, 520, 690], 860, 200); return (lt, D, t) => { v('truco', lt, lento(lt, D)); u(t); }; };
ILL.hervir = (box, o) => { under(box); const c = at(o.scene, /^vuelva/i), E = div('a c etq', `<span>${o.scene.etq[0]}</span>`, 'top:560px', box), v = video(box), u = vapor(over(box), [300, 500, 700], 850, 200); return (lt, D, t) => { v('hervir', lt, lento(lt, D)); u(t, 1.5); const k = p(lt, c, .35); E.style.opacity = k ? 1 : 0; E.style.transform = `scale(${f3(Math.max(.01, eBack(k)))})`; }; };
ILL.cazo = (box, o) => { under(box); const v = video(box), s = o.scene, T = [at(s, /^doscientos/i), at(s, /^trescientos/i), at(s, /^doscientos/i, 1)], pos = [[540, 540], [318, 960], [752, 960]];
  const E = s.etq.map((h, i) => div('a etq' + (i ? '' : ' grande'), h, `left:${pos[i][0] - 300}px;width:600px;top:${pos[i][1]}px;text-align:center`, box)); E.forEach(e => { e.innerHTML = `<span>${e.innerHTML}</span>`; });
  return (lt, D) => { v('cazo', lt, lento(lt, D), 22); E.forEach((e, i) => { const k = p(lt, T[i] - .1, .35); e.style.opacity = k ? 1 : 0; e.style.transform = `scale(${f3(Math.max(.01, eBack(k)))})`; }); }; };
ILL.molde = (box, o) => { under(box); const v = video(box), g = over(box), u = vapor(g, [400, 600], 900, 150), s = o.scene, c = at(s, /^templar/i) + .3, E = div('a c etq', `<span>${s.etq[0]}</span>`, 'top:560px', box);
  g.querySelector('defs').insertAdjacentHTML('beforeend', '<linearGradient id="osc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B3549"/><stop offset=".62" stop-color="#0B3549" stop-opacity=".94"/><stop offset="1" stop-color="#0B3549" stop-opacity="0"/></linearGradient>'); const osc = mk('rect', { width: 1080, height: 880, fill: 'url(#osc)' }, g);
  const q = mk('g', {}, g); mk('circle', { r: 128, fill: '#0E2A3D', stroke: '#2F6079', 'stroke-width': 16 }, q); const arc = mk('circle', { r: 128, fill: 'none', stroke: '#FFC76B', 'stroke-width': 16, 'stroke-linecap': 'round', transform: 'rotate(-90)', 'stroke-dasharray': 804.3 }, q); const tx = mk('text', { y: 32, 'text-anchor': 'middle', 'font-family': 'Inter', 'font-weight': 800, 'font-size': 92, fill: '#FFF6E6', 'letter-spacing': -3 }, q); tx.textContent = '4 h';
  return (lt, D, t) => { const n = lt >= c; v(n ? 'nevera' : 'molde_v', n ? 0 : lt, n ? 1 + .05 * (lt - c) / (D - c) : lento(lt, D)); u(t, n ? 0 : 1); osc.setAttribute('opacity', n ? 1 : 0); E.style.opacity = n ? 1 : 0; E.style.transform = `scale(${f3(Math.max(.01, eBack(p(lt, c + .05, .35))))})`; const k = p(lt, c + .1, .35); q.setAttribute('opacity', k ? 1 : 0); q.setAttribute('transform', `translate(540,1240) scale(${f3(Math.max(.01, eBack(k)))})`); arc.setAttribute('stroke-dashoffset', f1(804.3 * (1 - eInOut(p(lt, c + .3, D - c - .5))))); }; };
ILL.nada = box => { box.remove(); return null; };

SCENES.gancho = ({ s, add }) => { add(s.badge, 'rn', '', { instant: true }); add(md(s.title), 'c title hk', 'top:300px;padding:0 30px', { instant: true }); add(`<span>${s.sub}</span>`, 'c sub hk', 'top:1560px', { instant: true }); };
SCENES.cierre = ({ s, add, anims }) => { add(md(s.title), 'c title', 'top:262px;padding:0 30px;font-size:112px', { at: .02, dy: 50 }); add(`<span>${s.chip[1]}</span>`, 'c sub hk', 'top:1560px', { at: .3, scale: .7, dy: 20 }); };
// lista para capturar: todo quieto, fondo propio opaco
SCENES.captura = ({ s, add }) => {
  const B = add('', 'cap', '', { raw: true });
  B.innerHTML = `<div class="ct"><span class="emo">📸</span>${s.title}</div><div class="cn">Tarta de turrón sin horno</div><img class="ci" src="${DIR}lista.png">
  <div class="cc"><div class="ch">Ingredientes</div>${s.items.map(([a, b]) => `<div class="cr"><b>${a}</b><span>${b}</span></div>`).join('')}<div class="ch p2">Pasos</div>${s.pasos.map((a, i) => `<div class="cp"><i>${i + 1}</i><span>${a}</span></div>`).join('')}</div><div class="cf">${s.foot}</div>`;
};
