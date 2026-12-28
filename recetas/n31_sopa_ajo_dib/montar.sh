#!/bin/sh
# une los bloques de src/ en custom.js (lo que lee el motor)
cd "$(dirname "$0")" && { echo '// Sopa de ajo (n31, «así no, así sí» + seguir), versión en DIBUJO: todo se pinta en canvas 2D; ninguna imagen externa. Se genera con montar.sh a partir de src/.'; cat src/a_plato.js src/b_escenas.js; } > custom.js
