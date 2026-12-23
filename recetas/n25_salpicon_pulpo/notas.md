# Salpicón de pulpo · n25, reel del feed (formato corto, «clásico»)

variación: ninguna (clásico) · petición: ninguna

Reel del feed para el 25-12 a las 13:30, si el dueño lo aprueba. Tipo CLÁSICO (control): sin variación de formato y sin
petición de seguir, compartir, guardar ni comentar, ni en la voz ni en pantalla ni en el pie. Cierre de siempre sin la
petición: «Fresco… y a la mesa» + píldora «Cantidades en la descripción». Distintivo pequeño «Recetas de Navidad», sin
número. Sin «Día N», sin «mañana», sin la línea «de 24 recetas», sin fechas. Sin nombres de chefs ni de restaurantes.
Modelos seguidos: extra20 (puré), libre_gambones_horno y extra23 (estructura corta, voz, `timing`, máster).

## Resultado
- `n25_salpicon_pulpo.mp4` (tras el retoque): **40,93 s**, 1080×1920, 30 fps, H.264 + AAC 192k.
- **104 palabras** de voz (107 antes del retoque), 8 escenas. Voz desde **0,0 s**.
- Audio (`master.py` del día 19, copiado; solo cambia el nombre del archivo): **−14,1 LUFS** integrados, **pico real −1,9 dBTP**
  (la mezcla de `build.py` daba −14,5 LUFS y −1,4 dBTP).
- Música: `plantilla/music.py` (marimba, 106 bpm, `transpose` +2, cascabeles 0,2, pad 0,5), **volumen 0,22**. No se usa la
  bossa de los largos.
- **`python3 recetas/herramientas/medir_voz.py n25_salpicon_pulpo.mp4`** (salida literal):
  `n25_salpicon_pulpo.mp4 {"margen_db": 15.4, "graves_db": -8.7, "cumple": true}` → **cumple** a la primera
  (margen 15,4 dB ≥ 14; graves −8,7 dB ≤ −8). No hizo falta `remezclar.py`.

## Arranque y fotograma 0
- **Fotograma 0** (`miniatura.png`, sin texto): cuenco blanco de porcelana con filete azul, en tres cuartos, con un montón alto
  de salpicón: rodajas de pulpo con la piel granate, la capa rosada y la **carne blanca a la vista** (varias con ventosas en
  el canto), puntas de tentáculo enroscadas, dados de pimiento rojo y verde y de cebolleta, aros de cebolleta, perejil,
  brillos de aceite y la vinagreta dorada en el fondo. A la derecha, una cuchara llena (pulpo, pimiento, cebolleta) que
  sube; a la izquierda, una aceitera de cristal vertiendo un chorro de vinagreta sobre el montón. Fondo azul marino para que
  el blanco, el rojo, el verde y el granate salten. El plato ocupa unos 4/5 del ancho.
  A 150 px (`control/miniatura_150px.png`) se lee «cuenco de ensalada de pulpo con pimientos».
- Movimiento desde el fotograma 0: el chorro de vinagreta ya cae y salpica, la cuchara sube de 985 a 760 px hacia la cámara
  (más rápido al principio), gotea vinagreta, a 1,2 s se le cae un dado de pimiento, brillos y acercamiento continuo.
- **Primer cambio claro a 2,6 s**: corte duro a un primer plano de la cucharada (×1,55 → ×1,68), recortado en un marco
  entre el título y la píldora (nada pasa por encima del texto). Primer cambio de escena a 3,86 s (la frase del gancho
  dura 3,7 s; por eso el corte interno a 2,6 s, sin gastar más voz).
- Fotogramas 0, 1 y 2: diferencia media de luminancia 11,0 (0→1), 16,1 (1→2), 21,5 (0→2): claramente distintos
  (`control/arranque_0_1_2s.jpg`, `control/tira_0-5s.jpg`).

