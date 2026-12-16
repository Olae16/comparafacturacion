"""Tratamiento de la toma nueva del gancho, igual que las del feed de la merluza (../../retempo.py): la voz de Gonzalo Varela
se acelera con atempo 1,15 (mantiene el tono) y se escalan las marcas de tiempo. retempo.py no toca la sonoridad ni las
pausas, así que aquí tampoco.
tratar(origen.mp3, destino.mp3): lee origen.json y escribe destino.mp3 + destino.json (con las claves de caché del original).
"""
import json, subprocess
TEMPO = 1.15   # el del feed (voz/NN.json -> "tempo": 1.15)


def tratar(src, dst):
    meta = json.load(open(src[:-4] + '.json'))
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', src, '-af', f'atempo={TEMPO}', '-b:a', '128k', dst], check=True)
    meta = dict(meta); meta['words'] = [{'w': w['w'], 'start': round(w['start'] / TEMPO, 3), 'end': round(w['end'] / TEMPO, 3)} for w in meta['words']]
    meta['tempo'] = TEMPO
    json.dump(meta, open(dst[:-4] + '.json', 'w'), ensure_ascii=False, indent=1)
