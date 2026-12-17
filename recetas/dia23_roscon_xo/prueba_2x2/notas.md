# Día 23 · Roscón de Reyes XO — prueba 2×2: arranque × duración (reels de prueba)

Cuatro versiones del reel del feed del roscón XO (23 de diciembre, 13:30, **formato largo**) para un test de reels de
prueba. Las ve gente que no sigue la cuenta y pueden salir cualquier día: **sin fechas, sin «Día N», sin «mañana», sin
«Nochebuena» ni «esta noche»**; distintivo «Recetas de Navidad». Dos variables cruzadas:

- **Arranque:** P (el plato terminado en el fotograma 0) o M (una mano forma el aro de masa; el plato entra a los 3,2 s).
  P y M llevan el **mismo rótulo** que el feed, sin tocar: «Roscón de Reyes *XO*» · «guayaba, jengibre / y un punto de
  chile» · **«Inspirado en el roscón de Dabiz Muñoz (DiverXO, 3 estrellas Michelin)»** (mismo `div.atribRX`, mismo texto
  que `ILL.portada`) · chip «🔖 Guárdalo para Reyes» (bajado a y = 1700 para dejar sitio al plato). Y la **misma frase de
  voz**: la toma 01 del feed, entera: «Roscón de Reyes inspirado en el roscón XO que hizo famoso Dabiz Muñoz, el cocinero
  de DiverXO, tres estrellas Michelin. Guayaba, jengibre y un punto de chile. Guárdalo para Reyes.» Solo cambia el
  arranque visual (0–3,2 s).
- **Duración:** corta (41,67 s) o larga (118,53 s, la del feed sin las frases con fecha).
- Las dos cortas son idénticas desde la escena 2 (11,53 s); las dos largas, también (ver «Control»).
- Atribución: «inspirado en», las estrellas del cocinero y su restaurante, nunca del roscón; igual que el vídeo y el pie
  del feed.

Método: copia del de `../../extra22_pastel_cabracho_arzak/prueba_2x2/` y `../../dia21_cochinillo_asado/prueba_2x2/`
(construir.py, recorte.py, control.py, miniatura.cjs, mismas reglas). No se ha tocado nada fuera de esta subcarpeta.

| | Feed | P · corta | P · larga | M · corta | M · larga |
|---|---|---|---|---|---|
| Fichero | `../dia23_roscon_xo.mp4` | `roscon_P_corta.mp4` | `roscon_P_larga.mp4` | `roscon_M_corta.mp4` | `roscon_M_larga.mp4` |
| Duración | 120,37 s | **41,67 s** | **118,53 s** | **41,67 s** | **118,53 s** |
| Escenas | 13 | 5 | 13 | 5 | 13 |
| Pasos numerados | 8 | 4 | 8 | 4 | 8 |
| Plato terminado visible | 0,00 s | **0,00 s** | **0,00 s** | **3,20 s** | **3,20 s** |
| Voz desde | 0,05 s | 0,00 s | 0,00 s | 0,00 s | 0,00 s |
| Primer corte | — | **0,90 s** | **0,90 s** | **0,90 s** | **0,90 s** |
| Sonoridad / pico real | −14,1 LUFS / −1,8 dBTP | **−14,1 / −1,8** | **−14,1 / −1,8** | **−14,1 / −1,7** | **−14,1 / −1,8** |
| Formato | | 1080×1920, 30 fps, AAC | ídem | ídem | ídem |

## Fotograma 0 y primeros segundos

- **Feed:** el roscón entero, sin cortar, relleno, en su plato con guayaba, jengibre y chile, bajo la atribución.
- **P · fotograma 0 (plano nuevo):** **el roscón en tres cuartos**, grande (casi todo el ancho), dibujado como un anillo en
  3D de verdad (perfil girado en 150 rebanadas, de atrás adelante, con luz difusa y especular): corona abombada y dorada
  con **brillo de almíbar**, costados tostados, el anillo de **chantilly de guayaba** que asoma, **azúcar perlado,
  dados de jengibre confitado** (la «fruta» del XO) y ralladura de lima. **Falta una porción** (de 18° a 72°, delante a la
  derecha) y **la cara del corte enseña la miga esponjosa** (alveolos) **y el relleno rosa** con puntos de guayaba y
  chile. Delante, **la porción de pie, de cara**, en un platito. Media guayaba y una lima en el plato, destellos.
  - 0–0,9 s: plano general, acercamiento ×1,00 → ×1,03.
  - **0,9 s, corte** a un plano cerca (×2,0 → ×2,15) que recorre la cara del corte y baja a la porción de pie.
