# Prueba «dibujo»: dos versiones del mismo reel (A y B)

Lee ANTES, enteros, este fichero, tu encargo (d1 o d2) y `encargos/COMUN.md`. Manda tu encargo; luego este; luego COMUN.

Queremos saber si el ESTILO DEL DIBUJO cambia algo. Por eso haces DOS vídeos que son iguales en todo menos en eso. **Si se cuela otra diferencia, la prueba no vale.**

## Lo que cambia
- **A · dibujo de antes** (`recetas/d?_…_a/`): como `recetas/extra20_pure_robuchon/`, `recetas/dia18_patatas_hasselback/` y `recetas/dia11_cordero_asado/`. Formas grandes, limpias y sencillas; pocos colores; degradados suaves; uno o dos brillos; algún detalle suelto (romero, pimienta). Sin textura por todas partes, sin grano, sin luz compleja. Mira su `custom.js` y dibuja con esa misma técnica. Es un estilo, NO un dibujo peor hecho: tiene que apetecer tanto como los tres modelos.
- **B · dibujo de ahora** (`recetas/d?_…_b/`): como `recetas/n25_croquetas_berasategui/`, `recetas/n28_redondo_relleno/` y `recetas/n02_lentejas_dib/`. Volumen, textura dibujada, dos o tres tonos por material, brillos con forma, luz con dirección, detalle.

Puestas lado a lado a 150 px, cualquiera tiene que notar que son dos estilos distintos.

## Lo que es IDÉNTICO
- Guion, voz (UNA sola toma: genera la voz una vez y copia `voz/`), música, efectos, volumen.
- Título, distintivos, píldoras, subtítulos, letra, tamaños, posiciones y colores del texto.
- Número de escenas, orden, duración y cortes al fotograma; el total, igual al fotograma.
- Color y luz del fondo, y sus partículas.
- En cada escena: qué se ve, el encuadre, el tamaño del plato en pantalla (±3 %), su sitio, y qué se mueve, cuándo y a qué ritmo. Mismo recipiente y misma guarnición.
- Pie, comentario y título.

`receta.json`: el `diff` entre las dos carpetas solo puede enseñar el `slug`. `custom.css`: idénticos. Pega los dos `diff` en notas.md.

## Reglas de las dos
- Reel de PRUEBA: SIN «Recetas de Navidad», SIN ninguna petición en voz, pantalla ni pie, SIN escena «ASÍ NO» ni aspas.
- SIN acercamiento de cámara (`arranque_zoom`: NO) y SIN recuadro ni lupa de ampliación. El movimiento lo pone la acción sobre el plato.
- En el fotograma 0 el plato ya está terminado y la acción ya ha empezado; antes de 1 s se tiene que ver el resultado de esa acción.
- Título grande = la promesa. Nombre del plato en la píldora de debajo.
- CORTO: 40–45 s, 95–120 palabras, máximo 950 caracteres de ElevenLabs EN TOTAL (una toma para las dos).
- Todo en dibujo (SVG o canvas). Nada en 3D.

## Orden de trabajo
1. Fuentes, guion y voz. 2. Guion gráfico: una línea por escena con encuadre, tamaño, qué se mueve y cuándo; vale para las dos. 3. El plato en A y en B (una propuesta de cada, no dos: si no convence, rehazla). 4. Animar las dos. 5. Comparar.

## Comprobación añadida
- `control/lado_a_lado.png` (en la carpeta B): A arriba y B abajo a 0, 0.5, 1, 2 s y cada 5 s.
- `ffprobe`: misma duración y mismos fotogramas. Audio: los dos MP4 con la MISMA pista (haz el máster una vez y cópiala en los dos con `-c:a copy`); pega el md5 de la pista de cada uno.
- medir_voz y control_cifras, en las dos.

## Entrega
Cada carpeta: el mp4 con su nombre, `receta.json`, `custom.css`, `custom.js`, `voz/`, `arranque.png`, `arranque_150.png`, `pie.txt` (solo el pie; idéntico), `notas.md`. No hace falta miniatura, ni titulo_youtube, ni comentario.
Un solo mensaje al terminar, con los dos commits, los diff, las duraciones y tu respuesta sincera: ¿se ha colado alguna otra diferencia?
