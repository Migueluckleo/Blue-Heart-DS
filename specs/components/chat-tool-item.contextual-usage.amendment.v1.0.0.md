---
contract_schema: "sdd-project/0.2"
contract_id: "CHAT-TOOL-ITEM-001"
amendment_id: "CHAT-TOOL-ITEM-CONTEXTUAL-USAGE-001"
name: "Chat Tool Item · Guía contextual de uso"
type: "amendment"
version: "1.0.0"
status: "APPROVED"
last_updated: "2026-12-17"
base_contract: "specs/components/chat-tool-item.contract.v1.0.0.md"
base_contract_id: "CHAT-TOOL-ITEM-001"
applies_to: ["CHAT-TOOL-ITEM-001"]
related_components: ["CHAT-SIDEBAR-SECTION-001", "CHAT-HISTORY-ITEM-001", "CHAT-RAIL-ITEM-001"]
pattern_ids: ["CHAT-TOOL-ITEM-001-PATTERN-01", "CHAT-TOOL-ITEM-001-PATTERN-02"]
slot_applicability: "REQUIRED"
approval_ref: "sources/inventories/contextual-guides.approval.2026-12-17.json"
supersedes_scope: "Adopta criterios contextuales de la revisión aprobada dentro de las recetas y el alcance de plataforma vigentes."
user_audit: "NOT_REQUIRED"
human_review_policy: "OPTIONAL_NON_BLOCKING"
---

# Chat Tool Item · Guía contextual de uso

Alcance Figma y web según sus fuentes. Uso contextual aprobado el 17 de diciembre de 2026. Aplicar la base y sus enmiendas vigentes para resolver anatomía, API, datos, tokens y diferencias de plataforma. [Contrato base](chat-tool-item.contract.v1.0.0.md) · [Patrones compartidos](../patterns/contextual-use.conversation-and-documents.amendment.v1.0.0.md).

## Guía semántica normativa

Iniciar una herramienta o expandir una agrupación controlada por el producto.

Usar para Nuevo chat, carpetas o herramientas contextuales. Chat History Item representa una conversación existente; Chat Rail Item cambia una vista persistente del Rail.

### Elegir por intención

| Regla | Necesidad | Componente / decisión | Motivo y límite |
|---|---|---|---|
| CHAT-TOOL-ITEM-001-USE-INTENT-01 | Iniciar una herramienta o nuevo chat | Chat Tool Item | La fila solicita una operación contextual, sin selected de historial. |
| CHAT-TOOL-ITEM-001-USE-INTENT-02 | Expandir una carpeta o agrupación | Chat Tool Item con expanded definido | El host aporta hijos y controla su visibilidad. |
| CHAT-TOOL-ITEM-001-USE-INTENT-03 | Abrir una conversación existente | Chat History Item | Tiene título, actualización, selección y novedades propias. |
| CHAT-TOOL-ITEM-001-USE-INTENT-04 | Abrir una vista del lateral | Chat Rail Item | La selección persistente corresponde a un módulo, no a una herramienta. |

### Anatomía y significado

| Regla | Parte | Qué comunica | Uso a evitar |
|---|---|---|---|
| CHAT-TOOL-ITEM-001-USE-PART-01 | Icono / leading | Pista de la operación; leading reemplaza el icono predeterminado. | No mostrar ambos como acciones distintas por accidente. |
| CHAT-TOOL-ITEM-001-USE-PART-02 | Label | Nombre comprensible de la herramienta o agrupación. | No usar un icono como única explicación de una tarea ambigua. |
| CHAT-TOOL-ITEM-001-USE-PART-03 | Caret | Aparece cuando expanded está definido y representa apertura real. | No usarlo para decorar Nuevo chat. |
| CHAT-TOOL-ITEM-001-USE-PART-04 | Principal | Botón que activa la operación del host. | No afirmar que crea un chat remoto por renderizar la fila. |
| CHAT-TOOL-ITEM-001-USE-PART-05 | Extra actions | Slot abierto fuera del botón principal. | No anidar botones ni propagar acciones locales al principal. |
| CHAT-TOOL-ITEM-001-USE-PART-06 | Ancho Fill | La fila usa el ancho del Panel según receta. | No escalar su contenido para llenar un espacio artificial. |

### Variantes, tamaños, superficie e iconos

Estados fuente default/hover/disabled. Icono intercambiable, etiqueta, caret opcional y Extra actions abierto. La fila hace Fill horizontal. expanded definido muestra el caret; no usarlo para decorar una acción sin expansión.

### Criterio por configuración

