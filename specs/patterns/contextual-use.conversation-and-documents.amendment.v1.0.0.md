---
contract_schema: "sdd-project/0.2"
contract_id: "CHAT-001"
amendment_id: "CTX-CONVERSACIONES-2026-12-16-PATTERNS"
name: "Conversaciones y documentos · Patrones de uso"
type: "amendment"
version: "1.0.0"
status: "APPROVED"
last_updated: "2026-12-17"
base_contract: "specs/components/chat.contract.v1.0.0.md"
base_contract_id: "CHAT-001"
applies_to: ["CHAT-001", "CONVERSATION-001", "USER-MESSAGE-001", "CONVERSATION-RESPONSE-001", "CHAT-SIDEBAR-001", "CHAT-SIDEBAR-SECTION-001", "CHAT-RAIL-ITEM-001", "CHAT-HISTORY-ITEM-001", "CHAT-TOOL-ITEM-001", "CHAT-PLAN-USAGE-001", "CHAT-DOCUMENT-VIEWER-001"]
pattern_ids: ["CTX-CONVERSACIONES-2026-12-16"]
slot_applicability: "NOT_APPLICABLE"
approval_ref: "sources/inventories/contextual-guides.approval.2026-12-17.json"
supersedes_scope: "Adopta la coordinación contextual del bloque y enlaza las recetas completas de sus familias."
user_audit: "NOT_REQUIRED"
human_review_policy: "OPTIONAL_NON_BLOCKING"
---

# Conversaciones y documentos · Patrones de uso

## Guía semántica normativa

### CTX-CONVERSACIONES-2026-12-16

- **Del borrador al historial.** Chat Standby ofrece propuestas; Composer mantiene borrador; enviar llama al host; User Message presenta el texto enviado y Conversation Response la contestación del agente. No confundir selección de sugerencia con envío confirmado.
- **Una principal en Composer.** Enviar se mantiene al final. Tools y Plus son secundarios y diferentes. tools omitido muestra defaults, null deja vacío y contenido propio reemplaza. Enter conserva salto de línea; la API no impone un atajo universal de envío ni valida vacío por sí misma.
- **Respuesta antes que controles.** Body contiene la contestación. Previews presenta resultados informativos; Additional actions opera sobre ellos y Feedback actions valora/copia. Preview no tiene un gesto automático de apertura.
- **Documento ampliado.** Chat Document Viewer muestra contenido en preview/children y acciones en un Slot separado. actions omitido usa toolbar, null lo vacía. El host aporta archivo/formato, descarga, expansión, cierre y foco. App Shell conserva Chat montado al expandir el documento.
- **Lateral correcto.** V1 es acceso único al historial a la derecha, alternando Rail/Panel. V2, default, conserva módulos y selección/novedades por vista. Plan vive fuera de Content. No reconstruir navegación del Rail con Ghost de acciones.
- **No normalizar diferencias documentadas.** V1 Figma ordena título/Buscar/Cerrar y React mantiene Cerrar/título/Buscar. Chat Plan Usage muestra una proporción de muestra distinta en Figma; web usa los datos reales. Las guías indican la procedencia y no inventan una corrección.

Fuentes: contratos y enmiendas de Chat, Composer, Response/Preview, User Message, Chat Sidebar V1/V2 y Chat Document Viewer/actions.

Por instancia registrar familia, intención, variante, tamaño, anfitrión, texto, iconos, estado, foco, Slots, datos, tema, resultado y recuperación. Conservar las regiones y operaciones de cada familia según su contrato y enmiendas vigentes.

### Patrones de cada familia

