# n30 · tarta de turrón · piezas 3D propias (Blender/Cycles en local, gratis). 1 unidad = 1 cm.
# Los ayudantes de escena (reset, mat, NT, lathe, area, camera) parten de n30_uvas/3d/lib.py; la tarta, el turrón, la almendra, etc. son nuevos.
import bpy, bmesh, math, random, os, sys
import numpy as np
from mathutils import Vector, Matrix, Euler, noise
HERE = os.path.dirname(os.path.abspath(__file__))
NAVY, NAVY2, GLOW = '#123247', '#0A1C2B', '#3E7C97'

def reset(w=1080, h=1920, pct=100, spp=64, alpha=False):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene; s.render.engine = 'CYCLES'; c = s.cycles
    c.device = 'CPU'; c.samples = spp; c.use_adaptive_sampling = True; c.adaptive_threshold = .05
    c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'
    c.max_bounces = 7; c.transmission_bounces = 7; c.transparent_max_bounces = 10; c.glossy_bounces = 3; c.diffuse_bounces = 2
    c.caustics_reflective = False; c.caustics_refractive = False; c.sample_clamp_indirect = 6
    s.render.resolution_x = w; s.render.resolution_y = h; s.render.resolution_percentage = pct
    s.render.use_persistent_data = True; s.render.film_transparent = alpha
    s.view_settings.view_transform = 'AgX'
    try: s.view_settings.look = 'AgX - Medium High Contrast'
    except Exception as e: print(e)
    s.view_settings.exposure = .45
    s.render.image_settings.file_format = 'PNG'
    return s

def hexc(h):
    f = lambda c: c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4
    return tuple(f(int(h[i:i+2], 16) / 255) for i in (1, 3, 5))
def mat(name, **kw):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes.get('Principled BSDF')
    for k, v in kw.items():
        i = b.inputs[k.replace('_', ' ')]
        if isinstance(v, str): v = hexc(v)
        i.default_value = (*v, 1) if isinstance(v, tuple) and len(v) == 3 and i.type == 'RGBA' else v
    return m
class NT:
    def __init__(s, m): s.t = m.node_tree; s.n = s.t.nodes; s.l = s.t.links; s.b = s.n.get('Principled BSDF'); s.o = s.n.get('Material Output')
    def add(s, ty, **kw):
        n = s.n.new(ty)
        for k, v in kw.items():
            if k.startswith('i_'): n.inputs[k[2:].replace('_', ' ')].default_value = v
            else: setattr(n, k, v)
        return n
    def ln(s, a, b): s.l.new(a, b)
    def pos(s):
        tc = s.add('ShaderNodeTexCoord'); return tc.outputs['Object']
    def noise(s, P, sc, det=3., rough=.55): n = s.add('ShaderNodeTexNoise', i_Scale=sc, i_Detail=det, i_Roughness=rough); s.ln(P, n.inputs['Vector']); return n.outputs[0]
    def voro(s, P, sc, feat='F1'): n = s.add('ShaderNodeTexVoronoi', i_Scale=sc, feature=feat); s.ln(P, n.inputs['Vector']); return n
    def rng(s, x, a, b, c=0., d=1.): r = s.add('ShaderNodeMapRange'); [setattr(r.inputs[i + 1], 'default_value', v) for i, v in enumerate((a, b, c, d))]; s.ln(x, r.inputs[0]); return r.outputs[0]
    def mix(s, f, a, b):
        m = s.add('ShaderNodeMix', data_type='RGBA')
        for i, v in ((6, a), (7, b)):
            if isinstance(v, str): m.inputs[i].default_value = (*hexc(v), 1)
            else: s.ln(v, m.inputs[i])
        if isinstance(f, (int, float)): m.inputs[0].default_value = f
        else: s.ln(f, m.inputs[0])
        return m.outputs[2]
    def mul(s, a, b, op='MULTIPLY'):
        m = s.add('ShaderNodeMath', operation=op)
        for i, v in enumerate((a, b)):
            if isinstance(v, (int, float)): m.inputs[i].default_value = v
            else: s.ln(v, m.inputs[i])
        return m.outputs[0]
    def bump(s, h, st, d, prev=None):
        b = s.add('ShaderNodeBump', i_Strength=st, i_Distance=d); s.ln(h, b.inputs['Height'])
        if prev: s.ln(prev, b.inputs['Normal'])
        return b.outputs[0]

