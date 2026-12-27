# Normas comunes de los reels (desde el 24 dic)

Cuenta de recetas «La receta buena»: cocina española de siempre, público adulto de España. Lee también entero `recetas/PROCESO.md`. Lo que diga tu encargo manda sobre esto.

## 1 · EL PLATO ES LO PRIMERO (dueño, 23 dic: «Creo que una parte importantisima del gancho y en general es que el plato se vea super bien y apetitoso»)
Es el primer criterio de calidad y donde más tiempo hay que poner. ANTES de animar nada:
1. Dibuja DOS propuestas distintas del plato terminado (composición, ángulo o corte distintos), renderízalas a tamaño completo y a 150 px, y elige la mejor. Guarda las dos en `control/plato_a.png` y `control/plato_b.png` y di en notas.md por qué ganó.
2. Lista de comprobación, una por una en notas.md:
   - volumen y sombras; vista en tres cuartos, nunca plano desde arriba;
   - brillos donde toca (salsa, grasa, glaseado);
   - textura que se lea (miga, costra, fibras, granos);
   - interior a la vista (corte, mordisco o cucharada);
   - vapor o goteo si es caliente; frescor si es frío;
   - contraste de color con la guarnición; plato y fondo que lo destaquen;
   - ocupa ≈ 80–85 % del ancho; se reconoce y apetece a tamaño completo Y a 150 px.
3. Míralo con otros ojos: «¿me lo comería?». Compáralo con los arranques de `recetas/extra20_pure_robuchon/`, `recetas/n25_croquetas_berasategui/` y `recetas/libre_gambones_horno/`. Si no llega a ese nivel, REHAZ el plato antes de seguir. Fallos que ya hemos tenido: carne que parece bizcocho o pastel de chocolate, jamón que parece panceta, platos planos.
4. El mismo plato, con esa calidad, en el arranque y en el cierre.
No reutilices tal cual el dibujo del plato protagonista de otra carpeta.

## 2 · ARRANQUE
- Movimiento y voz desde el fotograma 0; primer corte o cambio claro antes de 1,5–2 s; los fotogramas de 0, 1 y 2 s, claramente distintos.
- `arranque_zoom` (lo dice tu encargo). SÍ: acercamiento al plato en los primeros 2 s. NO: sin acercamiento de cámara, pero nunca plano quieto: el movimiento lo ponen la cuchara, el corte, el vapor o el chorro, y el cambio de plano es un corte a otra escena u otro ángulo. Apúntalo en notas.md.

- ESTILO (27 dic): el DIBUJO DE SIEMPRE, como los reels del 25 al 29 dic (croquetas, albóndigas, buñuelos). NADA en 3D (ni Blender ni trazador propio), salvo que tu encargo lo pida con todas las letras.
- MOVIMIENTOS (dueño, 27 dic: lo que le falló en un reel fueron «los movimientos»): cada movimiento tiene su causa A LA VISTA: una mano, una cuchara, una pinza, un chorro que sale de su vaso o su botella. Nada entra ni sale flotando ni llueve del cielo (ni ajos, ni tapas, ni paños, ni pan clavado en el borde). Nada se abre solo: el interior lo enseña un cuchillo que corta o un tenedor que levanta. Antes de entregar, saca una hoja a 2 fotogramas por segundo del vídeo entero, búscalo y corrígelo; en notas.md escribe qué mueve cada cosa, escena a escena.
- CALIDAD DEL DIBUJO (dueño: «en formato dibujo pero que fueramos mejorando la calidad»): más volumen con sombreado, brillos, textura, interior a la vista, vapor y mejor luz. La carne cruda, ni pálida ni de plástico.
- La escena «ASÍ NO» (con su aspa) va SOLO si tu encargo pide la variación 3 («así no, así sí»). Los últimos reels en 3D la llevan casi todos: no la copies del modelo.
- CLÁSICO significa: título con el nombre del plato, los pasos y el cierre. Sin escena «así no», sin pregunta de gancho, sin lista final y sin petición.

## 3 · CIFRAS (dueño, 23 dic: «No me gustan estas incongruencias»)
- En cada escena, las cifras del rótulo, las píldoras, los dibujos (básculas, vasos, relojes), los subtítulos y la voz son LAS MISMAS y en la misma unidad; y también en el pie. No mezcles proporciones con cantidades («3 a 1» y «6 cucharadas») ni «30 min» con «media hora».
- `python3 recetas/herramientas/control_cifras.py recetas/<tu carpeta>` tiene que dar «cumple». Si una FALLA es una suma correcta (300 + 300 = 600 g), explícalo en notas.md. Mira a ojo los números de los dibujos.

