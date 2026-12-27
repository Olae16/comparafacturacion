# n31 sopa de ajo · escenas 3D.  uso: escenas.py <escena> <carpeta> <pct> <spp> [t1,t2,…]  (sin tiempos: toda la secuencia; se puede reanudar)
from sopa import *
rng = lambda T, f, a=0: [a + i / f for i in range(int(round((T - a) * f)) + 1)]
def caer(o, x, y, z, t, t0, d=.4, H=12):
    k = min(1, max(0, (t - t0) / d)); q = t - t0 - d; b = .3 * math.exp(-q * 9) * abs(math.sin(q * 14)) if k >= 1 else 0; o.location = (x, y, z + H * (1 - k * k) + b) if t > t0 else (x, y, -60); return k
def rampa(m, cs, i=0):
    e = [x for x in m.node_tree.nodes if x.type == 'VALTORGB'][i].color_ramp.elements
    for el, c in zip(e, cs): el.color = (*c, 1)
def mezcla(m, A, B, k, i=0): rampa(m, [mixv(hexc(a), hexc(b), k) for a, b in zip(A, B)], i)
def inst(o, n='inst'): q = bpy.data.objects.new(n, o.data); bpy.context.collection.objects.link(q); return q
CRUDO = ('#F8EFD6', '#F1E0B4', '#E6C888'); DOR = ('#F2CD9A', '#DE9844', '#A05A18'); TOST = ('#8A4C1C', '#552A0E', '#241006')
ACEI = ('#A8661A', '#C07F22', '#D29A34')

# ---- el plato
def s_heroe():
    D = plato('a'); luces2(); c = camera(*CAMA, 8, None)
    def f(t): k = .55 + .42 * ez(t / 1.7); D['cal'].anim(t); hero_pose(D, k); q = ez(t / 2.2); aim(c, mixv(CAMA[0], (-.4, -41.5, 33.5), q), mixv(CAMA[1], (-.6, -.8, 6.4), q))
    return f, rng(1.7, 12)
def gotas(m, n=3):
    out = []
    for i in range(n): bpy.ops.mesh.primitive_uv_sphere_add(segments=20, ring_count=14, radius=1); o = bpy.context.object; smooth(o); o.data.materials.append(m); out.append(o)
    return out
def cucharada(D):
    S, j, H = cargada(D); S.scale = (1.2,) * 3; D['H'].romper(.95); G = gotas(D['H'].ml, 1) + gotas(D['C'], 2); p0 = Vector((1.6, -2.4, 11.4)); D.update(S=S, H2=H)
    def mover(t, sube=0):
        S.location = p0 + Vector((0, 0, sube + .18 * math.sin(t * 1.7))); S.rotation_euler = (.20, .05 * math.sin(t * 1.4), -.95); D['cal'].anim(t)
        for i, g in enumerate(G):
            u = (t * .95 + i * .37) % 1; z0 = S.location.z - 1.75; z = z0 - 26 * max(0, u - .35) ** 2; s = .2 * min(1, u / .3) if z > ZS + 2.2 else .001; g.location = (S.location.x - 1.0 + .7 * i, S.location.y - 1.0 - .3 * i, z); g.scale = (s, s, s * 1.3)
    return mover
def s_detalle():
    D = sopa(); mv = cucharada(D); luces2(); c = camera((-5, -33, 25), (1.0, -1.8, 10.4), 60, 8, None)
    def f(t): mv(t, -1.6 * (1 - ez(t / .8))); D['H2'].romper(.25 + .5 * ez(t / 2.2)); q = t / 3.2; aim(c, mixv((-6, -33, 25), (4, -32.5, 26), q), (.8, -1.8, 10.2))
    return f, rng(3.2, 10)
