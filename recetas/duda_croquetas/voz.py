"""solo la voz, con la caché de build.py: python3 voz.py"""
import json,sys; sys.path.insert(0,'../plantilla'); sys.dont_write_bytecode=True; import build
R=json.load(open('receta.json')); sc=R['scenes']; n=0
for i,s in enumerate(sc):
    m=f'voz/{i+1:02d}'; meta,new=build.tts(R['voice']['id'],s['vo'],sc[i-1]['vo'] if i else '',sc[i+1]['vo'] if i+1<len(sc) else '',m+'.mp3',m+'.json',{**build.SETTINGS,**R['voice']['settings']}); n+=meta['chars'] if new else 0
    print(i+1,build.dur(m+'.mp3'),' '.join(f"{w['w']}@{w['start']:.2f}" for w in meta['words']))
print('gastados',n)
