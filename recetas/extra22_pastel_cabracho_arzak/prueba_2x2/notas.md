# Extra 22 · Pastel de cabracho de Arzak — prueba 2×2: arranque × duración (reels de prueba)

Cuatro versiones del reel del feed del pastel de cabracho (22 de diciembre, 20:30, **formato largo**) para un test de
reels de prueba. Las ve gente que no sigue la cuenta y pueden salir cualquier día: **sin fechas, sin «Día N», sin
«mañana», sin «Nochebuena» ni «esta noche»**; distintivo «Recetas de Navidad». Dos variables cruzadas:

- **Arranque:** P (el plato terminado en el fotograma 0) o M (una mano vierte la mezcla en el molde; el plato entra a los
  3,2 s). P y M llevan el **mismo rótulo** («Pastel de cabracho / *de Arzak*» · «el cocinero de 3 estrellas Michelin, /
  en tu casa», los del feed, sin tocar) y la **misma frase de voz** (la toma 01 del feed, entera: «El pastel de cabracho
  de Juan Mari Arzak, el cocinero de tres estrellas Michelin, en tu casa. Lo hizo famoso en los años setenta: cremoso,
  frío y cuajado al baño maría.»). Solo cambia el arranque visual (0–3,2 s).
- **Duración:** corta (42,67 s) o larga (108,97 s, la del feed sin las frases con fecha).
- Las dos cortas son idénticas desde la escena 2; las dos largas, también (ver «Control»).
- Atribución y estrellas, exactamente como el feed: las estrellas, del cocinero («el cocinero de 3 estrellas
  Michelin»), nunca del plato; «lo hizo famoso», no «su receta».

Método: copia del de `../../dia21_cochinillo_asado/prueba_2x2/` (construir.py, recorte.py, control.py, miniatura.cjs,
mismas reglas). No se ha tocado nada fuera de esta subcarpeta.

| | Feed | P · corta | P · larga | M · corta | M · larga |
|---|---|---|---|---|---|
| Fichero | `../extra22_pastel_cabracho_arzak.mp4` | `cabracho_P_corta.mp4` | `cabracho_P_larga.mp4` | `cabracho_M_corta.mp4` | `cabracho_M_larga.mp4` |
| Duración | 118,30 s | **42,67 s** | **108,97 s** | **42,67 s** | **108,97 s** |
| Escenas | 13 | 6 | 13 | 6 | 13 |
| Pasos numerados | 8 | 5 | 8 | 5 | 8 |
| Plato terminado visible | 0,00 s | **0,00 s** | **0,00 s** | **3,20 s** | **3,20 s** |
| Voz desde | 0,05 s | 0,00 s | 0,00 s | 0,00 s | 0,00 s |
| Primer corte | — | **0,90 s** | **0,90 s** | **0,90 s** | **0,90 s** |
| Sonoridad / pico real | −14,1 LUFS / −1,7 dBTP | **−14,0 / −1,9** | **−14,1 / −1,6** | **−14,1 / −1,9** | **−14,1 / −1,8** |
| Formato | | 1080×1920, 30 fps, AAC | ídem | ídem | ídem |

## Fotograma 0 y primeros segundos

- **Feed:** el pastel de lado, pequeño, en una fuente con rebanadas, lechuga, tostas y las dos salsas.
- **P · fotograma 0 (plano nuevo):** **el pastel desmoldado en tres cuartos**, grande, con volumen (cara de delante en
  sombra, lomo con luz, costra de pan rallado dorada y tostada), **la punta cortada que enseña el interior rosado y
  cremoso** (hebras de pescado, puntos de tomate, vetas de crema y brillos que laten) y **la rebanada tumbada delante**,
  cara arriba. Fuente blanca de borde azul, lechuga y tostas detrás, mayonesa y salsa rosa delante.
  - 0–0,9 s: plano general, acercamiento ×1,02 → ×1,05.
  - **0,9 s, corte** a un plano cerca (×2,0 → ×2,2) que recorre el corte y baja hasta la rebanada.
- **M · fotograma 0:** **una mano vierte la mezcla rosada** desde un bol inclinado **en el molde de cake** (en tres cuartos,
  sobre la encimera); el chorro tiembla, salpica y hace ondas; el molde se va llenando.
  - **0,9 s, corte** a un plano cerca (×1,65 → ×1,8) del chorro y la mezcla que sube.
  - **3,20 s, corte al plato terminado.**
- **Desde 3,20 s, P y M muestran el mismo plano** (`platoK`, semilla fija): el pastel terminado, la cámara se acerca
  despacio; a los 3,9 s entra un cuchillo por la derecha (siempre por debajo del rótulo), **marca otra rebanada a los
  4,75 s** y se va a los 5,4–6,0 s.
- Planos cerca con máscara que vacía los 48 px de cada lado. Nada pasa por encima del rótulo (en M, la manga de la mano
  queda justo por debajo del subtítulo, a ≈ 700 px; no lo toca).
- **Efectos:** *whoosh* a 0 / 0,9 / 3,2 s y uno suave a 4,7 s (el cuchillo). Sin crujidos: es un plato frío.

Diferencia media de píxeles entre fotogramas (escala 0–255, `control/control.json`):

| | 0→1 s | 1→2 s |
|---|---|---|
| Feed | 6,4 | 1,6 |
| P | 39,2 | 34,6 |
| M | 32,0 | 12,9 |

## Escenas de cada duración

Escenas del feed: 1 gancho · 2 ingredientes · 3 «Primero, el pescado» · 4 cuécelo · 5 desmígalo · 6 horno 225 °C ·
7 8 huevos · 8 nata, tomate y pescado · 9 el molde · 10 baño maría · 11 frío y a la mesa · 12 resumen · 13 cierre.

