# Leche frita con ½ litro de leche · n03, reel del feed (formato corto)

Tipo: variación 5, CIFRA EN EL TÍTULO («½ litro de leche») + petición SEGUIR (una vez, en voz y pantalla, al cierre). arranque_zoom: NO.
Por qué «½ litro» y no «N ingredientes»: contados con rebozar, freír y espolvorear salen 8 o 9 según se cuente la canela (en rama y molida); la leche no admite dudas.

## Resultado
`n03_leche_frita.mp4`: **48,2 s**, 1080×1920, 30 fps, 10 escenas, **125 palabras**. ElevenLabs: **676 caracteres** (Laura López, 0.45 / 0.3 / 1.1), sin regenerar tomas.
Música: `plantilla/music.py` (marimba, 100 bpm), volumen 0,20. **−14,1 LUFS, pico real −1,9 dBTP**.
Remezcla: `python3 remezclar_voz.py . -4 200 build/fin.mp4 -7` (incluye el máster del día 19).

medir_voz: `{"margen_db": 19.2, "graves_db": -9.4, "cumple": true}`

control_cifras:
```
== n03_leche_frita
  1. pantalla: 0.5 l | voz: 0.5 l
  3. pantalla: 70 g | voz: 70 g
  4. pantalla: 50 g | voz: 50 g
  5. pantalla: 4 h | voz: 4 h
  8. pantalla: — | voz: 2
  aviso · números en los dibujos (custom.js), míralos: 50 g, 70 g
  → cumple
```
Los números del aviso son los de los subtítulos. El único dibujo con cifra es el reloj de la nevera: avanza de 12 a 4, 4 horas. El «2» de la escena 8 es «los dos lados».

## El plato
- **A · tres porciones enteras y una abierta, con la cuchara levantando un bocado** (`control/plato_a.png`).
- **B · torre con la de arriba partida, sin cuchara, cámara más baja** (`control/plato_b.png`).
- **Ganó la A**: enseña a la vez costra, azúcar y crema que cede, y la cuchara explica que es blando; a 150 px se lee la crema en dos sitios. La B es el segundo plano del gancho.
- Rehecho antes de animar: la crema parecía nube o queso (ahora marfil, con brillo, el hueco de la cuchara y una lengua que cae al plato); el azúcar eran bolitas
  (ahora cristales angulosos); la costra parecía mármol (dorado frito, con motas de canela); las porciones eran cubos (más planas).

Lista de comprobación:
- Volumen y sombras, tres cuartos: 3D propio con luz, sombra y oclusión calculadas. ✔
- Brillos: crema húmeda, costra frita, cristales de azúcar, cuchara. ✔
- Textura: grano de azúcar, motas de canela, costra irregular. ✔
- Interior a la vista: corte y cucharada. ✔
- Caliente: vapor suave; el azúcar cae y brilla. ✔
- Contraste: dorado y marfil sobre loza blanca y azul, fondo añil. ✔
- Ancho: el plato ocupa ≈ 85 %; el mango sale por la derecha, a propósito. ✔
- 150 px (`arranque_150.png`): se reconocen las porciones doradas, la crema y la cuchara. ✔
- ¿Me lo comería? Sí. El mismo modelo en el arranque y en el cierre.

## Arranque
Fotograma 0: la cuchara, ya cargada, subiendo sobre el plato mientras cae azúcar; «Leche frita *con ½ litro de leche*» y «costra fina, pura crema».
Sin acercamiento de cámara: se mueven la cuchara, la crema (tiembla), el azúcar y el vapor. Cortes a 0,95 s (torre), 1,95 s (interior de cerca, la cámara solo gira) y 3,7 s (cuchara).
Diferencia media de luminancia: 17,0 (0→1 s), 29,8 (1→2 s), 33,5 (0→2 s).
Bordes (`control/bordes.txt`, cada 0,5 s): por los lados solo salen, a propósito, los mangos y el plato en el primer plano.

