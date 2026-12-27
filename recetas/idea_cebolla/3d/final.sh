#!/bin/bash
# línea de tiempo + rótulos sobre los clips (4 tramos en paralelo) + mezcla. PY=python con cv2
set -e; cd "$(dirname "$0")/.."
python3 -B - <<'P'
import sys, json; sys.path.insert(0, '../plantilla'); import build as b
R = json.load(open('receta.json')); T = R['timing']; t = 0; sc = R['scenes']
for i, s in enumerate(sc):
    m = 'voz/%02d.mp3' % (i + 1); d = b.dur(m); l = T['hookLead'] if i == 0 else T['lead']; s['start'] = round(t, 3); s['voStart'] = round(t + l, 3)
    s['words'] = [{'w': w['w'], 'start': round(t + l + w['start'], 3), 'end': round(t + l + w['end'], 3)} for w in json.load(open(m[:-3] + 'json'))['words']]
    t += max(l + d + (T['tail'] if i + 1 < len(sc) else T['endTail']), s.get('minDur', 0)); s['end'] = round(t, 3)
R['total'] = round(t, 3); R['customJS'] = open('custom.js').read(); R['customCSS'] = open('custom.css').read(); json.dump(R, open('build/data.json', 'w'), ensure_ascii=False); open('build/n', 'w').write(str(round(t * 30)))
P
[ "$1" = "datos" ] && exit; N=$(cat build/n); C=(0 174 437 672 907 $N); P=(); for k in ${@:-0 1 2 3 4}; do node 3d/render_tramos.cjs build/data.json build/t$k.mp4 ${C[$k]} ${C[$((k+1))]} & P+=($!); done; for q in ${P[@]}; do wait $q; done
for k in 0 1 2 3 4; do echo "file t$k.mp4"; done > build/l.txt; ffmpeg -y -v error -f concat -i build/l.txt -c copy build/video.mp4
cp build/video.mp4 idea_cebolla.mp4; python3 -B remezclar_voz.py . -5 200 build/rem.mp4; mv build/rem.mp4 idea_cebolla.mp4
python3 ../herramientas/medir_voz.py idea_cebolla.mp4; python3 ../herramientas/control_cifras.py .
