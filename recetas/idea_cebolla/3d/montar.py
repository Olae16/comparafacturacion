"""build/r (RGBA, 6 o 4 fps) → build/clips/<escena>/NNNN.jpg (1080×1920, 30 fps): interpola el movimiento, pone fondos y compone los duelos.
uso: montar.py [escena …]"""
import cv2, numpy as np, os, sys, glob
from concurrent.futures import ProcessPoolExecutor
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); cv2.setNumThreads(1); W, H = 1080, 1920
h = lambda s: np.array([int(s[i:i + 2], 16) for i in (5, 3, 1)], np.float32)
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
def fondo(a, b, cy): q = np.clip(np.hypot((xx - 540) / 900, (yy - cy) / 1100), 0, 1)[..., None]; q = q * q * (3 - 2 * q); return h(a) * (1 - q) + h(b) * q
CON = ('#8A2F4B', '#4E1529'); SIN = ('#17687C', '#0A3743'); LAB = {'con': CON, 'sin': SIN}
CREMA = h('#FFF3DC')
linea = lambda y0, y1: y0 + (y1 - y0) * xx / W
def lado(d): return np.clip(d + .5, 0, 1)[..., None]
def duelo(a, b, y0=1088, y1=1056):
    d = yy - linea(y0, y1); k = lado(d); F = fondo(*LAB[a], 800) * (1 - k) + fondo(*LAB[b], 1330) * k; l = np.clip(4 - np.abs(d), 0, 1)[..., None]; return F * (1 - l) + CREMA * l
def dosmitades(): d = xx - (600 - 120 * yy / H); k = lado(d); F = fondo(*CON, 980) * (1 - k) + fondo(*SIN, 980) * k; l = np.clip(4 - np.abs(d), 0, 1)[..., None]; return F * (1 - l) + CREMA * l
CA = {}
def lee(c, i):
    if (c, i) not in CA:
        if len(CA) > 8: CA.pop(next(iter(CA)))
        im = cv2.imread(f'build/r/{c}/{i:03d}.png', -1).astype(np.float32); im = im if im.shape[1] == 1080 else cv2.resize(im, (1080, round(im.shape[0] * 1080 / im.shape[1] / 10) * 10), interpolation=cv2.INTER_CUBIC).clip(0, 255); im[..., :3] *= im[..., 3:] / 255; a = im[..., :3]; im[..., :3] = np.clip(a + .55 * (a - cv2.GaussianBlur(a, (0, 0), 5)) + .3 * (a - cv2.GaussianBlur(a, (0, 0), 1.4)), 0, im[..., 3:]); CA[c, i] = im
    return CA[c, i]
