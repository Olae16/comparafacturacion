"""Escribe receta.json (guion, rótulos, efectos): python3 gen.py"""
import json, os
n = lambda a, b='': f"<span><span class='n'>{a}</span>{' ' + b if b else ''}</span>"
f = lambda ty, g, **k: {"type": ty, "gain": g, **k}
w = f("whoosh", .3, t=0)
def paso(badge, title, il, vo, size, chips=None, sfx=()):
    d = {"type": "step", "trick": True, "badge": badge, "title": title, "titleSize": size, "illus": {"type": il}, "sfx": [w, *sfx], "vo": vo}
    if chips: d["chips"], d["chipsTop"] = chips, 560
    return d
sc = [
 {"type": "gancho", "badge": "Recetas de Navidad", "title": "Patatas<br>*a la importancia*", "sub": "rebozadas y en su salsa", "illus": {"type": "gancho"}, "subs": False,
  "sfx": [f("clink", .25, t=.05), f("whoosh", .28, t=1.15), f("pour", .22, t=1.3, dur=1.2), f("whoosh", .22, t=2.75)],
  "vo": "Patatas a la importancia: rebozadas, tiernas y en una salsa para mojar pan."},
 paso("La patata", "Rodajas<br>*de* <span class='n'>1</span> *cm*", "corte", "Corta ochocientos gramos de patata en rodajas de un centímetro, sécalas bien y échales sal.", 112, [["🥔", n(800, "g de patata")]], [f("knife", .28, at=.16), f("knife", .26, at=.3), f("knife", .26, at=.44), f("ice", .12, at=.86)]),
 paso("El rebozado", "Harina<br>*y huevo*", "rebozo", "Pásalas por harina y, después, por dos huevos batidos.", 112, [["🥚", n(2, "huevos")]], [f("pop", .22, at=.25), f("splash", .22, at=.68)]),
 paso("A la sartén", "Solo hasta<br>*que se doren*", "sarten", "Fríelas solo hasta que se doren: por dentro se terminan en la salsa.", 108, None, [f("sizzle", .3, t=.1, durFrac=.95)]),
 paso("El sofrito", "Cebolla<br>*y majado*", "sofrito", "En una cazuela baja, sofríe una cebolla y añade un majado de dos ajos, perejil y azafrán.", 112, [["🧅", n(1, "cebolla")], ["🧄", n(2, "ajos")]], [f("sizzle", .16, t=.1, durFrac=.9), f("pop", .25, at=.6)]),
 paso("La salsa", "Vino, patatas<br>*y caldo*", "caldo", "Cien mililitros de vino blanco, dos minutos de hervor, y entran las patatas, con caldo hasta cubrirlas.", 106, [["🍷", n(100, "ml de vino")], ["⏱️", n(2, "min")]], [f("pour", .24, t=.25, dur=1.3), f("boil", .18, at=.3, dur=1.6), f("splash", .16, at=.6), f("pour", .24, at=.78, dur=1.3)]),
 paso("El guiso", "<span class='n'>30</span> min<br>*a fuego suave*", "guiso", "Fuego suave, treinta minutos. El rebozado se empapa y va espesando la salsa.", 108, None, [f("boil", .14, t=.1, durFrac=.9), f("ding", .2, at=.92)]),
 paso("El truco", "Sin cuchara:<br>*mueve la cazuela*", "vaiven", "El truco: nada de cuchara. Mueve la cazuela por las asas y llegan enteras.", 98, None, [f("splash", .1, at=.45), f("splash", .1, at=.7)]),
 {"type": "cierre", "title": "Tiernas<br>*y con mucha salsa*", "sub": "patatas a la importancia", "subs": False, "illus": {"type": "cierre"}, "minDur": 3.8,
  "sfx": [w, f("clink", .25, t=1.5), f("ding", .2, t=1.9)], "vo": "Perejil por encima, y a la mesa con pan."}]
json.dump({"slug": "n06_patatas_importancia", "extra": True, "name": "Patatas a la importancia", "theme": "PI",
 "timing": {"lead": .1, "tail": .15, "hookLead": 0.0, "endTail": 1.5},
 "voice": {"id": "yiWEefwu5z3DQCM79clN", "name": "Laura López", "settings": {"stability": .45, "style": .3, "speed": 1.1}},
 "music": {"transpose": -2, "bpm": 98, "timbre": "marimba", "bells": .14, "pad": .5, "volume": .2}, "scenes": sc},
 open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "receta.json"), "w"), ensure_ascii=False, indent=1)
print(sum(len(s["vo"]) for s in sc), "caracteres", sum(len(s["vo"].split()) for s in sc), "palabras")
