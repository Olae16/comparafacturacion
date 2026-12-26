# las dos propuestas del plato.  uso: platos.py a|b salida.png pct spp
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *
import time
A0, A1 = math.radians(-14), math.radians(33)
OFF = math.radians(-30)   # el hueco queda delante a la derecha: se ve de dónde sale la porción
def escena_a(lift=1.):
    """tarta entera con la porción que sale en la paleta"""
    K = Kit(); world(); fondo(); plato(K, 11.6); t = empty('t', (0, 0, .46)); trozo_tarta(K, A1 + OFF, A0 + OFF + 2 * math.pi, t, 5)
    w = empty('w'); trozo_tarta(K, A0, A1, w, 9, 330); pal = empty('p'); am = (A0 + A1) / 2; ap = am - math.radians(38); pal.rotation_euler = (0, 0, ap); pal.location = (5.6 * math.cos(am) - 5.6 * math.cos(ap), 5.6 * math.sin(am) - 5.6 * math.sin(ap), 0); paleta(K, pal); pal.parent = w
    pose(w, lift); migas(K, 26, (4, 10.5, -5.5, 5.5), .5, 3, avoid=lambda x, y: x * x + y * y > 95 or not (A0 + OFF < math.atan2(y, x) < A1 + OFF)); migas(K, 16, (-13, 13, -13, -9), 0, 8, alm=.6, avoid=lambda x, y: x * x + y * y < 150)
    luces((0, 0, 4)); return w
def pose(w, k):
    """k = 0 dentro de la tarta, 1 = fuera, en alto"""
    g = max(0, min(1, (k - .25) / .6)); g = g * g * (3 - 2 * g); w.location = (.6 * k, -3.4 * k * g, .5 + 5.4 * k); w.rotation_euler = (math.radians(-5) * k, math.radians(-6) * k, OFF * (1 - g) - math.radians(4) * k)
if __name__ == '__main__':
    v, out, pct, spp = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]); reset(pct=pct, spp=spp)
    if v == 'a': escena_a(); camera((0, -60, 30), (.9, 0, 4.6), 57, 5.6, (3, -6, 5))
    else:
        K = Kit(); world(); fondo(); plato(K, 9.6, 0, (0, 0)); w = empty('w', (-4.6, 1.0, .46)); w.rotation_euler = (0, 0, math.radians(-14)); trozo_tarta(K, A0, A1, w, 9, 330)
        luces((0, 0, 4)); migas(K, 24, (-7, 7, -7, -3), .5, 3, avoid=lambda x, y: x * x + y * y > 60); camera((0, -44, 20), (.2, 0, 3.6), 72, 4, (0, -3, 4))
    t = time.time(); render(out); print('RENDER', round(time.time() - t, 1), 's')
