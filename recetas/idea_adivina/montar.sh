#!/bin/sh
# une los bloques en custom.js (lo que lee el motor)
cd "$(dirname "$0")" && { echo '// Adivina el plato (idea I7) — DIBUJO. Todo se pinta en canvas 2D dentro de engine.html; ninguna imagen externa. Se genera con montar.sh a partir de src/.'; cat src/a_utiles.js src/b_plato.js src/c_pistas.js src/d_escenas.js; } > custom.js
