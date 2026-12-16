# Solomillo Wellington: test 2×2, arranque × duración (reels de prueba)

Cuatro versiones del reel del feed del Wellington (formato largo) para un test de reels de prueba. Las ve gente que no
sigue la cuenta y pueden salir cualquier día: **sin fechas, sin «Día N», sin «mañana» y sin «Nochebuena»**. Dos variables
cruzadas:

- **Arranque** (método de `../../extra17_arroz_caldoso/prueba_arranque/`): **P** = el plato terminado en el fotograma 0;
  **M** = una mano haciendo el gesto clave en el fotograma 0. P y M llevan **el mismo rótulo, el mismo subtítulo y la misma
  frase de voz** (la toma del gancho del feed, sin tocar); solo cambia la ilustración y los efectos de la escena 1.
- **Duración** (método de `../../extra18_besugo_horno/prueba_duracion/` y `../../dia19_merluza_salsa_verde/prueba_duracion/`):
  **corta** ≈ 41,5 s (pasos clave + plato) y **larga** ≈ 117,4 s (la del feed). Las tomas de voz se reutilizan enteras o en
  trozos de frases enteras; no hay voz nueva.

No se ha tocado nada fuera de esta subcarpeta.

| | Feed | P corta | M corta | P larga | M larga |
|---|---|---|---|---|---|
| Fichero | `../dia20_solomillo_wellington.mp4` | `wellington_P_corta.mp4` | `wellington_M_corta.mp4` | `wellington_P_larga.mp4` | `wellington_M_larga.mp4` |
| Duración | 119,53 s | **41,50 s** | **41,50 s** | **117,37 s** | **117,37 s** |
| Escenas | 13 | 6 | 6 | 13 | 13 |
| Pasos numerados | 8 | 5 | 5 | 8 | 8 |
| Voz desde | 0,05 s | 0,00 s | 0,00 s | 0,00 s | 0,00 s |
| Primer corte | ≈ 7,4 s (cambio de escena) | **1,5 s** | **1,6 s** | **1,5 s** | **1,6 s** |
| Plato terminado visible | 0,00 s | **0,00 s** | **3,40 s** | **0,00 s** | **3,40 s** |
| Sonoridad / pico real | −14,1 LUFS / −1,9 dBTP | **−14,0 / −1,9** | **−14,0 / −2,0** | **−14,1 / −1,9** | **−14,1 / −2,0** |
| Bordes (máx., cada 0,5 s) | 0 % | **0 %** | **0 %** | **0 %** | **0 %** |
| Formato | | 1080×1920, 30 fps, AAC 192k | ídem | ídem | ídem |

## El arranque (escena 1, 0–7,45 s, igual en corta y larga)

Común a P y M (y distinto del feed en lo visual):

| | Feed | P y M |
|---|---|---|
| Distintivo | «Día 20 · 24 recetas de Navidad» | **«Recetas de Navidad»** |
| Rótulo | El Wellington / *de Gordon Ramsay* · «el hojaldre que no se empapa» | igual |
| Frase (voz) | «El Wellington de Gordon Ramsay, con su receta, y un hojaldre que no se empapa: hay que quitar el agua antes de envolver.» (toma `voz/01`, 6,97 s) | igual: **la misma toma**, desde 0,00 s (`hookLead` 0) |
| Plano | Wellington de lado sobre la tabla con dos rodajas pequeñas en el extremo; quieto (diferencia 1→2 s: 1,7) | nuevo, ver abajo |

### Fotograma 0

- **P · plato terminado (plano nuevo, distinto del feed):** el Wellington **en tres cuartos** sobre la tabla, con greca y
  brillo de yema, y delante **una rodaja grande de pie, girada en tres cuartos**, que llena casi la mitad del ancho y enseña
  todas las capas: **hojaldre dorado laminado** (con canto y brillo), **el jamón**, **la duxelles** oscura con grano, la
  costra sellada y el **centro rosado y jugoso** con brillos y una gota de jugo que resbala; vapor encima.
  - 0–1,5 s: la rodaja se separa del tronco y gira hacia la cámara; la cámara se acerca (×1,00 → ×1,04).
  - **1,5 s, corte** a un plano de detalle: la rodaja llena el ancho (capas, jugo y brillo en grande), con acercamiento lento.
  - **3,4 s, corte** al plano común (el Wellington con la rodaja delante), igual que en M.
- **M · la mano:** **dos manos enrollan el solomillo en el jamón con el film**: el rulo (jamón con vetas de grasa, dentro
  del film) avanza sobre la capa de jamón y duxelles, que va desapareciendo; los brazos entran desde abajo y se desvanecen.
  - **1,6 s, corte** a otra mano que **pinta y sella el hojaldre con la yema**: la brocha recorre el Wellington crudo y lo
    deja amarillo y brillante; al lado, el cuenco de yema.
  - **3,40 s, corte al plato terminado** (el plano común), mientras la voz dice «…y un hojaldre que no se empapa».
