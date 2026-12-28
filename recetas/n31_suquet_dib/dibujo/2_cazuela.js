// ---------- CAZUELA DE BARRO ----------
// Coordenadas propias: boca centrada en (0,0), radio 455×222. Pared interior, caldo y pared exterior.
const RX = 455, RY = 222, IX = 424, IY = 200, CX = 396, CY = 178, HB = 40;   // boca, borde interior, caldo y lo que baja el caldo
const paredExt = () => { const q = new Path2D(); q.moveTo(-RX, 0); q.bezierCurveTo(-RX + 4, 118, -330, 262, -214, 290); q.quadraticCurveTo(0, 326, 214, 290); q.bezierCurveTo(330, 262, RX - 4, 118, RX, 0); q.ellipse(0, 0, RX, RY, 0, 0, PI); q.closePath(); return q; };
const silueta = () => { const q = new Path2D(); q.moveTo(-RX, 0); q.bezierCurveTo(-RX + 4, 118, -330, 262, -214, 290); q.quadraticCurveTo(0, 326, 214, 290); q.bezierCurveTo(330, 262, RX - 4, 118, RX, 0); q.closePath(); return q; };
const asa = (x, d) => { x.save(); x.scale(d, 1); const e = new Path2D(); e.moveTo(420, -34); e.bezierCurveTo(500, -62, 536, -18, 520, 28); e.bezierCurveTo(508, 66, 462, 92, 418, 84); x.lineWidth = 46; x.strokeStyle = '#6E2408'; x.stroke(e); x.lineWidth = 40; x.strokeStyle = d < 0 ? '#D9693A' : '#B94C20'; x.stroke(e); x.save(); x.translate(-2, -7); x.lineWidth = 13; x.filter = 'blur(4px)'; x.strokeStyle = d < 0 ? 'rgba(255,196,150,.85)' : 'rgba(250,160,108,.7)'; x.stroke(e); x.restore(); x.restore(); };
const BARRO_ATRAS = lienzo(1120, 700, 1.7, x => { x.translate(560, 260); asa(x, -1); asa(x, 1);
  const s = silueta(); x.fillStyle = gl(x, -RX, 0, RX, 90, [0, '#C9572A'], [.2, '#E27A46'], [.5, '#CB5A2B'], [.8, '#A53E17'], [1, '#7F2A0C']); x.fill(s);
  dentro(x, s, () => { const r = azar(5); for (let i = 0; i < 46; i++) { const y = 150 + i * 5.4; linea(x, eli(0, y - 170, RX + 8 - i * 3.5, RY + 6, 0, .1, PI - .1), i % 2 ? 'rgba(90,26,6,.10)' : 'rgba(255,190,140,.10)', r(1.5, 4)); }
    for (let i = 0; i < 420; i++) { x.fillStyle = i % 2 ? 'rgba(84,24,6,.22)' : 'rgba(255,198,150,.22)'; x.fill(eli(r(-RX, RX), r(60, 370), r(1, 3.4), r(.8, 2))); }
    x.fillStyle = gl(x, 0, 170, 0, 316, [0, 'rgba(60,14,2,0)'], [.7, 'rgba(60,14,2,.34)'], [1, 'rgba(44,10,2,.66)']); x.fillRect(-RX, 0, RX * 2, 400);
    // luz vidriada en la panza
    blur(x, 9, () => { const h = new Path2D(); h.moveTo(-386, 122); h.quadraticCurveTo(-340, 206, -250, 250); linea(x, h, 'rgba(255,214,178,.72)', 20); }); blur(x, 3, () => { const h = new Path2D(); h.moveTo(-364, 144); h.quadraticCurveTo(-328, 200, -270, 232); linea(x, h, 'rgba(255,240,222,.8)', 6); });
    blur(x, 14, () => { const h = new Path2D(); h.moveTo(400, 90); h.quadraticCurveTo(360, 200, 262, 262); linea(x, h, 'rgba(86,170,196,.30)', 16); });
  });
  linea(x, s, '#5E1D06', 3.4);
  // borde y pared interior vidriada
  x.fillStyle = gl(x, -RX, -RY, RX, RY, [0, '#F6A87A'], [.35, '#E07A48'], [.7, '#C4562A'], [1, '#9C3A15']); x.fill(eli(0, 0, RX, RY)); linea(x, eli(0, 0, RX, RY), '#6B2408', 3.4);
  const I = eli(0, 6, IX, IY); x.fillStyle = gl(x, -IX, -IY, IX, IY * .4, [0, '#8E3412'], [.35, '#B14A1E'], [.72, '#D9713D'], [1, '#E98C56']); x.fill(I);
  dentro(x, I, () => { blur(x, 13, () => { x.translate(8, 14); linea(x, I, 'rgba(66,16,2,.6)', 30); }); const r = azar(6); for (let i = 0; i < 10; i++) linea(x, eli(0, 10 + i * 5, IX - 4 - i * 2.4, IY - 3 - i * 1.6, 0, PI, TAU), i % 2 ? 'rgba(255,190,140,.13)' : 'rgba(70,18,4,.13)', 3); blur(x, 5, () => linea(x, eli(0, 26, IX - 26, IY - 16, 0, -1.25, -.45), 'rgba(255,226,196,.62)', 10)); });
  linea(x, I, '#7A2B0C', 2.4);
});
const BARRO_FRENTE = lienzo(1120, 700, 1.7, x => { x.translate(560, 260); const q = new Path2D(); q.ellipse(0, 0, RX, RY, 0, 0, PI); q.ellipse(0, 6, IX, IY, 0, PI, 0, true); q.closePath(); x.fillStyle = gl(x, -RX, 0, RX, RY, [0, '#F0A074'], [.3, '#F2A67A'], [.55, '#DE7A48'], [.8, '#BC4F24'], [1, '#93340F']); x.fill(q);
  dentro(x, q, () => { blur(x, 2.2, () => linea(x, eli(0, 2, RX - 11, RY - 8, 0, 1.75, 2.75), 'rgba(255,248,236,.95)', 6)); blur(x, 3, () => linea(x, eli(0, 2, RX - 12, RY - 9, 0, .5, 1.5), 'rgba(255,214,180,.6)', 5)); const r = azar(8); for (let i = 0; i < 90; i++) { const a = r(0, PI); x.fillStyle = 'rgba(96,30,8,.25)'; x.fill(eli(Math.cos(a) * (RX - r(5, 28)), Math.sin(a) * (RY - r(4, 18)), r(1, 3), r(.8, 1.8))); } });
  linea(x, eli(0, 6, IX, IY, 0, .02, PI - .02), '#7A2B0C', 2.6); linea(x, eli(0, 0, RX, RY, 0, 0, PI), '#6B2408', 3); });
