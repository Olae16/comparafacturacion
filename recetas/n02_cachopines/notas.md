# Cachopines de lomo · n02, reel del feed (formato corto)

variación: 2 · MANOS EN EL FOTOGRAMA 0 · petición: COMENTAR · arranque_zoom: NO
portada_ms: 4300

La petición sale una vez en voz y una en pantalla, en el cierre: «¿De lomo o de ternera?» (la misma en `comentario.txt`). En el pie no hay petición.
Sin nombres de chefs ni marcas, sin fechas, sin promesas de salud. No se dice que esta versión sea «la auténtica»: «la versión pequeña del cachopo asturiano».

## Las imágenes son 3D propio (como n30_uvas y plato_pollo_ajillo)
Modeladas y calculadas en local con Blender/Cycles: gratis, sin servicios de pago ni IA de imagen. Nuevo en `3d/cach.py`, `platos.py`, `manos.py` y
`escenas.py`: el empanado con miles de migas sueltas, el corte con sus capas, el queso fundido, filetes, lonchas, fuentes, sartén con aceite. `lib.py`, `base.py`,
`sopa.py`, `pollo.py` son utilidades de otros reels (cámara, luces, ruido). Mano: malla de `@webxr-input-profiles/assets` (MIT, `3d/mano_LICENSE.txt`), con
otra pose y la piel algo más mate y con más poro.

## Resultado
- `n02_cachopines.mp4`: **48,8 s**, 1080×1920, 30 fps, H.264 + AAC. **122 palabras**, 9 escenas; voz desde 0,0 s.
- Audio: **−14,1 LUFS**, **pico real −1,9 dBTP**. Mezcla y máster con `remezclar_voz.py . -5 200` (`master.py` va como copia, no hizo falta). Música
  `plantilla/music.py` (marimba, 102 bpm), volumen 0,20, sin contrabajo ni bombo.
- `medir_voz` → `{"margen_db": 18.8, "graves_db": -9.5, "cumple": true}`
- `control_cifras`:
  ```
    3. pantalla: 4, 8, 4, 4 | voz: 4, 8, 4, 4
    8. pantalla: 3 min, 0.5 | voz: 0.5, 3 min
    → cumple
  ```
  El «0.5» es la palabra «medio» de «fuego medio», no una cantidad. A ojo, en los dibujos: 8 filetes, 4 lonchas de jamón y 4 de queso en la tabla; 1 y 1 en el
  cachopín que se rellena (4 y 4 entre cuatro); reloj «3 min». En la sartén caben 3 de los 4: van por tandas.
- ElevenLabs: Laura López, **838 caracteres** (máximo 1.000): 673 de la primera pasada y 165 al partir en dos la frase de los ingredientes. `--voz-seca` antes de
  las dos. **No la he podido escuchar**: solo hay medidas.

## El plato
- **A · uno abierto como un libro, con dos enteros detrás** (`control/plato_a.png`): el queso cuelga de un trozo a otro y cae al plato.
- **B · las dos mitades apiladas** (`control/plato_b.png`).
- **Ganó la A**: enseña dos cortes grandes en vez de dos pequeños, las hebras de queso cuentan «recién partido» y a 150 px se leen el rebozado, el jamón y el queso.
  En la B el queso tapa la mitad de abajo y el plato queda medio vacío.
- Rehecho antes de animar: capas demasiado finas, jamón que no se veía, queso verdoso, carne rosada (ahora blanca, bien hecha), migas que parecían gravilla.

Lista de comprobación:
- Volumen y sombras, tres cuartos: luz real y sombra en plato y mesa. ✔
- Brillos: queso y jamón. ✔ · Textura: miga suelta e irregular, fibras de la carne. ✔
- Interior a la vista desde el fotograma 0: carne, jamón, queso, carne. ✔
- Caliente: vapor y queso que cae. ✔ · Contraste: dorado, rojo y amarillo sobre verde botella; limón y perejil. ✔
- Ancho: la comida ocupa ≈ 80 % de 1080; el plato, ≈ 97 %, sin cortarse. ✔
- A 150 px (`control/plato_a_150.png`): se reconoce como carne empanada con queso. ✔
- ¿Me lo comería?: sí. El mismo plato en el arranque y en el cierre. Punto débil: la carne, muy blanca, puede recordar al pollo; «lomo» lo dice el título.

