#!/bin/sh
# hoja de fotogramas: sh hoja.sh 0,1,2 salida.png [ancho de cada uno]
cd "$(dirname "$0")"; set -- "$(echo "$1" | sed 's/\.0\b//g')" "$2" "$3"; rm -f build/h_*.png; sh montar.sh >/dev/null
echo "$1" | tr , '\n' | awk '{f[(NR-1)%4]=f[(NR-1)%4] (f[(NR-1)%4]?",":"") $1} END{for(i in f)print f[i]}' | xargs -P4 -I{} node render.cjs prev {} build/h
L=$(for t in $(echo "$1" | tr , ' '); do printf -- '-i build/h_%s.png ' "$t"; done); N=$(echo "$1" | tr , '\n' | wc -l)
ffmpeg -y -loglevel error $L -filter_complex "$(for i in $(seq 0 $((N-1))); do printf '[%s]scale=%s:-1[v%s];' $i ${3:-330} $i; done)$(for i in $(seq 0 $((N-1))); do printf '[v%s]' $i; done)hstack=$N" "$2"
