#!/bin/sh
# cambia solo la imagen (build/video.mp4) y copia tal cual la pista de audio del mp4 que ya había
cd "$(dirname "$0")"; N=duda_tortilla; ffmpeg -y -loglevel error -i build/video.mp4 -i $N.mp4 -map 0:v -map 1:a -c copy -movflags +faststart build/nuevo.mp4 && mv build/nuevo.mp4 $N.mp4
ffmpeg -y -loglevel error -i $N.mp4 -frames:v 1 arranque.png; ffmpeg -y -loglevel error -i arranque.png -vf scale=150:-1:flags=lanczos arranque_150.png