# ---------- materiales ----------
def crema_mat():
    """crema cuajada de turrón: tostada, translúcida, con motas de almendra y de su piel"""
    m = mat('crema', Roughness=.46, Subsurface_Weight=.4, Subsurface_Scale=.35, Coat_Weight=.1, Coat_Roughness=.3, IOR=1.4)
    n = NT(m); n.b.inputs['Subsurface Radius'].default_value = (1., .55, .25); P = n.pos()
    c = n.mix(n.rng(n.noise(P, .9, 4), .3, .72), '#C69149', '#DBAB62')
    c = n.mix(n.rng(n.noise(P, 5., 4), .5, .75, 0, .5), c, '#A8742F')
    v = n.voro(P, 2.9); s1 = n.mul(n.rng(v.outputs['Distance'], .13, .2, 1, 0), n.rng(n.noise(P, 1.7, 1), .4, .46))
    c = n.mix(s1, c, '#F4E2B8')                                      # trocitos claros de almendra
    v2 = n.voro(P, 5.2); s2 = n.rng(v2.outputs['Distance'], .12, .19, .95, 0); s2 = n.mul(s2, n.rng(n.noise(P, 2.3, 1), .42, .48)); c = n.mix(s2, c, '#6B3D14')   # motas de piel tostada
    n.ln(c, n.b.inputs['Base Color'])
    b = n.bump(n.noise(P, 1.3, 3), .25, .25); b = n.bump(n.noise(P, 9, 5, .7), .38, .07, b); b = n.bump(s1, .6, .06, b); vp = n.voro(P, 4.1); b = n.bump(n.rng(vp.outputs['Distance'], .06, .14), .6, .07, b); n.ln(b, n.b.inputs['Normal'])
    return m
def miga_mat():
    """base de galleta con mantequilla: miga tostada"""
    m = mat('miga', Roughness=.72, Subsurface_Weight=.12, Subsurface_Scale=.2)
    n = NT(m); P = n.pos(); v = n.voro(P, 4.2)
    c = n.mix(n.rng(n.noise(P, 3.2, 5, .7), .32, .7), '#85481A', '#CF8E43'); hs = n.add('ShaderNodeSeparateColor'); n.ln(v.outputs['Color'], hs.inputs[0]); c = n.mix(n.rng(hs.outputs[0], .55, 1., 0, .75), c, '#E3AE64'); c = n.mix(n.rng(v.outputs['Distance'], .42, .75, 0, .75), c, '#4E250B')
    n.ln(c, n.b.inputs['Base Color']); b = n.bump(v.outputs['Distance'], .7, -.12); b = n.bump(n.noise(P, 16, 4), .5, .05, b); n.ln(b, n.b.inputs['Normal']); return m
def galleta_mat():
    m = mat('galleta', Roughness=.62, Subsurface_Weight=.1); n = NT(m); P = n.pos(); c = n.mix(n.rng(n.noise(P, 1.5, 5, .65), .35, .7), '#B06F2B', '#E0AC62'); n.ln(c, n.b.inputs['Base Color']); n.ln(n.bump(n.noise(P, 9, 4), .35, .06), n.b.inputs['Normal']); return m
def almendra_mat():
    """almendra troceada: marfil tostado por dentro; algunos trozos conservan piel"""
    m = mat('almendra', Roughness=.42, Subsurface_Weight=.35, Subsurface_Scale=.25, Coat_Weight=.18, Coat_Roughness=.25)
    n = NT(m); P = n.pos(); oi = n.add('ShaderNodeObjectInfo'); r = oi.outputs['Random']
    c = n.mix(n.rng(r, 0, 1), '#F5E4B6', '#DDAF62'); c = n.mix(n.rng(n.noise(P, 4, 4), .5, .8, 0, .6), c, '#C98A44')
    sx = n.add('ShaderNodeSeparateXYZ'); n.ln(P, sx.inputs[0]); piel = n.mul(n.rng(sx.outputs[2], .1, .13), n.rng(r, .7, .71)); c = n.mix(piel, c, '#7F4517')
    n.ln(c, n.b.inputs['Base Color']); n.ln(n.bump(n.noise(P, 7, 4), .3, .06), n.b.inputs['Normal']); return m
