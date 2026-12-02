#!/usr/bin/env python3
"""Día 6 · música propia: aire "Dubái" navideño. Laúd pulsado (Karplus-Strong) en modo hiyaz sobre Re,
darbuka sintetizada (dum/tek), pedal grave, celesta y unos cascabeles suaves. Todo sintetizado, sin muestras.
usage: music.py <total_seconds> <cues_json_list> <out.wav> [cfg_json]  (mismos argumentos que plantilla/music.py)
"""
import numpy as np, wave, sys, json

SR = 48000
TOTAL = float(sys.argv[1]); CUES = json.loads(sys.argv[2]); OUT = sys.argv[3]
CFG = json.loads(sys.argv[4]) if len(sys.argv) > 4 else {}
BPM = CFG.get('bpm', 92); BEAT = 60 / BPM; BAR = 4 * BEAT
TR = 2 ** (CFG.get('transpose', 0) / 12)
BELLS = CFG.get('bells', .35); PAD = CFG.get('pad', .8)
N = int(SR * (TOTAL + 0.5)); L = np.zeros(N); R = np.zeros(N)
rng = np.random.default_rng(6)

NOTE = {'C': 0, 'C#': 1, 'Db': 1, 'D': 2, 'Eb': 3, 'E': 4, 'F': 5, 'F#': 6, 'G': 7, 'Ab': 8, 'A': 9, 'Bb': 10, 'B': 11}
def hz(n):
    name, o = n[:-1], int(n[-1])
    return TR * 440 * 2 ** ((NOTE[name] + 12 * (o + 1) - 69) / 12)

def add(sig, t0, pan=0.0, gain=1.0):
    i = int(t0 * SR)
    if i >= N or i < 0: return
    sig = sig[: N - i]
    L[i:i + len(sig)] += sig * gain * np.sqrt(.5 * (1 - pan)); R[i:i + len(sig)] += sig * gain * np.sqrt(.5 * (1 + pan))

_ks = {}
def oud(f, dur=1.6):
    """Karplus-Strong: cuerda pulsada con un poco de brillo de púa."""
    key = (round(f, 2), dur)
    if key in _ks: return _ks[key]
    n = int(SR * dur); p = max(2, int(SR / f))
    buf = rng.uniform(-1, 1, p); buf = np.convolve(buf, [.6, .4], 'same')
    out = np.zeros(n)
    for i in range(n):
        out[i] = buf[i % p]
        buf[i % p] = .4985 * (buf[i % p] + buf[(i + 1) % p])
    t = np.arange(n) / SR
    out = out * np.minimum(1, t / .002) * np.clip((dur - t) / .15, 0, 1)
    _ks[key] = out / (np.abs(out).max() + 1e-9); return _ks[key]

def celesta(f, dur=1.6):
    t = np.arange(int(SR * dur)) / SR
    s = np.sin(2*np.pi*f*t) + .3*np.sin(2*np.pi*3*f*t)*np.exp(-t*8) + .12*np.sin(2*np.pi*4.2*f*t)*np.exp(-t*12)
    return s * np.exp(-t * 3) * np.minimum(1, t / .003)

def drone(f, dur):
    t = np.arange(int(SR * dur)) / SR
    s = np.sin(2*np.pi*f*t) + .5*np.sin(2*np.pi*1.5*f*t) + .25*np.sin(2*np.pi*2*f*t)
    return s * np.minimum(1, t / .8) * np.clip((dur - t) / .8, 0, 1) * (1 + .06*np.sin(2*np.pi*.3*t))

def dum(d=.45):
    t = np.arange(int(SR * d)) / SR
    return np.sin(2*np.pi*(95 + 60*np.exp(-t*30))*t) * np.exp(-t*9)
def tek(d=.12):
    n = int(SR * d); t = np.arange(n) / SR
    x = rng.normal(0, 1, n); X = np.fft.rfft(x); fr = np.fft.rfftfreq(n, 1/SR); X[(fr < 1800) | (fr > 9000)] = 0
    return np.fft.irfft(X, n) / 3 * np.exp(-t*45) + .4*np.sin(2*np.pi*620*t)*np.exp(-t*60)
