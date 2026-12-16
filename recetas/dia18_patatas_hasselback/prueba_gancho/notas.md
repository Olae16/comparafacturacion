# Patatas Hasselback — prueba de gancho (reels de prueba)

Tres variantes del reel del feed de las patatas Hasselback (formato corto) para un test de reels de prueba. Las ve gente
que no sigue la cuenta y pueden salir cualquier día: **sin fechas, sin «Día N», sin «mañana» y sin «Nochebuena»**.
Las tres son **idénticas desde la escena 2**. Solo cambia el gancho, como paquete: rótulo, frase de voz, plano y
movimiento de la escena 1. No se ha tocado nada fuera de esta subcarpeta. Método: el de las vieiras y el bacalao
(`dia15_vieiras_gratinadas/prueba_gancho/`, `dia16_bacalao_confitado/prueba_gancho/`).

| | Feed | A · sensorial | B · error | C · cifra |
|---|---|---|---|---|
| Fichero | `../dia18_patatas_hasselback.mp4` | `hasselback_A.mp4` | `hasselback_B.mp4` | `hasselback_C.mp4` |
| Distintivo | «Día 18 · 24 recetas de Navidad» | «Recetas de Navidad» | ídem | ídem |
| Rótulo | La guarnición que roba / *el protagonismo* | **Crujientes por fuera, / *tiernas por dentro*** | **El error que las / deja *en rodajas*** | ***200 °C* / y 2 palillos** |
| Píldora | Patatas Hasselback | ídem | ídem | ídem |
| Frase (voz) | «La guarnición que roba el protagonismo.» | **«Crujientes por fuera, tiernas por dentro.»** | **«El error que las deja en rodajas.»** | **«Doscientos grados y dos palillos.»** |
| Voz desde | 0,00 s | 0,00 s | 0,00 s | 0,00 s |
| Primer corte | 2,50 s | **2,66 s** | **2,14 s** | **2,32 s** |
| Duración | 46,13 s | **46,30 s** | **45,80 s** | **45,97 s** |
| Sonoridad / pico real | −13,9 LUFS / −2,0 dBTP | **−14,1 / −2,0** | **−14,1 / −2,0** | **−14,1 / −1,9** |
| Formato | | 1080×1920, 30 fps, AAC 192k | ídem | ídem |

## Qué cambia en los primeros 3 s

- **Feed:** la fuente con tres patatas de lado, la cuchara que vierte mantequilla y sal que cae. Zum suave.
- **A · sensorial: macro de una sola patata dorada en el plato.**
  - Cámara: acercamiento continuo (×1,00 → ×1,12) con un barrido lateral y un giro mínimo.
  - 0–0,42 s: el cuchillo baja y la parte por la mitad; cruje (dos `crunch`) y saltan migas tostadas.
  - 0,45–1,05 s: las dos mitades se separan y se ve la miga: blanca, tierna y humeante, con el borde tostado.
  - 1,05–2,2 s: cae una nuez de mantequilla en la abertura y se funde; gotas por la miga; las mitades se abren un poco más.
  - 0 s patata entera con el cuchillo arriba; 1 s abierta en dos; 2 s abierta del todo, con la mantequilla fundiéndose.
- **B · error: la patata en la bandeja, de cerca** (bandeja de horno; el feed arranca en una fuente de servir).
  - Cámara: acercamiento ×1,08 que acompaña la subida, y un giro de +1° a −1°.
  - 0–0,45 s: la espátula entra por debajo.
  - 0,45–0,95 s: la levanta.
  - 0,95–1,6 s: como estaba cortada hasta abajo, las láminas se sueltan y caen sobre la bandeja en rodajas, como fichas
    de dominó. A 1,5 s aparece una ✗ roja (sin texto) a la derecha, lejos del rótulo.
  - 0 s patata dorada entera; 1 s en el aire; 2 s en rodajas con la ✗.
