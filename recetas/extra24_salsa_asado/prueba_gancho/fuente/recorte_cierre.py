#!/usr/bin/env python3
"""Cierre sin fechas (igual en A–D). La voz del feed dice «Para el cordero del día once o el cochinillo del veintiuno.
Guarda el vídeo: las cantidades, en la descripción.»; las fechas no valen para reels de prueba. Se quita SOLO la primera
frase recortando la toma del feed en la pausa (3,158–3,506 s): se queda desde 3,40 s, con fundido de entrada de 30 ms.
Sin llamar a ElevenLabs (0 caracteres).

uso: python3 recorte_cierre.py      (escribe voz_comun/09.mp3 y voz_comun/09.json)
"""
import os, json, subprocess
HERE = os.path.dirname(os.path.abspath(__file__))
BASE = os.path.abspath(os.path.join(HERE, '..', '..'))
OUT = os.path.join(HERE, 'voz_comun'); os.makedirs(OUT, exist_ok=True)
CUT = 3.40
src = os.path.join(BASE, 'voz', '09.mp3'); J = json.load(open(os.path.join(BASE, 'voz', '09.json')))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-af', f'atrim={CUT},asetpts=PTS-STARTPTS,afade=t=in:d=0.03',
                '-c:a', 'libmp3lame', '-b:a', '128k', os.path.join(OUT, '09.mp3')], check=True)
words = [{'w': w['w'], 'start': round(w['start'] - CUT, 3), 'end': round(w['end'] - CUT, 3)} for w in J['words'] if w['start'] >= CUT]
json.dump({'key': J['key'], 'words': words, 'chars': 0, 'recorte': {'feed': '09.mp3', 'desde': CUT}},
          open(os.path.join(OUT, '09.json'), 'w'), ensure_ascii=False, indent=1)
print(' '.join(w['w'] for w in words))
