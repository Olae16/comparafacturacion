# Gambones al horno · prueba libre (trial reel, formato corto)

Reel de prueba para gente que no sigue la cuenta (trial reel). Idea n.º 4 del «cazador de recetas virales»: de ahí solo
sale **la idea del plato**. Receta, guion, voz, dibujos y música son nuestros; no se ha mirado ni imitado ningún vídeo,
imagen, texto ni música de otra cuenta. Sin fechas: sin «Día N», sin «mañana», sin «Nochebuena», sin la línea de la
serie; distintivo pequeño «Recetas de Navidad», sin número (como el extra 23). Sin nombres de chefs ni de restaurantes.

## Resultado
- `gambones_horno.mp4`: **44,63 s**, 1080×1920, 30 fps, H.264 + AAC 192k.
- Audio (`master.py` del día 19, copiado; solo cambia el nombre del archivo): **−14,1 LUFS** integrados, **pico real −1,9 dBTP**
  (la mezcla de `build.py` daba −14,6 LUFS y −1,3 dBTP).
- **116 palabras** de voz, 9 escenas. Voz desde 0,0 s; **primer corte a 2,84 s**.
- Fotogramas 0, 1 y 2: diferencia media de luminancia 11,8 (0→1), 10,6 (1→2), 16,7 (0→2): claramente distintos.
- Bordes: 89 fotogramas (uno cada 0,5 s), máximo de luminancia en los 40 px exteriores = 40/255, ningún píxel claro
  (`control/bordes.txt`, `control/bordes_cada_0.5s.jpg`). En el primer render una antena rozaba el borde izquierdo
  (x = 39 px, a 2,5 s) por el acercamiento del gancho: bajé el zoom final de 1,07 a 1,05 y volví a renderizar.

## Gancho y arranque
- Pantalla: «Jugosos *en 8 minutos*» + píldora «gambones al horno» (el gancho propuesto, partido: el nombre del plato va a
  la píldora y a la voz). Voz: «Gambones al horno, jugosos en ocho minutos.»
- **Fotograma 0** (`miniatura.png`, sin texto): fuente ovalada de cerámica crema con filete azul, en tres cuartos, con
  seis gambones naranjas brillantes con majado verde y sal gruesa sobre un fondo de jugo dorado con perejil, y delante
  un gambón más grande con la cola pelada (la carne blanca con vetas rosadas, a la vista); vapor y destellos.
  Fondo pizarra oscura para que el naranja salte. A 150 px (`control/miniatura_150px.png`) se lee «gambones en una fuente».
- Movimiento: 0→1 s un tenedor levanta el gambón pelado hacia la cámara (crece de 1,3 a 1,45); 1→2 s gira y gotea
  jugo; acercamiento continuo de 0,95 a 1,05. El tenedor no llega a tocar el título.
- Se cumple: «8 minutos» (paso 4, con temporizador 0→8), «jugosos» (el error: pasarse = secos/goma; el porqué:
  calor fuerte y poco tiempo; la señal de punto; pintarlos con su jugo).

## Escenas (9) y voz
| # | Escena | Pantalla | Voz |
|---|---|---|---|
| 1 | gancho | Jugosos en 8 minutos | Gambones al horno, jugosos en ocho minutos. |
| 2 | El error | Un minuto de más… y son goma | El error: dejarlos de más. Se pasan enseguida y quedan secos, como de goma. |
| 3 | Paso 1 | Horno a 200 °C · «bien caliente antes de meterlos» | Horno a doscientos grados, y bien caliente antes de meterlos. |
| 4 | Paso 2 | Ajo, perejil y aceite · «3 dientes · 3 cucharadas de perejil» | Maja tres dientes de ajo con perejil y un buen chorro de aceite de oliva. |
| 5 | Paso 3 | Enteros, con su cáscara · «majado y sal gruesa por encima» | Enteros y con su cáscara, que protege la carne. Píntalos con el majado y sal gruesa por encima. |
| 6 | Paso 4 | 8 min y fuera · «+1 si son muy grandes» | Ocho minutos; uno más si son muy grandes. Calor fuerte y poco tiempo: se hacen antes de secarse. |
| 7 | Cómo saber | Naranja fuera, blanco dentro | Están cuando la cáscara se pone naranja intenso y la carne pasa de translúcida a blanca. |
| 8 | Paso 5 | Píntalos con su jugo · «y pan para mojar» | Al sacarlos, píntalos con su jugo. Y pan, para mojar. |
| 9 | cierre | Jugosos… y a la mesa · «Cantidades en la descripción» · «Mándaselo a quien siempre se pide los gambones» | Guarda el vídeo: las cantidades, en la descripción. |

