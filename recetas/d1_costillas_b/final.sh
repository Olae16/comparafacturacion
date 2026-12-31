#!/bin/sh
# tras render.cjs en las dos carpetas: mezcla y máster UNA vez (en B) y la misma pista, copiada, en los dos MP4; luego el control
cd "$(dirname "$0")"; A=../d1_costillas_a; F="ffmpeg -y -loglevel error"
(cd ../plantilla && python3 build.py ../d1_costillas_b --no-render) && python3 remezclar_voz.py . ${1:--4} 200 build/final.mp4 ${2:--7}
$F -i build/final.mp4 -vn -c:a copy build/pista.m4a
$F -i build/video.mp4 -i build/pista.m4a -map 0:v -map 1:a -c copy -movflags +faststart d1_costillas_b.mp4
$F -i $A/build/video.mp4 -i build/pista.m4a -map 0:v -map 1:a -c copy -movflags +faststart $A/d1_costillas_a.mp4
for v in a b; do D=../d1_costillas_$v; M=$D/d1_costillas_$v.mp4
 (cd $D; $F -i d1_costillas_$v.mp4 -frames:v 1 arranque.png; $F -i arranque.png -vf scale=150:-1:flags=lanczos arranque_150.png; $F -i d1_costillas_$v.mp4 -vf "fps=2,scale=216:-1,tile=11x8" -frames:v 1 -q:v 3 control/bordes_cada_0.5s.jpg)
 echo "== $v"; ffprobe -v error -count_packets -show_entries stream=codec_type,width,height,r_frame_rate,nb_read_packets,duration -show_entries format=duration -of compact $M
 printf 'md5 pista '; ffmpeg -v error -i $M -map 0:a -c copy -f md5 -
 python3 ../herramientas/medir_voz.py $M; cp $D/pie.txt $D/publicacion.md; python3 ../herramientas/control_cifras.py $D; rm $D/publicacion.md
 ffmpeg -hide_banner -nostats -i $M -af ebur128=peak=true:framelog=quiet -f null - 2>&1 | grep -E " I:|Peak:"; ls -la $M; done
T="0 0.5 1 2 5 10 15 20 25 30 35 40"; for v in a b; do rm -f build/l_*.png; i=10; for t in $T; do $F -ss $t -i ../d1_costillas_$v/d1_costillas_$v.mp4 -frames:v 1 -vf scale=300:-1 build/l_$i.png; i=$((i+1)); done; montage build/l_*.png -tile 12x1 -geometry +4+4 build/fila_$v.png; done; convert build/fila_a.png build/fila_b.png -append control/lado_a_lado.png
convert $A/arranque_150.png arranque_150.png +append control/arranque_150_a_y_b.png