## 4 · AUDIO
- Música: `recetas/plantilla/music.py` o la de los cortos recientes, volumen ≤ 0,25. Nada de contrabajo y bombo.
- Máster con `recetas/dia19_merluza_salsa_verde/master.py` (≈ −14 LUFS, pico ≤ −1 dBTP).
- `python3 recetas/herramientas/medir_voz.py <vídeo>` tiene que dar «cumple» (margen ≥ 14 dB, graves ≤ −8 dB). Si no, remezcla con `recetas/n25_croquetas_berasategui/remezclar_voz.py` (cópialo en tu carpeta).
- Voz: Laura López por ElevenLabs (cabecera `xi-api-key: proxy-injected`), la de los cortos recientes. Pasa ANTES `--voz-seca`.

## 5 · RECETA Y TEXTOS
- Abre al menos DOS fuentes fiables publicadas (Directo al Paladar, Consumer, Hogarmanía, RTVE, ¡Hola!, Recetas de Rechupete…), con `curl -sSL -A "Mozilla/5.0" URL` si hace falta. Dato que no esté en dos fuentes: prudencia o fuera. Un «error» que las fuentes no sostengan, fuera.
- Sin nombres de chefs ni restaurantes ni estrellas Michelin. Si encuentras la receta atribuida a un chef, apúntala en notas.md y no la uses.
- Sin fechas, sin «Día N», sin promesas de salud. Distintivo «Recetas de Navidad» sin número solo en el feed.
- Cifras en Inter 800, legibles a 300 px. Ninguna animación encima de un texto. Bordes limpios, comprobados cada 0,5 s.

## 6 · ENTREGA (en tu carpeta)
- `<carpeta>.mp4` (1080×1920, 30 fps), `receta.json`, `custom.css`, `custom.js`, `miniatura.png` (fotograma 0 sin texto).
- `arranque.png` (fotograma 0 del vídeo a tamaño completo) y `arranque_150.png` (a 150 px de ancho).
- `publicacion.md`: «# Título» y, bajo «## Texto para la publicación», el pie (menos de 2.000 caracteres, máximo 5 hashtags, sin fechas).
- `comentario.txt`: una pregunta para la gente (≤ 200 caracteres) que no afirme nada sin fuente ni contradiga el dibujo.
- `titulo_youtube.txt`: ≤ 100 caracteres, el plato y lo que resuelve.
- `notas.md`: fuentes con URL, lo que no pudiste confirmar, lista de comprobación del plato, caracteres de ElevenLabs, escenas, palabras, duración, LUFS, pico, salida de medir_voz y de control_cifras.
- `control/`: las dos propuestas del plato, fotogramas 0, 1, 2 y uno cada 5 s, bordes y tira de 0–5 s.

## 7 · LÍMITES
- Nada de pago salvo ElevenLabs. No publiques. Nada de «Canela». Ningún pull request. No cambies el modelo.
- Este repositorio es PÚBLICO: ni datos ni métricas privadas de la cuenta.
- Toca SOLO tu carpeta. Commit y push a `claude/reel-receta-sopa-navidad-dq8rz4`; si te rechazan el push, `git pull --rebase`.
- Trabajas hasta las 06:45 de Madrid (`TZ=Europe/Madrid date`). Si no llegas, sube lo que tengas y apunta lo que falta.
- Al terminar, UN send_message a session_01ENXovKQYouKmFc5yhM7kd4: título, duración y palabras; LUFS, pico, medir_voz y control_cifras; caracteres; fuentes y lo no contrastado; qué plato ganó y por qué; qué se ve en el fotograma 0; el commit.

## 8 · FALLOS DEVUELTOS HACE POCO (repásalos antes de entregar)
- El subtítulo tapa el plato o lo pisa al servir; un rótulo se sale de su etiqueta o de la pantalla.
- El distintivo y el título del gancho, más altos o más bajos que en los modelos (distintivo en y ≈ 236).
- Caras del plato lisas como cartón, guarnición que flota o se sale, perspectiva que se rompe al cambiar de plano.
- Salsa que parece chocolate, corte que parece una diana, comida pasada o quemada en el «así no» que da asco.
- Una petición (guardar, seguir…) en el pie o en la pantalla que el encargo no pide.
