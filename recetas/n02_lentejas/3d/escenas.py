# n02 lentejas · escenas 3D.  uso: escenas.py <escena> <carpeta> <pct> <spp> [t1,t2,…]  (sin tiempos: toda la secuencia; se puede reanudar)
from lent import *
rng = lambda T, f, a=0: [a + i / f for i in range(int(round((T - a) * f)) + 1)]
ez = lambda x: (lambda u: u * u * (3 - 2 * u))(min(1, max(0, x)))
seg = lambda t, a, d: ez((t - a) / d)
def mixv(a, b, k): return tuple(x + (y - x) * k for x, y in zip(a, b))
def rampa(m, cs, i=0):
    e = [x for x in m.node_tree.nodes if x.type == 'VALTORGB'][i].color_ramp.elements
    for el, c in zip(e, cs): el.color = (*c, 1)
def mezcla(m, A, B, k, i=0): rampa(m, [mixv(hexc(a), hexc(b), k) for a, b in zip(A, B)], i)
def bola(m, r=1, n='bola'): bpy.ops.mesh.primitive_uv_sphere_add(segments=20, ring_count=12, radius=r); o = smooth(bpy.context.object); o.name = n; o.data.materials.append(m); o.location = (0, 0, -80); return o
def esparce(n, R, sep, seed, hueco=0):
    r = RND(seed); L = []
    for i in range(n):
        for _ in range(80):
            a, q = r.uniform(0, TAU), hueco + (R - hueco) * math.sqrt(r.random()); x, y = q * math.cos(a), q * math.sin(a)
            if all((x - u) ** 2 + (y - v) ** 2 > sep * sep for u, v in L): break
        L.append((x, y))
    return L
def visible(o, k): o.scale = (k, k, k) if k > .002 else (.001,) * 3
GUI = ('#8A3606', '#AC4E0A', '#C96E16'); CLARO = ('#7E3E12', '#96521C', '#AE6C2C'); ACE = ('#9A4A10', '#B5641A', '#CC8428')

# ---- el plato terminado
def servido():
    D = escena_olla(820, 'barro'); S, j, L = cargada(D['MT'], D['C']); S.scale = (1.34,) * 3; h, fh = hilo(D['C']); G = [bola(D['C'], 1, 'gota') for _ in range(3)]
    def mv(t, sube=0, k=1.0):
        poner(S, -.9, -1.6, 10.7 + sube + .15 * math.sin(t * 1.9), .18 + .03 * math.sin(t * 1.5), .04 + .04 * math.sin(t * 1.3), -.8 + .03 * math.sin(t)); D['cal'].anim(t); D['mv'](t); j.anim(t); bpy.context.view_layer.update()
        q = S.matrix_world @ Vector((-1.5, -3.2, -.35)); fh(q, ZL, t, .3 * (.8 + .25 * math.sin(t * 2.6)), k)
        for i, g in enumerate(G):
            u = (t * 1.15 + i / 3) % 1; p = S.matrix_world @ Vector((-.6 + .9 * i, -3.4 + .25 * i * i, -1.0)); z = p.z - .2 - 30 * max(0, u - .4) ** 2; s = .2 * min(1, u / .35) if z > ZL + .2 else .001; g.location = (p.x, p.y, z); g.scale = (s, s, s * 1.3)
    luces(); return D, mv
def s_heroe():
    D, mv = servido(); c = camera(*CAMA, 8, None)
    def f(t): mv(t, .55 * ez(t / 1.4)); q = ez(t / 1.9); aim(c, mixv(CAMA[0], (-1.0, -38, 31.5), q), mixv(CAMA[1], (-.4, -.6, 7.4), q))
    return f, rng(1.4, 10)
def s_detalle():
    D, mv = servido(); c = camera((0, 0, 0), (1, 0, 0), 62, 8, None)
    def f(t): mv(t, .4 + .5 * ez(t / 3)); q = t / 4.1; aim(c, mixv((-9, -34, 24), (5, -35, 26), q), mixv((-.7, -1.4, 10.1), (-.5, -1.4, 10.4), q)); c.data.lens = 62 - 10 * ez(q)
    return f, rng(4.1, 7)
def s_cierre():
    D, mv = servido(); c = camera(*CAMA, 8, None)
    def f(t): mv(t); a = .35 * (1 - ez(t / 6)); q = ez(t / 4.6); r = 36 + 11 * q; aim(c, (-r * math.sin(a), -r * math.cos(a), 29 + 9 * q), (0, 0, 7.6 - .5 * q))
    return f, rng(9.0, 6)
def s_giro():
    D = escena_olla(); luces(); c = camera(*CAMA, 8, None); D['cal'].boil = .07
    def f(t): D['cal'].anim(t); D['mv'](t, 1.4); a = -.55 + 1.0 * t / 4.2; q = ez(t / 4.2); r = 33 - 5 * q; aim(c, (r * math.sin(a), -r * math.cos(a), 25 - 3 * q), (0, 0, 5.6)); c.data.lens = 40
    return f, rng(4.2, 8)

# ---- error 1: el pimentón que se quema
def polvo(M, n, seed, cx, cy, s=2.1):
    r = RND(seed); b = rock(.16, 5, M, .8, 'polvo'); b.modifiers.clear(); b.location = (0, 0, -60); return [(inst(b, 'polvo'), cx + r.gauss(0, s), cy + r.gauss(0, s * .85), r.uniform(.35, 1.0), r.random()) for _ in range(n)]
