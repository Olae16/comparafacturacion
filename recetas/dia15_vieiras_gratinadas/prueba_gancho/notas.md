# Día 15 · Vieiras gratinadas — prueba de gancho (reels de prueba)

Dos variantes del reel del feed (15 de diciembre, 20:30, formato corto) para un test de reels de prueba. Las ve
gente que no sigue la cuenta, cualquier día: **sin fechas, sin «Día N» y sin «mañana»**. A y B son idénticas entre
sí salvo el gancho (rótulo, frase y plano de la escena 1). No se ha tocado nada fuera de esta subcarpeta.

| | Feed | A · sensorial | B · error |
|---|---|---|---|
| Fichero | `../dia15_vieiras_gratinadas.mp4` | `vieiras_A_sensorial.mp4` | `vieiras_B_error.mp4` |
| Distintivo | «Día 15 · 24 recetas de Navidad» | «Recetas de Navidad» | «Recetas de Navidad» |
| Rótulo | Restaurante / *en 15 minutos* | **Se deshacen / *en la boca*** | **El error que / las deja *como goma*** |
| Píldora | vieiras gratinadas | vieiras gratinadas | vieiras gratinadas |
| Frase (voz) | «Vieiras de restaurante, en quince minutos.» | **«Vieiras que se deshacen en la boca.»** | **«El error que deja las vieiras como goma.»** |
| Voz desde | 0,00 s | 0,00 s | 0,00 s |
| Primer corte | 2,66 s | **2,27 s** | **2,48 s** |
| Duración | 40,07 s | **39,67 s** | **39,90 s** |
| Sonoridad / pico real | — | **−14,1 LUFS / −1,7 dBTP** | **−14,1 LUFS / −1,5 dBTP** |
| Formato | | 1080×1920, 30 fps, AAC 192k | 1080×1920, 30 fps, AAC 192k |

## Qué cambia frente al feed en los primeros 3 s

- **Feed:** plano general de la pizarra con tres conchas, el zum es casi imperceptible y la cuchara ya está en el
  bocado desde el fotograma 0. Los fotogramas de 1 s y 2 s son casi iguales.
- **A (sensorial):** **plano detalle de una sola vieira**, que llena el encuadre, sin pizarra. **El movimiento es otro:**
  la cámara se acerca de forma continua con un leve giro (×1,00 → ×1,10).
  - 0 s: cuchara vacía sobre el gratinado intacto.
  - 0,0–0,8 s: la cuchara baja y se hunde; a los 0,6 s cruje el gratinado (efecto `crunch`), se abre el hueco
    con la vieira blanca y tierna, y burbujea el jugo.
  - 0,85–1,9 s: la cuchara sube con el bocado, caen gotas de jugo y sale vapor del hueco.

  0, 1 y 2 s son tres momentos distintos: cuchara arriba, cuchara hundida y bocado levantado.
- **B (error):** **otro plano y otro orden:** el gancho arranca **dentro del horno**, un momento que en el feed solo
  aparece después. La vieira está bajo el grill al rojo.
  - 0,0–2,3 s: la bandeja sale hacia la cámara (la vieira crece de ×0,86 a ×1,08 y baja), el grill se apaga
    entre 0,9 y 1,6 s y sube el vapor.

  0 s: grill a tope. 1 s: bandeja saliendo. 2 s: grill apagado, vieira fuera y humeante. Es la imagen de
  «sácalas a tiempo» antes de que la escena 2 explique el error.

Diferencia media de píxeles entre fotogramas (escala 0–255): A 13,3 (0→1 s) y 12,0 (1→2 s); B 14,9 y 14,3.

## Cambios de la escena 2 en adelante (iguales en A y en B)

- **Cierre:** «Guárdalo para *Nochebuena*» pasa a «Guárdalo para *la próxima cena*». Era una fecha y la
  variante puede salir después del 24. Solo cambia el texto en pantalla: la voz es la misma.