- **Desde 3,4 s, P y M muestran el mismo plano** (misma función del tiempo: cámara, vapor, brillos y gota coinciden).
- Diferencia media de píxeles (escala 0–255, `control/control.json`):

| | 0→1 s | 1→2 s | 0→2 s |
|---|---|---|---|
| Feed | 6,7 | 1,7 | 7,6 |
| P | 16,2 | 20,1 | 24,0 |
| M | 28,0 | 28,0 | 41,7 |

- Efectos: P, *whoosh* y cuchillo al empezar, *whoosh* en los cortes de 1,5 y 3,4 s; M, *whoosh*, dos *pop* (el rulo, la
  brocha) y *whoosh* en los cortes de 1,6 y 3,4 s.
- Aleatoriedad: la semilla se guarda al entrar en el arranque y se restaura al salir; en el render el arranque no usa
  `rnd()`. Por eso, a partir de la escena 2, **P y M son idénticas** en cada duración: diferencia media de píxeles **0,0**
  en los mp4 a 15, 20, 30 y 40 s (cortas) y a 30, 60, 90 y 115 s (largas). Entre 7,5 y ≈ 10 s sale 0,1–0,2: es ruido de
  compresión H.264 (fotogramas codificados con referencia al arranque) y desaparece en el siguiente fotograma clave. La
  música es la misma (wav idénticos) y los efectos solo cambian en la escena 1.

## Qué escenas quedan en cada duración

Escenas del feed: 1 gancho · 2 ingredientes · 3 «Primero, el truco» (fuera el agua) · 4 víspera en film · 5 sellar ·
6 duxelles · 7 hojaldre en frío · 8 jamón y duxelles · 9 enrolla y enfría · 10 hojaldre y yema · 11 al horno ·
12 resumen · 13 cierre.

| Escena del feed | Corta (41,5 s) | Larga (117,4 s) |
|---|---|---|
| 1 gancho | arranque P o M, voz del feed | ídem |
| 2 ingredientes | — | entera |
| 3 el truco | — | entera |
| 4 víspera en film | — | entera |
| 5 sellar | — (en un chip de la escena 9: «sellada 30–60 s, fría») | entera |
| 6 duxelles | trozo: «Cuando suelten el jugo, unos diez minutos a fuego fuerte, hasta que no quede agua.» | entera |
| 7 hojaldre en frío | — | entera |
| 8 jamón y duxelles | entera: «Sobre film, cuatro lonchas de jamón de Parma, un poco montadas, y encima, la mitad de la duxelles.» | entera |
| 9 enrolla y enfría | trozo: «Salpimienta la carne, ponla encima y enróllala con el film.» · chips «sellada 30–60 s, fría», «cerrado como un caramelo», «30 min como mínimo» | entera |
| 10 hojaldre y yema | trozo: «Quita el film, envuelve la carne, recorta y vuelve a pintar.» (chips del feed: «2 yemas + agua y sal», «30 min más, tapado») | entera |
| 11 al horno | trozo: «Marca el hojaldre sin cortarlo, pinta otra vez y al horno a doscientos grados, de quince a veinte minutos, hasta que se dore. Reposa diez minutos antes de cortar.» | entera |
| 12 resumen | — | entera (no tiene fechas: «Aquí lo tienes todo, y la salsa de vino tinto, en la descripción. Guarda el vídeo.») |
| 13 cierre | — | trozo: «Mándaselo a quien dice que el Wellington es muy difícil.» (fuera «Y mañana, otra receta de Navidad.») |

- **La corta sigue siendo una receta que se entiende:** el gancho promete quitar el agua → la duxelles a fuego fuerte
  hasta que no quede agua (chips: 500 g muy picadas, 10 min) → jamón y duxelles sobre film → la carne (sellada, en chip)
  encima, enrollada y cerrada como un caramelo, a la nevera → envolver en hojaldre con yema → horno a 200 °C 15–20 min,
  reposo de 10 min y el corte rosa (la ilustración del horno acaba en el Wellington cortado). El resto, en el pie.
- Solo cambia texto en pantalla en la escena 9 de la corta (chips, porque falta la escena de sellar). La numeración
  «Paso N de M» la recalcula el motor: 5 pasos en la corta y 8 en la larga.
- Los trozos se cortan en el punto más silencioso (ventanas de 10 ms) del hueco entre dos palabras, con fundidos de
  12 ms (`fuente/recorte.py`, copia del de la merluza). Cada trozo guarda en su `.json` de qué toma sale y en qué segundos
  (p. ej. duxelles: `06.mp3`, 6,655–11,303 s; cierre: `13.mp3`, 0–2,875 s, cortado en el silencio de 2,76–2,90 s).
