# Contratos y enmiendas

Registro de alcance, fuente, versión y evidencia según [P05](../protocols/05-SELF-DOCUMENTATION-AND-TRACEABILITY.md).

## FOUNDATIONS-BLUEHEART-VARIABLES-001

[Contrato v0.1.3](../specs/foundations/blueheart-variables.contract.v0.1.3.md) · DELEGATED_FOR_BUILD · [QA](../qa/implementations/blueheart-variables.v0.1.3.review.md). Sustituye el [contrato v0.1.2](../specs/foundations/blueheart-variables.contract.v0.1.2.md) · SUPERSEDED · [QA de implementación](../qa/implementations/blueheart-variables.v0.1.2.review.md). Los candidatos previos y sus datos se conservan en `output/variables-proposal/`.

## Contratos base de controles y navegación

[Tooltip v1.0.0](../specs/components/tooltip.contract.v1.0.0.md) · DELEGATED_FOR_BUILD. El [JSON delegado](../specs/data/tooltip.v1.0.0.json) fija 24 combinaciones, textos, geometría y bindings. P-SLOTS `NOT_APPLICABLE`. [QA de implementación base](../qa/implementations/tooltip.v1.0.0.review.md).

[Search v1.0.0](../specs/components/search.contract.v1.0.0.md) · DELEGATED_FOR_BUILD. El [JSON delegado](../specs/data/search.v1.0.0.json) fija 15 variantes, props de valor y placeholder, y bindings. P-SLOTS `NOT_APPLICABLE`. [QA de implementación base](../qa/implementations/search-breadcrumb-item.v1.0.0.review.md).

[Breadcrumb v1.0.0](../specs/components/breadcrumb.contract.v1.0.0.md) · DELEGATED_FOR_BUILD. El [JSON delegado](../specs/data/breadcrumb.v1.0.0.json) fija cinco composiciones, cantidades de eslabones y Back. P-SLOTS `NOT_APPLICABLE`. [QA de implementación base](../qa/implementations/search-breadcrumb-item.v1.0.0.review.md).

[Breadcrumb item v1.0.0](../specs/components/breadcrumb-item.contract.v1.0.0.md) · DELEGATED_FOR_BUILD. El [JSON delegado](../specs/data/breadcrumb-item.v1.0.0.json) fija 13 variantes, roles de eslabón y bindings. P-SLOTS `NOT_APPLICABLE`. [QA de implementación base](../qa/implementations/search-breadcrumb-item.v1.0.0.review.md).

[File Upload v1.0.0](../specs/components/file-upload.contract.v1.0.0.md) · DELEGATED_FOR_BUILD. El [JSON delegado](../specs/data/file-upload.v1.0.0.json) fija seis variantes, visibilidades, reacciones y dependencias Button y Linear Progress. P-SLOTS `NOT_APPLICABLE`. [QA de implementación base](../qa/implementations/file-upload-checkbox.v1.0.0.review.md).

[Menu item v1.0.0](../specs/components/menu-item.contract.v1.0.0.md) · DELEGATED_FOR_BUILD. El [JSON delegado](../specs/data/menu-item.v1.0.0.json) fija 22 combinaciones, iconos, Tooltip y reacciones. P-SLOTS `NOT_APPLICABLE`. [QA de implementación base](../qa/implementations/sidebar-chain.v1.0.0.review.md).

[Top bar v1.0.0](../specs/components/top-bar.contract.v1.0.0.md) · DELEGATED_FOR_BUILD. El [JSON delegado](../specs/data/top-bar.v1.0.0.json) fija un maestro, Menu item anidado y configuración del Slot Menu items. P-SLOTS `REQUIRED`. [QA de implementación base](../qa/implementations/sidebar-chain.v1.0.0.review.md).

## BUTTON-001 y LOADER-001

[Buttons v1.0.0](../specs/components/buttons.contract.v1.0.0.md) y [Loader v1.0.0](../specs/components/loader.contract.v1.0.0.md) · DELEGATED_FOR_BUILD. Proyección de la raíz vigente y QA de [Figma y web](../qa/implementations/buttons-loader.v1.0.0.review.md).

La [guía Buttons v1.0.1](../specs/components/buttons.usage.amendment.v1.0.1.md) queda SUPERSEDED por la [guía contextual aprobada v1.0.2](../specs/components/buttons.contextual-usage.amendment.v1.0.2.md). La [guía Loader v1.0.1](../specs/components/loader.usage.amendment.v1.0.1.md) continúa DELEGATED_FOR_BUILD. Los contratos base conservan la versión 1.0.0.

[Sidebar v1.0.0](../specs/components/sidebar.contract.v1.0.0.md) · DELEGATED_FOR_BUILD. El [JSON delegado](../specs/data/sidebar.v1.0.0.json) fija dos variantes, cuatro Slots y controles de expansión. P-SLOTS `REQUIRED`. [QA de implementación base](../qa/implementations/sidebar-chain.v1.0.0.review.md).

[Sidebar v1.0.1](../specs/components/sidebar.secondary-control.amendment.v1.0.1.md) · DELEGATED_FOR_BUILD. Delega Secondary para Expand y Collapse en Figma y web. El Ghost de la raíz queda registrado como antecedente.

[Avatar](../specs/components/avatar.contract.v1.0.0.md) y [Avatar group](../specs/components/avatar-group.contract.v1.0.0.md) · DELEGATED_FOR_BUILD con QA documental. Avatar group delega un Slot Avatars. La fotografía tiene procedencia y bloqueo de implementación nativa registrado.

