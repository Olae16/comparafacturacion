# n30 · mano articulada (malla MIT de @webxr-input-profiles/assets): cinemática propia + piel con poros, uñas y jersey
from lib import *
FIN = ['thumb', 'index-finger', 'middle-finger', 'ring-finger', 'pinky-finger']
def chain(f): return [f + s for s in (['-metacarpal', '-phalanx-proximal', '-phalanx-distal', '-tip'] if f == 'thumb' else ['-metacarpal', '-phalanx-proximal', '-phalanx-intermediate', '-phalanx-distal', '-tip'])]

def skin_mat():
    m = mat('piel', Roughness=.56, Subsurface_Weight=.55, Subsurface_Scale=.2, Specular_IOR_Level=.35, Coat_Weight=0.0)
    n = NT(m); n.b.inputs['Subsurface Radius'].default_value = (1.0, .32, .16)
    tc = n.add('ShaderNodeTexCoord'); at = n.add('ShaderNodeAttribute', attribute_name='rojez')
    no = n.add('ShaderNodeTexNoise', i_Scale=1.1, i_Detail=5.0); n.ln(tc.outputs['Object'], no.inputs['Vector'])
    c1 = n.add('ShaderNodeMix', data_type='RGBA'); c1.inputs[6].default_value = (*hexc('#E3B093'), 1); c1.inputs[7].default_value = (*hexc('#C98F72'), 1); n.ln(no.outputs[0], c1.inputs[0])
    c2 = n.add('ShaderNodeMix', data_type='RGBA'); c2.inputs[7].default_value = (*hexc('#D58B76'), 1); n.ln(c1.outputs[2], c2.inputs[6]); n.ln(at.outputs['Fac'], c2.inputs[0]); n.ln(c2.outputs[2], n.b.inputs['Base Color'])
    vo = n.add('ShaderNodeTexVoronoi', i_Scale=16.0); n.ln(tc.outputs['Object'], vo.inputs['Vector'])
    n2 = n.add('ShaderNodeTexNoise', i_Scale=6.0, i_Detail=6.0); n.ln(tc.outputs['Object'], n2.inputs['Vector'])
    ad = n.add('ShaderNodeMath', operation='ADD'); n.ln(vo.outputs[0], ad.inputs[0]); n.ln(n2.outputs[0], ad.inputs[1])
    bp0 = n.add('ShaderNodeBump', i_Strength=.42, i_Distance=.06); n.ln(ad.outputs[0], bp0.inputs['Height'])
    # pliegues de los nudillos: rayitas transversales alrededor de cada articulación, solo en el dorso
    li = n.add('ShaderNodeAttribute', attribute_name='lin'); mk = n.add('ShaderNodeAttribute', attribute_name='pliegue')
    w0 = n.add('ShaderNodeMath', operation='MULTIPLY_ADD'); w0.inputs[1].default_value = 26; n.ln(li.outputs['Fac'], w0.inputs[0])
    n3 = n.add('ShaderNodeTexNoise', i_Scale=2.2, i_Detail=2.0); n.ln(tc.outputs['Object'], n3.inputs['Vector']); w1 = n.add('ShaderNodeMath', operation='MULTIPLY'); w1.inputs[1].default_value = 7; n.ln(n3.outputs[0], w1.inputs[0]); n.ln(w1.outputs[0], w0.inputs[2])
    si = n.add('ShaderNodeMath', operation='SINE'); n.ln(w0.outputs[0], si.inputs[0]); ab = n.add('ShaderNodeMath', operation='ABSOLUTE'); n.ln(si.outputs[0], ab.inputs[0]); pw = n.add('ShaderNodeMath', operation='POWER'); pw.inputs[1].default_value = .45; n.ln(ab.outputs[0], pw.inputs[0])
    hm = n.add('ShaderNodeMath', operation='MULTIPLY'); n.ln(pw.outputs[0], hm.inputs[0]); n.ln(mk.outputs['Fac'], hm.inputs[1])
    bp = n.add('ShaderNodeBump', i_Strength=.4, i_Distance=.06); n.ln(hm.outputs[0], bp.inputs['Height']); n.ln(bp0.outputs[0], bp.inputs['Normal'])
    # uña: rectángulo redondeado en (nu, nv), solo por el dorso; borde libre claro, lúnula y surco alrededor
    def M(op, a, b=None, c=None, cl=False):
        q = n.add('ShaderNodeMath', operation=op, use_clamp=cl)
        for i, v in enumerate((a, b, c)):
            if v is None: continue
            if isinstance(v, (int, float)): q.inputs[i].default_value = v
            else: n.ln(v, q.inputs[i])
        return q.outputs[0]
    U, V, D = [n.add('ShaderNodeAttribute', attribute_name=x).outputs['Fac'] for x in ('nu', 'nv', 'nd')]
    d4 = M('ADD', M('POWER', M('ABSOLUTE', U), 4), M('POWER', M('ABSOLUTE', V), 4)); front = M('MULTIPLY_ADD', D, 5, -1.0, True)
    inside = M('MULTIPLY', M('MULTIPLY_ADD', d4, -14, 14.5, True), front)
    groove = M('MULTIPLY', M('SUBTRACT', 1, M('ABSOLUTE', M('MULTIPLY', M('SUBTRACT', d4, 1.12), 3.2)), None, True), front)
    free = M('MULTIPLY', M('MULTIPLY_ADD', M('SUBTRACT', V, M('MULTIPLY', M('MULTIPLY', U, U), -.12)), 22, -18.2, True), inside)
    lun = M('MULTIPLY', M('MULTIPLY_ADD', M('ADD', V, M('MULTIPLY', M('MULTIPLY', U, U), .7)), -7, -4.4, True), inside)
    src = n.b.inputs['Base Color'].links[0].from_socket
    for col, fac in (('#D98A74', M('MULTIPLY', groove, .55)), ('#EBA896', inside), ('#F6D8CC', M('MULTIPLY', lun, .7)), ('#F7E8DA', M('MULTIPLY', free, .45))):
        x = n.add('ShaderNodeMix', data_type='RGBA'); x.inputs[7].default_value = (*hexc(col), 1); n.ln(src, x.inputs[6]); n.ln(fac, x.inputs[0]); src = x.outputs[2]
    n.ln(src, n.b.inputs['Base Color'])
    n.ln(M('MULTIPLY_ADD', inside, -.2, .5), n.b.inputs['Roughness'])
    b2 = n.add('ShaderNodeBump', i_Strength=.8, i_Distance=.06); n.ln(M('SUBTRACT', M('MULTIPLY', inside, .7), M('MULTIPLY', groove, .6)), b2.inputs['Height'])
    # dentro de la uña no hay poros
    ge = n.add('ShaderNodeNewGeometry'); mxn = n.add('ShaderNodeMix', data_type='VECTOR'); n.ln(inside, mxn.inputs[0]); n.ln(bp.outputs[0], mxn.inputs[4]); n.ln(ge.outputs['Normal'], mxn.inputs[5]); n.ln(mxn.outputs[1], b2.inputs['Normal'])
    n.ln(b2.outputs[0], n.b.inputs['Normal'])
    return m

