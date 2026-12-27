# idea_cebolla · tortilla de patatas 3D propia (Blender/Cycles, en local). 1 unidad = 1 cm. lib.py: utilidades de otros reels
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *
import numpy as np, cv2
RT, HT, ZP = 10.8, 5.5, .75      # radio y alto de la tortilla; altura del plato
SS = float(os.environ.get('SS', 0))
TX = os.path.join(os.path.dirname(HERE), 'build', 'tex')
def ramp(n, src, stops):
    r = n.add('ShaderNodeValToRGB'); e = r.color_ramp.elements
    while len(e) < len(stops): e.new(.5)
    for k, (p, c) in zip(e, stops): k.position = p; k.color = (*(hexc(c) if isinstance(c, str) else (c, c, c)), 1)
    n.ln(src, r.inputs[0]); return r.outputs[0]
def nse(n, tc, sc, det=4, ro=.55): x = n.add('ShaderNodeTexNoise', i_Scale=sc, i_Detail=det, i_Roughness=ro); n.ln(tc.outputs['Object'], x.inputs['Vector']); return x.outputs[0]
def mixc(n, f, a, b):
    m = n.add('ShaderNodeMix', data_type='RGBA')
    for s, i in ((a, 6), (b, 7)):
        if isinstance(s, str): m.inputs[i].default_value = (*hexc(s), 1)
        else: n.ln(s, m.inputs[i])
    if isinstance(f, float): m.inputs[0].default_value = f
    else: n.ln(f, m.inputs[0])
    return m.outputs[2]
def bump(n, h, st, d, prev=None):
    b = n.add('ShaderNodeBump', i_Strength=st, i_Distance=d); n.ln(h, b.inputs['Height'])
    if prev: n.ln(prev, b.inputs['Normal'])
    return b.outputs[0]
def piel_mat():
    m = mat('piel', Roughness=.5, Coat_Weight=.45, Coat_Roughness=.14); n = NT(m); tc = n.add('ShaderNodeTexCoord')
    base = ramp(n, nse(n, tc, .30, 6, .6), [(.30, '#F2BE22'), (.45, '#E5A312'), (.58, '#CB800C'), (.72, '#A0560A')])
    tost = ramp(n, nse(n, tc, .5, 6, .58), [(.50, 0.), (.72, .7)]); c = mixc(n, tost, base, '#9C4E0E')
    at = n.add('ShaderNodeAttribute', attribute_name='canto'); c = mixc(n, at.outputs['Fac'], c, mixc(n, ramp(n, nse(n, tc, .9, 6), [(.4, 0.), (.7, .7)]), '#F6C443', '#DC8F1E'))
    n.ln(c, n.b.inputs['Base Color'])
    v = n.add('ShaderNodeTexVoronoi', i_Scale=.42, feature='SMOOTH_F1'); v.inputs['Smoothness'].default_value = .35; n.ln(tc.outputs['Object'], v.inputs['Vector'])
    b = bump(n, v.outputs[0], .55, .5); b = bump(n, nse(n, tc, 1.6, 8, .65), .5, .2, b); b = bump(n, nse(n, tc, 9, 4), .16, .03, b); n.ln(b, n.b.inputs['Normal']); n.ln(b, n.b.inputs['Coat Normal']); return m
def corte_mat(t):
    m = mat('corte_' + t, Subsurface_Weight=SS, Subsurface_Scale=.22, Coat_Weight=.65, Coat_Roughness=.1); n = NT(m); n.b.inputs['Subsurface Radius'].default_value = (1, .6, .2); uv = n.add('ShaderNodeUVMap')
    def im(s, nc=True):
        i = n.add('ShaderNodeTexImage'); i.image = bpy.data.images.load(f'{TX}/{t}_{s}.png', check_existing=True); i.extension = 'EXTEND'
        if nc: i.image.colorspace_settings.name = 'Non-Color'
        n.ln(uv.outputs[0], i.inputs[0]); return i.outputs[0]
    at = n.add('ShaderNodeAttribute', attribute_name='huevo'); inv = n.add('ShaderNodeMath', operation='SUBTRACT'); inv.inputs[0].default_value = 1; n.ln(at.outputs['Fac'], inv.inputs[1])
    n.ln(mixc(n, at.outputs['Fac'], im('c', False), '#FBB51E'), n.b.inputs['Base Color']); n.ln(ramp(n, im('r'), [(0, .14), (.4, .42)]), n.b.inputs['Roughness'])
    b = n.add('ShaderNodeBump', i_Distance=.07); n.ln(inv.outputs[0], b.inputs['Strength']); n.ln(im('h'), b.inputs['Height']); n.ln(b.outputs[0], n.b.inputs['Normal']); n.ln(b.outputs[0], n.b.inputs['Coat Normal']); return m
