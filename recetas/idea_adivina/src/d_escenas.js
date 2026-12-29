// ================= 4 · montaje =================
// en los subtítulos, el número de la pista va con cifra, igual que en el contador
const CIF = { seis: '6', uno: '1', dos: '2', tres: '3', cuatro: '4', cinco: '5' };
R.scenes.forEach(s => { s.vw = s.words || []; s.words = s.vw.map(w => { const m = /^([a-záéíóú]+)([.,:;]?)$/i.exec(w.w), c = m && CIF[m[1].toLowerCase()]; return c ? { ...w, w: c + m[2] } : w; }); if (s.illus) s.illus.scene = s; });
const at = (s, re, n = 0) => { const w = s.vw.filter(w => re.test(w.w))[n]; return w ? w.start - s.start : 1e9; };
const lienzo = box => { box.parentNode.insertBefore(box, box.parentNode.firstChild); const x = cv(); x.canvas.style.cssText = 'position:absolute;left:0;top:0'; box.appendChild(x.canvas); return x; };
const limpia = x => { x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, 1080, 1920); };
const golpe = (u, k = 6, f = 30) => u > 0 ? Math.exp(-u * k) * Math.sin(u * f) : 0;
// fondo: verde botella, con luz sobre la mesa
(() => { const x = cv(); x.fillStyle = LG(x, 0, 0, 0, 1920, [[0, '#0A3C37'], [.42, '#12584F'], [.68, '#0D453E'], [1, '#04211F']]); x.fillRect(0, 0, 1080, 1920); x.fillStyle = RG(x, 460, 880, 820, [[0, 'rgba(58,170,148,.5)'], [1, 'rgba(58,170,148,0)']]); x.fillRect(0, 0, 1080, 1920); con(x, () => { x.scale(1, .3); x.fillStyle = RG(x, 540, 4300, 760, [[0, 'rgba(120,220,196,.2)'], [1, 'rgba(120,220,196,0)']]); x.fillRect(0, 3300, 1080, 2200); }); x.canvas.style.cssText = 'position:absolute;left:0;top:0'; document.getElementById('deco').appendChild(x.canvas); })();
const ilu = fn => (box, o) => { const x = lienzo(box), s = o.scene; return (lt, D, t) => { limpia(x); fn(x, lt, t, D, s); }; };
const CORTE1 = .95, CORTE2 = 1.95;
ILL.leche = ilu((x, lt, t) => lt < CORTE1 ? con(x, () => { x.translate(490, 1396); x.scale(1.07, 1.07); x.translate(-478, -1396); esLeche1(x, lt); }) : lt < CORTE2 ? esLeche2(x, lt, lt - CORTE1) : esGota(x, lt, lt - CORTE2));
ILL.yemas = ilu((x, lt, t) => esYemas(x, lt, lt));
ILL.azucar = ilu((x, lt, t) => esAzucar(x, lt, lt));
ILL.duda = ilu((x, lt, t, D, s) => { const a = .02, b = at(s, /flan/i) - .08, c = at(s, /^a[úu]n/i); [['nat', a, 278, -1], ['flan', b, 802, 1]].forEach(([k, q, X, d]) => { const u = lt - q; if (u < 0) return; const e = eBack(p(u, 0, .42)), no = golpe(lt - c, 1.5, 17) * 22; con(x, () => { x.translate(X + no, 1010 + 8 * Math.sin(t * 3 + d)); x.rotate(rad(3 * golpe(u - .3, 4, 18) * d + no * .16)); x.scale(1.02 * e, 1.02 * e); x.drawImage(SILU(k), -260, -300); }); con(x, () => { const v = eBack(p(u, .16, .4)); if (v <= 0) return; x.translate(X + no * .6, 800 + 14 * Math.sin(t * 4 + d)); x.rotate(rad(9 * Math.sin(t * 3.3 + d * 2))); x.scale(v, v); x.font = '800 210px Fraunces'; x.textAlign = 'center'; x.fillStyle = 'rgba(2,20,18,.55)'; x.fillText('?', 6, 62); x.fillStyle = '#FFCF5C'; x.fillText('?', 0, 52); }); }); });
ILL.limon = ilu((x, lt, t, D, s) => esLimon(x, lt, lt, at(s, /^canela/i)));
ILL.maicena = ilu((x, lt, t) => esMaicena(x, lt, lt));
ILL.quema = ilu((x, lt, t, D, s) => { const a = at(s, /^la$/i) - .1; esQuema(x, Math.max(0, lt - a), lt, D - a - .1, eOut(p(lt, a - .15, .45)));
  // antes de la llama, el azúcar cae
  const G = RNG(8); for (let i = 0; i < 240; i++) { const v = .15 + .85 * G(), X = G() * 1080, Y = QY + 60 + v * 900, k = (lt * 2.2 + G()) % 1; if (lt - k / 2.2 > a - .35) continue; grano(x, X, lerp(Math.max(520, Y - 420), Y, k * k * .7 + k * .3), 2 + 4 * v, k * 9 + i); } });