- **Bordes y texto**, dos arreglos de la lista de formato. Son defectos que el feed ya tenía:
  - «Sécalas bien»: la servilleta entraba bajando por encima del título y del chip, y salía deslizándose por el
    borde derecho. Ahora aparece y se va desvaneciendo junto a la concha, en los mismos momentos.
  - «Cebolla y jamón»: el mango de la espátula de madera tocaba el borde izquierdo. Se acorta de 520 a 380
    unidades.
- Todo lo demás (escenas 2–10, voz, música, efectos y subtítulos) es igual al feed. Las escenas 2–10 usan los
  mp3 del feed sin regenerar. Todo el vídeo, salvo el gancho, empieza 0,39 s (A) o 0,18 s (B) antes porque la
  frase nueva es más corta. Solo se ha ajustado la escena 1.

## Voz (ElevenLabs)

- Javi Rojas (`aYbngTsp5kp0sibI3Z0T`), `eleven_multilingual_v2`, los mismos ajustes que el feed (`stability` 0,42,
  `similarity_boost` 0,8, `style` 0,3, `speaker_boost`, `speed` 1,1). El texto siguiente es el de la escena 2, como en el feed.
- **Caracteres gastados: 121 en total.**
  - A: 46 en una primera versión descartada, «Vieiras gratinadas que se deshacen en la boca.». Duraba 2,95 s y
    retrasaba el primer corte a 3,10 s. Después, 35 en la frase definitiva.
  - B: 40.

  Los audios están en `fuente/voz_A/01.mp3` y `fuente/voz_B/01.mp3`.

## Coherencia con la receta

- **A:** «se deshacen» es la promesa sensorial que sostiene la receta. Con poco tiempo de horno, la vieira queda
  tierna y jugosa; si se pasa, se encoge y queda gomosa. El vídeo lo cumple: el error, el truco (horno fuerte y
  poco tiempo), el secado y el punto (dorado y burbujeando).
- **B:** el error es el mismo que nombra el feed en la escena 2: dejarlas de más en el horno. La escena 2
  («El error: dejarlas de más en el horno. Se encogen y quedan como goma») lo resuelve a los 2,5 s.

## Control de calidad (`control/`)

- `fotogramas_A.jpg`, `fotogramas_B.jpg`: fotogramas de 0, 1 y 2 s y uno cada 5 s.
- `bordes_A.jpg`, `bordes_B.jpg`, `control.json`: un fotograma cada 0,5 s. En una banda de 24 px por lado se mide qué
  parte es contenido y no fondo. Máximo: A 0,03 % (39,0 s) y B 0,04 % (39,5 s). Son 16–18 píxeles de la punta
  del mango de la cuchara del cierre, que queda a 21 px del borde derecho sin tocarlo, igual que en el feed. En el
  resto del vídeo, 0 %. El feed llegaba al 2,3 % por la espátula del sofrito, que tocaba el borde.
- `comparacion_0_3s.jpg`: feed, A y B en 0 / 0,5 / 1 / 1,5 / 2 / 2,5 / 3 s, lado a lado.
- Sin cifras en el gancho. Las cifras del resto (5 min, 1 min, 220 °C, 7 min) son las del feed, en Inter 800 de
  104–112 px, y se leen a 300 px.
- Masterizado con una copia literal de `dia19_merluza_salsa_verde/master.py` (≈ −14 LUFS, pico real ≤ −1 dBTP).

## Miniaturas (fotograma 0 sin texto, 150 px de ancho)

- `miniatura_A.png`: concha grande con el gratinado dorado, perejil y cuchara: se lee como vieira gratinada.
- `miniatura_B.png`: la vieira dorada dentro del horno con el grill encendido: también se lee como vieira
  gratinada. Al ir dentro del marco del horno, la concha sale algo más pequeña que en A.

## Pies

`pie_A.txt` (832 caracteres) y `pie_B.txt` (914 caracteres): el gancho de la variante, la receta en 5 líneas con
las cantidades del pie original y 5 hashtags. Sin fechas y sin la línea de la serie.

## Cómo se reconstruye

```bash
cd recetas/dia15_vieiras_gratinadas/prueba_gancho/fuente
python3 construir.py A /ruta/de/trabajo_A    # o B; los ganchos están en variantes.json y las ilustraciones nuevas en gancho_extra.js
python3 control.py ../control
```
