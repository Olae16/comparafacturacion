#!/usr/bin/env python3
"""Construye menu.json (número 0 de «El menú de la semana»).

Las recetas se escriben aquí a mano; la lista de la compra se SUMA desde las
recetas y las cenas (nunca se escribe a mano), y comprobar_menu.py la vuelve a
sumar por su cuenta para verificarla.

Convenciones de cada ingrediente:
  nombre       nombre tal y como sale en la lista de la compra (igual en toda la semana)
  c2 / c4      cantidad para un hogar de 2 y de 4 personas (número; 0 si «poca»)
  u            unidad («g», «ud», «cda», «cdta», «diente», «hoja», «lata», «rebanada», «ml», «pizca», «ramita», «poca»)
  pasillo      pasillo del súper
  tipo         legumbre | pescado | pescado_azul | ave | conejo | huevo | hortaliza | fruta |
               fruto_seco | cereal | cereal_integral | especia | basico | otro
  clave        palabra que tiene que aparecer en los pasos (por defecto, la primera del nombre)
  neto_g_2     (solo proteína con hueso/lata) gramos comestibles para 2
"""
import json, pathlib

AQUI = pathlib.Path(__file__).parent

P_FV, P_CARNE, P_PESC, P_LEG, P_HUE, P_PAN, P_CONS, P_DESP, P_FS = (
    "Fruta y verdura", "Carnicería y pollería", "Pescadería", "Legumbres y arroz",
    "Huevos", "Panadería", "Conservas", "Despensa y especias", "Frutos secos")
ORDEN_PASILLOS = [P_FV, P_CARNE, P_PESC, P_HUE, P_LEG, P_FS, P_CONS, P_PAN, P_DESP]

def I(nombre, c2, u, pasillo, tipo, clave=None, c4=None, neto_g_2=None):
    d = {"nombre": nombre, "cantidad_2": c2, "cantidad_4": c4 if c4 is not None else c2 * 2,
         "unidad": u, "pasillo": pasillo, "tipo": tipo}
    if clave: d["clave"] = clave
    if neto_g_2: d["neto_g_2"] = neto_g_2
    return d

# básicos de despensa (no cuentan en el límite de 8 ingredientes)
def aceite(n): return I("Aceite de oliva", n, "cda", P_DESP, "basico", "aceite")
def sal():     return I("Sal", 0, "poca", P_DESP, "basico", "sal", c4=0)
def ajo(n):    return I("Ajo", n, "diente", P_FV, "basico", "ajo")
def cebolla(n):return I("Cebolla", n, "ud", P_FV, "basico", "cebolla")

