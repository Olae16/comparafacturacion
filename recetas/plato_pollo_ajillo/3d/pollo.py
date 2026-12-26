# Pollo al ajillo: piezas 3D propias (muslitos, contramuslos, trozo que se abre, cazuela esmaltada). 1 unidad = 1 cm.
# lib/base/sopa son utilidades de otros reels (cámara, luces, superficie líquida, cuchara, láminas de ajo).
from sopa import *
import numpy as np
from scipy.ndimage import map_coordinates
from skimage.measure import marching_cubes
_G = np.random.default_rng(7).random((40, 40, 40)) * 2 - 1
def ns(P, s, off=0, an=(1, 1, 1)):
    q = [(P[i] * an[i] * s + off * (1.7 + i * .9)) % 40 for i in range(3)]
    return map_coordinates(_G, [c.ravel() for c in q], order=3, mode='grid-wrap').reshape(P[0].shape)
def fb(P, s, off=0, an=(1, 1, 1), o=4): return sum(ns(P, s * 2 ** i, off + i * 3.3, an) * .55 ** i for i in range(o))
def smin(a, b, k): h = np.clip(.5 + .5 * (b - a) / k, 0, 1); return b * (1 - h) + a * h - k * h * (1 - h)
def ell(P, c, r):
    q = [(P[i] - c[i]) for i in range(3)]; k0 = np.sqrt(sum((q[i] / r[i]) ** 2 for i in range(3))); k1 = np.sqrt(sum((q[i] / r[i] ** 2) ** 2 for i in range(3))) + 1e-6; return k0 * (k0 - 1) / k1
def cono(P, a, b, ra, rb):
    a, b = np.array(a, float), np.array(b, float); d = b - a; t = np.clip(sum((P[i] - a[i]) * d[i] for i in range(3)) / (d @ d), 0, 1); return np.sqrt(sum((P[i] - a[i] - d[i] * t) ** 2 for i in range(3))) - (ra + (rb - ra) * t)
def piel(P, d, seed, f=1.0):   # bultos, pliegues y arrugas de la piel frita
    f1_ = 1 - np.abs(ns(P, .8, seed + 5, (1, .8, 1))) * 2; return d - .30 * f * ns(P, .42, seed) - .10 * f * ns(P, 1.1, seed + 2) - .07 * f * np.clip(f1_, 0, 1) ** 4 - .035 * f * ns(P, 3.2, seed + 9)
FORM = {
 'muslito': lambda P, s: (smin(smin(ell(P, (-1.2, 0, 0), (2.9, 2.35, 2.1)), cono(P, (0, 0, .1), (4.1, .1, .1), 1.75, .78), .9), ell(P, (3.95, 0, .1), (.55, 1.0, .95)), .25), ((-4.6, 7.9), (-3, 3), (-2.8, 2.8))),
 'contra': lambda P, s: (smin(smin(ell(P, (-.7, 0, 0), (3.3, 2.7, 1.75)), ell(P, (1.9, .7, -.1), (2.1, 1.9, 1.45)), .8), ell(P, (.6, -1.6, -.2), (2.6, 1.4, 1.2)), .5), ((-4.7, 4.9), (-3.8, 3.6), (-2.5, 2.5))),
 'ala': lambda P, s: (smin(cono(P, (-3, -.6, 0), (.3, 1.5, 0), 1.35, 1.0), cono(P, (.3, 1.5, 0), (3.4, -.9, 0), 1.15, .85), .45), ((-4.9, 4.8), (-2.7, 3.2), (-1.9, 1.9))),
 'gordo': lambda P, s: (smin(ell(P, (0, 0, 0), (4.3, 2.65, 2.2)), ell(P, (-1.5, .4, .3), (2.4, 2.4, 2.1)), .7), ((-5, 5), (-3.4, 3.4), (-2.9, 2.9)))}
C3 = lambda h: np.array(hexc(h))
def grad(t, st):
    t = np.clip(t, 0, 1); ps = [p for p, _ in st]; cs = np.array([C3(c) for _, c in st]); return np.stack([np.interp(t, ps, cs[:, i]) for i in range(3)], -1)
