#!/bin/bash
# une los trozos del dibujo en custom.js
cd "$(dirname "$0")" && cat 1_utiles.js 0_tela.js 2_cazuela.js 3_plato.js 4_escenas.js 2>/dev/null > ../custom.js
