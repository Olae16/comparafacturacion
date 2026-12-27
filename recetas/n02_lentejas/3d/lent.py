# n02 · lentejas: piezas 3D propias (lenteja, chorizo, zanahoria, patata, laurel, caldo con cuerpo…). 1 unidad = 1 cm (lenteja ampliada para que se lea).
import json, time
from base import *
RND = random.Random
def inst(o, n='inst'): q = bpy.data.objects.new(n, o.data); bpy.context.collection.objects.link(q); return q
def poner(o, x, y, z, rx=0, ry=0, rz=0): o.location = (x, y, z); o.rotation_euler = (rx, ry, rz); return o
def nv(x, y, z): return noise.noise(Vector((x, y, z)))

# ---- materiales
LCOC = [(.0, '#7C4412'), (.35, '#A5641C'), (.7, '#C5842E'), (1.0, '#9A6C22')]
LSEC = [(.0, '#6B4A26'), (.4, '#8A6636'), (.75, '#A07C48'), (1.0, '#77652F')]
def lenteja_mat(cols=LCOC, coc=True, name='lenteja'):
    """piel parda, cada una de un tono, con jaspeado fino y el canto más claro; cocida, húmeda y brillante"""
    m = mat(name, Roughness=.34 if coc else .5, Subsurface_Weight=.2 if coc else 0, Subsurface_Scale=.12, Coat_Weight=.9 if coc else .15, Coat_Roughness=.07 if coc else .3, Specular_IOR_Level=.4); n = NT(m); n.b.inputs['Subsurface Radius'].default_value = (1, .5, .2)
    tc = n.add('ShaderNodeTexCoord'); oi = n.add('ShaderNodeObjectInfo'); base = ramp(n, oi.outputs['Random'], cols); mp = n.add('ShaderNodeVectorMath', operation='ADD'); n.ln(tc.outputs['Object'], mp.inputs[0]); n.ln(oi.outputs['Location'], mp.inputs[1])
    f = nse(n, tc, 9, 3, .6, mp.outputs[0]); mx = n.add('ShaderNodeMix', data_type='RGBA', blend_type='MULTIPLY'); mx.inputs[0].default_value = .55; n.ln(base, mx.inputs[6]); n.ln(ramp(n, f, [(.36, '#7A5A3A'), (.52, '#FFFFFF')]), mx.inputs[7])
    at = n.add('ShaderNodeAttribute', attribute_name='canto'); m2 = n.add('ShaderNodeMix', data_type='RGBA'); mu = n.add('ShaderNodeMath', operation='MULTIPLY'); mu.inputs[1].default_value = .5; n.ln(at.outputs['Fac'], mu.inputs[0]); n.ln(mu.outputs[0], m2.inputs[0]); n.ln(mx.outputs[2], m2.inputs[6]); m2.inputs[7].default_value = (*hexc('#D9A65A' if coc else '#B99A66'), 1); n.ln(m2.outputs[2], n.b.inputs['Base Color']); return m
