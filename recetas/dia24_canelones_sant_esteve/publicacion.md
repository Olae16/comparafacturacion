# Día 24 · Canelones de Sant Esteve

## Texto para la publicación

Canelones de Sant Esteve con la carne de la sopa del día 1 🎄
Lo que sobra de la escudella de Navidad (jarrete, gallina, pilota), convertido en el plato del 26.

📝 INGREDIENTES (4 personas)
• 12 placas de canelón
• 500 g de carne del cocido, sin huesos, piel ni cartílagos
• 1 cebolla y 1 tomate maduro rallado
• 1 chorrito de brandy (opcional)
• Aceite de oliva y sal
Bechamel:
• 35 g de mantequilla y 35 g de harina
• ½ l de leche
• Sal y nuez moscada
• Queso rallado para gratinar

👨‍🍳 PASOS
1. Separa la carne del hueso y quita piel y cartílagos. Desmenúzala.
2. Pocha la cebolla picada a fuego lento hasta que esté blanda y dorada. Añade el tomate y deja que pierda el agua.
3. Añade la carne y el brandy. Deja que se evapore el alcohol y cocina unos minutos, removiendo.
4. Bechamel: derrite la mantequilla, añade la harina y cuécela unos minutos. Echa la leche poco a poco, sin dejar de remover. Sal y nuez moscada.
5. Tritura la carne con el sofrito hasta que quede fina y mezcla 2 cucharadas de bechamel.
6. Cuece las placas en agua con sal el tiempo del paquete (12–15 min) y extiéndelas sobre un paño limpio.
7. Una cucharada de relleno en cada placa y enróllala. En la fuente, una capa fina de bechamel y los canelones con un poco de espacio.
8. Cubre con el resto de la bechamel y queso rallado. Horno precalentado a 180–200 ºC, 15–20 min, hasta que se dore.

💡 POR QUÉ
• La carne ya está cocida: no hay que guisarla, solo darle sabor con el sofrito.
• La bechamel en el relleno lo deja tierno.
• Las placas sobre un paño, separadas, no se pegan.
• En Cataluña se comen bien gratinados, con la superficie tostada.

📌 APUNTES
• Hay quien añade al sofrito un par de hígados de pollo.
• Cada casa tiene su receta: hay quien pone foie o trufa.

🔖 Guarda la receta · Día 24 de 24: gracias por cocinar con nosotros. ¡Feliz Navidad!

#canelones #santesteve #escudella #recetasdenavidad #navidad

## Primer comentario

De las 24 recetas, ¿cuál ha sido tu favorita? 👇

## Notas de producción (no publicar)

- **Publicación:** 24 de diciembre a las 20:30. **Formato largo** (el de los días 7–10) y **cierre de la serie**. Distintivo
  «Día 24 · 24 recetas de Navidad», copiado de los días 21 y 23 (los pasos llevan «Paso N de 8» y la barra de progreso).
  CTA del calendario: **Seguir** (voz «Síguenos para no perderte ninguna» y chip «➕ Síguenos» en el cierre), con el
  agradecimiento de fin de serie en voz y en pantalla («Gracias por cocinar estas 24 recetas con nosotros») y sin anunciar
  nada concreto para después de Navidad.
- **Gancho (calendario):** «Con la carne de la sopa del día 1». Voz: «Canelones de Sant Esteve con la carne de la sopa del día
  uno. Lo que sobra de la escudella de Navidad, convertido en el plato del veintiséis.» En pantalla: «Canelones de *Sant
  Esteve*» + «con la carne de la sopa del día 1» y la fuente gratinada, completa desde el fotograma 0. El gancho se cumple
  en la escena del truco (la olla del «Día 1» suelta el jarrete, la gallina y la pilota, las carnes de
  `dia01_sopa_galets`: 500 g de jarrete de ternera, ½ gallina y la pilota de cerdo y ternera) y en el paso 1.
