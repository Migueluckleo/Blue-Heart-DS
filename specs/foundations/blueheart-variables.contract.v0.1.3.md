---
contract_schema: sdd-project/0.2
contract_id: FOUNDATIONS-BLUEHEART-VARIABLES-001
name: Variables BlueHeart en tres colecciones
type: tokens
status: DELEGATED_FOR_BUILD
version: 0.1.3
last_updated: 2026-12-22
supersedes: specs/foundations/blueheart-variables.contract.v0.1.2.md
slot_applicability: NOT_APPLICABLE
user_audit: NOT_REQUIRED
human_review_policy: OPTIONAL_NON_BLOCKING
source_data_ref: specs/tokens/blueheart-variables.v0.1.3.json
source_data_digest_sha256: 990f359b5d45df31119b15172e0052cd8ea378c8607b6e6ca17b37ab8ede9463
data_refs:
  - specs/tokens/header-app-shell.spacing.v1.0.0.json
  - specs/tokens/visibility.body-only.correction.json
  - specs/tokens/blueheart-variables.v0.1.3.json
  - sources/figma-snapshots/variables-2026-11-11/capture-manifest.json
  - specs/tokens/component-layer.correction.json
---

# Variables BlueHeart en tres colecciones

**Cambio de esta versión · 2026-12-22.** EXPLICIT: el usuario eligió crear una versión nueva del inventario para que cada token tenga un solo origen. Sustituye la [v0.1.2](blueheart-variables.contract.v0.1.2.md), que conserva sus datos y su hash como historial. Cambian dos variables de `component`, según el [contrato de Section Header v2.0.0](../components/section-header.contract.v2.0.0.md):

| Variable | Alias en v0.1.2 | Alias en v0.1.3 |
|---|---|---|
| `section-header/spacing/container-padding` | `spacing-xl` · 24 | `spacing-2xl` · 32 |
| `section-header/radius/container` | `radius-xl` · 16 | `radius-none` · 0 |

También adoptan su descripción vigente y `scopes=[]`. Las demás 1.185 variables son idénticas. Ninguna cambia de nombre, ID, key, tipo, modos ni sintaxis WEB.

P-SLOTS `NOT_APPLICABLE`. El inventario define variables y colecciones.

La organización vigente incorpora la corrección de colecciones y la nomenclatura de talla confirmada por el usuario. En el maestro quedan exactamente tres colecciones locales, con nombres `primitives`, `semantic` y `component`. Los 19 grupos usan nombres de variable con barra dentro de `primitives`, por ejemplo `orange/100` y `font-family/inter`. Conserva el orden de modos observado, los nombres y la estructura fuente de `semantic` y `component`.

## Autoridad y datos

La [corrección de visibilidad de tokens](token-visibility.contract.v1.0.0.md) sustituye exclusivamente los scopes efectivos del inventario histórico. Solo `component/body/` se expone en selectores, con scopes específicos; las demás variables conservan su función con `[]`. Identidad, valores, aliases, bindings y publicación siguen intactos. Los JSON de versiones anteriores mantienen su hash y procedencia; consumir también la corrección delegada vigente.

El [JSON delegado](../tokens/blueheart-variables.v0.1.3.json) gobierna los datos y la descripción canónica de cada variable. La [captura y sus hashes](../../sources/figma-snapshots/variables-2026-11-11/capture-manifest.json) conservan los IDs y los valores de origen. Los IDs y keys reales del maestro se registran en una evidencia de implementación. El QA de esta versión está en [su comprobante](../../qa/implementations/blueheart-variables.v0.1.3.review.md); el de la reconstrucción original, en [el de v0.1.2](../../qa/implementations/blueheart-variables.v0.1.2.review.md).

## Mapa de grupos de primitivas

Una colección, un modo `Value`, 173 variables.

| Grupo | Variables | Muestra de nombres dentro del grupo |
|---|---:|---|
| `amber` | 9 | 500, 100, 600 |
| `blue` | 9 | 500, 600, 700 |
| `cyan` | 9 | 500, 100, 600 |
| `emerald` | 9 | 400, 100, 600 |
| `font-family` | 2 | manrope, inter |
| `font-letter-spacing` | 7 | tight, normal, wide |
| `font-line-height` | 11 | 16, 20, 24 |
| `font-size` | 10 | 12, 14, 16 |
| `font-weight` | 4 | semibold, regular, medium |
| `green` | 9 | 100, 200, 300 |
| `neutral` | 10 | 300, 600, 700 |
| `orange` | 9 | 100, 200, 300 |
| `purple` | 9 | 100, 200, 300 |
| `radius` | 9 | 0, 32, 2 |
| `red` | 9 | 500, 100, 600 |
| `shadow` | 1 | md |
| `size` | 25 | md, sm, lg |
| `spacing` | 15 | 0, 56, 64 |
| `stroke` | 7 | 0, 1, 2 |

