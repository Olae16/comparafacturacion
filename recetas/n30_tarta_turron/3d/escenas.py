# n30 · secuencias 3D.  uso: escenas.py <escena> <carpeta> <pct> <spp> [--at t1,t2…] [--cada k/n]   (salta los fotogramas ya hechos)
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *
import platos, time
cl = lambda x, a=0., b=1.: max(a, min(b, x))
def ease(x): x = cl(x); return x * x * (3 - 2 * x)
def rango(a, b, fps): return [round(a + i / fps, 4) for i in range(int((b - a) * fps + 1.001))]

def cam(loc, target, lens, sh=.035, f=7, foc=None): c = camera(loc, target, lens, f, foc); c.data.shift_y = sh; return c
def nivel(m, name='nivel'): return mesh(name, [(0, 0, 0), (0, 0, .01), (0, .01, 0)], [(0, 1, 2)], m, sm=False)
def pon_nivel(o, M, R, z0, zw):
    """líquido de un vaso inclinado: cilindro interior cortado por un plano horizontal a la altura zw (mundo)"""
    bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=64, radius1=R, radius2=R, depth=7.); bmesh.ops.translate(bm, verts=bm.verts, vec=(0, 0, z0 + 3.5)); bm.transform(M)
    g = bm.verts[:] + bm.edges[:] + bm.faces[:]; q = bmesh.ops.bisect_plane(bm, geom=g, plane_co=(0, 0, zw), plane_no=(0, 0, 1), clear_outer=True); E = [e for e in q['geom_cut'] if isinstance(e, bmesh.types.BMEdge)]
    if E: bmesh.ops.contextual_create(bm, geom=E)
    bm.to_mesh(o.data); bm.free()

class Liquido:
    """superficie de crema en un recipiente redondo: malla polar que se ondula; el color gira con el batidor (UV)"""
    def __init__(s, R, m, nr=44, na=150):
        s.R, s.nr, s.na = R, nr, na; s.r = np.linspace(0, R, nr + 1)[1:]; a = np.arange(na) * 2 * np.pi / na
        rr, aa = np.meshgrid(s.r, a, indexing='ij'); s.rr = np.concatenate([[0], rr.ravel()]); s.aa = np.concatenate([[0], aa.ravel()]); s.x, s.y = s.rr * np.cos(s.aa), s.rr * np.sin(s.aa)
        F = [(0, 1 + k, 1 + (k + 1) % na) for k in range(na)] + [(1 + i * na + k, 1 + (i + 1) * na + k, 1 + (i + 1) * na + (k + 1) % na, 1 + i * na + (k + 1) % na) for i in range(nr - 1) for k in range(na)]
        s.o = mesh('liquido', [(x, y, 0) for x, y in zip(s.x, s.y)], F, m); s.o.data.attributes.new('giro', 'FLOAT_VECTOR', 'POINT')
    def set(s, z, swirl=0, amp=.05, t=0, whisk=None, extra=None):
        w = amp * (np.sin(s.x * .9 + t * 5) * np.cos(s.y * .8 - t * 4) + .5 * np.sin(s.x * 1.9 - s.y * 1.3 + t * 7))
        if whisk: d = np.hypot(s.x - whisk[0], s.y - whisk[1]); w += .22 * np.exp(-((d - 1.9) / .5) ** 2) - .3 * np.exp(-(d / 1.3) ** 2)
        if extra is not None: w = w + extra
        co = np.stack([s.x, s.y, z + w], 1).astype(np.float32); s.o.data.vertices.foreach_set('co', co.ravel())
        a = s.aa - swirl * (1.6 - s.rr / s.R); g = np.stack([s.rr * np.cos(a), s.rr * np.sin(a), np.zeros_like(a)], 1).astype(np.float32); s.o.data.attributes['giro'].data.foreach_set('vector', g.ravel()); s.o.data.update()
def crema_liquida(name='liquida', a='#FBF1DC', b='#CE9F5B'):
    """nata y leche que se van tiñendo de turrón. nodo «k»: 0 blanco, 1 crema de turrón"""
    m = mat(name, Roughness=.2, Subsurface_Weight=.45, Subsurface_Scale=.5, Coat_Weight=.5, Coat_Roughness=.08); n = NT(m); n.b.inputs['Subsurface Radius'].default_value = (1, .65, .35)
    at = n.add('ShaderNodeAttribute', attribute_name='giro'); P = at.outputs['Vector']; k = n.add('ShaderNodeValue'); k.name = 'k'
    w = n.rng(n.noise(P, .75, 4), .3, .7, -.45, .45); kk = n.mul(n.mul(k.outputs[0], w, 'ADD'), 1.); kk = n.rng(kk, 0, 1); c = n.mix(kk, a, b); v = n.voro(P, 3.4); s = n.mul(n.rng(v.outputs['Distance'], .1, .16, .85, 0), kk); c = n.mix(s, c, '#8A5A24')
    n.ln(c, n.b.inputs['Base Color']); return m
