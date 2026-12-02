#!/usr/bin/env python3
"""Acelera las locuciones ya generadas (voz/NN.mp3) sin volver a gastar caracteres de ElevenLabs.
Aplica atempo (mantiene el tono) y escala las marcas de tiempo de voz/NN.json.
Idempotente: marca cada json con "tempo" y no vuelve a procesar el mismo archivo.
uso: python3 acelerar_voz.py 1.2
"""
import json, os, subprocess, sys, glob
TEMPO = float(sys.argv[1]) if len(sys.argv) > 1 else 1.2
HERE = os.path.dirname(os.path.abspath(__file__))
for js in sorted(glob.glob(os.path.join(HERE, "voz", "*.json"))):
    meta = json.load(open(js)); mp3 = js[:-5] + ".mp3"
    if meta.get("tempo"): continue
    tmp = mp3 + ".tmp.mp3"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", mp3, "-filter:a", f"atempo={TEMPO}", "-c:a", "libmp3lame", "-b:a", "160k", tmp], check=True)
    os.replace(tmp, mp3)
    for w in meta["words"]:
        w["start"] = round(w["start"] / TEMPO, 3); w["end"] = round(w["end"] / TEMPO, 3)
    meta["tempo"] = TEMPO
    json.dump(meta, open(js, "w"), ensure_ascii=False, indent=1)
    print("acelerado", os.path.basename(mp3))
