# ¿Con cebolla o sin cebolla? · idea I5 (prueba)

Prueba, no feed: sin distintivo «Recetas de Navidad» y sin pedir seguir, guardar ni compartir. La única petición es la del encargo, comentar, una vez en voz y en
pantalla, en el cierre. No es una receta: sin cantidades ni tiempos.

arranque_zoom: SÍ, suave (1,00 → 1,055 en los primeros 1,45 s), a la vez que la cámara gira alrededor de los platos.

## Neutralidad
- Un argumento de sabor y uno de textura por bando, alternos. Tiempo en pantalla idéntico: 4,62 + 5,36 s cada uno.
- Las dos tortillas son el mismo modelo 3D, con la misma piel, el mismo plato, luz, cámara y movimiento. Solo cambia el interior.
- En el arranque «con» va arriba (sigue el orden de la frase); en el cierre va arriba «sin».
- Todo va dicho como opinión de cada bando («dicen», «la encuentran», «disfrutan»). Sin nombres, encuestas ni porcentajes; nada de «auténtica» ni «original».

## Las imágenes son 3D propio
Modeladas y calculadas en local con Blender/Cycles (gratis, sin IA de imagen). Nuevos: `3d/corte.py` (el corte: láminas, huevo y tiras de cebolla), `3d/tor.py` (tortilla,
plato, pala, ingredientes) y `3d/escenas.py`. `lib.py` son utilidades de otros reels. No se reutiliza el dibujo de `dia12_tortilla_chips`.
Calculado a 6 fotogramas por segundo (plato principal) o entre 2,5 y 4 (el resto, al 80–85 % de tamaño) e interpolado a 30 fps en `3d/montar.py`: un corte por tiempo, porque el render
estuvo parado unos 29 minutos por un fallo mío en el script que lo relanzaba.

## Resultado
- `idea_cebolla.mp4`: **33,6 s** (1.007 fotogramas), 1080×1920, 30 fps, H.264 + AAC. **75 palabras**, **7 escenas**, voz desde 0,0 s.
- Audio: **−14,1 LUFS**, **pico real −1,5 dBTP**. Mezcla y máster con `remezclar_voz.py . -5 200` (copia de `idea_7cenas`; lleva dentro el máster del día 19).
  Música `plantilla/music.py` (marimba, 108 bpm), volumen 0,21, sin contrabajo ni bombo.
- `medir_voz`: `{"margen_db": 21.4, "graves_db": -11.6, "cumple": true}`
- `control_cifras`:
  ```
  1. pantalla: — | voz: 2
  6. pantalla: 2 | voz: 2
  → cumple
  ```
  Son «dos equipos» y «las dos»; no hay más cifras ni en los dibujos (dos tortillas; dos patatas y dos huevos de adorno).
- ElevenLabs: Laura López, **405 caracteres** (máximo 700), con `--voz-seca` antes; ninguna toma repetida.

## Escenas
| # | s | Pantalla | Voz | Imagen |
|---|---|---|---|---|
| 1 | 0,0 | ¿Con cebolla *o sin cebolla?* · CON · SIN | ¿Con cebolla o sin cebolla? La tortilla de patatas, en dos equipos. | las dos con una porción fuera; corte a 1,45 s a los dos cortes de cerca; a 3,72 s, las dos por la mitad |
| 2 | 5,4 | Con cebolla · Con su *punto dulce* | Los de con cebolla dicen: bien pochada, le da un punto dulce. | la cámara recorre el corte |
| 3 | 10,0 | Sin cebolla · Manda *la patata* | Los de sin cebolla dicen: así manda el sabor de la patata. | el mismo recorrido |
| 4 | 14,6 | Con cebolla · Más jugosa *y melosa* | Con cebolla, además, la encuentran más jugosa y más melosa. | la pala levanta una porción |
| 5 | 20,0 | Sin cebolla · Textura *sin distracciones* | Sin cebolla, además, disfrutan la textura de la patata, sin distracciones. | el mismo gesto |
| 6 | 25,3 | Y en las dos, *lo mismo* · patata · huevo · aceite de oliva | Y en las dos: patata, huevo y buen aceite de oliva. | ingredientes y chorro de aceite |
| 7 | 29,8 | Con o sin: *dilo en los comentarios* | Con o sin: dilo en los comentarios. | las dos juntas, con los puestos cambiados |

