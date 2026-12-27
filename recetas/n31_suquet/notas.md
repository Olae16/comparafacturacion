# Suquet de pescado · n31, reel del feed (formato LARGO con más gancho)

variación: 4 · pregunta de gancho · petición: GUARDAR · arranque_zoom: SÍ

Una variación y una petición. «Guárdalo para Año Nuevo» sale una sola vez, en voz y en pantalla, en el cierre; el pie no lleva fecha ni petición.
Distintivo «Recetas de Navidad», sin número. Sin nombres de chefs ni de restaurantes.

## Las imágenes son 3D propio (como en n30_uvas)
Modeladas y calculadas en local con Blender/Cycles (gratis, sin servicios de pago ni IA de imagen) y montadas en el motor de siempre (`custom.js`) con
los rótulos y subtítulos habituales. **El acabado no es el del dibujo plano de los modelos (n26, n29, día 20)**: lo elegí porque las lascas, el brillo del
caldo y el barro no llegaban al nivel pedido en SVG. Es lo primero que conviene mirar. De n30 solo se reutiliza `lib.py` (utilidades: cámara,
luces, fondo); cazuela, caldo, rape, patatas, picada, barca y demás son nuevos. Para rehacerlo: `3d/render_todo.sh`, `3d/montar.py` y `plantilla/build.py`.

## Resultado
- `n31_suquet.mp4`: **86,3 s**, 1080×1920, 30 fps, H.264 + AAC. **222 palabras**, 15 escenas; voz desde 0,0 s.
- Audio: **−14,1 LUFS** integrados, **pico real −1,9 dBTP**. Música `plantilla/music.py` (pluck, 96 bpm, −3 semitonos), volumen 0,20, sin contrabajo ni bombo.
- `build.py` solo daba graves −7,6 dB (no cumplía); con `remezclar_voz.py . -4 200` (copia de n29) queda:
  `n31_suquet.mp4 {"margen_db": 19.9, "graves_db": -10.4, "cumple": true}`
- `control_cifras.py`:
  ```
  == n31_suquet
    4. pantalla: 4 persona, 800 g | voz: 4, 800 g
    5. pantalla: 1, 2, 2 | voz: 2, 2
    6. pantalla: 4 | voz: 4
    7. pantalla: 20 min, 600 ml | voz: 600 ml, 20 min
    8. pantalla: 30 g, 2 | voz: 30 g, 2
    11. pantalla: 5 min | voz: 5 min
    aviso · escena 5: sin unidad, pantalla 1, 2 y voz 2
    → cumple
  ```
  El aviso de la escena 5 es «1 cebolla» en pantalla y «una cebolla» en la voz: es lo mismo. A ojo, en los dibujos: relojes «20 min» y «5 min»; 1 cebolla, 2 ajos y
  2 tomates en la tabla; 4 patatas; 2 ajos en el mortero. Los 800 g y los 30 g no se pesan en pantalla.
- ElevenLabs: Laura López, **1.424 caracteres** (1.189 en la primera pasada, con `--voz-seca` antes; 235 más al separar la escena de la barca y añadir «Y aquí está la pista»). Límite 1.700.

## El plato
Dos propuestas (`control/plato_a.png`, `control/plato_b.png` y sus versiones a 150 px):
- **A · cazuela en tres cuartos alto**: se ve toda la boca llena de guiso, y la cuchara sale hacia la derecha con el trozo que se abre.
- **B · cazuela más baja**, casi a la altura de la mesa, con la cuchara de lado.
- **Ganó la A**: se ven a la vez el caldo, la patata, la picada y siete trozos de rape; en la B la pared de barro ocupa media cazuela y el guiso queda en una franja.
- Rehecho varias veces antes de animar: las lascas parecían gambas o empanadillas; después, trozos lisos como mozzarella; el caldo salía rosado y
  la carne, gris. Quedó con dos bloques de carne y cinco láminas finas de borde roto entre ellos, teñidos de caldo.

Lista de comprobación:
- Volumen y sombras, tres cuartos: luz real, sombra de la cazuela en la mesa. ✔
- Brillos: caldo, ojos de aceite, cuchara, borde vidriado del barro. ✔
- Textura: lascas y fibras del rape, caras rotas de la patata, migas de almendra. ✔
- Interior a la vista: el trozo de la cuchara se abre en lascas desde el fotograma 0. ✔
- Caliente: vapor, borboteo y gotas que caen de la cuchara. ✔
- Contraste: anaranjado y blanco sobre azul de mar, su complementario. ✔
- Ancho: la boca de la cazuela mide ≈ 84 % de 1080; con las asas, ≈ 97 %, sin tocar los bordes. ✔
- ¿Me lo comería?: sí. Punto débil: a 150 px se lee «guiso de pescado blanco en cazuela», pero no que sea rape en concreto.
- El mismo plato en el arranque y en el cierre. Nada copiado de día 19, extra21 ni extra23.