def s_cierre():
    D = sopa(); mv = cucharada(D); luces2(); c = camera(*CAMA, 8, None); D['H2'].romper(.7)
    def f(t): mv(t); q = 1 - ez(t / 4.6); aim(c, mixv((0, -49.5, 38), (-.4, -41, 32), q), mixv((0, 0, 7.6), (.4, -.8, 8.2), q))
    return f, rng(5.4, 8)
def s_giro():
    D = sopa(); D['H'].romper(0); luces2(); c = camera(*CAMA, 8, None); m = bpy.data.materials['mesa']; nd = [x for x in m.node_tree.nodes if x.type == 'MIX'][0]; b = m.node_tree.nodes['Principled BSDF']
    N = ('#26305F', '#5663B4', '#121838'); A = ('#4E86B8', '#A9D3EE', '#3B6F9E')
    def f(t):
        k = ez((t - 1.35) / .8); b.inputs['Base Color'].default_value = (*mixv(hexc(N[0]), hexc(A[0]), k), 1); nd.inputs[6].default_value = (*mixv(hexc(N[1]), hexc(A[1]), k), 1); nd.inputs[7].default_value = (*mixv(hexc(N[2]), hexc(A[2]), k), 1)
        D['cal'].anim(t); a = -.2 + .4 * t / 4.1; aim(c, (47 * math.sin(a), -47 * math.cos(a), 38), (0, 0, 7.4)); c.data.lens = 38.5
    return f, rng(4.1, 11)

# ---- la comparación: misma sartén, mismo ajo, distinto fuego (formato panel, 1080×560)
def sarten():
    m = mat('acero', Base_Color=(.86, .85, .83), Metallic=.55, Roughness=.32); lathe('sarten', [(0, 0), (12.6, 0), (13.6, .5), (14.8, 3.2), (15.3, 3.5), (15.5, 3.25), (14.9, 2.6), (13.7, -.1), (12.6, -.6), (0, -.6)], m, 160, 1)
def compara(tipo):
    r = bpy.context.scene.render; r.resolution_x, r.resolution_y = 1080, 560; sarten(); no = tipo == 'no'
    C = caldo2(('#B98A44', '#C99C54', '#D6AE68') if no else ('#DDBE78', '#E8CD8C', '#EFD99E'), 'aceite'); cal = Caldo([], C, z=.55, R=13.2, amp=.03, boil=.10 if no else .05); cal.anim(0)
    M = ajo_mat(TOST if no else ('#E3A84A', '#C9822A', '#7E3E0E')); b = M.node_tree.nodes['Principled BSDF']; b.inputs['Coat Weight'].default_value = .08; b.inputs['Roughness'].default_value = .5; b.inputs['Subsurface Weight'].default_value = .1; rnd = random.Random(4); P = [lamina(M, i, 1.0, .5 if no else .3) for i in range(8)]; [poner(o, 0, 0, -60) for o in P]; L = []
    for i in range(34):
        for _ in range(60):
            x, y = rnd.uniform(-10.5, 10.5), rnd.uniform(-6.8, 7.5)
            if all((x - a) ** 2 + (y - b) ** 2 > 5.0 for _, a, b, _ in L) and math.hypot(x, y) < 11.5: break
        else: continue
        o = inst(P[i % 8], 'lamina'); s = rnd.uniform(1.15, 1.45); o.scale = (s,) * 3; L.append((o, x, y, rnd.uniform(0, 6)))
    luces((0, 0, 0), .62); c = camera((0, -27, 25), (0, -.3, .4), 72, 8, None); c.data.sensor_fit = 'HORIZONTAL'; c.data.sensor_width = 36; c.data.lens = 58
    def f(t):
        if no: mezcla(M, ('#A5642A', '#72401A', '#3A1A08'), TOST, ez(t / .7))
        cal.anim(t); w = .35 * math.sin(t * 1.9)
        for i, (o, x, y, r) in enumerate(L): poner(o, x + w + .08 * math.sin(t * 7 + i), y + .5 * w, .62 + cal.h(x, y, t) + .03 * math.sin(t * 9 + i * 2), .12 * math.sin(i + t * 3), .12 * math.cos(i * 2 + t * 3), r + .06 * w)
    return f, rng(2.6, 10)
