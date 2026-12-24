# Sorbete de limón al cava · n29, reel del feed (formato corto)

variación: 5 · cifra en el título («Solo 3 ingredientes») · petición: COMENTAR · arranque_zoom: NO

Reel del feed para el 29-12 a las 20:30, si el dueño lo aprueba. UNA variación: la cifra comprobada «3 ingredientes» va en el título
del gancho («Solo **3** *ingredientes*»), en la voz («con solo tres ingredientes») y en el título de la publicación. UNA petición,
COMENTAR, con voz y en pantalla una sola vez, en el cierre: título «¿Con cava *o sin alcohol?*» + píldora «Cuéntamelo en comentarios»;
voz «¿Tú lo prefieres con cava o sin alcohol? Cuéntamelo en los comentarios.» (y la misma pregunta en `comentario.txt`).
Distintivo pequeño «Recetas de Navidad», sin número; sin «Día N», sin fechas. Sin nombres de chefs ni de restaurantes. Lleva alcohol:
el pie dice «es para adultos» y da la versión sin alcohol; nada anima a beber (se habla de postre y de sobremesa).
Modelos: n28_bunuelos_bacalao (estructura de carpeta, `timing`, remezcla), extra20, n26_ensaladilla_rusa y n25_salpicon_pulpo.

## Resultado
- `n29_sorbete_limon_cava.mp4`: **40,7 s**, 1080×1920, 30 fps, H.264 + AAC.
- **106 palabras** de voz, 6 escenas. Voz desde **0,0 s** («Sorbete» empieza en 0,00 s).
- Audio: **−14,1 LUFS** integrados, **pico real −1,8 dBTP** (salida de `remezclar_voz.py`).
- Música: `plantilla/music.py` (caja de música, 100 bpm, `transpose` +3, cascabeles 0,2, pad 0,5), **volumen 0,20** (≤ 0,25) y, en la
  remezcla, −4 dB más con paso alto a 200 Hz. Sin contrabajo ni bombo.
- **`python3 recetas/herramientas/medir_voz.py n29_sorbete_limon_cava.mp4`** (salida literal del vídeo entregado):
  `n29_sorbete_limon_cava.mp4 {"margen_db": 16.4, "graves_db": -8.4, "cumple": true}` → **cumple**.
- **`python3 recetas/herramientas/control_cifras.py recetas/n29_sorbete_limon_cava`** (salida literal):
  ```
  == 
    1. pantalla: 3 | voz: 3
    2. pantalla: 750 ml, 1 l | voz: 1 l, 750 ml
    → cumple
  ```
  Mirado a ojo: los dibujos no llevan ninguna cifra (la tarrina pone «HELADO DE LIMÓN», sin litros; la botella, etiqueta lisa). En el pie
  están «1 litro de helado de limón» y «1 botella de cava de 750 ml», como en la píldora y la voz de la escena 2 («un litro»,
  «setecientos cincuenta mililitros»); y «3 ingredientes» en el título y el texto.

### Cómo se llegó al audio
1. `build.py` (mezcla de la plantilla): `medir_voz` → `{"margen_db": 15.0, "graves_db": -5.7, "cumple": false}` (la fundamental de
   Laura López cae en la banda de graves, como en n26–n28).
2. `remezclar_voz.py` (copia de la de n28, sin cambios de lógica): voz con paso alto a 120 Hz y estante −8 dB por debajo de 280 Hz,
   música −4 dB y paso alto a 200 Hz, máster dentro del script: `python3 remezclar_voz.py . -4 200 build/remezcla_voz.mp4` →
   `final: -14.1 LUFS, pico real -1.8 dBTP`; esa salida es el mp4 entregado. `master.py` (copia de n28) queda en la carpeta, no hizo falta.

## El plato (lo primero): la copa
Dos propuestas dibujadas y renderizadas antes de animar (`control/plato_a.png`, `control/plato_b.png` y sus versiones a 150 px):
- **A · copa alta entera en tres cuartos** (tulipa con pie): sorbete amarillo pálido granizado, espuma cremosa que sube por encima del
  borde con una gota que resbala por fuera, ralladura de limón, rodaja encajada en el borde, cristal empañado con gotas; la botella entra
  por la derecha y el chorro de cava cae en la espuma; limón entero y medio limón en la mesa.
