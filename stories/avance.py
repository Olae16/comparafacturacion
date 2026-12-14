#!/usr/bin/env python3
"""Story «Nuevo reel»: avance de 10–15 s sacado del propio reel (gancho + plato, con su audio original) y una
cartela final de 2,6 s con «Receta completa en el perfil» y el nombre del plato. Sin voz nueva.

uso: python3 stories/avance.py <carpeta_receta> <salida.mp4> [--hasta N]
  --hasta N: corta al final de la escena N (1 = gancho). Por defecto, al final de la escena «El truco»
             (gancho, error y truco: la promesa del plato y por qué funciona, sin dar la receta).

Pasos:
 1. tiempos de escena calculados como en plantilla/build.py (voz/NN.mp3 + "timing" de receta.json);
 2. vídeo del reel de 0 al corte, con un degradado arriba que tapa su barra de progreso (Instagram pone la suya);
 3. cartela renderizada con Chromium (fuentes y tema de la receta; plato sacado del gancho), fundido de 0,3 s;
 4. audio: el del reel hasta el corte; bajo la cartela, la MISMA música del reel (music.py con su configuración y
    sus marcas, sin voz), igualada en nivel al final del reel, con fundido de salida;
 5. masterizado con recetas/dia19_merluza_salsa_verde/master.py SIN TOCARLO (se ejecuta en una carpeta temporal):
    ≈ −14 LUFS y pico real ≤ −1 dBTP.
"""
import json, os, shutil, subprocess, sys, tempfile, wave
import numpy as np
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from comun import RECETAS, paleta, video_de, recorte_por_defecto, fotograma, html_a_jpeg, cabecera, esc, MIDE

CARTELA = 2.6
FUNDIDO = 0.3


def dur(p):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p]))


def ff(*a):
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *a], check=True)


def escenas(carpeta, r):
    """Inicio de cada escena, igual que build.py (LEAD/TAIL por defecto de la plantilla si no hay "timing")."""
    tm = r.get('timing', {})
    lead_n, tail_n = tm.get('lead', 0.35), tm.get('tail', 0.45)
    hook_lead, end_tail = tm.get('hookLead', 0.25), tm.get('endTail', 1.6)
    t, starts = 0.0, []
    for i, s in enumerate(r['scenes']):
        mp3 = os.path.join(carpeta, 'voz', f'{i + 1:02d}.mp3')
        d = dur(mp3)
        lead = hook_lead if i == 0 else lead_n
        starts.append(round(t, 3))
        t += max(lead + d + (tail_n if i + 1 < len(r['scenes']) else end_tail), s.get('minDur', 0))
    return starts, round(t, 3)


def lee_wav(p):
    with wave.open(p) as w:
        x = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float64) / 32768
        return x.reshape(-1, w.getnchannels()), w.getframerate()


def rms(x):
    return float(np.sqrt(np.mean(x ** 2)) + 1e-12)


def cartela_html(p, nombre, plato):
    css = f"""
.wrap{{text-align:center;padding:0 50px}}
.badge{{display:inline-block;background:{p['badge']};color:{p['fg']};font:800 42px Inter;letter-spacing:3px;padding:12px 30px;border-radius:999px;text-transform:uppercase;margin-top:40px}}
h1{{font:800 118px/1.0 Fraunces;letter-spacing:-1px;margin-top:26px;text-shadow:0 6px 30px rgba(0,0,0,.55)}}
img{{display:block;width:1040px;margin:20px 0 0 -30px;
  -webkit-mask-image:linear-gradient(to right,transparent,#000 8%,#000 92%,transparent),linear-gradient(to bottom,transparent,#000 8%,#000 90%,transparent);
  -webkit-mask-composite:source-in;mask-composite:intersect}}
.nom{{display:inline-block;margin-top:20px;font:800 54px/1.15 Inter;color:{p['base']};background:{p['acc']};padding:18px 40px;border-radius:999px;box-shadow:0 8px 26px rgba(0,0,0,.4)}}
"""
    cuerpo = (f'<div class="badge">Nuevo reel</div><h1>Receta completa<br><em>en el perfil</em></h1>'
              f'<img src="file://{plato}"><div class="nom">{esc(nombre)}</div>')
    return cabecera(p, css) + f'<div class="safe"><div class="wrap">{cuerpo}</div></div>{MIDE}</body></html>'


def medida(path):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', path, '-af', 'ebur128=peak=true', '-f', 'null', '-'],
                       capture_output=True, text=True).stderr
    s = r[r.rindex('Summary:'):]
    import re
    return float(re.search(r'I:\s+(-?[\d.]+) LUFS', s).group(1)), float(re.search(r'Peak:\s+(-?[\d.]+) dBFS', s).group(1))