[Company selector](../specs/components/company-selector.contract.v1.0.0.md), [User selector](../specs/components/user-selector.contract.v1.0.0.md), [Header actions](../specs/components/header-actions.contract.v1.0.0.md) y [Header](../specs/components/header.contract.v1.0.0.md) · DELEGATED_FOR_BUILD con QA documental. Header compone los tres maestros, Badge y el asset oficial de Contabilidad.

[Input](../specs/components/input.contract.v1.0.0.md) · DELEGATED_FOR_BUILD con QA documental. Delega dos sets de 21 variantes, Badge subtle/small y los estilos de foco.

[Section Header v2.0.0](../specs/components/section-header.contract.v2.0.0.md) · DELEGATED_FOR_BUILD con [QA documental](../qa/contracts/section-header.v2.0.0.review.md). Componente único con atributos de encendido y apagado, y Slots Status, General actions e Inputs. Sustituye la [v1.0.0](../specs/components/section-header.contract.v1.0.0.md).

[App Shell](../specs/components/app-shell.contract.v1.0.0.md) · DELEGATED_FOR_BUILD con QA documental. Delega cuatro variantes de escritorio y un Body compartido.

[Pagination item](../specs/components/pagination-item.contract.v1.0.0.md) y [Pagination](../specs/components/pagination.contract.v1.0.0.md) · DELEGATED_FOR_BUILD con QA documental. Delega nueve combinaciones del ítem, dos del grupo, Slot Pages y el Input de filas.

[Tab](../specs/components/tab.contract.v1.0.0.md) y [Tabs](../specs/components/tabs.contract.v1.0.0.md) · DELEGATED_FOR_BUILD con QA documental. Delega 24 y tres variantes, respectivamente, y el Slot Tabs.

[Text Area](../specs/components/text-area.contract.v1.0.0.md) · DELEGATED_FOR_BUILD con QA documental. Ocho estados, cuatro estilos y Notches oficial.

[Dropdown item](../specs/components/dropdown-item.contract.v1.0.0.md) y [Dropdown menu](../specs/components/dropdown-menu.contract.v1.0.0.md) · DELEGATED_FOR_BUILD con QA documental. La cadena incluye Options y su scrollbar privado.

[Floating Actions](../specs/components/floating-actions.contract.v1.0.0.md) e [Inline Notification](../specs/components/inline-notification.contract.v1.0.0.md) · DELEGATED_FOR_BUILD con QA documental. Slot abierto de acciones y cinco tipos de aviso.

[Chip](../specs/components/chip.contract.v1.0.0.md) · DELEGATED_FOR_BUILD con QA documental. Delega 40 variantes, anatomía fija y tres modos web.

[Table cell](../specs/components/table-cell.contract.v1.0.0.md) y [Table](../specs/components/table.contract.v1.0.0.md) · DELEGATED_FOR_BUILD con QA documental. Cubre Table, 30 variantes de Cell, Capture y los auxiliares. Table reutiliza Pagination y depende de Avatar a través de Cell.

[Stepper](../specs/components/stepper.contract.v1.0.0.md) · DELEGATED_FOR_BUILD. Conserva dos orientaciones, tres estados, tres posiciones, un conector privado y aliases de los cuatro temas.

[Linear Progress v1.0.0](../specs/components/linear-progress.contract.v1.0.0.md) · DELEGATED_FOR_BUILD. El [JSON delegado](../specs/data/linear-progress.v1.0.0.json) fija 84 variantes de los sets principal y auxiliar, proporciones y reacciones. P-SLOTS `NOT_APPLICABLE`. [QA de implementación base](../qa/implementations/linear-progress.v1.0.0.review.md).

## Logos · LOGOS-001

[Contrato v1.0.0](../specs/components/logos.contract.v1.0.0.md) · DELEGATED_FOR_BUILD · [QA documental PASS](../qa/contracts/logos.v1.0.0.review.md). Alcance Figma en AI Blueheart DS, página Logos. Web NOT_APPLICABLE por la solicitud explícita. La matriz registra 6 sets y 72 variantes, incluidas Beni y Navi con y sin firma CONTPAQi.

[Characters](../specs/components/characters.contract.v1.0.0.md) · DELEGATED_FOR_BUILD con [QA documental](../qa/contracts/characters.v1.0.0.review.md). Dos sets y 13 fases. [Enmienda de identidad](../specs/foundations/characters.identity-chain.amendment.v1.0.0.md) para la cadena de color en las tres colecciones.

## Conversation Composer · CONVERSATION-001

v1.0.0 · DELEGATED_FOR_BUILD con [QA documental PASS](../qa/contracts/conversation-composer.v1.0.0.review.md). La delegación técnica comprende Figma y React web, con dos Slots nativos y sin publicación. [Contrato](../specs/components/conversation-composer.contract.v1.0.0.md)

## Conversation Response · CONVERSATION-RESPONSE-001

v1.0.0 · DELEGATED_FOR_BUILD con [QA documental PASS](../qa/contracts/conversation-response.v1.0.0.review.md). [Contrato](../specs/components/conversation-response.contract.v1.0.0.md).

## User message · USER-MESSAGE-001

v1.0.2 · DELEGATED_FOR_BUILD. La burbuja usa el tono sutil de la marca del tema activo. [Contrato](../specs/components/user-message.contract.v1.0.2.md) · [QA documental](../qa/contracts/user-message.v1.0.2.review.md). [Histórico v1.0.1](../specs/components/user-message.contract.v1.0.1.md) · [Histórico v1.0.0](../specs/components/user-message.contract.v1.0.0.md).

## Chat · CHAT-001

v1.0.0 · DELEGATED_FOR_BUILD. [Contrato](../specs/components/chat.contract.v1.0.0.md) · [QA documental](../qa/contracts/chat.v1.0.0.review.md).

