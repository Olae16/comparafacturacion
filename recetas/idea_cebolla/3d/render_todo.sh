#!/bin/bash
# PY=<python con bpy> 3d/render_todo.sh  (reanuda donde se quedó)
cd "$(dirname "$0")/.."; [ -d build/tex ] || $PY 3d/corte.py
for a in "heroe con 34" "heroe sin 34" "macro con 20 --pct 85" "macro sin 20 --pct 85" "porcion con 23 --pct 85" "porcion sin 23 --pct 85" "comun x 15 --pct 80" "mitad con 7 --pct 85" "mitad sin 7 --pct 85"; do $PY 3d/escenas.py $a; done
