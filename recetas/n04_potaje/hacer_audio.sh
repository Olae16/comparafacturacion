#!/bin/sh
# mezcla y máster (0 caracteres si voz/ no cambia): sh hacer_audio.sh
cd "$(dirname "$0")" && python3 ../plantilla/build.py . --no-render && python3 remezclar_voz.py . -5 200 build/mezcla.mp4 && cp build/mezcla.mp4 n04_potaje.mp4 && python3 ../herramientas/medir_voz.py n04_potaje.mp4 && ffmpeg -hide_banner -nostats -i n04_potaje.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -E 'I:|Peak:'