- **B · primer plano** de la parte alta de la copa (×2), la espuma ocupa casi todo el ancho y el chorro entra por la izquierda.
- **Ganó la A**: a 150 px se lee «copa de sorbete» de un vistazo gracias al pie y a la silueta de tulipa; en la B, sin pie, la copa se
  confunde con un vaso de cerveza o un batido, y a ×2 la ralladura parece fideos de colores. La B se aprovecha como plano corto del gancho
  (dentro de una tarjeta con marco, a 0,85 s), igual que hizo n28 con su primer plano.
- **Rehecha dos veces antes de seguir**: (1) las tiras de piel de limón onduladas parecían gusanos y los bultos de espuma tenían bordes
  grises que se salían de la copa → la ralladura pasó a hebras finas y cortas, y la espuma a bultos del mismo degradado que se funden en
  una nube; (2) el interior parecía limonada (burbujas grandes, color plano) → burbujas finas, vetas cremosas, grano helado con ruido
  fractal y velo de escarcha en el cristal, para que se lea «helado y cremoso» y no «vaso de leche» ni refresco.
- Comparada con los arranques de extra20, n25_croquetas, libre_gambones y n28_bunuelos: mismo tamaño de protagonista en el cuadro y
  luz de foco detrás; el punto más flojo es el chorro, fino a 150 px (se lee mejor en movimiento que quieto).

### Lista de comprobación del plato
- **Volumen y sombras**: cáliz con sombreado de cilindro (bordes oscuros, centro claro), reflejos largos del cristal, pie con sombra en la
  mesa y brillo dorado; espuma en bultos con pliegues en sombra y brillos arriba. **Tres cuartos**: borde y pie en elipse, nunca desde arriba. ✔
- **Brillos donde toca**: reflejos del cristal, brillo de cada gota de condensación, brillo de la espuma y de la rodaja; el chorro lleva un
  hilo de luz. ✔
- **Textura que se lea**: grano helado (granizado) en el sorbete, burbujas finas que suben, poros de la espuma, hebras de ralladura,
  gajos de la rodaja. ✔
- **Interior a la vista**: el cristal deja ver el sorbete y las burbujas; la espuma desborda y una gota cae por fuera. ✔
- **Frescor (es frío)**: cristal empañado con escarcha y gotas que resbalan; en el plano desde abajo, vaho frío que cae por el pie. ✔
- **Contraste de color**: amarillo pálido y crema sobre azul noche profundo (complementario), con el verde de la botella y el amarillo vivo
  del limón; luces doradas desenfocadas de fondo. ✔
- **Ancho**: la copa mide ≈ 440 px, pero el bodegón (limones, copa, botella y chorro) va de x≈80 a x≈1035, ≈ 88 % del ancho; se reconoce
  a tamaño completo (`arranque.png`) y a 150 px (`arranque_150.png`, `control/miniatura_150px.png`). ✔
- **¿Me lo comería?** Sí: se ve helado, cremoso y con burbuja. **Se lee «sorbete helado» de un vistazo**: copa empañada, espuma, ralladura
  y el chorro de cava cayendo.
- **El mismo plato en el arranque y en el cierre** (`ILL.copa`, modos `hook` y `fin`). Dibujo nuevo: no se reutiliza ningún dibujo de otra
  carpeta (solo los ayudantes genéricos de SVG que ya usaba n28).

## Arranque y fotograma 0 (arranque_zoom: NO, sin acercamiento de cámara)
- **Fotograma 0** (`arranque.png`; `miniatura.png` es el mismo sin textos): la copa alta empañada en tres cuartos con la espuma
  desbordando, ralladura, rodaja en el borde y burbujas; la botella vierte desde la derecha y el chorro de cava cae en la espuma; limones en
  la mesa. Texto: distintivo pequeño, título «Solo **3** *ingredientes*», píldora «sorbete de limón al cava».
