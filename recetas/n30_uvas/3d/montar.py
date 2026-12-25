"""n30 · de los fotogramas de Blender (build/seq) a secuencias de 30 fps y 1080×1920 (build/clips/<escena>/NNNN.jpg).
Las escenas lentas (manos, giros de cámara, clip) se interpolan con compensación de movimiento; las de caída y hervor van a su paso.
Al final escribe en custom.js cuántos fotogramas tiene cada una.   uso: montar.py [escena…]"""
import glob, os, re, shutil, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
H = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); S = H + '/build/seq'; C = H + '/build/clips'
INTERP = {'manos', 'heroe', 'tirar', 'nevera', 'servir', 'ninos'}
UP = 'scale=1080:1920:flags=lanczos,unsharp=5:5:0.35:5:5:0'
# nada pasa por detrás de los títulos: en estas escenas la franja de arriba (fondo quieto) se toma del último fotograma, con un fundido de y0 a y1
TOP = {'escaldar': (525, 575), 'hielo': (530, 640)}
def one(n):
    fs = sorted(glob.glob(f'{S}/{n}_*.png')); ts = [int(re.search(r'_(\d+)\.png', f)[1]) / 1000 for f in fs]
    if not fs: return n, 0
    d = f'{C}/{n}'; shutil.rmtree(d, ignore_errors=True); os.makedirs(d); w = f'{C}/_{n}'; shutil.rmtree(w, ignore_errors=True); os.makedirs(w)
    N = int(round(ts[-1] * 30)) + 1; src = [None] * N
    # tramos con paso uniforme; entre tramos se mantiene el último fotograma
    runs = [[0]]
    for i in range(1, len(ts)):
        if ts[i] - ts[i - 1] > .3: runs.append([])
        runs[-1].append(i)
    for r, idx in enumerate(runs):
        a, b = ts[idx[0]], ts[idx[-1]]; k0, k1 = round(a * 30), round(b * 30)
        if n in INTERP and len(idx) > 2:
            q = f'{w}/r{r}'; os.makedirs(q); step = (b - a) / (len(idx) - 1)
            for j, i in enumerate(idx + [idx[-1]] * 2): os.symlink(fs[i], f'{q}/i{j:04d}.png')
            subprocess.run(['ffmpeg', '-y', '-v', 'error', '-framerate', f'{1 / step:.5f}', '-i', f'{q}/i%04d.png', '-vf', f'minterpolate=fps=30:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1:scd=none', '-frames:v', str(k1 - k0 + 1), f'{q}/o%04d.png'], check=True)
            outs = sorted(glob.glob(q + '/o*.png'))
            for j in range(k0, k1 + 1): src[j] = outs[min(j - k0, len(outs) - 1)]
        else:
            for j in range(k0, k1 + 1): src[j] = fs[max(i for i in idx if ts[i] <= j / 30 + 1e-3)]
    for j in range(N): src[j] = src[j] or src[j - 1]
    for j, f in enumerate(src): os.symlink(f, f'{w}/{j + 1:04d}.png')
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-framerate', '30', '-i', f'{w}/%04d.png', *(['-loop', '1', '-i', fs[-1], '-filter_complex', f"[0:v]{UP},format=gbrp[a];[1:v]{UP},format=gbrap,geq=r='r(X,Y)':g='g(X,Y)':b='b(X,Y)':a='255*clip(({TOP[n][1]}-Y)/{TOP[n][1] - TOP[n][0]},0,1)'[b];[a][b]overlay=shortest=1:format=gbrp"] if n in TOP else ['-vf', UP]), '-q:v', '2', f'{d}/%04d.jpg'], check=True); shutil.rmtree(w); return n, N
names = sys.argv[1:] or sorted({os.path.basename(f).split('_')[0] for f in glob.glob(S + '/*.png')})
with ThreadPoolExecutor(2) as ex: res = dict(ex.map(one, names))
import json
seq = {d: {'n': len(glob.glob(f'{C}/{d}/*.jpg')), 'fps': 30} for d in sorted(os.listdir(C)) if not d.startswith('_')}
p = H + '/custom.js'; t = open(p).read(); t = re.sub(r'/\*SEQ\*/.*?/\*SEQ\*/', lambda m: '/*SEQ*/' + json.dumps(seq) + '/*SEQ*/', t, flags=re.S); open(p, 'w').write(t); print(res)
