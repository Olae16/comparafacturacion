"""Secuencias de n04_flan_huevo: python3 3d/secuencias.py [nombre…]  → build/clips/<nombre>/NNN.webp"""
import os, sys, time, math
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H); sys.dont_write_bytecode = True
from r import render
C = os.path.join(H, '..', 'build', 'clips')
io = lambda t: t*t*(3-2*t)
cl = lambda t: min(1, max(0, t))
L = lambda a, b, t: a+(b-a)*t
R = lambda x: round(x, 4)
TAU = 6.28318
PL = dict(scene=1, w=1080, h=1000, fov=23.2, ty=.45, tx=.02, az=-16, el=31, boc=1)
PASO = dict(w=960, h=747)
def lift(u):   # la cuchara sube; el flan tiembla y el caramelo sigue bajando
    e = io(cl(u)); return dict(PL, cuch=1, ox=R(L(.50, .68, e)), oy=R(L(1.02, 1.34, e)), oz=R(L(.92, .82, e)), jig=R(1.0*math.sin(TAU*5*u)*(1-.45*u)), goteo=R(L(.70, 1, cl(u*1.1))), charco=R(L(.72, 1, cl(u*1.1))))
def alza(u):   # la flanera sube, el flan tiembla y el caramelo cae hasta hacer charco
    a = 1.7*io(cl(u/.42)); v = cl((u-.22)/.78); return dict(scene=1, alza=R(a) if a < 1.65 else 0, goteo=R(.12+.88*(1-(1-v)**2)), charco=R(.25+.75*v), jig=R(1.25*math.sin(TAU*4.2*v)*(1-v)**1.2), fov=24, ty=.62, el=28, az=-14, **PASO)
S = {
 'lift': (119, lambda i: lift(i/118)),
 'torre': (24, lambda i: dict(scene=1, cuna=1, w=1080, h=1000, fov=22, ty=.42, el=25, az=R(L(-16, -3, i/23)), goteo=R(L(.86, 1, i/23)), jig=R(.5*math.sin(TAU*2*i/24)))),
 'cerca': (45, lambda i: dict(PL, fov=14.5, h=1080, tx=.12, ty=.52, tz=.3, el=27, az=R(L(-22, -4, i/44)), jig=R(1.15*math.sin(TAU*4*i/44)), goteo=R(L(.78, 1, i/44)))),
 'mal': (24, lambda i: dict(scene=1, cuna=1, poros=1, fov=22.2, ty=.36, el=27, az=R(L(-12, 0, i/23)), **PASO)),
 'cazo': (40, lambda i: dict(scene=3, azuc=R(.95*(1-io(cl((i-2)/26)))), tost=R(L(.12, 1, io(cl((i-6)/32)))), ang=R(i*.16), fov=25, ty=.35, tx=.1, el=42, **PASO)),
 'molde': (24, lambda i: dict(scene=4, chorro=1, nivel=R(L(.06, .13, i/23)), ang=R(i*.35), fov=20, ty=.52, el=44, **PASO)),
 'huevos': (30, lambda i: dict(scene=5, nivel=.36, azuc=R(L(.05, .97, i/29)), ang=R(i*.5), fov=24.5, ty=.42, el=44, **PASO)),
 'mez': (45, lambda i: dict(scene=5, nivel=R(L(.40, .56, cl(i/30))), mez=R(L(.10, 1, io(cl(i/42)))), chorro=1 if i < 30 else 0, ang=R(i*.17), fov=24.5, ty=.45, el=43, **PASO)),
 'bano': (40, lambda i: dict(scene=6, chorro=1, agua=R(L(.10, 1, i/39)), ang=R(i*.35), fov=27, ty=.42, el=38, az=-14, **PASO)),
 'hierve': (36, lambda i: dict(scene=6, agua=1, hierve=1, ang=R(i*.16), fov=28.5, ty=.36, el=33, az=-14, **PASO)),
 'calma': (36, lambda i: dict(scene=6, agua=1, ang=R(i*.14), fov=28.5, ty=.36, el=33, az=-14, **PASO)),
 'frio': (1, lambda i: dict(scene=4, nivel=.80, fov=21, ty=.45, el=30, **PASO)),
 'cuchi': (47, lambda i: dict(scene=4, nivel=.80, cuchi=1, ang=R(L(-1.9, 1.5, i/46)), fov=25, ty=.95, el=36, **PASO)),
 'alza': (107, lambda i: alza(i/106)),
}
if __name__ == '__main__':
    for n in (sys.argv[1:] or S):
        N, fn = S[n]; d = os.path.join(C, n); os.makedirs(d, exist_ok=True); t0 = time.time()
        for i in range(N):
            o = f'{d}/{i:03d}.webp'
            if not os.path.exists(o): render(o+'.tmp.webp', *[f'{k}={v}' for k, v in fn(i).items()]); os.rename(o+'.tmp.webp', o)
        print(n, N, round(time.time()-t0), 's', flush=True)
