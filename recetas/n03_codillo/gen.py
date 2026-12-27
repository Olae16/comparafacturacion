"""n03 · escribe receta.json (textos, voz, música y efectos)"""
import json, os
W = {"type": "whoosh", "t": 0, "gain": .35}
def e(ty, at=None, gain=.25, **k): return {"type": ty, **({"at": at} if at is not None else {}), "gain": gain, **k}
def paso(badge, title, illus, vo, chips=None, sfx=(), size=100, **k):
    d = {"type": "step", "trick": True, "badge": badge, "title": title, "titleSize": size, "illus": {"type": illus}, "sfx": [W, *sfx], "vo": vo, **k}
    if chips: d["chips"] = [[c[0], c[1]] for c in chips]; d["chipsTop"] = 560
    return d
n = lambda x: f"<span class='n'>{x}</span>"
S = [
 {"type": "gancho", "badge": "Recetas de Navidad", "title": "¿Por qué<br>*se deshace así?*", "sub": "codillo guisado", "illus": {"type": "gancho"}, "subs": False,
  "sfx": [e("boil", None, .16, t=0, dur=3), e("clink", None, .2, t=.1), e("whoosh", None, .3, t=1.3)], "vo": "Se suelta del hueso con un tenedor. ¿Qué le ha pasado por dentro?"},
 paso("<i class='err'></i>El error de siempre", "Cocerlo<br>*a borbotones*", "error", "Desde luego, no ha hervido a borbotones. Con prisas, el codillo queda correoso.", sfx=[e("boil", 0, .4, durFrac=.95), e("pop", .7, .3)]),
 paso("La carne", "Codillo *fresco*,<br>no salado", "carne", "Para cuatro personas: dos codillos frescos, no de los salados. Sécalos bien, sal y pimienta.", [("🍖", f"{n(4)}&nbsp;personas · {n(2)}&nbsp;codillos")], [e("pop", .35, .25), e("pop", .45, .25)], 96),
 paso("A la cazuela", "Dora *la piel*<br>por todos lados", "dorar", "Dóralos en aceite, por todos los lados, hasta que la piel esté tostada. Sácalos.", None, [e("sizzle", .05, .3, durFrac=.9)], 96),
 paso("El sofrito", "En ese aceite,<br>*la verdura*", "sofrito", "En ese mismo aceite, dos cebollas, dos zanahorias y cuatro ajos, hasta que cojan color.", [("🥕", f"{n(2)} cebollas · {n(2)} zanahorias · {n(4)} ajos")], [e("sizzle", .1, .24, durFrac=.85), e("pop", .3, .2), e("pop", .5, .2)]),
 paso("El líquido", "Vino, caldo<br>*y laurel*", "liquido", "Doscientos mililitros de vino blanco, y que hierva un poco. Luego, los codillos, quinientos mililitros de caldo y una hoja de laurel.", [("🍷", f"{n('200 ml')} de vino · {n('500 ml')} de caldo")], [e("pour", .08, .28, durFrac=.25), e("splash", .5, .22), e("pour", .62, .28, durFrac=.25)]),
 {"type": "giro", "title": "¿Y qué pasa<br>*ahí dentro?*", "illus": {"type": "giro"}, "subs": False, "minDur": 2.4, "sfx": [e("whoosh", None, .5, t=0), e("ding", .6, .3)], "vo": "Y aquí viene lo bueno. ¿Qué pasa ahí dentro?"},
 paso("El porqué", "El colágeno<br>*se hace gelatina*", "porque", "El codillo es duro porque tiene mucho colágeno. Con calor suave y tiempo, ese colágeno se hace gelatina, y la carne se suelta.", None, [e("boil", .3, .16, durFrac=.6), e("ding", .72, .28)], 96),
 paso("El paso clave", f"{n('2')} horas y media,<br>*muy suave*", "tapa", "Por eso: tapa, y dos horas y media a fuego muy suave. Que apenas burbujee.", None, [e("clink", .15, .35), e("boil", .3, .15, durFrac=.6), e("ding", .85, .25)], 100),
 paso("Mientras tanto", f"Cada {n('30 min')},<br>*dales la vuelta*", "vuelta", "Cada treinta minutos, dales la vuelta. Y cuando falten los últimos treinta, una patata grande en trozos.", [("🥔", f"{n(1)}&nbsp;patata, al final")], [e("splash", .2, .22), e("pop", .75, .2), e("pop", .82, .2)], 96),
 paso("El punto", "¿Entra solo?<br>*Destapa y reduce*", "punto", "Pincha: si el tenedor entra solo, ya está. Destapa, sube un poco el fuego, y la salsa espesa y brilla.", None, [e("clink", .12, .25), e("boil", .45, .28, durFrac=.5), e("ding", .85, .25)], 94),
 {"type": "cierre", "title": "Codillo *guisado*,<br>del que pide pan", "chip": ["📌", "Guárdalo para un día de frío"], "illus": {"type": "cierre"}, "subs": False, "sfx": [e("boil", None, .15, t=0, dur=3), e("ding", .7, .35)],
  "vo": "Y así acaba: piel melosa, carne en hebras y una salsa que pide pan. Guárdalo para un día de frío."}]
R = {"slug": "n03_codillo", "extra": True, "name": "Codillo guisado que se deshace", "theme": "CO", "timing": {"lead": .1, "tail": .15, "hookLead": 0.0, "endTail": 1.5},
     "voice": {"id": "yiWEefwu5z3DQCM79clN", "name": "Laura López", "settings": {"stability": .45, "style": .3, "speed": 1.1}}, "music": {"transpose": -2, "bpm": 96, "timbre": "pluck", "bells": .1, "pad": .5, "volume": .2}, "scenes": S}
if __name__ == '__main__':
    json.dump(R, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'receta.json'), 'w'), ensure_ascii=False, indent=1); v = ' '.join(s['vo'] for s in S); print(len(v.split()), 'palabras', len(v), 'caracteres')
