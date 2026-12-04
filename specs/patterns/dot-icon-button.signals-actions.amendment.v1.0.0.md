---
contract_schema: sdd-project/0.2
contract_id: ICON-BUTTON-001
amendment_id: DOT-ICON-BUTTON-SIGNALS-ACTIONS-PATTERNS-001
name: Dot e Icon Button · Señales y acciones
type: amendment
version: 1.0.0
status: APPROVED
last_updated: 2026-12-04
base_contract: specs/components/icon-button.contract.v1.0.0.md
applies_to: [DOT-001, ICON-BUTTON-001, BUTTON-001, TAB-001, FLOATING-ACTIONS-001, TABLE-001, TABLE-CELL-001, HEADER-ACTIONS-001, BADGE-001, CHIP-001, LOADER-001, CHAT-RAIL-ITEM-001]
related_components: [DOT-001, ICON-BUTTON-001, BUTTON-001, TAB-001, FLOATING-ACTIONS-001, TABLE-001, TABLE-CELL-001, HEADER-ACTIONS-001, BADGE-001, CHIP-001, LOADER-001, CHAT-RAIL-ITEM-001]
pattern_ids: [DOT-PRESENCE-CONTEXT-001, DOT-UNREAD-SCOPE-001, DOT-SELECTION-SUMMARY-001, ICON-BUTTON-ROW-ACTIONS-001, ICON-BUTTON-DARK-SURFACE-001, ICON-BUTTON-TOGGLE-001]
slot_applicability: NOT_APPLICABLE
approval_ref: sources/inventories/dot-icon-button-contextual-usage.approval.2026-12-04.json
supersedes_scope: Amplía uso contextual y Description; conserva datos delegados, anatomía, tokens, variantes y API vigentes
user_audit: NOT_REQUIRED
human_review_policy: OPTIONAL_NON_BLOCKING
base_contract_id: ICON-BUTTON-001
---

# Dot e Icon Button · Patrones contextuales

Patrones adoptados del PDF aprobado de 27 páginas. Consumir con las guías de [Dot](../components/dot.contextual-usage.amendment.v1.0.0.md) e [Icon Button](../components/icon-button.contextual-usage.amendment.v1.0.0.md), y con las reglas propias de cada anfitrión. Son composiciones, no variantes o componentes nuevos. P-SLOTS NOT_APPLICABLE al patrón; conserva la aplicabilidad del anfitrión.

## Guía semántica normativa

### DOT-PRESENCE-CONTEXT-001 · Presencia junto a identidad

Usar active/busy/inactive junto al nombre/persona/canal y su significado legible. El anfitrión mantiene el dato. No interpretar busy como espera técnica ni active como éxito. Notification puede compartir color con busy y se distingue por contexto y texto. Dot no recibe foco ni consulta disponibilidad.

### DOT-UNREAD-SCOPE-001 · Novedades en un acceso o sección

**SIGNAL-UNREAD-01.** Un Icon Button abre contenido; un Tab identifica y abre su panel dentro de Tabs. Dot complementa cualquiera sin crear otra acción. Conservar nombre accesible, por ejemplo «Abrir notificaciones, 12 sin leer» o «Documentos, 12 archivos vinculados». El anfitrión declara fuente, alcance, cuándo aparece y qué lo limpia. Abrir no implica marcar como leído automáticamente. No convertir Tab con conteo en Chip ni reemplazar Chat Rail por Icon Button seleccionado.

**SIGNAL-UNREAD-02.** Ocultar indicador de novedades a cero si no quedan pendientes; conservar cero cuando es un dato significativo, como panel vacío habilitado. Desconocido no es cero. No inventar 99+ universal, temporizador, consulta, anuncios live o política de lectura. Mantener identidad, cantidad y contenido de destino coherentes.

### DOT-SELECTION-SUMMARY-001 · Cantidad de registros seleccionados

Usar Floating Actions con Dot large/neutral y cantidad coherente con IDs/alcance. Aplicar el [patrón de tablas aprobado](tables-pagination-selection.amendment.v1.0.0.md): desde dos IDs seleccionados, centrada en pantalla y a 32 px del borde inferior; X limpia selección y devuelve foco a tabla. Página, histórico activo y seleccionados son magnitudes diferentes; no sumarlas. El umbral y anclaje no se extienden a todos los Dot o cierres.

### ICON-BUTTON-ROW-ACTIONS-001 · Operaciones por registro

Usar ghost/small para Ver/Editar un registro con nombre y objeto, orden y columna suficientes. Cada acción afecta esa fila; multiselección no amplía su alcance. Para operación crítica/ambigua usar Button con texto y flujo explícito. Header Actions conserva composición ghost/large propia; no reconstruir Header ni alterar recetas para imitarlo. X puede cerrar detalle o limpiar selección según patrón; no deducir guardado/eliminación del glyph.

### ICON-BUTTON-DARK-SURFACE-001 · Acción iconográfica sobre oscuro

Elegir ghost/inverse por el fondo inmediato oscuro. Ejemplo: cerrar aviso de exportación lista con X, sin selected ni Dot si no tienen significado real. Mantener nombre, tamaño, foco y receta; default sobre claro. No aplicar inverse a primary/secondary/danger ni confundirlo con modo global, gravedad o prioridad. El aviso ilustrativo no aprueba aquí una anatomía Snackbar. Para acción que necesita texto, resolver Button y su contrato vigente; Inverse de Icon Button no se hereda a otras familias.

### ICON-BUTTON-TOGGLE-001 · Alternancia persistente

Fijar vista usa secondary/ghost, nombre estable y selected/aria-pressed controlados. Focus conserva navegación de teclado; Pressed conserva presión transitoria. Disabled bloquea activación sin cambiar selección. Mantener el fondo inmediato al elegir Ghost default/inverse. No usar selected como error, éxito, novedad, sección o navegación de Sidebar/Chat Rail.

### Registro para las skills

Registrar intención, identidad familiar, anfitrión y fondo inmediato, variant/surface/size, objeto y alcance, nombre accesible, glyph oficial, selected si aplica, dato/lectura/límite del conteo, disponibilidad, activación, resultado y recuperación de foco. Resolver contrato base, guía, enmienda Inverse/count-multi y patrón antes de construir. Las matrices usan previewState solo para documentación; no forzar estados visuales en producto ni inventar props. El anfitrión evita duplicados y comunica espera/error/resultado sin asumir loading propio de Icon Button o Dot.