def turron_mat():
    """turrón blando: pasta de almendra tostada, granulosa y con aceite"""
    m = mat('turron', Roughness=.38, Subsurface_Weight=.25, Subsurface_Scale=.25, Coat_Weight=.4, Coat_Roughness=.25)
    n = NT(m); P = n.pos(); c = n.mix(n.rng(n.noise(P, 2.4, 5, .7), .35, .68), '#80571C', '#B98B41'); v = n.voro(P, 2.9); s = n.rng(v.outputs['Distance'], .16, .26, 1, 0); s = n.mul(s, n.rng(n.noise(P, 1.3, 1), .4, .46)); c = n.mix(s, c, '#F1DFAE')
    v2 = n.voro(P, 6.); s2 = n.mul(n.rng(v2.outputs['Distance'], .12, .2, .9, 0), n.rng(n.noise(P, 2., 1), .52, .57)); c = n.mix(s2, c, '#5E3611')
    n.ln(c, n.b.inputs['Base Color']); b = n.bump(n.noise(P, 5, 5, .7), .6, .12); b = n.bump(s, .5, .08, b); n.ln(b, n.b.inputs['Normal']); return m
def porcelana(col='#F7F4EC', name='porcelana'): return mat(name, Base_Color=col, Roughness=.18, Coat_Weight=.6, Coat_Roughness=.05, Subsurface_Weight=.1)
def metal(col='#D9DADC', r=.2, name='metal'): return mat(name, Base_Color=col, Metallic=1., Roughness=r)
def leche_mat(col='#FBF6E9', name='leche'): m = mat(name, Base_Color=col, Roughness=.2, Subsurface_Weight=.7, Subsurface_Scale=.6, Coat_Weight=.4, Coat_Roughness=.08); NT(m).b.inputs['Subsurface Radius'].default_value = (1, .8, .55); return m
def cristal(name='cristal', sh=.9, ior=1.3):
    m = mat(name, Base_Color=(1., 1., 1.), Transmission_Weight=1., Roughness=0., IOR=ior); n = NT(m); lp = n.add('ShaderNodeLightPath'); tr = n.add('ShaderNodeBsdfTransparent'); mx = n.add('ShaderNodeMixShader')
    src = n.o.inputs[0].links[0].from_socket; n.ln(n.mul(lp.outputs['Is Shadow Ray'], sh), mx.inputs[0]); n.ln(src, mx.inputs[1]); n.ln(tr.outputs[0], mx.inputs[2]); n.ln(mx.outputs[0], n.o.inputs[0]); return m

# ---------- mallas ----------
def smooth(o, on=True):
    o.data.polygons.foreach_set('use_smooth', [on] * len(o.data.polygons)); return o
def mesh(name, V, F, m=None, sub=0, sm=True):
    me = bpy.data.meshes.new(name); me.from_pydata([tuple(v) for v in V], [], F); me.update(); o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o); smooth(o, sm)
    if m: me.materials.append(m)
    if sub: md = o.modifiers.new('s', 'SUBSURF'); md.levels = md.render_levels = sub
    return o
def weld(o, d=1e-4):
    bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=d); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(o.data); bm.free(); return smooth(o)
def lathe(name, prof, m=None, seg=128, sub=1):
    q = []
    for i, (r, z) in enumerate(prof):
        if r == 0 and i + 1 < len(prof): q += [(0, z)] + [(prof[i + 1][0] * k, z + (prof[i + 1][1] - z) * k) for k in (.02, .08, .3, .65)]
        elif r == 0: q += [(prof[i - 1][0] * k, z + (prof[i - 1][1] - z) * k) for k in (.65, .3, .08, .02)] + [(0, z)]
        else: q.append((r, z))
    n = len(q); V = [(r * math.cos(2 * math.pi * i / seg), r * math.sin(2 * math.pi * i / seg), z) for i in range(seg) for r, z in q]
    F = [(i * n + k, (i + 1) % seg * n + k, (i + 1) % seg * n + k + 1, i * n + k + 1) for i in range(seg) for k in range(n - 1)]
    return weld(mesh(name, V, F, m, sub))
