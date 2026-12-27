# texturas del corte: láminas de patata, huevo cuajado y, solo en «con», tiras de cebolla pochada. 2R x H cm
import numpy as np, cv2, sys, os
from scipy.ndimage import gaussian_filter as G
W, HH, PX = 4096, 900, 186
rgb = lambda h: np.array([int(h[i:i+2], 16) for i in (1, 3, 5)], float)
def ruido(rng, s, w=W, h=HH):
    a = G(rng.standard_normal((h // 4, w // 4)), s / 4); a = cv2.resize(a, (w, h), interpolation=cv2.INTER_CUBIC); return (a - a.mean()) / a.std()
def forma(img_h, mask_fn, x0, y0, x1, y1):
    m = np.zeros((y1 - y0, x1 - x0), np.uint8); mask_fn(m, x0, y0); return m
def hacer(cebolla, seed, out):
    r = np.random.default_rng(seed); n1, n2, n3 = ruido(r, 90), ruido(r, 22), ruido(r, 6)
    egg = rgb('#F9BC34') + n1[..., None] * np.array([5, 9, 7]) + n2[..., None] * np.array([4, 7, 6]); C = egg.copy(); H = .30 + .07 * n2 + .03 * n3; Rg = np.full((HH, W), .16)
    campo = ruido(r, 260)
    def pon(pts, col, alto, borde, rug, vet=0, trans=0):
        nonlocal C, H, Rg
        pts = np.asarray(pts); x0, y0 = np.maximum(pts.min(0).astype(int) - 14, 0); x1, y1 = pts.max(0).astype(int) + 14; x1 = min(x1, W); y1 = min(y1, HH)
        if x1 <= x0 + 2 or y1 <= y0 + 2: return
        m = np.zeros((y1 - y0, x1 - x0), np.uint8); cv2.fillPoly(m, [np.round((pts - [x0, y0]) * 16).astype(np.int32)], 255, cv2.LINE_AA, 4); m = cv2.GaussianBlur(m, (0, 0), 1.3).astype(float) / 255
        d = cv2.distanceTransform((m > .5).astype(np.uint8), cv2.DIST_L2, 5); q = np.clip(d / borde, 0, 1); dom = np.sqrt(1 - (1 - q) ** 2)
        sl = np.s_[y0:y1, x0:x1]; c = col + (n2[sl][..., None] * np.array([3, 4, 6]) + n3[sl][..., None] * np.array([2, 3, 4])) * (1 + vet)
        c = c * (.80 + .20 * q[..., None]) + (1 - q[..., None]) * .2 * rgb('#D98A18')
        sh = cv2.GaussianBlur(m, (0, 0), 7)[..., None]; C[sl] *= 1 - .22 * sh * (1 - m[..., None])
        k = (m * (1 - trans))[..., None]; C[sl] = C[sl] * (1 - k) + c * k; H[sl] = H[sl] * (1 - m) + (alto + .30 * dom + .03 * n3[sl]) * m; Rg[sl] = Rg[sl] * (1 - m) + rug * m
    piezas = []
    filas = 6
    for f in range(filas):
        x = -r.uniform(0, 300)
        while x < W + 200:
            L = r.uniform(330, 880) * (1 if r.random() > .2 else .55); t = r.uniform(86, 158); y = (f + .5) * HH / filas + r.normal(0, 18)
            piezas.append((x + L / 2, y, L, t)); x += L + r.uniform(8, 60) + (r.uniform(10, 50) if cebolla else 0)
    r.shuffle(piezas)
    paleta = ['#FBEBB2', '#F9E39E', '#FDF1C6', '#F6DB8C', '#FCEDBA']
    tiras = []
    if cebolla:
        for f in range(6):
            x = -r.uniform(0, 250)
            while x < W:
                L = r.uniform(420, 860); tiras.append((x, (f + .35) * HH / 6 + r.normal(0, 20), L)); x += L * r.uniform(.8, 1.35)
    orden = [('p', p) for p in piezas] + [('c', c) for c in tiras]; cort = int(len(piezas) * .5)
    # la mitad de la patata, la cebolla y el resto de la patata, que la abraza
    sec = orden[:cort] + orden[len(piezas):] + orden[cort:len(piezas)] if cebolla else orden
    if cebolla: r.shuffle(tiras); sec = [('p', p) for p in piezas[:int(len(piezas) * .82)]] + [('c', c) for c in tiras[:int(len(tiras) * .55)]] + [('p', p) for p in piezas[int(len(piezas) * .82):]] + [('c', c) for c in tiras[int(len(tiras) * .55):]]
    for ty, p in sec:
        if ty == 'p':
            cx, cy, L, t = p; a = .22 * campo[int(np.clip(cy, 0, HH - 1)), int(np.clip(cx, 0, W - 1))] + r.normal(0, .07); u = np.linspace(0, 2 * np.pi, 70, endpoint=False)
            ex = r.uniform(.45, .95); X = np.sign(np.cos(u)) * np.abs(np.cos(u)) ** r.uniform(.6, 1) * L / 2; Y = np.sign(np.sin(u)) * np.abs(np.sin(u)) ** ex * t / 2
            cur = r.normal(0, 16); Y = Y * (1 + .28 * r.uniform(-1, 1) * X / (L / 2)) + cur * (X / (L / 2)) ** 2 + 3.2 * np.sin(u * 3 + r.uniform(0, 6)) + 2.2 * np.sin(u * 7 + r.uniform(0, 6))
            P = np.stack([cx + X * np.cos(a) - Y * np.sin(a), cy + X * np.sin(a) + Y * np.cos(a)], 1); pon(P, rgb(paleta[r.integers(5)]), .42 + r.uniform(-.08, .2), 20, .33)
        else:
            x, y, L = p; N = 40; s = np.linspace(0, 1, N); ph = r.uniform(0, 6); am = r.uniform(18, 46); w = r.uniform(24, 40)
            cxs = x + s * L; cys = y + am * np.sin(ph + s * r.uniform(4, 8)) + 10 * np.sin(ph * 2 + s * 13); dx, dy = np.gradient(cxs), np.gradient(cys); ln = np.hypot(dx, dy); nx, ny = -dy / ln, dx / ln
            ww = w * (.65 + .35 * np.sin(ph + s * 5)) * np.minimum(1, np.minimum(s, 1 - s) * 9 + .35); P = np.concatenate([np.stack([cxs + nx * ww, cys + ny * ww], 1), np.stack([cxs - nx * ww, cys - ny * ww], 1)[::-1]])
            pon(P, rgb(['#B4661A', '#C57A22', '#A45A14', '#CF8A2C'][r.integers(4)]), .62, 13, .13, .8, .06)
            m2 = ww * .28; P = np.concatenate([np.stack([cxs + nx * (m2 - ww * .25), cys + ny * (m2 - ww * .25)], 1), np.stack([cxs - nx * (m2 + ww * .25), cys - ny * (m2 + ww * .25)], 1)[::-1]])[2:-2]; pon(P, rgb('#F6C66E'), .72, 6, .12, .5, .45)
    # costra arriba y abajo
    v = np.linspace(0, 1, HH)[:, None] + .006 * n2; b = np.minimum(v, 1 - v); k = np.clip(1 - b / .030, 0, 1) ** .7
    C = C * (1 - k[..., None]) + rgb('#B9691C') * k[..., None]; k2 = np.clip(1 - np.abs(b - .045) / .03, 0, 1) * .5; C = C * (1 - k2[..., None]) + rgb('#EDA531') * k2[..., None]
    cv2.imwrite(out + '_c.png', np.clip(C, 0, 255)[..., ::-1].astype(np.uint8)); cv2.imwrite(out + '_h.png', (np.clip(H, 0, 1.2) / 1.2 * 65535).astype(np.uint16)); cv2.imwrite(out + '_r.png', (np.clip(Rg, 0, 1) * 255).astype(np.uint8))
os.makedirs('build/tex', exist_ok=True)
for c in (0, 1):
    for s in (1, 2): hacer(c, 10 * s + 3, f'build/tex/{"con" if c else "sin"}{s}')
