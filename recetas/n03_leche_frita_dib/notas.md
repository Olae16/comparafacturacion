# Leche frita con ½ litro de leche · n03, versión en DIBUJO (feed, formato corto)

variación: 5 · CIFRA EN EL TÍTULO («½ litro de leche») · petición: SEGUIR (una vez, en voz y pantalla, al cierre) · arranque_zoom: NO

- **De dónde sale el guion**: de `recetas/n03_leche_frita/` (la versión en 3D, que no se ha tocado). Copiados sin cambios: guion, rótulos, píldoras, cifras, orden de escenas, `publicacion.md`, `comentario.txt`, `titulo_youtube.txt`, `custom.css`, música y `voz/` entera. En `receta.json` solo cambia el `slug`.
- La escena «ASÍ NO» se queda porque está en ese guion (excepción que da el encargo).
- **Toda la imagen es nueva**: canvas 2D en `custom.js`. Ni Blender ni fotogramas de la versión en 3D; de ella se aprovechan la composición y el orden del arranque.
- Las porciones se pintan por facetas en 2D con tono según la luz (el mismo método que los cachopines en dibujo); encima van a mano pecas, azúcar, canela y crema.
- Piezas adaptadas de otras versiones en dibujo: útiles de trazo, sartén, burbujas y cuencos de `n02_cachopines_dib`; vaso y líquido de `n30_tarta_turron_dib`. Porción, crema, loza, canela, limón, cucharas, cazo, fuente, nevera, reloj y cuchillo, nuevos.
- Para rehacerlo: `sh montar.sh` (une `src/*.js` en `custom.js`), `python3 datos.py`, `node render.cjs 4`, `sh final.sh` (montaje, mezcla, máster y control) y `node control.cjs` (platos y miniatura).

## Resultado
- `n03_leche_frita_dib.mp4`: **48,2 s** (igual que en 3D), 1080×1920, 30 fps. **125 palabras**, 10 escenas; voz desde 0,0 s.
- Audio: **−14,1 LUFS**, **pico real −1,9 dBTP**. Remezcla: `python3 remezclar_voz.py . -4 200 build/final.mp4 -7`, como en 3D (incluye el máster).
- `medir_voz.py`: `{"margen_db": 19.2, "graves_db": -9.4, "cumple": true}`
- ElevenLabs: **0 caracteres** (`--voz-seca`: 0; `voz/` es la original).
- **No he podido escuchar el audio**: solo hay medidas.

`control_cifras.py` → **cumple**:
```
  1. pantalla: 0.5 l | voz: 0.5 l
  3. pantalla: 70 g | voz: 70 g
  4. pantalla: 50 g | voz: 50 g
  5. pantalla: 4 h | voz: 4 h
  8. pantalla: — | voz: 2
  aviso · números en los dibujos (custom.js), míralos: 50 g, 70 g
```
El aviso son los subtítulos. El «2» es «los dos lados». El único dibujo con medida es el reloj de la nevera: la aguja corta va de 12 a 4, 4 horas.

## El plato
- **A · tres porciones enteras y una abierta, con la cuchara levantando un bocado** (`control/plato_a.png`). **B · dos porciones debajo y otra partida encima, sin cuchara** (`control/plato_b.png`).
- **Ganó la A** para el fotograma 0 y el cierre: enseña a la vez costra, azúcar y crema, y la cuchara explica que es blando; a 150 px se ve la crema en dos sitios. La B es el segundo plano del gancho.
- Rehecho antes de animar: demasiado azúcar (parecía sésamo y tapaba el dorado), poros en la crema (parecía queso), rendijas entre costra y corte, y una piel de limón que parecía otra cosa.

Lista de comprobación:
- Volumen y sombras, tres cuartos: luz de arriba a la izquierda, costados con sombra propia y sombra de contacto en el plato y entre porciones. ✔
- Brillos: crema húmeda, cristales, costra, loza y cuchara. ✔
- Textura: pecas y burbujas de la fritura, cristales de azúcar con canto, canela molida. ✔
- Interior a la vista: corte de crema marfil y bocado en la cuchara. ✔
- Caliente: vapor suave y crema que cede y tiembla. ✔
- Contraste: dorado y marfil sobre loza blanca y azul, fondo añil. ✔
- Ancho: el plato ocupa ≈ 91 % de 1080 (algo más del 80–85 % pedido); las porciones, ≈ 71 %. El mango sale por la derecha, a propósito.
- 150 px (`arranque_150.png`): se reconocen las porciones doradas, la crema y la cuchara. ✔
- ¿Me lo comería? Sí.

## Arranque (arranque_zoom: NO)
- Fotograma 0: el plato entero, la cuchara cargada subiendo con un hilo de crema, azúcar que cae y vapor; «Leche frita *con ½ litro de leche*» y «costra fina, pura crema».
- Cámara quieta dentro de cada plano. Cortes a 0,95 s (la porción partida cae y tiembla), 1,95 s (de cerca, la cuchara toca la crema) y 3,7 s (vuelve la cuchara cargada).
- Diferencia media de luminancia: 27,8 (0→1 s), 32,1 (1→2 s), 37,3 (0→2 s).
- Bordes (`control/bordes.txt`, cada 0,5 s): por los lados salen, a propósito, mangos, cuchillo y el plato en los planos cercanos.

