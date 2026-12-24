# Buñuelos de bacalao · n28, reel del feed (formato corto)

variación: 3 · «así no, así sí» · petición: GUARDAR · arranque_zoom: SÍ

Reel del feed para el 28-12 a las 13:30, si el dueño lo aprueba. UNA variación: en el arranque se comparan un buñuelo plano,
pálido y aceitoso (así no, viñeta pequeña con píldora roja) y el plato de buñuelos inflados y dorados con uno abierto y el
bacalao a la vista (así sí, el que manda en el encuadre). Después, por qué pasa (aceite frío, demasiados a la vez) y cómo sale bien.
UNA petición, GUARDAR, con voz y en pantalla una sola vez, en el cierre: «Guárdalo para Nochevieja: las cantidades están abajo»
(pantalla: título «Guárdalo *para Nochevieja*» + píldora «Las cantidades están abajo»). Distintivo pequeño «Recetas de Navidad»,
sin número; sin «Día N», sin fechas. Sin nombres de chefs ni de restaurantes. Modelos: n27_patatas_gratinadas (misma petición),
n26_ensaladilla_rusa, n25_salpicon_pulpo y extra20 (formato corto, voz, `timing`, máster).

## Resultado
- `n28_bunuelos_bacalao.mp4`: **46,5 s**, 1080×1920, 30 fps, H.264 + AAC.
- **113 palabras** de voz, 8 escenas. Voz desde **0,0 s** («Buñuelos» empieza en 0,00 s).
- Audio: **−14,0 LUFS** integrados, **pico real −1,8 dBTP**.
- Música: `plantilla/music.py` (marimba, 102 bpm, `transpose` +1, cascabeles 0,15, pad 0,5), **volumen 0,20** (≤ 0,25). Sin
  contrabajo ni bombo.
- **`python3 recetas/herramientas/medir_voz.py n28_bunuelos_bacalao.mp4`** (salida literal del vídeo entregado):
  `n28_bunuelos_bacalao.mp4 {"margen_db": 21.2, "graves_db": -9.9, "cumple": true}` → **cumple**.
- **`python3 recetas/herramientas/control_cifras.py recetas/n28_bunuelos_bacalao`** (salida literal):
  ```
  4. pantalla: 200 g, 300 ml, 150 g | voz: 300 ml, 150 g, 200 g
  5. pantalla: 3, 400 g | voz: 3, 400 g
  6. pantalla: 180 °C, 2 | voz: 180 °C, 2
  aviso · números en los dibujos (custom.js), míralos: 180 °C
  → cumple
  ```
  Mirado a ojo: el termómetro de la escena 6 pone «180 °C», como el título y la voz; el contador de la escena 5 va 1 → 2 → 3,
  como «3 huevos». No hay otras cifras dibujadas. Todas están en el pie (300 ml, 150 g, 200 g, 3 huevos, 400 g, 180 °C, dos cucharillas).

### Cómo se llegó al audio
1. `build.py` (mezcla de la plantilla): −14,5 LUFS, pero `medir_voz` → `{"margen_db": 15.8, "graves_db": -6.7, "cumple": false}`
   (la fundamental de Laura López cae en la banda de graves, como en n26 y n27).
2. `remezclar_voz.py` (copia de la de n27, que viene de n25_croquetas; sin cambios de lógica): voz con paso alto a 120 Hz y estante
   −8 dB por debajo de 280 Hz, música −4 dB y paso alto a 200 Hz, máster (≈ −14 LUFS, pico ≤ −1 dBTP) dentro del script:
   `python3 remezclar_voz.py . -4 200 build/remezcla_voz.mp4` → `final: -14.0 LUFS, pico real -1.8 dBTP`; esa salida es el mp4
   entregado. `master.py` (copia del día 19 vía n27, con el nombre de esta carpeta) queda en la carpeta pero no hizo falta aparte.

## El plato (lo primero)
Dos propuestas dibujadas y renderizadas antes de animar (`control/plato_a.png`, `control/plato_b.png` y sus versiones a 150 px):
- **A · plato blanco en tres cuartos**: pirámide de siete buñuelos enteros y uno abierto delante, con la miga a la vista; gajo de
  limón, perejil y cuenco de alioli; vapor.
