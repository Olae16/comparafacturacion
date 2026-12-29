# P4 · Arroz blanco suelto (reel de PRUEBA, en dibujo)

petición: NINGUNA · distintivo de Navidad: NO · arranque_zoom: SÍ · escena «así no»: NO

## Resultado
- `plato_arroz_blanco.mp4`: **46,1 s**, 1080×1920, 30 fps. **115 palabras**, 9 escenas; voz desde 0,0 s.
- Audio: **−14,2 LUFS**, **pico real −1,8 dBTP**. `medir_voz.py`: `{"margen_db": 18.2, "graves_db": -9.9, "cumple": true}` (remezcla con `remezclar_voz.py . -4 200`, máster incluido).
- `control_cifras.py` → **cumple**: 200 g · 2 dientes y 1 min · 400 ml · 10 min · 5 min, iguales en pantalla y voz, y en el pie. Mirados a ojo: la báscula («200 g») y los relojes («10 min», «5 min»).
- ElevenLabs: **632 caracteres** (`--voz-seca` antes: 632; ninguna toma repetida). Laura López, ajustes de los cortos.
- **No he podido escuchar el audio**: solo hay medidas.
- Rehacerlo sin gastar voz: `python3 gen.py` y `sh hacer.sh` (dibujo en `src/`).

## El plato
- **A · cuenco de barro entero y cuchara que deja caer los granos** (`control/plato_a.png`). **B · el mismo cuenco, más cerca, con un tenedor que ahueca** (`control/plato_b.png`).
- **Ganó la A**: se ven los granos cayendo uno a uno sobre el verde, que es lo que promete el gancho, y el cuenco entero da la escala. En la B caen delante del propio arroz, blanco sobre blanco, y se pierden. La B es la segunda toma del gancho.
- Rehecho antes de animar: los granos salían curvos y tostados (podían parecer larvas), ahora son rectos, finos y blancos; el ajo pareció maíz, pipa y anacardo hasta quedar en lámina dorada; la cuchara subió para que se viera la caída.

Lista de comprobación:
- Volumen y sombras, tres cuartos: cada grano toma la luz según la pendiente de la montaña y echa su sombra. ✔
- Brillos: filo de luz en cada grano, vidriado del barro, acero. ✔
- Textura: granos largos de basmati, uno a uno, en varias capas. ✔
- Interior a la vista: la cucharada levantada. ✔
- Vapor: sí. ✔
- Contraste: blanco sobre barro naranja y verde botella; ajo dorado y laurel. ✔
- Ancho: cuenco de 900 px de 1080, ≈ 83 %. ✔
- A 150 px: se lee arroz (`arranque_150.png`); no parece puré, nieve, sal ni coco. ✔
- ¿Me lo comería? Sí. No se parece a `idea_3errores_arroz` (cuenco azul, fondo marrón, cuchara de madera, perejil, ✓).

## Arranque (arranque_zoom: SÍ)
- Fotograma 0: cuenco de barro en tres cuartos con la montaña de arroz, láminas de ajo dorado y una hoja de laurel; una cuchara de acero levanta una cucharada y caen granos sueltos; vapor. Título «Arroz blanco suelto» y píldora «sin que se pegue».
- Acercamiento de 1,00 a 1,14 hasta 1,3 s; corte a 1,3 s a la toma B; corte a 2,6 s o algo después a la cazuela, con «En cazuela».
- Diferencia media de luminancia: 21,3 (0→1 s), 22,7 (1→2 s), 27,6 (0→2 s).

## Escenas
| # | Pantalla | Voz |
|---|---|---|
| 1 | Arroz blanco *suelto* · sin que se pegue | Arroz blanco suelto, sin que se pegue. En cazuela y sin aparatos. |
| 2 | El arroz · 200 g de basmati, *de grano largo* | Doscientos gramos de arroz basmati, de grano largo, que queda más suelto. |
| 3 | Lávalo · Hasta que el agua *salga clara* | Lávalo hasta que el agua salga clara: así se va el almidón que lo pega. |
| 4 | A la cazuela · Dora el ajo *y rehoga el arroz* · 2 dientes de ajo · 1 minuto | En la cazuela, aceite y dos dientes de ajo. Cuando se doren, el arroz bien escurrido, un minuto. |
| 5 | El agua · 400 ml, *sal y laurel* | Cuatrocientos mililitros de agua, sal y una hoja de laurel. |
| 6 | Al hervir · 10 minutos *tapado, al mínimo* | Cuando hierva, tapa y baja el fuego al mínimo: diez minutos, sin destapar ni remover. Si lo remueves, suelta almidón. |
| 7 | Fuera del fuego · 5 minutos más, *sin destapar* | Apaga y déjalo cinco minutos más, sin destapar: el vapor termina de hacerlo. |
| 8 | Y al final · Ahuécalo *con un tenedor* | Ahuécalo con un tenedor, con suavidad. |
| 9 | Cada grano, *por su lado* | Y a la mesa: cada grano, por su lado. |

