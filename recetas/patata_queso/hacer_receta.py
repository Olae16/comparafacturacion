import json
S=lambda *a:[dict(zip(("type","t","gain","dur"),x)) for x in a]
W=("whoosh",0,.25)
def e(i,vo,sfx,title="",tipo="escena",**k): return {"type":tipo,"title":title,"illus":{"type":i},"sfx":S(*sfx),"vo":vo,**k}
C=lambda t:f"<span class='n'>{t}</span>"
sc=[
 e("gancho","Esto es puré de patata, con tanto queso que hace hilos.",[("whoosh",0,.3),("pour",.2,.16,1.2),("whoosh",1.62,.3)],"El puré que<br>*hace hilos*","gancho",sub="aligot, puré con queso",subs=False),
 e("quesos","Se llama aligó y es francés. Lo clásico es el queso tom fresco. Aquí, mitad mozzarella y mitad gruyer.",[W,("knife",1.2,.25),("whoosh",3.6,.25)]),
 e("patatas","Cuece un kilo de patatas harinosas con dos ajos, hasta que el cuchillo entre solo.",[W,("boil",0,.3,5),("splash",.35,.3),("knife",3.6,.2)],C("1 kg"),"cifra"),
 e("pasapures","En caliente, pásalas por el pasapurés. Con la batidora se quedan pegajosas.",[W,("clink",.2,.2),("splash",1,.2)]),
 e("nata","Al cazo, con doscientos gramos de nata espesa y a fuego suave.",[W,("pour",.5,.3,1.8)],C("200 g"),"cifra"),
 e("queso","Ahora, cuatrocientos gramos de queso rallado, a puñados.",[W,("pop",.5,.2),("pop",1.1,.2),("pop",1.7,.2)],C("400 g"),"cifra"),
 e("fuerte","Si te pasas de fuego, suelta la grasa y pierde los hilos.",[W,("sizzle",0,.4,3.2)]),
 e("remueve","Remueve desde el fondo, siempre hacia el mismo lado, hasta que caiga de la cuchara en una cinta.",[W,("whoosh",1.1,.15),("whoosh",2,.15),("pour",3.4,.2,1.2)]),
 e("cierre","Y a la mesa enseguida, que recién hecho es cuando más se estira.",[W,("clink",.2,.2),("pour",1.3,.18,1.6)],tipo="cierre",sub="aligot, puré con queso"),
]
json.dump({"slug":"patata_queso","extra":True,"name":"Aligot, puré con queso","theme":"PQ","timing":{"lead":.1,"tail":.16,"hookLead":0,"endTail":1.65},
"voice":{"id":"yiWEefwu5z3DQCM79clN","name":"Laura López","settings":{"stability":.45,"style":.3,"speed":1.1}},
"music":{"transpose":0,"bpm":100,"timbre":"marimba","bells":0,"pad":.5,"volume":.2},"scenes":sc},open("receta.json","w"),ensure_ascii=False,indent=1)
if __name__=="__main__": print(sum(len(s["vo"].split()) for s in sc),"palabras",sum(len(s["vo"]) for s in sc),"caracteres")
