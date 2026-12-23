# Solomillo al Pedro Ximénez · n27, reel del feed (formato corto)

variación: 5 · cifra en el título · petición: SEGUIR

Reel del feed para el 27-12 a las 20:30, si el dueño lo aprueba. Una sola variación (5, cifra en el título: «30 minutos»,
comprobada en dos fuentes) y una sola petición (SEGUIR), con voz y en pantalla, en la escena 5, justo después del truco
clave (escena 4). Distintivo pequeño «Recetas de Navidad», sin número; sin «Día N», sin la línea «de 24 recetas» y cierre
sin fechas. La única «mañana» del vídeo es la de la frase de la petición, literal del encargo. Sin nombres de chefs ni de
restaurantes. No es Wellington. Modelos seguidos: extra20, libre_gambones_horno, extra23 y, para el oficio técnico,
n25_salpicon_pulpo (tiempos, gancho en planos, control).

## Resultado
- `n27_solomillo_px.mp4`: **49,2 s**, 1080×1920, 30 fps, H.264 + AAC 192k. **124 palabras**, 9 escenas, voz desde **0,0 s**.
- Audio: mezcla de `build.py` → `master.py` del día 19 (−14,1 LUFS, −2,0 dBTP), pero **medir_voz daba graves −7,8 dB (no
  cumplía)**:
  `n27_solomillo_px.mp4 {"margen_db": 18.1, "graves_db": -7.8, "cumple": false}`
  Remezcla con `remezclar_voz.py` (copia de `n25_croquetas_berasategui/`, paso alto 120 Hz y estante −8 dB en la voz),
  `python3 remezclar_voz.py . -3 200 build/remix.mp4` (música −3 dB y paso alto de 200 Hz en la música; 0 caracteres):
  final **−14,1 LUFS**, **pico real −1,9 dBTP**.
- **`python3 recetas/herramientas/medir_voz.py n27_solomillo_px.mp4`** (salida literal del vídeo entregado):
  `n27_solomillo_px.mp4 {"margen_db": 19.4, "graves_db": -11.4, "cumple": true}` → **cumple**.
- Música: `plantilla/music.py` (marimba, 100 bpm, `transpose` −1, cascabeles 0,15, pad 0,5), **volumen 0,20** (−3 dB más
  en la remezcla). No se usa la bossa de los largos.

## Arranque y fotograma 0
- **Fotograma 0** (`miniatura.png`, sin texto), versión 2 (retoque pedido por el CEO): plato blanco en tres cuartos, grande
  (≈85 % del ancho), con **medallones de carne** bajos y anchos: costra sellada irregular de marrón oscuro a dorado, con
  poros y vetas tostadas, el canto cocido con fibras y solo **un hilo de salsa** por encima. Uno está **partido**: costra
  fina arriba y abajo e interior rosado con degradado (más claro en el centro, gris tostado hacia el borde), fibras finas
  y una gota de jugo que resbala. La **salsa PX** caoba y brillante está **en el plato**, alrededor de la carne. Lleva
  **gajos de patata asada** dorados (guarnición salada), romero, vapor y una cuchara que ya vierte un hilo de salsa. Fondo
  verde botella. A 150 px (`control/miniatura_150px.png`) se lee «carne en medallones con patatas y salsa».
- Gancho en tres planos (sin gastar más voz): general 0–0,9 s → **corte a 0,9 s** a plano medio de los medallones →
  **corte a 2,0 s** a primer plano del medallón partido con la salsa cayendo encima. Ambos planos van recortados en un marco
  entre el título y la píldora: nada pasa por encima del texto.
- Diferencia media de luminancia: 0→1 s **34,7**; 1→2 s **31,7**; 0→2 s **38,4** (`control/arranque_0_1_2s.jpg`,
  `control/tira_0-5s.jpg`).

