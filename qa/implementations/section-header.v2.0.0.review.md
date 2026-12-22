# QA de implementación · Section Header v2.0.0

2026-12-22 · SECTION-HEADER-001 · PASS en Figma y web, dentro del alcance indicado. Cierre Graphify y paquetes de skills: pendientes.

## Figma

[Lectura completa](../../implementations/figma/section-header-2026-12-22/readback.json) del [maestro 96:5](https://www.figma.com/design/yZsIpXywybsPDytjolwcP4/AI-Blueheart-DS?node-id=96-5).

| Criterio | Resultado | Evidencia |
|---|---|---|
| SH-AC-01 · Un componente sin variantes | PASS | La página contiene solo `96:5`; diez booleanas, tres textos y tres Slots nativos |
| SH-AC-02 · 12 configuraciones | PASS | 12 de 12 composiciones coinciden; miden 32 px menos que la fuente por SH-SPACE-01 |
| SH-AC-03 · Slots desde instancia | PASS | Más y menos elementos que la muestra, uno, vacío, reordenar y restaurar en los tres Slots; la instancia siguió vinculada |
| SH-AC-04 · Tokens | PASS | Todos los bindings propios usan `section-header/*`; los seis tokens nuevos o modificados resuelven en los cuatro modos |
| SH-AC-05 · Migración | PASS | 8 instancias de App Shell y 6 de Playground; las copias anidadas heredaron el cambio |

A 640 px con título largo, Metadata baja de fila sin recortes. En Figma queda al inicio de la fila; en web, al final.

Un Slot vacío conserva el alto de su fila. Apaga su interruptor cuando no tenga contenido.

El logo se rehízo durante el QA: el primer render mostraba las letras separadas por haberse redimensionado oculto. La instancia nueva se comprobó en App Shell.

Antes del cambio se guardó la versión «Antes de Section Header v2.0.0» en el historial del archivo (`2435887489320944310`).

### Separación con App Shell

PASS. En las ocho variantes de App Shell se midieron 32 px del Header al primer contenido y 32 px del Section Header al cuerpo. [Lectura](../../implementations/figma/control-sizing-default-2026-12-22/readback.json).

## Web

| Control | Resultado |
|---|---|
| Generación y tokens | PASS · 56 familias |
| TypeScript | PASS |
| Pruebas Node | PASS · 24 de 24 |
| Build de Next | PASS |
| [Prueba de navegador propia](../../implementations/web/tests/section-header.browser.mjs) | PASS · medidas, orden de lectura, acciones y filtros independientes, regiones vacías, logo 65 × 24, 640 px y axe en el ejemplo estrecho |
| Playground Body | PASS · cuatro temas |
| Suite general `buttons-loader.browser.mjs` | PARCIAL · el bloque de Section Header pasa por separado; la suite completa no termina |

La suite general se detuvo en dos puntos ajenos a esta familia: el selector de archivos de File Upload no se abrió en el navegador de prueba, y el ejemplo de Badge muestra 4 elementos donde la prueba espera 3. No se modificaron.

## Pendiente

- Cierre `scripts/ds close` con Graphify y nuevo catálogo consumible.
- Paquetes de Autocontenida y Portable: la versión 1.2.0 todavía contiene Section Header v1.
- Publicación de la biblioteca en Figma. Los archivos consumidores conservan la versión anterior hasta entonces; sus instancias de la variante con logo y el contenido propio del antiguo Slot Metadata requieren revisión manual.
