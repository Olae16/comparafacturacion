# El menú de la semana · Nº 0 (muestra) — notas de producción

Para revisión del CEO. **No publicado ni enlazado en ningún sitio.**

## Qué hay en esta carpeta

| Archivo | Qué es |
|---|---|
| `index.html` | Página autónoma, móvil primero (cuerpo 20 px). Las tres tipografías (Fraunces, Caveat e Inter, todas con licencia libre SIL OFL 1.1, textos en `tipografias/`) van incrustadas en base64: la página no llama a Google Fonts ni a ningún otro servidor (la única dirección externa es el enlace de wa.me). Las fuentes (URLs) **no** van dentro de la página: `generar.py` las quita del JSON incrustado; solo están en `menu.json` y aquí. Esquema de la semana en la primera pantalla, 7 recetas, 7 cenas, lista de la compra con casillas (localStorage con try/catch), «ya lo tengo» para despensa, botón de WhatsApp (wa.me), modo cocina con «Léemelo» (speechSynthesis, voz es-ES), botón de imprimir para la nevera. |
| `menu_semana_muestra.pdf` | A4, **8 páginas**, cuerpo de 11 pt (ver «Revisión 1»). |
| `menu_nevera.pdf` | A4, 2 hojas: la semana a toda página con letra grande (más el recuadro «cocina una vez, come dos») y la lista con casillas. |
| `menu.json` | Datos estructurados (los campos pedidos, más `tiempos`, `como_saber_que_esta`, `cambio`, `tipo` y `unidad` por ingrediente). |
| `comprobar_menu.py` | Control de calidad: sale con código 1 si algo no cuadra. |
| `construir_menu.py` | Donde se escriben las recetas. La lista de la compra **se suma** desde las recetas, nunca se escribe a mano. |
| `prueba_movil.cjs` | Prueba en móvil emulado (iPhone 13 y Pixel 7) del botón de WhatsApp y de «Léemelo». Salida en `control/prueba_movil.txt`. |
| `tipografias/` | Inter (woff2) y las licencias OFL de Inter, Fraunces y Caveat. |
| `plantilla.html`, `generar.py`, `pdf.cjs` | Fábrica: `python3 generar.py` rehace menu.json, index.html y los dos PDF. Sirve para los números siguientes. |

## La semana

| Día | Comida | Cena |
|---|---|---|
| Lunes | Garbanzos con espinacas | Crema de calabaza (hecha el domingo) + tortilla francesa |
| Martes | Pollo en pepitoria | Escarola con naranja, nueces y sardinas en lata |
| Miércoles | Lentejas estofadas con verduras (para 4) | Resto de la crema + champiñones al ajillo |
| Jueves | Palometa al horno con patatas | Ensalada templada de garbanzos (cocidos el domingo) |
| Viernes | Merluza a la gallega | Lentejas del miércoles |
| Sábado | Alubias blancas con verduras (para 4, 2 al congelador) | Coliflor rehogada con ajo y pimentón + huevo cocido |
| Domingo | Arroz con conejo y alcachofas | Ensalada de col con manzana y nueces + tortilla francesa |

Cómo cumple los criterios de la AESAN (lo comprueba el script): legumbre 5 veces · pescado 3 (2 azul) · carne 2 (ave y conejo, nada procesado) · huevos 3,5 por persona · frutos secos 4 · hortaliza en las 14 comidas y cenas · fruta de postre (28 piezas para 2) · un solo frito (el pan del majado del lunes) · pan integral 2 veces · «Sal: poca» en todas las recetas. Raciones: legumbre 60 g en seco, pescado 150 g, carne 125 g por persona.

## Fuentes por receta (abiertas con curl y comprobadas)

### Lunes · Garbanzos con espinacas
- https://www.directoalpaladar.com/recetas-vegetarianas/garbanzos-con-espinacas-receta-tradicional
  - Comprobado: Majado de ajo y pan fritos en el mismo aceite con comino, pimentón, tomate y vinagre; espinacas 2 min + majado 2 min + garbanzos 5 min; guiso seco.
