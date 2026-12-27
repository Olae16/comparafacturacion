import json
n=lambda x:f"<span class='n'>{x}</span>"
w=lambda g=.35:{"type":"whoosh","t":0,"gain":g}
S=[
{"type":"gancho","badge":"Recetas de Navidad","title":"Tarta de turrón<br>*sin horno*","sub":"con el turrón que sobra","illus":{"type":"gancho"},"subs":False,"sfx":[{"type":"clink","t":.1,"gain":.25},{"type":"whoosh","t":.85,"gain":.3},{"type":"crunch","t":2.2,"gain":.25},{"type":"whoosh","t":3.1,"gain":.2}],
 "vo":"¿Te ha sobrado turrón? Haz esta tarta: sin horno y muy cremosa."},
{"type":"step","trick":True,"badge":"El truco","title":"Turrón deshecho,<br>*cero grumos*","titleSize":100,"illus":{"type":"truco"},"chips":[["🥄","en caliente y removiendo"]],"chipsTop":560,"sfx":[w(),{"type":"pop","at":.2,"gain":.25},{"type":"ding","at":.9,"gain":.25}],
 "vo":"El truco para que no queden grumos: deshacer el turrón en leche y nata calientes, sin parar de remover."},
{"type":"step","trick":True,"badge":"La base","title":"Galleta<br>*y mantequilla*","titleSize":106,"illus":{"type":"base"},"chips":[["🍪",f"<span>{n(150)} g de galleta</span>"],["🧈",f"<span>{n(75)} g de mantequilla</span>"]],"chipsTop":560,"sfx":[w(),{"type":"crunch","at":.2,"gain":.3},{"type":"crunch","at":.75,"gain":.3}],
 "vo":"La base: ciento cincuenta gramos de galleta y setenta y cinco gramos de mantequilla. Aplasta y a la nevera."},
{"type":"step","trick":True,"badge":"Al cazo","title":"Turrón,<br>*nata y leche*","titleSize":106,"illus":{"type":"cazo"},"sfx":[w(),{"type":"pop","at":.2,"gain":.3},{"type":"pop","at":.52,"gain":.3},{"type":"pop","at":.78,"gain":.3}],
 "etq":[f"{n(250)} g · turrón blando",f"{n(300)} ml · nata",f"{n(200)} ml · leche"],
 "vo":"Al cazo: doscientos cincuenta gramos de turrón blando, el de almendra, trescientos mililitros de nata y doscientos mililitros de leche."},
{"type":"step","trick":True,"badge":"La cuajada","title":"Disuélvela<br>*en leche fría*","titleSize":106,"illus":{"type":"cuajada"},"chips":[["🥛",f"<span>{n(1)} sobre · un poco de esa leche</span>"]],"chipsTop":560,"sfx":[w(),{"type":"clink","at":.55,"gain":.25},{"type":"clink","at":.75,"gain":.2}],
 "vo":"Guarda un poco de esa leche, fría, y disuelve en ella un sobre de cuajada."},
{"type":"step","trick":True,"badge":"El punto","title":"Que vuelva<br>*a hervir*","titleSize":112,"illus":{"type":"hervir"},"etq":["♨️ y fuera del fuego"],"sfx":[w(),{"type":"boil","t":.1,"durFrac":.95,"gain":.3},{"type":"pour","at":.2,"dur":1.0,"gain":.25}],
 "vo":"Cuando hierva, échala y remueve hasta que vuelva a hervir."},
{"type":"step","trick":True,"badge":"A la nevera","title":f"{n(4)} horas<br>*y cuaja sola*","titleSize":108,"illus":{"type":"molde"},"etq":["❄️ templada antes de entrar"],"sfx":[w(),{"type":"pour","t":.1,"dur":1.6,"gain":.28},{"type":"ding","at":.85,"gain":.25}],
 "vo":"Viértelo en el molde, déjalo templar y cuatro horas a la nevera."},
{"type":"step","trick":True,"badge":"Al servir","title":"Almendra picada<br>*y a cortar*","titleSize":100,"illus":{"type":"almendra"},"sfx":[w(),{"type":"crunch","at":.3,"gain":.35},{"type":"knife","at":.8,"gain":.3}],
 "vo":"Almendra picada por encima, y a cortar."},
{"type":"cierre","title":"¿Turrón blando<br>*o duro?*","chip":["💬","Dilo con una palabra"],"illus":{"type":"cierre"},"subs":False,"minDur":2.9,"sfx":[{"type":"clink","t":.1,"gain":.25},{"type":"pop","t":.45,"gain":.3}],
 "vo":"¿Turrón blando o duro?"},
{"type":"captura","title":"Haz captura","subs":False,"minDur":4.0,"illus":{"type":"nada"},"sfx":[{"type":"clink","t":.05,"gain":.25}],
 "items":[[f"{n(250)} g","turrón blando, de almendra"],[f"{n(300)} ml","nata para montar"],[f"{n(200)} ml","leche"],[f"{n(1)} sobre","cuajada en polvo"],[f"{n(150)} g","galleta tipo María"],[f"{n(75)} g","mantequilla"],["Encima","almendra picada y turrón"]],
 "pasos":["Base al molde y a la nevera","Turrón, nata y leche al fuego","Cuajada en leche fría, y a hervir",f"Templar y {n(4)} horas de nevera"],
 "foot":"Lleva almendra, leche y gluten",
 "vo":"Haz captura: aquí lo tienes todo."}]
R={"slug":"n30_tarta_turron","extra":True,"name":"Tarta de turrón sin horno","theme":"TT","timing":{"lead":.1,"tail":.12,"hookLead":0.,"endTail":1.4},
"voice":{"id":"yiWEefwu5z3DQCM79clN","name":"Laura López","settings":{"stability":.45,"style":.3,"speed":1.1}},
"music":{"transpose":5,"bpm":104,"timbre":"musicbox","bells":.12,"pad":.5,"volume":.2},"scenes":S}
json.dump(R,open('receta.json','w'),ensure_ascii=False,indent=1)
v=[s['vo'] for s in S]; print(sum(len(x.split()) for x in v),'palabras',sum(map(len,v)),'car.')
