#!/usr/bin/env python3
"""Día 8 · música propia: vals de café de sobremesa (piano eléctrico + contrabajo + escobillas), sintetizado desde cero.
Mismos argumentos que plantilla/music.py: <total_s> <cues_json> <out.wav> [cfg_json]"""
import numpy as np, wave, sys, json
SR = 48000
TOTAL = float(sys.argv[1]); CUES = json.loads(sys.argv[2]); OUT = sys.argv[3]
CFG = json.loads(sys.argv[4]) if len(sys.argv) > 4 else {}
BPM = CFG.get('bpm', 92) * 1.5           # vals 3/4 con negra a ~138
BEAT = 60 / BPM; BAR = 3 * BEAT
N = int(SR * (TOTAL + 0.5)); L = np.zeros(N); R = np.zeros(N)
rng = np.random.default_rng(8)
NOTE = {'C': 0, 'C#': 1, 'Db': 1, 'D': 2, 'Eb': 3, 'E': 4, 'F': 5, 'F#': 6, 'Gb': 6, 'G': 7, 'Ab': 8, 'A': 9, 'Bb': 10, 'B': 11}
def hz(n): return 440 * 2 ** ((NOTE[n[:-1]] + 12 * (int(n[-1]) + 1) - 69) / 12)
def add(sig, t0, pan=0.0, gain=1.0):
    i = int(t0 * SR)
    if i >= N: return
    sig = sig[:N - i]
    L[i:i + len(sig)] += sig * gain * np.sqrt(.5 * (1 - pan)); R[i:i + len(sig)] += sig * gain * np.sqrt(.5 * (1 + pan))
def ep(f, dur=1.6, bright=1.0):   # piano eléctrico tipo "tine"
    t = np.arange(int(SR * dur)) / SR
    s = np.sin(2*np.pi*f*t + bright*1.1*np.sin(2*np.pi*f*t)*np.exp(-t*4)) * np.exp(-t*1.8)
    s += .25*np.sin(2*np.pi*f*14*t)*np.exp(-t*40)
    return s * np.minimum(1, t/.003) * np.clip((dur - t)/.08, 0, 1)
def upright(f, dur):
    t = np.arange(int(SR * dur)) / SR
    s = np.sin(2*np.pi*f*t) + .45*np.sin(2*np.pi*2*f*t)*np.exp(-t*5) + .15*np.sin(2*np.pi*3*f*t)*np.exp(-t*9)
    return s * np.exp(-t*2.6) * np.minimum(1, t/.008) * np.clip((dur - t)/.05, 0, 1)
def brush(dur=.18, swish=False):
    n = int(SR * dur); t = np.arange(n) / SR; x = rng.normal(0, 1, n)
    x = np.convolve(x, [1, -1], 'same')  # paso alto simple
    return x * (np.sin(np.pi*np.minimum(1, t/dur)) if swish else np.exp(-t*35))
# progresión original (Bb mayor, cálida, de sobremesa): Bbmaj7 Gm7 Cm7 F7 | Dm7 G7 Cm7 F7
CH = [['D4','F4','A4','Bb3'], ['Bb3','D4','F4','G3'], ['Eb4','G4','Bb4','C4'], ['Eb4','A4','C5','F3'],
      ['C4','F4','A4','D4'],  ['B3','D4','F4','G3'], ['Eb4','G4','Bb4','C4'], ['Eb4','A4','C5','F3']]
ROOT = ['Bb1','G1','C2','F1','D2','G1','C2','F1']; FIFTH = ['F2','D2','G2','C2','A2','D2','G2','C2']
MEL = [[('F5',2),('D5',1)], [('G5',1.5),('F5',.5),('D5',1)], [('Eb5',2),('G5',1)], [('F5',3)],
       [('A5',2),('F5',1)], [('G5',1),('F5',1),('D5',1)], [('Eb5',1.5),('D5',.5),('C5',1)], [('C5',2),('Bb4',1)]]
MEL2 = [[('D5',1),('F5',1),('Bb5',1)], [('A5',2),('G5',1)], [('G5',1),('Eb5',1),('C5',1)], [('A5',2),('F5',1)],
        [('F5',1),('A5',1),('C6',1)], [('B5',2),('G5',1)], [('Bb5',1),('G5',1),('Eb5',1)], [('D5',3)]]
nb = int(TOTAL // BAR)
for b in range(nb):
    t0 = b * BAR; i = b % 8; sw = BEAT * .08
    add(upright(hz(ROOT[i]) * 2, BEAT * 1.9), t0, -.1, .34)
    add(upright(hz(FIFTH[i]), BEAT * .95), t0 + 2 * BEAT, -.1, .22)
    for k in (1, 2):   # acordes en 2 y 3 (vals)
        for j, n in enumerate(CH[i]): add(ep(hz(n), BEAT * 1.1, .7), t0 + k * BEAT + j * .006 + (sw if k == 2 else 0), -.3 + .2 * j, .055)
    if b >= 2:
        add(brush(BAR * .9, True), t0, .4, .025)
        for k in range(3): add(brush(), t0 + k * BEAT + (sw if k else 0), .45, .05 if k else .07)
    if b >= 4 and b < nb - 1:
        tm = t0
        for n, d in (MEL if (b // 8) % 2 == 0 else MEL2)[i]:
            add(ep(hz(n), d * BEAT + .9, 1.0), tm, .15, .13); tm += d * BEAT
tf = nb * BAR
for j, n in enumerate(['Bb3','D4','F4','A4','D5']): add(ep(hz(n), 3.2, .8), tf + j * .05, -.2 + .1 * j, .09)
add(upright(hz('Bb1') * 2, 2.5), tf, 0, .35)
for s in CUES:  # campanita suave en cada cambio de escena
    add(ep(hz('F6'), 1.2, .4), s, -.2, .05); add(ep(hz('Bb6'), 1.2, .4), s + .07, .2, .04)
irl = int(SR * 1.4); ti = np.arange(irl) / SR
def ir():
    x = rng.normal(0, 1, irl) * np.exp(-ti * 4.2); x[0] = 0; return x / np.sqrt(np.sum(x**2))
def conv(x, h):
    n = 1 << int(np.ceil(np.log2(len(x) + len(h)))); return np.fft.irfft(np.fft.rfft(x, n) * np.fft.rfft(h, n), n)[:len(x)]
L2, R2 = L + .28 * conv(L, ir()), R + .28 * conv(R, ir())
tt = np.arange(N) / SR; env = np.minimum(1, tt / .6) * np.clip((TOTAL + .3 - tt) / 1.8, 0, 1)
L2 *= env; R2 *= env
st = np.stack([L2, R2], 1); st = st / np.abs(st).max() * .89; st = st[:int(SR * TOTAL)]
with wave.open(OUT, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype('<i2').tobytes())
print('wrote', OUT, len(st) / SR, 's')
