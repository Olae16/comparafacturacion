# Día 16 · Bacalao confitado — prueba de gancho (reels de prueba)

Cuatro variantes del reel del feed del bacalao confitado (formato corto) para un test de reels de prueba. Las ve gente
que no sigue la cuenta y pueden salir cualquier día: **sin fechas, sin «Día N», sin «mañana» y sin «Nochebuena»**.
Las cuatro son **idénticas desde la escena 2**. Solo cambia el gancho, como paquete: rótulo, frase de voz, plano y
movimiento de la escena 1. No se ha tocado nada fuera de esta subcarpeta. Método: el mismo que el de las vieiras
(`dia15_vieiras_gratinadas/prueba_gancho/`).

| | Feed | A · sensorial | B · error | C · cifra | D · pregunta |
|---|---|---|---|---|---|
| Fichero | `../dia16_bacalao_confitado.mp4` | `bacalao_A_sensorial.mp4` | `bacalao_B_error.mp4` | `bacalao_C_cifra.mp4` | `bacalao_D_pregunta.mp4` |
| Distintivo | «Día 16 · 24 recetas de Navidad» | «Recetas de Navidad» | ídem | ídem | ídem |
| Rótulo | Se abre / *en lascas* | **Lascas / *jugosas*** | **El error que / lo deja *seco*** | ***65 °C* / 10 min** | **¿Por qué no se / *abre en lascas*?** |
| Píldora | aceite a 65 °C · 10 min | bacalao confitado | bacalao confitado | bacalao confitado | bacalao confitado |
| Frase (voz) | «Bacalao confitado que se abre en lascas.» | **«Mira qué lascas tan jugosas.»** | **«El error que deja el bacalao seco.»** | **«Sesenta y cinco grados, diez minutos.»** | **«¿Por qué tu bacalao no se abre en lascas?»** |
| Voz desde | 0,00 s | 0,00 s | 0,00 s | 0,00 s | 0,00 s |
| Primer corte | 2,84 s | **2,14 s** | **2,14 s** | **2,68 s** | **2,42 s** |
| Duración | 44,10 s | **43,41 s** | **43,41 s** | **43,93 s** | **43,70 s** |
| Sonoridad / pico real | −15,2 LUFS / −1,2 dBTP | **−14,2 / −1,8** | **−14,1 / −1,9** | **−14,1 / −1,8** | **−14,1 / −1,8** |
| Formato | | 1080×1920, 30 fps, AAC 192k | ídem | ídem | ídem |

## Qué cambia en los primeros 3 s

- **Feed:** plano general del plato de lado, con el lomo de cinco lascas, el tenedor clavado y el hilo de aceite
  desde la botella. Zum casi imperceptible: los fotogramas de 1 s y 2 s se parecen mucho (diferencia 6,3).
- **A · sensorial: macro de un solo lomo de cuatro lascas**, enorme, sin botella.
  - Cámara: acercamiento continuo (×1,00 → ×1,10) con un barrido lateral y un leve giro.
  - 0–0,55 s: el tenedor baja y presiona.
  - 0,5–1,3 s: las lascas se abren en abanico y brilla el aceite.
  - 1,15–2,1 s: el tenedor levanta una lasca de la que gotea aceite, mientras sale vapor.
  - 0 s lomo cerrado con el tenedor arriba; 1 s abierto; 2 s lasca en el aire.
- **B · error: picado sobre el cazo** (vista desde arriba, que no sale en ningún otro momento del vídeo).
  - Cámara: giro de −3° a +3° y acercamiento ×1,08.
  - 0 s: dos lomos blancos en aceite dorado y quieto, con ajo y guindilla.
  - Desde 0,25 s: el aceite rompe a hervir (burbujas, salpicaduras, resplandor naranja de la llama).
  - 0,7–2,1 s: el bacalao se dora por fuera, se encoge y se agrieta.
  - 0 s calma; 1 s hirviendo; 2 s bacalao frito y seco.
