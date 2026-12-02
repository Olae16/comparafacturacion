#!/usr/bin/env python3
"""Día 10 · música propia: punteado pentatónico cálido sobre Dm–Bb–F–C (sintetizada, sin muestras ni IA).
Basada en plantilla/music.py (mismos argumentos)."""
import numpy as np, wave, os, sys, json

SR = 48000
# usage: music.py <total_seconds> <cues_json_list> <out.wav>
TOTAL = float(sys.argv[1])
CUES = json.loads(sys.argv[2])
OUT = sys.argv[3]
CFG = json.loads(sys.argv[4]) if len(sys.argv) > 4 else {}
TRANS = 2 ** (CFG.get('transpose', 0) / 12)
TIMBRE = CFG.get('timbre', 'musicbox')
BELLS = CFG.get('bells', 1.0)
PAD = CFG.get('pad', 1.0)
BPM = CFG.get('bpm', 100) if 'CFG' in globals() else 100
BEAT = 60 / BPM
BAR = 4 * BEAT
N = int(SR * (TOTAL + 0.5))
L = np.zeros(N); R = np.zeros(N)
rng = np.random.default_rng(3)

NOTE = {'C': 0, 'C#': 1, 'Db': 1, 'D': 2, 'Eb': 3, 'E': 4, 'F': 5, 'F#': 6, 'G': 7, 'Ab': 8, 'A': 9, 'Bb': 10, 'B': 11}
def hz(n):
    name, octv = n[:-1], int(n[-1])
    return TRANS * 440 * 2 ** ((NOTE[name] + 12 * (octv + 1) - 69) / 12)

def add(sig, t0, pan=0.0, gain=1.0):
    i = int(t0 * SR)
    if i >= N: return
    sig = sig[: N - i]
    L[i:i + len(sig)] += sig * gain * np.sqrt(0.5 * (1 - pan))
    R[i:i + len(sig)] += sig * gain * np.sqrt(0.5 * (1 + pan))

def musicbox(f, dur=1.6):
    t = np.arange(int(SR * dur)) / SR
    s = (np.sin(2*np.pi*f*t) + 0.35*np.sin(2*np.pi*2*f*t)*np.exp(-t*6)
         + 0.18*np.sin(2*np.pi*2.76*f*t)*np.exp(-t*9) + 0.08*np.sin(2*np.pi*5.4*f*t)*np.exp(-t*14))
    env = np.exp(-t * 3.2) * np.minimum(1, t / 0.003)
    return s * env

_mb = musicbox
def marimba(f, dur=1.2):
    t = np.arange(int(SR * dur)) / SR
    s = np.sin(2*np.pi*f*t) * np.exp(-t*7) + 0.5*np.sin(2*np.pi*4*f*t)*np.exp(-t*30) + 0.15*np.sin(2*np.pi*10*f*t)*np.exp(-t*60)
    return s * np.minimum(1, t/0.002)
def pluck(f, dur=1.4):
    t = np.arange(int(SR * dur)) / SR
    s = sum((1/k) * np.sin(2*np.pi*k*f*t) * np.exp(-t*(2.5+k*1.8)) for k in range(1, 7))
    return s * np.minimum(1, t/0.002)
def epiano(f, dur=1.8):
    t = np.arange(int(SR * dur)) / SR
    s = np.sin(2*np.pi*f*t + 1.2*np.sin(2*np.pi*f*t)*np.exp(-t*3)) * np.exp(-t*2.2)
    return s * np.minimum(1, t/0.004)
_TIMBRES = {'musicbox': None, 'marimba': marimba, 'pluck': pluck, 'epiano': epiano}
def voice(f, dur):
    fn = _TIMBRES.get(TIMBRE)
    return _mb(f, dur) if fn is None else fn(f, dur)

def pad(freqs, dur):
    t = np.arange(int(SR * dur)) / SR
    s = sum(np.sin(2*np.pi*f*t) + 0.25*np.sin(2*np.pi*2*f*t + 0.3) for f in freqs) / len(freqs)
    att = np.minimum(1, t / 0.5); rel = np.minimum(1, (dur - t) / 0.6)
    return s * att * np.clip(rel, 0, 1) * (1 + 0.08 * np.sin(2*np.pi*4.5*t))

def bass(f, dur):
    t = np.arange(int(SR * dur)) / SR
    return (np.sin(2*np.pi*f*t) + 0.2*np.sin(2*np.pi*2*f*t)) * np.exp(-t * 2.2) * np.minimum(1, t / 0.01)

def jingle(dur=0.22):
    t = np.arange(int(SR * dur)) / SR
    s = np.zeros_like(t)
    for _ in range(7):
        f = rng.uniform(4500, 9500)
        s += np.sin(2*np.pi*f*t + rng.uniform(0, 6.28)) * np.exp(-t * rng.uniform(18, 30))
    s += rng.normal(0, 0.6, len(t)) * np.exp(-t * 40)
    return s / 7

