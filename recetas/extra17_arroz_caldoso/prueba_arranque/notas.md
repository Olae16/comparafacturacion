# Extra 17 · Arroz caldoso de marisco — prueba de arranque (reels de prueba)

> **A MEDIAS (parado el 15 dic ~23:30 por la producción nocturna).** `arroz_P.mp4` y `miniatura_P.png` son definitivos.
> `arroz_M.mp4` y `miniatura_M.png` son de la versión ANTERIOR (sin la semilla fija ni el mango del cazo acortado): hay que
> renderizar M otra vez. `control/` también es de la ronda anterior (P y M antiguos) y hay que regenerarlo. Las cifras marcadas LUFS_x / PICO_x / DIF_x / BORDE_x están sin rellenar. Ver «Pendiente» al final.

Dos variantes del reel del feed del arroz caldoso (17 de diciembre, 13:30, **formato largo**) para un test de reels de
prueba. Las ve gente que no sigue la cuenta y pueden salir cualquier día: **sin fechas, sin «Día N», sin «mañana», sin
«esta noche» y sin «Nochebuena»**. La variable es el **arranque visual** de la escena 1. P y M llevan el mismo rótulo, el
mismo subtítulo del rótulo y la misma frase de voz, y son **idénticas desde la escena 2**. No se ha tocado nada fuera de
esta subcarpeta. Método: el de las pruebas de gancho de los días 15 y 16.

| | Feed | P · plato | M · mano |
|---|---|---|---|
| Fichero | `../extra17_arroz_caldoso.mp4` | `arroz_P.mp4` | `arroz_M.mp4` |
| Distintivo | «Recetas de Navidad» | igual | igual |
| Rótulo | Arroz caldoso / *de verdad* · «no tires las cabezas de los langostinos» | igual | igual |
| Frase (voz) | «Arroz caldoso con sabor a marisco de verdad. No tires las cabezas de los langostinos: tostadas y bien aplastadas, son el secreto.» | igual (toma del feed) | igual (toma del feed) |
| Voz desde | 0,05 s | 0,05 s | 0,05 s |
| Plato terminado visible | 0,00 s | **0,00 s** | **3,20 s** |
| Escena 1 | 0–8,08 s | 0–8,08 s | 0–8,08 s |
| Duración | 118,53 s | **115,73 s** | **115,73 s** |
| Sonoridad / pico real | −14,1 LUFS / −0,5 dBTP | **LUFS_P / PICO_P** | **LUFS_M / PICO_M** |
| Formato | | 1080×1920, 30 fps, AAC 192k | ídem |

El formato es el del feed (largo, 13 escenas, misma música, voz y ritmo). La duración baja 2,8 s solo por el recorte del
cierre (ver más abajo) y queda dentro de 100–125 s.

## Fotograma 0 y primeros segundos

- **Feed:** cuenco blanco de frente con el caldo, tres colas y, arriba a la derecha, una cabeza de langostino con una flecha
  y «¡el secreto!». Plano fijo, casi sin movimiento (diferencia 1→2 s: 1,9).
- **P · plato terminado en el fotograma 0 (plano nuevo):** **cazuela de barro grande en tres cuartos** llena de arroz caldoso
  (caldo azafranado con brillos, granos, cinco colas rosadas y perejil) y **un cazo que saca arroz con caldo y una cola**: el
  interior a la vista. Entre 0 y 1,6 s el cazo sube del caldo y gotea; sale vapor; la cámara se acerca despacio
  (×1,00 → ×1,06 en toda la escena) con un leve giro.
- **M · la mano en el fotograma 0:** **una mano agarra la cuchara de madera y aplasta una cabeza de langostino** en una
  cazuela con el aceite rojo y las cabezas tostadas (el gesto clave: «tostadas y bien aplastadas»). Cuatro presiones (cada
  0,8 s), cada una con salpicadura de jugo, onda en el aceite y un pequeño golpe de cámara; la cámara se acerca ×1,00 → ×1,10.
  - **3,20 s, corte al plato terminado**, justo después de «… de verdad.» y cuando la voz dice «No tires las cabezas».
- **Desde 3,20 s, P y M muestran el mismo plano** (misma función de tiempo: cazo, gotas, vapor y cámara coinciden).
  A los **3,9 s** entra en los dos una cabeza de langostino con «¡el secreto!» («… de los langostinos»).
- Desde la escena 2 (8,08 s) son idénticas: diferencia media de píxeles 0,0 comprobada a 9 s y 60 s.
- **Efectos** (parte del arranque): P, *whoosh* y caldo que cae del cazo; M, chisporroteo y un *crunch* en cada presión.
  Los dos: *whoosh* a 3,2 s y *pop* a 3,9 s.

Diferencia media de píxeles entre fotogramas (escala 0–255, `control/control.json`):

| | 0→1 s | 1→2 s |
|---|---|---|
| Feed | 11,9 | 1,9 |
| P | DIF_P01 | DIF_P12 |
| M | DIF_M01 | DIF_M12 |