- **C · cifra: plano lateral muy cerrado, dentro del aceite** (un recipiente de paredes de cristal que llena el encuadre).
  - Cámara: baja con el pescado (inclinación) y se acerca ×1,03 → ×1,10.
  - 0–1,0 s: el lomo entra en el aceite; ondas, unas gotas y ninguna burbuja.
  - A la vez, la aguja de un termómetro de esfera sube de frío a su zona dorada (sin números; las cifras están en
    el rótulo), y la aguja de un reloj da la vuelta mientras su arco se llena.
  - 0 s lomo a medio entrar; 1 s sumergido; 2 s reposando con el reloj avanzado.
- **D · pregunta: duelo de dos platos.** A la izquierda, un lomo frito (dorado oscuro, encogido); a la derecha, uno
  confitado.
  - Cámara: barrido lateral de izquierda a derecha (del malo al bueno) y acercamiento ×1,05.
  - 0–0,5 s: bajan dos tenedores a la vez.
  - 0,55–1,45 s: el frito tiembla, no se abre y suelta migas secas; el confitado se abre en lascas con aceite y vapor.
  - Hacia 1,3 s aparecen una ✗ roja y un ✓ dorado, sin texto y debajo de los platos.

Diferencia media de píxeles entre fotogramas (escala 0–255, `control/control.json`):

| | 0→1 s | 1→2 s |
|---|---|---|
| Feed | 13,8 | 6,3 |
| A | 13,3 | 15,7 |
| B | 10,3 | 13,9 |
| C | 21,7 | 13,8 |
| D | 9,1 | 7,7 |

D es la más baja porque los dos platos se quedan en su sitio. Aun así, los tres momentos se distinguen: tenedores
arriba, abriéndose, y las marcas ✗ / ✓.

## Escena 2 y siguientes (iguales en A, B, C y D)

- **Escena 2, neutralizada solo en el rótulo:** el distintivo «El error» pasa a **«Cuidado»**. El título «Si
  burbujea, lo estás friendo», el cazo y el termómetro no cambian.
- **Aviso: la voz de la escena 2 sigue favoreciendo a B.** Dice «El error: el aceite demasiado caliente. Si burbujea,
  lo estás friendo, y queda seco.», y los subtítulos lo repiten: «El error…». Responde casi palabra por palabra
  al gancho de B («El error que deja el bacalao seco»). Para A, C y D sigue teniendo sentido (D la recibe como
  respuesta a su pregunta), pero B gana coherencia inmediata. Neutralizarlo pide voz nueva («Cuidado: el aceite
  demasiado caliente…»). No se ha hecho, como se pidió.
- **Cierre:** «Guárdalo para *Nochebuena*» pasa a «Guárdalo para *la próxima cena*». Solo cambia el texto en
  pantalla; la voz es la misma.
- **Borde:** en «¿Está listo?» (escena 8), el mango del tenedor salía por el borde derecho. Ya pasaba en el feed.
  En las variantes, el mango se acorta de 320 a 170 unidades. Nada más cambia en esa escena.
- Todo lo demás (escenas 2–9, voz, música, efectos y subtítulos) es igual al feed. Los mp3 de las escenas 2–9 son
  los del feed, sin regenerar. Como las frases nuevas son más cortas, todo lo que va detrás empieza 0,70 s (A y B),
  0,16 s (C) o 0,42 s (D) antes.

## Voz (ElevenLabs)

- Javi Rojas (`aYbngTsp5kp0sibI3Z0T`), `eleven_multilingual_v2`, con los mismos ajustes que el feed: `stability`
  0,45, `similarity_boost` 0,8, `style` 0,3, `speaker_boost` y `speed` 1,1. Como texto siguiente se da el de la
  escena 2, igual que en el feed.
