# Pastel de patata gratinado · n01, reel del feed (formato corto)

Tipo: CLÁSICO, sin variación y sin ninguna petición (ni en voz, ni en pantalla, ni en el pie). arranque_zoom: SÍ.

## Resultado
`n01_pastel_patata.mp4`: **48,9 s**, 1080×1920, 30 fps, 9 escenas, **124 palabras**. ElevenLabs: **685 caracteres** (Laura López, 0.45 / 0.3 / 1.1), sin
regenerar ninguna toma. Música: `plantilla/music.py` (marimba, 100 bpm), volumen 0,20. **−14,1 LUFS, pico real −1,9 dBTP**.

medir_voz: `{"margen_db": 21.4, "graves_db": -9.5, "cumple": true}`. La mezcla normal daba graves −6,9 y no cumplía; se remezcló con
`python3 remezclar_voz.py . -4 200 build/rem.mp4 -6`, que ya incluye el máster.

control_cifras:
```
== n01_pastel_patata
  3. pantalla: 500 g | voz: 500 g
  4. pantalla: 100 g, 15 min | voz: 100 g, 15 min
  5. pantalla: 1 kg | voz: 1 kg
  7. pantalla: 200 °C, 20 min | voz: 200 °C, 20 min
  8. pantalla: 10 min | voz: 10 min
  aviso · números en los dibujos (custom.js), míralos: 100 g, 500 g
  → cumple
```
El aviso de «números en los dibujos» son los subtítulos con cifra (tabla `CIF` de custom.js); en los dibujos no hay números. El reloj del
reposo barre 10 minutos exactos de esfera.

## El plato
- **A · la fuente con la porción que se levanta** (`control/plato_a.png`): paleta, hilos de queso y las capas a la vista, dentro y fuera.
- **B · la porción servida en plato** (`control/plato_b.png`), con rúcula y tomatitos.
- **Ganó la A**: cuenta el gancho sin leer nada (la porción sale entera), enseña mucha más costra y a 150 px se reconocen fuente,
  porción y capas. La B se usa como segundo plano del gancho.
- Rehecho antes de animar: la carne parecía legumbre (grano más fino, irregular y con más salsa); la costra era una lámina pálida
  (burbujas, zonas tostadas y goteo por el canto); el puré tiraba a verdoso; los hilos se cortaban a la mitad.

Lista de comprobación:
- Volumen y sombras, tres cuartos: 3D propio con luz, sombra y oclusión reales. ✔
- Brillos: grasa de la costra, salsa de la carne, esmalte de la fuente. ✔
- Textura: burbujas del queso, grano de la carne con zanahoria y cebolla, puré irregular. ✔
- Interior a la vista: puré, carne, puré y costra, en la porción y en el hueco de la fuente. ✔
- Caliente: vapor e hilos de queso. ✔
- Contraste: dorado y blanco sobre granate; borde azul. ✔
- Ancho: fuente + porción ≈ 80 % en el fotograma 0 (el mango de la paleta sale por la derecha, a propósito). ✔
- 150 px (`arranque_150.png`): se reconoce. ✔ · ¿Me lo comería? Sí. El mismo modelo en el arranque y en el cierre.

## Técnica
Trazador de rayos propio en C++, sin Blender ni modelos externos: `3d/pastel.cpp`. Secuencias: `3d/secuencias.py`; montaje: `custom.js`;
vídeo: `3d/montar.sh`. Las imágenes intermedias van en `build/` (no se suben; se rehacen en unos 30 min).
`g++ -O3 -march=native -ffast-math -fopenmp 3d/pastel.cpp -o build/pastel`, y después `python3 3d/secuencias.py`.

## Arranque
Fotograma 0: la porción ya levantada con la paleta y los hilos; «Pastel de patata *gratinado*» y «la porción que no se desmorona».
Acercamiento ×0,93 → ×1,05 mientras sube; corte a 1,6 s al plato servido; corte a 3 s al primer plano de las capas.
Diferencia media de luminancia: 18,9 (0→1 s), 22,0 (1→2 s), 25,9 (0→2 s).

Bordes (`control/bordes.txt`, cada 0,5 s): limpios. Por los lados solo salen, a propósito, el mango de la paleta, el de la sartén y el plato en
los primeros planos.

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
