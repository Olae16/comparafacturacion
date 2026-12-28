#!/bin/sh
# une los tres bloques en custom.js (lo que lee el motor)
cd "$(dirname "$0")" && { echo '// Tarta de turrón (n30, variación 6 «lista para capturar») — versión en DIBUJO. Todo se pinta en canvas 2D dentro de engine.html:'; echo '// plato, cacharros y movimiento propios; ninguna imagen externa. Se genera con montar.sh a partir de src/.'; cat src/a_plato.js src/b_pasos.js src/c_escenas.js; } > custom.js
