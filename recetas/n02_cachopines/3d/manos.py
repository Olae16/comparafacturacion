# unas manos empanan un cachopín en la bandeja de pan rallado; detrás, el plato con uno abierto
from platos import *
import mano as MN
from mano import Hand, pinch, pads, frame, sleeve, knit
def bandeja(c, R=(11.5, 6.6), alto=1.5):
    """fuente ovalada de loza con un lecho de pan rallado"""
    m = mat('fuente', Base_Color=hexc('#F2EBDD'), Roughness=.25, Coat_Weight=.6, Coat_Roughness=.06); k = R[1] / R[0]; r = R[0]
    o = lathe('fuente', [(0, .3), (r * .86, .3), (r * .92, .5), (r * .98, alto), (r * 1.03, alto + .12), (r * 1.05, alto), (r * .98, .5), (r * .9, .05), (0, 0)], m, 160, 1); o.location = c; o.scale = (1, k, 1); return o
def pan_rallado(c, R, z=1.0, n=26000, seed=3, hoyo=None, amp=.35):
    """lecho de pan rallado: base mate + migas sueltas"""
    h = lambda x, y: z + amp * noise.noise(Vector((x * .35, y * .5, seed))) + .12 * noise.noise(Vector((x * 1.3, y * 1.3, seed))) + (.55 * math.exp(-((x - hoyo[0]) ** 2 / hoyo[2] ** 2 + (y - hoyo[1]) ** 2 / hoyo[3] ** 2)) * hoyo[4] if hoyo else 0) - 1.0 * max(0, math.hypot(x / R[0], y / R[1]) - .9) * 4
    N = 80; V = [(0, 0, h(0, 0))]; F = []
    for i in range(1, 25):
        for j in range(N): a = TAU * j / N; x, y = R[0] * i / 24 * math.cos(a), R[1] * i / 24 * math.sin(a); V.append((x, y, h(x, y)))
    F = [(0, 1 + j, 1 + (j + 1) % N) for j in range(N)] + [(1 + (i - 1) * N + j, 1 + i * N + j, 1 + i * N + (j + 1) % N, 1 + (i - 1) * N + (j + 1) % N) for i in range(1, 24) for j in range(N)]
    m = mat('panr', Base_Color=hexc('#D9A860'), Roughness=.9); b = mesh('panr', V, F, m); b.location = c; G = np.random.default_rng(seed); a = G.random(n) * TAU; q = np.sqrt(G.random(n)) * .985; x, y = R[0] * q * np.cos(a), R[1] * q * np.sin(a); P = np.stack([x, y, [h(i, j) for i, j in zip(x, y)]], 1); nn = np.tile([0, 0, 1.], (n, 1)); s = migas_en(P, nn, seed, (.045, .17), 2.4, .3, G.random(n) * .55, panr_mat(), 'migasp'); s.location = c; return b, s
def panr_mat():
    if 'r' in _K: return _K['r']
    m = mat('panrallado', Roughness=.75, Subsurface_Weight=.1, Subsurface_Scale=.1); n = NT(m); a = n.add('ShaderNodeAttribute', attribute_name='crudo'); n.ln(a.outputs[0], n.b.inputs['Base Color']); _K['r'] = m; return m
