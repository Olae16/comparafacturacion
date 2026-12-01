# Serie "24 recetas de Navidad" — plantilla de reels

Cada receta vive en su carpeta (`diaNN_nombre/`) con un único archivo de datos, `receta.json`.
El vídeo se genera con:

```bash
cd recetas/plantilla
python3 build.py ../dia01_sopa_galets --preview   # fotogramas de prueba (build/prev_t*.jpg)
python3 build.py ../dia01_sopa_galets             # vídeo final -> dia01_sopa_galets/dia01_sopa_galets.mp4
```

## Qué hace `build.py`
1. **Voz** con ElevenLabs (`eleven_multilingual_v2`, endpoint *with-timestamps*), una petición por escena.
   Se guarda en `voz/` con caché: si no cambias el texto ni la voz, **no vuelve a gastar caracteres**.
2. **Línea de tiempo**: cada escena dura lo que su frase de voz (+ márgenes). Subtítulos palabra a palabra.
3. **Render** de la animación (`engine.html`, Chromium headless) a 1080×1920, 30 fps.
4. **Música** original sintetizada (`music.py`, caja de música + cascabeles), con *ducking* bajo la voz.
5. **Mezcla** final normalizada a −14 LUFS.

## `receta.json`
- `theme`: `A` (cálido nocturno), `B` (mantel de Navidad), `C` (rojo pop).
- `voice`: `{id, name}` de ElevenLabs.
- `scenes`: lista de escenas. Tipos:
  - `hook` — `badge`, `title` (`*palabra*` = color de acento), `sub`, `illus`, `vo`
  - `ingredients` — `badge`, `title`, `groups:[{name, items:[[emoji, html]]}]`, `vo`
  - `step` — `title`, `sub?`, `chips?` (`"texto"` o `["emoji","texto"]`), `illus?`, `trick?`+`badge` (paso sin número), `vo`
  - `outro` — `title`, `emoji`, `sub`, `vo`
- `illus.type`: `bowl`, `pot` (`broth`, `brothTo`, `drops`, `foam`, `net`, `shells`, `fat`, `timer`, `heat`, `bubbles`), `pan`, `ball`, `emoji`.

## Voces usadas (castellano de España)
| Voz | id | Carácter |
|---|---|---|
| Lydia | `SDVJaMLoJa7wc3s2sn7d` | cálida, enérgica, didáctica (día 1) |
| Gonzalo Varela | `XJPGNjKfwXiN0kGtutbV` | masculina natural, narrativa |
| Laura López | `yiWEefwu5z3DQCM79clN` | joven, viva, estilo redes |
| Javi Rojas | `aYbngTsp5kp0sibI3Z0T` | masculina elegante |
| Sara Martín | `KHCvMklQZZo0O30ERnVn` | muy suave y pausada (lenta para reels) |

La API key de ElevenLabs no está en el repositorio: la inyecta el proxy del entorno de Claude Code.
