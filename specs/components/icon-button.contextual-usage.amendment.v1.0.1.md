---
contract_schema: sdd-project/0.2
contract_id: ICON-BUTTON-001
amendment_id: ICON-BUTTON-CONTEXTUAL-USAGE-002
name: Icon Button · Acción, selección y superficies
type: amendment
version: 1.0.1
status: DELEGATED_FOR_BUILD
last_updated: 2026-12-22
base_contract: specs/components/icon-button.contract.v1.0.0.md
applies_to: [ICON-BUTTON-001]
related_components: [DOT-001, BUTTON-001, TABLE-CELL-001, HEADER-ACTIONS-001, FLOATING-ACTIONS-001, CHAT-RAIL-ITEM-001]
pattern_ids: [ICON-BUTTON-ROW-ACTIONS-001, ICON-BUTTON-DARK-SURFACE-001, ICON-BUTTON-TOGGLE-001]
slot_applicability: NOT_APPLICABLE
inherited_approval_ref: sources/inventories/dot-icon-button-contextual-usage.approval.2026-12-04.json
supersedes: ICON-BUTTON-CONTEXTUAL-USAGE-001
supersedes_scope: "Tamaño predeterminado medium en Figma y React y su Description; conserva las demás reglas, datos, geometría, tokens y variantes."
user_audit: NOT_REQUIRED
human_review_policy: OPTIONAL_NON_BLOCKING
base_contract_id: ICON-BUTTON-001
---

# Icon Button · Guía contextual

**Cambio de esta versión · 2026-12-22.** El usuario fijó `medium` como tamaño predeterminado de botones y campos. Sustituye la [guía v1.0.0](icon-button.contextual-usage.amendment.v1.0.0.md); las demás reglas se conservan. [Norma de tamaños](../patterns/desktop-control-sizing.amendment.v2.0.0.md).

Adopta las páginas 8–17 y 20–27 del PDF aprobado. Complementa [ICON-BUTTON-001](icon-button.contract.v1.0.0.md), [Ghost Inverse](icon-button.ghost-inverse.amendment.v1.0.0.md), la [guía de Dot](dot.contextual-usage.amendment.v1.0.0.md) y los [patrones](../patterns/dot-icon-button.signals-actions.amendment.v1.0.0.md). No cambia las 90 variantes base ni las 30 Inverse, API, tokens o geometría.

## Guía semántica normativa

### Elegir acción, jerarquía y contenido

**ICON-INTENT-01.** Usar para una acción reconocible sin texto visible cuando icono y contexto permiten identificar efecto y objeto: Ver comprobante F-1041, Editar comprobante F-1041, Cerrar detalle. Mantener orden entre registros. Si la acción es ambigua, poco frecuente o necesita explicar consecuencias, priorizar Button con Label visible; una operación fiscal crítica no se explica solo con Trash o X.

**ICON-NAME-01.** `label` accesible obligatorio, con verbo y objeto; no «icono», «botón» o nombre SVG. En alternancia conservar nombre estable y comunicar aria-pressed. Tooltip es complemento accesible por foco y puntero, no único nombre ni lugar de una condición imprescindible. No hay Tooltip automático.

| Variant | Cuándo usar | Evita |
|---|---|---|
| primary | Acción iconográfica principal reconocible de la región. | Varias acciones primary compitiendo o usar selected. |
| secondary | Acción complementaria o alternancia con superficie reconocible. | Comunicar alternancia solo por color. |
| ghost | Acción discreta de barra, fila o cierre, con estructura aportada por el contexto; admite alternancia. | Esconder una acción que requiere texto o reemplazar navegación por selected. |
| danger | Operación destructiva con objeto y confirmación/recuperación según el flujo. | Dot, selected o icono ambiguo para una decisión crítica. |

**ICON-CONTENT-01.** Un glyph centrado Phosphor Light, intercambiable desde la API oficial. Bell es el valor inicial, no el icono de toda acción. Sin Label visible, iconos laterales, href, loading, touchTargets ni Slots arbitrarios propios. Un caret no implementa menú; el anfitrión aporta apertura y datos. Navegación Sidebar/Chat Rail conserva su familia y destino.

### Small, medium y large

| Size React/Figma | Control / glyph | Contexto y Dot |
|---|---|---|
| small | 32×32 / 16 px | Acciones repetidas de fila o barra compacta de escritorio, con separación y nombres claros. Dot notification 8 px sin número. |
| medium | 40×40 / 20 px | **Tamaño predeterminado** en Figma y React. Densidad normal, coherente con controles vecinos. Dot count medium, alto 16 px. |
| large | 48×48 / 24 px | Composición que necesita esa escala, como acciones del Header. Dot count large, alto 20 px. |

**ICON-SIZE-01.** El tamaño predeterminado es `medium`; declara `small` o `large` cuando el contexto o una receta lo pidan. Tamaño no expresa prioridad ni severidad. La API usa medium, no middle. Para uso táctil, medium/small necesitan objetivo activable real ampliado o elegir large. Padding de un wrapper no garantiza activación en toda esa área; no inventar prop touchTargets. Conservar radio 8 y centrado; no reducir el control para encajar más acciones.

### Default, Hover, Pressed, Focus, Disabled y Selected

**ICON-STATE-01.** Default es reposo; Hover acompaña al puntero; Pressed es transitorio durante presión. No equivalen a éxito, guardado ni opción activada. El anfitrión ejecuta la operación y comunica su resultado.

**ICON-SELECTED-01.** Selected persistente es un eje separado, solo secondary/ghost. Controlarlo desde el anfitrión y comunicar aria-pressed para alternancias como Fijar vista. No activar selected por foco ni por notificación. Primary/danger no ofrecen ese eje.