from cach import _K
class Empanar:
    """dos manos sujetan el cachopín por los extremos y lo pasan por el pan rallado"""
    S = .92
    def __init__(s, c=(0, -9.5, 0), gap=2.5, lana='#8E1F33'):
        s.c = Vector(c); bandeja(c); pan_rallado(c, (10.6, 6.0), 1.0, hoyo=(0, 1.2, 7, 3, -1)); s.J = cachopin(9, dens=.95); s.wool = knit(lana)
        s.D = [o for o in s.J.children]
        for o in s.D:   # sin freír todavía
            o.data.materials.clear(); o.data.materials.append(crudo_mat())
        rest = {'middle-finger': [40, 42, 18], 'ring-finger': [46, 46, 20], 'pinky-finger': [50, 46, 20]}
        s.L = Hand(False, 'manoI'); s.aL, s.cL, s.uL, r1 = pinch(s.L, gap / s.S, rest); s.R = Hand(True, 'manoD'); s.aR, s.cR, s.uR, r2 = pinch(s.R, gap / s.S, rest); print('pinzas', round(r1.cost, 3), round(r2.cost, 3), [round(x) for x in r1.x])
        rnd = random.Random(4); T = _tplobj(); s.cae = []
        for i in range(110): o = bpy.data.objects.new('miga', T[i % len(T)].data); bpy.context.collection.objects.link(o); q = rnd.uniform(.07, .21); o.scale = (q, q, q); s.cae.append((o, rnd.uniform(-5.6, 5.6), rnd.uniform(-1.2, 1.2), rnd.random(), rnd.uniform(.32, .5), rnd.uniform(0, 6)))
    def place(s, h, a, c, target, f, n):
        M = frame(f, n) @ Matrix.Scale(s.S, 4); mir = Matrix.Diagonal((1, -1 if not h.right else 1, 1, 1)); off = M @ (mir @ c); h.pose(a, world=Matrix.Translation(Vector(target) - off) @ M); sleeve(h, s.wool)
    def set(s, t, f=(.86, .42, -.28), n=(-.20, .62, .76), base=(0, .2, 3.9), incl=.68, ag=5.35):
        """t en segundos: vaivén sobre el pan rallado"""
        w = math.sin(t * 5.2); dx = .75 * w; dz = .45 * math.sin(t * 10.4 + .6); rx = incl + .10 * math.sin(t * 5.2 + 1); rz = .06 * w; c = s.c + Vector(base) + Vector((dx, 0, dz)); poner(s.J, *c, rx, 0, rz); bpy.context.view_layer.update(); M = s.J.matrix_world
        s.place(s.L, s.aL, s.cL, M @ Vector((-ag, -.2, 0)), f, n); s.place(s.R, s.aR, s.cR, M @ Vector((ag, -.2, 0)), (-f[0], f[1], f[2]), (-n[0], n[1], n[2]))
        for o, x, y, ph, T, r in s.cae:
            k = ((t + 3) / T + ph) % 1; p0 = M @ Vector((x, -3.9 + y * .2, y)); o.location = (p0.x, p0.y, p0.z + (s.c.z + 1.1 - p0.z) * k * k) ; o.rotation_euler = (r + k * 5, r * 2, k * 4)
def crudo_mat():
    if 'cr' in _K: return _K['cr']
    m = mat('empcrudo', Roughness=.72, Subsurface_Weight=.15, Subsurface_Scale=.12); n = NT(m); tc = n.add('ShaderNodeTexCoord'); a = n.add('ShaderNodeAttribute', attribute_name='crudo'); n.ln(a.outputs[0], n.b.inputs['Base Color']); bump(n, nse(n, tc, 9, 5, .65), .35, .05); _K['cr'] = m; return m
def _tplobj():
    out = []
    from cach import _tpl
    for V, F in _tpl(5): o = malla('migat', V, F, panr_mat()); colores(o, grad(np.full(len(V), .4), CRU), grad(np.full(len(V), .4), CRU)); o.location = (0, 0, -80); out.append(o)
    return out
CAM_M = ((0, -49, 32), (0, -2.2, 6.6), 36.2)
def peana(c, h):
    o = lathe('peana', [(0, 0), (8.6, 0), (8.9, .3), (8.9, .9), (8.4, 1.2), (3.2, 1.6), (2.6, 2.4), (2.6, h - 1.6), (3.4, h - .8), (9.4, h - .5), (9.6, h - .3), (9.6, h - .05), (9.3, h), (0, h)], madera_mat(('#7A4A22', '#B47C42')), 96, 1); o.location = c; return o
def s_manos():
    X = PlatoA(off=(.3, 8.8, 5.4)); peana((.3, 8.8, 0), 5.4); E = Empanar(); luz_c(); c = camera(*CAM_M, 8, None); return X, E
if __name__ == '__main__':
    out, pct, spp = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); t0 = time.time(); reset(pct=pct, spp=spp); mundo(); fondo_c(); X, E = s_manos(); E.set(float(sys.argv[4]) if len(sys.argv) > 4 else 0); print('montar', round(time.time() - t0, 1)); t0 = time.time(); render(out); print('FOTO', round(time.time() - t0, 1))