- **Nunca plano quieto**: desde el fotograma 0 se mueven el chorro (ondula y lleva burbujas), las salpicaduras, las burbujas que suben
  dentro de la copa, las que estallan en la espuma y las luces del fondo. Voz desde 0,0 s.
- **Cambios de plano por corte, sin zoom**: 0,85 s → primer plano del chorro entrando en la espuma (tarjeta con marco); 1,67 s (voz «con
  solo tres») → la copa sola desde más abajo, con vaho frío por el pie; 3,32 s (voz «cremoso») → primer plano de la espuma con la ralladura
  cayendo. Cortes 2.º y 3.º calculados con las marcas de tiempo de la voz.
- Fotogramas 0, 1 y 2 s: diferencia media de luminancia **48,0** (0→1), **37,1** (1→2), **19,2** (0→2): claramente distintos
  (`control/arranque_0_1_2s.jpg`, `control/tira_0-5s.jpg`). En un primer pase el primer corte iba a 1,0 s y el fotograma de 1 s era igual
  que el 0: lo adelanté a 0,85 s.

## Escenas (6) y voz
| # | Escena | Pantalla | Voz |
|---|---|---|---|
| 1 | gancho (0–6,4 s) | Solo **3** *ingredientes* · «sorbete de limón al cava» | Sorbete de limón al cava, con solo tres ingredientes: cremoso, helado y listo en un momento. |
| 2 | Solo esto | Helado, cava *y limón* · «1 litro de helado de limón» · «750 ml de cava» · «ralladura de limón» | Un litro de helado de limón, una botella de cava de setecientos cincuenta mililitros y un limón. |
| 3 | El porqué | Todo *muy frío* · «si el cava está templado, deshace el helado» | Todo muy frío: el helado, recién sacado del congelador, y el cava, de la nevera. Si el cava está templado, deshace el helado. |
| 4 | El porqué | Bate *lo justo* · «si te pasas, queda líquido» | Échalo todo en el vaso de la batidora y bate poco, lo justo para mezclar. Si te pasas, se queda líquido. |
| 5 | Al servir | Sírvelo *al momento* · «si espera, se separa» | Sírvelo al momento en copas altas, porque si espera, se separa. Y por encima, ralladura de limón. |
| 6 | cierre (COMENTAR) | ¿Con cava *o sin alcohol?* · «Cuéntamelo en comentarios» | ¿Tú lo prefieres con cava o sin alcohol? Cuéntamelo en los comentarios. |

Dibujos (todos nuevos, SVG en `custom.js`): copa alta empañada (gancho, cierre, servir y viñetas); escena 2, aparecen la tarrina de helado
de limón, la botella de cava y el limón con su rodaja al ritmo de la voz; escena 3, la botella en un cubitero con hielo y gotas, la tarrina
con escarcha, vaho frío que cae, ✓, y viñeta roja «✗» con una copa aguada sin espuma (cava templado); escena 4, batidora de vaso que gira
unos segundos (cuchillas, remolinos) y para, y viñeta ✗ con la copa aguada (si te pasas); escena 5, la jarra vierte el sorbete y la copa
se llena, sube la espuma, cae la ralladura y ✓. Cifras en Inter 800 (título y píldoras), legibles a 300 px (`control/hoja_300px.jpg`).
Nada animado pasa por encima de un texto (la jarra de la escena 5 queda por debajo de la píldora y se desvanece en vez de salir por el
borde). Bordes: 81 fotogramas, uno cada 0,5 s, máximo de luminancia en los 40 px exteriores **59/255** (`control/bordes.txt`,
`control/bordes_cada_0.5s.jpg`); en un pase anterior daba 255 (primeros planos cortados por el borde, la botella y una ✗ pegadas al borde):
los primeros planos van ahora en una tarjeta con marco, la botella se funde antes del borde y las ✗ se metieron hacia dentro.

## Voz (ElevenLabs)
- Laura López (`yiWEefwu5z3DQCM79clN`), `eleven_multilingual_v2`, `stability` 0.45, `style` 0.3, `speed` 1.1 (la de los cortos
  recientes). Cabecera `xi-api-key: proxy-injected`.
