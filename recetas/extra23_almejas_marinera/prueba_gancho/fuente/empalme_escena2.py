#!/usr/bin/env python3
"""Escena 2 neutra (igual en A–D). La voz del feed dice «Almejas a la marinera. El error: no purgarlas; aunque vengan
limpias, pueden traer arena.», y «El error» adelanta el gancho B. Se sustituye SOLO «El error: no purgarlas;» por
«Primero, púrgalas;» (una toma nueva de 18 caracteres, misma voz y ajustes, con la frase anterior y la siguiente como
contexto) y se empalma con la toma del feed: [0 – 1,70 s] + toma nueva (sin silencios de los extremos) + [3,91 s – fin].
Los cortes caen en las pausas (1,393–2,032 s y 3,820–4,005 s), con fundidos de 30 ms.

uso: python3 empalme_escena2.py [--voz-seca]     (escribe voz_comun/02.mp3, voz_comun/02.json y voz_comun/pieza_02.*)
"""
import os, sys, json, subprocess, importlib.util
HERE = os.path.dirname(os.path.abspath(__file__))
BASE = os.path.abspath(os.path.join(HERE, '..', '..'))
OUT = os.path.join(HERE, 'voz_comun'); os.makedirs(OUT, exist_ok=True)
spec = importlib.util.spec_from_file_location('build', os.path.join(BASE, '..', 'plantilla', 'build.py'))
B = importlib.util.module_from_spec(spec); spec.loader.exec_module(B)
B.DRY = '--voz-seca' in sys.argv
R = json.load(open(os.path.join(BASE, 'receta.json')))
TXT, PREV, NEXT = 'Primero, púrgalas;', 'Almejas a la marinera.', 'aunque vengan limpias, pueden traer arena.'
piece = os.path.join(OUT, 'pieza_02.mp3')
meta, new = B.tts(R['voice']['id'], TXT, PREV, NEXT, piece, piece.replace('.mp3', '.json'), {**B.SETTINGS, **R['voice']['settings']})
print(f"{'se gastarían' if B.DRY else 'gastados'}: {meta['chars'] if new else 0} caracteres")
if B.DRY: sys.exit()

CUT1, CUT2 = 1.70, 3.91
orig = os.path.join(BASE, 'voz', '02.mp3'); W = json.load(open(os.path.join(BASE, 'voz', '02.json')))['words']
ws = meta['words']; p0, p1 = max(0, ws[0]['start'] - .03), ws[-1]['end'] + .12
tmp = lambda n: os.path.join(OUT, f'_t{n}.wav')
sh = lambda *a: subprocess.run(['ffmpeg', '-v', 'error', '-y', *a], check=True)
sh('-i', orig, '-af', f'atrim=0:{CUT1},afade=t=out:st={CUT1 - .03}:d=0.03', '-ar', '44100', '-ac', '1', tmp(1))
sh('-i', piece, '-af', f'atrim={p0}:{p1},asetpts=PTS-STARTPTS,afade=t=in:d=0.02,afade=t=out:st={p1 - p0 - .03}:d=0.03', '-ar', '44100', '-ac', '1', tmp(2))
sh('-i', orig, '-af', f'atrim={CUT2},asetpts=PTS-STARTPTS,afade=t=in:d=0.03', '-ar', '44100', '-ac', '1', tmp(3))
sh('-i', tmp(1), '-i', tmp(2), '-i', tmp(3), '-filter_complex', '[0][1][2]concat=n=3:v=0:a=1', '-c:a', 'libmp3lame', '-b:a', '128k', os.path.join(OUT, '02.mp3'))
for n in (1, 2, 3): os.remove(tmp(n))
d2 = p1 - p0
words = [w for w in W if w['end'] <= CUT1] + [{'w': w['w'], 'start': round(CUT1 + w['start'] - p0, 3), 'end': round(CUT1 + w['end'] - p0, 3)} for w in ws] \
        + [{'w': w['w'], 'start': round(CUT1 + d2 + w['start'] - CUT2, 3), 'end': round(CUT1 + d2 + w['end'] - CUT2, 3)} for w in W if w['start'] >= CUT2]
txt = 'Almejas a la marinera. Primero, púrgalas; aunque vengan limpias, pueden traer arena.'
key, tkey = B.cache_keys(R['voice']['id'], txt, '', '', {**B.SETTINGS, **R['voice']['settings']})
json.dump({'key': key, 'tkey': tkey, 'words': words, 'chars': 0, 'empalme': {'feed': '02.mp3', 'pieza': 'pieza_02.mp3', 'cortes': [CUT1, CUT2]}},
          open(os.path.join(OUT, '02.json'), 'w'), ensure_ascii=False, indent=1)
print(' '.join(w['w'] for w in words))
