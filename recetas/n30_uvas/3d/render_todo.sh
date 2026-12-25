#!/bin/bash
# n30 · renderiza todas las secuencias (se puede reanudar: salta los fotogramas hechos). PY = python con bpy y scipy
D="$(cd "$(dirname "$0")" && pwd)"; S="$D/../build/seq"
r(){ $PY "$D/escenas.py" $1 "$S" $2 $3 2>&1; }
r manos 75 18; r heroe 80 22; r ninos 60 18; r nevera 60 18; r guardar 60 18; r clip 60 18; r tirar 60 18; r servir 60 18; r hielo 60 18; r escaldar 60 18
