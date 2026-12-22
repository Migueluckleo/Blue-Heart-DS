---
contract_schema: "sdd-project/0.2"
contract_id: "CHAT-SIDEBAR-SECTION-001"
amendment_id: "CHAT-SIDEBAR-SECTION-CONTEXTUAL-USAGE-001"
name: "Chat Sidebar Section · Guía contextual de uso"
type: "amendment"
version: "1.0.0"
status: "APPROVED"
last_updated: "2026-12-17"
base_contract: "specs/components/chat-sidebar-section.contract.v1.0.0.md"
base_contract_id: "CHAT-SIDEBAR-SECTION-001"
applies_to: ["CHAT-SIDEBAR-SECTION-001"]
related_components: ["CHAT-SIDEBAR-001", "CHAT-HISTORY-ITEM-001", "CHAT-TOOL-ITEM-001"]
pattern_ids: ["CHAT-SIDEBAR-SECTION-001-PATTERN-01", "CHAT-SIDEBAR-SECTION-001-PATTERN-02"]
slot_applicability: "REQUIRED"
approval_ref: "sources/inventories/contextual-guides.approval.2026-12-17.json"
supersedes_scope: "Adopta criterios contextuales de la revisión aprobada dentro de las recetas y el alcance de plataforma vigentes."
user_audit: "NOT_REQUIRED"
human_review_policy: "OPTIONAL_NON_BLOCKING"
---

# Chat Sidebar Section · Guía contextual de uso

Alcance Figma y web según sus fuentes. Uso contextual aprobado el 17 de diciembre de 2026. Aplicar la base y sus enmiendas vigentes para resolver anatomía, API, datos, tokens y diferencias de plataforma. [Contrato base](chat-sidebar-section.contract.v1.0.0.md) · [Patrones compartidos](../patterns/contextual-use.conversation-and-documents.amendment.v1.0.0.md).

## Guía semántica normativa

Agrupar filas relacionadas del panel bajo un título reconocible.

Usar para Fijados, Carpetas o Recientes. El encabezado orienta, no cambia automáticamente de vista ni ejecuta la acción de todas sus filas.

### Elegir por intención

| Regla | Necesidad | Componente / decisión | Motivo y límite |
|---|---|---|---|
| CHAT-SIDEBAR-SECTION-001-USE-INTENT-01 | Agrupar conversaciones o herramientas relacionadas | Chat Sidebar Section | Un título ordena una lista vertical dentro del Panel. |
| CHAT-SIDEBAR-SECTION-001-USE-INTENT-02 | Cambiar de vista del lateral | Chat Rail Item | Es selección persistente de módulo, no agrupación de filas. |
| CHAT-SIDEBAR-SECTION-001-USE-INTENT-03 | Abrir una conversación | Chat History Item | La fila aporta selección, fecha, novedades y acciones locales. |
| CHAT-SIDEBAR-SECTION-001-USE-INTENT-04 | Ejecutar una herramienta o expandir carpeta | Chat Tool Item | Su acción/expansión se define por el producto. |

### Anatomía y significado

| Regla | Parte | Qué comunica | Uso a evitar |
|---|---|---|---|
| CHAT-SIDEBAR-SECTION-001-USE-PART-01 | Title | Nombre del grupo: Fijados, Carpetas o Recientes según contenido. | No usar el mismo título para grupos indistinguibles. |
| CHAT-SIDEBAR-SECTION-001-USE-PART-02 | Items | Slot vertical abierto con filas compatibles y orden real. | No copiar una cantidad fija de la muestra. |
| CHAT-SIDEBAR-SECTION-001-USE-PART-03 | Plus opcional | Ghost Small; aparece cuando existe onAdd. | No prometer creación de carpetas solo por mostrarlo. |
| CHAT-SIDEBAR-SECTION-001-USE-PART-04 | Sección h3 | Conserva nombre y nivel dentro del Panel. | No convertir el título en botón de expansión que no existe. |
| CHAT-SIDEBAR-SECTION-001-USE-PART-05 | Estados de fila | Pertenecen a History Item o Tool Item, no al contenedor. | No usar un color de sección para simular selected de todos. |

### Variantes, tamaños, superficie e iconos

Un componente con título y acción opcional. Items es Slot vertical abierto; la cantidad de la muestra no limita filas. Plus pertenece a la sección cuando existe onAdd, con Icon Button Ghost Small.

### Criterio por configuración

