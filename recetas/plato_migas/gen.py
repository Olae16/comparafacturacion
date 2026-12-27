import json
W=lambda g=.3:{"type":"whoosh","t":0,"gain":g}
def st(badge,title,ts,ill,vo,sfx,chips=None):
    d={"type":"step","trick":True,"badge":badge,"title":title,"titleSize":ts,"illus":{"type":ill},"sfx":[W()]+sfx,"vo":vo}
    if chips: d["chips"]=chips; d["chipsTop"]=560
    return d
n=lambda x:f"<span class='n'>{x}</span>"
R={"slug":"plato_migas","extra":True,"name":"Migas de pastor sueltas y doradas","theme":"MP",
"timing":{"lead":.1,"tail":.15,"hookLead":0.0,"endTail":1.4},
"voice":{"id":"yiWEefwu5z3DQCM79clN","name":"Laura López","settings":{"stability":.45,"style":.3,"speed":1.1}},
"music":{"transpose":-3,"bpm":104,"timbre":"pluck","bells":0,"pad":.5,"volume":.2},
"scenes":[
{"type":"gancho","badge":"","title":"Migas de pastor<br>*sueltas y doradas*","sub":"ni una pasta ni pan duro","illus":{"type":"gancho"},"subs":False,
 "sfx":[{"type":"crunch","t":0,"gain":.3},{"type":"sizzle","t":0,"dur":3.5,"gain":.16},{"type":"whoosh","t":1.45,"gain":.28},{"type":"crunch","t":1.6,"gain":.25}],
 "vo":"Migas de pastor sueltas y doradas: ni una pasta, ni pan duro."},
st("<span class='no'>Así no</span>","Demasiada agua,<br>*una pasta*",108,"mal","Si te quedan como una pasta, te has pasado con el agua.",[{"type":"splash","at":.35,"gain":.2}]),
st("El pan",f"{n(500)} g de pan duro,<br>*en trocitos*",100,"pan","Quinientos gramos de pan duro, en trocitos pequeños.",[{"type":"crunch","at":.15,"gain":.25},{"type":"pop","at":.4,"gain":.2},{"type":"pop","at":.6,"gain":.2}]),
st("El truco","Húmedo,<br>*nunca empapado*",112,"agua","Salpícalo con ciento cincuenta mililitros de agua con sal, poco a poco: húmedo, nunca empapado.",[{"type":"pour","t":.3,"dur":3,"gain":.14},{"type":"ding","at":.8,"gain":.2}],[["💧",f"<span>{n(150)} ml de agua con sal</span>"]]),
st("El reposo",f"Tapado,<br>*{n(10)} minutos*",112,"reposo","Tápalo con un paño, diez minutos.",[{"type":"ding","at":.85,"gain":.3}]),
st("A la sartén","Chorizo, panceta<br>*y ajos con piel*",104,"carne","En aceite de oliva, dora cinco ajos con piel, chorizo y panceta: ciento cincuenta gramos de cada uno. Sácalos y deja ahí su grasa.",[{"type":"sizzle","t":.05,"durFrac":.95,"gain":.24}],[["🧄",f"<span>{n(5)} ajos</span>"],["🥓",f"<span>{n(150)} g de cada uno</span>"]]),
st("En esa grasa",f"{n(20)} minutos<br>*sin parar de remover*",100,"remover","En esa grasa, el pan: veinte minutos a fuego medio-bajo, sin parar de remover. Así se seca, se suelta y se dora.",[{"type":"sizzle","t":.05,"durFrac":.95,"gain":.2},{"type":"crunch","at":.3,"gain":.15},{"type":"crunch","at":.6,"gain":.18},{"type":"crunch","at":.85,"gain":.2}]),
st("Al final","Pimentón,<br>*y fuera del fuego*",108,"pimenton","Vuelve todo a la sartén, con una cucharadita de pimentón. Remueve y fuera del fuego.",[{"type":"sizzle","t":.05,"durFrac":.8,"gain":.18},{"type":"pop","at":.12,"gain":.2},{"type":"pop","at":.2,"gain":.2}],[["🌶️",f"<span>{n(1)} cucharadita</span>"]]),
{"type":"cierre","title":"Con uvas frías,<br>*y al centro*","subs":False,"illus":{"type":"cierre"},"sfx":[W(.25),{"type":"pop","t":.75,"gain":.2},{"type":"pop","t":1.0,"gain":.2},{"type":"pop","t":1.3,"gain":.2},{"type":"crunch","at":.5,"gain":.25},{"type":"ding","at":.65,"gain":.2}],
 "vo":"Con uvas frías, y la sartén al centro de la mesa."}]}
json.dump(R,open("receta.json","w"),ensure_ascii=False,indent=1)
print(sum(len(s["vo"].split()) for s in R["scenes"]),sum(len(s["vo"]) for s in R["scenes"]))
