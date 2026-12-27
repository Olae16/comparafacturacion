# Cachopines: secuencias. uso: escenas.py <escena> <dir> <pct> <spp> [t,t…]
from manos import *
from cach import _K
FU = (0, 0, -80); G30 = lambda a, b: [round(i / 30, 3) for i in range(int(a * 30), int(b * 30) + 2)]   # lo que se mueve deprisa, fotograma a fotograma
rng = lambda T, n: [round(T * i / (n - 1), 3) for i in range(n)]
CAM_P = ((0, -45, 40), (0, .2, 4.2), 36.8)
def caer(o, x, y, z, t, t0, d=.35, H=13): q = min(1, max(0, (t - t0) / d)); o.location = (x, y, z + H * (1 - q * q)) if t > t0 else FU; return q
def tabla(w=27.5, d=17.5, h=1.3):
    V = []; n = 120; P = [(.0, .0), (.25, .0), (.25, h), (.0, h)]; k = .16
    def ring(gr, z): return [((w / 2 - gr) * math.copysign(abs(math.cos(a)) ** k, math.cos(a)), (d / 2 - gr) * math.copysign(abs(math.sin(a)) ** k, math.sin(a)), z) for a in [TAU * i / n for i in range(n)]]
    R = [ring(.3, 0), ring(0, .3), ring(0, h - .3), ring(.3, h)]; V = [v for q in R for v in q]; F = [(i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j) for i in range(3) for j in range(n)] + [tuple(3 * n + j for j in range(n))]; o = mesh('tabla', V, F, madera_mat(('#A8703C', '#DDAA6C'))); [setattr(p_, 'use_smooth', False) for p_ in o.data.polygons]; return o
HT = 1.3
def lomo_mat():
    if 'l' in _K: return _K['l']
    m = mat('lomo', Roughness=.32, Subsurface_Weight=.35, Subsurface_Scale=.35, Coat_Weight=.6, Coat_Roughness=.16); n = NT(m); tc = n.add('ShaderNodeTexCoord'); n.b.inputs['Subsurface Radius'].default_value = (1, .4, .3); a = n.add('ShaderNodeAttribute', attribute_name='hecho'); n.ln(a.outputs[0], n.b.inputs['Base Color']); bump(n, nse(n, tc, 3.2, 5, .6), .3, .07); _K['l'] = m; return m
def filete(seed=1, a=6.0, b=4.3, c=.38, h=.10, canto=True):
    """filete de lomo crudo: rosado, con vetas finas y su cordón de grasa en un lado"""
    ax = [np.arange(-l, l, h_) for l, h_ in ((a * 1.18, h), (b * 1.18, h), (c * 1.7 + .15, h * .7))]; P = np.meshgrid(*ax, indexing='ij'); x, y, z = P; an = np.arctan2(y / b, x / a); r = 1 + .04 * np.sin(2 * an + seed) + .03 * np.sin(3 * an + seed * 2.3) + .015 * np.sin(5 * an + seed); s = ((np.abs(x) / (a * r)) ** 2.4 + (np.abs(y) / (b * r)) ** 2.4) ** (1 / 2.4); g = (np.clip(s, 0, 9) ** 5 + (np.abs(z) / c) ** 2.4) ** (1 / 2.5) - 1
    gx = np.gradient(g, ax[0], ax[1], ax[2]); d = np.clip(g / (np.sqrt(sum(q * q for q in gx)) + 1e-4), -1, 1) - .06 * ns(P, .9, seed) - .03 * ns(P, 2.6, seed + 2)
    V, F, _, _ = marching_cubes(d, 0); V = V * np.array([h, h, h * .7]) + np.array([q[0] for q in ax]); p = [V[:, i] for i in range(3)]; an = np.arctan2(p[1] / b, p[0] / a); s = ((np.abs(p[0]) / a) ** 2.4 + (np.abs(p[1]) / b) ** 2.4) ** (1 / 2.4); f = .5 + .22 * ns(p, .6, seed + 1) + .22 * ns(p, 1.5, seed + 3, (.35, 1.5, 1)) + .26 * ns(p, 4.0, seed + 5, (.3, 1.4, 1)); co = grad(f, [(0, '#CC7D6A'), (.4, '#DE9A85'), (.75, '#E9B29D'), (1, '#F1C8B6')])
    ve = np.clip(1 - np.abs(ns(p, .8, seed + 7, (.4, 1.5, 1))) * 22, 0, 1)[:, None] * .22; co = co * (1 - ve) + C3('#FBE3D8') * ve; gr = (np.clip((s + .04 * ns(p, 1.2, seed) - .86) * 16, 0, 1) * np.clip(np.sin(an + .3) * 2.4 + .35, 0, 1))[:, None]; co = co * (1 - gr) + C3('#FBEBDC') * gr
    o = malla('lomo', V, F[:, ::-1], lomo_mat()); colores(o, co, co); return o