comidas = [
 {
  "dia": "Lunes", "plato": "Garbanzos con espinacas", "raciones": 2,
  "tiempos": {"preparacion": 15, "coccion": 10, "reposo": 0, "total": 25, "trabajo": 15},
  "frito": True,
  "ingredientes": [
    I("Garbanzos secos (cocidos el domingo)", 120, "g", P_LEG, "legumbre", "garbanzos"),
    I("Espinacas frescas", 250, "g", P_FV, "hortaliza", "espinacas"),
    I("Pan integral", 1, "rebanada", P_PAN, "cereal_integral", "pan"),
    I("Tomate triturado", 1, "cda", P_CONS, "hortaliza", "tomate"),
    I("Vinagre", 1, "cda", P_DESP, "otro", "vinagre"),
    I("Comino molido", 0.5, "cdta", P_DESP, "especia", "comino"),
    I("Pimentón dulce", 0.5, "cdta", P_DESP, "especia", "pimenton"),
    ajo(2), aceite(3), sal()],
  "pasos": [
    "Lava las espinacas y cuécelas 5 minutos en agua hirviendo. Escúrrelas apretando bien con una cuchara y pícalas.",
    "En una sartén con el aceite, dora los ajos pelados y sácalos. En ese mismo aceite, dora la rebanada de pan por las dos caras.",
    "Machaca en el mortero (o con la batidora) los ajos, el pan, el comino, el pimentón, el tomate, el vinagre y medio vaso de agua, hasta tener una pasta espesa: es el majado.",
    "En la misma sartén, rehoga las espinacas 2 minutos. Añade el majado y deja 2 minutos más, removiendo.",
    "Añade los garbanzos cocidos y escurridos y deja 5 minutos a fuego suave para que se calienten y cojan el sabor. Sal: poca, y prueba antes de echarla.",
  ],
  "como_saber_que_esta": "Los garbanzos están calientes por dentro y el majado los envuelve sin que quede caldo: es un guiso seco, de comer con tenedor.",
  "cambio": "Si no tienes espinacas frescas, usa 200 g de espinacas congeladas: descongélalas y escúrrelas muy bien.",
  "por_que_funciona": "El majado de pan, ajo, comino y vinagre espesa y da todo el sabor sin necesidad de carne.",
  "por_que_esta_semana": "Legumbre, la proteína más barata, que ya dejaste cocida el domingo: en 25 minutos está en la mesa. Es el único plato con algo frito de la semana (el pan del majado).",
  "fuentes": [
    {"url": "https://www.directoalpaladar.com/recetas-vegetarianas/garbanzos-con-espinacas-receta-tradicional",
     "que_se_comprobo": "Majado de ajo y pan fritos en el mismo aceite con comino, pimentón, tomate y vinagre; espinacas 2 min + majado 2 min + garbanzos 5 min; guiso seco."},
    {"url": "https://www.hola.com/cocina/recetas/20250416826522/garbanzos-con-espinacas/",
     "que_se_comprobo": "Espinacas cocidas 5 min y bien escurridas; mismos ingredientes del majado (ajo, pan, comino, pimentón, vinagre, tomate); proporción 500 g garbanzos cocidos / 400 g espinacas para 4."}],
 },
 {
  "dia": "Martes", "plato": "Pollo en pepitoria", "raciones": 2,
  "tiempos": {"preparacion": 10, "coccion": 30, "reposo": 0, "total": 40, "trabajo": 20},
  "ingredientes": [
    I("Contramuslos de pollo deshuesados", 250, "g", P_CARNE, "ave", "pollo"),
    I("Almendras crudas peladas", 30, "g", P_FS, "fruto_seco", "almendras"),
    I("Huevos", 1, "ud", P_HUE, "huevo", "huevo"),
    I("Vino blanco", 100, "ml", P_DESP, "otro", "vino"),
    I("Harina", 1, "cda", P_DESP, "otro", "harina"),
    I("Azafrán", 1, "pizca", P_DESP, "especia", "azafran"),
    I("Laurel", 1, "hoja", P_DESP, "especia", "laurel"),
    I("Lechuga (cogollos)", 1, "ud", P_FV, "hortaliza", "lechuga"),
    cebolla(1), ajo(1), aceite(2), sal()],
  "pasos": [
    "Pon el huevo a cocer 12 minutos. Enfríalo en agua fría y pélalo.",
    "Corta el pollo en trozos, échale poca sal y pásalo por la harina. Dóralo por fuera en una cazuela con el aceite, sin que llegue a tostarse, y sácalo a un plato.",
    "En el mismo aceite, pocha la cebolla picada a fuego lento unos 10 minutos: tiene que quedar transparente, no dorada.",
    "Mientras, machaca en el mortero el ajo, las almendras y el azafrán.",
    "Echa el vino a la cebolla y deja que se evapore 2 minutos. Vuelve a meter el pollo, añade lo del mortero, el laurel y agua hasta casi cubrir. Cuece tapado 20 minutos a fuego medio.",
    "Aplasta la yema del huevo y mézclala con la salsa para que espese. Pica la clara por encima. Sirve con el cogollo de lechuga aliñado al lado.",
  ],
  "como_saber_que_esta": "El pollo se parte con la cuchara y la salsa, de color amarillo pálido, se queda pegada al dorso de la cuchara.",
  "cambio": "Si no tienes almendras enteras, usa 30 g de almendra molida y añádela directamente a la salsa.",
  "por_que_funciona": "La almendra machacada y la yema cocida espesan la salsa: no hace falta nata ni más harina.",
  "por_que_esta_semana": "Carne de ave, la que se recomienda en primer lugar, en su cantidad justa (125 g por persona). Y primera ración de frutos secos de la semana.",
  "fuentes": [
    {"url": "https://www.directoalpaladar.com/recetas-de-carnes-y-aves/como-hacer-pollo-en-pepitoria-casero-y-tradicional-receta",
     "que_se_comprobo": "Pollo enharinado y sellado sin dorar; cebolla pochada a fuego lento sin tostar (salsa blanca); almendra, ajo, azafrán, vino, laurel; yema de huevo cocido para espesar y clara picada por encima."},
    {"url": "https://www.consumer.es/alimentacion/pollo-en-pepitoria-2.html",
     "que_se_comprobo": "Majado de ajo, azafrán tostado y almendras; huevos cocidos 12 minutos; pollo salpimentado, enharinado y sellado; cebolla rehogada, vino blanco y agua hasta media altura."}],
 },
 {
  "dia": "Miércoles", "plato": "Lentejas estofadas con verduras", "raciones": 4,
  "rinde": "4 raciones: 2 para hoy y 2 para la cena del viernes",
  "tiempos": {"preparacion": 15, "coccion": 45, "reposo": 0, "total": 60, "trabajo": 15},
  "ingredientes": [
    I("Lentejas pardinas", 240, "g", P_LEG, "legumbre", "lentejas"),
    I("Zanahorias", 2, "ud", P_FV, "hortaliza", "zanahoria"),
    I("Pimiento verde", 1, "ud", P_FV, "hortaliza", "pimiento"),
    I("Puerros", 1, "ud", P_FV, "hortaliza", "puerro"),
    I("Patatas", 150, "g", P_FV, "otro", "patata"),
    I("Tomate triturado", 2, "cda", P_CONS, "hortaliza", "tomate"),
    I("Pimentón dulce", 1, "cdta", P_DESP, "especia", "pimenton"),
    I("Laurel", 1, "hoja", P_DESP, "especia", "laurel"),
    cebolla(1), ajo(1), aceite(2), sal()],
  "pasos": [
    "Lava las lentejas en un colador con agua fría.",
    "Pica en trozos pequeños la cebolla, el ajo, el pimiento, la zanahoria y el puerro. Pela la patata y córtala en dados.",
    "En una olla con el aceite, rehoga 5 minutos la cebolla, el ajo, el pimiento, el puerro y la zanahoria. Añade el tomate y el pimentón y da solo una vuelta, para que el pimentón no se queme.",
    "Añade las lentejas, la patata y el laurel. Cubre con agua dos dedos por encima y lleva a hervir.",
    "Baja el fuego y deja hervir suave unos 45 minutos, removiendo de vez en cuando, hasta que estén tiernas. Sal: poca, al final.",
    "Guarda la mitad en un táper en la nevera para la cena del viernes.",
  ],
  "como_saber_que_esta": "Aplasta una lenteja contra el plato con la cuchara: se deshace entera, sin punto duro en el centro.",
  "cambio": "Si no tienes puerro, pon media cebolla más.",
  "por_que_funciona": "Las verduras picadas se deshacen en el guiso y espesan el caldo sin necesidad de chorizo ni morcilla.",
  "por_que_esta_semana": "Cocina una vez, come dos: haces 4 raciones y el viernes por la noche cenas sin cocinar. 60 g de lenteja en seco por persona, la ración recomendada.",
  "fuentes": [
    {"url": "https://www.consumer.es/alimentacion/lentejas-estofadas.html",
     "que_se_comprobo": "Lentejas con cebolla, tomate, pimiento verde, zanahoria, ajo, aceite y pimentón; cubrir con agua, hervor suave, sal al final."},
    {"url": "https://www.hola.com/cocina/recetas/20260119876660/lentejas-con-verduras/",
     "que_se_comprobo": "Sofreír cebolla, ajo, patata y zanahoria; puerro, laurel; cubrir con agua y cocer 45-50 minutos hasta que estén hechas."}],
 },
 {
  "dia": "Jueves", "plato": "Palometa al horno con patatas", "raciones": 2,
  "tiempos": {"preparacion": 10, "coccion": 50, "reposo": 0, "total": 60, "trabajo": 10},
  "ingredientes": [
    I("Palometa en rodajas, sin piel", 300, "g", P_PESC, "pescado_azul", "palometa"),
    I("Patatas", 400, "g", P_FV, "otro", "patata"),
    I("Pimiento verde", 1, "ud", P_FV, "hortaliza", "pimiento"),
    I("Limones", 1, "ud", P_FV, "fruta", "limon"),
    I("Vino blanco", 50, "ml", P_DESP, "otro", "vino"),
    cebolla(1), aceite(2), sal()],
  "pasos": [
    "Enciende el horno a 180 grados, calor arriba y abajo.",
    "Pela las patatas y córtalas en rodajas finas. Corta la cebolla y el pimiento en aros.",
    "En una fuente con 1 cucharada de aceite, pon las patatas, la cebolla y el pimiento. Sal: poca. Riega con el vino, el zumo de medio limón y medio vaso de agua. Hornea 30 minutos.",
    "Pon encima las rodajas de palometa, con rodajas del otro medio limón y un chorrito de aceite. Hornea 20 minutos más y sírvela recién hecha.",
  ],
  "como_saber_que_esta": "La carne de la palometa, que en crudo es oscura, se vuelve blanca y se separa de la espina con el tenedor; las patatas se atraviesan con el cuchillo sin esfuerzo.",
  "cambio": "Si no tienes vino blanco, pon medio vaso más de agua con todo el zumo del limón.",
  "por_que_funciona": "Las patatas se hacen primero en su jugo y el pescado entra al final, solo 20 minutos: así no se seca.",
  "por_que_esta_semana": "La ración de pescado azul de la semana (150 g por persona) con un pescado que en invierno está en su mejor momento y es de los más baratos del mostrador. Pide en la pescadería que te la corten en rodajas y le quiten la piel, que es algo dura.",
  "fuentes": [
    {"url": "https://www.ocu.org/alimentacion/alimentos/informe/disfruta-pescado-azul",
     "que_se_comprobo": "La palometa figura entre los pescados azules; «el invierno es el momento para el jurel y la palometa»; temporada de la palometa: de noviembre a abril."},
    {"url": "https://www.directoalpaladar.com/ingredientes-y-alimentos/palometa-japuta-zapatero-castaneta-pescado-azul-rico-proteinas-barato-muy-sabroso-que-como-cocinarlo",
     "que_se_comprobo": "«De los más económicos del mercado»; disponible todo el año, en otoño e invierno en su mejor momento; rodajas y lomos al horno; conviene retirar la piel, algo dura; blanquea una vez cocinada."},
    {"url": "https://www.directoalpaladar.com/recetas-de-pescados-y-mariscos/palometa-al-horno-con-pimientos-asados-y-queso-feta-receta",
     "que_se_comprobo": "Palometa al horno: filetes con aceite, horno a 200 grados 15-20 minutos; sugiere acompañarla con patatas asadas."},
    {"url": "https://okdiario.com/recetas/palometa-horno-40271",
     "que_se_comprobo": "Palometa al horno a 180 grados con cebolla y pimiento verde: 10 minutos, se añade el líquido (sidra) y 10 minutos más (20 en total)."},
    {"url": "https://www.directoalpaladar.com/recetas-de-pescados-y-mariscos/caballa-al-horno-con-hortalizas-asadas-receta",
     "que_se_comprobo": "Método de la cama de patatas (se mantiene del número anterior): horno a 180 grados; patata en rodajas finas, cebolla y pimiento verde con vino blanco, zumo de limón y agua, 30 minutos antes de poner el pescado encima."}],
 },
 {
  "dia": "Viernes", "plato": "Merluza a la gallega", "raciones": 2,
  "tiempos": {"preparacion": 5, "coccion": 20, "reposo": 5, "total": 30, "trabajo": 15},
  "ingredientes": [
    I("Merluza en rodajas", 300, "g", P_PESC, "pescado", "merluza"),
    I("Patatas", 300, "g", P_FV, "otro", "patata"),
    I("Guisantes congelados", 60, "g", P_FV, "hortaliza", "guisantes"),
    I("Pimentón dulce", 1, "cdta", P_DESP, "especia", "pimenton"),
    I("Laurel", 1, "hoja", P_DESP, "especia", "laurel"),
    cebolla(0.5), ajo(3), aceite(3), sal()],
  "pasos": [
    "Pon a hervir en una cazuela agua suficiente para cubrir las patatas, con la cebolla en tiras y el laurel. A los 5 minutos de hervir, añade las patatas peladas en trozos y cuécelas 12 minutos.",
    "Añade la merluza y los guisantes y deja 5 minutos a fuego suave. Apaga y deja reposar 5 minutos en la cazuela.",
    "Mientras, en una sartén pequeña, calienta el aceite con los ajos en láminas. Cuando empiecen a tomar color, apaga el fuego, añade el pimentón y remueve. Echa 2 cucharadas del agua de la cazuela.",
    "Sirve la merluza con las patatas y los guisantes bien escurridos y riega con el refrito de ajo y pimentón. Sal: poca.",
  ],
  "como_saber_que_esta": "La carne de la merluza está blanca del todo y se separa en láminas junto a la espina cuando la tocas con el tenedor.",
  "cambio": "Si no tienes merluza fresca, vale la congelada: descongélala la noche antes en la nevera.",
  "por_que_funciona": "El pimentón se echa con el fuego apagado: con el calor del aceite basta, y así no amarga.",
  "por_que_esta_semana": "Segundo pescado de la semana, blanco y suave, todo en una cazuela. Viernes tranquilo: la cena ya está hecha (las lentejas del miércoles).",
  "fuentes": [
    {"url": "https://www.directoalpaladar.com/recetas-de-pescados-y-mariscos/merluza-a-gallega-receta-pescado-que-gusta-a-todo-mundo",
     "que_se_comprobo": "Cebolla y laurel 5 min en el agua; patatas 12-15 min; merluza 5 min y reposo 5 min; ajada de ajo laminado con el pimentón añadido con el fuego apagado y un poco del caldo. Tiempos 5+20+5 = 30 min."},
    {"url": "https://www.consumer.es/alimentacion/merluza-a-la-gallega.html",
     "que_se_comprobo": "Patatas en rodajas con cebolla en tiras; merluza y guisantes añadidos a media cocción; refrito de ajo con pimentón fuera del fuego por encima."}],
 },
 {
  "dia": "Sábado", "plato": "Alubias blancas con verduras", "raciones": 4,
  "rinde": "4 raciones: 2 para hoy y 2 para el congelador",
  "tiempos": {"preparacion": 15, "coccion": 80, "reposo": 0, "total": 95, "trabajo": 20},
  "remojo": "La noche antes (viernes), en agua fría.",
  "ingredientes": [
    I("Alubias blancas secas", 240, "g", P_LEG, "legumbre", "alubias"),
    I("Zanahorias", 1, "ud", P_FV, "hortaliza", "zanahoria"),
    I("Puerros", 1, "ud", P_FV, "hortaliza", "puerro"),
    I("Pimiento verde", 1, "ud", P_FV, "hortaliza", "pimiento verde"),
    I("Pimiento rojo", 1, "ud", P_FV, "hortaliza", "pimiento rojo"),
    I("Calabaza", 150, "g", P_FV, "hortaliza", "calabaza"),
    I("Tomate triturado", 2, "cda", P_CONS, "hortaliza", "tomate"),
    I("Laurel", 1, "hoja", P_DESP, "especia", "laurel"),
    cebolla(1), ajo(2), aceite(3), sal()],
  "pasos": [
    "La noche antes, pon las alubias en remojo en agua fría. Al día siguiente, escúrrelas.",
    "Pica en trozos pequeños media cebolla, medio pimiento verde, medio pimiento rojo, media zanahoria y medio puerro. Deja enteras las otras mitades y corta la calabaza en trozos grandes.",
    "En una olla con el aceite, rehoga 10 minutos la verdura picada con los ajos enteros.",
    "Añade las alubias, las mitades de verdura enteras, la calabaza, el tomate y el laurel. Cubre con agua fría dos dedos por encima y lleva a hervir.",
    "Baja al mínimo y deja que hiervan muy suave, tapadas a medias, 1 hora y 10 minutos. Quita la espuma de los primeros minutos y, si se quedan sin caldo, añade un poco de agua.",
    "Saca las verduras enteras, tritúralas con un cazo de alubias y devuélvelo a la olla: el caldo espesa solo. Sal: poca, al final.",
    "Separa 2 raciones en un táper y congélalas: son una comida hecha para otra semana.",
  ],
  "como_saber_que_esta": "Una alubia se deshace al apretarla contra el paladar y la piel no se nota dura.",
  "cambio": "Si no tienes calabaza, pon otra zanahoria.",
  "por_que_funciona": "Triturar las verduras enteras con unas alubias da un caldo espeso y sabroso sin añadir grasa.",
  "por_que_esta_semana": "El guiso largo va en sábado: mucho rato de fuego y muy poco trabajo. Haces el doble y te quedan dos raciones congeladas.",
  "fuentes": [
    {"url": "https://www.directoalpaladar.com/recetas-de-legumbres-y-verduras/receta-alubias-blancas-verduras-clasico-para-comer-legumbres-sanas",
     "que_se_comprobo": "Remojo la noche antes; mitad de la verdura picada y pochada con los ajos enteros, mitad entera; dos dedos de agua; hervor mínimo; espuma; triturar verduras enteras con un cazo de alubias. Tiempo 10 + 80 min."},
    {"url": "https://www.consumer.es/alimentacion/alubias-blancas-con-verdura.html",
     "que_se_comprobo": "Remojo en agua fría la noche anterior; cocer con cebolla, tomate, calabaza en trozos, laurel, ajo y aceite cubiertas de agua fría; bajar el fuego al romper a hervir."}],
 },
 {
  "dia": "Domingo", "plato": "Arroz con conejo y alcachofas", "raciones": 2,
  "tiempos": {"preparacion": 10, "coccion": 40, "reposo": 5, "total": 55, "trabajo": 30},
  "ingredientes": [
    I("Conejo troceado", 350, "g", P_CARNE, "conejo", "conejo", neto_g_2=250),
    I("Arroz redondo", 160, "g", P_LEG, "cereal", "arroz"),
    I("Alcachofas", 3, "ud", P_FV, "hortaliza", "alcachofas"),
    I("Pimiento verde", 1, "ud", P_FV, "hortaliza", "pimiento"),
    I("Tomate triturado", 3, "cda", P_CONS, "hortaliza", "tomate"),
    I("Pimentón dulce", 0.5, "cdta", P_DESP, "especia", "pimenton"),
    I("Azafrán", 1, "pizca", P_DESP, "especia", "azafran"),
    I("Romero fresco", 1, "ramita", P_FV, "especia", "romero"),
    ajo(2), aceite(2), sal()],
  "pasos": [
    "Echa poca sal al conejo y dóralo bien por todos lados en una paella o cazuela ancha con el aceite y los ajos, unos 10 minutos. Ese tostado del fondo es el sabor del arroz.",
    "Mientras, limpia las alcachofas: quita las hojas duras de fuera hasta que salgan claras, corta la punta y el tallo y pártelas en cuartos.",
    "Añade el pimiento picado y las alcachofas y rehoga 5 minutos. Echa el tomate y deja 3 minutos más.",
    "Añade el pimentón, da una vuelta y echa en seguida 550 ml de agua caliente con el azafrán. Deja hervir 10 minutos para que el caldo coja sabor.",
    "Reparte el arroz por la paella y ya no lo remuevas. Cuece 8 minutos a fuego vivo y 7 minutos a fuego suave.",
    "Pon el romero encima, apaga el fuego, tapa con un paño limpio y deja reposar 5 minutos.",
  ],
  "como_saber_que_esta": "El grano está tierno con un puntito firme en el centro y ya no queda caldo por encima: al apartar el arroz con la cuchara se ve el fondo.",
  "cambio": "Si no tienes conejo, usa la misma cantidad de pollo troceado.",
  "por_que_funciona": "Dorar bien el conejo al principio deja en el fondo un tostado que luego se suelta en el caldo y da sabor al arroz sin caldo de bote.",
  "por_que_esta_semana": "El arroz de los domingos, con conejo, carne magra y barata, y la alcachofa, que en enero está en su mejor momento.",
  "fuentes": [
    {"url": "https://www.directoalpaladar.com/recetas-de-arroces/paella-de-conejo-receta",
     "que_se_comprobo": "Conejo dorado con ajos; pimiento verde y tomate; pimentón y arroz; 8 minutos a fuego vivo + 7 al mínimo; romero por encima, paño y reposo 5-10 min; 300 g de arroz para 4 (75 g por persona)."},
    {"url": "https://www.elespanol.com/cocinillas/recetas/20260610/jose-andres-anos-chef-arroz-facil-sabroso-no-lleva-sofrito-caldo-ponle-ajos-pasta-pimiento/1003744281095_30.html",
     "que_se_comprobo": "Arroz con conejo y alcachofas sin caldo preparado (con agua); dorar mucho el conejo para que deje fondo; limpieza de la alcachofa hasta el corazón tierno; azafrán; no remover el arroz."}],
 },
]

