# Croquetas de Martín Berasategui con el jamón que sobra · reel LARGO del feed (encargo 25)

variación: 4 · pregunta de gancho · petición: COMPARTIR

Una sola variación (la pregunta de gancho «¿Por qué se te abren las croquetas?», en el rótulo y en la voz de 0,0 a 1,6 s; el
vídeo la responde con el paso clave y una escena de respuesta) y una sola petición (COMPARTIR, con voz y en pantalla, una vez,
al cierre: «Mándaselo a quien hace las croquetas en tu casa»). Sin «guarda», sin «sígueme», sin preguntas de comentario en el vídeo.
Sin fechas: distintivo pequeño «Recetas de Navidad» sin número; sin «Día N», sin «mañana», sin la línea de la serie.
Ningún otro chef. No se mencionan estrellas Michelin.

## Resultado
- `n25_croquetas_berasategui.mp4`: **91,71 s**, 1080×1920, 30 fps, H.264 + AAC 192k. **13 escenas, 239 palabras** (≈ 2,6 por segundo).
- Audio: **−14,1 LUFS**, **pico real −1,7 dBTP**.
- `python3 recetas/herramientas/medir_voz.py n25_croquetas_berasategui.mp4` → `{"margen_db": 18.2, "graves_db": -8.9, "cumple": true}` (**cumple**).
- Cómo se llegó (ver «Audio» abajo): build + `master.py` (copia del día 19) daba −14,1 LUFS / −1,8 dBTP pero `medir_voz` → margen 15,0,
  graves **−6,3 → no cumple**. `herramientas/remezclar.py . -6 200` → margen 19,7, graves −5,4 → **no cumple**.
- Voz desde **0,0 s**. Primer corte a **0,9 s** (plano general → primer plano del interior), segundo a 1,8 s (el tenedor levanta la
  mitad), tercero a 3,0 s (plano general alejándose). Fotogramas 0/1/2: diferencia media de luminancia 31,2 (0→1), 23,5 (1→2),
  25,8 (0→2) (`control/arranque_0_1_2s.jpg`, `control/tira_0-5s.jpg`).
- El error típico empieza a **4,19 s** (escena 2). El segundo gancho «Y ahora, lo que lo cambia todo» empieza a **54,6 s**, justo
  antes del paso clave (boleadas otra vez a la nevera). El cierre vuelve al plato del principio (mismo dibujo, mitades que se separan).
- Bordes: 184 fotogramas (uno cada 0,5 s), máximo de luminancia en los 40 px exteriores = **32/255** (el propio fondo), ningún
  píxel claro (`control/bordes.txt`, `control/bordes_cada_0.5s.jpg`).

## Fotograma 0 y norma de diseño
`miniatura.png` (fotograma 0 sin texto): plato de cerámica azul petróleo en tres cuartos, lleno de croquetas doradas (siete
enteras en montón, con costra de pan rallado en relieve, brillos de aceite y sombra) y, delante y grandes, **una croqueta
partida en dos** con el **interior a la vista**: bechamel cremosa y brillante con taquitos de jamón (rojo y su grasa) y huevo
picado, anillo de costra irregular, bechamel que asoma por el corte, una gota que cae y un hilo entre las dos mitades; vapor
que sube. **En movimiento desde el fotograma 0** (las mitades se separan, la gota cae, el vapor sube, la cámara se acerca).
El plato ocupa casi todo el ancho y ≈ 40 % del alto. A 150 px (`control/miniatura_150px.png`) se lee «plato de croquetas,
una abierta y cremosa». Dibujos propios en `custom.js` (no se reutiliza ningún dibujo de plato de otras carpetas).
Cifras en Inter 800 (títulos, chips, temporizadores, medidor de leche, ingredientes y respuesta). Nada animado pasa por encima
de un texto: cada ilustración se recorta en su ventana, por debajo de títulos/chips y por encima de los subtítulos.

