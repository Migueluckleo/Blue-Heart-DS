---
contract_schema: "sdd-project/0.2"
contract_id: "USER-MESSAGE-001"
amendment_id: "USER-MESSAGE-CONTEXTUAL-USAGE-001"
name: "User message · Guía contextual de uso"
type: "amendment"
version: "1.0.0"
status: "APPROVED"
last_updated: "2026-12-17"
base_contract: "specs/components/user-message.contract.v1.0.2.md"
base_contract_id: "USER-MESSAGE-001"
applies_to: ["USER-MESSAGE-001"]
related_components: ["CHAT-001", "CONVERSATION-001", "CONVERSATION-RESPONSE-001"]
pattern_ids: ["USER-MESSAGE-001-PATTERN-01", "USER-MESSAGE-001-PATTERN-02"]
slot_applicability: "NOT_APPLICABLE"
approval_ref: "sources/inventories/contextual-guides.approval.2026-12-17.json"
supersedes_scope: "Adopta criterios contextuales de la revisión aprobada dentro de las recetas y el alcance de plataforma vigentes."
user_audit: "NOT_REQUIRED"
human_review_policy: "OPTIONAL_NON_BLOCKING"
---

# User message · Guía contextual de uso

Alcance Figma y web según sus fuentes. Uso contextual aprobado el 17 de diciembre de 2026. Aplicar la base y sus enmiendas vigentes para resolver anatomía, API, datos, tokens y diferencias de plataforma. [Contrato base](user-message.contract.v1.0.2.md) · [Patrones compartidos](../patterns/contextual-use.conversation-and-documents.amendment.v1.0.0.md).

## Guía semántica normativa

Mostrar el texto que la persona ya envió dentro del historial.

Usar para mensajes del usuario, no para borradores ni respuestas del asistente. Composer cubre edición; Conversation Response cubre el agente.

### Elegir por intención

| Regla | Necesidad | Componente / decisión | Motivo y límite |
|---|---|---|---|
| USER-MESSAGE-001-USE-INTENT-01 | Presentar lo que la persona ya envió | User Message | Es contenido de historial con autoría del usuario. |
| USER-MESSAGE-001-USE-INTENT-02 | Mantener texto aún editable | Conversation Composer | El borrador puede cambiar antes de enviarse. |
| USER-MESSAGE-001-USE-INTENT-03 | Presentar respuesta del asistente | Conversation Response | La autoría y sus regiones son diferentes. |
| USER-MESSAGE-001-USE-INTENT-04 | Avisar de entrega fallida o pendiente | Estado del host junto al historial | La burbuja no incorpora esos estados propios. |

### Anatomía y significado

| Regla | Parte | Qué comunica | Uso a evitar |
|---|---|---|---|
| USER-MESSAGE-001-USE-PART-01 | Message | Texto enviado real, con saltos de línea conservados. | No interpretarlo como Markdown/HTML ni como borrador. |
| USER-MESSAGE-001-USE-PART-02 | Burbuja | Ancho máximo de referencia 494 px, padding 16 y radio 8. | No forzarla a ocupar todo el ancho si el texto es breve. |
| USER-MESSAGE-001-USE-PART-03 | Región exterior | Referencia 616 px y ubicación visual a la derecha. | No invertir el orden de lectura del historial. |
| USER-MESSAGE-001-USE-PART-04 | Texto | 14/20 y alineado a la izquierda dentro de la burbuja. | No alinear cada línea a la derecha por la ubicación de la burbuja. |
| USER-MESSAGE-001-USE-PART-05 | Fondo | Subtle de marca en los cuatro temas de la revisión vigente. | No fijar siempre Contable. |
| USER-MESSAGE-001-USE-PART-06 | Contexto de autoría | El host identifica quién envió y cuándo corresponde anunciar llegada. | No depender solo del color o posición. |

### Variantes, tamaños, superficie e iconos

Una configuración visual y propiedad Message. Referencia exterior 616 px, burbuja hasta 494 px, padding 16 y radio 8. Texto 14/20, alineado a la izquierda; el contenedor al extremo derecho no cambia el orden de lectura.

### Criterio por configuración

