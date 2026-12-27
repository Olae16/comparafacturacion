# n31 · suquet: piezas 3D propias (cazuela, caldo, rape, patata, picada…). 1 unidad = 1 cm. Usa las utilidades de lib.py
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *
from mathutils.bvhtree import BVHTree
import bmesh
TAU = 2 * math.pi

def ramp(n, src, stops):
    r = n.add('ShaderNodeValToRGB'); e = r.color_ramp.elements
    while len(e) < len(stops): e.new(.5)
    for k, (p, c) in zip(e, stops): k.position = p; k.color = (*(hexc(c) if isinstance(c, str) else (c, c, c)), 1)
    n.ln(src, r.inputs[0]); return r.outputs[0]
def nse(n, tc, scale, det=4, rough=.55, vec=None):
    x = n.add('ShaderNodeTexNoise', i_Scale=scale, i_Detail=det, i_Roughness=rough); n.ln(vec or tc.outputs['Object'], x.inputs['Vector']); return x.outputs[0]
def bump(n, h, st, dist, coat=False):
    b = n.add('ShaderNodeBump', i_Strength=st, i_Distance=dist); n.ln(h, b.inputs['Height']); n.ln(b.outputs[0], n.b.inputs['Normal'])
    if coat: n.ln(b.outputs[0], n.b.inputs['Coat Normal'])

def barro_mat():
    m = mat('barro', Roughness=.42, Coat_Weight=.55, Coat_Roughness=.16); n = NT(m); tc = n.add('ShaderNodeTexCoord')
    a = nse(n, tc, .35, 6); n.ln(ramp(n, a, [(.3, '#8E3D1B'), (.55, '#B5552A'), (.75, '#CB6E3A')]), n.b.inputs['Base Color']); bump(n, nse(n, tc, 3, 6), .12, .08); return m
def patata_mat(raw=False):
    m = mat('patata', Roughness=.38, Subsurface_Weight=.75, Subsurface_Scale=.5, Coat_Weight=.5 if not raw else .25, Coat_Roughness=.12); n = NT(m); n.b.inputs['Subsurface Radius'].default_value = (1, .7, .3); tc = n.add('ShaderNodeTexCoord')
    n.ln(ramp(n, nse(n, tc, 1.1, 6), [(.3, '#E09A2C' if not raw else '#E6C766'), (.6, '#FACB5A' if not raw else '#F3DB8A')]), n.b.inputs['Base Color']); bump(n, nse(n, tc, 5, 8, .7), .35, .07, True); return m
def tenir(n, base, k0=-.9, k1=.35, col='#E8883A', fuerza=.75, ruido=1.3):
    """mancha de caldo: la parte de abajo y las grietas, teñidas (usa el atributo «mancha» de la malla)"""
    at = n.add('ShaderNodeAttribute', attribute_name='mancha'); mx = n.add('ShaderNodeMix', data_type='RGBA'); mx.inputs[7].default_value = (*hexc(col), 1); n.ln(base, mx.inputs[6]); mu = n.add('ShaderNodeMath', operation='MULTIPLY'); mu.inputs[1].default_value = fuerza; n.ln(at.outputs['Fac'], mu.inputs[0]); n.ln(mu.outputs[0], mx.inputs[0]); return mx.outputs[2]
