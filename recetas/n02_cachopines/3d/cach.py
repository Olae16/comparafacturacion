# Cachopines de lomo: piezas 3D propias (empanado de miga suelta, corte con sus capas, queso fundido). 1 unidad = 1 cm.
# lib/base/sopa/pollo y mano son utilidades de otros reels (cámara, luces, ruido 3D, manos).
from pollo import *
A0, B0, C0 = 6.2, 4.4, 1.95      # semiejes del cachopín
def norma(f, h):
    g = np.gradient(f, h); return f / (np.sqrt(sum(q * q for q in g)) + 1e-4)
def cuerpo(P, seed, h, a=A0, b=B0, c=C0, lump=1.0):
    """losa ovalada irregular, con el canto apretado (más fino que el centro)"""
    x, y, z = P; an = np.arctan2(y / b, x / a); r = 1 + .035 * np.sin(2 * an + seed) + .03 * np.sin(3 * an + seed * 2.3) + .018 * np.sin(5 * an + seed)
    s = ((np.abs(x) / (a * r)) ** 2.5 + (np.abs(y) / (b * r)) ** 2.5) ** (1 / 2.5); zc = .10 * np.sin(x * .45 + seed) + .07 * np.sin(y * .7 + seed * 2)
    f = (np.clip(s, 0, 9) ** 3.4 + (np.abs(z - zc) / c) ** 2.3) ** (1 / 2.6) - 1; d = norma(f, h); d = np.clip(d, -1.2, 1.2)
    return d - lump * (.13 * ns(P, .5, seed) + .10 * ns(P, 1.3, seed + 3) + .05 * ns(P, 3.0, seed + 6))
_K = {}
def pan_mat2():
    if 'k' in _K: return _K['k']
    m = mat('empanado', Roughness=.5, Subsurface_Weight=.12, Subsurface_Scale=.12, Coat_Weight=.32, Coat_Roughness=.22, Specular_IOR_Level=.4); n = NT(m); tc = n.add('ShaderNodeTexCoord'); n.b.inputs['Subsurface Radius'].default_value = (1, .5, .2)
    a, b = n.add('ShaderNodeAttribute', attribute_name='crudo'), n.add('ShaderNodeAttribute', attribute_name='hecho'); x = n.add('ShaderNodeMix', data_type='RGBA'); x.name = 'HECHO'; x.inputs[0].default_value = 1; n.ln(a.outputs[0], x.inputs[6]); n.ln(b.outputs[0], x.inputs[7]); n.ln(x.outputs[2], n.b.inputs['Base Color']); bump(n, nse(n, tc, 9, 5, .65), .35, .05); _K['k'] = m; return m
def freir(k): pan_mat2().node_tree.nodes['HECHO'].inputs[0].default_value = k
HECHO = [(0, '#F2BE58'), (.3, '#E09C34'), (.58, '#C67A1E'), (.8, '#A05812'), (1, '#74390C')]; CRU = [(0, '#F9DFA6'), (.45, '#EDC583'), (1, '#C98F48')]
def colores(o, crudo, hecho):
    for nm, c in (('crudo', crudo), ('hecho', hecho)):
        a = o.data.attributes.new(nm, 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', np.concatenate([c, np.ones((len(c), 1))], 1).astype('f4').ravel())
def _tpl(k=7):
    out = []
    for i in range(k):
        bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=2, radius=1); rnd = random.Random(i)
        s = (rnd.uniform(.8, 1.35), rnd.uniform(.6, 1.0), rnd.uniform(.38, .75))
        V = []
        for v in bm.verts: q = 1 + .62 * noise.noise(v.co * 1.7 + Vector((i * 5.1, 0, 0))) + .34 * noise.noise(v.co * 3.7 + Vector((0, i * 3.3, 0))); V.append([v.co[j] * s[j] * q for j in range(3)])
        out.append((np.array(V), np.array([[v.index for v in f.verts] for f in bm.faces]))); bm.free()
    return out
