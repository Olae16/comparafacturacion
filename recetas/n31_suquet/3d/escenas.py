# n31 · todas las escenas 3D.  uso: escenas.py <escena> <carpeta> <pct> <spp> [t1,t2,…]   (sin tiempos: toda la secuencia; se puede reanudar)
from platos import *
ez = lambda x: (lambda t: t * t * (3 - 2 * t))(min(1, max(0, x)))
seg = lambda t, a, d: ez((t - a) / d)
mixv = lambda a, b, k: tuple(p + (q - p) * k for p, q in zip(a, b))
CAM = ((0, -47, 37), (0, 0, 6.0), 39)          # encuadre común de la cazuela
rng = lambda T, f: [i / f for i in range(int(round(T * f)) + 1)]
def mats(): return dict(P=patata_mat(), F=pez_mat(), C=caldo_mat(), V=simple('perejil', '#3E9A1E', .45, .3, .3), A=simple('almendra', '#D9A25C', .5, .3, .1))
def caer(o, x, y, z, t, t0, d=.42, H=12):
    k = min(1, max(0, (t - t0) / d)); b = .35 * math.exp(-(t - t0 - d) * 9) * abs(math.sin((t - t0 - d) * 14)) if k >= 1 else 0
    o.location = (x, y, z + H * (1 - k * k) + b) if t > t0 else (x, y, -60)

def gotas(m, n=3):
    out = []
    for i in range(n): bpy.ops.mesh.primitive_uv_sphere_add(segments=20, ring_count=14, radius=1); o = bpy.context.object; smooth(o); o.data.materials.append(m); out.append(o)
    return out
def heroe(tipo):
    D = plato('a'); luces(); cal, S, ab, e = D['cal'], D['S'], D['ab'], D['e']; p0 = S.location.copy(); r0 = S.rotation_euler.copy(); G = gotas(mat('gota', Base_Color=hexc('#EE9A2A'), Roughness=.12, Coat_Weight=1.0, Emission_Color=hexc('#E8851C'), Emission_Strength=.45), 3); c = camera(*CAM[:2], CAM[2], 8, None)
    def f(t):
        k = t / 3.2; cal.anim(t); S.location = p0 + Vector((0, 0, -.5 + 1.1 * ez(min(1, t / 2.2)) + .1 * math.sin(t * 2))); S.rotation_euler = (r0.x, r0.y + .05 * math.sin(t * 1.7), r0.z)
        if tipo == 'cierre': S.location = p0 + Vector((0, 0, .15 + .22 * math.sin(t * 1.5))); ab(.95 + .3 * ez(t / 3)); q = .62 * (1 - ez(t / 3.6)); aim(c, mixv((0, -47, 37), (-.4, -37, 29.5), q), mixv((0, 0, 6.0), (0, -.6, 7.0), q)); tipo2 = 'c'
        else: tipo2 = tipo
        if tipo2 != 'c': ab(.85 + .4 * ez(min(1, t / 2.0))) if tipo == 'heroe' else ab(.45 + .85 * ez(min(1, t / 2.2)))
        for i, g in enumerate(G):
            u = ((t * 1.15 + i * .37) % 1.0); z0 = S.location.z - 1.7; z = z0 - .2 - 26 * max(0, u - .35) ** 2; s = .2 * min(1, u / .3) if z > 4.2 else .01; g.location = (S.location.x - .15 + .2 * i, S.location.y - 2.0 + .9 * i, z); g.scale = (s, s, s * (1.35 if u > .35 else 1.1))
        if tipo2 == 'c': return
        if tipo == 'heroe': q = ez(t / 3.2); aim(c, mixv((0, -47, 37), (-.4, -37, 29.5), q), mixv((0, 0, 6.0), (0, -.6, 7.0), q))
        else: q = t / 2.8; aim(c, mixv((-7, -34, 25.5), (5, -33, 25.5), q), (-1.7, -4.6, 11.6)); c.data.lens = 66
    return f
def s_heroe(): return heroe('heroe'), rng(3.2, 10)
def s_cierre(): return heroe('cierre'), rng(5.8, 8)
def s_detalle(): return heroe('detalle'), rng(2.8, 10)

def palo(m, L=10.5):
    """cuchara de palo, vertical: la pala abajo en el origen"""
    e = empty(); prof = [(0, 0), (.45, .02), (.5, .3), (.46, 3), (.42, L), (.3, L + .3), (0, L + .35)]; a = lathe('palo', prof, m, 32, 0); a.location = (0, 0, 2.6); a.parent = e
    bpy.ops.mesh.primitive_uv_sphere_add(segments=40, ring_count=24, radius=1); b = bpy.context.object; b.name = 'pala'; smooth(b); b.scale = (1.7, .42, 2.4); b.location = (0, 0, 1.4); b.data.materials.append(m); b.parent = e; return e
