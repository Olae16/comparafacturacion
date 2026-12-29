# Adivina el plato · crema catalana (idea I7, prueba)

Prueba, no feed: sin distintivo y sin ninguna petición en voz, pantalla ni pie. arranque_zoom: NO. Todo es dibujo en canvas 2D (`src/`), sin 3D ni imágenes externas.

## Seis pistas, no cinco
La propuesta decía «Cinco pistas», pero al contarlas salen seis: leche, yemas, azúcar, piel de limón y canela, maicena, y el azúcar que se quema encima. La voz y el contador dicen **seis**.
Son, una a una y en el mismo orden, las seis líneas de ingredientes del pie.

## Resultado
- `idea_adivina.mp4`: **32,2 s**, 1080×1920, 30 fps, H.264 + AAC. **68 palabras**, 8 escenas, voz desde 0,0 s.
- Audio: **−14,0 LUFS**, pico real **−1,8 dBTP**. Música `plantilla/music.py` (pluck, 112 bpm), volumen 0,20.
- `medir_voz`: `{"margen_db": 17.1, "graves_db": -11.0, "cumple": true}`
- `control_cifras`: **cumple**. Los avisos son «sin unidad»: el número de cada pista y el total de 6, iguales en contador, subtítulo y voz.
- ElevenLabs: Laura López, **379 caracteres** (máximo 700), con `--voz-seca` antes; ninguna toma repetida.
- **No he podido escuchar el audio**: solo hay medidas.

## Escenas
| # | s | Pantalla | Voz |
|---|---|---|---|
| 1 | 0,0 | Pista 1 de 6 · Adivina *el plato* → Leche | Seis pistas. ¿A la cuántas lo sacas? Pista uno: leche. |
| 2 | 4,5 | Pista 2 de 6 · Yemas | Pista dos: yemas, solo las yemas. |
| 3 | 7,7 | Pista 3 de 6 · Azúcar | Pista tres: azúcar. |
| 4 | 9,9 | Pista 3 de 6 · ¿Natillas? *¿Flan?* | ¿Natillas? ¿Flan? Aún no lo digas. |
| 5 | 13,4 | Pista 4 de 6 · Piel de limón *y canela* | Pista cuatro: piel de limón y canela en rama. |
| 6 | 16,7 | Pista 5 de 6 · Maicena | Pista cinco: maicena, para espesar. |
| 7 | 19,2 | ¿Ya lo tienes? → Pista 6 de 6 · Más azúcar, *quemado encima* | ¿Ya lo tienes? La seis lo decide: más azúcar, quemándose encima. |
| 8 | 24,7 | Solución · Crema catalana | ¡Crema catalana! Se rompe el caramelo, y debajo está la crema, suave, con su limón y su canela. |

- Pausa antes de la solución: **≈ 1,4 s** sin voz, con la llama avanzando, burbujas y humo.
- La pista 6 se ve muy de cerca y a sangre: ni cazuela ni crema. Fondo verde botella en todo el vídeo. La solución sale a 24,7 s, a **7,5 s** del final.
- Cortes limpios entre escenas: con el fundido del motor se mezclaban los títulos.

## Arranque
- **Fotograma 0**: chorro de leche entrando en un vaso grande, con la corona de salpicadura, «Adivina el plato» y «Pista 1 de 6».
- Cortes a 0,95 s (primer plano del vaso) y 1,95 s (la gota, muy de cerca). Diferencia media de gris: 57,7 (0→1 s) · 41,1 (1→2 s) · 82,6 (0→2 s).

## El plato
- **A · cazuelita entera con el caramelo roto y la cucharada encima** (`control/plato_a.png`). **B · la cucharada de cerca, con la cazuela detrás** (`control/plato_b.png`).
- **Ganó la A**: se ve entera la cazuelita de barro, el caramelo tostado, el hueco con la crema y la guarnición, y se reconoce al momento. A 150 px la B enseña mejor la cuchara, pero corta la cazuela: queda como segundo plano de la revelación. Se cierra con la A.
- Rehecho antes de animar: el caramelo parecía piedra, la crema salía pálida y casi no se veía el hueco, la piel de limón parecía una gominola y los trozos eran hexágonos.

