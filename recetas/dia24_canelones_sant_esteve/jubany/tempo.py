#!/usr/bin/env python3
"""Día 24 (canelones de Sant Esteve, versión Jubany) · copia del tempo.py del día 20 (solomillo Wellington), que es copia del extra 15 (pollo relleno), que a su vez copia el del día 12 largo: acorta las pausas largas de la voz y la acelera un poco, sin gastar caracteres de ElevenLabs.

La voz elegida (Gloria) es cálida pero pausada (~12 caracteres/s y pausas de 0,5–0,8 s en cada coma).
Lee voz_orig/NN.mp3 + NN.json (salida original de ElevenLabs con marcas de tiempo) y escribe
voz/NN.mp3 + NN.json normalizados a -19 LUFS, con las pausas > MAXP recortadas a KEEP y un atempo TEMPO, reajustando las
marcas de tiempo de cada palabra. Conserva la "key" de caché para que build.py no vuelva a llamar a la API.
uso: python3 tempo.py [TEMPO]
"""
import json, os, sys, subprocess, glob
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
TEMPO = float(sys.argv[1]) if len(sys.argv) > 1 else 1.15
SR, WIN, TH, MAXP, KEEP, HEAD, TAILK = 44100, 0.01, -52, 0.26, 0.17, 0.03, 0.12

TARGET = -19.0  # LUFS por clip: la voz de Gloria sale de ElevenLabs a ~-40 LUFS (las otras, ~-20)

def lufs(path):
    out = subprocess.run(["ffmpeg", "-v", "info", "-i", path, "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr
    return float([l for l in out.splitlines() if l.strip().startswith("I:")][-1].split()[1])

def load(path):
    raw = subprocess.check_output(["ffmpeg", "-v", "error", "-i", path, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"])
    return np.frombuffer(raw, np.float32)

for src in sorted(glob.glob(os.path.join(HERE, "voz_orig", "*.mp3"))):
    name = os.path.basename(src)[:-4]
    meta = json.load(open(src[:-4] + ".json"))
    x = load(src).copy(); n = int(SR * WIN)
    x *= 10 ** ((TARGET - lufs(src)) / 20)            # 1) normalizar sonoridad
    pk = np.abs(x).max()
    if pk > 0.89: x *= 0.89 / pk                       #    sin pasar de -1 dBFS
    rms = np.array([np.sqrt(np.mean(x[i:i + n] ** 2) + 1e-12) for i in range(0, len(x), n)])
    quiet = 20 * np.log10(rms) < TH
    # tramos de silencio [a,b) en segundos
    runs, i = [], 0
    while i < len(quiet):
        if quiet[i]:
            j = i
            while j < len(quiet) and quiet[j]: j += 1
            runs.append((i * WIN, j * WIN)); i = j
        else: i += 1
    dur = len(x) / SR
    cuts = []  # (start, end) de audio a quitar
    for a, b in runs:
        if a <= 0.001: cuts.append((0, max(0, b - HEAD))); continue
        if b >= dur - WIN: cuts.append((a + TAILK, dur)); continue
        if b - a > MAXP:
            mid = (a + b) / 2; cuts.append((mid - (b - a - KEEP) / 2, mid + (b - a - KEEP) / 2))
    cuts = [(a, b) for a, b in cuts if b - a > 0.005]
    def remap(t):
        removed = sum(min(b, t) - a for a, b in cuts if t > a)
        return (t - removed) / TEMPO
    keep, last = [], 0.0
    for a, b in cuts:
        if a > last: keep.append((last, a))
        last = b
    if last < dur: keep.append((last, dur))
    y = np.concatenate([x[int(a * SR):int(b * SR)] for a, b in keep])
    # micro-fundidos en las uniones para evitar clics
    tmp = os.path.join(HERE, "build", f"_t{name}.f32"); os.makedirs(os.path.dirname(tmp), exist_ok=True)
    y.astype(np.float32).tofile(tmp)
    out = os.path.join(HERE, "voz", name + ".mp3")
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", tmp,
                    "-af", f"atempo={TEMPO}", "-ar", "44100", "-b:a", "128k", out], check=True)
    os.remove(tmp)
    meta2 = dict(meta); meta2["words"] = [{"w": w["w"], "start": round(remap(w["start"]), 3), "end": round(remap(w["end"]), 3)} for w in meta["words"]]
    meta2["tempo"] = {"atempo": TEMPO, "max_pause": MAXP, "orig_dur": round(dur, 3), "new_dur": round(len(y) / SR / TEMPO, 3)}
    json.dump(meta2, open(out[:-4] + ".json", "w"), ensure_ascii=False, indent=1)
    print(name, f"{dur:.2f} -> {len(y)/SR/TEMPO:.2f} s")