def rotura(tipo):
    """así no: el pescado cocido con la patata se rompe en migas al dar vueltas"""
    M = mats(); cazuela(); ps = patatas(M['P'], PATS[:12]); rnd = random.Random(7); T = []; base = []
    for i, (x, y, r) in enumerate([(-3.4, -1.6, .4), (3.6, -3.6, -.6), (3.2, 2.6, 1.2), (-3.0, -6.2, .1)]):
        e, ab = abierto(M['F'], 40 + i, w=1.95, h=1.4, L=4.2, zcal=-.1, n=4); e.location = (x, y, ZC + .35); e.rotation_euler = (0, 0, r); ab(0); T.append((e, ab, [(o, Vector((rnd.uniform(-1, 1), rnd.uniform(-1, 1), 0)) * 2.4, rnd.uniform(-1.5, 1.5)) for o in e.children]))
    cal = Caldo(ps, M['C'], boil=.13); cal.anim(0); ojos(cal, 40); perejil_picado(70, M['V'], cal.surf)
    CR = []; proto = [hojita(M['F'], .62, .42, .3, 90 + i) for i in range(5)]
    for o in proto: o.location = (0, 0, -60)
    for i in range(150):
        e = T[i % 4][0]; o = bpy.data.objects.new('miga', proto[i % 5].data); bpy.context.collection.objects.link(o); a = rnd.uniform(0, TAU); r = abs(rnd.gauss(0, 2.9)); x, y = e.location.x + r * math.cos(a), e.location.y + r * math.sin(a); q = math.hypot(x, y)
        if q > 10: x, y = x * 9.6 / q, y * 9.6 / q
        o.rotation_euler = (1.57 + rnd.uniform(-.5, .5), rnd.uniform(-.4, .4), rnd.uniform(0, 6)); CR.append((o, x, y, e.location.x, e.location.y, rnd.uniform(.35, 1.0), rnd.uniform(0, .6)))
    w = palo(madera_mat()); luces(); c = camera(*CAM[:2], CAM[2], 8, None)
    def f(t):
        k = seg(t, 2.9, 2.2) if tipo == 'error' else .10 + .9 * seg(t, .25, 1.9); cal.anim(t); a = -.6 + t * 1.5; R = 5.0
        if tipo == 'error': w.location = (R * math.cos(a), R * .8 * math.sin(a) + .6, 1.7); w.rotation_euler = (.42 * math.sin(a) - .28, .46 * math.cos(a) + .12, a + 1.57)
        else: w.location = (0, 0, -80)
        for e, ab, L in T:
            ab(min(1, k * 1.6))
            for o, d, r in L: o.location = o.location + d * k; o.location.z -= .75 * k; s = 1 - .42 * k; o.scale = (s, s * .9, s * .72); o.rotation_euler.z += r * k; o.rotation_euler.x += .8 * k * r
        for o, x, y, x0, y0, s, dl in CR:
            q = ez((k - dl * .7) / .45); X, Y = x0 + (x - x0) * q, y0 + (y - y0) * q; o.location = (X, Y, cal.z + cal.h(X, Y, t) + .1); s2 = max(.001, s * q); o.scale = (s2, s2, s2)
        if tipo != 'error': q = t / 2.6; aim(c, mixv((-3, -36, 31), (1, -33, 28), q), (-1.2, -3.4, 4.6)); c.data.lens = 68
    return f
def s_error(): return rotura('error'), rng(6.1, 8)
def s_giro(): return rotura('giro'), rng(2.6, 10)

def s_barco():
    """barca de vela latina en el mar"""
    fo = fondo(); fo.location = (0, 95, -6)
    mar = mat('mar', Base_Color=hexc('#0F86A8'), Roughness=.12, Coat_Weight=.6, Coat_Roughness=.05); n = NT(mar); tc = n.add('ShaderNodeTexCoord'); bump(n, nse(n, tc, .9, 6), .5, .25)
    N = 150; V = [((i / N - .5) * 130, (j / N) ** 1.4 * 118 - 28, 0) for j in range(N + 1) for i in range(N + 1)]; F = [(j * (N + 1) + i, j * (N + 1) + i + 1, (j + 1) * (N + 1) + i + 1, (j + 1) * (N + 1) + i) for j in range(N) for i in range(N)]; W = mesh('agua', V, F, mar)
    hz = lambda x, y, t: .75 * noise.noise(Vector((x * .11, y * .11 + t * .35, t * .3))) * 2 + .28 * math.sin(x * .42 + y * .25 + t * 1.8) + .22 * noise.noise(Vector((x * .5, y * .5, t * .8)))
    b = empty(); V = []; F = []; K = 40; J = 16; L = 11
    for s in (1, .9):
        for i in range(K + 1):
            u = -1 + 2 * i / K; ww = 3.0 * (1 - abs(u) ** 2.6) ** .75 * s; top = 2.5 + 1.5 * abs(u) ** 2.4; bot = -.9 + 2.2 * abs(u) ** 4 + (1 - s) * 5
            for j in range(J + 1): a = -math.pi / 2 + math.pi * j / J; V.append((u * L * (.97 if s < 1 else 1), ww * math.copysign(abs(math.sin(a)) ** .6, math.sin(a)), top - (top - bot) * abs(math.cos(a)) ** .7))
    O = (K + 1) * (J + 1)
    for i in range(K):
        for j in range(J): q = (i * (J + 1) + j, (i + 1) * (J + 1) + j, (i + 1) * (J + 1) + j + 1, i * (J + 1) + j + 1); F += [q, tuple(O + z for z in q[::-1])]
        for j in (0, J): F.append((i * (J + 1) + j, (i + 1) * (J + 1) + j, O + (i + 1) * (J + 1) + j, O + i * (J + 1) + j))
    bl = simple('casco', '#F6F1E4', .3, 0, .6); n2 = NT(bl); tc = n2.add('ShaderNodeTexCoord'); sx = n2.add('ShaderNodeSeparateXYZ'); n2.ln(tc.outputs['Object'], sx.inputs[0]); mr = n2.add('ShaderNodeMapRange'); mr.inputs[1].default_value = -1; mr.inputs[2].default_value = 4; n2.ln(sx.outputs[2], mr.inputs[0])
    r = ramp(n2, mr.outputs[0], [(.0, '#B5361F'), (.27, '#B5361F'), (.275, '#F6F1E4'), (.52, '#F6F1E4'), (.525, '#1E6FB0'), (.66, '#1E6FB0'), (.665, '#F6F1E4'), (1, '#F6F1E4')]); n2.ln(r, n2.b.inputs['Base Color'])
    h = mesh('casco', V, F, bl); h.parent = b; mw = madera_mat(('#8A5427', '#B97C40'), (8, 8, 1))
    def vara(p, q, r):
        p, q = Vector(p), Vector(q); o = lathe('vara', [(0, 0), (r, 0), (r * .8, (q - p).length), (0, (q - p).length)], mw, 16, 0); o.location = p; o.rotation_euler = (q - p).to_track_quat('Z', 'Y').to_euler(); o.parent = b
    vara((.8, 0, 0), (.4, 0, 15), .26); vara((-9.5, -.4, 5.5), (8.5, -.4, 20.5), .2)
    for x in (-6, -2, 3.5): bpy.ops.mesh.primitive_cube_add(size=1, location=(x, 0, 2.2)); o = bpy.context.object; o.scale = (1.2, 4.8, .2); o.data.materials.append(mw); o.parent = b
    vela = simple('vela', '#FFF3DA', .8, .5); vela.use_backface_culling = False; V = []; F = []; n_ = 30
    A_, B_, C_ = Vector((-9.4, -.5, 5.6)), Vector((8.4, -.5, 20.4)), Vector((9.2, -.5, 3.8))
    for i in range(n_ + 1):
        for j in range(n_ + 1): u, v = i / n_, j / n_; p = A_.lerp(B_, u).lerp(A_.lerp(C_, u), v); p.y -= 2.4 * math.sin(math.pi * v) * math.sin(math.pi * min(1, u * .9)) ; V.append(p)
    for i in range(n_):
        for j in range(n_): F.append((i * (n_ + 1) + j, (i + 1) * (n_ + 1) + j, (i + 1) * (n_ + 1) + j + 1, i * (n_ + 1) + j + 1))
    o = mesh('vela', V, F, vela); o.parent = b
    s = bpy.data.lights.new('sol', 'SUN'); s.energy = 6; s.color = hexc('#FFE3B4'); s.angle = .03; so = bpy.data.objects.new('sol', s); bpy.context.collection.objects.link(so); so.rotation_euler = (.85, .45, 0)
    camera((0, -50, 15), (0, 0, 12.0), 38); bpy.context.scene.world.node_tree.nodes['Background'].inputs[0].default_value = (*hexc('#9FD0E0'), 1); bpy.context.scene.view_settings.exposure = .45
    b.scale = (.98,) * 3
    def f(t):
        for v in W.data.vertices: v.co.z = hz(v.co.x, v.co.y, t)
        W.data.update(); z = sum(hz(x, 0, t) for x in (-7, 0, 7)) / 3; b.location = (-1.6 + 1.1 * t, 0, z + .2); b.rotation_euler = (.05 * math.sin(t * 1.6), -.045 * math.sin(t * 1.9 + .5), .30)
    return f, rng(3.6, 10)

