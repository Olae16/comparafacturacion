# Redondo de ternera relleno al horno · n28, reel del feed (formato LARGO, gancho reforzado)

variación: 6 · lista para capturar · petición: COMPARTIR · arranque_zoom: SÍ

Reel del feed para el 28-12 a las 20:30, si el dueño lo aprueba. Una sola variación (pantalla QUIETA final con los
ingredientes y «Haz captura») y una sola petición (COMPARTIR, en voz y en pantalla, una vez, justo después del truco clave:
«Mándaselo a quien cocina en Nochevieja en tu casa»; se repite la misma frase en el pie, ninguna otra petición). Distintivo
pequeño «Recetas de Navidad», sin número. Sin «Día N», sin fechas, sin nombres de chefs ni restaurantes, sin promesas de
salud. Modelos: n25 y n26 (escenas propias, `timing`, máster y `remezclar_voz.py`).

**Título:** «Redondo de ternera relleno, jugoso de verdad». En pantalla, desde el fotograma 0: «Redondo relleno, *jugoso de
verdad*» + píldora «el truco no está en el relleno». El nombre del plato sale en el título y en la primera palabra de la voz
(el reel del día anterior anuncia «el redondo relleno»).

## Resultado
- `n28_redondo_relleno.mp4`: **85,0 s**, 1080×1920, 30 fps, H.264 + AAC 192k.
- **212 palabras** de voz, 16 escenas, voz desde **0,0 s**. 212 / 85,0 s = **2,49 palabras por segundo** sobre la duración
  total (2,6 sobre el tiempo con voz). La toma de Laura López a `speed` 1.1 sale a ≈ 2,7 por segundo; para acercarme al
  ≈ 2,3 del encargo sin gastar otra vez en voz, alargué las pausas entre escenas (`timing`: lead 0,15 s y tail 0,4 s), que
  además dejan respirar los dibujos. Bajar la velocidad de la voz habría costado regenerar todo (otros 1.129 caracteres) y
  pasar del máximo de 1.500.
- Audio: **−14,1 LUFS** integrados, **pico real −1,9 dBTP**.
- Música: `plantilla/music.py` (pluck, 96 bpm, −2 semitonos, cascabeles 0,2, pad 0,5), **volumen 0,2**; en la remezcla,
  −4 dB más y paso alto a 200 Hz. Sin contrabajo ni bombo.
- **medir_voz.py** (salida literal del vídeo entregado): `n28_redondo_relleno.mp4 {"margen_db": 17.5, "graves_db": -8.4, "cumple": true}` → **cumple**.
  - Cómo se llegó: `build.py` + `master.py` (copia del del día 19, vía n26) daba −14,1 LUFS, −1,7 dBTP, pero
    `{"margen_db": 13.6, "graves_db": -6.7, "cumple": false}`. Remezcla con `remezclar_voz.py` (copia de la de n26: igual que
    `herramientas/remezclar.py` más una ecualización suave de la voz, paso alto 140 Hz y estante −4,5 dB a 220 Hz):
    `python3 n28_redondo_relleno/remezclar_voz.py n28_redondo_relleno -4 200 <salida>` → cumple. Misma voz, 0 caracteres.
- **control_cifras.py**: **cumple** (salida literal más abajo).

## El plato (lo primero)
Dos propuestas dibujadas antes de animar nada, renderizadas a tamaño completo y a 150 px (`prueba_plato.py A|B`):
- `control/plato_a.png` (+ `_150`): **A «fuente»**, la pieza atada, larga, en diagonal sobre la fuente, con cuatro lonchas
  en abanico. Se reconoce el redondo atado, pero las caras quedan pequeñas y de canto: a 150 px el relleno se pierde y las
  lonchas parecen una fila de rodajas de embutido.
- `control/plato_b.png` (+ `_150`): **B «primer plano»**, la pieza en tres cuartos, cortada hacia el espectador, y una loncha
  gruesa que se separa. **Ganó B**: la cara del corte es enorme y se lee a 150 px (espiral de carne con el jamón y el piquillo
  y el huevo cocido en el centro), deja la loncha que se separa para el movimiento del fotograma 0 y sigue viéndose el hilo
  de la pieza.