## Escenas
| # | Pantalla | Voz |
|---|---|---|
| 1 | Recetas de Navidad · Leche frita *con ½ litro de leche* · costra fina, pura crema | Leche frita con medio litro de leche: costra fina por fuera y pura crema por dentro. |
| 2 | Así no · Crema floja, *se rompe* | Si se te rompe, a la crema le faltó espesar o enfriar. |
| 3 | La leche · Con canela *y limón* · 70 g de azúcar | Calienta la leche con canela en rama, piel de limón y setenta gramos de azúcar. Guarda un vasito en frío. |
| 4 | El truco · Que espese *de verdad* · 50 g de maicena | En ese vasito, disuelve cincuenta gramos de maicena, échala al cazo y remueve a fuego suave hasta que espese mucho. |
| 5 | A la nevera · Mínimo 4 horas *de frío* | A una fuente, tapada, y a la nevera: cuatro horas como mínimo. |
| 6 | El corte · En rectángulos | Bien fría, córtala en rectángulos. |
| 7 | El rebozado · Harina *y huevo* | Pásalos por harina y por huevo batido. |
| 8 | A la sartén · Hasta que *se doren* | Fríelos en aceite caliente hasta que se doren por los dos lados. |
| 9 | Aún calientes · Azúcar *y canela* | Y, aún calientes, azúcar y canela por encima. |
| 10 | Mira cómo *tiembla* · Síguenos: la de mañana, un potaje de cuchara | Mira cómo tiembla por dentro. Síguenos: la de mañana, un potaje de cuchara. |

## Técnica
Trazador propio en C++ (`3d/leche.cpp`): motor (luz, ruido, cámara) de `n01_pastel_patata` y `n01_espinacas_crema`; porciones, crema, plato, fuente, vasito, rebozado y sartén son nuevos.
`g++ -O3 -march=native -ffast-math -fopenmp 3d/leche.cpp -o build/leche`, `python3 3d/secuencias.py` (unos 17 min; `build/` no se sube), `bash 3d/montar.sh`. `gen.py` escribe `receta.json`.

## Fuentes (abiertas y leídas)
1. ¡Hola!: https://www.hola.com/cocina/tecnicas-de-cocina/20230330229107/como-hacer-leche-frita-trucos/ — 0,75 l + 1 vaso de leche, 80 g de harina de maíz, 100 g de azúcar, 2 huevos; 4 horas de nevera; harina y huevo; frío «para que la leche se cuaje y se pueda manipular bien al freírla».
2. Qué!: https://www.que.es/2026/08/29/receta-leche-frita-cremosa/ — 1 l, 100 g de maicena, 90 g de azúcar; espesar mucho; toda la noche; «si retiras la crema antes de tiempo, al cortarla se desmoronará»; el frío «da estabilidad al rebozado». La misma receta en Diario de León: https://www.diariodeleon.es/ocio/gastronomia/260828/2095515/leche-frita-receta-tradicional.html
3. Invitado de Invierno: https://invitadoinvierno.com/leche-frita-casera — 1 l, 50 g de harina + 50 g de maicena, 200 g de azúcar; «espesita, para que una vez fría se pueda cortar sin que se desbarate».
4. OKDiario: https://okdiario.com/recetas/leche-frita-2020466 — 800 ml, 80 g de harina, 90 g de azúcar; nevera «al menos 4 horas»; cuchillo mojado.
5. Directo al Paladar: https://www.directoalpaladar.com/postres/leche-frita-casera-receta-tradicional-facil-rapida-postre-espanol — 400 ml, 35 g de maicena, 80 g de azúcar, 2 huevos, 8 porciones; mínimo 4 horas.
6. Fairtrade Ibérica: https://www.fairtrade.net/iberica-es/actualidad/recetas/leche-frita.html — 1 l, 120 g de maicena; 6 horas o toda la noche.
7. Merca2: https://www.merca2.es/2021/12/26/receta-leche-frita-casera-509719/3/ — reservar parte de la leche fría para la maicena; mínimo 3 horas.

De dónde sale cada cifra: 50 g de maicena por ½ litro (2: 50; 1: unos 45-50; 6: 60; 5: 44) · 70 g de azúcar, punto medio (2: 45; 4: 56; 1: unos 57-67; 5 y 3: 100) · 4 horas (1, 4 y 5).
El porqué (espesa y fría para que no se rompa): 2 y 3 para el corte; 1 y 2 para el frío y la fritura.

## Lo que no está contrastado
- Los 70 g de azúcar exactos no están en ninguna fuente: es un valor intermedio de los publicados. Ninguna da la receta entera con estas cantidades juntas.
- «Unas 8 porciones»: solo la 5 (con 400 ml). En el vídeo se corta en 8.
- Una versión de la dirección de Directo al Paladar atribuye el truco de infusionar a un cocinero de televisión (el texto de la página no lo nombra). No se nombra a nadie, y el reposo tapado de un cuarto de hora, que va solo en el pie, está también en 1 y 4.
- La voz dice «crema», no «bechamel», y «maicena» como nombre común de la harina de maíz.
- El vídeo no se ha escuchado, solo medido.
- «La de mañana, un potaje de cuchara» viene del encargo: solo vale si se publica en ese orden.