## Escenas (13) y voz
| # | s | Pantalla | Voz |
|---|---|---|---|
| 1 | 0,0 | ¿Por qué se te *abren* las croquetas? · «las de Martín Berasategui» | ¿Por qué se te abren las croquetas? Por un paso que casi todos se saltan. |
| 2 | 4,2 | El error típico · Freírlas recién boleadas · «masa templada = se abre» (la croqueta se agrieta en la sartén y la bechamel se escapa) | El error típico: freírlas recién boleadas. Con la masa templada, la bechamel se escapa. |
| 3 | 10,8 | Según Martín Berasategui · Con el jamón que sobra (ingredientes) | Las de Martín Berasategui, con el jamón que sobra: trescientos gramos, dos huevos cocidos, tres litros largos de leche y doscientos veinticinco de harina. |
| 4 | 21,1 | Paso 1 · La leche, sin hervir · «fuego muy lento» «3 L → 2 L» (olla y medidor que baja) | La leche, a fuego muy lento y sin hervir, hasta que queden dos litros. |
| 5 | 25,3 | Paso 2 · Sofrito y harina tamizada · «75 g de cada» «4–5 min» | Setenta y cinco gramos de mantequilla, de aceite y de cebolleta, juntos. Luego la harina, tamizada: cuatro o cinco minutos, que no sepa a crudo. |
| 6 | 35,6 | Paso 3 · Roux frío, leche caliente · «a cazos, con varillas» | Que se enfríe fuera del fuego, y la leche caliente a cazos, con varillas: sin grumos. |
| 7 | 41,8 | Paso 4 · Túrmix, 12 min y el jamón · «sal, con cuidado» | Túrmix a la cebolleta, doce minutos más, y el jamón y los huevos, picados. Sal, con cuidado. |
| 8 | 48,5 | Paso 5 · Film pegado y a la nevera · «unas horas o toda la noche» | Extiéndela, con film pegado para que no haga costra, y a la nevera, unas horas o toda la noche. |
| 9 | 54,6 | Lo que lo cambia todo · Boleadas, otra vez a la nevera · «2–3 h como mínimo» | Y ahora, lo que lo cambia todo. Bolea con las manos untadas de aceite, y otra vez a la nevera: dos o tres horas como mínimo, antes de rebozar. |
| 10 | 63,9 | Paso 6 · Rebozado finísimo · «harina en las manos» «huevo escurrido» | Harina en las manos, dos palmadas y vuelve a bolear: capa finísima. Luego, huevo bien escurrido y pan rallado. |
| 11 | 72,1 | Paso 7 · Aceite bien caliente · «la miga, de chivato» «pocas a la vez» | Aceite de oliva abundante y bien caliente: si una miga de pan burbujea, ya está. Y pocas a la vez. |
| 12 | 79,7 | La respuesta · Por eso se abrían · ❌ masa templada → ✅ 2–3 h de nevera · ❌ aceite frío → ✅ miga que burbujea · ❌ muchas de golpe → ✅ pocas a la vez | Por eso se abrían: masa templada, aceite frío o demasiadas de golpe. |
| 13 | 84,9 | Crujientes fuera, cremosas dentro · «📲 Mándaselo a quien hace las croquetas en tu casa» (plato del principio) | Crujientes por fuera, cremosas por dentro. Mándaselo a quien hace las croquetas en tu casa. |

Tema CSS `CQ` («fritura de casa»): fondo tostado muy oscuro, cursivas en dorado costra, distintivos en rojo jamón, Fraunces
800/500 y cifras en Inter 800. Música de `plantilla/music.py` (no la bossa de los largos): `pluck`, 100 bpm, `transpose` +2,
cascabeles 0,15, pad 0,55, **volumen 0,22**. Efectos de `sfx.py` (crujido, chisporroteo, vertido, pops, hielo, ding).

## Voz (ElevenLabs)
- Laura López (`yiWEefwu5z3DQCM79clN`), `eleven_multilingual_v2`, `stability` 0.45, `style` 0.3, `speed` 1.1: la de los cortos
  recientes (extra 23, gambones, huevos rellenos, mejillones).