def tabla(w=26, d=17, m=None):
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, .7)); o = bpy.context.object; o.name = 'tabla'; o.scale = (w, d, 1.4); bpy.ops.object.transform_apply(location=False, scale=True); b = o.modifiers.new('b', 'BEVEL'); b.width = .6; b.segments = 5; smooth(o); o.data.materials.append(m or madera_mat(('#9A5F2C', '#D49A58'))); return o
CT = ((0, -47, 37), (0, 0, 3.2), 41)
def s_rape():
    M = mats(); tabla(); R = pez_mat(True); L = []; hue = simple('espina', '#FFF6E6', .5, .1); piel = simple('telilla', '#D9A9A0', .3, .5, .6)
    for i, (x, y, r) in enumerate([(-7.4, 3.7, .3), (0, 4.4, -.2), (7.4, 3.6, .2), (-7.2, -3.7, -.25), (.2, -3.1, .15), (7.5, -3.9, -.1)]):
        o = pieza(R, w=3.35, h=2.9, L=3.9, seed=60 + i, y0=-1.2, y1=1.2, lam=1.5, rel=.05, zcal=-9)
        for q in o.data.attributes['mancha'].data: q.value = min(1, q.value * 1.6); e = empty(); o.parent = e; o.rotation_euler = (1.42, 0, r * 2)
        bpy.ops.mesh.primitive_uv_sphere_add(segments=24, ring_count=12, radius=1); b = bpy.context.object; smooth(b); b.scale = (.66, .58, .22); b.location = (.1, -.1, 1.36); b.data.materials.append(hue); b.parent = e; L.append((e, x, y, r))
    luces(); camera(CT[0], CT[1], CT[2], 8, None)
    def f(t):
        for i, (e, x, y, r) in enumerate(L): caer(e, x, y, 3.0, t, .45 + i * .42); e.rotation_euler = (.10 * math.sin(i * 2), .10 * math.cos(i * 3), r)
    return f, rng(3.4, 12) + [4.8]

def tomate(m, s=1.0):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=64, ring_count=40, radius=1); o = bpy.context.object; o.name = 'tomate'; smooth(o)
    for v in o.data.vertices: a = math.atan2(v.co.y, v.co.x); k = 1 + .05 * math.cos(5 * a) * (1 - abs(v.co.z)) + .02 * math.cos(3 * a + 1); d = -.13 * math.exp(-(1 - v.co.z) * 14) if v.co.z > 0 else 0; v.co = Vector((v.co.x * k, v.co.y * k, v.co.z * .82 + d)) * 2.9 * s
    o.data.materials.append(m[0]); e = empty(); o.parent = e
    for i in range(6): h = mesh('sepalo', [(0, 0, 0), (.3, .5, .12), (0, 1.9, .3), (-.3, .5, .12)], [(0, 1, 2, 3)], m[1]); h.location = (0, 0, 2.12 * s); h.rotation_euler = (.12, 0, i * 1.05 + .2); h.parent = e
    lathe('rabito', [(0, 0), (.2, 0), (.16, .9), (.24, 1.0), (0, 1.02)], m[1], 12, 0).parent = e; bpy.context.view_layer.update(); [setattr(q, 'location', (0, 0, 1.95 * s)) for q in e.children if q.name.startswith('rabito')]; return e
def ajo(m):
    """diente de ajo pelado"""
    bpy.ops.mesh.primitive_uv_sphere_add(segments=40, ring_count=28, radius=1); o = bpy.context.object; o.name = 'ajo'; smooth(o)
    for v in o.data.vertices: z = v.co.z; k = (1 - z) / 2; r = .35 + .75 * k ** .55 if z > -.6 else 1.1; v.co = Vector((v.co.x * r * .78 + .3 * z * z, v.co.y * r * .68, z * 1.55))
    o.data.materials.append(m); return o
def cebolla():
    m = mat('cebolla', Roughness=.28, Subsurface_Weight=.3, Subsurface_Scale=.4, Coat_Weight=.5, Coat_Roughness=.15); n = NT(m); tc = n.add('ShaderNodeTexCoord'); sx = n.add('ShaderNodeSeparateXYZ'); n.ln(tc.outputs['Object'], sx.inputs[0]); at = n.add('ShaderNodeMath', operation='ARCTAN2'); n.ln(sx.outputs[1], at.inputs[0]); n.ln(sx.outputs[0], at.inputs[1])
    cb = n.add('ShaderNodeCombineXYZ'); n.ln(at.outputs[0], cb.inputs[0]); mu = n.add('ShaderNodeMath', operation='MULTIPLY'); mu.inputs[1].default_value = .06; n.ln(sx.outputs[2], mu.inputs[0]); n.ln(mu.outputs[0], cb.inputs[1]); f = nse(n, tc, 6, 5, .6, cb.outputs[0]); n.ln(ramp(n, f, [(.3, '#A85A16'), (.5, '#D98A34'), (.72, '#EFB766')]), n.b.inputs['Base Color']); bump(n, f, .15, .05)
    return lathe('cebolla', [(0, -3.0), (.7, -3.0), (2.2, -2.5), (3.5, -1.0), (3.8, .4), (3.2, 1.9), (1.7, 2.9), (.7, 3.7), (.45, 4.7), (.55, 5.3), (0, 5.2)], m, 96, 1)
