# n30 · todas las escenas 3D.  uso: escenas.py <escena> <carpeta> <pct> <spp> [t1,t2,…]   (sin tiempos: toda la secuencia)
from pelar import *
import time
ez = lambda x: (lambda t: t * t * (3 - 2 * t))(min(1, max(0, x)))
seg = lambda t, a, d: ez((t - a) / d)
WATER = lambda: glass_mat('agua', ior=1.17)
front = lambda c, n: n.y < .3 and n.z > -.3

def s_manos():           # gancho A: 0–1,4 s
    X = Pelar(); tumbler((1.2, 3.5, 0), glass_mat()); U = heap12((1.2, 3.5, .55), peeled_mat()); droplets(U, 9, WATER(), 2, .06, .17, front)
    hero_lights((0, 0, 4), 1.15); camera((0, -36, 25), (0, -3.9, 5.0), 56, 3.5, 35)
    return lambda t: X.set(.05 + .75 * (t / 1.4)), [i / 15 for i in range(22)]

def s_heroe():           # gancho B y cierre: el vasito con las 12, la cámara gira despacio a su alrededor (sin acercarse)
    bokeh(); tumbler((0, 0, 0), glass_mat()); U = heap12((0, 0, .55), peeled_mat()); droplets(U, 13, WATER(), 2, .07, .2, lambda c, n: n.z > -.3)
    droplets([bpy.data.objects['vaso']], 60, WATER(), 7, .04, .12, lambda c, n: n.y < .2 and .8 < c.z < 3.6 and Vector((c.x, c.y)).length > 3.6)
    hero_lights(); c = camera((0, -34, 16), (0, 0, 2.9), 76, 2.4, 36)
    def f(t):
        a = math.radians(-13 + 26 * t / 3.2); aim(c, (34 * math.sin(a), -34 * math.cos(a), 16), (0, 0, 2.9))
    return f, [i / 8 for i in range(27)]

