# Albóndigas en salsa · n26, reel del feed (formato LARGO, «clásico»)

variación: ninguna (clásico) · petición: ninguna

Reel del feed para el 26-12 a las 13:30, si el dueño lo aprueba. Tipo CLÁSICO (control): sin variación de formato y sin
petición de seguir, compartir, guardar ni comentar, ni en la voz ni en pantalla ni en el pie. Cierre de siempre: «Tiernas…
y pan para mojar» + píldora «Cantidades en la descripción». Se mantiene la estructura de gancho reforzado de los largos.
Distintivo pequeño «Recetas de Navidad», sin número. Sin «Día N», sin «mañana», sin «de 24 recetas», sin fechas. Sin
nombres de chefs ni de restaurantes. Modelos: dia20 (estructura larga, audio) y extra20 (arranque y ritmo); también
n25 (escenas propias, `timing`, máster). No se usa la música bossa ni el master.py de los largos.

**Título:** «Albóndigas en salsa tiernas, como las de casa» (el propuesto; en pantalla «Tiernas, como las de casa» + píldora
«albóndigas en salsa»).

## Resultado
- `n26_albondigas_salsa.mp4`: **76,4 s**, 1080×1920, 30 fps, H.264 + AAC 192k.
- **204 palabras** de voz (≈ 2,7 por segundo de voz, 2,67 sobre la duración total), 14 escenas. Voz desde **0,0 s**.
- Audio: **−14,1 LUFS** integrados, **pico real −1,7 dBTP**.
- Música: `plantilla/music.py` (pluck, 100 bpm, cascabeles 0,2, pad 0,5), **volumen 0,2**; en la remezcla final, −4 dB más
  y paso alto a 200 Hz. No se usa la bossa de los largos.
- **medir_voz.py** (salida literal del vídeo entregado):
  `n26_albondigas_salsa.mp4 {"margen_db": 19.9, "graves_db": -8.4, "cumple": true}` → **cumple**.
- Cómo se llegó (importante para el CEO):
  1. `build.py` + `master.py` (copia del del día 19): −14,1 LUFS, −1,6 dBTP, pero medir_voz daba
     `{"margen_db": 17.8, "graves_db": -6.3, "cumple": false}`.
  2. `herramientas/remezclar.py n26_albondigas_salsa -4 200` → `{"margen_db": 20.3, "graves_db": -6.1, "cumple": false}`;
     con −8/250 y −10/300 se quedaba en −7,5 tras ecualizar la voz (ver 3). **El problema no era la música**: la pista de
     voz sola (`build/vo.wav`) ya daba `graves_db: -7.0` (la toma de Laura López tiene mucho cuerpo entre 150 y 250 Hz).
  3. Como `remezclar.py` no toca la voz y no puedo cambiar archivos fuera de mi carpeta, hice **`remezclar_voz.py`** en esta
     carpeta: copia exacta de `herramientas/remezclar.py` con **un solo cambio**, una ecualización suave de la voz (paso
     alto a 140 Hz y estante grave −4,5 dB a 220 Hz). Misma voz, 0 caracteres nuevos. Comando final:
     `python3 n26_albondigas_salsa/remezclar_voz.py n26_albondigas_salsa -4 200 <salida>` → −14,1 LUFS, −1,7 dBTP, cumple.
  Si el CEO prefiere que la ecualización de voz vaya en la herramienta común, el cambio es esa línea del `fc`.

## Arranque, gancho y fotograma 0
- **Fotograma 0** (`miniatura.png`, sin texto): cazuela de barro en tres cuartos llena de albóndigas doradas en salsa ámbar
  (zanahoria, perejil, ojos de aceite) y, delante en el centro, **una albóndiga grande partida en dos** con las caras del corte
  a la vista: carne jugosa con miga, perejil y gotas de jugo que brillan. Una cuchara entra por debajo de la mitad derecha;
  vapor saliendo del corte y de la cazuela; burbujas en la salsa; gotas que caen de la cuchara. Fondo verde azulado oscuro
  para que el barro y el dorado salten. La cazuela ocupa ~9/10 del ancho. A 150 px (`control/miniatura_150px.png`) se lee
  «cazuela de albóndigas en salsa, una abierta».
