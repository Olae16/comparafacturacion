#!/usr/bin/env python3
"""Prueba de gancho de las almejas a la marinera (reels de prueba). Construye una variante (A, B, C o D) SIN tocar el reel del feed.
Mismo método y casi el mismo código que dia22_salsa_rosa_coctel/prueba_gancho y extra21_rape_alangostado/prueba_gancho.

uso: python3 construir.py A|B|C|D <carpeta_de_trabajo> [--voz-seca | --boceto t1,t2,...]

- Parte de ../../receta.json (el del feed) y cambia SOLO la escena 1 (gancho: rótulo, frase, plano) con variantes.json;
  además, igual en las cuatro (bloque "_comun", "scene_fix"): escena 2 neutra (sin «El error», que adelantaba el gancho B):
  distintivo, rótulo y voz; la voz es la toma del feed con «El error: no purgarlas» sustituido por «Primero, púrgalas»
  (empalme en fuente/voz_comun/02, hecho con empalme_escena2.py).
- Escenas 3–10: la voz del feed tal cual (los mp3 no se regeneran aunque cambie la frase vecina).
- Voz: solo la 01 (fuente/voz_X) se pide a ElevenLabs, con la misma voz, modelo y ajustes que el feed.
- --voz-seca: dice qué tomas se generarían y cuántos caracteres costarían, sin llamar a la API ni renderizar.
- --boceto: fotogramas sueltos SIN pedir voz (usa la voz 01 del feed).
- Render con plantilla/build.py y masterizado con una copia literal de dia19_merluza_salsa_verde/master.py.
"""
import json, os, sys, shutil, subprocess, importlib.util
HERE = os.path.dirname(os.path.abspath(__file__))
BASE = os.path.abspath(os.path.join(HERE, '..', '..'))
PLANT = os.path.abspath(os.path.join(BASE, '..', 'plantilla'))
var, work = sys.argv[1], os.path.abspath(sys.argv[2])
ALL = json.load(open(os.path.join(HERE, 'variantes.json')))
V, C = ALL[var], ALL['_comun']
boceto, seca = '--boceto' in sys.argv, '--voz-seca' in sys.argv

os.makedirs(os.path.join(work, 'voz'), exist_ok=True)
R = json.load(open(os.path.join(BASE, 'receta.json')))
R['scenes'][0] = {k: v for k, v in R['scenes'][0].items() if k not in ('illus', 'sfx', 'title', 'badge', 'vo', 'sub')}
R['scenes'][0].update(V['gancho'])
for k, v in C.get('scene_fix', {}).items(): R['scenes'][int(k)].update(v)
json.dump(R, open(os.path.join(work, 'receta.json'), 'w'), ensure_ascii=False, indent=1)
open(os.path.join(work, 'custom.js'), 'w').write(open(os.path.join(BASE, 'custom.js')).read() + open(os.path.join(HERE, 'gancho_extra.js')).read())
shutil.copy(os.path.join(BASE, 'custom.css'), work)
for i in range(1, len(R['scenes']) + 1):
    for ext in ('mp3', 'json'): shutil.copy(os.path.join(BASE, 'voz', f'{i:02d}.{ext}'), os.path.join(work, 'voz'))
if os.path.exists(os.path.join(HERE, 'voz_comun', '02.mp3')):
    for ext in ('mp3', 'json'): shutil.copy(os.path.join(HERE, 'voz_comun', f'02.{ext}'), os.path.join(work, 'voz'))
vdir = os.path.join(HERE, 'voz_' + var)
if not boceto:
    for ext in ('mp3', 'json'):
        os.remove(os.path.join(work, 'voz', f'01.{ext}'))
        if os.path.exists(os.path.join(vdir, f'01.{ext}')): shutil.copy(os.path.join(vdir, f'01.{ext}'), os.path.join(work, 'voz'))

spec = importlib.util.spec_from_file_location('build', os.path.join(PLANT, 'build.py'))
B = importlib.util.module_from_spec(spec); spec.loader.exec_module(B)
_tts = B.tts
def tts(voice_id, text, prev_text, next_text, out_mp3, out_json, settings=None):
    n = os.path.basename(out_mp3)[:2]
    if boceto or n != '01':   # escenas 2+ (y todo en boceto): audio del feed, sin regenerar
        return json.load(open(out_json)), False
    meta, new = _tts(voice_id, text, '', next_text, out_mp3, out_json, settings)
    if new and not B.DRY:
        os.makedirs(vdir, exist_ok=True)
        for ext in ('mp3', 'json'): shutil.copy(out_mp3.replace('.mp3', '.' + ext), vdir)
    return meta, new
B.tts = tts

if seca:
    sys.argv = ['build.py', work, '--voz-seca']; B.main(); sys.exit()
if boceto:
    times = sys.argv[sys.argv.index('--boceto') + 1]
    sys.argv = ['build.py', work, '--preview']
    _sh = B.sh
    def sh(cmd, **kw):   # sustituye los tiempos automáticos de --preview por los pedidos
        if '--preview' in cmd: cmd = cmd[:-1] + [times]
        return _sh(cmd, **kw)
    B.sh = sh
    B.main(); sys.exit()

sys.argv = ['build.py', work]
B.main()

# masterizado: copia literal del master.py del día 19, apuntando al mp4 de esta variante
src = open(os.path.join(BASE, '..', 'dia19_merluza_salsa_verde', 'master.py')).read()
src = src.replace("'dia19_merluza_salsa_verde.mp4'", f"'{R['slug']}.mp4'")
open(os.path.join(work, 'master.py'), 'w').write(src)
pm = os.path.join(work, 'build', 'premaster.mp4')
if os.path.exists(pm): os.remove(pm)
subprocess.run(['python3', os.path.join(work, 'master.py')], check=True)