def steel():
    m = mat('acero', Base_Color=(.62, .62, .64), Metallic=.7, Roughness=.3); n = NT(m); tc = n.add('ShaderNodeTexCoord'); mp = n.add('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (.3, .3, 14)
    no = n.add('ShaderNodeTexNoise', i_Scale=3.0); n.ln(tc.outputs['Object'], mp.inputs[0]); n.ln(mp.outputs[0], no.inputs['Vector']); bp = n.add('ShaderNodeBump', i_Strength=.06); n.ln(no.outputs[0], bp.inputs['Height']); n.ln(bp.outputs[0], n.b.inputs['Normal']); return m
def disc(r, z, m, nr=40, ns=96):
    V = [(0, 0, z)] + [(r * i / nr * math.cos(2 * math.pi * k / ns), r * i / nr * math.sin(2 * math.pi * k / ns), z) for i in range(1, nr + 1) for k in range(ns)]
    F = [(0, 1 + k, 1 + (k + 1) % ns) for k in range(ns)] + [(1 + (i - 1) * ns + k, 1 + i * ns + k, 1 + i * ns + (k + 1) % ns, 1 + (i - 1) * ns + (k + 1) % ns) for i in range(1, nr) for k in range(ns)]
    return mesh('superficie', V, F, m)
def waves(o, base, t, amp, fr=.55, sp=1.0):
    for v in o.data.vertices: v.co.z = base + amp * noise.noise(Vector((v.co.x * fr, v.co.y * fr, t * sp))) + amp * .5 * noise.noise(Vector((v.co.x * fr * 2.3, v.co.y * fr * 2.3, 7 + t * sp * 1.7)))
    o.data.update()
def spots(n, r, sep, seed):
    rnd = random.Random(seed); P = []
    while len(P) < n:
        a, q = rnd.random() * 6.283, r * math.sqrt(rnd.random()); p = (q * math.cos(a), q * math.sin(a))
        if all(math.dist(p, z) > sep for z in P): P.append(p)
        else: sep *= .9995
    return P

def s_escaldar():        # cazo con agua hirviendo: caen las 12 uvas con piel
    st = steel(); H = 7.4; r = 7.2
    lathe('cazo', [(0, 0), (r - .5, 0), (r, .5), (r, H), (r + .25, H + .12), (r + .2, H + .25), (r - .18, H + .1), (r - .18, .8), (r - .7, .3), (0, .3)], st, 96, 1)
    bpy.ops.mesh.primitive_cube_add(size=1, location=(r + 6.2, 2.4, H - .9)); h = bpy.context.object; h.name = 'mango'; h.scale = (12, 1.7, .7); h.rotation_euler = (0, -.1, .38); b = h.modifiers.new('b', 'BEVEL'); b.width = .28; b.segments = 5; smooth(h); h.data.materials.append(mat('mango', Base_Color=hexc('#1B1620'), Roughness=.35))
    wm = shadowless(mat('aguah', Base_Color=hexc('#DDF0EE'), Transmission_Weight=1.0, Roughness=.03, IOR=1.33), .95); W = disc(r - .2, 5.9, wm)
    G = skin_grape_mat(); P = spots(12, r - 1.7, 2.35, 5); rnd = random.Random(8); U = [grape((x, y, 5.4), (rnd.uniform(1, 2), rnd.uniform(-.5, .5), rnd.uniform(0, 6)), 1, G, i) for i, (x, y) in enumerate(P)]; R0 = [u.rotation_euler.copy() for u in U]
    bm = glass_mat('burbuja', ior=1.4); BB = []
    for i in range(150):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=20, ring_count=12, radius=1); o = bpy.context.object; smooth(o); o.data.materials.append(bm); a = rnd.random() * 6.283; q = (r - .6) * math.sqrt(rnd.random()); BB.append((o, q * math.cos(a), q * math.sin(a), rnd.random(), rnd.uniform(.14, .5), rnd.uniform(1.2, 2.2)))
    hero_lights((0, 0, 6), 1.0); camera((0, -34, 34), (.5, 0, 5.2), 54, 4, 46)
    def f(t):
        waves(W, 5.9, t, .42, .5, 2.6)
        for i, u in enumerate(U):
            t0 = .15 + i * .055; k = min(1, max(0, (t - t0) / .38)); x, y = P[i]; bob = .22 * math.sin(t * 5 + i * 1.7)
            u.location = (x + .15 * math.sin(t * 3 + i), y + .15 * math.cos(t * 2.6 + i * 2), (19 - 13.4 * k * k) if k < 1 else 5.6 + bob - .7 * math.exp(-(t - t0 - .38) * 5)); u.rotation_euler = (R0[i].x + .25 * math.sin(t * 2 + i), R0[i].y + (1 - k) * 2, R0[i].z)
        for o, x, y, ph, s_, sp in BB:
            k = (t * sp + ph) % 1; q = s_ * min(1, k * 1.8) * (1 if k < .93 else .02); o.location = (x, y, 5.95 + .25 * noise.noise(Vector((x * .5, y * .5, t * 2.6)))); o.scale = (q, q, q * .8)
    return f, [i / 12 for i in range(42)]

def ice_mat():
    m = mat('hielo', Base_Color=(.95, .985, 1), Transmission_Weight=1.0, Roughness=.06, IOR=1.31); n = NT(m); tc = n.add('ShaderNodeTexCoord'); no = n.add('ShaderNodeTexNoise', i_Scale=1.6, i_Detail=5.0); n.ln(tc.outputs['Object'], no.inputs['Vector'])
    bp = n.add('ShaderNodeBump', i_Strength=.5, i_Distance=.25); n.ln(no.outputs[0], bp.inputs['Height']); n.ln(bp.outputs[0], n.b.inputs['Normal']); return shadowless(m, .85)
