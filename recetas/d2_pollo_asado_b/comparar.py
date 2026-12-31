"""Comprobaciones de la prueba A/B: python3 comparar.py  (lado a lado, duración, fotogramas, md5 del audio, tamaño del plato)"""
import subprocess as sp, os
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
import numpy as np
H = os.path.dirname(os.path.abspath(__file__)); V = {v: f'{H}/../d2_pollo_asado_{v}/d2_pollo_asado_{v}.mp4' for v in 'ab'}; os.makedirs(H + '/control', exist_ok=True)
def fot(v, t):
    return Image.fromarray(np.frombuffer(sp.run(['ffmpeg', '-v', 'error', '-ss', str(t), '-i', V[v], '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True).stdout, np.uint8).reshape(1920, 1080, 3))
def tira(T, sal, w):
    with ThreadPoolExecutor(4) as e: F = list(e.map(lambda q: fot(*q), [(v, t) for v in 'ab' for t in T]))
    I = Image.new('RGB', (len(T) * w, 2 * w * 16 // 9))
    for i, f in enumerate(F): I.paste(f.resize((w, w * 16 // 9), Image.LANCZOS), (i % len(T) * w, i // len(T) * (w * 16 // 9)))
    I.save(sal); return F
tira([0, .5, 1, 2, 5, 10, 15, 20, 25, 30, 35, 40], H + '/control/lado_a_lado.png', 270)
tira([i / 2 for i in range(11)], H + '/control/tira_0-5s.jpg', 216)
for v in 'ab':
    print(v.upper(), sp.run(['ffprobe', '-v', 'error', '-count_packets', '-show_entries', 'stream=codec_type,codec_name,width,height,r_frame_rate,nb_read_packets:format=duration', '-of', 'compact', V[v]], capture_output=True, text=True).stdout.replace('\n', ' '))
    print('  md5 del audio:', sp.run(['ffmpeg', '-v', 'error', '-i', V[v], '-map', '0:a', '-c', 'copy', '-f', 'md5', '-'], capture_output=True, text=True).stdout.strip())
