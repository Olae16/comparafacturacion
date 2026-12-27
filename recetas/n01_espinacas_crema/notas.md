# Espinacas a la crema gratinadas · n01, reel del feed (formato corto)

Tipo: CLÁSICO, sin variación y sin ninguna petición (ni en voz, ni en pantalla, ni en el pie). arranque_zoom: NO.

## Resultado
`n01_espinacas_crema.mp4`: **49,3 s**, 1080×1920, 30 fps, 9 escenas, **125 palabras**. ElevenLabs: **765 caracteres** (Laura López, 0.45 / 0.3 / 1.1):
710 del guion y 55 de regenerar la frase 8, para no pasar de 125 palabras. Música: `plantilla/music.py` (marimba, 102 bpm), volumen 0,20.
**−14,1 LUFS, pico real −1,9 dBTP**.

medir_voz: `{"margen_db": 21.5, "graves_db": -8.2, "cumple": true}`. La mezcla normal no cumplía en graves (−5,4); se remezcló con
`python3 remezclar_voz.py . -4 200 build/rem.mp4 -7`, que ya incluye el máster.

control_cifras:
```
== n01_espinacas_crema
  3. pantalla: 1 kg, 5 min | voz: 1 kg, 5 min
  5. pantalla: 50 g | voz: 50 g, 50 g
  6. pantalla: 500 ml | voz: 500 ml
  7. pantalla: 50 g | voz: 50 g
  8. pantalla: 5 min | voz: 5 min
  aviso · números en los dibujos (custom.js), míralos: 50 g, 500 ml
  → cumple
```
Los dibujos no llevan ningún número: los del aviso son los de los subtítulos.

## El plato
- **A · la cazuela de barro con la costra rota** (`control/plato_a.png`): la cuchara levanta hojas verdes, crema y un trozo de costra, con hilos de queso.
- **B · la ración servida en plato** (`control/plato_b.png`), con la costra encima.
- **Ganó la A**: enseña a la vez costra, crema, hojas e hilos, y a 150 px se reconocen cazuela, gratinado y verde. La B se usa como segundo
  plano del gancho.
- Rehecho antes de animar: las hojas parecían ensalada cruda (más arrugadas, más oscuras y napadas de crema); en el plato la costra parecían
  galletas sueltas (ahora es una sola lámina que se amolda al montón); la crema tiraba a gris (más cálida); la cucharada era casi todo crema.

Lista de comprobación:
- Volumen y sombras, tres cuartos: 3D propio con luz, sombra y oclusión calculadas. ✔
- Brillos: grasa de la costra, hojas húmedas, barro vidriado y cuchara. ✔
- Textura: burbujas y zonas tostadas del queso; hojas con nervio, rabillo y arrugas. ✔
- Interior a la vista: hueco en la costra y cucharada. ✔
- Caliente: vapor e hilos de queso. ✔
- Contraste: verde, dorado y barro sobre azul petróleo. ✔
- Ancho: la cazuela con sus asas ocupa ≈ 85 %; el mango de la cuchara sale por la derecha, a propósito. ✔
- 150 px (`arranque_150.png`): se reconocen la cazuela, la costra dorada y el verde. ✔
- ¿Me lo comería? Sí. El mismo modelo en el arranque y en el cierre.

## Técnica
Trazador de rayos propio en C++ (`3d/espinacas.cpp`): parte del motor de `n01_pastel_patata` (luz, ruido, material de la costra); cazuela, hojas,
crema, cuchara y demás escenas son nuevas. Secuencias: `3d/secuencias.py`; montaje: `custom.js`; vídeo: `3d/montar.sh`.
`g++ -O3 -march=native -ffast-math -fopenmp 3d/espinacas.cpp -o build/espinacas` y `python3 3d/secuencias.py` (unos 35 min; `build/` no se sube).
`gen.py` escribe `receta.json`.

## Arranque
Fotograma 0: la cuchara, ya cargada, saliendo del hueco de la costra, con hilos de queso; «Espinacas a la crema *gratinadas*» y «cremosas, no aguadas».
Sin acercamiento de cámara: el movimiento es de la cuchara y del vapor. Corte a 0,95 s a la ración servida, a 1,95 s
al hueco de la cazuela, de cerca, y a 3,3 s otra vez a la cuchara (en los dos planos de en medio la cámara gira un poco alrededor del plato, sin acercarse).
Diferencia media de luminancia: 41,3 (0→1 s), 36,0 (1→2 s), 34,8 (0→2 s).

Bordes (`control/bordes.txt`, cada 0,5 s): por los lados solo salen, a propósito, mangos y el plato en el primer plano.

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
- El vídeo no se ha escuchado, solo medido.
