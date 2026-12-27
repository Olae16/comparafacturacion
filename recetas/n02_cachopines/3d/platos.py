# las dos propuestas del plato terminado. uso: platos.py a|b salida pct spp
from cach import *
ZP = .5   # suelo del plato
def cara(J, corte, u, o, z):
    """punto junto al corte: u a lo largo de la cara, o hacia fuera, z altura"""
    return tuple(J.matrix_world @ Vector((corte * o, u, z)))
def labio(J, c, sd=0, gr=.36, sal=.42):
    """el queso que asoma por todo el corte"""
    L = []; us = [-3.9, -3.2, -2.4, -1.6, -.7, .2, 1.1, 2.0, 2.8, 3.4, 3.9]
    for a, b in zip(us, us[1:]):
        f = lambda u: sal * (.55 + .6 * math.sin(u * 1.7 + sd) ** 2) - .5 * (abs(u) / 3.9) ** 4; g = lambda u: gr * (1 - .45 * (abs(u) / 3.9) ** 3) * (1 + .18 * math.sin(u * 2.9 + sd)); L.append(('cap', cara(J, c, a, f(a), -.05 + .05 * math.sin(a * 2 + sd)), cara(J, c, b, f(b), -.05 + .05 * math.sin(b * 2 + sd)), g(a), g(b), .25))
    return L
def gota(J, c, u, k, r=.36, sd=0, zp=ZP, lar=1.0):
    """goterón que resbala por la cara; con k→1 llega al plato y hace charco"""
    q = min(1, k * 1.35); z0 = -.05; pz = J.matrix_world.translation.z; zb = z0 + (zp + .15 - pz - z0) * q * lar; a = cara(J, c, u, .34, z0); m_ = cara(J, c, u + .06, .50, z0 + (zb - z0) * .5); b = cara(J, c, u + .10 * math.sin(sd), .55 + .12 * q, zb + r * .7); L = [('cap', a, m_, r * .95, r * .62, .3), ('cap', m_, b, r * .62, r * (1.02 if q < 1 else .85), .22)]
    p = max(0, (k - .74) / .26)
    if p > 0 and lar >= 1: x, y, _ = cara(J, c, u + .05, .85 + .35 * p, 0); L.append(('ell', (x, y, zp + .10), (.35 + .95 * p, .30 + .75 * p, .12 + .16 * p), .35))
    return L
def hilo(a, b, r, cae, n=7, sd=0):
    """hebra de queso que cuelga entre los dos trozos"""
    P = [(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n - .25 * math.sin(math.pi * i / n), a[2] + (b[2] - a[2]) * i / n - cae * math.sin(math.pi * i / n)) for i in range(n + 1)]; R = lambda i: r * (.34 + .9 * abs(2 * i / n - 1) ** 2.4); return [('cap', P[i], P[i + 1], R(i), R(i + 1), .14) for i in range(n)]
def guarnicion(L=None):
    limon((8.6, -5.2, .95), .5, .95, -.35)
    return verdes([(-9.6, 1.6, 1.5, .3, .2, .6, 1.5), (-10.0, -.6, 1.3, .2, -.2, 1.4, 1.35), (-9.0, 3.4, 1.6, .4, .1, -.2, 1.4), (9.8, .6, 1.4, .25, .3, -.7, 1.45), (9.5, 2.6, 1.6, .4, .1, .4, 1.4), (10.0, -1.6, 1.2, .1, .2, -1.6, 1.2)])