def chorizo_mat():
    m = mat('chorizo', Roughness=.42, Coat_Weight=.32, Coat_Roughness=.09, Specular_IOR_Level=.2, Subsurface_Weight=.1, Subsurface_Scale=.2); n = NT(m); n.b.inputs['Subsurface Radius'].default_value = (1, .3, .15); tc = n.add('ShaderNodeTexCoord'); oi = n.add('ShaderNodeObjectInfo'); mp = n.add('ShaderNodeVectorMath', operation='MULTIPLY_ADD'); mp.inputs[1].default_value = (1, 1, .45); n.ln(tc.outputs['Object'], mp.inputs[0]); cx = n.add('ShaderNodeCombineXYZ'); q = n.add('ShaderNodeMath', operation='MULTIPLY'); q.inputs[1].default_value = 40; n.ln(oi.outputs['Random'], q.inputs[0]); [n.ln(q.outputs[0], cx.inputs[i]) for i in range(3)]; n.ln(cx.outputs[0], mp.inputs[2]); w = mp.outputs[0]
    carne = ramp(n, nse(n, tc, 3.2, 6, .65, w), [(.3, '#7E1706'), (.52, '#A82A0A'), (.72, '#C64214')]); g = nse(n, tc, 1.9, 3, .5, w); g2 = nse(n, tc, 4.6, 2, .5, w); a = n.add('ShaderNodeMath', operation='MAXIMUM'); n.ln(ramp(n, g, [(.60, 0.0), (.64, 1.0)]), a.inputs[0]); n.ln(ramp(n, g2, [(.63, 0.0), (.67, .85)]), a.inputs[1])
    mx = n.add('ShaderNodeMix', data_type='RGBA'); mx.inputs[7].default_value = (*hexc('#E89A58'), 1); n.ln(carne, mx.inputs[6]); at = n.add('ShaderNodeAttribute', attribute_name='piel'); inv = n.add('ShaderNodeMath', operation='SUBTRACT'); inv.inputs[0].default_value = 1; n.ln(at.outputs['Fac'], inv.inputs[1]); fa = n.add('ShaderNodeMath', operation='MULTIPLY'); n.ln(a.outputs[0], fa.inputs[0]); n.ln(inv.outputs[0], fa.inputs[1]); n.ln(fa.outputs[0], mx.inputs[0])
    m2 = n.add('ShaderNodeMix', data_type='RGBA'); m2.inputs[7].default_value = (*hexc('#7E1606'), 1); n.ln(mx.outputs[2], m2.inputs[6]); n.ln(at.outputs['Fac'], m2.inputs[0]); n.ln(m2.outputs[2], n.b.inputs['Base Color']); bump(n, nse(n, tc, 4, 6, .7, w), .3, .06); return m
def zana_mat(coc=True):
    m = mat('zanahoria', Roughness=.34, Subsurface_Weight=.15, Subsurface_Scale=.25, Specular_IOR_Level=.25, Coat_Weight=.45 if coc else .25, Coat_Roughness=.1); n = NT(m); n.b.inputs['Subsurface Radius'].default_value = (1, .45, .1); tc = n.add('ShaderNodeTexCoord'); at = n.add('ShaderNodeAttribute', attribute_name='r'); ns = nse(n, tc, 3, 4); a = n.add('ShaderNodeMath', operation='MULTIPLY_ADD'); a.inputs[1].default_value = .18; n.ln(ns, a.inputs[0]); n.ln(at.outputs['Fac'], a.inputs[2])
    n.ln(ramp(n, a.outputs[0], [(.10, '#EC8A0A'), (.46, '#DC7002'), (.56, '#EE9C1C'), (.64, '#CE6000'), (1.0, '#BC5200')]), n.b.inputs['Base Color']); bump(n, ns, .2, .05); return m
def verde_mat(name='pimiento', c=('#3C6414', '#6B8C22'), sss=.2): m = mat(name, Roughness=.3, Subsurface_Weight=sss, Subsurface_Scale=.2, Coat_Weight=.6, Coat_Roughness=.12); n = NT(m); tc = n.add('ShaderNodeTexCoord'); n.ln(ramp(n, nse(n, tc, 1.4, 4), [(.3, c[0]), (.65, c[1])]), n.b.inputs['Base Color']); return m
def caldo_l(col=('#8A3606', '#AC4E0A', '#C96E16'), name='caldol', rough=.17):
    """caldo de pimentón y chorizo: anaranjado, con cuerpo y brillo de aceite"""
    m = mat(name, Roughness=rough, Coat_Weight=.8, Coat_Roughness=.03, Specular_IOR_Level=.4); n = NT(m); tc = n.add('ShaderNodeTexCoord'); a = ramp(n, nse(n, tc, .45, 8, .62), [(.3, col[0]), (.52, col[1]), (.74, col[2])])
    n.ln(a, n.b.inputs['Base Color']); bump(n, nse(n, tc, 3.5, 4), .08, .05, True); return m
def loza(): return mat('loza', Base_Color=hexc('#F4EFE2'), Roughness=.18, Coat_Weight=.8, Coat_Roughness=.05)

def patata_l():
    m = patata_mat(); r = [x for x in m.node_tree.nodes if x.type == 'VALTORGB'][0].color_ramp.elements; r[0].color = (*hexc('#CF8420'), 1); r[1].color = (*hexc('#EDB048'), 1); m.node_tree.nodes['Principled BSDF'].inputs['Subsurface Weight'].default_value = .45; return m
