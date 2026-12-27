# control/pv.sh t1,t2,… → build/pv.png
cd "$(dirname "$0")/.."; python3 - <<'P'
import json
d=json.load(open('build/data.json'));r=json.load(open('receta.json'))
for a,b in zip(d['scenes'],r['scenes']):
    for k in ('title','badge','sub','chips','titleSize'):
        if k in b:a[k]=b[k]
d['customJS']=open('custom.js').read();d['customCSS']=open('custom.css').read();json.dump(d,open('build/data.json','w'),ensure_ascii=False)
P
rm -f build/pv_t*.jpg build/pv*_t*; node ../plantilla/render.cjs build/data.json build/pv.mp4 30 --preview $1
python3 - <<'P'
import glob,re
from PIL import Image
f=sorted(glob.glob('build/pv_t*'),key=lambda x:float(re.search(r'_t([\d.]+?)\.(jpg|png)',x)[1]));n=len(f);c=min(n,5);R=(n+c-1)//c
o=Image.new('RGB',(400*c,711*R))
for i,x in enumerate(f):o.paste(Image.open(x).convert('RGB').resize((400,711)),(400*(i%c),711*(i//c)))
o.save('build/pv.png');print(f)
P
