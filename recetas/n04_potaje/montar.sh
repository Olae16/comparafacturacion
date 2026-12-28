#!/bin/sh
# une los bloques de src/ en custom.js (lo que lee el motor)
cd "$(dirname "$0")" && { echo '// Potaje de garbanzos con bacalao y espinacas (n04) — DIBUJO en canvas 2D dentro de engine.html; ninguna imagen externa.'; echo '// Se genera con montar.sh a partir de src/.'; cat src/a_utiles.js src/b_comida.js src/c_cacharros.js src/d0_montaje.js src/e_escenas.js; } > custom.js