def fuego(zb=0):
    n_ = simple('hierro', '#2A2C33', .5, 0, .3); O = [lathe('hogar', [(0, 0), (7.5, 0), (7.9, .3), (7.9, 1.2), (7.4, 1.5), (5.0, 1.5), (0, 1.5)], n_, 96, 0)]; fl = bpy.data.materials.new('llama'); fl.use_nodes = True; N = NT(fl); e = N.add('ShaderNodeEmission'); e.inputs[0].default_value = (*hexc('#3FA0FF'), 1); e.inputs[1].default_value = 2.4; N.ln(e.outputs[0], N.o.inputs[0]); L = []
    for i in range(24): a = TAU * i / 24; q = lathe('llama', [(0, 0), (.62, .1), (.72, .7), (.42, 1.7), (.12, 2.6), (0, 2.9)], fl, 16, 1); q.location = (7.6 * math.cos(a), 7.6 * math.sin(a), 1.3); L.append(q)
    for i in range(4): bpy.ops.mesh.primitive_cube_add(size=1); q = bpy.context.object; q.name = 'parrilla'; q.data.materials.append(n_); a = TAU * i / 4 + .785; q.scale = (6, .7, .5); q.location = (9.4 * math.cos(a), 9.4 * math.sin(a), 3.0); q.rotation_euler = (0, 0, a); O.append(q)
    G = empty((0, 0, zb)); [setattr(q, 'parent', G) for q in O + L]
    def arde(t, k): [setattr(q, 'scale', (.8 + .3 * k, .8 + .3 * k, k * (.85 + .25 * math.sin(t * 13 + i * 2.4)))) for i, q in enumerate(L)]
    return G, arde
def s_error1():
    m = mat('acero', Base_Color=(.62, .62, .62), Metallic=.8, Roughness=.3); lathe('sarten', [(0, 0), (10.6, 0), (11.6, .5), (12.8, 2.8), (13.2, 3.0), (13.4, 2.8), (12.9, 2.2), (11.7, -.1), (10.6, -.6), (0, -.6)], m, 160, 1); ma = cubo(simple('mango', '#2B2320', .4, 0, .4), 11, 1.9, .9, 3, 0, 'mangos'); poner(ma, 14.2, 9.0, 4.0, 0, -.12, .56); bpy.data.objects['mesa'].location.z = -4.1
    C = caldo_l(ACE, 'aceite', .1); cal = Caldo([], C, z=.55, R=11.3, amp=.04, boil=.10); cal.anim(0); R_ = mat('pim', Base_Color=hexc('#C22A0C'), Roughness=.8); P = polvo(R_, 2600, 4, 0, 0, 3.0); G, arde = fuego(-4.0); AJ = simple('ajo', '#E8C98A', .4, .2, .4); A = [cubo(AJ, 1.1, .7, .3, i) for i in range(16)]; XY = esparce(16, 9.5, 2.3, 8); luces((0, 0, 1), .8); c = camera((0, -44, 36), (0, 0, 3.4), 38, 8, None); b = R_.node_tree.nodes['Principled BSDF']; ba = AJ.node_tree.nodes['Principled BSDF']
    def f(t):
        k = seg(t, .7, 1.9); arde(t, .5 + .25 * k); cal.boil = .10 + .12 * k; cal.anim(t); mezcla(C, ACE, ('#5E1C06', '#74280A', '#8C3A12'), k); b.inputs['Base Color'].default_value = (*mixv(hexc('#C22A0C'), hexc('#2A0C06'), k), 1); ba.inputs['Base Color'].default_value = (*mixv(hexc('#E8C98A'), hexc('#7A3C12'), k), 1)
        for i, (o, x, y, s, u) in enumerate(P):
            r = math.hypot(x, y); e = min(1, 10.4 / max(r, .1)); x, y = x * e, y * e; w = .12 * math.sin(t * 9 + i); o.location = (x + w, y + .1 * math.cos(t * 8 + i * 2), .62 + cal.h(x, y, t) + .75 * math.exp(-r * r / 9) * u); o.scale = (s * 1.35,) * 3
        for i, o in enumerate(A): x, y = XY[i]; poner(o, x + .1 * math.sin(t * 7 + i), y, .8 + cal.h(x, y, t), .1 * math.sin(t * 6 + i), 0, i)
        q = ez(t / 4); aim(c, mixv((0, -44, 36), (-5, -39, 33), q), (0, 0, 3.2))
    return f, rng(4.1, 8)

# ---- lentejas secas al cuenco
def s_pardina():
    M = lenteja_mat(LSEC, False, 'seca'); L = [lenteja(M, i, .55, .22, False) for i in range(5)]; [poner(o, 0, 0, -80) for o in L]; r = RND(5); P = []; N = 640
    lz = loza(); az = mat('ribete', Base_Color=hexc('#1F4FA0'), Roughness=.2, Coat_Weight=.8); lathe('cuenco', [(0, .3), (4.4, .3), (4.6, 0), (5.2, 0), (5.4, .5), (8.0, 2.6), (9.9, 5.6), (10.6, 8.2), (10.55, 8.45), (10.25, 8.4), (9.5, 5.8), (7.7, 3.1), (5.0, 1.2), (0, .9)], lz, 160, 1); lathe('ribete', [(10.61, 7.3), (10.72, 8.2), (10.6, 8.55), (10.3, 8.5), (10.4, 8.4), (10.55, 7.3)], az, 160, 0)
    f = CACHE + '/cuenco.json'
    for i in range(N): a, q = r.uniform(0, TAU), 7.0 * math.sqrt(r.random()); k = r.uniform(.86, 1.12); o = inst(L[i % 5], 'len'); o.scale = (k,) * 3; P.append(poner(o, q * math.cos(a), q * math.sin(a), 5.2 + 9 * i / N, r.uniform(-.5, .5), r.uniform(-.5, .5), r.uniform(0, 6)))
    if not os.path.exists(f):
        cu = lathe('cub', [(0, 4.6), (7.5, 4.9), (8.9, 5.6), (9.6, 7), (10.2, 9), (10.3, 40)], None, 64, 0); simular('cuenco', P, [cu]); bpy.data.objects.remove(cu)
    K = []
    for o, l in zip(P, json.load(open(f))): o.matrix_world = M4(l); K.append((o, o.location.copy(), o.rotation_euler.copy()))
    K.sort(key=lambda q: q[1].z); luces((0, 0, 5)); c = camera((0, -46, 37), (0, 0, 8.6), 44, 8, None); R0 = RND(9); J = [(R0.gauss(0, 1.1), R0.gauss(0, .9), R0.random()) for _ in K]; vis = lambda i: .05 + 2.6 * i / N; bajo = lathe('relleno', [(0, 4.7), (7.4, 5.0), (8.6, 5.6)], M, 48, 0)
    def f(t):
        for i, (o, p, e) in enumerate(K):
            t0 = vis(i) - .5; d = .5; u = (t - t0) / d
            if u <= 0: o.location = (0, 0, -60); continue
            x0, y0 = J[i][0], J[i][1]; u = min(1, u); o.location = (x0 + (p.x - x0) * u ** 2.2, y0 + (p.y - y0) * u ** 2.2, p.z + 22 * (1 - u * u)); o.rotation_euler = (e.x + (1 - u) * 5, e.y + (1 - u) * 3, e.z)
        q = ez((t - 2.7) / 2.6); a = .5 * ez((t - 2.7) / 4.3); r_ = 46 - 17 * q; aim(c, (r_ * math.sin(a), -r_ * math.cos(a), 37 - 9 * q), (0, 0, 8.6 - .6 * q))
    return f, rng(2.9, 10) + [2.9 + (i + 1) / 6 for i in range(25)]

