// ===== ESCENAS =====
const CIF = [[['aligó'], 'aligot'], [['tom'], 'tomme'], [['un', 'kilo'], '1 kg'], [['doscientos', 'gramos'], '200 g'], [['cuatrocientos', 'gramos'], '400 g']];
R.scenes.forEach(s => { s.vw = s.words || []; const o = [], lim = w => w.toLowerCase().replace(/[.,:;]/g, ''); for (let i = 0; i < s.vw.length;) { const c = CIF.find(([k]) => k.every((x, j) => s.vw[i + j] && lim(s.vw[i + j].w) === x)); if (c) { const f = s.vw[i + c[0].length - 1], pu = (f.w.match(/[.,:;]$/) || [''])[0]; o.push({ w: c[1].replace(' ', '\u00a0') + pu, start: s.vw[i].start, end: f.end }); i += c[0].length; } else o.push(s.vw[i++]); } o.forEach(w => { if (w.w === 'quedan') w.w += '\u00a0'; }); s.words = o; if (s.illus) s.illus.scene = s; });
const at = (s, re, n = 0) => { const w = s.vw.filter(w => re.test(w.w))[n]; return w ? w.start - s.start : 1e9; };
const lienzo = box => { box.parentNode.insertBefore(box, box.parentNode.firstChild); const x = cv(); x.canvas.style.cssText = 'position:absolute;left:0;top:0'; box.appendChild(x.canvas); return x; };
const limpia = x => { x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.clearRect(0, 0, 1080, 1920); };
const CZ = { cx: 540, cy: 1240, rx: 492, ry: 178, h: 430 };
ILL.gancho = (box, o) => { const x = lienzo(box); return (lt, D, t) => { limpia(x); mesa(x);
    if (lt < 1.62) { vapor(x, [130, 960], 1090, 420, t); levanta(x, t, eOut(p(lt, -.35, 1.9)), { cazo: CZ, x: 530, y0: 860, y1: 665, wn: 84 }); bodegon(x); }
    else { const u = lt - 1.62; levanta(x, t, ss(p(u, -.5, 2.6)), { cazo: { cx: 560, cy: 1330, rx: 640, ry: 236, h: 520, mango: 0 }, x: 500, bx: 540, y0: 930, y1: 690, esc: 1.35, wn: 70, dir: -1, roto: 3.1 }); } }; };