## Escenas (8) y voz
| # | Escena | Pantalla | Voz |
|---|---|---|---|
| 1 | gancho | Fresco y sin fuego · píldora «salpicón de pulpo» | Salpicón de pulpo: fresco y sin encender el fuego. |
| 2 | El error | Mucho vinagre… y tapa el pulpo | El error: pasarse de vinagre. Tapa el sabor del pulpo. |
| 3 | Paso 1 | Pulpo ya cocido · «750 g para 4» | Compra el pulpo ya cocido, de pescadería o envasado. Unos setecientos cincuenta gramos para cuatro. |
| 4 | Paso 2 | Todo del mismo tamaño · «½ rojo · ½ verde · 1 cebolleta» | Córtalo en rodajas finas. Pica medio pimiento rojo, medio verde y una cebolleta, todo del mismo tamaño. |
| 5 | El porqué | Se aliña por igual | Así la vinagreta se reparte por igual y cada bocado lleva de todo. |
| 6 | Paso 3 | 6 cucharadas de aceite y 2 de vinagre · «aceite de oliva · vinagre de vino» | La vinagreta: seis cucharadas de aceite de oliva y dos de vinagre de vino. |
| 7 | Paso 4 | Media hora en la nevera · «sal y perejil picado» | Sal, y aliña con tiempo: media hora en la nevera, para que la vinagreta lo empape. |
| 8 | cierre | Fresco… y a la mesa · «Cantidades en la descripción» | Fresco y a la mesa. Las cantidades, en la descripción. |

Dibujos (todos propios, SVG en `custom.js`; no se reutiliza el pulpo de `extra13_pulpo_gallega` ni ningún plato de otra
carpeta): rodaja de pulpo con volumen (canto con piel y ventosas, cara con piel, capa gelatinosa y carne blanca, brillo),
punta de tentáculo enroscada, dados con cara y canto, cuenco blanco en tres cuartos, cuchara, aceitera/vinagrera de cristal,
paquete al vacío sobre báscula con pantalla 0 → 750 g, tabla con cuchillo que corta la pata en rodajas y tres montones de
dados iguales, dos cucharadas comparadas (trozos desiguales ✕ / todo igual ✓), vaso medidor que sube 3 partes de aceite y
1 de vinagre y un tenedor que lo bate, nevera con el cuenco tapado y reloj 0 → 30 min. Cifras en Inter 800 (títulos,
chips, báscula, «3» y «1» del vaso, reloj), legibles a 300 px (`control/hoja_300px.jpg`). Nada animado pasa por encima de
un texto.
- Bordes: 85 fotogramas (uno cada 0,5 s), máximo de luminancia en los 40 px exteriores = **38/255**, ningún píxel claro
  (`control/bordes.txt`, `control/bordes_cada_0.5s.jpg`). En el primer pase el mango de la cuchara del gancho llegaba a
  x≈1044: acorté el mango antes del render final.

## Voz (ElevenLabs)
- Laura López (`yiWEefwu5z3DQCM79clN`), `eleven_multilingual_v2`, `stability` 0.45, `style` 0.3, `speed` 1.1 (la de los
  cortos recientes: extra23 y gambones). Cabecera `xi-api-key: proxy-injected`.
- `build.py --voz-seca` antes de gastar: 8 tomas, **594 caracteres**. Generadas en una sola pasada: **594 caracteres**
  (límite del encargo: 1.000). Ninguna regeneración; los cambios posteriores fueron solo de imagen.
- Coste aproximado: 594 créditos del plan de ElevenLabs (unos 0,15–0,18 € al precio por carácter de Starter/Creator).
  Ningún otro servicio de pago (ni Higgsfield ni Canva). Música y efectos sintetizados en local.
- Tiempo: unos 20 minutos de reloj del contenedor (02:08–02:28, hora de Madrid) entre lectura, fuentes, guion, dibujos,
  tres renders (≈1 min cada uno) y control.

## Fuentes (abiertas con `curl -sSL -A "Mozilla/5.0"` y leídas)
1. Directo al Paladar, «Salpicón de pulpo: receta de lujo para salirse de lo tradicional»:
   https://www.directoalpaladar.com/recetas-de-pescados-y-mariscos/salpicon-de-pulpo-receta
   — 4 personas: 1 pulpo, 1 cebolleta, ½ pimiento verde, ½ rojo, 1 diente de ajo, perejil, ½ cucharadita de pimentón de la
   Vera, **6 cucharadas de AOVE, 2 de vinagre de vino**, sal. «Una pieza envasada y ya cocinada si no disponéis de tiempo».
   Pulpo a tijera, verduras «en trozos menudos», **reposo en el frigorífico media hora antes de servir**.
2. Recetas de Rechupete (ahora en abc.es), «Salpicón de pulpo. El entrante ideal paso a paso»:
   https://www.abc.es/recetasderechupete/salpicon-de-pulpo-el-entrante-ideal-paso-a-paso/110580/
   — 4 personas: **1 pulpo (o 750 g de pulpo cocido)**, 1 cebolleta, ½ pimiento verde, ½ rojo, 1 ajo, ½ cucharadita de
   pimentón, **6 cucharadas de AOVE, 2 de vinagre de vino**, perejil, sal. «Comprando el pulpo ya cocido esta receta no
   podría ser más fácil». Rodajas finas con tijera; «lo picamos todo en trozos pequeños»; **media hora en el frigorífico**;
   vinagre de manzana para suavizar; si se guarda días, «guardar la vinagreta por separado». Firma: el autor del blog (no es
   un chef ni un restaurante; no se nombra).
