"""Secuencias de n03_leche_frita: python3 3d/secuencias.py [nombre…]  → build/clips/<nombre>/NNN.webp"""
import os, sys, time, math
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H); sys.dont_write_bytecode = True
from r import render
C = os.path.join(H, '..', 'build', 'clips')
io = lambda t: t*t*(3-2*t)
cl = lambda t: min(1, max(0, t))
L = lambda a, b, t: a+(b-a)*t
TAU = 6.28318
PL = dict(scene=1, comp=0, w=1080, h=1000, fov=23.2, ty=.45, tx=.02, az=-16, el=33)
PASO = dict(w=960, h=747)
def lift(u):   # la cuchara sube con el bocado; la crema tiembla
    e = io(cl(u)); return dict(PL, cuch=2, ox=round(L(.34, .62, e), 4), oy=round(L(.50, 1.10, e), 4), oz=round(L(.74, .60, e), 4), jig=round(.95*math.sin(TAU*5*u)*(1-.35*u), 3))
def reb(u):    # harina → huevo
    R = [(0, -.98, 1.05, 1), (.18, -.98, .36, 1), (.26, -.98, .36, 2), (.44, -.98, 1.05, 2), (.60, 1.02, 1.05, 2), (.74, 1.02, .30, 2), (.80, 1.02, .30, 3), (1, 1.02, 1.0, 3)]
    for a, b in zip(R, R[1:]):
        if u <= b[0]: k = io(cl((u-a[0])/(b[0]-a[0]))); break
    return dict(scene=5, tipo=a[3], px=round(L(a[1], b[1], k), 4), py=round(L(a[2], b[2], k), 4), sube=round(cl((u-.84)*6), 3), harin=1 if .16 < u else 0, huev=round(cl((u-.68)*8), 3), ang=round(u*4, 3), fov=27.6, ty=.42, el=38, az=-8, **PASO)
S = {
 'lift': (60, lambda i: lift(i/59)),
 'torre': (24, lambda i: dict(scene=1, comp=1, w=1080, h=1000, fov=22, ty=.42, el=27, az=round(L(-29, -17, i/23), 3))),
 'cerca': (45, lambda i: dict(PL, abre=1, fov=15.5, h=1080, tx=.0, ty=.40, tz=.35, el=28, az=round(L(-34, -14, i/44), 3), jig=round(1.3*math.sin(TAU*5*i/44), 3))),
 'azucar': (30, lambda i: dict(PL, azu=round(i/29, 3))),
 'fuente': (1, lambda i: dict(scene=4, tapa=1, fov=27, ty=.25, el=36, az=-14, **PASO)),
 'corta': (40, lambda i: dict(scene=4, corta=round(cl(i/38), 3), fov=27, ty=.35, el=42, az=-20, **PASO)),
 'sarten': (45, lambda i: dict(scene=6, azu=0, dorado=round(io(cl((i-4)/36)), 3), ang=round(i*.16, 3), fov=25.5, ty=.3, tx=.1, el=42, **PASO)),
 'reb': (45, lambda i: reb(i/44)),
 'infus': (36, lambda i: dict(scene=3, wet=1, maiz=round(1-io(cl((i-6)/26)), 3), nivel=.40, ang=round(i*.14, 3), fov=25, ty=.4, tx=-.1, el=44, **PASO)),
 'espesa': (50, lambda i: dict(scene=3, tapa=1, choro=1 if i < 22 else 0, leche=round(io(cl((i-14)/32)), 3), nivel=round(L(.34, .42, cl(i/22)), 4), ang=round(i*.22, 3), fov=25, ty=.5, tx=-.1, el=42, **PASO)),
 'vasito': (40, lambda i: dict(scene=7, maiz=round(1-io(cl((i-8)/30)), 3), ang=round(i*.30, 3), fov=23.5, ty=.86, tx=.0, el=36, az=-14, **PASO)),
 'mal': (24, lambda i: dict(scene=2, wet=round(io(i/23), 3), fov=22.5, ty=.2, el=36, az=-16, **PASO)),
}
if __name__ == '__main__':
    for n in (sys.argv[1:] or S):
        N, fn = S[n]; d = os.path.join(C, n); os.makedirs(d, exist_ok=True); t0 = time.time()
        for i in range(N):
            o = f'{d}/{i:03d}.webp'
            if not os.path.exists(o): render(o+'.tmp.webp', *[f'{k}={v}' for k, v in fn(i).items()]); os.rename(o+'.tmp.webp', o)
        print(n, N, round(time.time()-t0), 's', flush=True)
