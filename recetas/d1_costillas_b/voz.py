"""genera (una sola vez) las tomas de voz: python3 voz.py"""
import json, os, sys
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H + '/../plantilla'); sys.dont_write_bytecode = True; import build
R = json.load(open(H + '/receta.json')); sc = R['scenes']; g = 0
for i, s in enumerate(sc):
    m = f'{H}/voz/{i+1:02d}'
    a, n = build.tts(R['voice']['id'], s['vo'], sc[i-1]['vo'] if i else '', sc[i+1]['vo'] if i + 1 < len(sc) else '', m + '.mp3', m + '.json', {**build.SETTINGS, **R['voice']['settings']}); g += a['chars'] if n else 0
    print(i + 1, round(build.dur(m + '.mp3'), 2), [(w['w'], round(w['start'], 2)) for w in a['words']])
print('caracteres gastados', g)
