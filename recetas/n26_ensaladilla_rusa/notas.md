# Ensaladilla rusa · n26, reel del feed (formato corto)

variación: 1 · 3 errores · petición: COMENTAR

(variación: 3 errores)

Reel del feed para el 26-12 a las 20:30, si el dueño lo aprueba. Formato «3 ERRORES» en vez de paso a paso: los tres
fallos que estropean la ensaladilla, numerados «Error 1 · 2 · 3» en pantalla (píldora roja con la cifra en Inter 800), y
después de cada uno su «Así no falla» (píldora verde). Una sola petición, COMENTAR, con voz y en pantalla una sola vez, en el
cierre: «¿Con guisantes o sin guisantes?»; la misma pregunta en `comentario.txt`. En el pie no se repite la pregunta (va
fijada como comentario). Distintivo pequeño «Recetas de Navidad», sin número; sin «Día N», sin «mañana», sin «de 24 recetas»,
sin fechas. Sin nombres de chefs ni de restaurantes. Sin langostinos.
Modelos seguidos: extra20 (puré), libre_gambones_horno y extra23 (estructura corta, voz, `timing`); referencia técnica:
n25_salpicon_pulpo (misma fábrica, mismo máster).

## Resultado
- `n26_ensaladilla_rusa.mp4`: **45,07 s**, 1080×1920, 30 fps, H.264 + AAC 192k.
- **109 palabras** de voz, 8 escenas. Voz desde **0,0 s** (primera palabra «Ensaladilla» de 0,00 a 0,66 s).
- Audio: **−14,1 LUFS** integrados, **pico real −1,9 dBTP**.
- Música: `plantilla/music.py` (marimba, 104 bpm, cascabeles 0,15, pad 0,5), **volumen 0,20** (≤ 0,25). No se usa la bossa
  de los largos.
- **`python3 recetas/herramientas/medir_voz.py n26_ensaladilla_rusa.mp4`** (salida literal del vídeo entregado):
  `n26_ensaladilla_rusa.mp4 {"margen_db": 20.4, "graves_db": -11.2, "cumple": true}` → **cumple**
  (margen 20,4 dB ≥ 14; graves −11,2 dB ≤ −8).

### Cómo se llegó al audio
1. `build.py` + `master.py` (copia del día 19): −14,1 LUFS, −2,0 dBTP, pero `medir_voz` → `{"margen_db": 15.8,
   "graves_db": -7.6, "cumple": false}`.
2. La voz sola (`build/vo.wav`) ya daba graves **−7,9 dB** (la fundamental de Laura López cae en la banda 50–250 Hz), así que
   bajar solo la música no podía llegar a −8. Lo comprobé: `herramientas/remezclar.py . -4 200 build/remezcla.mp4` →
   `{"margen_db": 21.8, "graves_db": -7.6, "cumple": false}`.
3. Como indica el encargo, usé la remezcla de `n25_croquetas_berasategui/remezclar_voz.py` (copiada a esta carpeta, sin
   cambios de lógica): la voz pasa por un paso alto suave a 120 Hz y un estante −8 dB por debajo de 280 Hz; música −4 dB y
   paso alto a 200 Hz; máster del día 19 dentro del mismo script. `python3 remezclar_voz.py . -4 200 build/remezcla_voz.mp4`
   → `final: -14.1 LUFS, pico real -1.9 dBTP`; `medir_voz` → margen 20,4, graves −11,2 → **cumple**. Esa salida es el
   `n26_ensaladilla_rusa.mp4` entregado. Misma imagen y misma voz: 0 caracteres más.

## Arranque y fotograma 0
- **Fotograma 0** (`miniatura.png`, sin texto): fuente ovalada blanca con filete verde, en tres cuartos, con una cúpula alta
  de ensaladilla que ocupa casi todo el ancho (unos 9/10 de la fuente, ~85 % del ancho del cuadro): dados de patata
  con su capa de mayonesa brillante, dados de zanahoria, guisantes, por encima rodajas de aceituna rellena de pimiento,
  lascas de atún, rodajas de huevo cocido y perejil; brillos que titilan. A la derecha, el hueco de la cucharada con el
  **interior a la vista** (dados, zanahoria y guisantes) y la cuchara, colmada, saliendo de él con un hilo de mayonesa que se
  estira hasta el hueco. Fondo granate de barra para que la crema, el naranja y el verde salten.
  A 150 px (`control/miniatura_150px.png`) se lee «fuente de ensaladilla con huevo y aceitunas».
