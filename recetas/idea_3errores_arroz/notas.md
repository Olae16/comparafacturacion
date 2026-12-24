# Idea I2 · «3 errores con el arroz blanco» (prueba)

Reel de PRUEBA para gente que no sigue la cuenta: lo que se prueba es la idea de vídeo «3 errores y cómo se evita cada uno»,
no una receta. Sin distintivo «Recetas de Navidad», sin pedir que sigan, guarden o compartan, sin fechas, sin lista de
ingredientes. Los tres errores van numerados en pantalla (distintivo rojo «Error 1/2/3») y en la voz («Error uno/dos/tres»);
después de cada uno, su arreglo con un distintivo verde «Mejor». Sin nombres de chefs ni restaurantes.
Estructura copiada de `n26_ensaladilla_rusa/` y del reel hermano `idea_truco/` (gancho → bloques → cierre con el plato).

## Resultado
- `idea_3errores_arroz.mp4`: **33,8 s**, 1080×1920, 30 fps, H.264 + AAC 192k.
- **78 palabras** de voz, **8 escenas**. Voz desde 0,0 s.
- Audio: **−14,1 LUFS** integrados, **pico real −1,9 dBTP** (máster del día 19 dentro de `remezclar_voz.py`).
- `medir_voz.py`: `idea_3errores_arroz.mp4 {"margen_db": 20.6, "graves_db": -11.2, "cumple": true}` → **cumple**.
  Con la mezcla de `build.py` daba margen 19,3 y graves −7,5 → no cumplía. Remezclado con `remezclar_voz.py` (copia del
  de `n25_croquetas_berasategui/`, la misma que usó `idea_truco/`): `python3 remezclar_voz.py . -6 200 build/remezcla_voz.mp4`
  (música −6 dB, paso alto 200 Hz). Mismo vídeo, misma voz. `master.py` (copia del día 19) queda en la carpeta; su trabajo
  lo hace el máster integrado en la remezcla.
- `control_cifras.py`:
  ```
  1. pantalla: 3 | voz: 3
  2. pantalla: 1 | voz: —
  4. pantalla: 2 | voz: 2
  6. pantalla: 3 | voz: 3
  7. pantalla: 5 min | voz: 5 min
  aviso · números en los dibujos (custom.js), míralos: 5 min
  → cumple
  ```
  En la escena 2 la voz dice «Error uno» y la herramienta no cuenta «uno» suelto (lo toma por artículo); en pantalla, «Error 1»:
  coinciden. La única cifra con unidad es **5 min**: «Reposo de 5 min» en el título, «5 min» en el reloj dibujado (mirado a ojo),
  «cinco minutos» en la voz y «5 minutos» en el pie. **El agua no se mide en ningún sitio** (ni proporción ni cantidad), ni en el
  vídeo ni en el pie: las fuentes no coinciden en la medida.
- Música: `plantilla/music.py` (marimba, 108 bpm, transpose +2, cascabeles 0,1, pad 0,5, volumen 0,22 ≤ 0,25); sin contrabajo
  ni bombo. Efectos sintetizados (`sfx.py`): whoosh, hervor, pop, tintineo de tapa, siseo de vapor, ding.

## Voz (ElevenLabs)
- Laura López (`yiWEefwu5z3DQCM79clN`), `eleven_multilingual_v2`, `stability` 0.45, `style` 0.3, `speed` 1.1 (la de los cortos).
- `build.py --voz-seca` antes de gastar: 8 tomas, 432 caracteres. Generadas: **432 caracteres**.
- Una toma rehecha: la 5 decía «Mejor: tapa puesta hasta que se consuma el agua» y al repasar las fuentes «hasta que se consuma
  el agua» solo lo decía una; la cambié por «Mejor: tapa puesta hasta el final, sin destapar» (`--voz-seca`: 48 caracteres).
- **Total gastado: 480 caracteres** (límite del encargo: 700). Ningún otro servicio de pago.

