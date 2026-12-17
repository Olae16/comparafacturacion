# Día 24 · Canelones de Sant Esteve (versión Jubany) — prueba 2×2: arranque × duración (reels de prueba)

Cuatro versiones del reel del feed de los canelones (24 de diciembre, 20:30, **formato largo**; el del feed es la versión
con la bechamel de Nandu Jubany, `../dia24_canelones_sant_esteve_jubany.mp4`, trabajo en `../jubany/`) para un test de
reels de prueba. Las ve gente que no sigue la cuenta y pueden salir cualquier día: **sin fechas, sin «Día N», sin
«mañana», sin «Nochebuena» ni «esta noche»**; distintivo «Recetas de Navidad». «Sant Esteve», como nombre del plato, se
queda. Dos variables cruzadas:

- **Arranque:** P (el plato terminado en el fotograma 0) o M (dos manos enrollan un canelón; el plato entra a los 3,2 s).
  P y M llevan el **mismo rótulo** («Canelones / de *Sant Esteve*» · «con la bechamel / de Nandu Jubany» · «Can Jubany,
  Calldetenes (**1** estrella Michelin)», los del feed, sin tocar) y la **misma frase de voz** (la del feed sin «la carne de la sopa del día uno», en una toma nueva). Solo cambia el arranque
  visual (0–3,2 s).
- **Duración:** corta (42,8 s) o larga (109,47 s, la del feed sin las frases con fecha).
- Las dos cortas son idénticas desde la escena 2; las dos largas, también (ver «Control»).
- **Atribución de Jubany, exactamente como en el vídeo y el pie del feed:** suya es solo la bechamel («la bechamel de Nandu
  Jubany: su secreto es la cebolla»; «La bechamel de Jubany, por cada litro de leche: cien gramos de cebolla, cincuenta de
  mantequilla y cincuenta de harina…»; firma «Can Jubany, Calldetenes (1 estrella Michelin)»). Nunca «los canelones de
  Jubany». Rótulos, firma, escena de la bechamel (voz, cifras y chips) y resumen: los del feed, sin tocar.

Método: copia del de `../../extra22_pastel_cabracho_arzak/prueba_2x2/` y `../../dia21_cochinillo_asado/prueba_2x2/`
(construir.py, recorte.py, control.py, miniatura.cjs, mismas reglas). Novedad: la voz del gancho es una toma nueva de
la frase sin la fecha (ver «Voz»). No se ha tocado nada fuera de esta subcarpeta.

| | Feed | P · corta | P · larga | M · corta | M · larga |
|---|---|---|---|---|---|
| Fichero | `../dia24_canelones_sant_esteve_jubany.mp4` | `canelones_P_corta.mp4` | `canelones_P_larga.mp4` | `canelones_M_corta.mp4` | `canelones_M_larga.mp4` |
| Duración | 120,5 s | **42,8 s** | **109,47 s** | **42,8 s** | **109,47 s** |
| Escenas | 13 | 5 | 13 | 5 | 13 |
| Pasos numerados | 8 | 4 | 8 | 4 | 8 |
| Plato terminado visible | 0,00 s | **0,00 s** | **0,00 s** | **3,20 s** | **3,20 s** |
| Voz desde | 0,05 s | 0,00 s | 0,00 s | 0,00 s | 0,00 s |
| Primer corte | — | **0,90 s** | **0,90 s** | **0,90 s** | **0,90 s** |
| Sonoridad / pico real | −14,1 LUFS / −1,8 dBTP | **−14,1 / −2,0** | **−14,1 / −1,9** | **−14,1 / −2,0** | **−14,1 / −1,9** |
| Formato | | 1080×1920, 30 fps, AAC 192k | ídem | ídem | ídem |

## Fotograma 0 y primeros segundos

- **Feed:** la bandeja de barro de frente, entera, con 4 canelones gratinados en fila, y a la derecha un plato aparte con
  un canelón servido y cortado. Casi quieto.
- **P · fotograma 0 (plano nuevo):** **la fuente de barro grande, en tres cuartos y girada**, más cerca (recorta los
  lados); **tres canelones gratinados** con parches tostados, **queso fundido** y **bechamel dorada que burbujea** (las
  burbujas crecen, brillan y revientan), y **el canelón de delante sale hacia la cámara sobre una pala**, más grande que
  los demás, **abierto por el extremo**: se ve **el relleno de carne en hebras** y la bechamel que cae y gotea. Vapor.
  - 0–0,9 s: plano general, acercamiento ×1,20 → ×1,24.
  - **0,9 s, corte** a un plano cerca (×1,9 → ×2,05) que recorre los extremos abiertos con el relleno y las burbujas.