def barro_l():
    m = mat('barrol', Roughness=.45, Coat_Weight=.75, Coat_Roughness=.12); n = NT(m); tc = n.add('ShaderNodeTexCoord'); n.ln(ramp(n, nse(n, tc, .35, 6), [(.3, '#5E2410'), (.55, '#7E3418'), (.75, '#9A4A22')]), n.b.inputs['Base Color']); bump(n, nse(n, tc, 3, 6), .14, .08); return m

# ---- piezas
def lenteja(m, seed=0, R=.55, g=.25, coc=True):
    """disco biconvexo con canto marcado, algo irregular"""
    off = seed * 3.7; A, B = 28, 7; V = [(0, 0, g)]; F = []; C = [0.]
    for side in (1, -1):
        for k in range(1, B + 1):
            if side < 0 and k == B: break
            q = math.sin(math.pi / 2 * k / B); z = side * g * max(0, 1 - q ** 2.4) ** .72
            for i in range(A):
                a = TAU * i / A; r = R * q * (1 + .06 * nv(math.cos(a) * .9 + off, math.sin(a) * .9, .3)); V.append((r * math.cos(a), r * math.sin(a), z + (.05 * nv(r * 2 * math.cos(a) + off, r * 2 * math.sin(a), side) if coc else 0) * (1 - q ** 4))); C.append(max(0, (q - .9) / .1))
    V.append((0, 0, -g)); C.append(0.); top = lambda k, i: 1 + (k - 1) * A + i % A; bot = lambda k, i: top(B, i) if k == B else 1 + B * A + (k - 1) * A + i % A; last = len(V) - 1
    for i in range(A):
        F += [(0, top(1, i), top(1, i + 1)), (last, bot(1, i + 1), bot(1, i))]
        for k in range(1, B): F += [(top(k, i), top(k + 1, i), top(k + 1, i + 1), top(k, i + 1)), (bot(k, i), bot(k, i + 1), bot(k + 1, i + 1), bot(k + 1, i))]
    o = mesh('lenteja', V, F, m); at = o.data.attributes.new('canto', 'FLOAT', 'POINT')
    for i, c in enumerate(C): at.data[i].value = c
    return o
def rodaja(m, R=1.55, th=.62, seed=0, attr='piel', rug=.05, cup=.08, ov=1.0):
    """rodaja con cantos redondeados: chorizo (attr piel) o zanahoria (attr r)"""
    off = seed * 2.3; A, B = 72, 12; P = [(R * k / B * .93, th / 2) for k in range(1, B)] + [(R * .965, th / 2 - .02), (R * .995, th / 2 - .09), (R, 0), (R * .995, -th / 2 + .09), (R * .965, -th / 2 + .02)] + [(R * k / B * .93, -th / 2) for k in range(B - 1, 0, -1)]
    V = [(0, 0, th / 2)]; C = [0.]; n = len(P)
    for j, (r, z) in enumerate(P):
        for i in range(A):
            a = TAU * i / A; q = r / R; e = 1 + rug * nv(math.cos(a) * 1.6 + off, math.sin(a) * 1.6, 1) + rug * .5 * nv(math.cos(a) * 6 + off, math.sin(a) * 6, 2) * q; x, y = r * e * math.cos(a) * ov, r * e * math.sin(a)
            s = 1 if z > 0 else -1; V.append((x, y, z + (.05 * nv(x * 1.7 + off, y * 1.7, s) + .03 * nv(x * 5 + off, y * 5, s)) * (q < .97) + cup * (q * q) * .6)); C.append((1. if q > .955 else 0.) if attr == 'piel' else q)
    V.append((0, 0, -th / 2)); C.append(0.); L = len(V) - 1; F = [(0, 1 + i, 1 + (i + 1) % A) for i in range(A)] + [(L, 1 + (n - 1) * A + (i + 1) % A, 1 + (n - 1) * A + i) for i in range(A)]
    for j in range(n - 1):
        for i in range(A): k = (i + 1) % A; F.append((1 + j * A + i, 1 + (j + 1) * A + i, 1 + (j + 1) * A + k, 1 + j * A + k))
    o = mesh('rodaja', V, F, m); at = o.data.attributes.new(attr, 'FLOAT', 'POINT')
    for i, c in enumerate(C): at.data[i].value = c
    return o