- `build.py --voz-seca` antes de gastar: 13 tomas, **1.309 caracteres**. Generadas en una pasada: **1.309 caracteres** (límite 1.900).
  Ninguna regeneración. Coste aproximado: 1.309 créditos del plan de ElevenLabs (≈ 0,30–0,40 € al precio por carácter de
  Starter/Creator). Ningún otro servicio de pago (ni Higgsfield ni Canva).

## Audio (control nuevo)
- La voz sola (`build/vo.wav`) ya da graves −5,9 dB en `medir_voz.py`: la fundamental de Laura (~200 Hz) cae dentro de la banda
  50–250 Hz. Por eso bajar la música (lo único que hace `remezclar.py`) no podía bajar de −8 (con −6 dB de música dio −5,4).
- Solución sin voz nueva: `remezclar_voz.py` (en esta carpeta; copia de `herramientas/remezclar.py` con un solo cambio: la voz pasa
  por un paso alto suave a 120 Hz y un estante −8 dB por debajo de 280 Hz). Ejecutado: `python3 remezclar_voz.py . -6 200 build/remezcla_voz.mp4`
  (música −6 dB y paso alto a 200 Hz). Salida: `final: -14.1 LUFS, pico real -1.7 dBTP`; `medir_voz.py` → margen 18,2 dB,
  graves −8,9 dB, **cumple**. Esa salida es el `n25_croquetas_berasategui.mp4` entregado (el máster anterior quedó en `build/`, que no se sube).
- `herramientas/` y `plantilla/` no se han tocado.

## Fuentes (abiertas con `curl -sSL -A "Mozilla/5.0"` y leídas)
1. **Directo al Paladar**, «Los trucos de Martín Berasategui para hacer unas croquetas infalibles» (Liliana Fuchs; trucos que dio en
   Robin Food): https://www.directoalpaladar.com/ingredientes-y-alimentos/trucos-martin-berasategui-para-hacer-unas-croquetas-infalibles
   — **la receta que se sigue**: 75 g de mantequilla, 75 g de AOVE y 75 g de cebolleta picada, todo junto; algo más de 3 L de leche
   entera reducida a fuego muy lento sin hervir hasta unos 2 L, en olla enjuagada con agua fría para que no se agarre; 225 g de harina
   tamizada, poco a poco, 4–5 min a fuego medio (evita el sabor a harina cruda); enfriar el roux fuera del fuego y añadir la leche
   caliente a cazos con varillas (sin grumos); túrmix para la cebolleta; 12 min espesando; 2 huevos cocidos y 300 g de jamón ibérico
   picados, sal con cuidado; fuente con papel de horno engrasado, film bien adherido para que no haga costra, nevera unas horas o
   toda la noche; bolear con las manos aceitadas, sin harina; **2–3 h de nevera como mínimo antes de rebozar**; harina en las manos,
   dos palmadas y volver a bolear; huevo bien escurrido y pan rallado; recipiente alto, aceite de oliva abundante y bien caliente,
   miga de pan de chivato, pocas a la vez; congelar ya rebozadas y pasar unas horas a la nevera antes de freír; hueso de jamón en la
   leche si no hay ibérico.
2. **¡Hola!**, «Croquetas de jamón: receta sencilla y casera como la haría tu abuela»:
   https://www.hola.com/cocina/recetas/20191217156471/croquetas-de-jamon-iberico/
   — segunda receta de croquetas de jamón para contrastar pasos: harina tostada para que pierda el sabor a crudo; leche caliente
   para que no se formen grumos; sal con cuidado; film tocando la superficie para que no se forme costra; nevera 4 h o de un día
   para otro; harina, huevo y pan rallado «para que queden bien selladas y no se abran»; aceite bien caliente y tandas pequeñas
   «para que no baje mucho la temperatura».
3. **Directo al Paladar**, «Los siete fallos más habituales al cocinar croquetas»:
   https://www.directoalpaladar.com/cultura-gastronomica/los-siete-fallos-mas-habituales-al-cocinar-croquetas
   — «Cuando una croqueta se abre al freír es porque el aceite no estaba a una temperatura adecuada»; abundante aceite y no más
   de seis por tanda; leche poco a poco; con jamón no pasarse de sal.
