# Flan de huevo sin agujeritos · n04, versión en DIBUJO

variación: ninguna (CLÁSICO; conserva la escena «Así no» del original, como excepción que pide el encargo) · petición: ninguna · arranque_zoom: NO

- **De dónde sale el guion**: de `recetas/n04_flan_huevo/` (la versión en 3D, que no se ha tocado). Copiados sin cambios: guion, rótulos, cifras, orden, `publicacion.md`, `comentario.txt`, `titulo_youtube.txt`, música y `voz/` entera. En `receta.json` solo cambia el `slug`.
- **Toda la imagen es nueva**: canvas 2D en `custom.js`. Ni Blender, ni trazador, ni fotogramas de la versión en 3D. De ella se aprovechan la composición en tres cuartos y el orden del arranque.
- Útiles de dibujo, nevera, reloj, cazo y cuchara de palo: adaptados de `n03_leche_frita_dib`, con otros colores. Flan, caramelo, plato, cuchara, flanera, bol, jarra, fuente del baño y horno: nuevos.
- Para rehacerlo: `sh montar.sh` (une `src/*.js` en `custom.js`), `python3 datos.py`, `node render.cjs 4`, `sh final.sh` y `node control.cjs` (las dos propuestas y la miniatura).

## Resultado
- `n04_flan_huevo_dib.mp4`: **48,0 s** (igual que en 3D), 1080×1920, 30 fps, 9 escenas, **122 palabras**; voz desde 0,0 s.
- Audio: **−14,2 LUFS**, **pico real −1,7 dBTP** (`remezclar_voz.py . -4 200 build/final.mp4 -7`). `medir_voz.py`: `{"margen_db": 17.5, "graves_db": -9.2, "cumple": true}`
- ElevenLabs: **0 caracteres** (`--voz-seca`: 0).
- **No he podido escuchar el audio**: solo hay medidas.

`control_cifras.py` → **cumple**:
```
  3. pantalla: 100 g | voz: 100 g, 0.5
  4. pantalla: 0.5 l, 100 g, 4 | voz: 4, 100 g, 0.5 l
  5. pantalla: 50 min, 160 °C | voz: 0.5, 160 °C, 50 min
  7. pantalla: 4 h | voz: 4 h
  aviso · números en los dibujos (custom.js), míralos: 100 g, 160 °C, 50 min
```
El «0.5» de la voz en 3 y 5 es «fuego medio» y «media altura». Los números del aviso son los de los subtítulos. En los dibujos: 4 yemas, el agua a media altura de la flanera y el reloj, que avanza de 12 a 4 (4 horas).

## El plato
- **A · flan entero con una cucharada fuera** (`control/plato_a.png`). **B · flan sin una cuña, con caramelo cayendo** (`control/plato_b.png`).
- **Ganó la A**: enseña a la vez el flan entero, el caramelo que resbala, el charco y el interior liso, y la cuchara dice que es blando. La B, más parecida a una tarta, es el segundo plano del gancho; la misma cuña, con agujeros, es el «así no».
- Rehecho antes de animar: la capa de arriba parecía una tapa aparte, los goterones tenían picos, el flan tiraba a tostado (ahora amarillo cremoso) y el charco se veía poco en el fotograma 0.

Lista de comprobación:
- Volumen y sombras, tres cuartos: luz de arriba a la izquierda, lado derecho en sombra, sombra de contacto y sombra larga sobre la loza. ✔
- Brillos: reflejo partido en el caramelo, filo en el canto, un brillo por goterón, charco, interior húmedo y cuchara. ✔
- Textura: aquí es lo liso; pasadas de la cuchara en el hueco y grosor del caramelo en el corte. ✔
- Interior a la vista: hueco, bocado y cuña. ✔
- Goteo: los goterones bajan y el charco crece. Postre frío, sin vapor en el plato. ✔
- Contraste: amarillo y ámbar sobre loza blanca con filete ciruela y oro, fondo ciruela. Sin guarnición, a propósito. ✔
- Ancho: plato ≈ 90 % de 1080 (algo más del 80–85 % orientativo); el mango sale por la derecha, a propósito. ✔
- 150 px (`arranque_150.png`): se reconocen flan, caramelo y cuchara. ✔
- ¿Me lo comería? Sí. El mismo dibujo en el arranque y en el cierre.

## Arranque (arranque_zoom: NO)
- Fotograma 0: el flan en tres cuartos con el caramelo a medio bajar y su charco, y la cuchara con el bocado ya fuera; «Flan de huevo *sin agujeritos*» y «liso y cremoso».
- Cámara quieta. 0–0,95 s sube la cuchara; corte al flan partido con el chorro de caramelo; corte a 1,95 s, de cerca, la cuchara roza y el flan tiembla; hacia 3,3 s vuelve la cuchara cargada.
- Diferencia media de luminancia: 11,4 (0→1 s), 24,3 (1→2 s), 29,0 (0→2 s).
- Bordes (`control/bordes.txt`, `control/bordes_cada_0.5s.jpg`): solo salen, a propósito, los mangos, la jarra y el plato en el primer plano.

## Lo más flojo del dibujo
- Al inclinar el cazo, el caramelo de dentro se inclina con él en vez de quedar horizontal.
- La flanera se desvanece al levantarla, en lugar de salir de cuadro; y no se ve el gesto de darle la vuelta: se corta al plato con ella ya boca abajo.
- La escena del horno es la que menos se mueve (olas suaves y vaho).
- El temblor es un balanceo de todo el flan; el charco no responde.
- La flanera cambia de proporciones entre escenas (más ancha al verter el caramelo).

