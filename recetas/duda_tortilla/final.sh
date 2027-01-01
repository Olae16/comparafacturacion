#!/bin/sh
# tras node render.cjs 4: mezcla, máster y copias del arranque
cd "$(dirname "$0")/.."; N=duda_tortilla; cp $N/build/video.mp4 $N/$N.mp4 && python3 $N/remezclar_voz.py $N ${1:--4} 200 $N/build/final.mp4 ${2:--7} && mv $N/build/final.mp4 $N/$N.mp4
F="ffmpeg -y -loglevel error"; $F -i $N/$N.mp4 -frames:v 1 $N/arranque.png; $F -i $N/arranque.png -vf scale=150:-1:flags=lanczos $N/arranque_150.png
python3 herramientas/medir_voz.py $N/$N.mp4
