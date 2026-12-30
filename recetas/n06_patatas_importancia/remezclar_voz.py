"""n06_patatas_importancia · copia de n03_leche_frita_dib, copia de n01_pastel_patata y de n30, copia de n28 (n27), que es copia de n26 (que es copia de n25_croquetas_berasategui/remezclar_voz.py). Copia local de herramientas/remezclar.py (solo para esta carpeta) con UN cambio: la voz pasa por un paso alto suave (120 Hz) y
un estante de graves (−8 dB por debajo de 280 Hz). La voz de Laura López tiene la fundamental (~200 Hz) dentro de la banda de graves
de medir_voz.py (50–250 Hz): sola, la voz ya daba −5,9 dB, y bajar la música no podía llegar a −8. Misma imagen, misma voz (0 caracteres).
Uso: remezclar_voz.py <carpeta_receta> <dB_musica> <hz_paso_alto_musica> <salida.mp4> [dB_estante_voz, por defecto -8]"""
import json, os, subprocess, sys
rdir = os.path.abspath(sys.argv[1]); dbm = float(sys.argv[2]); hp = float(sys.argv[3]); out = sys.argv[4]
shelf = float(sys.argv[5]) if len(sys.argv) > 5 else -8.0  # n27: estante de graves de la voz opcional (por defecto −8 dB, como n25/n26)
# n30 (Gonzalo Varela, voz grave): estante más empinado (Q 0,9 en 300 Hz) y +1,5 dB de presencia a 1,3 kHz, con el 6.º argumento «grave»
vozf = f'highpass=f=100:poles=2,lowshelf=f=300:t=q:w=0.9:g={shelf:g},equalizer=f=1300:t=q:w=0.5:g=1.5' if 'grave' in sys.argv[6:] else f'highpass=f=120:poles=2,lowshelf=f=280:g={shelf:g}'
plant = os.path.join(os.path.dirname(rdir), 'plantilla'); sys.path.insert(0, plant); sys.dont_write_bytecode = True
import build
R = json.load(open(os.path.join(rdir, 'receta.json'))); sc = R['scenes']
tm = R.get('timing', {}); lead_n, tail_n = tm.get('lead', build.LEAD), tm.get('tail', build.TAIL)
hook_lead, end_tail = tm.get('hookLead', build.HOOK_LEAD), tm.get('endTail', 1.6)
t = 0.0
for i, s in enumerate(sc):
    mp3 = os.path.join(rdir, 'voz', f'{i+1:02d}.mp3'); d = build.dur(mp3); lead = hook_lead if i == 0 else lead_n
    s['start'] = round(t, 3); s['voStart'] = round(t + lead, 3); s['_mp3'] = mp3
    t += max(lead + d + (tail_n if i + 1 < len(sc) else end_tail), s.get('minDur', 0)); s['end'] = round(t, 3)
total = round(t, 3); B = os.path.join(rdir, 'build'); os.makedirs(B, exist_ok=True)
vdur = build.dur(os.path.join(rdir, f"{R['slug']}.mp4"))
print(f'total calculado {total} s · vídeo {vdur:.2f} s')
if abs(total - vdur) > 0.6: sys.exit('⛔ los tiempos no cuadran con el vídeo: no se remezcla')
music = os.path.join(B, 'music.wav'); msrc = os.path.join(rdir, 'music.py') if os.path.exists(os.path.join(rdir, 'music.py')) else os.path.join(plant, 'music.py')
subprocess.run(['python3', msrc, str(total), json.dumps([s['start'] for s in sc[1:]]), music, json.dumps(R.get('music', {}))], check=True)
ev = []
for s in sc:
    D = s['end'] - s['start']
    for e in s.get('sfx', []):
        x = {k: v for k, v in e.items() if k not in ('at', 't', 'durFrac')}; x['t'] = round(s['start'] + (e['t'] if 't' in e else e.get('at', 0) * D), 3)
        if 'durFrac' in e: x['dur'] = round(e['durFrac'] * D, 3)
        ev.append(x)
sfx = os.path.join(B, 'sfx.wav'); subprocess.run(['python3', os.path.join(plant, 'sfx.py'), str(total), json.dumps(ev), sfx], check=True)
ins, flt = [], []
for i, s in enumerate(sc):
    ins += ['-i', s['_mp3']]; ms = int(s['voStart'] * 1000)
    flt.append(f'[{i}:a]aresample=48000,aformat=channel_layouts=stereo,adelay={ms}|{ms}[v{i}]')
flt.append(''.join(f'[v{i}]' for i in range(len(sc))) + f'amix=inputs={len(sc)}:normalize=0,apad,atrim=duration={total}[vo]')
vo = os.path.join(B, 'vo.wav'); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *ins, '-filter_complex', ';'.join(flt), '-map', '[vo]', vo], check=True)
mvol = R.get('music', {}).get('volume', 0.32) * 10 ** (dbm / 20)
fc = (f'[1:a]{vozf},volume=1.0,asplit=3[vo][sc][sc2];'
      f'[2:a]highpass=f={hp}:poles=2,highpass=f={hp}:poles=2,volume={mvol:.4f}[mu];'
      '[mu][sc]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=350[duck];'
      '[3:a]volume=0.9[fx0];[fx0][sc2]sidechaincompress=threshold=0.05:ratio=3:attack=15:release=250[fx];'
      '[vo][duck][fx]amix=inputs=3:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[a]')
pre = os.path.join(B, 'premaster_remezcla.mp4')
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', os.path.join(rdir, f"{R['slug']}.mp4"), '-i', vo, '-i', music, '-i', sfx,
                '-filter_complex', fc, '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000',
                '-shortest', '-movflags', '+faststart', pre], check=True)
# máster de siempre (master.py del día 19): −14 LUFS integrados y pico real ≤ −1 dBTP
import re
def meas(p):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', p, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    s = r[r.rindex('Summary:'):]; return float(re.search(r'I:\s+(-?[\d.]+) LUFS', s).group(1)), float(re.search(r'Peak:\s+(-?[\d.]+) dBFS', s).group(1))
raw = os.path.join(B, 'mix.wav'); lim = os.path.join(B, 'mix_lim.wav')
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', pre, '-vn', '-ac', '2', '-ar', '48000', raw], check=True)
I0, _ = meas(raw); g = -14.0 - I0
for _ in range(4):
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', raw, '-af', f'volume={g:.2f}dB,aresample=192000,alimiter=limit=0.79:attack=2:release=80:level=false,aresample=48000', lim], check=True)
    I, P = meas(lim)
    if abs(I + 14) <= 0.15: break
    g += -14.0 - I
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', pre, '-i', lim, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', out], check=True)
I, P = meas(out); print(f'final: {I} LUFS, pico real {P} dBTP')