def s_hielo():           # bol de cristal con agua y hielo: caen las 12
    r = 8.2; lathe('bol', [(0, .05), (3.6, .05), (4.2, .4), (6.6, 2.4), (7.8, 5), (r, 7.2), (r - .12, 7.32), (r - .26, 7.2), (7.5, 5.1), (6.3, 2.7), (4.0, .85), (0, .7)], glass_mat(), 128, 1)
    wm = shadowless(mat('aguaf', Base_Color=hexc('#D3F0FA'), Transmission_Weight=1.0, Roughness=.0, IOR=1.2), .95); W = disc(7.75, 6.0, wm)
    rnd = random.Random(11); im = ice_mat(); IC = []; PI = spots(9, 5.6, 3.3, 21)
    for i, (x, y) in enumerate(PI):
        bpy.ops.mesh.primitive_cube_add(size=2.3, location=(x, y, 6.0)); o = bpy.context.object; o.name = 'hielo'; b = o.modifiers.new('b', 'BEVEL'); b.width = .38; b.segments = 5; smooth(o); o.rotation_euler = (rnd.uniform(-.5, .5), rnd.uniform(-.5, .5), rnd.uniform(0, 3)); o.data.materials.append(im); IC.append((o, x, y, o.rotation_euler.copy()))
    G = skin_grape_mat(); P = []; s_ = 1.0
    while len(P) < 12:
        a, q = rnd.random() * 6.283, 6.1 * math.sqrt(rnd.random()); p = (q * math.cos(a), q * math.sin(a))
        if all(math.dist(p, z) > 2.3 * s_ for z in P) and all(math.dist(p, z) > 1.9 * s_ for z in PI): P.append(p)
        else: s_ *= .9993
    U = [grape((x, y, 5.9), (rnd.uniform(1, 2), 0, rnd.uniform(0, 6)), 1.02, G, i) for i, (x, y) in enumerate(P)]; droplets([bpy.data.objects['bol']], 90, WATER(), 5, .05, .16, lambda c, n: n.y < .3 and 2.5 < c.z < 6.6 and n.z < .1)
    hero_lights((0, 0, 6), 1.0); camera((0, -38, 30), (0, 0, 5.6), 50, 4, 46)
    def f(t):
        waves(W, 6.0, t, .16 + .25 * math.exp(-max(0, t - .6) * 1.5) * (t > .3), .5, 1.6)
        for i, u in enumerate(U):
            t0 = .12 + i * .05; k = min(1, max(0, (t - t0) / .38)); x, y = P[i]; q = t - t0 - .38
            u.location = (x, y, 20 - 13.9 * k * k if k < 1 else 6.1 - 1.0 * math.exp(-q * 4) * math.cos(q * 9) + .06 * math.sin(t * 3 + i))
        for i, (o, x, y, r0) in enumerate(IC): o.location = (x, y, 6.15 + .12 * math.sin(t * 3 + i * 2)); o.rotation_euler = (r0.x + .1 * math.sin(t * 2.2 + i), r0.y + .1 * math.cos(t * 2 + i), r0.z)
    return f, [i / 12 for i in range(32)]

def s_tirar():           # más cerca: la piel sale tirando con los dedos
    X = Pelar(); hero_lights((0, -6, 4), 1.15); camera((0, -36, 23), (.7, -11, 7.4), 70, 4, 30)
    return lambda t: X.set(-.25 + 1.5 * ez(t / 2.7)), [i / 10 for i in range(29)]

def clip_curve(phi, m, name='clip'):
    """clip de papelería: lazo ancho arriba y lazo estrecho que se abre desde la bisagra (phi 180 = cerrado, 0 = abierto del todo)"""
    P = [(-.42, 0, .35), (-.42, 0, 2.7)] + [(-.42 * math.cos(a), 0, 2.7 + .42 * math.sin(a)) for a in [math.pi * k / 10 for k in range(1, 10)]] + [(.42, 0, 2.7), (.42, 0, .25)]
    Q = [(.40, .3)] + [(.36, .9), (.33, 2.3)] + [(.02 + .31 * math.cos(a), 2.3 + .31 * math.sin(a)) for a in [math.pi * k / 10 for k in range(1, 10)]] + [(-.29, 2.3), (-.29, .9)]
    a = math.radians(180 - phi); q3 = [(x, -math.sin(a) * z, math.cos(a) * z) for x, z in Q]; pts = P + [(x, y - (.1 if phi > 150 else 0), z) for x, y, z in q3]
    c = bpy.data.curves.new(name, 'CURVE'); c.dimensions = '3D'; c.bevel_depth = .062; c.bevel_resolution = 5; c.use_fill_caps = True; s = c.splines.new('NURBS'); s.points.add(len(pts) - 1); s.order_u = 3; s.use_endpoint_u = True; s.resolution_u = 8
    for p_, q in zip(s.points, pts): p_.co = (*q, 1)
    o = bpy.data.objects.new(name, c); bpy.context.collection.objects.link(o); c.materials.append(m); return o
def pip(m):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=24, ring_count=16, radius=1); o = bpy.context.object; o.name = 'pepita'
    for v in o.data.vertices: k = 1 - .45 * max(0, v.co.z); v.co = Vector((v.co.x * .19 * k, v.co.y * .15 * k, v.co.z * .36))
    smooth(o); o.data.materials.append(m); return o
