#!/bin/bash
# tramos con movimiento rápido: se calculan a 30 fps (o 15) de verdad, para que la interpolación no deforme las piezas
cd "$(dirname "$0")"; r() { python3 -c "print(','.join(str(round(i/30,4)) for i in range($1,$2,$3)))"; }
printf '%s %s\n' volver $(r 0 28 1) reposo $(r 31 54 1) triturar $(r 85 104 1),$(r 16 46 2),$(r 66 76 2) agua $(r 150 170 1),$(r 228 246 2) pimenton $(r 88 108 2),$(r 126 140 2) | xargs -P 4 -L1 bash -c 'HILOS=2 python3 escenas.py $0 ../build/seq 62 5 $1 2>&1 | grep -E "FOTO"'