def sector(name, R, a0, a1, z0, z1, m, res=.12, bev=.18, disp=None, full=False):
    """porción de cilindro (ángulos en rad) con cantos redondeados y superficie irregular. full: sin caras de corte"""
    nu = max(8, int(R / res)); nv = max(6, int(R * (a1 - a0) / res)); nw = max(4, int((z1 - z0) / res)); idx = {}; V = []; F = []
    def vid(i, j, k):
        if full: j %= nv
        if i == 0: j = 0
        key = (i, j, k)
        if key not in idx:
            r, a, z = R * i / nu, a0 + (a1 - a0) * j / nv, z0 + (z1 - z0) * k / nw
            er, et, eb = R - r, z1 - z, z - z0; e0, e1 = (r * (a - a0), r * (a1 - a)) if not full else (9, 9)
            f = lambda d: bev * (1 - math.sqrt(max(0, 1 - (1 - d / bev) ** 2))) if d < bev else 0
            # cada cara se retira según su distancia a las otras
            dr = max(f(et), f(eb) * .5, f(e0) * .7, f(e1) * .7) if i == nu else 0; dt = max(f(er), f(e0), f(e1)) if k == nw else 0
            dn0 = max(f(er) * .7, f(et)) if j == 0 and not full else 0; dn1 = max(f(er) * .7, f(et)) if j == nv and not full else 0
            r -= dr; z -= dt; p = Vector((r * math.cos(a), r * math.sin(a), z))
            if i:
                if dn0: p += Vector((-math.sin(a0), math.cos(a0), 0)) * dn0
                if dn1: p -= Vector((-math.sin(a1), math.cos(a1), 0)) * dn1
            N = Vector((0, 0, 0))
            if i == nu: N += Vector((math.cos(a), math.sin(a), 0))
            if k == nw: N += Vector((0, 0, 1))
            if not full and j == 0 and i: N += Vector((math.sin(a0), -math.cos(a0), 0))
            if not full and j == nv and i: N += Vector((-math.sin(a1), math.cos(a1), 0))
            if disp and N.length: p += N.normalized() * disp(p, k == nw, i == nu)
            idx[key] = len(V); V.append(p)
        return idx[key]
    def quad(a, b, c, d):
        q = []
        for x in (a, b, c, d):
            if x not in q: q.append(x)
        if len(q) > 2: F.append(tuple(q))
    for i in range(nu):
        for j in range(nv):
            quad(vid(i, j, nw), vid(i + 1, j, nw), vid(i + 1, j + 1, nw), vid(i, j + 1, nw)); quad(vid(i, j, 0), vid(i, j + 1, 0), vid(i + 1, j + 1, 0), vid(i + 1, j, 0))
        if not full:
            for k in range(nw): quad(vid(i, 0, k), vid(i + 1, 0, k), vid(i + 1, 0, k + 1), vid(i, 0, k + 1)); quad(vid(i, nv, k), vid(i, nv, k + 1), vid(i + 1, nv, k + 1), vid(i + 1, nv, k))
    for j in range(nv):
        for k in range(nw): quad(vid(nu, j, k), vid(nu, j + 1, k), vid(nu, j + 1, k + 1), vid(nu, j, k + 1))
    o = mesh(name, V, F, m); return o
def dcrema(p, top, out):
    return noise.noise(p * .55) * .13 + noise.noise(p * 2.1 + Vector((7, 0, 0))) * (.04 if top else .06) + noise.noise(p * 5.5) * .025
def dmiga(p, top, out):
    v = noise.voronoi(p * 2.6)[0][0]; return (.42 - v) * .30 + noise.noise(p * 5) * .07