def jingle(d=.22):
    t = np.arange(int(SR * d)) / SR; s = np.zeros_like(t)
    for _ in range(6): s += np.sin(2*np.pi*rng.uniform(4500, 9000)*t + rng.uniform(0, 6)) * np.exp(-t*rng.uniform(18, 30))
    return s / 6

# Re hiyaz: D Eb F# G A Bb C. Melodía original de 2 frases de 2 compases (nota, pulsos)
PH_A = [('D5', .5), ('Eb5', .5), ('F#5', 1), ('G5', .5), ('F#5', .5), ('Eb5', 1),
        ('D5', .5), ('Eb5', .5), ('F#5', .5), ('A5', .5), ('G5', 2)]
PH_B = [('A5', .5), ('Bb5', .5), ('A5', .5), ('G5', .5), ('F#5', 1), ('G5', .5), ('A5', .5),
        ('G5', .5), ('F#5', .5), ('Eb5', .5), ('F#5', .5), ('D5', 2)]
BASS = ['D2', 'D2', 'C2', 'D2']
DUM = [0, 1.5, 2]; TEK = [1, 3, 3.5]   # ritmo maqsum simplificado

nbars = int(TOTAL // BAR)
for b in range(nbars):
    t0 = b * BAR
    add(drone(hz(BASS[b % 4]), BAR + .6), t0, gain=.09 * PAD)
    for x in DUM: add(dum(), t0 + x * BEAT, gain=.34)
    for x in TEK: add(tek(), t0 + x * BEAT, pan=.3, gain=.16)
    # laúd: arpegio grave suave
    for k, n in enumerate(['D3', 'A3', 'D4', 'A3', 'F#3', 'A3', 'D4', 'Eb4']):
        add(oud(hz(n), 1.2), t0 + k * BEAT / 2, pan=-.35, gain=.10 if k % 2 else .13)
    if b >= 2 and b % 2 == 0:
        for k in range(4): add(jingle(), t0 + (k + .5) * BEAT, pan=.45, gain=.06 * BELLS)

t = 2 * BAR
for ph in [PH_A, PH_B] * 30:
    for n, d in ph:
        if t >= nbars * BAR: break
        add(oud(hz(n), 1.8), t, pan=.15, gain=.24)
        add(celesta(hz(n) * 2, 1.2), t, pan=-.1, gain=.035)
        t += d * BEAT

tf = nbars * BAR
for n in ['D4', 'F#4', 'A4', 'D5']: add(oud(hz(n), 2.8), tf, gain=.16)
add(dum(.8), tf, gain=.4); add(drone(hz('D2'), 2.6), tf, gain=.09 * PAD)
for s in CUES:
    add(celesta(hz('A6'), 1.2), s, pan=-.2, gain=.07); add(celesta(hz('D7'), 1.2), s + .07, pan=.2, gain=.05)

irl = int(SR * 1.6); ti = np.arange(irl) / SR
def ir():
    x = rng.normal(0, 1, irl) * np.exp(-ti * 3.6); x[0] = 0; return x / np.sqrt(np.sum(x**2))
def conv(x, h):
    n = 1 << int(np.ceil(np.log2(len(x) + len(h))))
    return np.fft.irfft(np.fft.rfft(x, n) * np.fft.rfft(h, n), n)[:len(x)]
L2, R2 = L + .3 * conv(L, ir()), R + .3 * conv(R, ir())
tt = np.arange(N) / SR
fade = np.minimum(1, tt / .8) * np.clip((TOTAL + .3 - tt) / 1.8, 0, 1)
L2 *= fade; R2 *= fade
st = np.stack([L2, R2], 1); st = st / np.abs(st).max() * .89; st = st[: int(SR * TOTAL)]
with wave.open(OUT, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype('<i2').tobytes())
print('wrote', OUT, len(st) / SR, 's')
