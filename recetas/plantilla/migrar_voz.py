#!/usr/bin/env python3
"""Añade la clave de caché nueva ("tkey": texto + voz + modelo + ajustes) a las tomas antiguas de una o varias recetas,
SIN llamar a ElevenLabs y sin tocar ningún mp3. Solo se migra una toma si su clave antigua ("key") coincide con el
receta.json actual: eso demuestra que el texto, la voz y los ajustes son los suyos. Las que no coinciden se dejan
como están (build.py las regeneraría igual que antes).

Para qué: una toma antigua sin "tkey" aún depende de sus frases vecinas; si se cambia una vecina ANTES de volver a
construir la receta, se regeneraría. Tras migrar, ya no. (build.py también la migra sola la primera vez que la
reutiliza.)

uso: python3 migrar_voz.py ../dia17_trufas_chocolate [otras…]            # solo informa
     python3 migrar_voz.py ../dia17_trufas_chocolate [otras…] --aplicar   # escribe "tkey" en voz/NN.json
"""
import importlib.util, json, os, sys
sys.dont_write_bytecode = True
HERE = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location('build', os.path.join(HERE, 'build.py'))
B = importlib.util.module_from_spec(spec); spec.loader.exec_module(B)
aplicar = '--aplicar' in sys.argv
for rdir in [a for a in sys.argv[1:] if not a.startswith('--')]:
    R = json.load(open(os.path.join(rdir, 'receta.json'))); sc = R['scenes']
    vid, S = R['voice']['id'], {**B.SETTINGS, **R['voice'].get('settings', {})}
    res = {'ya tenía tkey': 0, 'migrable': 0, 'no coincide': 0}
    for i, s in enumerate(sc):
        js = os.path.join(rdir, 'voz', f'{i + 1:02d}.json')
        if not os.path.exists(js): res['no coincide'] += 1; continue
        m = json.load(open(js))
        key, tkey = B.cache_keys(vid, s['vo'], sc[i - 1]['vo'] if i else '', sc[i + 1]['vo'] if i + 1 < len(sc) else '', S)
        if m.get('tkey') == tkey: res['ya tenía tkey'] += 1
        elif m.get('key') == key:
            res['migrable'] += 1
            if aplicar: m['tkey'] = tkey; json.dump(m, open(js, 'w'), ensure_ascii=False, indent=1)
        else: res['no coincide'] += 1
    print(os.path.basename(os.path.abspath(rdir)), res, '(aplicado)' if aplicar and res['migrable'] else '')