def s_sofa():
    tabla(); mt = (simple('tomate', '#D3200F', .22, .25, .8), simple('verde', '#4E8B22', .5, .2)); O = cebolla(); aj = [ajo(simple('ajo', '#FBEFD2', .35, .5, .4)) for _ in range(2)]; T = [tomate(mt), tomate(mt, .94)]; luces(); camera(CT[0], CT[1], CT[2], 8, None)
    def f(t):
        caer(O, -7.2, 1.2, 4.3, t, .75); O.rotation_euler = (.12, .1, .4)
        for i, a in enumerate(aj): caer(a, -.6 + 1.9 * i, -4.0 - .8 * i, 2.15, t, 2.3 + .22 * i); a.rotation_euler = (1.35, .3, .5 + 1.7 * i)
        for i, a in enumerate(T): caer(a, 3.3 + 5.0 * i, 3.4 - 4.2 * i, 3.55, t, 3.3 + .25 * i); a.rotation_euler = (.30, .12 - .25 * i, i)
    return f, rng(4.6, 12)
def pasta_mat(): 
    m = caldo_mat(('#A62A08', '#CC430F', '#E26A22'), 'sofrito'); n = NT(m); return m
def trocitos(cal, n, cols, seed=4, s=(.16, .34), rad=10):
    rnd = random.Random(seed); P = [rock(1, 70 + i, simple('trozo%d' % i, c, .35, .4, .5), .6, 'trozo') for i, c in enumerate(cols)]; out = []
    for p in P: p.location = (0, 0, -60)
    for i in range(n):
        a = rnd.uniform(0, TAU); r = rad * math.sqrt(rnd.random()); o = bpy.data.objects.new('trozo', P[i % len(P)].data); bpy.context.collection.objects.link(o); [o.modifiers.new(q.name, q.type) for q in ()]; k = rnd.uniform(*s); o.scale = (k, k * rnd.uniform(.7, 1.3), k); o.location = (r * math.cos(a), r * math.sin(a), 0); o.rotation_euler = (rnd.uniform(-.4, .4), rnd.uniform(-.4, .4), rnd.uniform(0, 6)); cal.flotar(o, .05); out.append(o)
    return out
def s_sofb():
    cazuela(); cal = Caldo([], pasta_mat(), z=1.9, amp=.28, boil=.16); trocitos(cal, 260, ['#F2C27A', '#E0521C', '#F6D9A0', '#C93A12'], rad=9.4, s=(.18, .42)); w = palo(madera_mat()); luces(); camera(CAM[0], CAM[1], CAM[2], 8, None)
    def f(t):
        a = 2.4 + t * 2.0; x, y = 5 * math.cos(a), 4 * math.sin(a); cal.anim(t); w.location = (x, y, 1.0); w.rotation_euler = (.40 * math.sin(a) - .28, .42 * math.cos(a) + .14, a + 1.57)
    return f, rng(3.2, 10)

def patpel(m, seed=0, corte=None, s=1.0):
    """patata pelada entera; corte=±1: solo esa mitad, con la cara rota, áspera"""
    off = Vector((seed * 2.3, seed, 1)); A, B = 120, 80; V = []; F = []
    for i in range(B + 1):
        ph = -math.pi / 2 + math.pi * i / B
        for j in range(A):
            th = TAU * j / A; d = Vector((math.sin(ph), math.cos(ph) * math.cos(th), math.cos(ph) * math.sin(th))); r = 1 + .16 * noise.noise(d * 1.1 + off) + .035 * noise.noise(d * 3.4 + off); fac = .018 * abs(noise.noise(d * 5 + off * 2)); p = Vector((d.x * 4.3, d.y * 2.9, d.z * 2.6)) * (r - fac) * s
            if corte:
                L = .35 * math.sin(p.y * .8 + 1) * .6 + .25 * noise.noise(Vector((p.y * .5, p.z * .5, 2)) + off)
                if (p.x - L) * corte < 0: p.x = L + corte * -(.22 * noise.noise(Vector((p.y * 1.3, p.z * 1.3, 0)) + off) + .13 * noise.noise(Vector((p.y * 4, p.z * 4, 0)) + off))
            V.append(p)
    for i in range(B):
        for j in range(A): k = (j + 1) % A; F.append((i * A + j, i * A + k, (i + 1) * A + k, (i + 1) * A + j))
    o = mesh('patpel', V, F, m); bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(o.data); bm.free(); smooth(o); return o
def cuchillo():
    e = empty(); m = mat('hoja', Base_Color=(.8, .81, .82), Metallic=1, Roughness=.2); P = [(0, 0), (0, 2.3), (7, 2.3), (9.6, 1.5), (11.2, .15), (9, 0)]
    V = [(x, s * .09 * (z / 2.3), z) for s in (1, -1) for x, z in P]; n = len(P); F = [tuple(range(n)), tuple(range(2 * n - 1, n - 1, -1))] + [(i, n + i, n + (i + 1) % n, (i + 1) % n) for i in range(n)]
    o = mesh('hojac', V, F, m); [setattr(p, 'use_smooth', False) for p in o.data.polygons]; o.parent = e
    bpy.ops.mesh.primitive_cube_add(size=1, location=(-4.2, 0, 1.35)); k = bpy.context.object; k.name = 'mangoc'; k.scale = (8.6, 1.1, 1.9); b = k.modifiers.new('b', 'BEVEL'); b.width = .3; b.segments = 4; bpy.ops.object.transform_apply(location=False, scale=True); k.data.materials.append(simple('mangoc', '#3A2418', .4, 0, .4)); k.parent = e; return e
def s_pata():
    m = patata_mat(True); tabla(); T = [patpel(m, 1 + i, s=.86) for i in range(3)]
    for o, (x, y, r) in zip(T, [(-7.6, 4.6, .5), (.3, 5.4, -.2), (8.0, 4.4, .3)]): o.location = (x, y, 3.6); o.rotation_euler = (0, 0, r)
    H = [patpel(m, 9, s, 1.12) for s in (-1, 1)]; K = cuchillo(); luces(); camera(CT[0], CT[1], CT[2], 8, None)
    def f(t):
        q = seg(t, 3.55, .35); u = seg(t, 3.7, .7)
        for h, s in zip(H, (-1, 1)): h.location = (-.4 + s * (-.20 + .22 * q + 2.5 * u), -3.4 - .2 * u, 4.2 - .2 * u); h.rotation_euler = (0, 0, s * (-.05 * q - .75 * u) )
        d = seg(t, 2.3, .55); up = seg(t, 4.0, .5); K.location = (-.4 + .2, -3.4 - 7.5 + 1.2, 12.5 - 6.9 * d + 9 * up + (0 if d else .3 * math.sin(t * 3))); K.rotation_euler = (0, .0, 1.57); K.scale = (1,) * 3 if 1.7 < t < 4.35 else (.001,) * 3; K.rotation_euler = (.28 * math.sin(math.pi * q) , -.12, 1.57)
    return f, rng(4.4, 10)
