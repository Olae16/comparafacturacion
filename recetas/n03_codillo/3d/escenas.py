# n03 codillo · escenas 3D.  uso: escenas.py <escena> <carpeta> <pct> <spp> [t1,t2,…]  (sin tiempos: toda la secuencia; se puede reanudar)
import cod
from cod import *
def rs(*T):   # tramos (desde, hasta, fps); los tiempos caen siempre en la rejilla de 30 fps
    L = set()
    for a, b, f in T: L |= {round(k / 30, 4) for k in range(round(a * 30), round(b * 30) + 1, round(30 / f))} | {round(round(b * 30) / 30, 4)}
    return sorted(L)
ez = lambda x: (lambda u: u * u * (3 - 2 * u))(min(1, max(0, x)))
seg = lambda t, a, d: ez((t - a) / d)
def mixv(a, b, k): return tuple(x + (y - x) * k for x, y in zip(a, b))
def rampa(m, cs):
    for el, c in zip([x for x in m.node_tree.nodes if x.type == 'VALTORGB'][0].color_ramp.elements, cs): el.color = (*c, 1)
def mezcla(m, A, B, k): rampa(m, [mixv(hexc(a), hexc(b), k) for a, b in zip(A, B)])
def girar(o, loc, rot, a, s=None):
    """gira la pieza a rad sobre su propio hueso"""
    s = s or o.scale[0]; o.matrix_world = Matrix.LocRotScale(Vector(loc), Euler(rot), Vector((s,) * 3)) @ Matrix.Rotation(a, 4, 'X')
KX, KY = 1.12, .94
B_LOC, B_ROT, B_ESC = (1.6, 6.0, 5.0), (.25, -.12, 2.75), .98
C_LOC, C_ROT = (-.8, -2.0, 6.2), (-.05, -.24, -.26)
FLACA = ('#8A5A24', '#B07A38', '#CC9A54'); ACEITE = ('#B98A22', '#D2A636', '#E6C052'); FOND = ('#8A4A12', '#A9661C', '#C48430')
def caldo(m, z, objs=(), **k): c = Caldo(list(objs), m, z=z, R=11.55 + (z - ZS) * .42, **k); c.o.scale = (KX, KY, 1); return c
def nivel(cal, z): cal.z = z; [setattr(v, 'z', z) for v in cal.base]; k = 1 + (z - cal.z0) * .036; cal.o.scale = (KX * k, KY * k, 1)
def fuego(zb=-3.4, R=10.2):
    n_ = simple('hierro', '#23262D', .5, 0, .3); O = [lathe('hogar', [(0, 0), (R - .3, 0), (R + .1, .3), (R + .1, 1.2), (R - .4, 1.5), (0, 1.5)], n_, 96, 0)]; fl = bpy.data.materials.new('llama'); fl.use_nodes = True; N = NT(fl); e = N.add('ShaderNodeEmission'); e.inputs[0].default_value = (*hexc('#4FA8FF'), 1); e.inputs[1].default_value = 3.0; N.ln(e.outputs[0], N.o.inputs[0]); L = []
    for i in range(34): a = TAU * i / 34; q = lathe('llama', [(0, 0), (.55, .1), (.66, .7), (.4, 1.6), (.12, 2.4), (0, 2.7)], fl, 16, 1); q.location = (R * math.cos(a), R * math.sin(a), 1.2); L.append(q)
    for i in range(4): bpy.ops.mesh.primitive_cube_add(size=1); q = bpy.context.object; q.name = 'parrilla'; q.data.materials.append(n_); a = TAU * i / 4 + .785; q.scale = (6, .7, .5); q.location = (R * 1.12 * math.cos(a), R * 1.12 * math.sin(a), 3.1); q.rotation_euler = (0, 0, a); O.append(q)
    G = empty((0, 0, zb)); [setattr(q, 'parent', G) for q in O + L]; bpy.data.objects['mesa'].location.z = zb
    return lambda t, k: [setattr(q, 'scale', (.8 + .3 * k, .8 + .3 * k, k * (.85 + .25 * math.sin(t * 13 + i * 2.4)))) for i, q in enumerate(L)]
def burbujas(C, n, R, smin_, smax_, seed=6):
    b = bola_(C); r = RND(seed); L = []
    for i in range(n): a, q = r.uniform(0, TAU), R * math.sqrt(r.random()); L.append((inst(b, 'burbuja'), q * math.cos(a) * KX, q * math.sin(a) * KY, r.random(), r.uniform(smin_, smax_)))
    def f(t, cal, v=1.1, k=1.0):
        for o, x, y, ph, s in L: u = (t * v + ph) % 1; q = max(.001, k * s * math.sin(math.pi * min(1, u * 1.1) * .5)) if u < .88 else .001; j = int(t * v + ph); o.scale = (q, q, q * .7); o.location = (x + .8 * math.sin(j * 3.1 + ph * 9), y + .5 * math.cos(j * 2.3 + ph * 5), cal.z + cal.h(x, y, t) - .1)
    return f
