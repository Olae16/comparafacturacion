# Patatas bravas en freidora de aire · p6 (reel de PRUEBA)

variación: CLÁSICO corto · sin petición · sin distintivo de Navidad · sin escena «así no» · arranque_zoom: NO (el movimiento lo ponen la salsa, el corte a otra escena y el palillo)

- Toda la imagen es dibujo propio en canvas 2D (`src/`). Ni Blender, ni trazador, ni modelos 3D, ni imágenes externas: los dados y la salsa se pintan con el «pincel de relieve» de p5 (alturas con luz de arriba a la izquierda y tonos escalonados).
- Reutilizado de `plato_pollo_freidora` (`src/c1_reutil.js`): cuerpo de la freidora, cesta, tabla, pantalla y papel. Patatas, cazuelita, salsa, cuchara, palillo, bol, sartén, fuego y jarra son nuevos.
- Rehacer: `sh montar.sh`, `python3 datos.py`, `node render.cjs 4`, `node control.cjs`, `sh final.sh`. Vista previa: `sh pv.sh "0,2.9" 2 700`.

## Resultado
- `plato_bravas_freidora.mp4`: **47,2 s**, 1080×1920, 30 fps, 10 escenas, **116 palabras**; voz (Laura López) desde 0,0 s.
- Audio: **−14,2 LUFS**, **pico real −1,7 dBTP**. `medir_voz.py`: `{"margen_db": 20.3, "graves_db": -8.2, "cumple": true}`
- ElevenLabs: **736 caracteres** (699 + 37 de una frase acortada para bajar de 48 s; `--voz-seca` pasada antes).
- `control_cifras.py` → **cumple**. Aviso revisado a ojo: las cifras de los dibujos son 30 min, 200 °C, 20 min, 250 ml y 10 min, las mismas que en voz, subtítulos y pie.
- Diferencia media entre los fotogramas 0-1, 1-2 y 0-2: 27, 32 y 26 (sobre 255).

## El plato
- **A · cazuelita de barro con el montón y la salsa cayendo de la cuchara** (`control/plato_a.png`). **B · ración de cerca en plato blanco, palillo que levanta una patata partida** (`control/plato_b.png`).
- **Ganó la A** para el fotograma 0 y para el último plano: a 150 px se leen a la vez el montón dorado, el rojo de la salsa y la cazuelita, y es lo que pedía el encargo. La B es el plano de «tiernas por dentro» y el principio del cierre.
- Rehecho antes de animar: los dados parecían pepitas de oro (demasiado oscuros y rugosos), el interior parecía queso, la salsa parecía un guante o un pulpo, la cazuela tenía un escalón y las patatas crudas tiraban a verde.

Lista de comprobación:
- Volumen y sombras, tres cuartos: luz de arriba a la izquierda; sombra entre dados, de la salsa sobre la patata y del plato. ✔
- Brillos: salsa, barniz del barro, metal de la cuchara. ✔
- Textura: ampollas de fritura, aristas tostadas, algún lado con piel, motas de pimentón en la salsa. ✔
- Interior a la vista: la patata partida, crema y harinosa, con borde dorado. ✔
- Vapor y goteo. ✔
- Contraste: dorado y rojo anaranjado sobre azul de azulejo; perejil picado. ✔
- Ancho: cazuelita con asas ≈ 97 % de 1080; el montón de patatas ≈ 87 %. ✔ (algo más que el 80–85 % orientativo)
- A 150 px: se leen patatas con salsa. ✔
- ¿Me lo comería? Sí.

## Arranque
Fotograma 0: cazuelita de barro con dados dorados, la partida delante y la brava cayendo de la cuchara; vapor y título. Corte a la freidora a 0,93 s, corte a la patata en el palillo a 1,88 s y vuelta a la cazuelita a 3,5 s. Sin acercamiento de cámara al plato.

## Escenas
| # | Pantalla | Voz |
|---|---|---|
| 1 | Patatas bravas *en freidora de aire* · crujientes, con brava casera | Patatas bravas en la freidora de aire: crujientes por fuera y tiernas por dentro. |
| 2 | El corte · 4 patatas, *trozos irregulares* · de un bocado | Corta cuatro patatas medianas en trozos irregulares, de un bocado. |
| 3 | El remojo · 30 minutos *en agua fría* · sueltan almidón | Treinta minutos en agua fría: sueltan almidón y quedan más crujientes. |
| 4 | El secado · Bien secas *y aliñadas* · 1 cucharada de aceite y sal | Sécalas muy bien y mézclalas con una cucharada de aceite y sal. |
| 5 | La freidora · 200 °C, *20 minutos* · Cada freidora es distinta: mira el punto y ajusta | A la cesta, sin amontonar: doscientos grados, veinte minutos. |
| 6 | El meneo · Agita la cesta *cada 5 minutos* · se doran por igual | Y cada cinco minutos, agita la cesta. |
| 7 | La brava · Un ajo, aceite *y harina* · 2 cucharadas · aceite de oliva · 1 cucharada · harina | La brava: sofríe un ajo en dos cucharadas de aceite y tuesta una cucharada de harina. |
| 8 | El truco · Pimentón, *fuera del fuego* · 1 cucharadita de dulce · ½ de picante | Fuera del fuego, una cucharadita de pimentón dulce y media de picante: así no se quema. |
| 9 | El caldo · 250 ml de caldo, *10 minutos* · sin dejar de remover | Doscientos cincuenta mililitros de caldo y diez minutos removiendo, hasta que espese. |
| 10 | Salsa por encima *y a la mesa* · recién hechas, crujen más | Salsa por encima, y a la mesa recién hechas. |