- **Se nombra a alguien:** no. La única receta de autor abierta (Oriol Sabé, Can Marco, en Ara) hace el relleno con un
  asado propio, no con la carne del cocido, así que no se le atribuye nada; solo se usa como fuente de datos.
- **Estructura (13 escenas):** gancho → ingredientes → «Primero, el truco» (la carne ya está cocida) → 8 pasos numerados
  (limpia la carne, sofrito lento, carne y brandy, bechamel, relleno fino, placas, rellena y enrolla, al horno) →
  resumen «Todo en una pantalla» → cierre.
- **Voz:** Gloria (`HIboPuuVSCxtUQGPBv0v`), stability 0.5, style 0.3, speed 1.07 (los ajustes de
  `dia20_solomillo_wellington/receta.json`) + `tempo.py` copiado del día 20 (normaliza a −19 LUFS, recorta pausas > 0,26 s).
  Originales en `voz_orig/`. **Cambio:** `atempo` **1.18** en vez de 1.15: con 1.15 el vídeo salía de unos 125,5 s, al
  límite. Sin voces nuevas. **ElevenLabs: 1.707 caracteres**, una sola pasada, sin regenerar nada (guion cerrado y revisado
  antes; tope del encargo: 1.707 + 10 % ≈ 1.878).
- **Música:** propia (`music.py`), del mismo tipo que la de los días 9, 19, 21 y 23: bossa lenta de piano eléctrico,
  contrabajo y escobillas a **92 bpm**, `volume` 0.27, con otra progresión (B♭maj9 · Gm9 · Cm9 · F13) y otra melodía.
- **Masterizado (`master.py`, copia del día 19):** `build.py` dejaba −14,3 LUFS y −1,4 dBTP; ganancia +0,3 dB y limitador (`alimiter` con sobremuestreo ×4, techo −2 dBFS) y remux sin recodificar el vídeo. Resultado tras el AAC: −14,1 LUFS, −1,9 dBTP.
- **Vídeo final:** `dia24_canelones_sant_esteve.mp4`, 1080×1920, 30 fps, **122,9 s**, **−14,1 LUFS**, pico real **−1,9 dBTP**.
  **300 palabras** de voz (2,44 palabras/s). Control: fotograma 0 con la portada completa (distintivo, título, gancho y la
  fuente gratinada con vapor); un fotograma cada 9 s (0, 9… 117 s) reducido a 300 px: ningún texto tapado, cifras
  legibles, voz y rótulos sincronizados; bordes: 246 fotogramas (uno cada 0,5 s) sin píxeles claros en los 40 px
  exteriores. Resumen: `minDur` 8, 9 filas; terminan de entrar hacia 109,1 s y la pantalla queda limpia, sin nada
  moviéndose encima, hasta 113,9 s (≈ 4,8 s).
- **Estilo:** tema `SE` «Sobretaula de Sant Esteve»: verde abeto con luces cálidas desenfocadas (lejos de los bordes),
  bechamel crema, gratinado dorado y fuente de barro. Títulos en DM Serif Display, cifras en Inter 800 (chips, dial de
  500 g, ingredientes y resumen). Ilustraciones propias: fuente de barro con 7 canelones gratinados y vapor, olla del día 1
  con jarrete, muslo de gallina y pilota, tabla con el hueso que sale al cuenco y la carne desmigada, sartén con cebolla
  que se dora y tomate que se seca, botella de brandy y vapor del alcohol, cazo con mantequilla, harina, leche y varillas,
  picadora, olla con placas y paño de cocina, placa que se rellena y se enrolla hasta la fuente, y horno con bechamel, queso
  y gratinado. Ninguna animación pasa por encima de un texto; nada queda aparcado fuera de cuadro.

### Fuentes y qué se ha comprobado en cada una

