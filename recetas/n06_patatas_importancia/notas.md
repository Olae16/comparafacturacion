# Patatas a la importancia · n06 (feed, formato corto, dibujo)

variación: CLÁSICO (título, pasos y cierre) · petición: ninguna, ni en voz, ni en pantalla, ni en el pie · arranque_zoom: NO

- Toda la imagen es canvas 2D en `custom.js`; nada en 3D ni imágenes externas. Nuevo: rodaja rebozada en cinco estados (cruda, harina, huevo, frita, guisada), rodaja partida, paleta, cazuela azul moteada, salsa de azafrán, plato, cazo, cebolla, mortero, jarrita y manoplas. Adaptado: útiles de trazo, sartén, tabla y cuchillo de `n06_torrijas_roscon`; la pintura con relieve (`bulto`) de `n03_codillo_dib`.
- Rehacer: `python3 gen.py`, `sh montar.sh`, `python3 datos.py`, `node render.cjs 4`, `sh final.sh`, `node control.cjs`.

## Resultado
- `n06_patatas_importancia.mp4`: **47,1 s**, 1080×1920, 30 fps, **120 palabras**, 9 escenas; voz desde 0,0 s.
- Audio: **−14,2 LUFS**, pico real **−1,9 dBTP**. Música de `plantilla/music.py` a 0,2. Mezcla y máster con `remezclar_voz.py . -4 200 build/final.mp4 -7`.
- `medir_voz.py`: `{"margen_db": 20.0, "graves_db": -10.9, "cumple": true}`
- ElevenLabs: **670 caracteres** (`--voz-seca` pasada antes).
- **No he podido escuchar el audio**: solo hay medidas.

`control_cifras.py` → **cumple**:
```
  2. pantalla: 1 cm, 800 g | voz: 800 g, 1 cm
  3. pantalla: 2 | voz: 2
  5. pantalla: 2, 1 | voz: 2     («una cebolla» y «dos ajos» en la voz; el aviso es por «una»)
  6. pantalla: 2 min, 100 ml | voz: 100 ml, 2 min
  7. pantalla: 30 min | voz: 30 min
```
Los números de `custom.js` son los de los subtítulos (800 g, 1 cm, 2 huevos, 1 cebolla, 2 ajos, 100 ml, 2 min, 30 min).

## El plato
- **A · cazuela con las rodajas montadas en la salsa y la paleta que levanta una que se parte** (`control/plato_a.png`). **B · servidas en un plato, una partida, y el cazo que las baña** (`control/plato_b.png`).
- **Ganó la A**: es lo que pide el encargo y enseña a la vez rebozado, interior, salsa y guiso; en pequeño, el corte claro de la rodaja destaca sobre la cazuela azul. La B es el segundo plano del gancho y el principio del cierre.
- Rehecho antes de animar: las rodajas parecían tortitas (finas, sin canto ni salsa a la vista), la salsa salía marrón, la miga demasiado blanca y la cebolla parecía otra cosa (cuatro versiones).

Lista de comprobación:
- Volumen y sombras, tres cuartos: luz de arriba a la izquierda, canto con dos tonos, sombra entre rodajas. ✔
- Brillos: película de salsa sobre el rebozado, esmalte, acero y borde de la salsa. ✔
- Textura: ampollas, pliegues y tostados del huevo; miga harinosa. ✔
- Interior a la vista: la rodaja partida, con su costra arriba y abajo. ✔
- Vapor y goteo: vapor, hilos y gotas de salsa. ✔
- Contraste: dorado sobre azul y verde; perejil y azafrán. ✔
- Ancho: cazuela sin asas ≈ 83 % de 1080; con asas, ≈ 99 %. ✔
- 150 px (`arranque_150.png`): se leen cazuela, rodajas doradas y corte claro. ✔
- ¿Me lo comería? Sí. No parece pescado ni croqueta; el riesgo de tortita lo quitan el grosor y el corte. ✔
- El mismo plato en el arranque y en el cierre. ✔

## Arranque (arranque_zoom: NO)
- Cámara quieta: 0–0,9 s la paleta sube y la rodaja se abre; corte a 0,92 s: el cazo baña las patatas del plato; corte a 1,9 s: la cazuela más cerca y la rodaja se parte entera; corte a 3,55 s: vuelta al plato.
- Diferencia media de luminancia: 23,9, 23,4 y 25,9 (0→1, 1→2, 0→2 s).
- Bordes (`control/bordes.txt`, cada 0,5 s): lo que sale por los lados es a propósito (mangos, manoplas y cazuela en los planos cercanos).