- La primera versión de las dos no llegaba: la espiral era demasiado regular y roja (parecía una diana o un rollo de
  embutido), la costra era lisa como un bizcocho brillante y la salsa encima parecía chocolate. Lo rehíce antes de animar:
  costra fina e irregular con motas tostadas, grietas y pimienta; la carne abomba entre los lazos del hilo; carne más parda
  (asada, no rosa) con fibras que siguen la vuelta y vetas de cocción entre vueltas; jamón más oscuro y piquillo a trozos; el
  canto de cada loncha también tostado; salsa más rojiza, fina y con brillos, que baja en goterones redondos; patatas asadas
  partidas.
- Comparado con los arranques de `extra20_pure_robuchon/`, `n25_croquetas_berasategui/` y `libre_gambones_horno/`: mismo
  nivel de acabado (volumen, brillo, fondo oscuro que separa). No se reutiliza ningún dibujo de otra carpeta.


**Segunda vuelta al plato (pedida por el publicador tras e5e30ed; solo dibujo, mismas tomas de voz, 0 caracteres, mismo
audio):**
1. El corte parecía una diana o un embutido. Ahora hay UNA espiral irregular de 1,5 vueltas: la carne es más ancha y
   rosada-parda, con fibras largas que siguen la vuelta y una juntura más oscura entre capas. El jamón y el piquillo tienen
   grosor variable y asoman a trozos. El huevo cocido es más grande (≈ un tercio del diámetro), irregular y algo descentrado.
2. La salsa parecía chocolate. Ahora es jugo de asado pardo rojizo y translúcido (degradado con transparencia), con brillo
   y contornos redondeados (curvas suaves). Los goterones de la loncha y de la cara tienen la punta redonda, sin picos.
3. El extremo izquierdo de la pieza era liso como un tronco. La textura de costra va recortada al contorno del cuerpo y
   llega hasta el borde, con motas, grietas, pimienta y brillos de jugo. El hilo se ve hundido: surco oscuro y carne que
   abomba con luz a los dos lados.
4. La fuente pasa a ≈ 85 % del ancho. Las patatas están más doradas, con zonas tostadas.
5. La loncha del error (seca) ya no se confunde con la buena: carne gris, canto pardo grisáceo, jamón y piquillo apagados,
   grietas, sin jugo ni brillos.
`control/plato_a.png` y `plato_b.png` están renderizados de nuevo con estas piezas. A 150 px y al lado de
`n28_bunuelos_bacalao/arranque.png` llega al mismo nivel: se lee como carne asada rellena, con el huevo bien visible.

Lista de comprobación (fotograma 0 y cierre, que son el mismo plato):
- **Volumen y sombras; tres cuartos, nunca plano**: cilindro con luz de arriba, sombra en la fuente, fuente oval con canto y
  sombra; vista en tres cuartos. ✔
- **Brillos donde toca**: velo de salsa sobre la costra, salsa recién echada sobre la loncha con su reflejo, charco con brillos y
  gotas de grasa doradas, jugo que brilla en la cara del corte. ✔
- **Textura que se lea**: costra tostada con motas y grietas; fibras de la carne siguiendo la espiral; veta de grasa del jamón. ✔
- **Interior a la vista**: la loncha que se separa enseña la espiral (carne, jamón, piquillo) y el huevo cocido. ✔
- **Vapor o goteo (caliente)**: vapor difuminado saliendo del corte, chorro de salsa desde la cuchara y gotas que caen. ✔
- **Contraste**: costra parda y carne asada contra la fuente blanca con filo dorado; patatas doradas, zanahoria naranja y
  tomillo verde alrededor; fondo azul petróleo muy oscuro. ✔
- **Ancho ≈ 85 %**: la fuente ocupa ≈ 84 % del ancho en el fotograma 0 (escala 0,91) y ≈ 90 % a 1,3 s; se reconoce a
  tamaño completo y a 150 px (`arranque_150.png`, `control/miniatura_150px.png`). ✔
- «¿Me lo comería?»: sí; se lee como carne asada con relleno, no como bizcocho ni brazo de gitano (costra parda irregular,
  fibras, hilo de cocina, huevo).
