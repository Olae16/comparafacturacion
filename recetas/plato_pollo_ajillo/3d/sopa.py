# n31 · sopa de ajo: piezas 3D propias (cazuelita vidriada, caldo de pimentón, hogaza empapada, láminas de ajo, huevo que se rompe).
# 1 unidad = 1 cm. lib.py y base.py son utilidades (cámara, luces, superficie líquida, cuchara) de n30_uvas y n31_suquet.
from base import *
import base, time
ez = lambda x: (lambda t: t * t * (3 - 2 * t))(min(1, max(0, x)))
seg = lambda t, a, d: ez((t - a) / d)
mixv = lambda a, b, k: tuple(p + (q - p) * k for p, q in zip(a, b))
ZS = 4.55   # altura del caldo
def nv(x, y, z): return noise.noise(Vector((x, y, z)))

def barro2():
    """barro rojizo mate por fuera y vidriado melado por dentro y en el borde, con el vidriado escurrido"""
    m = mat('barro2', Roughness=.5, Coat_Weight=.9, Coat_Roughness=.07); n = NT(m); g = n.add('ShaderNodeNewGeometry'); tc = n.add('ShaderNodeTexCoord'); s = n.add('ShaderNodeSeparateXYZ'); n.ln(tc.outputs['Object'], s.inputs[0])
    at = n.add('ShaderNodeAttribute', attribute_name='vid'); n1 = nse(n, tc, .5, 6)
    a = ramp(n, n1, [(.3, '#9A4520'), (.7, '#C96C3C')]); b = ramp(n, n1, [(.3, '#5A200C'), (.55, '#7E3413'), (.75, '#A3501F')])
    mx = n.add('ShaderNodeMix', data_type='RGBA'); n.ln(at.outputs['Fac'], mx.inputs[0]); n.ln(a, mx.inputs[6]); n.ln(b, mx.inputs[7]); n.ln(mx.outputs[2], n.b.inputs['Base Color'])
    mu = n.add('ShaderNodeMath', operation='MULTIPLY_ADD'); mu.inputs[1].default_value = .85; mu.inputs[2].default_value = .08; n.ln(at.outputs['Fac'], mu.inputs[0]); n.ln(mu.outputs[0], n.b.inputs['Coat Weight']); bump(n, nse(n, tc, 2.4, 6), .16, .1); return m
def cazuelita(m=None):
    """individual, honda y de pared recta, con dos orejetas macizas"""
    m = m or barro2()
    p = [(0, 0), (7.4, 0), (8.6, .25), (9.6, 1.1), (10.7, 2.9), (11.3, 4.9), (11.55, 6.3), (11.95, 6.65), (12.0, 7.05), (11.6, 7.3), (11.1, 7.15), (10.85, 6.5), (10.7, 5.0), (10.1, 3.2), (9.0, 1.6), (7.6, .9), (0, .8)]
    b = lathe('cazuelita', p, m, 160, 1); at = b.data.attributes.new('vid', 'FLOAT', 'POINT')
    for i, v in enumerate(b.data.vertices):
        c = v.co; r = math.hypot(c.x, c.y); a = math.atan2(c.y, c.x); esc = 5.3 - 1.0 * max(0, nv(math.cos(a) * 3, math.sin(a) * 3, 1) * 2.2) - .5 * nv(math.cos(a) * 9, math.sin(a) * 9, 4)
        dentro = r < 11.2 and c.z > .7 and not (r > 9.5 and c.z < 2.2); at.data[i].value = 1 if dentro or c.z > 6.9 else min(1, max(0, (c.z - esc) / .35))
    out = [b]
    for s in (-1, 1):
        V = []; F = []; K = 24; J = 16
        for i in range(K + 1):
            a = -math.pi / 2 + math.pi * i / K; cx = 11.2 + 2.1 * math.cos(a); cy = 3.3 * math.sin(a); tr = .55 + .2 * abs(math.sin(a)); d = Vector((math.cos(a) * .8, math.sin(a), 0)).normalized()
            for j in range(J): q = TAU * j / J; V.append(((cx + d.x * tr * math.cos(q)) * s, cy + d.y * tr * math.cos(q), 5.7 + tr * .85 * math.sin(q)))
        F = [(i * J + j, i * J + (j + 1) % J, (i + 1) * J + (j + 1) % J, (i + 1) * J + j) for i in range(K) for j in range(J)]; o = mesh('asa', V, F, m, 1); at = o.data.attributes.new('vid', 'FLOAT', 'POINT'); [setattr(q, 'value', 1) for q in at.data]; out.append(o)
    return out