## Arranque
- **Fotograma 0** (`arranque.png`; `miniatura.png`, sin textos): la cazuela llena, el caldo moviéndose y la cuchara levantando un trozo de rape abierto en lascas, con patata, picada y perejil.
- Acercamiento de cámara y lascas que se separan desde el primer fotograma. **Primer corte a 1,4 s**, al primer plano del trozo que se abre.
- Diferencia media de luminancia: 13,2 (0→1), 59,9 (1→2), 65,8 (0→2).
- La pregunta se dice entera antes de 2,2 s. El error, de 4,1 a 10,2 s: dice que se trata el pescado como una patata, sin explicar todavía el porqué.
- Segundo gancho en dos tiempos: «Y aquí está la pista» a 40,4 s (47 %) y «Y ahora sí: ¿por qué se deshace?» a 55,2 s (64 %), justo antes del paso clave. Este último cae **más tarde de la mitad**,
  porque la picada va antes que el pescado y la respuesta no podía adelantarse.

## Escenas
| # | s | Pantalla | Voz |
|---|---|---|---|
| 1 | 0.0 | ¿Por qué se te deshace el pescado? | ¿Por qué se te deshace el pescado en el guiso? En este suquet queda entero. |
| 2 | 4.1 | Tratarlo como una patata | El error: tratar el pescado igual que la patata. Acaba hecho migas en el caldo. |
| 3 | 10.2 | Guiso marinero de la costa catalana | El suquet es un guiso marinero de la costa catalana. |
| 4 | 13.7 | Rape, que es firme · 4 personas · 800 g | Para cuatro: ochocientos gramos de rape, en trozos grandes. |
| 5 | 18.5 | Cebolla, ajo y tomate · 1 cebolla · 2 ajos · 2 tomates | Primero, el sofrito: una cebolla, dos ajos y dos tomates rallados, sin prisa, hasta que parezca una pasta. |
| 6 | 26.2 | Chascada, no cortada · 4 patatas medianas | Cuatro patatas, chascadas: clavas el cuchillo y rompes. Sueltan almidón, y el caldo engorda solo. |
| 7 | 33.6 | 20 min ella sola · 600 ml de caldo de pescado | Cubre con seiscientos mililitros de caldo de pescado, y veinte minutos a fuego suave. La patata, sola. Y aquí está la pista. |
| 8 | 42.1 | Al mortero, y a majar · 30 g de almendra · 2 ajos | Mientras, la picada: un majado de treinta gramos de almendra tostada, dos ajos, pan frito y perejil. |
| 9 | 50.0 | Espesa y da sabor | Aclárala con un poco de caldo, y a la cazuela: espesa el guiso y le da sabor. |
| 10 | 55.2 | Y ahora sí: ¿por qué se deshace? | Y ahora sí: ¿por qué se deshace? |
| 11 | 57.9 | 5 min y al final · con la patata ya tierna | Porque necesita mucho menos tiempo que la patata. El rape va al final, con la patata ya tierna: cinco minutos. |
| 12 | 64.8 | Mueve la cazuela, no el pescado | Y desde ahí, guarda la cuchara. Coge la cazuela por las asas y muévela en vaivén. |
| 13 | 70.4 | Blanco y en lascas | Está cuando se ve blanco y se abre en lascas jugosas. Si te pasas, queda seco. |
| 14 | 75.9 | Reposo y perejil · unos minutos, con el fuego apagado | Apaga el fuego, deja que repose unos minutos, y perejil por encima. |
| 15 | 80.5 | Suquet, y el pescado entero · Guárdalo para Año Nuevo | Suquet, con el pescado entero, y pan para mojar. Guárdalo para Año Nuevo. |

## Fuentes (abiertas y leídas)
1. GAN-BCN, «Suquet (guiso) de rape» (PDF, 4 personas): 1 kg de rape, **4 patatas medianas**, 3 tomates rallados, **600 ml de caldo**, 4 ajos (**2 en el sofrito y 2 en la picada**),
   pan, **30 g de almendra tostada**, pimentón; patata «mal cortada» para que suelte almidón y espese; 20–25 min; picada a los 15 min y **el rape al final, cuando la patata ya se ha cocido**;
   el pescado «no tardará más de cuatro minutos, si se cocina más quedará seco». https://cursos.gan-bcn.com/cursosonline/admin/publics/upload/contenido/pdf_154481633695339.pdf