def migas_en(pts, nrm, seed=0, r=(.07, .2), pw=2.2, hund=.35, tono=None, mt=None, name='migas'):
    """una malla con una miga (piedrecita irregular) en cada punto"""
    R = np.random.default_rng(seed); T = _tpl(); N = len(pts); V = []; F = []; C1 = []; C2 = []; b = 0; k = R.integers(0, len(T), N); s = r[0] + (r[1] - r[0]) * R.random(N) ** pw
    Q = R.normal(size=(N, 4)); Q /= np.linalg.norm(Q, axis=1)[:, None]; w, x, y, z = Q.T
    M = np.stack([1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w), 2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w), 2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)], 1).reshape(-1, 3, 3)
    t = (tono if tono is not None else np.full(N, .4)) + R.normal(0, .16, N)
    for j, (tv, tf) in enumerate(T):
        ix = np.where(k == j)[0]; v = np.einsum('nij,vj->nvi', M[ix], tv) * s[ix, None, None] + (pts[ix] + nrm[ix] * (s[ix] * hund)[:, None])[:, None]; V.append(v.reshape(-1, 3)); m = len(tv); F.append((tf[None] + (np.arange(len(ix)) * m)[:, None, None]).reshape(-1, 3) + b); b += len(ix) * m
        tt = np.repeat(t[ix], m) + .12 * tv[:, 2][None].repeat(len(ix), 0).ravel(); C2.append(grad(tt, HECHO)); C1.append(grad(np.repeat(np.clip(t[ix], 0, 1) * .9, m), CRU))
    V = np.concatenate(V); F = np.concatenate(F); o = malla(name, V, F, mt or pan_mat2()); colores(o, np.concatenate(C1), np.concatenate(C2)); return o
def malla(name, V, F, m):
    me = bpy.data.meshes.new(name); me.vertices.add(len(V)); me.vertices.foreach_set('co', V.astype('f4').ravel()); k = F.shape[1]; me.loops.add(F.size); me.loops.foreach_set('vertex_index', F.astype('i4').ravel()); me.polygons.add(len(F)); me.polygons.foreach_set('loop_start', np.arange(0, F.size, k, dtype='i4')); me.update(calc_edges=True); me.validate(); o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o); me.polygons.foreach_set('use_smooth', np.ones(len(F), bool)); me.materials.append(m); return o
def carne_col(p, sd=0):
    f = .5 + .32 * ns(p, 1.5, sd + 31, (.5, .35, 1.9)) + .34 * ns(p, 3.6, sd + 41, (.4, .3, 2.0)); return grad(f, [(0, '#B48858'), (.3, '#DCB98C'), (.6, '#F0DBBA'), (1, '#FCF0DA')])
ZQ = (-.42, .20); ZJ = .50       # capa del queso y altura del jamón
def cierre_y(y, b=B0): return np.clip(1 - np.abs(y / (b * .93)) ** 3.2, 0, 1)
def carne_mat():
    if 'c' in _K: return _K['c']
    m = mat('carne', Roughness=.34, Subsurface_Weight=.25, Subsurface_Scale=.3, Coat_Weight=.55, Coat_Roughness=.14); n = NT(m); tc = n.add('ShaderNodeTexCoord'); n.b.inputs['Subsurface Radius'].default_value = (1, .55, .35); a = n.add('ShaderNodeAttribute', attribute_name='hecho'); n.ln(a.outputs[0], n.b.inputs['Base Color']); bump(n, nse(n, tc, 5, 5, .6), .3, .06); _K['c'] = m; return m
