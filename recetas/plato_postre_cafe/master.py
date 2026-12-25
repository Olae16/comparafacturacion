#!/usr/bin/env python3
"""postre de café · copia de n29 (copia de n28, que viene de n27, que es copia del master.py del día 19) · masterizado final, solo en esta carpeta (no toca plantilla/build.py).
build.py deja la mezcla con loudnorm de una pasada (suele quedar en torno a −14,8 LUFS). Aquí:
1) ganancia para llegar a −14 LUFS integrados,
2) limitador de picos con sobremuestreo ×4 (aproxima un limitador de true peak) a −2 dBFS (el AAC sube el pico unas décimas),
3) remux con el vídeo sin recodificar y comprobación final: ≈ −14 LUFS y pico real ≤ −1 dBTP.
uso: python3 master.py   (lee y reescribe plato_postre_cafe.mp4; guarda el original en build/premaster.mp4)"""
import os, re, shutil, subprocess
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, 'plato_postre_cafe.mp4')
B = os.path.join(HERE, 'build')
SRC = os.path.join(B, 'premaster.mp4')
if not os.path.exists(SRC): shutil.copy(OUT, SRC)


def meas(path):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', path, '-af', 'ebur128=peak=true', '-f', 'null', '-'],
                       capture_output=True, text=True).stderr
    s = r[r.rindex('Summary:'):]
    return float(re.search(r'I:\s+(-?[\d.]+) LUFS', s).group(1)), float(re.search(r'Peak:\s+(-?[\d.]+) dBFS', s).group(1))


raw = os.path.join(B, 'mix.wav'); lim = os.path.join(B, 'mix_lim.wav')
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', SRC, '-vn', '-ac', '2', '-ar', '48000', raw], check=True)
I0, P0 = meas(raw); print(f'entrada: {I0} LUFS, pico real {P0} dBTP')
gain = -14.0 - I0
for _ in range(4):
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', raw, '-af',
                    f'volume={gain:.2f}dB,aresample=192000,alimiter=limit=0.79:attack=2:release=80:level=false,aresample=48000',
                    lim], check=True)
    I, P = meas(lim); print(f'ganancia {gain:+.2f} dB -> {I} LUFS, pico real {P} dBTP')
    if abs(I + 14) <= 0.15: break
    gain += -14.0 - I
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', SRC, '-i', lim, '-map', '0:v', '-map', '1:a', '-c:v', 'copy',
                '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', OUT], check=True)
I, P = meas(OUT); print(f'final (AAC): {I} LUFS, pico real {P} dBTP')