## Escena 2 (igual en P y M): neutra

«Para 4 personas · Ingredientes», **la del feed sin ningún cambio** (tarjeta con las tres listas y voz «Para cuatro
personas. Guarda el vídeo: las cantidades, en la descripción.»). No enseña ni el plato ni la mano, así que no favorece a
ninguno de los dos arranques.

## Otros cambios (iguales en P y M)

- **Voz sin referencias de fecha**, con recortes en local de las tomas del feed (sin ElevenLabs):
  - Escena 12 (resumen): «Aquí lo tienes todo. ~~Guarda el vídeo para la comida de Navidad.~~». La escena dura lo mismo
    (7 s de mínimo); el distintivo «Resumen · guarda el vídeo» sigue en pantalla.
  - Escena 13 (cierre): «Mándaselo a quien siempre tira las cabezas de los langostinos. ~~Y esta noche, otra receta de
    Navidad.~~». Es lo que acorta el vídeo 2,8 s.
  - El corte va 0,2 s después de la última palabra, con un fundido de 80 ms; los subtítulos salen de esas palabras, así que
    tampoco muestran el texto quitado. (En `receta.json` el campo `vo` conserva el texto entero solo como clave de caché.)
- **Borde:** en «Arroz y el caldo» el mango del cazo tocaba el borde derecho (1,1 % de la banda a los 72–78 s; ya pasaba en
  el feed). El mango se acorta de 260 a 200 unidades.
- Aleatoriedad: la semilla se fija al construir el plano común y se restaura al salir del arranque, para que P y M dibujen
  igual los granos y gotas de todas las escenas.

## Voz (ElevenLabs)

- Gonzalo Varela (`XJPGNjKfwXiN0kGtutbV`), tomas del feed (ya aceleradas ×1,15 con `retempo.py`), reutilizadas por la caché.
- `construir.py P|M … --voz-seca` (que pasa `build.py --voz-seca`), antes de renderizar: **«se gastarían 0 caracteres»** en
  P y en M (también después de añadir los recortes).
- **Caracteres gastados: 0.**

## Control de calidad (`control/`)

- `fotogramas_P.jpg`, `fotogramas_M.jpg`: fotogramas de 0, 1 y 2 s y uno cada 5 s.
- `bordes_P.jpg`, `bordes_M.jpg`, `control.json`: un fotograma cada 0,5 s (231 por vídeo); banda de 24 px por lado;
  proporción de píxeles de contenido (tinta oscura o coral sólido; las gotas del fondo son coral translúcido y no cuentan).
  **Máximo: P BORDE_P, M BORDE_M.** El feed llega al 1,1 % (el cazo de los 77,5 s).
- `comparacion_0_5s.jpg`: feed, P y M cada 0,5 s de 0 a 5 s.
- **Masterizado:** copia literal de `dia19_merluza_salsa_verde/master.py` (≈ −14 LUFS, pico real ≤ −1 dBTP). El feed tenía el
  pico a −0,5 dBTP.

## Miniaturas (fotograma 0 sin texto, 150 px de ancho)

- `miniatura_P.png`: cazuela de barro con arroz caldoso, colas rosadas y el cazo lleno. Se lee «arroz de marisco» a 150 px
  y da hambre.
- `miniatura_M.png`: mano con cuchara de madera en una cazuela con aceite anaranjado y cabezas de langostino. Se lee
  «marisco en la cazuela»; el arroz no está (es la variable), así que no dice qué plato es y apetece menos que P.

## Pie

`pie_P.txt` = `pie_M.txt` (956 caracteres): gancho del feed, receta en 5 pasos con las cantidades del pie original y 5
hashtags. Sin la línea «Esta noche, día 17 de 24 recetas de Navidad».

## Cómo se reconstruye

```bash
cd recetas/extra17_arroz_caldoso/prueba_arranque/fuente
python3 construir.py P /ruta/trabajo_P --voz-seca          # caracteres que se gastarían (0)
python3 construir.py P /ruta/trabajo_P                     # o M; render + master -> ../arroz_P.mp4
node miniatura.cjs /ruta/trabajo_P/build/data.json ../miniatura_P.png
python3 control.py ../control
```

## Pendiente (lo que falta exactamente)

1. `cd recetas/extra17_arroz_caldoso/prueba_arranque/fuente && python3 construir.py M <trabajo_M>` (unos 5 min; el código ya
   está corregido: semilla fija y mango del cazo). La voz seca ya dio 0 caracteres.
2. `node miniatura.cjs <trabajo_M>/build/data.json ../miniatura_M.png`
3. `python3 control.py ../control` (fotogramas, bordes, comparación 0–5 s, LUFS y pico) y rellenar en esta nota LUFS_P/PICO_P,
   LUFS_M/PICO_M, DIF_* y BORDE_*. Comprobar que P y M dan diferencia 0,0 desde 8,08 s (escena 2) y bordes 0 %.
   Datos ya medidos de P (render definitivo): 115,73 s; master −14,1 LUFS, pico −1,8 dBTP (log de `master.py`).
