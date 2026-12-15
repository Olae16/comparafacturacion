#!/usr/bin/env python3
"""Prueba de arranque (reels de prueba). Construye la variante P o M SIN tocar el reel del feed.
Mismo método que dia15_vieiras_gratinadas/prueba_gancho y dia16_bacalao_confitado/prueba_gancho.

uso: python3 construir.py P|M <carpeta_de_trabajo> [--boceto t1,t2,...] [--voz-seca]

- Parte de ../../receta.json (el del feed) y cambia SOLO el arranque visual de la escena 1 (ilustración y efectos)
  con variantes.json. P y M comparten rótulo, píldora y frase de voz (las del feed). Bloque "_comun", igual en P y M:
  distintivo sin «Día N», duración mínima de la escena 1, cierre sin fecha y recortes de voz.
- Voz: TODAS las tomas son las del feed (fuente: ../../voz), pasadas por plantilla/build.py, que las reutiliza por
  caché. No se genera ninguna. «recortes»: una toma del feed se corta en local tras una palabra (sin ElevenLabs).
- --voz-seca: informa de los caracteres que se gastarían (debe salir 0) y no renderiza.
- --boceto: fotogramas sueltos (render.cjs --preview) para ajustar las ilustraciones.
- Render con plantilla/build.py y masterizado con una copia literal de dia19_merluza_salsa_verde/master.py.
  Resultado: ../<salida>_<P|M>.mp4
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
s0 = R['scenes'][0]
s0['badge'] = C['badge']
s0['illus'] = V['illus']
s0['sfx'] = V['sfx']
if 'hook_minDur' in C: s0['minDur'] = C['hook_minDur']
if 'cierre_title' in C: R['scenes'][-1]['title'] = C['cierre_title']
for k, v in C.get('scene_fix', {}).items(): R['scenes'][int(k)].update(v)
json.dump(R, open(os.path.join(work, 'receta.json'), 'w'), ensure_ascii=False, indent=1)
open(os.path.join(work, 'custom.js'), 'w').write(open(os.path.join(BASE, 'custom.js')).read() + '\n' + open(os.path.join(HERE, 'arranque_extra.js')).read())
for f in ('custom.css', 'music.py'):
    if os.path.exists(os.path.join(BASE, f)): shutil.copy(os.path.join(BASE, f), work)
for i in range(1, len(R['scenes']) + 1):
    for ext in ('mp3', 'json'): shutil.copy(os.path.join(BASE, 'voz', f'{i:02d}.{ext}'), os.path.join(work, 'voz'))

# recortes locales de tomas del feed (p. ej. quitar «Y esta noche, otra receta de Navidad.»): se corta el mp3 tras la
# palabra indicada y se quitan esas palabras del json (subtítulos). La clave de caché no cambia: build.py la reutiliza.
for rc in C.get('recortes', []):
    n = rc['escena']; mp3 = os.path.join(work, 'voz', f'{n:02d}.mp3'); js = mp3[:-4] + '.json'
    meta = json.load(open(js)); words = meta['words']; last = max(i for i, w in enumerate(words) if w['w'] == rc['tras'])
    cut = words[last]['end'] + rc.get('margen', .2)
    tmp = mp3 + '.tmp.mp3'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', mp3, '-af', f'atrim=0:{cut:.3f},afade=t=out:st={cut - .08:.3f}:d=0.08',
                    '-c:a', 'libmp3lame', '-b:a', '128k', tmp], check=True)
    os.replace(tmp, mp3); meta['words'] = words[:last + 1]; meta['recorte'] = rc
    json.dump(meta, open(js, 'w'), ensure_ascii=False, indent=1)

spec = importlib.util.spec_from_file_location('build', os.path.join(PLANT, 'build.py'))
B = importlib.util.module_from_spec(spec); spec.loader.exec_module(B)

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

_tts = B.tts
def tts(*a, **kw):   # salvaguarda: aquí no se genera ninguna toma nueva
    meta, new = _tts(*a, **kw)
    if new: raise SystemExit('se iba a generar una toma nueva con ElevenLabs: no previsto en la prueba de arranque')
    return meta, new
B.tts = tts
sys.argv = ['build.py', work]
B.main()

# masterizado: copia literal del master.py del día 19, apuntando al mp4 de esta variante
src = open(os.path.join(BASE, '..', 'dia19_merluza_salsa_verde', 'master.py')).read()
src = src.replace("'dia19_merluza_salsa_verde.mp4'", f"'{R['slug']}.mp4'")
open(os.path.join(work, 'master.py'), 'w').write(src)
pm = os.path.join(work, 'build', 'premaster.mp4')
if os.path.exists(pm): os.remove(pm)
subprocess.run(['python3', os.path.join(work, 'master.py')], check=True)
shutil.copy(os.path.join(work, R['slug'] + '.mp4'), os.path.join(HERE, '..', f"{C['salida']}_{var}.mp4"))
print('->', os.path.join(HERE, '..', f"{C['salida']}_{var}.mp4"))
