# Idea I1 · un truco de cocina · huevo duro que no se rompe al pelarlo (prueba)

Reel de PRUEBA para gente que no sigue la cuenta: lo que se prueba es la idea de vídeo «un solo truco», no una receta.
Sin distintivo «Recetas de Navidad», sin pedir que sigan, guarden o compartan, sin fechas, sin lista de ingredientes ni pasos
numerados (las escenas usan distintivos «El truco», «Por qué», «Para pelarlo», «Resultado»; no hay barra de pasos).
Sin nombres de chefs ni restaurantes. Truco elegido: **enfriar el huevo duro de golpe en agua con hielo** (de los tres
candidatos, el que mejor se enseña en imagen y el que más fuentes fiables sostienen).

## Resultado
- `idea_truco.mp4`: **21,13 s**, 1080×1920, 30 fps, H.264 + AAC 192k.
- **58 palabras** de voz, **6 escenas**. Voz desde 0,0 s.
- Audio: **−14,1 LUFS** integrados, **pico real −2,0 dBTP** (máster del día 19 dentro de `remezclar_voz.py`).
- `medir_voz.py`: `idea_truco.mp4 {"margen_db": 19.6, "graves_db": -10.2, "cumple": true}` → **cumple**.
  Con la mezcla de `build.py` + `master.py` daba margen 18,4 y graves −6,5 → no cumplía. Remezclado con
  `remezclar_voz.py` (copia del de `n25_croquetas_berasategui/`: paso alto 120 Hz y estante −8 dB en la voz):
  `python3 remezclar_voz.py . -6 200 build/remezcla_voz.mp4` (música −6 dB y paso alto 200 Hz). Mismo vídeo, misma voz.
- `control_cifras.py`: `== ` / `→ cumple`. El vídeo no lleva ninguna cifra (ni en pantalla, ni en voz, ni en los dibujos:
  no hay relojes, básculas ni números en `custom.js`). La única cifra está en el pie («unos 10 minutos» de cocción).
- Música: `plantilla/music.py` (pluck, 112 bpm, transpose +3, cascabeles 0,15, pad 0,5, volumen 0,22 ≤ 0,25); sin contrabajo
  ni bombo. Efectos sintetizados (`sfx.py`): crujido, whoosh, salpicón, hielo, golpecitos, pop, ding.

## Voz (ElevenLabs)
- Laura López (`yiWEefwu5z3DQCM79clN`), `eleven_multilingual_v2`, `stability` 0.45, `style` 0.3, `speed` 1.1 (la de los cortos).
- `build.py --voz-seca` antes de gastar: 6 tomas, 288 caracteres. Generadas en una sola pasada: **288 caracteres**
  (límite del encargo: 500). Ninguna regeneración. Ningún otro servicio de pago.

## Escenas
| # | Tiempo | Pantalla | Voz | Dibujo |
|---|---|---|---|---|
| 1 | 0,0–2,4 | ¿Se te rompe *al pelarlo?* · píldora «huevo duro» | ¿El huevo duro se te rompe al pelarlo? | 0–0,85 s plato perfecto + huevo destrozado delante (✕ y ✓); corte a 0,85 s: primer plano del huevo que se rompe, un trozo de clara se va con la cáscara; corte a 1,65 s: primerísimo plano de medio huevo con la yema |
| 2 | 2,4–6,2 | El truco · Nada más cocerlo, *agua con hielo* | El truco: nada más cocerlo, al agua con hielo. | la espumadera trae el huevo humeante, cae al bol de cristal con hielo, salpica, el vapor se apaga, copo de nieve |
| 3 | 6,2–9,6 | Por qué · El frío lo encoge *y se despega* | El frío lo encoge por dentro y la cáscara se despega. | corte del huevo con cáscara: la clara se encoge, aparece el hueco entre clara y cáscara, flechas hacia dentro |
| 4 | 9,6–13,7 | Para pelarlo · Golpecitos *y a rodar* | Ya frío, dale golpecitos y hazlo rodar sobre la encimera. | tres golpecitos contra la encimera de mármol y la palma lo hace rodar; las grietas van apareciendo |
| 5 | 13,7–16,3 | Resultado · Liso *y sin rasguños* | La cáscara se desliza y queda liso. | la cáscara agrietada se suelta en tres trozos grandes y aparece el huevo liso y brillante |
| 6 | 16,3–21,1 | Y la yema, *en su punto* | Y como el frío corta la cocción, la yema queda en su punto. | el mismo plato del arranque, acercándose, con un brillo que pasa y destellos |

## Arranque
- **arranque_zoom: SÍ.** Acercamiento al plato de 1,00 a 1,06 en 0–0,85 s, y otro de 1,00 a 1,08 en el primerísimo plano
  de la yema (1,65–2,4 s). Además: el huevo roto tiembla y se le cae un trozo, la ✕ y la ✓ laten, destellos.
