#!/usr/bin/env python3
"""Reel traducido a partir de un reel del feed, SIN tocar el original ni plantilla/.

uso: python3 traducir_reel.py <carpeta_receta> <capa.json> [--voz-seca] [--boceto t1,t2,...] [--miniatura] [--control]
p. ej.: python3 traducir_reel.py .. receta.en.json --voz-seca

Lo mecánico (no necesita criterio):
 1. Funde ../receta.json con la capa de idioma (receta.<lang>.json): por escena, los campos que lleva la capa
    sustituyen a los del original (badge, title, sub, chips, chip, vo...). Dibujos, efectos, música y estilo, intactos.
    Escribe el resultado en <aquí>/receta.json.
 2. custom.js del original con las sustituciones de texto de la capa ("custom_js": [[viejo, nuevo], ...]); falla si
    alguna no aparece (así no se cuela un rótulo sin traducir en silencio).
 3. Copia de plantilla/ en build/ con engine.html localizado ("Paso N de M", "Truco", lang) — la plantilla real no cambia.
 4. Voz: plantilla/build.py con la misma voz y ajustes del original; las tomas se guardan en <aquí>/voz (caché por texto),
    así que repetir el render no gasta caracteres. Tope de seguridad: MAX_CHARS.
 5. Render + música + efectos con build.py, y masterizado con una copia literal de dia19_merluza_salsa_verde/master.py.
 6. --miniatura: fotograma 0 sin textos (miniatura.png).  --control: control/ (fotogramas 0, 1, 2, cada 5 s; bordes cada 0,5 s).
"""
import json, os, sys, shutil, subprocess, importlib.util, re
HERE = os.path.dirname(os.path.abspath(__file__))
BASE = os.path.abspath(sys.argv[1])
LAYER = json.load(open(os.path.abspath(sys.argv[2])))
PLANT = os.path.abspath(os.path.join(BASE, '..', 'plantilla'))
MASTER = os.path.abspath(os.path.join(BASE, '..', 'dia19_merluza_salsa_verde', 'master.py'))
MAX_CHARS = 1200
work = os.path.join(HERE, 'build', 'work'); os.makedirs(work, exist_ok=True)
os.makedirs(os.path.join(HERE, 'voz'), exist_ok=True)
if not os.path.islink(os.path.join(work, 'voz')): os.symlink(os.path.join(HERE, 'voz'), os.path.join(work, 'voz'))

# 1. receta fundida
R = json.load(open(os.path.join(BASE, 'receta.json')))
if len(LAYER['scenes']) != len(R['scenes']): raise SystemExit('la capa no tiene el mismo número de escenas que el original')
R['slug'], R['name'], R['lang'] = LAYER['slug'], LAYER['name'], LAYER['lang']
R.pop('day', None)
for s, t in zip(R['scenes'], LAYER['scenes']): s.update(t)
for k in ('timing', 'voice', 'music'):
    if k in LAYER: R[k] = {**R.get(k, {}), **LAYER[k]}
json.dump(R, open(os.path.join(HERE, 'receta.json'), 'w'), ensure_ascii=False, indent=1)
shutil.copy(os.path.join(HERE, 'receta.json'), os.path.join(work, 'receta.json'))

# 2. custom.js / custom.css / music.py
if os.path.exists(os.path.join(BASE, 'custom.js')):
    js = open(os.path.join(BASE, 'custom.js')).read()
    for old, new in LAYER.get('custom_js', []):
        if old not in js: raise SystemExit(f'custom.js: no aparece {old!r}')
        js = js.replace(old, new)
    open(os.path.join(work, 'custom.js'), 'w').write(js)
for f in ('custom.css', 'music.py'):
    if os.path.exists(os.path.join(BASE, f)): shutil.copy(os.path.join(BASE, f), work)

