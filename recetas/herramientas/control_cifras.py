#!/usr/bin/env python3
"""Control de cifras: lo que se oye, lo que se ve y lo que dice el pie tienen que coincidir.

  python3 recetas/herramientas/control_cifras.py recetas/<carpeta> [...]

Por cada escena de receta.json saca los números de la pantalla (título, píldoras, tarjetas) y los de la voz
(con cifra o con letra), con su unidad, y los compara entre sí y con el pie de publicacion.md.

FALLA (sale con código 1):
  · pantalla y voz dan cifras distintas de la misma unidad en la misma escena
  · la misma cantidad va en unidades distintas («30 min» en pantalla y «media hora» en la voz)
  · se mezcla una proporción («3 a 1») con cantidades en la misma escena
  · una cifra con unidad de la pantalla o de la voz no aparece en el pie
AVISA: cifras sin unidad que solo están en un sitio, y números escritos en custom.js (dibujos), para mirarlos a ojo.
Los subtítulos salen de la voz, así que se comprueban con ella.
"""
import html
import json
import pathlib
import re
import sys

BASE = {"cero": 0, "un": 1, "uno": 1, "una": 1, "dos": 2, "tres": 3, "cuatro": 4, "cinco": 5, "seis": 6, "siete": 7,
        "ocho": 8, "nueve": 9, "diez": 10, "once": 11, "doce": 12, "trece": 13, "catorce": 14, "quince": 15,
        "dieciséis": 16, "diecisiete": 17, "dieciocho": 18, "diecinueve": 19, "veinte": 20, "veintiuno": 21,
        "veintiún": 21, "veintidós": 22, "veintitrés": 23, "veinticuatro": 24, "veinticinco": 25, "veintiséis": 26,
        "veintisiete": 27, "veintiocho": 28, "veintinueve": 29, "treinta": 30, "cuarenta": 40, "cincuenta": 50,
        "sesenta": 60, "setenta": 70, "ochenta": 80, "noventa": 90, "cien": 100, "ciento": 100, "doscientos": 200,
        "doscientas": 200, "trescientos": 300, "trescientas": 300, "cuatrocientos": 400, "cuatrocientas": 400,
        "quinientos": 500, "quinientas": 500, "seiscientos": 600, "setecientos": 700, "ochocientos": 800,
        "novecientos": 900, "mil": 1000, "medio": 0.5, "media": 0.5}
FRAC = {"½": 0.5, "¼": 0.25, "¾": 0.75, "⅓": 1 / 3, "⅔": 2 / 3}
UNIDAD = [("cucharadita", r"cucharaditas?|cdtas?"), ("cucharada", r"cucharadas?|cdas?"), ("kg", r"kg|kilos?"),
          ("g", r"g|gr|gramos?"), ("ml", r"ml|mililitros?"), ("cl", r"cl|centilitros?"), ("l", r"l|litros?"),
          ("min", r"min|minutos?"), ("h", r"h|horas?"), ("s", r"s|segundos?"), ("cm", r"cm|centímetros?"),
          ("mm", r"mm|milímetros?"), ("°C", r"°c|ºc|°|º|grados?"), ("persona", r"personas?|raciones?")]
A_BASE = {"kg": ("masa", 1000), "g": ("masa", 1), "l": ("vol", 1000), "cl": ("vol", 10), "ml": ("vol", 1),
          "h": ("tiempo", 3600), "min": ("tiempo", 60), "s": ("tiempo", 1), "cm": ("largo", 10), "mm": ("largo", 1)}
NUM = "|".join(sorted(BASE, key=len, reverse=True))


def limpio(t):
    t = html.unescape(re.sub(r"<br\s*/?>", " ", str(t)))
    t = re.sub(r"<[^>]+>", "", t).replace("*", "").replace("\xa0", " ").lower()
    return re.sub(r"\bpaso \d+ de \d+\b", " ", t)


def a_cifras(t):
    """«setecientos cincuenta» → 750; «dos y media» y «dos litros y medio» se dejan como dos cifras."""
    t = re.sub(r"(\d)\.(\d{3})\b", r"\1\2", t)
    t = re.sub(r"(\d),(\d)", r"\1.\2", t)
    t = re.sub(r"(\d+)\s*([½¼¾⅓⅔])", lambda m: str(int(m[1]) + FRAC[m[2]]), t)
    t = re.sub(r"[½¼¾⅓⅔]", lambda m: f"{FRAC[m[0]]:g}", t)

    def junta(m):
        total, mil = 0, 0
        for p in re.findall(NUM, m[0]):
            if p == "mil":
                mil, total = max(total, 1) * 1000, 0
            else:
                total += BASE[p]
        return f"{mil + total:g}"
    cent = r"(?:cien(?:to)?|\w+cient[oa]s|quinient[oa]s|mil)"
    dec = r"(?:treinta|cuarenta|cincuenta|sesenta|setenta|ochenta|noventa)"
    t = re.sub(rf"\b(?:(?:{NUM}) )?{cent}(?: (?:{NUM}))*(?: y (?:un[oa]?|dos|tres|cuatro|cinco|seis|siete|ocho|nueve))?\b", junta, t)
    t = re.sub(rf"\b{dec} y (?:un[oa]?|dos|tres|cuatro|cinco|seis|siete|ocho|nueve)\b", junta, t)
    t = re.sub(r"\bun par de\b", "2", t)
    # «un/una/uno» sueltos suelen ser artículo: solo cuentan si llevan una unidad de medida detrás
    med = "|".join(p for _, p in UNIDAD)
    t = re.sub(rf"\b(?:un|una|uno)\b(?= (?:{med})\b)", "1", t)
    return re.sub(rf"\b(?!un\b|una\b|uno\b)(?:{NUM})\b", lambda m: f"{BASE[m[0]]:g}", t)


