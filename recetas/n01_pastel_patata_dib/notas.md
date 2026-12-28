# Pastel de patata gratinado · n01, versión en DIBUJO

variación: ninguna (CLÁSICO) · petición: ninguna (ni en voz, ni en pantalla, ni en el pie) · arranque_zoom: SÍ

- **De dónde sale el guion**: de `recetas/n01_pastel_patata/` (la versión en 3D, que no se ha tocado). Copiados sin cambios: guion, rótulos, píldoras, cifras, orden, `publicacion.md`, `comentario.txt`, `titulo_youtube.txt`, música y `voz/` entera.
  En `receta.json` solo cambia el `slug`. La escena «Así no» se queda porque está en el guion (lo dice el encargo).
- **Toda la imagen es nueva**: canvas 2D pintado en `custom.js`. Ni Blender, ni trazador, ni fotogramas de la versión en 3D. De ella se aprovechan la composición y el orden de los planos.
- Del reel `n30_tarta_turron_dib` se reutilizan los útiles de dibujo (degradados, contornos, vapor) y la jarrita. El plato, la fuente, la sartén, la olla, el horno y los utensilios son de aquí.
- Para rehacerlo: `sh montar.sh` (une `src/*.js` en `custom.js`), `python3 datos.py`, `node render.cjs 4`, `plantilla/build.py ../n01_pastel_patata_dib --no-render` y `remezclar_voz.py . -4 200 build/rem.mp4 -6`.

## Resultado
- `n01_pastel_patata_dib.mp4`: **48,9 s** (igual que en 3D), 1080×1920, 30 fps, 9 escenas, **124 palabras**; voz desde 0,0 s.
- Audio: **−14,1 LUFS**, **pico real −1,9 dBTP**. `medir_voz.py`: `{"margen_db": 21.4, "graves_db": -9.5, "cumple": true}`
- ElevenLabs: **0 caracteres** (`--voz-seca`: 0; `voz/` es idéntica a la original).
- **No he podido escuchar el audio**: solo hay medidas.

control_cifras:
```
== n01_pastel_patata_dib
  3. pantalla: 500 g | voz: 500 g
  4. pantalla: 100 g, 15 min | voz: 100 g, 15 min
  5. pantalla: 1 kg | voz: 1 kg
  7. pantalla: 200 °C, 20 min | voz: 200 °C, 20 min
  8. pantalla: 10 min | voz: 10 min
  aviso · números en los dibujos (custom.js), míralos: 100 g, 500 g
  → cumple
```
El aviso son los subtítulos con cifra (tabla `CIF`); en los dibujos no hay números. El reloj del reposo barre 10 minutos exactos de esfera (60°).

## El plato
- **A · la fuente con la porción que se levanta** (`control/plato_a.png`): paleta, hilos de queso y las capas a la vista. **B · la porción servida** (`control/plato_b.png`), con lechuga y medio tomate.
- **Ganó la A**: cuenta el gancho sin leer nada (la porción sale entera), enseña mucha costra y a 150 px se reconocen la fuente, la porción y las capas. La B es el segundo plano del gancho.
- Rehecho antes de animar: la carne parecía legumbre (grano irregular, tonos más cálidos y más salsa); la costra tenía «gusanitos» y poco tostado; los bordes del puré parecían perlas; la pared de la fuente tenía una banda clara; la guarnición parecía acebo (ahora, lechuga y medio tomate).

Lista de comprobación:
- Volumen y sombras, tres cuartos: luz de arriba a la izquierda en todo; lado derecho en sombra, sombra propia y de contacto. ✔
- Brillos: aceite de la costra, jugo de la carne, esmalte de la fuente. ✔
- Textura: burbujas y zonas tostadas, grano de carne con salsa, zanahoria y cebolla, poros del puré. ✔
- Interior a la vista: puré, carne, puré y costra, en la porción y en el corte que queda en la fuente. ✔
- Caliente: vapor, hilos de queso que se estiran y se rompen. ✔
- Contraste: dorado y blanco sobre granate, con el borde azul. ✔
- Ancho: fuente + porción ≈ 75 % en el fotograma 0 (sin contar el mango, que sale por la derecha a propósito) y ≈ 87 % al final del acercamiento. ✔
- 150 px (`arranque_150.png`): se reconoce. ✔ · ¿Me lo comería? Sí. El mismo plato en el arranque y en el cierre.

## Arranque (arranque_zoom: SÍ)
Fotograma 0: la porción ya fuera de la fuente, en la paleta, con los hilos y las cuatro capas. Acercamiento ×0,98 → ×1,10 mientras sube; corte a 1,5 s a la porción que cae en el plato; corte a 2,9 s al primer plano.
Diferencia media de luminancia: 17,9 (0→1 s), 19,9 (1→2 s), 25,2 (0→2 s).

Bordes (`control/bordes.txt` y `control/bordes_cada_0.5s.jpg`): lo que toca el borde es a propósito (mango de la paleta, mango de la sartén y el plato en los primeros planos).