def zanas(m, z, n=14, seed=4):
    r = RND(seed); L = []; P = [(-9.6, 2.2), (-7.6, 5.2), (8.7, -5.0), (6.0, -7.4), (10.6, -1.6), (-10.6, -1.6), (-2.6, 8.4), (2.6, -8.6), (-8.4, -5.0), (10.2, 3.4), (-4.6, -7.9), (6.6, 7.6), (0, -8.2), (-6.0, -7.0)][:n]
    for i, (x, y) in enumerate(P): o = rodaja(m, r.uniform(1.15, 1.4), .95, 40 + i, 'r', .05, 0); L.append((o, x, y, z, r.uniform(-.4, .4), r.uniform(-.4, .4), r.uniform(0, 6)))
    return L
def cebollas(m, n, seed=8, R=10):
    r = RND(seed); L = []; pr = []
    for i in range(7): k = r.uniform(1.0, 1.7); th = r.uniform(1.0, 1.9); pr.append(tubo(m, [(k * math.cos(th * j / 9) - k * .7, k * 1.2 * math.sin(th * j / 9) - k * .6, .1 * math.sin(j)) for j in range(10)], [.1] + [.27] * 8 + [.1], [.05] + [.09] * 8 + [.05], 8, 'ceb')); pr[-1].location = (0, 0, -80)
    for i in range(n):
        o = bpy.data.objects.new('ceb', pr[i % 7].data); bpy.context.collection.objects.link(o); q = o.modifiers.new('s', 'SUBSURF'); q.levels = q.render_levels = 1; a, q = r.uniform(0, TAU), R * math.sqrt(r.random()); L.append((o, q * math.cos(a) * KX, q * math.sin(a) * KY, r.uniform(0, .9), r.uniform(-.35, .35), r.uniform(-.35, .35), r.uniform(0, 6)))
    return L
def diente(m, s=1.0, seed=0):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=40, ring_count=26, radius=1); o = bpy.context.object; o.name = 'diente'
    for v in o.data.vertices: x, y, z = v.co; u = (z + 1) / 2; k = math.hypot(x, y) or 1; r = max(0, 1 - u ** 2.6) ** .75 * .92 + .1 * (1 - u) + .05; q = r * min(1, k * (2.2 if u > .5 else 1.25)) / k * (1 + .06 * nv(x * 1.6 + seed, y, z)); X = x * q; X *= .98 if X > 0 else .55; v.co = (X - .55 * u * u + .1, y * q * .72, -1 + 2.75 * max(u, .06))
    smooth(o); o.data.materials.append(m); o.scale = (s,) * 3; return o
def lauro(): return laurel(verde_mat('laurel', ('#4E5F1E', '#7C8A34'), 0), 5.0, 1.0, 1)
def par(abre=0): a = codillo(0, abre); a.scale = (A_ESC,) * 3; b = codillo(7, 0); b.scale = (B_ESC,) * 3; poner(a, *C_LOC, *C_ROT); poner(b, *B_LOC, *B_ROT); return a, b
def tapa_():
    m = esmalte('#A32414', 'tapam'); T = lathe('tapa', [(0, 8.1), (.9, 8.05), (1.5, 7.7), (1.5, 7.2), (.8, 6.8), (.75, 6.2), (1.6, 6.0), (6, 5.7), (9.0, 4.9), (11.2, 3.2), (12.2, 1.0), (12.4, .35), (12.8, .2), (12.8, -.05), (12.2, -.15), (11.9, 1.0), (10.8, 2.9), (8.8, 4.4), (6, 5.2), (0, 5.5)], m, 160, 1); T.scale = (KX, KY, 1); return T
def jarra_():
    J = empty(); g = esmalte('#F4EFE2', 'loza', .18); b = lathe('jarra', [(0, 0), (2.9, 0), (3.2, .3), (3.1, 3), (2.7, 6.0), (2.9, 7.6), (2.7, 7.65), (2.5, 6.0), (2.9, 3), (3.0, .4), (0, .3)], g, 64, 1); b.parent = J; V = []
    for i in range(21):
        a = -1.35 + 2.7 * i / 20
        for j in range(10): q = TAU * j / 10; rr = 2.0 + .32 * math.cos(q); V.append((2.4 + rr * math.cos(a), .32 * math.sin(q), 4.2 + rr * 1.15 * math.sin(a)))
    mesh('asaj', V, [(i * 10 + j, i * 10 + (j + 1) % 10, (i + 1) * 10 + (j + 1) % 10, (i + 1) * 10 + j) for i in range(20) for j in range(10)], g).parent = J; return J
def botella():
    B = empty(); v = mat('vidrio', Base_Color=hexc('#2F4A1E'), Roughness=.08, Coat_Weight=1.0, Coat_Roughness=.02, Specular_IOR_Level=.6); b = lathe('botella', [(0, 0), (3.0, 0), (3.2, .4), (3.2, 9), (2.9, 10.6), (1.4, 12.6), (1.05, 13.8), (1.05, 17), (1.2, 17.1), (1.2, 17.7), (.85, 17.75), (.8, 16), (0, 15.8)], v, 64, 1); b.parent = B
    e = lathe('etiq', [(3.24, 2.6), (3.27, 2.7), (3.27, 7.8), (3.24, 7.9)], simple('papel', '#F1E3C2', .6), 64, 0); e.parent = B; return B
