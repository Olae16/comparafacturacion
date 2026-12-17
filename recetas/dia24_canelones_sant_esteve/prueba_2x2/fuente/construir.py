#!/usr/bin/env python3
"""Prueba 2×2 de los canelones de Sant Esteve (versión Jubany, la del feed) (reels de prueba): arranque (P | M) × duración (corta | larga). No toca el reel del feed.

uso: python3 construir.py P|M corta|larga <carpeta_de_trabajo> [--voz-seca | --boceto t1,t2,...]

Método: el de extra17_arroz_caldoso/prueba_arranque (arranque) y dia19_merluza_salsa_verde/prueba_duracion (duración).
- Escena 1: la del feed (rótulo, subtítulo del rótulo y su toma de voz, entera) con el distintivo «Recetas de Navidad» y el
  arranque visual de la variante (arranque_extra.js: ILL.canelP / ILL.canelM). Voz desde 0,0 s (timing.hookLead 0).
- Desde la escena 2: escenas del feed, en su orden, con sus tomas (../../voz). Con «voz», solo un trozo de frases enteras de
  una toma existente, cortado en el silencio entre palabras (recorte.py, el de la merluza y el besugo). «cambia»: solo texto
  en pantalla. P y M de la misma duración son idénticas desde la escena 2 (misma lista; la semilla aleatoria se restaura
  al salir del arranque).
- Voz: no se genera NINGUNA toma. --voz-seca pasa build.py --voz-seca y dice cuántos caracteres se gastarían (debe ser 0).
- Render con plantilla/build.py (música propia de los canelones, ../../jubany/music.py) y masterizado con una copia literal de
  dia19_merluza_salsa_verde/master.py. Resultado: ../canelones_<P|M>_<corta|larga>.mp4
"""
import json, os, sys, shutil, subprocess, importlib.util, copy
HERE = os.path.dirname(os.path.abspath(__file__))
BASE = os.path.abspath(os.path.join(HERE, '..', '..', 'jubany'))   # el reel del feed: la versión Jubany
PLANT = os.path.abspath(os.path.join(BASE, '..', '..', 'plantilla'))
sys.path.insert(0, HERE)
from recorte import fragmento

var, dur, work = sys.argv[1], sys.argv[2], os.path.abspath(sys.argv[3])
ALL = json.load(open(os.path.join(HERE, 'variantes.json')))
V, C, L = ALL[var], ALL['_comun'], ALL[dur]['escenas']
boceto, seca = '--boceto' in sys.argv, '--voz-seca' in sys.argv

vz = os.path.join(work, 'voz'); os.makedirs(vz, exist_ok=True)
for f in os.listdir(vz): os.remove(os.path.join(vz, f))
F = json.load(open(os.path.join(BASE, 'receta.json')))
R = {k: v for k, v in F.items() if k != 'scenes'}
R['slug'] = f"{C['salida']}_{var}_{dur}"
R['name'] = f'Canelones de Sant Esteve (bechamel de Jubany) · prueba 2×2 · {var} · {dur}'
R['timing'] = C['timing']
h = copy.deepcopy(F['scenes'][0])
h['badge'] = C['badge']; h['sfx'] = V['sfx']; h['minDur'] = C['minDurGancho']
h['illus'] = {**V['illus'], 'firma': h['illus']['firma'], 'top': h['illus']['top']}   # la firma de Jubany, tal cual el feed
R['scenes'] = [h]
# voz del gancho: la del feed sin «la carne de la sopa del día uno y» (fecha de la serie). Toma NUEVA y entera de esa frase
# (voz_gancho.py, 83 caracteres, misma voz y ajustes, mismo tempo.py); sustituye al empalme local de dos trozos de la toma
# 01 del feed (recorte.empalme), que dejaba una ráfaga de ~30 ms justo después del corte.
GV = os.path.join(HERE, 'voz_gancho', 'voz', '01')
for ext in ('mp3', 'json'): shutil.copy(f'{GV}.{ext}', os.path.join(vz, f'01.{ext}'))
h['vo'] = ' '.join(w['w'] for w in json.load(open(GV + '.json'))['words'])
assert 'día' not in h['vo'] and 'sopa' not in h['vo'], h['vo']
for n, e in enumerate(L, start=2):
    s = copy.deepcopy(F['scenes'][e['de'] - 1]); s.update(e.get('cambia', {}))
    dst = os.path.join(vz, f'{n:02d}')
    if 'voz' in e:
        s['vo'] = fragmento(os.path.join(BASE, 'voz', f"{e['voz']['toma']:02d}.mp3"), e['voz']['texto'], dst + '.mp3')
        s['_trozo'] = True
    else:
        for ext in ('mp3', 'json'): shutil.copy(os.path.join(BASE, 'voz', f"{e['de']:02d}.{ext}"), dst + '.' + ext)
    R['scenes'].append(s)