| Regla | Opción existente | Cuándo y por qué | Evita |
|---|---|---|---|
| CHAT-SIDEBAR-SECTION-001-USE-CONFIG-01 | Con onAdd | La sección admite una operación contextual de agregar o abrir su flujo. | No dejar el botón con un efecto ficticio. |
| CHAT-SIDEBAR-SECTION-001-USE-CONFIG-02 | Sin onAdd | No se muestra Plus. | No crear un botón disabled adicional como supuesto default. |
| CHAT-SIDEBAR-SECTION-001-USE-CONFIG-03 | children con History Items | Agrupación de conversaciones reales. | No mezclar sus novedades con el uso del plan. |
| CHAT-SIDEBAR-SECTION-001-USE-CONFIG-04 | children con Tool Items | Herramientas o carpetas relacionadas con esa sección. | No asumir que la sección expande automáticamente todos los hijos. |
| CHAT-SIDEBAR-SECTION-001-USE-CONFIG-05 | Lista vacía | El host puede aportar una ausencia útil según tarea. | No insertar una conversación de ejemplo para llenar espacio. |
| CHAT-SIDEBAR-SECTION-001-USE-CONFIG-06 | 0..n filas | Cantidad determinada por contenido, no por la captura de Figma. | No recortar a dos filas como límite documental. |
| CHAT-SIDEBAR-SECTION-001-USE-CONFIG-07 | Orden | El host define fijados, recencia o criterio de la lista. | No mover filas solo por hover. |

### Contenido que se entiende

| Regla | Texto confuso o incompleto | Propuesta contextual | Motivo |
|---|---|---|---|
| CHAT-SIDEBAR-SECTION-001-USE-COPY-01 | Sección | Recientes | Describe un criterio que la lista realmente cumple. |
| CHAT-SIDEBAR-SECTION-001-USE-COPY-02 | Agregar | Agregar en Carpetas, según nombre accesible de receta | La acción se asocia al grupo correcto. |
| CHAT-SIDEBAR-SECTION-001-USE-COPY-03 | Lista sin datos | Aún no hay conversaciones fijadas | Explica ausencia sin inventar contenido. |

### Estados y transiciones

| Regla | Estado / condición | Significado o disparador | Respuesta y límite |
|---|---|---|---|
| CHAT-SIDEBAR-SECTION-001-USE-STATE-01 | Sección disponible | El título identifica el conjunto de filas. | Mantener relación clara con el Panel activo. |
| CHAT-SIDEBAR-SECTION-001-USE-STATE-02 | Agregar solicitado | onAdd ejecuta o abre el flujo que el host define. | No equivale a un objeto ya creado. |
| CHAT-SIDEBAR-SECTION-001-USE-STATE-03 | Creación completada | El host incorpora el resultado a children. | Nombrar y ordenar el nuevo elemento según la política real. |
| CHAT-SIDEBAR-SECTION-001-USE-STATE-04 | Error de creación | Se conserva lista previa y una recuperación contextual. | No añadir una fila ficticia como éxito visual. |
| CHAT-SIDEBAR-SECTION-001-USE-STATE-05 | Fila seleccionada | El estado lo aporta el componente hijo. | No cambiar todas las filas por activar Plus. |
| CHAT-SIDEBAR-SECTION-001-USE-STATE-06 | Cambio de vista | El host actualiza grupos pertinentes del Panel. | Conservar borrador e identidad de conversación fuera de esta sección. |

#### Comportamiento que ya ofrece la implementación

children conserva orden y componentes oficiales. onAdd crea o abre la acción de esa sección según host; no se deduce creación remota de carpetas. Sin callback no se muestra Plus. El estado de las filas pertenece a cada átomo.

#### Teclado, foco y acceso

Sección con nombre y h3; la acción se nombra Agregar en Título. Mantener jerarquía de encabezados y no convertir el título en un botón de expansión no previsto.

### Patrones de producto

<a id="chat-sidebar-section-001-pattern-01"></a>

#### CHAT-SIDEBAR-SECTION-001-PATTERN-01 · Agrupar conversaciones recientes

**Cuándo usar.** El Panel muestra historial organizado por recencia.

**Antes de interactuar.** Nombrar Recientes, aportar History Items reales y conservar títulos completos, fecha y conversación seleccionada desde el host.

**Interacción.** La sección presenta orden; cada fila abre su conversación con su callback, sin que el encabezado la seleccione.

**Resultado.** El grupo sigue legible y la selección se mantiene en el History Item correcto.

**Error y recuperación.** Si no hay conversaciones, mostrar ausencia útil del producto en vez de una fila de demostración.

**Teclado y foco.** La sección es h3; filas y acciones mantienen recorrido de teclado sin otro foco en el título.

**Evita.** Convertir Recientes en un Tab, fijar dos filas por la maqueta o mover el plan dentro de Items.

<a id="chat-sidebar-section-001-pattern-02"></a>

#### CHAT-SIDEBAR-SECTION-001-PATTERN-02 · Agregar dentro de Carpetas

**Cuándo usar.** La sección permite iniciar la creación de una carpeta o agrupación real.

**Antes de interactuar.** Aportar onAdd y definir el flujo, nombre, validación y resultado; Plus no implementa almacenamiento.

