import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tor import *; import time
tipo, prop, out = sys.argv[1:4]; pct = int(sys.argv[4]); D = math.radians
escena(1080, 700, pct, 24); M = mats(tipo); plato(M['pla'])
if prop == 'A': e, C = trozo(tipo, D(-34), D(212), M, 1)
else: e, C = trozo(tipo, D(0), D(180), M, 1); e.location.y = -2.5; e.rotation_euler.z = D(-7)
for c in C: c.huevo(.85)
suelo(); luces(); camera((0, -50, 25), (0, -.6, 2.6), lens=74)

import itertools
for spp, thr in ((24, .06), (10, .1), (1, .1)):
    bpy.context.scene.cycles.samples = spp; bpy.context.scene.cycles.adaptive_threshold = thr
    t = time.time(); render(out.replace('.png', f'_{spp}.png')); print('seg', spp, time.time() - t)
