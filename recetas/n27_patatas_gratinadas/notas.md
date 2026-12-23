# Patatas gratinadas · n27, reel del feed (formato corto)

variación: 2 · manos en el fotograma 0 · petición: GUARDAR

(variación: arranque con mano)

Reel del feed para el 27-12 a las 13:30, si el dueño lo aprueba. Guarnición de patatas en láminas finas horneadas en nata y
leche con ajo y nuez moscada, y queso gratinado por encima (estilo gratín; no son Hasselback ni puré, ya publicados).
UNA variación (mano en el fotograma 0) y UNA petición, GUARDAR, con voz y en pantalla una sola vez, en el cierre:
«Guárdalo para Nochevieja: las cantidades están abajo» (pantalla: título «Guárdalo *para Nochevieja*» + píldora «Las cantidades
están abajo»). Distintivo pequeño «Recetas de Navidad», sin número; sin «Día N», sin «mañana», sin «de 24 recetas», sin fechas.
Sin nombres de chefs ni de restaurantes. Modelos seguidos: extra20 (puré), libre_gambones_horno y extra23 (estructura corta,
voz, `timing`); referencia técnica: n25_salpicon_pulpo y n26_ensaladilla_rusa (misma fábrica, mismo máster).

## Resultado
- `n27_patatas_gratinadas.mp4`: **48,6 s**, 1080×1920, 30 fps, H.264 + AAC 192k.
- **121 palabras** de voz, 9 escenas. Voz desde **0,0 s** (primera palabra «Patatas» de 0,00 a 0,70 s).
- Audio: **−14,1 LUFS** integrados, **pico real −1,6 dBTP**.
- Música: `plantilla/music.py` (marimba, 100 bpm, `transpose` −2, cascabeles 0,15, pad 0,5), **volumen 0,20** (≤ 0,25). No se
  usa la bossa de los largos.
- **`python3 recetas/herramientas/medir_voz.py n27_patatas_gratinadas.mp4`** (salida literal del vídeo entregado):
  `n27_patatas_gratinadas.mp4 {"margen_db": 21.1, "graves_db": -8.9, "cumple": true}` → **cumple**
  (margen 21,1 dB ≥ 14; graves −8,9 dB ≤ −8).

### Cómo se llegó al audio
1. `build.py` + `master.py` (copia del día 19): −14,1 LUFS, −1,8 dBTP, pero `medir_voz` → `{"margen_db": 15.9,
   "graves_db": -4.8, "cumple": false}`.
2. La voz sola (`build/vo.wav`) ya daba graves **−5,9 dB** (la fundamental de Laura López cae en 50–250 Hz): bajar solo la
   música no podía llegar a −8.
3. Usé `remezclar_voz.py` (copia de la de n26, que es copia de la de n25_croquetas): voz con paso alto a 120 Hz y estante bajo
   280 Hz; música con paso alto y bajada. Con los valores de n26 (`. -4 200`) → graves −8,0, `cumple: false` (redondeo en el
   límite); con `. -6 250` y `. -8 300` → graves −8,0, `cumple: true` pero sin margen (los graves que quedan son de la voz, no
   de la música). Añadí a MI copia un 5.º argumento opcional, el estante de la voz (por defecto −8, igual que antes), y lo
   puse a −10: `python3 remezclar_voz.py . -6 250 build/remezcla_voz_final.mp4 -10` → `final: -14.1 LUFS, pico real -1.6 dBTP`;
   `medir_voz` → margen 21,1, graves −8,9 → **cumple**. Esa salida es el `n27_patatas_gratinadas.mp4` entregado (la mezcla sin
   remezclar queda en `build/master_sin_remezcla.mp4`, no se sube). Misma imagen y misma voz: 0 caracteres más.

