#!/bin/sh
# une src/*.js en custom.js (lo que lee el motor)
cd "$(dirname "$0")" && { echo '// Codillo guisado (n03) — versión en DIBUJO. Todo se pinta en canvas 2D dentro de engine.html; ninguna imagen externa. Se genera con montar.sh a partir de src/.'; cat src/*.js; } > custom.js && python3 datos.py