CHORDS = {'F': ['F3', 'A3', 'C4'], 'Dm': ['D3', 'F3', 'A3'], 'Bb': ['Bb2', 'D3', 'F3'], 'C': ['C3', 'E3', 'G3']}
PROG = ['Dm', 'Bb', 'F', 'C']
ARP = {'F': ['F4', 'C5', 'A4', 'C5'], 'Dm': ['D4', 'A4', 'F4', 'A4'], 'Bb': ['Bb3', 'F4', 'D4', 'F4'], 'C': ['C4', 'G4', 'E4', 'G4']}
# original melody: two 4-bar phrases (note, beats)
PH_A = [('A5', 1), ('C6', .5), ('A5', .5), ('G5', 1), ('F5', 1),
        ('D5', 1.5), ('F5', .5), ('G5', 2),
        ('A5', 1), ('C6', 1), ('D6', 1), ('C6', .5), ('A5', .5),
        ('G5', 3), ('F5', 1)]
PH_B = [('D6', 1), ('C6', .5), ('D6', .5), ('A5', 2),
        ('G5', 1), ('A5', .5), ('C6', .5), ('D6', 2),
        ('F6', 1), ('D6', 1), ('C6', 1), ('A5', 1),
        ('G5', 1), ('F5', 1), ('D5', 2)]

nbars = int(TOTAL // BAR)  # 26 full bars
for b in range(nbars):
    t0 = b * BAR
    ch = PROG[b % 4]
    add(pad([hz(n) for n in CHORDS[ch]], BAR + 0.4), t0, gain=0.07 * PAD)
    root = hz(CHORDS[ch][0]) / 2
    add(bass(root, BEAT * 2), t0, gain=0.22); add(bass(root, BEAT * 2), t0 + 2 * BEAT, gain=0.16)
    for k in range(8):  # eighth-note arpeggio
        n = ARP[ch][k % 4]
        add(voice(hz(n), 1.0), t0 + k * BEAT / 2, pan=-0.35 + 0.1 * (k % 4), gain=0.11 if k % 2 else 0.14)
    if b >= 1:  # sleigh bells
        for k in range(8):
            g = 0.10 if k in (2, 6) else 0.045
            add(jingle(), t0 + k * BEAT / 2 + 0.005, pan=0.45, gain=g * BELLS)

# melody from bar 2
t = 2 * BAR
phrases = [PH_A, PH_B] * 8
for ph in phrases:
    for n, d in ph:
        if t >= nbars * BAR: break
        add(voice(hz(n), 2.2), t, pan=0.15, gain=0.26)
        t += d * BEAT

# final chord ring-out
tf = nbars * BAR
for n in ['D4', 'A4', 'D5', 'F5', 'A5', 'D6']:
    add(voice(hz(n), 3.0), tf, gain=0.16)
add(bass(hz('D2'), 3), tf, gain=0.25)
add(pad([hz('D3'), hz('F3'), hz('A3')], 2.2), tf, gain=0.07 * PAD)

# gentle chime on each scene change
for s in CUES:  # glissando punteado pentatónico en cada cambio de escena
    for k, n in enumerate(['D5', 'F5', 'G5', 'A5', 'C6', 'D6']):
        add(pluck(hz(n), 1.2), s - 0.25 + k * 0.045, pan=-0.4 + k * 0.16, gain=0.06)

# simple reverb (exponentially decaying noise IR), via FFT convolution
irl = int(SR * 1.8); ti = np.arange(irl) / SR
def ir():
    x = rng.normal(0, 1, irl) * np.exp(-ti * 3.4); x[0] = 0; return x / np.sqrt(np.sum(x**2))
def conv(x, h):
    n = 1 << int(np.ceil(np.log2(len(x) + len(h))))
    return np.fft.irfft(np.fft.rfft(x, n) * np.fft.rfft(h, n), n)[:len(x)]
Lw, Rw = conv(L, ir()), conv(R, ir())
L2, R2 = L + 0.35 * Lw, R + 0.35 * Rw

# fades, normalise
fade_in = np.minimum(1, np.arange(N) / (SR * 0.8))
tt = np.arange(N) / SR
fade_out = np.clip((TOTAL + 0.3 - tt) / 1.8, 0, 1)
L2 *= fade_in * fade_out; R2 *= fade_in * fade_out
peak = max(np.abs(L2).max(), np.abs(R2).max())
st = np.stack([L2, R2], 1) / peak * 0.89
st = st[: int(SR * TOTAL)]
out = OUT
with wave.open(out, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((st * 32767).astype('<i2').tobytes())
print('wrote', out, len(st) / SR, 's')