def s_no(): return compara('no')
def s_si(): return compara('si')

# ---- en la cazuela (la de cocinar: mismo barro, ingredientes a otra escala)
def laminas(M, n, rad=8.2, s=.62, sep=1.0, seed=3):
    rnd = random.Random(seed); P = [lamina(M, i, 1.0) for i in range(8)]; [poner(o, 0, 0, -60) for o in P]; L = []
    for i in range(n):
        for _ in range(50):
            a, r = rnd.uniform(0, TAU), rad * math.sqrt(rnd.random()); x, y = r * math.cos(a), r * math.sin(a)
            if all((x - q[1]) ** 2 + (y - q[2]) ** 2 > sep for q in L): break
        o = inst(P[i % 8], 'lamina'); k = s * rnd.uniform(.9, 1.2); o.scale = (k,) * 3; L.append((o, x, y, rnd.uniform(0, 6)))
    return L
def s_ajo():
    cazuelita(); C = caldo2(ACEI, 'aceite'); cal = Caldo([], C, z=1.9, R=9.3, amp=.05, boil=.06); cal.anim(0); M = ajo_mat(CRUDO); L = laminas(M, 48, 8.0, .8, 1.5); L.sort(key=lambda q: math.atan2(q[2], q[1])); luces2(); camera(*CAMA, 8, None)
    def f(t):
        cal.boil = .10 * seg(t, 1.5, 1); cal.anim(t); mezcla(M, CRUDO, DOR, seg(t, 3.0, 2.4))
        for i, (o, x, y, r) in enumerate(L):   # ocho dientes: ocho puñaditos de seis láminas
            g = i // 6; t0 = .5 + g * .26 + (i % 6) * .025; k = caer(o, x, y, 2.0 + cal.h(x, y, t), t, t0, .4, 12); o.rotation_euler = (.1 * math.sin(i) + (1 - k) * 2, .1 * math.cos(i * 2) + (1 - k) * 1.5, r + .15 * math.sin(t * 2 + i))
    return f, rng(5.8, 10)
def panes_olla(P, moj):
    L = []
    for i, (x, y, r) in enumerate([(-5.0, 3.6, .4), (.2, 5.6, -.1), (5.2, 3.4, -.8), (6.0, -2.0, -1.5), (1.9, -5.4, 2.9), (-3.6, -4.8, 3.6), (-6.6, -.8, 1.6), (.1, .3, .6)]): o = rebanada(P, 2.5, 2.4, 1.3, i + 1, zmoj=moj, N=(120, 36)); L.append((o, x, y, r, .28 * math.sin(i * 2.1), .24 * math.cos(i * 1.7)))
    return L
OLEO = ('#C07A22', '#E2A548'); ROJP = ('#C4742E', '#E6A656')
def tinte_pan(P, k, moj):   # el pan se tiñe: primero de aceite dorado y luego de rojo
    P.node_tree.nodes['MOJ'].inputs[1].default_value = moj; mezcla(P, OLEO, ROJP, k, 1)
