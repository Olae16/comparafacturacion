#!/bin/bash
# vídeo final: fotogramas por tramos en paralelo → build/video.mp4 → voz, música, máster. Uso: bash 3d/montar.sh (tras secuencias.py)
set -e; cd "$(dirname "$0")/.."
python3 - <<'P'
import json
d=json.load(open('build/data.json'));d['customJS']=open('custom.js').read();d['customCSS']=open('custom.css').read();json.dump(d,open('build/data.json','w'),ensure_ascii=False)
P
N=$(python3 -c "import json;print(round(json.load(open('build/data.json'))['total']*30))"); T=8; rm -f build/tr_*.mp4 build/lista.txt
for i in $(seq 0 $((T-1))); do echo "file tr_$i.mp4" >> build/lista.txt; echo "$i $((N*i/T)) $((N*(i+1)/T))"; done | xargs -P 4 -L 1 bash -c 'node 3d/render_tramos.cjs build/data.json build/tr_$0.mp4 $1 $2'
ffmpeg -y -v error -f concat -i build/lista.txt -c copy build/video.mp4
echo "fotogramas: $N / $(ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 build/video.mp4)"
