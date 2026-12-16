# Día 21 · Cochinillo asado — prueba 2×2: arranque × duración (reels de prueba)

Cuatro versiones del reel del feed del cochinillo (21 de diciembre, 13:30, **formato largo**) para un test de reels de
prueba. Las ve gente que no sigue la cuenta y pueden salir cualquier día: **sin fechas, sin «Día N», sin «mañana» y sin
«Nochebuena»**; distintivo «Recetas de Navidad». Dos variables cruzadas:

- **Arranque:** P (el plato terminado en el fotograma 0) o M (una mano haciendo el gesto clave; el plato entra a los 3,2 s).
  P y M llevan el **mismo rótulo** («Cochinillo *asado*» · «piel de cristal que se corta con un plato», los del feed) y
  la **misma frase de voz** (la toma del feed, entera). Solo cambia el arranque visual (0–3,2 s).
- **Duración:** corta (42,0 s) o larga (105,33 s, la del feed sin fechas).
- Las dos cortas son idénticas desde la escena 2; las dos largas, también (ver «Control»).

Método: arranque como `../../extra17_arroz_caldoso/prueba_arranque/`; duración como
`../../dia19_merluza_salsa_verde/prueba_duracion/` (y el besugo). `../../dia20_solomillo_wellington/prueba_2x2/` aún no
existía en la rama al empezar (03:25). No se ha tocado nada fuera de esta subcarpeta.

| | Feed | P · corta | P · larga | M · corta | M · larga |
|---|---|---|---|---|---|
| Fichero | `../dia21_cochinillo_asado.mp4` | `cochinillo_P_corta.mp4` | `cochinillo_P_larga.mp4` | `cochinillo_M_corta.mp4` | `cochinillo_M_larga.mp4` |
| Duración | 107,93 s | **42,00 s** | **105,33 s** | **42,00 s** | **105,33 s** |
| Escenas | 13 | 7 | 13 | 7 | 13 |
| Pasos numerados | 8 | 6 | 8 | 6 | 8 |
| Plato terminado visible | 0,00 s | **0,00 s** | **0,00 s** | **3,20 s** | **3,20 s** |
| Voz desde | 0,05 s | 0,00 s | 0,00 s | 0,00 s | 0,00 s |
| Primer corte | ≈ 6,5 s | **0,90 s** | **0,90 s** | **0,90 s** | **0,90 s** |
| Sonoridad / pico real | −14,1 LUFS / −1,8 dBTP | **−14,1 / −1,8** | **−14,1 / −1,6** | **−14,1 / −1,8** | **−14,1 / −1,8** |
| Formato | | 1080×1920, 30 fps, AAC 192k | ídem | ídem | ídem |

## Fotograma 0 y primeros segundos

- **Feed:** el cochinillo plano, visto desde arriba, en la fuente ovalada; un plato de canto quieto encima. Casi sin
  movimiento (diferencia 0→1 s: 5,6; 1→2 s: 1,9).
- **P · fotograma 0 (plano nuevo):** **medio cochinillo en tres cuartos**, con volumen (lomo, costado en sombra, cabeza con
  oreja y hocico, patas recogidas), **piel dorada y lacada llena de burbujas** con brillos que laten, en una fuente de barro
  con su jugo y laurel. Delante, **la porción ya cortada, tumbada, que enseña la carne jugosa** (piel crujiente arriba,
  grasa, carne rosada con fibras, hueso y brillos de jugo que gotea), y la cara abierta del lado izquierdo. Vapor.
  - 0–0,9 s: plano general, acercamiento ×0,97 → ×1,00.
  - **0,9 s, corte** a un plano cerca (×1,75 → ×1,95) que recorre la piel de cristal desde la cabeza hasta la carne
    abierta y la porción cortada (2,5–3,2 s). Crujido a 1,5 s.
- **M · fotograma 0:** **una mano pinta la piel con manteca** con una brocha: el cochinillo, aún rosado y pinchado, en la
  fuente con agua y laurel; la brocha empieza su pasada por la grupa y deja la piel brillante detrás.
  - **0,9 s, corte** a un plano cerca (×1,55) que sigue a la brocha a lo largo del lomo (estela de manteca, gotas).
  - **3,20 s, corte al plato terminado**, justo después de «Piel de cristal,» (2,75 s).
