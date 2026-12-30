#!/bin/sh
# une los bloques en custom.js (lo que lee el motor)
cd "$(dirname "$0")" && { echo '// Patatas a la importancia (n06), en DIBUJO. Todo se pinta en canvas 2D dentro de engine.html; ninguna imagen externa.'; echo '// Se genera con montar.sh a partir de src/.'; cat src/a_utiles.js src/b_plato.js src/c_pasos.js src/d_escenas.js 2>/dev/null; } > custom.js