## Arranque y fotograma 0 (variación: arranque con mano)
- **Fotograma 0** (`miniatura.png`, sin texto): fuente ovalada de barro esmaltado en rojo, en tres cuartos, con asas, llena de
  **láminas finas de patata montadas en abanico** (filas solapadas como tejas, cada lámina con su canto y su brillo) sobre
  **nata brillante** con charcos que titilan, motas de nuez moscada y pimienta. Una **mano** (manga verde que se desvanece por
  arriba, dentro del cuadro) baja una lámina hacia su hueco en el abanico. Fondo azul pizarra para que el rojo, el crema y el
  dorado salten. La fuente ocupa unos 4/5 del ancho. A 150 px (`control/miniatura_150px.png`) se lee «fuente de patatas en
  láminas con nata y una mano montándolas».
- Movimiento desde el fotograma 0: la mano baja la lámina y la deja en su sitio (0 → 0,85 s), la suelta y sube; brillos de la
  nata; acercamiento (×0,95 → ×1,00).
- **Primer corte a 1,6 s**: corte duro a un primer plano (×1,50 → ×1,62) en un marco entre el título y la píldora: la mano coloca
  la siguiente lámina y una jarra vierte nata sobre el abanico (chorro y ondas). Nada pasa por encima del texto.
- **El plato terminado y gratinado aparece a 3,68 s** (escena 2, dentro de 3–5 s): fuente dorada con bordes tostados,
  burbujas, vapor, el hueco de una ración con las capas a la vista y la pala que levanta la ración (capas de patata y nata bajo
  la costra) con hilos de queso.
- Fotogramas 0, 1 y 2 s: diferencia media de luminancia 12,3 (0→1), 33,7 (1→2), 39,9 (0→2): claramente distintos
  (`control/arranque_0_1_2s.jpg`, `control/tira_0-5s.jpg`).

## Escenas (9) y voz
| # | Escena (s) | Pantalla | Voz |
|---|---|---|---|
| 1 | gancho (0–3,7) | La guarnición *que se roba el plato* · píldora «patatas gratinadas» | Patatas gratinadas: la guarnición que se roba el plato. |
| 2 | El secreto (3,7–8,5) | Láminas finas *y tapada al principio* | El secreto: láminas finas, todas iguales, y tapar al principio. |
| 3 | Paso 1 (8,5–15,2) | Láminas *de 2 o 3 mm* · «1 kg para 4 · sin lavarlas» | Un kilo para cuatro, en láminas de dos o tres milímetros. Sin lavarlas: su almidón da la cremosidad. |
| 4 | El porqué (15,2–19,7) | Mismo grosor, *mismo punto* | Si todas miden lo mismo, se hacen a la vez: ninguna queda cruda. |
| 5 | Paso 2 (19,7–25,2) | Ajo *y nuez moscada* · «frota la fuente · sal y pimienta» | Frota la fuente con ajo y monta las capas con sal, pimienta y nuez moscada. |
| 6 | Paso 3 (25,2–30,4) | Nata *y leche* · «250 ml de cada» | Cúbrelas con doscientos cincuenta mililitros de nata y otros doscientos cincuenta de leche. |
| 7 | Paso 4 (30,4–38,1) | 180 °C *y tapada* · «hasta que el cuchillo entre solo» | Tapa con aluminio y hornea a ciento ochenta grados, hasta que un cuchillo entre solo: se hacen por dentro sin quemarse. |
| 8 | Paso 5 (38,1–43,8) | 100 g de queso *y a dorar* · «destapada, hasta que se dore» | Destapa, echa cien gramos de queso rallado por encima y gratina hasta que se dore. |
| 9 | cierre, GUARDAR (43,8–48,6) | Guárdalo *para Nochevieja* · «Las cantidades están abajo» | Guárdalo para Nochevieja: las cantidades están abajo. |