def agua_mat(col, name, tr=.5): return shadowless(mat(name, Base_Color=hexc(col), Transmission_Weight=tr, Roughness=.05, IOR=1.2, Coat_Weight=.7), .7)
LG = lambda c=(0, 0, 4): luces(c)

def pincho(T, punta, rot, lejos=0.0):
    """tenedor con la punta en un sitio; lejos: lo retira a lo largo de su mango"""
    d = Euler(rot).to_matrix() @ Vector((0, 1, 0)); T.location = Vector(punta) + d * lejos; T.rotation_euler = rot
# ---- el plato terminado
def servido():
    D = escena_plato(); f, T, bo = tiron(D); M = D['a'].matrix_world.copy(); LG()
    def mv(t, sube, rota=.2): D['cal'].anim(t); f(t, sube, rota)
    return D, mv
def s_heroe():
    D, mv = servido(); c = camera(*CAM, 8, None)
    def f(t): mv(t, -.3 + 1.5 * ez(t / 1.5)); q = ez(t / 1.9); aim(c, mixv(CAM[0], (-1.5, -33, 32), q), mixv(CAM[1], (-1.0, -1, 9.2), q))
    return f, rs((0, 1.4, 15))
def s_detalle():
    D, mv = servido(); c = camera((0, 0, 0), (1, 0, 0), 60, 9, None)
    def f(t): mv(t + 1.4, .1 + 1.7 * ez(t / 2.6), .2 + .25 * ez(t / 2.6)); q = t / 2.7; aim(c, mixv((-14, -31, 25), (-3, -34, 26), q), mixv((-1.6, -2.8, 12.2), (-1.2, -2.8, 12.7), q)); c.data.lens = 52 - 2 * q
    return f, rs((0, 2.7, 15))
def s_cierre():
    D, mv = servido(); c = camera(*CAM, 8, None)
    def f(t): mv(t + 2, .2 + 1.3 * ez(t / 4) + .2 * math.sin(t * 1.3), .15); a = .42 * (1 - ez(t / 6.5)); q = ez(t / 5); r = 35 + 10.5 * q; aim(c, (-r * math.sin(a), -r * math.cos(a), 31 + 11 * q), (-.8 * (1 - q), 0, 9.2 - 2.2 * q))
    return f, rs((0, 8.5, 7.5))

# ---- el error: a borbotones
def s_error():
    estado(.84, 0, .35); cocotte(); C = salsa_mat(('#8A5A2A', '#B08048', '#CDA36C'), 'turbia'); a, b = par(); zm = zana_mat(); cal = caldo(C, ZS, amp=.26, boil=.7); Z = zanas(zm, ZS + .2, 9); [poner(o, x, y, z, rx, ry, rz) for o, x, y, z, rx, ry, rz in Z]; arde = fuego(); bu = burbujas(C, 60, 10.4, .55, 1.25); gt = bola_(C); r = RND(2); GS = [(inst(gt, 'gota'), r.uniform(0, TAU), r.uniform(6, 10), r.random(), r.uniform(.1, .22)) for _ in range(26)]; T = tenedor(metal_mat()); T.scale = (1.15,) * 3; LG(); c = camera(*CAM, 8, None)
    def f(t):
        arde(t, 1.5); tt = t * 1.7; cal.anim(tt); bu(t, cal, 2.0); po = seg(t, 3.0, .35); g = max(0, math.sin((t - 3.3) * 7.5)) * po
        for o, x, y, z, rx, ry, rz in Z: poner(o, x + .3 * nv(x, t * 2.4, 0), y + .3 * nv(y, 3, t * 2.4), z + .9 * cal.h(x, y, tt), rx + .5 * nv(x, t * 2, 1), ry + .5 * nv(y, 4, t * 2), rz)
        poner(a, C_LOC[0] + .12 * nv(1, t * 4, 0), C_LOC[1], C_LOC[2] + .22 * nv(2, 0, t * 4) - .30 * g, C_ROT[0] + .05 * nv(3, t * 3, 0), C_ROT[1] - .05 * g, C_ROT[2]); poner(b, B_LOC[0], B_LOC[1], B_LOC[2] + .25 * nv(5, 0, t * 4), B_ROT[0] + .06 * nv(6, t * 3, 0), *B_ROT[1:])
        for o, an, q, ph, s in GS: u = (t * 1.6 + ph) % 1; o.location = ((q + u) * math.cos(an) * KX, (q + u) * math.sin(an) * KY, ZS + 14 * u * (1 - u) * (.6 + .5 * ph)); o.scale = (s,) * 3
        pincho(T, (C_LOC[0] - 1.2, C_LOC[1] - 1.5, C_LOC[2] + 4.55 - .3 * g), (.27 + .05 * g, .1, -1.14), 22 * (1 - po) + 1.3 * (1 - g)); [setattr(o, 'hide_render', po <= 0) for o in T.children]
        q = ez((t - 2.6) / 1.5); aim(c, mixv((.2 * math.sin(t * 17), -46, 41), (-3, -40, 37), q), mixv((.1 * math.sin(t * 21), 0, 5.4), (-.5, -.5, 6.6), q))
    return f, rs((0, 6.1, 15))

