#!/usr/bin/env python3
"""Control de calidad de menu.json. Sale con código 1 si algo no cuadra.

Uso: python3 comprobar_menu.py [menu.json] [index.html]
Comprueba:
  1. lista de la compra = suma de recetas + cenas + extras (para 2 y para 4), sin líneas sobrantes
  2. cada ingrediente de una receta aparece en sus pasos (y en las cenas, en su línea)
  3. tiempos: preparación + cocción + reposo = total; trabajo <= total
  4. SALUDABLE (AESAN 2022): frecuencias semanales y raciones por persona
  5. BARATO: ningún ingrediente vetado, ningún importe en euros
  6. FÁCIL: lunes a viernes <= 30 min de trabajo y <= 8 ingredientes sin contar aceite, sal, ajo, cebolla
  7. ninguna palabra prohibida (salud, moda, jerga de restaurante) en ningún texto del producto
  8. ningún plato repetido de la cuenta (por plato normalizado)
"""
import json, re, sys, unicodedata, pathlib
from collections import defaultdict

AQUI = pathlib.Path(__file__).parent
MENU = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else AQUI / "menu.json"
HTML = pathlib.Path(sys.argv[2]) if len(sys.argv) > 2 else AQUI / "index.html"
m = json.loads(MENU.read_text(encoding="utf-8"))
fallos, avisos = [], []
def mal(msg): fallos.append(msg)
def ok(msg): print("  ✓", msg)

def norm(s):
    s = unicodedata.normalize("NFD", s.lower())
    s = "".join(c for c in s if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9 ]+", " ", s)

def stem(w):  # plural muy simple
    for suf in ("es", "s"):
        if len(w) > 4 and w.endswith(suf): return w[: -len(suf)]
    return w

DIAS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"]
ENTRE_SEMANA = DIAS[:5]
BASICOS = {"Aceite de oliva", "Sal", "Ajo", "Cebolla"}

# ---------------------------------------------------------------- estructura
print("Estructura")
if [c["dia"] for c in m["comidas"]] != DIAS: mal("las 7 comidas no van de lunes a domingo")
if [c["dia"] for c in m["cenas"]] != DIAS: mal("las 7 cenas no van de lunes a domingo")
for r in m["comidas"]:
    for k in ("plato", "raciones", "ingredientes", "pasos", "por_que_funciona", "fuentes", "por_que_esta_semana",
              "como_saber_que_esta", "cambio", "tiempos"):
        if not r.get(k): mal(f"{r['dia']}: falta «{k}»")
    if len(r.get("fuentes", [])) < 2: mal(f"{r['dia']}: menos de 2 fuentes")
    for i in r["ingredientes"]:
        for k in ("nombre", "cantidad_2", "cantidad_4", "pasillo"):
            if k not in i: mal(f"{r['dia']}: ingrediente sin «{k}»")
for c in m["cenas"]:
    for k in ("plato", "una_linea", "aprovecha"):
        if k not in c: mal(f"cena {c['dia']}: falta «{k}»")
if not m.get("domingo_en_una_hora"): mal("falta «domingo_en_una_hora»")
ok("7 comidas y 7 cenas con todos sus campos")

# ---------------------------------------------------------------- 1. lista de la compra
print("1. Lista de la compra")
suma = defaultdict(lambda: [0.0, 0.0])
pasillo_de = {}
def todos_los_ingredientes():
    for r in m["comidas"]: yield from r["ingredientes"]
    for c in m["cenas"]: yield from c.get("ingredientes", [])
    for x in m.get("extras", []): yield from x["ingredientes"]
for i in todos_los_ingredientes():
    k = (i["nombre"], i["unidad"])
    suma[k][0] += i["cantidad_2"]; suma[k][1] += i["cantidad_4"]
    if pasillo_de.setdefault(k, i["pasillo"]) != i["pasillo"]:
        mal(f"«{i['nombre']}» aparece en dos pasillos distintos")
    if abs(i["cantidad_4"] - 2 * i["cantidad_2"]) > 1e-9 and i["unidad"] != "poca" and i["tipo"] != "fruta":
        avisos.append(f"«{i['nombre']}»: para 4 no es el doble que para 2")
en_lista = {}
for pas, items in m["lista_compra"].items():
    for e in items:
        k = (e["nombre"], e["unidad"])
        if k in en_lista: mal(f"«{e['nombre']}» repetido en la lista")
        en_lista[k] = e
        if pasillo_de.get(k) != pas: mal(f"«{e['nombre']}» está en el pasillo «{pas}» y en las recetas en «{pasillo_de.get(k)}»")
for k, (c2, c4) in suma.items():
    e = en_lista.get(k)
    if not e: mal(f"«{k[0]}» se usa en las recetas y NO está en la lista"); continue
    if abs(e["para_2"] - c2) > 1e-6 or abs(e["para_4"] - c4) > 1e-6:
        mal(f"«{k[0]}»: la lista dice {e['para_2']}/{e['para_4']} {k[1]} y las recetas suman {c2:g}/{c4:g}")
