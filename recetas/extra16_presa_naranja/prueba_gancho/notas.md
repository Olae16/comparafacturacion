# Presa ibérica a la naranja — prueba de gancho «T2b-presa-gancho» (reels de prueba)

Dos variantes del reel del feed de la presa ibérica a la naranja (16 dic, 20:30, **formato largo**). Las ve gente que no
sigue la cuenta y pueden salir cualquier día: **sin fechas, sin «Día N», sin «mañana», sin «Nochebuena», sin «esta
noche»**; distintivo «Recetas de Navidad». Variable: **el gancho**, como paquete (rótulo, frase de voz y plano de la
escena 1). **Desde la escena 2, A y B son idénticas.** No se ha tocado nada fuera de esta subcarpeta. Método: el del rape
y el coulant (`extra21_rape_alangostado/prueba_gancho/`, `extra19_coulant/prueba_gancho/`) para el gancho y el del
cabracho (`extra22_pastel_cabracho_arzak/prueba_2x2/`, versión larga) para la duración.

| | Feed | A · beneficio sensorial | B · error que evitar |
|---|---|---|---|
| Fichero | `../extra16_presa_naranja.mp4` | `presa_A.mp4` | `presa_B.mp4` |
| Distintivo | «Recetas de Navidad» | ídem | ídem |
| Rótulo | Presa a la naranja / *de los Hermanos Torres* | **Jugosísima, / *y con salsa que brilla*** | **El error: / *hacerlo con lomo*** |
| Píldora | la salsa empieza por un caramelo | presa ibérica a la naranja | ídem |
| Frase (voz) | «Presa ibérica a la naranja: la receta de los Hermanos Torres. Jugosísima, y con un truco: la salsa empieza por un caramelo.» | **«Jugosísima, y con una salsa de naranja que brilla.»** | **«El error del cerdo a la naranja: hacerlo con lomo.»** |
| Voz desde | 0,05 s | 0,00 s | 0,00 s |
| Primer corte | — (plano fijo 8 s) | **1,10 s** (corte a macro) | **1,12 s** (corte a la comparación) |
| Escena 2 empieza | — | 3,43 s | 3,90 s |
| Duración | 107,10 s | **107,57 s** | **108,03 s** |
| Sonoridad / pico real | −14,8 LUFS / −1,2 dBTP | **−14,2 / −1,6** | **−14,1 / −1,6** |
| Formato | | 1080×1920, 30 fps, AAC | ídem |

## Por qué estos ganchos

- **A (sensorial):** «Jugosísima» es la palabra del feed y de los Torres (DAP: la presa «queda jugosísima si se confita»);
  la salsa brillante es la del caramelo (paso 5) con el zumo y el caldo reducidos. No se dice «rosada» ni «poco hecha»
  (el feed tampoco: manda el termómetro); el rosado solo está en el dibujo, como pide el encargo.
- **B (error):** el caramelo que se quema o amarga **no lo nombra la receta** (solo dice «sin tocarlo, hasta un caramelo
  dorado»), y «presa seca» tampoco. El error que la receta sí nombra, y dos veces, es **hacerlo con lomo**: la escena 3
  («Presa, no lomo: … mucho más jugosa») y el cierre del feed («Mándaselo a quien todavía hace el cerdo a la naranja con
  lomo»). El gancho lo adelanta y la escena 3 lo paga, igual en A y B.

## La mención a los Hermanos Torres (igual en A, B y el feed)

Va en la **escena 2**, que es la escena 1 del feed: rótulo «Presa a la naranja / *de los Hermanos Torres*», su subtítulo
y la frase «Presa ibérica a la naranja: la receta de los Hermanos Torres.» **sin tocar** (es la toma del feed). El pie
empieza, tras el gancho, por la línea del feed tal cual: «Presa ibérica a la naranja, la receta de los Hermanos Torres
🍊». Ningún gancho nombra a los Torres.

## Escena 2 neutra

La toma del feed decía «… Hermanos Torres. **Jugosísima,** y con un truco: la salsa empieza por un caramelo.»
«Jugosísima» es el beneficio de A, así que **se ha quitado de la toma** (empalme de dos trozos de la misma toma, cortados
en el punto más silencioso del hueco entre palabras, fundidos de 12 ms; `construir.py`, función `empalme`). Queda
«Presa ibérica a la naranja: la receta de los Hermanos Torres. Y con un truco: la salsa empieza por un caramelo.», con la
misma voz y 0 caracteres. El truco del caramelo no favorece a ninguno (ni jugosidad ni brillo, ni lomo). No hizo falta
regenerar ninguna frase en neutro.

## Duración (formato largo)

Las 13 escenas del feed, en su orden y con sus tomas, detrás del gancho. Solo se quitan frases con fecha (trozos de
frases enteras con `recorte.py`, el del cabracho):
- Resumen: fuera «Guarda el vídeo para la cena de Navidad.» → «Aquí lo tienes todo.» (la escena dura igual, `minDur` 8).
- Cierre: fuera «Y mañana, otra receta de Navidad.» → «Mándaselo a quien todavía hace el cerdo a la naranja con lomo.»
- Comprobado en los `receta.json` de A y B: ningún «mañana», «Nochebuena», «esta noche», «Día N» ni «cena de Navidad».

Resultado: 107,57 s (A) y 108,03 s (B) frente a 107,10 s del feed. El gancho nuevo (3,4–3,9 s) compensa lo quitado
(«Jugosísima,» ≈ 0,9 s, «Guarda el vídeo…» y «Y mañana…»).

## Qué cambia en los primeros 3 s

Los dos arrancan con la presa **terminada y cortada en tres cuartos**: canto dorado de la plancha con marcas, interior
jugoso y rosado con vetas de grasa, brillo y destellos (`gCorte` en `gancho_extra.js`). El feed arranca con una fuente
vista casi desde arriba, rodajas planas en fila dentro de la salsa y una media naranja; ninguna variante repite ese plano.

