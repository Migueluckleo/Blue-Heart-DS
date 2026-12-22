---
contract_schema: sdd-project/0.2
contract_id: SECTION-HEADER-001
name: Section Header
type: component
status: DELEGATED_FOR_BUILD
version: 2.0.0
last_updated: 2026-12-22
supersedes: specs/components/section-header.contract.v1.0.0.md
figma_page_name: Section Header
figma_page_id: "96:2"
target_node_ids: ["96:5"]
target_file_key: yZsIpXywybsPDytjolwcP4
user_audit: NOT_REQUIRED
human_review_policy: OPTIONAL_NON_BLOCKING
slot_applicability: REQUIRED
source_data_ref: specs/data/section-header.v2.0.0.json
source_data_digest_sha256: 8e229d53cf1d12db94a8fd854dd0dd376d6690a6948c912c582b954f5a9c9ee4
data_refs: [specs/data/section-header.v2.0.0.json, specs/tokens/section-header.v2.0.0.json, specs/data/section-header.assets.v1.0.0.json]
dependencies: [FOUNDATIONS-BLUEHEART-VARIABLES-001, FOUNDATIONS-TOKEN-VISIBILITY-001, BREADCRUMB-001, BADGE-001, INPUT-001, ICON-BUTTON-001, BUTTON-001, LOGOS-001]
---

# Section Header · SECTION-HEADER-001

Sustituye por completo la [versión 1.0.0](section-header.contract.v1.0.0.md). La [guía contextual v2.0.0](section-header.contextual-usage.amendment.v2.0.0.md) desarrolla el uso.

## Alcance y evidencia

EXPLICIT, 2026-12-22: el usuario pidió documentar este diseño, sustituir con él el Section Header vigente e integrar su documentación semántica, técnica y de diseño. Indicó que es **un solo componente con atributos de encendido y apagado, sin variantes**, y pidió definir dónde se usan Slots.