def setk(m, v): m.node_tree.nodes['k'].outputs[0].default_value = v
def cazo_obj(R=9., H=9.):
    M = mat('acero', Base_Color='#D3D5D8', Metallic=.72, Roughness=.27); p = [(0, 0), (R * .93, 0), (R * .99, .12), (R, .5), (R, H - .2), (R + .25, H), (R + .2, H + .1), (R - .12, H - .05), (R - .16, .8), (R * .9, .3), (0, .3)]
    lathe('cazo', p, M, 160, 1); b = mat('baq', Base_Color='#1B1A1C', Roughness=.35)
    P = [(R - .1, H - 2.2, .9), (R + 2, H - 1.9, .8), (R + 4, H - 1.4, 1.), (R + 14, H + .6, 1.1), (R + 15, H + .8, .7)]; V = []; F = []
    for x, z, w in P: V += [(x, math.cos(2 * math.pi * k / 16) * w, z + math.sin(2 * math.pi * k / 16) * .55) for k in range(16)]
    for i in range(len(P) - 1): F += [(i * 16 + k, i * 16 + (k + 1) % 16, (i + 1) * 16 + (k + 1) % 16, (i + 1) * 16 + k) for k in range(16)]
    F += [tuple(range(16)), tuple(range(len(V) - 16, len(V)))[::-1]]; o = weld(mesh('asa', V, F, b, 1)); o.rotation_euler = (0, 0, math.radians(-28))
def varillas(m):
    e = empty('varillas')
    for i in range(6):
        c = bpy.data.curves.new('v', 'CURVE'); c.dimensions = '3D'; c.bevel_depth = .06; c.bevel_resolution = 3; s = c.splines.new('NURBS'); pts = [(0, 9), (.35, 7.5), (1.5, 4), (1.75, 1.6), (.9, .1), (0, -.15), (-.9, .1), (-1.75, 1.6), (-1.5, 4), (-.35, 7.5), (0, 9)]
        s.points.add(len(pts) - 1); a = math.pi * i / 6
        for q, (x, z) in zip(s.points, pts): q.co = (x * math.cos(a), x * math.sin(a), z, 1)
        s.use_endpoint_u = True; s.order_u = 4; o = bpy.data.objects.new('v', c); bpy.context.collection.objects.link(o); c.materials.append(m); o.parent = e
    lathe('mg', [(0, 7.4), (.5, 7.4), (.6, 7.8), (.72, 8.4), (.78, 9.4), (.72, 10.6), (.5, 11.2), (0, 11.3)], mat('mango', Base_Color='#8E5A2C', Roughness=.45), 48, 1).parent = e; return e
def mano(v, W, wa, fuera=0):
    """varillas llevadas por la mano: el mango siempre hacia la derecha y bajo (nunca llega al título); entran por la derecha"""
    v.scale = (.85,) * 3; v.location = (W[0] + fuera * 1.3, W[1], 5.7 + fuera * .35); v.rotation_euler = (0, math.radians(40 + 5 * math.cos(wa)), math.radians(-14 + 6 * math.sin(wa)))
def chorro(m, name='chorro'):
    o = lathe(name, [(0, 1), (.9, 1), (.95, .8), (1, .5), (.95, .25), (1.1, .08), (1.5, 0)], m, 40, 1); return o   # se escala: x,y = grosor; z = largo
def vaso_medida(R, H, loc):
    G = cristal(ior=1.12); o = lathe('vaso', [(0, .5), (R * .9, .45), (R * .96, .1), (R * .99, .2), (R, .8), (R, H - .1), (R - .09, H), (R - .2, H - .1), (R - .2, 1.), (R * .85, .62), (0, .6)], G, 128, 1); o.location = loc; return o
def lleno(R, m, loc):
    """líquido de un vaso: altura = escala z"""
    o = lathe('lleno', [(0, 0), (R * .93, 0), (R, .03), (R, .985), (R * .97, 1), (0, 1)], m, 96, 0); o.location = loc; return o
def molde(R=9.15, H=7., z=0):
    M = metal('#C9CBD0', .24, 'aluminio'); o = lathe('aro', [(R, 0), (R + .16, 0), (R + .16, H - .3), (R + .42, H - .18), (R + .42, H + .08), (R + .02, H + .08), (R, H - .2), (R, 0)], M, 160, 0); o.location.z = z
    b = lathe('fondo', [(0, .12), (R + .7, .12), (R + .9, .3), (R + .95, .1), (R + .7, -.02), (0, -.02)], M, 160, 0); b.location.z = z
    # cierre lateral
    bpy.ops.mesh.primitive_cube_add(size=1, location=((R + .55) * math.cos(-1.0), (R + .55) * math.sin(-1.0), z + H * .52)); q = bpy.context.object; q.scale = (.5, 1.3, 3.2); q.rotation_euler = (0, 0, -1.0); q.data.materials.append(M); d = q.modifiers.new('b', 'BEVEL'); d.width = .1; d.segments = 3
def base_lisa(K, z=.12, H=1.35, R=9.1): o = sector('base', R, 0, 2 * math.pi, 0, H, K.miga, .13, .08, dmiga, True); o.location.z = z; return o
def set_basico(glow=(0, 17), c=(0, 0, 3), k=1.): world(); fondo(glow=glow); luces(c, k)