- El mismo plato, con la misma calidad, en el arranque, en el segundo gancho (primer plano) y en el cierre. ✔

## Arranque, gancho y fotograma 0 (`arranque_zoom`: SÍ)
- **Fotograma 0** (`arranque.png`, `miniatura.png` sin texto): fuente blanca en tres cuartos con el redondo atado, ya
  cortado; una loncha gruesa se separa hacia la derecha con el relleno a la vista (espiral de jamón y piquillo, huevo cocido
  en el centro); una cuchara echa un chorro de salsa brillante sobre la loncha; vapor; patatas, zanahoria y tomillo.
- **Acercamiento** al plato de 0 a 1,3 s (escala 0,91 → 0,97) mientras la loncha se separa y cae la salsa.
- **Primer corte a 1,3 s**: primer plano enmarcado de la loncha (la salsa baja por la cara del corte). **Segundo corte a 3,4
  s**: otro ángulo, también enmarcado, de la pieza atada con su hilo. Cambio de escena a 6,0 s.
- Fotogramas 0, 1 y 2 claramente distintos: diferencia media de luminancia 19,2 (0→1), 23,4 (1→2) y 31,3 (0→2) (`control/arranque_0_1_2s.jpg`, `control/tira_0-5s.jpg`).
- Gancho: promesa «jugoso de verdad» (voz 0,0–2,8 s y título desde el fotograma 0) + incógnita «el truco no está en el
  relleno» (píldora en pantalla desde el fotograma 0; dicha de 3,2 a 5,6 s).
- **Error típico** de 6,0 a 11,4 s: «alargar el horno para que se dore: el redondo es magro y se seca».
- **Segundo gancho** a 42,4 s (50 % del vídeo): «Y ahora, lo que lo deja jugoso» (primer plano del corte), justo antes del
  paso clave (horno suave y tapado, termómetro, reposo). Cumple la incógnita: el truco está en el horno y el reposo.
- **COMPARTIR** a 66,5 s, en voz y en pantalla, una vez, después del reposo (el truco clave).
- **Cierre** que vuelve al plato del principio (misma fuente, misma loncha y salsa).
- **Lista para capturar**: 81,4–85,0 s (3,6 s), pantalla QUIETA (todo `raw`, sin animación ni motas del fondo, que tapa un
  fondo opaco propio), con «📸 Haz captura», los ingredientes con cantidades y una línea de horno. Es la única pantalla quieta
  y no hay antes otra tarjeta de ingredientes.

## Escenas (16) y voz
| # | s | Pantalla | Voz |
|---|---|---|---|
| 1 | 0,0 | gancho · Redondo relleno, *jugoso de verdad* · píldora «el truco no está en el relleno» | Redondo de ternera relleno, jugoso de verdad. Y el truco no está en el relleno. |
| 2 | 6,0 | El error · Alargar el horno… y queda seco | El error: alargar el horno para que se dore. El redondo es magro y se seca. |
| 3 | 11,8 | Paso 1 · La carne, abierta · 1.200 g de redondo · en una pieza | Pide mil doscientos gramos de redondo, abierto en una sola pieza. |
| 4 | 16,5 | Paso 2 · El relleno · 100 g de jamón serrano · piquillos · 2 huevos cocidos | Cúbrelo con cien gramos de jamón serrano, piquillos y dos huevos cocidos. |
| 5 | 21,4 | Paso 3 · Enrollar y atar · firme, sin que se salga | Enróllalo firme, sin que se salga el relleno, y átalo con hilo de cocina. |
| 6 | 26,4 | Paso 4 · Dorar en la cazuela · por todos lados | Dóralo bien en la cazuela, por todos lados: el dorado se hace aquí, no en el horno. |
| 7 | 32,7 | Paso 5 · La base de la salsa · 1 cebolla · 1 zanahoria · 2 ajos · 100 ml de vino · 250 ml de caldo | En la misma cazuela, una cebolla, una zanahoria y dos ajos. Cien mililitros de vino blanco y doscientos cincuenta mililitros de caldo. |
| 8 | 42,4 | giro · Y ahora… lo que lo deja jugoso | Y ahora, lo que lo deja jugoso. |
| 9 | 45,5 | Paso 6 · 180 °C y tapado · 1 h, más o menos · caldo en el fondo | Al horno, a ciento ochenta grados, tapado, con el caldo solo en el fondo. Una hora, más o menos. |
| 10 | 52,7 | Paso 7 · 74 °C en el centro · termómetro hasta el relleno | Sin alargarlo. Pincha el termómetro hasta el centro del relleno: a setenta y cuatro grados, está. |
| 11 | 60,3 | Paso 8 · 10 min de reposo · tapado · con el hilo puesto | Y antes de cortar, diez minutos de reposo, tapado y con el hilo puesto: así no se desmonta. |
| 12 | 66,5 | COMPARTIR · Mándaselo a quien cocina en Nochevieja en tu casa | Mándaselo a quien cocina en Nochevieja en tu casa. |
| 13 | 69,8 | Paso 9 · La salsa · verduras y jugo, triturados | Tritura las verduras con el jugo: esa es la salsa. |
| 14 | 73,6 | Paso 10 · Rodajas de un dedo · quita el hilo antes | Quita el hilo y corta rodajas de un dedo de grosor. |
| 15 | 77,3 | cierre · Jugoso… hasta el centro | Jugoso hasta el centro, y con salsa para mojar pan. |
| 16 | 81,4 | captura (quieta) · Haz captura · ingredientes | Haz captura: aquí tienes todo. |