- En movimiento desde el fotograma 0: las mitades se van abriendo, vapor, burbujas, gotas, acercamiento lento.
- **Primer corte a 1,3 s**: corte duro a un primer plano del corte (enmarcado entre el título y la píldora; nada pasa por
  encima del texto); la cuchara levanta la mitad derecha. Cambio de escena a 3,73 s.
- Fotogramas 0, 1 y 2: diferencia media de luminancia 11,4 (0→1), 12,9 (1→2), 18,1 (0→2) (`control/arranque_0_1_2s.jpg`).
- Gancho dicho en 0,0–3,4 s: «Albóndigas tiernas, y el paso que casi todos se saltan» (promesa + incógnita).
- **Error típico** de 3,7 a 8,6 s: «apretar la carne al hacer las bolas: quedan duras como piedras».
- **Segundo gancho** a 33,8 s (44 % del vídeo): «Y ahora, lo que lo cambia todo» (primer plano del corte), justo antes del
  paso clave: el pan mojado en leche (que es «el paso que casi todos se saltan», se cumple) y su porqué.
- **Cierre** que vuelve al plato del principio: la misma cazuela, con la albóndiga abierta, la cuchara y pan para mojar.

## Escenas (14) y voz
| # | s | Pantalla | Voz |
|---|---|---|---|
| 1 | 0,0 | gancho · Tiernas, como las de casa | Albóndigas tiernas, y el paso que casi todos se saltan. |
| 2 | 3,7 | El error · Apretarlas… y quedan duras | El error: apretar la carne al hacer las bolas. Quedan duras como piedras. |
| 3 | 8,6 | Paso 1 · Primero, la salsa · 1 cebolla · 1 zanahoria · 2 ajos | Primero, la salsa. Pocha despacio una cebolla, una zanahoria y dos ajos picados. |
| 4 | 14,9 | Paso 2 · Harina y vino blanco · 1 cucharada · 100 ml | Una cucharada de harina, cien mililitros de vino blanco, y que se evapore el alcohol. |
| 5 | 20,6 | Paso 3 · Caldo o agua · fina: por el pasapurés | Moja con caldo o agua y deja que cueza. Si la quieres fina, pásala por el pasapurés. |
| 6 | 26,1 | Paso 4 · 600 g de carne picada · mitad ternera, mitad cerdo · 1 huevo, ajo, perejil, sal | Para la masa: seiscientos gramos de carne picada, mitad ternera y mitad cerdo, un huevo, ajo, perejil y sal. |
| 7 | 33,8 | Y ahora… lo que lo cambia todo | Y ahora, lo que lo cambia todo. |
| 8 | 36,0 | Paso 5 · Pan mojado en leche · 2 rebanadas sin corteza · 2 min | Dos rebanadas de pan de molde, sin corteza, mojadas en leche un par de minutos. Escúrrelas y a la masa. |
| 9 | 43,0 | El porqué · Jugosas por dentro | El pan mojado mantiene la masa jugosa y esponjosa: por eso quedan tiernas. |
| 10 | 47,9 | Paso 6 · Mezcla lo justo · el cerdo pone la grasa | El cerdo pone la grasa. Mezcla lo justo, sin amasar de más. |
| 11 | 52,5 | Paso 7 · Bolas sin apretar · manos húmedas · tamaño nuez grande | Haz las bolas con las manos húmedas, del tamaño de una nuez grande, sin apretar. Y pásalas por harina. |
| 12 | 59,2 | Paso 8 · Doradas solo por fuera · aceite caliente · 2 min | Dóralas en aceite bien caliente, un par de minutos. Solo por fuera: se terminan en la salsa. |
| 13 | 64,9 | Paso 9 · 10 min en la salsa · a fuego suave | Mételas en la salsa, y diez minutos a fuego suave, para que no se sequen. |
| 14 | 69,6 | cierre · Tiernas… y pan para mojar · Cantidades en la descripción | Tiernas, como las de casa. Y pan para mojar. Las cantidades, en la descripción. |