def loncha_j(seed=1, L=9.0, W=5.2, am=.10):
    ruta = lambda u, v: ((u - .5) * L * (1 + .05 * math.sin(v * 5 + seed)), (v - .5) * W * (1 - .25 * abs(2 * u - 1) ** 3) * (1 + .06 * math.sin(u * 9 + seed)), am * math.sin(u * 13 + seed) * (.4 + v) + .07 * math.sin(v * 9 + u * 4 + seed)); return hoja_jamon(ruta, 90, 50, seed + 1)
def loncha_q(seed=1, L=6.6, W=4.6, th=.42):
    q = mat('quesol', Base_Color=hexc('#FBDD8E'), Roughness=.32, Subsurface_Weight=.4, Subsurface_Scale=.4, Coat_Weight=.35, Coat_Roughness=.15) if 'ql' not in _K else _K['ql']; _K['ql'] = q; h = .08; ax = [np.arange(-l, l, h) for l in (L / 2 + .3, W / 2 + .3, th / 2 + .25)]; P = np.meshgrid(*ax, indexing='ij'); e = [np.abs(P[i]) - (l / 2 - .14) for i, l in enumerate((L, W, th))]; d = np.sqrt(sum(np.maximum(i, 0) ** 2 for i in e)) + np.minimum(np.maximum(np.maximum(e[0], e[1]), e[2]), 0) - .12 - .02 * ns(P, .8, seed); R = random.Random(seed)
    for i in range(9): c = (R.uniform(-L / 2, L / 2), R.uniform(-W / 2, W / 2), th / 2 + .02); s = R.uniform(.12, .3); d = np.maximum(d, -(np.sqrt(sum((P[k] - c[k]) ** 2 for k in range(3))) - s))
    V, F, _, _ = marching_cubes(d, 0); return malla('loncha', V * h + np.array([q_[0] for q_ in ax]), F[:, ::-1], q)
def luz_p(): pass   # las luces se ponen al final, cuando ya están todas las piezas
CAM_T = ((0, -45, 40), (0, .1, 3.2), 47)
def enlazar():
    """lo que se crea después de las luces (queso, mangas) también tiene que recibirlas"""
    C = bpy.data.collections; ya = {o.name for k in C if k.name.split('.')[0] in ('comida', 'mesa') for o in k.objects}; q = next(k for k in C if k.name.startswith('comida'))
    for o in bpy.context.scene.objects:
        if o.type == 'MESH' and o.name not in ya: q.objects.link(o)
def s_ingr():
    tabla(); luz_p(); camera(*CAM_P, 8, None); X = [-9.75, -3.25, 3.25, 9.75]; FL = [(filete(i + 1, 2.75, 3.35, .30, .08), x, y, i) for i, (y, x) in enumerate([(y, x) for y in (4.1, -3.9) for x in X])]; J = [loncha_j(i + 2, 5.6, 3.6, .07) for i in range(4)]; Q = [loncha_q(i + 1, 3.0, 3.0, .32) for i in range(4)]
    def f(t):
        for o, x, y, i in FL: q = caer(o, x, y, HT + .33, t, .10 + .27 * i, .33, 10); o.rotation_euler = (0, (1 - q) * .5, .1 * math.sin(i * 5))
        for i, o in enumerate(J): q = caer(o, X[i], -3.9, HT + .85, t, f.tj + .16 * i, .33, 10); o.rotation_euler = ((1 - q) * .6, 0, math.pi / 2 + .12 * math.sin(i * 3))
        for i, o in enumerate(Q): q = caer(o, X[i], -4.0, HT + 1.12, t, f.tq + .16 * i, .33, 10); o.rotation_euler = ((1 - q) * .5, 0, .15 * math.sin(i * 4 + 1))
    f.tj, f.tq = 4.15, 6.1; return f, G30(0, 2.4) + G30(f.tj, f.tj + .85) + G30(f.tq, f.tq + .85) + [7.4]