def roca(seed, kind='trozo'):
    """malla de un trozo de almendra picada (casco convexo irregular) o de un cubito de turrón"""
    rnd = random.Random(seed); bm = bmesh.new()
    if kind == 'trozo':
        sx, sy, sz = rnd.uniform(.32, .5), rnd.uniform(.2, .32), rnd.uniform(.14, .24)
        for _ in range(13):
            v = Vector((rnd.gauss(0, 1), rnd.gauss(0, 1), rnd.gauss(0, 1))).normalized(); bm.verts.new((v.x * sx, v.y * sy, v.z * sz))
    elif kind == 'media':   # media almendra: forma de gota, plana por abajo
        for a in range(14):
            for b in range(4):
                t, h = 2 * math.pi * a / 14, b / 3 * math.pi / 2; c = math.cos(t); bm.verts.new((c * math.cos(h) * .78 + (.0 if c < 0 else .12 * c), math.sin(t) * math.cos(h) * .44 * (1 - .28 * c), math.sin(h) * .26))
    else:
        s = rnd.uniform(.55, .8)
        for x in (-1, 1):
            for y in (-1, 1):
                for z in (-1, 1): bm.verts.new((x * s * rnd.uniform(.82, 1.1), y * s * rnd.uniform(.72, 1.), z * s * rnd.uniform(.62, .85)))
        for _ in range(4): v = Vector((rnd.gauss(0, 1), rnd.gauss(0, 1), rnd.gauss(0, 1))).normalized(); bm.verts.new(v * s * 1.15)
    r = bmesh.ops.convex_hull(bm, input=bm.verts); bmesh.ops.delete(bm, geom=[g for g in r['geom_interior'] if isinstance(g, bmesh.types.BMVert)], context='VERTS')
    bmesh.ops.bevel(bm, geom=bm.edges[:], offset=.05 if kind != 'cubo' else .07, segments=2, profile=.6, affect='EDGES', clamp_overlap=True)
    bmesh.ops.triangulate(bm, faces=bm.faces)
    if kind == 'cubo':
        bmesh.ops.subdivide_edges(bm, edges=bm.edges[:], cuts=3, use_grid_fill=True); 
        bm.normal_update()
        for v in bm.verts: v.co += v.normal * (noise.noise(v.co * 3.2 + Vector((seed, 0, 0))) * .10 + noise.noise(v.co * 8 + Vector((0, seed, 0))) * .05)
    me = bpy.data.meshes.new(f'{kind}{seed}'); bm.to_mesh(me); bm.free(); me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
    if kind != 'cubo': me.polygons.foreach_set('use_smooth', [False] * len(me.polygons)) if kind == 'trozo' else None
    return me
class Kit:
    def __init__(s):
        s.crema, s.miga, s.alm, s.tur, s.por, s.met = crema_mat(), miga_mat(), almendra_mat(), turron_mat(), porcelana(), metal()
        s.T = [roca(i) for i in range(16)]; s.H = [roca(40 + i, 'media') for i in range(3)]; s.C = [roca(70 + i, 'cubo') for i in range(6)]; s.M = [roca(100 + i) for i in range(10)]
        for me in s.T + s.H: me.materials.append(s.alm)
        for me in s.C: me.materials.append(s.tur)
        for me in s.M: me.materials.append(s.miga)
def inst(me, loc, rot=(0, 0, 0), s=1., parent=None):
    o = bpy.data.objects.new(me.name, me); bpy.context.collection.objects.link(o); o.location = loc; o.rotation_euler = rot; o.scale = (s, s, s) if not hasattr(s, '__len__') else s
    if parent: o.parent = parent
    return o
def empty(name='e', loc=(0, 0, 0)): o = bpy.data.objects.new(name, None); bpy.context.collection.objects.link(o); o.location = loc; return o

RT, H0, H1 = 9.0, 1.45, 5.6      # radio de la tarta, alto de la base y alto total
def cobertura(K, a0, a1, z, parent, seed=5, n=300, cubos=True, R=RT):
    """almendra troceada (corona densa) y trocitos de turrón; nada pisa los cortes"""
    rnd = random.Random(seed); out = []; frac = (a1 - a0) / (2 * math.pi); pts = []
    def libre(x, y, d): return all((x - u) ** 2 + (y - w) ** 2 > (d + e) ** 2 * .62 for u, w, e in pts)
    def dentro(r, a, mg): return (a - a0) * r > mg and (a1 - a) * r > mg if a1 - a0 < 6.2 else True
    if cubos:
        k = max(1, round(13 * frac)); 
        for i in range(k):
            for _ in range(80):
                a = a0 + (a1 - a0) * ((i + rnd.uniform(.35, .65)) / k); r = R * rnd.uniform(.6, .8)
                if dentro(r, a, 1.) and libre(r * math.cos(a), r * math.sin(a), .8): break
            x, y = r * math.cos(a), r * math.sin(a); pts.append((x, y, .75)); out.append(inst(rnd.choice(K.C), (x, y, z + .42), (rnd.uniform(-.25, .25), rnd.uniform(-.25, .25), rnd.uniform(0, 6)), rnd.uniform(.9, 1.12), parent))
    for i in range(int(n * frac)):
        for _ in range(30):
            a = rnd.uniform(a0, a1); r = R * (rnd.uniform(.56, .95) if rnd.random() < .84 else rnd.uniform(.08, .56)); x, y = r * math.cos(a), r * math.sin(a); half = rnd.random() < .2; d = .5 if half else .28
            if r < R - .45 and dentro(r, a, .42) and libre(x, y, d): break
        else: continue
        pts.append((x, y, d)); me = rnd.choice(K.H if half else K.T); q = rnd.uniform(.9, 1.25)
        out.append(inst(me, (x, y, z + (.02 if half else .13)), (rnd.uniform(-.35, .35), rnd.uniform(-.35, .35), rnd.uniform(0, 6.28)), q * (.85 if half else 1), parent))
    for i in range(int(n * .9 * frac)):   # polvo de almendra
        a = rnd.uniform(a0, a1); r = R * rnd.uniform(.4, .97)
        if r < R - .2 and dentro(r, a, .15): out.append(inst(rnd.choice(K.T), (r * math.cos(a), r * math.sin(a), z + .04), (rnd.uniform(0, 6), rnd.uniform(0, 6), 0), rnd.uniform(.2, .42), parent))
    return out