ROJO = ('#742804', '#9C4208', '#BE6614')
def caldo2(col=ROJO, name='caldo2'):
    """caldo de pimentón: rojo ladrillo, con hondura, motas de pimentón y velo de aceite anaranjado"""
    m = mat(name, Roughness=.16, Coat_Weight=.55, Coat_Roughness=.02, Specular_IOR_Level=.3); n = NT(m); tc = n.add('ShaderNodeTexCoord')
    a = ramp(n, nse(n, tc, .33, 8, .6), [(.3, col[0]), (.52, col[1]), (.74, col[2])]); vo = n.add('ShaderNodeTexVoronoi', i_Scale=2.6); n.ln(tc.outputs['Object'], vo.inputs['Vector'])
    k = ramp(n, vo.outputs[0], [(.05, .75), (.11, 0.0)]); mx = n.add('ShaderNodeMix', data_type='RGBA'); mx.inputs[7].default_value = (*hexc('#6E1602'), 1); n.ln(k, mx.inputs[0]); n.ln(a, mx.inputs[6]); n.ln(mx.outputs[2], n.b.inputs['Base Color']); bump(n, nse(n, tc, 3, 4), .05, .05); return m
def aceite_ojos(cal, n, seed=2, R=10.0, big=1.0):
    m = mat('aceitep', Base_Color=hexc('#D9780A'), Roughness=.1, Coat_Weight=.6, Coat_Roughness=.05, Specular_IOR_Level=.3); rnd = random.Random(seed); out = []
    for i in range(n * 4):
        if len(out) >= n: break
        a = rnd.uniform(0, TAU); r = R * math.sqrt(rnd.random()); k = (.07 + .5 * rnd.random() ** 3) * big; x, y = r * math.cos(a), r * math.sin(a)
        if cal.surf(x, y)[1] or cal.surf(x + k, y)[1] or cal.surf(x - k, y)[1]: continue
        bpy.ops.mesh.primitive_uv_sphere_add(segments=24, ring_count=8, radius=1); o = bpy.context.object; smooth(o); o.data.materials.append(m); o.scale = (k, k * rnd.uniform(.8, 1), k * .16); o.location = (x, y, cal.z); cal.flotar(o, .015); out.append(o)
    return out

def pan_mat(seco=False):
    m = mat('hogaza' + str(seco), Roughness=.42 if not seco else .75, Subsurface_Weight=.35, Subsurface_Scale=.25, Coat_Weight=.55 if not seco else 0, Coat_Roughness=.12); n = NT(m); n.b.inputs['Subsurface Radius'].default_value = (1, .5, .2); tc = n.add('ShaderNodeTexCoord')
    co = n.add('ShaderNodeAttribute', attribute_name='corteza'); mo = n.add('ShaderNodeAttribute', attribute_name='mojado'); f = nse(n, tc, 1.7, 7, .65)
    miga = ramp(n, f, [(.3, '#DDAA5C'), (.6, '#F3D08C')] if not seco else [(.3, '#EBCF9C'), (.6, '#FAEBCB')]); moj = ramp(n, f, [(.3, '#C4742E'), (.6, '#E6A656')]); cor = ramp(n, f, [(.3, '#5A2A0C'), (.6, '#8E4C16')])
    a = n.add('ShaderNodeMix', data_type='RGBA'); mm = n.add('ShaderNodeMath', operation='MULTIPLY'); mm.name = 'MOJ'; mm.inputs[1].default_value = 1; n.ln(mo.outputs['Fac'], mm.inputs[0]); n.ln(mm.outputs[0], a.inputs[0]); n.ln(miga, a.inputs[6]); n.ln(moj, a.inputs[7])
    b = n.add('ShaderNodeMix', data_type='RGBA'); n.ln(co.outputs['Fac'], b.inputs[0]); n.ln(a.outputs[2], b.inputs[6]); n.ln(cor, b.inputs[7]); n.ln(b.outputs[2], n.b.inputs['Base Color']); bump(n, nse(n, tc, 5, 8, .7), .35, .08); return m