cenas = [
 {"dia": "Lunes", "ya_hecho": True, "plato": "Crema de calabaza y puerro con tortilla francesa",
  "una_linea": "La crema de calabaza que dejaste hecha el domingo (con su puerro, su zanahoria y su cebolla), y una tortilla francesa de un huevo por persona.",
  "aprovecha": "La crema del domingo (da para hoy y para el miércoles).",
  "ingredientes": [
    I("Calabaza", 600, "g", P_FV, "hortaliza", "calabaza"),
    I("Puerros", 1, "ud", P_FV, "hortaliza", "puerro"),
    I("Zanahorias", 1, "ud", P_FV, "hortaliza", "zanahoria"),
    I("Huevos", 2, "ud", P_HUE, "huevo", "tortilla"),
    cebolla(1), aceite(2), sal()]},
 {"dia": "Martes", "plato": "Escarola con naranja, nueces y sardinas",
  "una_linea": "Una escarola pequeña con gajos de naranja, un puñado de nueces y sardinas en aceite escurridas, aliñada con aceite y vinagre, con pan integral.",
  "aprovecha": "",
  "ingredientes": [
    I("Escarola pequeña", 1, "ud", P_FV, "hortaliza", "escarola"),
    I("Naranjas", 2, "ud", P_FV, "fruta", "naranja"),
    I("Nueces peladas", 30, "g", P_FS, "fruto_seco", "nueces"),
    I("Sardinas en aceite (lata pequeña)", 3, "lata", P_CONS, "pescado_azul", "sardinas", neto_g_2=255),
    I("Pan integral", 2, "rebanada", P_PAN, "cereal_integral", "pan"),
    I("Vinagre", 1, "cda", P_DESP, "otro", "vinagre"), aceite(1)]},
 {"dia": "Miércoles", "ya_hecho": True, "plato": "Crema de calabaza y champiñones al ajillo",
  "una_linea": "El resto de la crema de calabaza y unos champiñones al ajillo: con el ajo en láminas, 10 minutos a fuego medio y un último golpe a fuego fuerte.",
  "aprovecha": "La crema del domingo.",
  "reutiliza": "Lunes cena",
  "ingredientes": [
    I("Champiñones", 200, "g", P_FV, "hortaliza", "champiñones"),
    dict(ajo(2), clave="ajo"), aceite(1), sal()]},
 {"dia": "Jueves", "ya_hecho": True, "plato": "Ensalada templada de garbanzos",
  "una_linea": "Garbanzos cocidos del domingo, templados, con zanahoria rallada, cebolleta, unas nueces y un chorrito de vinagre.",
  "aprovecha": "Los garbanzos que cociste el domingo.",
  "ingredientes": [
    I("Garbanzos secos (cocidos el domingo)", 120, "g", P_LEG, "legumbre", "garbanzos"),
    I("Zanahorias", 1, "ud", P_FV, "hortaliza", "zanahoria"),
    I("Cebolletas", 1, "ud", P_FV, "hortaliza", "cebolleta"),
    I("Nueces peladas", 20, "g", P_FS, "fruto_seco", "nueces"),
    I("Vinagre", 1, "cda", P_DESP, "otro", "vinagre"),
    aceite(2)]},
 {"dia": "Viernes", "ya_hecho": True, "plato": "Lentejas del miércoles",
  "una_linea": "Las lentejas del miércoles, recalentadas a fuego suave con un chorrito de agua.",
  "aprovecha": "Las 2 raciones de lentejas que guardaste el miércoles.",
  "reutiliza": "Miércoles", "ingredientes": []},
 {"dia": "Sábado", "plato": "Coliflor rehogada con ajo y pimentón, y huevo cocido",
  "una_linea": "Coliflor cocida 8 minutos y rehogada con ajo y pimentón (fuera del fuego), con un huevo cocido por persona.",
  "aprovecha": "",
  "ingredientes": [
    I("Coliflor pequeña", 1, "ud", P_FV, "hortaliza", "coliflor"),
    I("Huevos", 2, "ud", P_HUE, "huevo", "huevo"),
    I("Pimentón dulce", 0.5, "cdta", P_DESP, "especia", "pimenton"),
    ajo(2), aceite(2), sal()]},
 {"dia": "Domingo", "plato": "Ensalada de col con manzana y nueces, y tortilla francesa",
  "una_linea": "Col cortada muy fina con manzana en dados y unas nueces, aliñada con aceite y vinagre, y una tortilla francesa de un huevo por persona.",
  "aprovecha": "",
  "ingredientes": [
    I("Col (repollo)", 300, "g", P_FV, "hortaliza", "col"),
    I("Manzanas", 1, "ud", P_FV, "fruta", "manzana"),
    I("Nueces peladas", 20, "g", P_FS, "fruto_seco", "nueces"),
    I("Huevos", 2, "ud", P_HUE, "huevo", "tortilla"),
    I("Vinagre", 1, "cda", P_DESP, "otro", "vinagre"),
    aceite(2), sal()]},
]


