# Mejillones a la marinera · prueba libre (trial reel, formato corto)

Reel de prueba para gente que no sigue la cuenta (trial reel). Idea del consolidado del «cazador de recetas virales»: de ahí
solo sale **la idea del plato**. Receta, guion, voz, dibujos y música son nuestros; no se ha mirado ni imitado ningún vídeo,
imagen, texto ni música de otra cuenta. **Sin fechas**: sin «Día N», sin «mañana», sin «Nochebuena», sin la línea de la serie
y, esta vez, sin distintivo de la serie (ni siquiera el pequeño «Recetas de Navidad» de los gambones). Sin nombres de chefs ni
de restaurantes (una de las fuentes es la receta de una presentadora de televisión: no se nombra, solo uso sus cantidades).

## Resultado
- `mejillones_marinera.mp4`: **44,53 s**, 1080×1920, 30 fps, H.264 + AAC 192k.
- Audio (`master.py` del día 19, copiado; solo cambia el nombre del archivo): **−14,1 LUFS** integrados, **pico real −1,9 dBTP**
  (la mezcla de `build.py` daba −15,0 LUFS y −1,4 dBTP).
- **104 palabras** de voz, 10 escenas. Voz desde **0,0 s**; **primer corte a 2,875 s**.
- Fotogramas 0, 1 y 2: diferencia media de luminancia 11,5 (0→1), 14,1 (1→2), 16,3 (0→2): claramente distintos
  (`control/arranque_0_1_2s.jpg`).
- Bordes: 89 fotogramas (uno cada 0,5 s), luminancia máxima en los 40 px exteriores = **37/255**, ningún píxel claro
  (`control/bordes.txt`, `control/bordes_cada_0.5s.jpg`).
- Cifras (2 kg, 2 cebollas · 2 ajos, 2 cucharadas, 200 ml, 1 cda., 0→5 min, 0→2 min) en Inter 800; legibles a 300 px
  (`control/hoja_300px.jpg`). Nada animado pasa por encima de un texto (la tapa de la olla sube hasta y≈690; el chip acaba en y≈640).

## Gancho y arranque
- Propuesta: «Mejillones a la marinera: la salsa para mojar pan». Lo cambié a **«Mejillones a la marinera: la salsa que pide pan»**:
  promete lo mismo (cómo queda) con menos palabras y no repite el «salsa para mojar» del gancho de las almejas (extra 23).
  Pantalla: «La salsa *que pide pan*» + píldora «mejillones a la marinera». Voz: «Mejillones a la marinera: la salsa que pide pan.»
- **Fotograma 0** (`miniatura.png`, sin texto): cacerola esmaltada crema con filete azul marino, en tres cuartos, llena de salsa
  roja brillante con burbujas y perejil; dentro, una roseta de 16 mejillones en su media concha (concha negra azulada brillante
  con borde violeta, nácar y carne naranja con su borde rizado, con salsa por encima); delante, un mejillón grande con la carne
  naranja a la vista y salsa que gotea; arriba a la derecha una rebanada de hogaza a punto de mojar; vapor y destellos sobre fondo
  azul tinta. A 150 px (`control/miniatura_150px.png`) se lee «mejillones con salsa roja y pan».
- Movimiento: 0→1 s el pan baja y moja en la salsa; 1→2 s sube empapado de rojo y gotea; el mejillón de delante late y gotea;
  acercamiento continuo 0,97→1,02; burbujas y vapor.
- Distinto de las almejas: allí, cazuela de barro y almejas redondas; aquí, cacerola esmaltada crema/azul, mejillón alargado
  negro con borde violeta y carne naranja, fondo azul tinta (no tostado), y el arranque es el pan mojando (no la cazuela sola).
- Se cumple «la salsa que pide pan»: la salsa se explica entera (sofrito, harina, vino, caldo, tomate, pimentón, 5 min) y el
  cierre vuelve al pan mojando.
- **Recorte de la toma 1**: ElevenLabs dejó 0,37 s de silencio al final («pan.» acaba a 2,60 s). Corté el mp3 a 2,75 s con un
  fundido de 0,12 s (original en `build/01_original.mp3`, no subido) para que el primer corte quede antes de 3 s. Sin coste.

