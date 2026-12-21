# Trufas de chocolate · versión en inglés (piloto técnico de idiomas)

Encargo: rehacer el reel del feed de las trufas (`../dia17_trufas_chocolate.mp4`) en inglés, para medir coste y qué se
puede automatizar. **No se publica en ningún sitio.** No se ha tocado nada fuera de esta carpeta `en/` (ni el original
ni `plantilla/`).

## Qué hay aquí

| Fichero | Qué es |
|---|---|
| `truffles_en.mp4` | el reel: 1080×1920, 30 fps, 39,1 s (el original dura 42,8 s), **−14,1 LUFS, pico real −1,9 dBTP** (master con una copia literal de `dia19_merluza_salsa_verde/master.py`) |
| `receta.en.json` | **capa de idioma**: solo lo que cambia (rótulos, píldoras, subtítulos/voz, distintivo, 1 rótulo de `custom.js`, textos fijos del motor) |
| `receta.json` | la receta fundida en inglés (original + capa), la que se ha renderizado |
| `traducir_reel.py` | el script que hace todo lo mecánico (ver abajo) |
| `control_en.py` | control de calidad (fotogramas, bordes, formato, sonoridad) |
| `voz/` | las 10 tomas en inglés (mp3 + json con tiempos por palabra); caché: re-renderizar no gasta caracteres |
| `pie_en.txt` | pie: gancho + receta con cantidades + 5 hashtags (1.476 caracteres) |
| `titulo_youtube_en.txt` | «Chocolate Truffles with Just 2 Ingredients (the Ratio That Makes Them Work)» (75) |
| `miniatura.png` | fotograma 0 sin textos, 1080×1920 |
| `control/` | fotogramas 0, 1, 2 s y cada 5 s (sueltos y `fotogramas.jpg`), `bordes.jpg` (79 comprobaciones, cada 0,5 s), `control.json` |

Mismas escenas, mismos dibujos, efectos, música y estilo; los tiempos de cada escena salen solos de la duración de la
voz nueva (build.py ya lo hace). Sin fechas ni «Day N»; distintivo «Christmas Recipes» sin número. Cierre sin
«mañana, día 18».

## Coste y tiempo

- **ElevenLabs: 605 caracteres** (una sola pasada, sin repeticiones; `--voz-seca` antes: 605 previstos). Misma voz que
  el original (Laura López, `yiWEefwu5z3DQCM79clN`, mismos ajustes, `speed` 1.1), modelo `eleven_multilingual_v2`. Al
  precio de tarifa de ElevenLabs (≈ 0,15–0,30 $ por 1.000 caracteres según plan) son **≈ 0,10–0,20 $**; el original
  gastó 603.
- **Minutos:** ≈ 10 min de reloj de pared de principio a fin con sesión de Claude (02:10–02:20, hora de Madrid,
  según el reloj del contenedor), de los que ≈ 2,5 min son render de fotogramas + música + master (máquina sola).
- **Coste de la sesión de Claude:** no se puede medir desde dentro de la sesión. Orientativo: unos pocos dólares
  (lectura del original y de la plantilla, traducción, 2 bocetos revisados a ojo, notas). Es el coste dominante: la
  voz es céntimos y el render, gratis.
- Repetir el render (p. ej. tras corregir un rótulo) cuesta 0 caracteres: las tomas están en caché por texto.

## Qué se hizo con SCRIPT (sin criterio) y qué necesitó criterio

**Script (`traducir_reel.py`), sin sesión de Claude:**
- Fundir receta original + capa de idioma → `receta.json` en inglés.
- Localizar los textos fijos de la plantilla («Paso N de M» → «Step N of M», «Truco», `lang`) en una **copia** de
  `plantilla/` dentro de `build/` (la plantilla real no se toca).
- Sustituir rótulos sueltos dentro de `custom.js` (aquí solo «blanda / firme» → «too soft / firm»); falla si no
  encuentra el texto, para que no se cuele nada sin traducir.
- Voz con ElevenLabs (misma voz y ajustes que el original), con `--voz-seca` y un **tope de 1.200 caracteres**.
- Tiempos de escena ajustados a la voz nueva, subtítulos palabra a palabra (vienen de los tiempos de ElevenLabs),
  render, música, efectos, mezcla y **master**.
- `--miniatura` y `--control` (fotogramas, bordes, formato, sonoridad, comparación con el original).

Uso: `python3 traducir_reel.py .. receta.en.json --voz-seca`, luego `--boceto t1,t2,...` (fotogramas sueltos para
revisar rótulos), luego sin opciones (render + master), y `--miniatura --control`.