json.dump(R, open(os.path.join(work, 'receta.json'), 'w'), ensure_ascii=False, indent=1)
open(os.path.join(work, 'custom.js'), 'w').write(open(os.path.join(BASE, 'custom.js')).read() + '\n' + open(os.path.join(HERE, 'arranque_extra.js')).read())
for f in ('custom.css', 'music.py'): shutil.copy(os.path.join(BASE, f), work)

spec = importlib.util.spec_from_file_location('build', os.path.join(PLANT, 'build.py'))
B = importlib.util.module_from_spec(spec); spec.loader.exec_module(B)
_tts = B.tts
TROZO = {1} | {   # 1: la toma nueva del gancho, ya generada (voz_gancho.py): no se vuelve a pedir
    i + 1 for i, s in enumerate(R['scenes']) if s.get('_trozo')}
ORIG = {1: 1, **{n: e['de'] for n, e in enumerate(L, start=2)}}   # escena de la versión -> escena del feed
def tts(voice_id, text, prev_text, next_text, out_mp3, out_json, settings=None):
    n = int(os.path.basename(out_mp3)[:2])
    if n in TROZO:   # trozo de una toma del feed, recortado en local: 0 caracteres
        return json.load(open(out_json)), False
    # tomas enteras del feed: la caché se comprueba con las frases vecinas DEL FEED (con las que se generaron); si la clave
    # coincide, la toma es exactamente la del feed y se reutiliza (0 caracteres)
    de = ORIG[n]; fs = F['scenes']
    fp, fn = (fs[de - 2]['vo'] if de > 1 else ''), (fs[de]['vo'] if de < len(fs) else '')
    if os.path.exists(out_json) and json.load(open(out_json)).get('key') == B.cache_keys(voice_id, text, fp, fn, settings)[0]:
        return json.load(open(out_json)), False
    meta, new = _tts(voice_id, text, prev_text, next_text, out_mp3, out_json, settings)
    if new and not B.DRY: raise SystemExit('se iba a generar una toma nueva con ElevenLabs: no previsto en esta prueba')
    return meta, new
B.tts = tts

if seca:
    sys.argv = ['build.py', work, '--voz-seca']; B.main(); sys.exit()
if boceto:
    times = sys.argv[sys.argv.index('--boceto') + 1]
    sys.argv = ['build.py', work, '--preview']
    _sh = B.sh
    def sh(cmd, **kw):
        if '--preview' in cmd: cmd = cmd[:-1] + [times]
        return _sh(cmd, **kw)
    B.sh = sh
    B.main(); sys.exit()

sys.argv = ['build.py', work]
B.main()
src = open(os.path.join(BASE, '..', '..', 'dia19_merluza_salsa_verde', 'master.py')).read()
src = src.replace("'dia19_merluza_salsa_verde.mp4'", f"'{R['slug']}.mp4'")
open(os.path.join(work, 'master.py'), 'w').write(src)
pm = os.path.join(work, 'build', 'premaster.mp4')
if os.path.exists(pm): os.remove(pm)
subprocess.run(['python3', os.path.join(work, 'master.py')], check=True)
shutil.copy(os.path.join(work, R['slug'] + '.mp4'), os.path.join(HERE, '..', R['slug'] + '.mp4'))
print('->', os.path.join(HERE, '..', R['slug'] + '.mp4'))
