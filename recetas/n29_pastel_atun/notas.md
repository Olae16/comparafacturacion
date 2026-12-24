# Pastel de atún frío · n29, reel del feed (formato corto, clásico)

Tipo: CLÁSICO, sin variación y sin petición · arranque_zoom: NO

Reel del feed para el 29-12 a las 13:30, si el dueño lo aprueba. Clásico: gancho con el plato, los pasos con su cifra, el porqué
(reposo en frío con peso para que corte limpio; atún bien escurrido) y la precaución (con mayonesa, siempre en la nevera). Cierre de
siempre: el mismo plato y la píldora «Cantidades en la descripción» (voz: «Las cantidades, en la descripción»). Distintivo pequeño
«Recetas de Navidad», sin número; sin «Día N», sin fechas. Sin nombres de chefs ni de restaurantes. Modelos: n28_bunuelos_bacalao,
n26_ensaladilla_rusa, n25_salpicon_pulpo y extra20 (formato corto, voz, `timing`, máster).

## Resultado
- `n29_pastel_atun.mp4`: **41,8 s**, 1080×1920, 30 fps, H.264 + AAC.
- **112 palabras** de voz, 8 escenas. Voz desde **0,0 s** («Pastel» empieza en 0,00 s).
- Audio: **−14,1 LUFS** integrados, **pico real −1,9 dBTP** (salida de `remezclar_voz.py`).
- Música: `plantilla/music.py` (marimba, 100 bpm, `transpose` −2, cascabeles 0,15, pad 0,5), **volumen 0,20** (≤ 0,25), y en la
  remezcla, −4 dB más con paso alto a 200 Hz. Sin contrabajo ni bombo.
- **`python3 recetas/herramientas/medir_voz.py n29_pastel_atun.mp4`** (salida literal del vídeo entregado):
  `n29_pastel_atun.mp4 {"margen_db": 21.0, "graves_db": -10.5, "cumple": true}` → **cumple**.
- **`python3 recetas/herramientas/control_cifras.py recetas/n29_pastel_atun`** (salida literal):
  ```
  == n29_pastel_atun
    2. pantalla: 4 | voz: 4
    3. pantalla: 2 | voz: 2
    4. pantalla: 4, 3 | voz: 4, 3
    5. pantalla: 4 h | voz: 4 h
    aviso · números en los dibujos (custom.js), míralos: 4 h
    → cumple
  ```
  Mirado a ojo: el reloj de la escena 5 pone «4 h» (como el título «4 horas» y la voz «cuatro horas»); en la escena 2 hay **4 latas**
  dibujadas; en la 3 caen **2 huevos**; en la 4 el molde se llena con **4 capas de pan y 3 de relleno** alternas (contadas en
  `control/f_20.0s.png`). No hay otras cifras dibujadas. En el pie: 4 latas, 2 huevos, 4 capas de pan y 3 de relleno, 4 horas.

### Cómo se llegó al audio
1. `build.py` (mezcla de la plantilla): `medir_voz` → `{"margen_db": 17.8, "graves_db": -7.1, "cumple": false}` (la fundamental de
   Laura López cae en la banda de graves, como en n26–n28).
2. `remezclar_voz.py` (copia de la de n28; sin cambios de lógica): voz con paso alto a 120 Hz y estante −8 dB por debajo de 280 Hz,
   música −4 dB y paso alto a 200 Hz, máster (≈ −14 LUFS, pico ≤ −1 dBTP) dentro del script:
   `python3 remezclar_voz.py . -4 200 build/remezcla_voz.mp4` → `final: -14.1 LUFS, pico real -1.9 dBTP`; esa salida es el mp4
   entregado. `master.py` (copia del día 19 vía n28, con el nombre de esta carpeta) queda en la carpeta pero no hizo falta aparte.

