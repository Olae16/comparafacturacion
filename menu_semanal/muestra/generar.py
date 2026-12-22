#!/usr/bin/env python3
"""Genera menu.json, index.html y los PDF (completo y nevera). Uso: python3 generar.py"""
import base64, json, pathlib, subprocess, sys
AQUI = pathlib.Path(__file__).parent
FUENTES = AQUI.parent.parent / "recetas" / "plantilla" / "fonts"
subprocess.run([sys.executable, str(AQUI / "construir_menu.py")], check=True)
def b64(f): return base64.b64encode((FUENTES / f).read_bytes()).decode()
css = "".join(f"@font-face{{font-family:'{fam}';font-style:{st};font-weight:{w};font-display:swap;src:url(data:font/{fmt};base64,{b64(f)}) format('{fmt2}')}}\n"
  for fam, st, w, f, fmt, fmt2 in [
    ("Fraunces", "normal", "400 900", "8e435b30aa.ttf", "ttf", "truetype"),
    ("Fraunces", "italic", "500", "ddaaa58483.woff2", "woff2", "woff2"),
    ("Caveat", "normal", "700", "14ecf1bb08.woff2", "woff2", "woff2")])
# Inter (OFL 1.1, licencia en tipografias/OFL_inter.txt): incrustada, sin llamar a Google Fonts
css += "".join(f"@font-face{{font-family:'Inter';font-style:normal;font-weight:{w};font-display:swap;src:url(data:font/woff2;base64,{base64.b64encode((AQUI / 'tipografias' / f'inter-latin-{w}-normal.woff2').read_bytes()).decode()}) format('woff2')}}\n"
  for w in (400, 600, 800))
menu = json.loads((AQUI / "menu.json").read_text(encoding="utf-8"))
# las fuentes NO van dentro de la página: se quedan en menu.json y notas.md
for r in menu["comidas"] + menu["cenas"]: r.pop("fuentes", None)
menu["temporada"].pop("fuentes", None)
html = (AQUI / "plantilla.html").read_text(encoding="utf-8")
html = html.replace("/*FUENTES*/", css).replace("/*MENU*/", json.dumps(menu, ensure_ascii=False).replace("</", "<\\/"))
(AQUI / "index.html").write_text(html, encoding="utf-8")
print("index.html:", len(html) // 1024, "KB")
subprocess.run(["node", str(AQUI / "pdf.cjs")], check=True, cwd=AQUI)
