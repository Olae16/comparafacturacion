# Cachopines de lomo · n02, versión en DIBUJO

variación: 2 · MANOS EN EL FOTOGRAMA 0 · petición: COMENTAR · arranque_zoom: NO
portada_ms: 2900

- **De dónde sale el guion**: de `recetas/n02_cachopines/` (la versión en 3D, que no se ha tocado). Copiados sin cambios: guion, rótulos, píldoras, cifras, orden, `publicacion.md`, `comentario.txt`, `titulo_youtube.txt`, música y `voz/` entera.
  En `receta.json` solo cambia el `slug`. La petición sale una vez en voz y una en pantalla, en el cierre: «¿De lomo o de ternera?». En el pie no hay petición.
- **Toda la imagen es nueva**: canvas 2D pintado en `custom.js`. Ni Blender, ni trazador, ni fotogramas de la versión en 3D. De ella se aprovechan la composición del plato y el orden de los planos.
- De `n01_pastel_patata_dib` / `n30_tarta_turron_dib` se reutilizan los útiles de dibujo (degradados, contornos, vapor) y la base del plato de loza. El empanado, el corte, el queso, las manos, la carne, el mazo, la sartén y los cuencos son de aquí.
- Para rehacerlo: `sh montar.sh`, `python3 datos.py`, `node render.cjs 4`, `node control.cjs` y `sh final.sh`. Hoja de prueba: `sh ctl.sh 0,2.9 2 720`.

## Resultado
- `n02_cachopines_dib.mp4`: **48,8 s** (igual que en 3D), 1080×1920, 30 fps, 9 escenas, **122 palabras**; voz desde 0,0 s.
- Audio: **−14,1 LUFS**, **pico real −1,9 dBTP**. `medir_voz.py`: `{"margen_db": 18.8, "graves_db": -9.5, "cumple": true}`
- ElevenLabs: **0 caracteres** (`--voz-seca`: 0; `voz/` es idéntica a la original).
- **No he podido escuchar el audio**: solo hay medidas.

`control_cifras.py`:
```
  3. pantalla: 4, 8, 4, 4 | voz: 4, 8, 4, 4
  8. pantalla: 3 min, 0.5 | voz: 0.5, 3 min
  → cumple
```
El «0.5» es la palabra «medio» de «fuego medio», no una cantidad. A ojo, en los dibujos: 8 filetes, 4 lonchas de jamón y 4 de queso en la tabla; 1 y 1 en el cachopín que se rellena; reloj «3 min». En la sartén caben 3 de los 4: van por tandas.

## El plato
- **A · uno abierto en dos, con las caras hacia aquí, y otro entero detrás** (`control/plato_a.png`). **B · media pieza grande y otra entera apoyada** (`control/plato_b.png`).
- **Ganó la A**: enseña dos cortes, las hebras de queso entre las mitades cuentan «recién partido» y llena el plato de lado a lado. La B enseña un corte más grande, pero deja el plato medio vacío y se lee como un bocadillo cortado.
- Rehecho antes de animar: pieza demasiado alta (parecía un pan), miga de un solo tono, carne grisácea, filo del corte recto como una tabla, hebras de alambre, jamón a rayas.

Lista de comprobación:
- Volumen y sombras, tres cuartos: luz de arriba a la izquierda, cada miga con su tono, sombra propia y de contacto. ✔
- Brillos: queso, jamón, limón y filo del plato. ✔ · Textura: miga suelta e irregular, con zonas más tostadas; fibra de la carne; veta del jamón. ✔
- Interior a la vista desde el fotograma 0: costra, lomo, jamón, queso, lomo. ✔
- Caliente: vapor y queso que cae y hace charco. ✔ · Contraste: dorado, granate y amarillo sobre verde botella; limón y perejil. ✔
- Ancho: la comida ocupa ≈ 85 % de 1080; el plato, ≈ 95 %, sin cortarse. ✔
- A 150 px (`control/plato_a_150.png`): se reconocen el empanado, el corte y el queso. ✔
- ¿Me lo comería?: sí. El mismo plato en el arranque y en el cierre. Punto débil: la carne, muy clara, puede recordar al pollo; «lomo» lo dice el título.

## Arranque (arranque_zoom: NO)
- **Fotograma 0** (`arranque.png`; `miniatura.png`, sin textos): dos manos, con los cinco dedos a la vista, aprietan un cachopín contra el pan rallado; detrás, el plato con uno abierto y el queso cayendo.
- Cámara quieta. **Corte a 1,4 s** al plato terminado: las mitades se separan, las hebras se estiran y el queso cae. **Corte a 3,35 s** al mismo plato más de cerca (otro encuadre, sin acercamiento).
- Diferencia media de gris: 9,6 (0→1 s) · 30,3 (1→2 s) · 35,8 (0→2 s). La de 0→1 es la más baja: mismo plano, con el vaivén de las manos.
- `portada.png` (2.900 ms): el plato terminado, con el título y la píldora enteros.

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

Bordes (`control/bordes.txt`): lo que toca el borde es a propósito (brazos, mango del mazo y de la sartén, el filete que entra en la escena 7 y el plato en el plano cercano). El subtítulo no tapa comida.

## Lo más flojo del dibujo
- La vuelta en la sartén es un giro simple: la pieza se aplana un instante a mitad del salto.
- Las dos manos son la misma, en espejo; al apretar se mueven enteras, los dedos no se doblan.
- El filete crudo cambia de tamaño al aplanarlo, pero no se hunde justo donde golpea el mazo, y nadie sujeta el mango.
- El plano más cercano corta el plato por los lados.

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