| Familia | Patrón | Receta completa |
|---|---|---|
| CHAT-001 | `CHAT-001-PATTERN-01` | [Primera consulta guiada](../components/chat.contextual-usage.amendment.v1.0.0.md#chat-001-pattern-01) |
| CHAT-001 | `CHAT-001-PATTERN-02` | [Continuidad con resultados y lateral](../components/chat.contextual-usage.amendment.v1.0.0.md#chat-001-pattern-02) |
| CONVERSATION-001 | `CONVERSATION-001-PATTERN-01` | [Redactar, validar y enviar](../components/conversation-composer.contextual-usage.amendment.v1.0.0.md#conversation-001-pattern-01) |
| CONVERSATION-001 | `CONVERSATION-001-PATTERN-02` | [Herramientas y contenido contextual](../components/conversation-composer.contextual-usage.amendment.v1.0.0.md#conversation-001-pattern-02) |
| USER-MESSAGE-001 | `USER-MESSAGE-001-PATTERN-01` | [Incorporar una consulta al historial](../components/user-message.contextual-usage.amendment.v1.0.0.md#user-message-001-pattern-01) |
| USER-MESSAGE-001 | `USER-MESSAGE-001-PATTERN-02` | [Leer una consulta larga](../components/user-message.contextual-usage.amendment.v1.0.0.md#user-message-001-pattern-02) |
| CONVERSATION-RESPONSE-001 | `CONVERSATION-RESPONSE-001-PATTERN-01` | [Respuesta con una tabla entregada](../components/conversation-response.contextual-usage.amendment.v1.0.0.md#conversation-response-001-pattern-01) |
| CONVERSATION-RESPONSE-001 | `CONVERSATION-RESPONSE-001-PATTERN-02` | [Crear un indicador y valorar la respuesta](../components/conversation-response.contextual-usage.amendment.v1.0.0.md#conversation-response-001-pattern-02) |
| CHAT-SIDEBAR-001 | `CHAT-SIDEBAR-001-PATTERN-01` | [V2 con cambio de módulo](../components/chat-sidebar.contextual-usage.amendment.v1.0.0.md#chat-sidebar-001-pattern-01) |
| CHAT-SIDEBAR-001 | `CHAT-SIDEBAR-001-PATTERN-02` | [V1 para historial único](../components/chat-sidebar.contextual-usage.amendment.v1.0.0.md#chat-sidebar-001-pattern-02) |
| CHAT-SIDEBAR-001 | `CHAT-SIDEBAR-001-PATTERN-03` | [Reemplazar Content sin afectar el plan](../components/chat-sidebar.contextual-usage.amendment.v1.0.0.md#chat-sidebar-001-pattern-03) |
| CHAT-SIDEBAR-SECTION-001 | `CHAT-SIDEBAR-SECTION-001-PATTERN-01` | [Agrupar conversaciones recientes](../components/chat-sidebar-section.contextual-usage.amendment.v1.0.0.md#chat-sidebar-section-001-pattern-01) |
| CHAT-SIDEBAR-SECTION-001 | `CHAT-SIDEBAR-SECTION-001-PATTERN-02` | [Agregar dentro de Carpetas](../components/chat-sidebar-section.contextual-usage.amendment.v1.0.0.md#chat-sidebar-section-001-pattern-02) |
| CHAT-RAIL-ITEM-001 | `CHAT-RAIL-ITEM-001-PATTERN-01` | [Cambiar de Chats a Indicadores](../components/chat-rail-item.contextual-usage.amendment.v1.0.0.md#chat-rail-item-001-pattern-01) |
| CHAT-RAIL-ITEM-001 | `CHAT-RAIL-ITEM-001-PATTERN-02` | [Vista temporalmente no disponible](../components/chat-rail-item.contextual-usage.amendment.v1.0.0.md#chat-rail-item-001-pattern-02) |
| CHAT-HISTORY-ITEM-001 | `CHAT-HISTORY-ITEM-001-PATTERN-01` | [Abrir una conversación reciente](../components/chat-history-item.contextual-usage.amendment.v1.0.0.md#chat-history-item-001-pattern-01) |
| CHAT-HISTORY-ITEM-001 | `CHAT-HISTORY-ITEM-001-PATTERN-02` | [Operación local de fijado](../components/chat-history-item.contextual-usage.amendment.v1.0.0.md#chat-history-item-001-pattern-02) |
| CHAT-TOOL-ITEM-001 | `CHAT-TOOL-ITEM-001-PATTERN-01` | [Iniciar un nuevo chat](../components/chat-tool-item.contextual-usage.amendment.v1.0.0.md#chat-tool-item-001-pattern-01) |
| CHAT-TOOL-ITEM-001 | `CHAT-TOOL-ITEM-001-PATTERN-02` | [Carpeta con acciones locales](../components/chat-tool-item.contextual-usage.amendment.v1.0.0.md#chat-tool-item-001-pattern-02) |
| CHAT-PLAN-USAGE-001 | `CHAT-PLAN-USAGE-001-PATTERN-01` | [Consumo visible en Panel y Rail](../components/chat-plan-usage.contextual-usage.amendment.v1.0.0.md#chat-plan-usage-001-pattern-01) |
| CHAT-PLAN-USAGE-001 | `CHAT-PLAN-USAGE-001-PATTERN-02` | [Consumo por encima del límite](../components/chat-plan-usage.contextual-usage.amendment.v1.0.0.md#chat-plan-usage-001-pattern-02) |
| CHAT-DOCUMENT-VIEWER-001 | `CHAT-DOCUMENT-VIEWER-001-PATTERN-01` | [Leer y descargar una tabla entregada](../components/chat-document-viewer.contextual-usage.amendment.v1.0.0.md#chat-document-viewer-001-pattern-01) |
| CHAT-DOCUMENT-VIEWER-001 | `CHAT-DOCUMENT-VIEWER-001-PATTERN-02` | [Ampliar y volver sin perder borrador](../components/chat-document-viewer.contextual-usage.amendment.v1.0.0.md#chat-document-viewer-001-pattern-02) |
| CHAT-DOCUMENT-VIEWER-001 | `CHAT-DOCUMENT-VIEWER-001-PATTERN-03` | [Acciones específicas del documento](../components/chat-document-viewer.contextual-usage.amendment.v1.0.0.md#chat-document-viewer-001-pattern-03) |