for k in en_lista:
    if k not in suma: mal(f"«{k[0]}» está en la lista pero ninguna receta lo usa")
ok(f"{len(en_lista)} líneas; cada una cuadra con la suma de recetas, cenas y extras (para 2 y para 4)")

# ---------------------------------------------------------------- 2. ingredientes usados en los pasos
print("2. Cada ingrediente se usa")
def aparece(clave, texto):
    t = " ".join(stem(w) for w in norm(texto).split())
    c = " ".join(stem(w) for w in norm(clave).split())
    return re.search(r"\b" + re.escape(c), t) is not None
for r in m["comidas"]:
    texto = " ".join(r["pasos"])
    for i in r["ingredientes"]:
        clave = i.get("clave") or i["nombre"].split()[0]
        if not aparece(clave, texto): mal(f"{r['dia']}: «{i['nombre']}» (clave «{clave}») no sale en ningún paso")
for c in m["cenas"]:
    for i in c.get("ingredientes", []):
        clave = i.get("clave") or i["nombre"].split()[0]
        if i["nombre"] in ("Aceite de oliva", "Sal"): continue
        if not aparece(clave, c["una_linea"] + " " + c["plato"]): mal(f"cena {c['dia']}: «{i['nombre']}» no sale en su línea")
ok("todos los ingredientes aparecen en sus pasos o en su línea")

# ---------------------------------------------------------------- 3. tiempos
print("3. Tiempos")
for r in m["comidas"]:
    t = r["tiempos"]
    if t["preparacion"] + t["coccion"] + t.get("reposo", 0) != t["total"]:
        mal(f"{r['dia']}: {t['preparacion']}+{t['coccion']}+{t.get('reposo',0)} ≠ total {t['total']}")
    if t["trabajo"] > t["total"]: mal(f"{r['dia']}: trabajo mayor que total")
    # los minutos que dicen los pasos no pueden pasarse del total
    mins = sum(int(x) for x in re.findall(r"(\d+) minutos", " ".join(r["pasos"])))
    horas = sum(int(x) for x in re.findall(r"(\d+) hora", " ".join(r["pasos"]))) * 60
    if mins + horas > t["total"] + 20:
        mal(f"{r['dia']}: los pasos suman {mins + horas} min y el total dice {t['total']}")
ok("preparación + cocción + reposo = total en las 7 comidas; los pasos no se pasan del total")

# ---------------------------------------------------------------- 4. SALUDABLE
print("4. Saludable (AESAN 2022)")
def tipos_de(ings): return [i["tipo"] for i in ings]
comida_por_dia = {r["dia"]: r for r in m["comidas"]}
cena_por_dia = {c["dia"]: c for c in m["cenas"]}
def ings_cena(c):
    ings = list(c.get("ingredientes", []))
    ref = c.get("reutiliza")
    if ref:
        if ref in comida_por_dia: ings += comida_por_dia[ref]["ingredientes"]
        elif ref.endswith(" cena"): ings += cena_por_dia[ref.replace(" cena", "")]["ingredientes"]
    return ings
comidas_y_cenas = [(f"comida {r['dia']}", r["ingredientes"]) for r in m["comidas"]] + \
                  [(f"cena {c['dia']}", ings_cena(c)) for c in m["cenas"]]
cuenta = defaultdict(int)
for nom, ings in comidas_y_cenas:
    t = set(tipos_de(ings))
    if "legumbre" in t: cuenta["legumbre"] += 1
    if t & {"pescado", "pescado_azul"}: cuenta["pescado"] += 1
    if "pescado_azul" in t: cuenta["pescado_azul"] += 1
    if t & {"ave", "conejo", "carne_roja"}: cuenta["carne"] += 1
    if "carne_roja" in t: cuenta["carne_roja"] += 1
    if "fruto_seco" in t: cuenta["fruto_seco"] += 1
    if "cereal_integral" in t: cuenta["integral"] += 1
    if "hortaliza" not in t: mal(f"{nom}: sin hortalizas")
    if "procesada" in t: mal(f"{nom}: carne procesada")
huevos_pp = sum(i["cantidad_2"] for i in todos_los_ingredientes() if i["tipo"] == "huevo") / 2
fritos = sum(1 for r in m["comidas"] if r.get("frito")) + sum(1 for c in m["cenas"] if c.get("frito"))
regla = [("legumbre", cuenta["legumbre"] >= 4, "≥ 4"), ("pescado", cuenta["pescado"] >= 3, "≥ 3"),
         ("pescado_azul", cuenta["pescado_azul"] >= 1, "≥ 1"), ("carne", cuenta["carne"] <= 3, "≤ 3"),
         ("fruto_seco", cuenta["fruto_seco"] >= 3, "≥ 3")]