3. ¡Hola!, «Cómo hacer en casa un salpicón de langostinos…» (guía general del salpicón):
   https://www.hola.com/cocina/recetas/20221220223228/salpicon-langostinos-fresco-ligero-crujiente/
   — verduras «del mismo tamaño» (brunoise 3–5 mm); vinagreta clásica **4 partes de aceite por 1 de vinagre**; «el aliño
   debe acompañar y no tapar, y el vinagre es mejor que sea suave para no dominar el plato».
4. OkDiario, «Salpicón de pulpo: receta fresca con langostinos y mejillones»:
   https://okdiario.com/recetas/salpicon-marisco-pulpo-518
   — vinagreta «cercana a **tres partes de aceite por una de vinagre**»; «el **error más habitual** consiste en excederse con
   el vinagre… el pulpo pierde protagonismo»; reposo en frío 1–2 h: «los sabores se mezclan… la vinagreta se reparte mejor y
   el marisco absorbe parte de los aromas»; aguanta 1–2 días, mejor en 24 h. Congelar el pulpo fresco antes de cocerlo.
5. Cronista (versión canaria): https://www.cronista.com/espana/viajes-recetas/salpicon-de-pulpo-esta-es-la-receta-de-la-mejor-ensalada-de-mar-para-preparar-este-verano
   — pulpo «congelado y cocido» o «listo para comer»; trozos de «tamaño similar entre sí **para que la salsa se impregne de
   manera uniforme**».
6. Consumer (Eroski), «Pulpo a la vinagreta»: https://www.consumer.es/alimentacion/pulpo-a-la-vinagreta.html
   — 1 kg de pulpo, 1 cebolleta, 1 pimiento rojo, 1 verde, **20 ml de vinagre y 60 ml de aceite (3 a 1)**, 4 g de sal.

## Cómo quedan los datos
- **Pulpo ya cocido / envasado**: DAP, Rechupete, Cronista. **750 g para 4**: Rechupete (750 g cocido); DAP y Rechupete dan
  «1 pulpo» para 4 (un pulpo de ~1,5 kg en crudo merma hasta la mitad, pero eso no lo dicen las fuentes: no va).
- **½ pimiento rojo, ½ verde, 1 cebolleta**: DAP y Rechupete (iguales). 1 ajo, perejil, pimentón opcional: DAP y Rechupete.
- **3 a 1, 6 + 2 cucharadas, vinagre de vino**: DAP y Rechupete (6 y 2), Consumer (60 y 20 ml), OkDiario (3:1). ¡Hola! da 4:1.
- **El error (pasarse de vinagre tapa el pulpo)**: OkDiario («error más habitual») y ¡Hola! («acompañar y no tapar»).
- **Mismo tamaño → la vinagreta se reparte por igual**: Cronista (para que la salsa se impregne de manera uniforme) y ¡Hola!
  (todos del mismo tamaño); OkDiario (la vinagreta se reparte mejor, en el reposo).
- **Media hora en la nevera**: DAP y Rechupete (30 min); OkDiario, 1–2 h. El vídeo dice «media hora».
- **«Para que la vinagreta lo empape»**: OkDiario («el marisco absorbe parte de los aromas») y Cronista («se impregne»).
- **Vinagre de manzana para suavizar**: Rechupete y OkDiario. **Vinagreta aparte si se prepara antes**: Rechupete.
- **Congelar el pulpo fresco antes de cocerlo**: DAP (24 h), Rechupete (al menos 24 h), OkDiario.

## Qué no pude confirmar (y cómo quedó)
- **«Listo en 15 minutos»** (título propuesto): ninguna fuente lo da (DAP: 20 min de elaboración; y hay 30 min de nevera).
  Por eso el título cambia a «fresco y sin encender el fuego», que sí se cumple con pulpo cocido.
- **«La cebolleta pierde fuerza en el reposo»**: solo OkDiario; fuera del vídeo y del pie.
- **Cuánto aguanta en la nevera** (1–2 días): solo OkDiario; en el pie solo va lo de guardar la vinagreta aparte (Rechupete).
- **Tiempo de cocción del pulpo fresco**: las fuentes no coinciden (DAP 30 + 20 min de reposo; Rechupete 18–20 + 10–15;
  OkDiario 30–40 min por kilo). El pie solo dice «cuécelo hasta que esté tierno».
