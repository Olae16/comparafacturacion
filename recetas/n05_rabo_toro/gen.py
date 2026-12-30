import json
W=lambda g=.35:{"type":"whoosh","t":0,"gain":g}
def F(ty,at,g,d=None):
    x={"type":ty,"at":at,"gain":g}
    if d: x["durFrac"]=d
    return x
def st(ill,badge,title,vo,sfx,size=98,chip=None,**k):
    s={"type":"step","trick":True,"badge":badge,"title":title,"titleSize":size,"illus":{"type":ill},"sfx":[W()]+sfx,"vo":vo}
    if chip: s["chips"]=[chip]; s["chipsTop"]=560
    s.update(k); return s
n=lambda v:f"<span class='n'>{v}</span>"
S=[
{"type":"gancho","badge":"Recetas de Navidad","title":"Se gana antes<br>*de echar el vino*","sub":"rabo de toro estofado","illus":{"type":"gancho"},"subs":False,
 "sfx":[{"type":"boil","gain":.16,"t":0,"dur":3},{"type":"clink","gain":.2,"t":.1},{"type":"whoosh","gain":.3,"t":1.3}],
 "vo":"Este rabo de toro se gana antes de echar el vino. ¿Sabes cuándo?"},
st("no","<i class='err'></i>Así no","Toda la carne<br>*de golpe*","Así no: toda la carne de golpe. Suelta agua, y en vez de dorarse, se cuece.",[F("splash",.12,.25),F("boil",.25,.35,.7),F("pop",.72,.3)],104),
st("si","<i class='ok'></i>Así sí","Por tandas<br>*y con sitio*","Así sí: por tandas, con sitio, hasta que quede bien tostada. De ahí sale el sabor de la salsa.",[F("sizzle",.05,.32,.9),F("ding",.72,.28)],104),
st("carne","La carne","Kilo y medio,<br>*en rodajas*","Para cuatro personas, kilo y medio de rabo en rodajas, de toro o de vaca. Sal, pimienta y un poco de harina.",[F("pop",.2,.25),F("pop",.28,.25),F("pop",.36,.25)],100,["🥩",f"{n(4)}&nbsp;personas · toro o vaca"]),
st("sofrito","El sofrito","En ese aceite,<br>*la verdura*","Dórala y sácala. En ese mismo aceite, dos cebollas, un puerro, tres zanahorias y cuatro ajos, hasta que estén blandos.",[F("sizzle",.12,.24,.8),F("pop",.35,.2),F("pop",.5,.2)],100,["🥕",f"{n(2)} cebollas · {n(1)} puerro · {n(3)} zanahorias · {n(4)} ajos"]),
st("liquido","El líquido","Vino, caldo<br>*y laurel*","Vuelve la carne, con setecientos cincuenta mililitros de vino tinto, quinientos mililitros de caldo y dos hojas de laurel.",[F("splash",.1,.22),F("pour",.28,.28,.25),F("pour",.6,.28,.2)],100,["🍷",f"{n('750 ml')} de vino · {n('500 ml')} de caldo"]),
{"type":"giro","title":"¿Por qué<br>*tantas horas?*","illus":{"type":"giro"},"subs":False,"minDur":2.6,"sfx":[W(.5),F("ding",.6,.3)],"vo":"Y ahora, lo que no admite prisas. ¿Por qué tantas horas?"},
st("porque","El porqué","El colágeno<br>*se hace gelatina*","Porque el rabo tiene mucho colágeno. A fuego suave y con tiempo, se hace gelatina: la carne queda melosa y la salsa coge cuerpo.",[F("boil",.35,.16,.6),F("ding",.62,.28)],96),
st("tapa","El paso clave",f"{n(3)} horas,<br>*que solo tiemble*","Cuando hierva, quita la espuma, tapa y baja el fuego al mínimo: tres horas. Que tiemble, sin borbotones.",[F("clink",.38,.35),F("boil",.1,.22,.35),F("ding",.75,.25)],100),
st("punto","El punto","Manda el hueso,<br>*no el reloj*","¿Cómo sabes que está? Tira de la carne con un tenedor. Si se separa del hueso sin esfuerzo, lista. Si se resiste, más tiempo.",[F("clink",.3,.25),F("ding",.62,.28)],96),
st("salsa","La salsa","Tritura<br>*y que brille*","Saca la carne y unas zanahorias, y tritura lo demás. Un último hervor, y brilla.",[F("pop",.12,.2),F("boil",.45,.28,.5),F("ding",.8,.25)],100),
{"type":"cierre","title":"Se suelta sola<br>*del hueso*","chip":["","Síguenos: torrijas con el roscón que sobra"],"illus":{"type":"cierre"},"subs":False,
 "sfx":[{"type":"boil","gain":.15,"t":0,"dur":3},F("ding",.55,.35)],
 "vo":"Y así llega a la mesa: melosa, con su salsa y unas patatas fritas. Síguenos: la de mañana, torrijas con el roscón que sobra."},
]
R={"slug":"n05_rabo_toro","extra":True,"name":"Rabo de toro estofado","theme":"RT","timing":{"lead":.1,"tail":.15,"hookLead":0.0,"endTail":1.5},
"voice":{"id":"yiWEefwu5z3DQCM79clN","name":"Laura López","settings":{"stability":.45,"style":.3,"speed":1.1}},
"music":{"transpose":-3,"bpm":92,"timbre":"pluck","bells":.1,"pad":.5,"volume":.2},"scenes":S}
json.dump(R,open('receta.json','w'),ensure_ascii=False,indent=1)
v=' '.join(s['vo'] for s in S); print(len(v.split()),sum(len(s['vo']) for s in S))