## Escenas
| # | Tiempo | Pantalla | Voz | Dibujo |
|---|---|---|---|---|
| 1 | 0,0–3,2 | **3** errores con *el arroz blanco* · píldora «y cómo evitarlos» | ¿El arroz blanco te sale pegado? Son tres errores. | 0–0,9 s el cuenco azul de arroz suelto acercándose, vapor, la cuchara sube y caen granos, ✓; corte a 0,9 s: arroz pegado en un plato (bloque gris y húmedo, cuchara clavada que tiembla) con ✕; corte a 1,7 s: primerísimo plano de la cucharada suelta, humeante, con granos cayendo |
| 2 | 3,2–8,3 | Error **1** · Removerlo *mientras cuece* | Error uno: removerlo mientras cuece. Suelta almidón y se apelmaza. | olla abierta en el fuego, la cuchara da vueltas, sale espuma blanca de almidón; ✕ |
| 3 | 8,3–11,9 | Mejor · Fuego al mínimo *y sin cuchara* | Mejor: fuego al mínimo y ni lo toques. | olla tapada, la llama baja de fuerte a mínima; cuchara tachada y ✓ |
| 4 | 11,9–16,8 | Error **2** · Levantar la tapa *para mirar* | Error dos: levantar la tapa para mirar. Se escapa el vapor que lo cuece. | la tapa se levanta y sale una nube de vapor; ✕ |
| 5 | 16,8–21,0 | Mejor · Tapa puesta *hasta el final* | Mejor: tapa puesta hasta el final, sin destapar. | olla tapada al mínimo; ventana en corte en el lateral: el agua baja y el arroz se hincha dentro; ✓ |
| 6 | 21,0–24,3 | Error **3** · Servirlo *recién apagado* | Error tres: servirlo nada más apagar el fuego. | la llama se apaga, se destapa y corte al plato: arroz apelmazado y húmedo; ✕ |
| 7 | 24,3–30,1 | Mejor · Reposo de **5 min**, *tapado* | Mejor: cinco minutos de reposo, tapado. Termina de hacerse y el grano se suelta. | olla tapada sin fuego y reloj «5 min» que se llena; ✓ |
| 8 | 30,1–33,8 | Suelto, *grano a grano* | Y te sale suelto, grano a grano. | el mismo cuenco del arranque, acercándose, vapor, granos que caen de la cuchara, brillo que pasa y destellos |

## Arranque
- **arranque_zoom: SÍ.** Acercamiento al cuenco de 1,00 a 1,07 en 0–0,9 s, y otro de 1,00 a 1,06 en el primerísimo plano de la
  cucharada (1,7–3,2 s). Además, desde el fotograma 0: vapor, la cuchara subiendo, granos cayendo y la ✓ latiendo.
- Primer corte a **0,9 s** (al arroz pegado, justo cuando la voz dice «pegado») y segundo a **1,7 s**; cambio de escena a 3,2 s.
- **Fotograma 0** (`arranque.png`; sin texto en `miniatura.png`): cuenco de loza azul cobalto con cenefa de puntos amarillos y borde
  crema, en tres cuartos, sobre una servilleta de cuadros rojos y blancos y una mesa marrón oscuro; dentro, una cúpula alta de
  arroz blanco suelto (granos uno a uno, con brillo), dos ramitas de perejil, una cuchara de madera sacando una cucharada,
  vapor y ✓ verde. Título «3 errores con el arroz blanco» y píldora amarilla «y cómo evitarlos».
- Fotogramas 0, 1 y 2: diferencia media de luminancia 34,0 (0→1), 11,9 (1→2), 29,9 (0→2): distintos a la vista
  (0 = cuenco, 1 = arroz pegado en un plato con ✕, 2 = primerísimo plano de la cucharada; ver `control/tira_0-5s.jpg`).