# cada escena devuelve (tiempos, pose(t))
def porcion(): 
    """tarta entera; la porción sale en la paleta (gancho 0–1,5 s y «a cortar»)"""
    w = platos.escena_a(); K = Kit(); camera((0, -60, 30), (.9, 0, 4.6), 57, 5.6, (3, -6, 5)); rnd = random.Random(2); am = (platos.A0 + platos.A1) / 2
    C = [(inst(rnd.choice(K.M if i % 3 else K.T), (0, 0, -50), (i, i * 2, i * 3), rnd.uniform(.4, .8)), rnd.uniform(-.5, 1.1), rnd.uniform(2, 8.6), rnd.uniform(-.3, .3)) for i in range(16)]
    def pose(t):       # t<10: gancho; t>=10: «a cortar», desde dentro
        k = .86 + .28 * ease(t / 1.9 + .12) if t < 10 else .95 * ease((t - 9.9) / 1.1) + .05; platos.pose(w, k); bpy.context.view_layer.update()
        for o, t0, r, da in C:
            a = platos.A0 + .03 + math.radians(4); d = t - t0; k0 = .86 + .28 * ease(max(t0, 0) / 1.9 + .12)
            if t >= 10 or d < 0: o.location = (0, 0, -50); continue
            p = Vector((.9 * k0, -3.6 * k0, .5 + 5 * k0)) + Vector((r * math.cos(a), r * math.sin(a) - .1, .3)); z = p.z - 90 * d * d; o.location = (p.x, p.y - .8 * d, max(z, .55 if p.x ** 2 + p.y ** 2 < 125 else .1)); o.rotation_euler = (r + d * 9, t0 + d * 7, 0) if z > .5 else (r, t0, 0)
    return rango(0, 1.6, 15) + rango(10, 11, 15), pose
def _slice(cam, giro0):
    K = Kit(); world(); fondo(); plato(K, 9.6); e = empty('giro'); w = empty('w', (-4.6, 1.0, .46)); w.rotation_euler = (0, 0, math.radians(-14)); platos.trozo_tarta(K, platos.A0, platos.A1, w, 9, 330); w.parent = e
    migas(K, 24, (-7, 7, -7, -3), .5, 3, avoid=lambda x, y: x * x + y * y > 60); luces((0, 0, 4)); camera(*cam); return K, e, w
def aterriza():
    """la porción se posa en el plato y tiembla (es cremosa); luego gira despacio"""
    K, e, w = _slice(((0, -44, 20), (.2, 0, 3.6), 72, 4, (0, -3, 4)), 0)
    def pose(t):
        h = 3.2 * (1 - cl(t / .3)) ** 1.0 if t < .3 else 0; d = max(0, t - .3); q = math.exp(-3.4 * d) * math.sin(d * 21) * (t >= .3); e.rotation_euler = (0, 0, math.radians(8 - 14 * ease(t / 3.4)))
        for o in w.children_recursive: pass
        w.matrix_local = Matrix.Translation((-4.6, 1., .46 + h)) @ Matrix.Rotation(math.radians(-14), 4, 'Z') @ Matrix(((1, 0, .045 * q, 0), (0, 1, .03 * q, 0), (0, 0, 1 - .02 * q, 0), (0, 0, 0, 1)))
    return rango(0, .9, 20) + rango(1.0, 3.5, 8), pose
def cierre():
    K, e, w = _slice(((0, -44, 21), (.2, 0, 2.7), 74, 4, (0, -3, 4)), 0)
    def pose(t): e.rotation_euler = (0, 0, math.radians(-16 + 26 * t / 3.3))
    return rango(0, 3.3, 8), pose
def truco():
    set_basico(c=(0, 0, 7)); K = Kit(); cazo_obj(); L = crema_liquida(); q = Liquido(8.86, L); v = varillas(metal('#E8E9EA', .15, 'alambre')); cam((0, -48, 44), (.9, 0, 5.2), 50, .027, foc=(0, -3, 7)); rnd = random.Random(4)
    B = [(inst(K.C[i % 6], (0, 0, 0)), rnd.uniform(2.2, 7.4), i * 2 * math.pi / 11 + rnd.uniform(-.2, .2), rnd.uniform(1.0, 1.5), rnd.uniform(.0, 1.), rnd.uniform(0, 6)) for i in range(11)]
    def pose(t):
        setk(L, .12 + .88 * ease((t - .5) / 4.2)); wa = -1.2 + t * 4.4; W = (.2 + 3.2 * math.cos(wa), -1.6 + 2.2 * math.sin(wa)); q.set(6.9, t * 1.9, .05, t, W); mano(v, W, wa)
        for o, r, a, s, d, h in B:
            k = 1 - ease((t - 1.6 - d * 1.2) / 2.6); fall = 4.5 * (1 - cl((t + .55 - d * .9) / .35)); aa = a + t * 1.15 * (1.5 - r / 9); o.location = (r * math.cos(aa), r * math.sin(aa), 6.95 + fall + .05 * math.sin(t * 6 + a) - .5 * (1 - k)); o.scale = [s * max(k, .001)] * 3; o.rotation_euler = (h * .1, .2 * math.sin(t * 3 + h), h + t)
    return rango(0, 6.7, 15), pose
