import json
def w(t=0,g=.3): return {"type":"whoosh","t":t,"gain":g}
leg=lambda k,nom,cif,vo,sfx:{"type":"legumbre","k":k,"title":nom,"cifras":cif,"illus":{"type":"legumbre","k":k},"sfx":sfx,"vo":vo}
R={"slug":"idea_legumbres","extra":True,"name":"Cuánto se cuecen las legumbres","theme":"LE",
"timing":{"lead":.08,"tail":.16,"hookLead":0,"endTail":1.4},
"voice":{"id":"yiWEefwu5z3DQCM79clN","name":"Laura López","settings":{"stability":.45,"style":.3,"speed":1.1}},
"music":{"transpose":2,"bpm":108,"timbre":"marimba","bells":.05,"pad":.45,"volume":.21},
"scenes":[
{"type":"gancho","title":"Legumbres:<br>*cada una, su tiempo*","illus":{"type":"gancho"},"subs":False,"sfx":[{"type":"crunch","t":0,"gain":.25},{"type":"crunch","t":.6,"gain":.2},w(1.45),{"type":"clink","t":2.9,"gain":.2}],
 "vo":"¿Lentejas, garbanzos o alubias? Cada una, su tiempo."},
leg("len","Lentejas",[["Remojo","No hace falta"],["Olla normal","45–60","min"],["Olla rápida","15–20","min"]],"Lentejas: sin remojo. En olla normal, de cuarenta y cinco a sesenta minutos. En la rápida, de quince a veinte minutos.",[w(),{"type":"crunch","t":.2,"gain":.22},{"type":"boil","at":.32,"dur":2.6,"gain":.25}]),
leg("gar","Garbanzos",[["Remojo","8–12","h"],["Olla normal","90–120","min"],["Olla rápida","20–25","min"]],"Garbanzos: de ocho a doce horas de remojo. En olla normal, de noventa a ciento veinte minutos. En la rápida, de veinte a veinticinco minutos.",[w(),{"type":"pour","t":.2,"dur":1.6,"gain":.25},{"type":"boil","at":.36,"dur":2.6,"gain":.25}]),
leg("alu","Alubias",[["Remojo","8–12","h"],["Olla normal","90–120","min"],["Olla rápida","25–30","min"]],"Alubias: otra vez, de ocho a doce horas de remojo. En olla normal, de noventa a ciento veinte minutos. En la rápida, de veinticinco a treinta minutos.",[w(),{"type":"pour","t":.2,"dur":1.6,"gain":.25},{"type":"boil","at":.36,"dur":2.6,"gain":.25}]),
{"type":"prueba","title":"Prueba una<br>*antes de apagar*","illus":{"type":"prueba"},"sfx":[w(),{"type":"clink","t":.3,"gain":.22}],"vo":"Y antes de apagar, prueba siempre una."},
{"type":"tabla","title":"Haz captura","illus":{"type":"tabla"},"subs":False,"minDur":5.6,"sfx":[w(),{"type":"ding","t":.3,"gain":.28}],"vo":"Haz captura: aquí tienes la tabla entera."}]}
json.dump(R,open('receta.json','w'),ensure_ascii=False,indent=1)
v=' '.join(s['vo'] for s in R['scenes']);print(len(v.split()),'palabras',sum(len(s['vo']) for s in R['scenes']),'car')