- **B · tabla de madera con papel de estraza**: cinco buñuelos sueltos y uno partido en dos mitades delante; alioli y limón.
- **Ganó la A**: el blanco del plato recorta el dorado sobre el fondo azul petróleo y a 150 px se lee «plato de buñuelos»; en la B
  la madera y el papel tienen casi el mismo tono que la fritura y el conjunto se empasta. Además la pirámide da sensación de abundancia.
- Lo rehíce dos veces antes de seguir: (1) contornos demasiado rizados (parecían coliflor) y miga que parecía de empanada;
  (2) la sombra de volumen ensuciaba el dorado (parecían patatas) y las lascas de bacalao con rayas parecían larvas, así que las
  cambié por trozos irregulares blanco nacarado sin rayas, y la miga por huecos de aire irregulares con la pared en sombra.
  La cáscara del abierto usa la misma costra con bultos que los enteros.

### Lista de comprobación del plato
- **Volumen y sombras**: cada buñuelo es una bola con bultos de masa hinchada, luz arriba a la izquierda, sombra y luz rebotada
  abajo, sombra propia en el plato; plato con canto y sombra. **Vista en tres cuartos**, nunca desde arriba. ✔
- **Brillos donde toca**: brillos de aceite recién frito que titilan en cada buñuelo y en la cáscara del abierto; brillo del alioli y
  del borde del plato. ✔
- **Textura que se lea**: bultos, grietas finas, burbujitas de fritura, poros, motas de perejil en la costra; alvéolos en la miga. ✔
- **Interior a la vista**: el buñuelo abierto delante, con miga esponjosa, huecos de aire, bacalao desmigado y perejil. ✔
- **Vapor** (es caliente): tres columnas de vapor difuminado que suben del montón; en el primer plano, vapor más grueso. ✔
- **Contraste de color**: dorado frente al blanco del plato, verde del perejil, amarillo del limón y cuenco azul petróleo; fondo azul
  petróleo profundo (complementario del dorado). ✔
- **Ancho**: el plato mide 900 px de 1080 (≈ 83 %) a ×1,0 y se acerca a ×1,06 sin tocar los bordes. Se reconoce a tamaño completo
  (`arranque.png`) y a 150 px (`arranque_150.png`, `control/miniatura_150px.png`). ✔
- **¿Me lo comería?** Sí: comparado con los arranques de extra20, n25_croquetas y libre_gambones, está al nivel en volumen y
  tamaño; el punto más débil es el bacalao de la miga, que a 150 px se ve como motas blancas (se lee como «relleno», no como pescado).
- **El mismo plato en el arranque y en el cierre** (`ILL.plato`, modos `hook` y `fin`). Dibujo nuevo: no se reutiliza nada de los
  reels de bacalao anteriores (dia16, croquetas, etc.) ni de otra carpeta.

## Arranque y fotograma 0 (arranque_zoom: SÍ)
- **Fotograma 0** (`arranque.png`; `miniatura.png` es el mismo sin textos): el plato de buñuelos en tres cuartos ocupando ≈ 83 % del
  ancho, con el abierto delante y vapor; arriba a la izquierda, viñeta pequeña con borde rojo y píldora «ASÍ NO» con un buñuelo
  plano y pálido en su charco de aceite. Título «Ni planos *ni aceitosos*», píldora «buñuelos de bacalao», distintivo pequeño.
  El bueno manda: la viñeta mala ocupa ~1/10 de la imagen.
- **Acercamiento** al plato desde el fotograma 0 (×0,97 → ×1,06 en 1,6 s), vapor que se mueve, brillos y gota de aceite que cae
  en la viñeta. Voz desde 0,0 s.
- **Primer corte a 1,57 s**, cuando la voz dice «así no»: primer plano del buñuelo plano y aceitoso sobre papel manchado, con ✗.
  **Segundo corte a 3,73 s**, con «así sí»: primer plano del buñuelo abierto (×2) con vapor y ✓. Los cortes se calculan de las marcas
  de tiempo de la voz.
