---
contract_schema: "sdd-project/0.2"
contract_id: "CHAT-001"
amendment_id: "CHAT-CONTEXTUAL-USAGE-001"
name: "Chat · Guía contextual de uso"
type: "amendment"
version: "1.0.0"
status: "APPROVED"
last_updated: "2026-12-17"
base_contract: "specs/components/chat.contract.v1.0.0.md"
base_contract_id: "CHAT-001"
applies_to: ["CHAT-001"]
related_components: ["CONVERSATION-001", "USER-MESSAGE-001", "CONVERSATION-RESPONSE-001", "APP-SHELL-001"]
pattern_ids: ["CHAT-001-PATTERN-01", "CHAT-001-PATTERN-02"]
slot_applicability: "REQUIRED"
approval_ref: "sources/inventories/contextual-guides.approval.2026-12-17.json"
supersedes_scope: "Adopta criterios contextuales de la revisión aprobada dentro de las recetas y el alcance de plataforma vigentes."
user_audit: "NOT_REQUIRED"
human_review_policy: "OPTIONAL_NON_BLOCKING"
---

# Chat · Guía contextual de uso

Alcance Figma y web según sus fuentes. Uso contextual aprobado el 17 de diciembre de 2026. Aplicar la base y sus enmiendas vigentes para resolver anatomía, API, datos, tokens y diferencias de plataforma. [Contrato base](chat.contract.v1.0.0.md) · [Patrones compartidos](../patterns/contextual-use.conversation-and-documents.amendment.v1.0.0.md).

## Guía semántica normativa

Organizar bienvenida, borrador e historial de una conversación dentro de su contexto de producto.

Standby ofrece un comienzo; Started muestra mensajes enviados y respuestas. El Composer redacta; User Message y Conversation Response presentan autores distintos.

### Elegir por intención

| Regla | Necesidad | Componente / decisión | Motivo y límite |
|---|---|---|---|
| CHAT-001-USE-INTENT-01 | Iniciar o continuar una conversación | Chat | Organiza bienvenida, borrador e historial dentro del contexto de producto. |
| CHAT-001-USE-INTENT-02 | Redactar únicamente un mensaje | Conversation Composer | Es la región de entrada con herramientas, no todo el historial. |
| CHAT-001-USE-INTENT-03 | Presentar la contestación del asistente | Conversation Response | Autoría y resultados forman una unidad dentro de Messages. |
| CHAT-001-USE-INTENT-04 | Consultar un documento entregado | Chat Document Viewer | El resultado puede ampliarse sin sustituir el historial. |

### Anatomía y significado

| Regla | Parte | Qué comunica | Uso a evitar |
|---|---|---|---|
| CHAT-001-USE-PART-01 | Standby | BENI, saludo y sugerencias orientan el inicio. | No presentar la bienvenida como una respuesta ya generada. |
| CHAT-001-USE-PART-02 | Started / Messages | Slot abierto para mensajes enviados y respuestas ordenados. | No fijar una cantidad de mensajes por la muestra. |
| CHAT-001-USE-PART-03 | Composer | Mantiene borrador y controles mediante sus propias props. | No duplicar Enviar fuera de su región. |
| CHAT-001-USE-PART-04 | Suggestions | Propuestas que ayudan a redactar una consulta. | No tratarlas como Tabs, filtros o mensajes enviados. |
| CHAT-001-USE-PART-05 | Status | Texto opcional del proceso en Started con role=status. | No convertirlo en otra burbuja de usuario. |
| CHAT-001-USE-PART-06 | Contexto externo | El host conserva identidad de conversación, historial y resultados. | No atribuir a Chat almacenamiento o llamadas al asistente. |

### Variantes, tamaños, superficie e iconos

Dos estados: standby/started. Referencia 750 px, máximo 816 px; no fondo propio. Standby usa BENI, saludo y sugerencias; Started tiene Slot Messages abierto y estado opcional. Tres sugerencias es muestra Figma; la lista web es del host.

### Criterio por configuración