## Chat Sidebar · CHAT-SIDEBAR-001

[Chat Sidebar](../specs/components/chat-sidebar.contract.v1.0.0.md) y cuatro átomos delegados v1.0.0 · [Chat Tool Item](../specs/components/chat-tool-item.contract.v1.0.0.md) · [Chat History Item](../specs/components/chat-history-item.contract.v1.0.0.md) · [Chat Sidebar Section](../specs/components/chat-sidebar-section.contract.v1.0.0.md) · [Chat Plan Usage](../specs/components/chat-plan-usage.contract.v1.0.0.md).

## Checkbox · Posición del label · 2026-11-17

[Checkbox](../specs/components/checkbox.contract.v1.0.0.md) registra las dos posiciones del label y las 30 combinaciones. El default mantiene la etiqueta a la derecha.

## Pagination · Cantidad de registros · 2026-11-17

[Pagination](../specs/components/pagination.contract.v1.0.0.md) define el rango y la cantidad de registros en Default y Compact, con cálculo automático en React.

## Pagination · Posición del resumen · 2026-11-17

[Pagination](../specs/components/pagination.contract.v1.0.0.md) define range position left/right y rangePosition en web, default left. Las cuatro combinaciones conservan texto, controles y selección.

## Table · Sticky Actions · 2026-11-17

[Table](../specs/components/table.contract.v1.0.0.md) añade actions=sticky y stickyActions=true, con Ghost oficiales y sombra lateral. Conserva el contrato 1.0.0 y Default predeterminado. En ambas variantes, Viewport ajusta su altura a la cabecera y las filas. En web, `viewportHeight` es un máximo opcional.

## Body · Contenido de producto · 2026-11-17

[Body · FOUNDATIONS-BODY-001](../specs/foundations/body.contract.v1.0.0.md) delega 33 tokens, cinco estilos tipográficos y el estándar interno 24/16/8/4. Entre Cards y bloques independientes se usan 32 px. Las demos son frames locales y no constituyen una familia de Cards.

## Política de visibilidad de tokens · 2026-11-17

[FOUNDATIONS-TOKEN-VISIBILITY-001](../specs/foundations/token-visibility.contract.v1.0.0.md): corrección de scopes efectivos delegada tras QA documental. Solo component/body/ es interfaz visible de producto; no cambia versiones de familias.

## Contrato primordial de consumo · 2026-11-17

[FOUNDATIONS-PRODUCT-CONSUMPTION-001](../specs/foundations/product-consumption.contract.v1.0.0.md) es obligatorio para ambos workflows. Controles oficiales del DS; solo moléculas locales de producto con Body; carencias atómicas bloqueadas; fuentes y herramientas vigentes consultadas desde GitHub.

## Chat Document Viewer y layout de documento · 2026-11-18

[CHAT-DOCUMENT-VIEWER-001](../specs/components/chat-document-viewer.contract.v1.0.0.md) y [APP-SHELL-DOCUMENT-PREVIEW-001](../specs/components/app-shell.document-preview.amendment.v1.0.0.md): DELEGATED_FOR_BUILD tras QA documental. Visor con Slot nativo y dos variantes adicionales de App Shell, preservando las seis anteriores.

La [enmienda CHAT-DOCUMENT-VIEWER-001-ACTIONS](../specs/components/chat-document-viewer.actions.amendment.v1.0.0.md), 2026-11-19, documenta actions#519:0 nativo y Expandir/Cerrar Icon Buttons Ghost medium, con el mismo ID/key y versión. [QA documental inicial](../qa/contracts/chat-document-viewer.actions.v1.0.0.review.md) conservado. El [cierre de implementación](../qa/implementations/chat-document-viewer.actions.v1.0.0.review.md) registra Description/Slot sincronizados, actions ReactNode y Ghost, operaciones nativas desde instancia, tokens y QA web actual. La instancia de QA se retiró; identidad y versión permanecen. No amplía el QA histórico fuera del alcance ni publica o instala.

## Dropdown menu · búsqueda opcional

[Enmienda DROPDOWN-MENU-001-SEARCH](../specs/components/dropdown-menu.search.amendment.v1.0.0.md): DELEGATED_FOR_BUILD, QA documental PASS, user_audit NOT_REQUIRED. Preserva maestro, Slot y defaults; distingue diseño observado de filtro y accesibilidad web derivados.

## Body · Ampliación semántica por propiedad · 2026-11-18

[FOUNDATIONS-BODY-SEMANTIC-COLORS-001](../specs/foundations/body.semantic-colors.amendment.v1.0.0.md): DELEGATED_FOR_BUILD, QA documental PASS. Añade 19 colores, suma 52 Body y actualiza visibilidad y consumo de producto. IDs/aliases y tipografía iniciales conservados.

## Buttons · Uso contextual y patrones · 2026-11-19

[Guía contextual v1.0.2](../specs/components/buttons.contextual-usage.amendment.v1.0.2.md) y [patrones de acciones v1.0.0](../specs/patterns/buttons.actions.amendment.v1.0.0.md) · aprobación histórica por revisión explícita del PDF de 16 páginas; ambos documentos están ahora SUPERSEDED por sus sucesoras de Text Inverse, incluida Focus solo en navegación de teclado. La guía sustituye únicamente la semántica y Description de uso v1.0.1. Conserva base, recetas, API y defaults. [Evidencia de aprobación](../sources/inventories/buttons-contextual-usage.approval.2026-11-19.json).

## Inputs y Dropdowns · Uso contextual · 2026-11-19

