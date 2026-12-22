# Huevos rellenos · prueba libre (trial reel, formato corto)

Reel de prueba para gente que no sigue la cuenta (trial reel). Idea del consolidado del «cazador de recetas virales»: de ahí
solo sale **la idea del plato**. Receta, guion, voz, dibujos y música son nuestros; no se ha mirado ni imitado ningún vídeo,
imagen, texto ni música de otra cuenta. Sin fechas: sin «Día N», sin «mañana», sin «Nochebuena», sin la línea de la serie;
distintivo pequeño «Recetas de Navidad», sin número (como el extra 23 y los gambones). Sin nombres de chefs ni de restaurantes.
Relleno de atún (sin langostinos ni marisco).

## Resultado
- `huevos_rellenos.mp4`: **39,03 s**, 1080×1920, 30 fps, H.264 + AAC 192k.
- Audio (`master.py` del día 19, copiado; solo cambia el nombre del archivo): **−14,1 LUFS** integrados, **pico real −2,0 dBTP**
  (la mezcla de `build.py` daba −14,5 LUFS y −1,4 dBTP).
- **102 palabras** de voz, 7 escenas. Voz desde **0,0 s**; **primer corte a 2,61 s**.
- Fotogramas 0, 1 y 2: diferencia media de luminancia 13,8 (0→1), 11,3 (1→2), 17,3 (0→2): claramente distintos
  (`control/arranque_0_1_2s.jpg`).
- Bordes: 78 fotogramas (uno cada 0,5 s), máximo de luminancia en los 40 px exteriores = 45/255 (el propio fondo), ningún
  píxel claro (`control/bordes.txt`, `control/bordes_cada_0.5s.jpg`). En el primer render tocaban el borde derecho la cuchara
  del paso 4 (31 s), dos trozos de cáscara del paso 2 (19–20 s) y la fuente final por el acercamiento (38 s): giré la cuchara,
  centré los trozos, estreché la fuente del cierre y bajé su zoom de 1,05 a 1,03, y volví a renderizar.

## Gancho y arranque
- Pantalla: «Yema amarilla, *sin cerco verde*» + píldora «huevos rellenos de siempre». Voz: «Huevos rellenos de siempre, sin
  cerco verde.» (El gancho propuesto, partido: la promesa va al título y el nombre del plato a la píldora y a la voz.)
- **Fotograma 0** (`miniatura.png`, sin texto): fuente ovalada de cerámica verde salvia en tres cuartos con seis medios huevos
  rellenos (relleno amarillo en relieve con atún, capa de mayonesa brillante, pimentón y perejil); delante, grandes, medio
  huevo recién cortado con la **yema amarilla brillante sin cerco** y el protagonista relleno (clara blanca con brillos y
  sombra, relleno cremoso en relieve con vetas y trocitos de atún, mayonesa con destellos y pimentón). Fondo azul petróleo
  muy oscuro para que salten el blanco y el amarillo. A 150 px (`control/miniatura_150px.png`) se lee «fuente de huevos rellenos».
- Movimiento: 0→1 s el huevo relleno sube y gira hacia la cámara y el medio huevo con yema entra desde la izquierda;
  1→2 s cae pimentón sobre la mayonesa, los dos se inclinan y se acercan; acercamiento continuo de 0,94 a 1,03. El pimentón
  nunca sube por encima de y = 830 (el título acaba en ≈ 560).
- Se cumple: «sin cerco verde» → el error (por qué sale: azufre de la clara + hierro de la yema al cocerlos de más), el tiempo
  (10 min, 12 si son grandes) y el agua con hielo (corta la cocción, la yema se queda amarilla).

## Escenas (7) y voz
| # | Escena | Pantalla | Voz |
|---|---|---|---|
| 1 | gancho | Yema amarilla, sin cerco verde · «huevos rellenos de siempre» | Huevos rellenos de siempre, sin cerco verde. |
| 2 | El error | Cocerlos de más: cerco verde · «✓ en su punto» / «✗ de más» | El error: cocerlos de más. El azufre de la clara se junta con el hierro de la yema, y sale ese cerco verde. |
| 3 | Paso 1 | 10 min desde que hierve · «12 si son grandes» | Seis huevos al agua cuando ya hierva. Diez minutos; doce si son grandes. |
| 4 | Paso 2 | Agua con hielo · «corta la cocción y se pelan mejor» | Y directos a agua con hielo: corta la cocción, la yema se queda amarilla y se pelan mejor. |
| 5 | Paso 3 | Yemas, atún y mayonesa · «2 latas · 3 cucharadas» | Pártelos a lo largo. Chafa las yemas con dos latas de atún bien escurrido y tres cucharadas de mayonesa. |
| 6 | Paso 4 | Rellena y cubre · «más mayonesa y pimentón o perejil» | Rellena las claras, cubre con más mayonesa y un toque de pimentón o perejil. |
| 7 | cierre | Amarilla… y a la mesa · «Cantidades en la descripción» · «Mándaselo a quien siempre se come los huevos rellenos» | Guarda el vídeo: las cantidades, en la descripción. |

