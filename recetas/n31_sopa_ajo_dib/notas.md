# Sopa de ajo · n31, versión en DIBUJO

variación: 3 · «ASÍ NO, ASÍ SÍ» · petición: SEGUIR · arranque_zoom: SÍ

- **De dónde sale el guion**: de `recetas/n31_sopa_ajo/` (la versión en 3D, que no se ha tocado). Copiados sin cambios: guion, rótulos, cifras, orden, `publicacion.md`,
  `comentario.txt`, `titulo_youtube.txt`, música y `voz/` entera. En `receta.json` solo cambia el `slug`.
- **Toda la imagen es nueva**: canvas 2D pintado en `custom.js`. Ni Blender, ni trazador, ni fotogramas de la versión en 3D. De ella se aprovechan la composición del plato y el orden del arranque.
- Para rehacerlo: `sh montar.sh` (une `src/*.js`), `python3 datos.py`, `node render.cjs 4` (en 4 tramos), `sh final.sh` (montaje, máster, medidas y control) y `node control.cjs` (imágenes sin rótulos).

## Resultado
- `n31_sopa_ajo_dib.mp4`: **49,4 s** (igual que en 3D), 1080×1920, 30 fps, H.264 + AAC. **124 palabras**, 9 escenas; voz desde 0,0 s.
- Audio: **−14,1 LUFS**, **pico real −1,9 dBTP**, con `remezclar_voz.py . -6 200`, como allí. `medir_voz.py`: `{"margen_db": 15.6, "graves_db": -10.0, "cumple": true}`
- `control_cifras.py`: **cumple**. El aviso de la escena 3 es «Para 4 personas» en pantalla y «Para cuatro» en la voz: lo mismo. En los dibujos: relojes de 20 y 4 min, 4 huevos y 2 cucharaditas de pimentón. El litro y medio y los 100 g no se miden en pantalla.
- ElevenLabs: **0 caracteres** (`--voz-seca`: 0; `voz/` es idéntica a la original).
- **No he podido escuchar el audio**: solo hay medidas.

## El plato
- **A · la cazuela entera en tres cuartos, con la cuchara rompiendo la yema** (`control/plato_a.png`). **B · la cucharada en primer plano, con la cazuela detrás desenfocada** (`control/plato_b.png`).
- **Ganó la A** para el fotograma 0: enseña a la vez pan, huevo, caldo, ajo y barro, y a 150 px se lee «sopa con pan y huevo en cazuela». En la B, el plato no se entiende en pequeño. Es el segundo plano del gancho, y la misma cucharada sale en el cierre.
- Rehecho antes de animar: el ajo parecía almendra y luego pepita (ahora lámina con un lado recto, borde tostado y sin surcos); el pan mojado salía rosado; el vidriado chorreaba demasiado; la boca de la cazuela era estrecha y se veía más barro que sopa; la cucharada se confundía con el fondo.

Lista de comprobación:
- Volumen y sombras, tres cuartos: luz de arriba a la izquierda; sombra de la pared sobre el caldo, sombra propia del barro y de contacto en la mesa. ✔
- Brillos: yema, borde y vidriado del barro, ojos de aceite, metal de la cuchara. ✔
- Textura: corteza con grano, miga con alvéolos desiguales, clara con pliegues, barro con marcas del torno. ✔
- Interior a la vista: yema rota que corre desde el fotograma 0; miga cortada. ✔
- Caliente: vapor en el plato y gota de yema que cae. ✔
- Contraste: barro, naranja de pimentón, blanco y amarillo sobre azul añil. ✔
- Ancho: la cazuela mide ≈ 81 % de 1080; con las asas, ≈ 99 %, sin cortarse en el fotograma 0. ✔
- Que no parezca sopa de tomate: caldo naranja tostado con ojos de aceite y motas de pimentón. ✔
- El pan ya no parece queso: corteza gruesa, miga clara y la parte de abajo teñida de caldo. ✔
- A 150 px las láminas se ven como toques dorados sobre el pan y la clara; mejor que en 3D, aunque por sí solas no se leen como ajo: lo dice el título.
- ¿Me lo comería? Sí. El mismo plato en el arranque, en la escena 8 y en el cierre.

## Arranque
- **Fotograma 0** (`arranque.png`; sin rótulos, `miniatura.png`): la cazuela llena, la cuchara junto a la yema abierta, que ya corre, y vapor. Acercamiento de cámara desde el primer fotograma; **primer corte a 1,5 s**, a la cucharada.
- Diferencia media de luminancia: 13,8 (0→1 s), 38,0 (1→2 s), 40,8 (0→2 s). La comparación, a pantalla partida, entra a 4,5 s con aspa y tic visibles desde el primer instante.

## Escenas
| # | s | Pantalla | Voz |
|---|---|---|---|
| 1 | 0.0 | Recetas de Navidad · Sopa de ajo *que no amarga* · la sopa castellana | Sopa de ajo castellana, de las que reconfortan. Y que no amarga. |
| 2 | 4.5 | El ajo: *así no, así sí* · Así no, demasiado tostado (aspa) · Así sí, dorado (tic) | Así no: el ajo demasiado tostado amarga toda la sopa. Así sí: dorado, y a fuego suave. |
| 3 | 11.9 | Para 4 personas · 8 dientes de ajo *en láminas* · 4 cucharadas de aceite de oliva | Para cuatro: ocho dientes de ajo en láminas y cuatro cucharadas de aceite de oliva. |
| 4 | 17.7 | El pan · Pan *del día anterior* · 100 g | Añade cien gramos de pan del día anterior, y que se empape bien de ese aceite. |
| 5 | 22.1 | Ojo aquí · El pimentón, *fuera del fuego* · 2 cucharaditas de pimentón dulce | Aparta la cazuela del fuego, porque el pimentón se quema enseguida: dos cucharaditas. |
| 6 | 27.7 | Rápido, el caldo · 20 minutos *a fuego suave* · 1 litro y medio de caldo caliente | Remueve, y rápido, un litro y medio de caldo caliente. Veinte minutos a fuego suave. |
| 7 | 33.8 | Al final · 4 huevos, *hasta que cuajen* · unos 4 minutos | Casca cuatro huevos en la sopa: unos cuatro minutos, hasta que cuaje la clara. |
| 8 | 40.2 | Reconforta · Para la madrugada *o la mañana después* | La sopa de la madrugada, y de la mañana después de las fiestas. |
| 9 | 44.2 | Síguenos · La de mañana: pastel de patata gratinado | Síguenos: la de mañana, el pastel de patata gratinado. |