# ---- la carne cruda
def tabla(z=1.3): m = madera_mat(); o = lathe('tabla', [(0, 0), (13.6, 0), (14.1, .3), (14.1, 1.0), (13.7, 1.3), (0, 1.3)], m, 128, 0); return o
def s_carne():
    estado(0, 0, .35); tabla(); a, b = codillo(0, 0), codillo(7, 0); a.scale = (1.12,) * 3; b.scale = (1.05,) * 3; r = RND(3); sal, pim = simple('sal', '#FFFFFF', .4), simple('pim', '#2A211C', .6); s0, p0 = rock(.10, 1, sal), rock(.11, 2, pim); [(o.modifiers.clear(), poner(o, 0, 0, -60)) for o in (s0, p0)]; P1 = ((-1.0, -4.0, 5.5), (0, -.10, -.18)); P2 = ((1.4, 5.4, 5.3), (.2, -.08, 2.95)); poner(a, *P1[0], *P1[1]); poner(b, *P2[0], *P2[1]); bpy.context.view_layer.update()
    T = BVHTree.FromPolygons([o.matrix_world @ v.co for o in (a, b) for v in o.data.vertices], [tuple(i + k for i in p.vertices) for o, k in ((a, 0), (b, len(a.data.vertices))) for p in o.data.polygons]); G = []
    for i in range(520):
        x, y = r.gauss(-.5, 4), r.gauss(.4, 3.6); h = T.ray_cast(Vector((x, y, 30)), Vector((0, 0, -1)))[0]
        if h: G.append((inst(s0 if i % 5 else p0, 'grano'), x, y, h.z, r.random(), i % 5 == 0))
    LG(); c = camera((0, -45, 38), (0, 0, 5.6), 38, 8, None)
    def f(t):
        for o, P, t0 in ((a, P1, .25), (b, P2, 1.75)):
            u = min(1, max(0, (t - t0) / .36)); d = t - t0 - .36; poner(o, P[0][0], P[0][1], P[0][2] + 20 * (1 - u * u) + (.5 * math.exp(-d * 9) * abs(math.sin(d * 15)) if d > 0 else 0), P[1][0] + .4 * (1 - u), P[1][1] + (.05 * math.exp(-d * 7) * math.sin(d * 22) if d > 0 else 0), P[1][2]); o.hide_render = t < t0 - .02
        for o, x, y, h, u, pi in G: q = (t - (5.55 if not pi else 5.95) - .5 * u) / .32; o.location = (x * max(.5, min(1, q)), y * max(.5, min(1, q)), h + .05 + 13 * (1 - min(1, q) ** 2)) if q > 0 else (0, 0, -60)
        q = ez(t / 7); a_ = -.35 + .6 * q; R = 46 - 5 * q; aim(c, (R * math.sin(a_), -R * math.cos(a_), 38 - 3 * q), (0, 0, 5.4))
    return f, rs((0, .8, 30), (.8, 1.7, 7.5), (1.7, 2.4, 30), (2.4, 5.5, 7.5), (5.5, 6.8, 30), (6.8, 7.1, 15))

# ---- dorar
def s_dorar():
    estado(0, 0, .8); cocotte(); C = salsa_mat(ACEITE, 'aceite'); a, b = par(); cal = caldo(C, 1.7, amp=.04, boil=.10); cal.z0 = 1.7; bu = burbujas(C, 70, 9.4, .12, .34); LG(); c = camera(*CAM, 8, None)
    def f(t):
        cal.anim(t * 1.5); bu(t, cal, 2.6); k = seg(t, .2, 3.4); estado(k, 0, .8); an = 1.7 * seg(t, 1.1, .6) + 1.7 * seg(t, 2.6, .6) + 2.88 * seg(t, 3.5, .5); mezcla(C, ACEITE, FOND, seg(t, 1.5, 3)); ou = seg(t, 4.25, .9); s = lambda t0: 1.3 * math.sin(math.pi * min(1, max(0, (t - t0) / .6)))
        girar(a, (C_LOC[0], C_LOC[1], 5.9 + s(1.1) + s(2.6) + 13 * ou), C_ROT, an, A_ESC); girar(b, (B_LOC[0], B_LOC[1], 5.0 + s(1.2) + s(2.7) + 13 * seg(t, 4.4, .9)), B_ROT, -an * 1.0, B_ESC)
        q = ez(t / 4.5); aim(c, mixv((-6, -42, 39), (4, -41, 39), q), (0, 0, 6.6))
    return f, rs((0, 1.1, 7.5), (1.1, 1.8, 15), (1.8, 2.6, 7.5), (2.6, 4.2, 15), (4.2, 5.4, 30))