Dibujos (todos propios, SVG en `custom.js`): gambón con volumen (anillos con sombra y brillo, cabeza con rostro, ojo,
patas, antenas y abanico de cola; color crudo gris azulado → naranja hecho → marrón reseco; carne translúcida → blanca),
fuente de cerámica en tres cuartos, reloj que no para y gambón que se encoge y agrieta (error), horno con pantalla
0→200 °C y resistencias que se encienden, mortero con ajos, perejil, mano y aceitera, temporizador 0→8 min con los
gambones que pasan de grises a naranjas, brocha y pan que moja. Cifras en Inter 800 (títulos, chips, pantalla del
horno y temporizador), legibles a 300 px (`control/hoja_300px.jpg`). Nada animado pasa por encima de un texto.

## Voz (ElevenLabs)
- Laura López (`yiWEefwu5z3DQCM79clN`), `eleven_multilingual_v2`, `stability` 0.45, `style` 0.3, `speed` 1.1 (la del extra 23).
- `build.py --voz-seca` antes de gastar: 9 tomas, 635 caracteres. Generadas en una sola pasada: **635 caracteres**
  (límite del encargo: 1.200). Ninguna regeneración.
- Coste aproximado: 635 créditos del plan de ElevenLabs (en torno a 0,15–0,20 € al precio por carácter de los planes
  Starter/Creator). Ningún otro servicio de pago (ni Higgsfield ni Canva). Música y efectos sintetizados en local
  (`plantilla/music.py`, `pluck`, 108 bpm, `transpose` +1, cascabeles 0,2, volumen 0,25; `sfx.py`).

## Fuentes (abiertas con `curl -sSL -A "Mozilla/5.0"` y leídas)
1. Directo al Paladar, «Gambones al horno: receta económica para disfrutar del marisco»:
   https://www.directoalpaladar.com/recetas-de-pescados-y-mariscos/gambones-al-horno-receta-economica-para-disfrutar-marisco
   — 6–8 gambones, 2 dientes de ajo, sal gruesa, AOVE, vino o cava opcional (50 ml). Quitar bigotes, enteros en fuente
   de cerámica, aceite y ajo picado; **190 °C arriba y abajo, 15 min**; al sacarlos, pintar la superficie «que se habrá
   resecado un poco» con la brocha mojada en los jugos; pan para los jugos.
2. Directo al Paladar, «Langostinos al horno…»:
   https://www.directoalpaladar.com/recetas-de-pescados-y-mariscos/receta-langostinos-al-horno-para-disfrutar-al-maximo-minimo-esfuerzo-tiempo-record
   — 6 langostinos, 1 ajo, 4 ramas de perejil, sal gruesa o en escamas, AOVE: picadillo de ajo, perejil, sal y aceite por
   encima; **180 °C arriba y abajo, «12 minutos justos»**; pan para la salsa de aceite, ajo y perejil.
3. ¡Hola!, «Gambones al horno, receta navideña fácil…»:
   https://www.hola.com/cocina/recetas/20241217734996/gambones-al-horno-receta/
   — 20 gambones, 4 ajos, perejil majado en mortero, aceite y sal por encima; **190 °C, 15 min**. Consejo: «Hornea siempre
   a temperatura alta (190–200 ºC) y no más de 15 minutos para que queden dorados por fuera y jugosos por dentro».
4. ¡Hola!, «Receta de langostinos al horno»:
   https://www.hola.com/cocina/recetas/20241224737510/langostinos-al-horno/
   — 20 langostinos, 2 ajos; horno 180–200 °C; en una sola capa; **unos 8 minutos a 180 °C** «o hasta que veamos que
   tienen un color rosado»; echar por encima el jugo que sueltan; descongelar bien los congelados.
5. OkDiario, «Tiempo de cocción del gambón: minutos exactos para que quede jugoso»:
   https://okdiario.com/recetas/tiempo-coccion-gambon-15755704
   — gambones medianos de 20–25 g; horno: **«Tiempo ideal: 8 minutos a 200 °C. Si son muy grandes, sube a 9 minutos,
   pero no más»**; hechos cuando la cáscara es rojo intenso y la carne deja de ser translúcida; «unos segundos de más lo
   vuelven seco»; descongelar en la nevera.
6. Qué.es, «Cómo hacer gambas y langostinos al horno»:
   https://www.que.es/cocina/hacer-gambas-langostinos-horno.html
   — gambas: 5–6 por persona, majado de ajo, perejil y sal gruesa, **200 °C unos 10 min** (menos si son pequeñas), listas
   cuando están naranjas; langostinos: 20 unidades, 3 ajos, 3 cucharadas de perejil, AOVE, **180 °C, 8 min**.