def rebanada(m, w=3.6, h=2.6, th=1.1, seed=0, zmoj=.0, seco=False, N=(150, 44)):
    """trozo de hogaza: contorno irregular con corteza y miga con alvéolos de verdad (hundidos en la malla)"""
    off = Vector((seed * 2.7, seed * 1.1, seed * .6)); A, B = N; V = []; C = []; W = []; corta = seed % 3 != 0   # casi todos, partidos por la mitad
    def borde(a):
        ca, sa = math.cos(a), math.sin(a); e = 1 + .13 * noise.noise(Vector((ca, sa, 0)) * 1.1 + off) + .03 * noise.noise(Vector((ca, sa, 0)) * 5 + off); X, Y = math.copysign(abs(ca) ** .82, ca) * w * e, math.copysign(abs(sa) ** .82, sa) * h * e; return (X, Y) if not corta or Y > -.35 * h else (X * 1.0, -.35 * h + .18 * noise.noise(Vector((X * 1.6, 0, 3)) + off) + (Y + .35 * h) * .12)
    for side in (1, -1):
        for k in range(B + 1):
            q = (k / B) ** .8
            for i in range(A):
                a = TAU * i / A; X, Y = borde(a); x, y = X * q, Y * q; edge = max(0, 1 - ((1 - q) / .10)) if q > .9 else 0
                p = Vector((x, y, side * 3)) * .95 + off; d, _ = noise.voronoi(p); tam = .30 + .55 * max(0, noise.noise(p * .55 + Vector((9, 0, 0))) + .25); hole = max(0, 1 - d[0] / tam) ** .8; d2, _ = noise.voronoi(p * 2.6); hole2 = max(0, 1 - d2[0] / .4)
                sin_c = corta and math.sin(a) < -.22; z = side * (th / 2 * (max(0, 1 - q ** 9) ** .5) - (.75 * hole + .26 * hole2) * (1 - edge) * (q < .97) + .09 * noise.noise(Vector((x, y, side)) * .7 + off)); z += .25 * noise.noise(Vector((x * .22, y * .22, 0)) + off) * 1.5
                V.append((x, y, z)); C.append(0 if sin_c else min(1, max(0, (q - .84) / .03))); W.append(0 if seco else min(1, max(0, (zmoj + 1.5 * max(-.45, -y / h + .22) + .9 * noise.noise(Vector((x, y, 0)) * .5 + off) + .42 - z) / .6) + .7 * hole + .3 * hole2))
    n1 = (B + 1) * A; F = []
    for s0, fl in ((0, 1), (n1, 0)):
        for k in range(B):
            for i in range(A): j = (i + 1) % A; f = (s0 + k * A + i, s0 + (k + 1) * A + i, s0 + (k + 1) * A + j, s0 + k * A + j); F.append(f if fl else f[::-1])
    for i in range(A): j = (i + 1) % A; F.append((B * A + i, n1 + B * A + i, n1 + B * A + j, B * A + j))
    o = mesh('pan', V, F, m)
    for nm, L in (('corteza', C), ('mojado', W)):
        at = o.data.attributes.new(nm, 'FLOAT', 'POINT')
        for i, v in enumerate(L): at.data[i].value = min(1, v)
    return o

def ajo_mat(c=('#F2CD9A', '#DE9844', '#A05A18'), name='lamina'):
    """lámina de ajo: clara en el centro y más tostada en el filo; c = centro, medio, filo"""
    m = mat(name, Roughness=.3, Subsurface_Weight=.4, Subsurface_Scale=.2, Coat_Weight=.3, Coat_Roughness=.2); n = NT(m); tc = n.add('ShaderNodeTexCoord'); at = n.add('ShaderNodeAttribute', attribute_name='filo'); oi = n.add('ShaderNodeObjectInfo')
    a = n.add('ShaderNodeMath', operation='MULTIPLY_ADD'); a.inputs[1].default_value = .45; n.ln(nse(n, tc, 1.6, 4), a.inputs[0]); n.ln(at.outputs['Fac'], a.inputs[2]); b = n.add('ShaderNodeMath', operation='MULTIPLY_ADD'); b.inputs[1].default_value = .3; n.ln(oi.outputs['Random'], b.inputs[0]); n.ln(a.outputs[0], b.inputs[2])
    n.ln(ramp(n, b.outputs[0], [(.28, c[0]), (.62, c[1]), (1.0, c[2])]), n.b.inputs['Base Color']); bump(n, nse(n, tc, 6, 4), .12, .04); return m
