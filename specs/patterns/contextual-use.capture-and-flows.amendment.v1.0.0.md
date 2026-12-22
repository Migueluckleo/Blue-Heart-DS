---
contract_schema: "sdd-project/0.2"
contract_id: "SEARCH-001"
amendment_id: "CTX-CAPTURA-FLUJOS-2026-12-16-PATTERNS"
name: "Captura y flujos · Patrones de uso"
type: "amendment"
version: "1.0.0"
status: "APPROVED"
last_updated: "2026-12-17"
base_contract: "specs/components/search.contract.v1.0.0.md"
base_contract_id: "SEARCH-001"
applies_to: ["SEARCH-001", "TEXT-AREA-001", "FILE-UPLOAD-001", "STEPPER-001"]
pattern_ids: ["CTX-CAPTURA-FLUJOS-2026-12-16"]
slot_applicability: "NOT_APPLICABLE"
approval_ref: "sources/inventories/contextual-guides.approval.2026-12-17.json"
supersedes_scope: "Adopta la coordinación contextual del bloque y enlaza las recetas completas de sus familias."
user_audit: "NOT_REQUIRED"
human_review_policy: "OPTIONAL_NON_BLOCKING"
---

# Captura y flujos · Patrones de uso

## Guía semántica normativa

### CTX-CAPTURA-FLUJOS-2026-12-16

- **Decidir por dato y tarea.** Search localiza en un conjunto; Input captura un dato de una línea; Text Area captura una respuesta extensa; Conversation Composer redacta un mensaje con herramientas. No reemplazar uno por otro por su forma rectangular.
- **Definir alcance antes de ejecutar.** Search conserva query y nombre; el host decide consulta inmediata o Enter, resultados, vacíos y errores. Una candidata de Dropdown no confirma selección por el mero foco.
- **Separar selección local y transferencia.** onFiles entrega archivos locales. Validación, envío, progreso real y resultado son del host. accept y el texto de formatos no constituyen validación. Success requiere confirmación.
- **Progreso de etapas.** Stepper identifica una secuencia estable; Anterior/Continuar y validación son externos. Tabs abre secciones y Breadcrumb expresa jerarquía. El host conserva borrador y foco al cambiar etapa.
- **Composición de formularios.** Conservar las filas 1/2/3 por contexto del patrón aprobado. Botones locales se alinean con la caja del input, sin incluir Label, ayuda o error. Los cuatro tracks de App Shell no autorizan cuatro campos por fila.

Fuentes canónicas relacionadas: `specs/patterns/forms.app-shell.amendment.v1.0.0.md`, `specs/patterns/inputs-dropdowns.forms.amendment.v1.0.0.md`, `specs/patterns/desktop-control-sizing.amendment.v2.0.0.md` y las guías ya aprobadas de Input, Dropdown, Buttons y Tabs.

Por instancia registrar familia, intención, variante, tamaño, anfitrión, texto, iconos, estado, foco, Slots, datos, tema, resultado y recuperación. Conservar las regiones y operaciones de cada familia según su contrato y enmiendas vigentes.

### Patrones de cada familia

| Familia | Patrón | Receta completa |
|---|---|---|
| SEARCH-001 | `SEARCH-001-PATTERN-01` | [Consulta explícita de comprobantes](../components/search.contextual-usage.amendment.v1.0.1.md#search-001-pattern-01) |
| SEARCH-001 | `SEARCH-001-PATTERN-02` | [Búsqueda local dentro de edición](../components/search.contextual-usage.amendment.v1.0.1.md#search-001-pattern-02) |
| TEXT-AREA-001 | `TEXT-AREA-001-PATTERN-01` | [Justificar una corrección](../components/text-area.contextual-usage.amendment.v1.0.0.md#text-area-001-pattern-01) |
| TEXT-AREA-001 | `TEXT-AREA-001-PATTERN-02` | [Revisar una respuesta extensa](../components/text-area.contextual-usage.amendment.v1.0.0.md#text-area-001-pattern-02) |
| FILE-UPLOAD-001 | `FILE-UPLOAD-001-PATTERN-01` | [Importación de un catálogo](../components/file-upload.contextual-usage.amendment.v1.0.0.md#file-upload-001-pattern-01) |
| FILE-UPLOAD-001 | `FILE-UPLOAD-001-PATTERN-02` | [Lote de archivos](../components/file-upload.contextual-usage.amendment.v1.0.0.md#file-upload-001-pattern-02) |
| STEPPER-001 | `STEPPER-001-PATTERN-01` | [Alta de una empresa](../components/stepper.contextual-usage.amendment.v1.0.0.md#stepper-001-pattern-01) |
| STEPPER-001 | `STEPPER-001-PATTERN-02` | [Flujo en ancho reducido](../components/stepper.contextual-usage.amendment.v1.0.0.md#stepper-001-pattern-02) |
