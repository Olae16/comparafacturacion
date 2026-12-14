# PROCESO · Cómo se hace cada reel de la serie "24 recetas de Navidad"

Guía para producir el reel del día. **Cada receta es una pieza única y optimizada**: gancho, guion, voz,
estilo visual, animaciones, música y efectos se diseñan para ESA receta. Lo único compartido es la
"fábrica" técnica (`plantilla/`): voz con marcas de tiempo, subtítulos, render, mezcla y volumen.

## Reglas inamovibles
- **Coste:** no usar Higgsfield, Canva ni ningún servicio de pago. Solo ElevenLabs (plan del usuario),
  máx. ~2.500 caracteres nuevos por receta (un reel de 35–50 s ≈ 600–900). Todo lo demás se hace en local.
- **Verdad culinaria:** cada cantidad, tiempo y "porqué" tiene que ser correcto. Si un consejo es
  tradición y no ciencia, se dice así. Mejor quitar una frase que decir algo dudoso.
- **El gancho se cumple:** todo lo que promete el gancho se explica en el vídeo.
- **Útil de verdad:** cada frase aporta una cantidad, un tiempo, un porqué o un error a evitar.
- **Chefs y restaurantes famosos:** solo se nombran si la receta o técnica es suya y está publicada
  (busca y verifica fuentes antes de escribir). Fórmula: "la técnica de los Hermanos Torres…",
  "la tarta que hizo famosa La Viña…". Nunca presentarla como receta oficial si no lo es, nunca
  inventar atribuciones, y citar las fuentes en `publicacion.md`. Si no se puede verificar, se hace
  "estilo restaurante" sin nombres.
- **Viralidad:** el gancho debe aprovechar lo que hace viral a la receta (nombre famoso, tendencia,
  técnica sorprendente, ahorro, "como en el restaurante"), siempre cumpliendo lo que promete.

## 1 · Investigación (antes de escribir nada)
- Receta del día según `CALENDARIO.md` (puedes mejorar el gancho propuesto).
- Ingredientes con cantidades exactas y para cuántos; tiempos; temperaturas.
- Para cada paso: **por qué** se hace (y si es ciencia o tradición).
- Errores típicos y cómo detectarlos (señal visual: color, forma, textura, sonido).
- Avisos útiles (seguridad alimentaria, congelados, conservación, sustituciones).

## 2 · Guion (formato desde el día 11)
**Por qué cambió:** los días 1–5 (87–125 s, con un rótulo de título casi quieto durante los primeros
~2,5 s) tuvieron entre 3 y 125 visualizaciones en 24 h y se vieron de media entre 1 y 8 s: la gente se iba
antes de que empezara la receta. El usuario aprobó este formato el 6 de diciembre para los días 11 en
adelante. **Los días 1–10 ya hechos no se tocan.**

- **Duración: 35–50 s** (60 como máximo absoluto). Son unas 100–140 palabras de voz. El detalle
  (cantidades completas, avisos, sustituciones, conservación) va en la descripción, no en el vídeo.
- **Primer segundo:** el plato terminado, grande y **en movimiento** (vapor, corte, brillo, salsa que cae,
  cuchara que entra…), el gancho en texto corto (6 palabras como mucho) y la voz diciendo el gancho desde
  el segundo 0,0–0,3. Nada de rótulo quieto, ni silencio inicial, ni el distintivo «Día N» como
  protagonista (puede ir pequeño en una esquina).
- **Antes del segundo 3:** primer corte, al truco o al error que arruina el plato. A partir de ahí, un
  cambio visual cada 2–4 s como mucho.
- **Estructura:** gancho con el resultado (0–3 s) → el truco o el error (3–12 s) → los 3–4 pasos
  imprescindibles, cada uno con su cifra clave (12–38 s) → resultado otra vez y cierre (últimos 5–8 s).