1. **Ara, «Canelones de Sant Esteve: la receta para salirse con éxito»** (Trinitat Gilbert, 23-12-2024; receta de Oriol
   Sabé, Can Marco) — https://es.ara.cat/comer/canelones-sant-esteve-receta-salirse-exito_1_5225492.html
   - Abierta y leída con curl. Bechamel **1 l de leche, 70 g de mantequilla, 70 g de harina** (la harina se cuece un poco
     antes de la leche; pimienta, mejor blanca); **una copa de brandy** en el asado de las carnes; carne picada con la
     máquina; «un poco de la bechamel» en el relleno para que quede «tierno»; placas hervidas el tiempo del fabricante
     («normalmente suelen ser quince minutos») y enfriadas; relleno con dos cucharas y enrollado; en la fuente «un pequeño
     espacio entre uno y otro»; bechamel por encima, queso y trocitos de mantequilla; **gratinar unos 15 min**.
     Recuerda también que la idea de que se hacen con la carne de la escudella se «ha dicho y repetido» (no la da por hecha).
2. **Directo al Paladar, «Receta de canelones a la catalana, el clásico plato del día de San Esteban»** —
   https://www.directoalpaladar.com/recetas-de-pasta/receta-canelones-a-catalana-clasico-plato-dia-san-esteban
   - Abierta y leída. **Para 4: 12 placas** (3 por persona); 400 g de ternera, 200 g de cerdo y 150 g de pollo, 100 g de
     foie, **1 cebolla** pochada a fuego lento, **2 tomates rallados**, **«un buen chorreón de brandy o cognac y dejamos que
     se evapore el alcohol»**, se tritura; placas según el fabricante, **extendidas sobre un paño de cocina limpio**;
     **una cucharada de bechamel en el fondo** de la fuente; 400 ml de bechamel; parmesano; **180 ºC 10 min y gratinar a
     230 ºC**.
3. **Directo al Paladar, «Canelones de bollit… ideal para aprovechar los restos del cocido»** —
   https://www.directoalpaladar.com/recetas-de-pasta/canelones-bollit-receta-tradicional-catalunya-ideal-para-aprovechar-restos-cocido
   - Abierta y leída. Canelones **con las carnes del cocido**, picadas; bechamel **400 ml de leche, 30 g de mantequilla,
     30 g de harina** (se cuece la harina unos minutos y la leche poco a poco, con varillas), **nuez moscada**; placas en un
     paño limpio; bechamel y queso rallado; **horno precalentado a 200 ºC** hasta que se doren.
4. **Consumer (Eroski), «Canelones de carnes variadas»** — https://www.consumer.es/alimentacion/canelones-de-carne.html
   - Abierta y leída. **12 láminas**; 300 g de carnes (vacuno, cerdo, pollo) + 100 g de tomate; sofrito de cebolla;
     bechamel **500 ml de leche, 30 g de harina, 30 g de mantequilla**; queso rallado y gratinado.
5. **Menjadors Biosca, «Les receptes de l’avi Alfredo: Canelons de Sant Esteve»** —
   https://menjadorsbiosca.cat/les-receptes-de-lavi-alfredo-canelons-de-sant-esteve/
   - Abierta y leída (contraste, no es un medio). 16 placas; cap de llom, pollo, **jarret de vedella** y **2 fetges de
     pollastre**; ceba, tomàquet; placas escurridas sobre un paño; **180 ºC, 15–20 min**, hasta que se doren.
6. **Anoia Diari, «Canelons de Sant Esteve»** (2010) — https://www.anoiadiari.cat/general/canelons-sant-esteve
   - Abierta y leída (contraste). 20 canelones; bechamel de 1 l de leche y 50 g de mantequilla con **nuez moscada**;
     placas 12–15 min «mireu l’estona de bull a la caixa»; escurridas sobre un paño; queso rallado y gratinar.