**Criterio (sesión de Claude o una persona):**
- **La traducción**, escena a escena, voz y rótulo por separado: inglés de cocina casera, no literal («nata para
  montar» → *heavy cream*; «al primer hervor» → *just to a boil*; «Mándaselo al más chocolatero de casa» → *Send this
  to your biggest chocolate lover*; «Trufas de pastelería» → *Chocolatier(-style) truffles*).
- **Rótulos que no caben**: el gancho en inglés («Chocolatier-style truffles / with just 2 ingredients») salía en 4
  líneas y tapaba la trufa de arriba; se acortó a «Chocolatier truffles / *just 2 ingredients*» (2 líneas, como el
  original) dejando la voz con «Chocolatier-style». Esto solo se ve en un boceto: hay que mirarlo.
- **Unidades**: gramos + oz/tazas. En pantalla, las cifras grandes se quedan en gramos y la conversión va en las
  píldoras («dark, finely chopped · 10½ oz», «heavy cream · ⅔ cup») porque «300 g (10½ oz)» en el título a 96 px no
  cabe en una línea. En el pie, todo con las dos unidades. Las temperaturas: el vídeo no da ninguna (como el
  original); el pie pone la nevera en °C y °F (4 °C / 40 °F).
- Pie y título de YouTube en inglés (adaptación del pie español, recortado para < 1.500).
- Revisión visual de los fotogramas (`control/`).

## Qué habría que adaptar para hacerlo EN SERIE

1. **Una capa `receta.<lang>.json` junto a cada `receta.json`**, con el mismo número de escenas y solo los campos de
   texto (`badge`, `title`, `sub`, `chips`, `chip`, `vo`) + `slug`/`name`. Es exactamente `receta.en.json` de aquí.
   Lo puede redactar una sesión de Claude en lote (las 24 + extras en una sola sesión) y revisarlo una persona.
2. **`plantilla/build.py` con `--lang en`**: que lea la capa, guarde las tomas en `voz_en/` y saque `<slug>_en.mp4`.
   Hoy eso lo hace este script desde fuera (copiando la plantilla), y funciona sin tocarla.
3. **`engine.html` con textos fijos parametrizados**: «Paso N de M» y «Truco» están escritos a mano en dos sitios del
   motor; deberían salir de `R.i18n` (p. ej. `{"step": "Step {n} of {m}", "trick": "Tip"}`). El script hoy los
   sustituye con un reemplazo de texto y comprueba que haya exactamente 2.
4. **Textos dentro de los `custom.js`**: es lo más frágil. Cada receta tiene dibujos propios y alguno lleva texto
   dentro del SVG (aquí «blanda/firme»). Convención propuesta: que todo texto visible de `custom.js` salga de
   `s.labels` o de un `R.i18n`, para que la capa lo traduzca sin reemplazos. Hasta entonces, hay que buscarlos a mano
   en cada receta (un `grep` de `<text` y de comillas con palabras ayuda).
5. **Distintivo de serie y cierre sin fechas**: la capa ya los cambia; en serie convendría que el distintivo
   («Christmas Recipes») viniera de un valor por idioma y no de cada escena.
6. **Ajuste del tamaño del rótulo**: el inglés suele salir más corto en voz (aquí 39,1 s frente a 42,8 s) pero algunos
   rótulos son más largos. Un control automático que mida en el navegador si un `.title` pasa de 2 líneas o pisa la
   ilustración (comparando la caja del título con la de la ilustración) ahorraría casi todo el criterio visual.
7. Pie y título por idioma: `publicacion.<lang>.md` con el mismo formato que `publicacion.md`.

Con 1–4 hechos, una receta nueva en otro idioma sería: redactar la capa (criterio), `--voz-seca`, boceto (mirar), render.

## Lo flojo / pendiente

- La voz no se ha escuchado con oídos humanos: los tiempos por palabra de ElevenLabs son coherentes (10 tomas de
  2,5–5,3 s) pero conviene oír el acento y la pronunciación de «chocolatier» antes de dar el método por bueno.
- El gancho dice «Chocolatier truffles» en pantalla y «Chocolatier-style truffles» en la voz (diferencia menor, como en
  el original, que pone «con 2» y dice «con solo dos»).
- La escena 6 lleva el distintivo «Step 2 of 4» igual que la escena 5: es fiel al original («Paso 2 de 4» dos veces).
- Las conversiones (10½ oz, ⅔ cup, ⅓ cup de cacao) son redondeos de cocina, no exactas.
- La miniatura es de 1080×1920 (la de la prueba de arranque se redujo a 150 px de ancho).
