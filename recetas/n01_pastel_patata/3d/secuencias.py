"""Secuencias de n01: python3 3d/secuencias.py [nombre…]  → build/clips/<nombre>/NNN.webp"""
import os, sys, time, math
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H); sys.dont_write_bytecode = True
from r import render
C = os.path.join(H, '..', 'build', 'clips')
io = lambda t: t*t*(3-2*t)
L = lambda a, b, t: a+(b-a)*t
HOOK = dict(scene=1, w=1240, h=1000, fov=34.2, ty=.85, tx=.30)
PASO = dict(w=1080, h=760)
FTE = dict(scene=1, fov=29.7, ty=.42, tx=0, w=1240, h=760)
SOF = dict(scene=3, fov=24, ty=.35, tx=.1, **PASO)
def lift(u): return dict(HOOK, hole=1, slice=1, strings=1, spat=1, ox=.16, oy=round(L(.90, 1.34, u), 4), oz=.40)
def sofrito(t):   # t en segundos de escena
    k = io(min(1, max(0, (t-2.9)/.6))); c = io(min(1, max(0, (t-3.9)/2.3)))
    return dict(SOF, verd=1-k if k < 1 else 0, crudo=1-c, ang=round(.4+t*1.5, 3))
S = {
 'fuente': (2, lambda i: dict(lift([0, 1][i]), fantasma=1, strings=0, spat=0)),
 'fuente_llena': (1, lambda i: dict(HOOK, stage=5)),
 'porcion': (48, lambda i: dict(lift(i/47), fuente=0, suelo=0)),
 'corte': (30, lambda i: dict(HOOK, stage=5, corte=round(max(.01, i/29), 3))),
 'plato': (40, lambda i: dict(scene=2, hojas=1, w=1080, h=1000, ty=.35, az=round(L(-40, -20, i/39), 3), fov=round(L(20.5, 19, i/39), 3))),
 'macro': (1, lambda i: dict(scene=2, w=1300, h=1560, ty=.26, tx=.0, tz=.1, az=-30, el=24, fov=11.5)),
 'mal': (45, lambda i: dict(scene=2, fov=23, ty=.25, slump=round(io(i/44), 3), wet=round(io(i/44)*1.0, 3), **PASO)),
 'capas': (4, lambda i: dict(FTE, stage=i)),
 'horno': (5, lambda i: dict(FTE, stage=4 if i == 0 else 5, dorado=[0, 0, .4, .75, 1][i])),
 'reposo': (1, lambda i: dict(FTE, stage=5, az=22, el=31, fov=28.6)),
 'patatas': (1, lambda i: dict(scene=4, potato=1, fov=24, ty=.5, **PASO)),
 'pure': (48, lambda i: dict(scene=4, spat=1, butter=round(max(0, 1-io(i/40) if i < 40 else 0)+.0, 3), ang=round(i/12*1.3, 3), fov=24, ty=.5, **PASO)),
 'sofrito': (87, lambda i: sofrito(i/12)),
 'reducir': (67, lambda i: dict(SOF, liq=round(1-io(min(1, max(0, (i/12-.7)/4.0))), 3), ang=round(2+i/12*1.3, 3))),
}
if __name__ == '__main__':
    for n in (sys.argv[1:] or S):
        N, fn = S[n]; d = os.path.join(C, n); os.makedirs(d, exist_ok=True); t0 = time.time()
        for i in range(N):
            o = f'{d}/{i:03d}.webp'
            if not os.path.exists(o): render(o+'.tmp.webp', *[f'{k}={v}' for k, v in fn(i).items()]); os.rename(o+'.tmp.webp', o)
        print(n, N, round(time.time()-t0), 's', flush=True)