for k, cumple, txt in regla:
    (ok if cumple else mal)(f"{k}: {cuenta[k]} veces ({txt})")
if cuenta["carne_roja"] > cuenta["carne"] - cuenta["carne_roja"]: mal("hay más carne roja que ave/conejo")
(ok if huevos_pp <= 4 else mal)(f"huevos por persona: {huevos_pp:g} (≤ 4)")
(ok if fritos <= 1 else mal)(f"fritos: {fritos} (≤ 1)")
(ok if cuenta["integral"] >= 1 else mal)(f"cereal integral: {cuenta['integral']} veces")
ok("hortalizas en las 14 comidas y cenas") if not any("sin hortalizas" in f for f in fallos) else None
# raciones por persona
RANGOS = {"legumbre": (50, 60), "pescado": (125, 150), "pescado_azul": (125, 150), "ave": (100, 125), "conejo": (100, 125)}
def raciones(nombre, ings, n_rac):
    for i in ings:
        if i["tipo"] in RANGOS:
            gramos = i.get("neto_g_2") or (i["cantidad_2"] if i["unidad"] == "g" else None)
            if gramos is None: mal(f"{nombre}: «{i['nombre']}» sin gramos para comprobar la ración"); continue
            pp = gramos / n_rac
            lo, hi = RANGOS[i["tipo"]]
            (ok if lo <= pp <= hi else mal)(f"{nombre}: {i['nombre']} {pp:g} g por persona ({lo}–{hi})")
for r in m["comidas"]: raciones(f"comida {r['dia']}", r["ingredientes"], r["raciones"])
for c in m["cenas"]: raciones(f"cena {c['dia']}", c.get("ingredientes", []), 2)
# fruta de postre
if not any(i["tipo"] == "fruta" and "postre" in i["nombre"].lower() for x in m.get("extras", []) for i in x["ingredientes"]):
    mal("no hay fruta de postre en la lista")
# aceite de oliva como grasa
GRASAS_NO = ["mantequilla", "margarina", "manteca", "aceite de girasol", "nata"]
for i in todos_los_ingredientes():
    if any(g in i["nombre"].lower() for g in GRASAS_NO): mal(f"grasa que no es aceite de oliva: {i['nombre']}")
# sal: poca
for r in m["comidas"]:
    if "sal: poca" not in norm(" ".join(r["pasos"])).replace("  ", " ") and "sal  poca" not in norm(" ".join(r["pasos"])):
        if not re.search(r"sal\s*:\s*poca|poca sal", " ".join(r["pasos"]).lower()): mal(f"{r['dia']}: no indica «sal: poca»")

# ---------------------------------------------------------------- 5. BARATO
print("5. Barato")
VETADOS = ["gamba", "langostino", "almeja", "mejillon", "cigala", "bogavante", "langosta", "vieira", "pulpo", "centollo",
           "necora", "percebe", "navaja", "berberecho", "calamar", "sepia", "marisco", "solomillo", "entrecot", "chuleton",
           "rape", "rodaballo", "lubina", "dorada", "besugo", "mero", "lenguado", "salmon", "atun rojo", "angula", "cochinillo",
           "cordero", "iberic", "jamon", "foie", "trufa", "pinon", "pistacho", "anacardo", "macadamia", "caviar", "presa", "secreto"]
for i in todos_los_ingredientes():
    n = norm(i["nombre"])
    for v in VETADOS:
        if re.search(r"\b" + v, n): mal(f"ingrediente caro vetado: {i['nombre']}")
ok("ningún ingrediente de la lista de caros")

# ---------------------------------------------------------------- 6. FÁCIL
print("6. Fácil (lunes a viernes)")
for r in m["comidas"]:
    n = len([i for i in r["ingredientes"] if i["nombre"] not in BASICOS])
    if r["dia"] in ENTRE_SEMANA:
        (ok if r["tiempos"]["trabajo"] <= 30 else mal)(f"{r['dia']}: {r['tiempos']['trabajo']} min de trabajo (≤ 30)")
        (ok if n <= 8 else mal)(f"{r['dia']}: {n} ingredientes sin contar básicos (≤ 8)")
    elif n > 8: avisos.append(f"{r['dia']}: {n} ingredientes (fin de semana, se permite)")

# ---------------------------------------------------------------- 7. palabras prohibidas
print("7. Palabras prohibidas")
def textos(o, ruta=""):
    if isinstance(o, dict):
        for k, v in o.items():
            if k in ("fuentes", "url"): continue
            yield from textos(v, ruta + "." + k)
    elif isinstance(o, list):
        for n, v in enumerate(o): yield from textos(v, f"{ruta}[{n}]")
    elif isinstance(o, str): yield ruta, o