## Arranque
- **Fotograma 0** (`arranque.png`; `miniatura.png`, sin textos): dos manos pasan un cachopín por el pan rallado y, detrás y en alto, el plato con uno abierto y el queso
  cayendo. En cada mano se ven pulgar e índice; los otros dedos quedan en parte detrás de la pieza.
- **Corte a 1,4 s** al plato terminado. La cámara no se acerca: gira despacio alrededor, los trozos se separan y el queso cae.
- Diferencia media de gris: 12,5 (0→1) · 34,0 (1→2) · 39,6 (0→2). La de 0→1 es la más baja: es el mismo plano, con el vaivén de las manos.
- `portada.png`: el plato terminado, con el título y la píldora enteros.

## Escenas
| # | s | Pantalla | Voz |
|---|---|---|---|
| 1 | 0,0 | Recetas de Navidad · Cachopines de lomo *con el queso dentro* · hasta que los cortas | Cachopines de lomo: crujientes por fuera y con el queso dentro, hasta que los cortas. |
| 2 | 5,4 | ¿Qué son? · El cachopo, *en pequeño* | Son la versión pequeña del cachopo asturiano. |
| 3 | 8,1 | Para 4 cachopines · 8 filetes *de lomo, finos* · 4 lonchas de jamón serrano · 4 lonchas de queso que funda | Para cuatro cachopines: ocho filetes finos de lomo, cuatro lonchas de jamón serrano y cuatro lonchas de queso que funda. |
| 4 | 15,9 | La carne · Aplánalos *con un mazo* · más finos y más tiernos | Aplánalos con un mazo: más finos y más tiernos. |
| 5 | 19,4 | El relleno · Que no asome *por ningún lado* · jamón, queso y otro filete (tic) | Dentro, el jamón y el queso; encima, otro filete. Y que el relleno no asome. |
| 6 | 25,6 | El truco · Aprieta bien *los bordes* · si no, el queso se sale (aspa) | Aprieta bien los bordes: si queda un hueco, el queso se sale en la sartén. |
| 7 | 30,3 | El empanado · Harina, huevo *y pan rallado* · en ese orden y bien cubiertos | Ahora, harina, huevo y pan rallado, en ese orden y bien cubiertos. |
| 8 | 36,5 | A la sartén · Unos 3 minutos *por cada lado* · aceite caliente, a fuego medio (reloj 3 min) | Fríelos en abundante aceite caliente, a fuego medio: unos tres minutos por cada lado, hasta que el cerdo esté bien hecho. |
| 9 | 44,8 | ¿De lomo *o de ternera?* | Y ahora, mójate: ¿de lomo o de ternera? |

## Fuentes (abiertas y leídas)
1. Anna Recetas Fáciles, «Cachopines de lomo»: filetes de lomo aplanados entre dos papeles de horno «hasta que sean grandes y finos», jamón serrano, queso; harina, huevo
   y pan rallado; «asegúrate de que están bien sellados los bordes para que no se salga el queso»; aceite bien caliente.
   https://www.annarecetasfaciles.com/cachopines-de-lomo.html
2. La cocina de David, «Mini cachopos de lomo»: **8 filetes de lomo, 4 lonchas de jamón serrano, 4 de queso**, 1 huevo; «con cuidado de que no sobresalga el jamón ni el
   queso»; harina, huevo y pan rallado «en ese orden, y procurando que queden bien sellados para que no se salga el queso».
   http://lacocinadedavidayala.blogspot.com/2017/02/mini-cachopos-de-lomo.html