- **M · fotograma 0:** **dos manos enrollan un canelón sobre la tabla**: la placa cocida, el relleno en línea y el rollo
  ya empezado, con la carne a la vista en el extremo.
  - **0,9 s, corte** a un plano cerca (×1,55 → ×1,7) del rollo que avanza y se cierra bajo las manos.
  - **3,20 s, corte al plato terminado**, justo cuando la voz dice «Jubany:» (la voz va por «su secreto…» a 3,3 s).
- **Desde 3,20 s, P y M muestran el mismo plano** (`platoC`, semilla fija): la fuente entera, la cámara se acerca despacio
  (×1,02 → ×1,08) y **la pala acerca más el canelón abierto a la cámara** (3,6–4,7 s). Fin del arranque: 6,50 s
  (`minDur` 6,5).
- Todos los planos del arranque llevan máscara: vacía los 48 px de cada lado (desvanece hasta 140 px) y el pie (desde
  ≈ 1770 px). Nada pasa por encima del rótulo ni de la firma (el dibujo empieza por debajo de 800 px; el vapor, también).
- **Efectos:** P, *whoosh* a 0 / 0,9 / 3,2 s y burbujeo; M, *whoosh* a 0,05 / 0,9 / 3,2 s y burbujeo desde el plato.

Diferencia media de píxeles entre fotogramas (escala 0–255, `control/control.json`):

| | 0→1 s | 1→2 s |
|---|---|---|
| Feed | 6,5 | 1,9 |
| P | 35,8 | 33,4 |
| M | 34,5 | 13,7 |

## Escenas de cada duración

Escenas del feed: 1 gancho · 2 ingredientes · 3 «Primero, el truco» · 4 limpia la carne · 5 sofrito · 6 carne y brandy ·
7 la bechamel de Jubany · 8 relleno fino · 9 las placas · 10 rellena y enrolla · 11 al horno · 12 resumen · 13 cierre.

| Escena del feed | corta | larga |
|---|---|---|
| 1 gancho | **arranque P o M** (la frase del feed sin la fecha, toma nueva, ver «Voz») | **arranque P o M** (ídem) |
| 2 ingredientes | — | entera |
| 3 el truco | — | trozo: «Primero, el truco: la carne ya está cocida.» (fuera «El jarrete, la gallina y la pilota del día uno solo necesitan sofrito y bechamel.»; el chip sigue diciendo «ya cocida: sofrito y bechamel») |
| 4 limpia la carne | — | entera |
| 5 sofrito | — | entera |
| 6 carne y brandy | — | entera |
| 7 la bechamel de Jubany | **entera** (voz, cifras 100 g · 50 g · 50 g · 1 l y chips, como en el feed) | entera |
| 8 relleno fino | entera · chips «carne del cocido + sofrito», «+ 2 cdas. de bechamel» | entera |
| 9 las placas | — (en chip de la 10) | entera |
| 10 rellena y enrolla | trozo: «Pon una cucharada de relleno en cada placa y enróllala.» · chips «placas cocidas, sobre un paño», «1 cucharada por placa» | entera |
| 11 al horno | entera | entera |
| 12 resumen | — | trozo: «Aquí lo tienes todo.» (fuera «Guarda el vídeo para el día de Sant Esteve.»; la escena dura igual, `minDur` 7) |
| 13 cierre | — | trozo: «Síguenos para no perderte ninguna.» (fuera «Gracias por cocinar estas veinticuatro recetas con nosotros.», que cierra la serie, y «¡Feliz Navidad!»); rótulo «*Síguenos*» + «para más recetas de Navidad» y chip «➕ Seguir» (eran «¡Feliz Navidad!», «Gracias por cocinar estas 24 recetas con nosotros» y «➕ Síguenos»); el bodegón pequeño, igual |

- **Corta (0–6,50 arranque · 6,50 bechamel de Jubany · 20,34 relleno fino · 28,15 rellena y enrolla · 32,48 al horno ·
  42,8 fin):** se entiende la receta: la bechamel de Jubany con su proporción y su orden, la carne del cocido triturada con
  el sofrito y 2 cucharadas de bechamel, las placas cocidas (chip), rellenar y enrollar, y cubrir, queso y horno a
  180–200 ºC, 15–20 min. Acaba en «hasta que se dore», como el pastel de cabracho acaba en el último paso. Sin resumen ni
  cierre. La numeración la recalcula el motor: «Paso N de 4».
- **Larga:** las 12 escenas del feed tras el arranque, con sus tomas enteras salvo los tres recortes. Baja de 120,5 a
  109,47 s (gancho −0,8 s; truco −5,4 s; cierre −4,8 s; el resumen dura igual).
- Trozos cortados con `fuente/recorte.py` (el de la merluza): en el punto más silencioso del hueco entre palabras, con
  fundidos de 12 ms; cada trozo guarda en su `.json` la toma de origen y el tramo.
