""" de los fotogramas de Blender (build/seq) a secuencias de 30 fps y 1080×1920 (build/clips/<escena>/NNNN.jpg), con interpolación
por flujo óptico entre fotogramas. Al final escribe en custom.js cuántos tiene cada una.   uso: montar.py [escena…]"""
import glob, json, os, re, shutil, sys
from concurrent.futures import ProcessPoolExecutor
import cv2, numpy as np
H = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); S = H + '/build/seq'; C = H + '/build/clips'
TAM = {}
def inter(a, b, k, fl):
    F, B = fl; h, w = a.shape[:2]; X, Y = np.meshgrid(np.arange(w, dtype='f4'), np.arange(h, dtype='f4'))
    A2 = cv2.remap(a, X - F[..., 0] * k, Y - F[..., 1] * k, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE); B2 = cv2.remap(b, X - B[..., 0] * (1 - k), Y - B[..., 1] * (1 - k), cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
    # donde los dos fotogramas no casan (algo que cae deprisa) no se mezcla: se toma el más cercano, sin fantasmas
    d = cv2.GaussianBlur(np.abs(A2.astype('f4') - B2.astype('f4')).max(2), (0, 0), 5); w = np.clip((d - 14) / 16, 0, 1)[..., None]; near = a if k < .5 else b
    return ((A2 * (1. - k) + B2 * float(k)) * (1 - w) + near * w + .5).astype('u1')
ENT = ('manos', 'heroe', 'cierre', 'bordes'); BASE = lambda n: glob.glob(f"{H}/build/base/{'relleno' if n == 'aplanar' else n}_*.png")[0]
def leer(f, n):
    """en las escenas de cocina solo se calcula la franja de la cazuela: fuera va el fondo liso de un fotograma entero, con un fundido"""
    im = cv2.imread(f)
    if n in ENT: return im
    h, w = im.shape[:2]; b = cv2.resize(cv2.imread(BASE(n)), (w, h), interpolation=cv2.INTER_AREA); y = np.arange(h) / h; a, z = 1 - .69, .80
    k = np.clip(np.minimum((y - a - .004) / .03, (z - .004 - y) / .03), 0, 1)[:, None, None]; return (im * k + b * (1 - k) + .5).astype('u1')
def one(n):
    cv2.setNumThreads(1); fs = sorted(glob.glob(f'{S}/{n}_*.png')); ts = [int(re.search(r'_(\d+)\.png', f)[1]) / 1000 for f in fs]; d = f'{C}/{n}'; shutil.rmtree(d, ignore_errors=True); os.makedirs(d)
    dis = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM); N = int(round(ts[-1] * 30)) + 1; i = 0; im = [leer(fs[0], n), leer(fs[min(1, len(fs) - 1)], n)]; fl = None
    for j in range(N):
        t = j / 30
        while i + 1 < len(fs) - 1 and ts[i + 1] <= t + 1e-3: i += 1; im = [im[1], leer(fs[i + 1], n)]; fl = None
        if i + 1 >= len(fs) or t >= ts[-1] - 1e-3: o = im[1]
        else:
            k = min(1, max(0, (t - ts[i]) / (ts[i + 1] - ts[i])))
            if k < .02: o = im[0]
            elif k > .98: o = im[1]
            else:
                if fl is None: g = [cv2.cvtColor(x, cv2.COLOR_BGR2GRAY) for x in im]; fl = (dis.calc(g[0], g[1], None), dis.calc(g[1], g[0], None))
                o = inter(im[0], im[1], k, fl)
        o = cv2.resize(o, TAM.get(n, (1080, 1920)), interpolation=cv2.INTER_LANCZOS4); o = cv2.addWeighted(o, 1.35, cv2.GaussianBlur(o, (0, 0), 1.6), -.35, 0); cv2.imwrite(f'{d}/{j + 1:04d}.jpg', o, [cv2.IMWRITE_JPEG_QUALITY, 93])
    if n not in ENT: os.makedirs(H + '/build/limpio', exist_ok=True); b = cv2.resize(cv2.imread(BASE(n)), (1080, 1920), interpolation=cv2.INTER_LANCZOS4); cv2.imwrite(f'{H}/build/limpio/{n}.jpg', b, [cv2.IMWRITE_JPEG_QUALITY, 95])
    return n, N
if __name__ == '__main__':
    names = sys.argv[1:] or sorted({os.path.basename(f).rsplit('_', 1)[0] for f in glob.glob(S + '/*.png')})
    with ProcessPoolExecutor(4) as ex: print(dict(ex.map(one, names)))
    seq = {d: len(glob.glob(f'{C}/{d}/*.jpg')) for d in sorted(os.listdir(C))}; p = H + '/custom.js'; t = open(p).read(); open(p, 'w').write(re.sub(r'/\*SEQ\*/.*?/\*SEQ\*/', lambda m: '/*SEQ*/' + json.dumps(seq) + '/*SEQ*/', t, flags=re.S))
