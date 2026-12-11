# Recetas de Navidad · Puré de patatas de Robuchon (alternativa sin estrellas): «El puré de Joël Robuchon»

## Texto para la publicación

El puré que hizo famoso a Joël Robuchon 🥔🧈
250 g de mantequilla por kilo. Él mismo decía que se lo debía todo a este puré.

📝 INGREDIENTES (6 personas, de guarnición)
• 1 kg de patatas del mismo tamaño (él usaba ratte, pequeña y de carne firme)
• 250 g de mantequilla muy fría, en dados
• 250 ml de leche entera (de 200 a 300, según la textura)
• Sal gruesa: 10 g por litro de agua

👩‍🍳 PASO A PASO
1. Lava las patatas sin pelarlas y cúbrelas de agua fría (2–3 cm por encima), con la sal.
2. Cuécelas a fuego suave unos 25 min: están cuando el cuchillo entra y la patata se suelta sola.
3. Pélalas aún calientes y pásalas por el pasapurés, con el disco más fino.
4. Vuelve a poner la pulpa en el cazo, a fuego medio, y sécala unos 5 min, removiendo con una espátula.
5. Mientras, lleva la leche a ebullición en otro cazo con un fondo de agua (así no se pega).
6. A fuego suave, añade la mantequilla fría poco a poco, removiendo con energía.
7. Incorpora la leche caliente a chorritos: primero con la espátula y al final con varillas.
8. Para que quede de seda, pásalo por un colador fino. Prueba de sal y sirve enseguida.

💡 LOS PORQUÉS
• Con piel, la patata chupa menos agua.
• Nada de batidora: deja el puré pegajoso, como chicle. Pasapurés siempre.
• Secar la pulpa le quita agua y luego admite más mantequilla.
• Mantequilla fría y de poco en poco: se integra sin cortarse y el puré queda cremoso y brillante.

🥄 VERSIÓN MÁS LIGERA (ya no es la de Robuchon)
Con 100–125 g de mantequilla por kilo y la leche que pida, sale un puré muy bueno, pero menos untuoso. La receta original es la de 250 g.

📜 Robuchon (1945–2018) lo dijo así: «Este puré hizo mi reputación. Se lo debo todo». Se servía en sus restaurantes de todo el mundo.

📲 Mándaselo a quien hace el puré en casa

🔖 Guarda la receta · Esta noche, día 20 de 24 recetas de Navidad.
#pure #puredepatatas #robuchon #recetasdenavidad #navidad

## Primer comentario

¿Te atreves con los 250 g de mantequilla o haces la versión ligera? 👇

## Notas de producción (no publicar)

- **Qué es:** alternativa SIN estrellas al reel `extra20_pure_robuchon.mp4`, pedida porque la regla del gancho Michelin exigía
  comprobarlo en guide.michelin.com y no se pudo abrir (202 vacío / 403). El dueño elige cuál publica. Vídeo:
  `extra20_pure_robuchon_sin_estrellas.mp4`. Fuentes de trabajo en `sin_estrellas/` (receta.json, custom.js, custom.css,
  master.py, voz/). La versión con estrellas no se ha tocado.
- **Gancho:** pantalla «El puré de Joël Robuchon» + píldora «250 g de mantequilla por kilo»; voz «El puré que hizo famoso a Joël
  Robuchon». Ni «Michelin», ni «estrellas», ni «32» en vídeo ni en pie.
- **Escena 2 (sustituye a «32 estrellas: récord»):** «Su firma · El plato que le dio la fama · «Se lo debo todo», decía»; voz
  «Él mismo decía que se lo debía todo a este puré. Y su secreto es la mantequilla.» Fuentes de la cita: The Irish Times
  (Reuters): «These mashed potatoes, it's true, made my reputation. I owe everything to these mashed potatoes»
  (https://www.irishtimes.com/life-and-style/food-and-drink/france-s-chef-of-the-century-joel-robuchon-dies-age-73-1.3587768) y
  Le Temps: «Je lui dois tout à cette purée… Elle a fait ma réputation» (https://www.letemps.ch/gastronomie-vin/puree-histoire).
  Que el puré se sirviera en todos sus restaurantes: Fine Dining Lovers. «El más famoso del mundo» NO se usa: solo lo dice
  Tasting Table citando a Food52, fuente de segunda mano.
- **Receta y resto de fuentes:** iguales que en `publicacion.md` (RTBF, Fine Dining Lovers, Purepeople, Demotivateur, Le Temps),
  con las mismas salvedades (5 min de secado solo en FDL; 6 raciones solo en Purepeople; porqués generales señalados).
- **Voz:** Laura López, mismos ajustes (`stability` 0.45, `style` 0.3, `speed` 1.1). Solo se regeneraron las frases 1 y 2:
  **120 caracteres de ElevenLabs.** Las escenas 3–10 reutilizan los clips de la versión con estrellas (mismo texto; en sus
  `.json` solo se actualizó la clave de caché, porque cambia el contexto previo de la escena 3). Silencios finales de los dos
  clips nuevos recortados en local.
- **Diferencias técnicas con la versión con estrellas:** el gancho admite `subTop` (píldora más arriba, a 556 px, porque el título
  tiene dos líneas) y el cuchillo del bloque de mantequilla es más corto y baja desde más abajo: en la versión con estrellas
  el mango cruzaba el chip «Joël Robuchon, en 2016» entre los segundos ~6 y 8 (defecto que no vi en su control de calidad;
  se corrigió después con el mismo arreglo, a petición del publicador)
- **Vídeo final:** 42,4 s, 1080×1920, 30 fps, −14,1 LUFS, pico real −1,9 dBTP (`master.py` del día 19). Voz desde 0,0 s;
  primer corte a los 2,40 s.
- **Cómo rehacerlo:** `cd recetas/plantilla && python3 build.py ../extra20_pure_robuchon/sin_estrellas`, luego
  `python3 ../extra20_pure_robuchon/sin_estrellas/master.py` y mover `sin_estrellas/extra20_pure_robuchon_sin_estrellas.mp4` a la carpeta
  del reel (ahí está la entrega). `sin_estrellas/build/` no se sube.