- **Caracteres gastados: 228 en total.**
  - Frases definitivas, 140: A 28, B 34, C 37, D 41.
  - Dos primeras versiones descartadas porque retrasaban el primer corte a más de 3 s, 88:
    - A: «Así se abre un bacalao jugoso: en lascas.» (41 caracteres, 3,24 s, corte a 3,39 s).
    - C: «Bacalao a sesenta y cinco grados, diez minutos.» (47 caracteres, 2,93 s, corte a 3,08 s).

    Están en `fuente/voz_descartadas/`.

## Coherencia con la receta

- **A:** «Lascas jugosas» es la promesa del plato. La cumplen el porqué (lo que une las lascas se funde y el jugo se
  queda dentro) y la señal de punto (las lascas se separan solas al presionar).
- **B:** el error es el mismo que nombra la escena 2: aceite demasiado caliente, que fríe el pescado y lo deja seco
  (pie: «se fríe, se encoge y queda seco»).
- **C:** 65 °C y 10 minutos son las cifras del vídeo (escenas 3 y 7). El pie da el margen real: 65–70 °C y 10–12 min
  según el grosor. Por eso la esfera marca una zona y no un número exacto.
- **D:** la pregunta la responde la escena 2 (el aceite que burbujea), y la escena 8 enseña cómo se ve cuando sí
  se abre.

## Control de calidad (`control/`)

- `fotogramas_A..D.jpg`: fotogramas de 0, 1 y 2 s y uno cada 5 s.
- `bordes_A..D.jpg` y `control.json`: un fotograma cada 0,5 s. En una banda de 24 px por lado se mide qué parte es
  contenido y no fondo. Resultado: **0 % en las cuatro, en todo el vídeo.** El feed llega al 4,9 % a los 2,5 s, por
  el plato del gancho (1040 px de ancho), y al 1 % hacia los 38 s, por el tenedor de «¿Está listo?».
- `comparacion_0_3s.jpg`: feed, A, B, C y D en 0 / 0,5 / 1 / 1,5 / 2 / 2,5 / 3 s.
- **Cifras:** las de C están en el rótulo, en Inter 800 de unos 129 px, sin nada animado encima. Las del resto
  (65 °C, 48 h, 10 min) son las del feed, de 104–108 px. Todas se leen a 300 px. Ninguna ilustración del gancho
  pasa por encima del título ni de la píldora.
- **Masterizado:** copia literal de `dia19_merluza_salsa_verde/master.py` (≈ −14 LUFS, pico real ≤ −1 dBTP).

## Miniaturas (fotograma 0 sin texto, 150 px de ancho)

- `miniatura_A.png`: lomo grande de lascas marfil sobre aceite dorado, con vapor. Es la más apetecible.
- `miniatura_B.png`: cazo visto desde arriba con dos lomos blancos en aceite dorado, ajo y guindilla.
- `miniatura_C.png`: lomo a medio entrar en el aceite, con la esfera y el reloj. Se lee bacalao, aunque los
  instrumentos le restan algo de apetito.
- `miniatura_D.png`: los dos platos. El de la derecha se lee como bacalao jugoso; el frito, a propósito, no da hambre.

## Pies

`pie_A..D.txt` (835–864 caracteres): gancho de la variante, receta en 4 pasos con las cantidades del pie original y
5 hashtags. Sin fechas y sin la línea de la serie.

## Cómo se reconstruye

```bash
cd recetas/dia16_bacalao_confitado/prueba_gancho/fuente
python3 construir.py A /ruta/de/trabajo_A                 # o B, C, D; reutiliza fuente/voz_X/01.mp3 (no gasta caracteres)
python3 construir.py A /ruta/de/trabajo_A --boceto 0,1,2  # fotogramas sueltos, sin voz ni render completo
node miniatura.cjs /ruta/de/trabajo_A/build/data.json ../miniatura_A.png
python3 control.py ../control
```

Los ganchos están en `variantes.json`: el bloque `_comun` lleva lo que cambia igual en las cuatro. Las ilustraciones
nuevas y el arreglo del tenedor están en `gancho_extra.js`.