| Regla | Opción existente | Cuándo y por qué | Evita |
|---|---|---|---|
| CHAT-TOOL-ITEM-001-USE-CONFIG-01 | expanded omitido | Acción simple, sin caret de expansión. | No pasar false solo para dibujar una flecha decorativa. |
| CHAT-TOOL-ITEM-001-USE-CONFIG-02 | expanded=false | Agrupación cerrada; el host mantiene sus hijos fuera de vista según patrón. | No asumir que el componente genera una lista de hijos. |
| CHAT-TOOL-ITEM-001-USE-CONFIG-03 | expanded=true | Agrupación abierta de forma real. | No llamarlo selected ni conversación actual. |
| CHAT-TOOL-ITEM-001-USE-CONFIG-04 | disabled=true | No permite activar la herramienta en esta condición. | Explicar requisito fuera del foco inaccesible del control. |
| CHAT-TOOL-ITEM-001-USE-CONFIG-05 | Sin onActivate | El principal queda disabled por implementación. | No simular operatividad con un handler exterior. |
| CHAT-TOOL-ITEM-001-USE-CONFIG-06 | leading propio | Reemplazo compatible del glyph con nombre y sentido conservados. | No introducir otro control dentro del botón. |
| CHAT-TOOL-ITEM-001-USE-CONFIG-07 | extraActions | Operaciones locales sobre esa herramienta/carpeta. | No copiar una cantidad fija ni inventar menú por mostrar puntos. |
| CHAT-TOOL-ITEM-001-USE-CONFIG-08 | icon oficial | Reconoce la acción dentro de la receta. | No intercambiar por un logo de producto para decorar. |

### Contenido que se entiende

| Regla | Texto confuso o incompleto | Propuesta contextual | Motivo |
|---|---|---|---|
| CHAT-TOOL-ITEM-001-USE-COPY-01 | Nuevo | Nuevo chat | La operación queda identificada. |
| CHAT-TOOL-ITEM-001-USE-COPY-02 | Carpeta con caret sin hijos | Nombre de carpeta con expansión real | El affordance exige contenido. |
| CHAT-TOOL-ITEM-001-USE-COPY-03 | No disponible | Explicación concreta de disponibilidad en el contexto | Un control gris no explica el requisito. |

### Estados y transiciones

| Regla | Estado / condición | Significado o disparador | Respuesta y límite |
|---|---|---|---|
| CHAT-TOOL-ITEM-001-USE-STATE-01 | Default | Herramienta disponible si existe callback y no está disabled. | El texto anticipa la operación. |
| CHAT-TOOL-ITEM-001-USE-STATE-02 | Hover | Respuesta temporal de exploración. | No crear ni expandir por pasar el puntero. |
| CHAT-TOOL-ITEM-001-USE-STATE-03 | Focus | Navegación del botón real y acciones hermanas. | No inventar selected persistente para la fila. |
| CHAT-TOOL-ITEM-001-USE-STATE-04 | Disabled | Bloquea el principal por prop o callback ausente. | La explicación permanece accesible en el contexto. |
| CHAT-TOOL-ITEM-001-USE-STATE-05 | Expandir / contraer | El host modifica expanded y el contenido externo. | No equivale a abrir conversación ni a cargar resultados automáticamente. |
| CHAT-TOOL-ITEM-001-USE-STATE-06 | Acción extra | Se ejecuta aparte del principal. | Conservar contexto y foco si el elemento cambia o desaparece. |

#### Comportamiento que ya ofrece la implementación

El botón principal está disabled si disabled=true o no existe onActivate. leading puede reemplazar el icono; extraActions queda fuera del botón principal. Expanded comunica estado del host; no dibuja ni controla hijos de la carpeta automáticamente.

#### Teclado, foco y acceso

Nombre visible, estado expandido cuando aplica y acciones extra con nombres propios. No anidar botones o enlaces dentro del botón principal; mantener recorrido de teclado comprensible.

### Patrones de producto

<a id="chat-tool-item-001-pattern-01"></a>

#### CHAT-TOOL-ITEM-001-PATTERN-01 · Iniciar un nuevo chat

**Cuándo usar.** El lateral ofrece una acción para comenzar otra consulta.

**Antes de interactuar.** Usar label Nuevo chat, icono pertinente, expanded omitido y un callback real que maneje la conversación actual.

**Interacción.** Activar solicita el flujo; el host decide conservar borrador, confirmar salida o crear el nuevo contexto.

**Resultado.** La nueva conversación muestra su Standby/Composer real y el historial previo sigue accesible según producto.

**Error y recuperación.** Si se cancela o falla la operación, mantener la conversación y el borrador anteriores.

**Teclado y foco.** El host orienta foco al contexto nuevo o devuelve al disparador; la fila no crea una selección de Rail.

**Evita.** Añadir caret sin expansión, borrar el borrador por hover o afirmar creación remota por un callback vacío.

<a id="chat-tool-item-001-pattern-02"></a>

#### CHAT-TOOL-ITEM-001-PATTERN-02 · Carpeta con acciones locales

**Cuándo usar.** Una agrupación puede expandirse y renombrarse.

**Antes de interactuar.** Aportar expanded real y el contenido de hijos desde el host; Extra actions contiene controles separados para gestionar la carpeta.

