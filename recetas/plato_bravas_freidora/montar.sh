#!/bin/sh
# une los tres bloques en custom.js (lo que lee el motor)
cd "$(dirname "$0")" && { echo '// Patatas bravas en freidora de aire (p6): dibujo propio en canvas 2D dentro de engine.html; ninguna imagen externa.'; echo '// Se genera con montar.sh a partir de src/.'; cat src/a_utiles.js src/b_plato.js src/c1_reutil.js src/c_escenas.js; } > custom.js