## Escenas
| # | Pantalla | Voz |
|---|---|---|
| 1 | Recetas de Navidad · Leche frita *con ½ litro de leche* · costra fina, pura crema | Leche frita con medio litro de leche: costra fina por fuera y pura crema por dentro. |
| 2 | Así no · Crema floja, *se rompe* | Si se te rompe, a la crema le faltó espesar o enfriar. |
| 3 | La leche · Con canela *y limón* · 70 g de azúcar | Calienta la leche con canela en rama, piel de limón y setenta gramos de azúcar. Guarda un vasito en frío. |
| 4 | El truco · Que espese *de verdad* · 50 g de maicena | En ese vasito, disuelve cincuenta gramos de maicena, échala al cazo y remueve a fuego suave hasta que espese mucho. |
| 5 | A la nevera · Mínimo 4 horas *de frío* | A una fuente, tapada, y a la nevera: cuatro horas como mínimo. |
| 6 | El corte · En rectángulos | Bien fría, córtala en rectángulos. |
| 7 | El rebozado · Harina *y huevo* | Pásalos por harina y por huevo batido. |
| 8 | A la sartén · Hasta que *se doren* | Fríelos en aceite caliente hasta que se doren por los dos lados. |
| 9 | Aún calientes · Azúcar *y canela* | Y, aún calientes, azúcar y canela por encima. |
| 10 | Mira cómo *tiembla* · Síguenos: la de mañana, un potaje de cuchara | Mira cómo tiembla por dentro. Síguenos: la de mañana, un potaje de cuchara. |

## Lo más flojo del dibujo
- En el primer plano, la costra enseña facetas algo cuadradas donde le da la luz.
- La crema de la fuente es bastante lisa: se lee por el contexto.
- Al darse la vuelta en la sartén, las porciones se aplastan un instante (giro en 2D, sin canto).
- El «así no» deja un charco amplio que pisa la cenefa del plato.
- Harina y huevo: el paso es rápido (2,3 s, lo que dura la voz).

## Fuentes (abiertas y leídas)
1. ¡Hola!: https://www.hola.com/cocina/tecnicas-de-cocina/20230330229107/como-hacer-leche-frita-trucos/ — 0,75 l + 1 vaso de leche, 80 g de harina de maíz, 100 g de azúcar, 2 huevos; 4 horas de nevera; harina y huevo; frío «para que la leche se cuaje y se pueda manipular bien al freírla».
2. Qué!: https://www.que.es/2026/08/29/receta-leche-frita-cremosa/ — 1 l, 100 g de maicena, 90 g de azúcar; espesar mucho; toda la noche; «si retiras la crema antes de tiempo, al cortarla se desmoronará»; el frío «da estabilidad al rebozado». La misma receta en Diario de León: https://www.diariodeleon.es/ocio/gastronomia/260828/2095515/leche-frita-receta-tradicional.html
3. Invitado de Invierno: https://invitadoinvierno.com/leche-frita-casera — 1 l, 50 g de harina + 50 g de maicena, 200 g de azúcar; «espesita, para que una vez fría se pueda cortar sin que se desbarate».
4. OKDiario: https://okdiario.com/recetas/leche-frita-2020466 — 800 ml, 80 g de harina, 90 g de azúcar; nevera «al menos 4 horas»; cuchillo mojado.
5. Directo al Paladar: https://www.directoalpaladar.com/postres/leche-frita-casera-receta-tradicional-facil-rapida-postre-espanol — 400 ml, 35 g de maicena, 80 g de azúcar, 2 huevos, 8 porciones; mínimo 4 horas.
6. Fairtrade Ibérica: https://www.fairtrade.net/iberica-es/actualidad/recetas/leche-frita.html — 1 l, 120 g de maicena; 6 horas o toda la noche.
7. Merca2: https://www.merca2.es/2021/12/26/receta-leche-frita-casera-509719/3/ — reservar parte de la leche fría para la maicena; mínimo 3 horas.

De dónde sale cada cifra: 50 g de maicena por ½ litro (2: 50; 1: unos 45-50; 6: 60; 5: 44) · 70 g de azúcar, punto medio (2: 45; 4: 56; 1: unos 57-67; 5 y 3: 100) · 4 horas (1, 4 y 5).
El porqué (espesa y fría para que no se rompa): 2 y 3 para el corte; 1 y 2 para el frío y la fritura.

## Lo que no está contrastado
- Los 70 g de azúcar exactos no están en ninguna fuente: es un valor intermedio de los publicados. Ninguna da la receta entera con estas cantidades juntas.
- «Unas 8 porciones»: solo la 5 (con 400 ml). En el vídeo se corta en 8.
- Una versión de la dirección de Directo al Paladar atribuye el truco de infusionar a un cocinero de televisión (el texto de la página no lo nombra). No se nombra a nadie, y el reposo tapado de un cuarto de hora, que va solo en el pie, está también en 1 y 4.
- La voz dice «crema», no «bechamel», y «maicena» como nombre común de la harina de maíz.
- El vídeo no se ha escuchado, solo medido.
- «La de mañana, un potaje de cuchara» viene del encargo: solo vale si se publica en ese orden.