# ---- sofrito
def sofrito(MT):
    CE = mat('cebolla', Base_Color=hexc('#EFD08A'), Roughness=.25, Subsurface_Weight=.4, Subsurface_Scale=.4, Coat_Weight=.5, Transmission_Weight=.35); AJ = simple('ajo', '#F3E6BE', .4, .3, .3); r = RND(11); L = []; Z = 2.0
    for lote, n, sep, mk_ in ((0, 80, 1.25, lambda i: cubo(CE, 1.3, .6, .18, i, .7)), (1, 17, 2.6, lambda i: rodaja(MT['z'], r.uniform(.85, 1.1), .5, 40 + i, 'r', .05, 0)), (2, 44, 1.6, lambda i: cubo(MT['v'], .95, .7, .26, i, .3)), (3, 26, 1.7, lambda i: cubo(AJ, .55, .45, .25, i))):
        for i, (x, y) in enumerate(esparce(n, 8.7, sep, 20 + lote)): L.append((mk_(i), x, y, Z + .16 * lote + r.uniform(0, .25), r.uniform(-.25, .25), r.uniform(-.25, .25), r.uniform(0, 6), lote, i / n))
    for i, (x, y) in enumerate([(-4.6, 4.4), (.4, 5.6), (5.0, 3.6), (-6.4, -.6), (-.8, .8), (4.2, -.8), (-3.4, -4.6), (1.6, -5.4), (6.4, -4.2)]): L.append((rodaja(MT['c'], r.uniform(1.5, 1.75), .62, i, 'piel', .07, .12, 1.06), x, y, Z + 1.0, r.uniform(-.2, .2), r.uniform(-.2, .2), r.uniform(0, 6), 4, i / 9))
    return L
def s_sofrito():
    MT = mats(); cazuela(barro_l()); C = caldo_l(('#A8661A', '#C07F22', '#D29A34'), 'aceite', .1); cal = Caldo([], C, z=1.75, R=9.55, amp=.04, boil=.05); cal.anim(0); L = sofrito(MT); luces(); c = camera(*CAMA, 8, None); T0 = [.35, 1.35, 2.2, 3.4, 5.75]; b = MT['c']
    def f(t):
        cal.boil = .05 + .06 * seg(t, 1, 1); cal.anim(t); mezcla(C, ('#A8661A', '#C07F22', '#D29A34'), ACE, seg(t, 6.2, 1.2)); g = .12 * max(0, t - .8)
        for i, (o, x, y, z, rx, ry, rz, lo, u) in enumerate(L):
            t0 = T0[lo] + u * (.7 if lo < 4 else .75); d = .36; k = (t - t0) / d
            if k <= 0: o.location = (0, 0, -60); continue
            h = 13 * (1 - min(1, k) ** 2); bo = .25 * math.exp(-(t - t0 - d) * 8) * abs(math.sin((t - t0) * 13)) if k > 1 else 0; cs, sn = math.cos(g), math.sin(g); X, Y = x * cs - y * sn, x * sn + y * cs
            poner(o, X, Y, z + h + bo + .8 * cal.h(X, Y, t), rx + .05 * math.sin(t * 6 + i) + 2 * (1 - min(1, k)), ry + .05 * math.cos(t * 5 + i), rz + g)
        q = ez(t / 7.4); aim(c, mixv((0, -47, 38), (0, -42, 36), q), (0, 0, 6.8))
    return f, rng(7.6, 8)

# ---- pimentón fuera del fuego
def juntar(objs):
    V = []; F = []; dg = bpy.context.evaluated_depsgraph_get()
    for o in objs: ev = o.evaluated_get(dg); me = ev.to_mesh(); b = len(V); V += [o.matrix_world @ v.co for v in me.vertices]; F += [tuple(b + i for i in p.vertices) for p in me.polygons]; ev.to_mesh_clear()
    return V, F
def palo(m, L=11):
    e = empty(); a = lathe('palo', [(0, 0), (.45, .02), (.5, .3), (.46, 3), (.42, L), (.3, L + .3), (0, L + .35)], m, 32, 0); a.location = (0, 0, 2.6); a.parent = e; b = bola(m, 1, 'pala'); b.scale = (1.7, .42, 2.4); b.location = (0, 0, 1.4); b.parent = e; return e