def cifras(texto):
    """[(valor, unidad o '')] y si hay una proporción del tipo «3 a 1» o «3 por 1»."""
    t = a_cifras(limpio(texto))
    prop = bool(re.search(r"\b\d+ (?:a|por(?: cada)?) (?:1|una?|uno)\b(?! \w*(?:min|hor|kg|cm|g\b))", t)
                or re.search(r"proporci[oó]n", t))
    n = r"\d+(?:\.\d+)?"
    med = "|".join(f"(?P<u{i}>{p})" for i, (_, p) in enumerate(UNIDAD))
    out = []
    for m in re.finditer(rf"(?P<a>{n})(?:\s*(?:-|–|a|o|y|/|→)\s*(?P<b>{n}))?\s*(?:(?:{med})(?![a-záéíóúñ]))?", t):
        u = next((UNIDAD[i][0] for i in range(len(UNIDAD)) if m[f"u{i}"]), "")
        out += [(float(x), u) for x in (m["a"], m["b"]) if x]
    return out, prop


def base(v, u):
    if u in A_BASE:
        mag, f = A_BASE[u]
        return mag, round(v * f, 3)
    return u, round(v, 3)


def pinta(cs):
    return ", ".join(f"{v:g} {u}".strip() for v, u in cs) or "—"


def textos(s):
    salida = []
    for k, v in s.items():
        if k in ("vo", "vo_tts", "illus", "sfx", "type", "voz") or isinstance(v, (int, float, bool)):
            continue
        pila = [v]
        while pila:
            x = pila.pop()
            if isinstance(x, str):
                salida.append(x)
            elif isinstance(x, (list, tuple)):
                pila += x
            elif isinstance(x, dict):
                pila += x.values()
    return [x for x in salida if not x.startswith("#")]


def revisa(carpeta):
    c = pathlib.Path(carpeta)
    r = json.loads((c / "receta.json").read_text(encoding="utf-8"))
    pie, _ = cifras((c / "publicacion.md").read_text(encoding="utf-8"))
    en_pie = {base(*x) for x in pie}
    sueltas_pie = {v for v, _ in pie}
    fallos, avisos = [], []
    print(f"== {c.name}")
    for i, s in enumerate(r["scenes"], 1):
        ps, prop_p = [], False
        for t in textos(s):
            x, p = cifras(t)
            ps += x
            prop_p |= p
        vs, prop_v = cifras(s.get("vo", ""))
        if ps or vs:
            print(f"  {i}. pantalla: {pinta(ps)} | voz: {pinta(vs)}")
        if (prop_p or prop_v) and len(ps) + len(vs) > 2:
            fallos.append(f"escena {i}: mezcla una proporción con cantidades")
        bp, bv = {base(*x): x for x in ps}, {base(*x): x for x in vs}
        for k in bp.keys() & bv.keys():
            if k[0] and bp[k][1] != bv[k][1]:
                fallos.append(f"escena {i}: la misma cantidad en unidades distintas ({pinta([bp[k]])} / {pinta([bv[k]])})")
        for mag in {k[0] for k in bp} & {k[0] for k in bv}:
            a, b = {k for k in bp if k[0] == mag}, {k for k in bv if k[0] == mag}
            # en una tarjeta de ingredientes la voz puede nombrar solo algunos; pero nunca una cifra que no esté en pantalla
            mal = (b - a) if s.get("type") == "ingredients" else (a ^ b)
            if mal and mag:
                fallos.append(f"escena {i}: pantalla {pinta(bp[k] for k in a)} y voz {pinta(bv[k] for k in b)}")
            elif mal:
                avisos.append(f"escena {i}: sin unidad, pantalla {pinta(bp[k] for k in a)} y voz {pinta(bv[k] for k in b)}")
        for k, x in {**bp, **bv}.items():
            if k in en_pie:
                continue
            (fallos if k[0] else avisos).append(f"escena {i}: «{pinta([x])}» no está en el pie") if k[0] or x[0] not in sueltas_pie else None
    js = c / "custom.js"
    if js.is_file():
        d = sorted(set(re.findall(r"[>'\"`](\d+(?:[.,]\d+)?\s?(?:g|kg|ml|l|min|h|cm|°C|º|°))[<'\"`]", js.read_text(encoding="utf-8"))))
        if d:
            avisos.append("números en los dibujos (custom.js), míralos: " + ", ".join(d))
    for a in avisos:
        print("  aviso ·", a)
    for f in fallos:
        print("  FALLA ·", f)
    print("  →", "NO CUMPLE" if fallos else "cumple")
    return not fallos


if __name__ == "__main__":
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    sys.exit(0 if all([revisa(x) for x in sys.argv[1:]]) else 1)
