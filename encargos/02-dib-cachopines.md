# Encargo 02-dib-cachopines · REHACER EN DIBUJO

**Cachopines de lomo · feed, 2 ene 20:30**. Lee ANTES, enteros, `encargos/COMUN.md` y el encargo original `encargos/02-feed-cachopines.md` (sobre todo su «Fotograma 0»).

El vídeo ya existe en 3D en `recetas/n02_cachopines/`. Al dueño no le convence el 3D para el feed; quiere el dibujo de siempre: «me referia en formato dibujo pero que fueramos mejorando la calidad si podiamos». Tu trabajo: el MISMO vídeo con la imagen dibujada.

CARPETA NUEVA: `recetas/n02_cachopines_dib/` (vídeo `n02_cachopines_dib.mp4`, `slug` igual). NO toques `recetas/n02_cachopines/`: ese vídeo en 3D se usa aparte. Los ficheros de texto pueden decir que es la versión en dibujo; el vídeo y el pie, no.

## Lo que NO cambia
- Guion, rótulos, píldoras, cifras, orden de escenas, variación, petición, pie (`publicacion.md`), `comentario.txt`, `titulo_youtube.txt` y música (`music` de receta.json): cópialos.
- La VOZ: copia `voz/` entera. `python3 build.py ../n02_cachopines_dib --voz-seca` tiene que decir 0 caracteres. No generes ninguna toma: gasto de ElevenLabs, cero.
- Las fuentes ya están comprobadas en `recetas/n02_cachopines/notas.md`: no las vuelvas a buscar; cópialas en tus notas. Si ves un error en los textos, no lo arregles: avísame en el mensaje final.
- La escena «ASÍ NO», si el guion la tiene, se queda (excepción a COMUN).

## Lo que cambia: TODA la imagen
- Dibujo en SVG/canvas en `custom.js`, con el motor de `recetas/plantilla/` y el estilo de los reels aprobados: mira antes `n25_croquetas_berasategui`, `n26_albondigas_salsa`, `n28_bunuelos_bacalao`, `n28_redondo_relleno` y `n29_pastel_atun` (abre sus vídeos y su `custom.js`). Nada de 3D: ni Blender, ni trazador, ni fotogramas de la versión en 3D dentro del vídeo.
- MEJOR que ellos, dentro del dibujo: luz con una dirección clara, sombra propia y sombra de contacto, dos o tres tonos por material, brillos con forma, textura dibujada (grano, fibras, migas, burbujas), bordes irregulares, interior a la vista, vapor. Los utensilios y recipientes de los pasos, con el mismo cuidado que el plato.
- Aprovecha del 3D lo que funcionaba, redibujado: la composición del plato en tres cuartos y el movimiento del arranque (mira `recetas/n02_cachopines/arranque.png` y su tira en `control/`). Puedes usar esas imágenes como referencia para proporciones y colores, no calcarlas.
- El plato del gancho y el del cierre, a la misma calidad. Las escenas de pasos, claras y con movimiento.
- arranque_zoom: NO. Las manos del fotograma 0 (variación 2), bien dibujadas: cinco dedos, muñeca y tono natural. Corte con el queso que cae, jamón que se lea jamón y rebozado crujiente. En notas.md, el milisegundo de un fotograma con el plato terminado, para la portada.

## Audio y entrega
- Los tiempos salen de la misma voz: la duración será la de la versión en 3D (±0,3 s). Mezcla y máster como allí (`remezclar_voz.py`): −14 LUFS, pico ≤ −1, `medir_voz.py` y `control_cifras.py` tienen que dar «cumple».
- Entrega completa de COMUN (sección 6). En notas.md: variación, petición, arranque_zoom, la lista del plato y de qué carpeta sale el guion.
- Objetivo de tiempo: 35–45 minutos (corto). Primero el plato (dos propuestas, elige), luego los pasos; no te eternices en control.
- En el mensaje final: título, duración, LUFS, pico, medir_voz, control_cifras, caracteres (0), qué plato ganó, qué se ve en el fotograma 0, lo más flojo del dibujo dicho con franqueza, y el commit.
