#!/usr/bin/env python3
"""Prueba de gancho del puré de Robuchon (reels de prueba). Construye una variante (A, B, C o D) SIN tocar el reel del feed.
Mismo método que dia16_bacalao_confitado/prueba_gancho y dia18_patatas_hasselback/prueba_gancho.

uso: python3 construir.py A|B|C|D <carpeta_de_trabajo> [--voz-seca | --boceto t1,t2,...]

- Parte de ../../receta.json (el del feed, la versión con estrellas) y cambia SOLO la escena 1 (gancho: rótulo, frase,
  plano) con variantes.json; además, igual en las cuatro (bloque "_comun"): escena 2 neutra (rótulo, ilustración y voz
  nuevos: «Patata, mantequilla, leche y sal.», sin récord ni estrellas, que contestaban al gancho de autoridad).
- Voz: la 01 (gancho, fuente/voz_X) y la 02 (común, fuente/voz_comun; se genera una sola vez y sin texto previo, porque
  el gancho cambia en cada variante) se piden a ElevenLabs con la misma voz, modelo y ajustes que el feed. Escenas 3–10:
  los mp3 del feed tal cual (no se regeneran). D reutiliza la toma 01 de ../../sin_estrellas («El puré que hizo famoso
  a Joël Robuchon.»): 0 caracteres.
- --voz-seca: dice qué tomas se generarían y cuántos caracteres costarían, sin llamar a la API ni renderizar.
- --boceto: fotogramas sueltos SIN pedir voz (usa las duraciones de la voz del feed para las escenas 1 y 2).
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
R['scenes'][1] = {k: v for k, v in R['scenes'][1].items() if k not in ('illus', 'sfx', 'title', 'badge', 'vo', 'chips', 'titleSize')}
R['scenes'][1].update(C['escena2'])
json.dump(R, open(os.path.join(work, 'receta.json'), 'w'), ensure_ascii=False, indent=1)
CJ = open(os.path.join(BASE, 'custom.js')).read()
# arreglo de un defecto del feed (escena 3, «Batidora: puré chicle»): el mango de la cuchara que estira el puré subía hasta
# cruzar el chip «mejor, pasapurés» y el título. Aquí la cuchara sube menos (300 → 200 px) y el mango es más corto (270 → 180).
for old, new in (("const sx = 600 + wob * .6, sy = 1080 - up * 300;", "const sx = 600 + wob * .6, sy = 1080 - up * 200;"),
                 ("mk('rect', { x: -10, y: -300, width: 20, height: 270, rx: 10, fill: '#cfd5da' }, spoon);",
                  "mk('rect', { x: -10, y: -210, width: 20, height: 180, rx: 10, fill: '#cfd5da' }, spoon);")):
    assert CJ.count(old) == 1, old
    CJ = CJ.replace(old, new)
open(os.path.join(work, 'custom.js'), 'w').write(CJ + open(os.path.join(HERE, 'gancho_extra.js')).read())
shutil.copy(os.path.join(BASE, 'custom.css'), work)
for f in os.listdir(os.path.join(work, 'voz')): os.remove(os.path.join(work, 'voz', f))
for i in range(1 if boceto else 3, len(R['scenes']) + 1):
    for ext in ('mp3', 'json'): shutil.copy(os.path.join(BASE, 'voz', f'{i:02d}.{ext}'), os.path.join(work, 'voz'))
vdir, cdir = os.path.join(HERE, 'voz_' + var), os.path.join(HERE, 'voz_comun')
if not boceto:
    for d, n in ((vdir, '01'), (cdir, '02')):
        for ext in ('mp3', 'json'):
            if os.path.exists(os.path.join(d, f'{n}.{ext}')): shutil.copy(os.path.join(d, f'{n}.{ext}'), os.path.join(work, 'voz'))

spec = importlib.util.spec_from_file_location('build', os.path.join(PLANT, 'build.py'))
B = importlib.util.module_from_spec(spec); spec.loader.exec_module(B)
_tts = B.tts
def tts(voice_id, text, prev_text, next_text, out_mp3, out_json, settings=None):
    n = os.path.basename(out_mp3)[:2]
    if boceto or n not in ('01', '02'):   # escenas 3+: audio del feed, sin regenerar
        return json.load(open(out_json)), False
    if n == '02': prev_text = ''          # común a las cuatro: sin el gancho como contexto
    meta, new = _tts(voice_id, text, prev_text, next_text, out_mp3, out_json, settings)
    if new and not B.DRY:
        d = vdir if n == '01' else cdir
        os.makedirs(d, exist_ok=True)
        for ext in ('mp3', 'json'): shutil.copy(out_mp3.replace('.mp3', '.' + ext), d)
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