- Bordes: 68 fotogramas (uno cada 0,5 s), máximo de luminancia en los 40 px exteriores = **32/255** (`control/bordes.txt`,
  `control/bordes_cada_0.5s.jpg`). En los primeros renders la servilleta y el plato del arroz pegado tocaban los laterales, y la
  cuchara cruzaba el título en el gancho, en «Removerlo» y en «Servirlo»: lo corregí (servilleta más estrecha, plato más pequeño,
  cucharas más cortas y el mango del primer plano se funde antes de llegar al título) y volví a renderizar.

## El plato (lo primero)
Dos propuestas antes de animar (`control/plato_a.png`, `control/plato_b.png` y a 150 px `*_150.png`):
- **A (ganó):** cuenco hondo de loza azul cobalto en tres cuartos, cúpula alta de arroz suelto, perejil, cuchara de madera con una
  cucharada, vapor; servilleta de cuadros debajo.
- **B:** plato llano blanco con filete rojo y el arroz moldeado en flan (cúpula), perejil arriba y la cuchara al lado.
- **Por qué ganó A:** el azul cobalto y la servilleta roja hacen saltar el blanco del arroz sobre el fondo oscuro (en B, blanco
  sobre blanco, el arroz se pierde contra el plato); la cúpula llena el ≈ 81 % del ancho frente al ≈ 45 % del flan; la cucharada
  enseña el «interior» (granos sueltos uno a uno) y a 150 px se lee «un cuenco de arroz blanco» al primer vistazo. B parecía un
  postre o un flan de coco a 150 px.
- **Rehecho antes de animar:** en la primera versión los granos se veían sueltos pero con huecos marrones entre ellos (parecía un
  montón de semillas) y el frente del flan quedaba vacío. Añadí un cuerpo macizo sombreado debajo de los granos, subí a ≈ 3.600
  granos con brillo húmedo en los que miran a la luz, granos en la pared delantera, aclaré el tono (de gris a blanco crema) y
  suavicé el vapor (más ancho y difuminado). Agrandé el cuenco y añadí la servilleta para dar color y apoyo.

Lista de comprobación (plato A):
- Volumen y sombras: sí: cúpula con luz arriba a la izquierda y sombra abajo; cada grano con su sombrita; sombra del cuenco en la
  servilleta; vista en tres cuartos, nunca cenital.
- Brillos donde toca: sí: brillo húmedo en los granos que miran a la luz (arroz brillante), reflejo largo en la loza.
- Textura que se lea: sí: granos largos uno a uno, en todas direcciones; perejil con hojas.
- Interior a la vista: sí: la cucharada levantada (y en el gancho, primerísimo plano de la cucharada).
- Vapor o goteo si es caliente: sí: volutas de vapor que suben en el arranque, en el primer plano y en el cierre; granos que caen.
- Contraste de color: sí: blanco del arroz frente al azul cobalto, cuadros rojos, perejil verde, cuchara de madera; fondo marrón oscuro.
- Ocupa ≈ 80–85 % del ancho: sí (cuenco de 880 px de 1080 ≈ 81 %). Se reconoce y apetece a tamaño completo y a 150 px (`arranque_150.png`).
- «¿Me lo comería?»: sí, como guarnición de arroz blanco suelto y humeante. Comparado con los arranques de `extra20_pure_robuchon/`,
  `n25_croquetas_berasategui/` y `libre_gambones_horno/`: mismo acabado (volumen, brillo, guarnición de color, plato grande y centrado).
  El arroz blanco es un plato pálido por naturaleza: el color lo ponen el cuenco, la servilleta y el perejil.
- Mismo plato, con la misma calidad, en el arranque y en el cierre: sí (misma función `plato(…, 'a')`, en el cierre acercándose).
- Dibujo propio: todo en `custom.js` de esta carpeta; no reutiliza el plato de ninguna otra.

