# Día 20 · Solomillo Wellington

## Texto para la publicación

El Wellington de Gordon Ramsay, con su receta, y un hojaldre que no se empapa 🥩
El secreto: quitar el agua antes de envolver.

📝 INGREDIENTES (4 personas, salen 2)
• 2 solomillos de ternera de 400 g
• 500 g de setas variadas
• 1 ramita de tomillo (las hojas)
• 8 lonchas de jamón de Parma
• 500 g de hojaldre
• 2 yemas + 1 cda. de agua y una pizca de sal
• Aceite de oliva, sal y pimienta

👨‍🍳 PASO A PASO
1. La víspera: envuelve cada solomillo en 3 capas de film, apretado, y a la nevera toda la noche.
2. Sin film, sella en sartén muy caliente con poco aceite, 30–60 s: dorado fuera, crudo dentro. A enfriar.
3. Duxelles: setas muy picadas con aceite, tomillo, sal y pimienta. Cuando suelten jugo, unos 10 min a fuego fuerte, hasta que no quede agua. A enfriar.
4. Corta el hojaldre en dos y estira cada mitad para envolver un solomillo. A la nevera.
5. Sobre film, 4 lonchas de jamón un poco montadas, en cuadrado; encima, la mitad de la duxelles.
6. Salpimienta la carne, ponla encima y enróllala con el film. Cierra los extremos como un caramelo. Nevera, 30 min como mínimo.
7. Pinta el hojaldre con la yema. Quita el film, envuelve la carne, recorta y pinta todo. Tapado, 30 min más de nevera.
8. Marca el hojaldre sin cortarlo, pinta otra vez y hornea a 200 °C 15–20 min, hasta que se dore. Reposa 10 min y corta.

🍷 LA SALSA (de su receta)
Dora 200 g de recortes de carne en 2 cdas. de aceite. 4 chalotas en láminas, 12 granos de pimienta, laurel y tomillo: 5 min. Un chorrito de vinagre de vino tinto, hasta casi secar. 750 ml de vino tinto, hasta casi reducir. 750 ml de caldo de carne, 1 h a fuego suave, espumando. Cuela.

💡 POR QUÉ
• Lo que empapa el hojaldre es el agua: setas bien secas y todo frío antes de envolver.
• El film y la nevera dan a la carne forma de cilindro, del mismo grosor de punta a punta.

📌 APUNTES
• Se puede dejar montado: tras el paso 7, espera en la nevera hasta hornear.
• Queda poco hecho. Para saber cómo va por dentro, un termómetro.

📲 Mándaselo a quien dice que el Wellington es muy difícil

🔖 Guarda la receta · Mañana, día 21 de 24 recetas de Navidad.

#solomillowellington #beefwellington #gordonramsay #recetasdenavidad #navidad

## Primer comentario

¿Tu Wellington, poco hecho o al punto? 👇

## Notas de producción (no publicar)

- **Publicación:** 20 de diciembre a las 20:30. **Formato largo** (el de los días 7–10). Distintivo «Día 20 · 24 recetas
  de Navidad», copiado del día 19 (mismo badge del gancho; los pasos llevan «Paso N de 8» y la barra de progreso).
- **Gancho:** «El Wellington de Gordon Ramsay» (título de portada) + «el hojaldre que no se empapa» (subtítulo, el del
  calendario). La voz: «…con su receta, y un hojaldre que no se empapa: hay que quitar el agua antes de envolver».
  Fórmula de `PROCESO.md`: es su receta publicada (no se dice «oficial»). Sin estrellas Michelin. Se cumple en
  «Primero, el truco» (setas sin agua, carne sellada y fría, nevera entre capas) y en los pasos 2, 3, 6 y 7.
- **Estructura (13 escenas):** gancho → ingredientes → «Primero, el truco» → 8 pasos numerados (víspera en film, sellar,
  duxelles, hojaldre en frío, jamón y duxelles, enrollar y enfriar, hojaldre y yema, horno y reposo) → resumen «Todo en
  una pantalla» → cierre.
- **Vídeo final:** `dia20_solomillo_wellington.mp4`, 1080×1920, 30 fps, **119,5 s**, **−14,1 LUFS**, pico real **−1,9 dBTP**.
  **307 palabras** de voz. Revisado en fotogramas a 0, 1, 9, 18… 116 s (y los finales de escena) reducidos a 300 px: portada completa en el
  fotograma 0, ningún texto tapado, cifras legibles (chips, esferas 30–60 s · 10 min · 30 min · 200 °C · 15–20 min,
  resumen), voz y rótulos sincronizados.
