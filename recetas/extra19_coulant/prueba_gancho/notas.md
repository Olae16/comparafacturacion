# Coulant de chocolate — prueba de gancho (reels de prueba)

Tres variantes del reel del feed del coulant (formato corto) para un test de reels de prueba. Las ve gente que no
sigue la cuenta y pueden salir cualquier día: **sin fechas, sin «Día N», sin «mañana» y sin «Nochebuena»**.
Las tres son **idénticas desde la escena 2**. Solo cambia el gancho, como paquete: rótulo, frase de voz, plano y
movimiento de la escena 1. No se ha tocado nada fuera de esta subcarpeta. Método: el de las Hasselback y el bacalao
(`dia18_patatas_hasselback/prueba_gancho/`, `dia16_bacalao_confitado/prueba_gancho/`).

| | Feed | A · sensorial | B · error | C · cifra |
|---|---|---|---|---|
| Fichero | `../extra19_coulant.mp4` | `coulant_A.mp4` | `coulant_B.mp4` | `coulant_C.mp4` |
| Distintivo | «Recetas de Navidad» | ídem | ídem | ídem |
| Rótulo | Que se derrame / *al cortar* | **Por fuera bizcocho, / *por dentro líquido*** | **El error que lo deja / *sin centro líquido*** | ***190 °C* / 8 a 10 min** |
| Píldora | coulant de chocolate | ídem | ídem | ídem |
| Frase (voz) | «Coulant que se derrama al cortar: cuestión de minutos.» | **«Por fuera bizcocho, por dentro líquido.»** | **«El error que lo deja sin centro líquido.»** | **«Ciento noventa grados, ocho a diez minutos.»** |
| Voz desde | 0,09 s | 0,00 s | 0,00 s | 0,00 s |
| Primer corte | 2,63 s | **2,14 s** | **2,06 s** | **2,66 s** |
| Duración | 47,03 s | **43,17 s** | **43,07 s** | **43,67 s** |
| Sonoridad / pico real | −14,5 LUFS / −1,3 dBTP | **−14,1 / −1,9** | **−14,0 / −1,8** | **−14,1 / −1,8** |
| Formato | | 1080×1920, 30 fps, AAC 192k | ídem | ídem |

## Qué cambia en los primeros 3 s

- **Feed:** el coulant visto casi de frente, con una raja estrecha por la que sale el chocolate; una cuchara a la
  derecha que entra y sale; helado a la derecha. Acercamiento continuo.
- **Las tres variantes:** el coulant en **tres cuartos** (visto desde arriba, se ve la tapa con azúcar glas) con una
  **cuña delantera cortada**: se ven las dos caras del corte, miga de bizcocho por fuera y el centro líquido junto al
  eje, y una cascada brillante de chocolate que sale del centro y se extiende por el plato. Vapor. Fotograma 0 ya
  abierto, con el interior a la vista.
- **A · sensorial: macro, sin utensilios.** El coulant más grande de los tres (×1,75), vista a media altura.
  - Cámara: acercamiento ×1,00 → ×1,06 con un giro de −1,2° a +1,2°.
  - 0–2,4 s: el charco crece de poco a casi todo el frente del plato.
  - 0,95–1,3 s: cae una frambuesa en el chocolate; salpica (gotas) y deja una onda.
  - 0 s abierto con un charco pequeño; 1 s la frambuesa cayendo; 2 s charco grande con la frambuesa y la onda.
- **B · error: el momento del corte.** Vista más baja (la tapa casi de canto), con el cuchillo dentro.
  - Cámara: ×1,00 → ×1,06, giro de +1,5° a −1°.
  - 0–0,6 s: el cuchillo sale hacia arriba y a la derecha, manchado de chocolate, y desaparece.
  - 0,25–1,1 s: la cuña se abre (de 44° a 120°) y el chocolate sale a borbotones al plato.
  - 0 s cuchillo clavado, cuña estrecha; 1 s cuña abierta, sin cuchillo; 2 s charco grande.