FL = {}
def cuadro(c, t):
    """fotograma del clip c en el segundo t (premultiplicado)"""
    n = len(glob.glob(f'build/r/{c}/*.png')); u = min(max(t * dict(heroe=6, mitad=2.5, comun=3).get(c.split('_')[0], 4), 0), n - 1); i = min(int(u), n - 2); f = u - i; A = lee(c, i)
    if f < 1e-3: return A
    B = lee(c, i + 1)
    if (c, i) not in FL:
        if len(FL) > 4: FL.pop(next(iter(FL)))
        g = lambda M: cv2.cvtColor(np.clip(M[..., :3] + (255 - M[..., 3:]) * .25, 0, 255).astype(np.uint8), cv2.COLOR_BGR2GRAY); d = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM); FL[c, i] = d.calc(g(A), g(B), None)
    F = FL[c, i]; y, x = np.mgrid[0:A.shape[0], 0:A.shape[1]].astype(np.float32); r = lambda M, k: cv2.remap(M, x + k * F[..., 0], y + k * F[..., 1], cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
    return r(A, -f) * (1 - f) + r(B, 1 - f) * f
def pluma(im, s=0, i=0, l=0):
    k = np.ones(im.shape[:2], np.float32); a, b = im.shape[:2]
    if s: k *= np.clip(np.arange(a) / s, 0, 1)[:, None]
    if i: k *= np.clip((a - 1 - np.arange(a)) / i, 0, 1)[:, None]
    if l: q = np.minimum(np.arange(b), b - 1 - np.arange(b)); k *= np.clip(q / l, 0, 1)[None]
    return im * (k * k * (3 - 2 * k))[..., None]
def pega(F, im, y, x=0, z=1.0, cy=300):
    if z != 1: M = np.float32([[z, 0, 540 * (1 - z)], [0, z, cy * (1 - z)]]); im = cv2.warpAffine(im, M, (im.shape[1], im.shape[0]), flags=cv2.INTER_LINEAR)
    s = F[y:y + im.shape[0], x:x + im.shape[1]]; im = im[:s.shape[0]]; s[:] = s * (1 - im[..., 3:] / 255) + im[..., :3]
def tarjeta(F, im, fon, x, y, w, hh, dy, R=44, B=7):
    """primer plano dentro de una tarjeta de esquinas redondas y filo crema"""
    c = fon[y:y + hh, x:x + w].copy() * 1.0; p = im[dy:dy + hh, (1080 - w) // 2:(1080 - w) // 2 + w]; c = c * (1 - p[..., 3:] / 255) + p[..., :3]
    m = np.zeros((hh * 2, w * 2), np.uint8); cv2.rectangle(m, (2 * R, 0), (2 * w - 2 * R, 2 * hh), 255, -1); cv2.rectangle(m, (0, 2 * R), (2 * w, 2 * hh - 2 * R), 255, -1); [cv2.circle(m, q, 2 * R, 255, -1) for q in ((2 * R, 2 * R), (2 * w - 2 * R - 1, 2 * R), (2 * R, 2 * hh - 2 * R - 1), (2 * w - 2 * R - 1, 2 * hh - 2 * R - 1))]
    d = cv2.distanceTransform(cv2.copyMakeBorder(m, 2, 2, 2, 2, cv2.BORDER_CONSTANT), cv2.DIST_L2, 5)[2:-2, 2:-2]; d = cv2.resize(d, (w, hh), interpolation=cv2.INTER_AREA) / 2
    a = np.clip(d, 0, 1)[..., None]; b = np.clip(B + .5 - d, 0, 1)[..., None]; c = c * (1 - b) + CREMA * b
    sh = np.zeros((H, W), np.float32); cv2.rectangle(sh, (x + 10, y + 20), (x + w - 10, y + hh + 10), .42, -1); sh = cv2.GaussianBlur(sh[::4, ::4], (0, 0), 6); F *= 1 - cv2.resize(sh, (W, H))[..., None]
    s = F[y:y + hh, x:x + w]; s[:] = s * (1 - a) + c * a
def amplia(im, z, cy): return cv2.warpAffine(im, np.float32([[z, 0, 540 * (1 - z)], [0, z, cy * (1 - z) + 20]]), (im.shape[1], im.shape[0]), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
BG = {}
def bg(n):
    if n not in BG: BG[n] = {'cs': lambda: duelo('con', 'sin'), 'sc': lambda: duelo('sin', 'con'), 'con': lambda: fondo(*CON, 980), 'sin': lambda: fondo(*SIN, 980), 'dos': dosmitades}[n]()
    return BG[n].copy()
P1, P2 = 530, 1064
B_ = lambda im: pluma(im, 0, 46, 40)
def g1(t): F = bg('cs'); z = 1 + .055 * (t / 1.45); pega(F, B_(cuadro('heroe_con', t)), P1, z=z); pega(F, B_(cuadro('heroe_sin', t)), P2, z=z); return F
def g2(t): F = bg('cs'); [tarjeta(F, cuadro('macro_' + b, .9 + t), bg(b), 40, y, 1000, 476, 70) for b, y in (('con', 580), ('sin', 1096))]; return F
def g3(t): F = bg('cs'); pega(F, B_(cuadro('mitad_con', t)), P1, z=1.04); pega(F, B_(cuadro('mitad_sin', t)), P2, z=1.04); return F
def ci(t): F = bg('sc'); pega(F, B_(cuadro('heroe_sin', 1.5 + t)), P1); pega(F, B_(cuadro('heroe_con', 1.5 + t)), P2); return F
def ma(b): return lambda t: (lambda F: (tarjeta(F, amplia(cuadro('macro_' + b, t), 1.16, 330), bg(b), 40, 620, 1000, 720, 0), F)[1])(bg(b))
def po(b): return lambda t: (lambda F: (pega(F, pluma(cuadro('porcion_' + b, t), 40, 60), 500), F)[1])(bg(b))
def co(t): F = bg('dos'); pega(F, pluma(cuadro('comun_x', t), 170, 40), 510); return F
ESC = dict(g1=(g1, 1.45), g2=(g2, 2.35), g3=(g3, 2.1), macro_con=(ma('con'), 4.7), macro_sin=(ma('sin'), 4.7), porcion_con=(po('con'), 5.45), porcion_sin=(po('sin'), 5.45), comun=(co, 4.6), cierre=(ci, 4.0))
def tramo(a):
    n, i0, i1 = a; f = ESC[n][0]
    for i in range(i0, i1): cv2.imwrite(f'build/clips/{n}/{i + 1:04d}.jpg', np.clip(f(i / 30), 0, 255).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 94])
if __name__ == '__main__':
    J = []
    for n in (sys.argv[1:] or ESC):
        if ':' in n: n, t = n.split(':'); cv2.imwrite(f'build/p/{n}.png', np.clip(ESC[n][0](float(t)), 0, 255)); continue
        os.makedirs(f'build/clips/{n}', exist_ok=True); N = int(ESC[n][1] * 30) + 1; J += [(n, i, min(N, i + 15)) for i in range(0, N, 15)]
    if J:
        with ProcessPoolExecutor(4) as ex: list(ex.map(tramo, J))
        print('clips', {n: len(os.listdir('build/clips/' + n)) for n in os.listdir('build/clips')})