## Arranque y bordes
- **Fotograma 0**: las dos tortillas, una sobre otra, con una porción fuera y el corte de cara, el título y las etiquetas CON y SIN.
- Diferencia media de gris: 14,8 (0→1 s) · 33,1 (1→2 s) · 39,2 (0→2 s).
- Por los lados solo sale, a propósito, el mango de la pala (escenas 4 y 5). `control/bordes_cada_0.5s.jpg` y `bordes.txt`.

## El plato
- **A · tortilla con una porción fuera** (`control/plato_a.png`) y **B · tortilla partida por la mitad** (`control/plato_b.png`), las dos con y sin cebolla.
- **Ganó la A**: con la porción fuera se reconoce como tortilla al instante y enseña dos caras del corte, con volumen. La B enseña más corte seguido, pero parece un bollo partido.
  La B queda como tercer plano del gancho.
- Rehecho antes de animar: piel rosada, patata verdosa, corte demasiado menudo, cebolla rizada como cuerda y lenguas de huevo cuadradas.

Lista de comprobación:
- Volumen y sombras, tres cuartos: cámara a 27°, sombra en plato y mesa. ✔
- Brillos en el huevo y la cebolla. ✔ · Textura: láminas en relieve, piel tostada a manchas. ✔
- Interior a la vista desde el fotograma 0. ✔ · Caliente: vapor suave y huevo que resbala. ✔
- Contraste: dorado sobre burdeos y azul petróleo; perejil. ✔
- Ancho: el plato ocupa ≈ 70 % al empezar y la tortilla, ≈ 57 %: menos del 80–85 % pedido, porque caben dos enteras a la vez. En el segundo plano el corte llena el ancho.
- A 150 px: se reconocen dos tortillas; en «con» se ven las vetas oscuras de cebolla y en «sin», solo piezas claras. La diferencia es sutil a ese tamaño y la ayudan las etiquetas CON y SIN.
- ¿Me lo comería?: sí. El mismo plato en el arranque y en el cierre.

## Fuentes (abiertas y leídas)
1. Directo al Paladar, con o sin cebolla: los defensores de la cebolla piden «el toque de dulzor y la jugosidad»; un sincebollista, «para notar más el huevo y la patata».
   https://www.directoalpaladar.com/cultura-gastronomica/tortilla-patatas-cebolla-esto-que-opinan-14-chefs-populares-espana
2. El Español: unos sostienen que aporta jugosidad y dulzor; otros reivindican «la pureza del sabor de la patata y el huevo».
   https://www.elespanol.com/cocinillas/recetas/20260330/chefs-claro-buena-tortilla-patatas-hace-cebolla-huevos-medianos-yemas/1003744186615_30.html
3. Consumer: la cebolla «hace que la tortilla resulte más jugosa». https://www.consumer.es/alimentacion/tortilla-de-patatas-con-cebolla.html
4. Directo al Paladar, cómo cocinar la cebolla: si queda entera, le falta dulzor.
   https://www.directoalpaladar.com/ingredientes-y-alimentos/asi-tienes-que-cocinar-cebolla-para-conseguir-mejor-tortilla-patatas
5. El Español: con cebolla caramelizada, tortilla «más melosa».
   https://www.elespanol.com/mujer/estilo-vida/20260617/cocineras-espanolas-coinciden-tortilla-patata-jugosa-no-lleva-yemas-carameliza-gramos-cebolla/1003744283652_0.html
6. The Objective: la patata, «protagonista con su sabor y textura propios». https://theobjective.com/gastronomia/2025-06-17/tortilla-patata-cebolla-receta/
7. Qué!: sin cebolla «no hay distracciones dulces» y el sabor es más limpio. https://www.que.es/2026/02/20/tortilla-de-patatas-sin-cebolla-madrid/
8. Diez Minutos: textura más jugosa y punto de dulzor. https://www.diezminutos.es/cocina/recetas/a69071094/karlos-arguinano-tortilla-patata-con-o-sin-cebolla/

Punto dulce: 1, 2, 4, 8 · más jugosa: 1, 2, 3, 8 · manda la patata: 1, 2, 6, 7.

## Lo no contrastado
- «Más melosa» solo lo dice la 5, y de la cebolla caramelizada: va como opinión del bando («la encuentran»).
- La textura de la patata como argumento sale clara solo en la 6; «sin distracciones» es de la 7. También va como opinión («disfrutan»).
- «Patata, huevo y aceite de oliva» en las dos es la base corriente, sin cita propia.
- La voz no la he podido escuchar: solo hay medidas.

Para rehacer: `PY=<python con bpy, cv2 y scipy> 3d/render_todo.sh`, `3d/montar.py` y `3d/final.sh`.