# ---- sofrito
def sofrito_():
    cm = simple('cebolla', '#EFE3BE', .25, .4, .8); Z = zanas(zana_mat(), 2.3); Q = cebollas(cm, 170); am = simple('ajo', '#F3E4BE', .3, .3, .6); r = RND(5); A = [(diente(am, 1.25, i), x, y, 2.6, 1.4, .3 * i, i * 1.9) for i, (x, y) in enumerate([(-3.4, -4.4), (4.2, -3.4), (-1.0, 4.6), (6.6, 3.0)])]; return cm, am, Z, Q, A
CEB = ('#EFE3BE', '#CF8A34'); AJ = ('#F3E4BE', '#DDA04A')
def tinte(m, c, k): m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (*mixv(hexc(c[0]), hexc(c[1]), k), 1)
def s_sofrito():
    cocotte(); C = salsa_mat(FOND, 'fondo'); cal = caldo(C, 1.6, amp=.04, boil=.08); bu = burbujas(C, 60, 9.4, .1, .26); cm, am, Z, Q, A = sofrito_(); r = RND(1); L = [(o, x, y, 1.75 + z, rx, ry, rz, 1.35 + .75 * r.random()) for o, x, y, z, rx, ry, rz in Q] + [(*o, 2.55 + .7 * i / len(Z)) for i, o in enumerate(Z)] + [(*o, 3.55 + .14 * i) for i, o in enumerate(A)]; LG(); c = camera(*CAM, 8, None)
    def f(t):
        cal.anim(t * 1.5); bu(t, cal, 2.4); k = seg(t, 4.0, 2.2); tinte(cm, CEB, k * .8); tinte(am, AJ, k * .8); g = .16 * max(0, t - 1.6)
        for i, (o, x, y, z, rx, ry, rz, t0) in enumerate(L):
            q = (t - t0) / .36
            if q <= 0: o.location = (0, 0, -60); continue
            u = min(1, q); cs, sn = math.cos(g), math.sin(g); X, Y = x * cs - y * sn * KX, x * sn / KX + y * cs; d = t - t0 - .36; poner(o, X, Y, z + 15 * (1 - u * u) + (.3 * math.exp(-d * 8) * abs(math.sin(d * 13)) if d > 0 else 0) + .6 * cal.h(X, Y, t * 1.5) + .1 * math.sin(t * 5 + i) * k, rx + 2 * (1 - u) + .05 * math.sin(t * 6 + i), ry + .05 * math.cos(t * 5 + i), rz + g)
        q = ez(t / 6.4); aim(c, mixv((0, -45, 43), (3, -40, 39), q), (0, 0, 5.6))
    return f, rs((0, 1.3, 7.5), (1.3, 4.5, 30), (4.5, 6.6, 7.5))