const SOMBRA = lienzo(1400, 640, .5, x => { x.filter = 'blur(34px)'; x.fillStyle = 'rgba(0,16,28,.62)'; x.fill(eli(720, 320, 470, 118)); x.filter = 'blur(12px)'; x.fillStyle = 'rgba(0,10,18,.66)'; x.fill(eli(690, 282, 262, 48)); });

// caldo: colores [centro, medio, borde]
const CALDO = { hecho: ['#FFAE3E', '#F78A24', '#D2580F'], claro: ['#FFB765', '#EE8E3C', '#C2581A'], sofrito: ['#F2552C', '#D93A18', '#98200A'], pasta: ['#D6421C', '#B52C0E', '#741806'] };
const mixC = (a, b, k) => a.map((c, i) => mezcla(c, b[i], k));
const MOTAS = (() => { const r = azar(77); return [...Array(120)].map((_, i) => { const a = r(0, TAU), q = Math.sqrt(r(0, 1)); return { u: Math.cos(a) * q, v: Math.sin(a) * q, r: r(.6, 1.3), i, ph: r(0, TAU), rot: r(0, TAU) }; }); })();
// `it`: piezas { c: lienzo, u, v (−1…1 sobre el caldo), s, r, y: altura de caída, a, h: cuánto se hunde }
const cazuela = (x, px, py, o = {}) => { const s = o.s || 1, t = o.t || 0, lad = o.lad || 0, C = o.caldo || CALDO.hecho, niv = o.nivel ?? 1, hb = HB + (1 - niv) * 64, cx = CX - (1 - niv) * 74, cy = CY - (1 - niv) * 40, hierve = o.hierve ?? .5;
  x.save(); x.translate(px, py); x.scale(s, s);
  pon(x, SOMBRA, 20, 304, { ay: .467 }); x.drawImage(BARRO_ATRAS, -560, -260, 1120, 700);
  x.save(); x.clip(eli(0, 6, IX - 1, IY - 1)); x.save(); x.translate(0, hb); x.rotate(lad * .035); const E = eli(lad * 10, 0, cx, cy);
  if (niv > .02) {
    x.fillStyle = gr(x, -90, -50, 10, cx * 1.05, [0, C[0]], [.5, C[1]], [1, C[2]]); x.fill(E);
    x.save(); x.clip(E); x.scale(1, cy / cx);
    // corrientes de color y luz que se mueven
    x.filter = 'blur(7px)'; for (let i = 0; i < 9; i++) { const Q = [], R0 = 60 + i * 38; for (let j = 0; j <= 14; j++) { const a = i * 1.9 + j * .17 + t * (.22 + (i % 3) * .05) * (o.giro || 1); Q.push([Math.cos(a) * (R0 + 10 * Math.sin(a * 3 + t * 1.7 + i)), Math.sin(a) * (R0 + 10 * Math.cos(a * 4 - t * 1.3))]); } linea(x, suave(Q, 1), i % 2 ? 'rgba(255,206,110,.42)' : 'rgba(166,48,4,.26)', 13 + i % 3 * 5); }
    x.filter = 'none'; x.restore();
    x.save(); x.clip(E); blur(x, 10, () => { x.translate(6, 12); linea(x, E, 'rgba(96,24,0,.55)', 26); });
    // brillos: reflejo de la ventana, roto por el movimiento
    x.filter = 'blur(1.6px)'; for (let i = 0; i < 7; i++) { const yy = -118 + i * 12, w = 60 + 34 * Math.sin(i * 2.1 + t * 2.4), xx = -176 + i * 13 + 12 * Math.sin(t * 1.9 + i * 1.3); linea(x, suave([[xx - w, yy + 3], [xx - w * .3, yy - 4 + 3 * Math.sin(t * 3 + i)], [xx + w * .4, yy + 3], [xx + w, yy - 1]], 1), `rgba(255,246,216,${(.62 - i * .05).toFixed(2)})`, 5.5 - i * .35); }
    for (let i = 0; i < 5; i++) { const a = i * 1.27 + t * .15, xx = Math.cos(a) * cx * .7, yy = Math.sin(a) * cy * .66; linea(x, suave([[xx - 34, yy], [xx - 8, yy + 6 * Math.sin(t * 2 + i)], [xx + 34, yy + 2]], 1), 'rgba(255,238,196,.55)', 4); } x.filter = 'none';
    // ojos de aceite, picada y perejil
    const m = o.motas ?? 1; MOTAS.forEach(k => { const xx = k.u * cx * .95 + 5 * Math.sin(t * 1.1 + k.ph), yy = k.v * cy * .93 + 2 * Math.cos(t * 1.4 + k.ph); if (k.i < 40) { x.fillStyle = 'rgba(214,82,10,.55)'; x.fill(eli(xx, yy, 9 * k.r, 5 * k.r)); linea(x, eli(xx, yy, 9 * k.r, 5 * k.r, 0, 3.4, 5.6), 'rgba(255,238,180,.9)', 1.8); } else if (k.i < 84) { if (k.i - 40 < 44 * (o.picada ?? m)) { x.fillStyle = k.i % 3 ? '#FFD991' : '#C98534'; x.fill(eli(xx, yy, 4.4 * k.r, 2.9 * k.r, k.rot)); linea(x, eli(xx, yy + 1, 4.4 * k.r, 2.9 * k.r, k.rot, .2, 2.6), 'rgba(120,48,6,.6)', 1.2); } } else if (k.i - 84 < 36 * (o.verde ?? m)) perejil(x, xx, yy, .42 * k.r, k.rot, k.i); });
    if (o.trozos) MOTAS.forEach(k => { if (k.i > 100) return; const xx = k.u * cx * .92, yy = k.v * cy * .9; x.fillStyle = k.i % 3 ? mezcla('#FFE9B0', '#E08A3C', o.trozos.k) : mezcla('#F47A50', '#C23A16', o.trozos.k); const z = lerp(8, 4, o.trozos.k) * k.r; x.fill(poli([[xx - z, yy], [xx - z * .2, yy - z * .7], [xx + z, yy - z * .2], [xx + z * .4, yy + z * .6]])); });
    // borboteo
    for (let i = 0; i < 26 * hierve; i++) { const k = MOTAS[i * 4 % 120], f = (t * (.7 + (i % 5) * .13) + i * .37) % 1, xx = k.u * cx * .8 + 30, yy = k.v * cy * .8, q = 3 + f * 12; x.globalAlpha = 1 - f * f; x.fillStyle = 'rgba(255,190,90,.35)'; x.fill(eli(xx, yy, q, q * .6)); linea(x, eli(xx, yy, q, q * .6), 'rgba(255,240,200,.85)', 1.8); linea(x, eli(xx - q * .3, yy - q * .22, q * .3, q * .16), '#fff', 1.6); } x.globalAlpha = 1;
    if (o.encima) o.encima(x, cx, cy); x.restore(); }
  x.restore(); x.restore();
  // piezas: se ordenan de atrás adelante; las que flotan quedan medio hundidas
  x.save(); const cl = new Path2D(); cl.moveTo(-IX, 6); cl.ellipse(0, 6, IX - 1, IY - 1, 0, PI, 0, true); cl.lineTo(IX, -900); cl.lineTo(-IX, -900); cl.closePath(); x.clip(cl);
  (o.it || []).slice().sort((a, b) => a.v - b.v).forEach((e, i) => { if (e.a === 0) return; if (e.fn) return e.fn(x, e.u * cx, e.v * cy + hb); const xx = e.u * cx + lad * 16 + 3 * Math.sin(t * 1.3 + i * 2), yy = e.v * cy + hb + lad * e.u * 13 + 2.4 * Math.sin(t * 1.9 + i * 1.7) + (e.y || 0), c = e.c, k = e.s || 1, w = (c.pez ? c.pez * 1.26 : c.W) * k, h = c.H * k;
    if (!e.y) { blur(x, 5, () => { x.fillStyle = 'rgba(122,34,0,.50)'; x.fill(eli(xx + 8, yy + h * .2, w * .48, h * .3)); });
      if (c.pez) { x.save(); x.clip(eli(xx, yy + h * .2, w * .56, h * .36)); x.filter = 'blur(2.5px)'; pon(x, e.k2 > .5 ? e.c2 : c, xx + 3 * Math.sin(t * 2.2 + i), yy + h * .28, { s: k, sy: -.42, r: -(e.r || 0), a: .34 * (e.a ?? 1), ay: .92 }); x.restore(); }
      x.save(); const cut = new Path2D(); cut.rect(xx - w, yy - h * 2, w * 2, h * 2); cut.ellipse(xx, yy, w * (c.pez ? .62 : .49), h * (e.h ?? .27), 0, 0, PI); x.clip(cut); pon(x, c, xx, yy, { s: k, r: e.r || 0, a: e.a ?? 1, ay: e.ay ?? .62 }); if (e.c2) pon(x, e.c2, xx, yy, { s: k, r: e.r || 0, a: e.k2, ay: e.ay ?? .62 }); x.restore();
      linea(x, eli(xx, yy, w * .47, h * (e.h ?? .27), 0, .25, PI - .25), 'rgba(255,214,130,.85)', 2.6); linea(x, eli(xx, yy + 5 + 1.5 * Math.sin(t * 2 + i), w * .51, h * ((e.h ?? .27) + .02), 0, .5, PI - .5), 'rgba(170,56,6,.4)', 3);
    } else { pon(x, c, xx, yy, { s: k, r: (e.r || 0) + (e.rr || 0), a: e.a ?? 1, ay: .56 }); if (e.c2) pon(x, e.c2, xx, yy, { s: k, r: (e.r || 0) + (e.rr || 0), a: e.k2, ay: .56 }); }
    (e.p || []).forEach(([dx, dy, n]) => perejil(x, xx + dx * w, yy + dy * h, .6, n * 1.7, n)); });
  x.restore(); x.drawImage(BARRO_FRENTE, -560, -260, 1120, 700); if (o.fuera) o.fuera(x); x.restore(); };