_M = {}
def pollo_mat():
    """piel frita: color por vértice (crudo y hecho), poros, brillo de grasa. mezcla: nodo HECHO"""
    if 'p' in _M: return _M['p']
    m = mat('pollo', Roughness=.38, Subsurface_Weight=.08, Subsurface_Scale=.25, Coat_Weight=.85, Coat_Roughness=.10, Specular_IOR_Level=.45); n = NT(m); n.b.inputs['Subsurface Radius'].default_value = (1, .45, .2); tc = n.add('ShaderNodeTexCoord')
    a, b = n.add('ShaderNodeAttribute', attribute_name='crudo'), n.add('ShaderNodeAttribute', attribute_name='hecho'); x = n.add('ShaderNodeMix', data_type='RGBA'); x.name = 'HECHO'; x.inputs[0].default_value = 1; n.ln(a.outputs[0], x.inputs[6]); n.ln(b.outputs[0], x.inputs[7]); n.ln(x.outputs[2], n.b.inputs['Base Color'])
    vo = n.add('ShaderNodeTexVoronoi', i_Scale=3.6); n.ln(tc.outputs['Object'], vo.inputs['Vector']); r = ramp(n, vo.outputs[0], [(0, 1.0), (.35, 0.0)]); ad = n.add('ShaderNodeMath', operation='MULTIPLY_ADD'); ad.inputs[1].default_value = .55; n.ln(r, ad.inputs[0]); n.ln(nse(n, tc, 7, 6, .65), ad.inputs[2]); bump(n, ad.outputs[0], .34, .07)
    _M['p'] = m; return m