- Primer corte a **0,85 s** y segundo a **1,65 s** (dentro de la escena 1); cambio de escena a 2,4 s.
- **Fotograma 0** (`arranque.png`; sin texto en `miniatura.png`): plato blanco con filete azul, en tres cuartos, con cuatro
  mitades de huevo duro en abanico (yemas amarillas brillantes con pimentón, cebollino y escamas de sal) y un huevo entero
  pelado, liso y brillante, con gotitas, detrás; ✓ verde arriba a la derecha. Delante, abajo a la izquierda, el fallo: un huevo
  pelado a trozos, con cráteres y restos de cáscara, con una ✕ roja. Fondo azul petróleo oscuro. Título «¿Se te rompe al
  pelarlo?» y píldora amarilla «huevo duro».
- Fotogramas 0, 1 y 2: diferencia media de luminancia 25,4 (0→1), 18,8 (1→2), 25,0 (0→2): claramente distintos
  (0 = plato + fallo, 1 = primer plano del huevo destrozado, 2 = mitad perfecta con la yema).
- Bordes: 43 fotogramas (uno cada 0,5 s), máximo de luminancia en los 40 px exteriores = 58/255, ningún píxel claro
  (`control/bordes.txt`, `control/bordes_cada_0.5s.jpg`). En el primer render el plato del primerísimo plano y la encimera
  tocaban los laterales y la espumadera rozaba el título: los metí dentro del cuadro, acorté el mango y volví a renderizar.

## El plato (lo primero)
Dos propuestas antes de animar (`control/plato_a.png`, `control/plato_b.png` y sus versiones a 150 px `*_150.png`):
- **A (ganó):** plato blanco redondo con filete azul en tres cuartos; cuatro mitades en abanico con la yema arriba y un huevo
  entero pelado detrás.
- **B:** tabla de madera; un huevo entero grande de pie, una mitad delante y la cáscara entera a un lado.
- **Por qué ganó A:** enseña cuatro yemas (el «interior a la vista» y el color que apetece), llena el ≈ 81 % del ancho y a 150 px
  se lee «huevos duros con yema» al primer golpe de vista. B tenía un huevo más grande, pero una sola yema, la tabla quedaba
  plana y a 150 px el huevo entero, blanco sobre fondo oscuro, podía ser cualquier cosa.
- **Rehecho antes de animar:** en la primera versión las mitades parecían tazas (el lomo de clara asomaba el doble de alto que
  la cara de corte), la yema era pequeña y el reflejo del huevo entero parecía una sonrisa. Rehice el medio huevo (lomo
  aplastado con la perspectiva, yema al 72 % del ancho, con relieve, grumitos y brillo húmedo), quité la sonrisa, añadí
  gotitas de agua al huevo entero y agrandé las piezas.

Lista de comprobación (plato A):
- Volumen y sombras: sí: degradados radiales en clara, yema y plato; sombra de cada mitad y del plato; vista en tres cuartos, no cenital.
- Brillos donde toca: sí: brillo húmedo en la clara cortada y en la yema; reflejos y punto de luz en el huevo entero; gotitas.
- Textura que se lea: sí: grumitos en la yema cuajada; escamas de sal, cebollino y pimentón encima.
- Interior a la vista: sí: cuatro mitades abiertas con la yema (y en el arranque, primerísimo plano de una mitad).
- Vapor o goteo si es caliente / frescor si es frío: se sirve frío (sale del hielo): gotitas de agua en el huevo entero; sin vapor.
- Contraste de color: sí: amarillo yema y blanco frente al fondo azul petróleo; pimentón rojo y cebollino verde; filete azul del plato.
- Ocupa ≈ 80–85 % del ancho: sí (plato de 880 px de 1080 ≈ 81 %). Se reconoce y apetece a tamaño completo y a 150 px (`arranque_150.png`).
- «¿Me lo comería?»: sí. Comparado con los arranques de `extra20_pure_robuchon/`, `n25_croquetas_berasategui/` y
  `libre_gambones_horno/`: mismo nivel de acabado (volumen, brillos, aderezo), plato protagonista grande y centrado.
- Mismo plato, con la misma calidad, en el arranque y en el cierre: sí (misma función `plato(…, 'a')`, en el cierre más cerca).
- Dibujo propio: no reutiliza el huevo de `libre_huevos_rellenos/` ni de otra carpeta (todo en `custom.js` de esta carpeta).

## Fuentes (abiertas con `curl -sSL -A "Mozilla/5.0"` y leídas)
1. Directo al Paladar, «Tiempos y consejos para cocinar bien y cocer huevos duros, mollets o pasados por agua»:
   https://www.directoalpaladar.com/curso-de-cocina/tiempos-consejos-para-cocinar-bien-huevos-duros-mollets-pasados-agua
   — «Ten preparado un recipiente con agua muy fría y cubitos de hielo para cortar la cocción rápidamente… Para pelarlos con
   facilidad, déjalos al menos 15 minutos»; huevos duros: agua hirviendo, «lo ideal para la mayoría de recetas es dejarlo
   10 minutos», luego «rápidamente en el baño de agua helada… o deja que se enfríen por completo»; mejor huevos de unos
   días, «para que sean más fáciles de pelar».
