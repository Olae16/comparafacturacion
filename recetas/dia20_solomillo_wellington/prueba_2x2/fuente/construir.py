#!/usr/bin/env python3
"""Solomillo Wellington · test 2×2 (arranque × duración) para reels de prueba. Construye una de las cuatro versiones SIN tocar
el reel del feed. Mezcla los dos métodos de modelo:
  - arranque (extra17_arroz_caldoso/prueba_arranque): P y M solo cambian la ilustración y los efectos de la escena 1;
    mismo rótulo, mismo subtítulo y la MISMA toma de voz (la del gancho del feed). La semilla se guarda y se restaura en el
    arranque, para que el resto de escenas salga idéntico en P y M.
  - duración (dia19_merluza_salsa_verde/prueba_duracion y extra18_besugo_horno/prueba_duracion): lista de escenas del feed
    por duración; las tomas se usan enteras o en trozos de frases enteras (recorte.py, copia del de la merluza).

uso: python3 construir.py P|M corta|larga <carpeta_de_trabajo> [--voz-seca | --boceto t1,t2,...]

- Voz: NINGUNA toma nueva. Todas salen de ../../voz (ya tratadas con tempo.py). tts() se sustituye: si faltara una toma,
  se para en vez de llamar a ElevenLabs. --voz-seca pasa build.py --voz-seca e informa de los caracteres (debe dar 0).
- Render con plantilla/build.py (música propia del Wellington, ../../music.py) y masterizado con una copia literal de
  dia19_merluza_salsa_verde/master.py. Resultado: ../wellington_<P|M>_<corta|larga>.mp4
"""
import json, os, sys, shutil, subprocess, importlib.util, copy
HERE = os.path.dirname(os.path.abspath(__file__))
BASE = os.path.abspath(os.path.join(HERE, '..', '..'))
PLANT = os.path.abspath(os.path.join(BASE, '..', 'plantilla'))
sys.path.insert(0, HERE)
from recorte import fragmento

var, dur_, work = sys.argv[1], sys.argv[2], os.path.abspath(sys.argv[3])
ALL = json.load(open(os.path.join(HERE, 'variantes.json')))
COM, V, LISTA = ALL['_comun'], ALL[var], ALL[dur_]
boceto, seca = '--boceto' in sys.argv, '--voz-seca' in sys.argv

vz = os.path.join(work, 'voz'); os.makedirs(vz, exist_ok=True)
for f in os.listdir(vz): os.remove(os.path.join(vz, f))
F = json.load(open(os.path.join(BASE, 'receta.json')))
R = {k: v for k, v in F.items() if k != 'scenes'}
R['slug'] = f'wellington_{var}_{dur_}'
R['name'] = 'Solomillo Wellington · prueba 2×2'
R['timing'] = COM['timing']
g = copy.deepcopy(F['scenes'][0]); g.update(COM['gancho']); g['illus'] = V['illus']; g['sfx'] = V['sfx']
R['scenes'] = [g]
for ext in ('mp3', 'json'): shutil.copy(os.path.join(BASE, 'voz', f'01.{ext}'), os.path.join(vz, f'01.{ext}'))
for n, e in enumerate(LISTA, start=2):
    s = copy.deepcopy(F['scenes'][e['de'] - 1]); s.update(e.get('cambia', {}))
    dst = os.path.join(vz, f'{n:02d}')
    if 'voz' in e:
        s['vo'] = fragmento(os.path.join(BASE, 'voz', f"{e['voz']['toma']:02d}.mp3"), e['voz']['texto'], dst + '.mp3')
    else:
        for ext in ('mp3', 'json'): shutil.copy(os.path.join(BASE, 'voz', f"{e['de']:02d}.{ext}"), dst + '.' + ext)
    R['scenes'].append(s)
json.dump(R, open(os.path.join(work, 'receta.json'), 'w'), ensure_ascii=False, indent=1)
open(os.path.join(work, 'custom.js'), 'w').write(open(os.path.join(BASE, 'custom.js')).read() + '\n' + open(os.path.join(HERE, 'arranque_extra.js')).read())
for f in ('custom.css', 'music.py'): shutil.copy(os.path.join(BASE, f), work)

spec = importlib.util.spec_from_file_location('build', os.path.join(PLANT, 'build.py'))
B = importlib.util.module_from_spec(spec); spec.loader.exec_module(B)


def tts(voice_id, text, prev_text, next_text, out_mp3, out_json, settings=None):
    """todas las tomas ya están en work/voz (del feed, enteras o en trozos): no se genera ninguna"""
    if not os.path.exists(out_json): raise SystemExit(f'falta la toma {out_mp3}: no se genera voz nueva en esta prueba')
    meta = json.load(open(out_json)); meta.setdefault('chars', 0)
    return meta, False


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
src = open(os.path.join(BASE, '..', 'dia19_merluza_salsa_verde', 'master.py')).read()
src = src.replace("'dia19_merluza_salsa_verde.mp4'", f"'{R['slug']}.mp4'")
open(os.path.join(work, 'master.py'), 'w').write(src)
pm = os.path.join(work, 'build', 'premaster.mp4')
if os.path.exists(pm): os.remove(pm)
subprocess.run(['python3', os.path.join(work, 'master.py')], check=True)
shutil.copy(os.path.join(work, R['slug'] + '.mp4'), os.path.join(HERE, '..', R['slug'] + '.mp4'))
print('->', os.path.join(HERE, '..', R['slug'] + '.mp4'))