## El plato (lo primero)
Dos propuestas dibujadas y renderizadas antes de animar (`control/plato_a.png`, `control/plato_b.png` y sus versiones a 150 px):
- **A · el pastel a lo largo**, en tres cuartos sobre bandeja blanca, cortado por la derecha, con la porción que se separa hacia
  la derecha (las capas se ven en las caras laterales, en escorzo).
- **B · el corte de frente**: el pastel con su cara cortada mirando a cámara y, delante y más cerca, la porción sobre la pala de
  servir, con las siete capas de frente; bandeja blanca, lechuga, tomatitos y perejil.
- **Ganó la B**: las capas (pan, relleno de atún con tomate, pan…) se ven de frente y grandes, que es lo que pide el encargo
  («las capas a la vista, nada de bloque liso»); en la A lo que manda en el encuadre es la cara larga cubierta de mayonesa, un
  bloque blanco liso, y las capas quedan en escorzo y pequeñas; a 150 px la A se lee «bloque blanco» y la B «pastel por capas».
- Lo rehíce tres veces antes de seguir: (1) la rejilla de pimiento era tan densa que parecía una caja de regalo o una tarta de
  fresas, y las rosetas de mayonesa le daban aire de pastel dulce: la dejé en dos o tres tiras cruzadas, con rodajas de huevo
  más grandes y aceitunas, y cambié las rosetas por un borde de **huevo duro rallado**; (2) el relleno era rosa chicle (podía
  leerse mermelada): lo pasé a un anaranjado de atún con tomate, con hebras alargadas claras de atún y trocitos de aceituna negra,
  aceituna verde, huevo y pimiento; (3) las caras eran planas: añadí luz arriba y sombra abajo en el corte, cantos redondeados de
  mayonesa con brillo, mayonesa untada (línea cremosa) sobre cada capa de pan y sombra de la porción sobre el pastel y la bandeja.

### Lista de comprobación del plato
- **Volumen y sombras**: cajas en tres cuartos con cara de delante, de arriba y lateral; luz arriba, sombra abajo y en los cantos;
  sombra propia en la bandeja y de la porción sobre el pastel. **Vista en tres cuartos**, nunca desde arriba. ✔
- **Brillos donde toca**: mayonesa con pasadas de espátula y brillos, cantos redondeados con reflejo, brillo cremoso en las capas de
  relleno, aceitunas y yemas con reflejo, tomatitos brillantes. ✔
- **Textura que se lea**: miga con poros en el pan; relleno con hebras de atún, tomate, trocitos de aceituna y de huevo; huevo rallado
  en el borde. ✔
- **Interior a la vista**: la porción de frente con sus 4 capas de pan y 3 de relleno, y el corte del pastel detrás. ✔
- **Frescor** (es frío): lechuga rizada, tomatitos, perejil fresco; colores limpios; en las escenas de nevera, copos y azul frío. ✔
- **Contraste de color**: crema y anaranjado del pastel, rojo del pimiento, amarillo de la yema, negro y verde de las aceitunas,
  verde de la lechuga, bandeja blanca, sobre azul tinta profundo (complementario del anaranjado). ✔
- **Ancho**: la bandeja mide 940 px de 1080 (≈ 87 %) y el pastel con la porción ≈ 770 px (≈ 71 %). Se reconoce a tamaño completo
  (`arranque.png`) y a 150 px (`arranque_150.png`). ✔
- **«Salado» de un vistazo**: huevo duro en rodajas y rallado, aceitunas negras y verdes rellenas, tiras de pimiento, lechuga y
  tomatitos; nada de nata ni de frutas. ✔
- **¿Me lo comería?** Sí. Comparado con los arranques de extra20, n25_croquetas, libre_gambones y n28 (referencia de esta noche),
  está al nivel en tamaño y limpieza; el punto más débil es que el relleno, a 150 px, se ve como una franja anaranjada uniforme
  (se lee «relleno», pero no se distingue el atún) y que el pan y la mayonesa tienen tonos parecidos, como en la realidad.
