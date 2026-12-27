"""Secuencias de plato_migas: python3 3d/secuencias.py [nombre…] → build/clips/<nombre>/NNN.webp. La física corre en tiempo real; n = fotogramas."""
import os, sys, time
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H); sys.dont_write_bytecode = True
from r import render
C = os.path.join(H, '..', 'build', 'clips'); P = dict(w=768, h=598, aa=3)
HE = dict(esc=1, w=1080, h=1000, ty=.66, fov=24.0, el=35)
S = {
 'heroe': dict(HE, skip=.6, dur=2.1, n=45),
 'mal': dict(P, esc=3, skip=.0, dur=3.0, n=40, ty=.4, fov=25.0, el=36),
 'detalle': dict(esc=1, aa=3, w=840, h=840, skip=1.0, dur=4.0, n=60, ty=.80, tx=.05, tz=.45, fov=15.5, el=28, az=-18.0, az1=-5.0),
 'pan': dict(P, esc=4, skip=.4, dur=4.0, n=54, ty=.55, tx=.2, fov=30.0, el=34),
 'agua': dict(P, esc=5, skip=.5, dur=5.0, tt=6.2, n=54, ty=.55, fov=26.0, el=36),
 'agua2': dict(P, esc=5, skip=4.6, dur=6.6, tt=6.2, n=26, ty=.55, tz=.3, fov=13.5, el=32, az=-24.0, az1=-14.0),
 'reposo': dict(P, esc=8, pano=1, skip=0, dur=.9, n=20, ty=.35, fov=28.0, el=32),
 'carne': dict(P, esc=6, skip=.0, dur=5.9, tt=9.8, n=48, ty=.2, fov=25.0, el=42),
 'carne2': dict(P, esc=6, skip=5.9, dur=9.9, tt=9.8, n=40, ty=.12, tz=.35, fov=13.5, el=36, az=-24.0, az1=-10.0),
 'remover': dict(P, esc=9, skip=.0, dur=5.5, tt=8.7, n=66, ty=.4, fov=25.0, el=38),
 'remover2': dict(P, esc=9, skip=5.6, dur=8.8, tt=8.7, n=39, ty=.45, tz=.35, fov=14.5, el=32, az=-20.0, az1=-8.0),
 'pimenton': dict(P, esc=7, skip=.0, dur=5.9, n=71, ty=.5, fov=26.0, el=36),
 'cierre': dict(HE, cae=1, skip=.1, dur=4.7, n=56, w=900, h=834),
}
if __name__ == '__main__':
    for n in (sys.argv[1:] or S):
        d = os.path.join(C, n)
        if os.path.isdir(d) and len([x for x in os.listdir(d) if x.endswith('.webp')]) == S[n]['n']: continue   # ya hecha
        os.makedirs(d, exist_ok=True); t0 = time.time()
        print(n, render(d, **S[n]), round(time.time()-t0), 's', flush=True)