def main():
    args = [a for a in sys.argv[1:]]
    hasta = None
    if '--hasta' in args:
        i = args.index('--hasta'); hasta = int(args[i + 1]); del args[i:i + 2]
    if len(args) != 2:
        sys.exit(__doc__)
    carpeta, salida = os.path.abspath(args[0]), os.path.abspath(args[1])
    r = json.load(open(os.path.join(carpeta, 'receta.json')))
    reel = video_de(carpeta)
    starts, total = escenas(carpeta, r)
    if hasta is None:
        hasta = next((i + 1 for i, s in enumerate(r['scenes']) if s.get('badge', '').lower().startswith('el truco')), 3)
    corte = starts[hasta] if hasta < len(starts) else total
    corte = round(corte - 0.02, 3)   # justo antes de que empiece la escena siguiente
    print(f'escenas: {starts}; corte en {corte} s (fin de la escena {hasta}); total del avance {corte + CARTELA:.2f} s')
    nombre = r['name'].split(' (')[0]
    p = paleta(carpeta)
    tmp = tempfile.mkdtemp(prefix='avance_')

    # --- cartela ---
    plato = fotograma(reel, 1.5, recorte_por_defecto(carpeta, 0), os.path.join(tmp, 'plato.png'))
    cart = os.path.join(tmp, 'cartela.png')
    o = html_a_jpeg(cartela_html(p, nombre, plato), cart)
    if o > 0: print(f'AVISO: la cartela se sale de la zona segura ({o} px)')

    # --- degradado superior: tapa la barra de progreso del reel con el color de su propio fondo ---
    f0 = os.path.join(tmp, 'f0.png'); ff('-i', reel, '-frames:v', '1', f0)
    c = Image.open(f0).convert('RGB').getpixel((540, 8))
    g = Image.new('RGBA', (1080, 270))
    for y in range(270):
        a = 255 if y < 215 else int(255 * (1 - (y - 215) / 55))
        g.paste((*c, a), (0, y, 1080, y + 1))
    tapa = os.path.join(tmp, 'tapa.png'); g.save(tapa)

    # --- vídeo: reel recortado + tapa, fundido a la cartela ---
    vid = os.path.join(tmp, 'video.mp4')
    fc = (f'[0:v]trim=0:{corte},setpts=PTS-STARTPTS,fps=30,format=yuv420p[r0];[r0][1:v]overlay=0:0[r];'
          f'[2:v]fps=30,format=yuv420p,trim=0:{CARTELA + FUNDIDO},setpts=PTS-STARTPTS[c];'
          f'[r][c]xfade=transition=fade:duration={FUNDIDO}:offset={corte - FUNDIDO},format=yuv420p[v]')
    ff('-i', reel, '-i', tapa, '-loop', '1', '-framerate', '30', '-i', cart, '-filter_complex', fc, '-map', '[v]',
       '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', '30', vid)

    # --- audio: el del reel hasta el corte + su música (sin voz) bajo la cartela ---
    rw = os.path.join(tmp, 'reel.wav'); ff('-i', reel, '-vn', '-ac', '2', '-ar', '48000', '-c:a', 'pcm_s16le', rw)
    mpy = os.path.join(carpeta, 'music.py')
    if not os.path.exists(mpy): mpy = os.path.join(RECETAS, 'plantilla', 'music.py')
    mw = os.path.join(tmp, 'music.wav')
    subprocess.run(['python3', mpy, str(total), json.dumps(starts[1:]), mw, json.dumps(r.get('music', {}))],
                   check=True, capture_output=True)
    R, sr = lee_wav(rw); M, sr2 = lee_wav(mw)
    assert sr == sr2 == 48000
    # nivel: la cola final del reel es solo música (endTail, sin voz); se iguala la música sintetizada a ella
    a, b = int((total - 1.15) * sr), int((total - 0.4) * sr)
    gan = rms(R[a:b]) / rms(M[a:b])
    print(f'música bajo la cartela: ganancia {20 * np.log10(gan):+.1f} dB (igualada a la cola del reel)')
    n_out = int(round((corte + CARTELA) * sr)); n_c = int(round(corte * sr)); n_f = int(FUNDIDO * sr)
    out = np.zeros((n_out, 2))
    out[:n_c] = R[:n_c]
    seg = M[n_c - n_f:n_out] * gan
    seg = np.vstack([seg, np.zeros((max(0, n_out - (n_c - n_f) - len(seg)), 2))])[:n_out - (n_c - n_f)]
    up = np.linspace(0, 1, n_f)[:, None]
    out[n_c - n_f:n_c] = out[n_c - n_f:n_c] * (1 - up) + seg[:n_f] * up
    out[n_c:] = seg[n_f:]
    fo = int(0.7 * sr); out[-fo:] *= np.linspace(1, 0, fo)[:, None]
    aw = os.path.join(tmp, 'audio.wav')
    with wave.open(aw, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr)
        w.writeframes((np.clip(out, -1, 1) * 32767).astype(np.int16).tobytes())

    # --- mezcla y masterizado con el master.py del día 19, sin modificarlo ---
    mdir = os.path.join(tmp, 'master'); os.makedirs(os.path.join(mdir, 'build'))
    shutil.copy(os.path.join(RECETAS, 'dia19_merluza_salsa_verde', 'master.py'), os.path.join(mdir, 'master.py'))
    pre = os.path.join(mdir, 'dia19_merluza_salsa_verde.mp4')   # el nombre que espera master.py
    ff('-i', vid, '-i', aw, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000',
       '-shortest', '-movflags', '+faststart', pre)
    subprocess.run(['python3', os.path.join(mdir, 'master.py')], check=True)
    os.makedirs(os.path.dirname(salida), exist_ok=True)
    shutil.copy(pre, salida)
    I, P = medida(salida)
    print(f'{salida}: {dur(salida):.2f} s, {I} LUFS, pico real {P} dBTP, {os.path.getsize(salida) / 1e6:.1f} MB')


if __name__ == '__main__':
    main()