def s_pimenton():
    MT = mats(); pot = empty(); cz = cazuela(barro_l()); C = caldo_l(ACE, 'aceite', .1); cal = Caldo([], C, z=1.75, R=9.55, amp=.04, boil=.06); cal.anim(0); L = sofrito(MT)
    for o, x, y, z, rx, ry, rz, *_ in L: poner(o, x, y, z, rx, ry, rz)
    R_ = mat('pimenton', Base_Color=hexc('#B8240A'), Roughness=.85); PV = polvo(R_, 1500, 1, 0, -.4, 2.6); bpy.context.view_layer.update(); T = BVHTree.FromPolygons(*juntar([l[0] for l in L] + [cal.o])); alt = [(T.ray_cast(Vector((x, y, 30)), Vector((0, 0, -1)))[0] or Vector((0, 0, 2))).z for _, x, y, *_ in PV]
    mov = [l[0] for l in L] + [q[0] for q in PV]; rem = empty(); rem.parent = pot; [setattr(o, 'parent', rem) for o in mov]; [setattr(o, 'parent', pot) for o in cz + [cal.o]]; G, arde = fuego(); G.location = (-11, 2, 0); ma = lathe('tabla', [(0, 0), (11, 0), (11.4, .3), (11.4, 1.0), (11, 1.3), (0, 1.3)], madera_mat(), 96, 0); ma.location = (12, -1, 0)
    S, _ = cuchara(metal_mat(), L=9, w=1.9, l=2.5); mo = rock(1.55, 9, R_, .55, 'monton'); mo.parent = S; mo.location = (0, 0, -.1); w = palo(madera_mat()); luces((4, 0, 4)); c = camera(CAMA[0], CAMA[1], 25, 8, None); a0, b0 = Vector((-11, 2, 3.4)), Vector((12, -1, 1.3))
    def f(t):
        k = seg(t, 1.0, 1.3); arde(t, 1); pot.location = a0.lerp(b0, k) + Vector((0, 0, 3.2 * math.sin(math.pi * k))); cal.boil = .06 * (1 - k); cal.anim(t); z = seg(t, 2.1, .9); aim(c, mixv((-1.6, -47, 38), (12, -46, 38), z), mixv((-1.6, 0, 6.4), (12, -1, 8.2), z)); c.data.lens = 24.4 + 14.4 * z
        t0 = 2.9; en = seg(t, t0, .5); gi = seg(t, t0 + .6, .35); ou = seg(t, t0 + 1.35, .4); poner(S, 12 + 3.0 + 13 * (1 - en) + 14 * ou, -1.4, 13.6 + 3 * ou, 0, -1.9 * gi, -1.2); mo.scale = (max(.001, 1 - seg(t, t0 + .7, .4)),) * 3; S.scale = (1,) * 3 if en > 0 and ou < 1 else (.001,) * 3
        for i, ((o, x, y, sc, u), h) in enumerate(zip(PV, alt)): tt = t0 + .75 + u * .45; q = min(1, max(0, (t - tt) / .3)); o.location = (1.8 + (x - 1.8) * q, -.6 + (y + .6) * q, 11 + (h + .06 - 11) * q * q) if t > tt else (0, 0, -70); o.scale = (sc * (1 - .75 * seg(t, 4.9, 1.1)),) * 3
        mezcla(C, ACE, ('#9A2A08', '#B23A0C', '#C85A1C'), seg(t, 4.7, 1.0)); a = 1.5 * max(0, t - 4.75); rem.rotation_euler = (0, 0, a); e = seg(t, 4.35, .4); b = -.9 + a; poner(w, 12 + 4.2 * math.cos(b) + 16 * (1 - e), -1 + 4.2 * math.sin(b), 3.6 + 5 * (1 - e), -.32, .34, b + .8); w.scale = (1,) * 3 if t > 4.3 else (.001,) * 3
    return f, rng(6.2, 8)

# ---- lentejas, patata, laurel y agua
def jarra():
    J = empty(); g = loza(); b = lathe('jarra', [(0, 0), (2.9, 0), (3.2, .3), (3.1, 3), (2.7, 6.0), (2.9, 7.6), (2.7, 7.65), (2.5, 6.0), (2.9, 3), (3.0, .4), (0, .3)], g, 64, 1); b.parent = J; V = []
    for i in range(21):
        a = -1.35 + 2.7 * i / 20
        for j in range(10): q = TAU * j / 10; rr = 2.0 + .32 * math.cos(q); V.append((2.4 + rr * math.cos(a), .32 * math.sin(q), 4.2 + rr * 1.15 * math.sin(a)))
    mesh('asaj', V, [(i * 10 + j, i * 10 + (j + 1) % 10, (i + 1) * 10 + (j + 1) % 10, (i + 1) * 10 + j) for i in range(20) for j in range(10)], g).parent = J; return J
