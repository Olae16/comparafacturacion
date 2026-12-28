# Tarta de turrón sin horno · n30, versión en DIBUJO

variación: 6 · LISTA PARA CAPTURAR AL FINAL · petición: COMENTAR · arranque_zoom: NO

- **De dónde sale el guion**: de `recetas/n30_tarta_turron/` (la versión en 3D, que no se ha tocado). Copiados sin cambios: guion, rótulos, cifras, orden, `publicacion.md`, `comentario.txt`, `titulo_youtube.txt`, música y `voz/` entera.
  En `receta.json` solo cambia el `slug`.
- **Toda la imagen es nueva**: canvas 2D pintado en `custom.js`. Ni Blender, ni trazador, ni fotogramas de la versión en 3D. De ella se aprovechan la composición y el orden del arranque.
- Para rehacerlo: `sh montar.sh` (une `src/*.js` en `custom.js`), `python3 datos.py`, `node render.cjs 4` (render en 4 tramos), `plantilla/build.py ../n30_tarta_turron_dib --no-render` y `remezclar_voz.py <carpeta> -4 200 <salida>`.

## Resultado
- `n30_tarta_turron_dib.mp4`: **49,4 s** (igual que en 3D), 1080×1920, 30 fps. **124 palabras**, 10 escenas; voz desde 0,0 s.
- Audio: **−14,1 LUFS**, **pico real −1,8 dBTP**. `medir_voz.py`: `{"margen_db": 16.3, "graves_db": -9.9, "cumple": true}`
- ElevenLabs: **0 caracteres** (`--voz-seca`: 0; `voz/` es idéntica a la original).
- **No he podido escuchar el audio**: solo hay medidas.

`control_cifras.py` → **cumple**. Avisos: el «0» de la escena 2 es «cero grumos»; los números de `custom.js` son los de los subtítulos y el «4 h» del reloj. En los dibujos no hay más cifras. Los dos vasos son iguales y se llenan en proporción 300 a 200 (0,78 y 0,52 de la altura).

## El plato
- **A · tarta entera con la porción que sale en la paleta** (`control/plato_a.png`). **B · la porción sola en el plato** (`control/plato_b.png`).
- **Ganó la A** para el fotograma 0: es lo que pide el encargo, enseña a la vez el corte, la base, la cobertura y el hueco, y a 150 px se lee «tarta con una porción fuera». La B, más grande, es el segundo plano del gancho y el cierre.
- Rehecho antes de animar: la crema salía gris, las migas del borde parecían monedas, las aristas eran de regla y la porción se fundía con la tarta (ahora sube más y le echa sombra).

Lista de comprobación:
- Volumen y sombras, tres cuartos: luz de arriba a la izquierda; pared con sombra propia, sombra de contacto en el plato y de la porción sobre la tarta. ✔
- Brillos: filo cremoso, almendra, trocitos de turrón, filo dorado del plato. ✔
- Textura: miga con grumos y huecos, crema con poros, motas y pasadas de cuchillo. ✔
- Interior a la vista: el corte de la porción, y el bocado que separa el tenedor. ✔
- Frío: sin vapor en la tarta (solo en el cazo y al verter). ✔
- Contraste: tostado sobre azul petróleo, porcelana blanca debajo. ✔
- Ancho: tarta y porción ≈ 84 % de 1080. ✔
- Que se lea turrón: tacos de turrón con almendra dentro, almendra picada y entera encima, almendra en el corte. ✔
- ¿Me lo comería? Sí. A 150 px los tacos se confunden algo con la almendra; lo aclara el título.

## Arranque (arranque_zoom: NO)
- Cámara quieta. 0–0,9 s la porción sube en la paleta y caen migas; corte a 0,9 s: la porción se posa y tiembla; corte a 1,95 s: llueven almendra y turrón; corte a 3,2 s: el tenedor separa la punta.
- Diferencia media de luminancia de la primera pasada: 32,9 (0→1 s), 30,5 (1→2 s), 13,1 (0→2 s).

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

La lista (escena 10) está quieta 3,7 s, comprobado con `freezedetect`; mismo sitio que en la versión en 3D (x 64–930, y 236–1470), con la porción a la vista.
Bordes (`control/bordes.txt`): lo que toca el borde es a propósito (plato, paleta, tenedor, asa del cazo, jarra y cuchillos).

## Lo más flojo del dibujo
- La llama del gas (escena 6) es pequeña y esquemática.
- La paleta y los cuchillos son más lisos que la tarta.
- Al separar el bocado, la sombra del plato no cambia de forma.
- Los trozos de galleta y almendra que caen no giran.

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
- El gesto de aplastar la miga con un vaso está en varias recetas (Cocina Casera, recetadetarta.com), no en la 1.
- Alérgenos: se deducen de los ingredientes; por eso el pie manda a mirar las etiquetas.
- Hay otra versión atribuida a un cocinero en una revista (salió en la búsqueda): no se ha abierto ni usado.
- Las webs de Nestlé Cocina, Divina Cocina (¡Hola!) y Lecturas no se dejaron abrir.