def s_pan():
    cazuelita(); C = caldo2(ACEI, 'aceite'); cal = Caldo([], C, z=1.9, R=9.3, amp=.05, boil=.08); cal.anim(0); M = ajo_mat(DOR); L = laminas(M, 40, 8.2, .8, 1.7); P = pan_mat(); B = panes_olla(P, .35); w = palo(madera_mat()); luces2(); camera(*CAMA, 8, None); g = empty(); [setattr(o, 'parent', g) for o, *_ in B]
    def f(t):
        cal.anim(t); tinte_pan(P, 0, .25 + 1.0 * seg(t, 2.0, 2.0)); q = seg(t, 2.1, .4); a = max(0, t - 2.2) * .42; g.rotation_euler = (0, 0, a)
        for i, (o, x, y, r, rx, ry) in enumerate(B): k = caer(o, x, y, 2.7, t, .35 + i * .16, .4, 12); poner(o, *o.location, rx + (1 - k) * 1.2, ry + .06 * math.sin(t * 6 + i) * q, r)
        for i, (o, x, y, r) in enumerate(L): c, s = math.cos(a), math.sin(a); X, Y = x * c - y * s, x * s + y * c; poner(o, X, Y, 2.0 + cal.h(X, Y, t) + (.35 if i % 3 == 0 else 0), .1 * math.sin(i), .1 * math.cos(i), r + a)
        b = -1.1 + a * 1.0; e = seg(t, 1.75, .55); poner(w, 3.6 * math.cos(b) + 17 * (1 - e), 3.6 * math.sin(b), 3.2 + 5 * (1 - e), -.32, .34, b + .8); w.scale = (1,) * 3 if t > 1.7 else (.001,) * 3
    return f, rng(4.4, 11)
def polvo(M, n, seed, cx, cy):
    rnd = random.Random(seed); b = rock(.16, 5, M, .8, 'polvo'); b.modifiers.clear(); b.location = (0, 0, -60); return [(inst(b, 'polvo'), cx + rnd.gauss(0, 2.1), cy + rnd.gauss(0, 1.8), rnd.uniform(.35, 1.0), rnd.random()) for _ in range(n)]
def fuego():
    n_ = simple('hierro', '#2A2C33', .5, 0, .3); hog = lathe('hogar', [(0, 0), (7.5, 0), (7.9, .3), (7.9, 1.2), (7.4, 1.5), (5.0, 1.5), (0, 1.5)], n_, 96, 0); fl = bpy.data.materials.new('llama'); fl.use_nodes = True; N = NT(fl); e = N.add('ShaderNodeEmission'); e.inputs[0].default_value = (*hexc('#3FA0FF'), 1); e.inputs[1].default_value = 2.2; N.ln(e.outputs[0], N.o.inputs[0]); L = []; pu = bpy.data.materials.new('punta'); pu.use_nodes = True; N = NT(pu); e = N.add('ShaderNodeEmission'); e.inputs[0].default_value = (*hexc('#FFB25A'), 1); e.inputs[1].default_value = 2; N.ln(e.outputs[0], N.o.inputs[0])
    for i in range(20):
        a = TAU * i / 20; q = lathe('llama', [(0, 0), (.62, .1), (.72, .7), (.42, 1.7), (.12, 2.6), (0, 2.9)], fl, 16, 1); q.location = (6.9 * math.cos(a), 6.9 * math.sin(a), 1.5); L.append(q)
    par = []
    for i in range(4): bpy.ops.mesh.primitive_cube_add(size=1); q = bpy.context.object; q.name = 'parrilla'; q.data.materials.append(n_); a = TAU * i / 4 + .785; q.scale = (6, .7, .5); q.location = (9.0 * math.cos(a), 9.0 * math.sin(a), 3.1); q.rotation_euler = (0, 0, a); par.append(q)
    G = empty(); [setattr(q, 'parent', G) for q in [hog] + L + par]; return G, L
