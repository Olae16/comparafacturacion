# Tarta de turrón con el turrón que sobra · n30, reel del feed (formato corto)

variación: 6 · LISTA PARA CAPTURAR AL FINAL · petición: COMENTAR · arranque_zoom: NO

- La petición sale una vez, en voz y pantalla, en la escena 9: «¿Turrón blando o duro?» (píldora «Dilo con una palabra»). La misma pregunta va en `comentario.txt`; no está en el pie.
- Se queda la pregunta propuesta: se contesta con una palabra y sigue teniendo sentido aunque la receta use el blando, porque pregunta por el gusto.
- «Haz captura: aquí lo tienes todo» es la frase de la variación. No se dice «guárdalo».

## Las imágenes son 3D propio
Como en las uvas (n30_uvas), todo está modelado y renderizado en local con Blender/Cycles, gratis y sin IA de imagen, y montado en el motor de siempre.
**Se aparta del acabado de dibujo de los demás reels**: es lo primero que conviene mirar. Los ayudantes de escena parten de `n30_uvas/3d/lib.py`;
la tarta, el turrón, la almendra, la miga y los cacharros son nuevos. Nada sale de `dia08_tarta_la_vina`.
Para rehacerlo: `PY=<python con bpy> 3d/render_todo.sh`, `python3 3d/montar.py`, `plantilla/build.py` y `remezclar_voz.py . -4 200`. `gen.py` escribe `receta.json`.

## Resultado
- `n30_tarta_turron.mp4`: **49,4 s**, 1080×1920, 30 fps, H.264 + AAC, 20,9 MB. **124 palabras**, 10 escenas; voz desde 0,0 s.
- Audio: **−14,1 LUFS** integrados, **pico real −1,8 dBTP**.
- `medir_voz.py`: `n30_tarta_turron.mp4 {"margen_db": 16.3, "graves_db": -9.8, "cumple": true}`
- ElevenLabs: Laura López, **698 caracteres** en una sola pasada (`--voz-seca` antes: 698; límite 1.000). Ninguna repetición.
- Música: `plantilla/music.py` (caja de música, 104 bpm, +5 semitonos), volumen 0,20. La mezcla normal no cumplía (margen 9,7 / graves −7,5): se usa `remezclar_voz.py . -4 200`, como en los cortos recientes.
- **No he podido escuchar el audio**: solo hay medidas.

`control_cifras.py`:
```
== n30_tarta_turron
  2. pantalla: 0 | voz: —
  3. pantalla: 75 g, 150 g | voz: 150 g, 75 g
  4. pantalla: 200 ml, 300 ml, 250 g | voz: 250 g, 300 ml, 200 ml
  5. pantalla: 1 | voz: —
  7. pantalla: 4 h | voz: 4 h
  10. pantalla: 75 g, 150 g, 1, 200 ml, 300 ml, 250 g, 4 h | voz: —
  aviso · escena 2: «0» no está en el pie
  aviso · números en los dibujos (custom.js), míralos: 150 g, 200 ml, 250 g, 300 ml, 4 h, 75 g
  → cumple
```
El «0» de la escena 2 es «cero grumos». Los números de `custom.js` son los que convierten la voz en cifras para los subtítulos, y el «4 h» del reloj.
A ojo: reloj «4 h», título «4 horas» y voz «cuatro horas» (en el subtítulo, «4 horas»). Los dos vasos son iguales y la nata llega más alta que la leche, en proporción 300 a 200.

## El plato
- **A · tarta entera con la porción que sale en la paleta** (`control/plato_a.png`). **B · la porción sola en el plato** (`control/plato_b.png`).
- **Ganó la A** para el fotograma 0: es lo que pide el encargo (la porción que se separa), enseña a la vez el corte, la base, la cobertura y el hueco del que sale, y a 150 px se lee «tarta con una porción fuera».
  La B se ve más grande y por eso es el segundo plano del gancho y el cierre: es la misma porción.
- Rehecho antes de animar: turrón rosado que parecía salmón, crema cerosa sin motas, porción fuera de cuadro y hueco tapado.

Lista de comprobación:
- Volumen y sombras, tres cuartos: luz de ventana a la izquierda y contraluz cálido. ✔
- Brillos: aceite en los trocitos de turrón, filo dorado, piel de la almendra. ✔
- Textura: miga de galleta con grano, crema con motas y almendra que asoma en el corte. ✔
- Interior a la vista: el corte de la porción y el del hueco. ✔
- Frío: sin vapor en la tarta terminada (solo en el cazo y al verter). ✔
- Contraste: tostado sobre azul petróleo, casi su complementario; porcelana blanca debajo. ✔
- Ancho: tarta y porción ≈ 83 % de 1080; el plato roza el borde izquierdo, a propósito. ✔
- Que se lea turrón: trocitos de turrón y almendra picada encima, almendra en el corte. ✔
- ¿Me lo comería? Sí. Punto débil: a 150 px los trocitos de turrón se confunden con la almendra tostada; lo aclara el título.

## Arranque (arranque_zoom: NO)
- Cámara quieta. 0–0,9 s la porción sube en la paleta; corte a 0,9 s a la porción que se posa y tiembla; corte a 1,95 s a la almendra que cae sobre la tarta entera; corte a 3,2 s a la porción girando.
- Diferencia media de luminancia: 38,4 (0→1 s), 33,1 (1→2 s), 13,7 (0→2 s).

