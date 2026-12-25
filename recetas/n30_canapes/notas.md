# Canapés de última hora · n30, reel del feed (formato corto)

variación: 8 · OTRA VOZ (Gonzalo Varela en vez de Laura López) · petición: SEGUIR · arranque_zoom: SÍ

La petición sale una vez en voz y una en pantalla, solo en el cierre: «Síguenos: la de mañana, el suquet de pescado». No está en el pie:
el encargo la pide en «voz y pantalla».

## Resultado
| | `n30_canapes.mp4` (entrega) | `n30_canapes_laura.mp4` (misma imagen y texto, voz de siempre) |
|---|---|---|
| Voz | Gonzalo Varela `XJPGNjKfwXiN0kGtutbV`, 0.45 / 0.35 / 1.08 (ajustes de dia09) | Laura López `yiWEefwu5z3DQCM79clN`, 0.45 / 0.3 / 1.1 (cortos recientes) |
| Duración | **49,5 s** | 43,2 s |
| LUFS / pico real | **−14,2 / −1,7 dBTP** | −14,1 / −1,8 dBTP |
| medir_voz | `{"margen_db": 20.7, "graves_db": -8.1, "cumple": true}` | `{"margen_db": 20.2, "graves_db": -12.4, "cumple": true}` |
| ElevenLabs | **588 caracteres** | 588 caracteres (cuenta aparte) |

**109 palabras**, 8 escenas, 1080×1920, 30 fps. Ninguna toma regenerada. Música: `plantilla/music.py` (marimba, 104 bpm), volumen 0,20.

`control_cifras.py` (los dos vídeos comparten textos):
```
  1. pantalla: 3 | voz: 3
  6. pantalla: 10 min | voz: 10 min
  → cumple
```
No hay cifras dentro de los dibujos.

### Audio
- La mezcla normal no cumplía con Gonzalo: su voz, sola y sin tocar, da graves +3,9 dB, porque la fundamental de una voz de hombre cae en
  la banda que mide `medir_voz` (50–250 Hz). Con el ajuste de Laura daba margen 12,3 / graves −2,6.
- `remezclar_voz.py` lleva un 6.º argumento opcional, `grave`: estante a 300 Hz con Q 0,9 y +1,5 dB a 1,3 kHz.
  `python3 remezclar_voz.py . -8 220 build/rem.mp4 -12 grave`. De los tres probados con ese filtro (−11, −12, −13), −12 es el más suave
  que cumple. La voz pierde cuerpo respecto a la toma original.
- **No la he podido escuchar**: solo hay medidas. Que suene «natural y cercana, no de locutor» lo tiene que juzgar una persona.
- Laura: `python3 remezclar_voz.py <carpeta> -4 200 salida.mp4`.

### Volver a la voz de Laura
Publicar `n30_canapes_laura.mp4`. Para rehacerlo: `voz_laura/` (8 tomas con marcas) y `voz_laura/receta_laura.json`. Los dibujos se
sincronizan con las palabras, así que valen para las dos voces.

## El plato
- **A · bandeja de porcelana** (`control/plato_a.png`): tres filas y el canapé de huevo y gamba levantado con una paleta desde su hueco.
- **B · tabla redonda de madera** (`control/plato_b.png`): canapés en corona.
- **Ganó la A**: el pan tostado se recorta contra el blanco; en la B, pan y madera tienen casi el mismo tono y a 150 px se empastan.
- Rehecho antes de animar: la anchoa parecía chocolate (aclarada, con fibras y brillo plateado, más fina); la yema parecía de huevo frito
  (cuajada, mate y con grano); la rodaja de huevo parecía un platillo (más fina); untados más finos, porque la voz dice «capa fina».

Lista de comprobación:
- Volumen y sombras, tres cuartos: panes con grosor, sombra propia, bandeja con canto. ✔
- Brillos: salmón, piquillo, aceite de la anchoa, gamba. ✔
- Textura: poros de la miga, corteza, vetas del salmón, fibras de la anchoa, grano de la yema. ✔
- Interior a la vista: capas en el canto, huevo cortado y, en el tercer plano del gancho, el canapé de salmón cortado por la mitad. ✔
- Frescor (es frío, sin vapor): eneldo, cebollino y brillo húmedo. ✔
- Contraste: naranja, rojo y amarillo sobre porcelana y verde botella. ✔
- Ancho: bandeja ≈ 82 % (888 de 1080 px). ✔
- A 150 px (`arranque_150.png`): se distinguen por forma y color (redondo naranja, ovalado rojo, cuadrado con gamba). El más flojo es el de
  anchoa: se lee el rojo del piquillo antes que el pescado.
- ¿Me lo comería? Sí. El mismo dibujo en el arranque, en el montaje y en el cierre.

## Arranque (arranque_zoom: SÍ)
Fotograma 0: la bandeja llena con los tres tipos y el canapé de huevo y gamba que se levanta con la paleta; «3 canapés *de última hora*» y
«sin horno ni hojaldre». Acercamiento ×1,0 → ×1,09 con el canapé subiendo; corte a ≈ 1,75 s a los tres de cerca; corte a ≈ 3,4 s al canapé
cortado, con migas. Diferencia media de luminancia: 19,9 (0→1 s), 23,7 (1→2 s), 21,5 (0→2 s).

