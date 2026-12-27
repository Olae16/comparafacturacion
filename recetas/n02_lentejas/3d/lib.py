# n30 · piezas 3D comunes (Blender/Cycles en local, gratis). 1 unidad = 1 cm.
import bpy, math, random, os, sys
from mathutils import Vector, Matrix, Euler, noise
HERE = os.path.dirname(os.path.abspath(__file__))

def reset(w=1080, h=1920, pct=100, spp=64):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene; s.render.engine = 'CYCLES'; c = s.cycles
    c.device = 'CPU'; c.samples = spp; c.use_adaptive_sampling = True; c.adaptive_threshold = .1
    c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'
    c.max_bounces = 6; c.transmission_bounces = 4; c.transparent_max_bounces = 6; c.glossy_bounces = 3; c.diffuse_bounces = 1; c.use_light_tree = False; c.denoising_prefilter = 'FAST'; c.denoising_quality = 'FAST'
    c.caustics_reflective = False; c.caustics_refractive = False; c.sample_clamp_indirect = 6
    s.render.resolution_x = w; s.render.resolution_y = h; s.render.resolution_percentage = pct
    s.render.use_persistent_data = True
    s.view_settings.view_transform = 'AgX'
    try: s.view_settings.look = 'AgX - Medium High Contrast'
    except Exception as e: print(e)
    s.view_settings.exposure = .35
    s.render.image_settings.file_format = 'PNG'
    return s

def mat(name, **kw):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes.get('Principled BSDF')
    for k, v in kw.items():
        k = k.replace('_', ' '); i = b.inputs[k]
        i.default_value = (*v, 1) if isinstance(v, tuple) and len(v) == 3 and i.type == 'RGBA' else v
    return m
def hexc(h):
    f = lambda c: c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4
    return tuple(f(int(h[i:i+2], 16) / 255) for i in (1, 3, 5))

class NT:
    def __init__(s, m): s.t = m.node_tree; s.n = s.t.nodes; s.l = s.t.links; s.b = s.n.get('Principled BSDF'); s.o = s.n.get('Material Output')
    def add(s, ty, **kw):
        n = s.n.new(ty)
        for k, v in kw.items():
            if k.startswith('i_'): n.inputs[k[2:].replace('_', ' ')].default_value = v
            else: setattr(n, k, v)
        return n
    def ln(s, a, b): s.l.new(a, b)

def shadowless(m, amount=.85, tint=(1, 1, 1)):
    """cristal/agua: para los rayos de sombra es casi transparente (sin cáusticas, si no la sombra sale negra)"""
    n = NT(m); lp = n.add('ShaderNodeLightPath'); tr = n.add('ShaderNodeBsdfTransparent'); tr.inputs[0].default_value = (*tint, 1)
    mx = n.add('ShaderNodeMixShader'); mu = n.add('ShaderNodeMath', operation='MULTIPLY'); mu.inputs[1].default_value = amount
    src = n.o.inputs[0].links[0].from_socket
    n.ln(lp.outputs['Is Shadow Ray'], mu.inputs[0]); n.ln(mu.outputs[0], mx.inputs[0]); n.ln(src, mx.inputs[1]); n.ln(tr.outputs[0], mx.inputs[2]); n.ln(mx.outputs[0], n.o.inputs[0])
    return m

def glass_mat(name='cristal', col=(1, 1, 1), rough=0.0, ior=1.33, sh=.9):
    return shadowless(mat(name, Base_Color=col, Transmission_Weight=1.0, Roughness=rough, IOR=ior), sh)