- **C · cifra: la cuchara.** Vista más alta de las tres (se ve mucho la tapa), helado detrás a la derecha.
  - Cámara: ×1,00 → ×1,08 con un giro de −1° a +1°.
  - 0–1,5 s: la cuchara sale de la cuña cargada de miga y chocolate y viene hacia delante y abajo (se agranda).
  - Un hilo de chocolate une la cuchara con el coulant; se estira, se rompe a 1,6 s y cae una gota.
  - 0 s cuchara en la cuña; 1 s cuchara delante con el hilo; 2 s cuchara cerca, hilo roto.
  - Ninguna cifra en la ilustración: «190 °C» y «8 a 10 min» van en el rótulo (Inter 800).

Diferencia media de píxeles entre fotogramas (escala 0–255, `control/control.json`):

| | 0→1 s | 1→2 s |
|---|---|---|
| Feed | 17,3 | 11,0 |
| A | 16,0 | 9,4 |
| B | 18,7 | 7,1 |
| C | 14,0 | 12,1 |

## Escena 2 y siguientes (iguales en A, B y C)

- **Escena 2, neutra; regenerada.** La del feed («El error: pasarte de horno. El centro se cuaja y se queda en un
  bizcocho.», distintivo «El error», rótulo «Pasarte de horno: *bizcocho*») favorecía a B (dice «error») y a A
  (dice «bizcocho»).
  - Voz nueva, común a las tres: **«Ojo: si te pasas, se cuaja.»** Distintivo **«Cuidado»**, rótulo
    **«Si te pasas / *de horno*»**. El chip «⏱️ el centro se cuaja» y la ilustración (el cuchillo corta y dentro hay
    miga) no cambian.
  - No dice «error» (B) ni «bizcocho» ni «líquido» (A) ni cifras (C). Lo que cuenta (pasarse de horno cuaja el centro)
    es el contenido de la escena en las tres.
  - Se generó una sola vez, sin texto previo (el gancho cambia en cada variante), y está en `fuente/voz_comun/02.mp3`.
  - La escena pasa de 4,85 s a 2,37 s. Su animación (cuchillo 0,15–1,35 s, miga a la vista desde 1,15 s) cabe
    entera.
- **Escena 9 sin «Nochebuena»:** distintivo «Para Nochebuena» → **«Para adelantar»**. La voz («Para Nochebuena,
  déjalos hechos y congelados…») se ha **recortado en local**: empieza en «Déjalos hechos y congelados: directos al
  horno, de once a catorce minutos.» (corte en el silencio de 0,88 s, fundido de 10 ms; sin gasto). Está en
  `fuente/voz_comun/09.mp3`, con las marcas de tiempo desplazadas para los subtítulos.
- **Cierre:** ya no tenía fechas («Desmolda y sirve ya», «Mándaselo a quien trae el postre»): sin cambios.
- **Escenas 3–8 y 10:** voz, música y efectos iguales al feed, con sus mp3 sin regenerar.
- Comprobado en los receta.json de las tres: ningún «Nochebuena», «mañana» ni «Día N» en rótulos, chips ni voces.
  Después del gancho, «error» y «bizcocho» no salen en ningún sitio; «190» y «minutos» sí salen en las escenas 3, 8 y 9
  (el horno, «apunta los minutos de tu horno», «190 °C, de 8 a 10 min», «11–14 min»), las mismas en las tres.

## Voz (ElevenLabs)

- Laura López (`yiWEefwu5z3DQCM79clN`), `eleven_multilingual_v2`, los mismos ajustes que el feed (`stability` 0,42,
  `style` 0,3, `speed` 1,2, el resto de la plantilla).
- **Voz seca antes de gastar** (`construir.py X … --voz-seca`): A 39 + 27, B 40 + 27, C 43 + 27 (la 02 es común y se
  genera una vez).
- **Caracteres gastados: 149** (A 39, B 40, C 43, escena 2 común 27). Una sola toma por frase, ninguna descartada.
  Coincide con la voz seca. Objetivo ≤ 150: cumplido.
- Contexto: los ganchos se generaron con la escena 2 nueva como texto siguiente; la escena 2, sin texto previo y con
  la 3 como siguiente.