## Escenas (10) y voz
| # | Escena | Pantalla | Voz |
|---|---|---|---|
| 1 | gancho | La salsa que pide pan · «mejillones a la marinera» | Mejillones a la marinera: la salsa que pide pan. |
| 2 | El error | Pasados… secos y gomosos | El error: pasarlos. Quedan secos y gomosos. |
| 3 | Paso 1 | Barbas fuera, concha limpia · «estropajo · los rotos, a la basura» | Límpialos: corta las barbas y frota las conchas. Los rotos, fuera. |
| 4 | Paso 2 | Olla tapada, fuego fuerte · «2 kg · fuera según se abren» | Dos kilos, en olla tapada a fuego fuerte. Sácalos según se abran. |
| 5 | Ojo | El que no se abre, fuera | El que no se abra, fuera: probablemente ya estaba muerto. |
| 6 | Paso 3 | Cebolla y ajo, pochados · «2 cebollas · 2 ajos» | Para la salsa, pocha dos cebollas y dos ajos. |
| 7 | Paso 4 | 2 cucharadas de harina · «espesa · que no sepa a crudo» | Dos cucharadas de harina, para espesar. Que no sepa a crudo. |
| 8 | Paso 5 | 200 ml de vino blanco · «caldo colado, tomate y 1 cda. de pimentón» + temporizador 0→5 min | Doscientos mililitros de vino blanco, un vaso de su caldo, tomate y una cucharada de pimentón: cinco minutos. |
| 9 | Paso 6 | 2 min en la salsa · «cada uno en su media concha» + temporizador 0→2 min | En su media concha, dos minutos en la salsa. |
| 10 | cierre | Rojo, brillante… y con pan · «Cantidades en la descripción» · «Mándaselo a quien siempre rebaña la salsa» | Guarda el vídeo: las cantidades, en la descripción. |

Dibujos (todos propios, SVG en `custom.js`): mejillón con volumen (grosor de concha, degradado negro azulado, borde violeta,
nácar, carne naranja con borde rizado, brillos; tres formas: media concha, cerrado con líneas de crecimiento, y abriéndose
sobre la charnela), cacerola esmaltada en tres cuartos (con sofrito, harina, salsa que pasa de beige a roja, tomate, pimentón,
burbujas, vapor), carne que encoge, se oscurece y se arruga con reloj y cruz (error), barbas que cortan unas tijeras y estropajo
de alambre que quita las adherencias, un mejillón roto con cruz, olla de acero sobre llama azul con tapa que baila y sale,
mejillones que se abren y van al plato, fuente con el cerrado que tiembla, cruz y se va, botella de vino que vierte, cuchara
de madera, temporizadores, hogaza que moja. Tema `MM` «Atlántico» en `custom.css` (Fraunces 800 + Inter 800).

## Voz (ElevenLabs)
- Laura López (`yiWEefwu5z3DQCM79clN`), `eleven_multilingual_v2`, `stability` 0.45, `style` 0.3, `speed` 1.1 (la de gambones y almejas).
- `build.py --voz-seca` antes de gastar: 10 tomas, 649 caracteres → generadas (649). La primera versión duraba 49,8 s; acorté
  las frases 2, 8 y 9 (`--voz-seca` otra vez: 196 caracteres) y las regeneré. **Total: 845 caracteres** (límite del encargo: 1.200).
- Coste aproximado: 845 créditos del plan de ElevenLabs (unos 0,20–0,25 € al precio por carácter de Starter/Creator). Nada más
  de pago (ni Higgsfield ni Canva). Música y efectos sintetizados en local (`plantilla/music.py`, `epiano`, 112 bpm, `transpose` +2,
  cascabeles 0,15, volumen 0,25; `sfx.py`).

## Fuentes (abiertas con `curl -sSL -A "Mozilla/5.0"` y leídas)
1. Directo al Paladar, «Mejillones con tomate en salsa a la marinera»:
   https://www.directoalpaladar.com/recetas-de-pescados-y-mariscos/mejillones-a-la-marinera-receta-facil-y-rapida
   — mejillones gallegos, 1 kg para 4; cocer en 300 ml de agua «retirándolos según se vayan abriendo»; colar el caldo (filtro de
   papel o estameña); sofrito de cebolla y pimiento, tomate, **una cucharada de pimentón**, **200 ml de vino blanco**, tomate frito
   y el caldo; quitar una de las valvas; un par de minutos tapados. No lleva harina.