def trozo_tarta(K, a0, a1, parent=None, seed=5, n=300, res=.11, top=True, cubos=True):
    e = parent or empty('tarta'); full = a1 - a0 > 6.2
    b = sector('base', RT + .06, a0, a1, 0, H0, K.miga, res * .8, .12, dmiga, full); c = sector('crema', RT, a0, a1, H0 - .06, H1, K.crema, res, .2, dcrema, full); b.parent = e; c.parent = e
    rnd = random.Random(seed + 1)
    if not full:   # almendra que asoma en el corte y miga que se desprende
        for a, s in ((a0, 1), (a1, -1)):
            nn = Vector((math.sin(a), -math.cos(a), 0)) * s
            for i in range(48):
                r = rnd.uniform(.8, RT - .4); z = rnd.uniform(H0 + .3, H1 - .4); p = Vector((r * math.cos(a), r * math.sin(a), z)) - nn * .03; inst(rnd.choice(K.T), p, (rnd.uniform(0, 6), rnd.uniform(0, 6), rnd.uniform(0, 6)), rnd.uniform(.25, .7), e)
            for i in range(46):
                r = rnd.uniform(.5, RT); p = Vector((r * math.cos(a), r * math.sin(a), rnd.uniform(.15, H0 - .1))) + nn * .02; inst(rnd.choice(K.M), p, (rnd.uniform(0, 6), rnd.uniform(0, 6), rnd.uniform(0, 6)), rnd.uniform(.35, .75), e)
    for i in range(int(130 * (a1 - a0) / 6.28)):
        a = rnd.uniform(a0 + .03, a1 - .03); inst(rnd.choice(K.M), ((RT + .05) * math.cos(a), (RT + .05) * math.sin(a), rnd.uniform(.1, H0 - .05)), (rnd.uniform(0, 6), rnd.uniform(0, 6), 0), rnd.uniform(.35, .75), e)
    if top: cobertura(K, a0, a1, H1, e, seed, n, cubos)
    return e
def migas(K, n, box, z, seed=3, s=(.25, .7), alm=.3, avoid=None):
    rnd = random.Random(seed); x0, x1, y0, y1 = box
    for i in range(n):
        x, y = rnd.uniform(x0, x1), rnd.uniform(y0, y1)
        if avoid and avoid(x, y): continue
        k = rnd.uniform(*s); inst(rnd.choice(K.T if rnd.random() < alm else K.M), (x, y, z + .12 * k), (rnd.uniform(0, 6), rnd.uniform(0, 6), rnd.uniform(0, 6)), k)
def plato(K, R, z=0, loc=(0, 0), gold=True):
    p = [(0, .25), (R * .6, .25), (R * .8, .3), (R * .97, .72), (R, .84), (R * .995, .92), (R * .97, .88), (R * .78, .52), (R * .6, .46), (0, .46)]
    o = lathe('plato', p, K.por, 160, 1); o.location = (*loc, z)
    if gold:
        g = lathe('filo', [(R * .985, .9), (R * 1.004, .9), (R * 1.006, .84), (R * .99, .82), (R * .985, .9)], metal('#D8A648', .25, 'oro'), 160, 0); g.location = (*loc, z)
    return o                         # superficie útil a z + .46