def pez_mat(raw=False):
    """carne blanca: fibras finas, húmeda; el caldo la tiñe por abajo y en las grietas"""
    m = mat('pez', Roughness=.34, Subsurface_Weight=.9 if not raw else .3, Subsurface_Scale=.6, Coat_Weight=.9, Coat_Roughness=.08); n = NT(m); n.b.inputs['Subsurface Radius'].default_value = (1, .75, .55); tc = n.add('ShaderNodeTexCoord')
    mp = n.add('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (6.0, 1.1, 6.0); n.ln(tc.outputs['Object'], mp.inputs['Vector'])
    fib = nse(n, tc, 1.0, 6, .6, mp.outputs[0]); c = [(.25, '#E6D0B2'), (.55, '#F9EFDF')] if not raw else [(.25, '#E3AD9C'), (.6, '#F5DBCF')]
    n.b.inputs['Emission Color'].default_value = (*hexc('#FFDDB4' if not raw else '#F5C4B0'), 1); n.b.inputs['Emission Strength'].default_value = .06 if not raw else .0
    if raw: n.ln(tenir(n, ramp(n, fib, c), col='#C9705F', fuerza=.8), n.b.inputs['Base Color'])
    else:   # veladuras de caldo que resbalan por la carne
        v = n.add('ShaderNodeMix', data_type='RGBA'); v.inputs[7].default_value = (*hexc('#F2A04A'), 1); n.ln(tenir(n, ramp(n, fib, c)), v.inputs[6]); n.ln(ramp(n, nse(n, tc, .85, 5, .6), [(.50, 0.0), (.68, .75)]), v.inputs[0]); n.ln(v.outputs[2], n.b.inputs['Base Color'])
    bump(n, fib, .22, .05, True); return m
def caldo_mat(col=('#BC5206', '#DC7A0E', '#EEA02A'), name='caldo'):
    """caldo con cuerpo: emulsión anaranjada opaca, brillante, con vetas de aceite"""
    m = mat(name, Roughness=.2, Coat_Weight=1.0, Coat_Roughness=.03, Specular_IOR_Level=.5); n = NT(m); n.b.inputs['Subsurface Radius'].default_value = (1, .4, .12); tc = n.add('ShaderNodeTexCoord')
    n.ln(ramp(n, nse(n, tc, .55, 9, .62), [(.3, col[0]), (.52, col[1]), (.72, col[2])]), n.b.inputs['Base Color']); bump(n, nse(n, tc, 5, 5), .1, .04); return m
def simple(name, col, rough=.4, sss=0, coat=0, **k): return mat(name, Base_Color=hexc(col), Roughness=rough, Subsurface_Weight=sss, Subsurface_Scale=.3, Coat_Weight=coat, Coat_Roughness=.1, **k)
def metal_mat(): return mat('metal', Base_Color=(.82, .8, .77), Metallic=1.0, Roughness=.16)
def madera_mat(c=('#8A5427', '#C48A4E'), sx=(1, 8, 8)):
    m = mat('madera', Roughness=.5, Coat_Weight=.15, Coat_Roughness=.3); n = NT(m); tc = n.add('ShaderNodeTexCoord'); mp = n.add('ShaderNodeMapping'); mp.inputs['Scale'].default_value = sx; n.ln(tc.outputs['Object'], mp.inputs['Vector'])
    f = nse(n, tc, .35, 8, .6, mp.outputs[0]); n.ln(ramp(n, f, [(.3, c[0]), (.65, c[1])]), n.b.inputs['Base Color']); bump(n, f, .15, .05); return m

RC = 12.0; ZC = 3.9   # radio de la boca y altura del caldo
def cazuela(m=None):
    m = m or barro_mat()
    p = [(0, .3), (7.5, .3), (8.6, .15), (9.3, .3), (10.6, 1.8), (11.8, 4.2), (12.1, 5.3), (12.55, 5.55), (12.6, 5.9), (12.2, 6.1), (11.75, 5.95), (11.5, 5.4), (11.1, 4.0), (9.9, 1.9), (8.6, .9), (0, .8)]
    b = lathe('cazuela', p, m, 128, 1); out = [b]
    for s in (-1, 1):  # asas de oreja
        V = []; F = []; K = 18; J = 12
        for i in range(K + 1):
            t = i / K; a = -math.pi / 2 + math.pi * t; cx = 11.9 + 1.9 * math.cos(a) * 1.0; cy = 2.9 * math.sin(a); tr = .62 + .16 * abs(math.sin(a))
            d = Vector((math.cos(a) * .7, math.sin(a), 0)).normalized()
            for j in range(J):
                q = TAU * j / J; V.append(((cx + d.x * tr * math.cos(q)) * s, cy + d.y * tr * math.cos(q), 4.85 + tr * .8 * math.sin(q)))
        for i in range(K):
            for j in range(J): F.append((i * J + j, i * J + (j + 1) % J, (i + 1) * J + (j + 1) % J, (i + 1) * J + j))
        out.append(mesh('asa', V, F, m, 1))
    return out

def rock(r, seed, m, flat=.75, name='patata'):
    """patata chascada: casco convexo irregular con caras rotas y cantos suaves"""
    rnd = random.Random(seed); bm = bmesh.new()
    for i in range(13):
        v = Vector((rnd.gauss(0, 1), rnd.gauss(0, 1), rnd.gauss(0, 1))).normalized() * rnd.uniform(.82, 1.05); bm.verts.new((v.x * r * rnd.uniform(1, 1.2), v.y * r, v.z * r * flat))
    g = bmesh.ops.convex_hull(bm, input=bm.verts); bmesh.ops.delete(bm, geom=list({x for x in g['geom_interior'] + g['geom_unused'] if isinstance(x, bmesh.types.BMVert)}), context='VERTS')
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o); me.materials.append(m)
    b = o.modifiers.new('b', 'BEVEL'); b.width = r * .16; b.segments = 3; s = o.modifiers.new('s', 'SUBSURF'); s.levels = s.render_levels = 2; s.subdivision_type = 'SIMPLE'
    t = bpy.data.textures.new('t', 'CLOUDS'); t.noise_scale = r * .45; d = o.modifiers.new('d', 'DISPLACE'); d.texture = t; d.strength = r * .13; d.mid_level = .5; d.texture_coords = 'LOCAL'
    smooth(o); return o

