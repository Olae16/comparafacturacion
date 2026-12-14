#!/usr/bin/env python3
"""Prueba de la caché de voz de build.py, SIN gastar caracteres: la llamada a ElevenLabs se sustituye por un simulacro.

uso: python3 test_voz_cache.py

Comprueba que:
1. la primera pasada genera las 3 tomas y cada una recibe su contexto (previous_text / next_text);
2. una segunda pasada sin cambios no genera nada;
3. al cambiar SOLO la frase 2, se regenera SOLO la 2 (antes se regeneraban también la 1 y la 3), y la 2 se genera
   con el contexto de sus vecinas;
4. una toma antigua (solo con la clave "key" de antes, sin "tkey") se sigue reutilizando si su clave coincide,
   como hasta ahora, y desde ese momento lleva "tkey" y ya no depende de sus vecinas;
5. cambiar la voz o los ajustes sí regenera.
"""
import base64, importlib.util, json, os, sys, tempfile
sys.dont_write_bytecode = True
HERE = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location('build', os.path.join(HERE, 'build.py'))
B = importlib.util.module_from_spec(spec); spec.loader.exec_module(B)

calls = []
def fake(voice_id, body):
    calls.append(body)
    txt = body['text']
    return {'audio_base64': base64.b64encode(b'MP3 simulado').decode(),
            'alignment': {'characters': list(txt), 'character_start_times_seconds': [i * .05 for i in range(len(txt))],
                          'character_end_times_seconds': [i * .05 + .05 for i in range(len(txt))]}}
B.elevenlabs = fake

VOICE, S = 'voz_de_prueba', {**B.SETTINGS, 'speed': 1.1}
tmp = tempfile.mkdtemp()


def pasada(textos, voice=VOICE, settings=S):
    calls.clear(); nuevas = []
    for i, t in enumerate(textos):
        mp3 = os.path.join(tmp, f'{i + 1:02d}.mp3')
        _, new = B.tts(voice, t, textos[i - 1] if i else '', textos[i + 1] if i + 1 < len(textos) else '',
                       mp3, mp3[:-4] + '.json', settings)
        if new: nuevas.append(i + 1)
    return nuevas, list(calls)


ok = True
def check(cond, msg):
    global ok; ok &= cond; print(('OK   ' if cond else 'FALLO') + ' ' + msg)


T = ['Frase uno.', 'El error: el aceite demasiado caliente.', 'El truco: sesenta y cinco grados.']
n, c = pasada(T)
check(n == [1, 2, 3], f'1ª pasada genera 1, 2 y 3 -> {n}')
check(c[1].get('previous_text') == T[0] and c[1].get('next_text') == T[2], '1ª pasada: la 2 se genera con su contexto')
n, _ = pasada(T)
check(n == [], f'2ª pasada sin cambios no genera nada -> {n}')
T2 = [T[0], 'Ojo con la temperatura: si burbujea, lo estás friendo.', T[2]]
n, c = pasada(T2)
check(n == [2], f'cambia SOLO la frase 2 -> se regenera solo la 2 -> {n}')
check(len(c) == 1 and c[0].get('previous_text') == T2[0] and c[0].get('next_text') == T2[2], 'la 2 nueva se genera con el contexto de sus vecinas')
check(sum(len(b['text']) for b in c) == len(T2[1]), f'caracteres gastados: {sum(len(b["text"]) for b in c)} (solo los de la frase 2)')

# toma antigua: solo "key" (formato anterior); con su contexto intacto se reutiliza igual que antes
js = os.path.join(tmp, '01.json'); m = json.load(open(js)); m.pop('tkey')
m['key'], _ = B.cache_keys(VOICE, T2[0], '', T2[1], S); json.dump(m, open(js, 'w'))
n, _ = pasada(T2)
check(n == [], f'toma antigua (solo "key") con su contexto se reutiliza -> {n}')
check('tkey' in json.load(open(js)), 'a la toma antigua se le añade "tkey" al reutilizarla')
n, _ = pasada([T2[0], 'Otra frase dos.', T2[2]])
check(n == [2], f'después, cambiar su vecina ya no la regenera -> {n}')

n, _ = pasada(T2, settings={**S, 'speed': 1.0})
check(n == [1, 2, 3], f'cambiar los ajustes sí regenera todo -> {n}')
n, _ = pasada(T2, voice='otra_voz')
check(n == [1, 2, 3], f'cambiar la voz sí regenera todo -> {n}')

# modo seco: no llama a la API
B.DRY = True; calls.clear()
n, c = pasada([T2[0], 'Frase dos cambiada.', T2[2]], voice='otra_voz')
check(n == [2] and c == [], f'modo seco: informa de la 2 y no llama a la API -> {n}, llamadas {len(c)}')
print('\nTODO BIEN' if ok else '\nHAY FALLOS'); sys.exit(0 if ok else 1)
