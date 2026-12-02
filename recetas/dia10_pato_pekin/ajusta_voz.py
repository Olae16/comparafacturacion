#!/usr/bin/env python3
"""Ajuste local de la locución (sin gastar caracteres de ElevenLabs).
Parte de voz/orig/*.mp3 + .json, acorta pausas largas entre palabras a MAXGAP s y acelera con atempo.
Escribe voz/NN.mp3 y voz/NN.json con las marcas de tiempo recalculadas (misma "key": build.py los reutiliza).
uso: python3 ajusta_voz.py [tempo=1.12] [maxgap=0.30]"""
import json, os, subprocess, sys, glob
import numpy as np
SR = 44100
TEMPO = float(sys.argv[1]) if len(sys.argv) > 1 else 1.12
MAXGAP = float(sys.argv[2]) if len(sys.argv) > 2 else 0.30
D = os.path.dirname(os.path.abspath(__file__))
for js in sorted(glob.glob(os.path.join(D, 'voz/orig/*.json'))):
    mp3 = js[:-5] + '.mp3'; meta = json.load(open(js)); W = meta['words']
    pcm = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', mp3, '-f', 's16le', '-ac', '1', '-ar', str(SR), '-'])
    x = np.frombuffer(pcm, np.int16).astype(np.float32)
    # segmentos a conservar: recorta silencio inicial a 0.05 s y huecos > MAXGAP
    keep, cuts = [], []  # cuts: (t_orig, removed_seconds)
    t0 = max(0, W[0]['start'] - 0.05); cuts.append((0, t0)); pos = t0
    for a, b in zip(W, W[1:]):
        gap = b['start'] - a['end']
        if gap > MAXGAP:
            cs = a['end'] + MAXGAP / 2; ce = b['start'] - MAXGAP / 2
            keep.append((pos, cs)); cuts.append((cs, ce - cs)); pos = ce
    end = min(len(x) / SR, W[-1]['end'] + 0.25); keep.append((pos, end))
    y = np.concatenate([x[int(a * SR):int(b * SR)] for a, b in keep])
    # fundidos de 8 ms en cada unión
    def remap(t):
        r = t
        for ct, rm in cuts:
            if t >= ct + rm: r -= rm
            elif t > ct: r -= (t - ct)
        return r / TEMPO
    tmpw = js[:-5].replace('/orig', '') + '_tmp.wav'
    import wave
    with wave.open(tmpw, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(np.clip(y, -32768, 32767).astype('<i2').tobytes())
    out = js[:-5].replace('/orig', '') + '.mp3'
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', tmpw, '-af', f'atempo={TEMPO}', '-ar', '44100', '-b:a', '128k', out], check=True)
    os.remove(tmpw)
    meta2 = dict(meta); meta2['words'] = [{'w': w['w'], 'start': round(remap(w['start']), 3), 'end': round(remap(w['end']), 3)} for w in W]
    json.dump(meta2, open(js.replace('/orig', ''), 'w'), ensure_ascii=False, indent=1)
    print(os.path.basename(out), round(len(x) / SR, 2), '->', round(len(y) / SR / TEMPO, 2))