2. Directo al Paladar, «Receta de suquet de pescado»: 2 tomates, 1 cebolleta, 2 ajos, 3 patatas, 50 g de almendras, pan; patata 15 min y pescado otros 5–10; el caldo queda «espeso y bien ligado»
   por la picada y el almidón. https://www.directoalpaladar.com/recetario/suquet-de-peix-receta-de-suquet-de-pescado (la repite El Español: https://www.elespanol.com/valencia/oci/20250312/plato-tipico-comunitat-valenciana-no-come-resto-espana-guiso-sabroso-rico-proteinas-trt/1003722677702_30.html)
3. Official Press, «Suquet de rape» (4 personas): **800 g de rape, 600 ml de caldo, 4 patatas medianas, 1 cebolla**, pan frito; patatas chascadas para espesar; pescado al final, 6 min
   (10 como máximo si es muy grueso); «dejar reposar unos minutos». https://officialpress.es/suquet-de-rape/
4. Público, «Suquet de caballa»: patata unos **20 min**, pescado **5 min** y calor residual; mover desde las asas y vigilar «no romper las patatas y pescado». https://www.publico.es/culturas/recetas/receta-suquet-caballa.html
5. El Español, guiso de pescado con patatas: el pescado al final; «mover la cazuela en lugar de tocar directamente el pescado ayuda a mantener las rodajas intactas». https://www.elespanol.com/mujer/estilo-vida/20260403/isabel-cocinera-mejor-guiso-pescado-patatas-no-hace-solo-tomate-clave-buen-caldo-vino-blanco/1003744186248_30.html
6. Directo al Paladar, suquet con cerveza: sofrito hasta que sea «prácticamente una pasta»; picada de ajo, perejil y almendra «para que engorde». https://www.directoalpaladar.com/sabormahou/receta-de-suquet-de-pescado-y-cerveza-mahou-el-placer-de-los-guisos
7. Directo al Paladar, técnicas de pescado: en los guisos el pescado se añade al final «para evitar que se hagan demasiado». https://www.directoalpaladar.com/2009/02/08-como-cocinar-pescados-y-mariscos-tecnicas-de-cocina
8. El Cronista: 30 g de almendras; merluza, rape o congrio; patatas cocidas y después el pescado. https://www.cronista.com/espana/viajes-recetas/suquet-de-pescado-la-sencilla-receta-para-cocinar-este-riquisimo-plato-tradicional-catalan

## Lo que no pude confirmar, y cómo quedó
- **Que el pescado se deshaga por pasarse de tiempo** no lo dice ninguna fuente con esas palabras. Lo que sostienen es que va al final para que no se haga de más (1, 3, 4, 7), que si se pasa queda **seco** (1) y que
  moviendo la cazuela las rodajas quedan **enteras** (5; en parte 4). La voz da las dos cosas: menos tiempo y no removerlo.
- **5 minutos** es un punto medio: 4 (1), 5 (4), 6 (3), 5–10 (2). El pie avisa de alargarlo si el trozo es grueso.
- **Tomates**: 2 (fuente 2) o 3 (fuente 1); se usan 2. **Pan**: la voz dice «pan frito» (3; la 1 lo da como lo tradicional).
- Origen: las fuentes lo dan como catalán y también valenciano y balear; la voz dice «de la costa catalana», como el encargo.
- Consejos del pie sin contrastar: la sustitución por dorada sale de la 2, y aplastar una patata para espesar, de la 4.
- Caprabo da error 403; Recetas de Rechupete no se encontró en la URL probada.
- Chefs: ninguna de las recetas usadas se atribuye a uno. Una búsqueda devolvió un guiso de salmón de una chef conocida: no se usa.

## Bordes y textos
- `control/bordes_cada_0.5s.jpg` y `control/bordes.txt`. En los primeros planos (gancho, «por qué se deshace» y «el punto») la cazuela, la cuchara y el tenedor salen del encuadre a propósito. En las demás tomas nada toca los lados.
- Medido a 10 fotogramas por segundo, ningún segundo del vídeo queda quieto.
- El subtítulo pisa la base de la cazuela, la quilla de la barca, la punta del mango del cuchillo y, en «el punto», un trozo de rape de delante; el que se abre queda libre.

## Archivos
Los del encargo, más `3d/` (escenas de Blender; `3d/clips/` son las secuencias sin rótulos) y `remezclar_voz.py`. `master.py` no hizo falta: el máster va dentro de `remezclar_voz.py`.
Para volver a montar sin repetir el 3D, extrae `3d/clips/<escena>.mp4` a `build/clips/<escena>/%04d.jpg`.
