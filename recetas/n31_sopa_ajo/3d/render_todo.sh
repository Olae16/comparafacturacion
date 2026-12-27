#!/bin/bash
# n31 sopa de ajo · renderiza todas las secuencias, 4 a la vez (se puede reanudar: salta los fotogramas hechos)
D="$(cd "$(dirname "$0")" && pwd)"; S="$D/../build/seq"; export D S
[ $# = 0 ] && set -- heroe detalle no si ajo pan pimenton caldo huevos giro cierre
printf '%s\n' "$@" | xargs -P 4 -I{} bash -c 'python3 "$D/escenas.py" {} "$S" ${PCT:-75} ${SPP:-12} 2>&1 | grep --line-buffered -E "FOTO|Error" | grep --line-buffered -v CUEW'