def huevo_mat(): return mat('huevo', Base_Color=hexc('#FBB51E'), Roughness=.16, Subsurface_Weight=SS, Subsurface_Scale=.3, Coat_Weight=1.0, Coat_Roughness=.05)
def cebolla_mat():
    m = mat('ceb', Roughness=.2, Subsurface_Weight=SS, Subsurface_Scale=.2, Coat_Weight=1.0, Coat_Roughness=.06); n = NT(m); n.b.inputs['Subsurface Radius'].default_value = (1, .5, .15); tc = n.add('ShaderNodeTexCoord'); n.ln(ramp(n, nse(n, tc, 2.2, 4), [(.3, '#C67A1E'), (.55, '#DE9C38'), (.75, '#F2C468')]), n.b.inputs['Base Color']); return m
def patata_mat():
    m = mat('pat', Roughness=.34, Subsurface_Weight=SS, Subsurface_Scale=.25, Coat_Weight=.5, Coat_Roughness=.12); n = NT(m); n.b.inputs['Subsurface Radius'].default_value = (1, .7, .3); tc = n.add('ShaderNodeTexCoord'); n.ln(ramp(n, nse(n, tc, 1.3, 5), [(.3, '#F0CE72'), (.7, '#FAE7AC')]), n.b.inputs['Base Color']); return m
def plato_mat():
    m = mat('plato', Roughness=.25, Coat_Weight=.6, Coat_Roughness=.06); n = NT(m); tc = n.add('ShaderNodeTexCoord'); g = n.add('ShaderNodeVectorMath', operation='MULTIPLY'); g.inputs[1].default_value = (1 / 13, 1 / 13, 0); n.ln(tc.outputs['Object'], g.inputs[0]); l = n.add('ShaderNodeVectorMath', operation='LENGTH'); n.ln(g.outputs[0], l.inputs[0])
    n.ln(ramp(n, l.outputs['Value'], [(0, '#EFE6D6'), (.905, '#EFE6D6'), (.915, '#2F5D7C'), (.945, '#2F5D7C'), (.955, '#EFE6D6')]), n.b.inputs['Base Color']); return m
def plato(m, R=13.0):
    f = R / 14.2; p = [(0, .55), (8.4, .55), (9.4, .62), (10.6, .95), (13.7, 1.55), (14.1, 1.68), (14.2, 1.55), (14.0, 1.4), (10.8, .62), (9.2, .1), (8.6, 0), (0, .05)]
    return lathe('plato', [(r * f, z) for r, z in p], m, 160, 2)
# perfil: arriba casi plano con el canto redondo; abajo, más recogido
def und(x, y): return .16 * noise.noise(Vector((x * .28, y * .28, 3))) + .07 * noise.noise(Vector((x * .8, y * .8, 9)))
def perfil(r):
    q = min(1, r / RT); e = max(0, 1 - q ** 6.5) ** .5; zm = HT * .46; return zm - (zm) * max(0, 1 - q ** 9) ** .45, zm + (HT - zm) * e + .28 * (1 - q * q)
