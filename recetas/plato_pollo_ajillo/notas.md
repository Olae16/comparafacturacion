# Pollo al ajillo · P2, reel de prueba (formato corto)

Prueba para no seguidores: sin distintivo «Recetas de Navidad» y sin petición (ni seguir, ni guardar, ni compartir), en pantalla, voz y pie.
**arranque_zoom: SÍ.** Acercamiento suave a la cazuela desde el fotograma 0 mientras la salsa cae de la cuchara; primer corte a 1,5 s, al primer
plano del trozo que se abre.

## Las imágenes son 3D propio (como n31_sopa_ajo)
Modeladas y calculadas en local con Blender/Cycles: gratis, sin servicios de pago ni IA de imagen. **El acabado no es el dibujo plano de los modelos
del encargo**: es lo primero que conviene mirar. Nuevo en `3d/pollo.py`: muslitos, contramuslos, trozo que se abre en hebras, dientes de ajo, laurel,
cazuela esmaltada y tapa. `lib.py`, `base.py` y `sopa.py` son utilidades de otros reels (cámara, luces, superficie líquida, cuchara, láminas de ajo, pan).

## Resultado
- `plato_pollo_ajillo.mp4`: **48,2 s**, 1080×1920, 30 fps, H.264 + AAC. **126 palabras** (una más de las 125 del encargo; quitarla exigía regenerar voz y vídeo), 8 escenas; voz desde 0,0 s.
- Audio: **−14,1 LUFS**, **pico real −1,8 dBTP**. Mezcla y máster con `remezclar_voz.py . -5 200` (`master.py` va como copia, no hizo falta). Música
  `plantilla/music.py` (marimba, 100 bpm), volumen 0,20, sin contrabajo ni bombo.
- `medir_voz` → `{"margen_db": 18.2, "graves_db": -10.0, "cumple": true}`
- `control_cifras` → **cumple**. En la escena 6 la voz dice «un vaso» y «una hoja», y la pantalla y el subtítulo, «1»; los 5 minutos salen en el reloj.
- Diferencia media de gris (de 255): 0→1 s 20,2 · 1→2 s 29,1 · 0→2 s 37,3. La de 0→1 es la más baja: ahí solo se mueven cámara, salsa y vapor.
- ElevenLabs: Laura López, **844 caracteres** (máximo 1.000): 680 de la primera versión y 164 al recortar dos frases que pasaban de 125 palabras
  y de 50 s. `--voz-seca` se pasó antes de la primera; el recorte se generó sin repetirla. **No la he podido escuchar**: solo hay medidas.

## El plato
- **A · cazuela entera en tres cuartos, con la cuchara que echa la salsa** (`control/plato_a.png`).
- **B · primer plano, más bajo, del trozo abierto** (`control/plato_b.png`).
- **Ganó la A**: a 150 px se ven a la vez muslitos con su hueso, piel dorada, carne blanca y cazuela; en la B las piezas se cortan por los lados y sin los
  huesos se tarda más en leer «pollo». La B es el segundo plano del gancho (desde 1,5 s).
- Rehecho antes de animar: la primera salsa parecía curri; los trozos, demasiado hundidos y rosados; la carne abierta parecía queso fresco (ahora,
  hebras largas); los ajos enteros parecían almendras y luego huevos (ahora, gajo con punta); el ajo laminado salía verdoso.

Lista de comprobación:
- Volumen y sombras, tres cuartos: luz real, sombra de la cazuela en la mesa. ✔
- Brillos: piel, salsa, esmalte, cuchara. ✔
- Textura: poros y tostado irregular de la piel, hebras de la carne. ✔
- Interior a la vista: el trozo abierto, blanco y sin rosado, desde el fotograma 0. ✔
- Caliente: vapor e hilo de salsa. ✔
- Contraste: dorado sobre crema, cazuela verde azulada, fondo rojo vino, perejil. ✔
- Ancho: la boca de la cazuela mide ≈ 87 % de 1080; con las asas, ≈ 98 %, sin cortarse en el fotograma 0. Algo por encima del 80–85 % pedido.
- A 150 px (`arranque_150.png`): POLLO se lee bien. **El AJO, menos**: se ven motas claras; es el punto débil. Lo dice el título.
- ¿Me lo comería?: sí. El mismo plato en el arranque y en el cierre.