[Input v1.0.1](../specs/components/input.contextual-usage.amendment.v1.0.1.md), [Dropdown menu v1.0.1](../specs/components/dropdown-menu.contextual-usage.amendment.v1.0.1.md), [Dropdown item v1.0.1](../specs/components/dropdown-item.contextual-usage.amendment.v1.0.1.md) y [patrones de captura/selección](../specs/patterns/inputs-dropdowns.forms.amendment.v1.0.0.md) · APPROVED por el PDF contextual de 20 páginas. Las tres guías están ahora SUPERSEDED por [Input v1.0.2](../specs/components/input.contextual-usage.amendment.v1.0.2.md), [Dropdown menu v1.0.2](../specs/components/dropdown-menu.contextual-usage.amendment.v1.0.2.md) y [Dropdown item v1.0.2](../specs/components/dropdown-item.contextual-usage.amendment.v1.0.2.md); los patrones siguen vigentes. Conservan variantes, datos, API, defaults y DM-S01/08. El foco de edición de Input admite teclado o clic y no altera la regla de Button. [Fuente y digests](../sources/inventories/inputs-dropdowns-contextual-usage.approval.2026-11-19.json).

## Checkboxes, Radio Buttons y Toggles · Uso contextual · 2026-11-19

[Radio v1.0.0](../specs/components/radio.contract.v1.0.0.md) · DELEGATED_FOR_BUILD. El [JSON delegado](../specs/data/radio.v1.0.0.json) fija 10 variantes, geometría, etiquetas y reacciones. P-SLOTS `NOT_APPLICABLE`. [QA de implementación base](../qa/implementations/dot-toggle-radio.v1.0.0.review.md).

[Radio group v1.0.0](../specs/components/radio-group.contract.v1.0.0.md) · DELEGATED_FOR_BUILD. El [JSON delegado](../specs/data/radio-group.v1.0.0.json) fija cuatro variantes y reglas del Slot Options. P-SLOTS `REQUIRED`. [QA de implementación base](../qa/implementations/radio-group.v1.0.0.review.md).

[Toggle v1.0.0](../specs/components/toggle.contract.v1.0.0.md) · DELEGATED_FOR_BUILD. El [JSON delegado](../specs/data/toggle.v1.0.0.json) fija ocho variantes, etiqueta, selección y reacciones. P-SLOTS `NOT_APPLICABLE`. [QA de implementación base](../qa/implementations/dot-toggle-radio.v1.0.0.review.md).

[Checkbox v1.0.1](../specs/components/checkbox.contextual-usage.amendment.v1.0.1.md), [Radio v1.0.1](../specs/components/radio.contextual-usage.amendment.v1.0.1.md), [Radio group v1.0.1](../specs/components/radio-group.contextual-usage.amendment.v1.0.1.md), [Toggle v1.0.1](../specs/components/toggle.contextual-usage.amendment.v1.0.1.md) y [cinco patrones de decisión](../specs/patterns/selection-controls.decisions.amendment.v1.0.0.md) · APPROVED por revisión explícita del PDF de 20 páginas. Conserva 30/10/4/8 variantes, tamaños únicos, API y datos; la diferencia web de alineación Radio multilínea permanece observada y no cambia la receta. [Aprobación y hashes](../sources/inventories/selection-controls-contextual-usage.approval.2026-11-19.json).

## Badges y Chips · Uso contextual · 2026-11-19

[Badge v1.0.0](../specs/components/badge.contract.v1.0.0.md) · DELEGATED_FOR_BUILD. El [JSON delegado](../specs/data/badge.v1.0.0.json) fija 18 variantes, dos iconos opcionales y bindings. P-SLOTS `NOT_APPLICABLE`. [QA de implementación base](../qa/implementations/badge.v1.0.0.review.md).

[Badge v1.0.1](../specs/components/badge.contextual-usage.amendment.v1.0.1.md), [Chip v1.0.1](../specs/components/chip.contextual-usage.amendment.v1.0.1.md) y [cinco patrones de estado/filtros](../specs/patterns/badges-chips.status-filters.amendment.v1.0.0.md) · APPROVED por revisión explícita del PDF de 21 páginas. Conserva 18/40 variantes, tipos, tamaños, modos, datos y API. Distingue Badge no interactivo, Focus/selección/presión de Chip, Counter cero y remoción con foco del anfitrión. Warning conserva su excepción local de contraste. [Aprobación y digests](../sources/inventories/badges-chips-contextual-usage.approval.2026-11-19.json).

## Visibilidad de medidas Body · Revalidación 2026-11-19

La [política vigente](../specs/foundations/token-visibility.contract.v1.0.0.md) se verificó también en gap, padding y corner radius del editor. [QA PASS](../qa/implementations/token-visibility.measures.2026-11-19.review.md): 52 Body visibles, 1,457 internos ocultos, cero variables modificadas. Se aclara la etiqueta del binding interno ya asignado; los campos nuevos ofrecen únicamente Body compatibles. Identidades, valores y consumo permanecen; sin nueva versión, publicación o instalación.

## Body · Corrección shape inverse · 2026-11-19

[FOUNDATIONS-BODY-SEMANTIC-COLORS-001](../specs/foundations/body.semantic-colors.amendment.v1.0.0.md) conserva versión 1.0.0 e incorpora el rol shape/inverse → neutral-base blanco, exclusivo SHAPE_FILL. [QA documental PASS](../qa/contracts/body.shape-inverse.2026-11-19.review.md), preparación READY y delegación DELEGATED_FOR_BUILD. Datos y política declaran 53 Body. [QA de implementación PASS](../qa/implementations/body.shape-inverse.2026-11-19.review.md): blanco en cuatro temas, scopes y aliases leídos, 52 definiciones previas y cinco estilos conservados, muestra editable y QA web/build correctos. Sin publicación o instalación.

