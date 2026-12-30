# Chocolate a la taza con 3 ingredientes · n05 (feed, formato corto, dibujo)

variación: 5 · CIFRA EN EL TÍTULO («3 ingredientes») · petición: COMPARTIR (una vez, voz y pantalla, al cierre; no está en el pie) · arranque_zoom: SÍ

- **La cifra**: leche, chocolate y maicena. Se cuentan todos y son los tres que aparecen en voz, pantalla, dibujos y pie. El azúcar solo se menciona en el pie como añadido «a tu gusto» (en las fuentes es opcional).
- **Chocolate elegido**: negro de tableta, del de postres, que no lleva espesante de serie; por eso va con maicena. La otra opción («a la taza»), en el pie.
- Toda la imagen es canvas 2D en `custom.js`; nada en 3D ni imágenes externas. Piezas adaptadas de `n03_leche_frita_dib`: útiles de trazo, chorro, vapor, cuchara y vaso volcado. Taza, chocolate, cinta, roscón, cazo, tableta, tabla, botella, cuenco, jarra, fuego y burbujas, nuevos.
- Rehacer: `sh montar.sh`, `python3 datos.py`, `node render.cjs 4`, `sh final.sh`, `node control.cjs`.

## Resultado
- `n05_chocolate_taza.mp4`: **48,8 s**, 1080×1920, 30 fps, **123 palabras**, 9 escenas; voz desde 0,0 s.
- Audio: **−14,1 LUFS**, pico real **−1,3 dBTP**. Música de `plantilla/music.py` a 0,2. Mezcla y máster con `remezclar_voz.py . -4 200 build/final.mp4 -7` (el de los cortos recientes, que incluye el máster).
- `medir_voz.py`: `{"margen_db": 18.2, "graves_db": -9.5, "cumple": true}`
- ElevenLabs: **675 caracteres** (`--voz-seca` pasada antes).
- **No he podido escuchar el audio**: solo hay medidas.

`control_cifras.py` → **cumple**:
```
  1. pantalla: 3 | voz: 3
  2. pantalla: 3, 15 g, 400 g, 1 l | voz: 1 l, 400 g, 15 g
  aviso · números en los dibujos (custom.js), míralos: 15 g, 400 g
```
El aviso son los subtítulos. Ningún dibujo lleva cifras (ni báscula ni reloj).

## El plato
- **A · la taza de loza con el trozo de roscón que sale cargado y la cinta que cae** (`control/plato_a.png`). **B · más cerca y desde más arriba: la cuchara levanta el chocolate y el roscón espera en el platillo** (`control/plato_b.png`).
- **Ganó la A**: cuenta de golpe «se moja y chorrea»; el baño liso y la cinta dicen espeso y líquido a la vez, y a 150 px se leen taza, chocolate y bollo. En la B el roscón queda en segundo plano. La B es el segundo plano del gancho.
- Rehecho antes de animar: el roscón parecía una croqueta (se giró para enseñar la miga, con más curva y fruta más grande), la cinta empezaba en el aire, el filo del baño salía en dientes de sierra y la cuchara tapaba el título.

Lista de comprobación:
- Volumen y sombras, tres cuartos: luz de arriba a la izquierda; sombra propia en la taza, el asa y el bollo, y de contacto en el platillo. ✔
- Brillos: ventana reflejada en el chocolate, filo de luz en la cinta, baño del roscón y esmalte. ✔
- Textura: alvéolos y hebras en la miga, corteza dorada, terrones de azúcar, fruta escarchada, flores a pincel. ✔
- Interior a la vista: corte del roscón y chocolate dentro de la taza. ✔
- Caliente: vapor, cinta que cae y ondas donde toca. ✔
- Contraste: marrón cálido sobre loza crema y fondo verde botella; el color, en la fruta y las flores. ✔
- Ancho: el platillo ocupa ≈ 88 % de 1080 (algo más del 80–85 %); taza con asa, ≈ 76 %. Al acercarse, el platillo llega casi al borde.
- 150 px (`arranque_150.png`): se reconoce. ✔
- ¿Me lo comería? Sí. Ni barro, ni salsa, ni café.
- El mismo plato en el arranque y en el cierre. ✔

## Arranque (arranque_zoom: SÍ)
- Fotograma 0: el roscón ya cargado sobre la taza, cinta gruesa cayendo, vapor, «Chocolate a la taza *con 3 ingredientes*» y «espeso y sin grumos».
- 0–1,5 s el roscón sube y la cámara se acerca un 10 %; corte a 1,5 s (la cuchara) y a 3,3 s (de cerca, al decir «brillante»; ahí se quita el rótulo inferior para no tapar la taza).
- Diferencia media de luminancia de la primera pasada: 27,8 (0→1 s), 29,0 (1→2 s), 27,6 (0→2 s).
- Bordes (`control/bordes.txt`, cada 0,5 s): por los lados salen, a propósito, mangos, cuchillo, asa y platillo en los planos cercanos.

