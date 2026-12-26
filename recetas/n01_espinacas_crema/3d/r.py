"""r.py salida.(webp|png) clave=valor… → llama al trazador y guarda con transparencia"""
import subprocess, sys, os
from PIL import Image
H = os.path.dirname(os.path.abspath(__file__)); B = os.path.join(H, '..', 'build'); os.makedirs(B, exist_ok=True)
def render(out, *args):
    t = os.path.join(B, os.path.basename(out) + '.raw')
    subprocess.run([os.path.join(B, 'espinacas'), t, *args], check=True)
    d = open(t, 'rb').read(); i = d.index(b'\n'); w, h = map(int, d[:i].split()); im = Image.frombytes('RGBA', (w, h), d[i+1:]); os.remove(t)
    im.save(out, **({'quality': 93, 'method': 4} if out.endswith('webp') else {})); return im
if __name__ == '__main__': render(sys.argv[1], *sys.argv[2:])