## Formularios dentro de App Shell · 2026-11-20

- FORMS-APP-SHELL-PATTERNS-001 · v1.0.0 · APPROVED. [Patrón](../specs/patterns/forms.app-shell.amendment.v1.0.0.md), asociado a App Shell y doce familias de composición/captura/feedback. Doce IDs de patrón conservan filas 1/2/3, acciones locales alineadas a la caja del input, relaciones, jerarquías, validación, guardado y salida. No crea familia Form ni altera tokens/API. [Aprobación](../sources/inventories/forms-app-shell.approval.2026-11-20.json) · [QA documental](../qa/contracts/forms.app-shell.v1.0.0.review.md).

## Caution · 2026-11-23

[FOUNDATIONS-CAUTION-001 v1.0.0](../specs/foundations/caution.amendment.v1.0.0.md) · DELEGATED_FOR_BUILD · [QA documental PASS](../qa/contracts/caution.v1.0.0.review.md). Ampliación autorizada para nueve primitivas, cuatro semánticos y ocho tokens component. Body 57 roles; Badge 21 variantes; Linear Progress 105.

## Inline Notification · CTA opcional · 2026-11-23

[INLINE-NOTIFICATION-001-CTA](../specs/components/inline-notification.cta.amendment.v1.0.0.md), DELEGATED_FOR_BUILD tras [QA documental PASS](../qa/contracts/inline-notification.cta.v1.0.0.review.md). Solicitud explícita: Show CTA apagado por defecto, un Button Secondary al activarlo. Preserva cinco tipos y siete propiedades previas; añade una booleana, label de la dependencia y mapeo web. P-SLOTS NOT_APPLICABLE por parte fija única.

## Inline Notification · CTA a la derecha e Isotipo · 2026-11-23

[INLINE-NOTIFICATION-001-LAYOUT-ISOTIPO](../specs/components/inline-notification.layout-isotipo.amendment.v1.0.0.md), DELEGATED_FOR_BUILD tras [QA documental PASS](../qa/contracts/inline-notification.layout-isotipo.v1.0.0.review.md). La corrección explícita sustituye la ubicación vertical inicial del CTA por fila con alineación inferior y agrega selección de Logos Isotipo con máximo 32×32 y proporción intacta. El QA vertical previo conserva su alcance histórico. P-SLOTS NOT_APPLICABLE por indicador reemplazable y acción fija única.

## Body disabled y descriptions Dropdown · 2026-11-23

[FOUNDATIONS-BODY-DISABLED-001](../specs/foundations/body.disabled.amendment.v1.0.0.md): DELEGATED_FOR_BUILD tras [QA documental PASS](../qa/contracts/body.disabled.v1.0.0.review.md). Cuatro roles disabled en component/body/, 61 Body y 1,536 tokens efectivos; solo scopes por propiedad y aliases semánticos existentes. La solicitud también autoriza corregir cinco descriptions Dropdown en Figma desde sus datos canónicos. Se conservan las versiones de los componentes y las skills.

## Tabs · Uso contextual · 2026-11-24

[Tabs](../specs/components/tabs.contextual-usage.amendment.v1.0.0.md), [Tab](../specs/components/tab.contextual-usage.amendment.v1.0.0.md) y [cinco patrones](../specs/patterns/tabs.local-navigation.amendment.v1.0.0.md) · APPROVED. Asociados a once familias. Conservar paneles/IDs, tres tipos, activación manual, Focus independiente, Dot y límites del anfitrión. [Aprobación](../sources/inventories/tabs-contextual-usage.approval.2026-11-24.json).

## Conversation Response · Preview en fila · 2026-11-24

[CONVERSATION-RESPONSE-001-PREVIEW-LAYOUT](../specs/components/conversation-response.preview-layout.amendment.v1.0.0.md) · v1.0.0 · DELEGATED_FOR_BUILD tras [QA documental PASS](../qa/contracts/conversation-response.preview-layout.v1.0.0.review.md). [Datos de layout](../specs/data/conversation-response.preview-layout.v1.0.0.json) SHA-256 380474480ca64ef1e329121841de5e349dd829154e625a2992f93aa332e4af80. Sustituye solo la composición del auxiliar: Title FILL/HUG y Badge HUG/HUG en fila, sin nueva familia ni cambios de tokens. Figma observado conforme a esa estructura. Web sincronizado el 2026-12-04 con [QA de la fila Preview](../qa/implementations/conversation-preview-chat-history.web.2026-12-04.review.md).

## Chat History Item · Indicador opcional · 2026-11-24

[CHAT-HISTORY-ITEM-001-NOTIFICATION](../specs/components/chat-history-item.notification.amendment.v1.0.0.md) · v1.0.0 · DELEGATED_FOR_BUILD tras [QA documental PASS](../qa/contracts/chat-history-item.notification.v1.0.0.review.md). [Datos delegados](../specs/data/chat-history-item.notification.v1.0.0.json) SHA-256 4dd414b3c9f634929eaffdb5a1b9367124ad95575c1fe0e850f992b53ee72fe9. Sustituye solo la superficie nueva show notification y su Dot en cuatro variantes; seis props y Slots/identidad conservados. Documentación Figma comprobada por lectura. React expone showNotification y Dot según el [QA web del cambio](../qa/implementations/conversation-preview-chat-history.web.2026-12-04.review.md). Las descriptions de variantes Figma permanecen pendientes de armonización.

## Header y App Shell · Layout y tokens propios · 2026-11-24