def s_clip():            # la uva pelada sujeta con dos dedos; el clip se abre, entra por el agujero del rabito, gira y saca las pepitas
    G0 = Vector((0, -6, 6)); X = Pelar(G=tuple(G0)); bpy.data.objects.remove(X.R.o); 
    pm = peeled_mat('clara'); b = pm.node_tree.nodes['Principled BSDF']; b.inputs['Transmission Weight'].default_value = .62; b.inputs['Roughness'].default_value = .16; b.inputs['IOR'].default_value = 1.12; b.inputs['Emission Color'].default_value = (*hexc('#D8E04A'), 1); b.inputs['Emission Strength'].default_value = .1
    for q in pm.node_tree.nodes:      # más clara: la luz atraviesa la pulpa dos veces y con el color normal salía verde oliva
        if q.type == 'MIX' and not q.inputs[6].is_linked and q.inputs[7].default_value[2] < .1: q.inputs[6].default_value = (*hexc('#DCEB74'), 1); q.inputs[7].default_value = (*hexc('#EEEA7C'), 1)
    X.core.data.materials.clear(); X.core.data.materials.append(pm); A = Euler((.12, .1, 0)).to_matrix().to_4x4(); X.core.matrix_world = Matrix.Translation(G0) @ A @ Matrix.Scale(1.18, 4)
    X.place(X.L, X.aL, X.cL, G0 + Vector((-.25, .25, -.35)), (.86, .5, -.05), (-.15, .75, .55))
    bpy.ops.mesh.primitive_torus_add(major_radius=.36, minor_radius=.1, location=G0 + Vector((.14, -.17, 1.36))); h = bpy.context.object; h.name = 'agujero'; h.scale = (1, 1, .5); h.rotation_euler = (.12, .1, 0); smooth(h); h.data.materials.append(peeled_mat('borde'))
    cm = mat('alambre', Base_Color=(.9, .92, .96), Metallic=.55, Roughness=.2, Emission_Color=(.75, .8, .9), Emission_Strength=.16); sm = mat('semilla', Base_Color=hexc('#6B3F1C'), Roughness=.45, Coat_Weight=.5); S = [pip(sm), pip(sm)]; cl = [None]; droplets([X.core], 16, WATER(), 3, .04, .12, lambda c, n: n.y < .3 and n.z > -.3 and n.x > -.2)
    hero_lights(tuple(G0), 1.0); camera((0, -36, 18.6), (.5, -6, 8.7), 78, 4, 32)
    def f(t):
        if cl[0]: bpy.data.objects.remove(cl[0])
        phi = 180 * (1 - seg(t, 1.2, 1.1)); o = cl[0] = clip_curve(phi, cm)
        inn, tw, outk = seg(t, 2.75, 1.15), seg(t, 4.7, .75), seg(t, 5.5, .75)
        top = G0 + Vector((.14, -.17, 1.36)); d = Vector((.1, -.12, 1)).normalized()
        tipz = 2.61; CS = .8; tipz = 2.61 * CS
        a0 = Vector((2.5, 0, 1.6)); near = top + d * (tipz + .35); far = Vector((2.35, -6.6, 7.6)); go = seg(t, 1.9, .85)
        pos = far.lerp(near, go) if inn == 0 else top + d * (tipz + .35 * (1 - inn) - 1.35 * inn + 1.7 * outk)
        tilt = (1 - go) * .25; rot = d.to_track_quat('Z', 'Y').to_matrix().to_4x4() @ Matrix.Rotation(.5 + math.pi * tw, 4, 'Z') @ Matrix.Rotation(-tilt, 4, 'Y')
        o.matrix_world = Matrix.Translation(pos) @ rot @ Matrix.Scale(CS, 4)
        for i, p_ in enumerate(S):
            loc0 = G0 + Vector((.16 * (1 if i else -1) + .05, -.1, -.05 - .1 * i))
            if outk > 0 or tw > .5: q = pos - d * (tipz - .22) + rot.to_3x3() @ Vector((.2 * (1 if i else -1), 0, 0)); p_.location = loc0.lerp(q, min(1, max(outk * 4, (tw - .5) * 2)))
            else: p_.location = loc0
            p_.rotation_euler = (.1, .25 * (1 if i else -1), .4 + 3.4 * tw)
    return f, [0] + [i / 15 for i in range(18, 61)] + [i / 15 for i in range(70, 96)]

