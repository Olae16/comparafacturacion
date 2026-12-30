#!/bin/sh
# une src/*.js en custom.js (lo que lee el motor)
cd "$(dirname "$0")" && { echo '// Rabo de toro (n05) — dibujo. Todo se pinta en canvas 2D dentro de engine.html; ninguna imagen externa. Se genera con montar.sh a partir de src/.'; cat src/*.js; } > custom.js && python3 datos.py