class Hand:
    """right=True derecha. pose(angles) y colocación por matriz. Unidades en cm, muñeca en el origen."""
    def __init__(s, right=True, name='mano'):
        before = set(bpy.data.objects)
        bpy.ops.import_scene.gltf(filepath=os.path.join(HERE, 'mano.glb')); new = [o for o in bpy.data.objects if o not in before]
        s.arm = next(o for o in new if o.type == 'ARMATURE'); s.me = next(o for o in new if o.type == 'MESH' and o.vertex_groups)
        for o in new:
            if o not in (s.arm, s.me): bpy.data.objects.remove(o)
        # datos en reposo: articulaciones (marco del esqueleto) y vértices con sus pesos; a partir de aquí la malla es nuestra
        s.J = {b.name: b.head_local.copy() * 100 for b in s.arm.data.bones}
        M = s.arm.matrix_world.inverted() @ s.me.matrix_world
        vg = {g.index: g.name for g in s.me.vertex_groups}
        s.V = [(M @ v.co) * 100 for v in s.me.data.vertices]; s.W = [[(vg[g.group], g.weight) for g in v.groups if g.weight > 0] for v in s.me.data.vertices]
        F = [tuple(p.vertices) for p in s.me.data.polygons]
        w0 = s.J['wrist'].copy(); s.J = {k: v - w0 for k, v in s.J.items()}; s.V = [v - w0 for v in s.V]
        for o in (s.me, s.arm): bpy.data.objects.remove(o)
        # suelda los vértices duplicados por las costuras de UV
        key = {}; idx = []; V = []; Wt = []
        for v, w in zip(s.V, s.W):
            k = tuple(round(c, 3) for c in v)
            if k not in key: key[k] = len(V); V.append(v); Wt.append(w)
            idx.append(key[k])
        F = [tuple(idx[i] for i in f) for f in F]; F = [f for f in F if len(set(f)) == len(f)]
        s.V, s.W = V, Wt; s.right = right
        if not right: F = [tuple(reversed(f)) for f in F]
        s.o = mesh(name, [tuple(v) for v in V], F, skin_mat(), 2)
        a = s.o.data.attributes.new('rojez', 'FLOAT', 'POINT')
        for i, v in enumerate(V):
            r = 0
            for f in FIN:
                r = max(r, .75 * math.exp(-((v - s.J[f + '-tip']).length / 1.3) ** 2))
                r = max(r, .35 * math.exp(-((v - s.J[f + '-phalanx-proximal']).length / 1.1) ** 2))
            a.data[i].value = r
        s.thumb_dorsal = None
        al = s.o.data.attributes.new('lin', 'FLOAT', 'POINT'); ap = s.o.data.attributes.new('pliegue', 'FLOAT', 'POINT')
        ends = {}; au, av, ad_ = [s.o.data.attributes.new(x, 'FLOAT', 'POINT') for x in ('nu', 'nv', 'nd')]
        ch = chain('thumb'); to = s.J['index-finger-tip'] - s.J['thumb-tip']; t0 = (s.J[ch[3]] - s.J[ch[2]]).normalized(); tp = (to - t0 * to.dot(t0)).normalized()
        for i, (v, w) in enumerate(zip(V, Wt)):
            best = (9, 0, 0); own = max(w, key=lambda q: q[1])[0] if w else ''
            for f in FIN:
                if not own.startswith(f): continue
                for j, jn, ww in ((('-phalanx-distal', '-tip', .55),) if f == 'thumb' else (('-phalanx-intermediate', '-phalanx-distal', .62), ('-phalanx-distal', '-tip', .4))):
                    A, B = s.J[f + j], s.J[f + jn]; d = (B - A).normalized(); q = v - A; t = q.dot(d); dn = Vector((1, 0, 0)) if f != 'thumb' else -tp; r_ = q - d * t
                    dor = max(0, r_.normalized().dot(dn)) if r_.length > 1e-4 else 0
                    if abs(t) < abs(best[0]): best = (t, dor * math.exp(-(t / ww) ** 2), 1)
            nu, nv, nd = 9, 9, 0
            for f in FIN:
                if not own.startswith(f): continue
                A, B = s.J[f + '-phalanx-distal'], s.J[f + '-tip']; d = (B - A).normalized(); dn = Vector((1, 0, 0)) if f != 'thumb' else -tp; dn = (dn - d * dn.dot(d)).normalized(); sd = d.cross(dn); q = v - A
                if f not in ends: ends[f] = max((z - A).dot(d) for z, zw in zip(V, Wt) if zw and max(zw, key=lambda q: q[1])[0].startswith(f))
                w_, l_ = {'thumb': (.68, .74), 'pinky-finger': (.42, .5)}.get(f, (.52, .62)); r_ = q - d * q.dot(d)
                nu = q.dot(sd) / w_; nv = (q.dot(d) - (ends[f] - l_ - .26)) / l_; nd = r_.normalized().dot(dn) if r_.length > 1e-3 else 1
            au.data[i].value, av.data[i].value, ad_.data[i].value = nu, nv, nd
            al.data[i].value = best[0] if best[2] else 0; ap.data[i].value = min(1, 1.3 * best[1])
    def pose(s, ang, spread=None, world=None):
        """ang[dedo] = [flexión en cada articulación en grados]; pulgar = [aducción, oposición, flex1, flex2]"""
        R = {'wrist': Matrix.Identity(4)}; P = dict(s.J)
        for f in FIN:
            ch = chain(f); cum = Matrix.Identity(4); a = list(ang.get(f, [0] * 4)); sp = (spread or {}).get(f, 0)
            for i, j in enumerate(ch):
                head = s.J[j]; d = (s.J[ch[i + 1]] - head).normalized() if i + 1 < len(ch) else None
                L = Matrix.Identity(4)
                if f == 'thumb':
                    ax = (s.J[ch[2]] - s.J[ch[1]]).cross(s.J[ch[3]] - s.J[ch[2]])
                    if ax.length < .02: ax = d.cross(Vector((-1, 0, 0))) if d else Vector((0, 1, 0))
                    # eje de flexión del pulgar: perpendicular a él y al sentido hacia el índice
                    to = (s.J['index-finger-tip'] - s.J['thumb-tip']); t0 = (s.J[ch[3]] - s.J[ch[1]]).normalized(); fx = t0.cross(to - t0 * to.dot(t0)).normalized()
                    if i == 0: L = Matrix.Rotation(math.radians(a[0]), 4, Vector((0, 0, -1))) @ Matrix.Rotation(math.radians(a[1]), 4, fx) @ Matrix.Rotation(math.radians(a[4] if len(a) > 4 else 0), 4, t0) @ Matrix.Rotation(math.radians(a[5] if len(a) > 5 else 0), 4, t0.cross(fx))
                    elif i in (1, 2): L = Matrix.Rotation(math.radians(a[i + 1]), 4, fx)
                elif 1 <= i <= 3:
                    fx = d.cross(Vector((-1, 0, 0))).normalized()   # doblar hacia la palma (−X)
                    L = Matrix.Rotation(math.radians(a[i - 1]), 4, fx)
                    if i == 1: L = Matrix.Rotation(math.radians(sp), 4, Vector((-1, 0, 0))) @ L
                T = Matrix.Translation(head) @ L @ Matrix.Translation(-head)
                cum = cum @ T; R[j] = cum.copy()
                if i + 1 < len(ch): P[ch[i + 1]] = cum @ s.J[ch[i + 1]]
        s.P = P; s.R = R; s.world = world or Matrix.Identity(4); mir = Matrix.Diagonal((1, -1 if not s.right else 1, 1, 1)); s.full = s.world @ mir
        for i, (v, w) in enumerate(zip(s.V, s.W)):
            t = sum(x for _, x in w) or 1; q = Vector((0, 0, 0))
            for n_, x in w: q += (R.get(n_, R['wrist']) @ v) * (x / t)
            s.o.data.vertices[i].co = s.full @ q
        s.o.data.update()
        return s
    def pt(s, j): return s.full @ s.P[j]