- **Desde 3,20 s, P y M muestran el mismo plano** (función `platoC(lt)`, misma semilla): el cochinillo terminado entero,
  la cámara se acerca despacio; a los 3,9 s baja un plato de canto que **parte la piel a los 5,0 s** (crujido, grieta y
  migas), cuando la voz dice «… se corta con el borde de un plato», y se retira a los 5,6 s. Fin del arranque: 6,54 s.
- Los planos cerca llevan una máscara que vacía los 48 px de cada lado y desvanece hasta los 140 px: nada toca el borde.
- Nada pasa por encima del rótulo: el plato empieza por debajo del subtítulo.
- **Efectos:** P, *whoosh* + chisporroteo + crujido a 1,5 s; M, chisporroteo + dos *whoosh*. Los dos: *whoosh* a 3,2 s y
  crujidos a 5,0 y 5,15 s.

Diferencia media de píxeles entre fotogramas (escala 0–255, `control/control.json`):

| | 0→1 s | 1→2 s |
|---|---|---|
| Feed | 5,6 | 1,9 |
| P | 24,0 | 22,5 |
| M | 36,5 | 11,5 |

## Escenas de cada duración

Escenas del feed: 1 gancho · 2 ingredientes · 3 «Primero, el truco» · 4 horno y sal · 5 un dedo de agua · 6 piel abajo ·
7 la vuelta · 8 pincha y unta · 9 45 min más · 10 sube el horno · 11 córtalo con un plato · 12 resumen · 13 cierre.

| Escena del feed | corta | larga |
|---|---|---|
| 1 gancho | **arranque P o M** (voz del feed, entera) | **arranque P o M** (voz del feed, entera) |
| 2 ingredientes | — | entera |
| 3 el truco | — | entera |
| 4 horno y sal | — (sus datos, en chips de la 5) | entera |
| 5 un dedo de agua | trozo: «En una fuente, mejor de barro, echa un dedo de agua y pon encima unos palos de laurel.» · chips «horno a 180 ºC», «sal gorda, dentro y fuera», «1 dedo de agua y laurel» | entera |
| 6 piel abajo | trozo: «Colócalo encima con la piel hacia abajo, y al horno: una hora.» | entera |
| 7 la vuelta | trozo: «Pasada la hora, sácalo y dale la vuelta con cuidado: ahora, la piel hacia arriba.» | entera |
| 8 pincha y unta | trozo: «Pincha la piel por muchos sitios con un tenedor, para que no se formen burbujas.» (la manteca, en su chip y en la brocha) | entera |
| 9 45 min más | — (en chip de la 10) | entera |
| 10 sube el horno | trozo: «Al final, sube a ciento noventa o doscientos grados, quince o veinte minutos.» · chips «antes, 45 min a 180 ºC», «luego, 190–200 ºC», «15–20 min, vigilando» | entera |
| 11 córtalo con un plato | trozo: «Para servir, el gesto del Mesón de Cándido, en Segovia: con la piel así de crujiente, basta el borde de un plato para trincharlo.» | entera |
| 12 resumen | — | trozo: «Aquí lo tienes todo.» (fuera «Guarda el vídeo para la cena de Navidad.»; la escena dura igual, minDur 8) |
| 13 cierre | — | trozo: «Sígueme para no perderte ninguna.» (fuera «Mañana, otra receta de Navidad.»); rótulo «Sígueme para más recetas de Navidad» (era «Sígueme: mañana, otra receta de Navidad») |

- **Corta (0–6,54 arranque · 6,54 agua · 12,23 piel abajo · 16,82 vuelta · 22,90 pincha · 27,99 sube el horno ·
  33,29 córtalo con un plato · 42,00 fin):** la receta sigue entendiéndose: horno a 180 ºC y sal (chips), agua y laurel,
  1 h piel abajo, la vuelta, pinchar (y untar, en chip y en la ilustración), 45 min y golpe final a 190–200 ºC (chips y
  voz), y el corte con el plato, con el ✓ y la salsera. Acaba en «Córtalo con un plato», como la merluza acaba en el último
  paso. Sin resumen ni cierre (el resumen decía «para la cena de Navidad» y no cuadraba sin todas las escenas). La
  numeración la recalcula el motor: «Paso N de 6».
- **Larga:** las 12 escenas del feed tras el arranque, con sus tomas enteras salvo los dos recortes de fechas. Baja de
  107,93 a 105,33 s por el recorte del cierre y el arranque sin 0,05 s de entrada.
- Trozos cortados con `fuente/recorte.py` (el de la merluza): en el punto más silencioso del hueco entre palabras, con
  fundidos de 12 ms; cada trozo guarda en su `.json` la toma de origen y el tramo.