def box_(r, h, m, x=0, y=0, z=0, name='taper', t=.16):
    """recipiente cuadrado redondeado (superelipse) de cristal"""
    def ring(R, zz, n=96): return [(x + R * math.copysign(abs(math.cos(a)) ** .45, math.cos(a)), y + R * .82 * math.copysign(abs(math.sin(a)) ** .45, math.sin(a)), z + zz) for a in [2 * math.pi * k / n for k in range(n)]]
    P = [(r * .8, 0), (r * .9, .12), (r * .95, .6), (r, h - .1), (r + .02, h), (r - t, h), (r - t, h - .1), (r * .95 - t, .7), (r * .88 - t, .32), (r * .78, .28)]; V = [v for R, zz in P for v in ring(R, zz)]; n = 96; k = len(P)
    F = [(i * n + a, i * n + (a + 1) % n, (i + 1) * n + (a + 1) % n, (i + 1) * n + a) for i in range(k - 1) for a in range(n)] + [tuple(range(n))[::-1], tuple((k - 1) * n + a for a in range(n))]; return mesh(name, V, F, m)
def lid_(r, m, m2):
    n = 96
    def ring(R, zz): return [(R * math.copysign(abs(math.cos(a)) ** .45, math.cos(a)), R * .82 * math.copysign(abs(math.sin(a)) ** .45, math.sin(a)), zz) for a in [2 * math.pi * k / n for k in range(n)]]
    P = [(r + .22, -.75), (r + .32, -.6), (r + .32, .1), (r + .15, .3), (r - .5, .3), (r - .62, .18), (r - 1.0, .18)]; V = [v for R, zz in P for v in ring(R, zz)]; k = len(P)
    a_ = mesh('tapa', V, [(i * n + a, i * n + (a + 1) % n, (i + 1) * n + (a + 1) % n, (i + 1) * n + a) for i in range(k - 1) for a in range(n)], m); a_.modifiers.new('s', 'SOLIDIFY').thickness = .12
    b_ = mesh('tapav', ring(r - .98, .18) + ring(r - .98, .06), [tuple(range(n)), tuple(range(n, 2 * n))[::-1]], m2); b_.parent = a_; return a_