def lamina(m, seed=0, s=1.0, comba=.35):
    """corte de un diente de ajo a lo largo: lágrima, fina y combada, con el brote marcado en el centro"""
    A, B = 56, 12; off = Vector((seed * 1.7, seed, 3)); V = []; T = []; F = []; rnd = random.Random(seed); an = rnd.uniform(.72, .92); lg = rnd.uniform(1.15, 1.4); lado = 1 if seed % 2 else -1; trans = seed % 4 == 3
    for side in (1, -1):
        for k in range(B + 1):
            q = k / B
            for i in range(A):
                a = TAU * i / A; ca, sa = math.cos(a), math.sin(a); e = 1 + .10 * noise.noise(Vector((ca, sa, 0)) * 1.3 + off) + .03 * noise.noise(Vector((ca, sa, 0)) * 5 + off)
                if trans: x, y = ca * .85 * e, sa * .78 * e   # corte de través: casi redondo
                else: u = .5 + .5 * sa; x = math.copysign(abs(ca) ** .85, ca) * an * (1 - .5 * u ** 2.6) * e; y = sa * lg * e * (1 if sa > 0 else .85); x += lado * .30 * (y / lg) ** 2   # gajo: un lado recto y otro curvo
                x, y = x * q * s, y * q * s; z = side * .055 * max(0, 1 - q ** 8) ** .5 + comba * (y * y * .20 + x * x * .3) + .16 * noise.noise(Vector((x, y, 0)) * 1.0 + off); V.append((x, y, z)); T.append(q ** 7 * .55 * (.6 + 1.2 * max(0, .4 + noise.noise(Vector((ca * 1.5, sa * 1.5, 7)) + off))) + .42 * max(0, noise.noise(Vector((x * 1.4, y * 1.4, 9)) + off)))
    n1 = (B + 1) * A
    for s0, fl in ((0, 1), (n1, 0)):
        for k in range(B):
            for i in range(A): j = (i + 1) % A; f = (s0 + k * A + i, s0 + (k + 1) * A + i, s0 + (k + 1) * A + j, s0 + k * A + j); F.append(f if fl else f[::-1])
    for i in range(A): j = (i + 1) % A; F.append((B * A + i, n1 + B * A + i, n1 + B * A + j, B * A + j))
    o = mesh('lamina', V, F, m); at = o.data.attributes.new('filo', 'FLOAT', 'POINT'); [setattr(at.data[i], 'value', v) for i, v in enumerate(T)]; return o