# fuentes de las cenas (revisión 2): abiertas con curl; las discrepancias, en notas.md
import json as _json
_FC = _json.loads(r'''{"Lunes": [["https://www.consumer.es/alimentacion/crema-de-calabaza-y-puerro.html", "Crema de calabaza y puerro: rehogar puerro y cebolleta, añadir calabaza y zanahoria, cubrir de agua y triturar. Da 40 min de hervor (con patata)."], ["https://www.directoalpaladar.com/recetas-de-sopas-y-cremas/crema-calabaza-receta-casera-facil-siete-trucos-quede-perfecta", "Puerro, cebolla y zanahoria; se puede hacer solo con agua; «unos 20 minutos, bate bien el puré»."], ["https://www.hola.com/cocina/recetas/20260226885793/como-hacer-tortilla-francesa-esponjosa/", "Tortilla francesa: batir los huevos; «con una cucharadita [de aceite] será suficiente»."], ["https://www.directoalpaladar.com/recetas-de-huevos-y-tortillas/como-hacer-tortilla-francesa-perfecta-paso-a-paso-receta-basica-trucos-salga-bien-jugosa", "Huevos ligeramente batidos, cocinada en sartén; vale aceite de oliva virgen extra."]], "Martes": [["https://www.consumer.es/alimentacion/ensalada-de-escarola-y-naranja-con-frutos-secos.html", "Escarola con gajos de naranja y frutos secos (cacahuete y pistacho, no nueces), aceite y vinagre."], ["https://www.consumer.es/alimentacion/ensalada-de-escarola-y-achicoria-con-naranjas-y-vinagreta-de-avellanas.html", "Escarola con naranja, aceite y vinagre de jerez (con avellanas)."], ["https://www.consumer.es/alimentacion/ensalada-de-escarola-con-mejillones-granada-y-nueces.html", "Apoyo: escarola con nueces y una conserva (mejillones), aceite y vinagre de jerez. Ninguna fuente junta escarola + naranja + nueces + sardinas."]], "Miércoles": [["https://www.directoalpaladar.com/recetas-de-legumbres-y-verduras/champinones-al-ajillo-receta", "Ajos laminados dorados muy ligeramente; champiñones a fuego mediano 10 minutos y luego fuego fuerte 5 minutos."], ["https://www.abc.es/recetasderechupete/champinones-al-ajillo-perfectos-para-una-tapa/92581/", "Ajos laminados; rehogar 8-10 minutos, subir el fuego y 2-3 minutos más."]], "Jueves": [["https://www.directoalpaladar.com/recetas-de-legumbres-y-verduras/ensalada-de-garbanzos-agridulce-receta", "Garbanzos cocidos con zanahoria, cebolleta, vinagre y aceite (la zanahoria va en rodajas salteada y lleva pasas)."], ["https://www.consumer.es/alimentacion/ensalada-de-garbanzos-4.html", "Garbanzos con cebolleta picada y vinagreta de aceite y vinagre (se sirve fría)."], ["https://www.directoalpaladar.com/recetas-de-ensaladas/ensaladilla-garbanzos-atun-huevo-receta-facil-rapida-para-disfrutar-buena-compania", "Apoyo para la zanahoria rallada con garbanzos («pelamos la zanahoria y la rallamos»)."]], "Viernes": [["https://www.hola.com/cocina/noticias/20260428898213/cuanto-dura-la-comida-en-la-nevera/", "Legumbres, sopas y cremas cocinadas: tres o cuatro días en la nevera, bien enfriadas y en recipiente cerrado."], ["https://www.consumer.es/seguridad-alimentaria/cuanto-tiempo-seguro-comer-alimento-abierto.html", "«La mayor parte de las comidas cocinadas aguantan unos 3-4 días en el frigorífico»."]], "Sábado": [["https://www.directoalpaladar.com/recetas-vegetarianas/coliflor-rehogada-guarnicion-que-combina-todo", "Coliflor al vapor 8 a 10 minutos; retirar la sartén del fuego y añadir el pimentón para que no se queme."], ["https://realacademiadegastronomia.com/recetas/coliflor-al-ajoarriero/", "Coliflor cocida hasta tierna (sin tiempo); ajo dorado y, fuera del fuego, el pimentón."], ["https://www.hola.com/cocina/tecnicas-de-cocina/20210922196179/tiempos-de-coccion-del-huevo/", "Huevo duro: entre 10 y 12 minutos."], ["https://www.directoalpaladar.com/recetas-de-ensaladas/ensaladilla-garbanzos-atun-huevo-receta-facil-rapida-para-disfrutar-buena-compania", "Huevos: 10-12 minutos desde que arranca a hervir."]], "Domingo": [["https://www.consumer.es/alimentacion/ensalada-de-col-y-manzana.html", "Col picada en tiras finas con manzana en cubitos y vinagreta de aceite y vinagre (sin nueces; lleva yogur)."], ["https://www.directoalpaladar.com/recetas-de-ensaladas/ensalada-crujiente-lombarda-manzana-zanahoria-thermomix-receta-facil-rapida-navidad", "Lombarda con manzana y nueces peladas, aceite de oliva (sin vinagre, con mostaza)."], ["https://www.hola.com/cocina/recetas/20260226885793/como-hacer-tortilla-francesa-esponjosa/", "Tortilla francesa (ver lunes)."]]}''')
for _c in cenas:
    _c["fuentes"] = [{"url": u, "que_se_comprobo": q} for u, q in _FC[_c["dia"]]]