Dibujos (todos propios, SVG en `custom.js`; no se reutiliza ningún plato de otras carpetas): albóndiga con volumen (costra
enharinada, velo de salsa, brillo), albóndiga partida en dos mitades con la cara del corte (carne, miga, perejil, jugo),
cazuela de barro en tres cuartos con asas, salsa con tropezones y burbujas, cuchara metálica, cuchara de palo, manos que
aprietan una bola que rebota como una piedra (aspa roja), sofrito que cae y se pocha con fuego bajo, harina y botella de vino
con vapor del alcohol, jarra de caldo y pasapurés, bol con picada de ternera y de cerdo + huevo, ajo, perejil y sal, plato
de leche con dos rebanadas que se empapan (reloj 0 → 2 min) y van a la masa, albóndiga abierta con lupa de la miga jugosa
(marca verde), bol con lupa de la grasa del cerdo y tenedor que da solo tres vueltas, tabla con agua, nuez y tres bolas que
pasan por harina, sartén con aceite: bolas que pasan de enharinadas a doradas (reloj 2 min) y lupa con el centro aún crudo,
albóndigas que caen a la salsa (reloj 10 min). Cifras en Inter 800 (títulos, chips, relojes), legibles a 300 px
(`control/hoja_300px.jpg`). Nada animado pasa por encima de un texto (en el primer pase el huevo de la escena 6 rozaba la
segunda píldora: corregido antes del render final).
- Bordes: 153 fotogramas (uno cada 0,5 s), máximo de luminancia en los 40 px exteriores = **44/255** (fondo y motas), ningún
  objeto en el borde (`control/bordes.txt`, `control/bordes_cada_0.5s.jpg`). En el primer pase el bol pequeño de la escena 8
  llegaba al borde derecho (193/255 de 41,5 a 43 s) y las asas de la cazuela del gancho rozaban los lados: corregido.

## Voz (ElevenLabs)
- Laura López (`yiWEefwu5z3DQCM79clN`), `eleven_multilingual_v2`, `stability` 0.45, `style` 0.3, `speed` 1.1 (la de los
  cortos recientes: n25, extra23, gambones). Cabecera `xi-api-key: proxy-injected`.
- `build.py --voz-seca` antes de gastar: 14 tomas, 1.085 caracteres. Generadas: **1.085**. Después reordené dos escenas para
  que el segundo gancho cayera hacia la mitad (a 26 s quedaba en el 34 %): moví a mano las tomas ya hechas a su nuevo número
  (sin gastar) y solo regeneré las dos frases que cambiaron (`--voz-seca`: 211). **Total gastado: 1.296 caracteres**
  (límite del encargo: 1.900).
- Coste aproximado: 1.296 créditos del plan de ElevenLabs (unos 0,30–0,40 € al precio por carácter de Starter/Creator).
  Ningún otro servicio de pago (ni Higgsfield ni Canva). Música y efectos sintetizados en local.
- Tiempo: unos 35 minutos de reloj del contenedor (02:26–03:00, hora de Madrid): lectura, fuentes, guion, dibujos, cuatro
  renders (≈2 min cada uno), remezclas y control.

## Salsa elegida: cebolla, zanahoria y vino blanco
Es la más documentada de las dos: DAP «salsa de verduras» (cebolla, zanahoria, vino blanco 100 ml, caldo), UPO (ajo, cebolla,
zanahoria, harina, vino blanco, agua), Consumer (cebolla, ajo, zanahoria, harina, agua, pasapurés) y El Español 2022 (cebolla,
harina, vino blanco 100 ml, caldo o agua). La de almendras solo la encontré en una receta (DAP).