def pieza(m, w=2.0, h=1.5, L=4.0, seed=0, y0=None, y1=None, lam=.66, rel=.30, N=(150, 84), zcal=None):
    """trozo de rape cocido: bloque redondeado con lascas en relieve (escalones solapados en arco). y0/y1: caras de rotura
    (la carne se ha abierto por ahí): fibras y anillos a la vista. zcal: por debajo de esa altura va teñido de caldo"""
    off = Vector((seed * 3.17, seed * 1.31, seed * .77)); A, B = N; V = []; M = []; F = []
    sp = lambda c, e: math.copysign(abs(c) ** e, c)
    arco = lambda x, z: .30 * (x / w) ** 2 * L * .5 + .10 * z
    for i in range(B + 1):
        ph = -math.pi / 2 + math.pi * i / B
        for j in range(A):
            th = TAU * j / A; cx, cy, cz = math.cos(ph), math.sin(ph), 0
            y = sp(math.sin(ph), .62) * L / 2; rr = sp(math.cos(ph), .55); x = rr * sp(math.cos(th), .78) * w; z = rr * sp(math.sin(th), .78) * h
            p = Vector((x, y, z)); g = noise.noise(p * .42 + off) ; p *= 1 + .16 * g; x, y, z = p
            mk = 0; s = y - arco(x, z); q = 1.0; car = 0
            for lim, sg in ((y1, 1), (y0, -1)):
                if lim is not None and (s - lim) * sg > 0:
                    r2 = math.hypot(x / w, z / h); an = r2 * 2.6 + .5 * noise.noise(Vector((x, z, 5)) * .8 + off); fr = an - math.floor(an)
                    y = lim + arco(x, z) + sg * (.34 * fr * (1 if fr < .85 else (1 - fr) / .15) + .13 * noise.noise(Vector((x * 2.1, z * 2.1, 1)) + off) + .26 * noise.noise(Vector((x * .7, z * .7, 2)) + off)); q = 0; car = 1; mk = .35 * max(0, 1 - abs(fr - .92) / .12)
            if q:
                u = s / lam + .55 * noise.noise(Vector((x * .35, y * .35, z * .35)) + off * 2) + .16 * noise.noise(Vector((x * 1.6, y * .5, z * 1.6)) + off); k = math.floor(u); fr = u - k
                am = rel * (.55 + .75 * abs(noise.noise(Vector((k * 1.9, seed * 2.3, .5))) * 2)) ; prof = fr if fr < .86 else (1 - fr) / .14
                d = am * (prof - .5) + .05 * noise.noise(p * 2.4 + off); nn = Vector((x / (w * w), .25 * y / (L * L / 4), z / (h * h))); nn.normalize() if nn.length else None
                x += nn.x * d; y += nn.y * d * .5; z += nn.z * d; mk = .5 * max(0, 1 - abs(fr - .95) / .09)
            V.append((x, y, z)); M.append(mk)
    for i in range(B):
        for j in range(A): k = (j + 1) % A; F.append((i * A + j, i * A + k, (i + 1) * A + k, (i + 1) * A + j))
    o = mesh('pez', V, F, m); at = o.data.attributes.new('mancha', 'FLOAT', 'POINT'); o['_m'] = 1
    zc = zcal if zcal is not None else -h * .55
    for i, (v, k) in enumerate(zip(V, M)): at.data[i].value = min(1, k + max(0, min(1, (zc + .55 * noise.noise(Vector(v) * 1.1 + off) - v[2]) / .7)))
    return o