def hervir():
    set_basico(c=(0, 0, 7)); K = Kit(); cazo_obj(); L = crema_liquida(); setk(L, 1.); q = Liquido(8.86, L); v = varillas(metal('#E8E9EA', .15, 'alambre')); cam((0, -48, 44), (.9, 0, 5.2), 50, .027, foc=(0, -3, 7)); rnd = random.Random(6)
    bpy.ops.mesh.primitive_uv_sphere_add(segments=28, ring_count=14, radius=1); b0 = smooth(bpy.context.object); bm_ = mat('burbuja', Base_Color='#D9AC68', Roughness=.12, Subsurface_Weight=.4, Subsurface_Scale=.3, Coat_Weight=.7, Coat_Roughness=.05); b0.data.materials.append(bm_); b0.location.z = -60
    B = [(inst(b0.data, (0, 0, -60)), 7.5 * math.sqrt(rnd.random()), rnd.uniform(0, 6.28), rnd.uniform(.35, 1.05), rnd.random(), rnd.uniform(1.3, 2.4)) for _ in range(95)]
    MK = leche_mat(); vs = empty('vs'); g = lathe('taza', [(0, .1), (1.7, .1), (1.85, 0), (2.1, .1), (2.4, .7), (2.62, 2), (2.7, 7.3), (2.62, 7.5), (2.5, 7.4), (2.36, 2), (1.8, .9), (0, .8)], porcelana('#F4F6F5'), 96, 1); g.parent = vs; g2 = lathe('cerco', [(2.68, 6.5), (2.73, 6.5), (2.74, 6.85), (2.69, 6.85), (2.68, 6.5)], mat('azul', Base_Color='#1F5E86', Roughness=.2), 96, 0); g2.parent = vs; li = nivel(MK); ch = chorro(MK)
    def pose(t):
        calor = .35 + .65 * max(1 - ease((t - 1.0) / .6), ease((t - 2.1) / .9)); e = ease((t - 1.45) / .5); wa = -1.9 + max(0, t - 1.45) * 5.; W = (.2 + 3.2 * math.cos(wa), -1.6 + 2.2 * math.sin(wa)) if t > 1.45 else None
        q.set(6.9, t * 1.2, .05 + .12 * calor, t * 1.4, W if e > .6 else None); mano(v, W, wa, 16 * (1 - e)) if W else setattr(v, 'location', (0, 0, -80))
        for o, r, a, s, ph, f in B:
            u = (t * f + ph) % 1; g_ = s * calor * (math.sin(min(u / .8, 1) * math.pi / 2) if u < .86 else 0); o.location = (r * math.cos(a + t * .3), r * math.sin(a + t * .3), 6.9 + g_ * .05); o.scale = (max(g_, .001), max(g_, .001), max(g_ * .7, .001))
        # la leche con la cuajada cae desde el vaso
        on = ease((t - .55) / .35) * (1 - ease((t - 1.55) / .35)); vs.location = (-5.6 - 9 * (1 - on), -2.6, 12.6 + 1.5 * (1 - on)); vs.rotation_euler = (0, math.radians(20 + 62 * on), 0); f0, f1 = cl((t - .82) / .16), cl((t - 1.5) / .16); x0 = -5.6 + 7.5 * math.sin(math.radians(82)) - 2.5 * math.cos(math.radians(82)) + .1
        zt, zb = 11.2 - 4.3 * f1, 11.2 - 4.3 * f0; ch.location = (x0 if zt - zb > .05 else 0, -2.6, zb if zt - zb > .05 else -70); ch.scale = (.42, .42, max(zt - zb, .01)); Mv = Matrix.LocRotScale(vs.location, vs.rotation_euler, None); pon_nivel(li, Mv, 2.34, .62, vs.location.z + 3.3 * math.cos(math.radians(20 + 62 * on)) + .2 - 1.6 * ease((t - .85) / .7))
    return rango(0, 4.4, 15), pose
def maria(m):
    """galleta redonda de borde ondeado, con cerco y puntitos en relieve"""
    V, F = [], []; nr, na = 40, 160; R = 3.3
    def z(r, a): return .52 + .05 * math.exp(-((r - 2.75) / .1) ** 2) + .045 * math.exp(-((r - 2.45) / .06) ** 2) - (.09 * max(0, 1 - ((r - 1.8) ** 2 + (r * (((a / (2 * math.pi / 14) + .5) % 1) - .5) * (2 * math.pi / 14)) ** 2) / .012)) - .05 * max(0, 1 - (r / .3) ** 2) - .3 * max(0, (r - 3.05) / .3) ** 2
    for top in (1, 0):
        for i in range(nr + 1):
            for j in range(na): a = 2 * math.pi * j / na; r = R * i / nr * (1 + .018 * math.cos(24 * a) * (i / nr) ** 6); V.append((r * math.cos(a), r * math.sin(a), z(r, a) if top else .06 * (i == nr)))
        o0 = 0 if top else (nr + 1) * na
        for i in range(nr):
            for j in range(na): f = (o0 + i * na + j, o0 + (i + 1) * na + j, o0 + (i + 1) * na + (j + 1) % na, o0 + i * na + (j + 1) % na); F.append(f if top else f[::-1])
    F += [(nr * na + j, (nr + 1) * na + nr * na + j, (nr + 1) * na + nr * na + (j + 1) % na, nr * na + (j + 1) % na) for j in range(na)]; o = weld(mesh('maria', V, F, m)); return o