- **Resumen:** `minDur` 8, 9 filas; las filas terminan de entrar hacia 107,6 s y queda limpio unos 5 s, hasta 112,6 s.
- **Voz:** Gloria (`HIboPuuVSCxtUQGPBv0v`), stability 0.5, style 0.3, speed 1.07: los ajustes de
  `extra15_pollo_relleno/receta.json`. Igual que allí, `tempo.py` (copia del del pollo: normaliza a −19 LUFS, recorta
  pausas > 0,26 s y `atempo` 1.15); originales en `voz_orig/`. ElevenLabs: **1.678 caracteres**, una sola pasada, sin
  repeticiones. Sin voces nuevas.
- **Música:** propia (`music.py`), del mismo tipo que la de los días 9, 19 y el pollo: bossa lenta de piano eléctrico,
  contrabajo y escobillas a **92 bpm**, `volume` 0.26 (el del pollo), con otra progresión (Ebmaj9 · Cm9 · Fm9 · Bb13) y
  otra melodía.
- **Masterizado:** `master.py` copiado del día 19 (ganancia a −14 LUFS + limitador con sobremuestreo ×4, techo −2 dBFS,
  remux sin recodificar el vídeo). `build.py` dejaba −14,4 LUFS y −1,2 dBTP; tras el limitador y el AAC,
  −14,1 LUFS y −1,9 dBTP.
- **Estilo:** tema `WL` «comedor de gala»: verde botella muy oscuro con luces cálidas desenfocadas, dorado de hojaldre,
  crema y el rosa del corte. Títulos en DM Serif Display, cifras en Inter 800. Ilustraciones propias: Wellington dorado
  con greca sobre tabla y el corte en sección (hojaldre › jamón › duxelles › carne rosa), el corte que se monta capa a capa
  mientras sale el agua, solomillo en tres capas de film con luna, sartén con la carne que pasa de roja a dorada, setas que
  sueltan agua y se secan (etiquetas «sueltan agua» / «pasta seca»), hojaldre cortado y estirado, cuatro lonchas de jamón
  numeradas y la duxelles, el rulo cerrado como un caramelo con esfera de 30 min, la brocha de yema y el envuelto, y el
  horno con esferas de 200 °C y 15–20 min que acaba en el corte. Ninguna animación pasa por encima de un texto.

### Fuentes y qué se ha comprobado en cada una (páginas abiertas y leídas con curl)

**1. gordonramsay.com, «Beef Wellington»** — https://www.gordonramsay.com/gr/recipes/beef-wellington/
- Autor en los metadatos: Gordon Ramsay; publicada el 22-03-2016; crédito: *Gordon Ramsay Ultimate Cookery Course*
  (Hodder & Stoughton, texto © Gordon Ramsay 2013). **Serves 4.** → Es la receta que sigue el vídeo, cifra a cifra.
- Ingredientes: 2 × 400 g de solomillo, aceite, **500 g de setas silvestres variadas** («wild mushrooms»), 1 ramita de
  tomillo (hojas), **500 g de hojaldre**, **8 lonchas de jamón de Parma**, **2 yemas batidas con 1 cda. de agua y una
  pizca de sal**, sal y pimienta. Salsa: 2 cdas. de aceite, 200 g de recortes de ternera, 4 chalotas, 12 granos de
  pimienta, laurel, tomillo, chorrito de vinagre de vino tinto, 750 ml de vino tinto, 750 ml de caldo de carne.
- Pasos: film en triple capa «to set its shape», nevera toda la noche; sellar en sartén caliente con poco aceite
  **30–60 s** hasta dorar por fuera, «rare in the middle», y enfriar; setas muy picadas con aceite, tomillo y sal; cuando
  sueltan el jugo, fuego fuerte **unos 10 min** «until all the excess moisture has evaporated» (pasta, «duxelle») y
  enfriar; hojaldre en dos, estirado en rectángulos, a la nevera; sobre film **4 lonchas** un poco montadas en cuadrado,
  **la mitad de la duxelle**; carne salpimentada encima, enrollada con el film en un rulo «evenly thick», atado, nevera
  **al menos 30 min**; pintar el hojaldre con la yema, quitar el film, envolver, recortar, pintar, tapar con film y nevera
  **al menos 30 min**; marcar «lightly», pintar otra vez, **200 °C (gas 6), 15–20 min** «until golden brown and cooked»;
  **reposo de 10 min** antes de cortar. Salsa: dorar recortes, chalotas y aromáticos unos 5 min, vinagre casi a seco,
  vino casi reducido, caldo y 1 h a fuego suave, espumando; colar.
