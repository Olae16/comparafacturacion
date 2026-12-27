# Migas de pastor sueltas y doradas · plato_migas (prueba, formato corto)

Prueba: sin distintivo «Recetas de Navidad» y sin peticiones. arranque_zoom: **NO** (se mueven la cuchara, las migas que saltan y el vapor; el cambio de plano es un corte a otro ángulo a 1,45 s).
No repite `idea_sobras` («No tires el pan de ayer», tres platos): aquí el gancho es el punto de las migas, y el dibujo, la voz y los textos son nuevos.

## Resultado
`plato_migas.mp4`: **48,9 s**, 1080×1920, 30 fps, 9 escenas, **125 palabras**. ElevenLabs: **725 caracteres** (Laura López, 0.45 / 0.3 / 1.1): 676 de la primera pasada y 49 por rehacer la toma del cierre.
Música: `plantilla/music.py` (pluck, 104 bpm), volumen 0,20. **−14,1 LUFS, pico real −1,7 dBTP**.
Remezcla: `python3 remezclar_voz.py . -4 200 build/fin.mp4 -7` (incluye el máster del día 19).

medir_voz: `{"margen_db": 17.5, "graves_db": -9.0, "cumple": true}`

control_cifras:
```
== plato_migas
  3. pantalla: 500 g | voz: 500 g
  4. pantalla: 150 ml | voz: 150 ml
  5. pantalla: 10 min | voz: 10 min
  6. pantalla: 150 g, 5 | voz: 5, 150 g
  7. pantalla: 20 min | voz: 20 min, 0.5
  8. pantalla: 1 cucharadita | voz: 1 cucharadita
  aviso · números en los dibujos (custom.js), míralos: 150 g, 150 ml, 500 g
  → cumple
```
El «0,5» de la escena 7 es «fuego medio-bajo». Dibujos mirados a ojo: los relojes dicen 10 y 20 min, y en la sartén hay 5 ajos (salían 6; corregido).

## El plato
- **A · sartén de hierro llena, cuchara cargada que sube y migas que saltan** (`control/plato_a.png`).
- **B · lebrillo de barro, cámara más baja, cucharada en alto y sin saltos** (`control/plato_b.png`).
- **Ganó la A**: el hierro oscuro separa el dorado del fondo, hay movimiento que explica el plato (remover) y es lo que pide el encargo. En la B, el barro es casi del color del pan y a 150 px se funden.
- Rehecho antes de animar: las migas parecían caramelo (ahora mates, porosas, con cantos tostados y algún trozo de corteza), el chorizo parecía salami y luego gajo de naranja (ahora rojo ladrillo, con grasa a la vista y casi todas las rodajas tumbadas), la panceta estaba cruda y las sombras salían a bandas.

Lista de comprobación:
- Volumen y sombras, tres cuartos: 3D propio con luz, sombra y oclusión calculadas. ✔
- Brillos: chorizo, panceta, uvas y borde de la sartén; las migas, casi mates. ✔
- Textura: unas 3.000 migas sueltas, cada una con su forma, poros y tostado. ✔
- Interior a la vista: miga clara por dentro y canto tostado; cucharada cargada. ✔
- Caliente: vapor y migas que saltan. ✔
- Contraste: dorado, rojo y verde uva sobre hierro negro y fondo verde pino. ✔
- Ancho: la sartén ocupa ≈ 80 %; el mango sale por la derecha, a propósito. ✔
- 150 px (`arranque_150.png`): se reconocen la sartén, el pan suelto y dorado, el chorizo y las uvas. ✔
- ¿Me lo comería? Sí. El mismo modelo en el arranque y en el cierre.

## Arranque
Fotograma 0: la sartén llena, con la cuchara cargada y migas en el aire; «Migas de pastor *sueltas y doradas*» y «ni una pasta ni pan duro».
Cortes a 1,45 s (primer plano, la cámara solo gira) y 4,4 s («así no»). Diferencia media de luminancia: 15,2 (0→1 s), 26,0 (1→2 s), 31,3 (0→2 s).
Bordes (`control/bordes.txt`, cada 0,5 s): por los lados solo salen, a propósito, los mangos y el recipiente en los primeros planos.

## Escenas
| # | Pantalla | Voz |
|---|---|---|
| 1 | Migas de pastor *sueltas y doradas* · ni una pasta ni pan duro | Migas de pastor sueltas y doradas: ni una pasta, ni pan duro. |
| 2 | Así no · Demasiada agua, *una pasta* | Si te quedan como una pasta, te has pasado con el agua. |
| 3 | El pan · 500 g de pan duro, *en trocitos* | Quinientos gramos de pan duro, en trocitos pequeños. |
| 4 | El truco · Húmedo, *nunca empapado* · 150 ml de agua con sal | Salpícalo con ciento cincuenta mililitros de agua con sal, poco a poco: húmedo, nunca empapado. |
| 5 | El reposo · Tapado, *10 minutos* | Tápalo con un paño, diez minutos. |
| 6 | A la sartén · Chorizo, panceta *y ajos con piel* · 5 ajos · 150 g de cada uno | En aceite de oliva, dora cinco ajos con piel, chorizo y panceta: ciento cincuenta gramos de cada uno. Sácalos y deja ahí su grasa. |
| 7 | En esa grasa · 20 minutos *sin parar de remover* | En esa grasa, el pan: veinte minutos a fuego medio-bajo, sin parar de remover. Así se seca, se suelta y se dora. |
| 8 | Al final · Pimentón, *y fuera del fuego* · 1 cucharadita | Vuelve todo a la sartén, con una cucharadita de pimentón. Remueve y fuera del fuego. |
| 9 | Con uvas frías, *y al centro* | Con uvas frías, y la sartén al centro de la mesa. |