- https://www.hola.com/cocina/recetas/20250416826522/garbanzos-con-espinacas/
  - Comprobado: Espinacas cocidas 5 min y bien escurridas; mismos ingredientes del majado (ajo, pan, comino, pimentón, vinagre, tomate); proporción 500 g garbanzos cocidos / 400 g espinacas para 4.

### Martes · Pollo en pepitoria
- https://www.directoalpaladar.com/recetas-de-carnes-y-aves/como-hacer-pollo-en-pepitoria-casero-y-tradicional-receta
  - Comprobado: Pollo enharinado y sellado sin dorar; cebolla pochada a fuego lento sin tostar (salsa blanca); almendra, ajo, azafrán, vino, laurel; yema de huevo cocido para espesar y clara picada por encima.
- https://www.consumer.es/alimentacion/pollo-en-pepitoria-2.html
  - Comprobado: Majado de ajo, azafrán tostado y almendras; huevos cocidos 12 minutos; pollo salpimentado, enharinado y sellado; cebolla rehogada, vino blanco y agua hasta media altura.

### Miércoles · Lentejas estofadas con verduras
- https://www.consumer.es/alimentacion/lentejas-estofadas.html
  - Comprobado: Lentejas con cebolla, tomate, pimiento verde, zanahoria, ajo, aceite y pimentón; cubrir con agua, hervor suave, sal al final.
- https://www.hola.com/cocina/recetas/20260119876660/lentejas-con-verduras/
  - Comprobado: Sofreír cebolla, ajo, patata y zanahoria; puerro, laurel; cubrir con agua y cocer 45-50 minutos hasta que estén hechas.

### Jueves · Palometa al horno con patatas (revisión 2: sustituye a la caballa)
- https://www.ocu.org/alimentacion/alimentos/informe/disfruta-pescado-azul
  - Comprobado: la palometa está en su lista de pescados azules; «el invierno es el momento para el jurel y la palometa»; «Palometa. De noviembre a abril».
- https://www.directoalpaladar.com/ingredientes-y-alimentos/palometa-japuta-zapatero-castaneta-pescado-azul-rico-proteinas-barato-muy-sabroso-que-como-cocinarlo
  - Comprobado: «de los más económicos del mercado»; «disponible todo el año, en otoño e invierno está en su mejor momento»; se vende en rodajas y lomos para el horno; conviene retirar la piel, algo dura; blanquea una vez cocinada.
- https://www.directoalpaladar.com/recetas-de-pescados-y-mariscos/palometa-al-horno-con-pimientos-asados-y-queso-feta-receta
  - Comprobado: palometa al horno, 200 grados 15-20 minutos; la sugiere con patatas asadas.
- https://okdiario.com/recetas/palometa-horno-40271
  - Comprobado: palometa al horno a 180 grados con cebolla y pimiento verde, 10 minutos + líquido + 10 minutos (20 en total). Usamos 20 minutos a 180.
- https://www.directoalpaladar.com/recetas-de-pescados-y-mariscos/caballa-al-horno-con-hortalizas-asadas-receta
  - Comprobado (se mantiene del número anterior): la cama de patata en rodajas finas, cebolla y pimiento verde con vino, limón y agua, 30 minutos a 180 antes de poner el pescado.

### Viernes · Merluza a la gallega
- https://www.directoalpaladar.com/recetas-de-pescados-y-mariscos/merluza-a-gallega-receta-pescado-que-gusta-a-todo-mundo
  - Comprobado: Cebolla y laurel 5 min en el agua; patatas 12-15 min; merluza 5 min y reposo 5 min; ajada de ajo laminado con el pimentón añadido con el fuego apagado y un poco del caldo. Tiempos 5+20+5 = 30 min.
- https://www.consumer.es/alimentacion/merluza-a-la-gallega.html
  - Comprobado: Patatas en rodajas con cebolla en tiras; merluza y guisantes añadidos a media cocción; refrito de ajo con pimentón fuera del fuego por encima.

### Sábado · Alubias blancas con verduras
- https://www.directoalpaladar.com/recetas-de-legumbres-y-verduras/receta-alubias-blancas-verduras-clasico-para-comer-legumbres-sanas
  - Comprobado: Remojo la noche antes; mitad de la verdura picada y pochada con los ajos enteros, mitad entera; dos dedos de agua; hervor mínimo; espuma; triturar verduras enteras con un cazo de alubias. Tiempo 10 + 80 min.
