# Sopa de ajo · n31, reel del feed (formato corto)

variación: 3 · «ASÍ NO, ASÍ SÍ» · petición: SEGUIR · arranque_zoom: SÍ

La petición sale una vez en voz y una en pantalla, en el cierre: «Síguenos: la de mañana, el pastel de patata gratinado». En el pie no hay
petición ni «mañana» en ese sentido (solo «la mañana después de las fiestas»). Sin nombres de chefs, sin fechas, sin promesas de salud.

## Las imágenes son 3D propio (como en n30_uvas y n31_suquet)
Modeladas y calculadas en local con Blender/Cycles (gratis, sin servicios de pago ni IA de imagen). **El acabado no es el dibujo plano de los
modelos (n30_canapes, extra20, n26)**: es lo primero que conviene mirar. Nuevos: cazuelita vidriada, caldo de pimentón, hogaza con alvéolos,
láminas de ajo, huevo que se rompe y se derrama, fogón, comparación. De n30/n31_suquet solo salen utilidades (`3d/lib.py`, `3d/base.py`:
cámara, luces, superficie líquida, cuchara, jarra y cuchara de palo).

## Resultado
- `n31_sopa_ajo.mp4`: **49,4 s**, 1080×1920, 30 fps, H.264 + AAC. **124 palabras**, 9 escenas; voz desde 0,0 s.
- Audio: **−14,1 LUFS** integrados, **pico real −1,9 dBTP**. Música `plantilla/music.py` (piano eléctrico, 98 bpm, −2 semitonos), volumen 0,20, sin
  contrabajo ni bombo.
- `build.py` solo no cumplía (margen 13,7 / graves −7,0); con `remezclar_voz.py . -6 200` (copia de n31_suquet) queda:
  `n31_sopa_ajo.mp4 {"margen_db": 15.6, "graves_db": -10.0, "cumple": true}`
- `control_cifras.py`:
  ```
    3. pantalla: 4 persona, 8, 4 cucharada | voz: 4, 8, 4 cucharada
    4. pantalla: 100 g | voz: 100 g
    5. pantalla: 2 cucharadita | voz: 2 cucharadita
    6. pantalla: 20 min, 1 l, 0.5 | voz: 1 l, 0.5, 20 min
    7. pantalla: 4, 4 min | voz: 4, 4 min
    aviso · escena 3: sin unidad, pantalla 8 y voz 8, 4
    → cumple
  ```
  El aviso es «Para 4 personas» en pantalla y «Para cuatro» en la voz: lo mismo. A ojo, en los dibujos: relojes «20 min» y «4 min», 4 huevos,
  2 cucharaditas de pimentón y el ajo cayendo en 8 puñados de láminas. El litro y medio y los 100 g no se miden en pantalla.
- ElevenLabs: Laura López, **675 caracteres** (máximo 1.000), con `--voz-seca` antes; ninguna toma repetida. **No la he podido escuchar**: solo hay medidas.

## El plato
- **A · cazuelita en tres cuartos alto** (`control/plato_a.png`): se ve toda la boca; la cuchara entra en la yema, que se derrama.
- **B · cazuelita más baja con la cucharada en alto** (`control/plato_b.png`): pan, clara, yema y ajo en la cuchara.
- **Ganó la A**: a 150 px se distinguen a la vez huevo, pan y caldo; en la B la cuchara tapa el huevo y la pared de barro ocupa media imagen.
  La cucharada de la B, corregida, es el segundo plano del gancho y el cierre.
- Rehecho antes de animar: el pan parecía galleta (ahora medias rebanadas con corteza, alvéolos y el caldo subiendo por la miga); la clara
  parecía arroz; la yema, salmón; el caldo, sopa de tomate (ahora rojo ladrillo, con ojos de aceite); el ajo, pipas de calabaza; el ajo
  tostado, chocolate.

Lista de comprobación:
- Volumen y sombras, tres cuartos: luz real, sombra de la cazuela en la mesa. ✔
- Brillos: yema, caldo, ojos de aceite, vidriado del barro, cuchara. ✔
- Textura: alvéolos de la miga, corteza, borde ondulado de la clara. ✔
- Interior a la vista: la yema abierta desde el fotograma 0. ✔
- Caliente: vapor y gotas que caen de la cuchara. ✔
- Contraste: barro, rojo ladrillo, blanco y amarillo sobre azul añil. ✔
- Ancho: la boca mide ≈ 84 % de 1080; con las asas, ≈ 97 %, sin tocar los bordes en el fotograma 0. ✔
- A 150 px (`arranque_150.png`): se lee «sopa con pan y huevo en cazuela de barro»; las láminas de ajo ya casi no se distinguen. Es el punto débil.
- ¿Me lo comería?: sí. El mismo plato en el arranque, en la escena 8 y en el cierre.

## Arranque
- **Fotograma 0** (`arranque.png`; `miniatura.png`, sin textos): la cazuelita llena, la cuchara dentro de la yema ya abierta, pan, láminas de ajo y vapor.
- Acercamiento de cámara y yema que se derrama desde el primer fotograma. **Primer corte a 1,5 s**, a la cucharada de pan, clara y yema.
- Diferencia media de luminancia: 13,7 (0→1), 64,7 (1→2), 68,6 (0→2).
- La comparación, a pantalla partida, entra a 4,5 s: aspa roja y tic verde visibles desde el primer instante, con rótulo.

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

## Fuentes (abiertas y leídas)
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

## Bordes y textos
- `control/bordes_cada_0.5s.jpg`. En los primeros planos y en los acercamientos (gancho y principio del cierre) las asas, la cazuela o la cuchara salen
  del encuadre a propósito; en la escena 5, también el fogón. En el resto nada toca los lados salvo lo que entra o sale (jarra, cucharas).
- Nada pasa por detrás de títulos ni píldoras: por encima de y ≈ 660 se pinta el fondo limpio, así que lo que cae asoma por un fundido bajo la píldora.
- El subtítulo solo roza la base de barro o la tabla, nunca la comida. En el primer plano del gancho se quita la píldora «la sopa castellana» para no taparla.

## Archivos
Los del encargo, más `3d/` (escenas de Blender; `3d/clips/` son las secuencias sin rótulos) y `remezclar_voz.py`. `master.py` va en la carpeta, pero el
máster lo hace `remezclar_voz.py`. Para rehacer: `3d/render_todo.sh`, `3d/montar.py` y `plantilla/build.py`; para no repetir el 3D, extrae
`3d/clips/<escena>.mp4` a `build/clips/<escena>/%04d.jpg`.