def paleta(K, e):
    """paleta de tarta: hoja triangular bajo la porción (punta en el origen, hacia +x) y mango acodado"""
    O = [(1.2, 0)] + [(1.2 + 7.2 * t, .35 + 2.35 * t) for t in (.05, .35, .7, .97)] + [(8.9, 2.2), (9.5, .9), (9.8, .5)]
    O = O + [(x, -y) for x, y in O[1:][::-1]]; n = len(O); V = [(x, y, -.02) for x, y in O] + [(x, y, -.14) for x, y in O]; F = [tuple(range(n)), tuple(range(2 * n - 1, n - 1, -1))] + [(i, i + n, (i + 1) % n + n, (i + 1) % n) for i in range(n)]
    h = mesh('hoja', V, F, K.met, sm=False); b = h.modifiers.new('b', 'BEVEL'); b.width = .04; b.segments = 2; h.parent = e
    P = [(9.2, -.08, .55), (10.6, .25, .42), (11.8, 1.1, .4), (12.8, 1.9, .46), (15, 2.6, .62), (19, 3.6, .72), (23, 4.6, .66), (24, 4.85, .4)]; V = []; F = []
    for x, z, w in P:
        for k in range(16): t = 2 * math.pi * k / 16; V.append((x + math.sin(t) * -.15, math.cos(t) * w, z + math.sin(t) * (.1 if x < 12 else .3)))
    for i in range(len(P) - 1): F += [(i * 16 + k, i * 16 + (k + 1) % 16, (i + 1) * 16 + (k + 1) % 16, (i + 1) * 16 + k) for k in range(16)]
    F += [tuple(range(16)), tuple(range(len(V) - 16, len(V)))[::-1]]; g = mesh('mango', V, F, K.met, 2); weld(g); g.parent = e

# ---------- escena ----------
def area(loc, target, size, power, col='#FFFFFF', sy=None):
    l = bpy.data.lights.new('l', 'AREA'); l.energy = power; l.color = hexc(col); l.shape = 'RECTANGLE'; l.size = size; l.size_y = sy or size
    o = bpy.data.objects.new('l', l); bpy.context.collection.objects.link(o); o.location = loc; o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); return o
def world(col='#9FB4C2', k=.3):
    w = bpy.data.worlds.new('w'); bpy.context.scene.world = w; w.use_nodes = True; b = w.node_tree.nodes['Background']; b.inputs[0].default_value = (*hexc(col), 1); b.inputs[1].default_value = k
def fondo(y=34, glow=(0, 17), table=NAVY, glowc=GLOW, dark=NAVY2, R=18, e=.36):
    m = mat('mesa', Roughness=.75, Specular_IOR_Level=.1); n = NT(m); g = n.add('ShaderNodeNewGeometry'); vm = n.add('ShaderNodeVectorMath', operation='DISTANCE'); vm.inputs[1].default_value = (glow[0], y, glow[1]); n.ln(g.outputs['Position'], vm.inputs[0])
    c = n.mix(n.rng(vm.outputs['Value'], 3, 48), glowc, dark); n.b.inputs['Base Color'].default_value = (*hexc(table), 1); n.ln(c, n.b.inputs['Emission Color']); n.b.inputs['Emission Strength'].default_value = e
    P = [(-90, 0), (y - R, 0)] + [(y - R + R * math.sin(a), R - R * math.cos(a)) for a in [math.pi / 2 * k / 24 for k in range(1, 25)]] + [(y, 150)]
    return mesh('mesa', [(x, a, b) for a, b in P for x in (-140, 140)], [(2 * k, 2 * k + 1, 2 * k + 3, 2 * k + 2) for k in range(len(P) - 1)], m)
def camera(loc, target, lens=70, fstop=None, focus=None):
    c = bpy.data.cameras.new('c'); o = bpy.data.objects.new('c', c); bpy.context.collection.objects.link(o); c.lens = lens; c.sensor_fit = 'VERTICAL'; c.sensor_height = 36; c.clip_end = 1000
    o.location = loc; o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); bpy.context.scene.camera = o
    if fstop: c.dof.use_dof = True; c.dof.aperture_fstop = fstop; c.dof.focus_distance = (Vector(focus or target) - Vector(loc)).length
    return o
def luces(c=(0, 0, 3), k=1.):
    """ventana cálida a la izquierda, contraluz dorado que recorta la almendra y relleno suave"""
    x, y, z = c
    area((x - 20, y - 12, z + 20), c, 8, 11500 * k, '#FFF0D6', 10); area((x + 13, y + 20, z + 17), c, 9, 11000 * k, '#FFDDA6'); area((x + 18, y - 24, z + 10), c, 12, 1500 * k, '#DDEBFF'); area((x - 4, y - 30, z + 5), c, 10, 1100 * k, '#FFE2B8')
def render(path): bpy.context.scene.render.filepath = path; bpy.ops.render.render(write_still=True)