- Comprobado en los `receta.json` de las cuatro: ningún «Día N», «día uno», «24 recetas», «mañana», «Nochebuena» ni «esta
  noche» en rótulos, chips ni voces.

## Voz (ElevenLabs)

- Gloria (`HIboPuuVSCxtUQGPBv0v`), tomas del feed (ya aceleradas con `../jubany/tempo.py`), enteras o en trozos.
- **Gancho:** la toma 01 del feed decía «Canelones de Sant Esteve con la carne de la sopa del día uno y la bechamel de Nandu
  Jubany: su secreto es la cebolla.» «Del día uno» es una fecha de la serie. **Versión vigente: una toma NUEVA y entera**
  de **«Canelones de Sant Esteve con la bechamel de Nandu Jubany: su secreto es la cebolla.»** (`fuente/voz_gancho.py`:
  misma voz y ajustes que el feed, mismo modelo, `next_text` = la voz de la escena 2 del feed; luego
  `fuente/voz_gancho/tempo.py`, copia de `../jubany/tempo.py`, con el mismo `atempo` 1,18 que el feed: 6,18 → 4,58 s). Las
  dos tomas, la original y la tratada, se guardan en `fuente/voz_gancho/voz_orig/` y `fuente/voz_gancho/voz/`.
  - **Primera versión, descartada:** un empalme local de dos tramos de la toma 01 del feed (`recorte.empalme`, 0
    caracteres): 0–1,60 s «Canelones de Sant Esteve con la» + 3,605 s–fin «bechamel…». En la revisión salió una
    **ráfaga de ≈ 30 ms a 1,776–1,806 s**, justo después del corte, con saltos entre muestras de hasta 35.700 (a 16 kHz).
    Como no se podía escuchar para descartar un chasquido, se sustituyó por la toma nueva.
  - **Saltos entre muestras, primeros 4 s** (máximo de |x[n+1] − x[n]|, mono, 16 kHz, `ffmpeg -t 4 … s16le`):

    | | máximo 0–4 s | dónde | 1,75–1,83 s (la ráfaga del empalme) | percentil 99,9 |
    |---|---|---|---|---|
    | feed | 31.044 | 3,86 s, la «ch» de «bechamel» | 15.687 | 15.458 |
    | empalme descartado (P corta) | 35.772 | 1,79 s, justo tras el corte | ≈ 35.700 | 15.346 |
    | P corta | 27.860 | 2,40 s, la «J» de «Jubany» | 6.534 | 16.118 |
    | P larga | 27.656 | 1,64 s, la «b» de «bechamel» | 6.367 | 16.039 |
    | M corta | 27.856 | 2,40 s, la «J» de «Jubany» | 6.385 | 16.314 |
    | M larga | 27.589 | 2,40 s, la «J» de «Jubany» | 6.365 | 16.137 |

    La ráfaga desaparece: la ventana de 1,75–1,83 s baja de ≈ 35.700 a ≈ 6.400. Los picos que quedan vienen todos de la
    voz (`vo.wav` del build; los efectos no pasan de 4.500 en los primeros 4 s) y son ráfagas de consonante dentro de
    palabras de una toma entera, sin cortes: la «b» de «bechamel» (≈ 25 ms) y la «J» de «Jubany» (≈ 13 ms). El feed tiene
    el mismo tipo de pico en su «bechamel» (31.044). Medido igual en las dos tomas sueltas, antes de mezclar: «bechamel»,
    25.938 en la del feed y 21.881 en la nueva; «Jubany», 8.316 y 19.239. La nueva pronuncia la «J» y la «s» de «secreto»
    con más fuerza. Ojo: en los primeros 3,75 s el feed no pasa de 15.687, pero es porque en ese tramo dice «…la carne de la
    sopa del día uno…»; su «Jubany» y su «secreto» llegan después de los 4 s.
- `construir.py P|M corta|larga … --voz-seca` (pasa `build.py --voz-seca`), antes de renderizar: **«se gastarían 0
  caracteres»** en las cuatro (la toma del gancho ya estaba generada). Antes de generarla, `voz_gancho.py --voz-seca`:
  **«se generaría 01.mp3 (83 caracteres)»**. Las tomas enteras del feed se validan con su clave de caché del feed; los
  trozos, en local.
- **Caracteres gastados: 83** (la toma nueva del gancho; objetivo ≤ 150).

## Control de calidad (`control/`)

- `fotogramas_<P|M>_<corta|larga>.jpg`: fotogramas de 0, 1 y 2 s y uno cada 5 s (corta) o 10 s (larga).
- `bordes_*.jpg`, `control.json`: un fotograma cada 0,5 s; banda de 24 px por lado; proporción de píxeles de contenido
  (cálidos y claros, o muy claros; el fondo verde y sus luces desenfocadas no llegan). **Máximo: 0 % en las cuatro, en
  todo el vídeo** (el feed, también 0 %). El arranque se revisó además cada 0,1 s (66 fotogramas por variante, P y M): 0 %.