def agua_mat(col='#CFE6EA', name='agua'): return shadowless(mat(name, Base_Color=hexc(col), Transmission_Weight=.8, Roughness=.04, IOR=1.2, Coat_Weight=.6), .8)
def s_agua():
    MT = mats(); MT['l'] = lenteja_mat(LSEC, False, 'seca'); cazuela(barro_l()); C = agua_mat('#D8652A', 'aguilla'); cal = Caldo([], C, z=1.8, R=9.6, amp=.05, boil=.03); cal.anim(0); G = guiso(MT); la = laurel(MT['la'], 5.0, 1.05, 1); J = jarra(); h, fh = hilo(agua_mat()); r = RND(4); luces(); c = camera(*CAMA, 8, None)
    I = {id(o): (o.location.copy(), o.rotation_euler.copy(), r.random()) for o in G['todo']}
    def f(t):
        lv = seg(t, 5.7, 2.2); z = 1.9 + (ZL + .72 - 1.9) * lv; k = (9.6 + 1.85 * lv) / 9.6; cal.o.scale = (k, k, 1); cal.z = z; [setattr(v, 'z', z) for v in cal.base]; cal.anim(t); C.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (*mixv(hexc('#D2481A'), hexc('#EFA45E'), lv), 1); dz = -(ZL + .0 - 2.35) * (1 - lv); e = .87 + .13 * lv
        for tipo in 'lpzvc':
            for i, o in enumerate(G[tipo]):
                p, a, u = I[id(o)]; X, Y, Z = p.x * e, p.y * e, p.z + dz + .7 * lv * cal.h(p.x, p.y, t); t0 = {'l': .95 + 1.25 * i / 820, 'p': 2.55 + .11 * i}.get(tipo, -9); q = (t - t0) / .38
                if q <= 0: o.location = (0, 0, -60); continue
                q = min(1, q); m = lv * (1 - lv) * 4; poner(o, X + .12 * m * math.sin(t * 5 + i), Y, Z + 15 * (1 - q * q), a.x + .12 * m * math.sin(t * 4 + i) + 2 * (1 - q), a.y + .12 * m * math.cos(t * 5 + i), a.z)
        q = seg(t, 3.9, .75); poner(la, -1.0 + 1.2 * math.sin(q * 5) * (1 - q), -1.6, ZL + 1.15 + dz + 13 * (1 - q) + lv * cal.h(-1, -1.6, t), .15 + .5 * (1 - q), -.2 + .8 * math.sin(q * 7) * (1 - q), .9 + 2 * q) if t > 3.9 else poner(la, 0, 0, -60)
        en = seg(t, 5.0, .45); fu = seg(t, 7.75, .4); on = seg(t, 5.55, .15) * (1 - seg(t, 7.6, .15)); poner(J, 7.6 + 15 * (1 - en) + 15 * fu, 2.4, 12.4, 0, -1.05 * seg(t, 5.3, .35) * (1 - seg(t, 7.6, .35)), .3); bpy.context.view_layer.update(); p = J.matrix_world @ Vector((-2.8, 0, 7.6)); fh((p.x - .5, p.y, p.z), z, t, .85, on, .15) if on > .01 else fh((0, 0, -60), -61, t, .001, 0)
        q = ez(t / 8); aim(c, mixv((-3, -45.5, 38), (2, -45, 38), q), (0, 0, 7.4))
    return f, rng(8.3, 8)

# ---- al fuego: borbotones y hervor suave
def media(m):   # lenteja partida: cara plana amarilla
    o = lenteja(m, 3, .5, .22); [setattr(v.co, 'z', max(v.co.z, -.02)) for v in o.data.vertices]; return o
def hervor(fuerte):
    MT = mats(); cazuela(barro_l()); C = caldo_l(CLARO if not fuerte else ('#8A4A1C', '#A8652C', '#C4844A')); cal = Caldo([], C, z=ZL + .1, R=11.25, amp=.06, boil=.06); G = guiso(MT, nivel=ZL + .05); mv = flota(G, cal); la = laurel(MT['la'], 4.6, .95, 1); poner(la, -5.6, 5.0, ZL + .75, .15, -.2, .9); bpy.data.objects['mesa'].location.z = -3.4; F_, arde = fuego(-3.4); aceite(cal, 30); c = camera(*CAMA, 8, None); r = RND(2); return MT, C, cal, G, mv, la, arde, c, r
def s_error2():
    MT, C, cal, G, mv, la, arde, c, r = hervor(True); Y_ = simple('pulpa', '#E0B45C', .4, .3, .5); PI = lenteja_mat([(0, '#B98A4A'), (.5, '#CFA468'), (.8, '#D9B47C'), (1, '#C29656')], True, 'pellejo'); me = media(Y_); pe = lenteja(PI, 2, .62, .05); [setattr(v.co, 'z', v.co.z + .5 * v.co.x ** 2 + .1 * math.sin(v.co.y * 9)) for v in pe.data.vertices]; me.location = pe.location = (0, 0, -80); orig = {id(o): o.data for o in G['l']}; T = {id(o): r.uniform(1.0, 5.6) for o in G['l']}; Q = {id(o): r.choice([me, me, pe]).data for o in G['l']}; gs = [(bola(C, 1, 'gota'), r.uniform(0, TAU), r.uniform(1, 9), r.random(), r.uniform(-.6, .6)) for _ in range(22)]; B0 = [(o, i * 2.39) for i, o in enumerate(G['todo'])]; bb = bola(C, 1, 'burbuja'); BU = [(inst(bb, 'burbuja'), *p, r.random(), r.uniform(.6, 1.25)) for p in esparce(34, 9.8, 1.5, 6)]; luces(); cal.z += .3; [setattr(v, 'z', cal.z) for v in cal.base]
    def f(t):
        arde(t, 1.5); cal.amp = .26; cal.boil = .75; tt = t * 1.7; cal.anim(tt); mv(tt, 1.1)
        for o, ph in B0: o.location.x += .28 * nv(ph, t * 2.6, 0) * 2; o.location.y += .28 * nv(ph, 7, t * 2.6) * 2; o.location.z += .5 * max(0, nv(o.location.x * .4, o.location.y * .4, t * 2.4)) * 2; o.rotation_euler.x += 1.2 * nv(ph, t * 1.6, 3); o.rotation_euler.y += 1.2 * nv(ph, 5, t * 1.6)
        for o in G['l']: o.data = Q[id(o)] if t > T[id(o)] else orig[id(o)]
        for o, x, y, ph, s in BU: u = (t * 2.1 + ph) % 1; k = s * math.sin(math.pi * min(1, u * 1.1) * .5) if u < .88 else .001; o.scale = (k, k, k * .75); o.location = (x + .8 * math.sin(int(t * 2.1 + ph) * 3.1 + ph * 9), y, cal.z + cal.h(x, y, tt) - .1)
        for o, a, q, ph, v in gs: u = (t * 1.6 + ph) % 1; o.location = ((q + 2 * u) * math.cos(a), (q + 2 * u) * math.sin(a), ZL + 15 * u * (1 - u) * (.7 + .5 * ph)); s = .16 + .12 * ph; o.scale = (s,) * 3
        aim(c, (.25 * math.sin(t * 17), -46, 37.5), (.1 * math.sin(t * 21), 0, 5.2)); c.data.lens = 38
    return f, rng(5.9, 9)