- **A · plato blanco en tres cuartos, la pieza empezada detrás y cuatro rodajas gruesas en escalera** sobre la salsa.
  0 s: cuchara con salsa en alto; 0,15–1,05 s: la cuchara vierte un hilo de salsa brillante que va cubriendo los cantos
  (cordón y gota en cada rodaja); **1,10 s, corte a un macro** (×1,85 → ×2,0) de las rodajas glaseadas: la de delante se
  levanta un poco y enseña más la cara, resbala una gota de jugo, destellos.
- **B · tabla de madera en tres cuartos con la presa empezada** (cara del corte rosada a cámara) y tres rodajas
  tumbadas. 0,1–0,7 s: el cuchillo corta otra; 0,72–1,07 s: la rodaja cae hacia delante. **1,12 s, corte a la
  comparación**: rodaja de **lomo** (clara, prieta, mate, con grietas) junto a rodaja de **presa** (rosada, vetas,
  brillo, gota); ✗ al lomo (1,45 s) y ✓ a la presa (1,9 s), con las etiquetas «lomo» y «presa» debajo.
- Todo dentro de una máscara x 48–1032, y 690–1560: nada pasa por encima del rótulo ni de la píldora.

Diferencia media de píxeles entre fotogramas (escala 0–255, `control/control.json`):

| | 0→1 s | 1→2 s |
|---|---|---|
| Feed | 6,8 | 2,0 |
| A | 13,6 | 27,0 |
| B | 9,3 | 23,2 |

Fotogramas 0, 1 y 2 distintos (`control/comparacion_0_5s.jpg`): A cuchara en alto / vertiendo / macro glaseado;
B cuchillo arriba / rodaja cortada y cuchillo saliendo / comparación lomo-presa. El 0→1 de B es el más bajo (cambian el
cuchillo y la rodaja, el resto del plano queda igual).

## Voz (ElevenLabs)

- Gonzalo Varela (`XJPGNjKfwXiN0kGtutbV`), `eleven_multilingual_v2`, los ajustes del feed (stability 0,45, style 0,35,
  speed 1,08) y **atempo ×1,15 en local**, como el feed (`../retempo.py`); marcas de tiempo escaladas igual.
- **Voz seca antes de gastar** (`construir.py X … --voz-seca`): A 50, B 50 = 100.
- **Caracteres gastados: 100** (A 50, B 50). Una sola toma por frase, ninguna descartada. Coincide con la voz seca.
  Objetivo ≤ 150: cumplido. Escena 2 y siguientes: 0 caracteres (tomas del feed, recortadas o empalmadas).
- Cada gancho se generó sin texto previo y con la escena 2 como siguiente. Tomas en `fuente/voz_A/` y `fuente/voz_B/`.

## Control de calidad (`control/`)

- `fotogramas_A.jpg`, `fotogramas_B.jpg`: 0, 1, 2 s y uno cada 10 s.
- `bordes_A.jpg`, `bordes_B.jpg`, `control.json`: un fotograma cada 0,5 s, banda de 24 px por lado. **Máximo: 0 % en A y
  en B** (el feed, también 0 %).
- `comparacion_0_5s.jpg`: feed, A y B en 0–5 s.
- **A = B desde la escena 2:** diferencia media de píxeles en 10 instantes alineados con el inicio de la escena 2 de cada
  una: 0,8–1,4 (escala 0–255). No es 0 porque las luces del fondo y los destellos se mueven con el reloj absoluto del
  vídeo y B va 0,47 s por detrás; textos, ilustraciones y voces son los mismos.
- **Masterizado:** copia literal de `dia19_merluza_salsa_verde/master.py` (≈ −14 LUFS, pico real ≤ −1 dBTP).

## Miniaturas (fotograma 0 sin texto, 150 px de ancho)

- `miniatura_A.png`: la presa cortada en escalera sobre plato blanco con la salsa naranja y la cuchara encima; se lee
  «asado en rodajas con salsa» y es la más apetecible.
- `miniatura_B.png`: **la más floja.** La presa sobre la tabla, sin salsa a la vista (solo un charco pequeño), puede
  leerse como un embutido o un fiambre a 150 px; el cuchillo arriba ayuda poco.
- Punto flojo de las dos (como en el cabracho): el tercio de arriba vacío (ahí va el rótulo).

## Pies

`pie_A.txt` (1.279 caracteres) y `pie_B.txt` (1.286): el gancho de la variante y una línea que lo explica; la línea de
atribución del feed tal cual; ingredientes con las cantidades del pie del feed; 8 pasos resumidos; el porqué de la presa;
«Mándaselo…» y «Guarda la receta»; los 5 hashtags del feed. Sin fechas ni la línea de la serie («Mañana, día 17…»).

## Lo que falta / pendiente

- Nada de lo pedido queda sin hacer, terminado antes de las 06:45.
- Mejorable otra noche (no hecho): en B, más salsa a la vista en el fotograma 0 para que la miniatura no parezca embutido.

## Cómo se reconstruye

```bash
cd recetas/extra16_presa_naranja/prueba_gancho/fuente
python3 construir.py A /ruta/A --voz-seca      # caracteres que se gastarían (0 si ya está voz_A/01)
python3 construir.py A /ruta/A --boceto 0,1,2  # fotogramas sueltos
python3 construir.py A /ruta/A                 # render + master -> ../presa_A.mp4 (reutiliza voz_A/01)
node miniatura.cjs /ruta/A/build/data.json ../miniatura_A.png
python3 control.py ../control 3.428 3.898      # inicio de la escena 2 en A y en B (build/data.json)
```
