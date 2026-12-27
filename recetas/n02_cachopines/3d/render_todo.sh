#!/bin/bash
# renderiza las secuencias (se puede reanudar: salta los fotogramas hechos). PY = python con bpy, scipy, scikit-image y opencv
D="$(cd "$(dirname "$0")" && pwd)"; mkdir -p "$D/../build"; S="$(cd "$D/../build" && pwd)/seq"; B="$D/../build/base"; export D S B; PY=${PY:-python3}; export PY
printf '%s\n' "manos 72 14" "heroe 75 14" "cierre 75 14" "ingr 52 9" "empanar 52 9" "freir 52 10" "bordes 55 10" "escape 52 10" "relleno 52 9" "aplanar 52 9" "tamano 55 10" | xargs -P 4 -L1 bash -c '$PY "$D/escenas.py" $0 "$S" $1 $2 2>&1 | grep --line-buffered -E "FOTO|Error:"'
# un fotograma entero de cada escena de cocina: el fondo limpio que usa montar.py
printf '%s\n' "ingr 7.4" "empanar 5" "freir 8.1" "escape 2.8" "relleno 4.4" "aplanar 4.6" "tamano 2.8" | ENTERO=1 xargs -P 4 -L1 bash -c '$PY "$D/escenas.py" $0 "$B" 50 9 $1 2>&1 | grep -E "FOTO|Error:"'
