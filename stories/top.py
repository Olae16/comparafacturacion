#!/usr/bin/env python3
"""Story «Lo más visto de la semana»: una imagen 1080×1920 con los 3 reels más vistos.

uso: python3 stories/top.py datos.json salida.jpg
datos.json:
  {"titulo": "Lo más visto de la semana",          (opcional)
   "semana": "8–14 dic",                            (opcional, se pinta bajo el título)
   "reels": [{"titulo": "Cordero asado que se deshace", "vistas": 55071, "carpeta": "dia11_cordero_asado",
              "t": 1.5, "recorte": [x, y, w, h]}, ...]}      ("t" y "recorte" opcionales)
Se ordenan por visualizaciones y se pintan los 3 primeros. La ilustración de cada plato sale del gancho de su
propio reel (recetas/<carpeta>/<carpeta>.mp4). Las cifras se escriben «55 mil»: miles redondeados a la baja.
"""
import json, os, sys, tempfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from comun import RECETAS, DEF, video_de, recorte_por_defecto, fotograma, html_a_jpeg, cabecera, esc, MIDE


def cifra(n):
    n = int(n)
    if n >= 1_000_000: return f'{n // 1_000_000} M'   # «1 M»: también a la baja
    if n >= 1000: return f'{n // 1000} mil'
    return str(n)


CSS = """
.wrap{padding:0 54px}
.badge{display:inline-block;background:%(badge)s;color:%(fg)s;font:800 42px Inter;letter-spacing:2px;padding:10px 28px;border-radius:999px;text-transform:uppercase}
h1{font:800 92px/1.0 Fraunces;letter-spacing:-1px;margin-top:14px;text-shadow:0 6px 30px rgba(0,0,0,.5)}
.card{position:relative;border-radius:34px;overflow:hidden;box-shadow:0 18px 50px rgba(0,0,0,.55);border:3px solid rgba(255,200,87,.35)}
.card img{display:block;width:100%%;height:100%%;object-fit:cover}
.rk{position:absolute;left:18px;top:18px;width:96px;height:96px;border-radius:50%%;background:%(acc)s;color:%(base)s;
  font:800 64px/96px Fraunces;text-align:center;box-shadow:0 6px 20px rgba(0,0,0,.45)}
.hero{margin-top:26px}
.hero .card{height:470px}
.t{font:800 56px/1.05 Fraunces;margin-top:16px}
.v{font:800 60px Inter;color:%(acc)s;margin-top:6px;letter-spacing:-1px}
.v small{font:600 42px Inter;color:%(fg)s;opacity:.85;letter-spacing:0;margin-left:10px}
.par{display:flex;gap:30px;margin-top:34px}
.par>div{flex:1;min-width:0}
.par .card{height:300px}
.par .rk{width:84px;height:84px;font-size:56px;line-height:84px}
.par .t{font-size:48px}
.par .v{font-size:54px}
.par .v small{display:block;margin-left:0;margin-top:2px}
"""


def main():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    datos = json.load(open(sys.argv[1])); salida = sys.argv[2]
    reels = sorted(datos['reels'], key=lambda r: -int(r['vistas']))[:3]
    tmp = tempfile.mkdtemp(prefix='top_')
    bloques = []
    for i, r in enumerate(reels):
        carpeta = os.path.join(RECETAS, r['carpeta'])
        img = fotograma(video_de(carpeta), r.get('t', 1.5), r.get('recorte') or recorte_por_defecto(carpeta, 0),
                        os.path.join(tmp, f'{i}.png'))
        bloques.append(f'<div><div class="card"><img src="file://{img}"><div class="rk">{i + 1}</div></div>'
                       f'<div class="t">{esc(r["titulo"])}</div>'
                       f'<div class="v">{cifra(r["vistas"])}<small>visualizaciones</small></div></div>')
    p = dict(DEF)
    cab = (f'<div class="badge">{esc(datos.get("semana", "Esta semana"))}</div>'
           f'<h1>{esc(datos.get("titulo", "Lo más visto de la semana"))}</h1>')
    cuerpo = cab + f'<div class="hero">{bloques[0]}</div>' + f'<div class="par">{"".join(bloques[1:])}</div>'
    o = html_a_jpeg(cabecera(p, CSS % p) + f'<div class="safe"><div class="wrap">{cuerpo}</div></div>{MIDE}</body></html>', salida)
    if o > 0: print(f'AVISO: el contenido se sale de la zona segura ({o} px)')
    print(salida, f'{os.path.getsize(salida) / 1e6:.2f} MB')


if __name__ == '__main__':
    main()
