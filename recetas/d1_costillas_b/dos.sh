#!/bin/sh
# vista previa de las dos: sh dos.sh "t1,t2" ancho  (arriba A, abajo B)
cd "$(dirname "$0")"; sh sync.sh; n=$(echo "$1" | tr ',' '\n' | wc -l); sh ../d1_costillas_a/pv.sh "$1" $n $2 & sh pv.sh "$1" $n $2; wait; convert ../d1_costillas_a/build/m.jpg build/m.jpg -append build/dos.jpg
