#!/usr/bin/env python3
"""Prueba de duración del besugo al horno (reels de prueba). Construye una versión (30, 60 o 90) SIN tocar el reel del feed.

uso: python3 construir.py 30|60|90 <carpeta_de_trabajo> [--voz-seca | --boceto t1,t2,...]

- Parte de ../../receta.json (el del feed). Las tres versiones llevan el MISMO arranque nuevo (bloque "_comun" de
  duraciones.json: rótulo, frase y plano) y después solo escenas del feed, sin cambiar su orden.
- Voz: las escenas del feed reutilizan sus tomas (../../voz, ya tratadas con tempo.py). Si una escena lleva «voz», se
  usa solo un trozo de una toma existente: frases enteras, cortadas en el silencio entre palabras (recorte.py). No se
  regenera nada.
- La única toma nueva es la del gancho, igual en las tres. Se pide a ElevenLabs con la misma voz, modelo y ajustes que el
  feed, se guarda tal cual en fuente/voz_gancho/orig y se trata con el mismo proceso que el feed (tempo_gancho.py, copia
  del tempo.py del besugo: −19 LUFS, pausas largas recortadas y atempo 1,15) → fuente/voz_gancho/01.mp3.
- --voz-seca: dice qué tomas se generarían y cuántos caracteres costarían, sin llamar a la API ni renderizar.
- --boceto: fotogramas sueltos SIN pedir voz (si aún no existe la toma del gancho, usa una pista muda de 2,2 s).
- Render con plantilla/build.py (con la música propia del besugo, ../../music.py) y masterizado con una copia literal de
  dia19_merluza_salsa_verde/master.py.
"""
import json, os, sys, shutil, subprocess, importlib.util, copy
HERE = os.path.dirname(os.path.abspath(__file__))
BASE = os.path.abspath(os.path.join(HERE, '..', '..'))
PLANT = os.path.abspath(os.path.join(BASE, '..', 'plantilla'))
sys.path.insert(0, HERE)
from recorte import fragmento
from tempo_gancho import tratar

ver, work = sys.argv[1], os.path.abspath(sys.argv[2])
ALL = json.load(open(os.path.join(HERE, 'duraciones.json')))
LISTA, COM = ALL[ver], ALL['_comun']
boceto, seca = '--boceto' in sys.argv, '--voz-seca' in sys.argv
VG = os.path.join(HERE, 'voz_gancho')

vz = os.path.join(work, 'voz'); os.makedirs(vz, exist_ok=True)
for f in os.listdir(vz): os.remove(os.path.join(vz, f))
F = json.load(open(os.path.join(BASE, 'receta.json')))
R = {k: v for k, v in F.items() if k != 'scenes'}
R['slug'] = f'besugo_{ver}'
R['timing'] = COM['timing']
R['scenes'] = [copy.deepcopy(COM['gancho'])]
for n, e in enumerate(LISTA, start=2):
    s = copy.deepcopy(F['scenes'][e['de'] - 1]); s.update(e.get('cambia', {}))
    dst = os.path.join(vz, f'{n:02d}')
    if 'voz' in e:
        t = e['voz']['toma']
        s['vo'] = fragmento(os.path.join(BASE, 'voz', f'{t:02d}.mp3'), e['voz']['texto'], dst + '.mp3')
    else:
        for ext in ('mp3', 'json'): shutil.copy(os.path.join(BASE, 'voz', f"{e['de']:02d}.{ext}"), dst + '.' + ext)
    R['scenes'].append(s)
json.dump(R, open(os.path.join(work, 'receta.json'), 'w'), ensure_ascii=False, indent=1)
open(os.path.join(work, 'custom.js'), 'w').write(open(os.path.join(BASE, 'custom.js')).read() + open(os.path.join(HERE, 'gancho_extra.js')).read())
for f in ('custom.css', 'music.py'): shutil.copy(os.path.join(BASE, f), work)
if os.path.exists(os.path.join(VG, '01.json')):
    for ext in ('mp3', 'json'): shutil.copy(os.path.join(VG, f'01.{ext}'), os.path.join(vz, f'01.{ext}'))
elif boceto:   # sin toma del gancho todavía: pista muda de 2,2 s, solo para ver fotogramas
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=mono', '-t', '2.2', os.path.join(vz, '01.mp3')], check=True)
    json.dump({'words': [], 'chars': 0}, open(os.path.join(vz, '01.json'), 'w'))

spec = importlib.util.spec_from_file_location('build', os.path.join(PLANT, 'build.py'))
B = importlib.util.module_from_spec(spec); spec.loader.exec_module(B)
_tts = B.tts
def tts(voice_id, text, prev_text, next_text, out_mp3, out_json, settings=None):
    if boceto or not out_mp3.endswith('01.mp3'):   # escenas 2+: tomas del feed (enteras o en trozos), sin regenerar
        return json.load(open(out_json)), False
    od = os.path.join(VG, 'orig'); os.makedirs(od, exist_ok=True)
    # el contexto es el mismo en las tres versiones (sin frase previa; la siguiente, la del feed tras el gancho
    # original), para que la toma sea idéntica en 30, 60 y 90
    meta, new = _tts(voice_id, text, '', F['scenes'][1]['vo'], os.path.join(od, '01.mp3'), os.path.join(od, '01.json'), settings)
    if B.DRY: return meta, new
    if new or not os.path.exists(os.path.join(VG, '01.json')):
        tratar(os.path.join(od, '01.mp3'), os.path.join(VG, '01.mp3'))
    for ext in ('mp3', 'json'): shutil.copy(os.path.join(VG, f'01.{ext}'), out_mp3.replace('.mp3', '.' + ext))
    return json.load(open(out_json)), new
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

src = open(os.path.join(BASE, '..', 'dia19_merluza_salsa_verde', 'master.py')).read()
src = src.replace("'dia19_merluza_salsa_verde.mp4'", f"'{R['slug']}.mp4'")
open(os.path.join(work, 'master.py'), 'w').write(src)
pm = os.path.join(work, 'build', 'premaster.mp4')
if os.path.exists(pm): os.remove(pm)
subprocess.run(['python3', os.path.join(work, 'master.py')], check=True)
