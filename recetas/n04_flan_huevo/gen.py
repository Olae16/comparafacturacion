import json
W=lambda g=.3:{"type":"whoosh","t":0,"gain":g}
def st(badge,title,ts,ill,vo,sfx,chips=None):
    d={"type":"step","trick":True,"badge":badge,"title":title,"titleSize":ts,"illus":{"type":ill},"sfx":[W()]+sfx,"vo":vo}
    if chips: d["chips"]=chips; d["chipsTop"]=560
    return d
n=lambda x:f"<span class='n'>{x}</span>"
R={"slug":"n04_flan_huevo","extra":True,"name":"Flan de huevo sin agujeritos","theme":"FH",
"timing":{"lead":.1,"tail":.15,"hookLead":0.0,"endTail":1.5},
"voice":{"id":"yiWEefwu5z3DQCM79clN","name":"Laura López","settings":{"stability":.45,"style":.3,"speed":1.1}},
"music":{"transpose":0,"bpm":96,"timbre":"marimba","bells":.15,"pad":.5,"volume":.2},
"scenes":[
{"type":"gancho","badge":"Recetas de Navidad","title":"Flan de huevo<br>*sin agujeritos*","sub":"liso y cremoso","illus":{"type":"gancho"},"subs":False,
 "sfx":[{"type":"clink","t":0,"gain":.25},{"type":"whoosh","t":.95,"gain":.28},{"type":"whoosh","t":1.9,"gain":.25}],
 "vo":"Flan de huevo casero: liso, cremoso y sin un solo agujerito."},
st("<span class='no'>Así no</span>","Lleno<br>*de agujeros*",112,"mal","Los agujeros salen por batir de más o por demasiado calor.",[{"type":"pop","at":.5,"gain":.2}]),
st("El caramelo","Hasta que esté<br>*ámbar*",108,"caramelo","Primero, el caramelo: cien gramos de azúcar a fuego medio, hasta que esté ámbar, y al molde.",[{"type":"sizzle","t":.4,"dur":2.6,"gain":.10},{"type":"pour","at":.82,"dur":.9,"gain":.2}],[["🍬",f"<span>{n(100)} g de azúcar</span>"]]),
st("La mezcla","Remueve,<br>*no batas*",112,"mezcla","Mezcla cuatro huevos con otros cien gramos de azúcar y medio litro de leche. Remueve suave, sin batir.",[{"type":"pop","at":.12,"gain":.2},{"type":"pour","at":.45,"dur":1.6,"gain":.22}],[["🥚",f"<span>{n(4)} huevos</span>"],["🍬",f"<span>{n(100)} g azúcar</span>"],["🥛",f"<span>{n('½')} litro</span>"]]),
st("Al horno","Al baño<br>*María*",112,"bano","Al baño María, con agua caliente hasta media altura, y al horno: ciento sesenta grados, unos cincuenta minutos.",[{"type":"pour","t":.3,"dur":2.4,"gain":.22},{"type":"ding","at":.95,"gain":.22}],[["🌡️",f"<span>{n(160)} °C</span>"],["⏱️",f"<span>{n(50)} min</span>"]]),
st("El truco","Que el agua<br>*no hierva*",108,"truco","Que el agua no llegue a hervir: con calor suave, queda liso.",[{"type":"boil","t":0,"dur":1.5,"gain":.22},{"type":"ding","at":.62,"gain":.2}]),
st("A la nevera",f"Mínimo {n(4)} horas<br>*de frío*",104,"frio","Deja que se temple y, a la nevera, cuatro horas como mínimo.",[{"type":"ding","at":.9,"gain":.3}]),
st("Desmoldar","Cuchillo, vuelta<br>*y arriba*",100,"alza","Pasa un cuchillo por el borde, dale la vuelta y deja que caiga el caramelo.",[{"type":"knife","t":.3,"gain":.22},{"type":"clink","at":.42,"gain":.25},{"type":"splash","at":.72,"gain":.12}]),
{"type":"cierre","title":"Liso, brillante<br>*y temblando*","sub":"el flan de siempre","subs":False,"illus":{"type":"cierre"},"sfx":[W(.25),{"type":"clink","at":.4,"gain":.25},{"type":"ding","at":.6,"gain":.2}],
 "vo":"Liso, brillante y temblando: el flan de siempre."}]}
json.dump(R,open("receta.json","w"),ensure_ascii=False,indent=1)
print(sum(len(s["vo"].split()) for s in R["scenes"]),sum(len(s["vo"]) for s in R["scenes"]))
