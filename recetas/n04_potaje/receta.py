"""genera receta.json"""
import json, os
n = lambda v: f"<span class='n'>{v}</span>"; W = {"type": "whoosh", "t": 0, "gain": .35}
def S(ty, badge, title, vo, sfx, chips=None, size=100, err=False):
    s = {"type": "step", "trick": True, "badge": ("<i class='err'></i>" if err else "") + badge, "title": title, "titleSize": size, "illus": {"type": ty}, "sfx": [W] + sfx, "vo": vo}
    if chips: s["chips"] = chips; s["chipsTop"] = 560
    return s
f = lambda t, at, g, d=None: {"type": t, "at": at, "gain": g, **({"durFrac": d} if d else {})}
sc = [
 {"type": "gancho", "badge": "Recetas de Navidad", "title": "¿Por qué se te quedan<br>*duros los garbanzos?*", "sub": "potaje con bacalao y espinacas", "illus": {"type": "gancho"}, "subs": False,
  "sfx": [{"type": "boil", "gain": .18, "t": 0, "dur": 3}, {"type": "clink", "gain": .2, "t": .1}, {"type": "whoosh", "gain": .3, "t": 1.25}], "vo": "¿Por qué se te quedan duros los garbanzos? En este potaje salen tiernos, y la clave está en el agua."},
 S("error", "El error", "Un chorro de agua<br>*del grifo*", "El error: falta caldo a media cocción, y echas un chorro de agua del grifo.", [f("boil", 0, .2, .5), f("pour", .55, .3, .35)], size=96, err=True),
 S("remojo", "Los garbanzos", f"{n('8–12 h')}<br>*en remojo*", "Vamos con el potaje. Para cuatro: trescientos gramos de garbanzos secos, en remojo de ocho a doce horas.", [f("pour", .15, .25, .3), f("splash", .5, .2)], [["🥣", f"{n(4)}&nbsp;personas · {n('300 g')} secos"]], 104),
 S("agua", "A la cazuela", "Con el agua<br>*ya caliente*", "Escúrrelos, y a la cazuela, con una hoja de laurel. El agua, ya caliente.", [f("boil", 0, .2, .9), f("splash", .3, .25)], [["🌿", f"{n(1)}&nbsp;hoja de laurel"]]),
 S("cocer", "En olla normal", f"{n('90–120 min')}<br>*a fuego suave*", "Cuando hierva, baja el fuego. En olla normal, de noventa a ciento veinte minutos, hasta que estén tiernos.", [f("boil", .05, .2, .9), f("ding", .8, .25)], None, 100),
 {"type": "giro", "title": "Falta caldo.<br>*¿Y ahora, qué?*", "illus": {"type": "giro"}, "subs": False, "minDur": 2.4, "sfx": [{"type": "whoosh", "gain": .5, "t": 0}, f("ding", .6, .3)], "vo": "¿Y si a media cocción falta caldo?"},
 S("clave", "La clave", "Agua, sí,<br>*pero hirviendo*", "El agua fría corta la cocción, y el garbanzo ya no se ablanda: por eso queda duro. Échala siempre hirviendo.", [f("ice", .12, .2), f("pour", .72, .3, .22), f("boil", .75, .25, .25)]),
 S("sofrito", "Mientras, el sofrito", "El pimentón,<br>*fuera del fuego*", "Mientras, el sofrito: una cebolla y dos ajos. Aparta la sartén del fuego, y una cucharada de pimentón dulce.", [f("sizzle", .08, .24, .6), f("clink", .7, .25)], [["🧅", f"{n(1)}&nbsp;cebolla · {n(2)}&nbsp;ajos"], ["🌶️", f"{n(1)}&nbsp;cucharada de pimentón"]], 96),
 S("majado", "Para espesar", "Un majado<br>*de pan y ajo*", "Para espesar, un majado: una rebanada de pan frito y un ajo frito, al mortero.", [f("crunch", .4, .3), f("crunch", .6, .3), f("crunch", .78, .3)], [["🍞", f"{n(1)}&nbsp;rebanada · {n(1)}&nbsp;ajo"]]),
 S("juntar", "Todo junto", "Y las espinacas,<br>*a puñados*", "Todo a la cazuela: el sofrito, el majado, y doscientos cincuenta gramos de espinacas.", [f("splash", .2, .22), f("splash", .4, .2), f("boil", .3, .18, .6)], [["🥬", f"{n('250 g')} de espinacas"]]),
 S("bacalao", "Al final", f"El bacalao,<br>*{n('5 min')}*", "El bacalao, ya desalado, va al final: trescientos gramos, en tacos grandes. Cinco minutos a fuego bajo.", [f("splash", .35, .22), f("splash", .48, .2), f("boil", .3, .18, .65), f("ding", .85, .25)], [["🐟", f"{n('300 g')} ya desalado"]], 104),
 S("mover", "Sin cuchara", "Mueve la cazuela<br>*por las asas*", "No lo remuevas: mueve la cazuela por las asas. Así llega entero, y se abre en lascas.", [f("whoosh", .3, .2), f("whoosh", .45, .2), f("clink", .7, .22)], None, 96),
 S("huevo", "Antes de servir", "Sal, y huevo<br>*cocido*", "Prueba de sal, y por encima, dos huevos cocidos.", [f("pop", .5, .25), f("pop", .65, .25)], [["🥚", f"{n(2)}&nbsp;huevos cocidos"]]),
 {"type": "cierre", "title": "Potaje, y los<br>*garbanzos, tiernos*", "chip": ["🔖", "Guárdalo para un día de cuchara"], "illus": {"type": "cierre"}, "subs": False, "sfx": [{"type": "boil", "gain": .15, "t": 0, "dur": 3}, f("ding", .62, .35)],
  "vo": "Potaje de garbanzos con bacalao y espinacas: tiernos, y con caldo para mojar pan. Guárdalo para un día de cuchara."}]
R = {"slug": "n04_potaje", "extra": True, "name": "Potaje de garbanzos con bacalao y espinacas", "theme": "PO", "timing": {"lead": .1, "tail": .15, "hookLead": 0.0, "endTail": 1.5},
 "voice": {"id": "yiWEefwu5z3DQCM79clN", "name": "Laura López", "settings": {"stability": .45, "style": .3, "speed": 1.1}}, "music": {"transpose": 2, "bpm": 100, "timbre": "marimba", "bells": .1, "pad": .5, "volume": .2}, "scenes": sc}
json.dump(R, open(os.path.dirname(os.path.abspath(__file__)) + '/receta.json', 'w'), ensure_ascii=False, indent=1)
v = [s['vo'] for s in sc]; print(sum(map(len, v)), 'caracteres', sum(len(x.split()) for x in v), 'palabras')