**ICON-FOCUS-01.** Mostrar Focus al navegar con teclado, como Tab/Shift+Tab, usando focus-visible. No por Hover ni como halo permanente tras clic. Mantenerlo independiente de selected. El anillo conserva trazo 2 px, radio 12, caja control+8 y extensión de 4 px alrededor. Dejar espacio sin recortes. `previewState` sirve para revisar estados en catálogo, no para gestionar foco del producto.

**ICON-DISABLED-01.** Disabled bloquea activación; selected, si estaba activo, conserva su valor. Explicar indisponibilidad si se necesita para continuar; no esconder motivo solo en Tooltip. No confundir disabled con loading. Enter/Espacio activa un botón nativo habilitado; menús y diálogos requieren relaciones, gestión y retorno de foco del anfitrión. No atrapar foco en una barra no modal.

### Ghost default e Inverse

**ICON-SURFACE-01.** Elegir por el fondo inmediato: Ghost default sobre claro e inverse sobre oscuro, incluso si el resto de la pantalla es claro. Para cerrar aviso oscuro, Ghost Inverse + X + «Cerrar aviso de exportación lista». Cierra ese aviso; no revierte la exportación. No activar Inverse globalmente por el tema de la aplicación ni aplicarlo sobre blanco o cualquier color de marca sin revisar la superficie real.

**ICON-SURFACE-02.** Inverse es un eje de Ghost, no quinta variante ni nueva jerarquía. `surface` opcional inicia default y solo se aplica a ghost; las demás variantes usan base. No repintar glyph/fondo/anillo para simularlo. Conserva tamaños, swap, Dot y comportamiento. Ghost suma 60 combinaciones (30 default +30 inverse); familia total 120: primary15 +secondary30 +ghost60 +danger15.

**ICON-INVERSE-STATE-01.** Reposo libre transparente con icono claro; Hover y Pressed usan recetas oscuras propias. Selected usa fondo de acento claro e icono oscuro, y Hover seleccionado fondo neutral claro. Focus usa acento del modo: Contable azul, Administrativo verde, Servicios naranja y Personas morado. Disabled conserva su receta y semántica. No fijar azul en todos los temas ni usar selected para destacar un cierre. Los nueve tokens y sus aliases se delegan a la enmienda Inverse; no se duplican valores editables aquí.

### Show badge y Dot

**ICON-DOT-01.** Show badge corresponde a Dot, no Badge. Inicia apagado. Large=count/large; medium=count/medium; small=notification/small sin número. Danger suprime el indicador. Inverse no cambia su receta a white ni ofrece badgeColor. El Dot es decorativo y no añade foco; el nombre accesible anuncia cualquier conteo relevante.

**ICON-DOT-02.** badgeCount y badgeMaxCount son textos independientes. badgeMaxCount elige count-expand en medium/large, sin conversión automática de 100 a 99+. El contador crece a la izquierda; un texto largo puede cubrir el glyph. Revisar reconocimiento: si falla, definir un límite real con count-expand o usar otro resumen; no reducir texto ni cambiar anclaje. Abrir notificaciones no acredita lectura. Una acción explícita puede limpiar señal y actualizar nombre; definir política del anfitrión.

## Description exacta

Texto por set del [contrato base](icon-button.contract.v1.0.0.md), con el tamaño predeterminado. Sincronizado en el maestro el 22 de diciembre de 2026. [Lectura](../../implementations/figma/control-sizing-default-2026-12-22/readback.json).

| Set | Description |
|---|---|
| Icon Button/primary | ICON-BUTTON-001 · Usa primary para una acción iconográfica principal. Conserva un nombre accesible y comunica conteos desde el anfitrión. Evita usar un icono ambiguo. Ejemplo: Abrir notificaciones. Ficha local: Icon Button / ICON-BUTTON-001. Tamaño predeterminado: medium, 40 px. |
| Icon Button/secondary | ICON-BUTTON-001 · Usa secondary para una acción complementaria o alternancia. Comunica selected con aria-pressed cuando corresponda. Evita depender solo del color. Ejemplo: Fijar vista. Ficha local: Icon Button / ICON-BUTTON-001. Tamaño predeterminado: medium, 40 px. |
| Icon Button/ghost | ICON-BUTTON-001 · Usa ghost para controles iconográficos discretos y alternancias. Conserva foco visible y nombre accesible. Evita deducir la acción de un caret sin contexto. Ejemplo: Expandir navegación. Ficha local: Icon Button / ICON-BUTTON-001. surface=inverse: solo sobre superficies oscuras (p. ej. cerrar en Snackbar); usa icon-button/color/*/inverse-*. En superficies claras usa surface=default. Tamaño predeterminado: medium, 40 px. |
| Icon Button/danger | ICON-BUTTON-001 · Reserva danger para acciones destructivas. Identifica el objeto y aplica la confirmación del flujo. Evita añadir un indicador Dot a danger. Ejemplo: Eliminar borrador. Ficha local: Icon Button / ICON-BUTTON-001. Tamaño predeterminado: medium, 40 px. |

## Aceptación y procedencia

Comprobar intención/jerarquía, nombre, tamaños y objetivo activable, Focus frente a selected, disabled, superficie inmediata, cuatro temas y restricciones de Dot. Resolver familia/anfitrión en filas, Header, notificaciones y cierre. P-SLOTS NOT_APPLICABLE por glyph intercambiable y Dot opcional en anatomía fija. Aprobación contextual EXPLICIT; matrices DERIVED de datos; comportamiento web OBSERVED en API/fixture local del PDF con 32 comprobaciones y 33 capturas. No atribuir servicio remoto, persistencia, nuevo QA Figma o accesibilidad universal a estas pruebas.