- **C · cifra: dos planos.**
  - 0–1,15 s: la bandeja recién salida del horno, con el resplandor naranja detrás. En ella, dos patatas Hasselback
    grandes en tres cuartos, vistas desde la punta. Se ven las láminas abiertas en acordeón, con el borde tostado y
    crujiente, la cara de cada lámina tierna y clara, brillo de mantequilla entre láminas, escamas de sal, romero y vapor.
    - La cámara se acerca a la de delante (×1,00 → ×1,16) con un giro de −1,5° a +1,5°.
    - Las láminas se abren un poco más y el resplandor se apaga.
    - Ninguna cifra en la ilustración: «200 °C» va en el rótulo.
    - Rehecho a petición: la primera versión arrancaba dentro del horno, con tres patatas pequeñas de lado, y era la
      miniatura más floja.
  - 1,1–1,3 s: barrido lateral.
  - 1,28–2,3 s: la patata cruda entre dos palillos, de lado y más cerca que en la escena 2; el cuchillo da cinco
    cortes rápidos y en cada uno se para en el palillo (destello). La cámara acompaña hacia la izquierda (×1,04 → ×1,10).
  - 0 s las dos patatas en la bandeja; 1 s la de delante muy cerca, humeante; 2 s cortes entre los palillos.

Diferencia media de píxeles entre fotogramas (escala 0–255, `control/control.json`):

| | 0→1 s | 1→2 s |
|---|---|---|
| Feed | 14,0 | 12,8 |
| A | 16,1 | 12,7 |
| B | 21,2 | 19,6 |
| C | 20,3 | 20,4 (a los 2 s ya es el plano de los palillos) |

## Escena 2 y siguientes (iguales en A, B y C)

- **Escena 2, neutra; no se ha regenerado nada.** Voz «Patatas Hasselback. El truco: cortar sin llegar al fondo.» y
  rótulo «El truco / Corta sin llegar al fondo».
  - No repite ni contesta a un gancho más que a otro:
    - no dice «crujiente» ni «tierna» (A);
    - no dice «error» ni «rodajas» (B; el distintivo «El error» y «se te desarma en rodajas» están en la escena 4, la misma en las tres);
    - no da cifras (C; «2 palillos» es la escena 3 y «200 °C» la 7).
  - Abre con el nombre del plato, que ninguno de los tres ganchos dice en voz. Le viene bien a los tres por igual.
- **Cierre:** «Guárdala para *Nochebuena*» pasa a «Guárdala para *la próxima cena*». El texto pequeño «Síguenos: mañana, el día 19»
  pasa a «Síguenos: más recetas de Navidad». Solo cambia el texto en pantalla: la voz es la misma («Guarda el vídeo: las
  cantidades, en la descripción.»).
- **Borde (ya pasaba en el feed):** en «Láminas finas, con piel» (escena 5) la etiqueta PIEL tocaba el borde derecho.
  En las variantes se desplaza 60 px a la izquierda.
- **Escenas 2–10:** voz, música y efectos iguales al feed, con sus mp3 sin regenerar. Todo lo que va detrás del gancho
  empieza 0,16 s más tarde (A) o 0,37 s (B) y 0,18 s (C) antes que en el feed.
- Comprobado en los receta.json de las tres: ningún «Nochebuena», «mañana» ni «Día N» en rótulos, chips ni voces.

## Voz (ElevenLabs)

- Laura López (`yiWEefwu5z3DQCM79clN`), `eleven_multilingual_v2`, los mismos ajustes que el feed (`stability` 0,45,
  `similarity_boost` 0,8, `style` 0,3, `speaker_boost`, `speed` 1,1). Texto siguiente: el de la escena 2, como en el feed.
- **Voz seca antes de gastar** (`construir.py X … --voz-seca`): A 41, B 33, C 33 caracteres.
- **Caracteres gastados: 107** (A 41, B 33, C 33), una sola toma por variante y ninguna descartada. Coincide con la voz seca.
- Prueba de besugo del mismo encargo: 30 caracteres (ver `../../extra18_besugo_horno/prueba_duracion/notas.md`).
  **Total de los dos tests: 137 de 300.**