- **Gancho concreto** ("ni harinosos ni duros", "que no se pone blanco"), nunca genérico, y se cumple.
- **Tiempos en orden lógico:** primero la duración total, luego los hitos.
- **Pantalla resume, voz explica.** No repetir el mismo texto en título + subtítulo + voz.
- Frases cortas y naturales para la voz; números escritos en letra en `vo` ("cuarenta grados").

## 3 · CTAs
En 35–50 s solo cabe **uno hablado**; el resto va en texto en pantalla y en la descripción.
- **Guardar + descripción** (hablado, en todos): "Guarda el vídeo: las cantidades, en la descripción".
- **Cierre** (texto en pantalla, 2–3 s): compartir adaptado a la receta ("mándaselo a quien…"), o
  **seguir** / **comentar** según el calendario. La pregunta de comentario, concreta y fácil de responder.

## 4 · Diseño a medida
Cada receta tiene en su carpeta:
- `receta.json` — escenas, textos, voz, música, efectos.
- `custom.css` — su propio estilo (`theme` con nombre propio, p. ej. `"M"` marinero): fondo, tipos,
  colores, chips, subtítulos, barra de progreso. Ver `dia03_langostinos/custom.css` como ejemplo.
- `custom.js` — sus ilustraciones animadas (`ILL.nombre = (box, o) => (lt, D, t) => {...}`), fondo
  animado (`window.ON_RENDER = t => {...}`) y, si hace falta, tipos de escena (`SCENES.nombre`).
  Tiene acceso a los helpers de `engine.html` (`mk`, `div`, `pop`, `p`, `lerp`, `eBack`, `eInOut`,
  `hexMix`, `rnd`, `ILL.pot`, `POT`, `potSurf`…). Ejemplo completo: `dia03_langostinos/custom.js`.
- Ilustraciones genéricas disponibles: `bowl`, `pot`, `pan`, `ball`, `emoji`, `choco`, `bar`.
  Úsalas solo si encajan; si no, dibuja las propias.
- Escoge paleta y tipografías según el plato (fuentes locales: Fraunces, DM Serif Display, Anton,
  Caveat, Inter, Noto Color Emoji). Evita glifos raros en títulos (⅓ falla en Anton).

## 5 · Voz (ElevenLabs, `eleven_multilingual_v2`)
Elige la voz por el carácter de la receta y ajusta `voice.settings` (`stability`, `style`, `speed`):
| Voz | id | Carácter |
|---|---|---|
| Lydia | `SDVJaMLoJa7wc3s2sn7d` | cálida, enérgica, didáctica |
| Laura López | `yiWEefwu5z3DQCM79clN` | joven, viva, redes |
| Javi Rojas | `aYbngTsp5kp0sibI3Z0T` | masculina elegante |
| Gonzalo Varela | `XJPGNjKfwXiN0kGtutbV` | masculina natural, narrativa |
| Sara Martín | `KHCvMklQZZo0O30ERnVn` | muy suave y lenta (poco apta para reels) |
Otras voces castellanas: buscar en la biblioteca pública (`/v1/shared-voices?language=es&accent=peninsular`).
La API key la inyecta el proxy del entorno: en curl usar la cabecera `xi-api-key: proxy-injected`.

**Caché de voz (`voz/NN.mp3` + `NN.json`):**
- Una toma se reutiliza si coinciden su texto, su voz, el modelo y los ajustes (clave `tkey`), **aunque cambien
  las frases vecinas**. Cambiar la frase 2 regenera solo la 2.
- El contexto (`previous_text` / `next_text`) se sigue mandando, pero solo al generar una toma nueva, para la
  entonación.
- Antes, la clave incluía las vecinas y una corrección de 54 caracteres llegó a costar 194.
- Las tomas antiguas (solo `key`) se reutilizan como siempre y reciben `tkey` la primera vez que se reutilizan.
- `python3 plantilla/migrar_voz.py ../diaNN_x [--aplicar]` añade `tkey` de antemano, sin llamar a la API ni tocar
  los mp3.
