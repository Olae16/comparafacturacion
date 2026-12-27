# Codillo guisado que se deshace · n03, reel del feed (formato LARGO con más gancho)

variación: 4 · pregunta de gancho («¿Por qué se deshace así?») · petición: GUARDAR · arranque_zoom: SÍ

Una sola petición, «Guárdalo para un día de frío»: una vez en la voz y una en la pantalla, al cierre. El pie no lleva petición. Sin chefs, restaurantes, fechas ni promesas de salud.

## Resultado
- `n03_codillo.mp4`: **76,9 s**, 1080×1920, 30 fps. **197 palabras**, 12 escenas; voz desde 0,0 s.
- Audio: **−14,2 LUFS**, **pico real −1,8 dBTP**. Música `plantilla/music.py` (pluck, 96 bpm), volumen 0,20, sin contrabajo ni bombo. Mezcla con `remezclar_voz.py . -5 200` (lleva dentro el máster de siempre).
- medir_voz: `n03_codillo.mp4 {"margen_db": 21.1, "graves_db": -10.5, "cumple": true}`
- control_cifras: **cumple**.
  ```
  3. pantalla: 4 persona, 2 | voz: 4 persona, 2
  5. pantalla: 2, 2, 4 | voz: 2, 2, 4
  6. pantalla: 200 ml, 500 ml | voz: 200 ml, 500 ml
  9. pantalla: 2 h, 0.5 | voz: 2 h, 0.5
  10. pantalla: 30 min, 1 | voz: 30 min, 30
  aviso · escena 10: sin unidad, pantalla 1 y voz 30
  ```
  El aviso no es incoherencia: el 1 es «una patata» y el segundo treinta, «los últimos treinta» minutos. En los dibujos: 2 codillos, 4 ajos, 1 hoja de laurel, relojes «2 horas y media» y «30 min».
- ElevenLabs: Laura López, **1.176 caracteres** (1.079 + 97 del cambio de cierre) (máximo 1.700), con `--voz-seca` antes y solo se repitió la toma 12. **No la he podido escuchar**: solo hay medidas.

## Receta: codillo FRESCO
Cazuela normal, 4 personas. No se desala; la sal es la normal. El pie avisa de que el salado o en salmuera hay que desalarlo antes.

## Fuentes (abiertas y leídas)
1. Infobae España, codillo en cazuela (4 raciones): 2 codillos frescos, 2 cebollas, 4 ajos enteros, 2 zanahorias, 2 hojas de laurel, 200 ml de vino blanco, 500 ml de caldo o agua; vino 2–3 min; líquido al menos hasta la mitad; tapado a fuego lento **2 h o 2 h y media**, girando cada 30 min; destapar y reducir. Si es en salmuera, 12 h en agua. Es la base.
   https://www.infobae.com/espana/2024/11/30/como-hacer-codillo-de-cerdo-asado-en-cazuela-la-receta-perfecta-para-sorprender-esta-navidad/
2. Gallina Blanca: pedir codillo fresco, no salado; secarlo y dorarlo; mucho colágeno, que con hervor muy suave de 2 h como mínimo se hace gelatina; «a borbotones y con prisas, queda correosa». https://www.gallinablanca.es/receta/codillo-de-cerdo/
3. Recetas Fácil con Bela: en cazuela, a fuego lento, **2 horas y media**; olla exprés, unos 40 min. https://www.recetasfacilconbela.com/2020/08/codillo-de-cerdo-guisado-en-cazuela-con.html
4. EITB: 2 codillos, 2 cebollas, 2 zanahorias, 2 dl de vino blanco, 1 l de agua, 1 laurel; 1,5 h. https://www.eitb.eus/es/television/programas/a-bocados/recetas/segundos-platos/detalle/6777276/receta-codillo-cerdo-estofado-verduras/
5. Directo al Paladar, carnes duras y blandas: la dureza está en el colágeno; en el cerdo, lo más duro son los codillos; cocido poco a poco se transforma en una especie de gelatina. https://www.directoalpaladar.com/ingredientes-y-alimentos/esta-diferencia-carnes-duras-blandas-que-tienes-que-saber-para-escoger-mejor
6. El Español: el hervor intenso no sustituye al tiempo y puede endurecer las fibras. https://www.elespanol.com/mujer/estilo-vida/20261119/marta-morales-carnicera-guiso-carne-quede-tierno-sabroso-no-uses-entrecot-filetes-mejor-rabo-espaldilla/1003744456021_30.html
7. Cookpad (Xavi): 2 codillos, 1 laurel, 1 patata grande añadida cuando falta media hora. https://cookpad.com/es/recetas/16847841
8. Recetinas: olla exprés, 25 min desde que sale la presión; 1 hoja de laurel. https://recetinas.com/codillo-de-cerdo-en-salsa/
9. Morenisa: olla a presión, 40 min. http://morenisa.blogspot.com/2025/07/codillo-de-cerdo-en-salsa.html

## Lo que no está contrastado del todo, y cómo quedó
- **Tiempo**: 2 h y media es de 1 y 3, y 2 pide 2 h como mínimo; la 4 da 1,5 h y otros blogs, 1 h. El pie dice que manda el tenedor.
- **Líquido**: 500 ml solo en la 1 (la 4 y la 7 usan 1 l). El pie da la regla de «al menos hasta la mitad» y vigilar que no falte.
- **Patata**: la cantidad y el momento salen solo de la 7 (receta de usuario).
- **Desalado**: las 12 h salen solo de la 1; el pie no da cifra.
- **Laurel**: 2 hojas en la 1, 1 en la 4, la 7 y la 8; se usa 1.
- Olla rápida: solo en el pie, «entre 25 y 40 min» (3, 8 y 9).
- Hay artículos de guisos atribuidos a chefs conocidos: no se han abierto para la receta ni se usan.

