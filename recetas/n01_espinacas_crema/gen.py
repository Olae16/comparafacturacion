import json
W=lambda g=.3:{"type":"whoosh","t":0,"gain":g}
def st(badge,title,ts,ill,vo,sfx,chips=None):
    d={"type":"step","trick":True,"badge":badge,"title":title,"titleSize":ts,"illus":{"type":ill},"sfx":[W()]+sfx,"vo":vo}
    if chips: d["chips"]=[chips]; d["chipsTop"]=560
    return d
n=lambda x:f"<span class='n'>{x}</span>"
R={"slug":"n01_espinacas_crema","extra":True,"name":"Espinacas a la crema gratinadas","theme":"EC",
"timing":{"lead":.1,"tail":.15,"hookLead":0.0,"endTail":1.4},
"voice":{"id":"yiWEefwu5z3DQCM79clN","name":"Laura López","settings":{"stability":.45,"style":.3,"speed":1.1}},
"music":{"transpose":0,"bpm":102,"timbre":"marimba","bells":.12,"pad":.5,"volume":.2},
"scenes":[
{"type":"gancho","badge":"Recetas de Navidad","title":"Espinacas a la crema<br>*gratinadas*","sub":"cremosas, no aguadas","illus":{"type":"gancho"},"subs":False,
 "sfx":[{"type":"crunch","t":0,"gain":.3},{"type":"whoosh","t":.9,"gain":.28},{"type":"clink","t":1.05,"gain":.2},{"type":"whoosh","t":1.9,"gain":.25},{"type":"whoosh","t":3.22,"gain":.22}],
 "vo":"Espinacas a la crema gratinadas: costra dorada por fuera y mucha crema por dentro."},
st("<span class='no'>Así no</span>","Sin escurrir,<br>*queda aguada*",100,"mal","El fallo de siempre es no escurrirlas: sueltan agua y la crema queda aguada.",[{"type":"splash","at":.4,"gain":.2}]),
st("Las espinacas",f"{n(1)} kilo<br>*de espinacas frescas*",92,"sarten","Un kilo de espinacas frescas, a la sartén. Parece muchísimo, pero en cinco minutos se queda en nada.",[{"type":"sizzle","t":.1,"durFrac":.9,"gain":.2}],["🍃",f"<span>salteadas {n(5)} minutos</span>"]),
st("El truco","Escúrrelas<br>*muy bien*",108,"colador","Ahora, al colador: aprieta con la cuchara hasta que casi no salga agua.",[{"type":"pop","at":.45,"gain":.2},{"type":"pop","at":.6,"gain":.2},{"type":"ding","at":.92,"gain":.25}]),
st("La bechamel","Mantequilla<br>*y harina*",108,"roux","Para la bechamel, cincuenta gramos de mantequilla y cincuenta gramos de harina, a fuego suave.",[{"type":"sizzle","t":.2,"durFrac":.8,"gain":.14}],["🧈",f"<span>{n(50)} g de cada</span>"]),
st("La bechamel",f"{n(500)} ml de leche,<br>*poco a poco*",98,"leche","Añade quinientos mililitros de leche, poco a poco, y remueve hasta que espese.",[{"type":"pour","t":.2,"durFrac":.5,"gain":.25}]),
st("A la cazuela","Espinacas, crema<br>*y queso*",100,"montaje","Mezcla las espinacas con la crema y cubre con cincuenta gramos de queso rallado.",[{"type":"pop","at":.3,"gain":.3},{"type":"pop","at":.65,"gain":.3}],["🧀",f"<span>{n(50)} g de queso rallado</span>"]),
st("Al horno","Hasta que<br>*se dore*",112,"horno","Y al grill, cinco minutos, hasta que la costra se dore.",[{"type":"sizzle","at":.35,"durFrac":.6,"gain":.2},{"type":"ding","at":.93,"gain":.3}],["🔥",f"<span>grill · {n(5)} minutos</span>"]),
{"type":"cierre","title":"Costra por fuera,<br>*crema por dentro*","illus":{"type":"cierre"},"sfx":[{"type":"crunch","at":.22,"gain":.4},{"type":"ding","at":.8,"gain":.25}],
 "vo":"Rompe la costra y ahí están: verdes, cremosas y con el queso fundido."}]}
json.dump(R,open("receta.json","w"),ensure_ascii=False,indent=1)
print(sum(len(s["vo"].split()) for s in R["scenes"]),sum(len(s["vo"]) for s in R["scenes"]))
