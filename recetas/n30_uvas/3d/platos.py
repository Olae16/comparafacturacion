import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *
import time
v, out, pct, spp = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
reset(pct=pct, spp=spp); world(); backdrop(); bokeh()
P = peeled_mat(); G = glass_mat(); W = glass_mat('agua', ior=1.17)
if v == 'a':
    tumbler((0, 0, 0), G); U = heap12((0, 0, .55), P)
    droplets(U, 13, W, 2, .07, .2, lambda c, n: n.y < .3 and n.z > -.3)
    hero_lights(); camera((0, -34, 17), (0, 0, 4.4), 84, 2.0, 36)
else:
    # copa ancha de pie corto con las 12 en montón
    prof = [(0, .02), (2.6, .02), (2.7, .1), (2.3, .22), (.5, .5), (.38, 1.0), (.42, 2.0), (1.4, 2.6), (3.2, 3.5), (4.1, 5.0), (4.35, 6.3), (4.28, 6.36), (4.2, 6.3), (3.95, 5.05), (3.05, 3.68), (1.3, 2.85), (0, 2.75)]
    lathe('copa', prof, G, 128, 1); U = heap12((0, 0, 3.1), P, R0=2.4)
    droplets(U, 13, W, 2, .07, .2, lambda c, n: n.y < .3 and n.z > -.3)
    hero_lights((0, 0, 5)); camera((0, -36, 11), (0, 0, 5.2), 76, 2.0, 36)
t = time.time(); render(out); print('RENDER', round(time.time() - t, 1), 's')