## Escenas (9) y voz
| # | Escena | Pantalla | Voz |
|---|---|---|---|
| 1 | gancho | En **30** minutos *y jugoso* · píldora «solomillo al Pedro Ximénez» | Solomillo al Pedro Ximénez en treinta minutos: jugoso y con la salsa brillante. |
| 2 | El error | Todo en la sartén… *y se queda seco* | El error: hacerlo entero en la sartén. Se queda seco. |
| 3 | Paso 1 | Medallones *gruesos* · «de 2 a 3 cm» | Córtalo en medallones gruesos, de dos a tres centímetros. |
| 4 | El truco | Fuego fuerte *y fuera al dorar* · «se terminan en la salsa» | El truco: fuego fuerte, y fuera en cuanto se doren. Se terminan en la salsa, y quedan jugosos. |
| 5 | SEGUIR | Cada día, una receta *que sale bien* · Síguenos para la de mañana: · *el redondo relleno* · botón «＋ Seguir» | Cada día, una receta que sale bien. Síguenos para la de mañana: el redondo relleno. |
| 6 | Paso 2 | La misma sartén *y Pedro Ximénez* · «1 vaso · 200 ml» | En la misma sartén, cebolla y dos ajos. Después, un vaso de Pedro Ximénez: unos doscientos mililitros. |
| 7 | Paso 3 | Reduce *hasta que espese* · «1 vaso de caldo · maicena» | Fuego fuerte hasta que se vaya el alcohol; luego, un vaso de caldo y una cucharadita de maicena. Tritura y reduce hasta que espese. |
| 8 | Paso 4 | **3–4 min** *en la salsa* · «a fuego medio» | Vuelve la carne a la salsa: tres o cuatro minutos. |
| 9 | cierre | Jugoso… *y brillante* · «Cantidades en la descripción» | Jugoso y brillante. Las cantidades, en la descripción. |

Dibujos (todos propios, SVG en `custom.js`; no se reutiliza ningún plato de otra carpeta, tampoco el solomillo del Wellington
del día 20): medallón de carne en tres cuartos, bajo y ancho (cara cruda → costra sellada irregular con poros y vetas, canto
con fibras, hilo de salsa), medallón partido con el interior rosado en degradado, fibras y gota de jugo (que en el error pasa
a gris, encoge y pierde el jugo), gajos de patata asada, plato blanco con pozo y salsa, sartén de hierro, llamas, pieza de
solomillo con su telilla en la tabla y cuchillo que corta cuatro medallones, regla, plato de espera, vaso de PX que vierte,
cebolla y ajos, jarra de caldo, batidora, cuchara napada, reloj 0 → 4 min y la rodaja de redondo relleno con su espiral y el
bramante. Cifras en Inter 800 (título del gancho, chips, título del paso 4, reloj), legibles a 300 px (`control/hoja_300px.jpg`).
Nada animado pasa por encima de un texto (vapor, cuchara y medallones que saltan quedan por debajo de y≈640).
- Bordes: 99 fotogramas (uno cada 0,5 s), máximo de luminancia en los 40 px exteriores = **35/255**, ningún píxel claro
  (`control/bordes.txt`, `control/bordes_cada_0.5s.jpg`). En el primer pase el mango de las sartenes llegaba al borde
  derecho: lo acorté. En el retoque, la cuchara del plano general rozaba el borde a 0,5 s (139/255): la acerqué 45 px.

## Voz (ElevenLabs)
- Laura López (`yiWEefwu5z3DQCM79clN`), `eleven_multilingual_v2`, `stability` 0.45, `style` 0.3, `speed` 1.1 (la de los
  cortos recientes). Cabecera `xi-api-key: proxy-injected`.
- `--voz-seca` antes de gastar: 9 tomas, 697 caracteres; después cambié la frase 7 (quité «dos minutos», que solo daba una
  fuente) y la seca dio 712. Generadas: **712 caracteres**. Daba 126 palabras y 49,7 s, así que regeneré solo la toma 8
  (quitando «y listo»): `--voz-seca` 50 → **50 caracteres**. **Total: 762 caracteres** (límite 1.000).
- Coste aproximado: 762 créditos del plan de ElevenLabs (≈0,20 € al precio por carácter de Starter/Creator). Ningún otro
  servicio de pago (ni Higgsfield ni Canva). Música y efectos sintetizados en local.
- Tiempo: unos 15 minutos de reloj del contenedor según `TZ=Europe/Madrid date` (02:57–03:10), más el tiempo de
  pensamiento; dos renders completos/parciales (≈1,5 min cada uno).