def s_tamano():
    tabla(); camera(*CAM_P, 8, None); a = cachopin(2, dens=1.1); a.scale = (1.42,) * 3; b = cachopin(5, dens=.55); b.scale = (.70,) * 3
    def f(t): poner(a, -4.1, 1.0, HT + 2.6 + .05 * math.exp(-t * 5) * math.sin(t * 30), .10, 0, .12); q = caer(b, 8.0, -4.0, HT + 1.35, t, .85, .33, 9); b.rotation_euler = (.12 + (1 - q) * .8, 0, -.35)
    return f, [0, .5] + G30(.8, 1.3) + [2.0, 2.8]
def mazo():
    J = empty(); w = madera_mat(('#8A5427', '#C9925A'), (8, 1, 8)); a = lathe('mazo', [(0, -3.0), (2.0, -3.0), (2.25, -2.75), (2.3, 0), (2.25, 2.75), (2.0, 3.0), (0, 3.0)], w, 64, 1); a.parent = J; b = lathe('mango', [(0, 1.5), (.62, 1.6), (.6, 6), (.72, 11), (.85, 14), (.6, 15), (0, 15.1)], w, 40, 1); b.parent = J; b.rotation_euler = (0, math.pi / 2, 0); return J
GOLP = [.30, .95, 1.60, 2.25, 2.90]
def s_aplanar():
    tabla(21.5, 14.2); luz_p(); camera(*CAM_T, 8, None); o = filete(3, 6.6, 5.0, .55, .10); M = mazo(); PX = [(0, 0), (-2.4, 1.0), (2.3, -.8), (-1.6, -1.6), (1.6, 1.6)]
    def f(t):
        k = sum(seg(t, g - .02, .10) for g in GOLP) / 5; sx = .64 + .36 * k; sz = 2.6 - 1.75 * k; rb = sum(.10 * math.exp(-(t - g) * 9) * math.sin((t - g) * 38) for g in GOLP if t > g); o.scale = (sx * 1.08, sx * 1.08, sz * (1 + rb)); top = HT + .05 + 1.1 * sz * .55; o.location = (0, 0, HT + .02 + .55 * sz)
        nx = min(range(5), key=lambda i: abs(t - GOLP[i])); g = GOLP[nx]; u = t - g; al = 6.5 * (abs(u) / .325) ** 1.4 if abs(u) < .325 else 6.5; al = al if t < GOLP[-1] + .05 or u < 0 else 6.5 * seg(u, 0, .35) + 14 * seg(t, 3.3, .6); i0 = max(0, sum(t > g_ + .325 for g_ in GOLP)); a = PX[min(4, i0)]; poner(M, a[0], a[1], top + 2.3 + al, math.pi / 2 * 0 + .0, -.25 * min(1, al / 6.5), .5); M.children[0].rotation_euler = (0, 0, 0)
    return f, G30(0, 3.6)