def empty(loc=(0, 0, 0)): o = bpy.data.objects.new('e', None); bpy.context.collection.objects.link(o); o.location = loc; return o
def hojita(m, w, h, th, seed, curva=.5):
    """lasca suelta: lámina fina, combada, de borde roto, con fibras"""
    off = Vector((seed * 2.1, seed * .7, seed * 1.3)); A = 110; B = 22; V = []; F = []; M = []
    for side in (1, -1):
        for k in range(B + 1):
            for i in range(A):
                a = TAU * i / A; q = max(k / B, .001); ca, sa = math.cos(a), math.sin(a); rx = math.copysign(abs(ca) ** .8, ca); rz = math.copysign(abs(sa) ** .8, sa)
                e = 1 + .20 * noise.noise(Vector((ca * 1.3, sa * 1.3, 0)) + off) + .10 * noise.noise(Vector((ca * 5, sa * 5, 0)) + off) + .05 * noise.noise(Vector((ca * 14, sa * 14, 0)) + off)
                x, z = rx * q * w * e, rz * q * h * e; t = th * (max(0, 1 - q ** 5) ** .5) * (.8 + .5 * noise.noise(Vector((x, z, 3)) * .9 + off))
                y = side * t / 2 + curva * (x / w) ** 2 * .55 + .16 * noise.noise(Vector((x * .8, z * .8, 1)) + off) + side * .035 * noise.noise(Vector((x * 6 + z * 2, z * 1.2, side)) + off)
                V.append((x, y, z)); M.append(.5 * max(0, q - .88) / .12 * (noise.noise(Vector((ca * 2, sa * 2, 4)) + off) > 0))
    n1 = (B + 1) * A
    for s0, fl in ((0, 1), (n1, 0)):
        for k in range(B):
            for i in range(A): j = (i + 1) % A; f = (s0 + k * A + i, s0 + (k + 1) * A + i, s0 + (k + 1) * A + j, s0 + k * A + j); F.append(f if fl else f[::-1])
    for i in range(A): j = (i + 1) % A; F.append((B * A + i, n1 + B * A + i, n1 + B * A + j, B * A + j))
    o = mesh('lasca', V, F, m); at = o.data.attributes.new('mancha', 'FLOAT', 'POINT')
    for i, k in enumerate(M): at.data[i].value = k
    bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(o.data); bm.free(); smooth(o); return o
def abierto(m, seed=0, w=2.2, h=1.6, L=5.0, corta=(-.9, .9), zcal=None, n=5):
    """trozo que se abre: dos bloques de carne y, entre ellos, lascas finas que se separan en abanico. abrir(k 0…1)"""
    e = empty(); a, b = corta; A = pieza(m, w, h, L, seed, None, a, zcal=zcal); B = pieza(m, w, h, L, seed, b, None, zcal=zcal); A.parent = B.parent = e; H = []
    for i in range(n): o = hojita(m, w * (.93 - .03 * abs(i - n / 2))  , h * .96, .46, seed * 7 + i); o.parent = e; H.append(o)
    def abrir(k):
        A.location = (0, -.72 * k, -.1 * k); A.rotation_euler = (.30 * k, 0, -.10 * k); B.location = (0, .72 * k, -.1 * k); B.rotation_euler = (-.30 * k, 0, .14 * k)
        for i, o in enumerate(H):
            u = (i - (n - 1) / 2) / ((n - 1) / 2); o.location = (.10 * math.sin(i * 2.3), u * (.72 + .62 * k), .05 * k + .06 * math.sin(i * 4)); o.rotation_euler = (-u * .30 * k + .05 * math.sin(i * 3) * k, .06 * math.sin(i * 5), .10 * math.sin(i * 1.7) * k)
    abrir(0); return e, abrir