## Escenas
| # | Pantalla | Voz |
|---|---|---|
| 1 | 3 canapés *de última hora* · sin horno ni hojaldre | Tres canapés de última hora, sin horno y sin hojaldre. Y con el pan crujiente. |
| 2 | Así no · El relleno moja *y el pan se ablanda* | ¿Por qué se ablandan? Porque el relleno suelta agua y el pan la absorbe. |
| 3 | El truco · Primero, *una capa de grasa* · mantequilla, queso crema o mayonesa | La solución: pan bien tostado y una capa fina de grasa, que hace de barrera. |
| 4 | El primero · Salmón ahumado *y eneldo* · con queso crema | El primero: queso crema, un rizo de salmón ahumado y eneldo. |
| 5 | El segundo · Anchoa *y piquillo* · con mantequilla · piquillo bien seco | El segundo: mantequilla, una tira de pimiento del piquillo, bien seca, y una anchoa. |
| 6 | El tercero · Huevo *y gamba* · con mayonesa · huevo: 10 minutos | El tercero: mayonesa, una rodaja de huevo cocido diez minutos y una gamba ya cocida. |
| 7 | Para que crujan · Móntalos *justo al servir* · rellenos en la nevera · pan aparte | Deja los rellenos listos en la nevera y el pan, aparte. Y móntalos justo antes de servir. |
| 8 | Síguenos · La de mañana: suquet de pescado | Síguenos: la de mañana, el suquet de pescado. |

Bordes (`control/bordes.txt`, cada 0,5 s): limpios. En el borde derecho solo entra el mango de la paleta (gancho y cierre), a propósito, y el
extremo del cuchillo a los 13,5–14 s, sin cortarse.

## Fuentes (abiertas y leídas)
**El porqué**
1. Gallina Blanca, canapés: https://www.gallinablanca.es/recetas/canapes/ — «El enemigo es la humedad. Unta primero una capa fina de
   mantequilla, queso crema o mayonesa: hace de barrera»; escurrir y secar los pimientos; tostar bien; bases en lata o bolsa y rellenos en
   la nevera, por separado; montar lo más tarde posible.
2. Noticias de Gipuzkoa: https://www.noticiasdegipuzkoa.eus/gastronomia/2026/12/19/aperitivos-crujientes-comemos-oido-11873357.html —
   la misma barrera con las mismas tres grasas, dejar enfriar el pan, montar justo antes de servir.
3. Hogarmanía: https://www.hogarmania.com/cocina/recetas/canapes-de-navidad_23_1163863.html — montar en el último momento para que las bases
   no se reblandezcan.
4. Consumer: https://www.consumer.es/?p=145659 — servir casi al momento, para que el pan no se reblandezca.
5. Recetas Elite: https://recetaselite.com/como-preparar-canapes-frios-y-que-no-se-ablanden/ — matiz: ninguna capa impermeabiliza durante
   horas. Por eso el pie dice que la grasa «retrasa».

**Salmón, queso crema y eneldo**: Hogarmanía (3) y Directo al Paladar,
https://www.directoalpaladar.com/recetas-de-aperitivos/canape-de-salmon-queso-crema-y-miel-receta-de-navidad (salmón en rulo sobre crema de
queso, con miel, que no usamos). Eneldo: Hogarmanía y Gallina Blanca.

**Anchoa y piquillo**: Consumer, https://www.consumer.es/?p=142254 (pan tostado, piquillo y anchoa) y Directo al Paladar,
https://www.directoalpaladar.com/recetas-de-aperitivos/canapes-anchoa-pan-brioche-salsa-piquillos-aperitivo-ideal-para-abrir-boca-navidad
(crema de piquillo y anchoa sobre pan tostado en mantequilla).

**Huevo y gamba con mayonesa**: Consumer, https://www.consumer.es/alimentacion/canapes-deliciosos-y-faciles-de-preparar.html (pan tostado,
salsa de mayonesa, gambas y huevo cocido); Consumer, https://www.consumer.es/?p=146293 (mayonesa, huevo en rodajas, langostinos cocidos);
¡Hola!, https://www.hola.com/cocina/noticias/20240123247120/canapes-aperitivos-huevo-recetas-faciles/ (canapé de huevo y gambas).

**Huevo, 10 minutos**: Consumer ?p=146293, ?p=145659 y ?p=144608. Son tres recetas, pero de la misma web.

## Lo que no está contrastado
- El trío exacto mantequilla + piquillo + anchoa no sale tal cual en ninguna fuente: Consumer lo hace con pasta de aceitunas y Directo al
  Paladar con queso crema y el pan tostado en mantequilla. La mantequilla se apoya en eso y en la regla de la barrera.
- «12 canapés, 4 de cada» es un reparto nuestro, a una pieza por canapé; queso, mantequilla y mayonesa van sin gramos.
- Guardar el pan en «lata o bolsa cerrada»: solo Gallina Blanca. No se dan horas de antelación porque las fuentes no coinciden.
- Ninguna receta usada está atribuida a un chef. No se nombra a nadie.
