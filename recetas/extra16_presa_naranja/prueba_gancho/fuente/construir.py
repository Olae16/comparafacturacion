#!/usr/bin/env python3
"""Prueba de gancho de la presa ibérica a la naranja (reels de prueba, formato largo). Construye A o B SIN tocar el feed.
Método: el de extra21_rape_alangostado/prueba_gancho y extra19_coulant/prueba_gancho (gancho nuevo en la escena 1) con la
duración larga de extra22_pastel_cabracho_arzak/prueba_2x2 (el feed entero, quitando solo las frases con fecha).

uso: python3 construir.py A|B <carpeta_de_trabajo> [--voz-seca | --boceto t1,t2,...]

- Escena 1: gancho de la variante (variantes.json): rótulo, píldora, frase de voz y plano (gancho_extra.js). Voz desde 0,0 s.
- Escena 2: la escena 1 del feed (distintivo, rótulo «Presa a la naranja / de los Hermanos Torres» y su subtítulo, sin
  tocar) con su toma de voz SIN «Jugosísima,» (empalme de dos trozos de la toma del feed, cortados en el silencio entre
  palabras: 0 caracteres). Queda «Presa ibérica a la naranja: la receta de los Hermanos Torres. Y con un truco: la salsa
  empieza por un caramelo.»
- Escenas 3–14: las escenas 2–13 del feed con sus tomas; en la 12 y la 13 del feed, un trozo de frases enteras
  (recorte.py, el del cabracho) sin las frases con fecha.
- Voz: solo la 01 se pide a ElevenLabs (voz, modelo y ajustes del feed; sin texto previo y con la escena 2 como
  siguiente) y se acelera ×1,15 con atempo, como el feed (../../retempo.py). Se guarda en fuente/voz_X/.
- --voz-seca: dice qué tomas se generarían y cuántos caracteres costarían, sin llamar a la API ni renderizar.
- --boceto: fotogramas sueltos (si aún no hay toma 01, usa la duración de la del feed).
- Render con plantilla/build.py (música del feed, ../../music.py) y masterizado con una copia literal de
  dia19_merluza_salsa_verde/master.py. Resultado: ../presa_X.mp4
"""
import json, os, sys, shutil, subprocess, importlib.util, copy
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
BASE = os.path.abspath(os.path.join(HERE, '..', '..'))
PLANT = os.path.abspath(os.path.join(BASE, '..', 'plantilla'))
sys.path.insert(0, HERE); sys.dont_write_bytecode = True
from recorte import fragmento, load, quietest, norm, SR
TEMPO = 1.15

var, work = sys.argv[1], os.path.abspath(sys.argv[2])
ALL = json.load(open(os.path.join(HERE, 'variantes.json')))
V, C = ALL[var], ALL['_comun']
boceto, seca = '--boceto' in sys.argv, '--voz-seca' in sys.argv
vz = os.path.join(work, 'voz'); os.makedirs(vz, exist_ok=True)
for f in os.listdir(vz): os.remove(os.path.join(vz, f))
vdir = os.path.join(HERE, 'voz_' + var)


def empalme(src_mp3, quita, out_mp3):
    """quita palabras sueltas de una toma: corta en el punto más silencioso antes y después de cada una y une los trozos"""
    meta = json.load(open(src_mp3[:-4] + '.json')); W = meta['words']; x = load(src_mp3)
    drop = {i for i, w in enumerate(W) if norm(w['w']) in {norm(q) for q in quita}}
    keep, segs, a = [], [], 0.0
    for i in sorted(drop):
        b = quietest(x, W[i - 1]['end'] - .02, W[i]['start'] + .03); segs.append((a, b))
        a = quietest(x, W[i]['end'] - .02, W[i + 1]['start'] + .03)
    segs.append((a, len(x) / SR))
    f = int(SR * .012); parts, words, off = [], [], 0.0
    for (s, e) in segs:
        y = x[int(s * SR):int(e * SR)].copy(); y[:f] *= np.linspace(0, 1, f); y[-f:] *= np.linspace(1, 0, f); parts.append(y)
        words += [{'w': w['w'], 'start': round(w['start'] - s + off, 3), 'end': round(w['end'] - s + off, 3)}
                  for i, w in enumerate(W) if i not in drop and w['start'] >= s and w['end'] <= e]
        off += e - s
    tmp = out_mp3 + '.f32'; np.concatenate(parts).astype(np.float32).tofile(tmp)
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', tmp, '-b:a', '128k', out_mp3], check=True)
    os.remove(tmp)
    txt = ' '.join(w['w'] for w in words)
    json.dump({'words': words, 'chars': 0, 'de': {'toma': os.path.basename(src_mp3), 'tramos_s': [[round(s, 3), round(e, 3)] for s, e in segs]}},
              open(out_mp3[:-4] + '.json', 'w'), ensure_ascii=False, indent=1)
    return txt