def peeled_mat(name='pelada'):
    """uva pelada: gelatinosa, translúcida, verde dorada, con nervios finos y una película de jugo que brilla"""
    m = mat(name, Roughness=.32, IOR=1.38, Subsurface_Weight=1.0, Subsurface_Scale=1.0, Coat_Weight=1.0, Coat_Roughness=.04, Coat_IOR=1.45, Transmission_Weight=.5)
    n = NT(m); n.b.inputs['Subsurface Radius'].default_value = (1.2, 1.15, .4)
    tc = n.add('ShaderNodeTexCoord'); oi = n.add('ShaderNodeObjectInfo')
    # nervios: rayas longitudinales según el ángulo alrededor del eje
    sx = n.add('ShaderNodeSeparateXYZ'); n.ln(tc.outputs['Object'], sx.inputs[0])
    at = n.add('ShaderNodeMath', operation='ARCTAN2'); n.ln(sx.outputs[1], at.inputs[0]); n.ln(sx.outputs[0], at.inputs[1])
    ns = n.add('ShaderNodeTexNoise', i_Scale=1.6, i_Detail=3.0); n.ln(tc.outputs['Object'], ns.inputs['Vector'])
    a1 = n.add('ShaderNodeMath', operation='MULTIPLY'); a1.inputs[1].default_value = 11; n.ln(at.outputs[0], a1.inputs[0])
    a2 = n.add('ShaderNodeMath', operation='MULTIPLY_ADD'); a2.inputs[1].default_value = 5; n.ln(ns.outputs[0], a2.inputs[0]); n.ln(a1.outputs[0], a2.inputs[2])
    sn = n.add('ShaderNodeMath', operation='SINE'); n.ln(a2.outputs[0], sn.inputs[0])
    rp = n.add('ShaderNodeValToRGB'); rp.color_ramp.elements[0].position = .72; rp.color_ramp.elements[0].color = (0, 0, 0, 1); rp.color_ramp.elements[1].position = 1; rp.color_ramp.elements[1].color = (1, 1, 1, 1)
    n.ln(sn.outputs[0], rp.inputs[0])
    hue = n.add('ShaderNodeMix', data_type='RGBA'); hue.inputs[6].default_value = (*hexc('#8FC60A'), 1); hue.inputs[7].default_value = (*hexc('#CDCB0C'), 1); n.ln(oi.outputs['Random'], hue.inputs[0])
    ve = n.add('ShaderNodeMix', data_type='RGBA'); ve.inputs[7].default_value = (*hexc('#F2EE8E'), 1); n.ln(hue.outputs[2], ve.inputs[6])
    mu = n.add('ShaderNodeMath', operation='MULTIPLY'); mu.inputs[1].default_value = .16; n.ln(rp.outputs[0], mu.inputs[0]); n.ln(mu.outputs[0], ve.inputs[0])
    n.ln(ve.outputs[2], n.b.inputs['Base Color'])
    bn = n.add('ShaderNodeTexNoise', i_Scale=2.2, i_Detail=2.0); n.ln(tc.outputs['Object'], bn.inputs['Vector'])
    bp = n.add('ShaderNodeBump', i_Strength=.25, i_Distance=.12); n.ln(bn.outputs[0], bp.inputs['Height']); n.ln(bp.outputs[0], n.b.inputs['Normal']); n.ln(bp.outputs[0], n.b.inputs['Coat Normal'])
    return shadowless(m, .45, hexc('#E8E27A'))

def skin_grape_mat(name='conpiel'):
    """uva con piel: verde dorada, con pruina mate y puntitos"""
    m = mat(name, Roughness=.28, Subsurface_Weight=.9, Subsurface_Scale=.7, Coat_Weight=.35, Coat_Roughness=.2, Transmission_Weight=.12)
    n = NT(m); n.b.inputs['Subsurface Radius'].default_value = (.9, .9, .25)
    tc = n.add('ShaderNodeTexCoord'); oi = n.add('ShaderNodeObjectInfo')
    hue = n.add('ShaderNodeMix', data_type='RGBA'); hue.inputs[6].default_value = (*hexc('#A3C42C'), 1); hue.inputs[7].default_value = (*hexc('#CFC436'), 1); n.ln(oi.outputs['Random'], hue.inputs[0])
    bl = n.add('ShaderNodeTexNoise', i_Scale=1.3, i_Detail=5.0); n.ln(tc.outputs['Object'], bl.inputs['Vector'])
    mx = n.add('ShaderNodeMix', data_type='RGBA'); mx.inputs[7].default_value = (*hexc('#C9D27C'), 1); n.ln(hue.outputs[2], mx.inputs[6])
    r = n.add('ShaderNodeMapRange'); r.inputs[1].default_value = .45; r.inputs[2].default_value = .8; r.inputs[4].default_value = .4; n.ln(bl.outputs[0], r.inputs[0]); n.ln(r.outputs[0], mx.inputs[0])
    vo = n.add('ShaderNodeTexVoronoi', i_Scale=5.0); n.ln(tc.outputs['Object'], vo.inputs['Vector'])
    r2 = n.add('ShaderNodeMapRange'); r2.inputs[1].default_value = .05; r2.inputs[2].default_value = .09; r2.inputs[3].default_value = .4; r2.inputs[4].default_value = 0; n.ln(vo.outputs[0], r2.inputs[0])
    m2 = n.add('ShaderNodeMix', data_type='RGBA'); m2.inputs[7].default_value = (*hexc('#8A6A24'), 1); n.ln(mx.outputs[2], m2.inputs[6]); n.ln(r2.outputs[0], m2.inputs[0]); n.ln(m2.outputs[2], n.b.inputs['Base Color'])
    return m

