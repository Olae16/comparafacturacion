#!/bin/sh
# fotogramas de prueba: sh pv.sh 0,0.5,1 [salida]
cd "$(dirname "$0")" && sh montar.sh >/dev/null && node render.cjs prev "$1" "${2:-build/pv}"
