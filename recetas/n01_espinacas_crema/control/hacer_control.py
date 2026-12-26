"""n01_espinacas_crema · fotogramas de control del vídeo final. uso: hacer_control.py"""
import os, subprocess
from PIL import Image, ImageOps
import numpy as np
H = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); V = H + '/n01_espinacas_crema.mp4'; C = H + '/control/'
def fr(t, out): subprocess.run(['ffmpeg', '-y', '-v', 'error', '-ss', f'{t:.3f}', '-i', V, '-frames:v', '1', out], check=True)
D = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', V]))
for t in [0, 1, 2] + list(range(5, int(D), 5)): fr(t, f'{C}f_{t:05.1f}s.png')
fr(0, H + '/arranque.png'); im = Image.open(H + '/arranque.png'); im.resize((150, 267), Image.LANCZOS).save(H + '/arranque_150.png'); im.resize((300, 533), Image.LANCZOS).save(C + 'arranque_300.png')
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', V, '-vf', 'fps=2,scale=216:-1,tile=14x7', '-frames:v', '1', C + 'bordes_cada_0.5s.jpg'], check=True)
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-t', '5', '-i', V, '-vf', 'fps=4,scale=216:-1,tile=10x2', '-frames:v', '1', C + 'tira_0-5s.jpg'], check=True)
# bordes: salto brusco de luminancia en la columna/fila exterior de cada medio segundo
raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', V, '-vf', 'fps=2', '-f', 'rawvideo', '-pix_fmt', 'gray', '-']); A = np.frombuffer(raw, np.uint8).reshape(-1, 1920, 1080).astype(int)
with open(C + 'bordes.txt', 'w') as f:
    for i, a in enumerate(A): f.write(f'{i / 2:5.1f}s  máx fila sup {a[0].max():3d}  inf {a[-1].max():3d}  | salto entre la 1.ª y la 4.ª línea: izq {abs(a[:, 0] - a[:, 3]).max():3d} der {abs(a[:, -1] - a[:, -4]).max():3d} sup {abs(a[0] - a[3]).max():3d} inf {abs(a[-1] - a[-4]).max():3d}\n')
a, b, c = [np.asarray(Image.open(f'{C}f_{t:05.1f}s.png').convert('L')).astype(float) for t in (0, 1, 2)]; print('dif 0→1', abs(a - b).mean().round(1), '1→2', abs(b - c).mean().round(1), '0→2', abs(a - c).mean().round(1), 'dur', D)
