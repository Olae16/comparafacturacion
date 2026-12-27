"""uso: escenas.py <clip> <tipo> <fotogramas a 6 fps («heroe») , 4, 3 o 2,5 fps (el resto)> [--solo f1,f2 --pct 50]  → build/r/<clip>_<tipo>/NNN.png (RGBA)"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tor import *; import time
clip, tipo, N = sys.argv[1], sys.argv[2], int(sys.argv[3]); A = sys.argv; solo = [int(x) for x in A[A.index('--solo') + 1].split(',')] if '--solo' in A else None; pct = int(A[A.index('--pct') + 1]) if '--pct' in A else 100
OUT = os.path.join(os.path.dirname(HERE), 'build', 'r' if not solo else 'p', f'{clip}_{tipo}'); os.makedirs(OUT, exist_ok=True); D = math.radians
ss = lambda u: (lambda q: q * q * (3 - 2 * q))(max(0, min(1, u)))
SZ = dict(heroe=(1080, 560), mitad=(1080, 560), macro=(1080, 800), porcion=(1080, 960), comun=(1080, 860))[clip]; escena(*SZ, pct, 10).cycles.adaptive_threshold = .1
M = mats(tipo) if tipo != 'x' else None
def orb(cam, az, el, d, tg): cam.location = (tg[0] + d * math.cos(D(el)) * math.sin(D(az)), tg[1] - d * math.cos(D(el)) * math.cos(D(az)), tg[2] + d * math.sin(D(el))); cam.rotation_euler = (Vector(tg) - cam.location).to_track_quat('-Z', 'Y').to_euler()
cam = None
if clip in ('heroe', 'mitad'):
    pl = plato(M['pla']); H = clip == 'heroe'
    e, C = trozo(tipo, D(-32), D(208), M, 1) if H else trozo(tipo, 0, D(180), M, 1, igual=True)
    e.location.y = .6 if H else -2.2; perejil([(-8.6, -7.4, 1.5, 1.5, .4), (-7.0, -8.6, 1.4, 1.2, 2.0)])
    cam = camera((0, -50, 25), (0, -.6, 2.6), lens=104)
    def pose(t): orb(cam, -10 + 4 * t, 27, 56, (0, -.4, 2.2)); k = .25 + .75 * ss(.12 + t / 2.2); [c.huevo(k) for c in C]
elif clip == 'macro':
    plato(M['pla']); e, C = trozo(tipo, 0, D(180), M, 1, igual=True)
    for c in C: c.L = [(1.3, .40, .55, 0), (5.6, .30, .38, .2)] if c.lado > 0 else [(3.9, .46, .42, .1)]
    cam = camera((0, -40, 12), (0, 0, 3), lens=112)
    def pose(t): x = -3.0 + 1.75 * t; cam.location = (x - 2.2 + .9 * t, -34, 15.5); cam.rotation_euler = (Vector((x, 0, 3.25)) - cam.location).to_track_quat('-Z', 'Y').to_euler(); [c.huevo(.15 + .85 * ss(t / 3.2)) for c in C]
elif clip == 'porcion':
    pl = plato(M['pla']); e, C = trozo(tipo, D(-32), D(208), M, 1); [c.huevo(1) for c in C]; pl.location = (0, 9, 0); e.location = (0, 9.6, ZP)
    w, W = trozo(tipo, D(-25), D(25), M, 2); W[0].L = [(4.4, .55, .5, 0), (7.6, .45, .34, .15)]; W[1].L = []; g = empty(); w.parent = g; w.location = (0, 0, 0); s = pala(mat('metal', Base_Color=(.80, .79, .77), Metallic=1.0, Roughness=.2)); s.parent = g; s.location = (1.0, 0, 0)
    cam = camera((0, -50, 25), (0, 0, 5), lens=82)
    def pose(t): u = ss(t / 1.5); g.location = (-5.6 + .15 * math.sin(t * 1.5), -7.2, .3 + 4.6 * u + .18 * math.sin(t * 2.2) * u); g.rotation_euler = (0, D(-5 * u + 1.2 * math.sin(t * 1.9)), D(4 - 9 * u + 2.5 * t)); W[0].huevo(.1 + .9 * ss((t - .3) / 2.6)); orb(cam, -3 + 2 * t, 24, 56, (0, .5, 4.4))
else:
    p = mat('papa', Roughness=.6); n = NT(p); tc = n.add('ShaderNodeTexCoord'); n.ln(mixc(n, ramp(n, nse(n, tc, 2.6, 8, .7), [(.62, 0.), (.72, .7)]), ramp(n, nse(n, tc, .5, 6), [(.3, '#C9974E'), (.7, '#E3BC74')]), '#8A5A24'), n.b.inputs['Base Color']); b = bump(n, nse(n, tc, 4, 7, .65), .35, .1); n.ln(b, n.b.inputs['Normal'])
    h = mat('cascara', Roughness=.45, Coat_Weight=.15, Coat_Roughness=.3); n = NT(h); tc = n.add('ShaderNodeTexCoord'); n.ln(ramp(n, nse(n, tc, .5, 5), [(.3, '#D69A5E'), (.7, '#EBC08C')]), n.b.inputs['Base Color']); b = bump(n, nse(n, tc, 12, 3), .08, .03); n.ln(b, n.b.inputs['Normal'])
    bulto(p, (-7.2, 1.5, 3.1), 4.9, 3.5, 3.1, 1, .18, .3); bulto(p, (-5.6, -5.4, 2.6), 4.1, 3.0, 2.6, 5, .18, -.25)
    bulto(h, (1.6, -5.6, 2.1), 2.75, 2.1, 2.1, 1, .01, .5, .10); bulto(h, (7.3, -6.4, 2.1), 2.75, 2.1, 2.1, 2, .01, 2.6, .10)
    pm = mat('barro', Base_Color=hexc('#F1E8D8'), Roughness=.25, Coat_Weight=.6, Coat_Roughness=.06); q = lathe('cuenco', [(0, .5), (2.6, .5), (4.2, 1.8), (5.0, 3.7), (5.25, 3.85), (5.35, 3.6), (4.6, 1.5), (2.9, .1), (2.6, 0), (0, .1)], pm, 128, 2); q.location = (5.4, 2.4, 0)
    oil = mat('aceite', Base_Color=hexc('#D9A514'), Roughness=.04, Coat_Weight=1.0, Coat_Roughness=.02); V = [(0, 0, 0)]; F = []; RR, G = 40, 120
    for i in range(1, RR + 1): V += [(4.62 * i / RR * math.cos(math.tau * j / G), 4.62 * i / RR * math.sin(math.tau * j / G), 0) for j in range(G)]
    F = [(0, 1 + j, 1 + (j + 1) % G) for j in range(G)] + [(1 + i * G + j, 1 + (i + 1) * G + j, 1 + (i + 1) * G + (j + 1) % G, 1 + i * G + (j + 1) % G) for i in range(RR - 1) for j in range(G)]
    a = mesh('aceite', V, F, oil); a.location = (5.4, 2.4, 2.75); B = np.array(V); ch = lathe('chorro', [(0, 0), (.30, 0), (.26, 6), (.24, 26), (0, 26)], oil, 32, 0); ch.location = (5.4, 2.4, 2.7)
    cam = camera((0, -50, 25), (0, 0, 3), lens=76)
    def pose(t):
        P = B.copy(); r = np.hypot(P[:, 0], P[:, 1]); P[:, 2] = .12 * np.sin(r * 4.2 - t * 11) * np.exp(-r * .55) + .25 * np.exp(-r * 3); a.data.vertices.foreach_set('co', P.ravel()); a.data.update(); ch.scale = (1 + .08 * math.sin(t * 9), 1, 1); orb(cam, -7 + 4 * t, 27, 56, (0, -1, 3.4))
suelo(); luces()
for f in (solo or range(N)):
    o = f'{OUT}/{f:03d}.png'
    if not solo and os.path.exists(o): continue
    t0 = time.time(); pose(f / dict(heroe=6, mitad=2.5, comun=3).get(clip, 4)); render(o); print('seg', clip, tipo, f, round(time.time() - t0, 1), flush=True)