import numpy as np
from scipy.optimize import least_squares
REST = {'middle-finger': [52, 50, 22], 'ring-finger': [62, 56, 26], 'pinky-finger': [66, 54, 24]}
def pads(h, a, tk=.62):
    """puntos de contacto (yema) de índice y pulgar en el marco de la mano, para unos ángulos dados"""
    h.kin(a); out = []
    for f, j0 in (('index-finger', 'index-finger-phalanx-distal'), ('thumb', 'thumb-phalanx-distal')):
        A, B = h.P[j0], h.P[f + '-tip']; d = (B - A).normalized(); R3 = h.R[j0].to_3x3()
        n = R3 @ (Vector((-1, 0, 0)) if f != 'thumb' else h.thumb_pad); n = (n - d * n.dot(d)).normalized()
        out.append((A.lerp(B, .72) + n * tk, n, d))
    return out
def pinch(h, gap, rest=None):
    """busca una pinza natural índice-pulgar con «gap» cm entre yemas y las yemas enfrentadas"""
    def ang(x): return {**REST, **(rest or {}), 'index-finger': [x[0], x[1], x[2]], 'thumb': [x[3], x[4], x[5], x[6], x[7], x[8]]}
    x0 = np.array([42, 40, 16, 10, 8, 14, 18, 0, 0.]); sc = np.array([22, 18, 14, 40, 35, 25, 25, 35, 30.])
    def res(x):
        (a, na, _), (b, nb, _) = pads(h, ang(x)); d = b - a; L = d.length or 1e-6; u = d / L
        return [2.5 * (L - gap), 1.1 * (na.dot(u) - 1), 1.1 * (-nb.dot(u) - 1), *(.18 * (x - x0) / sc)]
    r = least_squares(res, x0, bounds=([10, 15, 4, -80, -50, -15, -10, -60, -45], [80, 68, 38, 80, 60, 60, 60, 60, 45]), diff_step=1e-3)
    a = ang(r.x); (p, _, _), (q, _, _) = pads(h, a); return a, (p + q) / 2, (q - p).normalized(), r
