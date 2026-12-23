# Encargo 26-feed-albondigas

variación: clásico · petición: ninguna (clásico)

Produce un reel del FEED de la cuenta de recetas «La receta buena» (cocina española de siempre, público de España, el 64 % mayor de 55 años): **Albóndigas en salsa**, formato LARGO. Sale el 2026-12-26 a las 13:30, si el dueño lo aprueba (lo revisa el CEO a las 05:50 y después el dueño, uno a uno). Carpeta de salida NUEVA: `recetas/n26_albondigas_salsa/`.

FORMATO
- LARGO: 75–95 s si la receta lo permite (máximo 120), sin relleno.
- Lee entero `recetas/PROCESO.md` (también «2 · Guion»).
- Modelos, por este orden (lee sus «Notas de producción» y su receta.json):
  1. `recetas/dia20_solomillo_wellington/` (el mejor largo: 24.686; su audio está bien; su arranque NO: 7,5 s de plano quieto, cámbialo).
  2. `recetas/extra20_pure_robuchon/` (para el arranque y el ritmo).
  NO copies la música ni el master.py de los largos con bossa.
- Arranque: el plato terminado y EN MOVIMIENTO desde el fotograma 0 (vapor, salsa que cae, cuchara que entra…), voz desde 0,0 s, primer corte o cambio claro antes de 3 s; fotogramas 0, 1 y 2 s claramente distintos. ESTO VALE TAMBIÉN PARA LOS LARGOS: nada de 6–12 s de plano quieto (los largos con plano quieto largo rinden mucho peor).
- Norma de diseño de alimentos del dueño (si no se cumple, el CEO lo rechaza): el plato con volumen, en tres cuartos, con textura y brillo y el interior a la vista; prueba de miniatura: el fotograma 0 sin texto, a 150 px de ancho, deja claro qué plato es y da hambre; el plato ocupa buena parte del encuadre.
- Cifras en Inter 800, legibles a 300 px. Ninguna animación encima de un texto. Bordes limpios comprobados cada 0,5 s.
- Distintivo «Recetas de Navidad» sin número. SIN «Día N», sin «mañana», sin la línea «de 24 recetas». Cierre sin fechas.

LARGOS CON MÁS GANCHO (orden del dueño, 22 dic: «optimicemoslo con mayor gancho»; obligatorio):
- Fotograma 0: el plato terminado EN MOVIMIENTO y con el INTERIOR a la vista (la albóndiga que se parte con la cuchara y deja ver la carne jugosa en la salsa).
- Primer corte antes de 1,5 s; nada de plano quieto.
- Frase de gancho con promesa y una incógnita (p. ej. «…y el paso que casi todo el mundo se salta»), dicha en los 3 primeros segundos.
- El error típico, entre el segundo 3 y el 8.
- Un segundo gancho hacia la mitad («y ahora, lo que lo cambia todo») antes del paso clave.
- Cierre que vuelve al plato del principio.
- Duración: la que pida la receta, sin relleno: mejor 75–95 s que 120. Palabras en proporción (≈ 2,3 por segundo).

TIPO: CLÁSICO (control, por orden del dueño: «quiero algun video "clasico"»): SIN variación de formato y SIN petición de seguir, compartir, guardar o comentar; el cierre de siempre. (La estructura de gancho de los largos, si es largo, se mantiene.) Apunta en notas.md «variación: ninguna (clásico) · petición: ninguna».

AUDIO (obligatorio, desde el 22 dic el dueño borró un reel porque la música tapaba la voz)
- NO uses la música de bossa con contrabajo y bombo de los largos (music.py de extra16/extra18/extra22/dia21/dia23): demasiado grave. Usa la música de `recetas/plantilla/music.py` o la de los modelos cortos, con volumen ≤ 0,25.
- Máster con el `master.py` de `recetas/dia19_merluza_salsa_verde/` (≈ −14 LUFS, pico ≤ −1 dBTP).
- Control nuevo: `python3 recetas/herramientas/medir_voz.py <vídeo>` tiene que dar «cumple»: margen voz/huecos ≥ 14 dB y graves ≤ −8 dB. Si no, remezcla con `recetas/herramientas/remezclar.py <carpeta> <dB> 200 <salida>` (baja la música y quita graves, sin voz nueva) hasta que cumpla. Pon la salida en notas.md.