## Escenas
| # | Pantalla | Voz |
|---|---|---|
| 1 | Patatas *a la importancia* · rebozadas y en su salsa | Patatas a la importancia: rebozadas, tiernas y en una salsa para mojar pan. |
| 2 | Rodajas *de 1 cm* · 800 g de patata | Corta ochocientos gramos de patata en rodajas de un centímetro, sécalas bien y échales sal. |
| 3 | Harina *y huevo* · 2 huevos | Pásalas por harina y, después, por dos huevos batidos. |
| 4 | Solo hasta *que se doren* | Fríelas solo hasta que se doren: por dentro se terminan en la salsa. |
| 5 | Cebolla *y majado* · 1 cebolla · 2 ajos | En una cazuela baja, sofríe una cebolla y añade un majado de dos ajos, perejil y azafrán. |
| 6 | Vino, patatas *y caldo* · 100 ml de vino · 2 min | Cien mililitros de vino blanco, dos minutos de hervor, y entran las patatas, con caldo hasta cubrirlas. |
| 7 | 30 min *a fuego suave* | Fuego suave, treinta minutos. El rebozado se empapa y va espesando la salsa. |
| 8 | Sin cuchara: *mueve la cazuela* | El truco: nada de cuchara. Mueve la cazuela por las asas y llegan enteras. |
| 9 | Tiernas *y con mucha salsa* · patatas a la importancia | Perejil por encima, y a la mesa con pan. |

## Lo más flojo del dibujo
- La rodaja que se parte es más grande y gruesa que las demás, y más que 1 cm: licencia para que se vea el interior.
- La voz dice «caldo hasta cubrirlas» y en el dibujo las rodajas asoman, para que se vean (varias fuentes dicen que flotan).
- «Sécalas bien» no se dibuja con una mano: las rodajas caen sobre papel de cocina.
- Las rodajas se mueven solas, sin pinza.

## Fuentes (abiertas y leídas)
1. Directo al Paladar: https://www.directoalpaladar.com/recetas-de-salsas-y-guarniciones/patatas-a-importancia-receta-origen-palentino — **800 g**, **2 huevos**, 100 g de cebolla, **2 ajos**, 125 ml de vino, azafrán, perejil; rodajas de **1 cm**; harina y luego huevo; majado; el vino cuece **2 minutos**; **30 minutos** a fuego suave.
2. Gallina Blanca: https://www.gallinablanca.es/receta/patatas-a-la-importancia/ — **1 cm**, secarlas bien, majado, **100 ml** de vino, **2 minutos**, caldo hasta cubrir, 20–25 minutos; el rebozado «es la capa que luego **espesará la salsa**»; **nada de cucharas**, por las asas con un vaivén; dorar solo, porque la patata termina en la cazuela.
3. De Rechupete: https://www.recetasderechupete.com/patatas-a-la-importancia/ — 1 cm, 1 cebolla, 2 ajos, 2 huevos, 2 minutos de hervor, **30 minutos** a fuego bajo.
4. Ven a la cocina: https://www.venalacocina.com/2023/01/patatas-la-importancia.html — 1 cm, 2 huevos, 2 ajos, unos 800 g, 30 minutos.
5. Jaleo en la Cocina: http://www.jaleoenlacocina.com/2026/03/patatas-a-la-importancia.html — 1 cm, 2 huevos, 1 cebolla, 2 ajos, 30 minutos.
6. Divina Cocina: https://www.divinacocina.es/patatas-a-la-importancia/ — un dedo de grosor; **cazuela en vaivén** para que engorde la salsa, **sin espumadera** porque se rompen; 20 minutos.
7. Librito Abierto: https://libritoabierto.com/patatas-a-la-importancia-receta-casera-tierna-y-con-salsa/ — 800 g; vaivenes en lugar de cuchara; la **harina del rebozado da cuerpo** a la salsa.
8. Recetas Elite: https://recetaselite.com/patatas-a-la-importancia/ — 800 g, 1 cm, secarlas, 100 ml de vino, por las asas; la salsa espesa con el rebozado.
9. Zona de Sabor: http://www.zonadesabor.com/recetas/patatas-importancia-receta-tradicional-abuela — el huevo frito absorbe el caldo «como una esponja» y la harina del rebozado lo espesa.
10. El invitado de invierno: https://invitadoinvierno.com/patatas-importancia/ — 1 cm, 20–30 minutos; tienden a flotar.

## Lo que no está contrastado
- **El tiempo de guiso varía**: 30 minutos en cuatro fuentes (1, 3, 4 y 5); 20–25 en otras (2, 6, 8 y 9). Se dicen 30 y el pie da la prueba del cuchillo.
- **«El rebozado se empapa»** es literal solo en la 9; que espesa la salsa lo dicen la 2, la 7, la 8 y la 9.
- **El vino varía** (de 75 a 350 ml): 100 ml es lo de la 2 y la 8. La 1 y la 4 añaden además una cucharada de harina al sofrito; aquí no se pone.
- Aviso del aceite del pie: prudencia, no sale de las recetas. Alérgenos: los del encargo.
- En la búsqueda salieron recetas atribuidas a cocineros (verdel con patatas de Karlos Arguiñano, la de David de Jorge y la de Mayte Commodore, citada en la 10): no se han usado.
