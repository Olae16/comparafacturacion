# Almejas a la marinera — prueba de gancho (reels de prueba)

Cuatro variantes del reel del feed (formato corto) para reels de prueba. Las ve gente que no sigue la cuenta y pueden
salir cualquier día: sin fechas, sin «Día N», sin «mañana», sin «Nochebuena». **Idénticas desde la escena 2**; solo
cambia el paquete del gancho: rótulo, frase de voz y plano de arranque. No se ha tocado nada fuera de esta subcarpeta.
Método y código: los de `dia22_salsa_rosa_coctel/prueba_gancho/` y `extra21_rape_alangostado/prueba_gancho/`.

| | Feed | A · sensorial | B · error | C · cifra | D · pregunta |
|---|---|---|---|---|---|
| Fichero | `../extra23_almejas_marinera.mp4` | `almejas_A.mp4` | `almejas_B.mp4` | `almejas_C.mp4` | `almejas_D.mp4` |
| Distintivo | «Recetas de Navidad» | ídem | ídem | ídem | ídem |
| Rótulo | Sin arena… / *y con salsa para mojar* | **En una salsa / *espesa y roja*** | **El error que las deja / *llenas de arena*** | **5 min tapadas, / *a fuego fuerte*** | **¿Eres de / *mojar pan*?** |
| Píldora | almejas a la marinera | ídem | ídem | ídem | ídem |
| Voz | «Sin arena, y con salsa para mojar pan.» | «En una salsa espesa y roja.» | «El error que las deja llenas de arena.» | «Cinco minutos tapadas, a fuego fuerte.» | «¿Eres de mojar pan?» |
| Voz desde | 0,00 s | 0,00 | 0,00 | 0,00 | 0,00 |
| Primer corte | 2,63 s | **2,42 s** | **2,32 s** | **2,50 s** | **1,53 s** |
| Duración | 48,03 s | **47,13 s** | **47,03 s** | **47,23 s** | **46,27 s** |
| LUFS / pico real | −14,1 / −1,9 | **−14,1 / −1,8** | **−14,1 / −1,6** | **−14,1 / −1,9** | **−14,1 / −1,8** |

Nadie nombrado (ni en el feed ni en las variantes). Solo D lleva pregunta (rótulo, voz y pie).

## Por qué estos ganchos (lo que sostiene la receta)

- **A:** la salsa: la harina «espesa la salsa» (escena 6 y pie), el pimentón la pone roja y el meneo la liga. No uso
  «mojar pan» para no pisar a D.
- **B:** el error que **nombra** la receta (escena 2 del feed, «El error: no purgarlas»; título «Arena en cada bocado»).
- **C:** «Tapadas, unos 5 min», fuego fuerte (escena 8 y paso 6 del pie). No uso «solo»: la purga dura 1 hora.
- **D:** pregunta sobre lo que el reel promete en el cierre («Perejil… y a mojar pan») y en el pie («Mándaselo a quien
  siempre moja pan»).

## Escena 2: neutralizada (igual en A–D)

La escena 2 del feed decía «Almejas a la marinera. **El error:** no purgarlas…» con el distintivo «El error»: era la
respuesta literal al gancho B y lo favorecía. Se cambió:
- **Voz:** solo «El error: no purgarlas;» → «**Primero, púrgalas;**» (toma nueva de 18 caracteres, misma voz y ajustes,
  con las frases vecinas como contexto), empalmada con la toma del feed en las pausas (cortes a 1,70 s y 3,91 s,
  fundidos de 30 ms): «Almejas a la marinera. Primero, púrgalas; aunque vengan limpias, pueden traer arena.»
  (`fuente/empalme_escena2.py` → `fuente/voz_comun/02.*`; subtítulos recalculados con los tiempos de las dos tomas).
- **Pantalla:** distintivo «El error» → «Lo primero»; rótulo «Arena en cada bocado» → «Púrgalas: *pueden traer arena*».
- La ilustración (lupa que descubre la arena) no cambia. «Arena» sigue en la escena 2 porque es el contenido del paso;
  ya no dice «error», ni habla de salsa (A), cifras (C) ni pan (D).
- Escenas 3–10 y cierre: las del feed, sin cambios (ya no tenían fechas). Su voz no se regenera.

## Primeros 3 s: cuatro planos distintos (y distintos del feed)

El feed arranca con la cazuela entera de 3/4, lejos, y una rebanada de pan pequeña que moja. Las variantes
(`fuente/gancho_extra.js`, `ILL.almejasG`); en todas se funde a transparente por arriba (y≈620–690, bajo el título) y por abajo
(≈1430–1520, sobre la píldora):

- **A · macro:** cinco almejas abiertas, la de delante enorme (r 235 px), en tres cuartos, sobre la salsa roja que llena
  el encuadre (borde de la cazuela al fondo, burbujas, brillos, perejil). La cuchara de madera (×1,7) se inclina y vierte
  un hilo grueso de salsa sobre la almeja grande (0,35–1,35 s), que queda napada y brillante; anillos en la salsa y una
  gota (1,6 s). Acercamiento ×1,00 → ×1,06 con giro leve.
