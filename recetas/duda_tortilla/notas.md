# duda · «¿Se te rompe la tortilla?» · tortilla de patatas

Reel de prueba «una duda». Dibujo plano, modelo `d2_pollo_asado_a` (mismo fondo, letra y colores). Nada en 3D: las piezas se dibujan planas, con contorno; solo se calcula su giro para que no se deformen.

## Resultado
- **40,8 s**, 1.224 fotogramas, 1080×1920, 30 fps, 9 escenas, **112 palabras**. Voz desde 0,0 s.
- **−14,1 LUFS, pico real −2,0 dBTP**. `medir_voz.py`: `{"margen_db": 20.9, "graves_db": -8.1, "cumple": true}`.
- `control_cifras.py`: **cumple** (con `pie.txt` copiado como `publicacion.md` en una carpeta temporal). El «0,5» que lee es la palabra «medio» de «fuego medio».
- ElevenLabs: **589 caracteres**, una sola toma por frase (`--voz-seca` antes).
- Sin petición, sin aspas ni vistos, sin insignias, sin lista. Sin acercamiento de cámara: se mueve la comida y se cambia de plano por corte.

## Causa elegida
**Principal: la base se queda pegada a la sartén** (antiadherente gastado, poco aceite o sartén fría). Es la que más fuentes nombran y la única que una de ellas une con todas las letras a «romperse al darle la vuelta» (5). **Segunda, en una frase: darle la vuelta antes de que la base cuaje** (1 y 6).
Causas que **no** se dicen:
- Poco huevo para tanta patata: ninguna de las fuentes lo da como causa de rotura. Solo se da la proporción.
- Sartén grande y tortilla fina: la fuente 5 dice que queda seca, no que se rompa.
- Plato pequeño: la 7 dice que se derrama por los bordes; va como gesto, no como causa.

## Fuentes (abiertas y leídas)
1. Consumer: https://www.consumer.es/articulo/trucos-para-hacer-una-tortilla-de-patatas-perfecta — hilo de aceite y sartén bien caliente; a los cinco segundos, vaivén «para que la tortilla no se pegue»; la vuelta, cuando la base «está cuajada y aguanta su peso»; no hacerla sobre el fuego.
2. ¡Hola!: https://www.hola.com/cocina/recetas/20230306227650/tortilla-de-patata/ — 6 huevos por 3 patatas medianas; sartén antiadherente de 24 cm; 2 min por lado.
3. Bon Viveur: https://www.bonviveur.es/recetas/tortilla-de-patatas — 6 huevos grandes, 1 por cada 100 g de patata pelada; sartén de 24 cm; bien caliente sin humear; patata 20-30 min; reposo de 10 min; 4-5 min por lado si se quiere firme.
4. Público: https://www.publico.es/culturas/recetas/receta-tortilla-patatas.html — antiadherente, aceite caliente, 4-5 min a fuego medio, mover desde el mango, otros 5 min.
5. Hoy Día: https://hoydia.com.ar/gastronomia/5-errores-que-cometemos-al-cocinar-la-tortilla-de-papas — la sartén no puede haber perdido el antiadherente, «para que la tortilla no se pegue ni se rompa al darle la vuelta».
6. Última Hora: https://www.ultimahora.es/xaloc/gastronomia/2020/09/10/1195561/truco-definitivo-para-rompa-tortilla-patatas-darle-vuelta.html — «la tortilla que todavía está sin hacer y se rompe»; el plato, siempre más grande que la sartén; cuidado con el aceite caliente.
7. Directo al Paladar: https://www.directoalpaladar.com/cultura-gastronomica/llevo-toda-vida-dando-mal-vuelta-a-tortilla-que-use-truco-esta-madre-familia-numerosa — plato que cubra toda la sartén; riesgo de quemarse. Y https://www.directoalpaladar.com/recetas-de-huevos-y-tortillas/empezando-en-la-cocina-receta-de-tortilla-de-patatas-con-cebolla — 3-4 min antes de la vuelta.
8. Qué!: https://www.que.es/2024/03/12/truco-no-se-rompa-tortilla-de-patata/ — para que no se rompa: antiadherente y aceite suficiente para que no se pegue; plato plano y giro rápido.
9. AESAN, revista del Comité Científico n.º 42: https://www.aesan.gob.es/dam/jcr:3f2cd175-9e55-4868-844d-94996ee15c63/comite_cientifico_42_rev03.pdf — 70 °C durante 2 segundos en el centro; poco cuajada (63 °C, 20 s), solo para consumo inmediato; ya cocinada, a 8 °C como mucho y 24 horas. Cita el Real Decreto 1021/2022, que también se abrió en el BOE.
10. elDiario.es: https://www.eldiario.es/consumoclaro/riesgos-expones-si-gusta-tortilla-patatas-hecha_1_11413061.html — no más de 2 horas a temperatura ambiente; 70 °C en el centro.

