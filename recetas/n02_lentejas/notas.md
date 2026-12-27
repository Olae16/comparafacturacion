# Lentejas de toda la vida · n02, reel del feed (formato LARGO con más gancho)

variación: 1 · «3 ERRORES» · petición: COMPARTIR · arranque_zoom: SÍ

Una variación y una petición. «Pásaselo a quien hace las lentejas en casa» sale una vez en la voz y una en la pantalla, en el cierre; el pie no lleva petición.
Distintivo «Recetas de Navidad», sin número. Sin nombres de chefs ni restaurantes, sin fechas, sin promesas de salud.

## Las imágenes son 3D propio
Modeladas y calculadas en local con Blender/Cycles (gratis, sin servicios de pago ni IA de imagen). De n31_suquet y n31_sopa_ajo salen las utilidades
(`3d/lib.py`, `3d/base.py`: cámara, luces, superficie líquida, cuchara, cazuela) y el montaje. Nuevos (`3d/lent.py`, `3d/escenas.py`): lenteja con su canto y su piel,
chorizo, zanahoria, patata, laurel, cuenco y plato de loza, vaso, cazo y batidora. **Las lentejas están colocadas con física**: 820 en la cazuela, 640 en el cuenco
y más de un centenar en la cuchara, dejadas caer de verdad (`3d/sim/`). Están ampliadas respecto a la realidad para que se lean una a una.

## Resultado
- `n02_lentejas.mp4`: **85,1 s**, 1080×1920, 30 fps, H.264 + AAC. **213 palabras**, 14 escenas; voz desde 0,0 s.
- Audio: **−14,1 LUFS** integrados, **pico real −1,8 dBTP**. Música `plantilla/music.py` (pluck, 100 bpm), volumen 0,20, sin contrabajo ni bombo.
- Mezcla con `remezclar_voz.py . -5 200` (copia de n31_sopa_ajo; el máster de siempre va dentro):
  `n02_lentejas.mp4 {"margen_db": 18.8, "graves_db": -10.4, "cumple": true}`
- `control_cifras.py`: **cumple**.
  ```
  == n02_lentejas
    2. pantalla: 1 | voz: —
    3. pantalla: 4 persona, 300 g | voz: 4, 300 g
    4. pantalla: 1, 2, 1, 1, 1 | voz: 2
    5. pantalla: 1, 1 cucharadita | voz: 1 cucharadita
    6. pantalla: 1, 1 | voz: —
    7. pantalla: 2 | voz: 2
    8. pantalla: 2, 45 min | voz: 45 min
    10. pantalla: 3 | voz: 3
    11. pantalla: 3 | voz: —
    12. pantalla: 3 | voz: —
    13. pantalla: 10 min | voz: 10 min
    aviso · escena 4: sin unidad, pantalla 1, 2 y voz 2
    → cumple
  ```
  Los 1, 2 y 3 sueltos de las escenas 2, 7, 8, 10, 11 y 12 son el número del error o de la solución. En la 4 y la 6, «1 cebolla», «1 patata»… son el «una» y el «un» de la voz.
  A ojo, en los dibujos: relojes «45 min» y «10 min», 1 cucharadita de pimentón, 1 hoja de laurel. Los 300 g no se pesan en pantalla.
- ElevenLabs: Laura López, **1.197 caracteres** (máximo 1.700), con `--voz-seca` antes; ninguna toma repetida. **No la he podido escuchar**: solo hay medidas.

## Los tres errores y quién los sostiene
| # | Error | Solución | Fuentes |
|---|---|---|---|
| 1 | Quemar el pimentón: amarga | Con la cazuela apartada del fuego | 1, 2, 3, 9 |
| 2 | Cocerlas a borbotones: pierden la piel y se deshacen | Bajar el fuego al romper a hervir; hervor suave | 4, 2, 5, 6, 7 |
| 3 | Servirlas con el caldo aguado | Triturar un cazo del propio guiso y devolverlo | 4, 6, 8 |