## Fuentes (abiertas con `curl -sSL -A "Mozilla/5.0"` y leídas)
1. Directo al Paladar, «Receta tradicional de albóndigas en salsa de almendras» (firma: Mesa Cero Chefs y Jaime de las Heras,
   redacción): https://www.directoalpaladar.com/recetas-de-carnes-y-aves/receta-tradicional-albondigas-salsa-almendras-clasico-que-pide-pan
   — 4 personas: **300 g ternera + 300 g cerdo**, 2 ajos, **2 rebanadas de pan de molde sin corteza remojadas «un par de
   minutos» en leche y escurridas**, 1 huevo; «mejor una mezcla de cerdo y ternera, y que tengan una pizca de grasa»;
   enharinar; freír a 170 °C «apenas un par de minutos» bolas de 40 g; salsa con **100 ml de vino blanco**, 400 ml de caldo,
   triturada; **10 minutos a fuego suave** en la salsa; «no tienen que cocinarse demasiado en la fritura, pues se terminarán de
   hacer en la salsa».
2. Directo al Paladar, «Albóndigas en salsa de verduras» (Carmen Tía Alia, redacción):
   https://www.directoalpaladar.com/recetas-de-carnes-y-aves/albondigas-en-salsa-de-verduras
   — pan de molde con huevo y leche en la masa; enharinar; freír «un par de minutos. Sólo queremos que se doren por fuera»;
   cebolla pochada a fuego suave, zanahoria, **100 ml de vino blanco** hasta evaporar, caldo; 20 min en la salsa.
3. Consumer (Eroski), receta «Albóndigas en salsa»: https://www.consumer.es/alimentacion/albondigas-en-salsa.html
   — carne de ternera y magro de cerdo, huevo, ajo, perejil; enharinar y freír; sofrito de cebolla, ajo, **zanahoria** y
   tomate, **una cucharada de harina**, dos vasos de agua; **pasar la salsa por el pasapurés**; **10 minutos a fuego suave**.
4. Consumer, «Albóndigas más jugosas»: https://www.consumer.es/alimentacion/albondigas-mas-jugosas.html
   — «Se consigue una mayor jugosidad añadiendo carne más grasa … o migas de pan remojadas con leche»; «para dar
   **esponjosidad** a la mezcla podemos agregar miga de pan remojada en leche»; «si se agrega demasiado huevo quedarán
   excesivamente compactas»; ternera con un poco de cerdo; ajo y perejil; enharinar y freír.
5. El Español (Cocinillas), «Albóndigas en salsa, receta tradicional» (Clara Villalón, 2022):
   https://www.elespanol.com/cocinillas/recetas/carne/20220506/albondigas-salsa-receta-tradicional-hiciera-abuela/1002665783398_30.html
   — salsa rubia: cebolla pochada, harina, **100 ml de vino blanco** que se evapora un par de minutos, **caldo o agua 300 ml**;
   enharinar y dorar «para que se doren por fuera»; en la salsa poco rato «ya que pueden quedar **secas**».
6. El Español (Cocinillas), «Los cocineros coinciden: las albóndigas jugosas no llevan cebolla…» (2026):
   https://www.elespanol.com/cocinillas/recetas/20260519/cocineros-coinciden-albondigas-jugosas-no-llevan-cebolla-usa-carne-ajo-pan/1003744252021_30.html
   — **600 g, 50 % cerdo y 50 % ternera**, miga remojada en leche (unos 5 min) y escurrida, huevo, 2 ajos, perejil; bolas
   «del tamaño de una **nuez grande** con las **manos ligeramente húmedas**»; freír «no es necesario que se cocinen por
   dentro»; vino blanco; FAQ: «La grasa del cerdo es la que mantiene la jugosidad». (Salsa de tomate: de aquí no tomo la
   salsa.)
7. Directo al Paladar, «Los dos trucos de las abuelas para conseguir unas albóndigas jugosas» (Jaime de las Heras):
   https://www.directoalpaladar.com/curso-de-cocina/dos-trucos-abuelas-para-conseguir-unas-albondigas-jugosas-tiernas-economicas-que-siempre-salen-bien
   — carnes muy magras → mezclar ternera con cerdo; «humedecer un poco de pan —el de molde va bien— con leche» para
   albóndigas más jugosas.
8. Universidad Pablo de Olavide, «Recetas para una cuarentena», «Albóndigas en salsa»: https://www.upo.es/recetasparaunacuarentena/?p=13569
   — sofrito de ajo, cebolla, **zanahoria** y tomate, harina, **medio vaso de vino blanco** que se evapora, agua.