- Fotogramas 0, 1 y 2 s: diferencia media de luminancia 13,1 (0→1, acercamiento), 39,3 (1→2, corte), 45,4 (0→2):
  claramente distintos (`control/arranque_0_1_2s.jpg`, `control/tira_0-5s.jpg`).

## Escenas (8) y voz
| # | Escena | Pantalla | Voz |
|---|---|---|---|
| 1 | gancho (0–6,5 s) | Ni planos *ni aceitosos* · «buñuelos de bacalao» · viñeta «ASÍ NO» | Buñuelos de bacalao. Así no: planos y aceitosos. Así sí: inflados y crujientes. |
| 2 | Así no (rojo) | Aceite frío: *se hunde y chupa grasa* | Si el aceite está frío, la masa se va al fondo y chupa grasa. |
| 3 | Así no (rojo) | Demasiados *a la vez* | Y si echas demasiados a la vez, el aceite se enfría. |
| 4 | Así sí | Agua, mantequilla *y harina de golpe* · «300 ml de agua · 150 g de mantequilla» · «200 g de harina con levadura» | Así sí: hierve trescientos mililitros de agua con ciento cincuenta gramos de mantequilla y echa de golpe doscientos gramos de harina con la levadura. |
| 5 | Así sí | 3 huevos, *de uno en uno* · «400 g de bacalao desalado» | Remueve hasta que se despegue, añade tres huevos de uno en uno y cuatrocientos gramos de bacalao desmigado. |
| 6 | Así sí | 180 °C *y en tandas* · «con dos cucharillas · pocos a la vez» | Fríe a ciento ochenta grados, con dos cucharillas y en tandas pequeñas. |
| 7 | El porqué | La levadura *lo infla* · «flota y se dora · escúrrelo en papel» | La levadura lo infla: cuando flote y esté dorado, sácalo y escúrrelo en papel. |
| 8 | cierre (GUARDAR) | Guárdalo *para Nochevieja* · «Las cantidades están abajo» | Guárdalo para Nochevieja: las cantidades están abajo. |

Dibujos (todos nuevos, SVG en `custom.js`): plato de buñuelos (gancho y cierre); buñuelo malo plano y aceitoso con charco y gota;
freidora vista en corte (de lado) para que se vea si la masa se hunde o flota, con termómetro de esfera (zona azul y zona verde):
escena 2, la bola cae, se va al fondo, se aplasta y le salen manchas de aceite, aguja en azul (✗); escena 3, caen once bolas
seguidas, la aguja baja al azul y las burbujas se paran (✗); escena 4, cazo con agua, la mantequilla se funde, hierve, un bol
vuelca la harina de golpe y la cuchara la convierte en una bola de masa que se despega; escena 5, bol de masa, tres huevos caen
de uno en uno con contador 1-2-3 y luego el bacalao desmigado con perejil (✓); escena 6, termómetro «180 °C» en verde, dos
cucharillas dejan caer cuatro bolas separadas que flotan y se doran con burbujas vivas (✓); escena 7, una bola crece y se dora
flotando y la espumadera la saca (✓). Cifras en Inter 800 (títulos, píldoras, termómetro, contador), legibles a 300 px
(`control/hoja_300px.jpg`). Nada animado pasa por encima de un texto (la espumadera y las cucharillas se bajaron para no tocar las
píldoras). Bordes: 93 fotogramas, uno cada 0,5 s, máximo de luminancia en los 40 px exteriores **45/255**
(`control/bordes.txt`, `control/bordes_cada_0.5s.jpg`); en un pase anterior el acercamiento llevaba el plato al borde (253/255) y lo
bajé a ×1,06.

## Voz (ElevenLabs)
- Laura López (`yiWEefwu5z3DQCM79clN`), `eleven_multilingual_v2`, `stability` 0.45, `style` 0.3, `speed` 1.1 (la de los cortos
  recientes). Cabecera `xi-api-key: proxy-injected`.
