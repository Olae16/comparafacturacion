#!/usr/bin/env python3
"""Recorte de una toma de voz EXISTENTE (no se regenera nada): se queda con un trozo de frases enteras.
fragmento(toma.mp3, texto, salida.mp3) -> texto. Lee las marcas de tiempo de toma.json (las de ../../voz, ya tratadas con
retempo.py), busca las palabras de «texto» seguidas en la toma y corta en el punto más silencioso (ventanas de 10 ms) del
hueco con la palabra anterior y con la siguiente. Fundidos de 12 ms en los bordes. Escribe salida.mp3 y salida.json
(palabras desplazadas al nuevo cero; «chars» = 0 porque no se ha gastado nada; «de» = toma de origen y tramo)."""
import json, os, re, subprocess, unicodedata
import numpy as np
SR = 44100


def norm(w): return re.sub(r'[^\wáéíóúüñ]', '', unicodedata.normalize('NFC', w.lower()))


def load(p): return np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', p, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-']), np.float32)


def quietest(x, a, b):
    """instante (s) del centro de la ventana de 10 ms más silenciosa entre a y b"""
    n = int(SR * .01); i0, i1 = max(0, int(a * SR)), min(len(x) - n, int(b * SR))
    if i1 <= i0: return (a + b) / 2
    best = min(range(i0, i1, n // 2), key=lambda i: float(np.mean(x[i:i + n] ** 2)))
    return (best + n / 2) / SR


def fragmento(src_mp3, texto, out_mp3):
    meta = json.load(open(src_mp3[:-4] + '.json')); W = meta['words']
    want = [norm(w) for w in texto.split()]
    have = [norm(w['w']) for w in W]
    i = next(k for k in range(len(have) - len(want) + 1) if have[k:k + len(want)] == want)
    j = i + len(want) - 1
    x = load(src_mp3); dur = len(x) / SR
    a = 0.0 if i == 0 else quietest(x, W[i - 1]['end'] - .02, W[i]['start'] + .03)
    b = dur if j == len(W) - 1 else quietest(x, W[j]['end'] - .02, W[j + 1]['start'] + .03)
    y = x[int(a * SR):int(b * SR)].copy(); f = int(SR * .012)
    y[:f] *= np.linspace(0, 1, f); y[-f:] *= np.linspace(1, 0, f)
    tmp = out_mp3 + '.f32'; y.astype(np.float32).tofile(tmp)
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', tmp, '-b:a', '128k', out_mp3], check=True)
    os.remove(tmp)
    words = [{'w': w['w'], 'start': round(max(0, w['start'] - a), 3), 'end': round(w['end'] - a, 3)} for w in W[i:j + 1]]
    json.dump({'words': words, 'chars': 0, 'de': {'toma': os.path.basename(src_mp3), 'desde_s': round(a, 3), 'hasta_s': round(b, 3)}},
              open(out_mp3[:-4] + '.json', 'w'), ensure_ascii=False, indent=1)
    return ' '.join(w['w'] for w in W[i:j + 1])
