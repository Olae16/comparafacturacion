#!/bin/sh
# tras node render.cjs en las DOS carpetas: un solo máster de audio (con la imagen de A) y la misma pista copiada en los dos MP4
cd "$(dirname "$0")/.."; A=d2_pollo_asado_a; B=d2_pollo_asado_b; F="ffmpeg -y -loglevel error"
(cd plantilla && python3 build.py ../$A --no-render) && python3 $A/remezclar_voz.py $A -4 200 $A/build/final.mp4 -7 && $F -i $A/build/final.mp4 -vn -c:a copy $A/build/master.m4a
for D in $A $B; do $F -i $D/build/video.mp4 -i $A/build/master.m4a -map 0:v -map 1:a -c copy -movflags +faststart $D/$D.mp4; $F -i $D/$D.mp4 -frames:v 1 $D/arranque.png; $F -i $D/arranque.png -vf scale=150:-1:flags=lanczos $D/arranque_150.png; done