## Escenas
| # | s | Pantalla | Voz |
|---|---|---|---|
| 1 | 0.0 | Pollo al ajillo de toda la vida · dorado por fuera, jugoso por dentro | Pollo al ajillo de toda la vida: dorado por fuera, jugoso por dentro y con mucho ajo. |
| 2 | 5.9 | Lo que lo estropea · Si el ajo se quema, amarga · por eso, primero va el pollo | ¿Por qué amarga? Porque el ajo se quema. Por eso, primero va el pollo. |
| 3 | 11.3 | El pollo · Sécalo muy bien · 1 kilo y medio, en trozos | Un pollo de un kilo y medio, en trozos. Sécalo muy bien: húmedo, cuesta que se dore. |
| 4 | 16.9 | A la cazuela · Dorado por todos los lados · aceite de oliva bien caliente | Con sal, dóralo por todos los lados en aceite de oliva bien caliente. Y sácalo. |
| 5 | 22.6 | Ahora sí, el ajo · 8 dientes en ese aceite · enteros y en láminas gruesas | En ese aceite, ocho dientes de ajo: enteros y en láminas gruesas. Ya dorados, vuelve el pollo. |
| 6 | 30.4 | El vino · 1 vaso de vino blanco · 1 hoja de laurel · reloj 5 min | Un vaso de vino blanco y una hoja de laurel. Cinco minutos, para que reduzca. |
| 7 | 36.4 | Hasta que esté hecho · Tapa y espera 15 minutos · medio vaso de agua · reloj 15 min | Medio vaso de agua, tapa y quince minutos más, hasta que esté bien hecho por dentro. |
| 8 | 41.9 | Y pan, mucho pan | Perejil por encima y pan cerca, que esta salsa no se deja en la cazuela. |

## Fuentes (abiertas y leídas)
1. PequeRecetas (4 personas): **pollo de 1,5 kg**, una cabeza de ajos, **1 vaso (250 ml) de vino blanco**, **75 ml de aceite**; ajos «unos enteros con piel y
   otros pelados y fileteados», sin que se quemen; el vino, cuando el pollo está dorado. https://www.pequerecetas.com/receta/pollo-al-ajillo/
2. De Rechupete (pollo de unos 2 kg): **8 dientes de ajo**, **1 hoja de laurel**, 300 ml de jerez o vino blanco, 100 ml de aceite; perejil al servir.
   https://www.recetasderechupete.com/pollo-al-ajillo/1177/
3. ¡Hola!: «limpia, **seca bien el pollo**, salpimenta los trozos y **dóralos por todos los lados**»; lo saca y **en ese mismo aceite dora los ajos**; vuelve el
   pollo; vino y **unos 5 minutos**; **medio vaso de agua, tapa y 15 minutos más**. Lleva 4 ajos y medio vaso de vino.
   https://www.hola.com/cocina/recetas/20260224885542/como-hacer-pollo-al-ajillo-receta-tradicional/
4. Directo al Paladar, el truco: el ajo, **después del pollo** y en láminas grandes; muy fino o antes «se quema fácilmente» y da «sabores amargos».
   https://www.directoalpaladar.com/cultura-gastronomica/este-truco-chef-importante-para-hacer-pollo-al-ajillo-conejo-que-receta-sea-perfecta
5. Universidad Pablo de Olavide, recetas (2 personas): primero se dora el pollo y luego el ajo; **un vaso de vino blanco**, laurel, agua; 30–35 min en total;
   si la salsa queda líquida, reducir destapado. https://www.upo.es/recetasparaunacuarentena/2026/04/18/pollo-al-ajillo/