def smooth(o):
    for p in o.data.polygons: p.use_smooth = True
    return o
def mesh(name, V, F, m=None, sub=0):
    me = bpy.data.meshes.new(name); me.from_pydata(V, [], F); me.update(); o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o); smooth(o)
    if m: me.materials.append(m)
    if sub: md = o.modifiers.new('s', 'SUBSURF'); md.levels = md.render_levels = sub
    return o
def lathe(name, prof, m=None, seg=96, sub=1):
    """perfil [(r,z)…] girado alrededor de Z"""
    # anillos extra junto al eje: sin ellos el fondo sale con un abanico de pliegues
    q = []
    for i, (r, z) in enumerate(prof):
        if r == 0 and i + 1 < len(prof): q += [(0, z)] + [(prof[i + 1][0] * k, z + (prof[i + 1][1] - z) * k) for k in (.02, .08, .3, .65)]
        elif r == 0: q += [(prof[i - 1][0] * k, z + (prof[i - 1][1] - z) * k) for k in (.65, .3, .08, .02)] + [(0, z)]
        else: q.append((r, z))
    prof = q; V = []; F = []; n = len(prof)
    for i in range(seg):
        a = 2 * math.pi * i / seg
        for r, z in prof: V.append((r * math.cos(a), r * math.sin(a), z))
    for i in range(seg):
        j = (i + 1) % seg
        for k in range(n - 1): F.append((i * n + k, j * n + k, j * n + k + 1, i * n + k + 1))
    o = mesh(name, V, F, m, sub)
    import bmesh
    bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-4); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(o.data); bm.free(); smooth(o)
    return o

GR = (1.08, 1.08, 1.27)  # semiejes de una uva
def grape(loc, rot=(0, 0, 0), s=1.0, m=None, seed=0, dimple=True):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=32, radius=1); o = bpy.context.object; o.name = 'uva'
    for v in o.data.vertices:
        c = v.co; n_ = noise.noise(c * .9 + Vector((seed * 3.1, seed, 0))) * .035
        k = 1 + n_
        z = c.z
        if dimple and z > .9: k -= .09 * ((z - .9) / .1) ** 1.6   # hoyito del rabito
        v.co = Vector((c.x * GR[0], c.y * GR[1], c.z * GR[2])) * k
    smooth(o); o.location = loc; o.rotation_euler = rot; o.scale = (s, s, s)
    if m: o.data.materials.append(m)
    return o

def heap12(center, m, wob=1.0, R0=2.5):
    """12 uvas justas: 7 abajo en corro, 4 encima y 1 arriba"""
    rnd = random.Random(4); out = []; cx, cy, cz = center
    def put(x, y, z, i):
        out.append(grape((cx + x, cy + y, cz + z), (rnd.uniform(1.1, 1.9), rnd.uniform(-.4, .4), rnd.uniform(0, 6.28)), rnd.uniform(.95, 1.02), m, i))
    for i in range(7):
        a = 2 * math.pi * i / 7 + .22; put(R0 * math.cos(a), R0 * math.sin(a), 1.12 + rnd.uniform(-.03, .06), i)
    for i in range(4):
        a = 2 * math.pi * i / 4 + .55; put(1.62 * math.cos(a), 1.62 * math.sin(a), 2.78 + rnd.uniform(-.05, .1), 10 + i)
    put(.05, -.1, 4.15, 20)
    return out