def s_pimenton():
    pot = empty(); cz = cazuelita(); C = caldo2(ACEI, 'aceite'); cal = Caldo([], C, z=1.9, R=9.3, amp=.04, boil=.05); cal.anim(0); M = ajo_mat(DOR); L = laminas(M, 34, 8.4, .8, 1.7); P = pan_mat(); B = panes_olla(P, .35); tinte_pan(P, 0, 1.15)
    for o, x, y, r, rx, ry in B: poner(o, x, y, 2.7, rx, ry, r)
    for i, (o, x, y, r) in enumerate(L): poner(o, x, y, 2.05 + (.9 if i % 3 == 0 else 0), .1, .1, r)
    R_ = mat('pimenton', Base_Color=hexc('#B3200A'), Roughness=.85); PV = polvo(R_, 800, 1, 2.0, -1.0) + polvo(R_, 800, 2, -2.2, .8); bpy.context.view_layer.update(); T = BVHTree.FromPolygons(*juntar([b[0] for b in B] + [cal.o]))
    alt = [(T.ray_cast(Vector((x, y, 30)), Vector((0, 0, -1)))[0] or Vector((0, 0, 2))).z for _, x, y, *_ in PV]
    [setattr(o, 'parent', pot) for o in cz + [cal.o] + [b[0] for b in B] + [l[0] for l in L] + [q[0] for q in PV]]; G, LL = fuego(); G.location = (-10.5, 2, 0); ma = lathe('tabla', [(0, 0), (11, 0), (11.4, .3), (11.4, 1.0), (11, 1.3), (0, 1.3)], madera_mat(), 96, 0); ma.location = (9.5, -1, 0)
    cu = []
    for s in (1, -1):
        S, _ = cuchara(metal_mat(), L=9, w=1.9, l=2.5); mo = rock(1.55, 9, R_, .55, 'monton'); mo.parent = S; mo.location = (0, 0, -.1); cu.append((S, mo, s))
    luces2((3, 0, 4)); c = camera(CAMA[0], CAMA[1], 27, 8, None); a0, b0 = Vector((-10.5, 2, 3.4)), Vector((9.5, -1, 1.3))
    def f(t):
        for i, q in enumerate(LL): k = (.8 + .25 * math.sin(t * 13 + i * 2.4)) * (1 - .0 * t); q.scale = (1, 1, k)
        k = seg(t, .55, 1.0); pot.location = a0.lerp(b0, k) + Vector((0, 0, 3.2 * math.sin(math.pi * k))); cal.boil = .05 * (1 - k); cal.anim(t); z = seg(t, 1.75, 1.0); aim(c, mixv((-1.6, -47, 38), (9.5, -47, 39.5), z), mixv((-1.6, 0, 6.0), (9.5, -1, 7.8), z)); c.data.lens = 24.8 + 14.7 * z
        for S, mo, s in cu:
            t0 = 3.0 if s > 0 else 3.75; en = seg(t, t0, .55); gi = seg(t, t0 + .6, .35); out = seg(t, t0 + 1.35, .5); S.location = (9.5 + s * (3.6 + 12 * (1 - en) + 14 * out), -1.4 + (0 if s > 0 else 1.6), 13.4 + 3 * out); S.rotation_euler = (0, -s * 1.9 * gi * (1 - .0 * out), -s * 1.2); mo.scale = (max(.001, 1 - 1.0 * seg(t, t0 + .7, .4)),) * 3; S.scale = (1,) * 3 if en > 0 and out < 1 else (.001,) * 3
        for i, ((o, x, y, sc, u), h) in enumerate(zip(PV, alt)):
            t0 = (3.75 if i < 800 else 4.5) + u * .45; q = min(1, max(0, (t - t0) / .32)); sg = 1 if i < 800 else -1; x0, y0 = sg * 2.2, -.4 if sg > 0 else 1.2; o.location = (x0 + (x - x0) * q, y0 + (y - y0) * q, 11 + (h + .06 - 11) * q * q) if t > t0 else (0, 0, -70); o.scale = (sc,) * 3
    return f, rng(5.6, 11)
def juntar(objs):
    V = []; F = []; dg = bpy.context.evaluated_depsgraph_get()
    for o in objs: ev = o.evaluated_get(dg); me = ev.to_mesh(); b = len(V); V += [o.matrix_world @ v.co for v in me.vertices]; F += [tuple(b + i for i in p.vertices) for p in me.polygons]; ev.to_mesh_clear()
    return V, F