## Coherencia con la receta

- **A:** «crujientes por fuera y tiernas por dentro» es el «por qué funciona» del pie original (la grasa que entra en
  los cortes tuesta cada borde). El vídeo lo cumple en la escena 9: bordes crujientes, y el cuchillo entra sin esfuerzo.
- **B:** el error es el de la escena 4 («Si cortas hasta abajo, se te desarma en rodajas»), y el truco que lo evita, el
  de las escenas 2–3 (cortar sin llegar al fondo, con dos palillos como tope).
- **C:** 200 °C (escena 7) y 2 palillos (escena 3) son las dos cifras del vídeo y del pie.

## Control de calidad (`control/`)

- `fotogramas_A..C.jpg`: fotogramas de 0, 1 y 2 s y uno cada 5 s.
- `bordes_A..C.jpg` y `control.json`: un fotograma cada 0,5 s. En una banda de 24 px por lado se mide qué parte es
  contenido y no fondo. Resultado: **0 % en las tres, en todo el vídeo.** El feed llega al 14,3 % a los 2 s, por la
  fuente del gancho.
  - La primera versión de A llegaba al 9,4 % a los 2,5 s: las mitades abiertas y el zum la llevaban hasta los bordes.
    Se redujo la patata (×1,22 → ×1,12), la separación y el zum (×1,14 → ×1,12).
  - B y C llegaban al 0,2 % hacia los 20,5 s por la etiqueta PIEL del feed (ver arriba).
- `comparacion_0_3s.jpg`: feed, A, B y C en 0 / 0,5 / 1 / 1,5 / 2 / 2,5 / 3 s.
- **Cifras:** las de C están en el rótulo, en Inter 800 de unos 120 px, sin nada animado encima. Ninguna ilustración del
  gancho pasa por encima del título ni de la píldora.
- **Masterizado:** copia literal de `dia19_merluza_salsa_verde/master.py` (≈ −14 LUFS, pico real ≤ −1 dBTP).

## Miniaturas (fotograma 0 sin texto, 150 px de ancho)

- `miniatura_A.png`: una patata dorada en abanico en el plato, con romero y el cuchillo encima. Se lee Hasselback al
  momento.
- `miniatura_B.png`: la patata dorada en la bandeja, con vapor. La más limpia de las tres.
- `miniatura_C.png` (rehecha): dos patatas Hasselback grandes en tres cuartos sobre la bandeja, con las láminas abiertas,
  el borde tostado, la cara clara y tierna, brillo, romero y vapor. Es la que más superficie de comida enseña de las tres.
  La primera versión (tres patatas pequeñas dentro del horno) era la más floja.

## Pies

`pie_A..C.txt` (939–948 caracteres):
- empiezan por el gancho de la variante y una línea que lo explica;
- siguen los ingredientes con las cantidades del pie original, el paso a paso en 5 pasos y «Guarda la receta para la
  próxima cena»;
- terminan con los 5 hashtags del original;
- sin fechas y sin la línea de la serie.

## Cómo se reconstruye

```bash
cd recetas/dia18_patatas_hasselback/prueba_gancho/fuente
python3 construir.py A /ruta/de/trabajo_A --voz-seca     # qué se generaría y cuántos caracteres
python3 construir.py A /ruta/de/trabajo_A                # reutiliza fuente/voz_A/01.mp3 (no gasta caracteres)
python3 construir.py A /ruta/de/trabajo_A --boceto 0,1,2 # fotogramas sueltos, sin voz ni render completo
cp /ruta/de/trabajo_A/dia18_patatas_hasselback.mp4 ../hasselback_A.mp4
node miniatura.cjs /ruta/de/trabajo_A/build/data.json ../miniatura_A.png
python3 control.py ../control
```

Los ganchos están en `variantes.json`: el bloque `_comun` lleva lo que cambia igual en las tres (el cierre). Las
ilustraciones nuevas y el arreglo de la etiqueta PIEL están en `gancho_extra.js`.
