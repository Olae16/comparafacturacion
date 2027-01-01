import json
W=lambda t=0,g=.28:{"type":"whoosh","t":t,"gain":g}
S=[
("gancho",dict(title="¿Se te abren<br>*las croquetas?*",sub="croquetas de jamón",subs=False),"¿Se te abren las croquetas? No es mala suerte.",[{"type":"sizzle","t":0,"durFrac":1,"gain":.4},{"type":"crunch","t":.25,"gain":.35},{"type":"splash","t":.5,"gain":.25}]),
("limpia",dict(title="¿Se te abren<br>*las croquetas?*"),"Si la masa está blanda, el rebozado no agarra bien, y la bechamel se escapa por el punto más débil.",[W(),{"type":"boil","t":0,"durFrac":1,"gain":.2},{"type":"crunch","at":.62,"gain":.3}]),
("limpia",dict(title="¿Se te abren<br>*las croquetas?*"),"Y con el aceite frío, peor: la corteza se ablanda.",[W()]),
("cifra",dict(title="<span class='n'>4 horas</span>",w1="cuatro"),"La masa, cuatro horas en la nevera. Tiene que salir firme.",[W(),{"type":"ice","t":.2,"gain":.2},{"type":"ding","at":.55,"gain":.18}]),
("cifra",dict(title="<span class='n'>2 veces</span>",w1="dos"),"Luego, dos veces por huevo y pan rallado, sin dejar huecos. Y ojo con las puntas.",[W(),{"type":"crunch","at":.3,"gain":.22},{"type":"crunch","at":.5,"gain":.22}]),
("cifra",dict(title="<span class='n'>180 °C</span>",title2="<span class='n'>4 a la vez</span>",w1="ciento",w2="cuatro"),"El aceite, a ciento ochenta grados y que las cubra. De cuatro en cuatro, para que no se enfríe.",[W(),{"type":"sizzle","t":0,"durFrac":1,"gain":.35},{"type":"splash","at":.55,"gain":.2}]),
("limpia",{},"Si una se abre, apártate: el relleno salta y quema.",[W(),{"type":"sizzle","t":0,"durFrac":1,"gain":.4},{"type":"pop","at":.45,"gain":.3},{"type":"pop","at":.6,"gain":.3}]),
("limpia",{},"Firme y bien cerrada, la croqueta solo se abre cuando la partes tú.",[W(),{"type":"crunch","at":.62,"gain":.5}]),
]
IL=["gancho","porque","frio","nevera","rebozar","freir","salta","cierre"]
sc=[]
for (t,x,vo,fx),il in zip(S,IL):
    w={k:x.pop(k) for k in ("w1","w2") if k in x}; sc.append({"type":t,**x,"illus":{"type":il,**w},"sfx":fx,"vo":vo})
json.dump({"slug":"duda_croquetas","extra":True,"name":"¿Se te abren las croquetas?","theme":"PA","timing":{"lead":.1,"tail":.16,"hookLead":0.0,"endTail":1.7},
"voice":{"id":"yiWEefwu5z3DQCM79clN","name":"Laura López","settings":{"stability":.45,"style":.3,"speed":1.1}},
"music":{"transpose":2,"bpm":104,"timbre":"pluck","bells":0.0,"pad":.5,"volume":.2},"scenes":sc},open("receta.json","w"),ensure_ascii=False,indent=1)
t=" ".join(s[2] for s in S);print(len(t.split()),"palabras",sum(len(s[2]) for s in S))
