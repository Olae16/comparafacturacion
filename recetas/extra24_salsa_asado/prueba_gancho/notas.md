# Salsa del asado — prueba de gancho (reels de prueba)

Cuatro variantes del reel del feed (formato corto, 24 dic 13:30) para reels de prueba. Las ve gente que no sigue la
cuenta y pueden salir cualquier día: sin fechas, sin «Día N», sin «mañana», sin «Nochebuena», sin «esta noche».
**Idénticas desde la escena 2**; solo cambia el paquete del gancho: rótulo, frase de voz y plano de arranque. No se ha
tocado nada fuera de esta subcarpeta. Método y código: los de `extra23_almejas_marinera/prueba_gancho/`.

| | Feed | A · sensorial | B · error | C · cifra | D · pregunta |
|---|---|---|---|---|---|
| Fichero | `../extra24_salsa_asado.mp4` | `salsaasado_A.mp4` | `salsaasado_B.mp4` | `salsaasado_C.mp4` | `salsaasado_D.mp4` |
| Distintivo | «Recetas de Navidad» | ídem | ídem | ídem | ídem |
| Rótulo | No tires / *lo de la bandeja* | **Una salsa espesa / *y brillante*** | **El error: tirar / *lo de la bandeja*** | **1 cucharadita / *por cada 250 ml*** | **¿La haces con / *vino o con brandy*?** |
| Píldora | es la mejor salsa del asado | salsa para el asado | ídem | ídem | ídem |
| Voz | «No tires lo de la bandeja: es la mejor salsa.» | «Una salsa espesa y brillante.» | «El error: tirar lo de la bandeja.» | «Una cucharadita de maicena por cada vaso de caldo.» | «¿La haces con vino o con brandy?» |
| Voz desde | 0,00 s | 0,00 | 0,00 | 0,00 | 0,00 |
| Primer corte | 2,81 s | **2,42 s** | **2,32 s** | **2,87 s** | **2,37 s** |
| Duración | 46,5 s | **42,70 s** | **42,60 s** | **43,17 s** | **42,67 s** |
| LUFS / pico real | −14,1 / −2,0 | **−14,0 / −1,7** | **−14,1 / −1,9** | **−14,2 / −1,9** | **−14,0 / −1,9** |

Las variantes son ~3,8 s más cortas que el feed: el cierre pierde la frase con fechas (ver abajo). Nadie nombrado (ni en
chips ni en rótulos); el chip de la escena 2 («cordero · pollo · cochinillo · pavo») es igual en las cuatro. Solo D
lleva pregunta (rótulo, voz y pie).

## Por qué estos ganchos (lo que sostiene la receta)

- **A:** «espesa» = la maicena («Para espesar», escena 6); «brillante» = la mantequilla «liga y da brillo» (escena 7).
- **B:** el error que **nombra** la receta: el gancho del feed «No tires lo de la bandeja: es la mejor salsa», y la
  escena 2 «Lo pegado al fondo es puro sabor». No me invento otro.
- **C:** «1 cucharadita de maicena por cada 250 ml» (escena 6, chip «por cada 250 ml»; un vaso = 250 ml, escena 5 y pie).
- **D:** el vino o el brandy del desglasado (escena 4 y primer comentario del feed: «¿Con qué la haces tú: vino, brandy o
  solo caldo?»).

## Escena 2: ya era neutra (sin cambios)

«Sirve para cordero, pollo, cochinillo o pavo. Lo pegado al fondo es puro sabor.», distintivo «El secreto», rótulo «Lo
pegado es sabor». No dice «error» ni «tirar» (B), ni espesa/brillante (A), ni cifras (C), ni hace preguntas (D). Se queda la
toma del feed tal cual (0 caracteres).

## Cierre sin fechas (igual en A–D)

La voz del cierre del feed decía «Para el cordero del día once o el cochinillo del veintiuno. Guarda el vídeo: las
cantidades, en la descripción.». Recorte local de la toma del feed en la pausa (desde 3,40 s, fundido de entrada de
30 ms): «Guarda el vídeo: las cantidades, en la descripción.» (`fuente/recorte_cierre.py` → `fuente/voz_comun/09.*`,
0 caracteres). Rótulo, chip y CTA del cierre no tenían fechas: sin cambios. Escenas 2–8: las del feed.

## Primeros 3 s: cuatro planos distintos (y distintos del feed)

El feed arranca con el plato entero de 3/4, a media distancia, lonchas planas y la salsera que vierte desde arriba a la
derecha. Las variantes (`fuente/gancho_extra.js`, `ILL.asadoG`); en todas, lonchas gruesas con el canto (costra) y la cara
de corte rosada a la vista, salsa espesa y brillante en la mitad de atrás que cae en lengua y gota por el borde. Fundido a
transparente por arriba (bajo el título) y por abajo (sobre la píldora):