4. **El Español (Cocinillas)**, «Los chefs coinciden: para que las croquetas no se abran al freírlas…»:
   https://www.elespanol.com/cocinillas/cocinar/20260522/chefs-coinciden-croquetas-no-abran-freirlas-clave-usar-rebozado-aceite-suficiente/1003744256489_0.amp.html
   — la masa debe enfriarse del todo en la nevera, con film tocando la superficie, varias horas o de un día para otro, y solo
   cuando está fría y con consistencia se sigue; bechamel demasiado blanda o boleado con aire o rebozado irregular → la bechamel
   se escapa por los puntos débiles; aceite suficiente.
5. **Directo al Paladar**, «El secreto de Karlos Arguiñano para que las croquetas no se abran al freírlas» (solo como apoyo del dato
   del aceite; no se le nombra en el vídeo):
   https://www.directoalpaladar.com/ingredientes-y-alimentos/secreto-karlos-arguinano-croquetas-no-se-abran-al-freirlas
   — aceite abundante que las cubra y temperatura constante, sin sobrecargar.

## Cómo quedan los datos
- Cantidades y pasos de la masa: Berasategui (fuente 1); el orden y los porqués generales (harina que no sepa a crudo, leche
  caliente sin grumos, film contra la costra, nevera, harina-huevo-pan) coinciden con ¡Hola! (2) y DAP (3).
- «Por qué se abren»: masa templada/sin enfriar (El Español 4; Berasategui la enfría dos veces; ¡Hola! pide nevera), aceite poco
  caliente (DAP 3, ¡Hola! 2, Arguiñano en DAP 5) y demasiadas a la vez (DAP 3 «no más de seis», ¡Hola! «tandas pequeñas», Berasategui).
  Cada causa de la escena de respuesta está en al menos dos fuentes.

## Qué no pude confirmar (y cómo quedó)
- **Reducir la leche de 3 a 2 L**, el **roux frío con leche caliente**, el **túrmix**, los **12 min exactos** y el **enharinado en
  las manos con dos palmadas**: solo en la receta de Berasategui (fuente 1). Van en el vídeo porque son su receta y se dicen como
  suyos («Las de Martín Berasategui…», «según la receta de Martín Berasategui» en el pie). ¡Hola! usa leche caliente sobre roux
  caliente y 20 min de cocción; no contradice el resultado.
- **Cuántas croquetas salen**: la fuente no lo dice; no se da cifra.
- **«Masa templada» como causa**: la dicen El Español y la práctica de Berasategui (doble nevera); DAP (3) atribuye la apertura
  sobre todo al aceite. Por eso la respuesta da las tres causas y no solo una.
- **Temperatura del aceite en grados**: las fuentes no coinciden (175–180 °C en DAP; otras más); el vídeo usa solo la miga de pan.
- Hogarmanía, Consumer y RTVE: no abiertos (con cuatro fuentes publicadas bastó para contrastar).

## Archivos
`receta.json`, `custom.css` (tema `CQ`), `custom.js` (todos los dibujos propios), `master.py` (copia del día 19), `remezclar_voz.py`
(remezcla local), `voz/` (13 tomas + json), `publicacion.md` (pie de 1.904 caracteres, 5 hashtags, sin fechas), `comentario.txt`
(59 caracteres), `titulo_youtube.txt` (76 caracteres), `miniatura.png`, `control/` (fotogramas 0, 1, 2 y cada 5 s, arranque,
tira 0–5 s, miniatura a 150 y 300 px, bordes cada 0,5 s).

## Tiempo y coste
- ≈ 25 min de trabajo (02:08–02:33 de Madrid); render ≈ 5 min. ElevenLabs: 1.309 caracteres (≈ 0,30–0,40 €). Nada más de pago.

## Pendiente / puntos flojos
- La escena de ingredientes es una tarjeta (10 s) con filas que aparecen: es el tramo con menos movimiento.
- La bechamel que asoma por el corte, en el primer plano, se lee algo «en bloque»; se entiende como bechamel saliendo.