## Coherencia con la receta

- **A:** es la definición del coulant del pie del feed (si no te pasas de horno, el centro sigue líquido; si te pasas,
  «es un bizcocho»). El vídeo lo enseña en el corte final de la escena 10.
- **B:** el error es el de la escena 2 (pasarse de horno → el centro se cuaja), y lo que lo evita, la escena 3 (probar
  con uno solo) y la 8 (190 °C, de 8 a 10 min).
- **C:** 190 °C y de 8 a 10 minutos son las cifras de la receta (escena 8 y paso 6 del pie; Directo al Paladar).

## Control de calidad (`control/`)

- `fotogramas_A..C.jpg`: fotogramas de 0, 1 y 2 s y uno cada 5 s.
- `bordes_A..C.jpg` y `control.json`: un fotograma cada 0,5 s; banda de 24 px por lado. Este tema es claro y tiene
  franjas fijas de chocolate arriba y abajo, así que el «fondo» es la mediana por píxel de 15 fotogramas del feed
  (`fondo_referencia.jpg`) y «contenido» es lo que se aparta de ella más de 40 en algún canal.
  **Resultado: 0 % en las tres, en todo el vídeo.** El feed llega al 2,1 % a 1,5 s (la cuchara de su gancho).
  - La primera versión de B llegaba al 2,5 % a 0,5 s: el mango del cuchillo salía por la derecha al levantarse. Se
    redujo su recorrido (giro 38° → 20°) y se desvanece antes; re-renderizado sin gasto de voz.
- `comparacion_0_5s.jpg`: feed, A, B y C en 0 / 0,5 / 1 / 1,5 / 2 / 2,5 / 3 / 4 / 5 s.
- Ninguna ilustración del gancho pasa por encima del título ni de la píldora (la frambuesa de A entra por debajo de la
  píldora).
- **Masterizado:** copia literal de `dia19_merluza_salsa_verde/master.py` (≈ −14 LUFS, pico real ≤ −1 dBTP).

## Miniaturas (fotograma 0 sin texto, 150 px de ancho)

- `miniatura_A.png`: el coulant grande, abierto, con la cascada y el charco. Se lee coulant al momento. La mejor.
- `miniatura_C.png`: vista alta, coulant abierto, charco y la cuchara cargada delante. Buena.
- `miniatura_B.png`: **la más floja.** Vista baja y cuña aún estrecha en el fotograma 0; el cuchillo tapa parte del
  centro líquido. Se entiende, pero enseña menos chocolate que A y C.

## Pies

`pie_A..C.txt` (947–969 caracteres):
- empiezan por el gancho de la variante y una línea que lo explica;
- siguen los ingredientes con las cantidades del pie del feed, el paso a paso en 5 pasos, el truco de hornear uno y la
  versión congelada (11–14 min), y «Guarda la receta para la próxima cena»;
- terminan con los 5 hashtags del feed;
- sin fechas, sin «Nochebuena» y sin la línea de la serie.

## Cómo se reconstruye

```bash
cd recetas/extra19_coulant/prueba_gancho/fuente
python3 construir.py A /ruta/de/trabajo_A --voz-seca     # qué se generaría y cuántos caracteres
python3 construir.py A /ruta/de/trabajo_A                # reutiliza voz_A/01 y voz_comun/02 y 09 (no gasta)
python3 construir.py A /ruta/de/trabajo_A --boceto 0,1,2 # fotogramas sueltos, sin voz ni render completo
cp /ruta/de/trabajo_A/extra19_coulant.mp4 ../coulant_A.mp4
node miniatura.cjs /ruta/de/trabajo_A/build/data.json ../miniatura_A.png
python3 control.py ../control
```

Los ganchos están en `variantes.json`; el bloque `_comun` lleva lo que cambia igual en las tres (escenas 2 y 9). Las
ilustraciones nuevas (`coulantMacro`, `coulantCuchillo`, `coulantCuchara`, con el coulant en tres cuartos
`coulant3q`) están en `gancho_extra.js`.