RECETA
- Albóndigas de carne picada (ternera y cerdo) con pan mojado en leche, ajo y perejil, enharinadas, doradas y terminadas en una salsa de cebolla, zanahoria y vino blanco (o salsa de almendras: elige la más documentada y dilo). El porqué: el pan mojado y no apretar la carne para que queden tiernas.
- Busca y ABRE al menos dos recetas fiables publicadas (Directo al Paladar, Hogarmanía, Consumer, RTVE, ¡Hola!, Recetas de Rechupete…), con `curl -sSL -A "Mozilla/5.0" URL` si hace falta; copia de ahí los datos. Si un dato no está en dos fuentes, prudencia o fuera.
- Título con promesa de cómo queda el plato (propuesta: «Albóndigas en salsa tiernas, como las de casa»; mejóralo si encuentras uno mejor).
- SIN nombres de chefs ni de restaurantes, sin estrellas Michelin (salvo que encuentres una receta publicada y atribuida a un chef de este mismo plato: en ese caso NO la uses, apúntala en notas.md para que el CEO decida).
- Sin repetir nada ya publicado en la cuenta: mira las carpetas `recetas/` (dia*, extra*, libre_*) y no uses sus dibujos de plato tal cual para el plato protagonista.

ENTREGA en `recetas/n26_albondigas_salsa/`
- `n26_albondigas_salsa.mp4` (1080×1920, 30 fps), `receta.json`, `custom.css`, `custom.js`, `miniatura.png` (fotograma 0 sin texto).
- `publicacion.md`: «# Albóndigas en salsa» y, bajo «## Texto para la publicación», el pie: gancho, ingredientes y pasos resumidos con cantidades, y 5 hashtags al final (máximo 5). Menos de 2.000 caracteres. Sin fechas.
- `comentario.txt`: un primer comentario con pregunta para la gente (≤ 200 caracteres, p. ej. «¿Con … o con …? 👇»).
- `titulo_youtube.txt`: ≤ 100 caracteres, el plato y lo que resuelve, pensado para la búsqueda.
- `notas.md`: fuentes con URL y qué comprobaste; qué no pudiste confirmar; voz y caracteres de ElevenLabs; escenas; palabras; duración, LUFS, pico y la salida de medir_voz.py; minutos y coste aproximado.
- `control/`: fotogramas 0, 1, 2 y uno cada 5 s, bordes, y la tira de 0–5 s.

LÍMITES
- Solo ElevenLabs (cabecera `xi-api-key: proxy-injected`), la misma voz que los modelos cortos recientes. Pasa ANTES `--voz-seca` y apunta el coste. Gasta lo justo: nunca más de 1900 caracteres.
- Nada de Higgsfield, Canva ni servicios de pago. No publiques en Instagram. Nada de «Canela». Ningún pull request. No cambies el modelo.
- Toca SOLO tu carpeta. Commit y push a `claude/reel-receta-sopa-navidad-dq8rz4`; si te rechazan el push, `git pull --rebase`.
- HORARIO: trabajas solo hasta las 06:45 de Madrid (mira `TZ=Europe/Madrid date` antes de cada render o voz). Si no llegas, sube lo que tengas, apunta lo que falta en notas.md y para.

Al terminar (o al cortar), UN send_message a session_01ENXovKQYouKmFc5yhM7kd4 con: título, duración y palabras; LUFS, pico y medir_voz; caracteres de ElevenLabs; fuentes; qué no pudiste contrastar; qué se ve en el fotograma 0; el commit.