def frame(f, n):
    """matriz mundo: f = hacia dónde apuntan los dedos, n = hacia dónde mira el dorso"""
    f = Vector(f).normalized(); n = Vector(n); n = (n - f * n.dot(f)).normalized(); z = -f; y = z.cross(n)
    return Matrix((n, y, z)).transposed().to_4x4()

def _kin(s, a):
    if not hasattr(s, 'thumb_pad'):
        ch = chain('thumb'); to = s.J['index-finger-tip'] - s.J['thumb-tip']; t0 = (s.J[ch[3]] - s.J[ch[2]]).normalized(); s.thumb_pad = (to - t0 * to.dot(t0)).normalized()
    vs, s_o = s.V, s.o; s.V = []; s.pose(a, world=Matrix.Identity(4)); s.V = vs
Hand.kin = _kin

def knit(col='#8E1F33'):
    m = mat('lana', Base_Color=hexc(col), Roughness=.9, Sheen_Weight=.5, Specular_IOR_Level=.15); n = NT(m); uv = n.add('ShaderNodeUVMap')
    sx = n.add('ShaderNodeSeparateXYZ'); n.ln(uv.outputs[0], sx.inputs[0])
    # canalé: ondas verticales + punto en espiga
    def M(op, a, b=None, c=None):
        q = n.add('ShaderNodeMath', operation=op)
        for i, v in enumerate((a, b, c)):
            if v is None: continue
            if isinstance(v, (int, float)): q.inputs[i].default_value = v
            else: n.ln(v, q.inputs[i])
        return q.outputs[0]
    u, v = sx.outputs[0], sx.outputs[1]; col_ = M('SINE', M('MULTIPLY', u, 6.283 * 34)); zig = M('ABSOLUTE', M('SUBTRACT', M('FRACT', M('MULTIPLY', u, 34)), .5)); st = M('SINE', M('ADD', M('MULTIPLY', v, 6.283 * 46), M('MULTIPLY', zig, 7)))
    hgt = M('ADD', M('MULTIPLY', M('ABSOLUTE', col_), 1.0), M('MULTIPLY', st, .35)); bp = n.add('ShaderNodeBump', i_Strength=.8, i_Distance=.12); n.ln(hgt, bp.inputs['Height']); n.ln(bp.outputs[0], n.b.inputs['Normal']); return m
