# Prueba «una duda»: el reel entero contesta a una pregunta

Lee ANTES, enteros, este fichero, tu encargo y `encargos/COMUN.md`. Manda tu encargo; luego este; luego COMUN.

Hasta ahora contamos un plato. Aquí NO: contestamos a algo que le ha pasado a cualquiera en su cocina. Quien lo vea tiene que pensar «eso me pasa a mí» en el primer segundo e irse sabiendo por qué pasa y cómo se evita. La receta completa va en el pie, no en el vídeo.

## Qué se ve
- **Fotograma 0:** los dos resultados juntos y grandes, el bueno y el malo, distinguibles a 150 px sin leer nada. La acción ya ha empezado y antes de 1 s pasa algo (se abre, se rompe, se escapa el relleno). Los dos son comida de verdad y reconocible; el bueno apetece.
- **Título grande = la pregunta.** El plato, en la píldora de debajo.
- **Nada más escrito encima:** sin «así no / así sí», sin «3 errores», sin aspas ni vistos, sin insignias, sin lista final, sin «Recetas de Navidad». Solo título, píldora, la cifra que haga falta en su escena y los subtítulos de siempre.
- SIN petición de ningún tipo en voz, pantalla ni pie. SIN acercamiento de cámara, lupas ni recuadros.
- **Dibujo plano**, el de `recetas/extra20_pure_robuchon/`, `recetas/dia18_patatas_hasselback/` y las versiones A de la prueba del dibujo: `recetas/d1_costillas_a/` y `recetas/d2_pollo_asado_a/`. Formas grandes y limpias, contorno, pocos colores, brillos con forma. Sin textura por todas partes. Mismo color de fondo, letra y aire que nuestros reels. Nada en 3D.

## Qué se cuenta (30–45 s, 80–115 palabras, máximo 900 caracteres de ElevenLabs EN TOTAL)
1. La pregunta (hasta 3 s). La primera frase de la voz es la misma pregunta o la termina.
2. Por qué pasa: UNA causa principal, enseñada con el dibujo (un corte que deje ver qué ocurre dentro). Si hay una segunda, en una frase.
3. Cómo se evita: dos o tres gestos, cada uno con su señal o su cifra.
4. Qué hacer si ya te ha pasado, si las fuentes lo dicen. Una frase.
5. Cierre con el bueno: el corte, el interior. Se acaba ahí.
Habla de tú, frases cortas, sin tecnicismos.

## Fuentes y verdad
- La causa y cada cifra, con DOS fuentes publicadas e independientes, abiertas de verdad. Si las fuentes discuten, dilo («depende de…») o busca otra causa. No afirmes que la hemos cocinado ni probado.
- No busques vídeos ni cuentas que traten la misma duda: todo sale de recetas publicadas y de nuestro dibujo.
- Seguridad: aceite caliente, huevo, enfriado. Lo que toque, en pantalla o voz, y en el pie.

## Pie (`pie.txt`)
Primera línea: la pregunta y media respuesta. Después: el porqué en dos líneas, la receta completa (cantidades, pasos, tiempos), conservación y alérgenos. Hasta 5 etiquetas. Máximo 2.000 caracteres. Sin fechas. Cifras iguales en pantalla, voz y pie (`control_cifras.py` tiene que dar «cumple»; para pasarlo, copia `pie.txt` como `publicacion.md` en una carpeta temporal).

## Entrega
Carpeta con el mp4 de su nombre, `receta.json`, `custom.css`, `custom.js`, `voz/`, `arranque.png`, `arranque_150.png`, `pie.txt`, `notas.md` (fuentes, causa elegida y por qué, dudas) y `control/tira.png` a 0, 0.5, 1, 2, 3 s y cada 4 s. medir_voz y control_cifras pasados. Mira tú los fotogramas antes de entregar.
Un solo mensaje al terminar: commit, duración, LUFS y pico, caracteres, y qué es lo más flojo.
