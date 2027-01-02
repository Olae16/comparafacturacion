# Guiones de enero (del 7 al 13): receta, guion, pie y título. SIN dibujo y SIN voz

Solo se escribe. Nada de render, de dibujo ni de ElevenLabs: el dibujo y la forma de empezar se deciden después, y el que produzca usará tu guion tal cual. Lee antes `encargos/COMUN.md` (apartados 3 y 5) y `encargos/DUDA-COMUN.md`, y mira un solo ejemplo cerrado: `recetas/duda_tortilla/` (`receta.json`, `pie.txt`, `notas.md`).

Cada día salen dos reels:
- **13:30, receta de tirón.** Va sola, sin rótulo de serie.
- **20:30, serie «21 cenas ligeras»**, con el distintivo «Día N de 21». Solo lleva ese rótulo; ni fechas, ni «mañana», ni «Recetas de Navidad».

## Qué se entrega por plato, en `recetas/<carpeta>/`
1. `guion.md`:
   - **Título grande** (la promesa o la duda, hasta 40 caracteres) y **píldora** con el nombre del plato. Dos alternativas de título por si hace falta cambiarlo.
   - **Arranque en dos formas**, para elegir una después: (a) «duda»: los dos resultados juntos, el bueno y el malo, y la pregunta; (b) «plato»: el plato terminado y en movimiento. Cada una con su primera frase de voz (máximo 3 s) y lo que se ve a los 0, 1 y 2 s. El resto del guion sirve igual con las dos.
   - **Escenas** en tabla: número, segundos, voz exacta, lo que se ve, cifra en pantalla. Entre 35 y 50 s; 90 a 125 palabras; máximo 800 caracteres de voz en total. Frases cortas, de tú, palabras de casa. Una sola idea por escena.
   - Cierre con el plato abierto o cortado. Sin petición de comentar, guardar ni seguir, en ningún sitio.
2. `publicacion.md`: el pie. Primera línea con gancho; ingredientes con cantidades y para cuántos; pasos con fuego, tiempo y señal; conservación; alérgenos; hasta 5 etiquetas. Máximo 2.000 caracteres.
3. `notas.md`: fuentes abiertas (enlace y qué dato sale de cada una), lo que discuten, lo que has descartado y por qué, y **si el título se sostiene**.

## Verdad
- Cada cifra y cada causa, con DOS fuentes publicadas e independientes, abiertas de verdad. Lo que no esté en dos, fuera o con prudencia.
- Los minutos del título o del texto son de principio a fin, contando cortar y precalentar. Si no llega, cámbialo y dilo.
- «Crujiente», «sin freír», «no se nota», «sin nata»: solo si dos fuentes lo sostienen. Si no, propón otro título.
- Nada de «saludable», «fit», «light», «proteína», adelgazar ni efectos en el cuerpo. Se puede decir lo que es: sin harina, sin nata, al horno, en N minutos.
- No digas que la hemos probado ni cocinado. Sin chefs, restaurantes ni cuentas de redes. No busques vídeos de nadie: todo sale de recetas publicadas.
- Seguridad, en la voz o en pantalla y en el pie: ave y carne picada hechas del todo (74 °C en el centro, sin rosa); huevo crudo, con huevo pasteurizado o su advertencia; pescado, congelación previa por el anisakis.
- Las mismas cifras en el guion, en la pantalla y en el pie, en la misma unidad. Si el pie lleva una cifra que el vídeo redondea, iguálalas.

## Repaso antes de entregar
Lee cada guion en voz alta, palabra por palabra: ¿lo entiende alguien que no cocina? ¿Se podría hacer solo con el pie? Cuenta palabras y caracteres con un comando, no a ojo.

Un commit por plato, solo tu carpeta. Push a la rama sin forzar (`git pull --rebase` si te lo rechazan). Nada de pull request.