## Reconstrucción y recuperación

1. Verificar que las colecciones adicionales y sus variables correspondan a los IDs creados durante el plan interrumpido. Conservar evidencia del estado intermedio.
2. Crear `primitives` y sus 173 variables con ruta de grupo. Preservar valores, tipos, scopes, descripción, codeSyntax, visibilidad y modo fuente. Validar cada identidad antes de reorientar consumidores.
3. Reorientar los 134 aliases semánticos a los nuevos IDs de `primitives`. Conservar el mismo ID real de cada semántica existente. Los 3.520 aliases de componente apuntan a esas mismas semánticas. Completar las 355 variables de componente faltantes según la lectura intermedia.
4. Comprobar que ningún consumidor local conserve un alias hacia las 19 colecciones que se retiran. Retirar solo colecciones creadas por este encargo e identificadas por IDs y keys en los recibos. Releer la cobertura total y campos del resultado.
5. Mantener intacta la raíz. No crear nodos de lienzo ni publicar. QA visual del usuario es opcional después de la verificación técnica.

## Guía semántica normativa

Consume el rol de componente establecido por la spec de familia. El token de componente enlaza con el rol semántico. Las primitivas proveen los valores de las escalas y medidas observadas. Evita seleccionar una primitiva por similitud de valor. Conserva aliases y modos. Los grupos expresan identidad y categoría. Un nombre de medida no establece una unidad. Estados, decisiones de uso, contenido, composición visual, Slots y accesibilidad se especifican con evidencia por familia. Las 23 descripciones vacías se conservan.

**Haz.** Usa la referencia real a `primitives` y su nombre de ruta en el alias Figma. **Evita.** Crear una colección por cada paleta, completar niveles ausentes o cambiar un alias a literal.


## Nomenclatura de talla dentro de size

En `primitives`, el grupo `size` adopta las equivalencias verificadas en los aliases semánticos de origen. El patrón conserva magnitud, tipo, ID y sintaxis WEB.

| Valor | Ruta final |
|---:|---|
| 4 | `size/xs` |
| 8 | `size/sm` |
| 12 | `size/md` |
| 16 | `size/lg` |
| 20 | `size/xl` |
| 24 | `size/2xl` |
| 32 | `size/3xl` |
| 40 | `size/4xl` |
| 48 | `size/5xl` |
| 56 | `size/6xl` |
| 64 | `size/7xl` |
| 88 | `size/8xl` |

Conservan sufijo numérico 6, 18, 72, 104, 120, 200, 234, 240, 294, 320, 358, 554 y 1152. El grupo `font-size` conserva nombres de origen agrupados.

## Estado de implementación

`VALIDATED` para variables del maestro. Los dos aliases de esta versión constan en la [lectura de Section Header del 22 de diciembre](../../implementations/figma/section-header-2026-12-22/readback.json). [Mapa de IDs](../../implementations/figma/variables-2026-11-11/id-map.json) y [readback final](../../implementations/figma/variables-2026-11-11/final-collections.readback.json). La publicación remota sigue en HOLD. Este alcance no establece conversiones CSS ni reglas visuales de familias.

La [corrección de bindings de componente](../tokens/component-layer.correction.json) aporta los aliases delegados para App Shell, Conversation Composer, Conversation Response y Stepper en las versiones vigentes.

La [enmienda Header/App Shell del 24 de noviembre](../components/header-app-shell.spacing.amendment.v1.0.0.md) incorpora dos tokens de componente para exterior 32 y ausencia de separación 0. Su [JSON delegado](../tokens/header-app-shell.spacing.v1.0.0.json) se consume junto con las demás fuentes activas. El inventario original conserva sus bytes, IDs y valores; el corte efectivo pasa de 1,536 a 1,538 variables y mantiene 61 Body visibles.

## Superficie de Header · 2026-12-02

El [inventario base](../tokens/blueheart-variables.v0.1.3.json) rige `header/color/bg/default` en los cuatro modos. Resuelve a `neutral-base` → `neutral/100` (blanco `#FFFFFF`). La corrección retiró el override de color añadido el 26 de noviembre. [Layout vigente de Header y App Shell](../components/header-app-shell.spacing.amendment.v1.0.0.md).
