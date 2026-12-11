#!/usr/bin/env python3
"""Día 22 · utilidad local: regenera con ElevenLabs solo las escenas cuyo texto cambió y, en las vecinas
(texto igual, contexto distinto), actualiza la clave de caché sin regenerar, para que build.py no gaste de nuevo."""
import json, os, sys, hashlib
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', 'plantilla')); sys.dont_write_bytecode = True
import build
R = json.load(open(os.path.join(HERE, 'receta.json')))
sc = R['scenes']; vid = R['voice']['id']; S = {**build.SETTINGS, **R['voice'].get('settings', {})}
spent = 0
for i, s in enumerate(sc):
    prev = sc[i-1]['vo'] if i else ''; nxt = sc[i+1]['vo'] if i + 1 < len(sc) else ''
    mp3 = os.path.join(HERE, 'voz', f'{i+1:02d}.mp3'); js = mp3[:-4] + '.json'
    key = hashlib.sha1(json.dumps([vid, s['vo'], prev, nxt, build.MODEL, S]).encode()).hexdigest()
    meta = json.load(open(js)) if os.path.exists(js) else None
    if meta and meta.get('key') == key: continue
    if meta and meta.get('text', None) is None:
        # el json no guarda el texto: se compara por número de caracteres y palabras
        same = meta['chars'] == len(s['vo']) and [w['w'] for w in meta['words']] == s['vo'].split()
    else: same = False
    if same:
        meta['key'] = key; json.dump(meta, open(js, 'w'), ensure_ascii=False, indent=1); print(f'{i+1:02d}: clave actualizada (sin gastar)')
    else:
        os.remove(js); m, new = build.tts(vid, s['vo'], prev, nxt, mp3, js, S); spent += m['chars']; print(f'{i+1:02d}: regenerada ({m["chars"]} car)')
print('caracteres gastados:', spent)
