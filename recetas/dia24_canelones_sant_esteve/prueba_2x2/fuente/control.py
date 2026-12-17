#!/usr/bin/env python3
"""Control de calidad de la prueba 2×2 de los canelones de Sant Esteve (adaptado del control.py de la merluza). uso: python3 control.py <carpeta_qc>
- fotogramas 0, 1, 2 s y uno cada 5 / 10 s de cada versión (hoja de contacto) y diferencia media 0→1 s y 1→2 s
- bordes cada 0,5 s: banda de 24 px por cada lado; proporción de píxeles «de contenido» (cálidos y claros, o muy claros;
  el fondo es verde oscuro y sus luces desenfocadas son tenues), comparada con el reel del feed
- comparación lado a lado 0–5 s: feed, P y M (corta; las largas tienen el mismo arranque)
- igualdad P = M desde la escena 2 (diferencia media de píxeles en varios instantes)
- duración, sonoridad integrada y pico real de cada mp4
"""
import os, sys, subprocess, json, re
import numpy as np
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); D = os.path.dirname(HERE)
OUT = os.path.abspath(sys.argv[1]); os.makedirs(OUT, exist_ok=True)
V = {'feed': os.path.join(D, '..', 'dia24_canelones_sant_esteve_jubany.mp4')}
for a in 'PM':
    for d in ('corta', 'larga'): V[f'{a}_{d}'] = os.path.join(D, f'canelones_{a}_{d}.mp4')


def dur(p): return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p]))


def loud(p):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', p, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    s = r[r.rindex('Summary:'):]
    return float(re.search(r'I:\s+(-?[\d.]+) LUFS', s).group(1)), float(re.search(r'Peak:\s+(-?[\d.]+) dBFS', s).group(1))


def frame(p, t):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-ss', f'{t:.3f}', '-i', p, '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'],
                         capture_output=True).stdout
    return np.frombuffer(raw, np.uint8).reshape(1920, 1080, 3)


def content(band):
    r, g, b = [band[..., i].astype(int) for i in range(3)]
    return ((r > b + 25) & (r > 120)) | ((r + g + b) > 600)


def sheet(imgs, cols, w):
    ims = [Image.fromarray(a).resize((w, int(w * 1920 / 1080))) for a in imgs]
    rows = (len(ims) + cols - 1) // cols
    S = Image.new('RGB', (cols * w, rows * ims[0].height), 'white')
    for i, im in enumerate(ims): S.paste(im, ((i % cols) * w, (i // cols) * im.height))
    return S


rep = {}
for k, p in V.items():
    T = dur(p); I, P = loud(p); rep[k] = {'dur': round(T, 2), 'LUFS': I, 'pico_dBTP': P}
    if k != 'feed':
        ts = [0, 1, 2] + list(range(5, int(T), 5 if T < 60 else 10)) + [T - .05]
        sheet([frame(p, t) for t in ts], 6, 270).save(os.path.join(OUT, f'fotogramas_{k}.jpg'), quality=85)
    f0, f1, f2 = (frame(p, t).astype(int) for t in (0, 1, 2))
    rep[k]['dif_0_1'] = round(float(np.abs(f0 - f1).mean()), 2); rep[k]['dif_1_2'] = round(float(np.abs(f1 - f2).mean()), 2)
    worst = (0, None); t = 0.0; edges = []
    while t < T - .05:
        f = frame(p, t); B = 24
        bands = {'arriba': f[:B], 'abajo': f[-B:], 'izq': f[:, :B], 'der': f[:, -B:]}
        m = max(round(float(content(b).mean()) * 100, 2) for b in bands.values())
        if m > worst[0]: worst = (m, round(t, 1))
        if k != 'feed': edges.append(f)
        t += .5
    rep[k]['borde_max_%'] = worst[0]; rep[k]['borde_max_t'] = worst[1]
    if k != 'feed': sheet(edges, 15, 120).save(os.path.join(OUT, f'bordes_{k}.jpg'), quality=80)

# P = M desde la escena 2 (inicio de la escena 2 en build/data.json: se pasa por argumento opcional; por defecto 6,5 s)
s2 = float(sys.argv[2]) if len(sys.argv) > 2 else 6.5
for d in ('corta', 'larga'):
    T = rep[f'P_{d}']['dur']
    ts = [s2 + .5, s2 + 3] + [round(x, 1) for x in np.linspace(s2 + 6, T - .2, 5)]
    rep[f'P_igual_M_{d}'] = {f'{t:.1f}': round(float(np.abs(frame(V[f"P_{d}"], t).astype(int) - frame(V[f"M_{d}"], t).astype(int)).mean()), 2) for t in ts}

ts = [0, .5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 5]
keys = ['feed', 'P_corta', 'M_corta']
rows = [sheet([frame(V[k], t) for t in ts], len(ts), 200) for k in keys]
C = Image.new('RGB', (rows[0].width, sum(r.height for r in rows) + 20), 'white'); y = 0
for r in rows: C.paste(r, (0, y)); y += r.height + 10
C.save(os.path.join(OUT, 'comparacion_0_5s.jpg'), quality=88)
json.dump(rep, open(os.path.join(OUT, 'control.json'), 'w'), indent=1, ensure_ascii=False)
print(json.dumps(rep, indent=1, ensure_ascii=False))
