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

## Primeros 3 s (los cuatro con la copa TERMINADA, modo «final» del feed: lechuga, gambas brillantes, salsa rosa cremosa)

El feed arranca con la cuchara vertiendo salsa y una gamba que cae sobre la salsa.
- **A:** macro (×1,10 → ×1,15, giro leve): una gamba grande baja, **se moja** en la salsa (0–0,75 s) y sale cubierta de
  salsa, con una gota (1,0–1,9 s).
- **B:** copa **inclinada** (−7° → −4°): una **cuchara** vacía se hunde en la salsa (0–0,8 s) y sale con una cucharada espesa
  y una gota (1,05–1,95 s).
- **C:** **travelling lateral** (de +60 px a −10 px, ×1,00 → ×1,07, giro 5° → 1°): una gamba grande baja y **se cuelga del
  borde**, delante, con rebote (0,15–1,35 s).
- **D:** **media naranja** encima que gotea zumo sobre la salsa (5 gotas, 0,1–1,4 s) y se va; el gajo de limón del borde pasa
  a ser **de naranja** y entra por la izquierda (0,9–1,6 s); ×1,14 → ×1,04 con giro −3° → 3°.

Diferencia media entre fotogramas (0–255, `control/control.json`): 0→1 s A 14,3 · B 12,6 · C 13,7 · D 9,7 (feed 12,9);
1→2 s A 8,2 · B 7,3 · C 10,2 · D 9,7 (feed 8,5). Fotogramas 0, 1 y 2 distintos en las cuatro (`control/comparacion_0_5s.jpg`).

## Escena 2 y siguientes (iguales en A–D)

- **Escena 2: la del feed, sin regenerar** («Salsa rosa casera. El secreto es el equilibrio: dulce, ácido y un toque de
  alcohol.»). Neutra: no dice cremosa/espesa/fría (A), ni error ni kétchup (B), ni cifras (C), ni naranja ni pregunta (D).
- **Escena 9:** chip «gambas: el punto del día 3» → «gambas en su punto»; en la voz se **recortó** «como el día tres» de la
  toma del feed (ffmpeg, corte en las pausas 3,84 s y 4,95 s con fundido de 30 ms; `fuente/voz_comun/09.*`). 0 caracteres.
- **Cierre:** «Guárdala para Nochebuena» → «Guárdala para la próxima cena»; «Mañana, el día 23» → «Recetas de Navidad». La voz
  («Guarda el vídeo: las cantidades, en la descripción.») ya no tenía fechas.
- Bordes (cada 0,5 s, banda 24 px, fondo = mediana de 15 fotogramas del feed): máximo 0,36–0,38 % en las cuatro, el mismo
  nivel que el feed (0,37 %, burbujas del fondo en el cierre). Una primera versión de A (×1,27) tocaba el borde izquierdo con
  la gamba colgada (3,6 %) y B (×1,12) un 0,7 %: se redujo el zoom y se volvió a renderizar.
- Masterizado: copia literal de `dia19_merluza_salsa_verde/master.py`.

## Voz (ElevenLabs)

- Laura López (`yiWEefwu5z3DQCM79clN`), `eleven_multilingual_v2`, los ajustes del feed.
- **Voz seca antes de gastar** (`construir.py X … --voz-seca`): A 29, B 40, C 46, D 34 = **149**.
- **Gastados: 149** (una toma por frase, ninguna descartada). Objetivo ≤ 150: cumplido. Escena 2: 0 (no se regeneró).
- C cortaba a 3,10 s: su toma se aceleró ×1,07 (atempo, sin cambiar el tono) → corte a 2,95 s. 0 caracteres.

## Miniaturas (fotograma 0 sin texto, 150 px)

- `miniatura_A.png`: la copa más grande, montón de gambas y salsa; la que mejor se lee.
- `miniatura_D.png` y `miniatura_C.png`: la copa entera con salsa y gambas; se leen bien (C con la gamba en el aire).
- `miniatura_B.png`: **la más floja**: copa inclinada y más pequeña, y la cuchara vacía arriba a la derecha resta.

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
python3 fuente/control.py control
```

## Pendiente

Nada pendiente: las cuatro variantes, pies, miniaturas y control están hechos antes del corte de las 06:45.