Dibujos (todos propios, SVG en `custom.js`): redondo atado en tres cuartos con costra tostada, hilo y salsa; loncha con
la cara del corte (espiral de carne asada con fibras, jamón con su veta, piquillo, huevo cocido); fuente con guarnición;
horno con la pieza que se oscurece y reloj que no para, y loncha seca, gris y agrietada con aspa roja; tabla con el redondo
crudo que el cuchillo abre y la lámina que se extiende; jamón, piquillos y dos huevos que caen sobre la lámina; la lámina
que se enrolla y seis lazos de hilo; cazuela al fuego donde el rollo pasa de crudo a dorado, con aceite que chisporrotea y
pinzas; cebolla, zanahoria y ajo que caen, jarras de 100 ml de vino y 250 ml de caldo que vierten, y el rollo que vuelve;
horno con la cazuela tapada, «180 °C» en el panel y reloj «1 h»; termómetro hasta el centro y pantalla «74 °C» con barra
que se llena y marca verde; papel de aluminio que tapa el rollo y reloj «10 min»; móvil con el plato y avión de papel;
batidora en la cazuela, los tropezones desaparecen y la salsa queda lisa; tijera fuera el hilo, cuchillo y dos rodajas con
la marca del grosor. Cifras en Inter 800. Los números de los dibujos (100 ml, 250 ml, 180 °C, 1 h, 74 °C, 10 min) coinciden
con títulos, píldoras, voz y pie (comprobados a ojo). Nada animado pasa por encima de un texto.
- Bordes: 171 fotogramas (uno cada 0,5 s), máximo de luminancia en los 40 px exteriores = **52/255** (fondo y motas; peor a 53,5 s), ningún objeto en el borde (`control/bordes.txt`, `control/bordes_cada_0.5s.jpg`). En el primer pase el título de la pantalla
  de captura («Redondo de ternera relleno», a 90 px) llegaba a los lados (250/255): bajado a 76 px. En otro pase el plato del
  gancho, ampliado a 1,1–1,3, se salía por los lados: ahora el plano general va a escala 0,86–0,95 y los planos cercanos van
  enmarcados.

## Voz (ElevenLabs)
- Laura López (`yiWEefwu5z3DQCM79clN`), `eleven_multilingual_v2`, `stability` 0.45, `style` 0.3, `speed` 1.1 (la de los
  cortos recientes y n25/n26). Cabecera `xi-api-key: proxy-injected`.
- `build.py --voz-seca` antes de gastar: 16 tomas, 1.129 caracteres. Generadas: **1.129 caracteres** en total (límite del
  encargo: 1.500). Ninguna regeneración.
- Ningún otro servicio de pago. Música y efectos sintetizados en local.

