# Muslos de pollo en freidora de aire · p5 (reel de PRUEBA)

variación: CLÁSICO corto · sin petición · sin distintivo de Navidad · sin escena «así no» · arranque_zoom: SÍ

- Pieza: **jamoncito** con hueso y piel, unos 120 g. Se llama «muslos» en el título porque es como se busca; la escena 2 dice la pieza exacta.
- Toda la imagen es dibujo propio en canvas 2D (`src/a_utiles.js` pincel de volumen y pollo, `src/b_plato.js` plato, `src/c_escenas.js` escenas). Ni Blender, ni trazador, ni modelos 3D, ni imágenes externas.
- No se ha mirado ni reutilizado nada de `recetas/plato_pollo_ajillo/`.
- Rehacer: `sh montar.sh`, `python3 datos.py`, `node render.cjs 4`, `sh final.sh`, `node control.cjs`.

## Resultado
- `plato_pollo_freidora.mp4`: **46,8 s**, 1080×1920, 30 fps, 9 escenas, **118 palabras**; voz (Laura López) desde 0,0 s.
- Audio: **−14,1 LUFS**, **pico real −1,8 dBTP**. `medir_voz.py`: `{"margen_db": 16.9, "graves_db": -9.0, "cumple": true}`
- ElevenLabs: **645 caracteres** (`--voz-seca` pasada antes).
- `control_cifras.py` → **cumple**. Aviso revisado a ojo: las cifras de los dibujos son 120 g (báscula), 200 °C y 25 min (freidora) y 74 °C (termómetro), las mismas que en voz, subtítulos y pie.

## El plato
- **A · tres jamoncitos en el plato y un tenedor que arranca un bocado del de delante** (`control/plato_a.png`). **B · un solo jamoncito enorme, abierto hasta el hueso, con limón** (`control/plato_b.png`).
- **Ganó la A** para el fotograma 0: la silueta de los huesos en V se reconoce como pollo a 150 px, y enseña a la vez piel, hebras, jugo y movimiento. La B, más cerca y con el hueso a la vista, es el tercer plano del gancho, la escena del punto y el principio del cierre.
- Rehecho antes de animar: las ampollas parecían bolas, el borde de la carne parecía corteza de árbol, el hueso una tabla, las patatas almendras, las hebras fideos, y la carne tiraba a rosada (ahora crema: aquí no puede haber nada rosa).

Lista de comprobación:
- Volumen y sombras, tres cuartos: luz de arriba a la izquierda en todas las piezas; sombra de contacto en plato, tabla y cesta. ✔
- Brillos: grasa en la piel, regueros de jugo, limón, metal del tenedor. ✔
- Textura: ampollas, zonas tostadas, motas de pimienta y pimentón, poros en la piel cruda, haces de fibra en la carne. ✔
- Interior a la vista: el hueco y el bocado (A), la carne hasta el hueso (B). ✔
- Vapor y goteo. ✔
- Contraste: dorado sobre verde botella, loza blanca con filete azul, limón, patata y perejil. ✔
- Ancho: el plato ocupa ≈ 89 % de 1080 en el fotograma 0; el pollo, ≈ 85 %. ✔
- A 150 px: se lee pollo asado; ni madera, ni pan, ni barro. ✔
- ¿Me lo comería? Sí.

## Arranque
Fotograma 0: tres jamoncitos dorados con patatas y limón, el tenedor ya separando el bocado, hebras blancas y regueros de jugo, vapor y el título. Acercamiento de 0 a 1,1 s mientras el bocado sube; corte a la freidora con el pollo dorándose dentro (1,1 s); corte al jamoncito grande con limón exprimido (≈ 2,7 s).

## Escenas
| # | Pantalla | Voz |
|---|---|---|
| 1 | Muslos de pollo *en freidora de aire* · piel crujiente, carne jugosa | Muslos de pollo en la freidora de aire: la piel cruje y la carne queda jugosa. |
| 2 | La pieza · Jamoncitos, *con hueso y piel* · unos 120 g cada uno | Compra jamoncitos, con hueso y piel, de unos ciento veinte gramos. |
| 3 | El truco · Bien secos, *piel más dorada* · con papel de cocina | El truco: sécalos muy bien con papel. Con la piel seca se doran mejor. |
| 4 | El adobo · Para 4 *jamoncitos* · 1 cucharada · aceite de oliva · 1 cucharadita · pimentón · 1 cucharadita · ajo en polvo | Para cuatro: una cucharada de aceite, una cucharadita de pimentón, otra de ajo en polvo, sal y pimienta. |
| 5 | A la cesta · Con espacio, *sin amontonar* · que pase el aire | A la cesta, sin amontonar: el aire tiene que pasar entre ellos. |
| 6 | La cocción · 200 °C, *25 minutos* | Doscientos grados, veinticinco minutos. Y a mitad, dales la vuelta. |
| 7 | El punto · Nada rosa *junto al hueso* | Pincha junto al hueso: nada rosa y el jugo claro. Con termómetro, setenta y cuatro grados. |
| 8 | Ojo · Mira el punto *y ajusta* | Cada freidora es distinta: mira el punto y ajusta. |
| 9 | Cruje por fuera, *jugoso por dentro* · 2 minutos de reposo y limón | Dos minutos de reposo, un chorrito de limón, y a la mesa. |