def s_patb():
    M = mats(); cazuela(); cal = Caldo([], pasta_mat(), z=1.9, amp=.24, boil=.12); trocitos(cal, 200, ['#F2C27A', '#E0521C', '#F6D9A0'], rad=9.4, s=(.18, .4)); R = patata_mat(True); L = []; rnd = random.Random(3)
    for i, (x, y, r, s) in enumerate(PATS + [(-2.2, -2.2, 2.1, 21), (3.4, 2.0, 2.0, 22), (-5.0, 1.0 - 1.6, 1.8, 23)]): o = rock(r * 1.05, s, R); L.append((o, x * .92, y * .92, s, i))
    luces(); camera(CAM[0], CAM[1], CAM[2], 8, None)
    def f(t):
        cal.anim(t)
        for o, x, y, s, i in L: caer(o, x, y, 3.0, t, .02 + i * .105, .4, 11); o.rotation_euler = (s + max(0, .6 - (t - i * .1)) * 2, s * 2.1, s * .7)
    return f, rng(3.1, 12)

def s_cocer():
    M = mats(); cazuela(); ps = patatas(M['P'], PATS + [(-2.2, -2.2, 2.1, 21), (3.4, 2.0, 2.0, 22), (-5.0, -.6, 1.8, 23)], dz=-.35); C = caldo_mat(('#B04A06', '#D06E0C', '#E69426')); cal = Caldo(ps, C, amp=.09, boil=.17); cal.anim(0); per = trocitos(cal, 90, ['#F2C27A', '#D9481A', '#F6D9A0'], rad=10)
    J = empty(); g = mat('esmalte', Base_Color=hexc('#F4F1E8'), Roughness=.2, Coat_Weight=.8, Coat_Roughness=.06); az = simple('filo', '#1D5FA0', .25, 0, .7)
    b = lathe('jarra', [(0, 0), (2.9, 0), (3.2, .3), (3.0, 3), (2.5, 6.0), (2.8, 7.6), (2.65, 7.65), (2.35, 6.0), (2.85, 3), (3.0, .4), (0, .3)], g, 64, 1); b.parent = J; r = lathe('filoj', [(2.62, 7.55), (2.86, 7.5), (2.88, 7.75), (2.64, 7.78), (2.62, 7.55)], az, 64, 0); r.parent = J
    V = []; F = []
    for i in range(21):
        a = -1.35 + 2.7 * i / 20
        for j in range(10): q = TAU * j / 10; rr = 2.0 + .32 * math.cos(q); V.append((2.4 + rr * math.cos(a), .32 * math.sin(q), 4.2 + rr * 1.15 * math.sin(a)))
    F = [(i * 10 + j, i * 10 + (j + 1) % 10, (i + 1) * 10 + (j + 1) % 10, (i + 1) * 10 + j) for i in range(20) for j in range(10)]; mesh('asaj', V, F, g).parent = J
    ch = mesh('chorro', [(0, 0, 0)] * (30 * 14), [(i * 14 + j, i * 14 + (j + 1) % 14, (i + 1) * 14 + (j + 1) % 14, (i + 1) * 14 + j) for i in range(29) for j in range(14)], mat('caldoc', Base_Color=hexc('#EFA24A'), Roughness=.08, Coat_Weight=1.0, Transmission_Weight=.25, Subsurface_Weight=.4))
    luces(); camera(CAM[0], (0, 0, 7.6), 37.5, 8, None)
    def f(t):
        lv = seg(t, .35, 2.6); cal.z = 1.6 + (ZC - 1.6) * lv; cal.R = 10.0 + .95 * lv; cal.boil = .17 * seg(t, 2.6, 1.0) + .03; dz = cal.z - ZC; k = cal.R / 10.9; cal.men = None if t < 3.2 else cal.men
        o = cal.o; o.scale = (k, k, 1); o.location = (0, 0, 0); 
        for i, v in enumerate(cal.base): v.z = cal.z
        cal.anim(t if t < 4 else t); on = seg(t, .15, .2) * (1 - seg(t, 2.75, .25)); J.location = (8.2 + 9 * (1 - seg(t, -.35, .5)) + 13 * seg(t, 3.0, .6), 3.6, 10.6); J.rotation_euler = (0, -1.05 * seg(t, -.1, .4) * (1 - seg(t, 2.8, .4)), .35); J.scale = (1, 1, 1) if t < 3.7 else (.001,) * 3
        bpy.context.view_layer.update(); p = J.matrix_world @ Vector((-2.75, 0, 7.6)); me = ch.data
        for i in range(30):
            u = i / 29; z = p.z + (cal.z - .1 - p.z) * u; x = p.x - 2.6 * math.sqrt(u) * .9; rr = (.55 * (1 - .35 * u) + .06 * math.sin(u * 14 - t * 22)) * on
            for j in range(14): q = TAU * j / 14; me.vertices[i * 14 + j].co = (x + rr * math.cos(q), p.y + rr * .9 * math.sin(q), z)
        me.update()
    return f, rng(3.6, 12) + [3.6 + (i + 1) / 8 for i in range(18)]

def almendra_mat():
    m = mat('almendrat', Roughness=.45, Coat_Weight=.25, Coat_Roughness=.2); n = NT(m); tc = n.add('ShaderNodeTexCoord'); mp = n.add('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (7, 7, 1.0); n.ln(tc.outputs['Object'], mp.inputs['Vector']); f = nse(n, tc, 1.4, 5, .6, mp.outputs[0]); n.ln(ramp(n, f, [(.3, '#B8742E'), (.6, '#E0A75E')]), n.b.inputs['Base Color']); bump(n, f, .4, .06); return m
def almendra(m):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=22, radius=1); o = bpy.context.object; o.name = 'almendra'; smooth(o)
    for v in o.data.vertices: z = v.co.z; k = (1 - max(0, z) ** 2.2 * .35); v.co = Vector((v.co.x * .72 * k, v.co.y * .42 * k, z * 1.25))
    o.data.materials.append(m); return o