def s_suave():
    MT, C, cal, G, mv, la, arde, c, r = hervor(False); G['todo'].append(la); mv = flota(G, cal); bb = bola(C, 1, 'burbuja'); BU = [(inst(bb, 'burbuja'), *p, r.random(), r.uniform(.3, .6)) for p in esparce(16, 9.0, 2.0, 6)]; luces()
    def f(t):
        k = 1 - seg(t, 1.45, .7); arde(t, .42 + 1.0 * k); cal.amp = .06 + .16 * k; cal.boil = .10 + .5 * k; cal.anim(t); mv(t, 1 + 1.2 * k); mezcla(C, CLARO, ('#87400C', '#A4560F', '#BD721F'), seg(t, 2, 3))
        for o, x, y, ph, s in BU: u = (t * 1.1 + ph) % 1; q = s * (1 + k) * math.sin(math.pi * min(1, u * 1.1) * .5) if u < .88 else .001; o.scale = (q, q, q * .7); o.location = (x + .6 * math.sin(int(t * 1.1 + ph) * 3.1), y, cal.z + cal.h(x, y, t) - .1)
        q = ez(t / 5.4); aim(c, mixv((0, -46, 37.5), (-6, -43, 34), q), (0, 0, 5.2)); c.data.lens = 38
    return f, rng(5.5, 7)

# ---- error 3: caldo aguado
def s_error3():
    MT = mats(); plato_hondo(); A = agua_mat('#EFA85A', 'aguado'); cal = Caldo([], A, z=ZL, R=10.95, amp=.07); cal.anim(0); r = RND(6); pr = [lenteja(MT['l'], i) for i in range(5)]; [poner(o, 0, 0, -80) for o in pr]; L = []
    for i, (x, y) in enumerate(esparce(120, 8.6, .95, 3)): o = inst(pr[i % 5], 'len'); q = math.hypot(x, y); poner(o, x, y, 1.2 + max(0, q - 7) * .85, r.uniform(-.2, .2), r.uniform(-.2, .2), r.uniform(0, 6)); L.append(o)
    for i, (x, y) in enumerate([(-4.4, 3), (4.6, 2.2), (-1.6, -5)]): poner(rodaja(MT['c'], 1.6, .62, i, 'piel', .07, .12), x, y, ZL + .08, .06, .05, i); 
    for i, (x, y) in enumerate([(1.4, 5.6), (-6.4, -1.6), (3.4, -4.2)]): poner(rodaja(MT['z'], 1.05, .55, 40 + i, 'r', .05, 0), x, y, ZL + .05, .05, -.06, i)
    S, ob = cuchara(metal_mat(), L=8.6); S.scale = (1.34,) * 3; j = Caldo([], A, z=-.2, R=2.5, amp=.02); j.anim(0); j.o.parent = S; j.o.scale = (1, 1.38, 1)
    for i in range(7): o = inst(pr[i % 5], 'len'); o.parent = S; poner(o, .9 * math.sin(i * 2.4), 1.3 * math.cos(i * 1.7), -.95, .2, .1, i)
    h, fh = hilo(A); luces(); c = camera(*CAMA, 8, None)
    def f(t):
        cal.anim(t); j.anim(t); en = ez(t / .8); u = (.5 + .5 * math.sin(t * 1.9 - 1.0)); ti = .10 + .24 * u; poner(S, .4, -.6, 6.0 + 5.2 * en + .3 * math.sin(t * 2), .15 + ti * .5, -ti, -.8); bpy.context.view_layer.update(); q = S.matrix_world @ Vector((-2.1, -2.2, -.25)); fh(q, ZL, t, .26 + .22 * u, 1)
        a = -.25 + .5 * t / 5.6; aim(c, (46 * math.sin(a), -46 * math.cos(a), 36), (0, 0, 7.6)); c.data.lens = 33.5
    return f, rng(5.6, 7)