| Regla | Opción existente | Cuándo y por qué | Evita |
|---|---|---|---|
| USER-MESSAGE-001-USE-CONFIG-01 | Texto breve | La burbuja envuelve el mensaje sin relleno de contenido ficticio. | No copiar el ancho máximo como ancho obligatorio. |
| USER-MESSAGE-001-USE-CONFIG-02 | Texto extenso | Crece en altura y permite cadenas largas según implementación. | No truncar el contenido enviado. |
| USER-MESSAGE-001-USE-CONFIG-03 | Saltos de línea | Conservarlos como parte del mensaje. | No eliminarlos para comprimir el historial. |
| USER-MESSAGE-001-USE-CONFIG-04 | Contable / Administrativo / Servicios / Personas | Usar fondo subtle del modo actual y texto neutral según receta. | No cambiar de tema para diferenciar usuarios. |
| USER-MESSAGE-001-USE-CONFIG-05 | className | Composición exterior compatible. | No añadir acciones, estados o variantes mediante overrides internos. |
| USER-MESSAGE-001-USE-CONFIG-06 | Sin acción propia | La burbuja es informativa. | No aplicar onClick para convertirla en botón sin otro patrón. |
| USER-MESSAGE-001-USE-CONFIG-07 | Sin parser | El contenido se renderiza como texto, no como documento enriquecido. | No prometer listas o enlaces interactivos por escribir sintaxis Markdown. |

### Contenido que se entiende

| Regla | Texto confuso o incompleto | Propuesta contextual | Motivo |
|---|---|---|---|
| USER-MESSAGE-001-USE-COPY-01 | Aquí tu pregunta | Texto real que la persona envió | El historial no presenta placeholders como mensajes. |
| USER-MESSAGE-001-USE-COPY-02 | Mensaje cortado | Mensaje completo con sus líneas | Conserva el contexto que explica la respuesta. |
| USER-MESSAGE-001-USE-COPY-03 | Color como autor | Autoría expresada por el historial | La alineación y el fondo apoyan, pero no sustituyen identidad semántica. |

### Estados y transiciones

| Regla | Estado / condición | Significado o disparador | Respuesta y límite |
|---|---|---|---|
| USER-MESSAGE-001-USE-STATE-01 | Mensaje incorporado | El host añade contenido que el flujo reconoce como enviado. | Conservar autoría y orden cronológico. |
| USER-MESSAGE-001-USE-STATE-02 | Texto largo | La burbuja crece sin perder final del mensaje. | Mantener la misma identidad y lectura. |
| USER-MESSAGE-001-USE-STATE-03 | Actualización del tema | Cambia fondo según el modo de producto. | No modificar texto ni estado de entrega. |
| USER-MESSAGE-001-USE-STATE-04 | Foco | User Message queda fuera del recorrido de Tab. | No hacer de cada mensaje informativo otro control. |
| USER-MESSAGE-001-USE-STATE-05 | Pendiente / fallo de entrega | No son props ni variantes de User Message. | El host comunica ese resultado y conserva el borrador/intentó según política. |
| USER-MESSAGE-001-USE-STATE-06 | Edición solicitada | Requiere un flujo externo que conserve historial y autoría. | No convertir la burbuja en textarea implícito. |

#### Comportamiento que ya ofrece la implementación

Renderiza texto, conserva saltos y parte cadenas largas; crece en altura. No tiene acciones, edición, navegación, envío o estados de entrega propios. El host mantiene la autoría y el orden.

#### Teclado, foco y acceso

Fuera de tabulación. El historial aporta el contexto de autoría y el anuncio de llegada cuando corresponde. La revisión vigente usa fondo sutil de la marca en cuatro temas; no comunicar autoría solo por el color o la posición.

### Patrones de producto

<a id="user-message-001-pattern-01"></a>

#### USER-MESSAGE-001-PATTERN-01 · Incorporar una consulta al historial

**Cuándo usar.** La persona envía un borrador desde Composer.

**Antes de interactuar.** El host decide qué evento confirma la incorporación y conserva texto real y relación con la conversación.

**Interacción.** Añadir User Message en orden y mantener sus saltos, sin ejecutar de nuevo la consulta al renderizarlo.

**Resultado.** Conversation Response puede aparecer después con su autoría diferenciada.

**Error y recuperación.** Si la operación falla, el host comunica el alcance del fallo y la recuperación; la burbuja no incorpora una variante error inventada.

**Teclado y foco.** No mover foco a cada mensaje nuevo ni agregar un Tab a contenido informativo.

**Evita.** Usar un User Message como placeholder editable o presentar la consulta antes de que el flujo real la incorpore.

<a id="user-message-001-pattern-02"></a>

#### USER-MESSAGE-001-PATTERN-02 · Leer una consulta larga

**Cuándo usar.** Una pregunta incluye varias líneas e identificadores extensos.

**Antes de interactuar.** Conservar el texto completo y una región de historial donde se pueda alcanzar el final.

**Interacción.** La burbuja crece y parte cadenas largas; el texto interno sigue alineado a la izquierda.

**Resultado.** La persona puede releer la consulta junto a su respuesta sin que se haya cambiado el orden cronológico.

**Error y recuperación.** La ausencia de parser significa que la sintaxis especial sigue siendo texto; si se necesita contenido enriquecido, resolver otro patrón explícito.

