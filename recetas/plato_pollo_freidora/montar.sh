#!/bin/sh
# une los tres bloques en custom.js (lo que lee el motor)
cd "$(dirname "$0")" && { echo '// Muslos de pollo en freidora de aire (p5): dibujo propio en canvas 2D dentro de engine.html; ninguna imagen externa.'; echo '// Se genera con montar.sh a partir de src/.'; cat src/a_utiles.js src/b_plato.js src/c_escenas.js; } > custom.js