def tumbler(center, m, r=4.2, h=4.6, foot=.55):
    x, y, z = center
    p = [(0, .34), (r * .5, .3), (r * .7, .16), (r * .78, .03), (r * .84, .12), (r * .9, .6), (r * .97, h * .5), (r, h - .08), (r - .06, h), (r - .14, h - .06), (r * .97 - .2, h * .5), (r * .88 - .1, foot + .3), (r * .8 - .1, foot + .1), (r * .5, foot + .02), (0, foot)]
    o = lathe('vaso', p, m, 128, 1); o.location = (x, y, z); return o

def droplets(objs, n, m, seed=1, rmin=.04, rmax=.13, cond=None):
    """gotitas pegadas a la superficie"""
    rnd = random.Random(seed); dg = bpy.context.evaluated_depsgraph_get(); out = []
    bpy.ops.mesh.primitive_uv_sphere_add(segments=16, ring_count=10, radius=1); base = bpy.context.object; smooth(base); base.data.materials.append(m)
    for o in objs:
        ev = o.evaluated_get(dg); me = ev.to_mesh(); ps = list(me.polygons); k = 0; tr = 0; M = o.matrix_world.copy() if o.matrix_world else Matrix()
        M = Matrix.LocRotScale(o.location, o.rotation_euler, o.scale)
        while k < n and tr < n * 60:
            tr += 1; p = rnd.choice(ps); c = M @ p.center; nn = (M.to_3x3() @ p.normal).normalized()
            if cond and not cond(c, nn): continue
            r = rmin + (rmax - rmin) * rnd.random() ** 2.2
            d = bpy.data.objects.new('gota', base.data); bpy.context.collection.objects.link(d); d.location = c + nn * r * .18
            d.rotation_euler = nn.to_track_quat('Z', 'Y').to_euler(); d.scale = (r, r * rnd.uniform(.85, 1.15), r * .5); out.append(d); k += 1
        ev.to_mesh_clear()
    bpy.data.objects.remove(base); return out

def area(loc, target, size, power, col=(1, 1, 1), shape='RECTANGLE', sy=None):
    l = bpy.data.lights.new('l', 'AREA'); l.energy = power; l.color = col; l.shape = shape; l.size = size; l.size_y = sy or size
    o = bpy.data.objects.new('l', l); bpy.context.collection.objects.link(o); o.location = loc
    o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); return o

def world(col='#1B1026', k=.35, env=1.2):
    w = bpy.data.worlds.new('w'); bpy.context.scene.world = w; w.use_nodes = True; b = w.node_tree.nodes['Background']; b.inputs[0].default_value = (*hexc(col), 1); b.inputs[1].default_value = k
    # lo que ven el cristal y los brillos es más claro que la luz ambiente: así los bordes del vaso no salen negros
    t = w.node_tree; lp = t.nodes.new('ShaderNodeLightPath'); mx = t.nodes.new('ShaderNodeMix'); mx.inputs[2].default_value = k; mx.inputs[3].default_value = env
    ad = t.nodes.new('ShaderNodeMath'); ad.operation = 'MAXIMUM'; t.links.new(lp.outputs['Is Glossy Ray'], ad.inputs[0]); t.links.new(lp.outputs['Is Transmission Ray'], ad.inputs[1])
    t.links.new(ad.outputs[0], mx.inputs[0]); t.links.new(mx.outputs[0], b.inputs[1]); b.inputs[0].default_value = (*hexc('#C9BBC4'), 1)

