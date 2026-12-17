# Salsa rosa y cóctel de gambas — prueba de gancho (reels de prueba)

Cuatro variantes del reel del feed (formato corto) para reels de prueba. Las ve gente que no sigue la cuenta y pueden
salir cualquier día: sin fechas, sin «Día N», sin «mañana», sin «Nochebuena». **Idénticas desde la escena 2**; solo
cambia el paquete del gancho: rótulo, frase de voz, plano y acción de la escena 1. No se ha tocado nada fuera de esta
subcarpeta. Método y código: los de `extra21_rape_alangostado/prueba_gancho/` (y el coulant).

| | Feed | A · sensorial | B · error | C · cifra | D · pregunta |
|---|---|---|---|---|---|
| Fichero | `../dia22_salsa_rosa_coctel.mp4` | `salsarosa_A.mp4` | `salsarosa_B.mp4` | `salsarosa_C.mp4` | `salsarosa_D.mp4` |
| Distintivo | «Día 22 · 24 recetas de Navidad» | «Recetas de Navidad» | ídem | ídem | ídem |
| Rótulo | Salsa rosa / *sin sabor a bote* | **Cremosa, espesa / *y bien fría*** | **El error que la deja / *sabiendo a kétchup*** | **200 g de mayonesa, / *solo 2 de kétchup*** | **¿Le pones / *naranja*?** |
| Píldora | y cóctel de gambas | salsa rosa y cóctel de gambas | ídem | ídem | ídem |
| Voz | «La salsa rosa que no sabe a bote.» | «Cremosa, espesa, y bien fría.» | «El error que la deja sabiendo a kétchup.» | «Doscientos de mayonesa, y solo dos de kétchup.» | «¿Le pones naranja a la salsa rosa?» |
| Voz desde | 0,00 s | 0,00 | 0,00 | 0,00 | 0,00 |
| Primer corte | 2,06 s | **2,79 s** | **2,55 s** | **2,95 s** | **2,19 s** |
| Duración | 47,83 s | **47,43 s** | **47,21 s** | **47,60 s** | **46,83 s** |
| LUFS / pico real | −14,1 / −1,9 | **−14,0 / −1,9** | **−14,1 / −1,9** | **−14,0 / −1,9** | **−14,1 / −1,9** |

Nadie nombrado en ningún arranque. Solo D lleva pregunta (rótulo, voz y pie).

## Por qué estos ganchos (lo que sostiene la receta)

- **A:** el pie del feed pide «mayonesa bien espesa» (con varillas no se corta) y «Sirve frío»; la salsa es una emulsión
  cremosa. No uso «dulce/ácido», que dice la escena 2, para que la escena 2 no lo repita y favorezca a A.
- **B:** el error que nombra la receta (escena 3 «El error» y pie): pasarse de kétchup, «solo sabe a kétchup». B lo adelanta,
  como el rape adelantaba «duro».
- **C:** la proporción de la receta: 200 g de mayonesa y 2 cucharadas de kétchup (escenas 4 y 5, pie).
- **D:** pregunta sobre un ingrediente que la receta lleva (2 cucharadas de zumo de naranja, escena 7). No pregunto por «el
  secreto», porque la escena 2 lo contesta literalmente («El secreto es el equilibrio…») y la favorecería.

## Primeros 3 s: cuatro planos distintos (retoque tras la revisión)

La revisión devolvió que A, C y D arrancaban casi con el mismo plano: la misma copa, el mismo encuadre y el mismo
ángulo. Se han rehecho **solo los planos de arranque** (`fuente/gancho_extra.js`, `ILL.copaG`). Rótulos, voces, efectos y
todo desde la escena 2 siguen igual, y el primer corte y la duración no cambian. En A, B y D el dibujo se funde a
transparente por arriba (y≈600–660, bajo el título) y por abajo (≈1440–1550, sobre la píldora). Así no cruza ningún texto.

- **A · macro:** el montón de salsa rosa llena el encuadre (≈920 × 640 px): cúpula con degradado de volumen, surcos de
  salsa espesa, un rizo, brillos y puntitos de cebollino. Detrás asoman lechuga y dos gambas. Una gamba grande (×2,6)
  **baja y se moja** (0–0,75 s), recortada por la superficie, con anillos en la salsa, y **sale cubierta** de salsa, con
  una gota que cae (1,0–1,9 s). La cámara se acerca de ×1,00 a ×1,05 con un giro de +1,5° a −1,5°.
- **B · picado cenital:** la copa vista **desde arriba**, un círculo de 840 px: cristal, lechuga, 14 gambas en corona
  (4 colgando del borde), un gajo de limón y la salsa en el centro con espiral y brillo. El plato gira de −8° a +8°. La
  **cuchara**, vista desde arriba, **se hunde** en la salsa (0–0,8 s), con la salsa tapando el cazo y anillos alrededor, y
  sale **llena de salsa espesa** (1,05–1,95 s), dejando un hueco y soltando una gota.
- **C · lateral bajo:** la **copa entera y grande** (×1,2, 860 px de ancho), con el borde aplanado (ry 16 en vez de 74) como
  vista a ras de mesa, y la línea de la mesa bajo el pie. **Gambas colgando del borde** por delante (tres fijas más las
  dos de los lados); una más cae (0,1–0,95 s) y se engancha con rebote. Paneo de −12 a +6 px y subida de 30 px, sin zoom
  (con zoom, las gambas colgadas tocaban el borde).
- **D · primer plano de la naranja:** **media naranja** grande (×2,45, ≈540 px) con el corte hacia abajo, que **se
  exprime**: se aplasta y se ensancha a pulsos y se tuerce. Cae un chorrito de zumo, hay **14 gotas** en el aire (ya en el
  fotograma 0), salpicaduras a los lados y anillos en la salsa. Debajo, la parte de arriba de la copa (salsa, gambas y el
  gajo de **naranja** en el borde) se funde por abajo. La cámara se acerca de ×1,00 a ×1,05.

