#!/usr/bin/env python3
"""Control del n28: fotogramas 0, 1, 2 y cada 5 s; tira 0–5 s; bordes cada 0,5 s; arranque y miniatura (fotograma 0 sin texto)."""
import json, os, subprocess
from PIL import Image, ImageChops, ImageStat
H = os.path.dirname(os.path.abspath(__file__)); C = os.path.join(H, 'control'); V = os.path.join(H, 'n28_redondo_relleno.mp4')
os.makedirs(C, exist_ok=True)
def frame(t, out):
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', f'{t:.3f}', '-i', V, '-frames:v', '1', out], check=True)
    return Image.open(out).convert('RGB')
dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', V], capture_output=True, text=True).stdout)
ts = [0, 1, 2] + list(range(5, int(dur), 5)) + [round(dur - .1, 1)]
ims = {t: frame(t, os.path.join(C, f'f_{t:05.1f}s.png')) for t in ts}
ims[0].save(os.path.join(H, 'arranque.png')); ims[0].resize((150, 267), Image.LANCZOS).save(os.path.join(H, 'arranque_150.png'))
d = lambda a, b: ImageStat.Stat(ImageChops.difference(a.convert('L'), b.convert('L'))).mean[0]
print(f'diferencia media de luminancia: 0→1 {d(ims[0], ims[1]):.1f} · 1→2 {d(ims[1], ims[2]):.1f} · 0→2 {d(ims[0], ims[2]):.1f}')
c = Image.new('RGB', (1080 * 3 // 3, 640)); [c.paste(ims[t].resize((360, 640)), (i * 360, 0)) for i, t in enumerate([0, 1, 2])]; c.save(os.path.join(C, 'arranque_0_1_2s.jpg'), quality=88)
tira = [frame(i * .5, '/tmp/claude-0/s/266256418854/scratchpad/t.png').resize((216, 384)) for i in range(11)]
c = Image.new('RGB', (216 * 11, 384)); [c.paste(im, (i * 216, 0)) for i, im in enumerate(tira)]; c.save(os.path.join(C, 'tira_0-5s.jpg'), quality=85)
# bordes: luminancia máxima en los 40 px exteriores, un fotograma cada 0,5 s
lines, worst, sheet = [], (0, 0), []
n = int(dur / .5) + 1
for i in range(n):
    t = i * .5; im = frame(min(t, dur - .05), '/tmp/claude-0/s/266256418854/scratchpad/b.png'); L = im.convert('L')
    m = max(L.crop(b).getextrema()[1] for b in [(0, 0, 1080, 40), (0, 1880, 1080, 1920), (0, 0, 40, 1920), (1040, 0, 1080, 1920)])
    lines.append(f'{t:5.1f} s  máx. {m}'); worst = max(worst, (m, t)); sheet.append(im.resize((108, 192)))
open(os.path.join(C, 'bordes.txt'), 'w').write('\n'.join(lines) + f'\nPEOR: {worst[0]}/255 a {worst[1]} s\n')
cols = 20; rows = (len(sheet) + cols - 1) // cols; c = Image.new('RGB', (108 * cols, 192 * rows))
[c.paste(im, ((i % cols) * 108, (i // cols) * 192)) for i, im in enumerate(sheet)]; c.save(os.path.join(C, 'bordes_cada_0.5s.jpg'), quality=80)
print(f'bordes: peor {worst[0]}/255 a {worst[1]} s')
# miniatura: fotograma 0 sin texto (mismo render, con los textos ocultos)
dp = os.path.join(H, 'build', 'data.json'); R = json.load(open(dp)); R['customCSS'] += '\n.scene>.a,#subs,#progress{display:none!important}'
mp = os.path.join(H, 'build', 'mini.json'); json.dump(R, open(mp, 'w'), ensure_ascii=False)
subprocess.run(['node', os.path.join(os.path.dirname(H), 'plantilla', 'render.cjs'), mp, os.path.join(H, 'build', 'mini.mp4'), '30', '--preview', '0'], check=True)
im = Image.open(os.path.join(H, 'build', 'mini_t0.jpg')).convert('RGB'); im.save(os.path.join(H, 'miniatura.png'))
im.resize((150, 267), Image.LANCZOS).save(os.path.join(C, 'miniatura_150px.png')); im.resize((300, 533), Image.LANCZOS).save(os.path.join(C, 'miniatura_300px.png'))
print('ok')