| Regla | Opción existente | Cuándo y por qué | Evita |
|---|---|---|---|
| CHAT-001-USE-CONFIG-01 | state=standby | Todavía no se presenta un historial iniciado en ese contexto. | No usarlo para borrar mensajes de una conversación existente. |
| CHAT-001-USE-CONFIG-02 | state=started | Hay un flujo iniciado con Messages y estado opcional. | No confundirlo con generación automática por montar el componente. |
| CHAT-001-USE-CONFIG-03 | userName | Saludo de Standby cuando el dato es real. | No copiar Bruce Wayne como identidad de cuenta. |
| CHAT-001-USE-CONFIG-04 | suggestions | Lista real de propuestas para el contexto; tres es una muestra. | No imponer tres opciones ni presentar funciones que no existen. |
| CHAT-001-USE-CONFIG-05 | onSuggestion | El host rellena o limpia el borrador según el texto de la propuesta. | No enviar ni confirmar por el mero clic. |
| CHAT-001-USE-CONFIG-06 | messages | Contenido cronológico compatible en Started. | No crear tarjetas de chat sin autoría o fuera de orden. |
| CHAT-001-USE-CONFIG-07 | composer | Props reales de Conversation Composer controlado. | No reiniciar value al cambiar una sugerencia si se perdería trabajo sin explicación. |
| CHAT-001-USE-CONFIG-08 | status | Estado textual pertinente, no una respuesta del agente. | No dejar un mensaje de carga tras un fallo. |

### Contenido que se entiende

| Regla | Texto confuso o incompleto | Propuesta contextual | Motivo |
|---|---|---|---|
| CHAT-001-USE-COPY-01 | Hola, Usuario | Hola, nombre real disponible | La bienvenida no inventa una identidad. |
| CHAT-001-USE-COPY-02 | Sugerencia genérica | Muéstrame ingresos del mes, si el producto puede responderlo | Anticipa una consulta concreta que aún puede editarse. |
| CHAT-001-USE-COPY-03 | Procesando sin salida | Preparando respuesta / No pudimos completarla, reintenta | El estado sigue la operación y tiene recuperación. |

### Estados y transiciones

| Regla | Estado / condición | Significado o disparador | Respuesta y límite |
|---|---|---|---|
| CHAT-001-USE-STATE-01 | Bienvenida | Se identifica el asistente y se ofrece una entrada comprensible. | No implica que el backend ya trabaje. |
| CHAT-001-USE-STATE-02 | Sugerencia elegida | Modifica el borrador mediante onSuggestion. | La persona conserva la posibilidad de editar antes de enviar. |
| CHAT-001-USE-STATE-03 | Envío solicitado | Composer llama al host; Chat no valida ni persiste por sí solo. | El host decide cuándo añadir User Message y pasar a Started. |
| CHAT-001-USE-STATE-04 | Respuesta pendiente | Status explica la operación real. | Mantener el historial útil, sin simular porcentaje con BENI. |
| CHAT-001-USE-STATE-05 | Respuesta recibida | Se inserta Conversation Response en el orden correcto. | Conservar autoría, contexto y resultado real. |
| CHAT-001-USE-STATE-06 | Error / cambio de vista | El host gobierna recuperación y conservación de borrador/historial. | No desmontar la conversación solo para abrir herramientas o documento. |

#### Comportamiento que ya ofrece la implementación

El estado y el borrador son controlados. Una sugerencia solo rellena o limpia el borrador mediante onSuggestion; no es un mensaje enviado. El host decide cuándo pasar a started y el orden cronológico. La API separa userName/suggestions de messages/status por estado.

#### Teclado, foco y acceso

Estado informativo con role=status sin anunciar todo el historial cada vez. Conservar orden de autoría y foco del borrador. Chat Standby activa la animación de BENI; la API Chat no expone una prop de pausa directa: revisar ese límite al exigir el control de parada de Characters.

### Patrones de producto

<a id="chat-001-pattern-01"></a>

#### CHAT-001-PATTERN-01 · Primera consulta guiada

