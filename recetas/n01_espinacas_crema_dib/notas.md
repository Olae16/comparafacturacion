# Espinacas a la crema gratinadas · n01, versión en DIBUJO

variación: ninguna (CLÁSICO, con la escena «Así no» que ya tenía el guion) · petición: ninguna · arranque_zoom: NO

- **De dónde sale el guion**: de `recetas/n01_espinacas_crema/` (la versión en 3D, que no se ha tocado). Copiados sin cambios: guion, rótulos, píldoras, cifras, orden, `publicacion.md`, `comentario.txt`, `titulo_youtube.txt`, música y `voz/` entera.
  En `receta.json` solo cambia el `slug`.
- **Toda la imagen es nueva**: canvas 2D pintado en `custom.js`. Ni Blender, ni trazador, ni fotogramas de la versión en 3D; de ella se aprovechan la composición y el orden del arranque.
  Reutilizado de `n01_pastel_patata_dib`: los útiles de dibujo (degradados, vapor, chorro, jarrita) y la cuchara de madera. El plato, la cazuela y los demás cacharros son nuevos.
- Para rehacerlo: `sh montar.sh`, `python3 datos.py`, `node render.cjs 4`, `plantilla/build.py ../n01_espinacas_crema_dib --no-render` y `python3 remezclar_voz.py . -4 200 build/rem.mp4 -7`.

## Resultado
- `n01_espinacas_crema_dib.mp4`: **49,3 s** (igual que en 3D), 1080×1920, 30 fps, 9 escenas, **125 palabras**.
- Audio: **−14,1 LUFS**, **pico real −1,9 dBTP**. `medir_voz.py`: `{"margen_db": 21.5, "graves_db": -8.2, "cumple": true}`
- ElevenLabs: **0 caracteres** (`--voz-seca`: 0; `voz/` es idéntica a la original).
- El audio no se ha escuchado, solo medido.

control_cifras → **cumple**:
```
  3. pantalla: 1 kg, 5 min | voz: 1 kg, 5 min
  5. pantalla: 50 g | voz: 50 g, 50 g
  6. pantalla: 500 ml | voz: 500 ml
  7. pantalla: 50 g | voz: 50 g
  8. pantalla: 5 min | voz: 5 min
  aviso · números en los dibujos (custom.js), míralos: 50 g, 500 ml
```
Los dibujos no llevan números: los del aviso son los de los subtítulos.

## El plato
- **A · la cazuela de barro con la cucharada que sale del hueco** (`control/plato_a.png`). **B · la ración servida, con la costra encima** (`control/plato_b.png`).
- **Ganó la A** para el fotograma 0: enseña a la vez costra, canto, hojas, crema e hilos, y a 150 px se leen cazuela, gratinado y verde. La B es el segundo plano del gancho.
- Rehecho antes de animar: la crema parecía guijarros (ahora es una salsa continua, con relieve, que napa las hojas), las hojas parecían agujas (más anchas, con nervio y vena) y la ración tenía el centro vacío y la costra como una tostada (montón relleno hasta delante y costra que se amolda y gotea).

Lista de comprobación:
- Volumen y sombras, tres cuartos: luz de arriba a la izquierda, sombra propia en el barro, sombra de contacto en suelo y plato. ✔
- Brillos: labio y panza de la cazuela, grasa de la costra, hojas húmedas, crema, cuchara. ✔
- Textura: burbujas claras y tostadas, zonas de tueste, venas de las hojas, vueltas de torno en el barro. ✔
- Interior a la vista: hueco con el canto de la costra, y cucharada. ✔
- Caliente: vapor, hilos y gotas de queso. ✔
- Contraste: verde, dorado y barro sobre azul petróleo. ✔
- Ancho: con las asas ≈ 90 % de 1080 (la cazuela sola, 74 %); el mango sale por la derecha a propósito. ✔
- 150 px: se reconoce. ✔ · ¿Me lo comería? Sí. El mismo dibujo en el arranque y en el cierre. ✔

## Arranque (arranque_zoom: NO)
- Cámara quieta en cada plano. 0–0,95 s la cucharada sube con hilos de queso; corte a la ración que se posa, tiembla y gotea queso; corte a 1,95 s a la cazuela de cerca: la cuchara parte la costra; corte a 3,3 s: la cuchara sale cargada.
- Diferencia media de luminancia: 31,9 (0→1 s), 30,9 (1→2 s), 25,7 (0→2 s).
- Bordes (`control/bordes.txt`, cada 0,5 s): por los lados solo salen los mangos y, en el plano de cerca, la cazuela, a propósito.

## Lo más flojo del dibujo
- La ración servida: mejor que en 3D, pero las hojas del plato son algo iguales entre sí y tiran a frescas.
- Al mezclar en la cazuela (escena 7), las hojas pasan a estar napadas por fundido: la cuchara no las arrastra de verdad.
- El plato del «así no» es más plano que los demás.
- La cuchara de servir y el cazo son más lisos que la comida.
- Al partirse la costra, los trozos se hunden un poco a la vez, como piezas.