extras = [  # lo que no es de una receta concreta pero sí va en la lista
  {"concepto": "Fruta de postre (comidas y cenas)",
   "ingredientes": [I("Fruta de temporada para postre (naranjas, mandarinas, manzanas, kiwis)", 28, "ud", P_FV, "fruta", "fruta", c4=56)],
   "nota": "Una pieza por persona en cada comida y cena."},
  {"concepto": "Cocer los garbanzos el domingo",
   "ingredientes": [I("Laurel", 1, "hoja", P_DESP, "especia", "laurel")],
   "nota": "Para la olla de garbanzos del domingo."},
]

domingo = [
  {"min": "0", "que": "La noche del sábado: pon 240 g de garbanzos secos (480 g si sois 4) en remojo con agua abundante."},
  {"min": "0–5", "que": "Escurre los garbanzos y ponlos en la olla con agua caliente y una hoja de laurel. Que cuezan suave, tapados a medias, hasta que estén tiernos: cuenta con más de una hora (en olla rápida, mucho menos; mira las instrucciones de tu olla). Mientras, el resto:"},
  {"min": "5–20", "que": "Crema para lunes y miércoles: rehoga 10 minutos 1 cebolla, 1 puerro y 1 zanahoria picados con 2 cucharadas de aceite. Añade 600 g de calabaza en dados, cubre justo de agua y cuece 20 minutos."},
  {"min": "20–35", "que": "Mete al congelador el conejo (para el domingo que viene) y el pescado si lo has comprado hoy: pásalos a la nevera la noche antes de cocinarlos."},
  {"min": "35–45", "que": "Tritura la crema, prueba de sal (poca) y guárdala en dos tápers, uno para el lunes y otro para el miércoles."},
  {"min": "45–55", "que": "Pega en la nevera la hoja de la semana: así se ve de un vistazo qué toca cada día."},
  {"min": "al final", "que": "Cuando los garbanzos estén tiernos, escúrrelos, deja que se enfríen y guárdalos en dos tápers: uno para el lunes y otro para la cena del jueves. En la nevera, hasta 3–4 días."},
]

