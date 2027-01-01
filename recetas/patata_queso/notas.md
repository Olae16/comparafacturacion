# El puré que hace hilos · aligot (prueba «plato de tirón»)

## Resultado
- `patata_queso.mp4`: **45,0 s**, 1080×1920, 30 fps, 9 escenas, **120 palabras** (el tope del encargo). Voz desde 0,0 s.
- **−14,1 LUFS, pico real −1,9 dBTP**. `medir_voz.py`: margen 23,6 dB, graves −9,3 dB, **cumple**.
- `control_cifras.py`: **cumple** (con `pie.txt` copiado como `publicacion.md` en una carpeta temporal).
- ElevenLabs: **649 caracteres**, una sola pasada, Laura López.
- Movimiento medido: entre un fotograma y el de 1 s después cambia siempre al menos el 5,9 % de la imagen.
- Sin petición, aspas, lupas, acercamiento de cámara ni nombres de cocineros.

## Fuentes (abiertas y leídas)
1. e-Santé: https://www.e-sante.fr/aligot-maison-les-secrets-pour-le-faire-filer-et-la-recette-pas-a-pas/actualite/615090
2. Turismo de Occitania: https://www.tourisme-occitanie.com/loisirs/local-et-gourmand/produits-locaux/carnet-de-recettes-doccitanie/la-recette-de-laligot/
3. ¡Hola!: https://www.hola.com/cocina/noticias/20210224618970/aligot-pure-patatas-queso-receta-francia/
4. Tasting Table: https://tastingtable.com/1305073/best-cheese-pommes-aligot-what-to-do-when-you-cant-find-it
5. Directo al Paladar: https://www.directoalpaladar.com/recetas-de-salsas-y-guarniciones/aligot-receta-sabrosisimo-pure-patatas-queso-frances
6. Le Bonbon: https://www.lebonbon.fr/paris/recette/technique-infaillible-aligot-parfait/ (lleva el nombre de un cocinero: solo para contrastar)
7. Canal 26: https://www.canal26.com/general/2026/07/10/que-es-el-aligot-de-francia-y-como-preparar-este-plato-de-papa-y-queso-en-5-pasos/

| Dato | Qué dicen | Qué usamos |
|---|---|---|
| Patata | bintje (2), «de puré» (1) | harinosa, de puré |
| Proporción | 1 kg / 400 g queso / 200 g nata (1); 1,2 kg / 500 / 200 (2); 400 / 200 / 75 (5) | 1 kg / 400 g / 200 g |
| Mantequilla | no hace falta (1), no lleva (2); 25 g por 400 g de patata (5), 50 g por kilo (7) | fuera del vídeo; en el pie, optativa, unos 50 g |
| Ajo | cocido con la patata: 1–2 (1), 2 (2) | 2, cocidos |
| Cambio de queso | mitad gruyer y mitad mozzarella (3 y 4) | igual: 200 g + 200 g |
| Punto | cinta al levantar la cuchara (1); hilos largos con la cuchara (7) | «hasta que caiga de la cuchara en una cinta» |
| Mismo sentido | 2 y 6 | sí |
| Fallo | demasiado calor: se separa la grasa y pierde elasticidad (1); no pasar de 70 °C (2) | «si te pasas de fuego…» |
| Batidora | textura pegajosa (1) | sí; con UNA fuente aquí |

## Dudas y decisiones
- **«Se despega del cazo» NO está en el vídeo.** El encargo lo pedía como señal, pero no aparece en ninguna de las recetas que abrí. Uso la cinta, que sí está publicada.
- La fuente 1 avisa de que la mozzarella no iguala el sabor ni la textura de la tomme: el pie lo dice.
- **Discrepancia:** la 4 dice que al aligot no le perjudica el robot; la 1 desaconseja la batidora. Me quedo con la prudente.
- El queso va a puñados (4 y 7: poco a poco). La 2 lo echa fuera del fuego; la 1, a fuego suave. Uso fuego suave.
- Conservación (2 horas, 48 horas): solo la fuente 1, que cita fuentes oficiales.
- La voz dice «aligó» y «tom», como suenan; en pantalla, «aligot» y «tomme».
- El dibujo del gruyer lleva agujeros para que se reconozca; el suizo casi no tiene.

## Plato
- **A** (`control/plato_a.png`): cazo entero en tres cuartos, con patatas y queso en la mesa. **Ganó**: se lee patata + queso sin texto y a 150 px. Es el fotograma 0.
- **B** (`control/plato_b.png`): el mismo gesto más cerca y desde el otro lado. Es el segundo plano del gancho (corte en 1,6 s).
- Volumen y sombra: sí, pliegues y lado en sombra. Brillos con forma: sí, bajan con el queso. Textura: ondas pesadas. Interior: agujeros que se abren al estirar. Vapor: sí. Contraste: amarillo sobre rojo y azul. Ancho: 91 %.
- Corregido: en la primera versión los agujeros de la cortina dibujaban una cara (dos ojos y una boca).

## Lo más flojo
1. La cortina es muy limpia y simétrica; de cerca recuerda un poco a tela o a fondue.
2. En los pasos (1 kg, 200 g, 400 g) el cazo se repite desde el mismo ángulo.
3. Dura 45,0 s, justo en el tope.

Rehacer: `sh montar.sh && node render.cjs 4 && sh final.sh`. Cortina e hilos: `src/2_dibujo.js`; pasos: `src/5_pasos.js`.