Dibujos (todos propios, SVG en `custom.js`; no se reutiliza ningún plato de otra carpeta): fuente ovalada de barro esmaltado
en tres cuartos (cuerpo, asas, borde, labio delantero que tapa el contenido); lámina de patata con canto y cara, cruda o
gratinada con el borde tostado; abanico de láminas por filas; nata con charcos y brillos; gratinado con queso fundido, manchas
tostadas y burbujas; cara del corte con capas de patata y nata bajo la costra; ración en la pala; mano que pellizca una lámina;
jarras de nata y de leche (con «250 ml» en Inter 800); tabla, patata pelada que se acorta, cuchillo que saca 8 láminas y medida
«2–3 mm»; gota tachada («sin lavarlas»); dos paneles de grosor (desigual: las finas se queman y la gruesa queda con el centro
blanco «cruda» ✗; iguales: todas doradas ✓); medio ajo que recorre la fuente dejando su rastro, filas que caen, rallador con
nuez moscada; horno con display 0 → 180 °C, resistencia que se enciende y fuente tapada con aluminio, y primer plano del
cuchillo que entra solo ✓; queso rallado que cae y la superficie que pasa de crema a dorada con vapor.
Cifras en Inter 800 (títulos «2 o 3 mm», «180 °C», «100 g», chips «1 kg para 4», «250 ml de cada», jarras, display del horno,
«2–3 mm»), legibles a 300 px (`control/hoja_300px.jpg`). Nada animado pasa por encima de un texto: en el primer pase el
cuchillo del paso 1 subía hasta el chip; lo acorté y bajé antes del render final.
- Bordes: **98 fotogramas** (uno cada 0,5 s), máximo de luminancia en los 40 px exteriores = **56/255** (en t = 1,5 s, el borde
  verde oscuro de la manga que se desvanece; ningún píxel claro); en el resto, ≤ 43 (`control/bordes.txt`,
  `control/bordes_cada_0.5s.jpg`). En el primer render la manga, al subir la mano hacia la derecha, tocaba el borde derecho
  (82/255) y las asas de la fuente quedaban a ~10 px del borde: cambié el recorrido de la mano y estreché las fuentes antes del
  render final.

## Voz (ElevenLabs)
- Laura López (`yiWEefwu5z3DQCM79clN`), `eleven_multilingual_v2`, `stability` 0.45, `style` 0.3, `speed` 1.1 (la de los cortos
  recientes: n25 salpicón, n26 ensaladilla, extra23 y gambones). Cabecera `xi-api-key: proxy-injected`.
- `build.py --voz-seca` antes de gastar: con el primer guion daba 743 caracteres y 129 palabras (más de 125); lo recorté sin
  llamar a la API y la segunda pasada seca dio **702 caracteres** (121 palabras). Generadas en una sola pasada: **702
  caracteres** (límite del encargo: 1.000). Ninguna regeneración; los cambios posteriores fueron solo de imagen y mezcla.
- Coste aproximado: 702 créditos del plan de ElevenLabs (unos 0,17–0,21 € al precio por carácter de Starter/Creator). Ningún
  otro servicio de pago (ni Higgsfield ni Canva). Música y efectos sintetizados en local.
- Tiempo: unos 20 minutos de reloj del contenedor (de las 02:48 a las 03:08, hora de Madrid) entre lectura, fuentes, guion,
  dibujos, tres renders completos (≈80 s cada uno), remezcla y control.

## Fuentes (abiertas con `curl -sSL -A "Mozilla/5.0"` y leídas)
1. Directo al Paladar, «Papas gratinadas, receta fácil de la guarnición más irresistible» (Marina Blanco, redacción):
   https://www.directoalpaladar.com/recetas-de-salsas-y-guarniciones/papas-gratinadas-receta-facil-guarnicion-irresistible
   — **1 kg de patata, 250 ml de leche, 250 ml de nata**, 45 g de mantequilla, ajo y cebolla en polvo, 45 g de mozzarella, sal,
   pimienta, **nuez moscada**. «la mandolina para cortar las patatas **muy finas y todas con el mismo grosor, de ahí que luego se
   cocinen de manera homogénea**»; capas; **180 ºC** 55 min; queso por encima y 5 min más de gratinado.