// ---------- CUCHARA DE METAL: cuenco en (0,0), mango hacia arriba a la derecha ----------
const cuchara = (x, o = {}) => { const m = new Path2D(); m.moveTo(196, -44); m.bezierCurveTo(262, -104, 330, -196, 420, -330); m.quadraticCurveTo(452, -372, 478, -352); m.quadraticCurveTo(496, -334, 470, -296); m.bezierCurveTo(388, -166, 312, -56, 214, 6); m.closePath(); x.fillStyle = gl(x, 262, -190, 330, -120, [0, '#F8FBFD'], [.28, '#C3CDD6'], [.5, '#6F7E8C'], [.72, '#DDE5EB'], [1, '#5A6875']); x.fill(m); linea(x, m, '#33424F', 3); blur(x, 1.5, () => { const h = new Path2D(); h.moveTo(236, -58); h.bezierCurveTo(300, -124, 366, -220, 448, -340); linea(x, h, 'rgba(255,255,255,.95)', 6); });
  const b = eli(0, 0, 236, 104, -.1); x.fillStyle = gl(x, -230, -70, 200, 110, [0, '#FFFFFF'], [.3, '#B9C5CF'], [.6, '#71808D'], [.85, '#D8E1E8'], [1, '#6B7986']); x.fill(b); linea(x, b, '#2F3D49', 3.2);
  const c = eli(0, -5, 220, 90, -.1); x.fillStyle = gl(x, -200, -60, 180, 80, [0, '#5F6E7B'], [.5, '#A5B2BD'], [1, '#EEF3F6']); x.fill(c);
  dentro(x, c, () => { x.fillStyle = gr(x, -40, 14, 10, 210, [0, '#FFAA44'], [.6, '#EE7A20'], [1, '#B8430A']); x.fill(eli(0, 14, 200, 74, -.08)); linea(x, eli(0, 14, 200, 74, -.08, .3, 2.7), 'rgba(255,232,170,.9)', 4); });
};
const cucharaFrente = x => { const q = new Path2D(); q.ellipse(0, 0, 236, 104, -.1, .12, PI - .12); q.ellipse(0, -5, 218, 88, -.1, PI - .12, .12, true); q.closePath(); x.fillStyle = gl(x, -230, 0, 230, 40, [0, '#F6FAFC'], [.25, '#8FA0AD'], [.5, '#EEF4F7'], [.75, '#8A9AA7'], [1, '#C9D4DC']); x.fill(q); linea(x, eli(0, 0, 236, 104, -.1, .1, PI - .1), '#2F3D49', 3.2); blur(x, 1.2, () => linea(x, eli(0, -3, 227, 95, -.1, 1.5, 2.5), '#fff', 4.5)); };
const gota = (x, px, py, r, a = 1) => { x.save(); x.globalAlpha *= a; const q = new Path2D(); q.moveTo(px, py - r * 2); q.quadraticCurveTo(px + r * 1.1, py - r * .2, px + r * .8, py + r * .4); q.arc(px, py + r * .3, r * .82, 0, PI); q.quadraticCurveTo(px - r * 1.1, py - r * .2, px, py - r * 2); x.fillStyle = gl(x, px - r, py - r, px + r, py + r, [0, '#FFB84E'], [1, '#D9560E']); x.fill(q); linea(x, q, '#A53C06', 1.6); brillo(x, px - r * .3, py, r * .18, r * .34, 0, .95, .6); x.restore(); };
const vaho = (x, t, xs, base, h, k = 1) => { x.save(); x.filter = 'blur(11px)'; xs.forEach((cx, i) => { const Q = []; for (let y = 0; y <= h; y += 24) Q.push([cx + Math.sin((y + t * 70 + i * 90) / 52 + i) * 30 * (y / h), base - y]); linea(x, suave(Q, 1), `rgba(255,255,255,${((.24 + .08 * Math.sin(t * 1.4 + i * 2)) * k).toFixed(3)})`, 26); }); x.restore(); };
const PAPEL = lienzo(1080, 1920, .5, x => { x.fillStyle = gr(x, 400, 860, 60, 1150, [0, '#1288A6'], [.35, '#0A6A8A'], [.7, '#034A66'], [1, '#012C41']); x.fillRect(0, 0, 1080, 1920); x.filter = 'blur(40px)'; x.fillStyle = 'rgba(0,30,48,.45)'; x.fillRect(-50, 1500, 1200, 500); });