# ---- triturar un cazo
PUR = ('#9A5418', '#B56E28', '#CC8A3E')
def vaso_mat(): return glass_mat('vaso', (.96, 1, .99), 0, 1.12, .92)
def vaso(): return lathe('vaso', [(0, 0), (4.6, 0), (5.0, .3), (5.2, 6), (5.45, 12.6), (5.5, 12.8), (5.35, 12.85), (5.25, 12.6), (5.0, 6), (4.8, .7), (4.5, .5), (0, .5)], vaso_mat(), 128, 1)
def s_triturar():
    MT = mats(); vaso(); r = RND(12); pr = [lenteja(MT['l'], i) for i in range(5)]; [poner(o, 0, 0, -80) for o in pr]; O = []
    for i in range(330): a, q = r.uniform(0, TAU), 3.9 * math.sqrt(r.random()); o = inst(pr[i % 5], 'len'); O.append(poner(o, q * math.cos(a), q * math.sin(a), 1.2 + 12 * i / 330, r.uniform(-.6, .6), r.uniform(-.6, .6), r.uniform(0, 6)))
    for i in range(5): o = rock(1.15, 30 + i, MT['p']); O.append(poner(o, 2.4 * math.cos(i * 2.5), 2.4 * math.sin(i * 2.5), 3 + 2.6 * i, i, i, 0))
    for i in range(6): o = rodaja(MT['z'], 1.05, .55, 40 + i, 'r', .05, 0); O.append(poner(o, 2.6 * math.cos(i * 2.1 + 1), 2.6 * math.sin(i * 2.1 + 1), 4 + 2.0 * i, i, i * 2, 0))
    fj = CACHE + '/vaso.json'
    if not os.path.exists(fj): cu = lathe('cub', [(0, .6), (4.4, .6), (4.75, 1.0), (4.95, 6), (5.1, 40)], None, 64, 0); simular('vaso', O, [cu], 110); bpy.data.objects.remove(cu)
    K = []
    for o, l in zip(O, json.load(open(fj))): o.matrix_world = M4(l); K.append((o, o.location.copy(), o.rotation_euler.copy()))
    K.sort(key=lambda q: q[1].z); H = K[int(len(K) * .97)][1].z + .5; ac = metal_mat(); ca = empty(); b = lathe('cazo', [(0, -3.1), (1.6, -2.75), (2.8, -1.5), (3.3, 0), (3.4, .05), (3.45, -.05), (2.95, -1.6), (1.7, -2.95), (0, -3.3)], ac, 96, 1); b.parent = ca; hd = lathe('mangoc', [(0, 0), (.32, 0), (.32, 17), (0, 17)], ac, 24, 0); hd.parent = ca; hd.location = (3.3, 0, -.2); hd.rotation_euler = (0, .12, 0)
    PM = caldo_l(PUR, 'pure', .3); pu = lathe('pure', [(0, 0), (4.7, 0), (4.85, .3), (4.93, 1.0)], PM, 96, 0); top = Caldo([], PM, z=0, R=4.95, amp=.10); BL = empty(); bt = lathe('bat', [(0, .5), (2.0, .3), (2.3, .1), (2.35, .5), (2.0, 1.5), (.85, 2.3), (.8, 13), (1.1, 13.4), (0, 13.5)], ac, 64, 0); bt.parent = BL; bt.scale = (.75, .75, 1); cu = lathe('cuerpo', [(0, 13.2), (1.6, 13.2), (2.2, 14.5), (2.3, 30), (0, 30)], loza(), 64, 0); cu.parent = BL
    R0 = RND(1); D0 = [Vector((R0.gauss(0, 1.0), R0.gauss(0, 1.0), R0.uniform(-1.6, .6))) for _ in K]; N = len(K); luces((0, 0, 7)); c = camera((0, -47, 30), (0, 0, 9.6), 40, 8, None)
    def f(t):
        en = seg(t, .0, .3); g = seg(t, .55, .9); ou = seg(t, 2.3, .5); poner(ca, 4.6 + 1.0 * g + 45 * ou, 0, 16.6 + 1.2 * g + 3 * ou, 0, -1.75 * g, 0); bpy.context.view_layer.update(); M = ca.matrix_world; k = seg(t, 3.55, 1.35); lv = H * (.12 + .88 * k) if k > 0 else 0; s = max(.001, lv - .55)
        for i, (o, p, e) in enumerate(K):
            t0 = .75 + 1.25 * i / N; q = (t - t0) / .34
            if q <= 0: o.location = M @ D0[i]; o.scale = (.8,) * 3; continue
            q = min(1, q); a = Vector((1.4, 0, 15.6)); m = seg(t, 3.4, .3) * (1 - k); an = 5 * max(0, t - 3.45) * (1 - .4 * p.z / H); cs, sn = math.cos(an), math.sin(an); X, Y = p.x * cs - p.y * sn, p.x * sn + p.y * cs; o.location = (a.x + (X - a.x) * q, D0[i].y * .4 * (1 - q) + Y * q, p.z + (a.z - p.z) * (1 - q * q) + .4 * m * math.sin(t * 19 + i)); z = max(.001, 1 - 1.15 * k); o.scale = (z,) * 3; o.rotation_euler = (e.x + m * math.sin(t * 13 + i), e.y, e.z + an)
        for o in (pu, top.o): o.hide_render = k <= 0
        if k > 0: pu.location = (0, 0, .56); pu.scale = (1, 1, s); top.z = 0; top.anim(t * 5); top.o.location = (0, 0, .56 + s); top.o.rotation_euler = (0, 0, t * 6); mezcla(PM, ('#7E4212', '#9A5A20', '#B0702E'), PUR, k)
        q = seg(t, 2.85, .5); poner(BL, .35 * math.sin(t * 5) * q, 0, 1.1 + 16 * (1 - q) + .4 * math.sin(t * 4) * seg(t, 3.5, .3)); [setattr(o, 'hide_render', t < 2.8) for o in (bt, cu)]
        q = ez(t / 5.8); aim(c, mixv((-6, -46, 30), (6, -43, 28), q), (0, 0, 9.8 - .6 * q))
    return f, rng(5.8, 9)

# ---- el puré, a la cazuela
def mancha(m, A, B):
    """el caldo cambia de claro a espeso a partir de donde cae el puré"""
    n = NT(m); ra = [x for x in m.node_tree.nodes if x.type == 'VALTORGB'][0]; rampa(m, [hexc(c) for c in A]); r2 = n.add('ShaderNodeValToRGB'); e = r2.color_ramp.elements; e.new(.5)
    for k, p, c in zip(e, (.3, .52, .74), B): k.position = p; k.color = (*hexc(c), 1)
    n.ln(ra.inputs[0].links[0].from_socket, r2.inputs[0]); g = n.add('ShaderNodeNewGeometry'); d = n.add('ShaderNodeVectorMath', operation='DISTANCE'); d.inputs[1].default_value = (-.6, -1.0, ZL); n.ln(g.outputs['Position'], d.inputs[0]); tc = n.add('ShaderNodeTexCoord'); a = n.add('ShaderNodeMath', operation='MULTIPLY_ADD'); a.inputs[1].default_value = 5; n.ln(nse(n, tc, .5, 5), a.inputs[0]); n.ln(d.outputs['Value'], a.inputs[2]); r = n.add('ShaderNodeMapRange'); n.ln(a.outputs[0], r.inputs[0]); r.inputs[3].default_value = 1; r.inputs[4].default_value = 0; mx = n.add('ShaderNodeMix', data_type='RGBA'); n.ln(r.outputs[0], mx.inputs[0]); n.ln(ra.outputs[0], mx.inputs[6]); n.ln(r2.outputs[0], mx.inputs[7]); n.ln(mx.outputs[2], n.b.inputs['Base Color'])
    def f(R): r.inputs[1].default_value = R - .5; r.inputs[2].default_value = R + 1.6
    return f, r2
