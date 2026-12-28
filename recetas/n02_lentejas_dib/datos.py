"""build/data.json sin gastar voz: python3 datos.py"""
import json, os, sys, hashlib
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H + '/../plantilla'); sys.dont_write_bytecode = True; import build
R = json.load(open(H + '/receta.json')); tm = R['timing']; t = 0; sc = R['scenes']
for i, s in enumerate(sc):
    m = f'{H}/voz/{i+1:02d}'; l = tm['hookLead'] if i == 0 else tm['lead']; s['start'] = round(t, 3); s['voStart'] = round(t + l, 3)
    s['words'] = [{'w': w['w'], 'start': round(t + l + w['start'], 3), 'end': round(t + l + w['end'], 3)} for w in json.load(open(m + '.json'))['words']]
    t += max(l + build.dur(m + '.mp3') + (tm['tail'] if i + 1 < len(sc) else tm['endTail']), s.get('minDur', 0)); s['end'] = round(t, 3)
R['total'] = round(t, 3); R['customJS'] = open(H + '/custom.js').read(); R['customCSS'] = open(H + '/custom.css').read(); os.makedirs(H + '/build', exist_ok=True); json.dump(R, open(H + '/build/data.json', 'w'), ensure_ascii=False); print(t)
