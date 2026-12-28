#!/bin/sh
# hoja de prueba: ctl.sh t1,t2,... columnas ancho
sh montar.sh; python3 datos.py >/dev/null; rm -f build/h_*.png
for i in 0 1 2 3; do L=$(python3 -c "print(','.join('$1'.split(',')[$i::4]))"); [ -n "$L" ] && node render.cjs prev $L build/h & done; wait
python3 - "$1" $2 $3 <<'P'
import sys; from PIL import Image
T=sys.argv[1].split(','); c=int(sys.argv[2]); w=int(sys.argv[3]); h=w*16//9; n=len(T); S=Image.new('RGB',(c*w,-(-n//c)*h))
for i,t in enumerate(T): S.paste(Image.open(f'build/h_{float(t):g}.png').convert('RGB').resize((w,h),Image.LANCZOS),(i%c*w,i//c*h))
S.save('build/x.png')
P