OBSERVED: la [selección fuente](https://www.figma.com/design/9joCtnaaFn4M9SUabOjdBz/Anticipa-%7C-Blue-heart?node-id=1404-39799) muestra 12 configuraciones del mismo componente. [Captura](../../sources/figma-snapshots/section-header-2026-12-22/selection.json) · [Maestro anterior](../../sources/figma-snapshots/section-header-2026-12-22/master-before.json).

DERIVED: nombres de propiedades, reparto de Slots, interruptores de región y tokens propios. Cada decisión se justifica en su sección.

## 1. Propósito

Titular la página o sección actual, ubicarla en su jerarquía y reunir su estado, sus acciones generales y sus filtros.

## 2. Anatomía

El componente apila hasta tres filas sobre el fondo del anfitrión y cierra con un borde inferior de 1 px.

| Orden | Región | Partes | Mecanismo |
|---|---|---|---|
| 1 | Context row | Breadcrumb a la izquierda; Status a la derecha | Instancia expuesta + **Slot** |
| 2 izq. | Heading | Title o Logo; Description | Texto, instancia y texto |
| 2 der. | Metadata | Updated; General actions debajo | Texto + **Slot** |
| 3 | Inputs | Filtros y controles de consulta | **Slot** |

## 3. Un componente, sin variantes

`96:5` es un componente único. No existe un set ni una propiedad de variante. Las 12 configuraciones de la fuente se obtienen con propiedades booleanas y se listan en el [JSON delegado](../data/section-header.v2.0.0.json).

### Atributos de encendido y apagado

| Propiedad Figma | Default | Controla |
|---|---|---|
| `Show context row` | true | Fila superior completa |
| `Show breadcrumbs` | true | Breadcrumb |
| `Show status` | true | Slot Status |
| `Show title` | true | Título de texto |
| `Show logo` | false | Logo Beni en el lugar del título |
| `Show description` | true | Descripción |
| `Show metadata` | true | Región derecha completa |
| `Show updated` | true | Fecha de actualización |
| `Show general actions` | true | Slot General actions |
| `Show inputs` | true | Fila y Slot Inputs |

Textos: `Title`, `Description` y `Updated`.

### Reglas de combinación

- **SH-RULE-01 · Título o logo.** Exactamente uno de `Show title` y `Show logo` está encendido. Figma no permite negar una booleana, por eso son dos propiedades. React lo garantiza con una sola prop, `logoInsteadTitle`.
- **SH-RULE-02 · Apagar la región vacía.** Si una región no tiene partes visibles, apaga también su interruptor: `Show context row` sin Breadcrumb ni Status; `Show metadata` sin Updated ni General actions. En Figma, una fila cuyos hijos están ocultos conserva su tamaño. React retira la región automáticamente.
- **SH-RULE-03 · Inputs y acciones son independientes.** Apagar una no afecta a la otra. En v1 compartían `Show actions`.

### Configuraciones de la fuente

Las seis filas existen con título y con logo. Las alturas corresponden a 1225 px de ancho y son referencia, no mínimos. Miden 32 px menos que la fuente porque el anfitrión aporta la separación superior.

| Configuración | Context row | Breadcrumb | Status | Description | Metadata | Updated | Actions | Inputs | Alto título / logo |
|---|---|---|---|---|---|---|---|---|---|
| Completa | ● | ● | ● | ● | ● | ● | ● | ● | 204 / 195 |
| Sin filtros | ● | ● | ● | ● | ● | ● | ● | ○ | 148 / 139 |
| Sin ruta | ● | ○ | ● | ● | ● | ● | ● | ○ | 148 / 139 |
| Informativa | ● | ○ | ● | ● | ● | ● | ○ | ○ | 148 / 139 |
| Título y estado | ● | ○ | ● | ○ | ○ | — | — | ○ | 102 / 93 |
| Mínima | ○ | — | — | ○ | ○ | — | — | ○ | 66 / 57 |

## 4. Slots

P-SLOTS REQUIRED. Tres Slots nativos independientes, sin mínimo ni máximo declarados. Los componentes preferidos orientan la inserción y no la restringen.

| Slot | Por qué es Slot | Contenido recomendado | Muestra | Layout |
|---|---|---|---|---|
| **Status** | Un objeto puede tener varios atributos simultáneos | Badge small | 1 Badge success | Horizontal, Hug, gap 8 |
| **General actions** | Varían la cantidad y la jerarquía de acciones | Button e Icon Button medium | Icon Button secondary + Button primary | Horizontal, Hug, gap 16 |
| **Inputs** | Los filtros dependen de cada consulta | Input medium, también como disparador de Dropdown, y Search | 5 Input medium | Horizontal, Fill, gap 16; cada control usa Fill |

Las cantidades de muestra no son límites de producto.

Partes que **no** son Slot:

| Parte | Mecanismo | Motivo |
|---|---|---|
| Breadcrumb | Instancia expuesta | Solo hay una ruta por sección; sus niveles se eligen en su propia familia |
| Title, Description, Updated | Propiedad de texto | Cambia una cadena, no la composición |
| Logo | Instancia fija | Arte oficial de Beni sin firma |

La fuente usa una rejilla de cinco columnas en una configuración y Auto Layout horizontal en las demás, con el mismo resultado de 232.2 px por control. Un Slot de Figma no admite rejilla, por lo que rige Auto Layout horizontal.

## 5. Medidas y layout

| Parte | Regla |
|---|---|
| Raíz | Vertical, ancho del anfitrión, alto Hug, padding 0 arriba y a los lados y 32 abajo, gap 16, radio 0, sin fondo |
| Borde inferior | 1 px, incluido en el layout |
| Context row | Fill, alineada a la derecha; Breadcrumb ocupa el espacio restante |
| Content | Horizontal con wrap, gap 32, mínimo 358, alineación vertical al centro |
| Heading | Fill, mínimo 358, gap 8; título con máximo de 554 |
| Logo | 65 × 24 px, proporción original |
| Metadata | 294 px, contenido alineado a la derecha, gap 8 |
| Controles | Tamaño medium, 40 px de alto |

El título usa Manrope SemiBold 24; Description y Updated, Manrope Regular 14. Interlínea AUTO.

**SH-SPACE-01 · Una sola separación de 32 px.** EXPLICIT, 2026-12-22. Entre el Header global y el primer contenido hay 32 px y los aporta el inset superior de App Shell Content, según [H-AS-04](header-app-shell.spacing.amendment.v1.0.0.md). Section Header usa padding superior 0. Debajo del borde, el gap de Main aporta los 32 px hasta Body.

## 6. Tokens

Los bindings consumen tokens propios de la familia. La fuente usaba tokens `body/*`, reservados a contenido de producto; se trasladan a roles `section-header/*` que resuelven al mismo semántico. `container-padding` y `radius/container` ya existían y se definen en el [inventario de variables v0.1.3](../foundations/blueheart-variables.contract.v0.1.3.md); los cuatro nuevos, en los [datos delegados](../tokens/section-header.v2.0.0.json). Cada token tiene un solo origen.

| Token | Cambio | Semántico | Valor |
|---|---|---|---|
| `section-header/spacing/container-padding` | Nuevo alias; ahora solo inferior | `spacing-2xl` | 32 (antes 24) |
| `section-header/spacing/none` | Nuevo; superior y laterales | `spacing-none` | 0 |
| `section-header/spacing/metadata-gap` | Nuevo | `spacing-sm` | 8 |
| `section-header/radius/container` | Nuevo alias | `radius-none` | 0 (antes 16) |
| `section-header/color/stroke/default` | Nuevo | `neutral-muted` | Borde inferior |
| `section-header/border/width` | Nuevo | `stroke-xs` | 1 |
| `section-header/color/bg/default` | Se conserva sin consumidores | `neutral-subtle` | — |

Los demás tokens de la familia conservan nombre, alias y valor. Todos mantienen `scopes=[]`.

## 7. Accesibilidad

- `title` es siempre el nombre accesible del encabezado, también con logo.
- `headingLevel` responde a la estructura de la página, no al tamaño visual.
- El orden de lectura y tabulación es: ruta, estado, título, descripción, actualización, acciones, filtros.
- Cada filtro conserva una etiqueta accesible aunque no se muestre.
- Status comunica con texto, no solo con color.
- Updated usa `#64748B`: 4.76:1 sobre blanco. La excepción de v1 (4.34:1) solo reaparece si el anfitrión coloca el componente sobre `neutral-subtle`.

## 8. Diseño y código

| Figma | React | Nota |
|---|---|---|
| `Title` + `Show title` / `Show logo` | `title`, `logoInsteadTitle` | Una sola prop evita estados contradictorios |
| Breadcrumb + `Show breadcrumbs` | `breadcrumbs`, `showBreadcrumbs` | ReactNode |
| Slot Status + `Show status` | `status`, `showStatus` | ReactNode |
| `Description` + `Show description` | `description`, `showDescription` | string |
| `Updated` + `Show updated` | `updated`, `showUpdated` | ReactNode, admite `<time>` |
| Slot General actions + `Show general actions` | `actions`, `showActions` | ReactNode |
| Slot Inputs + `Show inputs` | `inputs`, `showInputs` | ReactNode |
| `Show context row`, `Show metadata` | Sin prop | React retira la región cuando no hay partes visibles |

## 9. Migración desde v1.0.0

Cambio incompatible.

| v1.0.0 | v2.0.0 |
|---|---|
| Set `287:461` con dos variantes | Componente único `96:5`; conserva el ID de la variante predeterminada |
| `logo instead title=true` (`287:151`) | `Show title=false`, `Show logo=true` |
| Slot `Metadata` | Slot `Status` + texto `Updated` |
| `Show actions` controla Inputs y acciones | `Show inputs` y `Show general actions` |
| `metadata`, `showMetadata` en React | `status`, `updated`, `showStatus`, `showUpdated` |
| `showActions={false}` oculta también los filtros | Añade `showInputs={false}` |
| Controles large (48 px) | Controles medium (40 px) |
| Fondo `neutral-subtle`, radio 16, padding 24 | Sin fondo, radio 0, padding inferior 32 y 0 en los demás lados, borde inferior |

El contenido personalizado dentro del antiguo Slot Metadata debe trasladarse a mano a Status o Updated.

## Guía semántica normativa

La guía vigente es la [guía contextual v2.0.0](section-header.contextual-usage.amendment.v2.0.0.md#guía-semántica-normativa).

Usa Section Header para titular la página o sección actual y reunir su contexto, estado, acciones generales y filtros. Enciende solo las partes con contenido real. Usa Header para la identidad global y Body para el contenido.

## Description exacta

SECTION-HEADER-001 · Usa Section Header para titular y orientar dentro de una sección. Es un solo componente: enciende o apaga cada parte según el contenido real. Muestra título o logo, nunca ambos. Si una región queda vacía, apaga también Show context row o Show metadata. Slots: Status para Badges, General actions para acciones e Inputs para filtros. Ejemplo: Comprobantes con estado, Exportar y filtro de periodo. Ficha local: Section Header / SECTION-HEADER-001.

## Criterios de aceptación

| ID | Criterio |
|---|---|
| SH-AC-01 | Un componente, cero variantes, diez booleanas, tres textos y tres Slots nativos |
| SH-AC-02 | Las 12 configuraciones coinciden en composición con la fuente y miden 32 px menos de alto |
| SH-AC-03 | Cada Slot admite vacío, uno, menos y más elementos que la muestra, y reordenar, desde una instancia |
| SH-AC-04 | Todos los bindings propios resuelven a `section-header/*` y sus aliases en los cuatro modos |
| SH-AC-05 | App Shell y Playground conservan título, descripción, logo y visibilidades tras la migración |
| SH-AC-06 | Web: encabezado accesible, regiones vacías retiradas, filtros y acciones independientes, sin desbordamiento a 640 px |

## Límites

- El componente no define cuántos filtros caben: el anfitrión ajusta la cantidad en anchos reducidos.
- El componente no aporta espacio superior. Fuera de App Shell, el anfitrión define esa separación.

## Historial

2026-12-22 · v2.0.0 · Componente único con atributos de encendido y apagado, Slots Status, General actions e Inputs, y tokens propios.

2026-12-22 · v2.0.0 · Corrección del usuario: se mantiene la regla única de 32 px. Padding superior de 32 a 0; `container-padding-inline` pasa a `section-header/spacing/none`. App Shell no cambia.

2026-12-22 · v2.0.0 · `container-padding` y `radius/container` pasan a definirse solo en el inventario de variables v0.1.3. Sin cambio de valores ni de Figma.