def layer12(c, m):
    """las 12 en una capa de 4 × 3"""
    rnd = random.Random(6); return [grape((c[0] + (i % 4 - 1.5) * 2.45 + rnd.uniform(-.1, .1), c[1] + (i // 4 - 1) * 2.6 + rnd.uniform(-.1, .1), c[2] + 1.1), (rnd.uniform(1.2, 1.9), rnd.uniform(-.3, .3), rnd.uniform(-.5, .5)), 1.0, m, i) for i in range(12)]
def lemon(c, m0, m1, m2):
    """medio limón con el corte hacia abajo-delante"""
    n = 64; R = 2.7; prof = [(R * math.cos(a), R * 1.12 * math.sin(a) + (.35 if a > 1.4 else 0)) for a in [math.pi / 2 * k / 14 for k in range(15)]]; V = [(r * math.cos(2 * math.pi * k / n), r * math.sin(2 * math.pi * k / n), z) for r, z in prof for k in range(n)]
    o = mesh('limon', V, [(i * n + k, i * n + (k + 1) % n, (i + 1) * n + (k + 1) % n, (i + 1) * n + k) for i in range(14) for k in range(n)], m0)
    a = mesh('limonb', [(R * .985 * math.cos(2 * math.pi * k / n), R * .985 * math.sin(2 * math.pi * k / n), 0) for k in range(n)], [tuple(range(n))[::-1]], m1); a.parent = o
    for i in range(9):   # gajos
        a0 = 2 * math.pi * i / 9 + .045; a1 = 2 * math.pi * (i + 1) / 9 - .045; W = [(.28 * math.cos((a0 + a1) / 2), .28 * math.sin((a0 + a1) / 2))] + [(R * .87 * math.cos(q), R * .87 * math.sin(q)) for q in [a0 + (a1 - a0) * k / 8 for k in range(9)]]; k = len(W)
        cx = sum(x for x, _ in W) / k; cy = sum(y for _, y in W) / k; g = mesh('gajo', [(x, y, -.02) for x, y in W] + [(cx + (x - cx) * .86, cy + (y - cy) * .86, -.16) for x, y in W], [(j, (j + 1) % k, k + (j + 1) % k, k + j)[::-1] for j in range(k)] + [tuple(range(k, 2 * k))[::-1]], m2); g.parent = o
    return o
def s_guardar():         # táper de cristal: gotas de limón y tapa
    T = box_(5.6, 4.0, glass_mat()); U = layer12((0, 0, .3), peeled_mat()); droplets(U, 9, WATER(), 2, .05, .14, front)
    pm = mat('tapa', Base_Color=hexc('#F2EEE6'), Roughness=.4); L = lid_(5.7, pm, glass_mat('tapav'))
    rind = mat('corteza', Base_Color=hexc('#F5C400'), Roughness=.38, Subsurface_Weight=0); n = NT(rind); tc = n.add('ShaderNodeTexCoord'); vo = n.add('ShaderNodeTexVoronoi', i_Scale=3.2); n.ln(tc.outputs['Object'], vo.inputs['Vector']); bp = n.add('ShaderNodeBump', i_Strength=.35, i_Distance=.08); n.ln(vo.outputs[0], bp.inputs['Height']); n.ln(bp.outputs[0], n.b.inputs['Normal'])
    pulp = mat('pulpa', Base_Color=hexc('#F9DE55'), Roughness=.15, Subsurface_Weight=.4, Transmission_Weight=.25, Coat_Weight=1.0); pulp.node_tree.nodes['Principled BSDF'].inputs['Subsurface Radius'].default_value = (.8, .75, .2); M = lemon((0, 0, 0), rind, mat('albedo', Base_Color=hexc('#FFF7DC'), Roughness=.6), pulp)
    jm = glass_mat('zumo', hexc('#FFF1A0'), ior=1.33); D = []
    for i in range(11):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=20, ring_count=14, radius=1); o = bpy.context.object; o.name = 'gotaz'; smooth(o); o.data.materials.append(jm); D.append(o)
    hero_lights((0, 0, 3), 1.0); camera((0, -38, 27), (0, 0, 5.6), 58, 4, 45)
    def f(t):
        go = seg(t, 1.25, .45); M.location = (1.0 + 18 * go, -1, 9.0 + 1 * go); M.rotation_euler = (-.62, -.12 + .1 * math.sin(t * 7), .2)
        for i, o in enumerate(D):
            t0 = .05 + i * .1; k = (t - t0) / .34; x = 1.0 + [0, -1.2, .8, -2.2, 1.9, -.4, .5, -1.7, 1.3, -.8, .2][i]; vis = 0 < k < 1
            o.location = (x, -2.6 + .3 * (i % 3), 8.5 - 6.4 * k * k) if vis else (0, 0, -50); o.scale = (.21, .21, .34)
        q, dn = seg(t, 1.4, .6), seg(t, 1.9, .3); L.location = (17 * (1 - q), 0, 5.6 - 1.45 * dn) if t > 1.35 else (0, 0, -60); L.rotation_euler = (0, -.12 * (1 - dn), 0)   # la tapa entra de lado, por debajo del título
    return f, [i / 12 for i in range(30)]
def s_nevera():          # el táper cerrado, dentro de la nevera
    T = box_(5.6, 4.0, glass_mat()); U = layer12((0, 0, .3), peeled_mat()); droplets(U, 6, WATER(), 2, .05, .14, front)
    L = lid_(5.7, mat('tapa', Base_Color=hexc('#F2EEE6'), Roughness=.4), glass_mat('tapav')); L.location = (0, 0, 4.15)
    # balda de cristal y compañía desenfocada
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, -.3)); s = bpy.context.object; s.name = 'balda'; s.scale = (60, 22, .5); s.data.materials.append(glass_mat('balda', hexc('#D8F2F5')))
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, -11.1, -.3)); s = bpy.context.object; s.name = 'perfil'; s.scale = (60, .5, .8); s.data.materials.append(mat('perfil', Base_Color=hexc('#E8EEF2'), Roughness=.3))
    lathe('leche', [(0, 0), (2.2, 0), (2.3, .3), (2.3, 8), (1.2, 10.5), (1.1, 12), (1.3, 12.1), (1.3, 13), (0, 13)], mat('leche', Base_Color=hexc('#F4F6F8'), Roughness=.25), 64, 1).location = (-9.2, 6.5, 0)
    lathe('tarro', [(0, 0), (2.6, 0), (2.8, .4), (2.8, 5), (2.3, 5.8), (2.3, 6)], mat('tarro', Base_Color=hexc('#B5402E'), Roughness=.2, Coat_Weight=1.0), 64, 1).location = (8.8, 6.5, 0); lathe('tarrot', [(2.5, 5.9), (2.6, 6), (2.6, 7), (2.4, 7.15), (0, 7.15)], mat('tt', Base_Color=hexc('#D9B24A'), Metallic=.8, Roughness=.35), 64, 1).location = (8.8, 6.5, 0)
    hero_lights((0, 0, 3), .8); area((0, -2, 20), (0, 0, 0), 14, 2600, hexc('#CFEBFF')); c = camera((0, -38, 14), (0, 0, 3.6), 55, 2.4, 40)
    def f(t): a = math.radians(-6 + 12 * t / 2.7); aim(c, (38 * math.sin(a), -38 * math.cos(a), 14), (0, 0, 3.6))
    return f, [i / 6 for i in range(18)]