def jarra():
    J = empty(); g = mat('loza', Base_Color=hexc('#F4F1E8'), Roughness=.2, Coat_Weight=.8, Coat_Roughness=.06); b = lathe('jarra', [(0, 0), (2.9, 0), (3.2, .3), (3.1, 3), (2.7, 6.0), (2.9, 7.6), (2.7, 7.65), (2.5, 6.0), (2.9, 3), (3.0, .4), (0, .3)], g, 64, 1); b.parent = J; V = []
    for i in range(21):
        a = -1.35 + 2.7 * i / 20
        for j in range(10): q = TAU * j / 10; rr = 2.0 + .32 * math.cos(q); V.append((2.4 + rr * math.cos(a), .32 * math.sin(q), 4.2 + rr * 1.15 * math.sin(a)))
    mesh('asaj', V, [(i * 10 + j, i * 10 + (j + 1) % 10, (i + 1) * 10 + (j + 1) % 10, (i + 1) * 10 + j) for i in range(20) for j in range(10)], g).parent = J; return J
def s_caldo():
    cazuelita(); C0 = ('#7A2C06', '#A04A0C', '#C06A18'); C = caldo2(C0); cal = Caldo([], C, z=1.9, R=9.3, amp=.07, boil=.02); cal.anim(0); M = ajo_mat(DOR); L = laminas(M, 30, 8.6, .8, 1.9, 5); P = pan_mat(); B = panes_olla(P, .45); J = jarra(); K = 30
    ch = mesh('chorro', [(0, 0, 0)] * (K * 14), [(i * 14 + j, i * 14 + (j + 1) % 14, (i + 1) * 14 + (j + 1) % 14, (i + 1) * 14 + j) for i in range(K - 1) for j in range(14)], mat('chorro', Base_Color=hexc('#E8B050'), Roughness=.06, Coat_Weight=1.0, Transmission_Weight=.35, Subsurface_Weight=.2)); luces2(); camera(CAMA[0], (0, 0, 8.0), 38.5, 8, None)
    def f(t):
        lv = seg(t, .9, 2.6); z = 1.9 + 2.5 * lv; cal.R = 9.3 + 1.35 * lv; k = cal.R / 9.3; cal.o.scale = (k, k, 1); cal.z = z; cal.boil = .03 + .10 * seg(t, 3.5, .8); [setattr(v, 'z', z) for v in cal.base]; cal.anim(t); mezcla(C, C0, ROJO, lv); tinte_pan(P, .3 + .7 * lv, 1.2)
        for i, (o, x, y, r, rx, ry) in enumerate(B): e = 1 + .12 * lv; poner(o, x * e, y * e, 2.7 + (z - 1.9) * .92 + .10 * math.sin(t * 3 + i * 2) * lv, rx + .05 * math.sin(t * 2.3 + i), ry + .05 * math.cos(t * 2 + i), r + .12 * math.sin(t * .8 + i) * lv)
        for i, (o, x, y, r) in enumerate(L): X, Y = x * (1 + .12 * lv), y * (1 + .12 * lv); poner(o, X, Y, z + cal.h(X, Y, t) + .08, .1 * math.sin(i + t), .1 * math.cos(i + t), r + .2 * t)
        en = seg(t, .1, .5); fu = seg(t, 3.5, .5); on = seg(t, .75, .15) * (1 - seg(t, 3.25, .2)); J.location = (7.6 + 14 * (1 - en) + 15 * fu, 2.4, 11.4); J.rotation_euler = (0, -1.05 * seg(t, .45, .4) * (1 - seg(t, 3.25, .4)), .3); J.scale = (1,) * 3 if t < 4.05 else (.001,) * 3; bpy.context.view_layer.update(); p = J.matrix_world @ Vector((-2.8, 0, 7.6)); me = ch.data
        for i in range(K):
            u = i / (K - 1); zz = p.z + (z - .1 - p.z) * u; x = p.x - 2.0 * math.sqrt(u); rr = (.62 * (1 - .35 * u) + .06 * math.sin(u * 14 - t * 22)) * on
            for j in range(14): q = TAU * j / 14; me.vertices[i * 14 + j].co = (x + rr * math.cos(q), p.y + rr * .9 * math.sin(q), zz)
        me.update()
    return f, rng(4.2, 11) + [4.2 + (i + 1) / 8 for i in range(15)]