def perejil_picado(n, m, surf, seed=1, rad=10.5, s=(.16, .38)):
    rnd = random.Random(seed); out = []
    for i in range(n):
        a = rnd.uniform(0, TAU); r = rad * math.sqrt(rnd.random()); x, y = r * math.cos(a), r * math.sin(a); k = rnd.uniform(*s); q = rnd.randint(5, 7)
        V = [(k * rnd.uniform(.5, 1.1) * math.cos(TAU * j / q), k * rnd.uniform(.35, .8) * math.sin(TAU * j / q), rnd.uniform(-.05, .1)) for j in range(q)]
        o = mesh('per', V, [tuple(range(q))], m); z, nn = surf(x, y); o.location = (x, y, z + .05); cal = surf.__self__; None if nn else cal.flotar(o); o.rotation_euler = (rnd.uniform(-.35, .35), rnd.uniform(-.35, .35), rnd.uniform(0, 6)); out.append(o)
    return out
def hoja(m, s=1.0, seed=0):
    """hoja de perejil liso: tres foliolos dentados"""
    rnd = random.Random(seed); P = []
    for c, ln in ((-1.05, .8), (0, 1.05), (1.05, .8)):
        for d, r in ((-.42, .55), (-.24, .78), (-.2, .68), (0, 1), (.2, .68), (.24, .78), (.42, .55)):
            a = math.pi / 2 - c + (-d) * -1 * .9; P.append((math.cos(a) * r * ln, math.sin(a) * r * ln))
    P.sort(key=lambda p: -math.atan2(p[1], p[0])); P = [(0, -.25)] + P
    V = [(0, 0, 0)] + [(x * s, y * s, (.10 * math.sin(x * 5) + .13 * (x * x + y * y)) * s) for x, y in P]; o = mesh('hoja', V, [(0, i, i + 1) for i in range(1, len(P))] , m); sd = o.modifiers.new('s', 'SOLIDIFY'); sd.thickness = .04; return o

def adorno(cal, m, L, s=.95):
    """hojas de perejil enteras posadas"""
    for i, (x, y, dz, r) in enumerate(L):
        o = hoja(m, s, i); zz, on = cal.surf(x, y); o.location = (x, y, zz + dz + .12); None if on else cal.flotar(o, dz + .12); o.rotation_euler = (.25 * math.sin(i * 2), .3 * math.cos(i * 3), r)
def migas(cal, m, L, seed=3, n=46):
    """montoncitos de picada: migas de almendra tostada con perejil"""
    rnd = random.Random(seed); M = []
    for i in range(6): o = rock(.17, 50 + i, m[0] if i % 3 else m[1], .8, 'miga'); o.modifiers.clear(); M.append(o); o.location = (0, 0, -50)
    for x, y, z in L:
        for i in range(n):
            a = rnd.uniform(0, TAU); r = abs(rnd.gauss(0, .85)); o = bpy.data.objects.new('miga', rnd.choice(M).data); bpy.context.collection.objects.link(o); k = rnd.uniform(.5, 1.45); o.scale = (k, k, k * .8)
            X, Y = x + r * math.cos(a), y + r * math.sin(a); zz, on = (z, 1) if z else cal.surf(X, Y); dz = .30 * math.exp(-r * r / .7) + .08; o.location = (X, Y, zz + dz); None if on else cal.flotar(o, dz); o.rotation_euler = (rnd.uniform(0, 6), rnd.uniform(0, 6), 0)