- Movimiento desde el fotograma 0: la cuchara sube (960 → 740 px) con su cucharada, el hilo de mayonesa se estira y adelgaza,
  cae un guisante a 0,6 s, gotas de mayonesa, brillos y acercamiento rápido (×0,90 → ×1,02).
- **Primer corte a 1,7 s**: corte duro a un primer plano de la cucharada y la cúpula (×1,50 → ×1,64), en un marco entre el
  título y la píldora (nada pasa por encima del texto). Primer cambio de escena a 4,5 s.
- Fotogramas 0, 1 y 2 s: diferencia media de luminancia 19,0 (0→1), 28,2 (1→2), 32,5 (0→2): claramente distintos
  (`control/arranque_0_1_2s.jpg`, `control/tira_0-5s.jpg`).

## Escenas (8) y voz
| # | Escena | Pantalla | Voz |
|---|---|---|---|
| 1 | gancho (0–4,5 s) | **3** errores *que la estropean* · píldora «ensaladilla rusa» | Ensaladilla rusa cremosa, como la de bar: tres errores que la estropean. |
| 2 | Error 1 | Pelarla *antes de cocerla* | Uno: pelar y trocear la patata antes de cocerla. Chupa agua y queda aguada. |
| 3 | Así no falla | Entera *y con piel* · «3 patatas · 2 zanahorias · para 4» | Cuécela entera y con piel, junto a la zanahoria, hasta que un palillo entre sin esfuerzo. |
| 4 | Error 2 | Mezclarla *ya fría* | Dos: mezclar la patata ya fría. Fría, absorbe peor la mayonesa. |
| 5 | Así no falla | Templada, *nunca caliente* · «ni de la nevera ni recién cocida» | Pélala y mézclala templada, nunca caliente: la patata se empapa y queda cremosa. |
| 6 | Error 3 | Toda la mayonesa *de golpe* | Tres: echar toda la mayonesa de golpe. Acaba flotando en salsa y tapa todo lo demás. |
| 7 | Así no falla | Poco *a poco* · «150 g para 4 · atún escurrido» | Ponla poco a poco, unos ciento cincuenta gramos para cuatro, y escurre bien el atún. |
| 8 | cierre (petición COMENTAR) | ¿Con guisantes *o sin guisantes?* · «Cantidades en la descripción» | Y tú, ¿con guisantes o sin guisantes? Las cantidades, en la descripción. |

Dibujos (todos propios, SVG en `custom.js`; no se reutiliza ningún plato de otra carpeta): fuente ovalada con cúpula de
ensaladilla en tres cuartos (dados con cara, canto y capa de mayonesa, zanahoria, guisantes, aceituna rellena, lasca de atún,
rodaja de huevo, hueco con el interior), cuchara colmada; olla de acero con agua y burbujas donde los dados pelados se hinchan,
palidecen, sueltan migas y les entran gotas de agua (✗); la misma olla con tres patatas enteras con piel y dos zanahorias, y
un palillo que entra sin esfuerzo (✓); cuenco de barro con dados fríos azulados y escarcha y un pegote de mayonesa que no se
integra aunque la cuchara remueva (✗); termómetro fría · templada · caliente cuya aguja va a «templada» y la mayonesa se funde
con los dados, que quedan brillantes (✓); tarro de mayonesa que se vuelca entero y el cuenco se inunda con los dados flotando
(✗); tres cucharadas de una en una con contador 0 → 50 → 100 → 150 g y una lata de atún que el tenedor escurre (✓); en el
cierre, la fuente de nuevo. Cifras en Inter 800 (título del gancho, píldoras «Error 1/2/3», chips, contador «150 g»),
legibles a 300 px (`control/hoja_300px.jpg`). Nada animado pasa por encima de un texto (el palillo de la escena 3 se acortó
para no cruzar el chip; el contador «150 g» se movió a la izquierda para que la cuchara no lo cruce).
- Bordes: 90 fotogramas (uno cada 0,5 s), máximo de luminancia en los 40 px exteriores = **35/255**, ningún píxel claro
  (`control/bordes.txt`, `control/bordes_cada_0.5s.jpg`). En el primer pase la fuente del gancho, con el acercamiento, tocaba
  los 40 px laterales en t = 1,0 s (luminancia 200): bajé el acercamiento a ×1,02 antes del render final.