def plate(c, r, m, rim=None):
    o = lathe('plato', [(0, .25), (r * .62, .25), (r * .7, .35), (r * .97, 1.0), (r, 1.05), (r * .985, .88), (r * .7, .12), (r * .6, 0), (0, 0)], m, 128, 1); o.location = c
    if rim:
        bpy.ops.mesh.primitive_torus_add(major_radius=r * .93, minor_radius=.07, major_segments=128, location=(c[0], c[1], c[2] + .93)); q = bpy.context.object; q.scale = (1, 1, .4); smooth(q); q.data.materials.append(rim)
    return o
def s_servir():          # el vasito con 12 y, delante, dos brochetas de 6
    G = glass_mat(); P = peeled_mat(); W = WATER(); tumbler((-1.2, 6.2, 0), G); U = heap12((-1.2, 6.2, .55), P); wd = mat('palillo', Base_Color=hexc('#D9B27A'), Roughness=.6); V = []
    plate((.2, -5.4, 0), 7.6, mat('loza', Base_Color=hexc('#241A33'), Roughness=.25, Coat_Weight=.7), mat('oro', Base_Color=hexc('#E2B24C'), Metallic=1.0, Roughness=.25)); rnd = random.Random(9)
    for j, (y0, ang) in enumerate(((-3.3, .16), (-6.6, .1))):
        d = Vector((math.cos(ang), math.sin(ang), 0)); c = Vector((-.5, y0, 1.42))
        for i in range(6):
            g = grape(c + d * (i - 2.5) * 1.98, (0, math.pi / 2 + rnd.uniform(-.12, .12), ang), .98, P, 30 + j * 6 + i); g.rotation_euler = (d.to_track_quat('Z', 'Y').to_matrix() @ Euler((rnd.uniform(-.1, .1), rnd.uniform(-.1, .1), rnd.uniform(0, 6))).to_matrix()).to_euler(); g.scale = (.98, .98, .86); V.append(g)
        bpy.ops.mesh.primitive_cylinder_add(radius=.1, depth=14.8, location=c + d * .4); s = bpy.context.object; s.name = 'palillo'; s.rotation_euler = d.to_track_quat('Z', 'Y').to_euler(); smooth(s); s.data.materials.append(wd)
        bpy.ops.mesh.primitive_uv_sphere_add(radius=.36, location=c + d * 7.9); s = bpy.context.object; smooth(s); s.name = 'bolita'; s.data.materials.append(mat('oro2', Base_Color=hexc('#E2B24C'), Metallic=1.0, Roughness=.22))
    droplets(U + V, 9, W, 2, .05, .14, front); hero_lights((0, 0, 3), .95); c = camera((0, -40, 27), (0, -.4, 3.4), 51, 5, 46)
    def f(t): a = math.radians(-9 + 18 * t / 3.7); aim(c, (40 * math.sin(a), -40 * math.cos(a), 27), (0, -.4, 3.4))
    return f, [i / 7 for i in range(27)]

