#!/bin/sh
# une los tres bloques en custom.js: 1 y 3 son idénticos en A y en B; solo cambia 2_estilo.js
cd "$(dirname "$0")" && cat src/1_comun.js src/2_estilo.js src/3_escenas.js > custom.js && python3 datos.py