## Fuentes (abiertas con `curl -sSL -A "Mozilla/5.0"` y leídas)
1. Directo al Paladar, «Para hacer el arroz blanco perfecto necesitas una tapa para la cazuela»:
   https://www.directoalpaladar.com/cultura-gastronomica/david-rivera-chef-para-hacer-arroz-blanco-perfecto-necesitas-tapa-para-cazuela
   — «Si haces el arroz blanco destapado, generalmente estás cometiendo un error»; «Cada vez que se levanta la tapa, se escapa
   vapor y baja la temperatura interna»; «No hay que remover; solo esperar». **Atribuido a un chef (en el título): no se nombra,
   solo uso los datos generales.**
2. Directo al Paladar, «Las 7 mejores maneras de arruinar un buen arroz»:
   https://www.directoalpaladar.com/demoslavueltaaldia/las-7-mejores-maneras-de-arruinar-un-buen-arroz-y-hacer-arroz-sin-arroz-como-paco-roncero
   — «Confiésalo… lo has removido… el resultado no puede ser otro que un gran engrudo porque al remover se desprende el almidón».
   **Contenido patrocinado y atribuido a un chef (en el título): no se nombra; solo el dato general.**
3. Directo al Paladar, «El truco de 10 segundos… para lograr siempre arroz cocido perfecto»:
   https://www.directoalpaladar.com/ingredientes-y-alimentos/truco-10-segundos-que-utilizan-restaurantes-para-lograr-siempre-arroz-cocido-perfecto-suelto-suave
   — al retirar del fuego, tapado (con un paño bajo la tapa) «Espera 10 minutos… antes de destapar».
4. Qué!, «Arroz blanco: los errores al cocer que arruinan el plato»: https://www.que.es/2021/06/08/errores-cocer-arroz-blanco/
   — «Removerlo durante el periodo de cocción… evita removerlo… esta práctica libera almidón y hará que el resultado sea un arroz
   excesivamente pegostoso»; solo se remueve en el risotto o el arroz cremoso; «apagar y dejar en reposo completamente tapado».
5. Qué!, «He encontrado los mejores trucos de arroz esponjoso»: https://www.que.es/2026/06/22/arroz-esponjoso-trucos-granos-sueltos/
   — «baja la temperatura al mínimo, tapa la olla y no la destapes ni una sola vez durante la cocción. Cada vez que levantas la
   tapa, el vapor se escapa»; «no metas cuchara para remover: remover libera más almidón y rompe los granos»; «apaga el fuego y
   deja reposar tapado otros cinco minutos».
6. Qué!, «El truco del arroz blanco: echa el arroz en agua fría…»: https://www.que.es/2026/09/04/truco-arroz-blanco-agua-fria/
   — «bajamos la potencia al mínimo y lo dejamos cocer diez minutos más sin levantar la tapa. Nada de mirar, nada de remover»;
   «apagamos el fuego y dejamos reposar el arroz otros cinco minutos, todavía tapado. Ese reposo final es el que termina de
   separar los granos»; «el vapor termina de cocinar el grano por dentro». **Nombra a tres cocineros de televisión en el título: no
   se nombran; solo los datos generales.**
7. El Español (Cocinillas), «Trucos infalibles para cocinar el arroz perfecto»:
   https://www.elespanol.com/cocinillas/cocinar/20230825/trucos-infalibles-cocinar-arroz-perfecto-chuparse-dedos/788921310_0.html
   — «bajar el fuego al mínimo»; «dejar reposar el arroz 5 minutos desde que se retira del fuego… el reposo sirve para que el arroz
   termine de “soltarse”».
8. Esdiario, «No hagas esto al cocer arroz: puede quedar pegajoso»:
   https://www.esdiario.com/chismografo/recetas/260501/186237/cocer-arroz-no-hagas.html
   — «Uno de los más comunes es remover el arroz como si fuera pasta… libera más almidón y aumenta la posibilidad de que los granos
   se rompan o se peguen»; «También influye levantar la tapa una y otra vez»; «dejarlo reposar unos minutos antes de servir»; en un
   risotto o un arroz con leche el almidón ayuda.