| Dato | Fuentes |
|---|---|
| 6 huevos y 24 cm | 2 y 3 |
| 600 g de patata pelada | 3 (con la 2 cuadra: 3 patatas medianas) |
| 4 minutos a fuego medio | 4 y 7; 3 si se quiere firme |
| otros 4 minutos | 3 y 4, más o menos |
| vaivén | 1 y 4 |
| plato más ancho | 6 y 7 |
| fuera del fuego | 1 |
| 70 °C | 9 y 10 |
| 2 horas fuera | 10 |
| 24 horas en la nevera | 9 (es la norma de los comercios; en casa se usa como tope prudente) |

## Donde las fuentes no coinciden, o falta una
- **Minutos**: ¡Hola! da 2 por lado; Qué!, de 5 a 7. Se eligen 4 porque caen en tres fuentes, y el vídeo y el pie mandan mirar la base. Cuatro minutos no garantizan 70 °C: el pie pide comprobar el centro.
- **Plato**: Consumer lo quiere del mismo diámetro; las otras, más grande. Nos quedamos con «más ancho», que además pide el encargo.
- **Aceite**: Consumer espera a que empiece a humear; Bon Viveur, sin humo. Se dice solo «bien caliente».
- **«Tiene que moverse entera»** es la señal que se saca del vaivén; ninguna la escribe así.
- **Quitar el aceite que sobre antes de girar** y las manoplas vienen del encargo y del sentido común; las fuentes solo avisan del aceite caliente.
- **Qué hacer si ya se ha roto**: no se encontró ninguna fuente que lo explique. No se dice.
- La página de AESAN para el consumidor ya no está donde estaba; se usó su informe.

## Fotograma 0
Arriba, la sartén volcada con media tortilla agarrada, la otra media partida con sus capas de patata a la vista, láminas y gotas de huevo cayendo. Delante, la buena: entera, alta y dorada en su plato. En el primer segundo la mitad rota cae por detrás; en 1,4 s, corte: se aparta una sartén y aparece la entera.

**Dos propuestas** (`control/plato_a.png` y `control/plato_b.png`). Gana la **A**: la buena va centrada y más grande y las dos se separan mejor a 150 px. En la B la buena se va al borde y queda un hueco a la derecha.

Comprobación del plato:
- Tres cuartos, volumen por tonos en el canto, sombra en el plato. ✔
- Brillos con forma; tostado irregular. ✔
- Patata a la vista arriba, en la rotura y en el corte final. ✔
- Interior cuajado en el cierre, sin huevo líquido. ✔ Vapor. ✔ Dorado sobre azul. ✔
- Las dos juntas ocupan del borde izquierdo del plato al mango; la buena con su plato, el 78 % del ancho. ✔
- ¿Me la comería? Sí.

## Lo más flojo
- El huevo líquido y el cuajado se distinguen solo por el tono.
- **No he podido escuchar el audio**: solo hay medidas.

## Retoque (1 ene, pedido por la sesión del publicador)
- Cortes por dentro: láminas finas, curvas, desiguales y montadas, con huevo entre ellas; la tortilla, algo abombada y con los bordes dorados. También en la porción del cierre.
- «No aguanta su peso»: dos espátulas la levantan, el centro cede, se parte y el huevo líquido cae a la sartén.
- Subtítulo «que no se pegue.» entero.
- Arranque, guion, voz, cifras, tiempos y pie, iguales. La pista de audio es la misma, copiada sin recodificar (`retoque.sh`).

## Rehacer
`sh montar.sh && node render.cjs 4 && sh final.sh`. Hoja de prueba: `sh hoja.sh 0,1,2 build/hoja.png`.