6. OKdiario, sopa de ajo: los ajos finos «se nos queman enseguida y amargan». https://okdiario.com/recetas/sopa-ajo-2533124
7. Secar la carne: Xataka Home (https://www.xatakahome.com/hogar/carne-parece-cocida-vez-frita-error-como-cocinas-no-culpa-filete) y Primera Hora, que cita
   Serious Eats (https://www.primerahora.com/estilos-de-vida/ph-mas-saludable/notas/el-truco-para-que-la-carne-te-quede-perfecta/): el agua de la
   superficie enfría la sartén y retrasa el dorado.
8. Directo al Paladar, receta tradicional: 5 ajos, laurel, caldo, 150 ml de jerez, pollo pasado por harina.
   https://www.directoalpaladar.com/recetas-de-carnes-y-aves/receta-tradicional-de-pollo-al-ajillo

Qué sostiene cada dato: ajo quemado amarga (4 y 6) · primero el pollo (3, 4 y 5) · secar (3 y 7) · 1 vaso de vino blanco (1 y 5) · laurel (2, 5 y 8) ·
enteros y en láminas (1; láminas gruesas, 4) · perejil (2 y 8, opcional).

## Lo no contrastado o con diferencias
- **Ninguna receta trae exactamente estas cantidades**: es un cruce de la 1 (pollo, vino, aceite), la 2 (8 ajos, laurel) y la 3 (orden, agua y tiempos).
- **Los tiempos (5 y 15 minutos) y el medio vaso de agua son solo de la 3**; el total de la 5 (30–35 min) encaja. La 3 reduce 5 minutos medio vaso de vino:
  con un vaso puede hacer falta algo más, y el pie dice que se destape y reduzca si queda líquida. La receta exacta no se ha cocinado.
- **El orden no es unánime**: 1, 2 y 8 fríen primero los ajos (2 y 8, enteros y con piel, para aromatizar el aceite). El vídeo no dice que eso esté mal, solo que si
  el ajo se quema, amarga.
- «No tiene que quedar nada rosado» (pie) y «en tandas si no caben»: consejos generales de cocina, sin fuente propia.
- La 4 cuenta el truco a partir de un vídeo de un cocinero conocido: se usa el consejo, sin nombre ni receta.
- El vídeo trae trozos de pollo crudo en la tabla y en la cazuela (escenas 3 y 4): es el punto de partida; en el arranque y el cierre, siempre hecho.

## Bordes y archivos
- `control/bordes_cada_0.5s.jpg`: en el primer plano del gancho (1,5–5,9 s) la cazuela sale por los lados a propósito; las asas rozan el borde cuando la cámara
  se acerca. El subtítulo cae justo debajo de la cazuela, sin tapar comida. Por encima de y ≈ 660 se pinta el fondo limpio: lo que cae o sube se funde bajo la píldora.
- Para rehacer: `3d/render_todo.sh`, un fotograma entero de «ajo» en `build/base/ajo_00000.png` (el fondo que usa `montar.py`), `3d/montar.py`,
  `plantilla/build.py` y `remezclar_voz.py . -5 200 <salida>`. Para no repetir el 3D: extrae `3d/clips/<escena>.mp4` a `build/clips/<escena>/%04d.jpg`.

## Versión con voz de hombre (cambio del encargo del 26 dic)
- `plato_pollo_ajillo_gonzalo.mp4`: **49,9 s**, mismo guion (126 palabras) y mismas imágenes; cada secuencia va algo más rápida o más lenta para casar con la
  voz nueva. La versión de Laura (`plato_pollo_ajillo.mp4`) no cambia. Pie, título, comentario y portada sirven para las dos.
- Voz: Gonzalo Varela, ajustes de `dia09_crema_marisco`. **645 caracteres** más (máximo 900): 844 de Laura + 645 = **1.489** en total.
- **−14,1 LUFS · pico real −1,7 dBTP.** A la voz no se le recorta ningún grave (ni paso alto ni estante).
- **Margen voz/huecos: 21,5 dB** (≥ 14, cumple). **Graves en los huecos entre frases: −16,6 dB** (≤ −8, cumple). Medidos con `gonzalo/medir_gonzalo.py` sobre la
  mezcla final, donde no hay palabras: 10 tramos de 0,1 s, así que es una muestra corta y lleva música y efectos juntos.
- `medir_voz.py` a secas: `{"margen_db": 21.5, "graves_db": 2.9, "cumple": false}`. El «no cumple» es por los graves de la propia voz, como avisa el encargo.
- **No la he podido escuchar**: si suena natural y cercana, y no de locutor, hay que decidirlo de oído.
- Fuentes de esta versión: `gonzalo/` (receta, custom.js y mezcla) y `voz_gonzalo/`. Para rehacerla, carpeta aparte con `gonzalo/*`, `custom.css` y `voz_gonzalo` como `voz`.