## Técnica
Trazador propio en C++ (`3d/migas.cpp`): motor (luz, ruido, cámara) de `n03_leche_frita`; nuevos, las migas una a una con física de partículas (choques, saltos, caídas), chorizo, panceta, ajos, uvas, sartén, lebrillo, cuchara, hogaza y paño.
`g++ -O3 -march=native -ffast-math -fopenmp 3d/migas.cpp -o build/migas`, `python3 3d/secuencias.py`, `python3 ../plantilla/build.py . --preview`, `bash 3d/montar.sh`. `gen.py` escribe `receta.json`. `build/` no se sube.

## Fuentes (abiertas y leídas)
1. Directo al Paladar, migas del pastor: https://www.directoalpaladar.com/recetario/migas-pastor-receta-humilde-deliciosa-cocina-tradicional-espanola — 300 g de pan, 100 ml de agua, 150 g de chorizo, 150 g de panceta, 5 ajos con piel, ½ cucharadita de pimentón; tapar y reposar 10 minutos; 20 minutos sin parar a fuego medio-bajo; pimentón al final y fuera del fuego.
2. ¡Hola!: https://www.hola.com/cocina/tecnicas-de-cocina/20230131225314/como-hacer-migas — 500 g de pan, 150 g de chorizo, 150 g de panceta, 5 ajos, 1 cucharada de pimentón; humedecer ligeramente y tapar con un paño unos minutos; unos 10 minutos sin dejar de remover; con uvas, huevo frito o sardinas.
3. La Maleta Inquieta: https://lamaletainquieta.com/migas-pastora/ — 500 g de pan, unos 150 ml de agua, 150 g de panceta, 150 g de chorizo, 6 ajos, 100 ml de aceite, 1 cucharadita de pimentón; «sin empaparlo»; toda la noche; 25-30 minutos; con huevo o con uvas frías.
4. Diario de León: https://www.diariodeleon.es/ocio/gastronomia/260811/2093245/cocinero-experto-migas-secreto-mejores-migas-pastor.html — sin pasarse de agua, para que no parezcan gachas; un par de horas; unos 20 minutos sin dejar de remover: el pan pierde humedad, se suelta y se tuesta; el pimentón muy tostado estropea el conjunto.
5. OKDiario: https://okdiario.com/recetas/migas-2517866 — 80-100 ml de agua, 120 (ml) de aceite, unos 20 minutos.
6. Directo al Paladar, migas manchegas: https://www.directoalpaladar.com/recetas-de-carnes-y-aves/como-hacer-migas-manchegas-al-estilo-tradicional-receta — 500 g de pan, 250 ml de agua, una hora y media o dos envueltas en un paño; voltear «hasta que queden sueltas y doraditas»; uvas.
También abiertas: Consumer (https://www.consumer.es/alimentacion/migas-de-pastor.html, versión con sebo y el pan tostado antes) y Directo al Paladar, migas con chorizo («no se trata de encharcarlas»).

De dónde sale cada cifra: 500 g de pan (2, 3 y 6) · 150 ml de agua (3; la 1, en proporción, 167) · 150 g de chorizo y 150 g de panceta (1, 2 y 3) · 5 ajos (1 y 2) · 10 minutos de reposo (1; «unos minutos» en 2) · 20 minutos (1, 4 y 5) · pimentón al final (1 y 2) · uvas (2, 3 y 6).
El porqué: exceso de agua = pasta (4, y «sin empapar» en 3); se seca, se suelta y se dora al remover (1, 3 y 4).

## Lo que no está contrastado
- Ninguna fuente da juntas todas las cantidades: es una combinación de las publicadas. La cucharadita de pimentón es solo de la 3 (½ en la 1, 1 cucharada en la 2). Los 100 ml de aceite, de la 3 (120 en la 5; la 1 usa un par de cucharadas): van solo en el pie, con aviso.
- El reposo va de 10 minutos a toda la noche según la fuente: el vídeo dice 10 y el pie explica que puede ser más.
- Hay fuentes que dejan los ajos en la sartén con el pan (1); aquí se sacan y vuelven al final (2 y 3).
- La 4 cita a un cocinero que hace vídeos: no se le nombra.
- Al decir «Sácalos» (escena 6), en la imagen el chorizo, la panceta y los ajos siguen en la sartén: el gesto de sacarlos no se ve.
- El vídeo no se ha escuchado, solo medido.
