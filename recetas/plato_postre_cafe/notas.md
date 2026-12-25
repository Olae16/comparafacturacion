# Postre cremoso de café · P1, reel de prueba (formato corto)

Prueba para no seguidores: sin distintivo «Recetas de Navidad» y sin petición (ni seguir, ni guardar, ni compartir). No se llama flan.
**arranque_zoom: NO.** El movimiento lo ponen la cuchara que sube y la gota que se estira; el cambio de plano son cortes: 0,93 s (primer plano de
la cucharada), 1,95 s (la cuchara entra en la superficie entera y sale cargada) y 3,09 s (plano general).

## Medidas
- 42,8 s · 1080×1920 · 30 fps · 114 palabras · 7 escenas (gancho, ingredientes, truco, cazo, remover, nevera, cierre).
- ElevenLabs (Laura López): **625 caracteres** nuevos. Voz seca pasada antes (652; se recortó una frase del cierre y quedó en 625).
- −14,1 LUFS · pico real −1,8 dBTP (mezcla y máster con `remezclar_voz.py . -7 140`; `master.py` va como copia local, no hizo falta).
- `medir_voz` → `{"margen_db": 16.4, "graves_db": -9.6, "cumple": true}`
- `control_cifras` → **cumple** (único aviso: «2 h» en el dibujo del reloj; coincide con «Mínimo 2 horas» y con la voz).
- Diferencia media de gris: 0→1 s 17,6 · 1→2 s 12,7 · 0→2 s 16,3 (de 255).

## Fuentes (abiertas y leídas)
1. Crónica: https://www.cronica.com.ar/cocina/postre-de-cafe-sin-horno-una-receta-facil-economica-y-con-pocos-ingredientes/
   500 ml de leche, 2 cucharadas de café instantáneo, 3 de azúcar, 3 de maicena, vainilla; 100 ml de leche fría para la maicena; fuego bajo;
   2–3 h de nevera; café espolvoreado al servir. **Es la receta base.**
2. Directo al Paladar, pudding de café con leche: https://www.directoalpaladar.com/postres/pudding-de-cafe-con-leche-receta
   250 ml de leche, 1 cucharada de café soluble, 1 cucharada y 1 cucharadita de maicena, 100 g de azúcar; remover sin parar; 2 h de reposo mínimo.
   Al doble (500 ml): 2 cucharadas de café y casi 3 de maicena, como la fuente 1.
3. Moncloa, postre de leche y azúcar: https://www.moncloa.com/2026/10/21/postre-leche-azucar-sin-horno-3453010/
   500 ml de leche, 35 g de maicena, 100 g de azúcar; maicena en frío o salen grumos; sin hervir; apartar antes de que cuaje porque espesa al enfriar.
4. Directo al Paladar, natillas sin huevo: https://www.directoalpaladar.com/postres/como-hacer-natillas-huevo-receta-especial-para-intolerantes-alergicos
   Fuego lento removiendo; espesan más al enfriar; 2 h de nevera como mínimo.

Qué sostiene cada dato: maicena en frío para evitar grumos (1 y 3) · remover hasta que espese (1, 2 y 4) · al enfriar espesa más (3 y 4) ·
2 h como mínimo (1, 2 y 4) · sin que hierva (1 y 3).

## Lo no contrastado o con diferencias
- **Azúcar**: las fuentes no coinciden. 3 cucharadas es solo de la fuente 1; las 2 y 3 ponen bastante más. En el pie se dice que se pruebe y se añada.
- **Hervor**: la fuente 2 sí deja hervir 1 minuto; se siguen la 1 y la 3.
- **100 ml** para la maicena: cantidad de la fuente 1 (la 3 dice «un chorrito»).
- **Minutos de cocción**: las fuentes varían (de 1–2 min a unos 10), así que ni el vídeo ni el pie dan minutos; la señal es la textura.
- **Vainilla** (fuentes 1 y 2) y cacao (2): quitados para que sean 4 ingredientes de verdad. La receta exacta no se ha cocinado.
- Otra versión publicada (https://www.moncloa.com/2024/05/31/postre-de-cafe-expres-2639555/, más firme) se atribuye a un cocinero de redes: no se usa.
- **Los 4 ingredientes**: leche, azúcar, maicena y café. El polvo de encima y los granos del platillo son café; no hay nata, cacao ni canela.

## El plato
**Ganó A (vaso bajo de cristal)** frente a B (desmoldado en plato). En A se ve la crema a través del vidrio, el hueco claro de la cucharada y la
superficie brillante; pega con «de cuchara». B parece un flan, y con esta cantidad de maicena no está comprobado que se desmolde.
- Volumen y sombras, tres cuartos: sí (boca elíptica, pared cilíndrica sombreada, sombra en la mesa).
- Brillos: superficie, cucharada, cristal y cuchara.
- Textura: remolino, polvo de café, burbujitas contra el cristal, pliegues de la cucharada.
- Interior a la vista: el hueco y la cucharada.
- Frescor o goteo: es frío, sin vapor; gota cremosa que se estira.
- Contraste: café con leche sobre azul porcelana y platillo blanco.
- Tamaño: el conjunto con el platillo ocupa ≈ 87 % del ancho (el vaso solo, ≈ 72 %). Se reconoce a 150 px.
- ¿Me lo comería?: sí. Mismo plato en arranque y cierre.

## Control
Bordes mirados cada 0,5 s (`control/bordes_cada_0.5s.jpg`). Corregido por el camino: la cuchara del truco pisaba el título, la cuchara cargada salía
por delante del cristal, y la cucharada y las varillas rozaban sus píldoras. El audio está medido, no escuchado.
