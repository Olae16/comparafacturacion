# Alcachofas en flor con jamón — reel de prueba libre (formato corto)

Trial reel para no seguidores, sin fechas. Del «cazador de recetas virales» solo se ha tomado la idea del plato; receta,
guion, voz, dibujos y música son nuestros (no se ha mirado ningún vídeo ni imagen de otras cuentas).

## Resultado
- `alcachofas_flor.mp4`: **44,8 s**, 1080×1920, 30 fps, **−14,1 LUFS**, pico real **−1,8 dBTP** (`master.py` copiado de
  `dia19_merluza_salsa_verde/`; la mezcla de `build.py` daba −14,6 LUFS y −1,4 dBTP).
- **111 palabras** de voz, 9 escenas. Voz desde 0,0 s; primer corte a 2,79 s.
- Gancho: pantalla «Crujientes fuera, *tiernas dentro*» (4 palabras) + píldora «alcachofas en flor con jamón»;
  voz «Crujientes por fuera y tiernas por dentro.» (la propuesta del encargo, partida: el nombre del plato pasa a la
  píldora y a la primera frase de la escena 2 para que el corte caiga antes del segundo 3). Se cumple: «tiernas» =
  confitado a 80 °C hasta que la puntilla entre sola; «crujientes» = freír a 180 °C boca abajo; «en flor» = cómo y
  cuándo se abren.
- Distintivo pequeño «Recetas de Navidad» sin número. Cierre sin fechas: «Crujen… *y se deshacen*» + «Cantidades en la
  descripción» + «Mándaselo a quien siempre pide alcachofas».

## Fotograma 0 (miniatura.png, sin texto)
Plato blanco en tres cuartos que ocupa casi todo el ancho, con tres alcachofas fritas abiertas en flor (pétalos dorados
con puntas tostadas y brillo, corazón claro y brillante a la vista en el centro), una loncha de jamón ibérico cayendo
encima, escamas de sal, vapor y destellos. En 1 s el jamón se ha posado sobre la flor de delante, cae la sal y entra un
tenedor; en 2 s el plano se ha acercado y el tenedor se clava en el corazón y saltan migas. Diferencia media de píxeles:
0→1 = 14,3; 1→2 = 11,9; 0→2 = 19,9. Prueba de los 150 px: `control/miniatura_150px.png` (se lee como flores doradas
con jamón en un plato; es la parte más floja: el plato, limitado por el ancho, ocupa la mitad central del alto).

## Escenas (9)
1. Gancho (plato, ver arriba).
2. El truco «Dos fuegos: suave y fuerte»: cazo con aceite a «80 °C · tiernas» → sartén con llamas a «180 °C · crujientes».
3. Paso 1 «Hojas duras, punta y pelillos»: alcachofa cruda (verde y morada); caen las hojas de fuera, el cuchillo quita
   la punta y una cucharilla saca la barba morada.
4. «Que no se oscurezcan» «Agua, limón y perejil» (chip: el ácido frena la oxidación): la que se queda en la tabla se
   oscurece (cruz roja); las del bol con limón y perejil siguen claras (visto bueno).
5. Paso 2 «Confitadas a 80 °C» (chip 40–60 min · hasta que estén tiernas): cazo, fuego mínimo, termómetro que sube a 80 y
   la puntilla entra sola.
6. Paso 3 «Ábrelas en flor» (chips: blandas, se abren sin romperse · y sécalas bien): los dedos abren la flor y el papel
   de cocina la seca; desaparecen las gotas.
7. Paso 4 «180 °C, boca abajo» (chip 2–3 min · hasta dorarse): sartén burbujeando, la flor boca abajo pasa de pálida a
   dorada y sale del derecho en la espumadera.
8. Paso 5 «Jamón ibérico y sal en escamas»: cae el jamón sobre una flor y luego la sal.
9. Cierre (plato de tres flores).