- Comprobado en los `receta.json` de las cuatro: ningún «Día N», «mañana» ni «Nochebuena» en rótulos, chips ni voces.

## Voz (ElevenLabs)

- Gonzalo Varela (`XJPGNjKfwXiN0kGtutbV`), tomas del feed (ya aceleradas ×1,15 con `../retempo.py`), enteras o en trozos.
- `construir.py P|M corta|larga … --voz-seca` (pasa `build.py --voz-seca`), antes de renderizar: **«se gastarían 0
  caracteres»** en las cuatro. Las tomas enteras se validan con su clave de caché del feed (texto + frases vecinas del
  feed); los trozos se recortan en local.
- **Caracteres gastados: 0** (objetivo ≤ 150).

## Control de calidad (`control/`)

- `fotogramas_<P|M>_<corta|larga>.jpg`: fotogramas de 0, 1 y 2 s y uno cada 5 s (corta) o 10 s (larga).
- `bordes_*.jpg`, `control.json`: un fotograma cada 0,5 s; banda de 24 px por lado; proporción de píxeles de contenido
  (cálidos y claros, o muy claros; el fondo marrón y sus brasas desenfocadas no llegan). **Máximo: 0 % en las cuatro, en
  todo el vídeo** (el feed, también 0 %). El arranque se revisó además cada 0,1 s (66 fotogramas por variante): 0 %.
  (Una primera pasada daba 0,21 % a los 2,5 s en P, por la porción cortada en el plano cerca: se endureció la máscara y se
  volvieron a renderizar las cuatro.)
- `comparacion_0_5s.jpg`: feed, P y M en 0 / 0,5 / 1 / 1,5 / 2 / 2,5 / 3 / 3,5 / 4 / 5 s.
- **P = M desde la escena 2** (`control.json`, diferencia media de píxeles en 7 instantes): largas, 0,0 en todos; cortas,
  0,0 desde 12,5 s y 0,2–0,3 a 7,0 y 9,5 s (ruido de compresión H.264 de los fotogramas que se codifican con referencia al
  arranque, como en el arroz).
- **Masterizado:** copia literal de `dia19_merluza_salsa_verde/master.py` (≈ −14 LUFS, pico real ≤ −1 dBTP): las cuatro a
  −14,1 LUFS; pico −1,8 / −1,6 / −1,8 / −1,8 dBTP (P corta / P larga / M corta / M larga).

## Miniaturas (fotograma 0 sin texto, 150 px de ancho)

- `miniatura_P.png`: el cochinillo dorado con burbujas en su fuente y la porción cortada delante enseñando la carne. Se lee
  «cochinillo / asado» a 150 px y da hambre.
- `miniatura_M.png`: mano con brocha sobre un cochinillo rosado, aún sin dorar, en la fuente. Se reconoce el cochinillo,
  pero crudo apetece mucho menos: **es la más floja** (y lo esperable: el plato terminado es la variable).
- Punto flojo de las dos: el tercio de arriba queda vacío (ahí va el rótulo, que la miniatura no lleva).

## Pie

`pie.txt`, uno para las cuatro (1.291 caracteres): gancho del feed, ingredientes con las cantidades del pie del feed,
8 pasos resumidos, «Por qué», la atribución ya verificada en el pie del feed (el gesto del Mesón de Cándido, receta
compartida en ¡HOLA!), guardar y mandar, y los 5 hashtags del feed. Sin la línea de la serie ni fechas.

## Cómo se reconstruye

```bash
cd recetas/dia21_cochinillo_asado/prueba_2x2/fuente
python3 construir.py P corta /ruta/P_corta --voz-seca      # caracteres que se gastarían (0)
python3 construir.py P corta /ruta/P_corta --boceto 0,1,2  # fotogramas sueltos
python3 construir.py P corta /ruta/P_corta                 # render + master -> ../cochinillo_P_corta.mp4 (P|M × corta|larga)
node miniatura.cjs /ruta/P_corta/build/data.json ../miniatura_P.png
python3 control.py ../control 6.537
```

- Variantes y listas de escenas en `variantes.json`; ilustraciones del arranque en `arranque_extra.js` (se añade detrás
  de `../custom.js`). Música propia del cochinillo (`../../music.py`), ajustada a cada duración. Masterizado: copia
  literal de `../../../dia19_merluza_salsa_verde/master.py`.
