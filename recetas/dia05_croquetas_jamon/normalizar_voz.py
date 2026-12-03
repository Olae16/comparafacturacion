#!/usr/bin/env python3
"""Sube el nivel de las locuciones (voz/NN.mp3) para que la voz quede muy por encima de la música.
Ganancia fija + limitador (no cambia la duración ni las marcas de tiempo). Idempotente: marca "gain_db" en el json.
uso: python3 normalizar_voz.py 9
"""
import json, os, subprocess, sys, glob
G = float(sys.argv[1]) if len(sys.argv) > 1 else 9
HERE = os.path.dirname(os.path.abspath(__file__))
for js in sorted(glob.glob(os.path.join(HERE, "voz", "*.json"))):
    meta = json.load(open(js)); mp3 = js[:-5] + ".mp3"
    if meta.get("gain_db"): continue
    tmp = mp3 + ".tmp.mp3"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", mp3, "-af", f"volume={G}dB,alimiter=limit=0.89:level=false",
                    "-c:a", "libmp3lame", "-b:a", "160k", tmp], check=True)
    os.replace(tmp, mp3); meta["gain_db"] = G
    json.dump(meta, open(js, "w"), ensure_ascii=False, indent=1)
