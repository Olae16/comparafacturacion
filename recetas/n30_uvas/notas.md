# Las uvas, listas para las campanadas · n30, reel del feed (formato corto)

variación: 2 · manos en el fotograma 0 · petición: COMPARTIR · arranque_zoom: NO
portada_ms: 3300

UNA petición, con voz y en pantalla una sola vez, en el cierre: «Pásalo al grupo de la familia». Distintivo «Recetas de Navidad» sin
número. Se dice «campanadas», nunca la fecha. Sin nombres de chefs ni restaurantes.

## Novedad de este reel: las imágenes son 3D propio
Las uvas translúcidas, el cristal y las manos no llegaban al nivel pedido en dibujo plano, así que las escenas están modeladas y
renderizadas en local con Blender/Cycles (gratis, sin servicios de pago ni IA de imagen) y montadas en el motor de siempre
(`custom.js`), con los rótulos y subtítulos de siempre. **Si se prefiere el acabado de dibujo de los reels anteriores, este se aparta de él**:
es lo primero que conviene mirar. Mano: malla articulada de `@webxr-input-profiles/assets` (licencia MIT, en `3d/mano_LICENSE.txt`);
la pose, la piel, las uñas y los pliegues son propios. Para rehacerlo: `3d/render_todo.sh`, `3d/montar.py` y `plantilla/build.py`.

## Resultado
- `n30_uvas.mp4`: **35,5 s**, 1080×1920, 30 fps, H.264 + AAC. **90 palabras**, 8 escenas; voz desde 0,0 s.
- Audio: **−14,1 LUFS** integrados, **pico real −1,9 dBTP**. Música `plantilla/music.py` (caja de música, 100 bpm, +3 semitonos),
  volumen 0,20 (≤ 0,25), sin contrabajo ni bombo. Remezcla y máster con `remezclar_voz.py . -4 200` (copia de n28).
- `medir_voz.py`: `n30_uvas.mp4 {"margen_db": 17.0, "graves_db": -8.3, "cumple": true}`
- `control_cifras.py`:
  ```
  == n30_uvas
    1. pantalla: 12 | voz: 12
    2. pantalla: 30 s | voz: 30 s
    6. pantalla: 12 | voz: 12
    → cumple
  ```
  A ojo: el cronómetro del dibujo pone «30 segundos», como título, voz, subtítulo y pie. Hay 12 uvas de verdad en el vasito (7 + 4 + 1), en el cazo,
  en el bol, en el táper (4 × 3) y en las brochetas (2 de 6); por detrás, alguna queda tapada en parte. Los subtítulos ponen «12» y «30», como los títulos.
- ElevenLabs: Laura López, **480 caracteres** en una sola pasada (`--voz-seca` antes: 480; límite 800). Ninguna repetición.

## El plato
Dos propuestas (`control/plato_a.png`, `control/plato_b.png` y sus versiones a 150 px):
- **A · vasito bajo de cristal** en tres cuartos, con las 12 en montón. **B · copa de pie corto**, vista más baja.
- **Ganó la A**: las uvas salen más grandes, es el «vasito» que dice la voz, y a 150 px se lee «uvas en un vaso»; en la B el pie se come un tercio de la altura.
- Correcciones antes de seguir: nervios demasiado marcados (parecían grosellas), pulpa pálida, borde del cristal negro, uvas que atravesaban el vaso.

Lista de comprobación:
- Volumen y sombras, tres cuartos: luz real, contraluz que atraviesa la pulpa y sombra en la mesa. ✔
- Brillos: película de jugo en cada uva y reflejos en el cristal. ✔
- Textura: nervios finos de la pulpa y gotitas. ✔
- Interior: la pulpa es translúcida; la uva abierta en cuartos enseña el corte. ✔
- Frescor (es frío): gotitas, hielo, nevera. Sin vapor, salvo en el cazo. ✔
- Contraste: verde dorado sobre ciruela, su complementario. ✔
- Ancho: el vasito mide ≈ 87 % de 1080 (algo más del 80–85 % pedido) y no toca los bordes. ✔
- ¿Me lo comería?: sí. Punto débil: las uvas de arriba, a contraluz, salen más pálidas que las de abajo, y con pocas gotas a 150 px no se ven.
- El mismo vasito en el arranque y en el cierre. Nada reutilizado de otra carpeta.

## Arranque (arranque_zoom: NO)
- **Fotograma 0**: dos manos pelan una uva (una la sujeta en pinza, la otra tira de una tira de piel); detrás, bien a la vista, el vasito con las 12.
  Cinco dedos por mano (en la derecha alguno queda fuera de cuadro). `miniatura.png` es el mismo sin textos.
- **Corte a 1,4 s** al vasito terminado, que manda antes del segundo 2. La cámara gira alrededor sin acercarse.
- Diferencia media de luminancia: 11,8 (0→1), 27,7 (1→2), 33,3 (0→2).
- Portada: `portada.png`, el vasito terminado con el título y la píldora enteros.