- `build.py --voz-seca` antes de gastar: **650 caracteres**. Generadas en una sola pasada: **650 caracteres** (límite 1.000).
  Ninguna regeneración: los cambios posteriores fueron solo de imagen y mezcla. Ningún otro servicio de pago.

## Fuentes (abiertas con `curl -sSL -A "Mozilla/5.0"` y leídas)
1. Recetas de Rechupete, «Buñuelos de bacalao»: https://www.recetasderechupete.com/bunuelos-de-bacalao/1956/
   — para 6: **400 g de bacalao desalado, 200 g de harina, 3 huevos, 150 g de mantequilla, 300 ml de agua, 2 cucharillas de levadura
   química**; agua y mantequilla al hervor, harina con la levadura «de una sola vez»; **dos cucharillas**; «si [el aceite] está poco
   caliente la masa **cae al fondo**. Debemos procurar que **se mantenga a flote**»; demasiado caliente: costra seca que impide crecer
   y se doran muy rápido; probar el primero para la sal; reposo de 20 min; comerlos calientes.
2. Directo al Paladar, «Buñuelos de bacalao: receta tradicional con todos los trucos…»:
   https://www.directoalpaladar.com/recetas-tradicionales/bunuelos-bacalao-receta-tradicional-todos-trucos-para-queden-muy-sabrosos-crujientes
   — para 4: **las mismas cantidades** (400 g, 2 ajos, perejil, 200 g, 3 huevos, 150 g, 300 ml) y **1 cucharadita de levadura**;
   harina con la levadura «**de golpe**»; remover hasta que la masa «**se despegue de las paredes**»; templar; **huevos de uno en
   uno**; enfriar en la nevera una hora como mínimo; **dos cucharitas**; freír «poco a poco»; escurrir en papel.
3. Trendencias (mismo grupo editorial), «La mejor receta para clavar los buñuelos de bacalao…»:
   https://www.trendencias.com/gourmet/mejor-receta-para-clavar-bunuelos-bacalao-tipicos-semana-santa — mismas cantidades.
4. ¡Hola!, «El secreto para unos buñuelos de bacalao jugosos por dentro y crujientes por fuera»:
   https://www.hola.com/cocina/recetas/20210324186593/bunuelos-de-bacalao-receta-tradicional-facil/
   — claves: «**el uso de levadura en polvo**», agua con gas o cerveza, aceite de oliva, «**la temperatura adecuada de la fritura
   (180 ºC)**», secar con papel de cocina.
5. Consumer (Eroski), «Buñuelos con miga de pan»: https://www.consumer.es/?p=58520
   — buñuelos con harina y **levadura**: «bolas **esponjadas**»; aceite «muy caliente»; las porciones «deben agregarse despacio
   **para que el aceite no se enfríe en exceso**»; «**cuando los buñuelos floten y estén dorados** en el exterior, se retiran…
   papel de cocina»; con pescado el buñuelo sube menos.
6. El País (Cali, Colombia), «La forma correcta de preparar los buñuelos…»:
   https://www.elpais.com.co/como-hacer/la-forma-correcta-de-preparar-los-bunuelos-y-evitar-que-se-exploten-2919.html
   — «un aceite demasiado frío puede hacer que los buñuelos **absorban demasiada grasa**»; ideal **180 °C**; «evitar llenar la sartén…
   con **demasiados a la vez**, ya que esto puede **disminuir la temperatura del aceite**»; tandas pequeñas.
7. Diario Uno (Argentina), receta de buñuelos dulces:
   https://www.diariouno.com.ar/recetas/como-hacer-bunuelos-dulces-y-esponjosos-la-receta-casera-y-economica-n1564436
   — «si está muy frío, **absorberán grasa**»; «no pongas **demasiados juntos para no enfriar el aceite**».
8. elDiario.es (ConsumoClaro), buñuelos de calabacín con masa tipo choux:
   https://www.eldiario.es/consumoclaro/receta-bunuelos-calabacin-truco-queden-suaves-dorados-fuera_1_12508002.html
   — aceite bien caliente sin humear, «**sin llenar demasiado la sartén**».