9. Consumer, «Cómo lograr que el arroz siempre quede en su punto»: https://www.consumer.es/alimentacion/el-arroz-siempre-en-su-punto.html
   — reposo de 5 minutos tapado (con trapo; habla sobre todo de la paella). Y una página antigua de Consumer desaconseja lavar el
   arroz (ver abajo).

## Cómo quedan los datos
- **Error 1 · removerlo mientras cuece → suelta almidón y se apelmaza**: DAP «7 maneras» (2), Qué! 2021 (4), Qué! trucos (5), Esdiario (8).
- **Arreglo 1 · fuego al mínimo y ni lo toques**: Qué! trucos (5) y Qué! agua fría (6) («al mínimo… nada de remover»), El Español (7)
  («al mínimo»); «no hay que remover» también en DAP tapa (1).
- **Error 2 · levantar la tapa para mirar → se escapa el vapor que lo cuece**: DAP tapa (1) («se escapa vapor»), Qué! trucos (5)
  («el vapor se escapa»), Qué! agua fría (6) («nada de mirar»; «el vapor termina de cocinar el grano»), Esdiario (8).
- **Arreglo 2 · tapa puesta hasta el final, sin destapar**: Qué! trucos (5) («no la destapes ni una sola vez durante la
  cocción»), Qué! agua fría (6) («sin levantar la tapa»), DAP tapa (1).
- **Error 3 · servirlo nada más apagar el fuego / arreglo 3 · cinco minutos de reposo, tapado**: Qué! trucos (5), Qué! agua fría (6)
  y El Español (7) dan 5 minutos; Consumer (9), 5 minutos tapado. **Termina de hacerse y el grano se suelta**: Qué! agua fría (6)
  («termina de separar los granos», «el vapor termina de cocinar el grano») y El Español (7) («termine de soltarse»).
- **Pie · remover solo en los arroces cremosos (risotto, arroz con leche)**: Qué! 2021 (4) y Esdiario (8).

## Qué no pude confirmar (y cómo quedó)
- **No lavar el arroz** era el tercer candidato natural, pero las fuentes no coinciden: DAP («la ciencia de la cocina confirma
  cuándo hay que lavar el arroz»), Qué! y Esdiario lo recomiendan para un grano suelto; una página antigua de Consumer
  (https://www.consumer.es/alimentacion/el-arroz-2.html) lo desaconseja (pérdida de vitaminas hidrosolubles) y Qué! 2021 dice que
  no siempre hace falta. → Cambiado por «levantar la tapa», que todas sostienen. Fuera del vídeo y del pie.
- **Medida del agua**: varía según la fuente y la variedad (420 ml por 250 g, 1 a 1,75, 2 a 1…) → fuera, ni en proporción ni en cantidad.
- **Cuánto reposo**: 5 minutos (Qué! ×2, El Español, Consumer) frente a 10 (DAP paño) o 10–30 (Qué! 2021). Uso 5, el que dan cuatro.
- **«Hasta que se consuma el agua»**: solo Qué! trucos → quitado de la voz (toma 5 rehecha) y del pie.
- **Tiempo de cocción** (10, 12–15, 15–18 o 20 min según la fuente) → fuera.
- **Soltarlo con un tenedor**: Esdiario, DAP paño y otro artículo sobre un cocinero → no lo digo; en el dibujo no sale tenedor.

## Archivos
`idea_3errores_arroz.mp4`, `receta.json`, `custom.css` (tema `AR`), `custom.js` (todos los dibujos propios), `master.py` (copia del
día 19), `remezclar_voz.py` (copia de `n25_croquetas_berasategui/`), `miniatura.png` (fotograma 0 sin texto), `arranque.png`,
`arranque_150.png`, `publicacion.md`, `pie.txt`, `comentario.txt`, `titulo_youtube.txt`, `voz/` y `control/` (plato_a/b y a 150 px,
fotogramas 0, 1, 2, 5, 10, 15, 20, 25, 30 y 33 s, bordes cada 0,5 s y tira 0–5 s).