[HEADER-APP-SHELL-SPACING-001](../specs/components/header-app-shell.spacing.amendment.v1.0.0.md) · v1.0.0 · DELEGATED_FOR_BUILD tras [QA documental PASS](../qa/contracts/header-app-shell.spacing.v1.0.0.review.md), Figma/web READY para espaciado. [Tokens nuevos](../specs/tokens/header-app-shell.spacing.v1.0.0.json), SHA-256 c4c32f6b9aca7c41deb62062475b40c03ac48fc6d1068ec627006ce3503fe683; [mapa de 62 campos](../specs/data/header-app-shell.spacing.v1.0.0.json), SHA-256 5cb15ab2f6b22034a06d263071af3fca4af2f1eb5f66a79dbaaf66e9c6ad366c. La corrección del 26 de noviembre fija Header en 24 y Content en 32 superiores con gap raíz 0, en las ocho variantes. Los FLOAT internos conservan su identidad y el rol de Header consume spacing-xl. [QA Figma/web PASS](../qa/implementations/header-app-shell.spacing.v1.0.0.review.md). P-SLOTS no cambia mecanismo; las familias mantienen su aplicabilidad.

## Chat Rail Item y Chat Sidebar · 2026-11-24

[CHAT-RAIL-ITEM-001](../specs/components/chat-rail-item.contract.v1.0.0.md) y [CHAT-SIDEBAR-001-RAIL-ITEM](../specs/components/chat-sidebar.rail-item.amendment.v1.0.0.md) v1.0.0 DELEGATED_FOR_BUILD. Ocho variantes con Selected independiente, Dot medium 12×12 y foco brand-strong. [16 tokens](../specs/tokens/chat-rail-item.v1.0.0.json) con scopes internos y aliases en cuatro modos. Chat Sidebar comparte Content#258:0 en nueve variantes, todas sin altura mínima en el maestro. [QA documental PASS](../qa/contracts/chat-rail-item.v1.0.0.review.md).

## Chat Sidebar · versiones V1 y V2 · 2026-11-24

[CHAT-SIDEBAR-001-V1-V2](../specs/components/chat-sidebar.v1-rail-panel.amendment.v1.0.0.md), v1.0.0, DELEGATED_FOR_BUILD. Incorpora un Rail y un Panel V1 para historial de acceso único. Las nueve combinaciones previas corresponden a V2 y conservan sus maestros. [Datos](../specs/data/chat-sidebar.v1-rail-panel.v1.0.0.json), [tokens](../specs/tokens/chat-sidebar.v1-rail-panel.v1.0.0.json) y [QA documental](../qa/contracts/chat-sidebar.v1-rail-panel.v1.0.0.review.md).

## Logos corporativos · 2026-11-24

[LOGOS-001-CORPORATE-SVG](../specs/components/logos.corporate-svg.amendment.v1.0.0.md) v1.0.0 DELEGATED_FOR_BUILD. Se agregan tres variantes al set CONTPAQi con alcance Figma. El total vigente es de seis sets y 75 variantes. [QA documental](../qa/contracts/logos.corporate-svg.v1.0.0.review.md).

## Header · Logotipos proporcionales · 2026-11-25

[HEADER-001-LOGO-SIZING](../specs/components/header.logo-sizing.amendment.v1.0.0.md) v1.0.0 DELEGATED_FOR_BUILD. Regla de 40, 44 o 48 px de altura con ancho proporcional y una sola región de marca. [Matriz](../specs/data/header.logo-sizing.v1.0.0.json) · [QA documental](../qa/contracts/header.logo-sizing.v1.0.0.review.md).

## Floating Actions y Dot · Alcance de selección · 2026-11-25

[Dot v1.0.0](../specs/components/dot.contract.v1.0.0.md) · DELEGATED_FOR_BUILD. El [JSON delegado](../specs/data/dot.v1.0.0.json) fija 28 variantes base, tamaños, presencia y contadores. P-SLOTS `NOT_APPLICABLE`. [QA de implementación base](../qa/implementations/dot-toggle-radio.v1.0.0.review.md).

[FLOATING-ACTIONS-001-SELECTION-SCOPE](../specs/components/floating-actions.selection-scope.amendment.v1.0.0.md) y [DOT-001-COUNT-MULTI](../specs/components/dot.count-multi.amendment.v1.0.0.md), v1.0.0 DELEGATED_FOR_BUILD. El menú elige la página actual o todo el histórico seleccionado. Dot admite ocho combinaciones de ancho expandido y conserva las de presencia. [Datos](../specs/data/floating-actions.selection-scope.v1.0.0.json) · [QA documental](../qa/contracts/floating-actions.selection-scope.v1.0.0.review.md).

## Tablas, paginación y Floating Actions · Uso contextual · 2026-11-25

Cinco guías APPROVED de [Table](../specs/components/table.contextual-usage.amendment.v1.0.0.md), [Cell/Capture](../specs/components/table-cell.contextual-usage.amendment.v1.0.0.md), [Pagination](../specs/components/pagination.contextual-usage.amendment.v1.0.0.md), [item](../specs/components/pagination-item.contextual-usage.amendment.v1.0.0.md) y [Floating Actions](../specs/components/floating-actions.contextual-usage.amendment.v1.0.0.md), con [siete patrones](../specs/patterns/tables-pagination-selection.amendment.v1.0.0.md). El contador Default se prescribe a la derecha sin cambiar la API implícita; X adopta limpieza de selección en este patrón.

## Padding y separación de composición · 2026-11-26