def s_relleno():
    tabla(21.5, 14.2); luz_p(); camera(*CAM_T, 8, None); a = filete(3, 7.4, 5.4, .36, .11); a.location = (0, 0, HT + .38); b = filete(8, 7.2, 5.2, .36, .11); J = [loncha_j(4, 9.6, 6.0, .10)]; Q = [loncha_q(2, 7.4, 5.0, .40)]; dg = None; V0 = np.array([v.co for v in b.data.vertices])
    r = np.hypot(V0[:, 0] / 7.2, V0[:, 1] / 5.2)
    def f(t):
        for i, o in enumerate(J): q = caer(o, 0, .3, HT + 1.0, t, .25 + .3 * i, .35); o.rotation_euler = ((1 - q) * .5, 0, .06 * (1 - 2 * i))
        for i, o in enumerate(Q): q = caer(o, 0, .2, HT + 1.32, t, f.tq + .3 * i, .35); o.rotation_euler = ((1 - q) * .5, 0, .04 * (1 - 2 * i))
        q = caer(b, 0, 0, HT + 1.95, t, f.tb, .42); s = seg(t, f.tb + .40, .5); b.rotation_euler = ((1 - q) * .4, 0, .05); V = V0.copy(); V[:, 2] -= s * 1.05 * np.clip((r - .60) / .40, 0, 1.1) ** 1.6; b.data.vertices.foreach_set('co', V.ravel()); b.data.update()
    f.tq, f.tb = 1.05, 2.45; return f, [0] + G30(.2, .64) + G30(1.0, 1.44) + G30(2.4, 3.4) + [4.4]
def cerrado(seed=3):
    """dos filetes con el relleno dentro y los bordes juntos (crudo)"""
    J = empty(); a = filete(seed, 6.2, 4.4, .36, .10); b = filete(seed + 5, 6.2, 4.4, .36, .10); r = lambda V: np.hypot(V[:, 0] / 6.2, V[:, 1] / 4.4)
    for o, s in ((a, -1), (b, 1)): V = np.array([v.co for v in o.data.vertices]); V[:, 2] += s * (.15 + .77 * np.clip(1 - np.clip((r(V) - .45) / .5, 0, 1) ** 1.5, 0, 1)); o.data.vertices.foreach_set('co', V.astype('f4').ravel()); o.data.update(); o.parent = J
    return J
def s_bordes():
    tabla(21.5, 14.2); luz_p(); camera((0, -50, 27), (0, 0, 6.3), 45, 8, None); C = cerrado(); E = Empanar.__new__(Empanar); E.c = Vector((0, 0, 0)); E.wool = knit('#8E1F33'); rest = {'middle-finger': [40, 42, 18], 'ring-finger': [46, 46, 20], 'pinky-finger': [50, 46, 20]}; E.L = Hand(False, 'manoI'); E.R = Hand(True, 'manoD'); ab = []
    for g in (1.05, 2.2): ab.append([pinch(h, g / E.S, rest)[:2] for h in (E.L, E.R)])
    def f(t):
        poner(C, 0, -1.2, HT + 3.0, .72, 0, 0); bpy.context.view_layer.update(); M = C.matrix_world; ph = t * 1.45; k = .5 + .5 * math.cos(ph * TAU); k = ez(k); st = math.floor(ph + .5); an = [.0, .42, -.42, .2, -.2, .3, 0][int(st) % 7]; an0 = [.0, .42, -.42, .2, -.2, .3, 0][int(st - 1) % 7]; an = an0 + (an - an0) * ez(((ph + .5) % 1) * 2.0)
        for i, (h, sg) in enumerate(((E.L, -1), (E.R, 1))):
            (a1, c1), (a0, c0) = ab[0][i], ab[1][i]; A = {q: [x * k + y * (1 - k) for x, y in zip(a1[q], a0[q])] for q in a1}; c = Vector(c1) * k + Vector(c0) * (1 - k); p = M @ Vector((sg * 5.35 * math.cos(an), 3.9 * math.sin(an) - .2, 0)); E.place(h, A, c, p, (-sg * .90, .30, -.24), (sg * .20, .62, .76))
    return f, G30(0, 1.5)
def sarten():
    m = mat('acerof', Base_Color=hexc('#C9C6BF'), Metallic=.75, Roughness=.3); a = lathe('sarten', [(0, 0), (10.4, 0), (11.2, .3), (12.6, 3.0), (13.2, 4.0), (13.35, 4.05), (13.3, 3.85), (12.4, 2.9), (11.0, .75), (10.2, .55), (0, .55)], m, 160, 1); return a
