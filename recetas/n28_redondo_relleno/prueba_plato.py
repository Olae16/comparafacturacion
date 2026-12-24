#!/usr/bin/env python3
"""Renderiza un fotograma de prueba del plato (sin voz ni build): python3 prueba_plato.py A|B salida.png"""
import json, os, subprocess, sys
H = os.path.dirname(os.path.abspath(__file__)); P = os.path.join(os.path.dirname(H), 'plantilla')
v, out = sys.argv[1], sys.argv[2]
R = {"slug": "prueba", "theme": "RR", "scenes": [{"type": "vacia", "start": 0, "end": 5, "words": [], "subs": False,
     "illus": {"type": "prueba", "v": v}}], "total": 5,
     "customJS": open(os.path.join(H, 'custom.js')).read() + "\nSCENES.vacia=()=>{};",
     "customCSS": open(os.path.join(H, 'custom.css')).read() if os.path.exists(os.path.join(H, 'custom.css')) else ""}
os.makedirs('/tmp/claude-0/s/266256418854/scratchpad/pp', exist_ok=True)
dp = '/tmp/claude-0/s/266256418854/scratchpad/pp/data.json'; json.dump(R, open(dp, 'w'), ensure_ascii=False)
subprocess.run(['node', os.path.join(P, 'render.cjs'), dp, '/tmp/claude-0/s/266256418854/scratchpad/pp/x.mp4', '30', '--preview', '0.5'], check=True)
from PIL import Image
im = Image.open('/tmp/claude-0/s/266256418854/scratchpad/pp/x_t0.5.jpg'); im.save(out)
im.resize((150, 267), Image.LANCZOS).save(out.replace('.png', '_150.png'))
