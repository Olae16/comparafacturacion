# Suquet de pescado · n31, reel del feed · versión en DIBUJO

variación: 4 · pregunta de gancho · petición: GUARDAR · arranque_zoom: SÍ

El guion, los rótulos, las cifras, la voz, la música, el pie, el comentario y el título de YouTube salen de `recetas/n31_suquet/` (versión en 3D) sin cambiar una palabra.
Aquí solo cambia la imagen: todo está dibujado en canvas 2D (`dibujo/*.js`, que `dibujo/junta.sh` une en `custom.js`). Ni Blender, ni trazador, ni fotogramas del 3D.
«Guárdalo para Año Nuevo» sale una sola vez, en voz y en pantalla, en el cierre; el pie no lleva fecha ni petición.

## Resultado
- `n31_suquet_dib.mp4`: **86,3 s**, 1080×1920, 30 fps, H.264 + AAC. **222 palabras**, 15 escenas; voz desde 0,0 s. (La versión en 3D dura 86,3 s.)
- Audio: **−14,1 LUFS** integrados, **pico real −1,9 dBTP**. Mezcla: `remezclar_voz.py . -4 200`, como en la versión en 3D (el máster va dentro).
- `medir_voz.py`: `n31_suquet_dib.mp4 {"margen_db": 19.9, "graves_db": -10.4, "cumple": true}`
- `control_cifras.py`:
  ```
  == n31_suquet_dib
    4. pantalla: 4 persona, 800 g | voz: 4, 800 g
    5. pantalla: 1, 2, 2 | voz: 2, 2
    6. pantalla: 4 | voz: 4
    7. pantalla: 20 min, 600 ml | voz: 600 ml, 20 min
    8. pantalla: 30 g, 2 | voz: 30 g, 2
    11. pantalla: 5 min | voz: 5 min
    aviso · escena 5: sin unidad, pantalla 1, 2 y voz 2
    → cumple
  ```
  El aviso de la escena 5 es «1 cebolla» en pantalla y «una cebolla» en la voz: es lo mismo. A ojo, en los dibujos: relojes «20 min» y «5 min»; 1 cebolla, 2 dientes de ajo
  y 2 tomates en la tabla; 4 patatas; 2 dientes de ajo en el mortero. Los 800 g y los 30 g no se pesan en pantalla.
- ElevenLabs: **0 caracteres** (`--voz-seca`: «se gastarían 0 caracteres»).

## El plato
Dos propuestas (`control/plato_a.png`, `control/plato_b.png` y sus versiones a 150 px):
- **A · cazuela de barro en tres cuartos**, con la cuchara levantando un lomo de rape que se abre en lascas.
- **B · plato hondo de loza**, con el lomo abierto en el centro y patatas alrededor.
- **Ganó la A**: se ven el caldo, la patata y más trozos de rape, la cuchara da movimiento desde el fotograma 0 y el barro dice «guiso». En la B el lomo tapa casi todo el caldo.
- Rehecho antes de animar: las primeras lascas parecían gajos de cebolla y los trozos con espina, rodajas de tronco. Ahora cada lasca es un bloque grueso con cara de delante,
  lomo de arriba y cara de separación con la fibra a la vista.

Lista de comprobación:
- Volumen y sombras, tres cuartos: luz única desde arriba a la izquierda, sombra propia, de contacto y de la cazuela en la mesa. ✔
- Brillos: caldo, cuchara, borde vidriado del barro, jugo en las lascas. ✔
- Textura: fibra y láminas del rape, caras rotas de la patata, motas y torneado del barro, migas de almendra. ✔
- Interior a la vista: el lomo está abierto desde el fotograma 0 y se abre más. ✔
- Caliente: vapor, borboteo y gotas que caen de la cuchara. ✔
- Contraste: anaranjado y blanco sobre azul de mar. ✔
- Ancho: la boca de la cazuela mide ≈ 80 % de 1080 en el fotograma 0; con las asas, ≈ 96 %. ✔
- ¿Me lo comería?: sí. A 150 px se lee «lomo de pescado blanco en lascas, en cazuela con caldo naranja»; que es rape en concreto lo aclara el pez entero de la escena 4.
- El mismo plato en el arranque y en el cierre (en el cierre se suma el pan).