## Escenas
| # | Pantalla | Voz |
|---|---|---|
| 1 | Recetas de Navidad · Espinacas a la crema *gratinadas* · cremosas, no aguadas | Espinacas a la crema gratinadas: costra dorada por fuera y mucha crema por dentro. |
| 2 | Así no · Sin escurrir, *queda aguada* | El fallo de siempre es no escurrirlas: sueltan agua y la crema queda aguada. |
| 3 | Las espinacas · 1 kilo *de espinacas frescas* · salteadas 5 minutos | Un kilo de espinacas frescas, a la sartén. Parece muchísimo, pero en cinco minutos se queda en nada. |
| 4 | El truco · Escúrrelas *muy bien* | Ahora, al colador: aprieta con la cuchara hasta que casi no salga agua. |
| 5 | La bechamel · Mantequilla *y harina* · 50 g de cada | Para la bechamel, cincuenta gramos de mantequilla y cincuenta gramos de harina, a fuego suave. |
| 6 | La bechamel · 500 ml de leche, *poco a poco* | Añade quinientos mililitros de leche, poco a poco, y remueve hasta que espese. |
| 7 | A la cazuela · Espinacas, crema *y queso* · 50 g de queso rallado | Mezcla las espinacas con la crema y cubre con cincuenta gramos de queso rallado. |
| 8 | Al horno · Hasta que *se dore* · grill · 5 minutos | Y al grill, cinco minutos, hasta que la costra se dore. |
| 9 | Costra por fuera, *crema por dentro* | Rompe la costra y ahí están: verdes, cremosas y con el queso fundido. |

## Versión elegida
Con **bechamel** (mantequilla, harina y leche), no con nata: es la de las tres recetas de Directo al Paladar, las dos de OKDiario, Consumer,
ESdiario y Recetas de Rechupete. Solo El Español le añade nata. Espinacas **frescas**, pesadas en crudo.

## Fuentes (abiertas y leídas)
1. Directo al Paladar, con bechamel: https://www.directoalpaladar.com/recetas-de-legumbres-y-verduras/espinacas-bechamel-receta-infalible-para-hacer-amable-verduras
   — 500 g de espinacas frescas para 4, 40 g de mantequilla, 40 g de harina, 600 ml de leche caliente; ajo; saltear 5 minutos y escurrir; gratinar.
2. Directo al Paladar, a la crema: https://www.directoalpaladar.com/recetas-de-legumbres-y-verduras/espinacas-a-crema-receta-tradicional-que-perfecta-para-arrancar-tus-comidas-diario-fin-semana
   — 200 g congeladas para 2, 25 + 25 g y 300 de leche, 50 g de queso; escurrir para retirar el agua que sueltan; mezclar con la bechamel; gratinar 3-4 minutos.
3. OKDiario: https://okdiario.com/recetas/espinacas-bechamel-2-2470015 — 1 kg de espinacas, ½ l de leche, 40 g de harina, 50 g de queso rallado.
4. OKDiario: https://okdiario.com/recetas/espinacas-bechamel-2440755 — ½ l de leche, 50 g de mantequilla y 50 g de harina.
5. Recetas de Rechupete: https://www.recetasderechupete.com/espinacas-a-la-crema/11447/ — 400 g frescas, 50 g de harina, 400 ml de leche, 50 g de
   queso; rehogadas mejor que cocidas, porque cocidas quedan «más acuosas»; 5 minutos de grill.
6. El Español: https://elespanol.com/cocinillas/recetas/verduras/20210920/espinacas-crema-huevo-receta-infancia/1002448805096_30.html — 1 kg de espinacas
   frescas para 4 huevos; saltear hasta que no les quede agua, por tandas; «merman mucho»; un par de minutos de grill.
7. ESdiario: https://www.esdiario.com/gastronomia/571366570/Espinacas-con-bechamel-una-receta-extremadamente-rica-en-antioxidantes.html — para 4,
   50 g de harina y ½ litro de leche muy caliente; colador fino «para eliminar el agua».
8. Moncloa.com: https://www.moncloa.com/2026/06/01/espinacas-con-bechamel-thermomix-3381109/ — «si no las aprietas bien, la salsa quedará aguada».
9. Directo al Paladar, gratinadas: https://www.directoalpaladar.com/recetas-de-legumbres-y-verduras/espinacas-gratinadas-horno-receta-deliciosa-facilisima-para-triunfar-entrantes
   — 3-4 minutos de gratinado; bechamel con medio litro de leche.

De dónde sale cada cifra: 1 kilo (3 y 6) · 5 minutos de salteado (1; la 3 dice 4) · 50 g de mantequilla (4) y 50 g de harina (4, 5 y 7) ·
500 ml de leche (3, 4, 7 y 9) · 50 g de queso (2, 3 y 5) · 5 minutos de grill (5; las demás, 2-4).
El porqué (escurrir para que no quede aguada): dicho tal cual en la 8; la 2, la 5 y la 7 piden quitar el agua, y Prensa Mercosur dice lo mismo
según el buscador, pero su página no respondió y no se ha podido leer.

## Lo que no está contrastado
- Ninguna fuente da la receta entera con estas cantidades juntas: la 3 da 1 kg + ½ l + 50 g de queso, y la 4 el 50 + 50 + ½ l.
- «Para 4 personas»: la 1 da 4 raciones con 500 g de espinacas y 600 ml de leche; la 6 usa 1 kg con 4 huevos. El kilo da raciones generosas.
- Los 50 g de mantequilla con 500 ml exactos solo están en la 4 (Consumer usa 60 + 60 en 500 ml).
- «El fallo de siempre» es una forma de hablar: no hay dato de cuánta gente lo hace.
- Ninguna receta usada está atribuida a un chef. No se nombra a nadie.
