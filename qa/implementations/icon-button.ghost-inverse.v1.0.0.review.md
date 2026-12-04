# QA de implementación · Ghost Inverse

2026-12-04 · Figma PASS · web PASS.

| Comprobación | Evidencia observada |
|---|---|
| Matriz Figma | El set oficial 59:78 contiene 60 originales. Se conservaron los 30 IDs previos, las propiedades de swap y badge, y el original predeterminado 59:3. Se verificaron los 30 nuevos IDs y el estado de los bindings. |
| Anatomía Figma | Controles de 32, 40 y 48 px, iconos de 16, 20 y 24 px, seis anillos de foco de 2 px y cero trazos de control fuera del anillo. Los 30 originales nuevos enlazan Icon y Show badge. Dot es local y Phosphor es la única dependencia remota. |
| TOKEN-QA-01 | Nueve colores internos con `scopes=[]`, sintaxis WEB conservada y 36 cadenas completas componente → semántico → primitivo. Pinturas Figma y recetas web usan el rol propio. Los estados transparentes tienen el relleno vacío. |
| React, TypeScript y build | `pnpm verify` pasó la vigencia de 53 familias, TypeScript, 23 pruebas y exportación de producción Next. Las 90 recetas históricas de Icon Button permanecen idénticas. |
| Chrome sin red | 30 combinaciones × 4 temas. Comparación de colores RGBA con las primitivas observadas en Figma, dimensiones, anillo, Dot, selección, deshabilitado, hover, presión con puntero, foco con teclado, activación con Space y superficie predeterminada. Cero errores de página. |

[Lectura posterior de Figma](../../implementations/figma/icon-button-ghost-inverse-2026-12-04/readback.json) · [Prueba de navegador reproducible](../../implementations/web/tests/icon-button-ghost-inverse.browser.mjs) · [Resultado de navegador](../../output/qa/icon-button-ghost-inverse-2026-12-04/browser.json) · [Captura de la matriz](../../output/qa/icon-button-ghost-inverse-2026-12-04/ghost-inverse.png).

