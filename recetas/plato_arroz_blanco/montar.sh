#!/bin/sh
# une los tres bloques en custom.js (lo que lee el motor) y prepara build/data.json
cd "$(dirname "$0")" && { echo '// Arroz blanco suelto (P4). Dibujo propio en canvas 2D dentro de engine.html; ninguna imagen externa. Se genera con montar.sh a partir de src/.'; cat src/a_plato.js src/b_pasos.js src/c_escenas.js; } > custom.js && python3 datos.py
