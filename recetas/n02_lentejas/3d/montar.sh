#!/bin/bash
# vídeo final en 4 tramos a la vez, unidos sin recodificar, y mezcla con build.py --no-render (la voz ya está en caché)
cd "$(dirname "$0")/.."; N=$(python3 -c "import json;print(round(json.load(open('build/data.json'))['total']*30))"); Q=$(( (N+3)/4 )); rm -f build/tr*.mp4 build/l.txt
for i in 0 1 2 3; do a=$((i*Q)); b=$((a+Q)); [ $b -gt $N ] && b=$N; node 3d/render_tramos.cjs build/data.json build/tr$i.mp4 $a $b & echo "file tr$i.mp4" >> build/l.txt; done; wait
ffmpeg -y -loglevel error -f concat -i build/l.txt -c copy build/video.mp4 && cd ../plantilla && python3 build.py ../n02_lentejas --no-render && cd ../n02_lentejas && python3 remezclar_voz.py . -5 200 build/fin.mp4 && python3 ../herramientas/medir_voz.py build/fin.mp4; echo FIN