9. Trendencias, «Albóndigas en salsa española» (misma firma que 1): https://www.trendencias.com/gourmet/receta-tradicional-albondigas-salsa-espanola-clasico-facil-como-resulton
   — 300 + 300 g, 2 rebanadas de pan de molde remojadas en leche, enharinar, «solo marcar y dorar, pues se van a terminar de
   cocinar en la salsa».
10. El Comercio, «Albóndigas jugosas con auténtica salsa de tomate casera»: https://www.elcomercio.com/sabores/albondigas-jugosas-autentica-salsa-tomate-casera/
    — «**Amasar demasiado** la mezcla hace que las albóndigas pierdan aire y se vuelvan **compactas como una piedra**».
11. Cookpad (receta de usuario): https://cookpad.com/mx/recetas/1499168 — «formamos las bolitas, **procurando no apretar
    demasiado la carne para que queden jugosas**».
12. Directo al Paladar, «Así de fácil se prepara esta receta de la cocina de la abuela…»: https://www.directoalpaladar.com/recetario/asi-facil-se-prepara-esta-receta-cocina-abuela-salsa-para-mojar-pan-parar
    — miga de pan empapada en huevo y leche, ternera y cerdo; enharinar; sofrito de cebolla y ajo «sin prisa», harina, caldo.
También abiertas y no usadas para datos: DAP «Cómo hacer albóndigas en salsa» (pan rallado, sin leche) y DAP «Albóndigas en
salsa» del recetario (tomate). Pulzo (receta colombiana) solo confirma lo de las manos húmedas.

## Cómo quedan los datos
- **600 g, mitad ternera y mitad cerdo, para 4**: DAP almendras (300 + 300, 4 personas) y El Español 2026 (600 g, 50/50).
  Trendencias da 300 + 300 «para 2»: discrepancia; voy con las dos que dicen 4.
- **El cerdo pone la grasa / la jugosidad**: El Español 2026, DAP dos trucos, Consumer jugosas, DAP almendras.
- **2 rebanadas de pan de molde sin corteza mojadas en leche y escurridas**: DAP almendras y Trendencias (2 rebanadas); El
  Español 2026 (miga remojada y escurrida).
- **Pan mojado → jugosa y esponjosa**: Consumer jugosas («jugosidad», «esponjosidad») y DAP dos trucos («más jugosas»).
- **1 huevo, ajo, perejil, sal**: DAP almendras, El Español 2026, Consumer, Trendencias.
- **Pochar despacio cebolla, zanahoria y ajo**: DAP verduras (fuego suave), Consumer, UPO; «sin prisa»: DAP abuela.
- **100 ml de vino blanco y que se evapore**: El Español 2022, DAP verduras, DAP almendras; UPO (medio vaso).
- **Caldo o agua**: El Español 2022 (300 ml), Consumer y UPO (agua), DAP almendras (400 ml de caldo) → en el pie, 300–400 ml.
- **Pasapurés si la quieres fina**: Consumer (pasapurés); DAP almendras y Trendencias (triturar y colar).
- **Manos húmedas, nuez grande**: El Español 2026 (las dos cosas); manos húmedas también Pulzo; DAP almendras: bolas de 40 g.
- **Enharinar**: DAP almendras, DAP verduras, Consumer, El Español 2022, Trendencias.
- **Dorar solo por fuera, un par de minutos, se terminan en la salsa**: DAP almendras, DAP verduras, El Español 2026,
  Trendencias.
- **10 minutos a fuego suave**: DAP almendras y Consumer. **Para que no se sequen**: El Español 2022 («pueden quedar secas»).

## Qué no pude confirmar del todo (y cómo quedó)
- **«No apretar» / «sin amasar de más»** (el porqué que pide el encargo): solo lo encontré en fuentes flojas: El Comercio
  (Ecuador, «amasar demasiado… compactas como una piedra»), Cookpad (receta de usuario, «no apretar demasiado la carne para
  que queden jugosas») y, de lado, Consumer (demasiado huevo compacta la masa). DAP almendras dice lo contrario («amasamos
  bien»). Lo dejo porque lo pide el encargo y dos fuentes lo dicen, pero sin explicación científica en el vídeo (solo «quedan
  duras como piedras», que es casi literal de El Comercio). **Que el CEO lo valore.**
