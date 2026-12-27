"""Medida del encargo para la voz de hombre: margen voz/huecos con medir_voz.py (≥ 14 dB) y graves SOLO en los huecos entre frases (≤ −8 dB):
banda 50–250 Hz − banda 300–3400 Hz, en tramos de 100 ms del vídeo final donde no hay palabras (0,15 s de guarda). uso: medir_gonzalo.py <mp4> <data.json> <herramientas>"""
import json, sys, subprocess, numpy as np
sys.path.insert(0, sys.argv[3]); sys.dont_write_bytecode = True
import medir_voz
m = medir_voz.medir(sys.argv[1]); x = np.frombuffer(subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-i', sys.argv[1], '-vn', '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True).stdout, np.int16) / 32768
W = [(w['start'], w['end']) for s in json.load(open(sys.argv[2]))['scenes'] for w in s['words']]; k = len(x) // 1600; F = x[:k * 1600].reshape(k, 1600) * np.hanning(1600); S = np.abs(np.fft.rfft(F, axis=1)) ** 2; f = np.fft.rfftfreq(1600, 1 / 16000)
h = [i for i in range(k) if all(i * .1 + .1 < a - .15 or i * .1 > b + .15 for a, b in W) and i * .1 < W[-1][1] + 1]
e = lambda a, b: 10 * np.log10(S[h][:, (f >= a) & (f <= b)].sum(1).mean() + 1e-12); g = e(50, 250) - e(300, 3400)
print(json.dumps({'margen_db': m['margen_db'], 'graves_musica_en_huecos_db': round(float(g), 1), 'tramos': len(h), 'cumple': bool(m['margen_db'] >= 14 and g <= -8), 'script_medir_voz': m}))