F = json.load(open(os.path.join(BASE, 'receta.json')))
R = {k: v for k, v in F.items() if k != 'scenes'}
R['slug'] = f'presa_{var}'; R['name'] = f'Presa ibérica a la naranja · prueba de gancho · {var}'
R['timing'] = C['timing']
hook = {'type': 'hook', 'badge': C['badge'], 'subs': False, **V['gancho']}
s2 = copy.deepcopy(F['scenes'][0])
s2['vo'] = empalme(os.path.join(BASE, 'voz', '01.mp3'), C['escena2']['quita'], os.path.join(vz, '02.mp3')).replace('Torres. y ', 'Torres. Y ')
TROZO = {2}
R['scenes'] = [hook, s2]
rec = {r['de']: r for r in C['recortes']}
for de in range(2, len(F['scenes']) + 1):
    s = copy.deepcopy(F['scenes'][de - 1]); n = len(R['scenes']) + 1; dst = os.path.join(vz, f'{n:02d}')
    if de in rec:
        s['vo'] = fragmento(os.path.join(BASE, 'voz', f'{de:02d}.mp3'), rec[de]['texto'], dst + '.mp3'); TROZO.add(n)
    else:
        for ext in ('mp3', 'json'): shutil.copy(os.path.join(BASE, 'voz', f'{de:02d}.{ext}'), dst + '.' + ext)
        TROZO.add(n)   # toma del feed tal cual: no se regenera aunque cambie la frase vecina
    R['scenes'].append(s)
json.dump(R, open(os.path.join(work, 'receta.json'), 'w'), ensure_ascii=False, indent=1)
open(os.path.join(work, 'custom.js'), 'w').write(open(os.path.join(BASE, 'custom.js')).read() + '\n' + open(os.path.join(HERE, 'gancho_extra.js')).read())
for f in ('custom.css', 'music.py'): shutil.copy(os.path.join(BASE, f), work)
have = os.path.exists(os.path.join(vdir, '01.json')) and json.load(open(os.path.join(vdir, '01.json'))).get('vo') == hook['vo']
if have:
    for ext in ('mp3', 'json'): shutil.copy(os.path.join(vdir, f'01.{ext}'), vz)
elif boceto:
    for ext in ('mp3', 'json'): shutil.copy(os.path.join(BASE, 'voz', f'01.{ext}'), vz)

spec = importlib.util.spec_from_file_location('build', os.path.join(PLANT, 'build.py'))
B = importlib.util.module_from_spec(spec); spec.loader.exec_module(B)
_tts = B.tts
def tts(voice_id, text, prev_text, next_text, out_mp3, out_json, settings=None):
    n = int(os.path.basename(out_mp3)[:2])
    if n in TROZO or have or boceto:
        return json.load(open(out_json)), False
    meta, new = _tts(voice_id, text, '', next_text, out_mp3, out_json, settings)
    if new and not B.DRY:
        tmp = out_mp3 + '.tmp.mp3'
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', out_mp3, '-af', f'atempo={TEMPO}', '-b:a', '128k', tmp], check=True)
        os.replace(tmp, out_mp3)
        for w in meta['words']: w['start'] = round(w['start'] / TEMPO, 3); w['end'] = round(w['end'] / TEMPO, 3)
        meta['tempo'] = TEMPO; meta['vo'] = text
        json.dump(meta, open(out_json, 'w'), ensure_ascii=False, indent=1)
        os.makedirs(vdir, exist_ok=True)
        for ext in ('mp3', 'json'): shutil.copy(out_mp3[:-4] + '.' + ext, vdir)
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
src = open(os.path.join(BASE, '..', 'dia19_merluza_salsa_verde', 'master.py')).read()
src = src.replace("'dia19_merluza_salsa_verde.mp4'", f"'{R['slug']}.mp4'")
open(os.path.join(work, 'master.py'), 'w').write(src)
pm = os.path.join(work, 'build', 'premaster.mp4')
if os.path.exists(pm): os.remove(pm)
subprocess.run(['python3', os.path.join(work, 'master.py')], check=True)
shutil.copy(os.path.join(work, R['slug'] + '.mp4'), os.path.join(HERE, '..', R['slug'] + '.mp4'))
print('->', os.path.join(HERE, '..', R['slug'] + '.mp4'))