def rad(a): return 1 + .012 * math.sin(a * 3 + 1) + .008 * math.sin(a * 7)
def rs(n): u = np.linspace(0, 1, n); return RT * (1 - (1 - u) ** 2.2)
class Corte:
    """cara del corte: rejilla con relieve; por ella resbalan lenguas de huevo jugoso (k 0…1)"""
    def __init__(s, t, a, lado, mt, seed=0, leng=None):
        s.a = a; s.lado = lado; hg = cv2.imread(f'{TX}/{t}_h.png', -1).astype(float) / 65535; NR, NZ = 340, 96; s.NR, s.NZ = NR, NZ; R = np.linspace(0, 1, NR); R = RT * (1 - (1 - R) ** 1.35); V = np.linspace(0, 1, NZ)
        ca, sa = math.cos(a), math.sin(a); P = np.zeros((NR, NZ, 3)); UV = np.zeros((NR, NZ, 2)); n = np.array([sa, -ca, 0]) * lado; s.n = n; sg = lado
        for i, r in enumerate(R):
            z0, z1 = perfil(r); r2 = r * rad(a); x, y = r2 * ca, r2 * sa; z1 += und(x, y); P[i, :, 0] = x; P[i, :, 1] = y; P[i, :, 2] = z0 + (z1 - z0) * V; UV[i, :, 0] = .5 + sg * r / (2 * RT) * .96; UV[i, :, 1] = V
        H = cv2.remap(hg.astype(np.float32), (UV[..., 0] * (hg.shape[1] - 1)).astype(np.float32), ((1 - UV[..., 1]) * (hg.shape[0] - 1)).astype(np.float32), cv2.INTER_AREA if 0 else cv2.INTER_LINEAR); H = cv2.GaussianBlur(H, (0, 0), 1.0)
        bd = np.minimum(np.minimum(V, 1 - V)[None] / .05, ((RT - R) / .35)[:, None]).clip(0, 1); s.P = P + n * ((H - .35) * .34 * bd)[..., None]; s.R = R; s.V = V; s.bd = bd
        F = [(i * NZ + j, (i + 1) * NZ + j, (i + 1) * NZ + j + 1, i * NZ + j + 1)[::lado] for i in range(NR - 1) for j in range(NZ - 1)]
        s.o = mesh('corte', [tuple(v) for v in s.P.reshape(-1, 3)], F, mt); uv = s.o.data.uv_layers.new(name='UVMap'); li = np.array([l.vertex_index for l in s.o.data.loops]); uv.data.foreach_set('uv', UV.reshape(-1, 2)[li].ravel())
        s.at = s.o.data.attributes.new('huevo', 'FLOAT', 'POINT'); s.at.data.foreach_set('value', np.zeros(NR * NZ)); s.L = leng or []
    def huevo(s, k):
        """lenguas: (r, v de salida, ancho cm, retraso)"""
        T = np.zeros((s.NR, s.NZ)); Z = s.P[..., 2]
        for r, v, w, d in s.L:
            q = max(0, min(1, (k - d) / (1 - d + 1e-6))); q = 1 - (1 - q) ** 2
            if q <= 0: continue
            zt = v * HT; zb = zt - q * (zt + .1); rr = (s.R[:, None] - r - .10 * np.sin(Z * 2.1 + r * 5)); wd = w * (1.05 - .4 * np.clip((zt - Z) / 1.6, 0, 1)) * (1 + .45 * np.exp(-((Z - zb - .3) / .35) ** 2)) * (1 + .10 * np.sin(Z * 4 + r * 9))
            fr = np.clip(1 - (rr / wd) ** 2, 0, 1); ar = np.clip((zt + .5 - Z) / 1.3, 0, 1); ab = np.sqrt(np.clip((Z - zb) / (.35), 0, 1)); T = np.maximum(T, np.sqrt(fr) * ar * ab * (.12 + .13 * np.exp(-((Z - zb - .3) / .4) ** 2)))
        P = s.P + s.n * T[..., None]; s.o.data.vertices.foreach_set('co', P.ravel()); s.at.data.foreach_set('value', np.clip(T / .11, 0, 1).ravel()); s.o.data.update()
def cuerpo(a0, a1, m):
    """piel de la tortilla entre dos ángulos"""
    N = max(24, int((a1 - a0) / math.tau * 260)); r = rs(70); M = len(r); V = []; K = []; F = []
    for i in range(N + 1):
        a = a0 + (a1 - a0) * i / N; k = rad(a)
        for sd in (1, 0):
            for q in (r if sd else r[::-1][1:]):
                x, y = q * k * math.cos(a), q * k * math.sin(a); z = perfil(q)[sd] + (und(x, y) if sd else 0); V.append((x, y, z)); zz = z / HT; K.append(max(0, 1 - ((zz - .42) / .34) ** 2) * (1 if q > RT * .9 else 0))
    n = 2 * M - 1
    for i in range(N):
        for j in range(n - 1): F.append((i * n + j, (i + 1) * n + j, (i + 1) * n + j + 1, i * n + j + 1)[::-1])
    o = mesh('piel', V, F, m); at = o.data.attributes.new('canto', 'FLOAT', 'POINT'); at.data.foreach_set('value', K); return o