# ---- vino, codillos, caldo y laurel
def s_liquido():
    estado(1, 0, .8); cocotte(); C = salsa_mat(FOND, 'fondo'); cal = caldo(C, 1.6, amp=.05, boil=.06); cal.z0 = 1.6; bu = burbujas(C, 46, 9.6, .25, .6); cm, am, Z, Q, A = sofrito_(); tinte(cm, CEB, .8); tinte(am, AJ, .8); a, b = par(); la = lauro(); B = botella(); J = jarra_(); V1 = agua_mat('#F0D67A', 'vino'); V2 = agua_mat('#C98A3A', 'caldoc', .25); h1, f1 = hilo(V1); h2, f2 = hilo(V2); LG(); c = camera(*CAM, 8, None); L = [(o, x, y, .15 + z, rx, ry, rz) for o, x, y, z, rx, ry, rz in Q] + [(o, x, y, z - 1.6, rx, ry, rz) for o, x, y, z, rx, ry, rz in Z + A]
    def f(t):
        l1, l2 = seg(t, .55, 1.7), seg(t, 5.6, 1.6); z = 1.6 + .75 * l1 - .2 * seg(t, 2.3, 1.2) + 1.95 * l2; nivel(cal, z); cal.boil = .06 + .30 * seg(t, 2.1, .4) * (1 - seg(t, 3.6, .8)); cal.amp = .05 + .10 * (l2 * (1 - l2) * 4 + l1 * (1 - l1) * 4); cal.anim(t * 1.4); bu(t, cal, 1.8, .02 + seg(t, 2.1, .4) * (1 - .8 * seg(t, 3.6, .8))); mezcla(C, FOND, ('#8E5218', '#B5782C', '#D09A4A'), max(l1 * .6, l2))
        for i, (o, x, y, dz, rx, ry, rz) in enumerate(L): e = 1 + .06 * l2; poner(o, x * e, y * e, z + (dz * (1 - .55 * l2) if i >= len(Q) else dz * (1 - 1.2 * l2) - (.35 if i % 2 else 0) * l2) + .7 * cal.h(x, y, t * 1.4), rx + .08 * math.sin(t * 4 + i), ry + .08 * math.cos(t * 3.4 + i), rz)
        for o, P, Rr, t0 in ((a, C_LOC, C_ROT, 4.0), (b, B_LOC, B_ROT, 4.35)): u = min(1, max(0, (t - t0) / .42)); d = t - t0 - .42; poner(o, P[0], P[1], P[2] + 18 * (1 - u * u) - (.35 * math.exp(-d * 6) * math.sin(d * 12) if d > 0 else 0), Rr[0] + .3 * (1 - u), *Rr[1:]); o.hide_render = t < t0
        for ob, t0, t1, D, H, fh in ((B, .05, 2.2, 1.95, (8.4, -2.0, 16.6), f1), (J, 5.2, 7.2, 1.05, (10.4, 2.0, 13.4), f2)):
            en, fu = seg(t, t0, .4), seg(t, t1, .45); g = seg(t, t0 + .2, .35) * (1 - seg(t, t1 - .15, .35)); an = D * g; bot = ob is B; w = Vector(H) + Vector((16 * (1 - en) + 16 * fu, 0, 0)); Mx = Matrix.Rotation(-an, 4, 'Y')
            piv = Vector((-.9, 0, 17.6) if bot else (-2.8, 0, 7.6)); q = w - (Mx @ piv if bot else Mx @ Vector((0, 0, 0))); poner(ob, *(q if bot else w), 0, -an, 0); sh = 0 < en and fu < 1; [setattr(o, 'hide_render', not sh) for o in ob.children]
            on = seg(t, t0 + .5, .15) * (1 - seg(t, t1 - .15, .15)); p = w if bot else Matrix.LocRotScale(w, Euler((0, -an, 0)), None) @ piv
            fh((p.x - .25, p.y, p.z - .05), z, t, .38 if bot else .6, on, .15) if on > .01 else fh((0, 0, -60), -61, t, .001, 0)
        q = seg(t, 7.2, .6); poner(la, 7.0 + 1.2 * math.sin(q * 5) * (1 - q), -4.0, z + .55 + 13 * (1 - q) + (cal.h(7, -4, t * 1.4) if q >= 1 else 0), .15 + .5 * (1 - q), -.2 + .8 * math.sin(q * 7) * (1 - q), -.9 + 2 * (1 - q)); la.hide_render = t < 7.15
        q = ez(t / 8.6); aim(c, mixv((-2, -45, 43), (2, -43, 41), q), (0, 0, 7.0))
    return f, rs((0, .6, 30), (.6, 2.0, 10), (2.0, 2.7, 30), (2.7, 4.0, 7.5), (4.0, 5.9, 30), (5.9, 6.9, 10), (6.9, 8.0, 30), (8.0, 8.9, 7.5))

# ---- la olla en marcha
def olla(guiso=0.0, patata=False, col=FLACA, z=ZS, abre=0, n=14):
    estado(1, guiso); cocotte(); C = salsa_mat(col, 'caldoo'); a, b = par(abre); Z = zanas(zana_mat(), z + .2, 9 if patata else n); [poner(*q) for q in Z]; G = [q[0] for q in Z]; pt = []
    if patata: pm = patata_l(); r = RND(4); pt = [(rock(r.uniform(1.7, 1.95), 20 + i, pm), x, y, i) for i, (x, y) in enumerate([(-8.6, -5.4), (10.4, 2.6), (-4.6, -8.2), (6.0, 7.8), (4.4, -8.0), (-5.4, 7.4)])]
    la = lauro(); poner(la, 7.4, -3.0, z + .65, .15, -.25, -.9); cal = caldo(C, z, [a, b] + G, amp=.05, boil=.05); cal.anim(0); ceb(cal, 50); aceite(cal, 34, 10); K = [(q[0], *q[1:]) for q in Z]
    def mv(t, k=1.0):
        cal.anim(t)
        for i, (o, x, y, zz, rx, ry, rz) in enumerate(K): poner(o, x, y, zz + k * cal.h(x, y, t), rx + .05 * k * math.sin(t * 2.1 + i), ry + .05 * k * math.cos(t * 1.8 + i), rz)
        la.location.z = z + .65 + k * cal.h(7.4, -3, t)
    return dict(a=a, b=b, C=C, cal=cal, mv=mv, pt=pt, la=la)
def s_giro():
    D = olla(.15); LG(); c = camera(*CAM, 8, None); D['cal'].boil = .10
    def f(t): D['mv'](t, 1.3); q = ez(t / 2.9); aim(c, mixv((-7, -40, 37), (-15, -21, 21), q), mixv((0, 0, 6.6), (-3.4, -1.8, 6.4), q)); c.data.lens = 40
    return f, rs((0, 3.0, 10))
