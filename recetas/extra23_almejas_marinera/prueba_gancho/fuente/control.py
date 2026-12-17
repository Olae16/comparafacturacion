#!/usr/bin/env python3
"""Control de calidad de la prueba de gancho de las almejas a la marinera (copia del de la salsa rosa). uso: python3 control.py <carpeta_salida_qc>
- fotogramas 0, 1, 2 s y uno cada 5 s de cada variante (hoja de contacto) y diferencia media 0→1 s y 1→2 s
- bordes cada 0,5 s: banda de 24 px por cada lado; proporción de píxeles «de contenido». El fondo de este tema (AM) es
  tostado oscuro con vapor tenue que se mueve: «fondo» = mediana por píxel de 15 fotogramas del feed
  repartidos por todo el vídeo; contenido = lo que se aparta de ese fondo más de 40 (escala 0–255) en algún canal
- comparación lado a lado 0–5 s: feed, A, B, C, D
- tira 0–3 s (cada 0,5 s) de A, B, C y D, una al lado de otra (columnas), y diferencia media entre los fotogramas 0
  de cada par de variantes (lo distintos que son los arranques)
- duración, sonoridad integrada y pico real de cada mp4
"""
import os, sys, subprocess, json, re
import numpy as np
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); D = os.path.dirname(HERE)
OUT = os.path.abspath(sys.argv[1]); os.makedirs(OUT, exist_ok=True)
V = {'feed': os.path.join(D, '..', 'extra23_almejas_marinera.mp4'), **{k: os.path.join(D, f'almejas_{k}.mp4') for k in 'ABCD'}}


def dur(p): return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p]))


def loud(p):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', p, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    s = r[r.rindex('Summary:'):]
    return float(re.search(r'I:\s+(-?[\d.]+) LUFS', s).group(1)), float(re.search(r'Peak:\s+(-?[\d.]+) dBFS', s).group(1))


def frame(p, t):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-ss', f'{t:.3f}', '-i', p, '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'],
                         capture_output=True).stdout
    return np.frombuffer(raw, np.uint8).reshape(1920, 1080, 3)


BG = None


def content(band, ref):
    return (np.abs(band.astype(int) - ref.astype(int)).max(axis=-1) > 40)


def sheet(imgs, cols, w):
    ims = [Image.fromarray(a).resize((w, int(w * 1920 / 1080))) for a in imgs]
    rows = (len(ims) + cols - 1) // cols
    S = Image.new('RGB', (cols * w, rows * ims[0].height), 'white')
    for i, im in enumerate(ims): S.paste(im, ((i % cols) * w, (i // cols) * im.height))
    return S


Tf = dur(V['feed'])
BG = np.median(np.stack([frame(V['feed'], 1.5 + i * (Tf - 4) / 14) for i in range(15)]), axis=0).astype(np.uint8)
Image.fromarray(BG).resize((270, 480)).save(os.path.join(OUT, 'fondo_referencia.jpg'), quality=85)
rep = {}
for k, p in V.items():
    T = dur(p); I, P = loud(p); rep[k] = {'dur': round(T, 2), 'LUFS': I, 'pico_dBTP': P}
    if k != 'feed':
        ts = [0, 1, 2] + list(range(5, int(T), 5)) + [T - .05]
        sheet([frame(p, t) for t in ts], 6, 270).save(os.path.join(OUT, f'fotogramas_{k}.jpg'), quality=85)
    f0, f1, f2 = (frame(p, t).astype(int) for t in (0, 1, 2))
    rep[k]['dif_0_1'] = round(float(np.abs(f0 - f1).mean()), 2); rep[k]['dif_1_2'] = round(float(np.abs(f1 - f2).mean()), 2)
    worst = (0, None); t = 0.0; edges = []
    while t < T - .05:
        f = frame(p, t); B = 24
        bands = {'arriba': (f[:B], BG[:B]), 'abajo': (f[-B:], BG[-B:]), 'izq': (f[:, :B], BG[:, :B]), 'der': (f[:, -B:], BG[:, -B:])}
        m = max(round(float(content(b, r).mean()) * 100, 2) for b, r in bands.values())
        if m > worst[0]: worst = (m, round(t, 1))
        if k != 'feed': edges.append(f)
        t += .5
    rep[k]['borde_max_%'] = worst[0]; rep[k]['borde_max_t'] = worst[1]
    if k != 'feed': sheet(edges, 15, 120).save(os.path.join(OUT, f'bordes_{k}.jpg'), quality=80)

ts = [0, .5, 1, 1.5, 2, 2.5, 3, 4, 5]
rows = [sheet([frame(V[k], t) for t in ts], len(ts), 220) for k in V]
C = Image.new('RGB', (rows[0].width, sum(r.height for r in rows) + 40), 'white'); y = 0
for r in rows: C.paste(r, (0, y)); y += r.height + 10
C.save(os.path.join(OUT, 'comparacion_0_5s.jpg'), quality=88)
ts3 = [0, .5, 1, 1.5, 2, 2.5, 3]; w3 = 240; h3 = int(w3 * 1920 / 1080)
T3 = Image.new('RGB', (4 * w3 + 3 * 12, len(ts3) * h3 + (len(ts3) - 1) * 6), 'white')
for c, k in enumerate('ABCD'):
    for r, t in enumerate(ts3): T3.paste(Image.fromarray(frame(V[k], t)).resize((w3, h3)), (c * (w3 + 12), r * (h3 + 6)))
T3.save(os.path.join(OUT, 'tira_0_3s.jpg'), quality=86)
F0 = {k: frame(V[k], 0).astype(int) for k in 'ABCD'}
rep['dif_fotograma0_entre_variantes'] = {a + b: round(float(np.abs(F0[a] - F0[b]).mean()), 2) for i, a in enumerate('ABCD') for b in 'ABCD'[i + 1:]}
json.dump(rep, open(os.path.join(OUT, 'control.json'), 'w'), indent=1, ensure_ascii=False)
print(json.dumps(rep, indent=1, ensure_ascii=False))
