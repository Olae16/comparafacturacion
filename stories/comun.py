"""Piezas comunes de las stories: paleta del tema de cada receta, fotograma del reel y HTML -> JPEG con Chromium."""
import json, os, re, subprocess, tempfile, html
from PIL import Image

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(AQUI)
RECETAS = os.path.join(RAIZ, 'recetas')
FUENTES = 'file://' + os.path.join(RECETAS, 'plantilla', 'fonts', 'local.css')
W, H = 1080, 1920
SEGURO_ARRIBA, SEGURO_ABAJO = 250, 250   # franjas de Instagram (barra, nombre, caja de respuesta)

# paleta por defecto: tema K «asador» (día 11)
DEF = {'bg': 'radial-gradient(120% 70% at 50% 60%,#5a2a12 0%,#2a120a 50%,#120806 100%)',
       'fg': '#FFF3E0', 'acc': '#FFC857', 'badge': '#3f6b3a', 'base': '#2a120a'}


def esc(s):
    return html.escape(s, quote=False)


def paleta(carpeta):
    """Lee el fondo, el color de texto, el acento y el color de distintivo del tema en custom.css."""
    p = dict(DEF)
    try:
        r = json.load(open(os.path.join(carpeta, 'receta.json')))
        t = r.get('theme')
        css = open(os.path.join(carpeta, 'custom.css')).read()
    except Exception:
        return p
    m = re.search(r'\.' + re.escape(t) + r'\{([^}]*)\}', css)
    if m:
        body = m.group(1)
        for k, rx in (('bg', r'background:([^;]+)'), ('fg', r'(?<![-\w])color:([^;]+)'), ('acc', r'--acc:([^;]+)')):
            mm = re.search(rx, body)
            if mm: p[k] = mm.group(1).strip()
    mb = re.search(r'\.' + re.escape(t) + r' \.badge\{[^}]*?background:([^;]+)', css)
    if mb: p['badge'] = mb.group(1).strip()
    cols = re.findall(r'#[0-9a-fA-F]{6}', p['bg'])
    if cols: p['base'] = cols[len(cols) // 2]
    return p


def video_de(carpeta):
    slug = os.path.basename(os.path.normpath(carpeta))
    v = os.path.join(carpeta, slug + '.mp4')
    if os.path.exists(v): return v
    vs = sorted(f for f in os.listdir(carpeta) if f.endswith('.mp4'))
    return os.path.join(carpeta, vs[0]) if vs else None


def recorte_por_defecto(carpeta, escena=0):
    """Zona del plato en una escena del reel (0 = gancho, -1 = cierre), a partir del 'top' de su ilustración:
    el plato y lo que asoma por encima (cuchara, interior), sin el título ni los subtítulos."""
    try:
        r = json.load(open(os.path.join(carpeta, 'receta.json')))
        il = r['scenes'][escena].get('illus') or {}
    except Exception:
        il = {}
    top = int(il.get('top', 620))
    if 'r' in il:   # plato redondo visto desde arriba (centrado): el círculo entero con su sombra
        rr = int(il['r']); lado = 2 * rr + 90
        return [max(0, 540 - lado // 2), max(0, top - 30), min(1080, lado), lado]
    y = max(420, top + 60)
    return [0, y, 1080, max(400, min(800, 1500 - y))]


def t_escena(carpeta, escena, video):
    """Segundo del reel dentro de la escena pedida: 1,5 s en el gancho; 1,5 s antes del final en el cierre."""
    if escena == 0: return 1.5
    d = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', video]))
    return max(0, d - 1.5)


def fotograma(video, t, recorte, salida):
    """Extrae el fotograma t (s) del reel y lo recorta [x, y, w, h]."""
    x, y, w, h = recorte
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', str(t), '-i', video, '-frames:v', '1',
                    '-vf', f'crop={w}:{h}:{x}:{y}', salida], check=True)
    return salida


def html_a_jpeg(pagina, salida, calidad=90):
    """Renderiza el HTML a 1080×1920 y guarda JPEG. Devuelve el desbordamiento medido por la página (px)."""
    d = tempfile.mkdtemp(prefix='story_')
    f = os.path.join(d, 'p.html'); png = os.path.join(d, 'p.png')
    open(f, 'w').write(pagina)
    r = subprocess.run(['node', os.path.join(AQUI, 'shot.cjs'), f, png], check=True, capture_output=True, text=True)
    info = json.loads(r.stdout.strip().splitlines()[-1])
    if salida.lower().endswith(('.jpg', '.jpeg')):
        Image.open(png).convert('RGB').save(salida, 'JPEG', quality=calidad, optimize=True, progressive=True)
    else:
        Image.open(png).convert('RGB').save(salida)
    return info.get('overflow', 0)


def cabecera(p, extra_css=''):
    return f"""<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="{FUENTES}">
<style>
*{{margin:0;padding:0;box-sizing:border-box}}
html,body{{width:{W}px;height:{H}px;overflow:hidden}}
body{{background:{p['bg']};color:{p['fg']};font-family:Inter,sans-serif;position:relative}}
em{{font-style:normal;color:{p['acc']}}}
.safe{{position:absolute;left:0;right:0;top:{SEGURO_ARRIBA}px;bottom:{SEGURO_ABAJO}px}}
{extra_css}
</style></head><body>"""


# script que mide si el contenido se sale de la zona segura (lo lee shot.cjs)
MIDE = """<script>
window.mide=()=>{const s=document.querySelector('.safe').getBoundingClientRect();let o=0;
document.querySelectorAll('.safe *').forEach(e=>{const r=e.getBoundingClientRect();if(r.height){o=Math.max(o,r.bottom-s.bottom,s.top-r.top)}});
return Math.round(o)};
</script>"""