def s_porque():
    """el codillo abierto: las vainas blancas de colágeno se vuelven gelatina, y el trozo se suelta"""
    estado(0, 0); tabla(); a = codillo(0, 1); P = ((-.4, -1.0, 6.1), (-.12, -.16, -.22), 1.42); poner(a, *P[0], *P[1]); a.scale = (P[2],) * 3; co = mat('colageno', Base_Color=hexc('#FBF3EA'), Roughness=.35, Coat_Weight=.6, Coat_Roughness=.1, Subsurface_Weight=.3, Subsurface_Scale=.2); r = RND(12); bpy.context.view_layer.update(); me = a.data; bv = BVHTree.FromPolygons([v.co for v in me.vertices], [tuple(p.vertices) for p in me.polygons]); H = []
    for i in range(46):
        y0 = -3.3 + 4.3 * (i + r.random()) / 46; x0 = r.uniform(-4.4, -2.6); L = r.uniform(2.6, 5.0); Pp = []
        for j in range(15):
            x = x0 + L * j / 14; y = y0 + .30 * math.sin(x * 1.1 + i) ; h = bv.ray_cast(Vector((x, y - 4.2, 5.4)), Vector((0, .62, -.78)))
            if h[0] and ell([np.array([h[0].x]), np.array([h[0].y]), np.array([h[0].z])], (-1.1, -2.9, 2.5), (4.5, 3.95, 3.8))[0] < .25: Pp.append(h[0] + h[1] * .03)
        if len(Pp) > 6: w = r.uniform(.05, .13); n = len(Pp); o = tubo(co, [tuple(q) for q in Pp], [w * (.3 + .9 * math.sin(math.pi * (k + .3) / n)) for k in range(n)], [w * .7] * n, 8, 'vaina'); o.parent = a; H.append((o, [v.co.copy() for v in o.data.vertices], r.random(), i))
    D = dict(S=salsa_mat(), a=a, cal=type('X', (), dict(z=1.35))()); cod.A_LOC, cod.A_ROT, cod.A_ESC = P; f0, T, bo = tiron(D); LG((0, 0, 5)); c = camera((0, -40, 34), (0, 0, 6.4), 41, 8, None); goc = [o for o in bpy.data.objects if o.name.split('.')[0] in ('hebra', 'bocado', 'pua', 'mangot', 'gota', 'hilo')]
    def f(t):
        k = seg(t, 2.8, 3.0); estado(k, k, .5 + .45 * k); b = co.node_tree.nodes['Principled BSDF']; g = seg(t, 4.0, 2.0); b.inputs['Base Color'].default_value = (*mixv(hexc('#FFF9F2'), hexc('#E8A04A'), g), 1); b.inputs['Transmission Weight'].default_value = .55 * g; b.inputs['Roughness'].default_value = .35 - .27 * g; pu = .5 + .5 * math.sin((t - 1.7) * 9) if 1.6 < t < 2.7 else 0; b.inputs['Emission Color'].default_value = (1, .95, .85, 1); b.inputs['Emission Strength'].default_value = .5 * pu * (1 - g)
        for o, V, u, i in H:
            e = ez((g * 1.5 - .5 * u)); z = Vector((0, 0, -.16)) * e; n = len(V) // 8
            for j, v in enumerate(o.data.vertices): m = j // 8; ce = sum((V[m * 8 + q] for q in range(8)), Vector()) / 8; v.co = ce + (V[j] - ce) * (1 + .5 * e * math.sin(m * 1.7 + i) - .35 * e) + z
            o.data.update()
        on = t > 6.0; [setattr(o, 'hide_render', not on) for o in goc]
        if on: f0(t, -4.2 + 4.4 * seg(t, 6.15, 1.5), .15)
        q = ez(t / 5.5); q2 = seg(t, 5.7, 1.2); aim(c, mixv(mixv((-9, -38, 33), (-5, -31, 29), q), (-2, -42, 34), q2), mixv(mixv((-.4, -.6, 6.0), (-1.2, -1.4, 6.6), q), (-.6, 0, 8.2), q2))
    return f, rs((0, 6.0, 7.5), (6.0, 8.1, 15))

# ---- tapar, vuelta, punto
def s_tapa():
    D = olla(.2); arde = fuego(); T = tapa_(); bu = burbujas(D['C'], 16, 10, .2, .42); LG(); c = camera((0, -46, 41), (0, 0, 5.8), 37, 8, None)
    def f(t):
        arde(t, 1.3 - .9 * seg(t, 1.6, .8)); D['cal'].boil = .10; D['mv'](t); bu(t, D['cal'], .9); d = t - 1.45; k = seg(t, .75, .7); ab = seg(t, 3.75, .55); T.location = (21 * ab, 2 * ab, 6.7 + 17 * (1 - k) + (.35 * math.exp(-d * 9) * abs(math.sin(d * 16)) if d > 0 else 0) + 1.5 * ab + 4 * math.sin(math.pi * ab)); T.rotation_euler = (.10 * (1 - k) + .32 * ab, .5 * ab + (.04 * math.exp(-d * 6) * math.sin(d * 20) if d > 0 else 0), 0); T.hide_render = t < .7
        q = ez(t / 5.6); a = -.12 + .3 * q; aim(c, (46 * math.sin(a), -46 * math.cos(a), 41), (0, 0, 6.0))
    return f, rs((0, .75, 7.5), (.75, 2.0, 30), (2.0, 3.7, 7.5), (3.7, 4.4, 30), (4.4, 5.8, 10))
