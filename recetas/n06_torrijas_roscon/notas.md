# Torrijas con el roscón que sobra · n06 (feed, formato corto, dibujo)

variación: 6 · LISTA PARA CAPTURAR AL FINAL · petición: COMENTAR («¿El roscón, solo o relleno?», una vez en voz y pantalla; la misma en `comentario.txt` y al final del pie) · arranque_zoom: NO

- Toda la imagen es canvas 2D en `custom.js`; nada en 3D ni imágenes externas. Nuevo: la torrija (tramo de rosca con corteza, corte frito, corte jugoso y fruta), la rodaja tumbada en cuatro estados, almíbar, plato, figurita, haba, tabla y papel. Adaptado de `n05_chocolate_taza`: útiles de trazo, ruido y la fruta escarchada; de `n03_leche_frita_dib`: cazo, sartén, plato hondo, cuchillo, cuchara, canela y limón, recoloreados.
- Rehacer: `python3 gen.py`, `sh montar.sh`, `python3 datos.py`, `node render.cjs 4`, `sh final.sh`, `node control.cjs`.

## Resultado
- `n06_torrijas_roscon.mp4`: **46,1 s**, 1080×1920, 30 fps, **124 palabras**, 9 escenas; voz desde 0,0 s.
- Audio: **−14,1 LUFS**, pico real **−1,9 dBTP**. Música de `plantilla/music.py` a 0,2. Mezcla y máster con `remezclar_voz.py . -4 200 build/final.mp4 -7`.
- `medir_voz.py`: `{"margen_db": 15.8, "graves_db": -9.7, "cumple": true}`
- ElevenLabs: **645 caracteres** (`--voz-seca` pasada antes).
- **No he podido escuchar el audio**: solo hay medidas.

`control_cifras.py` → **cumple**:
```
  2. pantalla: 6, 2 cm | voz: 6, 2 cm
  3. pantalla: 2 cucharada, 0.5 l | voz: 0.5 l, 2 cucharada
  5. pantalla: 2 | voz: 2
  6. pantalla: — | voz: 2   («los dos lados»)
  9. pantalla: 2, 2 cucharada, 0.5 l, 2 cm, 6 | voz: —
```
En el dibujo se cortan 6 rodajas y caen 2 cucharadas de azúcar. En la sartén hay 3 (una tanda).

## El plato
- **A · tres torrijas de roscón, la de delante abierta, y la cuchara que se lleva el bocado goteando almíbar** (`control/plato_a.png`). **B · más cerca: una torrija entera y el almíbar cayéndole encima** (`control/plato_b.png`).
- **Ganó la A**: es lo que pide el encargo; enseña a la vez la costra frita, la miga jugosa, la curva de la rosca y la fruta, y a 150 px se reconoce por los colores de la fruta. La B, sin interior a la vista, es el segundo plano del gancho y el final de los pasos.
- Rehecho antes de animar: la miga salía gris, la corteza sobresalía como un túnel, las piezas eran rectas como un pan (radio de la rosca de 330 a 250), la fruta era pequeña y el hilo de almíbar caía sobre la fruta.

Lista de comprobación:
- Volumen y sombras, tres cuartos: luz de arriba a la izquierda; sombra propia y de contacto. ✔
- Brillos: filo de luz en la costra, almíbar, fruta y cuchara. ✔
- Textura: ampollas y tostados del huevo, alvéolos y hebras, granos de azúcar. ✔
- Interior a la vista: el corte jugoso de la de delante. ✔
- Vapor y goteo. ✔
- Contraste: dorado sobre rojo oscuro, plato crema con filo verde agua. ✔
- Ancho: plato ≈ 92 % de 1080; las tres torrijas, ≈ 77 % (algo menos del 80–85 % por sí solas). 
- 150 px (`arranque_150.png`): se leen torrijas con fruta, plato y cuchara. ✔
- ¿Me lo comería? Sí. No parece pan de molde, ni leche frita. 
- El mismo plato en el arranque, el cierre y la lista. ✔

## Arranque (arranque_zoom: NO)
- Cámara quieta: 0–0,9 s la cuchara se lleva el bocado; corte a 0,9 s: cae el almíbar; corte a 1,85 s: plano cercano, la cuchara separa el bocado; corte a 3,3 s: vuelta al plano general.
- Diferencia media de luminancia: 31,6 (0→1 s), 28,9 (1→2 s), 32,3 (0→2 s).
- Bordes (`control/bordes.txt`, cada 0,5 s): lo que sale por los lados es a propósito (cubiertos, mangos y platos de los planos cercanos).

