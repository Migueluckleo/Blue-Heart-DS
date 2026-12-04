# Convención de metadatos de enmiendas

Decisiones explícitas de la solicitud de normalización y su continuación del 4 de diciembre de 2026. Esta convención ordena identidades y relaciones; no cambia reglas de diseño, datos delegados ni estados de aprobación.

- `type: amendment` identifica toda enmienda.
- `amendment_id` es el ID propio único del documento y la identidad efectiva para todos los lectores. No puede colisionar con una base.
- `base_contract_id` identifica el contrato dueño primario. Si la cabecera ya declaraba base mediante `contract_id` junto con `amendment_id`, o mediante `base_contract`, esa declaración prevalece. La regla del nombre solo aplica si no hay base declarada. Declaraciones explícitas contradictorias son CONFLICT; no se elige por intuición.
- `applies_to` es la lista completa de contratos base afectados, incluido el primario. No contiene IDs de enmienda.
- `extends_amendment` se declara únicamente cuando la enmienda extiende otra enmienda identificada. La base primaria permanece en el contrato raíz. Inline Notification layout/isotipo extiende `INLINE-NOTIFICATION-001-CTA`, con base `INLINE-NOTIFICATION-001`. Characters no declara extensión a otra enmienda.
- `contract_id`, `amends` y `base_contract` se conservan como aliases de solo lectura durante esta migración. El lector compatible compartido verifica las discrepancias y nunca permite que un alias sobrescriba la identidad efectiva. Su retiro requiere otra tarea.
- Los estados existentes se conservan. Las dos sustituciones Buttons autorizadas tienen estado SUPERSEDED y `superseded_by` explícito; permanecen disponibles como historial y fuera de las raíces activas.

Casos conjuntos: Header/App Shell conserva HEADER-001 como primario; Caution usa FOUNDATIONS-BLUEHEART-VARIABLES-001. Dot/Icon Button conserva la base explícita ICON-BUTTON-001, con DOT-001 en su cobertura.

El normalizador mantenido es `scripts/document_metadata.py`; los consumidores portables llevan copias verificadas por SHA-256 de ese mismo módulo. Los índices y grafos son derivados y no aprueban el diseño.

Las referencias JSON en `data_refs` formalizan los datos ya citados en el contrato. Esta normalización no modifica ningún JSON de `specs/data`, `specs/tokens` o `specs/policies`.