class PlatoA:
    """detrás, dos enteros apoyados; delante, uno abierto como un libro, con el queso que cuelga de un trozo a otro"""
    def __init__(s, full=1.0, off=(0, 0, 0), h=.085):
        s.off = Vector(off); plato_loza(off, 12.1); ox, oy, oz = off
        s.e1 = poner(cachopin(2, dens=.85 * full), ox - 3.7, oy + 3.6, oz + 3.0, .26, -.10, .30); s.e2 = poner(cachopin(5, dens=.85 * full), ox + 3.9, oy + 3.4, oz + 4.6, .24, .20, -.38)
        s.a = cachopin(7, 1, dens=full); s.b = cachopin(7, -1, dens=full); s.q = Queso(((ox - 9.5, ox + 9.5), (oy - 10.4, oy + 1.2), (oz + .3, oz + 6.2)), h); s.abrir(1, 1); 
    def abrir(s, k, g, tir=1.0):
        """k: separación de los dos trozos (0 juntos por detrás … 1), g: cuánto ha caído el queso"""
        ox, oy, oz = s.off; an = math.radians(62 - 0 * k); poner(s.a, ox - 3.75 - .9 * k, oy - 2.5, oz + 2.52 + .1 * k, .06, -.17, -an - .06 * k); poner(s.b, ox + 3.75 + .9 * k, oy - 2.7, oz + 2.52 + .2 * k, .06, .17, an + .06 * k); bpy.context.view_layer.update(); A, B = s.a, s.b
        L = labio(A, 1, 0) + labio(B, -1, 2)
        for J, c, u, d, r, sd in ((A, 1, -2.5, 0, .44, 1), (A, 1, -.3, .14, .56, 2), (A, 1, 1.7, .36, .38, 3), (B, -1, -1.9, .06, .54, 4), (B, -1, .4, .24, .44, 5), (B, -1, 2.3, .42, .36, 6)): L += gota(J, c, u, max(0, min(1, (g * 1.45 - d))), r, sd, s.off.z + ZP)
        for ua, ub, r, cae, sd in ((3.5, 3.4, .42, .35, 1), (2.4, 2.2, .34, 1.0, 2), (1.1, .8, .27, 1.7, 3)): L += hilo(cara(A, 1, ua, .3, 0), cara(B, -1, ub, .3, 0), r * tir, cae * (.5 + .5 * k))
        s.q.set(L)
class PlatoB:
    """uno abierto y apilado: medio encima del otro medio, con el corte de frente"""
    def __init__(s, off=(0, 0, 0)):
        ox, oy, oz = off; plato_loza(off, 12.1); s.off = Vector(off); poner(cachopin(2), ox - 4.2, oy + 4.6, oz + 2.6, .15, -.12, .5); poner(cachopin(5), ox + 5.0, oy + 4.0, oz + 2.7, .14, .1, -.6)
        s.a = cachopin(7, 1); s.b = cachopin(7, -1); s.q = Queso(((ox - 7, ox + 7), (oy - 9.4, oy + 1.5), (oz + .3, oz + 9)), .085); poner(s.a, ox - .6, oy - 1.8, oz + 2.6, .03, -.12, -math.pi / 2 - .12); poner(s.b, ox + .9, oy - 1.2, oz + 6.2, -.03, .16, math.pi / 2 + .22); s.caer(1)
    def caer(s, g):
        bpy.context.view_layer.update(); L = labio(s.a, 1, 0) + labio(s.b, -1, 2)
        for J, c, u, d, r, sd, zp in ((s.a, 1, -1.8, 0, .4, 1, ZP), (s.a, 1, 1.2, .2, .46, 2, ZP), (s.b, -1, -1.9, .1, .44, 4, ZP), (s.b, -1, .5, .3, .5, 5, ZP + 2), (s.b, -1, 2.3, .4, .32, 6, ZP + 2.6)): L += gota(J, c, u, max(0, min(1, g * 1.4 - d)), r, sd, s.off.z + zp)
        s.q.set(L)
CAM = ((0, -51, 24), (0, -.4, 3.6), 44.5)
def luz_c(k=-.05): luces2((0, 0, 4)); bpy.context.scene.view_settings.exposure = k
if __name__ == '__main__':
    v, out, pct, spp = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]); t0 = time.time(); reset(pct=pct, spp=spp); mundo(); fondo_c(); X = PlatoA() if v == 'a' else PlatoB(); guarnicion(); luz_c(); camera(*CAM, 8, None); print('montar', round(time.time() - t0, 1)); t0 = time.time(); render(out); print('FOTO', round(time.time() - t0, 1))