def trozo(forma, seed=0, corte=0, h=.085, esc=1.0, tueste=0.0):
    """corte: 0 entero; +1/-1 = la mitad de x>0 / x<0, con la cara rota de carne a la vista"""
    lim = FORM[forma](np.zeros((3, 1)), seed)[1]; ax = [np.arange(a, b, h) for a, b in lim]; P = np.meshgrid(*ax, indexing='ij'); d0, _ = FORM[forma](P, seed); d0 = piel(P, d0, seed); d = d0
    if forma == 'muslito':
        hu = smin(cono(P, (3.4, 0, .1), (6.3, .1, .1), .46, .42), smin(ell(P, (6.7, .42, .1), (.62, .55, .6)), ell(P, (6.7, -.36, .1), (.62, .5, .58)), .2), .3) - .05 * ns(P, 1.6, seed); d = np.minimum(d0, hu)
    if corte:
        # haces de fibras rotos: mechones a lo largo de x
        pl = .5 * ns(P, .5, seed + 21, (.25, 1, 1)) + .50 * np.abs(ns(P, 2.1, seed + 31, (.15, 1.25, .32))) + .20 * np.abs(ns(P, 5.0, seed + 41, (.12, 1.3, .28))); d = np.maximum(d0, -(P[0] - pl * corte) * corte + .1)
    V, F, _, _ = marching_cubes(d, 0); O = np.array([a[0] for a, _ in zip(ax, lim)]); V = V * h + O; F = F[:, ::-1]
    p = [V[:, i] for i in range(3)]; at = lambda g: map_coordinates(g, ((V - O) / h).T, order=1)
    t = .46 + .34 * fb(p, .5, seed + 1) + .16 * fb(p, 1.9, seed + 4) + .16 * p[2] / lim[2][1] + tueste
    hecho = grad(t, [(0, '#EDB850'), (.3, '#DA9226'), (.55, '#BC6C12'), (.78, '#92490A'), (1, '#643006')]); mo = np.clip((ns(p, 2.6, seed + 8) - .42) * 5, 0, 1)[:, None] * .45; hecho = hecho * (1 - mo) + C3('#8A3E0C') * mo
    crudo = grad(.5 + .5 * fb(p, .5, seed + 1), [(0, '#F6CDB4'), (.5, '#F3D3AE'), (1, '#F0B79E')])
    if forma == 'muslito':
        k = np.clip((at(d0) - .06) / .06, 0, 1)[:, None]; hecho = hecho * (1 - k) + grad(.5 + .5 * fb(p, .9, 3), [(0, '#E9C893'), (.6, '#F3E2C2'), (1, '#C98F50')]) * k; crudo = crudo * (1 - k) + C3('#F1DCD2') * k
    if corte:
        q = -at(d0); k = np.clip((q - .10) / .05, 0, 1)[:, None]; hondo = .5 + .5 * ns(p, 2.1, seed + 31, (.15, 1.25, .32)) + .25 * ns(p, 5, seed + 41, (.12, 1.3, .28)); ca = grad(hondo, [(0, '#C9935A'), (.28, '#EBCB9C'), (.55, '#FAEBCF'), (1, '#FFF8EA')]); gr = np.clip(1 - (q - .10) / .32, 0, 1)[:, None] * .6; ca = ca * (1 - gr) + C3('#EDB765') * gr; hecho = hecho * (1 - k) + ca * k
    o = mesh('pollo', V.tolist(), F.tolist(), pollo_mat())
    for nm, c in (('crudo', crudo), ('hecho', hecho)):
        a = o.data.attributes.new(nm, 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', np.concatenate([c, np.ones((len(c), 1))], 1).astype('f4').ravel())
    o.scale = (esc,) * 3; return o
def cocer(k): pollo_mat().node_tree.nodes['HECHO'].inputs[0].default_value = k

def esmalte(c, name, r=.16): return mat(name, Base_Color=hexc(c), Roughness=r, Coat_Weight=.7, Coat_Roughness=.05)
def cazuela_p(fuera='#1F5B57', dentro='#F6EBD6', R=13.2):
    """cazuela baja de hierro esmaltado: verde azulada por fuera, crema por dentro, borde fino y dos asas"""
    f, d = esmalte(fuera, 'fuera'), esmalte(dentro, 'dentro'); k = R / 13.2
    a = lathe('cazo', [(0, 0), (9.6 * k, 0), (10.8 * k, .25), (11.9 * k, 1.2), (12.8 * k, 3.0), (13.3 * k, 5.0), (13.45 * k, 5.35)], f, 160, 1); b = lathe('cazod', [(13.45 * k, 5.35), (13.3 * k, 5.6), (12.95 * k, 5.45), (12.75 * k, 5.0), (12.3 * k, 3.1), (11.5 * k, 1.5), (10.3 * k, .75), (0, .7)], d, 160, 1); out = [a, b]
    for s in (-1, 1):
        V = []; K = 28; J = 16
        for i in range(K + 1):
            u = -math.pi / 2 + math.pi * i / K; cx = 13.0 * k + 2.0 * max(0, math.cos(u)) ** .6; cy = 3.4 * math.sin(u) * (1.05); D = Vector((math.cos(u), math.sin(u) * .6, 0)).normalized()
            for j in range(J): q = TAU * j / J; V.append(((cx + D.x * .5 * math.cos(q)) * s, cy + D.y * .5 * math.cos(q), 4.5 + .38 * math.sin(q)))
        out.append(mesh('asa', V, [(i * J + j, i * J + (j + 1) % J, (i + 1) * J + (j + 1) % J, (i + 1) * J + j) for i in range(K) for j in range(J)], f, 1))
    return out
def salsa_mat(col=('#7A4606', '#AE7212', '#DCA436'), name='salsa'):
    m = mat(name, Roughness=.12, Coat_Weight=.7, Coat_Roughness=.02, Specular_IOR_Level=.35, Subsurface_Weight=.25, Subsurface_Scale=.3); n = NT(m); tc = n.add('ShaderNodeTexCoord'); n.ln(ramp(n, nse(n, tc, .4, 8, .62), [(.3, col[0]), (.52, col[1]), (.74, col[2])]), n.b.inputs['Base Color']); bump(n, nse(n, tc, 3, 4), .05, .05); return m
def diente(m, seed=0, s=1.0):
    """diente de ajo entero, dorado"""
    rnd = random.Random(seed); bpy.ops.mesh.primitive_uv_sphere_add(segments=40, ring_count=26, radius=1); o = bpy.context.object; o.name = 'diente'
    for v in o.data.vertices:   # gajo: panza curva, lado casi recto, base chata y punta afilada
        x, y, z = v.co; u = (z + 1) / 2; r = (max(0, 1 - u ** 2.6)) ** .75 * .92 + .10 * (1 - u) + .05; k = math.hypot(x, y) or 1; q = r * min(1, k * 2.2 if u > .5 else k * 1.25) / k * (1 + .06 * noise.noise(Vector((x, y, z)) * 1.6 + Vector((seed, 0, 0))))
        X, Y = x * q, y * q; X = X * (.98 if X > 0 else .55); v.co = (X - .55 * u * u + .1, Y * .72, -1.0 + 2.75 * max(u, .06))
    smooth(o); o.data.materials.append(m); at = o.data.attributes.new('filo', 'FLOAT', 'POINT')
    for i, v in enumerate(o.data.vertices): at.data[i].value = max(0, .30 + .75 * noise.noise(v.co * 1.1 + Vector((seed * 2.1, 3, 1)))) + .25 * max(0, v.co.z - .9)
    o.scale = (s,) * 3; return o
DORADO = ('#FFE9B4', '#F0BA60', '#BF7424')
def ajod(c=None): m = ajo_mat(c or DORADO, 'ajod'); b = m.node_tree.nodes['Principled BSDF']; b.inputs['Subsurface Weight'].default_value = 0; return m
def laurel(m, s=1.0, seed=0):
    V = []; F = []; A, B = 26, 6
    for i in range(A + 1):
        u = i / A; w = .95 * math.sin(math.pi * u ** .85) ** .9 + .03
        for j in range(-B, B + 1): y = w * j / B * (1 + .05 * math.sin(u * 40)); V.append(((u - .5) * 6 * s, y * s, (.35 * abs(j / B) ** 1.3 * w + .35 * math.sin(u * 3 + seed) - (.08 if j == 0 else 0)) * s))
    n = 2 * B + 1; F = [(i * n + j, (i + 1) * n + j, (i + 1) * n + j + 1, i * n + j + 1) for i in range(A) for j in range(n - 1)]; o = mesh('laurel', V, F, m, 1); sd = o.modifiers.new('t', 'SOLIDIFY'); sd.thickness = .05; return o
def hojas_mat(): return mat('laurelm', Base_Color=hexc('#5E7426'), Roughness=.4, Coat_Weight=.4, Coat_Roughness=.2)
def verde(): return mat('perejil', Base_Color=hexc('#3E8E22'), Roughness=.45, Subsurface_Weight=.3, Subsurface_Scale=.1)
def fondo_p(): return backdrop(y=34, glow=(0, 13), table='#561520', glowc='#96303A', dark='#2C080E', R=18)

class Abierto:
    """trozo gordo que se abre: dos mitades con la carne blanca, fibras que se estiran entre ellas y gotas de jugo"""
    def __init__(s, x, y, z, rz=0, seed=3, esc=1.0):
        s.g = empty((x, y, z)); s.g.rotation_euler = (0, 0, rz); s.a = trozo('gordo', seed, 1, .075, esc); s.b = trozo('gordo', seed, -1, .075, esc); s.a.parent = s.b.parent = s.g; s.e = esc; s.obj = [s.a, s.b]
    def abrir(s, k):
        for o, q in ((s.a, 1), (s.b, -1)): o.rotation_euler = (.10, q * .42 * k, q * .80 * k); o.location = (q * 1.15 * k, 1.0 * k, .55 * k)
def cama(L, tr=0): return L
# (forma, seed, x, y, z, rx, ry, rz, esc)
A_ = [('contra', 1, -5.6, 6.6, 3.3, .35, .1, .5, 1.12), ('contra', 3, 3.6, 7.6, 3.4, .3, -.1, -.3, 1.12), ('muslito', 4, -7.0, .2, 3.5, .1, -.30, 2.45, 1.14), ('muslito', 2, 7.2, 1.6, 3.5, .1, -.30, .62, 1.14), ('contra', 6, .3, 2.6, 3.7, .35, .1, 2.9, 1.0), ('muslito', 9, 5.8, -6.2, 3.0, .1, -.16, .28, .92), ('contra', 8, -6.6, -6.0, 2.8, .25, .1, -.5, .95)]
def contenido(L=A_, abierto=(-.3, -4.4, 3.5, 0, 3, 1.16), zs=2.15, nlam=24, ndi=4, col=None, verdes=True, R=12.0, extra=None, hoja_l=True, forzar=((3.2, -8.3), (-2.6, -8.6), (9.7, -2.2), (-9.9, -2.6))):
    D = {}; ob = []
    for f, sd, x, y, z, rx, ry, rz, e in L: o = trozo(f, sd, 0, .085, e); poner(o, x, y, z, rx, ry, rz); ob.append(o)
    if abierto: D['ab'] = Abierto(*abierto[:4], abierto[4], abierto[5]); D['ab'].abrir(1); ob += D['ab'].obj
    if extra: ob += extra
    D['pollos'] = ob; cal = Caldo(ob, salsa_mat(*(col,) if col else ()), z=zs, R=R, amp=.05, boil=.03); cal.anim(0); D['cal'] = cal; M = ajod(); D['ajo'] = M; rnd = random.Random(11); k = 0; T = 0; D['lam'] = []
    while k < nlam + ndi and T < 4000:
        T += 1; a = rnd.uniform(0, TAU); r = 11.2 * math.sqrt(rnd.random()); x, y = r * math.cos(a), r * math.sin(a); di = k < ndi; x, y = forzar[k] if di else (x, y); z, nn = cal.surf(x, y)
        if any(math.hypot(x - q[1], y - q[2]) < (1.9 if di else 1.35) for q in D['lam']): continue
        if nn and not di and rnd.random() < .45: continue
        if abierto and nn and abs(x - abierto[0]) < 4.2 and -7 < y < -1.2: continue
        if di: o = diente(M, k, rnd.uniform(.95, 1.15)); poner(o, x, y, z + .28, 1.45, rnd.uniform(-.3, .3), a * 3)
        else:
            o = lamina(M, k, rnd.uniform(.85, 1.05)); nz = Vector((0, 0, 1))
            if nn: h = cal.T.ray_cast(Vector((x, y, 40)), Vector((0, 0, -1))); nz = h[1]; o.rotation_euler = nz.to_track_quat('Z', 'Y').to_euler(); o.location = (x, y, z + .1)
            else: poner(o, x, y, z + .08, rnd.uniform(-.25, .25), rnd.uniform(-.25, .25), a * 5)
        D['lam'].append((o, x, y)); k += 1
    for o in aceite_ojos(cal, 80, big=.8, R=11.4): o.data.materials[0].node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (*hexc('#C98A1E'), 1)
    lm = hojas_mat()
    for x, y, r, i in () if not hoja_l else ((-9.6, 3.6, 1.2, 3),): o = laurel(lm, .9, i); poner(o, x, y, cal.surf(x, y)[0] + .5, .15, -.1, r)
    if verdes: perejil_picado(150, verde(), cal.surf, 4, 11.4, (.14, .32))
    return D
def chorro(m, K=26, J=14): return mesh('chorro', [(0, 0, 0)] * (K * J), [(i * J + j, i * J + (j + 1) % J, (i + 1) * J + (j + 1) % J, (i + 1) * J + j) for i in range(K - 1) for j in range(J)], m)
def chorro_pose(o, a, b, r0, r1, t, K=26, J=14, vx=0):
    """hilo que cae de a hasta b, se afina y ondula"""
    me = o.data
    for i in range(K):
        u = i / (K - 1); x = a[0] + (b[0] - a[0]) * math.sqrt(u); y = a[1] + (b[1] - a[1]) * math.sqrt(u); z = a[2] + (b[2] - a[2]) * u; rr = (r0 + (r1 - r0) * u ** .5) * (1 + .14 * math.sin(u * 15 - t * 24)) + (.5 * r0 * max(0, u - .93) / .07)
        for j in range(J): q = TAU * j / J; me.vertices[i * J + j].co = (x + rr * math.cos(q), y + rr * math.sin(q), z)
    me.update()
CAM_A = ((0, -45, 40), (0, .2, 5.2), 36.8)
def salsera():
    """cuchara con salsa, inclinada, y el hilo que cae"""
    S, _ = cuchara(metal_mat(), L=15, w=2.5, l=3.4); sm = salsa_mat(name='salsac'); V = [(0, 0, -.45)]; A = 40
    for k in range(1, 9):
        for i in range(A): a = TAU * i / A; q = k / 8; V.append((2.15 * q * math.cos(a), 2.95 * q * math.sin(a), -.45 + .08 * math.sin(i) * q * 0))
    o = mesh('charco', V, [(0, 1 + i, 1 + (i + 1) % A) for i in range(A)] + [(1 + (k - 1) * A + i, 1 + k * A + i, 1 + k * A + (i + 1) % A, 1 + (k - 1) * A + (i + 1) % A) for k in range(1, 8) for i in range(A)], sm); o.parent = S; return S, chorro(sm)
if __name__ == '__main__':
    v, pct, spp, out = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4]; t0 = time.time(); reset(pct=pct, spp=spp); mundo(); fondo_p(); cazuela_p(); D = contenido()
    S, ch = salsera()
    if v == 'a': base.EXP = -.05; bpy.context.scene.view_settings.exposure = -.12; poner(S, 3.2, -2.2, 11.6, .22, -.42, -1.12); chorro_pose(ch, (1.0, -2.3, 11.6), (.6, -3.2, 4.6), .42, .2, 0); luces2(); camera(*CAM_A, 8, None)
    else: bpy.context.scene.view_settings.exposure = -.12; poner(S, 3.6, -2.4, 10.2, .22, -.42, -1.05); chorro_pose(ch, (1.4, -2.9, 9.6), (1.0, -3.4, 4.6), .4, .2, 0); luces2(); camera((-6, -40, 24), (0, -1.0, 5.2), 47, 8, None)
    print('escena', round(time.time() - t0, 1)); render(out); print('FOTO', round(time.time() - t0, 1))