- `build.py --voz-seca` antes de gastar: **585 caracteres**. Generadas en una sola pasada: **585 caracteres** (límite 1.000).
  Ninguna regeneración: los cambios posteriores fueron solo de imagen y mezcla. Ningún otro servicio de pago.

## Fuentes (abiertas con `curl -sSL -A "Mozilla/5.0"` y leídas)
1. ¡Hola!, «Sorbete de limón al cava» (2019): https://www.hola.com/cocina/recetas/20191220155659/sorbete-limon-cava/
   — **dos ingredientes: 1 botella de cava y 500 ml de helado de limón**; «Debemos utilizar el **cava muy frío**, ya que de lo contrario
   **nos deshará rápidamente el helado**»; recipiente de la nevera; «Mezclamos con una batidora **ligeramente**, pues de lo contrario
   **se quedaría demasiado líquido**»; adorno de hierbas; brut, seco o semiseco (el semiseco, el más dulce).
2. Recetas de Rechupete, «Sorbete de limón al cava para Navidad»: https://www.recetasderechupete.com/sorbete-de-limon-al-cava/
   — **1 l de helado de limón, 1 botella de cava** y 200 ml de nata; helado «todavía congelado», cava «**muy frío**»; triturar en la
   batidora; copas de flauta; tiras de piel de limón; «importante **prepararlo justo antes de tomarlo**, porque los ingredientes **se
   separan** fácilmente»; tener las copas preparadas; versión para niños: «retirar el cava».
3. ¡Hola!, «Sorbete de limón: la receta con mejor cremosidad» (2023): https://www.hola.com/cocina/recetas/20230525232610/sorbete-de-limon/
   — **1 litro de helado de limón, 750 ml de cava** y 200 g de nata; «Añade el cava muy frío»; triturar hasta una mezcla cremosa.
4. Directo al Paladar, «Sorbete de limón al cava: la receta más clásica y fácil»:
   https://www.directoalpaladar.com/postres/sorbete-de-limon-al-cava-receta-para-el-menu-de-fin-de-ano
   — versión casera con almíbar; se sirve en copas «adornadas con **ralladura de cáscara de limón**»; remite a su sorbete sin alcohol.
5. Okdiario, «Sorbete de limón al cava»: https://okdiario.com/recetas/sorbete-limon-cava-1970884 — 1 l de helado, ½ botella de cava,
   nata, vodka; **ralladura de limón** por encima; «servir muy frío».
6. Consumer (Eroski), «Sorbete de limón al cava con Thermomix»: https://www.consumer.es/?p=149211 — 250 g de helado de limón, 300 ml
   de cava y hielo.
7. Que.es, «Cómo preparar el sorbete de limón al cava…»: https://www.que.es/cocina/como-preparar-sorbete-limon-cava.html — «el mejor
   momento de preparar este sorbete… es a la hora de consumirlo porque al cabo de un tiempo los ingredientes **tienden a separarse**»;
   copas en el congelador.