Dibujos (todos propios, SVG en `custom.js`): medio huevo con volumen en tres cuartos (curva de la clara con degradado,
brillo y sombra; cara del corte; yema con degradado y brillo, cerco verde regulable; hueco; relleno en relieve que crece, con
vetas y atún; capa de mayonesa con destellos; pimentón y perejil), huevo entero con cáscara morena y pelado, fuente de
cerámica, el error (a la izquierda medio huevo en su punto, yema amarilla; a la derecha, cocido de más, yema apagada con un
anillo gris verdoso bien visible desde que entra la escena, una flecha que lo señala y el azufre que viaja hacia la yema), olla con agua hirviendo y cuchara que mete los seis huevos con temporizador 0→10, bol de cristal con hielo donde caen
los huevos y un huevo que se pela solo, bol con yemas, dos latas de atún que se vuelcan, tres cucharadas de mayonesa y tenedor
que lo vuelve crema, tres claras que se rellenan, se cubren y se espolvorean. Cifras en Inter 800 (títulos, chips, relojes y
etiquetas), legibles a 300 px (`control/hoja_300px.jpg`). Nada animado pasa por encima de un texto.
Música y efectos sintetizados en local (`plantilla/music.py`, `marimba`, 104 bpm, `transpose` +3, cascabeles 0,15, volumen
0,25; `sfx.py`: hervor, hielo, chapoteo, pops). Tema CSS `HR` («azulejo de noche»).

## Voz (ElevenLabs)
- Laura López (`yiWEefwu5z3DQCM79clN`), `eleven_multilingual_v2`, `stability` 0.45, `style` 0.3, `speed` 1.1 (la del extra 23 y los gambones).
- `build.py --voz-seca` antes de gastar: 7 tomas, 544 caracteres. Generadas en una sola pasada: **544 caracteres**
  (límite del encargo: 1.200). Ninguna regeneración.
- Coste aproximado: 544 créditos del plan de ElevenLabs (unos 0,13–0,17 € al precio por carácter de los planes
  Starter/Creator). Ningún otro servicio de pago (ni Higgsfield ni Canva).

## Fuentes (abiertas con `curl -sSL -A "Mozilla/5.0"` y leídas)
1. Directo al Paladar, «Huevos rellenos de atún: una receta clásica, fácil y sabrosa que apetece siempre»:
   https://www.directoalpaladar.com/recetas-de-huevos-y-tortillas/huevos-rellenos-atun-receta-clasica-facil-sabrosa-que-apetece-siempre
   — 3 huevos, 120 g de atún en aceite, 15 g de tomate, mayonesa casera; huevos **al agua cuando arranca a hervir, 12 min**,
   después **agua helada «para cortar la cocción»** y pelar; partir a lo largo, chafar yemas con el atún escurrido y **dos
   cucharadas de mayonesa** (para 3 huevos).
2. Consumer, «Huevos rellenos de atún y mayonesa»:
   https://www.consumer.es/alimentacion/huevos-rellenos-de-atun-y-mayonesa.html
   — 8 huevos, 70 g de atún, 30 g de mayonesa, cebolleta, tomate; **«10 minutos, contando desde el momento en que el agua hierve
   otra vez»**; cortar a lo largo; yemas + atún escurrido + mayonesa; aderezo final con mayonesa.
3. ¡Hola!, «Los huevos rellenos de toda la vida, pero con un ingrediente que les da un toque irresistible»:
   https://www.hola.com/cocina/recetas/20260714912401/huevos-rellenos-de-toda-la-vida-pero-con-un-ingrediente-que-les-da-un-toque-irresistible/
   — 12 huevos, 3 latas de atún, 200 g de mayonesa; al agua hirviendo, con cuidado para que no se golpeen; **10–12 min según
   tamaño**; **agua muy fría con hielo** inmediatamente, «además de cortar la cocción… facilita el trabajo posterior»; la
   cocción excesiva **reseca la yema y provoca el tono verdoso**: «evita prolongar demasiado la cocción y enfría los huevos
   inmediatamente en agua con hielo»; escurrir bien el atún; mayonesa poco a poco; **pimentón dulce o ahumado** por encima;
   rellenar ya fríos y guardar en la nevera. (Lleva piparras; no las uso.)
4. Qué.es, «Cómo hacer unos huevos rellenos de atún y mayonesa»:
   https://www.que.es/cocina/como-hacer-huevos-atun-mayonesa.html
   — 8 huevos, 200 g de atún, 2 cucharadas de mayonesa; **10 min en agua hirviendo**; agua fría para **cascarlos «mucho más
   fácil»**; pimentón espolvoreado como decoración.
5. OkDiario, «Receta de huevos rellenos de atún»:
   https://okdiario.com/recetas/huevos-rellenos-atun-2537951
   — 150 g de atún (3 latas de 52 g); método de fuego apagado 10 min; **agua fría con hielo** «para que se interrumpa la cocción».
