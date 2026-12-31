# Costillas al horno · d1, versión B (prueba «dibujo»)

variación: PRUEBA de estilo de dibujo · sin petición · sin «Recetas de Navidad» · sin escena «así no» · arranque_zoom: NO · sin recuadro ni lupa. Pareja: `../d1_costillas_a/`.

**B · dibujo de ahora** (modelos: n25_croquetas_berasategui, n28_redondo_relleno, n02_lentejas_dib): la carne, los huesos, el ajo y el aluminio se pintan a partir de su relieve, con luz de arriba a la izquierda, seis tonos por material, textura, zonas tostadas, brillo del jugo con forma y vapor difuso.

Todo es dibujo propio en canvas 2D dentro de `engine.html`. Nada en 3D ni imágenes externas.

## Cómo se garantiza que solo cambia el dibujo
- `custom.js` se monta con `montar.sh` a partir de tres bloques: `src/a_comun.js` (geometría y fondo), `src/b_dibujo.js` (los pinceles) y `src/c_escenas.js` (escenas, tiempos y movimiento). **El primero y el tercero son el mismo fichero en A y en B**; solo cambia `b_dibujo.js`.
- `sync.sh` (en B) copia a A todo lo común. `igualdad.cjs` (en B) lo comprueba y deja `control/igualdad.txt`: en 27 instantes, con el lienzo del dibujo oculto, los fotogramas son **idénticos píxel a píxel** (fondo, partículas, textos, píldoras, subtítulos), y la caja del dibujo opaco difiere como mucho **6 px** (0,6 % del ancho).
- Audio: una sola toma de voz, una sola mezcla y un solo máster, copiado con `-c:a copy` en los dos MP4.

### diff de receta.json
```
2c2
<  "slug": "d1_costillas_a",
---
>  "slug": "d1_costillas_b",
```
### diff de custom.css
```
(vacío: idénticos)
```

## Resultado
- **43,53 s, 1306 fotogramas** a 30 fps, 1080×1920 (ffprobe: igual en A y en B). 9 escenas, 10 planos, **105 palabras**; voz (Laura López) desde 0,0 s.
- Título: «El hueso sale solo». Píldora: «costillas al horno».
- Audio: **−14,1 LUFS**, **pico real −1,7 dBTP**. md5 de la pista: A `35d81c21ae54b2377debefc91265426f` · B `35d81c21ae54b2377debefc91265426f`.
- `medir_voz.py`, en las dos: `{"margen_db": 19.8, "graves_db": -9.5, "cumple": true}`
- `control_cifras.py`, en las dos: **cumple**. El script lee `publicacion.md`: se pasó con una copia temporal de `pie.txt`. Cifras de los dibujos miradas a ojo: 160 °C y 2 h, las mismas que en voz, rótulo y pie.
- ElevenLabs: **567 caracteres** en total para las dos (`--voz-seca` antes; ninguna toma repetida).

## Guion gráfico (vale para las dos)
| # | Inicio | Encuadre y tamaño | Qué se mueve y cuándo | Voz |
|---|---|---|---|---|
| 1a | 0,0 | Fuente en tres cuartos, 93 % del ancho | Las pinzas ya tiran del hueso en el fotograma 0; a 0,85 s ha salido más de la mitad, limpio; gotas de jugo y vapor | Costillas al horno, tan tiernas que el hueso sale solo. |
| 1b | 1,62 (corte) | Otro ángulo: una costilla tumbada en la tabla, con el corte a la vista | El hueso sale entero por la izquierda entre 1,7 y 3 s; la carne se queda | (sigue) |
| 2 | 3,7 | Costillar crudo por la cara del hueso, en la tabla | Las pinzas entran y levantan la telilla de izquierda a derecha con «telilla» | Un kilo y medio de costillar. Quítale la telilla de debajo: queda correosa. |
| 3 | 9,0 | Costillar crudo en la fuente | Caen ajo, pimentón, orégano y aceite, cada uno con su palabra; el pincel lo extiende | Úntalo con ajo, pimentón, orégano, aceite y sal, y dos horas en la nevera. |
| 4 | 15,7 | La fuente | El rollo de aluminio cruza y la tapa con «tápalo»; pasa un reflejo | El truco: tápalo bien con papel de aluminio, para que no escape el vapor. |
| 5 | 20,6 | Horno de frente, 81 % del ancho | Late la luz y corre el reloj | Al horno: dos horas a ciento sesenta grados. |
| 6 | 23,8 | La fuente | Las pinzas retiran el papel en 1,7 s y sale el vapor | Destápalo con cuidado: sale vapor, y quema. |
| 7 | 27,4 | La fuente bajo la resistencia | Pincel con jugo hasta 1,5 s; la carne pasa de pálida a dorada y burbujea | Píntalo con su jugo y, sin tapar, veinte minutos a doscientos grados. |
| 8 | 31,8 | Cinco costillas en la tabla | Las pinzas palpan; la carne se encoge y asoman los huesos; el hueso gira y se suelta, cada cosa con su palabra | ¿Cómo sabes que está? La carne se encoge, asoma el hueso y, si lo giras, se suelta. |
| 9 | 38,8 | El mismo plato del arranque | Cae orégano y con «comerlas» vuelve a salir el hueso | Diez minutos de reposo, y a comerlas con las manos. |

