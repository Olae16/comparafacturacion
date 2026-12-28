#!/bin/sh
# tras node render.cjs 4: monta, masteriza y saca el control (lo independiente, a la vez)
cd "$(dirname "$0")"; N=n03_codillo_dib; F="ffmpeg -y -loglevel error"
(cd ../plantilla && python3 build.py ../$N --no-render) && python3 remezclar_voz.py . -5 200 build/final.mp4 && cp build/final.mp4 $N.mp4 || exit 1
rm -f control/f*.jpg
python3 ../herramientas/medir_voz.py $N.mp4 > build/medir.txt 2>&1 &
($F -i $N.mp4 -frames:v 1 arranque.png; $F -i arranque.png -vf scale=150:-1:flags=lanczos arranque_150.png; $F -i arranque.png -vf scale=300:-1:flags=lanczos control/arranque_300.png) &
$F -i $N.mp4 -vf "fps=2,scale=180:-1,tile=16x10" -frames:v 1 -q:v 3 control/bordes_cada_0.5s.jpg &
$F -t 5 -i $N.mp4 -vf "fps=4,scale=216:-1,tile=10x2" -frames:v 1 -q:v 3 control/tira_0-5s.jpg &
wait
for t in 0 1 2 5 10 15 20 25 30 35 40 45 50 55 60 65 70 75; do $F -ss $t -i $N.mp4 -frames:v 1 -q:v 3 control/f$(printf %02d $t).jpg; done &
python3 - <<'P' &
import subprocess, numpy as np
raw=subprocess.check_output(['ffmpeg','-v','error','-i','n03_codillo_dib.mp4','-vf','fps=2','-f','rawvideo','-pix_fmt','gray','-']); A=np.frombuffer(raw,np.uint8).reshape(-1,1920,1080).astype(int)
d=lambda i,j: round(float(abs(A[i]-A[j]).mean()),1)
print('dif 0-1, 1-2, 0-2:',d(0,2),d(2,4),d(0,4),'| menor cambio en 1 s:',min((d(i,i+2),i/2) for i in range(len(A)-2)))
with open('control/bordes.txt','w') as f:
    for i,a in enumerate(A): f.write(f'{i/2:5.1f}s  salto entre la 1.ª y la 4.ª línea: izq {abs(a[:,0]-a[:,3]).max():3d} der {abs(a[:,-1]-a[:,-4]).max():3d} sup {abs(a[0]-a[3]).max():3d} inf {abs(a[-1]-a[-4]).max():3d}\n')
P
wait; cat build/medir.txt; ffprobe -v error -show_entries stream=width,height,r_frame_rate,codec_name,nb_frames -show_entries format=duration -of compact $N.mp4; ls -la $N.mp4
python3 ../herramientas/control_cifras.py ../$N