**Interacción.** El principal alterna apertura; Renombrar inicia su propio flujo sin activar también el principal.

**Resultado.** Conservar nombre y orden de hijos; expanded solo refleja lo que está abierto.

**Error y recuperación.** Si renombrar falla, mantener el nombre válido previo y ofrecer corrección sin perder la lista.

**Teclado y foco.** No anidar botones; tras retirar la carpeta, llevar foco a un elemento vecino o al encabezado de sección apropiado.

**Evita.** Esperar hijos automáticos por expanded=true o usar selected para representar carpeta abierta.

### Composición, densidad y adaptación

| Regla | Contexto | Criterio | Evita |
|---|---|---|---|
| CHAT-TOOL-ITEM-001-USE-LAYOUT-01 | Ancho del Panel | Fill conserva una fila legible con Label y acciones. | No comprimir texto para hacer caber un número de iconos arbitrario. |
| CHAT-TOOL-ITEM-001-USE-LAYOUT-02 | Agrupación | Los hijos y su jerarquía viven en el host, con relación semántica real. | No tratar caret como implementación completa de árbol. |
| CHAT-TOOL-ITEM-001-USE-LAYOUT-03 | Controles hermanos | Principal y Extra actions tienen áreas y efectos separados. | No hacer que toda la fila exterior capture todos los clics. |
| CHAT-TOOL-ITEM-001-USE-LAYOUT-04 | Tema y disponibilidad | La receta conserva roles y disabled no expresa severidad. | No usar otro tema para resaltar la herramienta. |

#### Slots y responsabilidad del anfitrión

**Slots: REQUIRED.** Conservar regiones abiertas, contenido compatible y controles hermanos; cantidades de muestra no fijan cardinalidad.

**El anfitrión resuelve:** Operación, contenido de agrupación, permisos, disponibilidad y efectos de las acciones extra.

### Variables y correspondencia semántica

Cada propiedad se vincula a una decisión y conserva su tipo/default real en el apéndice. Las tablas anteriores gobiernan la elección; esta referencia no sustituye contexto, resultado ni recuperación.

| Propiedad | Tipo / obligación | Uso |
|---|---|---|
| `label` | Requerida en su caso: `string` | Nombre comprensible del control, región o proceso; conservarlo accesible aunque no sea texto visible. |
| `icon` | Opcional: `Icon` | Swap de icono oficial con la identidad, peso y caja de la receta; no añade una acción nueva. |
| `leading` | Opcional: `ReactNode` | Contenido inicial que sustituye el glyph predeterminado; conservar nombre del botón. |
| `expanded` | Opcional: `boolean` | Definido muestra caret y aria-expanded; undefined representa una acción sin expansión. |
| `disabled` | Opcional: `boolean` | Bloquea la activación o entrada nativa donde lo define la API; explicar restricciones necesarias en contexto. |
| `onActivate` | Opcional: `() => void` | Activa el efecto del host; sin callback el botón principal se deshabilita. |
| `extraActions` | Opcional: `ReactNode` | Slot de acciones adicionales fuera del botón principal, con sus propios handlers. |

### Geometría, temas y tokens

Las medidas y roles citados proceden de las fuentes vigentes. Tema sigue al producto; superficie se decide por el fondo inmediato cuando la familia la expone. Color no añade selección, permisos, severidad o resultados. Conservar nombres, bindings y aliases; no reconstruir variantes mediante overrides.

No se infiere un inventario propio de tokens desde los nombres de clases o de props. La geometría y los roles se resuelven desde el contrato y los datos/familias delegados; Logos conserva cero bindings de arte.

### Registro para Autocontenida y Portable

Resolver familia **CHAT-TOOL-ITEM-001** y sus fuentes vigentes. Por instancia registrar intención, alternativa descartada, configuración elegida, fondo/tema, texto, iconos, datos, estado, Slots, anfitrión y resultado. Por patrón conservar su ID, condición, interacción, error, recuperación y destino de foco.

Familias relacionadas: chat-sidebar-section, chat-history-item, chat-rail-item.

## API tipada de referencia

```tsx
export interface ChatToolItemProps {
  label: string;
  icon?: Icon;
  leading?: ReactNode;
  expanded?: boolean;
  disabled?: boolean;
  onActivate?: () => void;
  extraActions?: ReactNode;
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

- `specs/components/chat-tool-item.contract.v1.0.0.md` · SHA-256 `369f4c685c50ed56d80c622700cb45861048ca4eea76e1c1fa9fee561ac04163`.
- `implementations/web/src/components/chat-sidebar.tsx` · SHA-256 `fc561cd83b89ca46aa881a2010a6ff782f1d7b6abc1d1df92cb4a24cc3e35eb7`.

[Aprobación y huellas de las láminas y el PDF](../../sources/inventories/contextual-guides.approval.2026-12-17.json).