**Cuándo usar.** Una persona llega a una conversación nueva.

**Antes de interactuar.** Elegir Standby, saludo real y sugerencias que el servicio puede atender; Composer conserva borrador controlado.

**Interacción.** Seleccionar una sugerencia rellena texto. La persona puede editar y luego activar Enviar; el host valida y ejecuta.

**Resultado.** Pasar a Started al iniciar realmente el flujo y presentar mensaje/estado/respuesta con autoría.

**Error y recuperación.** Si no se envía o falla la operación, conservar el borrador y explicar qué se puede repetir.

**Teclado y foco.** El clic en sugerencia no debe saltar inesperadamente a un documento; el host orienta foco a la edición cuando ese es el siguiente paso.

**Evita.** Tratar la sugerencia como envío confirmado o producir una respuesta ficticia al montar Chat.

<a id="chat-001-pattern-02"></a>

#### CHAT-001-PATTERN-02 · Continuidad con resultados y lateral

**Cuándo usar.** La conversación iniciada entrega un documento y permite abrir historial o herramientas.

**Antes de interactuar.** Conservar ID de conversación, messages, value y selección de documento en el host; usar las regiones de App Shell.

**Interacción.** Abrir un panel o ampliar un documento sin desmontar la captura; mantener el orden de mensajes y foco lógico.

**Resultado.** Volver a la conversación recupera el mismo borrador e historial.

**Error y recuperación.** Un fallo del documento no borra el contexto de consulta; se recupera desde el visor.

**Teclado y foco.** No anunciar todo el historial cada vez que llega un estado; preservar foco de redacción salvo un cambio solicitado.

**Evita.** Usar state=standby como reinicio al cerrar el lateral o perder texto al alternar la vista.

### Composición, densidad y adaptación

| Regla | Contexto | Criterio | Evita |
|---|---|---|---|
| CHAT-001-USE-LAYOUT-01 | Ancho | Referencia 750 px y máximo 816 px; el contexto puede ser más estrecho. | No fijar 816 como mínimo de producto. |
| CHAT-001-USE-LAYOUT-02 | Sin fondo propio | El shell aporta la superficie y la conversación conserva sus regiones. | No inventar una tarjeta exterior como anatomía obligatoria. |
| CHAT-001-USE-LAYOUT-03 | Scroll e historial | El host decide seguimiento de mensajes y acceso al contenido previo. | No saltar al final mientras la persona está leyendo arriba sin una política explícita. |
| CHAT-001-USE-LAYOUT-04 | Movimiento | Standby activa BENI; la API Chat no ofrece pausa directa. | No afirmar que el control de parada de Characters ya está disponible a través de Chat. |
| CHAT-001-USE-LAYOUT-05 | Sugerencias largas | Permitir lectura/reflujo conservando la intención. | No reemplazarlas por Chips de filtro para hacerlas caber. |

#### Slots y responsabilidad del anfitrión

**Slots: REQUIRED.** Conservar regiones abiertas, contenido compatible y controles hermanos; cantidades de muestra no fijan cardinalidad.

**El anfitrión resuelve:** Historial, borrador, envío, errores, estado, sugerencias, persistencia, anuncios de nuevos mensajes y scroll.

### Variables y correspondencia semántica

Cada propiedad se vincula a una decisión y conserva su tipo/default real en el apéndice. Las tablas anteriores gobiernan la elección; esta referencia no sustituye contexto, resultado ni recuperación.

| Propiedad | Tipo / obligación | Uso |
|---|---|---|
| `composer` | Requerida en su caso: `ComponentProps<typeof ConversationComposer>` | Props reales de Conversation Composer: borrador y acciones del host. |
| `className` | Opcional: `string` | Composición exterior; conservar anatomía, tokens, geometría y estados internos oficiales. |
| `state` | Opcional: `'standby'` | standby por defecto o started; no es un estado de generación automática. |
| `userName` | Requerida en su caso: `string` | Saludo de Standby; no sustituye la identidad de cada mensaje. |
| `suggestions` | Opcional: `readonly string[]` | Lista de propuestas de redacción; no son Tabs ni filtros de la conversación. |
| `onSuggestion` | Opcional: `(message: string) => void` | Actualiza el borrador según la sugerencia; no lo envía automáticamente. |
| `messages` | Requerida en su caso: `ReactNode` | Slot de historial en Started, en orden cronológico y con contenido de autores identificables. |
| `status` | Opcional: `string` | Texto de estado de Started con role=status; no respuesta ni mensaje del usuario. |

