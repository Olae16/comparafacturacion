#!/usr/bin/env python3
"""Día 7 · música propia: vals nórdico de invierno (3/4) en re menor/fa mayor.
Kantele sintetizado (cítara pulsada, Karplus-Strong), piano de fieltro en los bajos, pad de aire frío
y un 'tin' de cristal en cada cambio de escena. Todo sintetizado aquí, sin muestras ni IA.
usage: music.py <total_seconds> <cues_json_list> <out.wav> [cfg_json]"""
import numpy as np, wave, sys, json
SR = 48000
TOTAL = float(sys.argv[1]); CUES = json.loads(sys.argv[2]); OUT = sys.argv[3]
CFG = json.loads(sys.argv[4]) if len(sys.argv) > 4 else {}
BPM = CFG.get('bpm', 92); BEAT = 60 / BPM; BAR = 3 * BEAT
N = int(SR * (TOTAL + 0.5)); L = np.zeros(N); R = np.zeros(N); rng = np.random.default_rng(7)
NOTE = {'C': 0, 'C#': 1, 'D': 2, 'Eb': 3, 'E': 4, 'F': 5, 'F#': 6, 'G': 7, 'Ab': 8, 'A': 9, 'Bb': 10, 'B': 11}
def hz(n): return 440 * 2 ** ((NOTE[n[:-1]] + 12 * (int(n[-1]) + 1) - 69) / 12)
def add(sig, t0, pan=0.0, gain=1.0):
    i = int(t0 * SR)
    if i >= N: return
    sig = sig[:N - i]; L[i:i + len(sig)] += sig * gain * np.sqrt(.5 * (1 - pan)); R[i:i + len(sig)] += sig * gain * np.sqrt(.5 * (1 + pan))
def kantele(f, dur=2.4, bright=.5):
    n = int(SR * dur); p = max(2, int(SR / f)); buf = rng.uniform(-1, 1, p)
    buf = np.convolve(buf, [bright, 1 - bright], 'same'); out = np.zeros(n)
    for i in range(n):
        out[i] = buf[i % p]; buf[i % p] = .4985 * (buf[i % p] + buf[(i + 1) % p])
    t = np.arange(n) / SR
    return out * np.minimum(1, t / .002) * np.exp(-t * .6)
_cache = {}
def kan(n, dur=2.4):
    k = (n, dur)
    if k not in _cache: _cache[k] = kantele(hz(n), dur)
    return _cache[k]
def felt(f, dur=2.2):
    t = np.arange(int(SR * dur)) / SR
    s = np.sin(2 * np.pi * f * t) + .3 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 3) + .1 * np.sin(2 * np.pi * 3 * f * t) * np.exp(-t * 5)
    return s * np.exp(-t * 1.6) * np.minimum(1, t / .012)
def pad(fs, dur):
    t = np.arange(int(SR * dur)) / SR
    s = sum(np.sin(2 * np.pi * f * t + .4 * np.sin(2 * np.pi * .3 * t)) for f in fs) / len(fs)
    return s * np.minimum(1, t / 1.2) * np.clip((dur - t) / 1.2, 0, 1)
def glass(f, dur=1.6):
    t = np.arange(int(SR * dur)) / SR
    return (np.sin(2 * np.pi * f * t) + .5 * np.sin(2 * np.pi * 2.76 * f * t) * np.exp(-t * 6)) * np.exp(-t * 3.5) * np.minimum(1, t / .002)
CH = {'Dm': ['D3', 'F3', 'A3'], 'Bb': ['Bb2', 'D3', 'F3'], 'F': ['F2', 'A2', 'C3'], 'C': ['C3', 'E3', 'G3'], 'Gm': ['G2', 'Bb2', 'D3'], 'A': ['A2', 'C#3', 'E3']}
PROG = ['Dm', 'Bb', 'F', 'C', 'Dm', 'Gm', 'A', 'A']
ARP = {'Dm': ['D4', 'F4', 'A4'], 'Bb': ['D4', 'F4', 'Bb4'], 'F': ['C4', 'F4', 'A4'], 'C': ['C4', 'E4', 'G4'], 'Gm': ['D4', 'G4', 'Bb4'], 'A': ['C#4', 'E4', 'A4']}
# melodía original: 16 compases de 3/4 alineados con PROG (nota, pulsos)
MEL = [('A4', 2), ('D5', 1), ('F5', 2), ('D5', 1), ('C5', 2), ('A4', 1), ('G4', 1), ('C5', 1), ('E5', 1),
       ('F5', 2), ('E5', 1), ('D5', 1), ('Bb4', 1), ('G4', 1), ('A4', 1), ('C#5', 1), ('E5', 1), ('E5', 3),
       ('D5', 1), ('F5', 1), ('A5', 1), ('Bb5', 2), ('A5', 1), ('A5', 1.5), ('G5', .5), ('F5', 1), ('E5', 2), ('G5', 1),
       ('F5', 1), ('E5', 1), ('D5', 1), ('Bb4', 2), ('D5', 1), ('C#5', 1.5), ('E5', .5), ('C#5', 1), ('D5', 3)]
assert sum(d for _, d in MEL) == 48
nbars = int(TOTAL // BAR)
for b in range(nbars):
    t0 = b * BAR; ch = PROG[b % 8]
    add(pad([hz(n) * 2 for n in CH[ch]], BAR + 1.2), t0, gain=.05)
    add(felt(hz(CH[ch][0]) / 2 * 2), t0, gain=.26)
    for k in (1, 2):
        for n in CH[ch][1:]: add(felt(hz(n) * 2, 1.0), t0 + k * BEAT, pan=-.2, gain=.06)
    if b >= 1:
        for k, n in enumerate(ARP[ch] + ARP[ch][::-1]):
            add(kan(n, 1.6), t0 + k * BEAT / 2, pan=.35 - .12 * (k % 3), gain=.10 if k % 2 else .13)
t = 0.0
while t < nbars * BAR - BAR:
    for n, d in MEL:
        if t >= nbars * BAR - BAR: break
        add(kan(n, 2.8), t, pan=-.1, gain=.30); t += d * BEAT
tf = nbars * BAR
for i, n in enumerate(['D4', 'F4', 'A4', 'D5']): add(kan(n, 3.5), tf + i * .09, gain=.22)
add(felt(hz('D2'), 3.5), tf, gain=.3); add(pad([hz('D4'), hz('F4'), hz('A4')], 3), tf, gain=.05)
for s in CUES:
    add(glass(hz('A6')), s, pan=-.25, gain=.08); add(glass(hz('E7')), s + .07, pan=.25, gain=.06)
irl = int(SR * 2.4); ti = np.arange(irl) / SR
def ir():
    x = rng.normal(0, 1, irl) * np.exp(-ti * 2.6); x[0] = 0; return x / np.sqrt(np.sum(x ** 2))
def conv(x, h):
    n = 1 << int(np.ceil(np.log2(len(x) + len(h)))); return np.fft.irfft(np.fft.rfft(x, n) * np.fft.rfft(h, n), n)[:len(x)]
L2, R2 = L + .4 * conv(L, ir()), R + .4 * conv(R, ir())
tt = np.arange(N) / SR; fade = np.minimum(1, tt / .8) * np.clip((TOTAL + .3 - tt) / 2.2, 0, 1)
L2 *= fade; R2 *= fade
st = np.stack([L2, R2], 1); st = st / np.abs(st).max() * .89; st = st[:int(SR * TOTAL)]
with wave.open(OUT, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype('<i2').tobytes())
print('wrote', OUT, len(st) / SR, 's')
