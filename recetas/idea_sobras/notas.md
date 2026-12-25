# Idea I3 · «Qué hacer con lo que sobra» (prueba): el pan de ayer

Un alimento que sobra (el pan del día anterior) y tres usos numerados en pantalla y en la voz: 1 crujiente (migas), 2 de cuchara
(salmorejo), 3 dulce (pudin de pan). Sin distintivo «Recetas de Navidad», sin pedir seguir, guardar ni compartir, sin lista de
ingredientes, sin fechas, sin chefs. Estructura de `idea_3errores_arroz/`.
**Por qué el pan:** los tres platos son muy distintos de color (dorado, naranja, caramelo), y las fuentes proponen expresamente el
pan duro para ellos. Ninguno es croquetas, tarta de turrón, torrijas ni sopa de ajo, y no hacen falta plazos de conservación.

## Resultado
- `idea_sobras.mp4`: **35,1 s** (1.054 fotogramas), 1080×1920, 30 fps, H.264 + AAC. **95 palabras**, **8 escenas**, voz desde 0,0 s.
- Audio: **−14,1 LUFS**, **pico real −2,0 dBTP**.
- `medir_voz.py`: `{"margen_db": 19.3, "graves_db": -10.3, "cumple": true}` → **cumple**. La mezcla de `build.py` daba 15,2 / −7,2
  (no cumplía): remezclado con `python3 remezclar_voz.py . -6 200 build/remezcla_voz.mp4` (copia de `n25_croquetas_berasategui/`,
  que lleva dentro el máster del día 19).
- `control_cifras.py`:
  ```
  1. pantalla: 3 | voz: 3
  4. pantalla: — | voz: 2
  6. pantalla: — | voz: 3
  8. pantalla: 3 | voz: 3
  → cumple
  ```
  La herramienta no lee los números de los distintivos: mirados a ojo, 1, 2 y 3 coinciden con «Uno», «Dos» y «Tres» de la voz. No
  hay ninguna cantidad, tiempo ni temperatura en el vídeo ni en el pie.
- Música: `plantilla/music.py` (marimba, 110 bpm, volumen 0,22), sin contrabajo ni bombo.

## Voz (ElevenLabs)
- Laura López (`yiWEefwu5z3DQCM79clN`), stability 0.45, style 0.3, speed 1.1. `--voz-seca` antes: 502 caracteres.
  **Gastados: 502** (límite 700). Ningún otro servicio de pago.
- La primera locución daba 41,6 s (máximo 40) por las pausas entre frases. Las acorté con `recortar_pausas.py` (pausa máxima 0,26 s,
  marcas de tiempo reajustadas, 0 caracteres). Comprobado con medidas (niveles y marcas), **no escuchado de oído**: conviene oírlo
  una vez. `voz/` contiene ya las tomas recortadas; no volver a pasarles el script.

## Escenas
| # | Tiempo | Pantalla | Voz | Dibujo |
|---|---|---|---|---|
| 1 | 0,0–3,3 | No tires *el pan de ayer* · «da para 3 platos» | No tires el pan de ayer: da para tres platos. | migas con el tenedor abriendo la yema; corte a 0,95 s: la hogaza cae al cubo y ✕; corte a 1,8 s: los tres platos con 1, 2, 3 |
| 2 | 3,3–8,9 | **1** Crujiente · Migas *con ajo y chorizo* | Uno, crujiente: migas. Humedécelo en trocitos y a la sartén, con ajo y chorizo. | dados de pan al cuenco, gotas de agua; corte: a la sartén |
| 3 | 8,9–12,6 | **1** · Suelto, dorado *y con huevo frito* | Remueve hasta que quede suelto y dorado. Encima, un huevo frito. | la pala remueve; corte: cazuela, cae el huevo y la yema se abre |
| 4 | 12,6–17,6 | **2** De cuchara · Salmorejo *a la batidora* | Dos, de cuchara: salmorejo. Tritura el pan con tomate maduro, ajo y sal. | vaso con tomate, pan, ajo y sal; se tritura |
| 5 | 17,6–21,7 | **2** · Bien frío, con *huevo duro y jamón* | Añade aceite de oliva y sírvelo frío, con huevo duro y jamón. | hilo de aceite, cuenco empañado, caen huevo y jamón |
| 6 | 21,7–27,0 | **3** Dulce · Pudin *de pan* | Tres, dulce: pudin. Remójalo en leche y mézclalo con huevo batido y azúcar. | leche sobre el pan, luego huevo batido y azúcar |
| 7 | 27,0–31,6 | **3** · Al horno, *al baño maría* | Al horno, al baño maría, en molde con caramelo. Y frío, se desmolda. | horno con el molde en agua; corte: sube el molde y se separa una porción |
| 8 | 31,6–35,1 | **3** platos *con el pan de ayer* | El pan de ayer, en tres platos de hoy. | los tres platos juntos, vapor y yema que chorrea |

## Arranque
- **arranque_zoom: SÍ**, suave (1,00 → 1,07 sobre las migas en 0–0,95 s). Primer corte a **0,95 s**, segundo a **1,8 s**.
- **Fotograma 0:** cazuela de barro con migas doradas, chorizo, ajos, perejil y un huevo frito con puntilla; un tenedor abre la yema,
  que ya chorrea; vapor. Título «No tires el pan de ayer» y píldora «da para 3 platos».