def sleeve(h, m, L=26):
    """manga de jersey con puño vuelto, en el marco de la mano"""
    if getattr(h, 'sl', None): bpy.data.objects.remove(h.sl)
    seg = 72; zs = [2.0, 1.75, 1.7, 1.9, 2.6, 3.6, 4.6, 5.0, 5.4, 6.4, 8, 10, 13, 17, 22, L]; rs = [.86, .92, 1.02, 1.12, 1.17, 1.18, 1.16, 1.1, 1.05, 1.12, 1.22, 1.24, 1.34, 1.42, 1.5, 1.56]
    cx = sum(v.x for v in h.V if v.z > 1.5) / max(1, sum(1 for v in h.V if v.z > 1.5)); cy = sum(v.y for v in h.V if v.z > 1.5) / max(1, sum(1 for v in h.V if v.z > 1.5))
    V = []; F = []; UV = []
    for i, (z, r) in enumerate(zip(zs, rs)):
        for k in range(seg):
            a = 2 * math.pi * k / seg; wr = 1 + (.035 * math.sin(3 * a + z * .9) + .02 * math.sin(5 * a - z * 1.7)) * min(1, max(0, (z - 5) / 3))
            V.append(tuple(h.full @ Vector((cx + 2.75 * r * wr * math.cos(a), cy + 3.45 * r * wr * math.sin(a), z))))
    for i in range(len(zs) - 1):
        for k in range(seg):
            q = (k + 1) % seg; f = (i * seg + k, i * seg + q, (i + 1) * seg + q, (i + 1) * seg + k); F.append(f if h.right else tuple(reversed(f)))
            uv = [(k / seg, zs[i] / 24), ((k + 1) / seg, zs[i] / 24), ((k + 1) / seg, zs[i + 1] / 24), (k / seg, zs[i + 1] / 24)]; UV.append(uv if h.right else uv[::-1])
    o = mesh('manga', V, F, m, 2); l = o.data.uv_layers.new(name='UVMap'); i = 0
    for f in UV:
        for q in f: l.data[i].uv = q; i += 1
    h.sl = o
