#!/bin/sh
# de principio a fin sin gastar voz: dibujo, render en 4 tramos, audio y control
cd "$(dirname "$0")" && sh montar.sh && node render.cjs 4 && python3 ../plantilla/build.py . --no-render && python3 remezclar_voz.py . -4 200 build/remez.mp4 && cp build/remez.mp4 plato_arroz_blanco.mp4 && python3 control/hacer_control.py && node control/hacer_platos.cjs