def caja(sx, sy, sz, m, bev=.25, nz=.06, name='caja', seed=0, cuts=16):
    bpy.ops.mesh.primitive_cube_add(size=1); o = bpy.context.object; o.name = name; bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.scale(bm, vec=(sx, sy, sz), verts=bm.verts); bmesh.ops.bevel(bm, geom=bm.edges[:], offset=bev, segments=4, profile=.5, affect='EDGES')
    bmesh.ops.triangulate(bm, faces=bm.faces); L = max(sx, sy, sz) / cuts
    for _ in range(6):
        E = [e for e in bm.edges if e.calc_length() > L * 1.4]
        if not E: break
        bmesh.ops.subdivide_edges(bm, edges=E, cuts=1); bmesh.ops.triangulate(bm, faces=bm.faces)
    bm.normal_update()
    for v in bm.verts: v.co += v.normal * (noise.noise(v.co * 1.1 + Vector((seed, 0, 0))) * nz + noise.noise(v.co * 4. + Vector((0, seed, 0))) * nz * .4)
    bm.to_mesh(o.data); bm.free(); o.data.materials.append(m); return smooth(o)
def base():
    """0–5,1 s: galletas y mantequilla; desde 5,2 s: se aplasta la miga en el molde"""
    set_basico(c=(0, 0, 3)); K = Kit(); G = maria(galleta_mat()); G.location.z = -50; Bt = mat('manteq', Base_Color='#F2CF63', Roughness=.38, Subsurface_Weight=.6, Subsurface_Scale=.6, Coat_Weight=.3, Coat_Roughness=.2); cam((0, -50, 27), (.9, 0, 3.4), 53, foc=(0, -3, 3))
    pl = plato(K, 5.6, 0, (5.3, -.5)); b = caja(6.2, 4.2, 3., Bt, .3, .05, 'mant'); lon = [caja(.75, 4.1, 2.9, Bt, .15, .04, 'lonja', i + 3) for i in range(2)]; rnd = random.Random(3)
    P = [(-5.1, -.5, .58 * i, rnd.uniform(-.25, .25), rnd.uniform(-.25, .25)) for i in range(9)] + [(-1.9, -5.9, 0, 0, 0)]; Gs = [inst(G.data, (0, 0, -50), (0, 0, rnd.uniform(0, 6))) for _ in P]; migas(K, 26, (-9, 1, -8, -5), 0, 5, alm=0)
    def pose(t):
        for i, (o, (x, y, z, dx, dy)) in enumerate(zip(Gs, P)):
            t0 = -.9 + i * .3; d = cl((t - t0) / .28); o.location = (x + dx, y + dy, z + 15 * (1 - d * d)) if d > 0 else (0, 0, -50)
        t0 = 2.75; d = cl((t - t0) / .3); b.location = (4.3, -.3, 1.98 + 15 * (1 - d * d)) if d > 0 else (0, 0, -50); s = ease((t - 3.7) / .5)
        for i, l in enumerate(lon): u = ease((t - 3.6 - i * .35) / .45); l.location = (7.8 + i * .85 + .35 * u, -.3, 1.95 - .25 * u) if d >= 1 or True and d > 0 else (0, 0, -50); l.location.z += 15 * (1 - d * d) if d > 0 else 0; l.rotation_euler = (0, math.radians(18 + 16 * i) * u, 0)
    T = [t for t in rango(0, 5.2, 15) if t < 2.3 or 2.7 <= t <= 4.6 or t in (5.2,)]; return T, pose