- `comparacion_0_5s.jpg`: feed, P y M en 0 / 0,5 / 1 / 1,5 / 2 / 2,5 / 3 / 3,5 / 4 / 5 s.
- **P = M desde la escena 2** (`control.json`, diferencia media de píxeles en 7 instantes): largas, 0,0 en todos; cortas,
  0,0 salvo 0,07 y 0,11 a 9,5 y 12,5 s (ruido de compresión H.264 de los fotogramas que se codifican con referencia al
  arranque, como en el arroz y el cochinillo).
- **Plano común del arranque (3,2–6,5 s):** el dibujo es idéntico en P y M (fotograma suelto renderizado sin vídeo, a 4,6 s:
  las únicas diferencias están en el antialias de los bordes de las letras del rótulo, 0,2 de media); en el vídeo, 0,6–0,7.
- **Fotogramas 0, 1 y 2 distintos:** P 35,8 / 33,4 y M 34,5 / 13,7 de diferencia media (el feed: 6,5 / 1,9).
- **Sin fechas:** `receta.json` de las cuatro, revisados con una expresión regular («día N», «día uno», «24 recetas»,
  «veinticuatro», «mañana», «Nochebuena», «esta noche», «Feliz Navidad», 24/25/26): ninguna coincidencia en textos ni voces.
- **Masterizado:** copia literal de `dia19_merluza_salsa_verde/master.py` (≈ −14 LUFS, pico real ≤ −1 dBTP): P corta
  −14,1 LUFS / −2,0 dBTP; P larga −14,1 / −1,9; M corta −14,1 / −2,0; M larga −14,1 / −1,9 (render con la toma nueva del
  gancho; con el empalme salían −14,1/−1,9, −14,2/−1,7, −14,1/−2,0 y −14,2/−1,9).
- El cierre de la larga se rehízo una vez: con el título en dos líneas («Más recetas / de Navidad») el bodegón pequeño lo
  tapaba; se dejó en una línea («Síguenos») y se volvió a renderizar la P larga (la M larga ya salió con el arreglo).

## Miniaturas (fotograma 0 sin texto, 150 px de ancho)

- `miniatura_P.png`: la fuente de barro en tres cuartos con los canelones gratinados (parches dorados, queso, burbujas) y
  el de delante, más grande, con el extremo abierto y la carne en hebras. A 150 px se lee «canelones gratinados» y se ve el
  relleno: pasa.
- `miniatura_M.png`: dos manos enrollan una placa sobre la tabla; se ve el rollo con la carne en el extremo. Se entiende
  «enrollar canelones», pero la placa ocupa mucho y es pálida, y sin gratinar apetece mucho menos: **es la más floja** (lo
  esperable: el plato terminado es la variable).
- Punto flojo de las dos: el tercio de arriba queda vacío (ahí van el rótulo y la firma, que la miniatura no lleva).

## Pie

`pie.txt`, uno para las cuatro (1.485 caracteres; 1.491 en UTF-16): la atribución del pie del feed tal cual («Canelones
de Sant Esteve con la bechamel de Nandu Jubany (Can Jubany, Calldetenes, 1 estrella Michelin): su secreto es la
cebolla»; «La bechamel es la que Jubany explicó en el Gastronomic Forum Barcelona (su proporción por litro)»), el relleno
«el de aprovechamiento de la escudella» (fuera «del día 1»), ingredientes con las cantidades del feed, 8 pasos resumidos
(el 4, la bechamel de Jubany, copiado entero del feed), la soubise, guardar y mandar, y los 5 hashtags del feed. Sin
«Día 24 de 24», sin «el plato del 26» ni «¡Feliz Navidad!».

## Cómo se reconstruye

```bash
cd recetas/dia24_canelones_sant_esteve/prueba_2x2/fuente
python3 construir.py P corta /ruta/P_corta --voz-seca      # caracteres que se gastarían (0)
python3 construir.py P corta /ruta/P_corta --boceto 0,1,2  # fotogramas sueltos
python3 construir.py P corta /ruta/P_corta                 # render + master -> ../canelones_P_corta.mp4 (P|M × corta|larga)
node miniatura.cjs /ruta/P_corta/build/data.json ../miniatura_P.png
python3 control.py ../control 6.5
```

- Variantes y listas de escenas en `variantes.json`; ilustraciones del arranque en `arranque_extra.js` (se añade detrás
  de `../../jubany/custom.js` y usa su `fuenteT`, `canelonT` y `hebras`). Música de los canelones (`../../jubany/music.py`),
  ajustada a cada duración. Masterizado: copia literal de `../../../dia19_merluza_salsa_verde/master.py`.
