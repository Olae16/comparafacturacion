# Día 17 · Trufas de chocolate — prueba de arranque (reels de prueba)

Dos variantes del reel del feed de las trufas (17 de diciembre, 20:30, formato corto) para un test de reels de prueba.
Las ve gente que no sigue la cuenta y pueden salir cualquier día: **sin fechas, sin «Día N», sin «mañana» y sin
«Nochebuena»**. La variable es el **arranque visual** de la escena 1. P y M llevan el mismo rótulo, la misma píldora y la
misma frase de voz, y son **idénticas desde la escena 2**. No se ha tocado nada fuera de esta subcarpeta.
Método: el de las pruebas de gancho de los días 15 y 16 (`fuente/construir.py`, `variantes.json`, `arranque_extra.js`).

| | Feed | P · plato | M · mano |
|---|---|---|---|
| Fichero | `../dia17_trufas_chocolate.mp4` | `trufas_P.mp4` | `trufas_M.mp4` |
| Distintivo | «Día 17 · 24 recetas de Navidad» | «Recetas de Navidad» | «Recetas de Navidad» |
| Rótulo | Trufas de pastelería / *con 2 ingredientes* | igual | igual |
| Píldora | chocolate + nata | igual | igual |
| Frase (voz) | «Trufas de pastelería con solo dos ingredientes.» | igual (toma del feed) | igual (toma del feed) |
| Voz desde | 0,00 s | 0,00 s | 0,00 s |
| Primer corte | 2,92 s (fin de la escena 1) | **0,95 s** | **0,95 s** |
| Plato terminado visible | 0,00 s | **0,00 s** | **3,05 s** |
| Escena 2 empieza | 2,92 s | 3,90 s | 3,90 s |
| Duración | 42,80 s | **43,80 s** | **43,80 s** |
| Sonoridad / pico real | −14,8 LUFS / −1,3 dBTP | **−14,0 / −1,9** | **−14,0 / −1,9** |
| Formato | | 1080×1920, 30 fps, AAC 192k | ídem |

## Fotograma 0 y primeros segundos

- **Feed:** pirámide de trufas de frente, con una trufa grande que se parte en dos por delante, sobre el plato.
- **P · plato terminado en el fotograma 0 (plano nuevo):** plano cercano **en tres cuartos**. Delante, **media trufa con el corte
  hacia arriba**: cúpula rebozada en cacao, borde de cacao y **cara de ganache brillante** con una gota que cae por la
  cúpula. Detrás, tres trufas enteras; debajo, el plato crema con cacao espolvoreado; cae polvo de cacao. Cámara: se acerca
  (×1,00 → ×1,07) con un leve barrido.
  - 0,95 s, corte: **macro de la cara de ganache** (la media trufa llena el encuadre); el brillo se desliza y la gota baja.
  - 1,95 s, corte: **el plato completo** (pirámide de nueve trufas en tres cuartos con la media trufa delante).
- **M · la mano en el fotograma 0:** **dos manos de perfil hacen rodar una bola de ganache brillante entre las palmas**
  (bolear, el gesto clave). Caen migas.
  - 0,95 s, corte: la mano **suelta la bola en el bol de cacao**; nube de cacao al caer y empieza a rodar.
  - 1,95 s, corte: **macro de las yemas rebozando la bola** en el cacao; se va cubriendo.
  - **3,05 s, corte: el plato terminado**, el mismo plano que P tiene desde 1,95 s.
- Desde 3,05 s, P y M muestran el mismo plano; desde la escena 2 (3,90 s) son idénticas (diferencia media de píxeles 0,0
  comprobada a 4,5 s, 10 s y 30 s).
- **Por qué la escena 1 dura 3,90 s en las dos** (en el feed, 2,92 s): el plato de M tiene que aparecer entre los 3 y los
  5 s y la escena 1 tiene que acabar con el mismo plano en P y M. La voz acaba a los 2,74 s; los 1,16 s restantes van con
  música y efectos. Por eso todo lo que viene después empieza 0,98 s más tarde que en el feed.
- **Efectos** (parte del arranque): los dos tienen *whoosh* en 0, 0,95 y 1,95 s y *ding* en 3,05 s; P lleva un *crunch*
  al entrar en el macro (1,0 s) y M un *pop* cuando la bola cae en el cacao (1,3 s).

Diferencia media de píxeles entre fotogramas (escala 0–255, `control/control.json`):

| | 0→1 s | 1→2 s |
|---|---|---|
| Feed | 15,9 | 5,8 |
| P | 26,3 | 12,7 |
| M | 22,3 | 13,8 |

