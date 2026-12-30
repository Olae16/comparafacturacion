# Rabo de toro estofado · n05 (feed, LARGO)

variación: 3 · «ASÍ NO, ASÍ SÍ» · petición: SEGUIR · arranque_zoom: SÍ

La petición va una vez en la voz («Síguenos: la de mañana, torrijas con el roscón que sobra») y una en la pantalla, al cierre. En el pie, una línea sin «mañana».

## Resultado
- `n05_rabo_toro.mp4`: **83,7 s**, 1080×1920, 30 fps. **225 palabras**, 12 escenas; voz desde 0,0 s.
- Audio: **−14,1 LUFS**, **pico real −1,8 dBTP**. Música `plantilla/music.py` (pluck, 92 bpm), volumen 0,20. Mezcla con `remezclar_voz.py . -5 200`.
- medir_voz: `{"margen_db": 18.5, "graves_db": -9.9, "cumple": true}`
- control_cifras: **cumple**.
  ```
  4. pantalla: 0.5, 4 persona | voz: 4 persona, 0.5
  5. pantalla: 2, 1, 3, 4 | voz: 2, 3, 4
  6. pantalla: 750 ml, 500 ml | voz: 750 ml, 500 ml, 2
  9. pantalla: 3 h | voz: 3 h
  aviso · escena 5: sin unidad, pantalla 1, 2, 3, 4 y voz 2, 3, 4
  ```
- ElevenLabs: **1.392 caracteres** gastados (1.190 del guion + 80 al rehacer la toma 11 + 122 al rehacer la toma 6). El guion final tiene 1.198. No he podido escuchar la voz: solo hay medidas.
- Control de cifras, avisos: en la escena 5 la voz dice «un puerro» y la píldora «1 puerro»; es lo mismo. En los dibujos solo hay un número, el reloj «3 horas».

## Fuentes (abiertas y leídas)
1. El Aderezo, rabo de toro tradicional (4 personas): 1,5 kg en rodajas, 1 cebolla grande, 1 puerro, 3 zanahorias, 2 ajos, 750 ml de vino tinto, 500 ml de caldo, 2 hojas de laurel, harina; dorar por tandas; desespumar, tapar y fuego al mínimo, «apenas temblar, nunca borbotear», unas 3 horas; pasar la salsa; está cuando se desprende del hueso. Colágeno que se hace gelatina. Olla exprés, 1 hora. Es la base. https://www.eladerezo.com/recetas/receta-rabo-de-toro.html
2. La cocina de Rebeca (4 personas): 1,5 kg, 750 ml de vino tinto, 2 cebollas, 3 zanahorias, 2 puerros, 2 hojas de laurel, harina; tapado a fuego medio-bajo unas 3 horas; olla exprés 45–60 min; patatas fritas de guarnición; la grasa se retira en frío. http://www.lacocinaderebeca.es/2018/06/rabo-toro-estofado-vino.html
3. Carnicería Víctor Salvo: 1,5 kg de rabo de toro o vaca, 2 cebollas, 3 zanahorias, 1 puerro, 6 ajos, ½ litro de caldo, 3 vasos de vino tinto; se tritura la salsa; 3,5–4 h; mucho colágeno que con cocción lenta se hace gelatina, «la carne queda melosa y la salsa, espesa»; si se resiste, más tiempo. https://carniceriavictorsalvo.com/blogs/recetas/receta-rabo-de-toro
4. Gallina Blanca, rabo de toro a la cordobesa: 3 zanahorias, 4 ajos; dorar por tandas: «si llenas la olla de golpe, la carne suelta agua y se cuece en vez de dorarse»; 3 h en cazuela a fuego mínimo, 45–50 min en olla rápida; triturar la verdura es opcional; último hervor «ligada y brillante». https://www.gallinablanca.es/receta/rabo-de-toro/
5. El Español, carnes de guiso: dorar por tandas, porque amontonada la humedad dificulta el dorado; el dorado da sabor y no encierra los jugos; hervor suave. https://www.elespanol.com/mujer/estilo-vida/20261119/marta-morales-carnicera-guiso-carne-quede-tierno-sabroso-no-uses-entrecot-filetes-mejor-rabo-espaldilla/1003744456021_30.html
6. The Old Kiwi: no dorar bien es de los fallos más frecuentes y afecta al sabor; 3–4 h en olla tradicional, 45–60 min en exprés. https://theoldkiwi.es/tiempo-de-coccion-del-rabo-de-toro-en-olla-express/

- **El error** (todo de golpe) lo sostienen la 4 y la 5; que el dorado da el sabor, la 1, la 5 y la 6.
- **El porqué** (colágeno → gelatina con fuego suave y tiempo), la 1, la 3 y la 5.

## Lo que no está contrastado del todo, y cómo quedó
- **Tiempo**: 3 h en la 1, la 2 y la 4; la 3 pide 3,5–4 h. El vídeo y el pie dicen que manda el hueso, no el reloj.
- **Caldo**: 500 ml en la 1 y la 3; la 2 cubre con agua.
- **Ajos**: 2, 4 y 6 según la fuente; se usan 4 (la 4).
- **Apartar unas zanahorias** antes de triturar es una decisión nuestra para dar color al plato; no sale de las fuentes.
- Que se «gana» antes del vino es una forma de hablar: lo que dicen las fuentes es que el dorado aporta sabor y color a la salsa.
- No se usa el pimiento, el jengibre ni el tomate que llevan algunas. No se dice que dorar «selle los jugos», porque la 1 y la 5 lo desmienten.
- Hay recetas atribuidas a un chef conocido (Las recetas de MJ, Mi gran diversión): apuntadas aquí y no usadas.

