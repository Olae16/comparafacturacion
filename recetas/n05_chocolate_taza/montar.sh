#!/bin/sh
# une los bloques en custom.js (lo que lee el motor)
cd "$(dirname "$0")" && { echo '// Chocolate a la taza (n05), en DIBUJO. Todo se pinta en canvas 2D dentro de engine.html: plato, cacharros y movimiento propios;'; echo '// ninguna imagen externa. Se genera con montar.sh a partir de src/.'; cat src/a_utiles.js src/b_plato.js src/c_*.js src/d_*.js 2>/dev/null; } > custom.js
