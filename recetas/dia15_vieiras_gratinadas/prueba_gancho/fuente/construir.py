#!/usr/bin/env python3
"""Prueba de gancho del día 15 (reels de prueba). Construye una variante (A o B) SIN tocar el reel del feed.

uso: python3 construir.py A|B <carpeta_de_trabajo> [--preview t1,t2,...]

- Parte de ../../receta.json (el del feed) y cambia SOLO la escena 1 (gancho: rótulo, frase, ilustración) con
  variantes.json, más la retirada de «Día N» del distintivo y la fecha («Nochebuena») del rótulo de cierre.
- Voz: las escenas 2–10 reutilizan los mp3 del feed tal cual (no se regeneran); solo la 01 se pide a ElevenLabs,
  con la misma voz, modelo y ajustes que el feed. Se guarda en fuente/voz_A|voz_B.
- Render con plantilla/build.py y masterizado con una copia literal de dia19_merluza_salsa_verde/master.py.
"""
import json, os, sys, shutil, subprocess, importlib.util
HERE = os.path.dirname(os.path.abspath(__file__))
BASE = os.path.abspath(os.path.join(HERE, '..', '..'))
PLANT = os.path.abspath(os.path.join(BASE, '..', 'plantilla'))
var, work = sys.argv[1], os.path.abspath(sys.argv[2])
V = json.load(open(os.path.join(HERE, 'variantes.json')))[var]

os.makedirs(os.path.join(work, 'voz'), exist_ok=True)
R = json.load(open(os.path.join(BASE, 'receta.json')))
R['scenes'][0].update(V['gancho'])
R['scenes'][-1]['title'] = V['cierre_title']
for k, v in V.get('scene_fix', {}).items(): R['scenes'][int(k)].update(v)
json.dump(R, open(os.path.join(work, 'receta.json'), 'w'), ensure_ascii=False, indent=1)
open(os.path.join(work, 'custom.js'), 'w').write(open(os.path.join(BASE, 'custom.js')).read() + open(os.path.join(HERE, 'gancho_extra.js')).read())
shutil.copy(os.path.join(BASE, 'custom.css'), work)
for i in range(2, len(R['scenes']) + 1):
    for ext in ('mp3', 'json'): shutil.copy(os.path.join(BASE, 'voz', f'{i:02d}.{ext}'), os.path.join(work, 'voz'))
vdir = os.path.join(HERE, 'voz_' + var)
if os.path.exists(os.path.join(vdir, '01.json')):
    for ext in ('mp3', 'json'): shutil.copy(os.path.join(vdir, f'01.{ext}'), os.path.join(work, 'voz'))

spec = importlib.util.spec_from_file_location('build', os.path.join(PLANT, 'build.py'))
B = importlib.util.module_from_spec(spec); spec.loader.exec_module(B)
_tts = B.tts
def tts(voice_id, text, prev_text, next_text, out_mp3, out_json, settings=None):
    if not out_mp3.endswith('01.mp3'):          # escenas 2+: audio del feed, sin regenerar
        return json.load(open(out_json)), False
    meta, new = _tts(voice_id, text, prev_text, next_text, out_mp3, out_json, settings)
    os.makedirs(vdir, exist_ok=True)
    for ext in ('mp3', 'json'): shutil.copy(out_mp3.replace('.mp3', '.' + ext), vdir)
    return meta, new
B.tts = tts
sys.argv = ['build.py', work] + sys.argv[3:]
B.main()
if '--preview' in sys.argv: sys.exit()

# masterizado: copia literal del master.py del día 19, apuntando al mp4 de esta variante
src = open(os.path.join(BASE, '..', 'dia19_merluza_salsa_verde', 'master.py')).read()
src = src.replace("'dia19_merluza_salsa_verde.mp4'", f"'{R['slug']}.mp4'")
open(os.path.join(work, 'master.py'), 'w').write(src)
pm = os.path.join(work, 'build', 'premaster.mp4')
if os.path.exists(pm): os.remove(pm)
subprocess.run(['python3', os.path.join(work, 'master.py')], check=True)