## El plato: lista de comprobación
- Tres cuartos, con volumen y sombra bajo la carne y la fuente ✔ · brillo del glaseado ✔ · textura: costra lacada, fibras, zonas tostadas ✔
- Interior a la vista: el corte de las tres costillas sueltas y el plano 1b ✔ · vapor y goteo ✔ · contraste: rojizo sobre loza crema y fondo petróleo, orégano verde ✔
- La carne ocupa ≈ 78 % del ancho y la fuente ≈ 93 % ✔ · a 150 px se lee «costillar» por los ocho huesos claros ✔ · ¿me lo comería? Sí.
- Rehecho antes de animar: la carne parecía rebozada (grano fino y naranja), el corte parecía un libro abierto y el aluminio pareció primero piedra y luego tela vaquera.

## Fuentes (abiertas y leídas)
**160 °C, tapadas, 2 horas; después 200 °C, destapadas, 20 minutos; 10 de reposo**
1. ¡Hola!: https://www.hola.com/cocina/recetas/20251128870125/costillas-de-cerdo-al-limon-y-mostaza-horno/ — 160 °C, papel de aluminio, 2 h; 200 °C sin papel, 15–20 min, pintando con la salsa de la bandeja; reposo de 10 min; 1,2 kg para 4.
2. Jumbo: https://www.jumbo.cl/recetas/costillar_al_horno — 1,5 kg; 160 °C, aluminio, 2 h; 200 °C sin papel, 20–30 min, pincelando con los jugos; reposo de 10 min; 4 ajos, 60 ml de aceite, 1 cucharadita de orégano.
3. OKdiario: https://okdiario.com/recetas/recetas-costilla-cerdo-15086879 — 150–160 °C, 2 h con aluminio y 20 min destapadas.
- No coinciden del todo: DonPorque (https://donporque.com/costillitas-de-cerdo-al-horno-facil/), 160 °C pero 1 h 30 tapadas y 30 min a 200 °C; Bon Viveur (https://www.bonviveur.es/recetas/costillas-cerdo-al-horno), 3 h a 150 °C y 20 min a 200 °C con grill.

**Adobo de ajo, pimentón, orégano y aceite; 2 horas en la nevera**: Directo al Paladar (https://www.directoalpaladar.com/recetas-de-carnes-y-aves/costilla-al-horno-esta-es-la-mejor-receta-que-vas-a-encontrar), 1 cucharada de pimentón dulce y 2 h de nevera; DonPorque, ajo, pimentón, orégano y aceite; ¡Hola! y OKdiario, mínimo 2 h de marinado.
**Quitar la telilla (queda correosa)**: ¡Hola! (https://www.hola.com/cocina/recetas/20250113739792/como-hacer-costillas-de-cerdo-al-horno-tiernas-y-jugosas/), DonPorque, Bon Viveur.
**Vapor al destapar**: ¡Hola! (segunda receta) y DonPorque.
**La señal (la carne se retrae y asoma el hueso)**: ¡Hola! (segunda receta) y Recetas de Rechupete (https://www.recetasderechupete.com/costillas-de-cerdo-al-horno/1127/). Que se desprende del hueso: ¡Hola!, Jumbo y Directo al Paladar.
**Alargar 15–20 min si sigue firme**: ¡Hola! (segunda receta).
Sin vino ni miel: las dos fuentes principales no coinciden en ellos. Por eso no hay alérgenos que declarar en el pie.

## Lo que no está contrastado
- El gesto de **girar** el hueso no aparece con esas palabras en las fuentes (dicen «se desprende»); lo pedía el encargo y es la misma señal.
- ¡Hola! avisa de que no hace falta que la carne se suelte del todo para estar en su punto, y de que por encima de 1,5 kg puede necesitar 15–30 min más. El pie dice qué hacer si sigue firme.
- Las cantidades del adobo mezclan dos fuentes (ajo, aceite y orégano de Jumbo; pimentón de Directo al Paladar).

## ¿Se ha colado otra diferencia?
Ninguna en guion, audio, textos, fondo, tiempos, encuadre ni movimiento. Lo que sigue forma parte del dibujo, pero conviene saberlo:
- El vapor de A es una cinta y el de B una bruma: mismo sitio, altura y ondulación, pero el de B se nota algo más ancho y el de A un poco más abajo.
- El halo de la resistencia y la luz de dentro del horno son más vivos en B.
- B es algo más clara y anaranjada en la carne; A, más tostada y uniforme.
- El MP4 de B pesa más, por la textura.

## Lo más flojo
- En los dos, las costillas están más erguidas que en una fuente de verdad: se hizo así para que se vean los huesos.
- El plano 1b es el que menos se reconoce fuera de contexto.
- **No he podido escuchar el audio**: solo hay medidas.

## Rehacer
En B: `sh sync.sh`, `python3 datos.py` en las dos, `node render.cjs 2` en las dos, `sh final.sh`, `node igualdad.cjs`. Vista previa de la pareja: `sh dos.sh "0,1,3" 540`.
