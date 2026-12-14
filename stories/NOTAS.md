# Stories de Instagram · muestras para revisión (14 dic)

Tres muestras sobre el **cordero asado del día 11** (`recetas/dia11_cordero_asado/`). **No se ha publicado nada.**
Coste de voz: **cero** (no se llama a ElevenLabs; el avance usa el audio ya hecho del reel).

| Muestra | Archivo | Render desde cero (reloj) | Peso |
|---|---|---|---|
| a) Nuevo reel | `muestra_a_nuevo_reel.mp4` | **13,7 s** | 2,4 MB |
| b) Ficha de receta | `muestra_b_ficha_1.jpg`, `muestra_b_ficha_2.jpg` | **8,6 s** | 0,19 + 0,18 MB |
| c) Lo más visto | `muestra_c_top_semana.jpg` | **1,2 s** | 0,26 MB |

Tiempos medidos en este contenedor (4 núcleos), con `date` antes y después de cada orden, sin cachés (cada
script extrae sus fotogramas, renderiza y codifica de nuevo). En GitHub Actions (ubuntu-latest, 4 vCPU) se espera
algo parecido: **las tres juntas, unos 25 s de trabajo**, menos de 1 minuto facturable. Lo que más pesa en un
runner limpio no es el render sino preparar el entorno (ffmpeg, Node con Playwright y Chromium, numpy y Pillow),
que no está medido aquí y suele llevar 1–2 minutos si no hay caché. La ficha tarda más que la del top porque
lanza Chromium varias veces para encoger la ilustración hasta que todo quepa en la zona segura.

## Cómo se generan

Desde la raíz del repo:

```
python3 stories/avance.py recetas/dia11_cordero_asado stories/muestra_a_nuevo_reel.mp4   # a
python3 stories/ficha.py  recetas/dia11_cordero_asado stories/muestra_b_ficha            # b -> _1.jpg y _2.jpg
python3 stories/top.py    stories/top_semana_14dic.json stories/muestra_c_top_semana.jpg  # c
python3 stories/control.py                                                               # control de calidad
```

Necesita lo mismo que la plantilla: `ffmpeg`, `node` con `playwright` (Chromium), `python3` con `numpy` y `Pillow`.
Piezas comunes en `comun.py` (paleta del tema leída de `custom.css` de la receta, fotograma del reel, HTML → JPEG)
y `shot.cjs` (captura 1080×1920 con las fuentes de `recetas/plantilla/fonts`: Fraunces, Inter y Caveat, como los reels).

### a) «Nuevo reel» — `avance.py`
- **Contenido:** los primeros 11,9 s del reel tal cual, con su audio original: gancho («Se deshace con una cuchara»,
  el plato con la cuchara y el interior a la vista), el error (horno fuerte) y el truco (140 °C y tapado). Corta justo
  antes de «Así el colágeno…», con la frase del truco terminada. Después, **cartela de 2,6 s** (fundido de 0,3 s):
  «NUEVO REEL · Receta completa *en el perfil*», el plato grande y «Cordero asado que se deshace».
- **Corte:** por defecto, al final de la escena «El truco» (se puede cambiar con `--hasta N`). Los tiempos de escena
  se calculan igual que `plantilla/build.py` (duración de `voz/NN.mp3` + `"timing"`): 0 · 2,318 · 7,479 · 11,909 s.
- **Barra de arriba:** el reel lleva su propia barra de progreso en la franja de arriba; se tapa con un degradado del
  color del fondo (sobre ella Instagram pone la suya).
- **Audio de la cartela:** la misma música del reel, sin voz: se vuelve a sintetizar con `music.py` y la
  configuración de `receta.json` (es determinista), se iguala al nivel de la cola final del reel (−5,3 dB) y se
  funde la salida en 0,7 s. Sin voz nueva.
- **Master:** `recetas/dia19_merluza_salsa_verde/master.py` **sin modificar**: el script lo copia a una carpeta
  temporal con el nombre de vídeo que espera y lo ejecuta (entrada −14,6 LUFS → +0,6 dB → −14,1 LUFS).