class Caldo:
    """superficie del caldo: ondas, borboteo y menisco alrededor de lo que asoma. anim(t) la recalcula"""
    def __init__(s, objs, m, z=ZC, R=None, N=120, amp=.09, boil=0.0):
        s.z = z; s.R = R or (10.9 + (z - 3.9) * .42); s.amp = amp; s.boil = boil; s.objs = objs; s.tilt = (0, 0); s.T = None; s.flota = []; V = []; F = []; idx = {}
        rings = 70; seg = 160; V.append((0, 0, z))
        for k in range(1, rings + 1):
            for i in range(seg): a = TAU * i / seg; r = s.R * k / rings; V.append((r * math.cos(a), r * math.sin(a), z))
        for i in range(seg): F.append((0, 1 + i, 1 + (i + 1) % seg))
        for k in range(rings - 1):
            for i in range(seg): j = (i + 1) % seg; F.append((1 + k * seg + i, 1 + (k + 1) * seg + i, 1 + (k + 1) * seg + j, 1 + k * seg + j))
        s.o = mesh('caldo', V, F, m); s.men = None; s.base = [Vector(v) for v in V]; rnd = random.Random(5); s.bub = [(rnd.uniform(0, TAU), s.R * .93 * math.sqrt(rnd.random()), rnd.random(), rnd.uniform(.5, 1.0)) for _ in range(46)]
    def menisco(s):
        bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); V = []; F = []
        for o in s.objs:
            ev = o.evaluated_get(dg); me = ev.to_mesh(); b = len(V); M = o.matrix_world; V += [M @ v.co for v in me.vertices]; F += [tuple(b + i for i in p.vertices) for p in me.polygons]; ev.to_mesh_clear()
        if not V: s.men = [0] * len(s.base); return
        T = s.T = BVHTree.FromPolygons(V, F); s.men = []
        for v in s.base: q = T.find_nearest(v, 1.4); s.men.append(.26 * math.exp(-(q[3] / .28)) if q[0] else 0)
    def h(s, x, y, t):
        r = math.hypot(x, y); z = s.amp * (noise.noise(Vector((x * .33, y * .33, t * .9))) + .45 * noise.noise(Vector((x * .9 + 7, y * .9, t * 1.7)))) + .16 * math.exp(-(s.R - r) / .3) + s.tilt[0] * x / s.R + s.tilt[1] * y / s.R
        if s.boil:
            for a, rr, ph, k in s.bub:
                u = (t * 1.1 * k + ph) % 1; dx = x - rr * math.cos(a + int(t * 1.1 * k + ph) * 2.4); dy = y - rr * math.sin(a + int(t * 1.1 * k + ph) * 2.4); d2 = dx * dx + dy * dy
                if d2 < 1.2: z += s.boil * k * math.sin(math.pi * min(1, u * 1.15)) * math.exp(-d2 / (.16 * k)) * (1 if u < .87 else 0)
        return z
    def anim(s, t):
        if s.men is None: s.menisco()
        me = s.o.data
        for i, b in enumerate(s.base): me.vertices[i].co.z = b.z + s.h(b.x, b.y, t) + s.men[i]
        me.update()
        for o, x, y, dz in s.flota: o.location.z = s.z + s.h(x, y, t) + dz
    def surf(s, x, y):
        q = s.T.ray_cast(Vector((x, y, 40)), Vector((0, 0, -1))) if s.T else (None,)
        z = s.z + s.h(x, y, 0); return (q[0].z, 1) if q[0] and q[0].z > z else (z, None)
    def flotar(s, o, dz=.05): s.flota.append((o, o.location.x, o.location.y, dz))

def ojos(cal, n, seed=2, objs=()):
    """ojos de aceite sobre el caldo"""
    m = mat('aceite', Base_Color=hexc('#FF9A1E'), Roughness=.05, Coat_Weight=1.0, Transmission_Weight=.3); rnd = random.Random(seed); out = []
    for i in range(n * 3):
        if len(out) >= n: break
        a = rnd.uniform(0, TAU); r = 10.4 * math.sqrt(rnd.random()); k = .08 + .3 * rnd.random() ** 2.5; x, y = r * math.cos(a), r * math.sin(a)
        if cal.surf(x, y)[1]: continue
        bpy.ops.mesh.primitive_uv_sphere_add(segments=20, ring_count=8, radius=1); o = bpy.context.object; smooth(o); o.data.materials.append(m); o.scale = (k, k, k * .16); o.location = (x, y, cal.z + cal.h(x, y, 0) + .01); cal.flotar(o, .01); out.append(o)
    return out