## Fuentes (abiertas con `curl -sSL -A "Mozilla/5.0"` y leídas)
1. Directo al Paladar, «Solomillo de cerdo al Pedro Ximénez: una receta de fiesta, pero barata…»:
   https://www.directoalpaladar.com/recetas-de-carnes-y-aves/solomillo-cerdo-al-pedro-ximenez-receta-fiesta-barata-que-puedes-hacer-todo-ano
   — 3 personas: 1 solomillo, **200 ml de PX**, **200 ml de caldo**, 1 cebolla, **2 ajos**, 1 cucharada de maicena, sal,
   pimienta, aceite. **Tiempo total 30 min** (10 + 20). «Medallones anchos, de unos **tres centímetros**, pues el solomillo
   se hace muy rápido y así quedará la carne más **jugosa**»; **fuego fuerte**; misma sartén, cebolla y ajo; vino a fuego
   fuerte unos 2 min «para que **se evapore el alcohol**»; caldo y maicena, reducir 10 min, **batidora**; medallones de
   vuelta **4 min**. Se puede preparar con antelación.
2. A mi manera cocinando, «Solomillo al Pedro Ximénez: **en 30 minutos**, una receta para lucirse»:
   https://amimaneracocinando.com/solomillo-cerdo-pedro-ximenez/
   — **Tiempo total 30 minutos**; medallones gruesos; sellar a temperatura media-alta; «**No sobrecocinar en el sellado**:
   solo queremos dorar la superficie. **El resto de la cocción se hace en la salsa**»; misma sartén, cebolla y 2 ajos;
   225 ml de PX, subir el fuego «para que el **alcohol se evapore**»; 325 ml de caldo; **triturar**; **1 cucharadita de
   maicena**; medallones en la salsa **entre 3 y 5 minutos**, «jugosos y tiernos»; la salsa se puede hacer el día antes.
3. Canal Sur, blog del programa «Cómetelo», «Solomillo al PX»: https://blogs.canalsur.es/cometelocs/2026/02/25/solomillo-al-px/
   — dorar **brevemente** a **fuego alto** y reservar; misma sartén, cebolla y ajos; desglasar con **1 vaso de PX**; caldo,
   **triturar**, maicena, hervir 5 min; medallones **2 o 3 minutos** a fuego medio. (Ver «Chefs».)
4. La Cocina de Lila: https://www.lacocinadelila.com/solomillo-al-pedro-ximenez/ — 2–3 raciones, ~500 g de solomillo,
   medallones de **unos 2 cm**, fuego alto, 10 g de maicena.
5. Que.es: https://www.que.es/cocina/solomillo-pedro-ximenez.html — 500 g de solomillo (uno) para 2; terminar los
   medallones en la salsa unos 5 min.
6. Consumer (Eroski), solomillo con foie y reducción de PX (otra receta, solo para el grosor):
   https://www.consumer.es/alimentacion/solomillo-de-cerdo-con-foie-de-pato-y-reduccion-de-pedro-ximenez.html — rodajas
   de **unos 2 cm**.
7. El Corte Inglés (recetario), solomillo ibérico al PX — la página dio **403** con curl; solo vi el extracto del buscador:
   «marcar… y retirarlas en cuanto estén doradas para que queden jugosas y no se resequen». No cuenta como fuente abierta.

## Cómo quedan los datos
- **30 minutos** (cifra del título y del rótulo): DAP (tiempo total 30 min) y A mi manera (tiempo total 30 min).
- **Medallones de 2 a 3 cm**: DAP (3 cm), Lila (2 cm), Consumer (2 cm); A mi manera, «gruesos».
- **El error / el truco** (sellar fuerte, sacar al dorar, terminar en la salsa; si no, se queda seco): A mi manera («no
  sobrecocinar… el resto de la cocción se hace en la salsa»), DAP («se hace muy rápido… más jugosa»), Canal Sur («dorar
  brevemente»); el extracto de El Corte Inglés lo dice con «no se resequen».
- **Misma sartén, cebolla y dos ajos**: DAP, A mi manera, Canal Sur. **1 vaso ≈ 200 ml de PX**: DAP (200), A mi manera (225),
  Canal Sur (1 vaso).
- **Fuego fuerte hasta que se vaya el alcohol**: DAP y A mi manera. **1 vaso de caldo**: DAP (200 ml), Canal Sur (1 vaso).
  **1 cucharadita de maicena**: A mi manera y Lila (10 g); DAP dice cucharada. **Triturar**: DAP, A mi manera, Canal Sur.