## Voz (ElevenLabs)
- Laura López (`yiWEefwu5z3DQCM79clN`), `eleven_multilingual_v2`, `stability` 0.45, `style` 0.3, `speed` 1.1 (la de los
  cortos recientes: salpicón n25, extra23 y gambones). Cabecera `xi-api-key: proxy-injected`.
- `build.py --voz-seca` antes de gastar: primero 598 caracteres (104 palabras); alargué la frase 6 («…y tapa todo lo demás»)
  para no quedar cerca del mínimo de 40 s, y la segunda pasada seca dio **619 caracteres**. Generadas en una sola pasada:
  **619 caracteres** (límite del encargo: 1.000). Ninguna regeneración; los cambios posteriores fueron solo de imagen y mezcla.
- Coste aproximado: 619 créditos del plan de ElevenLabs (unos 0,15–0,19 € al precio por carácter de Starter/Creator). Ningún
  otro servicio de pago (ni Higgsfield ni Canva). Música y efectos sintetizados en local.
- Tiempo: unos 20 minutos de reloj del contenedor (de las 02:30 a las 02:50, hora de Madrid) entre lectura,
  fuentes, guion, dibujos, tres renders completos (≈1 min cada uno), remezcla y control.

## Fuentes (abiertas con `curl -sSL -A "Mozilla/5.0"` y leídas)
1. Directo al Paladar, «Esta es nuestra receta de ensaladilla rusa clásica favorita» (redacción):
   https://www.directoalpaladar.com/recetas-vegetarianas/esta-nuestra-receta-ensaladilla-rusa-clasica-favorita
   — 4 personas: **3 patatas medianas, 2 zanahorias, 3 huevos**, 100 g de judías verdes, **175 g de mayonesa casera**.
   «Cociendo las verduras **enteras y sin pelar**»; comprobar con un palillo; huevos **10 minutos**; patatas machacadas «sin
   hacerlas puré»; mayonesa: «**150 gramos inicialmente**… ajustamos… con los 25 gramos restantes… **jugosa pero sin flotar en
   salsa**»; sacarla de la nevera media hora antes de comer; mayonesa casera, nunca más de 48 h.
2. Directo al Paladar, «Ensaladilla rusa, la receta de mi madre…» (redacción):
   https://www.directoalpaladar.com/recetas-de-ensaladas/las-recetas-de-nuestras-madres-ensaladilla-rusa-ligera
   — 4 personas: 2 patatas, 2 zanahorias, **100 g de atún**, **8 aceitunas**, 30 g de guisantes, 2 huevos, poca mayonesa (3–4
   cucharadas). «Lo ideal es cocer las patatas y las zanahorias **enteras y sin pelar**. Mi madre… las pelaba y picaba antes de
   cocerlas… pero al hacer esto se pierde sabor». Guisantes «casi prohibidos en otras [partes], así que al gusto».
3. Qué! (que.es), «El truco de los chefs para la ensaladilla rusa más cremosa: patata con piel y mayonesa casera»:
   https://www.que.es/2026/06/06/truco-ensaladilla-rusa-cremosa/
   — patatas enteras, con piel, sin trocear antes de cocer; «**La patata absorbe mucho mejor la mayonesa cuando está templada
   —nunca caliente—**, así que aliñar justo después de pelar es el momento».
4. Directo al Paladar, «Cómo mejorar la ensaladilla rusa, según cuatro chefs…» (artículo de redacción que recoge consejos):
   https://www.directoalpaladar.com/curso-de-cocina/como-mejorar-ensaladilla-rusa-cuatro-chefs-que-clavan-siempre-2
   — «No tiene que ser una ensaladilla puré, **ni coger mucho agua la patata, por eso la cuezo entera y con piel**»; «que se
   atempere antes de comerla».