def empty(): o = bpy.data.objects.new('e', None); bpy.context.collection.objects.link(o); return o
def cinta(m, P, w, th):
    """tira de cebolla: cinta aplastada a lo largo de P"""
    V = []; F = []; J = 8; n = len(P)
    for i, p in enumerate(P):
        d = (P[min(n - 1, i + 1)] - P[max(0, i - 1)]).normalized(); u = d.cross(Vector((0, 0, 1)) if abs(d.z) < .9 else Vector((1, 0, 0))).normalized(); v = d.cross(u); k = min(1, min(i, n - 1 - i) / 3 + .25)
        for j in range(J): q = math.tau * j / J; V.append(p + u * math.cos(q) * th * k + v * math.sin(q) * w * k)
    for i in range(n - 1):
        for j in range(J): F.append((i * J + j, i * J + (j + 1) % J, (i + 1) * J + (j + 1) % J, (i + 1) * J + j))
    F += [tuple(range(J))[::-1], tuple((n - 1) * J + j for j in range(J))]; return mesh('ceb', V, F, m, 1)
def relieve(c, tipo, seed, par, M, n=9):
    """piezas que sobresalen del corte: láminas de patata en las dos; tiras de cebolla solo en «con»"""
    rnd = random.Random(seed); ca, sa = math.cos(c.a), math.sin(c.a); d = Vector((ca, sa, 0)); nn = Vector(c.n)
    for i in range(n):
        r = 1.0 + (RT - 2.4) * (i + rnd.uniform(.1, .9)) / n; z = rnd.uniform(.8, HT - .9); L = rnd.uniform(.8, 1.5); th = rnd.uniform(.20, .27); V = []; F = []; A = 40
        for k, (q, zz) in enumerate(((.0, 1), (.8, 1), (.97, .6), (1, 0), (.97, -.6), (.8, -1), (0, -1))):
            for j in range(A): u = math.tau * j / A; w = 1 + .07 * math.sin(u * 3 + i) + .04 * math.sin(u * 5 + i * 2); V.append((math.cos(u) * q * L * w, math.sin(u) * q * L * w, zz * th + .05 * math.sin(u * 2 + i) * q))
        for k in range(6):
            for j in range(A): F.append((k * A + j, k * A + (j + 1) % A, (k + 1) * A + (j + 1) % A, (k + 1) * A + j)[::-1])
        o = mesh('lam', V, F, M['pat']); o.location = d * r - nn * (L - rnd.uniform(.12, .26)) + Vector((0, 0, z)); o.rotation_euler = (rnd.uniform(-.14, .14), rnd.uniform(-.14, .14), rnd.uniform(0, 6)); o.parent = par
    if tipo == 'con':
        for i in range(int(n * 1.2)):
            r = .7 + (RT - 2.6) * (i + rnd.uniform(0, .9)) / (n * 1.2); z = rnd.uniform(.7, HT - .7); L = rnd.uniform(1.8, 3.2); ph = rnd.uniform(0, 6); fq = rnd.choice((2.4, 3.2, 4)); P = []
            for k in range(22):
                t = k / 21; P.append(d * (r + (t - .5) * L + .05 * math.sin(ph + t * 5)) + nn * (.10 + .16 * math.sin(math.pi * t) + .02 * math.sin(ph + 6 * t)) + Vector((0, 0, min(HT - .35, max(.3, z + .24 * math.sin(ph * 2 + t * fq) - .1 * (2 * t - 1) ** 2)))))
            o = cinta(M['ceb'], P, rnd.uniform(.15, .21), .05); o.parent = par
LEN = {0: [(2.3, .52, .42, 0), (5.6, .40, .34, .12), (8.0, .5, .28, .3)], 1: [(3.4, .46, .40, .05), (6.8, .55, .32, .2)]}
def trozo(tipo, a0, a1, M, seed=1, igual=False, sal=True):
    """tortilla (o porción) entre a0 y a1, con sus dos caras de corte"""
    e = empty(); o = cuerpo(a0, a1, M['piel']); o.parent = e; C = []
    for i, (a, l) in enumerate(((a0, 1), (a1, -1))):
        t = f'{tipo}{1 + (seed + (0 if igual else i)) % 2}'; c = Corte(t, a, l, M['c' + t], leng=LEN[(seed + i) % 2]); c.o.parent = e; relieve(c, tipo, seed * 10 + i, e, M); C.append(c)
    e.location.z = ZP; return e, C
def mats(tipo):
    M = dict(piel=piel_mat(), pat=patata_mat(), ceb=cebolla_mat(), hue=huevo_mat(), pla=plato_mat())
    for k in (1, 2): M[f'c{tipo}{k}'] = corte_mat(f'{tipo}{k}')
    return M