- **3–4 min en la salsa**: DAP 4, A mi manera 3–5, Canal Sur 2–3, Que.es 5.
- **Para 2–3 personas, ~500 g**: DAP (3), Lila (2–3, 500 g), Que.es (500 g para 2).
- **Salsa con antelación**: DAP y A mi manera.

## Qué no pude confirmar (y cómo quedó)
- **«Dos minutos» a fuego fuerte para el vino**: solo DAP; fuera de la voz (se dice «hasta que se vaya el alcohol»).
- **Reducir «hasta que brille» / napar**: ninguna fuente lo dice con esas palabras (A mi manera atribuye el brillo a una
  cucharada de mantequilla opcional, que solo da ella). La voz dice «hasta que espese»; «brillante» queda como promesa del
  aspecto (la salsa reducida de PX lo es), en el gancho y el cierre. Mantequilla y ralladura de naranja: fuera.
- **Secar la carne antes de sellar** y **no moverla**: solo A mi manera; fuera.
- **Medallones de 3 cm exactos**: solo DAP; el vídeo dice «de 2 a 3».
- **Cantidad de maicena**: DAP dice cucharada; A mi manera y Lila, cucharadita (10 g). Va «cucharadita».
- Hogarmanía, Recetas de Rechupete, RTVE y ¡Hola!: las URL probadas dieron 404 y no salieron en la búsqueda para este plato.
- **Chefs (para que decida el CEO)**: la receta de Canal Sur es del programa «Cómetelo», que presenta un cocinero; la página
  no lo nombra ni le atribuye la receta, así que solo la usé como tercera fuente de contraste (todos los datos del vídeo
  están ya en DAP y A mi manera sin ella). En la búsqueda salió también «Taberna Rafaé» (un restaurante de Córdoba) con su
  solomillo al PX: no la abrí (403) ni la uso ni la nombro. Nada en el vídeo ni en el pie nombra chefs ni restaurantes.

## Archivos
`n27_solomillo_px.mp4`, `receta.json`, `custom.css` (tema `PX`, «bodega»), `custom.js`, `master.py` (copia del día 19;
solo cambia el nombre del archivo), `remezclar_voz.py` (copia de n25_croquetas), `voz/` (9 tomas + json), `miniatura.png`
(fotograma 0 sin texto), `publicacion.md` (pie de ~1.460 caracteres, 5 hashtags, sin fechas), `comentario.txt`,
`titulo_youtube.txt`, `control/` (fotogramas 0, 1, 2 y cada 5 s, `arranque_0_1_2s.jpg`, `tira_0-5s.jpg`, miniatura a 150 y
300 px, hoja a 300 px, bordes cada 0,5 s). No se ha tocado nada fuera de `recetas/n27_solomillo_px/`.

## Retoque (versión 2, devuelto por el CEO por la norma de diseño)
- Motivo: en el fotograma 0 y a 150 px los medallones parecían pastelitos de chocolate (cúpula lisa con glaseado que gotea)
  y el corte rosa, una capa de bizcocho.
- Cambios, sin voz nueva (**0 caracteres**) y sin tocar los tiempos (49,2 s): medallones más bajos y anchos con costra
  irregular, poros y vetas, sin cúpula ni glaseado. Corte con degradado, fibras finas y gota de jugo. Salsa sobre todo en el
  plato y en un hilo por encima. Gajos de patata asada en el plato, además del romero. El mismo dibujo vale para todas las
  escenas con medallones (error, sellado, vuelta a la salsa, gancho y cierre).
- Remontado, `master.py` (−14,1 LUFS; medir_voz otra vez −7,8 de graves: no cumple) y `remezclar_voz.py . -3 200`:
  **−14,1 LUFS, −1,9 dBTP**. Salida literal:
  `n27_solomillo_px.mp4 {"margen_db": 19.4, "graves_db": -11.4, "cumple": true}`. Miniatura y control rehechos.

## Pendiente
- Nada del encargo. Detalles menores: el medallón del error, solo en la sartén, se parece algo a un trozo de bizcocho hasta
  que se pone gris; el reloj del paso 4 llega a «4 min» al final de la escena (el título dice 3–4).
