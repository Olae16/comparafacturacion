#!/bin/sh
# custom.js = util + dibujo + escenas; datos; fotogramas; audio; máster; capturas
cd "$(dirname "$0")"; set -e; N=duda_croquetas
cat util.js dibujo.js escenas.js > custom.js; python3 gen.py; python3 datos.py; node render.cjs 4
(cd ../plantilla && python3 build.py ../$N --no-render); python3 remezclar_voz.py . ${1:--4} 200 build/final.mp4 ${2:--7}; cp build/final.mp4 $N.mp4
ffmpeg -y -loglevel error -i $N.mp4 -frames:v 1 arranque.png; ffmpeg -y -loglevel error -i arranque.png -vf scale=150:-1:flags=lanczos arranque_150.png
python3 ../herramientas/medir_voz.py $N.mp4