- **M · fotograma 0:** **una mano forma el aro**: dos dedos dentro del agujero de un aro de masa cruda, sobre una tabla
  de madera enharinada; la masa gira (motas de harina que se mueven) y el aro se agranda; nubecillas de harina.
  - **0,9 s, corte** a un plano cerca (×1,45 → ×1,6) de los dedos en el agujero, que se abre.
  - **3,20 s, corte al plato terminado.**
- **Desde 3,20 s, P y M muestran el mismo plano** (`platoRos`, semilla fija): el roscón cortado, la cámara se acerca
  despacio; a los 3,9 s entra un cuchillo por la derecha (por debajo de la atribución), **marca otra porción a los
  4,75 s** y se va a los 5,4–6,0 s.
- Planos cerca con máscara: lados vacíos en los 48 px de cada borde; arriba, se desvanece desde y = 850 (nada pasa por
  encima de la atribución) y abajo hasta y = 1660 (nada pasa por debajo del chip).
- **Efectos:** P, *whoosh* a 0 s; M, *pop* a 0,05 s; los dos, *whoosh* a 0,9 y 3,2 s y cuchillo a 4,7 s.

Diferencia media de píxeles entre fotogramas (escala 0–255, `control/control.json`):

| | 0→1 s | 1→2 s |
|---|---|---|
| Feed | 6,3 | 1,8 |
| P | 30,2 | 20,8 |
| M | 27,0 | 10,7 |

## Escenas de cada duración

Escenas del feed: 1 gancho · 2 ingredientes · 3 «Primero, el truco» (la víspera) · 4 prefermento · 5 amasa · 6 que doble
y a la nevera · 7 forma el roscón · 8 que vuelva a doblar · 9 al horno · 10 chantilly de guayaba · 11 rellena y ralla
lima · 12 resumen · 13 cierre.

| Escena del feed | corta | larga |
|---|---|---|
| 1 gancho | **arranque P o M** (voz del feed, entera) | **arranque P o M** (voz del feed, entera) |
| 2 ingredientes | — | entera |
| 3 la víspera | — | entera |
| 4 prefermento | — | entera |
| 5 amasa | — | entera |
| 6 que doble | — | entera |
| 7 forma | trozo: «Haz una bola, abre un agujero en el centro y agrándalo mucho: al levar, se cierra.» · chips «masa de brioche, levada la víspera», «agujero bien grande» | entera |
| 8 que vuelva a doblar | trozo: «Píntalo con huevo y, en vez de fruta escarchada, pon dados de jengibre confitado y azúcar.» · chips «huevo, jengibre confitado, azúcar», «horno: 200 ºC y luego 180 ºC» | entera |
| 9 al horno | — (en chip de la 8) | entera |
| 10 chantilly | trozo: «El toque XO: monta la nata … y una pizca de chile.» (fuera «Que pique poco.») | entera |
| 11 rellena | toma entera | entera |
| 12 resumen | — | entera («Aquí lo tienes todo. Guárdalo para Reyes.»: sin fecha) |
| 13 cierre | — | trozo: «Sígueme para no perderte la última.» (fuera «Mañana, el día veinticuatro.»); rótulo «Sígueme para más recetas de Navidad» (era «Sígueme: mañana, la última receta de Navidad») |

- **Corta (0–11,53 arranque · 11,53 forma · 18,05 que vuelva a doblar · 23,92 chantilly · 32,77 rellena · 41,67 fin):**
  formar el aro, segundo levado con huevo, jengibre y azúcar, horno (chip), chantilly de guayaba y rellenar con lima.
  «Paso N de 4». Acaba en «Rellena y ralla lima» con el roscón relleno y el ✓. La masa queda en un chip («levada la
  víspera»); la receta entera, en el pie.
- **Larga:** las 12 escenas del feed tras el arranque. Baja de 120,37 a 118,53 s por el recorte del cierre y el arranque
  sin 0,05 s de entrada.
- Comprobado en los `receta.json` de las cuatro: ningún «Día N», «mañana», «veinticuatro» ni «Nochebuena» en rótulos,
  chips ni voces.