def cubo(m, sx, sy, sz, seed=0, curva=0, name='dado'):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); bmesh.ops.bevel(bm, geom=bm.edges[:], offset=.14, segments=3, affect='EDGES', profile=.6); bmesh.ops.subdivide_edges(bm, edges=[e for e in bm.edges if e.calc_length() > .5], cuts=3, use_grid_fill=True)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o); me.materials.append(m)
    for v in me.vertices: x, y, z = v.co; k = 1 + .22 * nv(x * 1.5 + seed * 3, y * 1.5, z * 1.5 + seed); v.co = (x * sx * k, y * sy * k, z * sz * k + curva * (x * x) * sx)
    return smooth(o)
def laurel(m, L=5.2, W=1.25, seed=0):
    V = []; F = []; N = 26; K = 10
    for i in range(N + 1):
        t = i / N; w = W * (math.sin(math.pi * t ** .85) ** .8) * (1 + .05 * math.sin(t * 40)); y = (t - .5) * L
        for j in range(K + 1): u = j / K * 2 - 1; V.append((u * w, y, .28 * u * u * w + .35 * math.sin(t * 3 + seed) + .05 * math.sin(t * 46 + abs(u) * 5) * abs(u) + (.09 * math.exp(-(u / .08) ** 2))))
    for i in range(N):
        for j in range(K): F.append((i * (K + 1) + j, i * (K + 1) + j + 1, (i + 1) * (K + 1) + j + 1, (i + 1) * (K + 1) + j))
    o = mesh('laurel', V, F, m); s = o.modifiers.new('s', 'SOLIDIFY'); s.thickness = .05; q = o.modifiers.new('q', 'SUBSURF'); q.levels = q.render_levels = 1; return o

# ---- física: se dejan caer de verdad (Bullet) y se guardan las posiciones
CACHE = os.path.join(HERE, 'sim'); os.makedirs(CACHE, exist_ok=True)
def simular(nombre, activos, pasivos, cuadros=130, guardar=None, fric=.5):
    """activos: objetos ya colocados en el aire. Devuelve (y guarda) la lista de matrices finales, o todas si guardar='todo'"""
    p = f'{CACHE}/{nombre}.json'
    if os.path.exists(p): return json.load(open(p))
    sc = bpy.context.scene; bpy.ops.rigidbody.world_add(); rw = sc.rigidbody_world; rw.substeps_per_frame = 12; rw.solver_iterations = 14; rw.point_cache.frame_end = cuadros + 5; sc.gravity = (0, 0, -98); sc.render.fps = 30; sc.frame_start = 1; sc.frame_end = cuadros + 5
    def rb(o, ty, sh):
        bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o; bpy.ops.rigidbody.object_add(); r = o.rigid_body; r.type = ty; r.collision_shape = sh; r.friction = fric; r.restitution = .02; r.use_margin = True; r.collision_margin = .015
        if ty == 'ACTIVE': r.linear_damping = .25; r.angular_damping = .45; r.mass = 1
    # dobles de baja resolución: con la malla fina, la física tarda minutos
    dg = bpy.context.evaluated_depsgraph_get(); bpy.context.view_layer.update(); H = {}; orig = activos; activos = []
    for o in orig:
        k = o.data.name
        if k not in H:
            ev = o.evaluated_get(dg); me = ev.to_mesh(); P = [v.co.copy() for v in me.vertices]; ev.to_mesh_clear(); I = set()
            for a in range(10):
                for zz in (-1.3, -.35, .35, 1.3): d = Vector((math.cos(TAU * a / 10), math.sin(TAU * a / 10), zz)); I.add(max(range(len(P)), key=lambda i: P[i].dot(d)))
            for s in (1, -1): I.add(max(range(len(P)), key=lambda i: P[i].z * s))
            bm = bmesh.new(); [bm.verts.new(P[i]) for i in I]; bmesh.ops.convex_hull(bm, input=bm.verts); q = bpy.data.meshes.new('doble'); bm.to_mesh(q); bm.free(); H[k] = q
        q = bpy.data.objects.new('doble', H[k]); bpy.context.collection.objects.link(q); q.matrix_world = o.matrix_world.copy(); activos.append(q)
    ocultos = [o for o in bpy.data.objects if o not in activos and o not in pasivos]
    for o in ocultos: o.hide_viewport = True
    for o in pasivos: rb(o, 'PASSIVE', 'MESH')
    for o in activos: rb(o, 'ACTIVE', 'CONVEX_HULL')
    T = []
    for f in range(1, cuadros + 1):
        sc.frame_set(f)
        if guardar == 'todo' or f == cuadros: dg = bpy.context.evaluated_depsgraph_get(); T.append([[round(c, 4) for r in o.evaluated_get(dg).matrix_world for c in r] for o in activos])
    out = T if guardar == 'todo' else T[-1]; json.dump(out, open(p, 'w')); bpy.ops.rigidbody.world_remove(); sc.frame_set(1); [bpy.data.objects.remove(o) for o in activos]
    for o in ocultos: o.hide_viewport = False
    return out