class Huevo:
    """huevo escalfado en la sopa: clara cuajada de borde ondulado y yema cremosa. romper(k) abre la yema por donde entra la cuchara y la derrama"""
    def __init__(s, x, y, z, R=4.3, ry=1.95, seed=0, rot=0, mats=None, dir=(-.35, -1)):
        s.c = (x, y, z); s.R = R; s.ry = ry; s.off = Vector((seed * 3.1, seed * 1.7, 2)); s.rot = rot; s.d = Vector((dir[0], dir[1], 0)).normalized(); s.mc, s.my, s.ml = mats or huevo_mats(); s.lar = 5.6; s.g = empty((x, y, z)); s.y0 = (.15, .2)
        A, B = 200, 70; s.A, s.B = A, B; V = [(0, 0, s.zc(0, 0))]; F = []
        for k in range(1, B + 1):
            for i in range(A):
                a = TAU * i / A; q = k / B; rr = s.borde(a, q) * q; px, py = rr * math.cos(a), rr * math.sin(a); V.append((px, py, s.zc(px, py, q)))
        F = [(0, 1 + i, 1 + (i + 1) % A) for i in range(A)] + [(1 + (k - 1) * A + i, 1 + k * A + i, 1 + k * A + (i + 1) % A, 1 + (k - 1) * A + (i + 1) % A) for k in range(1, B) for i in range(A)]
        s.clara = mesh('clara', V, F, s.mc); s.clara.parent = s.g
        A2, B2 = 96, 48; V = []; s.yb = []
        for k in range(B2 + 1):
            ph = math.pi / 2 * (1 - k / B2 * 1.25)
            for i in range(A2): a = TAU * i / A2; s.yb.append((math.cos(ph) * math.cos(a), math.cos(ph) * math.sin(a), math.sin(ph)))
        F = [(k * A2 + i, (k + 1) * A2 + i, (k + 1) * A2 + (i + 1) % A2, k * A2 + (i + 1) % A2) for k in range(B2) for i in range(A2)]
        s.yema = mesh('yema', s.yb, F, s.my); s.yema.parent = s.g; s.fl = None; s.romper(0)
    def borde(s, a, q=1): e = Vector((math.cos(a), math.sin(a), 0)); return s.R * (1 + .24 * noise.noise(e * 1.2 + s.off) + (.11 * noise.noise(e * 3.4 + s.off) + .05 * noise.noise(e * 8 + s.off)) * q ** 5)
    def zc(s, x, y, q=None):
        r = math.hypot(x - s.y0[0], y - s.y0[1]); a = math.atan2(y, x); q = q if q is not None else math.hypot(x, y) / s.borde(a)
        z = .62 * max(0, 1 - q ** 5) ** .6 + .62 * math.exp(-((r - s.ry * .98) / .75) ** 2) + .26 * noise.noise(Vector((x, y, 0)) * .55 + s.off) + .03 * noise.noise(Vector((x, y, 0)) * 1.6 + s.off) - .55 * max(0, (q - .86) / .14) ** 1.5
        return z
    def romper(s, k, nx=.75, ny=.75):
        """k 0…1; (nx, ny): por dónde entra la cuchara, en radios de yema"""
        ry = s.ry; me = s.yema.data; h = 1.95 * (1 - .28 * k)
        for i, (a, b, c) in enumerate(s.yb):
            g = noise.noise(Vector((a, b, c)) * 1.6 + s.off); r = ry * (1 + .03 * g); d = math.hypot(a - nx * .55 + .25 * s.d.x * k, b - ny * .55 + .2 * s.d.y * k); hoyo = 1.15 * k * math.exp(-(d / (.30 + .28 * k)) ** 2); z = c * h - hoyo * (c > 0) + .05 * noise.noise(Vector((a * 3, b * 3, 1)) + s.off) * k * 2
            me.vertices[i].co = (s.y0[0] + a * r, s.y0[1] + b * r, .55 + z)
        me.update(); s.derrame(k)
    def derrame(s, k):
        N = 170; L = 15.0
        if s.fl is None:
            V = [(0, 0, -5)] * (N * N); F = [(j * N + i, j * N + i + 1, (j + 1) * N + i + 1, (j + 1) * N + i) for j in range(N - 1) for i in range(N - 1)]; s.fl = mesh('derrame', V, F, s.ml); s.fl.parent = s.g
        me = s.fl.data; P = []; ln = s.lar * k
        for u in range(15): f = u / 14 * ln; w = (1.35 - .4 * min(1, f / 3.0) + .7 * max(0, (f - 3.3) / 2.3)) * min(1, k * 2.2) * (.55 + .45 * k); p = s.d * (f + .4); lat = Vector((-s.d.y, s.d.x, 0)) * (.55 * math.sin(f * .9 + 1)); P.append((s.y0[0] + p.x + lat.x, s.y0[1] + p.y + lat.y, w))
        cx, cy = s.d.x * 2.2, s.d.y * 2.2
        for j in range(N):
            for i in range(N):
                x = cx + (i / (N - 1) - .5) * L; y = cy + (j / (N - 1) - .5) * L; F_ = 0
                if k > .01:
                    for px, py, w in P:
                        d2 = ((x - px) ** 2 + (y - py) ** 2) / (w * w + 1e-4)
                        if d2 < 6: F_ += math.exp(-d2 * 1.5)
                    F_ += .12 * noise.noise(Vector((x, y, 5)) * 1.3)
                a = math.atan2(y, x); q = math.hypot(x, y) / s.borde(a); b = s.zc(x, y, q) if q < 1 else -.02; b = max(b, -.02)
                rr = math.hypot(x - s.y0[0], y - s.y0[1]) / s.ry
                if rr < .98: b = max(b, .55 + 1.95 * (1 - .28 * k) * math.sqrt(1 - rr * rr) * .55 - .2)
                th = .30 * min(1, max(0, (F_ - .75) / .9)) ** .5; me.vertices[j * N + i].co = (x, y, b + th) if th > 0 else (x, y, b - .25) if F_ > .45 else (cx * .5, cy * .5, -.8)
        me.update()