## Escenas
| # | Pantalla | Voz |
|---|---|---|
| 1 | Tarta de turrón *sin horno* · con el turrón que sobra | ¿Te ha sobrado turrón? Haz esta tarta: sin horno y muy cremosa. |
| 2 | El truco · Turrón deshecho, *cero grumos* · en caliente y removiendo | El truco para que no queden grumos: deshacer el turrón en leche y nata calientes, sin parar de remover. |
| 3 | La base · Galleta *y mantequilla* · 150 g · 75 g | La base: ciento cincuenta gramos de galleta y setenta y cinco gramos de mantequilla. Aplasta y a la nevera. |
| 4 | Al cazo · Turrón, *nata y leche* · 250 g · 300 ml · 200 ml | Al cazo: doscientos cincuenta gramos de turrón blando, el de almendra, trescientos mililitros de nata y doscientos mililitros de leche. |
| 5 | La cuajada · Disuélvela *en leche fría* · 1 sobre, un poco de esa leche | Guarda un poco de esa leche, fría, y disuelve en ella un sobre de cuajada. |
| 6 | El punto · Que vuelva *a hervir* · y fuera del fuego | Cuando hierva, échala y remueve hasta que vuelva a hervir. |
| 7 | A la nevera · 4 horas *y cuaja sola* · templada antes de entrar | Viértelo en el molde, déjalo templar y cuatro horas a la nevera. |
| 8 | Al servir · Almendra picada *y a cortar* | Almendra picada por encima, y a cortar. |
| 9 | ¿Turrón blando *o duro?* · Dilo con una palabra | ¿Turrón blando o duro? |
| 10 | Haz captura · ingredientes, 4 pasos y «Lleva almendra, leche y gluten» | Haz captura: aquí lo tienes todo. |

La lista (escena 10) está quieta 3,7 s, comprobado con `freezedetect`; ocupa x 64–930 e y 236–1470, fuera de los botones y del texto de Instagram, con la porción a la vista.
Bordes (`control/bordes.txt`): lo que toca el borde es a propósito (plato, mango de la paleta, asa del cazo, taza y varillas al entrar o salir).

## Fuentes (abiertas y leídas)
**Proporciones, cuajante y método**
1. Recetas de ¡Escándalo!: https://www.recetasdeescandalo.com/tarta-de-turron-blando-sin-horno-y-con-cuajada-receta-de-postre-navideno/ — la receta seguida: 250 g de turrón blando,
   300 ml de nata, 200 ml de leche, 1 sobre de cuajada, 150 g de galleta, 75 g de mantequilla, molde de 18-20 cm; cuajada disuelta en parte de la leche, se echa al hervir y se aparta cuando vuelve a hervir; templar y al menos 4 h de nevera.
2. Bocatus: https://bocatus.com/tarta-de-turron-facil-y-sin-horno_10090 — la capa de turrón blando coincide: 250 g de turrón, 200 ml de leche, 1 sobre de cuajada, 150 g de galleta, 75 g de mantequilla, molde de 18-20 cm
   y el mismo método. Lleva 200 ml de nata (no 300) y 50 g de azúcar, que aquí no se pone.
3. Caceroladas: https://www.caceroladas.com/2019/12/tarta-de-turron-blando-sin-horno-receta.html — 2 sobres para 1 litro de líquido: la misma proporción que 1 sobre para 500 ml.
4. Cocina de Romero: https://lacocinaderomero.com/tarta-de-turron-sin-horno/ — cuajada en leche fría, turrón deshecho con la nata removiendo, batidora si hace falta, turrón desmenuzado por encima, seguir las indicaciones del sobre.
5. OKdiario: https://okdiario.com/recetas/receta-tarta-turron-blando-sin-horno-3437962 — cuajada disuelta aparte «para que no queden grumos», sin azúcar añadido, de un día para otro.

**Tiempo de frío**: 4 h (Escándalo) y 4 h o toda la noche (Hogarmanía, con gelatina: https://www.hogarmania.com/cocina/recetas/postres/receta-para-hacer-mejor-tarta-turron.html). Las de gelatina suelen pedir 6 h; Caceroladas, 2-3 h.
Por eso el pie dice «como mínimo» y «mejor de un día para otro».
**Almendra por encima**: Escándalo, Cocina Casera (https://www.cocinacaserayfacil.net/tarta-de-turron-sin-horno/) y Luisa lo Cocina (https://luisalococina.com/blog/tarta-de-turron-de-jijona-sin-horno), en crocanti; aquí, picada.
**Hacer la mitad en un molde más pequeño**: Luisa lo Cocina.

## Lo que no está contrastado
- Los 300 ml de nata solo están tal cual en la fuente 1 (Bocatus pone 200 ml). El total de 500 ml por sobre sí lo respaldan la 1 y la 3.
- «Hacer la mitad»: una sola fuente, y no dice cómo partir el sobre.
- El dibujo de aplastar la miga con un vaso está en varias recetas (Cocina Casera, recetadetarta.com), no en la 1.
- Alérgenos: se deducen de los ingredientes; por eso el pie manda a mirar las etiquetas.
- Hay otra versión atribuida a un cocinero en una revista (salió en la búsqueda): no se ha abierto ni usado.
- Las webs de Nestlé Cocina, Divina Cocina (¡Hola!) y Lecturas no se dejaron abrir.
