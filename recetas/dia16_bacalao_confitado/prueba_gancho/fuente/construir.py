#!/usr/bin/env python3
"""Prueba de gancho del día 16 (reels de prueba). Construye una variante (A, B, C o D) SIN tocar el reel del feed.

uso: python3 construir.py A|B|C|D <carpeta_de_trabajo> [--boceto t1,t2,...]

- Parte de ../../receta.json (el del feed) y cambia SOLO la escena 1 (gancho: rótulo, frase, ilustración) con
  variantes.json; además, para las 4 por igual (bloque "_comun"): distintivo sin «Día N», escena 2 neutra (rótulo
  «Cuidado» y voz nueva «Ojo con la temperatura…»), chip «sécalo con papel» en la escena 6 y cierre sin fecha
  («Nochebuena» → «la próxima cena»).
- Voz: la 01 (gancho, fuente/voz_X) y la 02 (común, fuente/voz_comun) se piden a ElevenLabs con la misma voz, modelo
  y ajustes que el feed; las escenas 3–9 reutilizan los mp3 del feed tal cual (no se regeneran).
- --boceto: fotogramas sueltos SIN pedir voz (usa la duración de la voz del feed para la escena 1). Para ajustar
  las ilustraciones sin gastar caracteres.
- Render con plantilla/build.py y masterizado con una copia literal de dia19_merluza_salsa_verde/master.py.
"""
import json, os, sys, shutil, subprocess, importlib.util
HERE = os.path.dirname(os.path.abspath(__file__))
BASE = os.path.abspath(os.path.join(HERE, '..', '..'))
PLANT = os.path.abspath(os.path.join(BASE, '..', 'plantilla'))
var, work = sys.argv[1], os.path.abspath(sys.argv[2])
ALL = json.load(open(os.path.join(HERE, 'variantes.json')))
V, C = ALL[var], ALL['_comun']
boceto = '--boceto' in sys.argv

os.makedirs(os.path.join(work, 'voz'), exist_ok=True)
R = json.load(open(os.path.join(BASE, 'receta.json')))
R['scenes'][0] = {k: v for k, v in R['scenes'][0].items() if k not in ('illus', 'sfx')}
R['scenes'][0].update(V['gancho'])
R['scenes'][-1]['title'] = C['cierre_title']
for k, v in C.get('scene_fix', {}).items(): R['scenes'][int(k)].update(v)
json.dump(R, open(os.path.join(work, 'receta.json'), 'w'), ensure_ascii=False, indent=1)
open(os.path.join(work, 'custom.js'), 'w').write(open(os.path.join(BASE, 'custom.js')).read() + open(os.path.join(HERE, 'gancho_extra.js')).read())
shutil.copy(os.path.join(BASE, 'custom.css'), work)
for i in range(1 if boceto else 2, len(R['scenes']) + 1):
    for ext in ('mp3', 'json'): shutil.copy(os.path.join(BASE, 'voz', f'{i:02d}.{ext}'), os.path.join(work, 'voz'))
vdir = os.path.join(HERE, 'voz_' + var)
if not boceto and os.path.exists(os.path.join(vdir, '01.json')):
    for ext in ('mp3', 'json'): shutil.copy(os.path.join(vdir, f'01.{ext}'), os.path.join(work, 'voz'))

spec = importlib.util.spec_from_file_location('build', os.path.join(PLANT, 'build.py'))
B = importlib.util.module_from_spec(spec); spec.loader.exec_module(B)
_tts = B.tts
def tts(voice_id, text, prev_text, next_text, out_mp3, out_json, settings=None):
    if out_mp3.endswith('02.mp3') and 'vo' in C.get('scene_fix', {}).get('1', {}):
        # escena 2 con voz nueva, COMÚN a las 4 variantes: se genera una sola vez (sin texto previo, porque el gancho
        # cambia en cada variante) y se guarda en fuente/voz_comun
        cdir = os.path.join(HERE, 'voz_comun'); os.makedirs(cdir, exist_ok=True)
        meta, new = _tts(voice_id, text, '', next_text, os.path.join(cdir, '02.mp3'), os.path.join(cdir, '02.json'), settings)
        for ext in ('mp3', 'json'): shutil.copy(os.path.join(cdir, '02.' + ext), out_mp3.replace('.mp3', '.' + ext))
        return meta, new
    if boceto or not out_mp3.endswith('01.mp3'):   # escenas 3+: audio del feed, sin regenerar
        return json.load(open(out_json)), False
    meta, new = _tts(voice_id, text, prev_text, next_text, out_mp3, out_json, settings)
    os.makedirs(vdir, exist_ok=True)
    for ext in ('mp3', 'json'): shutil.copy(out_mp3.replace('.mp3', '.' + ext), vdir)
    return meta, new
B.tts = tts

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
