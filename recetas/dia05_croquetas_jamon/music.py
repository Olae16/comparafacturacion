#!/usr/bin/env python3
"""Día 5 · música propia: "pasacalles de cocina" en Sol mayor, compás binario y alegre.
Bajo oom-pah, acordeón sintetizado (ondas con vibrato y filtro), castañuelas y cascabeles. Todo sintetizado.
uso (igual que plantilla/music.py): music.py <total_s> <cues_json> <out.wav> [cfg_json]
"""
import numpy as np, wave, sys, json
SR = 48000
TOTAL = float(sys.argv[1]); CUES = json.loads(sys.argv[2]); OUT = sys.argv[3]
CFG = json.loads(sys.argv[4]) if len(sys.argv) > 4 else {}
BPM = CFG.get('bpm', 116); BEAT = 60 / BPM; BAR = 4 * BEAT
N = int(SR * (TOTAL + 1)); L = np.zeros(N); R = np.zeros(N)
rng = np.random.default_rng(505)
NOTE = {'C': 0, 'C#': 1, 'D': 2, 'Eb': 3, 'E': 4, 'F': 5, 'F#': 6, 'G': 7, 'G#': 8, 'A': 9, 'Bb': 10, 'B': 11}
def hz(n): return 440 * 2 ** ((NOTE[n[:-1]] + 12 * (int(n[-1]) + 1) - 69) / 12)
def add(sig, t0, pan=0.0, gain=1.0):
    i = int(t0 * SR)
    if i >= N or i < 0: return
    sig = sig[:N - i]
    L[i:i + len(sig)] += sig * gain * np.sqrt(.5 * (1 - pan)); R[i:i + len(sig)] += sig * gain * np.sqrt(.5 * (1 + pan))
def lowpass(x, a=.25):
    y = np.zeros_like(x); acc = 0.0
    for i in range(0, len(x)):
        acc += a * (x[i] - acc); y[i] = acc
    return y
_c = {}
def accordion(f, dur):
    k = (round(f, 2), round(dur, 3))
    if k in _c: return _c[k]
    t = np.arange(int(SR * dur)) / SR
    vib = 1 + .004 * np.sin(2 * np.pi * 5.5 * t)
    ph = 2 * np.pi * f * np.cumsum(vib) / SR; ph2 = 2 * np.pi * f * 1.004 * np.cumsum(vib) / SR
    s = sum(np.sin(h * ph) / h for h in range(1, 9)) * .6 + sum(np.sin(h * ph2) / h for h in range(1, 9)) * .4
    env = np.minimum(1, t / .03) * np.clip((dur - t) / .06, 0, 1)
    out = lowpass(s * env, .22); _c[k] = out; return out
def bass(f, dur):
    t = np.arange(int(SR * dur)) / SR
    return (np.sin(2 * np.pi * f * t) + .3 * np.sin(4 * np.pi * f * t)) * np.exp(-t * 4) * np.minimum(1, t / .005)
def band(x, lo, hi):
    X = np.fft.rfft(x); fr = np.fft.rfftfreq(len(x), 1 / SR); X[(fr < lo) | (fr > hi)] = 0; return np.fft.irfft(X, len(x))
CAST = band(rng.normal(0, 1, int(SR * .05)), 2500, 7000) * np.exp(-np.arange(int(SR * .05)) / SR * 120)
def bells(dur=.2):
    t = np.arange(int(SR * dur)) / SR; s = np.zeros_like(t)
    for _ in range(6): s += np.sin(2 * np.pi * rng.uniform(5000, 9000) * t) * np.exp(-t * rng.uniform(20, 35))
    return s / 6
PROG = [('G', ['G3', 'B3', 'D4']), ('D', ['F#3', 'A3', 'D4']), ('G', ['G3', 'B3', 'D4']), ('C', ['G3', 'C4', 'E4']),
        ('G', ['G3', 'B3', 'D4']), ('D', ['F#3', 'A3', 'D4']), ('C', ['G3', 'C4', 'E4']), ('D', ['F#3', 'A3', 'D4'])]
ROOT = {'G': ('G2', 'D2'), 'D': ('D2', 'A2'), 'C': ('C2', 'G2')}
MEL = [[('D5', 1), ('B4', .5), ('G4', .5), ('B4', 1), ('D5', 1)], [('C5', 1), ('A4', .5), ('F#4', .5), ('A4', 2)],
       [('B4', .5), ('C5', .5), ('D5', 1), ('G5', 1), ('D5', 1)], [('E5', 1), ('C5', 1), ('G4', 2)],
       [('D5', 1), ('B4', .5), ('D5', .5), ('G5', 1), ('F#5', 1)], [('E5', .5), ('D5', .5), ('C5', 1), ('A4', 2)],
       [('G4', .5), ('A4', .5), ('B4', 1), ('C5', 1), ('E5', 1)], [('D5', 1.5), ('C5', .5), ('A4', 1), ('F#4', 1)]]
nb = int(TOTAL // BAR)
for b in range(nb):
    t0 = b * BAR; ch, notes = PROG[b % 8]; r1, r2 = ROOT[ch]
    for k in range(4):   # oom-pah
        if k % 2 == 0: add(bass(hz(r1 if k == 0 else r2), BEAT * .9), t0 + k * BEAT, gain=.35)
        else:
            for n in notes: add(accordion(hz(n), BEAT * .45), t0 + k * BEAT, pan=-.3, gain=.05)
    for k in range(8):
        add(CAST, t0 + k * BEAT / 2, pan=.4, gain=.18 if k % 2 == 0 else .1)
        if k in (3, 7): add(CAST, t0 + k * BEAT / 2 + BEAT / 4, pan=.4, gain=.1)
    add(bells(), t0 + BEAT, pan=-.5, gain=.06); add(bells(), t0 + 3 * BEAT, pan=-.5, gain=.06)
    if b >= 1:
        tm = t0
        for n, d in MEL[b % 8]:
            add(accordion(hz(n), d * BEAT * .92), tm, pan=.15, gain=.16); tm += d * BEAT
tf = nb * BAR
for n in ['G3', 'B3', 'D4', 'G4']: add(accordion(hz(n), 1.6), tf, gain=.1)
add(bass(hz('G2'), 2), tf, gain=.4)
for s in CUES: add(bells(.35), s, pan=0, gain=.12)
irl = int(SR * 1.0); ti = np.arange(irl) / SR
def ir(): x = rng.normal(0, 1, irl) * np.exp(-ti * 6); x[0] = 0; return x / np.sqrt((x ** 2).sum())
def conv(x, h):
    n = 1 << int(np.ceil(np.log2(len(x) + len(h)))); return np.fft.irfft(np.fft.rfft(x, n) * np.fft.rfft(h, n), n)[:len(x)]
L2, R2 = L + .2 * conv(L, ir()), R + .2 * conv(R, ir())
tt = np.arange(N) / SR; fade = np.minimum(1, tt / .5) * np.clip((TOTAL + .3 - tt) / 1.8, 0, 1)
L2 *= fade; R2 *= fade
st = np.stack([L2, R2], 1); st = st / np.abs(st).max() * .89; st = st[:int(SR * TOTAL)]
with wave.open(OUT, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype('<i2').tobytes())
print('wrote', OUT, len(st) / SR, 's')