Bordes (`control/bordes.txt`, cada 0,5 s): lo que sale del cuadro es a propósito (mangos, grifo, cuenco en la toma B, jarra y tapa al entrar o salir).

## Fuentes (abiertas y leídas)
**Tipo, agua, minutos y reposo**
1. Vozpópuli, arroz basmati: https://www.vozpopuli.com/gastropoli/recetas/como-cocinar-arroz-basmati.html — 100 g de arroz por 200 ml de agua; al hervir, tapar y fuego lento 10 minutos; reposo en el cazo sin destapar (no dice cuánto); tenedor; laurel opcional; lavar hasta que el agua quede clara.
2. Qué!, arroz blanco: https://www.que.es/2026/09/04/truco-arroz-blanco-agua-fria/ — grano largo (basmati, jazmín) para que quede suelto; dos medidas de agua por una de arroz; al hervir, mínimo y 10 minutos sin levantar la tapa ni remover; 5 minutos de reposo tapado: «el vapor termina de cocinar el grano». Cita a cocineros de televisión: no se nombran.
3. OKdiario, basmati: https://okdiario.com/recetas/recetas-arroz-basmati-16759356 — lavar, dos partes de agua por una, 10-12 minutos, no remover, reposo.
4. AARP, basmati: https://www.aarp.org/espanol/cocina/recetas/info-2016/clases-arroz-como-preparar.html — sofreír el arroz con aceite, 10-12 minutos tapado, 5 de reposo (pero 1¼-1½ de agua).

**Sofrito de ajo y laurel**
5. Bon Viveur: https://bonviveur.com/es/recetas/arroz-blanco-casero — ajos dorados en 2 cucharadas de aceite, arroz rehogado, laurel, no remover porque suelta almidón, reposo tapado, airear con un tenedor (con arroz redondo).
6. Qué!, arroz con ajo: https://www.que.es/2026/06/27/arroz-blanco-perfecto-truco-ajo/ — 200 g de arroz, 2 ajos en láminas dorados, arroz 1 minuto en el aceite, 5 minutos de reposo tapado (redondo, 500 ml). Atribuida a cocineros: solo se usan los datos generales.
7. Consumer: https://www.consumer.es/?p=145857 — sofrito de ajo, arroz rehogado, doble de agua, laurel, fuego suave: «blanco, seco y suelto» (con bomba, 20 minutos).
8. Directo al Paladar, basmati: https://www.directoalpaladar.com/recetas-de-arroces/como-hacer-arroz-basmati-para-guarnicion — lavar, rehogar 1 minuto, tapar, 12 minutos.

**Porqués**: lavar quita almidón (1, 2, 3 y Directo al Paladar, https://www.directoalpaladar.com/curso-de-cocina/como-cocinar-arroz-ii) · remover suelta almidón (3, 5, 6 y https://www.que.es/2026/06/22/arroz-esponjoso-trucos-granos-sueltos/) · el reposo lo termina (2, 5, 6).

**Conservación (solo en el pie)**: AESAN, folleto de *Bacillus cereus* (https://www.aesan.gob.es/dam/jcr:42f74eae-c50a-4b56-abca-22c0b76f7561/Intoxicaci%C3%B3n%20y%20toxiinfecci%C3%B3n%20por%20Bacillus%20cereus.pdf) — refrigerar enseguida, no más de 2 horas fuera, recalentar a 74 °C. Consumer (https://www.consumer.es/seguridad-alimentaria/bacillus-cereus-y-arroz.html) — a la nevera en menos de 2 horas (en otro párrafo, menos de una) y recalentar una sola vez.

## Lo que no está contrastado
- Ninguna fuente trae la receta entera: el sofrito de ajo viene de recetas con arroz redondo o bomba (5, 6 y 7) y el agua, los minutos y el reposo, de las de basmati (1 y 2). Con basmati, rehogar el arroz sí está en la 4 y la 8.
- El agua no es unánime: 2 por 1 en la 1, la 2 y la 3; 1½ por 1 en la 4. La 2 habla de medidas (volumen); el dato en gramos y mililitros (100 g por 200 ml) es de la 1.
- Los 5 minutos de reposo son de la 2, la 4 y la 6; la 1 no da cifra y la 3 dice «un par de minutos».
- Las 2 cucharadas de aceite salen de la 5, que son para 300 g (la 6 pone 4 para 200 g): van solo en el pie.
- «4 guarniciones» es un cálculo mío: 50 g de arroz crudo por persona.
- Hay fuentes que no lavan el arroz (la 6, con redondo). Para basmati, las cuatro de arroz basmati lo lavan.

## Lo más flojo del dibujo
- La jarra es más esquemática que el resto y el agua dentro de la cazuela, plana.
- El arroz no se hunde donde entra el tenedor.
