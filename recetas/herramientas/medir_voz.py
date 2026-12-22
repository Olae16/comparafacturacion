"""Voz frente a música (criterio del CEO, 22 dic): mono 16 kHz, tramos de 100 ms.
Huecos = el 15 % de tramos con menos energía en banda de voz (300–3400 Hz); voz = el 45 % con más.
margen = nivel total (dB) de los tramos de voz − nivel total de los huecos  (≥ 14 dB)
graves = en los tramos de voz, banda 50–250 Hz − banda 300–3400 Hz       (≤ −8 dB)"""
import subprocess, sys, json
import numpy as np
def medir(path):
    raw = subprocess.run(['ffmpeg','-nostdin','-v','error','-i',path,'-vn','-ac','1','-ar','16000','-f','s16le','-'],capture_output=True).stdout
    x = np.frombuffer(raw, np.int16).astype(float)/32768
    n = 1600; k = len(x)//n; F = x[:k*n].reshape(k, n) * np.hanning(n)
    S = np.abs(np.fft.rfft(F, axis=1))**2; f = np.fft.rfftfreq(n, 1/16000)
    tot = S.sum(1)+1e-12; voz = S[:, (f>=300)&(f<=3400)].sum(1)+1e-12; baj = S[:, (f>=50)&(f<=250)].sum(1)+1e-12
    o = np.argsort(voz); h = o[:int(.15*k)]; v = o[-int(.45*k):]
    db = lambda a: 10*np.log10(a.mean())
    return {'margen_db': round(db(tot[v]) - db(tot[h]), 1), 'graves_db': round(db(baj[v]) - db(voz[v]), 1),
            'cumple': bool(db(tot[v]) - db(tot[h]) >= 14 and db(baj[v]) - db(voz[v]) <= -8)}
if __name__ == '__main__':
    for p in sys.argv[1:]:
        print(p.split('/')[-1], json.dumps(medir(p)))