5. Diari de Tarragona, «El error más habitual al preparar ensaladilla rusa…»:
   https://www.diaridetarragona.com/gastronomia/262377/error-habitual-preparar-ensaladilla-rusa-mejores-chefs-espana.html
   — **escurrir muy bien el atún** (si no, queda aceitosa y la mayonesa pierde la emulsión); «**no abusar de la mayonesa**…
   evitar que la salsa predomine».
6. Diari de Tarragona, «El secreto de una ensaladilla rusa cremosa…»:
   https://www.diaridetarragona.com/gastronomia/recetas/267332/secreto-ensaladilla-rusa-cremosa-meterla-nevera.html
   — patatas machacadas «aún calientes» para que quede cremosa; mayonesa «**poco a poco**… solo la cantidad necesaria… sin
   ocultar el resto de sabores»; el frío prolongado endurece la patata y apaga el sabor.
7. El Cronista, «Este es el error más común a la hora de preparar una ensaladilla rusa…»:
   https://www.cronista.com/espana/viajes-recetas/este-es-el-error-mas-comun-a-la-hora-de-preparar-una-ensaladilla-rusa-segun-los-cocineros-mas-reconocidos/
   — atún sin escurrir: «la patata absorbe grasa de más»; mayonesa añadida poco a poco; los ingredientes «necesitan una salsa
   que los una, no una capa grasa que los tape».
8. Consumer (Eroski), «Ensaladilla rusa»: https://www.consumer.es/alimentacion/ensaladilla-rusa.html
   — 200 g de patata, 150 g de zanahoria, huevo, 90 g de guisantes, bonito, 100 g de mayonesa (pela y trocea antes de cocer:
   justo lo que el vídeo presenta como error; la uso solo para comprobar ingredientes).
9. Guía Infantil, «Receta de ensaladilla rusa casera»: https://www.guiainfantil.com/recetas/verduras/cocidas/receta-de-ensaladilla-rusa-casera-para-ninos
   — huevo **10 minutos**; «**cuando estén templados**, corta las patatas en dados»; 1 lata de atún, guisantes.