## El plato
- **A · cocotte roja ovalada, en tres cuartos, dos codillos** (`control/plato_a.png`).
- **B · un codillo de pie en plato hondo de loza con ribete azul** (`control/plato_b.png`).
- **Ganó la A**: la comida llena la cazuela, se ven a la vez piel, hebras, corte y hueso, y a 150 px el rojo sobre azul se distingue al momento. En la B el ala vacía se come el ancho y el hueso tapa el tenedor.
- Rehecho antes de animar: hebras como espaguetis y luego como escoba (ahora mechones que se estrechan y se abren), magro demasiado claro, hueso escondido. Después de guardar `plato_a.png` se tumbó más el tenedor para que no pisara el título: por eso difiere un poco de `arranque.png`.

Lista de comprobación:
- Volumen y sombras, tres cuartos ✔ · Brillos en piel, salsa y grasa ✔ · Textura: fibras, piel arrugada, grasa ✔
- Interior a la vista: bocado abierto, hebras y hueso ✔ · Vapor, hilo de salsa y gotas ✔
- Contraste: zanahoria, patata, laurel y perejil; rojo y crema sobre azul noche ✔
- Ancho: la cazuela ocupa ≈ 96 %, algo más de lo pedido; las asas se cortan en el borde. ✔
- A 150 px se reconoce ✔ · ¿Me lo comería?: sí. Punto débil: la cebolla del sofrito recuerda un poco a fideos.
- El mismo plato en arranque y cierre. No se parece a las carrilleras, el cochinillo ni el redondo.

## Arranque
- **Fotograma 0** (`arranque.png`): la cazuela con los codillos y el tenedor que tira de un trozo; las hebras se despegan del hueso y gotea salsa.
- **Primer corte a 1,35 s**. Diferencia media de luminancia: 24,7 (0→1), 46,6 (1→2), 51,3 (0→2).
- La incógnita queda dicha a los 3,2 s, algo después del 3. Error típico: del 3,9 al 10. Segundo gancho a 37,7 s (49 %), antes del porqué y del paso clave.

## Escenas
| # | s | Pantalla | Voz |
|---|---|---|---|
| 1 | 0.0 | Recetas de Navidad · ¿Por qué se deshace así? · codillo guisado | Se suelta del hueso con un tenedor. ¿Qué le ha pasado por dentro? |
| 2 | 3.9 | El error de siempre · Cocerlo a borbotones | Desde luego, no ha hervido a borbotones. Con prisas, el codillo queda correoso. |
| 3 | 10.0 | La carne · Codillo fresco, no salado · 4 personas · 2 codillos | Para cuatro personas: dos codillos frescos, no de los salados. Sécalos bien, sal y pimienta. |
| 4 | 17.0 | A la cazuela · Dora la piel por todos lados | Dóralos en aceite, por todos los lados, hasta que la piel esté tostada. Sácalos. |
| 5 | 22.3 | El sofrito · En ese aceite, la verdura · 2 cebollas · 2 zanahorias · 4 ajos | En ese mismo aceite, dos cebollas, dos zanahorias y cuatro ajos, hasta que cojan color. |
| 6 | 28.9 | El líquido · Vino, caldo y laurel · 200 ml de vino · 500 ml de caldo | Doscientos mililitros de vino blanco, y que hierva un poco. Luego, los codillos, quinientos mililitros de caldo y una hoja de laurel. |
| 7 | 37.7 | ¿Y qué pasa ahí dentro? | Y aquí viene lo bueno. ¿Qué pasa ahí dentro? |
| 8 | 40.4 | El porqué · El colágeno se hace gelatina | El codillo es duro porque tiene mucho colágeno. Con calor suave y tiempo, ese colágeno se hace gelatina, y la carne se suelta. |
| 9 | 48.3 | El paso clave · 2 horas y media, muy suave | Por eso: tapa, y dos horas y media a fuego muy suave. Que apenas burbujee. |
| 10 | 54.0 | Mientras tanto · Cada 30 min , dales la vuelta · 1 patata, al final | Cada treinta minutos, dales la vuelta. Y cuando falten los últimos treinta, una patata grande en trozos. |
| 11 | 60.8 | El punto · ¿Entra solo? Destapa y reduce | Pincha: si el tenedor entra solo, ya está. Destapa, sube un poco el fuego, y la salsa espesa y brilla. |
| 12 | 68.1 | Codillo guisado, del que pide pan · Guárdalo para un día de frío | Y así acaba: piel melosa, carne en hebras y una salsa que pide pan. Guárdalo para un día de frío. |

## Bordes y textos
- `control/bordes_cada_0.5s.jpg`, revisado entero. Lo que cae asoma por un fundido bajo los rótulos: nada pasa por encima de títulos ni píldoras.
- El subtítulo roza la tabla, las llamas y, en los acercamientos, la base de la cazuela; no tapa la carne.
- Ningún segundo quieto comparando un fotograma por segundo.

## Archivos
Imágenes: 3D propio con Blender/Cycles en local, sin servicios de pago ni IA de imagen. `3d/cod.py` (piezas nuevas), `3d/escenas.py`, `3d/clips/` (secuencias sin rótulos); utilidades de n02_lentejas y método del pollo al ajillo.
Para rehacer: `3d/render_todo.sh`, `3d/montar.py`, `3d/montar.sh` y copiar `build/fin.mp4`.

## Cambio del 27 dic (CEO)
Cierre: «Guárdalo para un día de frío» en vez de «para el domingo» (era una referencia de fecha). Solo cambian la toma 12, la escena final y la mezcla; la imagen hasta el segundo 60,9 es idéntica. En la ficha va como variación 4, no como clásico.
