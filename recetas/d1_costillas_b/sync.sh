#!/bin/sh
# copia a la versión A todo lo que tiene que ser idéntico (todo menos src/b_dibujo.js y el slug)
cd "$(dirname "$0")"; A=../d1_costillas_a; cp custom.css datos.py render.cjs montar.sh pv.sh $A/; cp src/a_comun.js src/c_escenas.js $A/src/; cp voz/* $A/voz/; sed 's/d1_costillas_b/d1_costillas_a/' receta.json > $A/receta.json; sh montar.sh; sh $A/montar.sh
