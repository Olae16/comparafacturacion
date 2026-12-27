# n03 · codillo guisado: piezas 3D propias (codillo por volúmenes, hebras, tenedor, cazuela esmaltada). 1 unidad = 1 cm.
from lent import *
import numpy as np
from scipy.ndimage import map_coordinates, label
from skimage.measure import marching_cubes
_G = np.random.default_rng(11).random((40, 40, 40)) * 2 - 1
def ns(P, s, off=0, an=(1, 1, 1)):
    q = [(P[i] * an[i] * s + off * (1.7 + i * .9)) % 40 for i in range(3)]
    return map_coordinates(_G, [c.ravel() for c in q], order=1 if P[0].ndim == 3 and P[0].size > 3e6 else 3, mode='grid-wrap').reshape(P[0].shape)
def fb(P, s, off=0, an=(1, 1, 1), o=4): return sum(ns(P, s * 2 ** i, off + i * 3.3, an) * .55 ** i for i in range(o))
def smin(a, b, k): h = np.clip(.5 + .5 * (b - a) / k, 0, 1); return b * (1 - h) + a * h - k * h * (1 - h)
def smax(a, b, k): return -smin(-a, -b, k)
def ell(P, c, r):
    q = [(P[i] - c[i]) for i in range(3)]; k0 = np.sqrt(sum((q[i] / r[i]) ** 2 for i in range(3))); k1 = np.sqrt(sum((q[i] / r[i] ** 2) ** 2 for i in range(3))) + 1e-6; return k0 * (k0 - 1) / k1
def cono(P, a, b, ra, rb):
    a, b = np.array(a, float), np.array(b, float); d = b - a; t = np.clip(sum((P[i] - a[i]) * d[i] for i in range(3)) / (d @ d), 0, 1); return np.sqrt(sum((P[i] - a[i] - d[i] * t) ** 2 for i in range(3))) - (ra + (rb - ra) * t)
def entero(d):
    """quita migas sueltas: solo queda la pieza más grande"""
    l, n = label(d < 0); c = np.bincount(l.ravel()); c[0] = 0; return np.where((l > 0) & (l != c.argmax()), .05, d)
C3 = lambda h: np.array(hexc(h))
def grad(t, st):
    t = np.clip(t, 0, 1); ps = [p for p, _ in st]; cs = np.array([C3(c) for _, c in st]); return np.stack([np.interp(t, ps, cs[:, i]) for i in range(3)], -1)
def mixc(a, b, k): k = np.clip(k, 0, 1)[:, None]; return a * (1 - k) + b * k

_M = {}
def carne_mat():
    """piel, grasa, magro y hueso: color por vértice en tres estados (crudo, dorado, guisado); nodos A y B los mezclan"""
    if 'c' in _M: return _M['c']
    m = mat('codillo', Roughness=.34, Subsurface_Weight=.16, Subsurface_Scale=.35, Coat_Weight=.9, Coat_Roughness=.08, Specular_IOR_Level=.45); n = NT(m); n.b.inputs['Subsurface Radius'].default_value = (1, .42, .2); tc = n.add('ShaderNodeTexCoord')
    a, b, c = [n.add('ShaderNodeAttribute', attribute_name=k) for k in ('crudo', 'dorado', 'guiso')]; x = n.add('ShaderNodeMix', data_type='RGBA'); x.name = 'A'; x.inputs[0].default_value = 1; y = n.add('ShaderNodeMix', data_type='RGBA'); y.name = 'B'; y.inputs[0].default_value = 1
    n.ln(a.outputs[0], x.inputs[6]); n.ln(b.outputs[0], x.inputs[7]); n.ln(x.outputs[2], y.inputs[6]); n.ln(c.outputs[0], y.inputs[7]); n.ln(y.outputs[2], n.b.inputs['Base Color'])
    bump(n, nse(n, tc, 6, 6, .65), .22, .06); _M['c'] = m; return m