| Escena del feed | corta | larga |
|---|---|---|
| 1 gancho | **arranque P o M** (voz del feed, entera) | **arranque P o M** (voz del feed, entera) |
| 2 ingredientes | — | entera |
| 3 el pescado | — | entera |
| 4 cuécelo | — (en chip de la 5: «cocido con puerro y zanahoria») | entera |
| 5 desmígalo | trozo: «Escúrrelo, quítale la piel y desmígalo con los dedos.» | entera |
| 6 horno 225 °C | — (en chip de la 10: «horno a 225 °C») | entera |
| 7 8 huevos | — (en chip de la 8: «8 huevos batidos») | entera |
| 8 nata, tomate y pescado | toma entera (como trozo de frases enteras) · chips «8 huevos batidos», «250 ml de nata», «250 ml de tomate» | entera |
| 9 el molde | trozo: «Vierte la mezcla y alisa la superficie.» (mantequilla y pan rallado, en sus chips) | entera |
| 10 baño maría | trozo: «El molde, dentro del agua, más o menos una hora. El agua no pasa de cien grados: cuaja suave y queda cremoso.» · chips «horno a 225 °C», «el agua no pasa de 100 °C», «brocheta limpia = hecho» | entera |
| 11 frío y a la mesa | trozo: «Déjalo enfriar y, luego, al menos dos horas en la nevera.» | ídem (fuera «Desmóldalo en frío, … con la salsa rosa del día veintidós.»: fecha; desmoldar en frío y las salsas siguen en chips e ilustración) |
| 12 resumen | — | trozo: «Aquí lo tienes todo.» (fuera «Guarda el vídeo para la cena de Navidad.»; minDur 8) |
| 13 cierre | — | trozo: «Mándaselo a quien siempre compra el pastel de cabracho hecho.» (fuera «Y mañana, otra receta de Navidad.»); rótulo del feed sin cambios (no tenía fecha) |

- **Corta (0–11,84 arranque · 11,84 desmígalo · 16,77 nata, tomate y pescado · 24,58 el molde · 28,36 baño maría ·
  36,84 frío · 42,67 fin):** pescado desmigado (cocido, en chip), mezcla con 8 huevos, nata y tomate, al molde, baño maría
  1 h a 225 °C, y nevera. «Paso N de 5». Acaba en «Frío, y a la mesa» con el pastel desmoldado y las salsas.
- **Larga:** las 12 escenas del feed tras el arranque. Baja de 118,30 a 108,97 s por los tres recortes de fechas.
- Comprobado en los `receta.json` de las cuatro: ningún «Día N», «mañana», «día veintidós» ni «Nochebuena» en rótulos,
  chips ni voces.

## Voz (ElevenLabs)

- Gloria (`HIboPuuVSCxtUQGPBv0v`), tomas del feed (ya aceleradas ×1,15 con `../retempo.py`), enteras o en trozos de
  frases enteras (`fuente/recorte.py`).
- `construir.py P|M corta|larga … --voz-seca` antes de renderizar: **«se gastarían 0 caracteres»** en las cuatro.
- **Caracteres gastados: 0** (objetivo ≤ 150).

## Control de calidad (`control/`)

- `fotogramas_*.jpg`: 0, 1, 2 s y uno cada 5 s (corta) o 10 s (larga).
- `bordes_*.jpg`, `control.json`: un fotograma cada 0,5 s, banda de 24 px por lado. **Máximo: 0 % en las cuatro** (el
  feed, también 0 %).
- `comparacion_0_5s.jpg`: feed, P y M en 0–5 s.
- **P = M desde la escena 2** (11,84 s): diferencia media de píxeles **0,0** en los 7 instantes medidos, cortas y largas.
- **Masterizado:** copia literal de `dia19_merluza_salsa_verde/master.py`: −14,0 / −14,1 / −14,1 / −14,1 LUFS; pico
  −1,9 / −1,6 / −1,9 / −1,8 dBTP (P corta / P larga / M corta / M larga).

## Miniaturas (fotograma 0 sin texto, 150 px de ancho)

- `miniatura_P.png`: el pastel en tres cuartos con el corte rosado y la rebanada delante, en su fuente. Se lee
  «pastel de pescado» y da hambre.
- `miniatura_M.png`: bol que vierte una mezcla rosa en un molde metálico. No dice qué plato es ni da hambre: **es la más
  floja** (esperable: el plato terminado es la variable).
- Punto flojo de las dos: el tercio de arriba vacío (ahí va el rótulo) y el plato en la mitad de abajo.

## Pie

`pie.txt`, uno para las cuatro (1.451 caracteres, 5 hashtags del feed): las dos primeras líneas del pie del feed sin
tocar (atribución y estrellas del cocinero), ingredientes, 8 pasos (el 8, sin «del día 22»), «Por qué» (dos puntos),
mandar y guardar. Sin la línea de la serie ni fechas.

## Lo que falta / pendiente

- Nada de lo pedido queda sin hacer: cuatro vídeos, pie, miniaturas, control y notas, terminados antes de las 06:45.
- Mejorable otra noche (no hecho): subir un poco el plato en el fotograma 0 (tercio de arriba vacío en las miniaturas).

## Cómo se reconstruye

```bash
cd recetas/extra22_pastel_cabracho_arzak/prueba_2x2/fuente
python3 construir.py P corta /ruta/P_corta --voz-seca      # caracteres que se gastarían (0)
python3 construir.py P corta /ruta/P_corta --boceto 0,1,2  # fotogramas sueltos
python3 construir.py P corta /ruta/P_corta                 # render + master -> ../cabracho_P_corta.mp4 (P|M × corta|larga)
node miniatura.cjs /ruta/P_corta/build/data.json ../miniatura_P.png
python3 control.py ../control 11.84
```
