# Pollo al ajillo: secuencias. uso: escenas.py <escena> <dir> <pct> <spp> [t,t…]
from pollo import *
def rampa(m, cs, i=0):
    r = [n for n in m.node_tree.nodes if n.type == 'VALTORGB'][i].color_ramp.elements
    for e, c in zip(r, cs): e.color = (*c, 1)
def mezcla(m, A, B, k): rampa(m, [mixv(hexc(a), hexc(b), k) for a, b in zip(A, B)])
CRUDO = ('#FFF8E6', '#F8ECC8', '#EFD9A4'); TOST = ('#7A4218', '#4A240C', '#1E0D05'); ACEI = ('#A87414', '#C99426', '#E0B048')
rng = lambda T, n: [round(T * i / (n - 1), 3) for i in range(n)]
FU = (0, 0, -80)
def caer(o, x, y, z, t, t0, d=.35, H=13): q = min(1, max(0, (t - t0) / d)); o.location = (x, y, z + H * (1 - q * q)) if t > t0 else FU; return q
def luz(k=-.12): luces2(); bpy.context.scene.view_settings.exposure = k
def s_heroe():
    cazuela_p(); D = contenido(); S, ch = salsera(); luz(); c = camera(*CAM_A, 8, None)
    def f(t):
        D['cal'].anim(t); D['ab'].abrir(.9 + .1 * seg(t, 0, 1.4)); poner(S, 3.2 - .25 * t, -2.2, 11.6, .22, -.42 - .05 * t, -1.12); chorro_pose(ch, (1.05 - .25 * t, -2.9, 11.0), (.7 - .25 * t, -3.5, 4.7), .42, .2, t); c.data.lens = 36.8 + 4.5 * ez(t / 1.6)
    return f, rng(1.5, 9)
def s_detalle():
    cazuela_p(); D = contenido(); S, ch = salsera(); luz(); c = camera((-6, -40, 24), (0, -1.0, 5.2), 47, 8, None)
    def f(t):
        D['cal'].anim(t); D['ab'].abrir(.12 + 1.0 * seg(t, .1, 1.9)); k = seg(t, 2.2, 1.0); poner(S, 3.6 + 9 * k, -2.4, 10.2 + 3 * k, .22, -.42 + .3 * k, -1.05); on = 1 - seg(t, 1.8, .4)
        if on > .02: chorro_pose(ch, (1.5, -3.1, 9.6), (1.1, -3.6, 5.0), .4 * on, .2 * on, t)
        ch.location = (0, 0, 0) if on > .02 else FU; aim(c, (-6 + 1.6 * t, -40, 24 + .5 * t), (0, -1.0 - .25 * t, 5.2)); c.data.lens = 47 + 2.0 * t
    return f, rng(4.5, 16)
def base_aceite(z=1.75, boil=.05, amp=.05):
    cazuela_p(); cal = Caldo([], salsa_mat(ACEI, 'aceitec'), z=z, R=11.6, amp=amp, boil=boil); cal.anim(0); return cal
def ajos(cal, M, nl=24, seed=5, rad=9.6):
    """8 dientes: 4 enteros y 4 en láminas"""
    rnd = random.Random(seed); L = []; T = 0
    while len(L) < nl + 4 and T < 5000:
        T += 1; a = rnd.uniform(0, TAU); r = rad * math.sqrt(rnd.random()); x, y = r * math.cos(a), r * math.sin(a); di = len(L) < 4
        if di: x, y = ((-4.2, 1.8), (4.6, 2.8), (-1.2, -4.8), (6.0, -3.4))[len(L)]
        if any(math.hypot(x - q[1], y - q[2]) < (2.4 if q[4] else 1.75) for q in L): continue
        L.append((diente(M, len(L), 1.3) if di else lamina(M, len(L), rnd.uniform(1.0, 1.2)), x, y, a * 3, di))
    return L
def pon_ajo(q, cal, t, i, qk=1):
    o, x, y, r, di = q; poner(o, *o.location, *((1.45, .2 * math.sin(i), r) if di else (.15 * math.sin(i * 2) + (1 - qk) * 2, .15 * math.cos(i * 3), r)))