def mortero():
    m = mat('mortero', Roughness=.22, Coat_Weight=.8, Coat_Roughness=.08); n = NT(m); tc = n.add('ShaderNodeTexCoord'); n.ln(ramp(n, nse(n, tc, .9, 5, .6), [(.42, '#F3D27A'), (.6, '#F0C75E'), (.68, '#5E9A3A')]), n.b.inputs['Base Color'])
    return lathe('mortero', [(0, 0), (5.0, 0), (5.3, .4), (5.0, 1.2), (6.8, 3.6), (8.2, 7.0), (8.7, 9.0), (8.5, 9.5), (8.0, 9.3), (7.3, 7.0), (5.6, 4.0), (3, 2.7), (0, 2.5)], m, 96, 1)
def s_picada():
    M = mats(); mortero(); am = almendra_mat(); rnd = random.Random(6); A0 = almendra(am); A0.location = (0, 0, -60); AL = []
    for i in range(27):
        o = bpy.data.objects.new('almendra', A0.data); bpy.context.collection.objects.link(o); lay = 0 if i < 13 else 1 if i < 22 else 2; a = i * 2.4; r = [4.2, 3.2, 1.6][lay] * math.sqrt(rnd.uniform(.08, 1)); AL.append((o, r * math.cos(a), r * math.sin(a), 4.1 + .16 * r * r * .35 + lay * .95, (rnd.uniform(1.1, 2.0), rnd.uniform(-.5, .5), rnd.uniform(0, 6)), .75 + i * .055))
    aj = [ajo(simple('ajo', '#FBEFD2', .35, .5, .4)) for _ in range(2)]
    pan = mat('panf', Roughness=.6); n = NT(pan); tc = n.add('ShaderNodeTexCoord'); f1 = nse(n, tc, 1.6, 8, .7); n.ln(ramp(n, f1, [(.35, '#A8611F'), (.55, '#DB9A45'), (.7, '#F0C278')]), n.b.inputs['Base Color']); bump(n, nse(n, tc, 3.5, 8, .75), .9, .22)
    bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=2.7, depth=1.1); B = bpy.context.object; B.name = 'pan'; b = B.modifiers.new('b', 'BEVEL'); b.width = .25; b.segments = 3; B.scale = (1.15, .85, 1); smooth(B); B.data.materials.append(pan)
    per = [hoja(M['V'], 1.25, i) for i in range(7)]
    pa = mat('picada', Roughness=.5, Coat_Weight=.5, Coat_Roughness=.2, Subsurface_Weight=.2, Subsurface_Scale=.2); n = NT(pa); tc = n.add('ShaderNodeTexCoord'); f2 = nse(n, tc, 2.4, 9, .75); n.ln(ramp(n, f2, [(.3, '#6E8A2C'), (.42, '#C99A4E'), (.6, '#E6BE7C'), (.75, '#F6E2B4')]), n.b.inputs['Base Color']); bump(n, f2, 1.0, .3)
    H = Caldo([], pa, z=4.6, R=5.9, amp=.55); H.anim(0); H.o.location.z = -60
    ma = madera_mat(('#9A6430', '#C99455'), (6, 6, 1)); PE = lathe('mano', [(0, 0), (1.3, .15), (1.9, .9), (1.8, 2.0), (1.0, 3.6), (.8, 6), (.85, 11), (1.25, 12.4), (1.1, 13.4), (0, 13.8)], ma, 48, 1)
    luces((0, 0, 6)); camera((0, -47, 38), (0, 0, 7.4), 50, 8, None)
    def f(t):
        k = seg(t, 6.95, .55); s = 1 - .95 * k
        for o, x, y, z, r, t0 in AL: caer(o, x, y, z, t, t0, .38, 11); o.rotation_euler = (r[0] + max(0, .5 - (t - t0)) * 3, r[1], r[2]); o.scale = (s,) * 3
        for i, a in enumerate(aj): caer(a, -1.7 + 3.0 * i, -1.6 - .5 * i, 7.0, t, 4.75 + i * .2, .38, 10); a.rotation_euler = (1.3, .3, 1 + 2 * i); a.scale = (s,) * 3
        caer(B, .4, 2.0, 7.7, t, 5.5, .38, 10); B.rotation_euler = (.55, -.12, .3); B.scale = (1.15 * s, .85 * s, s)
        for i, h in enumerate(per): caer(h, -2.4 + 1.1 * (i % 5), -.4 - .9 * (i % 3), 8.0 - .2 * (i % 3), t, 6.15 + i * .06, .38, 9); h.rotation_euler = (.3 * math.sin(i), .4 * math.cos(i * 2), i * 1.3); h.scale = (s,) * 3
        H.o.location.z = 0 if k > .3 else -60; H.o.scale = (1, 1, 1); zp = -7 * k; H.o.location.z = (-1.2 + 1.2 * k) if k > .3 else -60
        a = t * 9; en = seg(t, 6.6, .35); g = abs(math.sin((t - 6.95) * 7.5)) * 2.2 * (t > 6.95); PE.location = (1.4 * math.cos(a) * (t > 6.95), 1.0 * math.sin(a), 5.2 + 14 * (1 - en) + g) if t > 6.55 else (0, 0, -80); PE.rotation_euler = (-.16, .42, 0)
    return f, rng(7.9, 10)