## Fuentes (abiertas y leídas)
**200 °C y 25 minutos, dando la vuelta a mitad**
1. Coren, jamoncitos en freidora de aire: https://www.coren.es/recetas/jamoncitos-pollo-boniato-freidora-aire/ — 200 º, alrededor de 25 minutos, vuelta a la mitad.
2. Chef Airfryer, jamoncitos: https://chefairfryer.es/jamoncitos-pollo-freidora-de-aire/ — 200 °C, 25-30 minutos, vuelta a mitad; 4 jamoncitos, 1 cucharada de aceite; secar bien.
3. Paulina Cocina, muslos: https://www.paulinacocina.net/muslos-de-pollo-en-freidora-de-aire/ — 200 °C, 20-25 minutos; para 4, 1 cucharadita de pimentón y 1 de ajo en polvo; 74 °C; 2 minutos de reposo.
4. Xataka Home: https://www.xatakahome.com/hogar/pollo-carnes-saludables-esta-mejor-parte-para-prepararlo-tu-freidora-aire — jamoncitos, 20-25 minutos a 190-200 °C.
5. Just Recipes, jamoncitos: https://justrecipes.net/es/recetas/air-fryer-chicken-drumsticks/ — 200 °C, 10 + 10-15 minutos; secar para que la piel se dore; jugos claros.
- No coinciden: Directo al Paladar (https://www.directoalpaladar.com/recetas-de-carnes-y-aves/como-hacer-pollo-tierno-crujiente-freidora-aire) da 20 min a 180 y 5 a 200; OCU (https://www.ocu.org/-/media/ocu/marketing/pdfs/recetafreidora2.pdf), 180 °C y 20 min tras precalentar a 200; PequeRecetas (muslo entero, más grande), 20 + 12 min a 200.

**Secar para que se dore**: fuentes 2 y 5, PequeRecetas (https://www.pequerecetas.com/receta/muslos-de-pollo-en-freidora-de-aire/) y Directo al Paladar.
**No amontonar**: OCU, Paulina Cocina, PequeRecetas, Directo al Paladar. Paulina Cocina propone dos tandas.
**Cada freidora es distinta**: Paulina Cocina (varía con el tamaño y el modelo) y OCU (temperaturas orientativas, seguir al fabricante).
**El punto**: BM Editores (https://bmeditores.mx/avicultura/coccion-correcta-para-garantizar-comidas-seguras/) — 74 °C en el centro de la parte más gruesa sin tocar hueso, jugos transparentes, nada rosado cerca del hueso; 74 °C también en Paulina Cocina y El Español (https://www.elespanol.com/ciencia/20261005/santiago-experto-salmonela-pollo-puede-infectarse-bacteria-no-laves-nunca/1003744401349_0.html), que cita a la AESAN: 70 °C o más durante al menos un minuto. Se usa la cifra más exigente.
**No lavar el pollo** (solo en el pie): Consumer (https://www.consumer.es/seguridad-alimentaria/lavar-pollo-crudo-riesgo-salud.html).

## Lo que no está contrastado
- **Los 120 g por pieza**: el encargo pide un peso aproximado y ninguna de las fuentes abiertas lo da. Es una estimación; por eso se dice «unos», y el pie avisa de que los más grandes necesitan más tiempo.
- La web de la AESAN no se dejó abrir: su cifra es de segunda mano, por El Español.
- Precalentar: lo dicen OCU, Paulina Cocina y PequeRecetas con minutos distintos (3 a 5); el pie solo dice «con la freidora ya caliente» y el vídeo no lo menciona.
- El adobo es una mezcla de las fuentes 2 (aceite) y 3 (pimentón y ajo). Las demás varían.
- Directo al Paladar tiene un truco para ver el punto atribuido a un chef en su titular: no se nombra; la señal usada sale de BM Editores.
- Limón, patatas y perejil del plato son guarnición: el perejil es solo adorno del dibujo.

## Lo más flojo
- El papel de cocina no se empapa al pasar.
- La vuelta en la cesta es un salto con cambio de color, no un giro real.
- Las hebras del bocado recuerdan un poco a fideos si se congela la imagen.
- **No he podido escuchar el audio**: solo hay medidas.
