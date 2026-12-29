"""escribe receta.json"""
import json, os
n = lambda v: f"<span class='n'>{v}</span>"
def sfx(*L): return [dict(zip(('type', k, 'gain'), (t, v, g))) | ({'dur': d} if d else {}) for t, k, v, g, d in L]
W = ('whoosh', 't', 0, .3, 0)
S = [
 dict(type='gancho', title='Arroz blanco<br>*suelto*', sub='sin que se pegue', illus={'type': 'gancho'}, subs=False,
      sfx=sfx(('clink', 't', .05, .22, 0), ('whoosh', 't', 1.3, .3, 0), ('pop', 't', 1.45, .2, 0)),
      vo='Arroz blanco suelto, sin que se pegue. En cazuela y sin aparatos.'),
 dict(type='step', trick=True, badge='El arroz', title=f'{n(200)} g de basmati,<br>*de grano largo*', titleSize=88, illus={'type': 'arroz'},
      sfx=sfx(W, ('crunch', 't', .3, .18, 0), ('ding', 'at', .8, .22, 0)),
      vo='Doscientos gramos de arroz basmati, de grano largo, que queda más suelto.'),
 dict(type='step', trick=True, badge='Lávalo', title='Hasta que el agua<br>*salga clara*', titleSize=92, illus={'type': 'lavar'},
      sfx=sfx(W, ('pour', 't', .1, .24, 3.2)),
      vo='Lávalo hasta que el agua salga clara: así se va el almidón que lo pega.'),
 dict(type='step', trick=True, badge='A la cazuela', title='Dora el ajo<br>*y rehoga el arroz*', titleSize=92, illus={'type': 'ajo'},
      etq=[f'{n(2)} dientes de ajo', f'{n(1)} minuto'],
      sfx=sfx(W, ('sizzle', 't', .1, .26, 4.6), ('pop', 'at', .5, .25, 0)),
      vo='En la cazuela, aceite y dos dientes de ajo. Cuando se doren, el arroz bien escurrido, un minuto.'),
 dict(type='step', trick=True, badge='El agua', title=f'{n(400)} ml<br>*sal y laurel*', titleSize=104, illus={'type': 'agua'},
      sfx=sfx(W, ('pour', 't', .1, .28, 2.0), ('pop', 'at', .8, .25, 0)),
      vo='Cuatrocientos mililitros de agua, sal y una hoja de laurel.'),
 dict(type='step', trick=True, badge='Al hervir', title=f'{n(10)} minutos<br>*tapado, al mínimo*', titleSize=92, illus={'type': 'tapar', 'txt': '10 min'},
      sfx=sfx(W, ('boil', 't', .1, .28, 2.4), ('clink', 't', 1.0, .3, 0)),
      vo='Cuando hierva, tapa y baja el fuego al mínimo: diez minutos, sin destapar ni remover. Si lo remueves, suelta almidón.'),
 dict(type='step', trick=True, badge='Fuera del fuego', title=f'{n(5)} minutos más,<br>*sin destapar*', titleSize=92, illus={'type': 'reposo', 'txt': '5 min'},
      sfx=sfx(W, ('ding', 'at', .85, .25, 0)),
      vo='Apaga y déjalo cinco minutos más, sin destapar: el vapor termina de hacerlo.'),
 dict(type='step', trick=True, badge='Y al final', title='Ahuécalo<br>*con un tenedor*', titleSize=96, illus={'type': 'tenedor'},
      sfx=sfx(W, ('clink', 't', .3, .2, 0), ('clink', 'at', .6, .18, 0)),
      vo='Ahuécalo con un tenedor, con suavidad.'),
 dict(type='cierre', title='Cada grano,<br>*por su lado*', illus={'type': 'cierre'}, subs=False, minDur=3.4,
      sfx=sfx(('whoosh', 't', 0, .25, 0), ('clink', 't', .3, .22, 0), ('ding', 'at', .55, .25, 0)),
      vo='Y a la mesa: cada grano, por su lado.'),
]
R = dict(slug='plato_arroz_blanco', extra=True, name='Arroz blanco suelto', theme='AB', timing=dict(lead=.1, tail=.14, hookLead=0.0, endTail=1.5),
 voice=dict(id='yiWEefwu5z3DQCM79clN', name='Laura López', settings=dict(stability=.45, style=.3, speed=1.1)),
 music=dict(transpose=-2, bpm=100, timbre='pluck', bells=0, pad=.5, volume=.2), scenes=S)
json.dump(R, open(os.path.dirname(os.path.abspath(__file__)) + '/receta.json', 'w'), ensure_ascii=False, indent=1)
print(sum(len(s['vo'].split()) for s in S), 'palabras', sum(len(s['vo']) for s in S), 'caracteres')
