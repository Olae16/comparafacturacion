#!/bin/bash
# PY=<python con bpy> 3d/render_todo.sh  (reanuda donde se quedó)
cd "$(dirname "$0")/.."; [ -d build/tex ] || $PY 3d/corte.py
for a in "heroe con 34" "heroe sin 34" "porcion con 33" "porcion sin 33" "macro con 29" "macro sin 29" "mitad con 13" "mitad sin 13" "comun x 28"; do $PY 3d/escenas.py $a; done