def M4(l): return Matrix([l[i:i + 4] for i in range(0, 16, 4)])

ZL = 4.5    # nivel del caldo
CHOR = [(-4.6, 2.6), (3.7, 4.6), (6.0, -1.2), (-2.4, -5.0), (.2, 1.0), (-7.6, -1.6), (2.8, -6.4), (-1.2, 7.2)]
ZAN = [(-1.9, 4.4), (4.4, 1.2), (-5.2, -3.6), (1.4, -3.4), (7.6, 3.0), (-7.4, 3.2), (.4, -8.0), (5.6, -5.0), (-3.2, -.8)]
PAT = [(1.6, 7.6), (-4.9, 6.2), (7.2, .8), (-.4, -6.0), (-7.8, .6), (4.2, -2.6)]
def mats(): return dict(l=lenteja_mat(), c=chorizo_mat(), z=zana_mat(), p=patata_l(), v=verde_mat(), la=verde_mat('laurel', ('#4E5F1E', '#7C8A34'), 0), n=cubo)
def guiso(MT, n=820, nombre='olla', piso=2.9, R=10.7, lentejas=True, chor=CHOR, zan=ZAN, pat=PAT, pim=30, nivel=ZL):
    """lentejas, chorizo, zanahoria, patata y pimiento posados de verdad; devuelve {'l': [...], 'c': [...]…}"""
    r = RND(7); G = dict(l=[], c=[], z=[], p=[], v=[]); proto = [lenteja(MT['l'], i) for i in range(5)]; [poner(o, 0, 0, -80) for o in proto]
    def aire(o, x, y, z): return poner(o, x, y, z, r.uniform(-.5, .5), r.uniform(-.5, .5), r.uniform(0, 6))
    for i in range(n): a, q = r.uniform(0, TAU), (R - .7) * math.sqrt(r.random()); k = r.uniform(.86, 1.12); o = inst(proto[i % 5], 'len'); o.scale = (k,) * 3; aire(o, q * math.cos(a), q * math.sin(a), piso + .5 + 9 * i / n); G['l'].append(o)
    for i, (x, y) in enumerate(pat): o = rock(r.uniform(1.25, 1.6), 20 + i, MT['p']); G['p'].append(aire(o, x, y, piso + 8 + .3 * i))
    for i, (x, y) in enumerate(zan): o = rodaja(MT['z'], r.uniform(.95, 1.25), .6, 40 + i, 'r', .05, 0); G['z'].append(aire(o, x, y, piso + 11 + .2 * i))
    for i in range(pim): a, q = r.uniform(0, TAU), (R - 1) * math.sqrt(r.random()); o = cubo(MT['v'],   .85, .62, .24, i, .25); G['v'].append(aire(o, q * math.cos(a), q * math.sin(a), piso + 12 + .05 * i))
    for i, (x, y) in enumerate(chor): o = rodaja(MT['c'], r.uniform(1.5, 1.75), .66, i, 'piel', .07, .12, 1.06); G['c'].append(aire(o, x, y, piso + 14 + .3 * i))
    todo = [o for k in 'lpzvc' for o in G[k]]
    f = CACHE + '/' + nombre + '.json'
    if not os.path.exists(f):
        cu = lathe('cubeta', [(0, piso), (R * .8, piso), (R, piso + .7), (R + .25, piso + 4), (R + .3, piso + 30)], None, 64, 0); simular(nombre, todo, [cu]); bpy.data.objects.remove(cu)
    for o, l in zip(todo, json.load(open(f))): o.rotation_mode = 'XYZ'; o.matrix_world = M4(l)
    # el nivel del caldo queda justo por debajo de la capa de arriba: las lentejas asoman una a una
    alto = {}
    for o in G['l']: k = (round(o.location.x / 1.1), round(o.location.y / 1.1)); alto[k] = max(alto.get(k, -99), o.location.z)
    q = sorted(alto.values()); dz = nivel - q[int(len(q) * .46)]
    for o in todo: o.location.z += dz
    G['todo'] = todo; return G
