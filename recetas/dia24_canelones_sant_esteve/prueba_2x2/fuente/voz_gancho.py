#!/usr/bin/env python3
"""Toma NUEVA y entera de la voz del gancho (sustituye al empalme local, que dejaba una ráfaga de ~30 ms tras el corte).
Texto: «Canelones de Sant Esteve con la bechamel de Nandu Jubany: su secreto es la cebolla.» (84 caracteres).
Misma voz y ajustes que el feed (Gloria, jubany/receta.json), mismo modelo (plantilla/build.py); next_text = la voz de la
escena 2 del feed (solo entonación). Sale en voz_gancho/voz_orig/01.*; luego voz_gancho/tempo.py (copia de jubany/tempo.py,
mismo atempo que el feed) la deja en voz_gancho/voz/01.*, que es la que usa construir.py.
uso: python3 voz_gancho.py --voz-seca   |   python3 voz_gancho.py   (y después: python3 voz_gancho/tempo.py <atempo>)"""
import json, os, sys, importlib.util
HERE = os.path.dirname(os.path.abspath(__file__))
BASE = os.path.abspath(os.path.join(HERE, '..', '..', 'jubany'))
TEXTO = 'Canelones de Sant Esteve con la bechamel de Nandu Jubany: su secreto es la cebolla.'
spec = importlib.util.spec_from_file_location('build', os.path.join(BASE, '..', '..', 'plantilla', 'build.py'))
B = importlib.util.module_from_spec(spec); spec.loader.exec_module(B)
F = json.load(open(os.path.join(BASE, 'receta.json')))
B.DRY = '--voz-seca' in sys.argv
out = os.path.join(HERE, 'voz_gancho', 'voz_orig', '01.mp3')
meta, new = B.tts(F['voice']['id'], TEXTO, '', F['scenes'][1]['vo'], out, out[:-4] + '.json', {**B.SETTINGS, **F['voice'].get('settings', {})})
print(('[voz seca] ' if B.DRY else '') + f"caracteres {'que se gastarían' if B.DRY else 'gastados'}: {meta['chars'] if new else 0}")