Van en el orden de la receta, que avanza a la vez. El primero cae entre los segundos 5,3 y 9,4 (empieza algo después del 3 porque la incógnita del gancho necesita
sus 4,8 s), y el tercero, tras el segundo gancho.
**Fuera por falta de acuerdo**: la sal (unas al principio, otras al final), «asustar» las lentejas o el agua fría a media cocción, y el remojo como error.

## Fuentes (abiertas y leídas)
1. Vitónica: el pimentón es lo último, se remueve y se retira la sartén; «también puede amargar si se quema». Cuatro personas: 320 g; unos 35 min.
   https://www.vitonica.com/recetas-saludables/chefs-coinciden-lentejas-queden-perfectas-evita-que-ajo-refrito-se-dore-demasiado-amargue-guiso
2. Directo al Paladar, lenteja pardina: sin remojo, de 3 a 4,5 mm; «para conservar su textura y piel bien adherida, lo más recomendable es practicar cocciones a fuego
   lento y suave»; partir de agua fría; pimentón y «retiramos inmediatamente del fuego para evitar que se queme».
   https://www.directoalpaladar.com/ingredientes-y-alimentos/lenteja-pardina-beneficios-propiedades-legumbre-siete-recetas-que-va-lujo/amp
3. Directo al Paladar, lentejas pimentonas: pimentón y «rápidamente retiramos del fuego». https://www.directoalpaladar.com/recetas-de-legumbres-y-verduras/lentejas-pimentones-receta
4. Consumer, nueve ideas para unas lentejas perfectas: «si hierven con demasiada intensidad, pueden perder la piel y deshacerse»; si quedan líquidas, «retiramos un cazo de
   lentejas junto con algunas de las verduras, trituramos (…) y devolvemos el puré a la cazuela (…) sin necesidad de añadir otros ingredientes»; sin remojo.
   https://www.consumer.es/alimentacion/nueve-ideas-para-cocinar-unas-lentejas-perfectas.html
5. Consumer, el tiempo de cocción: agua fría; «el hervor durante la cocción tiene que ser suave y continuado». https://www.consumer.es/alimentacion/el-tiempo-de-coccion-de-las-lentejas.html
6. Consumer, lentejas guisadas con chorizo: **300 g de lentejas**, 100 g de chorizo, cebolla, 1 pimiento verde, zanahoria, 1 ajo; hervor suave; puré sobre las lentejas y otro hervor
   suave; **reposo de 10 min fuera del fuego, tapadas**. https://www.consumer.es/alimentacion/lentejas-guisadas-con-chorizo.html
7. Infobae España (unas 4 raciones): **300 g de pardinas**, 2 chorizos, patata, laurel, **1 cucharadita de pimentón dulce**; al hervir, fuego bajo; **unos 45 min**; reposo de unos minutos.
   https://www.infobae.com/espana/2024/11/06/receta-de-lentejas-con-chorizo-y-verduras-un-plato-nutritivo-perfecto-para-otono-e-invierno/
8. Directo al Paladar, lentejas estofadas cremosas: 350 g de pardinas, 2 ajos, 1 laurel, 1 cebolla, 1 cucharadita de pimentón; verduras trituradas y devueltas, «sin necesidad de espesantes»; 50 min en olla
   tradicional. https://www.directoalpaladar.com/recetas-de-legumbres-y-verduras/lentejas-grasas-mucho-sabor-super-cremosas-trucos-receta
9. Turismo de Ciudad Real, sopa de ajo (PDF ya leído en n31_sopa_ajo; no reabierto hoy): el pimentón, «siempre fuera del fuego para que no se queme y amargue».
10. Directo al Paladar, lentejas con chorizo (4 personas): 350 g de pardinas, sin remojo, 1 zanahoria, 1 patata, 2 ajos, 1 laurel; **unos 45 min a fuego lento** y 10 más con el chorizo.
    https://www.directoalpaladar.com/recetas-de-legumbres-y-verduras/lentejas-con-chorizo-receta
11. Turismo de Castilla y León, estofado de la Armuña: agua fría, 1 chorizo pequeño, 1 cucharadita de pimentón, fuego lento al hervir, puré opcional para espesar.
    https://turismocastillayleon.com/es/enoturismo-gastronomia/platos-tipicos/estofado-lenteja-armuna