def huevo_mats():
    c = mat('clara', Roughness=.24, Subsurface_Weight=.75, Subsurface_Scale=.5, Coat_Weight=.75, Coat_Roughness=.07); n = NT(c); n.b.inputs['Subsurface Radius'].default_value = (1, .85, .6); tc = n.add('ShaderNodeTexCoord'); f = nse(n, tc, .9, 5, .6); n.ln(ramp(n, f, [(.3, '#F1DEC0'), (.5, '#FDF8EC')]), n.b.inputs['Base Color']); bump(n, nse(n, tc, .9, 2), .06, .08, True)
    y = mat('yema', Base_Color=hexc('#E29A00'), Roughness=.22, Subsurface_Weight=.15, Subsurface_Scale=.3, Coat_Weight=1.0, Coat_Roughness=.03); NT(y).b.inputs['Subsurface Radius'].default_value = (1, .45, .05)
    l = mat('yemal', Base_Color=hexc('#EAA600'), Roughness=.12, Subsurface_Weight=.1, Subsurface_Scale=.3, Coat_Weight=1.0, Coat_Roughness=.02, Emission_Color=hexc('#FFB000'), Emission_Strength=.05); NT(l).b.inputs['Subsurface Radius'].default_value = (1, .5, .05); return c, y, l

def palo(m, L=10.5):
    """cuchara de palo, vertical: la pala abajo en el origen"""
    e = empty(); prof = [(0, 0), (.45, .02), (.5, .3), (.46, 3), (.42, L), (.3, L + .3), (0, L + .35)]; a = lathe('palo', prof, m, 32, 0); a.location = (0, 0, 2.6); a.parent = e
    bpy.ops.mesh.primitive_uv_sphere_add(segments=40, ring_count=24, radius=1); b = bpy.context.object; b.name = 'pala'; smooth(b); b.scale = (1.7, .42, 2.4); b.location = (0, 0, 1.4); b.data.materials.append(m); b.parent = e; return e
def fondo2(): return backdrop(y=34, glow=(0, 13), table='#26305F', glowc='#5663B4', dark='#121838', R=18)
def poner(o, x, y, z, rx=0, ry=0, rz=0): o.location = (x, y, z); o.rotation_euler = (rx, ry, rz); return o
PANES = [(-6.2, 4.0, .6, 3.5, 3.6, .55, .10, .55, 1), (-.2, 6.6, .8, 3.7, 3.7, .62, -.08, -.08, 2), (6.0, 4.6, .5, 3.4, 3.4, .5, -.18, -.75, 4), (7.2, -2.0, .35, 3.0, 3.2, .30, -.22, -1.5, 5), (-7.6, -2.6, .25, 2.9, 3.1, .22, .22, 1.5, 7), (3.4, -6.9, .3, 3.2, 3.0, -.28, .05, 3.3, 8)]
def sopa(huevo=(-1.3, -1.2), panes=PANES, najo=26, bur=.05):
    cazuelita(); P = pan_mat(); C = caldo2(); AJ = ajo_mat(); V = simple('perejil', '#3F8E22', .45, .3, .3); ps = []
    for x, y, dz, w, h, rx, ry, rz, sd in panes: o = rebanada(P, w, h, 1.9, sd, zmoj=-.1); ps.append(poner(o, x, y, ZS + dz, rx, ry, rz))
    cal = Caldo(ps, C, z=ZS, R=10.75, amp=.07, boil=bur); cal.anim(0); H = Huevo(huevo[0], huevo[1], ZS + .05, R=4.5, ry=2.15, dir=(-.45, -1)) if huevo else None
    ocup = [huevo] if huevo else []; rnd = random.Random(8); n = 0; LA = []; protos = [lamina(AJ, i, 1.0) for i in range(8)]; [poner(o, 0, 0, -60) for o in protos]
    # láminas a mano, bien a la vista, y otras repartidas
    mano = [(-6.0, 4.0, 1), (-1.0, 6.6, 2), (5.2, 5.4, 3), (7.6, .6, 4), (-7.7, -1.2, 5), (4.6, -6.2, 0), (-5.6, -6.6, 1), (-2.2, -8.6, 2), (1.6, -8.4, 6), (3.6, 2.6, 7), (8.4, -4.4, 3), (-3.6, 3.7, 6), (6.6, -3.2, 5), (-8.2, -4.9, 0), (.9, 3.9, 4), (4.2, -3.6, 2), (6.0, 6.6, 1), (-7.4, 3.0, 7)]
    for i, (x, y, k) in enumerate(mano):
        o = bpy.data.objects.new('lamina', protos[k].data); bpy.context.collection.objects.link(o); z, on = cal.surf(x, y); s = rnd.uniform(.8, 1.02); o.scale = (s,) * 3; poner(o, x, y, z + (.16 if on else .06), rnd.uniform(-.2, .2), rnd.uniform(-.2, .2), rnd.uniform(0, TAU)); LA.append(o)
        if not on: cal.flotar(o, .06)
    aceite_ojos(cal, 120); pe = perejil_picado(120, V, cal.surf, s=(.09, .22), rad=10.2)
    if H:   # nada de perejil dentro de la yema
        for o in pe:
            d = math.hypot(o.location.x - huevo[0], o.location.y - huevo[1])
            if d < 4.8: o.location = (0, 0, -60); cal.flota = [q for q in cal.flota if q[0] is not o]
    return dict(cal=cal, H=H, ps=ps, LA=LA, P=P, C=C, AJ=AJ, V=V)
