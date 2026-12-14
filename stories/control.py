#!/usr/bin/env python3
"""Control de calidad de las muestras de stories.

uso: python3 stories/control.py   (desde la raíz del repo)
Escribe stories/control_300.jpg (lectura a 300 px de ancho, con las franjas de 250 px marcadas en rojo),
stories/control_150.jpg (prueba de miniatura a 150 px) e imprime:
  - tamaño, resolución y peso de cada muestra;
  - franjas: % de píxeles de las franjas de arriba/abajo que se apartan del fondo (mediana de su fila) en > 40
    niveles; las brasas decorativas del fondo dan algo, el texto o el plato darían mucho más;
  - vídeo: duración, LUFS integrados y pico real (ebur128).
"""
import glob, os, re, subprocess, tempfile
import numpy as np
from PIL import Image, ImageDraw

AQUI = os.path.dirname(os.path.abspath(__file__))
BANDA = 250


def franjas(im):
    a = np.asarray(im.convert('L'), dtype=np.int16)
    res = []
    for zona in (a[:BANDA], a[-BANDA:]):
        med = np.median(zona, axis=1, keepdims=True)
        res.append(100 * float(np.mean(np.abs(zona - med) > 40)))
    return res


def marca(im, w):
    im = im.convert('RGB').resize((w, round(w * im.height / im.width)), Image.LANCZOS)
    if w >= 300:
        d = ImageDraw.Draw(im); k = w / 1080
        for y in (BANDA * k, im.height - BANDA * k):
            d.line([(0, y), (w, y)], fill=(255, 40, 40), width=1)
    return im


def hoja(ims, w, sal):
    hs = [marca(i, w) for i in ims]
    H = max(h.height for h in hs)
    out = Image.new('RGB', (len(hs) * (w + 10) - 10, H), 'white')
    for i, h in enumerate(hs): out.paste(h, (i * (w + 10), 0))
    out.save(sal, quality=88)


def medida(path):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', path, '-af', 'ebur128=peak=true', '-f', 'null', '-'],
                       capture_output=True, text=True).stderr
    s = r[r.rindex('Summary:'):]
    return float(re.search(r'I:\s+(-?[\d.]+) LUFS', s).group(1)), float(re.search(r'Peak:\s+(-?[\d.]+) dBFS', s).group(1))


def main():
    ims = []
    for f in sorted(glob.glob(os.path.join(AQUI, 'muestra_*.jpg'))):
        im = Image.open(f); ims.append(im)
        ar, ab = franjas(im)
        print(f'{os.path.basename(f)}: {im.width}×{im.height}, {os.path.getsize(f) / 1e6:.2f} MB, '
              f'franjas arriba {ar:.2f} % / abajo {ab:.2f} %')
    for v in sorted(glob.glob(os.path.join(AQUI, 'muestra_*.mp4'))):
        d = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', v]))
        I, P = medida(v)
        tmp = tempfile.mkdtemp()
        peor = [0, 0]
        for t in np.arange(0.25, d, 0.5):
            p = os.path.join(tmp, f'{t:.2f}.png')
            subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', f'{t:.2f}', '-i', v, '-frames:v', '1', p], check=True)
            fr = franjas(Image.open(p)); peor = [max(peor[0], fr[0]), max(peor[1], fr[1])]
        print(f'{os.path.basename(v)}: {d:.2f} s, {I} LUFS, pico real {P} dBTP, {os.path.getsize(v) / 1e6:.1f} MB, '
              f'franjas (peor fotograma, cada 0,5 s) arriba {peor[0]:.2f} % / abajo {peor[1]:.2f} %')
        for t in (1.0, 6.0, 10.5, d - 1.0):   # gancho, error, truco, cartela
            p = os.path.join(tmp, f'c{t:.2f}.png')
            subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', f'{t:.2f}', '-i', v, '-frames:v', '1', p], check=True)
            ims.append(Image.open(p))
    hoja(ims, 300, os.path.join(AQUI, 'control_300.jpg'))
    hoja(ims, 150, os.path.join(AQUI, 'control_150.jpg'))
    print('hojas: stories/control_300.jpg, stories/control_150.jpg')


if __name__ == '__main__':
    main()
