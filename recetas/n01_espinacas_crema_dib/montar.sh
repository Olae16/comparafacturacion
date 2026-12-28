#!/bin/sh
# une los bloques en custom.js (lo que lee el motor)
cd "$(dirname "$0")" && { echo '// Espinacas a la crema gratinadas (n01), versión en DIBUJO. Todo se pinta en canvas 2D dentro de engine.html:'; echo '// plato, cacharros y movimiento propios; ninguna imagen externa. Se genera con montar.sh a partir de src/.'; cat src/a_utiles.js src/b_plato.js src/c_pasos.js src/d_escenas.js; } > custom.js
