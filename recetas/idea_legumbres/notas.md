# Idea I6 · «Cuánto se cuecen las legumbres» (prueba, tabla para guardar)

Tres legumbres secas (lentejas, garbanzos y alubias): remojo, olla normal y olla rápida. Todo en DIBUJO (canvas 2D), nada en 3D.
Sin distintivo «Recetas de Navidad» y sin ninguna petición; solo «haz captura», que es la idea.

## Resultado
- `idea_legumbres.mp4`: **36,7 s** (1.102 fotogramas), 1080×1920, 30 fps, H.264 + AAC. **95 palabras**, **6 escenas**, voz desde 0,0 s.
- Audio: **−14,1 LUFS**, **pico real −1,9 dBTP**. Música `plantilla/music.py` (marimba, 108 bpm, volumen 0,21), sin contrabajo ni bombo.
- `medir_voz.py`: `{"margen_db": 20.1, "graves_db": -11.6, "cumple": true}` (remezclado con `remezclar_voz.py . -4 200`, que lleva dentro el máster del día 19).
- `control_cifras.py` → **cumple**:
```
  2. pantalla: 15, 20, 45, 60 | voz: 45 min, 60 min, 15 min, 20 min
  3. pantalla: 20, 25, 90, 120, 8, 12 | voz: 8 h, 12 h, 90 min, 120 min, 20 min, 25 min
  4. pantalla: 25, 30, 90, 120, 8, 12 | voz: 8 h, 12 h, 90 min, 120 min, 25 min, 30 min
  → cumple
```
- **ElevenLabs: 540 caracteres** (límite 750); `--voz-seca` antes: 540. Laura López, stability 0.45, style 0.3, speed 1.1.
- Pausas largas acortadas con `recortar_pausas.py` (máximo 0,22 s; 0 caracteres). `voz/` ya está recortada: no repetir el script.
- **No he podido escuchar el audio**: solo hay medidas. Conviene oírlo una vez, sobre todo las pausas recortadas.