Lista de comprobación:
- Volumen y sombras, tres cuartos: labio, pared vidriada, sombra de contacto y de la cuchara. ✔
- Brillos: reflejo de ventana en el caramelo, crema húmeda, barro vidriado. ✔
- Textura: manchas de tostado, burbujas, grietas, canto de cristal en los trozos, vetas de la canela. ✔
- Interior a la vista: hueco con la crema y cucharada. ✔
- Frío: sin vapor (se sirve fría); hilo de crema que gotea. ✔
- Contraste: teja y ámbar sobre verde; canela y piel de limón al pie. ✔
- Ancho: ≈ 90 % con las asas, 80 % sin ellas. ✔
- ¿Me lo comería? Sí. A 150 px se reconoce.

## Lo más flojo
- Las yemas y el montón de azúcar se mueven poco en su segunda mitad.
- El azúcar sin quemar, de cerca, es algo uniforme.
- La cuchara entra en la crema con un recorte sencillo.
- `control/bordes.txt`: lo que toca el borde es a propósito (botella, cuchara, soplete, paquete y planos a sangre).

## Fuentes (abiertas y leídas)
1. esdiario: https://www.esdiario.com/chismografo/recetas/250830/165892/crema-catalana.html — **las cantidades del pie**: 500 ml de leche, 4 yemas, 100 g de azúcar, 20 g de maicena, 1 rama de canela, piel de 1 limón; maicena disuelta en medio vaso de leche fría; reposo de la leche; cazuelitas y nevera.
2. ¡Hola!: https://www.hola.com/cocina/recetas/20200331164487/video-receta-crema-catalana — calentar la leche sin que hierva, colar, espesar removiendo, cazuelitas de barro, soplete. Lleva además nata y naranja.
3. OKdiario: https://okdiario.com/recetas/crema-catalana-2532979 — mismos seis ingredientes, calentar sin hervir, si se pasa de temperatura se corta, enfriar bien antes de quemar.
4. OKdiario (otra receta; su título nombra un programa de televisión, que no se cita): https://okdiario.com/recetas/crema-catalana-estilo-masterchef-sencilla-facil-hacer-casa-13665017 — 1 l, 6 yemas, 200 g de azúcar, 30 g de maicena; esperar un par de minutos a que endurezca.
5. Guiainfantil: https://www.guiainfantil.com/navidad/recetas/cremacatalana.htm — 1 l, 7 yemas, 200 g de azúcar, 30 g de maicena.
6. Directo al Paladar: https://www.directoalpaladar.com/postres/crema-catalana-receta-definitiva-siempre-te-salga-bien — 1 l, 8 yemas, 100 g de azúcar, 20 g de maicena, para 6.
7. Ara: https://es.ara.cat/comer/quema-quemada-casa_1_4973659.html — 500 g de leche, 100 g de azúcar, 30 g de maicena, 3 yemas; soplete o pala al rojo.
8. Hogarmanía: https://www.hogarmania.com/cocina/recetas/postres/crema-catalana.html — 1 cucharada de azúcar por recipiente para quemar. Está atribuida a un cocinero: no se nombra ni se siguen sus cantidades.

Para medio litro coinciden 100 g de azúcar (1, 4, 5 y 7) y entre 3 y 4 yemas (1, 4, 5, 6 y 7); la maicena va de 10 a 30 g.

## Lo no contrastado
- **Que no hierva**: no hay acuerdo. ¡Hola! y OKdiario calientan la leche sin hervir; Directo al Paladar y Ara llevan la crema a hervir. Por eso el pie dice «mejor que no hierva».
- «3-4 cazuelitas» es un cálculo a partir de las raciones de 6 y 8; esdiario no lo confirma.
- «1 cucharada por cazuelita» solo está en la 8; «un par de minutos», solo en la 4.
- Alergias (huevo y leche): salen de los ingredientes.

Para rehacer: `sh montar.sh`, `python3 datos.py`, `node render.cjs 4`, `sh final.sh`, `node control.cjs`.
