# QA de implementación · Button Text Inverse

2026-12-04 · Fidelidad Figma y funcionamiento web PASS · Contraste de pressed en Administrativo registrado como limitación de origen.

| Comprobación | Resultado |
|---|---|
| Figma oficial | Set 23:1070 con 18 originales inverse y 18 base. Conserva el predeterminado 23:959, los IDs base, las reacciones base y las otras familias de la página. La Description retoma el texto contextual v1.0.2 aprobado y agrega la cláusula de superficie del Área de trabajo. |
| Propiedades Figma | Prueba desde una instancia por tamaño: Label editable, visibilidad independiente e intercambio de los dos iconos, conservación de su color inverse, cambio entre superficies y Loader local `on-color`. Las tres instancias temporales se retiraron. |
| Tokens en Figma y web | Siete colores internos `COLOR` con `scopes=[]`, 28 aliases cotejados por nombre y RGBA, 483 bindings y 66 overrides auditados con cero hallazgos de cadena o capa. La etiqueta, los iconos, los rellenos y el anillo usan los roles propios de Button. Loader conserva sus propios roles. |
| Web | `pnpm verify` aprobó generación, vigencia de 53 familias, TypeScript, 24 pruebas y build estático. Las 90 recetas base son idénticas al recetario previo. |
| Chrome | 18 combinaciones en cada uno de los cuatro temas, 72 en total. Comparación de colores, tipografía Manrope embebida, alturas, iconos, foco y Loader. Hover, presión, foco de teclado, activación por Space, ancho de reserva en Loading, bloqueo de duplicados y disabled funcionaron. Cero errores de página. |

El texto activo de los tres tamaños en pressed Administrativo mide **4,44218272689776:1** en Chrome con la paleta fuente. El acento `#93D3BF` sobre `#475569` queda por debajo de 4,5:1 de WCAG 2.2 AA para texto normal. Se preservaron los colores del Área de trabajo. [WCAG 2.2, criterio 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)

[Lectura posterior](../../implementations/figma/button-text-inverse-2026-12-04/readback.json) · [QA de tokens e instancias Figma](../../output/qa/button-text-inverse-2026-12-04/figma.json) · [Prueba de navegador](../../implementations/web/tests/button-text-inverse.browser.mjs) · [Resultado de navegador](../../output/qa/button-text-inverse-2026-12-04/browser.json) · [Captura](../../output/qa/button-text-inverse-2026-12-04/button-text-inverse.png).