def aceite(z=2.1, boil=.05): cal = Caldo([], shadowless(mat('aceitec', Base_Color=hexc('#F0B62E'), Transmission_Weight=.93, Roughness=.02, IOR=1.22, Coat_Weight=.6, Coat_Roughness=.01), .7, hexc('#F3C860')), z=z, R=12.0, amp=.05, boil=boil); cal.anim(0); return cal
class Burb:
    """espuma de burbujas pequeñas alrededor de cada pieza"""
    def __init__(s, cont, n, z, seed=1):
        m = mat('burb', Base_Color=hexc('#F7DE9A'), Roughness=.08, Coat_Weight=.9, Transmission_Weight=.35, IOR=1.2); bpy.ops.mesh.primitive_uv_sphere_add(segments=12, ring_count=8, radius=1); b = bpy.context.object; smooth(b); b.data.materials.append(m); b.location = FU; R = random.Random(seed); s.z = z; s.L = []
        for i in range(n): o = bpy.data.objects.new('burbuja', b.data); bpy.context.collection.objects.link(o); s.L.append((o, i % len(cont), R.uniform(0, TAU), abs(R.gauss(0, .45)), R.random(), R.uniform(.07, .24), R.uniform(1.8, 3.4)))
        s.cont = cont
    def anim(s, t, on=1):
        for o, i, a, d, ph, r, sp in s.L:
            cx, cy, rz, e, k = s.cont[i](t); u = (t * sp + ph) % 1; q = r * min(1, u * 2.2) * (u < .9) * k * on; x, y = (A0 * e + .1 + d) * math.cos(a), (B0 * e + .1 + d) * math.sin(a); o.location = (cx + x * math.cos(rz) - y * math.sin(rz), cy + x * math.sin(rz) + y * math.cos(rz), s.z + .05); o.scale = (max(q, 1e-3),) * 3
PZ = [(-5.0, 3.6, .35, 5), (4.9, 3.2, -.55, 2), (-.4, -5.4, .05, 9)]
def s_freir():
    sarten(); cal = aceite(); luz_p(); camera(*CAM_P, 8, None); e = .80; C = [cachopin(sd, dens=.8) for *_, sd in PZ]; [setattr(c, 'scale', (e,) * 3) for c in C]; B = Burb([(lambda t, x=x, y=y, r=r, i=i: (x, y, r, e, 1 if t > .15 + .22 * i else 0)) for i, (x, y, r, _) in enumerate(PZ)], 330, 2.15)
    def f(t):
        cal.anim(t); T = f.tv; freir(.22 * ez(t / T) if t < T + .28 else .80 + .20 * ez((t - T) / 3.0))
        for i, (c, (x, y, r, _)) in enumerate(zip(C, PZ)):
            t0 = -.2 + .22 * i; q = min(1, max(0, (t - t0) / .33)); u = seg(t, T, .56); poner(c, x, y, 2.45 + 10 * (1 - q * q) + 4.6 * math.sin(math.pi * u) + .05 * math.sin(t * 15 + i * 2) if t > t0 else -80, math.pi * u + .05, 0, r)
        B.anim(t, 1 if t < T or t > T + .5 else .3)
    f.tv = 4.45; return f, G30(0, .8) + [1.0, 1.25, 1.5, 1.75, 2.0, 2.4, 2.8, 3.2, 3.6, 4.0, 4.4] + G30(4.44, 5.05) + [5.15, 5.35, 5.6, 5.85, 6.15, 6.5, 6.9, 7.3, 7.7, 8.1]