todo = list(textos(m))
if HTML.exists():
    h = HTML.read_text(encoding="utf-8")
    h = re.sub(r"(?s)<script.*?</script>|<style.*?</style>|<[^>]+>", " ", h)
    todo.append(("index.html", h))
PIE = norm(m["pie_salud"])
PROHIBIDAS = [r"adelgaz", r"perder peso", r"perdida de peso", r"quema grasa", r"colesterol", r"azucar", r"glucosa",
    r"tension", r"diabet", r"hipertens", r"prevenir", r"previene", r"prevencion", r"\bcura\b", r"\bcurar", r"detox", r"depurativ",
    r"\bnatural", r"medico", r"doctor", r"\bdra?\b", r"cardiolog", r"nutricionista", r"superalimento",
    r"emplatar", r"emplata", r"gourmet", r"\btoque\b", r"\bchef", r"topping", r"brunoise", r"\bnapa", r"sous vide",
    r"healthy", r"batch", r"meal prep", r"\bmix\b", r"\bfit\b", r"low cost", r"premium", r"crunchy", r"foodie", r"tupper",
    r"€", r"\beuros?\b", r"\bcentimos?\b", r"\bprecio",
    r"restaurante", r"reduccion", r"juliana", r"\bconfitar", r"maridaj"]
for ruta, t in todo:
    n = norm(t).replace(PIE, " ") if "€" not in t else t
    n2 = norm(t).replace(PIE, " ")
    for p in PROHIBIDAS:
        objetivo = t if p == r"€" else n2
        if re.search(p, objetivo):
            mal(f"palabra prohibida /{p}/ en {ruta}: «{t[:80]}…»" if len(t) > 80 else f"palabra prohibida /{p}/ en {ruta}: «{t}»")
ok(f"{len(todo)} textos revisados")

# ---------------------------------------------------------------- 8. platos ya usados en la cuenta
print("8. Ningún plato repetido de la cuenta")
YA_USADOS = ["almejas a la marinera", "almendras garrapiñadas", "arroz caldoso de marisco", "bacalao confitado",
  "besugo al horno", "canelones", "carrilleras al vino tinto", "cochinillo asado", "cordero asado",
  "corona de hojaldre salada", "coulant de chocolate", "crema de marisco", "gambas al ajillo", "langostinos cocidos",
  "merluza en salsa verde", "pastel de cabracho", "patatas hasselback", "pato pekin", "pollo cocido en leche",
  "pollo relleno", "presa iberica a la naranja", "alcachofas en flor con jamon", "gambones al horno",
  "tortilla de patatas chips", "tronco de navidad", "vieiras gratinadas", "pulpo a la gallega", "pure de patatas",
  "rape alangostado", "roscon de reyes", "salmon marinado", "salsa del asado", "salsa rosa", "coctel de gambas",
  "solomillo wellington", "sopa de galets", "escudella", "tarta de queso", "trufas de chocolate", "turron de chocolate",
  "turron dubai"]
# más las carpetas recetas/ de la rama (nombre de la receta en receta.json)
raiz = AQUI.parent.parent / "recetas"
if raiz.exists():
    for rj in raiz.glob("*/receta.json"):
        try:
            nm = json.loads(rj.read_text(encoding="utf-8")).get("name", "")
            nm = re.sub(r"^D[ií]a \d+ · ", "", nm)
            YA_USADOS.append(nm)
        except Exception: pass
VACIAS = {"de", "del", "la", "el", "al", "a", "en", "con", "y", "los", "las", "su", "que", "se", "casero", "casera",
          "punto", "expres", "version", "larga", "formato", "largo", "extra", "navidad", "nadal", "sant", "esteve", "inspirado",
          "roscon", "xo", "deshace", "rompe", "no", "tierno", "jugoso", "hermanos", "torres", "feria", "lascas", "restaurante",
          "joel", "robuchon", "arzak", "vina", "dabiz", "munoz"}
def nucleo(s): return {stem(w) for w in norm(s).split() if w not in VACIAS}
usados = [(u, nucleo(u)) for u in YA_USADOS if nucleo(u)]
platos = [r["plato"] for r in m["comidas"]] + [c["plato"] for c in m["cenas"]]
for p in platos:
    np = nucleo(p)
    for u, nu in usados:
        if nu <= np or (len(np) >= 2 and np <= nu):
            mal(f"plato repetido de la cuenta: «{p}» ≈ «{u}»")
ok(f"{len(platos)} platos comparados con {len(usados)} ya usados")

# ---------------------------------------------------------------- resultado
print()
for a in avisos: print("  aviso:", a)
if fallos:
    print(f"\n✗ {len(fallos)} FALLOS:")
    for f in fallos: print("   -", f)
    sys.exit(1)
print("\n✓ TODO EN VERDE")