2. Directo al Paladar, «Gratin dauphinois, la receta tradicional que siempre triunfa» (Lola Homar):
   https://www.directoalpaladar.com/recetas-de-legumbres-y-verduras/gratin-dauphinois-receta
   — **1 kg de patata**, 2 dientes de ajo, 300 ml de leche, **250 ml de nata**, sal, pimienta, **nuez moscada**, mantequilla.
   «**no lavar las patatas**… para que no pierdan nada del almidón que será lo que contribuya a la cremosidad»; rodajas de **unos
   2 mm**; capas con ajo, pimienta, nuez moscada y sal; «lo **cubrimos con un papel de aluminio** untado de mantequilla… 170 ºC
   durante unos 45/50 minutos. Probamos si las patatas están hechas **pinchando con un tenedor**»; luego la nata y al horno
   destapado «hasta que la superficie esté dorada».
3. Directo al Paladar, recetario «Patatas gratinadas» (VelSid): https://www.directoalpaladar.com/recetario/patatas-gratinadas
   — fuente **frotada con ajo**; «finas rodajas **intentando que todas tengan el mismo grosor**»; capas con sal, pimienta,
   parmesano y nuez moscada; 200 ºC una hora (esta usa caldo en vez de nata: solo la uso para el ajo y el grosor).
4. La Comarca (Bajo Aragón), «Gratén de patatas Daophine»: https://www.lacomarca.net/graten-de-patatas-daophine/
   — horno a **180 ºC**; no lavar tras cortar («conservar el almidón»); **frotar el molde con ajo**; capas con ajo, sal, pimienta y
   **nuez moscada**; «**Cubrimos con papel aluminio para que las patatas no se tuesten por encima**» 20 min; después leche y
   nata (200 + 200 ml) y 20 min más; queso por encima para gratinar; «cocido por dentro (pincha con un palillo)».
5. Qué! (que.es), «Patatas gratinadas: cómo hacerlas con queso y que queden deliciosas»:
   https://www.que.es/2021/03/15/patatas-gratinadas-queso-receta/
   — 800 g de patata, **100 g de queso rallado Emmental o Gruyere**, 200 ml de nata, mantequilla, huevo, ajo, nuez moscada
   (opcional); rodajas de **3 mm**; «no se debe **lavar** ni secar las patatas después de peladas» (almidón); **180 °C**
   35–45 min; listas cuando el queso está dorado; tiempo según «grosor de las láminas».
6. Consumer (Eroski), «Patatas gratinadas con queso Emmental»:
   https://www.consumer.es/alimentacion/patatas-gratinadas-con-queso-emmental.html
   — 800 g de patata, 200 ml de leche, 100 ml de nata, **100 g de emmental**; precuece las patatas y gratina 15 min a 200 ºC
   (otra técnica; solo la uso para la cantidad de queso).