- Diferencia media de luminancia: 20,4 (0→1 s), 19,6 (1→2 s), 26,8 (0→2 s).
- Bordes cada 0,5 s: máximo 52/255 en los 40 px exteriores (`control/bordes.txt`): nada importante toca el borde.

## El plato
- **A (ganó):** migas en cazuela de barro con chorizo y huevo frito con la yema abierta. **B:** pudin de pan cortado, con caramelo.
- **Por qué ganó A:** ocupa ≈ 85 % del ancho (el pudin deja medio plato vacío), tiene más contraste (blanco, amarillo, rojo, verde,
  dorado) y da movimiento desde el fotograma 0 (la yema). A 150 px el huevo se reconoce al instante; el pudin podría pasar por bizcocho.
  B se queda como tercer plato.
- **Rehecho antes de animar:** las primeras migas parecían frutos secos (ahora son trozos rotos, tostados y con poros); el pudin tenía
  la perspectiva rota y chorretones en punta; el huevo picado del salmorejo parecía maíz y el aceite, un gusano.
- Lista de comprobación (plato A):
  - volumen y sombras, tres cuartos: sí, montón con luz arriba a la izquierda, sombra de la cazuela.
  - brillos: sí, yema, chorizo y vidriado del barro.
  - textura: sí, migas una a una con miga clara y borde tostado, puntilla del huevo, tropezones del chorizo.
  - interior a la vista: sí, la yema abierta.
  - vapor o goteo: sí, vapor y yema que chorrea. (El salmorejo, frío: cuenco empañado.)
  - contraste: sí, tonos cálidos sobre verde petróleo.
  - tamaño: ≈ 85 % del ancho; se reconoce y apetece a tamaño completo y a 150 px.
  - «¿me lo comería?»: sí. Al lado de los arranques de `extra20_pure_robuchon/`, `n25_croquetas_berasategui/` e
    `idea_3errores_arroz/`, mismo nivel de acabado (el de `libre_gambones_horno/` no lo llegué a comparar).
- El mismo plato en el arranque y en el cierre (`platoMigas`). Todos los dibujos son propios de esta carpeta.

## Fuentes (abiertas y leídas)
**Migas** (humedecer, sartén con ajo y chorizo, remover hasta suelto y dorado, huevo frito encima)
1. Consumer, «Aprovecha las sobras de pan duro»: https://www.consumer.es/alimentacion/ocho-maneras-originales-de-aprovechar-el-pan-duro.html
   — «se elabora con un pan viejo», ajo y chorizo, remover hasta que «queden de nuevo sueltas». También: el pan se puede congelar (pie).
2. ¡Hola!: https://www.hola.com/cocina/recetas/20201106178761/migas-de-pan/ — remojar, ajos, chorizo, «hasta que queden sueltas y doraditas».
3. Directo al Paladar: https://www.directoalpaladar.com/recetas-de-carnes-y-aves/como-hacer-migas-manchegas-al-estilo-tradicional-receta — igual.
4. Huevo frito encima: Infobae https://www.infobae.com/tendencias/2026/10/05/receta-de-migas-espanolas-con-huevo-y-chorizo-rapida-y-facil/
   y Just Spices https://www.justspices.es/recetas/migas-extremenas.html

**Salmorejo** (pan del día anterior, tomate maduro, ajo, sal, aceite; frío; huevo duro y jamón)
5. PequeRecetas: https://www.pequerecetas.com/receta/salmorejo/ — «pan del día anterior», huevo cocido y jamón serrano.
6. Javi Recetas: https://javirecetas.com/salmorejo-cordobes/ — triturar, frigorífico y «bien fresquito», jamón y huevo duro.
7. ¡Hola!: https://www.hola.com/cocina/noticias/20211015197680/recetas-para-aprovechar-los-restos-del-pan/ — salmorejo entre las
   cremas frías; el pan, «mejor si es del día anterior».

**Pudin de pan** (leche, huevo batido y azúcar, molde con caramelo, horno al baño maría, enfriar y desmoldar)
8. Directo al Paladar: https://www.directoalpaladar.com/postres/pudin-pan-receta-universal-aprovechamiento-que-querras-que-te-pan
   — «baño María», «dejamos enfriar completamente antes de desmoldar».
9. Bon Viveur: https://bonviveur.com/es/recetas/pudin-de-pan-duro — pan del día anterior, baño maría, enfriar y desmoldar.
10. ¡Hola!: https://www.hola.com/cocina/recetas/20240229250086/como-aprovechar-pan-duro/ — pudin de pan duro (leche, azúcar, huevo).

## Qué dejé fuera o no pude confirmar
- Cantidades, tiempos y temperaturas: varían entre fuentes y esto no es una receta.
- Remojar antes el pan muy duro con el tomate (solo Javi Recetas) y «humedecer sin empapar» (solo una almazara): fuera del pie.
- El ajo del salmorejo es opcional en PequeRecetas; Javi Recetas sí lo lleva.
- Cuánto dura el pan congelado: Consumer da un plazo; no lo pongo porque el vídeo no va de conservar.
- Ninguna de las recetas usadas viene atribuida a un chef famoso.