- **Dudas que dejo apuntadas (no tocadas):** (1) «el día de Reyes» sigue en la voz y los chips de las escenas 3 y 7 de la
  larga y en el resumen («Reyes: fuera 1 h; forma»): es el día en que se come el roscón, no una fecha de publicación; la
  orden era quitar solo las frases con fecha. En el pie sí lo he quitado («Al día siguiente»), por la regla de «Reyes»
  con día. (2) El cierre de la larga dice «Sígueme para no perderte la última.»: no tiene fecha, pero «la última» habla de
  la serie; si molesta, se puede cortar la voz del cierre entera. (3) En la corta, la ilustración del paso «Forma» lleva
  la esfera «1 h» del feed (era «fuera de la nevera 1 h antes», que ya no se dice).

## Voz (ElevenLabs)

- Gonzalo Varela (`XJPGNjKfwXiN0kGtutbV`), tomas del feed (ya aceleradas ×1,20 con `../retempo.py`), enteras o en trozos
  de frases enteras (`fuente/recorte.py`).
- `construir.py P|M corta|larga … --voz-seca` antes de renderizar: **«se gastarían 0 caracteres»** en las cuatro.
- **Caracteres gastados: 0** (objetivo ≤ 150).

## Control de calidad (`control/`)

- `fotogramas_*.jpg`: 0, 1, 2 s y uno cada 5 s (corta) o 10 s (larga).
- `bordes_*.jpg`, `control.json`: un fotograma cada 0,5 s, banda de 24 px por lado. **Máximo: 0 % en las cuatro** (el feed, también 0 %). Una primera pasada daba 1,27 % en el borde izquierdo a los 6,5–7,5 s (el plato y un destello del plano común, con la cámara acercándose): se estrechó el plato, se metió el destello y se volvieron a renderizar las cuatro.
- `comparacion_0_5s.jpg`: feed, P y M en 0–5 s.
- **P = M desde la escena 2** (11,53 s): diferencia media de píxeles **0,0** desde 17,5 s en cortas y largas; 0,25–0,45 a 12,0 y 14,5 s (ruido de compresión H.264 de los fotogramas que se codifican con referencia al arranque, como en el cochinillo).
- **Masterizado:** copia literal de `dia19_merluza_salsa_verde/master.py`.

## Miniaturas (fotograma 0 sin texto, 150 px de ancho)

- `miniatura_P.png`: el roscón dorado en tres cuartos con la porción quitada, la miga y el relleno rosa a la vista, y la
  porción de pie delante. Se lee «roscón relleno» y da hambre.
- `miniatura_M.png`: mano con dos dedos en un aro de masa cruda sobre una tabla. Se adivina el aro, pero no dice qué
  plato es ni da hambre: **es la más floja** (esperable: el plato terminado es la variable).
- Punto flojo de las dos: el tercio de arriba vacío (ahí va el rótulo, que la miniatura no lleva).

## Pie

`pie.txt`, uno para las cuatro (1.477 caracteres, los 5 hashtags del feed): las dos primeras líneas del pie del feed
sin tocar (atribución «inspirado en…», DiverXO y 3 estrellas Michelin, y «No es su receta…»), tiempos, ingredientes,
8 pasos («Al día siguiente» en vez de «El día de Reyes» / «El día 6»), un consejo, guardar y mandar. Sin la línea de la
serie ni fechas.

## Lo que falta / pendiente

- Nada de lo pedido queda sin hacer: cuatro vídeos, pie, miniaturas, control y notas, antes de las 06:45 (terminado hacia las 04:00).
- Mejorable otra noche (no hecho): la mano de M es esquemática; subir un poco el plato en el fotograma 0 (tercio de arriba vacío en las miniaturas); las tres dudas de «Escenas de cada duración».
- `miniatura.cjs`: además de los textos del motor, oculta la atribución y el chip (van en la caja de la ilustración).

## Cómo se reconstruye

```bash
cd recetas/dia23_roscon_xo/prueba_2x2/fuente
python3 construir.py P corta /ruta/P_corta --voz-seca      # caracteres que se gastarían (0)
python3 construir.py P corta /ruta/P_corta --boceto 0,1,2  # fotogramas sueltos
python3 construir.py P corta /ruta/P_corta                 # render + master -> ../roscon_P_corta.mp4 (P|M × corta|larga)
node miniatura.cjs /ruta/P_corta/build/data.json ../miniatura_P.png
python3 control.py ../control 11.526
```