def quarters(m, s=2.0):
    import bmesh; out = []
    for i in range(4):
        g = grape((0, 0, 0), (0, 0, 0), 1, m, 5, True); bm = bmesh.new(); bm.from_mesh(g.data)
        for ax, sg in ((0, 1 if i in (0, 3) else -1), (1, 1 if i in (0, 1) else -1)):
            no = Vector((0, 0, 0)); no[ax] = -sg; r = bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, 0), plane_no=no, clear_outer=True); e = [x for x in r['geom_cut'] if isinstance(x, bmesh.types.BMEdge)]; bmesh.ops.contextual_create(bm, geom=e)
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(g.data); bm.free(); g.name = 'cuarto'; b = g.modifiers.new('b', 'BEVEL'); b.width = .035; b.segments = 3; b.limit_method = 'ANGLE'; b.angle_limit = .9
        for p_ in g.data.polygons: p_.use_smooth = p_.area < .5
        g.scale = (s, s, s); out.append(g)
    return out
def s_ninos():           # una uva pelada y sin pepitas; se abre a lo largo en cuartos
    plate((0, 0, 0), 8.2, mat('nino', Base_Color=hexc('#8FD3C6'), Roughness=.3, Coat_Weight=.5), mat('ribete', Base_Color=hexc('#FFF6E4'), Roughness=.3)); P = peeled_mat(); g = grape((0, 0, 0), (0, 0, 0), 2.0, P, 5); cp = mat('corte', Base_Color=hexc('#D8E27C'), Roughness=.12, Subsurface_Weight=.9, Subsurface_Scale=.8, Coat_Weight=1.0, Coat_Roughness=.05, Transmission_Weight=.2); cp.node_tree.nodes['Principled BSDF'].inputs['Subsurface Radius'].default_value = (.8, .9, .3); Q = quarters(P)
    for o in Q:
        o.data.materials.append(cp)
        for f_ in o.data.polygons: f_.material_index = 1 if f_.area > .5 else 0
    hero_lights((0, 0, 3), 1.0); camera((0, -36, 25), (0, 0, 3.0), 50, 4, 43)
    # la uva tumbada: eje largo (Z local) hacia la cámara en diagonal
    A = (Matrix.Rotation(.35, 4, 'Z') @ Matrix.Rotation(math.pi / 2, 4, 'Y')).to_4x4(); C = Vector((0, 0, 2.4))
    def f(t):
        cut = t >= 2.75; g.matrix_world = Matrix.Translation(C) @ A @ Matrix.Scale(2, 4) if not cut else Matrix.Translation((0, 0, -60)); h, q = seg(t, 2.8, .4), seg(t, 3.3, .55)
        for i, o in enumerate(Q):
            if not cut: o.location = (0, 0, -60); continue
            sx = 1 if i in (0, 3) else -1; sy = 1 if i in (0, 1) else -1    # sx: arriba/abajo (tras tumbarla), sy: detrás/delante
            # 1.º se separan las dos mitades (sy); 2.º cada mitad se abre en dos y los cuartos se tumban con el corte a la vista
            L = A.to_3x3() @ Vector((0, sy, 0)); D = A.to_3x3() @ Vector((0, 0, 1)); base = C + L * (.55 * h); end = Vector((0, 0, .62)) + Vector((2.7 * sx + .4 * sy, 2.0 * sy, 0))
            w = (A.to_3x3() @ Vector((sx, sy, 0))).normalized(); dn = Vector((0, .62, .78)) if sy < 0 else Vector((0, .5, .86)); dn = (dn - D * dn.dot(D)).normalized(); roll = q * math.atan2(w.cross(dn).dot(D), w.dot(dn)); o.matrix_world = Matrix.Translation(base.lerp(end, q) + Vector((0, 0, 1.1 * math.sin(math.pi * q)))) @ Matrix.Rotation(roll, 4, D) @ A @ Matrix.Scale(2, 4)
    return f, [0] + [i / 10 for i in range(27, 42)]

if __name__ == '__main__':
    name, out, pct, spp = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]); os.makedirs(out, exist_ok=True)
    reset(pct=pct, spp=spp); world()
    if name == 'nevera': backdrop(glowc='#3F86A0', dark='#0B2231', table='#1B3B4C')
    else: backdrop()
    f, ts = globals()['s_' + name]()
    if len(sys.argv) > 5: ts = [float(x) for x in sys.argv[5].split(',')]
    for t in ts:
        p_ = os.path.join(out, f'{name}_{int(round(t * 1000)):05d}.png')
        if os.path.exists(p_): continue
        q = time.time(); f(t); bpy.context.view_layer.update(); render(p_); print('OK', name, t, round(time.time() - q, 1), 's', flush=True)
