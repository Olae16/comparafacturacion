#!/bin/bash
# n31 · renderiza todas las secuencias, 3 a la vez (se puede reanudar: salta los fotogramas hechos). PY = python con bpy
D="$(cd "$(dirname "$0")" && pwd)"; S="$D/../build/seq"; export D S PY
[ $# = 0 ] && set -- heroe rape detalle punto barco sofa error pata pez cocer patb picada echar sofb vaiven reposo giro cierre
printf '%s\n' "$@" | xargs -P 3 -I{} bash -c '$PY "$D/escenas.py" {} "$S" ${PCT:-54} ${SPP:-8} 2>&1 | grep --line-buffered -E "FOTO|Error" | grep --line-buffered -v CUEW'