## Escenas
| # | Pantalla | Voz |
|---|---|---|
| 1 | Las 12 uvas, *sin piel ni pepitas* · «listas para las campanadas» | Las doce uvas, sin piel ni pepitas, listas para las campanadas. |
| 2 | 30 segundos *en agua hirviendo* | Para la piel, treinta segundos en agua hirviendo. |
| 3 | A un bol *con agua y hielo* | Y directas a un bol con agua y hielo: la piel sale tirando con los dedos. |
| 4 | Con un clip limpio: *mete, gira y tira* | Las pepitas, con un clip limpio y abierto: mételo por el agujero del rabito, gira y tira. |
| 5 | Gotas de limón, *tapadas y en la nevera* | Unas gotas de limón, tapadas y a la nevera: así no se oscurecen. |
| 6 | 12 por persona, *en vasito o brocheta* | Reparte doce por persona, en vasito o en brocheta. |
| 7 | Niños pequeños · Nunca enteras: *cortadas en cuartos* | Y para los niños pequeños, nunca enteras: cortadas en cuartos. |
| 8 | Pásalo al grupo *de la familia* | Pásalo al grupo de la familia. |

## Fuentes (abiertas y leídas)
- **Escaldar 30 s y agua fría**: El Plural (30–45 s, agua fría con hielo) https://www.elplural.com/oxigena2/trucos-remedios/truco-quitar-pepitas-uvas-nochevieja-sin-romperlas_281389102 ·
  Gallina Blanca (30 s) https://www.gallinablanca.es/trucos/uvas-2/ · El Comercio, Perú (30 s) https://elcomercio.pe/mag/respuestas/como-quitar-cascaras-de-uvas-rapidamente-trucos-caseros-hacks-nndamn-noticia/ ·
  Tiempo Sur, Argentina (30 s y hielo) https://www.tiemposur.com.ar/info-general/como-pelar-las-uvas-en-cuestion-de-segundos
- **Clip**: El Plural (meter, girar, sacar; mirar al trasluz) · Gallina Blanca https://www.gallinablanca.es/trucos/como-despepitar-las-uvas/ · Qué! https://www.que.es/2019/12/31/el-truco-para-pelar-las-uvas-y-quitarles-las-pepitas-sin-romperlas/
- **Limón, tapadas, frío**: Frutas Charito (peladas: gotas de limón, recipiente cerrado, nevera; también copas y brochetas de 12) https://frutascharito.es/blog/uvas-de-fin-de-ano-trucos-para-pelarlas-conservarlas-y-prepararlas-sin-estres/ ·
  Onda Vasca/NTM (agua y limón para que no se oscurezcan) https://www.ondavasca.com/el-truco-infalible-de-karlos-arguinano-para-disfrutar-de-las-uvas-esta-nochevieja-sin-complicaciones/ · El Español (táper y frigorífico, sin pelar) https://www.elespanol.com/cocinillas/cocinar/20251231/mejor-truco-desinfectar-bien-uvas-nochevieja-minutos/1003744072238_0.html
- **Presentación**: Consumer (bol, copa, brocheta) https://www.consumer.es/?p=110018
- **Niños**: recomendación de la AEP según Redacción Médica (quitar piel y pepitas, cortar en mitades o cuartos según la edad, vigilar) https://www.redaccionmedica.com/ultimas-noticias/20231221/pediatras-advierten-del-peligro-de-las-uvas-frutos-secos-caramelos-para-los-ninos-en-navidad/107202_0.amp.html ·
  Maldita Ciencia, con pediatras (menores de 5 años, nunca enteras) https://maldita.es/malditaciencia/20201231/uvas-causa-ahogamiento-ninos/

## Lo que no pude confirmar, y cómo quedó
- **Los PDF originales de la AEP dan error 403 desde aquí**: su recomendación se cita a través de Redacción Médica. Conviene abrir la nota original: https://www.aeped.es/sites/default/files/20231221_ndp_aep_atragantamientos_navidad_def_2.pdf
- La AEP dice «mitades o cuartos, según la edad»; el vídeo dice solo «cuartos» (la opción más prudente) y el pie da las dos. Parte de los pediatras citados por Maldita prefieren que los menores de 5 años no las tomen; el pie no lo recoge.
- **Tiempo de escaldado**: no hay acuerdo. Infobae da 5–10 s con un corte en cruz; Frutas Charito, 20–25 s en agua sin hervir. Se usa 30 s, que es lo que más se repite.
- **Limón en uvas peladas**: el detalle solo está en Frutas Charito, un comercio; Onda Vasca lo apoya en general. Por eso no se dice cuánto aguantan (Charito habla de 48 h: una sola fuente).
- **Consejos del pie sin fuente** (sentido común): uvas firmes, no pasarse de tiempo porque se ablandan, contar los clips al terminar.
- **Horquilla**: el truco se atribuye a un chef (Karlos Arguiñano, en Directo al Paladar); no se usa ni se nombra.

## Bordes y textos
- `control/bordes_cada_0.5s.jpg` y `control/bordes.txt` (71 fotogramas). Entran por los lados a propósito las manos, el mango del cazo y la botella y el tarro de
  la nevera, cortados por el encuadre; `bordes.txt` los marca como saltos. Nada más toca el borde.
- Nada animado pasa por detrás de los títulos: las uvas que caen aparecen por debajo del título con un fundido y la tapa entra de lado.
- El subtítulo pisa la punta del pulgar (escenas 3 y 4), el canto de la bandeja (6) y la base del cazo y del táper; ninguna uva queda tapada.

## Archivos
Los del encargo, más `portada.png`, `3d/` (escenas de Blender, mano y su licencia; `3d/clips/` son las secuencias ya montadas, sin rótulos) y `remezclar_voz.py`.
`master.py` queda en la carpeta, pero no hizo falta: el máster va dentro de `remezclar_voz.py`. Para volver a montar sin renderizar el 3D, basta con extraer
`3d/clips/<escena>.mp4` a `build/clips/<escena>/%04d.jpg`.