## Escenas
| # | Pantalla | Voz |
|---|---|---|
| 1 | Recetas de Navidad · Flan de huevo *sin agujeritos* · liso y cremoso | Flan de huevo casero: liso, cremoso y sin un solo agujerito. |
| 2 | Así no · Lleno *de agujeros* | Los agujeros salen por batir de más o por demasiado calor. |
| 3 | El caramelo · Hasta que esté *ámbar* · 100 g de azúcar | Primero, el caramelo: cien gramos de azúcar a fuego medio, hasta que esté ámbar, y al molde. |
| 4 | La mezcla · Remueve, *no batas* · 4 huevos · 100 g azúcar · ½ litro | Mezcla cuatro huevos con otros cien gramos de azúcar y medio litro de leche. Remueve suave, sin batir. |
| 5 | Al horno · Al baño *María* · 160 °C · 50 min | Al baño María, con agua caliente hasta media altura, y al horno: ciento sesenta grados, unos cincuenta minutos. |
| 6 | El truco · Que el agua *no hierva* | Que el agua no llegue a hervir: con calor suave, queda liso. |
| 7 | A la nevera · Mínimo 4 horas *de frío* | Deja que se temple y, a la nevera, cuatro horas como mínimo. |
| 8 | Desmoldar · Cuchillo, vuelta *y arriba* | Pasa un cuchillo por el borde, dale la vuelta y deja que caiga el caramelo. |
| 9 | Liso, brillante *y temblando* · el flan de siempre | Liso, brillante y temblando: el flan de siempre. |

## Fuentes (copiadas de `recetas/n04_flan_huevo/notas.md`, donde se abrieron y leyeron; aquí no se han vuelto a abrir)
1. Directo al Paladar, sin agujeritos: https://www.directoalpaladar.com/postres/como-conseguir-flan-casero-agujeritos-super-cremoso-suave — baño María a no más de 180 ºC, «mucho mejor si es a 150º-160ºC»; con más calor la mezcla casi hierve y salen burbujas; mezclar sin generar aire; nevera, idealmente 24 horas.
2. Directo al Paladar, flan tradicional: https://www.directoalpaladar.com/postres/mejor-receta-flan-huevo-tradicional-trucos-salga-perfecto — 500 ml, 3 huevos, 125 g de azúcar; «si batimos incorporamos aire y si incorporamos aire salen agujeros»; que el agua «no hierve a borbotones»; colador fino; 180 ºC, 25-30 min en flaneras pequeñas.
3. Guía Infantil: https://www.guiainfantil.com/recetas/postres-y-dulces-para-ninos/flanes/flan-de-huevo-casero-al-estilo-tradicional/ — 500 ml, 4 huevos, 100 g de azúcar (y 75 g para el caramelo); 200 ºC, una hora.
4. El Español (Cocinillas): https://www.elespanol.com/cocinillas/recetas/postres/20231213/receta-infalible-flan-huevo-casero-clasico-nunca-falla/1003266723296_30.amp.html — 750 g de leche, 6 huevos, 125 g de azúcar; caramelo con 100 g.
5. A24: https://www.a24.com/trends/flan-casero-huevo-la-irresistible-receta-paulina-cocina-hacer-casa-n1608257 — 500 cc, 5 huevos, 100 g de azúcar; caramelo con 100-200 g a fuego medio; 160 °C, unos 45 min; sin batir en exceso; cuchillo por el borde.
6. El Sol: https://www.elsol.com.ar/recetas/flan-casero-el-clasico-infaltable-que-nunca-falla/ — 160-170 °C, unos 50 min; al menos 4 horas de nevera; no batir fuerte evita los agujeritos.
7. Merca2: https://www.merca2.es/2025/06/09/arte-flan-casero-receta-huevo-vainilla-ensenamos-secretos-2199571/3/ — 160-170 °C, 50-70 min; nevera 4-6 horas como mínimo; bordes firmes y centro que tiembla.
8. El Cronista: https://www.cronista.com/espana/viajes-recetas/como-preparar-flan-de-huevo-en-casa-una-receta-sencilla-y-deliciosa — 500 ml, 5 huevos; 160 º, 40 min.

De dónde sale cada cifra: 4 huevos por ½ litro (3, y la misma proporción en 4) · 100 g de azúcar en el flan (3 y 5) · 100 g para el caramelo (4 y 5) · 160 °C (1, 5, 6, 7 y 8) · unos 50 min (6 y 7; 5 da 45) · 4 horas (6 y 7).
El porqué: no batir (1, 2, 5, 6 y 7); calor suave y agua sin hervir (1 y 2; 7 para no pasarse de cocción).

## Lo que no está contrastado
- Ninguna fuente da la receta entera con estas cifras juntas: las cantidades son de unas y la temperatura y el tiempo, de otras. La 3 hornea a 200 ºC.
- Hay fuentes que piden 24 horas de nevera (1 y 2) y una que se conforma con 1 hora (3). «Mínimo 4 horas» está en 6 y 7; el pie recomienda de un día para otro.
- La 5 recoge la receta de una cocinera conocida: no se nombra a nadie y las cifras usadas están también en otras fuentes. Una búsqueda devolvió otra de OKDiario atribuida a una cocinera de televisión: no se ha usado.
- El aviso del caramelo en el pie es de sentido común, no de una fuente concreta.
- El vídeo no se ha escuchado, solo medido.