- **El mismo plato en el arranque y en el cierre** (`platoB` en `ILL.plato`, modos `hook` y `fin`). Dibujo nuevo: no se reutiliza
  nada de otra carpeta.

### Retoque del plato (petición del publicador tras el commit 7766840; solo dibujo, mismas tomas de voz)
1. **Mayonesa que se lee como mayonesa**: las caras cubiertas pasan de amarillo (parecían queso o cartón) a blanco roto cremoso,
   con pasadas de espátula anchas (cresta con luz y sombra suave debajo), sombra hacia la base, brillo largo, gotas que caen
   desde el canto de arriba y exceso en la base sobre la bandeja; silueta con aristas redondeadas (nada de cantos vivos). Vale
   para el gancho, la cobertura, la nevera y el cierre (todas usan la misma función).
2. **Tiras de pimiento** recortadas en la propia superficie: ya no salen picos por las esquinas; van en aspa, enteras, con grosor,
   sombra y brillo. En las porciones (cara de arriba estrecha) no hay tiras: huevo, aceitunas y huevo rallado. **Huevos** con canto
   (grosor de la rodaja), sombra de contacto y brillo.
3. **Plano de 1,96 a 2,98 s** cambiado: en vez del detalle casi cenital (perspectiva rota), la porción de cerca en tres cuartos
   sobre la pala, que se levanta un poco mientras caen tres migas (pan y relleno). El plano de 0,92 a 1,96 s pasa a ser el pastel en
   tres cuartos visto desde la derecha (mayonesa, decoración y corte con sus capas), con un desplazamiento lateral lento.
4. **Relleno más jugoso e irregular**: límites entre capas más ondulados y quebrados, zonas de jugo más oscuras, hebras de atún,
   brillos húmedos, trocitos que asoman hacia el pan y relleno que sobresale un poco por los lados del corte.
5. Pie: quitado «🔖 Guárdalo…» (reel clásico, sin petición).

## Arranque y fotograma 0 (arranque_zoom: NO)
- **Fotograma 0** (`arranque.png`; `miniatura.png` es el mismo plato sin textos): el pastel con la cara cortada de frente y la
  porción ya separada delante, sobre la pala, con las capas a la vista; título «Sin horno *y corta limpio*», píldora «pastel de atún
  frío», distintivo pequeño.
- **Sin acercamiento de cámara**: el movimiento lo pone la porción, que sale hacia delante sobre la pala desde el fotograma 0, y
  los cortes de plano. Voz desde 0,0 s.
- **Cortes**, calculados de las marcas de tiempo de la voz: **0,92 s** (en «frío»), el pastel en tres cuartos desde la derecha, con la
  mayonesa, la decoración y el corte; **1,96 s** («y sin horno»), la porción de cerca en la pala, en tres cuartos, que se levanta
  mientras caen migas, y ✓; **2,98 s** («Con capas que se cortan limpias»), un cuchillo baja por el corte y la
  porción se separa limpia.
- Fotogramas 0, 1 y 2 s: diferencia media de luminancia 30,2 (0→1), 17,7 (1→2), 30,9 (0→2): claramente distintos
  (`control/arranque_0_1_2s.jpg`, `control/tira_0-5s.jpg`).