temporada = {
  # solo lo que DOS calendarios de enero dan como de temporada (ver «fuentes» y notas.md)
  "verduras": ["alcachofa", "coliflor", "escarola", "espinaca", "puerro", "zanahoria", "acelga", "col", "brócoli"],
  "frutas": ["naranja", "mandarina", "kiwi", "manzana", "pomelo"],
  "pescado": ["palometa"],
  "nota": "En enero la huerta da sobre todo hoja verde, coles y raíces: son baratas y aguantan bien en la nevera.",
  "fuentes": [
    {"url": "https://www.bankinter.com/blog/finanzas-personales/frutas-verduras-temporada-enero",
     "que_se_comprobo": "Tabla de enero (fuente: OCU), marcadas como de temporada: acelgas, alcachofa, brócoli, col lombarda y repollo, coliflor, escarola, espinaca, puerro, zanahoria; kiwi, manzana, naranja, pomelo, mandarina. La calabaza y la pera NO salen marcadas."},
    {"url": "https://www.casacochecurro.com/las-38-frutas-y-verduras-de-temporada-para-comer-en-enero.html",
     "que_se_comprobo": "Verduras de enero: acelga, alcachofa, brócoli, calabaza, col lombarda, coliflor, escarola, espinaca, puerro, repollo, zanahoria; frutas: kiwi, mandarina, manzana, naranja, pera, pomelo."},
    {"url": "https://muyinteresante.okdiario.com/naturaleza/58136.html",
     "que_se_comprobo": "Apoyo: en invierno siguen las verduras de hoja (escarola, col, acelga, espinaca), el puerro y la zanahoria."},
    {"url": "https://www.ocu.org/alimentacion/alimentos/informe/disfruta-pescado-azul",
     "que_se_comprobo": "Palometa: pescado azul, temporada de noviembre a abril."},
    {"url": "https://www.directoalpaladar.com/ingredientes-y-alimentos/palometa-japuta-zapatero-castaneta-pescado-azul-rico-proteinas-barato-muy-sabroso-que-como-cocinarlo",
     "que_se_comprobo": "Palometa: en otoño e invierno en su mejor momento; de los más económicos del mercado."}],
}