## Escena 2 (igual en P y M): neutra

«El truco · Doble de *chocolate* que de nata», **la del feed sin ningún cambio** (rótulo, ilustración de tabletas ×2 y
jarra ×1 que dan la bola firme, voz «El truco es la proporción: el doble de chocolate que de nata.» y subtítulos). No
enseña manos ni el plato terminado, así que no completa ni repite ninguno de los dos arranques.

## Otros cambios (iguales en P y M)

- **Cierre:** «Guárdalas para *Navidad*» pasa a «Guárdalas para *la próxima cena*». Solo es texto; la voz («Guarda el vídeo:
  las cantidades, en la descripción.») no cambia.
- **Bordes**, dos defectos que ya tenía el feed:
  - Paso 1 («Chocolate 300 g · Nata 150 g»): el asa de la jarra de nata tocaba el borde derecho (3,3 % de la banda a los
    16–17 s). La jarra se desplaza 70 unidades a la izquierda.
  - «Bolitas y cacao puro»: el plato de cacao tocaba el borde izquierdo (0,5 %). Su radio horizontal pasa de 270 a 250.
- Aleatoriedad: el arranque de M dibuja más cosas que el de P y gastaba más números aleatorios, lo que movía las motas y
  migas de las escenas siguientes. La semilla se fija al construir el plano común y se restaura al salir del arranque.

## Voz (ElevenLabs)

- Laura López (`yiWEefwu5z3DQCM79clN`): todas las tomas son las del feed, reutilizadas por la caché de `build.py`.
- `construir.py P|M … --voz-seca` (que pasa `build.py --voz-seca`), antes de renderizar: **«se gastarían 0 caracteres»** en
  P y en M.
- **Caracteres gastados: 0.** No hacía falta frase nueva: la del feed sirve igual para los dos arranques.

## Control de calidad (`control/`)

- `fotogramas_P.jpg`, `fotogramas_M.jpg`: fotogramas de 0, 1 y 2 s y uno cada 5 s.
- `bordes_P.jpg`, `bordes_M.jpg`, `control.json`: un fotograma cada 0,5 s (87 por vídeo); banda de 24 px por lado;
  proporción de píxeles de contenido (claros y cálidos, no el fondo cacao ni sus motas). **Máximo: P 0,1 % (a 1,5 s), M 0 %.** El 0,1 % de P es la trufa de fondo del plano macro (izquierda), que roza el borde al final del barrido; ver «Pendiente».
  El feed llega al 5,0 % (a los 3 s, la pirámide del gancho).
- `comparacion_0_5s.jpg`: feed, P y M cada 0,5 s de 0 a 5 s.
- **Masterizado:** copia literal de `dia19_merluza_salsa_verde/master.py` (≈ −14 LUFS, pico real ≤ −1 dBTP).

## Miniaturas (fotograma 0 sin texto, 150 px de ancho)

- `miniatura_P.png`: trufas de cacao en un plato crema y, delante, la media trufa con la ganache brillante y la gota. Se lee
  «trufas de chocolate» y da hambre.
- `miniatura_M.png`: dos manos con una bola de chocolate brillante entre las palmas. Se lee «bolitas de chocolate hechas a
  mano»; el plato terminado no está (es la variable), así que apetece menos que P.

## Pie

`pie_P.txt` = `pie_M.txt` (861 caracteres): gancho del feed, receta en 5 pasos con las cantidades del pie original,
el error de la mitad y mitad y 5 hashtags. Sin fechas y sin la línea de la serie («Mañana, día 18…»).

## Cómo se reconstruye

```bash
cd recetas/dia17_trufas_chocolate/prueba_arranque/fuente
python3 construir.py P /ruta/trabajo_P --voz-seca          # caracteres que se gastarían (0)
python3 construir.py P /ruta/trabajo_P                     # o M; render + master -> ../trufas_P.mp4
python3 construir.py P /ruta/trabajo_P --boceto 0,1,2      # fotogramas sueltos
node miniatura.cjs /ruta/trabajo_P/build/data.json ../miniatura_P.png
python3 control.py ../control
```

## Pendiente (parado por orden de producción nocturna, 15 dic ~23:30)

- Trufas P y M están **terminadas y verificadas** (render, master, control, miniaturas). Único retoque opcional: en P, a 1,5 s,
  la trufa de fondo del macro (`trufaS(id, 190, 760, 150…)` en `ILL.arrP`) roza el borde izquierdo (0,1 % de la banda).
  Arreglo: moverla a x = 230 o bajar el barrido de ±40 a ±25; después `construir.py P`, miniatura P y `control.py ../control`.