def backdrop(y=30, glow=(0, 14), table='#3A1F4C', glowc='#8A4E9C', dark='#1C0D28', R=16):
    """ciclorama: mesa lisa que sube en curva hasta el fondo, ciruela con resplandor detrás del vaso"""
    m = mat('mesa', Roughness=.7, Specular_IOR_Level=.0)
    n = NT(m); g = n.add('ShaderNodeNewGeometry'); vm = n.add('ShaderNodeVectorMath', operation='DISTANCE'); vm.inputs[1].default_value = (glow[0], y, glow[1]); n.ln(g.outputs['Position'], vm.inputs[0])
    r = n.add('ShaderNodeMapRange'); r.inputs[1].default_value = 4; r.inputs[2].default_value = 46; r.interpolation_type = 'SMOOTHSTEP'; n.ln(vm.outputs['Value'], r.inputs[0])
    mx = n.add('ShaderNodeMix', data_type='RGBA'); mx.inputs[6].default_value = (*hexc(glowc), 1); mx.inputs[7].default_value = (*hexc(dark), 1); n.ln(r.outputs[0], mx.inputs[0])
    n.b.inputs['Base Color'].default_value = (*hexc(table), 1); n.ln(mx.outputs[2], n.b.inputs['Emission Color']); n.b.inputs['Emission Strength'].default_value = .42
    P = [(-70, 0), (y - R, 0)] + [(y - R + R * math.sin(a), R - R * math.cos(a)) for a in [math.pi / 2 * k / 24 for k in range(1, 25)]] + [(y, 120)]
    V = [(x, a, b) for a, b in P for x in (-120, 120)]
    return mesh('mesa', V, [(2 * k, 2 * k + 1, 2 * k + 3, 2 * k + 2) for k in range(len(P) - 1)], m)

def bokeh(n=26, y=27, seed=3, xr=17, zr=(9, 34), k=3):
    rnd = random.Random(seed); m = bpy.data.materials.new('luces'); m.use_nodes = True; N = NT(m); e = N.add('ShaderNodeEmission'); e.inputs[0].default_value = (*hexc('#FFC46A'), 1); e.inputs[1].default_value = k; N.ln(e.outputs[0], N.o.inputs[0])
    for i in range(n):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=12, ring_count=8, radius=rnd.uniform(.12, .26), location=(rnd.uniform(-xr, xr), y - rnd.uniform(0, 3), rnd.uniform(*zr))); bpy.context.object.data.materials.append(m)

def camera(loc, target, lens=70, fstop=None, focus=None, shift=(0, 0)):
    c = bpy.data.cameras.new('c'); o = bpy.data.objects.new('c', c); bpy.context.collection.objects.link(o); c.lens = lens; c.sensor_fit = 'VERTICAL'; c.sensor_height = 36; c.clip_end = 1000
    c.shift_x, c.shift_y = shift
    aim(o, loc, target); bpy.context.scene.camera = o
    if fstop: c.dof.use_dof = True; c.dof.aperture_fstop = fstop; c.dof.focus_distance = focus or (Vector(target) - Vector(loc)).length
    return o
def aim(o, loc, target):
    o.location = loc; o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    if o.type == 'CAMERA' and o.data.dof.use_dof: o.data.dof.focus_distance = (Vector(target) - Vector(loc)).length   # el foco sigue al plato

def hero_lights(c=(0, 0, 3), k=1.0):
    """contraluz cálido (enciende la pulpa por dentro), ventana suave a la izquierda y relleno; ninguno toca la mesa
    (dejaban un charco beis): la mesa tiene su propia luz cenital, que es la que asienta la sombra"""
    x, y, z = c
    L = [area((x + 6, y + 13, z + 10), c, 10, 11000 * k, hexc('#FFF0A8')), area((x - 9, y + 12, z + 6), c, 6, 4500 * k, hexc('#FFE08A')),
         area((x - 13, y - 6, z + 12), c, 6, 3000 * k, hexc('#FFF8EC'), sy=9), area((x + 12, y - 12, z + 9), c, 8, 1300 * k, hexc('#FFF1E0'))]
    com = bpy.data.collections.new('comida'); me = bpy.data.collections.new('mesa')
    for o in bpy.context.scene.objects:
        if o.type == 'MESH': (me if o.name.split('.')[0] in ('mesa', 'fondo') else com).objects.link(o)
    for l in L: l.light_linking.receiver_collection = com
    t = area((x - 3, y - 2, z + 22), c, 7, 5200 * k, hexc('#F2E4FF')); t.light_linking.receiver_collection = me
    return L
def render(path):
    bpy.context.scene.render.filepath = path; bpy.ops.render.render(write_still=True)
