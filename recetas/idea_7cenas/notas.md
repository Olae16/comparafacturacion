# Idea I4 · «7 cenas en 30 segundos» (prueba)

Una semana de cenas, de lunes a domingo, un plato por día. No es una receta: sin ingredientes, cantidades, tiempos, precios ni salud.
Sin distintivo «Recetas de Navidad» y sin pedir seguir, guardar ni compartir. Sin fechas ni chefs.

## Resultado
- `idea_7cenas.mp4`: **30,0 s** (900 fotogramas), 1080×1920, 30 fps, H.264 + AAC. **69 palabras**, **9 escenas**, voz desde 0,0 s.
- Audio: **−14,1 LUFS**, **pico real −1,6 dBTP**. Música `plantilla/music.py` (marimba, 116 bpm, volumen 0,22), sin contrabajo ni bombo.
- `medir_voz.py`: `{"margen_db": 17.4, "graves_db": -11.1, "cumple": true}`. La mezcla de `build.py` daba 16,1 / −7,6 (no cumplía):
  remezclado con `python3 remezclar_voz.py . -5 200 build/remezcla_voz.mp4` (lleva dentro el máster del día 19).
- `control_cifras.py`:
  ```
  1. pantalla: 7, 30 s | voz: 7, 30 s
  9. pantalla: — | voz: 7
  → cumple
  ```
- Contados a ojo: siete platos en la voz, en los rótulos, en la mesa del fotograma 0, en el cierre y en el pie.

## Voz (ElevenLabs)
- Laura López, stability 0.45, style 0.3, speed 1.1. `--voz-seca` antes: 420. **Gastados: 420 caracteres** (límite 600).
- Pausas largas acortadas con `recortar_pausas.py` (máximo 0,24 s; 0 caracteres): de 33,0 a 28,6 s, y reparto hasta los 30 justos.
  Comprobado con medidas, **no escuchado de oído**: conviene oírlo una vez. `voz/` ya está recortada; no repetir el script.

## Escenas
| # | Tiempo | Pantalla | Voz |
|---|---|---|---|
| 1 | 0,0–4,2 | 7 cenas *en 30 segundos* · «de lunes a domingo» | Siete cenas en treinta segundos: la semana entera, de lunes a domingo. |
| 2 | 4,2–7,3 | LUNES · Lentejas con chorizo | Lunes: un plato de lentejas con chorizo. |
| 3 | 7,3–10,5 | MARTES · Tortilla francesa | Martes: tortilla francesa y pan con tomate. |
| 4 | 10,5–13,6 | MIÉRCOLES · Crema de calabacín | Miércoles: crema de calabacín con picatostes. |
| 5 | 13,6–16,8 | JUEVES · Garbanzos con espinacas | Jueves: garbanzos con espinacas, de cuchara. |
| 6 | 16,8–19,9 | VIERNES · Pisto con huevo | Viernes: pisto con un huevo frito, para mojar pan. |
| 7 | 19,9–23,0 | SÁBADO · Sándwich mixto | Sábado: sándwich mixto, con el queso fundido. |
| 8 | 23,0–26,1 | DOMINGO · Sopa de fideos | Y domingo: sopa de fideos bien caliente. |
| 9 | 26,1–30,0 | ¿Cuál harías *el lunes?* (los siete con su día) | Ya tienes las siete. ¿Cuál harías el lunes? |

Cada día tiene su color de fondo, su recipiente (plato hondo, plato llano, cuenco, cazuela de barro, sartén, tabla, sopera) y su gesto.
Arriba, la fila L M X J V S D marca por dónde va la semana.

## Arranque
- **arranque_zoom: SÍ**, suave: la sartén de delante crece un 5,5 % en 0–0,95 s. Cortes a **0,95** (sándwich), **1,85** (sopa) y **2,8 s** (mesa).
- **Fotograma 0:** los siete platos humeando; delante, el pisto con el huevo frito y un trozo de pan mojando en la yema, que ya chorrea.
- Diferencia media de luminancia: 24,1 (0→1 s), 13,2 (1→2 s), 24,2 (0→2 s).
- Bordes cada 0,5 s (`control/bordes.txt`): ningún salto en la línea exterior; ningún plato ni cubierto se corta.

## El plato: dos composiciones del fotograma 0
- **A (ganó):** pisto con huevo delante. **B:** lentejas delante, con la cuchara cargada.
- **Por qué:** más contraste (rojo, verde, blanco, naranja), y a 150 px el huevo se reconoce al instante; en B las lentejas se quedan en una
  mancha marrón y la cuchara tapa el pisto. B se aprovecha en el corte de 2,8 s.
- **Rehecho antes de animar:** lentejas (parecían granos de café), garbanzos (demasiado pico), patata (parecía mantequilla), zanahoria
  (parecía naranja), cuencos con un escalón en la base, sándwich que no dejaba ver el jamón.
- Lista de comprobación:
  - volumen y sombras, tres cuartos: sí, los siete con la misma perspectiva y la misma luz.
  - brillos: yema, chorizo, caldo, aceite, queso, vidriado.
  - textura: lenteja a lenteja, puntilla del huevo, miga, pan tostado, hebras del pollo, hojas de espinaca.
  - interior a la vista: tortilla cortada y jugosa, yema abierta, corte del sándwich, huevo duro partido.
  - vapor o goteo: en los siete; además, cucharas que gotean, hilo de aceite y hilos de queso.
  - contraste: un fondo distinto por día, elegido contra el plato y el recipiente.
  - tamaño: en las escenas de cada día, ≈ 74–85 % del ancho (más asas y mangos). En el fotograma 0 el plato de delante ocupa ≈ 69 % (77 % con el mango) y el grupo ≈ 93 %, para que quepan los siete.
  - a 150 px: se ve comida, con el huevo mandando; los del fondo se distinguen por color.
  - «¿me lo comería?»: sí. Punto débil: las lentejas, las menos vistosas en pequeño.
- Los mismos siete dibujos en el arranque, en su día y en el cierre. Todos nuevos, de esta carpeta.

## Fuentes (solo para comprobar que el plato está bien representado; no se afirma nada sobre ellos)
- Garbanzos con espinacas, pan frito y huevo duro: https://divinacocina.hola.com/espinacas-con-garbanzos (abierta: majado de ajo, pan
  frito y pimentón; rebanadas de pan frito y huevo duro para acompañar). https://www.laespanolaaceites.com/recetas/garbanzos-con-espinacas/ (solo vista en el buscador).
- Pisto con huevo frito: https://cocinatis.com/receta/pisto-manchego (abierta: pimiento verde, calabacín, tomate y huevo frito encima).
  https://canalcocina.es/receta/pisto-manchego-con-huevos-fritos (solo vista en el buscador; lleva la firma de un cocinero: ni se usa ni se nombra).
- **Sin contrastar con fuentes:** la berenjena del pisto (según el buscador, unas recetas la llevan y otras no) y los otros cinco platos,
  dibujados como se hacen en casa.