## Lo más flojo del dibujo
- La yema que corre es algo gruesa y redondeada: se lee como yema, pero parece más espesa que una de verdad.
- El pimentón cae en motas grandes, no en polvo fino.
- Las cáscaras de huevo son esquemáticas y se abren solas, sin manos.
- El borde donde el pan toca el caldo se ve algo recortado en las piezas de delante.

## Bordes y textos
- `control/bordes_cada_0.5s.jpg`. Las asas salen del encuadre con el acercamiento, a propósito; también entran y salen por los lados la jarra y las cucharas.
- Nada pasa por encima de títulos ni píldoras. El subtítulo solo tapa el borde de la tabla de madera, nunca la comida. En el primer plano del gancho se quita la píldora «la sopa castellana», como en la versión en 3D.

## Fuentes (comprobadas para la versión en 3D; copiadas de sus notas, no se han vuelto a abrir)
1. Asociación de Peñas Alarcos, en Turismo de Ciudad Real, «Sopa de ajo manchega» (PDF, 4 personas): 1,5 l de caldo o agua caliente, 4 huevos, pan
   del día anterior; ajos «dorados, vigilando que no se quemen para que no amarguen»; «retira brevemente la cazuela del fuego para añadir el
   pimentón (siempre fuera del fuego para que no se queme y amargue)» y enseguida el caldo; 15–20 min; huevos tapados 3–4 min «hasta que las claras
   estén cuajadas pero las yemas tiernas». https://turismo.ciudadreal.es/wp-content/uploads/2026/02/Receta_Sopa_Ajo.pdf
2. The Objective, sopa castellana (4 raciones): 10 ajos, **100 g de pan duro, 1,5 l de caldo, 2 cucharaditas de pimentón dulce, 4 huevos,
   4 cucharadas de aceite**; pan antes que pimentón; «retira la cazuela del fuego y espolvorea el pimentón»; caldo caliente; **20 minutos** a fuego suave.
   https://theobjective.com/gastronomia/2026-01-08/receta-sopa-castellana-abuela-menos-cinco-euros/
3. ESdiario, sopa castellana (4 huevos): 7 ajos, **2 cucharaditas de pimentón**, 1 l de caldo; huevos escalfados a fuego mínimo, «en unos **4 minutos**».
   https://www.esdiario.com/chismografo/tendencias/230929/133648/receta-sopa-castellana.html
4. El Cronista, sopa castellana: **8 dientes de ajo en láminas**, 4 huevos, 15 min de cocción y huevos 5 min con la cazuela tapada.
   https://www.cronista.com/espana/viajes-recetas/sopa-castellana-la-receta-mas-sencilla-para-preparar-este-clasico-de-los-dias-de-invierno
5. Consumer, sopa de ajo castellana: **100 g de pan**, 4 ajos, 2 huevos, jamón y chorizo; **20 minutos**. https://www.consumer.es/?p=143777
6. ¡Hola!: si los ajos se queman, «esto amargaría la sopa»; el pimentón, «si es necesario, añádelo fuera del fuego»; pan del día anterior.
   https://www.hola.com/cocina/recetas/20260113877466/sopa-ajo-tradicional-receta-samantha-vallejo-nagera/
7. OKdiario: 7 ajos, 1,5 l de caldo, 4 huevos; los ajos quemados «amargan»; «dejar que se cuaje la clara». https://okdiario.com/recetas/sopa-ajo-2533124
8. Directo al Paladar (2 personas): 4 ajos (8 para cuatro), jamón y chorizo. https://www.directoalpaladar.com/recetario/sopa-de-ajo

El porqué del ajo: 1, 6 y 7. El del pimentón fuera del fuego: 1, 2 y 6. La yema tierna del dibujo: 1.

## Lo que no está contrastado, y cómo quedó
- **Las cantidades salen de cruzar fuentes**: ninguna trae exactamente 8 ajos + 100 g + 1,5 l. La base es la 2; los 8 ajos, de la 4 y la 8.
- «Se quema enseguida» (el pimentón): las fuentes dicen que se quema y amarga, y que se aparte y se eche el caldo rápido; «enseguida» es nuestro resumen.
- «La sopa de la madrugada y de la mañana después de las fiestas» viene del encargo; es costumbre, no un dato, y no lleva ninguna promesa.
- La fuente 6 reproduce la receta de una cocinera conocida: de ahí solo se usan los consejos generales; ni sus cantidades ni su nombre. Una receta de
  otro cocinero famoso (8 ajos, 150 g de pan) apareció en la búsqueda y no se usa.
- Jamón: no sale en el vídeo; el pie lo da como opción (2 no lo lleva; 1 lo da como opcional; 3, 4, 5 y 8 lo usan o lo citan).
- Perejil: opcional; lo lleva otra receta de OKdiario (https://okdiario.com/recetas/sopa-castellana-28151).
- Recetas de Rechupete no se encontró en la URL probada.

