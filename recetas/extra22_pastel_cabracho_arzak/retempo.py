#!/usr/bin/env python3
"""Extra 22 (pastel de cabracho) · copia de retempo.py del extra 16 (presa a la naranja): utilidad local (no gasta caracteres salvo en escenas cuyo texto cambió).
1) Regenera con ElevenLabs solo las escenas cuyo texto cambió (vía plantilla/build.tts).
2) En escenas sin cambios cuyo contexto (texto vecino) cambió, actualiza la clave de caché sin regenerar.
3) Acelera la voz con atempo (mantiene el tono) y escala las marcas de tiempo. Idempotente.
Motivo: mismos ajustes que el extra 16 (atempo 1.15) y build.py no admite tempo por receta."""
import json, os, sys, subprocess, hashlib
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', 'plantilla'))
sys.dont_write_bytecode = True
import build
TEMPO = float(sys.argv[1]) if len(sys.argv) > 1 else 1.15
R = json.load(open(os.path.join(HERE, 'receta.json')))
sc = R['scenes']; vid = R['voice']['id']; S = {**build.SETTINGS, **R['voice'].get('settings', {})}
spent = 0
for i, s in enumerate(sc):
    prev = sc[i-1]['vo'] if i else ''; nxt = sc[i+1]['vo'] if i + 1 < len(sc) else ''
    mp3 = os.path.join(HERE, 'voz', f'{i+1:02d}.mp3'); js = mp3[:-4] + '.json'
    key = hashlib.sha1(json.dumps([vid, s['vo'], prev, nxt, build.MODEL, S]).encode()).hexdigest()
    meta = json.load(open(js)) if os.path.exists(js) else None
    if meta and meta['key'] != key and meta.get('vo') == s['vo']:
        meta['key'] = key; json.dump(meta, open(js, 'w'), ensure_ascii=False, indent=1); continue
    if meta and meta['key'] == key: continue
    meta, new = build.tts(vid, s['vo'], prev, nxt, mp3, js, S)
    if new: spent += meta['chars']
for i, s in enumerate(sc):
    mp3 = os.path.join(HERE, 'voz', f'{i+1:02d}.mp3'); js = mp3[:-4] + '.json'
    meta = json.load(open(js)); meta['vo'] = s['vo']
    if meta.get('tempo') != TEMPO:
        f = TEMPO / meta.get('tempo', 1.0)
        tmp = mp3 + '.tmp.mp3'
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', mp3, '-af', f'atempo={f}', '-b:a', '128k', tmp], check=True)
        os.replace(tmp, mp3)
        for w in meta['words']: w['start'] = round(w['start'] / f, 3); w['end'] = round(w['end'] / f, 3)
        meta['tempo'] = TEMPO
    json.dump(meta, open(js, 'w'), ensure_ascii=False, indent=1)
print('caracteres nuevos:', spent)