- **No lleva mostaza ni crêpes** (no aparecen en la página). No habla de «hojaldre empapado» ni da temperatura interior.

**2. gordonramsayrestaurants.com, «Traditional Beef Wellington»** —
https://www.gordonramsayrestaurants.com/recipes/classic-beef-wellington/
- Otra versión (para 2, 2016): mostaza inglesa, crêpes en vez de jamón, sellar 1–2 min y enfriar 20–30 min, duxelles
  cocida «until the liquid has cooked out», horno a 210 °C 20–25 min **o hasta que una sonda marque 32 °C en el
  centro**, reposo de 10 min. → No se usa en el vídeo (es otra receta); solo confirma que su método saca el líquido de la
  duxelles y enfría antes de envolver, y es la única cifra de temperatura interior que he encontrado de su grupo (queda
  muy poco hecho).

**3. Business Insider (vía Yahoo), 10-09-2025** —
https://www.yahoo.com/lifestyle/articles/dined-gordon-ramsays-hells-kitchen-192157771.html
- «Few chefs are as synonymous with their signature dish as … Gordon Ramsay is with his beef Wellington». **4. PA Media
  (vía Yahoo Canadá), 11-06-2023** — https://ca.news.yahoo.com/ramsay-helps-creates-largest-beef-131514964.html —
  «the Kitchen Nightmares star's signature beef wellington recipe». → Apoyan «plato estrella» del calendario; no hacen
  falta para el gancho, que se basa en su receta publicada.

### Qué no he podido confirmar (y cómo queda)

- **«El hojaldre que no se empapa»:** la receta de Ramsay no usa esa expresión. Sí manda secar la duxelles hasta que no
  quede humedad, enfriar la carne sellada y la duxelles y enfriar dos veces antes del horno. La frase «lo que empapa el
  hojaldre es el agua» es la explicación de cocina de esos pasos, no una cita suya. **El jamón como «barrera»** no se dice:
  en el vídeo el jamón solo envuelve, sin atribuirle esa función. Sin mostaza ni crêpes, porque su receta no los lleva.
- **Temperatura interior:** su receta no la da. El vídeo dice con prudencia «queda poco hecho: un termómetro te dice
  cómo va», sin cifra. Los 32 °C de la versión de sus restaurantes no se dan (es otra receta y queda muy poco hecho).
- **Setas:** «wild mushrooms» → «setas variadas»; no dice cuáles. El calendario hablaba de champiñón; se sigue la fuente.
- **Vídeo de YouTube** («Christmas Beef Wellington», con mostaza): no he podido leer su descripción ni transcripción;
  no se usa. Tampoco he abierto The Guardian ni la BBC.
- **«Se puede dejar montado antes»:** la receta dice «al menos 30 min» de nevera y luego «cuando vayas a hornear»; no
  da un máximo de horas, así que el pie no pone tope.

### Diferencias respecto a los días 7–10

- **Distintivo:** «Día 20 · 24 recetas de Navidad», igual que «Día 7…10» (copiado del día 19).
- **Voz:** Gloria, como los días 7 y 8, pero con los ajustes del pollo (extra 15) y su `tempo.py` (recorte de pausas +
  `atempo` 1.15); los días 7 y 8 no tenían ese tratamiento. Día 9: Gonzalo Varela; día 10: David Martin.
- **Música:** mismo tipo y tempo (92 bpm) que el día 9; volumen 0.26 (día 9: 0.28); otra progresión y melodía. Día 10: 88 bpm.
- **Escenas:** 13, mismo reparto que el día 9 (gancho, ingredientes, 1 escena de truco, 8 pasos, resumen, cierre).
- **Ritmo:** 119,5 s / 307 palabras (2,57 palabras/s). Días 7, 8, 9 y 10: 119,7 / 296, 125,1 / 307, 117,5 / 283 y 115,3 / 303.
- **Volumen:** `master.py` con limitador (del día 19); los días 7–10 usan solo el `loudnorm` de `build.py`.
- **Gancho con nombre de chef** en el título de la portada (el día 8 nombraba a La Viña solo en la voz).
- **Resumen:** `minDur` 8 (como los días 7, 8 y 10). **Fondo:** oscuro (como el 10). Plato salado, como 7, 9 y 10.
- **Chips con cifra** envueltos en `<span>` (como el día 19). **Pie de foto:** 5 hashtags y «Primer comentario» (los
  días 7–10 llevan más hashtags y no tienen primer comentario). La salsa de vino tinto solo se nombra en el vídeo y va
  entera en el pie, por no alargar el vídeo.