6. Excélsior, «¿Por qué la yema del huevo cocido sale verde o gris?»:
   https://www.excelsior.com.mx/estilo-de-vida/que-yema-huevo-cocido-sale-verde-gris
   — el verde es una reacción química: **hierro de la yema + azufre de la clara** → sulfuro ferroso, por cocción larga o
   alta; enfriar en agua helada porque dejarlos en agua caliente hace que la reacción continúe. No es peligroso.
7. El Comercio (Perú), «Cómo evitar que la yema de huevo cocido se ponga gris»:
   https://elcomercio.pe/mag/respuestas/como-evitar-que-la-yema-de-huevo-cocido-se-ponga-gris-nnda-nnni-noticia/
   — el calor remanente genera sulfuro de hierro en la yema; no hervir de más; enfriar en abundante agua fría.

## Cómo quedan los datos
- **10 min desde que hierve**: Consumer (10 desde que vuelve a hervir), ¡Hola! (10–12), Qué.es (10). **12 si son grandes**:
  ¡Hola! («según su tamaño») y Directo al Paladar (12).
- **Agua con hielo, corta la cocción**: Directo al Paladar, ¡Hola!, OkDiario, Excélsior. **Se pelan mejor**: Qué.es y ¡Hola!.
- **Cerco verde = cocción de más; azufre de la clara + hierro de la yema**: Excélsior y El Comercio (química); ¡Hola! (causa:
  cocción excesiva; remedio: no alargar y agua con hielo).
- **A lo largo; yemas + atún escurrido + mayonesa**: Directo al Paladar, Consumer, ¡Hola!, Qué.es.
- **Más mayonesa por encima**: Consumer (aderezo final). **Pimentón**: ¡Hola! y Qué.es. Perejil: lo pide el encargo como
  alternativa; las fuentes decoran con cebollino o eneldo (¡Hola!, Directo al Paladar).

## Qué no pude confirmar (y cómo quedó)
- **Proporciones para 6 huevos**: ninguna fuente usa 6 y no coinciden (por 6 huevos: 70 g a 240 g de atún; 1,5 a 4 cucharadas
  de mayonesa). «Dos latas pequeñas (≈ 110–120 g escurrido) y tres cucharadas» cae en medio del rango; el pie dice «poco a
  poco, hasta que quede cremoso» (¡Hola!) para no depender de la cifra.
- **«La yema se queda amarilla» gracias al hielo**: el hielo como freno de la reacción lo dan Excélsior, El Comercio y ¡Hola!;
  ninguna fuente de recetas española lo explica con química, por eso la voz dice solo «corta la cocción».
- **Perejil** por encima: ninguna de las fuentes abiertas lo usa; va como opción porque lo pide el encargo.
- **Huevos viejos/pH y hierro del agua** (otras causas del verde): una sola fuente; fuera.
- **El vinagre en el agua** (Directo al Paladar, Consumer): ¡Hola! dice que no es el truco; fuera.
- Hogarmanía y RTVE: no salieron en la búsqueda para esta receta; no los abrí.

## Archivos
`receta.json`, `custom.css` (tema `HR`), `custom.js`, `master.py` (copia del día 19), `voz/` (7 tomas + json), `pie.txt`
(1.343 caracteres, 5 hashtags, sin fechas), `miniatura.png` (fotograma 0 sin texto), `control/` (fotogramas 0, 1, 2 y cada
5 s, `arranque_0_1_2s.jpg`, miniatura a 150 y 300 px, hoja a 300 px, bordes). `plantilla/`, `PROCESO.md` y las demás
carpetas no se han tocado.

## Revisión 1 (devuelto por la escena del error)
- Fallo: en la escena «Cocerlos de más: cerco verde» (≈ 5 s) los dos huevos tenían la yema amarilla limpia; el cerco solo
  aparecía al final de la escena, con el reloj pasado de 10. El dibujo contradecía el rótulo.
- Arreglo: el huevo de la derecha sale ya **cocido de más**, con la yema pálida y apagada y un anillo gris verdoso grueso
  (doble trazo), y lo señala una flecha amarilla. Al lado, el de la izquierda está **en su punto** (yema amarilla). Rótulos
  en Inter 800, «✓ en su punto» / «✗ de más». Quité el reloj (0→15) porque, con el cerco visible desde el principio,
  contradecía el dibujo. Se lee a 300 px (`control/error_300px.png`).
- Sin cambios en la voz (**0 caracteres nuevos**), ni en los tiempos ni en las demás escenas. Vuelto a montar y masterizar:
  39,03 s, −14,1 LUFS, pico real −2,0 dBTP; bordes 45/255 como máximo; arranque 13,8 / 11,3 / 17,3. `control/` actualizado.

## Pendiente
- Nada del encargo. Detalle menor: la cuchara del paso 4 rellena desde arriba sin tocar la clara; se entiende, pero es el gesto más flojo.