## Voz (ElevenLabs)
- Laura López (`yiWEefwu5z3DQCM79clN`), `eleven_multilingual_v2`, `stability` 0.45, `style` 0.3, `speed` 1.1 (como el
  extra 23). `--voz-seca` antes: 633 caracteres. Gastados: **633 caracteres** en una sola pasada (límite del encargo 1.200).
  Sin regeneraciones. Coste aproximado: 633 caracteres del plan del usuario (≈ 0,6 de cada 1.000 créditos; sin coste
  adicional). Ningún otro servicio de pago.
- Música: plantilla, `pluck` a 100 bpm, `transpose` +2, cascabeles 0,2, `pad` 0,6, volumen 0,25. Efectos de la plantilla.

## Fuentes (abiertas con curl y leídas)
- Directo al Paladar, «Receta de alcachofas fritas crujientes para guarnición»: limpiar (punta, hojas duras, pelillos,
  tallo); para que no se oxide, a un recipiente con agua y perejil (evitan el limón por el sabor); sartén con abundante
  aceite «procurando que no llegue a humear»; sal al final. (Laminadas, no en flor.)
  https://www.directoalpaladar.com/recetas-vegetarianas/receta-alcachofas-fritas-crujientes-para-guarnicion
- Directo al Paladar, «Flores de alcachofas al horno»: quitar un par de capas de hojas, cortar la punta «sin miedo», base
  plana; las abren en crudo boca abajo presionando con la palma («como si les diéramos un puñetazo»); horno 180 °C ~1 h.
  https://www.directoalpaladar.com/recetas-de-legumbres-y-verduras/alcachofas-al-punetazo-receta-ligera
- Directo al Paladar, «Los mejores trucos… alcachofas: fritas, plancha, confitadas…» (cocineros de restaurante; no se
  nombra a nadie): confitar a fuego mínimo (25 min) o el aceite a 90 °C ~10 min; «la alcachofa debe estar bien cubierta»
  para que no se oxide; contra el ennegrecimiento, agua fría con hielo, perejil y limón.
  https://www.directoalpaladar.com/ingredientes-y-alimentos/mejores-trucos-chefs-para-sacar-todo-sabor-a-tus-alcachofas-fritas-plancha-confitadas-asadas-guisadas
- ¡Hola!, «Alcachofas confitadas»: quitar tallo y primeras hojas; cubrir de AOVE; máximo 80 °C unos 40 min.
  https://www.hola.com/cocina/recetas/20191120154527/alcachofas-confitadas/
- ¡Hola!, «La alcachofa lo mejora todo: tres recetas…» (2026): confitar cubiertas, fuego muy bajo «sin que el aceite
  llegue a burbujear», 50–60 min hasta que estén tiernas al pincharlas; secar bien tras confitar; «Flores de alcachofa con
  jamón» (4 alcachofas y 80 g de jamón para 2): cocerlas, cortar la punta y «abre las hojas con cuidado para darles
  forma de flor»; frotarlas con limón o agua con limón o vinagre «evitará que se oxide y oscurezca».
  https://www.hola.com/cocina/recetas/20260414884075/recetas-faciles-temporada-alcachofa/
- Comiendo con Reyes (blog), «Alcachofas confitadas en flor»: bol de agua fría con limón y perejil; quitar unas 3 capas,
  cortar un tercio de la punta, sacar el pelillo; secarlas; aceite a 80 °C sin que hierva ~1,5 h, cubiertas con un círculo
  de papel; escurrir boca abajo y abrir con los dedos «desde fuera hacia el centro»; sal en escamas; «unas virutas de buen
  jamón por encima». https://www.comiendoconreyes.com/2017/12/alcachofas-confitadas-en-flor.html
- Nati recetas caseras (blog), «Flores de alcachofa fritas: crujientes por fuera y tiernas por dentro»: limón «la acidez
  retrasa el pardeamiento por oxidación»; ablandar antes (cocidas 12–20 min); abrir después de ablandar, sin forzar; secar
  «incluso entre los pétalos» (el agua hace saltar el aceite); freír a 170–175 °C, la parte abierta hacia abajo, 3–5 min,
  pocas a la vez. https://natirecetascaseras.com/2025/03/04/flores-de-alcachofa-fritas-un-bocado-crujiente-y-delicioso/