**Teclado y foco.** El historial administra scroll y anuncios sin leer repetidamente todo el contenido.

**Evita.** Truncar datos clave, asumir que Markdown crea links o invertir el DOM para colocar la burbuja a la derecha.

### Composición, densidad y adaptación

| Regla | Contexto | Criterio | Evita |
|---|---|---|---|
| USER-MESSAGE-001-USE-LAYOUT-01 | Ancho máximo | 494 px de burbuja es referencia de receta dentro de una región de 616 px. | No imponer un mínimo que desborde un panel estrecho. |
| USER-MESSAGE-001-USE-LAYOUT-02 | Texto corto | Conservar proporción y contenido sin espacios artificiales. | No llenar el ancho con una burbuja vacía. |
| USER-MESSAGE-001-USE-LAYOUT-03 | Historial | Orden de lectura cronológico aunque la burbuja esté a la derecha. | No usar posicionamiento visual para cambiar autoría. |
| USER-MESSAGE-001-USE-LAYOUT-04 | Cuatro temas | Respetar la revisión subtle vigente y texto neutral. | No copiar la apariencia anterior fija si contradice la fuente actual. |

#### Slots y responsabilidad del anfitrión

**Slots: NOT_APPLICABLE.** Anatomía fija y ediciones acotadas; no crear Slots arbitrarios.

**El anfitrión resuelve:** Mensaje real, identidad, envío confirmado o estado de entrega externo, historial y anuncios.

### Variables y correspondencia semántica

Cada propiedad se vincula a una decisión y conserva su tipo/default real en el apéndice. Las tablas anteriores gobiernan la elección; esta referencia no sustituye contexto, resultado ni recuperación.

| Propiedad | Tipo / obligación | Uso |
|---|---|---|
| `message` | Requerida en su caso: `string` | Texto enviado por la persona; no lo interpreta como Markdown/HTML ni lo envía. |
| `className` | Opcional: `string` | Composición exterior; preservar la burbuja, su máximo y tokens propios. |

### Geometría, temas y tokens

Las medidas y roles citados proceden de las fuentes vigentes. Tema sigue al producto; superficie se decide por el fondo inmediato cuando la familia la expone. Color no añade selección, permisos, severidad o resultados. Conservar nombres, bindings y aliases; no reconstruir variantes mediante overrides.

En los datos delegados consultados se identifican **12 nombres únicos de tokens** del maestro y sus dependencias. Este inventario de procedencia no se presenta como cantidad de tokens públicos editables de la familia.

| Identidad exacta | Responsabilidad |
|---|---|
| `user-message/color/bg/bubble` | Roles de contenido/estado/superficie. |
| `user-message/color/text/body` | Roles de contenido/estado/superficie. |
| `user-message/font/family` | Escala y tipografía de receta. |
| `user-message/font/line-height` | Escala y tipografía de receta. |
| `user-message/font/regular` | Escala y tipografía de receta. |
| `user-message/font/size` | Escala y tipografía de receta. |
| `user-message/font/tracking` | Escala y tipografía de receta. |
| `user-message/radius/bubble` | Geometría y separación de receta. |
| `user-message/size/bubble-max` | Geometría y separación de receta. |
| `user-message/spacing/gap` | Geometría y separación de receta. |
| `user-message/spacing/inset` | Geometría y separación de receta. |
| `user-message/spacing/none` | Geometría y separación de receta. |

### Registro para Autocontenida y Portable

Resolver familia **USER-MESSAGE-001** y sus fuentes vigentes. Por instancia registrar intención, alternativa descartada, configuración elegida, fondo/tema, texto, iconos, datos, estado, Slots, anfitrión y resultado. Por patrón conservar su ID, condición, interacción, error, recuperación y destino de foco.

Familias relacionadas: chat, conversation-composer, conversation-response.

## API tipada de referencia

```tsx
export interface UserMessageProps {
  message: string;
  className?: string;
}
```

### Defaults observados en React

```tsx
UserMessage({ message, className })
```

## Fuentes y procedencia

Corte local verificado el 16 de diciembre de 2026. Rutas canónicas de procedencia; las reglas de uso y la API de referencia se conservan en esta guía. El manifiesto de la entrega conserva los hashes completos.

- `specs/components/user-message.contract.v1.0.2.md` · SHA-256 `115be41f89513509bbd76e96f8c4237a9512ed0d855b0cf18e59d2eb681f5263`.
- `implementations/web/src/components/user-message.tsx` · SHA-256 `137ad89344ede9ec8998da2db26cdaf2fbf5b05b695839d4c00723a748c2cd99`.

[Aprobación y huellas de las láminas y el PDF](../../sources/inventories/contextual-guides.approval.2026-12-17.json).