### Geometría, temas y tokens

Las medidas y roles citados proceden de las fuentes vigentes. Tema sigue al producto; superficie se decide por el fondo inmediato cuando la familia la expone. Color no añade selección, permisos, severidad o resultados. Conservar nombres, bindings y aliases; no reconstruir variantes mediante overrides.

En los datos delegados consultados se identifican **20 nombres únicos de tokens** del maestro y sus dependencias. Este inventario de procedencia no se presenta como cantidad de tokens públicos editables de la familia.

| Identidad exacta | Responsabilidad |
|---|---|
| `chat/color/text/greeting` | Roles de contenido/estado/superficie. |
| `chat/color/text/name` | Roles de contenido/estado/superficie. |
| `chat/color/text/status` | Roles de contenido/estado/superficie. |
| `chat/color/text/subtitle` | Roles de contenido/estado/superficie. |
| `chat/font/bold` | Escala y tipografía de receta. |
| `chat/font/family` | Escala y tipografía de receta. |
| `chat/font/regular` | Escala y tipografía de receta. |
| `chat/font/status-line-height` | Escala y tipografía de receta. |
| `chat/font/status-size` | Escala y tipografía de receta. |
| `chat/font/subtitle-line-height` | Escala y tipografía de receta. |
| `chat/font/subtitle-size` | Escala y tipografía de receta. |
| `chat/font/title-line-height` | Escala y tipografía de receta. |
| `chat/font/title-size` | Escala y tipografía de receta. |
| `chat/font/tracking` | Escala y tipografía de receta. |
| `chat/size/composer-max` | Geometría y separación de receta. |
| `chat/size/max-width` | Geometría y separación de receta. |
| `chat/spacing/compact` | Geometría y separación de receta. |
| `chat/spacing/none` | Geometría y separación de receta. |
| `chat/spacing/section` | Geometría y separación de receta. |
| `chat/spacing/suggestions` | Geometría y separación de receta. |

### Registro para Autocontenida y Portable

Resolver familia **CHAT-001** y sus fuentes vigentes. Por instancia registrar intención, alternativa descartada, configuración elegida, fondo/tema, texto, iconos, datos, estado, Slots, anfitrión y resultado. Por patrón conservar su ID, condición, interacción, error, recuperación y destino de foco.

Familias relacionadas: conversation-composer, user-message, conversation-response, app-shell.

## API tipada de referencia

```tsx
export type ChatProps = {
  composer: ComponentProps<typeof ConversationComposer>;
  className?: string;
} & (
  | { state?: 'standby'; userName: string; suggestions?: readonly string[]; onSuggestion?: (message: string) => void }
  | { state: 'started'; messages: ReactNode; status?: string }
);
```

## Fuentes y procedencia

Corte local verificado el 16 de diciembre de 2026. Huellas actualizadas el 22 de diciembre de 2026 a los bytes vigentes; las reglas de esta guía no cambian. Rutas canónicas de procedencia; las reglas de uso y la API de referencia se conservan en esta guía. El manifiesto de la entrega conserva los hashes completos.

- `specs/components/chat.contract.v1.0.0.md` · SHA-256 `08a5d3db188f3a02340e95fb52212fe231cb3a2152bcc62dc3dee275a6c3f79f`.
- `implementations/web/src/components/chat.tsx` · SHA-256 `6f0f0c850a2cd864e05a218d533a760ddce5894a81aff9a901f1856b64b05fbb`.

[Aprobación y huellas de las láminas y el PDF](../../sources/inventories/contextual-guides.approval.2026-12-17.json).