def s_echar():
    M = mats(); cazuela(); ps = patatas(M['P'], PATS + [(-2.2, -4.0, 1.9, 21), (3.4, 2.0, 2.0, 22)], dz=-.15); C = caldo_mat(('#A84206', '#C8620A', '#DE8420')); cal = Caldo(ps, C, boil=.14); cal.anim(0); ojos(cal, 40)
    n = NT(C); rp = [x for x in C.node_tree.nodes if x.type == 'VALTORGB'][0].color_ramp.elements; c0 = ['#A84206', '#C8620A', '#DE8420']; c1 = ['#BC5206', '#DC7A0E', '#EEA02A']
    S, _ = cuchara(metal_mat(), L=8.5, w=2.9, l=4.0); pa = mat('picada', Roughness=.45, Coat_Weight=.6, Coat_Roughness=.15); n = NT(pa); tc = n.add('ShaderNodeTexCoord'); f2 = nse(n, tc, 2.6, 9, .75); n.ln(ramp(n, f2, [(.3, '#6E8A2C'), (.42, '#C99A4E'), (.6, '#E6BE7C'), (.75, '#F6E2B4')]), n.b.inputs['Base Color']); bump(n, f2, 1.0, .25)
    bl = [rock(.62, 80 + i, pa, .8, 'picada') for i in range(38)]; rnd = random.Random(2); R0 = [(rnd.uniform(-1.4, 1.4), rnd.uniform(-2.3, 2.3), rnd.uniform(-.1, .5)) for _ in bl]; mig = [rock(.2, 50 + i, [M['A'], M['V'], M['A']][i % 3], .8, 'miga') for i in range(6)]; MG = []
    for o in mig: o.location = (0, 0, -60)
    for i in range(230):
        o = bpy.data.objects.new('miga', mig[i % 6].data); bpy.context.collection.objects.link(o); a = rnd.uniform(0, TAU); r = rnd.random() ** .7 * 8.6; X, Y = r * math.cos(a) - .4, r * .95 * math.sin(a) - .8; q = math.hypot(X, Y); (X, Y) = (X * 9.8 / q, Y * 9.8 / q) if q > 9.8 else (X, Y); MG.append((o, X, Y, rnd.uniform(.5, 1.3), a, r))
    luces(); camera(CAM[0], CAM[1], CAM[2], 8, None)
    def f(t):
        cal.anim(t); ti = seg(t, 1.5, .9); e_ = 1 - seg(t, -.4, .8); S.location = (-.8 + 9 * e_, -1.6, 9.6 + 1 * e_ + 10 * seg(t, 3.0, .8)); S.rotation_euler = (.15, -1.75 * ti, -.95); S.scale = (1,) * 3 if t < 3.8 else (.001,) * 3; bpy.context.view_layer.update(); MW = S.matrix_world
        for i, (o, r) in enumerate(zip(bl, R0)):
            t0 = 1.75 + i * .03; k = min(1, max(0, (t - t0) / .42)); p = MW @ Vector((r[0], r[1], -.35 + r[2]))
            if k <= 0: o.location = p; o.scale = (1.1, 1.1, 1)
            else: q = Vector((-1.4 + r[0] * .9, -1.0 + r[1] * .7, ZC)); o.location = (p.x + (q.x - p.x) * k, p.y + (q.y - p.y) * k, p.z + (q.z - p.z) * k * k); d = seg(t, t0 + .42, .5); o.scale = (1 - d * .999,) * 3
        g = seg(t, 2.35, 2.2)
        for o, x, y, s, a, r in MG: k = ez(g * 1.4 - r * .04); X, Y = -.8 + (x + .8) * k, -1.0 + (y + 1.0) * k; tw = (1 - k) * 1.6; X, Y = X * math.cos(tw) - Y * math.sin(tw), X * math.sin(tw) + Y * math.cos(tw); s2 = max(.001, s * min(1, k * 4)); o.scale = (s2,) * 3; o.location = (X, Y, cal.z + cal.h(X, Y, t) + .08)
        for el, a, b in zip(rp, c0, c1): el.color = (*mixv(hexc(a), hexc(b), g), 1)
    return f, rng(5.3, 11)

def base_guiso(M, conpez=True, ps=None):
    cazuela(); ps = patatas(M['P'], PATS); fs = peces(M['F']) if conpez else []; cal = Caldo(ps + fs, M['C'], boil=.13); cal.anim(0); ojos(cal, 60); perejil_picado(90, M['V'], cal.surf, s=(.12, .26)); perejil_picado(120, M['A'], cal.surf, 9, s=(.12, .3)); return cal, ps, fs
def s_pez():
    M = mats(); cal, ps, _ = base_guiso(M, False); fs = peces(M['F']); Z = [o.location.copy() for o in fs]; R = pez_mat(True); luces(); camera(CAM[0], (0, 0, 6.6), CAM[2], 8, None); ps_ = cal.objs; st = [-1]
    def f(t):
        n = 0
        for i, (o, z) in enumerate(zip(fs, Z)):
            t0 = 3.0 + i * .2; k = min(1, max(0, (t - t0) / .45)); d = t - t0 - .45; o.location = (z.x, z.y, z.z + 12 * (1 - k * k) - (.8 * math.exp(-d * 5) * math.cos(d * 9) if d > 0 else 0)) if t > t0 else (z.x, z.y, -60); n += d > 0
        if n != st[0]: st[0] = n; cal.objs = ps_ + fs[:n]; cal.men = None
        cal.anim(t)
    st[0] = -1; rp = [x for x in M['F'].node_tree.nodes if x.type == 'VALTORGB'][0].color_ramp.elements; f0 = f
    def f(t):   # el rape entra crudo (rosado) y se pone blanco
        k = seg(t, 4.6, 1.9); [setattr(el, 'color', (*mixv(hexc(a), hexc(b), k), 1)) for el, a, b in zip(rp, ('#DDA08E', '#F0C6B8'), ('#E6D0B2', '#F9EFDF'))]; f0(t)
    return f, rng(2.9, 7) + [2.9 + (i + 1) / 12 for i in range(26)] + [2.9 + 26 / 12 + (i + 1) / 7 for i in range(14)]
def s_vaiven():
    M = mats(); cal, ps, fs = base_guiso(M); g = empty(); luces(); camera(CAM[0], CAM[1], 37.5, 8, None)
    com = [o for o in bpy.context.scene.objects if o.type == 'MESH' and o.name.split('.')[0] != 'mesa' and o.parent is None]
    for o in com: o.parent = g
    def f(t):
        q = seg(t, 2.3, .6); w = 2 * math.pi * 1.0; x = 1.1 * q * math.sin((t - 2.3) * w); a = -1.1 * q * math.cos((t - 2.3) * w); g.location = (x, 0, 0); g.rotation_euler = (0, .035 * q * math.sin((t - 2.3) * w), 0); cal.tilt = (-.42 * q * math.sin((t - 2.3) * w - .5), 0); cal.anim(t)
    return f, rng(5.6, 10)
