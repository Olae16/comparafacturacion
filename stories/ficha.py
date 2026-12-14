#!/usr/bin/env python3
"""Story «Ficha de receta»: una o dos imágenes fijas 1080×1920 para capturar o guardar.

uso: python3 stories/ficha.py <carpeta_receta> <salida>
  <salida> es la base del nombre: escribe <salida>_1.jpg y, si no cabe en una, <salida>_2.jpg
  (si <salida> acaba en .jpg se le quita la extensión). Ej.:
  python3 stories/ficha.py recetas/dia11_cordero_asado stories/muestra_b_ficha

De dónde sale cada cosa (sin escribir nada a mano):
  - título: receta.json «name»
  - raciones: publicacion.md, «INGREDIENTES (…)»
  - ingredientes con cantidades: viñetas «•» de publicacion.md bajo INGREDIENTES
  - pasos (4–6): escenas «step» de receta.json que no son truco (título + chips), más la escena «¿Está…?» como
    comprobación final; si salen menos de 4, los pasos numerados de publicacion.md (primera frase de cada uno)
  - truco: la escena con badge «El truco» (título + chips)
  - ilustración: fotograma del gancho del propio reel (el plato con volumen y el interior a la vista)
Respeta las franjas de 250 px de arriba y de abajo; ningún texto baja de 42 px.
"""
import json, os, re, sys, tempfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from comun import paleta, video_de, recorte_por_defecto, t_escena, fotograma, html_a_jpeg, cabecera, esc, MIDE



def limpia(t):
    t = re.sub(r'<br\s*/?>', ' ', t)
    t = re.sub(r'<[^>]+>', '', t).replace('*', '')
    return re.sub(r'\s+', ' ', t).strip()


def lee(carpeta):
    r = json.load(open(os.path.join(carpeta, 'receta.json')))
    pub = open(os.path.join(carpeta, 'publicacion.md')).read()
    pub = pub.split('## Notas de producción')[0]
    nombre = re.sub(r'\s*\(.*?\)\s*$', '', r['name'])
    m = re.search(r'INGREDIENTES\s*\(([^)]*)\)', pub)
    raciones = m.group(1).replace('personas', 'personas').strip() if m else ''
    ing = []
    bloque = re.search(r'INGREDIENTES[^\n]*\n(.*?)(?:\n\s*\n|\Z)', pub, re.S)
    if bloque:
        ing = [l.strip()[1:].strip() for l in bloque.group(1).splitlines() if l.strip().startswith('•')]
    pasos, truco, check = [], None, None
    for s in r['scenes']:
        if s.get('type') != 'step': continue
        tit = limpia(s.get('title', ''))
        chips = ', '.join(c[1] for c in s.get('chips', []))
        badge = s.get('badge', '')
        if s.get('trick'):
            if badge.lower().startswith('el truco'): truco = tit + (f', {chips}' if chips else '')
            elif badge.startswith('¿'): check = f'{badge} {tit}' if tit else badge
            continue
        pasos.append((tit, chips))
    if len(pasos) < 4:   # alternativa: los pasos numerados del texto, primera frase
        pasos = []
        for l in re.findall(r'^\d+\.\s*(.+)$', pub, re.M):
            pasos.append((re.split(r'(?<=[.:])\s', l)[0].rstrip('.:'), ''))
    pasos = pasos[:6 - (1 if check else 0)]
    return dict(nombre=nombre, raciones=raciones, ing=ing, pasos=pasos, truco=truco, check=check)


def cantidad(t):
    """Resalta la cantidad inicial («1,5 kg», «200 ml», «6 dientes»…)."""
    m = re.match(r'^((?:\d[\d.,/–-]*\s*(?:kg|g|ml|l|cl|cucharadas?|cucharaditas?|dientes|ramas|vasos?|unidades)?\b)'
                 r'|Sal\b|Pimienta\b)', t)
    if not m: return esc(t)
    return f'<b>{esc(m.group(1))}</b>{esc(t[m.end():])}'


