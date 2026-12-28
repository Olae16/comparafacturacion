#!/bin/bash
# mezcla, controles y fotogramas de la entrega (con build/video.mp4 ya hecho)
cd "$(dirname "$0")/.." && S=n31_suquet_dib && cp build/video.mp4 $S.mp4 && python3 remezclar_voz.py . -4 200 build/final.mp4 && mv build/final.mp4 $S.mp4
python3 ../herramientas/medir_voz.py $S.mp4 & (cd ../.. && python3 recetas/herramientas/control_cifras.py recetas/$S) &
for t in 0 1 2 $(seq 5 5 85); do ffmpeg -y -loglevel error -ss $t -i $S.mp4 -frames:v 1 control/f_$(printf %04.1f $t)s.png; done &
ffmpeg -y -loglevel error -i $S.mp4 -vf "fps=2,scale=150:-1,tile=18x10" -frames:v 1 control/bordes_cada_0.5s.jpg &
ffmpeg -y -loglevel error -t 5 -i $S.mp4 -vf "fps=2,scale=216:-1,tile=10x1" -frames:v 1 control/tira_0-5s.jpg & wait
cp control/f_00.0s.png arranque.png; convert arranque.png -resize 150x arranque_150.png; convert arranque.png -resize 300x control/arranque_300.png
for p in "0 1" "1 2" "0 2"; do set -- $p; echo "$1->$2 $(compare -metric MAE <(convert control/f_0$1.0s.png -colorspace gray png:-) <(convert control/f_0$2.0s.png -colorspace gray png:-) null: 2>&1)"; done
ffprobe -v error -show_entries format=duration,size -show_entries stream=codec_name,width,height,r_frame_rate -of compact $S.mp4