def cachopin(seed=1, corte=0, h=.09, n=13000, crumb=True, lump=1.0, dens=1.0):
    """entero (corte 0) o media pieza: se queda el lado x·corte < 0, con el corte en x = 0. devuelve un vacío con las piezas"""
    J = empty(); ax = [np.arange(-l, l, h) for l in (A0 * 1.18, B0 * 1.18, C0 * 1.35)]; P = np.meshgrid(*ax, indexing='ij'); d0 = cuerpo(P, seed, h, lump=lump); d = d0; O = np.array([a[0] for a in ax]); at = lambda g, V: map_coordinates(g, ((V - O) / h).T, order=1, mode='nearest')
    if corte:
        pl = .10 * ns(P, .8, seed + 21) + .10 * np.abs(ns(P, 2.6, seed + 31, (.3, .5, 1.6))); d = np.maximum(d0, P[0] * corte - pl)
    V, F, _, _ = marching_cubes(d, 0); V = V * h + O; F = F[:, ::-1]; p = [V[:, i] for i in range(3)]; q = -at(d0, V)
    t = .40 + .30 * fb(p, .45, seed + 1) + .14 * p[2] / C0 * 0 + .12 * fb(p, 2.2, seed + 4); hecho = grad(t, HECHO); crudo = grad(.4 + .4 * fb(p, 1.2, seed), CRU); mats = [pan_mat2()]
    if corte:
        k = np.clip((q - .20) / .05, 0, 1)[:, None]; ca = carne_col(p, seed); gr = np.clip(1 - (q - .2) / .22, 0, 1)[:, None] * .5; ca = ca * (1 - gr) + C3('#E2B777') * gr; hecho = hecho * (1 - k) + ca * k; crudo = hecho
    o = malla('cachopin', V, F, pan_mat2()); colores(o, crudo, hecho); o.parent = J
    if corte:   # las caras del corte, con el material jugoso de la carne
        o.data.materials.append(carne_mat()); fc = q[F].min(1) > .22; o.data.polygons.foreach_set('material_index', fc.astype('i4'))

    if crumb:
        R = np.random.default_rng(seed); a, b, c = V[F[:, 0]], V[F[:, 1]], V[F[:, 2]]; nn = np.cross(b - a, c - a); ar = np.linalg.norm(nn, axis=1) + 1e-9; nn = nn / ar[:, None]; ok = q[F].max(1) < (.09 if corte else 9); w = ar * ok; ix = R.choice(len(F), int(n * dens * (.52 if corte else 1)), p=w / w.sum()); uv = R.random((len(ix), 2)); fl = uv.sum(1) > 1; uv[fl] = 1 - uv[fl]
        pts = a[ix] + (b - a)[ix] * uv[:, :1] + (c - a)[ix] * uv[:, 1:]; pp_ = [pts[:, i] for i in range(3)]; tono = .38 + .32 * fb(pp_, .45, seed + 1)
        sg = 1 if np.mean((V[F[:, 0]] * nn).sum(1)) > 0 else -1
        m = migas_en(pts, nn[ix] * sg, seed, (.05, .215), 2.4, .25, tono); m.parent = J
    if corte: jamon_corte(seed, corte).parent = J
    return J
def jam_mat():
    if 'j' in _K: return _K['j']
    m = mat('jamon', Roughness=.28, Subsurface_Weight=.3, Subsurface_Scale=.2, Coat_Weight=.6, Coat_Roughness=.12); n = NT(m); tc = n.add('ShaderNodeTexCoord'); n.b.inputs['Subsurface Radius'].default_value = (1, .3, .2); a = n.add('ShaderNodeAttribute', attribute_name='hecho'); n.ln(a.outputs[0], n.b.inputs['Base Color']); bump(n, nse(n, tc, 4, 4, .6), .25, .06); _K['j'] = m; return m
