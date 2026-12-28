#!/bin/sh
# une los bloques de src/ en custom.js (lo que lee el motor)
cd "$(dirname "$0")" && { echo '// Cuánto se cuecen las legumbres (idea I6). Dibujo en canvas 2D dentro de engine.html. Se genera con montar.sh a partir de src/.'; cat src/a_utiles.js src/b_legumbres.js src/c_escenas.js; } > custom.js
