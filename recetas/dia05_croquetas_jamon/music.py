#!/usr/bin/env python3
"""Día 5 · música propia: villancico de taberna con cadencia andaluza (Lam–Sol–Fa–Mi).
Guitarra punteada sintetizada (Karplus-Strong), zambomba, pandereta y palmas. Todo sintetizado, sin samples.
uso (igual que plantilla/music.py): music.py <total_s> <cues_json> <out.wav> [cfg_json]
"""
import numpy as np, wave, sys, json
SR = 48000
TOTAL = float(sys.argv[1]); CUES = json.loads(sys.argv[2]); OUT = sys.argv[3]
CFG = json.loads(sys.argv[4]) if len(sys.argv) > 4 else {}
BPM = CFG.get('bpm', 104); BEAT = 60 / BPM; BAR = 4 * BEAT
N = int(SR * (TOTAL + 1)); L = np.zeros(N); R = np.zeros(N)
rng = np.random.default_rng(55)
NOTE = {'C': 0, 'C#': 1, 'D': 2, 'Eb': 3, 'E': 4, 'F': 5, 'F#': 6, 'G': 7, 'G#': 8, 'A': 9, 'Bb': 10, 'B': 11}
def hz(n): return 440 * 2 ** ((NOTE[n[:-1]] + 12 * (int(n[-1]) + 1) - 69) / 12)
def add(sig, t0, pan=0.0, gain=1.0):
    i = int(t0 * SR)
    if i >= N or i < 0: return
    sig = sig[:N - i]
    L[i:i + len(sig)] += sig * gain * np.sqrt(.5 * (1 - pan)); R[i:i + len(sig)] += sig * gain * np.sqrt(.5 * (1 + pan))
def guitar(f, dur=1.6, bright=.5):
    n = int(SR * dur); p = max(2, int(SR / f)); buf = rng.uniform(-1, 1, p)
    buf = np.convolve(buf, [bright, 1 - bright], 'same'); out = np.zeros(n)
    for i in range(n):
        out[i] = buf[i % p]; buf[i % p] = .996 * .5 * (buf[i % p] + buf[(i + 1) % p])
    return out * np.minimum(1, np.arange(n) / 40)
_cache = {}
def gt(n, dur=1.6, bright=.5):
    k = (n, dur, bright)
    if k not in _cache: _cache[k] = guitar(hz(n), dur, bright)
    return _cache[k]
def zambomba(dur=.45):
    t = np.arange(int(SR * dur)) / SR
    f = 62 + 18 * np.sin(2 * np.pi * 9 * t)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) + .3 * np.sin(2 * np.pi * 2 * np.cumsum(f) / SR)
    s += .25 * np.convolve(rng.normal(0, 1, len(t)), np.ones(60) / 60, 'same')
    return s * np.minimum(1, t / .03) * np.exp(-t * 5)
def band(x, lo, hi):
    X = np.fft.rfft(x); fr = np.fft.rfftfreq(len(x), 1 / SR); X[(fr < lo) | (fr > hi)] = 0; return np.fft.irfft(X, len(x))
def pandereta(dur=.18):
    t = np.arange(int(SR * dur)) / SR
    return band(rng.normal(0, 1, len(t)), 5000, 12000) * np.exp(-t * 28)
def palma(dur=.12):
    t = np.arange(int(SR * dur)) / SR; s = np.zeros_like(t)
    for d in (0, .008, .016): i = int(d * SR); s[i:] += rng.normal(0, 1, len(t) - i) * np.exp(-t[:len(t) - i] * 60)
    return band(s, 900, 4000)
CH = {'Am': ['A2', 'E3', 'A3', 'C4', 'E4'], 'G': ['G2', 'D3', 'G3', 'B3', 'D4'], 'F': ['F2', 'C3', 'F3', 'A3', 'C4'], 'E': ['E2', 'B2', 'E3', 'G#3', 'B3']}
PROG = ['Am', 'G', 'F', 'E']
MEL = {'Am': [('E5', 1), ('C5', .5), ('D5', .5), ('E5', 1), ('A4', 1)], 'G': [('D5', 1), ('B4', .5), ('C5', .5), ('D5', 2)],
       'F': [('C5', 1), ('A4', .5), ('Bb4', .5), ('C5', 1), ('A4', 1)], 'E': [('B4', 1.5), ('G#4', .5), ('B4', .5), ('A4', .5), ('G#4', 1)]}
nb = int(TOTAL // BAR)
for b in range(nb):
    t0 = b * BAR; ch = PROG[b % 4]; notes = CH[ch]
    add(zambomba(), t0, gain=.35); add(zambomba(.3), t0 + 2 * BEAT, gain=.22)
    # rasgueo en corcheas (rumbita suave) y punteo
    for k in range(8):
        tk = t0 + k * BEAT / 2
        if k in (0, 3, 6):
            for j, n in enumerate(notes): add(gt(n, 1.2, .6), tk + j * .012, pan=-.25, gain=.11)
        else:
            add(gt(notes[2 + k % 3], .8, .4), tk, pan=-.4, gain=.08)
    for k in range(8):
        add(pandereta(), t0 + k * BEAT / 2, pan=.45, gain=(.10 if k % 2 else .05) * CFG.get('bells', 1))
    if b % 2 == 1:
        for k in (2, 3, 6): add(palma(), t0 + k * BEAT / 2 + BEAT / 2, pan=.25, gain=.12)
    if b >= 2:   # melodía de guitarra a partir del compás 3
        tm = t0
        for n, d in MEL[ch]:
            add(gt(n, 1.8, .7), tm, pan=.15, gain=.22); tm += d * BEAT
tf = nb * BAR
for j, n in enumerate(['A2', 'E3', 'A3', 'C4', 'E4', 'A4']): add(gt(n, 3, .6), tf + j * .03, gain=.14)
add(zambomba(.8), tf, gain=.3)
for s in CUES:   # cambio de escena: punteo agudo
    add(gt('E5', 1.2, .8), s, pan=-.2, gain=.09); add(gt('A5', 1.2, .8), s + .07, pan=.2, gain=.07)
irl = int(SR * 1.2); ti = np.arange(irl) / SR
def ir(): x = rng.normal(0, 1, irl) * np.exp(-ti * 5); x[0] = 0; return x / np.sqrt((x ** 2).sum())
def conv(x, h):
    n = 1 << int(np.ceil(np.log2(len(x) + len(h)))); return np.fft.irfft(np.fft.rfft(x, n) * np.fft.rfft(h, n), n)[:len(x)]
L2, R2 = L + .25 * conv(L, ir()), R + .25 * conv(R, ir())
tt = np.arange(N) / SR; fade = np.minimum(1, tt / .8) * np.clip((TOTAL + .3 - tt) / 1.8, 0, 1)
L2 *= fade; R2 *= fade
st = np.stack([L2, R2], 1); st = st / np.abs(st).max() * .89; st = st[:int(SR * TOTAL)]
with wave.open(OUT, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype('<i2').tobytes())
print('wrote', OUT, len(st) / SR, 's')