- **B · cenital:** la cazuela vista desde arriba (círculo de 860 px con asas), 15 almejas abiertas en corona y perejil;
  gira de −7° a +7°. Un tenedor entra (0–0,8 s), pincha la almeja del centro y la **saca hacia la cámara** (×1 → ×1,9,
  0,95–1,95 s), con gotas de salsa y anillos donde estaba.
- **C · lateral bajo:** la cazuela a ras de mesa, de perfil, con una **montaña de almejas** abiertas por encima del borde
  sobre un domo de salsa y salsa que rebosa por delante. La tapa de barro está levantándose en el fotograma 0, sube y
  desaparece (0–1,0 s) y sale el vapor. Paneo lateral y subida leves, sin zoom.
- **D · acción en primer plano:** el borde de la cazuela muy cerca (ocupa todo el ancho, fundido en los lados), doce
  almejas abiertas en la salsa y un **trozo de pan grande** (×1,9) que barre la salsa de derecha a izquierda dejando un
  surco (0–0,75 s) y sale empapado y goteando (0,8–1,45 s). Animación comprimida para que acabe antes del corte (1,53 s).

Diferencia media entre los fotogramas 0 de cada par (0–255, `control/control.json`; incluye título y fondo, iguales
en las cuatro): AB 29,9 · AC 30,5 · AD 25,4 · BC 27,3 · BD 27,7 · CD 22,6 (la salsa rosa, tras su retoque: 29,7–39,2).
Diferencia entre fotogramas 0→1 s: A 9,5 · B 11,4 · C 14,3 · D 12,4 (feed 12,9); 1→2 s: A 8,5 · B 14,5 · C 8,3 · D 31,2 (en D
el segundo 2 ya es la escena 2). Fotogramas 0, 1 y 2 distintos en las cuatro (`control/tira_0_3s.jpg`).

## Voz (ElevenLabs)

- Laura López (`yiWEefwu5z3DQCM79clN`), `eleven_multilingual_v2`, los ajustes del feed.
- **Voz seca antes de gastar** (`construir.py X … --voz-seca`; `empalme_escena2.py --voz-seca`): A 27, B 38, C 38, D 19,
  escena 2 18 = **140**.
- **Gastados: 140** (una toma por frase, ninguna descartada; coincide con la voz seca). Objetivo ≤ 150: cumplido.
- Los re-renders de C y D (arreglos) reutilizaron las tomas: 0 caracteres.

## Control de calidad (`control/`)

- `tira_0_3s.jpg`: A, B, C y D en columnas, de 0 a 3 s cada 0,5 s.
- `fotogramas_A..D.jpg` (0, 1, 2 s y cada 5 s), `comparacion_0_5s.jpg` (feed y variantes, 0–5 s).
- Bordes cada 0,5 s (banda de 24 px; fondo = mediana de 15 fotogramas del feed): **0 % en las cuatro** (`bordes_*.jpg`). En
  la primera pasada C daba 1,83 % en el fotograma 0 (las asas de la cazuela lateral, con el paneo, tocaban los lados):
  se estrechó la cazuela (RX 470 → 430) y se volvió a renderizar.
- Masterizado: copia literal de `dia19_merluza_salsa_verde/master.py` (≈ −14 LUFS, pico real ≤ −1 dBTP): −14,1 LUFS y
  −1,6 a −1,9 dBTP en las cuatro.

## Miniaturas (fotograma 0 sin texto, 150 px)

- `miniatura_A.png`: almejas enormes con la carne a la vista sobre la salsa roja; la que más hambre da.
- `miniatura_B.png`: círculo rojo con corona de almejas; se lee al instante como «cazuela de almejas» y es la más distinta.
- `miniatura_D.png`: cazuela muy cerca y el pan; se entiende «mojar pan», aunque el pan quita sitio a las almejas.
- `miniatura_C.png`: **la más floja.** La tapa ocupa la parte de arriba, las almejas quedan en una franja estrecha y
  aplastadas (vistas de lado) y la salsa casi no se ve; a 150 px parece una cazuela con algo dentro más que almejas en salsa.

## Pies

`pie_A..D.txt` (945–964 caracteres): gancho + una línea; ingredientes con las cantidades del pie del feed; 5 pasos
resumidos; «Mándaselo a quien siempre moja pan» y «Guarda la receta para la próxima cena»; los 5 hashtags del feed. Sin
«Mañana, día 24…» ni fechas. Solo D con pregunta.

## Cómo se reconstruye

```bash
cd recetas/extra23_almejas_marinera/prueba_gancho
python3 fuente/empalme_escena2.py              # voz_comun/02 (reutiliza pieza_02: no gasta)
python3 fuente/construir.py A /ruta/trabajo_A --voz-seca
python3 fuente/construir.py A /ruta/trabajo_A  # reutiliza fuente/voz_A/01 (no gasta)
cp /ruta/trabajo_A/extra23_almejas_marinera.mp4 almejas_A.mp4
node fuente/miniatura.cjs /ruta/trabajo_A/build/data.json $PWD/miniatura_A.png
python3 fuente/control.py control
```

## Pendiente

Nada. Todo hecho antes de la hora de corte (terminado hacia las 03:05 de Madrid).