**Interacción.** La acción abre o ejecuta la operación externa pertinente.

**Resultado.** Tras confirmación, el host actualiza children con la carpeta real y el orden correcto.

**Error y recuperación.** Un fallo conserva el conjunto anterior y explica qué puede repetirse; no crea un nombre fantasma.

**Teclado y foco.** El host orienta foco al formulario/nuevo elemento o de vuelta a Plus según el resultado.

**Evita.** Agregar un botón sin callback, confundir Plus con expandir todo o asumir creación remota instantánea.

### Composición, densidad y adaptación

| Regla | Contexto | Criterio | Evita |
|---|---|---|---|
| CHAT-SIDEBAR-SECTION-001-USE-LAYOUT-01 | Panel | La sección vive dentro de Content y mantiene su ámbito local. | No reemplazar el Shell o el Rail con encabezados repetidos. |
| CHAT-SIDEBAR-SECTION-001-USE-LAYOUT-02 | Texto y filas | Permitir crecimiento y scroll del Panel para alcanzar todos los elementos. | No fijar el alto a la cantidad de la muestra. |
| CHAT-SIDEBAR-SECTION-001-USE-LAYOUT-03 | Acción contextual | Plus conserva escala Ghost Small de receta y nombre asociado al título. | No elevarlo a Primary para competir con Enviar. |
| CHAT-SIDEBAR-SECTION-001-USE-LAYOUT-04 | Foco | Título informativo, filas y acciones activables como controles hermanos. | No anidar botones dentro del título ni de otros botones. |

#### Slots y responsabilidad del anfitrión

**Slots: REQUIRED.** Conservar regiones abiertas, contenido compatible y controles hermanos; cantidades de muestra no fijan cardinalidad.

**El anfitrión resuelve:** Categorías, orden, contenido, creación, vacíos, permisos y actualización de datos.

### Variables y correspondencia semántica

Cada propiedad se vincula a una decisión y conserva su tipo/default real en el apéndice. Las tablas anteriores gobiernan la elección; esta referencia no sustituye contexto, resultado ni recuperación.

| Propiedad | Tipo / obligación | Uso |
|---|---|---|
| `title` | Requerida en su caso: `string` | Título que identifica el contenido por su propósito; evitar duplicarlo con la descripción. |
| `children` | Opcional: `ReactNode` | Slot Items con filas ordenadas del grupo; no incluye el plan global del Panel. |
| `onAdd` | Opcional: `() => void` | Acción contextual opcional; su presencia dibuja Plus con nombre accesible. |

### Geometría, temas y tokens

Las medidas y roles citados proceden de las fuentes vigentes. Tema sigue al producto; superficie se decide por el fondo inmediato cuando la familia la expone. Color no añade selección, permisos, severidad o resultados. Conservar nombres, bindings y aliases; no reconstruir variantes mediante overrides.

No se infiere un inventario propio de tokens desde los nombres de clases o de props. La geometría y los roles se resuelven desde el contrato y los datos/familias delegados; Logos conserva cero bindings de arte.

### Registro para Autocontenida y Portable

Resolver familia **CHAT-SIDEBAR-SECTION-001** y sus fuentes vigentes. Por instancia registrar intención, alternativa descartada, configuración elegida, fondo/tema, texto, iconos, datos, estado, Slots, anfitrión y resultado. Por patrón conservar su ID, condición, interacción, error, recuperación y destino de foco.

Familias relacionadas: chat-sidebar, chat-history-item, chat-tool-item.

## API tipada de referencia

```tsx
export interface ChatSidebarSectionProps {
  title: string;
  children?: ReactNode;
  onAdd?: () => void;
}
```

### Defaults observados en React

```tsx
ChatToolItem({ label, icon: Glyph = NotePencilIcon, leading, expanded, disabled, onActivate, extraActions })
```

```tsx
ChatHistoryItem({ title, updated, selected = false, showNotification = false, onSelect, actions })
```

```tsx
ChatSidebarSection({ title, children, onAdd })
```

```tsx
ChatPlanUsage({ plan, used, limit, mode = 'expanded' })
```

## Fuentes y procedencia

Corte local verificado el 16 de diciembre de 2026. Rutas canónicas de procedencia; las reglas de uso y la API de referencia se conservan en esta guía. El manifiesto de la entrega conserva los hashes completos.

- `specs/components/chat-sidebar-section.contract.v1.0.0.md` · SHA-256 `43a939b8afab53df9c28d2f1270fee54e148669c370df5eac0e5ebb0c28dde34`.
- `implementations/web/src/components/chat-sidebar.tsx` · SHA-256 `fc561cd83b89ca46aa881a2010a6ff782f1d7b6abc1d1df92cb4a24cc3e35eb7`.

[Aprobación y huellas de las láminas y el PDF](../../sources/inventories/contextual-guides.approval.2026-12-17.json).
