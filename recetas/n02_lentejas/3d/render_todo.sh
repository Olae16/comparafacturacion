#!/bin/bash
# n02 lentejas · renderiza todas las secuencias, 4 a la vez (se puede reanudar: salta los fotogramas hechos)
D="$(cd "$(dirname "$0")" && pwd)"; S="$D/../build/seq"; export D S
[ $# = 0 ] && set -- heroe detalle error1 triturar volver error2 agua sofrito pimenton pardina suave error3 giro reposo cierre
printf '%s\n' "$@" | xargs -P 4 -I{} bash -c 'HILOS=${HILOS:-2} python3 "$D/escenas.py" {} "$S" ${PCT:-62} ${SPP:-5} 2>&1 | grep --line-buffered -E "FOTO|Error" | grep --line-buffered -v CUEW'
