---
contract_schema: sdd-project/0.2
amendment_id: DESKTOP-CONTROL-SIZING-002
base_contract_id: BUTTON-001
applies_to: [BUTTON-001, ICON-BUTTON-001, INPUT-001, SEARCH-001, DROPDOWN-ITEM-001, DROPDOWN-MENU-001]
name: Tamaño predeterminado de botones y campos
type: amendment
version: 2.0.0
status: DELEGATED_FOR_BUILD
last_updated: 2026-12-22
supersedes: DESKTOP-CONTROL-SIZING-001
supersedes_scope: Norma de tamaños v1.0.0 completa; el default pasa de la composición al componente base.
slot_applicability: NOT_APPLICABLE
user_audit: NOT_REQUIRED
human_review_policy: OPTIONAL_NON_BLOCKING
---

# Tamaño predeterminado de botones y campos

EXPLICIT, 2026-12-22: el usuario pidió que `medium` sea el tamaño predeterminado de los componentes que hoy inician en `large`, porque obliga a corregir cada instancia, y que se documente su uso. Alcance indicado: botones y campos de formulario.

Sustituye la [v1.0.0](desktop-control-sizing.amendment.v1.0.0.md), que pedía elegir `medium` al componer y conservaba `large` como valor inicial. P-SLOTS `NOT_APPLICABLE`: la regla elige un tamaño de controles existentes.

## Guía semántica normativa

### Qué tamaño usar

| Tamaño | Alto | Úsalo para | Evita |
|---|---:|---|---|
| **medium · predeterminado** | 40 px | Formularios, filtros, barras de acciones y búsqueda general de escritorio | Cambiarlo para expresar prioridad |
| small | 32 px | Controles locales de menor jerarquía: acciones de fila, filtros auxiliares, herramientas densas | Reducir para que quepan más controles |
| large | 48 px | Flujos breves y focalizados, contextos táctiles o recetas que lo fijan | Destacar una acción; eso corresponde a la variante |

La altura de Input y Search se refiere al campo, sin contar Label ni ayuda.

### Reglas

- **DESKTOP-SIZE-01.** `medium` es el tamaño predeterminado del componente base en Figma y React. Una instancia nueva ya nace en `medium`.
- **DESKTOP-SIZE-02.** Reserva `small` para controles locales de menor jerarquía. Estar dentro de una card no determina el tamaño: su acción principal, su campo de captura principal o su buscador principal usan `medium`.
- **DESKTOP-SIZE-03.** Una receta con tamaño explícito prevalece y debe declararlo. No depende del valor predeterminado.
- **DESKTOP-SIZE-04.** Usa un solo tamaño dentro de un grupo de controles. Si falta espacio, reorganiza antes de mezclar tamaños.
- **DESKTOP-SIZE-05.** Cambia de `medium` solo con un motivo de contexto o una receta, y regístralo en la instancia.

### Familias

| Familia | Sets de Figma | Default anterior | Default vigente |
|---|---|---|---|
| [Button](../components/buttons.contextual-usage.amendment.v1.0.4.md) | primary, secondary, text, link, danger | large | **medium** |
| [Icon Button](../components/icon-button.contextual-usage.amendment.v1.0.1.md) | primary, secondary, ghost, danger | large | **medium** |
| [Input](../components/input.contextual-usage.amendment.v1.0.2.md) | empty, filled | large | **medium** |
| [Search](../components/search.contextual-usage.amendment.v1.0.1.md) | Search | large | **medium** |
| [Dropdown item](../components/dropdown-item.contextual-usage.amendment.v1.0.2.md) | Dropdown item | large | **medium** |
| [Dropdown menu](../components/dropdown-menu.contextual-usage.amendment.v1.0.2.md) | Dropdown menu | medium | medium, sin cambio |

Text Area, Checkbox, Radio, Toggle y File Upload son campos de formulario sin propiedad de tamaño. Chip ya usa `medium` en React y separa cada tamaño en su propio set. Avatar, Badge, Beta, Dot, Loader y Linear Progress no son botones ni campos y conservan su default.

### Recetas que conservan su tamaño

| Receta | Tamaño |
|---|---|
| Acciones globales del Header | Icon Button ghost large |
| Floating Actions: Seleccionar, cerrar y acciones de la barra | large |
| [Search dentro de Dropdown menu](../components/dropdown-menu.search.amendment.v1.0.0.md) | small |
| Filas por página de Pagination | Input small |
| CTA y cierre de Inline Notification, Snackbar y Toast | small |
| Control de Sidebar, Conversation Composer y Chat Sidebar | small |

## Efecto en lo existente

- **Figma.** Las instancias ya colocadas conservan su tamaño. Las variantes mantienen ID, key, propiedades y tokens; solo cambia su posición dentro del set, que define la predeterminada.
- **React.** Un control sin `size` pasa de 48 a 40 px. Declara `size="large"` donde deba seguir en 48.

## Traspaso y QA

La skill que genera el prototipo registra el tamaño por instancia y el motivo cuando no sea `medium`. La skill que construye en Figma verifica la variante de cada instancia y la precedencia de las recetas. [QA documental](../../qa/contracts/desktop-control-sizing.v2.0.0.review.md) · [Lectura Figma](../../implementations/figma/control-sizing-default-2026-12-22/readback.json).

## Historial

2026-12-22 · v2.0.0 · Default `medium` en el componente base; incorpora Dropdown item y Dropdown menu.