## Las nueve cifras y sus fuentes (abiertas y leídas)
| Casilla | Vídeo | Fuente 1 | Fuente 2 | ¿Cómo coinciden? |
|---|---|---|---|---|
| Lentejas · remojo | no hace falta | [Consumer A](https://www.consumer.es/alimentacion/consejos-para-la-coccion-de-las-legumbres.html): todas lo necesitan «exceptuando las lentejas» | [Directo al Paladar, pardina](https://www.directoalpaladar.com/ingredientes-y-alimentos/lenteja-pardina-beneficios-propiedades-legumbre-siete-recetas-que-va-lujo): «no requieren remojo previo» | iguales |
| Lentejas · olla normal | 45–60 min | Consumer A: la mitad de 90–120 min, es decir, 45–60 | [Infobae](https://www.infobae.com/tendencias/nutriglam/2017/02/24/como-cocinar-rapido-y-facil-las-legumbres/): 30 min a 1 h | horquilla común |
| Lentejas · olla rápida | 15–20 min | [¡Hola!](https://www.hola.com/cocina/recetas/20260119876660/lentejas-con-verduras/): 15–20 min | [Universidad Pablo de Olavide](https://www.upo.es/recetasparaunacuarentena/?p=10187): 15–20 min | iguales |
| Garbanzos · remojo | 8–12 h | Infobae: 8–12 h | [El Español](https://www.elespanol.com/cocinillas/cocinar/20260401/expertos-coinciden-clave-garbanzos-no-queden-duros-despellejen-echarlos-agua-templada/1003744192741_30.html): 8–12 h | iguales |
| Garbanzos · olla normal | 90–120 min | Consumer A: 90–120 min | [OKdiario, garbanzos](https://okdiario.com/recetas/como-cocer-garbanzos-guia-facil-practica-14168698): entre 1 y 2 h | horquilla común |
| Garbanzos · olla rápida | 20–25 min | OKdiario, garbanzos: 20–25 min con presión | [Directo al Paladar](https://www.directoalpaladar.com/curso-de-cocina/como-cocer-garbanzos-olla-express-receta-facil-para-usarlos-todo-tipo-platos): 20 min; [El Español, otra](https://www.elespanol.com/mujer/estilo-vida/20260303/maria-cocinera-olvida-poner-garbanzos-remojo-colocalos-bol-agua-metelos-minutos-microondas/1003744143534_30.html): 25 min | dentro de la horquilla |
| Alubias · remojo | 8–12 h | [OKdiario, alubias](https://okdiario.com/recetas/cocer-alubias-2074871): 8–12 h | [El Tiempo](https://www.eltiempo.com/cultura/gente/que-tan-recomendado-es-remojar-las-legumbres-antes-de-cocinarlas-esto-dicen-expertos-3470864): 8–12 h | iguales |
| Alubias · olla normal | 90–120 min | Consumer A: 90–120 min | OKdiario, alubias: de hora y media a 3 h («alrededor de dos horas») | horquilla común |
| Alubias · olla rápida | 25–30 min | [Falabella](https://www.falabella.com/falabella-cl/page/blog/tiempos-de-coccion-en-olla-a-presion): 25–30 min | OKdiario, alubias: 20–40 min; Consumer A: 30 min | horquilla común |

- «Desde que coge presión»: OKdiario y Directo al Paladar.
- Aviso de las alubias en el pie: [AESAN](https://aesan.gob.es/actualidad/actualidad-noticias/lectinas_alimentos) (remojar 6–12 h, cambiar el agua, hervir al menos media hora a 100 °C y hasta que se ablanden). En el vídeo, solo «prueba una».

### Donde las fuentes NO se ponen de acuerdo
- Consumer A no da cifras por legumbre: habla de «la mayoría» y de las lentejas con «la mitad de tiempo». El 45–60 es esa cuenta.
- Lentejas: Directo al Paladar baja a 35–40 min para la pardina y la UPO da 30–45; ¡Hola! sube a 50–60. En rápida, otro artículo de Consumer (https://www.consumer.es/alimentacion/el-tiempo-de-coccion-de-las-lentejas.html) dice 35/45 min y Falabella, 10–12. Hay quien recomienda remojarlas (Infobae, El Tiempo): «no hace falta», no «no se puede».
- Garbanzos: Infobae da 2:30–3:30 h en olla normal. En rápida, Consumer A da 30 min, Falabella 30–35 e Infobae España, 45.
- Alubias en rápida: una receta de Directo al Paladar da 20 min, y el mismo OKdiario habla en otro párrafo de una hora. Se queda la horquilla larga compartida.
- Un fabricante de ollas citado por Selectra da minutos mucho más cortos: manda el manual de cada olla. Por eso el pie dice que son orientativos.
- Consejos atribuidos a cocineros conocidos (salieron en la búsqueda): no se usan.

## Escenas
| # | Tiempo | Pantalla | Voz |
|---|---|---|---|
| 1 | 0,0–3,4 | Legumbres: *cada una, su tiempo* | ¿Lentejas, garbanzos o alubias? Cada una, su tiempo. |
| 2 | 3,4–10,8 | Lentejas · No hace falta / 45–60 min / 15–20 min | Lentejas: sin remojo. En olla normal, de 45 a 60 minutos. En la rápida, de 15 a 20 minutos. |
| 3 | 10,8–19,7 | Garbanzos · 8–12 h / 90–120 min / 20–25 min | Garbanzos: de 8 a 12 horas de remojo. En olla normal, de 90 a 120 minutos. En la rápida, de 20 a 25 minutos. |
| 4 | 19,7–28,9 | Alubias · 8–12 h / 90–120 min / 25–30 min | Alubias: otra vez, de 8 a 12 horas de remojo. En olla normal, de 90 a 120 minutos. En la rápida, de 25 a 30 minutos. |
| 5 | 28,9–31,1 | Prueba una *antes de apagar* | Y antes de apagar, prueba siempre una. |
| 6 | 31,1–36,7 | Haz captura · la tabla | Haz captura: aquí tienes la tabla entera. |

- Un color por legumbre (verde, granate, azul), el mismo en su escena y en la tabla.
- **Tabla quieta 5,2 s** (`freezedetect`, desde 31,57 s). Zona segura: x 64–930, y 236–1440. Cifras a 70 px.

## Arranque
- **arranque_zoom: NO.** Cámara quieta. 0–1,5 s: las tres legumbres caen y llenan su cuenco. Corte a **1,5 s**: los mismos cuencos, guisados, humeando y con la cuchara saliendo.
- **Fotograma 0:** las tres legumbres cayendo, cada una en su cuenco a medio llenar, y el título.
- Dif. luminancia 0-1, 1-2, 0-2: 9.4 11.9 11.3.

## El plato
- **A (ganó):** los tres guisos en triángulo, con la cuchara cargada. **B:** un solo cuenco de garbanzos, grande.
- **Por qué:** la idea son tres legumbres distintas y la A las enseña de golpe, con tres colores de cuenco que se separan también a 150 px. La B apetece más de cerca, pero parece una receta de garbanzos.
- **Rehecho antes de animar:** el caldo hacía charcos con borde que parecían escamas; ahora los granos asoman del caldo. También las sombras del perejil, que flotaban.
- Lista de comprobación:
  - volumen y sombras, tres cuartos: sí, luz de arriba a la izquierda en grano, loza y acero.
  - brillos: en cada grano cocido, chorizo, aceite de pimentón y esmalte.
  - textura: lenteja con canto y motas, garbanzo con pico y surco, alubia con su ojo; grano a grano.
  - interior a la vista: cuchara cargada que gotea.
  - vapor: en los guisos, la olla y la válvula.
  - contraste: loza crema, verde y teja sobre berenjena.
  - tamaño: el grupo ocupa ≈ 93 % del ancho.
  - ¿me lo comería?: sí. El mismo trío vuelve en la escena 5, más cerca.

## Bordes y lo más flojo
- `control/bordes.txt`, cada 0,5 s: solo tocan el borde los dos cuencos de atrás de la escena 5, a propósito (plano más cercano).
- La olla rápida y la normal son las mismas en las tres legumbres: cambian el fondo, el guiso y la cifra.
- Las alubias del guiso llevan poco caldo a la vista.
- Al remojarse, los granos crecen poco: se nota apenas.

Para rehacer: `sh montar.sh`, `python3 datos.py`, `node render.cjs 4`, `plantilla/build.py ../idea_legumbres --no-render` y `remezclar_voz.py . -4 200 <salida>`. `receta.py` genera `receta.json`. Útiles y jarra heredados de `n30_tarta_turron_dib`; cuencos, ollas, granos y guisos, nuevos.