def hoja_jamon(fx, U, W, sd, fat=.62):
    """lámina: fx(u,v)→(x,y,z); roja, con vetas y su cordón de grasa"""
    V = np.array([fx(u, v) for u in np.linspace(0, 1, U + 1) for v in np.linspace(0, 1, W + 1)]); F = np.array([(i * (W + 1) + j, (i + 1) * (W + 1) + j, (i + 1) * (W + 1) + j + 1, i * (W + 1) + j + 1) for i in range(U) for j in range(W)]); o = malla('jamon', V, F, jam_mat())
    uu, vv = [g.ravel() for g in np.meshgrid(np.linspace(0, 1, U + 1), np.linspace(0, 1, W + 1), indexing='ij')]; p = [uu * 9, vv * 7, uu * 0 + sd]; c = grad(.5 + .5 * fb(p, .5, sd), [(0, '#7A0E12'), (.5, '#B01F20'), (1, '#C93A32')]); ve = np.clip((np.abs(ns([p[0] * .4, p[1] * 2.0, p[2]], .8, sd + 3)) * -20 + .8), 0, 1) * .38; ve = np.maximum(ve, np.clip((.5 - vv + .05 * ns(p, .7, sd) - .4) * 18, 0, 1)); c = c * (1 - ve[:, None]) + C3('#F3CDBB') * ve[:, None]; colores(o, c, c); md = o.modifiers.new('g', 'SOLIDIFY'); md.thickness = .17; md.offset = 0; return o
def jamon_corte(sd, corte):
    J = empty()
    for k in (0, 1):
        def fx(u, v, k=k):
            y = (-1 + 2 * u) * 3.85; x = -corte * (1.6 * (1 - v) - (.30 + .12 * math.sin(y * 2.1 + sd + k * 2) + .05 * math.sin(y * 5.3 + k))); return (x, y, (ZJ + .24 * k + .08 * math.sin(y * 1.9 + sd + k * 1.3) + .05 * math.sin(y * 4.4 + k * 2 + sd)) * (1 - .5 * abs(y / 3.85) ** 4))
        hoja_jamon(fx, 90, 8, sd + k * 3).parent = J
    return J
def queso_mat():
    if 'q' in _K: return _K['q']
    m = mat('queso', Base_Color=hexc('#FFCA50'), Roughness=.2, Subsurface_Weight=.35, Subsurface_Scale=.4, Coat_Weight=.75, Coat_Roughness=.07); n = NT(m); tc = n.add('ShaderNodeTexCoord'); n.b.inputs['Subsurface Radius'].default_value = (1, .55, .15); n.ln(ramp(n, nse(n, tc, .9, 4), [(.3, '#FFBC36'), (.6, '#FFD876')]), n.b.inputs['Base Color']); bump(n, nse(n, tc, 1.6, 3), .12, .12); _K['q'] = m; return m
def cap(P, a, b, ra, rb): return cono(P, a, b, ra, rb)
class Queso:
    """queso fundido: SDF que se recalcula en cada fotograma. prim(t) → lista de (tipo, …, k)"""
    def __init__(s, lim, h=.085): s.lim = lim; s.h = h; s.o = None; s.ax = [np.arange(a, b, h) for a, b in lim]; s.P = np.meshgrid(*s.ax, indexing='ij'); s.O = np.array([a[0] for a in s.ax])
    def set(s, prims):
        d = None
        for q in prims:
            if q[0] == 'cap': e = cono(s.P, q[1], q[2], q[3], q[4]); k = q[5] if len(q) > 5 else .3
            else: e = ell(s.P, q[1], q[2]); k = q[3] if len(q) > 3 else .3
            d = e if d is None else smin(d, e, k)
        d = d - .05 * ns(s.P, .9, 5)
        if s.o: me = s.o.data; bpy.data.objects.remove(s.o); bpy.data.meshes.remove(me); s.o = None
        if d.min() >= 0: return None
        V, F, _, _ = marching_cubes(d, 0); s.o = malla('queso', V * s.h + s.O, F[:, ::-1], queso_mat()); return s.o