def cargada(D):
    """cuchara llena: pan empapado, clara, yema y lámina de ajo"""
    S, _ = cuchara(metal_mat(), L=10, w=2.9, l=4.0); b = rebanada(D['P'], 2.3, 2.5, 1.5, 12, zmoj=.35); b.parent = S; poner(b, .1, -.4, .55, .12, -.12, .4)
    j = Caldo([], D['C'], z=-.35, R=2.5, amp=.02); j.anim(0); j.o.parent = S; j.o.scale = (1, 1.36, 1)
    H = Huevo(0, 0, 0, R=2.0, ry=1.15, seed=5, mats=(D['H'].mc, D['H'].my, D['H'].ml), dir=(-.7, -.7)); H.g.parent = S; H.g.location = (-.25, -.5, 1.25); H.g.rotation_euler = (.1, -.12, .3); H.lar = 1.9; H.romper(.6)
    for i, (x, y, z, r) in enumerate([(1.5, 1.5, 1.35, .4), (-1.2, 2.2, .8, 1.5), (1.7, -1.6, 1.1, 2.3)]): o = lamina(D['AJ'], 20 + i, 1.0); o.parent = S; poner(o, x, y, z, .2, -.3, r)
    return S, j, H
CAMA = ((0, -47, 38), (0, 0, 6.6), 40.5)
def luces2(c=(0, 0, 4)):   # contraluz más marcado: que el caldo y el aceite brillen
    return luces(c)
def plato(v):
    if v == 'a':
        D = sopa(); S, _ = cuchara(metal_mat(), L=11, w=2.5, l=3.5); D['S'] = S; hero_pose(D, .55)
    else:
        D = sopa((-3.4, 1.2), PANES[:2] + PANES[3:]); D['H'].romper(.5); S, j, H = cargada(D); D.update(S=S, j=j, H2=H); S.location = (.6, -5.2, 11.0); S.scale = (1.3,) * 3; S.rotation_euler = (.18, 0, -.95)
    return D
def hero_pose(D, k, t=0):
    """la cuchara entra en la yema por detrás y a la derecha, y la yema se derrama hacia delante"""
    H = D['H']; x, y, z = H.c; S = D['S']; S.location = (x + 3.5 + .5 * k, y + 2.7 + .25 * k, z + 2.35 - .55 * k); S.rotation_euler = (.62 + .06 * k, -.12, -.98); H.romper(k)
if __name__ == '__main__':
    v, out, pct, spp = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]); reset(pct=pct, spp=spp); mundo(); fondo2(); t = time.time(); plato(v); luces2()
    if v == 'a': camera(CAMA[0], CAMA[1], CAMA[2], 8, None)
    else: camera((0, -50, 27), (0, 0, 7.8), 42, 8, None)
    print('MONTAR', round(time.time() - t, 1)); t = time.time(); render(out); print('RENDER', round(time.time() - t, 1), 's')
