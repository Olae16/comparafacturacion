#!/bin/sh
# une los tres bloques en custom.js (lo que lee el motor). a_comun.js y c_escenas.js son IGUALES en d1_costillas_a y d1_costillas_b; solo cambia b_dibujo.js
cd "$(dirname "$0")" && { echo '// Costillas al horno (d1, prueba de dibujo): dibujo propio en canvas 2D dentro de engine.html; ninguna imagen externa.'; echo '// Se genera con montar.sh a partir de src/. Entre las versiones A y B solo cambia el bloque 4 (src/b_dibujo.js).'; cat src/a_comun.js src/b_dibujo.js src/c_escenas.js; } > custom.js