## Receta: qué se eligió y por qué
- **Pieza**: redondo de ternera abierto en una sola pieza («ábremelo para rellenar»), enrollado y atado. Cantidad para 6:
  1.200 g (Recetas de Rechupete). Otras fuentes usan aleta o falda abierta en lámina (DAP, Cookpad): la técnica es la misma.
- **Relleno**: jamón serrano + piquillos + huevo cocido, el clásico de DAP (aleta rellena: jamón serrano, piquillos, huevos
  cocidos) y de Cookpad (2 huevos cocidos, 100 g de jamón serrano, pimientos morrones). 100 g de jamón: Rechupete y Cookpad.
  Rechupete usa espinacas y queso en vez de huevo y piquillo: esa variante no se usa ni se menciona.
- **Clave (que no quede seco)**:
  - El redondo es magro y tiende a quedar seco: ¡Hola! («apenas tiene grasa»), Rechupete («es largo y tiene poca grasa»),
    El Español (carnicera: «el redondo de por sí siempre es seco»).
  - El error de alargar el horno para dorar: Rechupete («si alguna vez se te ha quedado el redondo seco, no lo dejes más
    tiempo en el horno solo para que se dore por fuera: eso ya se hace en la cazuela»); DAP («cuando la carne esté hecha pero
    jugosa la sacamos»).
  - Dorar antes en la cazuela / sellar: Rechupete, ¡Hola! (redondo), DAP (aleta rellena), Cookpad.
  - Horno a 180 °C: Rechupete, DAP (redondo asado), DAP (carne rellena al horno). Tapado y con el caldo en el fondo:
    Rechupete (y DAP redondo al horno, tapado). Una hora, más o menos: Rechupete (1 h–1 h 15) y DAP redondo asado (180 °C,
    «una hora, aproximadamente»).
  - 74 °C en el centro del relleno: Rechupete y USDA FSIS (relleno a 165 °F / 73,9 °C).
  - Reposo 10 min tapado: ¡Hola! (redondo: «tapa con papel de aluminio para dejar reposar 10 minutos»), Rechupete (10–15 min,
    cubierta con aluminio y con el hilo puesto, para que el relleno no se mueva al quitarlo), DAP redondo al horno (10 min).
    Que reposada se corta mejor: DAP (rosbif: «además de ser más fácil de cortar») y DAP (redondo a la naranja).
- **Salsa**: cebolla, zanahoria y ajo rehogados en la misma cazuela, vino blanco y caldo; se trituran las verduras con el jugo:
  Rechupete (200 g cebolla, 160 g zanahoria, 2 ajos, 100 ml vino, 250 ml fondo; tritura), ¡Hola! (tritura), DAP redondo al
  horno (batidora) y DAP redondo asado (chino).
- **Corte**: rodajas de un dedo (Rechupete); ¡Hola! (lomo relleno) corta filetes de 1,5 cm.

## Lo que no pude confirmar (y no sale en el vídeo)
- Cuántos piquillos: ninguna fuente da número; en la lista sale «piquillos» sin cantidad.
- Lazos de hilo «cada 3–4 cm»: solo Rechupete; fuera del vídeo y del pie.
- «Sellar para que no pierda jugo»: no lo afirma ninguna fuente con fundamento; no se dice (el dorado se presenta solo como
  dorado, y el error es alargar el horno para conseguirlo).
- «Cortar sin apretar el cuchillo»: solo Rechupete; fuera.
- El truco del bacon por fuera (El Español, carnicera): una sola fuente; no se usa.
- Chefs: ninguna de las recetas usadas está atribuida a un chef. La ficha de RTVE abierta era la del programa (presentado por
  un chef) sin receta de redondo: no se usa.

## Fuentes (abiertas con `curl -sSL -A "Mozilla/5.0"` y leídas)
1. Recetas de Rechupete, «Redondo de ternera relleno, el asado del domingo en familia» (Rubén Amorín):
   https://www.recetasderechupete.com/redondo-de-ternera-relleno/
2. Directo al Paladar, «Carne de ternera rellena al estilo tradicional» (Esther Clemente):
   https://www.directoalpaladar.com/recetas-de-carnes-y-aves/como-hacer-carne-de-ternera-rellena-al-estilo-tradicional-receta
