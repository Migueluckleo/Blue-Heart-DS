# QA de implementación · Tamaño predeterminado medium

2026-12-22 · DESKTOP-CONTROL-SIZING-002 · PASS en Figma y web dentro del alcance indicado. Cierre Graphify y paquetes de skills: pendientes de su propia verificación.

## Figma

[Lectura completa](../../implementations/figma/control-sizing-default-2026-12-22/readback.json).

| Control | Resultado | Evidencia |
|---|---|---|
| Default medium | PASS | 13 de 13 sets; la variante predeterminada mide 40 px, o 88 px en Input con Label y ayuda |
| Identidad | PASS | Mismos IDs, keys, cantidad de variantes y tamaño de set; solo cambió la posición de large y medium |
| Orden visual | PASS | Sin solapes ni variantes fuera del set |
| Recetas con tamaño fijo | PASS | Header, Floating Actions, Pagination, avisos, Sidebar y Dropdown conservan su tamaño |
| Description | PASS | Los 13 sets llevan el texto exacto de su guía. Button, Input y Dropdown item tenían textos anteriores a la guía vigente |

Punto de restauración: versión «Antes de default medium» (`2435911223296113586`).

## Web

| Control | Resultado |
|---|---|
| Generación | PASS · 56 familias |
| TypeScript y build | PASS |
| Pruebas Node | PASS · 26 de 26, con [dos nuevas](../../implementations/web/tests/control-sizing-default.test.mjs) para defaults y receta del Header |
| Section Header y Playground Body en navegador | PASS |
| Suite general en navegador | PARCIAL · completa, salvo dos fallos ajenos a este cambio |

En la suite general se actualizaron tres medidas que dependían del default: alto del botón y del campo (48 a 40) y del loader (24 a 20). Los dos fallos ya aparecían antes: el selector de archivos no se abre en el navegador de prueba, y el ejemplo de Badge muestra 4 elementos donde la prueba espera 3. Para recorrer el resto se omitieron solo en una copia temporal.

## Límites

- Sin publicación de la biblioteca de Figma. En los archivos consumidores, el nuevo default aplica después de publicar y aceptar la actualización.
- En React, un control sin `size` pasa de 48 a 40 px. Revisa las pantallas que dependían de ese valor.