2. Directo al Paladar, «Las cocineras gallegas lo tienen claro: así se deben limpiar y cocinar los mejillones»:
   https://www.directoalpaladar.com/curso-de-cocina/cocineras-gallegas-tienen-claro-asi-se-deben-limpiar-cocinar-mejillones
   — tirar los de concha rota o que huelan mal; los entreabiertos, golpecito: si no se cierran, a la basura; **barbas cortadas con
   tijeras**; conchas con **estropajo de alambre**; recipiente amplio con tapa; **«cinco a siete minutos, pero el mejor indicador es
   que las conchas se hayan abierto. Si alguno sigue cerrado… está muerto»**; «imprescindible no pasarse de cocción»; colar el caldo.
3. Directo al Paladar, mejillones al vapor con pimentón: https://www.directoalpaladar.com/recetas-de-pescados-y-mariscos/mejillones-al-vapor-de-la-vera-receta
   — «el truco… es controlar muy bien el tiempo»; tapar y cocer «lo justo para que se abran las valvas».
4. El Español (Cocinillas), «Mejillones en salsa marinera…»:
   https://elespanol.com/cocinillas/recetas/pescado-y-marisco/20241211/mejillones-salsa-marinera-receta-marisco-facil-barata-salva-comida-navidad/1003618688098_30.html
   — **2 kg, 2 ajos, 2 cebollas, 2 cucharadas de salsa de tomate, 1 cucharada de pimentón dulce, 2 cucharadas de harina, 200 ml de
   vino, 200 ml de su caldo**, 3 cucharadas de AOVE; rascar las conchas, tirar los rotos o abiertos; olla tapada, se abren «un par de
   minutos»; harina «un par de minutos para que pierda el sabor a crudo»; salsa **unos cinco minutos**; mejillones **un par de
   minutos** en la salsa.
5. ¡Hola!, receta de mejillones a la marinera (de una presentadora de televisión; no se nombra):
   https://www.hola.com/cocina/noticias/20231006241312/mejillones-a-la-marinera-tania-llasera/
   — **2 kg, 2 cebollas, 2 cucharadas de harina, 160 ml de vino, 130 ml de caldo, 1 cucharada de pimentón**; olla tapada hasta que se
   abran; quitar la concha de arriba; colar el caldo; pimentón y **5–6 minutos**.
6. OkDiario, «Receta de mejillones a la marinera»: https://okdiario.com/recetas/mejillones-marinera-14454
   — **2 kg, 1 cebolla grande, 1 cucharada de pimentón, 2 cucharadas de harina, 1 vaso de vino, 1 vaso de caldo**; retirar las barbas
   tirando con un cuchillo y limpiar las conchas; cazuela con muy poca agua, tapada, «aproximadamente un minuto» desde que hierve;
   salsa **unos 5 minutos**; con los mejillones **uno o dos minutos**; menciona la denominación de origen gallega.
7. Qué.es, «Cómo preparar unos mejillones a la marinera»: https://www.que.es/2021/01/05/como-preparar-mejillones-a-la-marinera/
   — 3 kg, 1 cucharada de pimentón, 3 cucharadas de harina, 1 vaso de vino, 1 vaso de caldo; barbas con cuchillo; olla con poca agua
   tapada; salsa 15 minutos; con los mejillones 1–2 minutos.
8. Qué.es, «Cómo cocer mejillones para que queden en su punto»: https://www.que.es/cocina/como-cocer-mejillones.html
   — al hervir, tapar unos 5 minutos y mirar si se han abierto; «desechar los que no se abran»; estropajo de acero bajo el grifo.
9. Consumer, «Cocción al vapor de mariscos bivalvos»: https://www.consumer.es/?p=42572
   — listo cuando las valvas se abren; **«si se cuece en exceso… la carne quede seca… y adquiera una textura gomosa»**; recipiente no
   muy alto y fuego muy fuerte; ir sacando los que se abren; **desechar los que no se hayan abierto** y no intentar abrirlos.
10. Consumer, «Mejillones, cómo saber si están en buen estado»:
    https://www.consumer.es/seguridad-alimentaria/mejillones-como-saber-si-estan-en-buen-estado.html
    — concha rota, desechar; **«los ejemplares que no se abran con la cocción es mejor rechazarlos, porque esto indica que es probable
    que hayan muerto antes»**.