def s_punto():
    """el punto: un tenedor abre un trozo dentro de la cazuela y salen las lascas"""
    M = mats(); PZ = [p for p in PECES if p[3] not in (1,)]; cazuela(); ps = patatas(M['P'], PATS); fs = peces(M['F'], PZ); e, ab = abierto(M['F'], 21, w=2.5, h=1.8, L=5.6, zcal=-.5); e.location = (-1.6, -2.4, ZC + 1.0); e.rotation_euler = (-.15, -.25, 1.35); ab(.4)
    cal = Caldo(ps + fs + list(e.children), M['C'], boil=.07); cal.anim(0); ojos(cal, 60); perejil_picado(110, M['V'], cal.surf, s=(.12, .28)); perejil_picado(110, M['A'], cal.surf, 9, s=(.12, .28)); mt = metal_mat(); T = empty()
    for i in range(4):
        V = []; F = []
        for a in range(13):
            u = a / 12; y = u * 4.6; z = .9 * (u - .4) ** 2 * 1.2; r = .16 * (.35 + .65 * min(1, u * 2.2))
            for j in range(8): q = TAU * j / 8; V.append(((i - 1.5) * .62 * (1 - .12 * max(0, u - .8) * 5 * 0) + r * math.cos(q), y, z + r * .8 * math.sin(q)))
        F = [(a * 8 + j, a * 8 + (j + 1) % 8, (a + 1) * 8 + (j + 1) % 8, (a + 1) * 8 + j) for a in range(12) for j in range(8)] + [tuple(range(8))]; mesh('pua', V, F, mt).parent = T
    V = []; F = []
    for a in range(31):
        u = a / 30; y = 4.4 + u * 13; ww = 1.15 * (1 - ez(u / .22)) + .42 + .35 * max(0, u - .5); z = .39 + .5 * math.sin(min(1, u * 2) * 1.57) + 1.2 * u
        for j in range(12): q = TAU * j / 12; V.append((ww * math.cos(q), y, z + .17 * math.sin(q)))
    F = [(a * 12 + j, a * 12 + (j + 1) % 12, (a + 1) * 12 + (j + 1) % 12, (a + 1) * 12 + j) for a in range(30) for j in range(12)] + [tuple(range(12)), tuple(360 + j for j in range(12))]; mesh('mangot', V, F, mt, 1).parent = T
    luces(); c = camera((-2, -35, 28), (-.8, -1.2, 5.6), 64, 8, None)
    def f(t):
        d = seg(t, .1, .55); k = seg(t, .75, 1.7); ab(.12 + 1.15 * k); T.location = (.1 + 1.3 * k, -2.6 + .1 * k, 7.0 + 4 * (1 - d) - .35 * k); T.rotation_euler = (.62, .15 * k, -.75 - .2 * k); cal.anim(t); q = ez(t / 5.4); aim(c, mixv((-4, -35, 28), (2.5, -32, 26), q), (-.8, -1.4, 5.8))
    return f, rng(5.4, 10)
def s_reposo():
    M = mats(); cal, ps, fs = base_guiso(M); cal.boil = .0; rnd = random.Random(12); L = []; H = [hoja(M['V'], .95, i) for i in range(6)]
    for h in H: h.location = (0, 0, -60)
    for i in range(46):
        o = bpy.data.objects.new('hojap', H[i % 6].data); bpy.context.collection.objects.link(o); a = rnd.uniform(0, TAU); r = 9.6 * math.sqrt(rnd.random()); x, y = r * math.cos(a), r * math.sin(a); s = rnd.uniform(.35, .95); o.scale = (s,) * 3; L.append((o, x, y, cal.surf(x, y)[0], 2.75 + i * .024, rnd.uniform(0, 6)))
    luces(); camera(CAM[0], CAM[1], CAM[2], 8, None)
    def f(t):
        cal.anim(t * .6)
        for o, x, y, z, t0, r in L: k = min(1, max(0, (t - t0) / .5)); o.location = (x + .6 * math.sin(k * 5 + r) * (1 - k), y, z + .16 + 10 * (1 - k)) if t > t0 else (0, 0, -60); o.rotation_euler = ((1 - k) * 2.5 + .2 * math.sin(r), (1 - k) * 2, r + k)
    return f, rng(2.7, 7) + [2.7 + (i + 1) / 12 for i in range(24)]

# Solo se calcula la franja donde pasa algo (de y0 a y1, desde arriba, en fracción de la altura); el resto es un fondo quieto que se
# calcula una vez en el instante «limpio». El borde de arriba lleva un fundido: nada pasa por detrás de los títulos.
FRANJA = {'rape': (.30, .75, 0), 'sofa': (.28, .75, 0), 'pata': (.27, .76, 0), 'patb': (.30, .73, 0), 'sofb': (.26, .73, 0), 'cocer': (.27, .76, 4.2), 'picada': (.30, .76, 0), 'echar': (.27, .73, 5.2),
          'pez': (.30, .75, 0), 'vaiven': (.34, .84, 0), 'reposo': (.29, .73, 0), 'error': (.27, .73, 0)}
def foto(p, n, base):
    from PIL import Image
    import numpy as np
    r = bpy.context.scene.render
    if n not in FRANJA: render(p); return
    y0, y1, tb = FRANJA[n]; q = p + '.png'
    r.use_border = True; r.use_crop_to_border = False; r.border_min_x, r.border_max_x, r.border_min_y, r.border_max_y = 0, 1, 1 - y1, 1 - y0; render(q)
    A = np.asarray(Image.open(base).convert('RGB')).astype('f4'); B = np.asarray(Image.open(q).convert('RGB')).astype('f4'); H = A.shape[0]; y = np.arange(H) / H
    w = np.clip((y - y0 - .003) / .035, 0, 1) * np.clip((y1 - .003 - y) / .012, 0, 1); w = w[:, None, None]; Image.fromarray((A * (1 - w) + B * w + .5).astype('u1')).save(p); os.remove(q)
if __name__ == '__main__':
    n, d, pct, spp = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]); os.makedirs(d + '/base', exist_ok=True)
    reset(pct=pct, spp=spp); mundo()
    if n != 'barco': fondo()
    f, ts = globals()['s_' + n]()
    if len(sys.argv) > 5: ts = [float(x) for x in sys.argv[5].split(',')]
    base = f'{d}/base/{n}.png'
    if n in FRANJA and not os.path.exists(base): bpy.context.scene.render.use_border = False; f(FRANJA[n][2]); render(base)
    for t in ts:
        p = f'{d}/{n}_{round(t * 1000):05d}.png'
        if os.path.exists(p) and len(sys.argv) <= 5: continue
        t0 = time.time(); f(t); foto(p, n, base); print('FOTO', n, round(t, 2), round(time.time() - t0, 1), flush=True)
