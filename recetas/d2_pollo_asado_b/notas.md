# d2 · Pollo asado con patatas · versión B (dibujo de ahora)

Modelos: `n25_croquetas_berasategui`, `n28_redondo_relleno`, `n02_lentejas_dib`. Cada pieza sale de un relieve propio con luz de arriba a la izquierda (canvas 2D, sin 3D): piel con poros, zonas tostadas y brillo roto, hebra en la carne, madera con veta, metal con reflejos, sombras de contacto.

## Qué es igual y qué cambia
- `custom.js` se monta con tres bloques: `src/1_comun.js` (geometría y siluetas) + `src/2_estilo.js` (el dibujo) + `src/3_escenas.js` (qué se ve, dónde, cuándo y fondo). **Los bloques 1 y 3 son el mismo fichero en A y en B** (`cmp`: iguales). Solo cambia `2_estilo.js`.
- `voz/`, `custom.css`, `pie.txt`: iguales (`diff` vacío).

```
$ diff d2_pollo_asado_a/receta.json d2_pollo_asado_b/receta.json
2c2
<  "slug": "d2_pollo_asado_a",
---
>  "slug": "d2_pollo_asado_b",
$ diff d2_pollo_asado_a/custom.css d2_pollo_asado_b/custom.css
(vacío)
```

Tamaño de lo dibujado, sin fondo ni textos, medido en 13 momentos (`d2_pollo_asado_b/medir_plato.cjs`):
```
t=0 s  A 980×870 en (50,556)  B 972×864 en (54,558)  dif ancho -0.8 %, alto -0.7 %
t=1.45 s  A 980×660 en (50,766)  B 972×650 en (54,772)  dif ancho -0.8 %, alto -1.5 %
t=2.6 s  A 1000×992 en (78,568)  B 992×978 en (86,576)  dif ancho -0.8 %, alto -1.4 %
t=4.2 s  A 970×852 en (54,554)  B 966×846 en (56,556)  dif ancho -0.4 %, alto -0.7 %
t=9 s  A 984×618 en (48,766)  B 978×608 en (50,772)  dif ancho -0.6 %, alto -1.6 %
t=12 s  A 984×848 en (48,536)  B 978×842 en (50,538)  dif ancho -0.6 %, alto -0.7 %
t=16.8 s  A 980×368 en (50,1058)  B 970×360 en (54,1062)  dif ancho -1.0 %, alto -2.2 %
t=20.5 s  A 980×660 en (50,766)  B 970×650 en (54,772)  dif ancho -1.0 %, alto -1.5 %
t=24 s  A 844×700 en (118,688)  B 838×694 en (120,690)  dif ancho -0.7 %, alto -0.9 %
t=28 s  A 970×852 en (54,554)  B 966×846 en (56,556)  dif ancho -0.4 %, alto -0.7 %
t=35 s  A 1068×858 en (0,566)  B 1062×848 en (0,574)  dif ancho -0.6 %, alto -1.2 %
t=38 s  A 980×890 en (50,536)  B 972×886 en (54,536)  dif ancho -0.8 %, alto -0.4 %
t=43.5 s  A 980×660 en (50,766)  B 972×650 en (54,772)  dif ancho -0.8 %, alto -1.5 %
```
Todo dentro del ±3 %. La diferencia sale del grosor del contorno de A.

## Resultado (las dos)
- **44,0 s**, 1.320 fotogramas, 1080×1920, 30 fps, 9 escenas, **115 palabras**. Voz desde 0,0 s.
- Audio: un solo máster copiado con `-c:a copy`. md5 de la pista en A y en B: `MD5=51affe1a06f86b4ada1f7bf5fb8b3113`
- **-14.2 LUFS, pico real -1.6 dBTP**. `medir_voz.py`, en las dos: `{"margen_db": 18.4, "graves_db": -8.2, "cumple": true}`
- `control_cifras.py`: **cumple** en las dos (aviso del «0,5»: es el «medio» de «kilo y medio» = 1,5 kg). La herramienta lee `publicacion.md`; se pasó con una copia temporal de `pie.txt`.
- ElevenLabs: **604 caracteres**, una sola toma para las dos (`--voz-seca` antes: 631 con el primer texto, que se acortó).
- Variación: prueba A/B del dibujo · sin petición · sin «Recetas de Navidad» · sin «así no» · `arranque_zoom`: NO (planos fijos; se mueven el cuchillo, la loncha, el jugo y el vapor, y se cambia de plano por corte) · sin recuadros.