- https://www.consumer.es/alimentacion/alubias-blancas-con-verdura.html
  - Comprobado: Remojo en agua fría la noche anterior; cocer con cebolla, tomate, calabaza en trozos, laurel, ajo y aceite cubiertas de agua fría; bajar el fuego al romper a hervir.

### Domingo · Arroz con conejo y alcachofas
- https://www.directoalpaladar.com/recetas-de-arroces/paella-de-conejo-receta
  - Comprobado: Conejo dorado con ajos; pimiento verde y tomate; pimentón y arroz; 8 minutos a fuego vivo + 7 al mínimo; romero por encima, paño y reposo 5-10 min; 300 g de arroz para 4 (75 g por persona).
- https://www.elespanol.com/cocinillas/recetas/20260610/jose-andres-anos-chef-arroz-facil-sabroso-no-lleva-sofrito-caldo-ponle-ajos-pasta-pimiento/1003744281095_30.html
  - Comprobado: Arroz con conejo y alcachofas sin caldo preparado (con agua); dorar mucho el conejo para que deje fondo; limpieza de la alcachofa hasta el corazón tierno; azafrán; no remover el arroz.

## Lo que NO pude contrastar con dos fuentes (y qué hice)

- ~~Caballa en enero~~ → resuelto en la revisión 2: cambiada por palometa (ver abajo).
- ~~Recuadro de temporada~~ → resuelto en la revisión 2 (dos calendarios por producto; ver abajo).
- ~~Cenas sin fuentes~~ → resuelto en parte en la revisión 2 (ver abajo: tres cenas —martes, jueves y domingo— solo se confirman «por partes»).
- **Domingo, cocer garbanzos:** ninguna de mis fuentes da tiempo de cocción en olla normal, así que puse «cuenta con más de una hora» en vez de una cifra.
- **«3–4 días en nevera»**: ahora con dos fuentes (¡Hola! y Consumer; ver revisión 2). La OCU da 2–4 días para sopas y platos preparados.
- **Cantidades de pescado en lata:** «3 latas pequeñas ≈ 255 g escurridos» es una estimación (≈ 85 g escurridos por lata).
- **Aceite:** las fuentes de merluza a la gallega usan mucho aceite (DAP 100 ml para 3; Consumer 250 ml para 4). Bajé a 3 cucharadas para 2 por prudencia.
- **Conejo:** «350 g con hueso ≈ 250 g de carne» es estimación propia.
- Una fuente del arroz (El Español) atribuye la receta a un chef. En el producto **no sale ningún nombre**; solo la uso como fuente de datos (alcachofas, dorar el conejo, agua en vez de caldo).

## Decisiones

- **Una semana, no siete recetas sueltas.** Domingo: garbanzos (lunes y jueves) y crema (lunes y miércoles). Miércoles: lentejas para 4 (viernes noche). Sábado: alubias para 4 (2 al congelador). Está en el recuadro «Cocina una vez, come dos».
- **Lo largo, el fin de semana:** alubias (1 h 35, remojo la noche antes) y arroz (55 min). De lunes a viernes, trabajo de 10 a 20 min.
- **Ingredientes repetidos a propósito** para una lista corta: pimiento verde, puerro, zanahoria, tomate triturado y pimentón salen varias veces en la semana.
- **Conservación:** al repasar vi que si se compra todo el domingo, el pescado del jueves y viernes y el conejo del domingo siguiente no aguantan. Lo resolví en «El domingo, en una hora» (congelar al llegar y pasar a la nevera la noche antes) y en el texto de la lista («mejor comprarlos cerca del día»). También quité una escarola que tenía que durar del martes al domingo siguiente y la cambié por col, que aguanta.
- **Cantidades:** para 2 por defecto, con la columna para 4 siempre visible en papel. En el móvil (pantallas estrechas) solo se ve la columna elegida en «Cocino para: 2 / 4», para que la tabla no se apriete. La lista y el WhatsApp siguen esa elección.
- **WhatsApp:** manda solo lo que falta (ni lo marcado como comprado ni lo marcado «ya lo tengo»).
- **Ilustraciones:** platos vistos desde arriba, dibujados en SVG con el mismo estilo plano que los reels (borde de plato con el mismo degradado que `custom.js`). No hay imágenes ni textos de otros.
- **PDF:** la primera versión cabía en 4 hojas con letra de 8–9,5 pt; en la revisión 1 se pasó a 11 pt (ver abajo).
- **Sin euros, sin chefs, sin ElevenLabs** (0 caracteres), sin Higgsfield ni Canva. La voz del modo cocina es la del propio móvil.