def s_quemado():
    cal = base_aceite(); M = ajod(); L = ajos(cal, M); luz(-.15); c = camera((0, -45, 40), (0, .2, 5.2), 36.8, 8, None)
    def f(t):
        cal.anim(t); k = seg(t, .3, 2.4); mezcla(M, DORADO, TOST, k); rampa(cal.o.data.materials[0], [mixv(hexc(a), hexc(b), k * .75) for a, b in zip(ACEI, ('#4A2606', '#6A3A0C', '#8A5418'))])
        for i, q in enumerate(L): q[0].location = (q[1], q[2], 1.9 + (.35 if q[4] else .1) + cal.h(q[1], q[2], t)); pon_ajo(q, cal, t, i)
    return f, [0, .5, .9, 1.3, 1.8, 2.4, 3.4, 4.4, 5.4]
CR_ = [('contra', 1, -6.6, 3.6, 3.0, .2, 0, .5, 1.05), ('contra', 3, 1.0, 5.4, 3.0, .2, -.1, -.3, 1.0), ('muslito', 4, -3.9, -3.6, 3.2, .1, -.05, .35, 1.05), ('muslito', 2, 6.6, 2.0, 3.2, .1, -.05, -1.1, 1.05), ('contra', 6, 4.6, -5.0, 2.8, .2, .1, 2.6, .92)]
def pzs(L): return [poner(trozo(f, sd, 0, .085, e), x, y, z, rx, ry, rz) for f, sd, x, y, z, rx, ry, rz, e in L]
def s_secar():
    t_ = lathe('tabla', [(0, 0), (13.0, 0), (13.4, .3), (13.4, 1.1), (13.0, 1.4), (0, 1.4)], madera_mat(('#A56A34', '#D9A464')), 128, 0); O = pzs(CR_); cocer(0); b = pollo_mat().node_tree.nodes['Principled BSDF']
    for o in O: o.location.z -= .25
    bpy.context.view_layer.update(); V = []; F = []
    for o in O: n = len(V); V += [o.matrix_world @ v.co for v in o.data.vertices]; F += [tuple(n + i for i in p.vertices) for p in o.data.polygons]
    T = BVHTree.FromPolygons(V, F); N = 90; W = 6.6; pm = mat('papel', Base_Color=hexc('#FBFAF6'), Roughness=.95, Subsurface_Weight=.2, Subsurface_Scale=.2); n = NT(pm); tc = n.add('ShaderNodeTexCoord'); vo = n.add('ShaderNodeTexVoronoi', i_Scale=2.2); n.ln(tc.outputs['Object'], vo.inputs['Vector']); bump(n, vo.outputs[0], .5, .12)
    pa = mesh('papel', [(-W + 2 * W * i / N, -W + 2 * W * j / N, 0) for i in range(N + 1) for j in range(N + 1)], [(i * (N + 1) + j, (i + 1) * (N + 1) + j, (i + 1) * (N + 1) + j + 1, i * (N + 1) + j + 1) for i in range(N) for j in range(N)], pm)
    from scipy.ndimage import gaussian_filter, maximum_filter
    HM = {}
    for nm, cx in (('i', -4.6), ('d', 5.2)):
        H = np.array([[(lambda q: q[0].z if q[0] else 1.5)(T.ray_cast(Vector((cx - W + 2 * W * i / N, -.2 - W + 2 * W * j / N, 40)), Vector((0, 0, -1)))) for j in range(N + 1)] for i in range(N + 1)]); H2 = np.maximum(gaussian_filter(maximum_filter(H, 5), 3.0), H) + .14; HM[nm] = (H2, cx)
    luz(-.10); c = camera((0, -45, 40), (0, .2, 5.0), 36.8, 8, None)
    def f(t):
        b.inputs['Coat Weight'].default_value = 1.0 - .75 * seg(t, 1.0, 3.5); nm = 'i' if t < 2.75 else 'd'; H, cx = HM[nm]; u = t if nm == 'i' else t - 2.35; up = 1 - seg(u, .15, .55) + seg(u, 1.95 if nm == 'i' else 2.6, .5) + .10 * math.sin(max(0, min(1, (u - .8) / 1.0)) * TAU * 1.5) ** 2
        pa.location = (cx + (1.5 * up if nm == 'd' else -1.5 * up), -.2, 0)
        if nm == 'd' and t < 2.8: up = 1
        me = pa.data; k = min(1, up)
        for i in range(N + 1):
            for j in range(N + 1): v = me.vertices[i * (N + 1) + j]; w = .35 * noise.noise(Vector((v.co.x * .35, v.co.y * .35, 2))); v.co.z = H[i, j] * (1 - k) + (5.2 + 8.0 * k + w * 2 + .05 * v.co.x ** 2 * .6) * k + w * .25
        me.update()
    return f, [0, .2, .4, .6, 1.0, 1.25, 1.5, 1.95, 2.2, 2.45, 2.6, 2.75, 2.9, 3.4, 3.7, 4.0, 4.6, 4.95, 5.2, 5.6]