## Escenas
| # | Pantalla | Voz |
|---|---|---|
| 1 | Torrijas *de roscón* · con el roscón que sobra | ¿Te ha sobrado roscón? Hazlo torrijas: doradas por fuera y jugosas por dentro. |
| 2 | Antes de cortar · Quita la figurita *y el haba* · 6 rodajas de 2 cm | Quita la figurita y el haba, y corta seis rodajas de dos centímetros. |
| 3 | La leche · Menos azúcar: *ya es dulce* · ½ litro · 2 cucharadas de azúcar | Calienta medio litro de leche con canela, piel de limón y solo dos cucharadas de azúcar: el roscón ya es dulce. Y que se enfríe. |
| 4 | El truco · Vuelta y vuelta, *y fuera* | El truco, el remojo: vuelta y vuelta. El roscón es más tierno que el pan y, si se pasa, se rompe. |
| 5 | El rebozado · Por huevo *batido* · 2 huevos | Ahora, por dos huevos batidos. |
| 6 | A la sartén · Hasta que *se doren* · Si humea, apaga el fuego | Y a la sartén, en aceite caliente, hasta que se doren por los dos lados. Si humea, apaga el fuego. |
| 7 | El final · Azúcar *y a la mesa* | Escúrrelas y termina con azúcar. ¿Un hilo de almíbar? Mejor todavía. |
| 8 | ¿El roscón, solo *o relleno?* · Dilo con una palabra | Y a ti, el roscón, ¿te gusta solo o relleno? |
| 9 | Haz captura · ingredientes, 4 pasos y alérgenos | Haz captura: aquí lo tienes todo. |

La lista está quieta 3,9 s (`freezedetect`), con el plato a la vista.

## Lo más flojo del dibujo
- Las rodajas del plato final son más gruesas que los 2 cm de la receta (el encargo pide «gruesas»): licencia de dibujo.
- Las rodajas de leche, huevo y sartén se mueven solas, sin pinza ni mano.
- El corte a almíbar de la escena 7 entra unas décimas antes de que lo diga la voz; el azúcar se ve caer poco rato.

## Fuentes (abiertas y leídas)
1. Guiainfantil, torrijas de roscón: https://www.guiainfantil.com/recetas/recetas-de-navidad/torrijas-de-roscon-con-nata-recetas-de-navidad-para-ninos/ — roscón **sin relleno**, rebanadas de **2 cm**, **½ litro de leche** y 3 cucharadas de azúcar para **6 rebanadas**, **2 huevos**, canela; se deja enfriar la leche; 10 minutos de reposo; sartén a fuego medio.
2. Justfoodlovers, torrijas de roscón: https://justfoodlovers.com/2016/03/22/torrijas-de-roscon/ — 1 l y 4 huevos (la misma proporción) para 10-12; canela y limón; leche fría; **«vuelta y vuelta en la leche (poco para que no se rompa)»**; roscón de al menos un día, porque recién comprado está muy blandito y se rompe; un minuto por cada lado; azúcar por encima «muy poca o nada, porque el roscón ya es muy dulce».
3. Merca2: https://www.merca2.es/2024/01/04/torrijas-de-roscon-de-reyes-espectaculo-sentidos-1530648/ — roscón del día anterior, 2 cm, 1 l de leche y 4 huevos, enfriar la leche, que se impregne «sin que llegue a deshacerse», huevo, freír y azúcar.
4. Compradicción: https://www.compradiccion.com/otros/torrijas-de-roscon-de-reyes-receta-con-sobras — el proceso de siempre, con «una mínima cantidad de azúcar» porque la masa ya lleva aromas.
5. La cocina de Berni: https://lacocinadeberni.es/recetas-faciles-y-saludables/torrijas-de-roscon/ — quitar el regalito antes; leche templada; roscón ya algo duro, bien empapado.
6. Directo al Paladar, torrijas de leche: https://www.directoalpaladar.com/recetas-tradicionales/torrijas-de-leche-receta — con pan, una hora de remojo o hasta que absorba la leche; 1,5–2 cm; enfriar la leche; papel absorbente y azúcar.
7. PequeRecetas, torrijas: https://www.pequerecetas.com/receta/torrijas/ — 1 l con 4 cucharadas de azúcar (2 por ½ litro), rebozar en azúcar al salir.
8. Almíbar como acabado: Directo al Paladar, torrijas a la plancha: https://www.directoalpaladar.com/recetas-tradicionales/receta-torrijas-leche-a-plancha-cremosas-para-gastar-muy-poco-aceite-saludables

## Lo que no está contrastado
- **El tiempo de remojo no coincide**: «vuelta y vuelta» es literal solo de la 2 (la 3 pide que no se deshaga); la 1 lo deja 10 minutos y la 5 lo empapa bien. Se ha seguido lo breve, y el pie dice que, si está muy seco, un poco más.
- **Las 2 cucharadas de azúcar** son la proporción de la 7 (torrijas de pan), menos que las 3 de la 1. «Menos azúcar» se apoya en la 2 y la 4.
- «Más tierno que el pan»: se deduce de la 2 (blandito, se rompe); ninguna los compara midiendo.
- No freír el relleno: solo la 1 dice «sin relleno»; el resto es prudencia, como pide el encargo.
- Aviso del aceite y alérgenos: los del encargo.
- En la búsqueda salieron dos recetas atribuidas (Cristina Oria y Pan Delirio): no se han abierto ni usado.