// ---- la solución ----
ILL.crema = ilu((x, lt, t, D, s) => { const r = at(s, /^rompe/i) + .02, B0 = at(s, /^crema,/i) + .02, B1 = at(s, /^limón/i) - .28;
  if (lt >= B0 && lt < B1) { const u = lt - B0, q = eOut(p(u, 0, 1.5)); platoB(x, u, lerp(70, 0, q) + 5 * Math.sin(t * 2.6)); return; }
  const fin = lt >= B1, u = lt - r, k = fin ? 1 : p(u, 0, .28), abre = fin ? 1 : p(u, .3, .12); con(x, () => { const e = 1 + .05 * Math.pow(1 - p(lt, 0, .45), 3), g = fin ? 0 : 5 * golpe(u, 9, 60); x.translate(540, 1200 + g); x.scale(e, e); x.translate(-540, -1200); x.drawImage(PLATO0(), 0, 0); brillos(x, fin ? .25 * Math.sin((lt - B1) * 1.5) : lerp(-.9, .1, eOut(p(lt, -.1, 1.3)))); if (k > 0) grietas(x, k); if (abre > 0) { x.globalAlpha = abre; x.drawImage(HUECO(1), 0, 0); x.globalAlpha = 1; }
    // esquirlas
    if (!fin && u > 0 && u < .75) { const G = RNG(15); for (let i = 0; i < 22; i++) { const v = u / (.45 + G() * .3), a = (G() - .5) * 420, h = 70 + G() * 170, [X, Y] = D2(.27 + (G() - .5) * .4, .2 + (G() - .5) * .3), z = 5 + G() * 11; if (v > 1) { G(); continue; } con(x, () => { x.translate(X + a * v, Y - 4 * h * v * (1 - v) + 30 * v); x.rotate(v * 7 * (a > 0 ? 1 : -1) + i); pts(x, [[-z, z * .3], [-z * .1, -z * .7], [z, -z * .1], [z * .2, z * .7]]); x.fillStyle = i % 3 ? '#F2A236' : '#FFD98A'; x.fill(); x.strokeStyle = 'rgba(255,248,220,.9)'; x.lineWidth = 1.6; x.stroke(); }); } }
    // cuchara: golpea, entra, sube cargada
    let X, Y, ll = 0, rot = 0, cl = 0; const HX = 655, HY = 1046;
    if (fin) { const q = lt - B1; X = 650 + 6 * Math.sin(q * 1.9); Y = 786 - 16 * eInOut(p(q, 0, 2.2)) + 5 * Math.sin(q * 2.7); ll = 1; }
    else if (u < 0) { const q = p(lt, .1, r - .28), g = p(lt, r - .17, .17); X = lerp(lerp(880, 706, eOut(q)), HX, g); Y = lerp(lerp(640, 800, eOut(q)), HY - 74, g * g); rot = rad(lerp(4, -9, q)); }
    else if (u < .85) { const q = eInOut(p(u, .16, .5)); X = HX - 34 * q; Y = HY - 74 + 62 * q + 5 * golpe(u, 8, 50); rot = rad(-9 - 9 * q); cl = q; }
    else { const q = eInOut(p(u, .85, .95)); X = lerp(HX - 34, 650, q); Y = lerp(HY - 12, 786, q); ll = 1; rot = rad(-18 * (1 - q)); cl = 1 - p(q, 0, .3); }
    sombraCuch(x, X - 30, Math.max(HY - 40, Y + 165), ll ? .8 : .55);
    con(x, () => { if (cl > 0) { x.beginPath(); x.rect(0, 0, 1080, lerp(1500, HY + 34, Math.min(1, cl * 1.6))); x.clip(); } if (ll) hebra(x, X - 58, Y + 58, (fin ? 46 + 42 * ((lt - B1) * .5 % 1) : 95 * p(u, 1.1, .5) * (1 - .4 * p(u, 1.6, .5))), 14, t); cuchara(x, X, Y, rot, 1, ll); }); });
  if (fin || u > 1) chispas(x, [[300, 858, 34], [236, 1010, 24], [600, 640, 28], [846, 1000, 24]], t * .8); });
