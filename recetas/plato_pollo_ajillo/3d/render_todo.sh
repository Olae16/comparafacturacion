#!/bin/bash
# renderiza las secuencias (se puede reanudar: salta los fotogramas hechos)
D="$(cd "$(dirname "$0")" && pwd)"; mkdir -p "$D/../build"; S="$(cd "$D/../build" && pwd)/seq"; export D S
printf '%s\n' "heroe 72 14" "detalle 62 12" "tapar 50 9" "ajo 50 9" "vino 50 9" "dorar 50 9" "cierre 55 10" "secar 50 9" "quemado 50 9" | xargs -P 4 -L1 bash -c 'python3 "$D/escenas.py" $0 "$S" $1 $2 2>&1 | grep --line-buffered -E "FOTO|Error:"'