7. **Directo al Paladar, «Los canelones de Sant Esteve: cómo las sobras de Navidad dan lugar a la tradición…»** —
   https://www.directoalpaladar.com/cultura-gastronomica/canelones-sant-esteve-como-sobras-navidad-dan-lugar-a-tradicion-arraigada-navidad-catalana
   - Abierta y leída (contexto). Relleno básico de cerdo, ternera y pollo con sofrito de cebolla y tomate; hay quien añade
     **hígado de pollo**, foie o trufa; la tradición los liga a los restos de la escudella, aunque Jaume Fàbrega lo llama
     «leyenda urbana»; en Cataluña se sirven «bien cocidos y ligeramente secados al horno».

### Cómo quedan los datos (y qué no he podido confirmar)

- **Bechamel 35 g + 35 g + ½ l:** mantequilla y harina a partes iguales en todas las fuentes; 70 g por litro como Ara
  (DAP bollit: 75 g/l; Consumer: 60 g/l), escalada a ½ l, que es lo que usan para 12 placas Consumer (500 ml) y DAP
  (400 ml). La parte de la bechamel en el relleno (2 cucharadas) solo la da Ara; se dice como «para que quede tierno».
- **12 placas para 4 (3 por persona):** DAP (12 para 4) y Consumer (12 láminas, sin raciones visibles). Biosca y Anoia
  hacen 16 y 20 sin dar raciones.
- **500 g de carne:** media propia entre Consumer (300 g + tomate para 12) y DAP (750 g + foie para 12). Ninguna fuente
  da los gramos de carn d'olla.
- **Horno 180–200 ºC, 15–20 min:** 180 ºC (DAP, Biosca), 200 ºC (DAP bollit), 15–20 min (Biosca) y 15 min de gratinado
  (Ara). Se da como horquilla y «hasta que se dore».
- **Brandy:** en Ara (en el asado) y DAP (en el relleno, que se evapore). **Vino rancio: no aparece en ninguna fuente
  abierta**, fuera. Biosca usa vino blanco (una sola fuente, fuera).
- **Butifarra en el relleno:** no aparece en las fuentes abiertas, fuera. **Hígado de pollo:** Biosca y DAP (contexto) →
  solo como apunte («hay quien añade…»).
- **Placas 12–15 min:** Anoia (12–15) y Ara («normalmente quince»), siempre «según el paquete».
- **No he podido abrir:** Hogarmanía y RTVE (las URL probadas daban 404 o no eran la receta), El Periódico y
  La Vanguardia (no salieron recetas en la búsqueda) ni Lecturas (403).
- **Origen:** se evita decir que los canelones «nacieron» para aprovechar la escudella (está discutido, fuentes 1 y 7);
  el vídeo solo propone hacerlos con ella.

### Diferencias respecto a los días 7–10

- **Distintivo:** «Día 24 · 24 recetas de Navidad», igual que «Día 7…10» (copiado del 21 y el 23).
- **Voz:** Gloria, como los días 7 y 8, pero con los ajustes del día 20 y su `tempo.py` (recorte de pausas + `atempo`,
  aquí 1.18); los días 7 y 8 no tenían ese tratamiento. Día 9: Gonzalo Varela; día 10: David Martin.
- **Música:** mismo tipo y tempo (92 bpm) que el día 9; volumen 0.27 (día 9: 0.28); otra progresión y melodía. Día 10: 88 bpm.
- **Escenas:** 13, mismo reparto que el día 9 (gancho, ingredientes, 1 escena de truco, 8 pasos, resumen, cierre).
- **Ritmo:** 122,9 s / 300 palabras. Días 7, 8, 9 y 10: 119,7 / 296, 125,1 / 307, 117,5 / 283 y 115,3 / 303.
- **Volumen:** `master.py` del día 19 con limitador (los días 7–10, solo el `loudnorm` de `build.py`, ≈ −14,8 LUFS).
- **Cierre:** agradecimiento de fin de serie + «Síguenos», sin «mañana, otra receta».
- **Pie de foto:** 5 hashtags y «Primer comentario» (los días 7–10 llevan 10 o más hashtags y no tienen primer
  comentario). Línea de cierre «🔖 Guarda la receta · Día 24 de 24: gracias por cocinar con nosotros. ¡Feliz Navidad!»