[BODY-COMPOSITION-SPACING-001](../specs/foundations/body.contract.v1.0.0.md#padding-y-separación-en-composición) · Padding interior 24 en superficies delimitadas y 0 en wrappers sin delimitación. Separación de 32 entre bloques independientes y 16 entre control y contenido; tope efectivo 32. La política de consumo delega estas medidas y roles a su JSON.

La aclaración del mismo día incluye Cards primary con radio de 16 px, sombra visible o ambos en el padding interior de 24. [Iconos sobre blanco](../specs/foundations/body.icons-on-white.amendment.v1.0.0.md) agrega Warning y Caution con SHAPE_FILL. El inventario visible Body suma 63.

## Inline Notification · CTA centrado · 2026-11-26

[Layout vigente](../specs/components/inline-notification.layout-isotipo.amendment.v1.0.0.md) ordena Content, CTA y Dismiss en una fila centrada. Show CTA conserva el default false y la receta Secondary small.

## Charts · CHART-001 · 2026-11-26

[Charts 1.0.0](../specs/components/chart.contract.v1.0.0.md) y [FOUNDATIONS-CHART-001](../specs/foundations/chart.contract.v1.0.0.md) quedan DELEGATED_FOR_BUILD por alcance de la solicitud y DEC-AI-TECHNICAL-CLOSURE-001. Los datos delegados fijan ocho variantes, cinco auxiliares y 89 variables en las tres colecciones existentes.

### Chat Sidebar V1 · Orden del encabezado · 2026-11-26

La [enmienda V1/V2](../specs/components/chat-sidebar.v1-rail-panel.amendment.v1.0.0.md#orden-del-encabezado-del-panel-v1-en-figma--26-de-noviembre-de-2026) registra el orden observado **título → Buscar → Cerrar** en Panel. El [JSON delegado](../specs/data/chat-sidebar.v1-rail-panel.v1.0.0.json) especifica el orden para Figma mediante `figma_header_order`. La versión de la familia sigue siendo 1.0.0.

## Icon Button Ghost Inverse · ICON-BUTTON-GHOST-INVERSE-001 · 2026-12-04

[Icon Button v1.0.0](../specs/components/icon-button.contract.v1.0.0.md) · DELEGATED_FOR_BUILD. El [JSON delegado](../specs/data/icon-button.v1.0.0.json) fija 90 variantes base, iconos, badges y reacciones. P-SLOTS `NOT_APPLICABLE`. [QA de implementación base](../qa/implementations/sidebar-chain.v1.0.0.review.md).

[Enmienda vigente](../specs/components/icon-button.ghost-inverse.amendment.v1.0.0.md) · v1.0.0 · DELEGATED_FOR_BUILD tras [QA documental PASS](../qa/contracts/icon-button.ghost-inverse.v1.0.0.review.md). Agrega el eje de superficie en Ghost con 30 combinaciones inverse. Delega sus [nueve colores internos](../specs/tokens/icon-button.ghost-inverse.v1.0.0.json) y los [bindings por variante](../specs/data/icon-button.ghost-inverse.v1.0.0.json).

## Button Text Inverse · BUTTON-TEXT-INVERSE-001 · 2026-12-04

[Enmienda v1.0.0](../specs/components/button.text-inverse.amendment.v1.0.0.md) · DELEGATED_FOR_BUILD tras [QA documental PASS](../qa/contracts/button.text-inverse.v1.0.0.review.md). El set Text incorpora una superficie oscura en sus tres tamaños y seis estados. Delega [siete roles de color](../specs/tokens/button.text-inverse.v1.0.0.json) y [18 recetas](../specs/data/button.text-inverse.v1.0.0.json).

## Dot e Icon Button · Uso contextual · 2026-12-04

[Dot](../specs/components/dot.contextual-usage.amendment.v1.0.0.md), [Icon Button](../specs/components/icon-button.contextual-usage.amendment.v1.0.0.md) y [seis patrones](../specs/patterns/dot-icon-button.signals-actions.amendment.v1.0.0.md) · APPROVED v1.0.0. La guía de Icon Button está ahora SUPERSEDED por la [v1.0.1](../specs/components/icon-button.contextual-usage.amendment.v1.0.1.md); Dot y los patrones siguen vigentes. Señal/acción, conteos con alcance, teclado, selección y Ghost inverse por superficie inmediata; no cambia API/datos/tokens.

## Buttons Text Inverse · Uso contextual · 2026-12-04

[Guía v1.0.3](../specs/components/buttons.contextual-usage.amendment.v1.0.3.md) y [patrones v1.0.1](../specs/patterns/buttons.actions.amendment.v1.0.1.md) APPROVED. La guía está ahora SUPERSEDED por la [v1.0.4](../specs/components/buttons.contextual-usage.amendment.v1.0.4.md); los patrones siguen vigentes. Sustituyen su alcance contextual previo; seis patrones, superficie inmediata y 108 combinaciones existentes.

## Normalización de enmiendas · Lote 1 · 2026-12-04

Por solicitud explícita `solicitud-codex-normalizacion-enmiendas.md`, D5: la [guía contextual Buttons v1.0.2](../specs/components/buttons.contextual-usage.amendment.v1.0.2.md) pasa a SUPERSEDED, con `superseded_by: BUTTON-CONTEXTUAL-USAGE-INVERSE-001` ([v1.0.3](../specs/components/buttons.contextual-usage.amendment.v1.0.3.md)); los [patrones de acciones v1.0.0](../specs/patterns/buttons.actions.amendment.v1.0.0.md) pasan a SUPERSEDED, con `superseded_by: BUTTON-ACTION-PATTERNS-INVERSE-001` ([v1.0.1](../specs/patterns/buttons.actions.amendment.v1.0.1.md)). Se conservan los archivos y sus cuerpos como historial. Este lote no migra identidades ni reglas de diseño. Evidencia: `output/amendment-migration/phase1/`. Publicación e instalación: NOT_RUN por restricción explícita.

## Enmiendas · Convención unificada · 2026-12-04

Las 53 enmiendas de `specs/` usan `type: amendment`, identidad efectiva `amendment_id`, contrato primario `base_contract_id` y cobertura completa `applies_to`. La cadena layout/isotipo de Inline Notification conserva `extends_amendment: INLINE-NOTIFICATION-001-CTA`; Characters no declara extensión. Los aliases `contract_id`, `amends` y `base_contract` permanecen. Se conservan los cuerpos y estados, incluidas las tres históricas SUPERSEDED tras el lote separado de Buttons.

[Convención](../references/AMENDMENT-METADATA-CONVENTION.md) · [Plantilla](../templates/amendment.template.md) · [Matriz y comprobantes](../output/amendment-migration/). Dot/Icon Button mantiene la base declarada Icon Button por la enmienda explícita a D2.

Las cinco bases ya citadas en la decisión incorporan `specs/tokens/component-layer.correction.json` a `data_refs`, sin cambiar sus JSON base, el correctivo ni sus hashes. La normalización no añade reglas visuales, variantes, API ni implementaciones.

## Snackbar · SNACKBAR-001 v1.0.0

DELEGATED_FOR_BUILD · Slots NOT_APPLICABLE, anatomía fija con controles tipados. [Contrato](../specs/components/snackbar.contract.v1.0.0.md) · [Datos](../specs/data/snackbar.v1.0.0.json) · [Tokens](../specs/tokens/snackbar.v1.0.0.json) · [QA documental](../qa/contracts/snackbar.v1.0.0.review.md).

## Toast · TOAST-001 v1.0.0

DELEGATED_FOR_BUILD · Slots NOT_APPLICABLE por anatomía fija. [Contrato](../specs/components/toast.contract.v1.0.0.md) · [Datos](../specs/data/toast.v1.0.0.json) · [Tokens](../specs/tokens/toast.v1.0.0.json) · [QA documental](../qa/contracts/toast.v1.0.0.review.md)

## DESKTOP-CONTROL-SIZING-001

[Composición desktop v1.0.0](../specs/patterns/desktop-control-sizing.amendment.v1.0.0.md) · SUPERSEDED por DESKTOP-CONTROL-SIZING-002 · BUTTON-001, ICON-BUTTON-001, INPUT-001 y SEARCH-001. Medium por defecto. Small situacional para controles locales de menor jerarquía. Conserva las recetas específicas y los datos delegados de cada familia. P-SLOTS `NOT_APPLICABLE`. [QA documental](../qa/contracts/desktop-control-sizing.v1.0.0.review.md).

## Beta · BETA-001

v1.0.0 · DELEGATED_FOR_BUILD. [Contrato](../specs/components/beta.contract.v1.0.0.md) · [Datos](../specs/data/beta.v1.0.0.json) · [Tokens](../specs/tokens/beta.v1.0.0.json) · [QA documental](../qa/contracts/beta.v1.0.0.review.md). [Consumo en Sidebar y Menu item](../specs/components/sidebar.beta.amendment.v1.0.0.md).


## Inline Notification y Snackbar · uso contextual · 11 dic 2026

APPROVED · [Inline Notification](../specs/components/inline-notification.contextual-usage.amendment.v1.0.0.md), [Snackbar](../specs/components/snackbar.contextual-usage.amendment.v1.0.0.md) y [cinco patrones de feedback](../specs/patterns/feedback.contextual-temporary.amendment.v1.0.0.md). Adoptan el PDF de 20 páginas tras «vuelvelo md». Diferencian permanencia, error de campo, confirmación reciente y coordinación con Floating Actions a 32 px / Snackbar a 24 px. Conservan CTA centrado, controles inverse, Focus de teclado, temporizadores y API. [Registro de adopción](../sources/inventories/inline-snackbar-contextual-usage.approval.2026-12-11.json) · [QA documental](../qa/contracts/inline-snackbar.contextual-usage.v1.0.0.review.md).

## Guías contextuales de 36 familias · 2026-12-17

APPROVED. Las enmiendas v1.0.0 incorporan 76 recetas y seis patrones compartidos. [Guías por familia y control documental](../qa/contracts/contextual-guides.v1.0.0.review.md). [Aprobación](../sources/inventories/contextual-guides.approval.2026-12-17.json).

## DESKTOP-CONTROL-SIZING-002

[Tamaño predeterminado de botones y campos v2.0.0](../specs/patterns/desktop-control-sizing.amendment.v2.0.0.md) · DELEGATED_FOR_BUILD · [QA documental](../qa/contracts/desktop-control-sizing.v2.0.0.review.md). Default medium en Button, Icon Button, Input, Search y Dropdown item. Guías vigentes: [buttons v1.0.4](../specs/components/buttons.contextual-usage.amendment.v1.0.4.md), [icon-button v1.0.1](../specs/components/icon-button.contextual-usage.amendment.v1.0.1.md), [input v1.0.2](../specs/components/input.contextual-usage.amendment.v1.0.2.md), [search v1.0.1](../specs/components/search.contextual-usage.amendment.v1.0.1.md), [dropdown-item v1.0.2](../specs/components/dropdown-item.contextual-usage.amendment.v1.0.2.md), [dropdown-menu v1.0.2](../specs/components/dropdown-menu.contextual-usage.amendment.v1.0.2.md). Las versiones anteriores quedan SUPERSEDED.
