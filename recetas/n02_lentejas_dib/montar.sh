#!/bin/sh
# une los bloques de src/ en custom.js (lo que lee el motor)
cd "$(dirname "$0")" && { echo '// Lentejas de toda la vida (n02, «3 errores» + compartir) — versión en DIBUJO. Todo se pinta en canvas 2D dentro de engine.html;'; echo '// ninguna imagen externa. Se genera con montar.sh a partir de src/.'; cat src/a_utiles.js src/b_comida.js src/c_cacharros.js src/d_escenas.js; } > custom.js