## Fuentes (abiertas y leídas)
**200 °C y 20 minutos**
1. Flavour Network: https://www.flavournetwork.ca/recipe/crispy-air-fryer-patatas-bravas/ — patata cruda en trozos, 400 °F (unos 200 °C), 20 min.
2. Cocina Ninja: https://cocinaninja.es/receta-de-patatas-bravas-en-freidora-de-aire-ninja/ — 4 patatas medianas (unos 800 g), 1 cucharada de aceite, 4 raciones, una sola capa, dados de 2-3 cm, 200 °C, 20-25 min.
3. Freidoras de Aire Pro: https://freidorasdeairepro.com/guias/patatas-bravas-freidora-aire-tiempo/ — 200 °C; 18-20 min en dados de 2 cm, 22-25 en los de 3-4 cm; 1 cucharada de aceite; secar bien; sin amontonar.
- También 20 min a 200 °C, pero con la patata ya cocida (no vale como prueba para cruda): Con Mucha Gula, https://www.conmuchagula.com/receta-de-patatas-bravas-en-freidora-de-aire/.
- No coinciden: ¡Hola! (https://www.hola.com/cocina/recetas/20230117224743/patatas-bravas-airfryer), 190 °C y 15-18 min; Moncloa (https://www.moncloa.com/2025/03/14/patatas-freidora-de-aire-3187238/2/) y Qué! (https://www.que.es/2025/03/17/3-recetas-patatas-en-freidora-de-aire/3/), 190 °C y 20 min; Bon Viveur, 205 °C y 15 min.

**30 minutos de remojo, almidón y crujiente**: Directo al Paladar (https://www.directoalpaladar.com/recetas-de-salsas-y-guarniciones/como-hacer-patatas-fritas-freidora-aceite-receta-queden-crujientes-fuera-tiernas-dentro), 30 min; Xataka Home (https://www.xatakahome.com/hogar/patatas-fritas-me-salian-aceptables-freidora-aire-que-probe-truco-agua-ahora-no-tienen-rival), de 30 min a 1 h, menos almidón superficial y más crujiente. Las fuentes 2 y 3 dan 15 min; Qué!, una hora.
**Agitar cada 5 minutos para que se doren por igual**: Directo al Paladar y Qué!. Moncloa, cada 5-7.
**Salsa sin tomate, con harina y caldo**
- OK Diario (https://okdiario.com/recetas/salsa-brava-thermomix-16733839): 30 ml de aceite, 1 ajo, 1 cucharada de harina, 1 cucharadita de pimentón dulce, ½ de picante, 250 ml de caldo, 8-10 min. De aquí salen las cantidades (el robot de cocina no se nombra).
- Directo al Paladar (https://www.directoalpaladar.com/recetas-de-aperitivos/la-receta-definitiva-de-las-patatas-bravas) y Público (https://www.publico.es/culturas/recetas/receta-salsa-brava-patatas.amp.html): 2 cucharadas de harina para 500 ml de caldo, la misma proporción, y 10 min; las dos trituran al final. Trozos irregulares de un bocado: Directo al Paladar.
- Cocina Ninja: 2 cucharadas de aceite, 1 ajo, 1 cucharada de harina, 1 cucharadita de dulce y ½-1 de picante (pero con tomate).
**Pimentón fuera del fuego**: Cocina Ninja («échalo siempre fuera del fuego», si se quema amarga) y OK Diario, otra receta de brava (ver abajo). Que se quema y amarga con facilidad: elDiario.es (https://www.eldiario.es/consumoclaro/pimenton-paprika-propiedades-especias-saborearlas-cocina_1_13431236.html).
**Recién hechas**: Airfryer Guía (https://airfryerguia.com/articulos/patatas-bravas-freidora-de-aire), el crujiente dura unos minutos; Directo al Paladar, servir muy calientes.

Recetas atribuidas a cocineros, no usadas como base ni nombradas en el reel: la de okdiario.com/recetas/salsa-brava-arguinano-15657011 (solo confirma lo de apartar la sartén), la de caldo de jamón de El Español y Qué!.

## Lo que no está contrastado
- Los 800 g de las 4 patatas (solo en el pie) salen de una única fuente, la 2.
- Los 20 minutos son el extremo corto de las horquillas y valen para trozos pequeños (unos 2 cm). Las cabeceras españolas grandes dan 190 °C. Por eso va la línea de «mira el punto y ajusta».
- Con 800 g es fácil llenar de más una cesta pequeña: el pie propone dos tandas.
- La cantidad de pimentón varía mucho entre fuentes: Directo al Paladar y Público ponen bastante más.

## Lo más flojo
- El ajo picado desaparece en la olla al espesar la salsa; el triturado solo se cuenta en el pie.
- Los charcos de salsa del plato B se ven algo recortados si se congela la imagen.
- **No he podido escuchar el audio**: solo hay medidas.