## Escenas (8) y voz
| # | Escena | Pantalla | Voz |
|---|---|---|---|
| 1 | gancho (0–5,1 s) | Sin horno *y corta limpio* · «pastel de atún frío» | Pastel de atún frío, de los de casa y sin horno. Con capas que se cortan limpias. |
| 2 | El relleno | 4 latas, *bien escurridas* · «si queda caldoso, el pan se empapa» | Escurre muy bien cuatro latas de atún: si el relleno queda caldoso, el pan se empapa. |
| 3 | El relleno | Tomate frito, *huevo y aceitunas* · «2 huevos cocidos · aceitunas» | Mézclalo con tomate frito, dos huevos cocidos picados y unas aceitunas. |
| 4 | El montaje | 4 de pan, *3 de relleno* · «pan de molde sin corteza · molde con film» | En un molde con film, alterna pan de molde sin corteza y relleno: cuatro capas de pan y tres de relleno. |
| 5 | El porqué | 4 horas *de nevera* · «con peso encima · se compacta» | Tápalo, ponle peso encima y a la nevera cuatro horas: así se compacta y el corte sale limpio. |
| 6 | La cobertura | Mayonesa *y a decorar* · «huevo · pimiento · aceitunas» | Desmolda, cúbrelo de mayonesa y decora con huevo, pimiento y aceitunas. |
| 7 | Ojo | Con mayonesa, *siempre en la nevera* · «hasta el momento de servir» | Y como lleva mayonesa, siempre a la nevera hasta el momento de servir. |
| 8 | cierre | Pastel de atún *frío* · «Cantidades en la descripción» | Las cantidades, en la descripción. |

Dibujos (todos nuevos, SVG en `custom.js`): plato (gancho y cierre) con primer plano de la porción, detalle de la decoración y
corte con cuchillo; escena 2, cuatro latas que aparecen de una en una, la segunda se vuelca sobre un colador, cae el atún y el
aceite gotea al bol (✓); escena 3, bol de atún, chorro de tomate frito desde el tarro, caen dos huevos cocidos y aceitunas, que
quedan en trocitos, y la cuchara remueve; escena 4, molde forrado de film en corte, caen alternas las 4 capas de pan (con su
mayonesa untada) y las 3 de relleno; escena 5, el molde lleno y tapado en la nevera, dos cartones de leche caen encima como peso,
reloj con «4 h» que da la vuelta, y corte al cuchillo que corta limpio y separa la porción (✓); escena 6, el pastel desmoldado,
la espátula lo cubre de mayonesa y llegan las tiras de pimiento, el huevo y las aceitunas (✓); escena 7, el pastel en la nevera,
copos de frío y la puerta que se cierra (✓). Cifras en Inter 800 (títulos, píldoras y reloj), legibles a 300 px. Nada animado
pasa por encima de un texto (los cartones de leche aparecían por arriba cruzando la píldora y el cuchillo del corte asomaba sobre
el título: los bajé y recorté al recuadro; el «4 h» del reloj va fuera de la esfera para que la aguja no lo pise).
Bordes: 84 fotogramas, uno cada 0,5 s, máximo de luminancia en los 40 px exteriores **43/255**, en `control/bordes.txt` y
`control/bordes_cada_0.5s.jpg`; en el primer pase el tarro de tomate entraba por el borde derecho (172/255 a 10,0 s): ahora
aparece ya dentro del cuadro.

## Voz (ElevenLabs)
- Laura López (`yiWEefwu5z3DQCM79clN`), `eleven_multilingual_v2`, `stability` 0.45, `style` 0.3, `speed` 1.1 (la de los cortos
  recientes). Cabecera `xi-api-key: proxy-injected`.
- `build.py --voz-seca` antes de gastar: **609 caracteres**. Generadas en una sola pasada: **609 caracteres** (límite 1.000).
  Ninguna regeneración: los cambios posteriores fueron solo de imagen y mezcla. Ningún otro servicio de pago.

## Fuentes (abiertas con `curl -sSL -A "Mozilla/5.0"` y leídas)
1. Directo al Paladar, «Pastel de atún frío: receta fácil que se hace con pan de molde en 10 minutos»:
   https://www.directoalpaladar.com/tapas-y-pinchos/pastel-atun-frio-receta-facil-rapida-atun-lata-para-cualquier-picoteo
   — capas de pan de molde y relleno con atún de lata y mayonesa (con tomate, piquillo, huevo duro…), termina en pan; film y
   **nevera «como poco 4 horas», «así se compactan»**; cubrir con mayonesa y decorar (huevo duro rallado); aviso: mayonesa casera y
   reposo largo es peligroso, «si vais a tardar en consumirlo, o lo vais a llevar de paseo, es más seguro usar mayonesa de bote».