- MRM (fabricante de alcachofas confitadas, ficha de uso): freír las confitadas en aceite a 180–200 °C unos 2 min y
  abrirlas en flor; sal en escamas. https://www.mrm.es/portfolio-item/alcachofas-confitadas/
- Merca2, «Flores de alcachofa a la plancha con jamón»: 150 g de jamón ibérico o serrano en lonchas finas (para el pie).
  https://www.merca2.es/2025/04/03/flores-de-alcachofa-plancha-jamon-plato-exquisito-refinado-2176846/

## Cómo quedan los datos
- Método para abrirlas en flor: **ablandar primero (confitado) y abrir con los dedos** (Comiendo con Reyes, Nati, ¡Hola!,
  MRM). El golpe en crudo solo sale en una fuente (DAP, para horno): fuera.
- Oxidación: agua (fría) con limón y perejil (Comiendo con Reyes, Nati, ¡Hola!, DAP «trucos»; DAP fritas usa solo
  perejil). El porqué (el ácido retrasa el pardeamiento por oxidación): Nati y ¡Hola! («evitará que se oxide»).
- Confitado: unos 80 °C sin que hierva (¡Hola! 2019 y Comiendo con Reyes; ¡Hola! 2026 «sin que burbujee»); tiempo
  40–60 min (¡Hola! 40 min; ¡Hola! 2026 50–60 min) o hasta que estén tiernas al pincharlas.
- Fritura: 180 °C (MRM 180–200; Nati 170–175) y 2–3 min (MRM 2; Nati 3–5). El vídeo dice 180 °C; el pie, 170–180 °C.
  Boca abajo: Nati. Secarlas bien: Nati y ¡Hola!.
- Jamón ibérico y sal en escamas: Comiendo con Reyes (escamas + virutas de jamón), MRM (escamas), ¡Hola! y Merca2 (jamón).
- Cantidades del pie: 8 alcachofas para 4 (¡Hola!: 4 para 2); 150 g de jamón (Merca2; ¡Hola! 80 g para 2).

## Qué no pude confirmar (y cómo quedó)
- La temperatura exacta del confitado varía: 80 °C (¡Hola!, Comiendo con Reyes), 90 °C (cocinero en DAP), «fuego mínimo».
  Uso «unos 80 °C, sin que hierva».
- El tiempo del confitado va de 10–25 min (cocineros en DAP) a 1,5 h (Comiendo con Reyes). El vídeo dice 40–60 min y la
  señal «hasta que estén tiernas», que todas comparten.
- 180 °C para la fritura lo da el fabricante (MRM) y un blog da 170–175 °C; no encontré una receta de medio grande con la
  cifra para flores confitadas. Por eso el pie dice 170–180 °C.
- No encontré receta de RTVE, Consumer ni Hogarmanía de flores fritas (Consumer solo trae consejos generales). Que el
  perejil sea antioxidante (DAP) no lo digo: solo hablo del ácido del limón.
- Ningún nombre de cocinero ni restaurante, ni estrellas.

## Control
- `control/`: fotogramas 0, 1, 2 y uno cada 5 s (`f_XXs.jpg`), `bordes.txt` (90 fotogramas, uno cada 0,5 s: máximo de
  luminancia en los 40 px exteriores 42/255, ningún píxel > 100), `miniatura_150px.png`, y cifras a 300 px
  (`legible_300px_20s.png`, `legible_300px_30s.png`: «80 °C», «40–60 min» se leen).
- Cifras en Inter 800 (títulos, chips y rótulos del truco). Ninguna animación pasa por encima de un texto (las
  ilustraciones van entre y≈720 e y≈1410; los rótulos del truco son fijos).
- En el primer render, el cuchillo de la escena 3 salía por el borde derecho (fotograma 11,0 s) y la tabla de la escena 4
  rozaba el borde izquierdo: corregido y re-renderizado.
- Detalle menor que queda: en el gancho asoma un brillo blanco del borde del plato entre las dos flores de atrás.