- **Tamaño exacto del dado** (3–5 mm): solo ¡Hola!; fuera.
- Hogarmanía y RTVE: no salieron en la búsqueda para este plato; la URL probada de Hogarmanía daba 404.
- **Chefs**: no encontré ninguna receta publicada de salpicón de pulpo atribuida a un chef. La guía de ¡Hola! cita a dos
  cocineros a propósito del salpicón de langostinos (otro plato) y a un ganador de MasterChef con otra vinagreta; no se usan
  ni se nombran. Nada para decidir.

## Archivos
`n25_salpicon_pulpo.mp4`, `receta.json`, `custom.css` (tema `SP`, «lonja de noche»), `custom.js`, `master.py` (copia del
día 19), `voz/` (8 tomas + json), `miniatura.png` (fotograma 0 sin texto), `publicacion.md` (pie de 1424 caracteres,
5 hashtags, sin fechas ni peticiones), `comentario.txt`, `titulo_youtube.txt`, `control/` (fotogramas 0, 1, 2 y cada 5 s,
`arranque_0_1_2s.jpg`, `tira_0-5s.jpg`, miniatura a 150 y 300 px, hoja a 300 px, bordes cada 0,5 s).
No se ha tocado nada fuera de `recetas/n25_salpicon_pulpo/`.

## Pendiente
- Nada del encargo. Detalle menor: el paquete de pulpo de la escena 3 es el dibujo más flojo (se entiende como «pulpo
  envasado», pero la pata enroscada dentro queda pequeña).

## Retoque (23-12, por decisión del dueño)
Motivo: en la escena de la vinagreta la voz decía «seis cucharadas… y dos de vinagre» y la pantalla «3 de aceite por 1 de
vinagre». Norma nueva: en cada escena, rótulo, píldoras, subtítulos y voz dicen las mismas cifras y en la misma unidad,
sin mezclar proporciones con cantidades.
- **Escena 6**: rótulo «**6** cucharadas de aceite / *y **2** de vinagre*» (cifras en Inter 800); píldora solo «aceite de oliva ·
  vinagre de vino»; voz regenerada **solo esa toma**: «La vinagreta: seis cucharadas de aceite de oliva y dos de vinagre de
  vino.» (misma voz y mismos ajustes); los subtítulos salen de esa toma. El vaso medidor tiene ahora una raya por cucharada:
  el aceite sube 6 rayas con la cifra «6» y el vinagre 2 con la cifra «2» (antes «3» y «1»).
- **Escena 7** (se vio al repasar): el rótulo decía «30 min» y la voz «media hora». Sin tocar la voz: el rótulo pasa a
  «Media hora en la nevera» y el reloj ya no lleva cifra de minutos (solo la aguja y el sector que se llena).
- **Pie**: el paso 3 dice «6 cucharadas de aceite y 2 de vinagre» (sin «tres a uno»); ingredientes: 6 cucharadas de AOVE y
  2 de vinagre de vino. Ningún «3 a 1» en el pie ni en el vídeo.
- ElevenLabs: `--voz-seca` antes = 1 toma, **74 caracteres**; gastados **74**. Total del reel: 594 + 74 = 668.
- Resultado: **40,93 s** (la frase nueva es más corta), **104 palabras**; **−14,1 LUFS**, **pico real −1,9 dBTP**;
  `medir_voz.py`: `n25_salpicon_pulpo.mp4 {"margen_db": 14.9, "graves_db": -8.2, "cumple": true}` → **cumple**, sin remezclar.
  Bordes: 82 fotogramas, máximo 37/255, ningún píxel claro. Fotograma 0 y arranque sin cambios (diferencias 11,0 / 16,1 / 21,5).
  `control/` rehecho entero (más `vinagreta_28.5s.png`).

### Cifras por escena (pantalla frente a voz)
| # | Pantalla | Voz |
|---|---|---|
| 1 gancho | — | — |
| 2 El error | — | — |
| 3 Paso 1 | píldora «750 g para 4»; báscula 0 → «750 g» | «setecientos cincuenta gramos para cuatro» |
| 4 Paso 2 | píldora «½ rojo · ½ verde · 1 cebolleta» | «medio pimiento rojo, medio verde y una cebolleta» |
| 5 El porqué | — | — |
| 6 Paso 3 | «6 cucharadas de aceite y 2 de vinagre»; vaso «6» y «2» | «seis cucharadas de aceite… y dos de vinagre de vino» |
| 7 Paso 4 | «Media hora en la nevera» (reloj sin cifra) | «media hora en la nevera» |
| 8 cierre | — | — |
(«Paso N de 4» es la numeración de pasos, no una cantidad.)