9. Universidad Pablo de Olavide, «Recetas para una cuarentena · Buñuelos de bacalao»:
   https://www.upo.es/recetasparaunacuarentena/2026/04/27/bunuelos-de-bacalao/ — versión con pan y **claras montadas** (no usada).

## Cómo quedan los datos
- **Hueco/inflado por la levadura**: Rechupete y DAP (masa escaldada con levadura química), ¡Hola! (la levadura en polvo como clave),
  Consumer (levadura → bolas esponjadas). La **clara montada** solo sale en una fuente (UPO): fuera.
- **Aceite frío → se va al fondo y chupa grasa**: al fondo, Rechupete; absorbe grasa, El País (Col.) y Diario Uno.
- **Demasiados a la vez → el aceite se enfría**: Consumer, El País (Col.), Diario Uno y elDiario.es.
- **180 °C**: ¡Hola! (buñuelos de bacalao) y El País (Col.) (buñuelos en general). Diario Uno dice 170 °C; Rechupete y Consumer,
  «muy caliente». En el pie, también el aviso de que demasiado caliente se dora por fuera antes de hacerse (Rechupete, El País, Diario Uno).
- **Cantidades** (300 ml, 150 g, 200 g, 3 huevos, 400 g): Rechupete y DAP coinciden. **Harina de golpe**, **despegue de las paredes**,
  **huevos de uno en uno**: DAP (y Rechupete para la harina de una vez). **Dos cucharillas**: Rechupete y DAP.
- **Flotan y dorados → sacar y escurrir en papel**: Consumer, Rechupete (que se mantenga a flote) y DAP/¡Hola! (papel).

## Qué no pude confirmar (y cómo quedó)
- **Clara montada** como causa del hueco: una sola fuente; no sale.
- La palabra **«hueco»** no se dice: la voz dice «inflados» y «lo infla» (sí sostenido); el dibujo muestra la miga con huecos de aire.
- **Cantidad de levadura**: 2 cucharillas para 6 (Rechupete) o 1 cucharadita para 4 (DAP): el pie dice «1 o 2 cucharaditas» y
  «4 a 6 personas».
- **Reposo en frío**: 20 min (Rechupete) o 1 h mínimo (DAP): el pie no da minutos, solo «deja enfriar la masa en la nevera».
- Dos de las fuentes del aceite (El País de Cali y Diario Uno) son latinoamericanas y hablan de buñuelos en general, no de bacalao;
  las uso solo para el porqué del aceite frío y de la sartén llena, que Consumer, Rechupete y elDiario.es apoyan en parte.
- RTVE y Hogarmanía: no encontré la receta en las URL probadas.

## Chefs y restaurantes
Ninguna de las recetas usadas está atribuida a un chef. La página de ¡Hola! enlaza un artículo de «consejos del chef Mario Sandoval»
sobre bacalao, que no se ha leído ni usado. No se nombra a nadie.

## Archivos
`n28_bunuelos_bacalao.mp4`, `receta.json`, `custom.css` (tema `BB`, «taberna de puerto»), `custom.js`, `master.py`,
`remezclar_voz.py`, `voz/` (8 tomas + json), `miniatura.png` (fotograma 0 sin textos), `arranque.png`, `arranque_150.png`,
`publicacion.md` (pie de ≈ 1.840 caracteres, 5 hashtags, sin fechas), `comentario.txt`, `titulo_youtube.txt` (91 caracteres),
`control/` (las dos propuestas del plato a tamaño completo y a 150 px, fotogramas 0, 1, 2 y cada 5 s, `arranque_0_1_2s.jpg`,
`tira_0-5s.jpg`, `arranque_300.png`, `miniatura_150px.png`, `hoja_300px.jpg`, bordes cada 0,5 s). No se ha tocado nada fuera
de `recetas/n28_bunuelos_bacalao/`.

## Pendiente / detalles
- Nada del encargo. Detalles menores: la escena 1 dura 6,5 s porque la voz hace pausas entre «así no» y «así sí» (hay corte en
  cada una); el bacalao de la miga, a 150 px, se ve como motas blancas.
