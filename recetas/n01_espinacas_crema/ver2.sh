# ver2.sh t1,t2… salida: fotogramas de prueba en fila
python3 - <<'P'
import json
d=json.load(open('build/data.json'));d['customJS']=open('custom.js').read();d['customCSS']=open('custom.css').read();json.dump(d,open('build/data.json','w'),ensure_ascii=False)
P
rm -f build/q_t*.jpg; node ../plantilla/render.cjs build/data.json build/q.mp4 30 --preview $1
python3 - $1 $2 <<'P'
import sys;from PIL import Image
I=[Image.open(f'build/q_t{float(t):g}.jpg').resize((432,768)) for t in sys.argv[1].split(',')]
B=Image.new('RGB',(432*min(6,len(I)),768*(-(-len(I)//6))))
for k,i in enumerate(I):B.paste(i,(k%6*432,k//6*768))
B.save(sys.argv[2])
P
