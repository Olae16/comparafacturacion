#!/bin/bash
# n30 tarta · renderiza todas las secuencias, dos a la vez (se puede reanudar: salta los fotogramas hechos). PY = python con bpy
D="$(cd "$(dirname "$0")" && pwd)"; export D S="$D/../build/seq"
r(){ $PY "$D/escenas.py" $1 "$S" $2 $3 2>&1 | grep -E "RENDER|Error"; }; export -f r
printf '%s\n' "porcion 64 16" "aterriza 64 14" "nevera 75 32" "lista 60 40" "truco 54 10" "cazo 54 10" "hervir 54 10" "cuajada 54 10" "molde_v 54 10" "base 54 11" "aplastar 54 11" "lluvia 60 12" "cierre 64 14" | xargs -P 2 -I{} bash -c 'r $1' _ {}
