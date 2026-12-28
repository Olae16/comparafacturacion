#!/bin/sh
# tras node render.cjs 4: monta, masteriza y saca el control (lo independiente, a la vez)
cd "$(dirname "$0")"; N=n02_cachopines_dib
(cd ../plantilla && python3 build.py ../$N --no-render) && python3 remezclar_voz.py . -5 200 build/final.mp4 && cp build/final.mp4 $N.mp4
F="ffmpeg -y -loglevel error"; rm -f control/f*.jpg
python3 ../herramientas/medir_voz.py $N.mp4 > build/medir.txt 2>&1 &
($F -i $N.mp4 -frames:v 1 arranque.png; $F -i arranque.png -vf scale=150:-1:flags=lanczos arranque_150.png) &
$F -i $N.mp4 -vf "fps=2,scale=216:-1,tile=14x7" -frames:v 1 -q:v 3 control/bordes_cada_0.5s.jpg &
$F -t 5 -i $N.mp4 -vf "fps=2,scale=270:-1,tile=10x1" -frames:v 1 -q:v 3 control/tira_0-5s.jpg &
(for t in 0 1 2 5 10 15 20 25 30 35 40 45; do $F -ss $t -i $N.mp4 -frames:v 1 -q:v 3 control/f$(printf %02d $t).jpg; done) &
python3 - <<'P' &
import subprocess as s
g=[s.run(['ffmpeg','-loglevel','error','-ss',str(t),'-i','n02_cachopines_dib.mp4','-frames:v','1','-vf','scale=270:480,format=gray','-f','rawvideo','-'],capture_output=True).stdout for t in (0,1,2)]
d=lambda a,b:round(sum(abs(x-y) for x,y in zip(a,b))/len(a),1); print('dif 0-1,1-2,0-2:',d(g[0],g[1]),d(g[1],g[2]),d(g[0],g[2]))
P
wait; cat build/medir.txt; ffprobe -v error -show_entries stream=width,height,r_frame_rate,codec_name -show_entries format=duration -of compact $N.mp4; ls -la $N.mp4
F="ffmpeg -y -loglevel error"; $F -ss 2.9 -i $N.mp4 -frames:v 1 portada.png & $F -i arranque.png -vf scale=300:-1:flags=lanczos control/arranque_300.png & wait
python3 - <<'P'
import subprocess, numpy as np
raw=subprocess.check_output(['ffmpeg','-v','error','-i','n02_cachopines_dib.mp4','-vf','fps=2','-f','rawvideo','-pix_fmt','gray','-']); A=np.frombuffer(raw,np.uint8).reshape(-1,1920,1080).astype(int)
with open('control/bordes.txt','w') as f:
    for i,a in enumerate(A): f.write(f'{i/2:5.1f}s  salto entre la 1.ª y la 4.ª línea: izq {abs(a[:,0]-a[:,3]).max():3d} der {abs(a[:,-1]-a[:,-4]).max():3d} sup {abs(a[0]-a[3]).max():3d} inf {abs(a[-1]-a[-4]).max():3d}\n')
P
python3 ../herramientas/control_cifras.py . ; python3 ../herramientas/control_cifras.py ../$N