def s_huevos():
    cazuelita(); C = caldo2(); cal = Caldo([], C, z=4.4, R=10.65, amp=.06, boil=.07); cal.anim(0); M = ajo_mat(DOR); L = laminas(M, 34, 9.6, .75, 1.9, 6); P = pan_mat(); PB = []; aceite_ojos(cal, 70, big=.8)
    for i, (x, y, r) in enumerate([(0, 8.2, 0), (-7.9, -.3, 1.5), (7.9, .2, -1.6), (.1, -8.0, 3.1), (0, .1, .7)]): o = rebanada(P, 2.3, 2.3, 1.3, i + 1, zmoj=.35, N=(120, 36)); poner(o, x, y, 4.75, .22 * math.sin(i * 2), .2 * math.cos(i), r); PB.append(o)
    hm = huevo_mats(); cl = hm[0]; H = []
    for i, (x, y) in enumerate([(-4.1, 3.9), (4.2, 4.1), (-4.0, -3.9), (4.1, -3.8)]): h = Huevo(x, y, 4.45, R=3.3, ry=1.5, seed=3 + i, mats=hm); H.append((h, x, y))
    for i, (o, x, y, r) in enumerate(L):
        if any(math.hypot(x - a, y - b) < 3.4 for _, a, b in H): x, y = (x * 9.2 / max(1, math.hypot(x, y)), y * 9.2 / max(1, math.hypot(x, y)))
        if any(math.hypot(x - a, y - b) < 3.2 for _, a, b in H): o.location = (0, 0, -60); o.scale = (.001,) * 3
        else: poner(o, x, y, 4.5, .1, .1, r); cal.flotar(o, .08)
    luces2(); camera(*CAMA, 8, None); CR = ('#D98A3C', '#F0B870'); CU = ('#F1DEC0', '#FDF8EC'); b = cl.node_tree.nodes['Principled BSDF']
    def f(t):
        cal.anim(t); k = seg(t, 1.9, 2.9); mezcla(cl, CR, CU, k); b.inputs['Transmission Weight'].default_value = .12 * (1 - k)
        for i, (h, x, y) in enumerate(H):
            t0 = .45 + i * .34; q = min(1, max(0, (t - t0) / .4)); d = max(0, t - t0 - .4); e = 1 - math.exp(-d * 5) * math.cos(d * 9); h.g.location = (x, y, 4.45 + 12 * (1 - q * q) + cal.h(x, y, t) * .5) if t > t0 else (0, 0, -60); s = .5 + .5 * e if q >= 1 else .5; h.g.scale = (s, s, .5 + .5 * min(1, e)) if q >= 1 else (.5, .5, .4)
    return f, rng(2.6, 12) + [2.6 + (i + 1) / 7 for i in range(27)]

if __name__ == '__main__':
    n, d, pct, spp = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]); os.makedirs(d, exist_ok=True); reset(pct=pct, spp=spp); mundo()
    if n not in ('no', 'si'): fondo2()
    f, ts = globals()['s_' + n]()
    if len(sys.argv) > 5: ts = [float(x) for x in sys.argv[5].split(',')]
    for t in ts:
        p = f'{d}/{n}_{round(t * 1000):05d}.png'
        if os.path.exists(p) and len(sys.argv) <= 5: continue
        t0 = time.time(); f(t); render(p); print('FOTO', n, round(t, 2), round(time.time() - t0, 1), flush=True)