2. Directo al Paladar, «Esta es la manera más fácil de pelar un huevo duro»:
   https://www.directoalpaladar.com/recetas-vegetarianas/esta-manera-facil-pelar-huevo-duro
   — «pasar los huevos a baño de hielo durante 2 a 3 minutos después de hervir ya que son más fáciles de pelar cuando están
   fríos»; huevos de unos días; «Enrollar ligeramente los huevos sobre una superficie plana produce microgrietas que ayudan a
   que la cáscara se deslice más fácilmente».
3. Hogarmanía, «Del vinagre al hielo: los trucos más virales para cocer huevos»:
   https://www.hogarmania.com/cocina/consejos/trucos-cocer-huevos_1_1159352.html
   — «Si nada más cocer los huevos los pasas inmediatamente a un bol con agua muy fría y hielos, generarás un choque térmico
   que hará que se encojan un poco por dentro y permitiendo que la cáscara se desprenda con mucha más facilidad… Este sí es un
   truco infalible para pelarlos sin que se rompan»; «10 minutos: es el tiempo estándar para un huevo duro»; cuanto más
   fresco el huevo, más difícil de pelar. (El artículo gira en torno a un cocinero de televisión: no se nombra; solo uso los
   datos generales del texto.)
4. ¡Hola!, «Cómo pelar un huevo duro y no morir en el intento»:
   https://www.hola.com/cocina/tecnicas-de-cocina/20210728193698/como-pelar-huevos-duros/
   — «escúrrelos y pásalos por agua fría e incluso por unos cubitos de hielo»; «el huevo se comprima al enfriarse, y se genere
   una capa de aire entre la cáscara y el huevo que nos permitirá pelarlo mejor»; «pequeños y suaves golpecitos»; «rodar el
   huevo duro hacia delante y hacia atrás sobre una superficie dura»; empezar por el extremo ancho (cámara de aire).
5. Recetas de Rechupete, «Cocer huevos. Consejos para un huevo cocido perfecto»:
   https://www.recetasderechupete.com/como-cocer-huevos-duros/12205/
   — pasarlo por agua fría «para cortar la cocción»; huevo duro 10/11 minutos desde que hierve; «podemos también pasarlos por
   agua fría, para que luego sea más sencillo» pelarlos.

## Cómo quedan los datos
- **Nada más cocerlo, al agua con hielo**: DAP (×2), Hogarmanía («nada más cocer… inmediatamente»), ¡Hola!.
- **El frío lo encoge por dentro y la cáscara se despega**: Hogarmanía («se encojan un poco por dentro… la cáscara se
  desprenda») y ¡Hola! («se comprima al enfriarse… capa de aire entre la cáscara y el huevo»).
- **Ya frío**: DAP fácil («más fáciles de pelar cuando están fríos») y DAP curso («deja que se enfríen por completo»).
- **Golpecitos y hacerlo rodar sobre la encimera**: ¡Hola! (golpecitos y rodar sobre una superficie dura) y DAP fácil
  (enrollar sobre una superficie plana → microgrietas).
- **La cáscara se desliza**: DAP fácil («se deslice más fácilmente»); Hogarmanía («se desprenda con mucha más facilidad»).
- **El frío corta la cocción → la yema queda en su punto**: DAP curso («para cortar la cocción rápidamente») y Recetas de
  Rechupete («para cortar la cocción»).
- **Pie: unos 10 minutos desde que hierve** (DAP curso y Hogarmanía; RdR 10/11); **huevos de unos días se pelan mejor**
  (DAP ×2 y Hogarmanía).

## Qué no pude confirmar (y cómo quedó)
- **Cuánto tiempo en el hielo**: las fuentes no coinciden (DAP fácil 2–3 min; DAP curso «al menos
  15 min»). Ni el vídeo ni el pie dan minutos: «hasta que estén bien fríos».
- **Empezar a pelar por la parte ancha** (cámara de aire): solo ¡Hola! → fuera.
- **Bicarbonato o sal en el agua**: solo Hogarmanía, y matiza que la sal no llega a hacer efecto → fuera.
- **«Sin cerco verde»**: el cerco verdoso por pasarse de cocción lo da RdR, pero ninguna fuente dice que lo evite el hielo → fuera.
- El chorro de agua para quitar restos de cáscara: solo ¡Hola! → fuera.

## Archivos
`idea_truco.mp4`, `receta.json`, `custom.css` (tema `HT`), `custom.js` (todos los dibujos propios), `master.py` (copia del
día 19; su salida la sustituyó la remezcla), `remezclar_voz.py` (copia de `n25_croquetas_berasategui/`), `miniatura.png`
(fotograma 0 sin texto), `arranque.png`, `arranque_150.png`, `publicacion.md`, `pie.txt`, `comentario.txt`,
`titulo_youtube.txt`, `voz/` y `control/` (plato_a/b y a 150 px, fotogramas 0, 1, 2, 5, 10, 15, 20 y 21 s, bordes y tira 0–5 s).

- Retoque de la sesión publicadora: los agujeros del huevo del fallo eran marrones y parecía pasado; ahora son claros, con la yema asomando. Mismo audio.
- `miniatura.png` y `control/` son de antes de ese retoque (solo cambia el color de los agujeros).