def aplastar():
    set_basico(c=(0, 0, 3)); K = Kit(); molde(z=0); rnd = random.Random(5); N = mat; q = Liquido(9.1, K.miga, 70, 260); cam((0, -46, 42), (0, 0, 3.4), 49); v = [noise.voronoi(Vector((x * 1.5, y * 1.5, 0)))[0][0] for x, y in zip(q.x, q.y)]; v = np.array(v); n1 = np.array([noise.noise(Vector((x * .5, y * .5, 3))) for x, y in zip(q.x, q.y)])
    vf = np.array([noise.voronoi(Vector((x * 3, y * 3, 1)))[0][0] for x, y in zip(q.x, q.y)]); g = vaso_medida(3.3, 5.6, (0, 0, 0)); g.data.materials[0] = porcelana('#D6E6EE', 'vaso2'); Pz = [(-4.2, -2.4), (2.6, -4.0), (4.6, 2.4), (-1.6, 4.6), (-.2, 0)]
    M = [(inst(rnd.choice(K.M), (0, 0, 0), (rnd.uniform(0, 6), rnd.uniform(0, 6), 0)), 8.6 * math.sqrt(rnd.random()), rnd.uniform(0, 6.28), rnd.uniform(.8, 2.)) for _ in range(150)]
    def pose(t):
        pr = np.zeros_like(q.x); T0 = .42; gz = 9
        for i, (x, y) in enumerate(Pz):
            d = (t + .1 - i * T0) / T0; dn = ease(d / .45); pr = np.maximum(pr, dn * (1 / (1 + np.exp((np.hypot(q.x - x, q.y - y) - 4.1) * 3))))
            if 0 <= d < 1 or (i == len(Pz) - 1 and d >= 1): d = min(d, 1); h = 1.5 * (1 - ease(d / .45)) + 1.3 * ease((d - .55) / .45); nx, ny = Pz[min(i + 1, len(Pz) - 1)]; m = ease((d - .6) / .4) * .5; g.location = (x + (nx - x) * m, y + (ny - y) * m, 1.2 + h)
        co = 1.95 + n1 * .55 + (.45 - v) * .9; co = co * (1 - pr) + (1.32 + (.42 - vf) * .14) * pr; q.set(0, 0, 0, 0, None, co)
        for o, r, a, s in M:
            x, y = r * math.cos(a), r * math.sin(a); j = np.argmin((q.x - x) ** 2 + (q.y - y) ** 2); k = pr[j]; o.location = (x, y, co[j] + .12 * s * (1 - 1.6 * k)); o.scale = [s * (1 - .55 * k)] * 3
    return rango(0, 2.1, 15), pose
def cazo():
    """tableta de turrón que se trocea; la nata y la leche llenan sus vasos (300 y 200 ml: misma base, alturas 3 a 2)"""
    set_basico(c=(0, 0, 4)); K = Kit(); cam((0, -52, 25), (.3, 0, 4.2), 56, foc=(0, -4, 3)); TB = [caja(3.05, 6.6, 2.3, K.tur, .16, .13, 'tab', i * 7, 26) for i in range(4)]
    NA, LE = leche_mat('#FFF3D6', 'nata'), leche_mat('#FBFAF4', 'leche2'); gs = [((-4.1, 4.6, 0), 9.6, NA, 7.8), ((5.0, 4.6, 0), 9.6, LE, 5.2)]; L = []
    for loc, H, m, h in gs: vaso_medida(3.5, H, loc); L.append((lleno(3.33, m, (loc[0], loc[1], .62)), chorro(m), h, loc))
    migas(K, 46, (-8, 9, -9, -3.4), 0, 4, (.25, .8), .8); C = [inst(K.C[i % 6], (0, 0, -40), (0, 0, i), 1.1) for i in range(4)]
    def pose(t):
        for i, o in enumerate(TB):
            u = ease((t - 1.35 - i * .22) / .4); x = (i - 1.5) * 3.02; o.location = (x + (i - 1.5) * .75 * u, -3.6 - .3 * (i % 2) * u, 1.28); o.rotation_euler = (0, 0, math.radians((-7, 5, -4, 9)[i]) * u)
        for i, o in enumerate(C): d = cl((t - 2.6 - i * .16) / .28); o.location = ((-6.6, -2.2, 3.4, 7.2)[i], -9.0 + (i % 2) * .5, .68 + 13 * (1 - d * d)) if d > 0 else (0, 0, -40)
        for (li, ch, h, loc), a, b in zip(L, (4.55, 6.4), (6.2, 8.0)):
            k = cl((t - a - .15) / (b - a - .15)); li.scale.z = max(h * k, .01); li.location.z = .62 if k > 0 else -40; f0, f1 = cl((t - a) / .15), cl((t - b + .1) / .15); top = 22.; bot = .62 + h * k; zt = top - (top - bot) * f1; zb = top - (top - bot) * f0; on = zt - zb > .05
            ch.location = (loc[0], loc[1], zb if on else -60); ch.scale = (.4 + .03 * math.sin(t * 30), .4, max(zt - zb, .01))
    return [t for t in rango(0, 9.2, 15) if t in (0,) or 1.3 <= t <= 3.6 or 4.5 <= t <= 6.35 or 6.35 < t <= 8.2], pose
