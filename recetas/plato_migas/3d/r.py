"""r.py salida clave=valor…  (salida.png: un fotograma; carpeta/: secuencia NNN.webp con transparencia)"""
import subprocess, sys, os
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
H = os.path.dirname(os.path.abspath(__file__)); B = os.path.join(H, '..', 'build')
def render(out, **k):
    p = subprocess.Popen([os.path.join(B, 'migas'), '-', *[f'{a}={b}' for a, b in k.items()]], stdout=subprocess.PIPE); w, h = k['w'], k['h']; i = 0
    with ThreadPoolExecutor(2) as ex:
        while True:
            d = p.stdout.read(w*h*4)
            if len(d) < w*h*4: break
            im = Image.frombytes('RGBA', (w, h), d)
            if out.endswith('.png'): im.save(out)
            else: ex.submit(im.save, f'{out}/{i:03d}.webp', quality=92, method=2)
            i += 1
    if p.wait(): raise SystemExit('fallo del trazador')
    return i
if __name__ == '__main__': render(sys.argv[1], **{a.split('=')[0]: float(a.split('=')[1]) if '.' in a.split('=')[1] else int(a.split('=')[1]) for a in sys.argv[2:]})