def plato_loza(c=(0, 0, 0), r=13.4, col='#F4EEE2', borde='#C9A45C'):
    m = mat('loza', Base_Color=hexc(col), Roughness=.22, Coat_Weight=.6, Coat_Roughness=.05); o = lathe('plato', [(0, .42), (r * .66, .42), (r * .74, .52), (r * .82, .95), (r * .985, 1.45), (r, 1.5), (r * .99, 1.32), (r * .84, .72), (r * .72, .15), (r * .62, 0), (0, 0)], m, 160, 1); o.location = c
    bpy.ops.mesh.primitive_torus_add(major_radius=r * .985, minor_radius=.10, major_segments=160, location=(c[0], c[1], c[2] + 1.47)); q = bpy.context.object; q.name = 'filo'; q.scale = (1, 1, .55); smooth(q); q.data.materials.append(mat('filo', Base_Color=hexc(borde), Roughness=.35, Coat_Weight=.4)); return o
def fondo_c(): return backdrop(y=34, glow=(0, 13), table='#0C4030', glowc='#1F7A5A', dark='#062419', R=18)
def limon(c, rz=0, s=1.0, rx=0):
    """cuña de limón"""
    cor = mat('corteza', Base_Color=hexc('#F6C90E'), Roughness=.35, Coat_Weight=.4); pul = mat('pulpal', Roughness=.16, Subsurface_Weight=.4, Subsurface_Scale=.3, Coat_Weight=.9); n = NT(pul); tc = n.add('ShaderNodeTexCoord'); vo = n.add('ShaderNodeTexVoronoi', i_Scale=2.6); mp = n.add('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (.5, 1.6, 1.6); n.ln(tc.outputs['Object'], mp.inputs[0]); n.ln(mp.outputs[0], vo.inputs['Vector']); n.ln(ramp(n, vo.outputs[0], [(0, '#FBE46A'), (.6, '#F3CC2C')]), n.b.inputs['Base Color']); bump(n, vo.outputs[0], .3, .1); alb = mat('albedo', Base_Color=hexc('#FFF6D2'), Roughness=.6)
    J = empty(c); K, N = 24, 16; a0, a1 = -math.pi / 6, math.pi / 6; f = lambda t: 1.85 * max(0, math.sin(math.pi * t)) ** .62
    def cara(esc, m, nm, dz=0):
        V = []; 
        for i in range(K + 1):
            t = i / K; x = (t - .5) * 5.6 * (1 if esc == 1 else .93); R = f(t) * esc
            for j in range(N + 1): a = a0 + (a1 - a0) * j / N; V.append((x, R * math.sin(a), R * math.cos(a)))
            V.append((x, 0, 0))
        w = N + 2; F = [(i * w + j, i * w + j + 1, (i + 1) * w + j + 1, (i + 1) * w + j) for i in range(K) for j in range(N)]
        S = [(i * w + e, (i + 1) * w + e, (i + 1) * w + N + 1, i * w + N + 1) for i in range(K) for e in (0, N)]; return V, F, S
    V, F, S = cara(1, cor, 'c'); o = mesh('limon', V, F, cor); o.parent = J; o = mesh('limon2', V, S, alb); o.parent = J; V, F, S = cara(.84, pul, 'p'); 
    for sg in (-1, 1):
        q = mesh('limon3', [(x, y + sg * .02 * 1, z + .03) for x, y, z in V], [s_ for i, s_ in enumerate(S) if i % 2 == (0 if sg < 0 else 1)], pul); q.parent = J; q.location = (0, sg * .02, 0); q.data.update()
    J.rotation_euler = (rx, 0, rz); J.scale = (s,) * 3; return J
def verdes(L):
    m = mat('rucula', Base_Color=hexc('#3F8F2A'), Roughness=.38, Subsurface_Weight=.25, Subsurface_Scale=.15, Coat_Weight=.35, Coat_Roughness=.2); out = []
    for i, (x, y, z, rx, ry, rz, s) in enumerate(L): out.append(poner(hoja(m, s, i), x, y, z, rx, ry, rz))
    return out
def goteo(k, x, y0, y1, z0, zp, r=.42):
    """un goterón que baja por la cara del corte desde z0 hacia el plato zp"""
    zb = z0 + (zp - z0) * k; return [('cap', (x, y0, z0), (x + .1, y1, zb + r), r * .8, r, .35)]