3. Cookpad, «Cachopo de lomo de cerdo»: la misma proporción (4 filetes, 2 lonchas de jamón serrano, 2 de queso); golpes de mazo «para que la carne se ablande»; poca sal.
   https://cookpad.com/es/recetas/16649916
4. Canal Cocina, «Mini cachopos de cerdo» (con cecina): filetes finos, apretar los bordes, palillo si no cierran, 2 huevos para 8; «temperatura media-alta», el aceite «no
   muy caliente» para que no queden «tostados por fuera y crudos por dentro»; **2 a 3 minutos por cada lado**. https://canalcocina.es/receta/mini-cachopos-de-cerdo-con-verduras
5. Público, cachopo de ternera: a fuego medio, «**unos tres minutos por cada cara**»; queso que pueda fundirse bien.
   https://www.publico.es/culturas/recetas/receta-cachopo-ternera-casero.html
6. Directo al Paladar, cachopo asturiano: «un queso tierno, que se funda bien»; aceite no demasiado caliente «para que se hagan bien por dentro»; 3–4 minutos por lado; doble
   empanado, opcional. https://www.directoalpaladar.com/recetas-de-carnes-y-aves/receta-cachopo-asturiano-ternera-jamon-queso
7. ¡Hola!, cachopos y sanjacobos: el «empanado doble», con unos minutos de reposo, para que el relleno no se salga.
   https://www.hola.com/cocina/noticias/20200928620583/cachopos-sanjacobos-cordonbleu-diferencias-recetas/
8. La cocina de Inma Micó, cachopos de lomo: jamón serrano y queso tierno, 2 huevos para 8 filetes. https://lacocinadeinmamico.blogspot.com/2019/02/cachopos-de-lomo-de-cerdo.html

Qué sostiene cada dato: 8 + 4 + 4 (2 y 3) · aplanar (1, 3, 5, 6) · relleno sin asomar (2) y sin pasarse (5) · bordes sellados (1, 2 y 4) · orden (todas las que
llevan harina) · 3 minutos por lado (4, 5 y 6) · queso tierno que funda (6 y 8) · doble empanado, solo en el pie (6 y 7).

## Lo no contrastado o con diferencias
- **El fuego no es unánime**: 1, 2 y 3 dicen aceite bien caliente; 4, 5 y 6, medio o no demasiado fuerte. El vídeo dice «aceite caliente, a fuego medio». Ninguna da grados: no se dicen.
- **El tiempo**: 5 y 6 son de cachopo de ternera; el de cerdo (4) da 2–3 minutos. Una receta asturiana en rollitos (Asturias Mundial) da 5. Por eso «unos» y «hasta que el cerdo esté bien hecho».
- **Que el relleno no asome** lo dice así solo la 2; las demás hablan de sellar y apretar los bordes. El rato de frío solo lo trae la 5: fuera.
- La 1 pone 2 + 2 lonchas por cachopín con ingredientes que no le cuadran (6 lonchas para 6): se sigue la proporción de 2 y 3.
- Asturias Mundial desaconseja los filetes finos porque se secan; el resto los pide finos.
- 2, 3 y 8 son recetas de aficionados. La receta exacta no se ha cocinado.
- La cuña de limón del pie y del dibujo es una guarnición corriente, sin fuente propia.

## Bordes y archivos
- `control/bordes_cada_0.5s.jpg` y `bordes.txt`: por los lados solo salen, a propósito, los brazos (escenas 1 y 6) y el cachopín que entra en la 7. El subtítulo no tapa comida.
- Por encima de y ≈ 660 se pinta el fondo limpio en las escenas de cocina: lo que cae y el mango del mazo se funden bajo la píldora.
- Para rehacer: `PY=<python con bpy> 3d/render_todo.sh`, `3d/montar.py`, `plantilla/build.py` y `remezclar_voz.py . -5 200 <salida>`. Para no repetir el 3D: extrae
  `3d/clips/<escena>.mp4` a `build/clips/<escena>/%04d.jpg` y el último fotograma de cada escena de cocina a `build/limpio/<escena>.jpg`.