11. Consumer, «Músculos de mejillón a la marinera»: https://www.consumer.es/alimentacion/musculos-de-mejillon-a-la-marinera.html
    — otra versión (con puerro y tomate, sin harina ni pimentón); solo para contrastar los 2 minutos finales.

## Cómo quedan los datos
- **Cantidad**: 2 kg para 4 (El Español, ¡Hola!, OkDiario; DAP pone 1 kg).
- **Harina, no pan rallado**: 2 cucharadas (El Español, ¡Hola!, OkDiario; Qué.es 3). Ninguna fuente abierta usa pan rallado.
  «Espesa» y «que no sepa a crudo» (El Español; OkDiario «remueve para que la salsa espese»).
- **Pimentón**: 1 cucharada (El Español, ¡Hola!, OkDiario, Qué.es, DAP). **Vino**: 200 ml (El Español, DAP); ¡Hola! 160 ml;
  OkDiario y Qué.es, un vaso. **Caldo colado**: un vaso / 200 ml (El Español, OkDiario, Qué.es; ¡Hola! 130 ml; colar: DAP ×2, ¡Hola!, OkDiario, Qué.es).
- **Cebolla y ajo**: 2 cebollas (El Español, ¡Hola!), 2 ajos (El Español). **Tomate**: 2 cucharadas de salsa de tomate (El Español;
  DAP tomate natural + tomate frito).
- **Salsa 5 min**: El Español, OkDiario, ¡Hola! (5–6). **2 min con los mejillones**: El Español («un par»), OkDiario y Qué.es (1–2),
  Consumer (2).
- **Limpieza**: barbas (DAP gallegas con tijeras; OkDiario y Qué.es con cuchillo), conchas con estropajo de alambre (DAP, Qué.es) o
  rascadas (El Español); los rotos, fuera (DAP, El Español, Consumer).
- **El que no se abre, fuera, porque probablemente estaba muerto**: Consumer («es probable que hayan muerto antes») y DAP
  («está muerto»); desecharlos: también Qué.es y Consumer (vapor). En el vídeo digo «probablemente», como Consumer.
- **Cómo no pasarlos**: sacarlos según se abren (DAP marinera, Consumer vapor); si siguen al fuego, secos y gomosos (Consumer).

## Qué no pude confirmar (y cómo quedó)
- **Tiempo exacto de apertura según la cantidad**: ninguna fuente da una tabla por kilos y no coinciden (OkDiario «un minuto» desde
  que hierve; El Español «un par de minutos»; Qué.es 5 min; DAP 5–7 min). Por eso el vídeo **no da minutos** de vapor: dice
  «sácalos según se abran»; el pie dice «suele bastar con unos minutos».
- **«De temporada»**: no encontré en las fuentes abiertas los meses de temporada del mejillón gallego; no va ni en el vídeo ni en el pie.
  «De Galicia» solo en el pie (DAP usa gallegos; OkDiario cita la denominación de origen).
- **Aceite**: 3 cucharadas (El Español), «un par» (DAP): en el pie, 2–3.
- **Laurel en el agua**: ¡Hola!, OkDiario y Qué.es lo usan; El Español y DAP gallegas no. Fuera.
- **Golpecito a los abiertos antes de cocinar**: DAP gallegas y Consumer; solo en el pie, no en el vídeo.
- Hogarmanía: la URL probada no devolvió la receta (página casi vacía); RTVE no salió en la búsqueda. No los cito.

## Archivos
`receta.json`, `custom.css` (tema `MM`), `custom.js`, `master.py` (copia del día 19), `voz/` (10 tomas + json; la 01 recortada),
`pie.txt` (1.346 caracteres, 5 hashtags, sin fechas), `miniatura.png` (fotograma 0 sin texto), `control/` (fotogramas 0, 1, 2 y cada
5 s, `arranque_0_1_2s.jpg`, miniatura a 150 y 300 px, hoja a 300 px, bordes). `plantilla/`, `PROCESO.md` y las demás carpetas no se han tocado.

## Pendiente
- Nada del encargo. Detalles menores: en la olla los mejillones asoman un poco por encima del borde (se entiende como «llena»), y
  las cucharadas de tomate del paso 5 son manchas planas.