def s_escape():
    """el borde abierto: el queso se sale a la sartén"""
    sarten(); cal = aceite(boil=.07); luz_p(); camera((0, -45, 40), (0, .2, 4.2), 36.8, 8, None); freir(.85); c = cachopin(5); poner(c, -.6, 2.4, 2.6, .10, 0, .10); Q = Queso(((-8.5, 9), (-9.5, 2.5), (1.5, 5.2)), .10); B = Burb([lambda t: (-.6, 2.4, .10, 1.0, 1), lambda t: (.4, -3.6, 0, .55 * max(.1, ez(t / 2)) + .15, ez(t / .8))], 260, 2.2)
    def f(t):
        cal.anim(t); k = .25 + .75 * ez(t / 2.6); L = [('cap', (-3.4, -1.55, 2.7), (3.2, -1.35, 2.75), .42, .42, .3)]
        for i, (x, w, l, d) in enumerate(((-2.7, .8, 2.2, .1), (-.9, 1.1, 4.4, 0), (1.0, 1.0, 3.4, .12), (2.6, .7, 2.4, .2))): q = max(0, min(1, (k - d) / (1 - d))); L += [('ell', (x + .3 * math.sin(i * 2) * q, -1.6 - l * .5 * q, 2.15), (w * (.6 + .7 * q), .5 + l * .62 * q, .34), .5)]
        Q.set(L); B.anim(t)
    return f, rng(2.8, 13)
PL = [(-6.7, 5.6), (6.7, 5.6), (0, -5.6)]; ES = 1.42
def s_empanar():
    m = mat('loza3', Base_Color=hexc('#F4EEE2'), Roughness=.22, Coat_Weight=.6, Coat_Roughness=.05); luz = None
    for x, y in PL: o = lathe('cuenco', [(0, .3), (3.3, .3), (3.7, .5), (4.15, 1.5), (4.3, 1.62), (4.35, 1.5), (3.95, .4), (3.5, 0), (0, 0)], m, 128, 1); o.location = (x, y, 0); o.scale = (ES, ES, 1.1)
    hm = mat('harina', Base_Color=hexc('#FBF6EA'), Roughness=.95, Subsurface_Weight=.2, Subsurface_Scale=.2); N = 110; V = []; R_ = 3.85
    for i in range(N + 1):
        for j in range(N + 1): x, y = (-1 + 2 * i / N), (-1 + 2 * j / N); q = math.hypot(x, y); x, y = (x * R_, y * R_) if q < 1 else (x / q * R_, y / q * R_); V.append((x, y, .95 + .28 * noise.noise(Vector((x * .9, y * .9, 1))) + .08 * noise.noise(Vector((x * 4, y * 4, 1))) + .35 * max(0, 1 - q)))
    h = mesh('harina', V, [(i * (N + 1) + j, (i + 1) * (N + 1) + j, (i + 1) * (N + 1) + j + 1, i * (N + 1) + j + 1) for i in range(N) for j in range(N)], hm); h.location = (PL[0][0], PL[0][1], 0); h.scale = (ES, ES, 1.1)
    hu = mat('huevob', Roughness=.12, Subsurface_Weight=.3, Subsurface_Scale=.4, Coat_Weight=.8, Coat_Roughness=.03); n = NT(hu); tc = n.add('ShaderNodeTexCoord'); n.ln(ramp(n, nse(n, tc, .8, 5, .6), [(.3, '#F2A81C'), (.55, '#F8C23C'), (.75, '#FCDD84')]), n.b.inputs['Base Color']); cal = Caldo([], hu, z=1.05, R=3.95, amp=.04); cal.anim(0); cal.o.location = (PL[1][0], PL[1][1], 0); cal.o.scale = (ES, ES, 1.1); pan_rallado((PL[2][0], PL[2][1], 0), (3.85 * ES, 3.85 * ES), 1.1, 15000)
    e = .80; A = cerrado(); P1 = cerrado(); P2 = cerrado(); P3 = cachopin(9, dens=.95)
    for J, mt in ((P1, mat('enharinado', Base_Color=hexc('#F6E9DC'), Roughness=.95)), (P2, None), (P3, None)):
        for o in J.children:
            if J is P2: q = mat('conhuevo', Base_Color=hexc('#F6C04A'), Roughness=.1, Subsurface_Weight=.3, Subsurface_Scale=.3, Coat_Weight=.9, Coat_Roughness=.03) if 'hv' not in _K else _K['hv']; _K['hv'] = q
            else: q = mt or crudo_mat()
            o.data.materials.clear(); o.data.materials.append(q)
    for J in (A, P1, P2): J.scale = (e, e, e * 1.05)
    P3.scale = (e * .97,) * 3; luz_p(); camera((0, -45, 40), (0, .1, 3.4), 36.8, 8, None)
    def f(t):
        T1, T2, T3 = f.ts; S = [(T1, None, 0, A, P1), (T2, 0, 1, P1, P2), (T3, 1, 2, P2, P3)]; act = A; x, y, z, r = PL[0][0], PL[0][1] - .1, 14, 0; zz = 2.75
        for T, a, b, antes, desp in S:
            if t < T - .42: break
            k = seg(t, T - .42, .42); x0 = PL[b][0] - 17 if a is None else PL[a][0]; x = x0 + (PL[b][0] - x0) * k; y0 = PL[b][1] if a is None else PL[a][1]; y = y0 + (PL[b][1] - y0) * k; z = zz + (2.2 * (1 - k) if a is None else 4.6 * math.sin(math.pi * k)); act = antes; u = seg(t, T + .06, .5); r = math.pi * u; z += 1.9 * math.sin(math.pi * u); 
            if u > .5: act = desp
        for J in (A, P1, P2, P3): J.location = FU
        poner(act, x, y, z + (.05 * math.sin(t * 20) if t > T3 + .6 and t < T3 + 1.3 else 0), r + .06, 0, .10)
        d = max(0, t - T2); cal.boil = 0; cal.amp = .04 + .22 * math.exp(-abs(d) * 2.4) * (t > T2 - .05); cal.anim(t * 2)
    f.ts = (.75, 1.78, 2.75); return f, G30(0, 3.7) + [4.4, 5.0]