## El plato
- **A · cazuela baja esmaltada en crema con filo azul** (`control/plato_a.png`): cuatro rodajas con su vértebra; el tenedor levanta un gajo de la de delante.
- **B · tres rodajas en plato blanco de ala ancha** (`control/plato_b.png`).
- **Ganó la A**: llena de comida, con más salsa a la vista y más color (zanahoria, patata, laurel); a 150 px las cuatro vértebras blancas dicen «rabo» al momento. En la B el ala blanca vacía se lleva la mirada.
- Rehecho antes de animar: tabiques rectos que hacían porciones de tarta (ahora serpentean y los gajos son desiguales), pared como corteza de árbol, bocado como una fregona, vértebra en estrella y el hilo de salsa como una pajita.

Lista de comprobación:
- Volumen y sombras, tres cuartos ✔ (luz de arriba a la izquierda en todas las piezas)
- Brillos: barniz con forma en cada gajo, salsa, esmalte ✔ · Textura: grano de la carne cortada a través, fibras a lo largo en la pared y en las hebras ✔
- Interior a la vista: gajo arrancado y hueco deshilachado ✔ · Vapor, gotas e hilo de salsa ✔
- Contraste: naranja, dorado y verde; crema y azul sobre verde petróleo, contrario del rojo ✔
- Ancho: la boca ocupa ≈ 88 %; con las asas llega a los bordes. Algo más de lo pedido (80–85 %).
- A 150 px se reconoce ✔ (`arranque_150.png`) · ¿Me lo comería?: sí.
- El mismo plato, con el mismo dibujo, en arranque y cierre ✔ (en el cierre, las patatas caen al nombrarlas)
- Lo más flojo: las hebras sueltas del hueco, en el primer plano, tiran un poco a cordel.

## Arranque
- **Fotograma 0** (`arranque.png`): la cazuela con las rodajas; el tenedor ya ha levantado un gajo, las hebras se estiran y cae la salsa.
- Acercamiento desde el fotograma 0 y **primer corte a 1,3 s**, a un primer plano de las hebras.
- Diferencia media de luminancia: 13,0 (0→1), 30,2 (1→2), 30,8 (0→2). El segundo más tranquilo es el 45,5 (la rodaja cruda en el plato, con el colágeno encendiéndose).

## Escenas
| # | s | Pantalla | Voz |
|---|---|---|---|
| 1 | 0.0 | Recetas de Navidad · Se gana antes de echar el vino · rabo de toro estofado | Este rabo de toro se gana antes de echar el vino. ¿Sabes cuándo? |
| 2 | 3.6 | Así no · Toda la carne de golpe | Así no: toda la carne de golpe. Suelta agua, y en vez de dorarse, se cuece. |
| 3 | 9.3 | Así sí · Por tandas y con sitio | Así sí: por tandas, con sitio, hasta que quede bien tostada. De ahí sale el sabor de la salsa. |
| 4 | 15.9 | La carne · Kilo y medio, en rodajas · 4 personas · toro o vaca | Para cuatro personas, kilo y medio de rabo en rodajas, de toro o de vaca. Sal, pimienta y un poco de harina. |
| 5 | 23.2 | El sofrito · En ese aceite, la verdura · 2 cebollas · 1 puerro · 3 zanahorias · 4 ajos | Dórala y sácala. En ese mismo aceite, dos cebollas, un puerro, tres zanahorias y cuatro ajos, hasta que estén blandos. |
| 6 | 32.4 | El líquido · Vino, caldo y laurel · 750 ml de vino · 500 ml de caldo | Vuelve la carne, con setecientos cincuenta mililitros de vino tinto, quinientos mililitros de caldo y dos hojas de laurel. |
| 7 | 40.1 | ¿Por qué tantas horas? | Y ahora, lo que no admite prisas. ¿Por qué tantas horas? |
| 8 | 43.7 | El porqué · El colágeno se hace gelatina | Porque el rabo tiene mucho colágeno. A fuego suave y con tiempo, se hace gelatina: la carne queda melosa y la salsa coge cuerpo. |
| 9 | 53.0 | El paso clave · 3 horas, que solo tiemble | Cuando hierva, quita la espuma, tapa y baja el fuego al mínimo: tres horas. Que tiemble, sin borbotones. |
| 10 | 59.8 | El punto · Manda el hueso, no el reloj | ¿Cómo sabes que está? Tira de la carne con un tenedor. Si se separa del hueso sin esfuerzo, lista. Si se resiste, más tiempo. |
| 11 | 68.3 | La salsa · Tritura y que brille | Saca la carne y unas zanahorias, y tritura lo demás. Un último hervor, y brilla. |
| 12 | 74.1 | Se suelta sola del hueso · Síguenos: torrijas con el roscón que sobra | Y así llega a la mesa: melosa, con su salsa y unas patatas fritas. Síguenos: la de mañana, torrijas con el roscón que sobra. |


## Bordes y textos
- `control/bordes_cada_0.5s.jpg` y `control/bordes.txt`. Lo que cae o sube se desvanece por debajo del título y de la píldora.
- El subtítulo tapa parte del fogón y, en «El punto», el filo de abajo de la cazuela; nunca la comida.
- Los saltos que marca `bordes.txt` a izquierda y derecha son las asas, la tabla y la cazuela, que llegan al borde del cuadro.

## Archivos
Dibujo en canvas 2D dentro del motor de `plantilla/`, sin 3D, sin imágenes externas y sin más pago que ElevenLabs. Las rodajas, el gajo, la cazuela, la patata y el plato son nuevos; los útiles de sombreado, la tabla, el fuego y otros utensilios vienen de `n03_codillo_dib` (recoloreados).
`gen.py` → `receta.json`; `src/*.js` → `montar.sh` → `custom.js`; `node render.cjs 4`; `sh final.sh`; `node control.cjs`.
