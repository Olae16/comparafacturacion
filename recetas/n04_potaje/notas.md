# Potaje de garbanzos con bacalao y espinacas · n04, reel del feed (dibujo)

variación: 4 · pregunta de gancho · petición: GUARDAR (una vez, en el cierre, en voz y pantalla) · arranque_zoom: SÍ

Todo pintado en canvas 2D (`src/*.js`, que `montar.sh` une en `custom.js`). Sin 3D ni imágenes externas. Pinceles, jarra, llama, burbujas, sartén, cuchara de palo y tabla vienen de `n02_lentejas_dib`; la comida, el cuenco, la olla, la cuchara, el hervidor, el mortero y la lupa son nuevos.
Para rehacerlo: `python3 receta.py`, `sh montar.sh`, `python3 datos.py`, `node render.cjs 4`, `sh hacer_audio.sh` y `python3 control/hacer_control.py`.

## Resultado
- `n04_potaje.mp4`: **85,4 s**, 1080×1920, 30 fps, H.264 + AAC. **223 palabras**, 14 escenas; voz desde 0,0 s.
- Audio: **−14,1 LUFS** integrados, **pico real −1,9 dBTP**. Música `plantilla/music.py` (marimba, 100 bpm), volumen 0,20. Mezcla con `remezclar_voz.py . -5 200` (el máster del día 19 va dentro).
- `medir_voz.py`: `n04_potaje.mp4 {"margen_db": 22.7, "graves_db": -11.0, "cumple": true}`
- **ElevenLabs: 1.221 caracteres** (límite 1.700). `--voz-seca` antes de generar; después, 0. Laura López, stability 0.45, style 0.3, speed 1.1.
- `control_cifras.py`: **cumple**.
  ```
  == n04_potaje
    2. pantalla: — | voz: 0.5
    3. pantalla: 8 h, 12 h, 4 persona, 300 g | voz: 4, 300 g, 8 h, 12 h
    4. pantalla: 1 | voz: —
    5. pantalla: 90 min, 120 min | voz: 90 min, 120 min
    6. pantalla: — | voz: 0.5
    8. pantalla: 1 cucharada, 1, 2 | voz: 2, 1 cucharada
    9. pantalla: 1, 1 | voz: —
    10. pantalla: 250 g | voz: 250 g
    11. pantalla: 5 min, 300 g | voz: 300 g, 5 min
    13. pantalla: 2 | voz: 2
    aviso · escena 8: sin unidad, pantalla 1, 2 y voz 2
    → cumple
  ```
  El 0.5 es «a media cocción»; los 1 sueltos son «una hoja», «una cebolla», «una rebanada» y «un ajo» de la voz. A ojo, en los dibujos: relojes «90–120 min» y «5 min»; 1 rebanada, 1 ajo; 4 mitades = 2 huevos. Los gramos no se pesan en pantalla.

## El plato
- **A · cuenco hondo de loza con ribete turquesa** (`control/plato_a.png`): taco de bacalao abierto por un lado y cuchara que entra por delante, desde abajo a la derecha, con garbanzos, espinaca y una lasca.
- **B · olla esmaltada turquesa** (`control/plato_b.png`): cinco tacos, espinacas y huevo, sin cuchara.
- **Ganó la A**: los garbanzos se ven enteros, uno a uno, y el bacalao es grande y está abierto. En la B el metal ocupa media imagen y los tacos se quedan pequeños a 150 px. La B se aprovecha como olla de los pasos.
- No repite composición: ni cazuela de barro, ni cuchara desde arriba a la derecha (así están `n31_suquet` y `n02_lentejas`), y el fondo es granate.
- Rehecho antes de animar: el primer taco parecía un armadillo (tres lascas iguales en paralelo) y ahora es un bloque firme con la piel plateada y dos lascas grandes y muy distintas, una de pie y otra tumbada; las espinacas pinchaban como ortigas; el pico del garbanzo era de bellota; la salsa del taco parecía kétchup y ahora es pimentón espolvoreado; la cebolla parecía alubias.

Lista de comprobación:
- Volumen y sombras, tres cuartos: luz única desde arriba a la izquierda. ✔
- Brillos: cada garbanzo, espinaca, ojos de grasa, loza y acero. ✔
- Textura: surco y pico del garbanzo, nervios de la hoja, fibra del bacalao, grano de la yema, motas de la loza. ✔
- Interior a la vista: taco abierto y cucharada desde el fotograma 0. ✔
- Caliente: vapor, hilo de caldo y gotas. ✔
- Contraste: naranja, verde y blanco en loza crema sobre granate. ✔
- Ancho: la boca del cuenco mide ≈ 86 % en el fotograma 0. ✔
- A 150 px se leen garbanzos, hojas verdes y pescado blanco en un cuenco. ✔
- ¿Me lo comería?: sí. El mismo plato en el arranque y en el cierre. ✔

