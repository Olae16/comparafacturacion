#!/bin/sh
# une los bloques en custom.js y rehace build/data.json (sin gastar voz)
cd "$(dirname "$0")" && python3 hacer_receta.py && cat src/1_utiles.js src/2_dibujo.js src/3_escenas.js src/4_fondo.js src/5_pasos.js > custom.js && python3 datos.py