8. El Corte Inglés, «Sorbete de cava» (https://www.elcorteingles.es/aptc/sorbete-de-cava/): da 403 con curl; solo lo vi en el extracto
   del buscador (1 botella de cava brut + 1 tarrina de 1 kg de helado de limón). No lo uso como fuente.

## Cómo quedan los datos
- **«3 ingredientes»**: la base de dos ingredientes (helado de limón + cava) es la de ¡Hola! 2019 (y la de El Corte Inglés en el extracto);
  el tercero, la **ralladura de limón** de adorno, está en Directo al Paladar y Okdiario (tiras de piel: Rechupete y Que.es). Se dice en la
  voz («y un limón»), en la píldora y en el pie, así que cuenta. Rechupete y ¡Hola! 2023 añaden **nata** (serían 4): no la uso ni la
  menciono, para que el título no engañe.
- **Cantidades**: 1 litro de helado + 1 botella de 750 ml: Rechupete (1 l + 1 botella) y ¡Hola! 2023 (1 l + 750 ml). Las proporciones de
  las fuentes varían mucho (de 500 ml a 1 l de helado por botella); 1 l por botella es la que más se repite. Sin raciones: ninguna fuente
  las da de forma clara, así que el pie no dice para cuántos.
- **El porqué** (sostenido por fuentes): cava muy frío o deshace el helado (¡Hola! 2019; «muy frío» también en Rechupete y ¡Hola! 2023);
  batir ligeramente o queda demasiado líquido (¡Hola! 2019); servir al momento porque se separa (Rechupete y Que.es).
- **«Batir lo justo para no perder la burbuja»** (propuesta del encargo): **ninguna fuente lo dice**; fuera. Uso el porqué que sí está:
  «si te pasas, se queda líquido».
- **Versión sin alcohol**: Rechupete (retirar el cava) y Directo al Paladar (sorbete de limón sin alcohol). Una búsqueda sugería gaseosa o
  agua con gas en lugar de cava, pero no lo encontré en dos fuentes fiables: fuera.
- **Copas frías / en el congelador**: solo Que.es → fuera del vídeo y del pie. «Copas altas»: Rechupete (copas de flauta).
- Ninguna fuente atribuye la receta a un chef ni a un restaurante.

## Entrega
`n29_sorbete_limon_cava.mp4`, `receta.json`, `custom.css`, `custom.js`, `miniatura.png` (fotograma 0 sin texto), `arranque.png`,
`arranque_150.png`, `publicacion.md` (título y pie, ≈ 1.250 caracteres, 5 hashtags, «para adultos» y versión sin alcohol),
`comentario.txt` (pregunta de dos bandos), `titulo_youtube.txt` (93 caracteres), `control/` (dos propuestas de la copa a tamaño completo y a
150 px, fotogramas 0, 1, 2 y uno cada 5 s, `arranque_0_1_2s.jpg`, `tira_0-5s.jpg`, `bordes.txt`, `bordes_cada_0.5s.jpg`, `hoja_300px.jpg`,
`arranque_300.png`, `miniatura_150px.png`), `remezclar_voz.py` y `master.py` (copias locales), `voz/` (tomas y marcas de tiempo).

## Retoque (petición del publicador, solo dibujo y colocación)
Mismo guion, mismas tomas de voz (**0 caracteres nuevos**), misma mezcla.
1. **«Sírvelo al momento»**: la copa sube y se reduce (borde en y = 800, ×0,72; el pie acaba en y ≈ 1330), así que queda entera por encima
   del subtítulo. La jarra es más pequeña y vierte desde más arriba, sin tocar la píldora.
2. **Boca de la botella** (fotograma 0, cierre y primer plano del chorro): había un cuadrito oscuro donde nacía el chorro, porque el chorro
   arrancaba en contra del cuello y se retorcía. Ahora sale por la boca en la dirección del cuello y se dibuja debajo de la botella, así que
   el cava sale limpio. La botella baja 33 px para separarse de la píldora.
3. **Tarrina**: el rótulo va en dos líneas, «HELADO» / «DE LIMÓN», más pequeño y dentro de la banda.
4. **Gancho**: distintivo en y = 236–284 (como en los demás reels), título desde y = 300 y píldora en y = 540. La copa del plano general baja
   a y = 950 y pasa a ×1,0. Los primeros planos (tarjeta con marco) bajan a y = 620–1580 y la copa desde abajo, a y = 900 (×1,15).
5. **Cuerpo de la copa más «helado»**: de 60 a 16 burbujas sueltas, más finas y tenues; grano helado más marcado; 120 cristalitos de hielo y
   grumos cremosos.
Medidas del vídeo retocado: **40,7 s**, **−14,1 LUFS**, **−1,8 dBTP**; `medir_voz` → `{"margen_db": 16.4, "graves_db": -8.4, "cumple": true}`;
`control_cifras` → cumple (igual que arriba); bordes, máximo **59/255**; fotogramas 0, 1 y 2 s: 48,0 / 37,1 / 19,2. Renovados `arranque.png`,
`arranque_150.png`, `miniatura.png` y `control/`.