## Arranque
- **Fotograma 0** (`arranque.png`; `miniatura.png`, sin textos): el cuenco lleno, el taco abierto y la cuchara subiendo cargada; vapor.
- Acercamiento desde el primer fotograma. **Primer corte a 1,3 s**, a la cucharada; segundo a 3,35 s, al taco que se abre.
- Diferencia media de luminancia: 24,0 (0→1), 44,2 (1→2), 48,2 (0→2), sobre 255.

## La pregunta y quién sostiene la respuesta
**«¿Por qué se te quedan duros los garbanzos?» → por echar agua fría a media cocción.**
- El Español (5): con agua fría «se “encallan” y ya no habrá forma de ablandarlos»; si falta agua, hirviendo.
- El Español (6): «la cocción se interrumpe, el garbanzo se contrae y ya no volverá a ablandarse».
- Consumer (7): se parte de agua hirviendo y, si hace falta más, «se ha de añadir hirviendo para no cortar la cocción».
- Moncloa.com (8): lo mismo; «el interior se encalla».
- Es consejo de cocina repetido, no un ensayo. Hay otras causas (agua dura, garbanzo viejo, poco remojo): por eso el pie dice «puede ser por».

## Garbanzos: coherentes con `idea_legumbres`
Secos, remojo de 8 a 12 h y 90–120 min en olla normal: **las mismas cifras de la tabla**. La olla rápida no sale. En estas recetas: 2 h (1, 3 y 4), 60–90 min (2), 90–120 min (6).

## Fuentes (abiertas y leídas)
1. Directo al Paladar, 4 personas: remojo de 8 h, 2 h a fuego lento; una cebolla, 1 cucharada de pimentón dulce, laurel, espinacas; majado de ajo y rebanada de pan fritos para que «la salsa quede bien espesa»; huevos cocidos. https://www.directoalpaladar.com/recetas-de-legumbres-y-verduras/garbanzos-con-bacalao-y-espinacas-receta-tradicional
2. ¡Hola!: 500 g de garbanzos y 500 g de bacalao, 1 cebolla, 1 laurel, 1 cucharada de pimentón dulce, 2 huevos cocidos; desalar 24 h con cambio cada 8 h; bacalao al final; sal al final. https://www.hola.com/cocina/recetas/2013022163445/potaje-garbanzos-vigilia/
3. Consumer, 4 raciones: 250 g de garbanzos, 200 g de espinacas, 2 ajos; garbanzos cuando el agua está a punto de hervir; unas 2 h; bacalao y espinacas al final. https://www.consumer.es/alimentacion/potaje-de-vigilia-con-bacalao.html
4. Consumer, potaje de vigilia: agua templada; 2 h; espinacas y bacalao desalado, 2–3 min al final; huevo cocido opcional. https://www.consumer.es/?p=63265
5. El Español, cocer garbanzos: https://www.elespanol.com/cocinillas/20230325/cocer-garbanzos-no-queden-duros-despellejen/1003003749597_30.html
6. El Español, agua templada: remojo de 8–12 h, 90–120 min, sal al final. https://www.elespanol.com/cocinillas/cocinar/20260401/expertos-coinciden-clave-garbanzos-no-queden-duros-despellejen-echarlos-agua-templada/1003744192741_30.html
7. Consumer, los garbanzos en la cocina: https://www.consumer.es/?p=17204
8. Moncloa.com: https://www.moncloa.com/2026/05/28/garbanzos-cocido-madrileno-3380229/
9. El Español, potaje: **300 g de garbanzos, 300 g de bacalao desalado, 250 g de espinacas**; pimentón con el fuego apagado; mover por las asas; bacalao **5 min a fuego bajo**; majado de pan y ajo fritos; huevo cocido. https://elespanol.com/cocinillas/recetas/20250312/receta-tipica-cuaresma-abuela-cocinaba-siempre-facil-mucha-proteina-deliciosa/1003719677996_30.html
10. Universidad Pablo de Olavide: 250 g de bacalao, **250 g de espinacas**, 2 ajos, **1 cucharada de pimentón dulce**, laurel, huevos duros; desalar en la nevera. https://www.upo.es/recetasparaunacuarentena/2022/04/29/potaje-de-vigilia/