## Lectura final «como alguien de 65 años que cocina de siempre» — qué cambié

- Fuera palabras de cocina profesional de las fuentes: «brunoise» → «en trozos pequeños»; «juliana» → «en tiras»; «sellar» → «dorar por fuera»; «napar» → «se queda pegada al dorso de la cuchara»; «marcar las verduras» → «rehogar»; «reducir» → «deja que se evapore»; «salpimentar» → «échale poca sal» (la pimienta se quita: no aporta y es un ingrediente más); «ajada» → «refrito de ajo y pimentón».
- Botones del modo cocina: «Anterior / Siguiente» → «← Atrás / Sigue →» (más cortos, caben en letra grande).
- «Revuelto de champiñones» del miércoles pasado a «champiñones al ajillo»: menos huevo en la semana y más de siempre.
- «Táper» lo dejo: es como se dice en casa (y está en el diccionario).
- El script vigila además: «emplatar», «gourmet», «toque», «chef», «topping», «healthy», «batch», «meal prep», «low cost», «premium», «restaurante», «maridaje», «euro», «precio», y todas las palabras de salud prohibidas del encargo (adelgazar, colesterol, azúcar, tensión, diabéticos, prevenir, curar, detox, natural, médico…). La única aparición de «médico» permitida es el pie obligatorio, que el script excluye de forma literal.

## Salida de `python3 comprobar_menu.py` (código 0, revisión 2)

```
Estructura
  ✓ 7 comidas y 7 cenas con todos sus campos
1. Lista de la compra
  ✓ 45 líneas; cada una cuadra con la suma de recetas, cenas y extras (para 2 y para 4)
2. Cada ingrediente se usa
  ✓ todos los ingredientes aparecen en sus pasos o en su línea
3. Tiempos
  ✓ preparación + cocción + reposo = total en las 7 comidas; los pasos no se pasan del total
4. Saludable (AESAN 2022)
  ✓ legumbre: 5 veces (≥ 4)
  ✓ pescado: 3 veces (≥ 3)
  ✓ pescado_azul: 2 veces (≥ 1)
  ✓ carne: 2 veces (≤ 3)
  ✓ fruto_seco: 4 veces (≥ 3)
  ✓ huevos por persona: 3.5 (≤ 4)
  ✓ fritos: 1 (≤ 1)
  ✓ cereal integral: 2 veces
  ✓ hortalizas en las 14 comidas y cenas
  ✓ comida Lunes: Garbanzos secos (cocidos el domingo) 60 g por persona (50–60)
  ✓ comida Martes: Contramuslos de pollo deshuesados 125 g por persona (100–125)
  ✓ comida Miércoles: Lentejas pardinas 60 g por persona (50–60)
  ✓ comida Jueves: Palometa en rodajas, sin piel 150 g por persona (125–150)
  ✓ comida Viernes: Merluza en rodajas 150 g por persona (125–150)
  ✓ comida Sábado: Alubias blancas secas 60 g por persona (50–60)
  ✓ comida Domingo: Conejo troceado 125 g por persona (100–125)
  ✓ cena Martes: Sardinas en aceite (lata pequeña) 127.5 g por persona (125–150)
  ✓ cena Jueves: Garbanzos secos (cocidos el domingo) 60 g por persona (50–60)
5. Barato
  ✓ ningún ingrediente de la lista de caros
6. Fácil (lunes a viernes)
  ✓ Lunes: 15 min de trabajo (≤ 30)
  ✓ Lunes: 7 ingredientes sin contar básicos (≤ 8)
  ✓ Martes: 20 min de trabajo (≤ 30)
  ✓ Martes: 8 ingredientes sin contar básicos (≤ 8)
  ✓ Miércoles: 15 min de trabajo (≤ 30)
  ✓ Miércoles: 8 ingredientes sin contar básicos (≤ 8)
  ✓ Jueves: 10 min de trabajo (≤ 30)
  ✓ Jueves: 5 ingredientes sin contar básicos (≤ 8)
  ✓ Viernes: 15 min de trabajo (≤ 30)
  ✓ Viernes: 5 ingredientes sin contar básicos (≤ 8)
7. Palabras prohibidas
  ✓ 820 textos revisados
8. Ningún plato repetido de la cuenta
  ✓ 14 platos comparados con 82 ya usados


✓ TODO EN VERDE
```