- **A · macro:** tres lonchas enormes (la de delante 690 px de ancho) en un plato que desborda el cuadro; la cuchara de
  madera (×1,7) vierte un hilo espeso que cubre cada vez más la loncha de delante (0–1,4 s) y se retira; el charco crece;
  acercamiento ×1,00 → ×1,07.
- **B · cenital:** el plato desde arriba (círculo de 810 px), seis lonchas casi de frente, gira de −7° a +7°; la salsera
  vista desde arriba dibuja un zigzag grueso de salsa (0–1,6 s) y se desvanece.
- **C · lateral bajo:** a ras de mesa, plato plano y cuatro lonchas de pie apoyadas unas en otras, cara de corte a cámara;
  la salsa baja por las caras, gotea al plato (anillos) y sale vapor; la salsera vierte desde arriba a la izquierda;
  paneo lateral leve.
- **D · acción en primer plano:** un tenedor levanta hacia la cámara una loncha gruesa napada (×1,0 → ×1,32, 0–1,4 s)
  mientras gotea sobre el plato con más lonchas.

Diferencia media entre fotogramas 0 de cada par (`control/control.json`): AB 38,7 · AC 29,7 · AD 23,4 · BC 33,1 · BD 36,7 ·
CD 22,9. Fotogramas 0→1 s: A 14,7 · B 15,5 · C 11,7 · D 15,7 (feed 11,9); 1→2 s: A 10,3 · B 8,4 · C 7,7 · D 6,5.

## Voz (ElevenLabs)

- Laura López (`yiWEefwu5z3DQCM79clN`), `eleven_multilingual_v2`, los ajustes del feed.
- **Voz seca antes de gastar** (`construir.py X … --voz-seca`): A 29, B 33, C 50, D 32 = **144**. Cierre: 0 (recorte local).
- **Gastados: 144** (una toma por frase, ninguna descartada). Objetivo ≤ 150: cumplido.
- La toma de C duraba 2,93 s y el primer corte caía a 3,08 s: se aceleró en local ×1,08 (`atempo`, sin tono) → 2,72 s,
  corte a 2,87 s. Toma original guardada en `fuente/voz_C/01_toma_original.*`. 0 caracteres.
- Los re-renders (arreglos de abajo) reutilizaron las tomas: 0 caracteres.

## Control de calidad (`control/`)

- `tira_0_3s.jpg`: A, B, C y D en columnas, de 0 a 3 s cada 0,5 s. `fotogramas_A..D.jpg`, `comparacion_0_5s.jpg`.
- Bordes cada 0,5 s (banda de 24 px; fondo = mediana de 15 fotogramas del feed): **0 % en las cuatro**. En la primera
  pasada B daba 9,3 % a los 2 s (la salsera salía por la derecha: ahora se desvanece dentro del cuadro) y D 0,05 % (el
  rótulo «vino o con brandy?» tocaba el borde derecho: `titleSize` 92).
- Masterizado: copia literal de `dia19_merluza_salsa_verde/master.py`. En la primera pasada A quedaba a +1,7 dBTP tras el
  AAC (transitorio a 0,10 s, el arranque del chisporroteo): se movió ese efecto a 0,0 s y se volvió a renderizar: −1,7.

## Miniaturas (fotograma 0 sin texto, 150 px)

- `miniatura_A.png`: lonchas enormes, rosadas por dentro, con la salsa cayendo y la cuchara: la que más hambre da.
- `miniatura_C.png`: lonchas de pie con la cara rosada y la salsa por encima; se lee como «asado cortado con salsa».
- `miniatura_B.png`: círculo blanco con lonchas y salsera; muy distinta, aunque las lonchas salen pequeñas.
- `miniatura_D.png`: **la más floja.** La loncha levantada tapa casi todo y está baja en el cuadro; el tenedor apenas se ve
  y las lonchas de detrás quedan escondidas: a 150 px se ve «carne con salsa», pero menos plato y menos volumen.

## Pies

`pie_A..D.txt` (942–980 caracteres): gancho; una línea; ingredientes con las cantidades del pie del feed; 5 pasos
resumidos; «Mándaselo a quien hace el asado» y «Guarda la receta para la próxima comida»; los 5 hashtags del feed. Sin
«Esta noche, día 24…» ni «del día 11 / del día 21». Solo D con pregunta.

## Cómo se reconstruye

```bash
cd recetas/extra24_salsa_asado/prueba_gancho
python3 fuente/recorte_cierre.py               # voz_comun/09 (0 caracteres)
python3 fuente/construir.py A /ruta/trabajo_A --voz-seca
python3 fuente/construir.py A /ruta/trabajo_A  # reutiliza fuente/voz_A/01 (no gasta)
cp /ruta/trabajo_A/extra24_salsa_asado.mp4 salsaasado_A.mp4
node fuente/miniatura.cjs /ruta/trabajo_A/build/data.json $PWD/miniatura_A.png
python3 fuente/control.py control
```

## Pendiente

Nada. Todo hecho antes de la hora de corte (terminado hacia las 03:30 de Madrid).