def flota(G, cal, z0=None):
    """el guiso respira con el caldo: cada pieza sigue la ola"""
    B = [(o, o.location.copy(), o.rotation_euler.copy(), i * 1.7) for i, o in enumerate(G['todo'])]
    def f(t, k=1.0, dz=0, g=0):
        c, s = math.cos(g), math.sin(g)
        for o, p, e, ph in B:
            x, y = p.x * c - p.y * s, p.x * s + p.y * c; o.location = (x, y, p.z + dz + (cal.h(x, y, t) if cal else 0) * .8 * k); o.rotation_euler = (e.x + .05 * k * math.sin(t * 2.1 + ph), e.y + .05 * k * math.cos(t * 1.8 + ph), e.z + g)
    return f

def cargada(MT, C, esc=1.0):
    """cuchara colmada: lentejas, una rodaja de chorizo y una de zanahoria, asentadas con física"""
    S, ob = cuchara(metal_mat(), L=8.6, w=2.7, l=3.7); r = RND(3); proto = [lenteja(MT['l'], i) for i in range(5)]; [poner(o, 0, 0, -80) for o in proto]; L = []
    for i in range(135): k = r.uniform(.88, 1.1); o = inst(proto[i % 5], 'len'); o.scale = (k,) * 3; a, q = r.uniform(0, TAU), math.sqrt(r.random()); L.append(poner(o, 1.9 * q * math.cos(a), 2.7 * q * math.sin(a), .6 + 9 * i / 135, r.uniform(-.6, .6), r.uniform(-.6, .6), r.uniform(0, 6)))
    z = rodaja(MT['z'], 1.12, .58, 61, 'r', .05, 0); poner(z, .9, 1.5, 11, .3, .2, 0); c = rodaja(MT['c'], 1.6, .66, 3, 'piel', .07, .12, 1.06); poner(c, -.35, -.9, 12.5, .5, -.25, .5); L += [z, c]
    f = CACHE + '/cuchara.json'
    if not os.path.exists(f):
        bpy.context.view_layer.update(); simular('cuchara', L, [ob[0], ob[1]], 90, fric=.9)
    out = []
    for o, l in zip(L, json.load(open(f))):
        m = M4(l); p = m.translation
        if p.z < -1.5 or (p.x / 2.95) ** 2 + (p.y / 4.0) ** 2 > 1: bpy.data.objects.remove(o); continue
        o.matrix_world = m; o.parent = S; out.append(o)
    j = Caldo([], C, z=-.12, R=2.52, amp=.02); j.anim(0); j.o.parent = S; j.o.scale = (1, 1.38, 1); S['n'] = len(out); return S, j, out
def hilo(m, n=26, seg=12):
    """caldo que cae de la cuchara: hilo que adelgaza y se rompe en gotas"""
    ch = mesh('hilo', [(0, 0, 0)] * (n * seg), [(i * seg + j, i * seg + (j + 1) % seg, (i + 1) * seg + (j + 1) % seg, (i + 1) * seg + j) for i in range(n - 1) for j in range(seg)], m)
    def f(p, z1, t, r=.3, on=1.0, cuello=1.5):
        me = ch.data; L = p[2] - z1
        for i in range(n):
            u = i / (n - 1); z = p[2] - L * u; rr = on * r * (cuello * math.exp(-u * 9) + (.62 - .2 * u) * (1 + .5 * math.sin(u * 13 - t * 21) * u) + 1.1 * math.exp(-(1 - u) * 16)); x = p[0] + .05 * math.sin(u * 6 - t * 9) * u
            for j in range(seg): q = TAU * j / seg; me.vertices[i * seg + j].co = (x + rr * math.cos(q), p[1] + rr * math.sin(q), z)
        me.update()
    return ch, f
