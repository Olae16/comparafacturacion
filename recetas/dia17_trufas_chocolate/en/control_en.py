#!/usr/bin/env python3
"""Control del reel traducido. uso: python3 control_en.py <video.mp4> <carpeta_control> [<original.mp4>]
- fotogramas 0, 1, 2 y uno cada 5 s (sueltos y en hoja de contacto)
- bordes cada 0,5 s: banda de 24 px por lado; % de píxeles «de contenido» (fondo cacao oscuro: claro y cálido)
- formato (resolución, fps), duración, sonoridad integrada y pico real; comparación con el original si se da
(adaptado de ../prueba_arranque/fuente/control.py)"""
import os, sys, subprocess, json, re
import numpy as np
from PIL import Image
V = os.path.abspath(sys.argv[1]); OUT = os.path.abspath(sys.argv[2]); os.makedirs(OUT, exist_ok=True)
ORIG = sys.argv[3] if len(sys.argv) > 3 else None


def dur(p): return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p]))


def loud(p):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', p, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    s = r[r.rindex('Summary:'):]
    return float(re.search(r'I:\s+(-?[\d.]+) LUFS', s).group(1)), float(re.search(r'Peak:\s+(-?[\d.]+) dBFS', s).group(1))


def frame(p, t):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-ss', f'{t:.3f}', '-i', p, '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True).stdout
    return np.frombuffer(raw, np.uint8).reshape(1920, 1080, 3)


def content(band):
    r, g, b = [band[..., i].astype(int) for i in range(3)]
    return ((r > b + 25) & (r > 140)) | ((r + g + b) > 600)


def sheet(imgs, cols, w):
    ims = [Image.fromarray(a).resize((w, int(w * 1920 / 1080))) for a in imgs]
    rows = (len(ims) + cols - 1) // cols
    S = Image.new('RGB', (cols * w, rows * ims[0].height), 'white')
    for i, im in enumerate(ims): S.paste(im, ((i % cols) * w, (i // cols) * im.height))
    return S


st = json.loads(subprocess.check_output(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height,r_frame_rate', '-of', 'json', V]))['streams'][0]
T = dur(V); I, P = loud(V)
rep = {'fichero': os.path.basename(V), 'resolucion': f"{st['width']}x{st['height']}", 'fps': st['r_frame_rate'], 'dur_s': round(T, 2), 'LUFS': I, 'pico_dBTP': P}
ts = [0, 1, 2] + list(range(5, int(T), 5)) + [round(T - .05, 2)]
fr = []
for t in ts:
    f = frame(V, t); fr.append(f); Image.fromarray(f).save(os.path.join(OUT, f'f_{t:05.2f}s.jpg'), quality=85)
sheet(fr, 6, 270).save(os.path.join(OUT, 'fotogramas.jpg'), quality=85)
worst, t, edges, B = (0, None), 0.0, [], 24
while t < T - .05:
    f = frame(V, t)
    bands = {'arriba': f[:B], 'abajo': f[-B:], 'izq': f[:, :B], 'der': f[:, -B:]}
    m = max(round(float(content(b).mean()) * 100, 2) for b in bands.values())
    if m > worst[0]: worst = (m, round(t, 1))
    edges.append(f); t += .5
rep.update({'bordes_comprobados': len(edges), 'borde_max_%': worst[0], 'borde_max_t': worst[1]})
sheet(edges, 20, 100).save(os.path.join(OUT, 'bordes.jpg'), quality=80)
if ORIG:
    To = dur(ORIG); Io, Po = loud(ORIG)
    rep['original'] = {'dur_s': round(To, 2), 'LUFS': Io, 'pico_dBTP': Po}
json.dump(rep, open(os.path.join(OUT, 'control.json'), 'w'), indent=1, ensure_ascii=False)
print(json.dumps(rep, indent=1, ensure_ascii=False))