7. El Español (Cocinillas), receta de gambones al horno con vino y pimentón:
   https://www.elespanol.com/cocinillas/recetas/20260715/ruben-cocinero-gambones-ricos-no-hacen-plancha-cocinan-ml-vino-pimenton/1003744322445_30.html
   — 10 gambones XL, 3 cucharadas de perejil; **180 °C, 10 min** para XL (calibre 20/30); «se hornean con cáscara, que
   protege la carne»; «el gambón está listo cuando la carne pasa de translúcida a blanca y opaca y la cáscara adquiere un
   tono anaranjado intenso»; descongelar en la nevera y secarlos. (La receta es de un cocinero con nombre; no se nombra
   y no seguimos su aliño de vino y pimentón: solo uso los datos técnicos.)
8. Moncloa.com, «Las gambas a la sal en 10 minutos»:
   https://www.moncloa.com/2026/08/23/gambas-a-la-sal-10-minutos-3419533/
   — 180 °C, 6–8 min («si son gambones, estás en el límite de 8»); pasarse «convierte el aperitivo en una goma»; la
   cáscara protege la carne. Solo para contrastar tiempos y el «goma».

## Cómo quedan los datos
- **200 °C**: OkDiario (8 min a 200 °C) y Qué.es (200 °C para gambas); ¡Hola! da 190–200 °C «temperatura alta». Otras
  dos usan 180 °C y dos 190 °C.
- **8 minutos**: OkDiario (200 °C, gambones medianos), ¡Hola! langostinos (8 min a 180 °C), Qué.es langostinos (8 min a
  180 °C); Moncloa, 6–8. **+1 si son muy grandes**: OkDiario (9 min, «no más»); El Español da 10 min a 180 °C para XL.
- **Enteros y con cáscara** (no en mariposa): así los hacen todas las fuentes; «la cáscara protege la carne», El Español
  y Moncloa. Ninguna fuente abierta los abre en mariposa, así que el vídeo no lo hace.
- **Aliño**: majado de ajo, perejil y aceite (¡Hola! gambones, Qué.es) o picadillo (DAP langostinos), sal gruesa encima
  (DAP ×2, ¡Hola!, Qué.es). 3 dientes de ajo (Qué.es para 20; ¡Hola! 4 para 20; DAP 2 para 6–8); 3 cucharadas de perejil
  (Qué.es y El Español).
- **Cantidad**: 16–20 gambones para 4 (Qué.es 5–6 por persona; ¡Hola! 20).
- **Señal de punto**: cáscara naranja intenso + carne de translúcida a blanca (OkDiario y El Español; Qué.es «naranja»,
  ¡Hola! «rosado»).
- **Pintarlos con su jugo al sacarlos**: DAP gambones (brocha con los jugos) y ¡Hola! langostinos (echar el jugo por encima).
- **El porqué** («calor fuerte y poco tiempo: se hacen antes de secarse»): ¡Hola! («temperatura alta y no más de 15 min…
  jugosos por dentro»), OkDiario («unos segundos de más lo vuelven seco») y Moncloa («horno corto… pasarse = goma»).

## Qué no pude confirmar (y cómo quedó)
- **Temperatura y minutos exactos**: las fuentes no coinciden (180 °C 8–12 min; 190 °C 15 min; 200 °C 8–10 min). La
  combinación «200 °C, 8 min» solo la da una fuente (OkDiario); «8 min» lo dan tres y «200 °C» dos. Dos recetas
  fiables (DAP, ¡Hola!) los hacen 15 min a 190 °C: por eso el error no dice «15 minutos», solo «dejarlos de más», y la
  descripción da la señal de punto para no depender solo del reloj.
- **«+1 minuto si son muy grandes»**: solo OkDiario lo da así (9 min); El Español apoya alargar para XL (10 min, a 180 °C).
- **Tamaño en gramos**: solo OkDiario (20–25 g el mediano); no va ni en el vídeo ni en el pie.
- **Cantidad de aceite**: ninguna fuente la da en cucharadas; queda «un buen chorro».
- **Una sola capa**: solo ¡Hola! langostinos (DAP los monta ligeramente); fuera.
- **Cabezas y cadmio** (AESAN, citado por El Español): una sola fuente abierta; fuera del pie.
- Hogarmanía, Consumer y RTVE: no salieron en la búsqueda para esta receta; no los abrí.

## Archivos
`receta.json`, `custom.css` (tema `GH`, «pizarra y brasa»), `custom.js`, `master.py` (copia del día 19), `voz/`
(9 tomas + json), `pie.txt` (1.202 caracteres, 5 hashtags, sin fechas), `miniatura.png` (fotograma 0 sin texto),
`control/` (fotogramas 0, 1, 2 y cada 5 s, `arranque_0_1_2s.jpg`, miniatura a 150 y 300 px, hoja a 300 px, bordes).
`plantilla/`, `PROCESO.md`, `CALENDARIO.md` y las demás carpetas no se han tocado.

## Pendiente
- Nada del encargo. Detalle menor que queda: la aceitera del paso 2 vierte desde arriba a la derecha y el chorro
  es fino; se entiende, pero es el dibujo más flojo.