- Antes de gastar: `python3 build.py ../diaNN_x --voz-seca` dice qué tomas se generarían y cuántos caracteres
  costarían, sin llamar a ElevenLabs ni renderizar.
- Prueba con simulacro: `python3 plantilla/test_voz_cache.py`.

## 6 · Música y efectos (sintetizados, sin derechos)
- `receta.json → "music"`: `transpose` (semitonos), `bpm`, `timbre` (`musicbox`, `marimba`, `pluck`,
  `epiano`), `bells` (0–1 cascabeles), `pad`, `volume`. Para algo totalmente distinto: `music.py`
  propio en la carpeta de la receta (mismos argumentos que `plantilla/music.py`).
- Efectos por escena: `"sfx": [{"type", "at" (fracción de escena) | "t" (s), "dur" | "durFrac", "gain"}]`.
  Tipos: `boil`, `splash`, `ice`, `ding`, `sizzle`, `crunch`, `pour`, `whoosh`, `pop`, `knife`, `clink`.

## 7 · Producción
```bash
cd recetas/plantilla
python3 build.py ../diaNN_nombre --preview   # voz + fotogramas de prueba (build/prev_t*.jpg)
python3 build.py ../diaNN_nombre             # vídeo final -> diaNN_nombre/diaNN_nombre.mp4 (~15 min)
```
`package.json` del repo es ESM: el renderer es `render.cjs`.

## 8 · Control de calidad (obligatorio antes de entregar)
- [ ] Contenido revisado escena a escena: ¿es cierto? ¿se entiende sin contexto? ¿el gancho se cumple?
- [ ] **Fotograma 0 completo:** el plato terminado y el gancho se ven enteros en el primer fotograma, que
      además es la portada (`node render.cjs build/data.json build/h0.mp4 30 --preview 0`). Nada de entradas
      desde cero en el gancho.
- [ ] **Movimiento desde el principio:** el fotograma del segundo 1 no puede ser casi igual que el 0, y antes
      del segundo 3 ya ha habido un corte. La voz empieza antes del segundo 0,3.
- [ ] Hoja de contacto de los fotogramas de prueba: nada se corta ni se solapa (badge/título/chips),
      títulos sin palabras huérfanas, texto legible, nada en la franja inferior (>1600 px).
- [ ] Ilustraciones correctas en cada escena (cantidades, objetos, que no aparezca nada que no toca).
- [ ] Vídeo final: 1080×1920, 30 fps, −14 LUFS aprox., **entre 35 y 50 s** (nunca más de 60).
- [ ] `publicacion.md` no contradice al vídeo y lleva lo que el vídeo ya no cuenta (cantidades completas, avisos,
      sustituciones) + CTAs + **5 hashtags como máximo** (Instagram bajó el límite de 30 a 5 en diciembre de 2025
      y el publicador rechaza más): 3 del plato y 2 generales. Menos de 2.200 caracteres en total.

## 9 · Entrega
- Commit en la rama de trabajo y `git push`.
- Enviar al usuario el `.mp4` y `publicacion.md` (notificación) con un resumen: gancho, voz, estilo,
  caracteres de ElevenLabs gastados.

## Aprendizajes
- Día 1: un gancho que promete de más (atribuir la transparencia a la cebolla) resta credibilidad.
- Día 1: la voz Sara Martín alarga los vídeos >2 min. Con Lydia + `speed` 1.08 ≈ 100 s.
- Día 2: en estilos con badge alto, dejar margen entre badge y título.
- Día 3: comprobar valores 0 en opciones (`o.shrimps ?? 4`, no `||`).
- Día 3: las ilustraciones del gancho deben usar `o.instant` y verse completas en t=0.
- Días 1–5 (datos de Instagram del 6 dic.): 3–125 visualizaciones en 24 h y 1–8 s vistos de media en reels de
  87–125 s. El arranque con rótulo quieto y la duración eran el problema: ver el formato nuevo en «2 · Guion».
- Hashtags: 5 como máximo desde diciembre de 2025.