def sobre_obj():
    e = empty('sobre'); V, F = [], []; nu, nv = 40, 52; W, H = 7.4, 9.6
    for s in (1, -1):
        for i in range(nu + 1):
            for j in range(nv + 1): u, v = i / nu * 2 - 1, j / nv * 2 - 1; b = max(0, 1 - abs(u) ** 4) ** .6 * max(0, 1 - (abs(v) / .86) ** 5 if abs(v) < .86 else 0) ** .6; V.append((u * W / 2, -s * (b * .75 + .02 + .05 * b * noise.noise(Vector((u * 3, v * 3, s)))), v * H / 2))
        o0 = 0 if s == 1 else (nu + 1) * (nv + 1)
        for i in range(nu):
            for j in range(nv): a = o0 + i * (nv + 1) + j; f = (a, a + nv + 1, a + nv + 2, a + 1); F.append(f if s == 1 else f[::-1])
    m = mat('papel', Base_Color='#F7F1E3', Roughness=.35, Coat_Weight=.3); n = NT(m); tc = n.pos(); sx = n.add('ShaderNodeSeparateXYZ'); n.ln(tc, sx.inputs[0]); k = n.mul(n.rng(sx.outputs[2], -.3, -.28), n.rng(sx.outputs[2], 2.8, 2.82, 1, 0)); n.ln(n.mix(k, '#F7F1E3', '#B5472B'), n.b.inputs['Base Color']); o = mesh('papel', V, F, m); o.parent = e
    c = bpy.data.curves.new('t', 'FONT'); c.body = 'CUAJADA'; c.size = 1.45; c.align_x = 'CENTER'; c.align_y = 'CENTER'; c.extrude = .01; c.offset = .035; to = bpy.data.objects.new('t', c); bpy.context.collection.objects.link(to); to.location = (0, -.84, 1.25); to.rotation_euler = (math.pi / 2, 0, 0); c.materials.append(mat('tinta', Base_Color='#FFFFFF', Roughness=.5)); to.parent = e; return e
def cuajada():
    set_basico(c=(0, 0, 5)); K = Kit(); cam((0, -50, 26), (1.2, 0, 7.6), 52, foc=(0, -2, 6)); LE = leche_mat('#FBFAF4', 'leche2'); vaso_medida(4.4, 9.4, (0, 0, 0)); h = 4.6; q = Liquido(4.24, LE, 24, 90); li = lathe('lleno', [(0, .62), (3.9, .62), (4.24, .7), (4.24, .6 + h), (4.1, .55 + h), (0, .55 + h)], LE, 96, 0)
    s = sobre_obj(); s.scale = (.78,) * 3; pm = mat('polvo', Base_Color='#FFF8E6', Roughness=.8); bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=1); g0 = bpy.context.object; g0.data.materials.append(pm); g0.location.z = -60; rnd = random.Random(8); PZ = [(inst(g0.data, (0, 0, -60)), rnd.random(), rnd.gauss(0, 1), rnd.gauss(0, 1), rnd.uniform(.05, .13)) for _ in range(420)]
    mo = lathe('monton', [(0, 1), (.35, .92), (.8, .3), (1, 0)], pm, 48, 1); cu = empty('cu'); M = metal('#E4E5E8', .15, 'cuch'); lathe('m', [(0, 0), (.24, 0), (.26, 3), (.2, 6), (.28, 9), (.36, 10.8), (.3, 11.6), (0, 11.8)], M, 24, 1).parent = cu
    def pose(t):
        z = .62 + h; giro = ease((t - 3.) / .4); wa = max(0, t - 2.7) * 7; W = (1.7 * math.cos(wa), 1.7 * math.sin(wa)); q.set(z, wa * .5, .02 + .05 * giro, t, None, -.18 * giro * np.exp(-(q.rr / 1.6) ** 2))
        on = ease((t - 1.0) / .7) * (1 - ease((t - 2.75) / .4)); out = ease((t - 2.8) / .5); s.location = (5.2 - 1.4 * on + 18 * out, -1.2, 10.2 + 1.9 * on); s.rotation_euler = (0, math.radians(-14 - 104 * on), math.radians(8 * (1 - on))); 
        kf = lambda a: cl((t - a) / .3); f0 = kf(1.55); f1 = kf(2.7)
        for o, u, gx, gy, r in PZ:
            uu = (u + t * 2.6) % 1; ok = f1 < 1 and uu < f0 and uu >= f1; o.location = (.1 + gx * (.12 + .28 * uu), -1.0 * (1 - uu) + gy * (.12 + .28 * uu), 11.2 - (11.2 - z) * uu ** 1.5) if ok else (0, 0, -60); o.scale = (r, r, r)
        mk = ease((t - 1.8) / .9) * (1 - ease((t - 3.) / .8)); mo.location = (.1, 0, z - .1 if mk > .01 else -50); mo.scale = (2.3 * mk + .01, 2.3 * mk + .01, 1.1 * mk + .01)
        c = ease((t - 2.75) / .4); cu.location = (W[0] + 22 * (1 - c), W[1] - 1, z - 3. + 5 * (1 - c)) if c > 0 else (0, 0, -80); cu.rotation_euler = (math.radians(-10) * math.sin(wa), math.radians(17), 0)
    return rango(0, 5.1, 15), pose