También lo probé **en negativo** (con un menú estropeado a propósito: «Sopa de galets», «bajar el colesterol, toque gourmet», gambas, una cantidad mal sumada y 45 min de trabajo un martes): da 12 fallos y código 1.

## Lo que falta o queda flojo

- **Modo cocina hecho**, pero «Léemelo» depende de que el móvil tenga voz en español instalada (casi todos los Android e iPhone la traen). No lo he podido oír aquí: en la máquina de producción no hay altavoz ni voces.
- El **botón de WhatsApp** está probado (genera bien el enlace con la lista), pero no he abierto WhatsApp de verdad.
- No hay **información nutricional** por plato (kcal, etc.): no la pedía el encargo y no quería dar cifras sin contrastar.

## Minutos

Sesión de reloj: de las 02:10 a las 02:30 (hora de Madrid), unos **20 minutos**. Investigación de fuentes ≈ 6 min, receta y datos ≈ 4 min, script ≈ 3 min, web + PDF (casi todo, encajar el PDF en 4 hojas) ≈ 7 min.

## Revisión 1 (devuelto por la sesión que encargó el número)

1. **Esquema de la semana en el móvil:** a 360–390 px el día pasa a ser la cabecera de cada bloque, a todo el ancho, y las etiquetas (LEGUMBRE, PESCADO…) van en su propia línea debajo del nombre del plato. `node capturas.cjs` saca las capturas de `control/movil_360_*.png` y `control/movil_390_*.png` y además mide los solapes: **0 etiquetas solapadas** y página sin desplazamiento lateral, a 360 y a 390 px.
2. **Fuentes fuera del producto:** `index.html` ya no lleva el campo «fuentes» ni ninguna URL de recetas (comprobado con grep: 0 apariciones de directoalpaladar o elespanol). Las fuentes siguen en `menu.json` y en estas notas.
3. **PDF legible:** cuerpo de **11 pt** como mínimo (ingredientes, pasos, «cómo saber que está», «si no tienes», cenas y lista), títulos de receta de 17 pt y de sección de 21 pt. Ocupa **8 páginas** (capturas en `control/pdf_pagina-*.png`). Pedían 5 o 6, pero a 11 pt no caben: solo las 7 recetas suman unas 4 páginas de texto (medido en Chromium: cada receta ocupa del 51 al 64 % de una hoja), y la portada, las cenas y la lista suman otras 3. Para no perder papel, una receta puede pasar a la página siguiente entre dos pasos; nunca se parten la cabecera con los ingredientes, un paso suelto ni los recuadros finales. Si se prefiere una receta por hoja sin partir, serían 10–11 páginas. La versión nevera (2 hojas) no cambia.
4. No se ha cambiado ninguna receta ni ningún dato; `comprobar_menu.py` sigue en verde (salida de arriba, ya con el index.html nuevo).

## Revisión 2 (correcciones del CEO, 21 dic)

