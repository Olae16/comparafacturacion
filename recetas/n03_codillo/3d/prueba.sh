#!/bin/bash
# unos cuantos fotogramas de cada escena, en pequeño, para revisar antes de calcular
cd "$(dirname "$0")"; rm -f ../build/p/*; printf '%s\n' "$@" | xargs -P 4 -L1 bash -c 'HILOS=1 timeout 170 python3 escenas.py $0 ../build/p ${P:-28} 6 $1 2>&1 | grep -E "FOTO|Error|line" | grep -v CUEW'