def s_manos_():
    X, E = s_manos(); 
    def f(t): X.abrir(.55 + .25 * t, .70 + .16 * t); E.set(t)
    return f, rng(1.4, 15)
def giro(c, a, cam=CAM, dz=0): a = math.radians(a); r = -cam[0][1]; aim(c, (r * math.sin(a), -r * math.cos(a), cam[0][2] + dz), cam[1])
def s_heroe():
    X = PlatoA(); guarnicion(); luz_c(); c = camera(*CAM, 8, None)
    def f(t): X.abrir(.15 + 1.0 * ez(t / 2.6), .62 + .38 * ez(t / 3.2), 1.1 - .2 * ez(t / 2.6)); giro(c, -7 + 3.2 * t)
    return f, rng(4.0, 21)
def s_cierre():
    X = PlatoA(); guarnicion(); luz_c(); c = camera(*CAM, 8, None)
    def f(t): X.abrir(-.75 + 1.9 * ez((t - .1) / 2.4), .45 + .55 * ez(t / 3.0), 1.2 - .3 * ez(t / 2.6)); giro(c, 7 - 2.6 * t)
    return f, rng(4.0, 21)
if __name__ == '__main__':
    n, d, pct, spp = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]); os.makedirs(d, exist_ok=True); reset(pct=pct, spp=spp); mundo(); fondo_c(); f, ts = globals().get('s_' + n + '_', globals().get('s_' + n))()
    if n not in ('manos', 'heroe', 'cierre'): f(ts[-1]); luz_c(-.08)
    ENT = n in ('manos', 'heroe', 'cierre', 'bordes') or os.environ.get('ENTERO')
    if not ENT: R_ = bpy.context.scene.render; R_.use_border = True; R_.use_crop_to_border = False; R_.border_min_x, R_.border_max_x, R_.border_min_y, R_.border_max_y = 0, 1, .20, .69
    if len(sys.argv) > 5: ts = [float(x) for x in sys.argv[5].split(',')]
    if os.environ.get('PARTE'): a, b = map(int, os.environ['PARTE'].split('/')); ts = ts[a::b]
    for t in ts:
        p = f'{d}/{n}_{round(t * 1000):05d}.png'
        if os.path.exists(p) and len(sys.argv) <= 5: continue
        t0 = time.time(); f(t); enlazar(); render(p); print('FOTO', n, round(t, 2), round(time.time() - t0, 1), flush=True)