## Lo que no está contrastado del todo, y cómo quedó
- **Cantidades cruzadas**: 300 g para cuatro (6 y 7; la 10 y la 8 usan 350 g). Un chorizo: 100 g en la 6, uno pequeño en la 11, dos en la 7. Dos ajos: 8 y 10.
- **45 min** es para pardina (7 y 10); la 8 da 50, la 1 unos 35 y la 4 habla de 60–90 en general. El pie dice que se pruebe.
- «Fuera del fuego» en la cazuela: las fuentes 1, 2 y 3 lo hacen en sartén aparte y la retiran; el gesto es el mismo.
- «Hasta cubrirlo todo de sobra»: la 4 dice unos 5 cm por encima; la 7, litro y medio. No se da cifra.
- La fuente 1 (y alguna otra página encontrada) cita a cocineros conocidos; solo se usan consejos generales que repiten varias. La receta de la 1 se atribuye a un chef: no se usa ni se nombra.
- ¡Hola! (500 g, 1 h, con huesos y morcilla) leída y no usada para cifras. Recetas de Rechupete no respondió en la URL probada.

## El plato
- **A · cazuela de barro en tres cuartos alto, con la cuchara colmada** (`control/plato_a.png`).
- **B · plato hondo de loza con ribete azul, más bajo, cuchara de lado** (`control/plato_b.png`).
- **Ganó la A**: el guiso ocupa casi el doble de imagen, las lentejas se leen una a una y a 150 px se distinguen chorizo, zanahoria y cuchara. En la B el ala blanca se come el ancho y la comida queda en una franja.
- Rehecho antes de animar: primero el caldo tapaba las lentejas (parecía sopa de tomate); luego parecían pepitas (ahora más gruesas y con el canto romo); la zanahoria salía salmón y el chorizo, rosado.

Lista de comprobación:
- Volumen y sombras, tres cuartos: luz real y sombra en la mesa. ✔
- Brillos: caldo, lentejas, ojos de aceite, vidriado, cuchara. ✔
- Textura: jaspeado y canto de cada lenteja, grasa y magro del chorizo, corazón de la zanahoria. ✔
- Interior a la vista: cucharada colmada desde el fotograma 0. ✔
- Caliente: vapor, caldo que cae y gotas. ✔
- Contraste: rojo, naranja y barro sobre verde botella, su complementario. ✔
- Ancho: la boca de la cazuela ocupa ≈ 86 %; con las asas, ≈ 96 %, sin tocar los bordes en el fotograma 0. ✔
- ¿Me lo comería?: sí. Punto débil: el pimiento verde es algo vivo para llevar 45 min de cocción.
- El mismo plato en el arranque y en el cierre. No se parece al de `idea_3errores_arroz` (cuenco azul, fondo marrón) ni repite sus frases, salvo «error uno/dos/tres».

## Arranque
- **Fotograma 0** (`arranque.png`; `miniatura.png`, sin textos): la cazuela llena y la cuchara que sube colmada de lentejas enteras, con una rodaja de chorizo y otra de zanahoria; el caldo cae en hilo; vapor.
- Acercamiento de cámara y cuchara que sube desde el primer fotograma. **Primer corte a 1,35 s**, al primer plano de la cucharada.
- Diferencia media de luminancia: 18,8 (0→1), 39,0 (1→2), 42,9 (0→2).
- La incógnita («Este caldo no lleva harina. ¿Cómo espesa?») queda dicha antes de 2,5 s; el error 1 entra a 5,3 s.
- Segundo gancho a 49,1 s (58 %), justo antes del error 3: va algo pasada la mitad porque antes la receta tiene que llegar a la cocción.

