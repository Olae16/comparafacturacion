import json
W=lambda g=.3:{"type":"whoosh","t":0,"gain":g}
def st(badge,title,ts,ill,vo,sfx,chips=None):
    d={"type":"step","trick":True,"badge":badge,"title":title,"titleSize":ts,"illus":{"type":ill},"sfx":[W()]+sfx,"vo":vo}
    if chips: d["chips"]=[chips]; d["chipsTop"]=560
    return d
n=lambda x:f"<span class='n'>{x}</span>"
R={"slug":"n03_leche_frita","extra":True,"name":"Leche frita con ½ litro de leche","theme":"LF",
"timing":{"lead":.1,"tail":.15,"hookLead":0.0,"endTail":1.4},
"voice":{"id":"yiWEefwu5z3DQCM79clN","name":"Laura López","settings":{"stability":.45,"style":.3,"speed":1.1}},
"music":{"transpose":2,"bpm":100,"timbre":"marimba","bells":.15,"pad":.5,"volume":.2},
"scenes":[
{"type":"gancho","badge":"Recetas de Navidad","title":f"Leche frita<br>*con {n('½')} litro de leche*","sub":"costra fina, pura crema","illus":{"type":"gancho"},"subs":False,
 "sfx":[{"type":"clink","t":0,"gain":.25},{"type":"whoosh","t":.95,"gain":.28},{"type":"crunch","t":1.0,"gain":.25},{"type":"whoosh","t":1.9,"gain":.25},{"type":"whoosh","t":3.3,"gain":.22}],
 "vo":"Leche frita con medio litro de leche: costra fina por fuera y pura crema por dentro."},
st("<span class='no'>Así no</span>","Crema floja,<br>*se rompe*",108,"mal","Si se te rompe, a la crema le faltó espesar o enfriar.",[{"type":"splash","at":.35,"gain":.2}]),
st("La leche","Con canela<br>*y limón*",112,"infus","Calienta la leche con canela en rama, piel de limón y setenta gramos de azúcar. Guarda un vasito en frío.",[{"type":"pop","at":.3,"gain":.2},{"type":"pour","t":1.6,"dur":1.6,"gain":.12}],["🥄",f"<span>{n(70)} g de azúcar</span>"]),
st("El truco","Que espese<br>*de verdad*",112,"espesa","En ese vasito, disuelve cincuenta gramos de maicena, échala al cazo y remueve a fuego suave hasta que espese mucho.",[{"type":"pour","at":.3,"dur":1.6,"gain":.25},{"type":"ding","at":.93,"gain":.22}],["🌽",f"<span>{n(50)} g de maicena</span>"]),
st("A la nevera",f"Mínimo {n(4)} horas<br>*de frío*",104,"frio","A una fuente, tapada, y a la nevera: cuatro horas como mínimo.",[{"type":"ding","at":.9,"gain":.3}]),
st("El corte","En rectángulos",112,"corta","Bien fría, córtala en rectángulos.",[{"type":"knife","at":.25,"gain":.3},{"type":"knife","at":.5,"gain":.3},{"type":"knife","at":.75,"gain":.3}]),
st("El rebozado","Harina<br>*y huevo*",112,"reb","Pásalos por harina y por huevo batido.",[{"type":"pop","at":.25,"gain":.25},{"type":"splash","at":.72,"gain":.18}]),
st("A la sartén","Hasta que<br>*se doren*",112,"sarten","Fríelos en aceite caliente hasta que se doren por los dos lados.",[{"type":"sizzle","t":.05,"durFrac":.95,"gain":.24}]),
st("Aún calientes","Azúcar<br>*y canela*",112,"azucar","Y, aún calientes, azúcar y canela por encima.",[{"type":"pop","at":.3,"gain":.2},{"type":"ding","at":.85,"gain":.2}]),
{"type":"cierre","title":"Mira cómo<br>*tiembla*","sub":"Síguenos: la de mañana,<br>un potaje de cuchara","subs":False,"illus":{"type":"cierre"},"sfx":[W(.25),{"type":"clink","at":.45,"gain":.25},{"type":"ding","at":.6,"gain":.2}],
 "vo":"Mira cómo tiembla por dentro. Síguenos: la de mañana, un potaje de cuchara."}]}
json.dump(R,open("receta.json","w"),ensure_ascii=False,indent=1)
print(sum(len(s["vo"].split()) for s in R["scenes"]),sum(len(s["vo"]) for s in R["scenes"]))