def molde_v():
    set_basico(c=(0, 0, 4)); K = Kit(); molde(z=0); base_lisa(K); L = crema_liquida('l2', '#CFA768', '#C49A58'); setk(L, .5); q = Liquido(9.1, L, 60, 200); ch = chorro(L); pc = empty('pc'); Mc = mat('acero2', Base_Color='#D3D5D8', Metallic=.72, Roughness=.27); lathe('cz', [(0, 0), (5, 0), (5.4, .1), (5.6, .5), (5.6, 6.8), (5.85, 7), (5.8, 7.1), (5.45, 6.9), (5.4, .8), (5, .35), (0, .35)], Mc, 128, 1).parent = pc; li = nivel(L)
    pc.scale = (.68,) * 3; pc.rotation_euler = (0, math.radians(-97), 0); pc.location = (7.6, 0, 12.2); Mv = Matrix.LocRotScale(pc.location, pc.rotation_euler, pc.scale); lab = Mv @ Vector((-5.6, 0, 7.05)); cam((0, -48, 38), (.6, 0, 5.4), 47, foc=(0, 0, 4))
    def pose(t):
        z = 1.2 + 3.9 * cl((t + .55) / 2.7); x, y = lab.x - .25, .25 * math.sin(t * 9); pon_nivel(li, Mv, 5.38, .36, lab.z + .5 - .3 * cl(t / 2.3)); d = np.hypot(q.x - x, q.y - y); q.set(z, t * .8, .02, t, None, .22 * np.exp(-(d / 1.1) ** 2) + .07 * np.sin(d * 3.2 - t * 16) * np.exp(-d / 3)); ch.location = (x, y, z); ch.scale = (.5, .62, lab.z + .1 - z)
    return rango(0, 2.3, 15), pose
def nevera():
    world('#CFE2EE', .5); K = Kit(); W = mat('blanco', Base_Color='#E4EEF3', Roughness=.35); G = mat('balda', Base_Color='#BFE0EA', Roughness=.1, Alpha=.75)
    def cj(l, s, m): bpy.ops.mesh.primitive_cube_add(size=1, location=l); o = bpy.context.object; o.scale = s; o.data.materials.append(m); return o
    cj((0, 14, 8), (60, .5, 80), W); cj((-19, 0, 8), (1, 30, 80), W); cj((19, 0, 8), (1, 30, 80), W); cj((0, 0, -.35), (38, 28, .6), G); cj((0, -14, -.35), (38, .5, 1.0), metal('#F4F7F9', .3, 'canto')); cj((0, 0, 21), (38, 28, .6), G); cj((0, -14, 21), (38, .5, 1.), metal('#F4F7F9', .3, 'canto2')); cj((0, 0, -21), (38, 28, .6), G)
    molde(z=0); q = Liquido(9.1, K.crema, 60, 200); q.set(5.2, 0, .015, 1); area((0, -10, 19), (0, 2, 0), 16, 4200, '#FFF6E4'); area((0, 6, 50), (0, 0, 20), 16, 4000, '#F3FBFF'); area((-8, -40, 24), (0, 0, 4), 14, 9000, '#FFF1DA'); cam((0, -58, 30), (0, 0, 4.2), 55, f=11)
    m1 = mat('tarro', Base_Color='#B4472C', Roughness=.3); 
    for x, h, c in ((-13.5, 9, '#C9A24A'), (13.8, 7, '#5E8C5A')): o = lathe('tarro', [(0, 0), (2.6, 0), (2.8, .4), (2.8, h - 1), (2.2, h), (2.2, h + 1.2), (0, h + 1.2)], mat('t' + str(x), Base_Color=c, Roughness=.25, Coat_Weight=.5), 64, 1); o.location = (x, 8, 0)
    return [0.], lambda t: None
def lluvia():
    """cae almendra picada sobre la tarta entera"""
    K = Kit(); world(); fondo(); plato(K, 11.6); e = empty('t', (0, 0, .46)); trozo_tarta(K, 0, 2 * math.pi, e, 5, top=False); O = cobertura(K, 0, 2 * math.pi, H1, e, 5); luces((0, 0, 4)); camera((0, -60, 30), (.9, 0, 4.6), 57, 5.6, (0, -4, 6)); rnd = random.Random(1); D = [(o, o.location.copy(), o.rotation_euler.copy(), rnd.uniform(-.75, 1.25), o.scale.copy()) for o in O]
    def pose(t):
        for o, l, r, t0, s0 in D:
            u = cl((t - t0) / .3); o.location = (l.x, l.y, l.z + 4.6 * (1 - u * u)) if u > 0 else (0, 0, -60); o.scale = s0 * max(.001, cl(u * 5)); o.rotation_euler = (r.x + 6 * (1 - u), r.y + 5 * (1 - u), r.z)
    return rango(0, 1.75, 15), pose
def lista():
    """la porción sola, con fondo transparente, para la lista"""
    K, e, w = _slice(((0, -44, 20), (0, 0, 2.6), 49, 11, (0, -3, 4)), 0); bpy.data.objects['mesa'].hide_render = True; bpy.context.scene.render.film_transparent = True; return [0.], lambda t: None

if __name__ == '__main__':
    n, out, pct, spp = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]); os.makedirs(out, exist_ok=True); reset(pct=pct, spp=spp); T, pose = globals()[n]()
    if '--at' in sys.argv: T = [float(x) for x in sys.argv[sys.argv.index('--at') + 1].split(',')]
    for t in T:
        f = f'{out}/{n}_{int(round(t * 1000)):05d}.png'
        if os.path.exists(f): continue
        t0 = time.time(); pose(t); render(f); print('RENDER', n, t, round(time.time() - t0, 1), 's', flush=True)