### b) «Ficha de receta» — `ficha.py <carpeta_receta> <salida>`
Todo sale de `receta.json` y `publicacion.md`, sin texto a mano, así que vale para cualquier receta de la plantilla:
- título: `name` de `receta.json`; raciones: «INGREDIENTES (3–4 personas)» de `publicacion.md`;
- ingredientes con cantidades: las viñetas «•» de `publicacion.md` (la cantidad inicial va en el color de acento);
- pasos (4–6): las escenas «step» del reel que no son truco (título + chips: «Paletilla de 1,5 kg · sal, ajo,
  romero, 1 vaso de vino blanco»…) y la escena «¿Está lista?» como comprobación; si salieran menos de 4, se usan
  los pasos numerados de `publicacion.md` (primera frase);
- «El truco»: la escena con ese distintivo; ilustración: fotograma del gancho (ficha 1) y del cierre (ficha 2).
- Si todo no cabe en una imagen, hace dos: **1 = título, plato, ingredientes**; **2 = pasos, truco, plato pequeño y
  «Receta completa en el perfil»**. Con el cordero salen dos. La ilustración se encoge sola hasta que nada se sale
  de la zona segura (lo mide Chromium con las fuentes reales).
- Tamaños: **ningún texto baja de 42 px** (distintivos y «El truco»); ingredientes 44 px, pasos 50 px (detalle 46),
  título 88 px.

### c) «Lo más visto de la semana» — `top.py datos.json salida.jpg`
- Datos de esta semana en `top_semana_14dic.json` (del repositorio del publicador, 14 dic). Ordena por
  visualizaciones y pinta los 3 primeros: el 1.º grande, el 2.º y el 3.º en pareja debajo.
- Ilustración de cada plato: fotograma del gancho de su propio reel, recortado al plato (`recorte` y `t` opcionales
  en el JSON para afinarlo). Cifras a la baja, sin decimales: 55.071 → «55 mil», 49.710 → «49 mil», 27.679 → «27 mil».

## Control de calidad (`control.py`)

| Prueba | a) vídeo | b) ficha 1 | b) ficha 2 | c) top |
|---|---|---|---|---|
| Formato | 1080×1920, H.264 30 fps + AAC | JPEG 1080×1920 | JPEG 1080×1920 | JPEG 1080×1920 |
| Duración | **14,51 s** (11,9 + 2,6) | — | — | — |
| Sonoridad | **−14,1 LUFS**, pico real **−1,9 dBTP** | — | — | — |
| Peso (límite 100 MB / 8 MB) | 2,4 MB | 0,19 MB | 0,18 MB | 0,26 MB |
| Franjas de 250 px (arriba / abajo)* | 0,13 % / 0,15 % | 0 % / 0 % | 0 % / 0 % | 0 % / 0 % |
| Desborde medido en Chromium | 0 px (cartela) | 0 px | 0 px | 0 px |

\* % de píxeles de la franja que se apartan del fondo; en el vídeo, el peor de los fotogramas tomados cada 0,5 s
(lo poco que sale son las brasas decorativas del fondo y el borde inferior del distintivo «Día 11» del gancho,
que el reel pone a 236 px y no hace falta leer).

- **Legible a 300 px:** `control_300.jpg` (las líneas rojas marcan las franjas). A ese ancho el texto mínimo de
  42 px queda en ~12 px y se lee: ingredientes, pasos, títulos y cifras.
- **Miniatura a 150 px:** `control_150.jpg`. Se reconoce el plato en todas: la paletilla dorada con la cuchara y la
  carne deshecha a la vista (a, b, c-1.º), la cazuela de carrilleras y el plato de pulpo con pimentón (c). En b-2 el
  plato es pequeño a propósito: esa imagen es para guardar los pasos.

## Pendiente / a decidir en la revisión
- La cartela dice «Receta completa en el perfil»; en el avance se oye el reel hasta el truco, sin el cierre
  («las cantidades, en la descripción»), que en una story no tendría sentido.
- La ficha 2 repite el plato (del cierre) en pequeño; si se prefiere, se puede quitar y subir el tamaño de los pasos.
- Nada de esto sube a Instagram: solo genera archivos.
