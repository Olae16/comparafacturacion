"""Secuencias de n01_espinacas_crema: python3 3d/secuencias.py [nombre…]  → build/clips/<nombre>/NNN.webp"""
import os, sys, time, math
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H); sys.dont_write_bytecode = True
from r import render
C = os.path.join(H, '..', 'build', 'clips')
io = lambda t: t*t*(3-2*t)
cl = lambda t: min(1, max(0, t))
L = lambda a, b, t: a+(b-a)*t
CAZ = dict(scene=1, w=1080, h=1000, fov=24.6, ty=.68, tx=.05, az=-14, el=38)
PASO = dict(w=800, h=622)
TAU = 6.28318
def rompe(u):   # la cuchara baja, entra en la costra y abre el hueco
    b = io(cl(u/.42)); g = io(cl((u-.36)/.64))
    return dict(CAZ, stage=3, cuch=1, carga=round(g, 3), hole=round(g, 3), ox=round(L(.34, .14, b), 3), oy=round(L(1.30, .56, b)+.06*g, 4), oz=.38)
def lift(u): return dict(CAZ, stage=3, cuch=1, carga=1, hole=1, strings=round(cl(u*5), 3), ox=.14, oy=round(L(.62, 1.28, io(cl(.04+.96*u)) if u > 0 else 0), 4), oz=.38)
S = {
 'lift': (48, lambda i: lift(i/47)),
 'plato': (18, lambda i: dict(scene=2, w=900, h=750, fov=17.5, ty=.22, el=32, az=round(L(-30, -20, i/17), 3))),
 'hueco': (18, lambda i: dict(scene=1, stage=3, hole=1, w=900, h=833, fov=15.2, tx=.12, tz=.24, ty=.46, el=36, az=round(L(-28, -18, i/17), 3))),
 'mal': (20, lambda i: dict(scene=2, wet=round(.02+.98*io(i/19), 3), fov=22, ty=.2, el=36, **PASO)),
 'capas': (3, lambda i: dict(CAZ, stage=[1, 2, 3][i], fov=23.6, ty=.42, w=1080, h=800)),
 'horno': (3, lambda i: dict(CAZ, stage=3, dorado=[0, .35, .7][i], fov=23.6, ty=.42, w=1080, h=800)),
 'rompe': (16, lambda i: rompe(i/15)),
 'sarten': (28, lambda i: dict(scene=3, encoge=round(io(i/27), 3), ang=round(i/27*1.5, 3), fov=23.5, ty=.45, tx=.1, **PASO)),
 'colador': (24, lambda i: dict(scene=5, ang=round(i/24*2/1.1, 4), gota=.8, aprieta=round(.5-.5*math.cos(TAU*i/24), 3), w=800, h=711, fov=26, ty=1.0, el=26)),
 'leche': (30, lambda i: dict(scene=4, leche=round(cl(.15+i/23), 3), fase=1 if i < 25 else 0, nivel=round(L(.16, .40, cl(i/25)), 4), ang=round(i*.25, 3), fov=25, ty=.5, el=42, **PASO)),
 'roux': (30, lambda i: dict(scene=4, mante=round(1-io(cl(i/23)), 3), harina=round(1-io(cl((i-3)/23)), 3), nivel=.15, ang=round(i*.25, 3), fov=25, ty=.4, el=46, **PASO)),
}
if __name__ == '__main__':
    for n in (sys.argv[1:] or S):
        N, fn = S[n]; d = os.path.join(C, n); os.makedirs(d, exist_ok=True); t0 = time.time()
        for i in range(N):
            o = f'{d}/{i:03d}.webp'
            if not os.path.exists(o): render(o+'.tmp.webp', *[f'{k}={v}' for k, v in fn(i).items()]); os.rename(o+'.tmp.webp', o)
        print(n, N, round(time.time()-t0), 's', flush=True)