2. PequeRecetas, «Pastel de atún frío con pan de molde»: https://www.pequerecetas.com/receta/pastel-de-atun-con-pan-de-molde/
   — **4 láminas de pan de molde sin corteza, 4 latas de atún, 2 huevos cocidos, mayonesa, tomate frito**; molde de plum cake con
   **papel film que sobresalga**; **4 capas de pan y 3 de relleno** (uno con tomate frito); frigorífico unas horas; desmoldar,
   mayonesa y decorar; «aguanta decorado en el frigorífico varias horas».
3. Cocinando entre Olivos, «Pastel frío de pan de molde de atún y tomate»:
   https://cocinandoentreolivos.com/2016/08/pastel-frio-pan-molde-salado-atun-tomate.html
   — 9 rebanadas, **4 latas de atún escurrido, 2 huevos cocidos, aceitunas verdes, 3 cucharadas de tomate frito**, mayonesa; molde
   rectangular de 23 × 13 cm con film; en el frigorífico con **cartones de leche encima para prensarlo**; desmoldar, cubrir con
   mayonesa, decorar con aceitunas; la autora responde en comentarios que «con 3 o 4 horas es suficiente».
4. The Objective, «Pastel frío de atún y langostinos»:
   https://theobjective.com/gastronomia/2025-11-25/pastel-frio-atun-langostinos-opcion-ligera/
   — **«Escurre bien el atún»**; mezcla con aceitunas, huevo cocido y mayonesa; **tres capas de relleno** intercaladas con pan,
   terminando con pan; «presiona ligeramente», film y **cuatro horas en la nevera**; desmoldar, pintar con mayonesa y decorar; «se
   conserva en la nevera y se sirve frío»; para un corte limpio, cuchillo mojado en agua caliente.
5. A mi manera cocinando, «Pastel de atún frío: receta fácil sin horno»: https://amimaneracocinando.com/pastel-frio-de-atun/
   — **4 latas pequeñas de atún** con piquillos, aceitunas y tomate frito «hasta conseguir una mezcla jugosa pero no líquida»; 4
   capas de pan; **film y peso encima (latas, cartón de leche)**, nevera «mejor de un día para otro, **para que el pastel compacte**»;
   «**si la mezcla queda demasiado húmeda, el pan se empapa y el pastel pierde estructura al cortarlo**»; «todo bien escurrido para
   no humedecer el pan»; corte limpio con cuchillo afilado y limpio entre corte y corte.
6. Merca2, «Pastel de atún frío, una receta fácil y casera»: https://www.merca2.es/2024/07/08/pastel-de-atun-frio-facil-1735985/8/
   — escurrir el atún; presionar; «reposar en la nevera durante 2 horas **para que se asiente bien**»; cubrir con mayonesa y huevo duro.
7. OKDiario, «Pastel frío de pan de molde»: https://okdiario.com/recetas/pastel-pan-molde-frio-72916 — tres capas de pan con paté de
   atún, mayonesa por fuera y decoración de tomate y huevo duro rallado (solo para la decoración).