## Escenas
| # | Pantalla | Voz |
|---|---|---|
| 1 | Chocolate a la taza *con 3 ingredientes* · espeso y sin grumos | Chocolate a la taza con tres ingredientes: espeso, brillante y sin grumos. |
| 2 | Para la compra · Los 3 *ingredientes* · 1 litro, 400 g, 15 g | Un litro de leche entera, cuatrocientos gramos de chocolate negro y quince gramos de maicena. Nada más. |
| 3 | El chocolate · De tableta *y en trozos* | El chocolate, de tableta, del de postres. Trocéalo y se fundirá antes. |
| 4 | El truco · La maicena, *en leche fría* | El truco está en la maicena: disuélvela en un vasito de esa leche, en frío. Así no salen grumos. |
| 5 | Al cazo · Fuego suave *y a fundir* | Calienta el resto de la leche, echa el chocolate y remueve a fuego suave hasta que se funda. |
| 6 | Que no se pegue · No pares *de remover* | Ahora, la maicena. Y no pares de remover, que se quema. |
| 7 | Más espeso · Hierve, para *y otra vez* | Cuando hierva, fuera del fuego. Espera a que deje de burbujear y dale otro hervor: queda más denso. |
| 8 | El punto · Que cubra *la cuchara* | ¿Cubre la cuchara? Ya está. A la taza, bien caliente. |
| 9 | Mándaselo a quien *trae el roscón* · y tú pones el chocolate | Mándaselo a quien trae el roscón. |

## Lo más flojo del dibujo
- El trozo de roscón flota: no hay mano que lo sujete.
- Las llamas y la jarrita son más esquemáticas que la taza.

## Fuentes (abiertas y leídas)
1. De Rechupete: https://www.recetasderechupete.com/chocolate-a-la-taza/13262/ — para 4: **1 l de leche entera, 400 g de chocolate negro en tableta, 15 g de almidón de maíz (opcional)**, azúcar al gusto y sal. Trocear acelera; el almidón se mezcla con la leche en frío, para que no queden grumos; al hervir se retira, se espera a que deje de burbujear y se vuelve a hervir: más espeso. «Cuidado de que no se queme». 12 min.
2. PequeRecetas: https://www.pequerecetas.com/receta/chocolate-a-la-taza/ — para 4: **1 l de leche entera, 400 g de chocolate negro en tableta, 15 g de maicena** (en el truco para espesarlo) disuelta en parte de la leche y añadida con el chocolate ya fundido; doble hervor «para que quede más denso»; azúcar opcional.
3. Bonviveur: https://bonviveur.com/es/recetas/chocolate-a-la-taza-casero — 1 l, 300 g de chocolate del 50–70 %, 25 g de maicena diluida antes para que no haya grumos; fuego bajo sin dejar de remover para que no se pegue al fondo.
4. Infobae España: https://www.infobae.com/espana/2025/10/08/chocolate-a-la-taza-casero-la-receta-tradicional-paso-a-paso-para-prepararlo-en-casa/ — tableta normal, maicena en leche reservada, remover para evitar grumos o que se queme; «que cubra la cuchara».
5. Directo al Paladar: https://www.directoalpaladar.com/postres/receta-chocolate-caliente-casero-desayuno-merienda-ideal — fuego bajo, removiendo sin parar hasta que espese con el almidón.
6. Consumer: https://www.consumer.es/alimentacion/churros-caseros-con-chocolate-a-la-taza.html — retirar cuando hierve y volver al fuego, para que quede más denso.
7. El «a la taza» ya lleva harina o almidón: Consumer (https://www.consumer.es/alimentacion/el-chocolate-a-la-taza.html) y Directo al Paladar (https://www.directoalpaladar.com/ingredientes-y-alimentos/chocolate-a-taza-industrial-vs-casero-que-pierdes-al-comprar-tetrabrick-bebida-que-facil-hacer-casa).

## Lo que no está contrastado
- En las fuentes 1 y 2 la maicena es opcional; aquí se pone siempre. Las dos sugieren cacao del 70 %; «del de postres» sale de la receta de Vorwerk (chocolate para postres, 50 %, con maicena) y el rango 50–70 %, de Bonviveur.
- El orden (maicena con el chocolate ya fundido) es el de las fuentes 2 y 4; la 1 y la 3 la ponen desde el principio.
- «Que cubra la cuchara»: solo lo dice así la fuente 4.
- La fuente 1 dice que con almidón no hace falta remover todo el rato; las 3, 4 y 5, sí. Se ha seguido a la mayoría.
- Que con «a la taza» sobre la maicena se deduce de que ya lleva espesante; por eso el pie manda a la etiqueta.
- Alérgenos (gluten, soja): los del encargo.
- No se ha abierto ni usado la versión de una cocinera conocida que salió en la búsqueda.