10. El Cronista, «Ensaladilla rusa: cómo preparar la mejor receta…» y ¡Hola!, «Consejos para hacer la ensaladilla rusa
    perfecta» (https://www.hola.com/cocina/tecnicas-de-cocina/20190703145084/consejos-para-hacer-ensaladilla-rusa-perfecta/):
    base patata, zanahoria y mayonesa; ¡Hola! plantea la pregunta de la piel en vídeo (no se pudo leer el vídeo).

## Cómo quedan los datos
- **Error 1 · pelar y trocear antes de cocer → chupa agua y queda aguada**: DAP «cuatro chefs» («ni coger mucho agua la
  patata, por eso la cuezo entera y con piel»), que.es (entera y con piel, no trocear antes); DAP clásica y DAP «de mi madre»
  (enteras y sin pelar; la de mi madre: pelarlas antes «se pierde sabor»).
- **Palillo**: DAP clásica («comprobamos con un palillo») y la receta del cocinero de DAP («al pinchar con una brocheta»).
- **Error 2 · mezclarla fría absorbe peor la mayonesa; templada, nunca caliente**: que.es (frase literal), Guía Infantil
  (cortar cuando estén templados), Diari de Tarragona (machacar aún calientes para que quede cremosa; el frío endurece).
- **Error 3 · mayonesa de golpe / de más → flota y tapa**: DAP clásica (150 g y ajustar; «sin flotar en salsa»), Diari de
  Tarragona ×2 (poco a poco; no abusar; que no predomine / sin ocultar sabores), El Cronista (poco a poco; que no los tape).
- **Escurrir bien el atún**: Diari de Tarragona y El Cronista.
- **3 patatas, 2 zanahorias para 4**: DAP clásica (3 y 2 para 4); DAP «de mi madre» (2 y 2 para 4). **150 g de mayonesa para
  4**: DAP clásica (150 g + 25 g de ajuste). **8 aceitunas, 100 g de atún**: DAP «de mi madre»; Guía Infantil, 1 lata.
  **Huevos 10 min**: DAP clásica y Guía Infantil. **Guisantes al gusto**: DAP «de mi madre», Consumer (90 g), Guía Infantil.
- **Sacarla un rato antes de servir**: DAP clásica (media hora), DAP «cuatro chefs» (atemperar), Diari de Tarragona (el frío
  apaga el sabor). En el pie solo pone «un rato antes».

## Qué no pude confirmar (y cómo quedó)
- **Mezclar en templado**: DAP clásica enfría patatas y huevos en agua helada antes de pelar y mezclar, y Consumer las enfría
  del todo: no todas las fuentes coinciden. Lo sostienen que.es, Guía Infantil y Diari de Tarragona; el vídeo dice
  «templada, nunca caliente» (la formulación prudente de que.es) y lo presenta como cuestión de textura, no de ciencia.
- **Por qué la patata templada absorbe mejor**: las fuentes lo afirman pero no lo explican (almidón, etc.); el vídeo no da
  explicación técnica, solo el efecto («se empapa y queda cremosa»).
- **Tiempos de cocción**: DAP clásica 35 min las patatas y 45 las zanahorias; otras fuentes 20–25 min o 15 (troceadas). No
  coinciden: ni el vídeo ni el pie dan minutos; solo «hasta que un palillo entre sin esfuerzo».
- **Cantidad de guisantes**: de 30 a 90 g según la fuente; el pie dice «un puñado» y «a tu gusto».
- **Cuánto aguanta en la nevera**: solo DAP da un dato (mayonesa casera, 48 h); en el pie solo «tómala pronto».
- **Vídeo de ¡Hola! sobre la piel**: no se puede leer desde aquí; no se usa.
- Recetas de Rechupete, Hogarmanía y RTVE: las URL probadas daban 404 y no salieron en la búsqueda para este plato.

## Recetas atribuidas a chefs (no usadas; para que decida el CEO)
Encontré recetas publicadas de ensaladilla rusa atribuidas a cocineros con nombre. No se usan como receta ni se nombran:
- Directo al Paladar, receta siguiendo las recomendaciones del chef Juan Pozuelo:
  https://www.directoalpaladar.com/recetas-de-ensaladas/como-hacer-ensaladilla-rusa-matricula-honor-seguimos-recomendaciones-chef-juan-pozuelo
  (patata con piel a fuego suave «para que no se rompa y no absorba agua»; la cito arriba solo como apoyo de dos datos que
  ya están en otras fuentes: piel/agua y palillo).
- Karlos Arguiñano (OkDiario, Directo al Paladar, El Debate, Diez Minutos), Eva Arguiñano (El Cronista, Diari de Tarragona),
  Alberto Chicote (OkDiario), Martín Berasategui (Diari de Tarragona), Dani García (Trendencias), Jordi Cruz y Alfredo
  Vozmediano (El Español), Pepa Muñoz y Jorge Brazález (¡Hola!). Los consejos de restaurantes citados en DAP y que.es (Atocha
  107, Media Ración, La Deriva, La Maruca Castellana, Zoko Valdemarín) tampoco se nombran.

## Archivos
`n26_ensaladilla_rusa.mp4`, `receta.json`, `custom.css` (tema `ER`, «barra de bar»), `custom.js`, `master.py` (copia del
día 19), `remezclar_voz.py` (copia de la de n25_croquetas), `voz/` (8 tomas + json), `miniatura.png` (fotograma 0 sin texto),
`publicacion.md` (pie de 1.471 caracteres, 5 hashtags, sin fechas), `comentario.txt`, `titulo_youtube.txt` (77 caracteres),
`control/` (fotogramas 0, 1, 2 y cada 5 s, `arranque_0_1_2s.jpg`, `tira_0-5s.jpg`, miniatura a 150 y 300 px, hoja a 300 px,
bordes cada 0,5 s). No se ha tocado nada fuera de `recetas/n26_ensaladilla_rusa/`.

## Pendiente
- Nada del encargo. Detalles menores: el hueco de la cucharada se distingue en grande pero a 150 px se pierde entre la
  textura (a esa escala manda la cúpula con huevo y aceitunas); el chorro del tarro en el error 3 es esquemático.