def s_vuelta():
    D = olla(.4, True, ('#7E4A16', '#A96C24', '#C89040')); bu = burbujas(D['C'], 16, 10, .2, .42); LG(); c = camera(*CAM, 8, None); T = tenedor(metal_mat()); T.scale = (1.15,) * 3
    def f(t):
        k = seg(t, .4, 5.0); estado(1, .4 + .4 * k); D['cal'].boil = .10; D['mv'](t); bu(t, D['cal'], .9); s = lambda t0: 1.9 * math.sin(math.pi * min(1, max(0, (t - t0) / 1.0))); u = seg(t, 1.35, 1.0); girar(D['a'], (C_LOC[0], C_LOC[1], C_LOC[2] + s(1.35)), C_ROT, -math.pi * u, A_ESC); girar(D['b'], (B_LOC[0], B_LOC[1], B_LOC[2] + s(1.75)), B_ROT, math.pi * seg(t, 1.75, 1.0), B_ESC)
        en = seg(t, .7, .5); ou = seg(t, 2.45, .5); pincho(T, (C_LOC[0] - 1.0, C_LOC[1] - 2.6 - 1.4 * u, C_LOC[2] + 3.0 - 1.0 * u + s(1.35)), (.32 - .1 * u, .1, -1.12), 22 * (1 - en) + 22 * ou); [setattr(o, 'hide_render', t < .65 or t > 3) for o in T.children]
        for o, x, y, i in D['pt']: q = min(1, max(0, (t - 5.0 - .17 * i) / .36)); d = t - 5.36 - .17 * i; poner(o, x, y, ZS + .15 + 15 * (1 - q * q) + (D['cal'].h(x, y, t) - .5 * math.exp(-d * 6) * math.sin(d * 12) if d > 0 else 0), i + 1.5 * (1 - q), i * 2, i); o.hide_render = q <= 0
        q = ez(t / 6.8); aim(c, mixv((5, -43, 41), (-4, -42, 40), q), (0, 0, 7.0))
    return f, rs((0, .6, 7.5), (.6, 3.0, 30), (3.0, 4.9, 7.5), (4.9, 6.5, 30), (6.5, 7.0, 15))
def s_punto():
    D = olla(1, True, ('#7E4A16', '#A96C24', '#C89040')); [poner(o, x, y, ZS + .15, i, i * 2, i) for o, x, y, i in D['pt']]; bu = burbujas(D['C'], 34, 10, .25, .6); LG(); c = camera(*CAM, 8, None); T = tenedor(metal_mat()); T.scale = (1.15,) * 3; bs = D['C'].node_tree.nodes['Principled BSDF']
    def f(t):
        k = seg(t, 4.4, 2.2); mezcla(D['C'], ('#7E4A16', '#A96C24', '#C89040'), SAL, k); bs.inputs['Roughness'].default_value = .25 - .13 * k; h = seg(t, 4.0, .6) * (1 - .7 * seg(t, 6.0, 1.0)); D['cal'].boil = .08 + .30 * h; D['mv'](t, 1.2); bu(t, D['cal'], 1.3, .35 + .65 * h); en = seg(t, .1, .55); ho = seg(t, .95, .85); ou = seg(t, 2.75, .55); pincho(T, (C_LOC[0] - 2.4, C_LOC[1] - 2.6, C_LOC[2] + 2.0), (.33, .05, -1.12), 22 * (1 - en) + 3.6 * (1 - ho * (1 - ou)) + 20 * ou); [setattr(o, 'hide_render', t > 3.35) for o in T.children]
        poner(D['a'], C_LOC[0], C_LOC[1], C_LOC[2] - .10 * ho * (1 - ou), *C_ROT); q = seg(t, 3.2, 3.6); a = -.15 + .55 * q; r = 42 - 8 * q; aim(c, (r * math.sin(a), -r * math.cos(a), 40 - 9 * q), (0, -.4 * q, 6.9 - .6 * q))
    return f, rs((0, .8, 30), (.8, 1.9, 15), (1.9, 2.7, 7.5), (2.7, 3.4, 30), (3.4, 7.4, 7.5))

if __name__ == '__main__':
    n, d, pct, spp = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]); os.makedirs(d, exist_ok=True); reset(pct=pct, spp=spp); mundo(); fondo_c()
    bpy.context.scene.render.threads_mode = 'FIXED'; bpy.context.scene.render.threads = int(os.environ.get('HILOS', 4))
    f, ts = globals()['s_' + n]()
    if len(sys.argv) > 5 and sys.argv[5] == 'cuenta': print('CUENTA', n, len(ts)); sys.exit()
    if len(sys.argv) > 5: ts = [float(x) for x in sys.argv[5].split(',')]
    for t in ts:
        p = f'{d}/{n}_{round(t * 1000):05d}.png'
        if os.path.exists(p) and len(sys.argv) <= 5: continue
        t0 = time.time(); f(t); render(p); print('FOTO', n, round(t, 2), round(time.time() - t0, 1), flush=True)