Lo que se ve en el **fotograma 0** (también la miniatura):
A, el montón de salsa brillante con la gamba encima, a punto de mojarse.
B, la copa redonda desde arriba con la cuchara vacía sobre la salsa.
C, la copa entera de lado con las gambas colgando.
D, la media naranja grande goteando sobre la copa.

Diferencia media entre los fotogramas 0 de cada par (0–255; `control/control.json`, «dif_fotograma0_entre_variantes»):
AB 29,7 · AC 39,2 · AD 33,7 · BC 30,7 · BD 35,8 · CD 36,9. Antes del retoque: AB 21,2 · AC 22,4 · **AD 18,8** · BC 19,8 ·
BD 21,3 · CD 22,3. Estas cifras incluyen el título y el fondo, que son iguales en las cuatro.
Diferencia entre fotogramas: 0→1 s A 12,5 · B 18,3 · C 13,7 · D 9,4 (feed 12,9); 1→2 s A 5,5 · B 14,0 · C 9,8 · D 6,0
(feed 8,5). Los fotogramas 0, 1 y 2 son distintos en las cuatro (`control/tira_0_3s.jpg`: de 0 a 3 s cada 0,5 s, A, B, C y D
en columnas).

## Escena 2 y siguientes (iguales en A–D)

- **Escena 2: la del feed, sin regenerar** («Salsa rosa casera. El secreto es el equilibrio: dulce, ácido y un toque de
  alcohol.»). Neutra: no dice cremosa/espesa/fría (A), ni error ni kétchup (B), ni cifras (C), ni naranja ni pregunta (D).
- **Escena 9:** chip «gambas: el punto del día 3» → «gambas en su punto»; en la voz se **recortó** «como el día tres» de la
  toma del feed (ffmpeg, corte en las pausas 3,84 s y 4,95 s con fundido de 30 ms; `fuente/voz_comun/09.*`). 0 caracteres.
- **Cierre:** «Guárdala para Nochebuena» → «Guárdala para la próxima cena»; «Mañana, el día 23» → «Recetas de Navidad». La voz
  («Guarda el vídeo: las cantidades, en la descripción.») ya no tenía fechas.
- Bordes (cada 0,5 s, banda de 24 px, fondo = mediana de 15 fotogramas del feed): tras el retoque, máximo A 0,37 % · B 0,36 % ·
  C 0,38 % · D 0,36 %, el mismo nivel que el feed (0,37 %, por las burbujas del fondo). En la primera pasada del retoque, A
  tocaba el borde derecho (3,1 % a 2,5 s, por el zoom de ×1,07 y el giro) y C también (4,5 % a 3 s, por el paneo y el zoom).
  Se estrechó el montón de A y se dejó en ×1,05. En C se quitó el zoom y se acortó el paneo (0,54 % → 0,38 %).
- Masterizado: copia literal de `dia19_merluza_salsa_verde/master.py`.

## Voz (ElevenLabs)

- Laura López (`yiWEefwu5z3DQCM79clN`), `eleven_multilingual_v2`, los ajustes del feed.
- **Voz seca antes de gastar** (`construir.py X … --voz-seca`): A 29, B 40, C 46, D 34 = **149**.
- **Gastados: 149** (una toma por frase, ninguna descartada). Objetivo ≤ 150: cumplido. Escena 2: 0 (no se regeneró).
- C cortaba a 3,10 s: su toma se aceleró ×1,07 (atempo, sin cambiar el tono) → corte a 2,95 s. 0 caracteres.

## Miniaturas (fotograma 0 sin texto, 150 px), rehechas en el retoque

- `miniatura_A.png`: el montón de salsa rosa llena media miniatura. Es la que más hambre da: se ve brillo y textura.
- `miniatura_B.png`: un círculo verde con corona de gambas y la salsa en el centro. Se lee como «cóctel visto desde
  arriba»; la cuchara se ve. Antes era la más floja; ahora es la más distinta.
- `miniatura_C.png`: la copa entera de lado, con gambas por todo el borde. Se reconoce al instante como cóctel de gambas.
- `miniatura_D.png`: la naranja arriba y la copa abajo. Se entiende «naranja sobre salsa rosa», aunque la copa queda más
  pequeña que en A y C.

## Pies

`pie_A..D.txt` (880–902 caracteres): gancho + una línea; ingredientes con las cantidades del pie del feed; 5 pasos; «Guarda
la receta para la próxima cena»; los 5 hashtags del feed. Sin fechas ni «día 3»; solo D con pregunta.

## Cómo se reconstruye

```bash
cd recetas/dia22_salsa_rosa_coctel/prueba_gancho
python3 fuente/construir.py A /ruta/trabajo_A --voz-seca
python3 fuente/construir.py A /ruta/trabajo_A          # reutiliza fuente/voz_A/01 (no gasta)
cp /ruta/trabajo_A/dia22_salsa_rosa_coctel.mp4 salsarosa_A.mp4
node fuente/miniatura.cjs /ruta/trabajo_A/build/data.json $PWD/miniatura_A.png
python3 fuente/control.py control   # también control/tira_0_3s.jpg
```

## Pendiente

Nada pendiente. El retoque de los arranques (A, B, C y D vueltos a renderizar con `master.py`, miniaturas, bordes y
`control/tira_0_3s.jpg`) está hecho antes de la hora de corte. Voz nueva: **0 caracteres** (se reutilizan
`fuente/voz_A..D/01` y `voz_comun/09`).
