#!/usr/bin/env python3
"""Control de calidad del test 2×2 del Wellington (método de extra17_arroz_caldoso/prueba_arranque/fuente/control.py).
uso: python3 control.py <carpeta_salida_qc>
- fotogramas 0, 1, 2 s y uno cada 5 s de cada versión (hoja de contacto); diferencia media 0→1 s y 1→2 s
- bordes cada 0,5 s: banda de 24 px por lado; proporción de píxeles «de contenido» (fondo verde oscuro: cálido y claro, o
  muy claro), también en el feed
- comparación 0–5 s (cada 0,5 s): feed y las cuatro versiones
- P frente a M (misma duración) desde la escena 2: diferencia media de píxeles en varios instantes
- duración, sonoridad integrada y pico real de cada mp4
"""
import os, sys, subprocess, json, re
import numpy as np
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); D = os.path.dirname(HERE); BASE = os.path.dirname(D)
OUT = os.path.abspath(sys.argv[1]); os.makedirs(OUT, exist_ok=True)
slug = os.path.basename(BASE)
V = {'feed': os.path.join(BASE, slug + '.mp4')}
for v in ('P', 'M'):
    for d in ('corta', 'larga'): V[f'{v}_{d}'] = os.path.join(D, f'wellington_{v}_{d}.mp4')


def dur(p): return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p]))


def loud(p):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', p, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    s = r[r.rindex('Summary:'):]
    return float(re.search(r'I:\s+(-?[\d.]+) LUFS', s).group(1)), float(re.search(r'Peak:\s+(-?[\d.]+) dBFS', s).group(1))


def frame(p, t):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-ss', f'{t:.3f}', '-i', p, '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'],
                         capture_output=True).stdout
    return np.frombuffer(raw, np.uint8).reshape(1920, 1080, 3)


def content(band):   # fondo verde botella oscuro: contenido = cálido y claro, o muy claro (las luces del fondo son tenues)
    r, g, b = [band[..., i].astype(int) for i in range(3)]
    return ((r > b + 25) & (r > 140)) | ((r + g + b) > 600)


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
        ts = [0, 1, 2] + list(range(5, int(T), 5)) + [T - .05]
        sheet([frame(p, t) for t in ts], 8, 240).save(os.path.join(OUT, f'fotogramas_{k}.jpg'), quality=85)
    f0, f1, f2 = (frame(p, t).astype(int) for t in (0, 1, 2))
    rep[k]['dif_0_1'] = round(float(np.abs(f0 - f1).mean()), 2); rep[k]['dif_1_2'] = round(float(np.abs(f1 - f2).mean()), 2)
    rep[k]['dif_0_2'] = round(float(np.abs(f0 - f2).mean()), 2)
    worst = (0, None); t = 0.0; edges = []
    while t < T - .05:
        f = frame(p, t); B = 24
        bands = {'arriba': f[:B], 'abajo': f[-B:], 'izq': f[:, :B], 'der': f[:, -B:]}
        m = max(round(float(content(b).mean()) * 100, 2) for b in bands.values())
        if m > worst[0]: worst = (m, round(t, 1))
        if k != 'feed': edges.append(f)
        t += .5
    rep[k]['borde_max_%'] = worst[0]; rep[k]['borde_max_t'] = worst[1]; rep[k]['bordes_comprobados'] = len(edges) if k != 'feed' else int(T / .5)
    if k != 'feed': sheet(edges, 20, 100).save(os.path.join(OUT, f'bordes_{k}.jpg'), quality=80)
    if k != 'feed':   # el arranque, cada 0,1 s
        hw = 0
        for i in range(0, 76):
            f = frame(p, i / 10); hw = max(hw, max(float(content(b).mean()) * 100 for b in (f[:24], f[-24:], f[:, :24], f[:, -24:])))
        rep[k]['borde_arranque_0_7.5s_cada_0.1s_%'] = round(hw, 2)

# P frente a M desde la escena 2 (la escena 1 acaba en receta.json de la versión; aquí, instantes fijos posteriores)
for d, ts in (('corta', [8, 10, 15, 20, 30, 40]), ('larga', [8, 10, 30, 60, 90, 115])):
    rep[f'P_vs_M_{d}'] = {str(t): round(float(np.abs(frame(V[f'P_{d}'], t).astype(int) - frame(V[f'M_{d}'], t).astype(int)).mean()), 2) for t in ts}

ts = [x / 2 for x in range(11)]
keys = ['feed', 'P_corta', 'M_corta', 'P_larga', 'M_larga']
rows = [sheet([frame(V[k], t) for t in ts], len(ts), 180) for k in keys]
Cm = Image.new('RGB', (rows[0].width, sum(r.height for r in rows) + 40), 'white'); y = 0
for r in rows: Cm.paste(r, (0, y)); y += r.height + 10
Cm.save(os.path.join(OUT, 'comparacion_0_5s.jpg'), quality=88)
json.dump(rep, open(os.path.join(OUT, 'control.json'), 'w'), indent=1, ensure_ascii=False)
print(json.dumps(rep, indent=1, ensure_ascii=False))