## Guion gráfico (vale para las dos)
| # | Tiempo | Plano y tamaño | Qué se mueve y cuándo | Voz |
|---|---|---|---|---|
| 1a | 0,0–1,6 | Pollo entero en la fuente, 980 px | Cuchillo dentro desde el fotograma 0; la loncha cae de 0,1 a 0,7 s; el cuchillo sale por la derecha de 0,7 a 1,2; jugo desde 0,6 | La piel cruje y la pechuga suelta su jugo: |
| 1b | 1,6–3,0 | Corte: pechuga de cerca, plano fijo | Jugo que baja y gotea, vapor | (sigue) |
| 1c | 3,0–5,1 | Corte: dentro del horno | La piel se dora | así se asa un pollo con patatas. |
| 2 | 5,1–11,0 | Pollo crudo en la tabla | El papel pasa de izquierda a derecha y borra las gotas | Primero, no lo laves. Sécalo muy bien con papel: cuanto más seca la piel, más cruje. |
| 3 | 11,0–14,6 | Igual | Salero hasta 1,7 s; luego, el chorro de aceite | Sal por dentro y por fuera, y un chorro de aceite. |
| 4 | 14,6–18,8 | Fuente vacía; a los 2,5 s, corte al asado | Caen las rodajas una a una; luego gotea jugo sobre ellas | Debajo, cuatro patatas en rodajas: recogen todo el jugo. |
| 5 | 18,8–25,5 | Fuente; a los 2,7 s, corte al horno de frente | El pollo baja a su sitio; en el horno se va dorando | El pollo encima, con la pechuga hacia arriba. Si pesa kilo y medio, ochenta minutos a doscientos grados. |
| 6 | 25,5–30,5 | Dentro del horno | En «sube» la resistencia se pone al rojo y la piel termina de dorarse | Los últimos diez minutos, sube el horno: ahí la piel se pone crujiente. |
| 7 | 30,5–35,8 | Muslo más cerca, plano fijo | Pincho que entra y sale; jugo claro; se abre un corte hasta el hueso | Pincha lo más gordo del muslo: jugo claro, y nada rosa junto al hueso. |
| 8 | 35,8–40,0 | Pollo entero | Reloj de 10 min que se llena, vapor | Diez minutos de reposo antes de cortar, y el jugo se queda dentro. |
| 9 | 40,0–44,0 | Como 1a | Baja el cuchillo y se abre la loncha | Y ahora, escucha cómo cruje. |

## Fuentes (abiertas y leídas)
1. Moncloa: https://www.moncloa.com/2026/04/21/pollo-horno-verduras-receta-jugoso-3371908/ — 200 °C; pollo de 1,5 kg, 1 h 20 min; 4 patatas medianas debajo; secar por fuera y por dentro («la humedad es enemiga del dorado»); jugo del muslo transparente, sin rastro rosado; 10 min de reposo.
2. Directo al Paladar, pollo con finas hierbas: https://www.directoalpaladar.com/recetas-de-carnes-y-aves/pollo-al-horno-con-finas-hierbas — cama de patatas en rodajas gruesas; 80 min a 190 °C (pollo de 1,8 kg) y 5 min de gratinado final.
3. PequeRecetas: https://www.pequerecetas.com/receta/pollo-al-horno/ — 4 patatas en rodajas de un dedo, pollo encima, 200 °C, unos 90 min con aire; golpe de calor al final para la piel.
4. ¡Hola!: https://www.hola.com/cocina/tecnicas-de-cocina/20200402164597/pollo-horno-crujiente-jugoso/ — sal también por dentro; subir la temperatura los últimos 10 minutos; 10 min de reposo.
5. Directo al Paladar, pollo «de película»: https://www.directoalpaladar.com/ingredientes-y-alimentos/como-hacer-un-pollo-asado-de-pelicula/amp — temperatura alta los últimos 10-15 min para la piel; 30 min por cada 500 g a 180 °C.
6. El Español: https://www.elespanol.com/cocinillas/recetas/20260712/catalina-cocinera-pollo-asado-perfecto-no-lleva-mantequilla-usa-ml-aceite-oliva-cebolla/1003744308168_30.html — para que la piel quede crujiente debe estar lo más seca posible.
7. OKdiario: https://okdiario.com/recetas/vero-gomez-chef-sobre-como-conseguir-pollo-horno-jugoso-piel-crujiente-hay-que-cubrirlo-sal-azucar-21442253/amp — secar con papel; 200 °C con la pechuga hacia arriba; 60-75 min; 10-15 min de reposo.
8. BM Editores: https://bmeditores.mx/avicultura/coccion-correcta-para-garantizar-comidas-seguras/ — jugos claros y nada rosado junto al hueso.
9. Consumer, no lavar el pollo: https://www.consumer.es/seguridad-alimentaria/lavar-pollo-crudo-riesgo-salud.html

