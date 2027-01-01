import json
S=lambda *a:[dict(zip(("type","t","gain","dur"),x)) for x in a]
def esc(i,vo,sfx,title="",**k): return {"type":"escena","title":title,"illus":{"type":i},"sfx":S(*sfx),"vo":vo,**k}
sc=[
 {"type":"gancho","title":"¿Se te rompe<br>*la tortilla?*","sub":"tortilla de patatas","illus":{"type":"gancho"},"subs":False,"sfx":S(("splash",.18,.4),("crunch",.1,.25),("pop",.62,.35),("whoosh",1.5,.3),("clink",1.62,.2)),"vo":"¿Se te rompe la tortilla al darle la vuelta?"},
 esc("pega","Suele ser la sartén: la base se pega y, al girar, la mitad no baja.",[("sizzle",0,.25,1.8),("whoosh",2.4,.3),("splash",3.4,.35)]),
 esc("pronto","O le das la vuelta antes de tiempo: si abajo no ha cuajado, no aguanta su peso.",[("whoosh",0,.3),("splash",3.0,.4)]),
 esc("sarten","Para seis huevos, una sartén de veinticuatro centímetros que no se pegue.",[("whoosh",0,.3),("pop",.25,.25),("pop",.4,.25),("pop",.55,.25),("clink",1.1,.2)],"<span class='n'>6</span> huevos,<br>*<span class='n'>24 cm</span>*"),
 esc("aceite","Un chorrito de aceite y, bien caliente, echa la mezcla.",[("whoosh",0,.3),("pour",.2,.3,1.0),("sizzle",1.9,.4,1.5)]),
 esc("vaiven","Enseguida, un vaivén: la tortilla tiene que moverse entera.",[("sizzle",0,.3,3.2),("whoosh",.9,.25),("whoosh",1.5,.25),("whoosh",2.1,.25)]),
 esc("cuaja","Cuatro minutos a fuego medio, hasta que la base esté cuajada.",[("whoosh",0,.25),("sizzle",.2,.22,3.2),("ding",2.9,.2)],"<span class='n'>4</span> minutos,<br>*fuego medio*"),
 esc("vuelta","Quita el aceite que sobre, ponle encima un plato llano más ancho que la sartén y, fuera del fuego, gira de una vez.",[("whoosh",0,.25),("pour",.3,.2,.7),("clink",2.3,.35),("whoosh",5.5,.45),("clink",6.0,.25)]),
 {"type":"cierre","title":"","sub":"tortilla de patatas","illus":{"type":"cierre"},"subs":True,"minDur":4.6,"sfx":S(("sizzle",0,.25,1.3),("whoosh",1.5,.25),("knife",2.2,.25)),"vo":"Otros cuatro minutos, y sale entera."}]
json.dump({"slug":"duda_tortilla","extra":True,"name":"Tortilla de patatas","theme":"DT","timing":{"lead":.1,"tail":.16,"hookLead":0,"endTail":2.2},
 "voice":{"id":"yiWEefwu5z3DQCM79clN","name":"Laura López","settings":{"stability":.45,"style":.3,"speed":1.1}},
 "music":{"transpose":2,"bpm":104,"timbre":"marimba","bells":0,"pad":.5,"volume":.2},"scenes":sc},open("receta.json","w"),ensure_ascii=False,indent=1)
t=" ".join(s["vo"] for s in sc); print(len(t.split()),"palabras",sum(len(s["vo"]) for s in sc),"caracteres")
