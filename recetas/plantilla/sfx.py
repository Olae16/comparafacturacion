#!/usr/bin/env python3
"""Synthesized kitchen sound effects (no samples, no AI).
usage: sfx.py <total_seconds> <events_json> <out.wav>
events: [{"type": "boil|splash|ice|ding|sizzle|crunch|pour|whoosh|pop|knife|clink", "t": sec, "dur": sec, "gain": 1.0}]
"""
import numpy as np, wave, sys, json

SR = 48000
rng = np.random.default_rng(5)


def band(x, lo, hi):
    n = len(x); X = np.fft.rfft(x); f = np.fft.rfftfreq(n, 1 / SR)
    X[(f < lo) | (f > hi)] = 0
    return np.fft.irfft(X, n)


def env(n, a=0.005, r=0.2):
    t = np.arange(n) / SR
    return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / max(r, 1e-4))


def norm(x):
    m = np.abs(x).max()
    return x / m if m > 0 else x


def boil(d):
    n = int(SR * d); t = np.arange(n) / SR
    base = band(rng.normal(0, 1, n), 80, 900) * (0.5 + 0.3 * np.sin(2 * np.pi * 0.7 * t))
    out = norm(base) * 0.35
    for _ in range(int(d * 14)):
        s = rng.integers(0, max(1, n - 4000)); L = int(SR * rng.uniform(.02, .06)); tt = np.arange(L) / SR
        f0 = rng.uniform(250, 700)
        out[s:s + L] += np.sin(2 * np.pi * (f0 + 2500 * tt) * tt) * np.exp(-tt * 70) * rng.uniform(.3, .8)
    fade = np.minimum(1, np.minimum(t / .4, (d - t) / .4))
    return out * fade


def splash(d=0.7):
    n = int(SR * d)
    x = norm(band(rng.normal(0, 1, n), 400, 5000)) * env(n, .003, .18)
    t = np.arange(n) / SR
    thump = np.sin(2 * np.pi * (140 - 80 * t) * t) * np.exp(-t * 18)
    return x * .8 + thump * .6


def ice(d=0.9):
    n = int(SR * d); out = np.zeros(n)
    for _ in range(rng.integers(4, 7)):
        s = rng.integers(0, int(n * .6)); L = int(SR * .25); tt = np.arange(L) / SR
        f = rng.uniform(2200, 5200)
        out[s:s + L] += (np.sin(2 * np.pi * f * tt) + .5 * np.sin(2 * np.pi * f * 2.7 * tt)) * np.exp(-tt * 28) * rng.uniform(.4, 1)
    return out


def ding(d=1.8):
    n = int(SR * d); t = np.arange(n) / SR
    return sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t * k) for f, a, k in
               [(1568, 1, 2.2), (3136, .4, 4), (4320, .25, 6), (2093, .3, 3)]) * np.minimum(1, t / .002)


def sizzle(d):
    n = int(SR * d); t = np.arange(n) / SR
    x = band(rng.normal(0, 1, n), 2500, 11000)
    crack = (rng.random(n) < 0.002) * rng.uniform(1, 4, n)
    crack = np.convolve(crack, np.exp(-np.arange(300) / 40), 'same')
    am = 0.6 + 0.4 * np.abs(np.sin(2 * np.pi * 3.1 * t))
    return norm(x * am + band(crack * rng.normal(0, 1, n), 1500, 9000)) * np.minimum(1, np.minimum(t / .3, (d - t) / .4))


def crunch(d=0.35):
    n = int(SR * d); out = np.zeros(n)
    for _ in range(9):
        s = rng.integers(0, int(n * .7)); L = int(SR * rng.uniform(.01, .04))
        out[s:s + L] += rng.normal(0, 1, L) * np.exp(-np.arange(L) / (L / 4))
    return band(out, 600, 7000)


def pour(d):
    n = int(SR * d); t = np.arange(n) / SR
    x = band(rng.normal(0, 1, n), 300, 2200) * (0.7 + 0.3 * np.sin(2 * np.pi * 9 * t + 2 * np.sin(2 * np.pi * .8 * t)))
    return norm(x) * np.minimum(1, np.minimum(t / .25, (d - t) / .35))


def whoosh(d=0.5):
    n = int(SR * d); t = np.arange(n) / SR
    x = rng.normal(0, 1, n); out = np.zeros(n); seg = n // 8
    for i in range(8):
        lo = 300 + i * 500
        out[i * seg:(i + 1) * seg] = band(x[i * seg:(i + 1) * seg], lo, lo * 2.5)
    return norm(out) * np.sin(np.pi * t / d) ** 2


def pop(d=0.15):
    n = int(SR * d); t = np.arange(n) / SR
    return np.sin(2 * np.pi * (520 - 1400 * t) * t) * np.exp(-t * 35)


def knife(d=0.3):
    n = int(SR * d); t = np.arange(n) / SR
    return norm(band(rng.normal(0, 1, n), 1800, 8000)) * np.exp(-t * 14) + .6 * np.sin(2 * np.pi * 180 * t) * np.exp(-t * 40)


def clink(d=0.8):
    n = int(SR * d); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * 2700 * t) + .6 * np.sin(2 * np.pi * 4100 * t) + .3 * np.sin(2 * np.pi * 6900 * t)) * np.exp(-t * 9)


FX = {'boil': boil, 'splash': splash, 'ice': ice, 'ding': ding, 'sizzle': sizzle, 'crunch': crunch,
      'pour': pour, 'whoosh': whoosh, 'pop': pop, 'knife': knife, 'clink': clink}
LEVEL = {'boil': .25, 'splash': .55, 'ice': .35, 'ding': .3, 'sizzle': .22, 'crunch': .5, 'pour': .3,
         'whoosh': .25, 'pop': .4, 'knife': .45, 'clink': .35}

if __name__ == '__main__':
    total = float(sys.argv[1]); events = json.loads(sys.argv[2]); outp = sys.argv[3]
    N = int(SR * total); L = np.zeros(N); R = np.zeros(N)
    for e in events:
        fn = FX[e['type']]
        x = fn(e['dur']) if 'dur' in e else fn()
        x = norm(x) * LEVEL[e['type']] * e.get('gain', 1.0)
        i = int(e['t'] * SR)
        if i >= N: continue
        x = x[:N - i]; pan = e.get('pan', 0.0)
        L[i:i + len(x)] += x * np.sqrt(.5 * (1 - pan)); R[i:i + len(x)] += x * np.sqrt(.5 * (1 + pan))
    st = np.stack([L, R], 1)
    pk = np.abs(st).max()
    if pk > .98: st = st / pk * .98
    with wave.open(outp, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((st * 32767).astype('<i2').tobytes())
    print('sfx', len(events), 'events ->', outp)