def charco(m, P):
    for x, y, s in P:
        bpy.ops.mesh.primitive_uv_sphere_add(segments=40, ring_count=16, radius=1); o = bpy.context.object; smooth(o); o.data.materials.append(m); o.scale = (s, s * .7, .16); o.location = (x, y, ZP - .02)
        yield o
def perejil(P, seed=3):
    m = mat('per', Base_Color=hexc('#3F8F2C'), Roughness=.45, Subsurface_Weight=.2); rnd = random.Random(seed)
    for x, y, z, s, r in P:
        for c, ln in ((-1.0, .85), (0, 1.05), (1.0, .85)):
            V = [(0, 0, 0)]; K = 16
            for i in range(K + 1): t = i / K; an = c + (t - .5) * 1.25; q = ln * (.55 + .45 * math.sin(math.pi * t)) * (1 - .22 * (i % 4 == 0)); V.append((math.sin(an) * q * s, math.cos(an) * q * s, s * (.16 * q + .07 * math.sin(i * 1.7))))
            o = mesh('per', V, [(0, i + 1, i) for i in range(1, K + 1)], m); o.location = (x, y, z); o.rotation_euler = (.15, .1, r)
def suelo():
    bpy.ops.mesh.primitive_plane_add(size=200); o = bpy.context.object; o.name = 'suelo'; o.is_shadow_catcher = True; return o
def luces():
    c = (0, 0, 3); area((-13, 8, 20), c, 10, 3300, hexc('#FFEFD8')); area((9, 15, 14), c, 7, 1100, hexc('#FFE7C4')); area((-10, -20, 13), c, 11, 3300, hexc('#FFF9F2')); area((16, -13, 8), c, 9, 1700, hexc('#FFF6EA'))
    world('#0A2A38', .45, .8); v = bpy.context.scene.view_settings; v.view_transform = 'Khronos PBR Neutral'; v.look = 'None'; v.exposure = .22; v.gamma = .95
def escena(w, h, pct, spp): s = reset(w, h, pct, spp); s.render.film_transparent = True; s.render.image_settings.color_mode = 'RGBA'; s.cycles.adaptive_threshold = .06; return s

def pala(m):
    """pala de servir: hoja triangular y mango; la punta mira a -X"""
    V = []; F = []; K = 24
    for z in (0, -.12):
        for i in range(K + 1):
            t = i / K; w = 3.0 * (t ** .55) * (1 if t < .85 else 1 - 3.2 * (t - .85))
            for s in (-1, 1): V.append((-1 + 11.5 * t, s * w, z))
    n = 2 * (K + 1)
    for i in range(K): a = 2 * i; F += [(a, a + 2, a + 3, a + 1), (n + a + 1, n + a + 3, n + a + 2, n + a), (a, n + a, n + a + 2, a + 2), (a + 1, a + 3, n + a + 3, n + a + 1)]
    F += [(2 * K, 2 * K + 1, n + 2 * K + 1, n + 2 * K)[::-1]]
    e = empty(); o = mesh('hoja', V, F, m); o.parent = e; P = [Vector((10 + 1.3 * k, 0, -.06 + 1.7 * (1 - math.cos(min(1, k / 6) * math.pi)) / 2 + .10 * k)) for k in range(15)]; V = []; F = []; J = 14
    for i, p in enumerate(P):
        w = .8 + .5 * max(0, (i - 4) / 10); t = .16 + .22 * min(1, max(0, (i - 3) / 5)); w *= (.4 if i == 14 else 1)
        for j in range(J): q = math.tau * j / J; V.append((p.x, w * math.cos(q), p.z + t * math.sin(q)))
    for i in range(len(P) - 1):
        for j in range(J): F.append((i * J + j, i * J + (j + 1) % J, (i + 1) * J + (j + 1) % J, (i + 1) * J + j)[::-1])
    F.append(tuple((len(P) - 1) * J + j for j in range(J))); o = mesh('mango', V, F, m, 1); o.parent = e; return e
def bulto(m, loc, rx, ry, rz, seed, amp=.1, rot=0, pera=0):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=96, ring_count=60, radius=1); o = bpy.context.object; smooth(o); o.data.materials.append(m); off = Vector((seed * 3.1, seed, 0))
    for v in o.data.vertices: c = v.co.copy(); k = 1 + amp * noise.noise(c * 1.1 + off) + amp * .3 * noise.noise(c * 2.7 + off); f = 1 - pera * c.x; v.co = Vector((c.x * rx, c.y * ry * f, c.z * rz * f)) * k
    o.location = loc; o.rotation_euler = (0, 0, rot); return o