- La corta y la larga acaban sin fecha: la corta en «Al horno, *a 200 °C*» con el corte; la larga en «¡Que *aproveche*!»
  con «Mándaselo a quien dice que el Wellington es muy difícil».

## Voz (ElevenLabs)

- Gloria (`HIboPuuVSCxtUQGPBv0v`), tomas del feed (ya tratadas con `../tempo.py`). **Ninguna toma nueva**: la del gancho es
  `voz/01` tal cual; las demás, enteras o en trozos de frases enteras.
- `construir.py P|M corta|larga … --voz-seca` (pasa `build.py --voz-seca`) antes de renderizar: **«se gastarían 0
  caracteres»** en las cuatro. En `construir.py`, `tts()` está sustituida: si faltara una toma, se para en vez de llamar a
  la API.
- **Caracteres de ElevenLabs gastados: 0.**

## Control de calidad (`control/`)

- `fotogramas_<versión>.jpg`: fotogramas de 0, 1 y 2 s y uno cada 5 s.
- `bordes_<versión>.jpg` y `control.json`: un fotograma cada 0,5 s (83 en las cortas, 235 en las largas); banda de 24 px
  por lado; proporción de píxeles de contenido (fondo verde oscuro: cálido y claro, o muy claro). Además, el arranque se
  revisa cada 0,1 s (0–7,5 s). Resultado en la tabla de arriba.
  - En el primer render de M, la mano de la brocha asomaba por el borde izquierdo a 1,9 s (2,1 %) y las vetas del rulo a
    1,5 s (0,1 %): se cambió el giro de la brocha (inclinada a la derecha, recorrido hasta x = 640) y se recortaron las
    vetas a la forma del rulo; después, revisado en bocetos cada 0,05 s de 0 a 7,5 s: 0 %. M se volvió a renderizar.
- `comparacion_0_5s.jpg`: feed, P corta, M corta, P larga y M larga cada 0,5 s de 0 a 5 s.
- **Masterizado:** copia literal de `../../dia19_merluza_salsa_verde/master.py` (≈ −14 LUFS, pico real ≤ −1 dBTP).
- Comprobado en los `receta.json` de las cuatro: ningún «Nochebuena», «mañana» ni «Día N» en rótulos, chips ni voces
  («toda la noche» es el paso de la víspera: la carne en film en la nevera).

## Miniaturas (fotograma 0 sin texto, 150 px de ancho)

- `miniatura_P.png`: el Wellington con la rodaja delante; a 150 px se leen la greca dorada y la rodaja con sus anillos
  (hojaldre, duxelles oscura, centro rosa). Dice «Wellington» y da hambre. Punto flojo: el tercio de arriba queda vacío
  (es el sitio del rótulo).
- `miniatura_M.png`: manos que enrollan un rulo de jamón sobre una capa de jamón y duxelles, en film. Se lee «jamón y
  manos»: **no dice qué plato es** (es la variable: el plato entra a los 3,4 s) y apetece menos. **Es la más floja.**

## Pie

`pie.txt`, uno para las cuatro (1.484 caracteres): gancho del feed, ingredientes con las cantidades del pie del feed,
los 8 pasos resumidos, la salsa de vino tinto de su receta (la larga la anuncia «en la descripción»), «Mándaselo…»,
«Guarda la receta» y los 5 hashtags del feed. Sin fechas y sin la línea «Mañana, día 21 de 24 recetas de Navidad».
Atribución: solo la del pie del feed, ya verificada allí (Gordon Ramsay, su receta publicada; ver `../publicacion.md`).

## Cómo se reconstruye

```bash
cd recetas/dia20_solomillo_wellington/prueba_2x2/fuente
python3 construir.py P corta /ruta/trabajo_Pc --voz-seca        # caracteres que se gastarían (0)
python3 construir.py P corta /ruta/trabajo_Pc --boceto 0,1,2,3.5 # fotogramas sueltos
python3 construir.py P corta /ruta/trabajo_Pc                    # render + master -> ../wellington_P_corta.mp4
node miniatura.cjs /ruta/trabajo_Pc/build/data.json ../miniatura_P.png
python3 control.py ../control
```

- `variantes.json`: `_comun` (distintivo, `hookLead` 0), `P` y `M` (ilustración y efectos de la escena 1) y `corta` y
  `larga` (lista de escenas del feed, con el trozo de voz y los cambios de texto cuando los hay).
- `arranque_extra.js`: los dos arranques (`ILL.wlP`, `ILL.wlM`) y el plano común `platoWL`; se añade detrás de
  `../../custom.js`.
- Render de las cuatro: unos 10 min con dos en paralelo. Un render largo supera los 10 min si se lanza con los demás: en
  esta sesión el masterizado de las largas se hizo a mano con el mismo `master.py` (mismo resultado que `construir.py`).