3. Directo al Paladar, «Redondo de ternera asado: la receta tradicional»:
   https://www.directoalpaladar.com/recetas-de-carnes-y-aves/receta-tradicional-de-redondo-de-ternera-asado
4. Directo al Paladar, «Redondo al horno»: https://www.directoalpaladar.com/recetas-de-carnes-y-aves/redondo-al-horno-receta
5. Directo al Paladar, «Carne rellena al horno»: https://www.directoalpaladar.com/recetario/carne-rellena-al-horno
6. Directo al Paladar, «Roast beef»: https://www.directoalpaladar.com/recetas-de-carnes-y-aves/receta-roast-beef
7. Directo al Paladar, «Redondo de ternera a la naranja»: https://www.directoalpaladar.com/recetas-de-carnes-y-aves/redondo-de-ternera-a-la-naranja-receta
8. ¡Hola!, «Cómo hacer redondo de ternera para que quede jugoso, tierno y lleno de sabor»:
   https://www.hola.com/cocina/recetas/20251013860866/como-hacer-redondo-de-ternera-jugoso-tierno-sabroso/
9. ¡Hola!, «Redondo de cerdo relleno al horno»: https://www.hola.com/cocina/recetas/20230314228170/redondo-cerdo-relleno/
10. Consumer, «Carne de ternera rellena»: https://www.consumer.es/?p=53170 (rellenos, bridar, salsa con los jugos, reposar y
    cortar en rodajas).
11. Consumer, «Redondo de ternera»: https://www.consumer.es/alimentacion/redondo-de-ternera.html (dorar, salsa pasada por el
    pasapurés, rodajas no muy gruesas).
12. El Español, «Begoña, carnicera: para que la ternera quede jugosa en el horno…»:
    https://www.elespanol.com/ciencia/20261129/begona-carnicera-ternera-quede-jugosa-horno-no-pongas-sal-capa-bacon/1003744474166_0.html
13. Cookpad (receta de usuario), «Redondo de ternera, a mi manera»: https://cookpad.com/es/recetas/98557
14. USDA FSIS (temperatura segura del relleno, 165 °F): https://www.fsis.usda.gov/es/node/6122 (citado por el buscador; no
    abierto con curl).

## control_cifras.py (salida literal)
```
== n28_redondo_relleno
  3. pantalla: 1200 g | voz: 1200 g
  4. pantalla: 2, 100 g | voz: 100 g, 2
  7. pantalla: 100 ml, 250 ml, 1, 1, 2 | voz: 2, 100 ml, 250 ml
  9. pantalla: 180 °C, 1 h | voz: 180 °C, 1 h
  10. pantalla: 74 °C | voz: 74 °C
  11. pantalla: 10 min | voz: 10 min
  16. pantalla: 250 ml, 100 ml, 1, 1, 2, 2, 100 g, 1200 g, 180 °C, 1 h, 74 °C, 10 min | voz: —
  aviso · escena 7: sin unidad, pantalla 1, 2 y voz 2
  aviso · números en los dibujos (custom.js), míralos: 1 h, 10 min, 100 ml, 180 °C, 250 ml, 74 °C
  → cumple
```
Los avisos son las cifras sin unidad de la escena 7 («1 cebolla · 1 zanahoria» en pantalla; la voz dice «una cebolla, una
zanahoria», que la herramienta trata como artículo) y los números de los dibujos, revisados a ojo: coinciden.

## Entrega
`n28_redondo_relleno.mp4`, `receta.json`, `custom.css`, `custom.js`, `miniatura.png` (fotograma 0 sin texto), `arranque.png`,
`arranque_150.png`, `publicacion.md`, `comentario.txt`, `titulo_youtube.txt`, `control/` (plato_a, plato_b, fotogramas 0, 1,
2 y cada 5 s, arranque_0_1_2s, tira 0–5 s, bordes), `master.py`, `remezclar_voz.py`, `prueba_plato.py` (renderiza las
propuestas del plato), `control.py` (genera `control/`), `voz/` (tomas y marcas de tiempo).
