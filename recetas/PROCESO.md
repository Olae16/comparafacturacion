# PROCESO · Cómo se hace cada reel de la serie "24 recetas de Navidad"

Guía para producir el reel del día. **Cada receta es una pieza única y optimizada**: gancho, guion, voz,
estilo visual, animaciones, música y efectos se diseñan para ESA receta. Lo único compartido es la
"fábrica" técnica (`plantilla/`): voz con marcas de tiempo, subtítulos, render, mezcla y volumen.

## Reglas inamovibles
- **Coste:** no usar Higgsfield, Canva ni ningún servicio de pago. Solo ElevenLabs (plan del usuario),
  máx. ~2.500 caracteres nuevos por receta (un reel ≈ 1.100–1.700). Todo lo demás se hace en local.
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

## 2 · Guion
Estructura base (adaptable): **gancho → ingredientes → pasos con porqué → el truco → comprobación →
resumen → cierre**.
- **Gancho (0–3 s):** "resultado + truco/claves", en pantalla desde el primer fotograma. Concreto
  ("ni harinosos ni duros", "que no se pone blanco"), nunca genérico.
- **Tiempos en orden lógico:** primero la duración total, luego los hitos.
- **Pantalla resume, voz explica.** No repetir el mismo texto en título + subtítulo + voz.
- **Duración:** lo justo para que se entienda (hasta ahora 88–103 s). Recortar palabras, no información.
- Frases cortas y naturales para la voz; números escritos en letra en `vo` ("cuarenta grados").

## 3 · CTAs (muy importantes)
- **Guardar + descripción** en todos: en ingredientes ("Guarda el vídeo: las cantidades, en la
  descripción") y en el resumen ("Guarda el vídeo para…").
- **Cierre:** compartir adaptado a la receta ("mándaselo a quien…").
- **Seguir** solo en algunos (ver calendario), con chip destacado en el `outro`.
- **Comentar** alternando: pregunta concreta y fácil de responder.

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
- [ ] **Fotograma 0 completo:** el gancho (título, badge e ilustración) se ve entero en el primer fotograma
      (`node render.cjs build/data.json build/h0.mp4 30 --preview 0`). Nada de entradas desde cero en el hook.
- [ ] Hoja de contacto de los fotogramas de prueba: nada se corta ni se solapa (badge/título/chips),
      títulos sin palabras huérfanas, texto legible, nada en la franja inferior (>1600 px).
- [ ] Ilustraciones correctas en cada escena (cantidades, objetos, que no aparezca nada que no toca).
- [ ] Vídeo final: 1080×1920, 30 fps, −14 LUFS aprox., duración razonable.
- [ ] `publicacion.md` dice exactamente lo mismo que el vídeo (cantidades, tiempos, porqués) + CTAs + hashtags.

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