def estado(a, b, brillo=.9):
    q = carne_mat().node_tree.nodes; q['A'].inputs[0].default_value = a; q['B'].inputs[0].default_value = b; q['Principled BSDF'].inputs['Coat Weight'].default_value = brillo
MAGRO = [(0, '#4A1A0C'), (.22, '#7E3318'), (.45, '#A95A34'), (.7, '#C98458'), (1, '#E3B088')]
MAGRO_C = [(0, '#A83A34'), (.4, '#CF5E54'), (.7, '#E08678'), (1, '#EFAA9A')]
def pinta(o, **C):
    for nm, c in C.items(): a = o.data.attributes.new(nm, 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', np.concatenate([np.clip(c, 0, 1), np.ones((len(c), 1))], 1).astype('f4').ravel())
def codillo(seed=0, abierto=0, h=.095, esc=1.0):
    """pieza entera, serrada por el lado ancho (x<0), con el hueso asomando por el estrecho (x>0). abierto=1: falta un bocado y se ve el hueso"""
    lim = ((-6.6, 9.6), (-5, 5), (-4.7, 4.9)); ax = [np.arange(a, b, h, dtype='f4') for a, b in lim]; P = np.meshgrid(*ax, indexing='ij')
    d0 = smin(ell(P, (-2.2, 0, 0), (5.9, 4.15, 3.85)), cono(P, (-1, 0, .1), (4.3, .1, .3), 3.2, 1.95), 1.6); d0 = smin(d0, ell(P, (-1.0, 2.0, -.6), (3.6, 2.4, 2.6)), .8)
    pl = np.clip((P[0] - 1.2) / 3, 0, 1) * np.clip((5.4 - P[0]) / 1.5, 0, 1)     # pliegues de la piel hacia el tobillo
    d0 = d0 - .32 * ns(P, .30, seed) - .10 * ns(P, .9, seed + 2) - .10 * pl * np.sin(P[0] * 4.2 + 1.6 * ns(P, .45, seed + 4)) - .035 * ns(P, 2.6, seed + 9)
    hu = smin(cono(P, (-7, .1, .2), (7.6, .2, .55), .88, .74), smin(ell(P, (8.1, .85, .6), (1.0, .85, .9)), ell(P, (8.15, -.55, .6), (.95, .8, .85)), .25), .55) - .05 * ns(P, 1.1, seed)
    cs = P[0] + 5.0 + .22 * ns(P, .5, seed + 13, (.2, 1, 1))     # corte de sierra
    fr = .50 * np.abs(ns(P, 1.25, seed + 31, (.10, 1.1, 1.1))) +   .30 * np.abs(ns(P, 3.1, seed + 41, (.09, 1.1, 1.1)))
    car = np.maximum(d0, -(cs - .35 * fr * .5)); car = np.maximum(car, P[0] - 5.1 - .35 * ns(P, .8, seed + 3))
    if abierto:
        boc = ell(P, (-1.1, -2.9, 2.5), (4.3, 3.75, 3.6)) + .55 * ns(P, .55, seed + 22, (.35, 1, 1)); car = np.maximum(car, -(boc - fr * 1.5 + .35))
    hs = np.maximum(hu, -(P[0] + 5.35)); d = entero(np.minimum(car, hs))
    V, F, _, _ = marching_cubes(d, 0); O = np.array([a[0] for a in ax]); V = V * h + O; F = F[:, ::-1]; p = [V[:, i] for i in range(3)]; at = lambda g: map_coordinates(g, ((V - O) / h).T, order=1)
    q = -at(d0) - .06; eh = np.clip((at(car) - .05) / .06, 0, 1)      # profundidad bajo la piel; hueso
    t = .50 + .34 * fb(p, .38, seed + 1) + .15 * fb(p, 1.7, seed + 4) + .13 * p[2] / 4
    piel = grad(t, [(0, '#D98C36'), (.3, '#C06A1C'), (.55, '#A04E12'), (.8, '#7A330C'), (1, '#5A2208')]); dor = grad(t, [(0, '#EDBB74'), (.3, '#DE9A46'), (.6, '#BF6F22'), (.85, '#95480F'), (1, '#6E300A')]); cru = grad(t, [(0, '#F3CDB8'), (.5, '#F0BFA8'), (1, '#E8AC96')])
    fi = .50 + .62 * ns(p, 1.25, seed + 31, (.10, 1.1, 1.1)) * 0 + .95 * np.abs(ns(p, 1.25, seed + 31, (.10, 1.1, 1.1))) - .47 + .62 * np.abs(ns(p, 3.1, seed + 41, (.09, 1.1, 1.1))) + .38 * ns(p, 5.5, seed + 47, (.07, 1.1, 1.1))
    mg, mc = grad(fi, MAGRO), grad(fi, MAGRO_C); gp = .42 + .22 * ns(p, .5, seed + 8); vet = np.clip((ns(p, .8, seed + 51, (.2, 1, 1)) - .58) * 6, 0, 1) * .5
    mg = mixc(mg, C3('#EFC288'), vet); mc = mixc(mc, C3('#F6E2D4'), vet); gr = 1 - np.clip((q - gp) / .16, 0, 1); mg = mixc(mg, grad(.5 + .5 * ns(p, 1.6, 5), [(0, '#DD9E52'), (1, '#F3CF92')]), gr); mc = mixc(mc, C3('#F8E8DC') * np.ones((len(V), 1)), gr); k = np.clip((q - .13) / .07, 0, 1)
    hc = grad(.5 + .5 * fb(p, .7, 3), [(0, '#CF9A62'), (.5, '#EBCBA0'), (1, '#F6E0C2')]); tu = np.clip((.50 - np.hypot(p[1] - .1, p[2] - .2)) / .1, 0, 1) * (p[0] < -5.2); hc = mixc(hc, C3('#9A4A2A') * np.ones((len(V), 1)), tu)
    pr = lambda a, b: mixc(mixc(a, b, k), hc, eh)
    o = mesh('codillo', V.tolist(), F.tolist(), carne_mat()); pinta(o, crudo=pr(cru, mc), dorado=pr(dor, mixc(mg, mc, np.full(len(V), .35))), guiso=pr(piel, mg)); o.scale = (esc,) * 3; return o
def bocado(seed=3, L=2.7, r=(2.05, 1.5), h=.06):
    """trozo de magro que se lleva el tenedor: haz de fibras a lo largo de z, redondo por arriba y deshilachado por abajo"""
    lim = ((-2.9, 2.9), (-2.3, 2.3), (-L - 1.4, L + .4)); ax = [np.arange(a, b, h, dtype='f4') for a, b in lim]; P = np.meshgrid(*ax, indexing='ij'); an = (1.0, 1.0, .13); Q = [P[0] + .35 * np.sin(P[2] * .9) + .3 * ns(P, .35, 7), P[1] + .3 * np.sin(P[2] * .7 + 1), P[2]]
    fr = np.abs(ns(Q, 1.0, seed, an)); f2 = np.abs(ns(Q, 2.6, seed + 5, an)); d = ell(P, (0, 0, 0), (r[0] * (1 + .0 * P[2]), r[1], L)) - .38 * ns(P, .45, seed + 9) + (.50 * fr + .24 * f2) * np.clip(1.25 - .35 * np.clip(P[2] / L, -1, 1), .5, 2) - .12
    pun = -(P[2] + 1.0 + 2.6 * ns(Q, 1.25, seed + 12, (1, 1, .04))); d = entero(smax(d, pun, .25)); V, F, _, _ = marching_cubes(d, 0); O = np.array([a[0] for a in ax]); V = V * h + O; F = F[:, ::-1]; p = [V[:, i] for i in range(3)]; q = [p[0] + .35 * np.sin(p[2] * .9) + .3 * ns(p, .35, 7), p[1] + .3 * np.sin(p[2] * .7 + 1), p[2]]
    fi = .80 - .95 * np.abs(ns(q, 1.0, seed, an)) - .40 * np.abs(ns(q, 2.6, seed + 5, an)) + .22 * ns(q, 6, 3, an) + .15 * ns(p, .5, 2); c = grad(fi, MAGRO); g = np.clip((ns(q, .7, seed + 51, (1, 1, .2)) - .5) * 5, 0, 1) * .6; c = mixc(c, C3('#F0C78E') * np.ones((len(V), 1)), g)
    c = mixc(c, C3('#A8521C') * np.ones((len(V), 1)), np.clip(.5 + p[2] / L * -.0 + .9 * ns(p, .7, 31), 0, 1) * .35); o = mesh('bocado', V.tolist(), F.tolist(), carne_mat()); pinta(o, crudo=c, dorado=c, guiso=c); return o
def hebras(A, B, seed=5, J=7, K=18, r=(.035, .30), cae=.55, W=None):
    """hebras entre los puntos A (en el trozo) y B (en el codillo). f(MA, MB, t, tenso) las recoloca; algunas se sueltan y cuelgan"""
    rn = RND(seed); n = len(A); V = [(0, 0, 0)] * (n * K * J); F = [(b + i * J + j, b + i * J + (j + 1) % J, b + (i + 1) * J + (j + 1) % J, b + (i + 1) * J + j) for b in range(0, n * K * J, K * J) for i in range(K - 1) for j in range(J)]
    o = mesh('hebra', V, F, carne_mat()); cc = np.repeat([rn.uniform(.38, .85) for _ in range(n)], K * J) + .16 * np.tile(np.repeat(np.sin(np.arange(K) * 1.3), J), n) + .12 * np.tile(np.cos(np.arange(J) / J * TAU * 2), n * K); c = grad(cc, MAGRO); pinta(o, crudo=c, dorado=c, guiso=c)
    FL = [rn.uniform(0, TAU) for _ in range(n)]; R = [(W[i_] if W else r[0] + (r[1] - r[0]) * rn.random() ** 2.2, rn.uniform(-1, 1), rn.uniform(-1, 1), rn.uniform(0, 6), rn.random()) for i_ in range(n)]; u = np.linspace(0, 1, K)
    def f(MA, MB, t=0, rota=.0):
        out = np.zeros((n * K * J, 3)); 
        for i, (a, b) in enumerate(zip(A, B)):
            p, q = np.array(MA @ Vector(a)), np.array(MB @ Vector(b)); rr, wx, wy, ph, z = R[i]; fl = FL[i]; z = 1 if rr > .2 else z; sue = z < rota
            if sue: q = p + (q - p) * .55 + np.array([wx * .5, wy * .5, -.4])       # suelta: cuelga del trozo
            C = p + (q - p) * u[:, None]; s = np.sin(np.pi * u); C[:, 0] += s * wx * cae * 1.1 + .10 * np.sin(u * 9 + ph + t * 1.7); C[:, 1] += s * wy * cae + .08 * np.cos(u * 8 + ph); C[:, 2] -= s * cae * .8 * z
            T = np.gradient(C, axis=0); T /= np.linalg.norm(T, axis=1)[:, None] + 1e-6; X = np.cross(T, [0, 1, 0]); X /= np.linalg.norm(X, axis=1)[:, None] + 1e-6; Y = np.cross(T, X); an_ = fl + u * 1.6 * wx; X, Y = X * np.cos(an_)[:, None] + Y * np.sin(an_)[:, None], Y * np.cos(an_)[:, None] - X * np.sin(an_)[:, None]
            w = rr * (1 + .30 * np.sin(u * 11 + ph) + .2 * np.sin(u * 23 + ph * 2)) * (1 - .62 * s ** .7) * (np.clip((1 - u) * 5, .02, 1) if sue else np.clip((1 - u) * 14, .02, 1)) * np.clip(u * 14, .02, 1); th = np.arange(J) / J * TAU
            out[i * K * J:(i + 1) * K * J] = (C[:, None] + w[:, None, None] * (X[:, None] * np.cos(th)[None, :, None] + .38 * Y[:, None] * np.sin(th)[None, :, None])).reshape(-1, 3)
        o.data.vertices.foreach_set('co', out.astype('f4').ravel()); o.data.update()
    return o, f
def tubo(m, C, W, Hh, J=14, name='tubo', sub=1):
    """tubo de sección elíptica: centros, semianchos (x) y semialtos (z local); eje sobre todo en y"""
    V = []; F = []
    for (x, y, z), w, hh in zip(C, W, Hh): V += [(x + w * math.cos(TAU * j / J), y, z + hh * math.sin(TAU * j / J)) for j in range(J)]
    n = len(C); F = [(i * J + j, i * J + (j + 1) % J, (i + 1) * J + (j + 1) % J, (i + 1) * J + j) for i in range(n - 1) for j in range(J)] + [tuple(range(J))[::-1], tuple((n - 1) * J + j for j in range(J))]; return mesh(name, V, F, m, sub)
def tenedor(m, L=9):
    """punta de las púas en el origen; mango hacia +Y"""
    e = empty(); O = []
    for i in range(4):
        x = (i - 1.5) * .62; O.append(tubo(m, [(x, 0, 0), (x, .5, -.05), (x, 2, -.22), (x, 3.6, -.30), (x * .92, 4.6, -.22)], [.03, .12, .16, .18, .2], [.03, .07, .1, .11, .11], 10, 'pua'))
    O.append(tubo(m, [(0, 4.1, -.26), (0, 4.5, -.24), (0, 5.2, -.10), (0, 6.0, .18), (0, 7.0, .6), (0, 8.4, 1.0), (0, 8.4 + L * .5, 1.5), (0, 8.4 + L, 1.2), (0, 8.6 + L, 1.15)], [1.05, 1.16, 1.10, .72, .36, .34, .5, .72, .3], [.09, .12, .13, .14, .16, .16, .15, .14, .08], 20, 'mangot'))
    for o in O: o.parent = e
    return e
def esmalte(c, name, r=.16): return mat(name, Base_Color=hexc(c), Roughness=r, Coat_Weight=.7, Coat_Roughness=.05)
def cocotte(fuera='#A32414', dentro='#F3E6CE', k=(1.12, .94)):
    """cocotte ovalada de hierro esmaltado: roja por fuera, crema por dentro"""
    f, d = esmalte(fuera, 'fuera'), esmalte(dentro, 'dentro'); a = lathe('cazo', [(0, 0), (9.8, 0), (10.8, .25), (11.5, 1.2), (12.0, 3.4), (12.25, 6.0), (12.4, 6.4)], f, 160, 1); b = lathe('cazod', [(12.4, 6.4), (12.3, 6.65), (11.95, 6.6), (11.75, 6.1), (11.4, 3.4), (10.8, 1.6), (9.8, .8), (0, .7)], d, 160, 1); out = [a, b]; [setattr(o, 'scale', (k[0], k[1], 1)) for o in out]
    for s in (-1, 1):
        V = []; K = 28; J = 16
        for i in range(K + 1):
            u = -math.pi / 2 + math.pi * i / K; cx = 12.0 * k[0] + 1.9 * max(0, math.cos(u)) ** .55; cy = 3.1 * math.sin(u); D = Vector((math.cos(u), math.sin(u) * .6, 0)).normalized()
            for j in range(J): q = TAU * j / J; V.append(((cx + D.x * .5 * math.cos(q)) * s, cy + D.y * .5 * math.cos(q), 5.3 + .4 * math.sin(q)))
        out.append(mesh('asa', V, [(i * J + j, i * J + (j + 1) % J, (i + 1) * J + (j + 1) % J, (i + 1) * J + j) for i in range(K) for j in range(J)], f, 1))
    return out
SAL = ('#6E2E06', '#A3560F', '#C98426')
def salsa_mat(col=SAL, name='salsa'):
    m = mat(name, Roughness=.14, Coat_Weight=.9, Coat_Roughness=.03, Specular_IOR_Level=.4); n = NT(m); tc = n.add('ShaderNodeTexCoord'); n.ln(ramp(n, nse(n, tc, .4, 8, .62), [(.3, col[0]), (.52, col[1]), (.74, col[2])]), n.b.inputs['Base Color']); bump(n, nse(n, tc, 3, 4), .07, .05); return m
def fondo_c(): return backdrop(y=34, glow=(0, 13), table='#24425F', glowc='#4F7CA3', dark='#14263A', R=18)
ZS = 4.3
CAM = ((0, -43.5, 41), (0, 0, 7.0), 38.5)
def matriz(loc, rot, s=1): return Matrix.LocRotScale(Vector(loc), Euler(rot), Vector((s, s, s)))
A_ROT, A_LOC, A_ESC = (-.05, -.24, -.26), (-.8, -2.2, 6.2), 1.27
def guarn(MT, S, L=None, semilla=4):
    r = RND(semilla); O = []; L = L or dict(z=[(-9.6, 2.2), (-7.6, 5.2), (8.7, -5.0), (6.0, -7.4), (10.6, -1.6), (-10.6, -1.6), (-2.6, 8.4), (2.6, -8.6)], p=[(-8.6, -5.4), (10.6, 2.6), (-4.6, -8.2), (6.0, 8.2)])
    for i, (x, y) in enumerate(L['z']): o = rodaja(MT['z'], r.uniform(1.15, 1.4), .95, 40 + i, 'r', .05, 0); O.append(poner(o, x, y, ZS + .25, r.uniform(-.45, .45), r.uniform(-.45, .45), r.uniform(0, 6)))
    for i, (x, y) in enumerate(L['p']): o = rock(r.uniform(1.75, 2.0), 20 + i, MT['p']); O.append(poner(o, x, y, ZS + .15, i, i * 2, i))
    return O
def escena_plato(vaj='cocotte', abre=True, seg2=True):
    """el plato terminado. Devuelve piezas y mover(t, sube)"""
    MT = dict(z=zana_mat(), p=patata_l(), la=verde_mat('laurel', ('#4E5F1E', '#7C8A34'), 0)); S = salsa_mat(); estado(1, 1)
    if vaj == 'cocotte': cocotte(); RS = 11.55; kx, ky = 1.12, .94; zs = ZS
    a = codillo(0, 1); a.scale = (A_ESC,) * 3; poner(a, *A_LOC, *A_ROT); piezas = [a]
    if seg2: b = codillo(7, 0); b.scale = (.98,) * 3; poner(b, 1.6, 6.0, 5.0, .25, -.12, 2.75); piezas.append(b)
    G = guarn(MT, S); la = laurel(MT['la'], 5.0, 1.0, 1); poner(la, 7.4, -3.0, ZS + .7, .15, -.25, -.9)
    cal = Caldo(piezas + G, S, z=ZS, R=RS, amp=.05, boil=.05); cal.o.scale = (kx, ky, 1); cal.base_xy = (kx, ky); ceb(cal, 46); aceite(cal, 40, 10)
    cal.anim(0); perejil(cal, piezas + G, 95)
    return dict(a=a, G=G, cal=cal, S=S, MT=MT, la=la, piezas=piezas)
def ceb(cal, n, seed=8, R=10.5):
    """cebolla pochada: tiras translúcidas en la salsa"""
    m = simple('cebolla', '#D9A04A', .25, .5, .8); r = RND(seed)
    for i in range(n):
        a, q = r.uniform(0, TAU), R * math.sqrt(r.random()); x, y = q * math.cos(a) * 1.1, q * math.sin(a) * .92; k = r.uniform(.6, 1.3); th = r.uniform(.8, 1.9); C = [(k * math.cos(u), k * math.sin(u) * 1.2, 0) for u in [th * j / 9 for j in range(10)]]; o = tubo(m, C, [.05] + [.13] * 8 + [.05], [.05] + [.11] * 8 + [.05], 8, 'ceb'); poner(o, x, y, cal.z + .08, r.uniform(-.2, .2), r.uniform(-.2, .2), r.uniform(0, 6)); cal.flotar(o, .06)
def perejil(cal, objs, n, seed=3, kx=1.08, ky=.9, m=None):
    """perejil picado, posado donde caiga (salsa, carne o verdura), nunca en el hueso ni en el corte"""
    m = m or simple('perej', '#4F8F22', .5); r = RND(seed); bpy.context.view_layer.update(); V, F = [], []
    for o in objs: b = len(V); V += [o.matrix_world @ v.co for v in o.data.vertices] if not o.modifiers else []; F += [tuple(b + i for i in p.vertices) for p in o.data.polygons] if not o.modifiers else []
    T = BVHTree.FromPolygons(V, F) if V else None
    for i in range(n):
        a, q = r.uniform(0, TAU), 10.8 * math.sqrt(r.random()); x, y = q * math.cos(a) * kx, q * math.sin(a) * ky; k = r.uniform(.12, .3); j = r.randint(5, 7); h = T.ray_cast(Vector((x, y, 40)), Vector((0, 0, -1))) if T else (None,); on = h[0] and h[0].z > cal.z + .1
        if x > 4.2 and on and h[0].z > cal.z + 1.6 and y < 3: continue
        o = mesh('per', [(k * r.uniform(.5, 1.1) * math.cos(TAU * u / j), k * r.uniform(.35, .8) * math.sin(TAU * u / j), r.uniform(-.03, .06)) for u in range(j)], [tuple(range(j))], m); o.location = (x, y, h[0].z + .04 if on else cal.z + .1)
        if on: o.rotation_euler = h[1].to_track_quat('Z', 'Y').to_euler()
        else: cal.flotar(o, .09)
def bola_(m): bpy.ops.mesh.primitive_uv_sphere_add(segments=20, ring_count=12, radius=1); o = smooth(bpy.context.object); o.name = 'gota'; o.data.materials.append(m); o.location = (0, 0, -80); return o
def tiron(D, esc=1.0):
    """el tenedor, el trozo y las hebras. f(t, sube, tira)"""
    MB = matriz(A_LOC, A_ROT, A_ESC); T = tenedor(metal_mat()); T.scale = (1.15,) * 3; bo = bocado(); r = RND(9); n = 64; A = []; B = []
    # mechones: cada uno nace junto en el trozo, se estrecha y se abre en abanico al llegar al codillo
    M_ = [(-.85, -.4, -4.0, -1.8), (-.55, -.7, -3.0, -2.5), (-.2, -.8, -2.3, -1.6), (.25, -.8, -1.3, -2.6), (.7, -.7, -.3, -1.5), (1.15, -.5, .9, -2.4), (.5, .3, .6, .2), (-.6, .4, -2.6, .3)]; W = []
    for ax_, ay, bx, by in M_:
        for k in range(8):
            A.append((ax_ + r.gauss(0, .13), ay * .8 + r.gauss(0, .1), r.uniform(-.9, .3))); B.append((bx + r.gauss(0, .16 if k < 2 else .5), by + r.gauss(0, .14 if k < 2 else .45), 0)); W.append(r.uniform(.24, .40) if k < 2 else r.uniform(.03, .11))
    # ancla de cada hebra: sobre la superficie abierta del codillo
    bpy.context.view_layer.update(); me = D['a'].data; bv = BVHTree.FromPolygons([v.co for v in me.vertices], [tuple(p.vertices) for p in me.polygons]); B = [tuple((bv.ray_cast(Vector((x, y, 9)), Vector((0, 0, -1)))[0] or Vector((x, y, 0))) - Vector((0, 0, .12))) for x, y, _ in B]
    _, fh = hebras(A, B, W=W); hi, fhi = hilo(D['S']); go = [bola_(D['S']) for _ in range(3)]
    def f(t, sube=0.0, rota=.25, dx=0):
        loc = (A_LOC[0] - 3.3 + dx + .12 * math.sin(t * 1.7), A_LOC[1] - 1.9 + .1 * sube, A_LOC[2] + 5.7 + sube); rot = (.18 + .05 * math.sin(t * 1.9), .16 + .05 * math.sin(t * 1.4), .3); M = matriz(loc, rot, 1.12); bo.matrix_world = M; fh(M, MB, t, rota)
        T.location = (loc[0] + .3, loc[1] - 1.1, loc[2] + .75); T.rotation_euler = (.10 + .03 * math.sin(t * 1.9), .10, -1.16); 
        q = M @ Vector((-.7, -.5, -.9)); zb = D['cal'].z + .05; fhi(q, 6.2, t, .15 * (.8 + .25 * math.sin(t * 2.6)))
        for i, g in enumerate(go):
            u = (t * 1.1 + i / 3) % 1; p = M @ Vector((-.8 + 1.0 * i, -1.3, -.9)); z = p.z - .2 - 26 * max(0, u - .45) ** 2; k = .15 * min(1, u / .35) if z > 5.2 else .001; g.location = (p.x, p.y, z); g.scale = (k, k, k * 1.35)
        return M
    return f, T, bo
def plato_b():
    global A_ROT, A_LOC, A_ESC
    A_ROT, A_LOC, A_ESC = (.1, -1.05, -.15), (.8, -.6, 8.6), 1.15; plato_hondo(); MT = dict(z=zana_mat(), p=patata_l(), la=verde_mat('laurel', ('#4E5F1E', '#7C8A34'), 0)); S = salsa_mat(); estado(1, 1)
    a = codillo(0, 1); a.scale = (A_ESC,) * 3; poner(a, *A_LOC, *A_ROT); G = guarn(MT, S, dict(z=[(-7.6, -3.2), (-5.4, -6.4), (6.6, -5.0), (8.4, 1.0), (-8.4, 1.4)], p=[(-2.2, -8.0), (2.6, -7.4), (6.8, 4.4), (-6.8, 4.6)])); cal = Caldo([a] + G, S, z=ZS, R=10.75, amp=.04); ceb(cal, 30, R=9); cal.anim(0); perejil(cal, [a] + G, 60, kx=.9, ky=.9); D = dict(a=a, cal=cal, S=S); f, *_ = tiron(D); return D, lambda t: f(t, -2.0)
if __name__ == '__main__':
    v, out, pct, spp = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]); reset(pct=pct, spp=spp); mundo(); fondo_c(); t0 = time.time()
    if v == 'pieza':
        estado(1, 1); a = codillo(0, 1); poner(a, 0, 0, 6, *A_ROT); luces((0, 0, 4)); camera(*CAM, 8, None)
    if v == 'a': D = escena_plato(); f, *_ = tiron(D); f(0, 0); D['cal'].anim(0); luces((0, 0, 4)); camera(*CAM, 8, None)
    if v == 'b': D, f = plato_b(); f(0); luces((0, 0, 5)); camera((0, -50, 27), (0, 0, 8.6), 38, 8, None)
    print('montado', round(time.time() - t0, 1)); render(out); print('hecho', round(time.time() - t0, 1))
