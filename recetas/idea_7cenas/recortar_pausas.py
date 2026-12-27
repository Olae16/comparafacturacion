#!/usr/bin/env python3
"""Acorta las pausas largas DENTRO de las tomas de voz (voz/NN.mp3) y reajusta las marcas de tiempo (0 caracteres de ElevenLabs).
Uso: recortar_pausas.py <voz_original> <voz_salida> [pausa_max=0.26]"""
import json, pathlib, re, shutil, subprocess, sys
src, dst = map(pathlib.Path, sys.argv[1:3]); mx = float(sys.argv[3]) if len(sys.argv) > 3 else .26
for mp3 in sorted(src.glob('*.mp3')):
    err = subprocess.run(['ffmpeg', '-i', str(mp3), '-af', 'silencedetect=noise=-38dB:d=0.12', '-f', 'null', '-'], capture_output=True, text=True).stderr
    st = [float(x) for x in re.findall(r'silence_start: ([-\d.]+)', err)]; en = [float(x) for x in re.findall(r'silence_end: ([-\d.]+)', err)]
    d = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(mp3)]))
    if len(en) < len(st): en.append(d)
    cuts = []
    for a, b in zip(st, en):
        a = max(0, a); keep = .10 if b >= d - .05 else mx
        if b - a > keep + .02: cuts.append((a + keep / 2, b - keep / 2) if b < d - .05 else (a + keep, d))
    j = json.load(open(mp3.with_suffix('.json')))
    f = lambda t: round(t - sum(max(0, min(t, b) - a) for a, b in cuts if t > a), 3)
    for w in j['words']: w['start'], w['end'] = f(w['start']), f(w['end'])
    keep, p = [], 0
    for a, b in cuts: keep.append((p, a)); p = b
    if p < d - .01: keep.append((p, d))
    fc = ';'.join(f'[0:a]atrim={a:.4f}:{b:.4f},asetpts=PTS-STARTPTS,afade=t=in:d=0.006,areverse,afade=t=in:d=0.006,areverse[s{i}]' for i, (a, b) in enumerate(keep)) + ';' + ''.join(f'[s{i}]' for i in range(len(keep))) + f'concat=n={len(keep)}:v=0:a=1[o]'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(mp3), '-filter_complex', fc, '-map', '[o]', '-b:a', '192k', str(dst / mp3.name)], check=True)
    json.dump(j, open(dst / (mp3.stem + '.json'), 'w'), ensure_ascii=False, indent=1)
    print(mp3.name, f'{d:.2f} -> {sum(b - a for a, b in keep):.2f}')