def s_dorar():
    cal = base_aceite(1.7, .09); O = pzs(CR_); luz(); c = camera((0, -45, 40), (0, .2, 5.2), 36.8, 8, None); P0 = [(tuple(o.location), tuple(o.rotation_euler)) for o in O]
    def f(t):
        cal.anim(t); cocer(ez(t / 3.3) * .96)
        for i, (o, (p, r)) in enumerate(zip(O, P0)):
            u = seg(t, 1.3 + .28 * i, .55); s = seg(t, 4.35 + .13 * i, .65); poner(o, p[0], p[1], p[2] - .2 + 2.6 * math.sin(math.pi * u) + 17 * s ** 1.5 + .04 * math.sin(t * 17 + i * 2), r[0] + math.pi * u, r[1], r[2])
    return f, sorted(set(rng(4.2, 12) + [round(4.2 + .15 * i, 3) for i in range(1, 9)]))
def s_ajo():
    cal = base_aceite(); M = ajod(); L = ajos(cal, M); O = pzs(CR_); cocer(1); luz(); c = camera((0, -45, 40), (0, .2, 5.2), 36.8, 8, None)
    def f(t):
        cal.anim(t); mezcla(M, CRUDO, DORADO, seg(t, 3.7, 2.1))
        for i, q in enumerate(L): t0 = .35 + .45 * i if q[4] else 2.5 + .06 * (i - 4); k = caer(q[0], q[1], q[2], 1.9 + (.4 if q[4] else .1) + cal.h(q[1], q[2], t), t, t0, .32); pon_ajo(q, cal, t, i, k)
        for i, (o, l) in enumerate(zip(O, CR_)): k = caer(o, l[2], l[3], l[4] + .1, t, 5.95 + .16 * i, .33); o.rotation_euler = (l[5] + (1 - k) * .8, l[6], l[7])
    return f, [0] + [round(.4 + .15 * i, 3) for i in range(12)] + [round(2.5 + .15 * i, 3) for i in range(12)] + [4.9, 5.9] + [round(5.98 + .125 * i, 3) for i in range(9)] + [7.4, 7.9]
def vaso_v(col, lleno=1.0):
    g = glass_mat('cristal', (1, 1, 1), 0, 1.3, .9); J = empty(); a = tumbler((0, 0, 0), g, 2.7, 6.2); a.parent = J; w = mat('vinov', Base_Color=hexc(col), Roughness=.05, Transmission_Weight=.25, IOR=1.2, Coat_Weight=.8, Emission_Color=hexc(col), Emission_Strength=.18); q = mesh('liquido', [(0, 0, 0)] * 962, [(0, 1 + i, 1 + (i + 1) % 48) for i in range(48)] + [(1 + (k - 1) * 48 + i, 1 + k * 48 + i, 1 + k * 48 + (i + 1) % 48, 1 + (k - 1) * 48 + (i + 1) % 48) for k in range(1, 20) for i in range(48)] + [(961, 1 + 19 * 48 + (i + 1) % 48, 1 + 19 * 48 + i) for i in range(48)], w); q.parent = J; J.scale = (1.15,) * 3; return J, q
