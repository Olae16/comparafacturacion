"""n02 · escribe receta.json (textos, voz, música y efectos)"""
import json, os
W = {"type": "whoosh", "t": 0, "gain": .35}
def e(ty, at=None, gain=.25, **k): return {"type": ty, **({"at": at} if at is not None else {}), "gain": gain, **k}
def paso(badge, title, illus, vo, chips=None, sfx=(), size=100, **k):
    d = {"type": "step", "trick": True, "badge": badge, "title": title, "titleSize": size, "illus": {"type": illus}, "sfx": [W, *sfx], "vo": vo, **k}
    if chips: d["chips"] = [[c[0], c[1]] for c in chips]; d["chipsTop"] = 560
    return d
n = lambda x: f"<span class='n'>{x}</span>"
S = [
 {"type": "gancho", "badge": "Recetas de Navidad", "title": "Caldo espeso,<br>*¿y sin harina?*", "sub": "lentejas de toda la vida", "illus": {"type": "gancho"}, "subs": False,
  "sfx": [e("boil", None, .18, t=0, dur=3), e("clink", None, .2, t=.15), e("whoosh", None, .3, t=1.3)], "vo": "Este caldo no lleva harina. ¿Cómo espesa? La respuesta, en el tercer error."},
 paso(f"<i class='err'></i>Error {n(1)}", "Quemar<br>*el pimentón*", "error1", "Error uno: que se te queme el pimentón. Amarga todo el guiso.", sfx=[e("sizzle", .1, .28, durFrac=.8), e("pop", .7, .3)]),
 paso("Las lentejas", "Pardinas,<br>*sin remojo*", "pardina", "Vamos con la receta. Para cuatro: trescientos gramos de lenteja pardina, que es pequeña y no pide remojo.", [("🥣", f"{n(4)}&nbsp;personas · {n('300 g')}")], [e("pour", .15, .25, durFrac=.5)]),
 paso("El sofrito", "Verduras,<br>*y el chorizo*", "sofrito", "Pocha una cebolla, una zanahoria, un pimiento verde y dos ajos. Después, un chorizo en rodajas.", [("🥕", f"{n(1)} cebolla · {n(1)} zanahoria"), ("🧄", f"{n(1)} pimiento · {n(2)} ajos · {n(1)} chorizo")], [e("sizzle", .1, .22, durFrac=.85), e("pop", .3, .2), e("pop", .45, .2)]),
 paso(f"Solución {n(1)}", "El pimentón,<br>*fuera del fuego*", "pimenton", "Y ahora, el pimentón: aparta la cazuela del fuego, echa una cucharadita, y remueve.", [("🌶️", f"{n(1)}&nbsp;cucharadita, dulce")], [e("clink", .35, .25), e("ding", .6, .25)], 96),
 paso("A la cazuela", "Agua fría,<br>*hasta cubrir*", "agua", "Enseguida, las lentejas, una patata en trozos, una hoja de laurel, y agua fría hasta cubrirlo todo.", [("🥔", f"{n(1)}&nbsp;patata · {n(1)}&nbsp;hoja de laurel")], [e("pop", .1, .2), e("splash", .3, .2), e("pour", .55, .28, durFrac=.4)]),
 paso(f"<i class='err'></i>Error {n(2)}", "Cocerlas<br>*a borbotones*", "error2", "Error dos: cocerlas a borbotones. Con tanta fuerza, pierden la piel y se deshacen.", sfx=[e("boil", 0, .42, durFrac=.95), e("pop", .7, .3)]),
 paso(f"Solución {n(2)}", f"{n('45 min')}<br>*a fuego suave*", "suave", "Cuando rompa a hervir, baja el fuego. Cuarenta y cinco minutos, con un hervor suave.", None, [e("boil", .05, .2, durFrac=.9), e("ding", .85, .25)], 104),
 {"type": "giro", "title": "¿Y cómo espesa,<br>*si no hay harina?*", "illus": {"type": "giro"}, "subs": False, "minDur": 2.4, "sfx": [e("whoosh", None, .5, t=0), e("ding", .6, .3)], "vo": "Y ahora, lo prometido: ¿cómo espesa, si no hay harina?"},
 paso(f"<i class='err'></i>Error {n(3)}", "Servirlas<br>*con el caldo aguado*", "error3", "Error tres: servirlas con el caldo aguado. Lo que espesa ya está en la cazuela.", sfx=[e("pour", .1, .25, durFrac=.5), e("pop", .55, .3)], size=94),
 paso(f"Solución {n(3)}", "Tritura<br>*un cazo*", "triturar", "Saca un cazo de lentejas, con su patata y su zanahoria, y tritúralo hasta que sea un puré.", [("🥄", "lentejas, patata y zanahoria")], [e("splash", .15, .22), e("sizzle", .6, .25, durFrac=.35)], 108),
 paso(f"Solución {n(3)}", "Y de vuelta<br>*a la cazuela*", "volver", "Devuélvelo a la cazuela, y dale un hervor suave. El caldo engorda, y las demás lentejas siguen enteras.", None, [e("pour", .08, .25, durFrac=.3), e("boil", .4, .2, durFrac=.55), e("ding", .75, .25)]),
 paso("Antes de servir", f"{n('10 min')}<br>*de reposo*", "reposo", "Ajusta de sal, tapa, y diez minutos de reposo fuera del fuego.", [("🍲", "tapadas y fuera del fuego")], [e("clink", .35, .35)], 108),
 {"type": "cierre", "title": "Lentejas<br>*de toda la vida*", "chip": ["💬", "Pásaselo a quien hace las lentejas en casa"], "illus": {"type": "cierre"}, "subs": False, "sfx": [e("boil", None, .15, t=0, dur=3), e("ding", .62, .35)],
  "vo": "Lentejas de toda la vida: enteras, con su chorizo y su caldo espeso. Pásaselo a quien hace las lentejas en casa."}]
R = {"slug": "n02_lentejas", "extra": True, "name": "Lentejas de toda la vida", "theme": "LE", "timing": {"lead": .1, "tail": .15, "hookLead": 0.0, "endTail": 1.5},
     "voice": {"id": "yiWEefwu5z3DQCM79clN", "name": "Laura López", "settings": {"stability": .45, "style": .3, "speed": 1.1}}, "music": {"transpose": 0, "bpm": 100, "timbre": "pluck", "bells": .1, "pad": .5, "volume": .2}, "scenes": S}
if __name__ == '__main__':
    json.dump(R, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'receta.json'), 'w'), ensure_ascii=False, indent=1); v = ' '.join(s['vo'] for s in S); print(len(v.split()), 'palabras', len(v), 'caracteres')