1. **PDF completo:** sigue en **8 páginas** a 11 pt. No se ha encogido nada.
2. **Hoja de nevera:** la primera hoja ocupa ahora **toda la A4** (272 mm de alto útil): los 7 días se reparten la altura, nombre del día a 21 pt, platos a 16 pt, comida y cena una al lado de la otra, y abajo el recuadro «Cocina una vez, come dos» (12,5 pt). Captura: `control/nevera_hoja-1.png`. La segunda hoja (lista) no cambia. Siguen siendo 2 hojas.
3. **Jueves: palometa al horno con patatas** (sustituye a la caballa). Probé primero lo que sugería el encargo y **las fuentes no lo confirman para enero**:
   - **Jurel:** la OCU dice «el invierno es el momento para el jurel» (diciembre a abril), pero el Ministerio (MAPA, informe del jurel) dice que se aleja de la costa de noviembre a marzo y que la mejor captura es de abril a octubre, y elDiario.es también dice abril a octubre. Fuentes en contra → descartado.
   - **Sardina:** OCU julio a noviembre; elDiario.es mayo a octubre. No es de enero.
   - **Boquerón:** OCU abril a julio; elDiario.es febrero a noviembre. No es de enero.
   - **Palometa (japuta):** OCU la pone entre los pescados azules con temporada de **noviembre a abril** («el invierno es el momento para el jurel y la palometa»); Directo al Paladar: «de los más económicos del mercado», «en otoño e invierno está en su mejor momento». Dos fuentes de acuerdo en temporada y en pescado azul. Para el «barato» solo DAP lo dice tan claro; The Objective (2020) también la llama «tan barata», pero la ponía a 10–11 €/kg, más que el jurel (8 €/kg). **Flojo:** barata comparada con otros pescados frescos, no tanto como el jurel o la sardina. DAP además la llama «semigrasa» en el cuerpo del texto aunque el titular diga «pescado azul»; la OCU sí la clasifica como azul.
   - La receta es la misma de antes (cama de patatas 30 min a 180 °C) con el pescado 20 min encima en vez de 15 (DAP: 15–20 min a 200 °C; Okdiario: 20 min a 180 °C). Total 1 h, 10 min de trabajo. Se pide en rodajas y sin piel (DAP: la piel es algo dura). 150 g por persona.
   - Lista de la compra: «Caballa limpia, 2 ud» → «Palometa en rodajas, sin piel, 300 g / 600 g». La fruta de postre deja de decir «peras» (ver punto 4). Siguen siendo 45 líneas, sumadas desde las recetas. `comprobar_menu.py`: en verde, pescado azul 2 veces (palometa y sardinas en lata).
   - El dibujo del plato es el pescado genérico de antes (no es una palometa dibujada).
4. **Recuadro «qué está de temporada en enero»:** solo queda lo que dan **dos calendarios de enero** abiertos con curl: la tabla de Bankinter (que cita a la OCU como fuente) y la de Casa Cochecurro (más apoyo de Muy Interesante para hoja verde, puerro y zanahoria).
   - Verduras: alcachofa, coliflor, escarola, espinaca, puerro, zanahoria, acelga, col, brócoli (las nueve en los dos).
   - Fruta: naranja, mandarina, kiwi, manzana, pomelo (las cinco en los dos).
   - **Quitadas: calabaza y pera.** Solo Cochecurro las da en enero; la tabla de la OCU no las marca. La crema de calabaza se queda (la calabaza se guarda meses), pero ya no se dice que sea de temporada.
   - Nueva fila «Pescado: palometa» (OCU + DAP).
   - Pega: Bankinter copia la tabla de la OCU, así que es una fuente «de segunda mano» de la OCU.
   - **Cenas** (una sub-agente abrió con curl cada URL; comprobé a mano 4 de las frases citadas en las descargas). Las URLs y lo comprobado están en `menu.json` (campo `fuentes` de cada cena; no sale en la página):
     - Lunes y domingo, tortilla francesa: ¡Hola! + DAP. Confirmado.
     - Lunes, crema de calabaza y puerro: Consumer + DAP. **Discrepancia de tiempo:** DAP 20 min (lo que ponemos), Consumer 40 min (con patata).
     - Martes, escarola con naranja, nueces y sardinas: **solo por partes.** Escarola + naranja + aceite y vinagre en dos recetas de Consumer; escarola + nueces + conserva en una tercera. Ninguna junta las cuatro cosas.
     - Miércoles, champiñones al ajillo: DAP + Recetas de Rechupete (ABC). Ninguna los hace «a fuego vivo» desde el principio, así que **cambié la línea:** «con el ajo en láminas, 10 minutos a fuego medio y un último golpe a fuego fuerte».
     - Jueves, ensalada templada de garbanzos: **solo por partes.** Garbanzos + cebolleta + zanahoria + vinagre (DAP, Consumer), zanahoria rallada (otra de DAP). Ninguna fuente la sirve templada con vinagreta.
     - Viernes, lentejas recalentadas: las fuentes de las lentejas del miércoles, más la conservación de 3–4 días (¡Hola! + Consumer).
     - Sábado, coliflor con ajo y pimentón: DAP (8–10 min al vapor; pimentón fuera del fuego) + Real Academia de Gastronomía (pimentón fuera del fuego, sin tiempo). Otra de DAP: 7 min en olla rápida. Huevo cocido 10–12 min: ¡Hola! + DAP (Consumer dice 8 min).
     - Domingo, ensalada de col con manzana y nueces: **solo por partes.** Col + manzana + aceite y vinagre (Consumer, lleva yogur) y lombarda + manzana + nueces (DAP, sin vinagre).