# 3. plantilla localizada
PL = os.path.join(HERE, 'build', 'plantilla_' + LAYER['lang'])
if os.path.exists(PL): shutil.rmtree(PL)
shutil.copytree(PLANT, PL, ignore=shutil.ignore_patterns('__pycache__'))
E = LAYER.get('engine', {}); eng = open(os.path.join(PL, 'engine.html')).read()
step = E.get('step', 'Paso {n} de {m}').replace('{n}', '${++stepN}').replace('{m}', '${steps}')
n0 = eng.count('`Paso ${++stepN} de ${steps}`')
eng = eng.replace('`Paso ${++stepN} de ${steps}`', '`' + step + '`').replace("(s.badge||'Truco')", f"(s.badge||{json.dumps(E.get('trick', 'Truco'))})")
eng = eng.replace('<html lang="es">', f'<html lang="{E.get("html_lang", LAYER["lang"])}">')
if n0 != 2: raise SystemExit(f'engine.html: esperaba 2 rótulos «Paso N de M», hay {n0} (¿cambió la plantilla?)')
open(os.path.join(PL, 'engine.html'), 'w').write(eng)

spec = importlib.util.spec_from_file_location('build', os.path.join(PL, 'build.py'))
B = importlib.util.module_from_spec(spec); spec.loader.exec_module(B)
_tts = B.tts; gastado = [0]
def tts(voice_id, text, *a, **kw):
    if gastado[0] + len(text) > MAX_CHARS: raise SystemExit(f'tope de {MAX_CHARS} caracteres de ElevenLabs')
    meta, new = _tts(voice_id, text, *a, **kw)
    if new and not B.DRY: gastado[0] += len(text)
    return meta, new
B.tts = tts

if '--voz-seca' in sys.argv:
    sys.argv = ['build.py', work, '--voz-seca']; B.main(); sys.exit()
if '--boceto' in sys.argv:
    times = sys.argv[sys.argv.index('--boceto') + 1]; _sh = B.sh
    def sh(cmd, **kw):
        if '--preview' in cmd: cmd = cmd[:-1] + [times]
        return _sh(cmd, **kw)
    B.sh = sh; sys.argv = ['build.py', work, '--preview']; B.main(); sys.exit()

data = os.path.join(work, 'build', 'data.json')
if '--miniatura' in sys.argv or '--control' in sys.argv:
    pass
else:
    sys.argv = ['build.py', work]; B.main()
    print(f'ElevenLabs: {gastado[0]} caracteres nuevos en esta pasada')
    src = open(MASTER).read().replace("'dia19_merluza_salsa_verde.mp4'", f"'{R['slug']}.mp4'")
    open(os.path.join(work, 'master.py'), 'w').write(src)
    pm = os.path.join(work, 'build', 'premaster.mp4')
    if os.path.exists(pm): os.remove(pm)
    subprocess.run(['python3', os.path.join(work, 'master.py')], check=True)
    shutil.copy(os.path.join(work, R['slug'] + '.mp4'), os.path.join(HERE, R['slug'] + '.mp4'))
    print('->', os.path.join(HERE, R['slug'] + '.mp4'))

if '--miniatura' in sys.argv or '--todo' in sys.argv:
    js = f"""const {{ chromium }} = require('playwright'); const fs = require('fs');
(async () => {{ const b = await chromium.launch(); const pg = await b.newPage({{ viewport: {{ width: 1080, height: 1920 }}, deviceScaleFactor: 1 }});
await pg.addInitScript('window.RECIPE = ' + fs.readFileSync({json.dumps(data)}, 'utf8') + ';');
await pg.goto('file://' + {json.dumps(os.path.join(PL, 'engine.html'))}); await pg.evaluate(() => document.fonts.ready);
await pg.evaluate(() => {{ render(0); document.querySelectorAll('.scene .a').forEach(e => e.style.visibility = 'hidden'); document.getElementById('subs').style.visibility = 'hidden'; }});
await pg.screenshot({{ path: {json.dumps(os.path.join(HERE, 'miniatura.png'))} }}); await b.close(); }})();"""
    open(os.path.join(work, 'mini.cjs'), 'w').write(js)
    subprocess.run(['node', os.path.join(work, 'mini.cjs')], check=True); print('-> miniatura.png')

if '--control' in sys.argv or '--todo' in sys.argv:
    subprocess.run(['python3', os.path.join(HERE, 'control_en.py'), os.path.join(HERE, R['slug'] + '.mp4'), os.path.join(HERE, 'control'), os.path.join(BASE, os.path.basename(BASE) + '.mp4')], check=True)
