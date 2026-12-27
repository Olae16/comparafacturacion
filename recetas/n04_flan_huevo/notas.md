# Flan de huevo sin agujeritos · n04, reel del feed (formato corto)

Tipo: CLÁSICO, sin variación y sin ninguna petición (ni en voz, ni en pantalla, ni en el pie). arranque_zoom: NO.

## Resultado
`n04_flan_huevo.mp4`: **48,0 s**, 1080×1920, 30 fps, 9 escenas, **122 palabras**. ElevenLabs: **666 caracteres** (Laura López, 0.45 / 0.3 / 1.1), sin regenerar tomas.
Música: `plantilla/music.py` (marimba, 96 bpm), volumen 0,20. **−14,2 LUFS, pico real −1,7 dBTP**.
Remezcla: `python3 remezclar_voz.py . -4 200 build/fin.mp4 -7` (incluye el máster del día 19).

medir_voz: `{"margen_db": 17.5, "graves_db": -9.2, "cumple": true}`

control_cifras:
```
== 
  3. pantalla: 100 g | voz: 100 g, 0.5
  4. pantalla: 0.5 l, 100 g, 4 | voz: 4, 100 g, 0.5 l
  5. pantalla: 50 min, 160 °C | voz: 0.5, 160 °C, 50 min
  7. pantalla: 4 h | voz: 4 h
  aviso · números en los dibujos (custom.js), míralos: 100 g, 160 °C, 50 min
  → cumple
```
El «0.5» de la voz en las escenas 3 y 5 es «fuego medio» y «media altura», no una cantidad. Los números del aviso son los de los subtítulos.
El único dibujo con cifra es el reloj de la nevera: avanza de 12 a 4, 4 horas. En el bol hay 4 yemas.

## El plato
- **A · el flan entero con una cucharada fuera** (`control/plato_a.png`): caramelo que baja y hace charco, el hueco de la cuchara y el bocado en alto.
- **B · el flan sin una cuña** (`control/plato_b.png`), sin cuchara y con la cámara más baja.
- **Ganó la A**: enseña a la vez el flan entero, el caramelo y el interior, y la cuchara explica que es blando; a 150 px se reconoce como flan. La B, más limpia pero más parecida a una tarta, es el segundo plano del gancho; la misma cuña, con agujeros, es el «así no».
- Rehecho antes de animar: el caramelo era naranja y opaco (ahora su color depende del grosor: dorado en el borde, ámbar oscuro donde se acumula); el flan tiraba a limón; el bocado parecía un queso de bola; la capa de arriba tenía rayas y después bultos; la base del plato parecía un pedestal.

Lista de comprobación:
- Volumen y sombras, tres cuartos: 3D propio con luz, sombra y oclusión calculadas. ✔
- Brillos: caramelo, borde del flan, interior húmedo y cuchara. ✔
- Textura: interior liso, con la pasada de la cuchara; capa de caramelo con grosor en el corte. ✔
- Interior a la vista: hueco, bocado y cuña. ✔
- Goteo: los goterones bajan y el charco crece. Es un postre frío: sin vapor, con destellos. ✔
- Contraste: amarillo y ámbar sobre loza blanca y fondo ciruela. Sin guarnición, a propósito. ✔
- Ancho: el plato ocupa ≈ 86 %; el mango sale por la derecha, a propósito. ✔
- 150 px (`arranque_150.png`): se reconocen flan, caramelo y cuchara. ✔
- ¿Me lo comería? Sí. El mismo modelo en el arranque y en el cierre.

## Arranque
Fotograma 0: el flan en tres cuartos con la cucharada ya fuera, el caramelo a medio bajar y el charco; «Flan de huevo *sin agujeritos*» y «liso y cremoso».
Sin acercamiento de cámara: tiembla el flan, sube la cuchara y baja el caramelo. Cortes a 0,95 s (cuña), 1,95 s (interior de cerca; la cámara solo gira) y hacia 3,3 s (cuchara).
Diferencia media de luminancia: 14,6 (0→1 s), 27,7 (1→2 s), 31,7 (0→2 s).
Bordes (`control/bordes.txt` y `control/bordes_cada_0.5s.jpg`): por los lados solo salen, a propósito, los mangos y el plato en el primer plano.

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

## Técnica
Trazador propio en C++ (`3d/flan.cpp`): motor (luz, ruido, cámara) de `n03_leche_frita`; flan, caramelo, flanera, agua, bol y baño María, nuevos.
`g++ -O3 -march=native -ffast-math -fopenmp 3d/flan.cpp -o build/flan`, `python3 3d/secuencias.py` (`build/` no se sube), `bash 3d/montar.sh`. `gen.py` escribe `receta.json`.

## Fuentes (abiertas y leídas)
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
