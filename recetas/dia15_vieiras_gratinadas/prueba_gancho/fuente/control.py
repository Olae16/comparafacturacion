#!/usr/bin/env python3
"""Control de calidad de la prueba de gancho. uso: python3 control.py <carpeta_salida_qc>
- fotogramas 0, 1, 2 s y uno cada 5 s de cada variante (hoja de contacto)
- bordes cada 0,5 s: banda de 24 px por cada lado; se mide la proporción de píxeles «de contenido»
  (no fondo azul ni lucecitas) y se compara con el reel del feed
- comparación lado a lado 0–3 s: feed, A, B
"""
import os, sys, subprocess, json
import numpy as np
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); D = os.path.dirname(HERE)
OUT = os.path.abspath(sys.argv[1]); os.makedirs(OUT, exist_ok=True)
V = {'feed': os.path.join(D, '..', 'dia15_vieiras_gratinadas.mp4'),
     'A': os.path.join(D, 'vieiras_A_sensorial.mp4'), 'B': os.path.join(D, 'vieiras_B_error.mp4')}


def dur(p): return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p]))


def frame(p, t):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-ss', f'{t:.3f}', '-i', p, '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'],
                         capture_output=True).stdout
    return np.frombuffer(raw, np.uint8).reshape(1920, 1080, 3)


def content(band):
    # fondo: azul petróleo oscuro (b>r) y poco brillo; las lucecitas son puntos pequeños -> se miden aparte por su tamaño
    r, g, b = [band[..., i].astype(int) for i in range(3)]
    return ((r > b + 25) & (r > 120)) | ((r + g + b) > 600)


rep = {}
def sheet(imgs, cols, w):
    ims = [Image.fromarray(a).resize((w, int(w * 1920 / 1080))) for a in imgs]
    rows = (len(ims) + cols - 1) // cols
    S = Image.new('RGB', (cols * w, rows * ims[0].height), 'white')
    for i, im in enumerate(ims): S.paste(im, ((i % cols) * w, (i // cols) * im.height))
    return S

for k, p in V.items():
    T = dur(p); rep[k] = {'dur': round(T, 2), 'bordes': []}
    if k != 'feed':
        ts = [0, 1, 2] + list(range(5, int(T), 5)) + [T - .05]
        sheet([frame(p, t) for t in ts], 6, 270).save(os.path.join(OUT, f'fotogramas_{k}.jpg'), quality=85)
        f0, f1, f2 = (frame(p, t).astype(int) for t in (0, 1, 2))
        rep[k]['dif_0_1'] = round(float(np.abs(f0 - f1).mean()), 2); rep[k]['dif_1_2'] = round(float(np.abs(f1 - f2).mean()), 2)
    worst = (0, None)
    t = 0.0; edges = []
    while t < T - .05:
        f = frame(p, t); B = 24
        bands = {'arriba': f[:B], 'abajo': f[-B:], 'izq': f[:, :B], 'der': f[:, -B:]}
        sc = {n: round(float(content(b).mean()) * 100, 2) for n, b in bands.items()}
        m = max(sc.values()); rep[k]['bordes'].append([round(t, 1), m])
        if m > worst[0]: worst = (m, t)
        if k != 'feed': edges.append(f)
        t += .5
    rep[k]['borde_max_%'] = worst[0]; rep[k]['borde_max_t'] = worst[1]
    if k != 'feed':
        # hoja de bordes: cada 0,5 s, miniatura con un marco rojo de 24 px dibujado por fuera para ver qué toca el borde
        sheet(edges, 14, 120).save(os.path.join(OUT, f'bordes_{k}.jpg'), quality=80)
    rep[k].pop('bordes')

ts = [0, .5, 1, 1.5, 2, 2.5, 3]
rows = [sheet([frame(V[k], t) for t in ts], len(ts), 220) for k in ('feed', 'A', 'B')]
C = Image.new('RGB', (rows[0].width, sum(r.height for r in rows) + 20), 'white'); y = 0
for r in rows: C.paste(r, (0, y)); y += r.height + 10
C.save(os.path.join(OUT, 'comparacion_0_3s.jpg'), quality=88)
json.dump(rep, open(os.path.join(OUT, 'control.json'), 'w'), indent=1, ensure_ascii=False)
print(json.dumps(rep, indent=1, ensure_ascii=False))