CSS = """
.badge{display:inline-block;background:%(badge)s;color:%(fg)s;font:800 42px Inter;letter-spacing:2px;padding:10px 28px;border-radius:999px;text-transform:uppercase}
h1{font:800 88px/1.02 Fraunces;letter-spacing:-1px;margin-top:16px;text-shadow:0 6px 30px rgba(0,0,0,.5)}
h1.peq{font-size:66px}
.rac{display:inline-block;vertical-align:middle;margin-left:20px;font:800 44px Inter;color:%(base)s;background:%(acc)s;padding:8px 28px;border-radius:999px;position:relative;top:-6px}
.ilus{display:block;margin:6px auto 0;width:%(iw)spx;
  -webkit-mask-image:linear-gradient(to right,transparent,#000 9%%,#000 91%%,transparent),linear-gradient(to bottom,transparent,#000 9%%,#000 90%%,transparent);
  -webkit-mask-composite:source-in;mask-composite:intersect}
.ilus.pie2{width:%(iw2)spx;margin-top:18px}
h2{font:800 60px Fraunces;color:%(acc)s;margin:6px 0 10px}
ul{list-style:none}
li{font:500 44px/1.18 Inter;padding:7px 0 7px 44px;position:relative}
li:before{content:'';position:absolute;left:4px;top:27px;width:16px;height:16px;border-radius:50%%;background:%(acc)s}
li b{font-weight:800;color:%(acc)s}
ol{list-style:none;counter-reset:p}
ol li{padding:14px 0 14px 100px;font:500 50px/1.18 Inter}
ol li:before{counter-increment:p;content:counter(p);left:0;top:12px;width:74px;height:74px;background:%(acc)s;color:%(base)s;
  font:800 46px/74px Inter;text-align:center}
ol li b{color:%(fg)s}
ol li span{display:block;font:500 46px/1.2 Inter;opacity:.85;margin-top:4px}
.truco{margin-top:22px;border:3px solid %(acc)s;border-radius:28px;padding:20px 30px;background:rgba(255,255,255,.06);font:600 48px/1.22 Inter}
.truco b{color:%(acc)s;font-weight:800;text-transform:uppercase;letter-spacing:2px;font-size:42px;display:block;margin-bottom:6px}
.pie{margin-top:6px;font:700 64px/1.1 Caveat;color:%(acc)s;text-align:center}
.wrap{padding:6px 60px 0}
"""


def pagina(p, cuerpo, iw=760, iw2=640):
    return cabecera(p, CSS % dict(p, iw=iw, iw2=iw2)) + f'<div class="safe"><div class="wrap">{cuerpo}</div></div>{MIDE}</body></html>'


def main():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    carpeta, base = sys.argv[1], re.sub(r'\.jpe?g$', '', sys.argv[2])
    d = lee(carpeta); p = paleta(carpeta)
    tmp = tempfile.mkdtemp(prefix='ficha_')
    v = video_de(carpeta)
    # plato del gancho (cuchara, interior a la vista) para la primera; el del cierre para la segunda
    img = fotograma(v, t_escena(carpeta, 0, v), recorte_por_defecto(carpeta, 0), os.path.join(tmp, 'plato.png'))
    img2 = fotograma(v, t_escena(carpeta, -1, v), recorte_por_defecto(carpeta, -1), os.path.join(tmp, 'plato2.png'))
    cab = f'<div class="badge">Receta · guárdala</div><h1>{esc(d["nombre"])}</h1>'
    rac = f'<span class="rac">{esc(d["raciones"])}</span>' if d['raciones'] else ''
    ing = f'<h2>Ingredientes{rac}</h2><ul>' + ''.join(f'<li>{cantidad(i)}</li>' for i in d['ing']) + '</ul>'
    pasos = '<h2>Paso a paso</h2><ol>' + ''.join(
        f'<li><b>{esc(t)}</b>' + (f'<span>{esc(c)}</span>' if c else '') + '</li>' for t, c in d['pasos'])
    if d['check']: pasos += f'<li><b>{esc(d["check"])}</b></li>'
    pasos += '</ol>'
    truco = f'<div class="truco"><b>El truco</b>{esc(d["truco"])}</div>' if d['truco'] else ''
    pie = '<div class="pie">Receta completa en el perfil</div>'
    ilus = lambda f, c='': f'<img class="ilus {c}" src="file://{f}">'
    una, dos = base + '_1.jpg', base + '_2.jpg'
    # ¿cabe todo en una? Si no, dos: ingredientes / pasos. La ilustración se encoge hasta que quepa.
    salidas = []
    if html_a_jpeg(pagina(p, cab + ilus(img) + ing + pasos + truco), una) <= 0:
        salidas = [una]
    else:
        cab2 = f'<div class="badge">Receta · 2 de 2</div><h1 class="peq">{esc(d["nombre"])}</h1>'
        for iw in (900, 820, 760, 700, 640, 580, 520):
            o1 = html_a_jpeg(pagina(p, cab + ilus(img) + ing, iw=iw), una)
            if o1 <= 0: break
        for iw2 in (900, 820, 760, 700, 640, 580, 520, 440, 360):
            o2 = html_a_jpeg(pagina(p, cab2 + pasos + truco + ilus(img2, 'pie2') + pie, iw2=iw2), dos)
            if o2 <= 0: break
        if max(o1, o2) > 0:
            print(f'AVISO: el contenido se sale de la zona segura ({o1} / {o2} px)')
        salidas = [una, dos]
    for s in salidas:
        print(s, f'{os.path.getsize(s) / 1e6:.2f} MB')


if __name__ == '__main__':
    main()