def suma_lista():
    lista = {}
    def add(ing):
        key = (ing["nombre"], ing["unidad"])
        p = lista.setdefault(ing["pasillo"], {})
        e = p.setdefault(key, {"nombre": ing["nombre"], "unidad": ing["unidad"], "para_2": 0, "para_4": 0,
                                "basico": ing["tipo"] == "basico" or ing["pasillo"] == P_DESP})
        e["para_2"] += ing["cantidad_2"]; e["para_4"] += ing["cantidad_4"]
    for r in comidas: [add(i) for i in r["ingredientes"]]
    for c in cenas: [add(i) for i in c["ingredientes"]]
    for x in extras: [add(i) for i in x["ingredientes"]]
    out = {}
    for pas in ORDEN_PASILLOS:
        if pas in lista:
            out[pas] = sorted(lista[pas].values(), key=lambda e: e["nombre"])
            for e in out[pas]:
                for k in ("para_2", "para_4"):
                    e[k] = round(e[k], 2)
                    if e[k] == int(e[k]): e[k] = int(e[k])
    return out

menu = {
  "titulo": "El menú de la semana",
  "numero": 0,
  "semana": "Semana tipo de enero",
  "lema": "Saludable, barato y fácil. Cocina de siempre.",
  "linea_aesan": "Menús diseñados según las recomendaciones dietéticas de la AESAN (2022)",
  "pie_salud": "Información general para adultos sanos. No sustituye el consejo de tu médico o dietista-nutricionista.",
  "personas_por_defecto": 2,
  "comidas": comidas,
  "cenas": cenas,
  "extras": extras,
  "temporada": temporada,
  "lista_compra": suma_lista(),
  "domingo_en_una_hora": domingo,
  "cocina_una_vez": [
    {"cuando": "Domingo", "que": "Cueces garbanzos", "sirve_para": "Comida del lunes y cena del jueves"},
    {"cuando": "Domingo", "que": "Haces crema de calabaza", "sirve_para": "Cenas del lunes y del miércoles"},
    {"cuando": "Miércoles", "que": "Lentejas para 4", "sirve_para": "Cena del viernes"},
    {"cuando": "Sábado", "que": "Alubias para 4", "sirve_para": "Dos raciones al congelador"},
  ],
}

for r in comidas:  # nombres de campo pedidos en el encargo
    r["ingredientes"] = [dict(i) for i in r["ingredientes"]]

(AQUI / "menu.json").write_text(json.dumps(menu, ensure_ascii=False, indent=1), encoding="utf-8")
print("menu.json escrito:", sum(len(v) for v in menu["lista_compra"].values()), "líneas en la lista")