## Escenas
| # | Pantalla | Voz |
|---|---|---|
| 1 | Recetas de Navidad · Pastel de patata *gratinado* · la porción que no se desmorona | Pastel de patata gratinado, con una porción que sale entera y no se desmorona. |
| 2 | Así no · Con líquido, *se desmorona* | Si el relleno lleva líquido, al cortarlo se deshace. Jugoso, sí; con caldo, no. |
| 3 | El sofrito · 500 g de carne *bien hecha* · cebolla · zanahoria · ajo | Sofríe cebolla, zanahoria y ajo, y añade quinientos gramos de carne picada, hasta que no quede nada rosa. |
| 4 | El truco · Que reduzca *el tomate* · 100 g de tomate frito · 15 minutos | Cien gramos de tomate frito y quince minutos de fuego, hasta que casi no quede líquido. |
| 5 | El puré · 1 kilo de patatas, *puré espeso* · mantequilla y leche caliente | Un kilo de patatas cocidas, mantequilla y poca leche caliente: puré espeso. |
| 6 | El montaje · Puré, carne *y más puré* | En la fuente, una capa fina de puré, la carne y otra más gruesa. |
| 7 | Al horno · Queso por encima *y a gratinar* · 200 °C · 20 minutos | Queso rallado y al horno: doscientos grados, veinte minutos, hasta que se dore. |
| 8 | Antes de cortar · 10 minutos *de reposo* | Y no lo cortes aún: diez minutos de reposo, y las capas se asientan. |
| 9 | La porción *sale entera* | Ahora sí: corta, levanta y la porción sale entera. |

## Lo más flojo del dibujo
- La pared larga de la fuente es más lisa que la comida y ocupa mucho.
- La paleta apenas se ve bajo la porción: se lee sobre todo por el cuello y el mango.
- En la sartén, los trozos de verdura siguen blancos y cuadrados: no se les ve cambiar al pocharse.
- En «Así no», la porción cae por capas rígidas; lo que se deshace son los granos de carne y la salsa.
- Los surcos del puré en la olla son muy regulares.

## Fuentes (abiertas y leídas)
1. ¡Hola!: https://www.hola.com/cocina/noticias/20210506188992/pasteles-de-patata-faciles/ — «El relleno tiene que estar seco para que, al
   cortar el pastel, no se desmorone»; capa fina de puré abajo y más gruesa arriba; 200º, 20-25 minutos; reposo de unos 15 minutos «para que
   termine de compactarse antes de cortarlo»; leche caliente, poco a poco, para un puré más denso.
2. Diario del Sur: https://www.diariodelsur.com.co/noticias/este-pastel-de-carne-y-papa-al-horno-queda-jugoso-dorado-y-lleno-de-sabor —
   1 kg de patata, 500 g de carne, 100 ml de leche caliente, 2 cucharadas de mantequilla; cocinar hasta que se evapore la mayor parte del
   líquido; 190 °C, 20-25 minutos; reposo de 5-10 minutos: «permite que las capas se asienten y facilita cortar porciones sin que se desarmen».
3. Directo al Paladar: https://www.directoalpaladar.com/n/pastel-patata-carne-receta-facil-rapida-toque-british — 500 g de carne, 100 g de
   tomate frito, cebolla, zanahoria y ajo; unos 15 minutos más tras el tomate; puré, carne y puré; 200 ºC, 10 + 5 de gratinado.
4. Directo al Paladar: https://www.directoalpaladar.com/recetas-de-carnes-y-aves/pastel-de-carne-la-receta-que-nunca-falla — 6 personas,
   500 g de carne, 30 g de mantequilla; reducir hasta que «prácticamente no quede líquido en la sartén».
5. Directo al Paladar: https://www.directoalpaladar.com/recetas-de-carnes-y-aves/pastel-de-carne-gratinado-receta — 100 g de queso y 100 g de
   tomate frito (para 800 g de carne).
6. Consumer: https://www.consumer.es/alimentacion/pastel-de-patata-y-carne.html — salteado «escurrido» entre dos capas y dejar templar
   antes de desmoldar. Paulina Cocina (https://www.paulinacocina.net/pastel-de-papa/1206): 1 kg de patata y ½ kg de carne.

De dónde sale cada cifra: 1 kilo y 500 g (2 y Paulina Cocina) · 100 g de tomate (3 y 5) · 15 minutos (3; la 2 dice 10-12) · 200 °C (1 y 3) ·
20 minutos (1 y 2) · 10 minutos de reposo (dentro de lo que dan la 2, 5-10, y la 1, unos 15).

## Lo que no está contrastado
- Los 10 minutos de reposo son un punto intermedio: ninguna fuente da exactamente esa cifra sola.
- Los 100 g de tomate frito para 500 g de carne están en la 3; en la 5 son para 800 g.
- «Hasta que no quede nada rosa» es la señal casera de carne hecha; las fuentes dicen «hasta que pierda su apariencia cruda» o «cocinada del todo».
- «Para 4-6 personas»: la 4 da 6 personas con 500 g de carne; el margen es nuestro.
- La 1 cita a dos cocineros para el puré; no se nombra a nadie ni se usa ninguna receta de chef.
- El vídeo no se ha escuchado, solo medido.