def nivel(q, th, cap):
    """líquido con la superficie horizontal dentro del vaso inclinado (cap = llenado)"""
    s, c = abs(math.sin(th)), max(.08, math.cos(th)); L = -2.45 * s + 6.0 * c; L = L if cap > .3 else L - 3 * (.3 - cap) * 5
    top = lambda x: min(max(.80, (L - x * s) / c), .8 + 5.2 * cap if s < .6 else .8 + 5.2 * min(1, cap * 1.6)); V = [(0, 0, top(0))]
    for k in range(20):
        rr = 2.28 * min(1, (k + 1) / 10) if k < 10 else 2.28
        for i in range(48): a = TAU * i / 48; x, y = rr * math.cos(a), rr * math.sin(a); u = 1 if k < 10 else 1 - (k - 9) / 10; V.append((x, y, .78 + (top(x) - .78) * u))
    V.append((0, 0, .78)); [setattr(q.data.vertices[i], 'co', v) for i, v in enumerate(V)]; q.data.update()
LLENO = [l for l in A_]
def verter(J, ch, t, t0, d, z1, x0=6.0):
    """el vaso entra inclinado por la derecha, vierte y se va"""
    e = seg(t, t0 - .45, .4) * (1 - seg(t, t0 + d, .4)); poner(J, x0 + 1.6 + 9 * (1 - e), -1.6, 13.0 + 1.5 * (1 - e), 0, -1.0 * e - .45, 0); on = seg(t, t0, .15) * (1 - seg(t, t0 + d - .2, .25))
    if on > .03: chorro_pose(ch, (x0 - 5.6, -1.6, 14.6), (x0 - 6.9, -1.6, z1), .5 * on, .34 * on, t); ch.location = (0, 0, 0)
    else: ch.location = FU
def s_vino():
    cazuela_p(); g = poner(trozo('gordo', 3, 0, .085, 1.1), -.3, -4.4, 3.3, .1, 0, .15); D = contenido(A_, None, extra=[g], hoja_l=False, verdes=False); J, w = vaso_v('#EFD98A'); ch = chorro(mat('vinoc', Base_Color=hexc('#F3E3A0'), Roughness=.04, Coat_Weight=.8, Transmission_Weight=.35, IOR=1.2)); la = laurel(hojas_mat(), 1.0, 3); luz(); c = camera((0, -45, 40), (0, .2, 5.2), 36.8, 8, None); cal = D['cal']; z0 = [(o, o.location.z) for o, *_ in D['lam']]
    def f(t):
        k = seg(t, .4, 1.4); r = seg(t, 3.2, 2.4); cal.boil = .03 + .10 * seg(t, 1.6, .6); dz = -.35 + .45 * k - .25 * r; cal.anim(t); cal.o.location.z = dz; verter(J, ch, t, .45, 1.05, 3.6, 6.6); nivel(w, J.rotation_euler.y, .85 - .84 * seg(t, .5, 1.0)); q = caer(la, 1.5, -7.6, 2.75 + dz, t, 1.75, .45); la.rotation_euler = (.12 + (1 - q) * 1.5, -.1, .35 + (1 - q))
    return f, [round(.125 * i, 3) for i in range(18)] + [2.7, 3.4, 4.2, 5.1, 6.0]