- **200 °C**: 1, 3 y 7. **Pechuga arriba todo el rato**: 7 (2, 3 y 4 le dan vueltas; ninguna lo exige). **Rodajas debajo**: 2 y 3. **Final fuerte**: 3, 4 y 5. **Secar**: 1, 6 y 7. **Reposo de 10 min**: 1, 4 y 7.

## Lo que no está contrastado
- **80 min a 200 °C para 1,5 kg** exactos solo lo da la fuente 1. Las demás rondan ese tiempo con otra temperatura u otro peso: 85 min a 190 °C (2), 90 min a 180 °C por su regla (5), 60-75 min (7), 90 min (3). Por eso el vídeo enseña a mirar el punto y el pie dice que el tiempo cambia.
- Ninguna fuente junta «200 °C constantes» y «subir los últimos 10 minutos» con una cifra común: no se dice a cuántos grados se sube, y el pie pide vigilarlo.
- Los 74 °C no salen ni en voz, ni en pantalla, ni en el pie: el punto se explica solo con el jugo y el color.
- El 6 y el 7 citan a cocineras en el titular: no se nombran.
- **No he podido escuchar el audio**: solo hay medidas.

## El plato (B)
- Una propuesta, rehecha tres veces antes de animar: la piel parecía rebozado, las patatas galletas, y la carne papel arrugado.
- Volumen y tres cuartos: luz única y sombra de contacto entre piezas. ✔
- Brillos con forma en la piel; jugo con reflejo. ✔
- Textura: poros, tostado, pimienta, hierbas, hebra y costura del solomillo en la loncha. ✔
- Interior a la vista, blanco, nada rosa; hueso claro en el corte del muslo. ✔
- Se lee pollo a 150 px. ✔
- Vapor y goteo; dorado sobre azul petróleo; la fuente ocupa el 90 % del ancho. ✔
- ¿Me lo comería? Sí.

## ¿Se ha colado alguna otra diferencia?
Ni en guion, ni en voz, ni en textos, ni en tiempos, ni en encuadres, ni en fondo. Lo que cambia y no es solo «textura», dicho con todas las letras:
- **Más pimienta y hierbas** sobre la piel en B (unos 100 puntos) que en A (una decena). Es el detalle que pide cada estilo.
- **Tono**: el pollo crudo de B es algo más pálido; el vapor de B es difuso y el de A son trazos, con el mismo sitio y ritmo.
- Los números de la pantalla del horno llevan un halo en B y no en A. Misma letra, tamaño y sitio.

`control/lado_a_lado.png`: A arriba y B abajo. `control/tira_0-5s.jpg`: cada medio segundo.

## Lo más flojo
- La punta del ala, por debajo, se puede confundir con una pata.
- La carne de la loncha, muy de cerca, aún tiene algo de masa.
- En el horno, el paso de crudo a dorado es un fundido.

## Rehacer
Igual que en la A (ver sus notas): el máster de audio se hace allí y se copia aquí.