## Arranque
- **Fotograma 0** (`arranque.png`; `miniatura.png`, sin textos): cazuela llena y cuchara levantando el lomo de rape abierto en lascas, con salsa de picada, patatas y perejil.
- Acercamiento de cámara y lascas que se separan desde el primer fotograma. **Primer corte a 1,4 s**, al primer plano del lomo.
- Diferencia media de luminancia: 17,3 (0→1), 40,6 (1→2), 44,1 (0→2), sobre 255.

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

## Retoque del pescado
Antes y después, con los mismos instantes (0 · 3,5 · 73 · 17,8 s): `control/pescado_antes.png` y `control/pescado_despues.png`. Guion, voz, rótulos, cifras, pie, tiempos y música, sin tocar; 0 caracteres de ElevenLabs.
- **Antes**: cada lasca era un prisma en tres cuartos, con la cara de arriba plana y muy blanca; parecían rebanadas de pan o tofu.
- **Primera vuelta**: pieza redondeada partida en unas diez lascas paralelas; tenía silueta de oruga. Se rehízo entera.
- **Ahora, el lomo de la cuchara**: taco de contorno firme e irregular, con corte limpio a la izquierda, sin reborde. Cuerpo liso y nacarado, con vetas suaves y una sola grieta corta; ninguna línea cruza la pieza de arriba abajo.
  Por la derecha se abren en abanico tres lascas grandes y desiguales, con la fibra a lo largo y el canto teñido de caldo.
- **Trozos de la cazuela**: siete piezas distintas. Tres medallones tumbados, con vetas en círculo (dos con el hueso central), y cuatro tacos de lado, con una grieta como mucho. Medio hundidos, con menisco y reflejo; dos llevan salsa de la picada.
- **Crudo**: las mismas piezas sin grietas, lisas, rosadas y brillantes. En la tabla van algo más pequeñas para que no se toquen.
- **Dónde**: gancho (cazuela y primer plano), «¿por qué se deshace?», «5 min y al final», «Mueve la cazuela», «El punto», «Reposo» y cierre.
- **Migas del error**: trocitos de lasca planos, blancos y de contorno roto. El tenedor de «El punto» se corrió 14 px para pinchar en las lascas.
- **Cuchara**: un 12 % más pequeña respecto a la cazuela.
- **Patatas**: cara rota con escalón, grano de harina y canto que se desmiga. Cambian en todas las escenas de cazuela, porque comparten el dibujo.
- **Prueba**: fotograma 0 y primer plano, a tamaño completo, a 300 px y a 150 px: se lee un taco de pescado blanco que se abre en lascas. No sale oruga, larva ni gamba.
- `control/plato_a.png` y `plato_b.png` son las propuestas de la primera versión, con el pescado antiguo.

## Lo más flojo del dibujo
- Los medallones con hueso, vistos muy pequeños, pueden recordar a una rodaja de cebolla o de champiñón.
- Las migas del error son muy blancas y algo angulosas: paradas, parecen virutas.
- El primer plano de la patata rota («sueltan almidón») es la escena menos vistosa; no se ha tocado.

## Bordes y textos
- `control/bordes_cada_0.5s.jpg`. En los primeros planos (gancho, «por qué se deshace» y «el punto») la cazuela, la cuchara y el tenedor salen del encuadre a propósito; en «mueve la cazuela», los brazos entran por los lados.
- Nada animado pasa por encima ni por detrás de los rótulos. En «el punto» el subtítulo pisa los trozos de delante, no el lomo que se abre; los relojes tapan parte de la pared de la cazuela.

## Archivos
Los del encargo, más `dibujo/` (fuentes del dibujo y guiones de montaje: `render.sh` hace el vídeo por tramos con el motor de `plantilla/`), `remezclar_voz.py` y `master.py`.