def cuchara(m, L=17, w=2.7, l=3.7):
    """cuchara sopera grande: cazo hondo y mango curvo. Origen en el centro del cazo; el mango sale hacia +Y"""
    V = []; F = []; A = 40; B = 12
    for side in (0, 1):
        for k in range(B + 1):
            for i in range(A):
                a = TAU * i / A; q = k / B; x = w * q * math.cos(a); y = l * q * math.sin(a) * (1.0 if math.sin(a) > 0 else 1.06); z = 1.35 * (q ** 2.2) - 1.35 - side * .13; V.append((x, y, z + .0))
    O = (B + 1) * A
    for k in range(B):
        for i in range(A): j = (i + 1) % A; a_, b_, c_, d_ = k * A + i, (k + 1) * A + i, (k + 1) * A + j, k * A + j; F += [(a_, b_, c_, d_), (O + d_, O + c_, O + b_, O + a_)]
    for i in range(A): j = (i + 1) % A; F.append((B * A + i, O + B * A + i, O + B * A + j, B * A + j))
    o1 = mesh('cuchara', V, F, m, 1); V = []; F = []; K = 26; J = 10
    for i in range(K + 1):
        t = i / K; y = l * .86 + L * t; z = -.1 + 1.6 * math.sin(min(1, t * 1.5) * math.pi / 2) * .9 + 1.2 * t; ww = .95 * (1 - t) ** 5 + .42 + .38 * max(0, t - .45) ** 1.3 * 2; tt = .16
        for j in range(J): q = TAU * j / J; V.append((ww * math.cos(q), y, z + tt * math.sin(q)))
    for i in range(K):
        for j in range(J): F.append((i * J + j, i * J + (j + 1) % J, (i + 1) * J + (j + 1) % J, (i + 1) * J + j))
    F += [tuple(range(J)), tuple(K * J + j for j in range(J))]; o2 = mesh('mango', V, F, m, 1); e = empty(); o1.parent = o2.parent = e; return e, [o1, o2]

def fondo(): return backdrop(y=34, glow=(0, 12), table='#0E4A63', glowc='#1B86A8', dark='#062838', R=18)
def luces(c=(0, 0, 4), k=1.0):
    x, y, z = c
    L = [area((x - 15, y - 9, z + 20), c, 11, 5200 * k, hexc('#FFF6E8'), sy=9), area((x + 7, y + 12, z + 27), c, 7, 7600 * k, hexc('#FFE6BC')), area((x - 7, y + 25, z + 17), c, 5, 2600 * k, hexc('#FFE9C8'), sy=1.6), area((x + 18, y - 10, z + 9), c, 9, 3000 * k, hexc('#FFEFD8')), area((x, y - 26, z + 7), c, 14, 5200 * k, hexc('#FFF6EA'), sy=6)]
    com = bpy.data.collections.new('comida'); me = bpy.data.collections.new('mesa')
    for o in bpy.context.scene.objects:
        if o.type == 'MESH': (me if o.name.split('.')[0] == 'mesa' else com).objects.link(o)
    for l in L: l.light_linking.receiver_collection = com
    t = area((x - 3, y - 2, z + 30), c, 20, 13000 * k, hexc('#DDF4FF')); t.light_linking.receiver_collection = me; return L
def mundo():
    world('#0A2A38', .35, .75); v = bpy.context.scene.view_settings; v.view_transform = 'Khronos PBR Neutral'; v.look = 'None'; v.exposure = EXP
EXP = .10

PATS = [(-7.3, 1.2, 2.2, 3), (-4.6, 5.9, 2.3, 4), (.6, 7.6, 2.2, 5), (5.5, 5.4, 2.4, 6), (8.0, .4, 2.1, 7), (6.0, -4.9, 2.2, 8), (-6.4, -4.6, 2.3, 9), (.2, -8.3, 2.0, 10), (-1.4, 3.2, 1.8, 11), (2.7, -1.6, 1.7, 12), (-9.0, 3.6, 1.5, 13), (8.9, -3.0, 1.4, 14)]
PECES = [(-3.6, -1.1, .5, 1), (3.6, 1.9, -.7, 2), (-7.6, -1.9, 1.4, 3), (2.6, -5.3, .2, 4), (-2.6, -6.4, -.4, 5), (3.3, 5.0, 1.0, 6), (-1.6, 6.3, .2, 7)]
def patatas(m, L=PATS, dz=0):
    out = []
    for x, y, r, s in L: o = rock(r, s, m); o.location = (x, y, ZC - .25 + dz); o.rotation_euler = (s, s * 2.1, s * .7); out.append(o)
    return out
def peces(m, L=PECES, z=None):
    out = []
    for x, y, rz, s in L:
        o = pieza(m, w=1.95, h=1.4, L=4.1, seed=s, y1=(.7 if s % 3 == 0 else None), zcal=-.1, N=(120, 66)); o.location = (x, y, (z if z is not None else ZC) + .35); o.rotation_euler = (.12 * math.sin(s * 3), .2 * math.sin(s * 5), rz); out.append(o)
    return out
