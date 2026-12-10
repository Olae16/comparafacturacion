#!/usr/bin/env python3
"""Extra 13 · recorta la última frase de la escena 3 («Si ya viene congelado, eso que llevas ganado.») SIN gastar caracteres:
corta voz/03.mp3 tras «antes.» con las marcas de tiempo, y actualiza las claves de caché de las escenas 2, 3 y 4
(la clave depende del texto propio y del de las vecinas) para que build.py no vuelva a llamar a ElevenLabs.
La idea queda en pantalla, en el chip «¿ya viene congelado? Eso que ganas». Idempotente."""
import json, os, sys, subprocess, hashlib
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', 'plantilla')); sys.dont_write_bytecode = True
import build
FRASE = ' Si ya viene congelado, eso que llevas ganado.'
rp = os.path.join(HERE, 'receta.json'); R = json.load(open(rp)); sc = R['scenes']
if sc[2]['vo'].endswith(FRASE):
    sc[2]['vo'] = sc[2]['vo'][:-len(FRASE)]
    json.dump(R, open(rp, 'w'), ensure_ascii=False, indent=2)
    mp3 = os.path.join(HERE, 'voz', '03.mp3'); js = mp3[:-4] + '.json'; meta = json.load(open(js))
    n = len(sc[2]['vo'].split()); end = meta['words'][n - 1]['end'] + 0.22
    tmp = mp3 + '.tmp.mp3'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', mp3, '-t', f'{end:.3f}', '-af', f'afade=t=out:st={end - .08:.3f}:d=0.08', '-b:a', '128k', tmp], check=True)
    os.replace(tmp, mp3); meta['words'] = meta['words'][:n]; meta['vo'] = sc[2]['vo']; meta['recortada'] = FRASE.strip()
    json.dump(meta, open(js, 'w'), ensure_ascii=False, indent=1)
vid = R['voice']['id']; S = {**build.SETTINGS, **R['voice'].get('settings', {})}
for i in (1, 2, 3):
    js = os.path.join(HERE, 'voz', f'{i+1:02d}.json'); meta = json.load(open(js))
    meta['key'] = hashlib.sha1(json.dumps([vid, sc[i]['vo'], sc[i-1]['vo'], sc[i+1]['vo'], build.MODEL, S]).encode()).hexdigest(); meta['vo'] = sc[i]['vo']
    json.dump(meta, open(js, 'w'), ensure_ascii=False, indent=1)
print('ok', len(' '.join(s['vo'] for s in sc).split()), 'palabras')