5. **Tipografías:** Inter (400/600/800, subconjunto latino de Fontsource, versión 5.3.2, que trae á é í ó ú ñ ¿ ¡ « » –) va ahora incrustada en base64 como Fraunces y Caveat. Las tres son SIL OFL 1.1, con las licencias en `tipografias/OFL_*.txt`. `<link>` a Google Fonts quitado. Comprobado:
   - `grep -o 'https\?://…' index.html` → **una sola dirección: `https://wa.me/?text=`**. 0 apariciones de googleapis o gstatic.
   - La prueba móvil registra las peticiones de red de la página: ninguna sale fuera.
   - El PDF ahora lleva Inter de verdad (`pdffonts`: Inter-SemiBold/ExtraBold incrustadas).
6. **Prueba en móvil emulado:** `node prueba_movil.cjs` (salida completa en `control/prueba_movil.txt`). Usa los perfiles de Playwright `iPhone 13` (390×664) y `Pixel 7` (412×839) con toque táctil. **Ojo:** los dos corren sobre Chromium, que es lo que hay instalado; el iPhone usa su UA de Safari pero no el motor WebKit. Resultado: **39 comprobaciones en verde, código 0.**
   - **WhatsApp:**
     - Marco una cosa como comprada (Alcachofas) y una como «ya lo tengo» (Ajo). El enlace es `https://wa.me/?text=…`, empieza por «Lista de la compra · El menú de la semana (para 2)», no lleva esas dos y sí las otras 43 líneas.
     - Al pasar a 4 cambia (palometa 600 g).
     - Al tocar el botón se abre una pestaña nueva que pide exactamente ese enlace (unos 2.400 caracteres). La pestaña se intercepta en la prueba: WhatsApp no se ha abierto de verdad.
   - **«Léemelo»:**
     - (a) Con la voz real: Chromium sin pantalla tiene `speechSynthesis` pero **0 voces instaladas**. Al tocar, el navegador lanza el evento `synthesis-failed` y no suena nada. No hay errores de JavaScript.
     - **Lo que fallaba:** antes el botón se quedaba callado sin decir nada. Ahora, si falla, el botón dice «🔇 Este móvil no tiene voz instalada» durante 4 s y vuelve a «🔊 Léemelo».
     - (b) Con `speechSynthesis` espiado y una lista falsa de voces (en-US, es-MX, es-ES): se llama a `speak()` una vez, con `lang = es-ES`, eligiendo la voz **es-ES** aunque haya es-MX antes, y con el texto del paso que se ve en pantalla.
     - Arreglo de paso: las voces se cargan con el evento `voiceschanged`. En Chrome de Android y en Safari la lista llega vacía la primera vez, y antes se podía quedar sin elegir la voz española.
   - **Sigue sin probar:** el sonido real en un iPhone y un Android de verdad, y Safari/WebKit real. En iOS la voz es-ES viene de serie, pero no lo he oído.
7. **Titular:** sin cambios.

Capturas nuevas en `control/`: `movil_360_*.png`, `movil_390_*.png` (0 etiquetas solapadas, sin desplazamiento lateral), `pdf_pagina-1…8.png`, `nevera_hoja-1/2.png`. 0 caracteres de ElevenLabs.