## Lo que no está contrastado del todo, y cómo quedó
- **Agua al empezar: las fuentes no coinciden.** La 1 y la 2 parten de agua fría; la 3, la 4, la 5, la 6, la 7 y la 8, de templada a hirviendo. Se dice «ya caliente» y no se presenta como error empezar en frío.
- **300 g de garbanzos y 300 g de bacalao**: cifras de la 9, que no dice raciones; la 2 usa la misma proporción (500 y 500) y la 3 da 250 g de garbanzos para 4. El «para 4» es nuestro.
- **5 min del bacalao**: la 9; la 4 da 2–3, la 3 unos 10 y la 2, 15. Con tacos muy gruesos puede hacer falta algo más.
- **Pimentón**: 1 cucharada (1, 2 y 10); la 9, 1 cucharadita.
- «Se abre en lascas» y «llega entero» son la consecuencia de no removerlo; la 9 solo dice que se mueva por las asas.
- La 2 lleva patata; aquí no.
- Recetas de Rechupete (la URL probada llevó a otra receta), El Corte Inglés (acceso denegado) y esMADRID (sin texto útil) no se han usado.
- Hay versiones atribuidas a chefs conocidos (OKdiario, El Español): ni se usan ni se nombran.

## Escenas
| # | s | Pantalla | Voz |
|---|---|---|---|
| 1 | 0.0 | Recetas de Navidad · ¿Por qué se te quedan *duros los garbanzos?* · potaje con bacalao y espinacas | ¿Por qué se te quedan duros los garbanzos? En este potaje salen tiernos, y la clave está en el agua. |
| 2 | 5.7 | El error · Un chorro de agua *del grifo* | El error: falta caldo a media cocción, y echas un chorro de agua del grifo. |
| 3 | 10.6 | Los garbanzos · 8–12 h *en remojo* · 4 personas · 300 g secos | Vamos con el potaje. Para cuatro: trescientos gramos de garbanzos secos, en remojo de ocho a doce horas. |
| 4 | 17.3 | A la cazuela · Con el agua *ya caliente* · 1 hoja de laurel | Escúrrelos, y a la cazuela, con una hoja de laurel. El agua, ya caliente. |
| 5 | 23.5 | En olla normal · 90–120 min *a fuego suave* | Cuando hierva, baja el fuego. En olla normal, de noventa a ciento veinte minutos, hasta que estén tiernos. |
| 6 | 30.6 | Falta caldo. *¿Y ahora, qué?* | ¿Y si a media cocción falta caldo? |
| 7 | 33.0 | La clave · Agua, sí, *pero hirviendo* | El agua fría corta la cocción, y el garbanzo ya no se ablanda: por eso queda duro. Échala siempre hirviendo. |
| 8 | 40.2 | Mientras, el sofrito · El pimentón, *fuera del fuego* · 1 cebolla · 2 ajos · 1 cucharada de pimentón | Mientras, el sofrito: una cebolla y dos ajos. Aparta la sartén del fuego, y una cucharada de pimentón dulce. |
| 9 | 47.9 | Para espesar · Un majado *de pan y ajo* · 1 rebanada · 1 ajo | Para espesar, un majado: una rebanada de pan frito y un ajo frito, al mortero. |
| 10 | 53.9 | Todo junto · Y las espinacas, *a puñados* · 250 g de espinacas | Todo a la cazuela: el sofrito, el majado, y doscientos cincuenta gramos de espinacas. |
| 11 | 60.2 | Al final · El bacalao, *5 min* · 300 g ya desalado | El bacalao, ya desalado, va al final: trescientos gramos, en tacos grandes. Cinco minutos a fuego bajo. |
| 12 | 67.1 | Sin cuchara · Mueve la cazuela *por las asas* | No lo remuevas: mueve la cazuela por las asas. Así llega entero, y se abre en lascas. |
| 13 | 72.8 | Antes de servir · Sal, y huevo *cocido* · 2 huevos cocidos | Prueba de sal, y por encima, dos huevos cocidos. |
| 14 | 76.7 | Potaje, y los *garbanzos, tiernos* · Guárdalo para un día de cuchara | Potaje de garbanzos con bacalao y espinacas: tiernos, y con caldo para mojar pan. Guárdalo para un día de cuchara. |

## Bordes y lo más flojo
- `control/bordes_cada_0.5s.jpg` y `control/bordes.txt`: revisado cada 0,5 s; nada animado pisa un rótulo y el subtítulo no tapa la comida del plato.
- En los primeros planos el cuenco y la cuchara salen del encuadre a propósito; en el fotograma 0, solo el mango. También salen el mango de la sartén y la jarra al entrar.
- Los garbanzos y las hojas están ampliados para que se lean.
- La lupa del garbanzo duro es un esquema: el centro blanco y agrietado exagera el efecto.
- No he podido escuchar el audio: solo hay medidas.
