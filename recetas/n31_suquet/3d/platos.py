# dos propuestas del plato: platos.py a|b salida.png pct spp
from suq import *
import time
def plato(v, foto=True):
    """cazuela llena + cuchara con el rape abierto. Devuelve lo que se anima"""
    cazuela(); P = patata_mat(); F = pez_mat(); C = caldo_mat(); V = simple('perejil', '#3E9A1E', .45, .3, .3); A = simple('almendra', '#D9A25C', .5, .3, .1)
    ps = patatas(P); fs = peces(F); cal = Caldo(ps + fs, C, boil=.12); cal.anim(0); o1 = ojos(cal, 70)
    perejil_picado(230, V, cal.surf); perejil_picado(90, A, cal.surf, 9, s=(.12, .3))
    migas(cal, (A, V), [(-5.2, -3.2, 0), (.4, 1.0, 0), (6.4, -1.6, 0)]); adorno(cal, V, [(-.4, -4.0, .1, .4), (5.6, 2.6, .1, 2), (-6.0, 3.6, .1, 4), (4.9, -7.0, .1, 1), (-8.8, -1.0, .1, 3)])
    S, _ = cuchara(metal_mat(), L=9.5, w=2.9, l=4.0); e, ab = abierto(F, 21, w=2.4, h=1.85, L=5.2, zcal=-1.0); ab(1); e.parent = S
    p2 = rock(1.25, 31, P); p2.parent = S; p2.location = (.3, 3.0, .0)
    j = Caldo([], C, z=-.42, R=2.45, amp=.02); j.anim(0); j.o.parent = S; j.o.scale = (1, 1.36, 1)
    h = hoja(V, .8); h.parent = S; h.location = (-1.0, 1.2, 1.75) if v == 'a' else (.9, 1.0, 1.7); h.rotation_euler = (.3, -.3, 1)
    if v == 'a': S.location = (-1.0, -5.6, 9.9); S.scale = (1.25,) * 3; S.rotation_euler = (.2, .0, -.92); e.location = (0, -.1, 1.1); e.rotation_euler = (-.1, -.2, 2.15)
    else: S.location = (-1.6, -5.4, 9.4); S.rotation_euler = (.42, .0, -1.15); e.location = (0, -.1, 1.0); e.rotation_euler = (-.25, .15, 2.0)
    return dict(cal=cal, j=j, ps=ps, fs=fs, S=S, ab=ab, e=e, P=P, F=F, C=C, V=V, A=A)
if __name__ == '__main__':
    v, out, pct, spp = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
    reset(pct=pct, spp=spp); mundo(); fondo(); plato(v); luces()
    if v == 'a': camera((0, -47, 37), (0, 0, 6.8), 39, 8, None)
    else: camera((0, -52, 24), (0, 0, 7.4), 44, 8, None)
    t = time.time(); render(out); print('RENDER', round(time.time() - t, 1), 's')
