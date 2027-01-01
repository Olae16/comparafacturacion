#!/bin/sh
# vista previa: sh pv.sh "t1,t2,…" columnas ancho
cd "$(dirname "$0")"; cat util.js dibujo.js escenas.js > custom.js; python3 datos.py >/dev/null; rm -f build/h_*.png; node render.cjs prev "$1" build/h; montage $(echo "$1" | tr ',' '\n' | sed 's/.*/build\/h_&.png/') -tile "$2"x -geometry "$3"x+4+4 build/m.jpg
