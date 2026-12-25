# n30 · escena de las manos pelando la uva; al lado, el vasito con las 12
from mano import *
SKIN_FADE = None
def peel_shell(center, axisM, th0, m, seed=1):
    """piel que queda pegada: la uva entera menos el gajo ya pelado (ángulo > th0), con borde irregular"""
    g = grape((0, 0, 0), (0, 0, 0), 1.025, m, 5); import bmesh
    bm = bmesh.new(); bm.from_mesh(g.data); kill = []
    for f in bm.faces:
        c = f.calc_center_median(); a = math.degrees(math.atan2(c.y, c.x)) % 360; lim = th0 + 7 * noise.noise(Vector((c.z * 1.6, seed, 0))) + 4 * noise.noise(Vector((c.z * 5, seed, 3)))
        if a < lim: kill.append(f)
    bmesh.ops.delete(bm, geom=kill, context='FACES'); bm.to_mesh(g.data); bm.free()
    md = g.modifiers.new('g', 'SOLIDIFY'); md.thickness = .05; md.offset = 1
    g.matrix_world = Matrix.Translation(center) @ axisM @ Matrix.Scale(1.145, 4); return g
def strip(p0, t0, p3, wdir, m, w=.85):
    """tira de piel que se separa de la uva (p0, tangente t0) y llega a la pinza (p3)"""
    p0, p3 = Vector(p0), Vector(p3); L = (p3 - p0).length; p1 = p0 + Vector(t0) * L * .45; p2 = p3 - (p3 - p0).normalized() * L * .3 + Vector((0, 0, .15)); V = []; F = []; N = 18; K = 8
    for i in range(N + 1):
        t = i / N; q = p0 * (1 - t) ** 3 + p1 * 3 * t * (1 - t) ** 2 + p2 * 3 * t * t * (1 - t) + p3 * t ** 3
        tg = ((p1 - p0) * 3 * (1 - t) ** 2 + (p2 - p1) * 6 * t * (1 - t) + (p3 - p2) * 3 * t * t).normalized(); wd = Vector(wdir); wd = (wd - tg * wd.dot(tg)).normalized(); nn = tg.cross(wd)
        ww = w * (1 - .55 * t) * (1 + .12 * noise.noise(Vector((t * 6, 0, 0))))
        for k in range(K + 1):
            u = -1 + 2 * k / K; V.append(tuple(q + wd * u * ww + nn * (.22 * ww * u * u)))
    for i in range(N):
        for k in range(K): a = i * (K + 1) + k; F.append((a, a + 1, a + K + 2, a + K + 1))
    o = mesh('tira', V, F, m, 1); md = o.modifiers.new('g', 'SOLIDIFY'); md.thickness = .05; return o

class Pelar:
    def __init__(s, G=(-.6, -11, 5), left=True):
        s.G = Vector(G); s.skin = skin_grape_mat(); s.skin.node_tree.nodes['Principled BSDF'].inputs['Transmission Weight'].default_value = 0; q_ = s.skin.node_tree.nodes['Principled BSDF']; q_.inputs['Subsurface Weight'].default_value = .25; q_.inputs['Emission Color'].default_value = (*hexc('#D3DC4A'), 1); q_.inputs['Emission Strength'].default_value = .2; q_.inputs['Coat Weight'].default_value = .8; q_.inputs['Coat Roughness'].default_value = .12; s.P = peeled_mat('pelada_m'); s.wool = knit(); s.tmp = []; s.S = .84
        s.L = Hand(False, 'manoI'); s.aL, s.cL, s.uL, r = pinch(s.L, 2.3 / .84); print('pinza I', [round(x) for x in r.x], round(r.cost, 3))
        s.R = Hand(True, 'manoD'); s.aR, s.cR, s.uR, r = pinch(s.R, .22); print('pinza D', [round(x) for x in r.x], round(r.cost, 3))
        s.core = grape(s.G, (0, 0, 0), 1.12, s.P, 5)
    def place(s, h, a, c, target, f, n):
        M = frame(f, n) @ Matrix.Scale(s.S, 4); mir = Matrix.Diagonal((1, -1 if not h.right else 1, 1, 1)); off = M @ (mir @ c); h.pose(a, world=Matrix.Translation(Vector(target) - off) @ M); sleeve(h, s.wool)
    def set(s, k, fL=(.7, .68, -.12), nL=(-.1, .95, .4), fR=(-.7, .64, -.2), nR=(.1, .9, .5)):
        """k 0→1: cuánto se ha tirado de la piel"""
        for o in s.tmp: bpy.data.objects.remove(o)
        s.place(s.L, s.aL, s.cL, s.G + Vector((-.2, 0, 0)), fL, nL)
        # eje de la uva casi hacia la cámara/arriba; se pela de derecha a izquierda por delante
        A = Euler((.95, 0, .25)).to_matrix().to_4x4(); th = 95 + 60 * k; s.core.matrix_world = Matrix.Translation(s.G) @ A
        sh = peel_shell(s.G, A, th, s.skin); a = math.radians(th); q = Vector((math.cos(a) * 1.26, math.sin(a) * 1.26, 0)); tg = Vector((math.sin(a), -math.cos(a), 0))
        p0 = s.G + A.to_3x3() @ q; t0 = (A.to_3x3() @ tg).normalized(); t0 = (t0 * .6 + (A.to_3x3() @ q).normalized() * .6 + Vector((.5, 0, .1))).normalized()
        end = s.G + Vector((2.9 + 1.5 * k, -.3 - .2 * k, 1.25 + .9 * k)); st = strip(p0, t0, end, A.to_3x3() @ Vector((0, 0, 1)), s.skin); s.tmp = [sh, st]
        s.place(s.R, s.aR, s.cR, end, fR, nR)
if __name__ == '__main__':
    import time
    out, pct, spp, k = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), float(sys.argv[4])
    reset(pct=pct, spp=spp); world(); backdrop()
    X = Pelar(); X.set(k)
    tumbler((1.2, 3.5, 0), glass_mat()); U = heap12((1.2, 3.5, .55), peeled_mat()); droplets(U, 12, glass_mat('agua', ior=1.33), 2, .05, .15, lambda c, n: n.y < .3 and n.z > -.3)
    hero_lights((0, 0, 4), 1.15); camera((0, -36, 25), (0, -3.9, 4.0), 57, 3.5, 35)
    t = time.time(); render(out); print('RENDER', round(time.time() - t, 1))