// ---- rótulos ----
const doble = (s, a, b, cuando) => { const A = a, B = b; s._tit = lt => { A.style.opacity = lt < cuando ? 1 : 0; const k = p(lt, cuando, .35); B.style.opacity = lt < cuando ? 0 : 1; B.style.transform = `scale(${lerp(1.16, 1, eOut(k)).toFixed(4)})`; }; };
const tit = (s, el, h, st = '') => div('a c title', md(h), 'top:326px;' + st, el);
SCENES.gancho = ({ s, el }) => doble(s, tit(s, el, s.title, 'font-size:122px;white-space:nowrap'), tit(s, el, 'Leche', 'font-size:150px'), at(s, /^leche/i) - .06);
SCENES.ultima = ({ s, el }) => doble(s, tit(s, el, '¿Ya lo tienes?', 'font-size:118px'), tit(s, el, s.title, 'font-size:104px'), at(s, /^la$/i) - .06);
SCENES.pista = SCENES.solucion = SCENES.duda = ({ s, el }) => { const d = tit(s, el, s.title, `font-size:${s.type === 'solucion' ? 128 : /<br>/.test(s.title) ? 106 : 150}px`); s._tit = lt => { const k = eOut(p(lt, 0, .32)); d.style.transform = `scale(${lerp(1.14, 1, k).toFixed(4)})`; }; };
// contador de pistas, siempre en el mismo sitio
const CONT = div('cont', '<div><span class="tx"></span><span class="pt">' + '<i></i>'.repeat(6) + '</span></div>', null, document.body), CTX = CONT.querySelector('.tx'), CPT = [...CONT.querySelectorAll('i')];
window.ON_RENDER = t => { chunks.forEach(c => { const z = R.scenes.find(z => c.start < z.end); if (z) c.hold = Math.min(c.hold, z.end); }); // corte limpio entre escenas, sin fundir rótulos
  SC.forEach(({ s, el }, i) => { el.style.visibility = (i === 0 || t > s.start + 1e-6) && (i === SC.length - 1 || t <= s.end + 1e-6) ? 'visible' : 'hidden'; });
  const i = Math.max(0, R.scenes.findIndex((s, i) => t <= s.end + 1e-6 || i === R.scenes.length - 1)), s = R.scenes[i], sol = s.type === 'solucion', ul = s.type === 'ultima', q = ul ? s.start + at(s, /^la$/i) - .06 : s.start; const n = sol ? 6 : ul ? (t < q ? 5 : 6) : +/\d/.exec(s.badge)[0];
  CTX.innerHTML = sol ? 'Solución' : `Pista <b>${n}</b> de <b>6</b>`; CONT.classList.toggle('sol', sol); CPT.forEach((d, j) => { d.className = j < n ? 'on' : ''; const nuevo = j === n - 1 && !sol && t >= q && s.type !== 'duda' && s.type !== 'gancho'; d.style.transform = `scale(${nuevo ? lerp(2, 1, eOut(p(t, q, .45))) : 1})`; });
  R.scenes.forEach(z => { if (z._tit && t > z.start - .5 && t < z.end + .5) z._tit(Math.max(0, t - z.start)); }); };