def s_volver():
    MT = mats(); cazuela(barro_l()); C = caldo_l(); F1, r2 = mancha(C, ('#6E3A14', '#84491C', '#9C6230'), PUR); cal = Caldo([], C, z=ZL, R=11.25, amp=.06, boil=.05); G = guiso(MT); la = laurel(MT['la'], 4.6, .95, 1); poner(la, -5.6, 5.0, ZL + .75, .15, -.2, .9); G['todo'].append(la); mv = flota(G, cal); aceite(cal, 40); PM = caldo_l(PUR, 'pure', .3); V = empty(); a = vaso(); a.parent = V; V.scale = (.85,) * 3; b = lathe('pur', [(0, .55), (4.6, .55), (4.85, 1.0), (5.0, 6), (5.2, 12.5), (0, 12.5)], PM, 96, 0); ent = b.data.copy(); cor = b.data; h, fh = hilo(PM); luces(); c = camera(*CAMA, 8, None); el = r2.color_ramp.elements
    def corta(zl):   # el puré dentro del vaso inclinado: horizontal, y sale por el labio
        bm = bmesh.new(); bm.from_mesh(ent); bm.transform(V.matrix_world); z = min(zl - .1, (V.matrix_world @ Vector((0, 0, 6.2))).z) - 1.6 * seg(corta.t, 1.2, 1.2); g = bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, z), plane_no=(0, 0, 1), clear_outer=True); ed_ = [e for e in g['geom_cut'] if isinstance(e, bmesh.types.BMEdge)]
        if ed_: bmesh.ops.edgeloop_fill(bm, edges=ed_)
        bm.to_mesh(cor); bm.free(); cor.update()
    def f(t):
        corta.t = t
        en = seg(t, 0, .35); g = seg(t, .25, .55) * (1 - seg(t, 2.35, .4)); ou = seg(t, 2.6, .5); poner(V, 6 + 5.2 * g + 9 * (1 - en) + 20 * ou, 1.0, 9.0 + 5.8 * g, 0, -1.42 * g, 0); bpy.context.view_layer.update(); p = V.matrix_world @ Vector((-5.2, 0, 12.4)); on = seg(t, .7, .2) * (1 - seg(t, 2.2, .3))
        corta(p.z); fh((p.x - .2, p.y, p.z + .1), ZL, t * .5, .8, on, .1) if on > .01 else (corta(p.z), fh((0, 0, -60), -61, t, .001, 0)); F1(-1 + 17.5 * seg(t, .95, 2.6)); w = seg(t, 2.9, 1.6)
        for q, x, y in zip(el, PUR, GUI): q.color = (*mixv(hexc(x), hexc(y), w), 1)
        cal.boil = .04 + .10 * seg(t, 2.2, .8); cal.anim(t); mv(t, 1.3); q = ez((t - 3.4) / 3.2); aa = -.4 * q; r_ = 47 - 17 * q; aim(c, (r_ * math.sin(aa), -r_ * math.cos(aa), 38 - 12 * q), (0, 0, 7.4 - 1.6 * q))
    return f, rng(3.4, 8) + [3.4 + (i + 1) / 6 for i in range(25)]
def s_reposo():
    D = escena_olla(); sal = simple('sal', '#FFFFFF', .4); b0 = bola(sal, .11, 'sal'); r = RND(3); SA = [(inst(b0, 'sal'), r.gauss(0, 1.6), r.gauss(0, 1.4), r.random()) for _ in range(170)]; ba = barro_l(); T = lathe('tapa', [(0, 3.6), (1.0, 3.5), (1.5, 3.0), (1.3, 2.4), (.95, 2.0), (1.6, 1.8), (5.5, 1.55), (9.5, .85), (11.4, .25), (11.9, .15), (12.0, -.1), (11.5, -.2), (9.4, .4), (5.5, 1.1), (0, 1.35)], ba, 128, 1); luces(); c = camera(*CAMA, 8, None)
    def f(t):
        D['cal'].anim(t); D['mv'](t)
        for o, x, y, u in SA: q = (t - .05 - .75 * u) / .4; o.location = (x * max(.25, q), y * max(.25, q), 17 - (17 - ZL - .2) * q * q) if 0 < q < 1 else (0, 0, -60)
        k = (t - 1.1) / .55; d = t - 1.65; T.location = (0, 0, 6.25 + 15 * (1 - ez(k)) + (.35 * math.exp(-d * 9) * abs(math.sin(d * 16)) if d > 0 else 0)); T.rotation_euler = (.12 * (1 - ez(k)), .05 * math.exp(-max(0, d) * 6) * math.sin(d * 20) if d > 0 else 0, 0); T.hide_render = t < 1.05
        q = ez(t / 4.4); a = .25 * q; aim(c, (46 * math.sin(a), -46 * math.cos(a), 37), (0, 0, 7.4)); c.data.lens = 38
    return f, rng(4.6, 8)

if __name__ == '__main__':
    n, d, pct, spp = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]); os.makedirs(d, exist_ok=True); reset(pct=pct, spp=spp); mundo(); fondo_v()
    bpy.context.scene.render.threads_mode = 'FIXED'; bpy.context.scene.render.threads = int(os.environ.get('HILOS', 4))
    f, ts = globals()['s_' + n]()
    if len(sys.argv) > 5: ts = [float(x) for x in sys.argv[5].split(',')]
    for t in ts:
        p = f'{d}/{n}_{round(t * 1000):05d}.png'
        if os.path.exists(p) and len(sys.argv) <= 5: continue
        t0 = time.time(); f(t); render(p); print('FOTO', n, round(t, 2), round(time.time() - t0, 1), flush=True)