- **«Un par de minutos» en leche** (voz y chip «2 min»): DAP almendras; El Español 2026 dice «unos cinco minutos hasta que se
  ablande». Es un remojo mínimo; en el pie: «un par de minutos».
- **«Una cucharada de harina»** en la salsa: Consumer (1 cucharada); UPO (1 cucharadita) y El Español 2022 (2 cucharadas).
  Lo dejo en una (la del medio).
- **«El paso que casi todos se saltan»**: es una frase de gancho, no un dato; no hay estadística. Se cumple en el sentido de
  que muchas recetas (DAP tradicional, Consumer, UPO, El Español 2022) no llevan pan mojado.
- **Tiempo de pochado** de la salsa: las fuentes no coinciden (10 + 10 min, 15 min, «hasta que esté transparente»): sin cifra.
- Hogarmanía, Recetas de Rechupete (abc.es) y RTVE: las URL probadas daban 404 o no eran la receta; ¡Hola! solo tiene vídeos
  de cocineros (ver abajo).
- Congelación (3 meses, El Español 2026): una sola fuente; fuera.

## Recetas atribuidas a chefs (NO usadas; para que decida el CEO)
- **Karlos Arguiñano**, «Albóndigas en salsa: la receta maestra», en Directo al Paladar (sacada de su libro *Las recetas de
  toda la vida*): https://www.directoalpaladar.com/recetas-de-carnes-y-aves/albondigas-salsa-receta-maestra-karlos-arguinano
  — 500 g de carne, miga 50 g + 100 ml de leche, salsa de 2 cebollas, zanahoria, ajo, harina, 200 ml de vino blanco, 500 ml de
  caldo, triturada. Es el mismo plato: no la he usado ni nombrado. Varias cifras del vídeo coinciden con ella, pero todas
  salen de las fuentes de arriba.
- **¡Hola! Cocina**, «Tres trucos de experto…» con Pepa Muñoz y Jorge Brazález (albóndigas en salsa de cebolla y vino blanco,
  en vídeo): https://www.hola.com/cocina/tecnicas-de-cocina/20191002150149/trucos-para-hacer-las-albondigas-mas-ricas/ — no se
  usa.
- Vistas en el buscador, sin abrir ni usar: artículos de El Español con Samantha Vallejo-Nágera y otros cocineros sobre pan
  mojado en leche; DAP con Martín Berasategui. El artículo 6 de El Español menciona a fray Ángel para variantes (guisar sin
  freír, patata); no tomo nada de esa parte.

## Archivos
`n26_albondigas_salsa.mp4`, `receta.json`, `custom.css` (tema `AB`), `custom.js`, `master.py` (copia del día 19, solo cambia el
nombre), `remezclar_voz.py` (copia de `herramientas/remezclar.py` + ecualización de voz), `voz/` (14 tomas + json),
`miniatura.png` (fotograma 0 sin texto), `publicacion.md` (pie de 1.529 caracteres, 5 hashtags, sin fechas ni peticiones),
`comentario.txt` (72 caracteres), `titulo_youtube.txt` (87 caracteres), `control/` (fotogramas 0, 1, 2 y cada 5 s,
`arranque_0_1_2s.jpg`, `tira_0-5s.jpg`, miniatura a 150 y 300 px, hoja a 300 px, bordes cada 0,5 s).
No se ha tocado nada fuera de `recetas/n26_albondigas_salsa/`.

## Pendiente / flojo
- Nada obligatorio del encargo. Flojo: las manos de la escena del error son manoplas muy esquemáticas; el primer plano del
  gancho (1,3–3,7 s) solo tiene movimiento suave (la cuchara levanta media albóndiga, vapor, gotas).
- Duración 76,4 s y 204 palabras (≈ 2,7 por segundo, algo por encima del 2,3 orientativo): la voz de Laura a 1.1 es ágil;
  quitar frases habría dejado el vídeo por debajo de 75 s.