def plato_hondo():
    p = [(0, .25), (6.2, .25), (6.6, 0), (7.1, .1), (7.4, .5), (9.6, 2.2), (11.2, 4.3), (13.6, 5.35), (15.6, 5.75), (15.8, 5.95), (15.5, 6.08), (13.5, 5.7), (11.0, 4.75), (10.6, 4.3), (9.0, 2.5), (7.2, 1.1), (0, .8)]
    o = lathe('plato', p, loza(), 160, 1); az = mat('ribete', Base_Color=hexc('#1F4FA0'), Roughness=.2, Coat_Weight=.8); b = lathe('ribete', [(14.75, 5.93), (15.1, 6.02), (15.5, 6.1), (15.75, 6.0), (15.55, 6.12), (15.1, 6.06), (14.75, 5.96)], az, 160, 0); return [o, b]
def fondo_v(): return backdrop(y=34, glow=(0, 13), table='#1D5A46', glowc='#3E8E6E', dark='#0E3427', R=18)
CAMA = ((0, -47, 38), (0, 0, 7.1), 38.8)
def escena_olla(n=820, recip='barro'):
    MT = mats(); C = caldo_l(); R = 10.7
    if recip == 'barro': cazuela(barro_l()); cal = Caldo([], C, z=ZL, R=11.25, amp=.06, boil=.05)
    else: plato_hondo(); cal = Caldo([], C, z=ZL, R=10.95, amp=.05, boil=.0)
    G = guiso(MT, n); la = laurel(MT['la'], 4.6, .95, 1); poner(la, -5.6, 5.0, ZL + .75, .15, -.2, .9); G['todo'].append(la)
    aceite(cal, 46); cal.anim(0); return dict(MT=MT, C=C, cal=cal, G=G, mv=flota(G, cal))
def aceite(cal, n, R=10.2, seed=2, big=1.0):
    m = mat('aceitel', Base_Color=hexc('#F08A12'), Roughness=.08, Coat_Weight=1.0, Coat_Roughness=.03); rnd = RND(seed)
    bpy.ops.mesh.primitive_uv_sphere_add(segments=20, ring_count=8, radius=1); b = smooth(bpy.context.object); b.data.materials.append(m); b.location = (0, 0, -80)
    for i in range(n): a = rnd.uniform(0, TAU); r = R * math.sqrt(rnd.random()); k = big * (.1 + .28 * rnd.random() ** 2.5); o = inst(b, 'ojo'); o.scale = (k, k, k * .16); x, y = r * math.cos(a), r * math.sin(a); o.location = (x, y, cal.z); cal.flotar(o, .015)
if __name__ == '__main__':
    v, out, pct, spp = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]); reset(pct=pct, spp=spp); mundo(); fondo_v(); t0 = time.time()
    if v == 'a':
        D = escena_olla(820, 'barro'); S, j, L = cargada(D['MT'], D['C']); S.scale = (1.34,) * 3; poner(S, -.9, -1.6, 10.7, .18, .04, -.8); h, fh = hilo(D['C']); bpy.context.view_layer.update(); q = S.matrix_world @ Vector((-1.5, -3.2, -.35)); fh(q, ZL, .4); luces((0, 0, 4)); camera(*CAMA, 8, None)
    else:
        D = escena_olla(820, 'loza'); S, j, L = cargada(D['MT'], D['C']); S.scale = (1.3,) * 3; poner(S, 0, -2.5, 11.8, .1, .05, -1.35); h, fh = hilo(D['C']); bpy.context.view_layer.update(); q = S.matrix_world @ Vector((-1.5, -3.2, -.35)); fh(q, ZL, .4); luces((0, 0, 4)); camera((0, -54, 27), (0, 0, 7.4), 33, 8, None)
    print('montado', round(time.time() - t0, 1), S['n']); D['mv'](0); render(out); print('hecho', round(time.time() - t0, 1))