def s_tapar():
    # con la tapa puesta, los huesos no pueden asomar: los muslitos van más metidos y tumbados
    L_ = [l if l[0] != 'muslito' or l[1] == 9 else (l[0], l[1], l[2] * .80, l[3] - .3, l[4] - .35, .1, -.03, l[7], l[8] * .92) for l in A_]
    cazuela_p(); D = contenido(L_, verdes=False); g = poner(trozo('gordo', 3, 0, .085, 1.1), -.3, -4.4, 3.3, .1, 0, .15); G0 = tuple(g.location); A0 = tuple(D['ab'].g.location); J, w = vaso_v('#DDEEF4'); ch = chorro(mat('aguac', Base_Color=hexc('#DCEBF0'), Roughness=.03, Coat_Weight=.9, Transmission_Weight=.6, IOR=1.2)); f1 = esmalte('#1F5B57', 'tapam'); T = empty(); a = lathe('tapa', [(13.35, 0), (13.5, .25), (13.2, .6), (12.0, 1.7), (9.0, 3.0), (5.0, 3.8), (1.2, 4.1), (1.0, 4.5), (1.5, 5.0), (2.0, 5.4), (1.9, 5.95), (1.2, 6.2), (0, 6.25)], f1, 160, 1); a.parent = T; luz()
    B_ = bpy.data.collections.new('sinTapa'); [B_.objects.link(o) for o in bpy.context.scene.objects if o.type == 'MESH' and o is not a]
    for o in bpy.context.scene.objects:   # la tapa en el aire no oscurece la mesa
        if o.type == 'LIGHT' and o.light_linking.receiver_collection and o.light_linking.receiver_collection.name.startswith('mesa'): o.light_linking.blocker_collection = B_
    c = camera((0, -45, 40), (0, .2, 5.2), 36.8, 8, None); cal = D['cal']
    def f(t):
        cal.anim(t); verter(J, ch, t, .35, .6, 3.6, 6.6); nivel(w, J.rotation_euler.y, .45 - .44 * seg(t, .35, .6)); v_ = t > 2.5; g.location = FU if v_ else G0; D['ab'].g.location = A0 if v_ else FU; d = seg(t, 1.15, .55); s = seg(t, 3.55, .7); T.location = (0, 0, 5.45 + 19 * (1 - d) + 22 * s) if t > 1.1 and s < 1 else FU; D['ab'].abrir(1.0 * seg(t, 3.9, 1.1) if t > 3.4 else 0)
    return f, [round(.125 * i, 3) for i in range(15)] + [2.5, 3.5] + [round(3.6 + .14 * i, 3) for i in range(10)] + [5.3, 5.6]
def s_cierre():
    cazuela_p(); D = contenido(verdes=False); cal = D['cal']; P = perejil_picado(170, verde(), cal.surf, 4, 11.2, (.16, .36)); P0 = [(o, tuple(o.location), .1 + .85 * ((i * 37) % 170) / 170) for i, o in enumerate(P)]; pm = pan_mat(); b = rebanada(pm, 4.4, 3.4, 1.5, 2, zmoj=-.6); luz(); c = camera(*CAM_A, 8, None); cal.flota = [q for q in cal.flota if not q[0].name.startswith('per')]
    def f(t):
        cal.anim(t)
        for o, p, t0 in P0: caer(o, *p, t, t0, .38, 9)
        k = seg(t, 1.45, .8); w = max(0, t - 2.2); q = seg(t, 3.0, .7); poner(b, 5.6 + 17 * (1 - k) - .5 * math.sin(w * 2.6) * (w < 1.2), -6.6 - 1 * (1 - k), 5.7 + 6.5 * (1 - k) + 1.0 * q, 1.2, .22, -.35)
    return f, [round(.11 * i, 3) for i in range(12)] + [round(1.45 + .14 * i, 3) for i in range(7)] + [2.8, 3.2, 3.6, 4.4, 5.3, 6.3]
if __name__ == '__main__':
    n, d, pct, spp = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]); os.makedirs(d, exist_ok=True); reset(pct=pct, spp=spp); mundo(); fondo_p(); f, ts = globals()['s_' + n]()
    if n not in ('heroe', 'detalle'):   # solo la franja de la cazuela; el resto es fondo liso y lo pone montar.py
        R_ = bpy.context.scene.render; R_.use_border = True; R_.use_crop_to_border = False; R_.border_min_x, R_.border_max_x, R_.border_min_y, R_.border_max_y = 0, 1, .20, .735 if n == 'cierre' else .69
    if len(sys.argv) > 5: ts = [float(x) for x in sys.argv[5].split(',')]
    for t in ts:
        p = f'{d}/{n}_{round(t * 1000):05d}.png'
        if os.path.exists(p) and len(sys.argv) <= 5: continue
        t0 = time.time(); f(t); render(p); print('FOTO', n, round(t, 2), round(time.time() - t0, 1), flush=True)
