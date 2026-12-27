"""n30 tarta · fotogramas de Blender (build/seq) → secuencias de 30 fps a 1080×1920 (build/clips/<sec>/NNNN.jpg). Parte de n30_uvas/3d/montar.py.
Los movimientos lentos se interpolan con compensación; caídas y chorros van a su paso.   uso: montar.py [secuencia…]"""
import glob, os, re, shutil, subprocess, sys, json
from concurrent.futures import ThreadPoolExecutor
H = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); S, C = H + '/build/seq', H + '/build/clips'
INTERP = {'porcion', 'cortar', 'aterriza', 'cierre'}; UP = 'scale=1080:1920:flags=lanczos,unsharp=5:5:0.35:5:5:0'
TOP = {'cazo': (612, 690), 'base': (640, 700)}        # el chorro nace por debajo del rótulo: la franja de arriba se toma del primer fotograma
SRC = {'cortar': ('porcion', 10, 99), 'porcion': ('porcion', 0, 9)}
def one(n):
    src, a0, a1 = SRC.get(n, (n, 0, 99)); L = [(int(re.search(r'_(\d+)\.png', f)[1]) / 1000, f) for f in sorted(glob.glob(f'{S}/{src}_[0-9]*.png'))]; L = [(t - a0, f) for t, f in L if a0 <= t <= a1]
    if not L: return n, 0
    ts, fs = [t for t, _ in L], [f for _, f in L]; d, w = f'{C}/{n}', f'{C}/_{n}'
    for x in (d, w): shutil.rmtree(x, ignore_errors=True); os.makedirs(x)
    N = int(round(ts[-1] * 30)) + 1; out = [None] * N; runs = [[0]]
    for i in range(1, len(ts)):
        paso = ts[i] - ts[i - 1]; cambia = i >= 2 and runs[-1][-1] != runs[-1][0] and abs(paso - (ts[i - 1] - ts[i - 2])) > .02
        if paso > .3 or cambia: runs.append([i - 1] if paso <= .3 else [])
        runs[-1].append(i)
    for r, idx in enumerate(runs):
        a, b = ts[idx[0]], ts[idx[-1]]; k0, k1 = round(a * 30), round(b * 30)
        if n in INTERP and len(idx) > 2:
            q = f'{w}/r{r}'; os.makedirs(q); st = (b - a) / (len(idx) - 1)
            for j, i in enumerate(idx + [idx[-1]] * 2): os.symlink(fs[i], f'{q}/i{j:04d}.png')
            subprocess.run(['ffmpeg', '-y', '-v', 'error', '-framerate', f'{1 / st:.5f}', '-i', f'{q}/i%04d.png', '-vf', 'minterpolate=fps=30:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1:scd=none', '-frames:v', str(k1 - k0 + 1), f'{q}/o%04d.png'], check=True); o = sorted(glob.glob(q + '/o*.png'))
            for j in range(k0, k1 + 1): out[j] = o[min(j - k0, len(o) - 1)]
        else:
            for j in range(k0, k1 + 1): out[j] = fs[max(i for i in idx if ts[i] <= j / 30 + 2e-3)]
    for j in range(N): out[j] = out[j] or out[j - 1]
    for j, f in enumerate(out): os.symlink(f, f'{w}/{j + 1:04d}.png')
    vf = ['-vf', UP]
    if n in TOP: y0, y1 = TOP[n]; vf = ['-loop', '1', '-i', fs[-1 if n == 'base' else 0], '-filter_complex', f"[0:v]{UP},format=gbrp[a];[1:v]{UP},format=gbrap,geq=r='r(X,Y)':g='g(X,Y)':b='b(X,Y)':a='255*clip(({y1}-Y)/{y1 - y0},0,1)'[b];[a][b]overlay=shortest=1:format=gbrp"]
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-framerate', '30', '-i', f'{w}/%04d.png', *vf, '-q:v', '2', f'{d}/%04d.jpg'], check=True); shutil.rmtree(w); return n, N
names = sys.argv[1:] or ['porcion', 'cortar', 'aterriza', 'cierre', 'truco', 'base', 'aplastar', 'cazo', 'cuajada', 'hervir', 'molde_v', 'nevera', 'lluvia']
with ThreadPoolExecutor(3) as ex: print(dict(ex.map(one, names)))
if os.path.exists(S + '/lista_00000.png'): subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', S + '/lista_00000.png', C + '/lista.png'], check=True)
seq = {d: len(glob.glob(f'{C}/{d}/*.jpg')) for d in sorted(os.listdir(C)) if os.path.isdir(f'{C}/{d}') and not d.startswith('_')}
p = H + '/custom.js'; t = open(p).read(); t = re.sub(r'/\*SEQ\*/.*?/\*SEQ\*/', lambda m: '/*SEQ*/' + json.dumps(seq) + '/*SEQ*/', t, flags=re.S); open(p, 'w').write(t)