7. Moncloa.com, «Patatas gratinadas al estilo gratin dauphinois…» (https://www.moncloa.com/2024/11/21/patatas-gratinadas-nunca-falla-3022484/):
   patatas, nata, ajo frotado en el recipiente, queso opcional (gruyer o emmental). Solo de apoyo.

## Cómo quedan los datos
- **Láminas finas y del mismo grosor → se hacen a la vez**: DAP 1 (frase literal: mismo grosor, se cocinan de manera
  homogénea), DAP 3 (mismo grosor), que.es (el tiempo depende del grosor).
- **2 o 3 mm**: DAP 2 (unos 2 mm) y que.es (3 mm). La Comarca dice «medio centímetro»: no coincide; el vídeo usa el rango 2–3.
- **No lavarlas (almidón → cremosidad)**: DAP 2, que.es y La Comarca.
- **Frotar la fuente con ajo**: DAP 3, La Comarca (DAP 2 lo pone machacado entre capas). **Sal, pimienta y nuez moscada entre
  capas**: DAP 2, DAP 3, La Comarca (DAP 1 en la crema).
- **1 kg para 4 · 250 ml de nata + 250 ml de leche**: DAP 1 (1 kg, 250 + 250) y DAP 2 (1 kg, 250 de nata + 300 de leche). Las
  raciones no las dice ninguna de las dos; «para 4» sale de que.es y Consumer (800 g para 4) — 1 kg da para 4 de guarnición
  holgada. Lo dejo como «para 4».
- **Tapar al principio con aluminio, para que se haga por dentro sin tostarse por encima**: DAP 2 (tapado 45–50 min hasta que
  están hechas, luego destapado hasta dorar) y La Comarca (cubierto «para que las patatas no se tuesten por encima»).
- **180 °C**: DAP 1, La Comarca, que.es (DAP 2 usa 170 °C; DAP 3 y Consumer 200 °C).
- **Comprobar con un cuchillo/tenedor/palillo**: DAP 2 (tenedor), La Comarca (palillo). El vídeo dice cuchillo (misma prueba).
- **100 g de queso, emmental o gruyer, y gratinar destapado hasta dorar**: que.es (100 g de emmental o gruyer, hasta dorado),
  Consumer (100 g de emmental), DAP 1 (queso al final y gratinar).

## Qué no pude confirmar (y cómo quedó)
- **Minutos de horno**: no coinciden (tapado 20 min en La Comarca, 45–50 en DAP 2; total de 35–45 min a 1 h según la fuente).
  Ni el vídeo ni el pie dan minutos: solo 180 °C, tapada «hasta que un cuchillo entre sin esfuerzo» y destapada «hasta que se
  dore».
- **Cuántas raciones da 1 kg**: DAP 1 y 2 no lo dicen; que.es y Consumer dan 800 g para 4. Queda «para 4» (guarnición).
- **Nata al principio o a mitad**: DAP 2 y La Comarca añaden la nata a mitad de cocción; DAP 1 y que.es, al principio. El vídeo
  la pone al principio (más sencillo y respaldado por dos fuentes).
- **Que el almidón «da la cremosidad»**: lo afirman DAP 2 y que.es (y La Comarca: «más consistente»); no hay explicación
  técnica en las fuentes y el vídeo no la da.
- Recetas de Rechupete y Hogarmanía: las URL probadas daban 404 y no salieron en la búsqueda para este plato; RTVE y ¡Hola!
  no aparecieron con una receta de este plato.

## Recetas atribuidas a chefs
No encontré, entre las fuentes abiertas, una receta de este plato publicada y atribuida a un chef con nombre. No se nombra a
nadie (las firmas de DAP son de redacción).

## Archivos
`n27_patatas_gratinadas.mp4`, `receta.json`, `custom.css` (tema `PG`, «mesa de invierno»), `custom.js`, `master.py` (copia del
día 19), `remezclar_voz.py` (copia de la de n26 con el 5.º argumento opcional), `voz/` (9 tomas + json), `miniatura.png`
(fotograma 0 sin texto), `publicacion.md` (pie de 1.339 caracteres, 5 hashtags, sin fechas), `comentario.txt`,
`titulo_youtube.txt` (87 caracteres), `control/` (fotogramas 0, 1, 2 y cada 5 s, `arranque_0_1_2s.jpg`, `tira_0-5s.jpg`,
miniatura a 150 y 300 px, hoja a 300 px, bordes cada 0,5 s). No se ha tocado nada fuera de `recetas/n27_patatas_gratinadas/`.

## Pendiente
- Nada del encargo. Detalles menores: la manga de la mano del gancho termina en un degradado algo recto; el abanico del
  fotograma 0 es crudo (con nata), como pide la variación, y el plato gratinado entra a 3,68 s.
