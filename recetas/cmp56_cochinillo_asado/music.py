#!/usr/bin/env python3
"""Día 21 · Cochinillo asado · música propia, del mismo tipo que la de los días 9, 14 largo, 19, el pulpo, el pollo y la presa: bossa lenta de piano eléctrico, contrabajo y escobillas (sintetizada, sin samples).
Mismos argumentos que plantilla/music.py: <total_s> <cues_json> <out.wav> [cfg_json]"""
import numpy as np, wave, sys, json

SR = 48000
TOTAL = float(sys.argv[1]); CUES = json.loads(sys.argv[2]); OUT = sys.argv[3]
CFG = json.loads(sys.argv[4]) if len(sys.argv) > 4 else {}
BPM = CFG.get('bpm', 92); BEAT = 60 / BPM; BAR = 4 * BEAT
TR = 2 ** (CFG.get('transpose', 0) / 12)
N = int(SR * (TOTAL + 0.5)); L = np.zeros(N); R = np.zeros(N)
rng = np.random.default_rng(21)
NOTE = {'C': 0, 'C#': 1, 'Db': 1, 'D': 2, 'Eb': 3, 'E': 4, 'F': 5, 'F#': 6, 'Gb': 6, 'G': 7, 'Ab': 8, 'A': 9, 'Bb': 10, 'B': 11}
def hz(n): return TR * 440 * 2 ** ((NOTE[n[:-1]] + 12 * (int(n[-1]) + 1) - 69) / 12)
def add(sig, t0, pan=0.0, gain=1.0):
    i = int(t0 * SR)
    if i >= N: return
    sig = sig[:N - i]
    L[i:i + len(sig)] += sig * gain * np.sqrt(.5 * (1 - pan)); R[i:i + len(sig)] += sig * gain * np.sqrt(.5 * (1 + pan))
def rhodes(f, dur):
    t = np.arange(int(SR * dur)) / SR
    s = np.sin(2*np.pi*f*t + 0.9*np.sin(2*np.pi*f*t)*np.exp(-t*4)) + 0.25*np.sin(2*np.pi*2*f*t)*np.exp(-t*5)
    return s * np.exp(-t*1.6) * np.minimum(1, t/0.006) * np.clip((dur - t)/0.08, 0, 1) * (1 + .12*np.sin(2*np.pi*5*t))
def bass(f, dur):
    t = np.arange(int(SR * dur)) / SR
    return (np.sin(2*np.pi*f*t) + .3*np.sin(2*np.pi*2*f*t)*np.exp(-t*6)) * np.exp(-t*2.5) * np.minimum(1, t/0.01) * np.clip((dur-t)/0.05, 0, 1)
def brush(dur=.18, g=1):
    n = int(SR*dur); t = np.arange(n)/SR
    x = rng.normal(0, 1, n); X = np.fft.rfft(x); fr = np.fft.rfftfreq(n, 1/SR); X[(fr < 2500) | (fr > 11000)] = 0
    return np.fft.irfft(X, n) * np.exp(-t*22) * g
def kick(dur=.25):
    t = np.arange(int(SR*dur))/SR
    return np.sin(2*np.pi*(55+60*np.exp(-t*30))*t)*np.exp(-t*14)
def bell(f, dur=1.6):
    t = np.arange(int(SR*dur))/SR
    return (np.sin(2*np.pi*f*t) + .3*np.sin(2*np.pi*2.4*f*t)*np.exp(-t*5)) * np.exp(-t*3) * np.minimum(1, t/0.003)

# Dm9 · G13 · Em7 · A7 — la bossa lenta de la serie, ahora en do con el A7 que devuelve a Dm: otra progresión y otra melodía que los días 9, 14 largo, 19 y los extras
CH = [('D2', ['F3', 'A3', 'C4', 'E4']), ('G1', ['F3', 'A3', 'B3', 'E4']), ('E2', ['G3', 'B3', 'D4', 'F#4']), ('A1', ['G3', 'C#4', 'E4', 'B4'])]
MEL = [[('A4', 0, .5), ('C5', .5, 1), ('E5', 1.5, 2)], [('D5', 0, 1), ('B4', 1, .5), ('A4', 1.5, 2)],
       [('G4', 0, .5), ('B4', .5, 1), ('D5', 1.5, 1), ('E5', 3, 1)], [('C#5', 0, 1.5), ('E5', 1.5, .5), ('G5', 2, 1.5)]]
nb = int(TOTAL // BAR)
for b in range(nb):
    t0 = b * BAR; root, ch = CH[b % 4]
    # comping bossa: golpes en 1, 2+, 4
    for off, g in ((0, .10), (1.5, .08), (3, .085)):
        for k, n in enumerate(ch): add(rhodes(hz(n), BEAT * 1.2), t0 + off * BEAT + k * .006, pan=-.25 + k * .1, gain=g)
    r = hz(root); f5 = r * 1.5
    for off, f, d in ((0, r, 1.4), (1.5, f5, .5), (2, r, 1.4), (3.5, f5, .5)): add(bass(f, d * BEAT), t0 + off * BEAT, gain=.30)
    for k in range(8): add(brush(g=.05 if k % 2 else .08), t0 + k * BEAT / 2, pan=.35)
    add(kick(), t0, gain=.18); add(kick(), t0 + 2.5 * BEAT, gain=.10)
    if b >= 2 and b % 8 not in (6, 7):
        for n, off, d in MEL[b % 4]: add(rhodes(hz(n) * 2, d * BEAT + .3), t0 + off * BEAT, pan=.15, gain=.16)
tf = nb * BAR
for k, n in enumerate(['C3', 'E3', 'G3', 'B3', 'D4']): add(rhodes(hz(n), 3.2), tf + k * .03, gain=.11)
add(bass(hz('C2'), 3), tf, gain=.3)
for s in CUES:
    add(bell(hz('E5') * 2, 1.2), s, pan=-.2, gain=.05); add(bell(hz('G5') * 2, 1.2), s + .07, pan=.2, gain=.04)
irl = int(SR * 1.4); ti = np.arange(irl) / SR
def ir():
    x = rng.normal(0, 1, irl) * np.exp(-ti * 4); x[0] = 0; return x / np.sqrt(np.sum(x**2))
def conv(x, h):
    n = 1 << int(np.ceil(np.log2(len(x) + len(h)))); return np.fft.irfft(np.fft.rfft(x, n) * np.fft.rfft(h, n), n)[:len(x)]
L2, R2 = L + .25 * conv(L, ir()), R + .25 * conv(R, ir())
tt = np.arange(N) / SR; fade = np.minimum(1, tt / .8) * np.clip((TOTAL + .3 - tt) / 1.8, 0, 1)
L2 *= fade; R2 *= fade
st = np.stack([L2, R2], 1); st = st / np.abs(st).max() * .89; st = st[:int(SR * TOTAL)]
with wave.open(OUT, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype('<i2').tobytes())
print('wrote', OUT, len(st) / SR, 's')
