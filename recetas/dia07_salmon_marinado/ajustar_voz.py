#!/usr/bin/env python3
"""Ajuste local de la voz del día 7 (sin gastar caracteres de ElevenLabs).

La voz Gloria hace pausas de 0,55-0,7 s en cada signo de puntuación y el reel salía de 142 s.
Este script, sobre los mp3 ya generados en voz/ (originales guardados en voz/orig/):
  1. acorta cada silencio interior a PAUSA segundos,
  2. acelera TEMPO veces sin cambiar el tono (atempo),
  3. reescribe las marcas de tiempo de cada palabra en voz/NN.json (se conserva la "key" de caché,
     así build.py reutiliza estos archivos y no vuelve a llamar a la API).
Uso: python3 ajustar_voz.py   (idempotente: siempre parte de voz/orig/)
"""
import json, os, shutil, subprocess, re, numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.join(HERE, 'voz'); O = os.path.join(V, 'orig')
PAUSA, TEMPO, SR = 0.26, 1.12, 44100
os.makedirs(O, exist_ok=True)
for f in sorted(x for x in os.listdir(V) if x.endswith('.mp3')):
    n = f[:-4]
    for ext in ('.mp3', '.json'):
        if not os.path.exists(os.path.join(O, n + ext)): shutil.copy(os.path.join(V, n + ext), os.path.join(O, n + ext))
    src = os.path.join(O, f); meta = json.load(open(os.path.join(O, n + '.json')))
    pcm = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-f', 's16le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout, dtype='<i2')
    log = subprocess.run(['ffmpeg', '-i', src, '-af', 'silencedetect=n=-40dB:d=0.3', '-f', 'null', '-'], capture_output=True, text=True).stderr
    st = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', log)]; en = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', log)]
    last = meta['words'][-1]['end']
    cuts = []  # (start, end) of removed audio
    for a, b in zip(st, en):
        if a <= 0.05 or b >= last: continue  # only interior pauses
        if b - a > PAUSA: m = (a + b) / 2; cuts.append((m - (b - a - PAUSA) / 2, m + (b - a - PAUSA) / 2))
    keep = np.ones(len(pcm), bool)
    for a, b in cuts: keep[int(a * SR):int(b * SR)] = False
    out = pcm[keep]
    tmp = os.path.join(V, n + '.tmp.wav')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-', tmp], input=out.tobytes(), check=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', tmp, '-af', f'atempo={TEMPO}', '-ar', str(SR), '-b:a', '128k', os.path.join(V, f)], check=True)
    os.remove(tmp)
    def mp(t): return (t - sum(min(max(t - a, 0), b - a) for a, b in cuts)) / TEMPO
    meta['words'] = [{'w': w['w'], 'start': round(mp(w['start']), 3), 'end': round(mp(w['end']), 3)} for w in meta['words']]
    meta['ajuste'] = {'pausa': PAUSA, 'tempo': TEMPO, 'recortes': len(cuts)}
    json.dump(meta, open(os.path.join(V, n + '.json'), 'w'), ensure_ascii=False, indent=1)
    print(n, f"{len(pcm)/SR:.2f}s -> {len(out)/SR/TEMPO:.2f}s ({len(cuts)} pausas)")