## Escenas
| # | s | Pantalla | Voz |
|---|---|---|---|
| 1 | 0.0 | Recetas de Navidad · Caldo espeso, *¿y sin harina?* · lentejas de toda la vida | Este caldo no lleva harina. ¿Cómo espesa? La respuesta, en el tercer error. |
| 2 | 5.3 | Error 1 · Quemar *el pimentón* | Error uno: que se te queme el pimentón. Amarga todo el guiso. |
| 3 | 9.4 | Las lentejas · Pardinas, *sin remojo* · 4 personas · 300 g | Vamos con la receta. Para cuatro: trescientos gramos de lenteja pardina, que es pequeña y no pide remojo. |
| 4 | 16.3 | El sofrito · Verduras, *y el chorizo* · 1 cebolla · 1 zanahoria · 1 pimiento · 2 ajos · 1 chorizo | Pocha una cebolla, una zanahoria, un pimiento verde y dos ajos. Después, un chorizo en rodajas. |
| 5 | 23.8 | Solución 1 · El pimentón, *fuera del fuego* · 1 cucharadita, dulce | Y ahora, el pimentón: aparta la cazuela del fuego, echa una cucharadita, y remueve. |
| 6 | 29.8 | A la cazuela · Agua fría, *hasta cubrir* · 1 patata · 1 hoja de laurel | Enseguida, las lentejas, una patata en trozos, una hoja de laurel, y agua fría hasta cubrirlo todo. |
| 7 | 37.9 | Error 2 · Cocerlas *a borbotones* | Error dos: cocerlas a borbotones. Con tanta fuerza, pierden la piel y se deshacen. |
| 8 | 43.7 | Solución 2 · 45 min *a fuego suave* | Cuando rompa a hervir, baja el fuego. Cuarenta y cinco minutos, con un hervor suave. |
| 9 | 49.1 | ¿Y cómo espesa, *si no hay harina?* | Y ahora, lo prometido: ¿cómo espesa, si no hay harina? |
| 10 | 53.2 | Error 3 · Servirlas *con el caldo aguado* | Error tres: servirlas con el caldo aguado. Lo que espesa ya está en la cazuela. |
| 11 | 58.7 | Solución 3 · Tritura *un cazo* · lentejas, patata y zanahoria | Saca un cazo de lentejas, con su patata y su zanahoria, y tritúralo hasta que sea un puré. |
| 12 | 64.4 | Solución 3 · Y de vuelta *a la cazuela* | Devuélvelo a la cazuela, y dale un hervor suave. El caldo engorda, y las demás lentejas siguen enteras. |
| 13 | 71.8 | Antes de servir · 10 min *de reposo* · tapadas y fuera del fuego | Ajusta de sal, tapa, y diez minutos de reposo fuera del fuego. |
| 14 | 76.2 | Lentejas *de toda la vida* · Pásaselo a quien hace las lentejas en casa | Lentejas de toda la vida: enteras, con su chorizo y su caldo espeso. Pásaselo a quien hace las lentejas en casa. |

## Bordes y textos
- `control/bordes_cada_0.5s.jpg`: revisado entero. En los primeros planos (gancho, lentejas secas, «¿y cómo espesa?», final de la vuelta a la cazuela) la cazuela, el cuenco o el mango salen del encuadre a propósito; en la escena del pimentón, también el fogón y la tabla.
- Nada pasa por detrás de títulos ni píldoras: por encima de y ≈ 650 lo que cae asoma por un fundido.
- El subtítulo roza la base de la cazuela y, en los acercamientos a las lentejas secas y al guiso, algo de comida del borde de abajo.
- Comparando un fotograma por segundo, ningún segundo queda quieto.
- Licencia del dibujo: entre el pimentón y el agua, la cebolla y el ajo picados dejan de verse (se dan por deshechos).

## Archivos
Los del encargo, más `3d/` (escenas de Blender, posiciones de la física en `3d/sim/` y secuencias sin rótulos en `3d/clips/`), `gen.py` (escribe `receta.json`) y `remezclar_voz.py`. `master.py` va en la carpeta, pero el máster lo hace `remezclar_voz.py`.
Para rehacer: `3d/render_todo.sh`, `3d/montar.py`, `plantilla/build.py --preview` y `3d/montar.sh`. Para no repetir el 3D, extrae `3d/clips/<escena>.mp4` a `build/clips/<escena>/%04d.jpg`.
Los movimientos rápidos (tapa, vaso, batidora, jarra, cucharita) se calculan aparte con `3d/rapidos.sh`, a 15–30 fps de verdad: con la interpolación, las piezas se deformaban.