8. Consultadas y no usadas: Canal Sur, «Pastel frío de atún» (http://blogs.canalsur.es/cometelocs/2025/04/09/pastel-frio-de-atun-2/),
   y Directo al Paladar (recetario «pastel de atún»): son el pastel de atún cuajado al baño María, con horno; no es esta receta.
   Cookpad (https://cookpad.com/es/recetas/2936968): versión de cuatro pisos; solo confirma que se escurre el atún.

## Cómo quedan los datos
- **Capas (4 de pan, 3 de relleno), pan de molde sin corteza, molde con film**: PequeRecetas (las tres cosas), The Objective (tres de
  relleno, termina en pan), A mi manera (4 capas de pan), Cocinando entre Olivos (film).
- **4 latas de atún, bien escurridas**: PequeRecetas, Cocinando entre Olivos y A mi manera (4 latas); escurrir: The Objective,
  Cocinando, A mi manera, Merca2, Cookpad.
- **Tomate frito, 2 huevos cocidos y aceitunas** en el relleno: Cocinando entre Olivos (las tres, 2 huevos), PequeRecetas (tomate frito
  y 2 huevos), A mi manera y The Objective (aceitunas).
- **Peso encima**: Cocinando entre Olivos (cartones de leche) y A mi manera (latas, cartón de leche); «presiona», The Objective y Merca2.
- **4 horas de nevera; se compacta**: Directo al Paladar («como poco 4 horas», «se compactan») y The Objective (cuatro horas);
  compactar/asentarse, A mi manera y Merca2. El pie dice «al menos 4 horas, mejor de un día para otro» (A mi manera).
- **Cubrir de mayonesa y decorar**: todas. Huevo: DAP y OKDiario; aceitunas: Cocinando y The Objective (como decoración).
- **Con mayonesa, en la nevera**: Directo al Paladar (aviso de seguridad), PequeRecetas y The Objective (se guarda en la nevera).

## Qué no pude confirmar (y cómo quedó)
- **«Si queda caldoso, el pan se empapa»**: dicho así, solo A mi manera cocinando (blog); las demás solo piden escurrir bien. Lo
  mantengo porque es el porqué que pide el encargo y es prudente («si queda caldoso»), pero es la frase con menos respaldo.
- **«El corte sale limpio»** por el reposo: las fuentes dicen que se compacta/asienta (DAP, A mi manera, Merca2) y A mi manera une la
  humedad con que pierda estructura al cortarlo; nadie dice literalmente «reposo = corte limpio». La voz dice «se compacta y el
  corte sale limpio».
- **Pimiento como decoración**: las fuentes lo ponen en el relleno (DAP, A mi manera) o en capa; como adorno de la cobertura no lo
  encontré en dos fuentes. Lo pide el encargo para que se lea salado; el pie dice «para decorar: tiras de pimiento rojo asado o del
  piquillo», como opción.
- **Cantidad de pan**: varía con el molde (4 láminas grandes en PequeRecetas, 9 rebanadas en un molde de 23 × 13 en Cocinando entre
  Olivos): el pie da la referencia de Cocinando entre Olivos.
- **Tomate frito**: 3 cucharadas (Cocinando entre Olivos); A mi manera, «a cucharadas, poco a poco». El pie: «3 o 4 cucharadas», sin
  cifra en el vídeo.
- Hogarmanía, Recetas de Rechupete, RTVE y Consumer: no encontré esta receta (las URL probadas daban 404 o eran otra receta).

## Chefs y restaurantes
Ninguna de las recetas usadas está atribuida a un chef. No se nombra a nadie.

## Archivos
`n29_pastel_atun.mp4`, `receta.json`, `custom.css` (tema `PA`, «mesa de domingo»), `custom.js`, `master.py`, `remezclar_voz.py`,
`voz/` (8 tomas + json), `miniatura.png` (fotograma 0 sin textos), `arranque.png`, `arranque_150.png`, `publicacion.md` (pie de
≈ 1.900 caracteres, 5 hashtags, sin fechas), `comentario.txt`, `titulo_youtube.txt` (95 caracteres), `control/` (las dos
propuestas del plato a tamaño completo y a 150 px, fotogramas 0, 1, 2 y cada 5 s, `arranque_0_1_2s.jpg`, `tira_0-5s.jpg`,
`arranque_300.png`, bordes cada 0,5 s). No se ha tocado nada fuera de `recetas/n29_pastel_atun/`.

## Pendiente / detalles
- Nada del encargo. Detalles menores: en la escena 4 el molde está vacío el primer medio segundo; la puerta cerrada de la nevera
  (escena 7) es un panel liso; el relleno, a 150 px, se ve como franja anaranjada.
